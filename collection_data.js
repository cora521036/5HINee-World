/* 5HINee World Hub — 共用小卡／周邊圖鑑資料檔
 * 由管理員統一維護，所有使用者共用這份目錄；
 * 個人的「已收 / 收購中 / 待收」狀態各自同步至 Firebase 雲端。
 * 分類：專輯、小卡（含專卡與簽售特典卡）、周邊、DVD、藍光
 */
window.SHINEE_COLLECTION_DATA = {
  series: [
    {
      id: 's-sg-2027',
      year: 2027,
      date: '2026/12/24',
      member: 'ALL',
      title: "2027 Season's Greetings",
      emoji: '📅',
      bg: '#f8fafc',
      img: 'images/collection/sg2027_cover.jpg'
    },
    {
      id: 's-kwangya-seoul',
      year: 2026,
      date: '2026/10/21',
      member: 'ALL',
      title: 'SHINee x KWANGYA@SEOUL MD',
      emoji: '💎',
      bg: '#f4fbf9',
      img: 'images/collection/kwangya_cover.jpg'
    },
    {
      id: 's-replay-2008',
      year: 2008,
      date: '2008/05/22',
      member: 'ALL',
      title: 'Replay (1st Mini Album)',
      emoji: '💿',
      bg: '#f8fafc',
      img: 'images/collection/replay_2008_kr.png'
    }
  ],
  items: [
    // 2027 Season's Greetings
    { id: 'sg27-ow-a',   series: 's-sg-2027',       member: 'ONEW',   cat: '小卡', title: '配置小卡 A（溫流）',   emoji: '🐰', img: 'images/collection/sg2027_onew_a.jpg' },
    { id: 'sg27-ky-a',   series: 's-sg-2027',       member: 'KEY',    cat: '小卡', title: '配置小卡 A（KEY）',    emoji: '🐹', img: 'images/collection/sg2027_key_a.jpg' },
    { id: 'sg27-mh-a',   series: 's-sg-2027',       member: 'MINHO',  cat: '小卡', title: '配置小卡 A（珉豪）',   emoji: '🐿️', img: 'images/collection/sg2027_minho_a.jpg' },
    { id: 'sg27-tm-a',   series: 's-sg-2027',       member: 'TAEMIN', cat: '小卡', title: '配置小卡 A（泰民）',   emoji: '🐥', img: 'images/collection/sg2027_taemin_a.jpg' },
    { id: 'sg27-ow-b',   series: 's-sg-2027',       member: 'ONEW',   cat: '小卡', title: '配置小卡 B（溫流）',   emoji: '🐰', img: 'images/collection/sg2027_onew_b.jpg' },
    { id: 'sg27-ky-b',   series: 's-sg-2027',       member: 'KEY',    cat: '小卡', title: '配置小卡 B（KEY）',    emoji: '🐹', img: 'images/collection/sg2027_key_b.jpg' },
    { id: 'sg27-mh-b',   series: 's-sg-2027',       member: 'MINHO',  cat: '小卡', title: '配置小卡 B（珉豪）',   emoji: '🐿️', img: 'images/collection/sg2027_minho_b.jpg' },
    { id: 'sg27-tm-b',   series: 's-sg-2027',       member: 'TAEMIN', cat: '小卡', title: '配置小卡 B（泰民）',   emoji: '🐥', img: 'images/collection/sg2027_taemin_b.jpg' },
    { id: 'sg27-kt4u',   series: 's-sg-2027',       member: 'ALL',    cat: '小卡', title: 'Ktown4u 特典卡組',     emoji: '🃏', img: 'images/collection/sg2027_kt4u_set.jpg' },

    // SHINee x KWANGYA@SEOUL MD
    { id: 'kw-box-onew',   series: 's-kwangya-seoul', member: 'ONEW',   cat: '周邊', title: '壓克力展示盒（溫流）', emoji: '🐰', img: 'images/collection/kwangya_box_onew.jpg' },
    { id: 'kw-box-key',    series: 's-kwangya-seoul', member: 'KEY',    cat: '周邊', title: '壓克力展示盒（KEY）',  emoji: '🐹', img: 'images/collection/kwangya_box_key.jpg' },
    { id: 'kw-box-minho',  series: 's-kwangya-seoul', member: 'MINHO',  cat: '周邊', title: '壓克力展示盒（珉豪）', emoji: '🐿️', img: 'images/collection/kwangya_box_minho.jpg' },
    { id: 'kw-box-taemin', series: 's-kwangya-seoul', member: 'TAEMIN', cat: '周邊', title: '壓克力展示盒（泰民）', emoji: '🐥', img: 'images/collection/kwangya_box_taemin.jpg' },
    { id: 'kw-sh-onew',    series: 's-kwangya-seoul', member: 'ONEW',   cat: '周邊', title: '搖搖吊飾（溫流）',     emoji: '🐰', img: 'images/collection/kwangya_shaker_onew.jpg' },
    { id: 'kw-sh-key',     series: 's-kwangya-seoul', member: 'KEY',    cat: '周邊', title: '搖搖吊飾（KEY）',      emoji: '🐹', img: 'images/collection/kwangya_shaker_key.jpg' },
    { id: 'kw-sh-minho',   series: 's-kwangya-seoul', member: 'MINHO',  cat: '周邊', title: '搖搖吊飾（珉豪）',     emoji: '🐿️', img: 'images/collection/kwangya_shaker_minho.jpg' },
    { id: 'kw-sh-taemin',  series: 's-kwangya-seoul', member: 'TAEMIN', cat: '周邊', title: '搖搖吊飾（泰民）',     emoji: '🐥', img: 'images/collection/kwangya_shaker_taemin.jpg' },
    { id: 'kw-sticker',    series: 's-kwangya-seoul', member: 'ALL',    cat: '周邊', title: 'PVC 貼紙',             emoji: '✨', img: 'images/collection/kwangya_sticker.jpg' },
    { id: 'kw-group-oct',  series: 's-kwangya-seoul', member: 'ALL',    cat: '周邊', title: '團體八角磁鐵',         emoji: '💎', img: 'images/collection/kwangya_group_octagon.jpg' },

    // Replay (1st Mini Album)
    { id: 'rep-ab-kr',     series: 's-replay-2008',   member: 'ALL',    cat: '專輯', title: '韓版專輯',             emoji: '💿', img: 'images/collection/replay_2008_kr.png' },
    { id: 'rep-ab-tw',     series: 's-replay-2008',   member: 'ALL',    cat: '專輯', title: '台壓專輯',             emoji: '💿', img: 'images/collection/replay_2008_tw.png' }
  ]
};
