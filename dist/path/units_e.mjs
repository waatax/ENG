// 各階段第 7 單元：補足高頻真實場景與進階溝通任務。格式與 units_a–d 相同，o[0] 為正解，畫面會重排。
// 天氣穿著、飯店入住、設備報修、英文面試、專案範圍協商、證據反駁、職場潛台詞、高壓即席答問。
export const UNITS_E = [
  {
    id: 's1-u7', stage: 's1', title: 'It’s cold today', zh: '天氣、冷暖與隨手穿著', can: '問今天的天氣，說出冷或熱，並提醒帶外套或雨傘。',
    text: [
      ['A|Good morning! How’s the weather today?', '早安！今天天氣怎麼樣？'],
      ['B|It’s windy and a bit cold.', '風很大，而且有點冷。'],
      ['A|Is it raining outside?', '外面在下雨嗎？'],
      ['B|No, not yet. The sky is gray, though.', '還沒，不過天空灰灰的。'],
      ['A|OK. I’ll take my blue coat and an umbrella.', '好，我帶我的藍色外套和一把傘。']
    ],
    gist: {
      q: '這兩個人在決定什麼？',
      o: ['出門要帶什麼', '週末要去哪個城市旅遊', '要買哪一件新外套和雨傘'],
      wrong: {
        1: '對話只提到今天出門前的天氣，沒有討論週末旅行。',
        2: 'I’ll take my blue coat 是「帶自己的外套」，不是去商店買新的。'
      },
      why: '先問今天天氣，確認風大又灰天後，決定帶外套和雨傘出門。'
    },
    detail: {
      q: '現在外面在下雨嗎？',
      o: ['還沒下，但天空灰暗', '正在下大雨而且刮強風', '陽光很大而且非常悶熱'],
      wrong: {
        1: '對方回答 No, not yet，代表雨還沒下來。',
        2: '對方說的是 windy, a bit cold, sky is gray，不是大太陽。'
      },
      why: 'B 回答 No, not yet. The sky is gray, though.，表示還沒下但快下雨了。'
    },
    sound: {
      t: 'It’s 要連著念，不要拆成兩個重音',
      tip: '說天氣時 It’s 念輕又短，把力氣留給後面的天氣字 cold、windy、raining。',
      lines: ['It’s COLD today.', 'It’s WINDy / and a bit COLD.', 'Is it RAINing outside?']
    },
    pattern: {
      p: 'It’s ＋ 天氣形容詞',
      tip: '英文講天氣用 It 當開頭，不說 Today is cold 或 Weather is cold。',
      ex: [['It’s sunny and warm today.', '今天晴朗又溫暖。'], ['It’s really cold this morning.', '今天早上真的很冷。']]
    },
    chunks: [
      ['How’s the weather today?', '今天天氣怎麼樣？'],
      ['a bit cold', '有點冷'],
      ['No, not yet.', '還沒。'],
      ['I’ll take an umbrella.', '我會帶把傘。']
    ],
    say: {
      task: '看著窗外，用三到四句話告訴家人今天天氣如何，以及你出門要帶什麼。',
      points: ['用 It’s … 說天氣', '至少說兩個天氣或溫度字', '說出你要帶或穿什麼'],
      model: 'It’s cloudy and a bit cool today. It isn’t raining yet, so I’ll walk. I’ll take my light jacket just in case.'
    },
    write: {
      task: '寫三句話，說說今天的天氣和你的穿著。',
      checks: ['用 It’s 開頭寫天氣', '單數名詞前有 a 或 my', '每句結尾都有句點'],
      model: 'It is sunny and warm today. There is a light wind. I am wearing a white shirt and my favorite cap.'
    }
  },
  {
    id: 's2-u7', stage: 's2', title: 'Can we check in early?', zh: '飯店入住與確認設施', can: '辦理入住、詢問能否提早進房或寄放行李，並問清楚早餐與退房時間。',
    text: [
      ['Clerk|Welcome to Maple Hotel. How can I help you?', '歡迎來到楓葉飯店，請問需要什麼協助？'],
      ['Hana|Hi, I have a reservation under Hana Sato. Is our room ready?', '你好，我用 Hana Sato 的名字訂了房，房間準備好了嗎？'],
      ['Clerk|Let me check. Check-in starts at three, so your room will be ready in forty minutes.', '我查一下。入住是三點開始，您的房間四十分鐘後會整理好。'],
      ['Hana|No problem. Can we leave our bags here until then?', '沒問題。在那之前我們可以把行李寄放這裡嗎？'],
      ['Clerk|Of course. Here is your bag tag. Breakfast is on the second floor from seven to ten.', '當然可以，這是您的行李牌。早餐在二樓，七點到十點。'],
      ['Hana|Great, thank you. And what time is check-out tomorrow?', '太好了，謝謝。請問明天幾點退房？'],
      ['Clerk|At eleven. Just come back here whenever you’re ready.', '十一點。等您準備好隨時回來櫃檯就好。']
    ],
    gist: {
      q: 'Hana 現在遇到什麼情況？',
      o: ['提早到了飯店，房間還沒好', '訂房紀錄找不到，必須臨時換飯店', '退房時間過了，需要多付一晚房費'],
      wrong: {
        1: '櫃檯有查到訂房，只是房間還需要四十分鐘整理。',
        2: 'Hana 正在辦理入住（check in），還沒到明天退房。'
      },
      why: '她比三點早到四十分鐘，所以先寄放行李，晚點再領房卡。'
    },
    detail: {
      q: '早餐在幾樓、幾點供應？',
      o: ['二樓，早上七點到十點', '一樓大廳，早上六點到九點半', '二樓，早上八點到十一點退房前'],
      wrong: {
        1: '櫃檯說的是 on the second floor，不是一樓大廳。',
        2: '十一點是明天退房時間（check-out），早餐只到十點。'
      },
      why: '櫃檯清楚說明 Breakfast is on the second floor from seven to ten.。'
    },
    sound: {
      t: 'check in 和 check out 要連音',
      tip: 'check 尾音 /k/ 直接滑到後面的母音，念起來像 che-kin 和 che-kout。',
      lines: ['Can we check in early?', 'Check-in starts at THREE.', 'What time is check-out toMORrow?']
    },
    pattern: {
      p: 'I have a reservation under ＋ 名字',
      tip: '報訂房或訂位名字固定用介系詞 under，後面直接接姓名，不說 by 或 with。',
      ex: [['I have a reservation under David Lin.', '我用林大衛的名字訂了位。'], ['Can we leave our suitcases here for an hour?', '我們可以把行李箱放這一個小時嗎？']]
    },
    chunks: [
      ['I have a reservation under …', '我用……的名字訂了房／位。'],
      ['Is our room ready?', '我們的房間準備好了嗎？'],
      ['Can we leave our bags here?', '我們可以把行李寄放這裡嗎？'],
      ['What time is check-out?', '幾點退房？']
    ],
    say: {
      task: '你中午就到飯店了。向櫃檯報名字、問能不能寄放行李，並問 Wi-Fi 密碼或早餐時間。',
      points: ['用 under ＋ 名字報訂房', '禮貌詢問能否寄放行李', '多問一個飯店設施或時間問題'],
      model: 'Hi, I have a reservation under Kevin Wu. I know I’m early, so can I leave my suitcase here for two hours? Also, what time does breakfast start tomorrow, and do you have free Wi-Fi?'
    },
    write: {
      task: '寫一則 30 字左右的短訊息給飯店，告訴他們你會早到，問能不能先寄放行李。',
      checks: ['寫出訂房名字與預計抵達時間', '問能不能先放行李', '語氣禮貌並署名'],
      model: 'Hello, I have a reservation under Lin Mei for Friday night. My train arrives at 12:30, before check-in time. Could I leave my bag at the front desk until three? Thank you very much! Mei'
    }
  },
  {
    id: 's3-u7', stage: 's3', title: 'My laptop won’t turn on', zh: '設備故障報修與排查', can: '說清楚裝置出了什麼狀況、已經試過哪些步驟，並聽懂對方的排查指示。',
    text: [
      ['Tech|IT help desk, this is Omar speaking. What seems to be the trouble?', '資訊服務台，我是 Omar，請問遇到什麼問題？'],
      ['Lin|Hi Omar. My work laptop won’t turn on at all this morning.', '嗨 Omar，我的工作筆電今天早上完全打不開。'],
      ['Tech|I’m sorry to hear that. When you plug in the charger, do you see any light on the side?', '真不好意思。插上充電器時，側面有看到任何燈號嗎？'],
      ['Lin|No, nothing lights up. I also tried a different wall outlet, just in case.', '沒有，完全沒亮。我以防萬一也換過另一個牆壁插座了。'],
      ['Tech|Good thinking. Have you tried holding down the power button for fifteen seconds?', '想得周到。你試過按住電源鍵十五秒嗎？'],
      ['Lin|Not yet—let me do that right now. Still nothing, I’m afraid.', '還沒，我現在馬上按按看。恐怕還是沒反應。'],
      ['Tech|Then it’s probably the charger, not the battery. Bring both to room 204, and I’ll lend you a spare laptop while I test yours.', '那很可能是充電器壞了，不是電池。兩樣都拿到 204 室，我測試你的電腦時先借你一台備用機。']
    ],
    gist: {
      q: '這通電話最後的處理方式是什麼？',
      o: ['拿電腦和充電器去 204 室檢測，先借備用機', '把筆電留在座位上，等三天後再重開機看看', '直接在電話裡重灌整個作業系統並清除檔案'],
      wrong: {
        1: 'Omar 請她直接拿到 204 室測試，並提供備用電腦。',
        2: '筆電根本無法開機，不可能在電話裡重灌系統。'
      },
      why: '基本排查後仍無反應，Omar 判斷可能是充電器問題，請她帶到 204 室並借備用機。'
    },
    detail: {
      q: 'Lin 在打電話之前，已經自己試過什麼方法？',
      o: ['換了另一個牆壁插座測試', '已經按住電源鍵十五秒重設', '已經向同事借了一條新的充電器'],
      wrong: {
        1: '按住電源鍵十五秒是 Omar 在電話中才叫她試的（Not yet）。',
        2: '對話裡沒有提到向同事借充電器。'
      },
      why: 'Lin 說 I also tried a different wall outlet, just in case.。'
    },
    sound: {
      t: 'won’t 與 want 的母音不同',
      tip: 'won’t 嘴唇要往前收圓成 /oʊ/（像「歐」）；want 嘴巴張得比較開成 /ɑː/。念對了對方才不會聽錯。',
      lines: ['won’t / want', 'My laptop WON’T turn on.', 'Have you tried HOLDing down the power button?']
    },
    pattern: {
      p: '機器 ＋ won’t ＋ 原形動詞',
      tip: '說東西「怎麼弄都不動、打不開、連不上」時，用 won’t 表示機器「不肯配合」，比 doesn’t 更道地有畫面。',
      ex: [['The door won’t lock properly.', '這扇門怎麼鎖都鎖不上。'], ['Have you tried restarting the router?', '你試過重開路由器嗎？']]
    },
    chunks: [
      ['What seems to be the trouble?', '請問遇到什麼狀況？'],
      ['won’t turn on at all', '完全打不開'],
      ['Have you tried holding down …?', '你試過按住……嗎？'],
      ['lend you a spare laptop', '借你一台備用筆電']
    ],
    say: {
      task: '你的手機或印表機出問題了。用 45 秒向維修人員說明狀況、你試過哪兩件事，以及你最急著用它做什麼。',
      points: ['用 won’t 說明故障現象', '交代已經試過的方法', '說清楚何時急需修好'],
      model: 'Hi, my office printer won’t connect to the Wi-Fi this morning. The power light is green, but nothing prints. I’ve already restarted the printer and checked the paper tray, and it still won’t work. We need fifty handouts for a meeting at two, so could someone look at it before lunch?'
    },
    write: {
      task: '寫一則 50 字左右的報修單給資訊部門，說清楚故障、已試過的步驟和你的聯絡方式。',
      checks: ['寫明設備與具體故障現象', '列出至少一個已嘗試的排查動作', '留下座位或分機與方便時間'],
      model: 'Hi IT team, the projector in Meeting Room B won’t show my laptop screen. The light turns on, and the cable looks fine, so I tried a second laptop and restarted both devices, but the screen stayed blue. We have a client call at 3:00 p.m. Could someone check it before two? I’m at desk 14, ext. 218. Thanks, Ray'
    }
  },
  {
    id: 's4-u7', stage: 's4', title: 'Walk me through your resume', zh: '英文面試：用具體案例說經歷', can: '用精簡結構回答「介紹你的經歷」，帶出數字與結果，並有自信地反問面試官。',
    text: [
      ['Interviewer|Thanks for coming in, Maya. To start, could you walk me through your current role?', '謝謝你來面試，Maya。先請你帶我了解一下你目前的工作好嗎？'],
      ['Maya|Sure. For the past two years, I’ve managed customer onboarding at a small logistics firm.', '好的。過去兩年我在一家小型物流公司負責新客戶導入。'],
      ['Interviewer|That sounds busy. What’s one problem you solved that you’re proud of?', '聽起來很忙。有沒有一個你解決過、最自豪的問題？'],
      ['Maya|When I joined, new clients waited nearly two weeks for their accounts to go live, mostly because forms went back and forth by email.', '我剛加入時，新客戶常要等快兩週帳號才上線，主因是表單一直靠電子郵件來回修改。'],
      ['Maya|So I built a simple checklist and ran a fifteen-minute kickoff call on day one. Within three months, setup time dropped from twelve days to four.', '所以我做了一份簡單的檢核表，並在第一天安排十五分鐘啟動通話。三個月內，設定時間從十二天縮短到四天。'],
      ['Interviewer|That’s a clear result. What made you interested in joining our team?', '成果很明確。是什麼讓你對我們團隊有興趣？'],
      ['Maya|I enjoy fixing messy workflows, and your product serves ten times as many users. Before we wrap up, what would success look like in the first ninety days?', '我喜歡梳理混亂的流程，而貴公司的產品服務多出十倍的使用者。結束前我想請問，這個職位前九十天做到什麼程度才算成功？']
    ],
    gist: {
      q: 'Maya 回答面試官時，哪一點讓她的案例特別有說服力？',
      o: ['說出原本痛點、採取的行動與前後天數對比', '詳盡背誦了公司從創立至今的完整發展沿革', '強調自己每天加班到深夜，從不拒絕額外雜事'],
      wrong: {
        1: '她聚焦在自己做過的事與成效，沒有背公司歷史。',
        2: '她沒有賣弄加班辛苦，而是展示改善流程的能力。'
      },
      why: '她用了面試黃金結構：問題（等十二天）→ 行動（檢核表＋啟動通話）→ 結果（縮成四天）。'
    },
    detail: {
      q: '原本新客戶設定帳號拖很久的主因是什麼？',
      o: ['表單靠電子郵件反覆來回修改', '公司網站每週都會固定斷線維修', '新客戶大多沒有使用電腦的習慣'],
      wrong: {
        1: '對話未提及網站斷線維修。',
        2: '問題不在客戶不會用電腦，而是缺乏一次對齊的檢核機制。'
      },
      why: 'Maya 指出 mostly because forms went back and forth by email。'
    },
    sound: {
      t: '講數字與轉折時放慢半拍',
      tip: '從問題轉到成果（from TWELVE days to FOUR），兩個對比數字要拉開重音，面試官才聽得進你的貢獻。',
      lines: ['Could you WALK me through your current role?', 'Setup time dropped / from TWELVE days / to FOUR.', 'What would sucCESS look like / in the first NINety days?']
    },
    pattern: {
      p: 'When I joined, … So I … Within …, … dropped from A to B.',
      tip: '面試最怕只說 I was responsible for…。改用「背景 → 我做的事 → 可量化的變化」，一分鐘就能讓人記住你。',
      ex: [['When I joined, ticket replies took three days. So I grouped common issues into templates.', '我加入時工單回覆要三天，所以我把常見問題整理成範本。'], ['Within two months, late deliveries dropped from nine percent to two.', '兩個月內，延遲交貨率從百分之九降到百分之二。']]
    },
    chunks: [
      ['walk me through your current role', '帶我了解一下你目前的工作'],
      ['went back and forth by email', '靠電子郵件反覆來回'],
      ['dropped from twelve days to four', '從十二天縮短到四天'],
      ['what would success look like in the first ninety days?', '前九十天做到什麼才算成功？']
    ],
    say: {
      task: '模擬面試一分鐘：說一件你在工作、學校或社團改善過的流程或解決的難題，最後補一個你想反問面試官的問題。',
      points: ['交代原本卡在哪裡', '說出你親手做的具體動作與結果', '結尾提一個對職位有見地的反問'],
      model: 'For the past year, I’ve coordinated events for a university club of sixty members. When I started, sign-ups were tracked in three separate chat groups, so we often ordered too much food. I moved everything into one short form and sent a reminder the night before. Within one semester, wasted meals dropped by half and check-in took five minutes instead of twenty. Before we finish, could I ask which part of this role takes the longest for new hires to master?'
    },
    write: {
      task: '寫一封 80 字左右的面試感謝信，回扣面試中聊過的一個具體話題，並再次表達意願。',
      checks: ['感謝對方撥冗，語氣自然不客套', '回扣一個面試裡談過的具體問題或目標', '清楚表達期待下一步，沒有拼字錯誤'],
      model: 'Dear Ms. Brooks, Thank you for taking the time to speak with me this afternoon about the Operations Coordinator role. I especially enjoyed hearing how your team is redesigning client onboarding as order volume grows. It reminded me of the checklist I built in my current role, which cut setup time from twelve days to four. I’m excited about the chance to help your team scale smoothly, and I’d be glad to share any extra examples if helpful. Best regards, Maya Chen'
    }
  },
  {
    id: 's5-u7', stage: 's5', title: 'Holding the line on scope', zh: '專案協商：專業擋下加塞需求', can: '在不傷和氣的前提下拒絕臨時加塞，把時程、品質與優先順序的取捨攤開來談。',
    text: [
      ['Victor|Hey, before we launch on Friday, could we also add an export-to-PDF button to the client dashboard?', '嘿，週五上線前，我們能不能順便幫客戶儀表板加一個匯出 PDF 按鈕？'],
      ['Nadia|I can see why clients would like that. Right now, though, adding a new feature this week puts Friday’s security audit at risk.', '我理解客戶為什麼會喜歡這個功能。不過以目前來說，這週加新功能會讓週五的安全稽核陷入風險。'],
      ['Victor|Isn’t it just one button? Sales promised two accounts we’d look into it.', '那不就只是一顆按鈕嗎？業務已經答應兩個客戶我們會評估了。'],
      ['Nadia|The button itself is quick, yet formatting every chart cleanly for print and testing edge cases takes about three days of engineering.', '按鈕本身很快，但把每張圖表排成適合列印的格式加上測試邊界案例，大概需要三天工程時間。'],
      ['Nadia|So we have two realistic options. Option A: we ship the core dashboard on Friday as planned and put PDF export first in next Tuesday’s sprint.', '所以我們有兩個實際選項。方案 A：週五照原計畫上線核心儀表板，把 PDF 匯出排進下週二衝刺的第一項。'],
      ['Nadia|Option B: we build the export now and move the full launch to Wednesday next week. Which trade-off works better for those two accounts?', '方案 B：我們現在就做匯出功能，然後把正式上線移到下週三。這兩種取捨哪一種比較適合那兩個客戶？'],
      ['Victor|Fair enough—moving the whole launch would upset ten other clients. Let’s go with Option A, and I’ll tell Sales to expect PDF export next week.', '有道理，整包延期會惹毛其他十個客戶。那就選方案 A，我請業務跟客戶說下週推出 PDF 匯出。']
    ],
    gist: {
      q: 'Nadia 用什麼策略成功化解了臨時加塞？',
      o: ['先同理需求，再列出兩個明確取捨讓對方選', '直接拒絕並指出業務部門沒有權利對客戶承諾', '勉為其難答應加班，避免在會議中產生正面衝突'],
      wrong: {
        1: '她完全沒責怪業務，先說 I can see why clients would like that，把焦點留在資源取捨。',
        2: '她沒有妥協硬塞，而是守住安全稽核與週五上線品質。'
      },
      why: '把「行不行」轉成「方案 A（準時上核心）或方案 B（延期含新功能）」，讓對方自己看見代價。'
    },
    detail: {
      q: '為什麼「一顆按鈕」實際上需要三天工程時間？',
      o: ['圖表列印排版與邊界案例測試都需要時間', '安全稽核團隊這週全體休假，無法審查程式碼', '客戶要求按鈕必須同時支援十二種不同語言介面'],
      wrong: {
        1: '安全稽核就在週五進行，並不是稽核團隊休假。',
        2: '對話只提到圖表列印格式與測試邊界案例，沒提多語系。'
      },
      why: 'Nadia 解釋 formatting every chart cleanly for print and testing edge cases takes about three days。'
    },
    sound: {
      t: '先柔後剛的語氣落點',
      tip: '說 though 或 yet 時語調別急著升高像在吵架；放慢、平穩落地，專業感遠勝提高音量。',
      lines: ['Right now, THOUGH, / adding a new feature / puts Friday’s audit at RISK.', 'Option A: / we ship the core dashboard on FRIday.', 'Which TRADE-off works better / for those two accounts?']
    },
    pattern: {
      p: 'I can see why … Right now, though, … So we have two realistic options.',
      tip: '職場拒絕最忌只丟一句 No, we can’t。用「認同價值 → 說明實際代價 → 給兩條可行路」，就能守住界線又不失合作感。',
      ex: [['I can see why marketing wants early numbers. Right now, though, publishing raw figures risks misreading the trend.', '我理解行銷想要早期數據；但現在直接公布原始數字會有誤讀趨勢的風險。'], ['Which trade-off works better for the client: a narrower scope on Friday or the full deck next Tuesday?', '對客戶來說哪種取捨較好：週五先交精簡版，還是下週二交完整簡報？']]
    },
    chunks: [
      ['puts Friday’s audit at risk', '讓週五的稽核陷入風險'],
      ['testing edge cases', '測試邊界／極端案例'],
      ['two realistic options', '兩個切實際的選項'],
      ['Which trade-off works better?', '哪一種取捨比較可行？']
    ],
    say: {
      task: '主管在交件前兩天想多加一項新分析。用 90 秒回應：先認可想法、說明工作量與風險，並給出 A／B 兩個選項讓他拍板。',
      points: ['先承認新想法的價值', '具體說出會擠壓到哪一塊原本工作', '提出 A／B 兩方案並把決定權交還對方'],
      model: 'I can see why adding regional margins would make the deck stronger. Right now, though, pulling and verifying three years of regional numbers will take at least a full day, which puts our Thursday review at risk. So we have two realistic options. Option A: we keep the national breakdown for Thursday and send the regional appendix on Monday. Option B: we include regional margins now and push the review to Friday afternoon. Which trade-off works better for the leadership team?'
    },
    write: {
      task: '寫一封 90–110 字的跨部門信件，確認會議上達成的範圍取捨，避免下週再被追問。',
      checks: ['寫明本次準時交付的內容', '清楚寫出延後項目的預定時間', '語氣合作明確，沒有指責字眼'],
      model: 'Hi Victor, Thanks for talking through the launch plan this morning. To confirm what we agreed on, we will ship the core client dashboard this Friday after completing the security audit as scheduled. The PDF export feature will move to the top of next Tuesday’s sprint, so engineering has the three days needed for print formatting and edge-case testing. That keeps our commitment to the ten existing accounts while giving Sales a concrete date—next Friday—to share with the two clients who asked. Please let me know if I missed anything. Best, Nadia'
    }
  },
  {
    id: 's6-u7', stage: 's6', title: 'A rebuttal that lands', zh: '寫出有讓步、有證據的反駁', can: '先公允重述對方最強論點，再點出隱藏前提與反證，寫出不情緒化的 C1 反駁。',
    text: [
      ['A widely shared column last week argued that remote work has quietly hollowed out mentorship for junior staff, and concluded that firms should mandate four days a week in the office.', '上週一篇廣為流傳的專欄主張，遠距工作悄悄掏空了資淺員工的師徒指導，並結論企業應強制每週進辦公室四天。'],
      ['The diagnosis deserves to be taken seriously.', '這個診斷值得認真看待。'],
      ['New hires do learn by overhearing how senior colleagues handle awkward calls, and two recent surveys of software firms found that fully remote rookies asked fewer informal questions.', '新人確實會透過旁聽資深同事處理棘手電話來學習，最近兩份軟體公司調查也發現，完全遠距的新人較少問非正式問題。'],
      ['Where the column overreaches is in treating physical presence as a guarantee of mentorship.', '但該專欄過度推論之處，在於把「人到現場」當成「一定會有指導」的保證。'],
      ['Sitting beside a manager who spends six hours in back-to-back video calls leaves a junior employee no less isolated than working from a kitchen table.', '坐在一位連續六小時開視訊會議的主管旁邊，資淺員工的孤立感並不亞於在自家餐桌工作。'],
      ['Furthermore, the column’s own data show that firms pairing two anchor days with scheduled code reviews retained junior staff at higher rates than five-day offices with no formal onboarding.', '此外，該專欄自己引用的數據就顯示，採用「兩天固定進辦＋排定審查」的公司，新人留任率高於毫無正式導入制度的五天進辦公司。'],
      ['The real divide, then, is not office versus home, but structured coaching versus leaving newcomers to sink or swim.', '因此真正的分水嶺不在辦公室或家裡，而在有結構的帶領，對比放任新人自生自滅。'],
      ['A four-day mandate fixes the easiest thing to measure—badge swipes—while leaving the harder management habit untouched.', '強制進辦四天只修了最容易量化的指標——刷卡次數——卻絲毫沒碰更難改變的管理習慣。']
    ],
    gist: {
      q: '這篇反駁的核心論點是什麼？',
      o: ['指導品質取決於管理制度，而非單純進辦天數', '遠距工作完全不影響新人學習，專欄數據全是錯的', '企業應該全面取消實體辦公室以節省租金成本'],
      wrong: {
        1: '作者明確承認診斷值得重視（The diagnosis deserves to be taken seriously），並未全盤否認問題。',
        2: '作者支持「兩天固定進辦＋結構化審查」，不是主張取消辦公室。'
      },
      why: '作者先讓步承認遠距確實可能減少旁聽學習，再拆解「到場＝有指導」的跳躍假設，把問題重新定錨在管理結構。'
    },
    detail: {
      q: '作者用什麼證據反將該專欄一軍？',
      o: ['專欄自己引用的數據顯示兩天進辦配審查留任更高', '自己另外訪問了五百位已經離職的資深主管', '指出軟體公司員工原本就不喜歡在辦公室交談'],
      wrong: {
        1: '文中沒有提到作者另訪五百位離職主管。',
        2: '作者反而肯定旁聽資深同事確實有助學習。'
      },
      why: '原文指出 the column’s own data show that firms pairing two anchor days with scheduled code reviews retained junior staff at higher rates。'
    },
    sound: {
      t: '反駁的轉折句用沉穩對比',
      tip: 'Where the column overreaches is… 與 The real divide is not A, but B 是全篇骨架。對比詞（structured vs. sink or swim）略微放慢，說服力最強。',
      lines: ['The diagNOsis / deserves to be taken SERiously.', 'Where the column overREACHes / is in treating presence as a guaranTEE.', 'The real diVIDE / is not office versus home, / but STRUCtured coaching / versus leaving newcomers to sink or swim.']
    },
    pattern: {
      p: 'Where X overreaches is in ＋ V-ing … The real divide is not A, but B.',
      tip: 'GRE／SAT／大學寫作最加分的反駁骨架：先肯定對方對的那一半，再用 Where … overreaches 精準切入假設漏洞，最後重新定義問題。',
      ex: [['Where the proposal overreaches is in assuming that higher fines alone deter speeding.', '這項提案過度推論之處，在於假設光靠提高罰款就能嚇阻超速。'], ['The real divide is not speed versus accuracy, but clear standards versus guesswork.', '真正的分水嶺不是速度與準確，而是明確標準與憑感覺猜測。']]
    },
    chunks: [
      ['deserves to be taken seriously', '值得認真看待'],
      ['Where the column overreaches is in …', '這篇專欄過度推論之處在於……'],
      ['leaves the harder habit untouched', '讓更難改的習慣絲毫未動'],
      ['sink or swim', '自生自滅；全靠自己撐住']
    ],
    say: {
      task: '針對「大學應該全面禁止學生使用 AI 寫作工具」的主張，用兩分鐘做一次有讓步、有反證的口頭反駁。',
      points: ['先公允承認反對者的合理擔憂', '點出「全面禁止」背後的錯誤假設', '提出更有效的替代架構'],
      model: 'The worry behind a total ban deserves to be taken seriously. If students outsource every draft, they never build the habit of testing their own thinking on the page. Where a blanket ban overreaches is in assuming that rules we cannot reliably enforce will protect learning. Detection tools routinely mislabel careful non-native writers while missing edited machine prose. The real divide, then, is not banning versus allowing software, but grading only finished essays versus assessing process—oral follow-ups, staged drafts, and live revision. A ban polices the easiest surface while leaving weak assignment design untouched.'
    },
    write: {
      task: '針對「所有公共圖書館應該把紙本書全面換成電子書」寫一篇 110–140 字的反駁短文。',
      checks: ['第一段先承認電子書的真實優點', '點出全面替換的盲點或隱藏成本', '結尾提出更有層次的區分，不用情緒化字眼'],
      model: 'The case for expanding digital library collections deserves to be taken seriously. E-books save shelf space, adjust font size for older readers, and reach residents who cannot easily travel to a branch. Where a full replacement overreaches is in treating print and digital lending as interchangeable. Under current publisher licensing, libraries often pay several times the retail price to lease an e-book for a fixed number of loans, whereas a sturdy print copy serves readers for years without renewal fees. Nor does every household have reliable devices for children learning to read. The real choice is not paper versus screens, but balancing open access with sustainable budgets. Replacing every shelf solves a storage metric while narrowing who the library truly serves.'
    }
  },
  {
    id: 's7-u7', stage: 's7', title: 'What “we’ll revisit this” means', zh: '解碼美式職場委婉語與潛台詞', can: '聽懂美式企業公告與會議中禮貌包裝的真實訊號，並用不尷尬的追問確認底線。',
    text: [
      ['In American corporate English, the most consequential sentences are often the blandest ones.', '在美式企業英文裡，後果最重大的句子，往往聽起來最平淡無奇。'],
      ['When a quarterly memo announces that leadership is “streamlining overlapping functions to sharpen focus,” veteran staff do not look for a glossary; they update their resumes.', '當季度備忘錄宣布管理層正在「精簡重疊職能以聚焦核心」時，資深員工不會去查詞彙表，而是直接更新履歷。'],
      ['In meetings, the same softening operates at smaller stakes.', '在會議裡，同樣的緩衝機制也運作在較小的賭注上。'],
      ['“Interesting approach—let’s revisit this in Q3” rarely means a calendar invite is coming in July; more often it is a polite funeral for an idea that lacks a senior sponsor.', '「很有意思的做法，我們第三季再回頭看」很少代表七月真的會有會議邀請；更常是一場體面的告別式，送走一個缺乏高層背書的點子。'],
      ['“We’re still aligning on priorities” usually translates to: two vice presidents disagree, and nobody wants to say so in front of twenty people.', '「我們還在對齊優先順序」通常翻譯成：兩位副總裁意見不合，只是沒人想在二十個人面前挑明。'],
      ['The danger for non-native professionals is not failing to know the vocabulary, but taking the phrasing at face value—or, at the opposite extreme, calling out the euphemism so bluntly that everyone freezes.', '對非母語專業人士而言，風險不在看不懂單字，而在照字面全盤相信；或者走向另一個極端，當眾戳破委婉話術，害全場瞬間僵住。'],
      ['The skilled move lies in the middle: translate privately, then ask one calm, operational question.', '高明的做法介於兩者之間：心裡先翻譯完，再問一個平靜、可執行的問題。'],
      ['Instead of saying “So you’re killing my project,” try: “Happy to park it—before we do, what metric would make it worth reopening next quarter?”', '與其說「所以你要砍掉我的專案」，不如說：「很樂意先擱置——但在那之前，下季要看到什麼指標才值得重啟？」'],
      ['If there is a real path forward, you’ll hear it; if there isn’t, the silence will tell you just as cleanly, without burning a single bridge.', '如果真的還有路，你會聽到具體答案；如果沒有，沉默也會同樣清楚地告訴你，而且一個關係都不會燒壞。']
    ],
    gist: {
      q: '作者建議在會議上聽到委婉推託時，最成熟的做法是什麼？',
      o: ['心裡讀懂訊號，再用平靜的執行面問題確認條件', '當場禮貌要求對方把真正的否定理由直接說清楚', '照對方字面意思先排好下季行事曆，不再多加追問'],
      wrong: {
        1: '作者提醒當眾戳破委婉話術（calling out the euphemism bluntly）只會讓全場僵住。',
        2: '照字面相信（taking the phrasing at face value）正是作者警告的第一種風險。'
      },
      why: 'translate privately, then ask one calm, operational question，既拿到真實資訊又不讓對方難堪。'
    },
    detail: {
      q: '根據文章，“We’re still aligning on priorities” 多半暗示什麼？',
      o: ['兩位高層意見不合，但不願在公開場合點破', '團隊已經達成共識，只差最後簽核流程', '專案因為預算超支已經確定全面中止'],
      wrong: {
        1: '「還在對齊」代表尚未達成共識，不是只差簽核。',
        2: '文中把它對譯為兩位副總裁意見不合，而非預算超支中止。'
      },
      why: '原文直譯：two vice presidents disagree, and nobody wants to say so in front of twenty people。'
    },
    sound: {
      t: '引用企業官腔時微收語氣，轉回提問時放開',
      tip: '念 “Happy to park it—before we do, …” 時，前半輕快大方，破折號後停半拍再穩穩問出 what metric，聽起來完全沒有怨氣。',
      lines: ['The most conseQUENtial sentences / are often the BLANDest ones.', 'Happy to PARK it— / before we do, / what METric would make it worth reopening?', 'If there ISN’T, / the SIlence will tell you just as cleanly.']
    },
    pattern: {
      p: 'Happy to park it—before we do, what … would make it worth …?',
      tip: '面對軟性擱置（let’s revisit / let’s circle back），先配合對方的台階（Happy to park it），再用一個具體門檻測試它到底是「緩兵之計」還是「有條件重啟」。',
      ex: [['Happy to hold off on the redesign—before we do, what user feedback would move it back up the queue?', '很樂意先暫緩改版；在這之前，看到什麼使用者回饋會讓它重回優先清單？'], ['That’s fair—who needs to sign off before we know whether the budget is real?', '合理；那需要誰拍板，我們才能確認這筆預算是真的？']]
    },
    chunks: [
      ['take the phrasing at face value', '照字面意思全盤相信'],
      ['a polite funeral for an idea', '替一個點子辦的體面告別式'],
      ['without burning a single bridge', '完全不撕破臉／不毀掉任何關係'],
      ['Happy to park it—before we do, …', '很樂意先擱置——在那之前……']
    ],
    say: {
      task: '主管在檢討會上對你的提案說：“Great work, let’s revisit this once the dust settles.” 用 90 秒模擬你怎麼回應，既保留顏面又問出真實卡點。',
      points: ['先大方接住對方語氣，不顯 defensively', '提出一個具體的條件或指標問題', '用一句清楚的下一步收尾'],
      model: 'Thanks—I’m completely happy to park this while the launch is our top focus. Before I close out the notes, though, it would help me to know what would make it worth reopening later. Is the main concern engineering bandwidth this quarter, or are we still unsure whether mid-market clients actually want the feature? If it’s bandwidth, I’ll keep the spec tidy for next planning cycle; if it’s client demand, I can quietly test it in two customer calls without asking for any build time. Either way, I’d rather put energy where it counts.'
    },
    write: {
      task: '你讀完一封充滿委婉語氣的公司公告（例如「調整資源配置、聚焦高成長產品」）。寫一篇 110–140 字的備忘或短評，拆解其中三個措辭並給同事務實建議。',
      checks: ['點出至少兩個委婉說法與實際含義', '語氣冷靜分析，不散播恐慌或八卦', '提出具體可執行的提問或行動建議'],
      model: 'Today’s all-hands memo deserves a calmer, closer reading than the rumor mill will give it. Three phrases do most of the heavy lifting. First, “rebalancing investment toward core lines” signals that side projects will not receive new headcount this year, even if no team is being dissolved tomorrow. Second, “exploring vendor efficiencies” usually means renewals over a set threshold will face fresh finance review. Third, “revisiting legacy tools in H2” is a polite way of saying maintenance will continue, while feature requests are effectively frozen. Rather than taking the upbeat tone at face value—or panicking—each team lead should ask one operational question in Friday’s Q&A: which two deliverables stay protected if budgets tighten by ten percent? Clear answers now prevent wasted effort later.'
    }
  },
  {
    id: 's8-u7', stage: 's8', title: 'Holding the room in Q&A', zh: '高壓即席答問：穩住全場', can: '面對帶刺的假設題或答不出的追問，不被牽著鼻子走，坦然說不知道仍維持公信力。',
    text: [
      ['Prepared remarks are a monologue; the real test of authority begins the second someone raises a hand in the third row.', '準備好的講稿只是獨白；真正的份量考驗，從第三排有人舉手的那一秒才開始。'],
      ['Hostile questions rarely arrive wearing a badge. More often they arrive dressed as math: “Given that your pilot failed to lower wait times in two clinics, why should taxpayers fund a citywide rollout?”', '帶刺的問題很少掛著警告牌登場，更常穿著數字的外衣出現：「既然你們的試辦在兩間診所都沒縮短候診時間，納稅人為何要替全市推廣買單？」'],
      ['An anxious speaker swallows the premise whole and scrambles to defend a failure that wasn’t one.', '緊張的講者會把前提整口吞下，手忙腳亂地替一場根本不算失敗的結果辯護。'],
      ['A seasoned speaker slows down by half a beat and separates the premise from the question.', '老練的講者會放慢半拍，把「前提」和「問題」拆開。'],
      ['“Two useful pieces in there,” she says evenly. “On the pilot: six of eight clinics cut waits by twenty percent; the two outliers were the ones that lost a nurse mid-month. On the wider question—should the city spend before fixing staffing?—no, we shouldn’t, which is why Phase Two ties funding to full rosters.”', '「裡面有兩個很有用的部分，」她語氣平穩地說。「先看試辦：八間診所有六間縮短了兩成候診時間；另外兩間例外剛好月中缺了一名護理師。再看更大的問題——市府該不該在補齊人力前就花錢？不該，所以第二階段把經費跟滿編名額綁在一起。」'],
      ['And what when a question genuinely catches you without the number?', '那如果某個問題真的把你問倒、手邊就是沒有數字呢？'],
      ['Nothing erodes trust faster than inventing an approximation you hope nobody checks.', '沒有什麼比現場編一個祈禱沒人查的約略數字更快摧毀信任。'],
      ['Say cleanly: “I don’t have the rural breakdown in front of me, and I’d rather not guess. Leave me your card after, and I’ll send the exact table by noon.”', '乾脆地說：「我手邊沒有偏鄉細分數據，也不想用猜的。會後留張名片給我，中午前我把正確表格寄給你。」'],
      ['A room forgives a missing figure in seconds; it remembers a bluff for years.', '全場幾秒內就會原諒一個漏掉的數字；但一次硬拗吹牛，他們會記上好幾年。']
    ],
    gist: {
      q: '面對夾帶偏頗前提的追問，文中老練講者的第一步是什麼？',
      o: ['放慢半拍，先把對方的預設前提與核心問題拆開', '反過來質疑提問者沒有完整讀完官方發布的簡報', '先承認試辦計畫全面失敗，再承諾明年重新設計'],
      wrong: {
        1: '攻擊提問者只會讓台下站在提問者那邊；文中講者反而肯定「裡面有兩個很有用的部分」。',
        2: '她拒絕吞下「試辦失敗」這個前提（swallows the premise whole），而是還原八間裡有六間見效。'
      },
      why: 'separates the premise from the question，既不落入語言陷阱，也不把現場變成吵架。'
    },
    detail: {
      q: '文章認為現場答不出某項細部數據時，怎樣最能保住公信力？',
      o: ['坦白說手邊沒有、不瞎猜，並給出明確補寄時間', '憑記憶估算一個大概範圍，避免在台上顯得準備不足', '把話題迅速轉回簡報裡自己最熟悉的其他成功案例'],
      wrong: {
        1: '原文警告 Nothing erodes trust faster than inventing an approximation。',
        2: '避而不答會讓聽眾覺得你在迴避關鍵弱點。'
      },
      why: '承認不知＋拒絕猜測＋給出具體跟進時限（by noon），反而展現最高階的專業篤定。'
    },
    sound: {
      t: '拆解問題時的降速與平音',
      tip: '越被挑釁，語速越要降下來。Two useful pieces in there 念得像在整理白板，平靜本身就是掌控權。',
      lines: ['Two USEful pieces in there.', 'Should the city spend before fixing staffing? / NO, we SHOULDN’T.', 'I don’t have that figure in front of me, / and I’d rather not GUESS.']
    },
    pattern: {
      p: 'Two useful pieces in there. On X: … On the wider question: …',
      tip: '高壓答問萬用拆彈法：先替對方把帶刺的長問題切塊，你就瞬間拿回議程主導權，還顯得從容有風度。',
      ex: [['Two pieces to unpack there. On the cost: the figure covers three years, not one. On whether we should phase it in—yes, I agree.', '這題有兩部分要拆開看。成本方面，那個數字涵蓋三年而非一年；至於是否分階段導入，是的，我同意。'], ['I don’t have the Q1 regional split in front of me, and I’d rather not guess—I’ll circulate it by five today.', '我手邊沒有第一季分區拆解，不想用猜的；今天五點前我會把正確資料寄給大家。']]
    },
    chunks: [
      ['swallow the premise whole', '把對方的前提整口吞下'],
      ['Two useful pieces in there.', '這裡面有兩個很有用的部分。'],
      ['I’d rather not guess.', '我寧可不用猜的。'],
      ['A room forgives a missing figure; it remembers a bluff.', '全場會原諒漏掉的數字，但會記住一次硬拗。']
    ],
    say: {
      task: '模擬簡報後答問（90 秒）：台下尖銳發問「你們的新方案上季拖慢了兩組人，為什麼還敢全公司推行？」請拆開前提、補齊脈絡，再示範如何優雅處理一個你手邊沒有確切數字的追問。',
      points: ['沒有吞下「全面拖慢」的單一前提', '語氣平穩、肯定提問背後的真實關切', '對缺的數字坦承不知並給出具體回報時間'],
      model: 'There are two fair pieces in that question, so let me separate them. First, on last quarter’s trial: five of seven teams cut handoff time by a third; the two teams that slowed down were migrating legacy records in the same week, which we shouldn’t have stacked together. On the wider question—should we roll this out to groups mid-migration?—no, we shouldn’t, and the new schedule explicitly exempts them. As for the exact training hours per manager in the Tokyo office, I don’t have that breakdown in front of me and I’d rather not guess. If you’ll leave me your email right after, I’ll send the full table before five today.'
    },
    write: {
      task: '為一場重要簡報寫一份 120–150 字的「棘手提問應對備忘」，包含一個帶刺假設題的拆解腳本，以及一句你會如何誠實處理未知數據的收尾原則。',
      checks: ['寫出對方可能的尖銳原話與藏在裡面的前提', '示範先拆分再回應的口語化英文回答', '保留不硬拗、不防衛的從容口吻'],
      model: 'Anticipated pushback at Thursday’s board review: “Given that churn ticked up after the price change, didn’t the new tier backfire?” Hidden premise: the price change alone drove every cancellation. Working response: “Two useful pieces there. On churn: monthly cancellations rose by 1.2 points in April, almost all among single-seat accounts that had been inactive for ninety days. Meanwhile, multi-seat renewals hit a two-year high, so net revenue grew by nine percent. On the wider question—did we communicate the transition well enough to solo users?—no, we didn’t, and we are adding a thirty-day grace option before the next billing wave.” Guardrail for unknowns: if anyone asks for the exact support-ticket count by region, do not estimate on the fly. Say cleanly, “I don’t have the regional split in front of me and I’d rather not guess; I’ll send the table by noon tomorrow.”'
    }
  }
];
