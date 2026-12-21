(function () {
  const STORAGE_KEY = 'shinee_dresscode_v1';

  const MEMBERS = [
    { key: 'SHINee', emoji: '💎' },
    { key: '溫流', emoji: '🐰' },
    { key: '鐘鉉', emoji: '🐶' },
    { key: 'KEY', emoji: '🐹' },
    { key: '珉豪', emoji: '🐿️' },
    { key: '泰民', emoji: '🐥' }
  ];

  const COLOR_PRESETS = [
    { name: '珍珠湖水綠', hex: '#79e5cb' },
    { name: '奶油白', hex: '#f8fafc' },
    { name: '溫柔米', hex: '#ede2d2' },
    { name: '天空藍', hex: '#7dd3fc' },
    { name: '酷炫黑', hex: '#1e293b' },
    { name: '柔粉紅', hex: '#f9a8d4' },
    { name: '耀眼金', hex: '#facc15' },
    { name: '焦糖棕', hex: '#b45309' },
    { name: '皇家紫', hex: '#a78bfa' },
    { name: '鮮明紅', hex: '#f87171' }
  ];

  const DEFAULT_ITEMS = ['上衣', '下身', '鞋子', '包包（確認場館尺寸）', '手燈／應援物'];

  let outfits = loadOutfits();
  let statusFilter = 'all';
  let memberFilter = 'all';
  let modalColors = [];
  let modalItems = [];
  let modalPhotoData = '';
  let pendingConfirmAction = null;

  const el = {
    dcUpcomingCount: document.getElementById('dcUpcomingCount'),
    dcTotalCount: document.getElementById('dcTotalCount'),
    addOutfitBtn: document.getElementById('addOutfitBtn'),
    emptyAddBtn: document.getElementById('emptyAddBtn'),
    statusFilterBtns: document.querySelectorAll('[data-status-filter]'),
    memberFilterRow: document.getElementById('memberFilterRow'),
    outfitGrid: document.getElementById('outfitGrid'),
    emptyState: document.getElementById('emptyState'),
    outfitModal: document.getElementById('outfitModal'),
    outfitModalTitle: document.getElementById('outfitModalTitle'),
    closeOutfitModalBtn: document.getElementById('closeOutfitModalBtn'),
    cancelOutfitModalBtn: document.getElementById('cancelOutfitModalBtn'),
    outfitForm: document.getElementById('outfitForm'),
    editOutfitId: document.getElementById('editOutfitId'),
    ofTitle: document.getElementById('ofTitle'),
    ofDate: document.getElementById('ofDate'),
    ofStatus: document.getElementById('ofStatus'),
    ofMember: document.getElementById('ofMember'),
    ofTheme: document.getElementById('ofTheme'),
    customColorPicker: document.getElementById('customColorPicker'),
    addCustomColorBtn: document.getElementById('addCustomColorBtn'),
    colorPresetGrid: document.getElementById('colorPresetGrid'),
    selectedColorsRow: document.getElementById('selectedColorsRow'),
    ofPhotoInput: document.getElementById('ofPhotoInput'),
    photoPreviewWrap: document.getElementById('photoPreviewWrap'),
    photoPreviewImg: document.getElementById('photoPreviewImg'),
    removePhotoBtn: document.getElementById('removePhotoBtn'),
    photoUploadLabel: document.getElementById('photoUploadLabel'),
    addItemRowBtn: document.getElementById('addItemRowBtn'),
    itemRowsContainer: document.getElementById('itemRowsContainer'),
    ofNotes: document.getElementById('ofNotes'),
    confirmModal: document.getElementById('confirmModal'),
    confirmTitle: document.getElementById('confirmTitle'),
    confirmMessage: document.getElementById('confirmMessage'),
    confirmCancelBtn: document.getElementById('confirmCancelBtn'),
    confirmOkBtn: document.getElementById('confirmOkBtn'),
    toastContainer: document.getElementById('toastContainer')
  };

  function loadOutfits() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return [];
  }

  function saveOutfits() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(outfits));
      return true;
    } catch (e) {
      showToast('本機空間不足，建議移除較大的照片再試', 'error');
      return false;
    }
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getMemberEmoji(key) {
    const found = MEMBERS.find(m => m.key === key);
    return found ? found.emoji : '💎';
  }

  function formatDateDisplay(d) {
    if (!d) return '';
    return d.replace(/-/g, '/');
  }

  function showToast(msg, type = 'success') {
    const div = document.createElement('div');
    div.className = `dc-toast ${type === 'error' ? 'error' : type === 'info' ? 'info' : ''}`;
    div.textContent = msg;
    el.toastContainer.appendChild(div);
    setTimeout(() => div.remove(), 2400);
  }

  function openConfirm(title, message, onOk) {
    el.confirmTitle.textContent = title;
    el.confirmMessage.textContent = message;
    pendingConfirmAction = onOk;
    el.confirmModal.classList.remove('hidden');
  }

  function closeConfirm() {
    pendingConfirmAction = null;
    el.confirmModal.classList.add('hidden');
  }

  function renderMemberSelect() {
    el.ofMember.innerHTML = MEMBERS.map(m =>
      `<option value="${escapeHtml(m.key)}">${m.emoji} ${escapeHtml(m.key)}</option>`
    ).join('');
  }

  function renderMemberFilterRow() {
    const chips = [
      `<button type="button" data-member-filter="all" class="dc-member-chip ${memberFilter === 'all' ? 'active' : ''}">全部成員</button>`,
      ...MEMBERS.map(m =>
        `<button type="button" data-member-filter="${escapeHtml(m.key)}" class="dc-member-chip ${memberFilter === m.key ? 'active' : ''}">${m.emoji} ${escapeHtml(m.key)}</button>`
      )
    ];
    el.memberFilterRow.innerHTML = chips.join('');
  }

  function renderColorControls() {
    el.colorPresetGrid.innerHTML = COLOR_PRESETS.map(c => {
      const selected = modalColors.some(mc => mc.hex.toLowerCase() === c.hex.toLowerCase());
      return `
        <button type="button" data-toggle-color="${escapeHtml(c.hex)}" data-color-name="${escapeHtml(c.name)}" class="dc-swatch-btn ${selected ? 'selected' : ''}">
          <span class="w-3 h-3 rounded-full border border-slate-300/80 shrink-0" style="background:${escapeHtml(c.hex)}"></span>
          <span>${escapeHtml(c.name)}</span>
        </button>
      `;
    }).join('');

    if (!modalColors.length) {
      el.selectedColorsRow.innerHTML = '<span class="text-[11px] text-slate-400">尚未選擇配色</span>';
      return;
    }

    el.selectedColorsRow.innerHTML = modalColors.map((c, idx) => `
      <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-teal-200 text-[11px] font-bold text-slate-700">
        <span class="w-3 h-3 rounded-full border border-slate-300" style="background:${escapeHtml(c.hex)}"></span>
        <span>${escapeHtml(c.name || c.hex)}</span>
        <button type="button" data-remove-color="${idx}" class="text-slate-400 hover:text-rose-500 cursor-pointer ml-0.5">×</button>
      </span>
    `).join('');
  }

  function renderPhotoPreview() {
    if (modalPhotoData) {
      el.photoPreviewImg.src = modalPhotoData;
      el.photoPreviewWrap.classList.remove('hidden');
      el.removePhotoBtn.classList.remove('hidden');
      el.photoUploadLabel.textContent = '更換穿搭照片';
    } else {
      el.photoPreviewImg.src = '';
      el.photoPreviewWrap.classList.add('hidden');
      el.removePhotoBtn.classList.add('hidden');
      el.photoUploadLabel.textContent = '選擇照片（會自動壓縮省空間）';
    }
  }

  function renderItemRows() {
    if (!modalItems.length) {
      el.itemRowsContainer.innerHTML = '<p class="text-[11px] text-slate-400">點右上角「加一項」加入單品清單</p>';
      return;
    }
    el.itemRowsContainer.innerHTML = modalItems.map((item, idx) => `
      <div class="flex items-center gap-1.5">
        <input type="checkbox" data-item-done="${idx}" ${item.done ? 'checked' : ''} class="w-4 h-4 rounded text-teal-600 focus:ring-teal-500 border-slate-300 shrink-0" />
        <input type="text" data-item-text="${idx}" value="${escapeHtml(item.text)}" placeholder="單品名稱（例：珍珠綠髮夾）" class="flex-1 min-w-0 px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-teal-400" />
        <button type="button" data-remove-item="${idx}" title="刪除" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 cursor-pointer shrink-0">
          <i data-lucide="x" class="w-3.5 h-3.5"></i>
        </button>
      </div>
    `).join('');
    if (window.lucide) window.lucide.createIcons();
  }

  function openNewModal() {
    el.outfitModalTitle.textContent = '新增 Dress Code 穿搭';
    el.editOutfitId.value = '';
    el.ofTitle.value = '';
    el.ofDate.value = '';
    el.ofStatus.value = 'upcoming';
    el.ofMember.value = 'SHINee';
    el.ofTheme.value = '';
    el.ofNotes.value = '';
    modalColors = [{ name: '珍珠湖水綠', hex: '#79e5cb' }];
    modalItems = DEFAULT_ITEMS.map((text, idx) => ({ id: `i-${Date.now()}-${idx}`, text, done: false }));
    modalPhotoData = '';
    renderColorControls();
    renderPhotoPreview();
    renderItemRows();
    el.outfitModal.classList.remove('hidden');
  }

  function openEditModal(outfit) {
    el.outfitModalTitle.textContent = '編輯 Dress Code 穿搭';
    el.editOutfitId.value = outfit.id;
    el.ofTitle.value = outfit.title || '';
    el.ofDate.value = outfit.date || '';
    el.ofStatus.value = outfit.status || 'upcoming';
    el.ofMember.value = outfit.member || 'SHINee';
    el.ofTheme.value = outfit.theme || '';
    el.ofNotes.value = outfit.notes || '';
    modalColors = Array.isArray(outfit.colors) ? outfit.colors.map(c => ({ ...c })) : [];
    modalItems = Array.isArray(outfit.items) ? outfit.items.map(i => ({ ...i })) : [];
    modalPhotoData = outfit.photo || '';
    renderColorControls();
    renderPhotoPreview();
    renderItemRows();
    el.outfitModal.classList.remove('hidden');
  }

  function closeOutfitModal() {
    el.outfitModal.classList.add('hidden');
  }

  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('讀取照片失敗'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('無法解析圖片'));
        img.onload = () => {
          const maxSide = 720;
          let { width, height } = img;
          if (width > maxSide || height > maxSide) {
            const ratio = Math.min(maxSide / width, maxSide / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.72));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function buildSwatchBanner(colors) {
    if (!colors || !colors.length) {
      return 'linear-gradient(135deg, #c2f5e9, #e6faf5)';
    }
    if (colors.length === 1) return colors[0].hex;
    const step = 100 / colors.length;
    const stops = colors.map((c, i) => `${c.hex} ${(i * step).toFixed(1)}% ${((i + 1) * step).toFixed(1)}%`);
    return `linear-gradient(90deg, ${stops.join(', ')})`;
  }

  function render() {
    const upcomingCount = outfits.filter(o => o.status !== 'done').length;
    el.dcUpcomingCount.textContent = upcomingCount;
    el.dcTotalCount.textContent = outfits.length;

    el.statusFilterBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.statusFilter === statusFilter);
    });
    renderMemberFilterRow();

    const filtered = outfits
      .filter(o => statusFilter === 'all' || (o.status || 'upcoming') === statusFilter)
      .filter(o => memberFilter === 'all' || (o.member || 'SHINee') === memberFilter)
      .sort((a, b) => {
        const aDone = a.status === 'done' ? 1 : 0;
        const bDone = b.status === 'done' ? 1 : 0;
        if (aDone !== bDone) return aDone - bDone;
        return (a.date || '9999-99-99').localeCompare(b.date || '9999-99-99');
      });

    if (!filtered.length) {
      el.outfitGrid.innerHTML = '';
      el.emptyState.classList.remove('hidden');
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    el.emptyState.classList.add('hidden');
    el.outfitGrid.innerHTML = filtered.map(o => {
      const items = Array.isArray(o.items) ? o.items : [];
      const doneCount = items.filter(i => i.done).length;
      const pct = items.length ? Math.round((doneCount / items.length) * 100) : 0;
      const colors = Array.isArray(o.colors) ? o.colors : [];
      const isDone = o.status === 'done';

      const visual = o.photo
        ? `<div class="relative h-44 bg-slate-100 overflow-hidden">
             <img src="${o.photo}" alt="${escapeHtml(o.title)}" class="w-full h-full object-cover" />
             <div class="absolute bottom-2 left-2 flex items-center gap-1 bg-white/90 backdrop-blur px-2 py-1 rounded-full shadow-xs">
               ${colors.map(c => `<span class="w-3.5 h-3.5 rounded-full border border-slate-300" title="${escapeHtml(c.name || c.hex)}" style="background:${escapeHtml(c.hex)}"></span>`).join('')}
             </div>
           </div>`
        : `<div class="relative h-24 flex items-end justify-between p-3" style="background:${buildSwatchBanner(colors)}">
             <div class="flex flex-wrap items-center gap-1">
               ${colors.map(c => `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/90 text-[10px] font-bold text-slate-700 shadow-xs"><span class="w-2.5 h-2.5 rounded-full border border-slate-300" style="background:${escapeHtml(c.hex)}"></span>${escapeHtml(c.name || c.hex)}</span>`).join('')}
             </div>
           </div>`;

      return `
        <article class="bg-white rounded-3xl border border-teal-100 shadow-xs overflow-hidden flex flex-col">
          ${visual}
          <div class="p-3.5 space-y-2.5 flex-1 flex flex-col">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-1.5 mb-1">
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${isDone ? 'bg-slate-100 text-slate-600' : 'bg-teal-100 text-teal-800'}">
                    ${isDone ? '已穿過' : '即將出發'}
                  </span>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                    ${getMemberEmoji(o.member)} ${escapeHtml(o.member || 'SHINee')}
                  </span>
                  ${o.date ? `<span class="text-[11px] font-semibold text-slate-500">${escapeHtml(formatDateDisplay(o.date))}</span>` : ''}
                </div>
                <h2 class="text-sm font-extrabold text-slate-900 leading-snug">${escapeHtml(o.title)}</h2>
                ${o.theme ? `<p class="text-xs font-semibold text-teal-700 mt-0.5">主題：${escapeHtml(o.theme)}</p>` : ''}
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" data-edit-outfit="${escapeHtml(o.id)}" title="編輯" class="p-1.5 rounded-lg text-slate-400 hover:text-teal-700 hover:bg-teal-50 cursor-pointer">
                  <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
                </button>
                <button type="button" data-delete-outfit="${escapeHtml(o.id)}" title="刪除" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer">
                  <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                </button>
              </div>
            </div>

            ${items.length ? `
              <div class="space-y-1.5 pt-1">
                <div class="flex items-center justify-between text-[11px] font-bold text-slate-500">
                  <span>單品準備</span>
                  <span class="${doneCount === items.length ? 'text-emerald-600' : 'text-teal-700'}">${doneCount} / ${items.length}</span>
                </div>
                <div class="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div class="h-full rounded-full bg-teal-500 transition-all" style="width:${pct}%"></div>
                </div>
                <div class="space-y-1 pt-0.5">
                  ${items.map(i => `
                    <label class="flex items-center gap-2 text-xs cursor-pointer select-none ${i.done ? 'text-slate-400 line-through' : 'text-slate-700'}">
                      <input type="checkbox" data-toggle-outfit-item="${escapeHtml(o.id)}" data-item-id="${escapeHtml(i.id)}" ${i.done ? 'checked' : ''} class="w-4 h-4 rounded text-teal-600 focus:ring-teal-500 border-slate-300 shrink-0" />
                      <span>${escapeHtml(i.text)}</span>
                    </label>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            ${o.notes ? `<div class="mt-auto pt-2"><p class="text-[11px] leading-relaxed text-slate-600 bg-slate-50 border border-slate-100 rounded-xl px-2.5 py-2">${escapeHtml(o.notes)}</p></div>` : ''}
          </div>
        </article>
      `;
    }).join('');

    if (window.lucide) window.lucide.createIcons();
  }

  // 事件綁定
  el.addOutfitBtn.addEventListener('click', openNewModal);
  el.emptyAddBtn.addEventListener('click', openNewModal);
  el.closeOutfitModalBtn.addEventListener('click', closeOutfitModal);
  el.cancelOutfitModalBtn.addEventListener('click', closeOutfitModal);

  el.outfitModal.addEventListener('click', e => {
    if (e.target.dataset.closeModal === 'outfitModal') closeOutfitModal();
  });

  el.confirmModal.addEventListener('click', e => {
    if (e.target.dataset.closeModal === 'confirmModal') closeConfirm();
  });
  el.confirmCancelBtn.addEventListener('click', closeConfirm);
  el.confirmOkBtn.addEventListener('click', () => {
    const fn = pendingConfirmAction;
    closeConfirm();
    if (fn) fn();
  });

  el.statusFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      statusFilter = btn.dataset.statusFilter;
      render();
    });
  });

  el.memberFilterRow.addEventListener('click', e => {
    const btn = e.target.closest('[data-member-filter]');
    if (!btn) return;
    memberFilter = btn.dataset.memberFilter;
    render();
  });

  el.colorPresetGrid.addEventListener('click', e => {
    const btn = e.target.closest('[data-toggle-color]');
    if (!btn) return;
    const hex = btn.dataset.toggleColor;
    const name = btn.dataset.colorName;
    const idx = modalColors.findIndex(c => c.hex.toLowerCase() === hex.toLowerCase());
    if (idx >= 0) {
      modalColors.splice(idx, 1);
    } else {
      if (modalColors.length >= 5) {
        showToast('最多選擇 5 個配色喔', 'info');
        return;
      }
      modalColors.push({ name, hex });
    }
    renderColorControls();
  });

  el.selectedColorsRow.addEventListener('click', e => {
    const btn = e.target.closest('[data-remove-color]');
    if (!btn) return;
    modalColors.splice(Number(btn.dataset.removeColor), 1);
    renderColorControls();
  });

  el.addCustomColorBtn.addEventListener('click', () => {
    const hex = el.customColorPicker.value;
    if (modalColors.some(c => c.hex.toLowerCase() === hex.toLowerCase())) {
      showToast('這個顏色已經加過囉', 'info');
      return;
    }
    if (modalColors.length >= 5) {
      showToast('最多選擇 5 個配色喔', 'info');
      return;
    }
    modalColors.push({ name: hex.toUpperCase(), hex });
    renderColorControls();
  });

  el.ofPhotoInput.addEventListener('change', async e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      modalPhotoData = await compressImage(file);
      renderPhotoPreview();
      showToast('已壓縮並載入照片');
    } catch (err) {
      showToast('照片讀取失敗，請換一張試試', 'error');
    } finally {
      el.ofPhotoInput.value = '';
    }
  });

  el.removePhotoBtn.addEventListener('click', () => {
    modalPhotoData = '';
    renderPhotoPreview();
  });

  el.addItemRowBtn.addEventListener('click', () => {
    modalItems.push({ id: `i-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, text: '', done: false });
    renderItemRows();
  });

  el.itemRowsContainer.addEventListener('input', e => {
    if (e.target.dataset.itemText !== undefined) {
      modalItems[Number(e.target.dataset.itemText)].text = e.target.value;
    }
  });

  el.itemRowsContainer.addEventListener('change', e => {
    if (e.target.dataset.itemDone !== undefined) {
      modalItems[Number(e.target.dataset.itemDone)].done = e.target.checked;
    }
  });

  el.itemRowsContainer.addEventListener('click', e => {
    const btn = e.target.closest('[data-remove-item]');
    if (!btn) return;
    modalItems.splice(Number(btn.dataset.removeItem), 1);
    renderItemRows();
  });

  el.outfitForm.addEventListener('submit', e => {
    e.preventDefault();
    const title = el.ofTitle.value.trim();
    if (!title) {
      showToast('請輸入場次／活動名稱', 'error');
      return;
    }

    const cleanItems = modalItems
      .map(i => ({ id: i.id || `i-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, text: (i.text || '').trim(), done: Boolean(i.done) }))
      .filter(i => i.text);

    const record = {
      id: el.editOutfitId.value || `dc-${Date.now()}`,
      title,
      date: el.ofDate.value || '',
      status: el.ofStatus.value || 'upcoming',
      member: el.ofMember.value || 'SHINee',
      theme: el.ofTheme.value.trim(),
      colors: modalColors.slice(0, 5),
      photo: modalPhotoData || '',
      items: cleanItems,
      notes: el.ofNotes.value.trim()
    };

    const existingIdx = outfits.findIndex(o => o.id === record.id);
    const backup = [...outfits];
    if (existingIdx >= 0) {
      outfits[existingIdx] = record;
    } else {
      outfits.unshift(record);
    }

    if (!saveOutfits()) {
      outfits = backup;
      return;
    }
    closeOutfitModal();
    render();
    showToast(existingIdx >= 0 ? '已更新穿搭紀錄！' : '已新增穿搭紀錄！');
  });

  el.outfitGrid.addEventListener('change', e => {
    const cb = e.target.closest('[data-toggle-outfit-item]');
    if (!cb) return;
    const outfit = outfits.find(o => o.id === cb.dataset.toggleOutfitItem);
    if (!outfit || !Array.isArray(outfit.items)) return;
    const item = outfit.items.find(i => i.id === cb.dataset.itemId);
    if (!item) return;
    item.done = cb.checked;
    saveOutfits();
    render();
  });

  el.outfitGrid.addEventListener('click', e => {
    const editBtn = e.target.closest('[data-edit-outfit]');
    if (editBtn) {
      const outfit = outfits.find(o => o.id === editBtn.dataset.editOutfit);
      if (outfit) openEditModal(outfit);
      return;
    }
    const delBtn = e.target.closest('[data-delete-outfit]');
    if (delBtn) {
      const outfit = outfits.find(o => o.id === delBtn.dataset.deleteOutfit);
      if (!outfit) return;
      openConfirm('刪除穿搭紀錄', `確定要刪除「${outfit.title}」的 Dress Code 紀錄嗎？`, () => {
        outfits = outfits.filter(o => o.id !== outfit.id);
        saveOutfits();
        render();
        showToast('已刪除穿搭紀錄', 'info');
      });
    }
  });

  renderMemberSelect();
  render();
})();