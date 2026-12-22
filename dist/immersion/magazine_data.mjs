// Authentic long-form American & British magazine essays (The Atlantic / The New Yorker / The Economist / Wired / HBR craft).
export const MAGAZINE_FEATURES = [
  {
    id: 'mag-thirdplace',
    publicationStyle: 'The New Yorker / The Atlantic 城市文化長文',
    topic: '城市與歸屬感',
    level: 'C1',
    readMin: 4,
    title: 'The Disappearance of Nowhere in Particular',
    dek: 'We have more ways to reach our friends than ever, yet fewer unscheduled places where neighbors simply run into one another.',
    authorNoteZh: '閱讀英美雜誌長文的關鍵：第一段通常不是結論，而是「畫面開場（Lede）」；真正的論點藏在第二段的「核心命題段（Nut Graf）」，第三段會先讓步再轉折！',
    paragraphs: [
      {
        id: 'p1',
        rhetoric: 'lede',
        rhetoricLabelZh: '敘事開場（Anecdotal Lede）',
        rhetoricNoteZh: '先用一間咖啡廳筆電排排坐的具體場景把讀者拉進現場，不急著說教。',
        en: 'Walk into almost any neighborhood café on a Tuesday morning and the choreography is unmistakable. Two dozen people sit three feet apart, sealed inside noise-canceling headphones, glowing screens angled slightly away from the room. Everyone is technically in public, yet almost nobody is available to be interrupted.',
        zh: '週二早晨走進幾乎任何一間社區咖啡館，場面的編排都一眼可辨。二十幾個人相隔不過三英尺，各自封閉在降噪耳機裡，發亮的螢幕微微背對人群。從技術上說每個人都在公共空間，卻幾乎沒有人處於「可以被打斷」的狀態。'
      },
      {
        id: 'p2',
        rhetoric: 'nutgraf',
        rhetoricLabelZh: '核心命題段（Nut Graf）',
        rhetoricNoteZh: '雜誌最核心的段落！把咖啡廳的小畫面拉升到整個社會現象：非正式「第三空間」被掏空。',
        en: 'Sociologists have spent decades warning about the erosion of “third places”—the libraries, bowling leagues, barbershops, and corner diners that sit outside home and work. What has hollowed them out is rarely a single villain. Instead, rising commercial rents, car-centered streets, and on-demand delivery have quietly turned casual lingering into a luxury that must be justified by a purchase or a calendar invite.',
        zh: '社會學家數十年來不斷警告「第三空間」——介於家庭與職場之間的圖書館、保齡球聯盟、理髮廳與轉角餐館——正在流失。掏空它們的很少是單一反派；相反地，攀升的商用租金、以汽車為中心的街道與隨叫隨到的外送，悄悄把「無目的的逗留」變成一種必須靠消費或行事曆邀約才能正當化的奢侈品。'
      },
      {
        id: 'p3',
        rhetoric: 'concession',
        rhetoricLabelZh: '讓步與反轉（Concession → Pivot）',
        rhetoricNoteZh: '注意 “To be sure” 先承認數位社群的優點，再由 “Yet” 精準翻轉，展現成熟雜誌的立體論述。',
        en: 'To be sure, digital communities have given isolated people lifelines their grandparents could never have imagined. A night-shift nurse can trade dark humor with peers across the country at three in the morning. Yet online ties rarely substitute for the low-stakes warmth of being recognized by the baker who already knows how you take your coffee—a quiet assurance that you belong to a place before you say a word.',
        zh: '誠然，數位社群為孤立的人們提供了祖父母輩難以想像的生命線；值夜班的護理師凌晨三點也能與全國各地的同行互開黑色幽默。然而，線上連結很少能取代那種低門檻的溫暖——走進麵包店時老闆早已記得你咖啡怎麼喝，一種在你開口前就已被某個地方接納的安靜篤定。'
      },
      {
        id: 'p4',
        rhetoric: 'synthesis',
        rhetoricLabelZh: '餘韻收束（Resonant Synthesis）',
        rhetoricNoteZh: '不給廉價口號，而是回到「日常微小的摩擦與偶遇」作收，留給讀者思索空間。',
        en: 'Rebuilding civic warmth may have less to do with grand urban manifestos than with protecting stubbornly unoptimized spaces: benches without armrests designed to shoo people away, bookshops that stay open past dinner, and friendships casual enough to survive dropping by unannounced.',
        zh: '重建城市的日常溫度，或許與宏大的都市宣言關係不大，而在於守住那些刻意「不被效率最佳化」的角落：沒有為了趕人而加裝扶手的長椅、晚餐後依然亮燈的書店，以及隨性到足以承接「不請自來串門子」的友誼。'
      }
    ],
    lexicon: [
      { phrase: 'hollow out', meaningZh: '掏空、讓……只剩空殼', toneZh: '雜誌分析結構衰退的高頻隱喻動詞', nuanceZh: '比 destroy 細膩，強調外觀還在，內在精神或功能卻一步步流失。', example: 'Soaring rents slowly hollowed out the neighborhood’s independent music scene.' },
      { phrase: 'To be sure,', meaningZh: '誠然；不可否認的是', toneZh: '英美權威雜誌最經典的「讓步訊號詞」', nuanceZh: '一看到 To be sure，就知道作者下一句馬上要用 Yet / Still / However 轉回來！', example: 'To be sure, the policy cut transit times, yet it left suburban riders stranded.' },
      { phrase: 'low-stakes warmth', meaningZh: '低壓力、不必刻意表現的日常溫暖', toneZh: '當代文化評論慣用複合形容詞', nuanceZh: 'low-stakes 原指賭注小，引申為「不必盛裝打扮、不會尷尬失敗的輕鬆互動」。', example: 'Walking the dog creates low-stakes conversations with neighbors you barely know.' },
      { phrase: 'drop by unannounced', meaningZh: '未先預約就順道來訪', toneZh: '地道生活與文化語彙', nuanceZh: '對照現代人什麼都要先傳訊約時間的習慣，精準勾出親密感與界線的變化。', example: 'In the nineties, friends used to drop by unannounced on Sunday afternoons.' },
      { phrase: 'available to be interrupted', meaningZh: '敞開著、歡迎被人搭話打斷的狀態', toneZh: '精妙的文學修辭反寫', nuanceZh: '作者用「能不能被打斷」一語道破現代人戴耳機的心理防禦。', example: 'Putting your phone face down signals that you are actually available to be interrupted.' }
    ],
    questions: [
      {
        prompt: '這篇文章的核心命題（Nut Graf）最接近哪一項？',
        options: [
          '第三空間的流失並非單一因素造成，而是高租金、汽車城市與隨選便利共同把「無目的逗留」變成奢侈品。',
          '人們應該全面禁用降噪耳機與網路社群，才能找回鄰里感情。',
          '現代咖啡館之所以安靜，主要是因為顧客彼此討厭對方。'
        ],
        answer: 0,
        evidencePara: 1,
        why: '第二段（Nut Graf）明確寫出 What has hollowed them out is rarely a single villain. Instead, rising commercial rents, car-centered streets, and on-demand delivery have quietly turned casual lingering into a luxury。',
        wrong: {
          '1': '第三段作者明確認可數位社群是許多人的 lifelines（生命線），並非主張全面禁用。',
          '2': '文中談的是結構與消費習慣改變了空間性質，不是說顧客彼此討厭。'
        }
      },
      {
        prompt: '作者在第三段開頭使用 “To be sure,” 的修辭功能是什麼？',
        options: [
          '先公正肯定數位社群對孤立族群的真實價值，再轉折指出它仍難取代實體鄰里的「日常被認出感」。',
          '表示作者完全改變立場，決定改口讚美線上社群全面勝過實體互動。',
          '用來引出文章結尾的行動呼籲清單。'
        ],
        answer: 0,
        evidencePara: 2,
        why: 'To be sure 是標準的「讓步訊號（concession）」，先承認對手或另一面的優點，再用 Yet 強化自身核心論點，讓論述更有說服力。',
        wrong: {
          '1': '緊接在後的 Yet online ties rarely substitute for… 清楚展現作者沒有改變立場。',
          '2': '收束與展望在第四段，第三段的功能是平衡讓步與反轉。'
        }
      }
    ],
    salonPrompt: '用雜誌讀者沙龍的語氣（2–3 句英文）回應作者：你生活中還有一個「不必急著消費、讓人感覺自在」的第三空間嗎？或為什麼你覺得它越來越難維持？',
    salonFrame: 'While it is tempting to blame screens alone, what I notice in my own neighborhood is that …',
    salonModel: 'While it is tempting to blame screens alone, what I notice in my own neighborhood is that almost every indoor seat now comes with a ninety-minute time limit. The one exception is our evening riverside park, where running into familiar dog walkers still offers that quiet sense of belonging.',
    salonChecks: [
      '用讓步或轉折句構（如 While / To be sure / Yet）展現立體觀點',
      '舉出一個具體的日常場所或個人觀察，而非空泛口號'
    ]
  },
  {
    id: 'mag-burnout',
    publicationStyle: 'The Atlantic 心理與現代職場專題',
    topic: '效率文化與倦怠',
    level: 'C1',
    readMin: 4,
    title: 'When Optimization Becomes a Second Job',
    dek: 'In trying to squeeze maximum return out of sleep, workouts, and weekend hobbies, we risk turning rest itself into another performance review.',
    authorNoteZh: '留意作者如何運用職場與財務字眼（return, performance review, audit, ledger）來諷刺現代人連「休息」都要打分數的荒謬感！',
    paragraphs: [
      {
        id: 'p1',
        rhetoric: 'lede',
        rhetoricLabelZh: '反諷開場（Ironic Lede）',
        rhetoricNoteZh: '把原本該放鬆的週日早晨描寫成一場數據檢討會，製造微妙笑點與共鳴。',
        en: 'Before Maya has even poured her first cup of coffee on Sunday morning, her wrist has already delivered a verdict. Her sleep score is seventy-one—down four points from Friday—her recovery ring glows an accusing amber, and a cheerful notification urges her to “protect her baseline.” Rest, it turns out, did not go well.',
        zh: '週日早上 Maya 連第一杯咖啡都還沒倒好，手腕就已經宣判結果。她的睡眠分數是七十一分——比週五掉了四分——恢復環亮起帶有指責意味的琥珀色，一則語氣歡快的通知催促她「守住基準線」。原來，昨晚的休息表現不及格。'
      },
      {
        id: 'p2',
        rhetoric: 'nutgraf',
        rhetoricLabelZh: '核心命題段（Nut Graf）',
        rhetoricNoteZh: '點出核心現象：自我改善工具原意是賦權，但當所有休閒都變成待最佳化指標，休息反而耗能。',
        en: 'Across affluent cities, self-care has quietly absorbed the grammar of corporate management. People speak of “auditing” their friendships, “stacking” habits during a morning walk, and reading novels at double speed to hit an annual quota. The promise is control; the quieter side effect is a low-grade exhaustion that comes from never stepping off the clock.',
        zh: '在各大富裕城市裡，自我照顧悄悄吸收了企業管理的語彙。人們談論「稽核」人際關係、趁晨間散步「堆疊」習慣，甚至用兩倍速聽小說只為達標年度書單。這套系統承諾的是掌控感，但較不為人察覺的副作用，是一種永遠沒有真正下班所帶來的低度疲憊。'
      },
      {
        id: 'p3',
        rhetoric: 'concession',
        rhetoricLabelZh: '讓步與反轉（Concession → Pivot）',
        rhetoricNoteZh: '先承認追蹤工具對醫療與新手的幫助，再切入心理代價：把享受變成自我監視。',
        en: 'Granted, metrics are hardly the enemy. Tracking blood sugar, step counts, or bedtime regularity has genuinely helped millions build steadier health. The trouble begins when a helpful compass mutates into a stern supervisor—when an amateur painter stops painting because she cannot see a path to monetizing it, or a runner resents a scenic trail that ruins his pace average.',
        zh: '誠然，數據指標本身絕非敵人；追蹤血糖、步數或就寢規律確實幫助數百萬人建立更穩定的健康。問題始於原本好用的指南針異化成嚴苛主管的那一刻——業餘畫家因為看不到變現路徑而放下畫筆，跑者則因為風景優美的山徑拉低配速均值而心生怨懟。'
      },
      {
        id: 'p4',
        rhetoric: 'synthesis',
        rhetoricLabelZh: '點題收束（Insightful Close）',
        rhetoricNoteZh: '提出優雅的反向命題：保留「不被量測」的笨拙樂趣，才是真正的心理復原。',
        en: 'Psychological restoration often requires precisely what dashboards cannot measure: doing something slowly, clumsily, and for no transferable payoff. Sometimes the healthiest habit is leaving the tracker on the nightstand and letting an afternoon count for nothing at all.',
        zh: '心理的復原往往正需要儀表板無法量測的東西：緩慢地、笨拙地、不求任何可轉移回報地做一件事。有時候最健康的習慣，就是把穿戴裝置留在床頭櫃上，讓一個下午徹底「不算分數」。'
      }
    ],
    lexicon: [
      { phrase: 'step off the clock', meaningZh: '真正下班、脫離被計時與考核的狀態', toneZh: '職場隱喻延伸至生活的道地表達', nuanceZh: 'on the clock 是上班計薪中，never stepping off the clock 精準形容大腦永遠處於績效模式。', example: 'Even on vacation, it took him three days to finally step off the clock.' },
      { phrase: 'Granted,', meaningZh: '誠然；退一步說', toneZh: '與 To be sure 同等級的高階讓步開頭', nuanceZh: '簡短俐落，後面緊跟「承認某個事實，但重點在下一句的轉折」。', example: 'Granted, the redesign costs more upfront, but it cuts support calls in half.' },
      { phrase: 'low-grade exhaustion', meaningZh: '揮之不去的低度慢性疲憊', toneZh: '醫學形容詞借用到心理文化評論', nuanceZh: '源自 low-grade fever（低燒），形容沒有崩潰但長期隱隱消耗的倦怠感。', example: 'Constant context-switching leaves teams in a state of low-grade exhaustion.' },
      { phrase: 'an accusing amber', meaningZh: '帶著指責意味的琥珀色燈光', toneZh: '擬人化修辭（transferred epithet）', nuanceZh: '把人的情緒（accusing）直接安在顏色（amber）上，是 New Yorker / Atlantic 最迷人的筆法。', example: 'An accusing red badge sat on the corner of his inbox all weekend.' },
      { phrase: 'count for nothing', meaningZh: '不計分、不求成果、純粹無用', toneZh: '反諷重構的優雅句尾', nuanceZh: '平常 count for nothing 是負面「毫無價值」，作者巧妙反轉為「不必被績效衡量的自由」。', example: 'Give yourself one hour a week that counts for nothing on any scorecard.' }
    ],
    questions: [
      {
        prompt: '第一段最後一句 “Rest, it turns out, did not go well.” 呈現什麼語氣？',
        options: [
          '冷面反諷（dry irony）：嘲諷原本應最放鬆的睡眠，竟像專案簡報一樣被打出不及格分數。',
          '嚴肅的醫學警告：宣告 Maya 罹患嚴重心臟疾病。',
          '對智慧手錶精準度由衷的讚美與推薦。'
        ],
        answer: 0,
        evidencePara: 0,
        why: '用商業專案語氣 “did not go well” 來形容「休息」，搭配前文 delivered a verdict / accusing amber，是典型的英美雜誌冷面反諷。',
        wrong: {
          '1': '文中並無醫療診斷，71 分只是穿戴裝置的恢復指數。',
          '2': '全篇都在反思過度量化休息的心理負擔，絕非產品推薦。'
        }
      },
      {
        prompt: '根據第三段，作者認為數據追蹤在什麼界線之後會開始變質？',
        options: [
          '當它從「輔助指南針」變成「嚴苛主管」，讓人因在乎配速或變現而失去原本的樂趣。',
          '只要配戴任何步數或血糖監測裝置，就一定會傷害身心健康。',
          '只有在企業強迫員工配戴穿戴裝置時才會造成問題。'
        ],
        answer: 0,
        evidencePara: 2,
        why: '第三段明寫 The trouble begins when a helpful compass mutates into a stern supervisor，並舉業餘畫家與跑者的例子說明樂趣如何被指標反噬。',
        wrong: {
          '1': '第三段開頭先說 Granted, metrics are hardly the enemy，肯定了合理追蹤的價值。',
          '2': '文中討論的是人們自發內化了效率文化，並非企業強制配戴。'
        }
      }
    ],
    salonPrompt: '用 2–3 句英文回應作者：你曾有過哪一個原本很喜歡的興趣或休息，因為開始「追求效率／數據／成果」反而變得像加班的經驗？',
    salonFrame: 'Granted, tracking helped me stay consistent at first, yet I eventually noticed that …',
    salonModel: 'Granted, tracking my reading goal helped me build a habit at first, yet I eventually noticed that I was picking shorter books just to hit a number. Leaving my reading app closed for a month brought back the pleasure of lingering over a slow chapter.',
    salonChecks: [
      '先承認一個正面好處，再用 yet / however 點出轉折',
      '舉出一個具體生活細節，而不是泛泛同意作者'
    ]
  },
  {
    id: 'mag-attention',
    publicationStyle: 'The Economist 科技與經濟專欄',
    topic: '注意力與微小摩擦',
    level: 'C1',
    readMin: 4,
    title: 'The Quiet Inflation of Everyday Friction',
    dek: 'Apps promised to erase tedious errands, yet modern life now asks ordinary consumers to manage a dozen tiny subscriptions, passwords, and pop-ups before lunch.',
    authorNoteZh: '《經濟學人》風格以「凝練、機智、帶一點英國式克制幽默」著稱：留意作者如何用經濟學隱喻（tax, inflation, outsource）拆解日常科技體驗！',
    paragraphs: [
      {
        id: 'p1',
        rhetoric: 'lede',
        rhetoricLabelZh: '生活對比開場（Contrasting Lede）',
        rhetoricNoteZh: '用「在餐廳掃碼點一盤義大利麵卻得先驗證信箱」的荒謬日常，立刻點燃讀者共鳴。',
        en: 'Ordering a bowl of pasta used to require eye contact and a sentence. At a growing number of bistros today, it entails scanning a greasy QR code, declining a loyalty app, verifying an email address, and deciding whether a default twenty-two percent tip applies before anyone has poured a glass of water.',
        zh: '過去點一碗義大利麵只需要眼神交會和一句話。如今在越來越多餐酒館裡，它意味著掃描油膩的 QR code、拒絕下載會員 App、驗證電子信箱，並在還沒有人倒水之前，先決定是否接受預設的百分之二十二小費。'
      },
      {
        id: 'p2',
        rhetoric: 'nutgraf',
        rhetoricLabelZh: '核心命題段（Nut Graf）',
        rhetoricNoteZh: '提出「隱形行政稅」論點：企業省下的人力成本並沒有消失，而是無償外包給了消費者的注意力。',
        en: 'Economists celebrate software for eliminating transaction costs, and on paper the gains look dazzling. In practice, much of that labor has not vanished; it has simply been outsourced, unpaid, to the customer. Every self-checkout jam, two-factor prompt, and chatbot maze extracts a sliver of attention that never shows up in productivity statistics.',
        zh: '經濟學家讚頌軟體消除了交易成本，紙面上的效率提升看來耀眼。實際上，大量勞動並未消失，只是無償外包給了顧客。每一次自助結帳卡關、雙重驗證跳窗與客服機器人迷宮，都在抽取一絲永遠不會出現在生產力統計裡的注意力。'
      },
      {
        id: 'p3',
        rhetoric: 'concession',
        rhetoricLabelZh: '讓步與反轉（Concession → Pivot）',
        rhetoricNoteZh: '避免變成反科技懷舊文：先肯定行動銀行與線上報稅確實省去排隊，再點出真正病灶是「無上限的微決策疊加」。',
        en: 'Few people pine for the days of standing in bank queues or mailing paper checks. Digital self-service shines when it replaces genuinely dull bottlenecks. The irritation creeps in when firms bolt logins and upsells onto transactions that worked effortlessly without them—saving pennies on staffing while levying a steady cognitive tax on everyone else.',
        zh: '很少有人懷念在銀行大排長龍或郵寄紙本支票的年代。當數位自助服務取代的是真正枯燥的瓶頸時，它確實大放異彩。煩躁悄悄滋生的時刻，在於企業把帳號登入與加購推銷硬塞進原本毫不費力的交易裡——替自己省下幾毛人力成本，卻向其他人持續徵收認知稅。'
      },
      {
        id: 'p4',
        rhetoric: 'synthesis',
        rhetoricLabelZh: '精煉收尾（Economist Sign-off）',
        rhetoricNoteZh: '典型經濟學人式結尾：用一個反轉的商業洞察作收——「沒有登入牆的簡單體驗」將成為新的奢侈品。',
        en: 'Ironically, the next competitive moat may belong to businesses brave enough to remove a step rather than add an interface. In an economy saturated with frictionless promises, the rarest luxury is an errand that simply ends when you say thank you.',
        zh: '諷刺的是，下一個商業護城河，或許屬於敢於「減少一個步驟」而非「多做一個介面」的企業。在一個充斥著「零摩擦承諾」的經濟體裡，最稀有的奢侈品，是一樁在你說完謝謝後就乾脆結束的日常小事。'
      }
    ],
    lexicon: [
      { phrase: 'on paper … in practice', meaningZh: '紙面上（理論上）……實際上……', toneZh: '評論文章對照理想與現實的黃金對句', nuanceZh: '幾乎所有政策、商業、科技分析都用這組對照一眼拆穿帳面假象。', example: 'On paper the merger promised lower fares; in practice routes shrank.' },
      { phrase: 'pine for', meaningZh: '懷念、渴望回到（過去某種狀態）', toneZh: '典雅且生動的雜誌動詞', nuanceZh: '常以否定句 Few people pine for the days of… 出現在讓步段開頭！', example: 'Nobody pines for dial-up internet, yet people miss quieter evenings.' },
      { phrase: 'bolt … onto', meaningZh: '把某功能生硬地硬加／外掛到……上', toneZh: '極具畫面感的機械隱喻動詞', nuanceZh: '暗示該功能原本不屬於核心體驗，是被強行鎖上去的累贅。', example: 'The app felt clean until executives bolted a social feed onto the home screen.' },
      { phrase: 'cognitive tax', meaningZh: '認知稅（無形的心智消耗）', toneZh: '當代經濟與設計評論高頻詞', nuanceZh: '把分心、記密碼、做微決策比喻成被默默徵收的稅。', example: 'Unpredictable pricing imposes a hidden cognitive tax on busy families.' },
      { phrase: 'competitive moat', meaningZh: '商業護城河（難以複製的優勢）', toneZh: '財經雜誌必懂詞彙', nuanceZh: '由巴菲特推廣的商管詞彙，指讓競爭者難以攻破的核心壁壘。', example: 'Deep customer trust remains a stronger competitive moat than any feature list.' }
    ],
    questions: [
      {
        prompt: '第二段說「許多勞動並未消失，只是外包了」是什麼意思？',
        options: [
          '企業透過自助結帳、掃碼與客服機器人省下人力，實際上是把操作與排錯的時間轉嫁給消費者無償承擔。',
          '科技公司把餐廳服務生全都改聘在海外遠端工作。',
          '經濟學家已經將消費者的排隊時間正式計入 GDP 統計。'
        ],
        answer: 0,
        evidencePara: 1,
        why: '第二段明說 much of that labor has not vanished; it has simply been outsourced, unpaid, to the customer，並指出這些注意力損耗 never shows up in productivity statistics。',
        wrong: {
          '1': '這裡的 outsourced to the customer 是隱喻「轉嫁給顧客自己做」，不是海外外包員工。',
          '2': '原文說的是 never shows up in productivity statistics（從未出現在生產力統計中），正好相反。'
        }
      },
      {
        prompt: '作者在結尾認為「下一代的商業護城河」會是什麼？',
        options: [
          '敢於刪除多餘步驟、讓交易在道謝後就能乾脆結束的簡潔體驗。',
          '要求所有顧客在進門前先綁定生物辨識與年度訂閱。',
          '徹底回到手寫紙本支票與人工銀行櫃台排隊的時代。'
        ],
        answer: 0,
        evidencePara: 3,
        why: '第四段結尾點明 businesses brave enough to remove a step rather than add an interface … an errand that simply ends when you say thank you。',
        wrong: {
          '1': '多餘登入與推銷正是作者在第三段批判的認知稅來源。',
          '2': '第三段開頭明確說 Few people pine for the days of standing in bank queues，作者並不主張倒退回紙本排隊。'
        }
      }
    ],
    salonPrompt: '用 2–3 句英文發表評論：舉一個你最近遇過「紙面上很方便、實際上很折磨（on paper … in practice）」的數位流程。',
    salonFrame: 'On paper, … was supposed to save time; in practice, it ended up …',
    salonModel: 'On paper, switching to an automated customer-support chat was supposed to save time; in practice, it trapped me in five menu loops before letting me reach a human who solved the issue in thirty seconds.',
    salonChecks: [
      '正確運用 on paper … in practice 對照設計初衷與實際體驗',
      '點出一個具體的摩擦點或心智耗損'
    ]
  },
  {
    id: 'mag-taste',
    publicationStyle: 'Wired / The New Yorker 科技與品味專題',
    topic: '演算法與個人品味',
    level: 'C1',
    readMin: 4,
    title: 'The Flatness of Frictionless Taste',
    dek: 'When recommendation engines sand down every odd edge of music, film, and travel, everything feels pleasantly familiar—and strangely forgettable.',
    authorNoteZh: '感受科技文化評論如何用「感官動詞（sand down, flatten, stumble upon）」把抽象的演算法現象寫得有觸感、有畫面。',
    paragraphs: [
      {
        id: 'p1',
        rhetoric: 'lede',
        rhetoricLabelZh: '感官對比開場（Sensory Lede）',
        rhetoricNoteZh: '從「全球咖啡館長得一模一樣、歌單聽來全是一個調」的直覺體驗切入。',
        en: 'Step off a train in Lisbon, Kyoto, or Portland and duck into a top-rated café, and you may feel a mild jolt of déjà vu: pale oak tables, a monstera plant near the window, and the exact same lo-fi playlist humming overhead. Nothing in the room is bad. That is precisely what makes it eerie.',
        zh: '在里斯本、京都或波特蘭下火車，鑽進一間高分咖啡店，你或許會感到一陣輕微的既視感：淺色橡木桌、窗邊一盆龜背芋，頭頂飄著一模一樣的 lo-fi 歌單。空間裡沒有任何一樣東西糟糕——而這正是它令人毛骨悚然的地方。'
      },
      {
        id: 'p2',
        rhetoric: 'nutgraf',
        rhetoricLabelZh: '核心命題段（Nut Graf）',
        rhetoricNoteZh: '指出演算法為了避免用戶跳出，會不斷磨平刺耳卻難忘的稜角，讓文化收斂成「安全的高分平均值」。',
        en: 'Recommendation algorithms are engineered to minimize rejection, not to provoke awe. Because an abrasive guitar riff or an eccentric menu item risks causing a viewer to swipe away, platforms quietly reward whatever pleases the widest slice of the crowd on first contact. Over time, culture stops branching outward and begins converging toward a polished, inoffensive mean.',
        zh: '推薦演算法的設計目標是「降低被滑走的機率」，而不是激發驚嘆。因為一段刺耳的吉他樂句或古怪的菜單都可能讓用戶立刻滑走，平台便悄悄獎賞那些「第一眼最能討好最大多數人」的作品。久而久之，文化不再向外分枝，而是收斂向一個圓潤、無害的平均值。'
      },
      {
        id: 'p3',
        rhetoric: 'concession',
        rhetoricLabelZh: '讓步與反轉（Concession → Pivot）',
        rhetoricNoteZh: '承認演算法幫小眾創作者找到跨國聽眾，再點出「品味是在碰撞與不習慣中長出來的」。',
        en: 'It would be unfair to dismiss algorithmic discovery altogether. Small indie bands in bedroom studios now find devoted fans halfway across the globe without a record label’s blessing. Yet personal taste rarely matures inside a mirror. Most people’s deepest creative loves began as a slight mismatch—a film that puzzled them at twenty, a neighborhood spot recommended by an opinionated friend rather than a five-star average.',
        zh: '把演算法推薦一棍子打死並不公平；臥室裡的獨立小樂團如今不必唱片公司點頭，就能在地球另一端找到死忠樂迷。然而，個人品味很少在鏡子裡成熟。多數人最深沉的熱愛，起點往往是一場微小的不合拍——二十歲時讓你一頭霧水的電影，或是一位極有主見的朋友（而非五星平均分）硬拉你去的巷弄小店。'
      },
      {
        id: 'p4',
        rhetoric: 'synthesis',
        rhetoricLabelZh: '開放餘韻（Cultural Reflection）',
        rhetoricNoteZh: '把「迷路、聽不懂、偶遇」重新定義成品味養分，給出有溫度的結論。',
        en: 'Curating a life with texture may require periodically outsmarting your own feed: buying a book with an unfamiliar cover, asking a local what they love rather than what ranks first, and staying with a strange album past the first thirty seconds.',
        zh: '想替生活養出質地，或許得定期「智取」自己的推薦牆：買一本封面陌生的書、問當地人他們真心喜歡什麼而非排行榜第一名，並在一張古怪專輯的前三十秒過後，依然選擇多留一會兒。'
      }
    ],
    lexicon: [
      { phrase: 'sand down every edge', meaningZh: '把所有稜角磨平（失去個性）', toneZh: '文化評論極具畫面的隱喻', nuanceZh: 'sand down 是用砂紙打磨，形容過度迎合大眾後變得平庸順口。', example: 'Focus groups sanded down the script’s sharpest jokes until it felt generic.' },
      { phrase: 'a polished, inoffensive mean', meaningZh: '圓潤討好、毫無冒犯性的平均值', toneZh: '《紐約客》等級的高階精準用語', nuanceZh: 'mean 在統計指平均值，搭上 inoffensive 精準諷刺「大家都說不錯，但誰也記不住」。', example: 'Streaming blockbusters often drift toward a polished, inoffensive mean.' },
      { phrase: 'without someone’s blessing', meaningZh: '不需經過某方點頭／許可', toneZh: '商務與媒體新聞慣用隱喻', nuanceZh: 'blessing 原意祝福，在職場與文化報導常指「高層或守門人的核准」。', example: 'The regional team launched the pilot without headquarters’ blessing.' },
      { phrase: 'mature inside a mirror', meaningZh: '在只映照自己的回音室裡成長', toneZh: '凝練的意象短句', nuanceZh: '用 mirror 一字取代囉唆的 echo chamber，道出演算法只會不斷餵你「你已經喜歡的東西」。', example: 'Good judgment rarely matures inside a mirror.' },
      { phrase: 'opinionated friend', meaningZh: '很有主見（甚至帶點偏執熱情）的朋友', toneZh: '語境決定褒貶的精微詞彙', nuanceZh: '平常 opinionated 可能帶點貶義「武斷」，但在品味推薦的語境下，反而可愛又真實！', example: 'I trust one opinionated friend over four thousand anonymous star ratings.' }
    ],
    questions: [
      {
        prompt: '第二段如何解釋「為什麼演算法會讓文化變得雷同」？',
        options: [
          '因為系統以降低「第一眼就被滑走」為目標，於是傾向推播最安全、最不具冒犯性的最大公約數。',
          '因為全球咖啡館都隸屬於同一家跨國連鎖集團。',
          '因為創作者現在被法律禁止創作前衛音樂。'
        ],
        answer: 0,
        evidencePara: 1,
        why: '第二段指出演算法 engineered to minimize rejection, not to provoke awe，避免刺耳或奇特元素導致 swipe away，最後 converging toward a polished, inoffensive mean。',
        wrong: {
          '1': '文中並未說咖啡館屬同一集團，雷同是因為大家都追逐同一套高分演算法審美。',
          '2': '這是商業推薦機制造成的自然收斂，沒有提到法律禁止。'
        }
      },
      {
        prompt: '第三段作者為何提到「二十歲時曾讓你困惑的電影」？',
        options: [
          '說明真正深刻的個人品味，往往源自一開始帶點不習慣或碰撞的作品，而非演算法餵給你的熟悉安全牌。',
          '批評年輕人看不懂高深藝術片。',
          '證明二十歲之後人的品味就無法再改變。'
        ],
        answer: 0,
        evidencePara: 2,
        why: '該例直接支撐前一句 personal taste rarely matures inside a mirror 與 began as a slight mismatch 的論點。',
        wrong: {
          '1': '作者把當時的困惑視為品味萌芽的寶貴起點，完全沒有貶低年輕觀眾。',
          '2': '相反地，第四段鼓勵讀者持續用陌生書本與古怪專輯去養出品味質地。'
        }
      }
    ],
    salonPrompt: '用 2–3 句英文分享：有沒有哪部影集、音樂或一間小店，你「第一次接觸其實不太習慣」，後來卻愛得不得了？',
    salonFrame: 'At first it felt like a slight mismatch, yet staying past the opening …',
    salonModel: 'At first jazz felt like a slight mismatch for me because I couldn’t predict where the melody was going. Yet staying past a few unfamiliar tracks thanks to an opinionated friend opened up a whole world I never would have clicked on my own.',
    salonChecks: [
      '描述「起初的不習慣／陌生感」如何轉化成真正的喜愛',
      '自然嵌入至少一個本文語塊（如 slight mismatch / opinionated friend / outsmart my feed）'
    ]
  },
  {
    id: 'mag-mindchange',
    publicationStyle: 'Harvard Business Review / The Atlantic 思辨與領導力',
    topic: '思辨與承認轉念',
    level: 'C1',
    readMin: 4,
    title: 'Why Changing Your Mind Feels Like Losing Face',
    dek: 'In an era where every past opinion is archived and screenshot, updating your view has become a rare act of social courage.',
    authorNoteZh: '這篇結合思辨文章與「人際交心」：看作者怎麼把「公開承認我想法變了」從尷尬弱點，重新框定成最高階的信任訊號！',
    paragraphs: [
      {
        id: 'p1',
        rhetoric: 'lede',
        rhetoricLabelZh: '張力開場（Tension Lede）',
        rhetoricNoteZh: '對比科學家把「推翻假設」當進步，一般人在會議或網路上改口卻像被抓包。',
        en: 'When a meteorologist revises a hurricane forecast as fresh radar data rolls in, few people accuse her of hypocrisy. Yet when a manager, journalist, or friend says, “I used to be convinced of X, and now I’m not so sure,” the room often stiffens. Consistency, even stubborn consistency, still enjoys an unearned reputation for strength.',
        zh: '當氣象學家隨著最新雷達資料進來而修正颶風路徑預報時，鮮少有人指責她虛偽。然而當一位主管、記者或朋友說「我以前很篤定這件事，現在卻沒那麼確定了」，現場氣氛往往瞬間僵住。前後一致——哪怕是固執的一致——至今仍享有一種名不副實的「強者光環」。'
      },
      {
        id: 'p2',
        rhetoric: 'nutgraf',
        rhetoricLabelZh: '核心命題段（Nut Graf）',
        rhetoricNoteZh: '揭示深層心理機制：當觀點和「自我認同／陣營歸屬」綁死，改口感覺就像背叛自己人。',
        en: 'Psychologists call this identity-protective cognition. Once an opinion becomes tangled up with who we think we are—or which tribe applauds us—contradictory evidence stops feeling like useful information and starts feeling like a personal ambush. Doubling down protects short-term pride, even as it quietly erodes long-term credibility.',
        zh: '心理學家稱之為「認同防衛型認知」。一旦某個觀點和我們對自我的定義——或替我們鼓掌的同溫層——纏繞在一起，反面證據就不再像有用的資訊，而像一場針對個人的伏擊。硬著頭皮加碼捍衛立場，確實保住了短期面子，卻在無聲中侵蝕長期的公信力。'
      },
      {
        id: 'p3',
        rhetoric: 'concession',
        rhetoricLabelZh: '讓步與反轉（Concession → Pivot）',
        rhetoricNoteZh: '區分「見風轉舵（flip-flopping）」和「有理有據的更新觀點」，讓論證滴水不漏。',
        en: 'Of course, genuine reflection is not the same as opportunistic flip-flopping. People rightly distrust leaders whose principles shift with whichever crowd happens to be listening. The distinction lies in showing your work: naming what you previously assumed, pointing to the new experience that rattled that assumption, and owning what you missed without hiding behind vague passive voice.',
        zh: '當然，真誠的反思絕不等同於投機式的見風轉舵。人們對「看聽眾換原則」的領袖抱持戒心，實屬合理。兩者的差別在於是否「攤開思考過程」：說出你原本的假設、指出哪段新經歷動搖了它，並坦然承擔自己過去的盲點，而不是躲在含糊的被動語態背後。'
      },
      {
        id: 'p4',
        rhetoric: 'synthesis',
        rhetoricLabelZh: '交心與信任升華（Relational Synthesis）',
        rhetoricNoteZh: '把思辨拉回人際關係：一個敢於在你面前坦承「我以前看錯了」的人，才真正值得交心。',
        en: 'Strangely enough, once the initial awkwardness fades, intellectual humility does the opposite of weakening trust. Few sentences disarm a tense conversation faster than “You know what? I’ve been rethinking what I said last week—and I think I missed your point.” People rarely fall in love with perfection; they trust the person who is willing to keep learning out loud.',
        zh: '奇妙的是，一旦起初那股尷尬散去，智識上的謙遜並不會削弱信任，反而效果截然相反。幾乎沒有任何一句話比「你知道嗎？我一直在重想上週說過的話——我覺得我當時漏掉了你的重點」更能瞬間卸下緊繃對話的武裝。人們很少愛上完美無缺，他們信任的是願意「公開持續學習」的人。'
      }
    ],
    lexicon: [
      { phrase: 'double down (on)', meaningZh: '（即使遇到反證仍）硬著頭皮加碼堅持', toneZh: '美語政治、職場與日常心理超高頻動詞', nuanceZh: '源自二十一點牌桌「加倍下注」，在美語新聞和美劇裡幾乎每天聽到！', example: 'Instead of apologizing for the error, he doubled down on his original claim.' },
      { phrase: 'unearned reputation', meaningZh: '名不副實的名聲、不該享有的光環', toneZh: '精準批判迷思的雜誌詞組', nuanceZh: '比 false reputation 更有評論鋒芒，暗示大眾未經檢驗就給了過高評價。', example: 'Working eighty-hour weeks still carries an unearned reputation for dedication.' },
      { phrase: 'show your work', meaningZh: '攤開思考推演的過程（不只丟出結論）', toneZh: '源自數學老師要求寫算式，引申為高透明度溝通', nuanceZh: '在英文職場與交心對話中極好用，說明「我為什麼會改變想法」。', example: 'People accept tough decisions more easily when you show your work.' },
      { phrase: 'disarm a tense conversation', meaningZh: '卸下緊繃對話的防備／化解火藥味', toneZh: '高情商溝通與人際心理核心詞彙', nuanceZh: 'disarm 原為解除武裝，形容一句真誠的話讓對方立刻放下戒心。', example: 'Admitting you were nervous can instantly disarm a tense room.' },
      { phrase: 'learn out loud', meaningZh: '坦然公開地邊學邊修正，不怕被看見不完美', toneZh: '當代領導力與真誠關係的美麗片語', nuanceZh: '相對於偷偷掩飾錯誤，展現願意成長的透明感。', example: 'Great mentors aren’t afraid to learn out loud in front of junior teammates.' }
    ],
    questions: [
      {
        prompt: '第三段認為「真誠轉念」與「投機變色龍（flip-flopping）」的關鍵區別是什麼？',
        options: [
          '是否願意「攤開思考過程」：說出原假設、指出動搖它的新經驗，並坦然承認盲點。',
          '只要在改變看法前先沉默半年，就不會被當作投機。',
          '必須使用大量被動語態來保護雙方顏面。'
        ],
        answer: 0,
        evidencePara: 2,
        why: '第三段點出 The distinction lies in showing your work: naming what you previously assumed, pointing to the new experience …, and owning what you missed without hiding behind vague passive voice。',
        wrong: {
          '1': '文中完全沒談沉默半年，重點是透明交代轉念的理由與證據。',
          '2': '正好相反！作者明言要「避免躲在含糊的被動語態背後」（without hiding behind vague passive voice）。'
        }
      },
      {
        prompt: '第一段用「氣象學家修正颶風路徑」作開頭的目的是什麼？',
        options: [
          '反襯人們在氣象預測裡把「隨新證據修正」視為專業，在人際與公領域卻常錯把「固執不改」當強大。',
          '證明氣象預報比人類心理學更可靠。',
          '批評記者經常胡亂指責氣象學家虛偽。'
        ],
        answer: 0,
        evidencePara: 0,
        why: '第一段以氣象學家修正預報（合理更新）對照主管或朋友改口（氣氛僵住），帶出對「固執一致性」迷思的批判。',
        wrong: {
          '1': '這是類比修辭，不是在比較兩個學科誰更可靠。',
          '2': '原文說的是 few people accuse her of hypocrisy（鮮少有人指責她虛偽），正好相反。'
        }
      }
    ],
    salonPrompt: '用 2–3 句英文練習「坦然分享自己曾經改變看法的事」（可以是工作、學習或對某種生活方式的觀點），試著攤開原假設與轉折點！',
    salonFrame: 'I used to be convinced that …, until an experience made me realize …',
    salonModel: 'I used to be convinced that saying yes to every favor was the best way to be a good friend, until burning out made me realize I was showing up resentful. Showing my work and being honest about my bandwidth actually made my closest friendships steadier.',
    salonChecks: [
      '清楚交代過去的假設（used to be convinced）與動搖它的具體經驗',
      '語氣坦誠自然，不為自己找藉口'
    ]
  }
];

export const MAGAZINE_BY_ID = new Map(MAGAZINE_FEATURES.map(item => [item.id, item]));
