// 八階段主線。hours 是劍橋英語公布的「從零開始累計」指導學習時數範圍；words 與 volume 是本站編排的規劃值。
export const STAGES = [
  {
    id: 's1', n: 1, cefr: 'Pre-A1', name: '開口第一句', hours: null, words: 300, minWords: 6,
    goal: '認得字母的聲音，說得出名字、數量、位置和一天的作息。',
    can: { listen: '聽懂慢速的問候、數字和位置', speak: '用背過的短句介紹自己', read: '看懂單字和很短的句子', write: '抄寫並改寫三到四個短句' },
    volume: { words: 2000, hours: 10 },
    boosts: [['listen', '自然拼讀與發音', '#phonics', '先把字母和聲音連起來'], ['words', '國小核心字卡', '#wordaudio/elementary-001', '每天 10 個，聽著讀'], ['speak', '短句核心 30', 'sentences/', '挑 3 句大聲說'], ['read', '第 1 段闖關', 'quest/#learn/s1', '用題目複習剛學的句子']],
    outside: [['Starfall', 'https://www.starfall.com/h/', '字母與拼讀動畫，看圖就懂'], ['Unite for Literacy', 'https://www.uniteforliteracy.com/', '附朗讀的極短圖畫書，一天一本']]
  },
  {
    id: 's2', n: 2, cefr: 'A1', name: '日常應對', hours: [90, 100], words: 1000, minWords: 25,
    goal: '認識新朋友、搭車、描述物品，也能邀約和婉拒。',
    can: { listen: '聽懂對方放慢說的日常問答', speak: '問答個人資料、習慣和正在做的事', read: '讀懂短訊息和簡單介紹', write: '寫一則 30 字左右的訊息' },
    volume: { words: 15000, hours: 20 },
    boosts: [['speak', '生活 300 句', 'sentences/', '每天挑一個情境練 5 句'], ['listen', '聽說讀實戰：起步', 'fluency/#band/starter', '點餐、問路的完整任務'], ['read', '分級故事', 'quest/#stories', '一天一篇短故事'], ['words', '圖像聯想記憶', 'mnemonics/', '記不住的字用口訣補']],
    outside: [['StoryWeaver', 'https://storyweaver.org.in/', '依程度挑圖畫書，Level 1–2 開始'], ['News in Levels', 'https://www.newsinlevels.com/', '從 Level 1 讀短新聞並聽錄音']]
  },
  {
    id: 's3', n: 3, cefr: 'A2', name: '說清楚一件事', hours: [180, 200], words: 2000, minWords: 45,
    goal: '說過去的經歷、比較選擇、讀公告、看診，並安排計畫。',
    can: { listen: '抓到日常對話的重點和細節', speak: '連續說 30 秒，把事情交代完整', read: '讀懂公告、短信和小故事', write: '寫 50 字左右有順序的短文' },
    volume: { words: 60000, hours: 40 },
    boosts: [['words', '國中 2,000 字', '#flashcards', '先回想再看答案'], ['read', '文法教室', '#grammar', '卡住的文法點進去查'], ['listen', '會話與跟讀', '#listening', '一次一段，先聽再跟讀'], ['write', '國中英語路線', '#jh/path', '依單元補句型與練習']],
    outside: [['VOA Learning English', 'https://learningenglish.voanews.com/', '放慢語速的新聞與故事'], ['ELLLO', 'https://elllo.org/', '各國口音的短對話，附逐字稿']]
  },
  {
    id: 's4', n: 4, cefr: 'B1', name: '有條理地表達', hours: [350, 400], words: 3000, minWords: 65,
    goal: '講故事、表達看法、處理客訴，也能轉述讀過的內容。',
    can: { listen: '聽懂訪談和討論的主要觀點', speak: '說一分鐘，有理由、例子和轉折', read: '讀懂一般說明文的結構', write: '寫 80 字左右的段落，有主題和例子' },
    volume: { words: 200000, hours: 80 },
    boosts: [['listen', '聽說讀實戰：進階', 'fluency/#band/intermediate', '一次盲聽，再回應'], ['words', '字根與字族', 'roots/', '用零件認識新字'], ['write', '雙語短讀與造句', 'fluency/#workshop', '把語塊換進自己的句子'], ['read', '第 6 段闖關', 'quest/#learn/s6', '練習推論和長句']],
    outside: [['BBC Learning English', 'https://www.bbc.co.uk/learningenglish', '6 Minute English 附逐字稿'], ['ER Central', 'https://er-central.com/', '依程度挑分級讀物，累積閱讀量'], ['Simple English Wikipedia', 'https://simple.wikipedia.org/', '挑有興趣的主題讀']]
  },
  {
    id: 's5', n: 5, cefr: 'B2', name: '在工作與學業中使用', hours: [500, 600], words: 5000, minWords: 80,
    goal: '判讀數據、給回饋、提案，也讀得出含蓄的評價。',
    can: { listen: '聽懂正常語速的會議和報導', speak: '提案兩分鐘，並回應質疑', read: '分辨事實、解讀和限制', write: '寫 80–100 字的評論或專業郵件' },
    volume: { words: 500000, hours: 120 },
    boosts: [['listen', '美語新聞與連音', 'immersion/#news', '先盲聽，再解開連音'], ['speak', '情境案件', 'fluency/#cases', '分支對話，練臨場反應'], ['words', '高中 3,000 字', '#words', '選高中程度搜尋與複習'], ['write', '考試寫作批改表', '#benchmark', '對照評分項目修改']],
    outside: [['PBS NewsHour', 'https://www.pbs.org/newshour/', '完整報導，多數附逐字稿'], ['TED Talks', 'https://www.ted.com/talks', '先看一次不開字幕'], ['Khan Academy', 'https://www.khanacademy.org/', '用英文學一門你懂的科目']]
  },
  {
    id: 's6', n: 6, cefr: 'C1', name: '精準與分寸', hours: [700, 800], words: 7000, minWords: 95,
    goal: '拆解論證、調解分歧、整合來源，依場合切換說法。',
    can: { listen: '聽講座能抓出架構和限定條件', speak: '替雙方轉述，並找出共同問題', read: '看出讓步、暗示和論證跳躍', write: '寫 100 字以上有分寸的論述或摘要' },
    volume: { words: 1000000, hours: 200 },
    boosts: [['write', 'C1→C2 精進課程', '#advanced', '跨文本綜合摘要，附四項評分表'], ['read', '英美雜誌長文', 'immersion/#magazine', '看出文章怎麼推進'], ['speak', '日常與交心', 'immersion/#connect', '練習語氣和潛台詞'], ['words', '全英文學習', 'EN/', '用英文解釋學新字']],
    outside: [['The Conversation', 'https://theconversation.com/', '學者寫給大眾的短文，適合練摘要'], ['LibriVox', 'https://librivox.org/', '公版書有聲書，邊聽邊讀'], ['American Rhetoric', 'https://www.americanrhetoric.com/', '演講原音與講稿']]
  },
  {
    id: 's7', n: 7, cefr: 'C2', name: '掌握弦外之音', hours: [1000, 1200], words: 9000, minWords: 100,
    goal: '調整確定程度、讀出沒說的話、替對手說到最好，並親手改好自己的稿子。',
    can: { listen: '聽懂快速交鋒和言外之意', speak: '即席重述對方最強的論點再反駁', read: '讀小說時讀出人物沒說的話', write: '為不同讀者改寫，並說明每項取捨' },
    volume: { words: 1500000, hours: 250 },
    boosts: [['listen', '美劇實境', 'immersion/#drama', '潛台詞、反諷和連音'], ['write', 'C1→C2 精進課程', '#advanced', '每件作品都修兩輪'], ['read', 'GRE 論證閱讀', 'quest/#exams/gre', '練習高密度文字'], ['words', '間隔回想庫', 'immersion/#recall', '收藏自己遇到的說法']],
    outside: [['Aeon', 'https://aeon.co/', '長篇思想文章，練習替作者寫一句話主旨'], ['Project Gutenberg', 'https://www.gutenberg.org/', '挑一位作者，讀完一整本'], ['YouGlish', 'https://youglish.com/', '查一個說法在真實影片中怎麼念']]
  },
  {
    id: 's8', n: 8, cefr: '近母語', name: '有自己的聲音', hours: null, words: 12000, minWords: 110,
    goal: '接得住玩笑、說得出安慰、能即席致詞，寫出聽得出是你的英文。',
    can: { listen: '跟得上熟人之間的省略、玩笑和各地口音', speak: '即席致詞有起伏，語氣轉得過來', read: '辨認作者的聲音、典故和反諷', write: '修稿到不需別人代改，且保有個人風格' },
    volume: { words: 2000000, hours: 300 },
    boosts: [['speak', '日常與交心', 'immersion/#connect', '三層語域，換說法練習'], ['listen', '美劇實境', 'immersion/#drama', '關掉文字，再說一次對白'], ['write', '高階寫作工坊', '#masterclass', '把舊作拿出來重寫'], ['read', '英美雜誌長文', 'immersion/#magazine', '分析作者如何建立語氣']],
    outside: [['LibriVox', 'https://librivox.org/', '聽不同口音朗讀同一部作品'], ['Aeon', 'https://aeon.co/', '讀完寫一段回應'], ['Project Gutenberg', 'https://www.gutenberg.org/', '精讀散文，朗讀後模仿節奏，再寫自己的']]
  }
];
export const STAGE_BY_ID = new Map(STAGES.map(s => [s.id, s]));
export const SKILLS = { listen: '聽', speak: '說', read: '讀', write: '寫', words: '字彙' };
export const STEPS = [
  { id: 'listen', label: '聽', min: 5 },
  { id: 'read', label: '讀', min: 6 },
  { id: 'sound', label: '音與句型', min: 6 },
  { id: 'say', label: '說', min: 6 },
  { id: 'write', label: '寫', min: 10 }
];
