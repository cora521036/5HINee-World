// ==================== 4. 聖地巡遊清單 ====================
    (function () {
      const P_KEY = 'shinee_pilgrimage_v1';
      let spots = [];
      try { const raw = localStorage.getItem(P_KEY); if (raw) spots = JSON.parse(raw) || []; } catch (e) {}

      const pList = document.getElementById('p-list');
      const pEmpty = document.getElementById('p-empty');
      const pModal = document.getElementById('p-modal');
      const pForm = document.getElementById('p-form');

      function esc(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
      function save() { try { localStorage.setItem(P_KEY, JSON.stringify(spots)); } catch (e) {} }

      function renderPilgrimage() {
        const q = (document.getElementById('p-searchInput').value || '').trim().toLowerCase();
        const mf = document.getElementById('p-memberFilter').value;
        document.getElementById('p-totalCount').textContent = spots.length;
        document.getElementById('p-visitedCount').textContent = spots.filter(s => s.visited).length;

        const filtered = spots.filter(s => {
          if (mf !== 'ALL' && s.member !== mf) return false;
          if (q && !`${s.name} ${s.area} ${s.note} ${s.member}`.toLowerCase().includes(q)) return false;
          return true;
        });

        if (!filtered.length) {
          pList.innerHTML = ''; pEmpty.classList.remove('hidden');
        } else {
          pEmpty.classList.add('hidden');
          pList.innerHTML = filtered.map(s => `
            <article class="rounded-2xl border p-4 transition-all ${s.visited ? 'bg-slate-50 border-slate-200 opacity-85' : 'bg-white border-teal-100 shadow-sm'}">
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0">
                  <div class="flex items-center gap-2 flex-wrap">
                    <h3 class="text-base font-bold ${s.visited ? 'line-through text-slate-500' : 'text-slate-900'}">${esc(s.name)}</h3>
                    <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-teal-100 text-teal-800">${esc(s.member)}</span>
                  </div>
                  ${s.area ? `<p class="text-xs text-slate-500 mt-1">📍 ${esc(s.area)}</p>` : ''}
                </div>
                <button type="button" data-p-act="delete" data-id="${esc(s.id)}" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
              </div>
              ${s.note ? `<p class="mt-2 text-xs text-slate-600 bg-slate-100/80 rounded-lg px-2.5 py-1.5">${esc(s.note)}</p>` : ''}
              <div class="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                <button type="button" data-p-act="toggle" data-id="${esc(s.id)}" class="px-3 py-1.5 rounded-lg text-xs font-semibold ${s.visited ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}">
                  ${s.visited ? '✅ 已踩點' : '🚩 想去清單'}
                </button>
                ${s.mapUrl ? `<a href="${esc(s.mapUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700">開啟地圖</a>` : ''}
              </div>
            </article>
          `).join('');
        }
        if (window.lucide) lucide.createIcons();
      }

      document.getElementById('p-openAddBtn').addEventListener('click', () => { pForm.reset(); pModal.classList.remove('hidden'); });
      document.getElementById('p-closeModalBtn').addEventListener('click', () => pModal.classList.add('hidden'));
      document.getElementById('p-cancelBtn').addEventListener('click', () => pModal.classList.add('hidden'));
      pForm.addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('p-nameInput').value.trim(); if (!name) return;
        let mapUrl = document.getElementById('p-mapInput').value.trim();
        if (mapUrl && !/^https?:\/\//i.test(mapUrl)) mapUrl = 'https://' + mapUrl;
        spots.unshift({ id: 'p-' + Date.now(), name, member: document.getElementById('p-memberInput').value, area: document.getElementById('p-areaInput').value.trim(), mapUrl, note: document.getElementById('p-noteInput').value.trim(), visited: false });
        save(); pModal.classList.add('hidden'); renderPilgrimage();
      });
      pList.addEventListener('click', e => {
        const btn = e.target.closest('button[data-p-act]'); if (!btn) return;
        const id = btn.dataset.id;
        if (btn.dataset.pAct === 'toggle') { const s = spots.find(x => x.id === id); if (s) { s.visited = !s.visited; save(); renderPilgrimage(); } }
        else if (btn.dataset.pAct === 'delete') { spots = spots.filter(x => x.id !== id); save(); renderPilgrimage(); }
      });
      document.getElementById('p-searchInput').addEventListener('input', renderPilgrimage);
      document.getElementById('p-memberFilter').addEventListener('change', renderPilgrimage);
      renderPilgrimage();
    })();
  
if (window.lucide) lucide.createIcons();
