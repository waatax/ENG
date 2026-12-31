// 站內教材對應表：每個單元接哪幾份站內教材。[網址（相對於網站根目錄）, 名稱, 這裡為什麼要練它]
// 有獨立網址的文法、任務、案件、工坊、會話、沉浸與精進課，每份至少排進一個單元（test_path.mjs 檢查）。
const G = (id, t, w) => [`#grammar/${id}`, `文法｜${t}`, w];
const M = (id, t, w) => [`fluency/#mission/${id}/0`, `實戰｜${t}`, w];
const C = (id, t, w) => [`fluency/#cases/${id}`, `案件｜${t}`, w];
const W = (id, t, w) => [`fluency/#workshop/${id}`, `造句｜${t}`, w];
const T = (id, t, w) => [`sentences/#conversation/${id}`, `會話｜${t}`, w];
const K = (id, t, w) => [`#knowledge/${id}`, `圖解｜${t}`, w];
const A = (id, t, w) => [`#advanced/${id}`, `精進｜${t}`, w];
const I = (room, id, t, w) => [`immersion/#${room}/${id}`, `${{ news: '新聞', magazine: '雜誌', drama: '美劇', connect: '交流' }[room]}｜${t}`, w];

export const UNIT_LINKS = {
  's1-u1': [['#phonics', '拼讀｜字母與發音', '先把字母和聲音連起來'], G('be-do', 'be 動詞與問句', '弄懂 I’m、You’re 從哪來')],
  's1-u2': [T('cafe', '咖啡店', '用同樣的句子再點一次'), M('order', '點餐', '聽真實語速的點餐')],
  's1-u3': [G('pronouns', '代名詞與所有格', '分清 he、his、she、her'), ['#wordaudio/elementary-001', '單字｜國小第一組', '聽著讀，認識更多名詞']],
  's1-u4': [G('prepositions', '時間與位置介系詞', '再練 in、on、under'), ['mnemonics/', '單字｜圖像聯想', '記不住的字用圖和口訣補']],
  's1-u5': [G('sentence', '句子骨架', '看懂主詞和動詞的位置'), ['quest/#learn/s1', '闖關｜第 1 段', '用題目複習短句']],
  's1-u6': [T('shop', '商店購物', '換一家店再問一次價錢'), G('nouns', '名詞、冠詞與數量', '分清 a、the 和複數')],
  's1-u7': [['sentences/#core', '短句｜核心 30 句', '先把高頻生活短句說順'], ['#schoolwords', '單字｜校園核心字表', '跟讀日常與天氣基礎字彙']],

  's2-u1': [['sentences/#daily', '短句｜生活 300 句', '從「自我介紹」挑 5 句'], ['quest/#stories', '閱讀｜分級故事', '讀一篇短故事，猜生字']],
  's2-u2': [T('transit', '搭乘交通工具', '問站名和轉車'), M('directions', '找地點', '聽指示，再確認方向'), C('station', '把旅客送上對的車', '用問句解決一個小案件')],
  's2-u3': [M('schedule', '聽時間', '抓住時間和頻率'), ['#flashcards', '單字｜每日小遠征', '開始每天回想 10 張字卡']],
  's2-u4': [['#listening', '聽力｜會話與跟讀', '一次一段，先聽再跟讀'], C('market', '餐車的第一筆訂單', '聽懂並確認東西的特徵')],
  's2-u5': [T('friends', '朋友聊天', '練邀約和回應'), G('progressive', '進行式', '說正在發生的事')],
  's2-u6': [T('restaurant', '餐廳點餐', '延伸食物的說法'), K('countability', '可數與不可數', 'some rice、two eggs 差在哪'), ['#jh/path', '國中｜單元路線', '依單元補句型與練習']],
  's2-u7': [['fluency/#band/starter', '實戰｜起步情境總覽', '把入住與旅遊短對話多練兩組'], ['quest/#placement', '測驗｜程度小檢測', '順手確認目前基礎穩不穩']],

  's3-u1': [G('present-past', '現在式與過去式', '故事開口前先弄清時態'), ['roots/', '單字｜字根字族', '從字首字尾猜生字']],
  's3-u2': [G('modals', '助動詞', '分清義務、禁止與建議'), M('returns', '看懂規則', '讀規則並協商退換')],
  's3-u3': [G('adjectives', '形容詞與比較', '比較級的形式一次看完'), T('hotel', '飯店入住', '比較選項，再提出需求')],
  's3-u4': [T('emergency', '緊急情況', '說清楚症狀和地點'), M('clarify', '沒聽清楚時', '請對方重說或換句話說')],
  's3-u5': [G('future', '未來表達', 'will 和 going to 怎麼選'), M('plans', '改約', '說理由並給替代時間'), C('volunteers', '雨天改集合地點', '把改動通知清楚')],
  's3-u6': [C('tickets', '處理臨時換票', '替別人轉達並確認'), W('reschedule', '說明不便，再提新時間', '把留言寫得更完整')],
  's3-u7': [K('passive-instructions', '操作步驟與安全語態', '看懂設備排查與使用說明'), ['fluency/#band/intermediate', '實戰｜進階任務總覽', '在更長的對話裡抓關鍵細節']],

  's4-u1': [G('perfect', '完成式', '弄懂 had ＋ p.p. 的參照點'), K('past-perfect', '時間怎麼選', '用時間線比較過去與完成')],
  's4-u2': [W('choices', '先選一個，再問另一個', '表達偏好並留餘地'), G('connectors', '連接詞與副詞子句', '把理由和讓步接起來')],
  's4-u3': [M('service', '回應延誤', '換成客服的角色再練一次'), C('shipment', '延誤客訴', '在分支對話裡協商')],
  's4-u4': [K('reading-evidence', '閱讀推論', '每個答案都找得到句子'), G('infinitives', '不定詞與動名詞', '讀懂長一點的說明句')],
  's4-u5': [G('noun-clauses', '名詞子句與間接問句', '把問題問得更婉轉'), I('connect', 'conn-smalltalk', '喬遷派對的閒聊', '用追問把話題接下去')],
  's4-u6': [M('policy', '主規則和例外', '讀懂條件，找出例外'), ['quest/#learn/s6', '闖關｜第 6 段', '練推論和長句']],
  's4-u7': [['fluency/#workshop', '造句｜雙語語塊工坊', '把面試常用句型換成自己的經歷'], ['quest/#exams/toeic', '考題｜TOEIC 職場實戰', '銜接求職與商務英語題感']],

  's5-u1': [G('passive', '被動語態', '讀懂報導與流程的寫法'), G('technical', '安全、步驟與報告', '看懂技術文件的用法'), I('news', 'news-health', '週末補眠研究', '分辨研究結果與推論')],
  's5-u2': [M('handover', '交接工作', '說清楚責任與期限'), W('handoff', '把分工說清楚', '寫一則不傷人的交接'), I('connect', 'conn-decline', '溫和地婉拒', '拒絕之後關係還在')],
  's5-u3': [G('participles', '分詞修飾', '讀懂濃縮過的敘事句'), I('news', 'news-supply', '碼頭自動化協議', '讀敘事與事實交錯的報導')],
  's5-u4': [W('conditions', '支持方案的前提', '提案時把條件講明'), C('briefing', '交出正確版本', '在時間壓力下說明重點'), T('work', '商務交流', '熱身：會議常用短句')],
  's5-u5': [G('relative', '關係子句', '看懂 …, which 補充整句'), I('magazine', 'mag-taste', '沒有阻力的品味', '找出作者沒明說的評價')],
  's5-u6': [I('news', 'news-housing', '分區改革的爭議', '標出誰說了什麼'), C('newsroom', '過度推論的標題', '把標題改到證據撐得住')],
  's5-u7': [['fluency/#cases', '案件｜職場分支協商', '在壓力下練習條件與範圍取捨'], ['quest/#exams/toefl', '考題｜TOEFL 學術職場', '對應高密度討論與書面整合']],

  's6-u1': [A('argument', '論證、反駁與讓步', '把自己的論點寫成短文'), I('magazine', 'mag-burnout', '最佳化成了第二份工作', '畫出文章的論證骨架')],
  's6-u2': [A('mediation', '把專業內容說清楚', '替兩方轉述'), I('drama', 'drama-kitchen', '廚房裡的衝突', '聽衝突怎麼升高、怎麼降溫'), I('connect', 'conn-repair', '修復文字誤會', '把話說開，不翻舊帳')],
  's6-u3': [A('listening', '聽取立場與限制', '練講座筆記'), M('seminar', '忠實轉述與追問', '不加料地轉述講者'), I('news', 'news-grid', '高溫與電網', '延伸熱島主題的字彙')],
  's6-u4': [A('register', '同一訊息，兩種語域', '一封信寫兩種語氣'), I('connect', 'conn-boundary', '立下界線', '堅定而不帶刺')],
  's6-u5': [A('synthesis', '跨文本綜合摘要', '整合兩份說法不同的資料'), I('news', 'news-ai', '參議院質詢 AI 公司', '分辨指控、回應與事實')],
  's6-u6': [G('conditionals', '條件句與假設語氣', '弄清 if、unless、provided'), K('relative-clauses', '關係子句的缺口', '拆開合約裡的長句'), M('proposal', '評估方案', '保留決策的前提')],
  's6-u7': [['quest/#exams/sat', '考題｜Digital SAT 邏輯閱讀', '練推論、讓步與反駁證據題'], ['immersion/#magazine', '雜誌｜英美長文總覽', '多讀論述文怎麼拆解對方前提']],

  's7-u1': [A('nuance', '保留語氣與細微差異', '調整一句話的確定程度'), M('claims', '主張、證據與替代解釋', '說得剛好，不過頭')],
  's7-u2': [I('drama', 'drama-diner', '深夜小餐館', '聽出沒說出口的話'), I('magazine', 'mag-attention', '日常摩擦的膨脹', '看細節如何帶出情緒')],
  's7-u3': [A('debate', '口頭答辯', '在壓力下回應最強的反方'), I('magazine', 'mag-mindchange', '為何改變想法像丟臉', '替讓步找到好說法'), C('council', '可驗證的試辦', '說服立場不同的人')],
  's7-u4': [['#masterclass', '工坊｜進階作品', '把舊作改寫給另一種讀者'], I('drama', 'drama-er', '急診室夜班交接', '聽專業人員怎麼說白話')],
  's7-u5': [A('capstone', '綜合提案與編修', '完成一篇，再砍一輪'), G('agreement', '一致、倒裝與強調', '修稿時最後檢查的文法')],
  's7-u6': [K('argument-assumptions', '論證假設', '找出理由和結論的缺口'), I('news', 'news-fed', '聯準會利率報導', '讀懂數字與保留語氣')],
  's7-u7': [['quest/#exams/gre', '考題｜GRE 高密度論證', '辨識高階語氣保留與委婉暗示'], ['immersion/#news', '新聞｜美語報導總覽', '從官方聲明讀出沒明說的訊息']],

  's8-u1': [I('drama', 'drama-roommate', '室友的家事帳', '聽帶刺的玩笑怎麼接'), ['immersion/#jungle', '連音｜叢林語音', '聽懂熟人之間省略的音']],
  's8-u2': [I('drama', 'drama-boardroom', '會議室的安靜權力', '聽客氣話底下的意思'), ['EN/', '全英｜English only', '關掉中文，整段用英文學']],
  's8-u3': [I('connect', 'conn-empathy', '陪伴沒升遷的朋友', '先接住情緒，不急著給建議'), I('connect', 'conn-heart', '深夜談心', '在沉重話題裡留白')],
  's8-u4': [I('drama', 'drama-porch', '雨中門廊的告白', '學真心話的節奏'), ['immersion/#recall', '回想｜沉浸語料', '把想用的句子存起來練']],
  's8-u5': [I('magazine', 'mag-thirdplace', '沒有名目的去處', '分析作者怎麼建立聲音'), ['fluency/#long-read', '閱讀｜長文計時', '放慢讀，找出節奏']],
  's8-u6': [['sentences/#patterns', '短句｜句型積木', '挑一個句型，說成自己的故事'], ['fluency/#record', '實戰｜學習紀錄', '回頭看，挑最弱的一項再練']],
  's8-u7': [['quest/#exams/gmat', '考題｜GMAT 批判推理', '在即席答問裡守住前提與結論嚴密性'], ['immersion/#drama', '美劇｜實境語氣總覽', '觀察高手在緊繃對話裡怎麼收放節奏']]
};
