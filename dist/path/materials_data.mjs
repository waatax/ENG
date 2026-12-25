// 站外學習資料：每階段 5 項，加上 3 套練習步驟。站內教材的對應在 links.mjs。
// n 是勾選紀錄用的固定編號，刪減項目時不可重編。tier：free 免費、core 書籍、pro 付費。
export const STAGE_MATERIALS = [
  {
    stageId: 's1', exams: ['yle', 'toefl_young'],
    corePrinciple: '把「眼睛看字母」和「耳朵聽聲音」連起來，第一個月就大聲開口念出完整短句。',
    resources: [
      { n: 0, skill: 'listen', tier: 'free', name: 'Starfall Learn to Read（自然拼讀互動動畫）', how: '每天 10 分鐘跟念子母音組合與短母音家族，看圖不靠中文猜音。', url: 'https://www.starfall.com/h/' },
      { n: 1, skill: 'listen', tier: 'free', name: 'Rachel’s English：美式 IPA 44 音素嘴型課', how: '每天挑 1 組容易混淆的音（如 /ɪ/ vs /iː/、/æ/ vs /ɛ/），照鏡子模仿嘴型。', url: 'https://rachelsenglish.com/' },
      { n: 2, skill: 'read', tier: 'free', name: 'Unite for Literacy（免費有聲圖畫書庫）', how: '每天讀 2 本極短圖畫書：第一遍只聽看圖、第二遍手指跟著文字朗讀。', url: 'https://www.uniteforliteracy.com/' },
      { n: 6, skill: 'read', tier: 'free', name: 'Oxford Owl Free eBook Library（分級有聲童書）', how: '免費註冊後依年齡與自然拼讀階段挑書，邊點音檔邊跟讀完整短句。', url: 'https://www.oxfordowl.co.uk/' },
      { n: 7, skill: 'write', tier: 'core', name: 'Essential Grammar in Use（Cambridge，Raymond Murphy）', how: '左頁圖解、右頁練習；此階只做前 20 單元（be 動詞、現在簡單、基本疑問句）。', url: 'https://www.cambridge.org/elt' }
    ]
  },
  {
    stageId: 's2', exams: ['yle', 'toefl_young'],
    corePrinciple: '從單字升級成「語塊（chunks）」，用 1,000 個最常出現的字撐起點餐、問路、約時間。',
    resources: [
      { n: 0, skill: 'read', tier: 'free', name: 'StoryWeaver（Level 1–2 免費分級繪本）', how: '一週累積讀 3,000 字，選 95% 以上都看懂的書，享受「不用查字典」的流暢感。', url: 'https://storyweaver.org.in/' },
      { n: 1, skill: 'listen', tier: 'free', name: 'News in Levels（Level 1 慢速短新聞）', how: '先盲聽兩遍抓主角與事件，再看文稿跟讀一遍，每天 1 則。', url: 'https://www.newsinlevels.com/' },
      { n: 4, skill: 'listen', tier: 'free', name: 'Randall’s ESL Cyber Listening Lab（Easy 級生活聽力）', how: '選 Easy 級真實美式日常短對話（餐廳、買票、預約），先盲聽答題再對照逐字稿。', url: 'https://www.esl-lab.com/' },
      { n: 5, skill: 'write', tier: 'free', name: 'British Council LearnEnglish（A1 Writing 範例與練習）', how: '練寫自我介紹、邀請訊息與簡短電郵，每篇附句型重點與自我檢查題。', url: 'https://learnenglish.britishcouncil.org/skills/writing/a1-writing' },
      { n: 6, skill: 'read', tier: 'core', name: 'Oxford Bookworms Starter / Penguin Readers Level 1', how: '圖書館借閱或購買附音檔版本，一週讀完 1 本薄書，建立閱讀耐力。', url: 'https://elt.oup.com/' }
    ]
  },
  {
    stageId: 's3', exams: ['cap', 'gept', 'cambridge_suite'],
    corePrinciple: '打通過去式、未來式與比較級，讓自己能連續說 30 秒、寫 50 字把事情交代完整。',
    resources: [
      { n: 0, skill: 'listen', tier: 'free', name: 'VOA Learning English（美式慢速新聞與日常英文）', how: '美式標準發音、語速約正常 2/3；挑一篇先盲聽做筆記，再逐句聽寫卡住的地方。', url: 'https://learningenglish.voanews.com/' },
      { n: 1, skill: 'listen', tier: 'free', name: 'ELLLO（3,000+ 真實各國口音短對話與逐字稿）', how: '選 Level 2–3（A2），先答測驗題再開文字稿，提早適應自然停頓與不同口音。', url: 'https://elllo.org/' },
      { n: 3, skill: 'write', tier: 'core', name: 'Basic Grammar in Use（美式版，Murphy）＋每日 50 字英文日記', how: '每天用 5 句話寫今天發生的一件事，檢查過去式動詞與時間連接詞（first, then, finally）。', url: 'https://www.cambridge.org/elt' },
      { n: 4, skill: 'read', tier: 'free', name: 'ReadWorks（免費美式分級科普與故事文章）', how: '選 Grade 2–4 美式學校閱讀素材（約 A2 難度），附音檔與理解測驗，穩步拉長篇幅。', url: 'https://www.readworks.org/' },
      { n: 6, skill: 'read', tier: 'free', name: '心測中心會考歷屆試題 ／ Cambridge A2 Key 樣題', how: '用來體檢 A2 聽讀盲點；但務必另補口說錄音與 50 字短文。', url: 'https://cap.rcpet.edu.tw/examination.html' }
    ]
  },
  {
    stageId: 's4', exams: ['gept', 'tve', 'toeic_lr', 'cambridge_suite'],
    corePrinciple: '這一階段的重點是閱讀量：累積 20 萬字以上，開始用英英字典查字並說滿一分鐘。',
    resources: [
      { n: 0, skill: 'listen', tier: 'free', name: 'BBC Learning English：6 Minute English ／ All Ears English（美式）', how: '每集只花 6–15 分鐘；聽完立刻關掉，用英文口頭重述今天學到的兩個觀點。', url: 'https://www.bbc.co.uk/learningenglish' },
      { n: 1, skill: 'read', tier: 'free', name: 'ER Central 分級閱讀 ／ Simple English Wikipedia', how: '每天讀 15–20 分鐘自己感興趣的主題，累積 200,000 字閱讀量以固化詞彙與文法。', url: 'https://er-central.com/' },
      { n: 3, skill: 'write', tier: 'core', name: 'Grammar in Use Intermediate（Murphy，美式版）＋段落三層結構', how: '徹底掌握現在完成式、關係子句與條件句；每週寫 2 篇 80–120 字段落（主題句→理由與例子→小結）。', url: 'https://www.cambridge.org/elt' },
      { n: 5, skill: 'listen', tier: 'free', name: 'TED-Ed（5 分鐘美式動畫科普短片）', how: '主題有趣且敘事清楚；先無字幕聽一次抓三個關鍵詞，再開英文字幕核對連音與生字。', url: 'https://ed.ted.com/' },
      { n: 6, skill: 'read', tier: 'free', name: 'Breaking News English（Level 3–4 多速新聞精泛讀）', how: '同一則新聞提供 5 種語速與閱讀等級，非常適合從 B1 平順過渡到正常新聞英文。', url: 'https://breakingnewsenglish.com/' }
    ]
  },
  {
    stageId: 's5', exams: ['gsat', 'toeic_lr', 'toeic_sw', 'det', 'toefl_ibt', 'ielts', 'cambridge_suite'],
    corePrinciple: '離開分級教材，開始讀聽真實的新聞、演講與青少年小說。要考試的人從這裡開始準備四技。',
    resources: [
      { n: 0, skill: 'listen', tier: 'free', name: 'PBS NewsHour ／ NPR Up First ／ TED Talks（先無字幕盲聽）', how: '用三步盲聽循環：第一次無字幕抓架構 → 第二次開英文字幕標出漏聽的連音 → 第三次跟讀 1 分鐘。', url: 'https://www.pbs.org/newshour/' },
      { n: 1, skill: 'read', tier: 'core', name: '真實美語非虛構與青少年原著（*Wonder*, *The Giver*, *Atomic Habits*）', how: '完整讀完人生前 3 本英文原版書；邊讀邊圈反覆出現 3 次以上的實用片語，而非每頁查 20 個生字。', url: null },
      { n: 2, skill: 'read', tier: 'free', name: 'Khan Academy（用英文學經濟、歷史或科學）', how: '「用英文學知識」是最自然的學術詞彙沉浸法，同時幫未來 TOEFL／SAT 累積跨學科背景。', url: 'https://www.khanacademy.org/' },
      { n: 3, skill: 'write', tier: 'core', name: 'Purdue OWL 免費美式寫作指南 ＋ *They Say / I Say*（Graff & Birkenstein）', how: '學會用英文引用他人觀點、讓步轉折與提出主張，告別中式直線作文。', url: 'https://owl.purdue.edu/' },
      { n: 7, skill: 'listen', tier: 'free', name: 'NPR Life Kit（15 分鐘實用生活美語播客，全集附逐字稿）', how: '談理財、睡眠、職場溝通等貼近真實生活的主題，語速自然且每集官網免費附完整文字稿。', url: 'https://www.npr.org/lifekit' }
    ]
  },
  {
    stageId: 's6', exams: ['toefl_ibt', 'ielts', 'cambridge_suite', 'sat', 'act', 'ap_lang'],
    corePrinciple: '語言流利已過關，現在鍛鍊「精準度」：區分近義詞強弱、拆解長難句論證、跨文本綜合寫作。',
    resources: [
      { n: 0, skill: 'read', tier: 'free', name: 'The Conversation ／ The Economist ／ Wired ／ HBR（結構精讀）', how: '每週精讀 2 篇深度評論，邊讀邊畫出 Lede → Nut Graf → Concession → Synthesis 修辭骨架。', url: 'https://theconversation.com/' },
      { n: 1, skill: 'listen', tier: 'free', name: 'NPR Fresh Air ／ This American Life ／ American Rhetoric 經典演講', how: '聽長達 40–60 分鐘深度訪談與歷史名講，訓練記架構筆記並口頭做 90 秒精準轉述。', url: 'https://www.americanrhetoric.com/' },
      { n: 2, skill: 'write', tier: 'core', name: '《The Elements of Style》(Strunk & White) ＋《On Writing Well》(Zinsser)', how: '美式非虛構寫作聖經！邊讀邊拿自己過去寫的 5 篇英文文章出來「刪掉一半冗詞」。', url: null },
      { n: 6, skill: 'listen', tier: 'free', name: 'MIT OpenCourseWare / Yale Open Courses（完整美國大學公開課）', how: '挑一門你有興趣的心理學或歷史課聽 20 分鐘講座，練習抓講者結構與限定條件並口頭摘要。', url: 'https://ocw.mit.edu/' },
      { n: 7, skill: 'speak', tier: 'pro', name: 'Toastmasters 英語演講會 ／ 專業母語編輯批改寫作', how: '在真實聽眾前即席回應（Table Topics）與做 5 分鐘演講；每月找專業編輯精改 2 篇長文。', url: 'https://www.toastmasters.org/' }
    ]
  },
  {
    stageId: 's7', exams: ['cambridge_suite', 'gre', 'gmat', 'ap_lang'],
    corePrinciple: '以「母語受高等教育者」為標準：考驗高密度語意精確（GRE）、商業批判推理（GMAT）與多文體精準產出（CPE）。',
    resources: [
      { n: 0, skill: 'read', tier: 'free', name: 'Aeon ／ The Atlantic ／ The New Yorker 深度長文', how: '每週 1 篇 3,000–5,000 字長文，讀完闔上網頁寫 150 字批判回應，指出作者最強論點與最大盲點。', url: 'https://aeon.co/' },
      { n: 1, skill: 'write', tier: 'core', name: '《Style: Lessons in Clarity and Grace》(Williams & Bizup)', how: '美式高階修稿巔峰教材：學會控制主詞人物化、動作動詞化、舊資訊接新資訊與句尾張力。', url: null },
      { n: 4, skill: 'vocab', tier: 'free', name: 'COCA（當代美式英語語料庫）＋ 個人語塊回想庫', how: '遇到猶豫的用法（例如該用 in regard to 還是 with respect to），直接查美國母語者真實語頻與語域分布。', url: 'https://www.english-corpora.org/coca/' },
      { n: 5, skill: 'listen', tier: 'free', name: 'Intelligence Squared / Open to Debate（美英高水準公開辯論）', how: '聽頂尖學者即席交鋒、反駁與搶話節奏；挑一段 2 分鐘論點練「先替反方說到最好再反駁」。', url: 'https://opentodebate.org/' },
      { n: 6, skill: 'read', tier: 'free', name: 'Lit2Go（免費公版英美短篇小說與高音質朗讀）', how: '邊聽邊讀 O. Henry、Edgar Allan Poe、Kate Chopin 等經典短篇，專練反諷與人物潛台詞。', url: 'https://etc.usf.edu/lit2go/' }
    ]
  },
  {
    stageId: 's8', exams: ['lsat', 'actfl_opi'],
    corePrinciple: 'CEFR C2 只是門票；近母語靠的是「文化典故、喜劇幽默、高情商交心、即席魅力、與獨立修稿風格」。',
    resources: [
      { n: 1, skill: 'write', tier: 'core', name: '《The Sense of Style》(Steven Pinker) ＋《Draft No. 4》(John McPhee)', how: '從認知科學理解「知識詛咒（Curse of Knowledge）」與古典清晰文風，建立辨識度極高的個人英語筆調。', url: null },
      { n: 2, skill: 'read', tier: 'free', name: 'Project Gutenberg ／ 當代英美經典散文與小說（George Orwell, Joan Didion, E.B. White）', how: '挑一位你欣賞的作者，精讀其散文集，大聲朗讀體會句子長短節奏，再模仿其結構寫自己的主題。', url: 'https://www.gutenberg.org/' },
      { n: 3, skill: 'listen', tier: 'free', name: 'LibriVox 多口音有聲書 ＋ 美式脫口秀／喜劇（Stand-up Comedy）與即時圓桌對談', how: '聽喜劇演員靠雙關、文化典故、節奏停頓抖包袱；能不看字幕笑出來，代表語用與文化輸入已真正內化。', url: 'https://librivox.org/' },
      { n: 4, skill: 'read', tier: 'free', name: 'Longform / Arts & Letters Daily（當代英美深度非虛構精選入口）', how: '每天挑 1 篇深度人物側寫或文化評論精讀，拆解作家怎麼用短句、比喻與回扣建立辨識度。', url: 'https://www.aldaily.com/' },
      { n: 6, skill: 'speak', tier: 'pro', name: 'ACTFL OPI 官方認證口語測評 ＋ 英文公開演講／播客／跨國主導會議', how: '把英文當作正式專業輸出媒介（發表英文長文、錄製英文對談、主導高難度協商），定期接受真實母語受眾檢驗。', url: 'https://www.actfl.org/assessments/postsecondary-assessments/opi' }
    ]
  }
];
export const STAGE_MAT_BY_ID = new Map(STAGE_MATERIALS.map(m => [m.stageId, m]));

// 同一份素材怎麼練到會。回想、修稿與聽寫已經做進單元，這裡不重複。
export const TRAINING_PLAYBOOKS = [
  {
    id: 'pb-listen', title: '聽：盲聽三遍',
    steps: [
      '第 1 遍【完全盲聽】：不看任何字幕，只抓「誰、發生什麼事、態度偏正還是負」，用關鍵字記下 3 條脈絡。',
      '第 2 遍【驗證與標記】：再盲聽一次補齊漏聽細節，並特別標出「明明聲音很熟卻聽成一團糊」的時間點。',
      '第 3 遍【對稿解碼】：打開英文稿，專查剛才糊成一團的連音與弱讀（如 Flap-T、gonna、of 弱讀），關稿再重聽一次到耳朵完全聽清。'
    ],
    siteHref: '../immersion/#jungle', siteLabel: '到叢林語音練'
  },
  {
    id: 'pb-echo', title: '說：回聲與影子跟讀',
    steps: [
      '前段先用【回聲法（Echoing）】：聽完母語者 1 句（約 5–8 字）→ 按暫停、在腦中讓那句的聲音回響 2 秒 → 原封不動模仿其重音與語調說出來。',
      '熟悉後升級【影子法（Shadowing）】：不看文字，慢母語者半拍同步跟說 60 秒片段，重點抓「句重音、連音與換氣停頓」。',
      '每週錄音對比原音 1 次，每次只鎖定改善 1 個現象（例如字尾子音或問句升調），絕不一次改十個。'
    ],
    siteHref: '../immersion/#drama', siteLabel: '到美劇實境練'
  },
  {
    id: 'pb-432', title: '說：限時重述',
    steps: [
      '選一個熟悉主題（或剛讀完的一篇短文），不寫逐字稿，只寫 3 個英文關鍵字。',
      '第 1 輪【完整表達】：用 2–3 分鐘盡量把內容講完並錄音，先不中斷糾錯。',
      '回聽 30 秒抓出 1 個最卡的句型或時態漏洞，對照示範修正後，第 2 輪縮短 25% 時間重講一次——既保留準確度，語速也明顯變順。'
    ],
    siteHref: '#stage/s4', siteLabel: '到主線單元練'
  }
];
