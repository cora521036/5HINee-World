// ==================== 5HINee World Hub 個人模組雲端同步共用工具 ====================
(function () {
  const FIREBASE_BASE_URL = 'https://fanchant-80108-default-rtdb.firebaseio.com';
  const USER_KEY = 'shinee_current_user';

  function getUser() {
    try { return (localStorage.getItem(USER_KEY) || '').trim(); } catch (e) { return ''; }
  }

  function setUser(name) {
    const clean = (name || '').trim();
    try {
      if (clean) localStorage.setItem(USER_KEY, clean);
      else localStorage.removeItem(USER_KEY);
    } catch (e) {}
    return clean;
  }

  function safeUserKey(user) {
    return encodeURIComponent(user.replace(/[^a-zA-Z0-9_\u4e00-\u9fa5-]/g, '_'));
  }

  function userRootEndpoint(user) {
    return `${FIREBASE_BASE_URL}/hub/users/${safeUserKey(user)}.json`;
  }

  function moduleEndpoint(user, moduleName) {
    return `${FIREBASE_BASE_URL}/hub/users/${safeUserKey(user)}/${encodeURIComponent(moduleName)}.json`;
  }

  function timeStr() {
    const n = new Date();
    return `${String(n.getHours()).padStart(2, '0')}:${String(n.getMinutes()).padStart(2, '0')}`;
  }

  function hasMeaningfulData(val) {
    if (val === null || val === undefined) return false;
    if (Array.isArray(val)) return val.length > 0;
    if (typeof val === 'object') {
      return Object.values(val).some(v => hasMeaningfulData(v));
    }
    return Boolean(val);
  }

  function create({ moduleName, getData, applyData, mountSelector }) {
    let pushTimer = null;
    let statusEl = null;
    let userBtn = null;

    function setStatus(text) {
      if (statusEl) statusEl.textContent = text;
    }

    function updateUserLabel() {
      const u = getUser();
      if (userBtn) userBtn.textContent = u ? `👤 ${u}` : '👤 設定暱稱（啟用雲端同步）';
    }

    function mountBar() {
      if (document.getElementById('shinee-sync-bar')) return;
      const bar = document.createElement('div');
      bar.id = 'shinee-sync-bar';
      bar.style.cssText = [
        'max-width:56rem',
        'margin:10px auto 0',
        'padding:6px 12px',
        'display:flex',
        'align-items:center',
        'justify-content:space-between',
        'gap:8px',
        'flex-wrap:wrap',
        'background:rgba(255,255,255,0.9)',
        'border:1px solid #b2ece0',
        'border-radius:14px',
        'font-family:"Inter","PingFang TC","Noto Sans TC",system-ui,sans-serif',
        'box-shadow:0 1px 4px rgba(13,92,80,0.06)'
      ].join(';');

      const left = document.createElement('div');
      left.style.cssText = 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0;';

      userBtn = document.createElement('button');
      userBtn.type = 'button';
      userBtn.title = '點此設定或切換暱稱（與記帳本共用身分）';
      userBtn.style.cssText = 'font-size:12px;font-weight:700;background:#d2f4ea;color:#083d35;padding:4px 10px;border-radius:9999px;border:none;cursor:pointer;white-space:nowrap;';
      userBtn.addEventListener('click', () => {
        const next = window.prompt('請輸入你的暱稱（與記帳本共用，手機與電腦輸入同一個暱稱即可同步）：', getUser());
        if (next === null) return;
        setUser(next);
        updateUserLabel();
        if (getUser()) pull(true);
        else setStatus('僅存本機（未設定暱稱）');
      });

      statusEl = document.createElement('span');
      statusEl.style.cssText = 'font-size:11px;font-weight:600;color:#1c7c6d;';

      left.appendChild(userBtn);
      left.appendChild(statusEl);

      const syncBtn = document.createElement('button');
      syncBtn.type = 'button';
      syncBtn.textContent = '🔄 同步';
      syncBtn.style.cssText = 'font-size:12px;font-weight:700;background:#ffffff;color:#0d5c50;border:1px solid #88d8c0;border-radius:10px;padding:4px 10px;cursor:pointer;white-space:nowrap;';
      syncBtn.addEventListener('click', () => {
        if (!getUser()) {
          const next = window.prompt('請先輸入暱稱（與記帳本共用）就能把資料同步到雲端：', '');
          if (next === null || !next.trim()) return;
          setUser(next);
          updateUserLabel();
        }
        pull(true);
      });

      const right = document.createElement('div');
      right.style.cssText = 'display:flex;align-items:center;gap:6px;';

      const exportBtn = document.createElement('button');
      exportBtn.type = 'button';
      exportBtn.textContent = '⬇️ 備份';
      exportBtn.title = '下載此頁資料的 JSON 備份檔';
      exportBtn.style.cssText = 'font-size:12px;font-weight:700;background:#f0fdfa;color:#0f766e;border:1px solid #99f6e4;border-radius:10px;padding:4px 9px;cursor:pointer;white-space:nowrap;';
      exportBtn.addEventListener('click', () => {
        try {
          const d = new Date();
          const ds = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
          const blob = new Blob([JSON.stringify(getData(), null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `shinee_${moduleName}_${ds}.json`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          setStatus(`✅ 已下載備份 (${timeStr()})`);
        } catch (e) {
          setStatus('⚠️ 備份匯出失敗');
        }
      });

      right.appendChild(exportBtn);
      right.appendChild(syncBtn);

      bar.appendChild(left);
      bar.appendChild(right);

      const wrap = document.createElement('div');
      wrap.style.cssText = 'padding:0 12px;';
      wrap.appendChild(bar);

      const mount = mountSelector ? document.querySelector(mountSelector) : null;
      if (mount && mount.parentNode) {
        mount.parentNode.insertBefore(wrap, mount);
      } else {
        document.body.insertBefore(wrap, document.body.firstChild);
      }

      updateUserLabel();
      setStatus(getUser() ? '準備同步...' : '未設定暱稱（僅存本機）');
    }

    async function pushNow() {
      const user = getUser();
      if (!user) {
        setStatus('未設定暱稱（僅存本機）');
        return false;
      }
      setStatus('☁️ 上傳中...');
      try {
        const res = await fetch(moduleEndpoint(user, moduleName), {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(getData())
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        setStatus(`☁️ 已同步 (${timeStr()})`);
        return true;
      } catch (e) {
        setStatus('⚠️ 離線中（已暫存本機）');
        return false;
      }
    }

    function schedulePush() {
      const user = getUser();
      if (!user) {
        setStatus('未設定暱稱（僅存本機）');
        return;
      }
      if (pushTimer) clearTimeout(pushTimer);
      setStatus('☁️ 待上傳...');
      pushTimer = setTimeout(() => {
        pushTimer = null;
        pushNow();
      }, 300);
    }

    async function pull() {
      const user = getUser();
      if (!user) {
        setStatus('未設定暱稱（僅存本機）');
        return false;
      }
      setStatus('🔄 同步中...');
      try {
        const res = await fetch(moduleEndpoint(user, moduleName));
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const cloud = await res.json();
        if (hasMeaningfulData(cloud)) {
          applyData(cloud);
          setStatus(`☁️ 已同步 (${timeStr()})`);
        } else if (hasMeaningfulData(getData())) {
          await pushNow();
        } else {
          setStatus(`☁️ 已連線 (${timeStr()})`);
        }
        return true;
      } catch (e) {
        setStatus('⚠️ 離線中（暫用本機）');
        return false;
      }
    }

    let lastPullAt = 0;
    function safeAutoPull() {
      if (!getUser()) return;
      const now = Date.now();
      if (now - lastPullAt < 15000) return;
      lastPullAt = now;
      pull();
    }
    function flushPendingPush() {
      if (pushTimer) {
        clearTimeout(pushTimer);
        pushTimer = null;
        pushNow();
      }
    }
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') flushPendingPush();
      else if (document.visibilityState === 'visible') safeAutoPull();
    });
    window.addEventListener('pagehide', flushPendingPush);
    window.addEventListener('online', () => { flushPendingPush(); safeAutoPull(); });

    mountBar();
    if (getUser()) { lastPullAt = Date.now(); pull(); }

    return { pull, pushNow, schedulePush, setStatus, updateUserLabel };
  }

  window.ShineeSync = {
    FIREBASE_BASE_URL,
    USER_KEY,
    getUser,
    setUser,
    safeUserKey,
    userRootEndpoint,
    moduleEndpoint,
    create
  };
})();
