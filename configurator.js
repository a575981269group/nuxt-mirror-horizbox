/* ============================================================
   horizbox — configurator.js
   Instant Box Configurator
   盒型 / 尺寸(in↔cm) / 材质 / 工艺 / 数量阶梯
   + CSS 3D 实时预览 + 交期与 DDP 时效 + 免费刀模 SVG 下载
   + 参数一键发 WhatsApp + 询盘提交到后台 /api/lead
   ============================================================ */
'use strict';

/* ---------------- i18n ---------------- */
const I18N = {
  en:{
    'cfg.toEst':'← Back to site','cfg.backHome':'← Back to site',
    'cfg.kicker':'INSTANT BOX CONFIGURATOR',
    'cfg.title':'Configure your box in 30 seconds',
    'cfg.sub':'Pick a style, set the size in inches or centimetres, choose material and finishing — see a live 3D preview, production lead time, DDP transit estimate, and download a free dieline before you even talk to us.',
    'cfg.step1':'Box style','cfg.step2':'Dimensions','cfg.step3':'Material','cfg.step4':'Finishing (optional)','cfg.step5':'Quantity',
    'cfg.dimNote':'Internal dimensions. Need help sizing? Tell us your product size and we will size the box for you — free.',
    'cfg.ship':'Freight to USA','cfg.sea':'Sea freight (DDP) — 15–20 days','cfg.air':'Air freight (DDP) — 5–7 days',
    'cfg.dest':'Destination ZIP / city',
    'cfg.preview':'Live 3D preview','cfg.dragHint':'Drag to rotate',
    'cfg.spec':'Your specification','cfg.leadLbl':'Production','cfg.transitLbl':'DDP to USA',
    'cfg.dieline':'📐 Download free dieline','cfg.wa':'💬 Get WhatsApp quote',
    'cfg.leadTitle':'Send this spec for a formal quote',
    'cfg.leadSub':'We reply within 24 hours with a firm quote and a print-ready dieline.',
    'cfg.name':'Your name','cfg.contact':'Email or WhatsApp','cfg.notes':'Notes (optional)','cfg.submit':'Send my spec →',
    'cfg.foot':'※ Lead times are planning estimates for standard specs. Exact schedule confirmed with your dieline and artwork. EXW / FOB / DDP available.',
    'cfg.dielineNote':'Scale 1:1 in millimetres. Solid lines = cut, dashed lines = crease/fold. Open the SVG in any browser or vector editor, then Ctrl/Cmd + P to save as PDF at 100% scale.',
    'cfg.footTag':'Free dieline in 24h · Low MOQ from 100 pcs · FSC paper · DDP to the USA',
    /* dynamic */
    'cfg.style':'Style','cfg.size':'Size (L×W×H)','cfg.material':'Material','cfg.finish':'Finishing','cfg.qty':'Quantity',
    'cfg.moq':'MOQ','cfg.blank':'Blank area','cfg.vol':'Box volume','cfg.cbm':'Total volume','cfg.weight':'Est. total weight',
    'cfg.tier':'Volume tier','cfg.none':'none','cfg.days':'days','cfg.ok':'Below MOQ — sample order possible',
    'cfg.sent':'✅ Sent. We will reply within 24 hours.','cfg.sentFail':'⚠ Send failed — please use the WhatsApp button below.',
    'cfg.needContact':'Please add your name and an email or WhatsApp number.'
  },
  zh:{
    'cfg.toEst':'→ 成本估价器','cfg.backHome':'← 返回官网',
    'cfg.kicker':'盒型即时配置器',
    'cfg.title':'30 秒配好你的盒子',
    'cfg.sub':'选盒型、填尺寸（英寸/厘米可选）、挑材质与工艺——实时 3D 预览、生产周期、DDP 到美时效，还能先下载免费刀版图，再决定要不要找我们。',
    'cfg.step1':'盒型','cfg.step2':'尺寸','cfg.step3':'材质','cfg.step4':'工艺（可多选）','cfg.step5':'数量',
    'cfg.dimNote':'以上为内径尺寸。不确定怎么定尺寸？告诉我你的产品尺寸，我们免费帮你配盒。',
    'cfg.ship':'到美运输方式','cfg.sea':'海运（DDP）— 15–20 天','cfg.air':'空运（DDP）— 5–7 天',
    'cfg.dest':'目的地邮编 / 城市',
    'cfg.preview':'3D 实时预览','cfg.dragHint':'拖动可旋转',
    'cfg.spec':'你的规格单','cfg.leadLbl':'生产周期','cfg.transitLbl':'DDP 到美',
    'cfg.dieline':'📐 下载免费刀版图','cfg.wa':'💬 WhatsApp 发送报价',
    'cfg.leadTitle':'把这份规格发给我们拿正式报价',
    'cfg.leadSub':'我们 24 小时内回复正式报价与可印刷刀版图。',
    'cfg.name':'你的称呼','cfg.contact':'邮箱或 WhatsApp','cfg.notes':'备注（可选）','cfg.submit':'发送我的规格 →',
    'cfg.foot':'※ 以上周期为常规规格的排产估算，准确交期以刀版图与稿件确认为准。支持 EXW / FOB / DDP。',
    'cfg.dielineNote':'毫米 1:1 比例。实线 = 裁切，虚线 = 压痕/折线。用浏览器或矢量软件打开 SVG 后 Ctrl/Cmd + P 即可按 100% 比例存为 PDF。',
    'cfg.footTag':'24 小时免费刀版 · 100 个起订 · FSC 环保纸 · DDP 直达美国',
    'cfg.style':'盒型','cfg.size':'尺寸（长×宽×高）','cfg.material':'材质','cfg.finish':'工艺','cfg.qty':'数量',
    'cfg.moq':'起订量','cfg.blank':'展开面积','cfg.vol':'单箱体积','cfg.cbm':'整批体积','cfg.weight':'预估总重量',
    'cfg.tier':'数量阶梯','cfg.none':'无','cfg.days':'天','cfg.ok':'低于起订量 — 可先做样品',
    'cfg.sent':'✅ 已发送，我们 24 小时内回复。','cfg.sentFail':'⚠ 发送失败，请改用下方 WhatsApp 按钮。',
    'cfg.needContact':'请填写称呼，以及邮箱或 WhatsApp 号码。'
  }
};

/* ---------------- Data ---------------- */
const STYLES = [
  {id:'mailer',     zh:'飞机盒（邮寄盒）',     en:'Mailer Box',        enSub:'D2C unboxing standard · folds from one blank',
   zhSub:'D2C 开箱标配 · 一张纸板折成形',   moq:100, baseLead:12, dieline:'rsc'},
  {id:'rigid',      zh:'天地盖礼盒',           en:'Rigid Box',         enSub:'Lid & base setup box · premium gift packaging',
   zhSub:'天地盖精装盒 · 高端礼盒包装',      moq:200, baseLead:18, dieline:'tray'},
  {id:'folding',    zh:'折叠纸盒',             en:'Folding Carton',    enSub:'Retail carton · prints beautifully',
   zhSub:'零售纸盒 · 印刷效果出色',          moq:200, baseLead:15, dieline:'tuck'},
  {id:'corrugated', zh:'瓦楞外箱 (RSC)',        en:'Corrugated Shipper',enSub:'E-commerce shipper · Amazon FBA ready',
   zhSub:'电商外箱 · 符合亚马逊 FBA 要求',   moq:100, baseLead:12, dieline:'rsc'}
];

const MATERIALS = [
  {id:'kraft',    zh:'牛皮纸',        en:'Kraft',                   enSub:'Natural brown · recyclable', zhSub:'本色牛皮 · 可回收', gsm:300, color:'#c8a06a'},
  {id:'artboard', zh:'涂布白卡',      en:'Coated White Artboard',   enSub:'Bright white · best print',  zhSub:'高白白卡 · 印刷最佳', gsm:350, color:'#f3f2ee'},
  {id:'eflute',   zh:'E 楞瓦楞',      en:'E-flute Corrugated',      enSub:'Cushioned · shipping grade', zhSub:'缓冲保护 · 运输级',   gsm:450, color:'#d9c49b'}
];

const FINISHES = [
  {id:'matte',  zh:'哑膜',     en:'Matte Lamination'},
  {id:'soft',   zh:'触感膜',   en:'Soft-Touch'},
  {id:'foil',   zh:'烫金',     en:'Hot Gold Foil'},
  {id:'uv',     zh:'局部 UV',  en:'Spot UV'},
  {id:'emboss', zh:'击凸',     en:'Embossing'}
];

const QTYS = [
  {v:100,  d:0}, {v:250, d:3}, {v:500, d:6}, {v:1000, d:9}, {v:2500, d:12}, {v:5000, d:15}
];

const IN2CM = 2.54;

/* ---------------- State ---------------- */
let lang = 'en';   // 由 init() 按 localStorage / 浏览器语言设定

let unit = localStorage.getItem('hp-cfg-unit') || 'in';
const state = {
  style:'mailer', mat:'kraft',
  L:10, W:8, H:3,          // always stored in the CURRENT display unit
  fins:{}, qty:1000, ship:'sea', dest:''
};
let rx = -14, ry = -28;

const $ = s => document.querySelector(s);
const $$ = s => Array.prototype.slice.call(document.querySelectorAll(s));
const T = k => (I18N[lang] && I18N[lang][k]) || (I18N.en[k]) || k;
const nm = o => lang === 'zh' ? o.zh : o.en;
const sub = o => lang === 'zh' ? o.zhSub : o.enSub;

/* 单位换算：state 内存储的是当前单位下的数值，统一换成 cm 参与计算 */
function toCm(v){ return unit === 'in' ? v * IN2CM : v; }
function dimCm(){ return { L: toCm(state.L), W: toCm(state.W), H: toCm(state.H) }; }
function unitSuffix(){ return unit === 'in' ? 'in' : 'cm'; }
function n2(v, d){ return (Math.round(v * Math.pow(10, d)) / Math.pow(10, d)); }

/* ---------------- 3D preview ---------------- */
function currentStyle(){ return STYLES.find(s => s.id === state.style) || STYLES[0]; }
function currentMat(){ return MATERIALS.find(m => m.id === state.mat) || MATERIALS[0]; }

function renderBox(){
  const {L,W,H} = dimCm();
  const max = Math.max(L,W,H, 1);
  const s = Math.min(Math.max(90 / max, 1.2), 14);
  const w = L*s, h = H*s, d = W*s;
  const box = $('#cfgBox');
  box.style.width = w + 'px';
  box.style.height = h + 'px';
  box.style.transform = 'rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';

  const base = currentMat().color;
  const shade = (hex, f) => {
    const n = parseInt(hex.slice(1), 16);
    let r = (n>>16)&255, g = (n>>8)&255, b = n&255;
    r = Math.min(255, Math.max(0, Math.round(r*f)));
    g = Math.min(255, Math.max(0, Math.round(g*f)));
    b = Math.min(255, Math.max(0, Math.round(b*f)));
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  };
  const logo = '<div class="cfg-logo">horiz<em>box</em></div>';

  const faces = [
    // front
    {w:w, h:h, t:'translate3d(0,0,' + (d/2) + 'px)',                      c:shade(base,1.00), html:logo},
    // back
    {w:w, h:h, t:'translate3d(' + w + 'px,0,' + (-d/2) + 'px) rotateY(180deg)', c:shade(base,0.82), html:''},
    // right
    {w:d, h:h, t:'translate3d(' + w + 'px,0,' + (-d/2) + 'px) rotateY(-90deg)', c:shade(base,0.90), html:''},
    // left
    {w:d, h:h, t:'translate3d(0,0,' + (d/2) + 'px) rotateY(90deg)',       c:shade(base,0.86), html:''},
    // top
    {w:w, h:d, t:'translate3d(0,0,' + (-d/2) + 'px) rotateX(90deg)',      c:shade(base,1.10), html:''},
    // bottom
    {w:w, h:d, t:'translate3d(0,' + h + 'px,' + (d/2) + 'px) rotateX(-90deg)', c:shade(base,0.74), html:''}
  ];
  box.innerHTML = faces.map(f =>
    '<div class="cfg-face" style="width:' + f.w + 'px;height:' + f.h + 'px;transform:' + f.t + ';background:' + f.c + '">' + f.html + '</div>'
  ).join('');

  $('#cfgDims').innerHTML =
    '<div>L <b>' + n2(state.L,2) + ' ' + unitSuffix() + '</b></div>' +
    '<div>W <b>' + n2(state.W,2) + ' ' + unitSuffix() + '</b></div>' +
    '<div>H <b>' + n2(state.H,2) + ' ' + unitSuffix() + '</b></div>' +
    '<div>' + nm(currentStyle()) + '</div>';
}

/* ---------------- 计算 ---------------- */
function blankDims(){
  const {L,W,H} = dimCm();
  const st = currentStyle();
  if (st.dieline === 'tray'){
    const bw = L + 2*H, bh = W + 2*H;
    const lw = L + 0.4 + 2*(H*0.6), lh = W + 0.4 + 2*(H*0.6);
    return { w: bw + lw + 2, h: Math.max(bh, lh) };
  }
  if (st.dieline === 'tuck'){
    const g = 1.6;
    return { w: g + 2*W + 2*L, h: H*2.2 };
  }
  const g = 3.5;
  return { w: g + 2*W + 2*L, h: H + W };
}

function compute(){
  const {L,W,H} = dimCm();
  const st = currentStyle();
  const mt = currentMat();
  const b = blankDims();
  const blankArea = (b.w * b.h) / 10000;                 // m²
  const volPer = (L * W * H) / 1000;                     // litres
  const cbm = (L * W * H / 1e6) * state.qty;             // m³
  const weight = blankArea * (mt.gsm / 1000) * state.qty; // kg

  let lead = st.baseLead;
  const finCount = Object.keys(state.fins).filter(k => state.fins[k]).length;
  lead += Math.min(finCount, 4);
  if (state.qty >= 5000) lead += 4;
  else if (state.qty >= 2500) lead += 3;
  else if (state.qty >= 1000) lead += 2;
  else if (state.qty >= 500) lead += 1;

  const transit = state.ship === 'air' ? [5,7] : [15,20];
  const tier = (QTYS.find(q => q.v === state.qty) || {d:0}).d;
  const belowMoq = state.qty < st.moq;

  return { L,W,H, st, mt, blankArea, volPer, cbm, weight, lead, leadMax: lead + 3, transit, tier, belowMoq, finCount };
}

/* ---------------- 渲染 ---------------- */
function renderStyles(){
  const wrap = $('#cfgStyles'); wrap.innerHTML = '';
  STYLES.forEach(s => {
    const el = document.createElement('div');
    el.className = 'cfg-seg-item' + (state.style === s.id ? ' on' : '');
    el.innerHTML = '<div class="sw" style="background:linear-gradient(135deg,#fff 0%,#dfe6f0 100%)"></div>' +
                   '<div><div class="t1">' + nm(s) + '</div><div class="t2">' + sub(s) + '</div></div>';
    el.addEventListener('click', () => { state.style = s.id; renderStyles(); render(); });
    wrap.appendChild(el);
  });
}
function renderMats(){
  const wrap = $('#cfgMats'); wrap.innerHTML = '';
  MATERIALS.forEach(m => {
    const el = document.createElement('div');
    el.className = 'cfg-seg-item' + (state.mat === m.id ? ' on' : '');
    el.innerHTML = '<div class="sw" style="background:' + m.color + '"></div>' +
                   '<div><div class="t1">' + nm(m) + '</div><div class="t2">' + sub(m) + '</div></div>';
    el.addEventListener('click', () => { state.mat = m.id; renderMats(); render(); });
    wrap.appendChild(el);
  });
}
function renderFins(){
  const wrap = $('#cfgFins'); wrap.innerHTML = '';
  FINISHES.forEach(f => {
    const el = document.createElement('div');
    el.className = 'cfg-chip' + (state.fins[f.id] ? ' on' : '');
    el.textContent = nm(f);
    el.addEventListener('click', () => { state.fins[f.id] = !state.fins[f.id]; renderFins(); render(); });
    wrap.appendChild(el);
  });
}
function renderQtys(){
  const wrap = $('#cfgQtys'); wrap.innerHTML = '';
  QTYS.forEach(q => {
    const el = document.createElement('div');
    el.className = 'cfg-chip' + (state.qty === q.v ? ' on' : '');
    el.innerHTML = q.v.toLocaleString('en-US') + ' pcs';
    el.addEventListener('click', () => { state.qty = q.v; renderQtys(); render(); });
    wrap.appendChild(el);
  });
}

function finsText(){
  const ks = FINISHES.filter(f => state.fins[f.id]).map(f => nm(f));
  return ks.length ? ks.join(' · ') : T('cfg.none');
}

function render(){
  const r = compute();
  renderBox();

  const rows = [
    [T('cfg.style'),   nm(r.st)],
    [T('cfg.size'),    n2(state.L,2) + ' × ' + n2(state.W,2) + ' × ' + n2(state.H,2) + ' ' + unitSuffix()],
    [T('cfg.material'),nm(r.mt)],
    [T('cfg.finish'),  finsText()],
    [T('cfg.qty'),     state.qty.toLocaleString('en-US') + ' pcs'],
    [T('cfg.moq'),     r.st.moq + ' pcs' + (r.belowMoq ? ' · ' + T('cfg.ok') : ' ✓')],
    [T('cfg.blank'),   n2(r.blankArea,3) + ' m²'],
    [T('cfg.vol'),     n2(r.volPer,2) + ' L'],
    [T('cfg.cbm'),     n2(r.cbm,2) + ' m³'],
    [T('cfg.weight'),  n2(r.weight,1) + ' kg']
  ];
  $('#cfgSum').innerHTML = rows.map(x =>
    '<li><span>' + x[0] + '</span><span>' + x[1] + '</span></li>'
  ).join('');

  $('#cfgLead').textContent    = r.lead + '–' + r.leadMax + ' ' + (lang === 'zh' ? '天' : 'd');
  $('#cfgTransit').textContent = r.transit[0] + '–' + r.transit[1] + ' ' + (lang === 'zh' ? '天' : 'd');
  syncWa(r);
}

/* ---------------- WhatsApp ---------------- */
const WA = (window.SITE_CONFIG && window.SITE_CONFIG.wa) || '8618675845888';
function specText(r){
  const u = unitSuffix();
  if (lang === 'zh'){
    return '你好 horizbox，我要定制包装盒：\n' +
      '• 盒型：' + nm(r.st) + '\n' +
      '• 尺寸：' + n2(state.L,2) + ' × ' + n2(state.W,2) + ' × ' + n2(state.H,2) + ' ' + u + '\n' +
      '• 材质：' + nm(r.mt) + '\n' +
      '• 工艺：' + finsText() + '\n' +
      '• 数量：' + state.qty.toLocaleString('en-US') + ' 个\n' +
      '• 运输：' + (state.ship === 'air' ? '空运 DDP（5–7 天）' : '海运 DDP（15–20 天）') +
      (state.dest ? ' → ' + state.dest : '') + '\n' +
      '• 生产周期：' + r.lead + '–' + r.leadMax + ' 天\n' +
      '• 整批体积：' + n2(r.cbm,2) + ' m³（约 ' + n2(r.weight,1) + ' kg）\n' +
      '请帮我出正式报价与刀版图。';
  }
  return 'Hi horizbox — custom box enquiry:\n' +
    '• Style: ' + nm(r.st) + '\n' +
    '• Size: ' + n2(state.L,2) + ' × ' + n2(state.W,2) + ' × ' + n2(state.H,2) + ' ' + u + '\n' +
    '• Material: ' + nm(r.mt) + '\n' +
    '• Finishing: ' + finsText() + '\n' +
    '• Quantity: ' + state.qty.toLocaleString('en-US') + ' pcs\n' +
    '• Freight: ' + (state.ship === 'air' ? 'Air DDP (5–7 days)' : 'Sea DDP (15–20 days)') +
    (state.dest ? ' to ' + state.dest : '') + '\n' +
    '• Production: ' + r.lead + '–' + r.leadMax + ' days\n' +
    '• Total volume: ' + n2(r.cbm,2) + ' m³ (~' + n2(r.weight,1) + ' kg)\n' +
    'Please send a firm quote and the dieline.';
}
function syncWa(r){
  r = r || compute();
  $('#cfgWaBtn').href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(specText(r));
}

/* ============================================================
   Dieline（刀版图）生成 —— 输出 1:1 毫米 SVG
   ============================================================ */
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

/* 通用：由「列」生成盒坯轮廓（RSC / 折叠盒通用） */
function blankOutline(cols, topH, H, glue){
  // cols: [{w, topD, botD}]  cm
  const xs = [glue];
  cols.forEach(c => xs.push(xs[xs.length-1] + c.w));
  const n = cols.length;
  const pts = [];
  pts.push([xs[0], topH - cols[0].topD]);
  for (let i = 0; i < n; i++){
    pts.push([xs[i+1], topH - cols[i].topD]);
    if (i < n-1) pts.push([xs[i+1], topH - cols[i+1].topD]);
  }
  // 右边缘下行
  pts.push([xs[n], topH + H + cols[n-1].botD]);
  for (let i = n-1; i >= 0; i--){
    pts.push([xs[i], topH + H + cols[i].botD]);
    if (i > 0) pts.push([xs[i], topH + H + cols[i-1].botD]);
  }
  // 左边缘 + 糊边（glue flap）
  pts.push([glue, topH + H]);
  pts.push([0,    topH + H]);
  pts.push([0,    topH]);
  pts.push([glue, topH]);
  return pts;
}

/* 天地盖：十字形托盘 */
function trayOutline(L, W, wall){
  return [
    [wall, 0], [L+wall, 0], [L+wall, wall], [L+2*wall, wall],
    [L+2*wall, W+wall], [L+wall, W+wall], [L+wall, W+2*wall],
    [wall, W+2*wall], [wall, W+wall], [0, W+wall], [0, wall], [wall, wall]
  ];
}

function polyPath(pts, k){
  return pts.map((p,i) => (i ? 'L' : 'M') + n2(p[0]*k,2) + ' ' + n2(p[1]*k,2)).join(' ') + ' Z';
}
function linePath(a, b, k){
  return 'M' + n2(a[0]*k,2) + ' ' + n2(a[1]*k,2) + ' L' + n2(b[0]*k,2) + ' ' + n2(b[1]*k,2);
}

/* 字号/线宽随图幅缩放，保证导出后可读 */
let REF = 1000;                                  // 图幅参考尺寸（mm）
let F_DIM = 18, F_INFO = 16, F_TITLE = 22, F_FOOT = 13, SW_CUT = 1.6, SW_CREASE = 1.1;
function setScale(refmm){
  REF = Math.max(refmm, 120);
  F_DIM   = n2(REF * 0.018, 2);
  F_INFO  = n2(REF * 0.016, 2);
  F_TITLE = n2(REF * 0.022, 2);
  F_FOOT  = n2(REF * 0.013, 2);
  SW_CUT    = n2(REF * 0.0016, 2);
  SW_CREASE = n2(REF * 0.0011, 2);
}

function dimArrow(a, b, label, k){
  const mx = (a[0]+b[0])/2, my = (a[1]+b[1])/2;
  return '<g>' +
    '<line x1="' + n2(a[0]*k,2) + '" y1="' + n2(a[1]*k,2) + '" x2="' + n2(b[0]*k,2) + '" y2="' + n2(b[1]*k,2) + '" stroke="#2B6CFF" stroke-width="' + SW_CREASE + '"/>' +
    '<text x="' + n2(mx*k,2) + '" y="' + n2(my*k,2) + '" fill="#2B6CFF" font-size="' + F_DIM + '" font-family="Inter,Arial,sans-serif" text-anchor="middle" dy="-' + n2(F_DIM*0.35,2) + '">' + esc(label) + '</text>' +
    '</g>';
}

function dielineSVG(){
  const {L,W,H} = dimCm();
  const st = currentStyle();
  const K = 10;                       // cm → mm（1:1）
  const font = 'font-family="Inter,Arial,sans-serif"';
  const bd0 = blankDims();
  setScale(Math.max(bd0.w, bd0.h) * 10);

  let body = '', title = '', ox = 0, shapeHmm = 0;

  if (st.dieline === 'tray'){
    title = lang === 'zh' ? '天地盖礼盒 · 底盒 + 面盖' : 'Rigid box · base tray + lid';
    const wall = H, lidWall = H*0.6;
    const base = trayOutline(L, W, wall);
    const lid  = trayOutline(L+0.4, W+0.4, lidWall);
    const baseW = L + 2*wall, lidW = L+0.4+2*lidWall;
    const gap = 20;

    body += '<g transform="translate(0,0)">' + poly(base, K, wall, L, W) +
            '<text x="' + n2((L/2+wall)*K,2) + '" y="' + n2((W/2+wall)*K,2) + '" ' + font + ' font-size="' + F_DIM + '" fill="#8a94a6" text-anchor="middle">BASE</text></g>';
    body += '<g transform="translate(' + n2((baseW + gap/10)*K,2) + ',0)">' + poly(lid, K, lidWall, L+0.4, W+0.4) +
            '<text x="' + n2(((L+0.4)/2+lidWall)*K,2) + '" y="' + n2(((W+0.4)/2+lidWall)*K,2) + '" ' + font + ' font-size="' + F_DIM + '" fill="#8a94a6" text-anchor="middle">LID</text></g>';
    body += dimArrow([0, W+2*wall+1.2], [L+2*wall, W+2*wall+1.2], 'L ' + n2(L*10,0) + ' mm', K);
    body += dimArrow([L+2*wall+1.2, 0], [L+2*wall+1.2, W+2*wall], 'W ' + n2(W*10,0) + ' mm', K);
    shapeHmm = (W + 2*wall + 3) * 10;
    ox = baseW + gap/10 + lidW + 3;
  } else {
    const glue = st.dieline === 'tuck' ? 1.6 : 3.5;
    let cols, topH;
    if (st.dieline === 'tuck'){
      topH = H * 0.65;
      cols = [
        {w:W, topD:H*0.35, botD:H*0.35},
        {w:L, topD:H*0.35, botD:H*0.55},
        {w:W, topD:H*0.35, botD:H*0.35},
        {w:L, topD:H*0.65, botD:H*0.35}
      ];
      title = lang === 'zh' ? '折叠纸盒 · 直插式' : 'Folding carton · straight tuck end';
    } else {
      topH = W/2;
      cols = [
        {w:W, topD:W/2, botD:W/2},
        {w:L, topD:W/2, botD:W/2},
        {w:W, topD:W/2, botD:W/2},
        {w:L, topD:W/2, botD:W/2}
      ];
      title = st.id === 'corrugated'
        ? (lang === 'zh' ? '瓦楞外箱 RSC' : 'Corrugated shipper (RSC)')
        : (lang === 'zh' ? '飞机盒 / 邮寄盒 RSC' : 'Mailer box (RSC)');
    }

    const pts = blankOutline(cols, topH, H, glue);
    const totalW = glue + cols.reduce((s,c) => s + c.w, 0);
    const totalH = topH + H + Math.max.apply(null, cols.map(c => c.botD));

    // 裁切轮廓
    body += '<path d="' + polyPath(pts, K) + '" fill="none" stroke="#111827" stroke-width="' + SW_CUT + '" stroke-linejoin="round"/>';

    // 压痕线（横向）
    body += '<path d="' + linePath([glue, topH], [totalW, topH], K) + '" stroke="#2B6CFF" stroke-width="' + SW_CREASE + '" stroke-dasharray="3 2" fill="none"/>';
    body += '<path d="' + linePath([glue, topH + H], [totalW, topH + H], K) + '" stroke="#2B6CFF" stroke-width="' + SW_CREASE + '" stroke-dasharray="3 2" fill="none"/>';

    // 压痕线（纵向）
    let x = glue;
    const vs = [];
    cols.forEach(c => { x += c.w; vs.push(x); });
    vs.slice(0, vs.length-1).forEach(vx => {
      body += '<path d="' + linePath([vx, topH], [vx, topH + H], K) + '" stroke="#2B6CFF" stroke-width="' + SW_CREASE + '" stroke-dasharray="3 2" fill="none"/>';
    });
    // 糊边压痕
    body += '<path d="' + linePath([glue, topH], [glue, topH + H], K) + '" stroke="#2B6CFF" stroke-width="' + SW_CREASE + '" stroke-dasharray="3 2" fill="none"/>';

    // 标注
    const pL = [glue + W, topH + H/2], pL2 = [glue + W + L, topH + H/2];
    body += dimArrow(pL, pL2, 'L ' + n2(L*10,0) + ' mm', K);
    body += dimArrow([glue, topH + H/2], [glue + W, topH + H/2], 'W ' + n2(W*10,0) + ' mm', K);
    body += dimArrow([glue - 1.5, topH], [glue - 1.5, topH + H], 'H ' + n2(H*10,0) + ' mm', K);
    shapeHmm = (totalH + 3) * 10;
    ox = totalW + 3;
  }

  // 标题栏
  const stamp = new Date().toISOString().slice(0,10);
  const info = [
    ['Style', nm(st)],
    ['Size (L×W×H)', n2(L*10,0) + ' × ' + n2(W*10,0) + ' × ' + n2(H*10,0) + ' mm'],
    ['Material', nm(currentMat())],
    ['Finishing', finsText()],
    ['Qty', state.qty.toLocaleString('en-US') + ' pcs']
  ];
  let infoSvg = '';
  const infoStep = n2(F_INFO * 1.45, 2);
  const infoX = n2(REF * 0.075, 2);
  info.forEach((kv, i) => {
    const yy = n2(i * infoStep, 2);
    infoSvg += '<text x="0" y="' + yy + '" ' + font + ' font-size="' + F_INFO + '" fill="#5C6B85">' + esc(kv[0]) + '</text>' +
               '<text x="' + infoX + '" y="' + yy + '" ' + font + ' font-size="' + F_INFO + '" fill="#111827" font-weight="700">' + esc(kv[1]) + '</text>';
  });

  const Wmm = Math.max(ox * 10, 160) + 20;
  const Hmm = Math.max(shapeHmm, 60) + 80;
  const tbY = Math.max(shapeHmm, 60) + 22;
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -10 ' + n2(Wmm,0) + ' ' + n2(Hmm,0) + '" width="' + n2(Wmm,0) + '" height="' + n2(Hmm,0) + '">' +
    '<rect x="-10" y="-10" width="' + n2(Wmm,0) + '" height="' + n2(Hmm,0) + '" fill="#ffffff"/>' +
    '<g>' + body + '</g>' +
    '<g transform="translate(0,' + n2(tbY,0) + ')">' + infoSvg + '</g>' +
    '<text x="0" y="' + n2(tbY + info.length * infoStep + F_TITLE * 1.5, 2) + '" ' + font + ' font-size="' + F_TITLE + '" font-weight="700" fill="#111827">' + esc(title) + '</text>' +
    '<text x="0" y="' + n2(tbY + info.length * infoStep + F_TITLE * 2.7, 2) + '" ' + font + ' font-size="' + F_FOOT + '" fill="#8a94a6">horizbox · free dieline · 1:1 mm · ' + stamp + ' · solid = cut, dashed = crease</text>' +
    '</svg>';
  return svg;
}

/* 十字形托盘绘制（outline + 内壁压痕） */
function poly(pts, K, wall, L, W){
  let s = '<path d="' + polyPath(pts, K) + '" fill="#f8fafc" stroke="#111827" stroke-width="' + SW_CUT + '" stroke-linejoin="round"/>';
  // 内壁压痕（底部矩形四边）
  const inner = [[wall,wall],[L+wall,wall],[L+wall,W+wall],[wall,W+wall]];
  s += '<path d="' + polyPath(inner, K) + '" fill="none" stroke="#2B6CFF" stroke-width="' + SW_CREASE + '" stroke-dasharray="3 2"/>';
  return s;
}

/* ---------------- 刀模弹窗 ---------------- */
let LAST_SVG = '';
function openDieline(){
  LAST_SVG = dielineSVG();
  $('#cfgModalBody').innerHTML = LAST_SVG;
  $('#cfgModal').hidden = false;
  const st = currentStyle();
  $('#cfgModalTitle').textContent = (lang === 'zh' ? '免费刀版图 · ' : 'Free dieline · ') + nm(st);
}
function closeDieline(){ $('#cfgModal').hidden = true; }
function downloadSVG(){
  const blob = new Blob([LAST_SVG], {type:'image/svg+xml;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const {L,W,H} = dimCm();
  const a = document.createElement('a');
  a.href = url;
  a.download = 'horizbox-dieline-' + state.style + '-' + n2(L*10,0) + 'x' + n2(W*10,0) + 'x' + n2(H*10,0) + 'mm.svg';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
function printSVG(){
  const f = document.createElement('iframe');
  f.style.position = 'fixed'; f.style.right = '0'; f.style.bottom = '0';
  f.style.width = '0'; f.style.height = '0'; f.style.border = '0';
  document.body.appendChild(f);
  const doc = f.contentWindow.document;
  doc.open(); doc.write('<html><head><title>dieline</title></head><body style="margin:0">' + LAST_SVG + '</body></html>'); doc.close();
  setTimeout(() => { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(() => f.remove(), 1000); }, 400);
}

/* ---------------- 询盘提交 ---------------- */
function submitLead(){
  const name = ($('#ldName').value || '').trim();
  const contact = ($('#ldContact').value || '').trim();
  const notes = ($('#ldNotes').value || '').trim();
  const msg = $('#cfgMsg');
  if (!name || !contact){
    msg.className = 'cfg-msg err'; msg.textContent = T('cfg.needContact'); return;
  }
  const r = compute();
  const u = unitSuffix();
  const payload = {
    source: 'configurator',
    name: name,
    contact: contact,
    notes: notes,
    box_style: r.st.en,
    box_style_zh: r.st.zh,
    length: n2(state.L,2), width: n2(state.W,2), height: n2(state.H,2), unit: u,
    length_cm: n2(r.L,2), width_cm: n2(r.W,2), height_cm: n2(r.H,2),
    material: r.mt.en, material_zh: r.mt.zh,
    finishing: FINISHES.filter(f => state.fins[f.id]).map(f => f.en),
    quantity: state.qty,
    freight: state.ship,
    destination: state.dest,
    lead_days: r.lead + '-' + r.leadMax,
    transit_days: r.transit[0] + '-' + r.transit[1],
    cbm: n2(r.cbm,2), est_weight_kg: n2(r.weight,1),
    lang: lang
  };
  const btn = $('#cfgSubmit');
  btn.disabled = true;
  const old = btn.textContent;
  btn.textContent = '…';
  /* WP 线索接口只收 name/contact/notes/source/lang，把盒型规格拼成可读 notes，信息不丢 */
  const spec = [
    notes,
    'Box style: ' + r.st.en + ' (' + r.st.zh + ')',
    'Size: ' + payload.length + ' x ' + payload.width + ' x ' + payload.height + ' ' + u
      + ' = ' + payload.length_cm + ' x ' + payload.width_cm + ' x ' + payload.height_cm + ' cm',
    'Material: ' + r.mt.en + ' (' + r.mt.zh + ')',
    'Finishing: ' + (payload.finishing.join(', ') || 'none'),
    'Quantity: ' + payload.quantity,
    'Freight: ' + payload.freight + ' | Destination: ' + payload.destination,
    'Lead time: ' + payload.lead_days + ' days | Transit: ' + payload.transit_days + ' days',
    'Volume: ' + payload.cbm + ' cbm | Est. weight: ' + payload.est_weight_kg + ' kg'
  ].filter(Boolean).join('\n');
  fetch('/wp-json/horizbox/v1/lead', {
    method: 'POST', headers: {'Content-Type':'application/json'},
    body: JSON.stringify({
      source: 'configurator',
      name: name,
      contact: contact,
      notes: spec,
      lang: lang
    })
  }).then(res => res.json()).then(d => {
    btn.disabled = false; btn.textContent = old;
    if (d && d.ok){ msg.className = 'cfg-msg ok'; msg.textContent = T('cfg.sent'); $('#ldNotes').value = ''; }
    else { msg.className = 'cfg-msg err'; msg.textContent = T('cfg.sentFail'); }
  }).catch(() => {
    btn.disabled = false; btn.textContent = old;
    msg.className = 'cfg-msg err'; msg.textContent = T('cfg.sentFail');
  });
}

/* ---------------- 语言 / 单位 ---------------- */
function applyLang(l){
  lang = l;
  try { localStorage.setItem('hp-cfg-lang', l); } catch(e){}
  document.documentElement.lang = l === 'zh' ? 'zh-CN' : 'en';
  $$('[data-i18n]').forEach(el => { const k = el.dataset.i18n; if (I18N[l][k]) el.textContent = I18N[l][k]; });
  $$('#cfgLang span').forEach(s => s.classList.toggle('active', s.dataset.lang === l));
  const u = unitSuffix();
  $('#lblL').textContent = (l === 'zh' ? '长' : 'Length') + ' (' + u + ')';
  $('#lblW').textContent = (l === 'zh' ? '宽' : 'Width') + ' (' + u + ')';
  $('#lblH').textContent = (l === 'zh' ? '高' : 'Height') + ' (' + u + ')';
  renderStyles(); renderMats(); renderFins(); renderQtys(); render();
}
function applyUnit(u){
  // 把当前显示值换算到新单位
  if (u === unit) return;
  if (u === 'cm'){ state.L = n2(state.L * IN2CM, 2); state.W = n2(state.W * IN2CM, 2); state.H = n2(state.H * IN2CM, 2); }
  else { state.L = n2(state.L / IN2CM, 2); state.W = n2(state.W / IN2CM, 2); state.H = n2(state.H / IN2CM, 2); }
  unit = u;
  try { localStorage.setItem('hp-cfg-unit', u); } catch(e){}
  $$('#cfgUnit span').forEach(s => s.classList.toggle('active', s.dataset.unit === u));
  $('#cfgL').value = state.L; $('#cfgW').value = state.W; $('#cfgH').value = state.H;
  applyLangLabels(); render();
}
function applyLangLabels(){
  const u = unitSuffix();
  $('#lblL').textContent = (lang === 'zh' ? '长' : 'Length') + ' (' + u + ')';
  $('#lblW').textContent = (lang === 'zh' ? '宽' : 'Width') + ' (' + u + ')';
  $('#lblH').textContent = (lang === 'zh' ? '高' : 'Height') + ' (' + u + ')';
}

/* ---------------- 绑定 ---------------- */
function bind(){
  $('#cfgLang').addEventListener('click', e => {
    const s = e.target.closest('span[data-lang]'); if (s) applyLang(s.dataset.lang);
  });
  $('#cfgUnit').addEventListener('click', e => {
    const s = e.target.closest('span[data-unit]'); if (s) applyUnit(s.dataset.unit);
  });

  const num = (id, key) => $('#'+id).addEventListener('input', e => {
    const v = parseFloat(e.target.value);
    if (isNaN(v) || v <= 0) return;
    state[key] = v; render();
  });
  num('cfgL','L'); num('cfgW','W'); num('cfgH','H');

  $('#cfgShip').addEventListener('change', e => { state.ship = e.target.value; render(); });
  $('#cfgDest').addEventListener('input', e => { state.dest = e.target.value; render(); });

  // 3D 旋转
  const stage = $('#cfgStage');
  let dragging = false, lx = 0, ly = 0;
  const down = (x, y) => { dragging = true; lx = x; ly = y; };
  const move = (x, y) => {
    if (!dragging) return;
    ry += (x - lx) * 0.6;
    rx = Math.max(-85, Math.min(85, rx - (y - ly) * 0.4));
    lx = x; ly = y;
    $('#cfgRotate').value = ((ry % 360) + 360) % 360;
    renderBox();
  };
  const up = () => { dragging = false; };
  stage.addEventListener('mousedown', e => down(e.clientX, e.clientY));
  window.addEventListener('mousemove', e => move(e.clientX, e.clientY));
  window.addEventListener('mouseup', up);
  stage.addEventListener('touchstart', e => { const t = e.touches[0]; down(t.clientX, t.clientY); }, {passive:true});
  stage.addEventListener('touchmove', e => { const t = e.touches[0]; move(t.clientX, t.clientY); }, {passive:true});
  stage.addEventListener('touchend', up);
  $('#cfgRotate').addEventListener('input', e => { ry = parseFloat(e.target.value); renderBox(); });

  // 刀模
  $('#cfgDielineBtn').addEventListener('click', openDieline);
  $('#cfgModalClose').addEventListener('click', closeDieline);
  $('#cfgModal').addEventListener('click', e => { if (e.target === $('#cfgModal')) closeDieline(); });
  $('#cfgDownload').addEventListener('click', downloadSVG);
  $('#cfgPrint').addEventListener('click', printSVG);

  // 询盘
  $('#cfgSubmit').addEventListener('click', submitLead);
}

/* ---------------- Init ---------------- */
(function init(){
  // 默认语言：跟随站点，其次浏览器
  let l = 'en';
  try {
    l = localStorage.getItem('hp-cfg-lang') ||
        localStorage.getItem('hp-lang') ||
        ((navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en');
  } catch(e){}
  bind();
  applyLang(l);
  // 单位按钮初始态
  $$('#cfgUnit span').forEach(s => s.classList.toggle('active', s.dataset.unit === unit));
  $('#cfgL').value = state.L; $('#cfgW').value = state.W; $('#cfgH').value = state.H;
  render();
})();
