(function () {
  const LOT_KEY = 'shinee_lottery_v1';
  const STATUS_META = {
    prep: { label: '📝 準備中', cls: 'bg-slate-100 text-slate-700' },
    applied: { label: '⏳ 已申請', cls: 'bg-amber-100 text-amber-800' },
    won: { label: '🎉 已中選', cls: 'bg-emerald-100 text-emerald-800' },
    lost: { label: '😢 落選', cls: 'bg-rose-100 text-rose-700' }
  };
  const STATUS_ORDER = ['prep', 'applied', 'won', 'lost'];

  let items = [];
  let activeFilter = 'all';
  let cloudSync = null;

  try {
    const raw = localStorage.getItem(LOT_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (Array.isArray(p)) items = p;
    }
  } catch (e) {}

  function save(skipCloud = false) {
    try { localStorage.setItem(LOT_KEY, JSON.stringify(items)); } catch (e) {}
    if (!skipCloud && cloudSync) cloudSync.schedulePush();
  }
  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function showToast(msg) {
    const el = document.getElementById('lt-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.add('hidden'), 1800);
  }
  function countdownTag(dateStr, prefix) {
    if (!dateStr) return '';
    const now = new Date(); now.setHours(0, 0, 0, 0);
    const diff = Math.round((new Date(dateStr + 'T00:00:00') - now) / 86400000);
    if (diff > 0) return `${prefix}倒數 ${diff} 天`;
    if (diff === 0) return `${prefix}就是今天！`;
    return `${prefix}已過`;
  }


  function _dateNum(s) {
    const m = String(s || '').trim().match(/^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})/);
    if (!m) return 0;
    return Number(m[1]) * 10000 + Number(m[2]) * 100 + Number(m[3]);
  }

  function render() {
    document.getElementById('lt-statTotal').textContent = items.length;
    document.getElementById('lt-statWait').textContent = items.filter(x => x.status === 'applied').length;
    document.getElementById('lt-statWon').textContent = items.filter(x => x.status === 'won').length;
    document.querySelectorAll('[data-lt-filter]').forEach(b => b.classList.toggle('active', b.dataset.ltFilter === activeFilter));

    const filtered = items.filter(x => activeFilter === 'all' || x.status === activeFilter).sort((a, b) => (_dateNum(b.deadline || b.announce) - _dateNum(a.deadline || a.announce)) || String(b.id || '').localeCompare(String(a.id || '')));
    const listEl = document.getElementById('lt-list');
    const emptyEl = document.getElementById('lt-empty');
    if (!filtered.length) {
      listEl.innerHTML = '';
      emptyEl.classList.remove('hidden');
      return;
    }
    emptyEl.classList.add('hidden');
    listEl.innerHTML = filtered.map(item => {
      const meta = STATUS_META[item.status] || STATUS_META.prep;
      const dl = countdownTag(item.deadline, '截止 ');
      const an = countdownTag(item.announce, '開獎 ');
      return `
        <div class="lt-card space-y-2">
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-1.5 mb-1">
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-50 text-teal-800 border border-teal-200">${esc(item.type)}</span>
                <button type="button" data-lt-cycle="${esc(item.id)}" class="px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer ${meta.cls}" title="點一下切換狀態">${meta.label}</button>
                ${item.qty ? `<span class="text-[11px] font-bold text-slate-600">${esc(item.qty)}</span>` : ''}
              </div>
              <div class="text-sm font-extrabold text-slate-900 break-words">${esc(item.title)}</div>
            </div>
            <div class="flex items-center gap-1 shrink-0 flex-wrap justify-end"><button type="button" data-lt-edit="${esc(item.id)}" class="px-2 py-1 rounded-lg text-[11px] font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 cursor-pointer" title="修改此筆紀錄">編輯</button><button type="button" data-lt-to-cal="${esc(item.id)}" class="px-2 py-1 rounded-lg text-[11px] font-bold text-teal-800 bg-teal-50 border border-teal-200 hover:bg-teal-100 cursor-pointer" title="直接加入 Hub 行事曆">＋行事曆</button><button type="button" data-lt-del="${esc(item.id)}" class="px-2 py-1 rounded-lg text-[11px] font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 cursor-pointer">刪除</button></div>
          </div>
          <div class="flex flex-wrap gap-2 text-[11px] font-semibold text-teal-800">
            ${item.deadline ? `<span class="inline-flex items-center gap-1">🗓️ 截止 ${esc(item.deadline)}${dl ? `（${dl}）` : ''}</span>` : ''}
            ${item.announce ? `<span class="inline-flex items-center gap-1">📣 公布 ${esc(item.announce)}${an ? `（${an}）` : ''}</span>` : ''}
          </div>
          ${item.note ? `<div class="text-xs text-slate-600 bg-slate-50 rounded-xl px-3 py-1.5">${esc(item.note)}</div>` : ''}
        </div>
      `;
    }).join('');
  }

  const CAL_CLOUD_URL = 'https://fanchant-80108-default-rtdb.firebaseio.com/wallet/calendar.json';
  document.getElementById('lt-list').addEventListener('click', async e => {
    const calBtn = e.target.closest('[data-lt-to-cal]');
    if (calBtn) {
      const it = items.find(x => x.id === calBtn.dataset.ltToCal);
      if (!it) return;
      const d = it.status === 'won' ? (it.announce || it.deadline) : (it.deadline || it.announce);
      if (!d) { showToast('請先填寫截止或公布日期'); return; }
      calBtn.disabled = true;
      const title = `${it.status === 'won' ? '🎉 [已中選] ' : ''}${it.title}`;
      const author = localStorage.getItem('shinee_current_user') || '訪客';
      let list = [];
      let cloudReady = false;
      try {
        const res = await fetch(CAL_CLOUD_URL);
        if (res.ok) {
          const cData = await res.json();
          if (Array.isArray(cData)) list = cData;
          else if (cData && Array.isArray(cData.events)) list = cData.events;
          cloudReady = true;
        }
      } catch (err) {}
      if (!cloudReady) {
        try { list = JSON.parse(localStorage.getItem('shinee_calendar') || '[]') || []; } catch (err) { list = []; }
      }
      if (list.some(ev => ev && ev.date === d && ev.title === title)) {
        showToast('共用行事曆已有相同行程');
        calBtn.disabled = false;
        return;
      }
      const newEv = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        date: d,
        endDate: '',
        type: '🎫 搶票',
        title,
        status: '⏳ 未開始',
        author,
        startTime: '',
        endTime: '',
        tags: [],
        manualStatus: false
      };
      list.push(newEv);
      try { localStorage.setItem('shinee_calendar', JSON.stringify(list)); } catch (err) {}
      if (cloudReady) {
        try {
          const putRes = await fetch(CAL_CLOUD_URL, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(list)
          });
          if (putRes.ok) showToast('已加入共用行事曆並同步！');
          else showToast('已存本機，雲端寫入失敗');
        } catch (err) {
          showToast('已存本機（目前離線）');
        }
      } else {
        showToast('已存本機（目前離線，稍後再同步）');
      }
      calBtn.disabled = false;
      return;
    }
  });
  document.getElementById('lt-filterBar').addEventListener('click', e => {
    const b = e.target.closest('[data-lt-filter]');
    if (!b) return;
    activeFilter = b.dataset.ltFilter;
    render();
  });
  function resetEditMode() {
    const form = document.getElementById('lt-form');
    document.getElementById('lt-edit-id').value = '';
    document.getElementById('lt-form-title').textContent = '＋ 新增簽售／抽選／應募';
    document.getElementById('lt-submit-btn').textContent = '加入紀錄';
    document.getElementById('lt-cancel-btn').classList.add('hidden');
    form.classList.remove('ring-2', 'ring-teal-300');
    form.reset();
  }
  function startEdit(item) {
    const form = document.getElementById('lt-form');
    document.getElementById('lt-edit-id').value = item.id;
    document.getElementById('lt-title').value = item.title || '';
    document.getElementById('lt-type').value = item.type || '🎟️ 演唱會福利抽選';
    document.getElementById('lt-deadline').value = item.deadline || '';
    document.getElementById('lt-announce').value = item.announce || '';
    document.getElementById('lt-qty').value = item.qty || '';
    document.getElementById('lt-status').value = item.status || 'prep';
    document.getElementById('lt-note').value = item.note || '';
    document.getElementById('lt-form-title').textContent = '✏️ 編輯簽售／抽選／應募';
    document.getElementById('lt-submit-btn').textContent = '儲存修改';
    document.getElementById('lt-cancel-btn').classList.remove('hidden');
    form.classList.add('ring-2', 'ring-teal-300');
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => { document.getElementById('lt-announce').focus(); }, 250);
  }
  document.getElementById('lt-cancel-btn').addEventListener('click', resetEditMode);

  document.getElementById('lt-form').addEventListener('submit', e => {
    e.preventDefault();
    const title = document.getElementById('lt-title').value.trim();
    if (!title) return;
    const editId = document.getElementById('lt-edit-id').value;
    const payload = {
      title,
      type: document.getElementById('lt-type').value,
      deadline: document.getElementById('lt-deadline').value || '',
      announce: document.getElementById('lt-announce').value || '',
      qty: document.getElementById('lt-qty').value.trim(),
      status: document.getElementById('lt-status').value || 'prep',
      note: document.getElementById('lt-note').value.trim()
    };
    if (editId) {
      const idx = items.findIndex(x => x.id === editId);
      if (idx !== -1) {
        items[idx] = { ...items[idx], ...payload };
        save();
        resetEditMode();
        render();
        showToast('已儲存修改！');
        return;
      }
    }
    items.unshift({ id: 'lot-' + Date.now(), ...payload });
    save();
    resetEditMode();
    render();
    showToast('已加入紀錄！');
  });
  document.getElementById('lt-list').addEventListener('click', e => {
    const cyc = e.target.closest('[data-lt-cycle]');
    if (cyc) {
      const item = items.find(x => x.id === cyc.dataset.ltCycle);
      if (item) {
        item.status = STATUS_ORDER[(STATUS_ORDER.indexOf(item.status) + 1) % STATUS_ORDER.length];
        save();
        render();
      }
      return;
    }
    const ed = e.target.closest('[data-lt-edit]');
    if (ed) {
      const item = items.find(x => x.id === ed.dataset.ltEdit);
      if (item) startEdit(item);
      return;
    }
    const del = e.target.closest('[data-lt-del]');
    if (del) {
      const item = items.find(x => x.id === del.dataset.ltDel);
      if (!item || !confirm(`確定刪除「${item.title}」嗎？`)) return;
      if (document.getElementById('lt-edit-id').value === item.id) resetEditMode();
      items = items.filter(x => x.id !== item.id);
      save();
      render();
      showToast('已刪除紀錄');
    }
  });

  render();
  if (window.ShineeSync) {
    cloudSync = window.ShineeSync.create({
      moduleName: 'lottery',
      mountSelector: '#hub-lottery',
      getData: () => items,
      applyData: (cloud) => {
        if (Array.isArray(cloud)) {
          items = cloud;
          save(true);
          render();
        }
      }
    });
  }
})();
