/* 5HINee World Hub — 共用小卡／周邊圖鑑資料檔
 * 由管理員統一維護，所有使用者共用這份目錄；
 * 個人的「已收 / 收購中 / 待收」狀態各自同步至 Firebase 雲端。
 * 分類：專輯、小卡（含專卡與簽售特典卡）、周邊、DVD、藍光
 */
window.SHINEE_COLLECTION_DATA = {
  series: [
    {
      id: 's-shiny-foundation',
      year: 2026,
      date: '2026/12',
      member: 'JONGHYUN',
      title: '閃光基金會 · BIDDAM（재단법인 빛이나）',
      emoji: '✨',
      bg: '#ffffff',
      img: '../images/shiny_foundation_cover.jpg'
    },
    {
      id: 's-from-all-of-us-2026',
      year: 2026,
      date: '2026/12/22',
      member: 'ALL',
      title: 'FROM ALL OF US: KEYBOARD DIY EVENT',
      emoji: '🎄',
      bg: '#f0f9ff',
      img: '../images/fromallofus_cover.jpg'
    },
    {
      id: 's-sg-2027',
      year: 2027,
      date: '2026/12/24',
      member: 'ALL',
      title: "2027 Season's Greetings",
      emoji: '📅',
      bg: '#f8fafc',
      img: '../images/sg2027_cover.jpg'
    },
    {
      id: 's-kwangya-seoul',
      year: 2026,
      date: '2026/10/21',
      member: 'ALL',
      title: 'SHINee x KWANGYA@SEOUL MD',
      emoji: '💎',
      bg: '#f4fbf9',
      img: '../images/kwangya_cover.jpg'
    },
    {
      id: 's-replay-2008',
      year: 2008,
      date: '2008/05/22',
      member: 'ALL',
      title: 'Replay (1st Mini Album)',
      emoji: '💿',
      bg: '#f8fafc',
      img: '../images/replay_2008_kr.jpg'
    }
  ],
  items: [    // 閃光基金會 · BIDDAM（재단법인 빛이나）
    { id: 'sf-dear-days',     series: 's-shiny-foundation', member: 'JONGHYUN', cat: '周邊', title: 'Dear, Days - MINI POSTER BOOK（20 張）', emoji: '🖼️', img: '../images/shiny_dear_days.jpg' },
    { id: 'sf-handcream-set', series: 's-shiny-foundation', member: 'JONGHYUN', cat: '周邊', title: 'BIDDAM 香氛護手霜組（April & December）', emoji: '🧴', img: '../images/shiny_handcream_set.jpg' },

    // FROM ALL OF US: KEYBOARD DIY EVENT (2026/12/22 - 2027/01/22)
    { id: 'faou-pouch-shinee', series: 's-from-all-of-us-2026', member: 'ALL', cat: '周邊', title: 'Christmas DIY 鍵盤收納包（SHINee ver.）', emoji: '🎄', img: '../images/fromallofus_shinee_pouch.jpg' },

    // 2027 Season's Greetings
    { id: 'sg27-ow-a',   series: 's-sg-2027',       member: 'ONEW',   cat: '小卡', title: '配置小卡 A（溫流）',   emoji: '🐰', img: '../images/sg2027_onew_a.jpg' },
    { id: 'sg27-ky-a',   series: 's-sg-2027',       member: 'KEY',    cat: '小卡', title: '配置小卡 A（KEY）',    emoji: '🐹', img: '../images/sg2027_key_a.jpg' },
    { id: 'sg27-mh-a',   series: 's-sg-2027',       member: 'MINHO',  cat: '小卡', title: '配置小卡 A（珉豪）',   emoji: '🐿️', img: '../images/sg2027_minho_a.jpg' },
    { id: 'sg27-tm-a',   series: 's-sg-2027',       member: 'TAEMIN', cat: '小卡', title: '配置小卡 A（泰民）',   emoji: '🐥', img: '../images/sg2027_taemin_a.jpg' },
    { id: 'sg27-ow-b',   series: 's-sg-2027',       member: 'ONEW',   cat: '小卡', title: '配置小卡 B（溫流）',   emoji: '🐰', img: '../images/sg2027_onew_b.jpg' },
    { id: 'sg27-ky-b',   series: 's-sg-2027',       member: 'KEY',    cat: '小卡', title: '配置小卡 B（KEY）',    emoji: '🐹', img: '../images/sg2027_key_b.jpg' },
    { id: 'sg27-mh-b',   series: 's-sg-2027',       member: 'MINHO',  cat: '小卡', title: '配置小卡 B（珉豪）',   emoji: '🐿️', img: '../images/sg2027_minho_b.jpg' },
    { id: 'sg27-tm-b',   series: 's-sg-2027',       member: 'TAEMIN', cat: '小卡', title: '配置小卡 B（泰民）',   emoji: '🐥', img: '../images/sg2027_taemin_b.jpg' },
    // 2027 Season's Greetings「THE AMP ROOM」後續 MD
    { id: 'sg27-amp-photo-set', series: 's-sg-2027',       member: 'ALL',    cat: '周邊', title: 'PHOTO SET（四格照 2 張／明信片 4 張／摺疊海報 1 張）', emoji: '🖼️', img: '../images/sg2027_amp_photo_set.jpg' },
    { id: 'sg27-amp-rtc-a',     series: 's-sg-2027',       member: 'ALL',    cat: '小卡', title: 'RANDOM TRADING CARD A ver.（隨機 2 張）', emoji: '🃏', img: '../images/sg2027_amp_rtc_a.jpg' },
    { id: 'sg27-amp-rtc-b',     series: 's-sg-2027',       member: 'ALL',    cat: '小卡', title: 'RANDOM TRADING CARD B ver.（隨機 2 張）', emoji: '🃏', img: '../images/sg2027_amp_rtc_b.jpg' },
    { id: 'sg27-amp-id-holder', series: 's-sg-2027',       member: 'ALL',    cat: '周邊', title: 'ID PHOTO HOLDER SET（壓克力卡套＋證件照 2 張）', emoji: '🪪', img: '../images/sg2027_amp_id_holder.jpg' },
    { id: 'sg27-amp-raglan',    series: 's-sg-2027',       member: 'ALL',    cat: '周邊', title: 'SHINee RAGLAN LONG SLEEVE SET（插肩長袖＋小卡 1 張）', emoji: '👕', img: '../images/sg2027_amp_raglan.jpg' },

    // SHINee x KWANGYA@SEOUL MD
    { id: 'kw-box-onew',   series: 's-kwangya-seoul', member: 'ONEW',   cat: '周邊', title: '壓克力展示盒（溫流）', emoji: '🐰', img: '../images/kwangya_box_onew.jpg' },
    { id: 'kw-box-key',    series: 's-kwangya-seoul', member: 'KEY',    cat: '周邊', title: '壓克力展示盒（KEY）',  emoji: '🐹', img: '../images/kwangya_box_key.jpg' },
    { id: 'kw-box-minho',  series: 's-kwangya-seoul', member: 'MINHO',  cat: '周邊', title: '壓克力展示盒（珉豪）', emoji: '🐿️', img: '../images/kwangya_box_minho.jpg' },
    { id: 'kw-box-taemin', series: 's-kwangya-seoul', member: 'TAEMIN', cat: '周邊', title: '壓克力展示盒（泰民）', emoji: '🐥', img: '../images/kwangya_box_taemin.jpg' },
    { id: 'kw-sh-onew',    series: 's-kwangya-seoul', member: 'ONEW',   cat: '周邊', title: '搖搖吊飾（溫流）',     emoji: '🐰', img: '../images/kwangya_shaker_onew.jpg' },
    { id: 'kw-sh-key',     series: 's-kwangya-seoul', member: 'KEY',    cat: '周邊', title: '搖搖吊飾（KEY）',      emoji: '🐹', img: '../images/kwangya_shaker_key.jpg' },
    { id: 'kw-sh-minho',   series: 's-kwangya-seoul', member: 'MINHO',  cat: '周邊', title: '搖搖吊飾（珉豪）',     emoji: '🐿️', img: '../images/kwangya_shaker_minho.jpg' },
    { id: 'kw-sh-taemin',  series: 's-kwangya-seoul', member: 'TAEMIN', cat: '周邊', title: '搖搖吊飾（泰民）',     emoji: '🐥', img: '../images/kwangya_shaker_taemin.jpg' },
    { id: 'kw-sticker',    series: 's-kwangya-seoul', member: 'ALL',    cat: '周邊', title: 'PVC 貼紙',             emoji: '✨', img: '../images/kwangya_sticker.jpg' },
    { id: 'kw-group-oct',  series: 's-kwangya-seoul', member: 'ALL',    cat: '周邊', title: '團體八角磁鐵',         emoji: '💎', img: '../images/kwangya_group_octagon.jpg' },

    // Replay (1st Mini Album)
    { id: 'rep-ab-kr',     series: 's-replay-2008',   member: 'ALL',    cat: '專輯', title: '韓版專輯',             emoji: '💿', img: '../images/replay_2008_kr.jpg' },
    { id: 'rep-ab-tw',     series: 's-replay-2008',   member: 'ALL',    cat: '專輯', title: '台壓專輯',             emoji: '💿', img: '../images/replay_2008_tw.jpg' }
  ]
};
