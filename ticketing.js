(function () {
  const EVENTS_KEY = 'shinee_ticketing_events_v1';
  const OLD_PLATFORMS_KEYS = ['shinee_ticketing_platforms_v2', 'shinee_ticketing_platforms_v1'];
  const PLATFORMS_KEY = 'shinee_ticketing_platforms_v3';
  const VAULT_KEY = 'shinee_ticketing_vault_v1';

  const MEMBERS = [
    { key: 'SHINee', emoji: '💎' },
    { key: '溫流', emoji: '🐰' },
    { key: '鐘鉉', emoji: '🐶' },
    { key: 'KEY', emoji: '🐹' },
    { key: '珉豪', emoji: '🐿️' },
    { key: '泰民', emoji: '🐥' }
  ];

  const REGION_EMOJI = { '台灣': '🇹🇼', '韓國': '🇰🇷', '日本': '🇯🇵', '其他': '🌍' };

  const DEFAULT_PLATFORMS = [
    { id: 'tw-tixcraft', name: '拓元 tixCraft', region: '台灣', url: 'https://tixcraft.com/', builtin: true },
    { id: 'tw-kktix', name: 'KKTIX', region: '台灣', url: 'https://kktix.com/', builtin: true },
    { id: 'tw-ticketplus', name: '遠大 Ticket Plus', region: '台灣', url: 'https://ticketplus.com.tw/', builtin: true },
    { id: 'tw-kham', name: '寬宏 KHAM', region: '台灣', url: 'https://kham.com.tw/', builtin: true },
    { id: 'tw-ibon', name: 'ibon 售票', region: '台灣', url: 'https://ticket.ibon.com.tw/', builtin: true },
    { id: 'kr-nol', name: 'NOL World', region: '韓國', url: 'https://world.nol.com/', builtin: true },
    { id: 'kr-melon', name: 'Melon 國際版', region: '韓國', url: 'https://tkglobal.melon.com/main/index.htm?langCd=CN', builtin: true },
    { id: 'kr-yes24', name: 'YES24 Ticket', region: '韓國', url: 'https://ticket.yes24.com/English', builtin: true },
    { id: 'kr-ticketlink', name: 'Ticketlink 國際版', region: '韓國', url: 'https://www.ticketlink.co.kr/global/en', builtin: true },
    { id: 'kr-weverse', name: 'Weverse', region: '韓國', url: 'https://weverse.io/', builtin: true }
  ];

  const DEFAULT_CHECKS = [
    { id: 'chk-login', text: '已提前登入售票帳號並確認會員狀態' },
    { id: 'chk-verify', text: '已確認會員預購驗證 / 護照實名資料' },
    { id: 'chk-clock', text: '已對準標準時間（117 / time.is）' },
    { id: 'chk-net', text: '已切換穩定網路並關閉廣告阻擋／多餘分頁' },
    { id: 'chk-pay', text: '已準備好付款方式與簡訊驗證手機' }
  ];

  const DEFAULT_VAULT = [
    { id: 'v-weverse', label: 'Weverse 會員編號', value: '' },
    { id: 'v-name-en', label: '護照英文姓名', value: '' },
    { id: 'v-phone', label: '聯絡手機', value: '' },
    { id: 'v-email', label: '常用搶票信箱', value: '' }
  ];

  let events = loadJson(EVENTS_KEY, []);
  let platforms = loadPlatforms();
  let vault = loadJson(VAULT_KEY, DEFAULT_VAULT);
  let currentView = 'cover';
  let activeEventId = '';
  let activePhaseId = '';
  let modalPhases = [];
  let statusFilter = 'all';
  let pendingConfirmAction = null;
  let countdownTimer = null;

  const el = {
    coverView: document.getElementById('coverView'),
    detailView: document.getElementById('detailView'),
    coverUpcomingCount: document.getElementById('coverUpcomingCount'),
    coverNearestBadge: document.getElementById('coverNearestBadge'),
    openVaultBtn: document.getElementById('openVaultBtn'),
    addEventBtn: document.getElementById('addEventBtn'),
    addPlatformBtn: document.getElementById('addPlatformBtn'),
    platformQuickGrid: document.getElementById('platformQuickGrid'),
    statusFilterBtns: document.querySelectorAll('[data-status-filter]'),
    eventGrid: document.getElementById('eventGrid'),
    emptyEventsState: document.getElementById('emptyEventsState'),
    emptyAddEventBtn: document.getElementById('emptyAddEventBtn'),
    backToCoverBtn: document.getElementById('backToCoverBtn'),
    editDetailEventBtn: document.getElementById('editDetailEventBtn'),
    deleteDetailEventBtn: document.getElementById('deleteDetailEventBtn'),
    detailCountdownCard: document.getElementById('detailCountdownCard'),
    detailMemberBadge: document.getElementById('detailMemberBadge'),
    detailRegionBadge: document.getElementById('detailRegionBadge'),
    detailPlatformBadge: document.getElementById('detailPlatformBadge'),
    detailEventTitle: document.getElementById('detailEventTitle'),
    detailStatusSelect: document.getElementById('detailStatusSelect'),
    detailPhaseTabs: document.getElementById('detailPhaseTabs'),
    detailCountdownLabel: document.getElementById('detailCountdownLabel'),
    detailCountdownTimer: document.getElementById('detailCountdownTimer'),
    detailSaleTimeText: document.getElementById('detailSaleTimeText'),
    detailPhaseNoteText: document.getElementById('detailPhaseNoteText'),
    detailLaunchBtn: document.getElementById('detailLaunchBtn'),
    detailCopyUrlBtn: document.getElementById('detailCopyUrlBtn'),
    detailAuthBanner: document.getElementById('detailAuthBanner'),
    detailPhasesCard: document.getElementById('detailPhasesCard'),
    detailPhaseList: document.getElementById('detailPhaseList'),
    detailPriorityList: document.getElementById('detailPriorityList'),
    detailMetaRow: document.getElementById('detailMetaRow'),
    detailManageVaultBtn: document.getElementById('detailManageVaultBtn'),
    detailVaultGrid: document.getElementById('detailVaultGrid'),
    resetChecksBtn: document.getElementById('resetChecksBtn'),
    detailCheckList: document.getElementById('detailCheckList'),
    eventModal: document.getElementById('eventModal'),
    eventModalTitle: document.getElementById('eventModalTitle'),
    closeEventModalBtn: document.getElementById('closeEventModalBtn'),
    cancelEventModalBtn: document.getElementById('cancelEventModalBtn'),
    eventForm: document.getElementById('eventForm'),
    editEventId: document.getElementById('editEventId'),
    evTitle: document.getElementById('evTitle'),
    evMember: document.getElementById('evMember'),
    evRegion: document.getElementById('evRegion'),
    evPlatform: document.getElementById('evPlatform'),
    evNeedAuth: document.getElementById('evNeedAuth'),
    evAuthDetails: document.getElementById('evAuthDetails'),
    evAuthDeadline: document.getElementById('evAuthDeadline'),
    evAuthDone: document.getElementById('evAuthDone'),
    evStatus: document.getElementById('evStatus'),
    evPhasesContainer: document.getElementById('evPhasesContainer'),
    evUrl: document.getElementById('evUrl'),
    evPriorities: document.getElementById('evPriorities'),
    evQty: document.getElementById('evQty'),
    evBudget: document.getElementById('evBudget'),
    evCompanions: document.getElementById('evCompanions'),
    vaultModal: document.getElementById('vaultModal'),
    closeVaultModalBtn: document.getElementById('closeVaultModalBtn'),
    vaultManageList: document.getElementById('vaultManageList'),
    vaultAddForm: document.getElementById('vaultAddForm'),
    vaultLabelInput: document.getElementById('vaultLabelInput'),
    vaultValueInput: document.getElementById('vaultValueInput'),
    platformModal: document.getElementById('platformModal'),
    closePlatformModalBtn: document.getElementById('closePlatformModalBtn'),
    cancelPlatformModalBtn: document.getElementById('cancelPlatformModalBtn'),
    platformForm: document.getElementById('platformForm'),
    platName: document.getElementById('platName'),
    platRegion: document.getElementById('platRegion'),
    platUrl: document.getElementById('platUrl'),
    confirmModal: document.getElementById('confirmModal'),
    confirmTitle: document.getElementById('confirmTitle'),
    confirmMessage: document.getElementById('confirmMessage'),
    confirmCancelBtn: document.getElementById('confirmCancelBtn'),
    confirmOkBtn: document.getElementById('confirmOkBtn'),
    toastContainer: document.getElementById('toastContainer')
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return structuredClone(fallback);
  }

  function loadPlatforms() {
    const saved = loadJson(PLATFORMS_KEY, null);
    if (Array.isArray(saved) && saved.length > 0) return saved;
    let customOnly = [];
    for (const k of OLD_PLATFORMS_KEYS) {
      const oldSaved = loadJson(k, null);
      if (Array.isArray(oldSaved) && oldSaved.length > 0) {
        customOnly = oldSaved.filter(p => p && !p.builtin);
        break;
      }
    }
    const merged = [...structuredClone(DEFAULT_PLATFORMS), ...customOnly];
    try { localStorage.setItem(PLATFORMS_KEY, JSON.stringify(merged)); } catch (e) {}
    return merged;
  }

  let cloudSync = null;
  function saveEvents(skipCloud = false) { try { localStorage.setItem(EVENTS_KEY, JSON.stringify(events)); } catch (e) {} if (!skipCloud && cloudSync) cloudSync.schedulePush(); }
  function savePlatforms(skipCloud = false) { try { localStorage.setItem(PLATFORMS_KEY, JSON.stringify(platforms)); } catch (e) {} if (!skipCloud && cloudSync) cloudSync.schedulePush(); }
  function saveVault(skipCloud = false) { try { localStorage.setItem(VAULT_KEY, JSON.stringify(vault)); } catch (e) {} if (!skipCloud && cloudSync) cloudSync.schedulePush(); }

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function normalizeUrl(u) {
    const t = (u || '').trim();
    if (!t) return '';
    return /^https?:\/\//i.test(t) ? t : 'https://' + t;
  }

  function getMemberEmoji(k) {
    const f = MEMBERS.find(m => m.key === k);
    return f ? f.emoji : '💎';
  }

  function getPlatformById(id) {
    return platforms.find(p => p.id === id) || null;
  }

  function syncModalAuthUi() {
    el.evAuthDetails.classList.toggle('hidden', el.evNeedAuth.value !== 'required');
  }

  // 向下相容：舊資料沒有 phases 時自動轉成單一波次
  function getEventPhases(ev) {
    if (!ev) return [];
    if (Array.isArray(ev.phases) && ev.phases.length > 0) return ev.phases;
    if (ev.saleTime) {
      return [{ id: 'ph-legacy', name: '一般公售', saleTime: ev.saleTime, endTime: ev.endTime || '', note: '' }];
    }
    return [];
  }

  function getNextPhase(ev) {
    const phases = getEventPhases(ev);
    if (!phases.length) return null;
    const now = Date.now();
    const ongoing = phases
      .filter(p => {
        if (!p.saleTime || !p.endTime) return false;
        const s = new Date(p.saleTime).getTime();
        const e = new Date(p.endTime).getTime();
        return !Number.isNaN(s) && !Number.isNaN(e) && s <= now && now <= e;
      })
      .sort((a, b) => new Date(a.endTime).getTime() - new Date(b.endTime).getTime());
    if (ongoing.length > 0) return ongoing[0];
    const timedFuture = phases
      .filter(p => p.saleTime && !Number.isNaN(new Date(p.saleTime).getTime()) && new Date(p.saleTime).getTime() > now)
      .sort((a, b) => new Date(a.saleTime).getTime() - new Date(b.saleTime).getTime());
    if (timedFuture.length > 0) return timedFuture[0];
    const timedAny = phases
      .filter(p => p.saleTime && !Number.isNaN(new Date(p.saleTime).getTime()))
      .sort((a, b) => new Date(a.saleTime).getTime() - new Date(b.saleTime).getTime());
    return timedAny.length > 0 ? timedAny[timedAny.length - 1] : phases[0];
  }

  function getNextSaleTimeValue(ev) {
    const p = getNextPhase(ev);
    return p && p.saleTime ? p.saleTime : '';
  }

  function showToast(msg, type = 'success') {
    const toast = document.createElement('div');
    const bg = type === 'error' ? 'bg-rose-600 text-white' : type === 'info' ? 'bg-slate-800 text-white' : 'bg-teal-700 text-white';
    toast.className = `animate-toast px-4 py-2 rounded-xl text-xs sm:text-sm font-bold shadow-lg ${bg}`;
    toast.textContent = msg;
    el.toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 2200);
  }

  function copyText(text, label) {
    if (!text) { showToast('內容還是空的喔', 'info'); return; }
    const msg = label ? `已複製：${label}` : '已複製到剪貼簿';
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => showToast(msg, 'success')).catch(() => fallbackCopy(text, msg));
    } else {
      fallbackCopy(text, msg);
    }
  }

  function fallbackCopy(text, msg) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.left = '-9999px';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); showToast(msg, 'success'); } catch (e) { showToast('複製失敗', 'error'); }
    document.body.removeChild(ta);
  }

  function formatCountdown(targetIso) {
    if (!targetIso) return { text: '未設定時間', short: '未設時間', passed: false };
    const target = new Date(targetIso).getTime();
    if (Number.isNaN(target)) return { text: '時間格式錯誤', short: '格式錯誤', passed: false };
    const diff = target - Date.now();
    if (diff <= 0) return { text: '已開搶！衝啊', short: '已開搶', passed: true };
    const totalSec = Math.floor(diff / 1000);
    const d = Math.floor(totalSec / 86400);
    const h = Math.floor((totalSec % 86400) / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    const pad = n => String(n).padStart(2, '0');
    const text = d > 0 ? `${d}天 ${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(h)}:${pad(m)}:${pad(s)}`;
    const short = d > 0 ? `倒數 ${d}天 ${h}時` : `倒數 ${pad(h)}:${pad(m)}:${pad(s)}`;
    return { text, short, passed: false };
  }

  function formatPartsInTz(date, timeZone) {
    const parts = new Intl.DateTimeFormat('en-GB', {
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hour12: false, timeZone
    }).formatToParts(date);
    const map = {};
    parts.forEach(p => { map[p.type] = p.value; });
    if (map.hour === '24') map.hour = '00';
    return { date: `${map.year}/${map.month}/${map.day}`, md: `${map.month}/${map.day}`, time: `${map.hour}:${map.minute}` };
  }

  function formatRangeInTz(startDate, endDate, timeZone, fullDate = true) {
    const s = formatPartsInTz(startDate, timeZone);
    const startStr = fullDate ? `${s.date} ${s.time}` : `${s.md} ${s.time}`;
    if (!endDate || Number.isNaN(endDate.getTime())) return startStr;
    const e = formatPartsInTz(endDate, timeZone);
    if (s.date === e.date) return `${startStr}~${e.time}`;
    const endStr = fullDate ? `${e.date} ${e.time}` : `${e.md} ${e.time}`;
    return `${startStr}~${endStr}`;
  }

  function formatCountdownRange(startIso, endIso) {
    if (!startIso) return { text: '未設定時間', short: '未設時間', passed: false, active: false };
    const start = new Date(startIso).getTime();
    if (Number.isNaN(start)) return { text: '時間格式錯誤', short: '格式錯誤', passed: false, active: false };
    const now = Date.now();
    const end = endIso ? new Date(endIso).getTime() : NaN;
    if (now < start) {
      const cd = formatCountdown(startIso);
      return { ...cd, active: false };
    }
    if (!Number.isNaN(end) && now <= end) {
      const cdEnd = formatCountdown(endIso);
      return { text: `剩 ${cdEnd.text} 截止`, short: '販售中', passed: false, active: true };
    }
    if (!Number.isNaN(end) && now > end) {
      return { text: '已截止', short: '已截止', passed: true, active: false };
    }
    return { text: '已開搶！衝啊', short: '已開搶', passed: true, active: false };
  }

  function formatDisplayRange(startIso, endIso, region) {
    if (!startIso) return '尚未設定開搶時間';
    const sd = new Date(startIso);
    if (Number.isNaN(sd.getTime())) return startIso;
    const ed = endIso ? new Date(endIso) : null;
    const tw = formatRangeInTz(sd, ed, 'Asia/Taipei', true);
    if (region === '韓國') {
      const kr = formatRangeInTz(sd, ed, 'Asia/Seoul', false);
      return `台灣 ${tw} ｜ 韓國 ${kr} (KST)`;
    }
    if (region === '日本') {
      const jp = formatRangeInTz(sd, ed, 'Asia/Tokyo', false);
      return `台灣 ${tw} ｜ 日本 ${jp} (JST)`;
    }
    return tw;
  }

  function formatDisplayTime(iso, region) {
    return formatDisplayRange(iso, '', region);
  }

  function getActiveEvent() {
    return events.find(e => e.id === activeEventId) || null;
  }

  function renderPlatformSelectOptions() {
    const groups = ['台灣', '韓國', '其他'];
    el.evPlatform.innerHTML = groups.map(g => {
      const list = platforms.filter(p => (p.region || '其他') === g);
      if (!list.length) return '';
      return `<optgroup label="${REGION_EMOJI[g] || '🌐'} ${g}">${list.map(p => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)}</option>`).join('')}</optgroup>`;
    }).join('');
  }

  function renderPlatformQuickGrid() {
    const groups = [
      { key: '台灣', label: '🇹🇼 台灣售票平台' },
      { key: '韓國', label: '🇰🇷 韓國售票平台（海外建議國際版）' },
      { key: '其他', label: '🌍 自訂／其他平台' }
    ];
    el.platformQuickGrid.innerHTML = groups.map(g => {
      const list = platforms.filter(p => (p.region || '其他') === g.key);
      if (!list.length) return '';
      const btns = list.map(p => `
        <div class="flex items-stretch gap-1">
          <a href="${escapeHtml(normalizeUrl(p.url))}" target="_blank" rel="noopener noreferrer" class="tk-platform-btn flex-1 min-w-0">
            <span class="truncate">${escapeHtml(p.name)}</span>
            <i data-lucide="external-link" class="w-3.5 h-3.5 text-teal-600 shrink-0"></i>
          </a>
          <button type="button" data-copy-plat-url="${escapeHtml(normalizeUrl(p.url))}" data-copy-plat-name="${escapeHtml(p.name)}" title="複製網址" class="px-2 rounded-xl border border-teal-200/80 bg-white hover:bg-teal-50 text-slate-500 hover:text-teal-700 shrink-0 flex items-center justify-center cursor-pointer transition-colors">
            <i data-lucide="copy" class="w-3.5 h-3.5"></i>
          </button>
          ${p.builtin ? '' : `<button type="button" data-delete-plat="${escapeHtml(p.id)}" title="移除自訂平台" class="px-1.5 rounded-xl border border-slate-200 bg-white hover:bg-rose-50 text-slate-400 hover:text-rose-500 shrink-0 flex items-center justify-center cursor-pointer transition-colors"><i data-lucide="x" class="w-3.5 h-3.5"></i></button>`}
        </div>
      `).join('');
      return `<div><div class="text-[11px] font-bold text-slate-500 mb-1.5">${g.label}</div><div class="grid grid-cols-2 sm:grid-cols-3 gap-2">${btns}</div></div>`;
    }).join('');
  }

  function renderCover() {
    const upcomingEvents = events
      .filter(e => e.status === 'upcoming' || e.status === 'ongoing')
      .sort((a, b) => (getNextSaleTimeValue(a) || '9999').localeCompare(getNextSaleTimeValue(b) || '9999'));
    el.coverUpcomingCount.textContent = upcomingEvents.length;

    const nextTimed = upcomingEvents.find(e => getNextSaleTimeValue(e));
    if (nextTimed) {
      const np = getNextPhase(nextTimed);
      const cd = formatCountdownRange(np.saleTime, np.endTime);
      el.coverNearestBadge.textContent = `最近：${np.name} · ${cd.short}`;
    } else {
      el.coverNearestBadge.textContent = upcomingEvents.length ? '點場次卡片進入面板' : '尚無倒數場次';
    }

    el.statusFilterBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.statusFilter === statusFilter);
    });

    const filtered = events.filter(e => statusFilter === 'all' || e.status === statusFilter)
      .sort((a, b) => {
        const rank = s => s === 'ongoing' ? 0 : s === 'upcoming' ? 1 : 2;
        if (rank(a.status) !== rank(b.status)) return rank(a.status) - rank(b.status);
        return (getNextSaleTimeValue(a) || '9999').localeCompare(getNextSaleTimeValue(b) || '9999');
      });

    if (!filtered.length) {
      el.eventGrid.innerHTML = '';
      el.emptyEventsState.classList.remove('hidden');
      return;
    }

    el.emptyEventsState.classList.add('hidden');
    el.eventGrid.innerHTML = filtered.map(ev => {
      const plat = getPlatformById(ev.platformId);
      const phases = getEventPhases(ev);
      const nextPhase = getNextPhase(ev);
      const cd = (ev.status === 'upcoming' || ev.status === 'ongoing') && nextPhase ? formatCountdownRange(nextPhase.saleTime, nextPhase.endTime) : null;
      let statusBadge = '';
      if (ev.status === 'won') statusBadge = `<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-700">🎉 已搶到</span>`;
      else if (ev.status === 'ended') statusBadge = `<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-200 text-slate-600">已結束</span>`;
      else if (ev.status === 'ongoing') statusBadge = `<span data-card-cd="${escapeHtml(ev.id)}" class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">🔥 正在進行${cd && !cd.passed ? ` · ${cd.short}` : ''}</span>`;
      else if (cd) statusBadge = `<span data-card-cd="${escapeHtml(ev.id)}" class="px-2 py-0.5 rounded-full text-[11px] font-bold ${cd.active ? 'bg-emerald-100 text-emerald-800' : cd.passed ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-800'}">${escapeHtml(nextPhase.name)} · ${cd.short}</span>`;
      else statusBadge = `<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600">未設時間</span>`;

      const targetTimeText = nextPhase && nextPhase.saleTime
        ? `${nextPhase.name}：${formatDisplayTime(nextPhase.saleTime, ev.region)}`
        : '尚未設定開搶時間';
      const waveCountBadge = phases.length > 1
        ? `<span class="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-teal-50 text-teal-700 border border-teal-200 shrink-0">共 ${phases.length} 波</span>`
        : '';
      const authBadge = ev.needAuth
        ? (ev.authDone
            ? `<span class="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 text-emerald-700 shrink-0">✅ 已認證</span>`
            : `<span class="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 text-amber-800 shrink-0">🔐 待認證</span>`)
        : '';

      return `
        <div data-open-event="${escapeHtml(ev.id)}" role="button" tabindex="0" class="tk-card p-4 cursor-pointer flex flex-col justify-between gap-2.5">
          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center justify-between gap-1.5">
              <div class="flex items-center gap-1.5">
                <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-teal-100 text-teal-800">${getMemberEmoji(ev.member)} ${escapeHtml(ev.member || 'SHINee')}</span>
                <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700">${REGION_EMOJI[ev.region] || '🌍'} ${escapeHtml(ev.region || '台灣')}</span>
              </div>
              ${statusBadge}
            </div>
            <h3 class="text-sm sm:text-base font-extrabold text-slate-900 break-words">${escapeHtml(ev.title)}</h3>
            <p class="text-xs text-slate-500">${escapeHtml(targetTimeText)}</p>
          </div>
          <div class="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
            <div class="flex flex-wrap items-center gap-1.5 min-w-0">
              <span class="font-bold text-teal-700 truncate">${plat ? escapeHtml(plat.name) : '自訂售票'}</span>
              ${waveCountBadge}
              ${authBadge}
            </div>
            <span class="font-bold text-teal-600 shrink-0">進入搶票 →</span>
          </div>
        </div>
      `;
    }).join('');
  }

  function downloadTicketingIcs(ev, phase) {
    const rawTime = (phase && phase.saleTime) || (ev && ev.saleTime) || '';
    if (!rawTime) { showToast('請先設定開搶時間'); return; }
    const dt = new Date(rawTime);
    if (isNaN(dt.getTime())) { showToast('時間格式無法匯出'); return; }
    const fmt = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
    const end = new Date(dt.getTime() + 60 * 60 * 1000);
    const title = `⚡ 搶票：${ev.title || ''}${phase && phase.name ? '（' + phase.name + '）' : ''}`.replace(/[\r\n]+/g, ' ');
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//5HINee World//ZH-HANT',
      'BEGIN:VEVENT',
      `UID:${ev.id || Date.now()}@5hineeworld-tk`,
      `DTSTART:${fmt(dt)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:${title}`,
      'BEGIN:VALARM',
      'TRIGGER:-PT15M',
      'ACTION:DISPLAY',
      `DESCRIPTION:${title}`,
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `ticketing-${(ev.title || 'event').replace(/[\\/:*?"<>|]/g, '_')}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    showToast('已匯出行事曆（含開搶前 15 分鐘提醒）');
  }

  function renderDetail() {
    const ev = getActiveEvent();
    if (!ev) { currentView = 'cover'; render(); return; }
    const plat = getPlatformById(ev.platformId);
    const launchUrl = normalizeUrl(ev.url || (plat ? plat.url : ''));
    const phases = getEventPhases(ev);

    if (!activePhaseId || !phases.some(p => p.id === activePhaseId)) {
      const next = getNextPhase(ev);
      activePhaseId = next ? next.id : '';
    }

    el.detailMemberBadge.textContent = `${getMemberEmoji(ev.member)} ${ev.member || 'SHINee'}`;
    el.detailRegionBadge.textContent = `${REGION_EMOJI[ev.region] || '🌍'} ${ev.region || '台灣'}`;
    el.detailPlatformBadge.textContent = plat ? plat.name : '售票平台';
    el.detailEventTitle.textContent = ev.title;
    el.detailStatusSelect.value = ev.status || 'upcoming';
    let icsBtn = document.getElementById('tk-ics-btn');
    if (!icsBtn && el.detailCountdownCard) {
      icsBtn = document.createElement('button');
      icsBtn.id = 'tk-ics-btn';
      icsBtn.type = 'button';
      icsBtn.className = 'mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-white/25 hover:bg-white/35 text-white border border-white/40 cursor-pointer transition-all';
      icsBtn.textContent = '📅 加入手機行事曆 (.ics)';
      el.detailCountdownCard.appendChild(icsBtn);
    }
    if (icsBtn) {
      icsBtn.onclick = () => {
        const curPhase = phases.find(p => p.id === activePhaseId) || phases[0] || null;
        downloadTicketingIcs(ev, curPhase);
      };
    }

    el.detailCountdownCard.classList.remove('done', 'ended');
    if (ev.status === 'won') el.detailCountdownCard.classList.add('done');
    else if (ev.status === 'ended') el.detailCountdownCard.classList.add('ended');

    if (phases.length > 0) {
      el.detailPhaseTabs.innerHTML = phases.map(p => {
        const isActive = p.id === activePhaseId;
        return `<button type="button" data-select-phase="${escapeHtml(p.id)}" class="px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${isActive ? 'bg-white text-teal-800 shadow-sm' : 'bg-white/20 text-white hover:bg-white/30'}">${escapeHtml(p.name || '未命名波次')}</button>`;
      }).join('');
      el.detailPhaseTabs.classList.remove('hidden');
    } else {
      el.detailPhaseTabs.innerHTML = '';
      el.detailPhaseTabs.classList.add('hidden');
    }

    updateDetailCountdownText(ev);

    // 會員認證狀態 Banner
    if (ev.needAuth) {
      const done = Boolean(ev.authDone);
      el.detailAuthBanner.className = `rounded-2xl border p-3.5 flex flex-wrap items-center justify-between gap-2.5 shadow-xs ${done ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`;
      el.detailAuthBanner.innerHTML = `
        <div class="min-w-0 flex-1">
          <div class="text-xs sm:text-sm font-extrabold ${done ? 'text-emerald-800' : 'text-amber-900'}">
            ${done ? '✅ 已完成會員認證／預購登記' : '🔐 此場次需要會員認證'}
          </div>
          ${ev.authDeadline ? `<div class="text-[11px] font-semibold mt-0.5 ${done ? 'text-emerald-700' : 'text-amber-800'}">認證期間：${escapeHtml(ev.authDeadline)}</div>` : ''}
        </div>
        <button type="button" id="toggleAuthDoneBtn" class="px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 cursor-pointer transition-colors ${done ? 'bg-white text-emerald-700 border border-emerald-300 hover:bg-emerald-100' : 'bg-amber-500 text-white hover:bg-amber-600'}">
          ${done ? '改回待認證' : '標記已完成'}
        </button>
      `;
      el.detailAuthBanner.classList.remove('hidden');
    } else {
      el.detailAuthBanner.classList.add('hidden');
    }

    // 售票波次時間表
    if (phases.length > 0) {
      el.detailPhasesCard.classList.remove('hidden');
      el.detailPhaseList.innerHTML = phases.map(p => {
        const isSel = p.id === activePhaseId;
        const cd = p.saleTime ? formatCountdownRange(p.saleTime, p.endTime) : null;
        return `
          <button type="button" data-select-phase="${escapeHtml(p.id)}" class="w-full text-left flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border transition-all cursor-pointer ${isSel ? 'bg-teal-50 border-teal-400' : 'bg-slate-50 border-slate-200 hover:border-teal-200'}">
            <div class="min-w-0 flex-1">
              <div class="text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                <span>${escapeHtml(p.name || '售票波次')}</span>
                ${isSel ? `<span class="text-[10px] px-1.5 py-0.5 rounded-md bg-teal-600 text-white">倒數中</span>` : ''}
              </div>
              <div class="text-[11px] text-slate-600 mt-0.5">${p.saleTime ? escapeHtml(formatDisplayRange(p.saleTime, p.endTime, ev.region)) : '未設定開搶時間'}</div>
              ${p.code ? `<div class="mt-1 flex items-center gap-1.5 flex-wrap"><span class="text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md">🔑 ${escapeHtml(p.code)}</span><span role="button" tabindex="0" data-copy-val="${escapeHtml(p.code)}" data-copy-label="${escapeHtml(p.name || '會員')}序號" class="text-[10px] font-extrabold text-teal-800 bg-white border border-teal-200 px-1.5 py-0.5 rounded-md hover:bg-teal-50">複製</span></div>` : ''}
            </div>
            <span class="text-[11px] font-bold shrink-0 ${cd && cd.passed ? 'text-rose-600' : 'text-teal-700'}">${cd ? cd.short : '—'}</span>
          </button>
        `;
      }).join('');
    } else {
      el.detailPhasesCard.classList.add('hidden');
    }

    el.detailLaunchBtn.href = launchUrl || '#';
    el.detailLaunchBtn.classList.toggle('opacity-50', !launchUrl);
    el.detailLaunchBtn.classList.toggle('pointer-events-none', !launchUrl);

    const priorities = (ev.priorities || []).filter(Boolean);
    if (priorities.length) {
      el.detailPriorityList.innerHTML = priorities.map((z, idx) =>
        `<button type="button" data-copy-val="${escapeHtml(z)}" data-copy-label="第${idx + 1}志願" class="tk-priority-chip"><span>${idx + 1}️⃣</span><span>${escapeHtml(z)}</span></button>`
      ).join('');
    } else {
      el.detailPriorityList.innerHTML = `<span class="text-xs text-slate-400">尚未設定區域志願序，點右上角「編輯」即可新增</span>`;
    }

    const meta = [];
    if (ev.qty) meta.push(`<span>🎟️ 張數：${escapeHtml(ev.qty)}</span>`);
    if (ev.budget) meta.push(`<span>💰 預算上限：${escapeHtml(ev.budget)}</span>`);
    if (ev.companions) meta.push(`<span>👯 同行／幫搶：${escapeHtml(ev.companions)}</span>`);
    el.detailMetaRow.innerHTML = meta.join('');

    renderDetailVault();
    renderDetailChecks(ev);
  }

  function updateDetailCountdownText(ev) {
    if (!ev) return;
    const phases = getEventPhases(ev);
    const curPhase = phases.find(p => p.id === activePhaseId) || getNextPhase(ev);
    const pName = curPhase && curPhase.name ? curPhase.name : '開搶';
    const pTime = curPhase && curPhase.saleTime ? curPhase.saleTime : '';
    const pEnd = curPhase && curPhase.endTime ? curPhase.endTime : '';

    if (ev.status === 'won') {
      el.detailCountdownLabel.textContent = '搶票結果';
      el.detailCountdownTimer.textContent = '🎉 恭喜搶到票！';
      el.detailSaleTimeText.textContent = pTime ? `${pName}：${formatDisplayRange(pTime, pEnd, ev.region)}` : '';
      el.detailPhaseNoteText.classList.add('hidden');
      return;
    }
    if (ev.status === 'ended') {
      el.detailCountdownLabel.textContent = '場次狀態';
      el.detailCountdownTimer.textContent = '已結束';
      el.detailSaleTimeText.textContent = pTime ? `${pName}：${formatDisplayRange(pTime, pEnd, ev.region)}` : '';
      el.detailPhaseNoteText.classList.add('hidden');
      return;
    }
    const cd = formatCountdownRange(pTime, pEnd);
    el.detailCountdownLabel.textContent = cd.active ? `「${pName}」進行中` : cd.passed ? `${pName} 狀態` : `距離「${pName}」倒數`;
    el.detailCountdownTimer.textContent = cd.text;
    el.detailSaleTimeText.textContent = pTime ? formatDisplayRange(pTime, pEnd, ev.region) : '點右上角「編輯」補上開搶時間';

    const curCode = curPhase && (curPhase.code || '').trim();
    if (curCode) {
      el.detailPhaseNoteText.innerHTML = `<span class="text-[11px] font-bold text-amber-200">🔑 序號：${escapeHtml(curCode)}</span><button type="button" data-copy-val="${escapeHtml(curCode)}" data-copy-label="會員序號" class="px-2 py-0.5 rounded-lg text-[10px] font-extrabold bg-white/95 text-teal-900 hover:bg-white cursor-pointer">複製</button>`;
      el.detailPhaseNoteText.classList.remove('hidden');
    } else {
      el.detailPhaseNoteText.classList.add('hidden');
    }
  }

  function renderDetailVault() {
    const filled = vault.filter(v => (v.value || '').trim());
    if (!filled.length) {
      el.detailVaultGrid.innerHTML = `<div class="sm:col-span-2 text-xs text-slate-500 bg-slate-50 border border-dashed border-slate-200 rounded-xl p-3 text-center">尚未填入常用資料，點右側「管理資料」把 Weverse 編號、護照英文名、手機加進來，搶票時一點就能複製！</div>`;
      return;
    }
    el.detailVaultGrid.innerHTML = filled.map(v => `
      <button type="button" data-copy-val="${escapeHtml(v.value)}" data-copy-label="${escapeHtml(v.label)}" class="tk-copy-tile">
        <div class="min-w-0 flex-1">
          <div class="text-[11px] font-bold text-teal-700">${escapeHtml(v.label)}</div>
          <div class="text-sm font-extrabold text-slate-900 truncate">${escapeHtml(v.value)}</div>
        </div>
        <span class="px-2 py-1 rounded-lg text-[11px] font-bold bg-teal-100 text-teal-800 shrink-0">複製</span>
      </button>
    `).join('');
  }

  function renderDetailChecks(ev) {
    const checkedMap = ev.checks || {};
    el.detailCheckList.innerHTML = DEFAULT_CHECKS.map(c => {
      const done = Boolean(checkedMap[c.id]);
      return `
        <label class="tk-check-row ${done ? 'checked' : ''}">
          <input type="checkbox" data-check-id="${escapeHtml(c.id)}" ${done ? 'checked' : ''} class="w-4 h-4 rounded text-teal-600 focus:ring-teal-500 border-slate-300" />
          <span class="text-xs sm:text-sm font-medium ${done ? 'line-through text-teal-700/80' : 'text-slate-700'}">${escapeHtml(c.text)}</span>
        </label>
      `;
    }).join('');
  }

  function splitIsoDateTime(iso) {
    const m = String(iso || '').trim().match(/^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2})/);
    if (m) return { d: m[1], h: m[2], min: m[3] };
    const md = String(iso || '').trim().match(/^(\d{4}-\d{2}-\d{2})/);
    if (md) return { d: md[1], h: '', min: '' };
    return { d: '', h: '', min: '' };
  }

  function tkHourOptions(sel) {
    let out = `<option value="" ${!sel ? 'selected' : ''}>--</option>`;
    for (let h = 0; h < 24; h++) {
      const v = String(h).padStart(2, '0');
      out += `<option value="${v}" ${sel === v ? 'selected' : ''}>${v}</option>`;
    }
    return out;
  }

  function tkMinOptions(sel) {
    let out = `<option value="" ${!sel ? 'selected' : ''}>--</option>`;
    for (let m = 0; m < 60; m++) {
      const v = String(m).padStart(2, '0');
      out += `<option value="${v}" ${sel === v ? 'selected' : ''}>${v}</option>`;
    }
    return out;
  }

  function renderModalPhases() {
    el.evPhasesContainer.innerHTML = modalPhases.map((p, idx) => {
      const s = splitIsoDateTime(p.saleTime);
      const e = splitIsoDateTime(p.endTime);
      return `
      <div class="bg-white border border-teal-200/80 rounded-xl p-2.5 space-y-2">
        <div class="flex items-center gap-2">
          <input type="text" data-ph-idx="${idx}" data-ph-field="name" value="${escapeHtml(p.name)}" placeholder="波次名稱（例：遠傳優先購）" class="flex-1 min-w-0 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-teal-500" />
          <button type="button" data-ph-del="${idx}" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 shrink-0 cursor-pointer" title="刪除此波次">
            <i data-lucide="x" class="w-4 h-4"></i>
          </button>
        </div>
        <div class="space-y-1.5">
          <div class="min-w-0">
            <label class="block text-[10px] font-bold text-slate-500 mb-0.5">開始日期與時間（24小時制）</label>
            <div class="flex items-center gap-1.5">
              <input type="date" data-ph-idx="${idx}" data-ph-dt="saleTime" data-ph-part="d" value="${escapeHtml(s.d)}" class="flex-1 min-w-0 px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-teal-500" />
              <div class="flex items-center gap-0.5 shrink-0">
                <select data-ph-idx="${idx}" data-ph-dt="saleTime" data-ph-part="h" aria-label="開始時" class="w-[46px] px-1 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-center tabular-nums focus:bg-white focus:outline-none focus:ring-1 focus:ring-teal-500">${tkHourOptions(s.h)}</select>
                <span class="text-xs font-bold text-slate-500">:</span>
                <select data-ph-idx="${idx}" data-ph-dt="saleTime" data-ph-part="min" aria-label="開始分" class="w-[46px] px-1 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-center tabular-nums focus:bg-white focus:outline-none focus:ring-1 focus:ring-teal-500">${tkMinOptions(s.min)}</select>
              </div>
            </div>
          </div>
          <div class="min-w-0">
            <label class="block text-[10px] font-bold text-slate-500 mb-0.5">結束日期與時間（選填，可跨日，24小時制）</label>
            <div class="flex items-center gap-1.5">
              <input type="date" data-ph-idx="${idx}" data-ph-dt="endTime" data-ph-part="d" value="${escapeHtml(e.d)}" min="${escapeHtml(s.d || '')}" class="flex-1 min-w-0 px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-teal-500" />
              <div class="flex items-center gap-0.5 shrink-0">
                <select data-ph-idx="${idx}" data-ph-dt="endTime" data-ph-part="h" aria-label="結束時" class="w-[46px] px-1 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-center tabular-nums focus:bg-white focus:outline-none focus:ring-1 focus:ring-teal-500">${tkHourOptions(e.h)}</select>
                <span class="text-xs font-bold text-slate-500">:</span>
                <select data-ph-idx="${idx}" data-ph-dt="endTime" data-ph-part="min" aria-label="結束分" class="w-[46px] px-1 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-center tabular-nums focus:bg-white focus:outline-none focus:ring-1 focus:ring-teal-500">${tkMinOptions(e.min)}</select>
              </div>
            </div>
          </div>
        </div>
        <input type="text" data-ph-idx="${idx}" data-ph-field="code" value="${escapeHtml(p.code || '')}" placeholder="🔑 會員／優先購序號（選填，搶票時可一鍵複製）" class="w-full h-[38px] px-2.5 py-1.5 bg-amber-50/50 border border-amber-200 rounded-lg text-xs font-semibold text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-amber-400" />
      </div>`;
    }).join('');
    if (window.lucide) lucide.createIcons();
  }

  function renderVaultManageList() {
    el.vaultManageList.innerHTML = vault.map((v, idx) => `
      <div class="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl p-2.5">
        <div class="flex-1 min-w-0 space-y-1">
          <input type="text" data-vault-idx="${idx}" data-vault-field="label" value="${escapeHtml(v.label)}" placeholder="欄位名稱" class="w-full px-2 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-teal-800 focus:outline-none focus:ring-1 focus:ring-teal-500" />
          <input type="text" data-vault-idx="${idx}" data-vault-field="value" value="${escapeHtml(v.value)}" placeholder="填入要一鍵複製的內容" class="w-full px-2 py-1 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-1 focus:ring-teal-500" />
        </div>
        <button type="button" data-vault-del="${idx}" class="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 shrink-0 cursor-pointer" title="刪除此欄位">
          <i data-lucide="trash-2" class="w-4 h-4"></i>
        </button>
      </div>
    `).join('');
    if (window.lucide) lucide.createIcons();
  }

  function render() {
    renderPlatformSelectOptions();
    el.coverView.classList.toggle('hidden', currentView !== 'cover');
    el.detailView.classList.toggle('hidden', currentView === 'cover');
    if (currentView === 'cover') {
      renderPlatformQuickGrid();
      renderCover();
    } else {
      renderDetail();
    }
    if (window.lucide) lucide.createIcons();
  }

  function startCountdownLoop() {
    if (countdownTimer) clearInterval(countdownTimer);
    countdownTimer = setInterval(() => {
      if (currentView === 'detail') {
        updateDetailCountdownText(getActiveEvent());
      } else {
        const upcomingEvents = events
          .filter(e => e.status === 'upcoming' || e.status === 'ongoing')
          .sort((a, b) => (getNextSaleTimeValue(a) || '9999').localeCompare(getNextSaleTimeValue(b) || '9999'));
        const nextTimed = upcomingEvents.find(e => getNextSaleTimeValue(e));
        if (nextTimed) {
          const np = getNextPhase(nextTimed);
          const cd = formatCountdown(np.saleTime);
          el.coverNearestBadge.textContent = `最近：${np.name} · ${cd.short}`;
        }
        document.querySelectorAll('[data-card-cd]').forEach(node => {
          const ev = events.find(e => e.id === node.dataset.cardCd);
          if (ev && (ev.status === 'upcoming' || ev.status === 'ongoing')) {
            const np = getNextPhase(ev);
            if (np) {
              const cd = formatCountdownRange(np.saleTime, np.endTime);
              if (ev.status === 'ongoing') {
                node.textContent = `🔥 正在進行${!cd.passed ? ` · ${cd.short}` : ''}`;
                node.className = 'px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800';
              } else {
                node.textContent = `${np.name} · ${cd.short}`;
                node.className = `px-2 py-0.5 rounded-full text-[11px] font-bold ${cd.active ? 'bg-emerald-100 text-emerald-700' : cd.passed ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-800'}`;
              }
            }
          }
        });
      }
    }, 1000);
  }

  function openAddEventModal() {
    renderPlatformSelectOptions();
    el.eventModalTitle.textContent = '新增搶票場次';
    el.editEventId.value = '';
    el.eventForm.reset();
    el.evMember.value = 'SHINee';
    el.evRegion.value = '台灣';
    el.evStatus.value = 'upcoming';
    el.evNeedAuth.value = 'none';
    el.evAuthDeadline.value = '';
    el.evAuthDone.checked = false;
    syncModalAuthUi();
    modalPhases = [
      { id: 'ph-' + Date.now() + '-1', name: '會員優先購', saleTime: '', endTime: '', code: '' },
      { id: 'ph-' + Date.now() + '-2', name: '一般公售', saleTime: '', endTime: '', code: '' }
    ];
    renderModalPhases();
    el.eventModal.classList.remove('hidden');
  }

  function openEditEventModal(ev) {
    renderPlatformSelectOptions();
    el.eventModalTitle.textContent = '編輯搶票場次';
    el.editEventId.value = ev.id;
    el.evTitle.value = ev.title || '';
    el.evMember.value = ev.member || 'SHINee';
    el.evRegion.value = ev.region || '台灣';
    el.evPlatform.value = ev.platformId || (platforms[0] ? platforms[0].id : '');
    el.evStatus.value = ev.status || 'upcoming';
    el.evNeedAuth.value = ev.needAuth ? 'required' : 'none';
    el.evAuthDeadline.value = ev.authDeadline || '';
    el.evAuthDone.checked = Boolean(ev.authDone);
    syncModalAuthUi();
    el.evUrl.value = ev.url || '';
    el.evPriorities.value = (ev.priorities || []).join(', ');
    el.evQty.value = ev.qty || '';
    el.evBudget.value = ev.budget || '';
    el.evCompanions.value = ev.companions || '';
    modalPhases = structuredClone(getEventPhases(ev));
    if (!modalPhases.length) {
      modalPhases = [{ id: 'ph-' + Date.now(), name: '一般公售', saleTime: '', endTime: '', code: '' }];
    }
    renderModalPhases();
    el.eventModal.classList.remove('hidden');
  }

  function openConfirm(title, message, onConfirm) {
    el.confirmTitle.textContent = title;
    el.confirmMessage.textContent = message;
    pendingConfirmAction = onConfirm;
    el.confirmModal.classList.remove('hidden');
  }

  el.evNeedAuth.addEventListener('change', syncModalAuthUi);

  // Modal phase editor events (24-hour date + HH:MM)
  function syncPhaseInput(e) {
    const dtInp = e.target.closest('[data-ph-dt]');
    if (dtInp) {
      const idx = Number(dtInp.dataset.phIdx);
      const field = dtInp.dataset.phDt;
      if (!modalPhases[idx]) return;
      const dEl = el.evPhasesContainer.querySelector(`[data-ph-idx="${idx}"][data-ph-dt="${field}"][data-ph-part="d"]`);
      const hEl = el.evPhasesContainer.querySelector(`[data-ph-idx="${idx}"][data-ph-dt="${field}"][data-ph-part="h"]`);
      const mEl = el.evPhasesContainer.querySelector(`[data-ph-idx="${idx}"][data-ph-dt="${field}"][data-ph-part="min"]`);
      const dVal = dEl ? dEl.value.trim() : '';
      const hVal = hEl ? hEl.value.trim() : '';
      const mVal = mEl ? mEl.value.trim() : '';
      if (dVal && hVal) {
        modalPhases[idx][field] = `${dVal}T${hVal}:${mVal || '00'}`;
      } else if (dVal) {
        modalPhases[idx][field] = `${dVal}T00:00`;
      } else {
        modalPhases[idx][field] = '';
      }
      if (field === 'saleTime') {
        const endDEl = el.evPhasesContainer.querySelector(`[data-ph-idx="${idx}"][data-ph-dt="endTime"][data-ph-part="d"]`);
        if (endDEl) endDEl.min = dVal || '';
        if (modalPhases[idx].endTime && modalPhases[idx].saleTime && modalPhases[idx].endTime < modalPhases[idx].saleTime) {
          modalPhases[idx].endTime = '';
          if (endDEl) endDEl.value = '';
          const endHEl = el.evPhasesContainer.querySelector(`[data-ph-idx="${idx}"][data-ph-dt="endTime"][data-ph-part="h"]`);
          const endMEl = el.evPhasesContainer.querySelector(`[data-ph-idx="${idx}"][data-ph-dt="endTime"][data-ph-part="min"]`);
          if (endHEl) endHEl.value = '';
          if (endMEl) endMEl.value = '';
        }
      }
      return;
    }
    const inp = e.target.closest('[data-ph-field]');
    if (!inp) return;
    const idx = Number(inp.dataset.phIdx);
    const field = inp.dataset.phField;
    if (!modalPhases[idx]) return;
    modalPhases[idx][field] = inp.value;
  }
  el.evPhasesContainer.addEventListener('input', syncPhaseInput);
  el.evPhasesContainer.addEventListener('change', syncPhaseInput);

  el.evPhasesContainer.addEventListener('click', e => {
    const del = e.target.closest('[data-ph-del]');
    if (!del) return;
    modalPhases.splice(Number(del.dataset.phDel), 1);
    renderModalPhases();
  });

  document.querySelectorAll('[data-add-phase]').forEach(btn => {
    btn.addEventListener('click', () => {
      modalPhases.push({
        id: 'ph-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5),
        name: btn.dataset.addPhase || '',
        saleTime: '',
        endTime: '',
        code: ''
      });
      renderModalPhases();
    });
  });

  // Events binding
  el.addEventBtn.addEventListener('click', openAddEventModal);
  el.emptyAddEventBtn.addEventListener('click', openAddEventModal);
  el.closeEventModalBtn.addEventListener('click', () => el.eventModal.classList.add('hidden'));
  el.cancelEventModalBtn.addEventListener('click', () => el.eventModal.classList.add('hidden'));

  el.eventForm.addEventListener('submit', e => {
    e.preventDefault();
    const title = el.evTitle.value.trim();
    if (!title) return;
    const priorities = el.evPriorities.value
      .split(/[,，\n]/)
      .map(s => s.trim())
      .filter(Boolean);

    const cleanedPhases = modalPhases
      .map(p => ({
        id: p.id || ('ph-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5)),
        name: (p.name || '').trim(),
        saleTime: p.saleTime || '',
        endTime: p.endTime || '',
        code: (p.code || '').trim()
      }))
      .filter(p => p.name || p.saleTime || p.endTime || p.code);

    const needAuth = el.evNeedAuth.value === 'required';
    const payload = {
      title,
      member: el.evMember.value,
      region: el.evRegion.value,
      platformId: el.evPlatform.value,
      status: el.evStatus.value || 'upcoming',
      needAuth,
      authDeadline: needAuth ? el.evAuthDeadline.value.trim() : '',
      authDone: needAuth ? el.evAuthDone.checked : false,
      phases: cleanedPhases,
      saleTime: cleanedPhases.find(p => p.saleTime)?.saleTime || '',
      url: normalizeUrl(el.evUrl.value),
      priorities,
      qty: el.evQty.value.trim(),
      budget: el.evBudget.value.trim(),
      companions: el.evCompanions.value.trim()
    };
    const editId = el.editEventId.value;
    if (editId) {
      const idx = events.findIndex(x => x.id === editId);
      if (idx !== -1) {
        events[idx] = { ...events[idx], ...payload };
        activePhaseId = '';
        showToast('已更新搶票場次');
      }
    } else {
      const newId = 'tk-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5);
      events.unshift({ id: newId, ...payload, checks: {} });
      activeEventId = newId;
      activePhaseId = '';
      currentView = 'detail';
      showToast('已新增搶票場次');
    }
    saveEvents();
    el.eventModal.classList.add('hidden');
    render();
  });

  el.statusFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      statusFilter = btn.dataset.statusFilter;
      renderCover();
    });
  });

  el.eventGrid.addEventListener('click', e => {
    const card = e.target.closest('[data-open-event]');
    if (!card) return;
    activeEventId = card.dataset.openEvent;
    activePhaseId = '';
    currentView = 'detail';
    render();
  });

  el.backToCoverBtn.addEventListener('click', () => {
    currentView = 'cover';
    render();
  });

  el.editDetailEventBtn.addEventListener('click', () => {
    const ev = getActiveEvent();
    if (ev) openEditEventModal(ev);
  });

  el.deleteDetailEventBtn.addEventListener('click', () => {
    const ev = getActiveEvent();
    if (!ev) return;
    openConfirm('確定要刪除這個場次嗎？', `即將刪除「${ev.title}」的搶票面板紀錄。`, () => {
      events = events.filter(x => x.id !== ev.id);
      activeEventId = '';
      activePhaseId = '';
      currentView = 'cover';
      saveEvents();
      render();
      showToast('已刪除場次', 'info');
    });
  });

  el.detailStatusSelect.addEventListener('change', () => {
    const ev = getActiveEvent();
    if (!ev) return;
    ev.status = el.detailStatusSelect.value;
    saveEvents();
    renderDetail();
  });

  el.detailCopyUrlBtn.addEventListener('click', () => {
    const ev = getActiveEvent();
    if (!ev) return;
    const plat = getPlatformById(ev.platformId);
    const url = normalizeUrl(ev.url || (plat ? plat.url : ''));
    copyText(url, '搶票網址');
  });

  el.detailView.addEventListener('click', e => {
    if (e.target.closest('#toggleAuthDoneBtn')) {
      const ev = getActiveEvent();
      if (!ev) return;
      ev.authDone = !ev.authDone;
      saveEvents();
      renderDetail();
      showToast(ev.authDone ? '已標記會員認證完成！' : '已改回待認證', ev.authDone ? 'success' : 'info');
      return;
    }
    const copyBtn = e.target.closest('[data-copy-val]');
    if (copyBtn) {
      e.stopPropagation();
      copyText(copyBtn.dataset.copyVal, copyBtn.dataset.copyLabel);
      return;
    }
    const phaseBtn = e.target.closest('[data-select-phase]');
    if (phaseBtn) {
      activePhaseId = phaseBtn.dataset.selectPhase;
      renderDetail();
      return;
    }
  });

  el.detailCheckList.addEventListener('change', e => {
    const chk = e.target.closest('input[data-check-id]');
    if (!chk) return;
    const ev = getActiveEvent();
    if (!ev) return;
    if (!ev.checks) ev.checks = {};
    ev.checks[chk.dataset.checkId] = chk.checked;
    saveEvents();
    renderDetailChecks(ev);
  });

  el.resetChecksBtn.addEventListener('click', () => {
    const ev = getActiveEvent();
    if (!ev) return;
    ev.checks = {};
    saveEvents();
    renderDetailChecks(ev);
    showToast('已重置速查清單', 'info');
  });

  // Vault Modal
  function openVaultModal() {
    renderVaultManageList();
    el.vaultModal.classList.remove('hidden');
  }
  el.openVaultBtn.addEventListener('click', openVaultModal);
  el.detailManageVaultBtn.addEventListener('click', openVaultModal);
  el.closeVaultModalBtn.addEventListener('click', () => {
    el.vaultModal.classList.add('hidden');
    if (currentView === 'detail') renderDetailVault();
  });

  el.vaultManageList.addEventListener('input', e => {
    const inp = e.target.closest('[data-vault-idx]');
    if (!inp) return;
    const idx = Number(inp.dataset.vaultIdx);
    const field = inp.dataset.vaultField;
    if (vault[idx]) {
      vault[idx][field] = inp.value;
      saveVault();
    }
  });

  el.vaultManageList.addEventListener('click', e => {
    const delBtn = e.target.closest('[data-vault-del]');
    if (!delBtn) return;
    const idx = Number(delBtn.dataset.vaultDel);
    vault.splice(idx, 1);
    saveVault();
    renderVaultManageList();
    if (currentView === 'detail') renderDetailVault();
  });

  el.vaultAddForm.addEventListener('submit', e => {
    e.preventDefault();
    const label = el.vaultLabelInput.value.trim();
    const value = el.vaultValueInput.value.trim();
    if (!label || !value) return;
    vault.push({ id: 'v-' + Date.now(), label, value });
    saveVault();
    el.vaultAddForm.reset();
    renderVaultManageList();
    if (currentView === 'detail') renderDetailVault();
    showToast('已加入複製庫');
  });

  // Platform Modal
  el.addPlatformBtn.addEventListener('click', () => {
    el.platformForm.reset();
    el.platformModal.classList.remove('hidden');
  });
  el.closePlatformModalBtn.addEventListener('click', () => el.platformModal.classList.add('hidden'));
  el.cancelPlatformModalBtn.addEventListener('click', () => el.platformModal.classList.add('hidden'));
  el.platformForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = el.platName.value.trim();
    const url = normalizeUrl(el.platUrl.value);
    if (!name || !url) return;
    platforms.push({ id: 'custom-' + Date.now(), name, region: el.platRegion.value, url, builtin: false });
    savePlatforms();
    el.platformModal.classList.add('hidden');
    render();
    showToast(`已新增平台：${name}`);
  });

  el.platformQuickGrid.addEventListener('click', e => {
    const copyBtn = e.target.closest('[data-copy-plat-url]');
    if (copyBtn) {
      copyText(copyBtn.dataset.copyPlatUrl, `${copyBtn.dataset.copyPlatName || '平台'}網址`);
      return;
    }
    const delBtn = e.target.closest('[data-delete-plat]');
    if (!delBtn) return;
    const id = delBtn.dataset.deletePlat;
    platforms = platforms.filter(p => p.id !== id);
    savePlatforms();
    render();
    showToast('已移除自訂平台', 'info');
  });

  // Confirm modal
  el.confirmCancelBtn.addEventListener('click', () => {
    el.confirmModal.classList.add('hidden');
    pendingConfirmAction = null;
  });
  el.confirmOkBtn.addEventListener('click', () => {
    if (typeof pendingConfirmAction === 'function') pendingConfirmAction();
    el.confirmModal.classList.add('hidden');
    pendingConfirmAction = null;
  });

  render();
  startCountdownLoop();
  if (window.ShineeSync) {
    cloudSync = window.ShineeSync.create({
      moduleName: 'ticketing',
      mountSelector: '#coverView',
      getData: () => ({ events, platforms, vault }),
      applyData: (cloud) => {
        if (cloud && typeof cloud === 'object') {
          if (Array.isArray(cloud.events)) { events = cloud.events; saveEvents(true); }
          if (Array.isArray(cloud.platforms) && cloud.platforms.length) { platforms = cloud.platforms; savePlatforms(true); }
          if (Array.isArray(cloud.vault)) { vault = cloud.vault; saveVault(true); }
          render();
        }
      }
    });
  }
})();
