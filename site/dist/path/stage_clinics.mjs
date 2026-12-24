// 八階段核心突破微課 × 華語學習者「中式英文 ⇄ 自然美語」診所（Pre-A1 → 近母語）。
// 每個階段包含：核心瓶頸剖析（bottleneck）、三大突破槓桿（levers）、4 組高頻 L1 干擾診斷對照（l1Fixes，共 32 組）、
// 以及 2 題階段綜合診斷挑戰（checks，共 16 題；o[0] 為正解，畫面依固定種子重排，每個干擾選項皆附錯因 wrong）。

export const STAGE_CLINICS = {
  s1: {
    stageId: 's1',
    title: 'Pre-A1 突破微課：先連上聲音與基本句骨架',
    bottleneck: '80% 零基礎卡在「用注音或中文諧音硬記字母」，結果看到新字念不出來、聽到慢速句子也抓不到節奏。',
    levers: [
      '先分清最致命的 5 組音（/ɪ/ vs /iː/、/æ/ vs /ɛ/、/θ/ vs /s/、/l/ vs /r/、/v/ vs /w/），不靠中文硬套。',
      '每句英文都先找「誰（主詞）＋動詞」：描寫身分或狀態一定要補 be 動詞（am / is / are）。',
      '從第一週就背「完整短句（chunks）」而非孤立單字，並大聲朗讀出來。'
    ],
    l1Fixes: [
      { bad: 'I happy today.', good: 'I’m happy today.', why: '中文「我很開心」不需動詞，但英文形容詞 happy 前面必須補 be 動詞 am。' },
      { bad: 'I very like apples.', good: 'I really like apples.', why: 'very 修飾形容詞／副詞（very good），修飾動詞 like 要用 really 或 a lot（放句尾）。' },
      { bad: 'Open the light, please.', good: 'Turn on the light, please.', why: '電器開關英文用 turn on / turn off；open 用在門、窗、書本或盒子。' },
      { bad: 'My brother has ten years.', good: 'My brother is ten.', why: '英文說年齡永遠用 be 動詞（is ten），不用 have / has。' }
    ],
    checks: [
      {
        id: 'cl-s1-1',
        q: '想說「我非常喜歡這首歌」，哪一句符合英文語法與自然說法？',
        o: ['I really like this song.', 'I very like this song.', 'I am very like this song.'],
        wrong: {
          1: 'very 不能直接修飾一般動詞 like，應改用 really like 或 like ... very much。',
          2: 'am 與一般動詞 like 不可直接並排，且 very 仍不能修飾 like。'
        },
        why: '修飾一般動詞的程度副詞用 really（放動詞前）或 a lot / very much（放句尾）。'
      },
      {
        id: 'cl-s1-2',
        q: '房間太暗了，想請朋友「開燈」，哪一句最自然正確？',
        o: ['Could you turn on the light?', 'Could you open the light?', 'Could you start the light?'],
        wrong: {
          1: '受中文「開燈」直譯影響；電器與水龍頭要用 turn on，不用 open。',
          2: 'start 用於引擎、機器或活動（start the car），不搭配燈光。'
        },
        why: '控制燈具、電視、冷氣一律用 turn on / turn off。'
      }
    ]
  },
  s2: {
    stageId: 's2',
    title: 'A1 突破微課：建立時態直覺與生活問答節奏',
    bottleneck: '很多 A1 學習者看得懂單字，卻在問句漏掉 do/does、第三人稱忘記加 -s，或把「我沒有時間」講成 I no time。',
    levers: [
      '把一般動詞問句（Do you...? / Does he...?）與 be 動詞問句（Are you...? / Is it...?）徹底分家。',
      '練習用「時間詞決定動詞樣子」：every day → 原形／-s，right now → be + V-ing。',
      '開始讀 95% 都看得懂的繪本與分級短文，每天累積 10–15 分鐘無查字閱讀。'
    ],
    l1Fixes: [
      { bad: 'Is she work at a bank?', good: 'Does she work at a bank?', why: '句中有一般動詞 work，問習慣要用助動詞 Does，不能拿 Is 來開頭。' },
      { bad: 'Yesterday I am very busy.', good: 'Yesterday I was very busy.', why: '時間詞是 yesterday（昨天），be 動詞 am 必須跟著變成過去式 was。' },
      { bad: 'I don’t have many money.', good: 'I don’t have much money.', why: 'money 是不可數名詞，搭配 much 或 a lot of；many 只配可數複數名詞。' },
      { bad: 'How does it look like?', good: 'What does it look like?', why: '問長相外觀用 What ... look like?；若用 How 則不要加 like（How does it look?）。' }
    ],
    checks: [
      {
        id: 'cl-s2-1',
        q: '你想問新朋友「你平常週末煮飯嗎？」，哪一句文法完全正確？',
        o: ['Do you usually cook on weekends?', 'Are you usually cook on weekends?', 'Do you usually cooking on weekends?'],
        wrong: {
          1: 'cook 是一般動詞，問習慣要用助動詞 Do，不能用 Are。',
          2: '助動詞 Do 後面必須接原形動詞 cook，不可接 cooking。'
        },
        why: '詢問習慣動作固定使用「Do/Does + 主詞 + 原形動詞」。'
      },
      {
        id: 'cl-s2-2',
        q: '你想表達「我們沒有太多時間了」，哪一句正確？',
        o: ['We don’t have much time left.', 'We don’t have many time left.', 'We no have much time left.'],
        wrong: {
          1: 'time（時間）是不可數名詞，必須配 much，不能配 many。',
          2: '一般動詞 have 的否定要靠助動詞 don’t，不可直接寫 no have。'
        },
        why: '不可數名詞（time, money, water, information）否定與疑問配 much。'
      }
    ]
  },
  s3: {
    stageId: 's3',
    title: 'A2 突破微課：告別雙重連接詞，把一件事說完整',
    bottleneck: 'A2 邁向 B1 最大的門檻是「中式句子結構干擾」（Because... so... / Although... but...），以及情緒分詞 -ed / -ing 顛倒。',
    levers: [
      '記死一條鐵律：英文一句裡「Because 與 so 二選一」、「Although 與 but 二選一」，絕不同時出現。',
      '區分「讓人覺得……（-ing）」與「自己感到……（-ed）」：The class is interesting; I am interested.',
      '練習連續開口 30–45 秒交代完整事件：先背景 → 再轉折問題 → 最後解決與心得。'
    ],
    l1Fixes: [
      { bad: 'Because it rained, so we stayed home.', good: 'Because it rained, we stayed home.', why: '英文一個複句只要一個連接詞；有了 Because 就不要再寫 so。' },
      { bad: 'Although he is tired, but he kept going.', good: 'Although he was tired, he kept going.', why: 'Although 與 but 不可並用，保留其中一個即可，且過去敘事時態須一致。' },
      { bad: 'I am very boring in this meeting.', good: 'I’m really bored in this meeting.', why: 'boring 是「讓人覺得無聊的」（說自己 boring 會變成「我很無趣」）；感到無聊用 bored。' },
      { bad: 'I will call you when I will arrive.', good: 'I’ll call you when I arrive.', why: '時間與條件子句（when / if / before）談未來時用現在式 arrive，不放 will。' }
    ],
    checks: [
      {
        id: 'cl-s3-1',
        q: '哪一句正確表達「雖然這家旅館比較遠，但是非常安靜」？',
        o: ['Although the hotel is farther away, it’s very quiet.', 'Although the hotel is farther away, but it’s very quiet.', 'Though the hotel is farther away, so it’s very quiet.'],
        wrong: {
          1: 'Although 和 but 不可在同一個句子裡雙重出現。',
          2: 'Though 表讓步，後面不可再接表結果的 so，且同樣違反單一連接詞原則。'
        },
        why: '英文讓步複句只留一個連接詞（Although A, B 或 A, but B）。'
      },
      {
        id: 'cl-s3-2',
        q: '看完一部精彩電影後，你想說「這部片超刺激，我們都覺得很興奮」，哪句正確？',
        o: ['The movie was exciting, and we were all excited.', 'The movie was excited, and we were all exciting.', 'The movie was exciting, and we were all exciting.'],
        wrong: {
          1: '完全顛倒了！電影本身「令人興奮」是 exciting，人「感到興奮」是 excited。',
          2: '人感到興奮應用過去分詞 excited，說 we were exciting 變成「我們很刺激」。'
        },
        why: '事物讓人產生感覺用 -ing（exciting / interesting）；人內心感到某種情緒用 -ed（excited / interested）。'
      }
    ]
  },
  s4: {
    stageId: 's4',
    title: 'B1 突破微課：跨越中級高原，用英英思維與結構展開段落',
    bottleneck: '多數學習者停在 B1 多年，因為「只讀短句不讀長文、只背孤立單字不記動詞搭配、口說總是第一句就結束」。',
    levers: [
      '將每日閱讀量拉升至 15–20 分鐘連續英文（目標累積 200,000 字），讓完成式、關係子句自然內化。',
      '開口與寫作強制用「PRE 結構」：Point（立場）→ Reason（理由）→ Example（具體故事例子）。',
      '開始系統消滅「假及物／多餘介系詞」錯誤（discuss about, marry with, explain me）。'
    ],
    l1Fixes: [
      { bad: 'Let’s discuss about the new plan.', good: 'Let’s discuss the new plan.', why: 'discuss 本身就是及物動詞「討論某事」，後面直接接受詞，不可加 about。' },
      { bad: 'Can you explain me this rule?', good: 'Can you explain this rule to me?', why: 'explain 不能像 give 一樣接雙受詞，固定句型是 explain + 事物 + to + 人。' },
      { bad: 'I suggest you to take the early train.', good: 'I suggest taking the early train.', why: 'suggest 後面不接人＋to V；請用 suggest + V-ing 或 suggest that + 子句。' },
      { bad: 'I have lived here since five years.', good: 'I’ve lived here for five years.', why: 'for 接「一段時間長度（five years）」；since 接「起始時間點（2021 / last May）」。' }
    ],
    checks: [
      {
        id: 'cl-s4-1',
        q: '開會時你想說「我建議我們把簡報縮短到十分鐘」，哪一句最道地無誤？',
        o: ['I suggest keeping the presentation under ten minutes.', 'I suggest us to keep the presentation under ten minutes.', 'I suggest about keeping the presentation under ten minutes.'],
        wrong: {
          1: 'suggest 後面不可接「受詞＋to V」，這是華語「建議某人做某事」最常見直譯錯。',
          2: 'suggest 是及物動詞，直接接動名詞 keeping 或 that 子句，不加 about。'
        },
        why: 'suggest + V-ing 或 suggest (that) + 主詞 + 原形動詞，是 B1–B2 必備正確結構。'
      },
      {
        id: 'cl-s4-2',
        q: '哪一句正確使用 explain 與介系詞搭配？',
        o: ['Could you explain the billing change to me?', 'Could you explain me the billing change?', 'Could you discuss about the billing change to me?'],
        wrong: {
          1: 'explain 不可直接接人（me）再接事物，必須說 explain something to someone。',
          2: 'discuss 不加 about，也不搭配 to me（應說 discuss the billing change with me）。'
        },
        why: '高頻動詞固定骨架：explain X to Y；discuss X with Y。'
      }
    ]
  },
  s5: {
    stageId: 's5',
    title: 'B2 突破微課：斷奶分級教材，迎戰真實美語語速與因果思辨',
    bottleneck: '能看懂課本，卻聽不懂 CNN／NPR 正常語速連音、寫英文郵件與評論總是語氣過直或缺乏邏輯連接。',
    levers: [
      '用「盲聽三遍循環」攻克美式叢林連音（Flap-T、弱讀 schwa、子音連母音），不再依賴雙語字幕。',
      '寫作與口說學會區分「事實數據」與「因果推測」（could have / suggests rather than proves）。',
      '避開重複贅語（return back, in my opinion I think），改用精準搭配詞（collocations）拉升職場專業感。'
    ],
    l1Fixes: [
      { bad: 'According to my opinion, the price is too expensive.', good: 'In my view, the price is too high.', why: '不說 according to my opinion（according to 只引述他人或來源）；價格是 high/low，物品才是 expensive/cheap。' },
      { bad: 'We need to consider about the budget.', good: 'We need to take the budget into account.', why: 'consider 是及物動詞不加 about；改用 take ... into account 更有 B2 職場流暢度。' },
      { bad: 'The new software can help us improve our efficiency very much.', good: 'The new software can significantly boost our efficiency.', why: '句尾接 very much 偏口語初中級；B2 專業寫作用副詞＋有力動詞（significantly boost）。' },
      { bad: 'Despite it was raining heavily, the event succeeded.', good: 'Despite the heavy rain, the event went ahead smoothly.', why: 'Despite / In spite of 是介系詞，後面接名詞片語（the heavy rain），不可直接接完整子句。' }
    ],
    checks: [
      {
        id: 'cl-s5-1',
        q: '商業報告要表達「儘管預算吃緊，團隊仍準時交付」，哪一句文法完全正確？',
        o: ['Despite the tight budget, the team delivered on time.', 'Despite the budget was tight, the team delivered on time.', 'Although the tight budget, the team delivered on time.'],
        wrong: {
          1: 'Despite 是介系詞，不可直接接完整子句 the budget was tight（若要接子句須改 Although 或 Despite the fact that）。',
          2: 'Although 是連接詞，後面必須接完整主詞＋動詞子句，不可只接名詞片語。'
        },
        why: 'B2–SAT 經典必考對比：Despite＋名詞片語；Although＋完整子句。'
      },
      {
        id: 'cl-s5-2',
        q: '下列哪一句的用字與搭配最符合專業美語職場標準？',
        o: ['In my view, the shipping fee is too high for small orders.', 'According to my opinion, the shipping fee is too expensive for small orders.', 'In my opinion, I think the shipping fee is very much expensive.'],
        wrong: {
          1: '犯了兩個經典錯誤：According to my opinion（應改 In my view）以及 fee is expensive（費用應用 high）。',
          2: 'In my opinion 與 I think 語意重複，且 very much 不直接修飾原級形容詞 expensive。'
        },
        why: '精準搭配：In my view + fee/price is high，簡潔俐落無贅字。'
      }
    ]
  },
  s6: {
    stageId: 's6',
    title: 'C1 突破微課：從「流利」進階到「精準、分寸與美語推理」',
    bottleneck: '能自在聊日常與工作，但一讀 The Economist / SAT / GRE / 法律合約就抓不到反諷、限定語、讓步架構與細膩近義詞差異。',
    levers: [
      '查字全面改用英英詞典＋搭配詞典，不再問「中文意思」，改問「語氣強弱、適用對象、常見搭配」。',
      '精讀每篇長文前先畫「論證骨架」：主張（Claim）→ 證據（Evidence）→ 讓步（Concession）→ 限定邊界（Qualification）。',
      '同步開啟美式經典修辭寫作（*Elements of Style* / *On Writing Well*）與 SAT／TOEFL 2026／IELTS 實戰。'
    ],
    l1Fixes: [
      { bad: 'The author strongly opposes to this policy.', good: 'The author strongly opposes this policy.', why: 'oppose 是及物動詞直接接受詞（oppose X）；只有形容詞片語 be opposed to X 才加 to。' },
      { bad: 'Having finished the report, the printer broke down.', good: 'Just as I finished the report, the printer broke down.', why: '懸垂修飾語（SAT 必考地雷！）：原句變成「印表機寫完報告」，分詞主詞必須與主句主詞一致。' },
      { bad: 'The study proves that coffee is good for memory.', good: 'The study associates moderate coffee intake with improved recall in older adults.', why: '觀察性研究不等於「證明因果」；精準寫出 associates ... with 與適用對象才具 C1 學術嚴謹度。' },
      { bad: 'As a matter of fact, there are many different kinds of reasons.', good: 'Three factors explain the shift.', why: '砍掉無資訊量的充字數片語（As a matter of fact / there are many different kinds of），句子力量瞬間翻倍。' }
    ],
    checks: [
      {
        id: 'cl-s6-1',
        q: 'Digital SAT 必考「修飾語一致」：選出沒有懸垂修飾語（dangling modifier）的句子：',
        o: ['After reviewing all twelve proposals, the committee selected two finalists.', 'After reviewing all twelve proposals, two finalists were selected by the panel.', 'After reviewing all twelve proposals, the room grew quiet before the vote.'],
        wrong: {
          1: '主句主詞變成 two finalists，語法上變成「兩位入圍者審閱了十二份提案」。',
          2: '主句主詞變成 the room，語法上變成「房間審閱了十二份提案」。'
        },
        why: '句首分詞片語（After reviewing...）的動作執行者，必須緊接在逗號後擔任主句主詞（the committee）。'
      },
      {
        id: 'cl-s6-2',
        q: '以下哪一句最精準且無冗詞地表達「這項措施有幫助，但無法解決根本缺口」？',
        o: ['While the subsidy eases short-term costs, it leaves the underlying shortage intact.', 'Even though the subsidy is somewhat helpful in many various ways, it cannot completely fix everything.', 'The subsidy opposes to high prices, so therefore it solves half of the problem.'],
        wrong: {
          1: 'many various 語意重複，且 vague 的 fix everything 缺乏 C1 精準度。',
          2: 'oppose 不加 to，且 so therefore 雙重連接詞冗餘。'
        },
        why: '用精準動詞（eases / leaves ... intact）對照短期舒緩與結構問題，是 C1–GRE 級書面語典範。'
      }
    ]
  },
  s7: {
    stageId: 's7',
    title: 'C2 突破微課：操控語氣刻度、跨文本綜合與 GRE／GMAT 思辨',
    bottleneck: '文法幾乎零錯誤，但文章讀起來仍像「翻譯出來的教科書」——不是說太滿（clearly / obviously），就是過度堆疊名詞讓句子僵硬沉重。',
    levers: [
      '落實 *Style: Lessons in Clarity and Grace* 核心法則：把動作從抽象名詞（implementation / utilization）還給有力動詞。',
      '每份寫作強制「兩輪修稿」：初稿寫完隔天再讀，至少刪去 15% 空洞修飾詞與自我欣賞的句子。',
      '透過 GRE Verbal（語意張力）、GMAT CR（商業歸因漏洞）與 Cambridge CPE（搭配與多文體）把精準度推到極致。'
    ],
    l1Fixes: [
      { bad: 'The implementation of the new schedule led to an improvement in attendance.', good: 'Adopting the new schedule raised attendance.', why: '典型名詞化僵硬句（implementation / improvement）；改由具體動作動詞主導，從 12 字精簡為 6 字卻更清晰。' },
      { bad: 'This evidence clearly and obviously proves the theory is 100% true.', good: 'These findings support the model within urban districts, though rural data remain sparse.', why: 'C2 論述不用 clearly / obviously / 100% 虛張聲勢，而是具體標明證據邊界。' },
      { bad: 'The committee’s report didn’t give any light on the discrepancy.', good: 'The committee’s report failed to shed light on the discrepancy.', why: '固定慣用搭配是 shed / cast light on，不能中式直譯成 give light on。' },
      { bad: 'Not only the budget was cut, but also two clinics closed.', good: 'Not only was the budget cut, but two clinics also closed.', why: '否定副詞片語 Not only 置於句首時，第一個子句必須主助動詞倒裝（was the budget cut）。' }
    ],
    checks: [
      {
        id: 'cl-s7-1',
        q: '下列哪一句把僵硬名詞化（nominalization）成功改寫為清晰有力的 C2 英文？',
        o: ['Inspectors audited three warehouses after customers reported damaged shipments.', 'The conduction of an audit of three warehouses was performed subsequent to the receipt of damage reports.', 'There was an occurrence of warehouse auditing that happened after damaged reports were received.'],
        wrong: {
          1: '連用 conduction / audit / receipt 三層名詞化與被動語態，沉重難讀。',
          2: 'There was an occurrence of ... that happened 嚴重拖泥帶水。'
        },
        why: '讓真正做事的人當主詞（Inspectors / customers）、把核心動作放進動詞（audited / reported），就是最高階清晰寫作。'
      },
      {
        id: 'cl-s7-2',
        q: '選出句首否定倒裝（negative inversion）完全正確的 C2 句子：',
        o: ['Seldom have coastal stations recorded such low pressure in April.', 'Seldom coastal stations have recorded such low pressure in April.', 'Seldom did coastal stations recorded such low pressure in April.'],
        wrong: {
          1: 'Seldom 置於句首時必須倒裝，助動詞 have 應移到主詞 coastal stations 前面。',
          2: 'did 後面必須接原形動詞 record，不可接過去式 recorded。'
        },
        why: 'Seldom / Rarely / Never / Not only 放句首修飾整句時，主句需「助動詞＋主詞＋動詞」倒裝。'
      }
    ]
  },
  s8: {
    stageId: 's8',
    title: '近母語突破微課：文化語用、LSAT 嚴密邏輯與個人英語聲音',
    bottleneck: '連 C2 檢定都過了，卻仍在美式脫口秀笑點、熟人即席鬥嘴、沉重時刻安慰與跨國語域微調時慢半拍。',
    levers: [
      '從「背規則」徹底轉向「聽語氣、讀潛台詞、看受眾」：能區分英美細微語用差（quite good / table it）並輕鬆確認。',
      '用 LSAT Logical Reasoning 磨利對條件限定詞（only if / unless / most / some）的精準雷達。',
      '大量沉浸真人高密度對話與經典散文，建立聽得出「是你本人」而非樣板 AI 或教科書的個人寫作與口語風格。'
    ],
    l1Fixes: [
      { bad: 'Cheer up! Everything happens for a reason, so don’t be sad.', good: 'I’m so sorry you’re going through this. I’ll bring dinner Thursday—no need to answer the door.', why: '英語深層慰問避開空洞說教（Cheer up / everything happens for a reason），以具體陪伴取代催促振作。' },
      { bad: 'Your joke is very funny! Now let us return to the serious agenda.', good: 'Fair shot—I’ll allow it. Now, before we lose the room, let’s look at Q3.', why: '幽默接話不需口頭宣布「你的笑話很好笑」，用輕巧回扣接住再自然轉場，才是近母語節奏。' },
      { bad: 'Only if you finish early, you can leave. (= If you finish early, you can leave.)', good: 'You can leave only if you finish early. (= Leaving requires finishing early.)', why: 'LSAT／法律級邏輯關鍵：only if 引導的是「必要條件」，而非充分條件！提早做完不一定能走，但沒做完一定不能走。' },
      { bad: 'In Taiwanese culture, people traditionally express care by asking about meals.', good: 'My grandmother never asked if I was happy; she asked if I had eaten, which meant the same thing.', why: '用具體人物與對話呈現文化肌理，遠比人類學教科書式的「在某某文化中……」更動人。' }
    ],
    checks: [
      {
        id: 'cl-s8-1',
        q: 'LSAT 邏輯精準度檢核：“A manuscript is accepted ONLY IF two reviewers endorse it.” 依據這句話，下列哪一項必然為真？',
        o: ['如果某篇稿件沒有獲得兩位審稿人推薦，它一定不會被錄用。', '只要獲得兩位審稿人推薦，該稿件就保證一定會被錄用。', '若稿件未被錄用，代表完全沒有任何審稿人推薦它。'],
        wrong: {
          1: '混淆必要與充分條件！only if 表示「兩位推薦」是必要門檻，但編輯部可能還有版面等其他條件。',
          2: '沒錄用可能只差一位推薦或因其他原因，不代表零人推薦。'
        },
        why: 'A only if B 邏輯等價於「If A, then B」，逆否命題為「If not B, then not A」——讀合約與 LSAT 必備硬功夫。'
      },
      {
        id: 'cl-s8-2',
        q: '跨文化高階溝通：對方在美國會議說 “Let’s put a pin in that for now.”，最準確的語用理解與接話是？',
        o: ['對方建議先暫時記下這個議題、會後或稍晚再回頭處理；你可順勢確認何時跟進。', '對方對你的提案極度不滿，要求你立刻刪除這項企劃不再提起。', '對方請你拿圖釘把簡報紙本釘在會議室的公告欄上。'],
        wrong: {
          1: 'put a pin in something 是美式職場常態性的節奏控管，並非否決或憤怒。',
          2: '這是字面誤讀慣用語。'
        },
        why: 'put a pin in it = 暫時擱置並做記號以便稍後再議；回一句 “Sounds good—I’ll circle back on Thursday.” 既道地又確保不漏球。'
      }
    ]
  }
};
