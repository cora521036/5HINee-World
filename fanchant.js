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
        shinee: [
          {
            id: 'replay',
            title: 'Replay (누난 너무 예뻐)',
            note: '1st Mini Album < Replay > 2008/05/25',
            stanzas: [
              ['[샤이니 (SHINee) × 15]'],
              [
                '누난 너무 예뻐서',
                '남자들이 가만 안 둬',
                '흔들리는 그녀의 맘 사실 알고 있어',
                '그녀에게 사랑은 한순간의 느낌일 뿐',
                '뭐라 해도 나에겐 삶의 [everything]'
              ],
              [
                '아마 그녀는 어린 내가 부담스러운가봐',
                '날 바라보는 눈빛이 말해주잖아',
                'and I think I\'m gonna hate it girl',
                '끝이 다가 오는 걸',
                '가슴이 말해준다 누가 뭐래도'
              ],
              [
                '누난 너무 [예뻐]',
                '(그 그녀를 보는 나는)',
                '[미쳐]',
                '(하 하지만 이젠 지쳐)',
                '[Replay Replay Replay]',
                '추억이 내 맘을 [할퀴어]',
                '(아 아파서 이젠 맘을)',
                '[고쳐]',
                '(다 다가올 이별에 난)',
                '[Replay Replay Replay]'
              ],
              [
                '누난 나의 [M.V.P.]',
                '부러움에 뿌듯했지',
                '늘 시선집중',
                '그녀와 함께 있는 난 So cool',
                '제발 이 손을 놓지 말자 던 나의 다짐은',
                '어느 순간부터 거짓인걸 알아'
              ],
              [
                '아마 그녀는 착한 내가 별 재미없었나 봐',
                '날 대하는 몸짓이 말하고 있잖아',
                'and I think I\'m gonna hate it girl',
                '끝이 다가 오는 걸',
                '가슴이 소리친다 이별 앞에서'
              ],
              [
                '누난 너무 [예뻐]',
                '(그 그녀를 보는 나는)',
                '[미쳐]',
                '(하 하지만 이젠 지쳐)',
                '[Make up Shake up Break up]',
                '추억이 내 맘을 [할퀴어]',
                '(아 아파서 이젠 맘을)',
                '[고쳐]',
                '(다 다가올 이별에 난)',
                '[Make up Shake up Break up]'
              ],
              [
                '[아 아 아름다운 그녀는 아 아 아직까지 누구와]',
                '진실 된 사랑의 맛을',
                '본적이 없는 게 분명해',
                '[아 아 아쉽게도 그녀는 아 아 아직 어린 나에겐]',
                '진실 된 사랑의 마음을 받을 수 없는지'
              ],
              [
                '누난 너무 [예뻐]',
                '(그 그녀를 보는 나는)',
                '[미쳐]',
                '(하 하지만 이젠 지쳐)',
                '[Replay Replay Replay]',
                '추억이 내 맘을 [할퀴어]',
                '(아 아파서 이젠 맘을)',
                '[고쳐]',
                '(다 다가올 이별에 난)',
                '[Replay Replay Replay]'
              ],
              [
                '누난 너무 예뻐',
                '(그 그녀를 보는 나는)',
                '미쳐',
                '(하 하지만 이젠 지쳐)',
                'Replay Replay Replay',
                '추억이 내 맘을 할퀴어',
                '(아 아파서 이젠 맘을)',
                '고쳐',
                '(다 다가올 이별에 난)',
                'Replay Replay Replay'
              ],
              [
                '누난 너무 예뻐 (I keep thinking about you)',
                '누난 예뻐 (I keep dreaming about you)',
                '진실된 사랑의 맛을 본 적이',
                '누난 너무 예뻐 (I keep thinking about you)',
                '누난 예뻐 (I keep dreaming about you)',
                '진실된 사랑의 마음을'
              ]
            ]
          },
          { id: 'love-like-oxygen', title: 'Love Like Oxygen', note: '1st Album < SHINee WORLD > 2008/08/28', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'amigo', title: 'AMIGO', note: '1st Repackage Album < AMIGO > 2008/10/29', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'juliette', title: 'Juliette', note: '2nd MINI Album < Romeo > 2009/05/25', stanzas: [["Yeah~ Song For My Juliette"], ["쏟아 질듯 한 달빛 역시 어두워", "터질 듯 타는 횃불 너도 마찬가지", "그녀에게 빛이 나는 법을 배워야 해", "그녈 보면 눈이 멀어버릴 꺼야"], ["제발 {기회를 줘요} 날 보는 눈 마치 널 {안고 싶어서}", "안달 난 내게 장난치는 여우 같아"], ["{Juliette} (Ho~!) 영혼을 바칠께요", "{Juliette} (Ho~!) 제발 날 받아 줘요", "{Juliette} (Ho~!) 달콤히 좀 더 달콤하게", "속삭여 나의 세레나데"], ["달콤한 중독 활.활.불타오르는 유혹", "Lip, 쓴 독이라도 I'm {Romeo} 그댈 지키는 기사도", "유리병에 갇힌 사랑은 빨간 신호"], ["그댄 이미 온 세상의 중심 나만의 초점", "하루 종일 장난치듯 날 밀고 당기고 무너져도", "또 내 온몸을 감싼 그대 향기를 좇아", "멈출 수 없으니 내 심장, 숨결도 모두 다 가져요"], ["제발 {맘을 열어요} 날 대하는 몸짓 또 {스쳐 지나도}", "떨리는 가슴 금방이라도 터지겠어"], ["{Juliette} (Ho~!) 영혼을 바칠께요", "{Juliette} (Ho~!) 제발 날 받아 줘요", "{Juliette} (Ho~!) 달콤히 좀 더 달콤하게", "속삭여 나의 세레나데"], ["아무 말도 안 해도 이미 모두 알고 있는 걸", "그대 두 눈이 간절히 나를 원한다 했잖아", "이젠 벗어날 수 없어 널 쫓는 습관조차", "참을 수 없는 중독처럼 퍼진 걸", "Yeah Baby, Juliette~!"], ["{Juliette} (Ho~!) 영혼을 바칠께요", "{Juliette} (Ho~!) 제발 날 받아 줘요", "{Juliette} (Ho~!) 달콤히 좀 더 달콤하게", "속삭여 나의 세레나데"], ["{Juliette} (Ho~!) 영혼을 바칠께요", "{Juliette} (Ho~!) 제발 날 받아 줘요", "{Juliette} (Ho~!) 달콤히 좀 더 달콤하게", "속삭여 나의 세레나데"], ["(내 사랑의 정열의 태양 오직 그대만 그대만", "다시 태어나도 한 사람 내 맘은 찬란하게 빛나", "내맘은 찬란하게 빛나 내 맘은 찬란하게 빛나", "SHI, SHI, SHI, SHI, SHINee)"], ["*Da Da Da Da Da Da Da (X4) 사랑의 세레나데", "Da Da Da Da Da Da Da (X4) (↓동시에)", "[이진기, 이태민, 김종현, 최민호, 김기범, 샤이니] 사랑의 세레나데"]] },
          { id: 'ring-ding-dong', title: 'Ring Ding Dong', note: '3rd MINI Album < 2009,Year Of Us > 2009/10/19', stanzas: [["Baby", "네게 반해 버린 내게 왜 이래", "두렵다고 물러서지 말고", "그냥 내게 맡겨봐라 어때", "My lady [김종현]"], ["Ring Ding Dong Ring Ding Dong", "Ring Diggi Ding Diggi {Ding Ding Ding}", "Ring Ding Dong Ring Ding Dong", "Ring Diggi Ding Diggi {Ding Ding Ding}"], ["Ring Ding Dong Ring Ding Dong", "Ring Diggi Ding Diggi {Ding Ding Ding}", "Ring Ding Dong Ring Ding Dong", "Ring Diggi Ding Diggi {Ding Ding Ding}"], ["Butterfly 너를 만난 첫 순간", "눈이 번쩍 {머린 Stop}", "벨이 딩동 울렸어 [김기범]"], ["난 말야 멋진 놈 {착한 놈}", "그런 놈은 아니지만", "나름대로 괜찮은 Bad boy [이진기]"], ["너는 마치 Butterfly", "너무 약해 {빠졌어}", "너무 순해 {빠졌어}", "널 곁에 둬야겠어 [이태민]"], ["더는 걱정마 {걱정마}", "나만 믿어보면 되잖아", "니가 너무 맘에 들어", "놓칠 수 없는 걸"], ["{Baby} 내 가슴을 멈출 수 {Oh crazy}", "너무 예뻐 견딜 수 {Oh crazy}", "너 아니면 필요 없다 {Crazy}", "나 왜 이래 [샤이니]"], ["We wanna go rocka, rocka, rocka,", "rocka, rocka, rock (So fantastic)"], ["Go rocka, rocka, rocka, rocka, rocka, rock (So elastic)"], ["(Fantastic, {fantastic}, fantastic, {fantastic}", "Elastic, {elastic}, elastic, {elastic})"], ["Ring Ding Dong Ring Ding Dong", "Ring Diggi Ding Diggi {Ding Ding Ding}", "오직 너만 들린다"], ["Ring Ding Dong Ring Ding Dong", "Ring Diggi Ding Diggi {Ding Ding Ding}", "머릿속에 울린다"], ["Ring Ding Dong Ring Ding Dong", "Ring Diggi Ding Diggi {Ding Ding Ding}", "내 가슴에 울린다"], ["Ring Ding Dong Ring Ding Dong", "Ring Diggi Ding Diggi (Ding Ding Ding)"], ["I call your butterfly", "날이 가면 갈수록", "못이 박혀 {너란 걸}", "헤어날 수 없다는 걸"], ["나를 선택해 (돌이키지 말고)", "{선택해} (도망가지 말고)", "네게 빠진 바보인 나", "날 책임져야 돼"], ["{Baby(hey!)} 내 가슴을 멈출 수 {Oh crazy(hey!)}", "너무 예뻐 견딜 수 {Oh crazy}", "너 아니면 필요 없다 {Crazy}", "나 왜 이래 [샤이니]"], ["난 착하디 착한 증후군이 걸린 너를 이해 못 하겠다 [최민호]", "넌 가끔씩 그런 고정이미지를 탈피 이탈해봐 괜찮다 [김기범]"], ["Break out (Hey) break out (Hey) break out (Hey) break out (Hey)", "Ring Ding Ding Ding Ding Dong Dong Dong Dong"], ["사실 난 불안해 어떻게 날 보는지", "어쩌면 어쩌면 내게 호감을 갖고 있는지 몰라", "이토록 안절부절 할 수밖에 없어 [빛나는 샤이니]", "돌이킬 수 없는 걸 [Y/O/U]"], ["Complicated girl (절대 No란 대답하지 마)", "나 괜찮은 남자란 걸 (내가 미쳐버릴지 몰라)", "Don't be silly girl (Silly girl)", "You're my miracle (My miracle)", "너만 가질 수 있다면 내겐 다 필요없는 걸"], ["{Baby(hey!)} 내 가슴을 멈출 수 {Oh crazy(hey!)}", "너무 예뻐 견딜 수 {Oh crazy}", "너 아니면 필요 없다 {Crazy}", "나 왜 이래"], ["We wanna go rocka, rocka, rocka,", "rocka, rocka, rock (So fantastic)"], ["Go rocka, rocka, rocka, rocka, rocka, rock (So elastic)"], ["(Fantastic, {fantastic}, fantastic, {fantastic}", "Elastic, {elastic}, elastic, {elastic})"], ["Ring Ding Dong Ring Ding Dong", "Ring Diggi Ding Diggi {Ding Ding Ding}", "오직 너만 들린다"], ["Ring Ding Dong Ring Ding Dong", "Ring Diggi Ding Diggi {Ding Ding Ding}", "머릿속에 울린다"], ["Ring Ding Dong Ring Ding Dong", "Ring Diggi Ding Diggi {Ding Ding Ding}", "내 가슴에 울린다"], ["Ring Ding Dong Ring Ding Dong", "Ring Diggi Ding Diggi (Ding Ding Ding) [샤이니]"]] },
          { id: 'jo-jo', title: 'Jo Jo', note: '3rd MINI Album < 2009,Year Of Us > 2009/10/19', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'lucifer', title: 'Lucifer', note: '2nd Album < Lucifer > 2010/07/19', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'hello', title: 'HELLO', note: '2nd Repackage Album < HELLO > 2010/09/30', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'sherlock', title: 'Sherlock ( Clue + Note )', note: '4th MINI Album < Sherlock > 2012/03/21', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'stranger', title: 'Stranger', note: '4th MINI Album < Sherlock > 2012/03/21', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'dream-girl', title: 'Dream Girl', note: '3rd Album Chapter 1 < Dream Girl - The Misconceptions Of You > 2013/02/20', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'beautiful', title: 'Beautiful', note: '3rd Album Chapter 1 < Dream Girl - The Misconceptions Of You > 2013/02/20', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'why-so-serious', title: 'Why So Serious?', note: '3rd Album Chapter 2 < Why So Serious? - The Misconceptions Of Me > 2013/04/29', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'everybody', title: 'Everybody', note: '5th MINI Album < Everybody > 2013/10/14', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'odd-eye', title: 'Odd Eye', note: '4th Album < Odd > 2015/05/18', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'love-sick', title: 'Love Sick', note: '4th Album < Odd > 2015/05/18', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'view', title: 'View', note: '4th Album < Odd > 2015/05/18', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'married-to-the-music', title: 'Married To The Music', note: '4th Repackage Album < Married To The Music > 2015/08/03', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'prism', title: 'Prism', note: '5th Album < 1 of 1 > 2016/10/05', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: '1-of-1', title: '1 of 1', note: '5th Album < 1 of 1 > 2016/10/05', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'tell-me-what-to-do', title: 'Tell Me What To Do', note: '5th Repackage Album < 1 and 1 > 2016/11/15', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'all-day-all-night', title: 'All Day All Night', note: '6th Album < The Story of Light > EP.1 2018/05/28', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'good-evening', title: 'Good Evening', note: '6th Album < The Story of Light > EP.1 2018/05/28', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'i-want-you', title: 'I Want You', note: '6th Album < The Story of Light > EP.2 2018/06/11', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'our-page', title: 'Our Page', note: '6th Album < The Story of Light > EP.3 2018/06/25', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'dont-call-me', title: 'Don\'t Call Me', note: '7th Album < Don\'t Call Me > 2021/02/22', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'atlantis', title: 'Atlantis', note: '7th Repackage Album < Atlantis > 2021/04/12', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'hard', title: 'HARD', note: '8th Album < HARD > 2023/06/26', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'juice', title: 'JUICE', note: '8th Album < HARD > 2023/06/26', stanzas: [['應援詞整理中，之後補上 💎']] },
          { id: 'poet-artist', title: 'Poet | Artist', note: '1st Single Album < Poet | Artist > 2025/05/25', stanzas: [['Call me poet, artist','Call me call me call me poet, artist [빛나는]','Call me poet, artist','Call me call me call me poet, artist [샤이니]'],['나를 기다려 왔다 말해줘','왜 이제 왔냐 투정 부려줘','내가 네 꿈이라 말해줘','유일한 {빛이야} 넌 활짝 핀 {꽃이야}','시적 허용이 가능해 너의 아름다움에','지쳐 어지러워 난 Woo yeah'],['파이란 {하늘이} 빨이알간 {입술이}','까이야만 {눈빛이} 날 바라 보고 있어','오해하지 마 날 틀에 가두지 마','하이얀 손끝 마주친 그 순간에'],['가만있지 마 넌 또 나랑 있잖아','다 모여 모여 {라 Lala lala louder}','마지막처럼 바람도 사이 좋게 불잖아 아주 좋아','{Lalala lalala louder}'],['Call me poet, artist','Call me call me call me poet, artist','Call me poet, artist'],['벽이 없어 우리 사이엔','남들 눈에 뭐라 보이든 간에 Yeah','눈치도 보지 말아줘 우물쭈물 대지 말아줘 Yeah','{내게 반응해 네게 반응해}','내가 없는 이곳은 하이아암 하품 났다고','하이얀 백지 같았다고'],['파이란 {하늘이} 빨이알간 {입술이}','까이야만 {눈빛이} 날 바라 보고 있어','오해하지 마 날 틀에 가두지 마','하이얀 손끝 마주친 그 순간에'],['가만있지 마 넌 또 나랑 있잖아','다 모여 모여 {라 Lala lala louder}','마지막처럼 바람도 사이 좋게 불잖아 아주 좋아','{Lalala lalala louder}'],['Call me poet, artist','Oh something 난 새로운 걸 항상 원해','Call me call me call me poet, artist','틀이란 건 날 가둘 수 없는 걸 알아','전부 다 {늘려 늘려} 발음해 운율을 {좀 더 살려줘}','Call me poet, artist','Call me call me call me poet, artist [샤이니 사랑해]'],['가만있지 마 넌 또 나랑 있잖아','다 모여 모여 {라 Lala lala louder}','마지막처럼 바람도 사이 좋게 불잖아 아주 좋아','{Lalala lalala louder}'],['Call me poet, artist','Call me call me call me poet, artist [샤이니]','Call me poet, artist','Call me call me call me poet, artist [영원해]','Call me poet, artist']] },
          { id: 'atmos', title: 'Atmos', note: '6th MINI Album < Atmos > 2026/06/01', stanzas: [['[1 2 3 4 5 6 7 사랑해/샤이니/영원해/샤이니 빛나는/샤이니/Atmos]'],['넌 빛났고','대기는 가벼워져','I get so close','부드럽게 흘러와 머무는 미래'],['Some kind of vibe [vibe]','춤을 추듯, 떠오른 다시 맨발로 걷듯','소리조차 아득하게 {감긴}'],['Feels like I, 뭐든 가능하니'],['Slow it down (Yeah)','빛처럼 온 뒤','Stay in this moment for life (For life)','머물러 줘'],['내 손끝부터','의식 저 끝까지 느끼게 [샤이니/Atmos]'],['So,','{Atmos}, 애써 맞추지 않아',"Before the night's gone",'둘은 하나','이 몰입 속의 Mood, mood','{Live like, love like}'],['색은 번져가 {Omy, omy, omy, omy}','열기 휘감아 {Omy, omy, omy, omy}','귀는 열려가 {Omy, omy, omy, omy}','몸에 다가와 {Omy, omy, omy, omy}','머문 미래'],['빈칸들이 분명해져','투명함 그 너머로 다 {보여}','지문처럼, 틀림없이',"다가오잖아 And I'm {losing my mind}"],['이대로 {Sync} 눈 맞추니',"Oh we're back in phase yeah"],['우린 뭐든 가능하니'],['Slow it down (Yeah)','난 여기 있어','Stay in this moment for life (For life)','피어날게'],['셀 수도 없이 긴 시간 흐르겠지만','(시간 흐르겠지만) [샤이니/Atmos]'],['So, (반복)','색은 번져가 {Omy, omy, omy, omy}','몸에 다가와 {Omy, omy, omy, omy}','머문 미래'],['차오르는 너의 존재 이루어 내듯','Stay right here'],['쏟아내자 지금이 마지막인 듯한 순간','Before the night is gone,',"night is gone (It's alright woo oh)",'(반복)']] }
        ],
        onew: [], jonghyun: [], key: [],
        minho: [
          { id: 'time-1-1', title: 'Time 1.1', note: '2nd MINI Album <Make it Hot>', stanzas: [['[1 2 3 4 5 6 7 빛나는 최민호]'],['허공으로 쏟아버린 꿈 [꿈]','붙잡을 새도 없이 Run [뛰어]','마주하긴 아직 이른 끝','(I already know)'],["I know I'm not perfect,",'not perfect [최]','흐트러지는 경계 On me [민]','무의식 속 Something,','something [호]','날 유인해 어딘가'],['어긋난 시차 멀리 [이 순간은 최민호]','어디서든 On time [어디서든 최민호]','나로 존재해 {이미}','지금 이 순간 {Breathing}','완벽할 필요 없이','조각난 채로'],['알 수 없는 내일','저 너머로 가','끝이 없는 엔딩','나는 존재해 {이미}','여기 이 순간 {Breathing}','증명할 필요 없이','언제든지 On time','[Time time time time time time]'],['느려진 감각에 길을 잃은 채','무거워진 공기들','차갑게 배인 Shade','이미 {Face-to-face}','나를 삼켜가 또','뒤엉킨 기억을 따라','날 어디로 이끌지 몰라','I do (I already know)'],["I know I'm not perfect,",'not perfect [최]','희미해지는 경계 On me [민]','무음 속의 Something,','something [호]','날 유인해 어딘가'],['어긋난 시차 멀리 [이 순간은 최민호]','어디서든 On time [어디서든 최민호]','나로 존재해 {이미}','지금 이 순간 {Breathing}','완벽할 필요 없이','조각난 채로'],['알 수 없는 내일','저 너머로 가','끝이 없는 엔딩','나는 존재해 {이미}','여기 이 순간 {Breathing}','증명할 필요 없이','언제든지 On time','[Time time time time time time]'],['어디로든 On time','[Time time time time time time]']] },
          { id: 'something-about-u', title: 'Something About U', note: '1st Album', stanzas: [['[1 2 3 4 최민호 최민호 최민호 최민호 최민호]'],['빠르게 스쳐도 기억은 널 잡아 둬 [잡아 둬]','다르게 보여서 알아 흐린 모습도','왜 뭔가 숨기고서 나를 흔들어','Yeah I know you the one','헤매어왔던 길의 끝'],['{‘Follow me’} 나를 부른 {그 소리}','나지막이 {울리지} Yeah',"Ain't no way you",'{Wanna be} 깊어지는 {호기심}','확실해져 조금씩 Yeah','Tell you what I really want'],["더욱 커지는 {Mystery} 멈출 수도 {없이} Fallin'",'다시 움직여 멀리 도망치는 {대신}','Know you gonna save me','이유도 모른 채 알 수 없는 끌림 속으로'],["Ooh there's something about U {알고 싶어}","Mmh there's something about U {다가갈수록}","Ooh there's something about U {알고 싶어}","Ooh there's something about U Uh yeah"],['좁은 틈 사이 Action [Uh]',"Now I know you're the best thing [Uh]",'위험한 나의 Betting 오로지 네게로 모두 걸어'],['{Ready, set, go} 시작됐지 작은 변화 정신없이','묘한 기분 낯선 재미 지금부터 다를 테니'],['선명해지는 {Mystery} 닿을 듯한 거리 {Take it}','다시 움직여 멀리 사라지는 {대신}','Know you gonna save me','모든 걸 버린 채 알 수 없는 끌림 속으로'],["Ooh there's something about U {알고 싶어}","Mmh there's something about U {다가갈수록}","Ooh there's something about U {알고 싶어}","Ooh there's something about U Uh yeah"],['[알고 싶어 최민호 다가갈게 최민호 영원하자 최민호]',"There's something about U"],['비밀을 간직한 채 다가온 운명 앞에','한 순간의 망설임','{1, 2, 3 Oh}'],['두려워 꺼낸 의심과 하나둘씩 채울 밤','끝까지 널 쫓아가 ‘Cause'],["Ooh there's something about U {알고 싶어}","Mmh there's something about U {다가갈수록}","Ooh there's something about U {알고 싶어}","Ooh there's something about U Uh yeah"],['[알고 싶어 최민호 다가갈게 최민호 영원하자 최민호]',"There's something about U all"],['[알고 싶어 최민호 다가갈게 최민호 영원하자 최민호]',"There's something about U uh"]] },
          { id: 'tempo', title: 'TEMPO', note: '1st Single', stanzas: [['If you wanna go fast, go slow','You set the tempo [tempo*5 최민호]'],['낯선 이끌림 속에 반해 [반해]','마주친 시선이 날 자극해','널 스쳐 지나갈 수 없게 [없게]','이대로 우리 말곤 지운 채'],['I just wanna follow where you go [go]','숨김없이 반응하는 Heartbeat','너라면 그게 뭐든 Want it [Want it]','Push, push it all on me'],['Take the lead','예고 없이 나를 당긴 이 느낌','I know, 빠져가 네게로 [최민호]'],['If you wanna go fast, go slow','You set the tempo [tempo*3]','If you wanna go high, go low','You set the tempo [tempo*3]'],['Baby we can go out, go home','네가 원하는 대로','따라갈 수 있어','You set the tempo','You set the tempo [tempo*5 최민호]'],['지루한 얘기들 따윈',"I'll skip 생략할래 {쉿}",'You know what to say','고민할 필요도 없이','너만의 속도로 더 {다가갈게}'],['닿을 듯 스쳐 간 순간마다','I roll it back 아득한 찰나 같아','이대로 놓지 못해','You gotta stay with me, stay with me'],['Take the lead','예고 없이 나를 당긴 이 느낌','I know, 빠져가 네게로 [최민호]'],['If you wanna go fast, go slow','You set the tempo [tempo*3]','If you wanna go high, go low','You set the tempo [tempo*3]'],['Baby we can go out, go home','네가 원하는 대로','따라갈 수 있어','You set the tempo','You set the tempo [tempo*5 최민호]'],['꿈꿔온 것들 모두','말해줘 내게 전부','놓치기 싫은 지금',"It's up to you"],['이대로 너를 따라','느리게 가도 좋아','너에게 맡긴 이 밤',"Let's do this right, right, right"],['If you wanna go fast, go slow','You set the tempo [tempo*3]','If you wanna go high, go low','You set the tempo [tempo*3]'],['Baby we can go out, go home','네가 원하는 대로','따라갈 수 있어','You set the tempo','You set the tempo'],['{Set, set it, set, set, set, set it yeah,}','{Set, set it, set, set the tempo}','{Set, set it, set, set, set, set it yeah,}','{Set, set it, set, set the tempo}']] },
          { id: 'out-of-my-hands', title: 'Out Of My Hands', note: 'Cheering Guide', stanzas: [['[1 2 빛/나/는 최/민/호]','Outta, outta, outta','Outta, out of my hands [hands]','Outta, outta, outta','Outta, out of my hands [hands]'],["I don't care 후회 따윈 해서 뭐해 [뭐해]",'거침없이 한 번의 기회로 끝내 [끝내]'],['전부 쏟아벼린 이 느낌이 온몸 가득 숨을 쉬지','엉켜있던 감정들은 다 느슨하게 풀어 헤쳐 놔'],['헤맬 세상, 망설일까','Oh, my whole life (Whole life)','전부 Beautiful, 남겨진 모든 꿈 (아름다워 다)','꽉 쥐고 있던 두 주먹 위로',"긴장이 풀린 순간 (Don't doubt it)",'꽤나 자유롭지'],["갈라지는 빛 It's {out of my hands}",'선택지 위 Right {out of my hands}',"흘러가듯이 It's {out of my hands}","자연스럽게 It's {out of my hands}"],["사라지는 빛 It's {out of my hands}",'선택지 뒤 Right {out of my hands}',"미련은 없지 It's {out of my hands}","이뤄낼 미래 It's {out of my hands}"],['Outta, outta, outta','Outta, out of my hands [최] (Ooh)','Outta, outta, outta','Outta, out of my hands [민] (Whoa)','Outta, outta, outta (Ooh yeah)','Outta, out of my hands [호]','Out of my hands',"(Don't care, just let it go)"],['한 꺼풀 이내 벗겨버린 {껍질}','한껏 여유로운 어깨 위의 {떨림}, Yeah','망설임은 전부 {Fading}','하나부터 열까지 멋대로 {Take it}'],['If you see me 느껴 이미','두려움이 내겐 설레임이지','뒤돌아볼 시간에 더 {가깝게}','나아가고 있어 한 걸음씩, {Nah}'],['새로운 세상, 질문의 답','Oh, my whole life (Whole life)','전부 Beautiful, 나만이 꾸는 꿈 (아름다워 다)','내 손을 떠난 주사위들이',"공기를 가른 순간 (Don't doubt it)",'이젠 자유롭지','(반복)'],['Outta, outta, outta','Outta, out of my hands [사] (Ooh)','Outta, outta, outta','Outta, out of my hands [랑] (Whoa)','Outta, outta, outta','Outta, out of my hands [해]','Out of my hands'],['Out of my hands'],["I don't care Everything",'과거 속에 {담은 채}','Lose it all, {set it free}',"It's out of my hands"],["I don't care Everything",'과거로 {남긴 채}','Lose it all, {set it free}',"It's out of my hands",'Out of my hands','(반복)']] },
          { id: 'make-it-hot', title: 'Make it Hot', note: 'Cheering Guide', stanzas: [["And we gon' make it hot, hot [hot]",'(I feel you dripping down on me)','(I feel you dripping down on me)',"And we gon' make it hot, hot [hot]",'(쏟아져 내려 가득히)'],['서서히 스친 열기 속에 녹아들어 조금씩','어둠 속 찰나 놓치지 않게 Close to me','닿은 눈빛 사이 불어오는 Sunny breeze (Hmm)','[Make it hot 최민호]'],['숨결이 가까워질 때마다 [후]','차가웠던 체온이 높아져가 [핫]','너와 날 둘러싼 공기는 달아올라','I want you all the time, {all the time}'],["And we gon' make it {Hot, hot, hot, hot}",'Feel the temp go up 타는 열기처럼','{Hot, hot, hot, hot}','Feel the sweat drip down 닿은 시선 너머'],['커져가는 심장소린 {가득해져}',"And we gon' make it {Hot, hot, hot, hot}",'Feel the temp go up 타는 열기처럼'],['말없이 그저 이 순간의 너와 나를 느끼지','헤어날 수 없게 사로잡혀','{가까워져} No other','You touch me, touch me like no other',"숨을 쉴 수도 없게 'Cause you, you got me"],['시선이 날 스쳐갈 때마다 {(스쳐갈 때마다)}','흐르던 시간이 느려져 가 {(전부 느려져 가)}','가까이 닿을 듯 열기는 피어올라','I want you all the time (The time)','{All the time} (The time)','([반복])'],["(And we gon' make it hot, hot)",'{I feel you dripping down on me}','(Ooh yeah)','{I feel you dripping down on me}'],["(And we gon' make it hot)",'{쏟아져 내려 가득히}','(내려 가득히)','Sweat drip down','닿은 시선 너머'],['(Hot, hot)','{I feel you dripping down on me}','{I feel you dripping down on me}'],["And we gon' make it",'Hot, hot, hot, hot','Feel the temp go up','타는 열기처럼'],["And we gon' make it hot,",'[Make it hot 최민호] hot','(I feel you dripping down on me)','(I feel you dripping down on me)',"And we gon' make it hot,",'[Make it hot 최민호] hot','(쏟아져 내려 가득히)','Sweat drip down','닿은 시선 너머'],['커져가는 심장소린','{가득해져}'],["And we gon' make it",'{Hot, hot, hot, hot}','Feel the temp go up','타는 열기처럼']] }
        ],
        taemin: [
          { id: 'guilty', title: 'Guilty', note: '4th Mini Album', stanzas: [['Ah yeah yeah ooh','Uh uh uh uh uh yeah ooh [G-U-I-L-T-Y]'],['Poison apple','홀린 채 you wanna take a bite','손을 뻗어','위험 속에 깊이 빠져 가',"Just a little more, that's all it takes",'널 망치고서 throw it all away [이태민]','단 하나를 주는 척 모든 걸 가져가 [이태민]','아픈 마음과 사랑을 헷갈려 원하게 만들어','우리 관계는 그렇게 됐어','모든 건 다 널 위해서'],['{애매한 선과 악의 경계 위}','(Ooo ooh you played the fool for me)','{마지막 순간 나의 심판이}'],['Ooooh','You got me {G-U-I-L-T-Y}','모르게 너를 속여 전부를 {뺏어}','또 Playing a game 재미로 {해 둬}','수백 가지 거짓말','Ooh yeah'],['{G-U-I-L-T-Y} 내 말 위에 놀아나','{누가 날 벌할까}',"Uh uh Loving you's a crime",'{눈치챈 순간 난}','이미 다 사라져','I can walk like this, talk like this, play like this','{Uh uh uh uh}'],['네 마음과 다른 말 얼마든 해 Ok for tonight','이 순간도 나를 더 바라고 있잖아 솔직해 이제 그만','포기해 넌 내 안에 갇힌 걸'],['{애매한 선과 악의 경계 위}','(Forgive me ooh you played the fool for me)','{마지막 순간 나의 심판이}'],['Ooooh You got me {G-U-I-L-T-Y}','모르게 너를 속여 전부를 {뺏어}','또 Playing a game 재미로 {해 둬}','수백 가지 거짓말','Ooh yeah'],['너를 더 잃어 가기를 원해 [원해]','우리의 사랑은 그게 편해 [편해]','그저 남들과 다른 내 {방식}','아플수록 달콤히 {남지}','Every time every time every time'],['Ooooh You got me {G-U-I-L-T-Y}','모르게 너를 속여 전부를 {뺏어}','또 Playing a game 재미로 {해 둬}','수백 가지 거짓말','Ooh yeah'],['{G-U-I-L-T-Y} 내 말 위에 놀아나','{누가 날 벌할까} Uh uh Loving you\'s a crime','{눈치챈 순간 난} 이미 다 사라져','I can walk like this, talk like this, play like this','Uh uh uh uh']] }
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
        if (!first || String(first).includes('應援詞整理中')) return 'pending';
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

      function renderStanzaList(stanzas) {
        return stanzas.map(lines => `<div>${lines.map(l => `<div>${fmt(l)}</div>`).join('')}</div>`).join('');
      }

      function openSongDetail(songId) {
        const song = (SONGS[state.currentMember] || []).find(s => s.id === songId); if (!song) return;
        const mInfo = MEMBERS.find(m => m.id === state.currentMember);
        const bt = getSongBadgeType(song);
        const btLabel = bt === 'fanchant' ? ' · 📣 應援' : bt === 'lyrics' ? ' · 🎵 純歌詞' : '';
        detailMemberTag.textContent = `${mInfo.emoji} ${mInfo.label}${btLabel}`;
        sheetTitle.textContent = song.title;
        const mid = Math.ceil(song.stanzas.length / 2);
        colLeft.innerHTML = renderStanzaList(song.stanzas.slice(0, mid));
        colRight.innerHTML = renderStanzaList(song.stanzas.slice(mid));
        listView.classList.add('hidden');
        detailView.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      backBtn.addEventListener('click', () => { detailView.classList.add('hidden'); listView.classList.remove('hidden'); });
      renderListView();
    })();