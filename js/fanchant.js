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
      const SONGS = {
  "shinee": [
    {
      "id": "replay",
      "title": "Replay (누난 너무 예뻐)",
      "note": "1st Mini Album < Replay > 2008/05/22",
      "stanzas": [
        [
          "[샤이니 (SHINee) × 15]||[蝦依尼 (SHINee) × 15]"
        ],
        [
          "누난 너무 예뻐서||怒難 諾姆 耶波搜",
          "남자들이 가만 안 둬||難價得李 嘎曼 安 dwo",
          "흔들리는 그녀의 맘 사실 알고 있어||ㄏn得李嫩 科紐依 媽m 撒西 阿溝 依搜",
          "그녀에게 사랑은 한순간의 느낌일 뿐||科紐欸ge 撒朗嗯 韓蘇乾依 嫩ggi米 不",
          "뭐라 해도 나에겐 삶의 [everything]||摸拉 嘿豆 那欸ge 撒米 [everything]"
        ],
        [
          "아마 그녀는 어린 내가 부담스러운가봐||阿馬 科紐嫩 歐林 內嘎 不搭私羅屋嘎吧",
          "날 바라보는 눈빛이 말해주잖아||哪 吧拉波嫩 嫩比依 馬嘿揪價阿",
          "and I think I'm gonna hate it girl||and I think I'm gonna hate it girl",
          "끝이 다가 오는 걸||克踢 搭嘎 歐嫩 苟",
          "가슴이 말해준다 누가 뭐래도||嘎私米 馬嘿揪搭 怒嘎 摸咧豆"
        ],
        [
          "누난 너무 [예뻐]||怒難 諾姆 [耶波]",
          "(그 그녀를 보는 나는)||(科 科紐魯 波嫩 那嫩)",
          "[미쳐]||[米秋]",
          "(하 하지만 이젠 지쳐)||(哈 哈機曼 依jen 機chyo)",
          "[Replay Replay Replay]||[Replay Replay Replay]",
          "추억이 내 맘을 [할퀴어]||秋歐起 內 馬m [哈kui歐]",
          "(아 아파서 이젠 맘을)||(阿 阿怕搜 依jen 馬m)",
          "[고쳐]||[溝chyo]",
          "(다 다가올 이별에 난)||(搭 搭嘎歐 依byo咧 難)",
          "[Replay Replay Replay]||[Replay Replay Replay]"
        ],
        [
          "누난 나의 [M.V.P.]||怒難 那依 [M.V.P.]",
          "부러움에 뿌듯했지||不羅屋梅 不得嘿機",
          "늘 시선집중||嫩 西搜機揪ng",
          "그녀와 함께 있는 난 So cool||科紐哇 哈gge 因嫩 難 So cool",
          "제발 이 손을 놓지 말자 던 나의 다짐은||je吧 依 搜嫩 諾機 馬價 兜 那依 搭機m",
          "어느 순간부터 거짓인걸 알아||歐嫩 蘇乾不托 苟機新苟 阿拉"
        ],
        [
          "아마 그녀는 착한 내가 별 재미없었나 봐||阿馬 科紐嫩 洽卡 內嘎 byo je米歐搜那 吧",
          "날 대하는 몸짓이 말하고 있잖아||哪 de哈嫩 莫m機西 馬哈溝 依價阿",
          "and I think I'm gonna hate it girl||and I think I'm gonna hate it girl",
          "끝이 다가 오는 걸||克踢 搭嘎 歐嫩 苟",
          "가슴이 소리친다 이별 앞에서||嘎私米 搜李七搭 依byo 阿佩搜"
        ],
        [
          "누난 너무 [예뻐]||怒難 諾姆 [耶波]",
          "(그 그녀를 보는 나는)||(科 科紐魯 波嫩 那嫩)",
          "[미쳐]||[米秋]",
          "(하 하지만 이젠 지쳐)||(哈 哈機曼 依jen 機chyo)",
          "[Make up Shake up Break up]||[Make up Shake up Break up]",
          "추억이 내 맘을 [할퀴어]||秋歐起 內 馬m [哈kui歐]",
          "(아 아파서 이젠 맘을)||(阿 阿怕搜 依jen 馬m)",
          "[고쳐]||[溝chyo]",
          "(다 다가올 이별에 난)||(搭 搭嘎歐 依byo咧 難)",
          "[Make up Shake up Break up]||[Make up Shake up Break up]"
        ],
        [
          "[아 아 아름다운 그녀는 아 아 아직까지 누구와]||[阿 阿 阿魯搭屋 科紐嫩 阿 阿 阿機嘎機 怒古哇]",
          "진실 된 사랑의 맛을||珍西 推 撒朗依 馬私",
          "본적이 없는 게 분명해||波揪起 歐m嫩 ge 不面ng嘿",
          "[아 아 아쉽게도 그녀는 아 아 아직 어린 나에겐]||[阿 阿 阿suige豆 科紐嫩 阿 阿 阿機 歐林 那欸ge]",
          "진실 된 사랑의 마음을 받을 수 없는지||珍西 推 撒朗依 媽嗯ㄜ 吧得 蘇 歐m嫩機"
        ],
        [
          "누난 너무 [예뻐]||怒難 諾姆 [耶波]",
          "(그 그녀를 보는 나는)||(科 科紐魯 波嫩 那嫩)",
          "[미쳐]||[米秋]",
          "(하 하지만 이젠 지쳐)||(哈 哈機曼 依jen 機chyo)",
          "[Replay Replay Replay]||[Replay Replay Replay]",
          "추억이 내 맘을 [할퀴어]||秋歐起 內 馬m [哈kui歐]",
          "(아 아파서 이젠 맘을)||(阿 阿怕搜 依jen 馬m)",
          "[고쳐]||[溝chyo]",
          "(다 다가올 이별에 난)||(搭 搭嘎歐 依byo咧 難)",
          "[Replay Replay Replay]||[Replay Replay Replay]"
        ],
        [
          "누난 너무 예뻐||怒難 諾姆 耶波",
          "(그 그녀를 보는 나는)||(科 科紐魯 波嫩 那嫩)",
          "미쳐||米秋",
          "(하 하지만 이젠 지쳐)||(哈 哈機曼 依jen 機chyo)",
          "Replay Replay Replay||Replay Replay Replay",
          "추억이 내 맘을 할퀴어||秋歐起 內 馬m 哈kui歐",
          "(아 아파서 이젠 맘을)||(阿 阿怕搜 依jen 馬m)",
          "고쳐||溝chyo",
          "(다 다가올 이별에 난)||(搭 搭嘎歐 依byo咧 難)",
          "Replay Replay Replay||Replay Replay Replay"
        ],
        [
          "누난 너무 예뻐 (I keep thinking about you)||怒難 諾姆 耶波 (I keep thinking about you)",
          "누난 예뻐 (I keep dreaming about you)||怒難 耶波 (I keep dreaming about you)",
          "진실된 사랑의 맛을 본 적이||珍西推 撒朗依 馬私 波 揪起",
          "누난 너무 예뻐 (I keep thinking about you)||怒難 諾姆 耶波 (I keep thinking about you)",
          "누난 예뻐 (I keep dreaming about you)||怒難 耶波 (I keep dreaming about you)",
          "진실된 사랑의 마음을||珍西推 撒朗依 媽嗯ㄜ"
        ]
      ]
    },
    {
      "id": "in-my-room",
      "title": "In My Room",
      "note": "1st Mini Album < Replay > 2008/05/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "real",
      "title": "Real",
      "note": "1st Mini Album < Replay > 2008/05/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "love-should-go-on",
      "title": "사.계.한 (Love Should Go On)",
      "note": "1st Mini Album < Replay > 2008/05/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "replay-boom-track",
      "title": "누난 너무 예뻐 (Replay Boom Track)",
      "note": "1st Mini Album < Replay > 2008/05/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "the-shinee-world-doo-bop",
      "title": "The SHINee World (Doo-Bop)",
      "note": "1st Album < The SHINee World > 2008/08/28",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "love-s-way",
      "title": "사랑의 길 (Love's Way)",
      "note": "1st Album < The SHINee World > 2008/08/28",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "love-like-oxygen",
      "title": "산소같은 너 (Love Like Oxygen)",
      "note": "1st Album < The SHINee World > 2008/08/28",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "romantic",
      "title": "너 아니면 안되는 걸 (Romantic)",
      "note": "1st Album < The SHINee World > 2008/08/28",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "one-for-me",
      "title": "그녀가 헤어졌다 (One For Me)",
      "note": "1st Album < The SHINee World > 2008/08/28",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "graze",
      "title": "화장을 하고 (Graze)",
      "note": "1st Album < The SHINee World > 2008/08/28",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "last-gift",
      "title": "마지막 선물 (Last Gift)",
      "note": "1st Album < The SHINee World > 2008/08/28",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "best-place",
      "title": "내 곁에만 있어 (Best Place)",
      "note": "1st Album < The SHINee World > 2008/08/28",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "y-si-fuera-ella",
      "title": "혜야 (Y Si Fuera Ella)",
      "note": "1st Album < The SHINee World > 2008/08/28",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "four-seasons",
      "title": "눈을 감아보면 (Four Seasons)",
      "note": "1st Album < The SHINee World > 2008/08/28",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "in-my-room-unplugged-remix",
      "title": "In My Room (Unplugged Remix)",
      "note": "1st Album < The SHINee World > 2008/08/28",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "amigo",
      "title": "아.미.고 (Amigo)",
      "note": "1st Repackage Album < AMIGO > 2008/10/29",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "forever-or-never",
      "title": "Forever or Never",
      "note": "1st Repackage Album < AMIGO > 2008/10/29",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "love-should-go-on-plugged-by-dj-oneshot",
      "title": "사.계.한 (Love Should Go On) (Plugged by DJ Oneshot)",
      "note": "1st Repackage Album < AMIGO > 2008/10/29",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "bodyguard",
      "title": "보디가드 (Bodyguard)",
      "note": "Digital Single < Bodyguard > 2009/04/03",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "talk-to-you",
      "title": "Talk to You (니가 맘에 들어)",
      "note": "2nd Mini Album < Romeo > 2009/05/25",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "juliette",
      "title": "Juliette",
      "note": "2nd Mini Album < Romeo > 2009/05/25",
      "stanzas": [
        [
          "Yeah~ Song For My Juliette||Yeah~ Song For My Juliette"
        ],
        [
          "쏟아 질듯 한 달빛 역시 어두워||搜搭 機得 韓 搭比 優西 歐都wo",
          "터질 듯 타는 횃불 너도 마찬가지||托機 得 他嫩 hwe不 諾豆 馬洽嘎機",
          "그녀에게 빛이 나는 법을 배워야 해||科紐欸ge 比七 那嫩 波不 bewo呀 嘿",
          "그녈 보면 눈이 멀어버릴 꺼야||科紐 波面 怒尼 莫羅波李 苟呀"
        ],
        [
          "제발 {기회를 줘요} 날 보는 눈 마치 널 {안고 싶어서}||je吧 {起hwe魯 揪優} 哪 波嫩 嫩 馬七 諾 {安溝 西波搜}",
          "안달 난 내게 장난치는 여우 같아||安搭 難 內ge 價ng難七嫩 優屋 嘎他"
        ],
        [
          "{Juliette} (Ho~!) 영혼을 바칠께요||{Juliette} (Ho~!) 勇吼嫩 吧七gge優",
          "{Juliette} (Ho~!) 제발 날 받아 줘요||{Juliette} (Ho~!) je吧 哪 吧搭 揪優",
          "{Juliette} (Ho~!) 달콤히 좀 더 달콤하게||{Juliette} (Ho~!) 搭扣hee 窮 兜 搭扣哈ge",
          "속삭여 나의 세레나데||搜撒gyo 那依 se咧那ㄉㄟ"
        ],
        [
          "달콤한 중독 활.활.불타오르는 유혹||搭扣韓 揪ng豆 hwa.hwa.不他歐魯嫩 yu吼",
          "Lip, 쓴 독이라도 I'm {Romeo} 그댈 지키는 기사도||Lip, 私 豆起拉豆 I'm {Romeo} 科de 機ki嫩 起撒豆",
          "유리병에 갇힌 사랑은 빨간 신호||yu李byo欸 嘎踢 撒朗嗯 吧乾 新吼"
        ],
        [
          "그댄 이미 온 세상의 중심 나만의 초점||科de 依米 歐 se撒ng依 揪ng西 那曼依 秋揪",
          "하루 종일 장난치듯 날 밀고 당기고 무너져도||哈魯 鐘依 價ng難七得 哪 米溝 搭ng起溝 姆諾jyo豆",
          "또 내 온몸을 감싼 그대 향기를 좇아||豆 內 歐莫m 嘎撒 科de hyang起魯 揪洽",
          "멈출 수 없으니 내 심장, 숨결도 모두 다 가져요||莫秋 蘇 歐私尼 內 西m價ng, 蘇mgyo豆 莫都 搭 嘎jyo優"
        ],
        [
          "제발 {맘을 열어요} 날 대하는 몸짓 또 {스쳐 지나도}||je吧 {馬m 優羅優} 哪 de哈嫩 莫m機 豆 {私chyo 機那豆}",
          "떨리는 가슴 금방이라도 터지겠어||兜李嫩 嘎私 科吧ng依拉豆 托機ge搜"
        ],
        [
          "{Juliette} (Ho~!) 영혼을 바칠께요||{Juliette} (Ho~!) 勇吼嫩 吧七gge優",
          "{Juliette} (Ho~!) 제발 날 받아 줘요||{Juliette} (Ho~!) je吧 哪 吧搭 揪優",
          "{Juliette} (Ho~!) 달콤히 좀 더 달콤하게||{Juliette} (Ho~!) 搭扣hee 窮 兜 搭扣哈ge",
          "속삭여 나의 세레나데||搜撒gyo 那依 se咧那ㄉㄟ"
        ],
        [
          "아무 말도 안 해도 이미 모두 알고 있는 걸||阿姆 馬豆 安 嘿豆 依米 莫都 阿溝 因嫩 苟",
          "그대 두 눈이 간절히 나를 원한다 했잖아||科de 都 怒尼 乾揪hee 那魯 翁韓搭 嘿價阿",
          "이젠 벗어날 수 없어 널 쫓는 습관조차||依jen 波搜哪 蘇 歐搜 諾 揪嫩 私瓜揪洽",
          "참을 수 없는 중독처럼 퍼진 걸||洽m 蘇 歐m嫩 揪ng豆秋羅 波珍 苟",
          "Yeah Baby, Juliette~!||Yeah Baby, Juliette~!"
        ],
        [
          "{Juliette} (Ho~!) 영혼을 바칠께요||{Juliette} (Ho~!) 勇吼嫩 吧七gge優",
          "{Juliette} (Ho~!) 제발 날 받아 줘요||{Juliette} (Ho~!) je吧 哪 吧搭 揪優",
          "{Juliette} (Ho~!) 달콤히 좀 더 달콤하게||{Juliette} (Ho~!) 搭扣hee 窮 兜 搭扣哈ge",
          "속삭여 나의 세레나데||搜撒gyo 那依 se咧那ㄉㄟ"
        ],
        [
          "{Juliette} (Ho~!) 영혼을 바칠께요||{Juliette} (Ho~!) 勇吼嫩 吧七gge優",
          "{Juliette} (Ho~!) 제발 날 받아 줘요||{Juliette} (Ho~!) je吧 哪 吧搭 揪優",
          "{Juliette} (Ho~!) 달콤히 좀 더 달콤하게||{Juliette} (Ho~!) 搭扣hee 窮 兜 搭扣哈ge",
          "속삭여 나의 세레나데||搜撒gyo 那依 se咧那ㄉㄟ"
        ],
        [
          "(내 사랑의 정열의 태양 오직 그대만 그대만||(內 撒朗依 揪ng優李 泰呀ng 歐機 科de曼 科de曼",
          "다시 태어나도 한 사람 내 맘은 찬란하게 빛나||搭西 泰歐那豆 韓 撒拉 內 馬m 洽拉哈ge 比那",
          "내맘은 찬란하게 빛나 내 맘은 찬란하게 빛나||內馬m 洽拉哈ge 比那 內 馬m 洽拉哈ge 比那",
          "SHI, SHI, SHI, SHI, SHINee)||SHI, SHI, SHI, SHI, SHINee)"
        ],
        [
          "*Da Da Da Da Da Da Da (X4) 사랑의 세레나데||*Da Da Da Da Da Da Da (X4) 撒朗依 se咧那ㄉㄟ",
          "Da Da Da Da Da Da Da (X4) (↓동시에)||Da Da Da Da Da Da Da (X4) (↓同時)",
          "[이진기, 이태민, 김종현, 최민호, 김기범, 샤이니] 사랑의 세레나데||[李珍基, 李泰民, 金鐘鉉, 崔珉豪, 金起範, 蝦依尼] 撒朗依 se咧那ㄉㄟ"
        ]
      ]
    },
    {
      "id": "hit-me",
      "title": "Hit Me (차라리 때려)",
      "note": "2nd Mini Album < Romeo > 2009/05/25",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "se-orita",
      "title": "Señorita (세뇨리따)",
      "note": "2nd Mini Album < Romeo > 2009/05/25",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "please-don-t-go",
      "title": "Please, Don't Go (잠꼬대)",
      "note": "2nd Mini Album < Romeo > 2009/05/25",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "romeo-juliette",
      "title": "Romeo + Juliette (소년, 소녀를 만나다)",
      "note": "2nd Mini Album < Romeo > 2009/05/25",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "y-o-u-year-of-us",
      "title": "Y.O.U. (Year of Us)",
      "note": "3rd Mini Album < 2009, Year of Us > 2009/10/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "ring-ding-dong",
      "title": "Ring Ding Dong",
      "note": "3rd Mini Album < 2009, Year of Us > 2009/10/19",
      "stanzas": [
        [
          "Baby||Baby",
          "네게 반해 버린 내게 왜 이래||內ge 班嘿 波林 內ge we 依咧",
          "두렵다고 물러서지 말고||都ryo搭溝 姆羅搜機 馬溝",
          "그냥 내게 맡겨봐라 어때||科nyang 內ge 馬gyo吧拉 歐ㄉㄟ",
          "My lady [김종현]||My lady [金鐘鉉]"
        ],
        [
          "Ring Ding Dong Ring Ding Dong||Ring Ding Dong Ring Ding Dong",
          "Ring Diggi Ding Diggi {Ding Ding Ding}||Ring Diggi Ding Diggi {Ding Ding Ding}",
          "Ring Ding Dong Ring Ding Dong||Ring Ding Dong Ring Ding Dong",
          "Ring Diggi Ding Diggi {Ding Ding Ding}||Ring Diggi Ding Diggi {Ding Ding Ding}"
        ],
        [
          "Ring Ding Dong Ring Ding Dong||Ring Ding Dong Ring Ding Dong",
          "Ring Diggi Ding Diggi {Ding Ding Ding}||Ring Diggi Ding Diggi {Ding Ding Ding}",
          "Ring Ding Dong Ring Ding Dong||Ring Ding Dong Ring Ding Dong",
          "Ring Diggi Ding Diggi {Ding Ding Ding}||Ring Diggi Ding Diggi {Ding Ding Ding}"
        ],
        [
          "Butterfly 너를 만난 첫 순간||Butterfly 諾魯 曼難 秋 蘇乾",
          "눈이 번쩍 {머린 Stop}||怒尼 波揪 {莫林 Stop}",
          "벨이 딩동 울렸어 [김기범]||be李 ding豆ng 屋ryo搜 [金起範]"
        ],
        [
          "난 말야 멋진 놈 {착한 놈}||難 馬rya 莫珍 諾 {洽卡 諾}",
          "그런 놈은 아니지만||科羅 諾m 阿尼機曼",
          "나름대로 괜찮은 Bad boy [이진기]||那魯de羅 gwe洽嗯 Bad boy [李珍基]"
        ],
        [
          "너는 마치 Butterfly||諾嫩 馬七 Butterfly",
          "너무 약해 {빠졌어}||諾姆 呀ke {吧jyo搜}",
          "너무 순해 {빠졌어}||諾姆 蘇嘿 {吧jyo搜}",
          "널 곁에 둬야겠어 [이태민]||諾 gyote dwo呀ge搜 [李泰民]"
        ],
        [
          "더는 걱정마 {걱정마}||兜嫩 苟揪ng馬 {苟揪ng馬}",
          "나만 믿어보면 되잖아||那曼 米兜波面 推價阿",
          "니가 너무 맘에 들어||尼嘎 諾姆 馬梅 得羅",
          "놓칠 수 없는 걸||諾七 蘇 歐m嫩 苟"
        ],
        [
          "{Baby} 내 가슴을 멈출 수 {Oh crazy}||{Baby} 內 嘎私m 莫秋 蘇 {Oh crazy}",
          "너무 예뻐 견딜 수 {Oh crazy}||諾姆 耶波 gyodi 蘇 {Oh crazy}",
          "너 아니면 필요 없다 {Crazy}||諾 阿尼面 皮ryo 歐搭 {Crazy}",
          "나 왜 이래 [샤이니]||那 we 依咧 [蝦依尼]"
        ],
        [
          "We wanna go rocka, rocka, rocka,||We wanna go rocka, rocka, rocka,",
          "rocka, rocka, rock (So fantastic)||rocka, rocka, rock (So fantastic)"
        ],
        [
          "Go rocka, rocka, rocka, rocka, rocka, rock (So elastic)||Go rocka, rocka, rocka, rocka, rocka, rock (So elastic)"
        ],
        [
          "(Fantastic, {fantastic}, fantastic, {fantastic}||(Fantastic, {fantastic}, fantastic, {fantastic}",
          "Elastic, {elastic}, elastic, {elastic})||Elastic, {elastic}, elastic, {elastic})"
        ],
        [
          "Ring Ding Dong Ring Ding Dong||Ring Ding Dong Ring Ding Dong",
          "Ring Diggi Ding Diggi {Ding Ding Ding}||Ring Diggi Ding Diggi {Ding Ding Ding}",
          "오직 너만 들린다||歐機 諾曼 得林搭"
        ],
        [
          "Ring Ding Dong Ring Ding Dong||Ring Ding Dong Ring Ding Dong",
          "Ring Diggi Ding Diggi {Ding Ding Ding}||Ring Diggi Ding Diggi {Ding Ding Ding}",
          "머릿속에 울린다||莫李搜ge 屋林搭"
        ],
        [
          "Ring Ding Dong Ring Ding Dong||Ring Ding Dong Ring Ding Dong",
          "Ring Diggi Ding Diggi {Ding Ding Ding}||Ring Diggi Ding Diggi {Ding Ding Ding}",
          "내 가슴에 울린다||內 嘎私梅 屋林搭"
        ],
        [
          "Ring Ding Dong Ring Ding Dong||Ring Ding Dong Ring Ding Dong",
          "Ring Diggi Ding Diggi (Ding Ding Ding)||Ring Diggi Ding Diggi (Ding Ding Ding)"
        ],
        [
          "I call your butterfly||I call your butterfly",
          "날이 가면 갈수록||那李 嘎面 嘎蘇羅",
          "못이 박혀 {너란 걸}||莫西 吧kyo {諾拉 苟}",
          "헤어날 수 없다는 걸||嘿歐哪 蘇 歐搭嫩 苟"
        ],
        [
          "나를 선택해 (돌이키지 말고)||那魯 搜泰ke (豆李ki機 馬溝)",
          "{선택해} (도망가지 말고)||{搜泰ke} (豆馬ng嘎機 馬溝)",
          "네게 빠진 바보인 나||內ge 吧珍 吧波因 那",
          "날 책임져야 돼||哪 che金jyo呀 dwe"
        ],
        [
          "{Baby(hey!)} 내 가슴을 멈출 수 {Oh crazy(hey!)}||{Baby(hey!)} 內 嘎私m 莫秋 蘇 {Oh crazy(hey!)}",
          "너무 예뻐 견딜 수 {Oh crazy}||諾姆 耶波 gyodi 蘇 {Oh crazy}",
          "너 아니면 필요 없다 {Crazy}||諾 阿尼面 皮ryo 歐搭 {Crazy}",
          "나 왜 이래 [샤이니]||那 we 依咧 [蝦依尼]"
        ],
        [
          "난 착하디 착한 증후군이 걸린 너를 이해 못 하겠다 [최민호]||難 洽卡di 洽卡 基ng呼古尼 苟林 諾魯 依嘿 莫 哈ge搭 [崔珉豪]",
          "넌 가끔씩 그런 고정이미지를 탈피 이탈해봐 괜찮다 [김기범]||諾 嘎克西 科羅 溝揪ng依米機魯 他皮 依他嘿吧 gwe洽搭 [金起範]"
        ],
        [
          "Break out (Hey) break out (Hey) break out (Hey) break out (Hey)||Break out (Hey) break out (Hey) break out (Hey) break out (Hey)",
          "Ring Ding Ding Ding Ding Dong Dong Dong Dong||Ring Ding Ding Ding Ding Dong Dong Dong Dong"
        ],
        [
          "사실 난 불안해 어떻게 날 보는지||撒西 難 不拉嘿 歐兜ge 哪 波嫩機",
          "어쩌면 어쩌면 내게 호감을 갖고 있는지 몰라||歐揪面 歐揪面 內ge 吼嘎m 嘎溝 因嫩機 莫拉",
          "이토록 안절부절 할 수밖에 없어 [빛나는 샤이니]||依托羅 安揪不揪 哈 蘇吧gge 歐搜 [比那嫩 蝦依尼]",
          "돌이킬 수 없는 걸 [Y/O/U]||豆李ki 蘇 歐m嫩 苟 [Y/O/U]"
        ],
        [
          "Complicated girl (절대 No란 대답하지 마)||Complicated girl (揪ㄉㄟ No拉 de搭怕機 馬)",
          "나 괜찮은 남자란 걸 (내가 미쳐버릴지 몰라)||那 gwe洽嗯 難價拉 苟 (內嘎 米秋波李機 莫拉)",
          "Don't be silly girl (Silly girl)||Don't be silly girl (Silly girl)",
          "You're my miracle (My miracle)||You're my miracle (My miracle)",
          "너만 가질 수 있다면 내겐 다 필요없는 걸||諾曼 嘎機 蘇 依搭面 內ge 搭 皮ryo歐m嫩 苟"
        ],
        [
          "{Baby(hey!)} 내 가슴을 멈출 수 {Oh crazy(hey!)}||{Baby(hey!)} 內 嘎私m 莫秋 蘇 {Oh crazy(hey!)}",
          "너무 예뻐 견딜 수 {Oh crazy}||諾姆 耶波 gyodi 蘇 {Oh crazy}",
          "너 아니면 필요 없다 {Crazy}||諾 阿尼面 皮ryo 歐搭 {Crazy}",
          "나 왜 이래||那 we 依咧"
        ],
        [
          "We wanna go rocka, rocka, rocka,||We wanna go rocka, rocka, rocka,",
          "rocka, rocka, rock (So fantastic)||rocka, rocka, rock (So fantastic)"
        ],
        [
          "Go rocka, rocka, rocka, rocka, rocka, rock (So elastic)||Go rocka, rocka, rocka, rocka, rocka, rock (So elastic)"
        ],
        [
          "(Fantastic, {fantastic}, fantastic, {fantastic}||(Fantastic, {fantastic}, fantastic, {fantastic}",
          "Elastic, {elastic}, elastic, {elastic})||Elastic, {elastic}, elastic, {elastic})"
        ],
        [
          "Ring Ding Dong Ring Ding Dong||Ring Ding Dong Ring Ding Dong",
          "Ring Diggi Ding Diggi {Ding Ding Ding}||Ring Diggi Ding Diggi {Ding Ding Ding}",
          "오직 너만 들린다||歐機 諾曼 得林搭"
        ],
        [
          "Ring Ding Dong Ring Ding Dong||Ring Ding Dong Ring Ding Dong",
          "Ring Diggi Ding Diggi {Ding Ding Ding}||Ring Diggi Ding Diggi {Ding Ding Ding}",
          "머릿속에 울린다||莫李搜ge 屋林搭"
        ],
        [
          "Ring Ding Dong Ring Ding Dong||Ring Ding Dong Ring Ding Dong",
          "Ring Diggi Ding Diggi {Ding Ding Ding}||Ring Diggi Ding Diggi {Ding Ding Ding}",
          "내 가슴에 울린다||內 嘎私梅 屋林搭"
        ],
        [
          "Ring Ding Dong Ring Ding Dong||Ring Ding Dong Ring Ding Dong",
          "Ring Diggi Ding Diggi (Ding Ding Ding) [샤이니]||Ring Diggi Ding Diggi (Ding Ding Ding) [蝦依尼]"
        ]
      ]
    },
    {
      "id": "jojo",
      "title": "JoJo",
      "note": "3rd Mini Album < 2009, Year of Us > 2009/10/19",
      "stanzas": [
        [
          "I know that I gotta get over you,||I know that I gotta get over you,",
          "that's right, that's right...||that's right, that's right...",
          "My heart [JoJo 샤이니] (14초부터)||My heart [JoJo 蝦依尼] (14秒起)"
        ],
        [
          "거봐 그널 좀 봐, 나쯤이야 잊는 건 쉽다고||苟吧 科諾 窮 吧, 那基米呀 因嫩 苟 suip搭溝",
          "믿고 싶지 않아 {oh~ ah~} 잠이 오지 않는 {밤}||米溝 西機 安阿 {oh~ ah~} 價米 歐機 阿嫩 {吧}",
          "머리 아픈 이 짓이 {너무 지겨워}||莫李 阿普 依 機西 {諾姆 機gyowo}",
          "무릎 꿇고, {가슴치고}, 울어봐도,||姆魯 古溝, {嘎私七溝}, 屋羅吧豆,",
          "{도} 안 되는 건 {안 되니}||{豆} 安 推嫩 苟 {安 推尼}"
        ],
        [
          "[JoJo 샤이니]||[JoJo 蝦依尼]"
        ],
        [
          "{JoJo!} 슬픈 음악이 흐를 때 널 생각해 (eh eh eh)||{JoJo!} 私普 ㄜ馬起 ㄏ魯 ㄉㄟ 諾 seng嘎ke (eh eh eh)",
          "{JoJo!} 잔인한 너는 {왜} 지워지지 않냐고 (oh oh oh)||{JoJo!} 價尼韓 諾嫩 {we} 機wo機機 阿nya溝 (oh oh oh)",
          "{Hey,} My JoJo. {Love,} yes JoJo {Stay!} 뭘 잘못했니 {I, I was blind}||{Hey,} My JoJo. {Love,} yes JoJo {Stay!} 摸 價莫嘿尼 {I, I was blind}",
          "{Hey,} My JoJo. {Love,} yes JoJo {Stay!} 두 눈에 밟혀 {I, I was blind}||{Hey,} My JoJo. {Love,} yes JoJo {Stay!} 都 怒內 吧hyo {I, I was blind}"
        ],
        [
          "So many nights I wonder why||So many nights I wonder why",
          "What can I do to make it right||What can I do to make it right",
          "Everything will be alright||Everything will be alright",
          "so Jo Jo just tell me why||so Jo Jo just tell me why"
        ],
        [
          "울고 싶진 않아 {oh~ ah~} 깊이 할퀴어 버린 {맘}||屋溝 西珍 安阿 {oh~ ah~} 起皮 哈kui歐 波林 {媽m}",
          "머리 아픈 이 짓이 {너무 지겨워}||莫李 阿普 依 機西 {諾姆 機gyowo}",
          "취해봐도 {그 취한 속을} 비워봐도,||chui嘿吧豆 {科 chui韓 搜科} 比wo吧豆,",
          "{도} 안 되는 건 {안되니}||{豆} 安 推嫩 苟 {安推尼}"
        ],
        [
          "{JoJo!} 이 쓴 음악이 멈출 때 널 보낼래 (eh eh eh)||{JoJo!} 依 私 ㄜ馬起 莫秋 ㄉㄟ 諾 波內咧 (eh eh eh)",
          "{JoJo!} 잔인한 너는 {왜} 지워지지 않냐고 (oh oh oh)||{JoJo!} 價尼韓 諾嫩 {we} 機wo機機 阿nya溝 (oh oh oh)",
          "{Hey,} My JoJo. {Love,} yes JoJo {Stay!} 뭘 잘못했니 {I, I was blind}||{Hey,} My JoJo. {Love,} yes JoJo {Stay!} 摸 價莫嘿尼 {I, I was blind}",
          "{Hey,} My JoJo. {Love,} yes JoJo {Stay!} 난 모르겠어 아, 아직도||{Hey,} My JoJo. {Love,} yes JoJo {Stay!} 難 莫魯ge搜 阿, 阿機豆"
        ],
        [
          "(1, 2, 3, 4) [이진기 김종현 김기범 최민호 이태민 샤이니]||(1, 2, 3, 4) [李珍基 金鐘鉉 金起範 崔珉豪 李泰民 蝦依尼]"
        ],
        [
          "Baby- JoJo 넌 아니, 이리도 차가운 {Heart!}||Baby- JoJo 諾 阿尼, 依李豆 洽嘎屋 {Heart!}",
          "Baby Baby 왜 갔니, 울다 지쳐 {깨는 꿈}||Baby Baby we 乾尼, 屋搭 機chyo {gge嫩 古m}"
        ],
        [
          "[빛나는 샤이니]||[比那嫩 蝦依尼]"
        ],
        [
          "{JoJo!} 슬픈 음악이 흐를 때 널 생각해 (eh eh eh)||{JoJo!} 私普 ㄜ馬起 ㄏ魯 ㄉㄟ 諾 seng嘎ke (eh eh eh)",
          "{JoJo!} 잔인한 너는 {왜} 지워지지 않냐고 (oh oh oh)||{JoJo!} 價尼韓 諾嫩 {we} 機wo機機 阿nya溝 (oh oh oh)",
          "{JoJo!} 이 쓴 음악이 멈출 때 널 보낼래 (eh eh eh)||{JoJo!} 依 私 ㄜ馬起 莫秋 ㄉㄟ 諾 波內咧 (eh eh eh)",
          "{JoJo!} 잔인한 너는 {왜} 지워지지 않냐고 (oh oh oh)||{JoJo!} 價尼韓 諾嫩 {we} 機wo機機 阿nya溝 (oh oh oh)",
          "{Hey,} My JoJo. {Love,} yes JoJo {Stay!} 뭘 잘못했니 {I, I was blind}||{Hey,} My JoJo. {Love,} yes JoJo {Stay!} 摸 價莫嘿尼 {I, I was blind}",
          "{Hey,} My JoJo. {Love,} yes JoJo {Stay!} 두 눈에 밟혀 {I, I was blind}||{Hey,} My JoJo. {Love,} yes JoJo {Stay!} 都 怒內 吧hyo {I, I was blind}"
        ],
        [
          "[JoJo 샤이니 JoJo Y/O/U]||[JoJo 蝦依尼 JoJo Y/O/U]"
        ]
      ],
      "type": "fanchant"
    },
    {
      "id": "get-down-key-minho-feat-luna",
      "title": "Get Down (Key & Minho feat. Luna)",
      "note": "3rd Mini Album < 2009, Year of Us > 2009/10/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "shinee-girl",
      "title": "SHINee Girl",
      "note": "3rd Mini Album < 2009, Year of Us > 2009/10/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "the-name-i-loved",
      "title": "내가 사랑했던 이름 (The Name I Loved)",
      "note": "3rd Mini Album < 2009, Year of Us > 2009/10/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "up-down",
      "title": "Up & Down",
      "note": "2nd Album < Lucifer > 2010/07/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "lucifer",
      "title": "Lucifer",
      "note": "2nd Album < Lucifer > 2010/07/19",
      "stanzas": [
        [
          "숨을 곳도 찾지 못해 나는 피하려고 애써봐도||蘇m 溝豆 洽機 莫嘿 那嫩 皮哈ryo溝 欸搜吧豆",
          "거부조차 할 수 없는 네게 갇혀버린 나||苟不揪洽 哈 蘇 歐m嫩 內ge 嘎tyo波林 那",
          "사랑이었다면 정말 사랑했던 거라면 내게 이러지는 말아||撒朗依歐搭面 揪馬 撒朗嘿兜 苟拉面 內ge 依羅機嫩 馬拉",
          "Her whisper is the Lucifer||Her whisper is the Lucifer",
          "[이진기 김종현 김기범 최민호 이태민 샤이니 루시퍼] (the LUCIFER)||[李珍基 金鐘鉉 金起範 崔珉豪 李泰民 蝦依尼 魯西波] (the LUCIFER)"
        ],
        [
          "나를 묶고 가둔다면 사랑도 {묶인 채}||那魯 姆溝 嘎都搭面 撒朗豆 {姆ggi che}",
          "미래도 {묶인 채} 커질 수 없는데||米咧豆 {姆ggi che} 科機 蘇 歐m嫩ㄉㄟ",
          "자유롭게 비워놓고 {바라봐} 오직 너만 {채울게} 너만 가득 {채울게}||價yu羅ge 比wo諾溝 {吧拉吧} 歐機 諾曼 {che屋ge} 諾曼 嘎得 {che屋ge}"
        ],
        [
          "거부 할 수 없는 너의 마력은 {Lucifer}||苟不 哈 蘇 歐m嫩 諾依 馬ryo科 {Lucifer}",
          "거부 할 수 없는 너의 마법은 {Lucifer}||苟不 哈 蘇 歐m嫩 諾依 馬波不 {Lucifer}",
          "다가서면 너는 마치 천사 같은 얼굴로||搭嘎搜面 諾嫩 馬七 千撒 嘎特 歐古羅",
          "나를 사는 이유라 말하고, {말하고}||那魯 撒嫩 依yu拉 馬哈溝, {馬哈溝}"
        ],
        [
          "너를 처음 봤을 때 짧은 순간 멈춰버렸지||諾魯 秋嗯 吧私 ㄉㄟ 價不 蘇乾 莫chwo波ryo機",
          "누가 마치 내 심장을 꽉 쥔 채 놓지 않는 것처럼 (아직까지도)||怒嘎 馬七 內 西m價ngㄜ 瓜 jui che 諾機 阿嫩 苟秋羅 (阿機嘎機豆)",
          "너는 그렇게 내 맘을 다, 다, 다, 다, 다, 다 가져놓고||諾嫩 科羅ge 內 馬m 搭, 搭, 搭, 搭, 搭, 搭 嘎jyo諾溝",
          "니가 없으면 내 맘이 다 타버리게 만든다||尼嘎 歐私面 內 馬米 搭 他波李ge 曼得搭"
        ],
        [
          "나를 묶고 가둔다면 사랑도 {묶인 채}||那魯 姆溝 嘎都搭面 撒朗豆 {姆ggi che}",
          "미래도 {묶인 채} 커질 수 없는데||米咧豆 {姆ggi che} 科機 蘇 歐m嫩ㄉㄟ",
          "자유롭게 비워놓고 {바라봐} 오직 너만 {채울게} 너만 가득 {채울게}||價yu羅ge 比wo諾溝 {吧拉吧} 歐機 諾曼 {che屋ge} 諾曼 嘎得 {che屋ge}"
        ],
        [
          "Loverholic, robotronic, {loverholic, robotronic}||Loverholic, robotronic, {loverholic, robotronic}"
        ],
        [
          "너와 같이 나눈 사랑 얘기들 나랑 같은 곳을 바라보는 너||諾哇 嘎踢 那嫩 撒朗 ye起得 那朗 嘎特 溝私 吧拉波嫩 諾",
          "우리 더 이상은 완벽해질 수 없다고 느꼈을 때||屋李 兜 依撒ng嗯 哇byoke機 蘇 歐搭溝 嫩ggyo私 ㄉㄟ",
          "나만 쳐다봐, 너는 더, 더, 더, 더, 더, 더 {나를 원해}||那曼 chyo搭吧, 諾嫩 兜, 兜, 兜, 兜, 兜, 兜 {那魯 翁嘿}",
          "나만 바라봐, 모든 게, 게, 게, 게, 게, 게 {니가 중심}||那曼 吧拉吧, 莫得 ge, ge, ge, ge, ge, ge {尼嘎 揪ng西}"
        ],
        [
          "언제부턴가 조금씩 잘못된 것 같아 이상한 너||歐je不托嘎 揪科西 價莫推 苟 嘎他 依撒ng韓 諾",
          "날 알던 사람들 모두 하나 둘씩 곁을 떠나 난 가진 게 너뿐이고||哪 阿兜 撒拉得 莫都 哈那 都西 gyo特 兜那 難 嘎珍 ge 諾不尼溝"
        ],
        [
          "나를 묶고 가둔다면 사랑도 {묶인 채}||那魯 姆溝 嘎都搭面 撒朗豆 {姆ggi che}",
          "미래도 {묶인 채} 커질 수 없는데||米咧豆 {姆ggi che} 科機 蘇 歐m嫩ㄉㄟ",
          "자유롭게 비워놓고 {바라봐} 오직 너만 {채울게} 너만 가득 {채울게}||價yu羅ge 比wo諾溝 {吧拉吧} 歐機 諾曼 {che屋ge} 諾曼 嘎得 {che屋ge}"
        ],
        [
          "마치 유리성에 갇혀버린 삐에로만 된 것 같아||馬七 yu李搜ng欸 嘎tyo波林 比欸羅曼 推 苟 嘎他",
          "절대 만족 없는 너를 위해 춤을 추는 나||揪ㄉㄟ 曼揪 歐m嫩 諾魯 威嘿 秋m 秋嫩 那",
          "훤히 들여다보고 뇌를 만져 바보 된 것 같아||hwohee 得ryo搭波溝 nwe魯 曼jyo 吧波 推 苟 嘎他",
          "난 점점 네게 끌려가는 것만 같은데||難 揪揪 內ge 克ryo嘎嫩 苟曼 嘎特ㄉㄟ"
        ],
        [
          "Loverholic, robotronic, {loverholic, robotronic}||Loverholic, robotronic, {loverholic, robotronic}"
        ],
        [
          "니가 미운 건 아냐 싫단 것도 아냐 단지 그런 눈빛이 부담일 뿐||尼嘎 米屋 苟 阿nya 西丹 苟豆 阿nya 丹機 科羅 嫩比依 不搭米 不",
          "어디 안가 이렇게 난 너만 바라보고 기다려 왔잖아 (1, 2, 3, 4) [빛나는 샤이니]||歐di 安嘎 依羅ge 難 諾曼 吧拉波溝 gi搭ryo 哇價阿 (1, 2, 3, 4) [比那嫩 蝦依尼]"
        ],
        [
          "너의 눈빛이 날 사로잡다 날이 지날수록 날카로워졌다||諾依 嫩比依 哪 撒羅價搭 那李 機哪蘇羅 哪卡羅wojyo搭",
          "너의 집착에 지쳤다 만이 베었다 맘에 피가 난다||諾依 機洽ge 機chyo搭 馬尼 be歐搭 馬梅 皮嘎 難搭",
          "나 쓰러질 쯤 되면 다가와서 천사같이 \"사랑해\"란 말||那 私羅機 基 推面 搭嘎哇搜 千撒嘎踢 \"撒朗嘿\"拉 馬",
          "누가 진짜 너였는지 알다가도 헷갈리게 만든다||怒嘎 珍價 諾延嫩機 阿搭嘎豆 嘿嘎李ge 曼得搭"
        ],
        [
          "나를 묶고 가둔다면 사랑도 {묶인 채}||那魯 姆溝 嘎都搭面 撒朗豆 {姆ggi che}",
          "미래도 {묶인 채} 커질 수 없는데||米咧豆 {姆ggi che} 科機 蘇 歐m嫩ㄉㄟ",
          "자유롭게 비워놓고 {바라봐} 오직 너만 {채울게} 너만 가득 {채울게}||價yu羅ge 比wo諾溝 {吧拉吧} 歐機 諾曼 {che屋ge} 諾曼 嘎得 {che屋ge}"
        ],
        [
          "마치 유리성에 갇혀버린 삐에로만 된 것 같아||馬七 yu李搜ng欸 嘎tyo波林 比欸羅曼 推 苟 嘎他",
          "나를 냅둬 자유로워 질 때 너를 진짜 사랑할 수 있고||那魯 內dwo 價yu羅wo 機 ㄉㄟ 諾魯 珍價 撒朗哈 蘇 依溝",
          "훤히 들여다보고 뇌를 만져 바보 된 것 같아||hwohee 得ryo搭波溝 nwe魯 曼jyo 吧波 推 苟 嘎他",
          "나를 냅둬 질리게도 말고 너를 진짜 바라볼 수 있게||那魯 內dwo 機李ge豆 馬溝 諾魯 珍價 吧拉波 蘇 依ge"
        ],
        [
          "나를 묶고 가둔다면 사랑도 {묶인 채}||那魯 姆溝 嘎都搭面 撒朗豆 {姆ggi che}",
          "미래도 {묶인 채} 커질 수 없는데||米咧豆 {姆ggi che} 科機 蘇 歐m嫩ㄉㄟ",
          "Loverholic, robotronic, {loverholic, robotronic}||Loverholic, robotronic, {loverholic, robotronic}",
          "거부 할 수 없는 너의 마력은 Lucifer||苟不 哈 蘇 歐m嫩 諾依 馬ryo科 Lucifer"
        ]
      ],
      "type": "fanchant"
    },
    {
      "id": "electric-heart",
      "title": "Electric Heart",
      "note": "2nd Album < Lucifer > 2010/07/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "a-yo",
      "title": "A-Yo",
      "note": "2nd Album < Lucifer > 2010/07/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "obsession",
      "title": "Obsession (욕)",
      "note": "2nd Album < Lucifer > 2010/07/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "quasimodo",
      "title": "Quasimodo (화살)",
      "note": "2nd Album < Lucifer > 2010/07/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "shout-out",
      "title": "Shout Out (악)",
      "note": "2nd Album < Lucifer > 2010/07/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "wowowow",
      "title": "Wowowow",
      "note": "2nd Album < Lucifer > 2010/07/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "your-name",
      "title": "Your Name",
      "note": "2nd Album < Lucifer > 2010/07/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "life",
      "title": "Life",
      "note": "2nd Album < Lucifer > 2010/07/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "ready-or-not",
      "title": "Ready or Not",
      "note": "2nd Album < Lucifer > 2010/07/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "love-pain",
      "title": "Love Pain",
      "note": "2nd Album < Lucifer > 2010/07/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "love-still-goes-on",
      "title": "Love Still Goes On (사.계.후)",
      "note": "2nd Album < Lucifer > 2010/07/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "hello",
      "title": "Hello",
      "type": "fanchant",
      "note": "2nd Repackage Album < Hello > 2010/10/04",
      "stanzas": [
        [
          "(뮤직비디오 기준 25초부터) [이진기 김종현 김기범 최민호 이태민 샤이니]||(MV 25秒起) [李珍基 金鐘鉉 金起範 崔珉豪 李泰民 蝦依尼]"
        ],
        [
          "이럴 때를 보면 나||依羅 ㄉㄟ 魯 波面 那",
          "어리기는 한가봐||歐李gi 嫩 韓嘎吧",
          "눈 앞에 두고도 어찌 할 줄 몰라||嫩 阿佩 都苟豆 歐機 哈 啾 莫拉",
          "어떻게들 사랑을||歐兜k 得 撒朗ㄜ",
          "시작하고 있는지||西價卡苟 依嫩基",
          "사랑하는 사람들 말해줘요 [사랑해]||撒朗哈嫩 撒朗得 馬咧揪優 [撒朗嘿]"
        ],
        [
          "언젠가 그녀 손을 잡아 볼 날 올까요||歐je嘎 科紐 搜嫩 價吧 波 哪 歐嘎優",
          "감은 두 눈 위에 Kiss하는 날도 와줄까요||嘎m 都 嫩 威欸 Kiss哈嫩 哪豆 哇揪嘎優"
        ],
        [
          "Hello Hello [Hello]||Hello Hello [Hello]",
          "나름대로 용길 냈어요||那能de 羅 勇gi 內搜優",
          "Hello Hello [Hello]||Hello Hello [Hello]",
          "잠시얘기 할래요||暫西耶gi 哈咧優",
          "Hello Hello [Hello]||Hello Hello [Hello]",
          "내가 좀 서툴진 몰라도||內嘎 窮 搜吐金 莫拉豆",
          "Who knows||Who knows",
          "어쩜 우린 잘 될지도 몰라||歐鐘 屋林 價 推機豆 莫拉"
        ],
        [
          "(1, 2) [Hello] (1, 2) [Hello]||(1, 2) [Hello] (1, 2) [Hello]"
        ],
        [
          "내가 다가서야 하는지||內嘎 搭嘎搜呀 哈嫩機",
          "좀 더 기다려야 하는지||窮 兜 gi搭ryo呀 哈嫩機",
          "모두 다른 말을 하는 게||莫都 搭魯 馬魯 哈嫩 ge",
          "더 어려워 (믿을 수 없겠죠)||兜 歐ryowo (米得 蘇 歐gejyo)",
          "보기보다 눈이 높아요||波起波搭 怒尼 諾怕優",
          "이런 일 난 흔치 않아요||依羅 依 難 ㄏn七 安阿優",
          "내 말 믿어줘요 yeah||內 馬 米兜揪優 yeah"
        ],
        [
          "아무렇지 않게 그녈 안을 날 올까요||阿姆羅機 阿ge 科紐 阿嫩 哪 歐嘎優",
          "생각한 대로 모두 이뤄진단 말 믿어요||seng嘎卡 de羅 莫都 依rwo珍丹 馬 米兜優"
        ],
        [
          "Hello Hello [Hello]||Hello Hello [Hello]",
          "나름대로 용길 냈어요||那能de 羅 勇gi 內搜優",
          "Hello Hello [Hello]||Hello Hello [Hello]",
          "잠시얘기 할래요||暫西耶gi 哈咧優",
          "Hello Hello [Hello]||Hello Hello [Hello]",
          "내가 좀 서툴진 몰라도||內嘎 窮 搜吐金 莫拉豆",
          "Who knows||Who knows",
          "어쩜 우린 oh yeah||歐鐘 屋林 oh yeah"
        ],
        [
          "처음은 아니죠||秋ㄜm 阿尼jyo",
          "사실 말하자면||撒西 馬哈價面",
          "사랑도 이별도 해봤죠||撒朗豆 依byo豆 嘿吧jyo",
          "하지만 어려워요||哈機曼 歐ryowo優",
          "이 말을 믿어줘요||依 馬魯 米兜揪優",
          "그대는 달라요||科de嫩 搭拉優"
        ],
        [
          "Hello Hello [Hello]||Hello Hello [Hello]",
          "이번엔 나를 다 걸게요||依波內 那魯 搭 苟ge優",
          "Hello Hello [Hello]||Hello Hello [Hello]",
          "Ooh yeah~ Baby Baby Baby girl||Ooh yeah~ Baby Baby Baby girl",
          "Hello Hello [Hello]||Hello Hello [Hello]",
          "지금은 어떨지 몰라도||機古m嗯 歐兜機 莫拉豆",
          "Who knows||Who knows",
          "어쩜 우린||歐鐘 屋林"
        ],
        [
          "Rap)||Rap)",
          "Hello||Hello",
          "내 곁을 맴돈 그 시간들을 계속||內 gyo特 梅豆 科 西乾得魯 ge搜",
          "그 어떤 기쁨과도 비교 못해||科 歐兜 起不瓜豆 比gyo 莫嘿",
          "No More 그댈 이젠 표현 할 수 없고||No More 科de 依jen pyo鉉 哈 蘇 歐溝",
          "내 손을 잡는다면||內 搜嫩 暫嫩搭面",
          "Never let you go||Never let you go",
          "이런게 사랑이면 절대 안놓쳐||依羅ge 撒朗依面 揪ㄉㄟ 安諾chyo",
          "Who knows 우리 둘이||Who knows 屋李 都李"
        ],
        [
          "Hello Hello Uh~~yeah||Hello Hello Uh~~yeah",
          "Hello Hello||Hello Hello",
          "내게 기회를 줘요||內ge 起hwe魯 揪優",
          "Hello Hello||Hello Hello",
          "그래 지금은 어떨지 몰라도||科咧 機古m嗯 歐兜機 莫拉豆",
          "Who knows?||Who knows?",
          "우리 둘이 운명일지 몰라||屋李 都李 屋面ng依機 莫拉",
          "[Hello] (1.5초 쉬고) [샤/이/니]||[Hello] (1.5秒 休) [蝦/依/尼]"
        ]
      ]
    },
    {
      "id": "one",
      "title": "One (하나)",
      "note": "2nd Repackage Album < Hello > 2010/10/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "get-it",
      "title": "Get It",
      "note": "2nd Repackage Album < Hello > 2010/10/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "sherlock-clue-note",
      "title": "Sherlock (Clue + Note)",
      "note": "4th Mini Album < Sherlock > 2012/03/21",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "clue",
      "title": "Clue",
      "note": "4th Mini Album < Sherlock > 2012/03/21",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "note",
      "title": "Note",
      "note": "4th Mini Album < Sherlock > 2012/03/21",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "alarm-clock",
      "title": "Alarm Clock (알람시계)",
      "note": "4th Mini Album < Sherlock > 2012/03/21",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "the-reason",
      "title": "The Reason",
      "note": "4th Mini Album < Sherlock > 2012/03/21",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "stranger",
      "title": "Stranger (낯선자)",
      "note": "4th Mini Album < Sherlock > 2012/03/21",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "honesty",
      "title": "Honesty (늘 그 자리에)",
      "note": "4th Mini Album < Sherlock > 2012/03/21",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "spoiler",
      "title": "Spoiler",
      "note": "3rd Album Chapter 1 < Dream Girl - The Misconceptions of You > 2013/02/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "dream-girl",
      "title": "Dream Girl",
      "note": "3rd Album Chapter 1 < Dream Girl - The Misconceptions of You > 2013/02/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "hitchhiking",
      "title": "Hitchhiking (히치하이킹)",
      "note": "3rd Album Chapter 1 < Dream Girl - The Misconceptions of You > 2013/02/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "punch-drunk-love",
      "title": "Punch Drunk Love",
      "note": "3rd Album Chapter 1 < Dream Girl - The Misconceptions of You > 2013/02/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "girls-girls-girls",
      "title": "Girls, Girls, Girls",
      "note": "3rd Album Chapter 1 < Dream Girl - The Misconceptions of You > 2013/02/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "aside",
      "title": "Aside (방백)",
      "note": "3rd Album Chapter 1 < Dream Girl - The Misconceptions of You > 2013/02/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "beautiful",
      "title": "Beautiful (아름다워)",
      "note": "3rd Album Chapter 1 < Dream Girl - The Misconceptions of You > 2013/02/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "dynamite",
      "title": "Dynamite (다이너마이트)",
      "note": "3rd Album Chapter 1 < Dream Girl - The Misconceptions of You > 2013/02/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "runaway",
      "title": "Runaway",
      "note": "3rd Album Chapter 1 < Dream Girl - The Misconceptions of You > 2013/02/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "nightmare",
      "title": "Nightmare",
      "note": "3rd Album Chapter 2 < Why So Serious? - The Misconceptions of Me > 2013/04/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "why-so-serious",
      "title": "Why So Serious?",
      "note": "3rd Album Chapter 2 < Why So Serious? - The Misconceptions of Me > 2013/04/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "shine-medusa-i",
      "title": "Shine (Medusa I)",
      "note": "3rd Album Chapter 2 < Why So Serious? - The Misconceptions of Me > 2013/04/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "orgel",
      "title": "Orgel (오르골)",
      "note": "3rd Album Chapter 2 < Why So Serious? - The Misconceptions of Me > 2013/04/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "dangerous-medusa-ii",
      "title": "Dangerous (Medusa II)",
      "note": "3rd Album Chapter 2 < Why So Serious? - The Misconceptions of Me > 2013/04/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "like-a-fire",
      "title": "Like a Fire",
      "note": "3rd Album Chapter 2 < Why So Serious? - The Misconceptions of Me > 2013/04/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "excuse-me-miss",
      "title": "Excuse Me Miss",
      "note": "3rd Album Chapter 2 < Why So Serious? - The Misconceptions of Me > 2013/04/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "evil",
      "title": "Evil",
      "note": "3rd Album Chapter 2 < Why So Serious? - The Misconceptions of Me > 2013/04/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "sleepless-night",
      "title": "Sleepless Night (떠나지 못해)",
      "note": "3rd Album Chapter 2 < Why So Serious? - The Misconceptions of Me > 2013/04/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "selene-6-23",
      "title": "너와 나의 거리 (Selene 6.23)",
      "note": "3rd Compilation Album < The Misconceptions of Us > 2013/08/08",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "better-off",
      "title": "버리고 가 (Better Off)",
      "note": "3rd Compilation Album < The Misconceptions of Us > 2013/08/08",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "everybody",
      "title": "Everybody",
      "note": "5th Mini Album < Everybody > 2013/10/14",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "symptoms",
      "title": "Symptoms (상사병)",
      "note": "5th Mini Album < Everybody > 2013/10/14",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "queen-of-new-york",
      "title": "Queen of New York (빗 속 뉴욕)",
      "note": "5th Mini Album < Everybody > 2013/10/14",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "one-minute-back-1",
      "title": "One Minute Back (1분만)",
      "note": "5th Mini Album < Everybody > 2013/10/14",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "destination",
      "title": "Destination",
      "note": "5th Mini Album < Everybody > 2013/10/14",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "close-the-door",
      "title": "Close the Door (닫아줘)",
      "note": "5th Mini Album < Everybody > 2013/10/14",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "colorful",
      "title": "Colorful",
      "note": "5th Mini Album < Everybody > 2013/10/14",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "odd-eye",
      "title": "Odd Eye",
      "note": "4th Album < Odd > 2015/05/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "love-sick",
      "title": "Love Sick",
      "note": "4th Album < Odd > 2015/05/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "view",
      "title": "View",
      "note": "4th Album < Odd > 2015/05/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "romance",
      "title": "Romance",
      "note": "4th Album < Odd > 2015/05/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "trigger",
      "title": "Trigger",
      "note": "4th Album < Odd > 2015/05/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "farewell-my-love",
      "title": "Farewell My Love (이별의 길)",
      "note": "4th Album < Odd > 2015/05/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "an-ode-to-you",
      "title": "An Ode to You (너의 노래가 되어)",
      "note": "4th Album < Odd > 2015/05/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "alive",
      "title": "Alive",
      "note": "4th Album < Odd > 2015/05/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "woof-woof",
      "title": "Woof Woof",
      "note": "4th Album < Odd > 2015/05/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "black-hole",
      "title": "Black Hole",
      "note": "4th Album < Odd > 2015/05/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "an-encore",
      "title": "An Encore (재연)",
      "note": "4th Album < Odd > 2015/05/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "married-to-the-music",
      "title": "Married to the Music",
      "note": "4th Repackage Album < Married to the Music > 2015/08/03",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "savior",
      "title": "Savior",
      "note": "4th Repackage Album < Married to the Music > 2015/08/03",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "hold-you",
      "title": "Hold You",
      "note": "4th Repackage Album < Married to the Music > 2015/08/03",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "chocolate",
      "title": "Chocolate",
      "note": "4th Repackage Album < Married to the Music > 2015/08/03",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "prism",
      "title": "Prism",
      "note": "5th Album < 1 of 1 > 2016/10/05",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "1-of-1",
      "title": "1 of 1",
      "note": "5th Album < 1 of 1 > 2016/10/05",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "feel-good",
      "title": "Feel Good",
      "note": "5th Album < 1 of 1 > 2016/10/05",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "don-t-let-me-go",
      "title": "Don't Let Me Go (투명우산)",
      "note": "5th Album < 1 of 1 > 2016/10/05",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "lipstick",
      "title": "Lipstick",
      "note": "5th Album < 1 of 1 > 2016/10/05",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "don-t-stop",
      "title": "Don't Stop",
      "note": "5th Album < 1 of 1 > 2016/10/05",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "shift",
      "title": "Shift",
      "note": "5th Album < 1 of 1 > 2016/10/05",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "u-need-me",
      "title": "U Need Me",
      "note": "5th Album < 1 of 1 > 2016/10/05",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "so-amazing",
      "title": "So Amazing",
      "note": "5th Album < 1 of 1 > 2016/10/05",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "tell-me-what-to-do",
      "title": "Tell Me What to Do",
      "note": "5th Repackage Album < 1 and 1 > 2016/11/15",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "wish-upon-a-star",
      "title": "Wish Upon a Star (별빛 바램)",
      "note": "5th Repackage Album < 1 and 1 > 2016/11/15",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "beautiful-life",
      "title": "Beautiful Life (한마디)",
      "note": "5th Repackage Album < 1 and 1 > 2016/11/15",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "rescue",
      "title": "Rescue",
      "note": "5th Repackage Album < 1 and 1 > 2016/11/15",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "if-you-love-her",
      "title": "If You Love Her",
      "note": "5th Repackage Album < 1 and 1 > 2016/11/15",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "all-day-all-night",
      "title": "All Day All Night",
      "note": "6th Album EP.1 < The Story of Light EP.1 > 2018/05/28",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "good-evening",
      "title": "Good Evening (데리러 가)",
      "note": "6th Album EP.1 < The Story of Light EP.1 > 2018/05/28",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "undercover",
      "title": "Undercover",
      "note": "6th Album EP.1 < The Story of Light EP.1 > 2018/05/28",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "jump",
      "title": "Jump",
      "note": "6th Album EP.1 < The Story of Light EP.1 > 2018/05/28",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "you-i",
      "title": "You & I (안녕)",
      "note": "6th Album EP.1 < The Story of Light EP.1 > 2018/05/28",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "i-want-you",
      "title": "I Want You",
      "note": "6th Album EP.2 < The Story of Light EP.2 > 2018/06/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "chemistry",
      "title": "Chemistry",
      "note": "6th Album EP.2 < The Story of Light EP.2 > 2018/06/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "electric",
      "title": "Electric",
      "note": "6th Album EP.2 < The Story of Light EP.2 > 2018/06/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "drive",
      "title": "Drive",
      "note": "6th Album EP.2 < The Story of Light EP.2 > 2018/06/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "who-waits-for-love",
      "title": "Who Waits for Love (독감)",
      "note": "6th Album EP.2 < The Story of Light EP.2 > 2018/06/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "our-page",
      "title": "Our Page (네가 남겨둔 말)",
      "note": "6th Album EP.3 < The Story of Light EP.3 > 2018/06/25",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "tonight",
      "title": "Tonight",
      "note": "6th Album EP.3 < The Story of Light EP.3 > 2018/06/25",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "retro",
      "title": "Retro",
      "note": "6th Album EP.3 < The Story of Light EP.3 > 2018/06/25",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "i-say",
      "title": "I Say",
      "note": "6th Album EP.3 < The Story of Light EP.3 > 2018/06/25",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "lock-you-down",
      "title": "Lock You Down",
      "note": "6th Album EP.3 < The Story of Light EP.3 > 2018/06/25",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "countless",
      "title": "Countless (셀 수 없는)",
      "note": "6th Epilogue < The Story of Light Epilogue > 2018/09/10",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "don-t-call-me",
      "title": "Don't Call Me",
      "note": "7th Album < Don't Call Me > 2021/02/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "heart-attack",
      "title": "Heart Attack",
      "note": "7th Album < Don't Call Me > 2021/02/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "marry-you",
      "title": "Marry You",
      "note": "7th Album < Don't Call Me > 2021/02/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "c-de",
      "title": "CØDE",
      "note": "7th Album < Don't Call Me > 2021/02/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "i-really-want-you",
      "title": "I Really Want You",
      "note": "7th Album < Don't Call Me > 2021/02/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "kiss-kiss",
      "title": "Kiss Kiss",
      "note": "7th Album < Don't Call Me > 2021/02/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "body-rhythm",
      "title": "Body Rhythm",
      "note": "7th Album < Don't Call Me > 2021/02/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "attention",
      "title": "Attention",
      "note": "7th Album < Don't Call Me > 2021/02/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "kind",
      "title": "Kind (빈칸)",
      "note": "7th Album < Don't Call Me > 2021/02/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "atlantis",
      "title": "Atlantis",
      "note": "7th Repackage Album < Atlantis > 2021/04/12",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "area",
      "title": "Area (같은 자리)",
      "note": "7th Repackage Album < Atlantis > 2021/04/12",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "days-and-years",
      "title": "Days and Years",
      "note": "7th Repackage Album < Atlantis > 2021/04/12",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "the-feeling",
      "title": "The Feeling",
      "note": "Digital Single < The Feeling > 2023/06/10",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "hard",
      "title": "HARD",
      "note": "8th Album < HARD > 2023/06/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "juice",
      "title": "JUICE",
      "note": "8th Album < HARD > 2023/06/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "10x",
      "title": "10X",
      "note": "8th Album < HARD > 2023/06/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "satellite",
      "title": "Satellite",
      "note": "8th Album < HARD > 2023/06/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "identity",
      "title": "Identity",
      "note": "8th Album < HARD > 2023/06/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "like-it",
      "title": "Like It",
      "note": "8th Album < HARD > 2023/06/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "sweet-misery",
      "title": "Sweet Misery",
      "note": "8th Album < HARD > 2023/06/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "insomnia",
      "title": "Insomnia (불면증)",
      "note": "8th Album < HARD > 2023/06/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "gravity",
      "title": "Gravity",
      "note": "8th Album < HARD > 2023/06/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "poet-artist",
      "title": "Poet | Artist",
      "note": "1st Single Album < Poet | Artist > 2025/05/25",
      "stanzas": [
        [
          "Call me poet, artist||Call me poet, artist",
          "Call me call me call me poet, artist [빛나는]||Call me call me call me poet, artist [比那嫩]",
          "Call me poet, artist||Call me poet, artist",
          "Call me call me call me poet, artist [샤이니]||Call me call me call me poet, artist [蝦依尼]"
        ],
        [
          "나를 기다려 왔다 말해줘||那魯 gi搭ryo 哇搭 馬嘿揪",
          "왜 이제 왔냐 투정 부려줘||we 依je 哇nya 吐揪ng 不ryo揪",
          "내가 네 꿈이라 말해줘||內嘎 內 古米拉 馬嘿揪",
          "유일한 {빛이야} 넌 활짝 핀 {꽃이야}||yu依韓 {比七呀} 諾 hwa價 皮 {溝七呀}",
          "시적 허용이 가능해 너의 아름다움에||西揪 吼勇依 嘎嫩ng嘿 諾依 阿魯搭屋梅",
          "지쳐 어지러워 난 Woo yeah||機chyo 歐機羅wo 難 Woo yeah"
        ],
        [
          "파이란 {하늘이} 빨이알간 {입술이}||怕依拉 {哈嫩李} 吧李阿乾 {依蘇李}",
          "까이야만 {눈빛이} 날 바라 보고 있어||嘎依呀曼 {嫩比依} 哪 吧拉 波溝 依搜",
          "오해하지 마 날 틀에 가두지 마||歐嘿哈機 馬 哪 特咧 嘎都機 馬",
          "하이얀 손끝 마주친 그 순간에||哈依呀 搜科 馬揪七 科 蘇乾欸"
        ],
        [
          "가만있지 마 넌 또 나랑 있잖아||嘎馬尼機 馬 諾 豆 那朗 依價阿",
          "다 모여 모여 {라 Lala lala louder}||搭 莫優 莫優 {拉 Lala lala louder}",
          "마지막처럼 바람도 사이 좋게 불잖아 아주 좋아||馬機馬秋羅 吧拉豆 撒依 揪ge 不價阿 阿揪 揪阿",
          "{Lalala lalala louder}||{Lalala lalala louder}"
        ],
        [
          "Call me poet, artist||Call me poet, artist",
          "Call me call me call me poet, artist||Call me call me call me poet, artist",
          "Call me poet, artist||Call me poet, artist"
        ],
        [
          "벽이 없어 우리 사이엔||byo起 歐搜 屋李 撒依欸",
          "남들 눈에 뭐라 보이든 간에 Yeah||難得 怒內 摸拉 波依得 嘎內 Yeah",
          "눈치도 보지 말아줘 우물쭈물 대지 말아줘 Yeah||嫩七豆 波機 馬拉揪 屋姆揪姆 de機 馬拉揪 Yeah",
          "{내게 반응해 네게 반응해}||{內ge 吧嫩ng嘿 內ge 吧嫩ng嘿}",
          "내가 없는 이곳은 하이아암 하품 났다고||內嘎 歐m嫩 依溝私 哈依阿阿 哈普 那搭溝",
          "하이얀 백지 같았다고||哈依呀 be機 嘎他搭溝"
        ],
        [
          "파이란 {하늘이} 빨이알간 {입술이}||怕依拉 {哈嫩李} 吧李阿乾 {依蘇李}",
          "까이야만 {눈빛이} 날 바라 보고 있어||嘎依呀曼 {嫩比依} 哪 吧拉 波溝 依搜",
          "오해하지 마 날 틀에 가두지 마||歐嘿哈機 馬 哪 特咧 嘎都機 馬",
          "하이얀 손끝 마주친 그 순간에||哈依呀 搜科 馬揪七 科 蘇乾欸"
        ],
        [
          "가만있지 마 넌 또 나랑 있잖아||嘎馬尼機 馬 諾 豆 那朗 依價阿",
          "다 모여 모여 {라 Lala lala louder}||搭 莫優 莫優 {拉 Lala lala louder}",
          "마지막처럼 바람도 사이 좋게 불잖아 아주 좋아||馬機馬秋羅 吧拉豆 撒依 揪ge 不價阿 阿揪 揪阿",
          "{Lalala lalala louder}||{Lalala lalala louder}"
        ],
        [
          "Call me poet, artist||Call me poet, artist",
          "Oh something 난 새로운 걸 항상 원해||Oh something 難 se羅屋 苟 哈ng撒ng 翁嘿",
          "Call me call me call me poet, artist||Call me call me call me poet, artist",
          "틀이란 건 날 가둘 수 없는 걸 알아||特李拉 苟 哪 嘎都 蘇 歐m嫩 苟 阿拉",
          "전부 다 {늘려 늘려} 발음해 운율을 {좀 더 살려줘}||堅不 搭 {嫩ryo 嫩ryo} 吧魯嘿 屋nyu魯 {窮 兜 撒ryo揪}",
          "Call me poet, artist||Call me poet, artist",
          "Call me call me call me poet, artist [샤이니 사랑해]||Call me call me call me poet, artist [蝦依尼 撒朗嘿]"
        ],
        [
          "가만있지 마 넌 또 나랑 있잖아||嘎馬尼機 馬 諾 豆 那朗 依價阿",
          "다 모여 모여 {라 Lala lala louder}||搭 莫優 莫優 {拉 Lala lala louder}",
          "마지막처럼 바람도 사이 좋게 불잖아 아주 좋아||馬機馬秋羅 吧拉豆 撒依 揪ge 不價阿 阿揪 揪阿",
          "{Lalala lalala louder}||{Lalala lalala louder}"
        ],
        [
          "Call me poet, artist||Call me poet, artist",
          "Call me call me call me poet, artist [샤이니]||Call me call me call me poet, artist [蝦依尼]",
          "Call me poet, artist||Call me poet, artist",
          "Call me call me call me poet, artist [영원해]||Call me call me call me poet, artist [勇翁嘿]",
          "Call me poet, artist||Call me poet, artist"
        ]
      ]
    },
    {
      "id": "starlight",
      "title": "Starlight",
      "note": "1st Single Album < Poet | Artist > 2025/05/25",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "atmos",
      "title": "Atmos",
      "note": "6th Mini Album < Atmos > 2026/06/01",
      "stanzas": [
        [
          "[1 2 3 4 5 6 7 사랑해/샤이니/영원해/샤이니 빛나는/샤이니/Atmos]||[1 2 3 4 5 6 7 撒朗嘿/蝦依尼/勇翁嘿/蝦依尼 比那嫩/蝦依尼/Atmos]"
        ],
        [
          "넌 빛났고||諾 比那溝",
          "대기는 가벼워져||de起嫩 嘎byowojyo",
          "I get so close||I get so close",
          "부드럽게 흘러와 머무는 미래||不得羅ge ㄏ羅哇 莫姆嫩 米咧"
        ],
        [
          "Some kind of vibe [vibe]||Some kind of vibe [vibe]",
          "춤을 추듯, 떠오른 다시 맨발로 걷듯||秋m 秋得, 兜歐魯 搭西 梅吧羅 苟得",
          "소리조차 아득하게 {감긴}||搜李揪洽 阿得卡ge {嘎gi}"
        ],
        [
          "Feels like I, 뭐든 가능하니||Feels like I, 摸得 嘎嫩ng哈尼"
        ],
        [
          "Slow it down (Yeah)||Slow it down (Yeah)",
          "빛처럼 온 뒤||比秋羅 歐 dui",
          "Stay in this moment for life (For life)||Stay in this moment for life (For life)",
          "머물러 줘||莫姆羅 揪"
        ],
        [
          "내 손끝부터||內 搜科不托",
          "의식 저 끝까지 느끼게 [샤이니/Atmos]||依西 揪 科嘎機 嫩ggige [蝦依尼/Atmos]"
        ],
        [
          "So,||So,",
          "{Atmos}, 애써 맞추지 않아||{Atmos}, 欸搜 馬秋機 安阿",
          "Before the night's gone||Before the night's gone",
          "둘은 하나||都魯 哈那",
          "이 몰입 속의 Mood, mood||依 莫李 搜科 Mood, mood",
          "{Live like, love like}||{Live like, love like}"
        ],
        [
          "색은 번져가 {Omy, omy, omy, omy}||se科 波jyo嘎 {Omy, omy, omy, omy}",
          "열기 휘감아 {Omy, omy, omy, omy}||優起 hui嘎馬 {Omy, omy, omy, omy}",
          "귀는 열려가 {Omy, omy, omy, omy}||gui嫩 優ryo嘎 {Omy, omy, omy, omy}",
          "몸에 다가와 {Omy, omy, omy, omy}||莫梅 搭嘎哇 {Omy, omy, omy, omy}",
          "머문 미래||莫姆 米咧"
        ],
        [
          "빈칸들이 분명해져||比卡得李 不面ng嘿jyo",
          "투명함 그 너머로 다 {보여}||吐面ng哈 科 諾莫羅 搭 {波優}",
          "지문처럼, 틀림없이||機姆秋羅, 特李莫西",
          "다가오잖아 And I'm {losing my mind}||搭嘎歐價阿 And I'm {losing my mind}"
        ],
        [
          "이대로 {Sync} 눈 맞추니||依de羅 {Sync} 嫩 馬秋尼",
          "Oh we're back in phase yeah||Oh we're back in phase yeah"
        ],
        [
          "우린 뭐든 가능하니||屋林 摸得 嘎嫩ng哈尼"
        ],
        [
          "Slow it down (Yeah)||Slow it down (Yeah)",
          "난 여기 있어||難 優起 依搜",
          "Stay in this moment for life (For life)||Stay in this moment for life (For life)",
          "피어날게||皮歐哪ge"
        ],
        [
          "셀 수도 없이 긴 시간 흐르겠지만||se 蘇豆 歐西 gi 西乾 ㄏ魯ge機曼",
          "(시간 흐르겠지만) [샤이니/Atmos]||(西乾 ㄏ魯ge機曼) [蝦依尼/Atmos]"
        ],
        [
          "So, (반복)||So, (重複)",
          "색은 번져가 {Omy, omy, omy, omy}||se科 波jyo嘎 {Omy, omy, omy, omy}",
          "몸에 다가와 {Omy, omy, omy, omy}||莫梅 搭嘎哇 {Omy, omy, omy, omy}",
          "머문 미래||莫姆 米咧"
        ],
        [
          "차오르는 너의 존재 이루어 내듯||洽歐魯嫩 諾依 揪je 依魯歐 內得",
          "Stay right here||Stay right here"
        ],
        [
          "쏟아내자 지금이 마지막인 듯한 순간||搜搭內價 機古m依 馬機馬gi 得韓 蘇乾",
          "Before the night is gone,||Before the night is gone,",
          "night is gone (It's alright woo oh)||night is gone (It's alright woo oh)",
          "(반복)||(重複)"
        ]
      ]
    },
    {
      "id": "hours",
      "title": "Hours",
      "note": "6th Mini Album < Atmos > 2026/06/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "possibility",
      "title": "Possibility",
      "note": "6th Mini Album < Atmos > 2026/06/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "anti-believer",
      "title": "Anti Believer",
      "note": "6th Mini Album < Atmos > 2026/06/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "still-raining",
      "title": "Still Raining (소나기)",
      "note": "6th Mini Album < Atmos > 2026/06/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "thousand-miles-away",
      "title": "Thousand Miles Away",
      "note": "6th Mini Album < Atmos > 2026/06/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "replay-everything",
      "title": "Replay -君は僕のeverything-",
      "note": "JP 1st Single < Replay -君は僕のeverything- > 2011/06/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "hello-jp-ver",
      "title": "Hello (JP Ver.)",
      "note": "JP 1st Single < Replay -君は僕のeverything- > 2011/06/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "juliette-jp-ver",
      "title": "Juliette (JP Ver.)",
      "note": "JP 2nd Single < Juliette > 2011/08/29",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "kiss-kiss-kiss",
      "title": "Kiss Kiss Kiss",
      "note": "JP 2nd Single < Juliette > 2011/08/29",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "lucifer-jp-ver",
      "title": "Lucifer (JP Ver.)",
      "note": "JP 3rd Single < Lucifer > 2011/10/12",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "love-like-oxygen-jp-ver",
      "title": "Love Like Oxygen (JP Ver.)",
      "note": "JP 3rd Single < Lucifer > 2011/10/12",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "amigo-jp-ver",
      "title": "Amigo (JP Ver.)",
      "note": "JP 1st Album < The First > 2011/12/07",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "better",
      "title": "Better",
      "note": "JP 1st Album < The First > 2011/12/07",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "to-your-heart",
      "title": "To Your Heart",
      "note": "JP 1st Album < The First > 2011/12/07",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "always-love",
      "title": "Always Love",
      "note": "JP 1st Album < The First > 2011/12/07",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "start",
      "title": "Start",
      "note": "JP 1st Album < The First > 2011/12/07",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "the-shinee-world-jp-ver",
      "title": "The SHINee World (JP Ver.)",
      "note": "JP 1st Album < The First > 2011/12/07",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "seesaw",
      "title": "Seesaw",
      "note": "JP 1st Album < The First > 2011/12/07",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "stranger-2",
      "title": "Stranger",
      "note": "JP 1st Album < The First > 2011/12/07",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "sherlock-jp-ver",
      "title": "Sherlock (JP Ver.)",
      "note": "JP 4th Single < Sherlock > 2012/05/16",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "keeping-love-again",
      "title": "Keeping Love Again",
      "note": "JP 4th Single < Sherlock > 2012/05/16",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "dazzling-girl",
      "title": "Dazzling Girl",
      "note": "JP 5th Single < Dazzling Girl > 2012/10/10",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "run-with-me",
      "title": "Run with Me",
      "note": "JP 5th Single < Dazzling Girl > 2012/10/10",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "bodyguard-jp-rearranged-ver",
      "title": "Bodyguard (JP Rearranged Ver.)",
      "note": "JP 5th Single < Dazzling Girl > 2012/10/10",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "1000",
      "title": "1000年、ずっとそばにいて…",
      "note": "JP 6th Single < 1000年、ずっとそばにいて… > 2012/12/12",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "kimi-ga-iru-sekai",
      "title": "君がいる世界 (Kimi ga Iru Sekai)",
      "note": "JP 6th Single < 1000年、ずっとそばにいて… > 2012/12/12",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "fire",
      "title": "Fire",
      "note": "JP 7th Single < Fire > 2013/03/13",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "moon-river-waltz",
      "title": "Moon River Waltz",
      "note": "JP 7th Single < Fire > 2013/03/13",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "password",
      "title": "Password",
      "note": "JP 2nd Album < Boys Meet U > 2013/06/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "breaking-news",
      "title": "Breaking News",
      "note": "JP 2nd Album < Boys Meet U > 2013/06/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "kiss-yo",
      "title": "Kiss Yo",
      "note": "JP 2nd Album < Boys Meet U > 2013/06/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "burning-up",
      "title": "Burning Up!",
      "note": "JP 2nd Album < Boys Meet U > 2013/06/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "i-m-with-you",
      "title": "I'm with You",
      "note": "JP 2nd Album < Boys Meet U > 2013/06/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "boys-meet-u",
      "title": "Boys Meet U",
      "note": "JP 8th Single < Boys Meet U > 2013/08/21",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "dream-girl-jp-ver",
      "title": "Dream Girl (JP Ver.)",
      "note": "JP 8th Single < Boys Meet U > 2013/08/21",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "sunny-day-hero",
      "title": "Sunny Day Hero",
      "note": "JP 8th Single < Boys Meet U > 2013/08/21",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "3-2-1",
      "title": "3 2 1",
      "note": "JP 9th Single < 3 2 1 > 2013/12/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "everybody-jp-ver",
      "title": "Everybody (JP Ver.)",
      "note": "JP 9th Single < 3 2 1 > 2013/12/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "colors-of-the-season",
      "title": "Colors of the Season",
      "note": "JP 9th Single < 3 2 1 > 2013/12/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "lucky-star",
      "title": "Lucky Star",
      "note": "JP 10th Single < Lucky Star > 2014/06/25",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "bounce",
      "title": "Bounce",
      "note": "JP 10th Single < Lucky Star > 2014/06/25",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "downtown-baby",
      "title": "Downtown Baby",
      "note": "JP 3rd Album < I'm Your Boy > 2014/09/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "picasso",
      "title": "Picasso",
      "note": "JP 3rd Album < I'm Your Boy > 2014/09/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "365",
      "title": "365",
      "note": "JP 3rd Album < I'm Your Boy > 2014/09/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "perfect-10",
      "title": "Perfect 10",
      "note": "JP 3rd Album < I'm Your Boy > 2014/09/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "your-number",
      "title": "Your Number",
      "note": "JP 11th Single < Your Number > 2015/03/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "love",
      "title": "Love",
      "note": "JP 11th Single < Your Number > 2015/03/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "sing-your-song",
      "title": "Sing Your Song",
      "note": "JP 12th Single < Sing Your Song > 2015/10/27",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "good-good-feeling",
      "title": "Good Good Feeling",
      "note": "JP 12th Single < Sing Your Song > 2015/10/27",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "d-d-d",
      "title": "D×D×D",
      "note": "JP 4th Album < D×D×D > 2016/01/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "wishful-thinking",
      "title": "Wishful Thinking",
      "note": "JP 4th Album < D×D×D > 2016/01/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "wanted",
      "title": "Wanted",
      "note": "JP 4th Album < D×D×D > 2016/01/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "boys-will-be-boys",
      "title": "Boys Will Be Boys",
      "note": "JP 4th Album < D×D×D > 2016/01/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "view-jp-ver",
      "title": "View (JP Ver.)",
      "note": "JP 4th Album < D×D×D > 2016/01/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "photograph",
      "title": "Photograph",
      "note": "JP 4th Album < D×D×D > 2016/01/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "sweet-surprise",
      "title": "Sweet Surprise",
      "note": "JP 4th Album < D×D×D > 2016/01/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "moon-drop",
      "title": "Moon Drop",
      "note": "JP 4th Album < D×D×D > 2016/01/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "kimi-no-seide",
      "title": "君のせいで (Kimi no Seide)",
      "note": "JP 13th Single < 君のせいで > 2016/05/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "nothing-to-lose",
      "title": "Nothing to Lose",
      "note": "JP 13th Single < 君のせいで > 2016/05/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "winter-wonderland",
      "title": "Winter Wonderland",
      "note": "JP 14th Single < Winter Wonderland > 2016/12/21",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "melody",
      "title": "Melody",
      "note": "JP 14th Single < Winter Wonderland > 2016/12/21",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "gentleman",
      "title": "Gentleman",
      "note": "JP 5th Album < Five > 2017/02/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "mr-right-guy",
      "title": "Mr. Right Guy",
      "note": "JP 5th Album < Five > 2017/02/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "aboab",
      "title": "ABOAB",
      "note": "JP 5th Album < Five > 2017/02/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "do-me-right",
      "title": "Do Me Right",
      "note": "JP 5th Album < Five > 2017/02/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "become-undone",
      "title": "Become Undone",
      "note": "JP 5th Album < Five > 2017/02/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "get-the-treasure",
      "title": "Get The Treasure",
      "note": "JP 5th Album < Five > 2017/02/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "1-of-1-jp-ver",
      "title": "1 of 1 (JP Ver.)",
      "note": "JP 5th Album < Five > 2017/02/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "diamond-sky",
      "title": "Diamond Sky",
      "note": "JP 5th Album < Five > 2017/02/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "from-now-on",
      "title": "From Now On",
      "note": "JP Best Album < SHINee THE BEST FROM NOW ON > 2018/04/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "every-time",
      "title": "Every Time",
      "note": "JP Best Album < SHINee THE BEST FROM NOW ON > 2018/04/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "tell-me-your-name",
      "title": "Tell Me Your Name",
      "note": "JP Best Album < SHINee THE BEST FROM NOW ON > 2018/04/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "married-to-the-music-jp-ver",
      "title": "Married to the Music (JP Ver.)",
      "note": "JP Best Album < SHINee THE BEST FROM NOW ON > 2018/04/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "sunny-side",
      "title": "Sunny Side",
      "note": "JP 15th Single < Sunny Side > 2018/08/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "good-evening-jp-ver",
      "title": "Good Evening (JP Ver.)",
      "note": "JP 15th Single < Sunny Side > 2018/08/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "i-want-you-jp-ver",
      "title": "I Want You (JP Ver.)",
      "note": "JP 15th Single < Sunny Side > 2018/08/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "superstar",
      "title": "Superstar",
      "note": "JP 1st Mini Album < Superstar > 2021/07/28",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "closer",
      "title": "Closer",
      "note": "JP 1st Mini Album < Superstar > 2021/07/28",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "don-t-call-me-jp-ver",
      "title": "Don't Call Me (JP Ver.)",
      "note": "JP 1st Mini Album < Superstar > 2021/07/28",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "seasons",
      "title": "Seasons",
      "note": "JP 1st Mini Album < Superstar > 2021/07/28",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    }
  ],
  "onew": [
    {
      "id": "starry-night",
      "title": "Starry Night (밤과 별의 노래)",
      "note": "Digital Single < Starry Night > 2016/08/12",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "lullaby",
      "title": "Lullaby (수면제)",
      "note": "Digital Single < Lullaby > 2017/05/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "blue",
      "title": "Blue",
      "note": "1st Mini Album < Voice > 2018/12/05",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "your-scent",
      "title": "Your Scent (거리마다)",
      "note": "1st Mini Album < Voice > 2018/12/05",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "under-the-starlight",
      "title": "Under the Starlight (동네)",
      "note": "1st Mini Album < Voice > 2018/12/05",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "sign",
      "title": "Sign (어떤 사이)",
      "note": "1st Mini Album < Voice > 2018/12/05",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "illusion",
      "title": "Illusion (사랑이었을까)",
      "note": "1st Mini Album < Voice > 2018/12/05",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "shine-on-you",
      "title": "Shine on You (온유하게 해요)",
      "note": "1st Mini Album < Voice > 2018/12/05",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "timepiece",
      "title": "Timepiece (또각또각)",
      "note": "1st Mini Album < Voice > 2018/12/05",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "way",
      "title": "Way (별 하나)",
      "note": "Digital Single < Way > 2021/12/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "dice",
      "title": "Dice",
      "note": "2nd Mini Album < Dice > 2022/04/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "sunshine",
      "title": "Sunshine",
      "note": "2nd Mini Album < Dice > 2022/04/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "on-the-way",
      "title": "On the Way",
      "note": "2nd Mini Album < Dice > 2022/04/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "love-phobia",
      "title": "Love Phobia",
      "note": "2nd Mini Album < Dice > 2022/04/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "yeowoobi",
      "title": "Yeowoobi (여우비)",
      "note": "2nd Mini Album < Dice > 2022/04/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "in-the-whale",
      "title": "In the Whale",
      "note": "2nd Mini Album < Dice > 2022/04/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "everything",
      "title": "Everything",
      "note": "JP Cover EP < Who Sings? Vol.1 > 2022/06/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "kirakira",
      "title": "Kirakira (キラキラ)",
      "note": "JP Cover EP < Who Sings? Vol.1 > 2022/06/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "uroko",
      "title": "Uroko (鱗(うろこ))",
      "note": "JP Cover EP < Who Sings? Vol.1 > 2022/06/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "yasashii-kiss-o-shite",
      "title": "Yasashii Kiss o Shite (やさしいキスをして)",
      "note": "JP Cover EP < Who Sings? Vol.1 > 2022/06/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "yoake-no-sekai",
      "title": "Yoake no Sekai (夜明けの世界)",
      "note": "JP 1st Album < Life Goes On > 2022/07/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "osoku-okita-asa-ni",
      "title": "Osoku Okita Asa ni (遅く起きた朝に)",
      "note": "JP 1st Album < Life Goes On > 2022/07/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "life-is",
      "title": "Life Is...",
      "note": "JP 1st Album < Life Goes On > 2022/07/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "beauty",
      "title": "Beauty",
      "note": "JP 1st Album < Life Goes On > 2022/07/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "lighthouse",
      "title": "Lighthouse",
      "note": "JP 1st Album < Life Goes On > 2022/07/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "life-goes-on",
      "title": "Life Goes On",
      "note": "JP 1st Album < Life Goes On > 2022/07/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "dance-whole-day",
      "title": "Dance Whole Day",
      "note": "JP Digital Single < Dance Whole Day > 2022/09/09",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "o-circle",
      "title": "O (Circle)",
      "note": "1st Album < Circle > 2023/03/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "cough",
      "title": "Cough (환절기)",
      "note": "1st Album < Circle > 2023/03/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "rain-on-me",
      "title": "Rain On Me (우중산책)",
      "note": "1st Album < Circle > 2023/03/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "caramel-feat-giriboy",
      "title": "Caramel (feat. GIRIBOY)",
      "note": "1st Album < Circle > 2023/03/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "anywhere",
      "title": "Anywhere",
      "note": "1st Album < Circle > 2023/03/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "paradise",
      "title": "Paradise",
      "note": "1st Album < Circle > 2023/03/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "expectations",
      "title": "Expectations",
      "note": "1st Album < Circle > 2023/03/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "no-parachute",
      "title": "No Parachute",
      "note": "1st Album < Circle > 2023/03/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "walk-with-you",
      "title": "Walk With You (기억을 걷다)",
      "note": "1st Album < Circle > 2023/03/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "always",
      "title": "Always (보통의 밤)",
      "note": "1st Album < Circle > 2023/03/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "inspiration",
      "title": "Inspiration",
      "note": "JP Digital Single < Inspiration > 2023/03/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "knock-on-my-door",
      "title": "Knock On My Door",
      "note": "JP Digital Single < Knock On My Door > 2023/03/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "december-32-days",
      "title": "December 32 days",
      "note": "Digital Single < December 32 days > 2024/06/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "all-day",
      "title": "All Day (월화수목금토일)",
      "note": "Digital Single < All Day > 2024/07/15",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "beat-drum",
      "title": "Beat Drum (매력)",
      "note": "3rd Mini Album < Flow > 2024/09/03",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "hola",
      "title": "Hola!",
      "note": "3rd Mini Album < Flow > 2024/09/03",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "maestro",
      "title": "MAESTRO (마에스트로)",
      "note": "3rd Mini Album < Flow > 2024/09/03",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "shape-of-my-heart",
      "title": "Shape of My Heart",
      "note": "3rd Mini Album < Flow > 2024/09/03",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "focus",
      "title": "Focus",
      "note": "3rd Mini Album < Flow > 2024/09/03",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "yay",
      "title": "Yay (만세)",
      "note": "Digital Single < Yay > 2024/12/12",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "winner",
      "title": "Winner",
      "note": "4th Mini Album < Connection > 2025/01/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "promise-you",
      "title": "Promise You",
      "note": "4th Mini Album < Connection > 2025/01/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "boy",
      "title": "Boy (소년)",
      "note": "4th Mini Album < Connection > 2025/01/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "gradation",
      "title": "Gradation (번져)",
      "note": "4th Mini Album < Connection > 2025/01/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "conversation",
      "title": "Conversation",
      "note": "4th Mini Album < Connection > 2025/01/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "mad",
      "title": "Mad",
      "note": "Digital Single < Mad > 2025/04/21",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "confidence",
      "title": "Confidence",
      "note": "Digital Single < Confidence > 2025/06/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "silky",
      "title": "Silky",
      "note": "2nd Album < Percent > 2025/07/15",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "caffeine",
      "title": "Caffeine",
      "note": "2nd Album < Percent > 2025/07/15",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "marshmallow",
      "title": "Marshmallow",
      "note": "2nd Album < Percent > 2025/07/15",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "animals",
      "title": "Animals",
      "note": "2nd Album < Percent > 2025/07/15",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "oreo-cake-ok",
      "title": "Oreo Cake (오래 OKㅋ)",
      "note": "2nd Album < Percent > 2025/07/15",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "far-away",
      "title": "Far Away",
      "note": "2nd Album < Percent > 2025/07/15",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "percent",
      "title": "Percent (%)",
      "note": "2nd Album < Percent > 2025/07/15",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "epilogue",
      "title": "Epilogue (에필로그)",
      "note": "2nd Album < Percent > 2025/07/15",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "happy-birthday",
      "title": "Happy Birthday",
      "note": "2nd Album < Percent > 2025/07/15",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "kimi-hana",
      "title": "KIMI=HANA",
      "note": "JP 2nd Mini Album < Saku > 2025/10/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "hana-no-yoni",
      "title": "Hana no Yoni (花のように)",
      "note": "JP 2nd Mini Album < Saku > 2025/10/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "lily",
      "title": "Lily",
      "note": "JP 2nd Mini Album < Saku > 2025/10/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "beautiful-snowdrop",
      "title": "Beautiful Snowdrop",
      "note": "JP 2nd Mini Album < Saku > 2025/10/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "cause-i-believe-in-your-love",
      "title": "'Cause I believe in your love",
      "note": "JP 2nd Mini Album < Saku > 2025/10/01",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "dot-dot-dot",
      "title": "Dot Dot Dot (...)",
      "note": "5th Mini Album < Tough Love > 2026/03/09",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "tough-love",
      "title": "Tough Love",
      "note": "5th Mini Album < Tough Love > 2026/03/09",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "flex-on-me",
      "title": "Flex on Me",
      "note": "5th Mini Album < Tough Love > 2026/03/09",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "lie",
      "title": "Lie",
      "note": "5th Mini Album < Tough Love > 2026/03/09",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "x-oh-why",
      "title": "X, Oh Why?",
      "note": "5th Mini Album < Tough Love > 2026/03/09",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "kakera",
      "title": "KAKERA -運命のピース-",
      "note": "JP Single Album < Kakera -運命のピース- > 2026/09/16",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "tock-talk",
      "title": "Tock-Talk",
      "note": "JP Single Album < Kakera -運命のピース- > 2026/09/16",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "spring-rain",
      "title": "Spring Rain",
      "note": "JP Single Album < Kakera -運命のピース- > 2026/09/16",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "song",
      "title": "明日への手紙",
      "note": "JP Single Album < Kakera -運命のピース- > 2026/09/16",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "song-2",
      "title": "エイリアンズ",
      "note": "JP Single Album < Kakera -運命のピース- > 2026/09/16",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "mind-games-with-yuju",
      "title": "Mind Games (with Yuju)",
      "note": "Digital Single < Mind Games > 2026/09/29",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "tic-tac-toe-with-zico",
      "title": "Tic Tac Toe (with Zico)",
      "note": "Digital Single < Tic Tac Toe > 2026/10/07",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "illusion-2",
      "title": "Illusion (착각)",
      "note": "1st Single Album < Illusion > 2026/10/20",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    }
  ],
  "jonghyun": [
    {
      "id": "d-j-boo",
      "title": "Déjà-Boo (데자-부)",
      "note": "1st Mini Album < Base > 2015/01/12",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "crazy-guilty-pleasure",
      "title": "Crazy (Guilty Pleasure)",
      "note": "1st Mini Album < Base > 2015/01/12",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "hallelujah",
      "title": "Hallelujah (할렐루야)",
      "note": "1st Mini Album < Base > 2015/01/12",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "love-belt-feat-younha",
      "title": "Love Belt (feat. Younha)",
      "note": "1st Mini Album < Base > 2015/01/12",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "neon",
      "title": "NEON",
      "note": "1st Mini Album < Base > 2015/01/12",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "mono-drama",
      "title": "Mono-Drama (일인극)",
      "note": "1st Mini Album < Base > 2015/01/12",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "beautiful-tonight",
      "title": "Beautiful Tonight (시간이 늦었어)",
      "note": "1st Mini Album < Base > 2015/01/12",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "fortune-cookie",
      "title": "Fortune Cookie (포춘쿠키)",
      "note": "1st Mini Album < Base > 2015/01/12",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "end-of-a-day",
      "title": "End of a Day (하루의 끝)",
      "note": "1st Compilation < The Collection: Story Op.1 > 2015/09/17",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "u-i",
      "title": "U & I",
      "note": "1st Compilation < The Collection: Story Op.1 > 2015/09/17",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "like-you",
      "title": "Like You",
      "note": "1st Compilation < The Collection: Story Op.1 > 2015/09/17",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "diphylleia-grayi",
      "title": "Diphylleia Grayi (산하엽)",
      "note": "1st Compilation < The Collection: Story Op.1 > 2015/09/17",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "happy-birthday",
      "title": "Happy Birthday",
      "note": "1st Compilation < The Collection: Story Op.1 > 2015/09/17",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "i-m-sorry",
      "title": "I'm Sorry (미안해)",
      "note": "1st Compilation < The Collection: Story Op.1 > 2015/09/17",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "02-34",
      "title": "02:34",
      "note": "1st Compilation < The Collection: Story Op.1 > 2015/09/17",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "fine",
      "title": "Fine (그래도 되지 않아?)",
      "note": "1st Compilation < The Collection: Story Op.1 > 2015/09/17",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "maybe-tomorrow",
      "title": "Maybe Tomorrow (내일쯤)",
      "note": "1st Compilation < The Collection: Story Op.1 > 2015/09/17",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "your-voice",
      "title": "Your Voice (한마디)",
      "note": "Digital Single < Your Voice > 2016/03/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "she-is",
      "title": "She Is (좋아)",
      "note": "1st Album < She Is > 2016/05/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "white-t-shirt",
      "title": "White T-Shirt",
      "note": "1st Album < She Is > 2016/05/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "orbit",
      "title": "Orbit (우주가 있어)",
      "note": "1st Album < She Is > 2016/05/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "moon",
      "title": "Moon",
      "note": "1st Album < She Is > 2016/05/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "aurora",
      "title": "Aurora",
      "note": "1st Album < She Is > 2016/05/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "dress-up",
      "title": "Dress Up",
      "note": "1st Album < She Is > 2016/05/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "cocktail",
      "title": "Cocktail",
      "note": "1st Album < She Is > 2016/05/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "red",
      "title": "Red",
      "note": "1st Album < She Is > 2016/05/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "suit-up",
      "title": "Suit Up",
      "note": "1st Album < She Is > 2016/05/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "inspiration",
      "title": "Inspiration",
      "note": "Digital Single < Inspiration > 2016/12/09",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "lonely-feat-taeyeon",
      "title": "Lonely (feat. Taeyeon)",
      "note": "2nd Compilation < The Collection: Story Op.2 > 2017/04/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "1000",
      "title": "1000",
      "note": "2nd Compilation < The Collection: Story Op.2 > 2017/04/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "just-chill",
      "title": "Just Chill (멍하니 있어)",
      "note": "2nd Compilation < The Collection: Story Op.2 > 2017/04/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "love-is-so-nice",
      "title": "Love is So Nice",
      "note": "2nd Compilation < The Collection: Story Op.2 > 2017/04/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "blinking-game",
      "title": "Blinking Game (눈싸움)",
      "note": "2nd Compilation < The Collection: Story Op.2 > 2017/04/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "elevator",
      "title": "Elevator (엘리베이터)",
      "note": "2nd Compilation < The Collection: Story Op.2 > 2017/04/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "let-me-out",
      "title": "Let Me Out (놓아줘)",
      "note": "2nd Compilation < The Collection: Story Op.2 > 2017/04/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "fireplace",
      "title": "Fireplace (벽난로)",
      "note": "2nd Compilation < The Collection: Story Op.2 > 2017/04/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "our-season",
      "title": "Our Season (따뜻한 겨울)",
      "note": "2nd Compilation < The Collection: Story Op.2 > 2017/04/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "where-are-you",
      "title": "Where Are You (바퀴)",
      "note": "2nd Compilation < The Collection: Story Op.2 > 2017/04/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "shinin",
      "title": "Shinin' (빛이 나)",
      "note": "2nd Album < Poet | Artist > 2018/01/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "only-one-you-need",
      "title": "Only One You Need (환상통)",
      "note": "2nd Album < Poet | Artist > 2018/01/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "hashtag",
      "title": "#Hashtag (와플)",
      "note": "2nd Album < Poet | Artist > 2018/01/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "grease",
      "title": "Grease (기름때)",
      "note": "2nd Album < Poet | Artist > 2018/01/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "take-the-dive",
      "title": "Take the Dive",
      "note": "2nd Album < Poet | Artist > 2018/01/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "sightseeing",
      "title": "Sightseeing (사람 구경 중)",
      "note": "2nd Album < Poet | Artist > 2018/01/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "rewind",
      "title": "Rewind",
      "note": "2nd Album < Poet | Artist > 2018/01/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "just-for-a-day",
      "title": "Just for a Day (하루만이라도)",
      "note": "2nd Album < Poet | Artist > 2018/01/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "i-m-so-curious",
      "title": "I'm So Curious (어떤 기분이 들까)",
      "note": "2nd Album < Poet | Artist > 2018/01/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "sentimental",
      "title": "Sentimental",
      "note": "2nd Album < Poet | Artist > 2018/01/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "before-our-spring",
      "title": "Before Our Spring (우린 봄이 오기 전에)",
      "note": "2nd Album < Poet | Artist > 2018/01/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    }
  ],
  "key": [
    {
      "id": "forever-yours-feat-soyou",
      "title": "Forever Yours (feat. Soyou)",
      "note": "Digital Single < Forever Yours > 2018/11/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "one-of-those-nights",
      "title": "One of Those Nights (센 척 안 해)",
      "note": "1st Album < Face > 2018/11/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "good-good",
      "title": "Good Good",
      "note": "1st Album < Face > 2018/11/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "honest",
      "title": "Honest",
      "note": "1st Album < Face > 2018/11/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "imagine",
      "title": "Imagine",
      "note": "1st Album < Face > 2018/11/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "chemicals",
      "title": "Chemicals",
      "note": "1st Album < Face > 2018/11/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "i-will-fight-feat-vinxen",
      "title": "I Will Fight (feat. Vinxen)",
      "note": "1st Album < Face > 2018/11/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "easy-to-love",
      "title": "Easy to Love",
      "note": "1st Album < Face > 2018/11/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "the-duty-of-love",
      "title": "The Duty of Love (미워)",
      "note": "1st Album < Face > 2018/11/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "this-life",
      "title": "This Life",
      "note": "1st Album < Face > 2018/11/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "hologram",
      "title": "Hologram",
      "note": "JP 1st Mini Album < Hologram > 2018/12/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "why-are-you-here-feat-coco",
      "title": "Why Are You Here (feat. CoCo)",
      "note": "JP 1st Mini Album < Hologram > 2018/12/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "power",
      "title": "Power",
      "note": "JP 1st Mini Album < Hologram > 2018/12/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "city-girl",
      "title": "City Girl",
      "note": "JP 1st Mini Album < Hologram > 2018/12/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "one-of-those-nights-jp-ver",
      "title": "One of Those Nights (JP Ver.)",
      "note": "JP 1st Mini Album < Hologram > 2018/12/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "cold-feat-hanhae",
      "title": "Cold (feat. Hanhae)",
      "note": "Digital Single < Cold > 2019/02/14",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "i-wanna-be-feat-soyeon",
      "title": "I Wanna Be (feat. Soyeon)",
      "note": "1st Repackage Album < I Wanna Be > 2019/03/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "show-me",
      "title": "Show Me",
      "note": "1st Repackage Album < I Wanna Be > 2019/03/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "hate-that-feat-taeyeon",
      "title": "Hate That... (feat. Taeyeon)",
      "note": "Digital Single < Hate That... > 2021/08/30",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "bad-love",
      "title": "Bad Love",
      "note": "1st Mini Album < Bad Love > 2021/09/27",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "yellow-tape",
      "title": "Yellow Tape",
      "note": "1st Mini Album < Bad Love > 2021/09/27",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "helium",
      "title": "Helium (헬륨)",
      "note": "1st Mini Album < Bad Love > 2021/09/27",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "saturday-night",
      "title": "Saturday Night",
      "note": "1st Mini Album < Bad Love > 2021/09/27",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "eighteen-end-of-my-world",
      "title": "Eighteen (End of My World)",
      "note": "1st Mini Album < Bad Love > 2021/09/27",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "gasoline",
      "title": "Gasoline (가솔린)",
      "note": "2nd Album < Gasoline > 2022/08/30",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "bound",
      "title": "Bound",
      "note": "2nd Album < Gasoline > 2022/08/30",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "villain-feat-jeno-of-nct",
      "title": "Villain (feat. Jeno of NCT)",
      "note": "2nd Album < Gasoline > 2022/08/30",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "burn",
      "title": "Burn",
      "note": "2nd Album < Gasoline > 2022/08/30",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "guilty-pleasure",
      "title": "Guilty Pleasure",
      "note": "2nd Album < Gasoline > 2022/08/30",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "g-o-a-t-greatest-of-all-time",
      "title": "G.O.A.T (Greatest of All Time)",
      "note": "2nd Album < Gasoline > 2022/08/30",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "i-can-t-sleep",
      "title": "I Can't Sleep",
      "note": "2nd Album < Gasoline > 2022/08/30",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "ain-t-gonna-dance",
      "title": "Ain't Gonna Dance",
      "note": "2nd Album < Gasoline > 2022/08/30",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "another-life",
      "title": "Another Life",
      "note": "2nd Album < Gasoline > 2022/08/30",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "delight",
      "title": "Delight",
      "note": "2nd Album < Gasoline > 2022/08/30",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "proud",
      "title": "Proud",
      "note": "2nd Album < Gasoline > 2022/08/30",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "killer",
      "title": "Killer",
      "note": "2nd Repackage Album < Killer > 2023/02/13",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "heartless",
      "title": "Heartless",
      "note": "2nd Repackage Album < Killer > 2023/02/13",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "easy",
      "title": "Easy",
      "note": "2nd Repackage Album < Killer > 2023/02/13",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "good-great",
      "title": "Good & Great",
      "note": "2nd Mini Album < Good & Great > 2023/09/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "can-t-say-goodbye",
      "title": "Can't Say Goodbye",
      "note": "2nd Mini Album < Good & Great > 2023/09/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "intoxicating",
      "title": "Intoxicating",
      "note": "2nd Mini Album < Good & Great > 2023/09/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "live-without-you",
      "title": "Live Without You",
      "note": "2nd Mini Album < Good & Great > 2023/09/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "coolas",
      "title": "CoolAs",
      "note": "2nd Mini Album < Good & Great > 2023/09/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "mirror-mirror",
      "title": "Mirror, Mirror",
      "note": "2nd Mini Album < Good & Great > 2023/09/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "tongue-tied",
      "title": "Tongue Tied",
      "note": "JP 1st Single < Tongue Tied > 2024/06/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "fresh",
      "title": "Fresh",
      "note": "JP 1st Single < Tongue Tied > 2024/06/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "pleasure-shop",
      "title": "Pleasure Shop",
      "note": "3rd Mini Album < Pleasure Shop > 2024/09/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "overthink",
      "title": "Overthink",
      "note": "3rd Mini Album < Pleasure Shop > 2024/09/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "golden",
      "title": "Golden",
      "note": "3rd Mini Album < Pleasure Shop > 2024/09/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "i-know",
      "title": "I Know",
      "note": "3rd Mini Album < Pleasure Shop > 2024/09/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "going-up",
      "title": "Going Up",
      "note": "3rd Mini Album < Pleasure Shop > 2024/09/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "novacaine",
      "title": "Novacaine",
      "note": "3rd Mini Album < Pleasure Shop > 2024/09/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "hunter",
      "title": "HUNTER",
      "note": "3rd Album < Hunter > 2025/08/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "trap",
      "title": "Trap",
      "note": "3rd Album < Hunter > 2025/08/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "strange",
      "title": "Strange",
      "note": "3rd Album < Hunter > 2025/08/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "want-another",
      "title": "Want Another",
      "note": "3rd Album < Hunter > 2025/08/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "no-way",
      "title": "No Way!",
      "note": "3rd Album < Hunter > 2025/08/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "infatuation-feat-eunho",
      "title": "Infatuation (feat. EUNHO)",
      "note": "3rd Album < Hunter > 2025/08/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "glam",
      "title": "GLAM",
      "note": "3rd Album < Hunter > 2025/08/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "picture-frame",
      "title": "Picture Frame",
      "note": "3rd Album < Hunter > 2025/08/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "perfect-error-feat-seulgi",
      "title": "Perfect Error (feat. SEULGI)",
      "note": "3rd Album < Hunter > 2025/08/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "lavender-love",
      "title": "Lavender Love",
      "note": "3rd Album < Hunter > 2025/08/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    }
  ],
  "minho": [
    {
      "id": "i-m-home",
      "title": "I'm Home (그래)",
      "note": "Digital Single < I'm Home > 2019/03/28",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "heartbreak",
      "title": "Heartbreak",
      "note": "Digital Single < Heartbreak > 2021/12/21",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "falling-free",
      "title": "Falling Free",
      "note": "JP Digital Single < Falling Free > 2022/08/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "romeo-and-juliet",
      "title": "Romeo and Juliet",
      "note": "JP Digital Single < Romeo and Juliet > 2022/08/24",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "chase",
      "title": "놓아줘 (Chase)",
      "note": "1st Mini Album < CHASE > 2022/12/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "runaway-feat-gemini",
      "title": "Runaway (feat. GEMINI)",
      "note": "1st Mini Album < CHASE > 2022/12/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "prove-it",
      "title": "Prove It",
      "note": "1st Mini Album < CHASE > 2022/12/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "waterfall-feat-lim-kim",
      "title": "Waterfall (feat. Lim Kim)",
      "note": "1st Mini Album < CHASE > 2022/12/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "choice",
      "title": "Choice",
      "note": "1st Mini Album < CHASE > 2022/12/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "stay-for-a-night",
      "title": "Stay for a night",
      "note": "Digital Single < Stay for a night > 2024/01/06",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "call-back",
      "title": "CALL BACK",
      "note": "1st Album < CALL BACK > 2024/11/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "slow-down",
      "title": "Slow Down",
      "note": "1st Album < CALL BACK > 2024/11/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "fireworks-feat-of-riize",
      "title": "FIREWORKS (Feat. 소희 of RIIZE)",
      "note": "1st Album < CALL BACK > 2024/11/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "came-and-left-me",
      "title": "Came And Left Me",
      "note": "1st Album < CALL BACK > 2024/11/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "something-about-u",
      "title": "Something About U",
      "note": "1st Album < CALL BACK > 2024/11/04",
      "stanzas": [
        [
          "[1 2 3 4 최민호 최민호 최민호 최민호 최민호]||[1 2 3 4 崔珉豪 崔珉豪 崔珉豪 崔珉豪 崔珉豪]"
        ],
        [
          "빠르게 스쳐도 기억은 널 잡아 둬 [잡아 둬]||吧魯ge 私chyo豆 起歐科 諾 價吧 dwo [價吧 dwo]",
          "다르게 보여서 알아 흐린 모습도||搭魯ge 波優搜 阿拉 ㄏ林 莫私豆",
          "왜 뭔가 숨기고서 나를 흔들어||we 摸嘎 蘇m起溝搜 那魯 ㄏn得羅",
          "Yeah I know you the one||Yeah I know you the one",
          "헤매어왔던 길의 끝||嘿梅歐哇兜 起李 科"
        ],
        [
          "{‘Follow me’} 나를 부른 {그 소리}||{‘Follow me’} 那魯 不魯 {科 搜李}",
          "나지막이 {울리지} Yeah||那機馬起 {屋李機} Yeah",
          "Ain't no way you||Ain't no way you",
          "{Wanna be} 깊어지는 {호기심}||{Wanna be} 起波機嫩 {吼起西}",
          "확실해져 조금씩 Yeah||hwa西嘿jyo 揪科西 Yeah",
          "Tell you what I really want||Tell you what I really want"
        ],
        [
          "더욱 커지는 {Mystery} 멈출 수도 {없이} Fallin'||兜屋 科機嫩 {Mystery} 莫秋 蘇豆 {歐西} Fallin'",
          "다시 움직여 멀리 도망치는 {대신}||搭西 屋機gyo 莫李 豆馬ng七嫩 {de新}",
          "Know you gonna save me||Know you gonna save me",
          "이유도 모른 채 알 수 없는 끌림 속으로||依yu豆 莫魯 che 阿 蘇 歐m嫩 克李 搜科羅"
        ],
        [
          "Ooh there's something about U {알고 싶어}||Ooh there's something about U {阿溝 西波}",
          "Mmh there's something about U {다가갈수록}||Mmh there's something about U {搭嘎嘎蘇羅}",
          "Ooh there's something about U {알고 싶어}||Ooh there's something about U {阿溝 西波}",
          "Ooh there's something about U Uh yeah||Ooh there's something about U Uh yeah"
        ],
        [
          "좁은 틈 사이 Action [Uh]||揪不 特 撒依 Action [Uh]",
          "Now I know you're the best thing [Uh]||Now I know you're the best thing [Uh]",
          "위험한 나의 Betting 오로지 네게로 모두 걸어||威吼韓 那依 Betting 歐羅機 內ge羅 莫都 苟羅"
        ],
        [
          "{Ready, set, go} 시작됐지 작은 변화 정신없이||{Ready, set, go} 西價推機 價科 byohwa 揪ng西諾西",
          "묘한 기분 낯선 재미 지금부터 다를 테니||myo韓 起不 那搜 je米 機古m不托 搭魯 te尼"
        ],
        [
          "선명해지는 {Mystery} 닿을 듯한 거리 {Take it}||搜面ng嘿機嫩 {Mystery} 搭ㄜ 得韓 苟李 {Take it}",
          "다시 움직여 멀리 사라지는 {대신}||搭西 屋機gyo 莫李 撒拉機嫩 {de新}",
          "Know you gonna save me||Know you gonna save me",
          "모든 걸 버린 채 알 수 없는 끌림 속으로||莫得 苟 波林 che 阿 蘇 歐m嫩 克李 搜科羅"
        ],
        [
          "Ooh there's something about U {알고 싶어}||Ooh there's something about U {阿溝 西波}",
          "Mmh there's something about U {다가갈수록}||Mmh there's something about U {搭嘎嘎蘇羅}",
          "Ooh there's something about U {알고 싶어}||Ooh there's something about U {阿溝 西波}",
          "Ooh there's something about U Uh yeah||Ooh there's something about U Uh yeah"
        ],
        [
          "[알고 싶어 최민호 다가갈게 최민호 영원하자 최민호]||[阿溝 西波 崔珉豪 搭嘎嘎ge 崔珉豪 勇翁哈價 崔珉豪]",
          "There's something about U||There's something about U"
        ],
        [
          "비밀을 간직한 채 다가온 운명 앞에||比米魯 乾機卡 che 搭嘎歐 屋面ng 阿佩",
          "한 순간의 망설임||韓 蘇乾依 馬ng搜李",
          "{1, 2, 3 Oh}||{1, 2, 3 Oh}"
        ],
        [
          "두려워 꺼낸 의심과 하나둘씩 채울 밤||都ryowo 苟內 依西瓜 哈那都西 che屋 吧",
          "끝까지 널 쫓아가 ‘Cause||科嘎機 諾 揪洽嘎 ‘Cause"
        ],
        [
          "Ooh there's something about U {알고 싶어}||Ooh there's something about U {阿溝 西波}",
          "Mmh there's something about U {다가갈수록}||Mmh there's something about U {搭嘎嘎蘇羅}",
          "Ooh there's something about U {알고 싶어}||Ooh there's something about U {阿溝 西波}",
          "Ooh there's something about U Uh yeah||Ooh there's something about U Uh yeah"
        ],
        [
          "[알고 싶어 최민호 다가갈게 최민호 영원하자 최민호]||[阿溝 西波 崔珉豪 搭嘎嘎ge 崔珉豪 勇翁哈價 崔珉豪]",
          "There's something about U all||There's something about U all"
        ],
        [
          "[알고 싶어 최민호 다가갈게 최민호 영원하자 최민호]||[阿溝 西波 崔珉豪 搭嘎嘎ge 崔珉豪 勇翁哈價 崔珉豪]",
          "There's something about U uh||There's something about U uh"
        ]
      ]
    },
    {
      "id": "round-kick",
      "title": "Round Kick",
      "note": "1st Album < CALL BACK > 2024/11/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "affection",
      "title": "Affection",
      "note": "1st Album < CALL BACK > 2024/11/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "i-don-t-miss-you",
      "title": "I Don't Miss You",
      "note": "1st Album < CALL BACK > 2024/11/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "because-of-you-feat-of-aespa",
      "title": "Because Of You (Feat. 닝닝 of aespa)",
      "note": "1st Album < CALL BACK > 2024/11/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "would-you-mind",
      "title": "Would You Mind",
      "note": "1st Album < CALL BACK > 2024/11/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "tempo",
      "title": "TEMPO",
      "note": "1st Single Album < TEMPO > 2025/12/15",
      "stanzas": [
        [
          "If you wanna go fast, go slow||If you wanna go fast, go slow",
          "You set the tempo [tempo*5 최민호]||You set the tempo [tempo*5 崔珉豪]"
        ],
        [
          "낯선 이끌림 속에 반해 [반해]||那搜 依克李 搜ge 班嘿 [班嘿]",
          "마주친 시선이 날 자극해||馬揪七 西搜尼 哪 價科ke",
          "널 스쳐 지나갈 수 없게 [없게]||諾 私chyo 機那嘎 蘇 歐ge [歐ge]",
          "이대로 우리 말곤 지운 채||依de羅 屋李 馬溝 機屋 che"
        ],
        [
          "I just wanna follow where you go [go]||I just wanna follow where you go [go]",
          "숨김없이 반응하는 Heartbeat||蘇m起莫西 吧嫩ng哈嫩 Heartbeat",
          "너라면 그게 뭐든 Want it [Want it]||諾拉面 科ge 摸得 Want it [Want it]",
          "Push, push it all on me||Push, push it all on me"
        ],
        [
          "Take the lead||Take the lead",
          "예고 없이 나를 당긴 이 느낌||耶溝 歐西 那魯 搭nggi 依 嫩ggi",
          "I know, 빠져가 네게로 [최민호]||I know, 吧jyo嘎 內ge羅 [崔珉豪]"
        ],
        [
          "If you wanna go fast, go slow||If you wanna go fast, go slow",
          "You set the tempo [tempo*3]||You set the tempo [tempo*3]",
          "If you wanna go high, go low||If you wanna go high, go low",
          "You set the tempo [tempo*3]||You set the tempo [tempo*3]"
        ],
        [
          "Baby we can go out, go home||Baby we can go out, go home",
          "네가 원하는 대로||內嘎 翁哈嫩 de羅",
          "따라갈 수 있어||打拉嘎 蘇 依搜",
          "You set the tempo||You set the tempo",
          "You set the tempo [tempo*5 최민호]||You set the tempo [tempo*5 崔珉豪]"
        ],
        [
          "지루한 얘기들 따윈||機魯韓 ye起得 打威",
          "I'll skip 생략할래 {쉿}||I'll skip sengrya卡咧 {sui}",
          "You know what to say||You know what to say",
          "고민할 필요도 없이||溝珉哈 皮ryo豆 歐西",
          "너만의 속도로 더 {다가갈게}||諾曼依 搜豆羅 兜 {搭嘎嘎ge}"
        ],
        [
          "닿을 듯 스쳐 간 순간마다||搭ㄜ 得 私chyo 乾 蘇乾馬搭",
          "I roll it back 아득한 찰나 같아||I roll it back 阿得卡 洽那 嘎他",
          "이대로 놓지 못해||依de羅 諾機 莫嘿",
          "You gotta stay with me, stay with me||You gotta stay with me, stay with me"
        ],
        [
          "Take the lead||Take the lead",
          "예고 없이 나를 당긴 이 느낌||耶溝 歐西 那魯 搭nggi 依 嫩ggi",
          "I know, 빠져가 네게로 [최민호]||I know, 吧jyo嘎 內ge羅 [崔珉豪]"
        ],
        [
          "If you wanna go fast, go slow||If you wanna go fast, go slow",
          "You set the tempo [tempo*3]||You set the tempo [tempo*3]",
          "If you wanna go high, go low||If you wanna go high, go low",
          "You set the tempo [tempo*3]||You set the tempo [tempo*3]"
        ],
        [
          "Baby we can go out, go home||Baby we can go out, go home",
          "네가 원하는 대로||內嘎 翁哈嫩 de羅",
          "따라갈 수 있어||打拉嘎 蘇 依搜",
          "You set the tempo||You set the tempo",
          "You set the tempo [tempo*5 최민호]||You set the tempo [tempo*5 崔珉豪]"
        ],
        [
          "꿈꿔온 것들 모두||古m郭歐 苟得 莫都",
          "말해줘 내게 전부||馬嘿揪 內ge 堅不",
          "놓치기 싫은 지금||諾七起 西嗯 機古m",
          "It's up to you||It's up to you"
        ],
        [
          "이대로 너를 따라||依de羅 諾魯 打拉",
          "느리게 가도 좋아||嫩李ge 嘎豆 揪阿",
          "너에게 맡긴 이 밤||諾欸ge 馬gi 依 吧",
          "Let's do this right, right, right||Let's do this right, right, right"
        ],
        [
          "If you wanna go fast, go slow||If you wanna go fast, go slow",
          "You set the tempo [tempo*3]||You set the tempo [tempo*3]",
          "If you wanna go high, go low||If you wanna go high, go low",
          "You set the tempo [tempo*3]||You set the tempo [tempo*3]"
        ],
        [
          "Baby we can go out, go home||Baby we can go out, go home",
          "네가 원하는 대로||內嘎 翁哈嫩 de羅",
          "따라갈 수 있어||打拉嘎 蘇 依搜",
          "You set the tempo||You set the tempo",
          "You set the tempo||You set the tempo"
        ],
        [
          "{Set, set it, set, set, set, set it yeah,}||{Set, set it, set, set, set, set it yeah,}",
          "{Set, set it, set, set the tempo}||{Set, set it, set, set the tempo}",
          "{Set, set it, set, set, set, set it yeah,}||{Set, set it, set, set, set, set it yeah,}",
          "{Set, set it, set, set the tempo}||{Set, set it, set, set the tempo}"
        ]
      ]
    },
    {
      "id": "you-re-right",
      "title": "You're Right",
      "type": "lyrics",
      "note": "1st Single Album < TEMPO > 2025/12/15",
      "stanzas": [
        [
          "긴 하루 끝||kin 哈嚕 ㄍ",
          "조금씩 어슴푸레 지는 노을||酒跟西 喔森噗勒 幾嫩 no 五",
          "바쁜 그림자들 사이로||趴奔 ㄍ另加ㄉ 撒依樓",
          "기울어진 맘은 길을 잃은 듯이||ki 無歐金 媽門 gi ㄖ 依冷 ㄉ西",
          "정처 없이 어딘가를 헤매||囧秋 喔西 喔丁嘎ㄉ 嘿美"
        ],
        [
          "Nothing's okay, 여전히 혼자만 느린 듯해||Nothing's okay, 唷囧尼 洪家蠻 ㄋ林 ㄉㄊㄟˋ",
          "다 비슷하게, 속도를 맞춰서 떠난 뒤엔||他 批斯他給 搜豆ㄉ 媽邱搜 兜難 ㄊㄨㄝ an",
          "어설프게 달려보려 해봐도 (해봐도)||喔搜ㄆ給 台留波留 黑ㄅㄨㄚ豆 (黑ㄅㄨㄚ豆)",
          "숨이 차올라서 닿을 수가 없겠지||蘇咪 洽嗚拉搜 他兒 蘇嘎 歐給幾"
        ],
        [
          "그럴 때마다 네 마음 깊이||ㄎ龍 day 馬搭 你 馬恩 ki 批",
          "귀 기울여봐 다정하게 들린 목소리||ㄎㄨㄝ ki 無留ㄅㄨㄚ 搭囧哈給 ㄊ林 謀搜哩",
          "널 모든 순간 따스하게 감싸줄 테니||no 摸等 孫乾 搭斯哈給 康撒啾 ㄊㄟˋ尼",
          "언제나 you right, you right, you right (Ooh)||翁街拿 you right, you right, you right(Ooh)"
        ],
        [
          "제멋대로 (Oh)||切謀 day 樓 (Oh)",
          "헝클어버린 감정들의 미로 (Oh, yeah)||轟ㄎ樓剖林 剛因ㄉ勒 咪樓 (Oh, yeah)",
          "쉽게 찾을 수가 없던 문||噓給 洽茲 蘇嘎 歐東 moon",
          "이제 너는 답을 찾을 거야||一街 no 嫩 他ㄅ 洽茲 勾亞",
          "내 마음을 따라와||內 馬恩ㄇ 打拉瓦"
        ],
        [
          "첫 한 걸음이 늘 두려웠지 또 어딘지 모르는 이 길 끝에||秋 韓 勾ㄉ咪 ㄋ 突留窩幾 兜 歐丁幾 某ㄉ嫩 依 gi ㄍㄊㄟˋ",
          "저 공허한 울림 메아리에 더 아득히 멀게만 보였었지||秋 宮齁韓 五林 美阿里ㄟ 偷 阿ㄉ ki 謀給滿 頗優搜幾",
          "돌아보면 아무것도 아닌데 (아닌데)||圖啦頗謬 阿母勾督 阿寧 day (阿寧 day)",
          "더는 겁먹지 마 내가 곁에 있으니||偷嫩 勾謀幾 馬 內嘎 ㄍ一ㄡ ㄊㄟˋ依斯尼"
        ],
        [
          "그럴 때마다 네 마음 깊이||ㄎ龍 day 馬搭 你 馬恩 ki 批",
          "귀 기울여봐 다정하게 들린 목소리||ㄎㄨㄝ ki 無留ㄅㄨㄚ 搭囧哈給 ㄊ林 謀搜哩",
          "널 모든 순간 따스하게 감싸줄 테니||no 摸等 孫乾 搭斯哈給 康撒啾 ㄊㄟˋ尼",
          "언제나 you right, you right, you right (Ooh)||翁街拿 you right, you right, you right(Ooh)"
        ],
        [
          "괜히 까만 밤이 두려울 때면||虧尼 嘎蠻 胖咪 土流五 day 謬",
          "난 너의 눈높이에 맞춰 나란히 누워||南 no 耶 ㄋㄨㄥ no 批ㄟ 媽邱 拿藍尼 努窩",
          "네 지친 맘을 다독이며 잠이 들 거야||你 幾親 馬ㄇ 他偷ㄍ一謬 洽咪 ㄉ 勾呀",
          "언제나 you right, you right, you right (Ooh)||翁街拿 you right, you right, you right(Ooh)"
        ],
        [
          "한낮처럼 환히 피어나는 사랑도||韓拿秋龍 環你 批喔拿嫩 撒哪兜",
          "한밤처럼 짙게 번져가는 후회도||韓幫秋龍 幾給 繃酒咖嫩 呼灰兜",
          "네 마음이 어떤 모양으로 변해도||你 馬恩咪 歐動 哞羊ㄨ嚕 ㄅㄧㄢ黑兜",
          "You right, you right, oh, baby, you right, yeah||You right, you right, oh, baby, you right, yeah"
        ],
        [
          "그럴 때마다 네 곁에 이미||ㄎ龍 day 馬搭 你 ㄍ一ㄡㄊㄟˋ依咪",
          "내 마음들이 텅 빈 너를 채워줄 테니||內 馬恩ㄉ李 銅 兵 no ㄉ 切窩主 ㄊㄟˋ尼",
          "넌 아무 걱정 말고 편히 나에게 기대||農 阿母 口囧 埋估 ㄆㄧㄢ你 拿誒給 ki day",
          "언제나 you right, you right, you right (Ooh)||翁街拿 you right, you right, you right(Ooh)"
        ],
        [
          "괜히 까만 밤이 두려울 때면||肯尼 嘎蠻 胖咪 土流五 ㄉㄟˋ謬",
          "난 너의 눈높이에 맞춰 나란히 누워||南 no 耶 ㄋㄨㄥ no 批ㄟ 媽邱 拿藍一 努窩",
          "네 지친 맘을 나눠 갖고 잠이 들 거야||你 幾親 馬母 拿哪 嘎勾 洽咪 ㄉ 勾呀",
          "언제나 you right, you right, you right (Ooh)||翁街拿 you right, you right, you right(Ooh)"
        ],
        [
          "Ooh||Ooh",
          "Ooh||Ooh",
          "Ooh||Ooh",
          "Baby, you right, you right, you right||Baby, you right, you right, you right"
        ]
      ]
    },
    {
      "id": "sunkissed",
      "title": "Sunkissed",
      "note": "JP Digital Single < Sunkissed > 2026/02/25",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "flawless",
      "title": "Flawless",
      "note": "JP Digital Single < Flawless > 2026/02/25",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "make-it-hot",
      "title": "Make it Hot",
      "note": "2nd Mini Album < Make it hot > 2026/09/07",
      "stanzas": [
        [
          "And we gon' make it hot, hot [hot]||And we gon' make it hot, hot [hot]",
          "(I feel you dripping down on me)||(I feel you dripping down on me)",
          "(I feel you dripping down on me)||(I feel you dripping down on me)",
          "And we gon' make it hot, hot [hot]||And we gon' make it hot, hot [hot]",
          "(쏟아져 내려 가득히)||(搜搭jyo 內ryo 嘎得ki)"
        ],
        [
          "서서히 스친 열기 속에 녹아들어 조금씩||搜搜hee 私七 優起 搜ge 諾嘎得羅 揪科西",
          "어둠 속 찰나 놓치지 않게 Close to me||歐都 搜 洽那 諾七機 阿ge Close to me",
          "닿은 눈빛 사이 불어오는 Sunny breeze (Hmm)||搭嗯 嫩比 撒依 不羅歐嫩 Sunny breeze (Hmm)",
          "[Make it hot 최민호]||[Make it hot 崔珉豪]"
        ],
        [
          "숨결이 가까워질 때마다 [후]||蘇mgyo李 嘎嘎wo機 ㄉㄟ馬搭 [呼]",
          "차가웠던 체온이 높아져가 [핫]||洽嘎wo兜 che歐尼 諾怕jyo嘎 [哈]",
          "너와 날 둘러싼 공기는 달아올라||諾哇 哪 都羅撒 溝ng起嫩 搭拉歐拉",
          "I want you all the time, {all the time}||I want you all the time, {all the time}"
        ],
        [
          "And we gon' make it {Hot, hot, hot, hot}||And we gon' make it {Hot, hot, hot, hot}",
          "Feel the temp go up 타는 열기처럼||Feel the temp go up 他嫩 優起秋羅",
          "{Hot, hot, hot, hot}||{Hot, hot, hot, hot}",
          "Feel the sweat drip down 닿은 시선 너머||Feel the sweat drip down 搭嗯 西搜 諾莫"
        ],
        [
          "커져가는 심장소린 {가득해져}||科jyo嘎嫩 西m價ng搜林 {嘎得kejyo}",
          "And we gon' make it {Hot, hot, hot, hot}||And we gon' make it {Hot, hot, hot, hot}",
          "Feel the temp go up 타는 열기처럼||Feel the temp go up 他嫩 優起秋羅"
        ],
        [
          "말없이 그저 이 순간의 너와 나를 느끼지||馬羅西 科揪 依 蘇乾依 諾哇 那魯 嫩ggi機",
          "헤어날 수 없게 사로잡혀||嘿歐哪 蘇 歐ge 撒羅價pyo",
          "{가까워져} No other||{嘎嘎wojyo} No other",
          "You touch me, touch me like no other||You touch me, touch me like no other",
          "숨을 쉴 수도 없게 'Cause you, you got me||蘇m sui 蘇豆 歐ge 'Cause you, you got me"
        ],
        [
          "시선이 날 스쳐갈 때마다 {(스쳐갈 때마다)}||西搜尼 哪 私chyo嘎 ㄉㄟ馬搭 {(私chyo嘎 ㄉㄟ馬搭)}",
          "흐르던 시간이 느려져 가 {(전부 느려져 가)}||ㄏ魯兜 西乾依 嫩ryojyo 嘎 {(堅不 嫩ryojyo 嘎)}",
          "가까이 닿을 듯 열기는 피어올라||嘎嘎依 搭ㄜ 得 優起嫩 皮歐歐拉",
          "I want you all the time (The time)||I want you all the time (The time)",
          "{All the time} (The time)||{All the time} (The time)",
          "([반복])||([重複])"
        ],
        [
          "(And we gon' make it hot, hot)||(And we gon' make it hot, hot)",
          "{I feel you dripping down on me}||{I feel you dripping down on me}",
          "(Ooh yeah)||(Ooh yeah)",
          "{I feel you dripping down on me}||{I feel you dripping down on me}"
        ],
        [
          "(And we gon' make it hot)||(And we gon' make it hot)",
          "{쏟아져 내려 가득히}||{搜搭jyo 內ryo 嘎得ki}",
          "(내려 가득히)||(內ryo 嘎得ki)",
          "Sweat drip down||Sweat drip down",
          "닿은 시선 너머||搭嗯 西搜 諾莫"
        ],
        [
          "(Hot, hot)||(Hot, hot)",
          "{I feel you dripping down on me}||{I feel you dripping down on me}",
          "{I feel you dripping down on me}||{I feel you dripping down on me}"
        ],
        [
          "And we gon' make it||And we gon' make it",
          "Hot, hot, hot, hot||Hot, hot, hot, hot",
          "Feel the temp go up||Feel the temp go up",
          "타는 열기처럼||他嫩 優起秋羅"
        ],
        [
          "And we gon' make it hot,||And we gon' make it hot,",
          "[Make it hot 최민호] hot||[Make it hot 崔珉豪] hot",
          "(I feel you dripping down on me)||(I feel you dripping down on me)",
          "(I feel you dripping down on me)||(I feel you dripping down on me)",
          "And we gon' make it hot,||And we gon' make it hot,",
          "[Make it hot 최민호] hot||[Make it hot 崔珉豪] hot",
          "(쏟아져 내려 가득히)||(搜搭jyo 內ryo 嘎得ki)",
          "Sweat drip down||Sweat drip down",
          "닿은 시선 너머||搭嗯 西搜 諾莫"
        ],
        [
          "커져가는 심장소린||科jyo嘎嫩 西m價ng搜林",
          "{가득해져}||{嘎得kejyo}"
        ],
        [
          "And we gon' make it||And we gon' make it",
          "{Hot, hot, hot, hot}||{Hot, hot, hot, hot}",
          "Feel the temp go up||Feel the temp go up",
          "타는 열기처럼||他嫩 優起秋羅"
        ]
      ]
    },
    {
      "id": "liquid-feat-belle-of-kiss-of-life",
      "title": "Liquid (Feat. Belle of KISS OF LIFE)",
      "note": "2nd Mini Album < Make it hot > 2026/09/07",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "love-me-now",
      "title": "Love Me Now",
      "note": "2nd Mini Album < Make it hot > 2026/09/07",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "time-1-1",
      "title": "Time 1.1",
      "note": "2nd Mini Album < Make it hot > 2026/09/07",
      "stanzas": [
        [
          "[1 2 3 4 5 6 7 빛나는 최민호]||[1 2 3 4 5 6 7 比那嫩 崔珉豪]"
        ],
        [
          "허공으로 쏟아버린 꿈 [꿈]||吼溝ngㄜ羅 搜搭波林 古m [古m]",
          "붙잡을 새도 없이 Run [뛰어]||不價不 se豆 歐西 Run [ddui歐]",
          "마주하긴 아직 이른 끝||馬揪哈gi 阿機 依魯 科",
          "(I already know)||(I already know)"
        ],
        [
          "I know I'm not perfect,||I know I'm not perfect,",
          "not perfect [최]||not perfect [崔]",
          "흐트러지는 경계 On me [민]||ㄏ特羅機嫩 gyonggye On me [珉]",
          "무의식 속 Something,||姆依西 搜 Something,",
          "something [호]||something [吼]",
          "날 유인해 어딘가||哪 yu因嘿 歐di嘎"
        ],
        [
          "어긋난 시차 멀리 [이 순간은 최민호]||歐科難 西洽 莫李 [依 蘇乾嗯 崔珉豪]",
          "어디서든 On time [어디서든 최민호]||歐di搜得 On time [歐di搜得 崔珉豪]",
          "나로 존재해 {이미}||那羅 揪je嘿 {依米}",
          "지금 이 순간 {Breathing}||機古m 依 蘇乾 {Breathing}",
          "완벽할 필요 없이||哇byo卡 皮ryo 歐西",
          "조각난 채로||揪嘎ng難 che羅"
        ],
        [
          "알 수 없는 내일||阿 蘇 歐m嫩 內依",
          "저 너머로 가||揪 諾莫羅 嘎",
          "끝이 없는 엔딩||克踢 歐m嫩 欸ding",
          "나는 존재해 {이미}||那嫩 揪je嘿 {依米}",
          "여기 이 순간 {Breathing}||優起 依 蘇乾 {Breathing}",
          "증명할 필요 없이||基ng面ng哈 皮ryo 歐西",
          "언제든지 On time||歐je得機 On time",
          "[Time time time time time time]||[Time time time time time time]"
        ],
        [
          "느려진 감각에 길을 잃은 채||嫩ryo珍 嘎嘎ge 起魯 依嗯 che",
          "무거워진 공기들||姆苟wo珍 溝ng起得",
          "차갑게 배인 Shade||洽嘎ge be因 Shade",
          "이미 {Face-to-face}||依米 {Face-to-face}",
          "나를 삼켜가 또||那魯 撒kyo嘎 豆",
          "뒤엉킨 기억을 따라||dui歐ngki 起歐科 打拉",
          "날 어디로 이끌지 몰라||哪 歐di羅 依克機 莫拉",
          "I do (I already know)||I do (I already know)"
        ],
        [
          "I know I'm not perfect,||I know I'm not perfect,",
          "not perfect [최]||not perfect [崔]",
          "희미해지는 경계 On me [민]||hee米嘿機嫩 gyonggye On me [珉]",
          "무음 속의 Something,||姆嗯 搜科 Something,",
          "something [호]||something [吼]",
          "날 유인해 어딘가||哪 yu因嘿 歐di嘎"
        ],
        [
          "어긋난 시차 멀리 [이 순간은 최민호]||歐科難 西洽 莫李 [依 蘇乾嗯 崔珉豪]",
          "어디서든 On time [어디서든 최민호]||歐di搜得 On time [歐di搜得 崔珉豪]",
          "나로 존재해 {이미}||那羅 揪je嘿 {依米}",
          "지금 이 순간 {Breathing}||機古m 依 蘇乾 {Breathing}",
          "완벽할 필요 없이||哇byo卡 皮ryo 歐西",
          "조각난 채로||揪嘎ng難 che羅"
        ],
        [
          "알 수 없는 내일||阿 蘇 歐m嫩 內依",
          "저 너머로 가||揪 諾莫羅 嘎",
          "끝이 없는 엔딩||克踢 歐m嫩 欸ding",
          "나는 존재해 {이미}||那嫩 揪je嘿 {依米}",
          "여기 이 순간 {Breathing}||優起 依 蘇乾 {Breathing}",
          "증명할 필요 없이||基ng面ng哈 皮ryo 歐西",
          "언제든지 On time||歐je得機 On time",
          "[Time time time time time time]||[Time time time time time time]"
        ],
        [
          "어디로든 On time||歐di羅得 On time",
          "[Time time time time time time]||[Time time time time time time]"
        ]
      ]
    },
    {
      "id": "out-of-my-hands",
      "title": "Out Of My Hands",
      "note": "2nd Mini Album < Make it hot > 2026/09/07",
      "stanzas": [
        [
          "[1 2 빛/나/는 최/민/호]||[1 2 比/那/嫩 崔/珉/吼]",
          "Outta, outta, outta||Outta, outta, outta",
          "Outta, out of my hands [hands]||Outta, out of my hands [hands]",
          "Outta, outta, outta||Outta, outta, outta",
          "Outta, out of my hands [hands]||Outta, out of my hands [hands]"
        ],
        [
          "I don't care 후회 따윈 해서 뭐해 [뭐해]||I don't care 呼hwe 打威 嘿搜 摸嘿 [摸嘿]",
          "거침없이 한 번의 기회로 끝내 [끝내]||苟七莫西 韓 波尼 起hwe羅 克內 [克內]"
        ],
        [
          "전부 쏟아벼린 이 느낌이 온몸 가득 숨을 쉬지||堅不 搜搭byo林 依 嫩ggi米 歐莫m 嘎得 蘇m sui機",
          "엉켜있던 감정들은 다 느슨하게 풀어 헤쳐 놔||歐ngkyo依兜 嘎揪ng得魯 搭 嫩私哈ge 普羅 嘿chyo 那"
        ],
        [
          "헤맬 세상, 망설일까||嘿梅 se撒ng, 馬ng搜李嘎",
          "Oh, my whole life (Whole life)||Oh, my whole life (Whole life)",
          "전부 Beautiful, 남겨진 모든 꿈 (아름다워 다)||堅不 Beautiful, 難gyo珍 莫得 古m (阿魯搭wo 搭)",
          "꽉 쥐고 있던 두 주먹 위로||瓜 jui溝 依兜 都 揪莫 威羅",
          "긴장이 풀린 순간 (Don't doubt it)||gi價ng依 普林 蘇乾 (Don't doubt it)",
          "꽤나 자유롭지||ggwe那 價yu羅機"
        ],
        [
          "갈라지는 빛 It's {out of my hands}||嘎拉機嫩 比 It's {out of my hands}",
          "선택지 위 Right {out of my hands}||搜泰機 威 Right {out of my hands}",
          "흘러가듯이 It's {out of my hands}||ㄏ羅嘎得西 It's {out of my hands}",
          "자연스럽게 It's {out of my hands}||價延私羅ge It's {out of my hands}"
        ],
        [
          "사라지는 빛 It's {out of my hands}||撒拉機嫩 比 It's {out of my hands}",
          "선택지 뒤 Right {out of my hands}||搜泰機 dui Right {out of my hands}",
          "미련은 없지 It's {out of my hands}||米ryo嫩 歐機 It's {out of my hands}",
          "이뤄낼 미래 It's {out of my hands}||依rwo內 米咧 It's {out of my hands}"
        ],
        [
          "Outta, outta, outta||Outta, outta, outta",
          "Outta, out of my hands [최] (Ooh)||Outta, out of my hands [崔] (Ooh)",
          "Outta, outta, outta||Outta, outta, outta",
          "Outta, out of my hands [민] (Whoa)||Outta, out of my hands [珉] (Whoa)",
          "Outta, outta, outta (Ooh yeah)||Outta, outta, outta (Ooh yeah)",
          "Outta, out of my hands [호]||Outta, out of my hands [吼]",
          "Out of my hands||Out of my hands",
          "(Don't care, just let it go)||(Don't care, just let it go)"
        ],
        [
          "한 꺼풀 이내 벗겨버린 {껍질}||韓 苟普 依內 波gyo波林 {苟機}",
          "한껏 여유로운 어깨 위의 {떨림}, Yeah||韓苟 優yu羅屋 歐gge 威依 {兜李}, Yeah",
          "망설임은 전부 {Fading}||馬ng搜李m 堅不 {Fading}",
          "하나부터 열까지 멋대로 {Take it}||哈那不托 優嘎機 莫de羅 {Take it}"
        ],
        [
          "If you see me 느껴 이미||If you see me 嫩ggyo 依米",
          "두려움이 내겐 설레임이지||都ryo屋米 內ge 搜咧依米機",
          "뒤돌아볼 시간에 더 {가깝게}||dui豆拉波 西乾欸 兜 {嘎嘎ge}",
          "나아가고 있어 한 걸음씩, {Nah}||那阿嘎溝 依搜 韓 苟魯西, {Nah}"
        ],
        [
          "새로운 세상, 질문의 답||se羅屋 se撒ng, 機姆尼 搭",
          "Oh, my whole life (Whole life)||Oh, my whole life (Whole life)",
          "전부 Beautiful, 나만이 꾸는 꿈 (아름다워 다)||堅不 Beautiful, 那曼依 古嫩 古m (阿魯搭wo 搭)",
          "내 손을 떠난 주사위들이||內 搜嫩 兜難 揪撒威得李",
          "공기를 가른 순간 (Don't doubt it)||溝ng起魯 嘎魯 蘇乾 (Don't doubt it)",
          "이젠 자유롭지||依jen 價yu羅機",
          "(반복)||(重複)"
        ],
        [
          "Outta, outta, outta||Outta, outta, outta",
          "Outta, out of my hands [사] (Ooh)||Outta, out of my hands [撒] (Ooh)",
          "Outta, outta, outta||Outta, outta, outta",
          "Outta, out of my hands [랑] (Whoa)||Outta, out of my hands [朗] (Whoa)",
          "Outta, outta, outta||Outta, outta, outta",
          "Outta, out of my hands [해]||Outta, out of my hands [嘿]",
          "Out of my hands||Out of my hands"
        ],
        [
          "Out of my hands||Out of my hands"
        ],
        [
          "I don't care Everything||I don't care Everything",
          "과거 속에 {담은 채}||瓜苟 搜ge {搭m che}",
          "Lose it all, {set it free}||Lose it all, {set it free}",
          "It's out of my hands||It's out of my hands"
        ],
        [
          "I don't care Everything||I don't care Everything",
          "과거로 {남긴 채}||瓜苟羅 {難gi che}",
          "Lose it all, {set it free}||Lose it all, {set it free}",
          "It's out of my hands||It's out of my hands",
          "Out of my hands||Out of my hands",
          "(반복)||(重複)"
        ]
      ]
    },
    {
      "id": "ending-scene",
      "title": "Ending Scene",
      "note": "2nd Mini Album < Make it hot > 2026/09/07",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    }
  ],
  "taemin": [
    {
      "id": "ace",
      "title": "Ace",
      "note": "1st Mini Album < ACE > 2014/08/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "danger",
      "title": "괴도 (Danger)",
      "note": "1st Mini Album < ACE > 2014/08/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "experience",
      "title": "Experience",
      "note": "1st Mini Album < ACE > 2014/08/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "pretty-boy-feat-kai-of-exo",
      "title": "Pretty Boy (Feat. KAI of EXO)",
      "note": "1st Mini Album < ACE > 2014/08/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "wicked",
      "title": "거절할게 (Wicked)",
      "note": "1st Mini Album < ACE > 2014/08/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "play-me",
      "title": "소나타 (Play Me)",
      "note": "1st Mini Album < ACE > 2014/08/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "drip-drop",
      "title": "Drip Drop",
      "note": "1st Album < Press It > 2016/02/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "press-your-number",
      "title": "Press Your Number",
      "note": "1st Album < Press It > 2016/02/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "soldier",
      "title": "Soldier",
      "note": "1st Album < Press It > 2016/02/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "already",
      "title": "벌써 (Already)",
      "note": "1st Album < Press It > 2016/02/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "guess-who",
      "title": "Guess Who",
      "note": "1st Album < Press It > 2016/02/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "one-by-one",
      "title": "One By One",
      "note": "1st Album < Press It > 2016/02/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "mystery-lover",
      "title": "Mystery Lover",
      "note": "1st Album < Press It > 2016/02/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "sexuality",
      "title": "Sexuality",
      "note": "1st Album < Press It > 2016/02/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "until-today",
      "title": "오늘까지만 (Until Today)",
      "note": "1st Album < Press It > 2016/02/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "hypnosis",
      "title": "최면 (Hypnosis)",
      "note": "1st Album < Press It > 2016/02/23",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "press-your-number-jp-ver",
      "title": "Press Your Number (JP Ver.)",
      "note": "JP Digital Single < Press Your Number (JP Ver.) > 2016/02/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "song",
      "title": "さよならひとり",
      "note": "JP 1st Mini Album < さよならひとり > 2016/07/27",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "tiger",
      "title": "TIGER",
      "note": "JP 1st Mini Album < さよならひとり > 2016/07/27",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "final-dragon",
      "title": "FINAL DRAGON",
      "note": "JP 1st Mini Album < さよならひとり > 2016/07/27",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "song-2",
      "title": "世界で一番愛した人",
      "note": "JP 1st Mini Album < さよならひとり > 2016/07/27",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "goodbye-kr-ver",
      "title": "Goodbye (さよならひとり) (KR Ver.)",
      "note": "Digital Single < Goodbye > 2016/08/03",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "flame-of-love",
      "title": "Flame of Love",
      "note": "JP 2nd Mini Album < Flame of Love > 2017/07/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "i-m-crying",
      "title": "I'm Crying",
      "note": "JP 2nd Mini Album < Flame of Love > 2017/07/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "do-it-baby",
      "title": "Do It Baby",
      "note": "JP 2nd Mini Album < Flame of Love > 2017/07/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "door",
      "title": "DOOR",
      "note": "JP 2nd Mini Album < Flame of Love > 2017/07/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "song-3",
      "title": "いつかここで",
      "note": "JP 2nd Mini Album < Flame of Love > 2017/07/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "move",
      "title": "MOVE",
      "note": "2nd Album < MOVE > 2017/10/16",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "love",
      "title": "Love",
      "note": "2nd Album < MOVE > 2017/10/16",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "crazy-4-u",
      "title": "Crazy 4 U",
      "note": "2nd Album < MOVE > 2017/10/16",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "heart-stop-feat-of-red-velvet",
      "title": "Heart Stop (Feat. 슬기 of Red Velvet)",
      "note": "2nd Album < MOVE > 2017/10/16",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "rise",
      "title": "Rise (이카루스)",
      "note": "2nd Album < MOVE > 2017/10/16",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "thirsty",
      "title": "Thirsty",
      "note": "2nd Album < MOVE > 2017/10/16",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "stone-heart",
      "title": "미로 (Stone Heart)",
      "note": "2nd Album < MOVE > 2017/10/16",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "back-to-you",
      "title": "Back To You",
      "note": "2nd Album < MOVE > 2017/10/16",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "flame-of-love-kr-ver",
      "title": "Flame of Love (KR Ver.)",
      "note": "2nd Album < MOVE > 2017/10/16",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "thirsty-off-sick-concert-ver",
      "title": "Thirsty (OFF-SICK Concert Ver.)",
      "note": "Digital Single < Thirsty (OFF-SICK Concert Ver.) > 2017/11/10",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "day-and-night",
      "title": "낮과 밤 (Day and Night)",
      "note": "2nd Repackage Album < MOVE-ing > 2017/12/10",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "snow-flower",
      "title": "눈꽃 (Snow Flower)",
      "note": "2nd Repackage Album < MOVE-ing > 2017/12/10",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "i-m-crying-kr-ver",
      "title": "I'm Crying (KR Ver.)",
      "note": "2nd Repackage Album < MOVE-ing > 2017/12/10",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "hypnosis-rearranged-ver",
      "title": "최면 (Hypnosis) (Rearranged Ver.)",
      "note": "2nd Repackage Album < MOVE-ing > 2017/12/10",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "eclipse",
      "title": "ECLIPSE",
      "note": "JP Digital Single < ECLIPSE > 2018/09/26",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "mars",
      "title": "MARS",
      "note": "JP Digital Single < MARS > 2018/10/14",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "into-the-rhythm",
      "title": "Into The Rhythm",
      "note": "JP 1st Album < TAEMIN > 2018/11/05",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "drip-drop-jp-ver",
      "title": "Drip Drop (JP Ver.)",
      "note": "JP 1st Album < TAEMIN > 2018/11/05",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "under-my-skin",
      "title": "Under My Skin",
      "note": "JP 1st Album < TAEMIN > 2018/11/05",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "danger-jp-ver",
      "title": "Danger (JP Ver.)",
      "note": "JP 1st Album < TAEMIN > 2018/11/05",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "better-man",
      "title": "Better Man",
      "note": "JP 1st Album < TAEMIN > 2018/11/05",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "what-s-this-feeling",
      "title": "What's This Feeling",
      "note": "JP 1st Album < TAEMIN > 2018/11/05",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "holy-water",
      "title": "HOLY WATER",
      "note": "JP 1st Album < TAEMIN > 2018/11/05",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "want",
      "title": "WANT",
      "note": "2nd Mini Album < WANT > 2019/02/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "artistic-groove",
      "title": "Artistic Groove",
      "note": "2nd Mini Album < WANT > 2019/02/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "shadow",
      "title": "Shadow",
      "note": "2nd Mini Album < WANT > 2019/02/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "truth",
      "title": "Truth",
      "note": "2nd Mini Album < WANT > 2019/02/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "never-forever",
      "title": "Never Forever",
      "note": "2nd Mini Album < WANT > 2019/02/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "monologue",
      "title": "혼잣말 (Monologue)",
      "note": "2nd Mini Album < WANT > 2019/02/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "want-outro",
      "title": "WANT ~Outro~",
      "note": "2nd Mini Album < WANT > 2019/02/11",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "famous",
      "title": "Famous",
      "note": "JP 3rd Mini Album < FAMOUS > 2019/08/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "slave",
      "title": "Slave",
      "note": "JP 3rd Mini Album < FAMOUS > 2019/08/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "tease",
      "title": "Tease",
      "note": "JP 3rd Mini Album < FAMOUS > 2019/08/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "exclusive",
      "title": "Exclusive",
      "note": "JP 3rd Mini Album < FAMOUS > 2019/08/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "it-s-you",
      "title": "It's you",
      "note": "JP 3rd Mini Album < FAMOUS > 2019/08/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "colours",
      "title": "Colours",
      "note": "JP 3rd Mini Album < FAMOUS > 2019/08/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "2-kids",
      "title": "2 KIDS",
      "note": "Digital Single < Never Gonna Dance Again : Prologue > 2020/08/04",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "criminal",
      "title": "Criminal",
      "note": "3rd Album Act 1 < Never Gonna Dance Again : Act 1 > 2020/09/07",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "black-rose-feat-kid-milli",
      "title": "일식 (Black Rose) (Feat. Kid Milli)",
      "note": "3rd Album Act 1 < Never Gonna Dance Again : Act 1 > 2020/09/07",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "strangers",
      "title": "Strangers",
      "note": "3rd Album Act 1 < Never Gonna Dance Again : Act 1 > 2020/09/07",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "waiting-for",
      "title": "해몽 (Waiting for)",
      "note": "3rd Album Act 1 < Never Gonna Dance Again : Act 1 > 2020/09/07",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "famous-kr-ver",
      "title": "Famous (KR Ver.)",
      "note": "3rd Album Act 1 < Never Gonna Dance Again : Act 1 > 2020/09/07",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "clockwork",
      "title": "Clockwork",
      "note": "3rd Album Act 1 < Never Gonna Dance Again : Act 1 > 2020/09/07",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "just-me-and-you",
      "title": "Just Me and You",
      "note": "3rd Album Act 1 < Never Gonna Dance Again : Act 1 > 2020/09/07",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "nemo",
      "title": "네모 (NEMO)",
      "note": "3rd Album Act 1 < Never Gonna Dance Again : Act 1 > 2020/09/07",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "idea",
      "title": "이데아 (IDEA:理想)",
      "note": "3rd Album Act 2 < Never Gonna Dance Again : Act 2 > 2020/11/09",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "heaven",
      "title": "Heaven",
      "note": "3rd Album Act 2 < Never Gonna Dance Again : Act 2 > 2020/11/09",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "impressionable",
      "title": "유인 (Impressionable)",
      "note": "3rd Album Act 2 < Never Gonna Dance Again : Act 2 > 2020/11/09",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "be-your-enemy-feat-of-red-velvet",
      "title": "Be Your Enemy (Feat. 웬디 of Red Velvet)",
      "note": "3rd Album Act 2 < Never Gonna Dance Again : Act 2 > 2020/11/09",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "think-of-you",
      "title": "안아줄래 (Think Of You)",
      "note": "3rd Album Act 2 < Never Gonna Dance Again : Act 2 > 2020/11/09",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "exclusive-kr-ver",
      "title": "Exclusive (KR Ver.)",
      "note": "3rd Album Act 2 < Never Gonna Dance Again : Act 2 > 2020/11/09",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "pansy",
      "title": "Pansy",
      "note": "3rd Album Act 2 < Never Gonna Dance Again : Act 2 > 2020/11/09",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "i-think-it-s-love",
      "title": "사랑인 것 같아 (I Think It's Love)",
      "note": "3rd Album Act 2 < Never Gonna Dance Again : Act 2 > 2020/11/09",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "identity",
      "title": "Identity",
      "note": "3rd Album Act 2 < Never Gonna Dance Again : Act 2 > 2020/11/09",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "advice",
      "title": "Advice",
      "note": "3rd Mini Album < Advice > 2021/05/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "light",
      "title": "Light",
      "note": "3rd Mini Album < Advice > 2021/05/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "if-i-could-tell-you-feat-taeyeon",
      "title": "If I could tell you (feat. TAEYEON)",
      "note": "3rd Mini Album < Advice > 2021/05/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "strings",
      "title": "Strings",
      "note": "3rd Mini Album < Advice > 2021/05/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "sad-kids",
      "title": "SAD KIDS",
      "note": "3rd Mini Album < Advice > 2021/05/18",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "guilty",
      "title": "Guilty",
      "note": "4th Mini Album < Guilty > 2023/10/30",
      "stanzas": [
        [
          "Ah yeah yeah ooh||Ah yeah yeah ooh",
          "Uh uh uh uh uh yeah ooh [G-U-I-L-T-Y]||Uh uh uh uh uh yeah ooh [G-U-I-L-T-Y]"
        ],
        [
          "Poison apple||Poison apple",
          "홀린 채 you wanna take a bite||吼林 che you wanna take a bite",
          "손을 뻗어||搜嫩 波兜",
          "위험 속에 깊이 빠져 가||威吼 搜ge 起皮 吧jyo 嘎",
          "Just a little more, that's all it takes||Just a little more, that's all it takes",
          "널 망치고서 throw it all away [이태민]||諾 馬ng七溝搜 throw it all away [李泰民]",
          "단 하나를 주는 척 모든 걸 가져가 [이태민]||丹 哈那魯 揪嫩 秋 莫得 苟 嘎jyo嘎 [李泰民]",
          "아픈 마음과 사랑을 헷갈려 원하게 만들어||阿普 媽嗯瓜 撒朗ㄜ 嘿嘎ryo 翁哈ge 曼得羅",
          "우리 관계는 그렇게 됐어||屋李 瓜gye嫩 科羅ge dwe搜",
          "모든 건 다 널 위해서||莫得 苟 搭 諾 威嘿搜"
        ],
        [
          "{애매한 선과 악의 경계 위}||{欸梅韓 搜瓜 阿科 gyonggye 威}",
          "(Ooo ooh you played the fool for me)||(Ooo ooh you played the fool for me)",
          "{마지막 순간 나의 심판이}||{馬機馬 蘇乾 那依 西怕尼}"
        ],
        [
          "Ooooh||Ooooh",
          "You got me {G-U-I-L-T-Y}||You got me {G-U-I-L-T-Y}",
          "모르게 너를 속여 전부를 {뺏어}||莫魯ge 諾魯 搜gyo 堅不魯 {be搜}",
          "또 Playing a game 재미로 {해 둬}||豆 Playing a game je米羅 {嘿 dwo}",
          "수백 가지 거짓말||蘇be 嘎機 苟珍馬",
          "Ooh yeah||Ooh yeah"
        ],
        [
          "{G-U-I-L-T-Y} 내 말 위에 놀아나||{G-U-I-L-T-Y} 內 馬 威欸 諾拉那",
          "{누가 날 벌할까}||{怒嘎 哪 波哈嘎}",
          "Uh uh Loving you's a crime||Uh uh Loving you's a crime",
          "{눈치챈 순간 난}||{嫩七che 蘇乾 難}",
          "이미 다 사라져||依米 搭 撒拉jyo",
          "I can walk like this, talk like this, play like this||I can walk like this, talk like this, play like this",
          "{Uh uh uh uh}||{Uh uh uh uh}"
        ],
        [
          "네 마음과 다른 말 얼마든 해 Ok for tonight||內 媽嗯瓜 搭魯 馬 歐馬得 嘿 Ok for tonight",
          "이 순간도 나를 더 바라고 있잖아 솔직해 이제 그만||依 蘇乾豆 那魯 兜 吧拉溝 依價阿 搜機ke 依je 科曼",
          "포기해 넌 내 안에 갇힌 걸||波起嘿 諾 內 阿內 嘎踢 苟"
        ],
        [
          "{애매한 선과 악의 경계 위}||{欸梅韓 搜瓜 阿科 gyonggye 威}",
          "(Forgive me ooh you played the fool for me)||(Forgive me ooh you played the fool for me)",
          "{마지막 순간 나의 심판이}||{馬機馬 蘇乾 那依 西怕尼}"
        ],
        [
          "Ooooh You got me {G-U-I-L-T-Y}||Ooooh You got me {G-U-I-L-T-Y}",
          "모르게 너를 속여 전부를 {뺏어}||莫魯ge 諾魯 搜gyo 堅不魯 {be搜}",
          "또 Playing a game 재미로 {해 둬}||豆 Playing a game je米羅 {嘿 dwo}",
          "수백 가지 거짓말||蘇be 嘎機 苟珍馬",
          "Ooh yeah||Ooh yeah"
        ],
        [
          "너를 더 잃어 가기를 원해 [원해]||諾魯 兜 依歐 嘎起魯 翁嘿 [翁嘿]",
          "우리의 사랑은 그게 편해 [편해]||屋李依 撒朗嗯 科ge pyo嘿 [pyo嘿]",
          "그저 남들과 다른 내 {방식}||科揪 難得瓜 搭魯 內 {吧ng西}",
          "아플수록 달콤히 {남지}||阿普蘇羅 搭扣hee {難機}",
          "Every time every time every time||Every time every time every time"
        ],
        [
          "Ooooh You got me {G-U-I-L-T-Y}||Ooooh You got me {G-U-I-L-T-Y}",
          "모르게 너를 속여 전부를 {뺏어}||莫魯ge 諾魯 搜gyo 堅不魯 {be搜}",
          "또 Playing a game 재미로 {해 둬}||豆 Playing a game je米羅 {嘿 dwo}",
          "수백 가지 거짓말||蘇be 嘎機 苟珍馬",
          "Ooh yeah||Ooh yeah"
        ],
        [
          "{G-U-I-L-T-Y} 내 말 위에 놀아나||{G-U-I-L-T-Y} 內 馬 威欸 諾拉那",
          "{누가 날 벌할까} Uh uh Loving you's a crime||{怒嘎 哪 波哈嘎} Uh uh Loving you's a crime",
          "{눈치챈 순간 난} 이미 다 사라져||{嫩七che 蘇乾 難} 依米 搭 撒拉jyo",
          "I can walk like this, talk like this, play like this||I can walk like this, talk like this, play like this",
          "Uh uh uh uh||Uh uh uh uh"
        ]
      ]
    },
    {
      "id": "the-rizzness",
      "title": "The Rizzness",
      "note": "4th Mini Album < Guilty > 2023/10/30",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "she-loves-me-she-loves-me-not",
      "title": "She Loves Me, She Loves Me Not",
      "note": "4th Mini Album < Guilty > 2023/10/30",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "not-over-you",
      "title": "제자리 (Not Over You)",
      "note": "4th Mini Album < Guilty > 2023/10/30",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "night-away",
      "title": "오늘 밤 (Night Away)",
      "note": "4th Mini Album < Guilty > 2023/10/30",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "blue",
      "title": "Blue",
      "note": "4th Mini Album < Guilty > 2023/10/30",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "g-o-a-t",
      "title": "G.O.A.T",
      "note": "5th Mini Album < ETERNAL > 2024/08/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "sexy-in-the-air",
      "title": "Sexy In The Air",
      "note": "5th Mini Album < ETERNAL > 2024/08/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "horizon",
      "title": "Horizon",
      "note": "5th Mini Album < ETERNAL > 2024/08/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "the-unknown-sea",
      "title": "The Unknown Sea",
      "note": "5th Mini Album < ETERNAL > 2024/08/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "crush",
      "title": "Crush",
      "note": "5th Mini Album < ETERNAL > 2024/08/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "deja-vu",
      "title": "Deja Vu",
      "note": "5th Mini Album < ETERNAL > 2024/08/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "say-less",
      "title": "Say Less",
      "note": "5th Mini Album < ETERNAL > 2024/08/19",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "veil",
      "title": "Veil",
      "note": "Special Digital Single < Veil > 2025/09/13",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "finale",
      "title": "FINALE",
      "note": "Special Digital Single < Veil > 2025/09/13",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "veil-jpn-ver",
      "title": "Veil (JPN Ver.)",
      "note": "Special Digital Single < Veil > 2025/09/13",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "long-way-home",
      "title": "Long Way Home",
      "note": "Digital Single < Long Way Home > 2026/03/27",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "permission",
      "title": "PERMISSION",
      "note": "Digital Single < PERMISSION > 2026/05/22",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "float",
      "title": "FLOAT",
      "note": "6th Mini Album < PHASE 1 : Soft Violence > 2026/08/31",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "gooey",
      "title": "Gooey",
      "note": "6th Mini Album < PHASE 1 : Soft Violence > 2026/08/31",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "let-me-be-the-one",
      "title": "Let Me Be The One",
      "note": "6th Mini Album < PHASE 1 : Soft Violence > 2026/08/31",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "sober",
      "title": "Sober",
      "note": "6th Mini Album < PHASE 1 : Soft Violence > 2026/08/31",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "1004",
      "title": "1004",
      "note": "6th Mini Album < PHASE 1 : Soft Violence > 2026/08/31",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "easy-loving-you",
      "title": "Easy Loving You",
      "note": "6th Mini Album < PHASE 1 : Soft Violence > 2026/08/31",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "skin",
      "title": "SKIN",
      "note": "6th Mini Album < PHASE 1 : Soft Violence > 2026/08/31",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "parasite",
      "title": "PARASITE",
      "note": "6th Mini Album < PHASE 1 : Soft Violence > 2026/08/31",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "frankenstein",
      "title": "Frankenstein",
      "note": "6th Mini Album < PHASE 1 : Soft Violence > 2026/08/31",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    },
    {
      "id": "this-is-the-end",
      "title": "This Is The End",
      "note": "6th Mini Album < PHASE 1 : Soft Violence > 2026/08/31",
      "stanzas": [
        [
          "應援詞／歌詞整理中，之後補上 💎"
        ]
      ]
    }
  ]
};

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
          .replace(/\(([^)]+)\)/g, '<span class="cue">($1)</span>')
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

      function getAlbumsForMember(memberId) {
        const list = SONGS[memberId] || [];
        const map = new Map();
        list.forEach(s => {
          const info = parseNote(s.note);
          if (!map.has(info.key)) {
            map.set(info.key, { key: info.key, type: info.type, name: info.name, album: info.label, date: info.date, songs: [] });
          }
          map.get(info.key).songs.push(s);
        });
        return Array.from(map.values());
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
            return `<button type="button" data-song="${s.id}" class="f-song-card-btn">${badgeHtml}<span class="f-song-card-title">${esc(s.title)}</span></button>`;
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
        renderPerformedChips(song.title);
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
      function renderPerformedChips(songTitle) {
        if (!posterCard) return;
        let box = document.getElementById('f-performedBox');
        if (!box) {
          box = document.createElement('div');
          box.id = 'f-performedBox';
          box.style.cssText = 'margin:10px 0 6px;display:flex;flex-wrap:wrap;gap:5px;align-items:center;';
          if (sheetCols && sheetCols.parentNode) sheetCols.parentNode.insertBefore(box, sheetCols);
        }
        const norm = (s) => String(s || '').toLowerCase().replace(/\([^)]*\)|\[[^\]]*\]|<[^>]*>/g, ' ').replace(/[^a-z0-9\uac00-\ud7af\u3040-\u30ff\u4e00-\u9fff]+/g, '').trim();
        const k1 = norm(songTitle);
        const k2 = String(songTitle || '').toLowerCase().replace(/[^a-z0-9\uac00-\ud7af\u3040-\u30ff\u4e00-\u9fff]+/g, '').trim();
        let hits = [];
        try {
          const sl = JSON.parse(localStorage.getItem('shinee_setlists_v1') || '[]');
          if (Array.isArray(sl)) {
            for (const it of sl) {
              const lines = String(it.songs || '').split(/\r?\n/);
              const matched = lines.some(ln => {
                const lk = norm(ln);
                const lf = String(ln || '').toLowerCase().replace(/[^a-z0-9\uac00-\ud7af\u3040-\u30ff\u4e00-\u9fff]+/g, '').trim();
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

      function tryJumpFromSetlist() {
        let target = '';
        try {
          target = (localStorage.getItem('shinee_fanchant_jump') || '').trim();
          if (target) localStorage.removeItem('shinee_fanchant_jump');
        } catch (e) {}
        if (!target && window.location.hash) {
          target = decodeURIComponent(window.location.hash.slice(1)).trim();
        }
        if (!target) return;
        const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9\uac00-\ud7af\u3040-\u30ff\u4e00-\u9fff]+/g, '');
        const tk = norm(target);
        for (const [mId, arr] of Object.entries(SONGS)) {
          const found = arr.find(s => norm(s.title) === tk || String(s.title || '') === target);
          if (found) {
            state.currentMember = mId;
            openSongDetail(found.id);
            return;
          }
        }
      }

      renderListView();
      tryJumpFromSetlist();
    })();
