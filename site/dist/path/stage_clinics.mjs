// 八階段的常見直譯對照：每階段 3–5 組對照（bad 是錯誤示範）與 2 題診斷。o[0] 為正解，wrong 說明各錯誤選項。
export const STAGE_CLINICS = {
  s1: {
    stageId: 's1',
    l1Fixes: [
      { bad: 'I happy today.', good: 'I’m happy today.', why: '中文「我很開心」不需動詞，但英文形容詞 happy 前面必須補 be 動詞 am。' },
      { bad: 'I very like apples.', good: 'I really like apples.', why: 'very 修飾形容詞／副詞（very good），修飾動詞 like 要用 really 或 a lot（放句尾）。' },
      { bad: 'Open the light, please.', good: 'Turn on the light, please.', why: '電器開關英文用 turn on / turn off；open 用在門、窗、書本或盒子。' },
      { bad: 'Today is very cold.', good: 'It’s really cold today.', why: '英文講天氣用 It 當虛主詞（It’s cold / It’s raining），不拿 Today 當主詞。' }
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
    l1Fixes: [
      { bad: 'Is she work at a bank?', good: 'Does she work at a bank?', why: '句中有一般動詞 work，問習慣要用助動詞 Does，不能拿 Is 來開頭。' },
      { bad: 'Yesterday I am very busy.', good: 'Yesterday I was very busy.', why: '時間詞是 yesterday（昨天），be 動詞 am 必須跟著變成過去式 was。' },
      { bad: 'I don’t have many money.', good: 'I don’t have much money.', why: 'money 是不可數名詞，搭配 much 或 a lot of；many 只配可數複數名詞。' },
      { bad: 'I will go back to home now.', good: 'I’m heading home now.', why: 'home 當副詞「回家」時前面不加 to（go home / head home），說現在要回去了用進行式最自然。' }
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
    l1Fixes: [
      { bad: 'Because it rained, so we stayed home.', good: 'Because it rained, we stayed home.', why: '英文一個複句只要一個連接詞；有了 Because 就不要再寫 so。' },
      { bad: 'Although he is tired, but he kept going.', good: 'Although he was tired, he kept going.', why: 'Although 與 but 不可並用，保留其中一個即可，且過去敘事時態須一致。' },
      { bad: 'I am very boring in this meeting.', good: 'I’m really bored in this meeting.', why: 'boring 是「讓人覺得無聊的」（說自己 boring 會變成「我很無趣」）；感到無聊用 bored。' },
      { bad: 'I will call you when I will arrive.', good: 'I’ll call you when I arrive.', why: '時間與條件子句（when / if / before）談未來時用現在式 arrive，不放 will。' },
      { bad: 'I forgot my keys at home.', good: 'I left my keys at home.', why: '英文表達「把東西遺忘在某個地點」用 leave（過去式 left）；forgot 後通常不加地點。' }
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
    l1Fixes: [
      { bad: 'Let’s discuss about the new plan.', good: 'Let’s discuss the new plan.', why: 'discuss 本身就是及物動詞「討論某事」，後面直接接受詞，不可加 about。' },
      { bad: 'Can you explain me this rule?', good: 'Can you explain this rule to me?', why: 'explain 不能像 give 一樣接雙受詞，固定句型是 explain + 事物 + to + 人。' },
      { bad: 'I suggest you to take the early train.', good: 'I suggest taking the early train.', why: 'suggest 後面不接人＋to V；請用 suggest + V-ing 或 suggest that + 子句。' },
      { bad: 'I have lived here since five years.', good: 'I’ve lived here for five years.', why: 'for 接「一段時間長度（five years）」；since 接「起始時間點（2021 / last May）」。' },
      { bad: 'I’m looking forward to see you soon.', good: 'I’m looking forward to seeing you soon.', why: 'look forward to 裡的 to 是介系詞，後面必須接動名詞 V-ing（seeing / hearing），不可接原形。' }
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
    l1Fixes: [
      { bad: 'According to my opinion, the price is too expensive.', good: 'In my view, the price is too high.', why: '不說 according to my opinion（according to 只引述他人或來源）；價格是 high/low，物品才是 expensive/cheap。' },
      { bad: 'We need to consider about the budget.', good: 'We need to take the budget into account.', why: 'consider 是及物動詞不加 about；改用 take ... into account 更有 B2 職場流暢度。' },
      { bad: 'The new software can help us improve our efficiency very much.', good: 'The new software can significantly boost our efficiency.', why: '句尾接 very much 偏口語初中級；B2 專業寫作用副詞＋有力動詞（significantly boost）。' },
      { bad: 'Despite it was raining heavily, the event succeeded.', good: 'Despite the heavy rain, the event went ahead smoothly.', why: 'Despite / In spite of 是介系詞，後面接名詞片語（the heavy rain），不可直接接完整子句。' },
      { bad: 'Could you give me some advices on my resume?', good: 'Could you give me some advice on my resume?', why: 'advice、information、equipment、feedback 都是不可數名詞，不可加 -s；要數數量時用 a piece of advice。' }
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
    l1Fixes: [
      { bad: 'The author strongly opposes to this policy.', good: 'The author strongly opposes this policy.', why: 'oppose 是及物動詞直接接受詞（oppose X）；只有形容詞片語 be opposed to X 才加 to。' },
      { bad: 'Having finished the report, the printer broke down.', good: 'Just as I finished the report, the printer broke down.', why: '懸垂修飾語：原句變成「印表機寫完報告」，分詞主詞必須與主句主詞一致。' },
      { bad: 'The study proves that coffee is good for memory.', good: 'The study associates moderate coffee intake with improved recall in older adults.', why: '觀察性研究不等於「證明因果」；精準寫出 associates ... with 與適用對象才具 C1 學術嚴謹度。' },
      { bad: 'As a matter of fact, there are many different kinds of reasons.', good: 'Three factors explain the shift.', why: '砍掉無資訊量的充字數片語（As a matter of fact / there are many different kinds of），句子更有力。' },
      { bad: 'The main reason we delayed is because the vendor failed inspection.', good: 'The main reason we delayed is that the vendor failed inspection.', why: 'reason 與 because 語意重複；正式報告與學術寫作統一使用 The reason … is that …。' }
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
    l1Fixes: [
      { bad: 'The implementation of the new schedule led to an improvement in attendance.', good: 'Adopting the new schedule raised attendance.', why: '典型名詞化僵硬句（implementation / improvement）；改由具體動作動詞主導，從 12 字精簡為 6 字卻更清晰。' },
      { bad: 'This evidence clearly and obviously proves the theory is 100% true.', good: 'These findings support the model within urban districts, though rural data remain sparse.', why: 'C2 論述不用 clearly / obviously / 100% 虛張聲勢，而是具體標明證據邊界。' },
      { bad: 'The committee’s report didn’t give any light on the discrepancy.', good: 'The committee’s report failed to shed light on the discrepancy.', why: '固定慣用搭配是 shed / cast light on，不能中式直譯成 give light on。' },
      { bad: 'Not only the budget was cut, but also two clinics closed.', good: 'Not only was the budget cut, but two clinics also closed.', why: '否定副詞片語 Not only 置於句首時，第一個子句必須主助動詞倒裝（was the budget cut）。' },
      { bad: 'This policy paper is definitely worth to read.', good: 'This policy paper is well worth reading.', why: 'worth 後接動名詞 V-ing 或名詞（worth reading / worth the effort），不接 to V；修飾 worth 常用 well。' }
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
    l1Fixes: [
      { bad: 'Your joke is very funny! Now let us return to the serious agenda.', good: 'Fair shot—I’ll allow it. Now, before we lose the room, let’s look at Q3.', why: '幽默接話不需口頭宣布「你的笑話很好笑」，用輕巧回扣接住再自然轉場，才是近母語節奏。' },
      { bad: 'Only if you finish early, you can leave. (= If you finish early, you can leave.)', good: 'You can leave only if you finish early. (= Leaving requires finishing early.)', why: 'LSAT／法律級邏輯關鍵：only if 引導的是「必要條件」，而非充分條件！提早做完不一定能走，但沒做完一定不能走。' },
      { bad: 'Sorry to bother you, I just have a tiny stupid question about Q3.', good: 'Quick question on the Q3 numbers—do you have two minutes?', why: '過度自貶（stupid question）反而削弱專業感；高階美式職場重視簡明直接、尊重對方時間的開場。' }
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
