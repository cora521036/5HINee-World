(function () {
  const TPL_KEY = 'shinee_checklist_templates_v2';
  const TRIPS_KEY = 'shinee_checklist_trips_v2';

  const CATEGORIES = [
    { id: 'docs', label: '📄 證件與票務' },
    { id: 'shinee', label: '💎 應援裝備' },
    { id: 'tech', label: '🔌 3C 與網路' },
    { id: 'money', label: '💰 金錢與支付' },
    { id: 'clothes', label: '👕 衣物與盥洗' },
    { id: 'health', label: '💊 藥品與雜物' }
  ];

  const DEFAULT_TEMPLATES = {
    tw: [
      { id: 'tw_1', cat: 'docs', name: '身分證', note: '實名制入場必備' },
      { id: 'tw_2', cat: 'docs', name: '健保卡', note: '' },
      { id: 'tw_3', cat: 'docs', name: '演唱會門票／電子票截圖', note: '先存離線截圖防現場訊號差' },
      { id: 'tw_4', cat: 'docs', name: '高鐵／台鐵／客運票', note: '' },

      { id: 'tw_5', cat: 'shinee', name: '湖水綠手燈', note: '出發前先測試能不能亮' },
      { id: 'tw_6', cat: 'shinee', name: '備用電池（AAA×3）', note: '建議多帶一組備用' },
      { id: 'tw_7', cat: 'shinee', name: '手燈吊繩／保護套', note: '' },
      { id: 'tw_8', cat: 'shinee', name: '應援手幅／扇子', note: '' },
      { id: 'tw_9', cat: 'shinee', name: '交換用應援小物', note: '' },
      { id: 'tw_10', cat: 'shinee', name: '娃包／小卡', note: '打卡拍照用' },

      { id: 'tw_11', cat: 'tech', name: '手機', note: '' },
      { id: 'tw_12', cat: 'tech', name: '行動電源', note: '先充飽電' },
      { id: 'tw_13', cat: 'tech', name: '充電線／豆腐頭', note: '' },
      { id: 'tw_14', cat: 'tech', name: '耳機', note: '' },

      { id: 'tw_15', cat: 'money', name: '現金（含零錢）', note: '買周邊或場外餐車方便' },
      { id: 'tw_16', cat: 'money', name: '悠遊卡／一卡通', note: '' },
      { id: 'tw_17', cat: 'money', name: '信用卡／提款卡', note: '' },

      { id: 'tw_18', cat: 'clothes', name: '換洗衣物／內衣褲', note: '' },
      { id: 'tw_19', cat: 'clothes', name: '好走的鞋／襪子', note: '' },
      { id: 'tw_20', cat: 'clothes', name: '薄外套', note: '場館冷氣強可備著' },
      { id: 'tw_21', cat: 'clothes', name: '小毛巾／手帕', note: '' },
      { id: 'tw_22', cat: 'clothes', name: '摺疊傘／輕便雨衣', note: '' },
      { id: 'tw_23', cat: 'clothes', name: '盥洗包／卸妝用品', note: '過夜時帶' },
      { id: 'tw_24', cat: 'clothes', name: '保養品／護唇膏', note: '' },

      { id: 'tw_25', cat: 'health', name: '個人常備藥', note: '' },
      { id: 'tw_26', cat: 'health', name: '止痛藥／OK繃', note: '' },
      { id: 'tw_27', cat: 'health', name: '喉糖／潤喉噴霧', note: '喊完應援保養喉嚨' },
      { id: 'tw_28', cat: 'health', name: '口罩', note: '' },
      { id: 'tw_29', cat: 'health', name: '衛生紙／濕紙巾', note: '' },
      { id: 'tw_30', cat: 'health', name: '水壺／小垃圾袋', note: '' }
    ],
    abroad: [
      { id: 'ab_1', cat: 'docs', name: '護照', note: '確認效期 6 個月以上' },
      { id: 'ab_2', cat: 'docs', name: '簽證／K-ETA／電子入境確認', note: '依目的地確認最新規定' },
      { id: 'ab_3', cat: 'docs', name: '機票／登機證截圖', note: '' },
      { id: 'ab_4', cat: 'docs', name: '飯店訂房確認單', note: '存離線檔備查' },
      { id: 'ab_5', cat: 'docs', name: '演唱會門票／實名證件', note: '' },
      { id: 'ab_6', cat: 'docs', name: '海外旅平險保單', note: '' },

      { id: 'ab_7', cat: 'shinee', name: '湖水綠手燈', note: '建議先拔掉電池' },
      { id: 'ab_8', cat: 'shinee', name: '備用電池（AAA×3）', note: '帶夠兩場以上的量' },
      { id: 'ab_9', cat: 'shinee', name: '手燈吊繩／保護套', note: '' },
      { id: 'ab_10', cat: 'shinee', name: '應援手幅／扇子', note: '' },
      { id: 'ab_11', cat: 'shinee', name: '交換用應援小物', note: '' },
      { id: 'ab_12', cat: 'shinee', name: '娃包／小卡', note: '聖地巡禮打卡必備' },

      { id: 'ab_13', cat: 'tech', name: '手機', note: '' },
      { id: 'ab_14', cat: 'tech', name: 'eSIM／實體網卡／Wi-Fi 機', note: '' },
      { id: 'ab_15', cat: 'tech', name: '行動電源', note: '只能放隨身行李上機' },
      { id: 'ab_16', cat: 'tech', name: '萬國轉接頭／多孔充電頭', note: '韓國兩圓孔、日本兩扁孔' },
      { id: 'ab_17', cat: 'tech', name: '充電線', note: '' },
      { id: 'ab_18', cat: 'tech', name: '耳機', note: '' },

      { id: 'ab_19', cat: 'money', name: '外幣現金', note: '韓元／日幣等' },
      { id: 'ab_20', cat: 'money', name: '信用卡（開通海外刷卡）', note: '建議帶 2 張不同發卡組織' },
      { id: 'ab_21', cat: 'money', name: '當地交通卡', note: 'T-money / Suica / ICOCA' },
      { id: 'ab_22', cat: 'money', name: '台幣備用現金', note: '機場往返或換匯備用' },

      { id: 'ab_23', cat: 'clothes', name: '換洗衣物／內衣褲／睡衣', note: '' },
      { id: 'ab_24', cat: 'clothes', name: '好走的運動鞋', note: '巡禮走整天必備' },
      { id: 'ab_25', cat: 'clothes', name: '外套／圍巾', note: '依當地天氣調整' },
      { id: 'ab_26', cat: 'clothes', name: '摺疊傘', note: '' },
      { id: 'ab_27', cat: 'clothes', name: '牙刷牙膏', note: '日韓許多飯店不主動提供' },
      { id: 'ab_28', cat: 'clothes', name: '卸妝／洗髮沐浴旅行組', note: '' },
      { id: 'ab_29', cat: 'clothes', name: '保養品／護唇膏／面膜', note: '' },
      { id: 'ab_30', cat: 'clothes', name: '眼鏡／隱形眼鏡＋藥水', note: '' },
      { id: 'ab_31', cat: 'clothes', name: '摺疊購物袋', note: '逛周邊與採購超好用' },

      { id: 'ab_32', cat: 'health', name: '個人處方藥', note: '放隨身行李' },
      { id: 'ab_33', cat: 'health', name: '感冒／腸胃／止痛藥', note: '' },
      { id: 'ab_34', cat: 'health', name: 'OK繃／休足時間', note: '' },
      { id: 'ab_35', cat: 'health', name: '喉糖／潤喉噴霧', note: '' },
      { id: 'ab_36', cat: 'health', name: '口罩／衛生紙／濕紙巾', note: '' },
      { id: 'ab_37', cat: 'health', name: '黑筆', note: '機上填寫紙本入境卡用' },
      { id: 'ab_38', cat: 'health', name: '頸枕／眼罩／耳塞', note: '' },
      { id: 'ab_39', cat: 'health', name: '壓縮袋／行李秤', note: '防超重' }
    ]
  };

  function clone(v) {
    return JSON.parse(JSON.stringify(v));
  }

  function loadTemplates() {
    try {
      const raw = localStorage.getItem(TPL_KEY);
      if (!raw) {
        const init = clone(DEFAULT_TEMPLATES);
        localStorage.setItem(TPL_KEY, JSON.stringify(init));
        return init;
      }
      const parsed = JSON.parse(raw);
      return {
        tw: Array.isArray(parsed.tw) ? parsed.tw : clone(DEFAULT_TEMPLATES.tw),
        abroad: Array.isArray(parsed.abroad) ? parsed.abroad : clone(DEFAULT_TEMPLATES.abroad)
      };
    } catch {
      return clone(DEFAULT_TEMPLATES);
    }
  }

  let cloudSync = null;
  function saveTemplates(skipCloud = false) {
    localStorage.setItem(TPL_KEY, JSON.stringify(templates));
    if (!skipCloud && cloudSync) cloudSync.schedulePush();
  }

  function loadTrips() {
    try {
      const raw = localStorage.getItem(TRIPS_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  function saveTrips(skipCloud = false) {
    localStorage.setItem(TRIPS_KEY, JSON.stringify(trips));
    if (!skipCloud && cloudSync) cloudSync.schedulePush();
  }

  let templates = loadTemplates();
  let trips = loadTrips();

  // 檢視狀態
  let viewMode = 'home'; // 'home' | 'trip' | 'template'
  let activeTripId = null;
  let activeTplType = null; // 'tw' | 'abroad'
  let tripFilter = 'ALL'; // 'ALL' | 'tw' | 'abroad'
  let itemFilter = 'ALL'; // 'ALL' | 'todo' | 'done'
  let newTripType = 'tw';
  let editingTripId = null;
  let editingItemId = null;

  // DOM Elements
  const homeView = document.getElementById('c-homeView');
  const detailView = document.getElementById('c-detailView');
  const tripTotalCount = document.getElementById('c-tripTotalCount');
  const tplCountTw = document.getElementById('c-tplCount-tw');
  const tplCountAbroad = document.getElementById('c-tplCount-abroad');
  const tripGrid = document.getElementById('c-tripGrid');
  const tripEmpty = document.getElementById('c-tripEmpty');

  const detailBadge = document.getElementById('c-detailBadge');
  const detailDate = document.getElementById('c-detailDate');
  const detailTitle = document.getElementById('c-detailTitle');
  const detailSub = document.getElementById('c-detailSub');
  const detailProgressWrap = document.getElementById('c-detailProgressWrap');
  const detailProgressBar = document.getElementById('c-detailProgressBar');
  const detailToolbar = document.getElementById('c-detailToolbar');
  const tplHintBar = document.getElementById('c-tplHintBar');
  const editTripBtn = document.getElementById('c-editTripBtn');
  const deleteTripBtn = document.getElementById('c-deleteTripBtn');
  const dupTripBtn = document.getElementById('c-dupTripBtn');
  const resetTripBtn = document.getElementById('c-resetTripBtn');
  const remainingHint = document.getElementById('c-remainingHint');
  const categoriesEl = document.getElementById('c-categories');
  const itemEmpty = document.getElementById('c-itemEmpty');
  const toastEl = document.getElementById('c-toast');

  // Modals
  const tripModal = document.getElementById('c-tripModal');
  const tripModalTitle = document.getElementById('c-tripModalTitle');
  const newTypeWrap = document.getElementById('c-newTypeWrap');
  const tripForm = document.getElementById('c-tripForm');
  const tripTitleInput = document.getElementById('c-tripTitleInput');
  const tripStartDateInput = document.getElementById('c-tripStartDateInput');
  const tripEndDateInput = document.getElementById('c-tripEndDateInput');
  const tripNoteInput = document.getElementById('c-tripNoteInput');
  const newTripHint = document.getElementById('c-newTripHint');
  const tripSubmitBtn = document.getElementById('c-tripSubmitBtn');

  const itemModal = document.getElementById('c-itemModal');
  const itemForm = document.getElementById('c-itemForm');
  const itemModalTitle = document.getElementById('c-itemModalTitle');
  const nameInput = document.getElementById('c-nameInput');
  const catInput = document.getElementById('c-catInput');
  const noteInput = document.getElementById('c-noteInput');

  catInput.innerHTML = CATEGORIES.map(c => `<option value="${c.id}">${c.label}</option>`).join('');

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2200);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatDisplayDate(d) {
    if (!d) return '';
    return d.replace(/-/g, '/');
  }

  function formatTripDateRange(trip) {
    if (!trip) return '';
    const start = trip.startDate || trip.date || '';
    const end = trip.endDate || '';
    if (start && end && end !== start) {
      return `${formatDisplayDate(start)}~${formatDisplayDate(end)}`;
    }
    if (start) return formatDisplayDate(start);
    if (end) return formatDisplayDate(end);
    return '';
  }

  function getActiveTrip() {
    return trips.find(t => t.id === activeTripId) || null;
  }

  function getActiveList() {
    if (viewMode === 'template') return templates[activeTplType] || [];
    const trip = getActiveTrip();
    return trip ? trip.items : [];
  }

  function render() {
    if (viewMode === 'home') {
      homeView.classList.remove('hidden');
      detailView.classList.add('hidden');
      renderHome();
    } else {
      homeView.classList.add('hidden');
      detailView.classList.remove('hidden');
      renderDetail();
    }
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function renderHome() {
    tripTotalCount.textContent = trips.length;
    tplCountTw.textContent = `${templates.tw.length} 項`;
    tplCountAbroad.textContent = `${templates.abroad.length} 項`;

    const filtered = trips.filter(t => tripFilter === 'ALL' || t.type === tripFilter);
    if (filtered.length === 0) {
      tripGrid.innerHTML = '';
      tripEmpty.classList.remove('hidden');
      return;
    }

    tripEmpty.classList.add('hidden');
    tripGrid.innerHTML = filtered.map(trip => {
      const total = trip.items.length;
      const done = trip.items.filter(i => i.checked).length;
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      const badge = trip.type === 'tw' ? '🇹🇼 台灣' : '✈️ 出國';
      const dateText = formatTripDateRange(trip);
      let countdownHtml = '';
      const startStr = trip.startDate || trip.date || '';
      if (startStr) {
        const now = new Date(); now.setHours(0, 0, 0, 0);
        const s = new Date(startStr + 'T00:00:00');
        const diff = Math.round((s - now) / 86400000);
        if (diff > 0) countdownHtml = `<span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 shrink-0">倒數 ${diff} 天</span>`;
        else if (diff === 0) countdownHtml = `<span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 shrink-0">今天出發！</span>`;
      }
      return `
        <button type="button" class="c-trip-card" data-c-open-trip="${escapeHtml(trip.id)}">
          <div class="flex items-center justify-between gap-2 w-full">
            <div class="flex items-center gap-1.5 min-w-0">
              <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 shrink-0">${badge}</span>
              ${countdownHtml}
            </div>
            <span class="text-[11px] font-semibold text-slate-500 truncate">${dateText || '點進去查看'}</span>
          </div>
          <div>
            <div class="text-base font-extrabold text-teal-950 leading-snug break-words">${escapeHtml(trip.title)}</div>
            ${trip.note ? `<div class="text-xs text-slate-500 mt-0.5 truncate">${escapeHtml(trip.note)}</div>` : ''}
          </div>
          <div class="space-y-1.5 pt-1">
            <div class="flex items-center justify-between text-xs font-bold">
              <span class="text-teal-700">已帶 ${done} / ${total} 項</span>
              <span class="text-teal-900">${pct}%</span>
            </div>
            <div class="c-trip-progress-track">
              <div class="c-trip-progress-fill" style="width:${pct}%"></div>
            </div>
          </div>
        </button>
      `;
    }).join('');
  }

  function renderDetail() {
    const isTpl = viewMode === 'template';
    const trip = isTpl ? null : getActiveTrip();
    if (!isTpl && !trip) {
      viewMode = 'home';
      render();
      return;
    }

    const list = getActiveList();

    if (isTpl) {
      detailBadge.textContent = activeTplType === 'tw' ? '🇹🇼 台灣預設範本' : '✈️ 出國預設範本';
      detailDate.textContent = '';
      detailTitle.textContent = activeTplType === 'tw' ? '台灣預設清單' : '出國預設清單';
      detailSub.textContent = `目前共有 ${list.length} 項預設項目`;
      detailProgressWrap.classList.add('hidden');
      detailToolbar.classList.add('hidden');
      tplHintBar.classList.remove('hidden');
      editTripBtn.classList.add('hidden');
      deleteTripBtn.classList.add('hidden');
      if (dupTripBtn) dupTripBtn.classList.add('hidden');
      if (resetTripBtn) resetTripBtn.classList.add('hidden');
    } else {
      const total = list.length;
      const done = list.filter(i => i.checked).length;
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      detailBadge.textContent = trip.type === 'tw' ? '🇹🇼 台灣行程' : '✈️ 出國行程';
      detailDate.textContent = formatTripDateRange(trip);
      detailTitle.textContent = trip.title;
      detailSub.textContent = `已帶 ${done} / ${total} 項${trip.note ? ` · ${trip.note}` : ''}`;
      detailProgressWrap.classList.remove('hidden');
      detailProgressBar.style.width = `${pct}%`;
      detailToolbar.classList.remove('hidden');
      tplHintBar.classList.add('hidden');
      editTripBtn.classList.remove('hidden');
      deleteTripBtn.classList.remove('hidden');
      if (dupTripBtn) dupTripBtn.classList.remove('hidden');
      if (resetTripBtn) resetTripBtn.classList.remove('hidden');
      if (remainingHint) {
        const left = total - done;
        remainingHint.textContent = left > 0 ? `還差 ${left} 項未帶（勾選自動儲存）` : '🎉 全部都準備好囉！';
      }
    }

    const filtered = isTpl
      ? list
      : list.filter(it => {
          if (itemFilter === 'todo') return !it.checked;
          if (itemFilter === 'done') return it.checked;
          return true;
        });

    if (filtered.length === 0) {
      categoriesEl.innerHTML = '';
      itemEmpty.classList.remove('hidden');
      return;
    }

    itemEmpty.classList.add('hidden');
    let html = '';
    CATEGORIES.forEach(cat => {
      const catItems = filtered.filter(i => i.cat === cat.id);
      if (catItems.length === 0) return;
      const catAll = list.filter(i => i.cat === cat.id);
      const countLabel = isTpl
        ? `${catAll.length} 項`
        : `${catAll.filter(i => i.checked).length} / ${catAll.length}`;
      html += `
        <div class="bg-white rounded-2xl border border-teal-100 shadow-xs overflow-hidden">
          <div class="px-4 py-2.5 bg-teal-50/70 border-b border-teal-100 flex items-center justify-between">
            <h4 class="text-xs sm:text-sm font-extrabold text-teal-950">${cat.label}</h4>
            <span class="text-[11px] font-bold text-teal-700">${countLabel}</span>
          </div>
          <div>
            ${catItems.map(item => `
              <div class="c-item-row ${!isTpl && item.checked ? 'checked' : ''}">
                ${isTpl ? '' : `
                  <button type="button" class="c-check-btn ${item.checked ? 'checked' : ''}" data-c-toggle="${escapeHtml(item.id)}" aria-label="切換勾選">
                    ${item.checked ? '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>' : ''}
                  </button>
                `}
                <div class="flex-1 min-w-0 ${isTpl ? '' : 'cursor-pointer'}" ${isTpl ? '' : `data-c-toggle="${escapeHtml(item.id)}"`}>
                  <div class="c-item-title">${escapeHtml(item.name)}</div>
                  ${item.note ? `<p class="text-[11px] text-slate-500 mt-0.5">${escapeHtml(item.note)}</p>` : ''}
                </div>
                <div class="flex items-center gap-0.5 shrink-0">
                  <button type="button" class="c-icon-btn" data-c-edit="${escapeHtml(item.id)}" title="編輯">
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
                  </button>
                  <button type="button" class="c-icon-btn danger" data-c-del="${escapeHtml(item.id)}" title="刪除">
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14H6L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M9 6V4h6v2"></path></svg>
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    });
    categoriesEl.innerHTML = html;
  }

  function updateNewTripHint() {
    const label = newTripType === 'tw' ? '台灣預設清單' : '出國預設清單';
    const count = templates[newTripType].length;
    newTripHint.textContent = `會自動帶入「${label}」的 ${count} 個項目（建立後也能在這趟行程裡單獨調整）`;
    document.querySelectorAll('[data-c-new-type]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.cNewType === newTripType);
    });
  }

  // ===== 事件：首頁 =====
  document.querySelectorAll('[data-c-trip-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      tripFilter = btn.dataset.cTripFilter;
      document.querySelectorAll('[data-c-trip-filter]').forEach(b => b.classList.toggle('active', b === btn));
      renderHome();
    });
  });

  document.querySelectorAll('[data-c-open-tpl]').forEach(btn => {
    btn.addEventListener('click', () => {
      viewMode = 'template';
      activeTplType = btn.dataset.cOpenTpl;
      activeTripId = null;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  tripGrid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-c-open-trip]');
    if (!card) return;
    viewMode = 'trip';
    activeTripId = card.dataset.cOpenTrip;
    itemFilter = 'ALL';
    document.querySelectorAll('[data-c-item-filter]').forEach(b => b.classList.toggle('active', b.dataset.cItemFilter === 'ALL'));
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ===== 事件：建立／編輯行程 Modal =====
  tripStartDateInput.addEventListener('change', () => {
    tripEndDateInput.min = tripStartDateInput.value || '';
    if (tripEndDateInput.value && tripStartDateInput.value && tripEndDateInput.value < tripStartDateInput.value) {
      tripEndDateInput.value = tripStartDateInput.value;
    }
  });

  document.getElementById('c-openNewTripBtn').addEventListener('click', () => {
    editingTripId = null;
    newTripType = tripFilter === 'abroad' ? 'abroad' : 'tw';
    tripModalTitle.textContent = '建立新行程清單';
    newTypeWrap.classList.remove('hidden');
    newTripHint.classList.remove('hidden');
    tripSubmitBtn.textContent = '建立並開始勾選';
    tripTitleInput.value = '';
    tripStartDateInput.value = '';
    tripEndDateInput.value = '';
    tripEndDateInput.min = '';
    tripNoteInput.value = '';
    updateNewTripHint();
    tripModal.classList.remove('hidden');
    tripTitleInput.focus();
  });

  editTripBtn.addEventListener('click', () => {
    const trip = getActiveTrip();
    if (!trip) return;
    editingTripId = trip.id;
    tripModalTitle.textContent = '編輯行程資訊';
    newTypeWrap.classList.add('hidden');
    newTripHint.classList.add('hidden');
    tripSubmitBtn.textContent = '儲存變更';
    tripTitleInput.value = trip.title || '';
    const startVal = trip.startDate || trip.date || '';
    tripStartDateInput.value = startVal;
    tripEndDateInput.min = startVal;
    tripEndDateInput.value = trip.endDate || '';
    tripNoteInput.value = trip.note || '';
    tripModal.classList.remove('hidden');
    tripTitleInput.focus();
  });

  document.querySelectorAll('[data-c-new-type]').forEach(btn => {
    btn.addEventListener('click', () => {
      newTripType = btn.dataset.cNewType;
      tripTitleInput.placeholder = newTripType === 'tw' ? '例如：2027 台北場' : '例如：2027 首爾巡禮';
      updateNewTripHint();
    });
  });

  function closeTripModal() {
    tripModal.classList.add('hidden');
  }
  document.getElementById('c-closeTripModalBtn').addEventListener('click', closeTripModal);
  document.getElementById('c-cancelTripBtn').addEventListener('click', closeTripModal);
  tripModal.addEventListener('click', (e) => {
    if (e.target === tripModal) closeTripModal();
  });

  tripForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = tripTitleInput.value.trim();
    if (!title) return;
    let startDate = tripStartDateInput.value || '';
    let endDate = tripEndDateInput.value || '';
    if (startDate && endDate && endDate < startDate) {
      const tmp = startDate;
      startDate = endDate;
      endDate = tmp;
    }

    if (editingTripId) {
      const trip = trips.find(t => t.id === editingTripId);
      if (trip) {
        trip.title = title;
        trip.startDate = startDate;
        trip.endDate = endDate;
        trip.date = startDate;
        trip.note = tripNoteInput.value.trim();
        saveTrips();
        showToast('已更新行程資訊');
      }
      closeTripModal();
      renderDetail();
      return;
    }

    const copied = templates[newTripType].map((it, idx) => ({
      id: `item_${Date.now()}_${idx}`,
      cat: it.cat,
      name: it.name,
      note: it.note || '',
      checked: false
    }));
    const newTrip = {
      id: `trip_${Date.now()}`,
      type: newTripType,
      title,
      date: startDate,
      startDate,
      endDate,
      note: tripNoteInput.value.trim(),
      items: copied
    };
    trips.unshift(newTrip);
    saveTrips();
    closeTripModal();
    viewMode = 'trip';
    activeTripId = newTrip.id;
    itemFilter = 'ALL';
    document.querySelectorAll('[data-c-item-filter]').forEach(b => b.classList.toggle('active', b.dataset.cItemFilter === 'ALL'));
    render();
    showToast(`已建立「${title}」`);
  });

  // ===== 事件：詳情頁 =====
  document.getElementById('c-backBtn').addEventListener('click', () => {
    viewMode = 'home';
    render();
  });

  document.querySelectorAll('[data-c-item-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      itemFilter = btn.dataset.cItemFilter;
      document.querySelectorAll('[data-c-item-filter]').forEach(b => b.classList.toggle('active', b === btn));
      renderDetail();
    });
  });

  if (resetTripBtn) {
    resetTripBtn.addEventListener('click', () => {
      const trip = getActiveTrip();
      if (!trip) return;
      if (!confirm(`確定要把「${trip.title}」的勾選全部清空嗎？`)) return;
      trip.items.forEach(it => { it.checked = false; });
      saveTrips();
      renderDetail();
      showToast('已重置這趟勾選');
    });
  }

  if (dupTripBtn) {
    dupTripBtn.addEventListener('click', () => {
      const trip = getActiveTrip();
      if (!trip) return;
      const newTitle = prompt('輸入新行程名稱（會保留目前的客製項目並清空勾選）：', `${trip.title}（複製）`);
      if (!newTitle || !newTitle.trim()) return;
      const cloned = {
        id: `trip_${Date.now()}`,
        type: trip.type,
        title: newTitle.trim(),
        date: '',
        startDate: '',
        endDate: '',
        note: trip.note || '',
        items: trip.items.map((it, idx) => ({ id: `item_${Date.now()}_${idx}`, cat: it.cat, name: it.name, note: it.note || '', checked: false }))
      };
      trips.unshift(cloned);
      saveTrips();
      activeTripId = cloned.id;
      itemFilter = 'ALL';
      renderDetail();
      showToast(`已另存新行程「${cloned.title}」`);
    });
  }

  deleteTripBtn.addEventListener('click', () => {
    const trip = getActiveTrip();
    if (!trip) return;
    if (!confirm(`確定要刪除「${trip.title}」嗎？`)) return;
    trips = trips.filter(t => t.id !== trip.id);
    saveTrips();
    viewMode = 'home';
    render();
    showToast('已刪除行程');
  });

  document.getElementById('c-copyBtn').addEventListener('click', async () => {
    const isTpl = viewMode === 'template';
    const trip = isTpl ? null : getActiveTrip();
    const list = getActiveList();
    const dateRange = trip ? formatTripDateRange(trip) : '';
    const header = isTpl
      ? (activeTplType === 'tw' ? '🇹🇼 台灣預設清單' : '✈️ 出國預設清單')
      : `${trip.type === 'tw' ? '🇹🇼' : '✈️'} ${trip.title}${dateRange ? `（${dateRange}）` : ''}`;
    const lines = [header];
    CATEGORIES.forEach(cat => {
      const catItems = list.filter(i => i.cat === cat.id);
      if (catItems.length === 0) return;
      lines.push('');
      lines.push(cat.label);
      catItems.forEach(it => {
        const mark = isTpl ? '•' : (it.checked ? '☑' : '☐');
        lines.push(`${mark} ${it.name}${it.note ? `（${it.note}）` : ''}`);
      });
    });
    const text = lines.join('\n');
    try {
      await navigator.clipboard.writeText(text);
      showToast('已複製清單文字');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast('已複製清單文字');
    }
  });

  // 項目列表互動（勾選／編輯／刪除）
  categoriesEl.addEventListener('click', (e) => {
    const isTpl = viewMode === 'template';
    const list = getActiveList();

    const editBtn = e.target.closest('[data-c-edit]');
    if (editBtn) {
      const item = list.find(i => i.id === editBtn.dataset.cEdit);
      if (!item) return;
      editingItemId = item.id;
      itemModalTitle.textContent = isTpl ? '編輯預設項目' : '編輯項目';
      nameInput.value = item.name;
      catInput.value = item.cat;
      noteInput.value = item.note || '';
      itemModal.classList.remove('hidden');
      nameInput.focus();
      return;
    }

    const delBtn = e.target.closest('[data-c-del]');
    if (delBtn) {
      const id = delBtn.dataset.cDel;
      const item = list.find(i => i.id === id);
      if (!item) return;
      if (!confirm(`確定要刪除「${item.name}」嗎？`)) return;
      if (isTpl) {
        templates[activeTplType] = templates[activeTplType].filter(i => i.id !== id);
        saveTemplates();
      } else {
        const trip = getActiveTrip();
        if (trip) {
          trip.items = trip.items.filter(i => i.id !== id);
          saveTrips();
        }
      }
      renderDetail();
      showToast('已刪除項目');
      return;
    }

    if (!isTpl) {
      const toggleEl = e.target.closest('[data-c-toggle]');
      if (toggleEl) {
        const item = list.find(i => i.id === toggleEl.dataset.cToggle);
        if (!item) return;
        item.checked = !item.checked;
        saveTrips();
        renderDetail();
      }
    }
  });

  // ===== 事件：新增／編輯項目 Modal =====
  document.getElementById('c-openAddItemBtn').addEventListener('click', () => {
    editingItemId = null;
    itemModalTitle.textContent = viewMode === 'template' ? '新增預設項目' : '新增項目';
    nameInput.value = '';
    catInput.value = 'shinee';
    noteInput.value = '';
    itemModal.classList.remove('hidden');
    nameInput.focus();
  });

  function closeItemModal() {
    itemModal.classList.add('hidden');
  }
  document.getElementById('c-closeItemModalBtn').addEventListener('click', closeItemModal);
  document.getElementById('c-cancelItemBtn').addEventListener('click', closeItemModal);
  itemModal.addEventListener('click', (e) => {
    if (e.target === itemModal) closeItemModal();
  });

  itemForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    if (!name) return;
    const cat = catInput.value;
    const note = noteInput.value.trim();
    const isTpl = viewMode === 'template';
    const list = getActiveList();

    if (editingItemId) {
      const item = list.find(i => i.id === editingItemId);
      if (item) {
        item.name = name;
        item.cat = cat;
        item.note = note;
      }
      showToast('已更新項目');
    } else {
      const newItem = { id: `it_${Date.now()}`, cat, name, note };
      if (!isTpl) newItem.checked = false;
      list.push(newItem);
      showToast('已新增項目');
    }

    if (isTpl) saveTemplates();
    else saveTrips();

    closeItemModal();
    renderDetail();
  });

  // 進場前 1 分鐘快速檢查卡（獨立本機記憶，不干擾行程範本）
  const QUICK_KEY = 'shinee_quick_entry_check_v1';
  const QUICK_ITEMS = [
    { id: 'q_ticket', label: '🎫 票券 / QR' },
    { id: 'q_id', label: '🪪 證件 / 護照' },
    { id: 'q_stick', label: '💎 手燈＋電池' },
    { id: 'q_power', label: '🔋 行動電源' },
    { id: 'q_ex', label: '🎁 交換應援物' },
    { id: 'q_bag', label: '💧 水 / 面紙' }
  ];
  let quickChecked = {};
  try {
    const rawQ = localStorage.getItem(QUICK_KEY);
    if (rawQ) quickChecked = JSON.parse(rawQ) || {};
  } catch (e) {}
  function saveQuick(skipCloud = false) {
    try { localStorage.setItem(QUICK_KEY, JSON.stringify(quickChecked)); } catch (e) {}
    if (!skipCloud && cloudSync) cloudSync.schedulePush();
  }
  function renderQuick() {
    const grid = document.getElementById('c-quickGrid');
    const countEl = document.getElementById('c-quickCount');
    if (!grid || !countEl) return;
    const done = QUICK_ITEMS.filter(it => quickChecked[it.id]).length;
    countEl.textContent = done === QUICK_ITEMS.length ? `${done} / ${QUICK_ITEMS.length} ✅ 準備完成！` : `${done} / ${QUICK_ITEMS.length}`;
    grid.innerHTML = QUICK_ITEMS.map(it => {
      const on = Boolean(quickChecked[it.id]);
      return `<button type="button" data-q-id="${it.id}" class="px-3 py-2.5 rounded-xl border text-xs font-bold text-left flex items-center gap-1.5 transition-all cursor-pointer ${on ? 'bg-teal-600 border-teal-600 text-white shadow-xs' : 'bg-teal-50/50 border-teal-100 text-teal-950 hover:border-teal-300'}"><span class="shrink-0">${on ? '✓' : '○'}</span><span class="truncate">${it.label}</span></button>`;
    }).join('');
  }
  document.getElementById('c-quickGrid')?.addEventListener('click', e => {
    const b = e.target.closest('[data-q-id]');
    if (!b) return;
    const id = b.dataset.qId;
    quickChecked[id] = !quickChecked[id];
    saveQuick();
    renderQuick();
  });
  document.getElementById('c-quickResetBtn')?.addEventListener('click', () => {
    quickChecked = {};
    saveQuick();
    renderQuick();
    showToast('已重置快速檢查');
  });
  renderQuick();

  render();
  if (window.ShineeSync) {
    cloudSync = window.ShineeSync.create({
      moduleName: 'checklist',
      mountSelector: 'main, #coverView, section',
      getData: () => ({ templates, trips, quickChecked }),
      applyData: (cloud) => {
        if (cloud && typeof cloud === 'object') {
          if (Array.isArray(cloud.templates)) { templates = cloud.templates; saveTemplates(true); }
          if (Array.isArray(cloud.trips)) { trips = cloud.trips; saveTrips(true); }
          if (cloud.quickChecked && typeof cloud.quickChecked === 'object' && !Array.isArray(cloud.quickChecked)) {
            quickChecked = cloud.quickChecked;
            saveQuick(true);
            renderQuick();
          }
          render();
        }
      }
    });
  }
})();
