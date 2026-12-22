// Real-life American social pragmatics & deep heart-to-heart conversation simulator (Taguchi L2 Pragmatics + Swain Output).
// Choices are stored as {id, tier: 'heart'|'warm'|'blunt', text, delta, reaction, coachZh}. Views shuffle option order deterministically per turn.
export const SOCIAL_SCENARIOS = [
  {
    id: 'conn-smalltalk',
    tag: '破冰 → 真誠連結',
    level: 'B1–B2',
    title: 'Housewarming Party: Escaping Awkward Small Talk',
    partner: 'Jordan',
    partnerRoleZh: '共同朋友的新同事（剛搬來這座城市）',
    settingZh: '週六晚上的朋友喬遷派對。你和 Jordan 剛在飲料桌旁聊了兩句天氣，對話正要冷場。試著用真誠好奇心把客套話變成愉快深聊！',
    turns: [
      {
        partnerLine: 'Yeah, I just moved here from Chicago about two months ago. Still trying to figure out where everything is, honestly.',
        partnerZh: '對啊，我大概兩個月前才剛從芝加哥搬過來。老實說還在摸索東西都在哪裡。',
        goalZh: '接住對方剛搬來的經驗，打開有溫度的話題（避免像面試盤問或句點）。',
        choices: [
          {
            id: 'a', tier: 'heart', delta: 20,
            text: 'Two months is right in that weird in-between stage—what’s been the nicest surprise about the city so far, and what do you miss most from Chicago?',
            reaction: 'Oh, I love that question! Honestly, I didn’t expect how friendly the weekend farmers’ markets are here. Though I still miss Chicago deep-dish pizza at midnight.',
            coachZh: '超棒！先用「剛搬來兩個月正處於微妙過渡期」展現敏銳共鳴，再拋出雙層開放提問（驚喜＋想念），對方立刻卸下客套開始分享真實感受！'
          },
          {
            id: 'b', tier: 'warm', delta: 10,
            text: 'Welcome to town! How are you liking it so far? Have you explored any neighborhoods yet?',
            reaction: 'Thanks! It’s been pretty good so far. I’ve walked around downtown a bit, mostly just unpacking on weekends.',
            coachZh: '自然親切的日常回應，氣氛愉快；如果再多一點具體好奇心（例如問哪件事最意外），對方更容易打開話匣子。'
          },
          {
            id: 'c', tier: 'blunt', delta: -10,
            text: 'Oh, okay. Chicago is cold. What is your job title and salary range here?',
            reaction: 'Uh… yeah, winters are rough. I’m in operations. Hey, I’m gonna grab a refill real quick.',
            coachZh: '語用踩雷！一來句點了對方的分享，二來在美國社交場合剛見面就問薪水（salary）是非常失禮的隱私紅線，對方立刻想找藉口開溜。'
          }
        ]
      },
      {
        partnerLine: 'To be honest, the hardest part isn’t even navigating the subway—it’s realizing how much effort it takes to build a friend group from scratch as an adult.',
        partnerZh: '老實說，最難的其實不是搞懂地鐵——而是意識到長大後從零建立朋友圈有多費力。',
        goalZh: '對方剛剛丟出一句「微脆弱（mild vulnerability）」！接住這份坦誠，而不是急著敷衍。',
        choices: [
          {
            id: 'a', tier: 'heart', delta: 20,
            text: 'That is so real. Nobody really warns you how awkward adult friendships can feel at first—like you’re dating all over again, just for coffee buddies.',
            reaction: 'Yes! Exactly! Thank you for saying that—I thought it was just me. Everyone online makes moving look effortless.',
            coachZh: '滿分共鳴！“That is so real” ＋ 幽默又貼切的比喻（like dating all over again for coffee buddies），讓對方覺得「終於遇到講真話的人了」！'
          },
          {
            id: 'b', tier: 'warm', delta: 10,
            text: 'Yeah, moving to a new city definitely takes time. Joining a running club or hobby group usually helps a lot.',
            reaction: 'True, I’ve been meaning to look into a hiking group once work calms down.',
            coachZh: '善意且實用，但稍快切到「給建議」模式；先多停兩秒同理對方的孤單感，連結會深很多。'
          },
          {
            id: 'c', tier: 'blunt', delta: -10,
            text: 'You shouldn’t feel that way! Just be more outgoing and you’ll have tons of friends in a week.',
            reaction: 'Right… easier said than done, I guess.',
            coachZh: '典型的「有毒正能量／說教（dismissive positivity）」！否定對方感受（You shouldn’t feel that way）會讓對方瞬間關上心門。'
          }
        ]
      },
      {
        partnerLine: 'Actually, I’ve been wanting to check out that indie bookstore near the river. Nobody at my office is much of a reader.',
        partnerZh: '其實我一直想去逛河邊那間獨立書店，但我辦公室好像沒什麼人愛看書。',
        goalZh: '自然延續這份難得的默契，提出一個低壓力、真誠的後續邀約。',
        choices: [
          {
            id: 'a', tier: 'heart', delta: 15,
            text: 'Wait, I love that spot—their coffee counter in the back is a hidden gem. No pressure at all, but if you’re free next Sunday afternoon, I’d be happy to show you around.',
            reaction: 'Are you kidding? I’d genuinely love that! Let me put my number in your phone right now—this honestly made my night.',
            coachZh: '美式社交最高段位：分享熱情（hidden gem）＋ “No pressure at all” 消除對方壓力 ＋ 具體時間提案（next Sunday afternoon）！'
          },
          {
            id: 'b', tier: 'warm', delta: 10,
            text: 'Oh, that’s a great bookstore! We should totally hang out sometime.',
            reaction: 'Yeah, definitely! Nice talking to you!',
            coachZh: '禮貌友善，但美國文化裡的 “We should hang out sometime” 若不給具體時間點，常常只會變成客套收尾。'
          },
          {
            id: 'c', tier: 'blunt', delta: -5,
            text: 'Okay, good luck with that. I prefer buying books online because it’s cheaper.',
            reaction: 'Oh, fair enough. Well, enjoy the rest of the party.',
            coachZh: '雖然說了實話，卻完全沒接收到對方正在釋出的「想交朋友訊號（bid for connection）」。'
          }
        ]
      }
    ],
    freePrompt: '換你閉卷開口：在派對上遇到一位剛從國外調職過來的朋友，請用 2 句自然美語打破冷場，並問一個讓人想真誠回答的問題。',
    freeModel: 'Moving across time zones is a lot to juggle all at once—how’s the transition treating you so far? What’s been the most unexpected thing about daily life here?'
  },
  {
    id: 'conn-decline',
    tag: '婉拒不傷感情',
    level: 'B1–B2',
    title: 'Gracefully Declining When You’re Stretched Thin',
    partner: 'Leo',
    partnerRoleZh: '很熟、熱愛聚會的好友',
    settingZh: '這週你工作超載、電量只剩 10%，但好友 Leo 興沖沖傳訊息約你週六去參加一整天的郊區烤肉派對。你想真誠婉拒、守住休息，同時讓他知道你很珍惜這段友誼。',
    turns: [
      {
        partnerLine: 'Hey! Are you in for Saturday’s barbecue at Dan’s place? Half the crew is going—it’s gonna be epic!',
        partnerZh: '嘿！週六 Dan 家的烤肉局你要不要來？大家有一半都會去，一定超好玩！',
        goalZh: '直接、溫暖地婉拒，同時不編造假藉口，也讓人感受到你在乎。',
        choices: [
          {
            id: 'a', tier: 'heart', delta: 20,
            text: 'That sounds like such a fun afternoon, and I hate missing the crew—honestly though, I’m running on fumes this week and need a quiet Saturday to recharge. Can I take a rain check and grab dinner next week?',
            reaction: 'Aw, I totally get it—you’ve been pulling crazy hours lately. Definitely take the day to rest! Next Thursday tacos?',
            coachZh: '教科書級美式高情商婉拒三部曲：① 肯定邀約（sounds like such a fun afternoon）→ ② 坦白低電量（running on fumes）→ ③ 主動改約（take a rain check + next week）！'
          },
          {
            id: 'b', tier: 'warm', delta: 10,
            text: 'Thanks for inviting me! I’m a bit tired this week, so I might have to sit this one out, sorry.',
            reaction: 'No worries at all! Let me know if you change your mind.',
            coachZh: '禮貌且誠實（sit this one out 非常道地！）；如果順手丟一個下次見面的念頭，對方會更確定你不是在疏遠他。'
          },
          {
            id: 'c', tier: 'blunt', delta: -10,
            text: 'No, I don’t want to go to a noisy barbecue. I have better things to do.',
            reaction: 'Whoa, okay… could’ve just said you’re busy. Have a good weekend.',
            coachZh: '太生硬且貶低對方的活動（noisy / better things to do），在英文社交裡容易顯得冷漠甚至冒犯。'
          }
        ]
      },
      {
        partnerLine: 'Wait—are you sure you’re okay though? You’ve been kinda quiet in the group chat all month. Everything alright?',
        partnerZh: '等等——你真的沒事吧？你這個月在群組裡都安靜好多。一切都還好嗎？',
        goalZh: '好友敏銳地察覺你最近低潮並主動關心！誠實回應，又不把氣氛弄得過度沉重。',
        choices: [
          {
            id: 'a', tier: 'heart', delta: 20,
            text: 'Thanks for noticing and actually asking, Leo. Work’s just been heavier than usual, and I tend to go into hibernation mode when I’m overwhelmed. It means a lot that you checked in.',
            reaction: 'Anytime, man. Zero guilt about hibernating—when you come up for air next week, dinner’s on me and you can vent all you want.',
            coachZh: '超動人的交心瞬間！感謝對方察覺（Thanks for noticing）＋ 誠實分享自己的壓力模式（hibernation mode）＋ 讓對方知道他的關心有被接住（It means a lot）！'
          },
          {
            id: 'b', tier: 'warm', delta: 10,
            text: 'Yeah, I’m alright, just been super busy with a deadline. I’ll be back to normal next week.',
            reaction: 'Gotcha, hang in there! Catch you next week.',
            coachZh: '安全得體，但稍微把想關心你的好朋友擋在了門外；偶爾多露出一點真實狀態，友誼才會變深。'
          },
          {
            id: 'c', tier: 'blunt', delta: -10,
            text: 'I’m fine, don’t overthink it. I don’t have to text every day.',
            reaction: 'Okay, my bad. Didn’t mean to pry.',
            coachZh: '語氣過於防衛（don’t overthink it），會讓好意關心你的朋友覺得自己多管閒事。'
          }
        ]
      },
      {
        partnerLine: 'Seriously, if you don’t even feel like cooking Saturday night, I can drop off some leftover ribs on your porch—zero socializing required.',
        partnerZh: '說真的，如果你週六晚上連飯都懶得煮，我可以放點烤肋排在你家門口——完全不用社交。',
        goalZh: '接住這份體貼入微的友情，給出真誠又幽默的感謝。',
        choices: [
          {
            id: 'a', tier: 'heart', delta: 15,
            text: '“Zero socializing required” might be the sweetest love language I’ve ever heard. You’re a real one, Leo—I’ll take you up on that and owe you big next week.',
            reaction: 'Haha, deal! Rest up and I’ll text when I drop the care package off.',
            coachZh: '絕妙的美式溫暖幽默！“You’re a real one”（你真是夠意思的真朋友）＋ “take you up on that”（我就欣然接受啦），友情直接升溫！'
          },
          {
            id: 'b', tier: 'warm', delta: 10,
            text: 'That’s really nice of you, thank you! Let’s definitely catch up next week.',
            reaction: 'For sure! Have a restful weekend.',
            coachZh: '自然有禮且讓人舒服；若多補一句輕鬆幽默或具體呼應對方的體貼（zero socializing required），互動會更有溫度與記憶點。'
          },
          {
            id: 'c', tier: 'blunt', delta: -5,
            text: 'No thanks, I don’t want to owe anybody favors.',
            reaction: 'Oh, it wasn’t about favors, just being a friend. Anyway, take care.',
            coachZh: '把朋友純粹的好意過度算計成「人情債（owe favors）」，容易讓對方感到受傷與疏遠。'
          }
        ]
      }
    ],
    freePrompt: '閉卷實戰：朋友邀你今晚臨時小酌，但你已經累到腦袋當機。請用 2 句自然美語溫暖婉拒並提出下週改約（rain check）。',
    freeModel: 'I’d genuinely love to catch up, I’m just running on empty tonight and need to crash early. Can I take a rain check and grab coffee with you midweek?'
  },
  {
    id: 'conn-empathy',
    tag: '深度傾聽與陪伴',
    level: 'B2–C1',
    title: 'Holding Space for a Friend Passed Over for Promotion',
    partner: 'Hannah',
    partnerRoleZh: '奮鬥兩年卻在最後關頭落選升遷的好友',
    settingZh: '週四傍晚，Hannah 傳訊問能不能一起散步。剛見面她眼眶微紅，說自己熬夜扛了半年的大案子，公司最後卻把升遷給了空降主管。練習「真正接住情緒」，而不是急著講道理！',
    turns: [
      {
        partnerLine: 'I know I shouldn’t take it personally, right? They gave me the whole “we really value your contributions” speech. I just feel like an idiot for believing them.',
        partnerZh: '我知道我不該太往心裡去，對吧？他們又講了整套「我們非常看重你的貢獻」的官腔。我只覺得自己當初相信他們像個傻瓜。',
        goalZh: '先同理她的失落與不甘，打破「應該堅強」的壓力，不急著替公司找藉口或給職場建議。',
        choices: [
          {
            id: 'a', tier: 'heart', delta: 20,
            text: 'Of course it feels personal—you poured two years of your life into that team. Hearing a polished corporate speech after all that effort would make anyone feel gutted.',
            reaction: 'Thank you… seriously. Everyone else keeps saying “everything happens for a reason,” and I just needed someone to admit how much this sucks.',
            coachZh: '頂級同理示範！直接反轉她的自我責怪（Of course it feels personal）＋ 精準命名她的付出與痛感（feel gutted＝心被掏空般的難受）！'
          },
          {
            id: 'b', tier: 'warm', delta: 10,
            text: 'I’m really sorry that happened, Hannah. That’s honestly unfair. Maybe you should update your resume this weekend?',
            reaction: 'Yeah, maybe… I don’t even have the energy to look at LinkedIn right now, honestly.',
            coachZh: '有同理心（That’s unfair），但第二句太快跳到「解決問題（update your resume）」，情緒剛爆出來時對方還沒力氣聽職涯建議。'
          },
          {
            id: 'c', tier: 'blunt', delta: -15,
            text: 'Everything happens for a reason! Maybe the new manager just had better leadership experience than you.',
            reaction: 'Wow. Okay. I’m gonna head home actually—I’m pretty tired.',
            coachZh: '雙重地雷！陳腔濫調（Everything happens for a reason）加上在傷口上撒鹽，徹底粉碎對話安全感。'
          }
        ]
      },
      {
        partnerLine: 'The worst part is I don’t even know if I want to stay anymore, or if I’m just hurt right now and ready to burn it all down.',
        partnerZh: '最糟的是我甚至不知道自己是真想離職，還是單純此刻太受傷、想一把火燒了這一切。',
        goalZh: '高情商陪伴技巧：把主導權交給她，問她此刻需要的是「盡情吐苦水」還是「一起梳理下一步」。',
        choices: [
          {
            id: 'a', tier: 'heart', delta: 20,
            text: 'You don’t have to decide any of that tonight. Do you just want to vent and get it all out right now, or would it help to talk through your options together?',
            reaction: 'Honestly? Just venting tonight would be amazing. And maybe next week we can sit down with coffee and figure out my next move.',
            coachZh: '當代美語最具療癒力的交心金句之一：“Do you want to vent, or do you want help brainstorming?”——不搶方向盤、全然尊重對方此刻的心理節奏！'
          },
          {
            id: 'b', tier: 'warm', delta: 10,
            text: 'Don’t make any big decisions while you’re upset. Sleep on it for a few days first.',
            reaction: 'Yeah, I know you’re right. It’s just hard not to spiral.',
            coachZh: '理性且沒錯（sleep on it 很道地），但略微偏向叮囑；先給她情緒喘息空間效果更好。'
          },
          {
            id: 'c', tier: 'blunt', delta: -10,
            text: 'You should definitely quit tomorrow. Staying there shows you have no self-respect.',
            reaction: 'Wait, I still have rent to pay—it’s not that simple.',
            coachZh: '替對方做重大人生決定還順帶施壓（no self-respect），只會增加她的焦慮。'
          }
        ]
      },
      {
        partnerLine: 'Thanks for walking with me and not trying to sugarcoat it. I actually feel like I can breathe again.',
        partnerZh: '謝謝你陪我散步，也沒有硬要粉飾太平。我真的覺得終於又能呼吸了。',
        goalZh: '用溫暖、真實、不誇張的肯定收尾，讓她知道這段友誼隨時都在。',
        choices: [
          {
            id: 'a', tier: 'heart', delta: 15,
            text: 'I’m really glad you texted me instead of sitting with this alone. Whenever you’re ready to scheme your next chapter—or just eat ice cream on the couch—I’m in your corner.',
            reaction: 'Okay, now I’m actually gonna cry—the good kind. Thank you for always showing up.',
            coachZh: '深刻又溫暖的美語收束：“sitting with this alone”（獨自消化重擔）＋ “in your corner”（永遠站你這邊，源自拳擊手場邊團隊）！'
          },
          {
            id: 'b', tier: 'warm', delta: 10,
            text: 'Anytime! Text me if you need anything later this week.',
            reaction: 'Will do. Thanks again!',
            coachZh: '溫暖得體，是日常好朋友的安全收尾；若再點出「很高興你願意找我說、我一直站你這邊」，更能給失落中的朋友深層安全感。'
          },
          {
            id: 'c', tier: 'blunt', delta: -5,
            text: 'No problem. Just don’t let work ruin your mood next time.',
            reaction: 'Sure… I’ll try.',
            coachZh: '最後又冒出一句說教，把前面建立的溫暖打折了。'
          }
        ]
      }
    ],
    freePrompt: '閉卷實戰：好友剛經歷一段重要關係結束或計畫落空，傳訊說「覺得自己好沒用」。請用 2 句不急著給建議的真誠英文接住對方。',
    freeModel: 'That sounds so heavy, and it makes complete sense that you’re hurting right now. You don’t have to figure anything out tonight—do you just want to vent, or want company while we walk?'
  },
  {
    id: 'conn-boundary',
    tag: '溫和堅定的邊界',
    level: 'B2–C1',
    title: 'Setting a Firm Boundary Without Passive-Aggression',
    partner: 'Alex',
    partnerRoleZh: '總在週五下午五點臨時丟緊急雜事給你的同事',
    settingZh: '這已經是這個月第三次：週五下午 4:45，同部門的 Alex 走過來說他客戶簡報來不及，想請你週末順手幫忙重做數據圖表。你要清楚立下界線，同時維持健康合作關係。',
    turns: [
      {
        partnerLine: 'Hey! Huge favor — my deck for Monday blew up, and you’re way faster with the charts than I am. Any chance you could clean up slides ten through eighteen over the weekend?',
        partnerZh: '嘿！拜託一個大忙——我週一的簡報爆掉了，你做圖表比我快超多。週末有沒有機會幫我把第十到十八頁整理一下？',
        goalZh: '直接、平靜地說出不能接，避免「我週末要看牙醫」之類脆弱藉口或含糊答應。',
        choices: [
          {
            id: 'a', tier: 'heart', delta: 20,
            text: 'I hear you’re in a crunch for Monday, Alex. I’m keeping my weekends offline, so I won’t be able to take those slides on—what I can do is spend fifteen minutes right now walking you through my chart template.',
            reaction: 'Oh—fair enough, I didn’t mean to eat into your weekend. Fifteen minutes on the template would actually save me hours, thanks.',
            coachZh: '高階職場邊界公式：① 聽見對方急迫（in a crunch）→ ② 清楚劃界不道歉（keeping my weekends offline, won’t be able to take those on）→ ③ 提出你能給的有限替代方案！'
          },
          {
            id: 'b', tier: 'warm', delta: 10,
            text: 'Sorry, I’m really busy this weekend so I can’t help this time. Maybe try asking someone else?',
            reaction: 'Ah, got it. No worries, I’ll figure something out.',
            coachZh: '成功拒絕了，但說 “this time” 有可能讓對方下週五再來問一次；若想建立長期界線，直接表達週末原則更清晰。'
          },
          {
            id: 'c', tier: 'blunt', delta: -15,
            text: 'Your poor planning is not my emergency. Stop dumping your work on me every Friday.',
            reaction: 'Whoa, I was just asking—no need to be hostile. Forget I asked.',
            coachZh: '雖然心裡很爽，但攻擊性太強（poor planning / dumping），會在團隊裡製造持久敵意與尷尬。'
          }
        ]
      },
      {
        partnerLine: 'Thanks for showing me the template. Honestly, I didn’t realize I’ve been pulling this on you right before the weekend.',
        partnerZh: '謝謝你教我用範本。老實說，我沒意識到自己最近一直挑週末前塞這種事給你。',
        goalZh: '趁對方主動鬆動，溫和提出未來的合作節奏，從根源解決重複問題。',
        choices: [
          {
            id: 'a', tier: 'heart', delta: 20,
            text: 'I appreciate you saying that. I’m genuinely happy to pitch in on big decks—if you loop me in by Wednesday, I can usually carve out an hour without either of us scrambling.',
            reaction: 'Wednesday works—I’ll put a midweek check-in on our calendar for next month’s review. Really appreciate your honesty.',
            coachZh: '把一次拒絕升級成長期默契！“pitch in”（搭把手）＋ “loop me in by Wednesday” ＋ “carve out an hour”，既專業又零怨氣！'
          },
          {
            id: 'b', tier: 'warm', delta: 10,
            text: 'Yeah, just try to give me a heads-up earlier next time and it’ll be fine.',
            reaction: 'Makes sense, will do. Have a good weekend.',
            coachZh: '清楚友善，如果給出明確截止日（如週三前）執行力會更強。'
          },
          {
            id: 'c', tier: 'blunt', delta: -10,
            text: 'Well, it’s been three times this month, so yes, it was pretty inconsiderate.',
            reaction: 'Okay, I already apologized. Let’s just drop it.',
            coachZh: '對方已經自省並遞出橄欖枝時再補一刀（inconsiderate），會讓對方重新防衛。'
          }
        ]
      },
      {
        partnerLine: 'Alright, I think I’ve got the chart tool down now. Seriously, enjoy your weekend—no work emails from me.',
        partnerZh: '好，我現在搞懂那個圖表工具了。真的祝你週末愉快——我絕不寄工作信打擾你。',
        goalZh: '輕鬆溫暖地收尾，留下互信與專業感。',
        choices: [
          {
            id: 'a', tier: 'heart', delta: 15,
            text: 'You’ve totally got this—ping me Monday morning if you want a quick five-minute gut check before the pitch. Have a great weekend!',
            reaction: 'Will do! Thanks again for being straight with me.',
            coachZh: '完美結尾！既保住了週末界線，又給出週一早上的小支援（quick five-minute gut check），讓對方更敬重你的專業與坦率！'
          },
          {
            id: 'b', tier: 'warm', delta: 10,
            text: 'Great, good luck with Monday’s presentation. See you then!',
            reaction: 'Thanks, see you Monday!',
            coachZh: '俐落得體的職場道別，維持了專業距離；若加上週一早上的五分鐘快速支援，既守住週末界線又展現團隊格局。'
          },
          {
            id: 'c', tier: 'blunt', delta: -5,
            text: 'Good, make sure you actually remember how to use it next time.',
            reaction: 'Uh, sure. Bye.',
            coachZh: '臨走前再酸一句（actually remember）會瞬間破壞好不容易建立的尊重。'
          }
        ]
      }
    ],
    freePrompt: '閉卷實戰：同事臨時想在今晚八點加開一小時會議，你想守住下班時間，並提議明天上午處理。請用 2 句不卑不亢的自然美語回覆。',
    freeModel: 'I’m offline after six tonight, so I won’t be able to jump on an eight o’clock call. I can carve out thirty minutes first thing tomorrow morning to knock this out together.'
  },
  {
    id: 'conn-repair',
    tag: '衝突修復與真誠道歉',
    level: 'B2–C1',
    title: 'Repairing a Tense Text Misunderstanding',
    partner: 'Maya',
    partnerRoleZh: '與你合作專案、因文字誤會而冷戰兩天的摯友',
    settingZh: '兩天前你在忙亂中回了 Maya 一條超短訊息 “Fine, just do it your way.”，結果對方已讀不回整整兩天。今天終於見面，你要主動破冰、承擔自己語氣的責任，把裂痕修補起來。',
    turns: [
      {
        partnerLine: 'Hey. Thanks for grabbing coffee. Look, if you didn’t like my draft, you could’ve just told me instead of shutting me down over text.',
        partnerZh: '嘿，謝謝約喝咖啡。聽著，如果你不喜歡我的草稿，直接跟我說就好，不必在訊息裡那樣冷冷把我打發掉。',
        goalZh: '壓住想辯解的衝動！先承認自己的訊息確實傷人、承擔責任，不加「但是是你先……」。',
        choices: [
          {
            id: 'a', tier: 'heart', delta: 20,
            text: 'You’re right, and I owe you an apology. Re-reading that text made me cringe—I was stressed and snapped, and it came across way colder than I ever meant to be with you.',
            reaction: '…Honestly, hearing you say that takes a huge weight off my chest. I kept re-reading it wondering if you were secretly mad at me for weeks.',
            coachZh: '修復關係的黃金起手式！“I owe you an apology” ＋ 具體認帳（was stressed and snapped, came across way colder）＋ 零藉口，瞬間瓦解對方防線！'
          },
          {
            id: 'b', tier: 'warm', delta: 10,
            text: 'Sorry about that text—I didn’t mean it harshly, I was just typing fast on the train.',
            reaction: 'I get that texts lose tone, it still felt pretty dismissive in the moment.',
            coachZh: '有道歉但偏重解釋原意（didn’t mean it）；在衝突修復裡，先承認「對對方造成的實際感受」比解釋「我不是故意的」更有力量。'
          },
          {
            id: 'c', tier: 'blunt', delta: -15,
            text: 'I literally just said “fine, do it your way.” You’re reading way too much into a five-word text.',
            reaction: 'Seriously? If you’re just going to call me overly sensitive, there’s no point talking.',
            coachZh: '防衛反擊（reading way too much into it）只會把小誤會升級成信任危機。'
          }
        ]
      },
      {
        partnerLine: 'I think I got defensive too because I worked really hard on that section, and I care a lot about what you think.',
        partnerZh: '我想我當時也太敏感防衛了，因為那一段我真的花了很多心血，而且我非常在乎你的看法。',
        goalZh: '珍惜對方的坦白！肯定這份在乎，並確認我們站在同一邊、不想彼此「雞同鴨講」。',
        choices: [
          {
            id: 'a', tier: 'heart', delta: 20,
            text: 'I’m really glad you told me that. I value our friendship way too much to let a rushed text sit between us. Can we do a quick reset and look at your draft with fresh eyes?',
            reaction: 'Yes, I’d love a reset. And next time if tone feels weird over text, let’s just call each other for two minutes instead of spiraling.',
            coachZh: '太成熟了！“value our friendship way too much to…”（太珍視這段關係而不願讓裂痕橫在中間）＋ “do a quick reset” 是美式高情商關係修復神句！'
          },
          {
            id: 'b', tier: 'warm', delta: 10,
            text: 'No worries, we were both stressed. Let’s just move on and finish the project.',
            reaction: 'Yeah, sounds good. Let’s open the doc.',
            coachZh: '能讓事情翻篇，但稍微略過了對方剛露出的脆弱（I care a lot about what you think）。多停一拍回應那份在乎，信任會更牢。'
          },
          {
            id: 'c', tier: 'blunt', delta: -10,
            text: 'Okay, good that you admit you got defensive too. Anyway, here are the five things wrong with your draft.',
            reaction: 'Wait—we’re really jumping straight into tearing it apart right now?',
            coachZh: '計較輸贏（good that you admit）又急著挑刺，立刻把剛修好的溫度打回冰點。'
          }
        ]
      },
      {
        partnerLine: 'Deal — two-minute voice call rule whenever a text sounds passive-aggressive. Now tell me honestly, what actually caught your eye in my draft?',
        partnerZh: '一言為定——以後只要訊息聽起來陰陽怪氣，直接兩分鐘語音通話。現在老實告訴我，我的草稿裡到底哪裡讓你覺得卡卡的？',
        goalZh: '在重新建立的安全感下，用尊重且具體的方式給出建設性回饋。',
        choices: [
          {
            id: 'a', tier: 'heart', delta: 15,
            text: 'Honestly, the opening story is super compelling—it pulled me right in. Where I got tripped up was just the transition into the budget chart, and I think tweaking two lines will make your whole argument land even harder.',
            reaction: 'Oh! That actually makes total sense—I felt that transition was clunky too. I’m so glad we talked this out.',
            coachZh: '先具體指出真正亮點（pull me right in），再用「我讀到哪裡卡住（Where I got tripped up）」取代「你寫錯了」，讓對方樂於採納！'
          },
          {
            id: 'b', tier: 'warm', delta: 10,
            text: 'It’s mostly solid, I just think the budget transition could be smoother.',
            reaction: 'Fair point, let’s tweak that paragraph.',
            coachZh: '清楚客觀、安全過關；若先肯定草稿中真正出色的亮點，再用「我讀到哪裡稍微卡住」切入，對方會更樂意合作修改。'
          },
          {
            id: 'c', tier: 'blunt', delta: -5,
            text: 'To be honest, the whole middle part felt pretty messy.',
            reaction: 'Ouch… okay, let me see what I can salvage.',
            coachZh: '太籠統又刺耳（pretty messy），缺乏具體改善方向。'
          }
        ]
      }
    ],
    freePrompt: '閉卷實戰：你昨天在討論時一時語氣太衝打斷了朋友，現在想真心向對方道歉並修補信任（不找藉口）。請用 2 句英文表達。',
    freeModel: 'Hey, I owe you an apology for cutting you off yesterday—I got defensive in the moment, and that wasn’t fair to you. I value our trust too much to brush it under the rug.'
  },
  {
    id: 'conn-heart',
    tag: '深夜交心交流',
    level: 'C1',
    title: 'Late-Night Heart-to-Heart at a Life Crossroads',
    partner: 'Samira',
    partnerRoleZh: '與你深聊人生轉折的知己',
    settingZh: '雨夜的餐桌旁，兩杯薄荷茶快見底。你正站在人生十字路口——一份安穩高薪卻讓你日漸麻木的工作，與一個充滿未知卻讓你眼睛發亮的新方向。練習用英語進行真正觸及靈魂的交心對話！',
    turns: [
      {
        partnerLine: 'You’ve been unusually quiet tonight. We don’t have to do the polite “work’s fine, life’s fine” version—how are you *actually* doing underneath all of it?',
        partnerZh: '你今晚安靜得不太尋常。我們不必演那套客套的「工作還好、生活還好」——在這些表象底下，你「真正」的狀態怎麼樣？',
        goalZh: '放下客套盔甲，用細膩誠實的英語說出內心的拉扯（超越 “I’m stressed / I’m confused”）。',
        choices: [
          {
            id: 'a', tier: 'heart', delta: 20,
            text: 'If I’m being completely honest, I feel like I’ve outgrown the life I spent my twenties building—and I’m terrified that wanting something different makes me ungrateful.',
            reaction: 'Whoa… thank you for letting me in on that. Outgrowing a chapter doesn’t erase how hard you worked to build it—it just means you’re still alive and changing.',
            coachZh: '靈魂級美語表達！“outgrown the life I built”（長大了，原本合身的人生已不再合身）＋ 坦承深層愧疚（ungrateful），直接把對話帶入最真摯的交心層次！'
          },
          {
            id: 'b', tier: 'warm', delta: 10,
            text: 'Honestly, I’ve been thinking about changing careers, and it’s just been a little stressful deciding.',
            reaction: 'That’s a huge decision. What’s been weighing on you the most about making the leap?',
            coachZh: '誠實自然，打開了深度討論的大門；試著多描繪一層內在情緒張力（例如拉扯與害怕），更能引發深層共鳴。'
          },
          {
            id: 'c', tier: 'blunt', delta: -10,
            text: 'Nothing much, just tired. Let’s talk about something lighter—did you watch the game?',
            reaction: 'Oh, sure—yeah, wild fourth quarter. Whenever you do feel like talking, I’m here.',
            coachZh: '把對方用心打開的深夜交心空間關上了；若還沒準備好聊，也可以溫柔說 “I’m still processing it—can I tell you once I’ve got my head around it?”，比突然轉移話題更暖心。'
          }
        ]
      },
      {
        partnerLine: 'Wait—can I ask you something honest? Five years from now, which regret scares you more: trying the uncertain path and stumbling, or staying safe and wondering “what if”?',
        partnerZh: '等等——我可以問你一個很直白的問題嗎？五年後的你，哪一種遺憾更讓你害怕：走上未知的路卻跌倒，還是留在安全區一直想「當初如果……會怎樣」？',
        goalZh: '停下來思考並真誠回答這個靈魂提問，同時把好奇心也回饋給對方，讓交心成為雙向流動。',
        choices: [
          {
            id: 'a', tier: 'heart', delta: 20,
            text: 'Hearing you put it like that… definitely the “what if.” I can live with failing at something that mattered to me, but shrinking my life just to stay comfortable scares me way more. Have you ever had a moment where you had to leap before you felt ready?',
            reaction: 'God, yes—three years ago when I walked away from law school. Everyone thought I’d lost my mind, and I cried in my car for a week. Best scary choice I ever made.',
            coachZh: '極致交心藝術！先咀嚼對方的提問（Hearing you put it like that…）→ 說出核心價值觀（shrinking my life just to stay comfortable）→ 反問對方的人生轉折，讓兩個人真正彼此照見！'
          },
          {
            id: 'b', tier: 'warm', delta: 10,
            text: 'Probably wondering “what if.” I think I’d regret never giving it a real shot.',
            reaction: 'That clarity alone tells you so much. Even small experiments can help test the water.',
            coachZh: '真誠有洞察力（giving it a real shot 很自然）；若也好奇邀請對方分享她的經驗，對話會從單向諮商變成雙向交心！'
          },
          {
            id: 'c', tier: 'blunt', delta: -10,
            text: 'Both sound terrible. Honestly, nobody can predict five years from now, so it’s a pointless question.',
            reaction: 'Fair enough—I didn’t mean to put you on the spot.',
            coachZh: '用「這問題沒意義（pointless）」潑了冷水，讓用心提問的朋友感到退縮。'
          }
        ]
      },
      {
        partnerLine: 'You know what I admire about you? Even when you’re scared, you don’t numb out—you actually look straight at what’s shifting inside you.',
        partnerZh: '你知道我最欣賞你什麼嗎？就算心裡害怕，你也不會選擇麻木逃避——你真的願意直視內心正在改變的東西。',
        goalZh: '不要用「沒有啦我才沒那麼好」草草推開讚美！優雅地收下這份深刻肯定，並真摯回應你對這段友誼的感激。',
        choices: [
          {
            id: 'a', tier: 'heart', delta: 15,
            text: 'I’m trying not to brush that compliment off, because it actually means the world coming from you. I don’t think I would’ve even found the words for half of this without sitting across from you tonight.',
            reaction: 'Anytime. To messy new chapters—and to never doing them alone.',
            coachZh: '深層關係的最高優雅！大方接住讚美（trying not to brush that off / means the world coming from you）＋ 讓對方知道她的存在本身就給了你清晰與勇氣！'
          },
          {
            id: 'b', tier: 'warm', delta: 10,
            text: 'Thank you so much for saying that, Samira. Talking tonight really helped clear my head.',
            reaction: 'I’m so glad. Keep me posted on whatever small step you try next!',
            coachZh: '真誠溫暖、自然動人；在英語深度關係中，也可以練習大方收下對方的讚美（trying not to brush that off），讓親密感更飽滿。'
          },
          {
            id: 'c', tier: 'blunt', delta: -5,
            text: 'Nah, I’m actually pretty cowardly, you’re giving me way too much credit.',
            reaction: 'Hey, don’t sell yourself short—I meant what I said.',
            coachZh: '中文文化常習慣過度自謙，但在英語深度交流裡，全盤否定對方真誠的讚美有時會阻斷親密流動；試著說 “Thank you—I’m letting that sink in.”！'
          }
        ]
      }
    ],
    freePrompt: '閉卷交心實戰：請用 2–3 句真實的英文，對一位你很信任的朋友分享一件「你最近正在經歷、有點矛盾或正在重新思考的人生選擇」，並邀請對方聊聊他的經驗。',
    freeModel: 'If I’m being honest, part of me is grateful for how steady things are, and another part feels like I’m ready for a chapter that stretches me again. Have you ever hit a point where something good still didn’t feel quite right anymore?'
  }
];

export const SCENARIO_BY_ID = new Map(SOCIAL_SCENARIOS.map(item => [item.id, item]));

// 12 Vital Everyday & Heart-to-Heart Register Shifters: Textbook/Blunt vs. Warm Everyday vs. Deep Heart-to-Heart
export const REGISTER_SHIFTERS = [
  {
    id: 'reg-01',
    act: '溫和不同意（Disagreeing Without Friction）',
    situationZh: '討論時你不認同朋友或同事的看法，不想吵架但想表達不同角度。',
    textbook: 'I disagree with your opinion. That plan won’t work.',
    warm: 'I see where you’re coming from, though I’m a bit hesitant about the timeline.',
    heart: 'I really respect how much thought you put into this—can I share one angle that’s been nagging at me?',
    whyZh: '英語母語者極少在日常對話直球說 “I disagree with you”。先肯定對方立場（see where you’re coming from），再用個人視角引出保留（one angle that’s been nagging at me），能保住面子又說真話。'
  },
  {
    id: 'reg-02',
    act: '真誠問候近況（Going Beyond “How are you?”）',
    situationZh: '想讓老朋友知道你是真的關心他，不只是過場打招呼。',
    textbook: 'How are you? Are you fine?',
    warm: 'Hey! How’s life treating you lately? What’s been keeping you busy?',
    heart: 'How are you *really* holding up this week? No need to give me the polite version.',
    whyZh: '在美國，“How are you?” 往往只是 “Hi” 的同義詞。換成 “How are you holding up?” 或加上 “No need for the polite version”，立刻發出「我在這裡真心聽你說」的訊號。'
  },
  {
    id: 'reg-03',
    act: '承認講錯話立刻修補（Repairing a Verbal Slip）',
    situationZh: '剛脫口而出的話聽起來比你原本想的更兇或容易被誤解。',
    textbook: 'You misunderstood my sentence.',
    warm: 'Wait, that came out wrong—what I actually meant was…',
    heart: 'Hold on, let me rewind that—I heard how sharp that sounded, and that’s not what I meant at all.',
    whyZh: '千萬別說 “You misunderstood me”（把錯推給對方）！美語最神奇的救場句是 “That came out wrong”——把責任歸給「這句話出口的方式」，瞬間化解尷尬。'
  },
  {
    id: 'reg-04',
    act: '婉轉拒絕邀約（Turning Down an Invite Warmly）',
    situationZh: '你很累或有別的事，需要拒絕邀約但依然珍視這段關係。',
    textbook: 'I cannot go because I am tired.',
    warm: 'I’d love to, I’m just totally wiped out this week—can I take a rain check?',
    heart: 'I hate missing out on time with you, I just need to protect my bandwidth tonight so I can actually be present next time we hang out.',
    whyZh: 'wiped out（累癱）與 rain check（改天補約券）自然又親切；進階版點出「想留好狀態真正陪伴你（be present）」，讓拒絕反而充滿體貼！'
  },
  {
    id: 'reg-05',
    act: '深度感謝一個人（Heartfelt Appreciation）',
    situationZh: '想向幫過你或一直支持你的人表達超過 “Thank you very much” 的份量。',
    textbook: 'Thank you very much for your help.',
    warm: 'I seriously appreciate you stepping in—you saved my day.',
    heart: 'I don’t think you realize how much it meant to have you in my corner today. Thank you for always making me feel seen.',
    whyZh: '具體說出「你對我而言的份量（how much it meant / in my corner / feel seen）」，比堆砌十個 very much 更有穿透力。'
  },
  {
    id: 'reg-06',
    act: '傾聽時先問對方需要什麼（Holding Space vs. Fixing）',
    situationZh: '朋友遇到挫折在傾訴，你不確定他要安慰還是要解法。',
    textbook: 'Don’t be sad. You should do this instead.',
    warm: 'That sounds really rough—do you want to talk it through or just take your mind off it?',
    heart: 'I’m so glad you told me. Before I say anything else—do you just need to vent right now, or would brainstorming help?',
    whyZh: '“Don’t be sad” 在英語裡幾乎等於否定情緒；先問對方需要 vent（宣洩）還是 brainstorm（一起想辦法），是當代高情商溝通核心語塊。'
  },
  {
    id: 'reg-07',
    act: '表達自己快撐不住（Sharing Vulnerability Honestly）',
    situationZh: '最近身心超載，想跟信任的人誠實說出狀態，而不是只說 “I’m busy”。',
    textbook: 'I am very busy and stressed.',
    warm: 'Honestly, I’ve been feeling pretty stretched thin lately.',
    heart: 'I didn’t realize how much I was carrying until this week—I think I’m running on empty and need to slow down.',
    whyZh: 'stretched thin（被拉得很薄、蠟燭多頭燒）和 running on empty（油箱見底）畫面感極強，讓人一眼理解你的疲憊程度。'
  },
  {
    id: 'reg-08',
    act: '禮貌打斷或插話（Jumping Into a Fast Group Chat）',
    situationZh: '美國人聊天節奏飛快，你想插話或補充但不想顯得粗魯。',
    textbook: 'Excuse me, I want to say something now.',
    warm: 'Sorry to jump in—real quick, that actually reminds me of…',
    heart: 'Hold that thought for one second because what you just said is huge—can I build on that?',
    whyZh: '“Sorry to jump in” ＋ “real quick” 是會議與聚餐最自然的切入節拍；“build on that” 則是讚美對方觀點並順勢接棒的絕佳說法。'
  },
  {
    id: 'reg-09',
    act: '溫和提出敏感回饋（Giving Constructive Feedback）',
    situationZh: '需要提醒夥伴一件事做得不夠好，但不想讓對方進入防禦模式。',
    textbook: 'You made a mistake in this part. Please fix it.',
    warm: 'Heads-up—I noticed a tiny snag in section two. Mind if we tweak it together?',
    heart: 'I really like where you’re taking this; the one place I got a little lost was section two—could we walk through what you were aiming for there?',
    whyZh: '把焦點放在「我讀到這裡有點迷路（I got a little lost）」＋「一起微調（tweak it together）」，降低責備感、激發合作感。'
  },
  {
    id: 'reg-10',
    act: '為小事或情緒失控真誠道歉（Owning Your Part）',
    situationZh: '你剛剛有點不耐煩或忘記重要約定，想真誠彌補。',
    textbook: 'Sorry, it was an accident.',
    warm: 'My bad—I totally dropped the ball on that. Let me fix it right away.',
    heart: 'I owe you a real apology. I got defensive earlier and didn’t really listen to what you were trying to tell me.',
    whyZh: '區分輕重：日常小失誤用 “My bad / dropped the ball” 俐落清爽；涉及情感傷害時用 “I owe you a real apology + 具體指出自己沒做好什麼”。'
  },
  {
    id: 'reg-11',
    act: '確認彼此沒誤解（Preventing Talking Past Each Other）',
    situationZh: '討論變複雜或氣氛微緊繃，想先核對對方真正聽進去的意思。',
    textbook: 'Do you understand what I mean?',
    warm: 'Does that make sense, or am I rambling?',
    heart: 'Can I check what you heard? I care about getting this right, and I don’t want us to talk past each other.',
    whyZh: '問對方 “Do you understand?” 容易帶居高臨下感；問 “Does that make sense?” 或 “I don’t want us to talk past each other”（各說各話）立刻顯得平等又誠懇！'
  },
  {
    id: 'reg-12',
    act: '自然收尾一場好對話（Closing With Warmth）',
    situationZh: '你玩得很開心但該告辭了，想留下深刻溫暖的餘韻。',
    textbook: 'I must go home now. Goodbye.',
    warm: 'I should probably head out before it gets too late—it was so good catching up!',
    heart: 'I hate to cut this short because tonight honestly filled my cup. Let’s not wait another six months to do this again.',
    whyZh: '“filled my cup”（讓我重新充滿能量）和 “Let’s not wait another six months” 是極有溫度的美式告別，讓對方回家路上還會微笑！'
  }
];
