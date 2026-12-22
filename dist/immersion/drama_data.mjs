// Authentic multi-turn American TV drama & sitcom scenes with Cauldwell Greenhouse -> Jungle phonological decoding & subtext.
export const DRAMA_SCENES = [
  {
    id: 'drama-diner',
    genre: '美式溫馨喜劇／生活劇',
    vibe: 'Friends / Ted Lasso 氛圍',
    level: 'B1–B2',
    title: 'Late-Night Diner After a Rough Pitch',
    settingZh: '週四晚上十點半，曼哈頓街角 24 小時美式餐館。Maya 剛經歷一場搞砸的提案簡報，好友 Ben 點了兩盤薯條陪她喘口氣。',
    predictPrompt: '好友剛搞砸重要提案，嘴上卻說 “I’m totally fine”。聽聽看她語氣裡的真實情緒，以及 Ben 怎麼用幽默接住她。',
    characters: [
      { name: 'Ben', roleZh: '懂她的老友', pitch: 0.92, rate: 1.0 },
      { name: 'Maya', roleZh: '剛搞砸提案的設計師', pitch: 1.12, rate: 1.03 }
    ],
    turns: [
      {
        speaker: 'Ben',
        en: 'Alright, spill it. How bad was the pitch, really?',
        jungle: 'A’right, spill it. How bad wuzza pitch, really?',
        ipa: '/ɔːˈraɪt spɪl ɪt | haʊ bæd wəzə pɪtʃ ˈrɪli/',
        phonicsTag: '弱讀與連音：was the → wuzza',
        zh: '好啦，老實招來。那場提案到底有多慘？',
        subtextZh: '「我知道你一定在硬撐，在我面前不用裝沒事。」',
        emotion: '溫暖調侃'
      },
      {
        speaker: 'Maya',
        en: 'Honestly? I’m totally fine. I just accidentally called the client by our competitor’s name. Twice.',
        jungle: 'Hones’ly? I’m todally fine. I jus’ acciden’ally called the client by our compe’idor’s name. Twice.',
        ipa: '/ˈɑːnəsli aɪm ˈtoʊɾəli faɪn/',
        phonicsTag: '閃音 Flap-T：totally → todally；t 消音：honestly → hones’ly',
        zh: '老實說？我完全沒事。我只是不小心把客戶叫成我們競爭對手的公司名。兩次。',
        subtextZh: '典型美劇反諷（deadpan sarcasm）！嘴上說 totally fine，其實尷尬到想鑽地洞。',
        emotion: '苦笑自嘲'
      },
      {
        speaker: 'Ben',
        en: 'Ooh. Okay, yeah, that’s gonna sting for a minute. What did they do?',
        jungle: 'Ooh. Okay, yeah, that’s gonna sting fer a minnit. Whadja—I mean, whad they do?',
        ipa: '/ðæts ˈɡʌnə stɪŋ fər ə ˈmɪnɪt | wʌd ðeɪ duː/',
        phonicsTag: 'going to → gonna；for a → fer a',
        zh: '喔……好吧，那確實會痛個好一陣子。他們當時什麼反應？',
        subtextZh: '不急著給假安慰（「沒事啦」），先大方承認這真的很糗，反而讓人安心。',
        emotion: '同情憋笑'
      },
      {
        speaker: 'Maya',
        en: 'Their VP just stared at me and went, “Bold strategy.” I wanted the floor to swallow me whole.',
        jungle: 'Their VP jus’ stared at me an’ went, “Bold stradegy.” I wannid the floor ta swallow me whole.',
        ipa: '/ˈwɑːnɪd ðə flɔːr tə ˈswɑːloʊ mi hoʊl/',
        phonicsTag: 'wanted → wannid（nt 融化）；to → ta；strategy → stradegy',
        zh: '他們副總就盯著我說了一句：「好大膽的策略。」我當下只想讓地板把我整個人吞了。',
        subtextZh: '“went” 在美式口語常當「說（said）」用！副總的 “Bold strategy” 也是極冷的職場酸話。',
        emotion: '崩潰重演'
      },
      {
        speaker: 'Ben',
        en: 'Hey, if it makes you feel any better, last year I emailed my boss a meme about quitting instead of the budget.',
        jungle: 'Hey, if it makes ya feel any bedder, las’ year I emailed my boss a meme ’bout quiddin’ instead-a the budgit.',
        ipa: '/meɪks jə fiːl ˈɛni ˈbɛɾər | ɪnˈstɛɾə ðə ˈbʌdʒɪt/',
        phonicsTag: 'you → ya；better → bedder；instead of → instead-a',
        zh: '嘿，如果能讓你感覺好一點，我去年把一張想離職的迷因當成預算表寄給了我老闆。',
        subtextZh: '用「自曝更糗的黑歷史」來陪對方一起笑，是美式友誼最常見的降壓方式。',
        emotion: '自嘲救援'
      },
      {
        speaker: 'Maya',
        en: 'Wait — you never told me that! How do you still have a job?',
        jungle: 'Wait — ya never tol’ me that! How do ya still have a job?',
        ipa: '/jə ˈnɛvər toʊl mi ðæt | haʊ dʒə stɪl hæv ə dʒɑːb/',
        phonicsTag: 'told me → tol’ me（輔音群 d 脫落）；do you → do ya / d’ya',
        zh: '等一下——你從來沒跟我說過這件事！你怎麼現在還有工作？',
        subtextZh: '終於被逗笑、從自責迴圈裡被拉出來了！',
        emotion: '破涕而笑'
      },
      {
        speaker: 'Ben',
        en: 'Turns out he thought it was hilarious. Eat your fries—tomorrow we’ll write a killer follow-up email.',
        jungle: 'Turns out he thought it wuz hilarious. Eat yer fries—ta’morrow we’ll wride a killer follow-up email.',
        ipa: '/tɜːrnz aʊt hi θɔːt ɪt wəz hɪˈlɛriəs | iːt jər fraɪz/',
        phonicsTag: 'your → yer；write a → wride a（閃音連讀）',
        zh: '結果他覺得超好笑。快吃薯條吧——明天我們一起寫一封超強的跟進信把場子救回來。',
        subtextZh: '先同理＋幽默解圍，最後才溫柔拉回「明天我們一起解決」（we’ll）。',
        emotion: '可靠暖心'
      }
    ],
    phrases: [
      { phrase: 'spill it', meaningZh: '快招來、全盤托出', registerZh: '美劇摯友間超高頻口語', example: 'You’ve been smiling at your phone for ten minutes—spill it!' },
      { phrase: 'that’s gonna sting', meaningZh: '那可真夠嗆／會難受一陣子', registerZh: '真實口語同理表達', example: 'Losing in the final ten seconds—ouch, that’s gonna sting.' },
      { phrase: 'want the floor to swallow me whole', meaningZh: '尷尬到想找地洞鑽進去', registerZh: '生動美式慣用語', example: 'When my voice cracked onstage, I wanted the floor to swallow me whole.' },
      { phrase: 'turns out', meaningZh: '結果原來（出乎意料）', registerZh: '日常敘事超高頻轉折', example: 'I was dreading the meeting, but turns out we were on the same page.' }
    ],
    questions: [
      {
        type: 'blind',
        prompt: 'Maya 為什麼覺得自己把簡報徹底搞砸了？',
        options: [
          '她兩度把客戶叫成競爭對手的公司名，還被對方副總酸了一句。',
          '她忘記帶筆電，導致簡報被迫取消。',
          '她不小心把離職迷因寄給了客戶副總。'
        ],
        answer: 0,
        evidenceTurn: 1,
        why: 'Maya 在第二輪說 accidentally called the client by our competitor’s name. Twice.，第四輪補充副總冷冷回了一句 “Bold strategy.”。',
        wrong: {
          '1': '文中完全沒提到忘帶筆電或取消簡報。',
          '2': '寄錯離職迷因給老闆是 Ben 去年自己的糗事（第五輪），不是 Maya 今天發生的事。'
        }
      },
      {
        type: 'subtext',
        prompt: '在第四輪裡，客戶副總盯著 Maya 說 “Bold strategy.”，這句話的真正潛台詞是什麼？',
        options: [
          '冷嘲熱諷：「在我們面前叫出對手的名號，你可真敢啊。」',
          '真心讚美她的商業策略大膽創新，決定立刻簽約。',
          '提醒她把簡報字體調成粗體（bold）。'
        ],
        answer: 0,
        evidenceTurn: 3,
        why: '這句源自美式流行文化與日常反諷（deadpan sarcasm），表面誇「策略大膽」，實則冷冷點破一個重大失誤，難怪 Maya 想鑽地洞。',
        wrong: {
          '1': '如果副總真心讚美，Maya 不會接著說 I wanted the floor to swallow me whole。',
          '2': 'bold 在這裡指「大膽」，不是排版粗體。'
        }
      }
    ],
    shadowTurnIndices: [1, 2, 4, 6]
  },
  {
    id: 'drama-kitchen',
    genre: '高張力職場職人劇',
    vibe: 'The Bear 節奏與張力',
    level: 'B2–C1',
    title: 'Dinner Rush & Micromanagement Clash',
    settingZh: '週五晚上七點半的繁忙餐廳出餐口。主廚 Elena 盯場過緊，副主廚 Marcus 終於在空檔把話攤開說。',
    predictPrompt: '在高壓職場裡，兩人語速飛快、句子常省略主詞。注意聽他們怎麼從「火藥味」轉向「界線協調」。',
    characters: [
      { name: 'Elena', roleZh: '緊繃的主廚', pitch: 1.08, rate: 1.08 },
      { name: 'Marcus', roleZh: '冷靜但受夠的副主廚', pitch: 0.88, rate: 1.02 }
    ],
    turns: [
      {
        speaker: 'Elena',
        en: 'Marcus, are you sure that sea bass isn’t over? Don’t send it if it’s dry.',
        jungle: 'Marcus, y’sure that sea bass izn’t over? Don’ sen’ it if it’s dry.',
        ipa: '/jə ʃʊr ðæt siː bæs ˈɪzənt ˈoʊvər | doʊn sɛn ɪt/',
        phonicsTag: 'are you → y’sure；send it → sen’ it',
        zh: 'Marcus，你確定那塊鱸魚沒煎過頭？乾掉了就別出菜。',
        subtextZh: '其實是自己焦慮今晚評鑑，忍不住用挑剔語氣介入下屬專業。',
        emotion: '焦躁緊繃'
      },
      {
        speaker: 'Marcus',
        en: 'I’ve pulled forty of these tonight, Chef. You gotta let me run my station.',
        jungle: 'I’ve pulled fordy-a these ta’night, Chef. Ya godda lemme run my station.',
        ipa: '/ˈfɔːrɾi ə ðiːz təˈnaɪt | jə ˈɡɑːɾə ˈlɛmi rʌn/',
        phonicsTag: 'got to → godda；let me → lemme；forty of → fordy-a',
        zh: '主廚，我今晚已經出四十份這道菜了。你得放手讓我管好我的崗位。',
        subtextZh: '保持專業稱呼（Chef），但清楚劃出紅線：別再盯著我的手做事。',
        emotion: '壓抑但堅定'
      },
      {
        speaker: 'Elena',
        en: 'I’m not hovering for fun—table six is a food critic and we’re already six minutes behind.',
        jungle: 'I’m not hoverin’ fer fun—table six is a food cridic an’ we’re a’ready six minnits behind.',
        ipa: '/ˈhʌvərɪŋ fər fʌn | ˈkrɪɾɪk ən wɪr ɔːˈrɛdi/',
        phonicsTag: 'ing 尾音口語弱化 → in’；critic → cridic；already → a’ready',
        zh: '我不是好玩才在你旁邊晃——六號桌坐著美食評論家，而且我們已經落後六分鐘了。',
        subtextZh: '說出真正的壓力源，替自己辯護，同時承認並非針對他。',
        emotion: '焦急坦白'
      },
      {
        speaker: 'Marcus',
        en: 'Then tell me that! Hovering over my shoulder doesn’t speed up the pan, it just rattles the line.',
        jungle: 'Then tell me that! Hoverin’ over my shoulder duzn’t speed up the pan, it jus’ raddles the line.',
        ipa: '/ˈdʌzənt spiːd ʌp ðə pæn | ɪt dʒʌs ˈræɾəlz ðə laɪn/',
        phonicsTag: 'rattles → raddles（Flap-T）；just → jus’',
        zh: '那你就直接告訴我！盯在我肩膀後面不會讓鍋子熟得更快，只會讓整個出餐線軍心大亂。',
        subtextZh: '不罵人，直接點出「微管理帶來的反效果（rattles the line）」。',
        emotion: '直球溝通'
      },
      {
        speaker: 'Elena',
        en: 'Fair enough. My bad. Tell me what you need so we get table six out clean.',
        jungle: 'Fair ’nough. My bad. Tell me whatcha need so we get table six out clean.',
        ipa: '/fɛr ɪˈnʌf | maɪ bæd | tɛl mi ˈwʌtʃə niːd/',
        phonicsTag: 'what you → whatcha（t+y 顎化 /tʃ/）；enough → ’nough',
        zh: '說得有理。算我的錯。告訴我你需要什麼支援，我們把六號桌漂亮出菜。',
        subtextZh: '不浪費時間爭輸贏，一句 “Fair enough. My bad.” 立刻止血回歸任務！',
        emotion: '收回防備'
      },
      {
        speaker: 'Marcus',
        en: 'Give me ninety seconds on the garnish and call the runners. We got this.',
        jungle: 'Gimme ninedy seconds on the garnish an’ call the runners. We got this.',
        ipa: '/ˈɡɪmi ˈnaɪnɾi ˈsɛkəndz | wi ɡɑːt ðɪs/',
        phonicsTag: 'give me → gimme；ninety → ninedy',
        zh: '配菜再給我九十秒，你先叫跑菜員待命。我們搞得定。',
        subtextZh: '從衝突瞬間切換回戰友默契：“We got this.” 是美劇極具鼓舞力的結尾！',
        emotion: '重新對齊'
      }
    ],
    phrases: [
      { phrase: 'hover over (someone’s shoulder)', meaningZh: '在旁邊一直盯著看（讓人倍感壓力）', registerZh: '職場與生活超高頻動詞', example: 'It’s hard to think clearly when someone is hovering over your shoulder.' },
      { phrase: 'rattle (someone / the team)', meaningZh: '讓某人慌了手腳、動搖軍心', registerZh: '美劇高壓場景與體育新聞愛用字', example: 'One tough question early on rattled the rookie presenter.' },
      { phrase: 'Fair enough. My bad.', meaningZh: '你說得有道理，是我的錯。', registerZh: '零防備感的快速職場道歉公式', example: 'Fair enough—my bad for dropping this on you five minutes before closing.' },
      { phrase: 'We got this.', meaningZh: '沒問題，我們撐得住／搞得定。', registerZh: '美式口語團隊打氣神句', example: 'Take a breath—we’ve rehearsed this ten times. We got this.' }
    ],
    questions: [
      {
        type: 'blind',
        prompt: 'Elena 為什麼今晚特別緊盯著 Marcus 的出餐崗位？',
        options: [
          '六號桌坐著美食評論家，而且出餐進度已經延誤六分鐘。',
          'Marcus 今晚把四十份鱸魚全都煎焦了。',
          '她打算明天開除 Marcus，正在蒐集證據。'
        ],
        answer: 0,
        evidenceTurn: 2,
        why: 'Elena 在第三輪坦承 table six is a food critic and we’re already six minutes behind。',
        wrong: {
          '1': 'Marcus 說自己已經順利出四十份（pulled forty of these），用來證明自己經驗足夠，不是煎焦四十份。',
          '2': '兩人最後迅速和解協作，毫無開除之意。'
        }
      },
      {
        type: 'subtext',
        prompt: 'Elena 在第五輪說 “Fair enough. My bad.” 帶來了什麼人際效果？',
        options: [
          '不爭面子、乾脆認錯並轉問對方需要什麼支援，讓高張力衝突瞬間回到團隊合作。',
          '表面敷衍認錯，其實暗中威脅 Marcus 等等要扣薪水。',
          '表示她放棄六號桌的出菜品質。'
        ],
        answer: 0,
        evidenceTurn: 4,
        why: '在快節奏美式職場文化裡，Fair enough + My bad 是極高效率的衝突降溫句，接著問 Tell me what you need 立刻把主導權交回專業夥伴。',
        wrong: {
          '1': '後面緊接著問對方需要什麼協助，毫無威脅意味，Marcus 也馬上回應 We got this。',
          '2': '她說的是 get table six out clean（漂亮完美地出菜），並沒有放棄品質。'
        }
      }
    ],
    shadowTurnIndices: [1, 3, 4, 5]
  },
  {
    id: 'drama-roommate',
    genre: '冷面情境喜劇（反諷與潛台詞）',
    vibe: 'The Office / Modern Family 氛圍',
    level: 'B1–B2',
    title: 'The Passive-Aggressive Chore Audit',
    settingZh: '週六中午合租公寓廚房。水槽裡堆著兩天沒洗的平底鍋，Chloe 決定不再拐彎抹角，直接和室友 Sam 對質。',
    predictPrompt: '這段充滿美式「表面客氣、實則帶刺（passive-aggressive）」的室友對話！仔細抓出哪幾句話其實不是字面意思。',
    characters: [
      { name: 'Chloe', roleZh: '快爆炸的愛乾淨室友', pitch: 1.1, rate: 1.02 },
      { name: 'Sam', roleZh: '總說「正在泡水」的室友', pitch: 0.94, rate: 1.0 }
    ],
    turns: [
      {
        speaker: 'Chloe',
        en: 'Hey Sam, quick question — is that skillet still “soaking,” or are we officially raising a science experiment?',
        jungle: 'Hey Sam, quick question — is that skille’ still “soakin’,” or are we ’fficially raisin’ a science experimen’?',
        ipa: '/ɪz ðæt ˈskɪlɪt stɪl ˈsoʊkɪn/',
        phonicsTag: 'officially → ’fficially；詞尾 t 喉塞化',
        zh: '嘿 Sam，問一下——那口平底鍋現在還在「泡水」，還是我們已經正式在養科學實驗了？',
        subtextZh: '用幽默誇張戳破室友萬年藉口「我在泡水軟化油垢」。',
        emotion: '半開玩笑半抓狂'
      },
      {
        speaker: 'Sam',
        en: 'Whoa, okay, I was literally about to get to it after my call. No need to come in hot.',
        jungle: 'Whoa, okay, I wuz liderally abou’ ta gedda it after my call. No need ta come in hot.',
        ipa: '/aɪ wəz ˈlɪɾərəli əˈbaʊt tə ˈɡɛɾə ɪt/',
        phonicsTag: 'literally → liderally；get to → gedda；about to → abou’ ta',
        zh: '哇，好喔，我講完電話本來就要去洗了。不用一進來火藥味這麼重吧。',
        subtextZh: '被戳中痛點開始防衛：“come in hot” 指「一開場就氣勢洶洶衝進來」。',
        emotion: '尷尬防衛'
      },
      {
        speaker: 'Chloe',
        en: 'Sam, you said that on Thursday. I don’t wanna be the chore police, I just wanna make coffee without playing kitchen Tetris.',
        jungle: 'Sam, ya said that on Thursday. I don’ wanna be the chore police, I jus’ wanna make coffee wi’out playin’ kitchen Tetris.',
        ipa: '/aɪ doʊn ˈwɑːnə bi ðə tʃɔːr pəˈliːs/',
        phonicsTag: 'want to → wanna；don’t → don’；without → wi’out',
        zh: 'Sam，你週四也是這麼說的。我不想當家事糾察隊，我只是想泡杯咖啡，不用先在水槽玩俄羅斯方塊。',
        subtextZh: '把焦點從人身攻擊拉回具體困擾（泡咖啡沒空間），又用比喻（kitchen Tetris）保留一點幽默。',
        emotion: '坦白無奈'
      },
      {
        speaker: 'Sam',
        en: 'Alright, you got me. This week has been a blur and I totally dropped the ball.',
        jungle: 'A’right, ya got me. This week’s been a blur an’ I todally dropped the ball.',
        ipa: '/jə ɡɑːt mi | aɪ ˈtoʊɾəli drɑːpt ðə bɔːl/',
        phonicsTag: 'has been → ’s been；totally → todally',
        zh: '好啦，被你抓包了。這週忙到天昏地暗，這件事我確實搞砸了。',
        subtextZh: '放下防衛大方認帳：“you got me” ＋ “dropped the ball” 是極自然的美式承認疏忽。',
        emotion: '卸防認錯'
      },
      {
        speaker: 'Chloe',
        en: 'Look, I know you’ve been swamped. Next time just text me “SOS” instead of leaving a mystery pan in the sink.',
        jungle: 'Look, I know you’ve been swamped. Nex’ time jus’ tex’ me “SOS” instead-a leavin’ a mystery pan in the sink.',
        ipa: '/nɛks taɪm dʒʌs tɛks mi | ɪnˈstɛɾə ˈliːvɪŋ/',
        phonicsTag: 'next time → nex’ time；text me → tex’ me（輔音叢 t 脫落）',
        zh: '聽著，我知道你最近忙翻了。下次直接傳個「SOS」給我，別在水槽留一口神秘平底鍋。',
        subtextZh: '既守住生活底線，又給對方台階與關心，避免冷戰。',
        emotion: '釋懷暖意'
      },
      {
        speaker: 'Sam',
        en: 'Deal. Scrubbing it right now — and dinner’s on me tonight to make up for it.',
        jungle: 'Deal. Scrubbin’ it ride now — an’ dinner’s on me ta’night ta make up for it.',
        ipa: '/ˈskrʌbɪn ɪt raɪʔ naʊ | ˈdɪnərz ɑːn mi təˈnaɪt/',
        phonicsTag: 'right now → ride/raiʔ now；to → ta',
        zh: '一言為定。現在立刻刷——今晚晚餐算我的，當作賠罪。',
        subtextZh: '行動＋請客修補關係，圓滿收場！',
        emotion: '爽快修補'
      }
    ],
    phrases: [
      { phrase: 'come in hot', meaningZh: '一開場就氣勢洶洶、火藥味十足', registerZh: '現代美劇與日常口語超流行', example: 'Whoa, why are you coming in so hot? I haven’t even explained yet.' },
      { phrase: 'drop the ball', meaningZh: '疏忽了、沒把分內事接好', registerZh: '生活與職場通用必學慣用語', example: 'I completely dropped the ball on booking the restaurant.' },
      { phrase: 'this week has been a blur', meaningZh: '這週忙到像一團模糊的快轉', registerZh: '比 I was very busy 道地十倍的講法', example: 'Sorry for the late reply—honestly, the whole month has been a blur.' },
      { phrase: 'be swamped', meaningZh: '忙得不可開交、被事情淹沒', registerZh: '美式日常超高頻形容詞', example: 'I’d love to grab lunch, I’m just totally swamped until Friday.' }
    ],
    questions: [
      {
        type: 'blind',
        prompt: 'Sam 最後怎麼回應 Chloe 的提醒？',
        options: [
          '承認這週忙昏頭疏忽了，馬上開始刷鍋子，並提議今晚請吃晚餐賠罪。',
          '堅持鍋子不是他的，要求找房東評理。',
          '答應下週四再洗，並請 Chloe 先幫他買咖啡。'
        ],
        answer: 0,
        evidenceTurn: 5,
        why: 'Sam 在第四輪承認 dropped the ball，第六輪說 Scrubbing it right now — and dinner’s on me tonight to make up for it。',
        wrong: {
          '1': 'Sam 說 you got me 爽快承認，沒有推卸責任。',
          '2': '週四是 Sam 上一次說要洗的時間（第三輪），這次他立刻動手洗了。'
        }
      },
      {
        type: 'subtext',
        prompt: 'Chloe 說 “without playing kitchen Tetris” 想表達什麼？',
        options: [
          '水槽堆滿鍋碗瓢盆，連泡咖啡都要像玩俄羅斯方塊一樣挪動空隙，既表達不滿又帶幽默感。',
          '她抱怨 Sam 霸佔廚房電視打電玩。',
          '她提議兩人一起買一套新餐具組。'
        ],
        answer: 0,
        evidenceTurn: 2,
        why: '美式口語極愛用生活比喻（kitchen Tetris、chore police）把尖銳抱怨講得既具體又不至於翻臉。',
        wrong: {
          '1': 'Tetris 在這裡是把髒碗盤層層堆疊的形象比喻，不是在打電動。',
          '2': '她要的是水槽保持清爽，不是買新餐具。'
        }
      }
    ],
    shadowTurnIndices: [0, 1, 2, 4]
  },
  {
    id: 'drama-boardroom',
    genre: '權謀商戰影集',
    vibe: 'Succession / Billions 語氣交鋒',
    level: 'C1–C2',
    title: 'The Quiet Boardroom Power Move',
    settingZh: '董事會前十分鐘的玻璃會議室。Claire 發現合夥人 Devon 趁昨晚私下修改了簡報裡的預算分配，兩人展開滴水不漏的禮貌過招。',
    predictPrompt: '高端商戰美劇幾乎不罵髒話，卻字字帶刀！注意聽他們如何用 “curious”, “looped in”, “walk me through” 進行無聲施壓。',
    characters: [
      { name: 'Claire', roleZh: '精明沉穩的營運長', pitch: 1.06, rate: 0.98 },
      { name: 'Devon', roleZh: '搶先出手的行銷副總', pitch: 0.9, rate: 1.01 }
    ],
    turns: [
      {
        speaker: 'Claire',
        en: 'Devon, quick catch-up — I couldn’t help noticing slide nine grew by two million overnight.',
        jungle: 'Devon, quick catch-up — I couldn’ help nodicin’ slide nine grew by two million overnight.',
        ipa: '/aɪ ˈkʊɾənt hɛlp ˈnoʊɾɪsɪŋ/',
        phonicsTag: 'couldn’t → couldn’；noticing → nodicin’',
        zh: 'Devon，快速對一下——我忍不住注意到，第九頁的預算一夜之間多出兩百萬。',
        subtextZh: '“couldn’t help noticing” 表面輕描淡寫，實際意思是：「你偷改簡報我全看到了，現在給我解釋。」',
        emotion: '笑裡藏刀'
      },
      {
        speaker: 'Devon',
        en: 'Right — I meant to loop you in this morning. Finance wanted a bolder expansion scenario on the table.',
        jungle: 'Right — I men’ ta loop ya in this mornin’. Finance wannid a bolder expansion scenario on the table.',
        ipa: '/aɪ mɛn tə luːp jə ɪn | ˈwɑːnɪd ə ˈboʊldər/',
        phonicsTag: 'meant to → men’ ta；loop you → loop ya；wanted → wannid',
        zh: '對——我今早本來打算把你拉進來的。財務部希望桌上能有一個更大膽的擴張方案。',
        subtextZh: '經典甩鍋兼裝忙：“meant to”（本來要但沒做）＋拿財務部當擋箭牌。',
        emotion: '故作鎮定'
      },
      {
        speaker: 'Claire',
        en: 'Interesting. Because I just had coffee with Finance, and they seemed under the impression that number came from you.',
        jungle: 'In’erestin’. Cuz I jus’ had coffee wi’ Finance, an’ they seemed under the impression that number came from you.',
        ipa: '/ˈɪnrəstɪŋ | kəz aɪ dʒʌs hæd ˈkɔːfi/',
        phonicsTag: 'interesting → in’erestin’；because → cuz',
        zh: '真有意思。因為我剛才才和財務部喝過咖啡，他們的印象好像是那組數字來自你這邊。',
        subtextZh: '一刀拆穿謊言卻連一個「你說謊」的字都沒說，冷靜到令人背脊發涼！',
        emotion: '從容將軍'
      },
      {
        speaker: 'Devon',
        en: 'Look, if we wait for every committee to sign off, Q3 will be half gone. Somebody has to push the pace.',
        jungle: 'Look, if we wait fer every commiddee ta sign off, Q3’ll be half gone. Somebody hazza push the pace.',
        ipa: '/kəˈmɪɾi tə saɪn ɔːf | ˈsʌmbʌɾi ˈhæstə pʊʃ/',
        phonicsTag: 'committee → commiddee；has to → hasta/hazza',
        zh: '聽著，如果我們等每個委員會都簽核，第三季都要過一半了。總得有人加快節奏。',
        subtextZh: '既然擋箭牌破了，乾脆把「繞過流程」包裝成「我是在替公司拚速度」。',
        emotion: '反守為攻'
      },
      {
        speaker: 'Claire',
        en: 'I’m all for moving fast, Devon. Just don’t blindside the board—or me—ten minutes before a vote.',
        jungle: 'I’m all fer movin’ fast, Devon. Jus’ don’ blindside the board—or me—ten minnits before a vote.',
        ipa: '/aɪm ɔːl fər ˈmuːvɪŋ fæst | doʊn ˈblaɪndsaɪd/',
        phonicsTag: 'for → fer；don’t → don’',
        zh: '我完全支持快步推進，Devon。只是別在投票前十分鐘殺董事會——或我——一個措手不及。',
        subtextZh: '立下鐵律：不反對野心，但絕不容許背後偷襲（blindside）。',
        emotion: '立威劃界'
      },
      {
        speaker: 'Devon',
        en: 'Point taken. Let’s flag it as an optional upside case and walk them through it together.',
        jungle: 'Poin’ taken. Let’s flag it az an optional upside case an’ walk ’em through it ta’gether.',
        ipa: '/pɔɪn ˈteɪkən | wɔːk əm θruː ɪt təˈɡɛðər/',
        phonicsTag: 'walk them → walk ’em（H/th 弱化）；point → poin’',
        zh: '收到，明白你的意思。我們把它標註為「可選上行方案」，等等一起向他們說明。',
        subtextZh: '聰明收手、保住體面並改採合作姿態：“Point taken.” 代表「這局我認輸，不再硬拗」。',
        emotion: '順勢下台'
      }
    ],
    phrases: [
      { phrase: 'loop (someone) in', meaningZh: '把某人拉進討論、同步消息', registerZh: '美式商務職場必背神詞', example: 'Could you loop Dana in before we finalize the vendor list?' },
      { phrase: 'under the impression that', meaningZh: '以為……、原以為是……（禮貌拆穿用）', registerZh: '高情商委婉反駁必殺句', example: 'I was under the impression that the launch had been pushed to Friday.' },
      { phrase: 'blindside (someone)', meaningZh: '讓某人措手不及、從視覺死角偷襲', registerZh: '商戰美劇與職場溝通超高頻動詞', example: 'Never blindside your manager with bad news in front of a client.' },
      { phrase: 'Point taken.', meaningZh: '你說的有道理／我接收到重點了（不硬拗）', registerZh: '簡潔成熟的高階回應', example: 'Point taken — let’s tighten the timeline and cut the extra slides.' }
    ],
    questions: [
      {
        type: 'blind',
        prompt: 'Claire 怎麼拆穿 Devon 說「是財務部要求加兩百萬」的說法？',
        options: [
          '她說自己剛和財務部喝過咖啡，對方卻以為數字是 Devon 自己提的。',
          '她直接打電話叫財務長進會議室當場對質。',
          '她拿出財務部寄來的正式書面抗議信。'
        ],
        answer: 0,
        evidenceTurn: 2,
        why: '第三輪 Claire 雲淡風輕地說 I just had coffee with Finance, and they seemed under the impression that number came from you。',
        wrong: {
          '1': '文中沒有打電話找財務長，她靠剛剛私下喝咖啡掌握的情報一擊拆穿。',
          '2': '文中完全沒有書面抗議信；Claire 是直接與財務部私下喝咖啡口頭核對（just had coffee with Finance）才拆穿的。'
        }
      },
      {
        type: 'subtext',
        prompt: 'Claire 第一句說 “I couldn’t help noticing slide nine grew by two million overnight.” 的真正語氣是什麼？',
        options: [
          '看似隨口一提，實則直指 Devon 昨晚未經同意就偷改簡報金額，要求給個交代。',
          '稱讚 Devon 昨晚加班幫公司多賺了兩百萬營收。',
          '懷疑簡報軟體出現自動存檔 Bug。'
        ],
        answer: 0,
        evidenceTurn: 0,
        why: '在高語境商務英文裡，“I couldn’t help noticing…” 搭配無人稱主詞（slide nine grew…）是非常鋒利的禮貌施壓。',
        wrong: {
          '1': '是預算支出擴編兩百萬，並非多賺營收，後續對話清楚展現雙方在為未溝通偷改過招。',
          '2': '她非常清楚是 Devon 改的，不是軟體 Bug。'
        }
      }
    ],
    shadowTurnIndices: [0, 2, 4, 5]
  },
  {
    id: 'drama-er',
    genre: '快節奏醫療職人劇',
    vibe: 'The Pitt / Grey’s Anatomy 臨場感',
    level: 'B2–C1',
    title: 'Overnight Shift Handover Under Pressure',
    settingZh: '清晨六點半的急診護理站。夜班醫師 Dr. Patel 準備交班給剛到班的住院醫師 Hannah，同時還要處理一位焦慮家屬。',
    predictPrompt: '醫療劇語速極快、充滿縮寫與省略，但同時又考驗「對同事精準交接、對病人家屬瞬間放慢語氣」的雙重切換！',
    characters: [
      { name: 'Dr. Patel', roleZh: '剛值完大夜班的主治醫師', pitch: 0.91, rate: 1.07 },
      { name: 'Hannah', roleZh: '接早班的住院醫師', pitch: 1.11, rate: 1.03 }
    ],
    turns: [
      {
        speaker: 'Dr. Patel',
        en: 'Alright, quick sign-out — bay four came in around two a.m. with chest tightness, vitals are steady now, waiting on her second labs.',
        jungle: 'A’right, quick sign-out — bay four came in ’round two a.m. wi’ chest tightness, vidals are steady now, waidin’ on ’er second labs.',
        ipa: '/ˈvaɪɾəlz ər ˈstɛɾi naʊ | ˈweɪɾɪŋ ɑːn ər ˈsɛkən læbz/',
        phonicsTag: 'vitals → vidals；waiting on her → waidin’ on ’er（Flap-T + H 消音）',
        zh: '好，快速交班——四號床凌晨兩點因胸悶進來，現在生命徵象穩定，正在等第二次抽血報告。',
        subtextZh: '醫療交班極致精煉（省略主詞與連接詞），只留最致命關鍵資訊。',
        emotion: '疲憊卻精準'
      },
      {
        speaker: 'Hannah',
        en: 'Got it. Anything else I should keep an eye on before morning rounds?',
        jungle: 'Goddit. Anythin’ else I sh’d keep an eye on before mornin’ rounds?',
        ipa: '/ˈɡɑːɾɪt | ˈɛniθɪn ɛls aɪ ʃəd kiːp ən aɪ ɑːn/',
        phonicsTag: 'Got it → Goddit；should → sh’d',
        zh: '收到。晨間查房前還有什麼要特別盯緊的嗎？',
        subtextZh: '主動確認盲點（keep an eye on），展現可靠度。',
        emotion: '專注接棒'
      },
      {
        speaker: 'Dr. Patel',
        en: 'Her daughter’s been pacing in the hall all night. She’s terrified — take two minutes to sit down with her, don’t just talk from the doorway.',
        jungle: 'Her dauder’s been pacin’ in the hall all night. She’s terrified — take two minnits ta sit down wi’ ’er, don’ jus’ talk from the doorway.',
        ipa: '/ˈdɔːɾərz bɪn ˈpeɪsɪŋ | sɪt daʊn wɪð ər/',
        phonicsTag: 'daughter → dauder；with her → wi’ ’er（H 消音）',
        zh: '她女兒在走廊踱步一整晚了，嚇壞了——花兩分鐘坐下來跟她談，別只站在門口講兩句。',
        subtextZh: '前輩交的不只是醫療數據，更是醫者同理心：坐下來平視比站門口更有安全感。',
        emotion: '溫柔叮嚀'
      },
      {
        speaker: 'Hannah',
        en: 'Will do. Hey, did you actually eat anything this shift, or are you running purely on vending-machine coffee?',
        jungle: 'Will do. Hey, didja acshually eat anythin’ this shift, or are ya runnin’ purely on vendin’-machine coffee?',
        ipa: '/ˈdɪdʒə ˈæktʃəli iːt ˈɛniθɪŋ | ˈrʌnɪŋ ˈpjʊrli/',
        phonicsTag: 'did you → didja（顎化）；actually → acshually',
        zh: '沒問題，我會的。嘿，你這班到底有沒有吃東西，還是純靠販賣機咖啡硬撐？',
        subtextZh: '職場夥伴之間的溫暖關心：用一點輕鬆吐槽表達「你也該顧好自己了」。',
        emotion: '體貼打趣'
      },
      {
        speaker: 'Dr. Patel',
        en: 'I plead the Fifth. Seriously though, thanks for jumping in early—go grab those labs when they ping.',
        jungle: 'I plead the Fifth. Seriously though, thanks fer jumpin’ in early—go grab those labs when they ping.',
        ipa: '/aɪ pliːd ðə fɪfθ | θæŋks fər ˈdʒʌmpɪn ɪn/',
        phonicsTag: 'for → fer；jumping → jumpin’',
        zh: '我行使緘默權。不過說真的，謝啦提早來接班——報告一跳通知就去拿喔。',
        subtextZh: '“I plead the Fifth” 源自美國憲法第五修正案，美劇日常超常用來幽默回避「承認自己做了傻事」！',
        emotion: '微笑道謝'
      },
      {
        speaker: 'Hannah',
        en: 'Go home and crash, Dr. Patel. I’ve got the floor covered.',
        jungle: 'Go home an’ crash, Dr. Patel. I’ve got the floor covered.',
        ipa: '/ɡoʊ hoʊm ən kræʃ | aɪv ɡɑːt ðə flɔːr ˈkʌvərd/',
        phonicsTag: 'and → an’',
        zh: '快回家倒頭大睡吧，Patel 醫師。這裡交給我扛。',
        subtextZh: '“crash” 口語指「累癱立刻睡死」；“got it covered” 讓人能徹底放心離開。',
        emotion: '安心託付'
      }
    ],
    phrases: [
      { phrase: 'keep an eye on', meaningZh: '多留意、盯緊某事的變化', registerZh: '生活與職場萬用高頻片語', example: 'Could you keep an eye on my bag while I grab a ticket?' },
      { phrase: 'run on (coffee / fumes)', meaningZh: '靠……硬撐著運作', registerZh: '美劇上班族與學生最常用隱喻', example: 'I’m running on four hours of sleep and pure adrenaline today.' },
      { phrase: 'I plead the Fifth.', meaningZh: '我行使緘默權（幽默回避自爆）', registerZh: '經典美國文化典故口語', example: '“How many cookies did you actually eat?” “I plead the Fifth.”' },
      { phrase: 'go home and crash', meaningZh: '回家直接倒頭大睡', registerZh: '自然美式口語', example: 'After that twelve-hour flight, I just want to get to the hotel and crash.' }
    ],
    questions: [
      {
        type: 'blind',
        prompt: '除了四號床的抽血報告之外，Dr. Patel 特別叮嚀 Hannah 一定要做哪件事？',
        options: [
          '花兩分鐘「坐下來」陪焦慮的病患女兒好好談，不要只站在門口交代。',
          '立刻把四號床病患轉院到其他醫院。',
          '幫他去販賣機買一杯咖啡帶回家。'
        ],
        answer: 0,
        evidenceTurn: 2,
        why: '第三輪明說 take two minutes to sit down with her, don’t just talk from the doorway。',
        wrong: {
          '1': '病患生命徵象已穩定，正等第二次檢驗報告，完全沒提轉院。',
          '2': '販賣機咖啡是 Hannah 調侃 Dr. Patel 沒吃飯的話。'
        }
      },
      {
        type: 'subtext',
        prompt: 'Dr. Patel 回答 “I plead the Fifth.” 是什麼意思？',
        options: [
          '幽默地「行使緘默權」——等於變相承認自己整個夜班確實沒吃飯、全靠咖啡硬撐。',
          '他在向 Hannah 抱怨醫院第五層樓的設備故障。',
          '他正在跟她預約這週五下午五點開會。'
        ],
        answer: 0,
        evidenceTurn: 4,
        why: '源自美國憲法第五修正案（不得被迫自證其罪），美劇日常用來風趣地回避「一答就會顯得自己很糟」的問題。',
        wrong: {
          '1': 'Fifth 指美國憲法第五修正案，與樓層無關。',
          '2': '這裡的 Fifth 是指美國憲法第五修正案（the Fifth Amendment），與星期五或五點開會毫無關係。'
        }
      }
    ],
    shadowTurnIndices: [1, 2, 3, 5]
  },
  {
    id: 'drama-porch',
    genre: '療癒交心獨立劇',
    vibe: 'This Is Us / Past Lives 深度情感',
    level: 'B2–C1',
    title: 'Rainy Porch Confession Before Moving Away',
    settingZh: '搬家前最後一晚，細雨打在木頭門廊上。Noah 隔天就要飛去西雅圖展開新生活，多年好友 Tessa 拿著兩杯熱茶出來找他。',
    predictPrompt: '這是一場真正「交心（heart-to-heart）」的告別對話。細聽角色怎麼說出內心脆弱、不避諱悲傷，同時給彼此最深的支持。',
    characters: [
      { name: 'Tessa', roleZh: '陪他走過低谷的摯友', pitch: 1.07, rate: 0.94 },
      { name: 'Noah', roleZh: '即將遠行的好友', pitch: 0.9, rate: 0.93 }
    ],
    turns: [
      {
        speaker: 'Tessa',
        en: 'You’ve been staring at those taped-up boxes for twenty minutes. What’s going through your head?',
        jungle: 'You’ve been starin’ at those taped-up boxes fer twenny minnits. What’s goin’ through yer head?',
        ipa: '/ˈtwɛni ˈmɪnɪts | wʌts ˈɡoʊɪn θruː jər hɛd/',
        phonicsTag: 'twenty → twenny（nt 消音）；your → yer',
        zh: '你盯著那些封好膠帶的紙箱已經二十分鐘了。腦袋裡在轉些什麼？',
        subtextZh: '溫柔地觀察並打開空間，不替對方預設答案（What’s going through your head?）。',
        emotion: '輕柔關切'
      },
      {
        speaker: 'Noah',
        en: 'Honestly, it’s hitting me harder than I expected. Part of me is excited, and another part feels like I’m uprooting everything that finally felt safe.',
        jungle: 'Hones’ly, it’s hiddin’ me harder than I expec’ed. Pard-a me is exci’ed, an’ another part feels like I’m uproodin’ everythin’ that finally felt safe.',
        ipa: '/ɪts ˈhɪɾɪŋ mi ˈhɑːrɾər | ˈpɑːrɾə mi ɪz/',
        phonicsTag: 'hitting → hiddin’；part of me → pard-a me；uprooting → uproodin’',
        zh: '老實說，這件事帶來的衝擊比我預期的重。有一部分的我很興奮，另一部分卻覺得自己把好不容易才感到安穩的一切連根拔起。',
        subtextZh: '高情商交心句型 “Part of me…, and another part…”——允許兩種矛盾情緒同時存在！',
        emotion: '誠實脆弱'
      },
      {
        speaker: 'Tessa',
        en: 'Of course it does. You built a real life here, Noah. You don’t have to pretend it’s easy just because it’s the right move.',
        jungle: 'Of course it does. Ya built a real life here, Noah. Ya don’ havta preten’ it’s easy jus’ cuz it’s the right move.',
        ipa: '/jə doʊn ˈhæftə prɪˈtɛnd ɪts ˈiːzi dʒʌs kəz/',
        phonicsTag: 'have to → havta；just because → jus’ cuz',
        zh: '那當然會啊。你在這裡建立過真實的生活，Noah。你不必因為這是對的選擇，就假裝它很輕鬆。',
        subtextZh: '頂級同理回應：直接認可「對的決定依然可以很痛」，讓人瞬間卸下逞強。',
        emotion: '深沉同理'
      },
      {
        speaker: 'Noah',
        en: 'I guess I’m mostly scared we’re gonna turn into people who only text “Happy Birthday” once a year.',
        jungle: 'I guess I’m mos’ly scared we’re gonna turn inna people who only tex’ “Happy Birthday” once a year.',
        ipa: '/ˈmoʊsli skɛrd wɪr ˈɡʌnə tɜːrn ˈɪnə ˈpiːpəl/',
        phonicsTag: 'mostly → mos’ly；into → inna；going to → gonna',
        zh: '我想我最怕的是，我們會變成那種一年只互傳一次「生日快樂」的人。',
        subtextZh: '說出最深層、平常不好意思開口的害怕——真正的交心從承認在乎開始。',
        emotion: '敞開心扉'
      },
      {
        speaker: 'Tessa',
        en: 'Not on my watch. Even if we get messy and busy, you’re still my first call when things go sideways.',
        jungle: 'Nod on my watch. Even if we get messy an’ busy, yer still my firs’ call when things go sideways.',
        ipa: '/nɑːɾ ɑːn maɪ wɑːtʃ | wɛn θɪŋz ɡoʊ ˈsaɪdweɪz/',
        phonicsTag: 'Not on → Nod on（Flap-T 連讀）；you’re → yer',
        zh: '有我在，才不會發生那種事。就算我們各自忙得一團亂，遇到天塌下來的事，我第一個打的還是你。',
        subtextZh: '既不給不切實際的承諾（承認會 busy/messy），又給出最篤定的情感錨點。',
        emotion: '堅定承諾'
      },
      {
        speaker: 'Noah',
        en: 'I’m really glad I didn’t just brush this off with a quick goodbye. Thank you for always making me feel seen.',
        jungle: 'I’m really glad I didn’ jus’ brush this off wi’ a quick goodbye. Thank ya fer always makin’ me feel seen.',
        ipa: '/aɪm ˈrɪli ɡlæd aɪ ˈdɪʔn dʒʌs brʌʃ ðɪs ɔːf/',
        phonicsTag: 'didn’t → di’n（喉塞音）；thank you for → thank ya fer',
        zh: '我真的很慶幸自己沒有只用一句草草道別就帶過今晚。謝謝你總是讓我覺得自己被真正看見。',
        subtextZh: '“make someone feel seen” 是當代美語表達最深感激與靈魂共鳴的珍貴說法。',
        emotion: '真摯動容'
      }
    ],
    phrases: [
      { phrase: 'it’s hitting me harder than I expected', meaningZh: '這件事對我的衝擊／後座力比我預期的更重', registerZh: '真實交心與表達脆弱的核心說法', example: 'Leaving my hometown is hitting me harder than I expected.' },
      { phrase: 'Part of me…, and another part…', meaningZh: '有一部分的我……，而另一部分的我……', registerZh: '表達複雜矛盾心境的萬用句架', example: 'Part of me wants to play it safe, and another part knows I’ll regret not trying.' },
      { phrase: 'when things go sideways', meaningZh: '當事情出大岔子／急轉直下時', registerZh: '超地道美式生活口語', example: 'You really find out who’s in your corner when things go sideways.' },
      { phrase: 'make (someone) feel seen', meaningZh: '讓某人感到被真正理解與看見', registerZh: '當代美語最深刻的情感讚美之一', example: 'Thank you for remembering the small details—you always make people feel seen.' }
    ],
    questions: [
      {
        type: 'blind',
        prompt: 'Noah 在這場告別前夕，內心最深層的恐懼是什麼？',
        options: [
          '他害怕搬走之後，兩人會疏遠成一年只傳一次生日快樂的點頭之交。',
          '他擔心西雅圖的新工作薪水不夠付房租。',
          '他後悔沒有把所有紙箱都拆掉重打包。'
        ],
        answer: 0,
        evidenceTurn: 3,
        why: '第四輪 Noah 坦承 I’m mostly scared we’re gonna turn into people who only text “Happy Birthday” once a year。',
        wrong: {
          '1': '對話沒有提到薪水或房租，他的焦慮完全是關於歸屬與這段友誼。',
          '2': '盯著紙箱只是觸發告別實感的情境，並非紙箱沒包好。'
        }
      },
      {
        type: 'subtext',
        prompt: 'Tessa 說 “You don’t have to pretend it’s easy just because it’s the right move.” 傳達了什麼樣的傾聽智慧？',
        options: [
          '肯定「做出對的決定」與「為此感到不捨痛苦」可以並存，讓對方不必逞強裝大方。',
          '暗示 Noah 其實做了一個錯誤決定，應該退掉機票。',
          '催促 Noah 不要再感性，趕快去睡覺。'
        ],
        answer: 0,
        evidenceTurn: 2,
        why: '這句話同時認可了他的選擇（it’s the right move）與他的不捨（don’t have to pretend it’s easy），是極高情商的情感承接。',
        wrong: {
          '1': '她明說這是 the right move（對的決定），沒有反對他離開。',
          '2': '她整段都在陪他打開真實感受，完全沒有催促結束對話。'
        }
      }
    ],
    shadowTurnIndices: [1, 2, 3, 5]
  }
];

export const DRAMA_BY_ID = new Map(DRAMA_SCENES.map(item => [item.id, item]));
