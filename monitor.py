#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
真实机票监控 · 核心脚本
数据源: SerpApi -> Google Flights (真实票价)
推送:   ntfy.sh (免费, 手机 App 收推送)
运行:   GitHub Actions 定时, 或本地 python3 monitor.py

只用 Python 标准库, 无需 pip install。
"""
import json, os, sys, urllib.request, urllib.parse, urllib.error
from datetime import datetime, timezone, timedelta
from email.header import Header

BASE = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE, "data")
CONFIG_PATH = os.path.join(BASE, "config.json")
PRICES_PATH = os.path.join(DATA_DIR, "prices.json")
WEB_PRICES_PATH = os.path.join(BASE, "docs", "prices.json")
HISTORY_PATH = os.path.join(DATA_DIR, "history.json")
COUNTER_PATH = os.path.join(DATA_DIR, "quota.json")

CABIN_NAME = {1: "经济舱", 3: "商务舱", 4: "头等舱"}
CABIN_KEY = {v: k for k, v in CABIN_NAME.items()}

# ---------- 小工具 ----------
def log(*a):
    print("[%s]" % datetime.now().strftime("%H:%M:%S"), *a, flush=True)

def now_str():
    return datetime.now(timezone(timedelta(hours=8))).strftime("%Y-%m-%d %H:%M:%S")

def load_json(path, default):
    try:
        with open(path, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return default

def save_json(path, obj):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, indent=2)

def http_get_json(url, params, timeout=60):
    query = urllib.parse.urlencode(params)
    req = urllib.request.Request(url + "?" + query,
                                 headers={"User-Agent": "flight-monitor/1.0"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode("utf-8"))

def http_post(url, data, headers=None, timeout=30):
    body = data.encode("utf-8") if isinstance(data, str) else data
    req = urllib.request.Request(url, data=body,
                                 headers=headers or {}, method="POST")
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode("utf-8", "ignore")

# ---------- 额度控制 (免费档 100 次/月) ----------
def quota_state(limit):
    q = load_json(COUNTER_PATH, {})
    ym = datetime.now().strftime("%Y-%m")
    if q.get("month") != ym:
        q = {"month": ym, "used": 0}
    return q

def can_spend(q, limit, need):
    return q["used"] + need <= limit

# ---------- 抓取 ----------
def fetch_lowest(cfg, route, leg, cabin):
    """返回 (price, currency, airline, link) 或 None"""
    token = os.environ.get("SERPAPI_KEY", "") or cfg.get("serpapi_key", "")
    if not token or token.startswith("YOUR_"):
        log("!! 未设置 SERPAPI_KEY")
        return None
    is_round = leg.get("tag") == "往返"
    params = {
        "engine": "google_flights",
        "departure_id": leg["from"],
        "arrival_id": leg["to"],
        "outbound_date": leg["date"],
        "type": "1" if is_round else "2",   # 1=往返打包一口价, 2=单程
        "cabin_class": str(cabin),
        "currency": cfg.get("currency", "MYR"),
        "hl": cfg.get("hl", "en"),
        "gl": cfg.get("gl", "my"),
        "api_key": token,
    }
    if is_round and leg.get("return_date"):
        params["return_date"] = leg["return_date"]
    if cfg.get("deep_search"):
        params["deep_search"] = "true"
    try:
        data = http_get_json("https://serpapi.com/search.json", params)
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", "ignore")[:200]
        log("  HTTP %s %s" % (e.code, body))
        return None
    except Exception as e:
        log("  请求失败", e)
        return None

    if "error" in data:
        log("  API 错误:", data["error"])
        return None

    # 注意: 免费档 SerpApi 会忽略 cabin_class 参数, 所有舱位都返回经济舱结果。
    # 因此按返回结果里每段航班的真实 travel_class 过滤, 避免用经济舱价格
    # 冒充商务舱/头等舱, 造成虚假的"达标"提醒。
    WANT_CLASS = {1: "Economy", 2: "Premium Economy", 3: "Business", 4: "First"}
    want = WANT_CLASS.get(cabin)

    # 航司偏好: route 指定了 airline 时, 只保留航段里含该航司的方案
    want_airline = (route.get("airline") or "").strip()

    # 从 best_flights / other_flights 里取最低价
    best = None
    for key in ("best_flights", "other_flights"):
        for f in data.get(key, []) or []:
            p = f.get("price")
            if not (isinstance(p, (int, float)) and p > 0):
                continue
            segs = f.get("flights") or []
            # 舱位校验: 若指定了目标舱位, 结果中必须至少有一段的实际舱位匹配
            if want:
                classes = [s.get("travel_class", "") for s in segs]
                if want not in classes:
                    continue
            # 航司校验: 若 route 指定了偏好航司, 至少一段须匹配(支持混飞如 Scoot+新航)
            if want_airline:
                airlines = [s.get("airline", "") for s in segs]
                if not any(want_airline.lower() in (a or "").lower() for a in airlines):
                    continue
            airline = segs[0].get("airline", "") if segs else ""
            if want_airline:
                used_airlines = [a for a in (segs[0].get("airline", ""), segs[-1].get("airline", "")) if a]
                airline = " + ".join(dict.fromkeys(used_airlines))  # 去重, 显示实际承运组合
            link = data.get("search_metadata", {}).get("google_flights_url", "")
            if best is None or p < best[0]:
                best = (p, airline, link)
    # price_insights 作为参考下限, 仅经济舱且未指定航司时适用
    # (指定航司时其 lowest_price 是全航司最低价, 会冒充成该航司价格, 造成虚假达标)
    pi = data.get("price_insights") or {}
    if best is None and cabin == 1 and not want_airline and pi.get("lowest_price"):
        best = (pi["lowest_price"], "", data.get("search_metadata", {}).get("google_flights_url", ""))
    if best is None:
        return None
    return {"price": best[0], "airline": best[1], "link": best[2],
            "level": pi.get("price_level", ""),
            "typical": pi.get("typical_price_range", []),
            "insight_low": pi.get("lowest_price")}

# ---------- 推送 ----------
def send_notify(cfg, title, lines, priority="high", tags="airplane,chart_with_downwards_trend"):
    nc = cfg.get("ntfy", {})
    topic = os.environ.get("NTFY_TOPIC", "") or nc.get("topic", "")
    if not topic or topic.startswith("YOUR_"):
        log("!! 未设置 ntfy topic, 跳过推送")
        return False
    server = nc.get("server", "https://ntfy.sh").rstrip("/")
    msg = "\n".join(lines)
    # ntfy 的 Title 头含中文需按 RFC2047 编码
    enc_title = "=?utf-8?b?" + __import__("base64").b64encode(title.encode("utf-8")).decode() + "?="
    headers = {"Title": enc_title, "Priority": priority, "Tags": tags}
    try:
        req = urllib.request.Request("%s/%s" % (server, topic),
                                     data=msg.encode("utf-8"),
                                     headers=headers, method="POST")
        with urllib.request.urlopen(req, timeout=30) as r:
            log("  推送成功:", title)
        return True
    except Exception as e:
        log("  推送失败:", e)
        return False

# ---------- 主流程 ----------
def build_legs(route):
    # 往返模式: 一次查询拿往返打包价, 输出单个"往返"航段
    if route.get("roundtrip"):
        return [{"tag": "往返", "from": route["from"], "to": route["to"],
                 "date": route["date"], "return_date": route.get("return_date", "")}]
    # 单程/拆分模式: 去程 + 回程各查一次
    legs = [{"tag": "去程", "from": route["from"], "to": route["to"], "date": route["date"]}]
    if route.get("return_date"):
        legs.append({"tag": "回程", "from": route["to"], "to": route["from"],
                     "date": route["return_date"]})
    return legs

def main():
    cfg = load_json(CONFIG_PATH, {})
    if not cfg:
        log("配置读取失败"); sys.exit(1)

    limit = int(cfg.get("monthly_quota", 100))
    q = quota_state(limit)

    history = load_json(HISTORY_PATH, {})
    targets = cfg.get("targets", {})   # {routeId: {cabinName: price}}
    routes = cfg.get("routes", [])
    notify_cfg = cfg.get("notify", {})

    # 估算本次调用数
    calls = 0
    for r in routes:
        calls += len(build_legs(r)) * len(r.get("cabins", [1]))
    log("本次预计调用 %d 次, 本月已用 %d/%d" % (calls, q["used"], limit))

    if not can_spend(q, limit, calls):
        log("!! 本月免费额度不足, 跳过本次采集")
        save_json(PRICES_PATH, {"updated": now_str(), "paused": True,
                                "reason": "额度已用完", "currency": cfg.get("currency", "MYR"),
                                "routes": []})
        return

    out = {"updated": now_str(), "currency": cfg.get("currency", "MYR"),
           "source": "SerpApi · Google Flights", "paused": False, "routes": []}
    alerts = []
    used = 0

    for r in routes:
        rid = r["id"]
        label = "%s→%s" % (r.get("from_name", r["from"]), r.get("to_name", r["to"]))
        legs_out = []
        for leg in build_legs(r):
            cabins_out = {}
            for cabin in r.get("cabins", [1]):
                cname = CABIN_NAME.get(cabin, str(cabin))
                res = fetch_lowest(cfg, r, leg, cabin)
                if res is None:
                    cabins_out[cname] = {"price": None}
                    used += 1  # 失败也计费
                    continue
                used += 1
                price = res["price"]
                target = (targets.get(rid, {}) or {}).get(cname)
                key = "%s|%s|%s" % (rid, leg["tag"], cname)
                hist = history.setdefault(key, [])
                prev = hist[-1]["p"] if hist else None

                hit = target is not None and price <= target
                drop = None
                if prev:
                    drop = prev - price
                    drop_pct = drop / prev * 100 if prev else 0

                rec = {"price": price, "target": target, "hit": hit,
                       "airline": res["airline"], "link": res["link"],
                       "level": res["level"], "typical": res["typical"],
                       "prev": prev, "drop": drop, "date": leg["date"],
                       "return_date": leg.get("return_date", ""),
                       "from": leg["from"], "to": leg["to"]}
                cabins_out[cname] = rec
                hist.append({"t": now_str(), "p": price})
                if len(hist) > 60:
                    del hist[:len(hist) - 60]

                # 触发通知
                if notify_cfg.get("on_target", True) and hit:
                    alerts.append(("达标提醒 · %s %s" % (label, cname), [
                        "%s %s 当前 RM%s" % (leg["tag"], leg["date"], price),
                        "目标 RM%s · 已达标 ✅" % target,
                        ("航空公司: " + res["airline"]) if res["airline"] else "",
                        res["link"],
                    ]))
                elif (notify_cfg.get("on_drop", True) and prev and
                      drop >= notify_cfg.get("drop_abs", 80) and
                      (drop_pct >= notify_cfg.get("drop_pct", 5))):
                    alerts.append(("降价提醒 · %s %s" % (label, cname), [
                        "%s 从 RM%s 降到 RM%s (↓RM%s, %.1f%%)" % (leg["tag"], prev, price, drop, drop_pct),
                        res["link"],
                    ]))
                log("  %s %s %s = RM%s %s" % (label, leg["tag"], cname, price, "✅达标" if hit else ""))
            legs_out.append({"tag": leg["tag"], "date": leg["date"],
                             "return_date": leg.get("return_date", ""),
                             "from": leg["from"], "to": leg["to"], "cabins": cabins_out})
        out["routes"].append({"id": rid, "label": label, "legs": legs_out})
        if used >= calls:
            break

    q["used"] = used + q["used"]
    # 附带历史价格数组供看板画走势
    out["history"] = {k: [h["p"] for h in v[-24:]] for k, v in history.items()}
    save_json(COUNTER_PATH, q)
    save_json(HISTORY_PATH, history)
    save_json(PRICES_PATH, out)
    save_json(WEB_PRICES_PATH, out)   # 供 GitHub Pages 工作台读取

    # 合并同类提醒, 避免刷屏
    if alerts:
        log("发送 %d 条提醒" % len(alerts))
        for title, lines in alerts[:10]:
            send_notify(cfg, title, [l for l in lines if l])
    else:
        log("本次无提醒")

if __name__ == "__main__":
    main()
