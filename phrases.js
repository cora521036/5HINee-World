(function () {
  const LANG_KEY = 'shinee_phrases_lang_v1';
  const CUSTOM_KEY = 'shinee_phrases_custom_v1';

  const CATEGORIES = [
    { key: 'all', label: '全部' },
    { key: 'concert', label: '🎤 演唱會現場' },
    { key: 'merch', label: '🛍️ 周邊＆換卡' },
    { key: 'food', label: '🍜 吃飯＆咖啡廳' },
    { key: 'move', label: '🚕 交通＆購物' },
    { key: 'basic', label: '🆘 緊急＆基礎' }
  ];

  const BUILTIN = {
    ko: [
      { cat: 'concert', zh: '請問這裡是哪個入口？', text: '입구가 어디예요?', pron: 'ip-gu-ga eo-di-ye-yo' },
      { cat: 'concert', zh: '我要領取現場門票', text: '티켓 수령하러 왔어요.', pron: 'ti-ket su-ryeong-ha-reo was-seo-yo' },
      { cat: 'concert', zh: '請問洗手間在哪裡？', text: '화장실이 어디예요?', pron: 'hwa-jang-sil-i eo-di-ye-yo' },
      { cat: 'concert', zh: '請問有寄物櫃嗎？', text: '물품 보관함 있나요?', pron: 'mul-pum bo-gwan-ham in-na-yo' },
      { cat: 'concert', zh: '這裡是我的座位嗎？', text: '여기가 제 자리 맞나요?', pron: 'yeo-gi-ga je ja-ri man-na-yo' },
      { cat: 'concert', zh: '可以幫我拍一張照嗎？', text: '사진 한 장만 찍어주실 수 있나요?', pron: 'sa-jin han jang-man jji-geo-ju-sil su in-na-yo' },
      { cat: 'merch', zh: '請問周邊在哪裡排隊？', text: 'MD 줄 어디예요?', pron: 'em-di jul eo-di-ye-yo' },
      { cat: 'merch', zh: '這個已經賣完了嗎？', text: '이거 품절됐나요?', pron: 'i-geo pum-jeol-dwaen-na-yo' },
      { cat: 'merch', zh: '請問這個可以換小卡嗎？', text: '포카 교환 가능할까요?', pron: 'po-ka gyo-hwan ga-neung-hal-kka-yo' },
      { cat: 'merch', zh: '不好意思，請問您有抽到這張嗎？', text: '혹시 이 멤버 있으세요?', pron: 'hok-si i mem-beo is-seu-se-yo' },
      { cat: 'merch', zh: '這是純分享的應援物，請拿一份！', text: '나눔이에요. 하나 받으세요!', pron: 'na-num-i-e-yo. ha-na ba-deu-se-yo' },
      { cat: 'merch', zh: '請問有 L 號嗎？', text: 'L 사이즈 있나요?', pron: 'el sa-i-jeu in-na-yo' },
      { cat: 'food', zh: '請問一個人可以嗎？', text: '혼자 와도 될까요?', pron: 'hon-ja wa-do doel-kka-yo' },
      { cat: 'food', zh: '請幫我外帶', text: '포장해 주세요.', pron: 'po-jang-hae ju-se-yo' },
      { cat: 'food', zh: '我要在這裡內用', text: '여기서 먹고 갈게요.', pron: 'yeo-gi-seo meok-go gal-ge-yo' },
      { cat: 'food', zh: '請不要加辣／做微辣', text: '덜 맵게 해 주세요.', pron: 'deol maep-ge hae ju-se-yo' },
      { cat: 'food', zh: '冰塊少一點，謝謝', text: '얼음 적게 넣어 주세요.', pron: 'eo-reum jeok-ge neo-eo ju-se-yo' },
      { cat: 'food', zh: '請問可以結帳嗎？', text: '계산해 주세요.', pron: 'gye-san-hae ju-se-yo' },
      { cat: 'move', zh: '請帶我去這個地址', text: '이 주소로 가 주세요.', pron: 'i ju-so-ro ga ju-se-yo' },
      { cat: 'move', zh: '可以刷海外信用卡嗎？', text: '해외 카드 결제 되나요?', pron: 'hae-oe ka-deu gyeol-je doe-na-yo' },
      { cat: 'move', zh: '請問可以退稅嗎？', text: '택스프리 되나요?', pron: 'taek-seu-peu-ri doe-na-yo' },
      { cat: 'move', zh: '請給我一個袋子', text: '봉투 하나 주세요.', pron: 'bong-tu ha-na ju-se-yo' },
      { cat: 'basic', zh: '不好意思／借過一下', text: '죄송합니다 / 잠시만요.', pron: 'joe-song-ham-ni-da / jam-si-man-yo' },
      { cat: 'basic', zh: '謝謝您！', text: '감사합니다!', pron: 'gam-sa-ham-ni-da' },
      { cat: 'basic', zh: '我不會說韓文', text: '한국어 잘 못해요.', pron: 'han-gu-geo jal mot-hae-yo' },
      { cat: 'basic', zh: '請問能再說一次慢一點嗎？', text: '천천히 다시 말씀해 주세요.', pron: 'cheon-cheon-hi da-si mal-sseum-hae ju-se-yo' }
    ],
    ja: [
      { cat: 'concert', zh: '請問這裡是哪個入口？', text: '入口はどこですか？', pron: 'i-ri-gu-chi wa do-ko de-su ka' },
      { cat: 'concert', zh: '請問洗手間在哪裡？', text: 'トイレはどこですか？', pron: 'to-i-re wa do-ko de-su ka' },
      { cat: 'concert', zh: '請問有置物櫃嗎？', text: 'コインロッカーはありますか？', pron: 'ko-in rok-kā wa a-ri-ma-su ka' },
      { cat: 'concert', zh: '這是我的座位嗎？', text: 'ここは私の席ですか？', pron: 'ko-ko wa wa-ta-shi no se-ki de-su ka' },
      { cat: 'concert', zh: '可以幫我拍一張照嗎？', text: '写真を撮っていただけますか？', pron: 'sha-shin o tot-te i-ta-da-ke-ma-su ka' },
      { cat: 'merch', zh: '請問周邊在哪裡排隊？', text: 'グッズの列はどこですか？', pron: 'gut-zu no re-tsu wa do-ko de-su ka' },
      { cat: 'merch', zh: '這個已經賣完了嗎？', text: 'これは売り切れですか？', pron: 'ko-re wa u-ri-ki-re de-su ka' },
      { cat: 'merch', zh: '請問可以交換小卡嗎？', text: 'トレカの交換はできますか？', pron: 'to-re-ka no kō-kan wa de-ki-ma-su ka' },
      { cat: 'merch', zh: '這是純分享的應援物，請拿一份！', text: 'ソンムルです。どうぞ！', pron: 'son-mu-ru de-su. dō-zo' },
      { cat: 'merch', zh: '請問有 L 號嗎？', text: 'Lサイズはありますか？', pron: 'e-ru sa-i-zu wa a-ri-ma-su ka' },
      { cat: 'food', zh: '請問一個人可以嗎？', text: '一人ですが、いいですか？', pron: 'hi-to-ri de-su ga, ii de-su ka' },
      { cat: 'food', zh: '請幫我外帶', text: 'テイクアウトでお願いします。', pron: 'te-i-ku-a-u-to de o-ne-ga-i shi-ma-su' },
      { cat: 'food', zh: '我要在這裡內用', text: '店内で食べます。', pron: 'ten-na-i de ta-be-ma-su' },
      { cat: 'food', zh: '請幫我做去冰／少冰', text: '氷少なめでお願いします。', pron: 'kō-ri su-ku-na-me de o-ne-ga-i shi-ma-su' },
      { cat: 'food', zh: '請問可以結帳嗎？', text: 'お会計お願いします。', pron: 'o-ka-i-ke-i o-ne-ga-i shi-ma-su' },
      { cat: 'move', zh: '請載我到這個地方', text: 'ここまでお願いします。', pron: 'ko-ko ma-de o-ne-ga-i shi-ma-su' },
      { cat: 'move', zh: '可以刷信用卡嗎？', text: 'クレジットカードは使えますか？', pron: 'ku-re-jit-to kā-do wa tsu-ka-e-ma-su ka' },
      { cat: 'move', zh: '請問可以免稅嗎？', text: '免税できますか？', pron: 'men-ze-i de-ki-ma-su ka' },
      { cat: 'move', zh: '請給我一個袋子', text: '袋をお願いします。', pron: 'fu-ku-ro o o-ne-ga-i shi-ma-su' },
      { cat: 'basic', zh: '不好意思／請問一下', text: 'すみません。', pron: 'su-mi-ma-sen' },
      { cat: 'basic', zh: '非常謝謝您！', text: 'ありがとうございます！', pron: 'a-ri-ga-tō go-za-i-ma-su' },
      { cat: 'basic', zh: '我不太會說日文', text: '日本語があまり話せません。', pron: 'ni-hon-go ga a-ma-ri ha-na-se-ma-sen' },
      { cat: 'basic', zh: '請再說慢一點可以嗎？', text: 'もう少しゆっくりお願いします。', pron: 'mō su-ko-shi yuk-ku-ri o-ne-ga-i shi-ma-su' }
    ]
  };

  let currentLang = loadLang();
  let activeCat = 'all';
  let searchQuery = '';
  let customPhrases = loadCustom();
  let activeBigItem = null;
  let cloudSync = null;

  const el = {
    langBtns: document.querySelectorAll('[data-lang]'),
    categoryBar: document.getElementById('categoryBar'),
    searchInput: document.getElementById('searchInput'),
    phraseGrid: document.getElementById('phraseGrid'),
    emptyState: document.getElementById('emptyState'),
    addPhraseBtn: document.getElementById('addPhraseBtn'),
    bigCardModal: document.getElementById('bigCardModal'),
    bigCardCat: document.getElementById('bigCardCat'),
    bigCardMain: document.getElementById('bigCardMain'),
    bigCardPron: document.getElementById('bigCardPron'),
    bigCardZh: document.getElementById('bigCardZh'),
    closeBigBtn: document.getElementById('closeBigBtn'),
    bigSpeakBtn: document.getElementById('bigSpeakBtn'),
    bigCopyBtn: document.getElementById('bigCopyBtn'),
    addModal: document.getElementById('addModal'),
    closeAddBtn: document.getElementById('closeAddBtn'),
    cancelAddBtn: document.getElementById('cancelAddBtn'),
    addForm: document.getElementById('addForm'),
    phLang: document.getElementById('phLang'),
    phCat: document.getElementById('phCat'),
    phZh: document.getElementById('phZh'),
    phText: document.getElementById('phText'),
    phPron: document.getElementById('phPron'),
    toastContainer: document.getElementById('toastContainer')
  };

  function loadLang() {
    try {
      const v = localStorage.getItem(LANG_KEY);
      if (v === 'ko' || v === 'ja') return v;
    } catch (e) {}
    return 'ko';
  }

  function loadCustom() {
    try {
      const raw = localStorage.getItem(CUSTOM_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return [];
  }

  function saveCustom(skipCloud = false) {
    try { localStorage.setItem(CUSTOM_KEY, JSON.stringify(customPhrases)); } catch (e) {}
    if (!skipCloud && cloudSync) cloudSync.schedulePush();
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function catLabel(key) {
    const found = CATEGORIES.find(c => c.key === key);
    return found ? found.label : key;
  }

  function showToast(msg) {
    const div = document.createElement('div');
    div.className = 'ph-toast';
    div.textContent = msg;
    el.toastContainer.appendChild(div);
    setTimeout(() => div.remove(), 1900);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => showToast('已複製句子！')).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showToast('已複製句子！'); } catch (e) {}
    ta.remove();
  }

  function speakText(text, lang) {
    if (!('speechSynthesis' in window)) {
      showToast('此瀏覽器不支援語音朗讀');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang === 'ja' ? 'ja-JP' : 'ko-KR';
      u.rate = 0.9;
      window.speechSynthesis.speak(u);
    } catch (e) {
      showToast('語音朗讀暫時無法使用');
    }
  }

  function getMergedList() {
    const customs = customPhrases
      .filter(p => p.lang === currentLang)
      .map(p => ({ ...p, custom: true }));
    const builtins = (BUILTIN[currentLang] || []).map((p, idx) => ({
      ...p,
      id: `bi-${currentLang}-${idx}`,
      lang: currentLang,
      custom: false
    }));
    return [...customs, ...builtins];
  }

  function render() {
    el.langBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });

    el.categoryBar.innerHTML = CATEGORIES.map(c =>
      `<button type="button" data-cat="${c.key}" class="ph-cat-btn ${activeCat === c.key ? 'active' : ''}">${c.label}</button>`
    ).join('');

    const q = searchQuery.trim().toLowerCase();
    const list = getMergedList().filter(item => {
      if (activeCat !== 'all' && item.cat !== activeCat) return false;
      if (!q) return true;
      return `${item.zh} ${item.text} ${item.pron || ''}`.toLowerCase().includes(q);
    });

    if (!list.length) {
      el.phraseGrid.innerHTML = '';
      el.emptyState.classList.remove('hidden');
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    el.emptyState.classList.add('hidden');
    el.phraseGrid.innerHTML = list.map(item => `
      <article class="ph-card" data-open-big="${escapeHtml(item.id)}">
        <div class="flex items-center justify-between gap-2">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-50 text-teal-800 border border-teal-100">
            ${escapeHtml(catLabel(item.cat))}${item.custom ? ' · 自訂' : ''}
          </span>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" data-speak="${escapeHtml(item.id)}" title="朗讀" class="p-1.5 rounded-lg text-slate-500 hover:text-teal-700 hover:bg-teal-50 cursor-pointer">
              <i data-lucide="volume-2" class="w-4 h-4"></i>
            </button>
            <button type="button" data-copy="${escapeHtml(item.id)}" title="複製" class="p-1.5 rounded-lg text-slate-500 hover:text-teal-700 hover:bg-teal-50 cursor-pointer">
              <i data-lucide="copy" class="w-4 h-4"></i>
            </button>
            ${item.custom ? `<button type="button" data-del-custom="${escapeHtml(item.id)}" title="刪除自訂" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>` : ''}
          </div>
        </div>
        <button type="button" data-open-big="${escapeHtml(item.id)}" class="text-left cursor-pointer space-y-1 pt-0.5">
          <div class="text-lg font-black text-slate-900 leading-snug break-words">${escapeHtml(item.text)}</div>
          ${item.pron ? `<div class="text-[11px] font-semibold text-teal-700">${escapeHtml(item.pron)}</div>` : ''}
          <div class="text-xs font-bold text-slate-500">${escapeHtml(item.zh)}</div>
        </button>
      </article>
    `).join('');

    if (window.lucide) window.lucide.createIcons();
  }

  function openBig(item) {
    activeBigItem = item;
    el.bigCardCat.textContent = `${item.lang === 'ja' ? '🇯🇵' : '🇰🇷'} ${catLabel(item.cat)}`;
    el.bigCardMain.textContent = item.text;
    el.bigCardPron.textContent = item.pron || '';
    el.bigCardPron.classList.toggle('hidden', !item.pron);
    el.bigCardZh.textContent = item.zh;
    el.bigCardModal.classList.remove('hidden');
  }

  function findItem(id) {
    return getMergedList().find(x => x.id === id) || null;
  }

  // Events
  el.langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentLang = btn.dataset.lang;
      try { localStorage.setItem(LANG_KEY, currentLang); } catch (e) {}
      render();
    });
  });

  el.categoryBar.addEventListener('click', e => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    activeCat = btn.dataset.cat;
    render();
  });

  el.searchInput.addEventListener('input', e => {
    searchQuery = e.target.value;
    render();
  });

  el.phraseGrid.addEventListener('click', e => {
    const delBtn = e.target.closest('[data-del-custom]');
    if (delBtn) {
      e.stopPropagation();
      const id = delBtn.dataset.delCustom;
      customPhrases = customPhrases.filter(p => p.id !== id);
      saveCustom();
      render();
      showToast('已刪除自訂字卡');
      return;
    }
    const speakBtn = e.target.closest('[data-speak]');
    if (speakBtn) {
      e.stopPropagation();
      const item = findItem(speakBtn.dataset.speak);
      if (item) speakText(item.text, item.lang);
      return;
    }
    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
      e.stopPropagation();
      const item = findItem(copyBtn.dataset.copy);
      if (item) copyText(item.text);
      return;
    }
    const bigTrigger = e.target.closest('[data-open-big]');
    if (bigTrigger) {
      const item = findItem(bigTrigger.dataset.openBig);
      if (item) openBig(item);
    }
  });

  el.bigCardModal.addEventListener('click', e => {
    if (e.target.dataset.closeBig) el.bigCardModal.classList.add('hidden');
  });
  el.closeBigBtn.addEventListener('click', () => el.bigCardModal.classList.add('hidden'));
  el.bigSpeakBtn.addEventListener('click', () => {
    if (activeBigItem) speakText(activeBigItem.text, activeBigItem.lang);
  });
  el.bigCopyBtn.addEventListener('click', () => {
    if (activeBigItem) copyText(activeBigItem.text);
  });

  el.addPhraseBtn.addEventListener('click', () => {
    el.addForm.reset();
    el.phLang.value = currentLang;
    el.phCat.value = activeCat !== 'all' ? activeCat : 'merch';
    el.addModal.classList.remove('hidden');
  });
  el.closeAddBtn.addEventListener('click', () => el.addModal.classList.add('hidden'));
  el.cancelAddBtn.addEventListener('click', () => el.addModal.classList.add('hidden'));
  el.addModal.addEventListener('click', e => {
    if (e.target.dataset.closeAdd) el.addModal.classList.add('hidden');
  });

  el.addForm.addEventListener('submit', e => {
    e.preventDefault();
    const zh = el.phZh.value.trim();
    const text = el.phText.value.trim();
    if (!zh || !text) return;
    const lang = el.phLang.value;
    customPhrases.unshift({
      id: 'cp-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5),
      lang,
      cat: el.phCat.value,
      zh,
      text,
      pron: el.phPron.value.trim()
    });
    currentLang = lang;
    saveCustom();
    el.addModal.classList.add('hidden');
    render();
    showToast('已新增自訂急救卡！');
  });

  render();
  if (window.ShineeSync) {
    cloudSync = window.ShineeSync.create({
      moduleName: 'phrases',
      mountSelector: 'main',
      getData: () => customPhrases,
      applyData: (cloud) => {
        if (Array.isArray(cloud)) {
          customPhrases = cloud;
          saveCustom(true);
          render();
        }
      }
    });
  }
})();