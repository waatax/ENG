// 學測／統測非選擇題：官方規準摘要、原創練習題、作文評分練習範文。
// 片段比對語法：空白分隔字詞；「/」分隔可替換的單字；整個字詞用括號包起來表示可省略；「...」表示中間可隔 0–4 個字。
// 比對前會轉小寫、去標點、連字號改成空白，所以 short-term 寫成 short term。

export const WRITING_CHECKED_AT = '2026-11-30';

export const WRITING_SOURCES = {
  gsat: [
    {label: '大考中心：115 學測英文非選擇題評分原則說明', url: 'https://www.ceec.edu.tw/xcepaper/cont?xsmsid=0J066588036013658199&qperoid=0Q105359543716106563&sid=0Q111569514236767793'},
    {label: '大考中心：111 學測英文非選擇題評分原則（PDF，含各等級分數）', url: 'https://www.ceec.edu.tw/files/file_pool/1/0m052625764308732923/02-111%E5%AD%B8%E6%B8%AC%E8%8B%B1%E6%96%87%E9%9D%9E%E9%81%B8%E6%93%87%E9%A1%8C%E8%A9%95%E5%88%86%E5%8E%9F%E5%89%87.pdf'}
  ],
  tve: [
    {label: '技專中心：115 學年度試題（共同科目英文）', url: 'https://web1.tcte.edu.tw/EXAM/115_4y'},
    {label: '技專中心：非選擇題專區（評閱指標、作答規定）', url: 'https://www.tcte.edu.tw/index.php?mod=TVETest%2Fdesel'}
  ]
};

// ── 學測：官方規則 ──
export const GSAT_RULES = {
  structure: '非選擇題 34 分：混合題的非選擇部分 6 分、中譯英 2 題各 4 分、英文作文 20 分。',
  translation: [
    '每題 4 分；每個錯誤扣 0.5 分，各部分獨立，扣完為止。',
    '相同的拼字或文法錯誤只扣一次。',
    '句首沒大寫、標點不妥，各扣 0.5 分，只扣一次。',
    '閱卷依每句的「標的詞彙與句構」評閱，參考答案會列出可接受的說法。'
  ],
  essay: [
    '採整體式評分：閱卷委員讀完全文先決定一個整數分數，再用內容、組織、文法句構、字彙拼字四項指標檢驗分數是否合宜（115 年說明）。',
    '未分段扣 1 分；字數明顯不足扣 1 分；兩者同時發生不重複扣。寫多段不扣分。',
    '空白、完全文不對題或離題、完全抄襲、文句完全錯誤或文字不足成句，給 0 分。',
    '題目要求兩段、文長至少 120 個單詞，每段有指定任務；要拿高分，各段任務都要完整回應。'
  ],
  levelNote: '等級文字依 115 年表一。各等級的分數（優 5–4、可 3、差 2–1、劣 0）與總分級距依 111 年評分原則；115 年表一只列等級文字，沒有列分數。'
};

// 115 學測英文非選擇題評分原則 表一（等級文字）
export const ESSAY_DIMS = [
  {id: 'content', label: '內容', levels: [
    '主題（句）清楚切題，並有具體、完整的相關細節支持。',
    '主題不夠清楚或突顯，部分相關敘述發展不全。',
    '主題不明，大部分相關敘述發展不全或與主題無關。',
    '幾乎沒有內容或文意難辨。'
  ]},
  {id: 'organization', label: '組織', levels: [
    '重點分明，有開頭、發展、結尾，前後連貫，轉承語使用得當。',
    '重點安排不妥，前後發展比例與轉承語使用欠妥。',
    '重點不明、前後連貫性差。',
    '毫無重點、前後不連貫。'
  ]},
  {id: 'grammar', label: '文法句構', levels: [
    '文法、格式、標點幾乎無誤，文句結構富變化。',
    '文法、格式、標點偶有錯誤，但不影響文意表達。',
    '文法、格式、標點錯誤多，明顯影響文意表達。',
    '文法、格式、標點幾乎全錯，嚴重影響文意表達。'
  ]},
  {id: 'vocab', label: '字彙拼字', levels: [
    '用字精確、得宜，拼字、大小寫幾乎無誤。',
    '字詞單調、重複，用字偶有不當，拼字、大小寫偶有錯誤，但不影響文意表達。',
    '用字、拼字、大小寫錯誤多，明顯影響文意表達。',
    '用字、拼字幾乎全錯，嚴重影響文意表達。'
  ]}
];
export const ZERO_CASES = '空白、完全文不對題或離題、完全抄襲、文句完全錯誤或文字不足成句';
// 每項分數對應的等級：5–4 優、3 可、2–1 差、0 劣
export const DIM_LEVEL = score => score >= 4 ? 0 : score === 3 ? 1 : score >= 1 ? 2 : 3;
export const DIM_LEVEL_NAMES = ['優（5–4）', '可（3）', '差（2–1）', '劣（0）'];
export const ESSAY_BANDS = [
  {min: 19, label: '特優', range: '19–20'},
  {min: 15, label: '優', range: '15–18'},
  {min: 10, label: '可', range: '10–14'},
  {min: 5, label: '差', range: '5–9'},
  {min: 0, label: '劣', range: '0–4'}
];

// ── 統測：官方規則（104 起適用的評閱指標；115 試題本配分）──
export const TVE_RULES = {
  structure: '非選擇題 16 分：填充 1 題（2 格，每格 2 分）、句子重組 1 題 6 分、中譯英 1 題 6 分。',
  process: '閱卷委員依評閱指標給 0–4 級分，閱卷後再轉換為配分；轉換對照沒有公布，本站只顯示級分（填充另依「每格 2 分」顯示分數）。',
  answerSheet: '非選擇題要用黑色墨水的筆，寫在答案卷指定範圍內，超出範圍無法掃描的部分不計分。請勿抄題。'
};
export const TVE_BANDS = {
  fill: [
    [4, '兩格都正確。'],
    [3, '一格正確，另一格部分正確。'],
    [2, '只有一格正確，或兩格都部分正確。'],
    [1, '一格錯誤，另一格部分正確。'],
    [0, '空白、文字零碎形同未答、只抄題目、內容完全錯誤。']
  ],
  translation: [
    [4, '充分表達原意，句子結構與連貫性很好，文法、標點、用字幾乎沒有錯。'],
    [3, '適切表達原意，結構大致得當，少數錯誤不妨礙理解。'],
    [2, '只表達部分原意，句子結構不良或有誤，大多難以理解。'],
    [1, '無法表達原意，句子沒有結構，錯誤甚多。'],
    [0, '空白、文字瑣碎形同未答、只抄題目、內容完全離題或錯誤。']
  ],
  order: [
    [4, '完全正確。'],
    [3, '句子結構完全正確，只有少數錯誤。'],
    [2, '結構大致正確，但標點、大小寫、拼字有失當之處。'],
    [1, '結構部分正確，標點、大小寫、拼字錯誤甚多。'],
    [0, '空白、文字瑣碎形同未答、只抄題目、內容完全離題或錯誤。']
  ]
};

// ── 學測中譯英（6 組主題句對）──
export const GSAT_TRANSLATION = [
  {id: 'gt1', theme: '手機與睡眠', zh: '許多青少年習慣睡前滑手機，卻沒有意識到這會影響睡眠品質。',
    focus: '習慣做某事：be used to + V-ing／have the habit of + V-ing；沒有意識到：be not aware that…／without realizing…',
    units: [
      {zh: '許多青少年', accept: ['many/most teenagers/teens/adolescents/youngsters/youths', 'many young people', 'a lot of teenagers/teens/adolescents/youngsters/youths', 'lots/plenty of teenagers/teens/adolescents/youngsters/youths', 'a lot of young people', 'lots/plenty of young people', 'a large/great number of teenagers/teens/adolescents/youngsters/youths', 'a large/great number of young people']},
      {zh: '習慣', accept: ["am/is/are/was/were/be/been/get/got/getting/become/became/grown/they're used to", 'accustomed to', 'habit/habits of', 'make/makes/made it a habit', 'habitually', 'tend to', 'usually/often/always/regularly/routinely']},
      {zh: '睡前', accept: ['before (going) (to) bed/bedtime/sleeping/sleep', 'before (they) go/get to bed/sleep', 'before (they) sleep', 'before (they) fall/falling asleep', 'at bedtime']},
      {zh: '滑手機', accept: ['scroll/scrolling/swipe/swiping ... phones/phone/smartphones/smartphone/cellphones/cellphone', 'use/using/check/checking ... phones/phone/smartphones/smartphone/cellphones/cellphone', 'look/looking at ... phones/phone/smartphones/smartphone/cellphones/cellphone', 'play/playing with (their/the) (mobile/cell) phones/phone/smartphones/smartphone', 'on (their/the) (mobile/cell) phones/phone/smartphones/smartphone/cellphones/cellphone']},
      {zh: '沒有意識到', accept: ['not aware/conscious', "aren't/isn't/weren't aware/conscious", 'unaware', 'not (even) realize/realise/realizing/realising', "don't/didn't/doesn't/never (even) realize/realise", 'without realizing/realising/knowing/noticing', 'without being aware/conscious', 'fail/failing to realize/realise/notice']},
      {zh: '影響睡眠品質', accept: ['affect/affects/affecting/influence/influences/harm/harms/hurt/hurts/damage/damages/lower/lowers/reduce/reduces/worsen/worsens/ruin/ruins ... sleep quality', 'affect/affects/affecting/influence/influences/harm/harms/hurt/hurts/damage/damages/lower/lowers/reduce/reduces/worsen/worsens/ruin/ruins ... quality of (their) sleep', 'effect/impact on (their) sleep/sleeping', 'poor/bad/worse/lower sleep quality']}
    ],
    refs: ['Many teenagers are used to scrolling through their phones before going to bed, but they are not aware that this can affect the quality of their sleep.',
      'Many teens have the habit of using their phones before bed without realizing that it affects their sleep quality.'],
    tip: 'be used to 後面接 V-ing（are used to scrolling），不是原形；used to + 原形是「以前常常」，意思不同。affect 是動詞、effect 是名詞。',
    traps: [
      {re: "\\b(?:am|is|are|be|get|got) used to (?!\\w+ing\\b)\\w+", msg: 'be used to 後面要接 V-ing（are used to scrolling）。'},
      {re: "\\bthis (?:affect|influence|harm|hurt)\\b", msg: 'this 是單數，現在式動詞要加 s（this affects），或寫 this can affect。'}
    ]},
  {id: 'gt2', theme: '手機與睡眠', zh: '專家建議，睡前一小時應該把手機放在臥室外面。',
    focus: 'suggest／recommend that + 主詞 +（should）原形動詞，或 suggest + V-ing。',
    units: [
      {zh: '專家建議', accept: ['experts/expert (have/has) suggest/suggests/suggested/recommend/recommends/recommended/advise/advises/advised', 'according to (the) experts/expert']},
      {zh: '睡前一小時', accept: ['an/one hour before (going) (to) bed/bedtime/sleeping/sleep', 'an/one hour before (we/they/you/people) go/get to bed/sleep', 'an/one hour before (we/they/you/people) sleep', 'an/one hour before (we/they/you/people) fall/falling asleep']},
      {zh: '把手機放在', accept: ['put/leave/keep/putting/leaving/keeping/place/placing (our/their/your/the) (mobile/cell) phones/phone/smartphones/smartphone/cellphones/cellphone', 'phones/phone/smartphones/smartphone/cellphones/cellphone (should) be put/left/kept/placed']},
      {zh: '臥室外面', accept: ['outside (of) (the/our/their/your) bedroom/bedrooms', 'out of (the/our/their/your) bedroom/bedrooms']}
    ],
    refs: ['Experts suggest that we should put our phones outside the bedroom an hour before going to bed.',
      'Experts recommend leaving phones outside the bedroom one hour before bedtime.'],
    tip: 'suggest 後面不能接 to V（✗ suggest us to put）。',
    traps: [{re: "\\bsuggest(?:s|ed)? (?:us|them|you|him|her|people|everyone|students) to\\b", msg: 'suggest 不能接「人＋to V」：用 suggest that we (should) put…／suggest putting…。'}]},
  {id: 'gt3', theme: '減塑', zh: '越來越多咖啡店鼓勵顧客自備杯子，以減少一次性塑膠的使用。',
    focus: '越來越多：more and more／a growing number of；以便：(in order) to + 原形。',
    units: [
      {zh: '越來越多', accept: ['more and more', 'a growing/increasing number of', 'an increasing number of', 'increasingly']},
      {zh: '咖啡店', accept: ['coffee shops/shop/houses/house', 'cafes/cafe', 'coffee stores']},
      {zh: '鼓勵顧客', accept: ['encourage/encourages/encouraging (their) customers/consumers/guests']},
      {zh: '自備杯子', accept: ['bring/carry/use (their/your) own ... cups/cup/mugs/mug/tumblers/tumbler', 'bring/carry (their/your) (reusable) cups/cup/mugs/mug/tumblers/tumbler', 'bring/carry reusable/eco ... cups/cup/mugs/mug/tumblers/tumbler']},
      {zh: '減少一次性塑膠', accept: ['reduce/reducing/cut/cutting/decrease/decreasing/lower/lowering/minimize/minimise ... single use plastic/plastics/cups/products/items', 'reduce/reducing/cut/cutting/decrease/decreasing/lower/lowering/minimize/minimise ... disposable plastic/plastics/cups/products/items', 'reduce/reducing/cut/cutting/decrease/decreasing/lower/lowering/minimize/minimise ... plastic waste', 'less/fewer single use plastic/plastics/cups/products/items', 'less/fewer disposable plastic/plastics/cups/products/items']}
    ],
    refs: ['More and more coffee shops encourage customers to bring their own cups in order to reduce the use of single-use plastics.',
      'A growing number of cafes encourage their customers to bring their own mugs to cut down on disposable plastic cups.'],
    tip: 'encourage + 人 + to V；reduce 是及物動詞，直接接名詞（reduce the use of single-use plastics），不要寫 reduce using…。'},
  {id: 'gt4', theme: '減塑', zh: '如果每個人都願意做一點小改變，我們的環境就會變得更好。',
    focus: '條件句：if 子句用現在式表示未來，主要子句用 will。',
    units: [
      {zh: '如果每個人', accept: ['if everyone/everybody', 'if each/all of us', 'if we all/each', 'if each/every person/individual']},
      {zh: '願意', accept: ['willing to', 'ready to']},
      {zh: '做一點小改變', accept: ['make/makes/making ... small/little/minor/slight/tiny change/changes', 'change a little/bit']},
      {zh: '環境會變得更好', accept: ['environment will/would ... better', 'environment will/would (be) improve/improved', 'make/makes (our/the) environment better', 'improve (our/the) environment', 'a better environment']}
    ],
    refs: ['If everyone is willing to make a small change, our environment will become better.',
      'If everybody is willing to make some small changes, our environment will improve.'],
    tip: 'everyone 是單數：everyone is willing（不是 are）；if 子句不用 will。',
    traps: [
      {re: "\\b(?:everyone|everybody) are\\b", msg: 'everyone 是單數：everyone is。'},
      {re: "\\bif (?:everyone|everybody|each of us|all of us) will\\b", msg: 'if 子句用現在式表示未來，不用 will。'}
    ]},
  {id: 'gt5', theme: '閱讀', zh: '閱讀不僅能增加我們的知識，也能幫助我們了解不同的文化。',
    focus: 'not only A but (also) B：A、B 詞性要對稱。',
    units: [
      {zh: '閱讀', accept: ['reading', 'to read']},
      {zh: '不僅…也', accept: ['not only', 'but also', 'both ... and', 'as well as', 'in addition to', 'besides', 'apart from']},
      {zh: '增加知識', accept: ['increase/increases/increasing/expand/expands/expanding/broaden/broadens/broadening/enrich/enriches/enriching/widen/widens/build/builds/deepen/deepens/enhance/enhances/enhancing/improve/improves (our) knowledge', 'add/adds/adding to (our) knowledge', 'gain/gains/acquire/acquires (more) knowledge']},
      {zh: '幫助我們了解', accept: ['help/helps/helping (us) (to) understand/learn/know']},
      {zh: '不同的文化', accept: ['different/various/other/diverse ... cultures/culture', 'variety of cultures']}
    ],
    refs: ['Reading can not only increase our knowledge but also help us understand different cultures.',
      'Reading not only broadens our knowledge but also helps us understand various cultures.'],
    tip: 'not only…but also 前後詞性要對稱：這句兩邊都接動詞（increase…／help…）。'},
  {id: 'gt6', theme: '閱讀', zh: '養成閱讀的習慣需要時間，但它帶來的好處會持續一輩子。',
    focus: 'It takes time to V…；the benefits (that) it brings 關係子句修飾名詞。',
    units: [
      {zh: '養成習慣', accept: ['develop/form/build/developing/forming/building/cultivate/cultivating ... habit/habits', 'get/getting into the habit', 'make/making reading a habit']},
      {zh: '閱讀的習慣', accept: ['reading habit/habits', 'habit/habits of reading']},
      {zh: '需要時間', accept: ['take/takes/require/requires/need/needs ... time', 'take/takes a while']},
      {zh: '它帶來的好處', accept: ['benefits/advantages (that/which) it (will/can) bring/brings/offer/offers/provide/provides/give/gives/brought', 'benefits/advantages brought by', 'its benefits/advantages', 'benefits/advantages of reading/it']},
      {zh: '持續一輩子', accept: ["last/lasts (for) (a/our/your/one's) (whole/entire) lifetime/life/lives", 'for (a) lifetime/life', "rest of (our/your/one's/their) lives/life", "throughout (our/your/one's/their) lives/life", 'lifelong']}
    ],
    refs: ['It takes time to develop a reading habit, but the benefits it brings will last a lifetime.',
      'Developing the habit of reading takes time, but its benefits will last for a lifetime.'],
    tip: '「養成習慣」用 develop／form a habit；benefit 可數，好處用複數 benefits。'},
  {id: 'gt7', theme: '志工服務', zh: '參加志工活動讓學生有機會走出教室，認識社區的需要。',
    focus: '動名詞當主詞（Taking part in… gives…）；give someone a chance to V。',
    units: [
      {zh: '參加志工活動', accept: ['take/taking/takes part in volunteer/voluntary activities/activity/work/service/programs/events', 'participate/participating/participates in volunteer/voluntary activities/activity/work/service/programs/events', 'join/joining/joins/attend/attending/attends/do/doing/does volunteer/voluntary activities/activity/work/service/programs/events', 'volunteering']},
      {zh: '讓學生有機會', accept: ['give/gives/giving/offer/offers/offering students (a/an/the) chance/chances/opportunity/opportunities', 'provide/provides/providing students with (a/an/the) chance/chances/opportunity/opportunities', 'allow/allows/allowing/enable/enables/enabling/let/lets students', 'students (can/will) have/get (a/an/the) chance/chances/opportunity/opportunities']},
      {zh: '走出教室', accept: ['step/go/get/walk/move out of (the/their) classroom/classrooms', 'step/go/get/walk/move outside (of) (the/their) classroom/classrooms', 'leave (the/their) classroom/classrooms', 'beyond (the/their) classroom/classrooms']},
      {zh: '社區的需要', accept: ['needs of (their/the/our/a) (local) community/communities', "community's/communities' needs", 'community needs', 'what (their/the/our/a) (local) community/communities need/needs', 'needs in (their/the/our/a) (local) community/communities']}
    ],
    refs: ['Taking part in volunteer activities gives students a chance to step out of the classroom and learn about the needs of their community.',
      'Volunteering allows students to go outside the classroom and understand what their community needs.'],
    tip: '動名詞片語當主詞時動詞用單數（Taking part… gives）。'},
  {id: 'gt8', theme: '志工服務', zh: '許多參加過的學生表示，幫助別人讓他們變得更有自信。',
    focus: '關係子句 students who have taken part；make + 受詞 + 形容詞。',
    units: [
      {zh: '參加過的學生', accept: ['students who/that (have/had) taken part', 'students who/that took part', 'students who/that (have/had) participated/joined/volunteered/attended', 'participants', 'student volunteers']},
      {zh: '表示', accept: ['say/says/said/state/states/stated/mention/mentions/mentioned/report/reports/reported/express/expressed/claim/claimed/share/shared']},
      {zh: '幫助別人', accept: ['helping/help/helped others', 'helping/help/helped (other) people']},
      {zh: '更有自信', accept: ['more confident', 'more self confident', 'give/gives/gave/given/giving them more confidence', 'have/has/had/gain/gains/gained/get/got/build/built more confidence', 'their confidence']}
    ],
    refs: ['Many students who have taken part say that helping others has made them more confident.',
      'Many students who participated said that helping others made them more confident.'],
    tip: 'make them more confident（make + 人 + 形容詞），不要寫成 make them more confidence。',
    traps: [{re: "\\bmade? (?:them|him|her|me|us) (?:more )?confidence\\b", msg: 'make + 人 + 形容詞：made them more confident。'}]},
  {id: 'gt9', theme: '戶外活動', zh: '與其整天待在家裡，不如找朋友一起去戶外走走。',
    focus: '與其 A 不如 B：instead of + V-ing／rather than／might as well。',
    units: [
      {zh: '與其…不如', accept: ['instead of', 'rather than', "would/we'd/i'd/you'd rather", 'might as well', 'better to', "had/we'd/you'd better"]},
      {zh: '整天待在家裡', accept: ['stay/staying/stays (at) home/indoors/inside/in (for) (the/a) all/whole/entire day', 'spend/spending/spends (the/a) all/whole/entire day ... home/indoors/inside']},
      {zh: '找朋友一起', accept: ['with ... friends/friend', 'invite/ask/call ... friends/friend']},
      {zh: '去戶外走走', accept: ['go/going outdoors/outside/out', 'take/taking a walk/stroll', 'go/going for a walk/stroll']}
    ],
    refs: ['Instead of staying at home all day, we might as well go outdoors for a walk with our friends.',
      'Rather than stay home all day, we should go out for a walk with friends.'],
    tip: 'instead of 是介系詞，後面接 V-ing（staying），不能接原形。',
    traps: [{re: "\\binstead of (?:stay|be|sit|spend)\\b", msg: 'instead of 後面接 V-ing：instead of staying。'}]},
  {id: 'gt10', theme: '戶外活動', zh: '研究顯示，每天在戶外待二十分鐘就能明顯改善心情。',
    focus: '動名詞當主詞（Spending… can…）；show that + 子句。',
    units: [
      {zh: '研究顯示', accept: ['research/studies/study/researchers (has/have) show/shows/showed/shown/suggest/suggests/suggested/indicate/indicates/indicated/find/found/reveal/reveals/revealed/prove/proves/proved/proven', 'according to (a/the/some) research/study/studies']},
      {zh: '每天…二十分鐘', accept: ['twenty/20 minutes/minute ... a/per/every/each day', 'twenty/20 minutes/minute ... daily', 'every/each day ... twenty/20 minutes/minute', 'daily ... twenty/20 minutes/minute']},
      {zh: '在戶外', accept: ['outdoors/outside/outdoor']},
      {zh: '改善心情', accept: ['improve/improves/improving/lift/lifts/boost/boosts/brighten/brightens/enhance/enhances/elevate/elevates ... mood/moods/spirits', 'better mood/moods', 'mood/moods better']},
      {zh: '明顯', accept: ['greatly/significantly/noticeably/clearly/obviously/considerably/markedly/remarkably', 'a lot']}
    ],
    refs: ['Research shows that spending twenty minutes outdoors every day can greatly improve our mood.',
      'Studies show that staying outside for twenty minutes a day can significantly improve one\'s mood.'],
    tip: 'research 不可數，不加 s：Research shows…／Studies show…。',
    traps: [{re: "\\bresearches\\b", msg: 'research 不可數，不加 s。'}]},
  {id: 'gt11', theme: '媒體識讀', zh: '隨著人工智慧越來越普及，學生更需要學會判斷資訊的真假。',
    focus: '隨著：As + 子句／With + 名詞 + V-ing；learn to V／learn how to V。',
    units: [
      {zh: '人工智慧', accept: ['artificial intelligence', 'ai', 'a i']},
      {zh: '越來越普及', accept: ['more/increasingly common/popular/widespread/prevalent/accessible', 'more/increasingly widely used', 'growing/increasing/rising popularity', 'popularity/popularization/popularisation of']},
      {zh: '更需要', accept: ['need/needs ... more', 'more/increasingly important/necessary/crucial/essential/vital/urgent', 'even more', 'all the more', 'more than ever']},
      {zh: '學會判斷', accept: ['learn/learning (how) to judge/tell/determine/decide/distinguish/evaluate/check/identify/verify/discern/differentiate/recognize/recognise/assess/figure']},
      {zh: '資訊的真假', accept: ['whether/if (the) information ... true/real/accurate/reliable/correct/false/fake', 'true/real ... from false/fake', 'true/real and/or false/fake/not', 'fact from fiction', 'accuracy/truth/reliability/authenticity/credibility of (the) information']}
    ],
    refs: ['As artificial intelligence becomes more and more common, it is even more important for students to learn how to judge whether information is true or false.',
      'With AI becoming increasingly popular, it is all the more necessary for students to learn to tell true information from false information.'],
    tip: 'information 不可數，不能加 s，也不能說 an information。',
    traps: [{re: "\\binformations\\b|\\ban information\\b", msg: 'information 不可數。'}]},
  {id: 'gt12', theme: '媒體識讀', zh: '遇到可疑的訊息時，我們應該先查證來源，而不是立刻轉傳給別人。',
    focus: 'instead of / rather than + V-ing；When + 子句（或 When + V-ing）。',
    units: [
      {zh: '可疑的訊息', accept: ['suspicious/questionable/doubtful/dubious/unreliable/fishy ... message/messages/information/news/post/posts/text/texts/content', 'message/messages/information/news/post/posts/text/texts ... suspicious/questionable/doubtful/dubious/fishy']},
      {zh: '查證', accept: ['check/checking/verify/verifying/confirm/confirming/investigate/investigating/examine/examining']},
      {zh: '來源', accept: ['source/sources', 'where (it/they) came/come/comes from', 'origin/origins']},
      {zh: '而不是', accept: ['instead of', 'rather than', 'before']},
      {zh: '立刻', accept: ['immediately/instantly/directly', 'right away', 'at once', 'straight away']},
      {zh: '轉傳', accept: ['forward/forwarding/forwards/share/sharing/shares/repost/reposting/spread/spreading/pass/passing/send/sending']}
    ],
    refs: ['When we come across suspicious messages, we should check their sources first instead of forwarding them to others right away.',
      'When receiving a suspicious message, we should first verify its source rather than immediately share it with others.'],
    tip: 'instead of 後接 V-ing（forwarding）；rather than 後可接原形（share）。',
    traps: [{re: "\\binstead of (?:forward|share|send|pass|spread|repost)\\b", msg: 'instead of 後面接 V-ing：instead of forwarding。'}]}
];

// ── 統測中譯英 ──
export const TVE_TRANSLATION = [
  {id: 'vt1', zh: '他每天花一個小時練習彈吉他。', focus: '人 + spend + 時間 + V-ing；It takes + 人 + 時間 + to V。',
    units: [
      {zh: '花一個小時', accept: ['spend/spends/spent an/one/1 hour', 'take/takes/took him an/one/1 hour', 'for an/one/1 hour']},
      {zh: '練習彈吉他', accept: ['practice/practices/practicing/practise/practises/practising (playing) (the) guitar']},
      {zh: '每天', accept: ['every day', 'each day', 'a day', 'daily']}
    ],
    refs: ['He spends an hour practicing the guitar every day.', 'He practices the guitar for an hour every day.'],
    tip: 'spend 後面接 V-ing（spends an hour practicing）。',
    traps: [{re: "\\bspen(?:d|ds|t) (?:an|one) hour (?:to )?practi[cs]e\\b", msg: 'spend + 時間 + V-ing：spends an hour practicing。'}]},
  {id: 'vt2', zh: '這家餐廳的食物又便宜又好吃，所以總是擠滿了客人。', focus: 'both A and B；be full of／be crowded with。',
    units: [
      {zh: '又便宜又好吃', accept: ['cheap/inexpensive/affordable and/but (also) delicious/tasty/good', 'delicious/tasty/good and/but (also) cheap/inexpensive/affordable']},
      {zh: '所以', accept: ['so', 'therefore', 'that is why', "that's why", 'which is why', 'as a result']},
      {zh: '總是', accept: ['always']},
      {zh: '擠滿了客人', accept: ['full of customers/people/diners/guests', 'crowded/packed/filled with customers/people/diners/guests', 'crowded/packed/busy', 'lot/lots of customers/people/diners/guests', 'many customers/people/diners/guests']}
    ],
    refs: ['This restaurant serves food that is both cheap and delicious, so it is always full of customers.', 'This restaurant has cheap and tasty food, so it is always crowded with people.'],
    tip: 'be crowded with + 人；不要寫 be crowded of。',
    traps: [{re: "\\bcrowded of\\b", msg: 'be crowded with，不是 crowded of。'}]},
  {id: 'vt3', zh: '下雨天騎機車時，你應該放慢速度。', focus: 'When + 子句；slow down。',
    units: [
      {zh: '下雨天', accept: ['on (a) rainy day/days', 'when it rains', 'when it is raining', "when it's raining", 'in the rain', 'rainy weather']},
      {zh: '騎機車', accept: ['ride/riding/rides (a/your/the) scooter/scooters/motorcycle/motorcycles/motorbike/motorbikes']},
      {zh: '應該放慢速度', accept: ['should slow down', 'should ride/drive/go (more) slowly/slower', 'should reduce/lower/decrease (your) speed', 'should ride/drive at a lower/slower speed', 'ought to slow down', "had/you'd better slow down"]}
    ],
    refs: ['When you ride a scooter on rainy days, you should slow down.', 'When riding a motorcycle in the rain, you should reduce your speed.'],
    tip: '騎機車用 ride；slow down 是動詞片語。'},
  {id: 'vt4', zh: '我們必須在明天早上之前完成這份報告。', focus: 'by + 時間（在…之前完成）；have to／must。',
    units: [
      {zh: '必須', accept: ['must', 'have to', 'has to', 'need to', 'are required to']},
      {zh: '完成這份報告', accept: ['finish/complete (writing) (this/the) report', 'report ... done/finished/completed']},
      {zh: '在明天早上之前', accept: ['by/before tomorrow morning']}
    ],
    refs: ['We have to finish this report by tomorrow morning.', 'We must complete the report before tomorrow morning.'],
    tip: '期限用 by（在…之前完成）；until 表示持續到某時。',
    traps: [{re: "\\buntil tomorrow morning\\b", msg: '「在…之前完成」用 by tomorrow morning。'}]},
  {id: 'vt5', zh: '如果你需要任何幫忙，請隨時告訴我。', focus: 'if 子句；feel free to V；let me know。',
    units: [
      {zh: '如果你需要任何幫忙', accept: ['need/needs (any/some) help/assistance']},
      {zh: '隨時', accept: ['feel free', 'anytime', 'any time', 'at any time', 'whenever', "don't/not hesitate"]},
      {zh: '告訴我', accept: ['tell me', 'let me know', 'ask me', 'contact me']}
    ],
    refs: ['If you need any help, please feel free to let me know.', 'Please let me know at any time if you need help.'],
    tip: 'let me know（不是 let me to know）。',
    traps: [{re: "\\blet me to\\b", msg: 'let + 人 + 原形：let me know。'}]},
  {id: 'vt6', zh: '這部電影太感人了，很多觀眾都哭了。', focus: 'so + 形容詞 + that + 子句。',
    units: [
      {zh: '太感人', accept: ['so/very/really/extremely/incredibly touching/moving', 'such a touching/moving movie/film']},
      {zh: '很多觀眾', accept: ['many/most viewers/people/moviegoers', 'a lot of viewers/people/moviegoers', 'lots of viewers/people/moviegoers', 'many/most of the audience', 'members of the audience', 'in the audience', 'audience members']},
      {zh: '哭了', accept: ['cried/cry/crying/wept/weep', 'in tears', 'burst/broke into tears', 'moved to tears', 'shed/shedding tears', 'teared/tear up']}
    ],
    refs: ['This movie was so touching that many viewers cried.', 'The film was so moving that a lot of people in the audience burst into tears.'],
    tip: '「太…以致於」用 so…that；too moving 是「感人得過頭」，意思不對。',
    traps: [{re: "\\btoo (?:touching|moving)\\b", msg: 'too 是「過度」，這裡用 so touching that…。'}]},
  {id: 'vt7', zh: '他昨天忘了帶傘，結果全身都淋濕了。', focus: 'forget to V（忘了去做）；as a result。',
    units: [
      {zh: '忘了帶傘', accept: ['forgot to bring/take (his/an/the) umbrella', 'forgot (his/an/the) umbrella']},
      {zh: '結果', accept: ['so', 'as a result', 'consequently', 'as a consequence', 'and got/was/became']},
      {zh: '淋濕', accept: ['wet/soaked/drenched']},
      {zh: '全身', accept: ['all over', 'completely/totally/entirely', 'from head to toe/foot', 'soaked through', 'to the skin', 'whole/entire body', 'all wet/soaked', 'soaking wet', 'wet through']}
    ],
    refs: ['He forgot to bring his umbrella yesterday, so he got wet all over.', 'He forgot to take an umbrella yesterday. As a result, he was completely soaked.'],
    tip: 'forget to V＝忘了要做（沒做）；forget V-ing＝忘了做過。',
    traps: [{re: "\\bforgot (?:bringing|taking)\\b", msg: 'forget V-ing 是「忘了做過」；這裡用 forgot to bring。'}]},
  {id: 'vt8', zh: '學英文最好的方法之一，是每天用英文寫日記。', focus: 'one of the + 最高級 + 複數名詞；主詞補語 is to V。',
    units: [
      {zh: '最好的方法之一', accept: ['one of the best ways/methods']},
      {zh: '學英文', accept: ['learn/learning/study/studying english']},
      {zh: '寫日記', accept: ['keep/keeping/write/writing (a/an) (daily) (english) diary/diaries/journal/journals', 'write/writing in (a/an/my/your) (english) diary/journal']},
      {zh: '用英文', accept: ['in english', 'english diary/diaries/journal/journals']},
      {zh: '每天', accept: ['every day', 'each day', 'daily']}
    ],
    refs: ['One of the best ways to learn English is to keep a diary in English every day.', 'One of the best methods of learning English is keeping an English diary every day.'],
    tip: 'one of the best ways（ways 要用複數），動詞跟著 one 用單數 is。',
    traps: [{re: "\\bone of the best (?:way|method)\\b", msg: 'one of the + 最高級 + 複數名詞：ways。'}]}
];

// ── 統測填充（每題 2 格，答案為含字首提示的完整單字）──
export const TVE_FILL = [
  {id: 'vf1', zh: '我們應該減少浪費的食物量。', en: 'We should r{0} the amount of food we w{1}.',
    blanks: [{hint: 'r', accept: ['reduce'], partial: ['reduces', 'reduced', 'reducing']}, {hint: 'w', accept: ['waste'], partial: ['wastes', 'wasted', 'wasting']}],
    note: 'should 後接原形；we waste 是修飾 food 的關係子句。'},
  {id: 'vf2', zh: '這位歌手的新專輯非常受歡迎。', en: 'The singer\'s new a{0} is very p{1}.',
    blanks: [{hint: 'a', accept: ['album'], partial: ['albums']}, {hint: 'p', accept: ['popular'], partial: ['popularity']}],
    note: 'is 後面接形容詞 popular；popularity 是名詞。'},
  {id: 'vf3', zh: '他對自己的未來充滿信心。', en: 'He is full of c{0} about his f{1}.',
    blanks: [{hint: 'c', accept: ['confidence'], partial: ['confident']}, {hint: 'f', accept: ['future'], partial: ['futures']}],
    note: 'full of 後接名詞 confidence；confident 是形容詞。'},
  {id: 'vf4', zh: '颱風來襲時，學校通常會停課。', en: 'Schools usually c{0} classes when a t{1} hits.',
    blanks: [{hint: 'c', accept: ['cancel'], partial: ['cancels', 'canceled', 'cancelled']}, {hint: 't', accept: ['typhoon'], partial: ['typhoons']}],
    note: 'Schools 是複數主詞，現在簡單式動詞用原形 cancel（usually 是副詞，不影響動詞形式）；a 後接單數 typhoon。'},
  {id: 'vf5', zh: '請把手機調成靜音，以免打擾到別人。', en: 'Please put your phone on silent to avoid d{0} o{1} people.',
    blanks: [{hint: 'd', accept: ['disturbing'], partial: ['disturb', 'disturbs', 'disturbed']}, {hint: 'o', accept: ['other'], partial: ['others']}],
    note: 'avoid 後接 V-ing；other people 的 other 是形容詞，不加 s。'},
  {id: 'vf6', zh: '這家公司提供員工免費的午餐。', en: 'This company p{0} its e{1} with free lunch.',
    blanks: [{hint: 'p', accept: ['provides'], partial: ['provide', 'provided', 'providing']}, {hint: 'e', accept: ['employees'], partial: ['employee'], wrong: ['employer', 'employers']}],
    note: 'provide + 人 + with + 物；主詞 company 是第三人稱單數，現在式加 s；員工不只一位，用複數 employees（employer 是雇主，意思相反）。'},
  {id: 'vf7', zh: '她花了三年時間存錢買房子。', en: 'She s{0} three years s{1} money to buy a house.',
    blanks: [{hint: 's', accept: ['spent'], partial: ['spend', 'spends', 'spending']}, {hint: 's', accept: ['saving'], partial: ['save', 'saved', 'saves']}],
    note: '人 + spend + 時間 + V-ing；「花了」是過去式 spent。'},
  {id: 'vf8', zh: '這座古老的寺廟吸引了許多觀光客。', en: 'This a{0} temple has a{1} many tourists.',
    blanks: [{hint: 'a', accept: ['ancient'], partial: ['ancients'], wrong: ['antique']}, {hint: 'a', accept: ['attracted'], partial: ['attract', 'attracts', 'attracting']}],
    note: 'has 後接過去分詞 attracted（現在完成式）。'}
];

// ── 統測句子重組（5 段提示字詞＋句尾標點）──
export const TVE_ORDER = [
  {id: 'vo1', zh: '老師要求我們在星期五之前交報告。', chunks: ['The teacher', 'asked us', 'to hand in', 'our reports', 'by Friday'], punct: '.',
    note: 'ask + 人 + to V；hand in（繳交）後接受詞，期限 by Friday 放句尾。'},
  {id: 'vo2', zh: '你知道這班公車多久來一次嗎？', chunks: ['Do you know', 'how often', 'this bus', 'comes to', 'our stop'], punct: '?',
    note: '間接問句用直述句語序：how often + 主詞 + 動詞（how often this bus comes），整句是問句，用問號。'},
  {id: 'vo3', zh: '天氣太熱了，所以我們決定待在家裡。', chunks: ['It was', 'so hot', 'that we', 'decided', 'to stay at home'], punct: '.',
    note: 'so + 形容詞 + that + 子句：「太…以致於」。'},
  {id: 'vo4', zh: '住在隔壁的那位先生當廚師已經十年了。', chunks: ['The man', 'who lives next door', 'has worked', 'as a chef', 'for ten years'], punct: '.', alts: [[0, 1, 2, 4, 3]],
    note: '關係子句 who lives next door 緊跟在 The man 後面；現在完成式 has worked + for ten years 表示持續到現在。'},
  {id: 'vo5', zh: '我們昨天參觀的那座博物館是由一位知名的日本建築師設計的。', chunks: ['The museum', 'we visited yesterday', 'was designed by', 'a famous architect', 'from Japan'], punct: '.',
    note: '省略 that 的關係子句（we visited yesterday）修飾 The museum；被動語態 was designed by + 人。'},
  {id: 'vo6', zh: '你昨晚在台上表現得真是太棒了！', chunks: ['What an', 'amazing job', 'you did', 'on the stage', 'last night'], punct: '!', alts: [[0, 1, 2, 4, 3]],
    note: '感嘆句：What + a(n) + 形容詞 + 名詞 + 主詞 + 動詞，句尾用驚嘆號。'},
  {id: 'vo7', zh: '老師提醒我們，在網路上看到的消息不一定是真的。', chunks: ['The teacher', 'reminded us that', 'the news', 'we see online', 'is not always true'], punct: '.',
    note: 'remind + 人 + that 子句；子句裡 the news 後面接省略 that 的關係子句 we see online，news 是不可數，動詞用 is。'},
  {id: 'vo8', zh: '我在讀書時，你介意把音樂關小聲一點嗎？', chunks: ['Would you mind', 'turning down', 'the music', 'while I', 'am studying'], punct: '?',
    note: 'mind 後接 V-ing（turning down）；禮貌請求用問號。'}
];

// ── 學測作文：評分練習（每題 3 篇原創樣本作文，參考分數由本站依官方指標評定，非大考中心評分；show 是顯示順序，避免總是高→中→低）──
export const CALIBRATION_SETS = [
  {id: 'c1', title: '理想的校外教學', show: ['c1b', 'c1c', 'c1a'],
    prompt: '學校打算舉辦一日校外教學，請學生提出建議。請寫一篇英文作文，文長至少 120 個單詞。第一段說明你最想去哪裡及原因；第二段描述你希望當天安排哪些活動，以及想學到什麼。',
    essays: [
      {id: 'c1a', ref: {content: 5, organization: 5, grammar: 4, vocab: 4}, ded: {para: false, words: false},
        text: 'If I could choose the destination for our one-day field trip, I would pick the National Museum of Natural Science in Taichung. First, the museum is easy to reach by high-speed rail, so we would not waste the whole morning on a bus. More importantly, it offers hands-on exhibits that make science come alive. Instead of only reading about dinosaurs and the human body in textbooks, we could actually see and touch real models.\n\nOn that day, I hope the trip will begin with a guided tour of the life science hall, where a staff member can explain how our organs work together. After lunch, we could join a workshop in which students build simple machines in small groups. Finally, we could watch a film in the space theater before heading home. Through these activities, I would like to learn how scientists ask questions and test their ideas. Most of all, I hope this trip will remind us that learning does not only happen in the classroom.',
        why: {
          content: '完整回應兩段任務：地點與兩個具體理由；三個活動與「想學到什麼」都有細節。',
          organization: '兩段分工清楚；First／More importantly／After lunch／Finally 讓順序一目了然，結尾句收束。',
          grammar: '句型有變化（If I could…、Instead of…、in which…），幾乎沒有錯；最後一句 does not only happen 語序可改為 does not happen only，給 4。',
          vocab: '用字精確（hands-on exhibits、heading home），沒有拼字錯誤；real models 不夠精確（可改 life-size models），給 4。'
        }},
      {id: 'c1b', ref: {content: 3, organization: 3, grammar: 3, vocab: 3}, ded: {para: false, words: false},
        text: 'I want to go to Yehliu Geopark for the field trip. Because there are many special rocks there. The most famous one is the Queen\'s Head. I saw it on TV and I think it is very beautiful. Also, Yehliu is near the sea, we can enjoy the sea view.\n\nIn the field trip, I hope we can walk around the park and take many pictures. The guide can tell us how the rocks become this shape. We can also eat seafood for lunch, it is very delicious. I want to learn about the rocks and the nature. I think this trip will be very fun and interesting, and everyone will be happy. We can have a good memory with our classmates.',
        why: {
          content: '有回應兩段任務，但理由停留在「漂亮、在海邊」，想學什麼只說 the rocks and the nature，細節不足。',
          organization: '有分段，但第二段把吃海鮮、拍照、學習混在一起，沒有主次；結尾是空泛的感想。',
          grammar: '有句子片段（Because there are…）與逗號連接兩個句子（…near the sea, we can…），但不影響理解。',
          vocab: '字彙正確但單調（very beautiful、very fun、very delicious 重複），沒有明顯拼字錯誤。'
        }},
      {id: 'c1c', ref: {content: 2, organization: 1, grammar: 1, vocab: 2}, ded: {para: true, words: true},
        text: 'I want go to Taipei 101 because it is very high and very famous. Many people go there and take picture. We can go to the top and see all Taipei, it is very beautiful. I think the field trip is very important for student because we always study in school and we are very tired. We can relax and eat many food and buy some souvenir. I hope everyone have a happy day.',
        why: {
          content: '有地點，但理由只有「很高、很有名」；活動只是看風景、吃東西、買紀念品，完全沒寫想學到什麼，第二項任務只完成一半。',
          organization: '沒有分段，想法一句接一句，沒有開頭、發展、結尾的安排。',
          grammar: '錯誤很多：want go、take picture、for student、everyone have、many food、some souvenir（可數／不可數），還有逗號連接兩句（…all Taipei, it is…）；句型單一，屬「差」。',
          vocab: '用字簡單且重複（very 出現 5 次），see all Taipei 用字不精確，屬「差」。'
        }}
    ]},
  {id: 'c2', title: '如果可以在校園改變一件事', show: ['c2b', 'c2c', 'c2a'],
    prompt: '如果你可以改變校園裡的一件事，你會改變什麼？請寫一篇英文作文，文長至少 120 個單詞。第一段說明你想改變什麼以及為什麼；第二段說明你會怎麼做，以及改變後可能帶來的好處。',
    essays: [
      {id: 'c2a', ref: {content: 3, organization: 4, grammar: 3, vocab: 4}, ded: {para: false, words: false},
        text: 'If I could change one thing on our campus, I would add more water refill stations. Now there are only two machines in our building, and there is always a long line during the break. Some students are too lazy to wait, so they buy bottled drinks from the convenience store. This not only cost more money but also create a lot of plastic waste.\n\nTo solve this problem, I would first ask the student council to do a survey to find out where students need the machines most. Then, we could write a proposal to the school and ask for a budget. If the school agree, I believe students would bring their own bottles more often. In the long run, we would spend less money and produce less trash.',
        why: {
          content: '問題、原因、做法、好處都有，具體（只有兩台、排隊、買瓶裝飲料）；但「好處」只用一句帶過，給 3。',
          organization: '兩段分工清楚，first／Then／In the long run 銜接自然；結尾略短，給 4。',
          grammar: '主詞動詞一致錯誤：This not only cost／create、the school agree，屬重複出現的小錯，不影響文意，給 3。',
          vocab: '用字精確（refill stations、bottled drinks、student council、proposal、budget），沒有拼字錯誤；用字變化還可以更多，給 4。'
        }},
      {id: 'c2b', ref: {content: 4, organization: 4, grammar: 4, vocab: 4}, ded: {para: false, words: false},
        text: 'The one thing I would change on our campus is the length of the lunch break. At present, we have only forty minutes to buy lunch, eat, and clean up. By the time the line at the cafeteria finally moves, many of us have to swallow our food in a hurry. Without enough rest, it is hard to stay focused in the afternoon classes.\n\nTo make this change, I would collect opinions from classmates and teachers through an online form. If most people agree, the student council could suggest starting classes ten minutes earlier in the morning so that the school day would not become longer. With a longer lunch break, students could eat more slowly, take a short nap, and return to class with more energy. I believe this small change would make a big difference to our health and learning.',
        why: {
          content: '問題具體（四十分鐘、排隊、下午不專心），做法考慮到配套（早上提前上課），好處有三點；細節還能更多，給 4。',
          organization: '開頭直接點題，第二段由做法到好處，結尾呼應；轉承自然，給 4。',
          grammar: '句型多樣（By the time…、so that…、With…），幾乎沒有錯誤，給 4。',
          vocab: '用字精確（swallow our food in a hurry、take a short nap），沒有拼字錯誤，給 4。'
        }},
      {id: 'c2c', ref: {content: 2, organization: 2, grammar: 2, vocab: 2}, ded: {para: false, words: true},
        text: 'I want to change the school uniform. Because our uniform is very ugly and very hot. In summer we are very uncomfortable. Many student dont like it and they want to wear there own clothes. I think the school should let us wear what we want.\n\nI will talk to the principle and tell him the problem. Maybe he will agree with me. If we can wear our own clothes, we will be more happy and more comfortable. Also we can show our personality. We will love our school more. This is my idea for change the school.',
        why: {
          content: '有想改變的事與理由，但「怎麼做」只有一句「跟校長說」，缺少具體步驟；理由也重複（hot、uncomfortable）。',
          organization: '有分段，但句子多是並列，沒有發展；結尾 This is my idea for change the school 很突兀。',
          grammar: '句子片段（Because our uniform…）、Many student、more happy、for change 等錯誤多，部分影響閱讀。',
          vocab: '拼字與用字錯誤（dont、there own、principle 應為 principal），very 重複。'
        }}
    ]}
];

// ── 學測作文：自己寫（兩段式，文長至少 120 個單詞）──
export const ESSAY_PROMPTS = [
  {id: 'p1', title: '放學後的時間',
    prompt: '下表是某高中針對學生「平日放學後最常做的事」所做的調查。請寫一篇英文作文，文長至少 120 個單詞。第一段描述表中的現象，並提出一個可能的原因；第二段說明你平日放學後的時間如何安排，並解釋理由。',
    table: {caption: '平日放學後最常做的事（單選，n＝600）', rows: [['滑手機、看影片', '42%'], ['補習或寫作業', '31%'], ['運動', '15%'], ['打工', '7%'], ['其他', '5%']]},
    topic: ['students', 'student', 'school', 'phones', 'phone', 'time', 'homework', 'sports', 'after'],
    tasks: ['第一段至少提到兩個數字或做出比較', '第一段提出一個可能的原因', '第二段說明自己的安排', '第二段解釋為什麼這樣安排'],
    tips: ['描述數據用 According to the survey…／The largest group of students…／Only 15 percent of…。', '原因要具體：不要只寫 because it is fun，可以寫手機帶來的即時回饋、課業壓力後需要放鬆。', '第二段用一個真實的一天當例子，比列出很多活動更有說服力。']},
  {id: 'p2', title: '空教室改造',
    prompt: '學校打算把一間空教室改造成學生使用的空間，有三個選項：自習室、音樂練習室、桌遊交流室。請寫一篇英文作文，文長至少 120 個單詞。第一段說明你會選哪一個，以及選擇的理由；第二段描述你希望這個空間有哪些設計或使用規則，以及它能為同學帶來什麼改變。',
    topic: ['room', 'classroom', 'students', 'student', 'space', 'study', 'music', 'games', 'school'],
    tasks: ['第一段清楚說出選哪一個', '第一段至少有兩個理由', '第二段描述設計或使用規則', '第二段說明能為同學帶來的改變'],
    tips: ['理由可以從「現在缺什麼」寫起，例如圖書館位子不夠、下課沒有地方練團。', '設計要具體：座位、插座、開放時間、預約方式。', '結尾回到同學的改變，呼應第一段的理由。']},
  {id: 'p3', title: '從害怕到做到',
    prompt: '每個人都有過「一開始很害怕，後來卻做到了」的經驗。請寫一篇英文作文，文長至少 120 個單詞。第一段描述一次這樣的經驗，以及你當時如何克服恐懼；第二段說明這次經驗對你的影響。',
    topic: ['afraid', 'scared', 'fear', 'nervous', 'experience'],
    tasks: ['第一段交代時間、場合與害怕的原因', '第一段說明如何克服', '第二段寫出具體的影響', '第二段的影響和第一段的經驗有連結'],
    tips: ['敘事用過去式，影響現在的部分可用現在式或現在完成式。', '寫出當下的感受細節（my hands were shaking），比 I was very scared 生動。', '影響要具體：之後做了什麼不一樣的事。']},
  {id: 'p4', title: '餐桌上的手機',
    prompt: '有三格連環圖：（一）一家人圍著餐桌吃飯，每個人都低頭看自己的手機；（二）突然停電，手機收不到訊號，大家只好放下手機；（三）家人點起蠟燭，邊吃邊聊，笑得很開心。請寫一篇英文作文，文長至少 120 個單詞。第一段描述圖片的內容；第二段說明你對「手機與家人相處」的看法，並提出一個具體的做法。',
    topic: ['phone', 'phones', 'family', 'dinner', 'candles', 'power', 'table'],
    picture: true,
    tasks: ['第一段依序描述三格圖', '第一段寫出前後對比', '第二段說明自己的看法', '第二段提出一個具體做法'],
    tips: ['描述圖片用現在式或過去式都可以，但全段要一致。', '用 At first…／Suddenly…／In the end… 串起三格。', '做法要能執行：例如吃飯時把手機放進門口的籃子。']}
];

export const CONNECTORS = ['at first', 'first', 'firstly', 'to begin with', 'suddenly', 'later', 'afterwards', 'eventually', 'in the end', 'in my opinion', 'second', 'secondly', 'next', 'finally', 'lastly', 'however', 'therefore', 'moreover', 'furthermore', 'besides', 'in addition', 'for example', 'for instance', 'as a result', 'on the other hand', 'in conclusion', 'to sum up', 'in short', 'after all', 'most importantly', 'more importantly', 'what is more', "what's more", 'in the long run', 'otherwise', 'meanwhile'];
