(function () {
  const FIREBASE_BASE_URL = 'https://fanchant-80108-default-rtdb.firebaseio.com';
  const CAL_KEY = 'shinee_calendar';
  function calDateNum(d) {
    return Number(String(d || '').replace(/[^0-9]/g, '').slice(0, 8)) || 0;
  }
  function calTodayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function getCalEffectiveStatus(ev) {
    if (!ev) return '⏳ 未開始';
    const raw = ev.status === '✅ 已完成' ? '🏁 已結束' : (ev.status || '⏳ 未開始');
    if (ev.manualStatus) return raw;
    const sNum = calDateNum(ev.date);
    const eRaw = calDateNum(ev.endDate);
    const eNum = (eRaw && eRaw >= sNum) ? eRaw : sNum;
    const tNum = calDateNum(calTodayStr());
    if (sNum && tNum) {
      if (sNum <= tNum && tNum <= eNum) return '🔥 進行中';
      if (eNum < tNum) return '🏁 已結束';
    }
    return raw;
  }

  const USER_KEY = 'shinee_current_user';
  const RECORDS_KEY = 'shinee_records';
  const EX_KEY = 'shinee_exchange_cover_v4';
  const PIL_KEY = 'shinee_pilgrimage_v1';
  const CHECK_TRIPS_KEY = 'shinee_checklist_trips_v2';
  const PASSPORT_KEY = 'shinee_passport_v1';
  const TICKETING_KEY = 'shinee_ticketing_events_v1';
  const DRESSCODE_KEY = 'shinee_dresscode_v1';
  const SHIPPING_KEY = 'shinee_shipping_v2';
  const SETLIST_KEY = 'shinee_setlists_v1';

  const MEMBERS = [
    { name: 'SHINee', emoji: '💎', quotes: ['只要我們在一起，SHINee World 就會一直閃耀。', '五道光芒聚在一起，才是完整的珍珠湖水綠。'] },
    { name: '溫流', emoji: '🐰', quotes: ['慢慢走也沒關係，溫柔的歌聲會一直陪著你。', '今天也要像豆腐一樣軟綿綿又治癒地度過！'] },
    { name: '鐘鉉', emoji: '🐶', quotes: ['你的每一份努力都閃閃發光，今天也辛苦了。', '打開這片湖水綠，心裡就會響起最溫暖的旋律。'] },
    { name: 'KEY', emoji: '🐹', quotes: ['今天也要時尚又自信地度過閃亮亮的一天！', '萬能鑰匙在手，今天的待辦事項一定都能順利解決。'] },
    { name: '珉豪', emoji: '🐿️', quotes: ['充滿熱情的火花！今天也要全力以赴！', '保持微笑與好心情，好運自然會跟著來。'] },
    { name: '泰民', emoji: '🐥', quotes: ['今天的應援與收藏，都是以後最亮晶晶的回憶。', '一步一步往前走，屬於你的舞台正閃閃發亮。'] }
  ];

  const PRESET_TAG_COLORS = {
    '💎 SHINee': '#0d9488',
    '🐰 溫流': '#10b981',
    '🐶 鐘鉉': '#0ea5e9',
    '🐹 KEY': '#a855f7',
    '🐿️ 珉豪': '#f97316',
    '🐥 泰民': '#eab308',
    '🛍️ 代購進度': '#6366f1'
  };
  const CUSTOM_TAG_COLORS = ['#e11d48', '#2563eb', '#059669', '#d97706', '#7c3aed', '#0891b2', '#db2777', '#4f46e5'];

  const ANNIVERSARIES = [
    { title: 'SHINee 出道紀念日', emoji: '💎', month: 5, day: 25 },
    { title: '鐘鉉 生日', emoji: '🐶', month: 4, day: 8 },
    { title: '泰民 生日', emoji: '🐥', month: 7, day: 18 },
    { title: 'KEY 生日', emoji: '🐹', month: 9, day: 23 },
    { title: '珉豪 生日', emoji: '🐿️', month: 12, day: 9 },
    { title: '溫流 生日', emoji: '🐰', month: 12, day: 14 },
    { title: '鐘鉉 忌日', emoji: '🕊️', month: 12, day: 18 }
  ];

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function getTagColor(name) {
    if (PRESET_TAG_COLORS[name]) return PRESET_TAG_COLORS[name];
    let hash = 0;
    const str = String(name || '');
    for (let i = 0; i < str.length; i++) {
      hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
    }
    return CUSTOM_TAG_COLORS[hash % CUSTOM_TAG_COLORS.length];
  }

  function getTodayInfo() {
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth() + 1;
    const d = now.getDate();
    const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
    document.getElementById('h-todayLabel').textContent = `${y}.${String(m).padStart(2, '0')}.${String(d).padStart(2, '0')} (週${weekdays[now.getDay()]})`;
    return new Date(y, m - 1, d);
  }

  // 1. 幸運成員抽卡
  let lastMemberIdx = -1;
  function drawFortune() {
    let idx = Math.floor(Math.random() * MEMBERS.length);
    if (MEMBERS.length > 1 && idx === lastMemberIdx) idx = (idx + 1) % MEMBERS.length;
    lastMemberIdx = idx;
    const m = MEMBERS[idx];
    const q = m.quotes[Math.floor(Math.random() * m.quotes.length)];
    document.getElementById('h-luckEmoji').textContent = m.emoji;
    document.getElementById('h-luckMember').textContent = m.name;
    document.getElementById('h-luckQuote').textContent = q;
  }
  document.getElementById('h-drawBtn').addEventListener('click', drawFortune);

  // 手燈應援彩蛋 (0: 關閉, 1: 常亮, 2: 閃爍)
  let lightMode = 0;
  const heroCard = document.getElementById('h-heroCard');
  const lightBtn = document.getElementById('h-lightstickBtn');
  lightBtn.addEventListener('click', () => {
    lightMode = (lightMode + 1) % 3;
    heroCard.classList.remove('glow-on', 'glow-pulse');
    if (lightMode === 0) {
      lightBtn.textContent = '💎 手燈模式：關閉';
    } else if (lightMode === 1) {
      heroCard.classList.add('glow-on');
      lightBtn.textContent = '💎 手燈模式：湖水綠常亮';
    } else {
      heroCard.classList.add('glow-pulse');
      lightBtn.textContent = '✨ 手燈模式：應援閃爍';
    }
  });

  // 2. 紀念日倒數
  function renderCountdowns(todayDate) {
    const y = todayDate.getFullYear();
    const list = ANNIVERSARIES.map(item => {
      let target = new Date(y, item.month - 1, item.day);
      if (target < todayDate) target = new Date(y + 1, item.month - 1, item.day);
      const diff = Math.round((target - todayDate) / 86400000);
      return { ...item, diff, dateStr: `${item.month}/${item.day}` };
    }).sort((a, b) => a.diff - b.diff);

    document.getElementById('h-countdownList').innerHTML = list.map(item => `
      <div class="flex items-center justify-between px-3.5 py-2.5 rounded-xl ${item.diff === 0 ? 'bg-teal-100/90 border border-teal-300' : 'bg-slate-50 border border-slate-100'}">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="text-xl shrink-0">${item.emoji}</span>
          <div class="min-w-0">
            <div class="text-sm font-bold text-slate-800 truncate">${esc(item.title)}</div>
            <div class="text-xs text-slate-500">${item.dateStr}</div>
          </div>
        </div>
        <span class="shrink-0 text-sm font-extrabold ${item.diff === 0 ? 'text-teal-800' : 'text-teal-700'}">
          ${item.diff === 0 ? (item.title.includes('忌日') ? '🤍 永遠想念' : '🎉 就是今天！') : `還有 ${item.diff} 天`}
        </span>
      </div>
    `).join('');
  }

  // 3. 八合一即時數據摘要
  function renderSummaryCards() {
    try {
      const user = localStorage.getItem(USER_KEY) || '';
      document.getElementById('h-userHint').textContent = user ? `👤 ${user}` : '尚未登入記帳暱稱';
      if (user) {
        const rawR = localStorage.getItem(`${RECORDS_KEY}_${user}`);
        const recs = rawR ? JSON.parse(rawR) : [];
        const total = recs.reduce((s, r) => s + (Number(r.price) || 0) + (Number(r.extra) || 0), 0);
        const unsettled = recs.filter(r => r.settled !== '✅ 已結清').length;
        document.getElementById('h-budgetTotal').textContent = `NT$ ${total.toLocaleString()}`;
        document.getElementById('h-budgetSub').textContent = `${recs.length} 筆紀錄 · ${unsettled} 筆未結清`;
      }
    } catch (e) {}

    try {
      const rawPs = localStorage.getItem(PASSPORT_KEY);
      const shows = rawPs ? JSON.parse(rawPs) : [];
      const arr = Array.isArray(shows) ? shows : [];
      const regions = new Set(arr.map(s => s.region).filter(Boolean)).size;
      document.getElementById('h-passportTotal').textContent = `共見面 ${arr.length} 次`;
      document.getElementById('h-passportSub').textContent = `去過 ${regions} 個地區`;
    } catch (e) {}

    try {
      const rawTk = localStorage.getItem(TICKETING_KEY);
      const tkEvents = rawTk ? JSON.parse(rawTk) : [];
      const arr = Array.isArray(tkEvents) ? tkEvents : [];
      const ongoing = arr.filter(ev => ev.status === 'ongoing').length;
      const upcoming = arr.filter(ev => ev.status === 'upcoming').length;
      if (ongoing > 0) {
        document.getElementById('h-ticketingTotal').textContent = `${ongoing} 場正在進行`;
        document.getElementById('h-ticketingSub').textContent = `${upcoming} 場即將開搶 · 共 ${arr.length} 場`;
      } else {
        document.getElementById('h-ticketingTotal').textContent = `${upcoming} 場即將開搶`;
        document.getElementById('h-ticketingSub').textContent = arr.length ? `共 ${arr.length} 場搶票紀錄` : '點擊準備搶票';
      }
    } catch (e) {}

    try {
      const rawEx = localStorage.getItem(EX_KEY);
      const exData = rawEx ? JSON.parse(rawEx) : null;
      const tabs = (exData && Array.isArray(exData.tabs)) ? exData.tabs : [];
      const pending = tabs.reduce((s, t) => s + (Array.isArray(t.items) ? t.items.filter(i => !i.exchanged).length : 0), 0);
      document.getElementById('h-exTotal').textContent = `${pending} 筆待換／待領`;
      document.getElementById('h-exSub').textContent = `${tabs.length} 個應援專案`;
    } catch (e) {}

    try {
      const rawDc = localStorage.getItem(DRESSCODE_KEY);
      const outfits = rawDc ? JSON.parse(rawDc) : [];
      const arr = Array.isArray(outfits) ? outfits : [];
      const upcoming = arr.filter(o => o.status !== 'done').length;
      document.getElementById('h-dcTotal').textContent = `${upcoming} 場即將出發`;
      document.getElementById('h-dcSub').textContent = `共記錄 ${arr.length} 套穿搭`;
    } catch (e) {}

    try {
      const rawPil = localStorage.getItem(PIL_KEY);
      const spots = rawPil ? JSON.parse(rawPil) : [];
      const visited = spots.filter(s => s.visited).length;
      document.getElementById('h-pilTotal').textContent = `${visited} / ${spots.length} 踩點`;
    } catch (e) {}

    try {
      const rawCheck = localStorage.getItem(CHECK_TRIPS_KEY);
      const trips = rawCheck ? JSON.parse(rawCheck) : [];
      const arr = Array.isArray(trips) ? trips : [];
      document.getElementById('h-checkTotal').textContent = `${arr.length} 趟行程`;
      const subEl = document.getElementById('h-checkSub');
      if (arr.length > 0 && arr[0].title) {
        const done = Array.isArray(arr[0].items) ? arr[0].items.filter(i => i.checked).length : 0;
        const total = Array.isArray(arr[0].items) ? arr[0].items.length : 0;
        subEl.textContent = `${arr[0].title} (${done}/${total})`;
      } else {
        subEl.textContent = '點擊建立與勾選';
      }
    } catch (e) {}
    try {
      const rawSh = localStorage.getItem(SHIPPING_KEY);
      const shData = rawSh ? JSON.parse(rawSh) : null;
      const parcels = (shData && Array.isArray(shData.parcels)) ? shData.parcels : [];
      const activeP = parcels.filter(p => p.status !== 'done').length;
      const badgeEl = document.getElementById('h-shippingBadge');
      const subShEl = document.getElementById('h-shippingSub');
      if (badgeEl) badgeEl.textContent = `${activeP} 件進行中`;
      if (subShEl) {
        const siteCount = (shData && Array.isArray(shData.sites)) ? shData.sites.length : 20;
        subShEl.textContent = `已收藏 ${siteCount} 個網站 · 共 ${parcels.length} 筆包裹紀錄`;
      }
    } catch (e) {}

    try {
      const stRaw = localStorage.getItem('shinee_collection_status_v1');
      const stMap = stRaw ? JSON.parse(stRaw) : {};
      const ownedCnt = Object.values(stMap || {}).filter(v => v === 'owned').length;
      const totalCnt = (window.SHINEE_COLLECTION_DATA && Array.isArray(window.SHINEE_COLLECTION_DATA.items)) ? window.SHINEE_COLLECTION_DATA.items.length : 0;
      const badgeEl = document.getElementById('h-colBadge');
      const subEl = document.getElementById('h-colSub');
      if (badgeEl) badgeEl.textContent = totalCnt ? `已收 ${ownedCnt} / ${totalCnt}` : `已收 ${ownedCnt} 項`;
      if (subEl) subEl.textContent = totalCnt ? `共 ${totalCnt} 項共用圖鑑 · 點擊繼續打勾` : '小卡與周邊共用圖鑑 · 點擊打勾';
    } catch (e) {}
  }

  // 3.5 成就徽章（讀取歷年歌單逐場標記）
  let badgesExpanded = true;
  function detectCountry(text) {
    const t = String(text || '');
    if (/台北|臺北|新北|高雄|台灣|臺灣|林口|北流|TICC/.test(t)) return '台灣';
    if (/首爾|仁川|釜山|京畿道|高麗|蠶室|KSPO|Olympic|Ticketlink|SMTOWN|KBS/.test(t)) return '韓國';
    if (/東京|橫濱|大阪|神戶|名古屋|福岡|札幌|廣島|神奈川|石川|靜岡|千葉|愛知|埼玉|長野|群馬|大分|岡山|兵庫|袋井|調布|武道館|Budokan|Yoyogi|Ariake|Nippon/.test(t)) return '日本';
    if (/香港|Hong Kong|AsiaWorld|TungPo/.test(t)) return '香港';
    if (/澳門|Macau|Broadway|Studio City/.test(t)) return '澳門';
    if (/曼谷|泰國|Bangkok|MCC|Impact|Thunder/.test(t)) return '泰國';
    if (/新加坡|Singapore|Capitol|Expo/.test(t)) return '新加坡';
    if (/吉隆坡|馬來西亞|Malawati/.test(t)) return '馬來西亞';
    if (/雅加達|印尼|Jakarta|Kasablanca|Gelora/.test(t)) return '印尼';
    if (/馬尼拉|菲律賓|Araneta/.test(t)) return '菲律賓';
    if (/上海|南京|杭州|中國/.test(t)) return '中國';
    if (/紐約|洛杉磯|芝加哥|聖荷西|亞特蘭大|底特律|華盛頓|達拉斯|休士頓|舊金山|奧克蘭|沃斯堡|布魯克林|西雅圖|檀香山|美國|Forum|Orpheum|Kings Theatre|Copernicus/.test(t)) return '美國';
    if (/多倫多|溫哥華|加拿大/.test(t)) return '加拿大';
    if (/墨西哥城|Mexico/.test(t)) return '墨西哥';
    if (/聖保羅|巴西/.test(t)) return '巴西';
    if (/聖地牙哥|智利/.test(t)) return '智利';
    if (/布宜諾斯|阿根廷/.test(t)) return '阿根廷';
    if (/巴黎|法國|Paris|Pleyel|Zénith/.test(t)) return '法國';
    if (/倫敦|曼徹斯特|英國|London|O2|Troxy/.test(t)) return '英國';
    if (/馬德里|西班牙/.test(t)) return '西班牙';
    if (/赫爾辛基|芬蘭/.test(t)) return '芬蘭';
    if (/哥本哈根|丹麥/.test(t)) return '丹麥';
    if (/蒂爾堡|荷蘭|Tilburg/.test(t)) return '荷蘭';
    if (/華沙|波蘭/.test(t)) return '波蘭';
    if (/柏林|奧芬巴赫|德國|Berlin/.test(t)) return '德國';
    if (/布魯塞爾|比利時|ING Arena/.test(t)) return '比利時';
    if (/線上|Beyond LIVE/.test(t)) return '線上';
    return '';
  }

  const LOTTERY_KEY = 'shinee_lottery_v1';
  function getFanRank(unlocked) {
    if (unlocked >= 11) return 'Lv.5 5HINee 傳奇';
    if (unlocked >= 8) return 'Lv.4 資深全勤王';
    if (unlocked >= 5) return 'Lv.3 閃亮亮常客';
    if (unlocked >= 2) return 'Lv.2 湖水綠萌芽';
    return 'Lv.1 新手閃窩';
  }

  function renderNextShow(todayDate) {
    const card = document.getElementById('h-nextShowCard');
    if (!card) return;
    const list = Array.isArray(calEvents) && calEvents.length ? calEvents : (() => {
      try { return JSON.parse(localStorage.getItem(CAL_KEY) || '[]') || []; } catch (e) { return []; }
    })();
    const future = list
      .filter(ev => ev && getCalEffectiveStatus(ev) !== '🏁 已結束' && /^\d{4}-\d{2}-\d{2}$/.test(String(ev.date || '')))
      .filter(ev => /演唱會|見面會|簽售/.test(String(ev.type || '')))
      .map(ev => ({
        date: ev.date,
        title: ev.title || '',
        type: ev.type || '🎤 演唱會',
        tags: Array.isArray(ev.tags) ? ev.tags.filter(Boolean) : [],
        diff: Math.round((new Date(ev.date + 'T00:00:00') - todayDate) / 86400000)
      }))
      .filter(c => c.diff >= 0)
      .sort((a, b) => a.diff - b.diff);
    if (!future.length) { card.classList.add('hidden'); return; }
    const pick = future[0];
    document.getElementById('h-nextTitle').textContent = pick.title;
    const tagText = pick.tags.length ? ` · ${pick.tags.join(' ')}` : '';
    document.getElementById('h-nextMeta').textContent = `📅 ${pick.date}${tagText}`;
    document.getElementById('h-nextDays').textContent = pick.diff === 0 ? '今天' : String(pick.diff);
    card.classList.remove('hidden');
  }

  function computeAchievements() {
    let setlists = [];
    try { setlists = JSON.parse(localStorage.getItem(SETLIST_KEY) || '[]') || []; } catch (e) {}
    let passport = [];
    try { passport = JSON.parse(localStorage.getItem(PASSPORT_KEY) || '[]') || []; } catch (e) {}
    let pil = [];
    try { pil = JSON.parse(localStorage.getItem(PIL_KEY) || '[]') || []; } catch (e) {}
    let exData = null;
    try { exData = JSON.parse(localStorage.getItem(EX_KEY) || 'null'); } catch (e) {}
    let lotteries = [];
    try { lotteries = JSON.parse(localStorage.getItem(LOTTERY_KEY) || '[]') || []; } catch (e) {}
    let trips = [];
    try { trips = JSON.parse(localStorage.getItem(CHECK_TRIPS_KEY) || '[]') || []; } catch (e) {}
    let outfits = [];
    try { outfits = JSON.parse(localStorage.getItem(DRESSCODE_KEY) || '[]') || []; } catch (e) {}

    let slShows = 0;
    const countries = new Set();
    const membersSet = new Set();
    let hasTW = false, hasOverseas = false, hasFM = false;

    for (const it of (Array.isArray(setlists) ? setlists : [])) {
      const stopLines = String(it.stops || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
      if (stopLines.length) {
        const valid = new Set(stopLines);
        const picked = Array.isArray(it.attendedStops) ? it.attendedStops.filter(s => valid.has(s)) : [];
        slShows += picked.length;
        if (picked.length) {
          membersSet.add(it.member);
          if (it.type === '✨ 見面會 FM') hasFM = true;
        }
        for (const st of picked) {
          const c = detectCountry(st);
          if (c) { countries.add(c); if (c === '台灣') hasTW = true; else if (c !== '線上') hasOverseas = true; }
        }
      } else if (it.attended) {
        slShows += 1;
        membersSet.add(it.member);
        if (it.type === '✨ 見面會 FM') hasFM = true;
        const c = detectCountry(it.venue);
        if (c) { countries.add(c); if (c === '台灣') hasTW = true; else if (c !== '線上') hasOverseas = true; }
      }
    }

    const psArr = Array.isArray(passport) ? passport : [];
    for (const p of psArr) {
      if (p.member) membersSet.add(p.member);
      const c = detectCountry((p.region || '') + ' ' + (p.venue || ''));
      if (c) { countries.add(c); if (c === '台灣') hasTW = true; else if (c !== '線上') hasOverseas = true; }
    }

    const totalShows = Math.max(slShows, psArr.length);
    const physicalCountries = Array.from(countries).filter(c => c !== '線上').length;
    const pilVisited = (Array.isArray(pil) ? pil : []).filter(s => s.visited).length;
    const exTabs = (exData && Array.isArray(exData.tabs)) ? exData.tabs : [];
    const exDone = exTabs.reduce((sum, t) => sum + (Array.isArray(t.items) ? t.items.filter(i => i.exchanged).length : 0), 0);
    const ltWon = (Array.isArray(lotteries) ? lotteries : []).filter(l => l.status === 'won').length;
    const plannerCnt = (Array.isArray(trips) ? trips.length : 0) + (Array.isArray(outfits) ? outfits.length : 0);
    let colOwned = 0;
    try { colOwned = Object.values(JSON.parse(localStorage.getItem('shinee_collection_status_v1') || '{}') || {}).filter(v => v === 'owned').length; } catch (e) {}

    const badges = [
      { icon: '🎟️', name: '初次見面', ok: totalShows >= 1, desc: totalShows >= 1 ? '已解鎖' : `${totalShows} / 1 場` },
      { icon: '💎', name: '閃窩常客', ok: totalShows >= 5, desc: totalShows >= 5 ? `已去 ${totalShows} 場` : `${totalShows} / 5 場` },
      { icon: '👑', name: '全勤傳說', ok: totalShows >= 10, desc: totalShows >= 10 ? `已去 ${totalShows} 場` : `${totalShows} / 10 場` },
      { icon: '🇹🇼', name: '台灣主場', ok: hasTW, desc: hasTW ? '已解鎖' : '去過台灣場' },
      { icon: '✈️', name: '飛出台灣', ok: hasOverseas, desc: hasOverseas ? '已解鎖' : '去過海外場' },
      { icon: '🌍', name: '跨國追星', ok: physicalCountries >= 2, desc: physicalCountries >= 2 ? `${physicalCountries} 個國家` : `${physicalCountries} / 2 國` },
      { icon: '🌈', name: '團員收集', ok: membersSet.size >= 3, desc: membersSet.size >= 3 ? `${membersSet.size} 組` : `${membersSet.size} / 3 組` },
      { icon: '✨', name: '見面會收藏', ok: hasFM, desc: hasFM ? '已解鎖' : '去過見面會' },
      { icon: '📍', name: '聖地踩點', ok: pilVisited >= 1, desc: pilVisited >= 1 ? `已踩 ${pilVisited} 點` : '聖地巡遊 ≥ 1' },
      { icon: '🎁', name: '應援小天使', ok: exDone >= 1, desc: exDone >= 1 ? `完成 ${exDone} 筆` : '應援交換 ≥ 1' },
      { icon: '🍀', name: '幸運中選人', ok: ltWon >= 1, desc: ltWon >= 1 ? `中選 ${ltWon} 次` : '簽售抽選中選' },
      { icon: '🧳', name: '追星規劃師', ok: plannerCnt >= 1, desc: plannerCnt >= 1 ? `規劃 ${plannerCnt} 筆` : '清單或穿搭 ≥ 1' },
      { icon: '🃏', name: '圖鑑入門', ok: colOwned >= 1, desc: colOwned >= 1 ? `已收 ${colOwned} 項` : '圖鑑已收 ≥ 1' },
      { icon: '💎', name: '卡冊收藏家', ok: colOwned >= 10, desc: colOwned >= 10 ? `已收 ${colOwned} 項` : `${colOwned} / 10 項` }
    ];
    const unlockedCnt = badges.filter(b => b.ok).length;
    return { badges, unlockedCnt, totalShows, pilVisited, exDone, rank: getFanRank(unlockedCnt) };
  }

  function renderBadges() {
    const titleEl = document.getElementById('h-badgeTitle');
    const gridEl = document.getElementById('h-badgeGrid');
    const chevEl = document.getElementById('h-badgeChevron');
    const rankEl = document.getElementById('h-rankPill');
    const barEl = document.getElementById('h-rankBar');
    if (!titleEl || !gridEl) return;

    const { badges, unlockedCnt, rank } = computeAchievements();
    titleEl.textContent = `🏆 成就徽章（${unlockedCnt} / ${badges.length}）`;
    if (rankEl) rankEl.textContent = rank;
    if (barEl) barEl.style.width = `${Math.round((unlockedCnt / badges.length) * 100)}%`;
    if (chevEl) chevEl.textContent = badgesExpanded ? '收合 ▴' : '展開 ▾';
    gridEl.classList.toggle('is-collapsed', !badgesExpanded);
    gridEl.innerHTML = badges.map(b => `
      <div class="h-badge-item${b.ok ? ' unlocked' : ''}">
        <span class="h-badge-icon">${b.icon}</span>
        <div class="h-badge-info">
          <div class="h-badge-name">${esc(b.name)}</div>
          <div class="h-badge-desc">${esc(b.desc)}</div>
        </div>
      </div>
    `).join('');
  }
  const hBadgeToggle = document.getElementById('h-badgeToggle');
  if (hBadgeToggle) {
    hBadgeToggle.addEventListener('click', () => {
      badgesExpanded = !badgesExpanded;
      renderBadges();
    });
  }

  // 全螢幕手機應援燈板
  const bannerOverlay = document.getElementById('h-bannerOverlay');
  const bannerText = document.getElementById('h-bannerText');
  const bannerInput = document.getElementById('h-bannerInput');
  const bannerControls = document.getElementById('h-bannerControls');
  const bannerThemes = [
    { cls: 'theme-aqua', label: '主題：湖水綠' },
    { cls: 'theme-pulse', label: '主題：呼吸閃爍' },
    { cls: 'theme-dark', label: '主題：高對比' }
  ];
  let bannerThemeIdx = 0;
  let bannerBig = true;
  document.getElementById('h-bannerBtn')?.addEventListener('click', () => {
    bannerOverlay?.classList.remove('hidden');
    bannerControls?.classList.remove('is-hidden');
  });
  document.getElementById('h-bannerCloseBtn')?.addEventListener('click', () => {
    bannerOverlay?.classList.add('hidden');
  });
  document.getElementById('h-bannerStage')?.addEventListener('click', () => {
    bannerControls?.classList.toggle('is-hidden');
  });
  bannerInput?.addEventListener('input', () => {
    bannerText.textContent = bannerInput.value || 'SHINee 💎';
  });
  document.querySelectorAll('[data-banner-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      bannerInput.value = btn.dataset.bannerPreset;
      bannerText.textContent = btn.dataset.bannerPreset;
    });
  });
  document.getElementById('h-bannerScrollBtn')?.addEventListener('click', (e) => {
    const on = bannerText.classList.toggle('scrolling');
    e.currentTarget.classList.toggle('active', on);
    e.currentTarget.textContent = on ? '滾動' : '靜止';
  });
  document.getElementById('h-bannerSizeBtn')?.addEventListener('click', (e) => {
    bannerBig = !bannerBig;
    bannerText.classList.toggle('size-md', !bannerBig);
    e.currentTarget.textContent = bannerBig ? '字體：特大' : '字體：大';
  });
  document.getElementById('h-bannerThemeBtn')?.addEventListener('click', (e) => {
    bannerOverlay.classList.remove(bannerThemes[bannerThemeIdx].cls);
    bannerThemeIdx = (bannerThemeIdx + 1) % bannerThemes.length;
    bannerOverlay.classList.add(bannerThemes[bannerThemeIdx].cls);
    e.currentTarget.textContent = bannerThemes[bannerThemeIdx].label;
  });

  document.getElementById('h-bannerRotateBtn')?.addEventListener('click', (e) => {
    const on = bannerOverlay.classList.toggle('is-rotated');
    e.currentTarget.classList.toggle('active', on);
    e.currentTarget.textContent = on ? '↻ 直向' : '↻ 橫向滿版';
  });

  // 年度追星回顧卡 Wrapped（整合觀演護照 + 歌單 + 年度花費 + 圖鑑 + PNG 下載）
  const wrappedModal = document.getElementById('h-wrappedModal');
  let wrapYear = String(new Date().getFullYear());
  let lastWrapData = null;

  function computeWrappedData() {
    const { badges, unlockedCnt, pilVisited, exDone, rank } = computeAchievements();
    const seenKeys = new Set();
    const memCount = {};
    const regionCount = { '台灣': 0, '韓國': 0, '日本': 0 };
    const venueCount = {};
    let showsInYear = 0;

    function addShow(dateStr, titleStr, memberStr, regionStr, venueStr) {
      const ds = String(dateStr || '').slice(0, 10);
      if (wrapYear !== 'ALL' && !ds.startsWith(wrapYear)) return;
      const normTitle = String(titleStr || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
      const key = ds + '|' + normTitle.slice(0, 24);
      if (seenKeys.has(key)) return;
      seenKeys.add(key);
      showsInYear++;
      const mem = memberStr || 'SHINee';
      memCount[mem] = (memCount[mem] || 0) + 1;
      if (regionStr && regionCount[regionStr] !== undefined) regionCount[regionStr]++;
      if (venueStr && String(venueStr).trim()) {
        const v = String(venueStr).trim();
        venueCount[v] = (venueCount[v] || 0) + 1;
      }
    }

    // 1) 觀演護照
    let passportShows = [];
    try { passportShows = JSON.parse(localStorage.getItem(PASSPORT_KEY) || '[]') || []; } catch (e) {}
    for (const s of (Array.isArray(passportShows) ? passportShows : [])) {
      if (s.status === 'upcoming') continue;
      addShow(s.date, s.title, s.member, s.region, s.venue);
    }

    // 2) 歌單「我去過」
    let setlists = [];
    try { setlists = JSON.parse(localStorage.getItem(SETLIST_KEY) || '[]') || []; } catch (e) {}
    for (const it of (Array.isArray(setlists) ? setlists : [])) {
      const stopLines = String(it.stops || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
      const valid = new Set(stopLines);
      const picked = stopLines.length
        ? (Array.isArray(it.attendedStops) ? it.attendedStops.filter(s => valid.has(s)) : [])
        : (it.attended ? [String(it.date || '')] : []);
      for (const stop of picked) {
        const parts = String(stop).split(/[｜|]/);
        const ds = (parts[0] || it.date || '').trim();
        const vn = (parts[1] || it.venue || '').trim();
        let rg = '';
        if (/台北|臺北|高雄|林口|桃園|台中|TICC|台大|小巨蛋/.test(vn)) rg = '台灣';
        else if (/東京|大阪|橫濱|横浜|埼玉|名古屋|福岡|日本|Tokyo|Osaka/.test(vn)) rg = '日本';
        else if (/首爾|서울|釜山|仁川|KSPO|KBS|高尺|Korea|Seoul/.test(vn)) rg = '韓國';
        addShow(ds, it.title, it.member, rg, vn);
      }
    }

    // 3) 記帳（依所選年份過濾）
    let spend = 0;
    try {
      const user = localStorage.getItem(USER_KEY) || '';
      if (user) {
        const recs = JSON.parse(localStorage.getItem(`${RECORDS_KEY}_${user}`) || '[]') || [];
        spend = recs.reduce((sum, r) => {
          const rDate = String(r.date || '');
          if (wrapYear !== 'ALL' && rDate && !rDate.startsWith(wrapYear)) return sum;
          return sum + (Number(r.price) || 0) + (Number(r.extra) || 0);
        }, 0);
      }
    } catch (e) {}

    // 4) 圖鑑已收數
    let colOwned = 0;
    try {
      const st = JSON.parse(localStorage.getItem('shinee_collection_status_v1') || '{}') || {};
      colOwned = Object.values(st).filter(v => v === 'owned' || v === 'collected' || v === true).length;
    } catch (e) {}

    const memRanking = Object.entries(memCount).sort((a, b) => b[1] - a[1]);
    const topMem = memRanking[0] || null;
    const topVenue = Object.entries(venueCount).sort((a, b) => b[1] - a[1])[0] || null;

    return {
      title: wrapYear === 'ALL' ? '歷年追星總回顧' : `${wrapYear} 追星回顧`,
      rank, showsInYear, memRanking, topMem, topVenue, regionCount,
      badgesCount: `${unlockedCnt} / ${badges.length}`,
      pilVisited, exDone, spend, colOwned
    };
  }

  function renderWrapped() {
    const d = computeWrappedData();
    lastWrapData = d;
    document.getElementById('h-wrapTitle').textContent = d.title;
    document.getElementById('h-wrapRank').textContent = d.rank;
    document.getElementById('h-wrapShows').textContent = String(d.showsInYear);
    document.getElementById('h-wrapTopMem').textContent = d.topMem ? `${d.topMem[0]} (${d.topMem[1]})` : '待解鎖';
    const tvEl = document.getElementById('h-wrapTopVenue');
    if (tvEl) tvEl.textContent = d.topVenue ? d.topVenue[0].slice(0, 10) : '-';
    const colEl = document.getElementById('h-wrapCollection');
    if (colEl) colEl.textContent = `${d.colOwned} 張`;
    document.getElementById('h-wrapBadges').textContent = d.badgesCount;
    document.getElementById('h-wrapPil').textContent = String(d.pilVisited);
    document.getElementById('h-wrapEx').textContent = String(d.exDone);
    const spendLabel = wrapYear === 'ALL' ? '累積追星花費' : `${wrapYear} 追星花費`;
    document.getElementById('h-wrapSpend').textContent = `💰 ${spendLabel}：NT$ ${d.spend.toLocaleString()}`;

    const regEl = document.getElementById('h-wrapRegions');
    if (regEl) {
      const regPills = [
        ['🇹🇼 台灣', d.regionCount['台灣']],
        ['🇰🇷 韓國', d.regionCount['韓國']],
        ['🇯🇵 日本', d.regionCount['日本']]
      ].filter(([, c]) => c > 0);
      regEl.innerHTML = regPills.length
        ? regPills.map(([lbl, c]) => `<span class="h-wrap-pill">${lbl} ${c}</span>`).join('')
        : '<span class="h-wrap-pill">尚無地區場次紀錄</span>';
    }

    const memEl = document.getElementById('h-wrapMembers');
    if (memEl) {
      memEl.innerHTML = d.memRanking.slice(0, 3)
        .map(([m, c], i) => `<span class="h-wrap-pill">${['🥇','🥈','🥉'][i]} ${m} ${c} 場</span>`).join('');
    }

    document.querySelectorAll('[data-wrap-year]').forEach(b => b.classList.toggle('active', b.dataset.wrapYear === wrapYear));
  }

  function downloadWrappedPng() {
    const d = lastWrapData || computeWrappedData();
    const W = 1080, H = 1920;
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#042f2e');
    grad.addColorStop(0.45, '#0f766e');
    grad.addColorStop(1, '#5eead4');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(W * 0.5, 580, 60, W * 0.5, 580, 560);
    glow.addColorStop(0, 'rgba(255,255,255,0.20)');
    glow.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(236,253,245,0.88)';
    ctx.font = '700 34px "PingFang TC","Noto Sans TC",sans-serif';
    ctx.fillText('💎 5HINee WORLD WRAPPED', W / 2, 190);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 76px "PingFang TC","Noto Sans TC",sans-serif';
    ctx.fillText(d.title, W / 2, 290);

    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.beginPath(); ctx.roundRect(W / 2 - 190, 330, 380, 66, 33); ctx.fill();
    ctx.fillStyle = '#f0fdfa';
    ctx.font = '800 34px "PingFang TC","Noto Sans TC",sans-serif';
    ctx.fillText(d.rank, W / 2, 375);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 220px "Inter","PingFang TC",sans-serif';
    ctx.fillText(String(d.showsInYear), W / 2, 620);
    ctx.fillStyle = 'rgba(236,253,245,0.92)';
    ctx.font = '700 40px "PingFang TC","Noto Sans TC",sans-serif';
    ctx.fillText('場現場見面紀錄', W / 2, 685);

    const regText = [
      d.regionCount['台灣'] ? `台灣 ${d.regionCount['台灣']}` : '',
      d.regionCount['韓國'] ? `韓國 ${d.regionCount['韓國']}` : '',
      d.regionCount['日本'] ? `日本 ${d.regionCount['日本']}` : ''
    ].filter(Boolean).join('  ·  ') || '準備迎接下一場見面 ✨';
    ctx.fillStyle = '#ccfbf1';
    ctx.font = '700 34px "PingFang TC","Noto Sans TC",sans-serif';
    ctx.fillText(regText, W / 2, 760);

    if (d.memRanking.length) {
      const mText = d.memRanking.slice(0, 3).map(([m, c], i) => `${['🥇','🥈','🥉'][i]} ${m} ${c}`).join('   ');
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 36px "PingFang TC","Noto Sans TC",sans-serif';
      ctx.fillText(mText, W / 2, 835);
    }

    const cards = [
      ['最常見面', d.topMem ? `${d.topMem[0]} (${d.topMem[1]})` : '待解鎖'],
      ['最常去場館', d.topVenue ? d.topVenue[0].slice(0, 10) : '-'],
      ['圖鑑已收', `${d.colOwned} 張`],
      ['解鎖徽章', d.badgesCount],
      ['聖地踩點', String(d.pilVisited)],
      ['應援完成', String(d.exDone)]
    ];
    const cw = 420, ch = 175, gapX = 40, gapY = 34;
    const startX = (W - (cw * 2 + gapX)) / 2;
    const startY = 920;
    cards.forEach(([lbl, val], idx) => {
      const col = idx % 2, row = Math.floor(idx / 2);
      const x = startX + col * (cw + gapX);
      const y = startY + row * (ch + gapY);
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      ctx.beginPath(); ctx.roundRect(x, y, cw, ch, 28); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 44px "PingFang TC","Noto Sans TC",sans-serif';
      ctx.fillText(val, x + cw / 2, y + 86);
      ctx.fillStyle = '#ccfbf1';
      ctx.font = '600 28px "PingFang TC","Noto Sans TC",sans-serif';
      ctx.fillText(lbl, x + cw / 2, y + 136);
    });

    const spendLbl = wrapYear === 'ALL' ? '累積追星花費' : `${wrapYear} 追星花費`;
    ctx.fillStyle = 'rgba(4,47,46,0.45)';
    ctx.beginPath(); ctx.roundRect(100, 1560, W - 200, 110, 28); ctx.fill();
    ctx.fillStyle = '#f0fdfa';
    ctx.font = '800 40px "PingFang TC","Noto Sans TC",sans-serif';
    ctx.fillText(`💰 ${spendLbl}：NT$ ${d.spend.toLocaleString()}`, W / 2, 1630);

    ctx.fillStyle = 'rgba(240,253,250,0.85)';
    ctx.font = '600 28px "PingFang TC","Noto Sans TC",sans-serif';
    ctx.fillText('5HINee World Hub · Always Shining Together 💎', W / 2, 1790);

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `5HINee_Wrapped_${wrapYear}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  document.getElementById('h-wrapDownloadBtn')?.addEventListener('click', downloadWrappedPng);

  document.getElementById('h-wrappedBtn')?.addEventListener('click', () => {
    renderWrapped();
    wrappedModal?.classList.remove('hidden');
  });
  document.getElementById('h-wrappedCloseBtn')?.addEventListener('click', () => {
    wrappedModal?.classList.add('hidden');
  });
  wrappedModal?.addEventListener('click', (e) => {
    if (e.target === wrappedModal) wrappedModal.classList.add('hidden');
  });
  document.getElementById('h-wrapYearBtns')?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-wrap-year]');
    if (!b) return;
    wrapYear = b.dataset.wrapYear;
    renderWrapped();
  });

  // 4. 近期待辦提醒 (讀取本地 + Firebase)
  let calEvents = [];
  function renderTodos(todayDate) {
    const todoEl = document.getElementById('h-todoList');

    const pending = calEvents
      .filter(ev => getCalEffectiveStatus(ev) !== '🏁 已結束')
      .sort((a, b) => {
        const dCmp = String(a.date || '').localeCompare(String(b.date || ''));
        if (dCmp !== 0) return dCmp;
        const at = String(a.startTime || a.endTime || '');
        const bt = String(b.startTime || b.endTime || '');
        if (at && !bt) return -1;
        if (!at && bt) return 1;
        return at.localeCompare(bt);
      });

    if (!pending.length) {
      todoEl.innerHTML = '<div class="text-xs text-slate-400 text-center py-8 bg-slate-50 rounded-xl border border-dashed border-slate-200">目前沒有未完成的追星待辦 ✨<br/>可以到「日常工具 → 行事曆」新增提醒！</div>';
      return;
    }

    todoEl.innerHTML = pending.slice(0, 5).map(ev => {
      let badge = ev.date || '';
      const st = String(ev.startTime || '').trim();
      const et = String(ev.endTime || '').trim();
      const ed = String(ev.endDate || '').trim();
      const isMulti = ed && ev.date && ed > ev.date;
      if (isMulti) {
        badge = `${ev.date}${st ? ' ' + st : ''} → ${ed}${et ? ' ' + et : ''}`;
      } else {
        if (ev.date) {
          const diff = Math.round((new Date(ev.date + 'T00:00:00') - todayDate) / 86400000);
          if (diff === 0) badge = '今天！';
          else if (diff > 0) badge = `${ev.date}（${diff} 天後）`;
          else badge = `${ev.date}（已過期）`;
        }
        const timeStr = (st && et) ? `${st}–${et}` : (st || (et ? `至 ${et}` : ''));
        if (timeStr) badge = badge ? `${badge} ${timeStr}` : timeStr;
      }
      const tags = Array.isArray(ev.tags) ? ev.tags.filter(Boolean) : [];
      const tagHtml = tags.map(t =>
        `<span class="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-bold text-white leading-tight" style="background:${getTagColor(t)}">${esc(t)}</span>`
      ).join('');
      return `
        <div class="flex items-center justify-between gap-2.5 px-3.5 py-3 rounded-xl bg-teal-50/60 border border-teal-100">
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-1.5 text-xs font-bold text-teal-800 mb-1">
              <span>${esc(ev.type || '📌')}</span>
              ${tagHtml}
            </div>
            <div class="text-sm font-extrabold text-slate-800 truncate">${esc(ev.title)}</div>
            <div class="text-xs text-teal-700 mt-0.5">${esc(badge)}</div>
          </div>
          <span class="shrink-0 text-xs font-bold px-2.5 py-1 rounded-lg bg-white border border-teal-200 text-teal-800">${esc(getCalEffectiveStatus(ev))}</span>
        </div>
      `;
    }).join('');
  }

  async function loadCalendar(todayDate) {
    try {
      const raw = localStorage.getItem(CAL_KEY);
      if (raw) calEvents = JSON.parse(raw) || [];
    } catch (e) {}
    renderTodos(todayDate);
    renderNextShow(todayDate);

    try {
      const res = await fetch(`${FIREBASE_BASE_URL}/wallet/calendar.json`);
      const data = await res.json();
      if (Array.isArray(data) && data.length) {
        calEvents = data;
        try { localStorage.setItem(CAL_KEY, JSON.stringify(calEvents)); } catch (e) {}
        renderTodos(todayDate);
        renderNextShow(todayDate);
      }
    } catch (e) {}
  }

  // 點擊捷徑切換主頁分頁
  document.querySelectorAll('[data-go-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.goTab;
      const sub = btn.dataset.goSub || '';
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'hub-navigate', tab, sub }, '*');
      } else {
        window.location.href = sub ? `${tab}.html#${sub}` : `${tab}.html`;
      }
    });
  });


  async function syncPersonalSummary() {
    let user = '';
    try { user = (localStorage.getItem(USER_KEY) || '').trim(); } catch (e) {}
    if (!user) return;
    const safe = encodeURIComponent(user.replace(/[^a-zA-Z0-9_\u4e00-\u9fa5-]/g, '_'));
    try {
      const [wRes, hRes] = await Promise.all([
        fetch(`${FIREBASE_BASE_URL}/wallet/users/${safe}.json`),
        fetch(`${FIREBASE_BASE_URL}/hub/users/${safe}.json`)
      ]);
      const wData = await wRes.json();
      if (Array.isArray(wData)) {
        try { localStorage.setItem(`${RECORDS_KEY}_${user}`, JSON.stringify(wData)); } catch (e) {}
      }
      const hData = await hRes.json();
      if (hData && typeof hData === 'object') {
        if (Array.isArray(hData.passport)) { try { localStorage.setItem(PASSPORT_KEY, JSON.stringify(hData.passport)); } catch (e) {} }
        if (hData.ticketing && Array.isArray(hData.ticketing.events)) { try { localStorage.setItem(TICKETING_KEY, JSON.stringify(hData.ticketing.events)); } catch (e) {} }
        if (Array.isArray(hData.dresscode)) { try { localStorage.setItem(DRESSCODE_KEY, JSON.stringify(hData.dresscode)); } catch (e) {} }
        if (Array.isArray(hData.pilgrimage)) { try { localStorage.setItem(PIL_KEY, JSON.stringify(hData.pilgrimage)); } catch (e) {} }
        if (hData.checklist && Array.isArray(hData.checklist.trips)) { try { localStorage.setItem(CHECK_TRIPS_KEY, JSON.stringify(hData.checklist.trips)); } catch (e) {} }
        if (hData.shipping && typeof hData.shipping === 'object') { try { localStorage.setItem(SHIPPING_KEY, JSON.stringify(hData.shipping)); } catch (e) {} }
        if (Array.isArray(hData.setlist)) { try { localStorage.setItem(SETLIST_KEY, JSON.stringify(hData.setlist)); } catch (e) {} }
      }
      renderSummaryCards();
      renderNextShow(today);
      renderBadges();
    } catch (e) {}
  }

  const today = getTodayInfo();
  drawFortune();
  renderCountdowns(today);
  renderSummaryCards();
  renderNextShow(today);
  renderBadges();
  loadCalendar(today);
  syncPersonalSummary();

  // 紀念日／生日專屬彩蛋橫幅
  function renderSpecialBanner(todayDate) {
    const el = document.getElementById('h-specialBanner');
    if (!el) return;
    const m = todayDate.getMonth() + 1;
    const d = todayDate.getDate();
    const hit = ANNIVERSARIES.find(a => a.month === m && a.day === d);
    if (!hit) { el.classList.add('hidden'); return; }
    const isMem = hit.title.includes('忌日');
    el.classList.toggle('is-memorial', isMem);
    el.innerHTML = isMem
      ? `<div class="text-sm font-extrabold">🤍 ${esc(hit.title)}</div><div class="text-xs font-semibold mt-0.5 opacity-90">永遠想念最閃耀的天使，謝謝你留下這麼溫柔的歌聲。</div>`
      : `<div class="text-sm font-extrabold">${hit.emoji} 今天是 ${esc(hit.title)}！</div><div class="text-xs font-semibold mt-0.5 opacity-90">祝我們最珍貴的 SHINee 永遠閃閃發亮 💎✨</div>`;
    el.classList.remove('hidden');
  }
  renderSpecialBanner(today);


  // 📸 倒數桌布卡片產生器
  const cdPosterBtn = document.getElementById('h-cdPosterBtn');
  const cdPosterModal = document.getElementById('h-cdPosterModal');
  const cdPosterCloseBtn = document.getElementById('h-cdPosterCloseBtn');
  const cdCanvas = document.getElementById('h-cdCanvas');
  const cdPreviewImg = document.getElementById('h-cdPreviewImg');
  const cdDownloadBtn = document.getElementById('h-cdDownloadBtn');
  const cdBgInput = document.getElementById('h-cdBgInput');
  const cdBgClearBtn = document.getElementById('h-cdBgClearBtn');
  let cdRatio = '9x16';
  let cdTheme = 'aqua';
  let cdBgImg = null;
  const CD_THEMES = {
    aqua: ['#0f766e', '#5eead4', '#e6faf5', '#0d9488', '#115e59', '#99f6e4'],
    onew: ['#059669', '#6ee7b7', '#ecfdf5', '#047857', '#065f46', '#a7f3d0'],
    jonghyun: ['#0284c7', '#7dd3fc', '#f0f9ff', '#0369a1', '#075985', '#bae6fd'],
    key: ['#7c3aed', '#c4b5fd', '#f5f3ff', '#6d28d9', '#5b21b6', '#ddd6fe'],
    minho: ['#ea580c', '#fdba74', '#fff7ed', '#c2410c', '#9a3412', '#fed7aa'],
    taemin: ['#ca8a04', '#fde047', '#fefce8', '#a16207', '#854d0e', '#fef08a']
  };

  function drawCountdownPoster() {
    if (!cdCanvas || !cdPreviewImg) return;
    const title = (document.getElementById('h-nextTitle')?.textContent || 'SHINee WORLD').trim();
    const meta = (document.getElementById('h-nextMeta')?.textContent || '').trim();
    const daysRaw = (document.getElementById('h-nextDays')?.textContent || '--').trim();
    const W = 1080;
    const H = cdRatio === '9x16' ? 1920 : 1350;
    cdCanvas.width = W;
    cdCanvas.height = H;
    const ctx = cdCanvas.getContext('2d');

    const th = CD_THEMES[cdTheme] || CD_THEMES.aqua;
    if (cdBgImg) {
      // Draw custom photo with object-cover math
      const iw = cdBgImg.width, ih = cdBgImg.height;
      const scale = Math.max(W / iw, H / ih);
      const dw = iw * scale, dh = ih * scale;
      ctx.drawImage(cdBgImg, (W - dw) / 2, (H - dh) / 2, dw, dh);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
      ctx.fillRect(0, 0, W, H);
    } else {
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, th[0]);
      grad.addColorStop(0.45, th[1]);
      grad.addColorStop(1, th[2]);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    }

    // Soft decorative circles
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.beginPath(); ctx.arc(W * 0.15, H * 0.18, 220, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(W * 0.88, H * 0.82, 260, 0, Math.PI * 2); ctx.fill();

    // Inner glass card
    const cardW = W - 150;
    const cardH = cdRatio === '9x16' ? 920 : 820;
    const cardX = 75;
    const cardY = (H - cardH) / 2;
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    const r = 48;
    ctx.beginPath();
    ctx.moveTo(cardX + r, cardY);
    ctx.lineTo(cardX + cardW - r, cardY);
    ctx.quadraticCurveTo(cardX + cardW, cardY, cardX + cardW, cardY + r);
    ctx.lineTo(cardX + cardW, cardY + cardH - r);
    ctx.quadraticCurveTo(cardX + cardW, cardY + cardH, cardX + cardW - r, cardY + cardH);
    ctx.lineTo(cardX + r, cardY + cardH);
    ctx.quadraticCurveTo(cardX, cardY + cardH, cardX, cardY + cardH - r);
    ctx.lineTo(cardX, cardY + r);
    ctx.quadraticCurveTo(cardX, cardY, cardX + r, cardY);
    ctx.closePath();
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.fillStyle = th[3];
    ctx.font = 'bold 34px "PingFang TC", "Noto Sans TC", sans-serif';
    ctx.fillText('💎 5HINee WORLD', W / 2, cardY + 110);

    // Big D-day number
    const numLabel = daysRaw === '0' || daysRaw === '今天' ? 'D-DAY' : `D-${daysRaw}`;
    ctx.fillStyle = th[3];
    ctx.font = '900 180px "PingFang TC", "Noto Sans TC", sans-serif';
    ctx.fillText(numLabel, W / 2, cardY + (cdRatio === '9x16' ? 370 : 340));

    ctx.fillStyle = th[4];
    ctx.font = 'bold 38px "PingFang TC", "Noto Sans TC", sans-serif';
    ctx.fillText(daysRaw === '0' ? '就是今天見面 ✨' : `倒數 ${daysRaw} 天見面`, W / 2, cardY + (cdRatio === '9x16' ? 450 : 415));

    // Divider
    ctx.fillStyle = th[5];
    ctx.fillRect(W / 2 - 120, cardY + (cdRatio === '9x16' ? 515 : 475), 240, 5);

    // Event title (wrapped cleanly to max 2 lines)
    ctx.fillStyle = '#0f172a';
    ctx.font = '800 50px "PingFang TC", "Noto Sans TC", sans-serif';
    const maxChars = 16;
    const tLines = [];
    for (let i = 0; i < title.length && tLines.length < 2; i += maxChars) {
      tLines.push(title.slice(i, i + maxChars));
    }
    tLines.forEach((ln, i) => {
      ctx.fillText(ln, W / 2, cardY + (cdRatio === '9x16' ? 620 : 570) + i * 70);
    });

    // Meta line
    if (meta) {
      ctx.fillStyle = '#475569';
      ctx.font = '600 34px "PingFang TC", "Noto Sans TC", sans-serif';
      ctx.fillText(meta, W / 2, cardY + (cdRatio === '9x16' ? 790 : 730));
    }

    cdPreviewImg.src = cdCanvas.toDataURL('image/png');
  }

  if (cdPosterBtn && cdPosterModal) {
    cdPosterBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      drawCountdownPoster();
      cdPosterModal.classList.remove('hidden');
    });
    cdPosterCloseBtn?.addEventListener('click', () => cdPosterModal.classList.add('hidden'));
    cdPosterModal.addEventListener('click', (e) => {
      if (e.target === cdPosterModal) cdPosterModal.classList.add('hidden');
    });
    document.querySelectorAll('.h-cd-ratio-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        cdRatio = btn.dataset.cdRatio;
        document.querySelectorAll('.h-cd-ratio-btn').forEach(b => {
          const act = b.dataset.cdRatio === cdRatio;
          b.classList.toggle('bg-teal-600', act);
          b.classList.toggle('text-white', act);
          b.classList.toggle('text-teal-800', !act);
        });
        drawCountdownPoster();
      });
    });
    document.querySelectorAll('.h-cd-theme-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        cdTheme = btn.dataset.cdTheme;
        document.querySelectorAll('.h-cd-theme-btn').forEach(b => {
          const act = b.dataset.cdTheme === cdTheme;
          b.classList.toggle('border-teal-700', act);
          b.classList.toggle('ring-2', act);
          b.classList.toggle('ring-teal-300', act);
          b.classList.toggle('border-white', !act);
        });
        drawCountdownPoster();
      });
    });
    cdBgInput?.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          cdBgImg = img;
          cdBgClearBtn?.classList.remove('hidden');
          drawCountdownPoster();
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
      cdBgInput.value = '';
    });
    cdBgClearBtn?.addEventListener('click', () => {
      cdBgImg = null;
      cdBgClearBtn.classList.add('hidden');
      drawCountdownPoster();
    });
    cdDownloadBtn?.addEventListener('click', () => {
      const a = document.createElement('a');
      a.href = cdCanvas.toDataURL('image/png');
      a.download = `5HINee_countdown_${cdRatio}.png`;
      a.click();
    });
  }

})();
