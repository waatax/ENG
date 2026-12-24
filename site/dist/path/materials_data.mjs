// 從小白到美語／英語母語聽說讀寫等級：八階段學習資料方案、美式寫作與語音書單、各考制資料包與個人化方案產生器。
import { STAGES, STAGE_BY_ID } from './stages.mjs';
import { EXAM_BY_ID, GOAL_TRACKS } from './exams_data.mjs';

export const FOUR_STRANDS = [
  { id: 'input', name: '可理解大量輸入', pct: 25, desc: '聽讀 95–98% 看得懂／聽得懂的材料（分級讀物、播客、美劇、雜誌），累積語感與搭配。' },
  { id: 'output', name: '意義導向輸出', pct: 25, desc: '為真實溝通而說與寫（錄音重述、語伴對談、寫評論與修稿），逼出詞彙與句型缺口。' },
  { id: 'language', name: '語言精學', pct: 25, desc: '刻意練發音最小對立音、句構、字根字族、間隔回想與真題錯因解剖。' },
  { id: 'fluency', name: '流利度加速', pct: 25, desc: '用「已經會的字」練更快更順（4/3/2 重複口說、限時速讀、無字幕二刷盲聽）。' }
];

export const BUDGET_TIERS = [
  { id: 'free', label: '全免費開源方案', note: '只用公開免費官方樣題、開放教育網站、圖書館與本站工具。' },
  { id: 'core', label: '精省高 CP 值（推薦）', note: '免費資源＋關鍵經典文法寫作書與官方指南（OG）。' },
  { id: 'pro', label: '完整加速方案', note: '加上 1 對 1 真人外師口說／寫作批改、官方付費模考與 OPI 測評。' }
];

export const BLUEPRINT_GOALS = [
  { id: 'native_c2', label: '🎙️ 四技直達 C2／近母語', targetStage: 's8', kits: ['toefl_ibt', 'cambridge_suite', 'gre', 'lsat'] },
  { id: 'us_undergrad', label: '🇺🇸 美國大學（TOEFL＋SAT/ACT＋AP）', targetStage: 's7', kits: ['toefl_ibt', 'sat', 'act', 'ap_lang'] },
  { id: 'us_grad', label: '🏛️ 美國研所／MBA／法學院（GRE/GMAT/LSAT）', targetStage: 's8', kits: ['toefl_ibt', 'ielts', 'gre', 'gmat', 'lsat'] },
  { id: 'tw_career', label: '🇹🇼 台灣升學與外商職場（會考／學測／多益四技）', targetStage: 's6', kits: ['taiwan_school', 'toeic', 'ielts'] },
  { id: 'daily_fluency', label: '☕ 生活與跨文化美語流利（B2–C1）', targetStage: 's6', kits: ['toefl_ibt', 'toeic'] }
];

// 八階段完整四技資料方案。每筆標註 skill（listen/speak/read/write/vocab）、tier（free/core/pro）、accent（美式/國際/英美通用）。
export const STAGE_MATERIALS = [
  {
    stageId: 's1', cefr: 'Pre-A1', name: '零基礎啟蒙：聲音與第一句',
    strandNote: '建議配比：輸入 30%・精學 35%・輸出 20%・流利 15%（先打通字母音與高頻生存句，別背孤立長單字）。',
    corePrinciple: '把「眼睛看字母」和「耳朵聽聲音」連起來，第一個月就大聲開口念出完整短句。',
    exams: ['yle', 'toefl_young'],
    resources: [
      { skill: 'listen', name: 'Starfall Learn to Read（自然拼讀互動動畫）', tier: 'free', accent: '美式', how: '每天 10 分鐘跟念子母音組合與短母音家族，看圖不靠中文猜音。', url: 'https://www.starfall.com/h/', siteHref: '../#phonics', siteLabel: '本站自然拼讀教室' },
      { skill: 'listen', name: 'Rachel’s English：美式 IPA 44 音素嘴型課', tier: 'free', accent: '美式', how: '每天挑 1 組容易混淆的音（如 /ɪ/ vs /iː/、/æ/ vs /ɛ/），照鏡子模仿嘴型。', url: 'https://rachelsenglish.com/', siteHref: '../quest/#practice', siteLabel: '12 組最小對立音聽辨' },
      { skill: 'read', name: 'Unite for Literacy（免費有聲圖畫書庫）', tier: 'free', accent: '美式', how: '每天讀 2 本極短圖畫書：第一遍只聽看圖、第二遍手指跟著文字朗讀。', url: 'https://www.uniteforliteracy.com/', siteHref: '#stage/s1', siteLabel: '主線 Pre-A1 五單元' },
      { skill: 'speak', name: '本站短句核心 30 ＋ Pre-A1 跟讀', tier: 'free', accent: '美式', how: '每次挑 3 句生存短句，聽完立刻關文字替換主詞說出自己的句子。', siteHref: '../sentences/', siteLabel: '英語短句練習' },
      { skill: 'vocab', name: '國小高頻 300–600 字圖像與語音卡', tier: 'free', accent: '美式', how: '每天 10 字，務必「聽聲音→說意思→看中文說英文」，不抄寫十遍。', siteHref: '../#wordaudio/elementary-001', siteLabel: '國小核心 MP3 字卡' },
      { skill: 'listen', name: 'Sounds American（美式英語子母音動畫教學）', tier: 'free', accent: '美式', how: '每支影片 3 分鐘專講一個美式音素的舌位與氣流，特別適合從零打好發音底子。', url: 'https://www.youtube.com/@SoundsAmerican', siteHref: '../quest/#practice', siteLabel: '最小對立音聽辨練習' },
      { skill: 'read', name: 'Oxford Owl Free eBook Library（分級有聲童書）', tier: 'free', accent: '國際', how: '免費註冊後依年齡與自然拼讀階段挑書，邊點音檔邊跟讀完整短句。', url: 'https://www.oxfordowl.co.uk/', siteHref: '../quest/#stories', siteLabel: 'Pre-A1 分級共讀故事' },
      { skill: 'write', name: 'Essential Grammar in Use（Cambridge，Raymond Murphy）', tier: 'core', accent: '英美通用', how: '左頁圖解、右頁練習；此階只做前 20 單元（be 動詞、現在簡單、基本疑問句）。', url: 'https://www.cambridge.org/elt', siteHref: '../#grammar', siteLabel: '本站圖解文法教室' }
    ]
  },
  {
    stageId: 's2', cefr: 'A1', name: '日常生存：問答與短訊息',
    strandNote: '建議配比：輸入 30%・精學 30%・輸出 20%・流利 20%（建立 1,000 核心詞族，每天至少聽說 15 分鐘）。',
    corePrinciple: '從單字升級成「語塊（chunks）」，用 1,000 個最常出現的字撐起點餐、問路、約時間。',
    exams: ['yle', 'toefl_young'],
    resources: [
      { skill: 'read', name: 'StoryWeaver（Level 1–2 免費分級繪本）', tier: 'free', accent: '國際', how: '一週累積讀 3,000 字，選 95% 以上都看懂的書，享受「不用查字典」的流暢感。', url: 'https://storyweaver.org.in/', siteHref: '../quest/#stories', siteLabel: 'Pre-A1/A1 分級故事館' },
      { skill: 'listen', name: 'News in Levels（Level 1 慢速短新聞）', tier: 'free', accent: '國際', how: '先盲聽兩遍抓主角與事件，再看文稿跟讀一遍，每天 1 則。', url: 'https://www.newsinlevels.com/', siteHref: '../fluency/#band/starter', siteLabel: '聽說讀實戰：起步' },
      { skill: 'vocab', name: 'New General Service List (NGSL) 核心高頻詞表', tier: 'free', accent: '英美通用', how: '優先掌握覆蓋日常英文 90% 的前 1,000 詞，配例句做雙向回想。', url: 'https://www.newgeneralservicelist.com/', siteHref: '../mnemonics/', siteLabel: '1,000 字聯想記憶與 MP3' },
      { skill: 'speak', name: '生活 300 句情境對話與留白開口', tier: 'free', accent: '美式', how: '聽中文提示後趁空白說出英文，錄音回聽自己有沒有漏掉 be 動詞與字尾 -s。', siteHref: '../sentences/', siteLabel: '生活 300 句與對話' },
      { skill: 'listen', name: 'Randall’s ESL Cyber Listening Lab（Easy 級生活聽力）', tier: 'free', accent: '美式', how: '選 Easy 級真實美式日常短對話（餐廳、買票、預約），先盲聽答題再對照逐字稿。', url: 'https://www.esl-lab.com/', siteHref: '../#listening', siteLabel: '通勤會話四步開口練' },
      { skill: 'write', name: 'British Council LearnEnglish（A1 Writing 範例與練習）', tier: 'free', accent: '國際', how: '練寫自我介紹、邀請訊息與簡短電郵，每篇附句型重點與自我檢查題。', url: 'https://learnenglish.britishcouncil.org/skills/writing/a1-writing', siteHref: '#stage/s2', siteLabel: '主線 A1 五單元寫作' },
      { skill: 'read', name: 'Oxford Bookworms Starter / Penguin Readers Level 1', tier: 'core', accent: '英美通用', how: '圖書館借閱或購買附音檔版本，一週讀完 1 本薄書，建立閱讀耐力。', url: 'https://elt.oup.com/' },
      { skill: 'speak', name: '基礎發音與簡單對話語伴（Tandem / 社群交換）', tier: 'pro', accent: '美式', how: '每週 1 次 15 分鐘純用 A1 句型聊今天吃了什麼、週末計畫，重點是克服怕錯。' }
    ]
  },
  {
    stageId: 's3', cefr: 'A2', name: '說清楚一件事：敘事與比較',
    strandNote: '建議配比：輸入 30%・精學 25%・輸出 25%・流利 20%（衝破 2,000 詞族，準備會考／GEPT 初級／A2 Key）。',
    corePrinciple: '打通過去式、未來式與比較級，讓自己能連續說 30 秒、寫 50 字把事情交代完整。',
    exams: ['cap', 'gept', 'cambridge_suite'],
    resources: [
      { skill: 'listen', name: 'VOA Learning English（美式慢速新聞與日常英文）', tier: 'free', accent: '美式', how: '美式標準發音、語速約正常 2/3；挑一篇先盲聽做筆記，再逐句聽寫卡住的地方。', url: 'https://learningenglish.voanews.com/', siteHref: '../#listening', siteLabel: '通勤會話四步開口練' },
      { skill: 'listen', name: 'ELLLO（3,000+ 真實各國口音短對話與逐字稿）', tier: 'free', accent: '國際', how: '選 Level 2–3（A2），先答測驗題再開文字稿，提早適應自然停頓與不同口音。', url: 'https://elllo.org/', siteHref: '../quest/#practice', siteLabel: '三速連音聽寫工坊' },
      { skill: 'vocab', name: '500 組字根字族＋國中 2,000 核心字', tier: 'free', accent: '美式', how: '開始用複合詞與常見字首（un-, re-, pre-）成串記憶，每天雙向回想 15 張。', siteHref: '../roots/', siteLabel: '500 組字根與字族' },
      { skill: 'write', name: 'Basic Grammar in Use（美式版，Murphy）＋每日 50 字英文日記', tier: 'core', accent: '美式', how: '每天用 5 句話寫今天發生的一件事，檢查過去式動詞與時間連接詞（first, then, finally）。', url: 'https://www.cambridge.org/elt', siteHref: '../#jh/path', siteLabel: '國中六學期句型路線' },
      { skill: 'read', name: 'ReadWorks（免費美式分級科普與故事文章）', tier: 'free', accent: '美式', how: '選 Grade 2–4 美式學校閱讀素材（約 A2 難度），附音檔與理解測驗，穩步拉長篇幅。', url: 'https://www.readworks.org/', siteHref: '../quest/#stories', siteLabel: 'A2 分級閱讀與點字即查' },
      { skill: 'speak', name: '4/3/2 自我錄音講故事練習（每天 5 分鐘）', tier: 'free', accent: '美式', how: '選昨天發生的一件事，先講 2 分鐘、再濃縮重講 1 分半、最後流暢講 1 分鐘，錄音檢視過去式。', siteHref: '#stage/s3', siteLabel: '主線 A2 口說與錄音單元' },
      { skill: 'read', name: '心測中心會考歷屆試題 ／ Cambridge A2 Key 樣題', tier: 'free', accent: '國際', how: '用來體檢 A2 聽讀盲點；但務必另補口說錄音與 50 字短文。', url: 'https://cap.rcpet.edu.tw/examination.html', siteHref: '../#benchmark/cap', siteLabel: '會考對標羅盤與快篩' }
    ]
  },
  {
    stageId: 's4', cefr: 'B1', name: '獨立溝通：理由、轉折與說故事',
    strandNote: '建議配比：四股各 25% 黃金平衡（邁向 3,000–4,000 詞族；從「翻譯中文」轉成「用英文重述」）。',
    corePrinciple: '跨越「中級高原期」的關鍵：閱讀量拉到 20 萬字以上，開始用英英字典查字並說滿一分鐘。',
    exams: ['gept', 'tve', 'toeic_lr', 'cambridge_suite'],
    resources: [
      { skill: 'listen', name: 'BBC Learning English：6 Minute English ／ All Ears English（美式）', tier: 'free', accent: '美式', how: '每集只花 6–15 分鐘；聽完立刻關掉，用英文口頭重述今天學到的兩個觀點。', url: 'https://www.bbc.co.uk/learningenglish', siteHref: '../fluency/#band/intermediate', siteLabel: '聽說讀實戰：進階' },
      { skill: 'read', name: 'ER Central 分級閱讀 ／ Simple English Wikipedia', tier: 'free', accent: '國際', how: '每天讀 15–20 分鐘自己感興趣的主題，累積 200,000 字閱讀量以固化詞彙與文法。', url: 'https://er-central.com/', siteHref: '../fluency/#workshop', siteLabel: '平行閱讀與造句工坊' },
      { skill: 'speak', name: 'American Accent Training（Ann Cook）＋ YouGlish 查真實發音', tier: 'core', accent: '美式', how: '開始系統練美式句重音、Flap-T 與語調起伏；遇到新語塊就上 YouGlish 聽 5 個美國母語者怎麼念。', url: 'https://youglish.com/', siteHref: '../immersion/#jungle', siteLabel: '24 組美式叢林連音解碼' },
      { skill: 'write', name: 'Grammar in Use Intermediate（Murphy，美式版）＋段落三層結構', tier: 'core', accent: '美式', how: '徹底掌握現在完成式、關係子句與條件句；每週寫 2 篇 80–120 字段落（主題句→理由與例子→小結）。', url: 'https://www.cambridge.org/elt', siteHref: '#stage/s4', siteLabel: '主線 B1 寫作修稿單元' },
      { skill: 'vocab', name: 'Oxford Learner’s Dictionary ／ Merriam-Webster（開始轉英英）', tier: 'free', accent: '美式', how: '查字時先看簡明英文定義與 2 個例句，把整串搭配（如 make a decision）收進回想庫。', url: 'https://www.merriam-webster.com/', siteHref: '../#flashcards', siteLabel: '每日單字雙向小遠征' },
      { skill: 'listen', name: 'TED-Ed（5 分鐘美式動畫科普短片）', tier: 'free', accent: '美式', how: '主題有趣且敘事清楚；先無字幕聽一次抓三個關鍵詞，再開英文字幕核對連音與生字。', url: 'https://ed.ted.com/', siteHref: '../fluency/#band/intermediate', siteLabel: '聽說讀實戰：進階任務' },
      { skill: 'read', name: 'Breaking News English（Level 3–4 多速新聞精泛讀）', tier: 'free', accent: '國際', how: '同一則新聞提供 5 種語速與閱讀等級，非常適合從 B1 平順過渡到正常新聞英文。', url: 'https://breakingnewsenglish.com/', siteHref: '../immersion/#news', siteLabel: '美語新聞解碼室' },
      { skill: 'speak', name: '每週 1 次 30 分鐘真人對談（iTalki / 英語口說社團）', tier: 'pro', accent: '美式', how: '每次課前先準備 1 個 2 分鐘故事，請對方只記下 3 個最影響理解的錯誤，課後修正重說一次。' }
    ]
  },
  {
    stageId: 's5', cefr: 'B2', name: '工作與學業門檻：正常美語語速與論述',
    strandNote: '建議配比：輸入 25%・輸出 25%・精學 25%・流利 25%（達 5,000–6,000 詞族；開始進入真實母語者材料！）。',
    corePrinciple: '斷奶分級教材，跨入真實美語新聞、TED 與青少年小說；同時啟動 TOEIC S&W／TOEFL／IELTS 四技備戰。',
    exams: ['gsat', 'toeic_lr', 'toeic_sw', 'det', 'toefl_ibt', 'ielts', 'cambridge_suite'],
    resources: [
      { skill: 'listen', name: 'PBS NewsHour ／ NPR Up First ／ TED Talks（先無字幕盲聽）', tier: 'free', accent: '美式', how: '用三步盲聽循環：第一次無字幕抓架構 → 第二次開英文字幕標出漏聽的連音 → 第三次跟讀 1 分鐘。', url: 'https://www.pbs.org/newshour/', siteHref: '../immersion/#news', siteLabel: '美語新聞解碼與口播室' },
      { skill: 'read', name: '真實美語非虛構與青少年原著（*Wonder*, *The Giver*, *Atomic Habits*）', tier: 'core', accent: '美式', how: '完整讀完人生前 3 本英文原版書；邊讀邊圈反覆出現 3 次以上的實用片語，而非每頁查 20 個生字。', siteHref: '../fluency/#cases', siteLabel: '分支情境案件實戰' },
      { skill: 'read', name: 'Khan Academy（用英文學經濟、歷史或科學）', tier: 'free', accent: '美式', how: '「用英文學知識」是最自然的學術詞彙沉浸法，同時幫未來 TOEFL／SAT 累積跨學科背景。', url: 'https://www.khanacademy.org/', siteHref: '../#benchmark/gsat', siteLabel: '學測／多益對標羅盤' },
      { skill: 'write', name: 'Purdue OWL 免費美式寫作指南 ＋ *They Say / I Say*（Graff & Birkenstein）', tier: 'core', accent: '美式', how: '學會用英文引用他人觀點、讓步轉折與提出主張，告別中式直線作文。', url: 'https://owl.purdue.edu/', siteHref: '../#benchmark/gsat', siteLabel: '作文評分與自評工坊' },
      { skill: 'vocab', name: 'Academic Word List (AWL) 570 學術詞族 ＋ Word Power Made Easy', tier: 'core', accent: '美式', how: '透過希臘拉丁字根系統擴充學術與職場核心詞彙，直接拉升閱讀與托福／雅思寫作。', url: 'https://www.wgtn.ac.nz/lals/resources/academicwordlist', siteHref: '../roots/', siteLabel: '拉丁希臘字根字族庫' },
      { skill: 'speak', name: '美劇精聽跟讀（*Friends* / *Modern Family* 單集 3 分鐘精拆）', tier: 'free', accent: '美式', how: '每週只精拆 3 分鐘：先盲聽、再拆解弱讀與潛台詞、最後靜音替主角配音。', siteHref: '../immersion/#drama', siteLabel: '美劇實境劇場與配音' },
      { skill: 'vocab', name: 'Ozdic 搭配詞典（English Collocation Dictionary）', tier: 'free', accent: '英美通用', how: '寫 B2 報告或學測／多益寫作卡住時，查名詞最常搭哪個動詞與形容詞（如 heavy rain、high fee）。', url: 'https://ozdic.com/', siteHref: '../#flashcards', siteLabel: '高中與多益字卡回想' },
      { skill: 'listen', name: 'NPR Life Kit（15 分鐘實用生活美語播客，全集附逐字稿）', tier: 'free', accent: '美式', how: '談理財、睡眠、職場溝通等貼近真實生活的主題，語速自然且每集官網免費附完整文字稿。', url: 'https://www.npr.org/lifekit', siteHref: '../immersion/#jungle', siteLabel: '叢林語音解碼室' }
    ]
  },
  {
    stageId: 's6', cefr: 'C1', name: '精準與分寸：學術四技 × 進入 SAT／ACT／AP',
    strandNote: '建議配比：輸入 30%・輸出 30%・精學 20%・流利 20%（達 7,000–8,000 詞族；拿穩 TOEFL 5.0+／IELTS 7.5+ 後攻美語母語考試！）。',
    corePrinciple: '語言流利已過關，現在鍛鍊「精準度」：區分近義詞強弱、拆解長難句論證、跨文本綜合寫作。',
    exams: ['toefl_ibt', 'ielts', 'cambridge_suite', 'sat', 'act', 'ap_lang'],
    resources: [
      { skill: 'read', name: 'The Conversation ／ The Economist ／ Wired ／ HBR（結構精讀）', tier: 'free', accent: '英美通用', how: '每週精讀 2 篇深度評論，邊讀邊畫出 Lede → Nut Graf → Concession → Synthesis 修辭骨架。', url: 'https://theconversation.com/', siteHref: '../immersion/#magazine', siteLabel: '英美雜誌長文工坊' },
      { skill: 'listen', name: 'NPR Fresh Air ／ This American Life ／ American Rhetoric 經典演講', tier: 'free', accent: '美式', how: '聽長達 40–60 分鐘深度訪談與歷史名講，訓練記架構筆記並口頭做 90 秒精準轉述。', url: 'https://www.americanrhetoric.com/', siteHref: '../EN/', siteLabel: '全英文沉浸學院' },
      { skill: 'write', name: '《The Elements of Style》(Strunk & White) ＋《On Writing Well》(Zinsser)', tier: 'core', accent: '美式', how: '美式非虛構寫作聖經！邊讀邊拿自己過去寫的 5 篇英文文章出來「刪掉一半冗詞」。', siteHref: '../#advanced', siteLabel: 'C1→C2 精進課程（兩輪修稿）' },
      { skill: 'vocab', name: 'Longman Collocations Dictionary ＋ Merriam-Webster 同義詞辨析欄', tier: 'core', accent: '美式', how: '不再只問「這個字中文是什麼」，改成問「它和另外三個近義詞在語氣、對象與搭配上有何不同」。', url: 'https://www.merriam-webster.com/', siteHref: '../EN/', siteLabel: '純英釋義思考訓練' },
      { skill: 'read', name: 'College Board Bluebook ＋ Khan Academy Official Digital SAT（全免費）', tier: 'free', accent: '美式', how: '跨入美語母語閱讀推理的第一套必備官方免費教材，精練標點規範與實證證據題。', url: 'https://www.khanacademy.org/digital-sat', siteHref: '../#benchmark/sat', siteLabel: 'SAT 對標羅盤與快篩' },
      { skill: 'write', name: 'Grammar Girl’s Quick and Dirty Tips（美式語法與修辭細節）', tier: 'free', accent: '美式', how: '專解美式母語者自己也常猶豫的標點、修飾語與修辭選擇（who vs whom、破折號與分號）。', url: 'https://www.quickanddirtytips.com/grammar-girl/', siteHref: '#stage/s6', siteLabel: '主線 C1 修辭與寫作單元' },
      { skill: 'listen', name: 'MIT OpenCourseWare / Yale Open Courses（完整美國大學公開課）', tier: 'free', accent: '美式', how: '挑一門你有興趣的心理學或歷史課聽 20 分鐘講座，練習抓講者結構與限定條件並口頭摘要。', url: 'https://ocw.mit.edu/', siteHref: '../fluency/#band/advanced', siteLabel: '學術講座筆記與轉述實戰' },
      { skill: 'speak', name: 'Toastmasters 英語演講會 ／ 專業母語編輯批改寫作', tier: 'pro', accent: '美式', how: '在真實聽眾前即席回應（Table Topics）與做 5 分鐘演講；每月找專業編輯精改 2 篇長文。', url: 'https://www.toastmasters.org/' }
    ]
  },
  {
    stageId: 's7', cefr: 'C2', name: '掌握弦外之音：CPE × GRE × GMAT',
    strandNote: '建議配比：輸入 30%・輸出 30%・精學 20%・流利 20%（達 9,000–12,000 詞族；能讀懂暗示、反諷與嚴密邏輯）。',
    corePrinciple: '以「母語受高等教育者」為標準：考驗高密度語意精確（GRE）、商業批判推理（GMAT）與多文體精準產出（CPE）。',
    exams: ['cambridge_suite', 'gre', 'gmat', 'ap_lang'],
    resources: [
      { skill: 'read', name: 'Aeon ／ The Atlantic ／ The New Yorker 深度長文', tier: 'free', accent: '美式', how: '每週 1 篇 3,000–5,000 字長文，讀完闔上網頁寫 150 字批判回應，指出作者最強論點與最大盲點。', url: 'https://aeon.co/', siteHref: '../immersion/#magazine', siteLabel: '雜誌長文修辭 X 光' },
      { skill: 'write', name: '《Style: Lessons in Clarity and Grace》(Williams & Bizup)', tier: 'core', accent: '美式', how: '美式高階修稿巔峰教材：學會控制主詞人物化、動作動詞化、舊資訊接新資訊與句尾張力。', siteHref: '../#advanced', siteLabel: '高階作品修訂工坊' },
      { skill: 'read', name: 'ETS GRE POWERPREP ＋ GMAC Official Starter Kit（官方免費）', tier: 'free', accent: '美式', how: '用 GRE 精練多層讓步與語意精確，用 GMAT 精練因果漏洞與商業決策推理，錯題必做「錯因分類」。', url: 'https://www.ets.org/gre/test-takers/general-test/prepare/powerprep.html', siteHref: '../#benchmark/gre', siteLabel: 'GRE／GMAT 對標羅盤' },
      { skill: 'listen', name: '高密度美劇與思辨播客（*The West Wing*, *Succession*, *EconTalk*, *Intelligence Squared* 辯論）', tier: 'free', accent: '美式', how: '聽快速語鋒交錯、反諷、弦外之音與即席反駁；暫停後自己替下一位講者接話。', siteHref: '../immersion/#drama', siteLabel: '高密度美劇與潛台詞' },
      { skill: 'vocab', name: 'COCA（當代美式英語語料庫）＋ 個人語塊回想庫', tier: 'free', accent: '美式', how: '遇到猶豫的用法（例如該用 in regard to 還是 with respect to），直接查美國母語者真實語頻與語域分布。', url: 'https://www.english-corpora.org/coca/', siteHref: '../immersion/#recall', siteLabel: '自適應間隔回想庫' },
      { skill: 'listen', name: 'Intelligence Squared / Open to Debate（美英高水準公開辯論）', tier: 'free', accent: '美式', how: '聽頂尖學者即席交鋒、反駁與搶話節奏；挑一段 2 分鐘論點練「先替反方說到最好再反駁」。', url: 'https://opentodebate.org/', siteHref: '#stage/s7', siteLabel: '主線 C2 辯論與弦外之音' },
      { skill: 'read', name: 'Lit2Go（免費公版英美短篇小說與高音質朗讀）', tier: 'free', accent: '美式', how: '邊聽邊讀 O. Henry、Edgar Allan Poe、Kate Chopin 等經典短篇，專練反諷與人物潛台詞。', url: 'https://etc.usf.edu/lit2go/', siteHref: '../#advanced', siteLabel: 'C1→C2 精進課程' },
      { skill: 'write', name: 'Cambridge C2 Proficiency (CPE) 官方全真題本 ＋ 寫作一對一精批', tier: 'pro', accent: '國際', how: '照 4 小時官方節奏完成 Use of English 與雙文體寫作，找 C2 考官或母語編輯逐句審閱語域分寸。', url: 'https://www.cambridgeenglish.org/exams-and-tests/proficiency/' }
    ]
  },
  {
    stageId: 's8', cefr: '近母語', name: '有自己的聲音：LSAT 邏輯 × ACTFL OPI × 風格定型',
    strandNote: '建議配比：輸入 35%・輸出 35%・精學 15%・流利 15%（12,000–20,000+ 詞族；不再「學英文」，而是「用英文生活、思考、創作」）。',
    corePrinciple: 'CEFR C2 只是門票；近母語靠的是「文化典故、喜劇幽默、高情商交心、即席魅力、與獨立修稿風格」。',
    exams: ['lsat', 'actfl_opi'],
    resources: [
      { skill: 'read', name: 'LSAC LawHub 官方免費 LSAT 題庫（邏輯閱讀天花板）', tier: 'free', accent: '美式', how: '每週精拆 1 節 Logical Reasoning＋1 篇比較閱讀，把對限定詞、條件句與邏輯隱含的敏銳度練到極致。', url: 'https://www.lawhub.org/', siteHref: '#exams', siteLabel: '體驗 LSAT 必要假設樣題' },
      { skill: 'write', name: '《The Sense of Style》(Steven Pinker) ＋《Draft No. 4》(John McPhee)', tier: 'core', accent: '美式', how: '從認知科學理解「知識詛咒（Curse of Knowledge）」與古典清晰文風，建立辨識度極高的個人英語筆調。', siteHref: '../#masterclass', siteLabel: '高階寫作作品工坊' },
      { skill: 'read', name: 'Project Gutenberg ／ 當代英美經典散文與小說（George Orwell, Joan Didion, E.B. White）', tier: 'free', accent: '美式', how: '挑一位你欣賞的作者，精讀其散文集，大聲朗讀體會句子長短節奏，再模仿其結構寫自己的主題。', url: 'https://www.gutenberg.org/', siteHref: '#stage/s8', siteLabel: '主線第 8 階段（近母語）' },
      { skill: 'listen', name: 'LibriVox 多口音有聲書 ＋ 美式脫口秀／喜劇（Stand-up Comedy）與即時圓桌對談', tier: 'free', accent: '美式', how: '聽喜劇演員靠雙關、文化典故、節奏停頓抖包袱；能不看字幕笑出來，代表語用與文化輸入已真正內化。', url: 'https://librivox.org/', siteHref: '../immersion/#connect', siteLabel: '高情商交心與三層語域' },
      { skill: 'read', name: 'Longform / Arts & Letters Daily（當代英美深度非虛構精選入口）', tier: 'free', accent: '美式', how: '每天挑 1 篇深度人物側寫或文化評論精讀，拆解作家怎麼用短句、比喻與回扣建立辨識度。', url: 'https://www.aldaily.com/', siteHref: '../immersion/#magazine', siteLabel: '英美雜誌長文工坊' },
      { skill: 'vocab', name: 'Merriam-Webster Thesaurus ＋ Synonym Discussion（近義詞微差專欄）', tier: 'free', accent: '美式', how: '專讀條目下方的「Choose the Right Synonym」專欄，掌握近母語級用字的溫度、分寸與歷史典故。', url: 'https://www.merriam-webster.com/thesaurus', siteHref: '../immersion/#recall', siteLabel: '個人語塊間隔回想庫' },
      { skill: 'speak', name: 'ACTFL OPI 官方認證口語測評 ＋ 英文公開演講／播客／跨國主導會議', tier: 'pro', accent: '美式', how: '把英文當作正式專業輸出媒介（發表英文長文、錄製英文對談、主導高難度協商），定期接受真實母語受眾檢驗。', url: 'https://www.actfl.org/assessments/postsecondary-assessments/opi' }
    ]
  }
];

export const STAGE_MAT_BY_ID = new Map(STAGE_MATERIALS.map(m => [m.stageId, m]));

export const AMERICAN_WRITING_LADDER = [
  { step: 1, level: 'B1–B2', book: 'They Say / I Say（Graff & Birkenstein）＋ Purdue OWL', focus: '學會學術與專業對話骨架：怎麼引述別人、讓步轉折、立住自己的立場。', url: 'https://owl.purdue.edu/' },
  { step: 2, level: 'B2–C1', book: 'The Elements of Style（Strunk & White）＋ On Writing Well（William Zinsser）', focus: '美式清晰寫作基石：砍掉空話與被動冗詞，改用具體名詞與有力動詞。', url: null },
  { step: 3, level: 'C1–C2', book: 'Style: Lessons in Clarity and Grace（Williams & Bizup）', focus: '句子資訊流與修稿工程：主詞對齊主角、動作回到動詞、段落連貫與句尾張力。', url: null },
  { step: 4, level: 'C2–近母語', book: 'The Sense of Style（Steven Pinker）＋ Draft No. 4（John McPhee）', focus: '破除「知識詛咒」，打造兼具準確、幽默、節奏與個人聲音的成熟美式文風。', url: null }
];

export const AMERICAN_SPEECH_LADDER = [
  { step: 1, level: 'Pre-A1–A2', title: '音素與最小對立音（IPA & Minimal Pairs）', tools: 'Rachel’s English、Sounds American、本站 12 組最小對立音', how: '先分清 /ɪ/ vs /iː/、/æ/ vs /ɛ/、/θ/ vs /s/、/l/ vs /r/、/v/ vs /w/，避免從一開始就用國語母音套英文。' },
  { step: 2, level: 'A2–B1', title: '單字重音、母音弱化（Schwa /ə/）與節奏', tools: 'Clear Speech、American Accent Training（Ann Cook）', how: '美語是重音節拍語言：重音拉長提高，非重音弱化成 /ə/，語流才會自然好聽。' },
  { step: 3, level: 'B1–C1', title: '叢林連音與語音省併（Connected Speech）', tools: 'YouGlish、NPR、本站「叢林語音解碼室」24 組語料', how: '練會 Flap-T（water→wadder）、子音連母音、H 消音與 gonna / shoulda / whadja，盲聽美劇不再一團糊。' },
  { step: 4, level: 'C1–近母語', title: '語調、停頓、潛台詞與三層語域', tools: '美劇靜音配音、Toastmasters、ACTFL OPI、本站「日常與交心」', how: '同樣一句話能用升降調與停頓傳達禮貌保留、幽默自嘲或堅定立界線，聽得懂言外之意。' }
];

// 六大二語習得實證訓練法 SOP（怎麼把上面所有教材真正轉化成母語級聽說讀寫）
export const TRAINING_PLAYBOOKS = [
  {
    id: 'pb-listen', skill: 'listen', badge: '聽力解碼',
    title: '盲聽三遍循環法（Vandergrift & Goh 後設認知聽力）',
    who: '從 A1 慢速新聞到 C2 美劇新聞皆適用，徹底戒掉英中雙字幕依賴。',
    steps: [
      '第 1 遍【完全盲聽】：不看任何字幕，只抓「誰、發生什麼事、態度偏正還是負」，用關鍵字記下 3 條脈絡。',
      '第 2 遍【驗證與標記】：再盲聽一次補齊漏聽細節，並特別標出「明明聲音很熟卻聽成一團糊」的時間點。',
      '第 3 遍【對稿解碼】：打開英文稿，專查剛才糊成一團的連音與弱讀（如 Flap-T、gonna、of 弱讀），關稿再重聽一次到耳朵完全聽清。'
    ],
    siteHref: '../immersion/#jungle', siteLabel: '立即去叢林語音解碼室實作'
  },
  {
    id: 'pb-echo', skill: 'speak', badge: '語音內化',
    title: '回聲跟讀（Echoing）× 影子跟讀（Shadowing）雙階練法',
    who: '解決「聽得懂卻唸得像機器人、沒有美式重音起伏」的核心訓練。',
    steps: [
      '前段先用【回聲法（Echoing）】：聽完母語者 1 句（約 5–8 字）→ 按暫停、在腦中讓那句的聲音回響 2 秒 → 原封不動模仿其重音與語調說出來。',
      '熟悉後升級【影子法（Shadowing）】：不看文字，慢母語者半拍同步跟說 60 秒片段，重點抓「句重音、連音與換氣停頓」。',
      '每週錄音對比原音 1 次，每次只鎖定改善 1 個現象（例如字尾子音或問句升調），絕不一次改十個。'
    ],
    siteHref: '../immersion/#drama', siteLabel: '去美劇實境劇場靜音配音'
  },
  {
    id: 'pb-432', skill: 'speak', badge: '流利加速',
    title: '改良 4/3/2 口說重述法（兼顧流利度與準確度）',
    who: '適合克服「開口想半天、每講三字就 um / uh 停頓」的中級與進階學習者。',
    steps: [
      '選一個熟悉主題（或剛讀完的一篇短文），不寫逐字稿，只寫 3 個英文關鍵字。',
      '第 1 輪【完整表達】：用 2–3 分鐘盡量把內容講完並錄音，先不中斷糾錯。',
      '回聽 30 秒抓出 1 個最卡的句型或時態漏洞，對照示範修正後，第 2 輪縮短 25% 時間重講一次——既保留準確度，語速也明顯變順。'
    ],
    siteHref: '#stage/s4', siteLabel: '去主線單元練兩輪開口說'
  },
  {
    id: 'pb-read', skill: 'read', badge: '閱讀雙軌',
    title: '98% 快樂泛讀 × 20% 精讀 X 光（Extensive + Intensive）',
    who: '依照 Nation (2006) 詞彙覆蓋率研究，一次打通閱讀速度與 GRE／SAT 深度拆解。',
    steps: [
      '【80% 泛讀時間】：選每頁生字不超過 2–4 個（認識 95–98%）的書或文章，強迫自己「不查字典讀完一章」，靠大量復現養出自動詞彙庫。',
      '【20% 精讀時間】：每週挑 1–2 篇高密度短文（The Economist / Aeon / SAT / GRE），畫出主幹主詞動詞、讓步轉折與隱含假設。',
      '讀完闔上文章，用英文寫或說出 3 句話摘要（作者主張什麼？舉了什麼證據？哪裡有保留？）。'
    ],
    siteHref: '../immersion/#magazine', siteLabel: '去雜誌長文工坊開修辭 X 光'
  },
  {
    id: 'pb-write', skill: 'write', badge: '修稿工程',
    title: '兩輪獨立修稿 SOP（告別中式翻譯腔與冗詞）',
    who: '從學測／托福／雅思作文一路通殺到 C2 職場專業郵件與期刊投稿。',
    steps: [
      '第 1 輪【先寫完不卡字】：一口氣把初稿寫完，只求立場清楚、例子具體，不要每寫一句就停下來查高級單字。',
      '冷卻 20 小時後進入第 2 輪【三刀修稿】：第一刀砍掉暖機空話（In today’s modern world...）；第二刀把抽象名詞換回有力動詞；第三刀檢查主詞一致、冠詞與中式雙連接詞。',
      '大聲把定稿從頭唸一遍——唸起來會咬舌或斷氣的句子，幾乎都是應該拆短或重排的句子。'
    ],
    siteHref: '../#advanced', siteLabel: '去 C1→C2 精進課程練兩輪修稿'
  },
  {
    id: 'pb-spaced', skill: 'vocab', badge: '長期留存',
    title: '語塊間隔提取 × 高信心錯因日誌（1→3→7→14→30→60 天）',
    who: '徹底取代「考前硬背單字書、考完三天全忘光」的低效輸入習慣。',
    steps: [
      '永遠收錄「帶上下文的語塊（如 shed light on / put a pin in it）」而非孤立單字，並寫下觸發它使用的中文情境。',
      '練習時務必「看中文情境 → 自己先開口說出英文 → 再翻面核對」（主動提取效果遠勝重複畫重點）。',
      '做考試題目時特別標記「很確定卻答錯（高信心錯誤）」，寫下 1 句錯因心法，依 1、3、7、14、30 天間隔回收直到穩固。'
    ],
    siteHref: '#recall', siteLabel: '打開主線間隔回想庫'
  }
];

export const EXAM_PREP_KITS = [
  {
    id: 'toefl_ibt', name: 'TOEFL iBT（2026 新制 1–6 分制）', level: 'B2 → C2',
    officialFree: [
      { label: 'ETS TOEFL TestReady 官方免費練習與每日任務', url: 'https://www.ets.org/toefl/test-takers/ibt/prepare.html' },
      { label: 'ETS 官方 2026 題型說明（自適應讀聽＋1–6 分尺）', url: 'https://www.ets.org/toefl/test-takers/ibt.html' }
    ],
    books: [
      'ETS Official Guide to the TOEFL iBT Test（請務必確認為對應 2026 新制版，勿買 2023 年前舊版長篇閱讀）',
      '搭配日常美式校園聽說輸入：NPR Up First ＋ 本站美語新聞與叢林連音'
    ],
    siteHref: '../immersion/#news', siteLabel: '美語新聞盲聽與 30 秒口播',
    avoid: '避免死背舊版 4 篇 700 字閱讀模板或獨立作文模板；2026 新制重實用溝通（Build a Sentence / Email / Academic Discussion / Listen & Repeat / Interview）。'
  },
  {
    id: 'ielts', name: 'IELTS（Academic & General）', level: 'B2 → C2',
    officialFree: [
      { label: 'IELTS 官方免費樣題與電腦模考介面', url: 'https://ielts.org/' },
      { label: 'IELTS 官方 CEFR 對照與評分公開規準（Band Descriptors）', url: 'https://ielts.org/organisations/ielts-for-organisations/compare-ielts/ielts-and-the-cefr' }
    ],
    books: [
      'Cambridge IELTS 真題集（優先從最新冊往回做，如 Vol. 17–20）',
      'The Official Cambridge Guide to IELTS（四技技巧系統入門）',
      'IELTS Liz / IELTS Advantage（拆解官方寫作與口說 7.5–8.5 評分規準）'
    ],
    siteHref: '#stage/s6', siteLabel: '主線 C1 四技單元與寫作修稿',
    avoid: '口說最忌背誦網傳逐字稿（考官一眼識破即壓分）；寫作 Task 2 勿堆砌生硬大字而犧牲邏輯連貫。'
  },
  {
    id: 'cambridge_suite', name: 'Cambridge English（B2 FCE → C1 CAE → C2 CPE）', level: 'A2 → C2',
    officialFree: [
      { label: 'Cambridge C2 Proficiency (CPE) 官方免費樣題與手冊', url: 'https://www.cambridgeenglish.org/exams-and-tests/proficiency/' },
      { label: 'Cambridge C1 Advanced (CAE) 官方資源與寫作評分樣本', url: 'https://www.cambridgeenglish.org/exams-and-tests/advanced/' }
    ],
    books: [
      'Objective Proficiency / Compact Advanced（Cambridge 官方備考教材）',
      'Cambridge Authentic Practice Tests（官方全真四回試題集）',
      'English Collocations in Use Advanced ＋ English Idioms in Use Advanced（專攻 Use of English）'
    ],
    siteHref: '../#advanced', siteLabel: 'C1→C2 精進課程（跨文摘要與兩輪修稿）',
    avoid: '千萬別只做閱讀不練 Use of English；CPE 的 Key Word Transformation 與多文體語域寫作才是拿高分的勝負手。'
  },
  {
    id: 'sat', name: 'Digital SAT（Reading & Writing 英文）', level: '先備 B2+ → C1',
    officialFree: [
      { label: 'College Board Bluebook 官方全真自適應模考（必做！）', url: 'https://satsuite.collegeboard.org/practice/practice-tests' },
      { label: 'Khan Academy Official Digital SAT Prep（官方合作全免費）', url: 'https://www.khanacademy.org/digital-sat' },
      { label: 'College Board Educator Question Bank（官方海量分難度題庫）', url: 'https://satsuitequestionbank.collegeboard.org/' }
    ],
    books: [
      'Erica L. Meltzer《The Complete Guide to SAT Reading》&《The Ultimate Guide to SAT Grammar》（Digital 版）',
      '官方 Bluebook 模考每做完一回，務必逐題寫錯因日誌，比盲刷十套第三方題更有用'
    ],
    siteHref: '../#benchmark/sat', siteLabel: 'SAT 對標羅盤、四卷快篩與擬真模考',
    avoid: '勿拿 2023 年前紙本舊 SAT 長篇閱讀來練節奏；Digital SAT 一題一短文，考的是精準抓邏輯與標點規範。'
  },
  {
    id: 'act', name: 'Enhanced ACT（English & Reading，2025–2026 新制）', level: '先備 B2+ → C1',
    officialFree: [
      { label: 'ACT 官方 Enhanced ACT 結構與免費樣題', url: 'https://www.act.org/content/act/en/products-and-services/the-act.html' }
    ],
    books: [
      'The Official ACT Prep Guide（最新 Enhanced 版，全真官方題）',
      'Erica L. Meltzer《The Complete Guide to ACT English》&《The Complete Guide to ACT Reading》'
    ],
    siteHref: '../immersion/#magazine', siteLabel: '英美雜誌長文速讀與結構工坊',
    avoid: 'English 每題僅約 42 秒、Reading 約 67 秒；不要逐字翻譯，要練「一眼掃出標點句界與段落功能」。'
  },
  {
    id: 'ap_lang', name: 'AP English Language & Composition（美式修辭與論證寫作）', level: '先備 C1',
    officialFree: [
      { label: 'College Board AP Lang 歷年完整 FRQ 真題、評分規準與高分樣文（全免費）', url: 'https://apcentral.collegeboard.org/courses/ap-english-language-and-composition' }
    ],
    books: [
      'The Language of Composition（Shea, Scanlon, Aufses — 美國高中最經典修辭教科書）',
      '5 Steps to a 5 / Barron’s AP English Language（系統歸納修辭分析與三篇限時寫作策略）'
    ],
    siteHref: '../#advanced', siteLabel: 'C1→C2 跨文本摘要與論證答辯',
    avoid: '修辭分析切忌只列修辭名詞（如「作者用了 metaphor」），重點是解釋「該修辭如何推動特定聽眾接受主張」。'
  },
  {
    id: 'gre', name: 'GRE 英文（Verbal Reasoning ＋ Analytical Writing）', level: '先備 C1 → C2',
    officialFree: [
      { label: 'ETS POWERPREP Online 官方免費全真模考', url: 'https://www.ets.org/gre/test-takers/general-test/prepare/powerprep.html' },
      { label: 'ETS 官方 Analytical Writing 完整公開 Issue 題庫與 1–6 分樣文', url: 'https://www.ets.org/gre/test-takers/general-test/prepare/content/analytical-writing.html' }
    ],
    books: [
      'ETS Official Guide to the GRE General Test ＋ Official GRE Verbal Reasoning Practice Questions（最核心！只以 ETS 官方邏輯為準）',
      'GregMat（低價系統化拆解 GRE 邏輯策略與高頻字群，廣受自學者推崇）',
      'Manhattan Prep 5 lb. Book（用於補強閱讀與基礎題感，但 Verbal 最後衝刺務必回歸 ETS 真題）'
    ],
    siteHref: '../#benchmark/gre', siteLabel: 'GRE 對標羅盤、六選二快篩與擬真模考',
    avoid: '切勿孤立硬背 5,000 個冷僻單字中文翻譯！GRE 考的是句子內邏輯反差與近義詞配對；AW 已取消 Argument 題，專攻 Issue 即可。'
  },
  {
    id: 'gmat', name: 'GMAT 英文（Verbal Reasoning ＋ Data Insights 語文）', level: '先備 C1 → C2',
    officialFree: [
      { label: 'GMAC Official Starter Kit ＋ 免費全真模考 1 & 2', url: 'https://www.mba.com/exam-prep/gmat-official-starter-kit-practice-exams-1-and-2-free' }
    ],
    books: [
      'GMAT Official Guide ＋ Official Verbal Review ＋ Data Insights Review（GMAC 官方最新版，唯一標準邏輯）',
      'Manhattan Prep《All the Verbal》（Critical Reasoning 假設、削弱、加強結構拆解）',
      'PowerScore GMAT Critical Reasoning Bible（深入拆解商業論證結構）'
    ],
    siteHref: '../#benchmark/gmat', siteLabel: 'GMAT 對標羅盤、批判推理快篩與擬真模考',
    avoid: '絕對不要再花時間讀 Sentence Correction（語法改錯）與 AWA 作文舊教材！2024 起 GMAT 已全面移除這兩項。'
  },
  {
    id: 'lsat', name: 'LSAT（Logical Reasoning ＋ Reading Comprehension ＋ Writing）', level: '先備 C2／近母語',
    officialFree: [
      { label: 'LSAC LawHub 官方免費多回全真模考與寫作體驗', url: 'https://www.lawhub.org/' }
    ],
    books: [
      'LSAC Official PrepTests（透過 LawHub 取得官方歷年真題，LSAT 幾乎只應做官方真題！）',
      'Ellen Cassidy《The Loophole in LSAT Logical Reasoning》或 PowerScore《LSAT Logical Reasoning Bible》'
    ],
    siteHref: '#exams', siteLabel: '體驗 LSAT 必要假設樣題',
    avoid: '2024 年 8 月起 Logic Games（分析推理排座位）已正式取消，切勿購買含 Logic Games 的過期書單。'
  },
  {
    id: 'toeic', name: 'TOEIC（L&R 聽讀 ＋ S&W 口說寫作）', level: 'A2 → C1',
    officialFree: [
      { label: 'ETS TOEIC L&R 與 S&W 官方範例試題與考生手冊', url: 'https://www.ets.org/toeic/test-takers/prepare.html' },
      { label: 'ETS TOEIC CEFR 官方對照研究（含聽讀與說寫切分）', url: 'https://www.ets.org/pdfs/toeic/toeic-mapping-cefr-reference.pdf' }
    ],
    books: [
      'ETS 台灣區／韓國區出版《多益官方全真試題指南》（最貼近真實四國口音與難度）',
      '搭配職場口說與電郵寫作實練，避免成為「多益 900 但開會說不出話」的讀聽偏科生'
    ],
    siteHref: '../#benchmark/toeic', siteLabel: 'TOEIC 對標羅盤、四卷快篩與擬真模考',
    avoid: '不要無止境刷偏難怪題庫；考過 860 後與其重考刷 990，不如轉練 TOEIC S&W、TOEFL 或真實職場口說寫作。'
  },
  {
    id: 'taiwan_school', name: '台灣升學全線（國中會考・統測・學測・全民英檢）', level: 'A2 → B2',
    officialFree: [
      { label: '心測中心：國中會考歷屆試題與聽力音檔', url: 'https://cap.rcpet.edu.tw/examination.html' },
      { label: '技專中心：統測四技二專歷年英文試題', url: 'https://www.tcte.edu.tw/index.php?mod=TVETest/down_exam4y' },
      { label: '大考中心：學測歷年英文試題、答題卷與作文評分規準', url: 'https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634' },
      { label: 'LTTC 全民英檢官方各級參考題', url: 'https://www.gept.org.tw/' }
    ],
    books: [
      '近 5–8 年官方歷屆試題為主體，搭配錯題間隔回收（1→3→7→14→30 天）',
      '學測作文必練「兩段式敘事＋具體細節展開＋自評修稿」，避免背誦僵硬萬用句'
    ],
    siteHref: '../#benchmark/gsat', siteLabel: '會考／統測／學測對標羅盤與混合題寫作練',
    avoid: '切忌只刷選擇題而放生口說與真實聽力；每天多花 10 分鐘朗讀課文與跟讀美語新聞，升大學才不會斷層。'
  }
];

export const EXAM_KIT_BY_ID = new Map(EXAM_PREP_KITS.map(k => [k.id, k]));

// 依學習者的起點、目標、預算與每日時間，動態產生可執行的四技學習與考試方案。
export function generateStudyBlueprint({ stage = 's1', goal = 'native_c2', budget = 'core', minutes = 60 } = {}) {
  const startStage = STAGE_BY_ID.get(stage) || STAGES[0];
  const goalObj = BLUEPRINT_GOALS.find(g => g.id === goal) || BLUEPRINT_GOALS[0];
  const track = GOAL_TRACKS.find(t => t.id === goal) || GOAL_TRACKS.find(t => t.id === 'native_c2');
  const budgetObj = BUDGET_TIERS.find(b => b.id === budget) || BUDGET_TIERS[1];
  const mins = [30, 60, 90, 120].includes(Number(minutes)) ? Number(minutes) : 60;

  const startIdx = STAGES.findIndex(s => s.id === startStage.id);
  const endIdx = Math.max(startIdx, STAGES.findIndex(s => s.id === goalObj.targetStage));
  const activeStages = STAGES.slice(startIdx, endIdx + 1);

  const allowTier = tier => budgetObj.id === 'pro' ? true : budgetObj.id === 'core' ? tier !== 'pro' : tier === 'free';
  const stagePlans = activeStages.map(st => {
    const mat = STAGE_MAT_BY_ID.get(st.id);
    return {
      stage: st,
      corePrinciple: mat.corePrinciple,
      strandNote: mat.strandNote,
      exams: mat.exams.map(id => EXAM_BY_ID.get(id)).filter(Boolean),
      resources: mat.resources.filter(r => allowTier(r.tier))
    };
  });

  // 依程度動態微調 Four Strands 每日分鐘分配（保證 5 分鐘刻度且總和精準等於 mins）
  const ratios = startStage.n <= 2 ? [0.30, 0.20, 0.35, 0.15]
    : startStage.n <= 5 ? [0.25, 0.25, 0.25, 0.25]
    : [0.30, 0.30, 0.20, 0.20];
  const slots = mins / 5;
  const baseSlots = ratios.map(r => Math.max(1, Math.floor(slots * r)));
  let rem = slots - baseSlots.reduce((n, x) => n + x, 0);
  const orderIdx = ratios.map((r, i) => ({ i, frac: slots * r - baseSlots[i] })).sort((a, b) => b.frac - a.frac);
  for (let k = 0; rem > 0; k = (k + 1) % orderIdx.length) { baseSlots[orderIdx[k].i]++; rem--; }
  while (rem < 0) {
    const idx = baseSlots.findIndex(v => v > 1);
    if (idx < 0) break;
    baseSlots[idx]--; rem++;
  }
  const rawSplit = FOUR_STRANDS.map((s, i) => ({ ...s, min: baseSlots[i] * 5 }));

  const mustExams = (track.must || []).map(id => EXAM_BY_ID.get(id)).filter(Boolean);
  const optExams = (track.optional || []).map(id => EXAM_BY_ID.get(id)).filter(Boolean);
  const examKits = goalObj.kits.map(id => EXAM_KIT_BY_ID.get(id)).filter(Boolean);

  const first30Days = [
    `第 1 週（定位與啟動）：進入主線 ${startStage.cefr}（${startStage.name}）完成第 1–2 單元四技循環，並記錄每日聽讀分鐘數。`,
    `第 2 週（建立回想與輸入習慣）：每天早上先清空前一天排入的語塊回想（5 分鐘），再固定投入 ${rawSplit[0].min} 分鐘可理解聽讀。`,
    `第 3 週（開口與寫作修稿）：完成本階段第 3–4 單元，所有口說先錄音回聽一次，寫作必依三項檢核自己改稿。`,
    `第 4 週（里程碑體檢）：完成第 5 單元並挑戰 ${startStage.cefr} 升級檢核；達標後再視路線啟動下一階考試快篩，不越級硬刷難題。`
  ];

  const plainText = [
    `【English Quest 個人學習與考試藍圖】`,
    `起點：第 ${startStage.n} 階段 ${startStage.cefr}（${startStage.name}）→ 目標：${goalObj.label}`,
    `預算方案：${budgetObj.label}｜每日投入：${mins} 分鐘`,
    '',
    '一、每日四股時間分配（Paul Nation Four Strands）',
    ...rawSplit.map(s => `- ${s.name}：${s.min} 分鐘（${s.desc}）`),
    '',
    '二、目標路線考試清單',
    `- 核心必選：${mustExams.map(e => `${e.short}（${e.cefr}）`).join('、') || '依需求自選'}`,
    `- 階段選考：${optExams.slice(0, 5).map(e => e.short).join('、')}`,
    `- 避坑提醒：${track.skipNote}`,
    '',
    `三、現階段（${startStage.cefr}）立即開練資料`,
    ...stagePlans[0].resources.map(r => `- [${r.skill.toUpperCase()}｜${r.tier === 'free' ? '免費' : r.tier === 'core' ? '經典書' : '進階'}] ${r.name}：${r.how}`),
    '',
    '四、前 30 天行動清單',
    ...first30Days.map(x => `- ${x}`)
  ].join('\n');

  return {
    startStage,
    goalObj,
    track,
    budgetObj,
    minutes: mins,
    dailySplit: rawSplit,
    stagePlans,
    mustExams,
    optExams,
    examKits,
    first30Days,
    plainText
  };
}
