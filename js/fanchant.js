// ==================== 2. 應援法收錄 (Fanchant) ====================
    (function () {
      const MEMBERS = [
        { id: 'shinee', emoji: '💎', label: 'SHINee' },
        { id: 'onew', emoji: '🐰', label: '溫流' },
        { id: 'jonghyun', emoji: '🐶', label: '鐘鉉' },
        { id: 'key', emoji: '🐹', label: 'KEY' },
        { id: 'minho', emoji: '🐿️', label: '珉豪' },
        { id: 'taemin', emoji: '🐥', label: '泰民' }
      ];
      const SONGS = window.SHINEE_FANCHANT_SONGS || {};

      const state = { currentMember: 'shinee', currentAlbumKey: null };
      const listView = document.getElementById('f-listView');
      const detailView = document.getElementById('f-detailView');
      const totalCountText = document.getElementById('f-totalCountText');
      const memberGrid = document.getElementById('f-memberGrid');
      const songSectionTitle = document.getElementById('f-songSectionTitle');
      const songGrid = document.getElementById('f-songGrid');
      const backBtn = document.getElementById('f-backBtn');
      const detailMemberTag = document.getElementById('f-detailMemberTag');
      const sheetTitle = document.getElementById('f-sheetTitle');
      const colLeft = document.getElementById('f-colLeft');
      const colRight = document.getElementById('f-colRight');

      function esc(str) { return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
      function fmt(line) {
        return esc(line)
          .replace(/\[([^\]]+)\]/g, '<span class="chant">[$1]</span>')
          .replace(/\{([^}]+)\}/g, '<span class="cue">$1</span>');
      }

      function parseNote(noteStr) {
        const raw = String(noteStr || '其他收錄').trim();
        const dm = raw.match(/^(.*?)\s*(\d{4}\/\d{2}\/\d{2})$/);
        const textPart = dm ? dm[1].trim() : raw;
        const date = dm ? dm[2] : '';
        const am = textPart.match(/^(.*?)\s*<\s*([^>]+?)\s*>\s*$/);
        let type = '';
        let name = textPart;
        if (am) {
          type = am[1].trim();
          name = `《\u00A0${am[2].trim()}\u00A0》`;
        }
        const label = [type, name].filter(Boolean).join(' ');
        return { type, name, label: label || raw, date, key: `${label}||${date}` };
      }

      function parseDateKey(d) {
        const m = String(d || '').match(/(\d{4})(?:[\/-](\d{1,2}))?(?:[\/-](\d{1,2}))?/);
        if (!m) return 0;
        return Number(m[1]) * 10000 + Number(m[2] || 0) * 100 + Number(m[3] || 0);
      }

      function getAlbumsForMember(memberId) {
        const list = SONGS[memberId] || [];
        const map = new Map();
        list.forEach(s => {
          const info = parseNote(s.note);
          const isOst = /^OST\b/i.test(info.type) || /^OST\s*</i.test(String(s.note || ''));
          if (isOst) {
            const ostKey = '__OST__';
            const dk = parseDateKey(info.date);
            if (!map.has(ostKey)) {
              map.set(ostKey, { key: ostKey, type: 'OST 系列', name: '原聲帶 OST', album: '🎬 原聲帶 OST', date: info.date, dateKey: dk, isOst: true, songs: [] });
            } else if (dk > map.get(ostKey).dateKey) {
              const entry = map.get(ostKey);
              entry.dateKey = dk;
              entry.date = info.date;
            }
            map.get(ostKey).songs.push(s);
            return;
          }
          if (!map.has(info.key)) {
            map.set(info.key, { key: info.key, type: info.type, name: info.name, album: info.label, date: info.date, dateKey: parseDateKey(info.date), songs: [] });
          }
          map.get(info.key).songs.push(s);
        });
        if (map.has('__OST__')) {
          map.get('__OST__').songs.sort((a, b) => parseDateKey(parseNote(b.note).date) - parseDateKey(parseNote(a.note).date));
        }
        return Array.from(map.values()).sort((a, b) => b.dateKey - a.dateKey);
      }

      function getSongBadgeType(s) {
        if (s.type === 'lyrics') return 'lyrics';
        if (s.type === 'fanchant') return 'fanchant';
        const first = s.stanzas && s.stanzas[0] && s.stanzas[0][0];
        if (!first || String(first).includes('整理中')) return 'pending';
        return 'fanchant';
      }

      function renderListView() {
        const totalSongs = Object.values(SONGS).reduce((sum, arr) => sum + arr.length, 0);
        totalCountText.textContent = `目前已收錄 ${totalSongs} 首歌曲，點選成員與專輯即可查看`;
        memberGrid.innerHTML = MEMBERS.map(m => {
          const count = (SONGS[m.id] || []).length;
          return `<button type="button" data-member="${m.id}" class="f-member-card ${m.id === state.currentMember ? 'active' : ''}"><div class="f-member-name">${m.emoji} ${m.label}</div><div class="f-member-count">${count} 首</div></button>`;
        }).join('');
        memberGrid.querySelectorAll('.f-member-card').forEach(btn => btn.addEventListener('click', () => {
          state.currentMember = btn.dataset.member;
          state.currentAlbumKey = null;
          renderListView();
        }));

        const info = MEMBERS.find(m => m.id === state.currentMember);
        const albums = getAlbumsForMember(state.currentMember);

        if (albums.length === 0) {
          songSectionTitle.textContent = `💿 ${info.label} 專輯列表`;
          songGrid.innerHTML = '<div class="f-empty-box">這個分類還沒有放歌曲，之後找到歌詞就能隨時加進來！</div>';
          return;
        }

        if (!state.currentAlbumKey) {
          songSectionTitle.textContent = `💿 ${info.label} 專輯列表（${albums.length} 張）`;
          songGrid.innerHTML = albums.map(a => `
            <button type="button" data-album="${esc(a.key)}" class="f-song-card-btn f-album-card-btn">
              <span class="f-song-badge fanchant">${a.songs.length} 首</span>
              ${a.type ? `<span class="f-album-type">${esc(a.type)}</span>` : ''}
              <span class="f-song-card-title">${esc(a.name)}</span>
              ${a.date ? `<span class="f-song-card-date">${esc(a.date)}</span>` : ''}
            </button>`).join('');
          songGrid.querySelectorAll('[data-album]').forEach(btn => btn.addEventListener('click', () => {
            state.currentAlbumKey = btn.dataset.album;
            renderListView();
          }));
        } else {
          const activeAlbum = albums.find(a => a.key === state.currentAlbumKey) || albums[0];
          songSectionTitle.innerHTML = `<button type="button" id="f-backToAlbumsBtn" class="f-inline-back-btn">← 返回專輯</button> <span>${esc(activeAlbum.album)}${activeAlbum.date ? ` (${esc(activeAlbum.date)})` : ''}</span>`;
          const backToAlbumsBtn = document.getElementById('f-backToAlbumsBtn');
          if (backToAlbumsBtn) {
            backToAlbumsBtn.addEventListener('click', () => {
              state.currentAlbumKey = null;
              renderListView();
            });
          }
          songGrid.innerHTML = activeAlbum.songs.map(s => {
            const badgeType = getSongBadgeType(s);
            const badgeHtml = badgeType === 'fanchant'
              ? '<span class="f-song-badge fanchant">📣 應援</span>'
              : badgeType === 'lyrics'
                ? '<span class="f-song-badge lyrics">🎵 純歌詞</span>'
                : '';
            const dramaText = activeAlbum.isOst ? (s.drama || parseNote(s.note).name) : '';
            const dramaHtml = dramaText ? `<span class="f-song-card-date">🎬 ${esc(dramaText)}</span>` : '';
            return `<button type="button" data-song="${s.id}" class="f-song-card-btn">${badgeHtml}<span class="f-song-card-title">${esc(s.title)}</span>${dramaHtml}</button>`;
          }).join('');
          songGrid.querySelectorAll('[data-song]').forEach(btn => btn.addEventListener('click', () => openSongDetail(btn.dataset.song)));
        }
      }

      function renderLine(l) {
        const parts = String(l).split('||');
        if (parts.length >= 2) {
          const kr = parts[0].trim();
          const ko = parts[1].trim();
          if (!ko || ko === kr) {
            return `<div class="f-line-pair"><div class="f-line-kr">${fmt(kr)}</div></div>`;
          }
          return `<div class="f-line-pair"><div class="f-line-kr">${fmt(kr)}</div><div class="f-line-ko">${fmt(ko)}</div></div>`;
        }
        return `<div class="f-line-pair"><div class="f-line-kr">${fmt(l)}</div></div>`;
      }

      function renderStanzaList(stanzas) {
        return stanzas.map(lines => `<div class="f-stanza${lines.length <= 6 ? ' keep' : ''}">${lines.map(l => renderLine(l)).join('')}</div>`).join('');
      }

      function openSongDetail(songId) {
        const song = (SONGS[state.currentMember] || []).find(s => s.id === songId); if (!song) return;
        const mInfo = MEMBERS.find(m => m.id === state.currentMember);
        const bt = getSongBadgeType(song);
        const btLabel = bt === 'fanchant' ? ' · 📣 應援' : bt === 'lyrics' ? ' · 🎵 純歌詞' : '';
        detailMemberTag.textContent = `${mInfo.emoji} ${mInfo.label}${btLabel}`;
        sheetTitle.textContent = song.title;
        // 依實際預估高度平衡左右兩欄，避免左欄下方留大片空白
        const weights = song.stanzas.map(lines => {
          let w = 0.7; // 段落間距權重
          lines.forEach(l => {
            const parts = String(l).split('||');
            const kr = parts[0].trim();
            const ko = (parts[1] || '').trim();
            const krWrap = Math.max(1, Math.ceil(kr.length / 24));
            const koWrap = (ko && ko !== kr) ? Math.max(1, Math.ceil(ko.length / 28)) * 0.82 : 0;
            w += krWrap + koWrap + 0.15;
          });
          return w;
        });
        const totalW = weights.reduce((a, b) => a + b, 0);
        let acc = 0;
        let mid = 1;
        let bestDiff = Infinity;
        for (let i = 0; i < weights.length - 1; i++) {
          acc += weights[i];
          const diff = Math.abs(totalW - 2 * acc);
          if (diff < bestDiff) {
            bestDiff = diff;
            mid = i + 1;
          }
        }
        colLeft.innerHTML = renderStanzaList(song.stanzas.slice(0, mid));
        colRight.innerHTML = renderStanzaList(song.stanzas.slice(mid));
        renderPerformedChips(song.title, state.currentMember);
        listView.classList.add('hidden');
        detailView.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      // 版面與字體大小控制（純 CSS 變數與 class 切換，放大完全不卡頓）
      const PREF_KEY = 'shinee_fanchant_prefs_v1';
      const defaultFs = window.innerWidth >= 640 ? 12.5 : 10.5;
      let prefs = { cols: 2, fs: defaultFs };
      try {
        const saved = JSON.parse(localStorage.getItem(PREF_KEY) || 'null');
        if (saved && (saved.cols === 1 || saved.cols === 2)) prefs.cols = saved.cols;
        if (saved && typeof saved.fs === 'number' && saved.fs >= 9 && saved.fs <= 20) prefs.fs = saved.fs;
      } catch (e) {}

      const posterCard = document.getElementById('f-posterCard');
      const sheetCols = document.getElementById('f-sheetCols');
      const mode2Btn = document.getElementById('f-mode2Col');
      const mode1Btn = document.getElementById('f-mode1Col');
      const fontDownBtn = document.getElementById('f-fontDown');
      const fontUpBtn = document.getElementById('f-fontUp');
      const fontLabel = document.getElementById('f-fontLabel');

      function applyPrefs() {
        if (posterCard) posterCard.style.setProperty('--f-poster-fs', prefs.fs + 'px');
        if (sheetCols) sheetCols.classList.toggle('single-col', prefs.cols === 1);
        if (mode2Btn) mode2Btn.classList.toggle('active', prefs.cols === 2);
        if (mode1Btn) mode1Btn.classList.toggle('active', prefs.cols === 1);
        if (fontLabel) fontLabel.textContent = (Number.isInteger(prefs.fs) ? prefs.fs : prefs.fs.toFixed(1)) + 'px';
        try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (e) {}
      }

      if (mode2Btn) mode2Btn.addEventListener('click', () => { prefs.cols = 2; applyPrefs(); });
      if (mode1Btn) mode1Btn.addEventListener('click', () => {
        prefs.cols = 1;
        if (prefs.fs < 13) prefs.fs = 13.5;
        applyPrefs();
      });
      if (fontDownBtn) fontDownBtn.addEventListener('click', () => {
        prefs.fs = Math.max(9, Math.round((prefs.fs - 1) * 10) / 10);
        applyPrefs();
      });
      if (fontUpBtn) fontUpBtn.addEventListener('click', () => {
        prefs.fs = Math.min(20, Math.round((prefs.fs + 1) * 10) / 10);
        applyPrefs();
      });
      applyPrefs();

      backBtn.addEventListener('click', () => { detailView.classList.add('hidden'); listView.classList.remove('hidden'); });
      function renderPerformedChips(songTitle, memberId) {
        if (!posterCard) return;
        let box = document.getElementById('f-performedBox');
        if (!box) {
          box = document.createElement('div');
          box.id = 'f-performedBox';
          box.style.cssText = 'margin:10px 0 6px;display:flex;flex-wrap:wrap;gap:5px;align-items:center;';
          if (sheetCols && sheetCols.parentNode) sheetCols.parentNode.insertBefore(box, sheetCols);
        }
        const norm = (s) => String(s || '').toLowerCase().replace(/\([^)]*\)|\[[^\]]*\]|<[^>]*>/g, ' ').replace(/[^a-z0-9\uac00-\ud7af\u3040-\u30ff\u4e00-\u9fff]+/g, '').trim();
        const normFull = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9\uac00-\ud7af\u3040-\u30ff\u4e00-\u9fff]+/g, '').trim();
        const slMemMap = { 'SHINee': 'shinee', '溫流': 'onew', '鐘鉉': 'jonghyun', 'KEY': 'key', '珉豪': 'minho', '泰民': 'taemin' };
        const soloHasSameTitle = (mId, title) => {
          if (!mId || mId === 'shinee' || !SONGS[mId]) return false;
          const tk = norm(title);
          return SONGS[mId].some(s => norm(s.title) === tk);
        };
        const k1 = norm(songTitle);
        const k2 = normFull(songTitle);
        let hits = [];
        try {
          const sl = JSON.parse(localStorage.getItem('shinee_setlists_v1') || '[]');
          if (Array.isArray(sl)) {
            for (const it of sl) {
              const itMem = slMemMap[it.member] || 'shinee';
              const lines = String(it.songs || '').split(/\r?\n/);
              const matched = lines.some(ln => {
                const soloHint = String(ln || '').match(/\((onew|jonghyun|key|minho|taemin)\s+solo\)/i);
                if (memberId && memberId !== 'shinee') {
                  if (itMem !== memberId && !(soloHint && soloHint[1].toLowerCase() === memberId)) return false;
                } else if (memberId === 'shinee') {
                  if (soloHint) return false;
                  if (itMem !== 'shinee' && soloHasSameTitle(itMem, songTitle)) return false;
                }
                const lk = norm(ln);
                const lf = normFull(ln);
                return (k1 && lk === k1) || (k2 && lf === k2);
              });
              if (matched) hits.push((it.date ? String(it.date).slice(0, 4) + ' ' : '') + (it.title || ''));
            }
          }
        } catch (e) {}
        if (!hits.length) { box.style.display = 'none'; return; }
        box.style.display = 'flex';
        const show = hits.slice(0, 4);
        box.innerHTML = '<span style="font-size:10px;font-weight:800;color:#0f766e;">🎤 曾收錄場次：</span>' +
          show.map(t => `<span style="font-size:10px;font-weight:700;padding:2px 7px;border-radius:999px;background:#e6faf5;color:#0f5148;border:1px solid #99e6d5;">${String(t).replace(/</g,'&lt;')}</span>`).join('') +
          (hits.length > 4 ? `<span style="font-size:10px;font-weight:700;color:#64748b;">＋${hits.length - 4} 場</span>` : '');
      }

      let setlistCtx = null;
      const ctxBarEl = document.getElementById('f-ctxBar');
      const ctxBackBtn = document.getElementById('f-ctxBackBtn');
      const ctxCounterEl = document.getElementById('f-ctxCounter');
      const ctxPrevBtn = document.getElementById('f-ctxPrevBtn');
      const ctxNextBtn = document.getElementById('f-ctxNextBtn');

      function normJumpTitle(s) {
        return String(s || '').toLowerCase().replace(/[^a-z0-9\uac00-\ud7af\u3040-\u30ff\u4e00-\u9fff]+/g, '');
      }
      function findSongByQueueEntry(entry) {
        if (!entry || (!entry.title && !entry.id)) return null;
        // 1. Exact member + id match (zero cross-member collision)
        if (entry.member && entry.id && SONGS[entry.member]) {
          const byId = SONGS[entry.member].find(s => s.id === entry.id);
          if (byId) return { memberId: entry.member, song: byId };
        }
        const tk = normJumpTitle(entry.title || '');
        // 2. If member is specified, strictly search that member only first
        if (entry.member && SONGS[entry.member]) {
          const byTitle = SONGS[entry.member].find(s => normJumpTitle(s.title) === tk || String(s.title || '') === entry.title);
          if (byTitle) return { memberId: entry.member, song: byTitle };
        }
        // 3. Fallback (legacy string-only jump or hash)
        for (const mId of Object.keys(SONGS)) {
          if (entry.id && (!entry.member)) {
            const byIdOnly = (SONGS[mId] || []).find(s => s.id === entry.id);
            if (byIdOnly) return { memberId: mId, song: byIdOnly };
          }
          const found = (SONGS[mId] || []).find(s => normJumpTitle(s.title) === tk || String(s.title || '') === entry.title);
          if (found) return { memberId: mId, song: found };
        }
        return null;
      }
      function renderSetlistCtxBar() {
        if (!ctxBarEl) return;
        if (!setlistCtx || !Array.isArray(setlistCtx.queue) || !setlistCtx.queue.length) {
          ctxBarEl.classList.add('hidden');
          return;
        }
        ctxBarEl.classList.remove('hidden');
        const idx = Math.max(0, Math.min(setlistCtx.queue.length - 1, Number(setlistCtx.index) || 0));
        setlistCtx.index = idx;
        if (ctxBackBtn) ctxBackBtn.textContent = `← 回到《${setlistCtx.setlistTitle || '演唱會歌單'}》`;
        if (ctxCounterEl) ctxCounterEl.textContent = `${idx + 1} / ${setlistCtx.queue.length}`;
        if (ctxPrevBtn) {
          const prev = setlistCtx.queue[idx - 1];
          ctxPrevBtn.disabled = !prev;
          ctxPrevBtn.textContent = prev ? `← ${prev.title}` : '← 已是第一首';
        }
        if (ctxNextBtn) {
          const next = setlistCtx.queue[idx + 1];
          ctxNextBtn.disabled = !next;
          ctxNextBtn.textContent = next ? `${next.title} →` : '已是最後一首 →';
        }
      }
      function clearSetlistCtx() {
        setlistCtx = null;
        try { localStorage.removeItem('shinee_fanchant_ctx'); } catch (e) {}
        renderSetlistCtxBar();
      }
      function jumpQueueByOffset(delta) {
        if (!setlistCtx || !Array.isArray(setlistCtx.queue)) return;
        const targetIdx = (Number(setlistCtx.index) || 0) + delta;
        if (targetIdx < 0 || targetIdx >= setlistCtx.queue.length) return;
        const entry = setlistCtx.queue[targetIdx];
        const hit = findSongByQueueEntry(entry);
        if (!hit) return;
        setlistCtx.index = targetIdx;
        try { localStorage.setItem('shinee_fanchant_ctx', JSON.stringify(setlistCtx)); } catch (e) {}
        state.currentMember = hit.memberId;
        openSongDetail(hit.song.id);
        renderSetlistCtxBar();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      if (ctxPrevBtn) ctxPrevBtn.addEventListener('click', () => jumpQueueByOffset(-1));
      if (ctxNextBtn) ctxNextBtn.addEventListener('click', () => jumpQueueByOffset(1));
      if (ctxBackBtn) ctxBackBtn.addEventListener('click', () => {
        const sid = setlistCtx && setlistCtx.setlistId;
        clearSetlistCtx();
        if (sid) {
          try { localStorage.setItem('shinee_setlist_open', sid); } catch (e) {}
        }
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({ type: 'hub-navigate', tab: 'setlist', sub: sid || '' }, '*');
        } else {
          window.location.href = 'setlist.html';
        }
      });
      // Clearing context when returning to the normal fanchant list
      const origBackBtn = document.getElementById('f-backBtn');
      if (origBackBtn) origBackBtn.addEventListener('click', clearSetlistCtx);

      function tryJumpFromSetlist() {
        let target = '';
        let cameFromSetlist = false;
        try {
          target = (localStorage.getItem('shinee_fanchant_jump') || '').trim();
          if (target) {
            localStorage.removeItem('shinee_fanchant_jump');
            cameFromSetlist = true;
          }
          if (cameFromSetlist) {
            const rawCtx = localStorage.getItem('shinee_fanchant_ctx');
            if (rawCtx) setlistCtx = JSON.parse(rawCtx);
          } else {
            localStorage.removeItem('shinee_fanchant_ctx');
          }
        } catch (e) {}
        if (!target && window.location.hash) {
          target = decodeURIComponent(window.location.hash.slice(1)).trim();
        }
        if (!target) { renderSetlistCtxBar(); return; }
        let jumpEntry = { title: target };
        try {
          if (target.startsWith('{')) {
            const parsed = JSON.parse(target);
            if (parsed && (parsed.id || parsed.title)) jumpEntry = parsed;
          }
        } catch (e) {}
        const hit = findSongByQueueEntry(jumpEntry);
        if (hit) {
          state.currentMember = hit.memberId;
          openSongDetail(hit.song.id);
          renderSetlistCtxBar();
        }
      }

      renderListView();
      tryJumpFromSetlist();
    })();
