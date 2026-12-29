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
          "잠들지 않는 밤에 눈을 감아||站 得 機 安 嫩 版m 欸 嫩 嗯 甘 阿",
          "그녀를 떠올린다||科 紐 類 豆 歐 林 搭",
          "아무것도 몰랐던 내가 너무 미워서||阿 木 苟 豆 莫 rat 東 內 嘎 諾 木 米 我 搜",
          "불을 키고 방을 둘러본다||布 嗯 ki 溝 幫 嗯 度 羅 本 搭",
          "희미하게 밝아오는||ㄏㄧ 米 哈 ge bak 阿 歐 嫩",
          "두 눈이 멈춘 곳||度 嫩 依 莫m 春 勾",
          "버리지 못했던 생일선물||波 里 機 莫 嘿 東 sen 依 森 木",
          "그리고 너, 그 모든 것||科 里 溝 諾, 科 莫 登 苟"
        ],
        [
          "'Cause you were my sun, the moon||'Cause you were my sun, the moon",
          "내 전부였던 너||內 全 布 yeot 東 諾",
          "내 방에 있는 모든 것들이||內 幫 欸 依 嫩 莫 登 苟 得 依",
          "널 그리워하나 봐||諾 科 里 我 哈 哪 吧",
          "널 위해 찾다 지쳐서||諾 wi 嘿 擦 搭 機 chyeo 搜",
          "널 잠시 잊어도||諾 站 西 it 歐 豆",
          "숨겨놓은 우리의 추억이||蘇m gyu 諾 嗯 屋 里 依 秋 歐 依",
          "가득 남아||嘎 得 男 阿",
          "'Cause you're still in my room||'Cause you're still in my room"
        ],
        [
          "삶이라는 바다를 헤매다||撒m 依 拉 嫩 吧 搭 類 嘿 妹 搭",
          "잃어버렸던 꿈들이 wow wow||依 歐 波 ryeot 東 空 得 依 wow wow",
          "구석구석 녹아있는 책상서랍||咕 搜 咕 搜 諾 阿 依 嫩 che 商 搜 拉",
          "그 속에 숨겨놓고 있던 너||科 搜 欸 蘇m gyu 諾 溝 依 東 諾",
          "먼지 쌓인 상자 속엔 바래진 사진과||蒙 機 ssat 因 商 價 搜 en 吧 咧 進 撒 進 瓜",
          "어린 맘이 담긴 편지들||歐 林 媽m 依 淡 gin 片 機 得",
          "그리고 너, 그 모든 것||科 里 溝 諾, 科 莫 登 苟"
        ],
        [
          "'Cause you were my sun, the moon||'Cause you were my sun, the moon",
          "내 전부였던 너||內 全 布 yeot 東 諾",
          "내 방에 있는 모든 것들이||內 幫 欸 依 嫩 莫 登 苟 得 依",
          "널 그리워하나 봐||諾 科 里 我 哈 哪 吧",
          "널 위해 찾다 지쳐서||諾 wi 嘿 擦 搭 機 chyeo 搜",
          "널 잠시 잊어도||諾 站 西 it 歐 豆",
          "숨겨놓은 우리의 추억이||蘇m gyu 諾 嗯 屋 里 依 秋 歐 依",
          "가득 남아||嘎 得 男 阿",
          "'Cause you're still in my room||'Cause you're still in my room"
        ],
        [
          "버리고 또 버려도 기억은||波 里 溝 偷 波 柳 豆 gi 歐 嗯",
          "너를 다시 불러 놓고 yeah||諾 類 搭 西 布 羅 諾 溝 yeah",
          "내 앞에 앉아서 웃고 있는 너를 이곳에||內 阿 欸 安 阿 搜 屋 溝 依 嫩 諾 類 依 勾 欸",
          "가두려 하는데||嘎 度 柳 哈 嫩 de"
        ],
        [
          "'Cause you were my sun, the moon||'Cause you were my sun, the moon",
          "내 전부였던 너||內 全 布 yeot 東 諾",
          "내 방에 있는 모든 것들이||內 幫 欸 依 嫩 莫 登 苟 得 依",
          "널 그리워하나 봐||諾 科 里 我 哈 哪 吧",
          "널 위해 찾다 지쳐서||諾 wi 嘿 擦 搭 機 chyeo 搜",
          "널 잠시 잊어도||諾 站 西 it 歐 豆",
          "숨겨놓은 우리의 추억이||蘇m gyu 諾 嗯 屋 里 依 秋 歐 依",
          "가득 남아||嘎 得 男 阿",
          "'Cause you're still in my room||'Cause you're still in my room"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "real",
      "title": "Real",
      "note": "1st Mini Album < Replay > 2008/05/22",
      "stanzas": [
        [
          "Oh it's a little bit funny||Oh it's a little bit funny",
          "몰랐겠지만 오늘 난||莫 rat ge 機 曼 歐 嫩 難",
          "조금 달라졌어||揪 金 搭 拉 jyu 歐",
          "생각해봐 어쩌면 네 상상보다||sen 嘎 嘿 吧 歐 揪 棉 內 商 商 波 搭",
          "더 초 real한 느낌일 걸||豆 抽 r e a l 韓 嫩 kkim 依 勾"
        ],
        [
          "소리치고 달려 난||搜 里 七 溝 搭 柳 難",
          "날아가고 있어||哪 阿 嘎 溝 依 歐",
          "기다린 만큼 가져봐||gi 搭 林 曼 科m 嘎 jyu 吧"
        ],
        [
          "숨죽여온 순간의 느낌이야||蘇m 揪 yo 歐n 蘇n 甘 依 嫩 kkim 依 呀",
          "더 원하는 대로 가보자||豆 Won 哈 嫩 de 羅 嘎 波 價"
        ],
        [
          "너를 가두고 있던||諾 類 嘎 度 溝 依 東",
          "지루한 old fashion||機 魯 韓 old fashion",
          "이제는 벗어버리고||依 je 嫩 波 歐 波 里 溝",
          "너다운 solution||諾 搭 屋n solution",
          "이것저것 흥 복잡한||依 苟 揪 苟 ㄏㄥ 波 價 韓",
          "이유 따윈 버리자||依 yu 搭 win 波 里 價"
        ],
        [
          "모두 그렇게||莫 度 科 羅 ge",
          "다 똑같지 않아도 돼||搭 偷 嘎 機 安 阿 豆 dwe"
        ],
        [
          "자유로운 자신이라면||價 yu 羅 屋n 價 新 依 拉 棉",
          "그 뿐인 걸||科 分 因 勾",
          "마음이 가는대로||媽 嗯m 依 嘎 嫩 de 羅"
        ],
        [
          "한 마디씩 더 가고 있어||韓 媽 低 ssik 豆 嘎 溝 依 歐",
          "이것이 나의 real style||依 苟 依 哪 依 real style"
        ],
        [
          "맘대로 날개를 펴고||媽m de 羅 哪 給 類 pyu 溝",
          "너에게로 나만의 style로||諾 欸 ge 羅 哪 曼 依 s t y l e 羅",
          "Follow 나를 느껴봐||Follow 哪 類 嫩 kkyeo 吧",
          "자유로운 세계로 갈||價 yu 羅 屋n se gye 羅 嘎",
          "준비를 마친 채||準 bi 類 媽 親 che"
        ],
        [
          "두 눈 감고 숨을 쉴 때||度 嫩 甘 溝 蘇m 嗯 swil te",
          "내게 다가오는 것이 다 mentor||內 ge 搭 嘎 歐 嫩 苟 依 搭 mentor",
          "비로소 다시 찾은||bi 羅 搜 搭 西 擦 嗯",
          "나의 길로 나만의 feel로||哪 依 gi 羅 哪 曼 依 f e e l 羅",
          "소리치고 달려 난||搜 里 七 溝 搭 柳 難",
          "날아가고 있어||哪 阿 嘎 溝 依 歐",
          "기다린 만큼 가져봐||gi 搭 林 曼 科m 嘎 jyu 吧"
        ],
        [
          "뜨거운 눈빛에 난 타올라||特 苟 屋n 嫩 bi 欸 難 他 歐 拉"
        ],
        [
          "더 원하는 대로 가보자||豆 Won 哈 嫩 de 羅 嘎 波 價"
        ],
        [
          "너를 가두고 있던||諾 類 嘎 度 溝 依 東",
          "지루한 old fashion||機 魯 韓 old fashion",
          "이제는 벗어버리고||依 je 嫩 波 歐 波 里 溝",
          "너다운 solution||諾 搭 屋n solution",
          "이것저것 흥 복잡한||依 苟 揪 苟 ㄏㄥ 波 價 韓",
          "이유 따윈 버리자||依 yu 搭 win 波 里 價"
        ],
        [
          "꿈꾸고 있어||空 kku 溝 依 歐",
          "멋진 신세계로 날아가자||莫 進 新 se gye 羅 哪 阿 嘎 價",
          "나를 믿고||哪 類 米 溝"
        ],
        [
          "나만 믿고||哪 曼 米 溝",
          "자신감으로 원하는 곳||價 新 甘 嗯 羅 Won 哈 嫩 勾",
          "I will go you're the No.1||I will go you're the No.1",
          "(You're the No.1)||(You're the No.1)",
          "창을 열고 저 높은 하늘 위로||chang 嗯 yo 溝 揪 諾 嗯 哈 嫩 wi 羅"
        ],
        [
          "하나 둘 셋||哈 哪 度 set",
          "다시 한번 가보자||搭 西 韓 奔 嘎 波 價",
          "바로 지금 넌 너무 자유로운 걸||吧 羅 機 金 弄 諾 木 價 yu 羅 屋n 勾"
        ],
        [
          "너를 가두고 있던||諾 類 嘎 度 溝 依 東",
          "지루한 old fashion||機 魯 韓 old fashion",
          "이제는 벗어버리고||依 je 嫩 波 歐 波 里 溝",
          "너다운 solution||諾 搭 屋n solution",
          "이것저것 흥 복잡한||依 苟 揪 苟 ㄏㄥ 波 價 韓",
          "이유 따윈 버리자||依 yu 搭 win 波 里 價"
        ],
        [
          "(모두 그렇게)||(莫 度 科 羅 ge)",
          "다 똑같지 않아도 돼||搭 偷 嘎 機 安 阿 豆 dwe",
          "자유로운 자신이라면 그뿐인걸||價 yu 羅 屋n 價 新 依 拉 棉 科 分 因 勾",
          "(마음이 가는대로)||(媽 嗯m 依 嘎 嫩 de 羅)"
        ],
        [
          "한마디씩 더 가고있어||韓 媽 低 ssik 豆 嘎 溝 依 歐",
          "이것이 나의 real style||依 苟 依 哪 依 real style"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "love-should-go-on",
      "title": "사.계.한 (Love Should Go On)",
      "note": "1st Mini Album < Replay > 2008/05/22",
      "stanzas": [
        [
          "Yeah! our love should go on||Yeah! our love should go on",
          "Yeah! our love should go on!||Yeah! our love should go on!",
          "Hey ma! you, baby (gotta) like this! oh, oh, oh||Hey ma! you, baby (gotta) like this! oh, oh, oh"
        ],
        [
          "사랑이란 느낌이 찾아와||撒 朗 依 蘭 嫩 kkim 依 擦 阿 哇",
          "그대 wow 눈물이 날만큼 벅차올라||科 de wow 嫩 木 依 哪 曼 科m beok 擦 歐 拉",
          "내 맘 너를 본 그 순간부터 계속해서 웃어 늘 바래왔어||內 媽m 諾 類 本 科 蘇n 甘 布 透 gye 搜 嘿 搜 屋 歐 嫩 吧 咧 哇 歐",
          "지금은 닫혀있는 맞이할 수 없는 그대 마음 모든 것을 다해 너를 채울||機 金 嗯 dat hyeo 依 嫩 媽 依 哈 蘇 歐 嫩 科 de 媽 嗯m 莫 登 苟 嗯 搭 嘿 諾 類 che 屋",
          "변함없는 진심은 무엇보다도 깊고||邊 含 歐 嫩 進 心 嗯 木 歐 波 搭 豆 gi 溝",
          "변치 않는 향기는 누구보다 짙어||邊 七 安 嫩 hyang gi 嫩 怒 咕 波 搭 機 歐"
        ],
        [
          "널 마주한||諾 媽 揪 韓",
          "그 순간부터 a state of tension||科 蘇n 甘 布 透 a state of tension",
          "You make me fresh 내 맘의 객실||You make me fresh 內 媽m 依 給 西",
          "그대는 영원한 내 영혼의 휴식||科 de 嫩 永 Won 韓 內 永 魂 依 hyu 西",
          "내 전화도 꺼졌지만 또 진동 시작||內 全 花 豆 科 jyu 機 曼 偷 進 東 西 價",
          "하루 종일 전화를 쉴 세 없이 만지작||哈 魯 中 依 全 花 類 swil se 歐 依 曼 機 價",
          "내 심장은 너를 위해 뛰기 시작||內 心 將 嗯 諾 類 wi 嘿 twi gi 西 價"
        ],
        [
          "Love forever and last forever!||Love forever and last forever!",
          "온 내 맘 다해도||歐n 內 媽m 搭 嘿 豆",
          "잡히지도 늦출 수 도 없는 널||價 ㄏㄧ 機 豆 嫩 秋 蘇 豆 歐 嫩 諾",
          "그래도 좋아하니까 정말 사랑하니까||科 咧 豆 揪 阿 哈 妮 嘎 中 媽 撒 朗 哈 妮 嘎",
          "그렇게 사랑은 꼭 계속돼야 해||科 羅 ge 撒 朗 嗯 勾 gye 搜 dwe 呀 嘿"
        ],
        [
          "Should boy's back, should boy's back||Should boy's back, should boy's back",
          "All about you! you want ma girl?||All about you! you want ma girl?"
        ],
        [
          "널 마주한 그 순간부터 a state of tension||諾 媽 揪 韓 科 蘇n 甘 布 透 a state of tension",
          "You make me fresh 내 맘의 객실||You make me fresh 內 媽m 依 給 西",
          "그대는 영원한 내 영혼의 휴식||科 de 嫩 永 Won 韓 內 永 魂 依 hyu 西",
          "내 가슴도 터질듯이 또 진동 시작||內 嘎 私m 豆 透 機 得 依 偷 進 東 西 價",
          "하루 종일 전화를 쉴 세 없이 만지작||哈 魯 中 依 全 花 類 swil se 歐 依 曼 機 價",
          "내 심장은 너를 위해 뛰기 시작||內 心 將 嗯 諾 類 wi 嘿 twi gi 西 價"
        ],
        [
          "Love forever and last forever!||Love forever and last forever!",
          "온 내 맘 다해도||歐n 內 媽m 搭 嘿 豆",
          "잡히지도 늦출 수 도 없는 널||價 ㄏㄧ 機 豆 嫩 秋 蘇 豆 歐 嫩 諾",
          "그래도 좋아하니까 정말 사랑하니까||科 咧 豆 揪 阿 哈 妮 嘎 中 媽 撒 朗 哈 妮 嘎",
          "그렇게 사랑은 꼭 계속돼야 해||科 羅 ge 撒 朗 嗯 勾 gye 搜 dwe 呀 嘿"
        ],
        [
          "Ah, 널 처음 본 순간 얼음처럼 얼어버린||Ah, 諾 抽 嗯m 本 蘇n 甘 歐 嗯m 抽 羅m 歐 歐 波 林",
          "날 녹여버린 (wow) 너의 눈웃음||哪 諾 yo 波 林 (wow) 諾 依 嫩 屋 嗯m",
          "천천히 다가와 내게로 와(와와와)||川 川 ㄏㄧ 搭 嘎 哇 內 ge 羅 哇(哇 哇 哇)",
          "느끼는 대로 와 그대로 나를 봐||嫩 gi 嫩 de 羅 哇 科 de 羅 哪 類 吧",
          "All about you! love you!||All about you! love you!",
          "I wanna be with you, only you||I wanna be with you, only you",
          "그대에게 슬픔은 없게 기대봐||科 de 欸 ge 私 普m 嗯 歐 ge gi de 吧",
          "나의 어깨 너 원한다면 모두 다 줄게||哪 依 歐 給 諾 Won 韓 搭 棉 莫 度 搭 揪 ge"
        ],
        [
          "Love forever and last forever!||Love forever and last forever!",
          "온 내 맘 다해도||歐n 內 媽m 搭 嘿 豆",
          "잡히지도 늦출 수 도 없는 널||價 ㄏㄧ 機 豆 嫩 秋 蘇 豆 歐 嫩 諾",
          "그래도 좋아하니까 정말 사랑하니까||科 咧 豆 揪 阿 哈 妮 嘎 中 媽 撒 朗 哈 妮 嘎",
          "그렇게 사랑은 꼭 계속돼야 해||科 羅 ge 撒 朗 嗯 勾 gye 搜 dwe 呀 嘿"
        ],
        [
          "Love forever and last forever!||Love forever and last forever!",
          "온 내 맘 다해도||歐n 內 媽m 搭 嘿 豆",
          "잡히지도 늦출 수 도 없는 널||價 ㄏㄧ 機 豆 嫩 秋 蘇 豆 歐 嫩 諾",
          "그래도 좋아하니까 정말 사랑하니까||科 咧 豆 揪 阿 哈 妮 嘎 中 媽 撒 朗 哈 妮 嘎",
          "그렇게 사랑은 꼭 계속돼야 해||科 羅 ge 撒 朗 嗯 勾 gye 搜 dwe 呀 嘿"
        ],
        [
          "My love||My love"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "replay-boom-track",
      "title": "누난 너무 예뻐 (Replay Boom Track)",
      "note": "1st Mini Album < Replay > 2008/05/22",
      "stanzas": [
        [
          "누난 너무 예뻐||怒 難 諾 木 耶 ppeo",
          "미쳐||米 chyeo",
          "Replay, replay, replay||Replay, replay, replay",
          "Oh-huh, uh, I love you, girl||Oh-huh, uh, I love you, girl",
          "Oh-huh, uh, I love you, girl||Oh-huh, uh, I love you, girl"
        ],
        [
          "누난 너무 예뻐서||怒 難 諾 木 耶 ppeo 搜",
          "남자들이 가만 안 둬||男 價 得 依 嘎 曼 安 dwo",
          "흔들리는 그녀의 맘||ㄏn 得 里 嫩 科 紐 依 媽m",
          "사실 알고 있어||撒 西 阿 溝 依 歐",
          "그녀에게 사랑은||科 紐 欸 ge 撒 朗 嗯",
          "한순간의 느낌일 뿐||韓 蘇n 甘 依 嫩 kkim 依 分",
          "뭐라 해도 나에겐 삶의 everything||摸 拉 嘿 豆 哪 欸 gen 撒m 依 everything"
        ],
        [
          "아마 그녀는 어린 내가||阿 媽 科 紐 嫩 歐 林 內 嘎",
          "부담스러운가봐||布 淡 私 羅 屋n 嘎 吧",
          "날 바라보는 눈빛이 말해주잖아||哪 吧 拉 波 嫩 嫩 bi 依 媽 嘿 揪 贊 阿",
          "And I think I'm gonna hate it, girl||And I think I'm gonna hate it, girl",
          "끝이 다가 오는 걸||克 依 搭 嘎 歐 嫩 勾",
          "가슴이 말해준다 누가 뭐래도||嘎 私m 依 媽 嘿 準 搭 怒 嘎 摸 咧 豆"
        ],
        [
          "누난 너무 예뻐||怒 難 諾 木 耶 ppeo",
          "(그 그녀를 보는 나는) 미쳐||(科 科 紐 類 波 嫩 哪 嫩) 米 chyeo",
          "(하 하지만 이젠 지쳐)||(哈 哈 機 曼 依 jen 機 chyeo)",
          "Replay, replay, replay||Replay, replay, replay",
          "추억이 내 맘을 할퀴어||秋 歐 依 內 媽m 嗯 哈 kwi 歐",
          "(아 아파서 이젠 맘을) 고쳐||(阿 阿 趴 搜 依 jen 媽m 嗯) 溝 chyeo",
          "(다 다가올 이별에 난)||(搭 搭 嘎 歐 依 別 欸 難)",
          "Replay, replay, replay||Replay, replay, replay",
          "(Ooh woah, yeah, yeah)||(Ooh woah, yeah, yeah)"
        ],
        [
          "누난 나의 M.V.P||怒 難 哪 依 M.V.P",
          "부러움에 뿌듯했지||布 羅 屋m 欸 布 得 嘿 機",
          "늘 시선집중 (Oh)||嫩 西 森 機 中 (Oh)",
          "그녀와 함께 있는 난 so cool||科 紐 哇 含 ge 依 嫩 難 so cool",
          "제발 이 손을 놓지 말자 던 나의 다짐은||je 吧 依 松 嗯 諾 機 媽 價 東 哪 依 搭 金 嗯",
          "어느 순간부터 거짓인걸 알아||歐 嫩 蘇n 甘 布 透 苟 機 因 勾 阿 阿"
        ],
        [
          "아마 그녀는 착한 내가 별||阿 媽 科 紐 嫩 擦 韓 內 嘎 別",
          "재미없었나 봐||jye 米 歐 eot 哪 吧",
          "날 대하는 몸짓이 말하고 있잖아||哪 de 哈 嫩 莫m 機 依 媽 哈 溝 依 贊 阿",
          "And I think I'm gonna hate it, girl||And I think I'm gonna hate it, girl",
          "끝이 다가 오는 걸||克 依 搭 嘎 歐 嫩 勾",
          "가슴이 소리친다 이별 앞에서, oh||嘎 私m 依 搜 里 親 搭 依 別 阿 欸 搜, oh",
          "누난 너무 예뻐 (너무 예뻐)||怒 難 諾 木 耶 ppeo (諾 木 耶 ppeo)",
          "(그 그녀를 보는 나는) 미쳐||(科 科 紐 類 波 嫩 哪 嫩) 米 chyeo",
          "(하 하지만 이젠 지쳐)||(哈 哈 機 曼 依 jen 機 chyeo)",
          "(You make me wanna)||(You make me wanna)",
          "Make up, shake up, break up (Oh, oh)||Make up, shake up, break up (Oh, oh)",
          "추억이 내 맘을 할퀴어 (맘을 할퀴어, ooh)||秋 歐 依 內 媽m 嗯 哈 kwi 歐 (媽m 嗯 哈 kwi 歐, ooh)",
          "(아 아파서 이젠 맘을) 고쳐 (I need to)||(阿 阿 趴 搜 依 jen 媽m 嗯) 溝 chyeo (I need to)",
          "(다 다가올 이별에 난)||(搭 搭 嘎 歐 依 別 欸 難)",
          "Make up, shake up, break up||Make up, shake up, break up",
          "(We need a replay)||(We need a replay)"
        ],
        [
          "아 아 아름다운 그녀는 (Yo, yo)||阿 阿 阿 魯m 搭 屋n 科 紐 嫩 (Yo, yo)",
          "아 아 아직까지 누구와||阿 阿 阿 機 嘎 機 怒 咕 哇",
          "진실 된 사랑의 맛을 본적이 없는||進 西 dwen 撒 朗 依 mat 嗯 本 揪 依 歐 嫩",
          "게 분명해||ge 分 明 嘿",
          "아 아 아쉽게도 그녀는||阿 阿 阿 shwi ge 豆 科 紐 嫩",
          "아 아 아직 어린 나에겐 (No, no, no)||阿 阿 阿 機 歐 林 哪 欸 gen (No, no, no)",
          "진실 된 사랑의 마음을 받을 수 없는지||進 西 dwen 撒 朗 依 媽 嗯m 嗯 吧 嗯 蘇 歐 嫩 機"
        ],
        [
          "누난 너무 예뻐||怒 難 諾 木 耶 ppeo",
          "(그 그녀를 보는 나는) 미쳐||(科 科 紐 類 波 嫩 哪 嫩) 米 chyeo",
          "(하 하지만 이젠 지쳐)||(哈 哈 機 曼 依 jen 機 chyeo)",
          "Replay, replay, replay (I need a replay)||Replay, replay, replay (I need a replay)",
          "추억이 내 맘을 할퀴어 (Replay)||秋 歐 依 內 媽m 嗯 哈 kwi 歐 (Replay)",
          "(아 아파서 이젠 맘을) 고쳐 (Baby, I need you)||(阿 阿 趴 搜 依 jen 媽m 嗯) 溝 chyeo (Baby, I need you)",
          "(다 다가올 이별에 난)||(搭 搭 嘎 歐 依 別 欸 難)",
          "Replay, replay, replay (Woah, yeah, yeah, yeah, yeah)||Replay, replay, replay (Woah, yeah, yeah, yeah, yeah)",
          "누난 너무 예뻐||怒 難 諾 木 耶 ppeo",
          "(그 그녀를 보는 나는) (*I-I-I love you girl*) 미쳐||(科 科 紐 類 波 嫩 哪 嫩) (*I-I-I love you girl*) 米 chyeo",
          "(하 하지만 이젠 지쳐)||(哈 哈 機 曼 依 jen 機 chyeo)",
          "Replay, replay, replay (Woah, woah)||Replay, replay, replay (Woah, woah)",
          "(*I-I-I love you girl*)||(*I-I-I love you girl*)",
          "추억이 내 맘을 할퀴어 (Real replay)||秋 歐 依 內 媽m 嗯 哈 kwi 歐 (Real replay)",
          "(아 아파서 이젠 맘을)||(阿 阿 趴 搜 依 jen 媽m 嗯)",
          "(Uh, 마음이 아파서) 고쳐 (And I wanna replay)||(Uh, 媽 嗯m 依 阿 趴 搜) 溝 chyeo (And I wanna replay)",
          "(다 다가올 이별에 난)||(搭 搭 嘎 歐 依 別 欸 難)",
          "Replay, replay, replay (Woah, woah, woah)||Replay, replay, replay (Woah, woah, woah)",
          "(*Yo, I wanna hold you, girl*)||(*Yo, I wanna hold you, girl*)"
        ],
        [
          "누난 너무 예뻐 (I keep thinkin' 'bout you)||怒 難 諾 木 耶 ppeo (I keep thinkin' 'bout you)",
          "누난 예뻐 (I keep dreaming 'bout you, 예뻐)||怒 難 耶 ppeo (I keep dreaming 'bout you, 耶 ppeo)",
          "진실된 사랑의 맛을 본 적이||進 西 dwen 撒 朗 依 mat 嗯 本 揪 依",
          "누난 너무 예뻐 (I keep thinkin' 'bout you)||怒 難 諾 木 耶 ppeo (I keep thinkin' 'bout you)",
          "누난 예뻐 (I keep dreaming 'bout you, 예뻐)||怒 難 耶 ppeo (I keep dreaming 'bout you, 耶 ppeo)",
          "진실된 사랑의 마음을||進 西 dwen 撒 朗 依 媽 嗯m 嗯",
          "누난 너무 예뻐 (예뻐)||怒 難 諾 木 耶 ppeo (耶 ppeo)",
          "(Oh) 누난 너무 예뻐 (예뻐)||(Oh) 怒 難 諾 木 耶 ppeo (耶 ppeo)",
          "Replay, replay, replay||Replay, replay, replay"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "the-shinee-world-doo-bop",
      "title": "The SHINee World (Doo-Bop)",
      "note": "1st Album < The SHINee World > 2008/08/28",
      "stanzas": [
        [
          "Yeah, SHINee World||Yeah, SHINee World",
          "Asia producer, number one||Asia producer, number one",
          "SM as one||SM as one",
          "Get the break down!||Get the break down!"
        ],
        [
          "섬광을 본 듯한 눈이 부서질 듯한||森m 光 嗯 本 得 韓 嫩 依 布 搜 機 得 韓",
          "이제 시작되는 탄생||依 je 西 價 dwe 嫩 彈 sen",
          "누군가가 지켜보고 있어||怒 軍 嘎 嘎 機 kyu 波 溝 依 歐",
          "SHINee world||SHINee world",
          "이미 예상되는 논란들 um||依 米 耶 商 dwe 嫩 農 蘭 得 um"
        ],
        [
          "멋진 척은 필요 없어||莫 進 抽 嗯 皮 約 歐 歐",
          "우린 노래하는 사람들||屋 林 諾 咧 哈 嫩 撒 朗 得",
          "그저 최선을 다해 무대에 설 때||科 揪 崔 森 嗯 搭 嘿 木 de 欸 搜 te",
          "즐겨움을 느껴 SHINee go||滋 gyu 屋m 嗯 嫩 kkyeo SHINee go",
          "S.H.I.N double E, SHINee go||S.H.I.N double E, SHINee go",
          "그건 바로 우리들의 선택||科 公 吧 羅 屋 里 得 依 森 te"
        ],
        [
          "I wanna know you 너의 곁에||I wanna know you 諾 依 gyu 欸",
          "기다림은 끝 이제 우리가 왔어||gi 搭 林 嗯 克 依 je 屋 里 嘎 哇 歐",
          "We got the flow||We got the flow",
          "It's break your naughty||It's break your naughty",
          "지금 이 순간 모두 시작됐어||機 金 依 蘇n 甘 莫 度 西 價 dwaet 歐",
          "I wanna show it 다 보여줄게||I wanna show it 搭 波 yo 揪 ge",
          "너의 머릿속은 이제 내가 점령||諾 依 莫 rit 搜 嗯 依 je 內 嘎 揪m 靈",
          "You got the flow||You got the flow",
          "It's through my body||It's through my body",
          "받아들여 봐 이제 SHINee 세계||吧 阿 得 yo 吧 依 je SHINee se gye"
        ],
        [
          "Go on and on and on||Go on and on and on",
          "Let me do it, do it now||Let me do it, do it now",
          "중독될 것 같은 날카로운 미소||中 豆 dwe 苟 嘎 嗯 哪 卡 羅 屋n 米 搜",
          "금속성을 가진 voice||金 搜 松 嗯 嘎 進 voice",
          "SHINee dance, SHINee one style||SHINee dance, SHINee one style",
          "뼛속까지 스며들게||ppyeot 搜 嘎 機 私 myeo 得 ge",
          "Do it do slow it now||Do it do slow it now",
          "지금 내가 너의 맘에 들어가||機 金 內 嘎 諾 依 媽m 欸 得 歐 嘎",
          "누난 너무 예뻐||怒 難 諾 木 耶 ppeo",
          "이 노래로 난 바로 start||依 諾 咧 羅 難 吧 羅 start",
          "산소 같은 너로 다시||三 搜 嘎 嗯 諾 羅 搭 西",
          "그녀들의 맘을 내가 사로잡아||科 紐 得 依 媽m 嗯 內 嘎 撒 羅 價 阿",
          "결정적인 순간 앞에 난||gyu 中 揪 因 蘇n 甘 阿 欸 難",
          "Falsetto가 필요하지 않는데||F a l s e t t o 嘎 皮 約 哈 機 安 嫩 de",
          "(They got someone, baby) 이런 게 가능하겠나||(They got someone, baby) 依 龍 ge 嘎 能 哈 ge 哪"
        ],
        [
          "I wanna know you 너의 곁에||I wanna know you 諾 依 gyu 欸",
          "기다림은 끝 이제 우리가 왔어||gi 搭 林 嗯 克 依 je 屋 里 嘎 哇 歐",
          "We got the flow||We got the flow",
          "It's break your naughty||It's break your naughty",
          "지금 이 순간 모두 시작됐어||機 金 依 蘇n 甘 莫 度 西 價 dwaet 歐",
          "I wanna show it 다 보여줄게||I wanna show it 搭 波 yo 揪 ge",
          "너의 머릿속은 이제 내가 점령||諾 依 莫 rit 搜 嗯 依 je 內 嘎 揪m 靈",
          "You got the flow||You got the flow",
          "It's through my body||It's through my body",
          "각오해서 가, 오늘 SHINee 세계||嘎 歐 嘿 搜 嘎, 歐 嫩 SHINee se gye"
        ],
        [
          "I wanna get you in this party||I wanna get you in this party",
          "빠져들어봐 나의 booming system||吧 jyu 得 歐 吧 哪 依 booming system",
          "We got the flow, it's break you naughty||We got the flow, it's break you naughty",
          "Cool한 척은 난 절대 필요 없고||C o o l 韓 抽 嗯 難 揪 de 皮 約 歐 溝",
          "I wanna show it 다 보여줄게||I wanna show it 搭 波 yo 揪 ge",
          "어떤 걸 하든 내겐 이유가 있고||歐 tteon 勾 哈 登 內 gen 依 yu 嘎 依 溝",
          "You got the flow||You got the flow",
          "It's through my body||It's through my body",
          "받아들여 봐 이제 SHINee 세계||吧 阿 得 yo 吧 依 je SHINee se gye"
        ],
        [
          "지금 이 순간 나의 feel like that||機 金 依 蘇n 甘 哪 依 feel like that",
          "필요 없는 걸 anything like that||皮 約 歐 嫩 勾 anything like that",
          "나를 바라봐||哪 類 吧 拉 吧",
          "그대로 즐겨 버리면 돼 (나를 바라봐)||科 de 羅 滋 gyu 波 里 棉 dwe (哪 類 吧 拉 吧)",
          "어떤 평론 같은 분석도||歐 tteon 平 龍 嘎 嗯 分 搜 豆",
          "이건 절대 어울리지 않는 걸||依 公 揪 de 歐 屋 里 機 安 嫩 勾",
          "내게 빠져봐 그걸 느껴봐||內 ge 吧 jyu 吧 科 勾 嫩 kkyeo 吧",
          "SHINee makes love right now||SHINee makes love right now"
        ],
        [
          "I wanna know you 너의 곁에||I wanna know you 諾 依 gyu 欸",
          "기다림은 끝 이제 우리가 왔어||gi 搭 林 嗯 克 依 je 屋 里 嘎 哇 歐",
          "We got the flow||We got the flow",
          "It's break your naughty||It's break your naughty",
          "지금 이 순간 모두 시작됐어||機 金 依 蘇n 甘 莫 度 西 價 dwaet 歐",
          "I wanna show it 다 보여줄게||I wanna show it 搭 波 yo 揪 ge",
          "너의 머릿속은 이제 내가 점령||諾 依 莫 rit 搜 嗯 依 je 內 嘎 揪m 靈",
          "You got the flow||You got the flow",
          "It's through my body||It's through my body",
          "받아들여 봐 이제 SHINee 세계||吧 阿 得 yo 吧 依 je SHINee se gye"
        ],
        [
          "(Dibidibidis) '블링블링' is 종현||(Dibidibidis) 'beul ring beul ring' is 中 現",
          "(Dibidibidis) 우리 '박력탬'은 태민||(Dibidibidis) 屋 里 '吧 柳 taem'嗯 te 敏",
          "(Dibidibidis) '두부 온리다'는 온유||(Dibidibidis) '度 布 歐n 里 搭'嫩 歐n yu",
          "(Dibidibidis dap dibidibidis dap) SHINee '만능열쇠' Key||(Dibidibidis dap dibidibidis dap) SHINee '曼 能 yo swe' Key",
          "(Dibidibidis) '불꽃 카리스마' 민호||(Dibidibidis) '布 勾 卡 里 私 媽' 敏 吼",
          "(Dibidibidis) my name is 민호||(Dibidibidis) my name is 敏 吼",
          "(Dibidibidis) 우린 빛을 내는 SHINee||(Dibidibidis) 屋 林 bi 嗯 內 嫩 SHINee",
          "(Dibidibidis dap dibidibidis dap) we're living in the SMTOWN!||(Dibidibidis dap dibidibidis dap) we're living in the SMTOWN!"
        ],
        [
          "Oh! Let me got a doo-bop doo-bop doo-bop!||Oh! Let me got a doo-bop doo-bop doo-bop!",
          "Oh! Let me got a doo-bop doo-bop doo-bop!||Oh! Let me got a doo-bop doo-bop doo-bop!",
          "Oh oh! Let me got a doo-bop doo-bop doo-bop!||Oh oh! Let me got a doo-bop doo-bop doo-bop!"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "love-s-way",
      "title": "사랑의 길 (Love's Way)",
      "note": "1st Album < The SHINee World > 2008/08/28",
      "stanzas": [
        [
          "Too much||Too much",
          "Heh, classic (classic)||Heh, classic (classic)",
          "난 신기한 실험을 알아||難 新 gi 韓 西 ㄏm 嗯 阿 阿",
          "단 몇 방울 비눗물 녹이면||單 myeot 幫 屋 bi nut 木 諾 依 棉",
          "한 컵 속에 나눠져 등을 돌린||韓 科 搜 欸 哪 nwo jyu 登 嗯 豆 林",
          "기름과 물이 섞여||gi 魯m 瓜 木 依 seok yo"
        ],
        [
          "꼭 우리 둘과 비슷해||勾 屋 里 度 瓜 bi seut 嘿",
          "다신 안 볼 듯 싸우다||搭 新 安 波 得 撒 屋 搭",
          "사랑이란 비누에 씻겨||撒 朗 依 蘭 bi 怒 欸 ssit gyu",
          "어느새 미움이 사라지곤 해 (oh)||歐 嫩 se 米 屋m 依 撒 拉 機 宮 嘿 (oh)"
        ],
        [
          "수백 번 다투고||蘇 貝 奔 搭 突 溝",
          "백번 가슴 무너져도 (oh)||貝 奔 嘎 私m 木 諾 jyu 豆 (oh)",
          "실들이 엉킨 듯 때낼 수 없는 사랑 (oh)||西 得 依 歐ng kin 得 te 內 蘇 歐 嫩 撒 朗 (oh)",
          "잘못은 고치고 서로의 맘 배워 가면 (oh)||價 莫 嗯 溝 七 溝 搜 羅 依 媽m 貝 我 嘎 棉 (oh)",
          "언젠가 행복만 남을 거라 믿는 걸||歐n jen 嘎 hen 波 曼 男 嗯 苟 拉 米 嫩 勾"
        ],
        [
          "좀 어색한 애정표현도 자꾸 말해보기||中 歐 se 韓 欸 中 pyo 現 豆 價 kku 媽 嘿 波 gi",
          "(사랑해 널 사랑해)||(撒 朗 嘿 諾 撒 朗 嘿)",
          "피곤한 날 얼굴 표정도||皮 宮 韓 哪 歐 咕 pyo 中 豆",
          "서로 위해서 감추고||搜 羅 wi 嘿 搜 甘 秋 溝",
          "(Now that's my love)||(Now that's my love)"
        ],
        [
          "날마다 쓰던 일기장에도||哪 媽 搭 私 東 依 gi 將 欸 豆",
          "너의 얘기밖에 없다고||諾 依 yae gi 吧 欸 歐 搭 溝",
          "가끔 보여 주면서||嘎 kkeum 波 yo 揪 棉 搜",
          "기뻐하면 좋을 것 같아, oh||gi ppeo 哈 棉 揪 嗯 苟 嘎 阿, oh"
        ],
        [
          "수백 번 다투고 (가끔 다투지만)||蘇 貝 奔 搭 突 溝 (嘎 kkeum 搭 突 機 曼)",
          "백번 가슴 무너져도 (나의 가슴 무너져도)||貝 奔 嘎 私m 木 諾 jyu 豆 (哪 依 嘎 私m 木 諾 jyu 豆)",
          "실들이 엉킨 듯 (you're my love)||西 得 依 歐ng kin 得 (you're my love)",
          "때낼 수 없는 사랑 (oh)||te 內 蘇 歐 嫩 撒 朗 (oh)",
          "잘못은 고치고 서로의 맘 배워 가면 (oh)||價 莫 嗯 溝 七 溝 搜 羅 依 媽m 貝 我 嘎 棉 (oh)",
          "언젠가 행복만 남을 거라 믿는 걸 (you're my love)||歐n jen 嘎 hen 波 曼 男 嗯 苟 拉 米 嫩 勾 (you're my love)"
        ],
        [
          "처음에는 못 만나 어떻게 이렇게도 달라||抽 嗯m 欸 嫩 莫 曼 哪 歐 tteot ge 依 羅 ge 豆 搭 拉",
          "그래도 그녈 만나고 싶어지는 내 맘을 몰라||科 咧 豆 科 nyeol 曼 哪 溝 西 波 機 嫩 內 媽m 嗯 莫 拉",
          "날 계속 살게 해 그녈 느낄 수 있게||哪 gye 搜 撒 ge 嘿 科 nyeol 嫩 kkil 蘇 依 ge",
          "우린 너무 달라도 사랑은 계속 돼야 해||屋 林 諾 木 搭 拉 豆 撒 朗 嗯 gye 搜 dwe 呀 嘿"
        ],
        [
          "거품처럼 사라지는 사랑은 원치 않아 (원치 않아)||苟 普m 抽 羅m 撒 拉 機 嫩 撒 朗 嗯 Won 七 安 阿 (Won 七 安 阿)",
          "말 없이도 전해지는 그런 (woah) 사랑을 원해 나 (yeah)||媽 歐 依 豆 全 嘿 機 嫩 科 龍 (woah) 撒 朗 嗯 Won 嘿 哪 (yeah)",
          "날 만나 황금마차는 꿈속에서도 못타||哪 曼 哪 黃 金 媽 擦 嫩 空 搜 欸 搜 豆 莫 他",
          "그래도 날 만나는 동안 널 웃게 해줄 수는 있잖아||科 咧 豆 哪 曼 哪 嫩 東 安 諾 屋 ge 嘿 揪 蘇 嫩 依 贊 阿"
        ],
        [
          "Love's way, oh||Love's way, oh",
          "Love's way, oh||Love's way, oh",
          "Woah you're my true love||Woah you're my true love"
        ],
        [
          "취미가 다르고 (취미가 다르고) (yes, baby)||chwi 米 嘎 搭 魯 溝 (chwi 米 嘎 搭 魯 溝) (yes, baby)",
          "늘 생각이 달라도||嫩 sen 嘎 依 搭 拉 豆",
          "우리의 습관은 (oh baby)||屋 里 依 私 關 嗯 (oh baby)",
          "비슷한 곳이 많아 (you can call me if you want to)||bi seut 韓 勾 依 曼 阿 (you can call me if you want to)",
          "말투가 닮아가고 (말투가 닮아가고)||媽 突 嘎 搭 阿 嘎 溝 (媽 突 嘎 搭 阿 嘎 溝)",
          "잠드는 시간도 (매일 밤 너와 통화로)||站 得 嫩 西 甘 豆 (妹 依 版m 諾 哇 通 花 羅)",
          "매일 밤 통화로 어느새 맞춰진 걸 (맞춰진 걸)||妹 依 版m 通 花 羅 歐 嫩 se 媽 chwo 進 勾 (媽 chwo 進 勾)"
        ],
        [
          "Oh woah||Oh woah",
          "Ooh love's way||Ooh love's way"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "love-like-oxygen",
      "title": "산소같은 너 (Love Like Oxygen)",
      "note": "1st Album < The SHINee World > 2008/08/28",
      "stanzas": [
        [
          "떨어져 깨질듯 한 투명한 네게||豆 歐 jyu 給 機 得 韓 突 明 韓 內 ge",
          "달콤한 독물 퍼지듯||搭 kom 韓 豆 木 波 機 得",
          "하얗게 얼어붙은 내 오랜 상처가||哈 yat ge 歐 歐 布 嗯 內 歐 ren 商 抽 嘎",
          "너의 가슴속 깊게 퍼져도||諾 依 嘎 私m 搜 gi ge 波 jyu 豆",
          "잡은 듯 할 때 파고드는||價 嗯 得 哈 te 趴 溝 得 嫩",
          "크롬의 비늘, 날카로움||科 rom 依 bi 嫩, 哪 卡 羅 屋m"
        ],
        [
          "산소 같은 너 난 너만 들이쉬면||三 搜 嘎 嗯 諾 難 諾 曼 得 依 shwi 棉",
          "다시 내뱉을 수 없어||搭 西 內 baet 嗯 蘇 歐 歐",
          "이 잔인한 고통 속에||依 贊 因 韓 溝 通 搜 欸",
          "내가 죽어가고 있잖아||內 嘎 揪 歐 嘎 溝 依 贊 阿",
          "차갑고 시리도록 투명한 너를||擦 嘎 溝 西 里 豆 羅 突 明 韓 諾 類",
          "마시고 또 마셔 봐도||媽 西 溝 偷 媽 shu 吧 豆",
          "하얗게 질리도록 달려온 것만큼||哈 yat ge 機 里 豆 羅 搭 柳 歐n 苟 曼 科m",
          "너란 사랑에 목이 말라||諾 蘭 撒 朗 欸 莫 依 媽 拉",
          "잡은 듯 할 때 스며드는||價 嗯 得 哈 te 私 myeo 得 嫩",
          "서퍼의 습격, 이 부드러움||搜 波 依 私 gyu, 依 布 得 羅 屋m"
        ],
        [
          "산소 같은 너 난 너만 들이쉬면||三 搜 嘎 嗯 諾 難 諾 曼 得 依 shwi 棉",
          "다시 내뱉을 수 없어||搭 西 內 baet 嗯 蘇 歐 歐",
          "이 잔인한 고통 속에||依 贊 因 韓 溝 通 搜 欸",
          "내가 죽어가고 있잖아||內 嘎 揪 歐 嘎 溝 依 贊 阿"
        ],
        [
          "얼음 같던 사랑 달콤했던 고통||歐 嗯m 嘎 東 撒 朗 搭 kom 嘿 東 溝 通",
          "물결 같던 나의 진심은||木 gyu 嘎 東 哪 依 進 心 嗯",
          "얼음 같던 유혹 달콤했던 눈물||歐 嗯m 嘎 東 yu 吼 搭 kom 嘿 東 嫩 木",
          "아름답게 날 죽음으로||阿 魯m 搭 ge 哪 揪 嗯m 嗯 羅"
        ],
        [
          "산소 같은 너 난 너만 들이쉬면||三 搜 嘎 嗯 諾 難 諾 曼 得 依 shwi 棉",
          "다시 내뱉을 수 없어||搭 西 內 baet 嗯 蘇 歐 歐",
          "이 잔인한 고통 속에||依 贊 因 韓 溝 通 搜 欸",
          "내가 죽어가고 있잖아||內 嘎 揪 歐 嘎 溝 依 贊 阿"
        ],
        [
          "찢겨진 듯한 내 사랑의 아픔||機 gyu 進 得 韓 內 撒 朗 依 阿 普m",
          "이 독한슬픔 깨져 버린 나의 얼음||依 豆 韓 私 普m 給 jyu 波 林 哪 依 歐 嗯m",
          "속에 흐르는 눈물 날아가 버린||搜 欸 ㄏ 魯 嫩 嫩 木 哪 阿 嘎 波 林",
          "결국 날 버린, 나를 갈라버린 지독한 향기||gyu 咕 哪 波 林, 哪 類 嘎 拉 波 林 機 豆 韓 hyang gi"
        ],
        [
          "그대 없인 숨이 막혀||科 de 歐 因 蘇m 依 媽 hyeo",
          "갈수록 지쳐 넌 산소 같아 내게||嘎 蘇 羅 機 chyeo 弄 三 搜 嘎 阿 內 ge",
          "산소 같은 산소 같은 산소 같은 너||三 搜 嘎 嗯 三 搜 嘎 嗯 三 搜 嘎 嗯 諾",
          "산소 같은 산소 같은 산소 같은 너||三 搜 嘎 嗯 三 搜 嘎 嗯 三 搜 嘎 嗯 諾",
          "산소 같은 산소 같은 산소 같은 너||三 搜 嘎 嗯 三 搜 嘎 嗯 三 搜 嘎 嗯 諾",
          "산소 같은 산소 같은 산소 같은 너||三 搜 嘎 嗯 三 搜 嘎 嗯 三 搜 嘎 嗯 諾",
          "산소 같은 산소 같은 산소 같은 너 (산소 같아 내게)||三 搜 嘎 嗯 三 搜 嘎 嗯 三 搜 嘎 嗯 諾 (三 搜 嘎 阿 內 ge)"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "romantic",
      "title": "너 아니면 안되는 걸 (Romantic)",
      "note": "1st Album < The SHINee World > 2008/08/28",
      "stanzas": [
        [
          "Yeah my girl ah 내가 바보야 (wow, hey baby)||Yeah my girl ah 內 嘎 吧 波 呀 (wow, hey baby)"
        ],
        [
          "잊을 수 없는 너의 사랑이 마지막 눈물이||it 嗯 蘇 歐 嫩 諾 依 撒 朗 依 媽 機 媽 嫩 木 依",
          "나의 온 가슴을 찢어 놓는다||哪 依 歐n 嘎 私m 嗯 機 歐 諾 嫩 搭",
          "찢어 놓는다 (I'm sorry) 정말 미안해||機 歐 諾 嫩 搭 (I'm sorry) 中 媽 米 安 嘿"
        ],
        [
          "내 마음이 가는대로||內 媽 嗯m 依 嘎 嫩 de 羅",
          "난 아무 생각 없이 걷고 있지||難 阿 木 sen 嘎 歐 依 geot 溝 依 機",
          "니 모습을 닮은 누군가를 찾는 건지||妮 莫 私 嗯 搭 嗯 怒 軍 嘎 類 擦 嫩 公 機",
          "난 그냥 그 자리에 서있어||難 科 nyang 科 價 里 欸 搜 依 歐"
        ],
        [
          "쓸쓸한 내 어깨를 금방이라도||私 私 韓 內 歐 給 類 金 幫 依 拉 豆",
          "니가 두드리고 숨은 것만 같은데||妮 嘎 度 得 里 溝 蘇m 嗯 苟 曼 嘎 嗯 de",
          "왜 없는 건지 못 보는 건지||we 歐 嫩 公 機 莫 波 嫩 公 機",
          "아니 눈이 멀었는 지 oh no||阿 妮 嫩 依 莫 eot 嫩 機 oh no",
          "또 다른 사랑을 할 수도 있다고||偷 搭 倫 撒 朗 嗯 哈 蘇 豆 依 搭 溝",
          "난 믿었었는데||難 米 eot eot 嫩 de",
          "가슴 안에 너는 낙인처럼 지울 수가 없어 어떡해 wow||嘎 私m 安 欸 諾 嫩 哪 因 抽 羅m 機 屋 蘇 嘎 歐 歐 歐 tteok 嘿 wow"
        ],
        [
          "너 아니면 안되는 걸||諾 阿 妮 棉 安 dwe 嫩 勾",
          "이제야 알아버린 내가 너무 비참해||依 je 呀 阿 阿 波 林 內 嘎 諾 木 bi 參m 嘿",
          "사진 속엔 아직도 내가||撒 進 搜 en 阿 機 豆 內 嘎",
          "너의 사랑인 것 같은데||諾 依 撒 朗 因 苟 嘎 嗯 de",
          "너의 체온 너의 얼굴||諾 依 che 歐n 諾 依 歐 咕",
          "아직도 내 품 안에 느껴지고 있는 걸||阿 機 豆 內 普m 安 欸 嫩 kkyeo 機 溝 依 嫩 勾",
          "Still I have romantic in my heart||Still I have romantic in my heart",
          "돌아가고 싶은 걸||豆 阿 嘎 溝 西 嗯 勾"
        ],
        [
          "수없이 많은 날을 그렇게||蘇 歐 依 曼 嗯 哪 嗯 科 羅 ge",
          "너의 모든 것을 가졌던 나||諾 依 莫 登 苟 嗯 嘎 jyu 東 哪",
          "이젠 왜 baby why||依 jen we baby why",
          "네게선 tell me why||內 ge 森 tell me why",
          "날 찾을 수가 없게 된 걸까||哪 擦 嗯 蘇 嘎 歐 ge dwen 勾 嘎"
        ],
        [
          "난 너무 두려워 우리의 추억이||難 諾 木 度 柳 我 屋 里 依 秋 歐 依",
          "깊게 배어 있는 곳에||gi ge 貝 歐 依 嫩 勾 欸",
          "완벽한 사람을 만난 널 보게 될까봐 yeah||萬 byu 韓 撒 朗 嗯 曼 難 諾 波 ge dwe 嘎 吧 yeah"
        ],
        [
          "너 같은 사랑을 만날 수 있다고||諾 嘎 嗯 撒 朗 嗯 曼 哪 蘇 依 搭 溝",
          "난 믿었었는데||難 米 eot eot 嫩 de",
          "가슴 안에 너는 낙인처럼 아파 죽겠는 걸 어떡해 wow||嘎 私m 安 欸 諾 嫩 哪 因 抽 羅m 阿 趴 揪 ge 嫩 勾 歐 tteok 嘿 wow"
        ],
        [
          "너 아니면 안되는 걸||諾 阿 妮 棉 安 dwe 嫩 勾",
          "이제야 알아버린 내가 너무 비참해||依 je 呀 阿 阿 波 林 內 嘎 諾 木 bi 參m 嘿",
          "사진 속엔 아직도 내가||撒 進 搜 en 阿 機 豆 內 嘎",
          "너의 사랑인 것 같은데||諾 依 撒 朗 因 苟 嘎 嗯 de"
        ],
        [
          "너의 체온 너의 얼굴||諾 依 che 歐n 諾 依 歐 咕",
          "아직도 내 품 안에 느껴지고 있는 걸||阿 機 豆 內 普m 安 欸 嫩 kkyeo 機 溝 依 嫩 勾",
          "Still I have romantic in my heart||Still I have romantic in my heart",
          "돌아가고 싶은 걸||豆 阿 嘎 溝 西 嗯 勾"
        ],
        [
          "난 지쳐버렸나 봐||難 機 chyeo 波 ryeot 哪 吧",
          "홀로 남겨진 사랑에||吼 羅 男 gyu 進 撒 朗 欸",
          "너의 빈 자리만 난 찾고 헤매는데 yeah eh||諾 依 bin 價 里 曼 難 擦 溝 嘿 妹 嫩 de yeah eh"
        ],
        [
          "제발 좀 나를 봐 널 닮은 나를 봐||je 吧 中 哪 類 吧 諾 搭 嗯 哪 類 吧",
          "내겐 정말 이런 시련들이 힘들어 oh oh||內 gen 中 媽 依 龍 西 連 得 依 ㄏㄧm 得 歐 oh oh"
        ],
        [
          "기다림보다 힘든 건||gi 搭 林 波 搭 ㄏㄧm 登 公",
          "니 습관들까지 모두 닮아 버린거야||妮 私 關 得 嘎 機 莫 度 搭 阿 波 林 苟 呀",
          "내 속엔 나보다 니가 더 많은 걸||內 搜 en 哪 波 搭 妮 嘎 豆 曼 嗯 勾",
          "I wanna, wanna be your man||I wanna, wanna be your man"
        ],
        [
          "그때로 돌아가 다시||科 te 羅 豆 阿 嘎 搭 西",
          "널 사랑한 한 남자로 태어나서||諾 撒 朗 韓 韓 男 價 羅 te 歐 哪 搜",
          "다시는 너를 아프게 하지는 않을래||搭 西 嫩 諾 類 阿 普 ge 哈 機 嫩 安 嗯 咧",
          "Can I go I wanna be, I won't let you be your man||Can I go I wanna be, I won't let you be your man"
        ],
        [
          "너 아니면 안되는 걸||諾 阿 妮 棉 安 dwe 嫩 勾",
          "이제야 알아버린 내가 너무 비참해||依 je 呀 阿 阿 波 林 內 嘎 諾 木 bi 參m 嘿",
          "사진 속엔 아직도 내가 너의 사랑인 것 같은데||撒 進 搜 en 阿 機 豆 內 嘎 諾 依 撒 朗 因 苟 嘎 嗯 de"
        ],
        [
          "너의 체온 너의 얼굴||諾 依 che 歐n 諾 依 歐 咕",
          "아직도 내 품 안에 느껴지고 있는 걸||阿 機 豆 內 普m 安 欸 嫩 kkyeo 機 溝 依 嫩 勾",
          "Still I have romantic in my heart||Still I have romantic in my heart",
          "돌아가고 싶은 걸||豆 阿 嘎 溝 西 嗯 勾"
        ],
        [
          "너 아니면 안되는 걸||諾 阿 妮 棉 安 dwe 嫩 勾",
          "이제야 알아버린 내가 너무 비참해 (잊을 수 없는 너의 그 사랑이)||依 je 呀 阿 阿 波 林 內 嘎 諾 木 bi 參m 嘿 (it 嗯 蘇 歐 嫩 諾 依 科 撒 朗 依)",
          "마지막 눈물이||媽 機 媽 嫩 木 依",
          "나의 온 가슴을 찢어놓고||哪 依 歐n 嘎 私m 嗯 機 歐 諾 溝",
          "절대 치유되지 않는 상처만 남겨||揪 de 七 yu dwe 機 安 嫩 商 抽 曼 男 gyu",
          "내 초라한 모습만 남겨||內 抽 拉 韓 莫 私 曼 男 gyu",
          "정말 비참해 나는 어떡해 (너의 체온)||中 媽 bi 參m 嘿 哪 嫩 歐 tteok 嘿 (諾 依 che 歐n)",
          "나는 이제 정말 어떡해 (너의 얼굴)||哪 嫩 依 je 中 媽 歐 tteok 嘿 (諾 依 歐 咕)",
          "아직도 내 품 안에 느껴지고 있는 걸||阿 機 豆 內 普m 安 欸 嫩 kkyeo 機 溝 依 嫩 勾",
          "Still I have romantic in my heart||Still I have romantic in my heart"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "one-for-me",
      "title": "그녀가 헤어졌다 (One For Me)",
      "note": "1st Album < The SHINee World > 2008/08/28",
      "stanzas": [
        [
          "그녀 전화를 받고 생각이 참 많아졌어||科 紐 全 花 類 吧 溝 sen 嘎 依 參m 曼 阿 jyu 歐",
          "(어제) 사랑하던 애인에게 버림받았대||(歐 je) 撒 朗 哈 東 欸 因 欸 ge 波 林 吧 at de",
          "(지금) 울먹이던 그녈 달래주러 가지만 난||(機 金) 屋 莫 依 東 科 nyeol 搭 咧 揪 羅 嘎 機 曼 難",
          "(내심) 기뻐지는 마음을 참을 수가 없는데||(內 心) gi ppeo 機 嫩 媽 嗯m 嗯 參m 嗯 蘇 嘎 歐 嫩 de",
          "난 이날을 기다렸어||難 依 哪 嗯 gi 搭 ryeot 歐",
          "내 어깨를 빌려주며||內 歐 給 類 bi 柳 揪 myeo",
          "눈물을 닦아주고||嫩 木 嗯 dak 阿 揪 溝"
        ],
        [
          "그녀의 옆에, 영원히 곁에||科 紐 依 yo 欸, 永 Won ㄏㄧ gyu 欸",
          "내 자릴 만들어 놓고서, 친구 아닌||內 價 里 曼 得 歐 諾 溝 搜, 親 咕 阿 nin",
          "남자로 변해, 슬픔은 없도록||男 價 羅 邊 嘿, 私 普m 嗯 歐 豆 羅",
          "지켜줄 거라고 안아주며 말할거야||機 kyu 揪 苟 拉 溝 安 阿 揪 myeo 媽 哈 苟 呀",
          "Ha ha ha ha ha ha 말할거야||Ha ha ha ha ha ha 媽 哈 苟 呀",
          "Ha ha ha ha ha ha||Ha ha ha ha ha ha"
        ],
        [
          "두 무릎에 고갤 파묻고서 우는 그녀||度 木 reup 欸 溝 gael 趴 mut 溝 搜 屋 嫩 科 紐",
          "(먼저) 주머니의 손수건 꺼내 건네주고서||(蒙 揪) 揪 莫 妮 依 松 蘇 公 科 內 公 內 揪 溝 搜",
          "(잊어) 잊혀 질 거야 날 믿어||(it 歐) it hyeo 機 苟 呀 哪 米 歐",
          "(믿어) 그렇게 위로해주고||(米 歐) 科 羅 ge wi 羅 嘿 揪 溝",
          "(이제) 너만을 바라봐줄 사람 만나라 했어||(依 je) 諾 曼 嗯 吧 拉 吧 揪 撒 朗 曼 哪 拉 嘿 歐",
          "안쓰러운 그녀지만 그게 더욱 예뻐 보여||安 私 羅 屋n 科 紐 機 曼 科 ge 豆 屋 耶 ppeo 波 yo",
          "기어코 오늘은||gi 歐 科 歐 嫩 嗯"
        ],
        [
          "그녀의 옆에, 영원히 곁에||科 紐 依 yo 欸, 永 Won ㄏㄧ gyu 欸",
          "내 자릴 만들어 놓고서, 친구 아닌||內 價 里 曼 得 歐 諾 溝 搜, 親 咕 阿 nin",
          "남자로 변해, 슬픔은 없도록||男 價 羅 邊 嘿, 私 普m 嗯 歐 豆 羅",
          "지켜줄 거라고 안아주며 말할거야||機 kyu 揪 苟 拉 溝 安 阿 揪 myeo 媽 哈 苟 呀",
          "그토록 그려온 시간 그녀||科 透 羅 科 柳 歐n 西 甘 科 紐",
          "내 품에 기대 울고 있지만||內 普m 欸 gi de 屋 溝 依 機 曼",
          "이 순간 나는 그녈 위한||依 蘇n 甘 哪 嫩 科 nyeol wi 韓",
          "좋은 쉴 자리가 됐어 (like a blanket)||揪 嗯 swil 價 里 嘎 dwaet 歐 (like a blanket)",
          "보면서 믿음을 지워버릴 수 있게||波 棉 搜 米 嗯m 嗯 機 我 波 里 蘇 依 ge",
          "듬직한 남자 될거야||deum 機 韓 男 價 dwe 苟 呀"
        ],
        [
          "그녀의 옆에, 영원히 곁에 (You are the one for me)||科 紐 依 yo 欸, 永 Won ㄏㄧ gyu 欸 (You are the one for me)",
          "내 자릴 만들어 놓고서, 친구 아닌 (I need you)||內 價 里 曼 得 歐 諾 溝 搜, 親 咕 阿 nin (I need you)",
          "남자로 변해, 슬픔은 없도록 (I need you now)||男 價 羅 邊 嘿, 私 普m 嗯 歐 豆 羅 (I need you now)",
          "지켜줄 거라고 안아주며 말할거야||機 kyu 揪 苟 拉 溝 安 阿 揪 myeo 媽 哈 苟 呀",
          "그녀 맘속에 집을 지을래||科 紐 媽m 搜 欸 機 嗯 機 嗯 咧",
          "누구도 부술 수 없도록 사랑으로||怒 咕 豆 布 蘇 蘇 歐 豆 羅 撒 朗 嗯 羅",
          "아픔이 불고 눈물이 새어도||阿 普m 依 布 溝 嫩 木 依 se 歐 豆",
          "무너지지 않는 아주 튼튼한 안식처를||木 諾 機 機 安 嫩 阿 揪 特n 特n 韓 安 西 抽 類"
        ],
        [
          "Oh! 두 번 다시는||Oh! 度 奔 搭 西 嫩",
          "놓지 않아 헤어진 후 그녀가 나를 찾아 (I need you girl)||諾 機 安 阿 嘿 歐 進 呼 科 紐 嘎 哪 類 擦 阿 (I need you girl)",
          "기다려 왔던 그녀잖아||gi 搭 柳 哇 東 科 紐 贊 阿",
          "품에 안겨 그대를 맡겨 나만 믿어||普m 欸 安 gyu 科 de 類 媽 gyu 哪 曼 米 歐",
          "그 사람이 니 가슴에 남긴 사랑의 상처||科 撒 朗 依 妮 嘎 私m 欸 男 gin 撒 朗 依 商 抽",
          "미처! 잊지 못할 추억을 지워가||米 抽! it 機 莫 哈 秋 歐 嗯 機 我 嘎",
          "사랑은 사랑으로 잊혀 져 가||撒 朗 嗯 撒 朗 嗯 羅 it hyeo jyu 嘎",
          "자 이제 너의 옆의 나를 봐||價 依 je 諾 依 yo 依 哪 類 吧"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "graze",
      "title": "화장을 하고 (Graze)",
      "note": "1st Album < The SHINee World > 2008/08/28",
      "stanzas": [
        [
          "Uh you gave me||Uh you gave me",
          "You gave me a heart break||You gave me a heart break",
          "Come on, huh||Come on, huh"
        ],
        [
          "스쳐간다 멀어져 간다||私 chyeo 甘 搭 莫 歐 jyu 甘 搭",
          "너무 좋아했던 그녀가||諾 木 揪 阿 嘿 東 科 紐 嘎"
        ],
        [
          "등을 돌린 채로 돌아서버려||登 嗯 豆 林 che 羅 豆 阿 搜 波 柳",
          "초라한 기분 뭐 같아 (억지로 삼켜)||抽 拉 韓 gi 分 摸 嘎 阿 (歐 機 羅 三m kyu)",
          "나보다 멋져 보여 네 옆의 그 남자 (너의 옆의 그 남자)||哪 波 搭 莫 jyu 波 yo 內 yo 依 科 男 價 (諾 依 yo 依 科 男 價)",
          "어쩜 그리 다른 그녀 모습도||歐 jjeom 科 里 搭 倫 科 紐 莫 私 豆"
        ],
        [
          "스쳐간다 그 사람 손을 잡은 채 (잡은 채)||私 chyeo 甘 搭 科 撒 朗 松 嗯 價 嗯 che (價 嗯 che)",
          "멀어져간다 조금 진한 화장을 하고 (화장을 하고)||莫 歐 jyu 甘 搭 揪 金 進 韓 花 將 嗯 哈 溝 (花 將 嗯 哈 溝)",
          "없었잖니 난 처음부터||歐 eot 贊 妮 難 抽 嗯m 布 透",
          "그저 착한친구 정도일 뿐이야||科 揪 擦 韓 親 咕 中 豆 依 分 依 呀"
        ],
        [
          "Uh 그저 난 편한 사람일 뿐||Uh 科 揪 難 片 韓 撒 朗 依 分",
          "Uh 그저 스쳐간 사랑일 뿐||Uh 科 揪 私 chyeo 甘 撒 朗 依 分",
          "스쳐간다 멀어져 간다||私 chyeo 甘 搭 莫 歐 jyu 甘 搭",
          "더 예뻐진 듯한 그녀가||豆 耶 ppeo 進 得 韓 科 紐 嘎"
        ],
        [
          "화조차도 안 나 멍해져버려 (멍해져버려)||花 揪 擦 豆 安 哪 蒙 嘿 jyu 波 柳 (蒙 嘿 jyu 波 柳)",
          "초라한 기분 뭐 같아 (억지로 삼켜)||抽 拉 韓 gi 分 摸 嘎 阿 (歐 機 羅 三m kyu)",
          "나보다 잘나 보여 네 옆의 그 남자 (너의 옆의 그 남자)||哪 波 搭 價 哪 波 yo 內 yo 依 科 男 價 (諾 依 yo 依 科 男 價)",
          "어쩜 그리 다른 그녀 모습도||歐 jjeom 科 里 搭 倫 科 紐 莫 私 豆"
        ],
        [
          "스쳐간다 그 사람 손을 잡은 채||私 chyeo 甘 搭 科 撒 朗 松 嗯 價 嗯 che",
          "멀어져간다 조금 진한 화장을 하고||莫 歐 jyu 甘 搭 揪 金 進 韓 花 將 嗯 哈 溝",
          "없었잖니 난 처음부터||歐 eot 贊 妮 難 抽 嗯m 布 透",
          "그저 착한 친구 정도일 뿐이야||科 揪 擦 韓 親 咕 中 豆 依 分 依 呀"
        ],
        [
          "Uh 도대체 내가 어디가||Uh 豆 de che 內 嘎 歐 低 嘎",
          "그 사람과 다른 게 뭘까||科 撒 朗 瓜 搭 倫 ge 摸 嘎",
          "그녀의 눈빛과 몸짓이 날 날 원할지 몰라||科 紐 依 嫩 bi 瓜 莫m 機 依 哪 哪 Won 哈 機 莫 拉",
          "나 홀로 생각에 잠기다 바람이 되어 스쳐간||哪 吼 羅 sen 嘎 欸 站 gi 搭 吧 朗 依 dwe 歐 私 chyeo 甘",
          "그녀의 모습에 눈물이 나||科 紐 依 莫 私 欸 嫩 木 依 哪"
        ],
        [
          "Have you tried thinking about me||Have you tried thinking about me",
          "Given any thought about me||Given any thought about me",
          "The times we stayed together||The times we stayed together",
          "Like lovers flying free||Like lovers flying free",
          "I still love you (love you)||I still love you (love you)",
          "Seems like I should forget you||Seems like I should forget you",
          "But when I see the picture that we took together||But when I see the picture that we took together",
          "I can't ever forget you||I can't ever forget you"
        ],
        [
          "뭐가 못한 거니 너의 그 사람보다 (woo woo)||摸 嘎 莫 韓 苟 妮 諾 依 科 撒 朗 波 搭 (woo woo)",
          "누구보다 잘해줄 수 있었는데||怒 咕 波 搭 價 嘿 揪 蘇 依 eot 嫩 de",
          "스쳐간다 그 사람 손을 잡은 채 (what do you)||私 chyeo 甘 搭 科 撒 朗 松 嗯 價 嗯 che (what do you)",
          "멀어져간다 조금 진한 화장을 하고 (화장을 하고)||莫 歐 jyu 甘 搭 揪 金 進 韓 花 將 嗯 哈 溝 (花 將 嗯 哈 溝)"
        ],
        [
          "없었잖니 난 처음부터||歐 eot 贊 妮 難 抽 嗯m 布 透",
          "그저 착한친구 정도일 뿐이야||科 揪 擦 韓 親 咕 中 豆 依 分 依 呀",
          "스쳐간다 그 사람 손을 잡은 채||私 chyeo 甘 搭 科 撒 朗 松 嗯 價 嗯 che",
          "멀어져간다 조금 진한 화장을 하고||莫 歐 jyu 甘 搭 揪 金 進 韓 花 將 嗯 哈 溝"
        ],
        [
          "없었잖니 난 처음부터 oh||歐 eot 贊 妮 難 抽 嗯m 布 透 oh",
          "그저 착한친구 정도일 뿐이야||科 揪 擦 韓 親 咕 中 豆 依 分 依 呀"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "last-gift",
      "title": "마지막 선물 (Last Gift)",
      "note": "1st Album < The SHINee World > 2008/08/28",
      "stanzas": [
        [
          "눈을 뜨기 조차 싫었어 솔직히 믿기지 않았어||嫩 嗯 特 gi 揪 擦 西 eot 歐 搜 機 ㄏㄧ 米 gi 機 安 at 歐",
          "마지막 헤어지잔 인사는 낯설기만 하니까||媽 機 媽 嘿 歐 機 贊 因 撒 嫩 哪 搜 gi 曼 哈 妮 嘎",
          "터지는 한숨만 자꾸 뱉어 두려워 가슴이 맺혀||透 機 嫩 韓 蘇m 曼 價 kku baet 歐 度 柳 我 嘎 私m 依 maet hyeo",
          "한마디 예고 없이 이별 건네는 널 어떻게 믿어||韓 媽 低 耶 溝 歐 依 依 別 公 內 嫩 諾 歐 tteot ge 米 歐",
          "I don't know why I can't move on||I don't know why I can't move on",
          "발걸음이 떨어지질 않아||吧 勾 嗯m 依 豆 歐 機 機 安 阿",
          "거짓말 같아 오늘 하루가||苟 機 媽 嘎 阿 歐 嫩 哈 魯 嘎",
          "가슴 한쪽이 아파와||嘎 私m 韓 jjok 依 阿 趴 哇"
        ],
        [
          "너에게 끼워준 반지가||諾 欸 ge gi 我 準 辦 機 嘎",
          "내 손에 차갑게 돌아와||內 松 欸 擦 嘎 ge 豆 阿 哇",
          "내 마음도 같이 돌려받은||內 媽 嗯m 豆 嘎 依 豆 柳 吧 嗯",
          "마지막 선물||媽 機 媽 森 木",
          "이별인 걸||依 別 因 勾"
        ],
        [
          "Wow, wow||Wow, wow",
          "나만의 추억들일까 영화 한 장면처럼 널 만났던||哪 曼 依 秋 歐 得 依 嘎 永 花 韓 將 棉 抽 羅m 諾 曼 nat 東",
          "기억이 날 놓질 않는지 나만 아픈 건지||gi 歐 依 哪 諾 機 安 嫩 機 哪 曼 阿 peun 公 機"
        ],
        [
          "I don't know why I can't move on||I don't know why I can't move on",
          "니가 다시 돌아올 것 같아||妮 嘎 搭 西 豆 阿 歐 苟 嘎 阿",
          "혹시 지금쯤 후회중일까||吼 西 機 金 jjeum 呼 hwe 中 依 嘎",
          "내 맘도 움직일 수 없어||內 媽m 豆 屋m 機 依 蘇 歐 歐"
        ],
        [
          "너에게 끼워준 반지가||諾 欸 ge gi 我 準 辦 機 嘎",
          "내 손에 차갑게 돌아와||內 松 欸 擦 嘎 ge 豆 阿 哇",
          "내 마음도 같이 돌려받은||內 媽 嗯m 豆 嘎 依 豆 柳 吧 嗯",
          "마지막 선물||媽 機 媽 森 木"
        ],
        [
          "언제부터 어긋난 건지||歐n je 布 透 歐 科 難 公 機",
          "어디부터 잘못된 건지||歐 低 布 透 價 莫 dwen 公 機",
          "내 마음이 너를 놓지 않아||內 媽 嗯m 依 諾 類 諾 機 安 阿",
          "정말 끝인지 이별인 걸||中 媽 克 因 機 依 別 因 勾"
        ],
        [
          "난 쉽지 않아 내 인사처럼||難 shwi 機 安 阿 內 因 撒 抽 羅m",
          "내 마음이 내 맘처럼 되질 않아||內 媽 嗯m 依 內 媽m 抽 羅m dwe 機 安 阿",
          "널 잊으려 다짐을 독하게 해봐야겠지||諾 it 嗯 柳 搭 金 嗯 豆 哈 ge 嘿 吧 呀 ge 機",
          "잘 견딜 수 있게 whoa oh||價 gyun dil 蘇 依 ge whoa oh"
        ],
        [
          "너에게 끼워준 반지가||諾 欸 ge gi 我 準 辦 機 嘎",
          "내 손에 차갑게 돌아와||內 松 欸 擦 嘎 ge 豆 阿 哇",
          "내 마음도 같이 돌려받은 마지막 선물 (이별인걸)||內 媽 嗯m 豆 嘎 依 豆 柳 吧 嗯 媽 機 媽 森 木 (依 別 因 勾)"
        ],
        [
          "언제부터 어긋난 건지||歐n je 布 透 歐 科 難 公 機",
          "어디부터 잘못된 건지||歐 低 布 透 價 莫 dwen 公 機",
          "내 마음이 너를 놓지 않아||內 媽 嗯m 依 諾 類 諾 機 安 阿",
          "정말 끝인지||中 媽 克 因 機"
        ],
        [
          "나에겐 one last love||哪 欸 gen one last love"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "best-place",
      "title": "내 곁에만 있어 (Best Place)",
      "note": "1st Album < The SHINee World > 2008/08/28",
      "stanzas": [
        [
          "Hoo, ha woo, no (yeah) just listen||Hoo, ha woo, no (yeah) just listen",
          "이젠 그만 내가 싫어졌단 말||依 jen 科 曼 內 嘎 西 波 jyu 單 媽",
          "거짓말인 걸 알아||苟 機 媽 因 勾 阿 阿",
          "다 거짓말이란 걸 너의 눈만 봐도 난 알 수 있어||搭 苟 機 媽 依 蘭 勾 諾 依 嫩 曼 吧 豆 難 阿 蘇 依 歐",
          "더 이상은 흔들리지 않겠어||豆 依 商 嗯 ㄏn 得 里 機 安 ge 歐",
          "다시 나에게로 돌아와||搭 西 哪 欸 ge 羅 豆 阿 哇",
          "내게로 돌아와||內 ge 羅 豆 阿 哇",
          "시간이 지나도 널 잊지 못해||西 甘 依 機 哪 豆 諾 it 機 莫 嘿"
        ],
        [
          "니가 있을 곳은 어디라도 나에겐 best place (best place)||妮 嘎 依 嗯 勾 嗯 歐 低 拉 豆 哪 欸 gen best place (best place)",
          "니 곁엔 (니 곁엔) 나만큼 (나만큼) 어울리는 남잔 아마 없을 거라고 (라고)||妮 gyu en (妮 gyu en) 哪 曼 科m (哪 曼 科m) 歐 屋 里 嫩 男 贊 阿 媽 歐 嗯 苟 拉 溝 (拉 溝)",
          "니가 언제라도 내 옆에만 있어주면 best place (best place)||妮 嘎 歐n je 拉 豆 內 yo 欸 曼 依 歐 揪 棉 best place (best place)",
          "니 곁엔 (니 곁엔) 나만큼 (나만큼) 너를 사랑해줄 사람 없을 거라고||妮 gyu en (妮 gyu en) 哪 曼 科m (哪 曼 科m) 諾 類 撒 朗 嘿 揪 撒 朗 歐 嗯 苟 拉 溝"
        ],
        [
          "내 곁에만 있어||內 gyu 欸 曼 依 歐",
          "언제나 너는 나의 lady||歐n je 哪 諾 嫩 哪 依 lady",
          "내 맘은 너와 함께 crazy||內 媽m 嗯 諾 哇 含 ge crazy"
        ],
        [
          "내 곁에만 있어||內 gyu 欸 曼 依 歐",
          "나만을 바라보면 OK||哪 曼 嗯 吧 拉 波 棉 OK",
          "영원히 우리 함께 crazy (come on, come on)||永 Won ㄏㄧ 屋 里 含 ge crazy (come on, come on)",
          "Love drives us crazy||Love drives us crazy"
        ],
        [
          "너와 나 우리 둘이 함께 지냈었던 잊지 못할 추억 모두 다||諾 哇 哪 屋 里 度 依 含 ge 機 naet eot 東 it 機 莫 哈 秋 歐 莫 度 搭",
          "니가 내 옆에 있어 너무나도 행복했던 시간||妮 嘎 內 yo 欸 依 歐 諾 木 哪 豆 hen 波 嘿 東 西 甘",
          "이제는 너무 쉽게 지난 얘기처럼||依 je 嫩 諾 木 shwi ge 機 難 yae gi 抽 羅m",
          "내게 말을 하지 모두 다 (너무나도 냉정하게)||內 ge 媽 嗯 哈 機 莫 度 搭 (諾 木 哪 豆 nen 中 哈 ge)",
          "Please I'm tell you 잊지 못해||Please I'm tell you it 機 莫 嘿"
        ],
        [
          "니가 있는 곳은 어디라도 나에겐 best place||妮 嘎 依 嫩 勾 嗯 歐 低 拉 豆 哪 欸 gen best place",
          "니 곁엔 (니 곁엔) 나만큼 (나만큼) 어울리는 남잔 아마 없을 거라고||妮 gyu en (妮 gyu en) 哪 曼 科m (哪 曼 科m) 歐 屋 里 嫩 男 贊 阿 媽 歐 嗯 苟 拉 溝",
          "니가 언제라도 내 옆에만 있어주면 best place||妮 嘎 歐n je 拉 豆 內 yo 欸 曼 依 歐 揪 棉 best place",
          "니 곁엔 (니 곁엔) 나만큼 (나만큼) 너를 사랑해 줄 사람 없을 거라고||妮 gyu en (妮 gyu en) 哪 曼 科m (哪 曼 科m) 諾 類 撒 朗 嘿 揪 撒 朗 歐 嗯 苟 拉 溝"
        ],
        [
          "내 곁에만 있어||內 gyu 欸 曼 依 歐",
          "언제나 너는 나의 lady||歐n je 哪 諾 嫩 哪 依 lady",
          "내 맘은 너와 함께 crazy (yeah)||內 媽m 嗯 諾 哇 含 ge crazy (yeah)",
          "내 곁에만 있어||內 gyu 欸 曼 依 歐",
          "나만을 바라보면 OK||哪 曼 嗯 吧 拉 波 棉 OK",
          "영원히 우리 함께 crazy (come on, come on)||永 Won ㄏㄧ 屋 里 含 ge crazy (come on, come on)",
          "Love drives us crazy||Love drives us crazy",
          "L to the O||L to the O",
          "To the V to the E||To the V to the E",
          "마치 아무 일도 없던 것처럼||媽 七 阿 木 依 豆 歐 東 苟 抽 羅m",
          "K to the I||K to the I",
          "To the S to the S||To the S to the S",
          "너만을 사랑해||諾 曼 嗯 撒 朗 嘿"
        ],
        [
          "T to the E||T to the E",
          "To the A to the R||To the A to the R",
          "하루하루 보내기가 힘들어||哈 魯 哈 魯 波 內 gi 嘎 ㄏㄧm 得 歐",
          "Oh my love, love, love||Oh my love, love, love"
        ],
        [
          "내 곁에만 있어||內 gyu 欸 曼 依 歐",
          "언제나 너는 나의 lady (lady)||歐n je 哪 諾 嫩 哪 依 lady (lady)",
          "내 맘은 너와 함께 crazy (oh yeah)||內 媽m 嗯 諾 哇 含 ge crazy (oh yeah)",
          "내 곁에만 있어줘 my girl||內 gyu 欸 曼 依 歐 jwo my girl"
        ],
        [
          "내 곁에만 있어||內 gyu 欸 曼 依 歐",
          "나만을 바라보면 OK||哪 曼 嗯 吧 拉 波 棉 OK",
          "영원히 우리 함께 crazy (come on, come on)||永 Won ㄏㄧ 屋 里 含 ge crazy (come on, come on)",
          "Love drives us crazy||Love drives us crazy"
        ],
        [
          "내 곁에만 있어||內 gyu 欸 曼 依 歐",
          "언제나 너는 나의 lady||歐n je 哪 諾 嫩 哪 依 lady",
          "내 맘은 너와 함께 crazy||內 媽m 嗯 諾 哇 含 ge crazy"
        ],
        [
          "내 곁에만 있어||內 gyu 欸 曼 依 歐",
          "나만을 바라보면 OK||哪 曼 嗯 吧 拉 波 棉 OK",
          "영원히 우리 함께 crazy||永 Won ㄏㄧ 屋 里 含 ge crazy"
        ],
        [
          "내 곁에만 있어||內 gyu 欸 曼 依 歐",
          "언제나 너는 나의 lady||歐n je 哪 諾 嫩 哪 依 lady",
          "내 맘은 너와 함께 crazy (내 곁에만 있어줘)||內 媽m 嗯 諾 哇 含 ge crazy (內 gyu 欸 曼 依 歐 jwo)"
        ],
        [
          "내 곁에만 있어||內 gyu 欸 曼 依 歐",
          "나만을 바라보면 OK||哪 曼 嗯 吧 拉 波 棉 OK",
          "영원히 우리 함께 crazy||永 Won ㄏㄧ 屋 里 含 ge crazy"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "y-si-fuera-ella",
      "title": "혜야 (Y Si Fuera Ella)",
      "note": "1st Album < The SHINee World > 2008/08/28",
      "stanzas": [
        [
          "혜야, 미안하단 말은 말야||hye 呀, 米 安 哈 單 媽 嗯 媽 呀",
          "언젠가 아주 먼 그때||歐n jen 嘎 阿 揪 蒙 科 te",
          "마지막의 마지막에 하지 않을래?||媽 機 媽 依 媽 機 媽 欸 哈 機 安 嗯 咧?"
        ],
        [
          "그래야, 지금 이 아픈 시간도||科 咧 呀, 機 金 依 阿 peun 西 甘 豆",
          "훗날 좋은 추억이라||hut 哪 揪 嗯 秋 歐 依 拉",
          "웃으며 말하고 있을 우리일 테니까 말이야, 오오||屋 嗯 myeo 媽 哈 溝 依 嗯 屋 里 依 te 妮 嘎 媽 依 呀, 歐 歐"
        ],
        [
          "혜야, 너는 말했었지||hye 呀, 諾 嫩 媽 嘿 eot 機",
          "그저 좋은 친구의 가슴으로 날||科 揪 揪 嗯 親 咕 依 嘎 私m 嗯 羅 哪",
          "사랑하는 것이라 영원 한 거라고||撒 朗 哈 嫩 苟 依 拉 永 Won 韓 苟 拉 溝",
          "그런 말 다신 하지 마 네겐 너무 가벼운||科 龍 媽 搭 新 哈 機 媽 內 gen 諾 木 嘎 byu 屋n"
        ],
        [
          "그러나 내겐 너무||科 羅 哪 內 gen 諾 木",
          "무거운 이 마음이 너를 힘들게 했구나||木 苟 屋n 依 媽 嗯m 依 諾 類 ㄏㄧm 得 ge 嘿 咕 哪",
          "조금은 물러설게 기다릴게 네가 편하도록||揪 金 嗯 木 羅 搜 ge gi 搭 里 ge 內 嘎 片 哈 豆 羅",
          "멀리 서 있을게 이리 애원하잖아||莫 里 搜 依 嗯 ge 依 里 欸 Won 哈 贊 阿"
        ],
        [
          "혜야, 어찌 떠나려는 거야||hye 呀, 歐 機 豆 哪 柳 嫩 苟 呀",
          "웃는 그 눈으로 안녕이란 잔인한 말은||屋 嫩 科 嫩 嗯 羅 安 寧 依 蘭 贊 因 韓 媽 嗯",
          "나를 죽이고 숨이 멈춰||哪 類 揪 依 溝 蘇m 依 莫m chwo",
          "행복하게 해주던 그 멜로디가||hen 波 哈 ge 嘿 揪 東 科 妹 羅 低 嘎",
          "아직 너무 찬란하다||阿 機 諾 木 參 蘭 哈 搭"
        ],
        [
          "제발, 버리지 마 버리지 마||je 吧, 波 里 機 媽 波 里 機 媽",
          "살고 싶지 않아 어찌하나||撒 溝 西 機 安 阿 歐 機 哈 哪",
          "너 없는 날 어찌하나||諾 歐 嫩 哪 歐 機 哈 哪",
          "아예, 모른 채 살 것을||阿 耶, 莫 倫 che 撒 苟 嗯",
          "이렇게 미치도록 슬플 줄이야||依 羅 ge 米 七 豆 羅 私 普 揪 依 呀"
        ],
        [
          "혜야, 어찌 떠나려는 거야||hye 呀, 歐 機 豆 哪 柳 嫩 苟 呀",
          "안녕이란 그런 잔인한 말로||安 寧 依 蘭 科 龍 贊 因 韓 媽 羅",
          "떠나버리는 너를 원망하겠지||豆 哪 波 里 嫩 諾 類 Won 忙 哈 ge 機",
          "오, 제발, 오오, 가지 말아 혜야, 오오||歐, je 吧, 歐 歐, 嘎 機 媽 阿 hye 呀, 歐 歐"
        ],
        [
          "혜야, 너는 말했었지||hye 呀, 諾 嫩 媽 嘿 eot 機",
          "그저 친구의 가슴으로||科 揪 親 咕 依 嘎 私m 嗯 羅",
          "사랑하는 것이라 영원 하다고||撒 朗 哈 嫩 苟 依 拉 永 Won 哈 搭 溝",
          "그런 말 다신 하지 마 네겐 너무 가벼운||科 龍 媽 搭 新 哈 機 媽 內 gen 諾 木 嘎 byu 屋n"
        ],
        [
          "그러나 내겐 너무||科 羅 哪 內 gen 諾 木",
          "무거운 이 마음이 너를 힘들게 했구나||木 苟 屋n 依 媽 嗯m 依 諾 類 ㄏㄧm 得 ge 嘿 咕 哪",
          "조금은 물러설게 기다릴게||揪 金 嗯 木 羅 搜 ge gi 搭 里 ge",
          "네가 편하도록 멀리 서 있을게||內 嘎 片 哈 豆 羅 莫 里 搜 依 嗯 ge",
          "이리 애원하잖아||依 里 欸 Won 哈 贊 阿"
        ],
        [
          "혜야, 어찌 떠나려는 거야||hye 呀, 歐 機 豆 哪 柳 嫩 苟 呀",
          "안녕이란 그런 잔인한 말로||安 寧 依 蘭 科 龍 贊 因 韓 媽 羅",
          "떠나버리는 너를 원망하겠지||豆 哪 波 里 嫩 諾 類 Won 忙 哈 ge 機",
          "오, 제발, 가지 말아 혜야, 오오, 오오||歐, je 吧, 嘎 機 媽 阿 hye 呀, 歐 歐, 歐 歐"
        ],
        [
          "아예, 모른 채 살 것을||阿 耶, 莫 倫 che 撒 苟 嗯",
          "이렇게 미치도록 슬플 줄이야||依 羅 ge 米 七 豆 羅 私 普 揪 依 呀"
        ],
        [
          "혜야, 나를 떠나려는 거야||hye 呀, 哪 類 豆 哪 柳 嫩 苟 呀",
          "안녕이란 그런 잔인한 인사뿐이었던||安 寧 依 蘭 科 龍 贊 因 韓 因 撒 分 依 eot 東",
          "너를 원망하고 또 원망하겠지||諾 類 Won 忙 哈 溝 偷 Won 忙 哈 ge 機",
          "혜야, 제발, 오오, 가지 말아 혜야, 오오오오||hye 呀, je 吧, 歐 歐, 嘎 機 媽 阿 hye 呀, 歐 歐 歐 歐"
        ],
        [
          "음, 너, 너||嗯m, 諾, 諾",
          "가지 말아, 혜야, 우||嘎 機 媽 阿, hye 呀, 屋"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "four-seasons",
      "title": "눈을 감아보면 (Four Seasons)",
      "note": "1st Album < The SHINee World > 2008/08/28",
      "stanzas": [
        [
          "따스한 봄이 오면 햇살만큼||搭 私 韓 波m 依 歐 棉 嘿 撒 曼 科m",
          "해맑게 웃던 너를 생각해||嘿 mak ge 屋 東 諾 類 sen 嘎 嘿",
          "날씨가 포근하다며 밖으로 나가자며||哪 西 嘎 波 根 哈 搭 myeo 吧 嗯 羅 哪 嘎 價 myeo",
          "날 깨우곤 했지||哪 給 屋 宮 嘿 機",
          "하루 종일 더운 여름에도||哈 魯 中 依 豆 屋n yo 魯m 欸 豆",
          "내 곁에 늘 붙어 있던||內 gyu 欸 嫩 布 歐 依 東"
        ],
        [
          "내 이마에 맺힌 땀방울||內 依 媽 欸 maet ㄏㄧn ttam 幫 屋",
          "늘 닦아주던 니가 생각나||嫩 dak 阿 揪 東 妮 嘎 sen 嘎 哪",
          "널 기다릴게||諾 gi 搭 里 ge",
          "I'll wait for you (Until the end)||I'll wait for you (Until the end)",
          "기억할게 사계절에 숨어있는 니 모습||gi 歐 哈 ge 撒 gye 揪 欸 蘇m 歐 依 嫩 妮 莫 私",
          "눈을 감아보면 넌 어느새 곁에 있어||嫩 嗯 甘 阿 波 棉 弄 歐 嫩 se gyu 欸 依 歐",
          "I'll wait for you (변함없이 널 기다려)||I'll wait for you (邊 含 歐 依 諾 gi 搭 柳)",
          "기다릴게 사계절에 숨어있는 니 모습||gi 搭 里 ge 撒 gye 揪 欸 蘇m 歐 依 嫩 妮 莫 私",
          "눈을 감아보면 넌 어느새 곁에 있어||嫩 嗯 甘 阿 波 棉 弄 歐 嫩 se gyu 欸 依 歐"
        ],
        [
          "기억나||gi 歐 哪",
          "어느 가을 손을 잡고 걸었던 그 길||歐 嫩 嘎 嗯 松 嗯 價 溝 勾 eot 東 科 gi",
          "다시 생각나||搭 西 sen 嘎 哪",
          "노란 물든 낙엽을 함께||諾 蘭 木 登 哪 yo 嗯 含 ge",
          "하날 나누어 가진 기억이 나||哈 哪 哪 怒 歐 嘎 進 gi 歐 依 哪",
          "사계절 내내 같은걸||撒 gye 揪 內 內 嘎 嗯 勾",
          "아직 넌 내 안에 있는 걸||阿 機 弄 內 安 欸 依 嫩 勾",
          "추운 겨울바람 불때마다||秋 屋n gyu 屋 吧 朗 布 te 媽 搭",
          "니가 생각나 해마다||妮 嘎 sen 嘎 哪 嘿 媽 搭",
          "날마다 돌아올 거라는 희망 한 줌||哪 媽 搭 豆 阿 歐 苟 拉 嫩 ㄏㄧ 忙 韓 揪m",
          "아직까지 놓지 못했어 답답해 갑갑해||阿 機 嘎 機 諾 機 莫 嘿 歐 搭 搭 嘿 嘎 嘎 嘿",
          "But I could never let you go||But I could never let you go",
          "흰 눈 가득 내리던 하얀 겨울||ㄏㄧn 嫩 嘎 得 內 里 東 哈 yan gyu 屋",
          "수줍게 선물한 스웨터 속엔||蘇 揪 ge 森 木 韓 私 we 透 搜 en",
          "니 향기가 남아있어||妮 hyang gi 嘎 男 阿 依 歐",
          "So baby I wait||So baby I wait"
        ],
        [
          "I'll wait for you (Until the end)||I'll wait for you (Until the end)",
          "기억할게 사계절에 숨어있는 니 모습||gi 歐 哈 ge 撒 gye 揪 欸 蘇m 歐 依 嫩 妮 莫 私",
          "눈을 감아보면 넌 어느새 곁에 있어||嫩 嗯 甘 阿 波 棉 弄 歐 嫩 se gyu 欸 依 歐",
          "I'll wait for you (변함없이 널 기다려)||I'll wait for you (邊 含 歐 依 諾 gi 搭 柳)",
          "기다릴게 사계절에 숨어있는 니 모습||gi 搭 里 ge 撒 gye 揪 欸 蘇m 歐 依 嫩 妮 莫 私",
          "눈을 감아보면 넌 어느새 곁에 있어||嫩 嗯 甘 阿 波 棉 弄 歐 嫩 se gyu 欸 依 歐"
        ],
        [
          "너 떠나던 길을 돌아 내게 오고 있을거야||諾 豆 哪 東 gi 嗯 豆 阿 內 ge 歐 溝 依 嗯 苟 呀",
          "좀 늦은 첫눈처럼 뒤늦은 여름비처럼||中 嫩 嗯 抽 嫩 抽 羅m dwi 嫩 嗯 yo 魯m bi 抽 羅m",
          "So baby I…||So baby I…"
        ],
        [
          "I'll wait for you… wait for you… wait for you…||I'll wait for you… wait for you… wait for you…",
          "wait for you지나간 달력을 넘기듯 자연스레 널 기다려||wait for y o u 機 哪 甘 搭 柳 嗯 農 gi 得 價 永 私 咧 諾 gi 搭 柳"
        ],
        [
          "I'll wait for you (기다려 이렇게)||I'll wait for you (gi 搭 柳 依 羅 ge)",
          "기억할게 사계절에 숨어있는 니 모습||gi 歐 哈 ge 撒 gye 揪 欸 蘇m 歐 依 嫩 妮 莫 私",
          "맑은 공기처럼 나를 감싸주고 있어||mak 嗯 空 gi 抽 羅m 哪 類 甘 撒 揪 溝 依 歐",
          "I'll wait for you 기다릴게||I'll wait for you gi 搭 里 ge",
          "사계절을 기다리는 내 마음||撒 gye 揪 嗯 gi 搭 里 嫩 內 媽 嗯m",
          "푸른 나무처럼 언제나 이 자리에||普 倫 哪 木 抽 羅m 歐n je 哪 依 價 里 欸",
          "둘이 여기 널 어제 만난 것처럼||度 依 yo gi 諾 歐 je 曼 難 苟 抽 羅m",
          "처음 해준 그 약속처럼||抽 嗯m 嘿 準 科 呀 搜 抽 羅m",
          "언젠간 너를 마주칠 수 있겠지||歐n jen 甘 諾 類 媽 揪 七 蘇 依 ge 機",
          "다시 함께 할 수 있겠지||搭 西 含 ge 哈 蘇 依 ge 機",
          "언제든 흰 눈이 녹듯이||歐n je 登 ㄏㄧn 嫩 依 諾 得 依",
          "너의 마음 따스하게 내게 녹여줄게||諾 依 媽 嗯m 搭 私 哈 ge 內 ge 諾 yo 揪 ge",
          "넌 그냥 내 곁에서 꿈을 꾸면||弄 科 nyang 內 gyu 欸 搜 空 嗯 kku 棉",
          "We together you & I forever||We together you & I forever"
        ],
        [
          "Uh this is my love story||Uh this is my love story",
          "A true sad story listen||A true sad story listen"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "in-my-room-unplugged-remix",
      "title": "In My Room (Unplugged Remix)",
      "note": "1st Album < The SHINee World > 2008/08/28",
      "stanzas": [
        [
          "잠들지 않는 밤에||站 得 機 安 嫩 版m 欸",
          "눈을 감아 그녀를 떠올린다||嫩 嗯 甘 阿 科 紐 類 豆 歐 林 搭",
          "아무것도 몰랐던 내가 너무 미워서||阿 木 苟 豆 莫 rat 東 內 嘎 諾 木 米 我 搜",
          "불을 키고 방을 둘러본다||布 嗯 ki 溝 幫 嗯 度 羅 本 搭",
          "희미하게 밝아오는 두 눈이 멈춘 곳||ㄏㄧ 米 哈 ge bak 阿 歐 嫩 度 嫩 依 莫m 春 勾",
          "버리지 못했던 생일선물 그리고 너 그 모든 것||波 里 機 莫 嘿 東 sen 依 森 木 科 里 溝 諾 科 莫 登 苟"
        ],
        [
          "Cause you were my sun, the moon||Cause you were my sun, the moon",
          "내 전부였던 너||內 全 布 yeot 東 諾",
          "내 방에 있는 모든 것들이 널 그리워하나봐||內 幫 欸 依 嫩 莫 登 苟 得 依 諾 科 里 我 哈 哪 吧",
          "널 위해 찾다 지쳐서 널 잠시 잊어도||諾 wi 嘿 擦 搭 機 chyeo 搜 諾 站 西 it 歐 豆",
          "숨겨놓은 우리의 추억이||蘇m gyu 諾 嗯 屋 里 依 秋 歐 依",
          "가득 남아 cause you′re still in my room||嘎 得 男 阿 cause you′re still in my room"
        ],
        [
          "삶이라는 바다를 헤매다 잃어버렸던 꿈들이||撒m 依 拉 嫩 吧 搭 類 嘿 妹 搭 依 歐 波 ryeot 東 空 得 依",
          "구석구석 녹아있는 책상서랍||咕 搜 咕 搜 諾 阿 依 嫩 che 商 搜 拉",
          "그 속에 숨겨놓고 있던 너||科 搜 欸 蘇m gyu 諾 溝 依 東 諾",
          "먼지 쌓인 상자 속엔 바래진 사진과||蒙 機 ssat 因 商 價 搜 en 吧 咧 進 撒 進 瓜",
          "어린 맘이 담긴 편지들 그리고 너 그 모든 것||歐 林 媽m 依 淡 gin 片 機 得 科 里 溝 諾 科 莫 登 苟"
        ],
        [
          "Cause you were my sun, the moon||Cause you were my sun, the moon",
          "내 전부였던 너||內 全 布 yeot 東 諾",
          "내 방에 있는 모든 것들이 널 그리워하나봐||內 幫 欸 依 嫩 莫 登 苟 得 依 諾 科 里 我 哈 哪 吧",
          "널 위해 찾다 지쳐서 널 잠시 잊어도||諾 wi 嘿 擦 搭 機 chyeo 搜 諾 站 西 it 歐 豆",
          "숨겨놓은 우리의 추억이||蘇m gyu 諾 嗯 屋 里 依 秋 歐 依",
          "가득 남아 cause you're still in my room||嘎 得 男 阿 cause you're still in my room"
        ],
        [
          "버리고 또 버려도 기억은||波 里 溝 偷 波 柳 豆 gi 歐 嗯",
          "너를 다시 불러 놓고||諾 類 搭 西 布 羅 諾 溝",
          "내 앞에 앉아서 웃고 있는 너를||內 阿 欸 安 阿 搜 屋 溝 依 嫩 諾 類",
          "이곳에 가두려 하는데||依 勾 欸 嘎 度 柳 哈 嫩 de"
        ],
        [
          "Cause you were my sun, the moon||Cause you were my sun, the moon",
          "내 전부였던 너||內 全 布 yeot 東 諾",
          "내 방에 있는 모든 것들이 널 그리워하나봐||內 幫 欸 依 嫩 莫 登 苟 得 依 諾 科 里 我 哈 哪 吧",
          "널 위해 찾다 지쳐서 널 잠시 잊어도||諾 wi 嘿 擦 搭 機 chyeo 搜 諾 站 西 it 歐 豆",
          "숨겨놓은 우리의 추억이||蘇m gyu 諾 嗯 屋 里 依 秋 歐 依",
          "가득 남아 cause you′re still in my room||嘎 得 男 阿 cause you′re still in my room"
        ]
      ],
      "type": "lyrics"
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
          "쏟아 질듯 한 달빛 역시 어두워||搜搭 機得 韓 搭比 優西 波都wo",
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
          "Elastic, {elastic}, elastic, {elastic}||Elastic, {elastic}, elastic, {elastic}"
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
          "{Baby} (hey!) 내 가슴을 멈출 수 {Oh crazy} (hey!)||{Baby} (hey!) 內 嘎私m 莫秋 蘇 {Oh crazy} (hey!)",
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
          "{Baby} (hey!) 내 가슴을 멈출 수 {Oh crazy} (hey!)||{Baby} (hey!) 內 嘎私m 莫秋 蘇 {Oh crazy} (hey!)",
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
          "Elastic, {elastic}, elastic, {elastic}||Elastic, {elastic}, elastic, {elastic}"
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
          "SHINee's Back [SHINee's Back], SHINee's Back [SHINee's Back],||SHINee's Back [SHINee's Back], SHINee's Back [SHINee's Back],",
          "SHINee's Back {Back Back Back Back}||SHINee's Back {Back Back Back Back}"
        ],
        [
          "(1, 2, 3, 4, 5, 6, 7, 8 - 27초부터)||(1, 2, 3, 4, 5, 6, 7, 8 - 27秒開始)",
          "[이태민 이진기 김종현 김기범 최민호 셜록 빛나는 샤이니]||[李泰民 李珍基 金鐘鉉 金起範 崔珉豪 歇洛克 比那嫩 蝦依尼]"
        ],
        [
          "지금부터 all stop 어느 누구라 해도||機根布頭 all stop 歐呢 怒股拉 嘿豆",
          "이 현장을 벗어나선 안 돼 명백한 이 사건 속에 긴장하지 마||依 ㄏyon獎屋 波搜那搜 安 推 myong貝韓 依 撒苟 搜ge 金獎哈機 媽",
          "난 밀실 안에서 더 자유로워 이미||難 米西 安內搜 豆 價優囉wo 依米"
        ],
        [
          "너의 떨린 숨결 하나까지 놓치지 않아||諾耶 豆林 私gyo 哈那嘎機 諾起機 安阿",
          "은밀하게 노린 심장의 보석||嗯米哈ge 諾林 西獎耶 波搜",
          "너의 불안한 그 시선까지 꿰뚫었어 난||諾耶 布蘭韓 科 西搜嘎機 gwe都囉搜 難",
          "용의선상의 널 찾아냈어 난 {Freeze!}||用依搜尚耶 諾 洽價內搜 難 {Freeze!}"
        ],
        [
          "아무것도 모른단 얼굴로 넌||阿姆溝豆 莫魯丹 歐股囉 諾",
          "내 맘을 흔들어 기회를 노려||內 媽木 ㄏ恩都囉 起會魯 諾ryo",
          "두 개의 답 (두 개의 답)||都 ge耶 答 (都 ge耶 答)",
          "긴 밤 {불꽃처럼} 터져 Baby||金 吧m {布勾chyo龍} 頭jyo Baby"
        ],
        [
          "{Oh I'm curious yeah} 사진 속 네가 {순간 미소지어} 왜||{Oh I'm curious yeah} 撒珍 搜 內嘎 {私乾 米搜機歐} we",
          "Oh I'm so curious yeah [샤이니], I'm so curious yeah [샤이니]||Oh I'm so curious yeah [蝦依尼], I'm so curious yeah [蝦依尼]"
        ],
        [
          "하루에도 수백 번씩 널 떠올리다 떨쳐내다||哈魯欸豆 私貝 崩西 諾 豆歐李搭 豆chyo內搭",
          "내 머릿속을 채운 의문 네가 원한 것이 뭔가||內 莫李搜股 切運 依悶 內嘎 wo韓 溝西 悶嘎"
        ],
        [
          "소리도 없이 흘러 드는 이 순간이 내 맘에||搜李豆 歐西 ㄏ魯 都嫩 依 私乾依 內 媽梅",
          "소용돌이쳐||搜用豆李chyo"
        ],
        [
          "{Oh I'm curious yeah} 사진 속 네가 {순간 걸어나와} 왜||{Oh I'm curious yeah} 撒珍 搜 內嘎 {私乾 溝囉那哇} we",
          "Oh I'm so curious yeah [샤이니], I'm so curious yeah [샤이니]||Oh I'm so curious yeah [蝦依尼], I'm so curious yeah [蝦依尼]"
        ],
        [
          "지금 내 앞에 너는 실재하지 않아 분명 알지만 너를 심문하겠어||機根 內 阿pe 諾嫩 西傑哈機 安阿 布myong 阿機媽 諾魯 西悶哈ge搜",
          "내가 원한 대답 너는 알고 있어 네 입술이||內嘎 wo韓 ㄉㄟ答 諾嫩 阿溝 依搜 內 依私李",
          "빛났다 사라져 [빛나는 샤이니]||比那搭 撒拉jyo [比那嫩 蝦依尼]"
        ],
        [
          "어쩜 넌 이미 알았는지 모르지 내 마음은||歐jyo 諾 依米 阿拉嫩機 莫魯機 內 媽屋木",
          "애초부터 굳게 잠기지 않았었지 네게만은||欸chyo布頭 股ge 獎起機 安阿搜機 內ge媽嫩"
        ],
        [
          "범인은 이 안에 있어||波米嫩 依 安內 依搜",
          "아무도 나갈 수 없어||阿姆豆 那嘎 私 歐搜",
          "너와 나 어떤 누구도||諾哇 那 歐豆 怒股豆",
          "너의 모든 것들에 다||諾耶 莫都 苟都咧 搭",
          "증거를 난 발견했어||金溝魯 難 吧gyon嘿搜",
          "너를 꼭 찾아내겠어 (터져 Baby)||諾魯 勾 洽價內ge搜 (頭jyo Baby)"
        ],
        [
          "{Oh I'm curious yeah} 사진 속 네가 {순간 걸어나와} 왜||{Oh I'm curious yeah} 撒珍 搜 內嘎 {私乾 溝囉那哇} we",
          "Oh I'm so curious yeah [샤이니], I'm so curious yeah [샤이니]||Oh I'm so curious yeah [蝦依尼], I'm so curious yeah [蝦依尼]"
        ],
        [
          "Tonight SHINee's in the house wo ho||Tonight SHINee's in the house wo ho",
          "So give it up give it up give it up for SHINee [샤이니]||So give it up give it up give it up for SHINee [蝦依尼]",
          "Give it up give it up give it up for SHINee [샤이니]||Give it up give it up give it up for SHINee [蝦依尼]"
        ]
      ],
      "type": "fanchant"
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
          "낯선 그 얼굴로 다가왔던||那搜 科 歐股囉 搭嘎哇豆",
          "첫눈에 모든 걸 빼앗겼던||切怒內 莫都 苟 bbe阿gyo豆",
          "난 변해버렸어 넌 모두 바꿔버렸어||難 pyon嘿波ryo搜 諾 莫都 吧gwo波ryo搜",
          "오 {랄랄랄랄랄랄 랄랄랄라}||歐 {拉拉拉拉拉拉 拉拉拉拉}"
        ],
        [
          "(1, 2) [샤이니] (1, 2) [샤이니]||(1, 2) [蝦依尼] (1, 2) [蝦依尼]"
        ],
        [
          "복잡한 내 머리 속||布加判 內 莫李 搜",
          "어지럽게 흔들려도 [uh~uh~uh!]||歐機囉ge ㄏ恩都ryo豆 [uh~uh~uh!]",
          "그 틈 사이 딱 하나||科 特m 撒依 搭 哈那",
          "반짝거리는 건 바로 너 [uh~uh~uh!]||半價溝李嫩 苟 吧囉 諾 [uh~uh~uh!]"
        ],
        [
          "누굴 위해 {사는지} 뭐를 위해 {가는지}||怒股 威嘿 {撒嫩機} mo魯 威嘿 {嘎嫩機}",
          "너무 선명한 너무 확실한 그런 {콘트롤}||諾姆 搜myong韓 諾姆 hwak西韓 科龍 {Control}",
          "너만 알아줘 그것뿐이면 {돼}||諾媽 阿拉jwo 科苟布尼myon {推}",
          "미치도록 원했던 한 사람 {너}||米起豆囉 wo嘿豆 韓 撒拉m {諾}"
        ],
        [
          "Can't get you out of my head||Can't get you out of my head",
          "널 원해||諾 wo嘿",
          "천 번을 생각해봐도 그래||切 崩屋 seng嘎ke吧豆 科咧",
          "마지막의 끝에 누가 널 지키는지 봐||媽機媽k耶 科ㄉㄟ 怒嘎 諾 機起嫩機 吧",
          "오 {랄랄랄랄랄랄 랄랄랄라}||歐 {拉拉拉拉拉拉 拉拉拉拉}"
        ],
        [
          "(1, 2) [샤이니] (1, 2) [샤이니]||(1, 2) [蝦依尼] (1, 2) [蝦依尼]"
        ],
        [
          "머린 차가워져 가슴은 더욱 뜨거워져 [uh~uh~uh!]||莫林 洽嘎wojyo 嘎私木 豆屋 都溝wojyo [uh~uh~uh!]",
          "시계 태엽 돌아가듯 끝은 정해져 있어 [uh~uh~uh!]||西gye ㄉㄟyo 豆拉嘎都 科疼 jong嘿jyo 依搜 [uh~uh~uh!]"
        ],
        [
          "누굴 위해 {사는지} 뭐를 위해 {가는지}||怒股 威嘿 {撒嫩機} mo魯 威嘿 {嘎嫩機}",
          "너무 선명한 너무 확실한 그런 {콘트롤}||諾姆 搜myong韓 諾姆 hwak西韓 科龍 {Control}",
          "너만 알아줘 그것뿐이면 {돼}||諾媽 阿拉jwo 科苟布尼myon {推}",
          "미치도록 원했던 한 사람 {너}||米起豆囉 wo嘿豆 韓 撒拉m {諾}"
        ],
        [
          "Can't get you out of my head||Can't get you out of my head",
          "널 원해||諾 wo嘿",
          "천 번을 생각해봐도 그래||切 崩屋 seng嘎ke吧豆 科咧",
          "마지막의 끝에 누가 널 지키는지 봐||媽機媽k耶 科ㄉㄟ 怒嘎 諾 機起嫩機 吧",
          "오 {랄랄랄랄랄랄 랄랄랄라}||歐 {拉拉拉拉拉拉 拉拉拉拉}"
        ],
        [
          "[이진기 김종현 김기범 최민호 이태민 빛나는 샤/이/니]||[李珍基 金鐘鉉 金起範 崔珉豪 李泰民 比那嫩 蝦/依/尼]"
        ],
        [
          "어두운 거리에 불이 켜져 오고||歐都屋 溝李欸 布李 kyo jyo 歐溝",
          "다시 너를 찾아 헤매고 있어||搭西 諾魯 洽價 嘿梅溝 依搜",
          "낯선 어둠만 손에 남아있어||那搜 歐都m媽 搜內 那媽依搜"
        ],
        [
          "내 눈을 스쳐 간 뒷모습에||內 怒怒 私chyo 乾 推莫私貝",
          "다음이란 기약 없는 말 뿐||搭屋米蘭 起ya 歐嫩 媽 布",
          "앞뒤가 다른 모습에도 가급적||阿推嘎 搭魯 莫私貝豆 嘎科jok",
          "증오에 취해 시선 고정||金歐欸 chui嘿 西搜 溝jong",
          "폭풍 속을 마주치는 너에게 맞춰||波普m 搜股 媽主起嫩 諾欸ge 媽chwo",
          "본능이 시키는 대로 널 찾아||崩嫩依 西起嫩 ㄉㄟ囉 諾 洽價"
        ],
        [
          "낯선 그 얼굴로 다가왔던||那搜 科 歐股囉 搭嘎哇豆",
          "첫눈에 모든걸 빼앗겼던||切怒內 莫都苟 bbe阿gyo豆",
          "난 변해버렸어 넌 모두 바꿔버렸어||難 pyon嘿波ryo搜 諾 莫都 吧gwo波ryo搜",
          "오 {랄랄랄랄랄랄 랄랄랄라}||歐 {拉拉拉拉拉拉 拉拉拉拉}"
        ],
        [
          "Can't get you out of my head||Can't get you out of my head",
          "널 원해||諾 wo嘿",
          "천 번을 생각해봐도 그래||切 崩屋 seng嘎ke吧豆 科咧",
          "마지막의 끝에 누가 널 지키는지 봐||媽機媽k耶 科ㄉㄟ 怒嘎 諾 機起嫩機 吧",
          "오 {랄랄랄랄랄랄 랄랄랄라}||歐 {拉拉拉拉拉拉 拉拉拉拉}"
        ],
        [
          "(1, 2) [샤이니] (1, 2) [샤이니]||(1, 2) [蝦依尼] (1, 2) [蝦依尼]"
        ],
        [
          "낯선 그 얼굴이 더 이상||那搜 科 歐股李 豆 依尚",
          "낯설지 않아져 [uh~uh~uh!]||那搜機 安阿jyo [uh~uh~uh!]"
        ]
      ],
      "type": "fanchant"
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
          "(1, 2) [이진기 김종현 김기범 이태민 최민호]||(1, 2) [李珍基 金鐘鉉 金起範 李泰民 崔珉豪]"
        ],
        [
          "SHINee's Back||SHINee's Back",
          "어디서부터 시작됐는지 그게 중요한 게 아냐||歐低搜布頭 西加推嫩機 科ge 中要韓 ge 阿nya",
          "지금 내 눈엔 너무 완벽한 네 모습만 보이는 걸||機根 內 怒嫩 諾姆 完pyo韓 內 莫私媽 波依嫩 苟",
          "회색 빛 이 세상에 네 입술만 붉게 빛나||會se 比 依 塞尚欸 內 依私媽 布ge 比那",
          "입을 맞추려던 그 순간 또 꿈에서 깨네 에||依布 媽秋ryo豆 科 私乾 豆 古梅搜 gge內 欸"
        ],
        [
          "아직도 네 얼굴이 이렇게 생생한데||阿機豆 內 歐股李 依囉ke seng seng韓ㄉㄟ",
          "잡았던 손의 온기가 이렇게 따스한데||價吧豆 搜內 翁起嘎 依囉ke 搭私韓ㄉㄟ",
          "밤이면 내게 다가와 아침이 되면 사라져||吧米myon 內ge 搭嘎哇 阿起米 推myon 撒拉jyo",
          "매일 이렇게 똑같이 너를 보낼 순 없는데||梅依 依囉ke 豆嘎起 諾魯 波內 私 歐嫩ㄉㄟ"
        ],
        [
          "{Baby} 모두 꿈인 걸 알지만||{Baby} 莫都 古米 苟 阿機媽",
          "{Baby} 오 제발 날 떠나지 말아||{Baby} 歐 傑吧 那 豆那機 媽拉"
        ],
        [
          "{Dream Girl} 손에 잡힐 듯 잡히지 않는||{Dream Girl} 搜內 價皮 都 價皮機 安嫩",
          "{Dream Girl} 매일 밤 이렇게 널 기다려||{Dream Girl} 梅依 吧m 依囉ke 諾 起搭ryo",
          "Dream Girl 달콤히 사랑을 속삭이고||Dream Girl 搭口m希 撒拉屋 搜撒起溝",
          "아침이 되면 사라질 {Dream Girl}||阿起米 推myon 撒拉機 {Dream Girl}"
        ],
        [
          "잠깐만 멈춰서 이건 꿈이 {아닌데}||獎乾媽 莫m chwo搜 依苟 古米 {阿尼ㄉㄟ}",
          "눈부신 그 미소 이건 네가 {확실해}||怒布西 科 米搜 依苟 內嘎 {hwak西嘿}",
          "심장이 날 시켜 몰래 너를 {따라가}||西獎依 那 西kyo 莫咧 諾魯 {搭拉嘎}",
          "코너를 돈 순간 꿈처럼 넌 {사라져} Oh||口諾魯 豆 私乾 古chyo龍 諾 {撒拉jyo} Oh"
        ],
        [
          "꿈 속의 네 얼굴이 매일 밤 똑같은데||古 搜k耶 內 歐股李 梅依 吧m 豆嘎疼ㄉㄟ",
          "좀 더 가까워질 때도 이젠 된 것 같은데||終 豆 嘎嘎wo機 ㄉㄟ豆 依jen 推 苟 嘎疼ㄉㄟ",
          "살짝 미소만 흘리고 그대로 너는 사라져||撒價 米搜媽 ㄏ李溝 科ㄉㄟ囉 諾嫩 撒拉jyo",
          "매일 이렇게 똑같이 너를 보낼 순 없는데||梅依 依囉ke 豆嘎起 諾魯 波內 私 歐嫩ㄉㄟ"
        ],
        [
          "{Baby} 모두 꿈인 걸 알지만||{Baby} 莫都 古米 苟 阿機媽",
          "{Baby} 오 제발 날 떠나지 말아||{Baby} 歐 傑吧 那 豆那機 媽拉"
        ],
        [
          "{Dream Girl} 손에 잡힐 듯 잡히지 않는||{Dream Girl} 搜內 價皮 都 價皮機 安嫩",
          "{Dream Girl} 매일 밤 이렇게 널 기다려||{Dream Girl} 梅依 吧m 依囉ke 諾 起搭ryo",
          "Dream Girl 달콤히 사랑을 속삭이고||Dream Girl 搭口m希 撒拉屋 搜撒起溝",
          "아침이 되면 사라질 {Dream Girl}||阿起米 推myon 撒拉機 {Dream Girl}"
        ],
        [
          "너 없는 하루가 두려워 내일이면 또 잊겠지만||諾 歐嫩 哈魯嘎 都ryowo 內依李myon 豆 依ge機媽",
          "애타게 붙잡아봐도 아무런 약속 없이 넌 내 곁을 떠나||欸他ge 布價吧吧豆 阿姆龍 ya搜 歐西 諾 內 gyo特 豆那"
        ],
        [
          "그대 눈빛 그대 입술 보는 느낌 You're so beautiful||科ㄉㄟ 怒比 科ㄉㄟ 依私 波嫩 嫩起m You're so beautiful",
          "한 순간도 네게 눈을 뗄 수 없어||韓 私乾豆 內ge 怒怒 ㄉㄟ 私 歐搜",
          "그 어떤 표현도 너한테는 뺄 수 없어||科 歐豆 pyo hyon豆 諾韓ㄉㄟ嫩 bbe 私 歐搜",
          "머리부터 발끝까지 그댄 One and only girl||莫李布頭 吧科嘎機 科ㄉㄟ One and only girl",
          "하나부터 백까지 부드럽게 대하지||哈那布頭 貝嘎機 布都囉ge ㄉㄟ哈機",
          "그대가 날 택하는 날에 이 세상은 Stop (Ohohoh~)||科ㄉㄟ嘎 那 ㄉㄟ嘎嫩 那咧 依 塞尚屋 Stop (Ohohoh~)",
          "You're my world||You're my world"
        ],
        [
          "{Dream Girl} 손에 잡힐 듯 잡히지 않는||{Dream Girl} 搜內 價皮 都 價皮機 安嫩",
          "{Dream Girl} 매일 밤 이렇게 널 기다려||{Dream Girl} 梅依 吧m 依囉ke 諾 起搭ryo",
          "Dream Girl 달콤히 사랑을 속삭이고 (사랑을 속삭여~)||Dream Girl 搭口m希 撒拉屋 搜撒起溝 (撒拉屋 搜撒gyo~)",
          "아침이 되면 사라질 Dream Girl||阿起米 推myon 撒拉機 Dream Girl"
        ],
        [
          "Dream Girl 손에 잡힐 듯 잡히지 않는||Dream Girl 搜內 價皮 都 價皮機 安嫩",
          "Dream Girl 매일 밤 이렇게 널 기다려||Dream Girl 梅依 吧m 依囉ke 諾 起搭ryo",
          "Dream Girl 우리의 사랑을 기억하고||Dream Girl 屋李耶 撒拉屋 起歐哈溝",
          "밤이 깊으면 찾아올 {Dream Girl}||吧米 起普myon 洽價歐 {Dream Girl}"
        ]
      ],
      "type": "fanchant"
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
          "(1, 2, 3, 4, 5, 6, 7) [이진기 김종현 김기범 최민호 이태민 빛나는 샤/이/니]||(1, 2, 3, 4, 5, 6, 7) [李珍基 金鐘鉉 金起範 崔珉豪 李泰民 比那嫩 蝦/依/尼]"
        ],
        [
          "날 놓지 않는 눈빛이 있어||那 諾起 安嫩 怒比起 依搜",
          "눈물이 살짝 맺혀 아름다워 Your Eyes||怒姆李 撒價 梅chyo 阿魯m搭wo Your Eyes"
        ],
        [
          "그 두 눈 속엔 슬픔도 있어||科 都 怒 搜gen 私普m豆 依搜",
          "그게 뭔지 다 알고 싶어||科ge mo機 搭 阿溝 西波",
          "너의 모든 걸 감싸 안을게||諾耶 莫都 苟 乾撒 阿嫩ge",
          "입술이 닿는 이 순간||依私李 搭嫩 依 私乾"
        ],
        [
          "{아름다워}||{阿魯m搭wo}",
          "네 상처까지도 나에게 줘||內 尚chyo嘎機豆 那欸ge jwo",
          "{아름다워}||{阿魯m搭wo}",
          "너의 그 존재가 아름다워 Girl||諾耶 科 終傑嘎 阿魯m搭wo Girl"
        ],
        [
          "너를 모두 안을게||諾魯 莫都 阿嫩ge",
          "너의 모든 걸 모든 걸||諾耶 莫都 苟 莫都 苟",
          "내가 감싸 안을게||內嘎 乾撒 阿嫩ge",
          "너의 모든 걸 You're my Girl||諾耶 莫都 苟 You're my Girl"
        ],
        [
          "알아 어색하단 걸||阿拉 歐塞哈丹 苟",
          "가까이 더 다가와줘||嘎嘎依 豆 搭嘎哇jwo",
          "내 귓가에 다 속삭여줘||內 gui嘎欸 搭 搜撒gyojwo",
          "너의 얘길 들을게||諾耶 耶起 都魯ge"
        ],
        [
          "{아름다워}||{阿魯m搭wo}",
          "네 상처까지도 나에게 줘||內 尚chyo嘎機豆 那欸ge jwo",
          "넌 {아름다워}||諾 {阿魯m搭wo}",
          "내 품에 안기면 다 괜찮아져||內 普梅 安起myon 搭 gwen恰那jyo",
          "{아름다워}||{阿魯m搭wo}",
          "널 안고 싶은 걸 나에게 와줘||諾 安溝 西普 苟 那欸ge 哇jwo",
          "{아름다워}||{阿魯m搭wo}",
          "너의 그 존재가 아름다워 Girl||諾耶 科 終傑嘎 阿魯m搭wo Girl"
        ],
        [
          "내 맘 가장자리까지||內 媽 嘎獎價李嘎機",
          "행복의 물결이 끝없이 안겨||hen波k耶 姆gyo李 科豆西 安gyo",
          "그대 미소 마주 하면||科ㄉㄟ 米搜 媽主 哈myon",
          "한없이 감격해 놀라운 축복해||韓歐西 乾gyo嘿 諾拉屋 秋波嘿",
          "존재만으로는 보여주긴 부족해||終傑媽嫩囉嫩 波yojwo起 布jo嘿",
          "달콤한 열망 수줍은 숨결||搭口m韓 yo媽 私主奔 私gyo",
          "서로를 향하던 미세한 움직임에도||搜囉魯 hyang哈豆 米塞韓 翁機起梅豆",
          "넌 {아름다워}||諾 {阿魯m搭wo}"
        ],
        [
          "I can listen to you girl||I can listen to you girl",
          "너의 모든 걸 모든 걸||諾耶 莫都 苟 莫都 苟",
          "너를 감싸 안을게||諾魯 乾撒 阿嫩ge",
          "너의 모든 걸 You're my girl||諾耶 莫都 苟 You're my girl"
        ],
        [
          "{아름다워}||{阿魯m搭wo}",
          "네 상처까지도 나에게 줘||內 尚chyo嘎機豆 那欸ge jwo",
          "{아름다워}||{阿魯m搭wo}",
          "내 품에 안기면 다 괜찮아져||內 普梅 安起myon 搭 gwen恰那jyo"
        ],
        [
          "I can listen to you girl||I can listen to you girl",
          "너의 모든 걸 모든 걸||諾耶 莫都 苟 莫都 苟",
          "너를 감싸 안을게||諾魯 乾撒 阿嫩ge",
          "너의 모든 걸 You're my girl||諾耶 莫都 苟 You're my girl",
          "너의 그 존재가 아름다워||諾耶 科 終傑嘎 阿魯m搭wo"
        ]
      ],
      "type": "fanchant"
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
          "SHINee Oh~~~ [이진기 김종현 김기범 최민호 이태민 빛나는 샤/이/니]||SHINee Oh~~~ [李珍基 金鐘鉉 金起範 崔珉豪 李泰民 比那嫩 蝦/依/尼]"
        ],
        [
          "자정 막 지난 새벽||價jong 媽 機那 塞byo",
          "진흙 속 눈 뜬 무언가||真ㄏ 搜 怒 都 姆歐嘎",
          "모두 나를 무서워했지||莫都 那魯 姆搜wo嘿機",
          "앞으로 뻗은 두 팔||阿普囉 bbo疼 都 怕",
          "난 살아있는 워킹데드||難 撒拉依嫩 wo起ㄉㄟ都",
          "그 숨은 차가웠지||科 私木 洽嘎wo機"
        ],
        [
          "숨 쉬는 게 지겨워질 쯤||私m 須嫩 ge 機gyowo機 jjeum",
          "그 때 {그대 발견}||科 ㄉㄟ {科ㄉㄟ 吧gyon}",
          "So shocked||So shocked"
        ],
        [
          "{Why So Serious}||{Why So Serious}",
          "로미오와 줄리엣||囉米歐哇 朱李欸",
          "슬픈 러브스토리가 아 아니야||私普 囉布私豆李嘎 阿 阿尼ya",
          "다 잘 될 거야||搭 價 推 溝ya",
          "결국 해피 엔딩을 아는||gyo股 嘿皮 en丁屋 阿嫩",
          "넌 연애소설 매니악||諾 yon欸搜搜 梅尼阿"
        ],
        [
          "먼지만 풀썩대던 심장||mo機媽 普搜ㄉㄟ豆 西獎",
          "엔진을 Re New||en機怒 Re New",
          "핏기 없던 나의 입술이||皮起 歐豆 那耶 依私李",
          "다시 {붉은 컬러 루즈}||搭西 {布根 扣囉 魯主}"
        ],
        [
          "Baby 날 어떻게 생각해||Baby 那 歐豆ke seng嘎ke",
          "Baby 어떻게 생각해||Baby 歐豆ke seng嘎ke",
          "난 무섭지 않아요||難 姆搜機 阿那yo",
          "So {get in get in}||So {get in get in}"
        ],
        [
          "이 긴 어둠이 언제부터였는지||依 金 歐都米 歐傑布頭yo嫩機",
          "기억도 안 나네 대충 백 년 전||起歐豆 安 那內 ㄉㄟ秋 貝 nyon jon",
          "그냥 그댈 본 날부터 시작이다||科냥 科ㄉㄟ 波 那布頭 西加依搭",
          "이제부턴 그게 더 중요하니까||依傑布頭 科ge 豆 中요哈尼嘎"
        ],
        [
          "이런 좀비 영화||依龍 終比 yonghwa",
          "어디서 본 것 같은데||歐低搜 波 苟 嘎疼ㄉㄟ",
          "Oh no 이건 특별해||Oh no 依苟 特byo嘿"
        ],
        [
          "비틀대는 걸음으로 걷자||比疼ㄉㄟ嫩 溝魯m屋囉 苟價",
          "그게 우리 {사랑 방식}||科ge 屋李 {撒拉 邦西}"
        ],
        [
          "{Why So Serious}||{Why So Serious}",
          "로미오와 줄리엣||囉米歐哇 朱李欸",
          "슬픈 러브스토리가 아 아니야||私普 囉布私豆李嘎 阿 阿尼ya",
          "다 잘 될 거야||搭 價 推 溝ya",
          "결국 해피 엔딩을 아는||gyo股 嘿皮 en丁屋 阿嫩",
          "넌 연애소설 매니악||諾 yon欸搜搜 梅尼阿"
        ],
        [
          "먼지만 풀썩대던 심장||mo機媽 普搜ㄉㄟ豆 西獎",
          "엔진을 Re New||en機怒 Re New",
          "핏기 없던 나의 입술이||皮起 歐豆 那耶 依私李",
          "다시 {붉은 컬러 루즈}||搭西 {布根 扣囉 魯主}"
        ],
        [
          "Baby 날 어떻게 생각해||Baby 那 歐豆ke seng嘎ke",
          "Baby 어떻게 생각해||Baby 歐豆ke seng嘎ke",
          "{우린 다르지 않아}||{屋林 搭魯機 阿那}",
          "벌써 닮아가고 있는걸||波搜 搭媽嘎溝 依嫩苟"
        ],
        [
          "해 지면 나와 거리를||嘿 機myon 那哇 溝李魯",
          "허우적대며 헤매||吼屋jokㄉㄟmyo 嘿梅",
          "뇌 따윈 없이 보이겠지만||nwe 搭溫 歐西 波依ge機媽",
          "다들 고민 있겠지||搭都 溝米 依ge機",
          "See 휴머니즘 그런 거 몰라||See hyu mo尼金 科龍 溝 莫拉",
          "그냥 널 사랑하게 돼||科냥 諾 撒拉哈ge 推",
          "내 피는 다시 뜨거워져||內 皮嫩 搭西 都溝wojyo",
          "그 모든 이유는 그대 {Come on}||科 莫都 依屋嫩 科ㄉㄟ {Come on}"
        ],
        [
          "다음 씬의 클라이막스 막 시작 돼||搭屋 西耶 科拉依媽私 媽 西加 推",
          "이 음악이 더욱 더 커지면||依 ㄜ馬起 豆屋 豆 口機myon",
          "우린 살아있어 Tonight||屋林 撒拉依搜 Tonight"
        ],
        [
          "{Why So Serious}||{Why So Serious}",
          "로미오와 줄리엣||囉米歐哇 朱李欸",
          "슬픈 러브스토리가 아 아니야||私普 囉布私豆李嘎 阿 阿尼ya",
          "다 잘 될 거야||搭 價 推 溝ya",
          "결국 해피 엔딩을 아는||gyo股 嘿皮 en丁屋 阿嫩",
          "넌 연애소설 매니악||諾 yon欸搜搜 梅尼阿"
        ],
        [
          "먼지만 풀썩대던 심장||mo機媽 普搜ㄉㄟ豆 西獎",
          "엔진을 Re New||en機怒 Re New",
          "핏기 없던 나의 입술이||皮起 歐豆 那耶 依私李",
          "다시 {붉은 컬러 루즈}||搭西 {布根 扣囉 魯主}"
        ],
        [
          "Baby 날 어떻게 생각해||Baby 那 歐豆ke seng嘎ke",
          "Baby 어떻게 생각해||Baby 歐豆ke seng嘎ke",
          "{우린 다르지 않아}||{屋林 搭魯機 阿那}",
          "벌써 닮아가고 있는걸||波搜 搭媽嘎溝 依嫩苟"
        ]
      ],
      "type": "fanchant"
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
          "(Wow!)||(Wow!)",
          "Everybody Wake up [김기범] (Wake up) 해가 뜬다 [최민호 김종현]||Everybody Wake up [金起範] (Wake up) 嘿嘎 都搭 [崔珉豪 金鐘鉉]",
          "Everybody (1, 2) [이진기] 해가 뜬다 [이태민 샤이니]||Everybody (1, 2) [李珍基] 嘿嘎 都搭 [李泰民 蝦依尼]",
          "Everybody [샤이니 샤이니] Every-Everybody [샤이니 샤이니]||Everybody [蝦依尼 蝦依尼] Every-Everybody [蝦依尼 蝦依尼]",
          "Everybody {Everybody} Every-Everybody 잠든 이 밤을 깨워||Everybody {Everybody} Every-Everybody 獎疼 依 吧木 ggewo"
        ],
        [
          "늘 어른스런 가면 뒤에 가려져 있는||嫩 歐魯私龍 嘎myon 推欸 嘎ryojyo 依嫩",
          "소녀의 눈빛과 같은 반짝임 눈부셔||搜nyo耶 怒比gwa 嘎疼 半價起 怒布syo",
          "한 번쯤 철없이 굴고 싶었을 걸||韓 崩m cho歐西 股溝 西波私 苟",
          "네 가슴 안에 사는 너를 닮은 그 애처럼||內 嘎私 安內 撒嫩 諾魯 搭木 科 欸chyo龍"
        ],
        [
          "이 밤의 틈새를 파고 든 순간||依 吧梅 特塞魯 怕溝 都 私乾",
          "처음 듣는 리듬이 널 찾아 간 시간||chyo屋 都嫩 李疼米 諾 洽價 乾 西乾",
          "난 마치 피리 부는 사내처럼||難 媽起 皮李 布嫩 撒內chyo龍",
          "넌 마치 꿈을 꾸는 아이처럼||諾 媽起 古木 古嫩 阿依chyo龍",
          "자 모두 함께 나를 따라 발을 맞춰 (1, 2, 3) [Oh!]||價 莫都 漢ge 那魯 搭拉 吧魯 媽chwo (1, 2, 3) [Oh!]"
        ],
        [
          "Everybody {Everybody} Every-Everybody 네 맘을 흔들어||Everybody {Everybody} Every-Everybody 內 媽木 ㄏ恩都囉",
          "Everybody [샤이니 샤이니] Every-Everybody [샤이니 샤이니]||Everybody [蝦依尼 蝦依尼] Every-Everybody [蝦依尼 蝦依尼]",
          "Everybody {Everybody} Every-Everybody 잠든 이 밤을 깨워||Everybody {Everybody} Every-Everybody 獎疼 依 吧木 ggewo"
        ],
        [
          "질서정연 할 이유는 없어||機搜jongyon 哈 依屋嫩 歐搜",
          "감출 수 없는 흥분에 휘파람을 불어||乾秋 私 歐嫩 ㄏ布內 hwi怕拉木 布囉",
          "거리를 가득 채운 저마다의 빛||溝李魯 嘎都 切運 jyo媽搭耶 比",
          "계속 이어져 어디까지 갈지 나도 몰라||gye搜 依歐jyo 歐低嘎機 嘎機 那豆 莫拉"
        ],
        [
          "최면에 걸린 듯 움직일 그 때||chwe myon欸 溝林 都 翁機起 科 ㄉㄟ",
          "강렬한 멜로디 널 불러 낼 그 때||乾ryo韓 梅囉低 諾 布囉 內 科 ㄉㄟ",
          "난 마치 피리 부는 사내처럼||難 媽起 皮李 布嫩 撒內chyo龍",
          "넌 마치 자유로운 아이처럼||諾 媽起 價優囉屋 阿依chyo龍",
          "넌 누구보다 화려하게 아름다워 (1, 2, 3) [Oh!]||諾 怒股波搭 hwa ryo哈ge 阿魯m搭wo (1, 2, 3) [Oh!]"
        ],
        [
          "Everybody {Everybody} Every-Everybody 네 맘을 흔들어||Everybody {Everybody} Every-Everybody 內 媽木 ㄏ恩都囉",
          "Everybody [샤이니 샤이니] Every-Everybody [샤이니 샤이니]||Everybody [蝦依尼 蝦依尼] Every-Everybody [蝦依尼 蝦依尼]",
          "Everybody {Everybody} Every-Everybody 잠든 이 밤을 깨워||Everybody {Everybody} Every-Everybody 獎疼 依 吧木 ggewo"
        ],
        [
          "Yeah||Yeah",
          "Everybody Wake up {Wake up} 해가 뜬다 No one (No one)||Everybody Wake up {Wake up} 嘿嘎 都搭 No one (No one)",
          "Everybody Wake up {Wake up} 해가 뜬다 No one (No one)||Everybody Wake up {Wake up} 嘿嘎 都搭 No one (No one)",
          "Everybody Wake up {Wake up} 해가 뜬다 No one (No one)||Everybody Wake up {Wake up} 嘿嘎 都搭 No one (No one)"
        ],
        [
          "아침이 와 다시 어른의 지친 가면을 써||阿起米 哇 搭西 波魯耶 機七 嘎myo怒 搜",
          "우리만의 비밀스러운 밤을 간직한 채||屋李媽耶 比米私囉屋 吧木 乾機韓 切",
          "(Everybody Every-Everybody)||(Everybody Every-Everybody)",
          "잠든 이 밤을 깨워||獎疼 依 吧木 ggewo"
        ],
        [
          "Everybody {Everybody} Every-Everybody 네 맘을 흔들어||Everybody {Everybody} Every-Everybody 內 媽木 ㄏ恩都囉",
          "Everybody {Everybody} Every-Everybody 잠든 이 밤을 깨워||Everybody {Everybody} Every-Everybody 獎疼 依 吧木 ggewo",
          "Everybody Every-Everybody||Everybody Every-Everybody",
          "Everybody Everybody Every-Everybody 잠든 네 맘을 깨워||Everybody Everybody Every-Everybody 獎疼 內 媽木 ggewo"
        ],
        [
          "Everybody [샤이니 샤이니] Every-Everybody [샤이니 샤이니]||Everybody [蝦依尼 蝦依尼] Every-Everybody [蝦依尼 蝦依尼]",
          "Everybody Everybody||Everybody Everybody",
          "Every-Everybody 잠든 네 맘을 깨워||Every-Everybody 獎疼 內 媽木 ggewo"
        ],
        [
          "[이진기 김종현 김기범 최민호 이태민 샤이니 Everybody]||[李珍基 金鐘鉉 金起範 崔珉豪 李泰民 蝦依尼 Everybody]"
        ],
        [
          "Everybody {Wake up} (Wake up) 해가 뜬다||Everybody {Wake up} (Wake up) 嘿嘎 都搭",
          "Everybody {Wake up} (Wake up)||Everybody {Wake up} (Wake up)"
        ]
      ],
      "type": "fanchant"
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
          "My eyes were looking for you So I find you||My eyes were looking for you So I find you",
          "Well I know you're there||Well I know you're there",
          "{Show me your eyes Don't hide}||{Show me your eyes Don't hide}"
        ],
        [
          "어쩐지 넌 좀 뭔가 달랐어||歐jyon機 諾 終 mo嘎 搭拉搜",
          "(내가 넌) 이럴 줄 알았어||(內嘎 諾) 依囉 朱 阿拉搜",
          "남들관 다른 좀 특별한 뭔가를||難都gwan 搭魯 終 特byo韓 mo嘎魯",
          "분명 넌 갖고 있을 줄 알았어||布myong 諾 嘎溝 依私 朱 阿拉搜"
        ],
        [
          "Hey 뻔한 소리 같지만 {잠깐만 날 봐} 봐 겁먹지마||Hey bbe韓 搜李 嘎機媽 {獎乾媽 那 吧} 吧 溝mo機媽",
          "알아 알아 넌 방어적 태도 (취해)||阿拉 阿拉 諾 邦歐jok ㄉㄟ豆 (chui嘿)",
          "이해해 당연해 어찌 날 믿겠어||依嘿嘿 湯yon嘿 歐機 那 米ge搜",
          "오묘해 너의 눈빛이 또 네 눈동자||歐myo嘿 諾耶 怒比起 豆 內 怒東價",
          "(오묘해 너의 눈빛이 또 네 눈동자)||(歐myo嘿 諾耶 怒比起 豆 內 怒東價)",
          "오해 말아 {매력적이야}||歐嘿 媽拉 {梅ryok jok依ya}",
          "결국 이 곳 모든 시선 독차지 한 것도||gyo股 依 溝 莫都 西搜 豆洽機 韓 溝豆"
        ],
        [
          "Oh you [샤] My eyes on you [이] My eyes on you [니]||Oh you [蝦] My eyes on you [依] My eyes on you [尼]",
          "Odd-eyed It's you [Love]||Odd-eyed It's you [Love]",
          "좀 더 네 모습을 내게 보여줘 (줘 줘 줘) 숨기지 말아줘||終 豆 內 莫私布 內ge 波yojwo (jwo jwo jwo) 私m起機 媽拉jwo",
          "My eyes on you Odd-eyed It's you [샤이니]||My eyes on you Odd-eyed It's you [蝦依尼]"
        ],
        [
          "알듯 말듯 해 비밀이 가득해||阿都 媽都 嘿 比米李 嘎都嘿",
          "눈에 보이는 걸로 판단하기엔||怒內 波依嫩 苟囉 潘丹哈起en",
          "무린 듯 해 짐작하기엔 (무린 듯 해 짐작하기엔)||姆林 都 嘿 機m價哈起en (姆林 都 嘿 機m價哈起en)",
          "반전 있는 스릴러 같아||班jon 依嫩 私李囉 嘎他",
          "신 스틸러 같이 (Yeah) {있으면 피해 다들 널 피}한 이유||西 私提囉 嘎起 (Yeah) {依私myon 皮嘿 搭都 諾 皮}韓 依屋",
          "질투 시기 같은 거니까 외로워 마||機都 西起 嘎疼 溝尼嘎 we囉wo 媽"
        ],
        [
          "말 안 해도 돼 너의 두 눈이 (Yeah Yeah-yeah)||媽 安 嘿豆 推 諾耶 都 怒尼 (Yeah Yeah-yeah)",
          "이미 다 알려줬어 네 비밀 (이미 다 알려줬어 네 비밀)||依米 搭 阿ryojwo搜 內 比米 (依米 搭 阿ryojwo搜 內 比米)"
        ],
        [
          "천천히 고갤 (고갤) 들어 나와 눈 맞춰 줘 (줘)||切切希 溝ge (溝ge) 都囉 那哇 怒 媽chwo jwo (jwo)",
          "결국 이 곳 모든 시선 독차지한 것도||gyo股 依 溝 莫都 西搜 豆洽機韓 溝豆"
        ],
        [
          "Oh you [샤] My eyes on you [이] My eyes on you [니]||Oh you [蝦] My eyes on you [依] My eyes on you [尼]",
          "Odd-eyed It's you [Love]||Odd-eyed It's you [Love]",
          "좀 더 네 모습을 내게 보여줘 (줘 줘 줘) 숨기지 말아줘||終 豆 內 莫私布 內ge 波yojwo (jwo jwo jwo) 私m起機 媽拉jwo",
          "My eyes on you Odd-eyed It's you [샤이니]||My eyes on you Odd-eyed It's you [蝦依尼]"
        ],
        [
          "My-My-My eyes on you 튀는 듯||My-My-My eyes on you tui嫩 都",
          "은근한 너의 눈 난생 처음 본 Odd-eyed It's you||嗯根韓 諾耶 怒 難seng chyo屋 波 Odd-eyed It's you"
        ],
        [
          "숨길 필요 없어 떨림이 그대로 전해져도 돼 (My-My-My Hoo)||私m起 皮ryo 歐搜 豆李米 科ㄉㄟ囉 jen嘿jyo豆 推 (My-My-My Hoo)",
          "Eyes on you 튀는 듯 은근한 너의 눈||Eyes on you tui嫩 都 嗯根韓 諾耶 怒",
          "난생 처음 본 Odd-eyed It's you||難seng chyo屋 波 Odd-eyed It's you",
          "(My eyes on you Let me have a guess Uh Uh Uh More More Turn it up)||(My eyes on you Let me have a guess Uh Uh Uh More More Turn it up)"
        ],
        [
          "오 난 색다른 니 모습에 더 끌린 걸||歐 難 se搭魯 尼 莫私貝 豆 科林 苟"
        ],
        [
          "Oh you [샤] My eyes on you [이] My eyes on you [니]||Oh you [蝦] My eyes on you [依] My eyes on you [尼]",
          "Odd-eyed It's you [Love]||Odd-eyed It's you [Love]"
        ],
        [
          "My-My-My eyes on you 튀는 듯||My-My-My eyes on you tui嫩 都",
          "은근한 너의 눈 난생 처음 본 Odd-eyed It's you||嗯根韓 諾耶 怒 難seng chyo屋 波 Odd-eyed It's you"
        ],
        [
          "My-My-My-My-My eyes on you||My-My-My-My-My eyes on you",
          "My-My-My-Oh My (You-you-you)||My-My-My-Oh My (You-you-you)"
        ],
        [
          "My eyes on you 튀는 듯||My eyes on you tui嫩 都",
          "은근한 너의 눈 난생 처음 본 Odd-eyed It's you||嗯根韓 諾耶 怒 難seng chyo屋 波 Odd-eyed It's you"
        ],
        [
          "My-My-My-My-My eyes on you||My-My-My-My-My eyes on you",
          "My eyes on you Odd-eyed It's you (1, 2) [샤이니]||My eyes on you Odd-eyed It's you (1, 2) [蝦依尼]"
        ]
      ],
      "type": "fanchant"
    },
    {
      "id": "love-sick",
      "title": "Love Sick",
      "note": "4th Album < Odd > 2015/05/18",
      "stanzas": [
        [
          "넌 너무 예뻤지 알고는 있니 [샤이니]||諾 諾姆 耶bbo機 阿溝嫩 依尼 [蝦依尼]",
          "여전히 내 삶의 Everything [이진기]||yo jyo希 內 撒梅 Everything [李珍基]",
          "벌써 몇 년이야||波搜 myo nyon依ya",
          "동생 같다 내게 장난만 하던||東seng 嘎搭 內ge 獎那媽 哈豆",
          "네가 변해서||內嘎 pyon嘿搜",
          "이젠 내 여자가 됐어 [이태민]||依jen 內 yo價嘎 推搜 [李泰民]"
        ],
        [
          "닫혔던 너의 창에 그 긴 시간 틈에||搭chyo豆 諾耶 洽欸 科 金 西乾 特梅",
          "겨울 가고 봄이 와 [김기범]||gyo屋 嘎溝 波米 哇 [金起範]",
          "넌 꽃이야||諾 勾起ya",
          "초록빛 잎사귀 적셔온 빗물 [김종현]||chyo囉比 依撒gui jok syo歐 比姆 [金鐘鉉]",
          "널 마시고 느끼고 뭘 해도 목말라 [최민호]||諾 媽西溝 嫩起溝 mo 嘿豆 莫媽拉 [崔珉豪]"
        ],
        [
          "Woo baby I'm {Love sick girl}||Woo baby I'm {Love sick girl}",
          "왜지 여전히 널 보면 난 아파||we機 yo jyo希 諾 波myon 難 阿怕",
          "{사랑만} 깊어져 미쳤어||{撒拉媽} 起波jyo 米chyo搜",
          "I need a doctor||I need a doctor",
          "아니면 입술에 흘려줘||阿尼myon 依私咧 ㄏryojwo",
          "너란 달디단 그 시럽||諾蘭 搭低丹 科 西囉"
        ],
        [
          "아쉬워 어쩔 줄 모르던 내가 [샤이니]||阿須wo 歐jyo 朱 莫魯豆 內嘎 [蝦依尼]",
          "든든한 행복한 너의 남자 [김종현]||都都韓 hen波韓 諾耶 難價 [金鐘鉉]",
          "이상하지 근데 며칠 널 못 볼 땐||依尚哈機 根ㄉㄟ myo七 諾 莫 波 ㄉㄟ",
          "괜한 집착에 시달려||gwen韓 機洽ge 西搭ryo",
          "못나게 자꾸 약해져 [최민호]||莫那ge 價股 ya嘿jyo [崔珉豪]"
        ],
        [
          "다들 헤어질 거라 감당 못할 거라||搭都 嘿歐機 溝拉 乾湯 莫哈 溝拉",
          "우리 얘긴 늘 Issue [이진기]||屋李 耶起 嫩 Issue [李珍基]",
          "참 놀라워||洽 諾拉wo",
          "시간은 이리도 쏜살같은 걸 [이태민]||西乾屋 依李豆 搜撒嘎疼 苟 [李泰民]",
          "널 마시고 느끼고 뭘 해도 목말라 [김기범]||諾 媽西溝 嫩起溝 mo 嘿豆 莫媽拉 [金起範]"
        ],
        [
          "Woo baby I'm {Love sick girl}||Woo baby I'm {Love sick girl}",
          "왜지 여전히 널 보면 난 아파||we機 yo jyo希 諾 波myon 難 阿怕",
          "{사랑만} 깊어져 미쳤어||{撒拉媽} 起波jyo 米chyo搜",
          "I need a doctor||I need a doctor",
          "아니면 입술에 흘려줘||阿尼myon 依私咧 ㄏryojwo",
          "너란 달디단 그 시럽||諾蘭 搭低丹 科 西囉"
        ],
        [
          "You know I like it I love it||You know I like it I love it",
          "{반짝}하고 넌 빛났지||{半價}哈溝 諾 比那機",
          "가슴이 소리쳐 와 사랑하고 있어 [샤이니]||嘎私米 搜李chyo 哇 撒拉哈溝 依搜 [蝦依尼]"
        ],
        [
          "뭐를 생각하니 나만 보라 했지||mo魯 seng嘎哈尼 那媽 波拉 嘿機",
          "넌 행복해하기만 해||諾 hen波嘿哈起媽 嘿",
          "우리 많이 웃고 걸었던||屋李 媽尼 屋溝 溝囉豆",
          "추억과 꿈에 너무 따뜻해||秋歐gwa 古梅 諾姆 搭都嘿"
        ],
        [
          "Woo baby I'm {Love sick girl}||Woo baby I'm {Love sick girl}",
          "왜지 여전히 널 보면 난 아파||we機 yo jyo希 諾 波myon 難 阿怕",
          "{사랑만} 깊어져 미쳤어||{撒拉媽} 起波jyo 米chyo搜",
          "I need a doctor||I need a doctor",
          "아니면 입술에 흘려줘||阿尼myon 依私咧 ㄏryojwo",
          "너란 달디단 그 시럽||諾蘭 搭低丹 科 西囉"
        ],
        [
          "You know I like it I love it||You know I like it I love it",
          "{반짝}하고 넌 빛났지||{半價}哈溝 諾 比那機",
          "널 놓치지 않을래 사랑하고 있어 [샤이니]||諾 諾起機 阿嫩咧 撒拉哈溝 依搜 [蝦依尼]"
        ],
        [
          "Got me sick I'm sick I'm so good||Got me sick I'm sick I'm so good",
          "{반짝} 내 안에 빛나지||{半價} 內 安內 比那機",
          "너의 창에 영원할 시간에||諾耶 洽欸 yongwo哈 西乾欸"
        ]
      ],
      "type": "fanchant"
    },
    {
      "id": "view",
      "title": "View",
      "note": "4th Album < Odd > 2015/05/18",
      "type": "fanchant",
      "stanzas": [
        [
          "모두 할 말을 잃지 Like you||摸度 哈 媽勒 依機 Like you",
          "4차원 이상의 기적의 View||撒洽won 依商耶 起九ge View",
          "달콤히 찍어 문 빛의 퐁듀||搭扣米 機go 門 比切 pong dyu",
          "보이기 시작한 음의 색도||波依起 西價勘 恩梅 seng 都"
        ],
        [
          "예민해진 걸 느껴||耶敏嘿金 go 嫩gyo",
          "뚜렷한 색감과 여섯 번째 감각||度ryo探 seng 甘gwa yo sou bon jje 甘嘎",
          "Tonight is the night||Tonight is the night",
          "좀 거칠어도 좋아||窮 go七lo都 酒阿",
          "더 민감히 굴어봐||都 敏甘米 孤lo bwa",
          "더는 숨기지 말아줘||都嫩 孫起機 媽拉jwo"
        ],
        [
          "너무 아름다운 [다운 다운 다운 View]||諾姆 阿冷搭溫 [Down Down Down View]",
          "너무 아름다운 [다운 다운 다운 View]||諾姆 阿冷搭溫 [Down Down Down View]",
          "더 보여줘 [다음 다음 다음 다음 View]||都 波yo jwo [搭恩 搭恩 搭恩 搭恩 View]",
          "너무 아름다운 [다운 다운 다운 View]||諾姆 阿冷搭溫 [Down Down Down View]"
        ],
        [
          "너무 아름다운 [샤] 다운 [이] 다운 [니] (그곳으로)||諾姆 阿冷搭溫 [蝦] Down [依] Down [尼] (科勾斯囉)",
          "너무 아름다운 [샤] 다운 [이] 다운 [니] (데려가 줘)||諾姆 阿冷搭溫 [蝦] Down [依] Down [尼] (te ryo嘎 jwo)",
          "너무 아름다운 [샤] 다운 [이] 다운 [니] (더 보여줘)||諾姆 阿冷搭溫 [蝦] Down [依] Down [尼] (都 波yo jwo)",
          "너무 아름다운 [다운 다운 다운 View]||諾姆 阿冷搭溫 [Down Down Down View]"
        ],
        [
          "저 하늘을 곱게 접는||jyo 哈嫩勒 gop ge chop 嫩",
          "이 바다를 병에 담는 시간도||依 把搭勒 pyong欸 搭嫩 西乾都",
          "편히 걷는 꿈들을 이뤄 난||pyon希 go 嫩 滾度勒 依lo 難",
          "By my side||By my side"
        ],
        [
          "상상한 게 뭐든 전부 보여 줄게||商商韓 ge mo盾 jon布 波yo 珠ge",
          "이제 말해봐 Yeah yeah||依je 媽雷bwa Yeah yeah"
        ],
        [
          "예민해진 걸 느껴||耶敏嘿金 go 嫩gyo",
          "은근한 촉감과 끝없어진 감각||恩根韓 chok甘gwa ge o搜金 甘嘎",
          "Tonight is the night||Tonight is the night"
        ],
        [
          "이상하대도 좋아||依商哈te都 酒阿",
          "잠들었던 감각의 한계를||洽度lo豆 甘嘎ge 韓gye勒",
          "넘어선 그 순간||諾mo son 科 孫乾",
          "Yeah yeah yeah||Yeah yeah yeah"
        ],
        [
          "너무 아름다운 [다운 다운 다운 View]||諾姆 阿冷搭溫 [Down Down Down View]",
          "너무 아름다운 [다운 다운 다운 View] (더 새롭게 날 홀려)||諾姆 阿冷搭溫 [Down Down Down View] (都 se lo ge 那 ho lyo)",
          "더 보여줘 [다음 다음 다음 다음 View]||都 波yo jwo [搭恩 搭恩 搭恩 搭恩 View]",
          "너무 아름다운 [다운 다운 다운 View]||諾姆 阿冷搭溫 [Down Down Down View]"
        ],
        [
          "너무 아름다운 [샤] 다운 [이] 다운 [니] (그곳으로)||諾姆 阿冷搭溫 [蝦] Down [依] Down [尼] (科勾斯囉)",
          "너무 아름다운 [샤] 다운 [이] 다운 [니] (데려가 줘)||諾姆 阿冷搭溫 [蝦] Down [依] Down [尼] (te ryo嘎 jwo)",
          "너무 아름다운 [샤] 다운 [이] 다운 [니] (더 보여줘)||諾姆 阿冷搭溫 [蝦] Down [依] Down [尼] (都 波yo jwo)",
          "너무 아름다운 [다운 다운 다운 View] 다-다-다운 뷰||諾姆 阿冷搭溫 [Down Down Down View] da-da-Down View"
        ],
        [
          "지루함에 익숙해져||機魯哈梅 依書kay jyo",
          "특별함을 잊었잖아||特byo拉姆 依jo價那",
          "이제 천천히 고개를 들어 줘||依je chon chon希 勾ge勒 度lo jwo",
          "내 두 눈에 입 맞춰||內 度 努內 依 媽chwo"
        ],
        [
          "너무 아름[다운 다운 다운] 그곳으로||諾姆 阿冷[Down Down Down] 科勾斯囉",
          "너무 아름[다운 다운 다운] 그곳으로 (그곳으로) 데려가 줘 (데려가 줘)||諾姆 阿冷[Down Down Down] 科勾斯囉 (科勾斯囉) te ryo嘎 jwo (te ryo嘎 jwo)"
        ],
        [
          "누구든 처음이겠지 Like you||努古盾 cho恩米ge機 Like you",
          "I feel a thousand senses||I feel a thousand senses",
          "별빛의 향과 맛을 본 것도||byo比切 hyang gwa 媽斯 bon go都",
          "I'll never leave you lonely||I'll never leave you lonely",
          "향기의 무게를 느낀 것도||hyang gi耶 姆ge勒 嫩金 go都",
          "I won't let you down||I won't let you down",
          "소리의 색과 모양 본 것도 [샤이니]||搜li耶 seng gwa mo yang bon go都 [蝦依尼]"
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
          "관찰하고 분석해 널 아름다워||關 擦 哈 溝 分 搜 嘿 諾 阿 魯m 搭 我",
          "Yeah 널 더 알고 싶어||Yeah 諾 豆 阿 溝 西 波",
          "예측들을 벗어난 넌 흥미로워||耶 策 得 嗯 波 搜 難 弄 ㄏㄥ 米 羅 我",
          "Yeah 널 파헤치려 해||Yeah 諾 趴 嘿 七 柳 嘿"
        ],
        [
          "손끝이 닿으면 어떤 느낌이 날까||松 克 依 搭 嗯 棉 歐 tteon 嫩 kkim 依 哪 嘎",
          "Electric, electric||Electric, electric"
        ],
        [
          "너무도 깊고 선명한 자극||諾 木 豆 gi 溝 森 明 韓 價 科",
          "그 수치도 측정이 안 될 만큼||科 蘇 七 豆 次 中 依 安 dwe 曼 科m",
          "나의 온몸 세포에 짙게 남은||哪 依 歐n 莫m se 波 欸 機 ge 男 嗯",
          "길고도 터질 것 같은 반응||gi 溝 豆 透 機 苟 嘎 嗯 辦 嗯ng"
        ],
        [
          "터질 것 같은 반응 (Electric)||透 機 苟 嘎 嗯 辦 嗯ng (Electric)",
          "Electric||Electric"
        ],
        [
          "널 보면 활성 되는 뉴런||諾 波 棉 花 松 dwe 嫩 nyu 龍",
          "넌 탐험 안된 구역 호기심 속 더 신비론||弄 他m ㄏm 安 dwen 咕 yo 吼 gi 心 搜 豆 新 bi 龍",
          "내가 밝혀내야 할 유일무이한 이론||內 嘎 bak hyeo 內 呀 哈 yu 依 木 依 韓 依 龍",
          "널 안으면 될 것 같아 모든 증명||諾 安 嗯 棉 dwe 苟 嘎 阿 莫 登 增 明",
          "뜨겁고도 황홀하고 아찔해져||特 夠 溝 豆 黃 吼 哈 溝 阿 jjil 嘿 jyu",
          "Yeah 내 가설이 맞잖아||Yeah 內 嘎 搜 依 媽 贊 阿",
          "네 숨이 섞이면 어떤 변수가 될까||內 蘇m 依 seok 依 棉 歐 tteon 邊 蘇 嘎 dwe 嘎",
          "Electric, electric||Electric, electric"
        ],
        [
          "너무도 깊고 선명한 자극||諾 木 豆 gi 溝 森 明 韓 價 科",
          "그 수치도 측정이 안 될 만큼||科 蘇 七 豆 次 中 依 安 dwe 曼 科m",
          "나의 온몸 세포에 짙게 남은||哪 依 歐n 莫m se 波 欸 機 ge 男 嗯",
          "길고도 터질 것 같은 반응||gi 溝 豆 透 機 苟 嘎 嗯 辦 嗯ng"
        ],
        [
          "난 알고 싶어 \"You're so special\"||難 阿 溝 西 波 \"You're so special\"",
          "그걸 확인하려 해||科 勾 花 因 哈 柳 嘿",
          "오직 널 내게 일깨워 줄||歐 機 諾 內 ge 依 給 我 揪",
          "Experiment||Experiment"
        ],
        [
          "더 과감해지면 모든 게 어긋날까||豆 瓜 甘 嘿 機 棉 莫 登 ge 歐 科 哪 嘎",
          "Electric, electric||Electric, electric"
        ],
        [
          "너무도 아득히 날 휘감은||諾 木 豆 阿 得 ㄏㄧ 哪 hwi 甘 嗯",
          "단 한 번도 저항 없이 눈 감은||單 韓 奔 豆 揪 杭 歐 依 嫩 甘 嗯",
          "어떤 전제도 성립이 안 될 만큼||歐 tteon 全 je 豆 松 里 依 安 dwe 曼 科m",
          "너라고 틀림없어 내 답은||諾 拉 溝 特 林 歐 歐 內 搭 嗯",
          "틀림없어 내 답은 oh||特 林 歐 歐 內 搭 嗯 oh",
          "With this electric feeling||With this electric feeling",
          "Oh, no, no, oh, oh, hey||Oh, no, no, oh, oh, hey",
          "With this electric feeling||With this electric feeling"
        ]
      ],
      "type": "lyrics"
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
            "Yeah, SHINee World||Yeah, SHINee World",
            "Asia producer number one||Asia producer number one",
            "SM as one||SM as one",
            "Get the break down||Get the break down"
          ],
          [
            "光り輝く僕らが来れば||西卡哩 卡嘎亞哭 柏哭拉 嘎 哭咧吧",
            "何を考える間もなく||納尼歐 看嘎欸魯 媽 莫 納哭",
            "そこはもう既にホラ、SHINee World!||搜哭哇 摸 私de妮 吼拉, SHINee World!",
            "手を伸ばせば届く||te歐 諾吧se吧 偷豆哭",
            "繕う意味などどこにも無いのさ||粗哭樓歐 依米 納豆 豆哭妮莫 納依諾 撒",
            "今、本物が何か目の当たりにするんだろうさ SHINee go!||依媽, 紅莫諾 嘎 納尼卡 妹諾阿他哩 妮 私魯n 搭樓歐 撒 SHINee go!",
            "S h i n double e! SHINee, go!||S h i n double e! SHINee, go!",
            "これこそ僕らの決断||哭咧哭搜 柏哭拉 諾 ke粗丹"
          ],
          [
            "I wanna know you 近くで||I wanna know you 奇卡哭 de",
            "抱きしめたいから 君をもっと||搭ki西妹胎 卡拉 ki米歐 摸偷",
            "We got the flow, it's break your naughty||We got the flow, it's break your naughty",
            "ここから何かが始まる||哭哭 卡拉 納尼卡 嘎 哈機媽魯",
            "I wanna show it 見せてあげる||I wanna show it 米se te 阿ge魯",
            "独占するけど準備 ok?||豆哭先 私魯 ke豆 俊bi ok?",
            "You got the flow, it's through my body||You got the flow, it's through my body",
            "받아 들여 봐 이제SHINee 세계||吧 阿 得 yo 吧 依 je SHINee se gye",
            "Go on and on and on||Go on and on and on",
            "Let me do it do it now||Let me do it do it now"
          ],
          [
            "耳元から離れないよ罪で sexy な voice||米米摸偷 卡拉 哈納咧 納依歐 粗米 de sexy 納 voice",
            "SHINee dance SHINee one style||SHINee dance SHINee one style",
            "心の奥にまで do it slow it now||哭哭樓 諾 歐哭 妮 媽de do it slow it now",
            "僕らの叫びよ届け||柏哭拉 諾 撒ke bi 歐 偷豆ke",
            "누난 너무 예뻐||怒 難 諾 木 耶 ppeo",
            "この歌で from the start||哭諾 屋他 de from the start",
            "산소 같은 너 聞いて||三 搜 嘎 嗯 諾 ki依te",
            "気付けば僕らの虜さ||ki粗ke吧 柏哭拉 諾 偷哩哭 撒"
          ],
          [
            "決定的な瞬間の前、falsetto は必要ないけど||ke te依te ki 納 瞬坎 諾 媽欸, falsetto 哇 西粗歐 納依 ke豆",
            "君に笑って欲しいな||ki米 妮 哇拉te 吼西 納"
          ],
          [
            "I wanna know you 近くで||I wanna know you 奇卡哭 de",
            "抱きしめたいから 君をもっと||搭ki西妹胎 卡拉 ki米歐 摸偷",
            "We got the flow, it's break your naughty||We got the flow, it's break your naughty",
            "ここから何かが始まる||哭哭 卡拉 納尼卡 嘎 哈機媽魯",
            "I wanna show it 見せてあげる||I wanna show it 米se te 阿ge魯",
            "独占するけど準備 ok?||豆哭先 私魯 ke豆 俊bi ok?",
            "You got the flow, it's through my body||You got the flow, it's through my body",
            "こっちへおいでよ SHINee 세계||哭奇 欸 歐依de 歐 SHINee se gye",
            "I wanna get you in this party||I wanna get you in this party",
            "身を任せてよ booming system||米歐 媽卡se te 歐 booming system",
            "We got the flow, it's break your naughty||We got the flow, it's break your naughty",
            "奴隷のほどにはしないよ||豆咧 諾 吼豆 妮 哇 西納依歐",
            "I wanna show it 見せてあげる||I wanna show it 米se te 阿ge魯",
            "僕らの存在全てが||柏哭拉 諾 搜n扎依 私be te 嘎",
            "You got the flow, it's through my body||You got the flow, it's through my body",
            "君の為だよ SHINee 세계||ki米 諾 他妹 搭歐 SHINee se gye"
          ],
          [
            "この瞬間はそう feel like that||哭諾 瞬坎 哇 搜 feel like that",
            "何ものも anything like that||納尼 摸諾 摸 anything like that",
            "邪魔できない 今をただ感じて (ありのまま)||扎媽 de ki 納依 依媽歐 他搭 看機te (阿哩諾媽媽)",
            "言葉とか理屈、そんなものはもういらない||哭偷吧 偷卡 里哭粗, 搜n 納 摸諾 哇 摸 依拉納依",
            "委ねてよ 甘えてよ||屋搭內 te 歐 阿媽欸 te 歐",
            "SHINee make love right now||SHINee make love right now"
          ],
          [
            "I wanna know you 近くで||I wanna know you 奇卡哭 de",
            "抱きしめたいから 君をもっと||搭ki西妹胎 卡拉 ki米歐 摸偷",
            "We got the flow, it's break your naughty||We got the flow, it's break your naughty",
            "ここから何かが始まる||哭哭 卡拉 納尼卡 嘎 哈機媽魯",
            "I wanna show it 見せてあげる||I wanna show it 米se te 阿ge魯",
            "独占するけど準備 ok？||豆哭先 私魯 ke豆 俊bi ok?",
            "You got the flow, it's through my body||You got the flow, it's through my body",
            "こっちへおいでよ SHINee 세계||哭奇 欸 歐依de 歐 SHINee se gye"
          ],
          [
            "Twinkling is ジョンヒョン||Twinkling is 揪n 雄",
            "力強く テミン||奇卡拉粗歐哭 te 米n",
            "Top of リーダ ーオンユ||Top of 哩搭 歐紐",
            "SHINee 万能のキー||SHINee 版諾 諾 ki",
            "そしてカリスマミンホ||搜西te 卡哩私媽 米n 吼",
            "My name is ミンホ||My name is 米n 吼",
            "そう僕らが SHINee||搜 柏哭拉 嘎 SHINee",
            "We're living in the SM Town!||We're living in the SM Town!"
          ],
          [
            "Oh, let me got a doo bop doo bop doo bop||Oh, let me got a doo bop doo bop doo bop",
            "Oh, let me got a doo bop doo bop doo bop||Oh, let me got a doo bop doo bop doo bop",
            "Oh, oh, let me got a doo bop doo bop doo bop||Oh, oh, let me got a doo bop doo bop doo bop"
          ]
        ],
      "type": "lyrics"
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
          "한 번쯤 그런 적 있잖아 yeah||韓 奔 jjeum 科 龍 揪 依 贊 阿 yeah",
          "혼자 있기 싫은 그런 밤||魂 價 依 gi 西 嗯 科 龍 版m",
          "흥얼거린 멜로디 네가 좋아한 노래||ㄏㄥ 歐 苟 林 妹 羅 低 內 嘎 揪 阿 韓 諾 咧",
          "별 의미 없이 불러보다||別 依 米 歐 依 布 羅 波 搭",
          "요즘 넌 뭐 해 어떻게 지내||約 滋m 弄 摸 嘿 歐 tteot ge 機 內"
        ],
        [
          "밝은 조명 시끄러운 음악 화려한 옷 비싼 술||bak 嗯 揪 明 西 科 羅 屋n 嗯m 阿 花 柳 韓 歐 bi ssan 蘇",
          "집에 돌아오니 모두 꿈같아||機 欸 豆 阿 歐 妮 莫 度 空 嘎 阿",
          "지금 느끼는 쓸쓸함이 너 때문인지 기분 탓인지||機 金 嫩 gi 嫩 私 私 含 依 諾 te 文 因 機 gi 分 tat 因 機",
          "Oh baby I don't know what's on my mind||Oh baby I don't know what's on my mind"
        ],
        [
          "내가 혼자여서 그래||內 嘎 魂 價 yo 搜 科 咧",
          "너무 지쳐있어 그래||諾 木 機 chyeo 依 歐 科 咧",
          "딱히 네가 보고 싶은 건 아냐 (아냐)||搭 ㄏㄧ 內 嘎 波 溝 西 嗯 公 阿 nya (阿 nya)",
          "좁은 감정 문틈 사이로||揪 嗯 甘 中 文 特m 撒 依 羅",
          "갇혀있던 어린 마음이||gat hyeo 依 東 歐 林 媽 嗯m 依",
          "그냥 위로받고 싶어서 그래||科 nyang wi 羅 吧 溝 西 波 搜 科 咧"
        ],
        [
          "아무것도 생각나지 않는 지금||阿 木 苟 豆 sen 嘎 哪 機 安 嫩 機 金",
          "기다려 달란 말이 생각이 나 이렇게 나 조급||gi 搭 柳 搭 蘭 媽 依 sen 嘎 依 哪 依 羅 ge 哪 揪 科",
          "해진 맘은 정처 없이 떠돌다||嘿 進 媽m 嗯 中 抽 歐 依 豆 豆 搭",
          "후회라는 수면 위로 끝도 없이 떠올라||呼 hwe 拉 嫩 蘇 棉 wi 羅 克 豆 歐 依 豆 歐 拉"
        ],
        [
          "널 떠올리면 붕 떠버리는 것 같아||諾 豆 歐 里 棉 邦 豆 波 里 嫩 苟 嘎 阿",
          "매일 지나치려 해도 자꾸 똑같아||妹 依 機 哪 七 柳 嘿 豆 價 kku 偷 嘎 阿",
          "그냥 흘러가는 대로 따라가||科 nyang ㄏ 羅 嘎 嫩 de 羅 搭 拉 嘎",
          "거리로 흘러 정적만이 나를 반겨주네||苟 里 羅 ㄏ 羅 中 揪 曼 依 哪 類 辦 gyu 揪 內",
          "밝은 조명 시끄러운 음악 화려한 옷 비싼 술||bak 嗯 揪 明 西 科 羅 屋n 嗯m 阿 花 柳 韓 歐 bi ssan 蘇",
          "집에 돌아오니 모두 꿈같아||機 欸 豆 阿 歐 妮 莫 度 空 嘎 阿"
        ],
        [
          "내가 혼자여서 그래||內 嘎 魂 價 yo 搜 科 咧",
          "너무 지쳐있어 그래||諾 木 機 chyeo 依 歐 科 咧",
          "딱히 네가 보고 싶은 건 아냐 (아냐)||搭 ㄏㄧ 內 嘎 波 溝 西 嗯 公 阿 nya (阿 nya)",
          "좁은 감정 문틈 사이로||揪 嗯 甘 中 文 特m 撒 依 羅",
          "갇혀있던 어린 마음이||gat hyeo 依 東 歐 林 媽 嗯m 依",
          "그냥 위로받고 싶어서 그래||科 nyang wi 羅 吧 溝 西 波 搜 科 咧",
          "이 방은 너무 어두워||依 幫 嗯 諾 木 歐 度 我",
          "아무도 내 편은 아닌 것만 같아||阿 木 豆 內 片 嗯 阿 nin 苟 曼 嘎 阿",
          "푹 꺼진 소파 위에 누워||puk 科 進 搜 趴 wi 欸 怒 我",
          "생각이 너무 많아 잠 못 드는 밤 whoo-uh||sen 嘎 依 諾 木 曼 阿 站 莫 得 嫩 版m whoo-uh"
        ],
        [
          "사람들이 모두 말해||撒 朗 得 依 莫 度 媽 嘿",
          "마음이란 게 원래 그래||媽 嗯m 依 蘭 ge Won 咧 科 咧",
          "어떤 말이라도 위로가 안돼||歐 tteon 媽 依 拉 豆 wi 羅 嘎 安 dwe",
          "홀로 텅 빈 방구석에||吼 羅 teong bin 幫 咕 搜 欸",
          "웅크리고 앉아 기대||屋ng 科 里 溝 安 阿 gi de",
          "의미 없는 하루 또 지나 가네||依 米 歐 嫩 哈 魯 偷 機 哪 嘎 內"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "heartbreak",
      "title": "Heartbreak",
      "note": "Digital Single < Heartbreak > 2021/12/21",
      "stanzas": [
        [
          "[최민호 최민호 Heartbreak]||[崔珉豪 崔珉豪 Heartbreak]"
        ],
        [
          "Heartbreak 조각조각 사이||Heartbreak 揪 嘎 揪 嘎 撒 依",
          "차게 흩어지는 높이||擦 ge heut 歐 機 嫩 諾 依",
          "마지막이라 해도 상관없단 듯이||媽 機 媽 依 拉 嘿 豆 商 關 歐 單 得 依",
          "돌아서는 눈빛의 얕고 얕은 깊이 (ah)||豆 阿 搜 嫩 嫩 bi 依 yat 溝 yat 嗯 gi 依 (ah)",
          "Oh babe 조각조각 사이[최민호]||Oh babe 揪 嘎 揪 嘎 撒 依[崔珉豪]"
        ],
        [
          "보이지도 않을 마음에 with you [with you]||波 依 機 豆 安 嗯 媽 嗯m 欸 with you [with you]",
          "더 작고 작게 부서지네 to you[최민호]||豆 價 溝 價 ge 布 搜 機 內 to you[崔珉豪]"
        ],
        [
          "너의 기분은 쉽게[쉽게] 높게[높게] 낮게[낮게]||諾 依 gi 分 嗯 shwi ge[shwi ge] 諾 ge[諾 ge] 哪 ge[哪 ge]",
          "나의 마음은 쉽게[쉽게] 높게[높게] 낮게[낮게]||哪 依 媽 嗯m 嗯 shwi ge[shwi ge] 諾 ge[諾 ge] 哪 ge[哪 ge]",
          "사이 가운데 깊게[깊게] 짙게[짙게] 남게[남게]||撒 依 嘎 屋n de gi ge[gi ge] 機 ge[機 ge] 男 ge[男 ge]",
          "대답 없는 네게 말해||de 搭 歐 嫩 內 ge 媽 嘿",
          "You're just here for the heartbreak[heartbreak]||You're just here for the heartbreak[heartbreak]",
          "You're just here for the||You're just here for the"
        ],
        [
          "{Heartbreak, heartbreak, heartbreak}||{Heartbreak, heartbreak, heartbreak}",
          "You're just here for the||You're just here for the"
        ],
        [
          "Heartbreak[heartbreak] 조각조각까지||Heartbreak[heartbreak] 揪 嘎 揪 嘎 嘎 機",
          "작게 잊혀지는 소리||價 ge it hyeo 機 嫩 搜 里",
          "의미 없는 고요한 공기 속의 우리||依 米 歐 嫩 溝 約 韓 空 gi 搜 依 屋 里",
          "돌고 도는 대화를 몇 번이고 다시 (ah)||豆 溝 豆 嫩 de 花 類 myeot 奔 依 溝 搭 西 (ah)",
          "Oh babe 조각조각까지[최민호]||Oh babe 揪 嘎 揪 嘎 嘎 機[崔珉豪]"
        ],
        [
          "들리지도 않을 마음에 with you [with you]||得 里 機 豆 安 嗯 媽 嗯m 欸 with you [with you]",
          "더 작고 작게 사라지네 to you[최민호]||豆 價 溝 價 ge 撒 拉 機 內 to you[崔珉豪]"
        ],
        [
          "너의 기분은 쉽게[쉽게] 높게[높게] 낮게[낮게]||諾 依 gi 分 嗯 shwi ge[shwi ge] 諾 ge[諾 ge] 哪 ge[哪 ge]",
          "나의 마음은 쉽게[쉽게] 높게[높게] 낮게[낮게]||哪 依 媽 嗯m 嗯 shwi ge[shwi ge] 諾 ge[諾 ge] 哪 ge[哪 ge]",
          "사이 가운데 깊게[깊게] 짙게[짙게] 남게[남게]||撒 依 嘎 屋n de gi ge[gi ge] 機 ge[機 ge] 男 ge[男 ge]",
          "대답 없는 네게 말해||de 搭 歐 嫩 內 ge 媽 嘿",
          "You're just here for the heartbreak[heartbreak]||You're just here for the heartbreak[heartbreak]",
          "You're just here for the||You're just here for the"
        ],
        [
          "{Heartbreak, heartbreak, heartbreak}||{Heartbreak, heartbreak, heartbreak}",
          "You're just here for the||You're just here for the"
        ],
        [
          "억지로 잡았던 날들이 (날들이)||歐 機 羅 價 at 東 哪 得 依 (哪 得 依)",
          "너의 마음에 지운 날들까지 (들까지)||諾 依 媽 嗯m 欸 機 屋n 哪 得 嘎 機 (得 嘎 機)",
          "거짓말이라 해도 널 원해 eh, eh||苟 機 媽 依 拉 嘿 豆 諾 Won 嘿 eh, eh"
        ],
        [
          "너의 기분은쉽게[쉽게] 높게[높게] 낮게[낮게]||諾 依 gi 分 嗯 shwi ge[shwi ge] 諾 ge[諾 ge] 哪 ge[哪 ge]",
          "나의 마음은 쉽게[쉽게] 높게[높게] 낮게[낮게]||哪 依 媽 嗯m 嗯 shwi ge[shwi ge] 諾 ge[諾 ge] 哪 ge[哪 ge]",
          "사이 가운데 깊게[깊게] 짙게[짙게] 남게[남게]||撒 依 嘎 屋n de gi ge[gi ge] 機 ge[機 ge] 男 ge[男 ge]",
          "대답 없는 네게 말해||de 搭 歐 嫩 內 ge 媽 嘿",
          "You're just here for the heartbreak||You're just here for the heartbreak",
          "You're just here for the||You're just here for the"
        ],
        [
          "Heartbreak (heartbreak), heartbreak (heartbreak), heartbreak (heartbreak)||Heartbreak (heartbreak), heartbreak (heartbreak), heartbreak (heartbreak)",
          "You're just here for the||You're just here for the"
        ],
        [
          "[최민호 사랑해]||[崔珉豪 撒 朗 嘿]"
        ]
      ],
      "type": "fanchant"
    },
    {
      "id": "falling-free",
      "title": "Falling Free",
      "note": "JP Digital Single < Falling Free > 2022/08/24",
      "stanzas": [
        [
          "Ooooh oooh||Ooooh oooh",
          "I'm falling, I'm falling, I'm falling, I'm falling||I'm falling, I'm falling, I'm falling, I'm falling",
          "Ooooh oooh||Ooooh oooh"
        ],
        [
          "生まれた瞬間に 始まった命||屋媽咧搭 瞬坎 妮 哈機媽他 依諾奇",
          "戻らない 戻れない 時間はほら||莫豆拉 哪依 莫豆咧 哪依 機坎 瓦 吼拉",
          "上空33000フィート 飛び降りて以来||揪空 散曼散曾 呼依 偷 偷 bi 歐里 te 依拉依",
          "戻らない 戻れない みたいなものさ||莫豆拉 哪依 莫豆咧 哪依 米胎 哪 莫諾 撒"
        ],
        [
          "目指す理想の自分が||妹扎私 里搜 諾 機奔 嘎",
          "遠く地上で霞んで Hey||偷歐哭 奇揪 de 卡森 de Hey"
        ],
        [
          "辿り着ける きっといつの日か||他豆里 字 ke 魯 ki 偷 依字 諾 ㄏㄧ 卡",
          "心乱してく風を今 Ooooh oooh||科科羅 米搭西 te 哭 卡 ze 歐 依媽 Ooooh oooh",
          "集めて Falling free oh baby||阿字妹 te Falling free oh baby",
          "この広い空に道はない||科諾 ㄏㄧ 羅依 搜拉 妮 米奇 瓦 哪依",
          "人は自分だけの生き方でOoooh oooh||ㄏㄧ 偷 瓦 機奔 搭 ke 諾 依 ki 卡他 de Ooooh oooh",
          "落ちてく Falling free, I'm falling free||歐奇 te 哭 Falling free, I'm falling free",
          "I'm falling, I'm falling, I'm falling, I'm falling||I'm falling, I'm falling, I'm falling, I'm falling",
          "Ooooh oooh||Ooooh oooh"
        ],
        [
          "怯えた瞬間に 広げたパラシュート||歐 bi 欸搭 瞬坎 妮 ㄏㄧ 羅 ge 搭 趴拉修 偷",
          "戻らない 戻れない スロウな世界||莫豆拉 哪依 莫豆咧 哪依 私羅 哪 se 卡依",
          "嵐に遭えば 遥か遠く 流されるだけ||阿拉西 妮 阿欸巴 哈魯卡 偷歐哭 哪嘎撒咧魯 搭 ke",
          "戻らない 戻れない それでもいいのかい||莫豆拉 哪依 莫豆咧 哪依 搜咧 de 莫 依依 諾 卡依"
        ],
        [
          "幼い日の自分は||歐撒哪依 ㄏㄧ 諾 機奔 瓦",
          "雲の上泳いで Hey||哭莫 諾 屋欸 歐約依 de Hey"
        ],
        [
          "青すぎる澄んだ空のような||阿歐 私 gi 魯 森搭 搜拉 諾 約 哪",
          "瞳に真実だけ映してOoooh oooh||ㄏㄧ 偷米 妮 瞬機字 搭 ke 屋字西 te Ooooh oooh",
          "笑顔で Falling free, oh baby||欸嘎歐 de Falling free, oh baby",
          "あの頃と何も変わらない||阿諾 科羅 偷 哪妮 莫 卡瓦拉 哪依",
          "人は自由にしか生きれないOoooh oooh||ㄏㄧ 偷 瓦 機油 妮 西卡 依 ki 咧 哪依 Ooooh oooh",
          "落ちてく Falling free, I'm falling free||歐奇 te 哭 Falling free, I'm falling free"
        ],
        [
          "もし目指している場所が 君も一緒だったなら||莫西 妹扎西 te 依魯 巴修 嘎 ki 米 莫 依修 搭他 哪拉",
          "伸ばした手を掴んでほら ずっと このまま||諾巴西搭 te 歐 字坎 de 吼拉 字偷 科諾 媽媽",
          "Ooooh oooh||Ooooh oooh",
          "ほら Take my hand||吼拉 Take my hand",
          "Ooooh oooh||Ooooh oooh"
        ],
        [
          "辿り着ける きっといつの日か||他豆里 字 ke 魯 ki 偷 依字 諾 ㄏㄧ 卡",
          "心乱してく風を今 Ooooh oooh||科科羅 米搭西 te 哭 卡 ze 歐 依媽 Ooooh oooh",
          "集めて Falling free, oh baby||阿字妹 te Falling free, oh baby",
          "この広い空に道はない||科諾 ㄏㄧ 羅依 搜拉 妮 米奇 瓦 哪依",
          "人は自分だけの生き方でOoooh oooh||ㄏㄧ 偷 瓦 機奔 搭 ke 諾 依 ki 卡他 de Ooooh oooh",
          "落ちてく Falling free, I'm falling free||歐奇 te 哭 Falling free, I'm falling free",
          "I'm falling, I'm falling, I'm falling, I'm falling||I'm falling, I'm falling, I'm falling, I'm falling",
          "Ooooh oooh||Ooooh oooh"
        ],
        [
          "I'm falling free||I'm falling free",
          "I'm falling, I'm falling, I'm falling, I'm falling||I'm falling, I'm falling, I'm falling, I'm falling",
          "Ooooh oooh||Ooooh oooh",
          "I'm falling free||I'm falling free"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "romeo-and-juliet",
      "title": "Romeo and Juliet",
      "note": "JP Digital Single < Romeo and Juliet > 2022/08/24",
      "stanzas": [
        [
          "君も知っているだろう||ki 米 莫 西 te 依魯 搭羅",
          "不朽の名作を||呼kyu 諾 妹依撒哭 歐",
          "この手を差し出して||科諾 te 歐 撒西搭西 te",
          "Oh baby, Oh baby||Oh baby, Oh baby",
          "名前を呼んでもいい?||哪媽欸 歐 約n de 莫 依依?",
          "僕だけのJuliet||波哭 搭 ke 諾 Juliet",
          "ずっと待たせたよね||字偷 媽他 se 搭 約 捏"
        ],
        [
          "さぁ もう行こう||撒 莫 依科",
          "物語を紡ぐのは僕ら||莫諾嘎他里 歐 字木咕 諾 瓦 波哭拉"
        ],
        [
          "Let's continue to love each other||Let's continue to love each other",
          "どこにいたって||豆科 妮 依他 te",
          "君を感じていたんだ いつでも||ki 米 歐 坎機 te 依他n 搭 依字 de 莫",
          "Let's continue to love each other||Let's continue to love each other",
          "どんな時だって 君が必要||東哪 偷 ki 搭 te ki 米 嘎 ㄏㄧ 字約",
          "その手を離さないと決めたんだ||搜諾 te 歐 哈哪撒 哪依 偷 ki 妹他n 搭",
          "We're like Romeo and Juliet||We're like Romeo and Juliet",
          "Romeo and Juliet||Romeo and Juliet"
        ],
        [
          "結末をぬりかえよう||ke 字媽字 歐 奴里卡欸約",
          "悲劇なんかにしない||ㄏㄧ ge ki 難卡 妮 西 哪依",
          "うつむかないでいて||屋字木卡 哪依 de 依 te",
          "Oh baby, Oh baby||Oh baby, Oh baby",
          "名前を呼んでみて||哪媽欸 歐 約n de 米 te",
          "その声を聴かせて||搜諾 科欸 歐 ki 卡 se te",
          "僕を必要として||波哭 歐 ㄏㄧ 字約 偷 西 te"
        ],
        [
          "希望の歌を謳おう||ki 波 諾 屋他 歐 屋他歐",
          "限りない愛を||卡 gi 里 哪依 阿依 歐"
        ],
        [
          "Let's continue to love each other||Let's continue to love each other",
          "何が起きたって||哪妮 嘎 歐 ki 他 te",
          "恐れず生きれるさ 僕らは||歐搜咧字 依 ki 咧魯 撒 波哭拉 瓦",
          "Let's continue to love each other||Let's continue to love each other",
          "どんな時だって 互いを守る||東哪 偷 ki 搭 te 他嘎依 歐 媽莫魯",
          "存在なんだと知っているから||松扎依 難 搭 偷 西 te 依魯 卡拉",
          "We're like Romeo and Juliet||We're like Romeo and Juliet"
        ],
        [
          "同じ空の下||歐哪機 搜拉 諾 西他",
          "巡り逢えたのは そう||妹咕里 阿欸搭 諾 瓦 搜",
          "偶然なんかじゃないだろう||咕曾 難卡 價 哪依 搭羅",
          "同じ空の下||歐哪機 搜拉 諾 西他",
          "愛しあえる幸せ||阿依西 阿欸魯 西阿瓦 se",
          "共に感じよう||偷莫 妮 坎機約"
        ],
        [
          "We're like Romeo and Juliet||We're like Romeo and Juliet",
          "Romeo and Juliet||Romeo and Juliet"
        ],
        [
          "Let's continue to love each other||Let's continue to love each other",
          "どこにいたって||豆科 妮 依他 te",
          "君を感じていたんだ いつでも||ki 米 歐 坎機 te 依他n 搭 依字 de 莫",
          "Let's continue to love each other||Let's continue to love each other",
          "どんな時だって 君が必要||東哪 偷 ki 搭 te ki 米 嘎 ㄏㄧ 字約",
          "その手を離さないと決めたんだ||搜諾 te 歐 哈哪撒 哪依 偷 ki 妹他n 搭",
          "We're like Romeo and Juliet||We're like Romeo and Juliet",
          "Romeo and Juliet||Romeo and Juliet",
          "Romeo and Juliet||Romeo and Juliet"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "chase",
      "title": "놓아줘 (Chase)",
      "note": "1st Mini Album < CHASE > 2022/12/06",
      "stanzas": [
        [
          "(1, 2, 3, 4) [최/민/호 놓/아/줘]||(1, 2, 3, 4) [崔/珉/豪 諾/阿/jwo]",
          "며칠째||myo七jje",
          "긴 악몽에서 깨||金 阿m夢欸搜 gge",
          "Ay 가빠져버린 호흡에||Ay 嘎吧jyo波林 吼喝貝",
          "숨을 고르네 깊게||私木 溝魯內 起ge"
        ],
        [
          "자꾸만 반복돼||價股媽 潘波推",
          "흐린 안개 속 멀리||ㄏ林 安ge 搜 mo李",
          "달아나는 네 모습||搭拉那嫩 內 莫私",
          "Chase you [Chase you]||Chase you [Chase you]"
        ],
        [
          "빛나던 너와 나의 이름이||比那豆 諾哇 那耶 依魯米",
          "향길 잃은 자리에||hyang起 依魯 價李欸",
          "난 그저 멍하니 [최민호]||難 科jyo mo哈尼 [崔珉豪]",
          "Yeah yeah||Yeah yeah"
        ],
        [
          "네가 날 부르던 목소리||內嘎 那 布魯豆 莫搜李",
          "다 잊은 것처럼 왜||搭 依真 溝chyo龍 we",
          "희미해져||希米嘿jyo"
        ],
        [
          "눈을 뜨면 또 꿈 {꿈}||怒怒 豆myon 豆 古 {古}",
          "끝을 모른단 듯이||科疼 莫魯丹 都西",
          "I keep||I keep",
          "{Running running}||{Running running}",
          "{Running running Run}||{Running running Run}",
          "{Running running}||{Running running}",
          "{Running running Run}||{Running running Run}"
        ],
        [
          "넌 {넌} 등을 돌린 채 멀리||諾 {諾} 疼屋 豆林 切 mo李",
          "Just keep||Just keep",
          "{Running running}||{Running running}",
          "{Running running Run}||{Running running Run}",
          "{Running running}||{Running running}",
          "{Running running Run}||{Running running Run}"
        ],
        [
          "여기서 나 멈춰||yo起搜 那 莫m chwo",
          "널 지우다가도||諾 機屋搭嘎豆",
          "새어 나온 기억에||塞歐 那翁 起歐ge",
          "보란 듯이 내몰리네 Yeah||波蘭 都西 內莫李內 Yeah"
        ],
        [
          "Don't hold me now||Don't hold me now",
          "당연하던 그 눈빛과||湯yon哈豆 科 怒比gwa",
          "내게 남겨둔 희망||內ge 難gyo都 希媽",
          "돌아서는 날 막아||豆拉搜嫩 那 媽嘎"
        ],
        [
          "우리의 모든 장면들이||屋李耶 莫都 獎myon都李",
          "어질러진 자리에||歐機囉真 價李欸",
          "난 그저 멍하니 [최민호]||難 科jyo mo哈尼 [崔珉豪]",
          "Yeah yeah||Yeah yeah"
        ],
        [
          "수많은 너와 내 기억이||私媽嫩 諾哇 內 起歐起",
          "매일 밤 날 쫓아와||梅依 吧m 那 jo恰哇",
          "아프게 해||阿普ge 嘿"
        ],
        [
          "눈을 뜨면 또 꿈 {꿈}||怒怒 豆myon 豆 古 {古}",
          "끝을 모른단 듯이||科疼 莫魯丹 都西",
          "I keep||I keep",
          "{Running running}||{Running running}",
          "{Running running Run}||{Running running Run}",
          "{Running running}||{Running running}",
          "{Running running Run}||{Running running Run}"
        ],
        [
          "넌 {넌} 등을 돌린 채 멀리||諾 {諾} 疼屋 豆林 切 mo李",
          "Just keep||Just keep",
          "{Running running}||{Running running}",
          "{Running running Run}||{Running running Run}",
          "{Running running}||{Running running}",
          "{Running running Run}||{Running running Run}"
        ],
        [
          "So please don't chase me||So please don't chase me",
          "[So please don't chase me]||[So please don't chase me]",
          "놓아줘||諾阿jwo",
          "놓아줘 나를||諾阿jwo 那魯",
          "멈추고 싶어||莫m 秋溝 西波",
          "놓아줘||諾阿jwo",
          "놓아줘 나를||諾阿jwo 那魯"
        ],
        [
          "애써 외면해봐도||欸搜 we myon嘿吧豆",
          "밤은 찾아와 지독히||吧木 洽價哇 機豆希",
          "내게||內ge"
        ],
        [
          "내내 반복된 꿈속||內內 潘波推 古搜",
          "나만 여전히 제자리||那媽 yo jyo希 傑價李",
          "I can't leave||I can't leave"
        ],
        [
          "눈을 뜨면 또 꿈 {꿈}||怒怒 豆myon 豆 古 {古}",
          "끝을 모른단 듯이||科疼 莫魯丹 都西",
          "I keep||I keep",
          "{Running running}||{Running running}",
          "{Running running Run}||{Running running Run}",
          "{Running running}||{Running running}",
          "{Running running Run}||{Running running Run}"
        ],
        [
          "더 {더} 좁히지 못 해 멀리||豆 {豆} jo皮機 莫 嘿 mo李",
          "Just keep||Just keep",
          "{Running running}||{Running running}",
          "{Running running Run}||{Running running Run}",
          "{Running running}||{Running running}",
          "{Running running Run}||{Running running Run}"
        ],
        [
          "모두 뒤로한 채 넌||莫都 推囉韓 切 諾",
          "자꾸 달아나 저 멀리 [최/민/호]||價股 搭拉那 jyo mo李 [崔/珉/豪]"
        ],
        [
          "너를 사랑한 이윤||諾魯 撒拉韓 依運",
          "멀리 흩어져 아득히 [최/민/호]||mo李 ㄏ頭jyo 阿都希 [崔/珉/豪]"
        ]
      ],
      "type": "fanchant"
    },
    {
      "id": "runaway-feat-gemini",
      "title": "Runaway (feat. GEMINI)",
      "note": "1st Mini Album < CHASE > 2022/12/06",
      "stanzas": [
        [
          "Huh, yeah||Huh, yeah",
          "Hoo, hoo, hoo||Hoo, hoo, hoo",
          "Huh-whoa||Huh-whoa"
        ],
        [
          "[최민호 최민호 최민호 최민호]||[崔珉豪 崔珉豪 崔珉豪 崔珉豪]"
        ],
        [
          "It ain't love 우린 맘이 다르다면||It ain't love 屋 林 媽m 依 搭 魯 搭 棉",
          "I know 뒤돌고 가야 한단 걸||I know dwi 豆 溝 嘎 呀 韓 單 勾",
          "난 얼어버린 니 맘을 잡고서||難 歐 羅 波 林 妮 媽m 嗯 價 溝 搜",
          "멈춰있어 매일 can't runaway||莫m chwo 依 歐 妹 依 can't runaway",
          "{Runaway, runaway, I can't runaway}||{Runaway, runaway, I can't runaway}",
          "{Runaway, runaway, I can't runaway}||{Runaway, runaway, I can't runaway}",
          "I know 있어야 하는 스침이||I know 依 歐 呀 哈 嫩 私 七m 依",
          "틀어진 원점 {can't runaway}||特 歐 進 Won 揪m {can't runaway}"
        ],
        [
          "Back, back, forth, forth||Back, back, forth, forth",
          "Up and down like {roller coaster}||Up and down like {roller coaster}",
          "뜨거웠던 온도는 식어버릴 걸 알고도||特 苟 wo 東 歐n 豆 嫩 西 波 波 里 勾 阿 溝 豆",
          "I be on your side babe||I be on your side babe",
          "니 맘을 원하기에 어지러워 난 매일||妮 媽m 嗯 Won 哈 gi 欸 歐 機 羅 我 難 妹 依"
        ],
        [
          "Maybe I've been feeling that your my wave||Maybe I've been feeling that your my wave",
          "달아나기엔 we're too faraway||搭 阿 哪 gi en we're too faraway",
          "알면서도 모른 척 외면하지 넌 또||阿 棉 搜 豆 莫 倫 抽 we 棉 哈 機 弄 偷",
          "내가 너라면 I just want it back {want it back}||內 嘎 諾 拉 棉 I just want it back {want it back}",
          "쉽게 말하자면 I need you back {need you back} (uh!)||shwi ge 媽 哈 價 棉 I need you back {need you back} (uh!)"
        ],
        [
          "내겐 (내겐 있어) 있어 hard plan (hard plan)||內 gen (內 gen 依 歐) 依 歐 hard plan (hard plan)",
          "없어 우린 (I'm so done) going side ways||歐 歐 屋 林 (I'm so done) going side ways",
          "{Yeah, yo!}||{Yeah, yo!}"
        ],
        [
          "It ain't love 우린 맘이 다르다면||It ain't love 屋 林 媽m 依 搭 魯 搭 棉",
          "I know 뒤돌고 가야 한단 걸||I know dwi 豆 溝 嘎 呀 韓 單 勾",
          "난 얼어버린 니 맘을 잡고서||難 歐 羅 波 林 妮 媽m 嗯 價 溝 搜",
          "멈춰있어 매일 can't runaway||莫m chwo 依 歐 妹 依 can't runaway",
          "{Runaway, runaway, I can't runaway}||{Runaway, runaway, I can't runaway}",
          "{Runaway, runaway, I can't runaway}||{Runaway, runaway, I can't runaway}",
          "I know 있어야 하는 스침이||I know 依 歐 呀 哈 嫩 私 七m 依",
          "틀어진 원점 {can't runaway}||特 歐 進 Won 揪m {can't runaway}"
        ],
        [
          "해는 지고 어두워진 방엔 {yeah, yeah}||嘿 嫩 機 溝 歐 度 我 進 幫 en {yeah, yeah}",
          "맘은 차갑고 대화는 뜨거워 왜? {Yeah, yeah}||媽m 嗯 擦 嘎 溝 de 花 嫩 特 苟 我 we? {Yeah, yeah}",
          "Yeah, if it doesn't, make it better babe (what's the point?)||Yeah, if it doesn't, make it better babe (what's the point?)",
          "속에 튼 거짓 overgoing||搜 欸 特n 苟 機 overgoing"
        ],
        [
          "망가진 시간은 it's too late||忙 嘎 進 西 甘 嗯 it's too late",
          "{Yeah, it's too late} for us to runaway||{Yeah, it's too late} for us to runaway",
          "무미건조한 사이에 땀을 내 왜 이 밤에?||木 米 公 揪 韓 撒 依 欸 ttam 嗯 內 we 依 版m 欸?",
          "너도 알잖아 다 의미 없다는 걸||諾 豆 阿 贊 阿 搭 依 米 歐 搭 嫩 勾",
          "You're tryna break it apart, but baby, what's wrong?||You're tryna break it apart, but baby, what's wrong?"
        ],
        [
          "내겐 (oh, hard plan) 있어 hard plan||內 gen (oh, hard plan) 依 歐 hard plan",
          "없어 우린 (oh) going side ways||歐 歐 屋 林 (oh) going side ways",
          "{Yeah, yo!}||{Yeah, yo!}"
        ],
        [
          "It ain't love (yeah) 우린 맘이 다르다면||It ain't love (yeah) 屋 林 媽m 依 搭 魯 搭 棉",
          "I know 뒤돌고 가야 한단 걸||I know dwi 豆 溝 嘎 呀 韓 單 勾",
          "난 얼어버린 니 맘을 잡고서||難 歐 羅 波 林 妮 媽m 嗯 價 溝 搜",
          "멈춰있어 매일 can't runaway||莫m chwo 依 歐 妹 依 can't runaway",
          "{Runaway, runaway, I can't runaway}||{Runaway, runaway, I can't runaway}",
          "{Runaway, runaway, I can't runaway} (no!)||{Runaway, runaway, I can't runaway} (no!)",
          "I know 있어야 하는 스침이||I know 依 歐 呀 哈 嫩 私 七m 依",
          "틀어진 원점 {can't runaway}||特 歐 進 Won 揪m {can't runaway}"
        ],
        [
          "[최민호 최민호 최민호]||[崔珉豪 崔珉豪 崔珉豪]"
        ],
        [
          "Ooh, can't runaway||Ooh, can't runaway",
          "Can't runaway||Can't runaway"
        ],
        [
          "[최민호 최민호 최민호]||[崔珉豪 崔珉豪 崔珉豪]"
        ]
      ],
      "type": "fanchant"
    },
    {
      "id": "prove-it",
      "title": "Prove It",
      "note": "1st Mini Album < CHASE > 2022/12/06",
      "stanzas": [
        [
          "손에 잡히는 건 아냐 yeah||松 欸 價 ㄏㄧ 嫩 公 阿 nya yeah",
          "말은 흩어지기 쉽고||媽 嗯 heut 歐 機 gi shwi 溝",
          "하지만 분명 존재하고 있는 거지||哈 機 曼 分 明 中 jye 哈 溝 依 嫩 苟 機",
          "네가 해야 할 건 없어 anything||內 嘎 嘿 呀 哈 公 歐 歐 anything",
          "내게 달려있어 everything so||內 ge 搭 柳 依 歐 everything so",
          "보여줄 수 없다는 건 뻔한 거짓||波 yo 揪 蘇 歐 搭 嫩 公 奔 韓 苟 機"
        ],
        [
          "네 앞에선 사라지는 hesitation (prove it)||內 阿 欸 森 撒 拉 機 嫩 hesitation (prove it)",
          "그 자릴 채워가는 건 expectation||科 價 里 che 我 嘎 嫩 公 expectation",
          "Trust me, I'll prove it||Trust me, I'll prove it",
          "어제도 오늘도 그래왔던 것처럼||歐 je 豆 歐 嫩 豆 科 咧 哇 東 苟 抽 羅m",
          "단 하나 남은 건 forever 네 곁에 together||單 哈 哪 男 嗯 公 forever 內 gyu 欸 together"
        ],
        [
          "계절이 시들어 간다 해도||gye 揪 依 西 得 歐 甘 搭 嘿 豆",
          "별들이 소멸한 밤조차도 그 순간까지 (prove it)||別 得 依 搜 棉 韓 版m 揪 擦 豆 科 蘇n 甘 嘎 機 (prove it)",
          "Trust me, I'll prove it (prove it)||Trust me, I'll prove it (prove it)"
        ],
        [
          "니가 있어야만 내 마음은||妮 嘎 依 歐 呀 曼 內 媽 嗯m 嗯",
          "의미를 가질 수 있다는 걸||依 米 類 嘎 機 蘇 依 搭 嫩 勾",
          "방법은 증명해 보이는 것뿐 girl||幫 波 嗯 增 明 嘿 波 依 嫩 苟 分 girl",
          "왠지 헛웃음 나는데도 crazy thing||waen 機 ㄏ 屋 嗯m 哪 嫩 de 豆 crazy thing",
          "이젠 뭐 상관없어 everything so||依 jen 摸 商 關 歐 歐 everything so",
          "또 멈출 수 없을 거란 확신까지||偷 莫m 秋 蘇 歐 嗯 苟 蘭 花 新 嘎 機"
        ],
        [
          "매번 너를 둘러싸던 hesitation (prove it)||妹 奔 諾 類 度 羅 撒 東 hesitation (prove it)",
          "바뀌어 가기 시작한 expectation||吧 kkwi 歐 嘎 gi 西 價 韓 expectation",
          "Trust me, I'll prove it||Trust me, I'll prove it",
          "어제도 오늘도 그래왔던 것처럼||歐 je 豆 歐 嫩 豆 科 咧 哇 東 苟 抽 羅m",
          "단 하나 남은 건 forever 네 곁에 together||單 哈 哪 男 嗯 公 forever 內 gyu 欸 together"
        ],
        [
          "계절이 시들어 간다 해도||gye 揪 依 西 得 歐 甘 搭 嘿 豆",
          "별들이 소멸한 밤조차도 그 순간까지 (prove it)||別 得 依 搜 棉 韓 版m 揪 擦 豆 科 蘇n 甘 嘎 機 (prove it)",
          "Trust me, I'll prove it (prove it)||Trust me, I'll prove it (prove it)"
        ],
        [
          "네 두 눈 안의 내 모습이||內 度 嫩 安 依 內 莫 私 依",
          "희미해 보여도 그대로 괜찮아||ㄏㄧ 米 嘿 波 yo 豆 科 de 羅 kwen chan 阿",
          "난 그걸 더 짙게 만들 수 있어||難 科 勾 豆 機 ge 曼 得 蘇 依 歐",
          "Never go broke 보여줄게||Never go broke 波 yo 揪 ge",
          "아무것도 바래지 않은 채||阿 木 苟 豆 吧 咧 機 安 嗯 che",
          "선명해질 테니 기회를 주면 everyday||森 明 嘿 機 te 妮 gi hwe 類 揪 棉 everyday"
        ],
        [
          "So trust me||So trust me",
          "Whenever, wherever, whatever||Whenever, wherever, whatever",
          "말하지 않아도||媽 哈 機 安 阿 豆",
          "날 보면 그대로 모든 게 느껴지도록||哪 波 棉 科 de 羅 莫 登 ge 嫩 kkyeo 機 豆 羅",
          "시간의 엔딩에 다다라도||西 甘 依 en ding 欸 搭 搭 拉 豆",
          "세상이 사라져 간다 해도 그 순간까지 (prove it)||se 商 依 撒 拉 jyu 甘 搭 嘿 豆 科 蘇n 甘 嘎 機 (prove it)",
          "Trust me, I'll prove it (prove it)||Trust me, I'll prove it (prove it)"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "waterfall-feat-lim-kim",
      "title": "Waterfall (feat. Lim Kim)",
      "note": "1st Mini Album < CHASE > 2022/12/06",
      "stanzas": [
        [
          "꿈이 아니라고 해줘||空 依 阿 妮 拉 溝 嘿 jwo",
          "너에게로 빠져버린 Heart||諾 欸 ge 羅 吧 jyu 波 林 Heart",
          "영혼까지 잠기도록||永 魂 嘎 機 站 gi 豆 羅",
          "데려가 줘 너의 Waterfall||de 柳 嘎 jwo 諾 依 Waterfall",
          "Yeah yeah||Yeah yeah",
          "Take me underneath your waterfall||Take me underneath your waterfall"
        ],
        [
          "You’re bad baby 물기 어린 그 손짓||You’re bad baby 木 gi 歐 林 科 松 機",
          "자꾸만 다른 세상으로 날 Calling||價 kku 曼 搭 倫 se 商 嗯 羅 哪 Calling",
          "투명하고 신비로운 물결처럼||突 明 哈 溝 新 bi 羅 屋n 木 gyu 抽 羅m",
          "요동쳐 너의 유혹적인 Move no||約 東 chyeo 諾 依 yu 吼 揪 因 Move no"
        ],
        [
          "푸르고 짙게 퍼져가 퍼져가||普 魯 溝 機 ge 波 jyu 嘎 波 jyu 嘎",
          "멍하니 널 바라봐 바라봐||蒙 哈 妮 諾 吧 拉 吧 吧 拉 吧",
          "위험한 걸 알지만 알지만||wi ㄏm 韓 勾 阿 機 曼 阿 機 曼",
          "무력하게 날 홀려놔 홀려놔||木 柳 哈 ge 哪 吼 柳 nwa 吼 柳 nwa"
        ],
        [
          "Oh yeah||Oh yeah",
          "부서질 듯 유리 같은 잔상||布 搜 機 得 yu 里 嘎 嗯 贊 商",
          "수면 위로 입을 맞춘 순간||蘇 棉 wi 羅 依 嗯 媽 春 蘇n 甘"
        ],
        [
          "꿈이 아니라고 해줘||空 依 阿 妮 拉 溝 嘿 jwo",
          "너에게로 빠져버린 Heart||諾 欸 ge 羅 吧 jyu 波 林 Heart",
          "영혼까지 잠기도록||永 魂 嘎 機 站 gi 豆 羅",
          "데려가 줘 너의 Waterfall (Oh~)||de 柳 嘎 jwo 諾 依 Waterfall (Oh~)",
          "Oh take me underneath your waterfall||Oh take me underneath your waterfall"
        ],
        [
          "그림 같은 Sight 아름답지만||科 林 嘎 嗯 Sight 阿 魯m 搭 機 曼",
          "왠지 흐릿한 저 Moonlight||waen 機 ㄏ rit 韓 揪 Moonlight",
          "수풀 너머의 물안개||蘇 普 諾 莫 依 木 安 給",
          "뭘 감춰두고 있는지||摸 甘 chwo 度 溝 依 嫩 機"
        ],
        [
          "욕심을 낼수록 깊어져 가는 곳||約 心 嗯 內 蘇 羅 gi 歐 jyu 嘎 嫩 勾",
          "너에게 매혹된 그 심연에 Falling on||諾 欸 ge 妹 吼 dwen 科 心 永 欸 Falling on",
          "더 헤매고 싶은데||豆 嘿 妹 溝 西 嗯 de",
          "I know that you got it babe oh||I know that you got it babe oh"
        ],
        [
          "꿈이 아니라고 해줘||空 依 阿 妮 拉 溝 嘿 jwo",
          "너에게로 빠져버린 Heart||諾 欸 ge 羅 吧 jyu 波 林 Heart",
          "영혼까지 Take the dive||永 魂 嘎 機 Take the dive",
          "데려가 줘 너의 Waterfall (Oh~)||de 柳 嘎 jwo 諾 依 Waterfall (Oh~)",
          "Oh Take me underneath your waterfall||Oh Take me underneath your waterfall"
        ],
        [
          "차가운 물줄기 아래로||擦 嘎 屋n 木 揪 gi 阿 咧 羅",
          "이대로 흠뻑 젖어버려도||依 de 羅 ㄏm ppeok 揪 歐 波 柳 豆",
          "Girl I can’t stop lovin’ you||Girl I can’t stop lovin’ you",
          "넌 거세게 날 타고 흐르듯||弄 苟 se ge 哪 他 溝 ㄏ 魯 得"
        ],
        [
          "눈 뜨면 전부 사라질||嫩 特 棉 全 布 撒 拉 機",
          "환상이 쏟아져 내린||歡 商 依 搜 阿 jyu 內 林",
          "Waterfall baby don’t change a thing||Waterfall baby don’t change a thing"
        ],
        [
          "꿈이 아니라고 해줘||空 依 阿 妮 拉 溝 嘿 jwo",
          "너에게로 빠져버린 Heart||諾 欸 ge 羅 吧 jyu 波 林 Heart",
          "영혼까지 잠기도록||永 魂 嘎 機 站 gi 豆 羅",
          "데려가 줘 너의 Waterfall||de 柳 嘎 jwo 諾 依 Waterfall"
        ],
        [
          "Oh 꿈이 아니라고 해줘 Yeah oh||Oh 空 依 阿 妮 拉 溝 嘿 jwo Yeah oh",
          "데려가 줘||de 柳 嘎 jwo",
          "Take me under your waterfall||Take me under your waterfall"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "choice",
      "title": "Choice",
      "note": "1st Mini Album < CHASE > 2022/12/06",
      "stanzas": [
        [
          "기나긴 my choice [최민호]||gi 哪 gin my choice [崔珉豪]",
          "그려왔던 꿈[최민호]||科 柳 哇 東 空[崔珉豪]",
          "하루아침 눈앞에 번져가듯 펼친 way||哈 魯 阿 七m 嫩 阿 欸 奔 jyu 嘎 得 pyu 親 way",
          "혼자였던 night and day 이젠 모두 뒤로해||魂 價 yeot 東 night and day 依 jen 莫 度 dwi 羅 嘿"
        ],
        [
          "끝없는 my choice [최민호]||克 歐 嫩 my choice [崔珉豪]",
          "꿈꿔왔던 곳[최민호]||空 kkwo 哇 東 勾[崔珉豪]",
          "무의미한 선택도 나를 위한 길로 move||木 依 米 韓 森 te 豆 哪 類 wi 韓 gi 羅 move",
          "믿음 속에 걸었던 모든 순간 소중해||米 嗯m 搜 欸 勾 eot 東 莫 登 蘇n 甘 搜 中 嘿"
        ],
        [
          "Take it slow {slow}||Take it slow {slow}",
          "때로는 이렇게 뒤를 돌아{봐} (oh)||te 羅 嫩 依 羅 ge dwi 類 豆 阿{吧} (oh)",
          "아무 일 없던 듯이 굴어||阿 木 依 歐 東 得 依 咕 歐",
          "But ayy 지난 맘엔 상처뿐||But ayy 機 難 媽m en 商 抽 分"
        ],
        [
          "수많은 기로의 연속인 {life}||蘇 曼 嗯 gi 羅 依 永 搜 因 {life}",
          "애쓰고 발버둥 쳐봐도 {봐}||欸 私 溝 吧 波 東 chyeo 吧 豆 {吧}",
          "망설일 시간도 부족해 {난}||忙 搜 依 西 甘 豆 布 揪 嘿 {難}",
          "젤 먼저 앞장서 {go for a drive, go for a drive yeah}||je 蒙 揪 阿 將 搜 {go for a drive, go for a drive yeah}",
          "쉴 틈 없이 달려 멈춰 서려고 할 때||swil 特m 歐 依 搭 柳 莫m chwo 搜 柳 溝 哈 te",
          "고민들은 다 {delete} 오늘은 잠깐 {쉴래}||溝 敏 得 嗯 搭 {delete} 歐 嫩 嗯 站 kkan {swil 咧}"
        ],
        [
          "이제 좀 알 것 같아 진짜 내 모습들을||依 je 中 阿 苟 嘎 阿 進 價 內 莫 私 得 嗯",
          "느려진 속도 속에 더 많은 걸 느껴||嫩 柳 進 搜 豆 搜 欸 豆 曼 嗯 勾 嫩 kkyeo"
        ],
        [
          "기나긴 my choice (긴 my choice) [최민호]||gi 哪 gin my choice (gin my choice) [崔珉豪]",
          "그려왔던 꿈 (all my dream) [최민호]||科 柳 哇 東 空 (all my dream) [崔珉豪]",
          "하루아침 눈앞에 (yeah) 번져가듯 펼친 way (way)||哈 魯 阿 七m 嫩 阿 欸 (yeah) 奔 jyu 嘎 得 pyu 親 way (way)",
          "혼자였던 night and day (day) 이젠 모두 뒤로해 (뒤로해)||魂 價 yeot 東 night and day (day) 依 jen 莫 度 dwi 羅 嘿 (dwi 羅 嘿)"
        ],
        [
          "끝없는 my choice [최민호]||克 歐 嫩 my choice [崔珉豪]",
          "꿈꿔왔던 곳 [최민호]||空 kkwo 哇 東 勾 [崔珉豪]",
          "무의미한 선택도 나를 위한 길로 move||木 依 米 韓 森 te 豆 哪 類 wi 韓 gi 羅 move",
          "믿음 속에 걸었던 모든 순간 소중해||米 嗯m 搜 欸 勾 eot 東 莫 登 蘇n 甘 搜 中 嘿"
        ],
        [
          "{Ayy} 여유로운 걸음이 만드는 리듬 {리듬}||{Ayy} yo yu 羅 屋n 勾 嗯m 依 曼 得 嫩 里 deum {里 deum}",
          "천천히 둘러봐 날 감싼 추억들 (추억)||川 川 ㄏㄧ 度 羅 吧 哪 甘 ssan 秋 歐 得 (秋 歐)",
          "심장 가득한 {숨소리}, 반짝 빛나는 {내 눈빛} (눈빛)||心 將 嘎 得 韓 {蘇m 搜 里}, 辦 價 bi 哪 嫩 {內 嫩 bi} (嫩 bi)",
          "잃어버렸던 {puzzle piece} 한 번도 잊은 적 없지||依 歐 波 ryeot 東 {puzzle piece} 韓 奔 豆 it 嗯 揪 歐 機",
          "불안은 어느새 (yeah) 나를 달아나||布 安 嗯 歐 嫩 se (yeah) 哪 類 搭 阿 哪",
          "한 템포 늦출 때 {어긋난 bad thing 제자릴 찾는 beat} (my beat)||韓 tem 波 嫩 秋 te {歐 科 難 bad thing je 價 里 擦 嫩 beat} (my beat)",
          "어제가 아닌 오늘을 걸어갈래 나답게||歐 je 嘎 阿 nin 歐 嫩 嗯 勾 歐 嘎 咧 哪 搭 ge"
        ],
        [
          "내 모든 선택들에 후회는 없을 테니||內 莫 登 森 te 得 欸 呼 hwe 嫩 歐 嗯 te 妮",
          "저무는 노을 끝에 이 순간을 즐겨||揪 木 嫩 諾 嗯 克 欸 依 蘇n 甘 嗯 滋 gyu"
        ],
        [
          "기나긴 my choice (긴 my choice)  [최민호]||gi 哪 gin my choice (gin my choice) [崔珉豪]",
          "그려왔던 꿈 (all my dream) [최민호]||科 柳 哇 東 空 (all my dream) [崔珉豪]",
          "하루아침 눈앞에 (yeah) 번져가듯 펼친 way (way)||哈 魯 阿 七m 嫩 阿 欸 (yeah) 奔 jyu 嘎 得 pyu 親 way (way)",
          "혼자였던 night and day (day) 이젠 모두 뒤로해 (뒤로해)||魂 價 yeot 東 night and day (day) 依 jen 莫 度 dwi 羅 嘿 (dwi 羅 嘿)"
        ],
        [
          "끝없는 my choice (yeah) [최민호]||克 歐 嫩 my choice (yeah) [崔珉豪]",
          "꿈꿔왔던 곳 [최민호]||空 kkwo 哇 東 勾 [崔珉豪]",
          "무의미한 선택도 (선택도)||木 依 米 韓 森 te 豆 (森 te 豆)",
          "나를 위한 길로 move (길을 따라 move)||哪 類 wi 韓 gi 羅 move (gi 嗯 搭 拉 move)",
          "믿음 속에 걸었던 모든 순간 소중해 yeah||米 嗯m 搜 欸 勾 eot 東 莫 登 蘇n 甘 搜 中 嘿 yeah",
          "[최민호 사랑해*8]||[崔珉豪 撒 朗 嘿*8]"
        ]
      ],
      "type": "fanchant"
    },
    {
      "id": "stay-for-a-night",
      "title": "Stay for a night",
      "note": "Digital Single < Stay for a night > 2024/01/06",
      "stanzas": [
        [
          "[최민호]||[崔珉豪]"
        ],
        [
          "오랜만에 늦게 wake up||歐 ren 曼 欸 嫩 ge wake up",
          "폰은 방전돼 있어||phone 嗯 幫 全 dwe 依 歐",
          "아무 연락 없어 난, mm-mm-mm [최민호]||阿 木 永 拉 歐 歐 難, mm-mm-mm [崔珉豪]",
          "짧은 산책||價 嗯 三 che",
          "끝은 카페||克 嗯 卡 pe",
          "어느새 차디찬 공기는, mm-mm-mm[최민호]||歐 嫩 se 擦 低 參 空 gi 嫩, mm-mm-mm[崔珉豪]"
        ],
        [
          "뭔지 모를 something||won 機 莫 類 something",
          "오늘만큼은 나||歐 嫩 曼 科m 嗯 哪",
          "{왠지 이 기분이}||{waen 機 依 gi 分 依}",
          "낯선 것 같아||哪 森 苟 嘎 阿",
          "힘든 고민도 슬픈 생각도||ㄏㄧm 登 溝 敏 豆 私 peun sen 嘎 豆",
          "{이젠 말할게}||{依 jen 媽 哈 ge}"
        ],
        [
          "{Baby, just stay for a night}||{Baby, just stay for a night}",
          "커져가던 불안||科 jyu 嘎 東 布 安",
          "매번 조급한 마음 너머||妹 奔 揪 科 韓 媽 嗯m 諾 莫",
          "날 비추던 your eyes||哪 bi 秋 東 your eyes",
          "Oh, baby, {말 없는 달}||Oh, baby, {媽 歐 嫩 搭}",
          "늦은 밤 새벽 그 사이||嫩 嗯 版m se byu 科 撒 依",
          "돌고 돌아도 닿지 못한||豆 溝 豆 阿 豆 搭 機 莫 韓",
          "널 생각하며 난||諾 sen 嘎 哈 myeo 難",
          "이 기억 속에||依 gi 歐 搜 欸"
        ],
        [
          "익숙한 도심 고요한 time||依 蘇 韓 豆 心 溝 約 韓 time",
          "내겐 낮보다 중요한 {순간}||內 gen 哪 波 搭 中 約 韓 {蘇n 甘}",
          "혼자일 땐||魂 價 依 ttaen",
          "유독 더 깊은 밤||yu 豆 豆 gi 嗯 版m",
          "Oh, 소란한 낮과는 {달라진}||Oh, 搜 蘭 韓 哪 瓜 嫩 {搭 拉 進}",
          "공기와 소리들 속||空 gi 哇 搜 里 得 搜",
          "{More, more}||{More, more}",
          "흐렸던 눈앞이||ㄏ ryeot 東 嫩 阿 依",
          "선명해지는 걸 느껴, yeah||森 明 嘿 機 嫩 勾 嫩 kkyeo, yeah"
        ],
        [
          "{솔직하게}||{搜 機 哈 ge}",
          "{난 네 앞에}||{難 內 阿 欸}",
          "{서는 순간을 그려왔어}||{搜 嫩 蘇n 甘 嗯 科 柳 哇 歐}",
          "{내 하루에 들어와}||{內 哈 魯 欸 得 歐 哇}",
          "이젠 말할게||依 jen 媽 哈 ge"
        ],
        [
          "{Baby, just stay for a night}||{Baby, just stay for a night}",
          "커져가던 불안||科 jyu 嘎 東 布 安",
          "매번 조급한 마음 너머||妹 奔 揪 科 韓 媽 嗯m 諾 莫",
          "날 비추던 your eyes||哪 bi 秋 東 your eyes",
          "Oh, baby, {말 없는 달}||Oh, baby, {媽 歐 嫩 搭}",
          "늦은 밤 새벽 그 사이||嫩 嗯 版m se byu 科 撒 依",
          "돌고 돌아도 닿지 못한||豆 溝 豆 阿 豆 搭 機 莫 韓",
          "널 생각하며 난||諾 sen 嘎 哈 myeo 難",
          "이 기억 속에||依 gi 歐 搜 欸"
        ],
        [
          "Oh, 이젠 보여줄래||Oh, 依 jen 波 yo 揪 咧",
          "Come and look at my eyes||Come and look at my eyes",
          "Ooh, ooh, 긴 밤을 지나||Ooh, ooh, gin 版m 嗯 機 哪"
        ],
        [
          "{Baby, just stay for a night}||{Baby, just stay for a night}",
          "커져가던 불안||科 jyu 嘎 東 布 安",
          "매번 조급한 마음 너머||妹 奔 揪 科 韓 媽 嗯m 諾 莫",
          "날 비추던 your eyes||哪 bi 秋 東 your eyes",
          "Oh, baby, {저무는 달}||Oh, baby, {揪 木 嫩 搭}",
          "늦은 밤 새벽 그 사이||嫩 嗯 版m se byu 科 撒 依",
          "길고 깊은 이 어둠에도||gi 溝 gi 嗯 依 歐 度 欸 豆",
          "너를 생각해 나||諾 類 sen 嘎 嘿 哪",
          "오랜 내 밤을||歐 ren 內 版m 嗯"
        ],
        [
          "Oh, baby, just stay for a night [최민호]||Oh, baby, just stay for a night [崔珉豪]",
          "Baby, just stay for a night||Baby, just stay for a night",
          "Oh, baby, baby||Oh, baby, baby"
        ]
      ],
      "type": "fanchant"
    },
    {
      "id": "call-back",
      "title": "CALL BACK",
      "note": "1st Album < CALL BACK > 2024/11/04",
      "stanzas": [
        [
          "(1, 2, 3, 4, 5, 6, 7) [최민호 CALL BACK]||(1, 2, 3, 4, 5, 6, 7) [崔珉豪 CALL BACK]",
          "이건 내 진심의 {고백}||依苟 內 真西梅 {溝貝}",
          "알잖아 빈말 따윈 {못 해}||阿價那 比媽 搭溫 {莫 嘿}",
          "이미 넌 내 Only wanna||依米 諾 內 Only wanna",
          "여름밤 꿈처럼||yo魯吧m 古chyo龍",
          "한 줄기 빛처럼||韓 주起 比chyo龍",
          "{Deep in my 품}||{Deep in my 普m}"
        ],
        [
          "난 원래 고민보다 {먼저}||難 wo咧 溝米波搭 {mo jyo}",
          "깊이 더 맘을 {던져}||起皮 豆 媽木 {豆 jyo}",
          "이끌리는 대로 전부 아낌없이||依科李嫩 ㄉㄟ囉 jen布 阿起m歐西",
          "보여주고 말지 사랑마저도 [최민호]||波yo主溝 媽機 撒拉媽jyo豆 [崔珉豪]"
        ],
        [
          "전화를 걸긴||jen哇魯 溝起",
          "늦은 열두 시||嫩真 yo都 西",
          "울린 벨소리||屋林 貝搜李",
          "Will it be, will it be, will it be you?||Will it be, will it be, will it be you?"
        ],
        [
          "{Na nanana nanana}||{Na nanana nanana}",
          "Gotta call back||Gotta call back",
          "{Na nanana nanana}||{Na nanana nanana}",
          "널 놓치기 전에||諾 諾起起 jyo內",
          "{Na nanana nanana}||{Na nanana nanana}",
          "Gotta call back||Gotta call back",
          "Na nanana nanana||Na nanana nanana",
          "갈게 너의 곁에 [최민호 CALL BACK]||嘎ge 諾耶 gyoㄉㄟ [崔珉豪 CALL BACK]"
        ],
        [
          "이미 널 향해서 {기운}||依米 諾 hyang嘿搜 {起運}",
          "눈 마주친 순간 {Prism}||怒 媽主七 私乾 {Prism}",
          "가보지 못한 그 어디든 {Ride}||嘎波機 莫韓 科 歐低疼 {Ride}",
          "달릴수록 빛날||搭李私囉 比那",
          "긴 밤을 Feels right [YA]||金 吧木 Feels right [YA]",
          "쏟아져 내리는 Starry||搜搭jyo 內李嫩 Starry",
          "밤새 단둘이 Counting||吧m塞 丹都李 Counting",
          "{10, 9, 8, 7, 6, 5, 4, 3, 2, 1}||{10, 9, 8, 7, 6, 5, 4, 3, 2, 1}",
          "Girl got me fallin'||Girl got me fallin'"
        ],
        [
          "Yeah 속도를 올려||Yeah 搜豆魯 歐ryo",
          "끝없이 Running||科豆西 Running",
          "느껴져 왠지||嫩gyojyo wen機",
          "{Will it be, will it be you?}||{Will it be, will it be you?}"
        ],
        [
          "집어 든 차 키||機波 都 洽 키",
          "꽉 쥔 내 손이||gwa jwin 內 搜尼",
          "전하는 떨림||jen哈嫩 豆林",
          "Will it be, will it be, will it be you?||Will it be, will it be, will it be you?"
        ],
        [
          "{Na nanana nanana}||{Na nanana nanana}",
          "Gotta call back||Gotta call back",
          "{Na nanana nanana}||{Na nanana nanana}",
          "널 놓치기 전에||諾 諾起起 jyo內",
          "{Na nanana nanana}||{Na nanana nanana}",
          "Gotta call back||Gotta call back",
          "{Na nanana nanana}||{Na nanana nanana}",
          "갈게 너의 곁에 [최민호 CALL BACK]||嘎ge 諾耶 gyoㄉㄟ [崔珉豪 CALL BACK]"
        ],
        [
          "Will it be, will it be, will it be you?||Will it be, will it be, will it be you?",
          "확신해 우린||hwak西嘿 屋林",
          "Will it be, will it be, will it be you?||Will it be, will it be, will it be you?",
          "서로를 원해 Yeah||搜囉魯 wo嘿 Yeah"
        ],
        [
          "지금 네 맘이||機根 內 媽米",
          "느껴져 이미||嫩gyojyo 依米",
          "들리는 Heartbeat||都李嫩 Heartbeat",
          "{Will it be, will it be you?}||{Will it be, will it be you?}"
        ],
        [
          "망설임 없이||媽搜林 歐西",
          "널 향해 Running||諾 hyang嘿 Running",
          "내 품에 안긴||內 普梅 安起",
          "Will it be, will it be, will it be you?||Will it be, will it be, will it be you?"
        ],
        [
          "{Na nanana nanana}||{Na nanana nanana}",
          "Gotta call back||Gotta call back",
          "{Na nanana nanana}||{Na nanana nanana}",
          "널 놓치기 전에||諾 諾起起 jyo內",
          "{Na nanana nanana}||{Na nanana nanana}",
          "Gotta call back||Gotta call back",
          "{Na nanana nanana}||{Na nanana nanana}",
          "갈게 너의 곁에 [최민호 최민호 최민호]||嘎ge 諾耶 gyoㄉㄟ [崔珉豪 崔珉豪 崔珉豪]"
        ],
        [
          "Gotta call back [최민호 최민호]||Gotta call back [崔珉豪 崔珉豪]",
          "Will it be, will it be you?||Will it be, will it be you?",
          "지금 네게 Call back [최민호 최민호 최민호]||機根 內ge Call back [崔珉豪 崔珉豪 崔珉豪]"
        ],
        [
          "Gotta call back [최민호 최민호]||Gotta call back [崔珉豪 崔珉豪]",
          "Will it be, will it be you?||Will it be, will it be you?",
          "받아 줘 내 {Call back}||吧搭 jwo 內 {Call back}"
        ]
      ],
      "type": "fanchant"
    },
    {
      "id": "slow-down",
      "title": "Slow Down",
      "note": "1st Album < CALL BACK > 2024/11/04",
      "stanzas": [
        [
          "So can you just slow down for me? Slow down||So can you just slow down for me? Slow down",
          "Slow down for me, slow down||Slow down for me, slow down"
        ],
        [
          "선명한 city lights||森 明 韓 city lights",
          "어느 밤 속 너와 나||歐 嫩 版m 搜 諾 哇 哪",
          "밤새도록 빛을 따라 걷고 있어||版m se 豆 羅 bi 嗯 搭 拉 geot 溝 依 歐",
          "눈 마주칠 때마다||嫩 媽 揪 七 te 媽 搭",
          "넌 마치 그림 속 같아 yeah||弄 媽 七 科 林 搜 嘎 阿 yeah",
          "한 걸음만 늦춰 줘||韓 勾 嗯m 曼 嫩 chwo jwo",
          "점점 더 넌 멀어져||揪m 揪m 豆 弄 莫 歐 jyu",
          "짙푸른 강물에 일렁인 우린||機 普 倫 剛 木 欸 依 reong 因 屋 林",
          "서로 말곤 지울 뿐이지 yeah||搜 羅 媽 宮 機 屋 分 依 機 yeah",
          "꿈인 듯이 물들어||空 因 得 依 木 得 歐",
          "이 밤 너와 날 재촉해도||依 版m 諾 哇 哪 jye 抽 嘿 豆"
        ],
        [
          "So can you just slow down for me? Slow down||So can you just slow down for me? Slow down",
          "지금 너의 모습||機 金 諾 依 莫 私",
          "가득 담아내고 싶어 내 두 눈에 eh||嘎 得 淡 阿 內 溝 西 波 內 度 嫩 欸 eh",
          "So can you just slow down for me? Slow down||So can you just slow down for me? Slow down",
          "우릴 위해 밤이 느려져 가 yeah||屋 里 wi 嘿 版m 依 嫩 柳 jyu 嘎 yeah",
          "Slow down for me, slow down||Slow down for me, slow down"
        ],
        [
          "괜히 뒤돌아 (웃지 마)||kwen ㄏㄧ dwi 豆 阿 (屋 機 媽)",
          "다시 빨라져 (가지 마)||搭 西 吧 拉 jyu (嘎 機 媽)",
          "벌써 네 그림잔 멀어져 가||波 搜 內 科 林 贊 莫 歐 jyu 嘎",
          "맘이 또 급해져 (맘이 또 급해져)||媽m 依 偷 科 嘿 jyu (媽m 依 偷 科 嘿 jyu)",
          "너울진 달빛도 (yeah)||諾 屋 進 搭 bi 豆 (yeah)",
          "깊이 잠들고 (yeah)||gi 依 站 得 溝 (yeah)",
          "둘만이 남을 테니||度 曼 依 男 嗯 te 妮",
          "느리게 가 줘 (느리게 가 줘 oh, right)||嫩 里 ge 嘎 jwo (嫩 里 ge 嘎 jwo oh, right)",
          "시간마저 느려져 (시간마저 느려져)||西 甘 媽 揪 嫩 柳 jyu (西 甘 媽 揪 嫩 柳 jyu)",
          "이 밤 너와 나를 재촉한대도||依 版m 諾 哇 哪 類 jye 抽 韓 de 豆"
        ],
        [
          "So can you just slow down for me? Slow down||So can you just slow down for me? Slow down",
          "지금 너의 모습||機 金 諾 依 莫 私",
          "가득 담아내고 싶어 내 두 눈에 eh (눈에, 눈에)||嘎 得 淡 阿 內 溝 西 波 內 度 嫩 欸 eh (嫩 欸, 嫩 欸)",
          "So can you just slow down for me? Slow down||So can you just slow down for me? Slow down",
          "우릴 위해 밤이 느려져 가 yeah||屋 里 wi 嘿 版m 依 嫩 柳 jyu 嘎 yeah",
          "Slow down for me, slow down (oh, yeah)||Slow down for me, slow down (oh, yeah)"
        ],
        [
          "Slow down, oh||Slow down, oh",
          "You can just slow down, slow down||You can just slow down, slow down"
        ],
        [
          "So can you slow down for me? Slow down||So can you slow down for me? Slow down",
          "지금 너의 모습||機 金 諾 依 莫 私",
          "가득 담아내고 싶어 내 두 눈에 eh (눈에, 눈에)||嘎 得 淡 阿 內 溝 西 波 內 度 嫩 欸 eh (嫩 欸, 嫩 欸)",
          "So can you just slow down for me? Slow down||So can you just slow down for me? Slow down",
          "달빛 아래 우린 느려져 가 yeah||搭 bi 阿 咧 屋 林 嫩 柳 jyu 嘎 yeah",
          "Slow down for me, slow down||Slow down for me, slow down"
        ],
        [
          "Slow down for me, slow down||Slow down for me, slow down",
          "Slow down for me, slow down||Slow down for me, slow down"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "fireworks-feat-of-riize",
      "title": "FIREWORKS (Feat. 소희 of RIIZE)",
      "note": "1st Album < CALL BACK > 2024/11/04",
      "stanzas": [
        [
          "You shining way too bright for 'em (okay)||You shining way too bright for 'em (okay)",
          "(Ta-ta-ta-ta, ta-ra-ra-ta, ra-ta-ta-ta) yeah, so lit, so lit||(Ta-ta-ta-ta, ta-ra-ra-ta, ra-ta-ta-ta) yeah, so lit, so lit",
          "(Ta-ra-ra-ta, ta-ta-ta, ta-ra-ta) I'm watching you||(Ta-ra-ra-ta, ta-ta-ta, ta-ra-ta) I'm watching you"
        ],
        [
          "Let's light it up my fireworks||Let's light it up my fireworks",
          "Too lit, too lit, my fireworks||Too lit, too lit, my fireworks",
          "Go tick, tick, boom, my fireworks||Go tick, tick, boom, my fireworks",
          "도시 불빛 더 빛나는 건 us||豆 西 布 bi 豆 bi 哪 嫩 公 us",
          "사람들이 스친 사랑과 꿈같이||撒 朗 得 依 私 親 撒 朗 瓜 空 嘎 依",
          "And make 'em say, hey, ho, okay||And make 'em say, hey, ho, okay",
          "'Cause you so lit, yeah, you so lit||'Cause you so lit, yeah, you so lit"
        ],
        [
          "Boom, tick, tick, boom||Boom, tick, tick, boom",
          "바쁘게만 가는 시간은 run||吧 布 ge 曼 嘎 嫩 西 甘 嗯 run",
          "쏟아지는 하품 커핀 씀||搜 阿 機 嫩 哈 普m 科 pin 私m",
          "출구를 찾아 더 헤매지 마||秋 咕 類 擦 阿 豆 嘿 妹 機 媽",
          "게임 하듯 fly 가볍게 slide||ge 依m 哈 得 fly 嘎 byeop ge slide",
          "멈추기보단 난 뛰는 type (whoa)||莫m 秋 gi 波 單 難 twi 嫩 type (whoa)",
          "더 새롭게 채워낼 거라면||豆 se rop ge che 我 內 苟 拉 棉",
          "유일한 정답, 뜨겁게 불태워, 다 비워봐 (whoa)||yu 依 韓 中 搭, 特 夠 ge 布 te 我, 搭 bi 我 吧 (whoa)"
        ],
        [
          "Sorry, I can't handle it||Sorry, I can't handle it",
          "걱정은 I'm done, done 던질게||勾 中 嗯 I'm done, done 東 機 ge",
          "바라는 게 right here 완벽해 no cap||吧 拉 嫩 ge right here 萬 byu 嘿 no cap",
          "날 살아있게 만드는 불틴 나라고 whoa (hey)||哪 撒 阿 依 ge 曼 得 嫩 布 tin 哪 拉 溝 whoa (hey)",
          "Tick, tick, blow (okay)||Tick, tick, blow (okay)",
          "장난을 치듯이 부딪혀 (you know)||將 難 嗯 七 得 依 布 低 hyeo (you know)",
          "Watch out 새까만 현실이 다가올 때||Watch out se 嘎 曼 現 西 依 搭 嘎 歐 te",
          "Burn it 움직여봐 explode||Burn it 屋m 機 yo 吧 explode"
        ],
        [
          "Let's light it up my fireworks (my fireworks)||Let's light it up my fireworks (my fireworks)",
          "Too lit, too lit, my fireworks (my fireworks)||Too lit, too lit, my fireworks (my fireworks)",
          "Go tick, tick, boom, my fireworks (my fireworks)||Go tick, tick, boom, my fireworks (my fireworks)",
          "도시 불빛 더 빛나는 건 us (oh)||豆 西 布 bi 豆 bi 哪 嫩 公 us (oh)",
          "사람들이 스친 (my fireworks)||撒 朗 得 依 私 親 (my fireworks)",
          "사랑과 꿈같이 (my fireworks, oh)||撒 朗 瓜 空 嘎 依 (my fireworks, oh)",
          "And make 'em say, hey, ho (my fireworks), okay||And make 'em say, hey, ho (my fireworks), okay",
          "'Cause you so lit, yeah, you so lit||'Cause you so lit, yeah, you so lit"
        ],
        [
          "복잡한 건 버려두고 turn||波 價 韓 公 波 柳 度 溝 turn",
          "피로감은 꺼버리고 감각을 켜||皮 羅 甘 嗯 科 波 里 溝 甘 嘎 嗯 kyu",
          "Ah 여기 불티 심장 속 something||Ah yo gi 布 ti 心 將 搜 something",
          "이걸 가만히 둘 수 있겠어? No||依 勾 嘎 曼 ㄏㄧ 度 蘇 依 ge 歐? No",
          "Ah 뭔가를 더 예측하지 마||Ah won 嘎 類 豆 耶 策 哈 機 媽",
          "난 날 위한 축제를 맘껏 할게||難 哪 wi 韓 秋 je 類 媽m kkeot 哈 ge",
          "Ah 나란 불씨 터트릴 timing||Ah 哪 蘭 布 西 透 特 里 timing",
          "누가 이런 날 막고 싶겠어? No (whoa)||怒 嘎 依 龍 哪 媽 溝 西 ge 歐? No (whoa)"
        ],
        [
          "So lit 다들 똑같지||So lit 搭 得 偷 嘎 機",
          "매일을 get lost, lost 헤맬 때||妹 依 嗯 get lost, lost 嘿 mael te",
          "즐기면 돼 right here 충분해 no cap||滋 gi 棉 dwe right here 充 分 嘿 no cap",
          "눈 아플 만큼 빛나는 몸짓 여기 있어 whoa (hey)||嫩 阿 普 曼 科m bi 哪 嫩 莫m 機 yo gi 依 歐 whoa (hey)",
          "Tick, tick, blow (okay)||Tick, tick, blow (okay)",
          "춤추듯 빛을 내주는 flow (you know)||秋m 秋 得 bi 嗯 內 揪 嫩 flow (you know)",
          "Watch out 보란 듯 쏟아질 내일 앞에||Watch out 波 蘭 得 搜 阿 機 內 依 阿 欸",
          "던져 불꽃처럼 계속||東 jyu 布 勾 抽 羅m gye 搜"
        ],
        [
          "Let's light it up my fireworks (my fireworks)||Let's light it up my fireworks (my fireworks)",
          "Too lit, too lit, my fireworks (my fireworks)||Too lit, too lit, my fireworks (my fireworks)",
          "Go tick, tick, boom, my fireworks (my fireworks)||Go tick, tick, boom, my fireworks (my fireworks)",
          "'Cause you so lit, yeah, you so lit||'Cause you so lit, yeah, you so lit"
        ],
        [
          "지친 순간에도 끝이 아니야||機 親 蘇n 甘 欸 豆 克 依 阿 妮 呀",
          "We're irreplaceable (irreplaceable)||We're irreplaceable (irreplaceable)",
          "살아있는 지금 우린 절대 식지 않아 (계속 타올라)||撒 阿 依 嫩 機 金 屋 林 揪 de 西 機 安 阿 (gye 搜 他 歐 拉)",
          "No questions about it 다시 타올라||No questions about it 搭 西 他 歐 拉",
          "Let's light it up my fireworks||Let's light it up my fireworks",
          "Too lit, too lit, my fireworks||Too lit, too lit, my fireworks",
          "Go tick, tick, boom, my fireworks (my fireworks)||Go tick, tick, boom, my fireworks (my fireworks)",
          "도시 불빛 더 빛나는 건 us (oh)||豆 西 布 bi 豆 bi 哪 嫩 公 us (oh)",
          "사람들이 스친 사랑과 꿈같이||撒 朗 得 依 私 親 撒 朗 瓜 空 嘎 依",
          "And make 'em say, hey (say, hey), ho (whoa), okay||And make 'em say, hey (say, hey), ho (whoa), okay",
          "'Cause you so lit, yeah, you so lit||'Cause you so lit, yeah, you so lit"
        ],
        [
          "Ah, ah-ah-ah||Ah, ah-ah-ah",
          "불빛 더 빛나는 건 us||布 bi 豆 bi 哪 嫩 公 us",
          "Ta-ta-ta-ta, ta-ra-ra-ta, ra-ta-ta-ta||Ta-ta-ta-ta, ta-ra-ra-ta, ra-ta-ta-ta",
          "Ta-ra-ta-ta-ta, ta-ta-ta-ta||Ta-ra-ta-ta-ta, ta-ta-ta-ta"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "came-and-left-me",
      "title": "Came And Left Me",
      "note": "1st Album < CALL BACK > 2024/11/04",
      "stanzas": [
        [
          "(1, 2, 3) [최/민/호]||(1, 2, 3) [崔/珉/豪]",
          "대체 뭘 지키기 위해||ㄉㄟ切 mo 機起起 威嘿",
          "혼자 버텼는지도||紅價 波tyo嫩機豆",
          "희미해진 Scene에||希米嘿真 Scene欸",
          "의미 같은 건 없어||依米 嘎疼 苟 歐搜"
        ],
        [
          "무너진 맘의 밑단||姆諾真 媽梅 米丹",
          "딱히 거슬리지 않아||搭希 溝私李機 安阿",
          "네 웃음이 날||內 屋私米 那",
          "웃게 하지 못해||屋ge 哈機 莫嘿"
        ],
        [
          "쏟아지는 Heavy rain [최]||搜搭機嫩 Heavy rain [崔]",
          "밀려들어 In my head [민]||米ryo都囉 In my head [珉]",
          "널 씻겨내려 대 [호]||諾 西gyo內ryo ㄉㄟ [豪]"
        ],
        [
          "멈춰 둔 {Screen}||莫m chwo 都 {Screen}",
          "안에 담긴 너와 내 얘긴||安內 丹起 諾哇 內 耶起",
          "예상했던 꽉 닫힌 {Ending}||耶尚嘿豆 gwa 搭希 {Ending}",
          "Not insane, did you run away||Not insane, did you run away",
          "무던하게 널 떠나||姆豆哈ge 諾 豆那"
        ],
        [
          "저 어두운 {Screen}||jyo 歐都屋 {Screen}",
          "뒤에 남긴 미련도 없이||推欸 難起 米ryon豆 歐西",
          "맘의 문도 꽉 닫힐 {Ending}||媽梅 悶豆 gwa 搭希 {Ending}",
          "Love 뭐든 지겨워 이제||Love mo疼 機gyowo 依傑",
          "Haven {일지 몰라}||Haven {依機 莫拉}",
          "You came and left me [Ah]||You came and left me [Ah]"
        ],
        [
          "Since you came and left me [Ah]||Since you came and left me [Ah]",
          "Haven {일지 몰라}||Haven {依機 莫拉}",
          "You came and left me||You came and left me"
        ],
        [
          "뻔한 거짓의 증거||bbe韓 溝機k耶 金溝",
          "앞뒤 안 맞는 네 말||阿推 安 媽嫩 內 媽",
          "화나기보단 우스워||hwa那起波丹 屋私wo",
          "묻고 싶지도 않아||姆溝 西機豆 安阿"
        ],
        [
          "준비된 눈물 연기||真比推 怒姆 yon起",
          "우습도록 티가 나||屋私豆囉 提嘎 那",
          "그렇게 넌 끝까지||科囉ke 諾 科嘎機",
          "그저 너밖에 몰라||科jyo 諾吧ge 莫拉"
        ],
        [
          "소중했던 모든 게 [최]||搜中嘿豆 莫都 ge [崔]",
          "부서져 두 발 아래 [민]||布搜jyo 都 吧 阿咧 [珉]",
          "이젠 다 뒤로해 [호]||依jen 搭 推囉嘿 [豪]"
        ],
        [
          "멈춰 둔 {Screen}||莫m chwo 都 {Screen}",
          "안에 담긴 너와 내 얘긴||安內 丹起 諾哇 內 耶起",
          "예상했던 꽉 닫힌 {Ending}||耶尚嘿豆 gwa 搭希 {Ending}",
          "Not insane, did you run away||Not insane, did you run away",
          "무던하게 널 떠나||姆豆哈ge 諾 豆那"
        ],
        [
          "저 어두운 {Screen}||jyo 歐都屋 {Screen}",
          "뒤에 남긴 미련도 없이||推欸 難起 米ryon豆 歐西",
          "맘의 문도 꽉 닫힐 {Ending}||媽梅 悶豆 gwa 搭希 {Ending}",
          "Love 뭐든 지겨워 이제||Love mo疼 機gyowo 依傑",
          "Haven {일지 몰라}||Haven {依機 莫拉}",
          "You came and left me [Ah]||You came and left me [Ah]"
        ],
        [
          "Since you came and left me [Ah]||Since you came and left me [Ah]",
          "Haven {일지 몰라}||Haven {依機 莫拉}",
          "You came and left me||You came and left me"
        ],
        [
          "Forget me [최/민/호] 부디 Forget me [영/원/히]||Forget me [崔/珉/豪] 布低 Forget me [永/元/希]",
          "Forget me [사랑/해] 제발 Forget me oh, oh||Forget me [撒拉/嘿] 傑吧 Forget me oh, oh"
        ],
        [
          "닫아 둔 {Screen}||搭搭 都 {Screen}",
          "안에 담긴 너와 내 얘긴||安內 丹起 諾哇 內 耶起",
          "속편조차 {없어 알잖니}||搜pyonjo恰 {歐搜 阿價尼}",
          "Not insane, did you run away||Not insane, did you run away",
          "상관없어 모두 다||尚gwan歐搜 莫都 搭"
        ],
        [
          "저 공허한 {Screen}||jyo 溝吼韓 {Screen}",
          "위에 아름다웠던 연인||威欸 阿魯m搭wo豆 yon依",
          "씁쓸하게 {웃게 되겠지}||私私哈ge {屋ge 推ge機}",
          "Love 더는 지겨워 이제||Love 豆嫩 機gyowo 依傑",
          "Heaven {이길 바라}||Heaven {依起 吧拉}",
          "You came and left me [Ah]||You came and left me [Ah]"
        ],
        [
          "Since you came and left me [Ah]||Since you came and left me [Ah]",
          "Heaven {이길 바라}||Heaven {依起 吧拉}",
          "You came and left me [Ah]||You came and left me [Ah]"
        ],
        [
          "Heaven {같아 내겐}||Heaven {嘎他 內gen}",
          "You came and left me [Ah]||You came and left me [Ah]",
          "Heaven {같아 이미}||Heaven {嘎他 依米}",
          "You came and left me||You came and left me"
        ]
      ],
      "type": "fanchant"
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
          "이미 everything is done 감히 예상하지 마||依 米 everything is done 甘 ㄏㄧ 耶 商 哈 機 媽",
          "어느 누구도 no doubt 예측하지 못할 움직임||歐 嫩 怒 咕 豆 no doubt 耶 策 哈 機 莫 哈 屋m 機 依m",
          "나만이 날 이끌지, 끝없이(끝없이, 끝없이)||哪 曼 依 哪 依 科 機, 克 歐 西(克 歐 西, 克 歐 西)",
          "계속되는 history||gye 搜 dwe 嫩 history"
        ],
        [
          "완벽하게 feeling good 본능처럼 understood||萬 byu 哈 ge feeling good 本 能 抽 羅m understood",
          "알잖아 you know I'm cool, so pick up the pace||阿 贊 阿 you know I'm cool, so pick up the pace",
          "뒤를 따르면 돼, ain't no better way||dwi 類 搭 魯 棉 dwe, ain't no better way"
        ],
        [
          "피할 수 없어, 또다시 넘어설수록 I'll be free||皮 哈 蘇 歐 歐, 偷 搭 西 農 歐 搜 蘇 羅 I'll be free",
          "끝없는 길을 걸어||克 歐 嫩 gi 嗯 勾 歐",
          "모든 걸 던져, 또다시 뛰어들어 겁 없이 on fire||莫 登 勾 東 jyu, 偷 搭 西 twi 歐 得 歐 夠 歐 依 on fire",
          "망설일 거 없잖아||忙 搜 依 苟 歐 贊 阿"
        ],
        [
          "This what I wanna do (wanna do)||This what I wanna do (wanna do)",
          "발끝까지 brand new (brand new)||吧 克 嘎 機 brand new (brand new)",
          "거침없는 attitude||苟 七m 歐 嫩 attitude",
          "높이 차올려 just like a round kick||諾 依 擦 歐 柳 just like a round kick"
        ],
        [
          "This what I'm gonna do||This what I'm gonna do",
          "모든 순간 being cool||莫 登 蘇n 甘 being cool",
          "어디서든 make it move||歐 低 搜 登 make it move",
          "깨트려버려 just like a round kick||給 特 柳 波 柳 just like a round kick",
          "(Bow-wow, bow-wow)||(Bow-wow, bow-wow)"
        ],
        [
          "다른 걸 원해 now just prove it||搭 倫 勾 Won 嘿 now just prove it",
          "Yeah-yeah-yeah-yeah||Yeah-yeah-yeah-yeah",
          "더 깊은 곳에 감춘 reasons||豆 gi 嗯 勾 欸 甘 春 reasons",
          "마주해 이젠||媽 揪 嘿 依 jen"
        ],
        [
          "I'm the one 난 이미 간파해||I'm the one 難 依 米 甘 趴 嘿",
          "벗어나지 니 모든 의도||波 歐 哪 機 妮 莫 登 依 豆",
          "밟고 뛰어넘지 like one, two, three (like one, two, three)||bap 溝 twi 歐 農 機 like one, two, three (like one, two, three)",
          "Ain't no better way||Ain't no better way"
        ],
        [
          "멀리 이끌어, 또다시 닿은 그 순간 I'll be free||莫 里 依 科 歐, 偷 搭 西 搭 嗯 科 蘇n 甘 I'll be free",
          "영원한 빛을 원해||永 Won 韓 bi 嗯 Won 嘿",
          "모든 걸 던져, 또다시 뛰어들어 겁 없이 on fire||莫 登 勾 東 jyu, 偷 搭 西 twi 歐 得 歐 夠 歐 依 on fire",
          "망설일 거 없잖아||忙 搜 依 苟 歐 贊 阿"
        ],
        [
          "This what I wanna do (wanna do)||This what I wanna do (wanna do)",
          "발끝까지 brand new (brand new)||吧 克 嘎 機 brand new (brand new)",
          "거침없는 attitude||苟 七m 歐 嫩 attitude",
          "높이 차올려 just like a round kick (hoo)||諾 依 擦 歐 柳 just like a round kick (hoo)"
        ],
        [
          "This what I'm gonna do||This what I'm gonna do",
          "모든 순간 being cool||莫 登 蘇n 甘 being cool",
          "어디서든 make it move||歐 低 搜 登 make it move",
          "깨트려버려 just like a round kick (hoo)||給 特 柳 波 柳 just like a round kick (hoo)"
        ],
        [
          "Yah [吹哨], when I say what we gotta do||Yah [吹哨], when I say what we gotta do",
          "Yah [吹哨], when I say what you gotta do||Yah [吹哨], when I say what you gotta do",
          "Yah [吹哨], when I say what you wanna do||Yah [吹哨], when I say what you wanna do",
          "멈출 수 없어 just like a round kick (hoo)||莫m 秋 蘇 歐 歐 just like a round kick (hoo)"
        ],
        [
          "(Yah) [吹哨] this what I wanna do||(Yah) [吹哨] this what I wanna do",
          "(Yah) [吹哨] 발끝까지 brand new||(Yah) [吹哨] 吧 克 嘎 機 brand new",
          "(Yah) [吹哨] 거침없는 attitude||(Yah) [吹哨] 苟 七m 歐 嫩 attitude",
          "높이 차올려 just like a round kick [吹哨]||諾 依 擦 歐 柳 just like a round kick [吹哨]"
        ],
        [
          "망설일 거 없잖아||忙 搜 依 苟 歐 贊 阿"
        ],
        [
          "This what I wanna do (wanna do)||This what I wanna do (wanna do)",
          "발끝까지 brand new (brand new)||吧 克 嘎 機 brand new (brand new)",
          "거침없는 attitude||苟 七m 歐 嫩 attitude",
          "높이 차올려 just like a round kick||諾 依 擦 歐 柳 just like a round kick"
        ],
        [
          "This what I'm gonna do||This what I'm gonna do",
          "모든 순간 being cool||莫 登 蘇n 甘 being cool",
          "어디서든 make it move||歐 低 搜 登 make it move",
          "깨트려버려 just like a round kick||給 特 柳 波 柳 just like a round kick"
        ],
        [
          "Yah, when I say what we gotta do||Yah, when I say what we gotta do",
          "Yah, when I say what you gotta do||Yah, when I say what you gotta do",
          "Yah, when I say what you wanna do||Yah, when I say what you wanna do",
          "멈출 수 없어 just like a round kick||莫m 秋 蘇 歐 歐 just like a round kick"
        ],
        [
          "거침없는 attitude||苟 七m 歐 嫩 attitude",
          "높이 차올려 just like a round kick||諾 依 擦 歐 柳 just like a round kick"
        ]
      ],
      "type": "fanchant"
    },
    {
      "id": "affection",
      "title": "Affection",
      "note": "1st Album < CALL BACK > 2024/11/04",
      "stanzas": [
        [
          "모든 의미를 잃어가||莫 登 依 米 類 依 歐 嘎",
          "한순간 깊이 빠져든 느낌||韓 蘇n 甘 gi 依 吧 jyu 登 嫩 kkim",
          "날 집어삼킨 투명한 밤||哪 機 歐 三m kin 突 明 韓 版m",
          "처음부터 내겐 없었던 선택||抽 嗯m 布 透 內 gen 歐 eot 東 森 te"
        ],
        [
          "따르려 해 너란 여울 속||搭 魯 柳 嘿 諾 蘭 yo 屋 搜",
          "흐름에 나를 맡긴 채 이대로 계속||ㄏ 魯m 欸 哪 類 媽 gin che 依 de 羅 gye 搜",
          "Don't stop, don't stop falling down||Don't stop, don't stop falling down",
          "내 전부를 내주고 남김없이 휩쓸려도 돼||內 全 布 類 內 揪 溝 男 gim 歐 依 hwip 私 柳 豆 dwe",
          "Gimme affection||Gimme affection",
          "Gimme a, gimme affection, yeah||Gimme a, gimme affection, yeah"
        ],
        [
          "Na-na-na-na-na, na-na-na-na||Na-na-na-na-na, na-na-na-na",
          "Na-na-na-na-na||Na-na-na-na-na",
          "Just gimme a, gimme affection, yeah (na-na-na)||Just gimme a, gimme affection, yeah (na-na-na)",
          "Na-na-na-na-na, na-na-na-na||Na-na-na-na-na, na-na-na-na",
          "Na-na-na-na-na||Na-na-na-na-na",
          "Just gimme a, gimme affection, yeah (na-na-na)||Just gimme a, gimme affection, yeah (na-na-na)"
        ],
        [
          "Baby, take my breath away||Baby, take my breath away",
          "Take it, take it all away||Take it, take it all away",
          "데려가 줘 그곳에, 나의 한계 너머에||de 柳 嘎 jwo 科 勾 欸, 哪 依 韓 gye 諾 莫 欸",
          "깊고 푸른 니 품속으로 던질 테니||gi 溝 普 倫 妮 普m 搜 嗯 羅 東 機 te 妮",
          "잠겨 오길||站 gyu 歐 gi"
        ],
        [
          "가보려 해 너란 심해 속||嘎 波 柳 嘿 諾 蘭 心 嘿 搜",
          "아무도 못 닿은 그 아래, 이대로 계속||阿 木 豆 莫 搭 嗯 科 阿 咧, 依 de 羅 gye 搜",
          "Don't stop, don't stop falling down||Don't stop, don't stop falling down",
          "내 영혼을 내주고 파도처럼 부서져도 돼||內 永 魂 嗯 內 揪 溝 趴 豆 抽 羅m 布 搜 jyu 豆 dwe",
          "Gimme affection||Gimme affection",
          "Gimme a, gimme affection, yeah||Gimme a, gimme affection, yeah"
        ],
        [
          "Na-na-na-na-na, na-na-na-na||Na-na-na-na-na, na-na-na-na",
          "Na-na-na-na-na||Na-na-na-na-na",
          "Just gimme a, gimme affection, yeah (na-na-na)||Just gimme a, gimme affection, yeah (na-na-na)",
          "Na-na-na-na-na, na-na-na-na||Na-na-na-na-na, na-na-na-na",
          "Na-na-na-na-na||Na-na-na-na-na",
          "Just gimme a, gimme affection, yeah (na-na-na)||Just gimme a, gimme affection, yeah (na-na-na)"
        ],
        [
          "물거품이 돼도 돼, 흔적 하나 없이||木 苟 普m 依 dwe 豆 dwe, ㄏn 揪 哈 哪 歐 依",
          "사라져 just like a fantasy||撒 拉 jyu just like a fantasy",
          "얼마든지 더 깊게 이대로 끝없이||歐 媽 登 機 豆 gi ge 依 de 羅 克 歐 西",
          "너와 난 just like a fantasy||諾 哇 難 just like a fantasy",
          "(Yeah, yeah, yeah, yeah)||(Yeah, yeah, yeah, yeah)"
        ],
        [
          "Na-na-na-na-na, na-na-na-na||Na-na-na-na-na, na-na-na-na",
          "Na-na-na-na-na||Na-na-na-na-na",
          "Just gimme a, gimme affection, yeah (na-na-na)||Just gimme a, gimme affection, yeah (na-na-na)",
          "Na-na-na-na-na, na-na-na-na||Na-na-na-na-na, na-na-na-na",
          "Na-na-na-na-na||Na-na-na-na-na",
          "Just gimme a, gimme affection, yeah (na-na-na)||Just gimme a, gimme affection, yeah (na-na-na)"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "i-don-t-miss-you",
      "title": "I Don't Miss You",
      "note": "1st Album < CALL BACK > 2024/11/04",
      "stanzas": [
        [
          "I don't miss you 낡은 내 말버릇||I don't miss you nak 嗯 內 媽 波 魯",
          "한 줌의 기억은 다 어제가 됐거든||韓 揪m 依 gi 歐 嗯 搭 歐 je 嘎 dwaet 苟 登",
          "하루씩 널 지워내고 있어||哈 魯 ssik 諾 機 我 內 溝 依 歐",
          "차갑게 전부 식어버린 흔적||擦 嘎 ge 全 布 西 波 波 林 ㄏn 揪",
          "I don't miss you 텅 빈 혼잣말들||I don't miss you teong bin 魂 jat 媽 得"
        ],
        [
          "깊어진 밤에 뒤척인 끝에||gi 歐 進 版m 欸 dwi 抽 因 克 欸",
          "긴 꿈에서 깬 것 같아||gin 空 欸 搜 kkaen 苟 嘎 阿",
          "말라버린 눈에 슬픔은 없어||媽 拉 波 林 嫩 欸 私 普m 嗯 歐 歐",
          "금세 익숙해진 걸까||金 se 依 蘇 嘿 進 勾 嘎"
        ],
        [
          "다 원점으로 돌아갈 거란||搭 Won 揪m 嗯 羅 豆 阿 嘎 苟 蘭",
          "너의 마지막 그 말을 기억해||諾 依 媽 機 媽 科 媽 嗯 gi 歐 嘿",
          "그래, 모든 건 평범해지네||科 咧, 莫 登 公 平 奔m 嘿 機 內",
          "쓰라리던 아픔조차||私 拉 里 東 阿 普m 揪 擦"
        ],
        [
          "이내 넌 희미해져||依 內 弄 ㄏㄧ 米 嘿 jyu",
          "(You) 시간의 너머로||(You) 西 甘 依 諾 莫 羅"
        ],
        [
          "I don't miss you 낡은 내 말버릇||I don't miss you nak 嗯 內 媽 波 魯",
          "한 줌의 기억은 다 어제가 됐거든||韓 揪m 依 gi 歐 嗯 搭 歐 je 嘎 dwaet 苟 登",
          "하루씩 널 지워내고 있어||哈 魯 ssik 諾 機 我 內 溝 依 歐",
          "차갑게 전부 식어버린 흔적||擦 嘎 ge 全 布 西 波 波 林 ㄏn 揪",
          "I don't miss you 텅 빈 혼잣말들||I don't miss you teong bin 魂 jat 媽 得"
        ],
        [
          "담담했던 결말 무미건조한 Goodbye||淡 淡 嘿 東 gyu 媽 木 米 公 揪 韓 Goodbye",
          "그 마지막 순간조차||科 媽 機 媽 蘇n 甘 揪 擦",
          "우린 다른 얘기를 했나 봐||屋 林 搭 倫 yae gi 類 嘿 哪 吧"
        ],
        [
          "아물지 못한 그날의 흉터||阿 木 機 莫 韓 科 哪 依 hyung 透",
          "아프기보단 거슬리던 것||阿 普 gi 波 單 苟 私 里 東 苟",
          "다 해어진 맘의 살갗 속||搭 嘿 歐 進 媽m 依 撒 gat 搜",
          "거기 여전히 넌||苟 gi yo 全 ㄏㄧ 弄"
        ],
        [
          "점차 넌 되살아나||揪m 擦 弄 dwe 撒 阿 哪",
          "(You) 다시 난 그때로||(You) 搭 西 難 科 te 羅"
        ],
        [
          "I don't miss you 낡은 내 말버릇||I don't miss you nak 嗯 內 媽 波 魯",
          "한 줌의 기억을 왜 잊지 못해 나는||韓 揪m 依 gi 歐 嗯 we it 機 莫 嘿 哪 嫩",
          "가고 싶은 내일 따윈 없어||嘎 溝 西 嗯 內 依 搭 win 歐 歐",
          "뜨겁게 다시 타오르는 열병||特 夠 ge 搭 西 他 歐 魯 嫩 yo 並",
          "I don't miss you 결국 거짓말들||I don't miss you gyu 咕 苟 機 媽 得"
        ],
        [
          "우린 너무 오래 밀린 숙제를 하듯이||屋 林 諾 木 歐 咧 米 林 蘇 je 類 哈 得 依",
          "안녕을 뱉었지 주저 없이||安 寧 嗯 baet eot 機 揪 揪 歐 依",
          "슬픈 약속 같은 짧았던 눈맞춤||私 peun 呀 搜 嘎 嗯 價 at 東 嫩 媽 秋m",
          "넌 뭘 말하고 싶었는지||弄 摸 媽 哈 溝 西 eot 嫩 機"
        ],
        [
          "I don't miss you 낡은 내 말버릇||I don't miss you nak 嗯 內 媽 波 魯",
          "한 줌의 기억은 다 어제가 됐거든, 워||韓 揪m 依 gi 歐 嗯 搭 歐 je 嘎 dwaet 苟 登, 我",
          "가고 싶은 내일 따윈 없어||嘎 溝 西 嗯 內 依 搭 win 歐 歐",
          "뜨겁게 다시 타오르는 열병||特 夠 ge 搭 西 他 歐 魯 嫩 yo 並",
          "I don't miss you 결국 거짓말들||I don't miss you gyu 咕 苟 機 媽 得"
        ],
        [
          "아직 할 말이 남은 것처럼||阿 機 哈 媽 依 男 嗯 苟 抽 羅m",
          "다시 오늘도||搭 西 波 嫩 豆"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "because-of-you-feat-of-aespa",
      "title": "Because Of You (Feat. 닝닝 of aespa)",
      "note": "1st Album < CALL BACK > 2024/11/04",
      "stanzas": [
        [
          "하나둘 시들어 말라버린||哈 哪 度 西 得 歐 媽 拉 波 林",
          "기억의 숲||gi 歐 依 sup",
          "낙엽이 된 추억들을 뒤로 해||哪 yo 依 dwen 秋 歐 得 嗯 dwi 羅 嘿",
          "그저 피고 지는 당연함을||科 揪 皮 溝 機 嫩 當 永 含 嗯",
          "기를 쓰고 외면하듯||gi 類 私 溝 we 棉 哈 得",
          "지친 듯해||機 親 得 嘿",
          "저 오래된 이별과 이별하는 게||揪 歐 咧 dwen 依 別 瓜 依 別 哈 嫩 ge",
          "그 언젠가부터 나를 휘청이게 해||科 歐n jen 嘎 布 透 哪 類 hwi 清 依 ge 嘿",
          "잊고 잊혀지는 시간 속의||it 溝 it hyeo 機 嫩 西 甘 搜 依",
          "모든 게 피곤해, yeah||莫 登 ge 皮 宮 嘿, yeah"
        ],
        [
          "더는 날 모르겠어||豆 嫩 哪 莫 魯 ge 歐",
          "아니란 걸 잘 알면서||阿 妮 蘭 勾 價 阿 棉 搜",
          "네 탓을 하고 싶어져||內 tat 嗯 哈 溝 西 波 jyu"
        ],
        [
          "All because of you, 식어버린 온기||All because of you, 西 波 波 林 歐n gi",
          "All because of you, 꺼져버린 불씨||All because of you, 科 jyu 波 林 布 西",
          "끝이 나버린 지금 우리 둘||克 依 哪 波 林 機 金 屋 里 度",
          "'Cause of you||'Cause of you",
          "All because of you, 요즘 너는 어때||All because of you, 約 滋m 諾 嫩 歐 te",
          "All because of you, 나는 그저 그래||All because of you, 哪 嫩 科 揪 科 咧",
          "날 되찾는 게 쉽지 않을 뿐||哪 dwe 擦 嫩 ge shwi 機 安 嗯 分",
          "'Cause of you||'Cause of you",
          "All because of you||All because of you"
        ],
        [
          "왜일까 우릴 등지고||we 依 嘎 屋 里 登 機 溝",
          "발을 떼기가 쉽지 않아||吧 嗯 te gi 嘎 shwi 機 安 阿",
          "너란 소나기도 이내 그치겠지만||諾 蘭 搜 哪 gi 豆 依 內 科 七 ge 機 曼",
          "그 전엔 항상||科 全 en 杭 商",
          "빠져드는 진흙이듯||吧 jyu 得 嫩 進 ㄏ 依 得"
        ],
        [
          "나도 날 모르겠어||哪 豆 哪 莫 魯 ge 歐",
          "안 된단 걸 잘 알면서||安 dwen 單 勾 價 阿 棉 搜",
          "네 목소릴 듣고 싶어||內 莫 搜 里 deut 溝 西 波",
          "구해 줘 날||咕 嘿 jwo 哪"
        ],
        [
          "All because of you, 식어버린 온기||All because of you, 西 波 波 林 歐n gi",
          "All because of you, 꺼져버린 불씨||All because of you, 科 jyu 波 林 布 西",
          "끝이 나버린 지금 우리 둘||克 依 哪 波 林 機 金 屋 里 度",
          "'Cause of you||'Cause of you",
          "All because of you, 요즘 너는 어때||All because of you, 約 滋m 諾 嫩 歐 te",
          "All because of you, 나는 그저 그래||All because of you, 哪 嫩 科 揪 科 咧",
          "날 되찾는 게 쉽지 않을 뿐||哪 dwe 擦 嫩 ge shwi 機 安 嗯 分",
          "'Cause of you||'Cause of you",
          "All because of you||All because of you"
        ],
        [
          "예정보다 조금 늦게||耶 中 波 搭 揪 金 嫩 ge",
          "널 앓고 있어||諾 阿 溝 依 歐",
          "끝이라고 믿었는데||克 依 拉 溝 米 eot 嫩 de",
          "Can't stop thinkin' 'bout you||Can't stop thinkin' 'bout you",
          "Can't stop thinkin' 'bout you||Can't stop thinkin' 'bout you"
        ],
        [
          "All because of you, 우린 너무 멀리||All because of you, 屋 林 諾 木 莫 里",
          "All because of you, 떠나온 것 같지 (All because of you, yeah)||All because of you, 豆 哪 歐n 苟 嘎 機 (All because of you, yeah)",
          "그려보곤 해 그때 우리를||科 柳 波 宮 嘿 科 te 屋 里 類",
          "'Cause of you ('Cause of you)||'Cause of you ('Cause of you)",
          "All because of you, 요즘 너는 어때||All because of you, 約 滋m 諾 嫩 歐 te",
          "All because of you, 나는 그저 그래||All because of you, 哪 嫩 科 揪 科 咧",
          "날 되찾는 게 쉽지 않을 뿐||哪 dwe 擦 嫩 ge shwi 機 安 嗯 分",
          "'Cause of you ('Cause of you, yeah, yeah, yеah)||'Cause of you ('Cause of you, yeah, yeah, yеah)",
          "All because of you||All because of you"
        ],
        [
          "조금 늦게||揪 金 嫩 ge",
          "널 앓고 있어||諾 阿 溝 依 歐",
          "끝이라고 믿었는데||克 依 拉 溝 米 eot 嫩 de",
          "Can't stop thinkin' 'bout you||Can't stop thinkin' 'bout you",
          "Can't stop thinkin' 'bout you||Can't stop thinkin' 'bout you",
          "조금 늦게||揪 金 嫩 ge",
          "널 앓고 있어||諾 阿 溝 依 歐",
          "끝이라고 믿었는데||克 依 拉 溝 米 eot 嫩 de",
          "Can't stop thinkin' 'bout you||Can't stop thinkin' 'bout you",
          "Can't stop thinkin' 'bout you||Can't stop thinkin' 'bout you"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "would-you-mind",
      "title": "Would You Mind",
      "note": "1st Album < CALL BACK > 2024/11/04",
      "stanzas": [
        [
          "Would you mind?||Would you mind?",
          "깊은 새벽에 전활 건다면||gi 嗯 se byu 欸 全 花 公 搭 棉",
          "Would you mind?||Would you mind?",
          "약속 없이 네 집 앞을 찾는다면||呀 搜 歐 依 內 機 阿 嗯 擦 嫩 搭 棉",
          "Would you mind?||Would you mind?",
          "말해 줄래 너의 기분||媽 嘿 揪 咧 諾 依 gi 分",
          "아니라고 한대도 지금||阿 妮 拉 溝 韓 de 豆 機 金",
          "네게 갈게 잠시 나와 줘||內 ge 嘎 ge 站 西 哪 哇 jwo"
        ],
        [
          "I have to start somewhere, somewhere (somewhere)||I have to start somewhere, somewhere (somewhere)",
          "괜찮아질 줄 알았는데 향수처럼 내 몸 안에 배어 있는||kwen chan 阿 機 揪 阿 at 嫩 de hyang 蘇 抽 羅m 內 莫m 安 欸 貝 歐 依 嫩",
          "널 깨끗하게 지워내긴 아마 무리인 듯해||諾 給 kkeut 哈 ge 機 我 內 gin 阿 媽 木 里 因 得 嘿"
        ],
        [
          "Would you mind? (Would you mind?)||Would you mind? (Would you mind?)",
          "이유 없이 널 보고 싶다면||依 yu 歐 依 諾 波 溝 西 搭 棉",
          "Would you mind? (Would you mind?)||Would you mind? (Would you mind?)",
          "습관처럼 널 사랑한다 말하면||私 關 抽 羅m 諾 撒 朗 韓 搭 媽 哈 棉",
          "Would you mind?||Would you mind?",
          "거짓말 따윈 안 할래||苟 機 媽 搭 win 安 哈 咧",
          "처음으로 돌아갈래||抽 嗯m 嗯 羅 豆 阿 嘎 咧",
          "Baby, tell me, do you mind?||Baby, tell me, do you mind?",
          "부담 따윈 no 주지 않지 just stay there||布 淡 搭 win no 揪 機 安 機 just stay there",
          "우릴 다시 정의하잔 얘긴 안 할게 ooh||屋 里 搭 西 中 依 哈 贊 yae gin 安 哈 ge ooh",
          "다만 멀지 않은 거리에서 I'm waiting||搭 曼 莫 機 安 嗯 苟 里 欸 搜 I'm waiting",
          "Tell me babe what to do||Tell me babe what to do"
        ],
        [
          "I have to start somewhere, somewhere (somewhere)||I have to start somewhere, somewhere (somewhere)",
          "턱까지 차 있는 말을 끝내||透 嘎 機 擦 依 嫩 媽 嗯 克 內",
          "다 참지 못한 채 뱉어 낼 땐||搭 參m 機 莫 韓 che baet 歐 內 ttaen",
          "어떤 의민지 알잖아 babe||歐 tteon 依 敏 機 阿 贊 阿 babe",
          "I'm not asking for a friend, oh||I'm not asking for a friend, oh"
        ],
        [
          "Would you mind? (Would you mind?)||Would you mind? (Would you mind?)",
          "이유 없이 널 보고 싶다면||依 yu 歐 依 諾 波 溝 西 搭 棉",
          "Would you mind? (Would you mind?)||Would you mind? (Would you mind?)",
          "습관처럼 널 사랑한다 말하면||私 關 抽 羅m 諾 撒 朗 韓 搭 媽 哈 棉",
          "Would you mind?||Would you mind?",
          "거짓말 따윈 안 할래||苟 機 媽 搭 win 安 哈 咧",
          "처음으로 돌아갈래||抽 嗯m 嗯 羅 豆 阿 嘎 咧",
          "Baby, tell me, do you mind?||Baby, tell me, do you mind?"
        ],
        [
          "Would you mind?||Would you mind?",
          "Would you mind?||Would you mind?",
          "더 늦어진다 해도 괜찮아||豆 嫩 歐 進 搭 嘿 豆 kwen chan 阿",
          "네 맘이 다시 날 찾아 주길 I'm waiting||內 媽m 依 搭 西 哪 擦 阿 揪 gi I'm waiting",
          "I'm waiting (oh)||I'm waiting (oh)"
        ],
        [
          "Would you mind? (Would you mind?)||Would you mind? (Would you mind?)",
          "밤을 핑계 삼아 고백하면||版m 嗯 ping gye 三m 阿 溝 貝 哈 棉",
          "Would you mind? (Would you mind?)||Would you mind? (Would you mind?)",
          "너를 여전히 사랑한다 말하면||諾 類 yo 全 ㄏㄧ 撒 朗 韓 搭 媽 哈 棉",
          "Would you mind?||Would you mind?",
          "맘을 숨기진 못해||媽m 嗯 蘇m gi 進 莫 嘿",
          "그래 다시 난 널 원해||科 咧 搭 西 難 諾 Won 嘿",
          "Baby, tell me, do you mind||Baby, tell me, do you mind"
        ]
      ],
      "type": "lyrics"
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
      "type": "lyrics",
      "stanzas": [
        [
          "Ooh 冷たい頬に 突然触れた君の両手に||Ooh 滋妹胎 hoho 妮 偷字怎 呼咧搭 ki 米 諾 料 te 妮",
          "My heartbeat ほどけていく||My heartbeat ho 豆 ke te 依哭",
          "少し無理をしてたみたいだ||斯扣西 木里 歐 西 te 搭 米胎 搭",
          "Yeah yeah||Yeah yeah"
        ],
        [
          "心を顰めて||科科羅 歐 ㄏㄧ 搜妹 te",
          "難しく考える||木字卡西哭 坎嘎欸魯",
          "必要なんてないよね||ㄏㄧ 字約 難 te 哪依 約 捏",
          "確かな温もり||他西卡哪 奴哭莫里",
          "全部集めて||怎部 阿字妹 te",
          "I'm feeling love||I'm feeling love"
        ],
        [
          "Let's get||Let's get",
          "sunkissed||sunkissed",
          "暖かいよねって||阿搭搭卡依 約 捏 te",
          "Like this||Like this",
          "零れた吐息が||科波咧搭 偷依 ki 嘎",
          "The moments||The moments",
          "僕らの日々 何より愛しい||波哭拉 諾 ㄏㄧ bi 那妮 約里 依偷西依"
        ],
        [
          "We get||We get",
          "sunkissed||sunkissed",
          "That sunkissed||That sunkissed",
          "Sunkissed||Sunkissed",
          "That sunkissed||That sunkissed",
          "Sunkissed||Sunkissed",
          "側にいれば必ず叶うよ||搜巴 妮 依咧巴 卡哪拉字 卡哪屋 約",
          "Let's get !||Let's get !"
        ],
        [
          "外なら寒いな 窓辺でCoffee を飲もう||搜偷 哪拉 撒木依 哪 媽豆 be de Coffee 歐 諾莫",
          "人生なら向かい風||金 se 依 哪拉 木卡依 卡 ze",
          "もっと寄り添い笑い合おう||莫偷 約里 搜依 瓦拉依 阿歐",
          "弱さじゃなくて 見つける Shining hope||約瓦撒 價 哪哭 te 米字 ke 魯 Shining hope",
          "愛は気が付くほどそこにある||阿依 瓦 ki 嘎 字哭 ho 豆 搜科 妮 阿魯"
        ],
        [
          "出逢えた時から||de 阿欸搭 偷 ki 卡拉",
          "優しさの予感と||呀撒西撒 諾 約坎 偷",
          "気持ちが止まらない||ki 莫奇 嘎 偷媽拉 哪依",
          "眩しい木漏れ日 捕まえさせて||媽部西依 科莫咧 bi 字卡媽欸 撒 se te",
          "I'm feeling love||I'm feeling love"
        ],
        [
          "Let's get||Let's get",
          "sunkissed||sunkissed",
          "暖かいよねって||阿搭搭卡依 約 捏 te",
          "Like this||Like this",
          "溢れた言葉が||阿呼咧搭 科偷巴 嘎",
          "The moments||The moments",
          "この世界と胸を震わせる||科諾 se 卡依 偷 木捏 歐 呼魯瓦 se 魯"
        ],
        [
          "We get||We get",
          "sunkissed||sunkissed",
          "That sunkissed||That sunkissed",
          "Sunkissed||Sunkissed",
          "That sunkissed||That sunkissed",
          "Sunkissed||Sunkissed",
          "二人の瞬間どうか永遠に||呼他里 諾 瞬坎 豆卡 欸依恩 妮",
          "Let's get !||Let's get !",
          "太陽のように尽きることのない||胎約 諾 約 妮 字 ki 魯 科偷 諾 哪依",
          "煌めく温もり||ki 拉妹哭 奴哭莫里",
          "Sunkissed, know you like that||Sunkissed, know you like that",
          "Sunkissed, know you like that||Sunkissed, know you like that",
          "Sunkissed, know you like that||Sunkissed, know you like that",
          "Let's get||Let's get",
          "sunkissed||sunkissed",
          "暖かいよねって||阿搭搭卡依 約 捏 te",
          "Like this||Like this",
          "零れた吐息が||科波咧搭 偷依 ki 嘎",
          "The moments||The moments",
          "僕らの日々 何より愛しい||波哭拉 諾 ㄏㄧ bi 那妮 約里 依偷西依",
          "We get||We get"
        ],
        [
          "Let's get||Let's get",
          "sunkissed||sunkissed",
          "暖かいよねって||阿搭搭卡依 約 捏 te",
          "Like this||Like this",
          "零れた吐息が||科波咧搭 偷依 ki 嘎",
          "The moments||The moments",
          "僕らの日々 何より愛しい||波哭拉 諾 ㄏㄧ bi 那妮 約里 依偷西依",
          "We get||We get",
          "sunkissed||sunkissed",
          "That sunkissed||That sunkissed",
          "Sunkissed||Sunkissed",
          "That sunkissed||That sunkissed",
          "Sunkissed||Sunkissed",
          "側にいれば必ず叶うよ||搜巴 妮 依咧巴 卡哪拉字 卡哪屋 約",
          "Let's get !||Let's get !"
        ]
      ]
    },
    {
      "id": "sunkissed-kr-ver",
      "title": "Sunkissed (KR Ver.)",
      "note": "JP Digital Single < Sunkissed > 2026/02/25",
      "type": "lyrics",
      "stanzas": [
        [
          "Ooh 차가운 볼에 갑자기 닿은 네 양손에||Ooh 擦嘎屋 波咧 卡價 gi 搭嗯 內 羊搜內",
          "My heartbeat 내 마음은 녹아내려가||My heartbeat 內 媽m嗯 諾嘎內溜嘎",
          "약간 무리를 했던 것 같아||壓甘 木里 類 嘿東 苟 嘎他",
          "Yeah yeah||Yeah yeah"
        ],
        [
          "복잡하게 찌푸린 마음으로 깊게 생각할||波價趴 ge 機普林 媽m嗯歐羅 gi ge sen 嘎卡",
          "분명한 온기||不明含 歐 gi",
          "모두 모아서||莫度 莫阿搜"
        ],
        [
          "Let's get sunkissed||Let's get sunkissed",
          "따뜻하네 라며||搭度他內 拉謬",
          "Like this||Like this",
          "새어나온 숨결이||se 歐哪歐 蘇 gyu 李",
          "The moments||The moments",
          "우리들의 나날 무엇보다 사랑스러워||屋里得雷 哪哪 木歐波搭 撒朗私羅我",
          "That sunkissed||That sunkissed",
          "sunkissed||sunkissed",
          "That sunkissed||That sunkissed",
          "sunkissed||sunkissed",
          "곁에 있다면 반드시 이루어질 거야||gyu te 依搭棉 辦度西 依魯我基 苟呀"
        ],
        [
          "밖이라면 춥지 창가에서 커피를 마시자||八 gi 拉棉 丘機 倉嘎欸搜 科皮 類 媽西價",
          "인생이라면 마주하는 바람||因 sen 依拉棉 媽揪哈嫩 吧朗",
          "더 꼭 붙어서 함께 웃자||豆 勾 不透搜 含 ge 屋價",
          "연약함이 아니라 찾아내는 희망의 빛||永呀卡米 阿妮拉 擦價內嫩 ㄏㄧ 忙依 bi",
          "사랑은 눈치챌 만큼 가까이에 있어||撒朗嗯 嫩七 che 曼哭m 嘎嘎依欸 依搜"
        ],
        [
          "만난 순간부터||曼難 蘇干不透",
          "다정함의 예감과||搭中哈米 耶甘瓜",
          "마음이 멈추지 않아||媽m依 蒙丘機 阿哪",
          "눈부신 잎새빛 잡게 해줘||嫩部西 依 se bi 價 ge 嘿揪"
        ],
        [
          "Let's get sunkissed||Let's get sunkissed",
          "따뜻하네 라며||搭度他內 拉謬",
          "Like this||Like this",
          "새어나온 말이||se 歐哪歐 媽里",
          "The moments||The moments",
          "이 세상과 가슴을 떨리게 해||依 se 商瓜 嘎私嗯 豆里 ge 嘿",
          "That sunkissed||That sunkissed",
          "sunkissed||sunkissed",
          "That sunkissed||That sunkissed",
          "sunkissed||sunkissed"
        ],
        [
          "두 사람의 순간 부디 영원히||度 撒拉米 蘇干 不低 永窩妮",
          "태양처럼 끝없을||te 羊抽朗 克歐絲",
          "반짝이는 따스함||辦價 gi 嫩 搭私含",
          "Sunkissed, know you like that||Sunkissed, know you like that"
        ],
        [
          "Let's get!||Let's get!",
          "따뜻하네 라며||搭度他內 拉謬",
          "Like this||Like this",
          "새어나온 숨결이||se 歐哪歐 蘇 gyu 李",
          "우리들의 나날 무엇보다 사랑스러워||屋里得雷 哪哪 木歐波搭 撒朗私羅我",
          "We get||We get",
          "That sunkissed||That sunkissed",
          "sunkissed||sunkissed",
          "That sunkissed||That sunkissed",
          "곁에 있다면 반드시 이루어질 거야||gyu te 依搭棉 辦度西 依魯我基 苟呀"
        ]
      ]
    },
    {
      "id": "flawless",
      "title": "Flawless",
      "note": "JP Digital Single < Flawless > 2026/02/25",
      "stanzas": [
        [
          "飾らないで||卡扎拉 哪依 de",
          "Flawless Flawless, Huh||Flawless Flawless, Huh",
          "Tululu...||Tululu...",
          "Oh||Oh"
        ],
        [
          "止めどなく溢れた 涙はどんな色||偷妹 豆 哪哭 阿呼咧搭 哪米搭 瓦 東哪 依羅",
          "君にしか出せない色 Rainbow||ki 米 妮 西卡 搭 se 哪依 依羅 Rainbow",
          "もう忘れ去っていた笑顔は どんな顔||莫 瓦私咧 撒 te 依搭 欸嘎歐 瓦 東哪 卡歐",
          "さあ 見せてよ Let me know||撒 米 se te 約 Let me know"
        ],
        [
          "困った顔ばっかりして||科媽他 卡歐 巴卡里 西 te",
          "俯いてる君さえ||屋字木依 te 魯 ki 米 撒欸",
          "愛しくて||依偷西哭 te"
        ],
        [
          "飾らないで そのままで||卡扎拉 哪依 de 搜諾 媽媽 de",
          "美しい 君はただ Flawless||屋字哭西依 ki 米 瓦 他搭 Flawless",
          "胸を張って 前を見て||木捏 歐 哈 te 媽欸 歐 米 te",
          "笑っていれば 輝けるから||瓦拉 te 依咧巴 卡嘎耶 ke 魯 卡拉",
          "You know, you're just Flawless||You know, you're just Flawless"
        ],
        [
          "いつかの Blue 歪んで Violet 後悔も||依字卡 諾 Blue yu 甘 de Violet 科歐卡依 莫",
          "今はただ 君を彩る Afterglow||依媽 瓦 他搭 ki 米 歐 依羅豆魯 Afterglow",
          "怒った Red 優しい Green 楽しそうな時の Yellow||歐科他 Red 呀撒西依 Green 他諾西搜 哪 偷 ki 諾 Yellow",
          "煌めいては Reflection||ki 拉妹依 te 瓦 Reflection"
        ],
        [
          "嫌いになった自分さえ||ki 拉依 妮 哪他 機奔 撒欸",
          "君だけの宝物||ki 米 搭 ke 諾 他卡拉莫諾",
          "抱きしめて||搭 ki 西妹 te"
        ],
        [
          "飾らないで そのままで||卡扎拉 哪依 de 搜諾 媽媽 de",
          "美しい 君はただ Flawless||屋字哭西依 ki 米 瓦 他搭 Flawless",
          "胸を張って 前を見て||木捏 歐 哈 te 媽欸 歐 米 te",
          "笑っていれば 輝けるから||瓦拉 te 依咧巴 卡嘎耶 ke 魯 卡拉",
          "You know, you're just Flawless||You know, you're just Flawless",
          "You know, you're just Flawless||You know, you're just Flawless"
        ],
        [
          "疼いてる闇 抱えるより||屋字依 te 魯 呀米 卡卡欸魯 約里",
          "叶える想い 簡単じゃない||卡哪欸魯 歐莫依 坎坦 價 哪依",
          "誰かのために祈れるように||搭咧卡 諾 他妹 妮 依諾咧魯 約 妮"
        ],
        [
          "飾らないで そのままで||卡扎拉 哪依 de 搜諾 媽媽 de",
          "美しい 君はただ Flawless||屋字哭西依 ki 米 瓦 他搭 Flawless",
          "胸を張って 前を見て||木捏 歐 哈 te 媽欸 歐 米 te",
          "笑っていれば 輝けるから||瓦拉 te 依咧巴 卡嘎耶 ke 魯 卡拉"
        ],
        [
          "飾らないで そのままで||卡扎拉 哪依 de 搜諾 媽媽 de",
          "美しい 君はただ Flawless||屋字哭西依 ki 米 瓦 他搭 Flawless",
          "胸を張って 前を見て||木捏 歐 哈 te 媽欸 歐 米 te",
          "笑っていれば 輝けるから||瓦拉 te 依咧巴 卡嘎耶 ke 魯 卡拉",
          "You know, you're just Flawless||You know, you're just Flawless"
        ],
        [
          "You know, you're just Flawless||You know, you're just Flawless"
        ]
      ],
      "type": "lyrics"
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
          "시선이 날 스쳐갈 때마다 {스쳐갈 때마다}||西搜尼 哪 私chyo嘎 ㄉㄟ馬搭 {私chyo嘎 ㄉㄟ馬搭}",
          "흐르던 시간이 느려져 가 {전부 느려져 가}||ㄏ魯兜 西乾依 嫩ryojyo 嘎 {堅不 嫩ryojyo 嘎}",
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
          "하얗게 타오른 vibe||哈 yat ge 他 歐 倫 vibe",
          "갈증이 나게 만들어, 홀린 듯 이끌려||嘎 增 依 哪 ge 曼 得 歐, 吼 林 得 依 科 柳",
          "너와 난 서로에게 dive||諾 哇 難 搜 羅 欸 ge dive",
          "Oh, 투명한 유리잔 속 mix it all||Oh, 突 明 韓 yu 里 贊 搜 mix it all"
        ],
        [
          "뜨겁고 독한 (ah-yeah, ah-yeah, ah-yeah)||特 夠 溝 豆 韓 (ah-yeah, ah-yeah, ah-yeah)",
          "짙고 아득한 (ah-yeah, ah-yeah)||機 溝 阿 得 韓 (ah-yeah, ah-yeah)",
          "너를 들이부어 (you) 가득 마셔 (you)||諾 類 得 依 布 歐 (you) 嘎 得 媽 shu (you)",
          "흘러드는 낯선 mood||ㄏ 羅 得 嫩 哪 森 mood"
        ],
        [
          "Wanna keep it liquid, liquid, ah||Wanna keep it liquid, liquid, ah",
          "수면 아래 깊이깊이, ah||蘇 棉 阿 咧 gi 依 gi 依, ah",
          "선명히 녹아들어 가 뒤섞어 놔||森 明 ㄏㄧ 諾 阿 得 歐 嘎 dwi seok 歐 nwa",
          "Now liquid, liquid, ah||Now liquid, liquid, ah"
        ],
        [
          "Wow||Wow",
          "오르내린 파동 끝에 wild (yeah)||歐 魯 內 林 趴 東 克 欸 wild (yeah)",
          "한 방울까지 음미해 봐||韓 幫 屋 嘎 機 嗯m 米 嘿 吧",
          "예측할 수 없어 널 더 삼켜, 날 전부 맡겨||耶 策 哈 蘇 歐 歐 諾 豆 三m kyu, 哪 全 布 媽 gyu",
          "Wait, wait||Wait, wait",
          "Make it blend, 더 거칠게 ta-ta||Make it blend, 豆 苟 七 ge ta-ta",
          "너와 난 헤엄칠수록 knockout||諾 哇 難 嘿 歐m 七 蘇 羅 knockout"
        ],
        [
          "쓰고 달콤한 (your mind) (ah-yeah, ah-yeah, ah-yeah)||私 溝 搭 kom 韓 (your mind) (ah-yeah, ah-yeah, ah-yeah)",
          "온통 강렬한 (your eyes) (ah-yeah, ah-yeah)||歐n 通 剛 連 韓 (your eyes) (ah-yeah, ah-yeah)",
          "너를 들이마셔 (you) 흠뻑 적셔 (you)||諾 類 得 依 媽 shu (you) ㄏm ppeok 揪 shu (you)",
          "일렁인 감정, it's true||依 reong 因 甘 中, it's true"
        ],
        [
          "Wanna keep it liquid, liquid, ah (liquid, liquid, liquid)||Wanna keep it liquid, liquid, ah (liquid, liquid, liquid)",
          "수면 아래 깊이깊이, ah (깊이깊이, 깊이)||蘇 棉 阿 咧 gi 依 gi 依, ah (gi 依 gi 依, gi 依)",
          "선명히 녹아들어 가 뒤섞어 놔||森 明 ㄏㄧ 諾 阿 得 歐 嘎 dwi seok 歐 nwa",
          "Now liquid, liquid, ah||Now liquid, liquid, ah",
          "La, la-la-la, la, la-la-la||La, la-la-la, la, la-la-la",
          "La, la-la-la, la-la||La, la-la-la, la-la",
          "Liquid, liquid||Liquid, liquid",
          "La, la-la-la, la, la-la-la||La, la-la-la, la, la-la-la",
          "Liquid, liquid, ah||Liquid, liquid, ah"
        ],
        [
          "스며들어 와 (magical)||私 myeo 得 歐 哇 (magical)",
          "엉켜버린 향 (can't get enough)||歐ng kyu 波 林 hyang (can't get enough)",
          "틈이 없는 사이 (more)||特m 依 歐 嫩 撒 依 (more)",
          "흘러 섞인 이대로||ㄏ 羅 seok 因 依 de 羅"
        ],
        [
          "넘쳐나도록||農 chyeo 哪 豆 羅",
          "황홀하게 물든 chemistry||黃 吼 哈 ge 木 登 chemistry",
          "Take it slow||Take it slow",
          "Keep it, keep it, keep||Keep it, keep it, keep",
          "Wanna keep it liquid, liquid, ah (liquid, liquid, liquid)||Wanna keep it liquid, liquid, ah (liquid, liquid, liquid)",
          "서로에게 깊이깊이, ah (깊이깊이, 깊이)||搜 羅 欸 ge gi 依 gi 依, ah (gi 依 gi 依, gi 依)",
          "완벽히 섞인 이 순간, 새로워 다||萬 byu ㄏㄧ seok 因 依 蘇n 甘, se 羅 我 搭",
          "Now liquid, liquid (ah)||Now liquid, liquid (ah)"
        ],
        [
          "La, la-la-la (liquid), la, la-la-la (li-liquid)||La, la-la-la (liquid), la, la-la-la (li-liquid)",
          "La, la-la-la, la-la (깊이깊이, 깊이)||La, la-la-la, la-la (gi 依 gi 依, gi 依)",
          "La, la-la-la (liquid), la, la-la-la (liquid)||La, la-la-la (liquid), la, la-la-la (liquid)",
          "Liquid, liquid, ah||Liquid, liquid, ah"
        ],
        [
          "Liquid, liquid||Liquid, liquid"
        ]
      ],
      "type": "lyrics"
    },
    {
      "id": "love-me-now",
      "title": "Love Me Now",
      "note": "2nd Mini Album < Make it hot > 2026/09/07",
      "stanzas": [
        [
          "I wonder if you'll love me||I wonder if you'll love me",
          "{now, now, now, now}||{now, now, now, now}",
          "I wonder if you'll love me||I wonder if you'll love me",
          "{now, now, now, now}||{now, now, now, now}",
          "네가 없는 텅 빈 밤이||內嘎 歐嫩 通 比 吧米",
          "{Round, round and round}||{Round, round and round}",
          "I wonder if you'll love me||I wonder if you'll love me",
          "I wonder if you'll love me [최민호]||I wonder if you'll love me [崔珉豪]"
        ],
        [
          "긴 태양도 떠난 도시 속에 [L]||金 ㄉㄟ洋豆 豆那 豆西 搜ge [L]",
          "우두커니 홀로 서 있곤 해 [O]||屋都口尼 吼囉 搜 依苟 嘿 [O]",
          "길 없이 흐르듯 헤매다||起 歐西 ㄏ魯都 嘿梅搭",
          "문득 맴돌아 [V]||悶都 梅m豆拉 [V]",
          "짙어진 이 밤 [E] 사이||機豆真 依 吧m [E] 撒依"
        ],
        [
          "왠지 네가 떠올라||wen機 內嘎 豆歐拉",
          "뜨거워진 한숨까지||都溝wo真 韓私m嘎機",
          "달려가 달려가 {멀리}||搭ryo嘎 搭ryo嘎 {mo李}",
          "그대로 그대로 {멀리}||科ㄉㄟ囉 科ㄉㄟ囉 {mo李}"
        ],
        [
          "I wonder if you'll love me||I wonder if you'll love me",
          "{now, now, now, now}||{now, now, now, now}",
          "I wonder if you'll love me||I wonder if you'll love me",
          "{now, now, now, now}||{now, now, now, now}",
          "네가 없는 텅 빈 밤이||內嘎 歐嫩 通 比 吧米",
          "{Round, round and round}||{Round, round and round}",
          "I wonder if you'll love me||I wonder if you'll love me",
          "I wonder if you'll love me||I wonder if you'll love me"
        ],
        [
          "I wonder if you'll||I wonder if you'll",
          "Lo-Love me now [Love]||Lo-Love me now [Love]",
          "Lo-Love me now [Love]||Lo-Love me now [Love]",
          "Lo-Love me now [Love me now]||Lo-Love me now [Love me now]"
        ],
        [
          "I wonder if you'll||I wonder if you'll",
          "Lo-Love me now [Love me now]||Lo-Love me now [Love me now]",
          "Lo-Love me now [Love]||Lo-Love me now [Love]",
          "Lo-Love me now [최민호]||Lo-Love me now [崔珉豪]"
        ],
        [
          "I wonder if you'll||I wonder if you'll"
        ],
        [
          "우연히 떠오른 장면들 속 [L]||屋yon希 豆歐魯 獎myon都 搜 [L]",
          "네 기억들이 날 스칠수록 [O]||內 起歐都李 那 私七私囉 [O]",
          "한 번쯤 미소를 띄우다||韓 崩m 米搜魯 豆屋搭",
          "다시 달려 난 [V]||搭西 搭ryo 難 [V]",
          "밀려온 바람 [E] 사이||米ryo歐 吧拉m [E] 撒依"
        ],
        [
          "괜히 네가 차올라||gwen希 內嘎 洽歐拉",
          "헝클어진 추억까지||吼科囉真 秋歐嘎機",
          "달려가 달려가 {멀리}||搭ryo嘎 搭ryo嘎 {mo李}",
          "그대로 그대로 {멀리}||科ㄉㄟ囉 科ㄉㄟ囉 {mo李}"
        ],
        [
          "I wonder if you'll love me||I wonder if you'll love me",
          "{now, now, now, now}||{now, now, now, now}",
          "I wonder if you'll love me||I wonder if you'll love me",
          "{now, now, now, now}||{now, now, now, now}",
          "네가 없는 텅 빈 밤이||內嘎 歐嫩 通 比 吧米",
          "{Round, round and round}||{Round, round and round}",
          "I wonder if you'll love me||I wonder if you'll love me",
          "I wonder if you'll love me [최민호]||I wonder if you'll love me [崔珉豪]"
        ],
        [
          "I wonder if you'll||I wonder if you'll",
          "Lo-Love me now [Love]||Lo-Love me now [Love]",
          "Lo-Love me now [Love]||Lo-Love me now [Love]",
          "Lo-Love me now [Love me now]||Lo-Love me now [Love me now]"
        ],
        [
          "I wonder if you'll||I wonder if you'll",
          "Lo-Love me now [Love]||Lo-Love me now [Love]",
          "Lo-Love me now [Love]||Lo-Love me now [Love]",
          "Lo-Love me now [Love me now]||Lo-Love me now [Love me now]"
        ],
        [
          "I wonder if you'll love me||I wonder if you'll love me",
          "{now, now, now, now}||{now, now, now, now}",
          "I wonder if you'll love me||I wonder if you'll love me",
          "{now, now, now, now}||{now, now, now, now}",
          "네가 없는 텅 빈 밤이||內嘎 歐嫩 通 比 吧米",
          "{Round, round and round}||{Round, round and round}",
          "I wonder if you'll love me||I wonder if you'll love me",
          "I wonder if you'll love me [최민호]||I wonder if you'll love me [崔珉豪]"
        ],
        [
          "I wonder if you'll||I wonder if you'll",
          "Lo-Love me now [Love]||Lo-Love me now [Love]",
          "Lo-Love me now [Love]||Lo-Love me now [Love]",
          "Lo-Love me now [Love me now]||Lo-Love me now [Love me now]"
        ],
        [
          "I wonder if you'll||I wonder if you'll",
          "Lo-Love me now [Love]||Lo-Love me now [Love]",
          "Lo-Love me now [Love]||Lo-Love me now [Love]",
          "Lo-Love me now [최민호]||Lo-Love me now [崔珉豪]"
        ],
        [
          "I wonder if you'll love me||I wonder if you'll love me",
          "[사/랑/할/게/최/민/호]||[撒/拉/哈/ge/崔/珉/豪]"
        ],
        [
          "I wonder if you'll love me||I wonder if you'll love me",
          "[럽/미/나/우/최/민/호]||[Love/me/now/崔/珉/豪]"
        ],
        [
          "I wonder if you'll love me||I wonder if you'll love me"
        ]
      ],
      "type": "fanchant"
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
          "버릇처럼 되풀이한 장면||波 魯 抽 羅m dwe 普 依 韓 將 棉",
          "밑바닥 없이 말라버린 감정||mit 吧 搭 歐 依 媽 拉 波 林 甘 中",
          "메마른 인사말 메아리 너머||妹 媽 倫 因 撒 媽 妹 阿 里 諾 莫",
          "네 표정을 읽고 있어||內 pyo 中 嗯 依 溝 依 歐"
        ],
        [
          "끝을 에둘러 말할 때||克 嗯 欸 度 羅 媽 哈 te",
          "이미 해석은 불필요해||依 米 嘿 搜 嗯 布 皮 約 嘿",
          "지겨울 만큼 서로 알기에||機 gyu 屋 曼 科m 搜 羅 阿 gi 欸",
          "우린 진심을 직역해||屋 林 進 心 嗯 機 yo 嘿"
        ],
        [
          "막다른 새벽||媽 搭 倫 se byu",
          "충분히 길었어||充 分 ㄏㄧ gi eot 歐",
          "난 이쯤에서||難 依 jjeum 欸 搜",
          "우리를 잃고 싶어||屋 里 類 依 溝 西 波"
        ],
        [
          "마지막 ending scene||媽 機 媽 ending scene",
          "굳이 긴말 없이||gut 依 gin 媽 歐 依",
          "이별을 말할게||依 別 嗯 媽 哈 ge",
          "Baby, just say you will||Baby, just say you will",
          "Baby, just say you will (yeah)||Baby, just say you will (yeah)"
        ],
        [
          "꿈에서 깨듯이||空 欸 搜 給 得 依",
          "놓아줘, 하나씩||諾 阿 jwo, 哈 哪 ssik",
          "이별을 말할게||依 別 嗯 媽 哈 ge",
          "Baby, just say you will||Baby, just say you will",
          "Baby, just say||Baby, just say",
          "(Won't you say it to me)||(Won't you say it to me)"
        ],
        [
          "짧은 망설임||價 嗯 忙 搜 依m",
          "끝끝내 목에 걸린||克 克 內 莫 欸 勾 林",
          "말을 뱉어내, 거침없이||媽 嗯 baet 歐 內, 苟 七m 歐 依",
          "오래 미뤄뒀어||歐 咧 米 rwo dwot 歐"
        ],
        [
          "여기저기 쌓여간 먼지||yo gi 揪 gi ssat yo 甘 蒙 機",
          "어느새 빛바랜 promise||歐 嫩 se bi 吧 ren promise",
          "영원은 아마도 거짓||永 Won 嗯 阿 媽 豆 苟 機",
          "이쯤 해둬, 그래, 여기까지||依 jjeum 嘿 dwo, 科 咧, yo gi 嘎 機"
        ],
        [
          "적당한 최선||揪 當 韓 崔 森",
          "우린 이미 했어||屋 林 依 米 嘿 歐",
          "이제야 난 널||依 je 呀 難 諾",
          "포기하고 있어||波 gi 哈 溝 依 歐"
        ],
        [
          "마지막 ending scene||媽 機 媽 ending scene",
          "굳이 긴말 없이||gut 依 gin 媽 歐 依",
          "이별을 말할게||依 別 嗯 媽 哈 ge",
          "Baby, just say you will||Baby, just say you will",
          "Baby, just say you will (yeah)||Baby, just say you will (yeah)"
        ],
        [
          "꿈에서 깨듯이||空 欸 搜 給 得 依",
          "놓아줘, 하나씩||諾 阿 jwo, 哈 哪 ssik",
          "이별을 말할게||依 別 嗯 媽 哈 ge",
          "Baby, just say you will||Baby, just say you will",
          "Baby, just say(Won't you say it to me)||Baby, just say(Won't you say it to me)"
        ],
        [
          "시간 따위 힘이 없지||西 甘 搭 wi ㄏㄧm 依 歐 機",
          "추억들마저도 딱히||秋 歐 得 媽 揪 豆 搭 ㄏㄧ",
          "정해진 그 대답을 해주길||中 嘿 進 科 de 搭 嗯 嘿 揪 gi",
          "끝은 내가 낼 테니||克 嗯 內 嘎 內 te 妮"
        ],
        [
          "마지막 ending scene||媽 機 媽 ending scene",
          "굳이 긴말 없이||gut 依 gin 媽 歐 依",
          "이별을 말할게||依 別 嗯 媽 哈 ge",
          "Baby, just say you will||Baby, just say you will",
          "Baby, just say you will (yeah)||Baby, just say you will (yeah)"
        ],
        [
          "우리란 말 대신||屋 里 蘭 媽 de 新",
          "너만의 너이길||諾 曼 依 諾 依 gi",
          "그러길 바랄게||科 羅 gi 吧 拉 ge",
          "Baby, just say you will||Baby, just say you will",
          "Baby, just say(Won't you say it to me)||Baby, just say(Won't you say it to me)"
        ]
      ],
      "type": "lyrics"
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
          if (!map.has(info.key)) {
            map.set(info.key, { key: info.key, type: info.type, name: info.name, album: info.label, date: info.date, dateKey: parseDateKey(info.date), songs: [] });
          }
          map.get(info.key).songs.push(s);
        });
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
