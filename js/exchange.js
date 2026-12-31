const FIREBASE_BASE_URL = 'https://fanchant-80108-default-rtdb.firebaseio.com';
// ==================== 1. 應援交換收錄 ====================
    (function () {
      const STORAGE_KEY = 'shinee_exchange_cover_v4';
      const SYNC_CONFIG_KEY = 'shinee_exchange_sync_v1';
      const DEFAULT_DB_URL = FIREBASE_BASE_URL;

      const MEMBERS = [
        { key: 'SHINee', label: 'SHINee', emoji: '💎' },
        { key: '溫流', label: '溫流', emoji: '🐰' },
        { key: '鐘鉉', label: '鐘鉉', emoji: '🐶' },
        { key: 'KEY', label: 'KEY', emoji: '🐹' },
        { key: '珉豪', label: '珉豪', emoji: '🐿️' },
        { key: '泰民', label: '泰民', emoji: '🐥' }
      ];

      const defaultState = { eventTitle: '💎 SHINee 應援交換收錄', eventSubtitle: '', activeTabId: '', tabs: [] };

      let state = loadState();
      let currentView = 'cover';
      let selectedCoverMember = '';
      let currentFilter = 'all';
      let searchQuery = '';
      let sortMode = 'priority_first';
      let pendingConfirmAction = null;
      let syncConfig = loadSyncConfig();
      let syncEventSource = null;
      let syncPollTimer = null;
      let lastSyncedTimestamp = 0;
      let isApplyingRemote = false;

      const el = {
        coverView: document.getElementById('coverView'),
        detailView: document.getElementById('detailView'),
        backToCoverBtn: document.getElementById('backToCoverBtn'),
        eventTitleDisplay: document.getElementById('eventTitleDisplay'),
        eventSubtitleDisplay: document.getElementById('eventSubtitleDisplay'),
        coverTotalPending: document.getElementById('coverTotalPending'),
        coverTotalDone: document.getElementById('coverTotalDone'),
        coverTotalClaim: document.getElementById('coverTotalClaim'),
        memberGrid: document.getElementById('memberGrid'),
        projectSectionTitle: document.getElementById('projectSectionTitle'),
        projectGrid: document.getElementById('projectGrid'),
        emptyProjectsState: document.getElementById('emptyProjectsState'),
        addProjectBtn: document.getElementById('addProjectBtn'),
        emptyAddProjectBtn: document.getElementById('emptyAddProjectBtn'),
        detailProjectTitle: document.getElementById('detailProjectTitle'),
        detailProjectMember: document.getElementById('detailProjectMember'),
        customTabsBar: document.getElementById('customTabsBar'),
        addCustomTabBtn: document.getElementById('addCustomTabBtn'),
        activeTabBadge: document.getElementById('activeTabBadge'),
        activeTabNoteDisplay: document.getElementById('activeTabNoteDisplay'),
        editActiveTabBtn: document.getElementById('editActiveTabBtn'),
        deleteActiveTabBtn: document.getElementById('deleteActiveTabBtn'),
        statTotal: document.getElementById('statTotal'),
        statPending: document.getElementById('statPending'),
        statDone: document.getElementById('statDone'),
        statPercent: document.getElementById('statPercent'),
        progressBar: document.getElementById('progressBar'),
        searchInput: document.getElementById('searchInput'),
        clearSearchBtn: document.getElementById('clearSearchBtn'),
        sortSelect: document.getElementById('sortSelect'),
        filterTabs: document.querySelectorAll('.filter-tab'),
        copyPendingSummaryBtn: document.getElementById('copyPendingSummaryBtn'),
        exchangeList: document.getElementById('exchangeList'),
        emptyState: document.getElementById('emptyState'),
        emptyTitle: document.getElementById('emptyTitle'),
        emptyDesc: document.getElementById('emptyDesc'),
        emptyAddBtn: document.getElementById('emptyAddBtn'),
        openAddModalBtn: document.getElementById('openAddModalBtn'),
        mobileFabBtn: document.getElementById('mobileFabBtn'),
        backupMenuBtn: document.getElementById('backupMenuBtn'),
        syncMenuBtn: document.getElementById('syncMenuBtn'),
        syncStatusDot: document.getElementById('syncStatusDot'),
        syncBtnLabel: document.getElementById('syncBtnLabel'),
        syncModal: document.getElementById('syncModal'),
        closeSyncModalBtn: document.getElementById('closeSyncModalBtn'),
        syncForm: document.getElementById('syncForm'),
        syncStatusBanner: document.getElementById('syncStatusBanner'),
        syncStatusText: document.getElementById('syncStatusText'),
        syncDbUrlInput: document.getElementById('syncDbUrlInput'),
        syncRoomInput: document.getElementById('syncRoomInput'),
        genRoomBtn: document.getElementById('genRoomBtn'),
        copySyncInviteBtn: document.getElementById('copySyncInviteBtn'),
        disconnectSyncBtn: document.getElementById('disconnectSyncBtn'),
        itemModal: document.getElementById('itemModal'),
        modalTitle: document.getElementById('modalTitle'),
        itemForm: document.getElementById('itemForm'),
        editItemId: document.getElementById('editItemId'),
        itemKind: document.getElementById('itemKind'),
        kindExchangeBtn: document.getElementById('kindExchangeBtn'),
        kindClaimBtn: document.getElementById('kindClaimBtn'),
        partnerNameLabel: document.getElementById('partnerNameLabel'),
        partnerName: document.getElementById('partnerName'),
        memberTag: document.getElementById('memberTag'),
        partnerUrlLabel: document.getElementById('partnerUrlLabel'),
        partnerUrl: document.getElementById('partnerUrl'),
        providerGroup: document.getElementById('providerGroup'),
        itemProvider: document.getElementById('itemProvider'),
        providerMeBtn: document.getElementById('providerMeBtn'),
        providerUsBtn: document.getElementById('providerUsBtn'),
        itemPriority: document.getElementById('itemPriority'),
        priorityHighBtn: document.getElementById('priorityHighBtn'),
        priorityNormalBtn: document.getElementById('priorityNormalBtn'),
        priorityLowBtn: document.getElementById('priorityLowBtn'),
        myItemGroup: document.getElementById('myItemGroup'),
        myItemLabel: document.getElementById('myItemLabel'),
        myItem: document.getElementById('myItem'),
        theirItemWrap: document.getElementById('theirItemWrap'),
        theirItemLabel: document.getElementById('theirItemLabel'),
        theirItem: document.getElementById('theirItem'),
        meetTime: document.getElementById('meetTime'),
        meetLocation: document.getElementById('meetLocation'),
        itemNotes: document.getElementById('itemNotes'),
        itemExchanged: document.getElementById('itemExchanged'),
        itemExchangedLabel: document.getElementById('itemExchangedLabel'),
        closeItemModalBtn: document.getElementById('closeItemModalBtn'),
        cancelItemModalBtn: document.getElementById('cancelItemModalBtn'),
        tabModal: document.getElementById('tabModal'),
        tabModalTitle: document.getElementById('tabModalTitle'),
        tabForm: document.getElementById('tabForm'),
        editTabId: document.getElementById('editTabId'),
        tabNameInput: document.getElementById('tabNameInput'),
        tabMemberInput: document.getElementById('tabMemberInput'),
        tabSubtitleInput: document.getElementById('tabSubtitleInput'),
        tabNoteInput: document.getElementById('tabNoteInput'),
        closeTabModalBtn: document.getElementById('closeTabModalBtn'),
        cancelTabModalBtn: document.getElementById('cancelTabModalBtn'),
        backupModal: document.getElementById('backupModal'),
        closeBackupModalBtn: document.getElementById('closeBackupModalBtn'),
        exportJsonBtn: document.getElementById('exportJsonBtn'),
        importJsonInput: document.getElementById('importJsonInput'),
        clearAllDataBtn: document.getElementById('clearAllDataBtn'),
        confirmModal: document.getElementById('confirmModal'),
        confirmTitle: document.getElementById('confirmTitle'),
        confirmMessage: document.getElementById('confirmMessage'),
        confirmCancelBtn: document.getElementById('confirmCancelBtn'),
        confirmOkBtn: document.getElementById('confirmOkBtn'),
        toastContainer: document.getElementById('toastContainer')
      };

      function isClaimItem(item) {
        return Boolean(item && item.kind === 'claim');
      }
      function getProvider(item) {
        return (item && item.provider === 'us') ? 'us' : 'me';
      }
      function setItemProvider(provider) {
        const isUs = provider === 'us';
        if (el.itemProvider) el.itemProvider.value = isUs ? 'us' : 'me';
        if (el.providerMeBtn) {
          el.providerMeBtn.className = !isUs
            ? 'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all bg-white text-teal-700 shadow-sm'
            : 'px-3 py-1.5 rounded-lg text-xs font-medium transition-all text-slate-600 hover:text-slate-900';
        }
        if (el.providerUsBtn) {
          el.providerUsBtn.className = isUs
            ? 'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all bg-white text-emerald-700 shadow-sm'
            : 'px-3 py-1.5 rounded-lg text-xs font-medium transition-all text-slate-600 hover:text-slate-900';
        }
        if (el.myItemLabel) {
          el.myItemLabel.textContent = isUs ? '我們給對方的應援' : '我給對方的應援';
        }
      }

      const PRIORITY_RANK = { high: 0, normal: 1, low: 2 };
      const PRIORITY_META = {
        high: { label: '🔥 優先', short: '🔥優先', cls: 'bg-rose-100 text-rose-700 border border-rose-200 hover:bg-rose-200/70', words: '優先 緊急 重要 第一' },
        normal: { label: '一般', short: '一般', cls: 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200/70', words: '一般 普通' },
        low: { label: '佛系', short: '佛系', cls: 'bg-sky-50 text-sky-700 border border-sky-200 hover:bg-sky-100', words: '佛系 隨緣 後面' }
      };
      function getPriority(item) {
        const p = item && item.priority;
        return (p === 'high' || p === 'low') ? p : 'normal';
      }
      function setItemPriority(priority) {
        const p = (priority === 'high' || priority === 'low') ? priority : 'normal';
        if (el.itemPriority) el.itemPriority.value = p;
        const map = [
          [el.priorityHighBtn, 'high', 'bg-white text-rose-700 shadow-sm'],
          [el.priorityNormalBtn, 'normal', 'bg-white text-slate-800 shadow-sm'],
          [el.priorityLowBtn, 'low', 'bg-white text-sky-700 shadow-sm']
        ];
        map.forEach(([btn, key, activeCls]) => {
          if (!btn) return;
          btn.className = p === key
            ? `px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${activeCls}`
            : 'px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all text-slate-600 hover:text-slate-900';
        });
      }
      function comparePriorityFirst(a, b) {
        if (Boolean(a.exchanged) !== Boolean(b.exchanged)) return a.exchanged ? 1 : -1;
        const pr = PRIORITY_RANK[getPriority(a)] - PRIORITY_RANK[getPriority(b)];
        if (pr !== 0) return pr;
        const hasA = typeof a.sortOrder === 'number' && !Number.isNaN(a.sortOrder);
        const hasB = typeof b.sortOrder === 'number' && !Number.isNaN(b.sortOrder);
        if (hasA && hasB && a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder;
        if (hasA !== hasB) return hasA ? -1 : 1;
        const tc = (a.meetTime || '99:99').localeCompare(b.meetTime || '99:99');
        return tc !== 0 ? tc : (b.createdAt || 0) - (a.createdAt || 0);
      }

      function loadState() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && Array.isArray(parsed.tabs)) {
              return { eventTitle: defaultState.eventTitle, eventSubtitle: '', activeTabId: parsed.activeTabId || (parsed.tabs[0] ? parsed.tabs[0].id : ''), tabs: parsed.tabs };
            }
          }
        } catch (err) {}
        return structuredClone(defaultState);
      }

      function getAutoUserName() {
        try { return (localStorage.getItem('shinee_current_user') || '').trim(); } catch (err) { return ''; }
      }

      function loadSyncConfig() {
        try {
          const raw = localStorage.getItem(SYNC_CONFIG_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && parsed.dbUrl && parsed.roomId) return parsed;
          }
        } catch (err) {}
        const autoUser = getAutoUserName();
        if (autoUser) {
          return { dbUrl: DEFAULT_DB_URL, roomId: autoUser, enabled: true, autoUser: true };
        }
        return { dbUrl: DEFAULT_DB_URL, roomId: '', enabled: false };
      }

      function saveSyncConfig() {
        try { localStorage.setItem(SYNC_CONFIG_KEY, JSON.stringify(syncConfig)); } catch (err) {}
      }

      function getRoomEndpoint() {
        if (!syncConfig.enabled || !syncConfig.dbUrl || !syncConfig.roomId) return '';
        const base = syncConfig.dbUrl.replace(/\/+$/, '');
        if (syncConfig.autoUser) {
          const safeUser = encodeURIComponent(syncConfig.roomId.replace(/[^a-zA-Z0-9_\u4e00-\u9fa5-]/g, '_'));
          return `${base}/hub/users/${safeUser}/exchange.json`;
        }
        const safeRoom = encodeURIComponent(syncConfig.roomId.replace(/[^a-zA-Z0-9_-]/g, '_'));
        return `${base}/rooms/${safeRoom}.json`;
      }

      function updateSyncUi(statusMsg, isError = false) {
        if (syncConfig.enabled && syncConfig.dbUrl && syncConfig.roomId) {
          el.syncStatusDot.className = isError ? 'w-2 h-2 rounded-full bg-rose-500' : 'w-2 h-2 rounded-full bg-emerald-500 animate-pulse';
          el.syncBtnLabel.textContent = syncConfig.autoUser ? `自動同步：${syncConfig.roomId}` : `已同步：${syncConfig.roomId}`;
          el.syncStatusText.textContent = statusMsg || (syncConfig.autoUser ? `已依暱稱「${syncConfig.roomId}」自動雲端同步` : `已連線房間「${syncConfig.roomId}」（即時同步中）`);
          el.syncStatusBanner.className = isError ? 'rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs text-rose-700' : 'rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs text-emerald-800';
          el.disconnectSyncBtn.classList.remove('hidden');
        } else {
          el.syncStatusDot.className = 'w-2 h-2 rounded-full bg-slate-300';
          el.syncBtnLabel.textContent = '朋友同步';
          el.syncStatusText.textContent = statusMsg || '目前為本機模式（資料只存在這台裝置）';
          el.syncStatusBanner.className = 'rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs text-slate-600';
          el.disconnectSyncBtn.classList.add('hidden');
        }
      }

      async function pushStateToCloud() {
        const endpoint = getRoomEndpoint();
        if (!endpoint || isApplyingRemote) return;
        const now = Date.now();
        lastSyncedTimestamp = now;
        try {
          const res = await fetch(endpoint, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ updatedAt: now, activeTabId: state.activeTabId || '', tabs: state.tabs || [] })
          });
          if (!res.ok) throw new Error('HTTP ' + res.status);
          updateSyncUi(`已同步房間「${syncConfig.roomId}」`);
        } catch (err) {
          updateSyncUi('雲端寫入失敗，請檢查資料庫網址或規則', true);
        }
      }

      function applyRemoteData(data) {
        if (!data || !Array.isArray(data.tabs)) return;
        if (data.updatedAt && data.updatedAt <= lastSyncedTimestamp) return;
        lastSyncedTimestamp = data.updatedAt || Date.now();
        isApplyingRemote = true;
        const currentActiveExists = data.tabs.some(t => t.id === state.activeTabId);
        state = {
          eventTitle: defaultState.eventTitle,
          eventSubtitle: '',
          activeTabId: currentActiveExists ? state.activeTabId : (data.activeTabId || (data.tabs[0] ? data.tabs[0].id : '')),
          tabs: data.tabs
        };
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (err) {}
        render();
        isApplyingRemote = false;
      }

      function stopSyncListeners() {
        if (syncEventSource) { syncEventSource.close(); syncEventSource = null; }
        if (syncPollTimer) { clearInterval(syncPollTimer); syncPollTimer = null; }
      }

      async function startSyncConnection(isManualConnect = false) {
        stopSyncListeners();
        const endpoint = getRoomEndpoint();
        if (!endpoint) { updateSyncUi(); return; }
        try {
          const res = await fetch(endpoint);
          if (!res.ok) throw new Error('HTTP ' + res.status);
          const remote = await res.json();
          if (remote && Array.isArray(remote.tabs)) applyRemoteData(remote);
          else await pushStateToCloud();
          updateSyncUi(`已連線房間「${syncConfig.roomId}」（即時同步中）`);
          if (isManualConnect) showToast(`已連線同步房間：${syncConfig.roomId}`, 'success');
        } catch (err) {
          updateSyncUi('無法連線到 Firebase，請確認網址正確且規則已開啟', true);
          if (isManualConnect) showToast('連線失敗，請檢查 Firebase 網址與權限', 'error');
          return;
        }
        try {
          syncEventSource = new EventSource(endpoint);
          syncEventSource.addEventListener('put', (e) => {
            try { const payload = JSON.parse(e.data); if (payload && payload.data) applyRemoteData(payload.data); } catch (err) {}
          });
        } catch (err) {}
        syncPollTimer = setInterval(async () => {
          try {
            const res = await fetch(endpoint);
            if (!res.ok) return;
            const remote = await res.json();
            if (remote) applyRemoteData(remote);
          } catch (err) {}
        }, 5000);
      }

      function saveState() {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (err) {}
        pushStateToCloud();
      }

      function getActiveTab() {
        if (!state.tabs || state.tabs.length === 0) return null;
        let tab = state.tabs.find(t => t.id === state.activeTabId);
        if (!tab) { tab = state.tabs[0]; state.activeTabId = tab.id; }
        return tab;
      }

      function getMemberEmoji(k) { const f = MEMBERS.find(m => m.key === k); return f ? f.emoji : '💎'; }
      function normalizeUrl(u) { const t = (u || '').trim(); if (!t) return ''; return /^https?:\/\//i.test(t) ? t : 'https://' + t; }
      function detectPlatform(url) {
        const l = (url || '').toLowerCase();
        if (l.includes('threads.net') || l.includes('threads.com')) return { label: 'Threads', cls: 'bg-slate-900 text-white' };
        if (l.includes('instagram.com')) return { label: 'Instagram', cls: 'bg-pink-600 text-white' };
        if (l.includes('twitter.com') || l.includes('x.com')) return { label: 'X / Twitter', cls: 'bg-sky-600 text-white' };
        if (l.includes('plurk.com')) return { label: 'Plurk', cls: 'bg-orange-500 text-white' };
        if (l.includes('facebook.com') || l.includes('fb.com')) return { label: 'Facebook', cls: 'bg-blue-600 text-white' };
        if (l.includes('line.me')) return { label: 'LINE', cls: 'bg-emerald-500 text-white' };
        return { label: '網址連結', cls: 'bg-teal-100 text-teal-800' };
      }
      function escapeHtml(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
      function showToast(msg, type = 'info') {
        const toast = document.createElement('div');
        const bg = type === 'success' ? 'bg-teal-600 text-white' : type === 'error' ? 'bg-rose-600 text-white' : 'bg-slate-900 text-white';
        toast.className = `animate-toast px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium shadow-lg ${bg}`;
        toast.textContent = msg;
        el.toastContainer.appendChild(toast);
        setTimeout(() => toast.remove(), 2400);
      }
      function copyText(text, msg) {
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(() => showToast(msg, 'success')).catch(() => fallbackCopy(text, msg));
        else fallbackCopy(text, msg);
      }
      function fallbackCopy(text, msg) {
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.left = '-9999px';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); showToast(msg, 'success'); } catch (e) { showToast('複製失敗', 'error'); }
        document.body.removeChild(ta);
      }

      function setItemModalKind(kind, isEdit = false) {
        const isClaim = kind === 'claim';
        el.itemKind.value = isClaim ? 'claim' : 'exchange';

        if (isClaim) {
          el.kindExchangeBtn.className = 'px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all text-slate-600 hover:text-slate-900';
          el.kindClaimBtn.className = 'px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all bg-white text-purple-700 shadow-sm';
          el.modalTitle.textContent = isEdit ? '編輯領取紀錄' : '新增領取紀錄';
          el.partnerNameLabel.innerHTML = '發放人暱稱 / 帳號 <span class="text-rose-500">*</span>';
          el.partnerUrlLabel.textContent = '發放網址（Threads / IG / X / Plurk 等）';
          el.myItemGroup.classList.add('hidden');
          if (el.providerGroup) el.providerGroup.classList.add('hidden');
          el.theirItemWrap.classList.add('sm:col-span-2');
          el.theirItemLabel.textContent = '想領取的應援物';
          el.theirItem.placeholder = '例如：KEY 手幅 + 貼紙（純領取免交換）';
          el.itemExchangedLabel.textContent = '標記為「已領取」';
        } else {
          el.kindExchangeBtn.className = 'px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all bg-white text-teal-700 shadow-sm';
          el.kindClaimBtn.className = 'px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all text-slate-600 hover:text-slate-900';
          el.modalTitle.textContent = isEdit ? '編輯交換紀錄' : '新增交換對象';
          el.partnerNameLabel.innerHTML = '交換人暱稱 / 帳號 <span class="text-rose-500">*</span>';
          el.partnerUrlLabel.textContent = '交換人網址（Threads / IG / X / Plurk 等）';
          el.myItemGroup.classList.remove('hidden');
          if (el.providerGroup) el.providerGroup.classList.remove('hidden');
          el.theirItemWrap.classList.remove('sm:col-span-2');
          el.theirItemLabel.textContent = '對方給我的應援';
          el.theirItem.placeholder = '例如：KEY 手幅 + 貼紙';
          el.itemExchangedLabel.textContent = '標記為「已交換」';
        }
      }

      function renderCover() {
        const allItems = state.tabs.flatMap(t => t.items || []);
        el.eventTitleDisplay.textContent = defaultState.eventTitle;
        el.eventSubtitleDisplay.innerHTML = `目前已收錄 <span class="font-bold">${state.tabs.length}</span> 個交換專案，點選成員或專案即可進入勾選管理`;
        el.coverTotalPending.textContent = allItems.filter(i => !i.exchanged).length;
        el.coverTotalDone.textContent = allItems.filter(i => i.exchanged).length;
        if (el.coverTotalClaim) el.coverTotalClaim.textContent = allItems.filter(isClaimItem).length;

        el.memberGrid.innerHTML = MEMBERS.map(m => {
          const isSel = selectedCoverMember === m.key;
          const count = state.tabs.filter(t => (t.member || 'SHINee') === m.key).length;
          return `<button type="button" data-cover-member="${escapeHtml(m.key)}" class="rounded-2xl p-3.5 text-center transition-all ${isSel ? 'cover-card-active shadow-xs' : 'cover-card'}"><div class="text-xs sm:text-sm font-semibold text-slate-800 flex items-center justify-center gap-1.5"><span>${m.emoji}</span><span>${escapeHtml(m.label)}</span></div><div class="text-sm sm:text-base font-bold text-slate-900 mt-1">${count} 個</div></button>`;
        }).join('');

        const visibleTabs = !selectedCoverMember ? state.tabs : state.tabs.filter(t => (t.member || 'SHINee') === selectedCoverMember);
        el.projectSectionTitle.textContent = !selectedCoverMember ? '全部交換專案' : `${selectedCoverMember} 交換專案`;

        if (visibleTabs.length === 0) {
          el.projectGrid.innerHTML = '';
          el.emptyProjectsState.classList.remove('hidden');
        } else {
          el.emptyProjectsState.classList.add('hidden');
          el.projectGrid.innerHTML = visibleTabs.map(tab => {
            const items = tab.items || [];
            const pending = items.filter(i => !i.exchanged).length;
            const done = items.length - pending;
            const claimCount = items.filter(isClaimItem).length;
            const emoji = getMemberEmoji(tab.member || 'SHINee');
            const claimBadge = claimCount > 0 ? `<span class="px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">領取 ${claimCount}</span>` : '';
            return `<div data-open-project="${escapeHtml(tab.id)}" role="button" tabindex="0" class="cover-card rounded-2xl p-4 text-center cursor-pointer flex flex-col justify-center min-h-[100px]"><div class="text-sm sm:text-base font-bold text-slate-900 break-words">${escapeHtml(tab.name)}</div><div class="text-xs text-slate-500 mt-1">${tab.subtitle ? escapeHtml(tab.subtitle) : `${emoji} ${escapeHtml(tab.member || 'SHINee')}`}</div><div class="mt-2 flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-semibold"><span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">待處理 ${pending}</span><span class="px-2 py-0.5 rounded-full bg-teal-100 text-teal-800">完成 ${done}</span>${claimBadge}</div></div>`;
          }).join('');
        }
      }

      function renderDetail() {
        const activeTab = getActiveTab();
        const tabItems = activeTab.items || [];
        el.detailProjectTitle.textContent = activeTab.name;
        el.detailProjectMember.textContent = `${getMemberEmoji(activeTab.member || 'SHINee')} ${activeTab.member || 'SHINee'}${activeTab.subtitle ? `・${activeTab.subtitle}` : ''}`;

        el.customTabsBar.innerHTML = state.tabs.map(tab => {
          const isA = tab.id === state.activeTabId;
          const pCount = (tab.items || []).filter(i => !i.exchanged).length;
          return `<button type="button" data-tab-id="${escapeHtml(tab.id)}" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all shrink-0 ${isA ? 'bg-teal-600 text-white border-teal-600' : 'bg-slate-100 text-slate-700 hover:bg-teal-50 border-transparent'}"><span>${escapeHtml(tab.name)}</span>${pCount > 0 ? `<span class="px-1.5 py-0.5 rounded-full text-[10px] font-bold ${isA ? 'bg-white/25 text-white' : 'bg-white text-teal-700'}">${pCount}</span>` : ''}</button>`;
        }).join('');

        el.activeTabBadge.textContent = activeTab.name;
        el.activeTabNoteDisplay.textContent = activeTab.note || '尚未設定此專案的應援說明，點擊右側「編輯專案」可填寫你準備的應援物';

        const total = tabItems.length;
        const done = tabItems.filter(i => i.exchanged).length;
        const pending = total - done;
        const claimCount = tabItems.filter(isClaimItem).length;
        const pMeCount = tabItems.filter(i => !isClaimItem(i) && getProvider(i) === 'me').length;
        const pUsCount = tabItems.filter(i => !isClaimItem(i) && getProvider(i) === 'us').length;
        const pct = total === 0 ? 0 : Math.round((done / total) * 100);
        el.statTotal.textContent = total; el.statPending.textContent = pending; el.statDone.textContent = done;
        el.statPercent.textContent = `完成率 ${pct}%`; el.progressBar.style.width = `${pct}%`;
        document.querySelectorAll('.count-all').forEach(n => n.textContent = total);
        document.querySelectorAll('.count-pending').forEach(n => n.textContent = pending);
        document.querySelectorAll('.count-done').forEach(n => n.textContent = done);
        document.querySelectorAll('.count-claim').forEach(n => n.textContent = claimCount);
        document.querySelectorAll('.count-pme').forEach(n => n.textContent = pMeCount);
        document.querySelectorAll('.count-pus').forEach(n => n.textContent = pUsCount);

        el.filterTabs.forEach(btn => {
          const active = btn.dataset.filter === currentFilter;
          const activeColor = btn.dataset.filter === 'claim' ? 'text-purple-700' : 'text-slate-900';
          btn.className = active
            ? `filter-tab px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all bg-white ${activeColor} shadow-sm`
            : 'filter-tab px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all text-slate-600 hover:text-slate-900';
        });

        const q = searchQuery.trim().toLowerCase();
        let items = tabItems.filter(i => {
          if (currentFilter === 'pending' && i.exchanged) return false;
          if (currentFilter === 'done' && !i.exchanged) return false;
          if (currentFilter === 'claim' && !isClaimItem(i)) return false;
          if (currentFilter === 'provider_me' && (isClaimItem(i) || getProvider(i) !== 'me')) return false;
          if (currentFilter === 'provider_us' && (isClaimItem(i) || getProvider(i) !== 'us')) return false;
          if (!q) return true;
          const kindWord = isClaimItem(i) ? '純領取 領取 不給交換' : (getProvider(i) === 'us' ? '交換 我們提供 我們給' : '交換 我提供 我給');
          const priWord = PRIORITY_META[getPriority(i)].words;
          return [i.name, i.member, i.url, i.myItem, i.theirItem, i.meetTime, i.meetLocation, i.notes, kindWord, priWord].join(' ').toLowerCase().includes(q);
        }).sort((a, b) => {
          if (sortMode === 'priority_first') return comparePriorityFirst(a, b);
          if (sortMode === 'pending_first') {
            if (a.exchanged !== b.exchanged) return a.exchanged ? 1 : -1;
            const tc = (a.meetTime || '99:99').localeCompare(b.meetTime || '99:99');
            return tc !== 0 ? tc : (b.createdAt || 0) - (a.createdAt || 0);
          }
          if (sortMode === 'time_asc') return (a.meetTime || '99:99').localeCompare(b.meetTime || '99:99');
          return (b.createdAt || 0) - (a.createdAt || 0);
        });

        if (items.length === 0) {
          el.exchangeList.innerHTML = ''; el.emptyState.classList.remove('hidden');
          el.emptyTitle.textContent = (tabItems.length > 0 && (searchQuery || currentFilter !== 'all')) ? '找不到符合篩選條件的紀錄' : `「${activeTab.name}」目前還沒有紀錄`;
        } else {
          el.emptyState.classList.add('hidden');
          const canReorder = sortMode === 'priority_first' && !q;
          el.exchangeList.innerHTML = items.map((item, idx) => {
            const isDone = Boolean(item.exchanged);
            const isClaim = isClaimItem(item);
            const safeUrl = normalizeUrl(item.url);
            const platform = detectPlatform(safeUrl);

            let summary = '';
            if (isClaim) {
              const claimTarget = item.theirItem || item.myItem || '';
              if (claimTarget) {
                summary = `<div class="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs"><span class="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700 font-medium">領取：${escapeHtml(claimTarget)}</span></div>`;
              }
            } else if (item.myItem || item.theirItem) {
              const pLabel = getProvider(item) === 'us' ? '我們給' : '我給';
              const pClass = getProvider(item) === 'us' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-teal-50 text-teal-700';
              summary = `<div class="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs">${item.myItem ? `<span class="px-2.5 py-1 rounded-lg ${pClass} font-medium">${pLabel}：${escapeHtml(item.myItem)}</span>` : ''}${(item.myItem && item.theirItem) ? `<span class="text-slate-400">⇄</span>` : ''}${item.theirItem ? `<span class="px-2.5 py-1 rounded-lg bg-cyan-50 text-cyan-700 font-medium">對方給：${escapeHtml(item.theirItem)}</span>` : ''}</div>`;
            }

            const meta = [];
            if (item.meetTime) meta.push(`<span class="inline-flex items-center gap-1 text-slate-600"><i data-lucide="clock" class="w-3.5 h-3.5 text-slate-400"></i>${escapeHtml(item.meetTime)}</span>`);
            if (item.meetLocation) meta.push(`<span class="inline-flex items-center gap-1 text-slate-600"><i data-lucide="map-pin" class="w-3.5 h-3.5 text-slate-400"></i>${escapeHtml(item.meetLocation)}</span>`);
            const urlHtml = safeUrl
              ? `<div class="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2"><div class="flex items-center gap-2 min-w-0 flex-1"><span class="px-2 py-0.5 rounded-md text-[11px] font-semibold shrink-0 ${platform.cls}">${platform.label}</span><a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="text-xs text-teal-600 hover:underline truncate">${escapeHtml(safeUrl)}</a></div><div class="flex items-center gap-1.5 shrink-0"><button type="button" data-action="copy-url" data-id="${escapeHtml(item.id)}" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200"><i data-lucide="copy" class="w-3.5 h-3.5"></i><span>複製</span></button><a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700"><i data-lucide="external-link" class="w-3.5 h-3.5"></i><span>開啟網址</span></a></div></div>`
              : `<div class="mt-3 pt-2.5 border-t border-slate-100 text-xs text-slate-400">${isClaim ? '尚未填寫發放人網址' : '尚未填寫交換人網址'}</div>`;

            const pri = getPriority(item);
            const priMeta = PRIORITY_META[pri];
            const priBadge = `<button type="button" data-action="cycle-priority" data-id="${escapeHtml(item.id)}" title="點擊切換優先順序" class="px-2 py-0.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${priMeta.cls}">${priMeta.label}</button>`;
            const prevSameGroup = idx > 0 && Boolean(items[idx - 1].exchanged) === isDone && getPriority(items[idx - 1]) === pri;
            const nextSameGroup = idx < items.length - 1 && Boolean(items[idx + 1].exchanged) === isDone && getPriority(items[idx + 1]) === pri;
            const reorderBtns = canReorder && !isDone
              ? `<button type="button" data-action="move-up" data-id="${escapeHtml(item.id)}" title="上移" aria-label="上移"${prevSameGroup ? '' : ' disabled'} class="p-1.5 rounded-lg transition-colors ${prevSameGroup ? 'text-slate-500 hover:text-teal-700 hover:bg-teal-50' : 'text-slate-200 cursor-not-allowed'}"><i data-lucide="chevron-up" class="w-4 h-4"></i></button><button type="button" data-action="move-down" data-id="${escapeHtml(item.id)}" title="下移" aria-label="下移"${nextSameGroup ? '' : ' disabled'} class="p-1.5 rounded-lg transition-colors ${nextSameGroup ? 'text-slate-500 hover:text-teal-700 hover:bg-teal-50' : 'text-slate-200 cursor-not-allowed'}"><i data-lucide="chevron-down" class="w-4 h-4"></i></button>`
              : '';
            const kindBadge = isClaim ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-purple-100 text-purple-700">🎁 純領取</span>` : (getProvider(item) === 'us' ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800">👥 我們提供</span>` : `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-teal-50 text-teal-700 border border-teal-200">👤 我提供</span>`);
            const statusText = isClaim ? (isDone ? '已領取' : '待領取') : (isDone ? '已交換' : '待交換');
            const cardBorder = isDone
              ? 'bg-slate-50/90 border-slate-200 opacity-80'
              : (pri === 'high'
                ? 'bg-white border-rose-300 ring-1 ring-rose-100 hover:border-rose-400 shadow-sm'
                : (isClaim ? 'bg-white border-purple-200 hover:border-purple-400 shadow-sm' : 'bg-white border-teal-100 hover:border-teal-400 shadow-sm'));
            const checkBtnClass = isDone
              ? (isClaim ? 'bg-purple-500 border-purple-500 text-white' : 'bg-teal-500 border-teal-500 text-white')
              : (isClaim ? 'bg-white border-slate-300 text-transparent hover:border-purple-500' : 'bg-white border-slate-300 text-transparent hover:border-teal-500');

            return `<article class="rounded-2xl border p-4 transition-all ${cardBorder}"><div class="flex items-start gap-3.5"><button type="button" data-action="toggle" data-id="${escapeHtml(item.id)}" class="tap-target mt-0.5 w-11 h-11 rounded-xl border-2 flex items-center justify-center shrink-0 cursor-pointer ${checkBtnClass}"><i data-lucide="check" class="w-5 h-5 stroke-[3]"></i></button><div class="min-w-0 flex-1"><div class="flex items-start justify-between gap-2"><div class="min-w-0 flex items-center gap-2 flex-wrap"><h3 class="text-base font-bold ${isDone ? 'line-through text-slate-500' : 'text-slate-900'} break-all">${escapeHtml(item.name)}</h3>${priBadge}${item.member ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-teal-100 text-teal-800">${getMemberEmoji(item.member)} ${escapeHtml(item.member)}</span>` : ''}${kindBadge}<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${isDone ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}">${statusText}</span></div><div class="flex items-center gap-0.5 shrink-0">${reorderBtns}<button type="button" data-action="edit" data-id="${escapeHtml(item.id)}" class="p-2 rounded-lg text-slate-400 hover:text-teal-600 hover:bg-teal-50"><i data-lucide="pencil" class="w-4 h-4"></i></button><button type="button" data-action="delete" data-id="${escapeHtml(item.id)}" class="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"><i data-lucide="trash-2" class="w-4 h-4"></i></button></div></div>${meta.length ? `<div class="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">${meta.join('')}</div>` : ''}${summary}${item.notes ? `<p class="mt-2 text-xs text-slate-600 bg-slate-100/80 rounded-lg px-2.5 py-1.5">${escapeHtml(item.notes)}</p>` : ''}${urlHtml}</div></div></article>`;
          }).join('');
        }
      }

      function render() {
        if (currentView === 'detail' && !getActiveTab()) currentView = 'cover';
        el.coverView.classList.toggle('hidden', currentView !== 'cover');
        el.detailView.classList.toggle('hidden', currentView === 'cover');
        if (currentView === 'cover') renderCover(); else renderDetail();
        if (window.lucide) lucide.createIcons();
      }

      function openAddModal() {
        el.editItemId.value = ''; el.itemForm.reset();
        const activeTab = getActiveTab(); el.memberTag.value = activeTab.member || 'SHINee';
        el.itemExchanged.checked = false;
        setItemModalKind(currentFilter === 'claim' ? 'claim' : 'exchange', false);
        setItemProvider(currentFilter === 'provider_us' ? 'us' : 'me');
        setItemPriority('normal');
        el.itemModal.classList.remove('hidden');
      }
      function openEditModal(id) {
        const activeTab = getActiveTab(); const item = activeTab.items.find(i => i.id === id); if (!item) return;
        el.editItemId.value = item.id;
        el.partnerName.value = item.name || ''; el.memberTag.value = item.member || 'SHINee';
        el.partnerUrl.value = item.url || ''; el.myItem.value = item.myItem || '';
        el.theirItem.value = item.theirItem || ''; el.meetTime.value = item.meetTime || '';
        el.meetLocation.value = item.meetLocation || ''; el.itemNotes.value = item.notes || '';
        el.itemExchanged.checked = Boolean(item.exchanged);
        setItemModalKind(isClaimItem(item) ? 'claim' : 'exchange', true);
        setItemProvider(getProvider(item));
        setItemPriority(getPriority(item));
        el.itemModal.classList.remove('hidden');
      }
      function openAddTabModal() {
        el.tabModalTitle.textContent = '新增交換專案'; el.editTabId.value = ''; el.tabForm.reset();
        el.tabMemberInput.value = selectedCoverMember || 'SHINee'; el.tabModal.classList.remove('hidden');
      }
      function openEditTabModal() {
        const activeTab = getActiveTab(); el.tabModalTitle.textContent = '編輯交換專案';
        el.editTabId.value = activeTab.id; el.tabNameInput.value = activeTab.name || '';
        el.tabMemberInput.value = activeTab.member || 'SHINee'; el.tabSubtitleInput.value = activeTab.subtitle || '';
        el.tabNoteInput.value = activeTab.note || ''; el.tabModal.classList.remove('hidden');
      }
      function openConfirmModal(title, message, onConfirm) {
        el.confirmTitle.textContent = title; el.confirmMessage.textContent = message;
        pendingConfirmAction = onConfirm; el.confirmModal.classList.remove('hidden');
      }

      el.memberGrid.addEventListener('click', e => { const b = e.target.closest('button[data-cover-member]'); if (b) { const k = b.dataset.coverMember; selectedCoverMember = selectedCoverMember === k ? '' : k; render(); } });
      el.projectGrid.addEventListener('click', e => { const c = e.target.closest('[data-open-project]'); if (c && state.tabs.some(t => t.id === c.dataset.openProject)) { state.activeTabId = c.dataset.openProject; currentView = 'detail'; saveState(); render(); } });
      el.backToCoverBtn.addEventListener('click', () => { currentView = 'cover'; render(); });
      el.addProjectBtn.addEventListener('click', openAddTabModal);
      el.emptyAddProjectBtn.addEventListener('click', openAddTabModal);
      el.customTabsBar.addEventListener('click', e => { const b = e.target.closest('button[data-tab-id]'); if (b) { state.activeTabId = b.dataset.tabId; saveState(); render(); } });
      el.addCustomTabBtn.addEventListener('click', openAddTabModal);
      el.editActiveTabBtn.addEventListener('click', openEditTabModal);
      el.closeTabModalBtn.addEventListener('click', () => el.tabModal.classList.add('hidden'));
      el.cancelTabModalBtn.addEventListener('click', () => el.tabModal.classList.add('hidden'));
      el.tabForm.addEventListener('submit', e => {
        e.preventDefault(); const name = el.tabNameInput.value.trim(); if (!name) return;
        const editId = el.editTabId.value;
        if (editId) {
          const tab = state.tabs.find(t => t.id === editId);
          if (tab) { tab.name = name; tab.member = el.tabMemberInput.value; tab.subtitle = el.tabSubtitleInput.value.trim(); tab.note = el.tabNoteInput.value.trim(); showToast(`已更新專案「${name}」`, 'success'); }
        } else {
          const newId = 'tab-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5);
          state.tabs.push({ id: newId, name, member: el.tabMemberInput.value, subtitle: el.tabSubtitleInput.value.trim(), note: el.tabNoteInput.value.trim(), items: [] });
          state.activeTabId = newId; currentView = 'detail'; showToast(`已建立專案「${name}」`, 'success');
        }
        saveState(); el.tabModal.classList.add('hidden'); render();
      });

      el.deleteActiveTabBtn.addEventListener('click', () => {
        const activeTab = getActiveTab(); if (!activeTab) return;
        openConfirmModal('確定要刪除此專案嗎？', `即將刪除「${activeTab.name}」及其中的 ${(activeTab.items || []).length} 筆紀錄。`, () => {
          state.tabs = state.tabs.filter(t => t.id !== activeTab.id);
          state.activeTabId = state.tabs[0] ? state.tabs[0].id : '';
          currentView = 'cover'; saveState(); render(); showToast(`已刪除專案「${activeTab.name}」`);
        });
      });

      el.kindExchangeBtn.addEventListener('click', () => setItemModalKind('exchange', Boolean(el.editItemId.value)));
      el.kindClaimBtn.addEventListener('click', () => setItemModalKind('claim', Boolean(el.editItemId.value)));
      if (el.providerMeBtn) el.providerMeBtn.addEventListener('click', () => setItemProvider('me'));
      if (el.providerUsBtn) el.providerUsBtn.addEventListener('click', () => setItemProvider('us'));
      if (el.priorityHighBtn) el.priorityHighBtn.addEventListener('click', () => setItemPriority('high'));
      if (el.priorityNormalBtn) el.priorityNormalBtn.addEventListener('click', () => setItemPriority('normal'));
      if (el.priorityLowBtn) el.priorityLowBtn.addEventListener('click', () => setItemPriority('low'));

      el.openAddModalBtn.addEventListener('click', openAddModal);
      el.mobileFabBtn.addEventListener('click', openAddModal);
      el.emptyAddBtn.addEventListener('click', openAddModal);
      el.closeItemModalBtn.addEventListener('click', () => el.itemModal.classList.add('hidden'));
      el.cancelItemModalBtn.addEventListener('click', () => el.itemModal.classList.add('hidden'));
      el.itemForm.addEventListener('submit', e => {
        e.preventDefault(); const name = el.partnerName.value.trim(); if (!name) return;
        const activeTab = getActiveTab(); const id = el.editItemId.value;
        const kind = el.itemKind.value === 'claim' ? 'claim' : 'exchange';
        const isClaim = kind === 'claim';
        const payload = {
          kind,
          priority: el.itemPriority ? getPriority({ priority: el.itemPriority.value }) : 'normal',
          provider: isClaim ? 'me' : ((el.itemProvider && el.itemProvider.value === 'us') ? 'us' : 'me'),
          name,
          member: el.memberTag.value,
          url: normalizeUrl(el.partnerUrl.value),
          myItem: isClaim ? '' : el.myItem.value.trim(),
          theirItem: el.theirItem.value.trim(),
          meetTime: el.meetTime.value.trim(),
          meetLocation: el.meetLocation.value.trim(),
          notes: el.itemNotes.value.trim(),
          exchanged: el.itemExchanged.checked
        };
        if (id) {
          const idx = activeTab.items.findIndex(i => i.id === id);
          if (idx !== -1) { activeTab.items[idx] = { ...activeTab.items[idx], ...payload }; showToast(isClaim ? '已更新領取紀錄' : '已更新交換紀錄', 'success'); }
        } else {
          activeTab.items.unshift({ id: 'ex-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6), ...payload, createdAt: Date.now() });
          showToast(isClaim ? '已新增至領取清單' : '已新增至交換清單', 'success');
        }
        saveState(); el.itemModal.classList.add('hidden'); render();
      });

      el.exchangeList.addEventListener('click', e => {
        const btn = e.target.closest('button[data-action]'); if (!btn) return;
        const activeTab = getActiveTab(); const item = activeTab.items.find(i => i.id === btn.dataset.id); if (!item) return;
        const isClaim = isClaimItem(item);
        if (btn.dataset.action === 'toggle') {
          item.exchanged = !item.exchanged; saveState(); render();
          showToast(item.exchanged ? `已勾選完成：${item.name}` : `已改回${isClaim ? '待領取' : '待交換'}：${item.name}`, item.exchanged ? 'success' : 'info');
        }
        else if (btn.dataset.action === 'edit') openEditModal(item.id);
        else if (btn.dataset.action === 'delete') openConfirmModal('確定要刪除這筆紀錄嗎？', `即將刪除「${item.name}」的紀錄。`, () => { activeTab.items = activeTab.items.filter(i => i.id !== item.id); saveState(); render(); showToast('已刪除該筆紀錄'); });
        else if (btn.dataset.action === 'cycle-priority') {
          const order = ['normal', 'high', 'low'];
          const cur = getPriority(item);
          const next = order[(order.indexOf(cur) + 1) % order.length];
          item.priority = next;
          delete item.sortOrder;
          saveState(); render();
          showToast(`已調整「${item.name}」為「${PRIORITY_META[next].label}」`, next === 'high' ? 'success' : 'info');
        }
        else if (btn.dataset.action === 'move-up' || btn.dataset.action === 'move-down') {
          const dir = btn.dataset.action === 'move-up' ? -1 : 1;
          const group = activeTab.items
            .filter(i => Boolean(i.exchanged) === Boolean(item.exchanged) && getPriority(i) === getPriority(item))
            .sort(comparePriorityFirst);
          const pos = group.findIndex(i => i.id === item.id);
          const swapPos = pos + dir;
          if (pos !== -1 && swapPos >= 0 && swapPos < group.length) {
            const temp = group[pos];
            group[pos] = group[swapPos];
            group[swapPos] = temp;
            group.forEach((g, idx) => { g.sortOrder = idx; });
            saveState(); render();
          }
        }
        else if (btn.dataset.action === 'copy-url') copyText(normalizeUrl(item.url), isClaim ? '已複製發放人網址' : '已複製交換人網址');
      });

      el.searchInput.addEventListener('input', e => { searchQuery = e.target.value; el.clearSearchBtn.classList.toggle('hidden', !searchQuery); render(); });
      el.clearSearchBtn.addEventListener('click', () => { searchQuery = ''; el.searchInput.value = ''; el.clearSearchBtn.classList.add('hidden'); render(); });
      el.sortSelect.addEventListener('change', e => { sortMode = e.target.value; render(); });
      el.filterTabs.forEach(btn => btn.addEventListener('click', () => { currentFilter = btn.dataset.filter; render(); }));
      el.copyPendingSummaryBtn.addEventListener('click', () => {
        const activeTab = getActiveTab(); const pending = activeTab.items.filter(i => !i.exchanged).sort(comparePriorityFirst);
        if (!pending.length) { showToast('目前沒有待處理的項目', 'success'); return; }
        const lines = pending.map((i, idx) => {
          const pri = getPriority(i);
          const priTag = pri === 'high' ? '[🔥優先] ' : (pri === 'low' ? '[佛系] ' : '');
          const tag = isClaimItem(i) ? '[純領取]' : (getProvider(i) === 'us' ? '[交換・我們提供]' : '[交換・我提供]');
          const itemDetail = isClaimItem(i) && i.theirItem ? ` - ${i.theirItem}` : '';
          return `${idx + 1}. ${priTag}${tag} ${i.name}${i.meetTime ? ` (${i.meetTime})` : ''}${itemDetail}${i.url ? ` - ${i.url}` : ''}`;
        });
        copyText(`【${state.eventTitle} - ${activeTab.name}｜待處理 ${pending.length} 筆】\n` + lines.join('\n'), `已複製 ${pending.length} 筆待處理清單`);
      });

      el.backupMenuBtn.addEventListener('click', () => el.backupModal.classList.remove('hidden'));
      el.closeBackupModalBtn.addEventListener('click', () => el.backupModal.classList.add('hidden'));
      el.exportJsonBtn.addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'SHINee專屬應援清單.json';
        document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
      });
      el.importJsonInput.addEventListener('change', e => {
        const file = e.target.files[0]; if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(reader.result);
            if (parsed && Array.isArray(parsed.tabs)) { state = { eventTitle: defaultState.eventTitle, eventSubtitle: '', activeTabId: parsed.activeTabId || (parsed.tabs[0] ? parsed.tabs[0].id : ''), tabs: parsed.tabs }; saveState(); el.backupModal.classList.add('hidden'); render(); showToast('已成功匯入備份', 'success'); }
          } catch (err) { showToast('無法解析 JSON 檔案', 'error'); }
        };
        reader.readAsText(file); e.target.value = '';
      });
      el.clearAllDataBtn.addEventListener('click', () => {
        el.backupModal.classList.add('hidden'); const activeTab = getActiveTab(); if (!activeTab) return;
        openConfirmModal('確定要清空目前專案紀錄嗎？', `即將刪除「${activeTab.name}」中的所有資料。`, () => { activeTab.items = []; saveState(); render(); showToast('已清空目前專案紀錄'); });
      });

      el.confirmCancelBtn.addEventListener('click', () => { el.confirmModal.classList.add('hidden'); pendingConfirmAction = null; });
      el.confirmOkBtn.addEventListener('click', () => { if (typeof pendingConfirmAction === 'function') pendingConfirmAction(); el.confirmModal.classList.add('hidden'); pendingConfirmAction = null; });

      el.syncMenuBtn.addEventListener('click', () => { el.syncDbUrlInput.value = syncConfig.dbUrl || DEFAULT_DB_URL; el.syncRoomInput.value = syncConfig.roomId || ''; updateSyncUi(); el.syncModal.classList.remove('hidden'); });
      el.closeSyncModalBtn.addEventListener('click', () => el.syncModal.classList.add('hidden'));
      el.genRoomBtn.addEventListener('click', () => { el.syncRoomInput.value = `shinee-${Math.random().toString(36).slice(2, 6)}`; });
      el.syncForm.addEventListener('submit', async e => {
        e.preventDefault(); const dbUrl = el.syncDbUrlInput.value.trim().replace(/\/+$/, ''); const roomId = el.syncRoomInput.value.trim();
        if (!/^https:\/\/.+/i.test(dbUrl) || !roomId) return;
        syncConfig = { dbUrl, roomId, enabled: true }; saveSyncConfig(); await startSyncConnection(true);
      });
      el.copySyncInviteBtn.addEventListener('click', () => {
        const dbUrl = el.syncDbUrlInput.value.trim().replace(/\/+$/, ''); const roomId = el.syncRoomInput.value.trim();
        if (!dbUrl || !roomId) { showToast('請先填寫房間代碼', 'error'); return; }
        copyText(`💎 SHINee 應援交換同步設定\n資料庫網址：${dbUrl}\n房間代碼：${roomId}`, '已複製同步設定！');
      });
      el.disconnectSyncBtn.addEventListener('click', () => { stopSyncListeners(); syncConfig.enabled = false; saveSyncConfig(); updateSyncUi(); showToast('已切回本機模式'); });

      render(); updateSyncUi();
      if (syncConfig.enabled && syncConfig.dbUrl && syncConfig.roomId) startSyncConnection(false);
    })();

if (window.lucide) lucide.createIcons();
