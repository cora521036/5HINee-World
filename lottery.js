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

  function downloadLotIcs(title, dateStr, label) {
    if (!dateStr) return;
    const d = String(dateStr).replace(/-/g, '');
    const dt = new Date(dateStr + 'T00:00:00');
    dt.setDate(dt.getDate() + 1);
    const nextD = `${dt.getFullYear()}${String(dt.getMonth()+1).padStart(2,'0')}${String(dt.getDate()).padStart(2,'0')}`;
    const summary = `${label}：${title || '簽售／抽選'}`.replace(/[\r\n]+/g, ' ');
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//5HINee World//ZH-HANT',
      'BEGIN:VEVENT',
      `UID:lot-${Date.now()}@5hineeworld`,
      `DTSTART;VALUE=DATE:${d}`,
      `DTEND;VALUE=DATE:${nextD}`,
      `SUMMARY:${summary}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${label}-${(title || 'lottery').replace(/[\\/:*?"<>|]/g, '_')}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    showToast(`已匯出「${label}」到行事曆`);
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
            <div class="flex items-center gap-1 shrink-0"><button type="button" data-lt-to-cal="${esc(item.id)}" class="px-2 py-1 rounded-lg text-[11px] font-bold text-teal-800 bg-teal-50 border border-teal-200 hover:bg-teal-100 cursor-pointer" title="直接加入 Hub 行事曆">＋行事曆</button><button type="button" data-lt-del="${esc(item.id)}" class="px-2 py-1 rounded-lg text-[11px] font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 cursor-pointer">刪除</button></div>
          </div>
          <div class="flex flex-wrap gap-2 text-[11px] font-semibold text-teal-800">
            ${item.deadline ? `<span class="inline-flex items-center gap-1">🗓️ 截止 ${esc(item.deadline)}${dl ? `（${dl}）` : ''}<button type="button" data-lt-ics-dl="${esc(item.id)}" class="px-1.5 py-0.5 rounded-full text-[10px] bg-teal-50 border border-teal-200 cursor-pointer" title="截止日加入行事曆">📅</button></span>` : ''}
            ${item.announce ? `<span class="inline-flex items-center gap-1">📣 公布 ${esc(item.announce)}${an ? `（${an}）` : ''}<button type="button" data-lt-ics-an="${esc(item.id)}" class="px-1.5 py-0.5 rounded-full text-[10px] bg-teal-50 border border-teal-200 cursor-pointer" title="開獎日加入行事曆">📅</button></span>` : ''}
          </div>
          ${item.note ? `<div class="text-xs text-slate-600 bg-slate-50 rounded-xl px-3 py-1.5">${esc(item.note)}</div>` : ''}
        </div>
      `;
    }).join('');
  }

  document.getElementById('lt-list').addEventListener('click', e => {
    const calBtn = e.target.closest('[data-lt-to-cal]');
    if (calBtn) {
      const it = items.find(x => x.id === calBtn.dataset.ltToCal);
      if (!it) return;
      const d = it.status === 'won' ? (it.announce || it.deadline) : (it.deadline || it.announce);
      if (!d) { showToast('請先填寫截止或公布日期'); return; }
      try {
        const list = JSON.parse(localStorage.getItem('shinee_calendar') || '[]') || [];
        const title = `${it.status === 'won' ? '🎉 [已中選] ' : ''}${it.title}`;
        if (!list.some(ev => ev.date === d && ev.title === title)) {
          list.push({ id: 'cal-' + Date.now(), date: d, type: '🎫 搶票', title, status: '⏳ 未開始', author: localStorage.getItem('shinee_current_user') || '訪客', tags: [] });
          localStorage.setItem('shinee_calendar', JSON.stringify(list));
          showToast('已加入 Hub 行事曆！');
        } else {
          showToast('行事曆已有相同行程');
        }
      } catch (err) { showToast('加入失敗'); }
      return;
    }
    const dlBtn = e.target.closest('[data-lt-ics-dl]');
    if (dlBtn) {
      const it = items.find(x => x.id === dlBtn.dataset.ltIcsDl);
      if (it) downloadLotIcs(it.title, it.deadline, '抽選截止');
      return;
    }
    const anBtn = e.target.closest('[data-lt-ics-an]');
    if (anBtn) {
      const it = items.find(x => x.id === anBtn.dataset.ltIcsAn);
      if (it) downloadLotIcs(it.title, it.announce, '抽選公布');
      return;
    }
  });
  document.getElementById('lt-filterBar').addEventListener('click', e => {
    const b = e.target.closest('[data-lt-filter]');
    if (!b) return;
    activeFilter = b.dataset.ltFilter;
    render();
  });
  document.getElementById('lt-form').addEventListener('submit', e => {
    e.preventDefault();
    const title = document.getElementById('lt-title').value.trim();
    if (!title) return;
    items.unshift({
      id: 'lot-' + Date.now(),
      title,
      type: document.getElementById('lt-type').value,
      deadline: document.getElementById('lt-deadline').value || '',
      announce: document.getElementById('lt-announce').value || '',
      qty: document.getElementById('lt-qty').value.trim(),
      status: document.getElementById('lt-status').value || 'prep',
      note: document.getElementById('lt-note').value.trim()
    });
    save();
    e.target.reset();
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
    const del = e.target.closest('[data-lt-del]');
    if (del) {
      const item = items.find(x => x.id === del.dataset.ltDel);
      if (!item || !confirm(`確定刪除「${item.title}」嗎？`)) return;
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
