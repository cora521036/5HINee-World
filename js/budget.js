const FIREBASE_BASE_URL = 'https://fanchant-80108-default-rtdb.firebaseio.com';
// ==================== 3. 記帳本 (5HINeeWorld Wallet -> Firebase 版) ====================
    (function () {
      const RECORDS_KEY = 'shinee_records';
      const USER_KEY = 'shinee_current_user';
      const quotes = [
        '💎 只要我們在一起，SHINee World 就會一直閃耀。',
        '💎 五道光芒聚在一起，才是完整的湖水綠。',
        '💎 今天的應援與收藏，都是以後最亮晶晶的回憶。',
        '💎 慢慢走也沒關係，我們會一直陪著彼此走下去。',
        '💎 每次打開這片湖水綠，心情就會瞬間被治癒。',
        '💎 錢包雖然變薄了，但心靈的幸福感滿出來了！'
      ];
      const progressStages = ['📝 已跟團', '✈️ 韓國已發', '🇹🇼 抵台待寄', '📦 已到貨'];
      const defaultRates = { KRW: 0.024, JPY: 0.215, USD: 32.5, CNY: 4.5 };

      let currentUser = '';
      let records = [];
      let currentFilter = 'all';
      let editingId = null;
      let quoteIndex = Math.floor(Math.random() * quotes.length);
      let liveRates = { ...defaultRates };

      function generateId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
      function getTodayStr() {
        const now = new Date();
        return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      }
      function escapeHtml(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
      function normalizeRecord(r) {
        return {
          id: r.id ? String(r.id) : generateId(), owner: r.owner || currentUser || '', date: r.date || getTodayStr(),
          member: r.member || '💎 SHINee', category: r.category || '💿 專輯', source: r.source || '',
          payMethod: r.payMethod || '💰 匯款', settled: r.settled || '🔸 未結清', progress: r.progress || '📝 已跟團',
          item: r.item || '', price: Number(r.price) || 0, extra: Number(r.extra) || 0, tracking: r.tracking || ''
        };
      }
      function saveLocalCache() {
        try {
          if (currentUser) localStorage.setItem(`${RECORDS_KEY}_${currentUser}`, JSON.stringify(records));
        } catch (e) {}
      }
      function loadLocalCache() {
        try {
          if (currentUser) {
            const rawR = localStorage.getItem(`${RECORDS_KEY}_${currentUser}`);
            records = rawR ? JSON.parse(rawR).map(normalizeRecord) : [];
          }
        } catch (e) { records = []; }
      }
      function setSyncStatus(t) { const el = document.getElementById('b-syncStatus'); if (el) el.textContent = t; }
      function showMsg(id, t) { const el = document.getElementById(id); if (el) { el.textContent = t; setTimeout(() => { el.textContent = ''; }, 2500); } }

      function userEndpoint() { return `${FIREBASE_BASE_URL}/wallet/users/${encodeURIComponent(currentUser.replace(/[^a-zA-Z0-9_\u4e00-\u9fa5-]/g, '_'))}.json`; }

      async function fetchCloudSync(showToast = false) {
        if (!currentUser) return;
        setSyncStatus('🔄 同步中...');
        try {
          const uRes = await fetch(userEndpoint());
          const uData = await uRes.json();
          if (Array.isArray(uData) && uData.length) records = uData.map(normalizeRecord);
          else if (uData && Array.isArray(uData.records) && uData.records.length) records = uData.records.map(normalizeRecord);
          saveLocalCache(); renderList(); renderStats();
          const now = new Date();
          setSyncStatus(`☁️ Firebase 已同步 (${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')})`);
          if (showToast) showMsg('b-msg', '已完成 Firebase 雲端同步！');
        } catch (e) { setSyncStatus('⚠️ 離線中（暫用快取）'); }
      }

      async function pushUserRecords() {
        if (!currentUser) return;
        setSyncStatus('🔄 同步中...');
        try {
          await fetch(userEndpoint(), { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(records) });
          const now = new Date();
          setSyncStatus(`☁️ Firebase 已同步 (${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')})`);
        } catch (e) { setSyncStatus('⚠️ 連線失敗，暫存本機'); }
      }


      function enterWithUsername() {
        const username = document.getElementById('b-authUsername').value.trim();
        if (!username) { showMsg('b-authMsg', '請輸入你的暱稱！'); return; }
        currentUser = username;
        try { localStorage.setItem(USER_KEY, currentUser); } catch (e) {}
        loadLocalCache(); enterApp();
      }

      function enterApp() {
        document.getElementById('b-authView').style.display = 'none';
        document.getElementById('b-appView').style.display = 'block';
        document.getElementById('b-userBadge').textContent = `👤 ${currentUser}`;
        document.getElementById('b-date').value = getTodayStr();
        renderList(); renderStats(); fetchCloudSync(false);
        const hSub = (window.location.hash || '').replace('#', '');
        if (['input', 'list', 'stats', 'fx'].includes(hSub)) switchTab(hSub);
      }
      window.addEventListener('hashchange', () => {
        const hSub = (window.location.hash || '').replace('#', '');
        if (['input', 'list', 'stats', 'fx'].includes(hSub)) switchTab(hSub);
      });

      function addRecord() {
        const item = document.getElementById('b-item').value.trim();
        const price = Number(document.getElementById('b-price').value);
        if (!item || !price || price <= 0) { showMsg('b-msg', '請輸入品項名稱與正確金額！'); return; }
        records.unshift(normalizeRecord({
          id: generateId(), owner: currentUser, date: document.getElementById('b-date').value || getTodayStr(),
          member: document.getElementById('b-member').value, category: document.getElementById('b-category').value,
          source: document.getElementById('b-source').value.trim(), payMethod: document.getElementById('b-payMethod').value,
          settled: document.getElementById('b-settled').value, progress: '📝 已跟團', item, price, extra: 0, tracking: (document.getElementById('b-tracking')?.value || '').trim()
        }));
        saveLocalCache(); renderList(); renderStats();
        document.getElementById('b-item').value = ''; document.getElementById('b-price').value = ''; if (document.getElementById('b-tracking')) document.getElementById('b-tracking').value = '';
        showMsg('b-msg', '已加入我的紀錄！'); pushUserRecords();
      }

      const _now = new Date();
      const currentMonthKey = `${_now.getFullYear()}-${String(_now.getMonth() + 1).padStart(2, '0')}`;
      let activeHistYear = null;
      let activeHistMonth = null;
      function _dateNum(s) {
        const m = String(s || '').trim().match(/^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})/);
        if (!m) return 0;
        return Number(m[1]) * 10000 + Number(m[2]) * 100 + Number(m[3]);
      }
      function _monthKey(s) {
        const m = String(s || '').trim().match(/^(\d{4})[-\/](\d{1,2})/);
        if (!m) return 'other';
        return `${m[1]}-${String(m[2]).padStart(2, '0')}`;
      }

      function renderList() {
        const listEl = document.getElementById('b-list');
        const keyword = (document.getElementById('b-searchInput').value || '').trim().toLowerCase();
        const filtered = records.filter(r => {
          if (currentFilter === 'unarrived' && r.progress === '📦 已到貨') return false;
          if (currentFilter === 'unsettled' && r.settled === '✅ 已結清') return false;
          if (keyword && !`${r.item} ${r.source} ${r.member} ${r.category} ${r.tracking || ''}`.toLowerCase().includes(keyword)) return false;
          return true;
        }).sort((a, b) => (_dateNum(b.date) - _dateNum(a.date)) || String(b.id || '').localeCompare(String(a.id || '')));

        const renderRec = r => {
          const sum = (Number(r.price) || 0) + (Number(r.extra) || 0);
          const metaText = `${[r.member, r.category, r.source].filter(Boolean).join(' · ')} (${r.date})`;
          const isEdit = editingId === r.id;
          return `<div class="b-record-item"><div class="b-record-top"><div class="b-record-title">${escapeHtml(r.item)}</div><div class="b-record-price">NT$ ${sum.toLocaleString()}</div></div><div class="b-record-meta">${escapeHtml(metaText)}</div>${r.tracking ? `<div class="b-record-meta" style="color:#0d5c50;font-weight:600;margin-top:-4px;">📦 ${escapeHtml(r.tracking)}</div>` : ''}<div class="b-record-badges"><span class="b-badge">${escapeHtml(r.payMethod)}</span><button class="b-badge b-badge-btn" type="button" data-b-act="progress" data-id="${r.id}">${escapeHtml(r.progress)}</button><button class="b-badge b-badge-btn" type="button" data-b-act="settled" data-id="${r.id}">${escapeHtml(r.settled)}</button></div><div class="b-extra-row"><input type="number" id="b-extra-${r.id}" value="${r.extra || 0}" placeholder="二補金額"><button class="b-small-btn" type="button" data-b-act="extra" data-id="${r.id}">更新二補</button><button class="b-small-btn" type="button" data-b-act="toggle-edit" data-id="${r.id}">✏️ 編輯</button><button class="b-small-btn b-del-btn" type="button" data-b-act="delete" data-id="${r.id}">刪除</button></div>${isEdit ? `<div class="b-edit-box"><input type="date" id="b-edit-date-${r.id}" value="${escapeHtml((r.date || '').replace(/\//g, '-'))}"><select id="b-edit-member-${r.id}">${['💎 SHINee','🐰 溫流','🐶 鐘鉉','🐹 KEY','🐿️ 珉豪','🐥 泰民'].map(m => `<option value="${m}" ${r.member===m?'selected':''}>${m}</option>`).join('')}</select><select id="b-edit-cat-${r.id}">${['💿 專輯','🎁 周邊','🎬 電影','📣 應援','📖 年曆','🎫 會員','💬 泡泡','🏨 飯店','🚆 交通','🎶 演唱會','⭐ 代言商品'].map(c => `<option value="${c}" ${r.category===c?'selected':''}>${c}</option>`).join('')}</select><input type="text" id="b-edit-item-${r.id}" value="${escapeHtml(r.item)}" placeholder="品項名稱"><input type="text" id="b-edit-source-${r.id}" value="${escapeHtml(r.source)}" placeholder="購買來源"><input type="number" id="b-edit-price-${r.id}" value="${r.price}" placeholder="本體金額"><input type="text" id="b-edit-tracking-${r.id}" value="${escapeHtml(r.tracking || '')}" placeholder="物流單號／跟團備註（選填）"><div class="b-edit-actions"><button class="b-small-btn" type="button" data-b-act="cancel-edit" data-id="${r.id}">取消</button><button class="b-small-btn" type="button" data-b-act="save-edit" data-id="${r.id}">儲存修改</button></div></div>` : ''}</div>`;
        };

        // 搜尋或篩選未到貨/未結清時，直接列出所有符合項目
        if (keyword || currentFilter !== 'all') {
          if (!filtered.length) { listEl.innerHTML = '<div class="b-empty-state">目前沒有符合條件的紀錄 💎</div>'; return; }
          listEl.innerHTML = filtered.map(renderRec).join('');
          return;
        }

        // 第三層：點進去的歷史月份明細
        if (activeHistMonth) {
          const mRecs = filtered.filter(r => _monthKey(r.date) === activeHistMonth);
          const mLabel = activeHistMonth === 'other' ? '未標示月份' : `${activeHistMonth.slice(0, 4)} 年 ${Number(activeHistMonth.slice(5, 7))} 月`;
          listEl.innerHTML = `
            <div class="b-nav-bar">
              <button type="button" class="b-nav-back" data-b-nav="back-year">← 返回 ${activeHistYear === 'other' ? '歷史紀錄' : activeHistYear + ' 年'}</button>
              <span class="b-nav-meta">${mLabel} · ${mRecs.length} 筆</span>
            </div>
            ${mRecs.length ? mRecs.map(renderRec).join('') : '<div class="b-empty-state">這個月份沒有紀錄 💎</div>'}
          `;
          return;
        }

        // 第二層：點進去的年份（列出該年月份）
        if (activeHistYear) {
          const yRecs = filtered.filter(r => {
            const mk = _monthKey(r.date);
            return (mk === 'other' ? 'other' : mk.slice(0, 4)) === activeHistYear;
          });
          const mMap = new Map();
          yRecs.forEach(r => {
            const mk = _monthKey(r.date);
            if (!mMap.has(mk)) mMap.set(mk, []);
            mMap.get(mk).push(r);
          });
          const months = Array.from(mMap.keys()).sort((a, b) => b.localeCompare(a));
          listEl.innerHTML = `
            <div class="b-nav-bar">
              <button type="button" class="b-nav-back" data-b-nav="back-home">← 返回當月紀錄</button>
              <span class="b-nav-meta">${activeHistYear} 年 · ${yRecs.length} 筆</span>
            </div>
            <div class="b-hist-list">
              ${months.map(mk => {
                const recs = mMap.get(mk);
                const isCur = mk === currentMonthKey;
                const ml = mk === 'other' ? '未標示月份' : `${Number(mk.slice(5, 7))} 月${isCur ? '（當月）' : ''}`;
                return `<button type="button" class="b-hist-card" data-b-open-month="${mk}"><div class="b-hist-name">${ml}</div><div class="b-hist-right">${recs.length} 筆</div></button>`;
              }).join('')}
            </div>
          `;
          return;
        }

        // 第一層（預設）：上方「歷史紀錄（年份入口）」＋ 下方「當月明細」
        const histYears = new Map();
        filtered.forEach(r => {
          const mk = _monthKey(r.date);
          if (mk === currentMonthKey) return;
          const yk = mk === 'other' ? 'other' : mk.slice(0, 4);
          if (!histYears.has(yk)) histYears.set(yk, []);
          histYears.get(yk).push(r);
        });
        const sortedYears = Array.from(histYears.keys()).sort((a, b) => {
          if (a === 'other') return 1;
          if (b === 'other') return -1;
          return b.localeCompare(a);
        });
        const curRecs = filtered.filter(r => _monthKey(r.date) === currentMonthKey);

        const histHtml = sortedYears.length ? `
          <div class="b-sec-label">🗂️ 歷史紀錄</div>
          <div class="b-hist-grid">
            ${sortedYears.map(yk => {
              const recs = histYears.get(yk);
              const yl = yk === 'other' ? '未標示' : `${yk} 年`;
              return `<button type="button" class="b-hist-year-card" data-b-open-year="${yk}"><div class="b-hist-year-title">${yl}</div><div class="b-hist-year-meta">${recs.length} 筆</div></button>`;
            }).join('')}
          </div>
        ` : '';

        const curLabel = `${currentMonthKey.slice(0, 4)} 年 ${Number(currentMonthKey.slice(5, 7))} 月`;
        listEl.innerHTML = `
          ${histHtml}
          <div class="b-sec-label">📌 ${curLabel}（${curRecs.length} 筆）</div>
          ${curRecs.length ? curRecs.map(renderRec).join('') : '<div class="b-empty-state">本月還沒有紀錄 💎</div>'}
        `;
      }

      document.getElementById('b-list').addEventListener('click', e => {
        const openY = e.target.closest('button[data-b-open-year]');
        if (openY) { activeHistYear = openY.dataset.bOpenYear; activeHistMonth = null; renderList(); return; }
        const openM = e.target.closest('button[data-b-open-month]');
        if (openM) { activeHistMonth = openM.dataset.bOpenMonth; renderList(); return; }
        const navBtn = e.target.closest('button[data-b-nav]');
        if (navBtn) {
          if (navBtn.dataset.bNav === 'back-year') { activeHistMonth = null; }
          else { activeHistYear = null; activeHistMonth = null; }
          renderList(); return;
        }
        const btn = e.target.closest('button[data-b-act]'); if (!btn) return;
        const id = btn.dataset.id; const act = btn.dataset.bAct; const rec = records.find(r => r.id === id); if (!rec) return;
        if (act === 'progress') { rec.progress = progressStages[(progressStages.indexOf(rec.progress) + 1) % progressStages.length]; saveLocalCache(); renderList(); pushUserRecords(); }
        else if (act === 'settled') { rec.settled = rec.settled === '✅ 已結清' ? '🔸 未結清' : '✅ 已結清'; saveLocalCache(); renderList(); pushUserRecords(); }
        else if (act === 'extra') { rec.extra = Number(document.getElementById(`b-extra-${id}`).value) || 0; saveLocalCache(); renderList(); renderStats(); pushUserRecords(); }
        else if (act === 'toggle-edit') { editingId = editingId === id ? null : id; renderList(); }
        else if (act === 'cancel-edit') { editingId = null; renderList(); }
        else if (act === 'save-edit') {
          const ni = document.getElementById(`b-edit-item-${id}`).value.trim(); const np = Number(document.getElementById(`b-edit-price-${id}`).value);
          if (!ni || !np || np <= 0) return;
          const nd = document.getElementById(`b-edit-date-${id}`)?.value; if (nd) rec.date = nd; const nm = document.getElementById(`b-edit-member-${id}`)?.value; if (nm) rec.member = nm; const nc = document.getElementById(`b-edit-cat-${id}`)?.value; if (nc) rec.category = nc; rec.item = ni; rec.source = document.getElementById(`b-edit-source-${id}`).value.trim(); rec.price = np; rec.tracking = (document.getElementById(`b-edit-tracking-${id}`)?.value || '').trim();
          editingId = null; saveLocalCache(); renderList(); renderStats(); pushUserRecords();
        } else if (act === 'delete') { records = records.filter(r => r.id !== id); editingId = null; saveLocalCache(); renderList(); renderStats(); pushUserRecords(); }
      });

      function renderStats() {
        const curYear = String(new Date().getFullYear());
        let grandTotal = 0; let countCur = 0; let totalCur = 0;
        const yearMap = new Map();
        const memberTotals = { '💎 SHINee': 0, '🐰 溫流': 0, '🐶 鐘鉉': 0, '🐹 KEY': 0, '🐿️ 珉豪': 0, '🐥 泰民': 0 };
        const categoryTotals = { '💿 專輯': 0, '🎁 周邊': 0, '🎬 電影': 0, '📣 應援': 0, '📖 年曆': 0, '🎫 會員': 0, '💬 泡泡': 0, '🏨 飯店': 0, '🚆 交通': 0, '🎶 演唱會': 0, '⭐ 代言商品': 0 };
        records.forEach(r => {
          const sum = (Number(r.price) || 0) + (Number(r.extra) || 0);
          grandTotal += sum;
          const yRaw = String(r.date || '').slice(0, 4);
          if (/^\d{4}$/.test(yRaw)) {
            yearMap.set(yRaw, (yearMap.get(yRaw) || 0) + sum);
          }
          if (memberTotals[r.member] !== undefined) memberTotals[r.member] += sum;
          if (categoryTotals[r.category] !== undefined) categoryTotals[r.category] += sum;
          if (yRaw === curYear) { countCur++; totalCur += sum; }
        });
        const yearTotals = {};
        Array.from(yearMap.keys()).sort((a, b) => b.localeCompare(a)).forEach(y => {
          yearTotals[`${y}年`] = yearMap.get(y);
        });
        document.getElementById('b-total').textContent = `NT$ ${grandTotal.toLocaleString()}`;
        document.getElementById('b-yearWrapped').innerHTML = `<div class="b-wrapped-title">✨ ${curYear} SHINee 年度追星回顧</div><div class="b-wrapped-line">今年共留下 ${countCur} 筆應援紀錄，累積投入 NT$ ${totalCur.toLocaleString()}</div>`;
        const mkCards = obj => Object.entries(obj).map(([k, v]) => `<div class="b-stat-card"><div class="b-stat-label">${k}</div><div class="b-stat-value">NT$ ${v.toLocaleString()}</div></div>`).join('');
        document.getElementById('b-yearStats').innerHTML = mkCards(yearTotals);
        document.getElementById('b-memberStats').innerHTML = mkCards(memberTotals);
        document.getElementById('b-categoryStats').innerHTML = mkCards(categoryTotals);
        window.__shineeBudgetTotals = { memberTotals, categoryTotals };
        renderRatioBar();
      }

      function switchTab(tabName) {
        if (tabName === 'list') { activeHistYear = null; activeHistMonth = null; renderList(); }
        document.querySelectorAll('.b-tab-btn').forEach(b => b.classList.toggle('active', b.dataset.bTab === tabName));
        document.querySelectorAll('.b-tab-content').forEach(c => c.classList.toggle('active', c.id === `b-tab-${tabName}`));
      }

      async function fetchRates() {
        const statusEl = document.getElementById('b-fxStatus');
        try {
          const res = await fetch('https://open.er-api.com/v6/latest/TWD');
          const data = await res.json();
          if (data && data.result === 'success' && data.rates) {
            ['KRW', 'JPY', 'USD', 'CNY'].forEach(c => { if (data.rates[c]) liveRates[c] = Number((1 / data.rates[c]).toFixed(4)); });
            statusEl.textContent = '✅ 已更新即時匯率（來源：ExchangeRate-API）';
          } else statusEl.textContent = '⚠️ 使用預設參考匯率';
        } catch (e) { statusEl.textContent = '⚠️ 無法連線匯率 API，使用預設參考匯率'; }
        updateFxRateInput();
      }
      function updateFxRateInput() {
        const code = document.getElementById('b-fxCurrency').value;
        document.getElementById('b-fxRate').value = liveRates[code] || defaultRates[code];
        calcFx();
      }
      function getFxCalc() {
        const code = document.getElementById('b-fxCurrency').value;
        const rate = Number(document.getElementById('b-fxRate').value) || 0;
        const amount = Number(document.getElementById('b-fxAmount').value) || 0;
        const useFee = Boolean(document.getElementById('b-fxCardFeeToggle') && document.getElementById('b-fxCardFeeToggle').checked);
        const pctEl = document.getElementById('b-fxCardFeePct');
        const feePct = Math.max(0, Number(pctEl ? pctEl.value : 1.5) || 0);
        const base = rate * amount;
        const fee = useFee ? base * (feePct / 100) : 0;
        const total = Math.round(base + fee);
        return { code, rate, amount, useFee, feePct, base: Math.round(base), fee: Math.round(fee), total };
      }
      function updateTaxHint(code, amount) {
        const box = document.getElementById('b-fxTaxHint');
        if (!box) return;
        if (code === 'KRW') {
          const min = 15000;
          box.classList.remove('hidden');
          if (!amount || amount <= 0) {
            box.classList.remove('met');
            box.textContent = '🏷️ 韓國退稅門檻：同店單張收據含稅滿 ₩15,000（即時退稅上限單筆未滿 100 萬韓元）';
          } else if (amount >= min) {
            box.classList.add('met');
            box.textContent = '✅ 已達韓國退稅門檻（含稅 ₩15,000），實退約 5%～8%；即時退稅單筆未滿 100 萬韓元、整趟累計 500 萬韓元。';
          } else {
            box.classList.remove('met');
            box.textContent = `🏷️ 還差 ₩${Math.ceil(min - amount).toLocaleString()} 可達韓國退稅門檻（同店含稅滿 ₩15,000）`;
          }
        } else if (code === 'JPY') {
          const min = 5000;
          box.classList.remove('hidden');
          if (!amount || amount <= 0) {
            box.classList.remove('met');
            box.textContent = '🏷️ 日本退稅門檻：同天同店未稅滿 ¥5,000（2026/11/1 起採「先付後退」，機場確認攜出後退稅）';
          } else if (amount >= min) {
            box.classList.add('met');
            box.textContent = '✅ 已達日本未稅退稅門檻（¥5,000），不再區分一般物品／消耗品。提醒：2026/11/1 起先付含稅價，90 天內本人攜出退稅（自寄不適用）。';
          } else {
            box.classList.remove('met');
            box.textContent = `🏷️ 還差 ¥${Math.ceil(min - amount).toLocaleString()} 可達日本退稅門檻（同天同店未稅滿 ¥5,000）`;
          }
        } else {
          box.classList.add('hidden');
          box.classList.remove('met');
          box.textContent = '';
        }
      }
      function calcFx() {
        const { code, amount, useFee, feePct, base, fee, total } = getFxCalc();
        const labelEl = document.getElementById('b-fxResultLabel');
        const breakEl = document.getElementById('b-fxResultBreak');
        if (labelEl) labelEl.textContent = useFee ? `約合台幣（含 ${feePct}% 海外刷卡手續費）` : '約合台幣';
        document.getElementById('b-fxResult').textContent = `NT$ ${total.toLocaleString()}`;
        if (breakEl) {
          if (useFee && amount > 0) {
            breakEl.classList.remove('hidden');
            breakEl.textContent = `未含手續費 NT$ ${base.toLocaleString()} ＋ 手續費 NT$ ${fee.toLocaleString()}`;
          } else {
            breakEl.classList.add('hidden');
            breakEl.textContent = '';
          }
        }
        updateTaxHint(code, amount);
      }

      document.getElementById('b-dailyQuote').textContent = quotes[quoteIndex];
      document.getElementById('b-dailyQuote').addEventListener('click', () => { quoteIndex = (quoteIndex + 1) % quotes.length; document.getElementById('b-dailyQuote').textContent = quotes[quoteIndex]; });
      document.getElementById('b-enterBtn').addEventListener('click', enterWithUsername);
      document.getElementById('b-authUsername').addEventListener('keydown', e => { if (e.key === 'Enter') enterWithUsername(); });
      document.getElementById('b-logoutBtn').addEventListener('click', () => { currentUser = ''; records = []; try { localStorage.removeItem(USER_KEY); } catch (e) {} document.getElementById('b-appView').style.display = 'none'; document.getElementById('b-authView').style.display = 'block'; });
      document.getElementById('b-syncNowBtn').addEventListener('click', () => fetchCloudSync(true));
      document.querySelectorAll('.b-tab-btn').forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.bTab)));
      document.getElementById('b-addBtn').addEventListener('click', addRecord);
      document.getElementById('b-searchInput').addEventListener('input', renderList);
      document.querySelectorAll('.b-filter-btn').forEach(btn => btn.addEventListener('click', () => {
        document.querySelectorAll('.b-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active'); currentFilter = btn.dataset.bFilter; editingId = null; renderList();
      }));
      document.getElementById('b-exportBtn').addEventListener('click', () => {
        const header = '日期,成員,分類,購買來源,品項,付款方式,進度,結清狀態,本體金額,二補金額,合計金額,物流／跟團備註\n';
        const rows = records.map(r => [r.date, r.member, r.category, r.source || '', r.item, r.payMethod, r.progress, r.settled, r.price, r.extra || 0, (Number(r.price) || 0) + (Number(r.extra) || 0), r.tracking || ''].map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
        const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `5HINeeWorld_${currentUser}_${getTodayStr()}.csv`; a.click(); URL.revokeObjectURL(url);
      });
      document.getElementById('b-fxCurrency').addEventListener('change', updateFxRateInput);
      document.getElementById('b-fxRate').addEventListener('input', calcFx);
      document.getElementById('b-fxAmount').addEventListener('input', calcFx);
      const fxFeeToggleEl = document.getElementById('b-fxCardFeeToggle');
      const fxFeePctEl = document.getElementById('b-fxCardFeePct');
      if (fxFeeToggleEl) fxFeeToggleEl.addEventListener('change', calcFx);
      if (fxFeePctEl) fxFeePctEl.addEventListener('input', calcFx);
      document.getElementById('b-useFxBtn').addEventListener('click', () => {
        const { total } = getFxCalc();
        if (total > 0) document.getElementById('b-price').value = total;
        switchTab('input');
      });
      fetchRates();
      try { const savedUser = localStorage.getItem(USER_KEY); if (savedUser) { currentUser = savedUser; loadLocalCache(); enterApp(); } } catch (e) {}
    
      const importCsvInput = document.getElementById('b-importCsvInput');
      if (importCsvInput) {
        importCsvInput.addEventListener('change', (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            try {
              const text = String(reader.result || '').replace(/^\uFEFF/, '');
              const lines = text.split(/\r?\n/).filter(l => l.trim());
              if (lines.length < 2) { showMsg('b-msg', 'CSV 沒有資料列'); return; }
              const parseCsvLine = (line) => {
                const res = []; let cur = ''; let inQ = false;
                for (let i = 0; i < line.length; i++) {
                  const ch = line[i];
                  if (ch === '"') {
                    if (inQ && line[i + 1] === '"') { cur += '"'; i++; }
                    else inQ = !inQ;
                  } else if (ch === ',' && !inQ) { res.push(cur.trim()); cur = ''; }
                  else cur += ch;
                }
                res.push(cur.trim());
                return res;
              };
              const headers = parseCsvLine(lines[0]);
              const idxOf = (keys) => headers.findIndex(h => keys.some(k => h.includes(k)));
              const iDate = idxOf(['日期', 'date']);
              const iMember = idxOf(['成員', 'member']);
              const iCat = idxOf(['分類', '類別', 'category']);
              const iItem = idxOf(['品項', '項目', '名稱', 'item']);
              const iSource = idxOf(['購買處', '來源', 'source']);
              const iPay = idxOf(['付款', 'pay']);
              const iProg = idxOf(['進度', 'progress']);
              const iSettled = idxOf(['結清', 'settled']);
              const iPrice = idxOf(['金額', '價格', 'price']);
              const iExtra = idxOf(['二補', 'extra']);

              let added = 0;
              for (let r = 1; r < lines.length; r++) {
                const cols = parseCsvLine(lines[r]);
                const itemVal = iItem >= 0 ? cols[iItem] : cols[3];
                if (!itemVal) continue;
                const rec = normalizeRecord({
                  date: (iDate >= 0 ? cols[iDate] : cols[0] || getTodayStr()).replace(/\./g, '-').replace(/\//g, '-'),
                  member: iMember >= 0 ? cols[iMember] : '💎 SHINee',
                  category: iCat >= 0 ? cols[iCat] : '💿 專輯',
                  item: itemVal,
                  source: iSource >= 0 ? cols[iSource] : '',
                  payMethod: iPay >= 0 ? cols[iPay] : '💰 匯款',
                  progress: iProg >= 0 ? cols[iProg] : '📝 已跟團',
                  settled: iSettled >= 0 ? cols[iSettled] : '🔸 未結清',
                  price: iPrice >= 0 ? Number(String(cols[iPrice]).replace(/[^0-9.-]/g, '')) : 0,
                  extra: iExtra >= 0 ? Number(String(cols[iExtra]).replace(/[^0-9.-]/g, '')) : 0
                });
                const dup = records.some(x => x.date === rec.date && x.item === rec.item && x.price === rec.price);
                if (!dup) { records.unshift(rec); added++; }
              }
              saveLocalCache(); renderList(); renderStats(); pushUserRecords();
              showMsg('b-msg', `已匯入 ${added} 筆紀錄並同步到 Firebase！`);
            } catch (err) {
              showMsg('b-msg', 'CSV 格式讀取失敗，請確認檔案格式');
            }
            importCsvInput.value = '';
          };
          reader.readAsText(file, 'UTF-8');
        });
      }

      let ratioMode = 'member';
      const RATIO_COLORS = {
        '💎 SHINee': '#0d9488',
        '🐰 溫流': '#10b981',
        '🐶 鐘鉉': '#0ea5e9',
        '🐹 KEY': '#a855f7',
        '🐿️ 珉豪': '#f97316',
        '🐥 泰民': '#eab308'
      };
      const RATIO_FALLBACK = ['#0d9488', '#14b8a6', '#f97316', '#a855f7', '#0ea5e9', '#eab308', '#ec4899', '#64748b'];

      function renderRatioBar() {
        const barEl = document.getElementById('b-ratioBar');
        const legEl = document.getElementById('b-ratioLegend');
        const store = window.__shineeBudgetTotals;
        if (!barEl || !legEl || !store) return;
        const src = ratioMode === 'category' ? store.categoryTotals : store.memberTotals;
        const entries = Object.entries(src || {}).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
        const total = entries.reduce((s, [, v]) => s + v, 0);
        if (!entries.length || total <= 0) {
          barEl.innerHTML = '';
          legEl.innerHTML = '<span style="font-size:11px;color:#64748b;">目前還沒有花費紀錄 ✨</span>';
          return;
        }
        barEl.innerHTML = entries.map(([k, v], i) => {
          const pct = (v / total) * 100;
          const color = RATIO_COLORS[k] || RATIO_FALLBACK[i % RATIO_FALLBACK.length];
          return `<div class="b-ratio-seg" style="width:${pct.toFixed(2)}%;background:${color};" title="${escapeHtml(k)} ${pct.toFixed(1)}%"></div>`;
        }).join('');
        legEl.innerHTML = entries.map(([k, v], i) => {
          const pct = Math.round((v / total) * 100);
          const color = RATIO_COLORS[k] || RATIO_FALLBACK[i % RATIO_FALLBACK.length];
          return `<span class="b-ratio-pill"><span class="b-ratio-dot" style="background:${color};"></span><span>${escapeHtml(k)} ${pct}%</span></span>`;
        }).join('');
      }

      document.querySelectorAll('.b-ratio-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          ratioMode = btn.dataset.ratioMode || 'member';
          document.querySelectorAll('.b-ratio-btn').forEach(b => b.classList.toggle('active', b.dataset.ratioMode === ratioMode));
          renderRatioBar();
        });
      });

})();

    