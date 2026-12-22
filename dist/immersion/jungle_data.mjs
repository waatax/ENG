// Cauldwell (2013/2018) & Field (2008) Greenhouse -> Jungle Connected Speech Decoding Lab.
// 24 high-frequency American connected-speech laws across 6 phonological families.
export const JUNGLE_CATEGORIES = [
  { id: 'fusion', label: '助動詞融合', desc: 'gonna / wanna / gotta / lemme / gimme' },
  { id: 'palatal', label: '顎化連音', desc: 'didja / whadja / dontcha / betcha' },
  { id: 'flapt', label: '美式閃音與消 T', desc: 'Flap-T (/ɾ/) 與 nt 融化' },
  { id: 'hdropping', label: '代名詞 H 消音', desc: 'tell ’em / ask ’er / for ’em' },
  { id: 'reduction', label: '重音壓縮弱讀', desc: 'woulda / coulda / kinda / outta' },
  { id: 'elision', label: '高速日常省略', desc: 'dunno / jeet yet / up to / supposed to' }
];

export const JUNGLE_DRILLS = [
  // 1. Fusion
  {
    id: 'jg-01', category: 'fusion',
    greenhouse: 'I am going to grab a quick coffee before we start.',
    jungleDisplay: 'I’mma gonna grab a quick coffee b’fore we start.',
    ipaGreenhouse: '/aɪ æm ˈɡoʊɪŋ tuː ɡræb ə kwɪk ˈkɔːfi/',
    ipaJungle: '/aɪm ˈɡʌnə ɡræb ə kwɪk ˈkɔːfi bɪˈfɔːr wi stɑːrt/',
    targetChunk: 'going to → gonna',
    lawZh: '美式口語中，表示未來打算的 going to（後接動詞原形）幾乎 95% 融合為 gonna（/ˈɡʌnə/），但表「去某地」（going to Seattle）不可縮成 gonna。',
    mouthTipZh: '不要刻意把 g-o-i-n-g 尾音唸重，直接滑過 /ˈɡʌnə/，把重音留給後面的動詞 grab！',
    zh: '開始前我先去快速買杯咖啡。',
    acceptVariants: ['I am going to grab a quick coffee before we start', "I'm going to grab a quick coffee before we start", "I'm gonna grab a quick coffee before we start"],
    tvExample: '美劇辦公室開會前、朋友出門前每集必聽 5 次以上。'
  },
  {
    id: 'jg-02', category: 'fusion',
    greenhouse: 'Do you want to split an appetizer?',
    jungleDisplay: 'D’ya wanna split an appedizer?',
    ipaGreenhouse: '/duː juː wɑːnt tuː splɪt ən ˈæpətaɪzər/',
    ipaJungle: '/dʒə ˈwɑːnə splɪɾ ən ˈæpəˌtaɪzər/',
    targetChunk: 'Do you want to → D’ya wanna',
    lawZh: 'Do you 壓縮為輕短的 /dʒə/ 或 /dəjə/，want to 融合成 wanna（/ˈwɑːnə/）；split an 還發生 t 閃音連讀。',
    mouthTipZh: '整句四個機能詞（Do you want to）壓縮成半秒的 “D’ya wanna”，真正清楚的是 split 和 appetizer。',
    zh: '你想不想合點一份開胃菜？',
    acceptVariants: ['Do you want to split an appetizer', 'Do you wanna split an appetizer'],
    tvExample: '餐廳聚餐、約吃飯最自然的美式問法。'
  },
  {
    id: 'jg-03', category: 'fusion',
    greenhouse: 'You have got to see how this episode ends.',
    jungleDisplay: 'Ya godda see how this episode ends.',
    ipaGreenhouse: '/juː hæv ɡɑːt tuː siː haʊ ðɪs ˈɛpɪsoʊd ɛndz/',
    ipaJungle: '/jə ˈɡɑːɾə siː haʊ ðɪs ˈɛpɪsoʊd ɛndz/',
    targetChunk: 'have got to → gotta (/ˈɡɑːɾə/)',
    lawZh: '口語常直接省去 have，got to 雙 t 弱化為單一閃音 /ɾ/ 變成 gotta（語感像「你非看不可！」）。',
    mouthTipZh: '舌尖輕彈上齒齦一次發出 /ɾ/，聽起來非常像輕快的 “godda”。',
    zh: '你一定要看這集結尾怎麼演。',
    acceptVariants: ['You have got to see how this episode ends', "You've got to see how this episode ends", 'You got to see how this episode ends', 'You gotta see how this episode ends'],
    tvExample: '朋友推坑美劇、推薦餐廳必講句。'
  },
  {
    id: 'jg-04', category: 'fusion',
    greenhouse: 'Let me check my calendar and give me two minutes.',
    jungleDisplay: 'Lemme check my calendar an’ gimme two minnits.',
    ipaGreenhouse: '/lɛt mi tʃɛk maɪ ˈkælɪndər ænd ɡɪv mi tuː ˈmɪnɪts/',
    ipaJungle: '/ˈlɛmi tʃɛk maɪ ˈkælɪndər ən ˈɡɪmi tuː ˈmɪnɪts/',
    targetChunk: 'Let me → lemme / Give me → gimme',
    lawZh: '字尾塞音 /t/ 與摩擦音 /v/ 遇到後面的鼻音 /m/ 產生同化（assimilation），直接融化成 /ˈlɛmi/ 與 /ˈɡɪmi/。',
    mouthTipZh: '念 lemme 時雙唇直接閉合進 m，省略 t 的爆破；gimme 同理，省略 v 的咬唇。',
    zh: '讓我查一下行事曆，給我兩分鐘。',
    acceptVariants: ['Let me check my calendar and give me two minutes', 'Lemme check my calendar and gimme two minutes'],
    tvExample: '職場約時間、電話裡請對方稍等每天都聽得到。'
  },

  // 2. Palatalization (Yod-Coalescence)
  {
    id: 'jg-05', category: 'palatal',
    greenhouse: 'What did you end up telling him?',
    jungleDisplay: 'Whadja end up tellin’ ’em?',
    ipaGreenhouse: '/wʌt dɪd juː ɛnd ʌp ˈtɛlɪŋ hɪm/',
    ipaJungle: '/ˈwʌdʒə ɛnd ʌp ˈtɛlɪn əm/',
    targetChunk: 'What did you → Whadja (/ˈwʌdʒə/)',
    lawZh: '美語聽力頭號大魔王！/d/ + /j/ 相撞發生顎化（palatalization）變成 /dʒ/（類似中文「吉」的聲母），三個字壓成兩音節 whadja。',
    mouthTipZh: '別去數三個獨立字，把 “Whadja” 當作一個固定聲音塊來辨識！',
    zh: '你最後到底跟他說了什麼？',
    acceptVariants: ['What did you end up telling him', 'What did you end up telling them'],
    tvExample: '美劇八卦追問、事後回顧現場的高頻開場白。'
  },
  {
    id: 'jg-06', category: 'palatal',
    greenhouse: 'Did you hear what happened at the meeting?',
    jungleDisplay: 'Didja hear what happ’nd at the meedin’?',
    ipaGreenhouse: '/dɪd juː hɪr wʌt ˈhæpənd æt ðə ˈmiːtɪŋ/',
    ipaJungle: '/ˈdɪdʒə hɪr wʌʔ ˈhæpənd ət ðə ˈmiːɾɪŋ/',
    targetChunk: 'Did you → Didja (/ˈdɪdʒə/)',
    lawZh: 'Did 的尾音 /d/ 遇上 you 的 /j/，融合為 /dʒə/，速度更快時甚至只剩一個極輕的 “Ja hear…?”。',
    mouthTipZh: '練習把 “Didja” 當輕拍，緊接著把重音砸在動詞 hear 上。',
    zh: '你有聽說會議上發生什麼事嗎？',
    acceptVariants: ['Did you hear what happened at the meeting'],
    tvExample: '茶水間、美劇走廊閒聊最常見起手式。'
  },
  {
    id: 'jg-07', category: 'palatal',
    greenhouse: 'Don’t you think we should wait until Monday?',
    jungleDisplay: 'Dontcha think we sh’d wait ’til Monday?',
    ipaGreenhouse: '/doʊnt juː θɪŋk wi ʃʊd weɪt ʌnˈtɪl ˈmʌndeɪ/',
    ipaJungle: '/ˈdoʊntʃə θɪŋk wi ʃəd weɪʔ tɪl ˈmʌndeɪ/',
    targetChunk: 'Don’t you → Dontcha (/ˈdoʊntʃə/)',
    lawZh: '清塞音 /t/ 遇上 /j/ 發生顎化變成 /tʃ/（類似「吃」的無聲輕滑），don’t you → dontcha，won’t you → wontcha，can’t you → cantcha。',
    mouthTipZh: '注意區分：d + y → /dʒ/（didja），t + y → /tʃ/（dontcha / whatcha / gotcha）。',
    zh: '你不覺得我們應該等到週一嗎？',
    acceptVariants: ["Don't you think we should wait until Monday", 'Do not you think we should wait until Monday', "Don't you think we should wait till Monday"],
    tvExample: '朋友商量決策、伴侶委婉提出建議必用句。'
  },
  {
    id: 'jg-08', category: 'palatal',
    greenhouse: 'Could you send me the link when you get a chance?',
    jungleDisplay: 'Couldja sen’ me the link when ya gedda chance?',
    ipaGreenhouse: '/kʊd juː sɛnd mi ðə lɪŋk wɛn juː ɡɛt ə tʃæns/',
    ipaJungle: '/ˈkʊdʒə sɛn mi ðə lɪŋk wɛn jə ˈɡɛɾə tʃæns/',
    targetChunk: 'Could you → Couldja / get a → gedda',
    lawZh: 'Could you / Would you 穩定顎化成 couldja / wouldja；get a 變成閃音 gedda。整句禮貌又極度自然。',
    mouthTipZh: '“when ya gedda chance” 是美國人最愛加在請求句尾的減壓語塊（「有空的時候再弄就好」）。',
    zh: '你有空的時候可以傳連結給我嗎？',
    acceptVariants: ['Could you send me the link when you get a chance'],
    tvExample: '遠距工作、同事私訊與語音訊息高頻神句。'
  },

  // 3. Flap-T & Vanishing-T
  {
    id: 'jg-09', category: 'flapt',
    greenhouse: 'What about it makes you feel hesitant?',
    jungleDisplay: 'Whadda-boud-it makes ya feel hesiden’?',
    ipaGreenhouse: '/wʌt əˈbaʊt ɪt meɪks juː fiːl ˈhɛzɪtənt/',
    ipaJungle: '/ˈwʌɾəˌbaʊɾɪt meɪks jə fiːl ˈhɛzɪɾənt/',
    targetChunk: 'What about it → Whaddaboudit',
    lawZh: '當 /t/ 夾在兩個母音之間且後方無重音時，美語全轉成閃音 /ɾ/（極輕的 d 音）。這三個字連續觸發兩次閃音！',
    mouthTipZh: '把 What about it 連成一個四音節單字來聽：whad-da-boud-it。',
    zh: '這件事裡是哪個部分讓你覺得猶豫？',
    acceptVariants: ['What about it makes you feel hesitant'],
    tvExample: '交心聊天、深度詢問對方內心顧慮的溫柔問句。'
  },
  {
    id: 'jg-10', category: 'flapt',
    greenhouse: 'I got a better seat near the center aisle.',
    jungleDisplay: 'I godda bedder seat near the cenner aisle.',
    ipaGreenhouse: '/aɪ ɡɑːt ə ˈbɛtər siːt nɪr ðə ˈsɛntər aɪl/',
    ipaJungle: '/aɪ ˈɡɑːɾə ˈbɛɾər siːʔ nɪr ðə ˈsɛnər aɪl/',
    targetChunk: 'got a / better / center → godda / bedder / cenner',
    lawZh: '除了母音間閃音（got a, better），美語在 n 後接非重音 t 時常完全省略 t：center → cenner, internet → innernet, interview → innerview, twenty → twenny！',
    mouthTipZh: '別等著聽清脆的 /t/，記住 “n + 非重音 t” 在美語中常像蒸發了一樣。',
    zh: '我拿到一個靠近中間走道、視野更好的座位。',
    acceptVariants: ['I got a better seat near the center aisle'],
    tvExample: '看球賽、搭飛機、聊演講與面試（innerview）天天出現。'
  },
  {
    id: 'jg-11', category: 'flapt',
    greenhouse: 'She wanted to check the internet before the interview.',
    jungleDisplay: 'She wannid ta check the innernet b’fore the innerview.',
    ipaGreenhouse: '/ʃi ˈwɑːntɪd tuː tʃɛk ði ˈɪntərnɛt bɪˈfɔːr ði ˈɪntərvjuː/',
    ipaJungle: '/ʃi ˈwɑːnɪd tə tʃɛk ði ˈɪnərnɛʔ bɪˈfɔːr ði ˈɪnərvjuː/',
    targetChunk: 'wanted / internet / interview（nt 消音）',
    lawZh: '三個字連環展示美式「n 後消 t」法則！不熟悉這個規律的人，在新聞或 Podcast 聽到 innerview 會愣半秒。',
    mouthTipZh: '聽力上直接把 /ˈɪnərvjuː/ 綁定到 interview，大腦反應立刻快一倍。',
    zh: '她在面試前想先上網查一下資料。',
    acceptVariants: ['She wanted to check the internet before the interview'],
    tvExample: 'NPR 新聞訪談、求職主題美劇必出現的三大詞。'
  },
  {
    id: 'jg-12', category: 'flapt',
    greenhouse: 'Put it on the counter and let it cool for a bit.',
    jungleDisplay: 'Puddit on the couner an’ leddit cool fer a bit.',
    ipaGreenhouse: '/pʊt ɪt ɑːn ðə ˈkaʊntər ænd lɛt ɪt kuːl fɔːr ə bɪt/',
    ipaJungle: '/ˈpʊɾɪɾ ɑːn ðə ˈkaʊnər ən ˈlɛɾɪʔ kuːl fər ə bɪt/',
    targetChunk: 'Put it / let it → puddit / leddit',
    lawZh: '短動詞字尾 t 接代名詞 it，跨字邊界形成母音夾心，100% 轉為極順滑的閃音：put it, let it, get it, forget it, cut it out！',
    mouthTipZh: '練習連念五組黃金節拍：puddit, leddit, geddit, forgeddit, cuddit out。',
    zh: '把它放在流理台上，先放涼一下。',
    acceptVariants: ['Put it on the counter and let it cool for a bit'],
    tvExample: '廚房、居家生活場景與烹飪節目（如 The Bear）高頻句。'
  },

  // 4. H-Dropping & Pronoun Shrinking
  {
    id: 'jg-13', category: 'hdropping',
    greenhouse: 'Tell him I will call him back after lunch.',
    jungleDisplay: 'Tell ’em I’ll call ’em back after lunch.',
    ipaGreenhouse: '/tɛl hɪm aɪ wɪl kɔːl hɪm bæk ˈæftər lʌntʃ/',
    ipaJungle: '/ˈtɛləm aɪl ˈkɔːləm bæk ˈæftər lʌntʃ/',
    targetChunk: 'Tell him / call him → Tell ’em / call ’em',
    lawZh: '非重讀的代名詞 him / her / his / them 在句中幾乎一律丟掉字首 /h/ 或 /ð/，直接黏到前一個動詞尾音上！',
    mouthTipZh: '注意！沒有對比強調時，tell him 和 tell them 聽起來幾乎都像 /ˈtɛləm/，要靠前後文判斷單複數！',
    zh: '跟他說我午飯後再回電給他。',
    acceptVariants: ['Tell him I will call him back after lunch', "Tell him I'll call him back after lunch", "Tell them I'll call them back after lunch"],
    tvExample: '所有美劇電話留言與轉達訊息的標準真實音色。'
  },
  {
    id: 'jg-14', category: 'hdropping',
    greenhouse: 'Ask her if she heard back from her doctor.',
    jungleDisplay: 'Ask ’er if she heard back from ’er doctor.',
    ipaGreenhouse: '/æsk hɜːr ɪf ʃi hɜːrd bæk frʌm hɜːr ˈdɑːktər/',
    ipaJungle: '/ˈæskər ɪf ʃi hɜːrd bæk frəm ər ˈdɑːktər/',
    targetChunk: 'Ask her → Ask ’er / from her → from ’er',
    lawZh: '動詞後面的 her 丟掉 /h/，跟前面的 k 連讀成 “asker”；但若在句首或特別強調「是她不是他」，/h/ 就會保留。',
    mouthTipZh: '別期待聽到獨立的 “her”，聽前面輔音加上一個輕輕的捲舌尾音 /-ər/。',
    zh: '問問看她有沒有收到醫師的回覆。',
    acceptVariants: ['Ask her if she heard back from her doctor'],
    tvExample: '關心親友近況、醫療劇與家庭劇高頻日常句。'
  },
  {
    id: 'jg-15', category: 'hdropping',
    greenhouse: 'Give them a heads-up before the schedule shifts.',
    jungleDisplay: 'Giv ’em a heads-up b’fore the schedule shifts.',
    ipaGreenhouse: '/ɡɪv ðɛm ə hɛdz ʌp bɪˈfɔːr ðə ˈskɛdʒuːl ʃɪfts/',
    ipaJungle: '/ˈɡɪvəm ə hɛdz ʌp bɪˈfɔːr ðə ˈskɛdʒuːl ʃɪfts/',
    targetChunk: 'Give them → Giv ’em',
    lawZh: 'give them 縮成 /ˈɡɪvəm/，幾乎跟單字 rhythm 的韻律一樣輕快；heads-up 是超常用美式口語「提前打個招呼／預告」。',
    mouthTipZh: '把 “Give them a” 唸成三連音輕拍 /ˈɡɪvəmə/，重音放在 heads-up！',
    zh: '排程變動前先跟他們打聲招呼。',
    acceptVariants: ['Give them a heads-up before the schedule shifts', 'Give them a heads up before the schedule shifts'],
    tvExample: '美國職場協作最常聽到的體貼提醒。'
  },
  {
    id: 'jg-16', category: 'hdropping',
    greenhouse: 'Wait for him outside — he forgot his keys again.',
    jungleDisplay: 'Wait for ’em outside — he forgot ’is keys again.',
    ipaGreenhouse: '/weɪt fɔːr hɪm ˌaʊtˈsaɪd | hi fərˈɡɑːt hɪz kiːz əˈɡɛn/',
    ipaJungle: '/weɪʔ fər əm aʊtˈsaɪd | hi fərˈɡɑːɾ ɪz kiːz əˈɡɛn/',
    targetChunk: 'for him → for ’em / forgot his → forgod-is',
    lawZh: '介系詞 for 弱讀為 /fər/，緊接著吞掉 him 的 h；forgot his 同時發生閃音 t + H 消音，聽起來像 “forgod-is”！',
    mouthTipZh: '遇到動詞 + his（lost his, left his, took his），h 幾乎都不發音，直接連讀！',
    zh: '在外面等他一下——他又忘帶鑰匙了。',
    acceptVariants: ['Wait for him outside he forgot his keys again'],
    tvExample: '情境喜劇出門戲的經典橋段。'
  },

  // 5. Schwa Reductions & Linking
  {
    id: 'jg-17', category: 'reduction',
    greenhouse: 'I should have texted you the minute I landed.',
    jungleDisplay: 'I shoulda tex’ed ya the minnit I landed.',
    ipaGreenhouse: '/aɪ ʃʊd hæv ˈtɛkstɪd juː ðə ˈmɪnɪt aɪ ˈlændɪd/',
    ipaJungle: '/aɪ ˈʃʊɾə ˈtɛkstɪdʒə ðə ˈmɪnɪɾ aɪ ˈlændɪd/',
    targetChunk: 'should have → shoulda (/ˈʃʊɾə/)',
    lawZh: '情態助動詞 + have 在口語中全弱化為 -a（/ə/）：would have → woulda, could have → coulda, should have → shoulda, must have → musta！',
    mouthTipZh: '注意書寫時絕對不能寫成 should of（那是母語者常犯的拼字錯），但聽力必須秒懂 /ˈʃʊɾə/ 就是 should have！',
    zh: '我一降落就該立刻傳訊息給你的。',
    acceptVariants: ['I should have texted you the minute I landed', "I should've texted you the minute I landed"],
    tvExample: '道歉、事後懊悔時出現率 100%！'
  },
  {
    id: 'jg-18', category: 'reduction',
    greenhouse: 'You could have fooled me — you looked totally calm.',
    jungleDisplay: 'Ya coulda fooled me — ya looked todally calm.',
    ipaGreenhouse: '/juː kʊd hæv fuːld mi | juː lʊkt ˈtoʊtəli kɑːm/',
    ipaJungle: '/jə ˈkʊɾə fuːld mi | jə lʊk ˈtoʊɾəli kɑːm/',
    targetChunk: 'could have → coulda',
    lawZh: '“You could’ve fooled me!” 是超道地的美式讚嘆／打趣（「完全看不出來耶！我還以為你超鎮定！」），could have 壓成 /ˈkʊɾə/。',
    mouthTipZh: '重音落在 fooled 與 calm，前面的 “Ya coulda” 像起跑助滑。',
    zh: '我完全看不出來耶——你看起來超鎮定的。',
    acceptVariants: ['You could have fooled me you looked totally calm', "You could've fooled me you looked totally calm"],
    tvExample: '朋友演講或面試完說自己超緊張時，最溫暖又道地的回應。'
  },
  {
    id: 'jg-19', category: 'reduction',
    greenhouse: 'I am kind of burnt out, so I am staying out of drama.',
    jungleDisplay: 'I’m kinda burnt out, so I’m stayin’ outta drama.',
    ipaGreenhouse: '/aɪ æm kaɪnd ʌv bɜːrnt aʊt soʊ aɪ æm ˈsteɪɪŋ aʊt ʌv ˈdrɑːmə/',
    ipaJungle: '/aɪm ˈkaɪndə bɜːrnʔ aʊt soʊ aɪm ˈsteɪɪn ˈaʊɾə ˈdrɑːmə/',
    targetChunk: 'kind of → kinda / out of → outta',
    lawZh: 'of 在口語幾乎永遠丟掉 /v/ 變成弱母音 /ə/：kind of → kinda, sort of → sorta, lot of → lodda, out of → outta, cup of → cuppa。',
    mouthTipZh: 'kinda / sorta 同時也是美語最重要的「柔化語氣（hedging）」工具，讓語氣不那麼生硬。',
    zh: '我有點累壞了，所以最近不想沾任何是非八卦。',
    acceptVariants: ['I am kind of burnt out so I am staying out of drama', "I'm kind of burnt out so I'm staying out of drama", "I'm kinda burnt out so I'm staying out of drama"],
    tvExample: '日常跟朋友聊近況、職場避開八卦高頻句。'
  },
  {
    id: 'jg-20', category: 'reduction',
    greenhouse: 'That must have taken a lot of nerve to say out loud.',
    jungleDisplay: 'That musta taken a lodda nerve ta say out loud.',
    ipaGreenhouse: '/ðæt mʌst hæv ˈteɪkən ə lɑːt ʌv nɜːrv tuː seɪ aʊt laʊd/',
    ipaJungle: '/ðæʔ ˈmʌstə ˈteɪkən ə ˈlɑːɾə nɜːrv tə seɪ aʊʔ laʊd/',
    targetChunk: 'must have → musta / a lot of → a lodda',
    lawZh: 'must have 弱化為 musta（表合理推測「一定……吧」）；a lot of 融合為 /ə ˈlɑːɾə/。',
    mouthTipZh: '這句本身就是極佳的「深度同理回應」——肯定對方坦白需要很大勇氣！',
    zh: '要把那句話親口說出來，一定需要很大的勇氣。',
    acceptVariants: ['That must have taken a lot of nerve to say out loud', "That must've taken a lot of nerve to say out loud"],
    tvExample: '情感劇與深夜交心對話中極具共鳴的回應。'
  },

  // 6. Rapid Conversational Elision
  {
    id: 'jg-21', category: 'elision',
    greenhouse: 'I do not know what they are planning for Friday.',
    jungleDisplay: 'I dunno what they’re plannin’ fer Friday.',
    ipaGreenhouse: '/aɪ duː nɑːt noʊ wʌt ðeɪ ɑːr ˈplænɪŋ fɔːr ˈfraɪdeɪ/',
    ipaJungle: '/aɪ dəˈnoʊ wʌʔ ðɛr ˈplænɪn fər ˈfraɪdeɪ/',
    targetChunk: 'I don’t know → I dunno (/aɪ dəˈnoʊ/)',
    lawZh: '美語最快、最高頻的縮音之一！三個音節壓成極軟的 “I dunno”，極快時甚至變成帶鼻音哼聲的 “uh-uh-no”。',
    mouthTipZh: '聽到前面輕輕滑過 /aɪdəˈnoʊ/ 時別卡住，立刻接住後面真正的資訊（what they’re planning）。',
    zh: '我不曉得他們週五有什麼打算。',
    acceptVariants: ['I do not know what they are planning for Friday', "I don't know what they're planning for Friday", "I don't know what they are planning for Friday", "I dunno what they're planning for Friday"],
    tvExample: '日常對話與美劇每分鐘都在出現的真實語速。'
  },
  {
    id: 'jg-22', category: 'elision',
    greenhouse: 'Did you eat yet, or do you want to grab tacos?',
    jungleDisplay: 'Jeet yet, or ya wanna grab tacos?',
    ipaGreenhouse: '/dɪd juː iːt jɛt ɔːr duː juː wɑːnt tuː ɡræb ˈtɑːkoʊz/',
    ipaJungle: '/dʒiːʔ jɛt ər jə ˈwɑːnə ɡræb ˈtɑːkoʊz/',
    targetChunk: 'Did you eat yet → Jeet yet?',
    lawZh: '美國日常最經典的極致連音！Did you (/dʒə/) 吞掉母音直接撞進 eat，三個字縮成一個單音節 “Jeet?”！',
    mouthTipZh: '這是 Cauldwell 稱為「語音叢林（Jungle）」的代表作——字典裡根本查不到，但美國街頭每天聽一百次！',
    zh: '你吃飯了沒？還是想一起去吃墨西哥捲餅？',
    acceptVariants: ['Did you eat yet or do you want to grab tacos', 'Did you eat yet or do you wanna grab tacos', 'Did you eat yet or you want to grab tacos'],
    tvExample: '下班約飯、室友回家第一句問候。'
  },
  {
    id: 'jg-23', category: 'elision',
    greenhouse: 'What are you up to this weekend?',
    jungleDisplay: 'Whatcha up to this weekend? / Whaddaya up to?',
    ipaGreenhouse: '/wʌt ɑːr juː ʌp tuː ðɪs ˈwiːkɛnd/',
    ipaJungle: '/ˈwʌɾəjə ʌp tuː ðɪs ˈwiːkɛnd/',
    targetChunk: 'What are you → Whaddaya / Whatcha',
    lawZh: 'What are you 在自然美語裡壓成 /ˈwʌɾəjə/（甚至縮成 whatcha）；be up to 是最道地的問候語「最近在忙什麼／週末打算幹嘛」。',
    mouthTipZh: '比教科書的 “What are your plans for the weekend?” 自然十倍！',
    zh: '你這週末有什麼安排／打算幹嘛？',
    acceptVariants: ['What are you up to this weekend', "What're you up to this weekend"],
    tvExample: '跟同事、朋友週五下午閒聊破冰的黃金第一句。'
  },
  {
    id: 'jg-24', category: 'elision',
    greenhouse: 'I was supposed to call them, so I might as well do it now.',
    jungleDisplay: 'I wuz s’posta call ’em, so I mide-az-well do it now.',
    ipaGreenhouse: '/aɪ wʌz səˈpoʊzd tuː kɔːl ðɛm soʊ aɪ maɪt æz wɛl duː ɪt naʊ/',
    ipaJungle: '/aɪ wəz ˈspoʊstə ˈkɔːləm soʊ aɪ ˌmaɪɾəzˈwɛl duː ɪʔ naʊ/',
    targetChunk: 'supposed to → s’posta / might as well → mide-az-well',
    lawZh: 'supposed to 的首音節弱化且 /zd + t/ 合併清化為 /ˈspoʊstə/；might as well 連讀為閃音 /ˌmaɪɾəzˈwɛl/（「乾脆就順便……」）。',
    mouthTipZh: '這兩個片語在日常對話出現率極高：used to (/ˈjuːstə/)、supposed to (/ˈspoʊstə/)、might as well (/ˌmaɪɾəzˈwɛl/)。',
    zh: '我本來就該打給他們，乾脆現在就打一打吧。',
    acceptVariants: ['I was supposed to call them so I might as well do it now'],
    tvExample: '日常決定與美劇生活片段超高頻雙神句。'
  }
];

export const JUNGLE_BY_ID = new Map(JUNGLE_DRILLS.map(item => [item.id, item]));
