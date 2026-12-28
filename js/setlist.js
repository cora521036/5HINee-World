(function () {
  const SL_KEY = 'shinee_setlists_v1';
  const SEED_SETLISTS = [
  {
    "id": "sl-ow-soar-2027",
    "member": "溫流",
    "type": "🎤 演唱會",
    "title": "2027 ONEW CONCERT [ONEW THE LIVE : SOAR]",
    "date": "2027-01-14",
    "venue": "東京 Tokyo Garden Theater",
    "songs": "尚未開唱（曲目待演後補上）",
    "stops": "2027-01-14｜東京 Tokyo Garden Theater\n2027-01-15｜東京 Tokyo Garden Theater\n2027-03-05｜首爾（場地待公布）\n2027-03-06｜首爾（場地待公布）\n2027-03-07｜首爾（場地待公布）\n2027-03-20｜台北（場地待公布）"
  },
  {
    "id": "seed-sw8-invert-2026",
    "title": "- The Trilogy I - 2026 SHINee WORLD VIII : [THE INVERT]",
    "member": "SHINee",
    "type": "🎤 演唱會",
    "date": "2026-05-29",
    "venue": "首爾 KSPO Dome",
    "songs": "Spoiler\nAnti Believer\nHARD\nBreaking News\nSherlock (Clue + Note)\nAll Day All Night\nPossibility\nElectric\nView\nDowntown Baby\nJuliette\nDrive\nLike A Fire\nBeautiful (아름다워)\nColorful\nSAVIOR\nHours\nDon't Let Me Go (투명우산)\nWish Upon A Star (별빛 바람)\nDiamond Sky\nGreen Rain (초록빛)\nThousand Miles Away\n— ENCORE —\nAtmos\nChemistry\nEverybody\nPoet | Artist",
    "stops": "2026-05-29｜首爾 KSPO Dome\n2026-05-30｜首爾 KSPO Dome\n2026-05-31｜首爾 KSPO Dome\n2026-06-05｜埼玉 Belluna Dome\n2026-06-06｜埼玉 Belluna Dome"
  },
  {
    "id": "seed-sw7-seoul",
    "title": "SHINee WORLD VII [E.S.S.A.Y]",
    "member": "SHINee",
    "type": "🎤 演唱會",
    "date": "2025-05-23",
    "venue": "首爾 KSPO Dome",
    "songs": "Poet | Artist\nView\nJUMP\nCØDE\nEverybody\nPrism\nGood Evening\nDream Girl\n1 of 1\n10X\nHARD\nWhy So Serious?\nHitchhiking\nSherlock (Clue + Note)\nDon't Call Me\nJUICE\nBlack Hole\nJoJo\nSHIFT\nSAVIOR\nIdentity\nI Really Want You\nMarried To The Music\nCountless\nReplay\n— ENCORE —\nStarlight\nThe Feeling\nLove Should Go On\nLove Like Oxygen\nRomantic\nLife",
    "stops": "2025-05-23｜首爾 KSPO Dome\n2025-05-24｜首爾 KSPO Dome\n2025-05-25｜首爾 KSPO Dome"
  },
  {
    "id": "seed-sw6-encore",
    "title": "SHINee WORLD VI [PERFECT ILLUMINATION : SHINee's BACK]",
    "member": "SHINee",
    "type": "🎤 演唱會",
    "date": "2024-05-24",
    "venue": "仁川 Inspire Arena",
    "songs": "Sherlock (Clue + Note)\nLucifer\nStranger\nSatellite\nIdentity\nDream Girl\nLike It\nGood Evening\nBreaking News\nDon't Call Me\nBody Rhythm\nJuice\nRing Ding Dong\nEverybody\nView\nThe Feeling\nReplay\nLove Like Oxygen\nAside\nDiamond Sky\nColors of the Season\nAn Encore\n— ENCORE —\nHard\nHitchhiking\nRunaway",
    "stops": "2024-05-24｜仁川 Inspire Arena\n2024-05-25｜仁川 Inspire Arena\n2024-05-26｜仁川 Inspire Arena"
  },
  {
    "id": "seed-sw6-tokyo",
    "title": "SHINee WORLD VI [PERFECT ILLUMINATION] JAPAN FINAL LIVE",
    "member": "SHINee",
    "type": "🎤 演唱會",
    "date": "2024-02-25",
    "venue": "東京巨蛋 Tokyo Dome",
    "songs": "Note + Clue + Sherlock (Japanese Ver.)\nPicasso\nStranger\nKiminoseide\nGet the Treasure\nDream Girl (Japanese Ver.)\nLike It\nGood Evening (Japanese Ver.)\nBreaking News\nNothing To Lose\nHARD\nDon't Call Me (Japanese Ver.)\nBody Rhythm\nJUICE\nEverybody\nLucifer (Japanese Ver.)\nView\nDowntown Baby\nDazzling Girl\n1 of 1 (Japanese Ver.)\nReplay -君は僕のeverything-\nLove Like Oxygen (Japanese Ver.)\nYour Number\nKeeping Love Again\nFire\nDiamond Sky\nLove\nSUPERSTAR\n— ENCORE —\nRunaway\nThe Feeling\nColors of the Season\n1000年、ずっとそばにいて...",
    "stops": "2024-02-24｜東京巨蛋 Tokyo Dome\n2024-02-25｜東京巨蛋 Tokyo Dome"
  },
  {
    "id": "sl-sh-mbc-gayo-2023",
    "title": "2023 MBC 歌謠大祭典：Record of Dreams",
    "member": "SHINee",
    "type": "🎉 拼盤／音樂節",
    "date": "2023-12-31",
    "venue": "京畿道 MBC 夢想中心",
    "songs": "JUICE\nIdentity\nHARD\n— 特別合作舞台 —\nFlying, Deep In the Night (珉豪 × 黃旼炫)"
  },
  {
    "id": "sl-sh-sbs-gayo-2023",
    "title": "2023 SBS 歌謠大戰：SWITCH ON",
    "member": "SHINee",
    "type": "🎉 拼盤／音樂節",
    "date": "2023-12-25",
    "venue": "仁川 Inspire Arena",
    "songs": "Sherlock (Clue + Note)\nHARD"
  },
  {
    "id": "sl-sh-kbs-mbgf-2023",
    "title": "2023 KBS Music Bank Global Festival",
    "member": "SHINee",
    "type": "🎉 拼盤／音樂節",
    "date": "2023-12-15",
    "venue": "首爾 KBS Hall（Part 1 韓國場）",
    "songs": "INTRO + HARD\nDon't Call Me\nJUICE"
  },
  {
    "id": "sl-sh-fm-2023",
    "title": "2023 SHINee FANMEETING 'Everyday is SHINee DAY' : [Piece of SHINE]",
    "member": "SHINee",
    "type": "✨ 見面會 FM",
    "date": "2023-05-28",
    "venue": "首爾 蠶室室內體育館",
    "songs": "Don't Call Me\nGood Evening (데리러 가)\nHold You\nEvil\nReal\nAside (방백)\nHitchhiking (히치하이킹)\nAMIGO\nEverybody\nReplay (누난 너무 예뻐)\nLove Should Go On (사.계.한)\nStand By Me\nRomeo + Juliette (소년, 소녀를 만나다)\nThe Feeling\nDays and Years",
    "stops": "2023-05-27｜首爾 蠶室室內體育館\n2023-05-28｜首爾 蠶室室內體育館"
  },
  {
    "id": "sl-sh-beyond-live-2021",
    "title": "Beyond LIVE - SHINee : SHINee WORLD",
    "member": "SHINee",
    "type": "🎤 演唱會",
    "date": "2021-04-04",
    "venue": "線上直播 Beyond LIVE",
    "songs": "Good Evening\nDream Girl\nI Really Want You\nHeart Attack / Married to the Music (Medley)\nHello (Ballad ver.)\nAttention\nView\nCØDE\nPrism\nSherlock (Clue + Note)\nEverybody\nDon't Call Me\nAtlantis\nLove Like Oxygen (Band ver.)\nKiss Kiss\nJuliette\n— ENCORE —\nSelene 6.23\nAn Encore"
  },
  {
    "id": "sl-sh-from-now-on-2018",
    "title": "SHINee WORLD THE BEST 2018 ~FROM NOW ON~",
    "member": "SHINee",
    "type": "🎤 演唱會",
    "date": "2018-02-17",
    "venue": "大阪 京瓷巨蛋",
    "songs": "Colors of the Season\nStranger\nEverybody\nEvil\nJuliette\nLove\nKimi ga Iru Sekai (君がいる世界)\nDiamond Sky\nSherlock\nLove Like Oxygen\nHello\nTo Your Heart\nDazzling Girl\nLucky Star\nDowntown Baby\nHitchhiking\nWhy So Serious?\nKimi no Seide (君のせいで)\nLucifer\n— ENCORE —\nSing Your Song\nI'm With You\nEvery Time\nReplay -君は僕のeverything-\nFrom Now On",
    "stops": "2018-02-17｜大阪 京瓷巨蛋\n2018-02-18｜大阪 京瓷巨蛋\n2018-02-26｜東京巨蛋 Tokyo Dome\n2018-02-27｜東京巨蛋 Tokyo Dome"
  },
  {
    "id": "sl-sh-sw5-2016",
    "title": "SHINee WORLD V",
    "member": "SHINee",
    "type": "🎤 演唱會",
    "date": "2016-09-02",
    "venue": "首爾 奧林匹克體操競技場",
    "songs": "Hitchhiking\nMarried to the Music\nWhy So Serious?\nJuliette\nPrism\nReplay\nChocolate\nBlack Hole\nOdd Eye\nHold You\nFeel Good\nAlive\nTrigger\nSherlock (Clue + Note)\nGoodbye (Taemin solo)\nRing Ding Dong\nLucifer\nFarewell My Love (이별의 길)\nAside\nDon't Let Me Go (투명 우산)\nPlease Don't Go (잠꼬대)\nPunch Drunk Love\nDream Girl\nSo Amazing\nColorful\nView\nPicasso (Korean ver.)\nReady or Not\nSavior\nEverybody\nLucky Star (Korean ver.)\nAn Encore (재연)\nRomeo + Juliette",
    "stops": "2016-09-02｜首爾 Olympic Gymnastics Arena\n2016-09-03｜首爾 Olympic Gymnastics Arena\n2016-09-04｜首爾 Olympic Gymnastics Arena\n2016-11-12｜雅加達 Jakarta International Expo\n2016-12-09｜橫濱 Yokohama Arena\n2016-12-10｜橫濱 Yokohama Arena\n2016-12-11｜橫濱 Yokohama Arena\n2017-03-19｜多倫多 Sony Centre for the Performing Arts\n2017-03-21｜溫哥華 The Orpheum\n2017-03-24｜達拉斯 Verizon Theatre\n2017-03-26｜洛杉磯 Shrine Auditorium\n2017-05-20｜香港 AsiaWorld–Arena\n2017-06-11｜新北 新莊體育館\n2017-06-24｜曼谷 Thunder Dome"
  },
  {
    "id": "sl-sh-sw4-2015",
    "title": "SHINee WORLD IV",
    "member": "SHINee",
    "type": "🎤 演唱會",
    "date": "2015-05-15",
    "venue": "首爾 奧林匹克體操競技場",
    "songs": "Sherlock (Clue + Note)\nShine\nStranger\nPicasso (Korean ver.)\nLove Like Oxygen\nYour Name\nYour Number (Korean ver.)\nLove Should Go On\nClose the Door\nAlarm Clock\nExcuse Me Miss\nOne Minute Back\nColorful\nJoJo\nLove Sick\nOne\nBetter Off\nAn Ode to You\nWowowow\nWoof Woof\nDream Girl\nRunaway\nReady or Not\nBeautiful\n3 2 1 (Korean ver.)\nNightmare\nDynamite\nEverybody\nView\n— ENCORE —\nReplay\nLucky Star\nAn Encore",
    "stops": "2015-05-15｜首爾 Olympic Gymnastics Arena\n2015-05-16｜首爾 Olympic Gymnastics Arena\n2015-05-17｜首爾 Olympic Gymnastics Arena\n2015-08-16｜新北 新莊體育館\n2015-09-27｜曼谷 Impact Arena\n2015-10-25｜上海 Shanghai Indoor Stadium"
  },
  {
    "id": "sl-sh-sw3-2014",
    "title": "SHINee WORLD III",
    "member": "SHINee",
    "type": "🎤 演唱會",
    "date": "2014-03-08",
    "venue": "首爾 奧林匹克體操競技場",
    "songs": "Spoiler\nEvil\nNightmare\nJuliette\nLucifer\nLike a Fire\nDream Girl\nHitchhiking\nGirls Girls Girls\nQueen of New York\nAside\nSleepless Night\nOrgel\nSymptoms\nKiss Yo\nStart\nDazzling Girl\nReal\n3 2 1\nDestination\nDynamite\nRing Ding Dong\nAmigo\nEverybody\nSelene 6.23\n— ENCORE —\nSherlock (Clue + Note)\nWhy So Serious?\nColorful\nGreen Rain",
    "stops": "2014-03-08｜首爾 Olympic Gymnastics Arena\n2014-03-09｜首爾 Olympic Gymnastics Arena\n2014-04-04｜墨西哥城 Arena Ciudad de México\n2014-04-06｜聖地牙哥 Movistar Arena\n2014-04-08｜布宜諾斯艾利斯 Luna Park\n2014-05-11｜新北 新莊體育館\n2014-06-01｜上海 Shanghai Indoor Stadium\n2014-06-22｜雅加達 Mata Elang International Stadium"
  },
  {
    "id": "sl-sh-sw2-2012",
    "title": "SHINee WORLD II",
    "member": "SHINee",
    "type": "🎤 演唱會",
    "date": "2012-07-21",
    "venue": "首爾 奧林匹克體操競技場",
    "songs": "Lucifer (Remix Ver.)\nAmigo (Rock Ver.)\nJuliette\nThe SHINee World (Rock Ver.)\nAlways Love (Japanese Ver.)\nHello\nReplay\nTurn Up The Music (Minho solo)\nI Won't Give Up + Passionate Goodbye (Onew solo)\nGet Up! (Taemin solo)\nHair / Judas (Key solo)\nInternet War (Jonghyun feat. Taemin)\nSeesaw (Korean Ver.)\nSherlock (Clue + Note)\nLove Like Oxygen\nThe Reason\nAmazing Grace\nHyeya (Y Si Fuera Ella) (Jonghyun)\nTie A Yellow Ribbon\nA-Yo\nJoJo\nStranger\nReady or Not\nRing Ding Dong (Hard Rock Remix)\nTo Your Heart (Japanese Ver.)\nLucifer (High Part Ver.)\nThe Name I Loved\n— ENCORE —\nBodyguard\nStand By Me\nLife",
    "stops": "2012-07-21｜首爾 Olympic Gymnastics Arena\n2012-07-22｜首爾 Olympic Gymnastics Arena\n2012-09-15｜台北 台北小巨蛋\n2012-09-16｜台北 台北小巨蛋\n2012-10-27｜香港 AsiaWorld–Arena\n2012-12-08｜新加坡 Singapore Indoor Stadium"
  },
  {
    "id": "sl-sh-jp2012",
    "title": "THE FIRST JAPAN ARENA TOUR \"SHINee WORLD 2012\"",
    "member": "SHINee",
    "type": "🎤 演唱會",
    "date": "2012-04-25",
    "venue": "福岡馬林麥瑟展覽館（日本 7 都市 20 場）",
    "songs": "Lucifer (Japanese ver.)\nAmigo (Japanese ver.)\nJuliette (Japanese ver.)\nThe SHINee World (Japanese ver.)\nAlways Love\nHello (Japanese ver.)\nReplay -君は僕のeverything-\nGet Up! (Taemin solo)\nTurn Up The Music (Minho solo)\nFriend (Onew solo)\nFirework / Hair / Judas (Key solo)\nDriver's High (Jonghyun solo)\nSeesaw\nSherlock (Japanese ver.)\nLove Like Oxygen (Japanese ver.)\nBetter\nAmazing Grace\nHyeya (Y Si Fuera Ella) (Jonghyun)\nStart\nJoJo\nStranger (Japanese ver.)\nReady or Not\nRing Ding Dong\nTo Your Heart\nLucifer (Japanese ver. High Part)\nKiss Kiss Kiss\n— ENCORE —\nStand By Me (Japanese ver.)\nBodyguard (Japanese ver.)\nKeeping Love Again",
    "stops": "2012-04-25｜福岡 Marine Messe Fukuoka\n2012-04-29｜札幌 Makomanai Ice Arena\n2012-05-03｜名古屋 Nippon Gaishi Hall\n2012-05-04｜名古屋 Nippon Gaishi Hall\n2012-05-05｜名古屋 Nippon Gaishi Hall\n2012-05-08｜大阪 Osaka-jō Hall\n2012-05-09｜大阪 Osaka-jō Hall\n2012-05-10｜大阪 Osaka-jō Hall\n2012-05-12｜神戶 World Memorial Hall\n2012-05-13｜神戶 World Memorial Hall\n2012-05-26｜大阪 Osaka-jō Hall\n2012-05-27｜大阪 Osaka-jō Hall\n2012-05-30｜東京 Yoyogi National Gymnasium\n2012-05-31｜東京 Yoyogi National Gymnasium\n2012-06-02｜東京 Yoyogi National Gymnasium\n2012-06-03｜東京 Yoyogi National Gymnasium\n2012-06-23｜東京 Yoyogi National Gymnasium\n2012-06-24｜東京 Yoyogi National Gymnasium\n2012-06-30｜廣島 Hiroshima Green Arena\n2012-07-01｜廣島 Hiroshima Green Arena"
  },
  {
    "id": "sl-sh-sw1-2011",
    "title": "THE 1st CONCERT \"SHINee WORLD\"",
    "member": "SHINee",
    "type": "🎤 演唱會",
    "date": "2010-12-26",
    "venue": "東京 國立代代木競技場第一體育館",
    "songs": "The SHINee World (Doo-Bop)\nSenorita\nGet Down\nAmigo\nJuliette\nHello\nYour Name\nStand By Me\nLove Still Goes On\nGirls (Jonghyun solo)\nBoy Meets Girl (Taemin solo)\nOMG (Minho solo)\nMy First Kiss (Key solo)\nA-Yo\nRomantic\nObsession\nGraze\nReplay\nLove Like Oxygen\nQuasimodo\nLife\nNessun Dorma (Onew solo)\nIsland Baby\nRing Ding Dong (Remix)\nUp & Down\nReady Or Not\nLucifer (Remix)",
    "stops": "2010-12-26｜東京 國立代代木競技場第一體育館\n2011-01-01｜首爾 Olympic Gymnastics Arena\n2011-01-02｜首爾 Olympic Gymnastics Arena\n2011-07-16｜台北 台北小巨蛋\n2011-08-20｜南京 南京奧林匹克體育中心\n2011-09-10｜新加坡 Singapore Indoor Stadium\n2011-10-27｜名古屋 Nippon Gaishi Hall\n2011-11-24｜大阪 Osaka Castle Hall\n2011-11-25｜大阪 Osaka Castle Hall"
  },
  {
    "id": "sl-mh-mean-of-feral-2026",
    "title": "2026 MINHO CONCERT <MEAN : of feral>",
    "member": "珉豪",
    "type": "🎤 演唱會",
    "date": "2026-11-28",
    "venue": "首爾 KBS Arena",
    "songs": "Make it hot\nSomething About U\nRound Kick\nTEMPO\nEnding Scene\nCame And Left Me\nAffection\nWould You Mind\nHeartBreak\nChase (Let go)\nRunaway\nOut of My Hands\nLiquid\nTime 1.1\nLove Me Now\nFIREWORKS\n— ENCORE —\nElectric\nProve It\nSunkissed (Korea ver.)\nSlow Down\nCALL BACK",
    "stops": "2026-11-28｜首爾 KBS Arena\n2026-11-29｜首爾 KBS Arena\n2027-01-02｜台北 台大體育館 (NTU Sports Center)\n2027-01-23｜香港 麥花臣場館 (Macpherson Stadium)\n2027-02-20｜東京 兩國國技館 (Ryogoku Kokugikan)\n2027-02-21｜東京 兩國國技館 (Ryogoku Kokugikan)"
  },
  {
    "id": "sl-mh-our-movie-2025",
    "title": "2025 BEST CHOI's MINHO <Our Movie>",
    "member": "珉豪",
    "type": "✨ 見面會 FM",
    "date": "2025-12-13",
    "venue": "首爾 高麗大學化汀體育館",
    "songs": "CALL BACK\nAffection\nRomeo and Juliet\nStay for a night\nFlawless\nRound Kick\nConfession (Deli Spice cover)\nTEMPO",
    "stops": "2025-12-13｜首爾 高麗大學化汀體育館\n2025-12-14｜首爾 高麗大學化汀體育館\n2026-01-10｜橫濱 Yokohama Buntai\n2026-01-11｜橫濱 Yokohama Buntai"
  },
  {
    "id": "sl-mh-mean-of-my-first-2024",
    "title": "2024-2025 MINHO CONCERT <MEAN : of my first>",
    "member": "珉豪",
    "type": "🎤 演唱會",
    "date": "2024-11-30",
    "venue": "首爾 高麗大學化汀體育館",
    "songs": "Would You Mind\nAffection\nCame and Left Me\nFIREWORKS\nRound Kick\nChase\nCALL BACK\nSlow Down\nI Don't Miss You\nRunaway\nProve It\nI'm Home\nStay for a night\nBecause of You\nWaterfall\nHeartbreak\nSomething About U\n— ENCORE —\nView\nBody Rhythm\nYou're Right\nChoice",
    "stops": "2024-11-30｜首爾 高麗大學化汀體育館\n2024-12-01｜首爾 高麗大學化汀體育館\n2025-01-25｜高雄 高雄流行音樂中心海音館\n2025-02-08｜千葉 幕張展覽館 Event Hall\n2025-02-09｜千葉 幕張展覽館 Event Hall\n2025-03-08｜澳門 百老匯舞台 (Broadway Theatre)\n2025-03-16｜馬尼拉 New Frontier Theater"
  },
  {
    "id": "sl-mh-multi-chase-2024",
    "title": "2024 BEST CHOI's MINHO FAN-CON <Multi-Chase>",
    "member": "珉豪",
    "type": "✨ 見面會 FM",
    "date": "2024-01-06",
    "venue": "首爾 獎忠體育館",
    "songs": "Chase\nRunaway\nInsomnia\nHeartbreak\nI'm Home\nFalling Free\nWaterfall\nRetro\nProve It\nStay for a night\nChoice",
    "stops": "2024-01-06｜首爾 獎忠體育館 (Jangchung Arena)\n2024-01-07｜首爾 獎忠體育館 (Jangchung Arena)\n2024-05-18｜橫濱 Pacifico Yokohama\n2024-05-19｜橫濱 Pacifico Yokohama"
  },
  {
    "id": "sl-mh-lucky-chois-2022",
    "title": "2022-2023 BEST CHOI's MINHO – LUCKY CHOI's",
    "member": "珉豪",
    "type": "✨ 見面會 FM",
    "date": "2022-12-07",
    "venue": "首爾 慶熙大學和平殿堂",
    "songs": "Heartbreak\nYozora no Mukou / LA·LA·LA LOVE SONG / Kiseki\nAtlantis / Don't Call Me / Kiss Kiss / CØDE\nRunaway\nChase\nI'm Home",
    "stops": "2022-12-07｜首爾 慶熙大學和平殿堂\n2022-12-08｜首爾 慶熙大學和平殿堂\n後續亞洲巡迴至 2023-03-18"
  },
  {
    "id": "sl-ow-q-2026",
    "title": "2026 ONEW CONCERT <ONEW THE LIVE : Q>",
    "member": "溫流",
    "type": "🎤 演唱會",
    "date": "2026-09-22",
    "venue": "東京體育館 Main Arena",
    "songs": "TOUGH LOVE (Rock Ver.)\nFlex on me\nLily\nWalk With You\nOn the way\nWalk in the Rain\nAsu eno Tegami (明日への手紙)\nDICE\nConversation\nTic Tac Toe\nBeat Drum\nFocus\nCaffeine\nLie\nX, Oh Why?\nO (Circle)\nMistaken\n— ENCORE —\nBoy\nWinner\nANIMALS\nTOUGH LOVE",
    "stops": "2026-09-22｜東京 Tokyo Metropolitan Gymnasium Main Arena\n2026-09-23｜東京 Tokyo Metropolitan Gymnasium Main Arena\n2026-10-03｜台北 Taipei International Convention Center (TICC)\n2026-10-30｜首爾 Olympic Hall\n2026-10-31｜首爾 Olympic Hall\n2026-11-01｜首爾 Olympic Hall"
  },
  {
    "id": "sl-ow-tough-love-2026",
    "title": "2026 ONEW FANMEETING <TOUGH LOVE>",
    "member": "溫流",
    "type": "✨ 見面會 FM",
    "date": "2026-04-03",
    "venue": "台北 台大體育館",
    "songs": "Gradation\nDot dot dot (...)\nConfidence\nX, Oh Why?\nTough Love\n— ENCORE —\nPromise you\nShine On You",
    "stops": "2026-04-03｜台北 台大體育館\n2026-04-11｜首爾 KBS Arena\n2026-04-18｜香港 AXA Dreamland\n2026-04-24｜大阪 ORIX Theater\n2026-04-25｜大阪 ORIX Theater\n2026-04-26｜大阪 ORIX Theater\n2026-05-13｜東京 NHK Hall\n2026-05-14｜東京 NHK Hall"
  },
  {
    "id": "sl-ow-percent-encore-2026",
    "title": "2025-26 ONEW WORLD TOUR <ONEW THE LIVE : PERCENT (%) ENCORE CONCERT>",
    "member": "溫流",
    "type": "🎤 演唱會",
    "date": "2026-01-31",
    "venue": "首爾 奧林匹克手球競技場",
    "songs": "PERCENT (%)\nNo Parachute\nYeowoobi\nFar Away\nConversation\nMaestro\nParadise\nWinner (Acoustic ver.)\nTimepiece\nEverything\nHana no Yoni (花のように)\nX, Oh Why?\nSunshine\nKIMI=HANA\nBeat Drum\nExpectations\nCaffeine\nANIMALS\n— ENCORE —\nSilky\nMarshmallow\nYay\n'Cause I believe in your love\nUroko (鱗) [01/31] / X, Oh Why? (AR) [02/01]\nHappy Birthday",
    "stops": "2026-01-31｜首爾 Ticket Link Live Arena\n2026-02-01｜首爾 Ticket Link Live Arena"
  },
  {
    "id": "sl-ow-percent-2025",
    "title": "2025-26 ONEW WORLD TOUR <ONEW THE LIVE : PERCENT (%)>",
    "member": "溫流",
    "type": "🎤 演唱會",
    "date": "2025-08-02",
    "venue": "首爾 奧林匹克手球競技場",
    "songs": "Percent (%)\nNo Parachute\nYeowoobi\nFar Away\nConversation\nAll Day\nMaestro\nParadise\nWinner (Acoustic)\nTimepiece\nEpilogue\nSilky\nSunshine\nBeat Drum\nExpectations\nCaffeine\nAnimals\n— ENCORE —\nOreo Cake\nYay\nHappy Birthday",
    "stops": "2025-08-02｜首爾 SK Olympic Handball Gymnasium\n2025-08-03｜首爾 SK Olympic Handball Gymnasium\n2025-08-16｜香港 TungPo Kitty Woo Stadium\n2025-09-13｜曼谷 MCC Hall, The Mall Lifestore Ngamwongwan\n2025-10-03｜東京 Nippon Budokan\n2025-10-04｜東京 Nippon Budokan\n2025-10-05｜東京 Nippon Budokan\n2025-10-18｜高雄 高雄流行音樂中心海音館 (Kaohsiung Music Center)\n2025-10-30｜聖保羅 Terra SP\n2025-11-01｜聖地牙哥 Teatro La Cúpula\n2025-11-04｜墨西哥城 Auditorio BB\n2025-11-09｜巴黎 Salle Pleyel\n2025-11-11｜倫敦 Indigo at The O2\n2025-11-13｜馬德里 Sala La Riviera\n2025-11-16｜赫爾辛基 Kulttuuritalo\n2025-11-18｜哥本哈根 Poolen\n2025-11-20｜蒂爾堡 013\n2025-11-25｜華沙 Progresja\n2025-11-27｜柏林 Huxleys Neue Welt\n2026-01-09｜聖荷西 San Jose Civic\n2026-01-11｜洛杉磯 The Orpheum\n2026-01-14｜芝加哥 Copernicus Center\n2026-01-16｜紐約 King's Theatre\n2026-01-18｜亞特蘭大 Atlanta Symphony Hall"
  },
  {
    "id": "sl-ow-connection-2025",
    "title": "2025 ONEW CONCERT <ONEW THE LIVE : CONNECTION>",
    "member": "溫流",
    "type": "🎤 演唱會",
    "date": "2025-02-15",
    "venue": "橫濱體育館",
    "songs": "Focus\nShape of My Heart\nYoake no Sekai\nO (Circle)\nBlue\nBoy\nDice\nBeat Drum\nGradation\nAll Day\nKirakira\nAlways\nOsoku Okita Asa ni\nStarry Night\nBeauty\nMaestro\nYay\nWinner\n— ENCORE —\nHola!\nLife Goes On\nConversation\nPromise You",
    "stops": "2025-02-15｜橫濱 Yokohama Arena\n2025-02-16｜橫濱 Yokohama Arena\n2025-02-21｜首爾 Olympic Hall\n2025-02-22｜首爾 Olympic Hall\n2025-02-23｜首爾 Olympic Hall\n2025-04-05｜台北 Taipei Music Center (北流)\n2025-04-20｜澳門 Broadway Macau\n2025-04-24｜紐約 The Town Hall\n2025-04-26｜底特律 The Fillmore Detroit\n2025-04-28｜華盛頓特區 Warner Theatre\n2025-04-30｜芝加哥 Copernicus Center\n2025-05-02｜達拉斯 Music Hall at Fair Park\n2025-05-04｜休士頓 Bayou Music Center\n2025-05-07｜舊金山 Palace of Fine Arts\n2025-05-09｜洛杉磯 Orpheum Theatre"
  },
  {
    "id": "sl-ow-hola-2024",
    "title": "2024 ONEW FAN CONCERT 'Hola!'",
    "member": "溫流",
    "type": "✨ 見面會 FM",
    "date": "2024-10-05",
    "venue": "首爾 奧林匹克手球競技場",
    "songs": "Hola!\nMaestro\nOn the way\nCough\nRain On Me\nUroko (Motohiro Hata cover)\nLove Like Oxygen\nNo Parachute\nBeat Drum\nShape of My Heart\nFocus\n— ENCORE —\nView\nStand by Me\nAll Day",
    "stops": "2024-10-05｜首爾 奧林匹克手球競技場\n2024-10-06｜首爾 奧林匹克手球競技場\n2024-11-02｜台北 TICC\n2024-11-21｜橫濱 太平洋橫濱國立大廳\n2024-11-22｜橫濱 太平洋橫濱國立大廳"
  },
  {
    "id": "sl-ow-guess-2024",
    "title": "2024 ONEW FANMEETING <GUESS!>",
    "member": "溫流",
    "type": "✨ 見面會 FM",
    "date": "2024-05-17",
    "venue": "首爾 世宗大學大洋廳",
    "songs": "O (Circle)\nSign\nAs It Was (Harry Styles cover)\nLove Like Oxygen\nStarry Night\nIn the whale\nAlways\nAll Day\nDICE",
    "stops": "2024-05-17｜首爾 世宗大學大洋廳\n2024-05-18｜首爾 世宗大學大洋廳\n2024-06-04｜大阪 國際會議場\n2024-06-05｜大阪 國際會議場\n2024-06-07｜橫濱 Buntai\n2024-06-08｜橫濱 Buntai\n2024-06-23｜澳門 百老匯舞台\n2024-07-04｜馬尼拉 New Frontier Theater\n2024-07-13｜高雄 高雄流行音樂中心\n2024-07-21｜新加坡 聖淘沙名勝世界宴會廳\n2024-07-27｜吉隆坡 Plenary Hall"
  },
  {
    "id": "sl-ow-o-new-note-2023",
    "title": "ONEW 1st CONCERT <O-NEW-NOTE>",
    "member": "溫流",
    "type": "🎤 演唱會",
    "date": "2023-03-03",
    "venue": "首爾 奧林匹克大廳",
    "songs": "Sunshine\nAnywhere\nSign\nOn the Way\nParadise\nDice\nYeowoobi\nLove Phobia\nCough\nAlways\nUnder the Starlight + Timepiece + Mind Warning\nIllusion\nIn the Whale\nExpectations\nBeauty\nNo Parachute\n— ENCORE —\nO (Circle)\nInspiration\nShine on You\nYour Scent",
    "stops": "2023-03-03｜首爾 奧林匹克大廳\n2023-03-04｜首爾 奧林匹克大廳\n2023-03-05｜首爾 奧林匹克大廳\n2023-03-14｜東京 國立代代木競技場第一體育館\n2023-03-15｜東京 國立代代木競技場第一體育館"
  },
  {
    "id": "sl-ow-life-goes-on-2022",
    "title": "ONEW Japan 1st Concert Tour 2022 ~Life goes on~",
    "member": "溫流",
    "type": "🎤 演唱會",
    "date": "2022-07-08",
    "venue": "東京 日本武道館（日本巡演）",
    "songs": "Yoake no Sekai\nOn the Way\nLife Is...\nLighthouse\nIn the Whale\nLove Phobia\nBeauty\nSign\nTimepiece\nUroko\nYasashii Kiss o Shite\nEverything\nSunshine\nLife Goes On\n— ENCORE —\nDice\nD×D×D + Get The Treasure + Kimi no Seide\nOsoku Okita Asa ni\nDance Whole Day\nKirakira",
    "stops": "2022-07-08｜東京 Nippon Budokan\n2022-07-09｜東京 Nippon Budokan\n2022-08-14｜福岡 Fukuoka Sunpalace Hall\n2022-08-18｜愛知 Nagoya Congress Center Century Hall\n2022-08-22｜大阪 Festival Hall\n2022-08-23｜大阪 Festival Hall\n2022-09-10｜東京 Yoyogi National Stadium\n2022-09-11｜東京 Yoyogi National Stadium"
  },
  {
    "id": "sl-ky-uncanny-valley-2025",
    "title": "2025 KEYLAND : Uncanny Valley",
    "member": "KEY",
    "type": "🎤 演唱會",
    "date": "2025-09-26",
    "venue": "首爾 Ticket Link Live Arena",
    "songs": "Strange\nHelium\nCoolAs\nWant Another\nKiller\nGuilty Pleasure\nHUNTER\nHeartless\nGood & Great\nInfatuation\nPleasure Shop\nPicture Frame\nAnother Life\nBAD LOVE\nGasoline\nNovacaine\nTrap\n— ENCORE —\nImagine\nLavender Love\nGLAM\nThis Life",
    "stops": "2025-09-26｜首爾 Ticketlink Live Arena\n2025-09-27｜首爾 Ticketlink Live Arena\n2025-09-28｜首爾 Ticketlink Live Arena\n2025-10-04｜台北 Taipei Music Center (北流)\n2025-10-18｜新加坡 Capitol Theatre\n2025-11-16｜澳門 Broadway Theatre\n2025-11-29｜東京 Yoyogi National Stadium First Gymnasium\n2025-11-30｜東京 Yoyogi National Stadium First Gymnasium\n2025-12-03｜洛杉磯 Orpheum Theatre\n2025-12-05｜奧克蘭 Paramount Theatre\n2025-12-08｜沃斯堡 Will Rogers Auditorium\n2025-12-10｜布魯克林 Kings Theatre\n2025-12-13｜芝加哥 Riviera Theatre\n2025-12-15｜西雅圖 Moore Theatre"
  },
  {
    "id": "sl-ky-keyland-on-and-on-sharp-2024",
    "title": "2024 KEYLAND ON : AND ON <#>",
    "member": "KEY",
    "type": "🎤 演唱會",
    "date": "2024-09-14",
    "venue": "首爾 SK 奧林匹克手球競技場",
    "songs": "Pleasure Shop\nGolden\nGuilty Pleasure\nKiller\nOverthink\nBAD LOVE\nCoolAs\nGoing Up\nTongue Tied\nI Know\nImagine\nHelium\nBound\nHeartless\nHologram\nNovacaine\nI Can't Sleep\nG.O.A.T (Greatest Of All Time)\n— ENCORE —\nGood & Great\nForever Yours\nThe Duty of Love\nGasoline\nThis Life",
    "stops": "2024-09-14｜首爾 SK 奧林匹克手球競技場\n2024-09-15｜首爾 SK 奧林匹克手球競技場"
  },
  {
    "id": "sl-ky-keyland-on-and-on-2024",
    "title": "2024 KEYLAND ON : AND ON",
    "member": "KEY",
    "type": "🎤 演唱會",
    "date": "2024-01-27",
    "venue": "首爾 SK 奧林匹克手球競技場",
    "songs": "Good & Great\nSaturday Night\nI Wanna Be\nEasy to Love\nThe Duty of Love\nHeartless\nHologram\nBad Love\nCan't Say Goodbye\nCoolAs\nLive Without You\nKiller\nIntoxicating\nImagine\nHelium\nBound\nAnother Life\nYellow Tape\nMirror, Mirror\nG.O.A.T. (Greatest Of All Time)\n— ENCORE —\nI Can't Sleep\nGasoline\nForever Yours",
    "stops": "2024-01-27｜首爾 Olympic Handball Gymnasium\n2024-01-28｜首爾 Olympic Handball Gymnasium\n2024-07-06｜東京 Yoyogi National Stadium First Gymnasium\n2024-07-07｜東京 Yoyogi National Stadium First Gymnasium\n2024-07-14｜曼谷 MCC Hall\n2024-07-20｜雅加達 The Kasablanca\n2024-07-28｜澳門 Broadway Theatre\n2024-08-10｜神戶 Kobe World Hall\n2024-08-11｜神戶 Kobe World Hall\n2024-08-12｜神戶 Kobe World Hall\n2024-08-17｜高雄 高雄流行音樂中心海音館 (Kaohsiung Music Center)"
  },
  {
    "id": "sl-ky-goat-in-the-keyland-osaka-2023",
    "title": "KEY CONCERT - G.O.A.T. IN THE KEYLAND (Osaka)",
    "member": "KEY",
    "type": "🎤 演唱會",
    "date": "2023-03-11",
    "venue": "大阪 大阪城展演廳",
    "songs": "Gasoline\nGuilty Pleasure\nAnother Life\nYellow Tape\nVillain\nShow Me\nHologram\nHeartless\nSaturday Night\nProud\nDelight\nForever Yours\nI Wanna Be\nI don't pretend to be strong (One of Those Nights) (Acoustic Ver.)\nI Can't Sleep\nImagine\nBound\nHelium\nAin't Gonna Dance\nEighteen (End Of My World)\nBurn\nChemicals\nBAD LOVE\nThis Life\n— ENCORE —\nKiller\nG.O.A.T (Greatest Of All Time)",
    "stops": "2023-03-11｜大阪 大阪城展演廳\n2023-03-12｜大阪 大阪城展演廳"
  },
  {
    "id": "sl-ky-goat-in-the-keyland-seoul-2022",
    "title": "KEY CONCERT - G.O.A.T. IN THE KEYLAND (Seoul)",
    "member": "KEY",
    "type": "🎤 演唱會",
    "date": "2022-10-22",
    "venue": "首爾 獎忠體育館",
    "songs": "Gasoline\nGuilty Pleasure\nAnother Life\nYellow Tape\nVillain\nShow Me\nHologram\nHeartless\nSaturday Night\nProud\nDelight\nForever Yours\nI Wanna Be\nI don't pretend to be strong (One of Those Nights) (Acoustic Ver.)\nI Can't Sleep\nImagine\nBound\nHelium\nAin't Gonna Dance\nEighteen (End Of My World)\nBurn\nChemicals\nThis Life\n— ENCORE —\nBAD LOVE\nG.O.A.T (Greatest Of All Time)",
    "stops": "2022-10-22｜首爾 獎忠體育館\n2022-10-23｜首爾 獎忠體育館"
  },
  {
    "id": "sl-ky-groks-in-the-keyland-2021",
    "title": "KEY : GROKS IN THE KEYLAND",
    "member": "KEY",
    "type": "🎤 演唱會",
    "date": "2021-09-26",
    "venue": "線上 Beyond LIVE",
    "songs": "Helium\nYellow Tape\nImagine\nShow Me\nHologram\nSaturday Night\nForever Yours\nI Wanna Be\nI don't pretend to be strong (One of Those Nights)\nGood Good + Body Rhythm\nChemicals\nI Will Fight\nBAD LOVE\nThis Life"
  },
  {
    "id": "sl-ky-the-agit-key-land-2019",
    "title": "<THE AGIT> KEY LAND",
    "member": "KEY",
    "type": "🎤 演唱會",
    "date": "2019-02-02",
    "venue": "首爾 SMTOWN@coexartium",
    "songs": "Chemicals\nSHIFT\nHologram\nThe Duty of Love\nEasy To Love\nHonest\nImagine\nI don't pretend to be strong (One of Those Nights)\nGood Good\nI Wanna Be\nI Will Fight\n— ENCORE —\nHitchhiking\nForever Yours\nCold (Feat. Hanhae)\nThis Life\nForever Yours",
    "stops": "2019-02-02｜首爾 SMTOWN Theatre\n2019-02-03｜首爾 SMTOWN Theatre（午場）\n2019-02-03｜首爾 SMTOWN Theatre（晚場）\n2019-02-07｜首爾 SMTOWN Theatre\n2019-02-08｜首爾 SMTOWN Theatre\n2019-02-09｜首爾 SMTOWN Theatre（午場）\n2019-02-09｜首爾 SMTOWN Theatre（晚場）\n2019-02-10｜首爾 SMTOWN Theatre\n2019-02-16｜首爾 SMTOWN Theatre\n2019-02-17｜首爾 SMTOWN Theatre（午場）\n2019-02-17｜首爾 SMTOWN Theatre（晚場）"
  },
  {
    "id": "sl-tm-liminal-2026",
    "title": "2026-27 TAEMIN WORLD TOUR : LiMiNaL",
    "member": "泰民",
    "type": "🎤 演唱會",
    "date": "2026-09-18",
    "venue": "首爾 蠶室室內體育館",
    "songs": "IDEA\nAdvice\nPARASITE\nThis Is The End\nPERMISSION\nGuilty\nPinocchio\nWANT\nDeja Vu\nFrankenstein\nMOVE\nPress Your Number\nTonight (Night Away)\nLong Way Home\n2 KIDS\nSAD KIDS\nFLOAT\nIf I could tell you\nSober\nGooey\nG.O.A.T\nThe Rizzness\nThirsty\nSKIN\n— ENCORE —\nLet Me Be The One\nEasy Loving You\n1004",
    "stops": "2026-09-18｜首爾 蠶室室內體育館\n2026-09-19｜首爾 蠶室室內體育館\n2026-09-20｜首爾 蠶室室內體育館\n2027-02-09｜台北 台北小巨蛋 (Taipei Arena)"
  },
  {
    "id": "sl-tm-class-mate-2025",
    "title": "2025 TAEMIN FANMEETING [CLASS-MATE]",
    "member": "泰民",
    "type": "✨ 見面會 FM",
    "date": "2025-08-16",
    "venue": "首爾 Ticket Link Live Arena",
    "songs": "Say Less\nBlue\nCrush\nDanger\nDeja Vu\nAdvice\nMOVE\nCriminal\nI think it's love",
    "stops": "2025-08-16｜首爾 Ticket Link Live Arena\n2025-08-17｜首爾 Ticket Link Live Arena\n2025-08-23｜杭州（純談話場）"
  },
  {
    "id": "sl-tm-ephemeral-gaze-finale-2025",
    "title": "2024-25 TAEMIN WORLD TOUR : Ephemeral Gaze Finale",
    "member": "泰民",
    "type": "🎤 演唱會",
    "date": "2025-04-26",
    "venue": "首爾 KSPO DOME",
    "songs": "Guess Who\nSexuality (Rearranged Ver.)\nSexy In The Air\nG.O.A.T\nThe Rizzness\nBones (Prod. Czaer)\nAdvice\nGuilty\nBlack Rose feat. Kid Milli\nIDEA\nIntro + Heaven\nI think it's love\nSoldier\nThe Unknown Sea\nMOVE\nWANT\nCriminal\nHorizon\n— ENCORE —\nPress Your Number\nCrush\nPansy / Blue\nRise (Icarus)",
    "stops": "2025-04-26｜首爾 KSPO DOME\n2025-04-27｜首爾 KSPO DOME"
  },
  {
    "id": "sl-tm-ephemeral-gaze-2024",
    "title": "2024-25 TAEMIN WORLD TOUR : Ephemeral Gaze",
    "member": "泰民",
    "type": "🎤 演唱會",
    "date": "2024-08-31",
    "venue": "仁川 Inspire Arena",
    "songs": "Deja Vu\nGuilty\nAdvice\nGoodbye (さよならひとり Korean Ver.)\nIDEA\nHeaven\nI'm Crying\nClockwork\nNot Over You\nThe Unknown Sea\nBlue\nG.O.A.T\nThe Rizzness\nSexy In The Air\nMOVE\nWANT\nCriminal\nHorizon\n— ENCORE —\nDanger\nCrush\nSay Less",
    "stops": "2024-08-31｜仁川 Inspire Arena\n2024-09-01｜仁川 Inspire Arena\n2024-09-07｜吉隆坡 Malawati Stadium\n2024-09-14｜台北 NTSU Arena (林口體育館)\n2024-09-21｜東京 Tokyo Metropolitan Gymnasium\n2024-09-22｜東京 Tokyo Metropolitan Gymnasium\n2024-09-23｜東京 Tokyo Metropolitan Gymnasium\n2024-09-28｜曼谷 Idea Live, Bravo BKK\n2024-10-05｜香港 AsiaWorld–Expo\n2024-10-19｜福岡 Fukuoka Convention Center\n2024-10-20｜福岡 Fukuoka Convention Center\n2024-10-26｜雅加達 Gelora Bung Karno Sports Complex\n2024-11-09｜新加坡 Arena @ Expo\n2024-11-24｜馬尼拉 Araneta Coliseum\n2025-01-04｜澳門 Studio City Event Center\n2025-01-28｜墨西哥城 Pepsi Center WTC\n2025-02-01｜聖保羅 Vibra São Paulo\n2025-02-04｜聖地牙哥 Teatro Caupolicán\n2025-02-13｜紐約 King's Theatre\n2025-02-16｜芝加哥 Chicago Theatre\n2025-02-18｜休士頓 Smart Financial Centre\n2025-02-21｜奧克蘭 Paramount Theatre\n2025-02-23｜洛杉磯 Kia Forum\n2025-03-04｜赫爾辛基 Helsinki Ice Hall\n2025-03-07｜奧芬巴赫 Stadthalle Offenbach\n2025-03-09｜倫敦 Troxy\n2025-03-11｜蒂爾堡 013 Poppodium\n2025-03-12｜巴黎 Zénith Paris\n2025-03-15｜布魯塞爾 ING Arena\n2025-03-18｜曼徹斯特 AO Arena\n2025-03-22｜檀香山 Neal S. Blaisdell Center\n2025-04-05｜東京 Ariake Arena\n2025-04-06｜東京 Ariake Arena\n2025-04-19｜神戶 World Memorial Hall\n2025-04-20｜神戶 World Memorial Hall\n2025-04-26｜首爾 KSPO Dome\n2025-04-27｜首爾 KSPO Dome"
  },
  {
    "id": "sl-tm-never-never-2024",
    "title": "2024 TAEMIN FANMEETING [Never-Never]",
    "member": "泰民",
    "type": "✨ 見面會 FM",
    "date": "2024-07-12",
    "venue": "首爾 獎忠體育館",
    "songs": "I think it's love\nBlue\nHypnosis\nThe Rizzness\nMOVE\nLight\nWANT\nGuilty\n— ENCORE —\nPansy",
    "stops": "2024-07-12｜首爾 獎忠體育館\n2024-07-13｜首爾 獎忠體育館\n2024-07-14｜首爾 獎忠體育館"
  },
  {
    "id": "sl-tm-metamorph-2023",
    "title": "TAEMIN SOLO CONCERT : METAMORPH",
    "member": "泰民",
    "type": "🎤 演唱會",
    "date": "2023-12-16",
    "venue": "仁川 Inspire Arena",
    "songs": "The Rizzness\nAdvice\nBlack Rose\nCriminal\nImpressionable\nHeaven\nStrings\nNot Over You\nShe Loves Me, She Loves Me Not\nLight\nFamous\nWant\nDanger\nDoor\nGuilty\nMove\nNight Away\nBlue\n— ENCORE —\nIdea\nSekaide Ichiban Aishitahito\nI Think it's Love\nIdentity",
    "stops": "2023-12-16｜仁川 Inspire Arena\n2023-12-17｜仁川 Inspire Arena\n2024-03-08｜東京 日本武道館\n2024-03-09｜東京 日本武道館\n2024-03-10｜東京 日本武道館"
  },
  {
    "id": "sl-tm-xtm-arena-tour-2019",
    "title": "TAEMIN ARENA TOUR 2019 ~X™~",
    "member": "泰民",
    "type": "🎤 演唱會",
    "date": "2019-06-08",
    "venue": "札幌 真駒內室內競技場",
    "songs": "Tiger\nPress Your Number\nOne by One\nWant\nEclipse\nTruth\nMars\nStone Heart / Do it Baby\nShadow\nInto the Rhythm\nColours\nAlready\nArtistic Groove\nPretty Boy\nPlay Me\nDrip Drop\nSlave\nI'm Crying\nItsuka Kokode\nSekaide Ichiban Aishitahito\nSayonara Hitori\nHoly Water\n— ENCORE —\nFamous\nMove\nWhat's This Feeling\nDanger",
    "stops": "2019-06-08｜札幌 Makomanai Ice Arena\n2019-06-09｜札幌 Makomanai Ice Arena\n2019-06-15｜袋井 Ecopa Arena\n2019-06-16｜袋井 Ecopa Arena\n2019-06-19｜大阪 Osaka-jō Hall\n2019-06-20｜大阪 Osaka-jō Hall\n2019-06-25｜東京 Nippon Budokan\n2019-06-26｜東京 Nippon Budokan\n2019-07-05｜廣島 Hiroshima Green Arena\n2019-07-06｜廣島 Hiroshima Green Arena\n2019-07-13｜大阪 Osaka-jō Hall\n2019-07-14｜大阪 Osaka-jō Hall\n2019-08-06｜福岡 Marine Messe Fukuoka\n2019-08-07｜福岡 Marine Messe Fukuoka\n2019-08-10｜調布 Musashino Forest Sport Plaza\n2019-08-11｜調布 Musashino Forest Sport Plaza\n2019-08-12｜調布 Musashino Forest Sport Plaza"
  },
  {
    "id": "sl-tm-t1001101-2019",
    "title": "TAEMIN 2nd SOLO CONCERT T1001101",
    "member": "泰民",
    "type": "🎤 演唱會",
    "date": "2019-03-15",
    "venue": "首爾 SK 奧林匹克手球競技場",
    "songs": "Identity\nWANT\nDrip Drop\nArtistic Groove\nSonata (Play Me)\nAce\nOne By One\nHOLY WATER\nHeaven\nShadow\nGuess Who\nSexuality\nInto The Rhythm\nPretty Boy\nNever Forever\nDay and Night\nPress Your Number\nGoodbye (Korean Ver.)\nHypnosis\nMonologue\nSoldier\nMOVE\n— ENCORE —\nSherlock + Danger\nI think it's love\nTruth",
    "stops": "2019-03-15｜首爾 SK 奧林匹克手球競技場\n2019-03-16｜首爾 SK 奧林匹克手球競技場\n2019-03-17｜首爾 SK 奧林匹克手球競技場\n2019-12-28｜橫濱體育館\n2019-12-29｜橫濱體育館\n2019-12-31｜大阪城展演廳"
  },
  {
    "id": "sl-tm-sirius-2018",
    "title": "TAEMIN Japan 1st TOUR ~SIRIUS~",
    "member": "泰民",
    "type": "🎤 演唱會",
    "date": "2018-09-21",
    "venue": "神奈川 橫須賀藝術劇場",
    "songs": "DOOR\nMOVE (Korean Ver.)\nSexuality (Korean Ver.)\nPress Your Number\nInto The Rhythm\nLove (Korean Ver.)\nBetter Man\nECLIPSE\nDrip Drop\nGuess Who (Korean Ver.)\nFlame of Love\nMARS\nWhat's This Feeling\nDanger\nThirsty (Korean Ver.)\nSoldier\nRise (Korean Ver.)\nTIGER\nさよならひとり\n世界で一番愛した人\nUnder My Skin\nHOLY WATER",
    "stops": "2018-09-21｜神奈川 Yokosuka Arts Theater\n2018-09-22｜神奈川 Yokosuka Arts Theater\n2018-09-24｜石川 Honda's Mori Hall\n2018-09-25｜石川 Honda's Mori Hall\n2018-09-28｜靜岡 Act City Hamamatsu Great Hall\n2018-09-29｜靜岡 Shizuoka Civic Cultural Center\n2018-09-30｜千葉 Ichikawa Civic Hall\n2018-10-04｜愛知 Nagoya Congress Center Century Hall\n2018-10-05｜愛知 Nagoya Congress Center Century Hall\n2018-10-07｜埼玉 Omiya Sonic City Hall\n2018-10-08｜長野 Matsumoto Civic Art Center\n2018-10-10｜神奈川 Pacifico Yokohama National Capital Hall\n2018-10-11｜神奈川 Pacifico Yokohama National Capital Hall\n2018-10-13｜群馬 Bayia Cultural Hall Great Hall\n2018-10-14｜群馬 Bayia Cultural Hall Great Hall\n2018-10-17｜大分 Iichiko Grand Theater\n2018-10-18｜福岡 Fukuoka Sun Palace Hall\n2018-10-19｜福岡 Fukuoka Sun Palace Hall\n2018-10-22｜大阪 Orix Theater\n2018-10-23｜大阪 Orix Theater\n2018-10-24｜大阪 Orix Theater\n2018-10-26｜岡山 Okayama City Hall\n2018-10-28｜廣島 Ueno Gakuen Hall\n2018-10-29｜廣島 Ueno Gakuen Hall\n2018-11-01｜札幌 Wakuwaku Holiday Hall\n2018-11-02｜札幌 Wakuwaku Holiday Hall\n2018-11-09｜兵庫 Kobe World Memorial Hall\n2018-11-10｜兵庫 Kobe World Memorial Hall\n2018-11-11｜兵庫 Kobe World Memorial Hall\n2018-11-24｜東京 Musashino Forest Sport Plaza Main Arena\n2018-11-25｜東京 Musashino Forest Sport Plaza Main Arena\n2018-11-26｜東京 Musashino Forest Sport Plaza Main Arena"
  },
  {
    "id": "sl-tm-off-sick-2017",
    "title": "OFF-SICK",
    "member": "泰民",
    "type": "🎤 演唱會",
    "date": "2017-08-25",
    "venue": "首爾 奧林匹克廳",
    "songs": "Rise (이카루스)\nDrip Drop\nGuess Who\nSexuality\nThirsty\nExperience\nDo It Baby (Korean Ver.)\nFlame of Love (Korean Ver.)\nPress Your Number\nOne By One\nAce\nPlay Me (소나타)\nI'm Crying (Korean Ver.)\nRomeo+Juliette\nSoldier\nWicked\nPretty Boy\nTIGER (Korean Ver.)\nDanger\nDOOR (Korean Ver.)\nGoodbye (Korean Ver.)\nLove\nHypnosis",
    "stops": "2017-08-25｜首爾 奧林匹克廳 (Olympic Hall)\n2017-08-26｜首爾 奧林匹克廳 (Olympic Hall)\n2017-08-27｜首爾 奧林匹克廳 (Olympic Hall)\n2017-10-14｜首爾 蠶室體育館 <on track>\n2017-10-15｜首爾 蠶室體育館 <on track>\n2017-11-19｜橫濱 橫濱體育館\n2017-11-25｜神戶 神戶世界紀念館\n2017-11-26｜神戶 神戶世界紀念館"
  },
  {
    "id": "sl-jh-inspired-2017",
    "title": "INSPIRED",
    "member": "鐘鉉",
    "type": "🎤 演唱會",
    "date": "2017-12-09",
    "venue": "首爾 SK 奧林匹克手球競技場",
    "songs": "Crazy (Guilty Pleasure)\nInspiration\nDress Up\nOnly One You Need (환상통)\nNEON\nDeja-Boo (데자-부)\nSightseeing (사람 구경 중)\nOrbit (우주가 있어)\nI'm So Curious (어떤 기분이 들까)\nHappy Birthday\n?\nBeautiful Tonight (시간이 늦었어)\nLonely\nLet Me Out (놓아줘)\nCocktail\nMoon\nShe is (좋아)\nYoung and Rich\nLike You\nWhite T-Shirt\nTake The Dive\nLove Is So Nice\nLove Belt\nOur Season (따뜻한 겨울)\nEnd of a day (하루의 끝)",
    "stops": "2017-12-09｜首爾 SK 奧林匹克手球競技場\n2017-12-10｜首爾 SK 奧林匹克手球競技場"
  },
  {
    "id": "sl-jh-the-letter-2017",
    "title": "THE AGIT: (The Letter) - JONGHYUN",
    "member": "鐘鉉",
    "type": "🎤 演唱會",
    "date": "2017-05-26",
    "venue": "首爾 SMTOWN COEX ARTIUM",
    "songs": "She is (좋아)\nWhite T-Shirt\nCrazy (Guilty Pleasure)\nLike You\nAURORA\nFine (그래도 되지 않아?)\nSuit Up\nOrbit (우주가 있어)\nBlinking Game (눈싸움)\nLove Is So Nice\n1000\nJust Chill (멍하니 있어)\nWhere are you (바퀴)\nGloomy Clock (우울시계) (IU cover)\n02:34\nMaybe tomorrow (내일쯤)\nOur Season (따뜻한 겨울)\nFireplace (벽난로)\nLet Me Out (놓아줘)\nElevator (엘리베이터)\nEnd of a day (하루의 끝)\nLove Belt\nLonely\nDeja-Boo (데자-부)\nFortune Cookie (포춘쿠키)\nBeautiful Tonight (시간이 늦었어)",
    "stops": "2017-05-26｜首爾 SMTOWN Theatre\n2017-05-27｜首爾 SMTOWN Theatre\n2017-05-28｜首爾 SMTOWN Theatre（午場）\n2017-05-28｜首爾 SMTOWN Theatre（晚場）\n2017-06-01｜首爾 SMTOWN Theatre\n2017-06-02｜首爾 SMTOWN Theatre\n2017-06-03｜首爾 SMTOWN Theatre\n2017-06-04｜首爾 SMTOWN Theatre\n2017-06-06｜首爾 SMTOWN Theatre\n2017-06-08｜首爾 SMTOWN Theatre\n2017-06-09｜首爾 SMTOWN Theatre\n2017-06-10｜首爾 SMTOWN Theatre\n2017-06-14｜首爾 SMTOWN Theatre\n2017-06-15｜首爾 SMTOWN Theatre\n2017-06-16｜首爾 SMTOWN Theatre\n2017-06-17｜首爾 SMTOWN Theatre（午場）\n2017-06-17｜首爾 SMTOWN Theatre（晚場）\n2017-06-18｜首爾 SMTOWN Theatre\n2017-07-02｜首爾 SMTOWN Theatre（午場）\n2017-07-02｜首爾 SMTOWN Theatre（晚場）"
  },
  {
    "id": "sl-jh-x-inspiration-2016",
    "title": "JONGHYUN - X - INSPIRATION",
    "member": "鐘鉉",
    "type": "🎤 演唱會",
    "date": "2016-12-03",
    "venue": "首爾 高麗大學化汀體育館",
    "songs": "Moon\nDress Up\nRED\nAURORA\nPLAYBOY (EXO cover)\nOrbit (우주가 있어)\nNEON\nFine (그래도 되지 않아?)\nBreathe\nLove Is So Nice\nLove Belt\nGloomy Clock (우울시계) (IU cover)\nEnd of a day (하루의 끝)\nHallelujah (할렐루야)\nCocktail\nMONO-Drama (일인극)\nBeautiful Tonight (시간이 늦었어)\nWhite T-Shirt\nShe is (좋아)\nLike You\nDeja-Boo (데자-부)\nCrazy (Guilty Pleasure)\n02:34 AM\nU & I\nOur Season (따뜻한 겨울)",
    "stops": "2016-12-03｜首爾 高麗大學化汀體育館\n2016-12-04｜首爾 高麗大學化汀體育館\n2016-12-17｜釜山 KBS 廳\n2016-12-18｜釜山 KBS 廳"
  },
  {
    "id": "sl-jh-the-story-by-jonghyun-2015",
    "title": "THE AGIT: THE STORY by JONGHYUN",
    "member": "鐘鉉",
    "type": "🎤 演唱會",
    "date": "2015-10-02",
    "venue": "首爾 SMTOWN coexartium",
    "songs": "Deja-Boo (데자-부)\nHallelujah (할렐루야)\nMONO-Drama (일인극)\nNEON\nPLAYBOY (EXO cover)\nNo More (Lim Kim cover)\nRed Candle (Son Dam-bi cover)\nU & I\nMaybe tomorrow (내일쯤)\nGloomy Clock (우울시계) (IU cover)\n02:34\nElevator (엘리베이터)\nI'm sorry (미안해)\nEnd of a day (하루의 끝)\nDiphylleia grayi (산하엽)\nFine (그래도 되지 않아?)\nLike You\nCrazy (Guilty Pleasure)\nFortune Cookie (포춘쿠키)\nBeautiful Tonight (시간이 늦었어)\nOur Season (따뜻한 겨울)",
    "stops": "2015-10-02｜首爾 SMTOWN Theatre\n2015-10-03｜首爾 SMTOWN Theatre（午場）\n2015-10-03｜首爾 SMTOWN Theatre（晚場）\n2015-10-04｜首爾 SMTOWN Theatre\n2015-10-08｜首爾 SMTOWN Theatre\n2015-10-09｜首爾 SMTOWN Theatre\n2015-10-10｜首爾 SMTOWN Theatre\n2015-10-11｜首爾 SMTOWN Theatre\n2015-10-16｜首爾 SMTOWN Theatre\n2015-10-17｜首爾 SMTOWN Theatre（午場）\n2015-10-17｜首爾 SMTOWN Theatre（晚場）\n2015-10-18｜首爾 SMTOWN Theatre\n2015-12-11｜首爾 SMTOWN Theatre <EPILOGUE>\n2015-12-12｜首爾 SMTOWN Theatre <EPILOGUE>（午場）\n2015-12-12｜首爾 SMTOWN Theatre <EPILOGUE>（晚場）\n2015-12-13｜首爾 SMTOWN Theatre <EPILOGUE>（午場）\n2015-12-13｜首爾 SMTOWN Theatre <EPILOGUE>（晚場）"
  }
]

  const FANCHANT_INDEX = {"replay": {"id": "replay", "member": "shinee", "title": "Replay (누난 너무 예뻐)"}, "누난너무예뻐": {"id": "replay", "member": "shinee", "title": "Replay (누난 너무 예뻐)"}, "replay누난너무예뻐": {"id": "replay", "member": "shinee", "title": "Replay (누난 너무 예뻐)"}, "inmyroom": {"id": "in-my-room", "member": "shinee", "title": "In My Room"}, "real": {"id": "real", "member": "shinee", "title": "Real"}, "사계한loveshouldgoon": {"id": "love-should-go-on", "member": "shinee", "title": "사.계.한 (Love Should Go On)"}, "사계한": {"id": "love-should-go-on", "member": "shinee", "title": "사.계.한 (Love Should Go On)"}, "loveshouldgoon": {"id": "love-should-go-on", "member": "shinee", "title": "사.계.한 (Love Should Go On)"}, "누난너무예뻐replayboomtrack": {"id": "replay-boom-track", "member": "shinee", "title": "누난 너무 예뻐 (Replay Boom Track)"}, "replayboomtrack": {"id": "replay-boom-track", "member": "shinee", "title": "누난 너무 예뻐 (Replay Boom Track)"}, "theshineeworld": {"id": "the-shinee-world-doo-bop", "member": "shinee", "title": "The SHINee World (Doo-Bop)"}, "theshineeworlddoobop": {"id": "the-shinee-world-doo-bop", "member": "shinee", "title": "The SHINee World (Doo-Bop)"}, "doobop": {"id": "the-shinee-world-doo-bop", "member": "shinee", "title": "The SHINee World (Doo-Bop)"}, "사랑의길lovesway": {"id": "love-s-way", "member": "shinee", "title": "사랑의 길 (Love's Way)"}, "lovesway": {"id": "love-s-way", "member": "shinee", "title": "사랑의 길 (Love's Way)"}, "사랑의길": {"id": "love-s-way", "member": "shinee", "title": "사랑의 길 (Love's Way)"}, "lovelikeoxygen": {"id": "love-like-oxygen", "member": "shinee", "title": "산소같은 너 (Love Like Oxygen)"}, "산소같은너lovelikeoxygen": {"id": "love-like-oxygen", "member": "shinee", "title": "산소같은 너 (Love Like Oxygen)"}, "산소같은너": {"id": "love-like-oxygen", "member": "shinee", "title": "산소같은 너 (Love Like Oxygen)"}, "romantic": {"id": "romantic", "member": "shinee", "title": "너 아니면 안되는 걸 (Romantic)"}, "너아니면안되는걸romantic": {"id": "romantic", "member": "shinee", "title": "너 아니면 안되는 걸 (Romantic)"}, "너아니면안되는걸": {"id": "romantic", "member": "shinee", "title": "너 아니면 안되는 걸 (Romantic)"}, "그녀가헤어졌다": {"id": "one-for-me", "member": "shinee", "title": "그녀가 헤어졌다 (One For Me)"}, "그녀가헤어졌다oneforme": {"id": "one-for-me", "member": "shinee", "title": "그녀가 헤어졌다 (One For Me)"}, "oneforme": {"id": "one-for-me", "member": "shinee", "title": "그녀가 헤어졌다 (One For Me)"}, "graze": {"id": "graze", "member": "shinee", "title": "화장을 하고 (Graze)"}, "화장을하고graze": {"id": "graze", "member": "shinee", "title": "화장을 하고 (Graze)"}, "화장을하고": {"id": "graze", "member": "shinee", "title": "화장을 하고 (Graze)"}, "마지막선물": {"id": "last-gift", "member": "shinee", "title": "마지막 선물 (Last Gift)"}, "마지막선물lastgift": {"id": "last-gift", "member": "shinee", "title": "마지막 선물 (Last Gift)"}, "lastgift": {"id": "last-gift", "member": "shinee", "title": "마지막 선물 (Last Gift)"}, "내곁에만있어": {"id": "best-place", "member": "shinee", "title": "내 곁에만 있어 (Best Place)"}, "내곁에만있어bestplace": {"id": "best-place", "member": "shinee", "title": "내 곁에만 있어 (Best Place)"}, "bestplace": {"id": "best-place", "member": "shinee", "title": "내 곁에만 있어 (Best Place)"}, "혜야": {"id": "y-si-fuera-ella", "member": "shinee", "title": "혜야 (Y Si Fuera Ella)"}, "ysifueraella": {"id": "y-si-fuera-ella", "member": "shinee", "title": "혜야 (Y Si Fuera Ella)"}, "혜야ysifueraella": {"id": "y-si-fuera-ella", "member": "shinee", "title": "혜야 (Y Si Fuera Ella)"}, "눈을감아보면": {"id": "four-seasons", "member": "shinee", "title": "눈을 감아보면 (Four Seasons)"}, "눈을감아보면fourseasons": {"id": "four-seasons", "member": "shinee", "title": "눈을 감아보면 (Four Seasons)"}, "fourseasons": {"id": "four-seasons", "member": "shinee", "title": "눈을 감아보면 (Four Seasons)"}, "unpluggedremix": {"id": "in-my-room-unplugged-remix", "member": "shinee", "title": "In My Room (Unplugged Remix)"}, "inmyroomunpluggedremix": {"id": "in-my-room-unplugged-remix", "member": "shinee", "title": "In My Room (Unplugged Remix)"}, "아미고amigo": {"id": "amigo", "member": "shinee", "title": "아.미.고 (Amigo)"}, "아미고": {"id": "amigo", "member": "shinee", "title": "아.미.고 (Amigo)"}, "amigo": {"id": "amigo", "member": "shinee", "title": "아.미.고 (Amigo)"}, "foreverornever": {"id": "forever-or-never", "member": "shinee", "title": "Forever or Never"}, "사계한loveshouldgoonpluggedbydjoneshot": {"id": "love-should-go-on-plugged-by-dj-oneshot", "member": "shinee", "title": "사.계.한 (Love Should Go On) (Plugged by DJ Oneshot)"}, "pluggedbydjoneshot": {"id": "love-should-go-on-plugged-by-dj-oneshot", "member": "shinee", "title": "사.계.한 (Love Should Go On) (Plugged by DJ Oneshot)"}, "보디가드": {"id": "bodyguard", "member": "shinee", "title": "보디가드 (Bodyguard)"}, "보디가드bodyguard": {"id": "bodyguard", "member": "shinee", "title": "보디가드 (Bodyguard)"}, "bodyguard": {"id": "bodyguard", "member": "shinee", "title": "보디가드 (Bodyguard)"}, "talktoyou": {"id": "talk-to-you", "member": "shinee", "title": "Talk to You (니가 맘에 들어)"}, "니가맘에들어": {"id": "talk-to-you", "member": "shinee", "title": "Talk to You (니가 맘에 들어)"}, "talktoyou니가맘에들어": {"id": "talk-to-you", "member": "shinee", "title": "Talk to You (니가 맘에 들어)"}, "juliette": {"id": "juliette", "member": "shinee", "title": "Juliette"}, "차라리때려": {"id": "hit-me", "member": "shinee", "title": "Hit Me (차라리 때려)"}, "hitme": {"id": "hit-me", "member": "shinee", "title": "Hit Me (차라리 때려)"}, "hitme차라리때려": {"id": "hit-me", "member": "shinee", "title": "Hit Me (차라리 때려)"}, "seorita": {"id": "se-orita", "member": "shinee", "title": "Señorita (세뇨리따)"}, "seorita세뇨리따": {"id": "se-orita", "member": "shinee", "title": "Señorita (세뇨리따)"}, "세뇨리따": {"id": "se-orita", "member": "shinee", "title": "Señorita (세뇨리따)"}, "pleasedontgo": {"id": "please-don-t-go", "member": "shinee", "title": "Please, Don't Go (잠꼬대)"}, "잠꼬대": {"id": "please-don-t-go", "member": "shinee", "title": "Please, Don't Go (잠꼬대)"}, "pleasedontgo잠꼬대": {"id": "please-don-t-go", "member": "shinee", "title": "Please, Don't Go (잠꼬대)"}, "소년소녀를만나다": {"id": "romeo-juliette", "member": "shinee", "title": "Romeo + Juliette (소년, 소녀를 만나다)"}, "romeojuliette소년소녀를만나다": {"id": "romeo-juliette", "member": "shinee", "title": "Romeo + Juliette (소년, 소녀를 만나다)"}, "romeojuliette": {"id": "romeo-juliette", "member": "shinee", "title": "Romeo + Juliette (소년, 소녀를 만나다)"}, "you": {"id": "y-o-u-year-of-us", "member": "shinee", "title": "Y.O.U. (Year of Us)"}, "yearofus": {"id": "y-o-u-year-of-us", "member": "shinee", "title": "Y.O.U. (Year of Us)"}, "youyearofus": {"id": "y-o-u-year-of-us", "member": "shinee", "title": "Y.O.U. (Year of Us)"}, "ringdingdong": {"id": "ring-ding-dong", "member": "shinee", "title": "Ring Ding Dong"}, "jojo": {"id": "jojo", "member": "shinee", "title": "JoJo"}, "getdown": {"id": "get-down-key-minho-feat-luna", "member": "shinee", "title": "Get Down (Key & Minho feat. Luna)"}, "getdownkeyminhofeatluna": {"id": "get-down-key-minho-feat-luna", "member": "shinee", "title": "Get Down (Key & Minho feat. Luna)"}, "keyminhofeatluna": {"id": "get-down-key-minho-feat-luna", "member": "shinee", "title": "Get Down (Key & Minho feat. Luna)"}, "shineegirl": {"id": "shinee-girl", "member": "shinee", "title": "SHINee Girl"}, "thenameiloved": {"id": "the-name-i-loved", "member": "shinee", "title": "내가 사랑했던 이름 (The Name I Loved)"}, "내가사랑했던이름thenameiloved": {"id": "the-name-i-loved", "member": "shinee", "title": "내가 사랑했던 이름 (The Name I Loved)"}, "내가사랑했던이름": {"id": "the-name-i-loved", "member": "shinee", "title": "내가 사랑했던 이름 (The Name I Loved)"}, "updown": {"id": "up-down", "member": "shinee", "title": "Up & Down"}, "lucifer": {"id": "lucifer", "member": "shinee", "title": "Lucifer"}, "electricheart": {"id": "electric-heart", "member": "shinee", "title": "Electric Heart"}, "ayo": {"id": "a-yo", "member": "shinee", "title": "A-Yo"}, "obsession욕": {"id": "obsession", "member": "shinee", "title": "Obsession (욕)"}, "obsession": {"id": "obsession", "member": "shinee", "title": "Obsession (욕)"}, "화살": {"id": "quasimodo", "member": "shinee", "title": "Quasimodo (화살)"}, "quasimodo화살": {"id": "quasimodo", "member": "shinee", "title": "Quasimodo (화살)"}, "quasimodo": {"id": "quasimodo", "member": "shinee", "title": "Quasimodo (화살)"}, "shoutout": {"id": "shout-out", "member": "shinee", "title": "Shout Out (악)"}, "shoutout악": {"id": "shout-out", "member": "shinee", "title": "Shout Out (악)"}, "wowowow": {"id": "wowowow", "member": "shinee", "title": "Wowowow"}, "yourname": {"id": "your-name", "member": "shinee", "title": "Your Name"}, "life": {"id": "life", "member": "shinee", "title": "Life"}, "readyornot": {"id": "ready-or-not", "member": "shinee", "title": "Ready or Not"}, "lovepain": {"id": "love-pain", "member": "shinee", "title": "Love Pain"}, "lovestillgoeson": {"id": "love-still-goes-on", "member": "shinee", "title": "Love Still Goes On (사.계.후)"}, "lovestillgoeson사계후": {"id": "love-still-goes-on", "member": "shinee", "title": "Love Still Goes On (사.계.후)"}, "사계후": {"id": "love-still-goes-on", "member": "shinee", "title": "Love Still Goes On (사.계.후)"}, "hello": {"id": "hello", "member": "shinee", "title": "Hello"}, "one": {"id": "one", "member": "shinee", "title": "One (하나)"}, "one하나": {"id": "one", "member": "shinee", "title": "One (하나)"}, "하나": {"id": "one", "member": "shinee", "title": "One (하나)"}, "getit": {"id": "get-it", "member": "shinee", "title": "Get It"}, "sherlockcluenote": {"id": "sherlock-clue-note", "member": "shinee", "title": "Sherlock (Clue + Note)"}, "cluenote": {"id": "sherlock-clue-note", "member": "shinee", "title": "Sherlock (Clue + Note)"}, "sherlock": {"id": "sherlock-clue-note", "member": "shinee", "title": "Sherlock (Clue + Note)"}, "clue": {"id": "clue", "member": "shinee", "title": "Clue"}, "note": {"id": "note", "member": "shinee", "title": "Note"}, "alarmclock": {"id": "alarm-clock", "member": "shinee", "title": "Alarm Clock (알람시계)"}, "알람시계": {"id": "alarm-clock", "member": "shinee", "title": "Alarm Clock (알람시계)"}, "alarmclock알람시계": {"id": "alarm-clock", "member": "shinee", "title": "Alarm Clock (알람시계)"}, "thereason": {"id": "the-reason", "member": "shinee", "title": "The Reason"}, "낯선자": {"id": "stranger", "member": "shinee", "title": "Stranger (낯선자)"}, "stranger": {"id": "stranger", "member": "shinee", "title": "Stranger (낯선자)"}, "stranger낯선자": {"id": "stranger", "member": "shinee", "title": "Stranger (낯선자)"}, "honesty": {"id": "honesty", "member": "shinee", "title": "Honesty (늘 그 자리에)"}, "늘그자리에": {"id": "honesty", "member": "shinee", "title": "Honesty (늘 그 자리에)"}, "honesty늘그자리에": {"id": "honesty", "member": "shinee", "title": "Honesty (늘 그 자리에)"}, "spoiler": {"id": "spoiler", "member": "shinee", "title": "Spoiler"}, "dreamgirl": {"id": "dream-girl", "member": "shinee", "title": "Dream Girl"}, "hitchhiking히치하이킹": {"id": "hitchhiking", "member": "shinee", "title": "Hitchhiking (히치하이킹)"}, "hitchhiking": {"id": "hitchhiking", "member": "shinee", "title": "Hitchhiking (히치하이킹)"}, "히치하이킹": {"id": "hitchhiking", "member": "shinee", "title": "Hitchhiking (히치하이킹)"}, "punchdrunklove": {"id": "punch-drunk-love", "member": "shinee", "title": "Punch Drunk Love"}, "girlsgirlsgirls": {"id": "girls-girls-girls", "member": "shinee", "title": "Girls, Girls, Girls"}, "방백": {"id": "aside", "member": "shinee", "title": "Aside (방백)"}, "aside방백": {"id": "aside", "member": "shinee", "title": "Aside (방백)"}, "aside": {"id": "aside", "member": "shinee", "title": "Aside (방백)"}, "beautiful아름다워": {"id": "beautiful", "member": "shinee", "title": "Beautiful (아름다워)"}, "아름다워": {"id": "beautiful", "member": "shinee", "title": "Beautiful (아름다워)"}, "beautiful": {"id": "beautiful", "member": "shinee", "title": "Beautiful (아름다워)"}, "다이너마이트": {"id": "dynamite", "member": "shinee", "title": "Dynamite (다이너마이트)"}, "dynamite": {"id": "dynamite", "member": "shinee", "title": "Dynamite (다이너마이트)"}, "dynamite다이너마이트": {"id": "dynamite", "member": "shinee", "title": "Dynamite (다이너마이트)"}, "runaway": {"id": "runaway", "member": "shinee", "title": "Runaway"}, "nightmare": {"id": "nightmare", "member": "shinee", "title": "Nightmare"}, "whysoserious": {"id": "why-so-serious", "member": "shinee", "title": "Why So Serious?"}, "medusai": {"id": "shine-medusa-i", "member": "shinee", "title": "Shine (Medusa I)"}, "shine": {"id": "shine-medusa-i", "member": "shinee", "title": "Shine (Medusa I)"}, "shinemedusai": {"id": "shine-medusa-i", "member": "shinee", "title": "Shine (Medusa I)"}, "orgel": {"id": "orgel", "member": "shinee", "title": "Orgel (오르골)"}, "오르골": {"id": "orgel", "member": "shinee", "title": "Orgel (오르골)"}, "orgel오르골": {"id": "orgel", "member": "shinee", "title": "Orgel (오르골)"}, "dangerous": {"id": "dangerous-medusa-ii", "member": "shinee", "title": "Dangerous (Medusa II)"}, "medusaii": {"id": "dangerous-medusa-ii", "member": "shinee", "title": "Dangerous (Medusa II)"}, "dangerousmedusaii": {"id": "dangerous-medusa-ii", "member": "shinee", "title": "Dangerous (Medusa II)"}, "likeafire": {"id": "like-a-fire", "member": "shinee", "title": "Like a Fire"}, "excusememiss": {"id": "excuse-me-miss", "member": "shinee", "title": "Excuse Me Miss"}, "evil": {"id": "evil", "member": "shinee", "title": "Evil"}, "떠나지못해": {"id": "sleepless-night", "member": "shinee", "title": "Sleepless Night (떠나지 못해)"}, "sleeplessnight": {"id": "sleepless-night", "member": "shinee", "title": "Sleepless Night (떠나지 못해)"}, "sleeplessnight떠나지못해": {"id": "sleepless-night", "member": "shinee", "title": "Sleepless Night (떠나지 못해)"}, "너와나의거리selene623": {"id": "selene-6-23", "member": "shinee", "title": "너와 나의 거리 (Selene 6.23)"}, "selene623": {"id": "selene-6-23", "member": "shinee", "title": "너와 나의 거리 (Selene 6.23)"}, "너와나의거리": {"id": "selene-6-23", "member": "shinee", "title": "너와 나의 거리 (Selene 6.23)"}, "버리고가betteroff": {"id": "better-off", "member": "shinee", "title": "버리고 가 (Better Off)"}, "betteroff": {"id": "better-off", "member": "shinee", "title": "버리고 가 (Better Off)"}, "버리고가": {"id": "better-off", "member": "shinee", "title": "버리고 가 (Better Off)"}, "everybody": {"id": "everybody", "member": "shinee", "title": "Everybody"}, "symptoms상사병": {"id": "symptoms", "member": "shinee", "title": "Symptoms (상사병)"}, "symptoms": {"id": "symptoms", "member": "shinee", "title": "Symptoms (상사병)"}, "상사병": {"id": "symptoms", "member": "shinee", "title": "Symptoms (상사병)"}, "빗속뉴욕": {"id": "queen-of-new-york", "member": "shinee", "title": "Queen of New York (빗 속 뉴욕)"}, "queenofnewyork": {"id": "queen-of-new-york", "member": "shinee", "title": "Queen of New York (빗 속 뉴욕)"}, "queenofnewyork빗속뉴욕": {"id": "queen-of-new-york", "member": "shinee", "title": "Queen of New York (빗 속 뉴욕)"}, "1분만": {"id": "one-minute-back-1", "member": "shinee", "title": "One Minute Back (1분만)"}, "oneminuteback1분만": {"id": "one-minute-back-1", "member": "shinee", "title": "One Minute Back (1분만)"}, "oneminuteback": {"id": "one-minute-back-1", "member": "shinee", "title": "One Minute Back (1분만)"}, "destination": {"id": "destination", "member": "shinee", "title": "Destination"}, "closethedoor닫아줘": {"id": "close-the-door", "member": "shinee", "title": "Close the Door (닫아줘)"}, "닫아줘": {"id": "close-the-door", "member": "shinee", "title": "Close the Door (닫아줘)"}, "closethedoor": {"id": "close-the-door", "member": "shinee", "title": "Close the Door (닫아줘)"}, "colorful": {"id": "colorful", "member": "shinee", "title": "Colorful"}, "oddeye": {"id": "odd-eye", "member": "shinee", "title": "Odd Eye"}, "lovesick": {"id": "love-sick", "member": "shinee", "title": "Love Sick"}, "view": {"id": "view", "member": "shinee", "title": "View"}, "romance": {"id": "romance", "member": "shinee", "title": "Romance"}, "trigger": {"id": "trigger", "member": "shinee", "title": "Trigger"}, "이별의길": {"id": "farewell-my-love", "member": "shinee", "title": "Farewell My Love (이별의 길)"}, "farewellmylove": {"id": "farewell-my-love", "member": "shinee", "title": "Farewell My Love (이별의 길)"}, "farewellmylove이별의길": {"id": "farewell-my-love", "member": "shinee", "title": "Farewell My Love (이별의 길)"}, "너의노래가되어": {"id": "an-ode-to-you", "member": "shinee", "title": "An Ode to You (너의 노래가 되어)"}, "anodetoyou너의노래가되어": {"id": "an-ode-to-you", "member": "shinee", "title": "An Ode to You (너의 노래가 되어)"}, "anodetoyou": {"id": "an-ode-to-you", "member": "shinee", "title": "An Ode to You (너의 노래가 되어)"}, "alive": {"id": "alive", "member": "shinee", "title": "Alive"}, "woofwoof": {"id": "woof-woof", "member": "shinee", "title": "Woof Woof"}, "blackhole": {"id": "black-hole", "member": "shinee", "title": "Black Hole"}, "재연": {"id": "an-encore", "member": "shinee", "title": "An Encore (재연)"}, "anencore": {"id": "an-encore", "member": "shinee", "title": "An Encore (재연)"}, "anencore재연": {"id": "an-encore", "member": "shinee", "title": "An Encore (재연)"}, "marriedtothemusic": {"id": "married-to-the-music", "member": "shinee", "title": "Married to the Music"}, "savior": {"id": "savior", "member": "shinee", "title": "Savior"}, "holdyou": {"id": "hold-you", "member": "shinee", "title": "Hold You"}, "chocolate": {"id": "chocolate", "member": "shinee", "title": "Chocolate"}, "prism": {"id": "prism", "member": "shinee", "title": "Prism"}, "1of1": {"id": "1-of-1", "member": "shinee", "title": "1 of 1"}, "feelgood": {"id": "feel-good", "member": "shinee", "title": "Feel Good"}, "dontletmego": {"id": "don-t-let-me-go", "member": "shinee", "title": "Don't Let Me Go (투명우산)"}, "dontletmego투명우산": {"id": "don-t-let-me-go", "member": "shinee", "title": "Don't Let Me Go (투명우산)"}, "투명우산": {"id": "don-t-let-me-go", "member": "shinee", "title": "Don't Let Me Go (투명우산)"}, "lipstick": {"id": "lipstick", "member": "shinee", "title": "Lipstick"}, "dontstop": {"id": "don-t-stop", "member": "shinee", "title": "Don't Stop"}, "shift": {"id": "shift", "member": "shinee", "title": "Shift"}, "uneedme": {"id": "u-need-me", "member": "shinee", "title": "U Need Me"}, "soamazing": {"id": "so-amazing", "member": "shinee", "title": "So Amazing"}, "tellmewhattodo": {"id": "tell-me-what-to-do", "member": "shinee", "title": "Tell Me What to Do"}, "wishuponastar": {"id": "wish-upon-a-star", "member": "shinee", "title": "Wish Upon a Star (별빛 바램)"}, "별빛바램": {"id": "wish-upon-a-star", "member": "shinee", "title": "Wish Upon a Star (별빛 바램)"}, "wishuponastar별빛바램": {"id": "wish-upon-a-star", "member": "shinee", "title": "Wish Upon a Star (별빛 바램)"}, "beautifullife": {"id": "beautiful-life", "member": "shinee", "title": "Beautiful Life (한마디)"}, "beautifullife한마디": {"id": "beautiful-life", "member": "shinee", "title": "Beautiful Life (한마디)"}, "한마디": {"id": "beautiful-life", "member": "shinee", "title": "Beautiful Life (한마디)"}, "rescue": {"id": "rescue", "member": "shinee", "title": "Rescue"}, "ifyouloveher": {"id": "if-you-love-her", "member": "shinee", "title": "If You Love Her"}, "alldayallnight": {"id": "all-day-all-night", "member": "shinee", "title": "All Day All Night"}, "goodevening": {"id": "good-evening", "member": "shinee", "title": "Good Evening (데리러 가)"}, "goodevening데리러가": {"id": "good-evening", "member": "shinee", "title": "Good Evening (데리러 가)"}, "데리러가": {"id": "good-evening", "member": "shinee", "title": "Good Evening (데리러 가)"}, "undercover": {"id": "undercover", "member": "shinee", "title": "Undercover"}, "jump": {"id": "jump", "member": "shinee", "title": "Jump"}, "안녕": {"id": "you-i", "member": "shinee", "title": "You & I (안녕)"}, "youi": {"id": "you-i", "member": "shinee", "title": "You & I (안녕)"}, "youi안녕": {"id": "you-i", "member": "shinee", "title": "You & I (안녕)"}, "iwantyou": {"id": "i-want-you", "member": "shinee", "title": "I Want You"}, "chemistry": {"id": "chemistry", "member": "shinee", "title": "Chemistry"}, "electric": {"id": "electric", "member": "shinee", "title": "Electric"}, "drive": {"id": "drive", "member": "shinee", "title": "Drive"}, "whowaitsforlove": {"id": "who-waits-for-love", "member": "shinee", "title": "Who Waits for Love (독감)"}, "whowaitsforlove독감": {"id": "who-waits-for-love", "member": "shinee", "title": "Who Waits for Love (독감)"}, "독감": {"id": "who-waits-for-love", "member": "shinee", "title": "Who Waits for Love (독감)"}, "ourpage": {"id": "our-page", "member": "shinee", "title": "Our Page (네가 남겨둔 말)"}, "네가남겨둔말": {"id": "our-page", "member": "shinee", "title": "Our Page (네가 남겨둔 말)"}, "ourpage네가남겨둔말": {"id": "our-page", "member": "shinee", "title": "Our Page (네가 남겨둔 말)"}, "tonight": {"id": "tonight", "member": "shinee", "title": "Tonight"}, "retro": {"id": "retro", "member": "shinee", "title": "Retro"}, "isay": {"id": "i-say", "member": "shinee", "title": "I Say"}, "lockyoudown": {"id": "lock-you-down", "member": "shinee", "title": "Lock You Down"}, "countless셀수없는": {"id": "countless", "member": "shinee", "title": "Countless (셀 수 없는)"}, "셀수없는": {"id": "countless", "member": "shinee", "title": "Countless (셀 수 없는)"}, "countless": {"id": "countless", "member": "shinee", "title": "Countless (셀 수 없는)"}, "dontcallme": {"id": "don-t-call-me", "member": "shinee", "title": "Don't Call Me"}, "heartattack": {"id": "heart-attack", "member": "shinee", "title": "Heart Attack"}, "marryyou": {"id": "marry-you", "member": "shinee", "title": "Marry You"}, "cde": {"id": "c-de", "member": "shinee", "title": "CØDE"}, "ireallywantyou": {"id": "i-really-want-you", "member": "shinee", "title": "I Really Want You"}, "kisskiss": {"id": "kiss-kiss", "member": "shinee", "title": "Kiss Kiss"}, "bodyrhythm": {"id": "body-rhythm", "member": "shinee", "title": "Body Rhythm"}, "attention": {"id": "attention", "member": "shinee", "title": "Attention"}, "빈칸": {"id": "kind", "member": "shinee", "title": "Kind (빈칸)"}, "kind빈칸": {"id": "kind", "member": "shinee", "title": "Kind (빈칸)"}, "kind": {"id": "kind", "member": "shinee", "title": "Kind (빈칸)"}, "atlantis": {"id": "atlantis", "member": "shinee", "title": "Atlantis"}, "area같은자리": {"id": "area", "member": "shinee", "title": "Area (같은 자리)"}, "area": {"id": "area", "member": "shinee", "title": "Area (같은 자리)"}, "같은자리": {"id": "area", "member": "shinee", "title": "Area (같은 자리)"}, "daysandyears": {"id": "days-and-years", "member": "shinee", "title": "Days and Years"}, "thefeeling": {"id": "the-feeling", "member": "shinee", "title": "The Feeling"}, "hard": {"id": "hard", "member": "shinee", "title": "HARD"}, "juice": {"id": "juice", "member": "shinee", "title": "JUICE"}, "10x": {"id": "10x", "member": "shinee", "title": "10X"}, "satellite": {"id": "satellite", "member": "shinee", "title": "Satellite"}, "identity": {"id": "identity", "member": "shinee", "title": "Identity"}, "likeit": {"id": "like-it", "member": "shinee", "title": "Like It"}, "sweetmisery": {"id": "sweet-misery", "member": "shinee", "title": "Sweet Misery"}, "insomnia": {"id": "insomnia", "member": "shinee", "title": "Insomnia (불면증)"}, "불면증": {"id": "insomnia", "member": "shinee", "title": "Insomnia (불면증)"}, "insomnia불면증": {"id": "insomnia", "member": "shinee", "title": "Insomnia (불면증)"}, "gravity": {"id": "gravity", "member": "shinee", "title": "Gravity"}, "poetartist": {"id": "poet-artist", "member": "shinee", "title": "Poet | Artist"}, "starlight": {"id": "starlight", "member": "shinee", "title": "Starlight"}, "atmos": {"id": "atmos", "member": "shinee", "title": "Atmos"}, "hours": {"id": "hours", "member": "shinee", "title": "Hours"}, "possibility": {"id": "possibility", "member": "shinee", "title": "Possibility"}, "antibeliever": {"id": "anti-believer", "member": "shinee", "title": "Anti Believer"}, "stillraining소나기": {"id": "still-raining", "member": "shinee", "title": "Still Raining (소나기)"}, "stillraining": {"id": "still-raining", "member": "shinee", "title": "Still Raining (소나기)"}, "소나기": {"id": "still-raining", "member": "shinee", "title": "Still Raining (소나기)"}, "thousandmilesaway": {"id": "thousand-miles-away", "member": "shinee", "title": "Thousand Miles Away"}, "replay君は僕のeverything": {"id": "replay-everything", "member": "shinee", "title": "Replay -君は僕のeverything-"}, "jpver": {"id": "hello-jp-ver", "member": "shinee", "title": "Hello (JP Ver.)"}, "hellojpver": {"id": "hello-jp-ver", "member": "shinee", "title": "Hello (JP Ver.)"}, "juliettejpver": {"id": "juliette-jp-ver", "member": "shinee", "title": "Juliette (JP Ver.)"}, "kisskisskiss": {"id": "kiss-kiss-kiss", "member": "shinee", "title": "Kiss Kiss Kiss"}, "luciferjpver": {"id": "lucifer-jp-ver", "member": "shinee", "title": "Lucifer (JP Ver.)"}, "lovelikeoxygenjpver": {"id": "love-like-oxygen-jp-ver", "member": "shinee", "title": "Love Like Oxygen (JP Ver.)"}, "amigojpver": {"id": "amigo-jp-ver", "member": "shinee", "title": "Amigo (JP Ver.)"}, "better": {"id": "better", "member": "shinee", "title": "Better"}, "toyourheart": {"id": "to-your-heart", "member": "shinee", "title": "To Your Heart"}, "alwayslove": {"id": "always-love", "member": "shinee", "title": "Always Love"}, "start": {"id": "start", "member": "shinee", "title": "Start"}, "theshineeworldjpver": {"id": "the-shinee-world-jp-ver", "member": "shinee", "title": "The SHINee World (JP Ver.)"}, "seesaw": {"id": "seesaw", "member": "shinee", "title": "Seesaw"}, "sherlockjpver": {"id": "sherlock-jp-ver", "member": "shinee", "title": "Sherlock (JP Ver.)"}, "keepingloveagain": {"id": "keeping-love-again", "member": "shinee", "title": "Keeping Love Again"}, "dazzlinggirl": {"id": "dazzling-girl", "member": "shinee", "title": "Dazzling Girl"}, "runwithme": {"id": "run-with-me", "member": "shinee", "title": "Run with Me"}, "bodyguardjprearrangedver": {"id": "bodyguard-jp-rearranged-ver", "member": "shinee", "title": "Bodyguard (JP Rearranged Ver.)"}, "jprearrangedver": {"id": "bodyguard-jp-rearranged-ver", "member": "shinee", "title": "Bodyguard (JP Rearranged Ver.)"}, "1000年ずっとそばにいて": {"id": "1000", "member": "shinee", "title": "1000年、ずっとそばにいて…"}, "kimigairusekai": {"id": "kimi-ga-iru-sekai", "member": "shinee", "title": "君がいる世界 (Kimi ga Iru Sekai)"}, "君がいる世界kimigairusekai": {"id": "kimi-ga-iru-sekai", "member": "shinee", "title": "君がいる世界 (Kimi ga Iru Sekai)"}, "君がいる世界": {"id": "kimi-ga-iru-sekai", "member": "shinee", "title": "君がいる世界 (Kimi ga Iru Sekai)"}, "fire": {"id": "fire", "member": "shinee", "title": "Fire"}, "moonriverwaltz": {"id": "moon-river-waltz", "member": "shinee", "title": "Moon River Waltz"}, "password": {"id": "password", "member": "shinee", "title": "Password"}, "breakingnews": {"id": "breaking-news", "member": "shinee", "title": "Breaking News"}, "kissyo": {"id": "kiss-yo", "member": "shinee", "title": "Kiss Yo"}, "burningup": {"id": "burning-up", "member": "shinee", "title": "Burning Up!"}, "imwithyou": {"id": "i-m-with-you", "member": "shinee", "title": "I'm with You"}, "boysmeetu": {"id": "boys-meet-u", "member": "shinee", "title": "Boys Meet U"}, "dreamgirljpver": {"id": "dream-girl-jp-ver", "member": "shinee", "title": "Dream Girl (JP Ver.)"}, "sunnydayhero": {"id": "sunny-day-hero", "member": "shinee", "title": "Sunny Day Hero"}, "321": {"id": "3-2-1", "member": "shinee", "title": "3 2 1"}, "everybodyjpver": {"id": "everybody-jp-ver", "member": "shinee", "title": "Everybody (JP Ver.)"}, "colorsoftheseason": {"id": "colors-of-the-season", "member": "shinee", "title": "Colors of the Season"}, "luckystar": {"id": "lucky-star", "member": "shinee", "title": "Lucky Star"}, "bounce": {"id": "bounce", "member": "shinee", "title": "Bounce"}, "downtownbaby": {"id": "downtown-baby", "member": "shinee", "title": "Downtown Baby"}, "picasso": {"id": "picasso", "member": "shinee", "title": "Picasso"}, "365": {"id": "365", "member": "shinee", "title": "365"}, "perfect10": {"id": "perfect-10", "member": "shinee", "title": "Perfect 10"}, "yournumber": {"id": "your-number", "member": "shinee", "title": "Your Number"}, "love": {"id": "love", "member": "shinee", "title": "Love"}, "singyoursong": {"id": "sing-your-song", "member": "shinee", "title": "Sing Your Song"}, "goodgoodfeeling": {"id": "good-good-feeling", "member": "shinee", "title": "Good Good Feeling"}, "ddd": {"id": "d-d-d", "member": "shinee", "title": "D×D×D"}, "wishfulthinking": {"id": "wishful-thinking", "member": "shinee", "title": "Wishful Thinking"}, "wanted": {"id": "wanted", "member": "shinee", "title": "Wanted"}, "boyswillbeboys": {"id": "boys-will-be-boys", "member": "shinee", "title": "Boys Will Be Boys"}, "viewjpver": {"id": "view-jp-ver", "member": "shinee", "title": "View (JP Ver.)"}, "photograph": {"id": "photograph", "member": "shinee", "title": "Photograph"}, "sweetsurprise": {"id": "sweet-surprise", "member": "shinee", "title": "Sweet Surprise"}, "moondrop": {"id": "moon-drop", "member": "shinee", "title": "Moon Drop"}, "君のせいで": {"id": "kimi-no-seide", "member": "shinee", "title": "君のせいで (Kimi no Seide)"}, "君のせいでkiminoseide": {"id": "kimi-no-seide", "member": "shinee", "title": "君のせいで (Kimi no Seide)"}, "kiminoseide": {"id": "kimi-no-seide", "member": "shinee", "title": "君のせいで (Kimi no Seide)"}, "nothingtolose": {"id": "nothing-to-lose", "member": "shinee", "title": "Nothing to Lose"}, "winterwonderland": {"id": "winter-wonderland", "member": "shinee", "title": "Winter Wonderland"}, "melody": {"id": "melody", "member": "shinee", "title": "Melody"}, "gentleman": {"id": "gentleman", "member": "shinee", "title": "Gentleman"}, "mrrightguy": {"id": "mr-right-guy", "member": "shinee", "title": "Mr. Right Guy"}, "aboab": {"id": "aboab", "member": "shinee", "title": "ABOAB"}, "domeright": {"id": "do-me-right", "member": "shinee", "title": "Do Me Right"}, "becomeundone": {"id": "become-undone", "member": "shinee", "title": "Become Undone"}, "getthetreasure": {"id": "get-the-treasure", "member": "shinee", "title": "Get The Treasure"}, "1of1jpver": {"id": "1-of-1-jp-ver", "member": "shinee", "title": "1 of 1 (JP Ver.)"}, "diamondsky": {"id": "diamond-sky", "member": "shinee", "title": "Diamond Sky"}, "fromnowon": {"id": "from-now-on", "member": "shinee", "title": "From Now On"}, "everytime": {"id": "every-time", "member": "shinee", "title": "Every Time"}, "tellmeyourname": {"id": "tell-me-your-name", "member": "shinee", "title": "Tell Me Your Name"}, "marriedtothemusicjpver": {"id": "married-to-the-music-jp-ver", "member": "shinee", "title": "Married to the Music (JP Ver.)"}, "sunnyside": {"id": "sunny-side", "member": "shinee", "title": "Sunny Side"}, "goodeveningjpver": {"id": "good-evening-jp-ver", "member": "shinee", "title": "Good Evening (JP Ver.)"}, "iwantyoujpver": {"id": "i-want-you-jp-ver", "member": "shinee", "title": "I Want You (JP Ver.)"}, "superstar": {"id": "superstar", "member": "shinee", "title": "Superstar"}, "closer": {"id": "closer", "member": "shinee", "title": "Closer"}, "dontcallmejpver": {"id": "don-t-call-me-jp-ver", "member": "shinee", "title": "Don't Call Me (JP Ver.)"}, "seasons": {"id": "seasons", "member": "shinee", "title": "Seasons"}, "밤과별의노래": {"id": "starry-night", "member": "onew", "title": "Starry Night (밤과 별의 노래)"}, "starrynight": {"id": "starry-night", "member": "onew", "title": "Starry Night (밤과 별의 노래)"}, "starrynight밤과별의노래": {"id": "starry-night", "member": "onew", "title": "Starry Night (밤과 별의 노래)"}, "수면제": {"id": "lullaby", "member": "onew", "title": "Lullaby (수면제)"}, "lullaby": {"id": "lullaby", "member": "onew", "title": "Lullaby (수면제)"}, "lullaby수면제": {"id": "lullaby", "member": "onew", "title": "Lullaby (수면제)"}, "blue": {"id": "blue", "member": "onew", "title": "Blue"}, "yourscent거리마다": {"id": "your-scent", "member": "onew", "title": "Your Scent (거리마다)"}, "yourscent": {"id": "your-scent", "member": "onew", "title": "Your Scent (거리마다)"}, "거리마다": {"id": "your-scent", "member": "onew", "title": "Your Scent (거리마다)"}, "동네": {"id": "under-the-starlight", "member": "onew", "title": "Under the Starlight (동네)"}, "underthestarlight동네": {"id": "under-the-starlight", "member": "onew", "title": "Under the Starlight (동네)"}, "underthestarlight": {"id": "under-the-starlight", "member": "onew", "title": "Under the Starlight (동네)"}, "어떤사이": {"id": "sign", "member": "onew", "title": "Sign (어떤 사이)"}, "sign어떤사이": {"id": "sign", "member": "onew", "title": "Sign (어떤 사이)"}, "sign": {"id": "sign", "member": "onew", "title": "Sign (어떤 사이)"}, "사랑이었을까": {"id": "illusion", "member": "onew", "title": "Illusion (사랑이었을까)"}, "illusion": {"id": "illusion", "member": "onew", "title": "Illusion (사랑이었을까)"}, "illusion사랑이었을까": {"id": "illusion", "member": "onew", "title": "Illusion (사랑이었을까)"}, "온유하게해요": {"id": "shine-on-you", "member": "onew", "title": "Shine on You (온유하게 해요)"}, "shineonyou": {"id": "shine-on-you", "member": "onew", "title": "Shine on You (온유하게 해요)"}, "shineonyou온유하게해요": {"id": "shine-on-you", "member": "onew", "title": "Shine on You (온유하게 해요)"}, "또각또각": {"id": "timepiece", "member": "onew", "title": "Timepiece (또각또각)"}, "timepiece또각또각": {"id": "timepiece", "member": "onew", "title": "Timepiece (또각또각)"}, "timepiece": {"id": "timepiece", "member": "onew", "title": "Timepiece (또각또각)"}, "way": {"id": "way", "member": "onew", "title": "Way (별 하나)"}, "way별하나": {"id": "way", "member": "onew", "title": "Way (별 하나)"}, "별하나": {"id": "way", "member": "onew", "title": "Way (별 하나)"}, "dice": {"id": "dice", "member": "onew", "title": "Dice"}, "sunshine": {"id": "sunshine", "member": "onew", "title": "Sunshine"}, "ontheway": {"id": "on-the-way", "member": "onew", "title": "On the Way"}, "lovephobia": {"id": "love-phobia", "member": "onew", "title": "Love Phobia"}, "yeowoobi": {"id": "yeowoobi", "member": "onew", "title": "Yeowoobi (여우비)"}, "yeowoobi여우비": {"id": "yeowoobi", "member": "onew", "title": "Yeowoobi (여우비)"}, "여우비": {"id": "yeowoobi", "member": "onew", "title": "Yeowoobi (여우비)"}, "inthewhale": {"id": "in-the-whale", "member": "onew", "title": "In the Whale"}, "everything": {"id": "everything", "member": "onew", "title": "Everything"}, "kirakira": {"id": "kirakira", "member": "onew", "title": "Kirakira (キラキラ)"}, "キラキラ": {"id": "kirakira", "member": "onew", "title": "Kirakira (キラキラ)"}, "kirakiraキラキラ": {"id": "kirakira", "member": "onew", "title": "Kirakira (キラキラ)"}, "uroko": {"id": "uroko", "member": "onew", "title": "Uroko (鱗(うろこ))"}, "鱗うろこ": {"id": "uroko", "member": "onew", "title": "Uroko (鱗(うろこ))"}, "uroko鱗うろこ": {"id": "uroko", "member": "onew", "title": "Uroko (鱗(うろこ))"}, "やさしいキスをして": {"id": "yasashii-kiss-o-shite", "member": "onew", "title": "Yasashii Kiss o Shite (やさしいキスをして)"}, "yasashiikissoshiteやさしいキスをして": {"id": "yasashii-kiss-o-shite", "member": "onew", "title": "Yasashii Kiss o Shite (やさしいキスをして)"}, "yasashiikissoshite": {"id": "yasashii-kiss-o-shite", "member": "onew", "title": "Yasashii Kiss o Shite (やさしいキスをして)"}, "yoakenosekai": {"id": "yoake-no-sekai", "member": "onew", "title": "Yoake no Sekai (夜明けの世界)"}, "yoakenosekai夜明けの世界": {"id": "yoake-no-sekai", "member": "onew", "title": "Yoake no Sekai (夜明けの世界)"}, "夜明けの世界": {"id": "yoake-no-sekai", "member": "onew", "title": "Yoake no Sekai (夜明けの世界)"}, "osokuokitaasani遅く起きた朝に": {"id": "osoku-okita-asa-ni", "member": "onew", "title": "Osoku Okita Asa ni (遅く起きた朝に)"}, "osokuokitaasani": {"id": "osoku-okita-asa-ni", "member": "onew", "title": "Osoku Okita Asa ni (遅く起きた朝に)"}, "遅く起きた朝に": {"id": "osoku-okita-asa-ni", "member": "onew", "title": "Osoku Okita Asa ni (遅く起きた朝に)"}, "lifeis": {"id": "life-is", "member": "onew", "title": "Life Is..."}, "beauty": {"id": "beauty", "member": "onew", "title": "Beauty"}, "lighthouse": {"id": "lighthouse", "member": "onew", "title": "Lighthouse"}, "lifegoeson": {"id": "life-goes-on", "member": "onew", "title": "Life Goes On"}, "dancewholeday": {"id": "dance-whole-day", "member": "onew", "title": "Dance Whole Day"}, "circle": {"id": "o-circle", "member": "onew", "title": "O (Circle)"}, "ocircle": {"id": "o-circle", "member": "onew", "title": "O (Circle)"}, "cough": {"id": "cough", "member": "onew", "title": "Cough (환절기)"}, "환절기": {"id": "cough", "member": "onew", "title": "Cough (환절기)"}, "cough환절기": {"id": "cough", "member": "onew", "title": "Cough (환절기)"}, "rainonme우중산책": {"id": "rain-on-me", "member": "onew", "title": "Rain On Me (우중산책)"}, "우중산책": {"id": "rain-on-me", "member": "onew", "title": "Rain On Me (우중산책)"}, "rainonme": {"id": "rain-on-me", "member": "onew", "title": "Rain On Me (우중산책)"}, "caramel": {"id": "caramel-feat-giriboy", "member": "onew", "title": "Caramel (feat. GIRIBOY)"}, "featgiriboy": {"id": "caramel-feat-giriboy", "member": "onew", "title": "Caramel (feat. GIRIBOY)"}, "caramelfeatgiriboy": {"id": "caramel-feat-giriboy", "member": "onew", "title": "Caramel (feat. GIRIBOY)"}, "anywhere": {"id": "anywhere", "member": "onew", "title": "Anywhere"}, "paradise": {"id": "paradise", "member": "onew", "title": "Paradise"}, "expectations": {"id": "expectations", "member": "onew", "title": "Expectations"}, "noparachute": {"id": "no-parachute", "member": "onew", "title": "No Parachute"}, "walkwithyou": {"id": "walk-with-you", "member": "onew", "title": "Walk With You (기억을 걷다)"}, "기억을걷다": {"id": "walk-with-you", "member": "onew", "title": "Walk With You (기억을 걷다)"}, "walkwithyou기억을걷다": {"id": "walk-with-you", "member": "onew", "title": "Walk With You (기억을 걷다)"}, "always": {"id": "always", "member": "onew", "title": "Always (보통의 밤)"}, "보통의밤": {"id": "always", "member": "onew", "title": "Always (보통의 밤)"}, "always보통의밤": {"id": "always", "member": "onew", "title": "Always (보통의 밤)"}, "inspiration": {"id": "inspiration", "member": "onew", "title": "Inspiration"}, "knockonmydoor": {"id": "knock-on-my-door", "member": "onew", "title": "Knock On My Door"}, "december32days": {"id": "december-32-days", "member": "onew", "title": "December 32 days"}, "월화수목금토일": {"id": "all-day", "member": "onew", "title": "All Day (월화수목금토일)"}, "allday월화수목금토일": {"id": "all-day", "member": "onew", "title": "All Day (월화수목금토일)"}, "allday": {"id": "all-day", "member": "onew", "title": "All Day (월화수목금토일)"}, "beatdrum매력": {"id": "beat-drum", "member": "onew", "title": "Beat Drum (매력)"}, "beatdrum": {"id": "beat-drum", "member": "onew", "title": "Beat Drum (매력)"}, "매력": {"id": "beat-drum", "member": "onew", "title": "Beat Drum (매력)"}, "hola": {"id": "hola", "member": "onew", "title": "Hola!"}, "마에스트로": {"id": "maestro", "member": "onew", "title": "MAESTRO (마에스트로)"}, "maestro": {"id": "maestro", "member": "onew", "title": "MAESTRO (마에스트로)"}, "maestro마에스트로": {"id": "maestro", "member": "onew", "title": "MAESTRO (마에스트로)"}, "shapeofmyheart": {"id": "shape-of-my-heart", "member": "onew", "title": "Shape of My Heart"}, "focus": {"id": "focus", "member": "onew", "title": "Focus"}, "만세": {"id": "yay", "member": "onew", "title": "Yay (만세)"}, "yay": {"id": "yay", "member": "onew", "title": "Yay (만세)"}, "yay만세": {"id": "yay", "member": "onew", "title": "Yay (만세)"}, "winner": {"id": "winner", "member": "onew", "title": "Winner"}, "promiseyou": {"id": "promise-you", "member": "onew", "title": "Promise You"}, "boy소년": {"id": "boy", "member": "onew", "title": "Boy (소년)"}, "boy": {"id": "boy", "member": "onew", "title": "Boy (소년)"}, "소년": {"id": "boy", "member": "onew", "title": "Boy (소년)"}, "번져": {"id": "gradation", "member": "onew", "title": "Gradation (번져)"}, "gradation": {"id": "gradation", "member": "onew", "title": "Gradation (번져)"}, "gradation번져": {"id": "gradation", "member": "onew", "title": "Gradation (번져)"}, "conversation": {"id": "conversation", "member": "onew", "title": "Conversation"}, "mad": {"id": "mad", "member": "onew", "title": "Mad"}, "confidence": {"id": "confidence", "member": "onew", "title": "Confidence"}, "silky": {"id": "silky", "member": "onew", "title": "Silky"}, "caffeine": {"id": "caffeine", "member": "onew", "title": "Caffeine"}, "marshmallow": {"id": "marshmallow", "member": "onew", "title": "Marshmallow"}, "animals": {"id": "animals", "member": "onew", "title": "Animals"}, "오래ok": {"id": "oreo-cake-ok", "member": "onew", "title": "Oreo Cake (오래 OKㅋ)"}, "oreocake오래ok": {"id": "oreo-cake-ok", "member": "onew", "title": "Oreo Cake (오래 OKㅋ)"}, "oreocake": {"id": "oreo-cake-ok", "member": "onew", "title": "Oreo Cake (오래 OKㅋ)"}, "faraway": {"id": "far-away", "member": "onew", "title": "Far Away"}, "percent": {"id": "percent", "member": "onew", "title": "Percent (%)"}, "epilogue에필로그": {"id": "epilogue", "member": "onew", "title": "Epilogue (에필로그)"}, "epilogue": {"id": "epilogue", "member": "onew", "title": "Epilogue (에필로그)"}, "에필로그": {"id": "epilogue", "member": "onew", "title": "Epilogue (에필로그)"}, "happybirthday": {"id": "happy-birthday", "member": "onew", "title": "Happy Birthday"}, "kimihana": {"id": "kimi-hana", "member": "onew", "title": "KIMI=HANA"}, "花のように": {"id": "hana-no-yoni", "member": "onew", "title": "Hana no Yoni (花のように)"}, "hananoyoni花のように": {"id": "hana-no-yoni", "member": "onew", "title": "Hana no Yoni (花のように)"}, "hananoyoni": {"id": "hana-no-yoni", "member": "onew", "title": "Hana no Yoni (花のように)"}, "lily": {"id": "lily", "member": "onew", "title": "Lily"}, "beautifulsnowdrop": {"id": "beautiful-snowdrop", "member": "onew", "title": "Beautiful Snowdrop"}, "causeibelieveinyourlove": {"id": "cause-i-believe-in-your-love", "member": "onew", "title": "'Cause I believe in your love"}, "dotdotdot": {"id": "dot-dot-dot", "member": "onew", "title": "Dot Dot Dot (...)"}, "toughlove": {"id": "tough-love", "member": "onew", "title": "Tough Love"}, "flexonme": {"id": "flex-on-me", "member": "onew", "title": "Flex on Me"}, "lie": {"id": "lie", "member": "onew", "title": "Lie"}, "xohwhy": {"id": "x-oh-why", "member": "onew", "title": "X, Oh Why?"}, "kakera運命のピース": {"id": "kakera", "member": "onew", "title": "KAKERA -運命のピース-"}, "tocktalk": {"id": "tock-talk", "member": "onew", "title": "Tock-Talk"}, "springrain": {"id": "spring-rain", "member": "onew", "title": "Spring Rain"}, "明日への手紙": {"id": "song", "member": "onew", "title": "明日への手紙"}, "エイリアンズ": {"id": "song-2", "member": "onew", "title": "エイリアンズ"}, "mindgameswithyuju": {"id": "mind-games-with-yuju", "member": "onew", "title": "Mind Games (with Yuju)"}, "mindgames": {"id": "mind-games-with-yuju", "member": "onew", "title": "Mind Games (with Yuju)"}, "withyuju": {"id": "mind-games-with-yuju", "member": "onew", "title": "Mind Games (with Yuju)"}, "tictactoe": {"id": "tic-tac-toe-with-zico", "member": "onew", "title": "Tic Tac Toe (with Zico)"}, "withzico": {"id": "tic-tac-toe-with-zico", "member": "onew", "title": "Tic Tac Toe (with Zico)"}, "tictactoewithzico": {"id": "tic-tac-toe-with-zico", "member": "onew", "title": "Tic Tac Toe (with Zico)"}, "착각": {"id": "illusion-2", "member": "onew", "title": "Illusion (착각)"}, "illusion착각": {"id": "illusion-2", "member": "onew", "title": "Illusion (착각)"}, "djboo데자부": {"id": "d-j-boo", "member": "jonghyun", "title": "Déjà-Boo (데자-부)"}, "djboo": {"id": "d-j-boo", "member": "jonghyun", "title": "Déjà-Boo (데자-부)"}, "데자부": {"id": "d-j-boo", "member": "jonghyun", "title": "Déjà-Boo (데자-부)"}, "crazy": {"id": "crazy-guilty-pleasure", "member": "jonghyun", "title": "Crazy (Guilty Pleasure)"}, "crazyguiltypleasure": {"id": "crazy-guilty-pleasure", "member": "jonghyun", "title": "Crazy (Guilty Pleasure)"}, "guiltypleasure": {"id": "crazy-guilty-pleasure", "member": "jonghyun", "title": "Crazy (Guilty Pleasure)"}, "할렐루야": {"id": "hallelujah", "member": "jonghyun", "title": "Hallelujah (할렐루야)"}, "hallelujah": {"id": "hallelujah", "member": "jonghyun", "title": "Hallelujah (할렐루야)"}, "hallelujah할렐루야": {"id": "hallelujah", "member": "jonghyun", "title": "Hallelujah (할렐루야)"}, "lovebelt": {"id": "love-belt-feat-younha", "member": "jonghyun", "title": "Love Belt (feat. Younha)"}, "featyounha": {"id": "love-belt-feat-younha", "member": "jonghyun", "title": "Love Belt (feat. Younha)"}, "lovebeltfeatyounha": {"id": "love-belt-feat-younha", "member": "jonghyun", "title": "Love Belt (feat. Younha)"}, "neon": {"id": "neon", "member": "jonghyun", "title": "NEON"}, "monodrama": {"id": "mono-drama", "member": "jonghyun", "title": "Mono-Drama (일인극)"}, "monodrama일인극": {"id": "mono-drama", "member": "jonghyun", "title": "Mono-Drama (일인극)"}, "일인극": {"id": "mono-drama", "member": "jonghyun", "title": "Mono-Drama (일인극)"}, "beautifultonight시간이늦었어": {"id": "beautiful-tonight", "member": "jonghyun", "title": "Beautiful Tonight (시간이 늦었어)"}, "beautifultonight": {"id": "beautiful-tonight", "member": "jonghyun", "title": "Beautiful Tonight (시간이 늦었어)"}, "시간이늦었어": {"id": "beautiful-tonight", "member": "jonghyun", "title": "Beautiful Tonight (시간이 늦었어)"}, "fortunecookie포춘쿠키": {"id": "fortune-cookie", "member": "jonghyun", "title": "Fortune Cookie (포춘쿠키)"}, "포춘쿠키": {"id": "fortune-cookie", "member": "jonghyun", "title": "Fortune Cookie (포춘쿠키)"}, "fortunecookie": {"id": "fortune-cookie", "member": "jonghyun", "title": "Fortune Cookie (포춘쿠키)"}, "endofaday하루의끝": {"id": "end-of-a-day", "member": "jonghyun", "title": "End of a Day (하루의 끝)"}, "endofaday": {"id": "end-of-a-day", "member": "jonghyun", "title": "End of a Day (하루의 끝)"}, "하루의끝": {"id": "end-of-a-day", "member": "jonghyun", "title": "End of a Day (하루의 끝)"}, "ui": {"id": "u-i", "member": "jonghyun", "title": "U & I"}, "likeyou": {"id": "like-you", "member": "jonghyun", "title": "Like You"}, "diphylleiagrayi": {"id": "diphylleia-grayi", "member": "jonghyun", "title": "Diphylleia Grayi (산하엽)"}, "산하엽": {"id": "diphylleia-grayi", "member": "jonghyun", "title": "Diphylleia Grayi (산하엽)"}, "diphylleiagrayi산하엽": {"id": "diphylleia-grayi", "member": "jonghyun", "title": "Diphylleia Grayi (산하엽)"}, "imsorry": {"id": "i-m-sorry", "member": "jonghyun", "title": "I'm Sorry (미안해)"}, "imsorry미안해": {"id": "i-m-sorry", "member": "jonghyun", "title": "I'm Sorry (미안해)"}, "미안해": {"id": "i-m-sorry", "member": "jonghyun", "title": "I'm Sorry (미안해)"}, "0234": {"id": "02-34", "member": "jonghyun", "title": "02:34"}, "fine": {"id": "fine", "member": "jonghyun", "title": "Fine (그래도 되지 않아?)"}, "fine그래도되지않아": {"id": "fine", "member": "jonghyun", "title": "Fine (그래도 되지 않아?)"}, "그래도되지않아": {"id": "fine", "member": "jonghyun", "title": "Fine (그래도 되지 않아?)"}, "maybetomorrow내일쯤": {"id": "maybe-tomorrow", "member": "jonghyun", "title": "Maybe Tomorrow (내일쯤)"}, "maybetomorrow": {"id": "maybe-tomorrow", "member": "jonghyun", "title": "Maybe Tomorrow (내일쯤)"}, "내일쯤": {"id": "maybe-tomorrow", "member": "jonghyun", "title": "Maybe Tomorrow (내일쯤)"}, "yourvoice": {"id": "your-voice", "member": "jonghyun", "title": "Your Voice (한마디)"}, "yourvoice한마디": {"id": "your-voice", "member": "jonghyun", "title": "Your Voice (한마디)"}, "sheis": {"id": "she-is", "member": "jonghyun", "title": "She Is (좋아)"}, "좋아": {"id": "she-is", "member": "jonghyun", "title": "She Is (좋아)"}, "sheis좋아": {"id": "she-is", "member": "jonghyun", "title": "She Is (좋아)"}, "whitetshirt": {"id": "white-t-shirt", "member": "jonghyun", "title": "White T-Shirt"}, "우주가있어": {"id": "orbit", "member": "jonghyun", "title": "Orbit (우주가 있어)"}, "orbit": {"id": "orbit", "member": "jonghyun", "title": "Orbit (우주가 있어)"}, "orbit우주가있어": {"id": "orbit", "member": "jonghyun", "title": "Orbit (우주가 있어)"}, "moon": {"id": "moon", "member": "jonghyun", "title": "Moon"}, "aurora": {"id": "aurora", "member": "jonghyun", "title": "Aurora"}, "dressup": {"id": "dress-up", "member": "jonghyun", "title": "Dress Up"}, "cocktail": {"id": "cocktail", "member": "jonghyun", "title": "Cocktail"}, "red": {"id": "red", "member": "jonghyun", "title": "Red"}, "suitup": {"id": "suit-up", "member": "jonghyun", "title": "Suit Up"}, "lonely": {"id": "lonely-feat-taeyeon", "member": "jonghyun", "title": "Lonely (feat. Taeyeon)"}, "feattaeyeon": {"id": "lonely-feat-taeyeon", "member": "jonghyun", "title": "Lonely (feat. Taeyeon)"}, "lonelyfeattaeyeon": {"id": "lonely-feat-taeyeon", "member": "jonghyun", "title": "Lonely (feat. Taeyeon)"}, "1000": {"id": "1000", "member": "jonghyun", "title": "1000"}, "멍하니있어": {"id": "just-chill", "member": "jonghyun", "title": "Just Chill (멍하니 있어)"}, "justchill멍하니있어": {"id": "just-chill", "member": "jonghyun", "title": "Just Chill (멍하니 있어)"}, "justchill": {"id": "just-chill", "member": "jonghyun", "title": "Just Chill (멍하니 있어)"}, "loveissonice": {"id": "love-is-so-nice", "member": "jonghyun", "title": "Love is So Nice"}, "blinkinggame눈싸움": {"id": "blinking-game", "member": "jonghyun", "title": "Blinking Game (눈싸움)"}, "blinkinggame": {"id": "blinking-game", "member": "jonghyun", "title": "Blinking Game (눈싸움)"}, "눈싸움": {"id": "blinking-game", "member": "jonghyun", "title": "Blinking Game (눈싸움)"}, "엘리베이터": {"id": "elevator", "member": "jonghyun", "title": "Elevator (엘리베이터)"}, "elevator엘리베이터": {"id": "elevator", "member": "jonghyun", "title": "Elevator (엘리베이터)"}, "elevator": {"id": "elevator", "member": "jonghyun", "title": "Elevator (엘리베이터)"}, "놓아줘": {"id": "let-me-out", "member": "jonghyun", "title": "Let Me Out (놓아줘)"}, "letmeout": {"id": "let-me-out", "member": "jonghyun", "title": "Let Me Out (놓아줘)"}, "letmeout놓아줘": {"id": "let-me-out", "member": "jonghyun", "title": "Let Me Out (놓아줘)"}, "fireplace벽난로": {"id": "fireplace", "member": "jonghyun", "title": "Fireplace (벽난로)"}, "벽난로": {"id": "fireplace", "member": "jonghyun", "title": "Fireplace (벽난로)"}, "fireplace": {"id": "fireplace", "member": "jonghyun", "title": "Fireplace (벽난로)"}, "ourseason": {"id": "our-season", "member": "jonghyun", "title": "Our Season (따뜻한 겨울)"}, "따뜻한겨울": {"id": "our-season", "member": "jonghyun", "title": "Our Season (따뜻한 겨울)"}, "ourseason따뜻한겨울": {"id": "our-season", "member": "jonghyun", "title": "Our Season (따뜻한 겨울)"}, "whereareyou": {"id": "where-are-you", "member": "jonghyun", "title": "Where Are You (바퀴)"}, "whereareyou바퀴": {"id": "where-are-you", "member": "jonghyun", "title": "Where Are You (바퀴)"}, "바퀴": {"id": "where-are-you", "member": "jonghyun", "title": "Where Are You (바퀴)"}, "빛이나": {"id": "shinin", "member": "jonghyun", "title": "Shinin' (빛이 나)"}, "shinin빛이나": {"id": "shinin", "member": "jonghyun", "title": "Shinin' (빛이 나)"}, "shinin": {"id": "shinin", "member": "jonghyun", "title": "Shinin' (빛이 나)"}, "onlyoneyouneed": {"id": "only-one-you-need", "member": "jonghyun", "title": "Only One You Need (환상통)"}, "환상통": {"id": "only-one-you-need", "member": "jonghyun", "title": "Only One You Need (환상통)"}, "onlyoneyouneed환상통": {"id": "only-one-you-need", "member": "jonghyun", "title": "Only One You Need (환상통)"}, "hashtag와플": {"id": "hashtag", "member": "jonghyun", "title": "#Hashtag (와플)"}, "와플": {"id": "hashtag", "member": "jonghyun", "title": "#Hashtag (와플)"}, "hashtag": {"id": "hashtag", "member": "jonghyun", "title": "#Hashtag (와플)"}, "grease기름때": {"id": "grease", "member": "jonghyun", "title": "Grease (기름때)"}, "기름때": {"id": "grease", "member": "jonghyun", "title": "Grease (기름때)"}, "grease": {"id": "grease", "member": "jonghyun", "title": "Grease (기름때)"}, "takethedive": {"id": "take-the-dive", "member": "jonghyun", "title": "Take the Dive"}, "sightseeing사람구경중": {"id": "sightseeing", "member": "jonghyun", "title": "Sightseeing (사람 구경 중)"}, "sightseeing": {"id": "sightseeing", "member": "jonghyun", "title": "Sightseeing (사람 구경 중)"}, "사람구경중": {"id": "sightseeing", "member": "jonghyun", "title": "Sightseeing (사람 구경 중)"}, "rewind": {"id": "rewind", "member": "jonghyun", "title": "Rewind"}, "justforaday하루만이라도": {"id": "just-for-a-day", "member": "jonghyun", "title": "Just for a Day (하루만이라도)"}, "justforaday": {"id": "just-for-a-day", "member": "jonghyun", "title": "Just for a Day (하루만이라도)"}, "하루만이라도": {"id": "just-for-a-day", "member": "jonghyun", "title": "Just for a Day (하루만이라도)"}, "imsocurious어떤기분이들까": {"id": "i-m-so-curious", "member": "jonghyun", "title": "I'm So Curious (어떤 기분이 들까)"}, "어떤기분이들까": {"id": "i-m-so-curious", "member": "jonghyun", "title": "I'm So Curious (어떤 기분이 들까)"}, "imsocurious": {"id": "i-m-so-curious", "member": "jonghyun", "title": "I'm So Curious (어떤 기분이 들까)"}, "sentimental": {"id": "sentimental", "member": "jonghyun", "title": "Sentimental"}, "beforeourspring": {"id": "before-our-spring", "member": "jonghyun", "title": "Before Our Spring (우린 봄이 오기 전에)"}, "우린봄이오기전에": {"id": "before-our-spring", "member": "jonghyun", "title": "Before Our Spring (우린 봄이 오기 전에)"}, "beforeourspring우린봄이오기전에": {"id": "before-our-spring", "member": "jonghyun", "title": "Before Our Spring (우린 봄이 오기 전에)"}, "foreveryoursfeatsoyou": {"id": "forever-yours-feat-soyou", "member": "key", "title": "Forever Yours (feat. Soyou)"}, "featsoyou": {"id": "forever-yours-feat-soyou", "member": "key", "title": "Forever Yours (feat. Soyou)"}, "foreveryours": {"id": "forever-yours-feat-soyou", "member": "key", "title": "Forever Yours (feat. Soyou)"}, "oneofthosenights센척안해": {"id": "one-of-those-nights", "member": "key", "title": "One of Those Nights (센 척 안 해)"}, "센척안해": {"id": "one-of-those-nights", "member": "key", "title": "One of Those Nights (센 척 안 해)"}, "oneofthosenights": {"id": "one-of-those-nights", "member": "key", "title": "One of Those Nights (센 척 안 해)"}, "goodgood": {"id": "good-good", "member": "key", "title": "Good Good"}, "honest": {"id": "honest", "member": "key", "title": "Honest"}, "imagine": {"id": "imagine", "member": "key", "title": "Imagine"}, "chemicals": {"id": "chemicals", "member": "key", "title": "Chemicals"}, "iwillfight": {"id": "i-will-fight-feat-vinxen", "member": "key", "title": "I Will Fight (feat. Vinxen)"}, "featvinxen": {"id": "i-will-fight-feat-vinxen", "member": "key", "title": "I Will Fight (feat. Vinxen)"}, "iwillfightfeatvinxen": {"id": "i-will-fight-feat-vinxen", "member": "key", "title": "I Will Fight (feat. Vinxen)"}, "easytolove": {"id": "easy-to-love", "member": "key", "title": "Easy to Love"}, "thedutyoflove미워": {"id": "the-duty-of-love", "member": "key", "title": "The Duty of Love (미워)"}, "thedutyoflove": {"id": "the-duty-of-love", "member": "key", "title": "The Duty of Love (미워)"}, "미워": {"id": "the-duty-of-love", "member": "key", "title": "The Duty of Love (미워)"}, "thislife": {"id": "this-life", "member": "key", "title": "This Life"}, "hologram": {"id": "hologram", "member": "key", "title": "Hologram"}, "whyareyouhere": {"id": "why-are-you-here-feat-coco", "member": "key", "title": "Why Are You Here (feat. CoCo)"}, "whyareyouherefeatcoco": {"id": "why-are-you-here-feat-coco", "member": "key", "title": "Why Are You Here (feat. CoCo)"}, "featcoco": {"id": "why-are-you-here-feat-coco", "member": "key", "title": "Why Are You Here (feat. CoCo)"}, "power": {"id": "power", "member": "key", "title": "Power"}, "citygirl": {"id": "city-girl", "member": "key", "title": "City Girl"}, "oneofthosenightsjpver": {"id": "one-of-those-nights-jp-ver", "member": "key", "title": "One of Those Nights (JP Ver.)"}, "coldfeathanhae": {"id": "cold-feat-hanhae", "member": "key", "title": "Cold (feat. Hanhae)"}, "cold": {"id": "cold-feat-hanhae", "member": "key", "title": "Cold (feat. Hanhae)"}, "feathanhae": {"id": "cold-feat-hanhae", "member": "key", "title": "Cold (feat. Hanhae)"}, "iwannabefeatsoyeon": {"id": "i-wanna-be-feat-soyeon", "member": "key", "title": "I Wanna Be (feat. Soyeon)"}, "featsoyeon": {"id": "i-wanna-be-feat-soyeon", "member": "key", "title": "I Wanna Be (feat. Soyeon)"}, "iwannabe": {"id": "i-wanna-be-feat-soyeon", "member": "key", "title": "I Wanna Be (feat. Soyeon)"}, "showme": {"id": "show-me", "member": "key", "title": "Show Me"}, "hatethatfeattaeyeon": {"id": "hate-that-feat-taeyeon", "member": "key", "title": "Hate That... (feat. Taeyeon)"}, "hatethat": {"id": "hate-that-feat-taeyeon", "member": "key", "title": "Hate That... (feat. Taeyeon)"}, "badlove": {"id": "bad-love", "member": "key", "title": "Bad Love"}, "yellowtape": {"id": "yellow-tape", "member": "key", "title": "Yellow Tape"}, "헬륨": {"id": "helium", "member": "key", "title": "Helium (헬륨)"}, "helium": {"id": "helium", "member": "key", "title": "Helium (헬륨)"}, "helium헬륨": {"id": "helium", "member": "key", "title": "Helium (헬륨)"}, "saturdaynight": {"id": "saturday-night", "member": "key", "title": "Saturday Night"}, "eighteenendofmyworld": {"id": "eighteen-end-of-my-world", "member": "key", "title": "Eighteen (End of My World)"}, "endofmyworld": {"id": "eighteen-end-of-my-world", "member": "key", "title": "Eighteen (End of My World)"}, "eighteen": {"id": "eighteen-end-of-my-world", "member": "key", "title": "Eighteen (End of My World)"}, "gasoline": {"id": "gasoline", "member": "key", "title": "Gasoline (가솔린)"}, "gasoline가솔린": {"id": "gasoline", "member": "key", "title": "Gasoline (가솔린)"}, "가솔린": {"id": "gasoline", "member": "key", "title": "Gasoline (가솔린)"}, "bound": {"id": "bound", "member": "key", "title": "Bound"}, "featjenoofnct": {"id": "villain-feat-jeno-of-nct", "member": "key", "title": "Villain (feat. Jeno of NCT)"}, "villain": {"id": "villain-feat-jeno-of-nct", "member": "key", "title": "Villain (feat. Jeno of NCT)"}, "villainfeatjenoofnct": {"id": "villain-feat-jeno-of-nct", "member": "key", "title": "Villain (feat. Jeno of NCT)"}, "burn": {"id": "burn", "member": "key", "title": "Burn"}, "goatgreatestofalltime": {"id": "g-o-a-t-greatest-of-all-time", "member": "key", "title": "G.O.A.T (Greatest of All Time)"}, "goat": {"id": "g-o-a-t-greatest-of-all-time", "member": "key", "title": "G.O.A.T (Greatest of All Time)"}, "greatestofalltime": {"id": "g-o-a-t-greatest-of-all-time", "member": "key", "title": "G.O.A.T (Greatest of All Time)"}, "icantsleep": {"id": "i-can-t-sleep", "member": "key", "title": "I Can't Sleep"}, "aintgonnadance": {"id": "ain-t-gonna-dance", "member": "key", "title": "Ain't Gonna Dance"}, "anotherlife": {"id": "another-life", "member": "key", "title": "Another Life"}, "delight": {"id": "delight", "member": "key", "title": "Delight"}, "proud": {"id": "proud", "member": "key", "title": "Proud"}, "killer": {"id": "killer", "member": "key", "title": "Killer"}, "heartless": {"id": "heartless", "member": "key", "title": "Heartless"}, "easy": {"id": "easy", "member": "key", "title": "Easy"}, "goodgreat": {"id": "good-great", "member": "key", "title": "Good & Great"}, "cantsaygoodbye": {"id": "can-t-say-goodbye", "member": "key", "title": "Can't Say Goodbye"}, "intoxicating": {"id": "intoxicating", "member": "key", "title": "Intoxicating"}, "livewithoutyou": {"id": "live-without-you", "member": "key", "title": "Live Without You"}, "coolas": {"id": "coolas", "member": "key", "title": "CoolAs"}, "mirrormirror": {"id": "mirror-mirror", "member": "key", "title": "Mirror, Mirror"}, "tonguetied": {"id": "tongue-tied", "member": "key", "title": "Tongue Tied"}, "fresh": {"id": "fresh", "member": "key", "title": "Fresh"}, "pleasureshop": {"id": "pleasure-shop", "member": "key", "title": "Pleasure Shop"}, "overthink": {"id": "overthink", "member": "key", "title": "Overthink"}, "golden": {"id": "golden", "member": "key", "title": "Golden"}, "iknow": {"id": "i-know", "member": "key", "title": "I Know"}, "goingup": {"id": "going-up", "member": "key", "title": "Going Up"}, "novacaine": {"id": "novacaine", "member": "key", "title": "Novacaine"}, "hunter": {"id": "hunter", "member": "key", "title": "HUNTER"}, "trap": {"id": "trap", "member": "key", "title": "Trap"}, "strange": {"id": "strange", "member": "key", "title": "Strange"}, "wantanother": {"id": "want-another", "member": "key", "title": "Want Another"}, "noway": {"id": "no-way", "member": "key", "title": "No Way!"}, "infatuationfeateunho": {"id": "infatuation-feat-eunho", "member": "key", "title": "Infatuation (feat. EUNHO)"}, "feateunho": {"id": "infatuation-feat-eunho", "member": "key", "title": "Infatuation (feat. EUNHO)"}, "infatuation": {"id": "infatuation-feat-eunho", "member": "key", "title": "Infatuation (feat. EUNHO)"}, "glam": {"id": "glam", "member": "key", "title": "GLAM"}, "pictureframe": {"id": "picture-frame", "member": "key", "title": "Picture Frame"}, "perfecterrorfeatseulgi": {"id": "perfect-error-feat-seulgi", "member": "key", "title": "Perfect Error (feat. SEULGI)"}, "perfecterror": {"id": "perfect-error-feat-seulgi", "member": "key", "title": "Perfect Error (feat. SEULGI)"}, "featseulgi": {"id": "perfect-error-feat-seulgi", "member": "key", "title": "Perfect Error (feat. SEULGI)"}, "lavenderlove": {"id": "lavender-love", "member": "key", "title": "Lavender Love"}, "imhome그래": {"id": "i-m-home", "member": "minho", "title": "I'm Home (그래)"}, "imhome": {"id": "i-m-home", "member": "minho", "title": "I'm Home (그래)"}, "그래": {"id": "i-m-home", "member": "minho", "title": "I'm Home (그래)"}, "heartbreak": {"id": "heartbreak", "member": "minho", "title": "Heartbreak"}, "fallingfree": {"id": "falling-free", "member": "minho", "title": "Falling Free"}, "romeoandjuliet": {"id": "romeo-and-juliet", "member": "minho", "title": "Romeo and Juliet"}, "chase": {"id": "chase", "member": "minho", "title": "놓아줘 (Chase)"}, "놓아줘chase": {"id": "chase", "member": "minho", "title": "놓아줘 (Chase)"}, "runawayfeatgemini": {"id": "runaway-feat-gemini", "member": "minho", "title": "Runaway (feat. GEMINI)"}, "featgemini": {"id": "runaway-feat-gemini", "member": "minho", "title": "Runaway (feat. GEMINI)"}, "proveit": {"id": "prove-it", "member": "minho", "title": "Prove It"}, "featlimkim": {"id": "waterfall-feat-lim-kim", "member": "minho", "title": "Waterfall (feat. Lim Kim)"}, "waterfallfeatlimkim": {"id": "waterfall-feat-lim-kim", "member": "minho", "title": "Waterfall (feat. Lim Kim)"}, "waterfall": {"id": "waterfall-feat-lim-kim", "member": "minho", "title": "Waterfall (feat. Lim Kim)"}, "choice": {"id": "choice", "member": "minho", "title": "Choice"}, "stayforanight": {"id": "stay-for-a-night", "member": "minho", "title": "Stay for a night"}, "callback": {"id": "call-back", "member": "minho", "title": "CALL BACK"}, "slowdown": {"id": "slow-down", "member": "minho", "title": "Slow Down"}, "fireworksfeat소희ofriize": {"id": "fireworks-feat-of-riize", "member": "minho", "title": "FIREWORKS (Feat. 소희 of RIIZE)"}, "fireworks": {"id": "fireworks-feat-of-riize", "member": "minho", "title": "FIREWORKS (Feat. 소희 of RIIZE)"}, "feat소희ofriize": {"id": "fireworks-feat-of-riize", "member": "minho", "title": "FIREWORKS (Feat. 소희 of RIIZE)"}, "cameandleftme": {"id": "came-and-left-me", "member": "minho", "title": "Came And Left Me"}, "somethingaboutu": {"id": "something-about-u", "member": "minho", "title": "Something About U"}, "roundkick": {"id": "round-kick", "member": "minho", "title": "Round Kick"}, "affection": {"id": "affection", "member": "minho", "title": "Affection"}, "idontmissyou": {"id": "i-don-t-miss-you", "member": "minho", "title": "I Don't Miss You"}, "becauseofyoufeat닝닝ofaespa": {"id": "because-of-you-feat-of-aespa", "member": "minho", "title": "Because Of You (Feat. 닝닝 of aespa)"}, "feat닝닝ofaespa": {"id": "because-of-you-feat-of-aespa", "member": "minho", "title": "Because Of You (Feat. 닝닝 of aespa)"}, "becauseofyou": {"id": "because-of-you-feat-of-aespa", "member": "minho", "title": "Because Of You (Feat. 닝닝 of aespa)"}, "wouldyoumind": {"id": "would-you-mind", "member": "minho", "title": "Would You Mind"}, "tempo": {"id": "tempo", "member": "minho", "title": "TEMPO"}, "youreright": {"id": "you-re-right", "member": "minho", "title": "You're Right"}, "sunkissed": {"id": "sunkissed", "member": "minho", "title": "Sunkissed"}, "flawless": {"id": "flawless", "member": "minho", "title": "Flawless"}, "makeithot": {"id": "make-it-hot", "member": "minho", "title": "Make it Hot"}, "liquid": {"id": "liquid-feat-belle-of-kiss-of-life", "member": "minho", "title": "Liquid (Feat. Belle of KISS OF LIFE)"}, "featbelleofkissoflife": {"id": "liquid-feat-belle-of-kiss-of-life", "member": "minho", "title": "Liquid (Feat. Belle of KISS OF LIFE)"}, "liquidfeatbelleofkissoflife": {"id": "liquid-feat-belle-of-kiss-of-life", "member": "minho", "title": "Liquid (Feat. Belle of KISS OF LIFE)"}, "lovemenow": {"id": "love-me-now", "member": "minho", "title": "Love Me Now"}, "time11": {"id": "time-1-1", "member": "minho", "title": "Time 1.1"}, "outofmyhands": {"id": "out-of-my-hands", "member": "minho", "title": "Out Of My Hands"}, "endingscene": {"id": "ending-scene", "member": "minho", "title": "Ending Scene"}, "ace": {"id": "ace", "member": "taemin", "title": "Ace"}, "괴도": {"id": "danger", "member": "taemin", "title": "괴도 (Danger)"}, "괴도danger": {"id": "danger", "member": "taemin", "title": "괴도 (Danger)"}, "danger": {"id": "danger", "member": "taemin", "title": "괴도 (Danger)"}, "experience": {"id": "experience", "member": "taemin", "title": "Experience"}, "prettyboy": {"id": "pretty-boy-feat-kai-of-exo", "member": "taemin", "title": "Pretty Boy (Feat. KAI of EXO)"}, "featkaiofexo": {"id": "pretty-boy-feat-kai-of-exo", "member": "taemin", "title": "Pretty Boy (Feat. KAI of EXO)"}, "prettyboyfeatkaiofexo": {"id": "pretty-boy-feat-kai-of-exo", "member": "taemin", "title": "Pretty Boy (Feat. KAI of EXO)"}, "거절할게": {"id": "wicked", "member": "taemin", "title": "거절할게 (Wicked)"}, "wicked": {"id": "wicked", "member": "taemin", "title": "거절할게 (Wicked)"}, "거절할게wicked": {"id": "wicked", "member": "taemin", "title": "거절할게 (Wicked)"}, "playme": {"id": "play-me", "member": "taemin", "title": "소나타 (Play Me)"}, "소나타playme": {"id": "play-me", "member": "taemin", "title": "소나타 (Play Me)"}, "소나타": {"id": "play-me", "member": "taemin", "title": "소나타 (Play Me)"}, "dripdrop": {"id": "drip-drop", "member": "taemin", "title": "Drip Drop"}, "pressyournumber": {"id": "press-your-number", "member": "taemin", "title": "Press Your Number"}, "soldier": {"id": "soldier", "member": "taemin", "title": "Soldier"}, "already": {"id": "already", "member": "taemin", "title": "벌써 (Already)"}, "벌써already": {"id": "already", "member": "taemin", "title": "벌써 (Already)"}, "벌써": {"id": "already", "member": "taemin", "title": "벌써 (Already)"}, "guesswho": {"id": "guess-who", "member": "taemin", "title": "Guess Who"}, "onebyone": {"id": "one-by-one", "member": "taemin", "title": "One By One"}, "mysterylover": {"id": "mystery-lover", "member": "taemin", "title": "Mystery Lover"}, "sexuality": {"id": "sexuality", "member": "taemin", "title": "Sexuality"}, "오늘까지만untiltoday": {"id": "until-today", "member": "taemin", "title": "오늘까지만 (Until Today)"}, "untiltoday": {"id": "until-today", "member": "taemin", "title": "오늘까지만 (Until Today)"}, "오늘까지만": {"id": "until-today", "member": "taemin", "title": "오늘까지만 (Until Today)"}, "hypnosis": {"id": "hypnosis", "member": "taemin", "title": "최면 (Hypnosis)"}, "최면hypnosis": {"id": "hypnosis", "member": "taemin", "title": "최면 (Hypnosis)"}, "최면": {"id": "hypnosis", "member": "taemin", "title": "최면 (Hypnosis)"}, "pressyournumberjpver": {"id": "press-your-number-jp-ver", "member": "taemin", "title": "Press Your Number (JP Ver.)"}, "さよならひとり": {"id": "song", "member": "taemin", "title": "さよならひとり"}, "tiger": {"id": "tiger", "member": "taemin", "title": "TIGER"}, "finaldragon": {"id": "final-dragon", "member": "taemin", "title": "FINAL DRAGON"}, "世界で一番愛した人": {"id": "song-2", "member": "taemin", "title": "世界で一番愛した人"}, "goodbyeさよならひとりkrver": {"id": "goodbye-kr-ver", "member": "taemin", "title": "Goodbye (さよならひとり) (KR Ver.)"}, "goodbye": {"id": "goodbye-kr-ver", "member": "taemin", "title": "Goodbye (さよならひとり) (KR Ver.)"}, "krver": {"id": "goodbye-kr-ver", "member": "taemin", "title": "Goodbye (さよならひとり) (KR Ver.)"}, "flameoflove": {"id": "flame-of-love", "member": "taemin", "title": "Flame of Love"}, "imcrying": {"id": "i-m-crying", "member": "taemin", "title": "I'm Crying"}, "doitbaby": {"id": "do-it-baby", "member": "taemin", "title": "Do It Baby"}, "door": {"id": "door", "member": "taemin", "title": "DOOR"}, "いつかここで": {"id": "song-3", "member": "taemin", "title": "いつかここで"}, "move": {"id": "move", "member": "taemin", "title": "MOVE"}, "crazy4u": {"id": "crazy-4-u", "member": "taemin", "title": "Crazy 4 U"}, "heartstop": {"id": "heart-stop-feat-of-red-velvet", "member": "taemin", "title": "Heart Stop (Feat. 슬기 of Red Velvet)"}, "feat슬기ofredvelvet": {"id": "heart-stop-feat-of-red-velvet", "member": "taemin", "title": "Heart Stop (Feat. 슬기 of Red Velvet)"}, "heartstopfeat슬기ofredvelvet": {"id": "heart-stop-feat-of-red-velvet", "member": "taemin", "title": "Heart Stop (Feat. 슬기 of Red Velvet)"}, "rise이카루스": {"id": "rise", "member": "taemin", "title": "Rise (이카루스)"}, "rise": {"id": "rise", "member": "taemin", "title": "Rise (이카루스)"}, "이카루스": {"id": "rise", "member": "taemin", "title": "Rise (이카루스)"}, "thirsty": {"id": "thirsty", "member": "taemin", "title": "Thirsty"}, "stoneheart": {"id": "stone-heart", "member": "taemin", "title": "미로 (Stone Heart)"}, "미로": {"id": "stone-heart", "member": "taemin", "title": "미로 (Stone Heart)"}, "미로stoneheart": {"id": "stone-heart", "member": "taemin", "title": "미로 (Stone Heart)"}, "backtoyou": {"id": "back-to-you", "member": "taemin", "title": "Back To You"}, "flameoflovekrver": {"id": "flame-of-love-kr-ver", "member": "taemin", "title": "Flame of Love (KR Ver.)"}, "offsickconcertver": {"id": "thirsty-off-sick-concert-ver", "member": "taemin", "title": "Thirsty (OFF-SICK Concert Ver.)"}, "thirstyoffsickconcertver": {"id": "thirsty-off-sick-concert-ver", "member": "taemin", "title": "Thirsty (OFF-SICK Concert Ver.)"}, "낮과밤": {"id": "day-and-night", "member": "taemin", "title": "낮과 밤 (Day and Night)"}, "낮과밤dayandnight": {"id": "day-and-night", "member": "taemin", "title": "낮과 밤 (Day and Night)"}, "dayandnight": {"id": "day-and-night", "member": "taemin", "title": "낮과 밤 (Day and Night)"}, "눈꽃": {"id": "snow-flower", "member": "taemin", "title": "눈꽃 (Snow Flower)"}, "눈꽃snowflower": {"id": "snow-flower", "member": "taemin", "title": "눈꽃 (Snow Flower)"}, "snowflower": {"id": "snow-flower", "member": "taemin", "title": "눈꽃 (Snow Flower)"}, "imcryingkrver": {"id": "i-m-crying-kr-ver", "member": "taemin", "title": "I'm Crying (KR Ver.)"}, "rearrangedver": {"id": "hypnosis-rearranged-ver", "member": "taemin", "title": "최면 (Hypnosis) (Rearranged Ver.)"}, "최면hypnosisrearrangedver": {"id": "hypnosis-rearranged-ver", "member": "taemin", "title": "최면 (Hypnosis) (Rearranged Ver.)"}, "eclipse": {"id": "eclipse", "member": "taemin", "title": "ECLIPSE"}, "mars": {"id": "mars", "member": "taemin", "title": "MARS"}, "intotherhythm": {"id": "into-the-rhythm", "member": "taemin", "title": "Into The Rhythm"}, "dripdropjpver": {"id": "drip-drop-jp-ver", "member": "taemin", "title": "Drip Drop (JP Ver.)"}, "undermyskin": {"id": "under-my-skin", "member": "taemin", "title": "Under My Skin"}, "dangerjpver": {"id": "danger-jp-ver", "member": "taemin", "title": "Danger (JP Ver.)"}, "betterman": {"id": "better-man", "member": "taemin", "title": "Better Man"}, "whatsthisfeeling": {"id": "what-s-this-feeling", "member": "taemin", "title": "What's This Feeling"}, "holywater": {"id": "holy-water", "member": "taemin", "title": "HOLY WATER"}, "want": {"id": "want", "member": "taemin", "title": "WANT"}, "artisticgroove": {"id": "artistic-groove", "member": "taemin", "title": "Artistic Groove"}, "shadow": {"id": "shadow", "member": "taemin", "title": "Shadow"}, "truth": {"id": "truth", "member": "taemin", "title": "Truth"}, "neverforever": {"id": "never-forever", "member": "taemin", "title": "Never Forever"}, "혼잣말": {"id": "monologue", "member": "taemin", "title": "혼잣말 (Monologue)"}, "monologue": {"id": "monologue", "member": "taemin", "title": "혼잣말 (Monologue)"}, "혼잣말monologue": {"id": "monologue", "member": "taemin", "title": "혼잣말 (Monologue)"}, "wantoutro": {"id": "want-outro", "member": "taemin", "title": "WANT ~Outro~"}, "famous": {"id": "famous", "member": "taemin", "title": "Famous"}, "slave": {"id": "slave", "member": "taemin", "title": "Slave"}, "tease": {"id": "tease", "member": "taemin", "title": "Tease"}, "exclusive": {"id": "exclusive", "member": "taemin", "title": "Exclusive"}, "itsyou": {"id": "it-s-you", "member": "taemin", "title": "It's you"}, "colours": {"id": "colours", "member": "taemin", "title": "Colours"}, "2kids": {"id": "2-kids", "member": "taemin", "title": "2 KIDS"}, "criminal": {"id": "criminal", "member": "taemin", "title": "Criminal"}, "blackrose": {"id": "black-rose-feat-kid-milli", "member": "taemin", "title": "일식 (Black Rose) (Feat. Kid Milli)"}, "featkidmilli": {"id": "black-rose-feat-kid-milli", "member": "taemin", "title": "일식 (Black Rose) (Feat. Kid Milli)"}, "일식blackrosefeatkidmilli": {"id": "black-rose-feat-kid-milli", "member": "taemin", "title": "일식 (Black Rose) (Feat. Kid Milli)"}, "일식": {"id": "black-rose-feat-kid-milli", "member": "taemin", "title": "일식 (Black Rose) (Feat. Kid Milli)"}, "strangers": {"id": "strangers", "member": "taemin", "title": "Strangers"}, "waitingfor": {"id": "waiting-for", "member": "taemin", "title": "해몽 (Waiting for)"}, "해몽": {"id": "waiting-for", "member": "taemin", "title": "해몽 (Waiting for)"}, "해몽waitingfor": {"id": "waiting-for", "member": "taemin", "title": "해몽 (Waiting for)"}, "famouskrver": {"id": "famous-kr-ver", "member": "taemin", "title": "Famous (KR Ver.)"}, "clockwork": {"id": "clockwork", "member": "taemin", "title": "Clockwork"}, "justmeandyou": {"id": "just-me-and-you", "member": "taemin", "title": "Just Me and You"}, "네모": {"id": "nemo", "member": "taemin", "title": "네모 (NEMO)"}, "nemo": {"id": "nemo", "member": "taemin", "title": "네모 (NEMO)"}, "네모nemo": {"id": "nemo", "member": "taemin", "title": "네모 (NEMO)"}, "이데아idea理想": {"id": "idea", "member": "taemin", "title": "이데아 (IDEA:理想)"}, "idea理想": {"id": "idea", "member": "taemin", "title": "이데아 (IDEA:理想)"}, "이데아": {"id": "idea", "member": "taemin", "title": "이데아 (IDEA:理想)"}, "heaven": {"id": "heaven", "member": "taemin", "title": "Heaven"}, "impressionable": {"id": "impressionable", "member": "taemin", "title": "유인 (Impressionable)"}, "유인": {"id": "impressionable", "member": "taemin", "title": "유인 (Impressionable)"}, "유인impressionable": {"id": "impressionable", "member": "taemin", "title": "유인 (Impressionable)"}, "beyourenemyfeat웬디ofredvelvet": {"id": "be-your-enemy-feat-of-red-velvet", "member": "taemin", "title": "Be Your Enemy (Feat. 웬디 of Red Velvet)"}, "beyourenemy": {"id": "be-your-enemy-feat-of-red-velvet", "member": "taemin", "title": "Be Your Enemy (Feat. 웬디 of Red Velvet)"}, "feat웬디ofredvelvet": {"id": "be-your-enemy-feat-of-red-velvet", "member": "taemin", "title": "Be Your Enemy (Feat. 웬디 of Red Velvet)"}, "thinkofyou": {"id": "think-of-you", "member": "taemin", "title": "안아줄래 (Think Of You)"}, "안아줄래": {"id": "think-of-you", "member": "taemin", "title": "안아줄래 (Think Of You)"}, "안아줄래thinkofyou": {"id": "think-of-you", "member": "taemin", "title": "안아줄래 (Think Of You)"}, "exclusivekrver": {"id": "exclusive-kr-ver", "member": "taemin", "title": "Exclusive (KR Ver.)"}, "pansy": {"id": "pansy", "member": "taemin", "title": "Pansy"}, "사랑인것같아": {"id": "i-think-it-s-love", "member": "taemin", "title": "사랑인 것 같아 (I Think It's Love)"}, "ithinkitslove": {"id": "i-think-it-s-love", "member": "taemin", "title": "사랑인 것 같아 (I Think It's Love)"}, "사랑인것같아ithinkitslove": {"id": "i-think-it-s-love", "member": "taemin", "title": "사랑인 것 같아 (I Think It's Love)"}, "advice": {"id": "advice", "member": "taemin", "title": "Advice"}, "light": {"id": "light", "member": "taemin", "title": "Light"}, "ificouldtellyou": {"id": "if-i-could-tell-you-feat-taeyeon", "member": "taemin", "title": "If I could tell you (feat. TAEYEON)"}, "ificouldtellyoufeattaeyeon": {"id": "if-i-could-tell-you-feat-taeyeon", "member": "taemin", "title": "If I could tell you (feat. TAEYEON)"}, "strings": {"id": "strings", "member": "taemin", "title": "Strings"}, "sadkids": {"id": "sad-kids", "member": "taemin", "title": "SAD KIDS"}, "guilty": {"id": "guilty", "member": "taemin", "title": "Guilty"}, "therizzness": {"id": "the-rizzness", "member": "taemin", "title": "The Rizzness"}, "shelovesmeshelovesmenot": {"id": "she-loves-me-she-loves-me-not", "member": "taemin", "title": "She Loves Me, She Loves Me Not"}, "제자리": {"id": "not-over-you", "member": "taemin", "title": "제자리 (Not Over You)"}, "notoveryou": {"id": "not-over-you", "member": "taemin", "title": "제자리 (Not Over You)"}, "제자리notoveryou": {"id": "not-over-you", "member": "taemin", "title": "제자리 (Not Over You)"}, "오늘밤nightaway": {"id": "night-away", "member": "taemin", "title": "오늘 밤 (Night Away)"}, "오늘밤": {"id": "night-away", "member": "taemin", "title": "오늘 밤 (Night Away)"}, "nightaway": {"id": "night-away", "member": "taemin", "title": "오늘 밤 (Night Away)"}, "sexyintheair": {"id": "sexy-in-the-air", "member": "taemin", "title": "Sexy In The Air"}, "horizon": {"id": "horizon", "member": "taemin", "title": "Horizon"}, "theunknownsea": {"id": "the-unknown-sea", "member": "taemin", "title": "The Unknown Sea"}, "crush": {"id": "crush", "member": "taemin", "title": "Crush"}, "dejavu": {"id": "deja-vu", "member": "taemin", "title": "Deja Vu"}, "sayless": {"id": "say-less", "member": "taemin", "title": "Say Less"}, "veil": {"id": "veil", "member": "taemin", "title": "Veil"}, "finale": {"id": "finale", "member": "taemin", "title": "FINALE"}, "veiljpnver": {"id": "veil-jpn-ver", "member": "taemin", "title": "Veil (JPN Ver.)"}, "jpnver": {"id": "veil-jpn-ver", "member": "taemin", "title": "Veil (JPN Ver.)"}, "longwayhome": {"id": "long-way-home", "member": "taemin", "title": "Long Way Home"}, "permission": {"id": "permission", "member": "taemin", "title": "PERMISSION"}, "float": {"id": "float", "member": "taemin", "title": "FLOAT"}, "gooey": {"id": "gooey", "member": "taemin", "title": "Gooey"}, "letmebetheone": {"id": "let-me-be-the-one", "member": "taemin", "title": "Let Me Be The One"}, "sober": {"id": "sober", "member": "taemin", "title": "Sober"}, "1004": {"id": "1004", "member": "taemin", "title": "1004"}, "easylovingyou": {"id": "easy-loving-you", "member": "taemin", "title": "Easy Loving You"}, "skin": {"id": "skin", "member": "taemin", "title": "SKIN"}, "parasite": {"id": "parasite", "member": "taemin", "title": "PARASITE"}, "frankenstein": {"id": "frankenstein", "member": "taemin", "title": "Frankenstein"}, "thisistheend": {"id": "this-is-the-end", "member": "taemin", "title": "This Is The End"}};
  function normSongKey(s) {
    return String(s || '').toLowerCase().replace(/\([^)]*\)|\[[^\]]*\]|<[^>]*>/g, ' ').replace(/[^a-z0-9\uac00-\ud7af\u3040-\u30ff\u4e00-\u9fff]+/g, '').trim();
  }
  function findFanchant(songLine) {
    const raw = String(songLine || '');
    const kFull = raw.toLowerCase().replace(/[^a-z0-9\uac00-\ud7af\u3040-\u30ff\u4e00-\u9fff]+/g, '').trim();
    if (kFull && FANCHANT_INDEX[kFull]) return FANCHANT_INDEX[kFull];
    const kBase = normSongKey(raw);
    if (kBase && FANCHANT_INDEX[kBase]) return FANCHANT_INDEX[kBase];
    return null;
  }
  const MEMBERS = [
    { id: 'SHINee', emoji: '💎', label: 'SHINee' },
    { id: '溫流', emoji: '🐰', label: '溫流' },
    { id: '鐘鉉', emoji: '🐶', label: '鐘鉉' },
    { id: 'KEY', emoji: '🐹', label: 'KEY' },
    { id: '珉豪', emoji: '🐿️', label: '珉豪' },
    { id: '泰民', emoji: '🐥', label: '泰民' }
  ];
  const TYPE_META = {
    '🎤 演唱會': { cls: 'concert', short: '演唱會' },
    '✨ 見面會 FM': { cls: 'fm', short: '見面會' },
    '🎉 拼盤／音樂節': { cls: 'fest', short: '拼盤' }
  };

  let list = [];
  let activeType = 'ALL';
  let activeMember = 'ALL';
  let activeAttendedOnly = false;
  let currentDetailId = null;
  let editingId = null;
  let cloudSync = null;

  try {
    const raw = localStorage.getItem(SL_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) list = parsed;
    }
  } catch (e) {}

  const seedById = new Map(SEED_SETLISTS.map(s => [s.id, s]));
  let hydratedChanged = false;
  list = list.map(it => {
    const s = seedById.get(it.id);
    if (!s) return it;
    let next = it;
    if (s.stops && (!it.stops || /[～~]|期間共|｜(日本|香港|神奈川|澳門|菲律賓|台灣|新加坡|日本場次)$/.test(it.stops) || s.stops.split('\n').length > it.stops.split('\n').length)) { next = { ...next, stops: s.stops }; hydratedChanged = true; }
    if (s.venue && s.venue !== it.venue && it.venue && (it.venue.includes('（') || ['東京', '日本 巡演', '日本 7 都市體育館'].includes(it.venue))) { next = { ...next, venue: s.venue }; hydratedChanged = true; }
    if (s.date && !it.date) { next = { ...next, date: s.date }; hydratedChanged = true; }
    return next;
  });
  const existingIds = new Set(list.map(x => x.id));
  const missingSeeds = SEED_SETLISTS.filter(s => !existingIds.has(s.id));
  if (missingSeeds.length) {
    list = list.concat(JSON.parse(JSON.stringify(missingSeeds)));
    hydratedChanged = true;
  }
  if (hydratedChanged) {
    try { localStorage.setItem(SL_KEY, JSON.stringify(list)); } catch (e) {}
  }

  function save(skipCloud = false) {
    try { localStorage.setItem(SL_KEY, JSON.stringify(list)); } catch (e) {}
    if (!skipCloud && cloudSync) cloudSync.schedulePush();
  }
  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function showToast(msg) {
    const el = document.getElementById('sl-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.add('hidden'), 1800);
  }
  function splitEventTitle(title) {
    const t = String(title || '').trim();
    let m = t.match(/^(.*?)\s*(<[^>]+>|\[[^\]]+\]|~[^~]+~|'[^']+')\s*$/);
    if (m && m[1].trim()) {
      let sub = m[2].trim();
      if (sub.startsWith('<') && sub.endsWith('>') && !sub.startsWith('< ')) {
        sub = '< ' + sub.slice(1, -1).trim() + ' >';
      } else if (sub.startsWith('[') && sub.endsWith(']') && !sub.startsWith('[ ')) {
        sub = '[ ' + sub.slice(1, -1).trim() + ' ]';
      }
      return [m[1].trim(), sub];
    }
    m = t.match(/^(.*?)\s*(?::|–|-)\s+(.+)$/);
    if (m && m[1].trim() && m[2].trim() && m[1].trim().length >= 8) {
      return [m[1].trim(), m[2].trim()];
    }
    return [t];
  }
  function countSongs(songsStr) {
    return String(songsStr || '').split(/\r?\n/).map(s => s.trim()).filter(s => s && !s.startsWith('—')).length;
  }

  function getStopLines(it) {
    return String(it && it.stops || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  }
  function getAttendedStops(it) {
    if (!it || !Array.isArray(it.attendedStops)) return [];
    const valid = new Set(getStopLines(it));
    return it.attendedStops.filter(s => valid.has(s));
  }
  function getAttendedCount(it) {
    const stops = getStopLines(it);
    if (stops.length) return getAttendedStops(it).length;
    return it && it.attended ? 1 : 0;
  }
  function isItemAttended(it) {
    const stops = getStopLines(it);
    if (stops.length) return getAttendedStops(it).length > 0;
    return !!(it && it.attended);
  }

  function renderCard(it) {
    const m = MEMBERS.find(x => x.id === it.member);
    const tm = TYPE_META[it.type] || { cls: 'concert', short: it.type };
    const titleLines = splitEventTitle(it.title);
    const shortVenue = (it.venue || '').split('（')[0].split('(')[0].trim();
    const attCnt = getAttendedCount(it);
    const hasAtt = attCnt > 0;
    return `
      <button type="button" data-sl-open="${esc(it.id)}" class="sl-event-card ${tm.cls}-theme${hasAtt ? ' is-attended' : ''}">
        <div class="sl-card-stripe ${tm.cls}"></div>
        <div class="sl-card-inner">
          <div class="sl-card-top">
            <span class="sl-card-member">${esc(m ? m.emoji + ' ' + m.label : it.member)}</span>
            <span class="sl-card-badges">
              ${hasAtt ? `<span class="sl-card-attended">✓ 去過${attCnt > 1 ? ' ' + attCnt : ''}</span>` : ''}
              <span class="sl-card-badge ${tm.cls}">${esc(tm.short)}</span>
            </span>
          </div>
          <div class="sl-event-title">
            <span class="sl-title-line1">${esc(titleLines[0])}</span>
            ${titleLines[1] ? `<span class="sl-title-line2">${esc(titleLines[1])}</span>` : ''}
          </div>
          <div class="sl-card-foot">
            <div class="sl-event-venue">${shortVenue ? '📍 ' + esc(shortVenue) : '　'}</div>
            <div class="sl-event-date">${it.date ? esc(it.date) : '日期未填'}</div>
          </div>
        </div>
      </button>
    `;
  }

  function renderList() {
    const years = list.map(x => String(x.date || '').slice(0, 4)).filter(y => /^\d{4}$/.test(y)).sort();
    const span = years.length ? `${years[0]}–${years[years.length - 1]}` : '歷年';
    const attendedCnt = list.reduce((sum, x) => sum + getAttendedCount(x), 0);
    document.getElementById('sl-heroStats').textContent = `收錄 ${list.length} 場演出 · ${span}${attendedCnt ? ` · 去過 ${attendedCnt} 場` : ''}`;
    const attBtn = document.getElementById('sl-attendedFilterBtn');
    if (attBtn) {
      attBtn.classList.toggle('active', activeAttendedOnly);
      attBtn.textContent = attendedCnt ? `✓ 我去過 ${attendedCnt}` : '✓ 我去過';
    }

    document.getElementById('sl-memberGrid').innerHTML = MEMBERS.map(m => {
      const cnt = list.filter(it => it.member === m.id).length;
      return `
        <button type="button" data-sl-member="${m.id}" class="sl-member-card ${activeMember === m.id ? 'active' : ''}">
          <span class="sl-member-name">${m.emoji} ${m.label}</span>
          <span class="sl-member-count">${cnt}</span>
        </button>
      `;
    }).join('');

    document.querySelectorAll('[data-sl-type]').forEach(b => b.classList.toggle('active', b.dataset.slType === activeType));

    const kw = (document.getElementById('sl-searchInput').value || '').trim().toLowerCase();
    const filtered = list.filter(it => {
      if (activeType !== 'ALL' && it.type !== activeType) return false;
      if (activeMember !== 'ALL' && it.member !== activeMember) return false;
      if (activeAttendedOnly && !isItemAttended(it)) return false;
      if (kw && !`${it.title} ${it.venue} ${it.songs} ${it.member}`.toLowerCase().includes(kw)) return false;
      return true;
    }).sort((a, b) => { const n = s => { const m = String(s||'').match(/^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})/); return m ? Number(m[1])*10000+Number(m[2])*100+Number(m[3]) : 0; }; return n(b.date) - n(a.date); });

    const mObj = MEMBERS.find(x => x.id === activeMember);
    const labelParts = [];
    labelParts.push(mObj ? `${mObj.emoji} ${mObj.label}` : '全部演出');
    if (activeType !== 'ALL') labelParts.push(activeType);
    if (activeAttendedOnly) labelParts.push('✓ 我去過');
    labelParts.push(`（${filtered.length} 場）`);
    document.getElementById('sl-resultLabel').textContent = labelParts.join(' · ');

    const isFiltered = activeMember !== 'ALL' || activeType !== 'ALL' || activeAttendedOnly || !!kw;
    document.getElementById('sl-showAllBtn').classList.toggle('hidden', !isFiltered);

    const tl = document.getElementById('sl-timeline');
    if (!filtered.length) {
      tl.innerHTML = `<div class="sl-empty-box">目前沒有符合條件的歌單，點右上角「＋ 新增歌單」即可建立。</div>`;
      return;
    }

    // Group by year descending
    const groups = new Map();
    for (const it of filtered) {
      const y = /^\d{4}/.test(String(it.date || '')) ? String(it.date).slice(0, 4) : '未填日期';
      if (!groups.has(y)) groups.set(y, []);
      groups.get(y).push(it);
    }

    tl.innerHTML = Array.from(groups.entries()).map(([year, items]) => `
      <section class="sl-year-group">
        <div class="sl-year-header">
          <span class="sl-year-pill">${esc(year)}</span>
          <div class="sl-year-line"></div>
          <span class="sl-year-cnt">${items.length} 場</span>
        </div>
        <div class="sl-card-grid">
          ${items.map(renderCard).join('')}
        </div>
      </section>
    `).join('');
  }

  function renderDetail(it) {
    const m = MEMBERS.find(x => x.id === it.member);
    const tm = TYPE_META[it.type] || { cls: 'concert', short: it.type };
    const cnt = countSongs(it.songs);

    const stripe = document.getElementById('sl-detailStripe');
    stripe.className = 'sl-detail-top-stripe ' + tm.cls;

    document.getElementById('sl-detailMemberTag').textContent = m ? `${m.emoji} ${m.label}` : it.member;
    const typeTag = document.getElementById('sl-detailTypeTag');
    typeTag.textContent = it.type;
    typeTag.className = 'sl-detail-tag type ' + tm.cls;
    const isUpcoming = String(it.songs || '').trim().startsWith('尚未開唱');
    document.getElementById('sl-detailCountTag').textContent = isUpcoming ? '曲目待補' : `共 ${cnt} 首`;
    const stopLines = getStopLines(it);
    const hasStops = stopLines.length > 0;
    const attStopsSet = new Set(getAttendedStops(it));
    const detailAttendBtn = document.getElementById('sl-attendBtn');
    if (detailAttendBtn) {
      detailAttendBtn.classList.toggle('hidden', hasStops);
      detailAttendBtn.classList.toggle('active', !!it.attended);
      detailAttendBtn.textContent = it.attended ? '✓ 我去過' : '＋ 我去過';
    }

    document.getElementById('sl-detailTitle').textContent = it.title;
    const metaParts = [];
    if (it.date) metaParts.push(`📅 ${it.date}`);
    if (it.venue) metaParts.push(`📍 ${it.venue}`);
    document.getElementById('sl-detailMeta').textContent = metaParts.join('　·　');

    let idx = 0;
    const lines = String(it.songs || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    document.getElementById('sl-songGrid').innerHTML = isUpcoming
      ? `<div class="sl-upcoming-box">✨ ${esc(lines.join(' '))}</div>`
      : lines.map(line => {
      if (line.startsWith('—') || /^encore$/i.test(line)) {
        const clean = line.replace(/^—+\s*/, '').replace(/\s*—+$/, '');
        return `<div class="sl-song-divider">${esc(clean || 'ENCORE')}</div>`;
      }
      idx++;
      const fcMatch = findFanchant(line);
      const fcChip = fcMatch
        ? `<button type="button" class="sl-fc-chip" data-sl-fc-title="${esc(fcMatch.title)}" data-sl-fc-member="${esc(fcMatch.member)}">📣 應援</button>`
        : '';
      return `<div class="sl-song-item"><span class="sl-song-main"><span class="sl-song-num">${String(idx).padStart(2, '0')}</span><span>${esc(line)}</span></span>${fcChip}</div>`;
    }).join('');

    const stopsWrap = document.getElementById('sl-stopsWrap');
    const stopsListEl = document.getElementById('sl-stopsList');
    const stopsTitleEl = stopsWrap.querySelector('.sl-stops-title');
    if (stopLines.length) {
      if (stopsTitleEl) {
        const done = attStopsSet.size;
        stopsTitleEl.textContent = done
          ? `🗓️ 巡演場次與場地（去過 ${done} / ${stopLines.length} 場）`
          : '🗓️ 巡演場次與場地（點右側標記我去過的場次）';
      }
      stopsListEl.innerHTML = stopLines.map((st, sIdx) => {
        const checked = attStopsSet.has(st);
        return `<li class="sl-stops-item${checked ? ' is-attended' : ''}">
          <span class="sl-stops-main"><span class="sl-stops-dot"></span><span>${esc(st)}</span></span>
          <button type="button" data-sl-stop-idx="${sIdx}" class="sl-stop-attend-btn${checked ? ' active' : ''}">${checked ? '✓ 我去過' : '我去過'}</button>
        </li>`;
      }).join('');
      stopsWrap.classList.remove('hidden');
    } else {
      stopsWrap.classList.add('hidden');
    }
  }

  function openDetail(id) {
    const it = list.find(x => x.id === id);
    if (!it) return;
    currentDetailId = id;
    renderDetail(it);
    document.getElementById('sl-listView').classList.add('hidden');
    document.getElementById('sl-detailView').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function closeDetail() {
    currentDetailId = null;
    document.getElementById('sl-detailView').classList.add('hidden');
    document.getElementById('sl-listView').classList.remove('hidden');
  }

  document.getElementById('sl-memberGrid').addEventListener('click', e => {
    const b = e.target.closest('[data-sl-member]');
    if (!b) return;
    const id = b.dataset.slMember;
    activeMember = (activeMember === id) ? 'ALL' : id;
    renderList();
  });
  document.getElementById('sl-showAllBtn').addEventListener('click', () => {
    activeMember = 'ALL';
    activeType = 'ALL';
    activeAttendedOnly = false;
    document.getElementById('sl-searchInput').value = '';
    renderList();
  });
  const attFilterBtn = document.getElementById('sl-attendedFilterBtn');
  if (attFilterBtn) {
    attFilterBtn.addEventListener('click', () => {
      activeAttendedOnly = !activeAttendedOnly;
      renderList();
    });
  }
  const attendBtn = document.getElementById('sl-attendBtn');
  if (attendBtn) {
    attendBtn.addEventListener('click', () => {
      const it = list.find(x => x.id === currentDetailId);
      if (!it) return;
      it.attended = !it.attended;
      save();
      renderDetail(it);
      renderList();
      showToast(it.attended ? '已標記為「我去過」✓' : '已取消標記');
    });
  }
  document.getElementById('sl-typeFilter').addEventListener('click', e => {
    const b = e.target.closest('[data-sl-type]');
    if (!b) return;
    activeType = b.dataset.slType;
    renderList();
  });
  document.getElementById('sl-searchInput').addEventListener('input', renderList);
  document.getElementById('sl-timeline').addEventListener('click', e => {
    const b = e.target.closest('[data-sl-open]');
    if (b) openDetail(b.dataset.slOpen);
  });
  document.getElementById('sl-songGrid').addEventListener('click', e => {
    const b = e.target.closest('[data-sl-fc-title]');
    if (!b) return;
    const fcTitle = b.dataset.slFcTitle || '';
    try { localStorage.setItem('shinee_fanchant_jump', fcTitle); } catch (err) {}
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: 'hub-navigate', tab: 'fanchant', sub: fcTitle }, '*');
    } else {
      window.location.href = 'fanchant.html';
    }
  });
  document.getElementById('sl-backBtn').addEventListener('click', closeDetail);
  document.getElementById('sl-stopsList').addEventListener('click', e => {
    const b = e.target.closest('[data-sl-stop-idx]');
    if (!b) return;
    const it = list.find(x => x.id === currentDetailId);
    if (!it) return;
    const stopLines = getStopLines(it);
    const st = stopLines[Number(b.dataset.slStopIdx)];
    if (!st) return;
    const cur = new Set(getAttendedStops(it));
    let added = false;
    if (cur.has(st)) {
      cur.delete(st);
    } else {
      cur.add(st);
      added = true;
    }
    it.attendedStops = stopLines.filter(x => cur.has(x));
    it.attended = it.attendedStops.length > 0;
    save();
    renderDetail(it);
    renderList();
    showToast(added ? '已標記這場「我去過」✓' : '已取消這場標記');
  });

  document.getElementById('sl-copyBtn').addEventListener('click', async () => {
    const it = list.find(x => x.id === currentDetailId);
    if (!it) return;
    const text = `🎵 ${it.title}${it.date ? `（${it.date}）` : ''}\n${it.venue ? `📍 ${it.venue}\n` : ''}\n${it.songs}`;
    try { await navigator.clipboard.writeText(text); } catch {
      const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
    }
    showToast('已複製歌單！');
  });
  document.getElementById('sl-editBtn').addEventListener('click', () => {
    const it = list.find(x => x.id === currentDetailId);
    if (!it) return;
    editingId = it.id;
    document.getElementById('sl-modalTitle').textContent = '編輯演出歌單';
    document.getElementById('sl-titleInput').value = it.title || '';
    document.getElementById('sl-memberInput').value = it.member || 'SHINee';
    document.getElementById('sl-typeInput').value = it.type || '🎤 演唱會';
    document.getElementById('sl-dateInput').value = it.date || '';
    document.getElementById('sl-venueInput').value = it.venue || '';
    document.getElementById('sl-songsInput').value = it.songs || '';
    document.getElementById('sl-stopsInput').value = it.stops || '';
    modal.classList.remove('hidden');
  });
  document.getElementById('sl-delBtn').addEventListener('click', () => {
    const it = list.find(x => x.id === currentDetailId);
    if (!it || !confirm(`確定刪除「${it.title}」的歌單嗎？`)) return;
    list = list.filter(x => x.id !== it.id);
    save();
    closeDetail();
    renderList();
    showToast('已刪除歌單');
  });

  const modal = document.getElementById('sl-modal');
  function closeModal() { modal.classList.add('hidden'); }
  document.getElementById('sl-openAddBtn').addEventListener('click', () => {
    editingId = null;
    document.getElementById('sl-modalTitle').textContent = '新增演出歌單';
    document.getElementById('sl-form').reset();
    if (activeMember !== 'ALL') document.getElementById('sl-memberInput').value = activeMember;
    modal.classList.remove('hidden');
  });
  document.getElementById('sl-closeModalBtn').addEventListener('click', closeModal);
  document.getElementById('sl-cancelBtn').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  document.getElementById('sl-form').addEventListener('submit', e => {
    e.preventDefault();
    const title = document.getElementById('sl-titleInput').value.trim();
    const songs = document.getElementById('sl-songsInput').value.trim();
    if (!title || !songs) return;
    const payload = {
      title,
      member: document.getElementById('sl-memberInput').value,
      type: document.getElementById('sl-typeInput').value,
      date: document.getElementById('sl-dateInput').value || '',
      venue: document.getElementById('sl-venueInput').value.trim(),
      songs,
      stops: (document.getElementById('sl-stopsInput').value || '').trim()
    };
    if (editingId) {
      const idx = list.findIndex(x => x.id === editingId);
      if (idx >= 0) {
        list[idx] = { ...list[idx], ...payload };
        if (currentDetailId === editingId) renderDetail(list[idx]);
      }
      showToast('已更新歌單');
    } else {
      list.unshift({ id: 'sl-' + Date.now(), ...payload });
      showToast('已新增歌單');
    }
    save();
    closeModal();
    renderList();
  });

  renderList();

  if (window.ShineeSync) {
    cloudSync = window.ShineeSync.create({
      moduleName: 'setlist',
      mountSelector: '#hub-setlist',
      getData: () => list,
      applyData: (d) => {
        if (Array.isArray(d)) {
          list = d;
          const ids = new Set(list.map(x => x.id));
          const miss = SEED_SETLISTS.filter(s => !ids.has(s.id));
          if (miss.length) list = list.concat(JSON.parse(JSON.stringify(miss)));
          save(true);
          renderList();
          if (currentDetailId) {
            const it = list.find(x => x.id === currentDetailId);
            if (it) renderDetail(it);
            else closeDetail();
          }
        }
      }
    });
  }
})();
