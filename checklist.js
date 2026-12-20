(function () {
  const ITEMS_KEY = 'shinee_checklist_items_v1';
  const HISTORY_KEY = 'shinee_checklist_history_v1';

  const CATEGORIES = [
    { id: 'docs', label: '📄 證件與票務' },
    { id: 'shinee', label: '💎 應援裝備' },
    { id: 'tech', label: '🔌 3C 與網路' },
    { id: 'money', label: '💰 金錢與支付' },
    { id: 'clothes', label: '👕 衣物與盥洗' },
    { id: 'health', label: '💊 藥品與雜物' }
  ];

  const DEFAULT_ITEMS = {
    tw: [
      { id: 'tw_1', cat: 'docs', name: '身分證', note: '實名制入場必備', checked: false },
      { id: 'tw_2', cat: 'docs', name: '健保卡', note: '', checked: false },
      { id: 'tw_3', cat: 'docs', name: '演唱會門票／電子票截圖', note: '先存離線截圖防現場訊號差', checked: false },
      { id: 'tw_4', cat: 'docs', name: '高鐵／台鐵／客運票', note: '', checked: false },

      { id: 'tw_5', cat: 'shinee', name: '湖水綠手燈', note: '出發前先測試能不能亮', checked: false },
      { id: 'tw_6', cat: 'shinee', name: '備用電池（AAA×3）', note: '建議多帶一組備用', checked: false },
      { id: 'tw_7', cat: 'shinee', name: '手燈吊繩／保護套', note: '', checked: false },
      { id: 'tw_8', cat: 'shinee', name: '應援手幅／扇子', note: '', checked: false },
      { id: 'tw_9', cat: 'shinee', name: '交換用應援小物', note: '', checked: false },
      { id: 'tw_10', cat: 'shinee', name: '娃包／小卡', note: '打卡拍照用', checked: false },

      { id: 'tw_11', cat: 'tech', name: '手機', note: '', checked: false },
      { id: 'tw_12', cat: 'tech', name: '行動電源', note: '先充飽電', checked: false },
      { id: 'tw_13', cat: 'tech', name: '充電線／豆腐頭', note: '', checked: false },
      { id: 'tw_14', cat: 'tech', name: '耳機', note: '', checked: false },

      { id: 'tw_15', cat: 'money', name: '現金（含零錢）', note: '買周邊或場外餐車方便', checked: false },
      { id: 'tw_16', cat: 'money', name: '悠遊卡／一卡通', note: '', checked: false },
      { id: 'tw_17', cat: 'money', name: '信用卡／提款卡', note: '', checked: false },

      { id: 'tw_18', cat: 'clothes', name: '換洗衣物／內衣褲', note: '', checked: false },
      { id: 'tw_19', cat: 'clothes', name: '好走的鞋／襪子', note: '', checked: false },
      { id: 'tw_20', cat: 'clothes', name: '薄外套', note: '場館冷氣強可備著', checked: false },
      { id: 'tw_21', cat: 'clothes', name: '小毛巾／手帕', note: '', checked: false },
      { id: 'tw_22', cat: 'clothes', name: '摺疊傘／輕便雨衣', note: '', checked: false },
      { id: 'tw_23', cat: 'clothes', name: '盥洗包／卸妝用品', note: '過夜時帶', checked: false },
      { id: 'tw_24', cat: 'clothes', name: '保養品／護唇膏', note: '', checked: false },

      { id: 'tw_25', cat: 'health', name: '個人常備藥', note: '', checked: false },
      { id: 'tw_26', cat: 'health', name: '止痛藥／OK繃', note: '', checked: false },
      { id: 'tw_27', cat: 'health', name: '喉糖／潤喉噴霧', note: '喊完應援保養喉嚨', checked: false },
      { id: 'tw_28', cat: 'health', name: '口罩', note: '', checked: false },
      { id: 'tw_29', cat: 'health', name: '衛生紙／濕紙巾', note: '', checked: false },
      { id: 'tw_30', cat: 'health', name: '水壺／小垃圾袋', note: '', checked: false }
    ],
    abroad: [
      { id: 'ab_1', cat: 'docs', name: '護照', note: '確認效期 6 個月以上', checked: false },
      { id: 'ab_2', cat: 'docs', name: '簽證／K-ETA／電子入境確認', note: '依目的地確認最新規定', checked: false },
      { id: 'ab_3', cat: 'docs', name: '機票／登機證截圖', note: '', checked: false },
      { id: 'ab_4', cat: 'docs', name: '飯店訂房確認單', note: '存離線檔備查', checked: false },
      { id: 'ab_5', cat: 'docs', name: '演唱會門票／實名證件', note: '', checked: false },
      { id: 'ab_6', cat: 'docs', name: '海外旅平險保單', note: '', checked: false },

      { id: 'ab_7', cat: 'shinee', name: '湖水綠手燈', note: '建議先拔掉電池', checked: false },
      { id: 'ab_8', cat: 'shinee', name: '備用電池（AAA×3）', note: '帶夠兩場以上的量', checked: false },
      { id: 'ab_9', cat: 'shinee', name: '手燈吊繩／保護套', note: '', checked: false },
      { id: 'ab_10', cat: 'shinee', name: '應援手幅／扇子', note: '', checked: false },
      { id: 'ab_11', cat: 'shinee', name: '交換用應援小物', note: '', checked: false },
      { id: 'ab_12', cat: 'shinee', name: '娃包／小卡', note: '聖地巡禮打卡必備', checked: false },

      { id: 'ab_13', cat: 'tech', name: '手機', note: '', checked: false },
      { id: 'ab_14', cat: 'tech', name: 'eSIM／實體網卡／Wi-Fi 機', note: '', checked: false },
      { id: 'ab_15', cat: 'tech', name: '行動電源', note: '只能放隨身行李上機', checked: false },
      { id: 'ab_16', cat: 'tech', name: '萬國轉接頭／多孔充電頭', note: '韓國兩圓孔、日本兩扁孔', checked: false },
      { id: 'ab_17', cat: 'tech', name: '充電線', note: '', checked: false },
      { id: 'ab_18', cat: 'tech', name: '耳機', note: '', checked: false },

      { id: 'ab_19', cat: 'money', name: '外幣現金', note: '韓元／日幣等', checked: false },
      { id: 'ab_20', cat: 'money', name: '信用卡（開通海外刷卡）', note: '建議帶 2 張不同發卡組織', checked: false },
      { id: 'ab_21', cat: 'money', name: '當地交通卡', note: 'T-money / Suica / ICOCA', checked: false },
      { id: 'ab_22', cat: 'money', name: '台幣備用現金', note: '機場往返或換匯備用', checked: false },

      { id: 'ab_23', cat: 'clothes', name: '換洗衣物／內衣褲／睡衣', note: '', checked: false },
      { id: 'ab_24', cat: 'clothes', name: '好走的運動鞋', note: '巡禮走整天必備', checked: false },
      { id: 'ab_25', cat: 'clothes', name: '外套／圍巾', note: '依當地天氣調整', checked: false },
      { id: 'ab_26', cat: 'clothes', name: '摺疊傘', note: '', checked: false },
      { id: 'ab_27', cat: 'clothes', name: '牙刷牙膏', note: '日韓許多飯店不主動提供', checked: false },
      { id: 'ab_28', cat: 'clothes', name: '卸妝／洗髮沐浴旅行組', note: '', checked: false },
      { id: 'ab_29', cat: 'clothes', name: '保養品／護唇膏／面膜', note: '', checked: false },
      { id: 'ab_30', cat: 'clothes', name: '眼鏡／隱形眼鏡＋藥水', note: '', checked: false },
      { id: 'ab_31', cat: 'clothes', name: '摺疊購物袋', note: '逛周邊與採購超好用', checked: false },

      { id: 'ab_32', cat: 'health', name: '個人處方藥', note: '放隨身行李', checked: false },
      { id: 'ab_33', cat: 'health', name: '感冒／腸胃／止痛藥', note: '', checked: false },
      { id: 'ab_34', cat: 'health', name: 'OK繃／休足時間', note: '', checked: false },
      { id: 'ab_35', cat: 'health', name: '喉糖／潤喉噴霧', note: '', checked: false },
      { id: 'ab_36', cat: 'health', name: '口罩／衛生紙／濕紙巾', note: '', checked: false },
      { id: 'ab_37', cat: 'health', name: '黑筆', note: '機上填寫紙本入境卡用', checked: false },
      { id: 'ab_38', cat: 'health', name: '頸枕／眼罩／耳塞', note: '', checked: false },
      { id: 'ab_39', cat: 'health', name: '壓縮袋／行李秤', note: '防超重', checked: false }
    ]
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadItems() {
    try {
      const raw = localStorage.getItem(ITEMS_KEY);
      if (!raw) {
        const init = clone(DEFAULT_ITEMS);
        localStorage.setItem(ITEMS_KEY, JSON.stringify(init));
        return init;
      }
      const parsed = JSON.parse(raw);
      return {
        tw: Array.isArray(parsed.tw) ? parsed.tw : clone(DEFAULT_ITEMS.tw),
        abroad: Array.isArray(parsed.abroad) ? parsed.abroad : clone(DEFAULT_ITEMS.abroad)
      };
    } catch {
      return clone(DEFAULT_ITEMS);
    }
  }

  function saveItems() {
    localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  function saveHistory() {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  }

  let items = loadItems();
  let history = loadHistory();
  let currentList = 'tw';
  let currentFilter = 'ALL';
  let histFilter = 'current';
  let editingId = null;
  let editingList = null;
  let expandedHistIds = new Set();

  const elHeroLabel = document.getElementById('c-heroLabel');
  const elCheckedCount = document.getElementById('c-checkedCount');
  const elTotalCount = document.getElementById('c-totalCount');
  const elProgressBar = document.getElementById('c-progressBar');
  const elTabTw = document.getElementById('c-tab-tw');
  const elTabAbroad = document.getElementById('c-tab-abroad');
  const elTabCountTw = document.getElementById('c-tabCount-tw');
  const elTabCountAbroad = document.getElementById('c-tabCount-abroad');
  const elLastBanner = document.getElementById('c-lastBanner');
  const elLastBannerText = document.getElementById('c-lastBannerText');
  const elCategories = document.getElementById('c-categories');
  const elEmpty = document.getElementById('c-empty');
  const elHistoryList = document.getElementById('c-historyList');
  const elHistoryEmpty = document.getElementById('c-historyEmpty');
  const elHistorySection = document.getElementById('c-historySection');
  const elToast = document.getElementById('c-toast');

  // Modals
  const itemModal = document.getElementById('c-itemModal');
  const itemForm = document.getElementById('c-itemForm');
  const itemModalTitle = document.getElementById('c-itemModalTitle');
  const nameInput = document.getElementById('c-nameInput');
  const listInput = document.getElementById('c-listInput');
  const catInput = document.getElementById('c-catInput');
  const noteInput = document.getElementById('c-noteInput');

  const saveModal = document.getElementById('c-saveModal');
  const saveForm = document.getElementById('c-saveForm');
  const saveSummary = document.getElementById('c-saveSummary');
  const tripTitleInput = document.getElementById('c-tripTitleInput');
  const tripNoteInput = document.getElementById('c-tripNoteInput');

  catInput.innerHTML = CATEGORIES.map(c => `<option value="${c.id}">${c.label}</option>`).join('');

  let toastTimer = null;
  function showToast(msg) {
    elToast.textContent = msg;
    elToast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => elToast.classList.add('hidden'), 2200);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatDate(iso) {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return iso || '';
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}/${m}/${day}`;
  }

  function getLatestSnapshot(listKey) {
    return history.find(h => h.listType === listKey) || null;
  }

  function getLastBroughtNameSet(listKey) {
    const latest = getLatestSnapshot(listKey);
    if (!latest || !Array.isArray(latest.checkedNames)) return new Set();
    return new Set(latest.checkedNames);
  }

  function render() {
    const twDone = items.tw.filter(i => i.checked).length;
    const abDone = items.abroad.filter(i => i.checked).length;
    elTabCountTw.textContent = `${twDone}/${items.tw.length}`;
    elTabCountAbroad.textContent = `${abDone}/${items.abroad.length}`;

    elTabTw.classList.toggle('active', currentList === 'tw');
    elTabAbroad.classList.toggle('active', currentList === 'abroad');

    const activeItems = items[currentList];
    const doneCount = activeItems.filter(i => i.checked).length;
    const totalCount = activeItems.length;
    const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

    elHeroLabel.textContent = currentList === 'tw' ? '🇹🇼 台灣清單' : '✈️ 出國清單';
    elCheckedCount.textContent = doneCount;
    elTotalCount.textContent = totalCount;
    elProgressBar.style.width = `${pct}%`;

    // 上次紀錄提示條
    const latest = getLatestSnapshot(currentList);
    if (latest) {
      const checkedLen = (latest.checkedNames || []).length;
      const totalLen = checkedLen + ((latest.uncheckedNames || []).length);
      elLastBannerText.textContent = `上次紀錄：${latest.title}（${formatDate(latest.date)}）· 帶了 ${checkedLen}/${totalLen} 項`;
      elLastBanner.classList.remove('hidden');
    } else {
      elLastBanner.classList.add('hidden');
    }

    const lastSet = getLastBroughtNameSet(currentList);

    // 篩選項目
    const filtered = activeItems.filter(item => {
      if (currentFilter === 'todo') return !item.checked;
      if (currentFilter === 'done') return item.checked;
      if (currentFilter === 'last') return lastSet.has(item.name);
      return true;
    });

    if (filtered.length === 0) {
      elCategories.innerHTML = '';
      elEmpty.classList.remove('hidden');
    } else {
      elEmpty.classList.add('hidden');
      let html = '';
      CATEGORIES.forEach(cat => {
        const catItems = filtered.filter(i => i.cat === cat.id);
        if (catItems.length === 0) return;
        const catAll = activeItems.filter(i => i.cat === cat.id);
        const catDone = catAll.filter(i => i.checked).length;
        html += `
          <div class="bg-white rounded-2xl border border-teal-100 shadow-xs overflow-hidden">
            <div class="px-4 py-2.5 bg-teal-50/70 border-b border-teal-100 flex items-center justify-between">
              <h4 class="text-xs sm:text-sm font-extrabold text-teal-950">${cat.label}</h4>
              <span class="text-[11px] font-bold text-teal-700">${catDone} / ${catAll.length}</span>
            </div>
            <div>
              ${catItems.map(item => {
                const wasLast = lastSet.has(item.name);
                return `
                  <div class="c-item-row ${item.checked ? 'checked' : ''}">
                    <button type="button" class="c-check-btn ${item.checked ? 'checked' : ''}" data-c-toggle="${escapeHtml(item.id)}" aria-label="切換勾選">
                      ${item.checked ? '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>' : ''}
                    </button>
                    <div class="flex-1 min-w-0 cursor-pointer" data-c-toggle="${escapeHtml(item.id)}">
                      <div class="flex flex-wrap items-center gap-1.5">
                        <span class="c-item-title">${escapeHtml(item.name)}</span>
                        ${wasLast ? '<span class="c-last-badge">上次有帶</span>' : ''}
                      </div>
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
                `;
              }).join('')}
            </div>
          </div>
        `;
      });
      elCategories.innerHTML = html;
    }

    renderHistory();
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function renderHistory() {
    const list = histFilter === 'current'
      ? history.filter(h => h.listType === currentList)
      : history;

    if (list.length === 0) {
      elHistoryList.innerHTML = '';
      elHistoryEmpty.classList.remove('hidden');
      return;
    }

    elHistoryEmpty.classList.add('hidden');
    elHistoryList.innerHTML = list.map(rec => {
      const checked = Array.isArray(rec.checkedNames) ? rec.checkedNames : [];
      const unchecked = Array.isArray(rec.uncheckedNames) ? rec.uncheckedNames : [];
      const isExpanded = expandedHistIds.has(rec.id);
      const badgeLabel = rec.listType === 'tw' ? '🇹🇼 台灣' : '✈️ 出國';
      return `
        <article class="bg-white rounded-2xl border border-teal-100 p-4 shadow-xs space-y-2.5">
          <div class="flex flex-wrap items-start justify-between gap-2">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200">${badgeLabel}</span>
                <h4 class="text-sm font-extrabold text-slate-900">${escapeHtml(rec.title)}</h4>
              </div>
              <p class="text-[11px] text-slate-500 mt-1">
                ${formatDate(rec.date)} · 帶了 <span class="font-bold text-teal-700">${checked.length}</span> / ${checked.length + unchecked.length} 項
                ${rec.note ? ` · ${escapeHtml(rec.note)}` : ''}
              </p>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" data-c-hist-apply="${escapeHtml(rec.id)}" class="px-2.5 py-1 rounded-lg text-[11px] font-bold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 transition-colors">
                套用勾選
              </button>
              <button type="button" data-c-hist-toggle="${escapeHtml(rec.id)}" class="px-2.5 py-1 rounded-lg text-[11px] font-bold text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors">
                ${isExpanded ? '收合' : '展開明細'}
              </button>
              <button type="button" data-c-hist-del="${escapeHtml(rec.id)}" class="c-icon-btn danger" title="刪除紀錄">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14H6L5 6"></path></svg>
              </button>
            </div>
          </div>
          ${isExpanded ? `
            <div class="pt-2 border-t border-slate-100 space-y-2">
              <div>
                <p class="text-[11px] font-bold text-teal-800 mb-1.5">✅ 這次有帶（${checked.length}）</p>
                <div class="flex flex-wrap gap-1.5">
                  ${checked.length > 0
                    ? checked.map(n => `<span class="c-hist-chip">${escapeHtml(n)}</span>`).join('')
                    : '<span class="text-[11px] text-slate-400">無勾選項目</span>'}
                </div>
              </div>
              ${unchecked.length > 0 ? `
                <div>
                  <p class="text-[11px] font-bold text-slate-500 mb-1.5">⬜ 沒帶到（${unchecked.length}）</p>
                  <div class="flex flex-wrap gap-1.5">
                    ${unchecked.map(n => `<span class="c-hist-chip missed">${escapeHtml(n)}</span>`).join('')}
                  </div>
                </div>
              ` : ''}
            </div>
          ` : ''}
        </article>
      `;
    }).join('');
  }

  // 事件：切換雙清單
  document.querySelectorAll('[data-c-list]').forEach(btn => {
    btn.addEventListener('click', () => {
      currentList = btn.dataset.cList;
      render();
    });
  });

  // 事件：篩選項目
  document.querySelectorAll('[data-c-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.cFilter;
      document.querySelectorAll('[data-c-filter]').forEach(b => b.classList.toggle('active', b === btn));
      render();
    });
  });

  // 事件：篩選歷史紀錄
  document.querySelectorAll('[data-c-hist]').forEach(btn => {
    btn.addEventListener('click', () => {
      histFilter = btn.dataset.cHist;
      document.querySelectorAll('[data-c-hist]').forEach(b => b.classList.toggle('active', b === btn));
      renderHistory();
    });
  });

  // 事件：清單內互動（勾選／編輯／刪除）
  elCategories.addEventListener('click', (e) => {
    const editBtn = e.target.closest('[data-c-edit]');
    if (editBtn) {
      const id = editBtn.dataset.cEdit;
      const item = items[currentList].find(i => i.id === id);
      if (!item) return;
      editingId = id;
      editingList = currentList;
      itemModalTitle.textContent = '編輯清單項目';
      nameInput.value = item.name;
      listInput.value = currentList;
      catInput.value = item.cat;
      noteInput.value = item.note || '';
      itemModal.classList.remove('hidden');
      nameInput.focus();
      return;
    }

    const delBtn = e.target.closest('[data-c-del]');
    if (delBtn) {
      const id = delBtn.dataset.cDel;
      const item = items[currentList].find(i => i.id === id);
      if (!item) return;
      if (confirm(`確定要刪除「${item.name}」嗎？`)) {
        items[currentList] = items[currentList].filter(i => i.id !== id);
        saveItems();
        render();
        showToast('已刪除項目');
      }
      return;
    }

    const toggleEl = e.target.closest('[data-c-toggle]');
    if (toggleEl) {
      const id = toggleEl.dataset.cToggle;
      const item = items[currentList].find(i => i.id === id);
      if (!item) return;
      item.checked = !item.checked;
      saveItems();
      render();
    }
  });

  // 事件：歷史紀錄操作
  elHistoryList.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('[data-c-hist-toggle]');
    if (toggleBtn) {
      const id = toggleBtn.dataset.cHistToggle;
      if (expandedHistIds.has(id)) expandedHistIds.delete(id);
      else expandedHistIds.add(id);
      renderHistory();
      return;
    }

    const applyBtn = e.target.closest('[data-c-hist-apply]');
    if (applyBtn) {
      const id = applyBtn.dataset.cHistApply;
      const rec = history.find(h => h.id === id);
      if (!rec) return;
      const targetList = rec.listType;
      const label = targetList === 'tw' ? '台灣清單' : '出國清單';
      if (!confirm(`要把「${rec.title}」當時帶的勾選套用到${label}嗎？`)) return;
      const set = new Set(rec.checkedNames || []);
      items[targetList].forEach(it => {
        it.checked = set.has(it.name);
      });
      currentList = targetList;
      saveItems();
      render();
      showToast(`已套用「${rec.title}」的勾選`);
      return;
    }

    const delBtn = e.target.closest('[data-c-hist-del]');
    if (delBtn) {
      const id = delBtn.dataset.cHistDel;
      const rec = history.find(h => h.id === id);
      if (!rec) return;
      if (confirm(`確定要刪除歷史紀錄「${rec.title}」嗎？`)) {
        history = history.filter(h => h.id !== id);
        expandedHistIds.delete(id);
        saveHistory();
        render();
        showToast('已刪除紀錄');
      }
    }
  });

  // 跳轉歷史紀錄
  document.getElementById('c-jumpHistoryBtn').addEventListener('click', () => {
    const latest = getLatestSnapshot(currentList);
    if (latest) expandedHistIds.add(latest.id);
    renderHistory();
    elHistorySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // 新增項目 Modal
  function openAddModal() {
    editingId = null;
    editingList = null;
    itemModalTitle.textContent = '新增清單項目';
    nameInput.value = '';
    listInput.value = currentList;
    catInput.value = 'shinee';
    noteInput.value = '';
    itemModal.classList.remove('hidden');
    nameInput.focus();
  }

  function closeItemModal() {
    itemModal.classList.add('hidden');
  }

  document.getElementById('c-openAddBtn').addEventListener('click', openAddModal);
  document.getElementById('c-closeItemModalBtn').addEventListener('click', closeItemModal);
  document.getElementById('c-cancelItemBtn').addEventListener('click', closeItemModal);
  itemModal.addEventListener('click', (e) => {
    if (e.target === itemModal) closeItemModal();
  });

  itemForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    if (!name) return;
    const targetList = listInput.value;
    const cat = catInput.value;
    const note = noteInput.value.trim();

    if (editingId && editingList) {
      const idx = items[editingList].findIndex(i => i.id === editingId);
      if (idx !== -1) {
        const prevChecked = items[editingList][idx].checked;
        if (targetList === editingList) {
          items[editingList][idx] = { id: editingId, cat, name, note, checked: prevChecked };
        } else {
          items[editingList].splice(idx, 1);
          items[targetList].push({ id: editingId, cat, name, note, checked: prevChecked });
        }
      }
      showToast('已更新項目');
    } else {
      const newId = `${targetList}_${Date.now()}`;
      items[targetList].push({ id: newId, cat, name, note, checked: false });
      currentList = targetList;
      showToast('已新增項目');
    }

    saveItems();
    closeItemModal();
    render();
  });

  // 儲存這次紀錄 Modal
  function openSaveModal() {
    const active = items[currentList];
    const done = active.filter(i => i.checked).length;
    const undone = active.length - done;
    const listName = currentList === 'tw' ? '台灣清單' : '出國清單';
    saveSummary.textContent = `${listName}：共勾選 ${done} 項有帶、${undone} 項未勾選`;
    tripTitleInput.value = '';
    tripNoteInput.value = '';
    tripTitleInput.placeholder = currentList === 'tw' ? '例如：2026 台北演唱會' : '例如：2026 首爾巡禮';
    saveModal.classList.remove('hidden');
    tripTitleInput.focus();
  }

  function closeSaveModal() {
    saveModal.classList.add('hidden');
  }

  document.getElementById('c-openSaveBtn').addEventListener('click', openSaveModal);
  document.getElementById('c-closeSaveModalBtn').addEventListener('click', closeSaveModal);
  document.getElementById('c-cancelSaveBtn').addEventListener('click', closeSaveModal);
  saveModal.addEventListener('click', (e) => {
    if (e.target === saveModal) closeSaveModal();
  });

  saveForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = tripTitleInput.value.trim();
    if (!title) return;
    const note = tripNoteInput.value.trim();
    const active = items[currentList];
    const checkedNames = active.filter(i => i.checked).map(i => i.name);
    const uncheckedNames = active.filter(i => !i.checked).map(i => i.name);

    const record = {
      id: `hist_${Date.now()}`,
      listType: currentList,
      title,
      note,
      date: new Date().toISOString(),
      checkedNames,
      uncheckedNames
    };
    history.unshift(record);
    expandedHistIds.add(record.id);
    saveHistory();
    closeSaveModal();
    render();
    showToast(`已儲存「${title}」`);
  });

  // 全部取消勾選
  document.getElementById('c-uncheckAllBtn').addEventListener('click', () => {
    const label = currentList === 'tw' ? '台灣清單' : '出國清單';
    if (!confirm(`確定要把「${label}」全部取消勾選嗎？\n（建議先按「儲存這次紀錄」保留上次帶了什麼）`)) return;
    items[currentList].forEach(i => { i.checked = false; });
    saveItems();
    render();
    showToast('已全部取消勾選');
  });

  // 恢復預設
  document.getElementById('c-resetDefaultBtn').addEventListener('click', () => {
    const label = currentList === 'tw' ? '台灣清單' : '出國清單';
    if (!confirm(`要把「${label}」恢復成預設項目嗎？（不會刪除歷史紀錄）`)) return;
    items[currentList] = clone(DEFAULT_ITEMS[currentList]);
    saveItems();
    render();
    showToast(`已恢復「${label}」預設項目`);
  });

  // 複製清單文字
  document.getElementById('c-copyBtn').addEventListener('click', async () => {
    const label = currentList === 'tw' ? '🇹🇼 台灣行前清單' : '✈️ 出國行前清單';
    const active = items[currentList];
    const lines = [label];
    CATEGORIES.forEach(cat => {
      const catItems = active.filter(i => i.cat === cat.id);
      if (catItems.length === 0) return;
      lines.push('');
      lines.push(cat.label);
      catItems.forEach(it => {
        lines.push(`${it.checked ? '☑' : '☐'} ${it.name}${it.note ? `（${it.note}）` : ''}`);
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

  render();
})();