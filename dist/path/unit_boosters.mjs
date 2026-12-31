// 56 個單元的自然說法：直譯與自然說法對照（upgrade）、一個延伸語塊（bonusChunk）、一題換情境檢核（check）。
// 句型提示沒講到的用法，才另加說明（note）。check.o[0] 為正解，wrong 說明各錯誤選項。

export const UNIT_BOOSTERS = {
  // ───────────── 1 Pre-A1 ─────────────
  's1-u1': {
    upgrade: { stiff: 'I am very happy to know you.', natural: 'Nice to meet you!', why: '初次見面不用 happy to know you，Nice to meet you 才是日常的招呼。' },
    bonusChunk: ['How’s it going?', '最近過得怎麼樣？（美式親切問候）'],
    check: {
      q: '新同事對你說 “Hi, I’m Alex. Nice to meet you.”，最自然的回應是哪一句？',
      o: ['Hi, Alex! I’m Sam. Nice to meet you, too.', 'Goodbye, Alex! It was nice seeing you again tomorrow morning.', 'Yes, I already know you very well from our previous neighborhood.'],
      wrong: {
        1: 'Goodbye 是道別用語，剛見面打招呼應先回應問候與報名字。',
        2: '初次見面說 I know you very well 不合情境，且語氣生硬。'
      },
      why: '初次見面固定流程：呼喚對方名字 → I’m＋自己名字 → Nice to meet you, too.'
    }
  },
  's1-u2': {
    upgrade: { stiff: 'Give me one hot tea.', natural: 'One hot tea, please.', why: 'Give me 語氣過硬；加上 please 或 I’d like 立刻變得親切有禮。' },
    bonusChunk: ['For here or to go?', '內用還是外帶？（美式點餐必聽）'],
    check: {
      q: '店員問 “Hot or cold?”，你想點一杯冰咖啡，怎麼回最自然？',
      o: ['Cold, please. Just one.', 'I am very cold today.', 'Five dollars, thank you.'],
      wrong: {
        1: 'I am cold 是「我覺得很冷」，不是回答飲料要熱的還是冰的。',
        2: 'Five dollars 是價錢，店員這句是在問飲料溫度。'
      },
      why: '對方用 A or B 問選擇時，直接回答 Cold, please. 就清楚自然。'
    }
  },
  's1-u3': {
    upgrade: { stiff: 'My sister has eight years.', natural: 'My sister is eight.', why: '英文說年齡永遠用 be 動詞（am / is / are），不用 have / has。' },
    bonusChunk: ['That’s my older sister.', '那是我姊姊。'],
    check: {
      q: '你想介紹「我哥哥十二歲」，哪一句正確？',
      o: ['My brother is twelve.', 'My brother has twelve years.', 'My brother twelve years old.'],
      wrong: {
        1: '英文說年齡不用 has，要用 is。',
        2: '英文句子一定要有動詞，不能漏掉 is。'
      },
      why: '主詞 My brother 搭配 be 動詞 is，後面直接接數字 twelve 即可。'
    }
  },
  's1-u4': {
    upgrade: { stiff: 'Bag is under table.', natural: 'My bag is under the table.', why: '英文單數可數名詞不能裸奔，需加上 my、a 或 the。' },
    bonusChunk: ['Right over there.', '就在那邊。'],
    check: {
      q: '朋友問 “Where are my keys?”，鑰匙就在書包裡面，怎麼說最準確？',
      o: ['They’re in your bag.', 'It’s under your bag.', 'Yes, on the chair.'],
      wrong: {
        1: 'keys 是複數應對應 They’re，且題目說的是「裡面（in）」不是「下面（under）」。',
        2: 'Where 問句不能用 Yes 回答，且位置也錯了。'
      },
      why: '複數 keys 用 They’re，在包包「裡面」用介系詞 in。'
    }
  },
  's1-u5': {
    upgrade: { stiff: 'I go to bed in ten.', natural: 'I go to bed at ten.', why: '明確時間點一律配 at；in 用在早上／下午／月份（in the morning）。' },
    bonusChunk: ['Then I head to work.', '接著我就去上班。'],
    check: {
      q: '哪一句正確表達「我每天早上七點吃早餐」？',
      o: ['I eat breakfast at seven.', 'I eat breakfast in seven.', 'I at seven eat breakfast.'],
      wrong: {
        1: '幾點鐘前要用 at，不能用 in。',
        2: '英文習慣把時間片語（at seven）放在句尾，而不是夾在主詞與動詞中間。'
      },
      why: '主詞＋動作＋受詞＋at＋時間，是英文日常作息句的標準語序。'
    }
  },
  's1-u6': {
    upgrade: { stiff: 'How much money this?', natural: 'How much is this?', why: '問句要有動詞 is。How much 就是問價錢，不必再說 money。' },
    bonusChunk: ['Just looking, thanks.', '我只是看看，謝謝。'],
    check: {
      q: '你想問桌上「那兩本書」多少錢，哪一句正確？',
      o: ['How much are those books?', 'How much is those books?', 'How many are those books?'],
      wrong: {
        1: 'those books 是兩本，複數要用 are，不用 is。',
        2: 'How many 是問數量「幾本」，問價錢要用 How much。'
      },
      why: '遠的、兩個以上用 those，動詞跟著用 are。'
    }
  },
  's1-u7': {
    upgrade: { stiff: 'Today weather is very cold.', natural: 'It’s really cold today.', why: '英文說天氣固定用 It’s 開頭，不拿 Today 或 Weather 當主詞。' },
    bonusChunk: ['Better bring a jacket.', '最好帶件外套。'],
    check: {
      q: '出門前想提醒朋友「外面風很大，記得帶外套」，哪一句最自然正確？',
      o: ['It’s windy outside. Take a jacket.', 'Outside wind is very big. Take jacket.', 'Today is very windy weather outside here.'],
      wrong: {
        1: '英文不說「風很大（wind is big）」，要說 It’s windy；jacket 前也要加 a。',
        2: '英文講天氣不用 Today is ... weather，直接用 It’s windy 最清楚。'
      },
      why: '形容天氣固定用 It’s ＋ 天氣形容詞（windy / sunny / cold / raining）。'
    }
  },

  // ───────────── 2 A1 ─────────────
  's2-u1': {
    upgrade: { stiff: 'I am nurse in hospital.', natural: 'I’m a nurse at the city hospital.', why: '單數職業前要加 a / an，在某機構上班常用 at。' },
    bonusChunk: ['Nice running into you!', '真巧遇到你！'],
    check: {
      q: '新鄰居問你 “What do you do?”，他最想知道什麼？',
      o: ['你的職業或平日做什麼工作', '你此刻手上正在拿什麼東西', '你昨天晚上去了哪裡吃飯'],
      wrong: {
        1: '問此刻正在做什麼是 “What are you doing?”，兩者不同。',
        2: '問昨天去哪是 “Where did you go yesterday?”。'
      },
      why: 'What do you do? 是英語社交中詢問職業身分的固定慣用語。'
    }
  },
  's2-u2': {
    upgrade: { stiff: 'Down the bus at River Street.', natural: 'Get off at River Street.', why: 'down 是副詞／介系詞不是動詞；下公車固定說 get off。' },
    bonusChunk: ['Is this the right stop?', '是這一站下車嗎？'],
    check: {
      q: '你想問路人「這班公車有到火車站嗎？」，哪一句文法完全正確？',
      o: ['Does this bus go to the train station?', 'Does this bus goes to the train station?', 'Is this bus go to the train station?'],
      wrong: {
        1: '句首已有助動詞 Does，後面的動詞 go 必須維持原形，不可再加 -es。',
        2: '一般動詞 go 的現在簡單問句要用助動詞 Does，不能混用 Is。'
      },
      why: '助動詞 Does 已經承擔第三人稱單數標記，主動詞還原為原形 go。'
    }
  },
  's2-u3': {
    upgrade: { stiff: 'She always is late on Sunday.', natural: 'She is always busy on Sundays.', why: '頻率副詞要放在 be 動詞（is）後面，且每個週日通常用複數 Sundays。' },
    bonusChunk: ['Most weekends, I take it easy.', '多數週末我都會放鬆休息。'],
    check: {
      q: '選出頻率副詞位置與動詞變化都正確的句子：',
      o: ['He never drinks coffee at night.', 'He doesn’t never drink coffee at night.', 'He drinks never coffee at night.'],
      wrong: {
        1: 'never 本身就帶有否定意思，不可與 doesn’t 疊加造成雙重否定。',
        2: '頻率副詞 never 應放在一般動詞 drinks 前面，不是後面。'
      },
      why: '一般動詞句型為「主詞＋never＋動詞s」，既精簡又不重複否定。'
    }
  },
  's2-u4': {
    upgrade: { stiff: 'How does it look like?', natural: 'What does it look like?', why: '英文問外觀固定配 What ... look like?，不可把 What 和 How 混在一起用。' },
    bonusChunk: ['Does it have any tags on it?', '上面有任何標籤嗎？'],
    check: {
      q: '在失物招領處，你想描述「我的背包很小，是深綠色的，有兩個側袋」，哪句最自然？',
      o: ['It’s small and dark green, and it has two side pockets.', 'It has small and dark green with two side pockets.', 'It is two side pockets and dark green small.'],
      wrong: {
        1: '形容詞（small / dark green）應搭配 be 動詞 It’s，不能用 It has。',
        2: '擁有某個配件（兩個側袋）要用 It has，不能用 It is。'
      },
      why: '外觀形容詞用 It’s＋adj.；上面的特徵或零件用 It has＋名詞。'
    }
  },
  's2-u5': {
    upgrade: { stiff: 'I cannot go. I have thing.', natural: 'I’d love to, but I already have plans.', why: 'have plans（已有安排）比直譯 have thing 自然，先說 I’d love to 也更有禮貌。' },
    bonusChunk: ['Can we take a rain check?', '我們改天再約好嗎？（超高頻美式慣用語）'],
    check: {
      q: '朋友約你週六看電影，但你週六要工作，想改約週日，哪句最禮貌道地？',
      o: ['I’d love to, but I have to work Saturday. How about Sunday?', 'No, I don’t want to see you on Saturday at all.', 'Yes, I am busy on Saturday, so I go Sunday.'],
      wrong: {
        1: 'I don’t want to see you 聽起來像在拒絕這個人，語氣太衝。',
        2: '開頭說 Yes 又說忙碌會讓對方誤會你答應了，且 I go Sunday 缺少時態與介系詞。'
      },
      why: '標準美式婉拒三步：I’d love to（表達意願）→ but 給理由 → How about...? 提替代時間。'
    }
  },
  's2-u6': {
    upgrade: { stiff: 'You must first to cut the apple.', natural: 'First, cut the apple.', why: '教步驟直接用動詞開頭就好。You must 像在下命令，must 後面也不加 to。' },
    bonusChunk: ['Be careful, it’s hot.', '小心，很燙。'],
    check: {
      q: '你教朋友泡茶，想提醒「不要用冷水」，怎麼說？',
      o: ['Don’t use cold water.', 'Not use the cold water.', 'You don’t cold water, please.'],
      wrong: {
        1: '叫人不要做，開頭要用 Don’t，不能只用 Not。',
        2: '這句少了動詞 use，聽不出來不要做什麼。'
      },
      why: '否定的指示用 Don’t ＋ 原形動詞。'
    }
  },
  's2-u7': {
    upgrade: { stiff: 'I booked a room by name Lin.', natural: 'I have a reservation under Lin.', why: '訂房或訂位報姓名用 under，不用 by name。' },
    bonusChunk: ['Could we get a late check-out?', '可以延後退房嗎？'],
    check: {
      q: '抵達飯店時房間還沒整理好，你想把行李暫放櫃檯，哪一句最禮貌自然？',
      o: ['Can we leave our bags here until three?', 'Please keep our heavy bags at your desk until three right now.', 'We want to put all of our bags inside your front desk.'],
      wrong: {
        1: 'Please keep ... right now 語氣像命令，缺乏詢問的禮貌。',
        2: 'inside your front desk 意思變成「塞進櫃檯裡面」，寄放行李用 leave ... here。'
      },
      why: '寄放行李的標準說法就是 Can we leave our bags here (until ...)?'
    }
  },

  // ───────────── 3 A2 ─────────────
  's3-u1': {
    upgrade: { stiff: 'Yesterday I go to the beach and eat fish.', natural: 'Yesterday I went to the beach and had fresh fish.', why: '過去發生的整串動作都要統一用過去式（went / had），不要中途切回現在式。' },
    bonusChunk: ['It was totally worth it.', '完全值得！'],
    check: {
      q: '哪一句正確描述「我們到了車站時，火車剛好開走了」？',
      o: ['When we got to the station, we missed the train.', 'When we get to the station, we missed the train.', 'When we got to the station, we missing the train.'],
      wrong: {
        1: '前後時態分裂：get 是現在式、missed 是過去式，應統一為過去式 got。',
        2: 'missing 不能單獨當完整動詞，缺少助動詞且不符合過去發生的事件。'
      },
      why: '敘述過去連續事件時，子句與主句動詞時態需一致使用過去式。'
    }
  },
  's3-u2': {
    upgrade: { stiff: 'This room is more bigger than that one.', natural: 'This room is much bigger than that one.', why: 'bigger 已經是比較級，不能再加 more；想強調「大很多」請用 much / far bigger。' },
    bonusChunk: ['It’s a bit pricey, though.', '不過有點小貴。'],
    check: {
      q: '你想說「搭捷運比開車方便多了」，哪一句正確？',
      o: ['Taking the subway is much more convenient than driving.', 'Taking the subway is more convenienter than driving.', 'Take the subway is very more convenient than drive.'],
      wrong: {
        1: '多音節字 convenient 的比較級是 more convenient，沒有 convenienter 這個字。',
        2: '動詞當主詞須用動名詞 Taking，且不可用 very 修飾比較級（應改為 much）。'
      },
      why: '多音節比較級用 more + adj.，強調程度用 much / far，動名詞主詞前後對稱（Taking ... than driving）。'
    }
  },
  's3-u3': {
    upgrade: { stiff: 'You must not bring a towel—we provide them.', natural: 'You don’t have to bring a towel—we provide them.', why: '「我們會提供毛巾，所以你不必帶」是沒有必要（don’t have to），不是禁止（must not）。' },
    bonusChunk: ['Just a quick heads-up.', '先簡單提醒一下。'],
    check: {
      q: '公告寫著 “Visitors don’t have to print their tickets; showing the QR code is fine.” 這代表什麼？',
      o: ['不必列印票券，出示 QR code 即可', '嚴禁攜帶任何紙本票券進入場館各展區', '每位訪客都必須同時出示紙本與手機畫面'],
      wrong: {
        1: 'don’t have to 是「不必」，不是禁止（must not）。',
        2: '原文說出示 QR code 即可，並沒有要求兩者都帶。'
      },
      why: '精準區分 don’t have to（不需要）vs. must not（不可以），是讀懂英文公告與規定的核心。'
    }
  },
  's3-u4': {
    upgrade: { stiff: 'My throat is very painful for two days.', natural: 'I’ve had a sore throat for two days.', why: '喉嚨痛固定說 a sore throat；從兩天前痛到現在要用現在完成式 I’ve had。' },
    bonusChunk: ['Take it easy for a couple of days.', '這兩天多休息，別太累。'],
    check: {
      q: '你想告訴醫生「我從昨天晚上就開始咳嗽」，哪一句最正確自然？',
      o: ['I’ve had a cough since last night.', 'I have a bad cough from last night already.', 'I am coughing heavily since yesterday night.'],
      wrong: {
        1: '搭配 since 表示從過去持續到現在，應使用現在完成式 I’ve had，而不是簡單現在式＋from。',
        2: '英文不說 yesterday night（應說 last night），且現在進行式無法直接配過去時間點。'
      },
      why: '症狀從過去延續至今：have/has had + 症狀 + since + 起始時間（或 for + 一段時間）。'
    }
  },
  's3-u5': {
    upgrade: { stiff: 'If it will rain tomorrow, we stay home.', natural: 'If it rains tomorrow, we’ll stay home.', why: '英文條件句「主將從現」：if 子句用現在式 rains，主要子句才用未來式 we’ll。' },
    bonusChunk: ['Let’s play it by ear.', '我們到時候看情況再決定。'],
    check: {
      q: '選出正確的第一條件句（談論明天可能發生的事）：',
      o: ['If I finish early, I’ll call you.', 'If I will finish early, I call you.', 'If I finished early, I will call you.'],
      wrong: {
        1: 'will 放錯邊了！if 子句不可用 will，主要子句才用 will。',
        2: 'finished（過去式）搭配 will（真實未來）時態不協調。'
      },
      why: '談真實可能的未來條件：If + 現在簡單式，主詞 + will + 原形動詞。'
    }
  },
  's3-u6': {
    upgrade: { stiff: 'I am Ken. I want to find Dr. Wood.', natural: 'Hello, this is Ken. Could I speak to Dr. Wood, please?', why: '電話裡介紹自己用 This is …。「我要找某人」說 Could I speak to …，不用 find。' },
    bonusChunk: ['Could you spell that for me?', '可以請你拼一下嗎？'],
    check: {
      q: '你接到找同事 Mia 的電話，她正在開會。哪一句最合適？',
      o: ['I’m afraid she’s in a meeting. Can I take a message?', 'She is not here. You can call again tomorrow morning, goodbye.', 'I am Mia’s coworker, so please tell me what you want.'],
      wrong: {
        1: '沒說原因也沒提供幫忙就掛電話，聽起來很冷淡。',
        2: 'tell me what you want 像在質問，也沒說 Mia 為什麼不能接。'
      },
      why: 'I’m afraid … 先婉轉說明不能接，再主動問要不要留言。'
    }
  },
  's3-u7': {
    upgrade: { stiff: 'My computer cannot open today.', natural: 'My laptop won’t turn on today.', why: '電器開機用 turn on（open 用在檔案或視窗），「怎麼按都不動」用 won’t 最自然。' },
    bonusChunk: ['It froze right in the middle of a call.', '通話到一半整個當機卡住。'],
    check: {
      q: '你想問同事「你試過把印表機重開機嗎？」，哪一句語法與意思最精準？',
      o: ['Have you tried restarting the printer?', 'Have you tried to open the printer again?', 'Did you already trying restart the printer?'],
      wrong: {
        1: 'try to V 偏「費力嘗試」，排查步驟固定用 try + V-ing；且開關電器不用 open。',
        2: 'Did 後面不能接 trying，且 try 後要接動名詞 restarting。'
      },
      why: '「試試看某個方法（看有沒有用）」固定用 try ＋ V-ing（try restarting / try unplugging）。'
    }
  },

  // ───────────── 4 B1 ─────────────
  's4-u1': {
    upgrade: { stiff: 'Before I taught the class, I never speak in public.', natural: 'Before I taught that class, I had never spoken in public.', why: '站在「教那堂課（taught）」這個過去時間往回看，之前從未演講過要用 had never spoken。' },
    bonusChunk: ['It turned out better than I expected.', '結果比我預期的還要好。'],
    check: {
      q: '故事背景在去年：“When we reached the theater, the movie ___ already ___.” 空格應填？',
      o: ['had / started', 'has / started', 'was / start'],
      wrong: {
        1: 'has started 是現在完成式，時間錨點是「現在」，與過去式 reached 不吻合。',
        2: 'was 後面不能直接接原形動詞 start。'
      },
      why: '電影在「我們抵達（過去式）」之前就已經開演，用過去完成式 had started 標出更早的時間層。'
    }
  },
  's4-u2': {
    upgrade: { stiff: 'Your idea is wrong because it costs too much.', natural: 'I see your point, though the cost could be an issue.', why: '先肯定對方立意再溫和指出成本疑慮，在職場與托福／雅思討論都更有說服力。' },
    bonusChunk: ['There’s a catch, though.', '不過這裡有個隱藏問題。'],
    check: {
      q: '會議中你想委婉反對同事的提案，同時保留合作氣氛，哪一句最恰當？',
      o: ['I agree with the goal, but I’m not sure this timeline is realistic.', 'That makes no sense at all; you didn’t think this through.', 'Yes, I completely agree, and I refuse to do it this way.'],
      wrong: {
        1: '直接人身否定（didn’t think this through）會引發防衛心，阻礙協商。',
        2: '前句說完全同意、後句說拒絕執行，前後自相矛盾。'
      },
      why: '先對齊共同目標（agree with the goal），再聚焦具體風險（timeline），是高分溝通結構。'
    }
  },
  's4-u3': {
    upgrade: { stiff: 'I want you change a new one for me right now.', natural: 'Would you be able to send a replacement by Thursday?', why: 'want you change 缺 to 且像命令；Would you be able to＋明確期限專業又有效。' },
    bonusChunk: ['At no extra charge.', '免費、不另外收費。'],
    check: {
      q: '下列哪一句正確使用 I’d rather 表達「我寧願換貨也不要退款」？',
      o: ['I’d rather get a replacement than a refund.', 'I’d rather to get a replacement than a refund.', 'I’d rather getting a replacement than a refund.'],
      wrong: {
        1: 'would rather 後面直接接原形動詞，不可加 to。',
        2: 'would rather 後面不接 V-ing，應接原形動詞 get。'
      },
      why: '固定句型：would rather + 原形動詞 (+ than ...)，口語一律縮寫為 I’d rather。'
    }
  },
  's4-u4': {
    upgrade: { stiff: 'First, you don’t listen. Second, names have no meaning.', natural: 'One reason is that we rarely listen closely; another is that names carry little meaning.', why: '用 that 子句與平行結構（One reason is...; another is...）大幅提升 B1–B2 寫作流暢度。' },
    bonusChunk: ['It slipped my mind.', '我一時忘記了。（比 I forgot 更自然委婉）'],
    check: {
      q: '你想用英文解釋「名字難記不代表你記性差」，哪一句最自然準確？',
      o: ['Forgetting names doesn’t mean your memory is bad.', 'Forget people’s names is not mean your memory is weak.', 'To forgetting names doesn’t meaning you have bad memory.'],
      wrong: {
        1: '原形動詞 Forget 不能當主詞，且一般動詞 mean 的否定要用 doesn’t，不能用 is not。',
        2: 'To 後面不可接 V-ing，且 doesn’t 後面須接原形 mean。'
      },
      why: '動名詞片語 Forgetting names 當單數主詞，配 doesn’t mean + that 子句。'
    }
  },
  's4-u5': {
    note: '訪談追問最自然的技巧是「回聲問句（Echo Question）」：抓住對方話裡最意外的詞，用上揚語調重複它（“The telephone? ↗”），就能讓對方主動展開精彩故事。',
    upgrade: { stiff: 'Why did you decide to move there?', natural: 'What made you decide to make the move?', why: 'Why did you 有時帶點質問感；What made you...? 更溫和、更有好奇心。' },
    bonusChunk: ['How did you get over the hump?', '你是怎麼熬過那段卡關期的？'],
    check: {
      q: '朋友說 “The hardest part of moving abroad was grocery shopping.”，你想用回聲問句自然追問，怎麼說最好？',
      o: ['Grocery shopping? Really—what was tricky about it?', 'Why do you hate buying food in supermarkets?', 'I also buy groceries every week at the store near me.'],
      wrong: {
        1: 'Why do you hate 過度解讀對方的意思（他說很難，沒說討厭），語氣也偏質問。',
        2: '立刻把話題拉回自己身上，打斷了對方還沒說完的故事。'
      },
      why: '重複關鍵詞（Grocery shopping?）再輕輕追問細節，是美式深度訪談與日常聊天的核心技巧。'
    }
  },
  's4-u6': {
    note: 'must 有兩個意思：「必須」和「一定是」。否定時就分開了：mustn’t 是「禁止」，要說「不可能是」得用 can’t。',
    upgrade: { stiff: 'It is impossible that this message is from my bank.', natural: 'This can’t be from my bank.', why: 'can’t be 一個詞就說完「不可能是」，日常對話比 It is impossible that … 自然。' },
    bonusChunk: ['It’s too good to be true.', '好到不像真的。'],
    check: {
      q: '同事的外套還在椅子上，電腦也開著。你推測他還沒下班，哪一句最合適？',
      o: ['He must still be here.', 'He mustn’t have left the office yet.', 'He has to be still here until six every day.'],
      wrong: {
        1: '推測「不可能已經離開」要說 can’t have left，mustn’t 是禁止。',
        2: '這句說的是規定他每天要待到六點，不是從線索推測。'
      },
      why: '有明顯線索、幾乎確定時，用 must be 推論現在的狀況。'
    }
  },
  's4-u7': {
    note: '面試尾聲被問 “Do you have any questions for us?” 千萬別說 “No, I’m good.” 問一個關於「前九十天成功標準」或「團隊目前最大瓶頸」的問題，立刻把你和其他求職者拉開差距。',
    upgrade: { stiff: 'I was responsible for helping customers and making it faster.', natural: 'I built a day-one checklist that cut client setup time from twelve days to four.', why: '把空泛的 responsible for 換成主動動詞（built / cut）加前後數據，面試官一聽就有畫面。' },
    bonusChunk: ['Hit the ground running.', '一上任就能立刻進入狀況。'],
    check: {
      q: '面試官問你「你過去解決過什麼難題？」，哪一種回答最有說服力？',
      o: ['先講原本耗時的原因，再說你做了什麼改動與量化成果', '從頭列出這份職位說明書上的十項日常例行工作與基本職責', '強調自己學習力非常強、非常認真負責，什麼雜事都能配合完成'],
      wrong: {
        1: '背職責清單聽不出你解決過什麼問題，也分不出你和別人差在哪。',
        2: '空泛形容自己認真負責缺乏證據，面試官無法驗證你的實力。'
      },
      why: '具體問題 → 你的行動 → 可驗證的結果，是最能讓面試官記住的黃金結構。'
    }
  },

  // ───────────── 5 B2 ─────────────
  's5-u1': {
    upgrade: { stiff: 'The data proves that the new rule made sales go up.', natural: 'While sales rose, other concurrent changes could have driven the increase.', why: '把絕對的 proves 換成 could have＋p.p.，說法就精準得多。' },
    bonusChunk: ['The jury is still out on this.', '這件事目前還沒有定論。'],
    check: {
      q: '報告顯示「導入新 App 後，會員平均消費增加」，但同期剛好遇到旺季促銷。哪一句評論最精準客觀？',
      o: ['The seasonal sale could have accounted for much of the jump in spending.', 'The seasonal sale definitely caused zero change in customer behavior.', 'This proves beyond doubt that the new app alone raised average spending.'],
      wrong: {
        1: '沒有證據顯示促銷「完全沒有影響（zero change）」，論斷過度武斷。',
        2: '忽略同期旺季促銷的干擾變因，犯了「把時間先後當成唯一因果」的謬誤。'
      },
      why: '用 could have accounted for 提出合理替代解釋，是商業報告、SAT 與 GMAT 的共通思維。'
    }
  },
  's5-u2': {
    upgrade: { stiff: 'You always hand in reports late. Don’t do it again.', natural: 'The last two reports came in late—what’s been getting in the way?', why: '用具體次數（the last two）取代貼標籤的 always，把指責轉成一起解題。' },
    bonusChunk: ['Keep me in the loop.', '有進展隨時讓我知道。'],
    check: {
      q: '你想對主管說「如果我早點知道進度落後，我當時就會調人幫忙」，哪一句與過去事實相反的假設完全正確？',
      o: ['If I’d known it was behind schedule, I would have shifted some work.', 'If I knew it was behind schedule, I will shift some work.', 'If I would have known it was behind schedule, I shifted some work.'],
      wrong: {
        1: '談論「過去沒發生的事」不能混用過去式＋will。',
        2: '標準英文書面語不在 if 子句裡放 would have，應用 If + had + p.p.。'
      },
      why: '與過去事實相反的第三條件句：If + 主詞 + had + p.p.，主詞 + would have + p.p.。'
    }
  },
  's5-u3': {
    note: '在緊湊敘事裡突然放一個極短句（如 “They hadn’t.”），靠的是「省略重複動詞＋前面長句的對比張力」，常用來製造反轉。',
    upgrade: { stiff: 'They thought they caught a thief, but actually they did not catch a thief.', natural: 'They thought they had caught a thief. They hadn’t.', why: '省去重複字詞並獨立成兩字短句，節奏更俐落。' },
    bonusChunk: ['Take on a life of its own.', '發展出超出原本預期的生命力。'],
    check: {
      q: '想接在 “Everyone assumed the rumor would fade away.” 後面製造乾脆反轉，哪一句最道地？',
      o: ['It didn’t.', 'It wasn’t.', 'It hadn’t fade.'],
      wrong: {
        1: '前句主動詞是一般動詞 fade，簡答應呼應助動詞 didn’t，不是 wasn’t。',
        2: 'hadn’t 後面不能接原形動詞 fade，且簡短反轉句應省略重複動詞。'
      },
      why: '過去一般動詞的簡短否定回扣一律用 didn’t，精準對應前句動作。'
    }
  },
  's5-u4': {
    upgrade: { stiff: 'Maybe you think nobody will come. Don’t worry, they will.', natural: 'You may be wondering whether people will come—a three-month trial will tell us.', why: '不空口保證（Don’t worry, they will），改用可驗證的試行方案回應疑慮。' },
    bonusChunk: ['Let’s run a small pilot first.', '我們先小規模試行看看。'],
    check: {
      q: '簡報從「問題」切換到「預算成本」時，哪一句路標句最自然流暢？',
      o: ['That brings me to the question of cost.', 'Now I want to finish problem and say money.', 'Let us stop the first part and talk the cost.'],
      wrong: {
        1: 'finish problem / say money 屬於中式逐字翻譯，搭配極不自然。',
        2: 'talk 是不及物動詞，不能直接接 the cost（須說 talk about the cost）。'
      },
      why: 'That brings me to... 是英語簡報串接上下段最自然、無縫的轉場路標句。'
    }
  },
  's5-u5': {
    upgrade: { stiff: 'The dinner was very bad and the price was too expensive.', natural: 'The fish was perfectly acceptable, and the bill was certainly memorable.', why: '價格不說 price is expensive（應用 high），而用冷面反諷讀者反而印象更深。' },
    bonusChunk: ['Damning with faint praise.', '明褒暗貶（表面稱讚小細節，實則否定整體）。'],
    check: {
      q: '書評寫道：“The novel is 600 pages long, and the cover design is genuinely impressive.” 這句話最可能暗示什麼？',
      o: ['內容冗長普通，評者挑不出內容優點只好誇封面', '這是一本極度精彩、封面與內容雙絕的傑作', '評論者認為 600 頁太短，希望作者再多寫續集'],
      wrong: {
        1: '如果內容精彩，書評不會把唯一真誠稱讚留給「封面設計」。',
        2: '把 600 頁和封面並列，反而是委婉暗示篇幅沉重卻缺乏亮點。'
      },
      why: '當評論者刻意避談核心品質（劇情／餐點）、只稱讚外圍細節（封面／燈具），往往就是委婉負評。'
    }
  },
  's5-u6': {
    note: '引述動詞會透露你的態度。寫 He claims 時，讀者會覺得你不太相信；寫 He points out 則表示你認為那是事實。要中立就用 say 或 according to。',
    upgrade: { stiff: 'The council said they didn’t do it, but I think they are lying.', natural: 'The council denies this, although its own minutes suggest otherwise.', why: '不必直接指控對方說謊。把否認和文件並列，讀者自己會判斷。' },
    bonusChunk: ['That remains to be seen.', '還有待觀察。'],
    check: {
      q: '受訪者的說法還沒有人查證，你想提醒讀者這一點，但不想指控他。哪一句最好？',
      o: ['He claims that the bridge was never inspected, which we have not been able to confirm.', 'He points out that the bridge was never inspected.', 'He finally confessed that the bridge was never inspected, as everybody in the town had already guessed long ago.'],
      wrong: {
        1: 'point out 表示你認為內容是事實，和「尚未查證」矛盾。',
        2: 'confess 是承認自己的過錯，這裡不合適，後半句也沒有來源。'
      },
      why: 'claim 標示出尚未證實，再直接說明目前無法確認，讀者就知道該保留幾分。'
    }
  },
  's5-u7': {
    note: '擋下臨時加塞（scope creep）時，不要讓自己變成「愛說不的人」。把選項排在桌上（準時上核心 vs. 延期含新功能），就能把衝突轉化成共同決策。',
    upgrade: { stiff: 'No, we cannot add that button because we are too busy.', natural: 'We can add it, though doing so this week pushes launch to Wednesday—which trade-off works better?', why: '說 we are too busy 像抱怨；把具體排程代價攤開請對方選，專業度立刻不同。' },
    bonusChunk: ['Let’s lock the scope for Friday.', '我們把週五上線的範圍定案下來。'],
    check: {
      q: '上線前兩天業務要求再加一個報表功能，哪一句回覆最專業又能守住品質？',
      o: ['We can ship Friday as planned and put the report first next week, or move launch to Wednesday.', 'No way—Sales always promises impossible features at the last minute without asking engineers first.', 'Sure, we’ll just skip security testing this time so everyone can get everything by Friday evening.'],
      wrong: {
        1: '情緒化抱怨其他部門無助解決問題，還會破壞跨團隊信任。',
        2: '跳過安全測試硬上線，出事的代價遠大於延後單一功能。'
      },
      why: '給出 A／B 兩種清楚的範圍與時程取捨，既尊重需求又保護交付品質。'
    }
  },

  // ───────────── 6 C1 ─────────────
  's6-u1': {
    upgrade: { stiff: 'People should stop using phones completely and stay bored.', natural: 'The aim is not to banish phones, but to stop treating every quiet minute as a flaw.', why: '極端主張一推就倒；先排除極端誤讀再界定目標。' },
    bonusChunk: ['I don’t wish to romanticize it.', '我無意美化這件事。'],
    check: {
      q: '在反駁「應該全面禁止遠距工作」時，哪一句最能展現 C1 精準讓步與界定範圍？',
      o: ['The goal isn’t to end remote work, but to protect shared collaboration hours.', 'Remote work is obviously terrible for every employee across every modern industry on earth.', 'Some employees enjoy working at home and others prefer offices, so both options are equally fine.'],
      wrong: {
        1: '使用 obviously、every 過度以偏概全，缺乏論證分寸。',
        2: '只說兩邊都可以，沒有提出有推進力的核心立場。'
      },
      why: '先用 not to A 避開一刀切，再用 but to B 提出精準可行的主張。'
    }
  },
  's6-u2': {
    upgrade: { stiff: 'You two shouldn’t argue; let’s just compromise halfway.', natural: 'It sounds as if we’re trying to solve the same problem from two different angles.', why: '空喊折衷常讓兩邊都不滿；先辨認共通核心問題，才能打開雙贏對話。' },
    bonusChunk: ['Let me make sure I’ve got both sides right.', '讓我確認一下我有沒有聽懂雙方的重點。'],
    check: {
      q: '兩位同事為了「產品先上線還是先補測試」吵起來，下列哪句調解開場最能把立場轉化為共同問題？',
      o: ['Neither of you wants a failed launch—so the real question is which risks we must test before Friday.', 'Calm down, both of you are being too emotional about a very simple decision.', 'I think speed matters more than quality, so let’s just ship it tonight and see.'],
      wrong: {
        1: '指責對方「太情緒化」只會火上加油，無助釐清爭點。',
        2: '直接偏袒一方並壓制測試風險，沒有做到中立整合。'
      },
      why: '點出雙方共享目標（avoid a failed launch），再聚焦於「具體優先順序」這個共同問題。'
    }
  },
  's6-u3': {
    upgrade: { stiff: 'Article A says X. Article B says Y. They are different.', natural: 'While both sources agree on the symptom, they trace it to competing causes.', why: '直接點出「共識點（symptom）」與「分歧點（competing causes）」，才算真正綜合來源。' },
    bonusChunk: ['Where the two accounts diverge is...', '兩份說法出現分歧的地方在於……'],
    check: {
      q: '研究 A 指出睡眠不足降低記憶力，研究 B 同意此現象但指出「輪班者常合併高壓飲食」，哪句最能精準綜合兩者？',
      o: ['Both link short sleep to weaker recall, yet Study B notes lifestyle confounders.', 'Study A proves sleep loss alone causes forgetting, whereas Study B discusses only restaurant meals and late dining.', 'Study A and Study B are both fascinating peer-reviewed scientific articles discussing modern human health habits.'],
      wrong: {
        1: '曲解了研究 B（研究 B 是在補充干擾因素，不是反對 A 或只談餐廳食物）。',
        2: '空洞廢話，沒有呈現任何資訊整合與邏輯關係。'
      },
      why: '一句話同時交代兩份來源的交集（link short sleep to weaker recall）與補充限定（confound the effect）。'
    }
  },
  's6-u4': {
    upgrade: { stiff: 'Per my previous email, please send the file ASAP.', natural: 'Just following up on the file we discussed—would Thursday afternoon work?', why: 'Per my previous email 在美式職場常帶有「你沒看信嗎」的被動攻擊意味；改成溫暖明確的跟進更得體。' },
    bonusChunk: ['Strike the right tone.', '拿捏到恰如其分的語氣。'],
    check: {
      q: '你要向一位初次合作的重要外部客戶致歉（因為附件寄錯版本），哪一句語域最恰當？',
      o: ['My apologies for sending the earlier draft; I’ve attached the updated version below.', 'Oops! My bad, totally attached the wrong file lol—here’s the real one.', 'Pursuant to an inadvertent transmission error, kindly discard the prior enclosure forthwith.'],
      wrong: {
        1: 'Oops / my bad / lol 屬於極度非正式口語，對初次合作重要客戶過於輕率。',
        2: '過度堆砌法律古舊官腔詞（Pursuant to / forthwith），顯得僵硬疏離。'
      },
      why: '專業商務美語追求「清晰、真誠、簡潔有禮」，既不隨便也不賣弄官腔。'
    }
  },
  's6-u5': {
    note: '聽大學講座或專業播客時，決定理解成敗的往往不是聽懂多少名詞，而是抓到講者的「限定條件訊號詞（provided that / only insofar as / with one major caveat）」。',
    upgrade: { stiff: 'The professor said the vaccine works for everyone.', natural: 'The speaker noted the effect held across trials, with one caveat regarding older cohorts.', why: '精準記下 caveat（但書／限制條件），才不會在摘要與考題裡踩中「過度推論」陷阱。' },
    bonusChunk: ['With one major caveat.', '附帶一個重要的但書。'],
    check: {
      q: '講者說：“The model predicts traffic well, provided that weather stays dry and no major event closes the bridge.” 下列哪個轉述最忠實？',
      o: ['模型準確，前提是天氣乾燥且橋梁未封閉。', '這套交通模型無論晴雨或大型活動影響，都能百分百準確預測車流。', '講者認為這套預測模型限制太多毫無用處，應立即停止採用並全面重寫。'],
      wrong: {
        1: '完全無視 provided that 引導的兩個必要前提，屬於過度推論。',
        2: '講者明說 predicts traffic well，只是指出適用邊界，並非否定模型。'
      },
      why: 'provided that = only if（前提條件）；聽講座與讀學術論文時務必優先圈出條件邊界。'
    }
  },
  's6-u6': {
    note: '協商條款時，談字句比談人安全。說 The wording could be read two ways，是在處理句子；說 You’re trying to make me pay，就變成在處理對方的動機。',
    upgrade: { stiff: 'This clause is unfair to me. You have to change it.', natural: 'As it stands, this clause could be read two ways. Could we add a line to make it clear?', why: 'As it stands 把焦點放在目前的文字，再請對方一起釐清，比較容易談成。' },
    bonusChunk: ['Get it in writing.', '要白紙黑字寫下來。'],
    check: {
      q: '合約寫著：「You may cancel at any time, provided that you give thirty days’ notice.」下列哪個理解正確？',
      o: ['想取消，就得提前三十天通知', '簽約滿三十天以後，就不能再取消', '隨時可以取消，三十天內會收到通知'],
      wrong: {
        1: 'thirty days 說的是要多早通知，不是簽約後的期限。',
        2: '該通知的是「你」（you give notice），不是對方通知你。'
      },
      why: 'provided that 引出必要條件：可以隨時取消，前提是提前三十天告知。'
    }
  },
  's6-u7': {
    note: '有說服力的反駁不是把對手罵成傻瓜，而是先幫對手的合理關切加分（The diagnosis deserves to be taken seriously），再精準切斷對方的推論跳躍。',
    upgrade: { stiff: 'The article is completely wrong about remote work and mentorship.', natural: 'The article identifies a real mentorship gap, yet mistakes physical presence for structured coaching.', why: '先認可對方抓到真問題，再指出解方背後的錯誤假設，讀者才會願意聽你講完。' },
    bonusChunk: ['Where the argument overreaches…', '這個論點過度推論之處在於……'],
    check: {
      q: '想反駁「延長營業時間就能提升門市獲利」的說法，哪一句最符合 C1 論證層次？',
      o: ['Longer hours may lift foot traffic, yet they assume extra sales will outpace staffing costs.', 'That idea is obviously absurd because every customer in the city prefers shopping online anyway.', 'Store hours are a complex topic with many different opinions, so managers should think carefully.'],
      wrong: {
        1: '用 obviously absurd 與 every customer 以偏概全，毫無證據支撐。',
        2: '空泛打圓場，完全沒有指出原論點哪個前提站不住腳。'
      },
      why: '承認客流可能增加（讓步），但點出忽略人事成本的隱藏前提（反駁），切中要害。'
    }
  },

  // ───────────── 7 C2 ─────────────
  's7-u1': {
    upgrade: { stiff: 'It could perhaps be argued that the plan may somewhat help.', natural: 'Early figures suggest the plan helped over one term, though long-term retention remains untested.', why: '刪掉疊床架屋的空洞弱化詞，改為具體說出「證據停在哪裡」，反而更有權威感。' },
    bonusChunk: ['Let an adverb do the work of an argument.', '用一個副詞偷渡論證（如濫用 clearly / obviously）。'],
    check: {
      q: '以下哪一句最符合 C2「精準且負責任的保留（honest hedging）」？',
      o: ['The trial lowered energy use by 9% across twelve buildings, though winter demand has not yet been measured.', 'The trial obviously revolutionized building efficiency and clearly guarantees permanent savings everywhere.', 'It might perhaps be tentatively suggested that energy use could possibly have changed slightly.'],
      wrong: {
        1: '濫用 obviously / clearly / guarantees，超出單次試行的證據範圍。',
        2: '連疊四層模糊詞（might / perhaps / tentatively / possibly），讓句子失去立場與資訊量。'
      },
      why: '誠實的保留先給出可查證事實（9% across twelve buildings），再精準指明未知邊界（winter demand）。'
    }
  },
  's7-u2': {
    upgrade: { stiff: 'Her mother felt very lonely and missed her late husband deeply.', natural: 'Her mother turned the plate a few degrees and said, “It’s very quiet now, having the clock right.”', why: '不直接寫出 lonely 或 sad，卻讓讀者從安靜的時鐘與微動作瞬間感受到缺席的重量。' },
    bonusChunk: ['Read between the lines.', '讀出字裡行間的弦外之音。'],
    check: {
      q: '小說裡寫道：“He wiped the spotless suitcase handle twice, then asked if the lemon tree needed water.” 這句話最主要展現什麼寫作技巧？',
      o: ['透過重複動作與瑣事，含蓄流露離別不捨', '精準記錄這名男子對居家清潔與陽台園藝照護的專業知識與習慣', '暗示這名男子記憶力明顯衰退，才剛擦過手把卻又完全忘記了'],
      wrong: {
        1: '擦拭本就乾淨（spotless）的手把並非出於衛生考量，而是拖延道別的心理映照。',
        2: '這是典型的壓抑情緒描寫，與失憶無關。'
      },
      why: 'C2 閱讀關鍵在於解讀「不合純粹實用邏輯的小動作」背後隱藏的情感張力。'
    }
  },
  's7-u3': {
    upgrade: { stiff: 'Opponents of fees just want free stuff and ignore budgets.', natural: 'The strongest case for free entry is dignity of access; my concern is whether fees are the real barrier.', why: '稻草人攻擊只會讓理性讀者反感；精準承接最強版本再追問真正瓶頸，論證更有力。' },
    bonusChunk: ['Put the other side’s strongest case first.', '先把反方最強的論點擺出來。'],
    check: {
      q: '辯論中對方反駁你：“You’re leaning heavily on that ‘if’.” 最有格調且能推進論證的回應是？',
      o: ['Fair point—we do need local attendance data first; my argument is about what follows if that pattern holds.', 'No, I never used the word “if,” and you are clearly trying to distract the audience.', 'Okay, you win; I guess my entire proposal is completely useless then.'],
      wrong: {
        1: '否認明顯事實並反咬對方，立刻喪失講者公信力。',
        2: '承認前提需驗證不等於全盤認輸，直接放棄論點太可惜。'
      },
      why: '大方承認需要數據驗證（Fair point），再把討論拉回「條件成立時的政策推演」，正是高階思辨風範。'
    }
  },
  's7-u4': {
    upgrade: { stiff: 'Commence hydration intake prior to engaging in vigorous ambulation.', natural: 'Drink a glass of water before you go for a brisk walk.', why: '刪去無謂的拉丁化名詞堆疊（nominalization），把動作還給簡潔明確的動詞。' },
    bonusChunk: ['Answer the question the reader actually has.', '直接回答讀者心裡真正想問的事。'],
    check: {
      q: '想把法務句子 “Failure to remit payment by the due date shall result in interest accrual.” 改寫成平易卻不失真的通知，哪一句最好？',
      o: ['Please pay by the due date; late payments accrue daily interest.', 'Don’t worry too much about exact deadlines—just transfer the payment whenever it feels convenient for you!', 'Non-remittance post-deadline triggers mandatory statutory interest compounding across outstanding balances.'],
      wrong: {
        1: '為了親切而刪掉遲繳加息的關鍵法律後果，屬於「簡化到失真」。',
        2: '換成另一串更艱澀的官腔名詞，完全沒有降低閱讀門檻。'
      },
      why: '好改寫同時守住兩條線：保留完整後果（不失真）＋說清讀者該做什麼（易懂）。'
    }
  },
  's7-u5': {
    upgrade: { stiff: 'In today’s rapidly evolving globalized society, communication plays a pivotal role.', natural: 'Two engineers left the meeting before anyone agreed on the deadline.', why: '砍掉適用於任何文章的萬用暖機廢話，第一句直接讓具體人物與事件登場。' },
    bonusChunk: ['Kill your darlings.', '狠心刪掉自己最得意卻拖慢節奏的句子（寫作界名言）。'],
    check: {
      q: '修稿時發現開頭第一句是 “Since the dawn of human history, people have always cared about food.”，最該怎麼處理？',
      o: ['整句刪除，直接從與本文主題相關的具體場景或核心問題切入', '把 dawn of human history 換成更艱深的詞彙以增加學術氣息', '保留這句，再多補三句解釋人類為什麼每天都需要吃飯'],
      wrong: {
        1: '換更難的字仍是空話（throat-clearing），浪費讀者的注意力。',
        2: '再補三句常識只會讓文章更拖沓，拖延真正主題出場。'
      },
      why: '把無資訊量的暖機開場白直接剪掉，文章力量立刻從第一行就展現出來。'
    }
  },
  's7-u6': {
    note: '百分比和百分點不同。從 2% 升到 3%，是增加 1 個百分點（one percentage point），也是增加五成（by fifty percent）。兩種說法都正確，給人的感覺卻差很多。',
    upgrade: { stiff: 'The risk increased very much, about 100%.', natural: 'The risk doubled, from one in ten thousand to two.', why: '附上起點和終點，讀者才知道「倍增」是大事還是小事。' },
    bonusChunk: ['Put it in perspective.', '放到整體脈絡來看。'],
    check: {
      q: '某校遲到率從 4% 降到 2%。哪一句的描述既正確又公平？',
      o: ['Lateness halved, from four percent of pupils to two.', 'Lateness fell by two percent, a fairly modest change.', 'Lateness fell by fifty percentage points in a single term.'],
      wrong: {
        1: '4% 到 2% 是下降兩個百分點，或下降五成；說 by two percent 不正確。',
        2: '五十個百分點要從例如 54% 降到 4%，和資料差太遠。'
      },
      why: '說 halved 並附上前後數字，相對變化和實際規模都交代了。'
    }
  },
  's7-u7': {
    note: '解碼美式職場委婉語（euphemisms）有兩大忌：一是照字面全信白忙一場，二是當眾戳破讓主管下不了台。心裡看懂、口頭問一個具體執行條件，才最拿得到真話。',
    upgrade: { stiff: 'So you are rejecting my proposal and just being polite?', natural: 'Happy to park this—what metric would make it worth reopening next quarter?', why: '不拆穿對方的台階，改問重啟條件；有路就會得到答案，沒路也能從容收尾。' },
    bonusChunk: ['Take it at face value.', '照字面意思全盤相信。'],
    check: {
      q: '你在美國會議提出新構想，副總裁笑著說 “Love the energy—let’s revisit this once priorities settle.” 哪個回應最老練？',
      o: ['Happy to park it—before we do, what outcome would make it worth revisiting later?', 'Awesome! Since you love it, I’ll book a kickoff meeting with engineering tomorrow morning.', 'Why don’t you just tell me directly that you hate the proposal instead of hiding behind corporate jargon?'],
      wrong: {
        1: '照字面把 Love the energy 當成批准開工，會嚴重誤判政治與資源訊號。',
        2: '當眾指責高層講官腔會立刻讓氣氛結冰，得不到支持還燒壞關係。'
      },
      why: '先優雅接住擱置訊號，再用一個平靜的條件問題探出真實空間，進退皆宜。'
    }
  },

  // ───────────── 8 近母語 ─────────────
  's8-u1': {
    upgrade: { stiff: 'You are early today. That is unusual. Oh, your brother is sick? Let’s continue joking.', natural: 'You’re early—who died? ... Oh, I’m sorry about the scan. Want to talk, or want a distraction?', why: '玩笑開得輕快，但聽到壞消息立刻真心切換語氣並尊重對方選擇，才是成熟語用能力。' },
    bonusChunk: ['Read the room.', '看懂現場氣氛（該開玩笑還是該收斂）。'],
    check: {
      q: '好友原本跟你輕鬆互虧，突然輕聲說 “Actually, my mom’s test results weren’t great.”，哪一種回應最展現近母語級高情商語用？',
      o: ['Ah, I’m so sorry. Do you want to talk about it, or would you rather I just keep you company?', 'Haha, classic you—always trying to change the subject when you lose an argument!', 'Everything happens for a reason! Just stay positive and don’t think about bad things.'],
      wrong: {
        1: '沒有接住對方情緒急轉彎，繼續開玩笑會造成嚴重社交傷害。',
        2: '用空泛正能量套語（Everything happens for a reason）敷衍對方，反而顯得缺乏同理心。'
      },
      why: '第一時間停住玩笑、真誠致意（I’m so sorry），並把「聊或不聊」的主導權交給對方。'
    }
  },
  's8-u2': {
    note: '跨國職場最容易踩的隱形地雷是「同詞不同意」：英式 quite good 常帶保留、table a proposal 是立刻討論；美式 quite good 多半偏肯定、table 則是先擱置。聽到時先確認。',
    upgrade: { stiff: 'You used the word “table” wrong; in America it means delay.', natural: 'Just to be sure we’re on the same page—by “table it,” do you mean discuss it now or park it?', why: '把歧義歸因給語言差異而非糾正對方，既避免誤事又顧全國際團隊面子。' },
    bonusChunk: ['Just so we’re on the same page.', '確認一下我們理解一致。'],
    check: {
      q: '跨國會議中英國同事說 “That’s quite an ambitious timeline” 並微微皺眉，你該怎麼接最得體？',
      o: ['Sounds like you see some real risks in that schedule—want to walk us through the tightest spots?', 'Great! Since you think it’s quite good, we’ll lock in the deadline right now.', 'You shouldn’t say “quite” in international meetings because it confuses people.'],
      wrong: {
        1: '忽略英式 understated 語氣與皺眉線索，強行鎖死時程會埋下大雷。',
        2: '當眾糾正同事用字顯得生硬且失禮，沒有聚焦在專案本身。'
      },
      why: '把對方的委婉保留翻譯成開放討論的邀請，既顯露文化敏銳度又推進工作。'
    }
  },
  's8-u3': {
    upgrade: { stiff: 'Be strong! Time heals all wounds. Call me if you need anything!', natural: 'I won’t pretend to know how hard this is. I’ll drop soup on your porch Thursday—no need to answer.', why: 'Call me if you need anything 把「開口求助的負擔」丟給傷心的人；直接做一件小而具體的事才真貼心。' },
    bonusChunk: ['No need to write back.', '不必回信（最溫柔的收尾句）。'],
    check: {
      q: '哪一段慰問訊息最真誠、不會給正在哀傷的朋友增加心理負擔？',
      o: ['I’ve been thinking of the afternoon your dad taught us to fix that bike. I’ll bring groceries Sunday—no need to come to the door.', 'Cheer up! At least he lived a long life. Let me know when you’re free so we can catch up soon!', 'I totally know exactly how you feel right now, so just call me whenever you want to explain what happened.'],
      wrong: {
        1: 'Cheer up / At least 容易否定對方此刻的哀傷，又要求對方約時間見面。',
        2: '宣稱「我完全懂你的感受」並要對方主動打電話解釋，徒增負擔。'
      },
      why: '具體回憶＋具體小行動＋免回壓力，是英語文化裡最深沉成熟的關懷表達。'
    }
  },
  's8-u4': {
    upgrade: { stiff: 'Anna is a very kind, generous, smart, and helpful friend. Cheers!', natural: 'Sam, you’re marrying someone who packs for the sea and still stops at the bus stop for a stranger. Cheers!', why: '羅列四個形容詞聽完就忘；用故事裡的物件回扣品格，聽的人才記得住。' },
    bonusChunk: ['Here’s to many more.', '敬未來更多美好時光。（萬用優雅舉杯句）'],
    check: {
      q: '準備 90 秒婚禮或退休致詞時，哪一種策略最容易打動聽眾？',
      o: ['講一個見得到畫面與品格的小故事，結尾回扣其中一件物品', '把主角從求學時代到退休的二十項得獎與升遷履歷依年份完整念完一遍', '從網路挑選一段通用優雅的祝福詩詞，全程穩健低頭照稿朗讀避免出錯'],
      wrong: {
        1: '念履歷像頒獎典禮報告，缺少人情味與節奏起伏。',
        2: '套用萬用模板聽不出你與主角的真實關係，也失去現場連結。'
      },
      why: '「一個畫面故事＋真誠轉折＋精準回扣」是英語演說與即席致詞最歷久彌新的結構。'
    }
  },
  's8-u5': {
    upgrade: { stiff: 'In Chinese culture, we have an idiom that roughly means hard work brings sweetness.', natural: 'My father didn’t say “well done”; he said, “You’ve had it bitter”—measuring the road, not just the medal.', why: '別用教科書口吻解說「在中華文化中……」，直接讓具體對話與畫面帶出跨文化溫度。' },
    bonusChunk: ['Make the language your own.', '把這門語言化為你自己的聲音。'],
    check: {
      q: '將母語裡獨特的比喻帶進英文寫作時，哪種做法最能讓英語讀者自然共鳴？',
      o: ['放在清楚的上下文情境裡，讓讀者不用翻註解也能感受到那個比喻的畫面與溫度', '直接逐字硬翻後，在後面附上一整段 200 字的學術詞源考據說明', '為了顯得「像母語者」，刻意刪除任何與自己成長背景相關的意象與經驗'],
      wrong: {
        1: '過長註解會打斷閱讀沉浸感，把散文變成語言學課本。',
        2: '抹除自我經驗會讓文章淪為「正確但可能是任何人寫的」樣板文字。'
      },
      why: '語言是廚房而非博物館——在精準與清晰的基礎上，你的獨特視角正是英文寫作最珍貴的香料。'
    }
  },
  's8-u6': {
    note: '說故事時，解釋越多，笑點越弱。講完結尾就停，不要補一句「因為他其實是……」。聽眾慢半拍才笑出來，往往笑得最久。',
    upgrade: { stiff: 'This is a very funny story. It is about my uncle and a goose.', natural: 'So my uncle’s driving, very carefully, for reasons that will become clear.', why: '預告好笑等於先給自己打分數。直接進場景，讓聽眾自己發現哪裡好笑。' },
    bonusChunk: ['You had to be there.', '你要在現場才懂。（講了沒人笑時的自嘲）'],
    check: {
      q: '你說的故事沒人笑，場面有點安靜。哪一種反應最能自然化解？',
      o: ['“Well, it was funnier with the goose. Anyway, who wants tea?”', '“No, listen, it’s funny because the goose was in the car the whole time. Do you understand?”', '“I’m so sorry, I always tell stories badly, and I don’t know why I even try.”'],
      wrong: {
        1: '回頭解釋笑點，只會讓冷場更長，還像在怪聽眾沒聽懂。',
        2: '過度自責會讓大家得回頭安慰你，氣氛更尷尬。'
      },
      why: '輕輕自嘲一句，馬上換話題，讓所有人都有台階下。'
    }
  },
  's8-u7': {
    note: '高壓 Q&A 最容易失分的不是答不出細部數字，而是急著吞下對方帶刺的假設，或在台上臨時編造一個「大概吧」的估計。拆開前提、誠實承諾補寄時間，公信力反而上升。',
    upgrade: { stiff: 'That’s not true, we didn’t fail, and I think the rural number is maybe around 15%.', natural: 'Two pieces there: six of eight clinics cut waits, and on the rural split I’d rather not guess—I’ll send the exact table by noon.', why: '先拆解前提避免情緒對撞，再拒絕現場瞎猜並給出明確交付時間，穩重度天差地別。' },
    bonusChunk: ['Let me separate the premise from the question.', '讓我把前提和問題拆開來看。'],
    check: {
      q: '簡報 Q&A 被追問一個你手邊確實沒有的偏鄉細分數據，哪一句最能維持專業信任？',
      o: ['I don’t have the rural split in front of me, and I’d rather not guess—I’ll send it by noon.', 'I’m fairly certain it’s somewhere between ten and forty percent, though don’t quote me on that.', 'That particular figure really isn’t relevant to my slides, so let’s move to the next question quickly.'],
      wrong: {
        1: '現場猜一個寬到無意義的區間（10%–40%），事後只要對不上就會重傷公信力。',
        2: '直接否定提問重要性並急著跳下一題，會讓台下懷疑你在隱瞞壞消息。'
      },
      why: '坦白手邊沒有＋不瞎猜＋給出具體回信時間，是高階演說者守住信任的鐵律。'
    }
  }
};
