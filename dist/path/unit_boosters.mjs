// 全 40 單元深度教學補強（Pre-A1 至近母語）：
// 每單元新增：語用微講堂（note）、生硬直譯→自然美語對照（upgrade）、額外高頻語塊（bonusChunk）、
// 以及 1 題全新原創「情境遷移檢核」（check，含每個干擾選項的具體錯因 wrong；o[0] 為正解，畫面依固定種子重排）。

export const UNIT_BOOSTERS = {
  // ───────────── 1 Pre-A1 ─────────────
  's1-u1': {
    note: '英文初次見面說完「Nice to meet you.」，回應幾乎固定加逗號與 too（Nice to meet you, too.），重音放在 YOU 或 TOO，不要逐字翻譯成「I very happy know you」。',
    upgrade: { stiff: 'I am very happy to know you.', natural: 'Nice to meet you!', why: '初次見面不用 happy to know you，Nice to meet you 才是最道地的日常招呼。' },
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
    note: '點飲料時直接說「Two teas, please.」就很有禮貌；中文常說「給我兩杯茶」，若直譯成 “Give me two teas.” 在美語裡聽起來像命令。',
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
    note: '介紹年齡只要說「He is ten.」或「He’s ten years old.」，千萬別寫成「He has ten years.」（受「他有十歲」直譯干擾）。',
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
    note: '說東西的位置時，東西前面幾乎都要加限定詞（the / my / a），例如 on the chair，不要光禿禿說 on chair。',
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
    note: '表達「在幾點鐘」固定用介系詞 at（at seven, at night），不要誤用 in seven 或 on seven。',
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

  // ───────────── 2 A1 ─────────────
  's2-u1': {
    note: '美語問職業最常用 “What do you do?”，而不是生硬的 “What is your job?”；回應時職業名稱前要加 a / an（a nurse, an engineer）。',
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
    note: '搭公車或捷運說「下車」是 get off，「上車」是 get on（大型交通工具可站立走動）；計程車或小轎車才用 get in / get out of。',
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
    note: '英文星期幾前面用 on（on Saturdays），加上 s 表示「每個星期六」的固定習慣；頻率副詞（usually / always / never）放在一般動詞之前、be 動詞之後。',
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
    note: '問外觀用 “What does it look like?”（它長什麼樣子？），注意句尾一定要有介系詞 like；若漏掉 like，意思就會變怪。',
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
    note: '婉拒邀約時，美語習慣先表達遺憾或謝謝，再給簡短理由，最後提一個替代時間（I’d love to, but ... How about Sunday?），才不會聽起來冷淡。',
    upgrade: { stiff: 'I cannot go. I have thing.', natural: 'I’d love to, but I already have plans.', why: 'have plans（已有安排）比直譯 have thing 自然十倍，先說 I’d love to 也更有禮貌。' },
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

  // ───────────── 3 A2 ─────────────
  's3-u1': {
    note: '講過去旅行經歷時，記得全篇維持過去式一致；許多學習者開頭用 went，講到第三句又滑回現在式 go。',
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
    note: '比較兩者時，單音節形容詞加 -er（cheaper, faster），三音節以上前面加 more（more comfortable），千萬別同時寫出 more cheaper！',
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
    note: '看公告最常考 must not（嚴格禁止）與 don’t have to（不必、非強制）的差別！兩者中文都有「不」，但意思完全不同。',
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
    note: '看診時說身體哪裡痛，最常用的三種說法：I have a headache / sore throat、My back hurts、I’ve had a fever since yesterday。',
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
    note: '英文說「如果明天沒下雨，我們就去公園」，if 條件子句裡要用現在簡單式（doesn’t rain），不能寫成 if it won’t rain！',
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

  // ───────────── 4 B1 ─────────────
  's4-u1': {
    note: '過去完成式（had + p.p.）不是「很久以前」，而是「在故事裡另一個過去時間點之前就已完成的事」，用來幫聽眾排好時間前後順序。',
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
    note: '表達不同意見時，直接說 “I disagree with you.” 容易讓對話僵掉；母語者常用「先部分認同＋再轉折」：I see your point, but... / I agree with the goal, just not the method.',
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
    note: '客訴協商時，用 would / could 把要求軟化成專業語氣（Would you be able to...? / I’d rather...），反而比情緒化責罵更快拿到補償方案。',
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
    note: '說明文裡用路標句（One reason is that... / Another reason is that... / Fortunately...）能讓聽眾不必回頭看稿也跟得上你的邏輯骨架。',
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

  // ───────────── 5 B2 ─────────────
  's5-u1': {
    note: '判讀商業與新聞數據時，母語高階寫作絕不輕易說「證明了（proved）」，而是精準區分「結果看起來不錯（promising）」與「尚有干擾變因（could have kept people from leaving）」。',
    upgrade: { stiff: 'The data proves that the new rule made sales go up.', natural: 'While sales rose, other concurrent changes could have driven the increase.', why: '把絕對的 proves 換成 could have＋p.p.，立刻展現 B2–C1 批判思維與精準度。' },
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
    note: '職場給負面回饋的黃金公式：「先肯定具體強項 → 陳述客觀事實與影響 → 問是什麼卡住了（What’s been getting in the way?）→ 共訂可行下一步」。',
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
    note: '在緊湊敘事裡突然放一個極短句（如 “They hadn’t.”），靠的是「省略重複動詞＋前面長句的對比張力」，這是英文非虛構寫作製造反轉的招牌手法。',
    upgrade: { stiff: 'They thought they caught a thief, but actually they did not catch a thief.', natural: 'They thought they had caught a thief. They hadn’t.', why: '省去重複字詞並獨立成兩字短句，節奏瞬間俐落有力。' },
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
    note: '美式商業簡報最忌諱「一口氣講完才祈禱沒人反對」；高手會主動搶先說出聽眾心裡最大的疑慮（You may be wondering whether...），再給出低風險試行方案（pilot / trial）。',
    upgrade: { stiff: 'Maybe you think nobody will come. Don’t worry, they will.', natural: 'You may be wondering whether people will come—a three-month trial will tell us.', why: '不空口保證（Don’t worry, they will），改用可驗證的試行方案回應疑慮，專業度立現。' },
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
    note: '英美評論裡的「含蓄降溫（understatement）」殺傷力遠大於直接罵爛：像 perfectly acceptable（勉強及格）、memorable（貴得難忘）常是禮貌包裝下的冷面吐槽。',
    upgrade: { stiff: 'The dinner was very bad and the price was too expensive.', natural: 'The fish was perfectly acceptable, and the bill was certainly memorable.', why: '價格不說 price is expensive（應用 high），而用冷面反諷更能展現 C1 語氣掌控。' },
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

  // ───────────── 6 C1 ─────────────
  's6-u1': {
    note: 'C1 論說文寫作的關鍵是「精準界定範圍（scope）」：用 “The aim is not to A. It is to B.” 先擋掉讀者可能貼上的極端標籤，再立住核心主張。',
    upgrade: { stiff: 'People should stop using phones completely and stay bored.', natural: 'The aim is not to banish phones, but to stop treating every quiet minute as a flaw.', why: '極端主張一推就倒；先排除極端誤讀再界定目標，正是 GRE／IELTS 高分論證核心。' },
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
    note: '調解分歧時，「鋼人轉述（steelmanning）」比急著提方案更有效：先把雙方真正的擔憂重述到對方點頭說 “Yes, that’s right”，接著把對立改寫成「共同要解的問題」。',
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
    note: '跨文本整合摘要（如 TOEFL / Cambridge CPE / AP Synthesis）絕不是「先摘 A、再摘 B」的流水帳，而是圍繞「兩者在哪裡共識、在哪裡分歧、為何分歧」重組架構。',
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
    note: '語域（register）切換是 C1 的核心考點：對好友說 “Sorry I flaked” 親切自然，寫進客戶正式信卻會顯得失禮；反之把 “Pursuant to our correspondence” 拿來傳訊給同事又太官腔。',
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

  // ───────────── 7 C2 ─────────────
  's7-u1': {
    note: '「誠實的保留（honest hedging）」與「閃爍其詞」一線之隔：別堆砌 might perhaps somewhat，而是明確指出「哪一段已確定、哪一段因樣本或時間受限而保留」。',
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
    note: '文學與高階美劇常透過「具體物件的微小動作」承載情緒（如母親轉動盤子、修好的時鐘），稱作 objective correlative——寫作時「呈現畫面（show）」遠勝「宣布情緒（tell）」。',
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
    note: '高階辯論最讓人信服的起手式不是攻擊對方最弱的稻草人，而是「先把對方的最強版本說得比對方還好（Steelman）」，再指出該論點成立所倚賴的關鍵實證前提。',
    upgrade: { stiff: 'Opponents of fees just want free stuff and ignore budgets.', natural: 'The strongest case for free entry is dignity of access; my concern is whether fees are the real barrier.', why: '稻草人攻擊只會讓理性讀者反感；精準承接最強版本再追問真正瓶頸，論證力道倍增。' },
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
    note: '平易英語（Plain Language）的核心不是把所有字換成小學詞彙，而是「以讀者的行動疑問為中心」——病人不在乎術語叫什麼，而在乎「會不會跌倒、現在該做什麼」。',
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
    note: 'Steven Pinker 與 William Zinsser 都提醒：初稿裡最常讓讀者分心的，不是困難概念，而是作者「沉醉於炫耀自己文采」卻沒推進論點的那一句——把它剪進「以後再用」資料夾吧！',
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

  // ───────────── 8 近母語 ─────────────
  's8-u1': {
    note: '美英熟人之間的鬥嘴（banter）建立在高度信任與安全感上：玩笑專挑無傷大雅的小事，一旦對方露出真正脆弱或壞消息，高手會在半秒內降速收起玩笑、遞出空間與選擇。',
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
    note: '跨國職場最容易踩的隱形地雷是「同詞不同意」：英式 quite good 常帶保留、table a proposal 是立刻討論；美式 quite good 多半偏肯定、table 則是先擱置。真正的高手會笑著確認！',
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
    note: '沉重時刻（喪親、重病、重大挫折）的英文最怕「強迫對方振作的空話」；最有重量的安慰包含三元素：承認不知對方多痛、分享一個具體溫暖記憶、給一個「對方不必回應」的小幫忙。',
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
    note: '即席致詞（toast）的黃金結構只有三步：「講一個具體可愛的小故事 → 用短句轉折點出這個人真正的品格 → 結尾用回扣（callback）把前面的物件再提一次舉杯」。',
    upgrade: { stiff: 'Anna is a very kind, generous, smart, and helpful friend. Cheers!', natural: 'Sam, you’re marrying someone who packs for the sea and still stops at the bus stop for a stranger. Cheers!', why: '羅列四個形容詞聽完就忘；用故事裡的物件回扣品格，全場十年後都還記得。' },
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
    note: '母語級表達的終點不是抹去自己的文化背景、偽裝成別人，而是在精準掌握英語節奏與語法後，能自信地把自己的生命經驗、幽默與家鄉意象化成讀者不需註解就能共鳴的英文。',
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
  }
};
