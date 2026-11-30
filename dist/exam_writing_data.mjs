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

// ── 學測混合題（第貳部分，10 分）：111–115 試題本；111、115 評分原則 ──
export const GSAT_MIXED_RULES = [
  '111–115 年都是一個題組 10 分：填充 2 格 4 分、多選 1 題 4 分、簡答 1 題 2 分。112–115 為 47–48 填充、49 多選、50 簡答；111 為 47(A)(B) 填充、48 簡答、49 多選。題型每年可能調整。',
  '填充：從文章中找字，每格限填一個單詞，並視句型結構需要做字形變化（115 年 innovation 來自 innovative、blended 來自 blend；111 年 cruelty 來自 cruelly）。官方可接受不只一個答案，例如 111 年 47(A) participating、swimming、participation 都滿分。',
  '填充與簡答（111、115 年評分原則）：完全正確（包括選字及字形變化）2 分；字形錯誤或拼字錯誤 1 分；空白、答案錯誤或與答案無關 0 分。',
  '多選：n 個選項各自判定，全對得滿分；答錯 k 個選項得 (n − 2k)/n 的分數，低於零或全部未作答以 0 分計。',
  '本站自動判分（非官方，官方未公布部分給分細目）：拼字只認得相差 1–2 個字母的拼錯；填入文中其他單詞以 0 分計；簡答找到原詞但多寫 3 個單詞以上給 1 分；內容型簡答只比對關鍵詞，意思相同可自行改計滿分。'
];
export const MIXED_LEAD = '下列簡短敘述摘記上方文章重點。請從文章中找出兩個單詞，分別填入下列句子空格中，並視句型結構需要做適當的字形變化，使句子語意完整、語法正確，並符合全文文意。每格限填一個單詞（word）。';
export const MIXED_MINUTES = 10;

// 文章與題目皆為本站原創。summary 的 {0}{1} 是 47、48 兩格；accept 得 2 分，forms 是選對字但字形錯（1 分）。
// short.mode：phrase＝要寫出文中原詞（多抄 3 個單詞以上本站給 1 分）；content＝答案包含關鍵詞即可，意思相同可自行改計。
// evidence：交卷後在文章中標示的證據句（必須是文章原文的一段）。
export const GSAT_MIXED = [
  {id: 'gm1', zh: '圖書館創客空間工作坊（活動指南）', genre: '活動指南（A–F）',
    title: 'Maple Street Library Makerspace: Saturday Workshops',
    intro: 'Since it opened last spring, the makerspace on the second floor of Maple Street Library has become a favorite weekend haven for teenagers and retirees alike. "People come here not to consume things but to create them," says librarian Grace Lin. "Every workshop is hands-on, so you leave with something you made yourself." Here are this season\'s six Saturday workshops.',
    sections: [
      ['A', 'Repair Café', 'Bring a broken toaster, desk lamp, or bicycle light, and our volunteers will show you how to repair it instead of throwing it away. Most of our volunteers are retired engineers and electricians who enjoy passing on their skills. Last year, participants rescued more than 300 items from the landfill.'],
      ['B', 'Second Stitch', 'Old jeans and T-shirts get a second life here. Learners use the library\'s sewing machines to turn worn-out clothes into tote bags, pencil cases, and cushion covers.'],
      ['C', 'Code & Play', 'Beginners learn to program simple games on tablets. No experience is needed, but participants must be at least ten years old.'],
      ['D', 'Story Booth', 'Record a podcast episode in our soundproof booth. Staff members help you write a script, set up the microphone, and edit the audio. Many participants interview older family members and share the recordings with relatives overseas.'],
      ['E', 'Seed Library', 'Borrow seeds, grow vegetables or herbs at home, and return seeds from your harvest at the end of the season. This workshop also teaches you how to collect and dry seeds properly.'],
      ['F', 'Print Lab', 'Design a keychain, a phone stand, or a replacement part on the computer, and then watch the 3D printer bring it to life. Printing is free for the first two hours.']
    ],
    outro: 'All workshops are free to join, but each session is limited to twelve people, so visitors are advised to sign up online at least a week in advance. Children under twelve must be accompanied by an adult. Lin hopes visitors will see the makerspace as more than a room full of tools. "It\'s a place where neighbors teach neighbors," she says. "Here, skills are shared, not sold."',
    summary: {
      text: 'The makerspace wants visitors to be creators rather than {0}. In the Print Lab, objects {1} on a computer are turned into real ones by a 3D printer, while other workshops teach people to repair, sew, record, and grow things.',
      blanks: [
        {no: 47, from: 'consume', accept: ['consumers'], forms: ['consumer', 'consume', 'consumes', 'consumed', 'consuming', 'consumption'],
          why: 'Lin 說 People come here not to consume things but to create them。和 creators 對等，要用複數名詞 consumers。'},
        {no: 48, from: 'design / create', accept: ['designed', 'created'], forms: ['design', 'designs', 'designing', 'designer', 'designers', 'create', 'creates', 'creating'],
          why: 'Print Lab 是先 Design … on the computer，再由 3D 印表機做出來；objects ___ on a computer 是被設計出來的東西，用過去分詞 designed（文中 create 變成 created 也合語意與語法）。'}
      ]},
    multi: {no: 49, stem: 'Ken\'s family wants to (1) have their own fresh basil for cooking next summer, (2) get a custom plastic holder so Grandpa can video-call without holding his phone, and (3) give Ken\'s outgrown school uniform a new use. Which workshops should they join?',
      lead: '請選出工作坊名稱前的英文大寫字母（多選）。',
      options: [['A', 'Repair Café'], ['B', 'Second Stitch'], ['C', 'Code & Play'], ['D', 'Story Booth'], ['E', 'Seed Library'], ['F', 'Print Lab']],
      answer: ['B', 'E', 'F'],
      why: '自己種羅勒（basil 是香草）→E Seed Library（grow vegetables or herbs）；訂做塑膠手機架→F Print Lab（a phone stand，3D 列印）；舊制服再利用→B Second Stitch（turn worn-out clothes into tote bags）。'},
    short: {no: 50, stem: 'Which word in the passage means "involving actually doing or making something rather than only watching or listening"?', mode: 'phrase',
      accept: ['hands on'], answer: 'hands-on',
      why: 'Lin 說 Every workshop is hands-on：要親手操作，不是只看或只聽。'},
    evidence: ['not to consume things but to create them', 'Design a keychain, a phone stand, or a replacement part on the computer', 'grow vegetables or herbs at home', 'turn worn-out clothes into tote bags', 'Every workshop is hands-on']},

  {id: 'gm2', zh: '兩所高中的減少廚餘計畫（比較文章）', genre: '兩方案比較',
    title: 'Two Schools, Two Ways to Cut Food Waste',
    paragraphs: [
      'Every school day, cafeterias throw away food that was never eaten. Two high schools have tried different ways to tackle the problem, and both have reported encouraging results.',
      'At Linwood High, students designed a program called "Taste First." Instead of receiving a full tray, students now take small samples of each dish and come back for more only if they like it. Volunteers from the student council also post a weekly chart showing how many kilograms of food were wasted. "Seeing the numbers go down every Friday motivated everyone," says council member Amy Chen. In one semester, the amount of wasted food fell by about 40 percent.',
      'Brookfield High took a different approach. Its "Share Shelf" is a small refrigerator with open shelves near the cafeteria exit, where students can leave unopened milk, fruit, and packaged snacks they do not want. Anyone may take items from the shelf for free, and anything left at the end of the day goes to a nearby community kitchen. The idea came from two students who noticed that many of their classmates threw away apples simply because they were not hungry at lunch. Like Linwood\'s program, the shelf is run by student volunteers, who check expiration dates every afternoon. In a typical week, about 150 items are left on the shelf, and nearly all of them are claimed before the community kitchen\'s van arrives. "It\'s reassuring to know that a carton of milk I don\'t drink will still nourish someone," says Leo Park, a tenth grader.',
      'Neither program was easy to launch. At Linwood, cafeteria workers worried that serving samples would slow down the lunch line, so students tested the idea with only two dishes during the first month. At Brookfield, the school needed approval from the city health department, because perishable food must be stored and handled under strict rules; the process took almost two months.',
      'Teachers at both schools say the programs have changed the way students think about waste, not just their eating habits. "Students now see waste as a problem they can solve, not something they have to accept," says Brookfield\'s principal, Mark Rivera.'
    ],
    summary: {
      text: 'Linwood students found it {0} to watch the weekly waste numbers go down, while Brookfield\'s shelf passes unwanted food on to classmates and a community kitchen. According to Brookfield\'s principal, students now see themselves as problem {1}.',
      blanks: [
        {no: 47, from: 'motivated / encouraging / reassuring', accept: ['motivating', 'encouraging', 'reassuring', 'motivational'], forms: ['motivate', 'motivated', 'motivates', 'motivation', 'encourage', 'encouraged', 'encourages', 'encouragement', 'reassure', 'reassured'],
          why: 'Amy Chen 說看到數字下降 motivated everyone；found it ___ to V 要形容詞，「令人有動力的」是 motivating 或 motivational（文中 encouraging、reassuring 也合語意與語法）。'},
        {no: 48, from: 'solve', accept: ['solvers'], forms: ['solver', 'solve', 'solves', 'solved', 'solving', 'solution', 'solutions', 'solvable'],
          why: '校長說學生把浪費看成 a problem they can solve；problem ___ 要指「人」的名詞，themselves 指複數的 students，用 solvers。'}
      ]},
    multi: {no: 49, stem: 'From (A) to (F) below, choose the ONES that are true for both Taste First and the Share Shelf.',
      lead: '請選出對兩個計畫都正確的選項（多選）。',
      options: [
        ['A', 'Students came up with the idea for it.'],
        ['B', 'It cut the amount of wasted food by about 40 percent in one semester.'],
        ['C', 'Student volunteers help run it.'],
        ['D', 'Food that is left over goes to people outside the school.'],
        ['E', 'It shows students weekly data on wasted food.'],
        ['F', 'Teachers say it has changed how students think about waste.']
      ],
      answer: ['A', 'C', 'F'],
      why: '(A) students designed…／The idea came from two students；(C) Volunteers from the student council…／Like Linwood\'s program, the shelf is run by student volunteers；(F) Teachers at both schools say the programs have changed the way students think about waste。(B)(E) 只有 Linwood，(D) 只有 Brookfield。'},
    short: {no: 50, stem: 'Why did many Brookfield students throw away apples?', mode: 'content',
      accept: ['not hungry', "weren't hungry", "wasn't hungry", 'not (feel/felt/feeling) (very/that/so/really) hungry', "weren't/wasn't/aren't/isn't/didn't/don't/doesn't (feel/felt/feeling) (very/that/so/really) hungry", 'no appetite', 'they (were/felt/are/feel) (already/too/so) full'],
      forms: ["werent/wasnt/arent/isnt/didnt/dont/were'nt/was'nt/did'nt (feel/felt) (very/that/so/really) hungry", 'not (feel/felt) (very/that/so/really) hunger/hungery/hungrey/hugry/hungy'],
      answer: 'Because they were not hungry at lunch.',
      why: '第三段：many classmates threw away apples simply because they were not hungry at lunch。'},
    evidence: ['Seeing the numbers go down every Friday motivated everyone', 'a problem they can solve', 'students designed a program', 'The idea came from two students', 'Like Linwood\'s program, the shelf is run by student volunteers', 'Teachers at both schools say the programs have changed the way students think about waste', 'because they were not hungry at lunch']},

  {id: 'gm3', zh: '學校該不該改成九點上課（論壇討論）', genre: '論壇討論（A–J）',
    title: 'Forum: Should our school start at 9:00 instead of 7:50?',
    intro: 'Moderator: The student council has proposed moving the start of the school day from 7:50 to 9:00 next semester. If nothing else changes, classes would end at 5:00 instead of 3:50. Before the council votes next month, we would like to hear from students, parents, and staff. Please keep your comments polite and to the point.',
    posts: [
      ['A', 'Jenny_K', 'I\'m all for a 9:00 start. Most mornings I\'m too drowsy to concentrate in first period, and studies on adolescent sleep say teenagers\' body clocks naturally shift later. One more hour of sleep would help me make the most of my classes.'],
      ['B', 'WeiTing_L', 'A later start sounds great, but only if the school day doesn\'t end later too. I take a bus home at 5:00, and the next one doesn\'t come until 6:30, so a later finish would mean waiting at the stop for over an hour.'],
      ['C', 'Mr_Ho (parent)', 'I\'d support the change as long as the school provides a supervised study room for students who arrive early. Many parents, including me, have to be at work by 8:00, so our kids would still be dropped off at 7:30.'],
      ['D', 'Coach_Lin (teacher)', 'Our basketball team practices outdoors after school. A 5:00 finish would leave us very little daylight in winter, and moving practice to early mornings would defeat the whole purpose of letting students sleep in.'],
      ['E', 'Priya_S', 'I commute almost an hour each way, so getting up at 6:00 is exhausting. A 9:00 start would be a huge relief, and I\'d happily give up some free time in the afternoon.'],
      ['F', 'Sam_R', 'Honestly, I doubt a later start would change anything. If school starts later, students will just stay up later playing games, and we\'ll be just as tired as before.'],
      ['G', 'Ms_Wu (school nurse)', 'Every week I see students who skipped breakfast and feel dizzy by third period. I\'m in favor of 9:00, provided that the cafeteria opens early enough to serve breakfast before class.'],
      ['H', 'Daniel_T', 'My cousin\'s school switched to a later start two years ago, and attendance in first period rose noticeably. I can\'t see any good reason not to follow their example.'],
      ['I', 'Kevin_H', 'I have piano lessons at 6:00 three times a week. If classes end at 5:00, I\'ll have to rush across town without dinner. I\'d rather keep things the way they are.'],
      ['J', 'Amy_C (council secretary)', 'I\'m staying neutral until the vote, but here are some numbers: in our survey, 68 percent of students want a later start, while 70 percent of parents worry about drop-off times.']
    ],
    summary: {
      text: 'The forum showed mixed opinions about a 9:00 start. Some participants, such as Jenny and Priya, were in favor, a few {0} the idea only under certain conditions, and Sam sounded {1} that the change would make any difference.',
      blanks: [
        {no: 47, from: 'support / favor', accept: ['supported', 'favored', 'favoured'], forms: ['support', 'supports', 'supporting', 'supportive', 'supporter', 'supporters', 'favor', 'favors', 'favoring'], wrong: ['supposed', 'suppose', 'supposes'],
          why: 'Mr_Ho 說 I\'d support the change as long as…（WeiTing 是 only if…、Ms_Wu 是 provided that…）；整段摘要用過去式（showed、were、sounded），所以是 supported（Ms_Wu 的 in favor 變成動詞 favored 也可以）。'},
        {no: 48, from: 'doubt', accept: ['doubtful'], forms: ['doubt', 'doubts', 'doubted', 'doubting'],
          why: 'Sam 說 I doubt a later start would change anything；sounded ___ that… 要形容詞，doubt 變成 doubtful。'}
      ]},
    multi: {no: 49, stem: 'From (A) to (J) in the discussion above, which ONES show support for a later start only under certain conditions?',
      lead: '請選出發言者姓名前的英文大寫字母（多選）。',
      options: [['A', 'Jenny_K'], ['B', 'WeiTing_L'], ['C', 'Mr_Ho'], ['D', 'Coach_Lin'], ['E', 'Priya_S'], ['F', 'Sam_R'], ['G', 'Ms_Wu'], ['H', 'Daniel_T'], ['I', 'Kevin_H'], ['J', 'Amy_C']],
      answer: ['B', 'C', 'G'],
      why: '(B) but only if the school day doesn\'t end later；(C) as long as the school provides a supervised study room；(G) provided that the cafeteria opens early：都是「有條件」支持。(A)(E)(H) 無條件贊成；(D)(F)(I) 反對或擔心；(J) 保持中立。'},
    short: {no: 50, stem: 'Which phrase in the discussion means "to use something as well as possible"?', mode: 'phrase',
      accept: ['make the most of'], forms: ['makes/made/making the most of', 'make the most'], answer: 'make the most of',
      why: 'Jenny 說 help me make the most of my classes：make the most of＝充分利用。'},
    evidence: ['I\'d support the change as long as the school provides a supervised study room', 'I doubt a later start would change anything', 'but only if the school day doesn\'t end later too', 'provided that the cafeteria opens early enough', 'make the most of my classes']},

  {id: 'gm4', zh: '兩位青少年發明者（兩則故事）', genre: '兩則人物故事',
    title: 'Small Ideas, Big Differences',
    intro: 'Many inventions begin not in laboratories but in everyday life, when someone notices a problem that others have learned to ignore. Here are the stories of two teenagers who did just that.',
    paragraphs: [
      'Yu-an\'s Talking Labels — When sixteen-year-old Chen Yu-an visited his grandmother in Tainan, he noticed that she kept a magnifying glass next to her medicine bottles. The labels were printed in tiny characters, and she often mixed up her pills. Yu-an, who had taught himself to code, spent his summer vacation building a free phone app that scans a label and reads the instructions aloud in Mandarin or Taiwanese. His first version frequently misread the characters, so he asked pharmacists at a local clinic to test it and point out mistakes. After six months of revisions, the app was accurate enough to be recommended by the clinic to its older patients. More than 20,000 people have downloaded it, and several pharmacies now print a code on their labels so that the app can read them more reliably. "I didn\'t invent anything complicated," Yu-an says. "I just listened to my grandmother."',
      'Amara\'s Cool Box — In the hot, crowded market near her home in Kano, seventeen-year-old Amara Obi watched vegetable sellers throw away tomatoes that had spoiled in the afternoon heat. Many of them could not afford electric refrigerators, and power cuts were common anyway. Amara built a cooler from two clay pots, a layer of wet sand, and a small solar-powered fan. As water evaporates from the sand, it draws heat away from the inner pot, a principle people have used for centuries. Her early models cracked, but after testing different kinds of clay with help from her science teacher, she produced a sturdy version that keeps vegetables fresh for up to a week. Today, more than forty sellers use her design, and a local charity has begun teaching other markets how to build it. "The idea was old," Amara admits. "What was new was making it work for the people around me."'
    ],
    summary: {
      text: 'Both teenagers solved everyday problems with simple ideas. In Amara\'s cooler, the {0} of water from wet sand carries heat away from the inner pot, and Yu-an\'s app became reliable enough to earn a {1} from a local clinic.',
      blanks: [
        {no: 47, from: 'evaporates', accept: ['evaporation'], forms: ['evaporate', 'evaporates', 'evaporated', 'evaporating'],
          why: '文中 As water evaporates from the sand, it draws heat away；the ___ of water 要名詞，evaporate 變成 evaporation。'},
        {no: 48, from: 'recommended', accept: ['recommendation'], forms: ['recommend', 'recommends', 'recommended', 'recommending', 'recommendations'],
          why: '文中 the app was accurate enough to be recommended by the clinic；earn a ___ 要單數名詞，recommend 變成 recommendation。'}
      ]},
    multi: {no: 49, stem: 'From (A) to (F) below, choose the ONES that are true for both Yu-an and Amara.',
      lead: '請選出對兩人都正確的選項（多選）。',
      options: [
        ['A', 'Their inventions run on solar power.'],
        ['B', 'They got the idea by noticing a problem that people around them had.'],
        ['C', 'They sell their inventions to make money.'],
        ['D', 'Their first versions did not work well.'],
        ['E', 'Professionals now recommend their inventions.'],
        ['F', 'Adults helped them improve their designs.']
      ],
      answer: ['B', 'D', 'F'],
      why: '(B) 看到奶奶靠放大鏡看藥瓶標籤／看到菜販丟掉熱壞的番茄；(D) frequently misread the characters／Her early models cracked；(F) pharmacists … test it and point out mistakes／with help from her science teacher。(A) 只有 Amara 用太陽能；(C) Yu-an 的 app 免費；(E) 只有 Yu-an 的 app 被診所推薦。'},
    short: {no: 50, stem: 'Which phrase in Yu-an\'s story means "confused one thing with another"?', mode: 'phrase',
      accept: ['mixed up'], forms: ['mix up', 'mixes up', 'mixing up'], answer: 'mixed up',
      why: '第一則故事：she often mixed up her pills（搞混）。'},
    evidence: ['As water evaporates from the sand', 'recommended by the clinic', 'she kept a magnifying glass next to her medicine bottles', 'watched vegetable sellers throw away tomatoes', 'His first version frequently misread the characters', 'Her early models cracked', 'asked pharmacists at a local clinic to test it', 'with help from her science teacher', 'she often mixed up her pills']},

  {id: 'gm5', zh: '無肉星期一（班級聊天室）', genre: '聊天室討論（A–H）',
    title: 'Class 2-7 Group Chat: How was the first Meat-Free Monday?',
    intro: 'Class rep Jason: The cafeteria tried its first Meat-Free Monday today, and the school wants to know whether students support making it a weekly event. Tell me what you honestly think, and please be specific about the food, not just the idea. I\'ll pass our opinions on to the student council on Friday.',
    posts: [
      ['A', 'Olivia', 'The mushroom burger was surprisingly juicy. I didn\'t even notice there was no beef until someone told me! If every Monday tastes like this, count me in. I\'d happily eat it once a week.'],
      ['B', 'Ethan', 'Honestly, I was starving by fourth period. Tofu and vegetables just aren\'t filling enough to sustain me through basketball practice, and I don\'t trust highly processed meat substitutes either. I\'d rather we went back to the old menu.'],
      ['C', 'Hannah', 'I hope we keep it. Today was the first time I actually finished my vegetables, and the spicy bean soup was the best thing the cafeteria has made all year.'],
      ['D', 'Marcus', 'My mom read that cutting out meat even once a week can reduce a family\'s carbon footprint. It won\'t solve climate change, but I think it\'s a small step worth taking together.'],
      ['E', 'Chloe', 'I already eat vegetarian twice a week at home because I choose to. Making it compulsory for everyone at school feels unfair, especially for athletes who need more protein. A choice should stay a choice.'],
      ['F', 'Daniel', 'I was absent today, so I didn\'t get to try the food. Does anyone know how much money the school saved? I\'d like to see the numbers before I decide either way.'],
      ['G', 'Priya', 'As a vegetarian, I finally had more than one choice at lunch instead of plain rice and cabbage. Please tell the council not to cancel it!'],
      ['H', 'Kevin', 'A single meatless day is merely a symbolic gesture; it won\'t save the planet. If the school really cares about the environment, it should start by getting rid of all the plastic packaging in the snack shop.']
    ],
    summary: {
      text: 'Reactions to the first Meat-Free Monday were mixed. To Olivia\'s {0}, the mushroom burger tasted so much like beef that she did not notice the difference, while Chloe complained about the {1} of making the event compulsory for every student.',
      blanks: [
        {no: 47, from: 'surprisingly', accept: ['surprise'], forms: ['surprised', 'surprising', 'surprisingly', 'surprises'],
          why: 'Olivia 說 The mushroom burger was surprisingly juicy；to one\'s surprise 是固定片語「令某人驚訝的是」，要名詞，surprisingly 變成 surprise。'},
        {no: 48, from: 'unfair', accept: ['unfairness'], forms: ['unfair', 'unfairly'], wrong: ['fair', 'fairness', 'far', 'fail', 'fairy'],
          why: 'Chloe 說 Making it compulsory for everyone at school feels unfair；the ___ of 要名詞，unfair 變成 unfairness（fair 意思相反）。'}
      ]},
    multi: {no: 49, stem: 'From (A) to (H) in the chat above, which ONES are in favor of keeping Meat-Free Monday?',
      lead: '請選出發言者姓名前的英文大寫字母（多選）。',
      options: [['A', 'Olivia'], ['B', 'Ethan'], ['C', 'Hannah'], ['D', 'Marcus'], ['E', 'Chloe'], ['F', 'Daniel'], ['G', 'Priya'], ['H', 'Kevin']],
      answer: ['A', 'C', 'D', 'G'],
      why: '(A) count me in；(C) I hope we keep it；(D) a small step worth taking；(G) Please tell the council not to cancel it。(B)(E) 反對；(H) 認為這樣救不了地球、應先處理塑膠包裝，沒有支持；(F) 要先看數字才決定，沒有表態。'},
    short: {no: 50, stem: 'Which phrase in the chat means "the total amount of greenhouse gases that a person\'s or group\'s activities release into the air"?', mode: 'phrase',
      accept: ['carbon footprint'], forms: ['carbon footprints', 'footprint'], answer: 'carbon footprint',
      why: 'Marcus 說 cutting out meat … can reduce a family\'s carbon footprint。'},
    evidence: ['The mushroom burger was surprisingly juicy', 'Making it compulsory for everyone at school feels unfair', 'count me in', 'I hope we keep it', 'a small step worth taking together', 'Please tell the council not to cancel it', 'carbon footprint']},

  {id: 'gm6', zh: '海獺與河狸（動物比較）', genre: '兩種動物比較',
    title: 'Nature\'s Engineers: Sea Otters and Beavers',
    paragraphs: [
      'Some animals shape their surroundings so strongly that their effect is far larger than their numbers would suggest. Scientists often describe beavers as "ecosystem engineers" and sea otters as a "keystone species." In both cases, removing the animal changes the whole system around it. Although one lives in the ocean and the other in fresh water, their stories have a surprising amount in common.',
      'Sea otters live along the coasts of the North Pacific and spend almost their entire lives in the water, floating on their backs and often using rocks as tools to crack open shellfish. A sea otter may eat about a quarter of its body weight every day. Among its favorite foods are sea urchins, which feed on kelp, a giant seaweed. Where otters are present, urchin numbers stay low and underwater kelp forests can thrive, providing shelter for many other species. Unlike most marine mammals, sea otters have no thick layer of fat; instead, they rely on extremely dense fur to stay warm. That fur was so valuable that hunters killed sea otters in huge numbers during the 1700s and 1800s; by 1911, only about 2,000 were left.',
      'Beavers, the largest rodents in North America, are famous for cutting down trees with their strong front teeth and building dams across streams. Some beaver dams stretch more than 100 meters. The dams create ponds and wetlands that slow down floods, store water during dry seasons, and become home to fish, frogs, and birds. Beavers are protected from cold water by thick, waterproof fur, which was once in great demand for making felt hats. Trappers caught them by the millions, and by the 1900s beavers had disappeared from much of Europe and North America.',
      'Where the animals vanished, rivers became drier and coastlines lost much of their kelp. Legal protection and reintroduction programs have since helped both species return to parts of their former range. As they come back, scientists are watching closely to see how rivers and coastlines change.'
    ],
    summary: {
      text: 'Hunting for the fur trade led to the near {0} of both animals. Thanks to legal protection, both species have since been {1} to parts of their former range.',
      blanks: [
        {no: 47, from: 'disappeared', accept: ['disappearance', 'vanishing'], forms: ['disappear', 'disappears', 'disappeared', 'disappearing', 'disappearances'],
          why: '文中 beavers had disappeared from much of Europe，海獺也只剩約 2,000 隻；the near ___ of 要名詞，disappear 變成 disappearance（vanish 變成動名詞 vanishing 也可以）。'},
        {no: 48, from: 'reintroduction / return', accept: ['reintroduced', 'returned'], forms: ['reintroduce', 'reintroduces', 'reintroducing', 'reintroduction', 'reintroductions', 'return', 'returns', 'returning'],
          why: '文中 Legal protection and reintroduction programs have since helped both species return；have been ___ 要被動的過去分詞，reintroduction 變成 reintroduced（return 變成 returned 也可以）。'}
      ]},
    multi: {no: 49, stem: 'From (A) to (F) below, choose the ONES that are true for both sea otters and beavers.',
      lead: '請選出對兩種動物都正確的選項（多選）。',
      options: [
        ['A', 'They use tools to get food.'],
        ['B', 'They are kept warm by thick fur.'],
        ['C', 'They were hunted in large numbers for their fur.'],
        ['D', 'They build structures that change the flow of water.'],
        ['E', 'Other species benefit from the way they shape their surroundings.'],
        ['F', 'Their populations have fully recovered across their former range.']
      ],
      answer: ['B', 'C', 'E'],
      why: '(B) dense fur／thick, waterproof fur；(C) 海獺被大量獵殺到只剩約 2,000 隻／河狸被捕捉數以百萬計；(E) 巨藻森林（海藻林）為許多物種提供遮蔽／池塘成為魚、蛙、鳥的家。(A) 只有海獺用石頭；(D) 只有河狸築壩；(F) 文中只說回到 parts of their former range。'},
    short: {no: 50, stem: 'According to the passage, which animal\'s numbers would probably rise if sea otters disappeared from an area?', mode: 'content',
      accept: ['urchin/urchins', 'sea urchin/urchins', 'sea urchins', 'urchins'], answer: 'Sea urchins.',
      why: '第二段：Where otters are present, urchin numbers stay low；海獺不見了，海膽就會變多（海藻林也跟著減少）。'},
    evidence: ['beavers had disappeared from much of Europe and North America', 'reintroduction programs have since helped both species return', 'they rely on extremely dense fur to stay warm', 'Beavers are protected from cold water by thick, waterproof fur', 'hunters killed sea otters in huge numbers', 'Trappers caught them by the millions', 'Where otters are present, urchin numbers stay low', 'providing shelter for many other species', 'become home to fish, frogs, and birds']},

  {id: 'gm7', zh: '暑期志工計畫（活動指南）', genre: '活動指南（A–F）',
    title: 'Riverside Youth Volunteer Programs: Summer Sign-Up',
    intro: 'Every summer, the Riverside City Volunteer Center matches high school students with local organizations. Volunteers earn service hours for their school records, but organizers say the real reward is something else. "Students discover that they have something valuable to offer," says coordinator Daniel Wu. "That is why so many of them come back year after year." This summer\'s programs are listed below.',
    sections: [
      ['A', 'Paws & Claws Shelter', 'Walk dogs, clean cages, and help shy cats get used to people so that they can be adopted. Because volunteers spend hours in rooms full of animals, they must not be allergic to animals. Training on how to handle nervous animals is given on the first day.'],
      ['B', 'Reading Buddies', 'Read picture books with children aged five to eight at the city library and help them choose books to borrow. Patience matters far more than perfect English or Mandarin.'],
      ['C', 'Riverbank Clean-Up', 'Collect litter along the Riverside Trail every Saturday and Sunday morning, and record what you find for a city research project on plastic pollution. Gloves and grabbers are provided, and families are welcome to join.'],
      ['D', 'Tech Helpers', 'Teach senior citizens at community centers how to make video calls, shop online safely, and recognize scam messages. Volunteers should be comfortable explaining the same steps several times.'],
      ['E', 'Community Kitchen', 'Prepare and serve meals for families in need. Volunteers receive basic food-safety training and must wear closed-toe shoes in the kitchen at all times. Each shift lasts about four hours.'],
      ['F', 'Museum Guides', 'After a two-week training course, lead short tours of the city history museum for visitors from abroad. Volunteers need good conversational English and a loud, clear voice.']
    ],
    outro: 'Applications close on June 10, and students may sign up for more than one program. During the first week, each volunteer is paired with an experienced mentor. "Pick something that makes you a little nervous," Wu advises. "That\'s usually where you grow the most."',
    summary: {
      text: 'Wu believes volunteering helps students discover their own {0}, since they find they have something to offer. The shelter, the kitchen, and the museum all make sure volunteers are properly {1} before they start.',
      blanks: [
        {no: 47, from: 'valuable', accept: ['value'], forms: ['valuable', 'values', 'valued', 'valuing'],
          why: 'Wu 說 Students discover that they have something valuable to offer；discover their own ___ 要名詞，valuable 變成 value（自我價值）。'},
        {no: 48, from: 'training / prepare', accept: ['trained', 'prepared'], forms: ['train', 'trains', 'training', 'trainer', 'trainers', 'prepare', 'preparing'],
          why: 'A 段 Training … is given on the first day、E 段 basic food-safety training、F 段 a two-week training course；are properly ___ 要被動的過去分詞，training 變成 trained。'}
      ]},
    multi: {no: 49, stem: 'Mei wants to (1) practice speaking English with people from other countries, (2) help her grandparents\' generation avoid being cheated online, and (3) spend weekend mornings outdoors. She is also allergic to cats. Which programs should she apply for?',
      lead: '請選出計畫名稱前的英文大寫字母（多選）。',
      options: [['A', 'Paws & Claws Shelter'], ['B', 'Reading Buddies'], ['C', 'Riverbank Clean-Up'], ['D', 'Tech Helpers'], ['E', 'Community Kitchen'], ['F', 'Museum Guides']],
      answer: ['C', 'D', 'F'],
      why: '和外國人說英文→F Museum Guides（visitors from abroad）；幫長輩避免網路詐騙→D Tech Helpers（recognize scam messages）；週末早上在戶外→C Riverbank Clean-Up（every Saturday and Sunday morning）。她對貓過敏，所以不選 A。'},
    short: {no: 50, stem: 'Which phrase in the passage means "become comfortable with something or someone new"?', mode: 'phrase',
      accept: ['get used to'], forms: ['gets used to', 'got used to', 'getting used to'], answer: 'get used to',
      why: 'A 段：help shy cats get used to people（習慣、適應）。'},
    evidence: ['something valuable to offer', 'Training on how to handle nervous animals is given on the first day', 'basic food-safety training', 'After a two-week training course', 'help shy cats get used to people', 'visitors from abroad', 'recognize scam messages', 'every Saturday and Sunday morning', 'they must not be allergic to animals']},

  {id: 'gm8', zh: '小鎮的無車星期日（新聞專題）', genre: '新聞專題（延伸題型，111–115 未出現）',
    title: 'Car-Free Sundays: One Town\'s Experiment',
    paragraphs: [
      'Last spring, the small coastal town of Kestrel Bay closed its main street to cars every Sunday from 8 a.m. to 6 p.m. The goal, according to Mayor Grace Tan, was to "give the street back to people." Six months later, the results are more complicated than either supporters or critics predicted.',
      'Families quickly embraced the idea. Children ride bicycles down the middle of the road, older residents bring folding chairs to chat in the sun, and a weekly farmers\' market now fills the space once used for parking. Air-quality sensors that students from the local high school placed along the street recorded noticeably lower pollution levels on Sundays than on other days of the week. Visitors from nearby cities have started coming too, many of them saying they first saw photos of the car-free street online.',
      'Business owners are divided. Cafés and ice cream shops report record sales, as people who once drove straight through now stroll and stop for a snack. But stores that sell large items, such as furniture and home appliances, say customers no longer visit on Sundays because they cannot park nearby. "Nobody carries a sofa home on a bicycle," complains one shop owner. A café owner across the street sees it differently: "For the first time in years, people actually linger here."',
      'Traffic has not simply disappeared, either. Many drivers now cut through the narrow side streets, and residents there say the noise has become unbearable on Sunday afternoons. Some have even started their own petition, which has already collected more than 600 signatures, asking the town to end the experiment. To ease the pressure, the town council is considering free shuttle buses from parking lots on the edge of town.',
      'Mayor Tan admits the plan needs adjusting. "An experiment is supposed to teach you something," she says. "We have learned a lot, and we are not giving up." The council plans to vote in March on whether the program should continue, and in what form.'
    ],
    summary: {
      text: 'The results did not match anyone\'s {0}: families loved the change, but furniture stores lost customers and side streets grew noisy. The mayor admits the plan needs a few {1}; the council, for example, is considering shuttle buses from parking lots outside the town.',
      blanks: [
        {no: 47, from: 'predicted', accept: ['predictions', 'prediction'], forms: ['predict', 'predicts', 'predicted', 'predicting'],
          why: '文中 more complicated than either supporters or critics predicted；anyone\'s ___ 要名詞，predict 變成 predictions（單數 prediction 也合語法）。'},
        {no: 48, from: 'adjusting', accept: ['adjustments'], forms: ['adjust', 'adjusts', 'adjusted', 'adjusting', 'adjustment'],
          why: '市長說 the plan needs adjusting；a few ___ 後面要複數可數名詞，adjusting 變成 adjustments（a few adjusting、a few adjustment 都不合文法）。'}
      ]},
    multi: {no: 49, stem: 'From (A) to (F) below, choose the ONES that the article reports as results of Car-Free Sundays.',
      lead: '請選出文章提到的結果（多選）。',
      options: [
        ['A', 'Pollution levels on the main street were lower on Sundays than on other days.'],
        ['B', 'Every shop on the main street earned more money.'],
        ['C', 'Some side streets became noisier.'],
        ['D', 'A weekly market started using the street.'],
        ['E', 'The town built new parking lots.'],
        ['F', 'The mayor decided to end the experiment.']
      ],
      answer: ['A', 'C', 'D'],
      why: '(A) recorded noticeably lower pollution levels on Sundays；(C) residents there say the noise has become unbearable；(D) a weekly farmers\' market now fills the space。(B) 家具店生意變差；(E) 只是考慮從鎮外停車場開接駁車；(F) 市長說 we are not giving up。'},
    short: {no: 50, stem: 'Why do some furniture store owners dislike Car-Free Sundays?', mode: 'content',
      accept: ["no/not/nowhere/cannot/can't/couldn't/cant/don't/doesn't/didn't/isn't/aren't/wasn't/weren't/won't/unable/hard/difficult/impossible/difficulty/without ... park/parking", 'park far (away)', "no/not/don't/doesn't/didn't/won't/can't/cannot/couldn't/cant/stop/stops/stopped ... visit/visits/visiting/come/comes/coming/shopping/buy/buys/buying", 'lost/lose/loses/losing/fewer/less ... customers/shoppers/buyers/business/sales/money', 'sales/business/profits/income ... drop/dropped/drops/fell/fall/falls/decreased/down/worse/bad/slow', 'carry/carries/carried/carrying/take/takes/took/taking/bring/brings/brought/bringing ... sofa/sofas/couch/couches/furniture/items/appliances/goods/products/them ... home', 'sofa/sofas/couch/couches ... home', 'carry/carries/carried/carrying/take/takes/took/taking/bring/brings/brought/bringing ... home on/by (a) bicycle/bicycles/bike/bikes', "cannot/can't/couldn't/cant/unable/not ... drive"], answer: 'Because customers cannot park nearby, so they no longer visit on Sundays.',
      why: '第三段：customers no longer visit on Sundays because they cannot park nearby。'},
    evidence: ['more complicated than either supporters or critics predicted', 'the plan needs adjusting', 'recorded noticeably lower pollution levels on Sundays', 'residents there say the noise has become unbearable', 'a weekly farmers\' market now fills the space once used for parking', 'customers no longer visit on Sundays because they cannot park nearby', 'we are not giving up']}
];
