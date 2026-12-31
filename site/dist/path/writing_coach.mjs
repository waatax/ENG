// 即時寫作診斷教練（純前端規則式預檢）：針對華語母語者高頻中式直譯、基礎標點與高階語氣提供即時修稿建議。
// 誠實邊界：規則預檢只能捕捉高頻錯誤與常見冗詞，不取代真人批改或 CEFR 正式評分。

const RULES = [
  {
    id: 'double-because-so',
    minStage: 1,
    re: /\bbecause\b[^.!?;\n]{1,120}\bso\b/i,
    title: '重複連接詞：because … so',
    fix: '英文一個複句只留一個連接詞：保留 Because 或保留 so，把另一個刪掉。'
  },
  {
    id: 'double-although-but',
    minStage: 1,
    re: /\b(?:although|even though|though)\b[^.!?;\n]{1,120}\bbut\b/i,
    title: '重複連接詞：although / though … but',
    fix: 'Although／Though 與 but 不可並用，擇一保留即可（例如 Although it rained, we went out.）。'
  },
  {
    id: 'very-verb',
    minStage: 1,
    re: /\bvery\s+(?:like|love|enjoy|want|hate|miss|appreciate)\b/i,
    title: '副詞誤搭：very ＋ 一般動詞',
    fix: 'very 不能直接修飾一般動詞；請改用 really（I really like…）或把 very much 移到句尾。'
  },
  {
    id: 'open-close-appliance',
    minStage: 1,
    re: /\b(?:open|close)\s+the\s+(?:light|lights|tv|television|air conditioner|ac|fan|computer|laptop|radio|music)\b/i,
    title: '中式直譯：open / close ＋ 電器',
    fix: '開關燈具與電器固定用 turn on / turn off（open 只用於門、窗、盒子或檔案）。'
  },
  {
    id: 'lowercase-i',
    minStage: 1,
    re: /(?:^|[\s([{"'“‘])i(?=['’](?:m|ve|d|ll)\b|[\s.,!?;:)\]}"'”’]|$)/,
    title: '第一人稱單數 i 未大寫',
    fix: '英文的第一人稱代名詞 I（包含 I’m、I’ve、I’ll）在句中任何位置都要大寫。'
  },
  {
    id: 'repeated-word',
    minStage: 1,
    re: /\b(the|a|an|to|is|are|was|were|in|on|of|and|for|that|it|we|they)\s+\1\b/i,
    title: '重複打字（連續相同字詞）',
    fix: '句中有連續重複的相同單字，刪除其中一個會更乾淨。'
  },
  {
    id: 'double-comparative',
    minStage: 2,
    re: /\bmore\s+(?:bigger|smaller|cheaper|faster|slower|better|worse|easier|harder|longer|shorter|older|younger|higher|lower)\b/i,
    title: '雙重比較級（more ＋ -er）',
    fix: '單音節形容詞或 better／worse 本身已經是比較級，不需要再加 more（寫 bigger 或 much bigger）。'
  },
  {
    id: 'forgot-at-place',
    minStage: 2,
    re: /\bforgot\s+(?:my|his|her|our|their|the|a|an)\s+[a-z]+\s+(?:at|in|on)\b/i,
    title: '中式直譯：forgot … at / in ＋ 地點',
    fix: '表達「把東西忘在某處」要用 left（I left my keys at home），forgot 後面通常不直接加地點。'
  },
  {
    id: 'transitive-extra-prep',
    minStage: 3,
    re: /\b(?:discuss|discussing|discussed|consider|considering|considered|mention|mentioning|mentioned|emphasize|emphasizing|emphasized)\s+(?:about|on)\b/i,
    title: '及物動詞多加介系詞（discuss about 等）',
    fix: 'discuss、consider、mention、emphasize 都是及物動詞，後面直接接受詞，不要多加 about 或 on。'
  },
  {
    id: 'suggest-person-to',
    minStage: 3,
    re: /\bsuggest(?:s|ed|ing)?\s+(?:me|you|him|her|us|them|someone|everyone)\s+to\b/i,
    title: '動詞句型誤用：suggest ＋ 人 ＋ to V',
    fix: 'suggest 不接「人＋to V」；請改用 suggest + V-ing（suggest taking…）或 suggest that + 主詞 + 原形動詞。'
  },
  {
    id: 'explain-person-direct',
    minStage: 3,
    re: /\bexplain(?:s|ed|ing)?\s+(?:me|him|her|us|them)\s+(?:the|this|that|why|how|what|it|my|your)\b/i,
    title: '動詞句型誤用：explain ＋ 人 ＋ 事物',
    fix: 'explain 固定句型是 explain + 事物 + to + 人（例如 explain this rule to me）。'
  },
  {
    id: 'look-forward-base',
    minStage: 3,
    re: /\blook(?:s|ed|ing)?\s+forward\s+to\s+(?:see|hear|meet|work|visit|receive|talk|speak|go|join)\b/i,
    title: '介系詞 to 後接原形：look forward to ＋ V',
    fix: 'look forward to 裡的 to 是介系詞，後面要接動名詞 V-ing（looking forward to hearing / seeing）。'
  },
  {
    id: 'price-expensive',
    minStage: 4,
    re: /\b(?:price|prices|fee|fees|cost|costs|rent|salary|budget)\s+(?:is|are|was|were|seems?|looks?)\s+(?:too\s+|very\s+|quite\s+)?(?:expensive|cheap)\b/i,
    title: '搭配詞誤用：price / fee is expensive',
    fix: '「物品」才用 expensive / cheap；「價格、費用、租金」請搭配 high / low（the price is too high）。'
  },
  {
    id: 'according-my-opinion',
    minStage: 4,
    re: /\b(?:according to my (?:opinion|view)|in my opinion,\s*i think)\b/i,
    title: '觀點句冗餘或誤用（according to my opinion）',
    fix: 'according to 用來引述他人或報告；說自己看法用 In my view 或 I think（兩者不必同時寫）。'
  },
  {
    id: 'uncountable-plural',
    minStage: 4,
    re: /\b(?:advices|informations|equipments|furnitures|homeworks|luggages|feedbacks)\b/i,
    title: '不可數名詞誤加 -s',
    fix: 'advice、information、equipment、furniture、luggage、homework、feedback 多作不可數名詞，不加 -s（可用 some advice / a piece of advice）。'
  },
  {
    id: 'despite-clause',
    minStage: 5,
    re: /\bdespite\s+(?:it|he|she|they|we|i|there)\s+(?:is|are|was|were|has|have|had|can|could|will|would|did|does)\b/i,
    title: '介系詞誤接子句：despite ＋ 主詞 ＋ 動詞',
    fix: 'Despite 是介系詞，後面要接名詞片語（Despite the delay…）；若要接完整子句，請改用 Although 或 Despite the fact that。'
  },
  {
    id: 'oppose-to',
    minStage: 5,
    re: /(?<!\b(?:am|is|are|was|were|be|been|being|strongly|firmly)\s)\boppos(?:e|es|ed)\s+to\b/i,
    title: '動詞搭配：oppose to',
    fix: '動詞 oppose 直接接受詞（oppose the plan）；只有形容詞片語 be opposed to 才加 to。'
  },
  {
    id: 'reason-is-because',
    minStage: 5,
    re: /\bthe\s+(?:main\s+|primary\s+)?reason\b[^.!?;\n]{0,40}\bis\s+because\b/i,
    title: '語意重複：The reason is because',
    fix: '正式與學術寫作建議寫 The reason … is that …，避免 reason 與 because 重複表因果。'
  },
  {
    id: 'worth-to-v',
    minStage: 5,
    re: /\bworth\s+to\s+[a-z]+\b/i,
    title: '句型誤用：worth to V',
    fix: 'be worth 後面接名詞或動名詞 V-ing（worth reading / worth trying），不接不定詞 to V。'
  },
  {
    id: 'c1-overclaim-filler',
    minStage: 6,
    re: /\b(?:obviously|undoubtedly|100%|in today['’]s society|as a matter of fact|many different kinds of)\b/i,
    title: '高階寫作修剪：過度武斷或充字數套語',
    fix: 'C1–近母語寫作盡量少用 obviously、100%、in today’s society 等空泛或武斷詞；直接給具體數據、對象或限定條件更有說服力。'
  }
];

const wordCount = s => (String(s).match(/[A-Za-z0-9]+(?:[’'-][A-Za-z0-9]+)*/g) || []).length;

export function diagnoseWriting(text, stageId = 's1') {
  const raw = String(text || '').trim();
  const stageNum = Number(String(stageId).replace(/\D/g, '')) || 1;
  const words = wordCount(raw);
  const sents = raw ? raw.split(/(?<=[.!?])\s+/).map(x => x.trim()).filter(Boolean) : [];
  const tokens = (raw.toLowerCase().match(/[a-z]+(?:['’][a-z]+)?/g) || []);
  const uniqueRatio = tokens.length ? Math.round((new Set(tokens).size / tokens.length) * 100) : 0;
  const avgLen = sents.length ? Math.round(words / sents.length) : 0;
  const findings = [];

  if (!raw) {
    return { words: 0, sentences: 0, avgLen: 0, uniqueRatio: 0, findings: [] };
  }

  for (const rule of RULES) {
    if (stageNum < rule.minStage && !['double-because-so', 'double-although-but', 'very-verb', 'open-close-appliance', 'lowercase-i', 'repeated-word'].includes(rule.id)) {
      // 進階階段才提示的細膩修辭（例如 c1-overclaim-filler）在初級不打擾，但中級常見文法錯只要出現就提醒。
      if (rule.minStage >= 6) continue;
    }
    const m = raw.match(rule.re);
    if (m) {
      findings.push({ id: rule.id, title: rule.title, match: m[0].trim(), fix: rule.fix });
    }
  }

  // 標點與長句檢查
  if (words >= 5 && !/[.!?]["'”’)]?$/.test(raw)) {
    findings.push({
      id: 'missing-end-punct',
      title: '結尾少了句末標點',
      match: raw.slice(-24),
      fix: '英文完整句子結尾請加上句點（.）、問號（?）或驚嘆號（!）。'
    });
  }
  const longSent = sents.find(s => wordCount(s) > 40);
  if (longSent) {
    findings.push({
      id: 'long-sentence',
      title: `偵測到偏長句子（約 ${wordCount(longSent)} 字）`,
      match: longSent.slice(0, 56) + '…',
      fix: '單句超過 40 字容易讓讀者迷失主詞與動詞；試著在轉折處拆成兩句，節奏會清晰很多。'
    });
  }
  if (stageNum >= 4 && sents.length === 1 && words >= 45) {
    findings.push({
      id: 'one-block-sentence',
      title: '整段只有一個長句',
      match: `${words} 字未分段斷句`,
      fix: 'B1 以上段落建議交錯使用中短句與複合句，把「主張 → 理由／例子 → 結論」切成 3–5 句。'
    });
  }

  return {
    words,
    sentences: sents.length,
    avgLen,
    uniqueRatio,
    findings: findings.slice(0, 6)
  };
}

export function renderWritingCoach(text, stageId, esc) {
  const d = diagnoseWriting(text, stageId);
  if (!d.words) return '';
  const stats = `<p class="mp-coach-stats">目前 <strong>${d.words}</strong> 字 · <strong>${d.sentences}</strong> 句${d.avgLen ? ` · 平均每句 <strong>${d.avgLen}</strong> 字` : ''}${d.words >= 20 ? ` · 詞彙多樣度 <strong>${d.uniqueRatio}%</strong>` : ''}</p>`;
  const body = d.findings.length
    ? `<ul class="mp-coach-list">${d.findings.map(f => `<li><strong>${esc(f.title)}</strong>${f.match ? ` <code lang="en">${esc(f.match)}</code>` : ''}<small>${esc(f.fix)}</small></li>`).join('')}</ul>`
    : '<p class="mp-coach-ok">高頻中式直譯與基礎句構預檢未發現明顯問題。接著對照上方三項自評與示範，檢查語氣與內容完整度。</p>';
  return `<section class="mp-coach" aria-label="即時寫作診斷"><div class="mp-coach-head"><span class="mp-tag">即時寫作預檢</span><h3>幫你掃描高頻直譯與句構</h3></div>${stats}${body}<p class="mp-fine">規則式預檢只抓高頻中式直譯、搭配詞與標點長句，不等於真人批改或 CEFR 評分。</p></section>`;
}
