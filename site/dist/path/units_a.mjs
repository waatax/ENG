// 主線單元：Pre-A1、A1、A2。全部原創。
// 每題的第一個選項是正解，畫面會依固定種子重排。text 內的「名字|」是說話者，不會被朗讀。
export const UNITS_A = [
  // ───────────── 1 Pre-A1 ─────────────
  {
    id: 's1-u1', stage: 's1', title: 'Hello, I’m Mei', zh: '打招呼、說名字', can: '見面時說出自己的名字，也聽得出對方的名字。',
    text: [['Mei|Hello! I’m Mei.', '你好！我是 Mei。'], ['Tom|Hi, Mei. I’m Tom.', '嗨，Mei。我是 Tom。'], ['Mei|Nice to meet you, Tom.', '很高興認識你，Tom。'], ['Tom|Nice to meet you, too.', '我也很高興認識你。'], ['Mei|See you later!', '待會見！'], ['Tom|Bye!', '再見！']],
    gist: { q: '這兩個人在做什麼？', o: ['第一次見面，互相介紹', '老朋友見面，約去吃飯', '客人向店員問東西在哪'], why: '兩人都說了 I’m＋名字，又說 Nice to meet you，這是初次見面說的話。' },
    detail: { q: 'Tom 聽到 Nice to meet you 後怎麼回答？', o: ['Nice to meet you, too.', 'See you later!', 'Hello! I’m Mei.'], why: '同樣的話回給對方時，後面加 too，表示「我也是」。' },
    sound: { t: '/m/ 與 /n/：雙唇閉上或舌尖頂住', tip: '說 Mei 時雙唇先閉起來。說 nice 時嘴唇張開，舌尖頂在上排牙齒後面。', lines: ['me / knee', 'my / nigh', 'Mei, nice, name'] },
    pattern: { p: 'I’m ＋ 名字', tip: 'I’m 是 I am 的縮寫，說話時幾乎都用縮寫。', ex: [['I’m Lily.', '我是 Lily。'], ['I’m a student.', '我是學生。']] },
    chunks: [['Nice to meet you.', '很高興認識你。'], ['I’m Mei.', '我是 Mei。'], ['See you later!', '待會見！'], ['You, too.', '你也是。']],
    say: { task: '向新同學打招呼，說出名字，再說很高興認識對方。', points: ['有打招呼', '說了 I’m＋自己的名字', '說了 Nice to meet you'], model: 'Hi! I’m Leo. Nice to meet you.' },
    write: { task: '寫三句話介紹自己：打招呼、名字、很高興認識你。', checks: ['句子開頭用大寫', 'I’m 的 I 大寫，也有撇號', '句尾有句點或驚嘆號'], model: 'Hello! I’m Lily. Nice to meet you.' }
  },
  {
    id: 's1-u2', stage: 's1', title: 'Two teas, please', zh: '點飲料、聽數字', can: '用一句話點東西，聽懂簡單的數量。',
    text: [['Clerk|Hi! What would you like?', '嗨！你想要什麼？'], ['Ben|Two teas, please.', '兩杯茶，謝謝。'], ['Clerk|Hot or cold?', '熱的還是冰的？'], ['Ben|One hot, one cold.', '一杯熱的，一杯冰的。'], ['Clerk|OK. That’s five dollars.', '好的。一共五元。'], ['Ben|Here you are. Thank you!', '給你。謝謝！']],
    gist: { q: 'Ben 在哪裡？', o: ['飲料店', '學校教室', '公車上'], why: '店員問要什麼，Ben 說 Two teas, please，再付錢，所以是在買飲料。' },
    detail: { q: 'Ben 買了什麼？', o: ['一杯熱茶、一杯冰茶', '兩杯熱茶，沒有冰茶', '五杯冰茶，都要加糖'], why: '他說 One hot, one cold。five 是五元，不是五杯。' },
    sound: { t: '/t/ 與 /d/：有沒有震動', tip: '手摸喉嚨。說 two 時送氣、喉嚨不震動，說 do 時喉嚨震動。', lines: ['two / do', 'ten / den', 'tea, two, dollars'] },
    pattern: { p: '數量 ＋ 東西 ＋ please', tip: '兩個以上的東西，字尾通常加 s。', ex: [['One coffee, please.', '一杯咖啡，謝謝。'], ['Two eggs, please.', '兩顆蛋，謝謝。']] },
    chunks: [['Two teas, please.', '兩杯茶，謝謝。'], ['Hot or cold?', '熱的還是冰的？'], ['Here you are.', '給你。（遞東西時）'], ['That’s five dollars.', '一共五元。']],
    say: { task: '點兩樣東西，並說清楚數量。', points: ['說了數量', '說了東西的名稱', '最後有 please'], model: 'One coffee and two eggs, please.' },
    write: { task: '寫一張點餐小紙條，寫出兩樣東西和數量。', checks: ['有寫數量', '兩個以上的東西有加 s', '有 please'], model: 'Two teas and one sandwich, please.' }
  },
  {
    id: 's1-u3', stage: 's1', title: 'This is my family', zh: '介紹家人', can: '指著照片介紹家人，說出名字和關係。',
    text: [['This is my family.', '這是我的家人。'], ['This is my mom. Her name is Amy.', '這是我媽媽。她叫 Amy。'], ['This is my dad. His name is Jack.', '這是我爸爸。他叫 Jack。'], ['I have one brother.', '我有一個兄弟。'], ['He is ten.', '他十歲。'], ['We have a cat, too!', '我們還有一隻貓！']],
    gist: { q: '說話的人在介紹什麼？', o: ['家人', '同學', '老師'], why: '第一句就說 This is my family，後面依序介紹 mom、dad 和 brother。' },
    detail: { q: '誰十歲？', o: ['兄弟', '爸爸', '那隻貓'], why: 'I have one brother 後面接 He is ten，He 指的是 brother。' },
    sound: { t: '/ɪ/ 與 /iː/：短而鬆、長而緊', tip: '說 his 時嘴巴放鬆、聲音短。說 he 時嘴角往兩旁拉、聲音長。', lines: ['sit / seat', 'his / he’s', 'This is his seat.'] },
    pattern: { p: 'This is my ＋ 家人', tip: '他的用 his，她的用 her。', ex: [['This is my sister. Her name is Joy.', '這是我的姊妹，她叫 Joy。'], ['This is my friend. His name is Sam.', '這是我的朋友，他叫 Sam。']] },
    chunks: [['This is my mom.', '這是我媽媽。'], ['Her name is Amy.', '她叫 Amy。'], ['I have one brother.', '我有一個兄弟。'], ['He is ten.', '他十歲。']],
    say: { task: '介紹一位家人：關係、名字、幾歲。', points: ['用了 This is my …', '說對了 his 或 her', '說出年齡'], model: 'This is my sister. Her name is Joy. She is eight.' },
    write: { task: '寫三句話介紹一位家人或朋友。', checks: ['人名開頭大寫', 'his／her 沒有用反', '每句都有動詞 is 或 have'], model: 'This is my dad. His name is Jack. He is a cook.' }
  },
  {
    id: 's1-u4', stage: 's1', title: 'Where is my bag?', zh: '找東西、說位置', can: '問東西在哪裡，聽懂 in、on、under。',
    text: [['Ann|Where is my bag?', '我的包包在哪裡？'], ['Dad|Is it on the chair?', '在椅子上嗎？'], ['Ann|No, it isn’t.', '不在。'], ['Dad|Look! It’s under the table.', '你看！在桌子下面。'], ['Ann|Oh, yes! And my phone?', '喔，對！那我的手機呢？'], ['Dad|It’s in your hand!', '在你手上！']],
    gist: { q: 'Ann 在做什麼？', o: ['找東西', '寫功課', '買包包'], why: '她問 Where is my bag，又問手機在哪裡，都是在找東西。' },
    detail: { q: '包包在哪裡？', o: ['桌子下面', '椅子上', '手上'], why: 'on the chair 得到的回答是 No。Dad 接著說 It’s under the table。手上的是手機。' },
    sound: { t: '/æ/：嘴巴張大', tip: '說 bag 時嘴巴張大，下巴往下。嘴巴太小會變成 beg。', lines: ['bag / beg', 'man / men', 'My bag is in the van.'] },
    pattern: { p: 'It’s in / on / under ＋ 地方', tip: 'in 是裡面，on 是貼著上面，under 是下面。', ex: [['It’s in the box.', '在盒子裡。'], ['It’s on the desk.', '在書桌上。']] },
    chunks: [['Where is my bag?', '我的包包在哪裡？'], ['It’s under the table.', '在桌子下面。'], ['Is it on the chair?', '在椅子上嗎？'], ['No, it isn’t.', '不，不在。']],
    say: { task: '看看四周，說出三樣東西的位置。', points: ['用了 in、on 或 under', '說了三樣東西', '每句都有 is'], model: 'My book is on the desk. My bag is under the chair. My phone is in my hand.' },
    write: { task: '寫兩句話，告訴家人兩樣東西在哪裡。', checks: ['位置字用對了', '東西前面有 my、your 或 the', '每句都有 is'], model: 'Your keys are on the table. My bag is under the bed.' }
  },
  {
    id: 's1-u5', stage: 's1', title: 'My day', zh: '一天三件事', can: '用簡單句說出每天做的事和時間。',
    text: [['I get up at seven.', '我七點起床。'], ['I eat bread and drink milk.', '我吃麵包、喝牛奶。'], ['I go to school at eight.', '我八點去上學。'], ['I like lunch!', '我喜歡午餐！'], ['At night, I read a book.', '晚上我看書。'], ['I go to bed at ten.', '我十點上床睡覺。']],
    gist: { q: '這段話在說什麼？', o: ['每天做的事', '昨天的旅行', '最喜歡的動物'], why: '從 get up 說到 go to bed，都是一天裡固定做的事。' },
    detail: { q: '他幾點去上學？', o: ['八點', '七點', '十點'], why: '七點是 get up，十點是 go to bed。go to school 後面說的是 at eight。' },
    sound: { t: '/r/ 與 /l/：舌頭碰不碰', tip: '說 read 時舌頭往後捲，不碰上面。說 lead 時舌尖頂住上排牙齒後面。', lines: ['read / lead', 'right / light', 'I read at night. I like light.'] },
    pattern: { p: 'I ＋ 動作 ＋ at ＋ 時間', tip: '每天做的事用動詞原來的樣子。', ex: [['I eat lunch at twelve.', '我十二點吃午餐。'], ['I sleep at eleven.', '我十一點睡覺。']] },
    chunks: [['I get up at seven.', '我七點起床。'], ['I go to school at eight.', '我八點去上學。'], ['At night, I read a book.', '晚上我看書。'], ['I go to bed at ten.', '我十點上床睡覺。']],
    say: { task: '說出你一天裡的三件事，至少一件有時間。', points: ['說了三件事', '至少一件有 at＋時間', '每句都從 I 開始'], model: 'I get up at six. I drink coffee. I go to work at eight.' },
    write: { task: '寫三句話，說說你的一天。', checks: ['I 都有大寫', '時間前面有 at', '每句都有句點'], model: 'I get up at seven. I go to work at nine. At night, I watch TV.' }
  },
  // ───────────── 2 A1 ─────────────
  {
    id: 's2-u1', stage: 's2', title: 'A new neighbor', zh: '認識新鄰居', can: '問答姓名、來自哪裡、工作和住處。',
    text: [['Rosa|Hi! Are you new here?', '嗨！你是新搬來的嗎？'], ['Ken|Yes, I am. I’m Ken. I live on the third floor.', '對。我是 Ken，住三樓。'], ['Rosa|I’m Rosa. Where are you from, Ken?', '我是 Rosa。Ken，你從哪裡來？'], ['Ken|I’m from Taiwan. I’m a nurse at the city hospital.', '我來自台灣，在市立醫院當護理師。'], ['Rosa|Really? My sister works there, too! She’s a doctor.', '真的嗎？我姊妹也在那裡上班！她是醫生。'], ['Ken|What a small world! What do you do, Rosa?', '世界真小！Rosa，你做什麼工作？'], ['Rosa|I have a small bakery on Green Street. Come and visit!', '我在綠街開一家小麵包店。來坐坐吧！']],
    gist: { q: '這兩個人是什麼關係？', o: ['剛認識的鄰居', '多年的老同學', '醫生和他的病人'], why: 'Rosa 問 Are you new here，Ken 說自己住三樓，兩人又互報名字，是剛認識的鄰居。' },
    detail: { q: '誰在醫院上班？', o: ['Ken 和 Rosa 的姊妹', 'Ken 和 Rosa', '只有 Rosa'], why: 'Ken 是護理師，Rosa 說 My sister works there, too。Rosa 自己開麵包店。' },
    sound: { t: '問句的語調', tip: 'Are you …? 這類問句句尾往上揚。Where、What 開頭的問句句尾通常往下降。', lines: ['Are you new here? ↗', 'Where are you from? ↘', 'What do you do? ↘'] },
    pattern: { p: 'What do you do?', tip: '這句是問職業，不是問「你在做什麼」。問現在的動作用 What are you doing?', ex: [['What do you do? — I’m a teacher.', '你做什麼工作？我是老師。'], ['She works at a bank.', '她在銀行上班。']] },
    chunks: [['Where are you from?', '你從哪裡來？'], ['What do you do?', '你做什麼工作？'], ['I live on the third floor.', '我住三樓。'], ['What a small world!', '世界真小！']],
    say: { task: '向新鄰居介紹自己：來自哪裡、住哪裡、做什麼，再反問一個問題。', points: ['說了來自哪裡和住處', '說了工作或就讀的學校', '問了對方一個問題'], model: 'Hi, I’m Amy. I’m from Tainan, and I live on the second floor. I’m a student. What do you do?' },
    write: { task: '寫一段自我介紹，貼在新社區的公布欄。', checks: ['寫了名字、來處和工作', 'am／is 沒有漏掉', '地名開頭有大寫'], model: 'Hello, everyone! My name is Ken, and I’m from Taiwan. I live on the third floor. I’m a nurse at the city hospital. I like cooking and music. Please say hi!' }
  },
  {
    id: 's2-u2', stage: 's2', title: 'Is this seat free?', zh: '搭車與確認站名', can: '在車上問座位、站數和下車地點。',
    text: [['Lin|Excuse me. Is this seat free?', '不好意思，這個位子有人坐嗎？'], ['Man|Yes, it is. Please sit down.', '沒有人坐，請坐。'], ['Lin|Thank you. Does this bus go to the museum?', '謝謝。這班公車到博物館嗎？'], ['Man|Yes, it does. It’s four stops from here.', '有到，從這裡過去四站。'], ['Lin|Great. Do I get off at Park Road?', '太好了。我是在公園路下車嗎？'], ['Man|No, that’s one stop too early. Get off at River Street.', '不是，那樣早一站。請在河街下車。'], ['Lin|River Street. Got it. Thanks for your help!', '河街，知道了。謝謝你幫忙！'], ['Man|No problem. The museum is right across the street.', '不客氣。博物館就在正對面。']],
    gist: { q: 'Lin 最想知道什麼？', o: ['要在哪一站下車', '博物館幾點鐘開門', '從這裡坐車要多少錢'], why: '她先確認公車有到博物館，再問是不是在公園路下車，重點是下車的站。' },
    detail: { q: '為什麼不能在 Park Road 下車？', o: ['還差一站才到', '公車不停那裡', '已經過站了'], why: 'one stop too early 是「早了一站」，也就是還要再坐一站。' },
    sound: { t: '連音：子音接母音', tip: '前一個字尾的子音會接到下一個字的母音，get off 聽起來像 ge-toff。', lines: ['get off', 'this is it', 'four stops from here'] },
    pattern: { p: 'Does this ＋ 車 ＋ go to …?', tip: '前面用了 does，後面的 go 就不加 es。', ex: [['Does this train go to the airport?', '這班火車到機場嗎？'], ['Yes, it does. / No, it doesn’t.', '有到。／沒有到。']] },
    chunks: [['Is this seat free?', '這個位子有人坐嗎？'], ['Get off at River Street.', '在河街下車。'], ['It’s four stops from here.', '從這裡過去四站。'], ['Got it. Thanks for your help!', '知道了，謝謝你幫忙！']],
    say: { task: '你在公車上。問這班車到不到醫院、要坐幾站，再重複一次確認。', points: ['用 Does this bus go to …? 發問', '問了站數或下車站', '重複答案確認'], model: 'Excuse me. Does this bus go to the hospital? How many stops is it? Three stops? Got it. Thank you!' },
    write: { task: '寫一則訊息告訴朋友怎麼搭公車到你家。', checks: ['寫了搭哪一班車', '寫了幾站和下車站名', '用了 Take、Get off 這類直接的動詞'], model: 'Hi, Ben! Take bus 12 at the train station. It’s five stops. Get off at Lake Road. My home is across the street. Call me when you get there!' }
  },
  {
    id: 's2-u3', stage: 's2', title: 'Nora’s Saturday', zh: '習慣與頻率', can: '說明自己或別人固定做的事和頻率。',
    text: [['Nora works from Monday to Friday, so she loves Saturdays.', 'Nora 週一到週五上班，所以她很愛星期六。'], ['She usually gets up at nine and makes a big breakfast.', '她通常九點起床，做一頓豐盛的早餐。'], ['After that, she cleans her room and washes her clothes.', '之後她打掃房間、洗衣服。'], ['In the afternoon, she always meets her friend Eva.', '下午她總是和朋友 Eva 見面。'], ['They sometimes play tennis, but they never play in the rain.', '她們有時候打網球，但下雨天從來不打。'], ['On rainy days, they go to a cafe and talk for hours.', '下雨的日子，她們去咖啡店聊上好幾個小時。'], ['Nora doesn’t cook in the evening. She orders noodles and watches a movie.', '晚上 Nora 不煮飯，她叫麵來吃，邊看電影。']],
    gist: { q: '這篇短文主要在說什麼？', o: ['Nora 星期六通常怎麼過', 'Nora 為什麼換工作', 'Nora 怎麼學會打網球'], why: '全文依照早上、下午、晚上，說明她星期六固定做的事。' },
    detail: { q: '下雨時 Nora 和 Eva 會做什麼？', o: ['去咖啡店聊天', '照樣去公園打網球', '留在家裡煮麵、看電影'], why: '文中說她們 never play in the rain，On rainy days 就去咖啡店。' },
    sound: { t: '字尾 -s 的三種念法', tip: 'gets 念 /s/，loves 念 /z/，washes 多一個音節，念 /ɪz/。', lines: ['gets, makes, talks', 'loves, cleans, orders', 'washes, watches'] },
    pattern: { p: 'She usually ＋ 動詞s', tip: '頻率字放在一般動詞前面。never 已經有否定的意思，不再加 doesn’t。', ex: [['He always walks to work.', '他總是走路上班。'], ['We never eat late.', '我們從不太晚吃飯。']] },
    chunks: [['She usually gets up at nine.', '她通常九點起床。'], ['They talk for hours.', '她們聊上好幾個小時。'], ['On rainy days, I stay home.', '下雨天我待在家。'], ['After that, I clean my room.', '之後我打掃房間。']],
    say: { task: '說說一位朋友或家人週末怎麼過，用三個不同的頻率字。', points: ['動詞有加 s', '用了三個頻率字', '依時間順序說'], model: 'My brother usually gets up late on Sundays. He always eats noodles for lunch. He sometimes plays basketball, but he never cleans his room!' },
    write: { task: '寫你星期天通常做的事，至少四句。', checks: ['至少用了兩個頻率字', '有 In the afternoon 或 After that 這類時間字', '主詞和動詞一致'], model: 'On Sundays, I usually get up at eight. I always call my mom after breakfast. In the afternoon, I sometimes go to the park with my dog. I never work on Sundays. After dinner, I read a book.' }
  },
  {
    id: 's2-u4', stage: 's2', title: 'A lost umbrella', zh: '描述物品', can: '說明遺失物的顏色、大小和地點。',
    text: [['Clerk|Lost and Found. Can I help you?', '失物招領處，需要幫忙嗎？'], ['Jay|Yes, please. I can’t find my umbrella.', '麻煩你，我找不到我的雨傘。'], ['Clerk|What does it look like?', '它長什麼樣子？'], ['Jay|It’s long and dark blue. It has a wooden handle.', '長的，深藍色，有木頭握把。'], ['Clerk|We have three blue umbrellas here. Is there a name on it?', '我們這裡有三把藍色的傘。上面有名字嗎？'], ['Jay|No, but there is a small white cat near the handle.', '沒有，不過握把旁邊有一隻白色小貓的圖案。'], ['Clerk|Ah, is this one yours?', '啊，這把是你的嗎？'], ['Jay|Yes, that’s mine! Thank you so much.', '對，那是我的！太感謝了。']],
    gist: { q: 'Jay 為什麼來這裡？', o: ['找回他的雨傘', '買一把新的藍色雨傘', '把撿到的雨傘交給店員'], why: '他一開始就說 I can’t find my umbrella，最後認出 that’s mine。' },
    detail: { q: '店員靠哪個特徵找到傘？', o: ['握把旁的白貓圖案', '寫在握把上的名字', '傘面深藍色的條紋'], why: '藍色的有三把，傘上又沒有名字。說出白貓後，店員才拿出那一把。' },
    sound: { t: '重音放在新資訊', tip: '描述東西時，把最能分辨的字說得重一點、長一點。', lines: ['It’s DARK BLUE.', 'a small WHITE CAT', 'That’s MINE!'] },
    pattern: { p: 'It has ＋ 特徵', tip: '外觀用 It’s＋形容詞。東西上面有什麼，用 It has 或 There is。', ex: [['It’s small and red.', '它又小又紅。'], ['It has two pockets.', '它有兩個口袋。']] },
    chunks: [['What does it look like?', '它長什麼樣子？'], ['I can’t find my umbrella.', '我找不到我的雨傘。'], ['Is this one yours?', '這個是你的嗎？'], ['That’s mine!', '那是我的！']],
    say: { task: '你弄丟了包包。說明它的大小、顏色和一個特別的地方。', points: ['說了大小和顏色', '說了一個特徵', '說了在哪裡弄丟'], model: 'I can’t find my bag. It’s small and black. It has a red star on the front. I think it’s on the bus.' },
    write: { task: '寫一張尋物啟事。', checks: ['寫出外觀和特徵', '寫出地點和時間', '留下聯絡方式'], model: 'Lost: a small green backpack. It has two pockets and a yellow bird on the front. I lost it in the library on Monday. Please call Jay at 555-0142. Thank you!' }
  },
  {
    id: 's2-u5', stage: 's2', title: 'What are you doing?', zh: '正在做的事與邀約', can: '說出現在正在做什麼，接受或婉拒簡單邀約。',
    text: [['Mia|Hi, Leo! What are you doing?', '嗨，Leo！你在做什麼？'], ['Leo|I’m making soup. What about you?', '我在煮湯，你呢？'], ['Mia|I’m walking in the park with Dan. The weather is lovely!', '我和 Dan 在公園散步，天氣真好！'], ['Leo|Lucky you! It sounds fun.', '真幸福！聽起來很好玩。'], ['Mia|Do you want to join us? We’re having ice cream at three.', '你要一起來嗎？我們三點要吃冰淇淋。'], ['Leo|I’d love to, but my grandma is coming at two.', '我很想去，可是我奶奶兩點要來。'], ['Mia|No worries. How about tomorrow?', '沒關係。那明天呢？'], ['Leo|Tomorrow is good. Let’s meet at one.', '明天可以，我們一點見。']],
    gist: { q: '最後他們決定怎麼做？', o: ['明天見面', '今天三點見面', '不見面了'], why: 'Leo 今天不行，Mia 問 How about tomorrow，Leo 答應並約一點。' },
    detail: { q: 'Leo 今天為什麼不能去？', o: ['奶奶要來', '天氣不好', '他不喜歡冰淇淋'], why: 'I’d love to 後面接 but，but 後面才是原因：my grandma is coming at two。' },
    sound: { t: '-ing 與 I’d、We’re', tip: '縮寫說得很輕。I’d 的 d 很短，常常只剩一個停頓。', lines: ['I’m making soup.', 'I’d love to.', 'We’re having ice cream.'] },
    pattern: { p: 'I’d love to, but ＋ 原因', tip: '先表示想去，再說原因，比只說 No 有禮貌。', ex: [['I’d love to, but I’m working today.', '我很想去，但我今天要上班。'], ['I’d love to. What time?', '我很樂意，幾點？']] },
    chunks: [['What are you doing?', '你在做什麼？'], ['Do you want to join us?', '你要一起來嗎？'], ['I’d love to, but I’m busy.', '我很想去，可是我在忙。'], ['How about tomorrow?', '那明天呢？']],
    say: { task: '朋友約你今天看電影。婉拒、說原因，再提出另一個時間。', points: ['先表示很想去', '說了原因', '提出別的時間'], model: 'I’d love to, but I’m helping my dad today. How about Sunday? I’m free in the afternoon.' },
    write: { task: '傳訊息給朋友：說你現在在做什麼，並邀對方一起做一件事。', checks: ['用了 I’m＋-ing', '有清楚的時間或地點', '用問句邀請'], model: 'Hi, Sue! I’m sitting in a new cafe near the station. The cakes are great! Do you want to join me? I’m here until five. If you’re busy, how about Saturday?' }
  },
  // ───────────── 3 A2 ─────────────
  {
    id: 's3-u1', stage: 's3', title: 'The wrong train', zh: '說一段過去的經歷', can: '依順序說出發生過的事，並交代結果。',
    text: [['Last summer, I took a train to visit my aunt in the mountains.', '去年夏天，我搭火車去山上看阿姨。'], ['I was tired, so I fell asleep as soon as I sat down.', '我很累，一坐下就睡著了。'], ['When I woke up, I looked out of the window and saw the sea.', '醒來時我往窗外看，看到了海。'], ['The sea! My aunt lives nowhere near the sea.', '是海！我阿姨住的地方離海遠得很。'], ['I asked the woman next to me, and she smiled.', '我問旁邊的女士，她笑了。'], ['“This train goes to the coast,” she said. “You got on the wrong one.”', '她說：「這班車往海邊，你搭錯車了。」'], ['There was no train back until the evening, so I bought a sandwich and walked along the beach.', '傍晚以前沒有回程的車，我就買了三明治，沿著海灘散步。'], ['I arrived at my aunt’s house six hours late.', '我晚了六個小時才到阿姨家。'], ['She was worried at first, but then she laughed.', '她起初很擔心，後來笑了出來。'], ['Now I always check the sign twice.', '現在我一定會把告示看兩遍。']],
    gist: { q: '這個故事主要在說什麼？', o: ['搭錯車之後的一天', '第一次去海邊度假的計畫', '和阿姨吵架的經過'], why: '他原本要去山上，卻搭上往海邊的車，後面都是搭錯車造成的結果。' },
    detail: { q: '他什麼時候發現不對勁？', o: ['看到窗外的海', '買三明治的時候', '到了阿姨家'], why: '他醒來 saw the sea，而阿姨住的地方離海很遠，所以知道出錯了。' },
    sound: { t: '過去式 -ed 的三種念法', tip: 'looked 念 /t/，smiled 念 /d/，只有 t、d 結尾的字才多一個音節，例如 wanted。', lines: ['looked, walked, laughed', 'smiled, arrived', 'wanted, needed'] },
    pattern: { p: 'When ＋ 過去式, 過去式', tip: '用 When 帶出時間點，再說接著發生什麼事。', ex: [['When I got home, the lights were on.', '我到家時燈是亮的。'], ['When she saw me, she smiled.', '她看到我時笑了。']] },
    chunks: [['I fell asleep.', '我睡著了。'], ['You got on the wrong one.', '你搭錯車了。'], ['She was worried at first.', '她起初很擔心。'], ['I looked out of the window.', '我往窗外看。']],
    say: { task: '說一次出錯或迷路的經驗：發生什麼事、你怎麼處理、最後怎樣。', points: ['動詞用過去式', '至少用一次 When', '有交代結果'], model: 'Last year, I left my phone in a taxi. When I got home, I couldn’t find it. I called my number, and the driver answered. He came back and gave it to me. I was so happy!' },
    write: { task: '寫一則小故事，說一件不順利但後來還好的事。', checks: ['從頭到尾都用過去式', '有 at first、then、finally 這類順序字', '最後一句說出感想或教訓'], model: 'Last month, I baked a cake for my friend’s birthday. At first, everything went well. Then I used salt and not sugar! When my friend tried it, she made a funny face. We laughed a lot. Finally, we went out and bought a cake together. Now I always read the labels.' }
  },
  {
    id: 's3-u2', stage: 's3', title: 'Pool rules', zh: '讀公告、找限制', can: '從公告找出時間、費用和規定。',
    text: [['Welcome to Hill Street Pool!', '歡迎來到丘街游泳池！'], ['We are open from 6 a.m. to 9 p.m. on weekdays and from 8 a.m. to 6 p.m. on weekends.', '平日上午 6 點到晚上 9 點，週末上午 8 點到下午 6 點開放。'], ['The pool is closed on the first Monday of every month for cleaning.', '每月第一個星期一因清潔不開放。'], ['Adults pay $6, and children under twelve pay $3.', '成人 6 元，未滿 12 歲兒童 3 元。'], ['Children under eight must swim with an adult.', '未滿 8 歲兒童必須由成人陪同游泳。'], ['Everyone has to take a shower and wear a swimming cap before entering the water.', '下水前每個人都要沖澡並戴泳帽。'], ['You don’t have to bring your own cap. You can borrow one at the front desk.', '不必自備泳帽，可以在櫃檯借。'], ['You must not run or eat near the pool.', '泳池邊禁止奔跑和飲食。'], ['Lockers are free, but please bring a coin. You will get it back.', '置物櫃免費，但請帶一枚硬幣，用完會退還。']],
    gist: { q: '這則公告是給誰看的？', o: ['來游泳的人', '應徵救生員的人', '泳池清潔人員'], why: '內容是開放時間、票價和使用規定，都是游泳的人需要知道的。' },
    detail: { q: '一個七歲的孩子來游泳，哪一項正確？', o: ['付 3 元，並由成人陪同', '付 3 元，可以自己游', '付 6 元，並由成人陪同'], why: '七歲未滿十二歲，付 3 元。同時也未滿八歲，所以 must swim with an adult。' },
    sound: { t: 'have to 念成 hafta', tip: '自然說話時 have to 聽起來像 hafta，has to 像 hasta。mustn’t 中間的 t 不發音。', lines: ['You have to wear a cap.', 'She has to pay.', 'You mustn’t run.'] },
    pattern: { p: 'must not 與 don’t have to', tip: 'must not 是「禁止」。don’t have to 是「不必，但可以」。兩者意思不同。', ex: [['You must not eat here.', '這裡禁止飲食。'], ['You don’t have to pay today.', '你今天不必付錢。']] },
    chunks: [['You don’t have to bring your own.', '你不必自己帶。'], ['We are closed on Mondays.', '我們星期一不開放。'], ['You can borrow one at the front desk.', '你可以在櫃檯借一個。'], ['You will get it back.', '會退還給你。']],
    say: { task: '朋友第一次來你的學校、公司或社區。說明兩項規定和一件不必做的事。', points: ['用了 must 或 have to', '用了 don’t have to', '說清楚時間或地點'], model: 'You have to sign your name at the front desk. You must not park near the gate. You don’t have to bring lunch. There’s a cafe on the first floor.' },
    write: { task: '為一間圖書室或健身房寫一則公告，包含時間和三項規定。', checks: ['時間寫得清楚', '分清楚 must not 和 don’t have to', '一句只說一件事'], model: 'Welcome to our reading room! We are open from 9 a.m. to 5 p.m. every day. You must not eat or talk on the phone here. You have to leave your bag at the desk. You don’t have to be a member to read, but only members can borrow books. Thank you!' }
  },
  {
    id: 's3-u3', stage: 's3', title: 'Bigger isn’t always better', zh: '比較與選擇', can: '比較兩個選項，說出選擇和理由。',
    text: [['Agent|So, what do you think? The first apartment or the second one?', '你覺得呢？第一間還是第二間？'], ['Hana|The first one is bigger, and the kitchen is nicer.', '第一間比較大，廚房也比較好。'], ['Agent|It’s also $200 cheaper.', '還便宜 200 元。'], ['Hana|True, but it’s farther from my office. It takes almost an hour by bus.', '沒錯，但離我公司比較遠，搭公車要將近一個小時。'], ['Agent|The second one is only ten minutes away on foot.', '第二間走路只要十分鐘。'], ['Hana|Right. And it’s quieter. The first one is next to a busy road.', '對，而且比較安靜。第一間旁邊是大馬路。'], ['Agent|So the second one is better for you?', '所以第二間比較適合你？'], ['Hana|I think so. It’s not as big as the first one, but I don’t need much space.', '我想是。它沒有第一間大，但我不需要太多空間。'], ['Agent|Good choice. I’ll get the papers ready.', '選得好，我去準備文件。']],
    gist: { q: 'Hana 最後選了哪一間，主要原因是什麼？', o: ['第二間，離公司近又安靜', '第一間，比較大又便宜', '第二間，租金比較低'], why: '便宜的是第一間。她重視通勤時間和安靜，所以選第二間。' },
    detail: { q: '關於第一間，哪一項正確？', o: ['旁邊是大馬路', '走路到公司十分鐘', '廚房比較舊'], why: 'The first one is next to a busy road。走路十分鐘的是第二間，而第一間的廚房比較好。' },
    sound: { t: 'than 和 as 要弱讀', tip: '比較句的重音放在形容詞，than 念成 /ðən/，as 念成 /əz/，都很輕。', lines: ['BIGger than MINE', 'not as BIG as the FIRST one', 'It’s CHEAPer than that.'] },
    pattern: { p: 'not as ＋ 形容詞 ＋ as', tip: '意思是「沒有那麼……」。中間用原本的形容詞，不用比較級。', ex: [['This bag is not as heavy as mine.', '這個包包沒有我的重。'], ['The bus is slower than the train.', '公車比火車慢。']] },
    chunks: [['It’s farther from my office.', '離我公司比較遠。'], ['It’s ten minutes away on foot.', '走路十分鐘。'], ['It’s not as big as the first one.', '它沒有第一間大。'], ['It takes almost an hour.', '要將近一個小時。']],
    say: { task: '比較兩種通勤方式或兩家店，說出你選哪一個和兩個理由。', points: ['用了兩個比較級', '說出選擇', '承認另一個選項的一個優點'], model: 'I can drive or take the train to work. Driving is more comfortable, but the train is cheaper and faster in the morning. I can also read on the train. So I usually take the train.' },
    write: { task: '朋友在兩支手機或兩個地點之間猶豫。寫訊息給建議。', checks: ['比較了至少兩點', '用了一次 not as … as', '最後有明確建議'], model: 'Hi, Jo! I looked at both phones. The black one is cheaper, but it’s older. The camera is not as good as the white one’s. The white one is lighter, too, and you take a lot of photos. I think the white one is better for you. It costs more, but you will use it for years.' }
  },
  {
    id: 's3-u4', stage: 's3', title: 'At the clinic', zh: '說明症狀、聽懂囑咐', can: '說出不舒服多久了，聽懂用藥和休息的指示。',
    text: [['Doctor|Good morning. What seems to be the problem?', '早安，哪裡不舒服？'], ['Omar|I have a sore throat and a headache.', '我喉嚨痛，頭也痛。'], ['Doctor|How long have you had them?', '這樣多久了？'], ['Omar|Since Tuesday, so about three days.', '從星期二開始，大約三天。'], ['Doctor|Do you have a fever?', '有發燒嗎？'], ['Omar|I had one on Wednesday, but it’s gone now.', '星期三有燒，現在退了。'], ['Doctor|Let me have a look. OK, it’s just a bad cold.', '我看一下。好，只是重感冒。'], ['Doctor|Take one of these after each meal, but don’t take more than three a day.', '這個藥三餐飯後各吃一顆，一天不要超過三顆。'], ['Omar|Should I stay home from work?', '我需要請假在家嗎？'], ['Doctor|You should rest until Monday. If you don’t feel better by then, come back and see me.', '你應該休息到星期一。如果到時還沒好轉，再回來看診。']],
    gist: { q: '醫生的判斷是什麼？', o: ['重感冒，休息幾天', '需要馬上住院', '沒有生病，可以上班'], why: 'it’s just a bad cold 說明是感冒，並要他 rest until Monday。' },
    detail: { q: 'Omar 該怎麼吃藥？', o: ['每餐飯後一顆，一天最多三顆', '每天早上一次吃完三顆藥', '頭痛發作時才吃，最多一顆'], why: 'one … after each meal 是每餐飯後一顆，don’t take more than three a day 是一天的上限。' },
    sound: { t: '子音群：throat、three', tip: '/θ/ 舌尖輕碰上排牙齒，再吹氣。不要念成 /s/。', lines: ['three / free / tree', 'throat, throw, through', 'three sore throats'] },
    pattern: { p: 'How long have you had …? — Since / For …', tip: 'since 接開始的時間點，for 接一段時間。', ex: [['I’ve had it since Monday.', '從星期一開始就有。'], ['I’ve had it for three days.', '已經三天了。']] },
    chunks: [['I have a sore throat.', '我喉嚨痛。'], ['I’ve had it since Tuesday.', '從星期二開始就這樣。'], ['Take one after each meal.', '每餐飯後吃一顆。'], ['You should rest until Monday.', '你應該休息到星期一。']],
    say: { task: '向醫生說明兩個症狀、持續多久，再問一個問題。', points: ['說了兩個症狀', '用 since 或 for 說時間', '問了一個問題'], model: 'I have a stomachache and I feel tired. I’ve had it for two days. I ate some old rice on Sunday. Should I stop drinking coffee?' },
    write: { task: '寫訊息向主管或老師請病假。', checks: ['說明症狀和多久了', '說明請假到什麼時候', '語氣有禮貌'], model: 'Dear Ms. Lee, I’m sorry, but I can’t come to work today. I’ve had a fever and a sore throat since last night. The doctor told me to rest until Thursday. I finished the report yesterday, and it’s on your desk. I’ll call you tomorrow. Best, Omar' }
  },
  {
    id: 's3-u5', stage: 's3', title: 'Plans for the long weekend', zh: '計畫、預測與改期', can: '說明未來計畫，並因應變化提出備案。',
    text: [['Hi, everyone! Here’s the plan for our long weekend.', '大家好！這是我們連假的計畫。'], ['We’re going to drive to Lake Tara on Friday evening.', '我們星期五傍晚開車去塔拉湖。'], ['I’ve booked two rooms in a small hotel near the water.', '我已經在水邊的小旅館訂了兩間房。'], ['On Saturday, we’re going to rent bikes and ride around the lake.', '星期六我們要租腳踏車環湖。'], ['It’s about twenty kilometers, but the road is flat, so it won’t be too hard.', '大約二十公里，不過路很平，不會太累。'], ['The weather report says it might rain on Sunday.', '氣象預報說星期日可能會下雨。'], ['If it rains, we’ll visit the old train museum in town.', '如果下雨，我們就去鎮上的舊火車博物館。'], ['If it doesn’t, we’ll have a picnic before we go home.', '如果沒下雨，回家前我們就去野餐。'], ['Please bring a warm jacket because it gets cold at night.', '晚上會冷，請帶一件保暖外套。'], ['Tell me by Wednesday if you can’t come. I can still change one room.', '不能來的話請在星期三前告訴我，我還能更改一間房。']],
    gist: { q: '寫這封信的目的是什麼？', o: ['說明行程並請大家回覆', '抱怨旅館服務', '推薦一間博物館'], why: '信裡依日期說明安排，最後請不能來的人在期限前告知。' },
    detail: { q: '什麼情況下他們會去博物館？', o: ['星期日下雨', '星期六太累', '旅館沒有房間'], why: 'If it rains 接的是 visit the old train museum，前一句說的是星期日。' },
    sound: { t: 'going to 念成 gonna', tip: '口語的 going to＋動詞常念成 gonna。寫作時仍寫 going to。', lines: ['We’re going to drive.', 'I’m going to call her.', 'It might rain.'] },
    pattern: { p: 'If ＋ 現在式, 主詞 ＋ will …', tip: '說的是未來，但 if 後面用現在式，不用 will。', ex: [['If it’s sunny, we’ll walk.', '如果天氣好，我們就走路去。'], ['If you call me, I’ll help.', '你打給我，我就幫忙。']] },
    chunks: [['We’re going to rent bikes.', '我們要租腳踏車。'], ['It might rain on Sunday.', '星期日可能會下雨。'], ['If it rains, we’ll stay in.', '如果下雨，我們就待在室內。'], ['Tell me by Wednesday.', '請在星期三前告訴我。']],
    say: { task: '說明你週末的計畫，再說如果天氣不好要怎麼辦。', points: ['用 going to 說計畫', '用 If … will 說備案', '有時間和地點'], model: 'On Saturday, I’m going to climb a small mountain with my cousin. We’re going to meet at seven. If it rains, we’ll go to a hot spring and have ramen.' },
    write: { task: '寫一封訊息向朋友說明聚會安排，包含備案和回覆期限。', checks: ['有日期、時間和地點', '有一個 If 備案', '請對方在期限前回覆'], model: 'Hi, all! We’re going to have a barbecue at my house on Saturday at five. I’m going to buy the meat, so please bring drinks or fruit. If it rains, we’ll cook inside. There might be some traffic, so leave early. Please tell me by Thursday if you can come. See you soon!' }
  }
];
