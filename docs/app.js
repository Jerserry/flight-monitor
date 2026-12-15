/* === Static demo data === */
const AIRLINES = {
  'MH': {name:'马来西亚航空', color:'#0b4da2'},
  'AK': {name:'亚洲航空', color:'#e11b22'},
  'D7': {name:'亚航长途', color:'#c2181b'},
  'FY': {name:'飞萤航空', color:'#f5a623'},
  'SQ': {name:'新加坡航空', color:'#d4a017'},
  'TR': {name:'酷航', color:'#f5c518'},
  'TG': {name:'泰国国际', color:'#6a1b9a'},
  'CX': {name:'国泰航空', color:'#006666'},
  'HX': {name:'香港航空', color:'#7b2d8e'},
  'CA': {name:'中国国际', color:'#c22a2e'},
  'MU': {name:'中国东方', color:'#0b62d6'},
  'CZ': {name:'中国南方', color:'#0e5aa0'},
  'HU': {name:'海南航空', color:'#c8102e'},
  '9C': {name:'春秋航空', color:'#0e8345'},
  'FM': {name:'上海航空', color:'#c22a2e'},
  'GS': {name:'天津航空', color:'#5a3ec2'},
  'SC': {name:'山东航空', color:'#0b62d6'},
  'ZH': {name:'深圳航空', color:'#c22a2e'},
  'MF': {name:'厦门航空', color:'#0e5aa0'},
  'JL': {name:'日本航空', color:'#c8102e'},
  'NH': {name:'全日空', color:'#1b3a8f'},
  'KE': {name:'大韩航空', color:'#1b4f9c'},
  'OZ': {name:'韩亚航空', color:'#8b1a3a'},
  'QF': {name:'澳洲航空', color:'#e00000'},
  'EK': {name:'阿联酋航空', color:'#d71920'},
  'QR': {name:'卡塔尔航空', color:'#5c0632'},
  'AI': {name:'印度航空', color:'#d42b2b'},
  'VN': {name:'越南航空', color:'#c8102e'},
  'GA': {name:'印尼鹰航', color:'#0b5cab'},
  'PR': {name:'菲律宾航空', color:'#0b3d91'}
};
const PLATFORMS = {
  trip:{name:'Trip.com', color:'#287dfa'}, traveloka:{name:'Traveloka', color:'#1ba0e1'},
  skyscanner:{name:'Skyscanner', color:'#0770e3'}, googleflights:{name:'Google Flights', color:'#4285f4'},
  hopetrip:{name:'Hopetrip', color:'#8b5cf6'}, agoda:{name:'Agoda', color:'#e11d48'},
  klook:{name:'Klook', color:'#ff5a5f'}, airasia:{name:'AirAsia', color:'#dc2626'}
};
const CABINS = {
  economy:  {label:'经济舱', short:'经济', mult:1},
  business: {label:'商务舱', short:'商务', mult:2.6},
  first:    {label:'头等舱', short:'头等', mult:5.2}
};
const CNY_TO_MYR = 0.65;   // 演示用汇率：1 人民币 ≈ 0.65 马币
const ROUTES = [
  {label:'吉隆坡→上海', from:'KUL', to:'SHA', date:'2026-12-04', th:{direct:1235, transfer:1105}},
  {label:'吉隆坡→北京', from:'KUL', to:'PEK', date:'2026-12-13', th:{direct:1350, transfer:1200}},
  {label:'吉隆坡→曼谷', from:'KUL', to:'BKK', date:'2026-12-09', th:{direct:943, transfer:878}},
  {label:'吉隆坡→新加坡', from:'KUL', to:'SIN', date:'2026-12-06', th:{direct:520, transfer:470}},
  {label:'吉隆坡→东京', from:'KUL', to:'NRT', date:'2026-12-06', th:{direct:1690, transfer:1560}},
  {label:'吉隆坡→伦敦', from:'KUL', to:'LHR', date:'2026-12-12', th:{direct:4030, transfer:3770}}
];
const CITIES = {
  KUL:'吉隆坡',SHA:'上海',PEK:'北京',CAN:'广州',SZX:'深圳',CTU:'成都',HGH:'杭州',XIY:'西安',URC:'乌鲁木齐',TAO:'青岛',XMN:'厦门',KMG:'昆明',CKG:'重庆',WUH:'武汉',CSX:'长沙',NKG:'南京',TSN:'天津',TNA:'济南',SHE:'沈阳',HRB:'哈尔滨',DLC:'大连',NNG:'南宁',FOC:'福州',HAK:'海口',SYX:'三亚',LXA:'拉萨',
  BKK:'曼谷',SIN:'新加坡',NRT:'东京',KIX:'大阪',FUK:'福冈',ICN:'首尔',LHR:'伦敦',CDG:'巴黎',ZRH:'苏黎世',GVA:'日内瓦',SYD:'悉尼',MEL:'墨尔本',DXB:'迪拜',JFK:'纽约',LAX:'洛杉矶',CGK:'雅加达',MNL:'马尼拉',HKG:'中国香港',TPE:'中国台北',HAN:'河内',SGN:'胡志明市',KUL2:'槟城',BKI:'沙巴',KCH:'古晋',DOH:'多哈',FRA:'法兰克福',AMS:'阿姆斯特丹',IST:'伊斯坦布尔',BOM:'孟买',DEL:'新德里',CMB:'科伦坡',PVG:'上海浦东',MFM:'中国澳门'
};
const CITY_GROUPS = {
  domestic:{label:'国内', cities:['PEK','SHA','CAN','SZX','CTU','HGH','XIY','URC','TAO','XMN','KMG','CKG','WUH','CSX','NKG','TSN','TNA','SHE','HRB','DLC','NNG','FOC','HAK','SYX','LXA']},
  intl:{label:'🌐 国际', cities:['KUL','BKI','KCH','BKK','SIN','NRT','KIX','FUK','ICN','LHR','CDG','ZRH','GVA','SYD','MEL','DXB','JFK','LAX','CGK','MNL','HKG','TPE','HAN','SGN','DOH','FRA','AMS','IST','BOM','DEL','CMB','MFM']},
  hot:{label:'热门', cities:['KUL','SHA','PEK','SIN','BKK','NRT','FUK','LHR','ZRH','SYD','HKG','CAN','BKI','ICN','DXB']}
};
const CITY_LIST = Object.keys(CITIES);

let state = {
  user:{name:'演示用户', routesTxt:'吉隆坡→上海 12-04、吉隆坡→北京 12-13', th:{direct:1040, transfer:975}},
  selectedRouteIndex:0,
  cabin:'economy',
  tripType:'oneway',
  search:{from:'KUL',to:'SHA',date:'2026-12-04',returnDate:'2026-12-11',chips:['trip','traveloka','skyscanner','googleflights'],airline:'all'},
  flights:[],
  returnFlights:[],
  mirror:[],
  activeLeg:'out',
  view:'list',
  overview:false,
  probeOpen:true,
  updated:'2026-11-18 19:28:00'
};
const AUTO_KEY='ticketDashAuto';
let priceTick=0;
let refreshTimer=null, countdownTimer=null, nextRefreshAt=0;
let autoCfg = (()=>{
  try { return Object.assign({enabled:false,interval:60,hit:true,drop:true,threshold:80,lowest:{}}, JSON.parse(localStorage.getItem(AUTO_KEY)||'{}')); }
  catch(e){ return {enabled:false,interval:60,hit:true,drop:true,threshold:80,lowest:{}}; }
})();
function saveAutoCfg(){ try{ localStorage.setItem(AUTO_KEY,JSON.stringify(autoCfg)); }catch(e){} }

function airlineOf(code){ return AIRLINES[code.substring(0,2)] || {name:code,color:'#5a6c7d'}; }
function toMYR(cny){ return Math.round(cny * CNY_TO_MYR); }
function fmtMoney(n){ return 'RM ' + Math.round(n).toLocaleString(); }
function cabin(){ return CABINS[state.cabin]; }
function priceOf(f){ return f.prices[state.cabin]; }
function thOf(f){ return Math.round((f.via ? state.user.th.transfer : state.user.th.direct) * cabin().mult); }
function qualOf(f){ return priceOf(f) <= thOf(f); }
function fmtTime(t){ return t; }
function rand(min,max){ return Math.floor(Math.random()*(max-min+1))+min; }
function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
function seed(str){ let h=0; for(let i=0;i<str.length;i++) h=(h*31+str.charCodeAt(i))>>>0; return h; }
function seededRand(s){ let x=seed(s); return function(){ x=(x*1664525+1013904223)>>>0; return x/4294967296; }; }

function generateFlights(from,to,date){
  const r=seededRand(from+to+date+'-'+(priceTick%97));
  const directCodes = ['MH704','AK122','D7132','FY156','SQ827','TG605','CX718','CA958','MU278','CZ350','9C8926'];
  const transferCodes = ['MH704/SQ827','AK122/CX718','FY156/TG605'];
  const base = 1200 + Math.floor(r()*1200);
  let out=[];
  const plats = state.search.chips.length ? state.search.chips : Object.keys(PLATFORMS);
  // direct
  for(let i=0;i<12;i++){
    const code = pick(directCodes);
    const al = airlineOf(code);
    const basePrice = toMYR(base + rand(-80,500) + Math.floor(r()*200));
    const prices = {
      economy: basePrice,
      business: Math.round(basePrice * 2.6),
      first: Math.round(basePrice * 5.2)
    };
    const durH = 5 + Math.floor(r()*2);
    const durM = rand(10,59);
    const depH = 6 + Math.floor(r()*15);
    const depM = rand(0,59);
    const arrH = (depH+durH)%24, cross = depH+durH>=24;
    out.push({
      code, airline:al.name, color:al.color, from,to,date, prices,
      depTime:`${String(depH).padStart(2,'0')}:${String(depM).padStart(2,'0')}`,
      arrTime:`${String(arrH).padStart(2,'0')}:${String((depM+durM)%60).padStart(2,'0')}`,
      dur:`${durH}时${durM}分`, cross, plat:pick(plats),
      sources: rand(2,4), tag: r()>0.85?'退改':'', lcc: al.name==='亚洲航空'||al.name==='亚航长途'||al.name==='春秋航空', few: r()>0.9
    });
  }
  // transfer
  for(let i=0;i<4;i++){
    const code = pick(transferCodes);
    const al = airlineOf(code.split('/')[0]);
    const basePrice = toMYR(base + rand(600,1200));
    const prices = {
      economy: basePrice,
      business: Math.round(basePrice * 2.6),
      first: Math.round(basePrice * 5.2)
    };
    const via = code.includes('SQ')?'新加坡':(code.includes('CX')?'中国香港':'曼谷');
    out.push({
      code, airline:al.name, color:al.color, from,to,date, prices, via, plat:pick(plats),
      depTime:'12:05', arrTime:'23:50', dur:'11时45分', cross:false,
      sources: plats.length, tag:''
    });
  }
  return out.sort((a,b)=>priceOf(a)-priceOf(b));
}

// 价带数据：只从真实采集历史读取，不再生成随机价格
function generateBand(route, days=14){
  const cname = cabin().label;                       // 经济舱/商务舱/头等舱
  const key = route.id ? route.id+'|去程|'+cname : route.from+'-'+route.to+'|去程|'+cname;
  const hist = (state.live && liveData && liveData.history && liveData.history[key]) || [];
  if(!hist.length){
    return [{date:route.date||'', price:null, empty:true}];  // 无真实历史：占位提示
  }
  return hist.slice(-days).map((p,i)=>({date:'采样'+(i+1), price:p}));
}

function generateWatch(route){
  const target = Math.round(route.th.direct * cabin().mult);
  const best = {price: target-130, name:'马航MH704', depTime:'09:55', arrTime:'13:40', plat:'trip', qual:true};
  const hist=[]; let p=best.price+260;
  for(let i=0;i<24;i++){ p=p+rand(-40,52); hist.push(p); }
  return {route,best,target,hist};
}

/* === Rendering === */
function init(){
  document.getElementById('srxDate').value = state.search.date;
  document.querySelectorAll('[data-tab]').forEach(btn=>btn.addEventListener('click', ()=>switchTab(btn.dataset.tab)));
  document.getElementById('bandRange')?.addEventListener('click', e=>{
    if(e.target.dataset.range){
      document.querySelectorAll('#bandRange button').forEach(b=>b.classList.toggle('on',b===e.target));
      renderBands();
    }
  });
  document.querySelectorAll('#srxChips input').forEach(cb=>{
    cb.addEventListener('change', updateChipCount);
  });
  const ac=document.getElementById('airlineChips');
  if(ac){
    ac.innerHTML = '<button class="airline-chip on" data-airline="all">全部</button>' +
      Object.keys(AIRLINES).map(k=>`<button class="airline-chip" data-airline="${k}">${AIRLINES[k].name}</button>`).join('');
    ac.querySelectorAll('.airline-chip').forEach(btn=>btn.addEventListener('click', ()=>setAirline(btn.dataset.airline)));
  }
  document.querySelectorAll('.trip-chip').forEach(btn=>{
    btn.addEventListener('click', ()=>setTripType(btn.dataset.trip));
  });
  document.querySelectorAll('.leg-chip').forEach(btn=>{
    btn.addEventListener('click', ()=>setLeg(btn.dataset.leg));
  });
  document.querySelectorAll('.cabin-chip').forEach(btn=>{
    btn.addEventListener('click', ()=>setCabin(btn.dataset.cabin));
  });
  setCabin(state.cabin, true);
  const qc=new URLSearchParams(location.search).get('cabin');
  if(qc && CABINS[qc]) setCabin(qc, true);
  document.getElementById('cpTabs')?.addEventListener('click', e=>{
    if(e.target.dataset.group) setCityGroup(e.target.dataset.group);
  });
  document.getElementById('cityMask')?.addEventListener('click', e=>{
    if(e.target.id==='cityMask') closeCityPicker();
  });
  updateChipCount();
  loadData();
  const h=(location.hash||'').replace('#','');
  if(['monitor','search','config'].includes(h)) switchTab(h);
  window.addEventListener('hashchange', ()=>{
    const t=(location.hash||'').replace('#','');
    if(['monitor','search','config'].includes(t)) switchTab(t);
  });
  setInterval(()=>{
    state.updated = new Date().toISOString().replace('T',' ').slice(0,19);
    document.getElementById('hdUpdated').textContent = '更新于 '+state.updated;
  },60000);
}

function switchTab(tab){
  document.querySelectorAll('.tab-content').forEach(s=>s.classList.toggle('active', s.id==='tab-'+tab));
  document.querySelectorAll('#mainnav .mtab, .mobnav button').forEach(b=>b.classList.toggle('active', b.dataset.tab===tab));
  if(tab==='monitor') renderMonitor();
  if(history.replaceState) history.replaceState(null,null,'#'+tab);
}

function loadData(refresh=false){
  if(state.live && liveData){
    // 真实模式：直接从最新快照派生，不再生成任何假数据
    deriveFlights();
    document.getElementById('hdUpdated').textContent = '真实数据 · '+state.updated;
  } else {
    // 真实数据尚未加载：留空，不用演示数据冒充
    state.flights=[]; state.returnFlights=[]; state.mirror=[];
  }
  updateTripUI();
  renderSearch();
  renderOverview();
  renderMonitor();
  if(refresh) showToast(state.live?'已读取最新真实数据':'等待真实数据加载');
}

function addDays(iso, n){
  const d=new Date(iso); d.setDate(d.getDate()+n); return d.toISOString().split('T')[0];
}

function updateTripUI(){
  const round = state.tripType==='round';
  const rdWrap=document.getElementById('returnDateWrap');
  if(rdWrap) rdWrap.hidden=!round;
  document.querySelectorAll('.trip-chip').forEach(b=>b.classList.toggle('on',b.dataset.trip===state.tripType));
  const legBar=document.getElementById('legSwitch');
  if(legBar) legBar.hidden=!round;
  const totalBar=document.getElementById('roundSummary');
  if(totalBar) totalBar.hidden=!round;
  document.querySelectorAll('.leg-chip').forEach(b=>b.classList.toggle('on',b.dataset.leg===state.activeLeg));
  const outEl=document.getElementById('legOutRoute'), backEl=document.getElementById('legBackRoute');
  if(outEl) outEl.textContent=`${CITIES[state.search.from]||state.search.from}→${CITIES[state.search.to]||state.search.to} ${state.search.date.slice(5)}`;
  if(backEl) backEl.textContent=`${CITIES[state.search.to]||state.search.to}→${CITIES[state.search.from]||state.search.from} ${state.search.returnDate.slice(5)}`;
}

function setTripType(t){
  state.tripType=t; state.activeLeg='out';
  if(t==='round' && !state.search.returnDate) state.search.returnDate=addDays(state.search.date,7);
  updateTripUI();
  regenFlights();
  showToast(t==='round'?'已切换往返模式 · 可选择去程/回程':'已切换单程模式');
}

function renderRoundSummary(){
  const el=document.getElementById('roundSummary');
  if(!el || state.tripType!=='round') return;
  const outBest = state.flights.length ? Math.min(...state.flights.map(priceOf)) : 0;
  const backBest = state.returnFlights.length ? Math.min(...state.returnFlights.map(priceOf)) : 0;
  const total = outBest + backBest;
  el.innerHTML = `
    <span>去程最低 <b>${fmtMoney(outBest)}</b></span>
    <span class="rs-plus">+</span>
    <span>回程最低 <b>${fmtMoney(backBest)}</b></span>
    <span class="rs-eq">=</span>
    <span class="rs-total">往返合计 <b>${fmtMoney(total)}</b> <em>${cabin().label}</em></span>
  `;
}

function setLeg(leg){
  state.activeLeg=leg;
  updateTripUI();
  renderSearch();
}

// 真实快照主数据（由 liveToFlights 生成），所有检索/筛选只从这里派生，不再随机造数据
let realFlights = [];

// 从真实快照按当前检索条件派生航班；无真实数据则留空，不造假
function deriveFlights(){
  if(!state.live || !realFlights.length){ state.flights=[]; state.returnFlights=[]; state.mirror=[]; return; }
  const from=state.search.from, to=state.search.to;
  const match = realFlights.filter(f=>f.from===from && f.to===to);
  // 往返是一口价、单条代表整个来回；有往返报价时优先用它，不再拆去/回
  const roundTrip = match.filter(f=>f.legTag==='往返');
  if(roundTrip.length){
    state.flights = roundTrip;
    state.returnFlights = [];           // 价格已含回程，避免重复计
  } else {
    state.flights = match.filter(f=>!f.legTag || f.legTag==='去程');
    state.returnFlights = state.tripType==='round' ? match.filter(f=>f.legTag==='回程') : [];
  }
  state.mirror = state.flights.slice(0,10);
}

function regenFlights(){
  deriveFlights();
  renderSearch(); renderOverview(); renderMonitor(); renderBands();
}

function onReturnDateChange(){
  state.search.returnDate=document.getElementById('srxReturnDate').value;
  if(state.tripType==='round' && state.search.returnDate){
    deriveFlights();
    renderSearch();
  }
}

function renderMonitor(){
  const routesEl=document.getElementById('monRoutes');
  const listEl=document.getElementById('monList');
  if(!routesEl||!listEl) return;

  // ===== 真实数据：低价榜单（所有航段×舱位按当前价从低到高） =====
  if(state.live && liveData && liveData.routes){
    const histAll = liveData.history || {};
    const rows = [];
    liveData.routes.forEach(r=>{
      r.legs.forEach(leg=>{
        Object.entries(leg.cabins||{}).forEach(([cname,c])=>{
          if(c.price==null) return;                 // 该舱位无真实报价则跳过
          const key = r.id+'|'+leg.tag+'|'+cname;   // 与采集脚本 history 的 key 一致
          const hist = histAll[key] || [c.price];
          const prev = hist.length>1 ? hist[hist.length-2] : (c.prev!=null?c.prev:null);
          const change = (prev!=null) ? Math.round(c.price-prev) : 0; // 负=降价(好), 正=涨价
          rows.push({
            label:r.label, legTag:leg.tag, cabin:cname,
            price:c.price, target:c.target, hit:!!c.hit,
            airline:c.airline||'Google Flights', link:c.link, date:leg.date,
            returnDate:leg.return_date||c.return_date||'',
            from:leg.from, to:leg.to, change, hist
          });
        });
      });
    });
    rows.sort((a,b)=>a.price-b.price);              // 低价榜单
    const hitCount = rows.filter(x=>x.hit).length;
    routesEl.innerHTML = '<div class="rank-hd">按当前价从低到高 · 共 '+rows.length+' 条真实报价 · '+hitCount+' 条达标</div>';
    listEl.innerHTML = rows.map((x,i)=>{
      const chg = x.change;
      const chgTxt = chg===0 ? '持平' : (chg<0 ? '↓ '+fmtMoney(-chg) : '↑ '+fmtMoney(chg));
      const chgCls = chg<0 ? 'down' : (chg>0 ? 'up' : 'flat');
      const spark = sparkSVG(x.hist.length>1?x.hist:[x.price,x.price], x.hit?'#0e8345':'#7b6fd1');
      const badge = x.hit ? '已达标 · 建议出手' : '未达标 · 继续监控';
      const isRT = x.legTag==='往返';
      const dateTxt = isRT && x.returnDate ? (x.date.slice(5)+' ↔ '+x.returnDate.slice(5)) : x.date;
      return '<div class="monwatch '+(x.hit?'hit':'')+'">'
        +'<div class="monwatch-h"><div class="monwatch-id">'
        +'<b>'+(i+1)+'. '+x.label+' <span class="rank-leg">'+x.legTag+' · '+x.cabin+'</span></b>'
        +'<span>'+dateTxt+' · '+x.airline+' · 目标 '+(x.target!=null?fmtMoney(x.target):'—')+'</span>'
        +'</div></div>'
        +'<div class="monwatch-main">'
        +'<span class="mk">'+(isRT?'往返打包价':'当前最优')+'</span>'
        +'<b style="color:'+(x.hit?'var(--green)':'var(--tx)')+'">'+fmtMoney(x.price)+'</b>'
        +'<span>'+x.from+(isRT?' ↔ ':' → ')+x.to+'</span>'
        +(x.link?'<a class="rank-link" href="'+x.link+'" target="_blank" rel="noopener">查看航班 ↗</a>':'')
        +'</div>'
        +'<div class="monwatch-svg">'+spark+'</div>'
        +'<div class="monwatch-foot">'
        +'<span>'+badge+'</span>'
        +'<span class="chg '+chgCls+'">24h 波动 '+chgTxt+'</span>'
        +'</div></div>';
    }).join('');
    return;
  }

  // ===== 演示数据（未接入真实数据源时的兜底） =====
  routesEl.innerHTML = ROUTES.map((r,i)=>`<button class="monwatch-route ${i===state.selectedRouteIndex?'on':''}" onclick="selectRoute(${i})">${r.label}<i>${r.date.slice(5)}</i></button>`).join('');
  const route = ROUTES[state.selectedRouteIndex];
  const watch = generateWatch(route);
  const isHit = watch.best.qual;
  const spark = sparkSVG(watch.hist, isHit?'#0e8345':'#7b6fd1');
  listEl.innerHTML = `
    <div class="monwatch ${isHit?'hit':''}">
      <div class="monwatch-h">
        <div class="monwatch-id">
          <b>${route.label}</b>
          <span>${cabin().label} · 目标直飞 ${fmtMoney(Math.round(route.th.direct*cabin().mult))} · 中转 ${fmtMoney(Math.round(route.th.transfer*cabin().mult))}</span>
        </div>
      </div>
      <div class="monwatch-main">
        <span class="mk">当前最优</span>
        <b style="color:${isHit?'var(--green)':'var(--tx)'}">${fmtMoney(watch.best.price)}</b>
        <span>${watch.best.name} · ${watch.best.depTime}→${watch.best.arrTime}</span>
        <span>来源：${PLATFORMS[watch.best.plat]?.name||watch.best.plat}</span>
      </div>
      <div class="monwatch-svg">${spark}</div>
      <div class="monwatch-foot">
        <span>${isHit?'已达标 · 建议出手':'未达标 · 继续监控'}</span>
        <span>24h 波动 ${rand(-120,120)}</span>
      </div>
    </div>
  `;
  renderBands();
}

function sparkSVG(data,color){
  const w=240,h=64,min=Math.min(...data),max=Math.max(...data),pad=4;
  const pts=data.map((v,i)=>{
    const x=pad+(i/(data.length-1))*(w-pad*2);
    const y=h-pad-((v-min)/(max-min||1))*(h-pad*2);
    return `${x},${y}`;
  }).join(' ');
  const last=data[data.length-1], first=data[0];
  const avg=data.reduce((a,b)=>a+b,0)/data.length;
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${w-pad}" cy="${h-pad-((last-min)/(max-min||1))*(h-pad*2)}" r="2.5" fill="${color}"/><line x1="${pad}" y1="${h-pad-((avg-min)/(max-min||1))*(h-pad*2)}" x2="${w-pad}" y2="${h-pad-((avg-min)/(max-min||1))*(h-pad*2)}" stroke="${color}" stroke-opacity=".25" stroke-dasharray="3 2"/></svg>`;
}

// 由真实快照生成航线列表（去重），供价带/概览使用
function realRoutes(){
  if(!state.live || !liveData || !liveData.routes) return ROUTES;
  return liveData.routes.map(r=>({
    id:r.id, label:r.label,
    from:(r.legs[0]||{}).from||'', to:(r.legs[0]||{}).to||'',
    date:(r.legs[0]||{}).date||''
  }));
}

function renderBands(){
  const days = document.querySelector('#bandRange button.on')?.dataset.range==='30'?30:14;
  const charts = document.getElementById('bandCharts');
  if(!charts) return;
  const routes = state.live ? realRoutes() : [];
  if(!routes.length){
    charts.innerHTML = '<div class="muted" style="padding:14px;font-size:12px">等待真实数据采集后显示价带</div>';
    return;
  }
  charts.innerHTML = routes.map((r,idx)=>{
    const data=generateBand(r,days);
    const valid=data.filter(d=>d.price!=null);
    const min=valid.length?Math.min(...valid.map(d=>d.price)):null;
    return `<div class="band-card"><div class="tt"><span>${r.label}</span><span class="muted">${min!=null?'最低 '+fmtMoney(min):'历史采集中'}</span></div><canvas id="band-${idx}"></canvas></div>`;
  }).join('');
  requestAnimationFrame(()=>{
    routes.forEach((r,idx)=>drawBandCanvas(r,days,idx));
  });
}

function drawBandCanvas(route,days,idx){
  const canvas=document.getElementById(`band-${idx!=null?idx:route.from+'-'+route.to}`);
  if(!canvas) return;
  const data=generateBand(route,days).filter(d=>d.price!=null);
  if(!data.length) return;
  const rect=canvas.getBoundingClientRect();
  const dpr=Math.min(window.devicePixelRatio||1,2);
  canvas.width=(rect.width||280)*dpr; canvas.height=90*dpr;
  const ctx=canvas.getContext('2d'); ctx.scale(dpr,dpr);
  const w=canvas.width/dpr,h=canvas.height/dpr;
  const min=Math.min(...data.map(d=>d.price)),max=Math.max(...data.map(d=>d.price));
  const pad={l:28,r:8,t:10,b:20};
  const bw=(w-pad.l-pad.r)/days;
  // bars
  data.forEach((d,i)=>{
    const x=pad.l+i*bw+bw*0.15;
    const barH=((d.price-min)/(max-min||1))*(h-pad.t-pad.b-10);
    const y=h-pad.b-barH;
    ctx.fillStyle = d.price===min?'rgba(14,131,69,.85)':'rgba(90,108,125,.45)';
    ctx.fillRect(x,y,bw*0.7,barH);
    // date label every 3
    if(i%3===0 || i===data.length-1){
      ctx.fillStyle=getComputedStyle(document.body).getPropertyValue('--mut').trim()||'#5a6c7d';
      ctx.font='10px sans-serif';
      ctx.textAlign='center';
      ctx.fillText(d.date.slice(5),x+bw*0.35,h-6);
    }
  });
  // y labels
  ctx.fillStyle=getComputedStyle(document.body).getPropertyValue('--mut').trim()||'#5a6c7d';
  ctx.font='10px sans-serif'; ctx.textAlign='right';
  ctx.fillText('RM '+Math.round(max).toLocaleString(),pad.l-4,pad.t+8);
  ctx.fillText('RM '+Math.round(min).toLocaleString(),pad.l-4,h-pad.b);
}

function selectRoute(i){ state.selectedRouteIndex=i; loadData(); }

function renderSearch(){
  const list = document.getElementById('srxList');
  const mirror = document.getElementById('mirrorList');
  const meta = document.getElementById('resultMeta');
  const sub = document.getElementById('resultSub');
  if(!list) return;
  const q = (document.getElementById('srxQ')?.value||'').trim().toLowerCase();
  const onlyqual = document.getElementById('fonlyqual')?.checked;
  const isBack = state.tripType==='round' && state.activeLeg==='back';
  const source = isBack ? state.returnFlights : state.flights;
  let data = source.filter(f=>{
    if(f.live && f.liveCabin && f.liveCabin !== state.cabin) return false;  // 真实数据按舱位显示对应行
    if(onlyqual && !qualOf(f)) return false;
    if(state.search.airline!=='all' && !f.code.startsWith(state.search.airline)) return false;
    if(q && !(`${f.code} ${f.airline} ${f.from} ${f.to}`.toLowerCase().includes(q))) return false;
    return true;
  });
  const sort = document.getElementById('srxSort')?.value || 'price';
  if(sort==='price') data.sort((a,b)=>priceOf(a)-priceOf(b));
  if(sort==='dep') data.sort((a,b)=>a.depTime.localeCompare(b.depTime));
  if(sort==='dur') data.sort((a,b)=>parseInt(a.dur)-parseInt(b.dur));
  const legTxt = state.tripType==='round' ? (isBack?'回程':'去程')+' · ' : '';
  meta.textContent = `${data.length} / ${source.length} 行 · ${cabin().label} · ${legTxt}${isBack?state.search.returnDate.slice(5):state.search.date.slice(5)}`;
  sub.textContent = state.live
    ? `真实快照 · 来源 Google Flights（SerpApi）· 更新 ${state.updated.slice(11,19)}`
    : `等待真实数据采集`;
  renderRoundSummary();
  list.innerHTML = data.map(f=>{
    const price = priceOf(f), th = thOf(f), qual = qualOf(f);
    const diff = price - th;
    const stateTxt = qual?'真达标':(Math.abs(diff)<=50?'擦边':'未达标');
    const stClass = qual?'qual':(stateTxt==='擦边'?'warn':'bad');
    const tags=[];
    if(qual) tags.push('<span class="tag qual">真达标</span>');
    else if(stateTxt==='擦边') tags.push('<span class="tag warn">擦边</span>');
    else tags.push('<span class="tag">未达标</span>');
    tags.push(`<span class="tag cabintag">${cabin().label}</span>`);
    if(f.lcc) tags.push('<span class="tag">廉航</span>');
    if(f.few) tags.push('<span class="tag risk">余少</span>');
    if(f.tag) tags.push('<span class="tag">'+f.tag+'</span>');
    if(f.cross) tags.push('<span class="tag">+1</span>');
    if(f.via) tags.push('<span class="tag">经 '+f.via+'</span>');
    const other = Object.keys(CABINS).filter(k=>k!==state.cabin).map(k=>`${CABINS[k].short} ${f.prices[k].toLocaleString()}`).join(' · ');
    return `
      <div class="flight-row ${qual?'hit':''}">
        <div class="airlogo" style="background:${f.color}">${f.code.substring(0,2)}</div>
        <div class="info">
          <div class="code">${f.code}</div>
          <div class="airline">${f.airline}${f.via?' · 中转':' · 直飞'} · ${f.date.slice(5)}</div>
          <div class="tags">${tags.join('')}</div>
        </div>
        <div>
          <div class="time">${f.depTime}→${f.arrTime}</div>
          <div class="dur">${f.dur}</div>
        </div>
        <div class="state">
          <span class="st-main ${stClass}">${stateTxt}</span>
          <span class="st-sub">${f.sources}源</span>
        </div>
        <div class="price">
          <b>${fmtMoney(price)}</b>
          <div><s>线${fmtMoney(th)}</s></div>
          <div class="prices-mini">${other}</div>
        </div>
        <div class="acts">
          <button title="关注"><svg class="ic"><use href="#i-star"/></svg></button>
          <button title="打开"><svg class="ic"><use href="#i-arrow-right"/></svg></button>
        </div>
      </div>
    `;
  }).join('') || '<div class="muted" style="padding:20px;text-align:center">暂无匹配航班</div>';

  if(mirror){
    mirror.innerHTML = source.slice(0,10).map(f=>`
      <div class="mirror-row">
        <div class="airlogo" style="background:${f.color}">${f.code.substring(0,2)}</div>
        <div class="info">
          <div class="code">${f.code}</div>
          <div class="time">${f.depTime} → ${f.arrTime} · ${f.dur} · ${f.date.slice(5)}</div>
        </div>
        <div class="price ${qualOf(f)?'qual':''}">${fmtMoney(priceOf(f))}</div>
      </div>
    `).join('');
  }
}

function renderOverview(){
  const el = document.getElementById('ovBands');
  if(!el) return;
  const route = realRoutes()[state.selectedRouteIndex] || ROUTES[state.selectedRouteIndex];
  const data = generateBand(route,14);
  if(data.length===1 && data[0].empty){
    el.innerHTML = '<div class="muted" style="padding:12px;font-size:12px">该航线暂无足够真实历史采样，随每日采集逐步累积</div>';
    return;
  }
  const min = Math.min(...data.map(d=>d.price));
  el.innerHTML = data.map(d=>`
    <div class="ov-day ${d.price===min?'best':''}">
      <div class="d">${d.date.slice(0,5)}</div>
      <div class="p">${fmtMoney(d.price).replace('RM ','')}</div>
    </div>
  `).join('');
}

function setAirline(a){
  if(!AIRLINES[a] && a!=='all') return;
  state.search.airline=a;
  document.querySelectorAll('.airline-chip').forEach(b=>b.classList.toggle('on', b.dataset.airline===a));
  renderSearch();
  showToast(a==='all'?'显示全部航空公司':'已筛选 '+(AIRLINES[a]?.name||a));
}

/* === City picker === */
let cityTarget='from', cityGroup='domestic';
function openCityPicker(t){
  cityTarget=t;
  document.getElementById('cpTitle').textContent = t==='from'?'选择出发城市':'选择到达城市';
  document.getElementById('cityMask').hidden=false;
  document.getElementById('cpSearch').value='';
  document.querySelectorAll('#cpTabs button').forEach(b=>b.classList.toggle('on',b.dataset.group===cityGroup));
  renderCityGrid();
}
function closeCityPicker(){ document.getElementById('cityMask').hidden=true; }
function setCityGroup(g){
  cityGroup=g;
  document.querySelectorAll('#cpTabs button').forEach(b=>b.classList.toggle('on',b.dataset.group===g));
  document.getElementById('cpSearch').value='';
  renderCityGrid();
}
function renderCityGrid(){
  const el=document.getElementById('cpGrid'); if(!el) return;
  const q=document.getElementById('cpSearch').value.trim().toLowerCase();
  let codes = q ? CITY_LIST.filter(c=>CITIES[c].includes(q)||c.toLowerCase().includes(q)) : CITY_GROUPS[cityGroup].cities;
  el.innerHTML = codes.length ? codes.map(c=>`
    <button class="cp-city" onclick="pickCity('${c}')">
      <b>${CITIES[c]}</b><span>${c}</span>
    </button>
  `).join('') : '<div class="cp-empty">没有匹配的城市</div>';
}
function pickCity(code){
  if(!CITIES[code]) return;
  document.getElementById(cityTarget==='from'?'srxFrom':'srxTo').value = CITIES[code];
  state.search[cityTarget]=code;
  regenFlights();
  closeCityPicker();
  showToast('已选择 ' + CITIES[code]);
}

function setCabin(c, silent=false){
  if(!CABINS[c]) return;
  state.cabin = c;
  document.querySelectorAll('.cabin-chip').forEach(b=>b.classList.toggle('on', b.dataset.cabin===c));
  const label = document.getElementById('cabinLabel');
  if(label) label.textContent = CABINS[c].label;
  if(silent) return;
  renderSearch(); renderOverview(); renderMonitor(); renderBands();
  showToast('已切换至 '+CABINS[c].label+' · 马币计价');
}

/* === Auto refresh & browser notifications === */
function initAutoUI(){
  document.getElementById('autoEnabled').checked = autoCfg.enabled;
  document.getElementById('autoInterval').value = String(autoCfg.interval);
  document.getElementById('autoHit').checked = autoCfg.hit;
  document.getElementById('autoDrop').checked = autoCfg.drop;
  document.getElementById('autoThreshold').value = autoCfg.threshold;
  updateNotifyBadge();
  renderNotifyLog();
  if(autoCfg.enabled) startAuto();
}

function updateNotifyBadge(){
  const badge=document.getElementById('autoBadge'), btn=document.getElementById('notifyBtn');
  const granted = (typeof Notification!=='undefined' && Notification.permission==='granted');
  badge.textContent = autoCfg.enabled ? (granted?'自动更新中 · 通知已授权':'自动更新中 · 未授权通知') : '未开启';
  badge.className = 'auto-badge '+(autoCfg.enabled?(granted?'on':'warn'):'off');
  if(btn) btn.textContent = granted?'通知已开启 ✓':'开启浏览器通知';
}

function saveAutoSettings(){
  autoCfg.interval = +document.getElementById('autoInterval').value || 60;
  autoCfg.hit = document.getElementById('autoHit').checked;
  autoCfg.drop = document.getElementById('autoDrop').checked;
  autoCfg.threshold = +document.getElementById('autoThreshold').value || 80;
  saveAutoCfg();
  if(autoCfg.enabled) startAuto();
  showToast('提醒设置已保存');
}

function toggleAuto(){
  autoCfg.enabled = document.getElementById('autoEnabled').checked;
  saveAutoCfg();
  if(autoCfg.enabled) startAuto(); else stopAuto();
  updateNotifyBadge();
  showToast(autoCfg.enabled?'自动更新已开启':'自动更新已关闭');
}

function startAuto(){
  clearInterval(refreshTimer); clearInterval(countdownTimer);
  if(!autoCfg.enabled) return;
  nextRefreshAt = Date.now() + autoCfg.interval*1000;
  refreshTimer = setInterval(doAutoRefresh, autoCfg.interval*1000);
  countdownTimer = setInterval(updateCountdown,1000);
  updateCountdown();
}

function stopAuto(){
  clearInterval(refreshTimer); clearInterval(countdownTimer);
  const el=document.getElementById('autoNext'); if(el) el.textContent='下次刷新 —';
}

function updateCountdown(){
  const el=document.getElementById('autoNext'); if(!el||!autoCfg.enabled) return;
  const s=Math.max(0,Math.round((nextRefreshAt-Date.now())/1000));
  el.textContent='下次刷新 '+s+'s';
}

function enableNotify(){
  if(typeof Notification==='undefined'){ showToast('当前浏览器不支持通知'); return; }
  if(Notification.permission==='granted'){ showToast('通知已开启'); updateNotifyBadge(); return; }
  Notification.requestPermission().then(p=>{
    showToast(p==='granted'?'通知已授权':'未授权，仍可在页面内看到提醒');
    updateNotifyBadge();
  });
}

function pushNotifyLog(title, body, kind){
  autoCfg.log = autoCfg.log || [];
  autoCfg.log.unshift({t:new Date().toISOString().replace('T',' ').slice(5,19),title,body,kind:kind||'info'});
  autoCfg.log = autoCfg.log.slice(0,30);
  saveAutoCfg();
  renderNotifyLog();
}

function fireNotification(title, body, kind){
  pushNotifyLog(title, body, kind);
  showToast(title+' · '+body);
  if(typeof Notification!=='undefined' && Notification.permission==='granted'){
    try{ new Notification(title,{body}); }catch(e){}
  }
}

function testNotify(){
  fireNotification('测试提醒 · 机票监控台','通知正常工作，马币价格提醒已就绪。','info');
}

function renderNotifyLog(){
  const el=document.getElementById('notifyLog'); if(!el) return;
  const logs=autoCfg.log||[];
  el.innerHTML = logs.length ? logs.map(l=>`
    <div class="al-item ${l.kind}">
      <div class="al-top"><b>${l.title}</b><span>${l.t}</span></div>
      <div class="al-body">${l.body}</div>
    </div>
  `).join('') : '<div class="al-empty">暂无提醒记录。开启自动刷新后，达标或降价时会在这里显示。</div>';
}

function clearNotifyLog(){ autoCfg.log=[]; saveAutoCfg(); renderNotifyLog(); showToast('提醒记录已清空'); }

function doAutoRefresh(){
  // 真实模式：重新读取 GitHub 上的真实快照（数据由后台 SerpApi 定时采集写入），不本地造价
  priceTick++;
  nextRefreshAt = Date.now()+autoCfg.interval*1000;
  const before = {};
  realFlights.forEach(f=>{ before[f.code+'|'+f.liveCabin]=priceOf(f); });
  fetchLiveData().then(changed=>{
    if(!changed){ showToast('数据未变化'); return; }
    deriveFlights();
    renderSearch(); renderOverview(); renderMonitor(); renderBands();
    const alerts=[];
    state.flights.forEach(f=>{
      const id=f.code+'|'+f.liveCabin, p=priceOf(f), b=before[id];
      const key = f.routeId;
      if(autoCfg.hit && qualOf(f) && b!=null) alerts.push({k:'hit',t:`${f.label||key} ${cabin().label}达标`,b:`${fmtMoney(p)} ≤ 目标 ${fmtMoney(thOf(f))}`});
      if(autoCfg.drop && b!=null && b-p>=autoCfg.threshold) alerts.push({k:'drop',t:`${f.label||key} 降价提醒`,b:`${fmtMoney(b)} → ${fmtMoney(p)}（降 ${fmtMoney(b-p)}）`});
    });
    autoCfg.lowest = autoCfg.lowest||{};
    state.flights.forEach(f=>{
      const id=f.code+'|'+f.liveCabin, p=priceOf(f);
      if(!autoCfg.lowest[id] || p<autoCfg.lowest[id]) autoCfg.lowest[id]=p;
    });
    saveAutoCfg();
    alerts.slice(0,3).forEach(a=>fireNotification(a.t,a.b,a.k));
    if(!alerts.length) showToast('已读取最新真实数据');
  });
}

function applyFilters(){ renderSearch(); }

function updateChipCount(){
  const checked = [...document.querySelectorAll('#srxChips input:checked')].map(cb=>cb.value);
  state.search.chips = checked;
  document.getElementById('platCount').textContent = `渠道 ${checked.length}`;
}

function toggleProbe(){
  state.probeOpen=!state.probeOpen;
  const el=document.getElementById('srxProbe');
  const btn=document.getElementById('probeToggleBtn');
  el.hidden = !state.probeOpen;
  btn.innerHTML = `<svg class="ic"><use href="#i-search"/></svg> ${state.probeOpen?'收起探针':'展开探针'}`;
}

function toggleOverview(){
  state.overview=!state.overview;
  const el=document.getElementById('srxOverview');
  const btn=document.getElementById('ovToggleBtn');
  el.hidden = !state.overview;
  btn.innerHTML = `<svg class="ic"><use href="#i-chart"/></svg> ${state.overview?'收起概览':'展开概览'}`;
}

function toggleMoreTools(btn){
  const pop=document.getElementById('moreToolsPop');
  const open=!pop.classList.contains('open');
  pop.classList.toggle('open',open);
  btn.setAttribute('aria-expanded',open);
}

function runProbe(){
  if(!state.live){ showToast('真实数据尚未加载，请稍候'); return; }
  const from=document.getElementById('srxFrom').value, to=document.getElementById('srxTo').value, date=document.getElementById('srxDate').value;
  if(!date){ showToast('请选择去程日期'); return; }
  state.search.from = Object.keys(CITIES).find(k=>CITIES[k]===from)||from;
  state.search.to = Object.keys(CITIES).find(k=>CITIES[k]===to)||to;
  state.search.date = date;
  if(state.tripType==='round'){
    const rd=document.getElementById('srxReturnDate').value;
    if(rd && rd < date){ showToast('回程日期不能早于去程'); return; }
    state.search.returnDate=rd||addDays(date,7);
    document.getElementById('srxReturnDate').value=state.search.returnDate;
  }
  deriveFlights();
  renderSearch(); renderOverview();
  const n = state.flights.length + state.returnFlights.length;
  showToast(n ? ('真实快照命中 '+n+' 条报价') : '该航线暂无真实采集数据（仅监控已配置航线）');
}

function swapEnds(){
  const a=document.getElementById('srxFrom'), b=document.getElementById('srxTo');
  const t=a.value; a.value=b.value; b.value=t;
  state.search.from=Object.keys(CITIES).find(k=>CITIES[k]===a.value)||a.value;
  state.search.to=Object.keys(CITIES).find(k=>CITIES[k]===b.value)||b.value;
  regenFlights();
}

function toggleBatch(){ showToast('组合队列功能在演示模式暂未启用'); }
function platAll(v){ document.querySelectorAll('#srxChips input').forEach(cb=>cb.checked=v); updateChipCount(); }
function switchView(){ showToast('矩阵视图在演示模式暂未启用'); }
function openHealth(){ showToast('字段健康在演示模式暂未启用'); }
function exportCSV(){ showToast('导出功能在演示模式暂未启用'); }
function toggleMoreFilters(){ showToast('更多筛选在演示模式暂未启用'); }
function foldMirror(){ document.getElementById('srxMirror').hidden=true; }

function saveConfig(){
  state.user.name = document.getElementById('cfgName').value;
  state.user.th.direct = +document.getElementById('cfgDirect').value || 1040;
  state.user.th.transfer = +document.getElementById('cfgTransfer').value || 975;
  state.user.routesTxt = document.getElementById('cfgRoutes').value;
  loadData();
  showToast('配置已保存');
}
function resetConfig(){ showToast('已重置为默认'); }

function renderConfigChannels(){
  const names={dingtalk:'钉钉机器人',email:'邮件',ntfy:'ntfy',bark:'Bark'};
  const el=document.getElementById('cfgChannels');
  if(!el) return;
  el.innerHTML = Object.keys(names).map((k,i)=>`
    <div class="cfg-ch">
      <span class="status ${i===0?'':'off'}"></span>
      <div><b>${names[k]}</b><span>${i===0?'已启用 · 最近成功 11-18 19:06':'未配置'}</span></div>
    </div>
  `).join('');
}

let toastTimer;
function showToast(msg){
  let t=document.getElementById('toast');
  if(!t){ t=document.createElement('div'); t.id='toast'; document.body.appendChild(t); }
  t.textContent=msg; t.className='toast show';
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove('show'),2500);
}

// expose globals for inline onclicks
Object.assign(window,{switchTab,selectRoute,loadData,runProbe,swapEnds,toggleProbe,toggleOverview,toggleMoreTools,platAll,applyFilters,setCabin,setAirline,setTripType,setLeg,onReturnDateChange,openCityPicker,closeCityPicker,setCityGroup,renderCityGrid,pickCity,switchView,openHealth,exportCSV,toggleMoreFilters,foldMirror,saveConfig,resetConfig,toggleBatch,enableNotify,testNotify,saveAutoSettings,toggleAuto,clearNotifyLog});

// ============ 真实数据源（GitHub Pages / SerpApi 采集） ============
const LIVE_DATA_URL = 'https://jerserry.github.io/flight-monitor/prices.json';
let liveData = null;

// 把 GitHub 采集格式转换成页面航班对象
function liveToFlights(){
  if(!liveData || !liveData.routes) return null;
  const cabinMap = {'经济舱':'economy','商务舱':'business','头等舱':'first'};
  const out = [];
  liveData.routes.forEach(r=>{
    r.legs.forEach(leg=>{
      // 先收集该航段所有真实舱位价，供同一行的“其他舱位”参考价使用
      const realByCabin = {};
      Object.entries(leg.cabins||{}).forEach(([cn,c])=>{
        const ck = cabinMap[cn]; if(ck && c.price!=null) realByCabin[ck]=c.price;
      });
      Object.entries(leg.cabins||{}).forEach(([cn,c])=>{
        if(c.price==null) return;
        const ck = cabinMap[cn] || 'economy';
        const base = c.price;               // 该舱位真实价格
        // 三种舱位价格：优先用真实采集值，没有才按倍率推算（标注为推算）
        const prices = {};
        Object.keys(CABINS).forEach(k=>{
          prices[k] = realByCabin[k] != null ? realByCabin[k]
                    : Math.round(base * CABINS[k].mult / CABINS[ck].mult);
        });
        prices[ck] = base;
        const code = (c.airline||'FL').replace(/[^A-Za-z]/g,'').substring(0,2).toUpperCase() || 'FL';
        // 稳定编号：同一航段+舱位固定，便于刷新前后对比与降价判断
        const stableNo = seed(r.id+'|'+leg.tag+'|'+cn) % 9000 + 1000;
        out.push({
          code: code + stableNo,
          airline: c.airline || 'Google Flights',
          color: '#7b6fd1',
          from: leg.from, to: leg.to, date: leg.date,
          returnDate: leg.return_date || '',
          depTime: '--:--', arrTime: '--:--', dur: '—', cross:false,
          prices,
          th: c.target != null ? c.target : econBase,
          qual: !!c.hit,
          state: c.hit ? '真达标' : (c.drop>0 ? '降价' : '未达标'),
          sources: 1, tag:'真实', lcc:false, few:false,
          live:true, liveCabin:ck, link:c.link, level:c.level, drop:c.drop, prev:c.prev,
          routeId:r.id, legTag:leg.tag
        });
      });
    });
  });
  return out.length ? out : null;
}

function applyLiveData(){
  if(!realFlights.length) return false;
  state.live = true;
  state.updated = liveData.updated || '';

  // 真实数据加载后，默认选中第一条真实航线（避免检索页停在写死的演示城市）
  const firstReal = (liveData.routes && liveData.routes[0]) || null;
  if(firstReal){
    const fl = firstReal.legs && firstReal.legs[0];
    if(fl && fl.from && fl.to){
      state.search.from = fl.from;
      state.search.to = fl.to;
      state.search.date = fl.date || state.search.date;
      const fromEl=document.getElementById('srxFrom'), toEl=document.getElementById('srxTo'), dateEl=document.getElementById('srxDate');
      if(fromEl) fromEl.value = CITIES[fl.from] || fl.from;
      if(toEl) toEl.value = CITIES[fl.to] || fl.to;
      if(dateEl && fl.date) dateEl.value = fl.date;
      const backEl=document.getElementById('srxReturnDate');
      const retLeg=(firstReal.legs||[]).find(l=>l.tag==='回程');
      if(backEl && retLeg){ state.search.returnDate=retLeg.date; backEl.value=retLeg.date; }
    }
  }

  deriveFlights();   // 按当前检索条件从真实快照派生
  // 更新顶部时间与横幅
  const hd = document.getElementById('hdUpdated');
  if(hd) hd.textContent = '真实数据 · '+state.updated;
  const strip = document.getElementById('demoStrip');
  if(strip){
    strip.classList.remove('demo-strip');
    strip.classList.add('live-strip');
    strip.style.background=''; strip.style.borderColor=''; strip.style.color='';
    strip.innerHTML='<span class="demoTag live-tag">LIVE</span>'+
      '<span>真实数据：Google Flights 采集 · 马币 RM · 更新于 '+(liveData.updated||'—')+'</span>';
  }
  renderSearch(); renderOverview(); renderMonitor(); renderBands();
  return true;
}

function fetchLiveData(){
  return fetch(LIVE_DATA_URL + '?t=' + Date.now())
    .then(r=>r.json())
    .then(d=>{
      // 忽略仍标记为演示的数据
      if(d && !d.demo && d.routes && d.routes.length){
        const prev = liveData ? JSON.stringify(liveData.routes) : '';
        const changed = prev !== JSON.stringify(d.routes);
        liveData = d;
        const flights = liveToFlights();
        if(flights){
          realFlights = flights.slice();
          applyLiveData();
        }
        return changed;
      }
      return false;
    })
    .catch(e=>{ return false; });
}

/* SallerMoon · 深浅主题切换（记忆到 localStorage） */
function applyTheme(theme){
  document.documentElement.setAttribute('data-theme', theme==='dark'?'dark':'light');
  const icon=document.getElementById('themeIcon');
  if(icon) icon.setAttribute('href', theme==='dark'?'#i-sun':'#i-moon');
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta) meta.setAttribute('content', theme==='dark'?'#141024':'#f6f3fa');
}
function toggleTheme(){
  const cur=document.documentElement.getAttribute('data-theme')==='dark'?'dark':'light';
  const next=cur==='dark'?'light':'dark';
  applyTheme(next);
  try{ localStorage.setItem('sallermoon-theme', next); }catch(e){}
}
function initTheme(){
  let saved='light';
  try{ saved=localStorage.getItem('sallermoon-theme')||'light'; }catch(e){}
  applyTheme(saved);
}

window.addEventListener('DOMContentLoaded', ()=>{
  initTheme();
  init();
  renderConfigChannels();
  initAutoUI();
  fetchLiveData();   // 尝试接入真实数据源
});
window.addEventListener('resize', ()=>{ setTimeout(drawBandCanvas,50); });
