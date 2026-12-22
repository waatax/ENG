// Original passages and production prompts. The two situations in each lesson
// exercise the same function with different people, objects, and constraints.
export const WORKSHOPS = [
  {
    id:'choices', band:'starter', title:'先選一個，再問另一個', mission:'order',
    pattern:'I’d like …, please. Do you have …?',
    slots:['water / tea','warm milk / coffee','rice / soup'],
    scene:'午休時，你去飲料店買東西。有一樣飲料賣完了，店員指向另一樣。',
    lines:[
      ['“I’d like tea, please,” says Lin.','林說：「我想要茶，謝謝。」'],
      ['“We’re out of tea, but we have coffee,” says the server.','店員說：「茶賣完了，不過還有咖啡。」'],
      ['Lin looks at the menu. “Do you have cold water?”','林看向菜單：「你們有冰水嗎？」']
    ],
    target:'out of tea', question:'店員說 “out of tea” 時，茶還有嗎？哪一段話讓你這樣猜？',
    hint:'看 but 前後店員給的兩個訊息。', meaning:'茶已賣完。but 後面的 we have coffee 提供還能點的另一項。',
    prompt:'你在早餐店。請點一杯冰水，再問有沒有熱茶。',
    model:'I’d like a glass of cold water, please. Do you have hot tea?',
    checks:['有禮貌地點冰水','問店員有沒有熱茶'],
    traps:[
      {match:/\b(?:a glass cold water|a cup hot tea)\b/i, note:'杯子和飲料之間用 of，例如 a glass of cold water。'},
      {match:/\bdo you has hot tea\b/i, note:'用 do 提問時，後面的動詞用原形 have。'}
    ],
    transfer:'換到學校餐廳。點飯，再問有沒有湯。',
    example:'I’d like some rice, please. Do you have soup?',
    why:'為什麼點餐和詢問有沒有某樣東西，要用兩種不同的起手式？',
    insight:'I’d like 用來提出自己的需求。Do you have …? 用來確認對方可以提供什麼。'
  },
  {
    id:'reschedule', band:'foundation', title:'說明不便，再提出新時間', mission:'plans',
    pattern:'I can’t … because … . Could we … instead?',
    slots:['meet at two / have class / meet at four','call tonight / be at work / talk tomorrow'],
    scene:'兩位朋友約好借書，其中一人收到新的上班時間，需要改約。',
    lines:[
      ['Mina and Alex plan to meet at noon.','米娜和亞歷克斯原本約在中午見面。'],
      ['“I can’t make it at noon because I’m working,” says Alex.','亞歷克斯說：「我中午要上班，沒辦法到。」'],
      ['“Could we meet at four instead?” Alex asks. Mina checks her calendar.','亞歷克斯問：「改約四點可以嗎？」米娜看了看行事曆。']
    ],
    target:'instead', question:'Alex 說 “instead” 時，哪個安排取代哪個安排？說出你依據的線索。',
    hint:'對照第一句和提到 four 的句子。', meaning:'instead 表示改用另一個安排。這裡以四點見面取代原訂的中午。',
    prompt:'你無法下午兩點見面，因為要上課。開口說明原因，再提議四點。',
    model:'I can’t meet at two because I have class. Could we meet at four instead?',
    checks:['說明兩點不行，並交代要上課','提議四點，用問句留給對方回應'],
    traps:[{match:/\bbecause i have class,? so i can(?:not|['’]t) (?:meet|make it)\b/i,
      note:'用 Because I have class, I can’t meet 接起原因和結果。也可以從結果說起，再用 because 交代原因。'}],
    transfer:'你今晚值班，沒辦法通電話。向同事提議改到明早。',
    example:'I can’t call tonight because I’m working. Could we talk tomorrow morning instead?',
    why:'because 和 instead 各回答對方哪個問題？用自己的例子說一遍。',
    insight:'because 回答「原本為什麼不行」，instead 回答「可以換成什麼」。'
  },
  {
    id:'handoff', band:'intermediate', title:'交接時把分工說清楚', mission:'handover',
    pattern:'I’ll … while you … . We’ll … by …',
    slots:['check the figures / update the slides / send both by three','print the labels / pack the boxes / finish by noon'],
    scene:'兩個同事要趕在會議前準備好資料，先在群組確認分工。',
    lines:[
      ['Rita will check the sales figures while Owen updates the slides.','瑞塔核對銷售數字的同時，歐文會更新投影片。'],
      ['They’ll send both files to the team by three.','他們最晚會在三點前把兩個檔案寄給團隊。'],
      ['If the numbers change, Rita will message Owen before they send anything.','如果數字有變，瑞塔會在送出任何檔案前先傳訊息給歐文。']
    ],
    target:'by three', question:'“by three” 表示一定在三點整寄出，還是三點前也能寄？從分工與後續條件想想。',
    hint:'寄出前只要資料確認好即可。看哪句交代了最晚時間。', meaning:'by three 設定最晚期限。提早寄可以，超過三點就過了期限。',
    prompt:'你會核對數字，對方負責更新投影片。一起確認兩份資料最晚三點寄出。',
    model:'I’ll check the figures while you update the slides. We’ll send both files by three.',
    checks:['清楚區分你和同事各做什麼','用明確措辭交代最晚三點寄出兩份資料'],
    traps:[{match:/\b(?:send|email) both(?: files)? at (?:three|3)\b/i,
      note:'at three 把寄送時間定在三點整。若要明確表達「最晚三點」，用 by three。'}],
    transfer:'你會印標籤，同事負責打包。最晚中午要全部完成。',
    example:'I’ll print the labels while you pack the boxes. We’ll have everything ready by noon.',
    why:'把 by noon 改成 at noon，對方會怎麼理解寄送時間或完成時間？',
    insight:'by noon 表示中午是最後期限。at noon 通常把事件定在中午發生。'
  },
  {
    id:'conditions', band:'advanced', title:'說出支持方案的前提', mission:'proposal',
    pattern:'I’d support … provided that … . Otherwise, …',
    slots:['the pilot / staffing stays the same / run a smaller trial','the rollout / we can track errors / wait for the audit'],
    scene:'委員會討論一項試辦方案。支持者在同意前，先確認服務人力不受影響。',
    lines:[
      ['The committee is considering a weekend pilot at two branches.','委員會正在考慮選兩間分店試辦週末服務。'],
      ['“I’d support the pilot provided that weekday staffing stays the same,” said Jo.','喬說：「只要平日人力維持不變，我就會支持試辦。」'],
      ['If that isn’t possible, Jo would start with one branch.','如果做不到，喬會先從一間分店開始。']
    ],
    target:'provided that', question:'Jo 已經答應在兩間分店試辦了嗎？請用 “provided that” 前後的關係解釋。',
    hint:'比較第二句的條件和第三句提出的做法。', meaning:'Jo 有條件地表達支持。provided that 引出平日人力維持不變這個前提，第三句交代前提不成立時的方案。',
    prompt:'你支持週末試辦，前提是平日人力維持不變。若做不到，就先從一間分店開始。',
    model:'I’d support the weekend pilot provided that weekday staffing stays the same. Otherwise, I’d start with one branch.',
    checks:['把支持與平日人力維持不變的條件綁在一起','清楚交代條件不成立時的替代方案'],
    traps:[{match:/\bprovided that weekday staffing (?:doesn['’]t stay the same|(?:is|will be) reduced)\b/i,
      note:'這樣把條件寫反了。你支持試辦的前提是平日人力維持現況，可用 weekday staffing stays the same。'}],
    transfer:'你支持全面導入新工具，但前提是能追蹤錯誤。若做不到，就等稽核完成再決定。',
    example:'I’d support a full rollout provided that we can track errors. Otherwise, I’d wait until the audit is complete.',
    why:'去掉 provided that 後的部分，對方會怎麼誤解你同意了什麼？',
    insight:'保留條件才能讓對方知道支持的範圍。Otherwise 再說明前提落空時會採取的行動。'
  }
];

export function diagnoseOutput(text, lesson) {
  return lesson.traps.find(({match}) => match.test(text))?.note || '';
}
