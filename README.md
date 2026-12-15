# 真实机票监控平台（GitHub + SerpApi + ntfy）

这是一个**真实可用**的机票监控系统，不是演示。它会：

1. 定时从 **Google Flights** 抓取**真实票价**（通过 SerpApi 接口）
2. 按你设定的**目标价**和**降价幅度**判断
3. 达标或降价时，通过 **ntfy** 推送到你的手机
4. 把数据写回仓库，并生成一个你自己的**实时看板网页**

全程免费起步（SerpApi 每月 250 次免费调用，ntfy 免费，GitHub Actions 免费）。

---

## ✅ 当前部署状态（已上线运行）

| 项目 | 值 |
|------|-----|
| GitHub 仓库 | https://github.com/Jerserry/flight-monitor |
| 实时看板 | https://jerserry.github.io/flight-monitor/ |
| 定时频率 | 每天 10:00（吉隆坡时间）自动采集 |
| 告警渠道 | ntfy，topic = `flight-kul-rioeyuj3n6t0` |
| 手机订阅 | 装 ntfy App → 订阅上面的 topic → 低价/降价时收到推送 |
| Secrets | `SERPAPI_KEY`、`NTFY_TOPIC` 已在 GitHub 仓库 Settings 中配置好 |

看板读取 `docs/prices.json`：一旦页面顶部横幅显示绿色 **LIVE**，就是真实数据。浏览器打开后开启通知权限，也能在网页收到低价提醒。

> ⚠️ **安全提醒**：部署过程中在聊天里暴露过 GitHub token 和 SerpApi key。建议配置稳定后到 GitHub **Settings → Developer settings** 撤销旧 token，到 SerpApi Dashboard **重置 API key**（重置后记得同步更新仓库 Secret）。

---

## 目录结构

```
flight-monitor/
├── monitor.py                  # 核心脚本（无需装任何依赖）
├── config.json                 # 航线、目标价、推送设置（你要改这个）
├── .github/workflows/monitor.yml  # 定时配置
├── data/                       # 运行产生的数据
├── docs/
│   ├── index.html              # 你的实时看板页面
│   └── prices.json             # 看板读取的数据（自动生成）
└── README.md
```

---

## 第一步：申请 SerpApi 密钥（票价数据源）

1. 打开 <https://serpapi.com/>，点 **Sign Up** 注册（可用 GitHub 账号直接登录）
2. 注册后在 Dashboard 复制你的 **API Key**（形如一串字母数字）
3. 免费额度：**每月 100 次搜索**。每次查询一个「航线+航段+舱位」算 1 次。

> ⚠️ 额度怎么算：每查一个「航段+舱位」算 1 次。当前监控 2 条往返航线，
> 去程+回程共 8 次/轮，每天 1 轮 = 8 次/天 × 30 天 = 240 次 → 刚好在 250 免费额度内。
> 想加航线或提高频率就会超额，需要升级付费套餐。
> 脚本内置额度保护：本月用完会自动暂停，下月自动恢复。

## 第二步：设置 ntfy 推送（手机收通知）

1. 手机应用商店安装 **ntfy** App（[iOS](https://apps.apple.com/app/ntfy/id1625396347) / [Android](https://play.google.com/store/apps/details?id=io.heckel.ntfy)）
2. 打开 App，点右下角 **+** 订阅一个 topic，比如 `myflight-abc123xyz`
   - **名字要足够随机、别人猜不到**（因为 ntfy 免费版谁订阅到这个 topic 都能收到）
3. 记下这个 topic 名字，后面要填。

> 不想装 App 也可以：浏览器打开 <https://ntfy.sh/你的topic> 也能收。

## 第三步：把项目传到你的 GitHub

```bash
# 进入项目目录
cd flight-monitor

# 初始化并推送到你的 GitHub（先在网页新建一个空仓库，比如 flight-monitor）
git init
git add .
git commit -m "init flight monitor"
git branch -M main
git remote add origin https://github.com/你的用户名/flight-monitor.git
git push -u origin main
```

## 第四步：在 GitHub 里填密钥（Secrets）

在仓库页面：**Settings → Secrets and variables → Actions → New repository secret**，添加两个：

| Name | Value |
|------|-------|
| `SERPAPI_KEY` | 第一步拿到的 API Key |
| `NTFY_TOPIC` | 第二步的 topic 名字 |

> 这两个**不要**直接写进 config.json，放 Secrets 里才安全。

## 第五步：改你的航线和目标价

编辑 `config.json` 后提交推送。关键字段：

```json
"routes": [
  {
    "id": "KUL-SHA",              // 唯一标识，别重复
    "from": "KUL", "to": "SHA",   // 机场三字码
    "from_name": "吉隆坡", "to_name": "上海",
    "date": "2026-12-20",         // 去程日期
    "return_date": "2026-12-27",  // 回程日期；单程就删掉这行
    "cabins": [1, 3, 4]           // 1经济舱 3商务舱 4头等舱
  }
],
"targets": {
  "KUL-SHA": { "经济舱": 900, "商务舱": 2400, "头等舱": 4800 }
}
```

**机场代码**可查：吉隆坡 KUL、上海 SHA/PVG、北京 PEK、曼谷 BKK、新加坡 SIN、东京 NRT、伦敦 LHR、广州 CAN、亚庇 BKI、槟城 PEN。

**推送规则**（`notify` 字段）：
- `on_target`: 价格 ≤ 目标价时提醒
- `on_drop`: 相比上次下降时提醒
- `drop_abs` / `drop_pct`: 降价多少（马币/百分比）才算数

## 第六步：调定时频率 + 启用看板

**定时频率**：编辑 `.github/workflows/monitor.yml` 里的 `cron`：

```yaml
- cron: '0 */3 * * *'   # 每 3 小时一次（UTC）
```

常用写法（UTC 时间，马来西亚时间 = UTC+8）：
| cron | 频率 |
|------|------|
| `'0 */3 * * *'` | 每 3 小时 |
| `'0 1,7,13,19 * * *'` | 每天 4 次（马时间 9/15/21/3 点） |
| `'0 1 * * *'` | 每天 1 次（马时间 9 点） |

**启用实时看板网页**：
1. 仓库 **Settings → Pages**
2. Source 选 **Deploy from a branch**，分支 `main`，目录选 **`/docs`**
3. 保存后得到网址，如 `https://你的用户名.github.io/flight-monitor/`
4. 这个网页会显示真实票价，手机电脑都能开

## 第七步：测试

在仓库 **Actions** 页面，点左侧「机票价格监控」→ 右上角 **Run workflow** 手动跑一次。

- 跑完看 Actions 日志，确认抓到价格
- 手机 ntfy 应收到推送（若达标）
- 打开 Pages 网址，看板应显示真实数据

---

## 常见问题

**Q：ntfy 收不到通知？**
检查 Secret `NTFY_TOPIC` 是否和 App 订阅的一致；看 Actions 日志有没有「推送成功」。

**Q：价格抓不到 / 报错？**
确认 `SERPAPI_KEY` 正确、额度没用完。看 Actions 日志里的错误信息。

**Q：生成的看板是旧的模拟数据？**
那是仓库里自带的预览文件。真实运行一次后会被自动覆盖。

**Q：能监控携程/Traveloka/Agoda 的价格吗？**
这套抓的是 **Google Flights 聚合的真实价格**（含各航司和代理报价）。像 Traveloka、Agoda 这类平台没有开放给个人的价格 API，无法直接抓取；Google Flights 的价格通常已覆盖这些渠道的公开报价。

**Q：想换平台/加航线/改货币？**
改 `config.json` 即可。`currency` 可改 `MYR` / `CNY` / `USD` 等。

---

## 成本说明

| 项目 | 费用 |
|------|------|
| SerpApi | 250 次/月免费（免费套餐），超出需付费 |
| GitHub Actions | 公开仓库免费 |
| ntfy | 免费（个人用量） |
| GitHub Pages | 免费 |

如果你只想低成本监控少数航线，免费额度足够。高频、多航线监控才需要付费升级 SerpApi。
