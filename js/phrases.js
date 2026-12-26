(function () {
  const LANG_KEY = 'shinee_phrases_lang_v1';
  const FAV_KEY = 'shinee_phrases_favs_v1';

  const CATEGORIES = [
    { key: 'all', label: '全部' },
    { key: 'fav', label: '⭐ 常用收藏' },
    { key: 'concert', label: '🎤 演唱會現場' },
    { key: 'merch', label: '🛍️ 周邊＆換卡' },
    { key: 'food', label: '🍜 吃飯＆咖啡廳' },
    { key: 'diet', label: '🍽️ 飲食禁忌' },
    { key: 'move', label: '🚕 交通＆購物' },
    { key: 'hotel', label: '🏨 飯店＆住宿' },
    { key: 'basic', label: '🆘 緊急＆基礎' }
  ];

  const MEMBERS = [
    { key: 'onew', zh: '溫流', emoji: '🐰', ko: '온유', koPron: 'o-nyu', koKonger: '歐牛', ja: 'オニュ', jaPron: 'o-nyu', jaKonger: '歐牛' },
    { key: 'jonghyun', zh: '鐘鉉', emoji: '🐶', ko: '종현', koPron: 'jong-hyeon', koKonger: '鐘賢', ja: 'ジョンヒョン', jaPron: 'jon-hyon', jaKonger: '中翁' },
    { key: 'key', zh: 'KEY', emoji: '🐹', ko: '키', koPron: 'ki', koKonger: '基', ja: 'キー', jaPron: 'kī', jaKonger: '基' },
    { key: 'minho', zh: '珉豪', emoji: '🐿️', ko: '민호', koPron: 'min-ho', koKonger: '敏厚', ja: 'ミノ', jaPron: 'mi-no', jaKonger: '咪no' },
    { key: 'taemin', zh: '泰民', emoji: '🐥', ko: '태민', koPron: 'tae-min', koKonger: '太敏', ja: 'テミン', jaPron: 'te-min', jaKonger: '特敏' }
  ];

  const BUILTIN = {
    ko: [
      // 🎤 演唱會現場
      { cat: 'concert', zh: '請問這裡是哪個入口？', text: '입구가 어디예요?', konger: '一估嘎 歐低耶優', pron: 'ip-gu-ga eo-di-ye-yo' },
      { cat: 'concert', zh: '我要領取現場門票', text: '티켓 수령하러 왔어요.', konger: '替給 蘇留哈囉 瓦搜優', pron: 'ti-ket su-ryeong-ha-reo was-seo-yo' },
      { cat: 'concert', zh: '這是我的護照和訂票證明', text: '여기 여권이랑 예매 내역이요.', konger: '優gi 優滾一浪 耶妹 內優gi優', pron: 'yeo-gi yeo-gwon-i-rang ye-mae nae-yeo-gi-yo' },
      { cat: 'concert', zh: '請問身分驗證／手環在哪裡排？', text: '본인 확인 줄이 어디예요?', konger: '波寧 華ging 朱里 歐低耶優', pron: 'bo-nin hwa-gin ju-ri eo-di-ye-yo' },
      { cat: 'concert', zh: '請問洗手間在哪裡？', text: '화장실이 어디예요?', konger: '花醬希里 歐低耶優', pron: 'hwa-jang-sil-i eo-di-ye-yo' },
      { cat: 'concert', zh: '請問有寄物櫃嗎？', text: '물품 보관함 있나요?', konger: '木噗 波關韓 依拿優', pron: 'mul-pum bo-gwan-ham in-na-yo' },
      { cat: 'concert', zh: '這裡是我的座位嗎？', text: '여기가 제 자리 맞나요?', konger: '優gi嘎 切 價里 媽拿優', pron: 'yeo-gi-ga je ja-ri man-na-yo' },
      { cat: 'concert', zh: '不好意思，借過一下（我要進座位）', text: '실례합니다, 안쪽으로 지나갈게요.', konger: '希咧韓尼搭，安走估樓 機拿嘎給優', pron: 'sil-lye-ham-ni-da, an-jjo-geu-ro ji-na-gal-ge-yo' },
      { cat: 'concert', zh: '可以幫我拍一張照嗎？', text: '사진 한 장만 찍어주실 수 있나요?', konger: '撒金 韓 將滿 機勾主希 蘇 依拿優', pron: 'sa-jin han jang-man jji-geo-ju-sil su in-na-yo' },
      { cat: 'concert', zh: '請問現場可以拍照嗎？', text: '여기 사진 찍어도 되나요?', konger: '優gi 撒金 機勾豆 對拿優', pron: 'yeo-gi sa-jin jji-geo-do doe-na-yo' },
      { cat: 'concert', zh: '請問手機可以在這裡充電嗎？', text: '여기서 휴대폰 충전할 수 있나요?', konger: '優gi搜 休de彭 充終哈 蘇 依拿優', pron: 'yeo-gi-seo hyu-dae-pon chung-jeon-hal su in-na-yo' },
      { cat: 'concert', zh: '請問散場後出口怎麼走？', text: '나가는 출구가 어디예요?', konger: '拿嘎能 出估嘎 歐低耶優', pron: 'na-ga-neun chul-gu-ga eo-di-ye-yo' },

      // 🛍️ 周邊＆換卡
      { cat: 'merch', zh: '請問周邊在哪裡排隊？', text: 'MD 줄 어디예요?', konger: 'MD 朱 歐低耶優', pron: 'em-di jul eo-di-ye-yo' },
      { cat: 'merch', zh: '這個已經賣完了嗎？', text: '이거 품절됐나요?', konger: '一勾 噗酒對拿優', pron: 'i-geo pum-jeol-dwaen-na-yo' },
      { cat: 'merch', zh: '請問可以換 {M_ZH} 的小卡嗎？', text: '{M_TEXT} 포카로 교환 가능할까요?', konger: '{M_KONGER} 破卡樓 溝環 嘎能哈嘎唷', pron: '{M_PRON} po-ka-ro gyo-hwan ga-neung-hal-kka-yo', useMember: true },
      { cat: 'merch', zh: '請問您有 {M_ZH} 嗎？', text: '혹시 {M_TEXT} 있으세요?', konger: '吼希 {M_KONGER} 依斯塞優', pron: 'hok-si {M_PRON} is-seu-se-yo', useMember: true },
      { cat: 'merch', zh: '可以看一下卡況（對光）嗎？', text: '포카 하자 확인해도 될까요?', konger: '破卡 哈價 華ging黑豆 對嘎優', pron: 'po-ka ha-ja hwa-gin-hae-do doel-kka-yo' },
      { cat: 'merch', zh: '這是純分享的應援物，請拿一份！', text: '나눔이에요. 하나 받으세요!', konger: '拿努米耶優，哈拿 巴的塞優', pron: 'na-num-i-e-yo. ha-na ba-deu-se-yo' },
      { cat: 'merch', zh: '請問可以跟您拿一份應援物嗎？', text: '혹시 나눔 하나 받을 수 있을까요?', konger: '吼希 拿努 哈拿 巴的 蘇 依斯嘎優', pron: 'hok-si na-num ha-na ba-deul su is-seul-kka-yo' },
      { cat: 'merch', zh: '謝謝您跟我換卡！祝您看得開心！', text: '교환 감사합니다! 공연 재밌게 보세요!', konger: '溝環 甘撒韓尼搭！公優 接咪給 波塞優！', pron: 'gyo-hwan gam-sa-ham-ni-da! gong-yeon jae-mit-ge bo-se-yo' },
      { cat: 'merch', zh: '請問有 M 號嗎？', text: 'M 사이즈 있나요?', konger: 'M 撒一茲 依拿優', pron: 'em sa-i-jeu in-na-yo' },
      { cat: 'merch', zh: '請問有 L 號嗎？', text: 'L 사이즈 있나요?', konger: 'L 撒一茲 依拿優', pron: 'el sa-i-jeu in-na-yo' },
      { cat: 'merch', zh: '請問手燈（應援棒）有含電池嗎？', text: '응원봉에 건전지 포함되어 있나요?', konger: '嗯萬崩耶 滾終機 波含對歐 依拿優', pron: 'eung-won-bong-e geon-jeon-ji po-ham-doe-eo in-na-yo' },
      { cat: 'merch', zh: '我要買這幾個', text: '이걸로 주세요.', konger: '一勾樓 主塞優', pron: 'i-geol-lo ju-se-yo' },

      // 🍜 吃飯＆咖啡廳
      { cat: 'food', zh: '請問一個人可以嗎？', text: '혼자 와도 될까요?', konger: '洪加 瓦豆 對嘎優', pron: 'hon-ja wa-do doel-kka-yo' },
      { cat: 'food', zh: '請問有中文或英文菜單嗎？', text: '중국어나 영어 메뉴판 있나요?', konger: '中估勾拿 永歐 妹紐潘 依拿優', pron: 'jung-gu-geo-na yeong-eo me-nyu-pan in-na-yo' },
      { cat: 'food', zh: '我要點這個，謝謝', text: '이거 하나 주세요.', konger: '一勾 哈拿 主塞優', pron: 'i-geo ha-na ju-se-yo' },
      { cat: 'food', zh: '請幫我外帶', text: '포장해 주세요.', konger: '破醬嘿 主塞優', pron: 'po-jang-hae ju-se-yo' },
      { cat: 'food', zh: '我要在這裡內用', text: '여기서 먹고 갈게요.', konger: '優gi搜 摸勾 嘎給優', pron: 'yeo-gi-seo meok-go gal-ge-yo' },
      { cat: 'food', zh: '請不要加辣／做微辣', text: '덜 맵게 해 주세요.', konger: '透 妹給 嘿 主塞優', pron: 'deol maep-ge hae ju-se-yo' },
      { cat: 'food', zh: '請問完全不辣嗎？', text: '전혀 안 매운가요?', konger: '終休 安 妹翁嘎優', pron: 'jeon-hyeo an mae-un-ga-yo' },
      { cat: 'food', zh: '冰塊少一點，謝謝', text: '얼음 적게 넣어 주세요.', konger: '歐冷 糾給 諾歐 主塞優', pron: 'eo-reum jeok-ge neo-eo ju-se-yo' },
      { cat: 'food', zh: '可以再給我一點水嗎？', text: '물 좀 더 주세요.', konger: '木 終 透 主塞優', pron: 'mul jom deo ju-se-yo' },
      { cat: 'food', zh: '可以幫我續小菜嗎？', text: '반찬 좀 더 주세요.', konger: '班餐 終 透 主塞優', pron: 'ban-chan jom deo ju-se-yo' },
      { cat: 'food', zh: '請問可以給我衛生紙嗎？', text: '휴지 좀 주세요.', konger: '休機 終 主塞優', pron: 'hyu-ji jom ju-se-yo' },
      { cat: 'food', zh: '請問可以給我濕紙巾嗎？', text: '물티슈 좀 주세요.', konger: '木替休 終 主塞優', pron: 'mul-ti-syu jom ju-se-yo' },
      { cat: 'food', zh: '請問店裡的 Wi-Fi 密碼是多少？', text: '와이파이 비밀번호가 뭐예요?', konger: '瓦一趴一 比米奔吼嘎 摸耶優', pron: 'wa-i-pa-i bi-mil-beon-ho-ga mwo-ye-yo' },
      { cat: 'food', zh: '請問可以結帳嗎？', text: '계산해 주세요.', konger: '給撒嘿 主塞優', pron: 'gye-san-hae ju-se-yo' },

      // 🍽️ 飲食禁忌
      { cat: 'diet', zh: '我不吃香菜，麻煩不要加', text: '고수 빼 주세요.', konger: '勾蘇 貝 主塞優', pron: 'go-su ppae ju-se-yo' },
      { cat: 'diet', zh: '我不吃牛肉', text: '소고기 못 먹어요.', konger: '搜勾gi 莫 摸勾優', pron: 'so-go-gi mot meo-geo-yo' },
      { cat: 'diet', zh: '我不吃豬肉', text: '돼지고기 못 먹어요.', konger: '對機勾gi 莫 摸勾優', pron: 'dwae-ji-go-gi mot meo-geo-yo' },
      { cat: 'diet', zh: '我對海鮮過敏', text: '해산물 알레르기가 있어요.', konger: '黑撒木 阿勒勒gi嘎 依搜優', pron: 'hae-san-mul al-le-reu-gi-ga is-seo-yo' },
      { cat: 'diet', zh: '我對甲殼類（蝦／蟹）過敏', text: '갑각류 알레르기가 있어요.', konger: '嘎嘎流 阿勒勒gi嘎 依搜優', pron: 'gap-gak-ryu al-le-reu-gi-ga is-seo-yo' },
      { cat: 'diet', zh: '請問有哪些菜裡面有蝦子或螃蟹嗎？', text: '새우나 게가 들어간 메뉴가 있나요?', konger: '塞烏拿 給嘎 的樓幹 妹紐嘎 依拿優', pron: 'sae-u-na ge-ga deu-reo-gan me-nyu-ga in-na-yo' },
      { cat: 'diet', zh: '因為吃蝦子跟螃蟹會過敏', text: '새우랑 게를 먹으면 알레르기가 생겨요.', konger: '塞烏浪 給日 摸個miu 阿勒勒gi嘎 senㄍ一ㄡ優', pron: 'sae-u-rang ge-reul meo-geu-myeon al-le-reu-gi-ga saeng-gyeo-yo' },
      { cat: 'diet', zh: '我對花生／堅果過敏', text: '견과류 알레르기가 있어요.', konger: 'ㄍ一ㄡ瓜流 阿勒勒gi嘎 依搜優', pron: 'gyeon-gwa-ryu al-le-reu-gi-ga is-seo-yo' },
      { cat: 'diet', zh: '我不吃蔥，麻煩不要加', text: '파 빼 주세요.', konger: '趴 貝 主塞優', pron: 'pa ppae ju-se-yo' },
      { cat: 'diet', zh: '我不吃蒜，麻煩不要加', text: '마늘 빼 주세요.', konger: '媽能 貝 主塞優', pron: 'ma-neul ppae ju-se-yo' },
      { cat: 'diet', zh: '我不能吃辣，請幫我完全不辣', text: '매운 거 못 먹어요. 안 맵게 해 주세요.', konger: '妹翁 勾 莫 摸勾優，安 妹給 嘿 主塞優', pron: 'mae-un geo mot meo-geo-yo. an maep-ge hae ju-se-yo' },

      // 🚕 交通＆購物
      { cat: 'move', zh: '請帶我去這個地址', text: '이 주소로 가 주세요.', konger: '一 朱搜樓 嘎 主塞優', pron: 'i ju-so-ro ga ju-se-yo' },
      { cat: 'move', zh: '請幫我在前面停一下，我要下車', text: '앞에 세워 주세요.', konger: '阿培 塞歐 主塞優', pron: 'a-pe se-wo ju-se-yo' },
      { cat: 'move', zh: '請問這班車有到這個站嗎？', text: '이 열차 여기 가나요?', konger: '一 優洽 優gi 嘎拿優', pron: 'i yeol-cha yeo-gi ga-na-yo' },
      { cat: 'move', zh: '請問往哪個出口走？', text: '몇 번 출구로 가야 해요?', konger: 'miu 奔 出估樓 嘎呀 嘿優', pron: 'myeot beon chul-gu-ro ga-ya hae-yo' },
      { cat: 'move', zh: '請問這個多少錢？', text: '이거 얼마예요?', konger: '一勾 歐媽耶優', pron: 'i-geo eol-ma-ye-yo' },
      { cat: 'move', zh: '請幫我拿一個全新的／未拆封', text: '새 상품으로 주세요.', konger: '塞 桑噗木樓 主塞優', pron: 'sae sang-pu-meu-ro ju-se-yo' },
      { cat: 'move', zh: '請問可以試穿嗎？', text: '입어봐도 될까요?', konger: '一撥瓜豆 對嘎優', pron: 'i-beo-bwa-do doel-kka-yo' },
      { cat: 'move', zh: '可以刷海外信用卡嗎？', text: '해외 카드 결제 되나요?', konger: '黑維 卡的 ㄍ一ㄡ接 對拿優', pron: 'hae-oe ka-deu gyeol-je doe-na-yo' },
      { cat: 'move', zh: '請問可以退稅嗎？', text: '택스프리 되나요?', konger: '泰克斯普里 對拿優', pron: 'taek-seu-peu-ri doe-na-yo' },
      { cat: 'move', zh: '請給我一個袋子', text: '봉투 하나 주세요.', konger: '崩土 哈拿 主塞優', pron: 'bong-tu ha-na ju-se-yo' },
      { cat: 'move', zh: '請給我收據／明細，謝謝', text: '영수증 주세요.', konger: '永蘇曾 主塞優', pron: 'yeong-su-jeung ju-se-yo' },

      // 🏨 飯店＆住宿
      { cat: 'hotel', zh: '我要辦理入住（Check-in）', text: '체크인하고 싶어요.', konger: '切哭印哈勾 希破優', pron: 'che-keu-in-ha-go si-peo-yo' },
      { cat: 'hotel', zh: '我要辦理退房（Check-out）', text: '체크아웃하려고요.', konger: '切哭阿屋塔留勾優', pron: 'che-keu-a-ut-ha-ryeo-go-yo' },
      { cat: 'hotel', zh: '請問可以寄放行李嗎？', text: '짐 좀 맡길 수 있을까요?', konger: '機 終 媽gi 蘇 依斯嘎優', pron: 'jim jom mat-gil su is-seul-kka-yo' },
      { cat: 'hotel', zh: '請問 Wi-Fi 密碼是多少？', text: '와이파이 비밀번호가 뭐예요?', konger: '瓦一趴一 比米奔吼嘎 摸耶優', pron: 'wa-i-pa-i bi-mil-beon-ho-ga mwo-ye-yo' },
      { cat: 'hotel', zh: '可以多給我毛巾／瓶裝水嗎？', text: '수건이랑 물 좀 더 주세요.', konger: '蘇滾一浪 木 終 透 主塞優', pron: 'su-geo-ni-rang mul jom deo ju-se-yo' },
      { cat: 'hotel', zh: '房間的冷氣好像壞掉了', text: '에어컨이 안 돼요.', konger: 'ㄟ歐空一 安 對優', pron: 'e-eo-keo-ni an dwae-yo' },
      { cat: 'hotel', zh: '房間的暖氣好像壞掉了', text: '난방이 안 돼요.', konger: '難幫一 安 對優', pron: 'nan-bang-i an dwae-yo' },
      { cat: 'hotel', zh: '請問附近有便利商店嗎？', text: '근처에 편의점 있나요?', konger: '跟秋耶 編一中 依拿優', pron: 'geun-cheo-e pyeo-ni-jeom in-na-yo' },

      // 🆘 緊急＆基礎
      { cat: 'basic', zh: '不好意思／對不起', text: '죄송합니다.', konger: '切送韓尼搭', pron: 'joe-song-ham-ni-da' },
      { cat: 'basic', zh: '借過一下／請等一下', text: '잠시만요.', konger: '暫希滿優', pron: 'jam-si-man-yo' },
      { cat: 'basic', zh: '謝謝您！', text: '감사합니다!', konger: '甘撒韓尼搭', pron: 'gam-sa-ham-ni-da' },
      { cat: 'basic', zh: '沒關係／不用了，謝謝', text: '괜찮습니다. 감사합니다.', konger: '寬參司尼搭，甘撒韓尼搭', pron: 'gwaen-chan-seum-ni-da. gam-sa-ham-ni-da' },
      { cat: 'basic', zh: '我不會說韓文', text: '한국어 잘 못해요.', konger: '韓姑勾 價 莫嘿優', pron: 'han-gu-geo jal mot-hae-yo' },
      { cat: 'basic', zh: '我聽不太懂', text: '잘 이해 못했어요.', konger: '價 一嘿 莫嘿搜優', pron: 'jal i-hae mot-haes-seo-yo' },
      { cat: 'basic', zh: '請問能再說一次慢一點嗎？', text: '천천히 다시 말씀해 주세요.', konger: '秋秋希 他希 馬森嘿 主塞優', pron: 'cheon-cheon-hi da-si mal-sseum-hae ju-se-yo' },
      { cat: 'basic', zh: '請問可以寫下來給我看嗎？', text: '여기에 적어 주실 수 있나요?', konger: '優gi耶 秋勾 主希 蘇 依拿優', pron: 'yeo-gi-e jeo-geo ju-sil su in-na-yo' },
      { cat: 'basic', zh: '不好意思，可以幫幫我嗎？', text: '저기요, 좀 도와주실 수 있나요?', konger: '秋gi優，終 偷瓦主希 蘇 依拿優', pron: 'jeo-gi-yo, jom do-wa-ju-sil su in-na-yo' },
      { cat: 'basic', zh: '我的手機不見了', text: '휴대폰을 잃어버렸어요.', konger: '休de彭能 一樓波溜搜優', pron: 'hyu-dae-po-neul i-reo-beo-ryeos-seo-yo' },
      { cat: 'basic', zh: '我的錢包不見了', text: '지갑을 잃어버렸어요.', konger: '機嘎ber 一樓波溜搜優', pron: 'ji-ga-beul i-reo-beo-ryeos-seo-yo' },
      { cat: 'basic', zh: '請問最近的藥局在哪裡？', text: '가장 가까운 약국이 어디예요?', konger: '嘎醬 嘎嘎翁 呀估gi 歐低耶優', pron: 'ga-jang ga-kka-un yak-gu-gi eo-di-ye-yo' },
      { cat: 'hotel', zh: '請問早餐幾點開始？', text: '조식은 몇 시부터인가요?', konger: '周希根 喵 希布偷因嘎優', pron: 'jo-si-geun myeot si-bu-teo-in-ga-yo' },
      { cat: 'hotel', zh: '請問退房可以延後到幾點嗎？', text: '레이트 체크아웃 몇 시까지 가능한가요?', konger: '雷一特 切哭阿五 喵 希嘎機 嘎能韓嘎優', pron: 're-i-teu che-keu-a-ut myeot si-kka-ji ga-neung-han-ga-yo' },
      { cat: 'hotel', zh: '請問可以幫我叫計程車嗎？', text: '택시 좀 불러주실 수 있나요?', konger: 'ㄊㄟ希 終 布樓主希 蘇 依拿優', pron: 'taek-si jom bul-leo-ju-sil su in-na-yo' },
      { cat: 'basic', zh: '我的護照不見了，請問警察局在哪裡？', text: '여권을 잃어버렸어요. 경찰서가 어디예요?', konger: '優滾額 依樓波留搜優，宮擦搜嘎 歐低耶優', pron: 'yeo-gwo-neul i-reo-beo-ryeos-seo-yo. gyeong-chal-seo-ga eo-di-ye-yo' },
      { cat: 'basic', zh: '我身體不舒服，需要去醫院', text: '몸이 안 좋아서 병원에 가야 해요.', konger: '摸咪 安 佐阿搜 冰彎耶 嘎呀 黑優', pron: 'mo-mi an jo-a-seo byeong-wo-ne ga-ya hae-yo' },
      { cat: 'merch', zh: '請問這個每人限購幾個？', text: '이거 1인당 몇 개까지 살 수 있나요?', konger: '一勾 依林當 喵 給嘎機 撒 蘇 依拿優', pron: 'i-geo il-in-dang myeot gae-kka-ji sal su in-na-yo' },
      { cat: 'merch', zh: '請問買這個有附特典嗎？', text: '이거 구매하면 특전도 주나요?', konger: '一勾 估妹哈明 ㄊㄜˋ終豆 主拿優', pron: 'i-geo gu-mae-ha-myeon teuk-jeon-do ju-na-yo' },
      { cat: 'food', zh: '請問這杯可以做熱的嗎？', text: '이거 따뜻한 걸로 되나요?', konger: '一勾 打ㄊㄜˋ韓 勾樓 對拿優', pron: 'i-geo tta-tteu-tan geol-lo doe-na-yo' },
      { cat: 'food', zh: '請問可以做少甜一點嗎？', text: '덜 달게 해 주실 수 있나요?', konger: '偷 他給 黑 主希 蘇 依拿優', pron: 'deol dal-ge hae ju-sil su in-na-yo' },
      { cat: 'move', zh: '請問可以使用 Apple Pay 嗎？', text: '애플페이 결제 되나요?', konger: 'ㄝ噗佩一 溝切 對拿優', pron: 'ae-peul-pe-i gyeol-je doe-na-yo' }
    ],
    ja: [
      // 🎤 演唱會現場
      { cat: 'concert', zh: '請問這裡是哪個入口？', text: '入口はどこですか？', konger: '一里估七 瓦 都扣 ㄉㄟ斯嘎', pron: 'i-ri-gu-chi wa do-ko de-su ka' },
      { cat: 'concert', zh: '我要領取現場門票', text: 'チケットを引き換えに来ました。', konger: '七給偷 歐 希ki卡ㄟ 你 ki媽希他', pron: 'chi-ket-to o hi-ki-ka-e ni ki-ma-shi-ta' },
      { cat: 'concert', zh: '這是我的護照和電子票', text: 'パスポートと電子チケットです。', konger: '趴斯波偷 偷 den希 七給偷 ㄉㄟ斯', pron: 'pa-su-pō-to to den-shi chi-ket-to de-su' },
      { cat: 'concert', zh: '請問身分驗證在哪裡排？', text: '本人確認の列はどこですか？', konger: '翁寧 卡哭寧 no 咧滋 瓦 都扣 ㄉㄟ斯嘎', pron: 'hon-nin ka-ku-nin no re-tsu wa do-ko de-su ka' },
      { cat: 'concert', zh: '請問洗手間在哪裡？', text: 'トイレはどこですか？', konger: '偷一咧 瓦 都扣 ㄉㄟ斯嘎', pron: 'to-i-re wa do-ko de-su ka' },
      { cat: 'concert', zh: '請問有置物櫃嗎？', text: 'コインロッカーはありますか？', konger: '扣印 羅卡 瓦 阿里媽斯嘎', pron: 'ko-in rok-kā wa a-ri-ma-su ka' },
      { cat: 'concert', zh: '這是我的座位嗎？', text: 'ここは私の席ですか？', konger: '扣扣 瓦 瓦他希 no 塞ki ㄉㄟ斯嘎', pron: 'ko-ko wa wa-ta-shi no se-ki de-su ka' },
      { cat: 'concert', zh: '不好意思，借過一下（我要進座位）', text: 'すみません、通していただけますか？', konger: '斯咪媽sen，偷歐希鐵 一他大給媽斯嘎', pron: 'su-mi-ma-sen, tō-shi-te i-ta-da-ke-ma-su ka' },
      { cat: 'concert', zh: '可以幫我拍一張照嗎？', text: '写真を撮っていただけますか？', konger: '蝦信 歐 偷鐵 一他大給媽斯嘎', pron: 'sha-shin o tot-te i-ta-da-ke-ma-su ka' },
      { cat: 'concert', zh: '請問現場可以拍照嗎？', text: 'ここは撮影してもいいですか？', konger: '扣扣 瓦 撒滋ㄟ 希鐵某 一 ㄉㄟ斯嘎', pron: 'ko-ko wa sa-tsu-e-i shi-te mo ii de-su ka' },
      { cat: 'concert', zh: '請問手機可以在這裡充電嗎？', text: 'ここで充電してもいいですか？', konger: '扣扣 ㄉㄟ giu den 希鐵某 一 ㄉㄟ斯嘎', pron: 'ko-ko de jū-den shi-te mo ii de-su ka' },
      { cat: 'concert', zh: '請問散場後出口怎麼走？', text: '出口はどちらですか？', konger: 'ㄉㄟ估七 瓦 都七拉 ㄉㄟ斯嘎', pron: 'de-gu-chi wa do-chi-ra de-su ka' },

      // 🛍️ 周邊＆換卡
      { cat: 'merch', zh: '請問周邊在哪裡排隊？', text: 'グッズの列はどこですか？', konger: '古滋 no 咧滋 瓦 都扣 ㄉㄟ斯嘎', pron: 'gut-zu no re-tsu wa do-ko de-su ka' },
      { cat: 'merch', zh: '這個已經賣完了嗎？', text: 'これは売り切れですか？', konger: '扣咧 瓦 烏里ki咧 ㄉㄟ斯嘎', pron: 'ko-re wa u-ri-ki-re de-su ka' },
      { cat: 'merch', zh: '請問可以交換 {M_ZH} 的小卡嗎？', text: '{M_TEXT}のトレカ交換できますか？', konger: '{M_KONGER} no 偷咧卡 扣甘 ㄉㄟki媽斯嘎', pron: '{M_PRON} no to-re-ka kō-kan de-ki-ma-su ka', useMember: true },
      { cat: 'merch', zh: '請問您有 {M_ZH} 嗎？', text: '{M_TEXT}ありますか？', konger: '{M_KONGER} 阿里媽斯嘎', pron: '{M_PRON} a-ri-ma-su ka', useMember: true },
      { cat: 'merch', zh: '可以看一下卡況（傷痕）嗎？', text: 'トレカの状態を確認してもいいですか？', konger: '偷咧卡 no 久他一 歐 卡哭寧 希鐵某 一 ㄉㄟ斯嘎', pron: 'to-re-ka no jō-ta-i o ka-ku-nin shi-te mo ii de-su ka' },
      { cat: 'merch', zh: '這是純分享的應援物，請拿一份！', text: 'ソンムルです。どうぞ！', konger: '送木路 ㄉㄟ斯，豆走', pron: 'son-mu-ru de-su. dō-zo' },
      { cat: 'merch', zh: '請問可以跟您拿一份應援物嗎？', text: 'ソンムルいただけますか？', konger: '送木路 一他大給媽斯嘎', pron: 'son-mu-ru i-ta-da-ke-ma-su ka' },
      { cat: 'merch', zh: '謝謝您跟我換卡！祝您看得開心！', text: '交換ありがとうございます！楽しんでください！', konger: '扣甘 阿里嘎豆 勾雜一媽斯！他no新ㄉㄟ 哭大撒一！', pron: 'kō-kan a-ri-ga-tō go-za-i-ma-su! ta-no-shin-de ku-da-sa-i' },
      { cat: 'merch', zh: '請問有 M 號嗎？', text: 'Mサイズはありますか？', konger: 'M 撒一茲 瓦 阿里媽斯嘎', pron: 'e-mu sa-i-zu wa a-ri-ma-su ka' },
      { cat: 'merch', zh: '請問有 L 號嗎？', text: 'Lサイズはありますか？', konger: 'L 撒一茲 瓦 阿里媽斯嘎', pron: 'e-ru sa-i-zu wa a-ri-ma-su ka' },
      { cat: 'merch', zh: '請問手燈（應援棒）有含電池嗎？', text: 'ペンライトに電池は入っていますか？', konger: 'pen拉一偷 你 den七 瓦 哈一鐵 一媽斯嘎', pron: 'pen-ra-i-to ni den-chi wa ha-it-te i-ma-su ka' },
      { cat: 'merch', zh: '我要買這幾個', text: 'これをください。', konger: '扣咧 歐 哭大撒一', pron: 'ko-re o ku-da-sa-i' },

      // 🍜 吃飯＆咖啡廳
      { cat: 'food', zh: '請問一個人可以嗎？', text: '一人ですが、いいですか？', konger: '希偷里 ㄉㄟ斯嘎，一 ㄉㄟ斯嘎', pron: 'hi-to-ri de-su ga, ii de-su ka' },
      { cat: 'food', zh: '請問有中文或英文菜單嗎？', text: '中国語か英語のメニューはありますか？', konger: '丘估勾 嘎 ㄟ勾 no 妹紐 瓦 阿里媽斯嘎', pron: 'chū-go-ku-go ka e-i-go no me-nyū wa a-ri-ma-su ka' },
      { cat: 'food', zh: '我要點這個，謝謝', text: 'これをお願いします。', konger: '扣咧 歐 歐捏嘎一 希媽斯', pron: 'ko-re o o-ne-ga-i shi-ma-su' },
      { cat: 'food', zh: '請幫我外帶', text: 'テイクアウトでお願いします。', konger: '鐵一酷阿烏偷 ㄉㄟ 歐捏嘎一 希媽斯', pron: 'te-i-ku-a-u-to de o-ne-ga-i shi-ma-su' },
      { cat: 'food', zh: '我要在這裡內用', text: '店内で食べます。', konger: '天奈 ㄉㄟ 他杯媽斯', pron: 'ten-na-i de ta-be-ma-su' },
      { cat: 'food', zh: '請不要加辣／做微辣', text: '辛くないものでお願いします。', konger: '卡拉哭奈 某no ㄉㄟ 歐捏嘎一 希媽斯', pron: 'ka-ra-ku na-i mo-no de o-ne-ga-i shi-ma-su' },
      { cat: 'food', zh: '請問這道會辣嗎？', text: 'これは辛いですか？', konger: '扣咧 瓦 卡拉一 ㄉㄟ斯嘎', pron: 'ko-re wa ka-ra-i de-su ka' },
      { cat: 'food', zh: '請幫我做去冰／少冰', text: '氷少なめでお願いします。', konger: '扣里 斯哭拿妹 ㄉㄟ 歐捏嘎一 希媽斯', pron: 'kō-ri su-ku-na-me de o-ne-ga-i shi-ma-su' },
      { cat: 'food', zh: '可以給我一杯水嗎？', text: 'お水をもらえますか？', konger: '歐咪滋 歐 某拉ㄟ媽斯嘎', pron: 'o-mi-zu o mo-ra-e-ma-su ka' },
      { cat: 'food', zh: '請問有濕紙巾嗎？', text: 'おしぼりはありますか？', konger: '歐希波里 瓦 阿里媽斯嘎', pron: 'o-shi-bo-ri wa a-ri-ma-su ka' },
      { cat: 'food', zh: '請問有衛生紙嗎？', text: 'ティッシュはありますか？', konger: '替休 瓦 阿里媽斯嘎', pron: 'tis-shu wa a-ri-ma-su ka' },
      { cat: 'food', zh: '請問店裡的 Wi-Fi 密碼是多少？', text: 'Wi-Fiのパスワードは何ですか？', konger: 'Wi-Fi no 趴斯瓦豆 瓦 難 ㄉㄟ斯嘎', pron: 'wa-i-fa-i no pa-su-wā-do wa nan de-su ka' },
      { cat: 'food', zh: '請問可以結帳嗎？', text: 'お会計お願いします。', konger: '歐卡一給 歐捏嘎一 希媽斯', pron: 'o-ka-i-ke-i o-ne-ga-i shi-ma-su' },

      // 🍽️ 飲食禁忌
      { cat: 'diet', zh: '我不吃香菜，麻煩不要加', text: 'パクチー抜きでお願いします。', konger: '怕哭七 努ki ㄉㄟ 歐捏嘎一 希媽斯', pron: 'pa-ku-chī nu-ki de o-ne-ga-i shi-ma-su' },
      { cat: 'diet', zh: '我不吃牛肉', text: '牛肉は食べられません。', konger: 'giu你哭 瓦 他杯拉咧媽sen', pron: 'gyū-ni-ku wa ta-be-ra-re-ma-sen' },
      { cat: 'diet', zh: '我不吃豬肉', text: '豚肉は食べられません。', konger: '布他你哭 瓦 他杯拉咧媽sen', pron: 'bu-ta-ni-ku wa ta-be-ra-re-ma-sen' },
      { cat: 'diet', zh: '我對海鮮過敏', text: 'シーフードアレルギーがあります。', konger: '希呼豆 阿咧路gi 嘎 阿里媽斯', pron: 'shī-fū-do a-re-ru-gī ga a-ri-ma-su' },
      { cat: 'diet', zh: '我對甲殼類（蝦／蟹）過敏', text: '甲殻類アレルギーがあります。', konger: '扣卡哭類 阿咧路gi 嘎 阿里媽斯', pron: 'kō-ka-ku-rui a-re-ru-gī ga a-ri-ma-su' },
      { cat: 'diet', zh: '請問有哪些菜裡面有蝦子或螃蟹嗎？', text: 'エビやカニが入っている料理はどれですか？', konger: 'ㄟ比 呀 卡你 嘎 哈一鐵 一路 溜里 瓦 都咧 ㄉㄟ斯嘎', pron: 'e-bi ya ka-ni ga ha-it-te i-ru ryō-ri wa do-re de-su ka' },
      { cat: 'diet', zh: '因為吃蝦子跟螃蟹會過敏', text: 'エビとカニを食べるとアレルギーが出ます。', konger: 'ㄟ比 偷 卡你 歐 他杯路 偷 阿咧路gi 嘎 ㄉㄟ媽斯', pron: 'e-bi to ka-ni o ta-be-ru to a-re-ru-gī ga de-ma-su' },
      { cat: 'diet', zh: '我對花生過敏', text: 'ピーナッツアレルギーがあります。', konger: '皮拿滋 阿咧路gi 嘎 阿里媽斯', pron: 'pī-nat-tsu a-re-ru-gī ga a-ri-ma-su' },
      { cat: 'diet', zh: '我不吃蔥，麻煩不要加', text: 'ネギ抜きでお願いします。', konger: '捏gi 努ki ㄉㄟ 歐捏嘎一 希媽斯', pron: 'ne-gi nu-ki de o-ne-ga-i shi-ma-su' },
      { cat: 'diet', zh: '我不吃蒜，麻煩不要加', text: 'ニンニク抜きでお願いします。', konger: '您你哭 努ki ㄉㄟ 歐捏嘎一 希媽斯', pron: 'nin-ni-ku nu-ki de o-ne-ga-i shi-ma-su' },
      { cat: 'diet', zh: '我不能吃辣，請幫我完全不辣', text: '辛いものが苦手です。辛さなしでお願いします。', konger: '卡拉一 某no 嘎 你嘎鐵 ㄉㄟ斯，卡拉撒 拿希 ㄉㄟ 歐捏嘎一 希媽斯', pron: 'ka-ra-i mo-no ga ni-ga-te de-su. ka-ra-sa na-shi de o-ne-ga-i shi-ma-su' },

      // 🚕 交通＆購物
      { cat: 'move', zh: '請載我到這個地方', text: 'ここまでお願いします。', konger: '扣扣 媽ㄉㄟ 歐捏嘎一 希媽斯', pron: 'ko-ko ma-de o-ne-ga-i shi-ma-su' },
      { cat: 'move', zh: '請在前面方便的地方讓我下車', text: 'この辺で降ろしてください。', konger: '扣no hen ㄉㄟ 歐羅希鐵 哭大撒一', pron: 'ko-no hen de o-ro-shi-te ku-da-sa-i' },
      { cat: 'move', zh: '請問這班車有到這個站嗎？', text: 'この電車はここに停まりますか？', konger: '扣no den蝦 瓦 扣扣 你 偷媽里媽斯嘎', pron: 'ko-no den-sha wa ko-ko ni to-ma-ri-ma-su ka' },
      { cat: 'move', zh: '請問往哪個出口走？', text: '何番出口から出ればいいですか？', konger: '難斑 ㄉㄟ估七 卡拉 ㄉㄟ咧巴 一 ㄉㄟ斯嘎', pron: 'nan-ban de-gu-chi ka-ra de-re-ba ii de-su ka' },
      { cat: 'move', zh: '請問這個多少錢？', text: 'これはいくらですか？', konger: '扣咧 瓦 一哭拉 ㄉㄟ斯嘎', pron: 'ko-re wa i-ku-ra de-su ka' },
      { cat: 'move', zh: '請問有全新的／未拆封的嗎？', text: '新しいものはありますか？', konger: '阿他拉希 某no 瓦 阿里媽斯嘎', pron: 'a-ta-ra-shī mo-no wa a-ri-ma-su ka' },
      { cat: 'move', zh: '請問可以試穿嗎？', text: '試着してもいいですか？', konger: '希洽哭 希鐵某 一 ㄉㄟ斯嘎', pron: 'shi-cha-ku shi-te mo ii de-su ka' },
      { cat: 'move', zh: '可以刷信用卡嗎？', text: 'クレジットカードは使えますか？', konger: '哭咧基偷 卡豆 瓦 滋卡ㄟ媽斯嘎', pron: 'ku-re-jit-to kā-do wa tsu-ka-e-ma-su ka' },
      { cat: 'move', zh: '請問可以免稅嗎？', text: '免税できますか？', konger: 'men塞 ㄉㄟki媽斯嘎', pron: 'men-ze-i de-ki-ma-su ka' },
      { cat: 'move', zh: '請給我一個袋子', text: '袋をお願いします。', konger: '呼哭樓 歐 歐捏嘎一 希媽斯', pron: 'fu-ku-ro o o-ne-ga-i shi-ma-su' },
      { cat: 'move', zh: '請給我收據／明細，謝謝', text: 'レシートをください。', konger: '咧希偷 歐 哭大撒一', pron: 're-shī-to o ku-da-sa-i' },

      // 🏨 飯店＆住宿
      { cat: 'hotel', zh: '我要辦理入住（Check-in）', text: 'チェックインお願いします。', konger: '切哭印 歐捏嘎一 希媽斯', pron: 'chek-ku-in o-ne-ga-i shi-ma-su' },
      { cat: 'hotel', zh: '我要辦理退房（Check-out）', text: 'チェックアウトお願いします。', konger: '切哭阿烏偷 歐捏嘎一 希媽斯', pron: 'chek-ku-a-u-to o-ne-ga-i shi-ma-su' },
      { cat: 'hotel', zh: '請問可以寄放行李嗎？', text: '荷物を預かってもらえますか？', konger: '你某滋 歐 阿滋卡鐵 某拉ㄟ媽斯嘎', pron: 'ni-mo-tsu o a-zu-kat-te mo-ra-e-ma-su ka' },
      { cat: 'hotel', zh: '請問 Wi-Fi 密碼是多少？', text: 'Wi-Fiのパスワードは何ですか？', konger: 'Wi-Fi no 趴斯瓦豆 瓦 難 ㄉㄟ斯嘎', pron: 'wa-i-fa-i no pa-su-wā-do wa nan de-su ka' },
      { cat: 'hotel', zh: '可以多給我一條毛巾嗎？', text: 'タオルをもう一枚もらえますか？', konger: '他歐路 歐 某 一七買 某拉ㄟ媽斯嘎', pron: 'ta-o-ru o mō i-chi-ma-i mo-ra-e-ma-su ka' },
      { cat: 'hotel', zh: '可以多給我一瓶水嗎？', text: 'お水をもう一本もらえますか？', konger: '歐咪滋 歐 某 一蹦 某拉ㄟ媽斯嘎', pron: 'o-mi-zu o mō ip-pon mo-ra-e-ma-su ka' },
      { cat: 'hotel', zh: '房間的冷氣／暖氣好像怪怪的', text: 'エアコンの調子が悪いです。', konger: 'ㄟ阿空 no 丘希 嘎 瓦路一 ㄉㄟ斯', pron: 'e-a-kon no chō-shi ga wa-ru-i de-su' },
      { cat: 'hotel', zh: '請問附近有便利商店嗎？', text: '近くにコンビニはありますか？', konger: '七卡哭 你 空比你 瓦 阿里媽斯嘎', pron: 'chi-ka-ku ni kon-bi-ni wa a-ri-ma-su ka' },

      // 🆘 緊急＆基礎
      { cat: 'basic', zh: '不好意思／請問一下', text: 'すみません。', konger: '斯咪媽sen', pron: 'su-mi-ma-sen' },
      { cat: 'basic', zh: '非常謝謝您！', text: 'ありがとうございます！', konger: '阿里嘎豆 勾雜一媽斯', pron: 'a-ri-ga-tō go-za-i-ma-su' },
      { cat: 'basic', zh: '沒關係／不用了，謝謝', text: '大丈夫です。ありがとうございます。', konger: '大久布 ㄉㄟ斯，阿里嘎豆 勾雜一媽斯', pron: 'da-i-jō-bu de-su. a-ri-ga-tō go-za-i-ma-su' },
      { cat: 'basic', zh: '我不太會說日文', text: '日本語があまり話せません。', konger: '你洪勾 嘎 阿媽里 哈拿塞媽sen', pron: 'ni-hon-go ga a-ma-ri ha-na-se-ma-sen' },
      { cat: 'basic', zh: '我聽不太懂', text: 'よく分かりません。', konger: '優哭 瓦卡里媽sen', pron: 'yo-ku wa-ka-ri-ma-sen' },
      { cat: 'basic', zh: '請再說慢一點可以嗎？', text: 'もう少しゆっくりお願いします。', konger: '某 斯扣希 優哭里 歐捏嘎一 希媽斯', pron: 'mō su-ko-shi yuk-ku-ri o-ne-ga-i shi-ma-su' },
      { cat: 'basic', zh: '請問可以寫下來給我看嗎？', text: 'ここに書いていただけますか？', konger: '扣扣 你 卡一鐵 一他大給媽斯嘎', pron: 'ko-ko ni ka-i-te i-ta-da-ke-ma-su ka' },
      { cat: 'basic', zh: '不好意思，可以幫幫我嗎？', text: 'すみません、助けていただけますか？', konger: '斯咪媽sen，他斯給鐵 一他大給媽斯嘎', pron: 'su-mi-ma-sen, ta-su-ke-te i-ta-da-ke-ma-su ka' },
      { cat: 'basic', zh: '我的手機不見了', text: 'スマホをなくしました。', konger: '斯媽吼 歐 拿哭希媽希他', pron: 'su-ma-ho o na-ku-shi-ma-shi-ta' },
      { cat: 'basic', zh: '我的錢包不見了', text: '財布をなくしました。', konger: '撒一呼 歐 拿哭希媽希他', pron: 'sa-i-fu o na-ku-shi-ma-shi-ta' },
      { cat: 'basic', zh: '請問最近的藥妝店／藥局在哪？', text: '一番近い薬局はどこですか？', konger: '一七班 七卡一 呀哭kio哭 瓦 都扣 ㄉㄟ斯嘎', pron: 'i-chi-ban chi-ka-i yak-kyo-ku wa do-ko de-su ka' },
      { cat: 'hotel', zh: '請問早餐幾點開始？', text: '朝食は何時からですか？', konger: '邱修苦哇 難機卡拉 爹斯嘎', pron: 'chō-shoku wa nan-ji ka-ra de-su ka' },
      { cat: 'hotel', zh: '請問退房可以延後到幾點嗎？', text: 'レイトチェックアウトは何時まで可能ですか？', konger: '雷一偷切哭阿五偷哇 難機嗎爹 卡nou爹斯嘎', pron: 're-i-to chek-ku-a-u-to wa nan-ji ma-de ka-nō de-su ka' },
      { cat: 'hotel', zh: '請問可以幫我叫計程車嗎？', text: 'タクシーを呼んでいただけますか？', konger: '他哭希歐 永爹 一他打K嗎斯嘎', pron: 'ta-ku-shī o yon-de i-ta-da-ke-ma-su ka' },
      { cat: 'basic', zh: '借過一下', text: 'すみません、通ります。', konger: '蘇咪嗎sen，偷歐里嗎斯', pron: 'su-mi-ma-sen, tō-ri-ma-su' },
      { cat: 'basic', zh: '我的護照不見了，請問警察局在哪裡？', text: 'パスポートをなくしました。警察はどこですか？', konger: '帕斯波偷歐 拿哭希嗎希他，K撒促哇 都估爹斯嘎', pron: 'pa-su-pō-to o na-ku-shi-ma-shi-ta. kei-sa-tsu wa do-ko de-su ka' },
      { cat: 'basic', zh: '我身體不舒服，需要去醫院', text: '体調が悪いので病院に行きたいです。', konger: '他一邱嘎 瓦魯一no爹 ㄅㄧㄡ因尼 一基他一爹斯', pron: 'tai-chō ga wa-ru-i no-de byō-in ni i-ki-tai de-su' },
      { cat: 'merch', zh: '請問這個每人限購幾個？', text: 'これは一人何個まで買えますか？', konger: '扣雷哇 希偷里 難扣嗎爹 卡耶嗎斯嘎', pron: 'ko-re wa hi-to-ri nan-ko ma-de ka-e-ma-su ka' },
      { cat: 'merch', zh: '請問買這個有附特典嗎？', text: 'これを買うと特典は付きますか？', konger: '扣雷歐 卡五偷 偷哭ten哇 促基嗎斯嘎', pron: 'ko-re o ka-u to to-ku-ten wa tsu-ki-ma-su ka' },
      { cat: 'food', zh: '請問這杯可以做熱的嗎？', text: 'これはホットにできますか？', konger: '扣雷哇 吼偷尼 爹基嗎斯嘎', pron: 'ko-re wa hot-to ni de-ki-ma-su ka' },
      { cat: 'food', zh: '請問可以做少甜一點嗎？', text: '甘さ控えめにできますか？', konger: '阿嗎撒 希卡耶妹尼 爹基嗎斯嘎', pron: 'a-ma-sa hi-ka-e-me ni de-ki-ma-su ka' },
      { cat: 'move', zh: '請問可以使用 Apple Pay 嗎？', text: 'Apple Payは使えますか？', konger: '阿噗魯佩一哇 促卡耶嗎斯嘎', pron: 'ap-pu-ru pei wa tsu-ka-e-ma-su ka' }
    ]
  };

  let currentLang = loadLang();
  let activeCat = 'all';
  let activeMemberKey = 'taemin';
  let searchQuery = '';
  let favIds = loadFavs();
  let activeBigItem = null;
  let cloudSync = null;

  const el = {
    langBtns: document.querySelectorAll('[data-lang]'),
    categoryBar: document.getElementById('categoryBar'),
    memberSwitchBar: document.getElementById('memberSwitchBar'),
    phraseCount: document.getElementById('phraseCount'),
    searchInput: document.getElementById('searchInput'),
    phraseGrid: document.getElementById('phraseGrid'),
    emptyState: document.getElementById('emptyState'),
    bigCardModal: document.getElementById('bigCardModal'),
    bigCardCat: document.getElementById('bigCardCat'),
    bigCardMain: document.getElementById('bigCardMain'),
    bigCardKonger: document.getElementById('bigCardKonger'),
    bigCardPron: document.getElementById('bigCardPron'),
    bigCardZh: document.getElementById('bigCardZh'),
    closeBigBtn: document.getElementById('closeBigBtn'),
    bigSpeakBtn: document.getElementById('bigSpeakBtn'),
    bigCopyBtn: document.getElementById('bigCopyBtn'),
    toastContainer: document.getElementById('toastContainer')
  };

  function loadLang() {
    try {
      const v = localStorage.getItem(LANG_KEY);
      if (v === 'ko' || v === 'ja') return v;
    } catch (e) {}
    return 'ko';
  }

  function loadFavs() {
    try {
      const raw = localStorage.getItem(FAV_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return [];
  }

  function saveState(skipCloud = false) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(favIds)); } catch (e) {}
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

  function getActiveMember() {
    return MEMBERS.find(m => m.key === activeMemberKey) || MEMBERS[4];
  }

  function applyMemberTemplate(item) {
    if (!item.useMember) return item;
    const m = getActiveMember();
    const isJa = item.lang === 'ja';
    const mText = isJa ? m.ja : m.ko;
    const mPron = isJa ? m.jaPron : m.koPron;
    const mKonger = isJa ? m.jaKonger : m.koKonger;
    return {
      ...item,
      zh: item.zh.replace(/\{M_ZH\}/g, m.zh),
      text: item.text.replace(/\{M_TEXT\}/g, mText),
      pron: (item.pron || '').replace(/\{M_PRON\}/g, mPron),
      konger: (item.konger || '').replace(/\{M_KONGER\}/g, mKonger)
    };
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
    const builtins = (BUILTIN[currentLang] || []).map((p, idx) =>
      applyMemberTemplate({
        ...p,
        id: `bi-${currentLang}-${idx}`,
        lang: currentLang
      })
    );
    return builtins.sort((a, b) => {
      const af = favIds.includes(a.id) ? 0 : 1;
      const bf = favIds.includes(b.id) ? 0 : 1;
      return af - bf;
    });
  }

  function render() {
    el.langBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });

    el.categoryBar.innerHTML = CATEGORIES.map(c =>
      `<button type="button" data-cat="${c.key}" class="ph-cat-btn ${activeCat === c.key ? 'active' : ''}">${c.label}</button>`
    ).join('');

    el.memberSwitchBar.innerHTML = MEMBERS.map(m =>
      `<button type="button" data-member="${m.key}" class="ph-member-btn ${activeMemberKey === m.key ? 'active' : ''}">${m.emoji} ${m.zh}</button>`
    ).join('');

    const q = searchQuery.trim().toLowerCase();
    const list = getMergedList().filter(item => {
      if (activeCat === 'fav' && !favIds.includes(item.id)) return false;
      if (activeCat !== 'all' && activeCat !== 'fav' && item.cat !== activeCat) return false;
      if (!q) return true;
      return `${item.zh} ${item.text} ${item.konger || ''} ${item.pron || ''}`.toLowerCase().includes(q);
    });

    if (el.phraseCount) {
      el.phraseCount.textContent = `共 ${list.length} 句`;
    }

    if (!list.length) {
      el.phraseGrid.innerHTML = '';
      el.emptyState.classList.remove('hidden');
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    el.emptyState.classList.add('hidden');
    el.phraseGrid.innerHTML = list.map(item => {
      const isFav = favIds.includes(item.id);
      return `
      <article class="ph-card ${isFav ? 'is-fav' : ''}" data-open-big="${escapeHtml(item.id)}">
        <div class="flex items-center justify-between gap-2">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-50 text-teal-800 border border-teal-100">
            ${escapeHtml(catLabel(item.cat))}
          </span>
          <div class="flex items-center gap-0.5 shrink-0">
            <button type="button" data-fav="${escapeHtml(item.id)}" title="${isFav ? '取消收藏' : '收藏置頂'}" class="ph-star-btn ${isFav ? 'is-fav' : 'text-slate-400'} p-1.5 rounded-lg hover:bg-amber-50 cursor-pointer text-sm leading-none">
              ${isFav ? '★' : '☆'}
            </button>
            <button type="button" data-speak="${escapeHtml(item.id)}" title="朗讀" class="p-1.5 rounded-lg text-slate-500 hover:text-teal-700 hover:bg-teal-50 cursor-pointer">
              <i data-lucide="volume-2" class="w-4 h-4"></i>
            </button>
            <button type="button" data-copy="${escapeHtml(item.id)}" title="複製" class="p-1.5 rounded-lg text-slate-500 hover:text-teal-700 hover:bg-teal-50 cursor-pointer">
              <i data-lucide="copy" class="w-4 h-4"></i>
            </button>
          </div>
        </div>
        <button type="button" data-open-big="${escapeHtml(item.id)}" class="text-left cursor-pointer space-y-1 pt-0.5">
          <div class="text-lg font-black text-slate-900 leading-snug break-words">${escapeHtml(item.text)}</div>
          ${item.konger ? `<div class="text-xs font-extrabold text-amber-700">${escapeHtml(item.konger)}</div>` : ''}
          ${item.pron ? `<div class="text-[11px] font-semibold text-teal-700">${escapeHtml(item.pron)}</div>` : ''}
          <div class="text-xs font-bold text-slate-500">${escapeHtml(item.zh)}</div>
        </button>
      </article>
    `;
    }).join('');

    if (window.lucide) window.lucide.createIcons();
  }

  function openBig(item) {
    activeBigItem = item;
    el.bigCardCat.textContent = `${item.lang === 'ja' ? '🇯🇵' : '🇰🇷'} ${catLabel(item.cat)}`;
    el.bigCardMain.textContent = item.text;
    el.bigCardKonger.textContent = item.konger || '';
    el.bigCardKonger.classList.toggle('hidden', !item.konger);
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

  el.memberSwitchBar.addEventListener('click', e => {
    const btn = e.target.closest('[data-member]');
    if (!btn) return;
    activeMemberKey = btn.dataset.member;
    render();
  });

  el.searchInput.addEventListener('input', e => {
    searchQuery = e.target.value;
    render();
  });

  el.phraseGrid.addEventListener('click', e => {
    const favBtn = e.target.closest('[data-fav]');
    if (favBtn) {
      e.stopPropagation();
      const id = favBtn.dataset.fav;
      if (favIds.includes(id)) favIds = favIds.filter(x => x !== id);
      else favIds.push(id);
      saveState();
      render();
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

  render();
  if (window.ShineeSync) {
    cloudSync = window.ShineeSync.create({
      moduleName: 'phrases',
      mountSelector: 'main',
      getData: () => ({ favs: favIds }),
      applyData: (cloud) => {
        if (cloud && typeof cloud === 'object' && Array.isArray(cloud.favs)) {
          favIds = cloud.favs;
          saveState(true);
          render();
        }
      }
    });
  }
})();
