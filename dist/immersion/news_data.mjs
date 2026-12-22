// Authentic American broadcast & print news decoding corpus (original writing, NPR / AP / NYT / WSJ style).
export const NEWS_REPORTS = [
  {
    id: 'news-fed',
    outletStyle: 'NPR / WSJ 財經快報',
    category: '經濟與利率',
    level: 'B2–C1',
    durationSec: 42,
    headline: 'Fed Holds Rates Steady Amid Sticky Services Inflation, Signals Patience',
    headlinePlain: 'The Federal Reserve kept interest rates unchanged because inflation in the services sector remains stubbornly high, and officials indicated they will wait before cutting rates.',
    headlineRules: [
      { fragment: 'Fed Holds … Signals', rule: '現在式表剛發生的事', explain: '美語新聞標題一律用現在簡單式報導剛公布的新聞，營造即時感，實際對應過去式 held / signaled。' },
      { fragment: 'Amid Sticky Services Inflation', rule: 'Amid + 密集名詞堆疊', explain: 'amid 表「在……背景下」；sticky inflation 是財經新聞慣用隱喻，指「黏著不降、難以下滑的通膨」。' },
      { fragment: '省略冠詞與連接詞', rule: '逗號取代 and，省去 the', explain: '新聞標題省掉 the（Fed, rates）並用逗號銜接兩個並列動作（Holds …, Signals …）。' }
    ],
    predictPrompt: '看到標題裡的 “sticky inflation” 和 “signals patience”，你預期聯準會接下來會立刻降息，還是按兵不動？',
    leadSummaryZh: '美國聯準會剛結束為期兩天的利率會議，市場正關注服務業物價與今年降息的可能時程。',
    sentences: [
      {
        en: 'The Federal Reserve kept its benchmark interest rate unchanged on Wednesday, extending a pause that has held borrowing costs at a two-decade high.',
        zh: '聯準會週三維持基準利率不變，延續了將借貸成本停留在二十年高點的暫停升息局面。',
        role: 'fact',
        markers: ['kept … unchanged', 'extending a pause', 'two-decade high']
      },
      {
        en: 'In a brief policy statement, officials noted that inflation has cooled markedly from its peak, yet stopped short of promising a rate cut this summer.',
        zh: '官員在簡短的政策聲明中指出，通膨已較高點顯著降溫，但並未承諾今夏降息。',
        role: 'attribution',
        markers: ['noted that', 'cooled markedly', 'stopped short of']
      },
      {
        en: 'Stubbornly high housing and insurance costs continue to squeeze household budgets across major metropolitan areas.',
        zh: '居高不下的房租與保險費用，仍持續擠壓美國各大都會區家庭的預算。',
        role: 'fact',
        markers: ['stubbornly high', 'squeeze household budgets']
      },
      {
        en: 'Speaking to reporters afterward, Chair Jerome Powell pushed back on speculation that policymakers are worried about an imminent downturn.',
        zh: '會後面對記者時，主席鮑爾反駁了「決策官員擔憂經濟即將衰退」的市場臆測。',
        role: 'attribution',
        markers: ['pushed back on', 'speculation', 'imminent downturn']
      },
      {
        en: 'Economists surveyed before the meeting were split, with several warning that waiting too long could cool the labor market faster than intended.',
        zh: '會前受訪的經濟學家意見分歧，數位學者警告，觀望太久可能讓勞動市場降溫得比預期更快。',
        role: 'framing',
        markers: ['were split', 'warning that', 'faster than intended']
      },
      {
        en: 'Wall Street stocks edged lower following the remarks as bond traders pared back bets on multiple cuts before year-end.',
        zh: '談話過後華爾街股市微幅走低，債市交易員也縮減對年底前多次降息的押注。',
        role: 'fact',
        markers: ['edged lower', 'pared back bets']
      }
    ],
    jargon: [
      { phrase: 'stop short of (doing)', ipa: '/stɑːp ʃɔːrt əv/', meaningZh: '點到為止；未進一步做到……', nuanceZh: '美語政治與財經新聞極高頻片語，精準界定「官方說到哪裡就停住，沒有給出承諾」。', example: 'The minister criticized the delay but stopped short of calling for a resignation.' },
      { phrase: 'push back on', ipa: '/pʊʃ bæk ɑːn/', meaningZh: '反駁、回擊（某項說法或壓力）', nuanceZh: '比 reject 更口語、更有對話張力，常用於記者會答詢或政策辯論。', example: 'She pushed back on the claim that remote work had lowered productivity.' },
      { phrase: 'pare back bets', ipa: '/pɛr bæk bɛts/', meaningZh: '縮減押注、下調預期', nuanceZh: '市場新聞慣用語，pare 原意是削果皮，引申為「逐步修剪、縮減規模」。', example: 'Investors pared back bets on an early rate cut after the jobs report.' },
      { phrase: 'edge lower / higher', ipa: '/ɛdʒ ˈloʊər/', meaningZh: '微幅走低／小幅攀升', nuanceZh: '比 fall slightly 更道地的美式財經動詞，表達幅度溫和的市場波動。', example: 'Oil prices edged higher ahead of the weekend summit.' }
    ],
    questions: [
      {
        type: 'blind',
        prompt: '根據這則廣播，聯準會對「今年夏天降息」採取什麼態度？',
        options: [
          '肯定通膨已有降溫，但尚未承諾今夏會降息。',
          '已明確宣布今年夏天將分兩次降息。',
          '表示因為經濟即將衰退，月底就會召開緊急會議降息。'
        ],
        answer: 0,
        evidenceIndex: 1,
        why: '原文第二句明說 officials noted that inflation has cooled markedly ..., yet stopped short of promising a rate cut this summer（並未承諾今夏降息）。',
        wrong: {
          '1': '原文說的是 stopped short of promising a rate cut（沒有做出降息承諾），債市反而是「縮減」多次降息押注（pared back bets）。',
          '2': '相反！第四句說 Powell pushed back on speculation that policymakers are worried about an imminent downturn，他直接反駁了即將衰退的臆測。'
        }
      },
      {
        type: 'literacy',
        prompt: '哪一個資訊屬於「外部專家的分歧觀點／風險提醒（Framing）」，而非聯準會已執行的官方行動？',
        options: [
          '觀望太久可能讓勞動市場降溫過快。',
          '聯準會週三維持基準利率不變。',
          '談話後美股微幅走低、債市縮減押注。'
        ],
        answer: 0,
        evidenceIndex: 4,
        why: '第五句以 Economists surveyed … were split, with several warning that … 引出外部經濟學家的前瞻警告，屬於觀點框架而非既成事實。',
        wrong: {
          '1': '這是第一句直接報導的官方決議事實（kept its benchmark interest rate unchanged）。',
          '2': '這是第六句紀錄的市場即時走勢事實（stocks edged lower）。'
        }
      }
    ],
    retellPrompt: '想像你是晨間主播，請關掉逐字稿，用 2–3 句英文口頭交代：聯準會做了什麼決定、理由是什麼、市場與專家怎麼反應。',
    retellGoals: [
      '交代利率維持不變（kept rates unchanged / held steady）',
      '提到通膨降溫但服務業或房租仍高，尚未承諾降息（stopped short of promising）',
      '補一句專家警告或股市微跌的反應'
    ],
    retellModel: 'The Fed held interest rates steady on Wednesday, noting that inflation has cooled but stopping short of promising a summer cut. While Powell pushed back on downturn fears, some economists warned that waiting too long could hurt jobs, and stocks edged lower.'
  },
  {
    id: 'news-ai',
    outletStyle: 'AP / NYT 科技與國會報導',
    category: '科技與監管',
    level: 'B2–C1',
    durationSec: 44,
    headline: 'Senate Panel Set to Grill AI Chiefs Over Safety Guardrails',
    headlinePlain: 'A Senate committee is scheduled to aggressively question artificial intelligence executives about safety limits and oversight.',
    headlineRules: [
      { fragment: 'Set to Grill', rule: 'be set to + V 表即將發生；grill = 嚴厲質詢', explain: '新聞省去 is，用 Set to 表「即將」；grill 原為炙烤，國會新聞用來形容「連番尖銳拷問」。' },
      { fragment: 'AI Chiefs', rule: 'Chiefs 代稱執行長們', explain: '為了節省版面，美媒常用 chiefs、bosses、heads 取代 chief executive officers。' },
      { fragment: 'Safety Guardrails', rule: '護欄隱喻「安全邊界／規範」', explain: '科技政策新聞幾乎天天出現 guardrails，指防止失控的制度與技術護欄。' }
    ],
    predictPrompt: '看到 “grill AI chiefs” 與 “guardrails”，你覺得這場聽證會氣氛會偏向合作慶功，還是雙方針鋒相對？',
    leadSummaryZh: '美國參議院委員會即將召開聽證會，要求多家大型 AI 實驗室負責人說明模型上市前的測試與安全透明度。',
    sentences: [
      {
        en: 'Lawmakers on a bipartisan Senate committee are set to question executives from three leading artificial intelligence labs on Thursday over how they test flagship models before public release.',
        zh: '美國參議院跨黨派委員會的議員將於週四質詢三家領先 AI 實驗室的高層，焦點在於旗艦模型公開前如何進行安全測試。',
        role: 'fact',
        markers: ['bipartisan', 'are set to question', 'flagship models']
      },
      {
        en: 'According to prepared testimony obtained by reporters, company leaders will argue that rigid federal licensing could hand an edge to overseas rivals.',
        zh: '根據記者取得的書面證詞，企業領袖將主張過於僵化的聯邦許可制度，可能讓海外競爭對手取得優勢。',
        role: 'attribution',
        markers: ['According to prepared testimony', 'hand an edge to']
      },
      {
        en: 'Consumer advocates, however, contend that voluntary industry pledges have repeatedly fallen short once commercial deadlines tighten.',
        zh: '然而，消費者權益團體主張，一旦商業上線時程緊縮，業界自願性承諾一再無法落實。',
        role: 'attribution',
        markers: ['contend that', 'voluntary pledges', 'fallen short']
      },
      {
        en: 'The hearing comes weeks after two former safety researchers went public with concerns that internal red-team reviews were rushed.',
        zh: '這場聽證會召開的數週前，兩名前安全研究員才剛公開表達憂慮，指內部紅隊壓力測試過於倉促。',
        role: 'fact',
        markers: ['comes weeks after', 'went public with', 'red-team reviews']
      },
      {
        en: 'Even if senators find rare common ground on disclosure rules, analysts say sweeping legislation remains an uphill battle in an election year.',
        zh: '分析師指出，即使參議員在資訊揭露規範上罕見找到共識，要在選舉年通過全面性立法依然是一場硬仗。',
        role: 'framing',
        markers: ['find common ground', 'sweeping legislation', 'uphill battle']
      },
      {
        en: 'For now, the committee is weighing a narrower bill that would require third-party audits for systems used in healthcare and critical infrastructure.',
        zh: '目前該委員會正權衡一項範圍較窄的法案，擬要求醫療與關鍵基礎設施所使用的系統接受第三方稽核。',
        role: 'fact',
        markers: ['weighing a narrower bill', 'third-party audits']
      }
    ],
    jargon: [
      { phrase: 'hand an edge to', ipa: '/hænd ən ɛdʒ tuː/', meaningZh: '把優勢拱手讓給……', nuanceZh: 'edge 在商務與政策報導中指「競爭優勢」，比 give an advantage 更有新聞張力。', example: 'Delaying the upgrade could hand an edge to smaller nimble competitors.' },
      { phrase: 'go public with', ipa: '/ɡoʊ ˈpʌblɪk wɪð/', meaningZh: '將（內情或疑慮）公諸於世', nuanceZh: '常用於吹哨者、研究員或知情人士決定不再私下溝通而公開發聲。', example: 'Engineers went public with the defect after internal memos went unanswered.' },
      { phrase: 'an uphill battle', ipa: '/ən ˈʌpˌhɪl ˈbæɾəl/', meaningZh: '一場硬仗、困難重重的推進', nuanceZh: '美語新聞描述法案、改革或逆轉勝難度時的超級高頻慣用語。', example: 'Passing the tax reform will be an uphill battle in the split chamber.' },
      { phrase: 'weigh a bill / option', ipa: '/weɪ ə bɪl/', meaningZh: '權衡、斟酌某項法案或方案', nuanceZh: '新聞裡 weigh 幾乎等於「正審慎考慮中，尚未拍板」。', example: 'City leaders are weighing a congestion fee for downtown commuters.' }
    ],
    questions: [
      {
        type: 'blind',
        prompt: '面對聯邦監管，AI 企業高層與消保團體的核心分歧是什麼？',
        options: [
          '企業擔心嚴格許可制削弱對海外對手的競爭力；消保團體認為業界自願承諾在趕進度時經常跳票。',
          '企業要求政府立刻全面禁止開源模型；消保團體則反對任何第三方稽核。',
          '雙方已達成協議，將由參議院接管所有實驗室的紅隊測試。'
        ],
        answer: 0,
        evidenceIndex: 1,
        why: '第二句交代企業憂慮 rigid federal licensing could hand an edge to overseas rivals，第三句對照消保團體指 voluntary industry pledges have repeatedly fallen short。',
        wrong: {
          '1': '原文完全沒有提到禁止開源模型，第三方稽核也是委員會正在權衡（weighing）的較窄法案方向，而非消保團體反對的項目。',
          '2': '第四、五句明說雙方立場分歧且全面立法仍是硬仗，並沒有達成由參議院接管測試的協議。'
        }
      },
      {
        type: 'literacy',
        prompt: '報導引述「企業將主張嚴格許可會讓海外對手得利」的依據是什麼？',
        options: [
          '記者事前取得的書面證詞（prepared testimony），聽證會尚未實際登場。',
          '聽證會結束後的國會正式表決紀錄。',
          '兩名前安全研究員在社群上轉述的猜測。'
        ],
        answer: 0,
        evidenceIndex: 1,
        why: '第二句開頭明確寫出 According to prepared testimony obtained by reporters, company leaders will argue …，屬於會前引述（attribution）。',
        wrong: {
          '1': '第一句說聽證會 are set to question … on Thursday，尚未召開更未表決。',
          '2': '兩名前研究員反映的是內部紅隊測試太趕（第四句），不是企業的競爭力論點。'
        }
      }
    ],
    retellPrompt: '關掉文稿，用 2–3 句英文轉述這則國會新聞：誰要被質詢、正反兩邊各怕什麼、目前最可能推的折衷法案是什麼。',
    retellGoals: [
      '說明參議院將質詢 AI 高層（test models / guardrails）',
      '點出企業怕失去競爭優勢 vs. 倡議者不信任自願承諾',
      '提到全面立法很難，但正在權衡醫療與基建的第三方稽核（third-party audits）'
    ],
    retellModel: 'A bipartisan Senate panel is set to grill top AI executives over pre-release testing. Executives warn strict licensing could hand an edge to foreign rivals, while advocates say voluntary pledges fall short. Because sweeping legislation faces an uphill battle, senators are weighing narrower audit rules for high-risk sectors.'
  },
  {
    id: 'news-grid',
    outletStyle: 'PBS NewsHour / AP 氣候與基建報導',
    category: '能源與氣候',
    level: 'B2–C1',
    durationSec: 43,
    headline: 'Extreme Heat Strains Western Power Grid as Utilities Scramble for Storage',
    headlinePlain: 'Severe hot weather is putting heavy pressure on the electricity network in the western United States while power companies rush to add battery storage.',
    headlineRules: [
      { fragment: 'Strains … Power Grid', rule: 'strain = 讓系統承受過載壓力', explain: '基建與醫療新聞最常用 strain 表示「拉緊、吃緊、快撐不住」。' },
      { fragment: 'as Utilities Scramble', rule: 'as 表「在……同時」；utilities = 公用事業電力公司', explain: '美語中 utilities 指水電瓦斯公司；scramble for 充滿畫面感，指「急忙搶建／手忙腳亂應變」。' }
    ],
    predictPrompt: '當新聞說太陽能發電明明創新高、電網卻在「傍晚」最吃緊，你猜關鍵瓶頸在哪裡？',
    leadSummaryZh: '美國西南部連日高溫破紀錄，電力公司在傍晚太陽下山、冷氣仍全開的時段面臨最嚴峻的調度考驗。',
    sentences: [
      {
        en: 'A punishing heat dome parked over the American Southwest drove afternoon electricity demand near all-time highs this week.',
        zh: '籠罩美國西南部的酷熱高壓「熱穹」本週將午後用電需求推近歷史新高。',
        role: 'fact',
        markers: ['punishing heat dome', 'drove … near all-time highs']
      },
      {
        en: 'Grid operators avoided rolling blackouts largely because solar farms flooded the network at midday and giant battery banks discharged power after sunset.',
        zh: '電網調度單位之所以避開輪流停電，主要靠太陽能電廠在正午大量供電，並由大型電池儲能站在日落後放電。',
        role: 'fact',
        markers: ['rolling blackouts', 'flooded the network', 'discharged power']
      },
      {
        en: 'Still, engineers caution that the tightest window arrives between six and nine p.m., when solar output plunges just as residents crank up air conditioners at home.',
        zh: '儘管如此，工程師提醒最吃緊的時段落在傍晚六點到九點，此時太陽能出力驟降，民眾正好返家猛開冷氣。',
        role: 'attribution',
        markers: ['caution that', 'tightest window', 'crank up']
      },
      {
        en: 'Several regional utilities have accelerated plans to build grid-scale storage, though supply bottlenecks for transformers have stretched timelines by months.',
        zh: '數家區域電力公司已加速興建電網級儲能設施，但變壓器供應瓶頸讓工期拉長數月。',
        role: 'fact',
        markers: ['grid-scale storage', 'supply bottlenecks', 'stretched timelines']
      },
      {
        en: 'Critics argue that billions in emergency upgrades could soon trickle down to monthly utility bills unless regulators cap rate hikes.',
        zh: '批評者認為，除非監管機關限制電費漲幅，否則數十億美元的緊急升級成本很快就會轉嫁到每月電費帳單上。',
        role: 'framing',
        markers: ['Critics argue', 'trickle down to', 'cap rate hikes']
      },
      {
        en: 'State energy officials say incentives for smart thermostats helped shave hundreds of megawatts off peak load during Tuesday’s surge.',
        zh: '州政府能源官員表示，智慧溫控器的補助方案在週二的用電高峰期間，協助削去數百千瓩的尖峰負載。',
        role: 'attribution',
        markers: ['shave … off peak load']
      }
    ],
    jargon: [
      { phrase: 'rolling blackouts', ipa: '/ˈroʊlɪŋ ˈblækaʊts/', meaningZh: '分區輪流停電', nuanceZh: '天氣與能源新聞必備名詞，區別於全面大停電（widespread outage）。', example: 'Operators urged residents to conserve power to avoid rolling blackouts.' },
      { phrase: 'crank up', ipa: '/kræŋk ʌp/', meaningZh: '把（冷氣、音量、產量）開到很大', nuanceZh: '極道地的美式日常與廣播口語，比 turn up high 更有動作感。', example: 'Everyone cranked up the AC the minute the heat wave hit.' },
      { phrase: 'shave … off', ipa: '/ʃeɪv ɔːf/', meaningZh: '削去、減少（時間、成本或負載）', nuanceZh: '常用於數據報導，形容把尖峰或成本「修剪掉一塊」。', example: 'The new express bus shaved fifteen minutes off my morning commute.' },
      { phrase: 'cap rate hikes', ipa: '/kæp reɪt haɪks/', meaningZh: '為費率調漲設定上限', nuanceZh: 'cap 當動詞是「設上限」，hike 在財經民生新聞裡指「漲價、升息」。', example: 'Lawmakers proposed a measure to cap rent hikes at five percent.' }
    ],
    questions: [
      {
        type: 'blind',
        prompt: '為何電網本週成功避開輪流停電，但工程師仍特別緊盯傍晚 6–9 點？',
        options: [
          '白天靠太陽能與日落後大型儲能撐住，但傍晚太陽能出力驟降又逢返家開冷氣高峰。',
          '因為電池儲能站在日落前就全部故障，必須改靠核電廠重啟。',
          '因為智慧溫控器在週二失效，導致夜間工業用電暴增。'
        ],
        answer: 0,
        evidenceIndex: 2,
        why: '第二句說明靠太陽能與儲能避開停電，第三句點出傍晚六點到九點是 solar output plunges just as residents crank up air conditioners 的最吃緊時段。',
        wrong: {
          '1': '原文說電池儲能成功在日落後放電（discharged power after sunset），並非故障，也未提及核電廠。',
          '2': '第六句相反地指出智慧溫控器成功削去數百千瓩尖峰負載（helped shave hundreds of megawatts off peak load）。'
        }
      },
      {
        type: 'literacy',
        prompt: '「緊急升級成本可能轉嫁到家庭電費」在報導中屬於哪種資訊來源？',
        options: [
          '批評者的警告論點（Critics argue …），附帶「除非監管設上限」的條件。',
          '州能源官員已經正式簽署的漲價公告。',
          '電力公司公開承認明年一定漲價 30% 的財報數據。'
        ],
        answer: 0,
        evidenceIndex: 4,
        why: '第五句以 Critics argue that … could soon trickle down … unless regulators cap rate hikes 呈現，屬政策爭議中的批評觀點與預警。',
        wrong: {
          '1': '州官員（第六句）談的是智慧溫控器的節電成效，並未宣布漲價。',
          '2': '文中完全沒有提到 30% 或任何確定漲幅。'
        }
      }
    ],
    retellPrompt: '關掉文稿，用 2–3 句英文播報這則西部高溫電網新聞：熱穹帶來什麼壓力、靠什麼撐過停電、接下來還有哪兩個隱憂（工期與電費）。',
    retellGoals: [
      '提到高溫把用電推近新高，但靠太陽能和儲能避開輪流停電',
      '點出傍晚六到九點最吃緊',
      '提到變壓器缺貨拖慢工期，或電費上漲的擔憂'
    ],
    retellModel: 'Extreme heat pushed Western electricity demand near record levels, though solar power and battery storage helped operators avoid rolling blackouts. Engineers still watch the evening window closely as solar drops and home AC demand spikes, while transformer bottlenecks and potential bill hikes remain major concerns.'
  },
  {
    id: 'news-housing',
    outletStyle: 'NYT / NPR 都會民生報導',
    category: '居住與政策',
    level: 'B2–C1',
    durationSec: 44,
    headline: 'Zoning Overhaul Draws Pushback Even as Homebuyers Face Record Squeeze',
    headlinePlain: 'A major rewrite of land-use rules is attracting opposition, even while people trying to buy homes are dealing with historically tight affordability.',
    headlineRules: [
      { fragment: 'Zoning Overhaul', rule: 'zoning = 土地使用分區法規；overhaul = 徹底翻修', explain: '美國地方政治新聞核心字彙，zoning 決定哪裡能蓋公寓、哪裡只能蓋獨棟住宅。' },
      { fragment: 'Draws Pushback', rule: 'draw + 情緒反應 = 引來……', explain: '新聞常用 draw praise / draw criticism / draw pushback（引來反彈）。' },
      { fragment: 'Record Squeeze', rule: 'squeeze = 財務或供給上的緊縮擠壓', explain: '描述物價、房貸或預算壓得人喘不過氣。' }
    ],
    predictPrompt: '面對高房價，市府想放寬捷運站周邊蓋多戶公寓的限制，你猜既有社區屋主最可能提出什麼反對理由？',
    leadSummaryZh: '美國一座大型都會區正表決土地分區改革，打算在通勤車站周邊允許興建更多中密度住宅，引發世代與社區激辯。',
    sentences: [
      {
        en: 'City council members are preparing to vote on a sweeping zoning overhaul that would allow duplexes and small apartment buildings near transit stops long reserved for single-family homes.',
        zh: '市議會正準備表決一項全面性的土地分區改革，擬允許在長期限定獨棟住宅的捷運與公車站周邊，興建雙拼與小型公寓。',
        role: 'fact',
        markers: ['sweeping zoning overhaul', 'reserved for single-family homes']
      },
      {
        en: 'Supporters say loosening decades-old rules is the only realistic way to ease a housing crunch that has priced teachers, nurses, and young families out of the city.',
        zh: '支持者表示，鬆綁數十年的舊規定，是緩解居住緊縮唯一務實的做法，因為高房價已將教師、護理師與年輕家庭擠出城市。',
        role: 'attribution',
        markers: ['housing crunch', 'priced … out of']
      },
      {
        en: 'At packed public hearings, however, longtime homeowners raised alarms over strained street parking, overcrowded schools, and the loss of neighborhood character.',
        zh: '然而在爆滿的公聽會上，長期居住當地的屋主對路邊停車吃緊、學校擁擠以及社區風貌消失發出警訊。',
        role: 'attribution',
        markers: ['packed public hearings', 'raised alarms over', 'neighborhood character']
      },
      {
        en: 'A similar reform adopted in Minneapolis five years ago coincided with a surge in apartment construction and slower rent growth than in neighboring metros.',
        zh: '明尼阿波利斯五年前通過的類似改革，伴隨著公寓興建潮，其租金漲幅也低於鄰近都會區。',
        role: 'fact',
        markers: ['coincided with', 'neighboring metros']
      },
      {
        en: 'Urban economists caution, though, that zoning changes take years to show up in prices and cannot by themselves solve affordability for the lowest-income renters.',
        zh: '不過都市經濟學家提醒，分區改革需要數年才會反映在價格上，單靠改革本身也無法解決最低收入租屋族的可負擔問題。',
        role: 'framing',
        markers: ['take years to show up', 'by themselves']
      },
      {
        en: 'To win over undecided council members, sponsors added a compromise requiring builders to set aside ten percent of new units at below-market rents.',
        zh: '為爭取尚未表態的議員支持，提案人加入折衷條款，要求建商保留一成新建戶數作為低於市價的平價租屋。',
        role: 'fact',
        markers: ['win over undecided', 'set aside', 'below-market rents']
      }
    ],
    jargon: [
      { phrase: 'price (someone) out of', ipa: '/praɪs aʊt əv/', meaningZh: '（因價格過高）把某人擠出市場或社區', nuanceZh: '美語民生新聞超常見的被動用法：young families are getting priced out of their own neighborhoods。', example: 'Rising rents have priced many local artists out of the downtown district.' },
      { phrase: 'coincide with', ipa: '/ˌkoʊɪnˈsaɪd wɪð/', meaningZh: '與……同時發生（刻意不武斷宣稱唯一因果）', nuanceZh: '嚴謹新聞記者最愛的字！比 caused 更審慎，保留其他同步因素的空間。', example: 'The drop in traffic coincided with both the new rail line and higher fuel prices.' },
      { phrase: 'win over', ipa: '/wɪn ˈoʊvər/', meaningZh: '說服並贏得（原本猶豫或反對者的）支持', nuanceZh: '政治、談判、職場都極高頻的片語動詞。', example: 'She won over skeptical board members with a three-month pilot plan.' },
      { phrase: 'housing crunch', ipa: '/ˈhaʊzɪŋ krʌntʃ/', meaningZh: '居住緊縮／找房危機', nuanceZh: 'crunch 在新聞裡常表「資源或時間嚴重短缺」（credit crunch, time crunch, housing crunch）。', example: 'The housing crunch has forced commuters to move an hour outside the city.' }
    ],
    questions: [
      {
        type: 'blind',
        prompt: '提案議員為了爭取搖擺不定的市議員支持，做了什麼妥協？',
        options: [
          '要求建商將新建案中 10% 的戶數保留為低於市價的平價租屋。',
          '徹底放棄在車站周邊興建公寓的條文。',
          '承諾補助所有既有屋主免費興建地下停車場。'
        ],
        answer: 0,
        evidenceIndex: 5,
        why: '第六句明寫 To win over undecided council members, sponsors added a compromise requiring builders to set aside ten percent of new units at below-market rents。',
        wrong: {
          '1': '提案並未撤回車站周邊建公寓的核心方向，而是加上 10% 平價租屋的折衷條件。',
          '2': '屋主雖擔心停車（第三句），但折衷案內容不是興建停車場。'
        }
      },
      {
        type: 'literacy',
        prompt: '第四句報導明尼阿波利斯案例時為何刻意用 “coincided with” 而非 “single-handedly caused”？',
        options: [
          '謹慎區分「同時伴隨發生」與「單一因果」，並與第五句經濟學家的保留態度呼應。',
          '因為記者想暗示明尼阿波利斯完全沒有蓋出新公寓。',
          '因為該城市其實五年前就廢除了這項政策。'
        ],
        answer: 0,
        evidenceIndex: 3,
        why: '嚴謹新聞用 coincided with 準確陳述「改革與建屋增加、租金趨緩同時出現」，避免過度誇大單一因素，也和第五句經濟學家的提醒一致。',
        wrong: {
          '1': '第四句明說伴隨 a surge in apartment construction（公寓興建潮），不是沒蓋出新公寓。',
          '2': '文中完全沒說政策被廢除，而是說五年前通過了類似改革（adopted five years ago）。'
        }
      }
    ],
    retellPrompt: '關掉文稿，用 2–3 句英文向朋友介紹這則居住改革新聞：改革內容、屋主反對理由，以及折衷方案。',
    retellGoals: [
      '說明市府擬允許在車站旁蓋雙拼與小公寓',
      '對照「年輕人被高房價擠出」vs.「屋主擔心停車與社區風貌」',
      '提到建商須保留 10% 低於市價租屋作為妥協'
    ],
    retellModel: 'City lawmakers are voting on a zoning overhaul that would allow small apartments near transit stops. Supporters argue it is needed to stop families from being priced out, while longtime homeowners worry about parking and crowding. To win over undecided votes, sponsors added a requirement for ten percent below-market units.'
  },
  {
    id: 'news-health',
    outletStyle: 'NPR Science / STAT 健康科學新聞',
    category: '科學與健康',
    level: 'B2–C1',
    durationSec: 42,
    headline: 'New Sleep Study Casts Doubt on Weekend Catch-Up Recovery',
    headlinePlain: 'A newly published sleep study raises questions about whether sleeping extra hours on weekends can undo weekday sleep loss.',
    headlineRules: [
      { fragment: 'Casts Doubt on', rule: 'cast doubt on = 對……打上問號／提出質疑', explain: '科學新聞最經典的審慎動詞片語：不說「徹底推翻」，而說「讓既有說法受到質疑」。' },
      { fragment: 'Weekend Catch-Up Recovery', rule: 'catch-up 形容詞化＝補眠、追趕進度', explain: '美語日常與媒體都常說 catch-up sleep（補眠）或 play catch-up（急起直追）。' }
    ],
    predictPrompt: '很多人平日只睡五小時、週末睡到中午補眠。你猜這份新研究會說「完全沒用」，還是「部分有效但仍有代價」？',
    leadSummaryZh: '一項針對上班族睡眠債的臨床追蹤研究發表新結果，檢驗週末補眠是否真能逆轉平日睡眠不足的生理影響。',
    sentences: [
      {
        en: 'Sleeping in on Saturday may take the edge off exhaustion, but a new clinical study suggests it does not fully erase the metabolic toll of weekday sleep loss.',
        zh: '週六睡晚一點或許能稍微緩解疲憊，但一項新臨床研究指出，它並無法完全消除平日睡眠不足帶來的代謝代價。',
        role: 'attribution',
        markers: ['take the edge off', 'suggests', 'metabolic toll']
      },
      {
        en: 'Researchers tracked sixty-four healthy adults over three weeks, comparing steady eight-hour sleepers with participants restricted to five hours on workdays.',
        zh: '研究人員連續三週追蹤六十四名健康成年人，比較每天穩定睡八小時者，以及工作日被限制只睡五小時的受試者。',
        role: 'fact',
        markers: ['tracked', 'restricted to']
      },
      {
        en: 'Those allowed unrestricted weekend sleep felt noticeably sharper by Sunday afternoon, yet blood tests still showed lingering dips in insulin sensitivity once Monday resumed.',
        zh: '獲准在週末無限補眠的組別，到了週日下午自覺精神明顯較佳，但抽血檢驗顯示一旦週一恢復上班，胰島素敏感度仍持續下降。',
        role: 'fact',
        markers: ['felt noticeably sharper', 'lingering dips']
      },
      {
        en: 'Independent sleep specialists cautioned against overreading the short trial, noting that real-world habits vary far more than a tightly controlled lab schedule.',
        zh: '未參與研究的睡眠專家提醒不要過度解讀這項短期試驗，指出真實世界的作息差異遠大於嚴格控制的實驗室排程。',
        role: 'framing',
        markers: ['cautioned against overreading', 'tightly controlled']
      },
      {
        en: 'Still, lead author Dr. Nina Alvarez emphasized that bouncing between midnight bedtimes and noon wake-ups acts like flying across time zones every Friday.',
        zh: '儘管如此，主要作者阿爾瓦雷斯博士強調，在午夜入睡與中午起床之間反覆擺盪，就像每個週五都跨時區飛行一樣。',
        role: 'attribution',
        markers: ['bouncing between', 'acts like']
      },
      {
        en: 'Clinicians advise keeping wake times within roughly an hour on weekends rather than banking on marathon catch-up sessions.',
        zh: '臨床醫師建議週末起床時間盡量維持在平日的一小時誤差內，而非指望馬拉松式的補眠。',
        role: 'attribution',
        markers: ['banking on', 'marathon catch-up']
      }
    ],
    jargon: [
      { phrase: 'take the edge off', ipa: '/teɪk ði ɛdʒ ɔːf/', meaningZh: '稍微緩和、減輕（疲勞、緊張或疼痛）', nuanceZh: '美語口語與健康新聞都超常用，帶「沒有根治，但舒服一點」的精準語氣。', example: 'A twenty-minute walk helped take the edge off my afternoon stress.' },
      { phrase: 'caution against overreading', ipa: '/ˈkɔːʃən əˈɡɛnst ˌoʊvərˈriːdɪŋ/', meaningZh: '提醒不要過度解讀（研究結果）', nuanceZh: '判斷一則科學新聞專不專業的標誌：一定會找獨立專家點出研究限制。', example: 'Analysts cautioned against overreading one month of retail sales data.' },
      { phrase: 'bank on', ipa: '/bæŋk ɑːn/', meaningZh: '指望、把籌碼押在……上', nuanceZh: '日常和新聞都極自然，否定句 Don’t bank on it（別指望了）在美劇裡更常見！', example: 'Don’t bank on catching up over the weekend if you only sleep five hours a night.' },
      { phrase: 'metabolic toll', ipa: '/ˌmɛɾəˈbɑːlɪk toʊl/', meaningZh: '對代謝造成的長期代價／損耗', nuanceZh: 'take a toll on / the toll of 是新聞形容慢性傷害的核心搭配詞。', example: 'Years of night shifts can take a quiet toll on cardiovascular health.' }
    ],
    questions: [
      {
        type: 'blind',
        prompt: '這項研究的關鍵反差發現是什麼？',
        options: [
          '受試者週末補眠後「自覺」精神變好，但週一抽血的胰島素敏感度仍未完全恢復。',
          '週末補眠的人週日下午覺得更累，但抽血指標完全正常。',
          '只要連續睡滿十二小時，就能徹底清除所有平日熬夜的代謝影響。'
        ],
        answer: 0,
        evidenceIndex: 2,
        why: '第三句精準對照：felt noticeably sharper（主觀覺得更清醒）與 yet blood tests still showed lingering dips in insulin sensitivity（客觀生理指標仍有殘留下降）。',
        wrong: {
          '1': '把主觀感受和客觀抽血結果顛倒了！原文是主觀變好，但血液指標仍下降。',
          '2': '第一句與第三句都直接否定「完全消除」的說法（does not fully erase）。'
        }
      },
      {
        type: 'literacy',
        prompt: '獨立專家提出這份研究的主要限制（Framing）是什麼？',
        options: [
          '試驗為期短且屬於高度控管的實驗室排程，與真實生活作息有落差，不宜過度解讀。',
          '研究只調查了青少年，完全沒有納入成年人。',
          '研究經費來自咖啡業者，因此結果遭到撤稿。'
        ],
        answer: 0,
        evidenceIndex: 3,
        why: '第四句寫明 Independent sleep specialists cautioned against overreading the short trial, noting that real-world habits vary far more than a tightly controlled lab schedule。',
        wrong: {
          '1': '第二句明寫受試者是 sixty-four healthy adults（64 位健康成年人）。',
          '2': '原文完全沒有提及咖啡業者或撤稿。'
        }
      }
    ],
    retellPrompt: '關掉文稿，用 2–3 句英文把這則睡眠研究分享給常熬夜的朋友：研究發現什麼反差、專家的提醒以及實際建議。',
    retellGoals: [
      '點出週末補眠能緩解疲憊，但無法完全抹平平日熬夜的代謝代價',
      '提到研究樣本短小，不應過度解讀',
      '給出臨床建議：週末起床時間盡量控制在平日一小時內'
    ],
    retellModel: 'A new study suggests weekend catch-up sleep makes you feel sharper, yet it does not fully erase the metabolic toll of five-hour workdays. Independent experts warn not to overread the short lab trial, while clinicians still advise keeping weekend wake times within an hour of your usual schedule.'
  },
  {
    id: 'news-supply',
    outletStyle: 'Reuters / AP 勞資與供應鏈報導',
    category: '國際貿易與勞資',
    level: 'B2–C1',
    durationSec: 44,
    headline: 'Port Automation Pact Averts Strike, Stops Short of Settling Long-Term Wage Dispute',
    headlinePlain: 'An agreement on port automation prevented a walkout by dockworkers, but it did not resolve the broader multi-year disagreement over pay.',
    headlineRules: [
      { fragment: 'Pact Averts Strike', rule: 'pact = 協議；avert = 及時避免（危機）', explain: '外交與勞資新聞超高頻組合：avert a strike / avert a shutdown（在最後關頭化險為夷）。' },
      { fragment: 'Stops Short of Settling', rule: '並未真正解決……', explain: '一個標題同時呈現「好消息（免罷工）」與「未爆彈（薪資爭議未解）」的平衡框架。' }
    ],
    predictPrompt: '港口罷工警報暫時解除，但「自動化」與「薪資」分開處理，你覺得零售商現在可以完全鬆一口氣嗎？',
    leadSummaryZh: '美國東岸主要貨櫃港口的碼頭工會與資方在期限前達成臨時協議，避免供應鏈在旺季前中斷，但關鍵薪資條款留待明年續談。',
    sentences: [
      {
        en: 'Dockworkers and shipping operators reached an eleventh-hour interim deal late Monday, averting a walkout that threatened to snarl freight across six East Coast ports.',
        zh: '碼頭工會與航運業者週一深夜在最後關頭達成臨時協議，避免了一場可能癱瘓東岸六大港口貨運的罷工。',
        role: 'fact',
        markers: ['eleventh-hour', 'interim deal', 'averting a walkout']
      },
      {
        en: 'Under the framework, port operators agreed to freeze new semi-automated crane rollouts until an independent safety review wraps up next spring.',
        zh: '根據該架構協議，港口營運商同意在明年春季獨立安全評估完成前，暫緩導入新的半自動化起重機。',
        role: 'fact',
        markers: ['freeze … rollouts', 'wraps up']
      },
      {
        en: 'Union negotiators hailed the pause as a win for job security, though they stressed that a six-year wage package remains far from settled.',
        zh: '工會談判代表將此次暫緩譽為工作保障的勝利，但也強調六年期的薪資方案仍遠未定案。',
        role: 'attribution',
        markers: ['hailed … as', 'far from settled']
      },
      {
        en: 'Retail groups welcomed the reprieve ahead of holiday restocking, yet logistics firms warned that several importers had already rerouted cargo to West Coast terminals.',
        zh: '零售團體歡迎在節慶補貨前獲得喘息，但物流業者警告，數家進口商早已將貨物改道至西岸碼頭。',
        role: 'attribution',
        markers: ['welcomed the reprieve', 'rerouted cargo']
      },
      {
        en: 'Trade analysts say the stopgap extension buys time for both sides while leaving manufacturers exposed to renewed uncertainty early next year.',
        zh: '貿易分析師表示，這項權宜展延為雙方爭取了時間，卻也讓製造商明年初再度面臨不確定性。',
        role: 'framing',
        markers: ['stopgap extension', 'buys time', 'exposed to']
      },
      {
        en: 'Federal mediators are scheduled to reconvene talks in January once updated cargo volume forecasts are released.',
        zh: '聯邦調解人員預定於一月最新貨櫃運量預測公布後重啟協商。',
        role: 'fact',
        markers: ['reconvene talks']
      }
    ],
    jargon: [
      { phrase: 'eleventh-hour deal', ipa: '/ɪˈlɛvənθ aʊər diːl/', meaningZh: '最後關頭（差點破局前）達成的協議', nuanceZh: '源自時鐘差一小時就到十二點的意象，政治、商業、賽事新聞極常見。', example: 'An eleventh-hour compromise kept the government from shutting down.' },
      { phrase: 'welcome the reprieve', ipa: '/ˈwɛlkəm ðə rɪˈpriːv/', meaningZh: '歡迎這段暫時的喘息／緩刑期', nuanceZh: 'reprieve 強調危機不是永久消失，而是獲得寶貴的暫緩空間。', example: 'Commuters welcomed the brief reprieve from two weeks of nonstop rain.' },
      { phrase: 'stopgap extension', ipa: '/ˈstɑːpɡæp ɪkˈstɛnʃən/', meaningZh: '權宜性展延、暫時止血方案', nuanceZh: '美語預算案與談判新聞必學字（stopgap funding bill＝臨時撥款法案）。', example: 'The software patch is only a stopgap until the full rebuild ships.' },
      { phrase: 'buy time', ipa: '/baɪ taɪm/', meaningZh: '爭取時間', nuanceZh: '從新聞到美劇、商務會議都通用的自然片語。', example: 'The interim contract buys both sides time to rethink the numbers.' }
    ],
    questions: [
      {
        type: 'blind',
        prompt: '這份臨時協議達成了什麼，又留下了什麼還沒解決？',
        options: [
          '在明年春天的獨立安全評估完成前暫緩新半自動化起重機，但六年期薪資方案仍未談攏。',
          '雙方已簽署六年加薪合約，但工會仍決定下週啟動三天罷工。',
          '所有東岸港口立即全面改用全自動起重機，改由西岸負責節慶補貨。'
        ],
        answer: 0,
        evidenceIndex: 1,
        why: '第二句說明暫緩半自動化起重機直到明春安全評估結束，第三句指出 a six-year wage package remains far from settled。',
        wrong: {
          '1': '第一句已說明罷工被避免（averting a walkout），且第三句說薪資方案遠未解決，剛好講反。',
          '2': '是「暫緩」半自動化，不是全面啟用；改道西岸是部分進口商先前的避險動作。'
        }
      },
      {
        type: 'literacy',
        prompt: '從報導語篇來看，貿易分析師如何定調這份協議的長期效果？',
        options: [
          '認為它屬於「爭取時間的權宜之計（stopgap）」，明年初製造商仍面臨不確定性。',
          '認為它已永久解決美國十年的港口勞資結構問題。',
          '認為聯邦調解人員應該立刻退出談判。'
        ],
        answer: 0,
        evidenceIndex: 4,
        why: '第五句分析師直接點出 stopgap extension buys time … while leaving manufacturers exposed to renewed uncertainty early next year。',
        wrong: {
          '1': '分析師刻意稱之為 stopgap（權宜之計），明確不是永久解方。',
          '2': '第六句顯示聯邦調解人員預定一月重啟協商，無人呼籲退出。'
        }
      }
    ],
    retellPrompt: '關掉文稿，用 2–3 句英文總結這則東岸港口新聞：如何避免罷工、暫緩了什麼、為什麼供應鏈明年還是緊繃。',
    retellGoals: [
      '說明勞資在最後關頭達成臨時協議、避免罷工（eleventh-hour / avert a walkout）',
      '提到暫緩半自動化起重機至明春評估結束',
      '指出薪資還沒談攏，一月還會重啟協商'
    ],
    retellModel: 'East Coast dockworkers and operators struck an eleventh-hour interim deal to avert a strike by pausing new semi-automated cranes until a spring safety review. While retailers welcomed the reprieve, the six-year wage dispute remains unresolved and federal mediators will reconvene talks in January.'
  }
];

export const NEWS_BY_ID = new Map(NEWS_REPORTS.map(item => [item.id, item]));
