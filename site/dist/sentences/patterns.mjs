const slots = value => value.split('|').map(item => item.split('~'));
const family = (core, title, note, left, right, forms) => ({
  core, title, note, slots: [slots(left), slots(right)], forms
});

export const PATTERNS = [
  family('CORE-016', '能力與時間', 'can、can’t 和 could 後都接原形動詞。問能力時把 can 放到主詞前。',
    'swim~游泳|drive~開車|cook~煮飯|practice English~練英文|draw~畫畫|play the piano~彈鋼琴|dance~跳舞|ride a bike~騎單車|study~讀書|run~跑步',
    'after work~下班後|at home~在家|in the evening~晚上|right now~現在|today~今天|on weekends~週末|before breakfast~早餐前|in the afternoon~下午|with a friend~跟朋友一起|on Fridays~週五',
    [['肯定', 'I can {a} {b}.'], ['否定', "I can't {a} {b}."], ['問對方', 'Can you {a} {b}?'], ['問一群人', 'Can we {a} {b}?']]),
  family('CORE-013', '請求取物', 'could 和 would you mind 都能讓請求較委婉。mind 後用 bringing。',
    'a blanket~一條毯子|a glass of water~一杯水|a chair~一張椅子|a pen~一枝筆|a towel~一條毛巾|a bowl~一個碗|a spoon~一支湯匙|a bag~一個袋子|a cup~一個杯子|a notebook~一本筆記本',
    'to the kitchen~到廚房|to the living room~到客廳|to the front desk~到櫃檯|to the table~到桌邊|to my room~到我房間|to the office~到辦公室|to the lobby~到大廳|to the meeting room~到會議室|over here~到這裡|upstairs~到樓上',
    [['同伴之間', 'Can you bring {a} {b}?'], ['禮貌請求', 'Could you bring {a} {b}, please?'], ['委婉', 'Would you mind bringing {a} {b}?'], ['主動提議', 'I can bring {a} {b}.']]),
  family('CORE-017', '約定日期與時間', '星期幾前用 on。問對方時，are 或 would 放在主詞前。',
    ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'the first', 'the tenth', 'the fifteenth'].map((v,i) => v + '~' + ['週一','週二','週三','週四','週五','週六','週日','一號','十號','十五號'][i]).join('|'),
    'at nine~九點|at ten~十點|at eleven~十一點|at noon~中午|at one~一點|at two~兩點|at three~三點|at four~四點|at five~五點|at six~六點',
    [['我有空', "I'm free on {a} {b}."], ['我沒空', "I'm not free on {a} {b}."], ['詢問', 'Are you free on {a} {b}?'], ['確認安排', 'Would {a} {b} work for you?']]),
  family('CORE-015', '喜好與活動', 'like 後可用 -ing 表示喜歡一項活動。第三人稱否定用 doesn’t like。',
    'going for a walk~散步|reading~閱讀|drawing~畫畫|taking photos~拍照|listening to music~聽音樂|writing~寫作|stretching~伸展|singing~唱歌|baking~烘焙|playing cards~玩撲克牌',
    'in the morning~早上|on Sundays~星期天|at night~晚上|after dinner~晚餐後|before lunch~午餐前|after school~放學後|during breaks~休息時間|on vacation~度假時|on rainy days~下雨時|in the summer~夏天',
    [['談自己', 'I like {a} {b}.'], ['談家人', 'My sister likes {a} {b}.'], ['提問', 'Do you like {a} {b}?'], ['否定', "I don't like {a} {b}."]]),
  family('CORE-020', '價格與數量', 'how much 問價錢。複數商品用 are 或 cost，金額數字用複數 dollars。',
    'notebooks~筆記本|pencils~鉛筆|postcards~明信片|stickers~貼紙|pens~原子筆|magnets~磁鐵|candles~蠟燭|mugs~馬克杯|apples~蘋果|oranges~柳橙',
    'two~兩份|three~三份|four~四份|five~五份|six~六份|seven~七份|eight~八份|nine~九份|ten~十份|twelve~十二份',
    [['問價', 'How much are {b} {a}?'], ['詢問費用', 'How much do {b} {a} cost?'], ['詢問供貨', 'Do you have {b} {a}?'], ['提出需求', "I'd like {b} {a}, please."]]),
  family('CORE-019', '金額與付款', 'each 指每一件。全組價格可用 in total，注意兩種用途。',
    'the mugs~馬克杯|the notebooks~筆記本|these candles~這些蠟燭|these postcards~這些明信片|the posters~海報|these bookmarks~這些書籤|these bags~這些袋子|the pens~筆|the bowls~碗|these tote bags~這些托特包',
    'two dollars~兩美元|three dollars~三美元|four dollars~四美元|five dollars~五美元|six dollars~六美元|seven dollars~七美元|eight dollars~八美元|nine dollars~九美元|ten dollars~十美元|twelve dollars~十二美元',
    [['單價', '{a} are {b} each.'], ['確認單價', 'Are {a} {b} each?'], ['全組價格', '{a} are {b} in total.'], ['確認全組價格', 'Do {a} come to {b} in total?']]),
  family('CORE-018', '過去、現在與未來的習慣', 'used to 接原形。現在的習慣可用 usually，未來打算可用 be going to。',
    'listen to the news~聽新聞|drink tea~喝茶|make coffee~煮咖啡|read~閱讀|cook~做飯|practice English~練英文|go for a walk~散步|call my parents~打給爸媽|check my email~查看郵件|stretch~伸展',
    'after lunch~午餐後|on Saturday mornings~週六早上|in the evening~傍晚|after work~下班後|before dinner~晚餐前|on Sundays~週日|in the morning~早上|before bed~睡前|after breakfast~早餐後|at noon~中午',
    [['過去習慣', 'I used to {a} {b}.'], ['現在習慣', 'I usually {a} {b}.'], ['未來打算', "I'm going to {a} {b}."], ['現在否定', "I don't usually {a} {b}."]]),
  family('CORE-023', '詢問地點', '問在哪裡可用 Where is…。描述位置可用 near，問這一帶是否有某處也能用 Is there…?。',
    'bank~銀行|café~咖啡店|pharmacy~藥局|bus stop~公車站|hotel~飯店|bookstore~書店|supermarket~超市|library~圖書館|bakery~麵包店|restaurant~餐廳',
    'the station~車站|the park~公園|the school~學校|the museum~博物館|the airport~機場|the hospital~醫院|the theater~劇院|the post office~郵局|the bridge~橋|the university~大學',
    [['詢問是否有', 'Is there a {a} near {b}?'], ['直接告知', "There's a {a} near {b}."], ['問最近的', "Where's the nearest {a} to {b}?"], ['客氣地問', 'Could you tell me if there is a {a} near {b}?']])
].map((pattern, i) => ({...pattern, id: 'PATTERN-' + String(i + 1).padStart(3, '0')}));

export function buildSentence(pattern, first, second, form) {
  const line = pattern.forms[form][1].replace('{a}', pattern.slots[0][first][0]).replace('{b}', pattern.slots[1][second][0]);
  return line[0].toUpperCase() + line.slice(1);
}
