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
    { name: '鮮明紅', hex: '#f87171' },
    { name: '豹紋／動物紋', hex: '#c89b6e', bg: 'radial-gradient(circle at 25% 30%, #3b2615 0 18%, transparent 20%), radial-gradient(circle at 72% 28%, #5c3a1e 0 16%, transparent 18%), radial-gradient(circle at 48% 72%, #3b2615 0 18%, transparent 20%), radial-gradient(circle at 80% 78%, #5c3a1e 0 14%, transparent 16%), #d8b282' },
    { name: '斑馬紋', hex: '#334155', bg: 'repeating-linear-gradient(125deg, #1e293b 0 3px, #f8fafc 3px 6px)' },
    { name: '牛仔', hex: '#4a6fa5', bg: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.12) 0 1px, transparent 1px 3px), linear-gradient(135deg, #3b5998, #6c8ec6)' },
    { name: '格紋', hex: '#94a3b8', bg: 'repeating-linear-gradient(0deg, rgba(15,23,42,0.28) 0 2px, transparent 2px 6px), repeating-linear-gradient(90deg, rgba(15,23,42,0.28) 0 2px, transparent 2px 6px), #e2e8f0' },
    { name: '條紋', hex: '#64748b', bg: 'repeating-linear-gradient(90deg, #1e293b 0 3px, #ffffff 3px 6px)' },
    { name: '閃亮／亮片', hex: '#cbd5e1', bg: 'linear-gradient(135deg, #fde68a 0%, #e0f2fe 35%, #f5d0fe 70%, #a7f3d0 100%)' }
  ];

  let outfits = loadOutfits();
  let statusFilter = 'all';
  let memberFilter = 'all';
  let activeView = 'cover';
  let activeOutfitId = '';
  let modalColors = [];
  let modalPhotoData = '';
  let quickPhotoData = '';
  let pendingConfirmAction = null;

  const el = {
    quickPhotoModal: document.getElementById('quickPhotoModal'),
    closeQuickModalBtn: document.getElementById('closeQuickModalBtn'),
    cancelQuickModalBtn: document.getElementById('cancelQuickModalBtn'),
    quickPhotoForm: document.getElementById('quickPhotoForm'),
    quickPreviewWrap: document.getElementById('quickPreviewWrap'),
    quickPreviewImg: document.getElementById('quickPreviewImg'),
    quickRemovePhotoBtn: document.getElementById('quickRemovePhotoBtn'),
    quickUploadLabel: document.getElementById('quickUploadLabel'),
    quickPhotoInput: document.getElementById('quickPhotoInput'),
    quickNotes: document.getElementById('quickNotes'),
    coverView: document.getElementById('coverView'),
    detailView: document.getElementById('detailView'),
    backToCoverBtn: document.getElementById('backToCoverBtn'),
    detailToggleStatusBtn: document.getElementById('detailToggleStatusBtn'),
    detailEditBtn: document.getElementById('detailEditBtn'),
    detailDeleteBtn: document.getElementById('detailDeleteBtn'),
    detailContent: document.getElementById('detailContent'),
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
    ofNotes: document.getElementById('ofNotes'),
    confirmModal: document.getElementById('confirmModal'),
    confirmTitle: document.getElementById('confirmTitle'),
    confirmMessage: document.getElementById('confirmMessage'),
    confirmCancelBtn: document.getElementById('confirmCancelBtn'),
    confirmOkBtn: document.getElementById('confirmOkBtn'),
    toastContainer: document.getElementById('toastContainer'),
    photoLightbox: document.getElementById('photoLightbox'),
    lightboxImg: document.getElementById('lightboxImg'),
    closeLightboxBtn: document.getElementById('closeLightboxBtn')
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

  let cloudSync = null;
  function getLocalStorageUsageMB() {
    try {
      let total = 0;
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i) || '';
        const v = localStorage.getItem(k) || '';
        total += k.length + v.length;
      }
      return (total * 2) / (1024 * 1024);
    } catch (e) { return 0; }
  }

  function saveOutfits(skipCloud = false) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(outfits));
      if (!skipCloud && cloudSync) cloudSync.schedulePush();
      if (!skipCloud) {
        const usedMB = getLocalStorageUsageMB();
        if (usedMB >= 4.0) {
          showToast(`提醒：本機空間已用約 ${usedMB.toFixed(1)} MB（上限約 5 MB），建議適時備份並清理舊照片`, 'info');
        }
      }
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

  function getSwatchBg(c) {
    if (!c) return '#79e5cb';
    if (c.bg) return c.bg;
    const preset = COLOR_PRESETS.find(p => p.name === c.name || (p.hex && c.hex && p.hex.toLowerCase() === c.hex.toLowerCase() && p.bg));
    if (preset && preset.bg) return preset.bg;
    return c.hex || '#79e5cb';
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
      `<button type="button" data-member-filter="all" class="dc-mem-tile-btn ${memberFilter === 'all' ? 'active' : ''}"><span>✨</span><span>全部</span></button>`,
      ...MEMBERS.map(m => {
        const short = m.key === 'SHINee' ? '團' : m.key;
        return `<button type="button" data-member-filter="${escapeHtml(m.key)}" class="dc-mem-tile-btn ${memberFilter === m.key ? 'active' : ''}"><span>${m.emoji}</span><span>${escapeHtml(short)}</span></button>`;
      })
    ];
    el.memberFilterRow.innerHTML = chips.join('');
  }

  function renderColorControls() {
    el.colorPresetGrid.innerHTML = COLOR_PRESETS.map(c => {
      const selected = modalColors.some(mc => mc.name === c.name || (!mc.bg && !c.bg && mc.hex.toLowerCase() === c.hex.toLowerCase()));
      return `
        <button type="button" data-toggle-color="${escapeHtml(c.hex)}" data-color-name="${escapeHtml(c.name)}" data-color-bg="${escapeHtml(c.bg || '')}" class="dc-swatch-btn ${selected ? 'selected' : ''}">
          <span class="w-3.5 h-3.5 rounded-full border border-slate-300/80 shrink-0" style="background:${escapeHtml(getSwatchBg(c))}"></span>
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
        <span class="w-3.5 h-3.5 rounded-full border border-slate-300" style="background:${escapeHtml(getSwatchBg(c))}"></span>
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
      el.photoUploadLabel.textContent = '更換穿搭照';
    } else {
      el.photoPreviewImg.src = '';
      el.photoPreviewWrap.classList.add('hidden');
      el.removePhotoBtn.classList.add('hidden');
      el.photoUploadLabel.textContent = '選擇穿搭照（會自動壓縮省空間）';
    }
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
    modalPhotoData = '';
    renderColorControls();
    renderPhotoPreview();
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
    modalPhotoData = outfit.photo || '';
    renderColorControls();
    renderPhotoPreview();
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
          const maxSide = 640;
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
          resolve(canvas.toDataURL('image/jpeg', 0.62));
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
    if (colors.length === 1) return getSwatchBg(colors[0]);
    const step = 100 / colors.length;
    const stops = colors.map((c, i) => `${c.hex} ${(i * step).toFixed(1)}% ${((i + 1) * step).toFixed(1)}%`);
    return `linear-gradient(90deg, ${stops.join(', ')})`;
  }

  function getStatusLabel(o) {
    if (!o) return '即將出發';
    if (o.status === 'done') return '已穿過';
    if (!o.date) return '即將出發';
    const n = new Date(); n.setHours(0, 0, 0, 0);
    const d = Math.round((new Date(o.date + 'T00:00:00') - n) / 86400000);
    return d > 0 ? `倒數 ${d} 天` : d === 0 ? '就是今天！' : '即將出發';
  }

  function renderDetail() {
    const o = outfits.find(x => x.id === activeOutfitId);
    if (!o) {
      activeView = 'cover';
      activeOutfitId = '';
      render();
      return;
    }
    const colors = Array.isArray(o.colors) ? o.colors : [];
    const isDone = o.status === 'done';
    el.detailToggleStatusBtn.textContent = isDone ? '標為即將出發' : '標為已穿過';

    const visual = o.photo
      ? `<div class="relative bg-slate-100 overflow-hidden flex items-center justify-center">
           <img src="${o.photo}" data-zoom-photo="${escapeHtml(o.id)}" alt="${escapeHtml(o.title)}" title="點一下放大檢視" class="w-full max-h-[62vh] object-contain cursor-zoom-in" />
         </div>`
      : `<div class="h-36 flex items-end justify-between p-4" style="background:${buildSwatchBanner(colors)}">
           <span class="px-3 py-1 rounded-full bg-white/90 text-xs font-bold text-slate-700 shadow-xs">尚未上傳穿搭照</span>
         </div>`;

    el.detailContent.innerHTML = `
      ${visual}
      <div class="p-4 sm:p-5 space-y-4">
        <div class="space-y-1.5">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${isDone ? 'bg-slate-100 text-slate-600' : 'bg-teal-100 text-teal-800'}">
              ${getStatusLabel(o)}
            </span>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
              ${getMemberEmoji(o.member)} ${escapeHtml(o.member || 'SHINee')}
            </span>
            ${o.date ? `<span class="text-xs font-semibold text-slate-500">${escapeHtml(formatDateDisplay(o.date))}</span>` : ''}
          </div>
          <h2 class="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">${escapeHtml(o.title)}</h2>
          ${o.theme ? `<p class="text-sm font-semibold text-teal-700">主題：${escapeHtml(o.theme)}</p>` : ''}
        </div>

        ${colors.length ? `
          <div class="space-y-1.5">
            <div class="text-xs font-bold text-teal-900">配色色票</div>
            <div class="flex flex-wrap items-center gap-1.5">
              ${colors.map(c => `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-50/70 border border-teal-200 text-xs font-bold text-slate-700"><span class="w-4 h-4 rounded-full border border-slate-300" style="background:${escapeHtml(getSwatchBg(c))}"></span>${escapeHtml(c.name || c.hex)}</span>`).join('')}
            </div>
          </div>` : ''}

        ${o.notes ? `
          <div class="space-y-1.5">
            <div class="text-xs font-bold text-teal-900">穿搭心得／小紀錄</div>
            <p class="text-sm leading-relaxed text-slate-700 bg-slate-50 border border-slate-100 rounded-2xl px-3.5 py-3 whitespace-pre-wrap">${escapeHtml(o.notes)}</p>
          </div>` : ''}

        <div class="pt-1">
          <button type="button" id="detailInlineEditBtn" class="w-full py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 shadow-xs cursor-pointer">
            ${o.photo ? '更換照片／編輯心得' : '上傳穿搭照／寫心得'}
          </button>
        </div>
      </div>`;

    const inlineEdit = document.getElementById('detailInlineEditBtn');
    if (inlineEdit) inlineEdit.addEventListener('click', () => openQuickPhotoModal(o));
    if (window.lucide) window.lucide.createIcons();
  }

  function render() {
    el.coverView.classList.toggle('hidden', activeView !== 'cover');
    el.detailView.classList.toggle('hidden', activeView !== 'detail');
    if (activeView === 'detail') {
      renderDetail();
      return;
    }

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
        const n = s => { const m = String(s||'').match(/^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})/); return m ? Number(m[1])*10000+Number(m[2])*100+Number(m[3]) : 0; }; return n(b.date) - n(a.date);
      });

    if (!filtered.length) {
      el.outfitGrid.innerHTML = '';
      el.emptyState.classList.remove('hidden');
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    el.emptyState.classList.add('hidden');
    el.outfitGrid.innerHTML = filtered.map(o => {
      const colors = Array.isArray(o.colors) ? o.colors : [];
      const isDone = o.status === 'done';

      const statusText = getStatusLabel(o);
      const shortDate = o.date ? formatDateDisplay(o.date).slice(2) : '';
      const dotsHtml = colors.length
        ? `<div class="dc-swatch-dots">${colors.map(c => `<span class="dc-dot" title="${escapeHtml(c.name || c.hex)}" style="background:${escapeHtml(getSwatchBg(c))}"></span>`).join('')}</div>`
        : '';
      const visual = o.photo
        ? `<div class="dc-thumb">
             <span class="dc-corner-badge ${isDone ? 'done' : ''}">${escapeHtml(statusText)}</span>
             <img src="${o.photo}" alt="${escapeHtml(o.title)}" loading="lazy" />
             ${dotsHtml}
           </div>`
        : `<div class="dc-thumb" style="background:${buildSwatchBanner(colors)}">
             <span class="dc-corner-badge ${isDone ? 'done' : ''}">${escapeHtml(statusText)}</span>
             ${dotsHtml}
           </div>`;

      return `
        <article data-open-outfit="${escapeHtml(o.id)}" class="dc-tile">
          ${visual}
          <div class="dc-tile-body">
            <div class="dc-tile-title">${escapeHtml(o.title)}</div>
            <div class="dc-tile-meta">
              <span>${escapeHtml(shortDate || '未設日期')}</span>
              <span>${escapeHtml(o.member || 'SHINee')}</span>
            </div>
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
    const bg = btn.dataset.colorBg || '';
    const idx = modalColors.findIndex(c => c.name === name || (!c.bg && !bg && c.hex.toLowerCase() === hex.toLowerCase()));
    if (idx >= 0) {
      modalColors.splice(idx, 1);
    } else {
      if (modalColors.length >= 5) {
        showToast('最多選擇 5 個配色喔', 'info');
        return;
      }
      modalColors.push(bg ? { name, hex, bg } : { name, hex });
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

  el.outfitForm.addEventListener('submit', e => {
    e.preventDefault();
    const title = el.ofTitle.value.trim();
    if (!title) {
      showToast('請輸入場次／活動名稱', 'error');
      return;
    }

    const record = {
      id: el.editOutfitId.value || `dc-${Date.now()}`,
      title,
      date: el.ofDate.value || '',
      status: el.ofStatus.value || 'upcoming',
      member: el.ofMember.value || 'SHINee',
      theme: el.ofTheme.value.trim(),
      colors: modalColors.slice(0, 5),
      photo: modalPhotoData || '',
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

  if (el.photoLightbox) {
    el.photoLightbox.addEventListener('click', e => {
      if (e.target.dataset.closeModal === 'photoLightbox') el.photoLightbox.classList.add('hidden');
    });
  }
  if (el.closeLightboxBtn) {
    el.closeLightboxBtn.addEventListener('click', () => el.photoLightbox.classList.add('hidden'));
  }

  el.backToCoverBtn.addEventListener('click', () => {
    activeView = 'cover';
    activeOutfitId = '';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  el.detailToggleStatusBtn.addEventListener('click', () => {
    const outfit = outfits.find(o => o.id === activeOutfitId);
    if (!outfit) return;
    outfit.status = outfit.status === 'done' ? 'upcoming' : 'done';
    saveOutfits();
    render();
    showToast(outfit.status === 'done' ? '已標記為穿過' : '已標記為即將出發');
  });

  el.detailEditBtn.addEventListener('click', () => {
    const outfit = outfits.find(o => o.id === activeOutfitId);
    if (outfit) openEditModal(outfit);
  });

  el.detailDeleteBtn.addEventListener('click', () => {
    const outfit = outfits.find(o => o.id === activeOutfitId);
    if (!outfit) return;
    openConfirm('刪除穿搭紀錄', `確定要刪除「${outfit.title}」的 Dress Code 紀錄嗎？`, () => {
      outfits = outfits.filter(o => o.id !== outfit.id);
      activeView = 'cover';
      activeOutfitId = '';
      saveOutfits();
      render();
      showToast('已刪除穿搭紀錄', 'info');
    });
  });

  el.detailContent.addEventListener('click', e => {
    const zoomImg = e.target.closest('[data-zoom-photo]');
    if (zoomImg && el.photoLightbox && el.lightboxImg) {
      const outfit = outfits.find(o => o.id === zoomImg.dataset.zoomPhoto);
      if (outfit && outfit.photo) {
        el.lightboxImg.src = outfit.photo;
        el.photoLightbox.classList.remove('hidden');
      }
    }
  });

  el.outfitGrid.addEventListener('click', e => {
    const card = e.target.closest('[data-open-outfit]');
    if (!card) return;
    activeOutfitId = card.dataset.openOutfit;
    activeView = 'detail';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  function renderQuickPreview() {
    if (quickPhotoData) {
      el.quickPreviewImg.src = quickPhotoData;
      el.quickPreviewWrap.classList.remove('hidden');
      el.quickRemovePhotoBtn.classList.remove('hidden');
      el.quickUploadLabel.textContent = '更換穿搭照';
    } else {
      el.quickPreviewImg.src = '';
      el.quickPreviewWrap.classList.add('hidden');
      el.quickRemovePhotoBtn.classList.add('hidden');
      el.quickUploadLabel.textContent = '選擇穿搭照（自動壓縮）';
    }
  }

  function openQuickPhotoModal(outfit) {
    if (!outfit) return;
    quickPhotoData = outfit.photo || '';
    el.quickNotes.value = outfit.notes || '';
    renderQuickPreview();
    el.quickPhotoModal.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
  }

  function closeQuickPhotoModal() {
    el.quickPhotoModal.classList.add('hidden');
  }

  el.closeQuickModalBtn.addEventListener('click', closeQuickPhotoModal);
  el.cancelQuickModalBtn.addEventListener('click', closeQuickPhotoModal);
  el.quickPhotoModal.addEventListener('click', e => {
    if (e.target.dataset.closeModal === 'quickPhotoModal') closeQuickPhotoModal();
  });
  el.quickRemovePhotoBtn.addEventListener('click', () => {
    quickPhotoData = '';
    renderQuickPreview();
  });
  el.quickPhotoInput.addEventListener('change', async e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      quickPhotoData = await compressImage(file);
      renderQuickPreview();
      showToast('已壓縮並載入照片');
    } catch (err) {
      showToast('照片讀取失敗，請換一張試試', 'error');
    } finally {
      el.quickPhotoInput.value = '';
    }
  });
  el.quickPhotoForm.addEventListener('submit', e => {
    e.preventDefault();
    const outfit = outfits.find(o => o.id === activeOutfitId);
    if (!outfit) return;
    const prevPhoto = outfit.photo;
    const prevNotes = outfit.notes;
    outfit.photo = quickPhotoData || '';
    outfit.notes = el.quickNotes.value.trim();
    if (!saveOutfits()) {
      outfit.photo = prevPhoto;
      outfit.notes = prevNotes;
      return;
    }
    closeQuickPhotoModal();
    render();
    showToast('已儲存照片與心得！');
  });

  renderMemberSelect();
  render();
  if (window.ShineeSync) {
    cloudSync = window.ShineeSync.create({
      moduleName: 'dresscode',
      mountSelector: 'main',
      getData: () => outfits,
      applyData: (cloud) => {
        if (Array.isArray(cloud)) {
          outfits = cloud;
          saveOutfits(true);
          render();
        }
      }
    });
  }
})();
