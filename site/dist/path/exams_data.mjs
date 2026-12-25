// 考試對照：19 項考試的規格與盲點、5 條目標路線、10 題題型體驗（對標頁沒有的考試）、4 個推理解題觀念。
// 官方規格查核日期：2026-12-24。所有題感體驗題均為本站原創，僅供辨識題型，不換算正式分數。

export const ATLAS_CHECKED_AT = '2026-12-24';

export const GOAL_TRACKS = [
  {
    id: 'all',
    label: '全部 19 項',
    summary: '你不需要把這 19 種考試全考完。依目標挑 2 到 4 個就好。',
    must: ['toefl_ibt', 'cambridge_suite', 'sat', 'gre', 'gmat', 'lsat'],
    optional: ['yle', 'toefl_young', 'gept', 'cap', 'tve', 'gsat', 'toeic_lr', 'toeic_sw', 'det', 'ielts', 'act', 'ap_lang', 'actfl_opi'],
    skipNote: '選上面任一條路線，就會只留下相關的考試。'
  },
  {
    id: 'us_undergrad',
    label: '美國大學本科線',
    summary: '核心順序：先打穩 B2–C1 四技語言底氣（TOEFL iBT 新制或 DET）→ 再攻克美語母語本科入學考（Digital SAT 或 Enhanced ACT 擇一）→ 有餘力用 AP English Language 拉高美式修辭與論證寫作。',
    must: ['toefl_ibt', 'sat'],
    optional: ['toefl_young', 'det', 'act', 'ap_lang', 'ielts'],
    skipNote: '此線不必考 GRE、GMAT、LSAT 與統測；TOEIC 多為職場用，不建議拿來取代 TOEFL。'
  },
  {
    id: 'us_grad',
    label: '美國研究所・MBA・法學院線',
    summary: '核心順序：先拿 C1 四技門檻（TOEFL iBT 5.0+ 或 IELTS 7.0+）→ 再依科系擇一攻克專業母語推理（一般研所考 GRE Verbal＋Analytical Writing；商學院考 GMAT Verbal＋Data Insights；法學院考 LSAT）。',
    must: ['toefl_ibt', 'gre', 'gmat'],
    optional: ['ielts', 'lsat', 'cambridge_suite', 'actfl_opi'],
    skipNote: '碩博與商法學院看的是 GRE／GMAT／LSAT，不必回頭考 SAT、ACT、學測或會考。'
  },
  {
    id: 'tw_career',
    label: '台灣升學與外商職場線',
    summary: '核心順序：依學齡經歷會考→統測／學測，並用 GEPT 或 TOEIC L&R 驗證聽讀；但切記加上 TOEIC S&W、IELTS 或 TOEFL iBT 補齊「說與寫」，才不會高分卻開不了口。',
    must: ['cap', 'gsat', 'toeic_lr', 'toeic_sw'],
    optional: ['gept', 'tve', 'ielts', 'toefl_ibt', 'cambridge_suite'],
    skipNote: '除非未來轉往海外學位，否則此線不必考 SAT、ACT、AP、GRE、GMAT 或 LSAT。'
  },
  {
    id: 'native_c2',
    label: '四技滿貫到 C2／近母語線',
    summary: '最扎實的黃金階梯：A2–B2 用劍橋分級或 GEPT 建立四技無短板 → C1 用 TOEFL iBT 2026 / IELTS 7.5+ 驗證學術四技 → C2 挑戰 Cambridge C2 Proficiency (CPE) 全面實證 → 閱讀邏輯借鏡 GRE Verbal＋LSAT，口語語用對標 ACTFL OPI Distinguished 與真實美語沉浸。',
    must: ['toefl_ibt', 'cambridge_suite', 'gre', 'lsat', 'actfl_opi'],
    optional: ['yle', 'gept', 'ielts', 'sat', 'ap_lang', 'gmat'],
    skipNote: '單靠任何一張考試都無法證明你是母語者；C2 之後要把大部分時間放在真實閱聽、辯論與寫作修稿。'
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
      sharedBy: 'GRE・GMAT・LSAT',
      teach: '高階推理題的錯誤選項常用「範圍偷換」：把原文的 some / may / often 偷換成 all / must / always；或把「A only if B（必要條件）」誤讀成「If B then A（充分條件）」。',
      example: '口訣：看到極端詞（only / never / guarantees / exclusively）立刻拉警報；看到 unless 就先改寫成 if not 再讀！'
    },
    {
      n: '03',
      title: '因果歸因與分母陷阱（Causation & Denominator Audit）',
      sharedBy: 'SAT 圖表・GMAT CR・GRE 閱讀核心',
      teach: '看到「A 政策之後 B 數字上升／下降」，大腦自動閃出三個反問：① 同期有沒有別的外部變因？② 會不會是反向因果（B 造成 A）？③ 平均數或百分比的分母（群體組成）是不是悄悄換人了？',
      example: '例：換 App 後會員平均消費升 18%，若低消費散客全退出了，即使沒人多買一杯咖啡，平均值也會上升。'
    },
    {
      n: '04',
      title: '讓步結構與語氣刻度（Concession & Tone Calibration）',
      sharedBy: 'Digital SAT・AP Lang・GRE 填空＆閱讀',
      teach: '母語高階寫作極少非黑即白，常先用 While / Granted / Although 禮貌承認對方有道理，再在主句用 yet / nonetheless / fails to 轉出真正主張。GRE 填空先抓「同向順接或反向轉折」，就能判斷空格該填正面還是負面。',
      example: '口訣：讀讓步句時，真正代表作者立場的永遠是「逗號後面那個轉折主句」，而非前面先讓步的那半句。'
    }
  ]
};
