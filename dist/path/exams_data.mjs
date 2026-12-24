// 從小白到美語／英語母語聽說讀寫等級：全路徑 19 項關鍵考試全景資料與互動題感體驗。
// 官方規格查核日期：2026-12-24。所有題感體驗題均為本站原創，僅供辨識題型，不換算正式分數。

export const ATLAS_CHECKED_AT = '2026-12-24';

export const EXAM_AXES = [
  {
    id: 'proficiency',
    name: '語言四技認證軸（Pre-A1 → C2）',
    short: '語言認證',
    tagline: '測「會不會用英文聽、說、讀、寫」，依 CEFR 分級驗證真實溝通能力。',
    note: '多數台灣升學考試與 TOEIC L&R 不考口說，務必搭配口說寫作檢定或實戰補強。'
  },
  {
    id: 'native_reasoning',
    name: '美語母語推理與修辭軸（先備 B2–C2）',
    short: '美語母語推理',
    tagline: '為美國本土母語者設計的高階學業與專業考試（SAT・ACT・AP・GRE・GMAT・LSAT）。',
    note: '這類考試沒有官方 CEFR 對照；未達 B2–C1 就硬刷題，只會把時間耗在查單字，學不到邏輯與修辭。'
  },
  {
    id: 'pragmatics',
    name: '口語語用測頂軸（C1 → 近母語）',
    short: '口語與語用測頂',
    tagline: '驗證筆試測不到的即席應變、文化典故、語域切換與真實美語互動。',
    note: 'CEFR 明言 C2 不代表母語者；近母語靠的是長年真實輸入、高階輸出與自修定稿。'
  }
];

export const GOAL_TRACKS = [
  {
    id: 'all',
    label: '全部 19 考制全景',
    who: '想一眼看懂從零基礎到母語級所有英美考試的定位與差異',
    summary: '你不需要把這 19 種考試全考完。先看清「語言認證」與「母語推理」兩條軸線，再依目標精準挑出 2 到 4 個里程碑就好。',
    must: ['toefl_ibt', 'cambridge_suite', 'sat', 'gre', 'gmat', 'lsat'],
    optional: ['yle', 'toefl_young', 'gept', 'cap', 'tve', 'gsat', 'toeic_lr', 'toeic_sw', 'det', 'ielts', 'act', 'ap_lang', 'actfl_opi'],
    skipNote: '請依下列四條實戰路線擇一聚焦，避免同時準備衝突題型。'
  },
  {
    id: 'us_undergrad',
    label: '🇺🇸 美國大學本科線',
    who: '準備申請美國大學、重視美式校園聽說讀寫與 SAT／ACT／AP',
    summary: '核心順序：先打穩 B2–C1 四技語言底氣（TOEFL iBT 新制或 DET）→ 再攻克美語母語本科入學考（Digital SAT 或 Enhanced ACT 擇一）→ 有餘力用 AP English Language 拉高美式修辭與論證寫作。',
    must: ['toefl_ibt', 'sat'],
    optional: ['toefl_young', 'det', 'act', 'ap_lang', 'ielts'],
    skipNote: '此線不必考 GRE、GMAT、LSAT 與統測；TOEIC 多為職場用，不建議拿來取代 TOEFL。'
  },
  {
    id: 'us_grad',
    label: '🏛️ 美國研究所・MBA・法學院線',
    who: '準備申請美國碩博士、頂尖 MBA 商學院或 JD 法學院',
    summary: '核心順序：先拿 C1 四技門檻（TOEFL iBT 5.0+ 或 IELTS 7.0+）→ 再依科系擇一攻克專業母語推理（一般研所考 GRE Verbal＋Analytical Writing；商學院考 GMAT Verbal＋Data Insights；法學院考 LSAT）。',
    must: ['toefl_ibt', 'gre', 'gmat'],
    optional: ['ielts', 'lsat', 'cambridge_suite', 'actfl_opi'],
    skipNote: '碩博與商法學院看的是 GRE／GMAT／LSAT，不必回頭考 SAT、ACT、學測或會考。'
  },
  {
    id: 'tw_career',
    label: '🇹🇼 台灣升學與外商職場線',
    who: '在台灣就學求職、想進外商或跨國團隊，並徹底補齊啞巴英文缺口',
    summary: '核心順序：依學齡經歷會考→統測／學測，並用 GEPT 或 TOEIC L&R 驗證聽讀；但切記加上 TOEIC S&W、IELTS 或 TOEFL iBT 補齊「說與寫」，才不會高分卻開不了口。',
    must: ['cap', 'gsat', 'toeic_lr', 'toeic_sw'],
    optional: ['gept', 'tve', 'ielts', 'toefl_ibt', 'cambridge_suite'],
    skipNote: '除非未來轉往海外學位，否則此線不必考 SAT、ACT、AP、GRE、GMAT 或 LSAT。'
  },
  {
    id: 'native_c2',
    label: '🎙️ 四技滿貫到 C2／近母語線',
    who: '不為單一學位，目標是系統性練到受過高等教育的英美母語者聽說讀寫水準',
    summary: '最扎實的黃金階梯：A2–B2 用劍橋分級或 GEPT 建立四技無短板 → C1 用 TOEFL iBT 2026 / IELTS 7.5+ 驗證學術四技 → C2 挑戰 Cambridge C2 Proficiency (CPE) 全面實證 → 閱讀邏輯借鏡 GRE Verbal＋LSAT，口語語用對標 ACTFL OPI Distinguished 與真實美語沉浸。',
    must: ['toefl_ibt', 'cambridge_suite', 'gre', 'lsat', 'actfl_opi'],
    optional: ['yle', 'gept', 'ielts', 'sat', 'ap_lang', 'gmat'],
    skipNote: '單靠任何一張考試都無法證明你是母語者；C2 之後必須把 70% 以上時間投入真實大量閱聽、辯論與寫作修稿。'
  }
];

// skills: [聽, 說, 讀, 寫]（1＝正式評量、0＝不測）
// evidence: official（官方 CEFR 對照）| estimate（本站教學估計）| none（無官方 CEFR 對照，列先備建議）
export const EXAM_ATLAS = [
  {
    id: 'yle', axis: 'proficiency', stage: 's1', stages: ['s1', 's2', 's3'],
    short: 'Cambridge YLE', name: '劍橋兒童英語（Starters / Movers / Flyers）',
    region: '國際通用', cefr: 'Pre-A1 – A2', evidence: 'official',
    skills: [1, 1, 1, 1],
    format: '分三紙：Listening、Reading & Writing、Speaking（面對面口試）。總長約 45–75 分鐘（依級數）。',
    scoring: '不設及格／不及格，每卷給 1–5 面盾牌（滿分 15 盾）；單科達 4–5 盾代表可往下一級銜接。',
    whyTake: '零基礎與兒童最友善的四技起點：沒有不及格焦慮，又能從第一天就同時養成聽、說、讀、寫四技習慣。',
    blindSpot: '專為兒童情境設計；成人零基礎可直接走本站 Pre-A1→A2 主線，到 A2 再考 A2 Key 或 GEPT 初級。',
    officialUrl: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/schools/',
    officialLabel: 'Cambridge English：Starters / Movers / Flyers 官方樣題',
    siteHref: '#stage/s1', siteLabel: '主線第 1–2 階段（Pre-A1–A1）',
    tracks: ['native_c2']
  },
  {
    id: 'toefl_young', axis: 'proficiency', stage: 's2', stages: ['s1', 's2', 's3', 's4'],
    short: 'TOEFL Primary / Junior', name: '美式青少兒托福（Primary & Junior）',
    region: '美式英語', cefr: 'Pre-A1 – B2', evidence: 'official',
    skills: [1, 1, 1, 1],
    format: 'Primary（約 8–11 歲）測聽、讀、說；Junior（約 11–15 歲）標準卷測聽力 40 分、語意文意 25 分、閱讀 50 分，另設口說與寫作卷。',
    scoring: 'ETS 官方對照 CEFR（Primary 對應 Pre-A1–A2/B1；Junior 對應 A2–B2）並提供 Lexile 藍思閱讀分級值。',
    whyTake: '想從小直接銜接純美式語音、美國中小學閱讀藍思值（Lexile）與未來 TOEFL iBT／SAT 的最佳前哨站。',
    blindSpot: '標準紙筆版僅測聽讀與文法，需加報 Speaking / Writing 才會完整檢核產出能力。',
    officialUrl: 'https://www.ets.org/toefl/test-takers/junior.html',
    officialLabel: 'ETS：TOEFL Junior 官方範例題與說明',
    siteHref: '#stage/s2', siteLabel: '主線第 2–3 階段（A1–A2）',
    tracks: ['us_undergrad']
  },
  {
    id: 'cap', axis: 'proficiency', stage: 's3', stages: ['s3'],
    short: '國中會考 CAP', name: '國中教育會考英語科',
    region: '台灣升學', cefr: '約 A2（估計）', evidence: 'estimate',
    skills: [1, 0, 1, 0],
    format: '閱讀 4 選 1（40–45 題・60 分鐘）＋聽力 3 選 1（20–30 題・25 分鐘）。',
    scoring: '加權分數＝聽力答對率×20＋閱讀答對率×80（112 年基礎 38.43、精熟 90.70），分精熟 A++–A、基礎 B++–B、待加強 C。',
    whyTake: '檢驗基礎 1,200–2,000 字、日常句構、生活圖表與慢速對話聽辨的階段體檢。',
    blindSpot: '完全不考口說與寫作；拿 A++ 不代表能流利開口或寫出完整段落，須同步練口說與短文。',
    officialUrl: 'https://cap.rcpet.edu.tw/examination.html',
    officialLabel: '心測中心：會考歷屆試題與聽力音檔',
    siteHref: '../#benchmark/cap', siteLabel: '開啟會考對標羅盤與四卷快篩',
    tracks: ['tw_career']
  },
  {
    id: 'gept', axis: 'proficiency', stage: 's3', stages: ['s3', 's4', 's5', 's6', 's7'],
    short: 'GEPT 全民英檢', name: '全民英檢（初級 → 中級 → 中高級 → 高級 → 優級）',
    region: '台灣／四技', cefr: 'A2 → C2（五級）', evidence: 'official',
    skills: [1, 1, 1, 1],
    format: '每級分初試（聽力、閱讀）與複試（寫作、口說）；中級以上含摘要、圖表寫作與口語論述。',
    scoring: 'LTTC 官方對照 CEFR：初級 A2、中級 B1、中高級 B2、高級 C1、優級 C2。',
    whyTake: '台灣最容易取得、報名費親民，且真正把聽說讀寫四技一路覆蓋到 C1／C2 的本土階梯檢定。',
    blindSpot: '國際海外申請承認度低於 TOEFL／IELTS／Cambridge；若以留學為目標，中高級後可直接轉戰國際檢定。',
    officialUrl: 'https://www.gept.org.tw/',
    officialLabel: 'LTTC：全民英檢官方參考題與分級說明',
    siteHref: '../quest/simulation.html', siteLabel: '進入英檢中級聽讀／寫作擬真模考',
    tracks: ['tw_career', 'native_c2']
  },
  {
    id: 'tve', axis: 'proficiency', stage: 's4', stages: ['s3', 's4'],
    short: '統測英文 TVE', name: '四技二專統一入學測驗共同英文',
    region: '台灣升學', cefr: 'A2–B1（估計）', evidence: 'estimate',
    skills: [0, 0, 1, 1],
    format: '100 分鐘・100 分。選擇題 42 題×2 分（字彙 10、對話 10、綜合測驗 8、閱讀 14）＋非選 16 分（填充 4、重組 6、中譯英 6）。',
    scoring: '原始分數 0–100 分，選擇題答錯不倒扣；非選採 0–4 級分評閱指標。',
    whyTake: '技高升學關鍵科目，著重職場生活對話、基礎句型重組與中譯英精準度。',
    blindSpot: '不考聽力與口說，且寫作止於單句翻譯；想具備職場真實英語力，務必銜接多益聽讀＋說寫。',
    officialUrl: 'https://www.tcte.edu.tw/index.php?mod=TVETest/down_exam4y',
    officialLabel: '技專中心：統測歷年試題與標準答案',
    siteHref: '../#benchmark/tve', siteLabel: '開啟統測對標羅盤與非選寫作練習',
    tracks: ['tw_career']
  },
  {
    id: 'gsat', axis: 'proficiency', stage: 's5', stages: ['s4', 's5'],
    short: '學測英文 GSAT', name: '大學學科能力測驗英文考科（115 課綱制）',
    region: '台灣升學', cefr: 'B1–B2（估計）', evidence: 'estimate',
    skills: [0, 0, 1, 1],
    format: '100 分鐘・100 分。選擇題 46 題 62%（詞彙、綜合、文意選填、篇章結構 5 選 4、閱讀 12）＋混合題 10%＋中譯英 8%＋作文 20%。',
    scoring: '原始分數換算 0–15 級分；作文採內容、組織、文法句構、字彙拼字四項規準評閱。',
    whyTake: '台灣高中語文素養核心檢核：詞彙量約 4,500–6,000，且混合題與兩段式看圖／論述作文很能檢驗讀寫整合力。',
    blindSpot: '大考另設獨立英聽測驗，學測本卷完全不考聽力與口說，距真實美語對話仍有極大落差。',
    officialUrl: 'https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634',
    officialLabel: '大考中心：學測歷年英文試題與答題卷',
    siteHref: '../#benchmark/gsat', siteLabel: '開啟學測對標羅盤、混合題與作文評分練',
    tracks: ['tw_career']
  },
  {
    id: 'toeic_lr', axis: 'proficiency', stage: 's4', stages: ['s4', 's5', 's6'],
    short: 'TOEIC L&R', name: '多益聽力與閱讀測驗（Listening & Reading）',
    region: '國際職場（美加英澳四口音）', cefr: 'A1 – C1', evidence: 'official',
    skills: [1, 0, 1, 0],
    format: '聽力 Part 1–4（100 題・45 分）＋閱讀 Part 5–7（100 題・75 分），共 200 題 120 分鐘。',
    scoring: '聽讀各 5–495，總分 10–990。ETS 官方 CEFR 最低門檻：A1 120+、A2 225+、B1 550+、B2 785+、C1 945+（金色證書為 860+）。',
    whyTake: '亞洲求職與外商最普及的職場聽讀門票，也是訓練快速掃讀商務電郵、公告與多口音職場聽力的好工具。',
    blindSpot: '最大陷阱：完全不考說與寫！考到 950 分仍可能開會講不出兩句完整論述，務必搭配 TOEIC S&W 或口說訓練。',
    officialUrl: 'https://www.ets.org/toeic/test-takers/prepare.html',
    officialLabel: 'ETS：TOEIC L&R 官方範例試題與考生手冊',
    siteHref: '../#benchmark/toeic', siteLabel: '開啟 TOEIC 對標羅盤與擬真模考',
    tracks: ['tw_career']
  },
  {
    id: 'toeic_sw', axis: 'proficiency', stage: 's5', stages: ['s4', 's5', 's6'],
    short: 'TOEIC S&W', name: '多益口說與寫作測驗（Speaking & Writing）',
    region: '國際職場', cefr: 'A1 – C1（不測 C2）', evidence: 'official',
    skills: [0, 1, 0, 1],
    format: '口說約 20 分鐘（11 題：朗讀、描述圖片、快問快答、依資訊應答、提出解決方案、表達意見）＋寫作約 60 分鐘（8 題：看圖造句、回信、觀點短文）。',
    scoring: '說寫各 0–200。ETS 官方 CEFR 門檻：B1 說 120／寫 120、B2 說 160／寫 150、C1 說 200／寫 200；ETS 明言此測驗不評定 C2。',
    whyTake: '與 TOEIC L&R 合體後才算完整四技職場檢定！能逼出「看懂但講不出來、寫不出專業商務電郵」的盲點。',
    blindSpot: '情境偏標準商務流程，深度思辨與高階修辭不若 TOEFL、IELTS 或 Cambridge C1/C2。',
    officialUrl: 'https://www.ets.org/toeic/test-takers/prepare.html',
    officialLabel: 'ETS：TOEIC S&W 官方指南與範例',
    siteHref: '../fluency/', siteLabel: '用聽說讀實戰練職場口說與交接',
    tracks: ['tw_career']
  },
  {
    id: 'det', axis: 'proficiency', stage: 's5', stages: ['s4', 's5', 's6', 's7'],
    short: 'Duolingo DET', name: 'Duolingo English Test（多鄰國英語測試）',
    region: '線上自適應／北美多校承認', cefr: 'B1 – C2', evidence: 'official',
    skills: [1, 1, 1, 1],
    format: '居家線上約 1 小時：45 分鐘電腦逐題自適應四技（互動聽力、互動閱讀、互動口說、字詞辨識、短寫作）＋10 分鐘送交校方的寫作與口說樣本。',
    scoring: '總分 10–160（5 分遞增）與四項分項。官方 CEFR 對照：B1 60–95、B2 100–125、C1 130–150、C2 155–160。',
    whyTake: '考費較低、48 小時出分、節奏緊湊，適合當作 B2–C1 階段頻繁自我檢核或美國大學／研所快速語言成績。',
    blindSpot: '部分頂尖系所與英國簽證仍優先要求 TOEFL iBT 或 IELTS；長篇學術聽讀耐力不如 TOEFL／CPE。',
    officialUrl: 'https://englishtest.duolingo.com/',
    officialLabel: 'Duolingo English Test 官方免費模考',
    siteHref: '#stage/s5', siteLabel: '主線第 5 階段（B2 職場與學業）',
    tracks: ['us_undergrad']
  },
  {
    id: 'toefl_ibt', axis: 'proficiency', stage: 's6', stages: ['s5', 's6', 's7'],
    short: 'TOEFL iBT（2026 新制）', name: '托福網路測驗 TOEFL iBT（2026 自適應 1–6 分制）',
    region: '美式英語黃金標準', cefr: 'A1 – C2（1.0–6.0 直對）', evidence: 'official',
    skills: [1, 1, 1, 1],
    format: '總長約 1.5 小時！讀聽採多階段自適應：Reading（約 30 分，含 Complete the Words 構詞填空、生活與學術短文）、Listening（約 29 分，含短回應、校園對話與講座）；寫說採線性：Writing（約 23 分：Build a Sentence、Write an Email、Academic Discussion）、Speaking（約 8 分：Listen & Repeat、Take an Interview）。',
    scoring: '2026 年改採直接對應 CEFR 的 1.0–6.0 級分制（0.5 遞增；四科平均四捨五入至 0.5）：B2＝4.0–4.5（約舊制 72–94）、C1＝5.0–5.5（約 95–113）、C2＝6.0（約 114–120）。2028 年 1 月前成績單雙軌並列 1–6 與舊制 0–120 參考分。',
    whyTake: '追求「美式英語四技學術流利」最核心的國際認證！2026 新制同時納入真實校園互動（電郵、面試、聽後複誦）與學術討論，最貼近赴美生活與上課實況。',
    blindSpot: '口說為人機錄音計時，缺少真人即席追問；切勿使用 2023 年前的長篇舊題本作為主要模考來源。',
    officialUrl: 'https://www.ets.org/toefl/test-takers/ibt/prepare.html',
    officialLabel: 'ETS：TOEFL iBT 2026 官方新制說明與 TestReady 免費練習',
    siteHref: '../immersion/#news', siteLabel: '搭配美語新聞與叢林連音練真實美式聽說',
    tracks: ['us_undergrad', 'us_grad', 'tw_career', 'native_c2']
  },
  {
    id: 'ielts', axis: 'proficiency', stage: 's6', stages: ['s5', 's6', 's7'],
    short: 'IELTS 雅思', name: '雅思國際英語測驗（Academic / General Training）',
    region: '國際多口音（英澳美加）', cefr: 'B1 – C2', evidence: 'official',
    skills: [1, 1, 1, 1],
    format: 'Listening（約 30 分・40 題）、Reading（60 分・40 題，含經典 T/F/NG 判讀）、Writing（60 分・Task 1 圖表或書信＋Task 2 論說文）、Speaking（11–14 分・真人考官一對一三階段訪談）。支援單科重考（One Skill Retake）。',
    scoring: '0–9.0 級分（0.5 遞增）。官方 CEFR 對照：B1＝4.0–5.0、B2＝5.5–6.5、C1＝7.0–8.0、C2＝8.5–9.0（Expert User）。',
    whyTake: '全球承認度最廣，且擁有「真人考官面對面動態口說」與高鑑別度長文論述寫作；考到 8.0–8.5 是極具公信力的近 C2 實證。',
    blindSpot: '聽力涵蓋英澳紐加多國口音，對只練美式語音的學習者是一次極佳的聽覺拓寬；寫作 7.5+ 對論證深度要求極高。',
    officialUrl: 'https://ielts.org/organisations/ielts-for-organisations/compare-ielts/ielts-and-the-cefr',
    officialLabel: 'IELTS 官方：CEFR 對照與免費官方樣題',
    siteHref: '#stage/s6', siteLabel: '主線第 6 階段（C1 精準與分寸）',
    tracks: ['us_undergrad', 'us_grad', 'tw_career', 'native_c2']
  },
  {
    id: 'cambridge_suite', axis: 'proficiency', stage: 's7', stages: ['s3', 's4', 's5', 's6', 's7'],
    short: 'Cambridge CPE（A2→C2）', name: '劍橋主流英檢（A2 Key / B1 PET / B2 FCE / C1 CAE / C2 Proficiency）',
    region: '國際終身認證', cefr: 'A2 → C2 完整五階', evidence: 'official',
    skills: [1, 1, 1, 1],
    format: '以最高階 C2 Proficiency (CPE) 為例，全長約 4 小時：Reading & Use of English（90 分・53 題，考字詞精準度、構詞、關鍵字改寫與長文精讀）、Writing（90 分・2 篇：雙文本綜合論說＋文章／書評／報告）、Listening（約 40 分・30 題高速真實語料）、Speaking（雙人 16 分・兩位考官評分）。',
    scoring: '統一 Cambridge English Scale（80–230）：A2 Key 120–150、B1 PET 140–170、B2 FCE 160–190、C1 CAE 180–210、C2 CPE 200–230（成績終身有效）。',
    whyTake: '公認全球最嚴謹的「從基礎一路直達 CEFR C2」四技認證！特別是 Use of English 與雙人互動口說，能真正逼出搭配詞、語氣分寸、句式變換與即席協商力。',
    blindSpot: '考題以英式與國際英語為主，單字與慣用語需兼顧英美差異；赴美申請仍須另備 TOEFL 或 IELTS。',
    officialUrl: 'https://www.cambridgeenglish.org/exams-and-tests/proficiency/',
    officialLabel: 'Cambridge English：C2 Proficiency (CPE) 官方格式與樣題',
    siteHref: '../#advanced', siteLabel: '進入 C1→C2 精進課程（跨文摘要與作品修訂）',
    tracks: ['tw_career', 'us_grad', 'native_c2']
  },
  {
    id: 'sat', axis: 'native_reasoning', stage: 's6', stages: ['s5', 's6'],
    short: 'Digital SAT（R&W 英文）', name: 'Digital SAT Reading and Writing（美國大學入學英文）',
    region: '美語母語本科標準', cefr: '無官方對照（建議 B2+–C1 先備）', evidence: 'none',
    skills: [0, 0, 1, 1],
    format: '兩階段自適應模組：Module 1（27 題・32 分）＋Module 2（27 題・32 分），共 54 題 64 分鐘。一題配一則 25–150 字獨立短文。四領域：Craft & Structure (28%)、Information & Ideas (26%)、Standard English Conventions (26%)、Expression of Ideas (20%)。',
    scoring: 'Reading & Writing 分項 200–800（另含 Math 200–800，總分 400–1600）。不換算 CEFR。',
    whyTake: '訓練「美式標準書面語精準規範（標點、子句邊界、修飾一致）」與「極短篇高密度實證推論（圖表＋假設驗證）」的第一道美語母語關卡！',
    blindSpot: '自 2021 年起無獨立長文寫作，也不考聽力與口說；它測的是編輯修辭與閱讀推理，不是生活溝通。',
    officialUrl: 'https://satsuite.collegeboard.org/practice/practice-tests',
    officialLabel: 'College Board：Bluebook 官方免費全真自適應模考',
    siteHref: '../#benchmark/sat', siteLabel: '開啟 SAT 對標羅盤、四卷快篩與模考',
    tracks: ['us_undergrad', 'native_c2']
  },
  {
    id: 'act', axis: 'native_reasoning', stage: 's6', stages: ['s5', 's6'],
    short: 'Enhanced ACT（英文與閱讀）', name: 'Enhanced ACT English & Reading（2025–2026 新制）',
    region: '美語母語本科標準', cefr: '無官方對照（建議 B2+–C1 先備）', evidence: 'none',
    skills: [0, 0, 1, 1],
    format: '2025–2026 新制精簡提速：English（50 題・35 分，約 42 秒/題，考語法、標點、修辭簡潔與段落銜接）＋Reading（36 題・40 分，4 組長篇文學／人文／社科／自然科學閱讀）＋選修 Writing（1 篇 40 分多視角論說文）。',
    scoring: '各科 1–36 分；核心總分由 English、Math、Reading 三科平均（Science 與 Writing 改為選修）。不換算 CEFR。',
    whyTake: '若說 Digital SAT 像「顯微鏡精讀短段落」，Enhanced ACT 則是「美語母語級整篇長文速讀與流暢修辭節奏」的絕佳試金石！',
    blindSpot: '同樣不測聽力與口說；申請美國大學時 SAT 與 ACT 擇一專攻即可，不需雙考內耗。',
    officialUrl: 'https://www.act.org/content/act/en/products-and-services/the-act.html',
    officialLabel: 'ACT 官方：Enhanced ACT 結構與免費練習題',
    siteHref: '../immersion/#magazine', siteLabel: '用英美雜誌長文工坊練長篇結構閱讀',
    tracks: ['us_undergrad']
  },
  {
    id: 'ap_lang', axis: 'native_reasoning', stage: 's6', stages: ['s6', 's7'],
    short: 'AP English Language', name: 'AP English Language & Composition（美國大學先修修辭寫作）',
    region: '美語母語寫作標竿', cefr: '無官方對照（建議 C1 先備）', evidence: 'none',
    skills: [0, 0, 1, 1],
    format: '3 小時 15 分：Section I 選擇題（45 題・60 分・45%，含 23–25 題非文學修辭閱讀＋20–22 題「像作者一樣修稿」寫作題）；Section II 三篇長文（2 小時 15 分含 15 分閱讀・55%：Synthesis 整合 6–7 來源論證、Rhetorical Analysis 修辭策略分析、Argument 立場論證）。',
    scoring: '1–5 分（5 分代表大學一年級英文寫作優異水準）。不換算 CEFR。',
    whyTake: '完美補齊 Digital SAT 沒有長文寫作的缺口！即使不正式報考，拿歷年官方免費 FRQ 題目與滿分樣文來練，是跨入「美語母語專業寫作」性價比最高的方法。',
    blindSpot: '專注非文學論說與修辭寫作，不含聽說；想深化文學意象與反諷解讀可另參考 AP English Literature。',
    officialUrl: 'https://apcentral.collegeboard.org/courses/ap-english-language-and-composition',
    officialLabel: 'College Board：AP English Language 官方歷年 FRQ 與滿分樣文',
    siteHref: '../#advanced', siteLabel: '用 C1→C2 精進課程練跨文本整合與修稿',
    tracks: ['us_undergrad', 'native_c2']
  },
  {
    id: 'gre', axis: 'native_reasoning', stage: 's7', stages: ['s6', 's7'],
    short: 'GRE（Verbal＋AW 英文）', name: 'GRE 英文（Verbal Reasoning＋Analytical Writing）',
    region: '美語母語研究所標準', cefr: '無官方對照（建議 C1–C2 先備）', evidence: 'none',
    skills: [0, 0, 1, 1],
    format: '兩大英文模組：① Analytical Writing（必考第一節・1 篇 Analyze an Issue 30 分鐘，已移除 Argument 題）；② Verbal Reasoning 兩節適性（Section 1：12 題 18 分＋Section 2：15 題 23 分＝27 題 41 分；含閱讀理解 ~50%、Text Completion ~25%、Sentence Equivalence 六選二 ~25%）。',
    scoring: 'Verbal 130–170（1 分遞增，160+ 約全球前 15%）；Analytical Writing 0–6.0（0.5 遞增，4.5–5.0+ 為優異）。不換算 CEFR。',
    whyTake: '打通「學術級精準詞彙語感（區分 10 個看似同義詞的褒貶與強度）」與「複雜多層讓步長難句＋精煉學術論證寫作」的必經試煉！',
    blindSpot: '不考聽說，且部分詞彙日常對話極少使用（如 obsequious、equivocate）；若日常聽說還卡頓，切忌拿 GRE 單字硬塞進日常聊天。',
    officialUrl: 'https://www.ets.org/gre/test-takers/general-test/prepare/powerprep.html',
    officialLabel: 'ETS：GRE POWERPREP 免費全真模考＋官方 AW 完整題庫',
    siteHref: '../#benchmark/gre', siteLabel: '開啟 GRE 對標羅盤、六選二快篩與模考',
    tracks: ['us_grad', 'native_c2']
  },
  {
    id: 'gmat', axis: 'native_reasoning', stage: 's7', stages: ['s6', 's7'],
    short: 'GMAT（Verbal＋DI 英文）', name: 'GMAT 英文（Verbal Reasoning＋Data Insights 語文推理）',
    region: '美語母語商學院標準', cefr: '無官方對照（建議 C1–C2 先備）', evidence: 'none',
    skills: [0, 0, 1, 0],
    format: 'Verbal Reasoning（23 題・45 分・逐題自適應）：僅考 Critical Reasoning 批判推理與 Reading Comprehension 商業／科普閱讀，**已全面移除 Sentence Correction 語法改錯**；完答可書籤回改最多 3 題。另有 Data Insights（20 題・45 分）含多源文本推理（MSR）。',
    scoring: 'Verbal 60–90（80–85+ 為頂尖商學院區間）；總分 205–805（含 Quant 與 Data Insights，已移除獨立作文 AWA）。不換算 CEFR。',
    whyTake: '不像 GRE 考冷僻學術單字，GMAT 英文用清楚的商務字眼考極度銳利的「因果邏輯、隱藏必要假設、替代解釋與決策盲點」——這是美式高階職場與管理層最核心的思辨英語！',
    blindSpot: '不考聽、說與自由寫作；務必遠離 2023 年前的舊版 Sentence Correction 教材。',
    officialUrl: 'https://www.mba.com/exam-prep/gmat-official-starter-kit-practice-exams-1-and-2-free',
    officialLabel: 'GMAC：GMAT Official Starter Kit 免費全真模考 1 & 2',
    siteHref: '../#benchmark/gmat', siteLabel: '開啟 GMAT 對標羅盤、批判推理快篩與模考',
    tracks: ['us_grad', 'native_c2']
  },
  {
    id: 'lsat', axis: 'native_reasoning', stage: 's8', stages: ['s7', 's8'],
    short: 'LSAT（頂尖美語邏輯閱讀）', name: 'LSAT（Logical Reasoning＋Reading Comprehension＋Argumentative Writing）',
    region: '美語母語法學院天花板', cefr: '無官方對照（建議 C2／近母語）', evidence: 'none',
    skills: [0, 0, 1, 1],
    format: '2 節計分 Logical Reasoning（各約 25 題・35 分）＋1 節計分 Reading Comprehension（約 27 題・35 分，含 3 篇單文＋1 組跨文比較）＋1 節不計分實驗題（35 分；LSAC 公告 2027 年 8 月起改內嵌）＋獨立線上 Argumentative Writing（50 分）。2024 年 8 月起已移除 Logic Games。',
    scoring: '120–180 分（170+ 為頂尖前 2–3%，連美國本土母語大學生亦須數月精訓）。不換算 CEFR。',
    whyTake: '如果你想把「美語母語級精細閱讀、限定詞敏感度（some / most / unless / only if）、隱藏邏輯漏洞與嚴密書面論證」推到人類閱讀理解的天花板，LSAT 是公認終極修煉場。',
    blindSpot: '非申請法學院者不必花錢報考正式場次，但拿官方 LawHub 免費題來做 C2+ 邏輯閱讀鍛鍊，效果勝過多數進階閱讀書。',
    officialUrl: 'https://www.lawhub.org/',
    officialLabel: 'LSAC LawHub：官方免費 LSAT 模考與寫作介面',
    siteHref: '#stage/s8', siteLabel: '主線第 8 階段（近母語精準與風格）',
    tracks: ['us_grad', 'native_c2']
  },
  {
    id: 'actfl_opi', axis: 'pragmatics', stage: 's8', stages: ['s7', 's8'],
    short: 'ACTFL OPI / OPIc', name: '美國外語教學委員會口語檢定（Superior → Distinguished）',
    region: '美國官方口語標準', cefr: 'Superior ≈ C1+/C2；Distinguished ≈ C2+', evidence: 'official',
    skills: [1, 1, 0, 0],
    format: 'OPI 為 20–30 分鐘認證考官一對一即時語音／視訊動態測頂訪談；OPIc 為電腦依背景問卷客製化出題錄音並由認證評分員評核。',
    scoring: '分 Novice → Intermediate → Advanced → Superior → Distinguished 五大階；Distinguished 明確要求文化典故、語域自由切換、即席說服與零翻譯痕跡。',
    whyTake: 'SAT、GRE、GMAT、LSAT 全都不測口說！ACTFL OPI 是美國本土最權威的口語測頂工具，能客觀檢驗你是否真正越過「流利但像外國人」的天花板。',
    blindSpot: '只測聽說互動，不測讀寫；因此必須與 Cambridge CPE／GRE／真實寫作搭配，才構成完整母語四技閉環。',
    officialUrl: 'https://www.actfl.org/assessments/postsecondary-assessments/opi',
    officialLabel: 'ACTFL 官方：OPI 口語能力分級與測評說明',
    siteHref: '../immersion/#connect', siteLabel: '用美語沉浸實驗室練語域切換與交心口說',
    tracks: ['us_grad', 'native_c2']
  }
];

export const EXAM_BY_ID = new Map(EXAM_ATLAS.map(e => [e.id, e]));

// 原創「1 題秒懂各考制題感」體驗題庫。
// 慣例：o[0] 為正解（畫面以固定種子重排）；select: 2 時 answer 為 [0, 1]（o[0] 與 o[1] 為正解），wrong 以原索引對應每個干擾選項的具體錯因。
export const EXAM_SAMPLERS = [
  {
    id: 'smp-cap', exam: 'cap', tag: '國中會考 CAP・生活公告與跨句推論',
    select: 1,
    passage: 'Sunny Pool Summer Hours:\n• Tue–Fri: 6:00 a.m.–8:00 p.m.\n• Sat–Sun: 8:00 a.m.–9:00 p.m.\n• Monday: Closed for cleaning.\nNote: Swim caps are required in all lanes. Lockers need a NT$10 coin (returned after use).',
    q: 'If Kevin wants to swim at 7:00 a.m. on Saturday, what will happen?',
    o: [
      'He will have to wait an hour because the pool opens at eight.',
      'He can walk straight into the water as long as he wears a swim cap and brings a ten-dollar coin.',
      'He will find the entire swimming pool closed all day long for its weekly deep-cleaning maintenance.'
    ],
    wrong: {
      1: '週末（Sat–Sun）開放時間是早上 8:00，早上 7:00 還沒開門（6:00 開門是平日 Tue–Fri）。',
      2: '全天休館清潔是星期一（Monday），不是星期六。'
    },
    why: '會考生活圖表題最常考「日期與時段交叉對照」：題目問 Saturday 7:00 a.m.，對應 Sat–Sun 8:00 開門，所以還要等一小時。',
    cue: '破題線索：先圈題目裡的星期（Saturday）和時間（7:00 a.m.），再回到表格鎖定正確那一列。'
  },
  {
    id: 'smp-gsat', exam: 'gsat', tag: '學測英文 GSAT・篇章結構與指代銜接',
    select: 1,
    passage: 'When nocturnal sea turtles hatch on dark beaches, they instinctively crawl toward the brightest horizon—historically, moonlight reflecting off the ocean. ___ As a result, thousands of hatchlings head inland toward parking lots instead of the sea.',
    q: '選出最適合填入空格、承接前句「天性朝向最亮地平線」並引出後句「結果爬往停車場」的句子：',
    o: [
      'Along developed coastlines, however, streetlights now outshine the moon.',
      'Marine biologists have therefore spent decades tagging adult female sea turtles across several tropical Pacific islands.',
      'For this reason, daytime beachgoers often volunteer to collect plastic bottles and fishing nets left near dunes.'
    ],
    wrong: {
      1: '標記成年海龜與後句「結果數千隻幼龜爬向停車場（head inland toward parking lots）」毫無因果連結。',
      2: '白天淨灘撿塑膠瓶跟「夜間光害誤導幼龜方向」沒有直接因果對應。'
    },
    why: '學測篇章結構 5 選 4 專考「轉折詞＋關鍵詞指代」：however 翻轉了 historically（過去月光），streetlights 直接點出後句 As a result 幼龜爬往停車場的原因。',
    cue: '破題線索：盯緊空格前後兩句的邏輯橋（historically → however；streetlights → As a result, parking lots）。'
  },
  {
    id: 'smp-toeic', exam: 'toeic_lr', tag: 'TOEIC L&R Part 7・商務電郵跨句細節',
    select: 1,
    passage: 'To: All Warehouse Staff\nFrom: H. Sato, Operations\nDate: October 12\nOur barcode scanner upgrade scheduled for October 15 has been moved to October 19 so that the weekend shipment can clear first. Temporary paper checklists will be placed at Bay 3 starting Monday morning. Please confirm your shift lead received this update by 5 p.m. today.',
    q: 'Why was the scanner upgrade rescheduled?',
    o: [
      'To let the weekend shipment finish without disruption.',
      'Because several newly purchased handheld barcode scanners had not yet arrived at Bay 3 from the vendor.',
      'Because warehouse shift leads requested additional Monday morning training sessions on temporary paper checklists.'
    ],
    wrong: {
      1: '原文完全沒說新掃描器還沒到貨，這是把無中生有的職場常識當誘答。',
      2: '紙本清單是備用措施，並沒有提到主管要求週一加開訓練課。'
    },
    why: 'TOEIC Part 7 必考同義換字（paraphrase）：原文 so that the weekend shipment can clear first 直接對應 finish without disruption。',
    cue: '破題線索：看到題幹 Why，立刻回文找 so that / because / in order to，並提防沒寫出來的「合理腦補」。'
  },
  {
    id: 'smp-toeic-sw', exam: 'toeic_sw', tag: 'TOEIC S&W・口說提出解決方案（Propose a Solution）',
    select: 1,
    passage: 'Voicemail: “Hi, this is Carla from Oakridge Events. We booked your conference room for 40 guests this Friday, and we just realized the projector is missing from our confirmation email. Also, five more people RSVP’d, so we now have 45. Could you call me back?”',
    q: '在 TOEIC Speaking 60 秒解決方案題中，哪一個回覆架構最容易拿滿分（Scale 5）？',
    o: [
      '先報身分致意、精準複述兩項需求（投影機與 45 人座位），再提出具體解方與聯絡確認方式。',
      '立刻花四十秒反覆道歉並詳細解釋公司內部行政人員為何會漏寫投影機，最後才匆忙提到應該沒問題。',
      '簡短回覆「收到留言，我們星期五現場再看看有沒有空房間和投影機，到時候見。」'
    ],
    wrong: {
      1: '花大半時間過度解釋內部疏失卻漏掉「45 人空間調整方案」，會導致任務完整度扣分。',
      2: '沒有針對兩項問題給出具體可執行的解決方案，口說長度與資訊密度嚴重不足。'
    },
    why: 'TOEIC S&W 解決方案題評分看重「辨識全部問題（2 項都點到）＋具體解方＋專業連貫語流」，不重華麗詞彙。',
    cue: '破題線索：30 秒準備期迅速寫下四個字：身分 → 複述 2 問題 → 2 解方 → 留聯絡方式。'
  },
  {
    id: 'smp-det', exam: 'det', tag: 'Duolingo DET・高頻詞彙與語境精準填空',
    select: 1,
    passage: 'Because the coastal highway floods during king tides, engineers raised the roadbed by two meters to ___ future disruptions to ambulance access.',
    q: '選出唯一同時符合文法結構與語境邏輯的動詞：',
    o: [
      'prevent',
      'provoke',
      'postpone'
    ],
    wrong: {
      1: 'provoke 是「挑起、引發」，墊高路面是要避免中斷，不是引發中斷。',
      2: 'postpone 是「延期（把預定活動改期）」，不能用於形容防範天災造成的交通中斷。'
    },
    why: 'DET 的 Fill in the Blanks 與 Interactive Reading 專測高頻學術動詞的語意方向與搭配：prevent disruptions（防範中斷）是最自然搭配。',
    cue: '破題線索：先看因為→所以（floods → raised the roadbed）的動作目的，再篩掉語意相反或搭配不合的動詞。'
  },
  {
    id: 'smp-toefl26', exam: 'toefl_ibt', tag: 'TOEFL iBT 2026 新制・Academic Discussion',
    select: 1,
    passage: 'Professor: Some cities now charge private cars to enter downtown during peak hours and use the revenue to expand bus lanes. Should mid-sized cities adopt this model?\nMaya: Yes—drivers who face no fee rarely change habits, and dedicated bus lanes quickly cut commute times for everyone else.\nDevon: Only if reliable transit exists before the fee begins; otherwise, shift workers with no bus route simply pay a regressive penalty.',
    q: '在 2026 托福學術討論題中，若你要提出「有推進力的新貢獻（new contribution）」，下列哪個開頭最切題？',
    o: [
      'Devon’s concern about shift workers is fair; cities could fund night shuttles with parking fees and grant off-peak exemptions first.',
      'I strongly agree with both Maya and Devon because urban traffic congestion is a very serious global problem and modern public transit is truly essential for every resident.',
      'In my personal opinion, private cars remain far more comfortable and convenient than buses, so mid-sized cities should widen downtown highways instead of charging drivers.'
    ],
    wrong: {
      1: '只重複兩人立場並說空泛套話（traffic is a serious problem），沒有提出新論點或具體機制，在托福學術討論中拿不到高分。',
      2: '直接推翻前提並離題談個人舒適度，沒有回應兩位同學對「收費與公車配套順序」的核心交鋒。'
    },
    why: 'TOEFL iBT Academic Discussion 看重兩點：① 精準銜接他人觀點（承認 Devon 對輪班族的擔憂）；② 提出具體且可操作的新解方（先設離峰豁免與夜間接駁）。',
    cue: '破題線索：先精簡定錨同學的關鍵限制，再用「具體條件或機制」推進討論，避開空泛模板句。'
  },
  {
    id: 'smp-ielts', exam: 'ielts', tag: 'IELTS Academic・True / False / Not Given',
    select: 1,
    passage: 'Between 2018 and 2024, coastal kelp farms in northern Norway tripled their annual harvest. Marine biologists note that the farms require no freshwater or synthetic fertilizer, though large-scale offshore moorings remain costly to maintain in winter storms.',
    q: 'Statement: “Kelp farming in northern Norway has become more profitable than salmon farming since 2018.” 請依 IELTS 規則判斷：',
    o: [
      'NOT GIVEN（文章未提及）',
      'FALSE（與文章內容矛盾）',
      'TRUE（與文章內容相符）'
    ],
    wrong: {
      1: 'FALSE 需要原文「直接否定或給出相反事實」（例如說海帶獲利低於鮭魚）；本文根本沒提到鮭魚（salmon），不能選 FALSE。',
      2: '原文只說產量增為三倍且不需淡水肥料，並提到冬季維運昂貴，完全沒有比較海帶與鮭魚的獲利能力。'
    },
    why: 'IELTS 最致命的陷阱就是把「原文沒比較的對象」誤判成 FALSE。原文未提 salmon，也未做獲利比較，因此嚴格判定為 NOT GIVEN。',
    cue: '破題線索：看到比較級（more ... than）先檢查原文是否真的出現「兩個比較對象」與「該比較維度」。'
  },
  {
    id: 'smp-cpe', exam: 'cambridge_suite', tag: 'Cambridge C2 (CPE)・Use of English 精準搭配',
    select: 1,
    passage: 'Despite three revisions, the committee’s report still failed to ___ any light on why the regional water readings diverged so sharply.',
    q: '選出唯一符合 C2 慣用搭配與語域的動詞：',
    o: [
      'shed',
      'drop',
      'pour'
    ],
    wrong: {
      1: 'drop light on 不是自然英文搭配；drop 常搭配 hints 或 charges。',
      2: 'pour 不與 light 構成「釐清、解釋」的固定搭配（英文說 pour cold water on 表示潑冷水）。'
    },
    why: 'shed / cast / throw light on something 是 C1–C2 高頻固定搭配，意為「釐清、使……明朗」。CPE 專考母語級自然搭配而非單字字面拼湊。',
    cue: '破題線索：C2 精進靠的不是孤立背字義，而是連同動詞＋名詞＋介系詞整串「語塊（collocation）」記憶。'
  },
  {
    id: 'smp-sat', exam: 'sat', tag: 'Digital SAT R&W・Information & Ideas 證據支持',
    select: 1,
    passage: 'Archaeologist Dr. Elena Vance hypothesizes that the highland settlement of Korva abandoned bronze toolmaking not because tin became scarce, but because iron ore lay directly beneath the village’s own quarry.',
    q: 'Which finding, if true, would most directly support Dr. Vance’s hypothesis?',
    o: [
      'Korva’s workshops contain ample unused imported tin alongside early locally smelted iron tools.',
      'Neighboring lowland settlements continued trading ornate bronze vessels with distant coastal merchants for two full centuries after Korva’s transition.',
      'Metallurgical tests indicate that earlier bronze blades recovered from Korva’s older strata held a sharper cutting edge than the village’s earliest iron knives.'
    ],
    wrong: {
      1: '鄰近低地村莊仍繼續交易青銅飾品，無法直接證明 Korva 本身「不是因為缺錫」且「就地取材採鐵」。',
      2: '青銅比早期鐵器更鋒利反而讓「為何放棄青銅」更難解釋，沒有直接支持 Vance 的「不缺錫＋就地取鐵」假設。'
    },
    why: '假設包含兩半：「不是缺錫」＋「就地取鐵」。選項 A 同時給出「未使用的進口錫錠（不缺錫）」與「本地冶煉的早期鐵器（就地取鐵）」，精準雙重支持。',
    cue: '破題線索：SAT 證據題先拆解假設的「not A, but B」兩個條件，正解通常同時呼應關鍵轉折。'
  },
  {
    id: 'smp-act', exam: 'act', tag: 'Enhanced ACT English・美式修辭簡潔與標點',
    select: 1,
    passage: 'Although the botanical garden closes its glasshouse at dusk, ___ remain open until nine for evening walkers.',
    q: '選出最符合美式標準書面語（句界與簡潔原則）的填空：',
    o: [
      'the outer trails',
      'however, the outer trails',
      'and the outer trails'
    ],
    wrong: {
      1: '句首已有從屬連接詞 Although，主句前再加 however 會造成雙重轉折語法錯誤（中文「雖然……但是……」常見母語干擾！）。',
      2: 'Although 引導的是從屬子句，後面應直接接獨立主句，不能再加對等連接詞 and。'
    },
    why: '英文一個句子裡不能同時出現 Although 與 but/however/and 連接同一個主句；逗號後直接接主詞 the outer trails 即可構成簡潔正確的複句。',
    cue: '破題線索：看到句首 Although / Because，立刻在逗號後找「直接出現的主詞」，排除 but / however / so / and。'
  },
  {
    id: 'smp-ap', exam: 'ap_lang', tag: 'AP English Language・Rhetorical Analysis 修辭策略',
    select: 1,
    passage: 'In addressing a skeptical town council, the librarian opens not with budget tables, but with a brief memory of three retired mechanics who learned to read blueprints at the branch’s evening table—before calmly noting that keeping those tables lit costs less than repainting two crosswalks.',
    q: '這位圖書館員開頭段落最主要運用的修辭組合是什麼？',
    o: [
      '先以具體在地人物建立情感共鳴，再以日常市政成本對比降低財務抗拒。',
      '先以大量歷史預算報表與統計模型展現權威，再嚴厲批評鎮議會過度短視並施壓讓步。',
      '先坦承圖書館夜間營運經費確實難以負荷，藉此博取議員同情並號召鎮民募款支應。'
    ],
    wrong: {
      1: '原文明確寫 opens NOT with budget tables，且語氣是 calmly noting，並非嚴厲指責。',
      2: '她用「比漆兩條斑馬線還便宜」證明成本極低，不是承認經費過高，也沒有呼籲樂捐。'
    },
    why: 'AP English Language 訓練讀者看穿「作者為什麼這樣排順序、選這個意象」：面對懷疑的議會，先講在地人的真實改變，再把抽象預算換算成具體有感的斑馬線成本。',
    cue: '破題線索：修辭分析永遠同時問三件事——「對誰說（audience）」「怎麼排順序（structure）」「達成什麼心理效果（effect）」。'
  },
  {
    id: 'smp-gre-se', exam: 'gre', tag: 'GRE Verbal・Sentence Equivalence（六選二）',
    select: 2,
    passage: 'Far from being the ___ critic his early reviews suggested, the composer proved remarkably generous toward younger musicians experimenting with styles he personally disliked.',
    q: '選出兩個填入空格後能使全句語意相同且符合上下文反差的單字（兩個都對才算對）：',
    o: [
      'captious',
      'censorious',
      'magnanimous',
      'reticent',
      'deferential',
      'ebullient'
    ],
    wrong: {
      2: 'magnanimous 意為「寬宏大量的」，與後文 remarkably generous 同向，違反 Far from being（遠非……）的反差邏輯。',
      3: 'reticent 意為「沈默寡言的」，和「寬容 vs 苛刻」無關。',
      4: 'deferential 意為「恭敬順從的」，與嚴厲評論者語意不合。',
      5: 'ebullient 意為「熱情洋溢的」，無法與 generous 構成反差，也找不到同義配對。'
    },
    why: 'Far from being（遠非如此）要求空格與後文 remarkably generous 相反，意為「愛吹毛求疵的、苛刻批評的」。captious 與 censorious 構成精準 GRE 同義配對。',
    cue: '破題線索：GRE 六選二先由反差訊號詞（Far from）鎖定語意方向，再找「放入句中能讓整句意思一致」的一對字。'
  },
  {
    id: 'smp-gre-aw', exam: 'gre', tag: 'GRE Analytical Writing・Analyze an Issue 論證架構',
    select: 1,
    passage: 'Issue Prompt: “Universities should require every student to take a variety of courses outside their major field of study.”',
    q: '在 30 分鐘 GRE Issue 寫作中，哪一種立場架構最容易展現高分（5.0–6.0）的細膩思辨力？',
    o: [
      '明確支持跨領域必修，並讓步討論學分排擠風險，提出高年級選修與專題結合的配套。',
      '全文五段完全站在單一立場，強調跨領域課程百利而無一害，刻意略過任何反面限制或專業深度壓力，以免削弱主張氣勢。',
      '前兩段詳細說明為什麼應該全面必修，後兩段同樣用力論證為什麼不該規定，最後結尾寫「雙方皆有道理，由學生各自斟酌」。'
    ],
    wrong: {
      1: '單向一面倒、無視顯而易見的反例（如工程／醫學等高密度學程的學分壓力），容易被評為思辨扁平，停在 3.5–4.0。',
      2: '騎牆派缺乏清晰主線立場（thesis），GRE 評分規準明言必須採取清晰立場並有力推演，不能兩邊各打五十大板。'
    },
    why: '高階美式論說文（GRE AW / AP / 大學論文）的黃金結構是「清晰立場＋誠實讓步（concession）＋界定條件（qualification）」，而非盲目絕對或搖擺不定。',
    cue: '破題線索：最高分論證永遠有清楚立場，同時能替反方說出最強的擔憂，再展示你的主張如何妥善回應它。'
  },
  {
    id: 'smp-gmat', exam: 'gmat', tag: 'GMAT Verbal・Critical Reasoning 削弱論證',
    select: 1,
    passage: 'A coffee chain replaced paper loyalty punch cards with a mobile app last year. Afterward, average spending per loyalty member rose by 18%. Executives concluded that the app’s digital reminders caused members to buy more coffee.',
    q: 'Which of the following, if true, most seriously weakens the executives’ conclusion?',
    o: [
      'Only heavy spenders downloaded the app, while casual punch-card customers dropped out of the program.',
      'Over twelve months, developing and operating the mobile loyalty application cost substantially less than printing and replacing paper punch cards.',
      'Several competing regional coffee chains introduced comparable mobile loyalty applications two years earlier and reported mixed customer satisfaction ratings.'
    ],
    wrong: {
      1: '成本較低談的是營運支出，與「App 提醒是否導致會員消費增加 18%」的因果推論無關。',
      2: '競爭對手兩年前的結果褒貶不一，無法直接解釋這家連鎖店去年為何出現平均消費上升 18%。'
    },
    why: '典型商業數據陷阱「母體成分改變（自選擇偏差）」：當低消費散客退出、只剩高消費鐵粉留下，即使沒有任何人多買一杯咖啡，會員「平均消費」也會自動上升！',
    cue: '破題線索：GMAT 看到「平均值上升／比率變化」，立刻檢查分母（群體組成）是否在政策前後被悄悄換掉了。'
  },
  {
    id: 'smp-lsat', exam: 'lsat', tag: 'LSAT Logical Reasoning・必要假設（Necessary Assumption）',
    select: 1,
    passage: 'Editorial: Any municipal software contract funded by taxpayers should be open to public code inspection. Since the city’s new traffic-light timing system is a proprietary package whose source code cannot be inspected, the city should not renew the contract.',
    q: 'Which one of the following is an assumption required by the editorial’s argument?',
    o: [
      'The city’s traffic-light timing contract is funded at least in part by taxpayers.',
      'Proprietary software always contains more security errors than open-source software.',
      'Most residents possess the technical training needed to read traffic-light source code.'
    ],
    wrong: {
      1: '社論完全沒談哪種軟體錯誤較多，這過度加強了論證，並非推論成立「必需」的前提。',
      2: '原則只要求「應開放給公眾檢視（open to inspection）」，不要求「大多數居民親自看得懂程式碼」。'
    },
    why: 'LSAT 經典橋接漏洞：前提 1 規範的是「納稅人出資的軟體合約」，前提 2 談「新號誌系統無法公開程式碼」，中間漏掉關鍵連結——「該合約確實是由納稅人出資的」。若否定 A（完全非納稅人出資），整個結論立刻崩塌！',
    cue: '破題線索：LSAT 必要假設可用「否定測試（Negation Test）」驗證：把選項取否定，若原論證瞬間倒塌，就是正解。'
  },
  {
    id: 'smp-opi', exam: 'actfl_opi', tag: 'ACTFL OPI Distinguished・跨文化高難度語域與外交婉拒',
    select: 1,
    passage: 'Role-play Scenario: A long-standing overseas partner asks your company to bypass an internal safety audit so a joint product can launch before a holiday trade show. Respond diplomatically while holding a firm boundary.',
    q: '在 ACTFL OPI Superior→Distinguished 口語測評中，哪一段即席回應最能展現「堅定立場＋維護長期關係＋語域分寸」？',
    o: [
      'I share your urgency around the trade show, and our safety audit isn’t something we can waive; let’s see how we can run it in parallel so we protect both the launch and our customers.',
      'No way, bypassing our safety audit is completely illegal and unethical, so please stop asking us to break our own rules just to make extra holiday sales.',
      'Okay, I understand you are really excited about the trade show, so maybe we can just skip half of the safety checklist this time and promise to finish it next month.'
    ],
    wrong: {
      1: '雖然守住底線，但用道德訓斥語氣（illegal / unethical / stop asking）正面衝突，會直接破壞長期商業夥伴關係，語用分寸扣分。',
      2: '直接放棄題目明確要求守住的「firm boundary（安全底線）」，未完成溝通任務。'
    },
    why: 'ACTFL Distinguished 級口語考的正是「在壓力下不翻譯、不失態」：先對齊共同目標（urgency around the trade show）、堅定陳述不可退讓的原則（isn’t something we can waive），再馬上轉入解方（run it in parallel）。',
    cue: '破題線索：高情商立界線三段式——同理目標 → 清楚邊界（不指責人）→ 提出雙贏替代方案。'
  }
];

// 美語母語四大高階推理考試（SAT / GRE / GMAT / LSAT）共通 Step-0 解題心法教學課
export const NATIVE_REASONING_PLAYBOOK = {
  intro: 'SAT、GRE、GMAT、LSAT 雖然面向大學、研所、商學院與法學院，底層考的卻是同一套「美國受高等教育母語者的精細閱讀與論證思維」。先把這 4 招共通底層心法練成反射，跨考任何一科都能直接遷移！',
  steps: [
    {
      n: '01',
      title: '拆解論證三層骨幹（Claim・Premise・Assumption）',
      sharedBy: 'SAT・GRE・GMAT・LSAT 必考',
      teach: '讀任何一段論述，先不要背細節，立刻用一句話標出：① 作者最後想推銷的結論（Claim，常藏在 therefore / thus / should 之後）；② 支持它的事實前提（Premise）；③ 前提和結論之間「沒明說卻必須成立的隱形橋樑（Assumption）」。',
      example: '例：前提「加入讀書會的學生分數較高」→ 結論「讀書會提升了分數」→ 隱形橋樑：「這些學生加入前原本程度並沒有比別人高」。'
    },
    {
      n: '02',
      title: '限定詞與邏輯範圍雷達（Scope & Quantifier Radar）',
      sharedBy: 'GRE・GMAT・LSAT 殺手級考點',
      teach: '高階推理題 70% 的錯誤選項都死在「範圍偷換」：把原文的 some / may / often 偷換成 all / must / always；或把「A only if B（必要條件）」誤讀成「If B then A（充分條件）」。',
      example: '口訣：看到極端詞（only / never / guarantees / exclusively）立刻拉警報；看到 unless 就先改寫成 if not 再讀！'
    },
    {
      n: '03',
      title: '因果歸因與分母陷阱（Causation & Denominator Audit）',
      sharedBy: 'SAT 圖表・GMAT CR・GRE 閱讀核心',
      teach: '看到「A 政策之後 B 數字上升／下降」，大腦自動閃出三個反問：① 同期有沒有別的外部變因？② 會不會是反向因果（B 造成 A）？③ 平均數或百分比的分母（群體組成）是不是悄悄換人了？',
      example: '例：換 App 後會員平均消費升 18%，若低消費散客全退出了，即使沒人多買一杯咖啡，平均值也會暴衝！'
    },
    {
      n: '04',
      title: '讓步結構與語氣刻度（Concession & Tone Calibration）',
      sharedBy: 'Digital SAT・AP Lang・GRE 填空＆閱讀',
      teach: '母語高階寫作極少非黑即白，常先用 While / Granted / Although 禮貌承認對方有道理，再在主句用 yet / nonetheless / fails to 轉出真正主張。GRE 填空 80% 靠抓出「同向順接 vs 反向轉折」就能鎖定空格正負極！',
      example: '口訣：讀讓步句時，真正代表作者立場的永遠是「逗號後面那個轉折主句」，而非前面先讓步的那半句。'
    }
  ],
  compare: [
    { exam: 'Digital SAT R&W', vocab: '中高（語境詞義）', textLen: '極短（一題 25–150 字）', coreFocus: '標準標點句界＋短文證據支持與圖表核對', order: '第 1 站：B2+–C1 必練基石' },
    { exam: 'GRE Verbal + AW', vocab: '最高（精細近義辨析）', textLen: '短～中（多層讓步長難句）', coreFocus: '雙空三空語意反差、六選二配對、30 分 Issue 論證寫作', order: '第 2 站：C1 攻克學術詞彙與張力' },
    { exam: 'GMAT Verbal + DI', vocab: '中（商務與科普清晰字）', textLen: '短論證 CR＋中篇商業 RC', coreFocus: '無語法改錯！純考因果漏洞、必要假設、商業數據決策', order: '第 2 站（商管）：C1 攻克商業思辨' },
    { exam: 'LSAT LR + RC', vocab: '中高（高密度精準概念詞）', textLen: '密集邏輯段落＋雙文比較', coreFocus: '人類閱讀邏輯天花板：條件邏輯、必要／充分假設、嚴密推論', order: '第 3 站（測頂）：C2／近母語終極磨刀石' }
  ]
};

export const EXAM_MYTHS = [
  {
    myth: '迷思 1：把 SAT / GRE / GMAT 當成「進階版多益」來學英文',
    truth: '多益、托福、雅思、劍橋是「語言能力考試」；SAT、ACT、GRE、GMAT、LSAT 是考美國本土母語者的「邏輯與修辭推理考試」。基礎不到 B2–C1 就刷 GRE，只會把 80% 精力耗在查冷僻字，既練不到口說聽力，也學不到推理。'
  },
  {
    myth: '迷思 2：考到 TOEIC 900+ 或學測 15 級分，就代表英文很好',
    truth: '會考、統測、學測、TOEIC L&R、SAT、GMAT 全都不考口說（多數也不考真實長篇聽力或寫作）。想走到真正的聽說讀寫四技平衡，B1 之後一定要把「開口輸出、盲聽連音、獨立修稿」納入評量。'
  },
  {
    myth: '迷思 3：想要練到母語水準，所以 19 種考試全部都要去考',
    truth: '完全不必！依目標精選 2–4 個里程碑即可（例如留美大學：TOEFL＋SAT；留美研所：TOEFL＋GRE/GMAT；純實力四技驗證：劍橋 B2→C1→C2 搭配 ACTFL OPI 與真實美語沉浸）。'
  },
  {
    myth: '迷思 4：還在用 2023 年前的舊攻略準備 2026 新制考試',
    truth: '2024–2026 四大主流考試都已大幅改制：TOEFL iBT 2026 改為 1–6 分制與讀聽自適應、GMAT 移除 Sentence Correction 與 AWA、LSAT 移除 Logic Games、Enhanced ACT 縮短英文與閱讀題數。務必以 2026 官方免費樣題為準。'
  },
  {
    myth: '迷思 5：只要考過 C2 檢定或 GRE V165，就能自然聽懂美劇與母語聊天',
    truth: 'CEFR 官方明言 C2 不等於母語者。紙筆高分者常在「美式叢林連音（gonna / whadja / Flap-T）」、「文化幽默與反諷」和「低語域口語切換」卡關——這正是最後一哩需要真實美語沉浸的原因。'
  }
];

export const BEYOND_EXAMS_CHECKLIST = [
  { skill: '聽', title: '無字幕跟上真實美語語速與連音', detail: '能聽懂 NPR 訪談、美劇喜劇雙關、多人快速插話與美英澳印等常見口音，不靠逐字翻譯就能感受語氣反諷與言外之意。', href: '../immersion/#drama' },
  { skill: '說', title: '即席切換語域、接住幽默並安撫衝突', detail: '同一件事能對十歲孩子、專業主管與摯友用三種自然語氣說明；能即席致詞、替反方說出最強論點再有分寸地回應。', href: '../immersion/#connect' },
  { skill: '讀', title: '精讀深度長文與原著並辨認作者聲音', detail: '閱讀 The New Yorker、The Atlantic、Aeon 或當代小說時，能抓出修辭節奏、隱藏假設、文化典故與人物沒說出口的潛台詞。', href: '../immersion/#magazine' },
  { skill: '寫', title: '獨立修稿到不需母語者代改', detail: '寫出簡潔、具體、有節奏感的專業郵件、評論或提案；能自己刪去空洞套話、調整確定程度（honest hedging）並保有個人風格。', href: '../#advanced' }
];
