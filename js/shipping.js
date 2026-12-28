(function () {
  const STORE_KEY = 'shinee_shipping_v2';

  const DEFAULT_DATA = {
    sites: [
      // === 集運商（日本＆多國） ===
      { id: 'st-tenso', region: 'jp', tag: '常用集運', name: 'tenso 日本集運', url: 'https://www.tenso.com/cht', note: '目前使用中・繁中介面・日本轉送老牌' },
      { id: 'st-ippo', region: 'jp', tag: '推薦集運', name: '一方物流（日本線）', url: 'https://ippo.com.tw/', note: 'NT$250/kg・只算實重不收材積・包稅・合箱倉租免費' },
      { id: 'st-sfjp', region: 'jp', tag: '推薦集運', name: '日本集運王', url: 'https://new.sf-ezway.com/articles/japan-forwarding-compare-2026', note: '空運 NT$210～240/kg・海運 NT$88/kg・30 天免倉租' },
      { id: 'st-buyandship', region: 'multi', tag: '推薦集運', name: 'Buy&Ship 韓／日多國集運', url: 'https://www.buyandship.com.tw/shipping/from-korea/', note: '實重計費不收體積重・30 天免倉租・可日韓合併' },
      // === 集運商（韓國） ===
      { id: 'st-hanshop', region: 'kr', tag: '推薦集運', name: 'HANSHOP 韓國集運', url: 'https://hanjpshop.com/logistics-page/', note: 'Dcard 追星板高評價・共倉 1kg 起・含稅 NT$200/kg 起' },
      { id: 'st-planets', region: 'kr', tag: '推薦集運', name: 'PLANETS 星球集運（韓國）', url: 'https://planets.com.tw/kr/', note: '空運 NT$195/kg・海運 NT$120/kg 起・皆包稅' },
      { id: 'st-elf', region: 'kr', tag: '推薦集運', name: '一路發 ELF（韓國線）', url: 'https://www.elf.com.tw/subpage.aspx?MenuId=2&SubId=6', note: '老字號・支援超商取貨（3kg 內）・留意材積重' },
      // === 韓國官方＆追星購物 ===
      { id: 'st-sm-kr', region: 'kr', tag: '官方購物', name: 'SMTOWN &STORE（韓國）', url: 'https://smtownandstore.com/', note: 'SM 官方專輯／應援棒／周邊商店（限韓國境內配送）' },
      { id: 'st-sm-global', region: 'multi', tag: '官方購物', name: 'SMTOWN GLOBAL', url: 'https://global.shop.smtown.com/', note: 'SM 海外官方英文商店' },
      { id: 'st-weverse', region: 'multi', tag: '官方購物', name: 'Weverse Shop', url: 'https://shop.weverse.io/', note: '官方專輯、會員禮與周邊' },
      { id: 'st-ktown4u', region: 'kr', tag: '官方購物', name: 'Ktown4u', url: 'https://www.ktown4u.com/', note: '專輯預購、特典與應援棒常逛站' },
      { id: 'st-yes24', region: 'kr', tag: '官方購物', name: 'YES24', url: 'https://www.yes24.com/', note: '韓國大型通路（專輯／寫真書／特典）' },
      { id: 'st-aladin', region: 'kr', tag: '官方購物', name: 'Aladin 阿拉丁', url: 'https://www.aladin.co.kr/', note: '韓國知名唱片／雜誌／特典通路' },
      { id: 'st-bunjang', region: 'kr', tag: '代購／二手', name: 'Bunjang 閃電市集', url: 'https://bunjang.co.kr/', note: '韓國最大二手小卡／絕版周邊挖寶平台' },
      // === 日本官方＆追星購物 ===
      { id: 'st-sm-jp', region: 'jp', tag: '官方購物', name: 'SMTOWN OFFICIAL JP（日本）', url: 'https://shop-smtown.jp/', note: 'SM 日本官方周邊商店（可搭配 tenso 轉送）' },
      { id: 'st-tower', region: 'jp', tag: '官方購物', name: 'Tower Records 日本', url: 'https://tower.jp/', note: '日專 CD、DVD／藍光與獨家特典' },
      { id: 'st-hmv', region: 'jp', tag: '官方購物', name: 'HMV&BOOKS online', url: 'https://www.hmv.co.jp/', note: '日專、雜誌、寫真書與特典' },
      { id: 'st-7net', region: 'jp', tag: '官方購物', name: '7net Shopping', url: 'https://7net.omni7.jp/', note: '部分 SMTOWN 日本場周邊與書籍特典' },
      { id: 'st-mercari', region: 'jp', tag: '代購／二手', name: 'Mercari 日本煤爐', url: 'https://jp.mercari.com/', note: '日本二手小卡、手燈與絕版周邊挖寶' },
      { id: 'st-surugaya', region: 'jp', tag: '代購／二手', name: '駿河屋 Surugaya', url: 'https://www.suruga-ya.jp/', note: '日本二手 CD、周邊與寫真集' }
    ],
    warehouses: [
      {
        id: 'wh-tenso-jp',
        region: 'jp',
        name: 'tenso 日本倉',
        code: '',
        zip: '',
        address: '',
        phone: '',
        note: '登入 tenso 後台複製你的專屬轉送編號、地址與電話貼進來，結帳就能一鍵複製！'
      }
    ],
    parcels: []
  };

  const MERCH_PRESETS = [
    { key: 'pc', label: '🎴 小卡／貼紙', kg: 0.08 },
    { key: 'cd', label: '💿 單曲／Jewel', kg: 0.15 },
    { key: 'pb', label: '📘 PB 專輯', kg: 0.60 },
    { key: 'ls', label: '🔦 應援棒（含盒）', kg: 0.45 },
    { key: 'doll', label: '🧸 娃娃 10~20cm', kg: 0.25 },
    { key: 'wear', label: '👕 衣服／帽T', kg: 0.50 },
    { key: 'box', label: '📦 紙箱緩衝', kg: 0.25 }
  ];

  const COMPARE_DATA = {
    kr: {
      rows: [
        { name: 'HANSHOP', rate: '空運含稅最低 NT$200/kg 起', billing: '共倉 1kg 起（單獨 5kg）', storage: '15 天', tax: '含稅', best: '少量買專輯／小卡首選，LINE 客服快', url: 'https://hanjpshop.com/logistics-page/', est: (akg, bkg, alb) => ({ val: Math.ceil(Math.max(1, akg)) * 200, note: '共倉進位計' }) },
        { name: 'Buy&Ship', rate: 'NT$150/磅起', billing: '實重不收體積重（5倍內）', storage: '30 天', tax: 'NT$3 萬內包稅', best: '娃娃／衣服／日韓跨國合併', url: 'https://www.buyandship.com.tw/shipping/from-korea/', est: (akg, bkg, alb) => ({ val: Math.round(Math.max(1, Math.ceil(alb * 10) / 10) * 150), note: '實重按磅計' }) },
        { name: 'PLANETS 星球', rate: '空運 NT$195／經濟 NT$175／海運 NT$120/kg 起', billing: '依渠道計費', storage: '30 天', tax: '皆包稅', best: '不急或想省運費的大件包裹', url: 'https://planets.com.tw/kr/', est: (akg, bkg, alb) => ({ val: Math.ceil(Math.max(1, bkg)) * 195, note: '空運標準參考' }) },
        { name: '一路發 ELF', rate: '首重 NT$254・續重 NT$224（集貨幣）', billing: '實重與材積重取大', storage: '20 天', tax: '包稅', best: '想選超商取貨（限 3kg 內）', url: 'https://www.elf.com.tw/subpage.aspx?MenuId=2&SubId=6', est: (akg, bkg, alb) => { const c = Math.ceil(Math.max(1, bkg)); return { val: c <= 1 ? 254 : 254 + (c - 1) * 224, note: '集貨幣含稅' }; } }
      ],
      tips: [
        '• <strong>少量買專輯、小卡</strong>：優先選「共倉 1kg 起」或「按磅實重計費」，不用硬湊 5kg。',
        '• <strong>買娃娃、手燈或大禮盒</strong>：容易被材積重多算錢，優先挑「只算實重」的業者（如 Buy&Ship）。',
        '• <strong>常網購怕頻繁課稅</strong>：含稅／包稅方案較好掌控總成本。'
      ]
    },
    jp: {
      rows: [
        { name: 'tenso（你目前用）', rate: '手續費 ¥50 起＋國際運費', billing: '依寄送方式（EMS/空運/海運）', storage: '依官網', tax: '不包稅', best: '單件直寄穩、繁中介面好上手', url: 'https://www.tenso.com/cht', est: () => ({ val: null, note: '依 EMS/空海運料金表' }) },
        { name: '一方物流', rate: 'NT$250/kg（滿 5kg 免宅配）', billing: '只算實重、不收材積（1kg 起）', storage: '免費', tax: '包稅', best: '買娃娃／公仔盒／跨店合箱', url: 'https://ippo.com.tw/', est: (akg, bkg, alb) => { const w = Math.max(1, Math.ceil(akg * 10) / 10); return { val: Math.round(w * 250 + (w < 5 ? 100 : 0)), note: w < 5 ? '含宅配 NT$100' : '滿 5kg 免宅配' }; } },
        { name: 'Buy&Ship', rate: '首 2 磅 NT$250・續 NT$120/磅', billing: '原則按實重（不收體積重）', storage: '30 天', tax: 'NT$3 萬內包稅', best: '日本＋韓國跨國合併寄回', url: 'https://www.buyandship.com.tw/shipping/pricing/', est: (akg, bkg, alb) => { const lb = Math.max(0.2, Math.ceil(alb * 10) / 10); return { val: Math.round(lb <= 2 ? 250 : 250 + (lb - 2) * 120), note: '實重按磅計' }; } },
        { name: '日本集運王', rate: '空運 NT$210～240/kg・海運 NT$88/kg', billing: '實重與材積重取大（5kg 以下+100）', storage: '30 天', tax: '依海關判定', best: '一次寄 5kg 以上或大型商品', url: 'https://new.sf-ezway.com/articles/japan-forwarding-compare-2026', est: (akg, bkg, alb) => { const c = Math.ceil(Math.max(1, bkg)); const unit = c >= 50 ? 210 : c >= 20 ? 220 : c >= 10 ? 230 : 240; return { val: c * unit + (c < 5 ? 100 : 0), note: c < 5 ? '含派送 NT$100' : `空運 ${unit}/kg` }; } }
      ],
      tips: [
        '• <strong>單位換算提醒</strong>：1 公斤 ≈ 2.2 磅，比較「每磅」和「每公斤」時記得先換算。',
        '• <strong>買娃／大盒周邊</strong>：日本紙箱常塞很空，選「只算實重不收材積」會省很多。',
        '• <strong>單件快速直寄</strong>：tenso 官方流程透明，繁中介面也最適合直接對應 SMTOWN JP 等網站。'
      ]
    }
  };

  const REGION_META = {
    jp: { label: '🇯🇵 日本', badge: 'bg-rose-50 text-rose-700 border-rose-200' },
    kr: { label: '🇰🇷 韓國', badge: 'bg-sky-50 text-sky-700 border-sky-200' },
    multi: { label: '🌐 多國／官方', badge: 'bg-teal-50 text-teal-800 border-teal-200' },
    other: { label: '🌐 其他', badge: 'bg-slate-100 text-slate-700 border-slate-200' }
  };

  const STATUS_META = {
    pending: { label: '📦 待入倉', badge: 'bg-slate-100 text-slate-700 border-slate-200' },
    arrived: { label: '🏠 已入倉', badge: 'bg-amber-50 text-amber-800 border-amber-200' },
    shipping: { label: '✈️ 運送中', badge: 'bg-sky-50 text-sky-800 border-sky-200' },
    done: { label: '✅ 已簽收', badge: 'bg-emerald-50 text-emerald-800 border-emerald-200' }
  };

  const SITE_FILTERS = [
    { key: 'all', label: '全部地區' },
    { key: 'kr', label: '🇰🇷 韓國' },
    { key: 'jp', label: '🇯🇵 日本' },
    { key: 'multi', label: '🌐 多國／官方' }
  ];

  const SITE_TAG_FILTERS = [
    { key: 'all', label: '全部類型' },
    { key: '常用集運', label: '常用集運' },
    { key: '推薦集運', label: '推薦集運' },
    { key: '官方購物', label: '官方購物' },
    { key: '代購／二手', label: '代購／二手' }
  ];

  const PARCEL_FILTERS = [
    { key: 'all', label: '全部' },
    { key: 'pending', label: '📦 待入倉' },
    { key: 'arrived', label: '🏠 已入倉' },
    { key: 'shipping', label: '✈️ 運送中' },
    { key: 'done', label: '✅ 已簽收' }
  ];

  let state = loadState();
  let activeTab = 'sites';
  let siteFilter = 'all';
  let siteTagFilter = 'all';
  let compareRegion = 'kr';
  let parcelFilter = 'all';
  let calcItems = {};
  let cloudSync = null;

  const el = {
    tabBtns: document.querySelectorAll('[data-tab]'),
    compareRegionBtns: document.querySelectorAll('[data-compare-region]'),
    tabSites: document.getElementById('tabSites'),
    tabCompare: document.getElementById('tabCompare'),
    tabWarehouses: document.getElementById('tabWarehouses'),
    tabParcels: document.getElementById('tabParcels'),
    kpiSites: document.getElementById('kpiSites'),
    kpiWarehouses: document.getElementById('kpiWarehouses'),
    kpiParcels: document.getElementById('kpiParcels'),
    siteFilterBar: document.getElementById('siteFilterBar'),
    siteTagFilterBar: document.getElementById('siteTagFilterBar'),
    siteGrid: document.getElementById('siteGrid'),
    calcPresetBar: document.getElementById('calcPresetBar'),
    calcItemsBar: document.getElementById('calcItemsBar'),
    calcResetBtn: document.getElementById('calcResetBtn'),
    calcWeightKg: document.getElementById('calcWeightKg'),
    calcLbText: document.getElementById('calcLbText'),
    calcL: document.getElementById('calcL'),
    calcW: document.getElementById('calcW'),
    calcH: document.getElementById('calcH'),
    calcResultBanner: document.getElementById('calcResultBanner'),
    compareTableWrap: document.getElementById('compareTableWrap'),
    compareTipBox: document.getElementById('compareTipBox'),
    warehouseList: document.getElementById('warehouseList'),
    parcelSummaryBox: document.getElementById('parcelSummaryBox'),
    parcelFilterBar: document.getElementById('parcelFilterBar'),
    parcelList: document.getElementById('parcelList'),
    addSiteBtn: document.getElementById('addSiteBtn'),
    addWarehouseBtn: document.getElementById('addWarehouseBtn'),
    addParcelBtn: document.getElementById('addParcelBtn'),
    siteModal: document.getElementById('siteModal'),
    siteModalTitle: document.getElementById('siteModalTitle'),
    siteForm: document.getElementById('siteForm'),
    siteId: document.getElementById('siteId'),
    siteRegion: document.getElementById('siteRegion'),
    siteTag: document.getElementById('siteTag'),
    siteName: document.getElementById('siteName'),
    siteUrl: document.getElementById('siteUrl'),
    siteNote: document.getElementById('siteNote'),
    warehouseModal: document.getElementById('warehouseModal'),
    whModalTitle: document.getElementById('whModalTitle'),
    warehouseForm: document.getElementById('warehouseForm'),
    whId: document.getElementById('whId'),
    whRegion: document.getElementById('whRegion'),
    whName: document.getElementById('whName'),
    whCode: document.getElementById('whCode'),
    whZip: document.getElementById('whZip'),
    whAddress: document.getElementById('whAddress'),
    whPhone: document.getElementById('whPhone'),
    whNote: document.getElementById('whNote'),
    parcelModal: document.getElementById('parcelModal'),
    parcelModalTitle: document.getElementById('parcelModalTitle'),
    parcelForm: document.getElementById('parcelForm'),
    parcelId: document.getElementById('parcelId'),
    parcelTitle: document.getElementById('parcelTitle'),
    parcelRegion: document.getElementById('parcelRegion'),
    parcelStatus: document.getElementById('parcelStatus'),
    parcelCarrier: document.getElementById('parcelCarrier'),
    parcelEta: document.getElementById('parcelEta'),
    parcelFee: document.getElementById('parcelFee'),
    parcelTaxMode: document.getElementById('parcelTaxMode'),
    parcelTrack: document.getElementById('parcelTrack'),
    parcelNote: document.getElementById('parcelNote'),
    toastContainer: document.getElementById('toastContainer')
  };

  function mergeDefaultSites(savedSites) {
    const existingIds = new Set(savedSites.map(s => s.id));
    const additions = DEFAULT_DATA.sites.filter(s => !existingIds.has(s.id));
    return [...savedSites, ...additions];
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return {
            sites: Array.isArray(parsed.sites) ? mergeDefaultSites(parsed.sites) : DEFAULT_DATA.sites.slice(),
            warehouses: Array.isArray(parsed.warehouses) ? parsed.warehouses : DEFAULT_DATA.warehouses.slice(),
            parcels: Array.isArray(parsed.parcels) ? parsed.parcels : []
          };
        }
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }

  function saveState(skipCloud = false) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
    if (!skipCloud && cloudSync) cloudSync.schedulePush();
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    const div = document.createElement('div');
    div.className = 'sh-toast';
    div.textContent = msg;
    el.toastContainer.appendChild(div);
    setTimeout(() => div.remove(), 1900);
  }

  function copyText(text, label) {
    const done = () => showToast(label ? `已複製${label}！` : '已複製！');
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); if (cb) cb(); } catch (e) {}
    ta.remove();
  }

  function openModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.remove('hidden');
  }

  function closeModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.add('hidden');
  }

  function safeUrl(u) {
    const s = String(u || '').trim();
    if (/^https?:\/\//i.test(s)) return s;
    return '#';
  }

  function render() {
    el.kpiSites.textContent = state.sites.length;
    el.kpiWarehouses.textContent = state.warehouses.length;
    el.kpiParcels.textContent = state.parcels.filter(p => p.status !== 'done').length;

    el.tabBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.tab === activeTab));
    el.tabSites.classList.toggle('hidden', activeTab !== 'sites');
    el.tabCompare.classList.toggle('hidden', activeTab !== 'compare');
    el.tabWarehouses.classList.toggle('hidden', activeTab !== 'warehouses');
    el.tabParcels.classList.toggle('hidden', activeTab !== 'parcels');

    renderSites();
    renderCompare();
    renderWarehouses();
    renderParcels();
    if (window.lucide) window.lucide.createIcons();
  }

  function renderSites() {
    el.siteFilterBar.innerHTML = SITE_FILTERS.map(f =>
      `<button type="button" data-site-filter="${f.key}" class="sh-filter-btn ${siteFilter === f.key ? 'active' : ''}">${f.label}</button>`
    ).join('');

    el.siteTagFilterBar.innerHTML = SITE_TAG_FILTERS.map(f =>
      `<button type="button" data-site-tag-filter="${f.key}" class="sh-filter-btn ${siteTagFilter === f.key ? 'active' : ''}">${f.label}</button>`
    ).join('');

    const list = state.sites.filter(s => {
      if (siteFilter !== 'all' && s.region !== siteFilter) return false;
      if (siteTagFilter !== 'all' && s.tag !== siteTagFilter) return false;
      return true;
    });

    if (!list.length) {
      el.siteGrid.innerHTML = `<div class="sm:col-span-2 bg-white/80 rounded-2xl border border-dashed border-teal-200 p-6 text-center text-xs text-slate-500">這個篩選條件目前沒有網站，試著切回「全部地區／全部類型」或點「＋ 新增網站」！</div>`;
      return;
    }

    el.siteGrid.innerHTML = list.map(s => {
      const rm = REGION_META[s.region] || REGION_META.multi;
      const tagClass = s.tag === '常用集運'
        ? 'bg-teal-600 text-white border-teal-600'
        : s.tag === '官方購物'
          ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
          : s.tag === '代購／二手'
            ? 'bg-amber-50 text-amber-800 border-amber-200'
            : 'bg-teal-50 text-teal-800 border-teal-100';
      return `
      <article class="sh-card flex flex-col justify-between gap-3">
        <div class="space-y-1.5 min-w-0">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${rm.badge}">${rm.label}</span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${tagClass}">${escapeHtml(s.tag || '常用集運')}</span>
            </div>
            <div class="flex items-center gap-0.5 shrink-0">
              <button type="button" data-edit-site="${escapeHtml(s.id)}" title="編輯" class="p-1.5 rounded-lg text-slate-400 hover:text-teal-700 hover:bg-teal-50 cursor-pointer">
                <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
              </button>
              <button type="button" data-del-site="${escapeHtml(s.id)}" title="刪除" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer">
                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </div>
          <h3 class="text-sm sm:text-base font-extrabold text-slate-900 truncate">${escapeHtml(s.name)}</h3>
          ${s.note ? `<p class="text-xs text-slate-500 leading-relaxed">${escapeHtml(s.note)}</p>` : ''}
          <div class="text-[11px] text-teal-700/80 truncate font-medium">${escapeHtml(s.url)}</div>
        </div>
        <div class="flex items-center gap-2 pt-2 border-t border-slate-100">
          <a href="${escapeHtml(safeUrl(s.url))}" target="_blank" rel="noopener noreferrer" class="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-teal-700 text-white hover:bg-teal-800">
            <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
            <span>開啟網站</span>
          </a>
          <button type="button" data-copy-url="${escapeHtml(s.url)}" class="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-teal-800 border border-teal-200 hover:bg-teal-50 cursor-pointer">
            <i data-lucide="copy" class="w-3.5 h-3.5"></i>
            <span>複製網址</span>
          </button>
        </div>
      </article>
      `;
    }).join('');
  }

  function getCalcValues() {
    const actualKg = Math.max(0, parseFloat(el.calcWeightKg.value) || 0);
    const L = Math.max(0, parseFloat(el.calcL.value) || 0);
    const W = Math.max(0, parseFloat(el.calcW.value) || 0);
    const H = Math.max(0, parseFloat(el.calcH.value) || 0);
    const volKg = (L > 0 && W > 0 && H > 0) ? (L * W * H) / 6000 : 0;
    const billKg = Math.max(actualKg, volKg);
    const actualLb = actualKg * 2.20462;
    return { actualKg, volKg, billKg, actualLb };
  }

  function renderCompare() {
    if (el.calcPresetBar && !el.calcPresetBar.dataset.ready) {
      el.calcPresetBar.innerHTML = MERCH_PRESETS.map(p =>
        `<button type="button" data-add-preset="${p.key}" class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-100 cursor-pointer">+ ${p.label} <span class="opacity-70">(${p.kg}kg)</span></button>`
      ).join('');
      el.calcPresetBar.dataset.ready = '1';
    }
    if (el.calcItemsBar) {
      const selected = MERCH_PRESETS.filter(p => (calcItems[p.key] || 0) > 0);
      if (selected.length) {
        el.calcItemsBar.innerHTML = selected.map(p => {
          const qty = calcItems[p.key];
          return `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-white text-teal-900 border border-teal-300 shadow-xs">
            <span>${p.label} × ${qty}</span>
            <button type="button" data-dec-preset="${p.key}" title="減 1" class="w-4 h-4 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 leading-none cursor-pointer">−</button>
            <button type="button" data-rem-preset="${p.key}" title="移除" class="w-4 h-4 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-600 leading-none cursor-pointer">×</button>
          </span>`;
        }).join('');
      } else {
        el.calcItemsBar.innerHTML = '';
      }
    }

    const { actualKg, volKg, billKg, actualLb } = getCalcValues();
    if (el.calcLbText) {
      el.calcLbText.textContent = `≈ ${actualLb.toFixed(2)} 磅`;
    }
    if (el.calcResultBanner) {
      if (volKg > 0 && volKg > actualKg) {
        el.calcResultBanner.className = 'rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-900 leading-relaxed';
        el.calcResultBanner.innerHTML = `⚠️ <strong>材積重 ${volKg.toFixed(2)} kg</strong> 大於實重 ${actualKg.toFixed(2)} kg！如果買的是娃娃或大盒周邊，優先挑<strong>「只算實重／不收材積」</strong>的集運會省很多。`;
      } else if (volKg > 0) {
        el.calcResultBanner.className = 'rounded-xl bg-teal-50/80 border border-teal-100 px-3 py-2 text-xs text-teal-900 leading-relaxed';
        el.calcResultBanner.innerHTML = `目前實重 <strong>${actualKg.toFixed(2)} kg</strong>（≈ ${actualLb.toFixed(2)} 磅）、材積重 <strong>${volKg.toFixed(2)} kg</strong>，實重較高，一般不會被多收材積費。`;
      } else {
        el.calcResultBanner.className = 'rounded-xl bg-teal-50/80 border border-teal-100 px-3 py-2 text-xs text-teal-900 leading-relaxed';
        el.calcResultBanner.innerHTML = `目前預估實重 <strong>${actualKg.toFixed(2)} kg</strong>（≈ ${actualLb.toFixed(2)} 磅），表格已即時算出參考運費！（填寫紙箱長寬高可一併檢查材積重）`;
      }
    }

    el.compareRegionBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.compareRegion === compareRegion);
    });
    const data = COMPARE_DATA[compareRegion] || COMPARE_DATA.kr;
    const computed = data.rows.map(r => ({ ...r, res: r.est ? r.est(actualKg, billKg, actualLb) : { val: null, note: '' } }));
    const nums = computed.map(x => x.res.val).filter(v => typeof v === 'number' && actualKg > 0);
    const minVal = nums.length ? Math.min(...nums) : null;

    el.compareTableWrap.innerHTML = `
      <table class="w-full text-left border-collapse min-w-[680px]">
        <thead>
          <tr class="bg-teal-50/90 text-[11px] font-extrabold text-teal-900 border-b border-teal-100">
            <th class="px-3.5 py-2.5">集運商</th>
            <th class="px-3 py-2.5 bg-teal-100/70 text-teal-950">試算預估</th>
            <th class="px-3 py-2.5">參考運費</th>
            <th class="px-3 py-2.5">計費方式</th>
            <th class="px-3 py-2.5">免倉租</th>
            <th class="px-3 py-2.5">稅金</th>
            <th class="px-3 py-2.5 text-center">連結</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100 text-xs">
          ${computed.map(r => {
            const isBest = minVal !== null && r.res.val === minVal;
            const estHtml = actualKg <= 0
              ? '<span class="text-slate-400">請輸入重量</span>'
              : (r.res.val === null
                ? `<span class="text-slate-500 text-[11px]">${escapeHtml(r.res.note)}</span>`
                : `<div class="flex items-center gap-1.5 flex-wrap">
                     <span class="font-black text-sm ${isBest ? 'text-teal-700' : 'text-slate-800'}">NT$${r.res.val.toLocaleString()}</span>
                     ${isBest ? '<span class="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-teal-600 text-white">較省</span>' : ''}
                   </div>
                   <div class="text-[10px] text-slate-400 mt-0.5">${escapeHtml(r.res.note)}</div>`);
            return `
            <tr class="${isBest ? 'bg-teal-50/40' : 'hover:bg-teal-50/20'}">
              <td class="px-3.5 py-3 font-extrabold text-slate-900 whitespace-nowrap">
                <div>${escapeHtml(r.name)}</div>
                <div class="text-[10px] font-normal text-slate-500 mt-0.5">${escapeHtml(r.best)}</div>
              </td>
              <td class="px-3 py-3 whitespace-nowrap">${estHtml}</td>
              <td class="px-3 py-3 font-bold text-teal-800">${escapeHtml(r.rate)}</td>
              <td class="px-3 py-3 text-slate-600">${escapeHtml(r.billing)}</td>
              <td class="px-3 py-3 text-slate-600 whitespace-nowrap">${escapeHtml(r.storage)}</td>
              <td class="px-3 py-3 text-slate-600 whitespace-nowrap">${escapeHtml(r.tax)}</td>
              <td class="px-3 py-3 text-center whitespace-nowrap">
                <a href="${escapeHtml(safeUrl(r.url))}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-teal-700 text-white hover:bg-teal-800">前往</a>
              </td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    `;
    el.compareTipBox.innerHTML = `<div class="font-extrabold text-teal-900 mb-1">💡 挑選小提醒</div>` + data.tips.map(t => `<p>${t}</p>`).join('');
  }

  function renderFieldRow(label, value) {
    if (!value) {
      return `
        <div class="flex items-center justify-between gap-2 bg-slate-50 rounded-xl px-3 py-2 border border-dashed border-slate-200">
          <div class="min-w-0">
            <div class="text-[10px] font-bold text-slate-400">${label}</div>
            <div class="text-xs text-slate-400">尚未填寫（點右上編輯補充）</div>
          </div>
        </div>
      `;
    }
    return `
      <div class="flex items-center justify-between gap-2 bg-teal-50/50 rounded-xl px-3 py-2 border border-teal-100">
        <div class="min-w-0">
          <div class="text-[10px] font-bold text-teal-700">${label}</div>
          <div class="text-xs font-bold text-slate-800 break-all whitespace-pre-wrap">${escapeHtml(value)}</div>
        </div>
        <button type="button" data-copy-val="${escapeHtml(value)}" data-copy-label="${label}" class="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-white text-teal-800 border border-teal-200 hover:bg-teal-50 cursor-pointer">
          <i data-lucide="copy" class="w-3 h-3"></i>
          <span>複製</span>
        </button>
      </div>
    `;
  }

  function renderWarehouses() {
    if (!state.warehouses.length) {
      el.warehouseList.innerHTML = `<div class="bg-white/80 rounded-2xl border border-dashed border-teal-200 p-6 text-center text-xs text-slate-500">尚未新增集運倉庫，點「＋ 新增倉庫」把專屬地址與會員編號記下來！</div>`;
      return;
    }

    el.warehouseList.innerHTML = state.warehouses.map(w => {
      const rm = REGION_META[w.region] || REGION_META.other;
      return `
      <article class="sh-card space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${rm.badge}">${rm.label}</span>
            <h3 class="text-sm sm:text-base font-extrabold text-slate-900 truncate">${escapeHtml(w.name)}</h3>
          </div>
          <div class="flex items-center gap-0.5 shrink-0">
            <button type="button" data-edit-wh="${escapeHtml(w.id)}" title="編輯" class="p-1.5 rounded-lg text-slate-400 hover:text-teal-700 hover:bg-teal-50 cursor-pointer">
              <i data-lucide="pencil" class="w-4 h-4"></i>
            </button>
            <button type="button" data-del-wh="${escapeHtml(w.id)}" title="刪除" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${renderFieldRow('會員／轉送編號', w.code)}
          ${renderFieldRow('郵遞區號', w.zip)}
        </div>
        ${renderFieldRow('倉庫地址', w.address)}
        ${renderFieldRow('倉庫電話', w.phone)}
        ${w.note ? `<div class="text-[11px] text-slate-500 bg-slate-50 rounded-xl px-3 py-2 border border-slate-100">💡 ${escapeHtml(w.note)}</div>` : ''}
      </article>
      `;
    }).join('');
  }

  function _dateNum(s) {
    const m = String(s || '').trim().match(/^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})/);
    if (!m) return 0;
    return Number(m[1]) * 10000 + Number(m[2]) * 100 + Number(m[3]);
  }

  function renderParcels() {
    if (el.parcelSummaryBox) {
      const now = new Date();
      const y = now.getFullYear();
      const isFirstHalf = now.getMonth() < 6;
      const halfLabel = isFirstHalf ? `${y} 上半年` : `${y} 下半年`;
      const ezCount = state.parcels.filter(p => {
        if (p.taxMode !== 'ezway' || p.status !== 'done') return false;
        if (!p.eta) return true;
        const d = new Date(p.eta + 'T00:00:00');
        if (isNaN(d.getTime())) return true;
        return d.getFullYear() === y && (isFirstHalf ? d.getMonth() < 6 : d.getMonth() >= 6);
      }).length;
      const pct = Math.min(100, Math.round((ezCount / 6) * 100));
      const paidFee = state.parcels.filter(p => p.status === 'done').reduce((s, p) => s + (Number(p.fee) || 0), 0);
      const pendingFee = state.parcels.filter(p => p.status !== 'done').reduce((s, p) => s + (Number(p.fee) || 0), 0);
      el.parcelSummaryBox.innerHTML = `
        <div class="bg-white rounded-2xl border border-teal-100 px-3.5 py-2.5 shadow-xs space-y-1.5">
          <div class="flex items-center justify-between text-xs">
            <span class="font-extrabold text-teal-950">🛃 EZ WAY 免稅計次（${halfLabel}）</span>
            <span class="font-black ${ezCount >= 6 ? 'text-rose-600' : 'text-teal-700'}">${ezCount} / 6 次</span>
          </div>
          <div class="h-2 rounded-full bg-slate-100 overflow-hidden">
            <div class="h-full rounded-full ${ezCount >= 6 ? 'bg-rose-500' : 'bg-teal-500'}" style="width:${pct}%"></div>
          </div>
          <div class="text-[10px] text-slate-500">${ezCount >= 6 ? '⚠️ 已達半年 6 次免稅額，後續非包稅包裹可能被課稅' : '僅統計已簽收且選「非包稅（EZ WAY 計次）」的包裹'}</div>
        </div>
        <div class="bg-white rounded-2xl border border-teal-100 px-3.5 py-2.5 shadow-xs flex items-center justify-between gap-2">
          <div>
            <div class="text-[11px] font-bold text-slate-500">已簽收實付運費</div>
            <div class="text-base font-black text-teal-800">NT$${paidFee.toLocaleString()}</div>
          </div>
          <div class="text-right">
            <div class="text-[11px] font-bold text-slate-500">進行中預估運費</div>
            <div class="text-base font-black text-amber-700">NT$${pendingFee.toLocaleString()}</div>
          </div>
        </div>
      `;
    }
    el.parcelFilterBar.innerHTML = PARCEL_FILTERS.map(f =>
      `<button type="button" data-parcel-filter="${f.key}" class="sh-filter-btn ${parcelFilter === f.key ? 'active' : ''}">${f.label}</button>`
    ).join('');

    const list = state.parcels.filter(p => parcelFilter === 'all' || p.status === parcelFilter).sort((a, b) => (_dateNum(b.eta) - _dateNum(a.eta)) || String(b.id || '').localeCompare(String(a.id || '')));
    if (!list.length) {
      el.parcelList.innerHTML = `<div class="bg-white/80 rounded-2xl border border-dashed border-teal-200 p-6 text-center text-xs text-slate-500">目前沒有符合條件的包裹紀錄，下單後可以點「＋ 新增包裹」追蹤！</div>`;
      return;
    }

    el.parcelList.innerHTML = list.map(p => {
      const rm = REGION_META[p.region] || REGION_META.jp;
      const sm = STATUS_META[p.status] || STATUS_META.pending;
      return `
      <article class="sh-card space-y-2">
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0 space-y-1">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${rm.badge}">${rm.label}</span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${sm.badge}">${sm.label}</span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${p.taxMode === 'ezway' ? 'bg-amber-50 text-amber-800 border-amber-200' : 'bg-teal-50 text-teal-800 border-teal-200'}">${p.taxMode === 'ezway' ? 'EZ WAY 計次' : '包稅'}</span>
              ${p.carrier ? `<span class="text-[11px] font-bold text-slate-500">${escapeHtml(p.carrier)}</span>` : ''}
            </div>
            <h3 class="text-sm font-extrabold text-slate-900 break-words">${escapeHtml(p.title)}</h3>
          </div>
          <div class="flex items-center gap-0.5 shrink-0">
            <button type="button" data-edit-parcel="${escapeHtml(p.id)}" title="編輯" class="p-1.5 rounded-lg text-slate-400 hover:text-teal-700 hover:bg-teal-50 cursor-pointer">
              <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
            </button>
            <button type="button" data-del-parcel="${escapeHtml(p.id)}" title="刪除" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600">
          ${p.eta ? `<span>📅 預計：<strong>${escapeHtml(p.eta)}</strong></span>` : ''}
          ${p.fee ? `<span>💰 運費：<strong>NT$${Number(p.fee).toLocaleString()}</strong></span>` : ''}
          ${p.track ? `
            <span class="inline-flex items-center gap-1.5">
              <span>🔖 單號：<strong class="font-mono text-slate-800">${escapeHtml(p.track)}</strong></span>
              <button type="button" data-copy-val="${escapeHtml(p.track)}" data-copy-label="單號" class="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-100 cursor-pointer">複製</button>
            </span>
          ` : ''}
        </div>
        ${p.note ? `<div class="text-xs text-slate-500">${escapeHtml(p.note)}</div>` : ''}
        ${(p.fee || p.eta) ? `<div class="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          ${p.fee ? `<button type="button" data-go-hub="budget" class="text-[11px] font-bold text-teal-700 bg-teal-50 hover:bg-teal-100 px-2.5 py-1 rounded-lg border border-teal-200 cursor-pointer">💰 去記帳本記錄 →</button>` : ''}
          ${p.eta ? `<button type="button" data-go-hub="calendar" class="text-[11px] font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1 rounded-lg border border-indigo-200 cursor-pointer">📅 去行事曆排到貨 →</button>` : ''}
        </div>` : ''}
      </article>
      `;
    }).join('');
  }

  // Tab switch
  el.tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.tab;
      render();
    });
  });

  el.compareRegionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      compareRegion = btn.dataset.compareRegion;
      renderCompare();
    });
  });

  function syncWeightFromItems() {
    const sum = MERCH_PRESETS.reduce((acc, p) => acc + (calcItems[p.key] || 0) * p.kg, 0);
    el.calcWeightKg.value = sum.toFixed(2);
    renderCompare();
  }
  if (el.calcPresetBar) {
    el.calcPresetBar.addEventListener('click', e => {
      const btn = e.target.closest('[data-add-preset]');
      if (!btn) return;
      const key = btn.dataset.addPreset;
      calcItems[key] = (calcItems[key] || 0) + 1;
      syncWeightFromItems();
    });
  }
  if (el.calcItemsBar) {
    el.calcItemsBar.addEventListener('click', e => {
      const decBtn = e.target.closest('[data-dec-preset]');
      if (decBtn) {
        const key = decBtn.dataset.decPreset;
        calcItems[key] = Math.max(0, (calcItems[key] || 0) - 1);
        if (!calcItems[key]) delete calcItems[key];
        syncWeightFromItems();
        return;
      }
      const remBtn = e.target.closest('[data-rem-preset]');
      if (remBtn) {
        delete calcItems[remBtn.dataset.remPreset];
        syncWeightFromItems();
      }
    });
  }
  if (el.calcResetBtn) {
    el.calcResetBtn.addEventListener('click', () => {
      calcItems = {};
      el.calcWeightKg.value = '0';
      el.calcL.value = '';
      el.calcW.value = '';
      el.calcH.value = '';
      renderCompare();
    });
  }
  [el.calcWeightKg, el.calcL, el.calcW, el.calcH].forEach(inp => {
    if (inp) inp.addEventListener('input', renderCompare);
  });

  // Global delegated clicks
  document.addEventListener('click', e => {
    const closeTarget = e.target.closest('[data-close-modal]');
    if (closeTarget) {
      closeModal(closeTarget.dataset.closeModal);
      return;
    }
    const sf = e.target.closest('[data-site-filter]');
    if (sf) {
      siteFilter = sf.dataset.siteFilter;
      render();
      return;
    }
    const stf = e.target.closest('[data-site-tag-filter]');
    if (stf) {
      siteTagFilter = stf.dataset.siteTagFilter;
      render();
      return;
    }
    const pf = e.target.closest('[data-parcel-filter]');
    if (pf) {
      parcelFilter = pf.dataset.parcelFilter;
      render();
      return;
    }
    const goHub = e.target.closest('[data-go-hub]');
    if (goHub) {
      const tab = goHub.dataset.goHub;
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'hub-navigate', tab }, '*');
      } else {
        showToast(`在主網站開啟後會直接跳轉到「${tab === 'budget' ? '記帳本' : '行事曆'}」喔！`);
      }
      return;
    }
    const copyUrl = e.target.closest('[data-copy-url]');
    if (copyUrl) {
      copyText(copyUrl.dataset.copyUrl, '網址');
      return;
    }
    const copyVal = e.target.closest('[data-copy-val]');
    if (copyVal) {
      copyText(copyVal.dataset.copyVal, copyVal.dataset.copyLabel || '');
      return;
    }
    const editSite = e.target.closest('[data-edit-site]');
    if (editSite) {
      const s = state.sites.find(x => x.id === editSite.dataset.editSite);
      if (s) {
        el.siteModalTitle.textContent = '編輯常用網站';
        el.siteId.value = s.id;
        el.siteRegion.value = s.region || 'jp';
        el.siteTag.value = s.tag || '常用集運';
        el.siteName.value = s.name || '';
        el.siteUrl.value = s.url || '';
        el.siteNote.value = s.note || '';
        openModal('siteModal');
      }
      return;
    }
    const delSite = e.target.closest('[data-del-site]');
    if (delSite) {
      state.sites = state.sites.filter(x => x.id !== delSite.dataset.delSite);
      saveState();
      render();
      showToast('已刪除網站');
      return;
    }
    const editWh = e.target.closest('[data-edit-wh]');
    if (editWh) {
      const w = state.warehouses.find(x => x.id === editWh.dataset.editWh);
      if (w) {
        el.whModalTitle.textContent = '編輯集運倉庫';
        el.whId.value = w.id;
        el.whRegion.value = w.region || 'jp';
        el.whName.value = w.name || '';
        el.whCode.value = w.code || '';
        el.whZip.value = w.zip || '';
        el.whAddress.value = w.address || '';
        el.whPhone.value = w.phone || '';
        el.whNote.value = w.note || '';
        openModal('warehouseModal');
      }
      return;
    }
    const delWh = e.target.closest('[data-del-wh]');
    if (delWh) {
      state.warehouses = state.warehouses.filter(x => x.id !== delWh.dataset.delWh);
      saveState();
      render();
      showToast('已刪除倉庫資料');
      return;
    }
    const editParcel = e.target.closest('[data-edit-parcel]');
    if (editParcel) {
      const p = state.parcels.find(x => x.id === editParcel.dataset.editParcel);
      if (p) {
        el.parcelModalTitle.textContent = '編輯包裹紀錄';
        el.parcelId.value = p.id;
        el.parcelTitle.value = p.title || '';
        el.parcelRegion.value = p.region || 'jp';
        el.parcelStatus.value = p.status || 'pending';
        el.parcelCarrier.value = p.carrier || '';
        el.parcelEta.value = p.eta || '';
        el.parcelFee.value = p.fee ? String(p.fee) : '';
        el.parcelTaxMode.value = p.taxMode || 'included';
        el.parcelTrack.value = p.track || '';
        el.parcelNote.value = p.note || '';
        openModal('parcelModal');
      }
      return;
    }
    const delParcel = e.target.closest('[data-del-parcel]');
    if (delParcel) {
      state.parcels = state.parcels.filter(x => x.id !== delParcel.dataset.delParcel);
      saveState();
      render();
      showToast('已刪除包裹紀錄');
      return;
    }
  });

  // Add buttons
  el.addSiteBtn.addEventListener('click', () => {
    el.siteModalTitle.textContent = '新增常用網站';
    el.siteForm.reset();
    el.siteId.value = '';
    openModal('siteModal');
  });
  el.addWarehouseBtn.addEventListener('click', () => {
    el.whModalTitle.textContent = '新增集運倉庫';
    el.warehouseForm.reset();
    el.whId.value = '';
    openModal('warehouseModal');
  });
  el.addParcelBtn.addEventListener('click', () => {
    el.parcelModalTitle.textContent = '新增包裹紀錄';
    el.parcelForm.reset();
    el.parcelId.value = '';
    openModal('parcelModal');
  });

  // Form submits
  el.siteForm.addEventListener('submit', e => {
    e.preventDefault();
    const payload = {
      region: el.siteRegion.value,
      tag: el.siteTag.value,
      name: el.siteName.value.trim(),
      url: el.siteUrl.value.trim(),
      note: el.siteNote.value.trim()
    };
    const id = el.siteId.value;
    if (id) {
      const idx = state.sites.findIndex(x => x.id === id);
      if (idx >= 0) state.sites[idx] = { ...state.sites[idx], ...payload };
      showToast('已更新網站！');
    } else {
      state.sites.unshift({ id: 'st-' + Date.now(), ...payload });
      showToast('已新增網站！');
    }
    saveState();
    closeModal('siteModal');
    render();
  });

  el.warehouseForm.addEventListener('submit', e => {
    e.preventDefault();
    const payload = {
      region: el.whRegion.value,
      name: el.whName.value.trim(),
      code: el.whCode.value.trim(),
      zip: el.whZip.value.trim(),
      address: el.whAddress.value.trim(),
      phone: el.whPhone.value.trim(),
      note: el.whNote.value.trim()
    };
    const id = el.whId.value;
    if (id) {
      const idx = state.warehouses.findIndex(x => x.id === id);
      if (idx >= 0) state.warehouses[idx] = { ...state.warehouses[idx], ...payload };
      showToast('已更新倉庫資料！');
    } else {
      state.warehouses.push({ id: 'wh-' + Date.now(), ...payload });
      showToast('已新增集運倉庫！');
    }
    saveState();
    closeModal('warehouseModal');
    render();
  });

  el.parcelForm.addEventListener('submit', e => {
    e.preventDefault();
    const payload = {
      title: el.parcelTitle.value.trim(),
      region: el.parcelRegion.value,
      status: el.parcelStatus.value,
      carrier: el.parcelCarrier.value.trim(),
      eta: el.parcelEta.value,
      fee: el.parcelFee.value ? Math.max(0, Number(el.parcelFee.value) || 0) : 0,
      taxMode: el.parcelTaxMode.value || 'included',
      track: el.parcelTrack.value.trim(),
      note: el.parcelNote.value.trim()
    };
    const id = el.parcelId.value;
    if (id) {
      const idx = state.parcels.findIndex(x => x.id === id);
      if (idx >= 0) state.parcels[idx] = { ...state.parcels[idx], ...payload };
      showToast('已更新包裹紀錄！');
    } else {
      state.parcels.unshift({ id: 'pc-' + Date.now(), ...payload });
      showToast('已新增包裹紀錄！');
    }
    saveState();
    closeModal('parcelModal');
    render();
  });

  render();
  if (window.ShineeSync) {
    cloudSync = window.ShineeSync.create({
      moduleName: 'shipping',
      mountSelector: 'main',
      getData: () => state,
      applyData: (cloud) => {
        if (cloud && typeof cloud === 'object') {
          if (Array.isArray(cloud.sites)) state.sites = mergeDefaultSites(cloud.sites);
          if (Array.isArray(cloud.warehouses)) state.warehouses = cloud.warehouses;
          if (Array.isArray(cloud.parcels)) state.parcels = cloud.parcels;
          saveState(true);
          render();
        }
      }
    });
  }

  // 💸 拆帳／團購分攤計算機
  const spCurrency = document.getElementById('spCurrency');
  const spRate = document.getElementById('spRate');
  const spShippingFee = document.getElementById('spShippingFee');
  const spSplitMode = document.getElementById('spSplitMode');
  const spRowsEl = document.getElementById('spRows');
  const spResultBox = document.getElementById('spResultBox');
  const spAddRowBtn = document.getElementById('spAddRowBtn');
  const spCopyBtn = document.getElementById('spCopyBtn');
  const spResetBtn = document.getElementById('spResetBtn');

  let spMembers = [
    { name: '我', item: '', amount: '' },
    { name: '朋友 A', item: '', amount: '' }
  ];
  let spLastSummaryText = '';
  let spFirstEntry = null;
  const spToBudgetBtn = document.getElementById('spToBudgetBtn');

  function spEsc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function renderSpRows() {
    if (!spRowsEl) return;
    spRowsEl.innerHTML = spMembers.map((m, i) => `
      <div class="grid grid-cols-12 gap-1.5 items-center">
        <input type="text" data-sp-idx="${i}" data-sp-f="name" value="${spEsc(m.name)}" placeholder="暱稱" class="col-span-3 px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold focus:bg-white focus:outline-none focus:ring-1 focus:ring-teal-400" />
        <input type="text" data-sp-idx="${i}" data-sp-f="item" value="${spEsc(m.item)}" placeholder="品項（選填）" class="col-span-4 px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-teal-400" />
        <input type="number" step="1" min="0" data-sp-idx="${i}" data-sp-f="amount" value="${spEsc(m.amount)}" placeholder="原幣金額" class="col-span-4 px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-right focus:bg-white focus:outline-none focus:ring-1 focus:ring-teal-400" />
        <button type="button" data-sp-del="${i}" class="col-span-1 text-center text-slate-400 hover:text-rose-500 font-bold text-sm cursor-pointer" title="移除">×</button>
      </div>
    `).join('');
  }

  function calcSpResult() {
    if (!spResultBox) return;
    const cur = spCurrency?.value || 'KRW';
    const rate = parseFloat(spRate?.value) || 0;
    const ship = parseFloat(spShippingFee?.value) || 0;
    const mode = spSplitMode?.value || 'equal';
    const active = spMembers.filter(m => (m.name || '').trim() || parseFloat(m.amount) > 0);
    const totalOrig = active.reduce((s, m) => s + (parseFloat(m.amount) || 0), 0);

    if (!active.length || (totalOrig <= 0 && ship <= 0)) {
      spResultBox.innerHTML = '<div class="text-slate-500 text-center py-1">輸入團員金額或運費後，這裡會自動算出每人應付台幣 ✨</div>';
      spLastSummaryText = '';
      spFirstEntry = null;
      return;
    }

    const lines = [];
    spFirstEntry = null;
    const htmlRows = active.map((m, idx) => {
      const amt = parseFloat(m.amount) || 0;
      const itemTwd = Math.round(amt * rate);
      const shareShip = mode === 'ratio' && totalOrig > 0
        ? Math.round(ship * (amt / totalOrig))
        : Math.round(ship / active.length);
      const total = itemTwd + shareShip;
      const name = (m.name || '團員').trim();
      const itemNote = (m.item || '').trim() ? `（${m.item.trim()}）` : '';
      if (idx === 0) spFirstEntry = { name, item: (m.item || '').trim() || `團購拆帳（${cur}）`, itemTwd, shareShip };
      lines.push(`• ${name}${itemNote}：NT$ ${total.toLocaleString()}（商品 ${itemTwd.toLocaleString()} + 運費 ${shareShip.toLocaleString()}）`);
      return `<div class="flex items-center justify-between gap-2 py-1 border-b border-teal-100/80 last:border-0">
        <span class="font-bold truncate">${spEsc(name)}${spEsc(itemNote)}</span>
        <span class="font-extrabold text-teal-800 shrink-0">NT$ ${total.toLocaleString()} <span class="text-[10px] font-semibold text-slate-500">(${itemTwd}+${shareShip})</span></span>
      </div>`;
    });

    const grandTwd = Math.round(totalOrig * rate) + Math.round(ship);
    spResultBox.innerHTML = `${htmlRows.join('')}
      <div class="pt-1 flex items-center justify-between text-xs font-extrabold text-teal-950">
        <span>總計（${cur} 匯率 ${rate}）</span>
        <span>NT$ ${grandTwd.toLocaleString()}</span>
      </div>`;
    spLastSummaryText = `📦 團購拆帳明細（${cur} 匯率 ${rate}｜總運費 NT$ ${Math.round(ship).toLocaleString()}）\n` + lines.join('\n') + `\n總計：NT$ ${grandTwd.toLocaleString()}`;
  }

  if (spRowsEl) {
    spCurrency?.addEventListener('change', () => {
      if (spCurrency.value === 'KRW') spRate.value = '0.024';
      else if (spCurrency.value === 'JPY') spRate.value = '0.22';
      else spRate.value = '1';
      calcSpResult();
    });
    [spRate, spShippingFee, spSplitMode].forEach(el => el?.addEventListener('input', calcSpResult));
    spSplitMode?.addEventListener('change', calcSpResult);
    spRowsEl.addEventListener('input', e => {
      const inp = e.target.closest('[data-sp-idx]');
      if (!inp) return;
      const idx = Number(inp.dataset.spIdx);
      const f = inp.dataset.spF;
      if (spMembers[idx]) { spMembers[idx][f] = inp.value; calcSpResult(); }
    });
    spRowsEl.addEventListener('click', e => {
      const del = e.target.closest('[data-sp-del]');
      if (!del) return;
      if (spMembers.length <= 1) return;
      spMembers.splice(Number(del.dataset.spDel), 1);
      renderSpRows();
      calcSpResult();
    });
    spAddRowBtn?.addEventListener('click', () => {
      spMembers.push({ name: `朋友 ${String.fromCharCode(64 + spMembers.length)}`, item: '', amount: '' });
      renderSpRows();
      calcSpResult();
    });
    spResetBtn?.addEventListener('click', () => {
      spMembers = [{ name: '我', item: '', amount: '' }, { name: '朋友 A', item: '', amount: '' }];
      if (spShippingFee) spShippingFee.value = '0';
      renderSpRows();
      calcSpResult();
    });
    spCopyBtn?.addEventListener('click', async () => {
      if (!spLastSummaryText) { showToast('請先輸入金額再複製喔', 'info'); return; }
      try {
        await navigator.clipboard.writeText(spLastSummaryText);
        showToast('已複製拆帳明細！');
      } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = spLastSummaryText;
        document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
        showToast('已複製拆帳明細！');
      }
    });
    spToBudgetBtn?.addEventListener('click', async () => {
      if (!spFirstEntry || (spFirstEntry.itemTwd <= 0 && spFirstEntry.shareShip <= 0)) {
        showToast('請先在第一列輸入你的金額喔', 'info');
        return;
      }
      let user = '';
      try { user = localStorage.getItem('shinee_current_user') || ''; } catch (e) {}
      if (!user) {
        const input = window.prompt('請輸入記帳本暱稱以匯入這筆紀錄：', '');
        if (!input || !input.trim()) return;
        user = input.trim();
        try { localStorage.setItem('shinee_current_user', user); } catch (e) {}
      }
      spToBudgetBtn.disabled = true;
      const key = `shinee_records_${user}`;
      const safeUser = encodeURIComponent(user.replace(/[^a-zA-Z0-9_\u4e00-\u9fa5-]/g, '_'));
      const budgetUrl = `https://fanchant-80108-default-rtdb.firebaseio.com/wallet/users/${safeUser}.json`;
      let list = [];
      let cloudReady = false;
      try {
        const res = await fetch(budgetUrl);
        if (res.ok) {
          const remote = await res.json();
          if (Array.isArray(remote)) list = remote;
          cloudReady = true;
        }
      } catch (e) {}
      if (!cloudReady) {
        try { list = JSON.parse(localStorage.getItem(key) || '[]') || []; } catch (e) { list = []; }
      }
      const now = new Date();
      const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      list.unshift({
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        owner: user,
        date: today,
        member: '💎 SHINee',
        category: '🛍️ 周邊',
        source: '團購拆帳',
        payMethod: '💰 匯款',
        settled: '🔸 未結清',
        progress: '📝 已跟團',
        item: spFirstEntry.item,
        price: spFirstEntry.itemTwd,
        extra: spFirstEntry.shareShip,
        tracking: ''
      });
      const totalAmt = (spFirstEntry.itemTwd + spFirstEntry.shareShip).toLocaleString();
      try { localStorage.setItem(key, JSON.stringify(list)); } catch (e) {}
      if (cloudReady) {
        try {
          const putRes = await fetch(budgetUrl, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(list)
          });
          if (putRes.ok) showToast(`已記到記帳本並同步：NT$ ${totalAmt} ✨`);
          else showToast(`已暫存本機（雲端寫入失敗）：NT$ ${totalAmt}`, 'info');
        } catch (e) {
          showToast(`已暫存本機（目前離線）：NT$ ${totalAmt}`, 'info');
        }
      } else {
        showToast(`已暫存本機（目前離線）：NT$ ${totalAmt}`, 'info');
      }
      spToBudgetBtn.disabled = false;
    });
    renderSpRows();
    calcSpResult();
  }

})();
