// Pure HTML renderers for all 7 Immersion Lab views (XSS-safe escaping everywhere).
import { NEWS_REPORTS } from './news_data.mjs';
import { MAGAZINE_FEATURES } from './magazine_data.mjs';
import { DRAMA_SCENES } from './drama_data.mjs';
import { JUNGLE_CATEGORIES, JUNGLE_DRILLS } from './jungle_data.mjs';
import { SOCIAL_SCENARIOS, REGISTER_SHIFTERS } from './connect_data.mjs';
import {
  PLAN_DURATIONS,
  buildDailyRoutine,
  dueCards,
  fourStrandsSummary
} from './state.mjs';

export const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

// Deterministic shuffle so the "best" choice never sits in slot 0.
export function orderedChoices(choices, seedStr) {
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) hash = ((hash * 31) + seedStr.charCodeAt(i)) >>> 0;
  const arr = choices.map((c, idx) => ({ ...c, origIndex: idx }));
  for (let i = arr.length - 1; i > 0; i--) {
    hash = (hash * 1664525 + 1013904223) >>> 0;
    const j = hash % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const ROLE_BADGE = {
  fact: ['wakatake', '事實 Fact'],
  attribution: ['asagi', '引述 Attribution'],
  framing: ['yamabuki', '框架／提醒 Framing']
};

export function renderTodayView(state, now = Date.now()) {
  const strands = fourStrandsSummary(state);
  const routine = buildDailyRoutine(state, state.planMinutes, now);
  const due = dueCards(state, now);
  const newsDone = Object.values(state.news).filter(x => x?.completedAt).length;
  const magDone = Object.values(state.magazine).filter(x => x?.completedAt).length;
  const dramaDone = Object.values(state.drama).filter(x => x?.completedAt).length;
  const jungleDone = Object.values(state.jungle).filter(x => x?.decoded).length;
  const connectDone = Object.values(state.connect).filter(x => x?.completed).length;

  return `
    <section class="im-hero" aria-labelledby="im-home-title">
      <span class="im-kicker">真實美語沉浸實驗室 · 科學二語習得引擎</span>
      <h1 id="im-home-title">從「考得過」走向真正聽懂新聞、雜誌、美劇，並能用英語交心。</h1>
      <p class="im-lead">結合保羅・奈遜四股均衡（Four Strands）、Cauldwell 叢林連音解碼、Vandergrift 後設盲聽循環與 Taguchi 語用學，把真實世界的快速美語、弦外之音與高情商交流拆成每天 10–35 分鐘有感又上癮的實境訓練。</p>
      <div class="im-actions">
        <a class="im-btn primary" href="${esc(routine[0]?.href || '#drama')}">開始今日第一步 →</a>
        <a class="im-btn" href="#jungle">先解碼美式連音（Jungle Lab）</a>
        <a class="im-btn" href="#connect">練習日常與交心對話</a>
      </div>
    </section>

    <section class="im-panel" aria-labelledby="im-routine-title">
      <div class="im-strand-head">
        <div>
          <h2 id="im-routine-title">今日科學配速課表</h2>
          <p class="im-muted">依你的可用時間，自動混搭「回想＋連音解碼＋真實輸入＋交心輸出」。</p>
        </div>
        <div class="im-actions" role="group" aria-label="選擇今日沉浸時長">
          ${PLAN_DURATIONS.map(min => `<button type="button" class="im-btn sm" data-action="set-plan" data-min="${min}" aria-pressed="${state.planMinutes === min}">${min} 分鐘</button>`).join('')}
        </div>
      </div>
      <ol class="im-routine">
        ${routine.map((task, idx) => `
          <li>
            <div>
              <span class="im-tag wakatake">Step ${idx + 1} · ${esc(task.tag)} · 約 ${task.min} 分</span>
              <h3>${esc(task.title)}</h3>
              <p class="im-muted" style="margin:0">${esc(task.why)}</p>
            </div>
            <a class="im-btn primary sm" href="${esc(task.href)}">開始 →</a>
          </li>
        `).join('')}
      </ol>
    </section>

    <section class="im-panel" aria-labelledby="im-strands-title">
      <h2 id="im-strands-title">Paul Nation 四股學習平衡儀表板</h2>
      <p class="im-muted">${esc(strands.adviceZh)}</p>
      <div class="im-strands">
        ${strands.rows.map(row => `
          <div class="im-strand-box ${esc(row.id)}">
            <div class="im-strand-head">
              <strong>${esc(row.label)}</strong>
              <span>${row.count} 次（${row.pct}%）</span>
            </div>
            <div class="im-bar-track" role="progressbar" aria-valuenow="${row.pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(row.label)}比例">
              <div class="im-bar-fill" style="width:${Math.min(100, row.pct)}%"></div>
            </div>
            <small class="im-muted">${esc(row.desc)}</small>
          </div>
        `).join('')}
      </div>
    </section>

    <section aria-labelledby="im-pillars-title">
      <h2 id="im-pillars-title">五大真實美語實戰館</h2>
      <div class="im-grid">
        <a class="im-card-link" href="#news">
          <div class="im-card-meta"><span class="im-tag asagi">NPR / AP / WSJ 風格</span><span>完成 ${newsDone}/${NEWS_REPORTS.length}</span></div>
          <h3>美語新聞解碼室</h3>
          <p class="im-muted">解剖 Headlinese 標題文法、三段式盲聽廣播、區分「事實／引述／立場框架」，再關稿 30 秒主播口播。</p>
        </a>
        <a class="im-card-link" href="#magazine">
          <div class="im-card-meta"><span class="im-tag fuji">Atlantic / New Yorker / Economist</span><span>完成 ${magDone}/${MAGAZINE_FEATURES.length}</span></div>
          <h3>英美雜誌長文工坊</h3>
          <p class="im-muted">開啟「修辭結構 X 光」一眼看透 Lede → Nut Graf → 讓步轉折，點詞深解評論慣用語並發表沙龍觀點。</p>
        </a>
        <a class="im-card-link" href="#drama">
          <div class="im-card-meta"><span class="im-tag yamabuki">喜劇・職人・商戰・療癒</span><span>完成 ${dramaDone}/${DRAMA_SCENES.length}</span></div>
          <h3>美劇影集實境劇場</h3>
          <p class="im-muted">先無字幕盲聽，再切入「溫室 ⇄ 叢林」連音透視與潛台詞翻譯，最後靜音扮演其中一角對戲配音！</p>
        </a>
        <a class="im-card-link" href="#jungle">
          <div class="im-card-meta"><span class="im-tag akane">Cauldwell / Field 語音學</span><span>解碼 ${jungleDone}/${JUNGLE_DRILLS.length}</span></div>
          <h3>叢林語音解碼室</h3>
          <p class="im-muted">專攻讓台灣學習者聽不懂美劇的 6 大連音法則（Whadja / Flap-T / H 消音 / Shoulda / Jeet yet），A/B 對比聽寫。</p>
        </a>
        <a class="im-card-link" href="#connect">
          <div class="im-card-meta"><span class="im-tag sakura">高情商語用與交心</span><span>完成 ${connectDone}/${SOCIAL_SCENARIOS.length}</span></div>
          <h3>日常互動 × 交心交流實境</h3>
          <p class="im-muted">6 組動態信任度分支對話（破冰、溫暖婉拒、深度傾聽、設界線、衝突修復、深夜交心）＋ 12 組三層語域轉換。</p>
        </a>
        <a class="im-card-link" href="#recall">
          <div class="im-card-meta"><span class="im-tag wakatake">自適應間隔回想</span><span>待複習 ${due.length} / 共 ${Object.keys(state.deck).length} 張</span></div>
          <h3>沉浸語料間隔回想庫</h3>
          <p class="im-muted">一鍵收藏新聞、雜誌、美劇與交心道地表達，依遺忘曲線安排閉卷提取；提前重按不虛灌間隔。</p>
        </a>
      </div>
    </section>

    <details class="im-panel">
      <summary style="font-weight:700;cursor:pointer">這套科學沉浸法背後的五個二語習得核心原理</summary>
      <div class="im-grid-2" style="margin-top:.8rem">
        <div class="im-panel-soft">
          <h3>1. Paul Nation — Four Strands（四股均衡）</h3>
          <p>語言學家 Paul Nation（2006, 2007）指出，單靠背單字或猛聽都會撞牆；唯有平衡「意義輸入、意義輸出、語言解碼、流利度」各約 25%，且詞彙覆蓋推進至高頻搭配，才能看懂新聞與影集。</p>
        </div>
        <div class="im-panel-soft">
          <h3>2. Cauldwell &amp; Field — Greenhouse → Jungle 語音解碼</h3>
          <p>Richard Cauldwell（2013, 2018）與 John Field（2008）揭示：教科書只教「溫室單字音」，但真實美語活在「連音叢林」。先專門訓練聽覺拆解（decoding），大腦才對得上真實語速。</p>
        </div>
        <div class="im-panel-soft">
          <h3>3. Vandergrift &amp; Goh — 後設聽力循環</h3>
          <p>別把聽力當考試！透過「聽前預測 → 首次盲聽驗證 → 注意力落差解碼（Schmidt Noticing）→ 跟讀內化」，把每次聽不懂轉化為永久聽力升級。</p>
        </div>
        <div class="im-panel-soft">
          <h3>4. Naoko Taguchi &amp; Merrill Swain — 語用能力與主動輸出</h3>
          <p>交心靠的不只是文法正確，而是語域、反諷、潛台詞與同理回應（Taguchi L2 Pragmatics）；搭配閉卷主動輸出（Swain Output Hypothesis）與間隔提取，才能在真實對談自然脫口而出。</p>
        </div>
      </div>
    </details>
  `;
}

export function renderNewsList(state) {
  return `
    <span class="im-kicker">美語新聞解碼室 · NPR / AP / NYT / WSJ</span>
    <h1>聽懂、看透真實美語新聞</h1>
    <p class="im-lead">每則新聞都按 4 步驟拆解：① 標題文法解剖（Headlinese）→ ② 無逐字稿盲聽廣播 → ③ 事實／引述／立場過濾 → ④ 30 秒主播閉卷口播。</p>
    <div class="im-grid">
      ${NEWS_REPORTS.map(item => {
        const rec = state.news[item.id];
        return `
          <a class="im-card-link" href="#news/${esc(item.id)}">
            <div class="im-card-meta">
              <span class="im-tag asagi">${esc(item.category)}</span>
              <span class="im-tag">${esc(item.level)}</span>
              ${rec?.completedAt ? `<span class="im-tag wakatake">✓ 已練 ${rec.retellDone ? '· 含口播' : ''}</span>` : ''}
            </div>
            <h3 lang="en">${esc(item.headline)}</h3>
            <p class="im-muted">${esc(item.leadSummaryZh)}</p>
            <small class="im-muted">${esc(item.outletStyle)} · 約 ${item.durationSec} 秒廣播</small>
          </a>
        `;
      }).join('')}
    </div>
  `;
}

export function renderNewsDetail(item, state, ui) {
  const answers = ui.newsAnswers || {};
  const unlocked = Boolean(ui.newsTranscriptOpen || Object.hasOwn(answers, 0));
  const showZh = Boolean(ui.newsShowZh);
  const showPlain = Boolean(ui.newsShowPlain);
  const speed = ui.speed || 1.0;
  const speakingIdx = Number.isInteger(ui.speakingIdx) ? ui.speakingIdx : -1;
  const retellOpen = Boolean(ui.retellMode);
  const retellSubmitted = Boolean(ui.retellSubmitted);

  const evidenceSet = new Set();
  item.questions.forEach((q, qi) => {
    if (Object.hasOwn(answers, qi)) evidenceSet.add(q.evidenceIndex);
  });

  return `
    <div class="im-actions">
      <a class="im-btn sm" href="#news">← 返回新聞清單</a>
      <span class="im-tag asagi">${esc(item.outletStyle)}</span>
      <span class="im-tag">${esc(item.level)}</span>
    </div>

    <section class="im-headline-box" aria-labelledby="im-news-hl">
      <small class="im-muted">STEP 1 · 新聞標題解剖（Headlinese Decoder）</small>
      <h1 id="im-news-hl" class="im-headline-en" lang="en">${esc(item.headline)}</h1>
      <p class="im-muted">${esc(item.leadSummaryZh)}</p>
      <div class="im-actions">
        <button type="button" class="im-btn sm" data-action="speak-text" data-text="${esc(item.headline)}">🔊 聽標題語調</button>
        <button type="button" class="im-btn sm" data-action="toggle-ui" data-key="newsShowPlain" aria-pressed="${showPlain}">${showPlain ? '收起白話還原' : '還原成完整標準英文＋文法解剖'}</button>
      </div>
      ${showPlain ? `
        <div class="im-panel-soft" style="margin-top:.6rem">
          <strong>白話完整還原：</strong>
          <p lang="en" style="margin:.25rem 0 .6rem">${esc(item.headlinePlain)}</p>
          <div class="im-rule-grid">
            ${item.headlineRules.map(r => `
              <div class="im-rule-card">
                <strong lang="en">${esc(r.fragment)}</strong>
                <div class="im-tag yamabuki" style="margin:.25rem 0">${esc(r.rule)}</div>
                <p class="im-muted" style="margin:.2rem 0 0;font-size:.88rem">${esc(r.explain)}</p>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </section>

    <section class="im-panel" aria-labelledby="im-news-listen">
      <small class="im-muted">STEP 2 · Vandergrift 後設盲聽循環</small>
      <h2 id="im-news-listen">先預測，再無字幕盲聽整段廣播</h2>
      <p><strong>聽前預測思考：</strong>${esc(item.predictPrompt)}</p>
      <div class="im-actions">
        <button type="button" class="im-btn primary" data-action="play-news" data-id="${esc(item.id)}">▶ 播放完整廣播（${speed}x）</button>
        <button type="button" class="im-btn" data-action="stop-audio">⏹ 停止</button>
        ${[0.85, 1.0, 1.15].map(r => `<button type="button" class="im-btn sm" data-action="set-speed" data-speed="${r}" aria-pressed="${speed === r}">${r}x</button>`).join('')}
      </div>
      ${!unlocked ? `
        <div class="im-panel-soft">
          <p style="margin:0"><strong>盲聽保護中：</strong>完成下方第 1 題後將自動解鎖逐字稿與「事實／引述／框架」標註。</p>
          <div class="im-actions" style="margin-bottom:0">
            <button type="button" class="im-btn sm" data-action="toggle-ui" data-key="newsTranscriptOpen">無法聽音或想先讀原文？直接開啟原文</button>
          </div>
        </div>
      ` : `
        <div class="im-actions">
          <button type="button" class="im-btn sm" data-action="toggle-ui" data-key="newsShowZh" aria-pressed="${showZh}">${showZh ? '隱藏繁中對譯' : '顯示繁中對譯'}</button>
          <span class="im-tag wakatake">🟢 事實 Fact</span>
          <span class="im-tag asagi">🔵 引述 Attribution</span>
          <span class="im-tag yamabuki">🟡 觀點框架 Framing</span>
        </div>
        <ol class="im-sentence-list">
          ${item.sentences.map((s, idx) => {
            const [tagTone, tagLabel] = ROLE_BADGE[s.role] || ['wakatake', s.role];
            const cls = [
              'im-sentence-item',
              `role-${s.role}`,
              speakingIdx === idx ? 'speaking' : '',
              evidenceSet.has(idx) ? 'evidence' : ''
            ].filter(Boolean).join(' ');
            return `
              <li class="${cls}">
                <div class="im-turn-head">
                  <span class="im-tag ${tagTone}">#${idx + 1} ${tagLabel}</span>
                  ${evidenceSet.has(idx) ? '<span class="im-tag yamabuki">📌 本題證據句</span>' : ''}
                  <button type="button" class="im-btn sm" data-action="speak-text" data-text="${esc(s.en)}">🔊 單句重聽</button>
                </div>
                <p lang="en" style="margin:.25rem 0;font-weight:550;color:var(--wa-ink)">${esc(s.en)}</p>
                ${showZh ? `<p class="im-muted" style="margin:.2rem 0 0">${esc(s.zh)}</p>` : ''}
              </li>
            `;
          }).join('')}
        </ol>
      `}
    </section>

    <section class="im-panel" aria-labelledby="im-news-quiz">
      <small class="im-muted">STEP 3 · 盲聽理解與媒體素養檢測</small>
      <h2 id="im-news-quiz">檢驗你是否聽出細節，並分清事實與引述</h2>
      ${item.questions.map((q, qi) => renderMcqBlock(q, qi, answers[qi], 'answer-news', item.id)).join('')}
    </section>

    <section class="im-panel" aria-labelledby="im-news-jargon">
      <small class="im-muted">STEP 4 · 高頻新聞搭配語塊（點選收藏進間隔回想庫）</small>
      <h2 id="im-news-jargon">把這些美媒神級片語收進自己的語料庫</h2>
      <div class="im-grid-2">
        ${item.jargon.map((j, ji) => {
          const cardId = `${item.id}-j${ji}`;
          const saved = Boolean(state.deck[cardId]);
          return `
            <div class="im-panel-soft" style="margin:0">
              <div class="im-turn-head">
                <strong lang="en" style="font-size:1.05rem">${esc(j.phrase)}</strong>
                <span class="im-muted" style="font-size:.84rem">${esc(j.ipa)}</span>
              </div>
              <p style="margin:.25rem 0"><strong>${esc(j.meaningZh)}</strong></p>
              <p class="im-muted" style="font-size:.9rem;margin:.2rem 0">${esc(j.nuanceZh)}</p>
              <p lang="en" style="font-size:.92rem;margin:.35rem 0"><em>“${esc(j.example)}”</em></p>
              <div class="im-actions" style="margin-bottom:0">
                <button type="button" class="im-btn sm" data-action="speak-text" data-text="${esc(j.example)}">🔊 聽例句</button>
                <button type="button" class="im-btn sm ${saved ? '' : 'primary'}" data-action="capture-card" data-card-id="${esc(cardId)}" data-phrase="${esc(j.phrase)}" data-meaning="${esc(j.meaningZh)}" data-context="${esc(j.example)}" data-source="美語新聞" ${saved ? 'disabled' : ''}>${saved ? '✓ 已收錄回想庫' : '+ 收錄進回想庫'}</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </section>

    <section class="im-panel" aria-labelledby="im-news-retell">
      <small class="im-muted">STEP 5 · Swain 意義輸出：主播 30 秒閉卷口播</small>
      <h2 id="im-news-retell">關掉逐字稿，用自己的話播報這則新聞</h2>
      <p>${esc(item.retellPrompt)}</p>
      ${!retellOpen ? `
        <button type="button" class="im-btn primary" data-action="start-retell">🎙️ 開始閉卷 30 秒口播（自動收起上方原文）</button>
      ` : `
        <div class="im-panel-soft">
          <div class="im-actions" style="margin-top:0">
            <button type="button" class="im-btn asagi sm" data-action="voice-dictate" data-target="im-retell-input">🎙️ 語音轉文字練習</button>
            <span class="im-muted" style="font-size:.86rem">或直接開口念完後，在下方輸入重點並自評：</span>
          </div>
          <label for="im-retell-input" class="im-sr">主播口播草稿</label>
          <textarea id="im-retell-input" class="im-textarea" placeholder="用 2–3 句英文口頭或文字總結這則新聞…">${esc(ui.retellDraft || '')}</textarea>
          <p style="margin:.6rem 0 .25rem"><strong>自評檢核：</strong></p>
          <ul class="im-checklist">
            ${item.retellGoals.map((g, gi) => `<li><label><input type="checkbox" data-retell-check="${gi}" ${(ui.retellChecks || {})[gi] ? 'checked' : ''}><span>${esc(g)}</span></label></li>`).join('')}
          </ul>
          <div class="im-actions">
            <button type="button" class="im-btn primary" data-action="submit-retell" data-id="${esc(item.id)}">完成口播並核對主播示範 →</button>
          </div>
          ${retellSubmitted ? `
            <div class="im-feedback ok">
              <strong>主播精煉示範（可跟讀一次內化語速）：</strong>
              <p lang="en" style="margin:.35rem 0">${esc(item.retellModel)}</p>
              <button type="button" class="im-btn sm" data-action="speak-text" data-text="${esc(item.retellModel)}">🔊 聽主播示範</button>
            </div>
          ` : ''}
        </div>
      `}
    </section>
  `;
}

export function renderMagazineList(state) {
  return `
    <span class="im-kicker">英美雜誌長文工坊 · The Atlantic / New Yorker / Economist / Wired</span>
    <h1>看穿英美雜誌的修辭結構、反諷與弦外之音</h1>
    <p class="im-lead">學會抓出 Lede（敘事開場）、Nut Graf（核心命題段）、Concession（讓步反轉），不再被長句與委婉轉折繞暈。</p>
    <div class="im-grid">
      ${MAGAZINE_FEATURES.map(item => {
        const rec = state.magazine[item.id];
        return `
          <a class="im-card-link" href="#magazine/${esc(item.id)}">
            <div class="im-card-meta">
              <span class="im-tag fuji">${esc(item.topic)}</span>
              <span class="im-tag">${esc(item.level)} · ${item.readMin} 分鐘</span>
              ${rec?.completedAt ? `<span class="im-tag wakatake">✓ 已讀 ${rec.salonDone ? '· 含沙龍評論' : ''}</span>` : ''}
            </div>
            <h3 lang="en">${esc(item.title)}</h3>
            <p class="im-muted" lang="en" style="font-size:.92rem">${esc(item.dek)}</p>
            <small class="im-muted">${esc(item.publicationStyle)}</small>
          </a>
        `;
      }).join('')}
    </div>
  `;
}

export function renderMagazineDetail(item, state, ui) {
  const xray = Boolean(ui.magXray);
  const showZh = Boolean(ui.magShowZh);
  const activeLexIdx = Number.isInteger(ui.magLexIdx) ? ui.magLexIdx : 0;
  const activeLex = item.lexicon[activeLexIdx] || item.lexicon[0];
  const answers = ui.magAnswers || {};
  const salonSubmitted = Boolean(ui.salonSubmitted);
  const evidenceParas = new Set();
  item.questions.forEach((q, qi) => { if (Object.hasOwn(answers, qi)) evidenceParas.add(q.evidencePara); });

  const lexCardId = `${item.id}-lex${activeLexIdx}`;
  const lexSaved = Boolean(state.deck[lexCardId]);

  return `
    <div class="im-actions">
      <a class="im-btn sm" href="#magazine">← 返回雜誌清單</a>
      <span class="im-tag fuji">${esc(item.publicationStyle)}</span>
      <span class="im-tag">${esc(item.level)}</span>
    </div>

    <section class="im-panel">
      <h1 lang="en">${esc(item.title)}</h1>
      <p class="im-lead" lang="en" style="font-family:var(--wa-serif);font-style:italic">${esc(item.dek)}</p>
      <p class="im-panel-soft" style="margin:.6rem 0">${esc(item.authorNoteZh)}</p>
      <div class="im-actions">
        <button type="button" class="im-btn primary" data-action="toggle-mag-xray" data-id="${esc(item.id)}" aria-pressed="${xray}">🔬 ${xray ? '關閉修辭結構 X 光' : '開啟修辭結構 X 光（Lede / Nut Graf / 讓步）'}</button>
        <button type="button" class="im-btn" data-action="toggle-ui" data-key="magShowZh" aria-pressed="${showZh}">${showZh ? '隱藏繁中對譯' : '顯示逐段繁中對譯'}</button>
        <button type="button" class="im-btn" data-action="play-magazine" data-id="${esc(item.id)}">🔊 整篇朗讀</button>
        <button type="button" class="im-btn" data-action="stop-audio">⏹ 停止</button>
      </div>

      ${item.paragraphs.map((p, idx) => `
        <article class="im-mag-para ${xray ? 'xray-on' : ''} rhet-${esc(p.rhetoric)}">
          ${xray || evidenceParas.has(idx) ? `
            <div class="im-turn-head">
              ${xray ? `<span class="im-tag">${esc(p.rhetoricLabelZh)}</span>` : ''}
              ${evidenceParas.has(idx) ? `<span class="im-tag yamabuki">📌 測驗證據段</span>` : ''}
              <button type="button" class="im-btn sm" data-action="speak-text" data-text="${esc(p.en)}">🔊 朗讀本段</button>
            </div>
          ` : `
            <div class="im-turn-head">
              <span class="im-muted" style="font-size:.82rem">Paragraph ${idx + 1}</span>
              <button type="button" class="im-btn sm" data-action="speak-text" data-text="${esc(p.en)}">🔊 朗讀</button>
            </div>
          `}
          ${xray ? `<p class="im-muted" style="font-size:.88rem;margin:.2rem 0 .45rem"><strong>編輯視角：</strong>${esc(p.rhetoricNoteZh)}</p>` : ''}
          <p class="im-mag-en" lang="en">${esc(p.en)}</p>
          ${showZh ? `<p class="im-muted" style="margin:.35rem 0 0">${esc(p.zh)}</p>` : ''}
        </article>
      `).join('')}
    </section>

    <section class="im-panel" aria-labelledby="im-mag-lex">
      <h2 id="im-mag-lex">雜誌評論慣用語點詞深解</h2>
      <p class="im-muted">點擊下方任一地道表達，查看它在英美長文中的語氣層次並收錄回想庫。</p>
      <div class="im-actions" role="group" aria-label="選擇本文慣用語">
        ${item.lexicon.map((lex, i) => `<button type="button" class="im-lex-chip" data-action="pick-lex" data-idx="${i}" aria-pressed="${i === activeLexIdx}" lang="en">${esc(lex.phrase)}</button>`).join('')}
      </div>
      <div class="im-panel-soft">
        <div class="im-turn-head">
          <strong lang="en" style="font-size:1.12rem">${esc(activeLex.phrase)}</strong>
          <span class="im-tag fuji">${esc(activeLex.toneZh)}</span>
        </div>
        <p style="margin:.3rem 0"><strong>${esc(activeLex.meaningZh)}</strong></p>
        <p class="im-muted">${esc(activeLex.nuanceZh)}</p>
        <p lang="en"><em>“${esc(activeLex.example)}”</em></p>
        <div class="im-actions" style="margin-bottom:0">
          <button type="button" class="im-btn sm" data-action="speak-text" data-text="${esc(activeLex.example)}">🔊 聽例句</button>
          <button type="button" class="im-btn sm ${lexSaved ? '' : 'primary'}" data-action="capture-card" data-card-id="${esc(lexCardId)}" data-phrase="${esc(activeLex.phrase)}" data-meaning="${esc(activeLex.meaningZh)}" data-context="${esc(activeLex.example)}" data-source="英美雜誌" ${lexSaved ? 'disabled' : ''}>${lexSaved ? '✓ 已收錄回想庫' : '+ 收錄進回想庫'}</button>
        </div>
      </div>
    </section>

    <section class="im-panel" aria-labelledby="im-mag-quiz">
      <h2 id="im-mag-quiz">深度思辨與語氣檢核</h2>
      ${item.questions.map((q, qi) => renderMcqBlock(q, qi, answers[qi], 'answer-mag', item.id)).join('')}
    </section>

    <section class="im-panel" aria-labelledby="im-mag-salon">
      <h2 id="im-mag-salon">讀者沙龍回應（輸出練習）</h2>
      <p>${esc(item.salonPrompt)}</p>
      <p class="im-panel-soft"><strong>可借用的雜誌級起手骨架：</strong><span lang="en">${esc(item.salonFrame)}</span></p>
      <label for="im-salon-input" class="im-sr">讀者沙龍評論草稿</label>
      <textarea id="im-salon-input" class="im-textarea" placeholder="寫下 2–3 句你的英文觀點，試著包含讓步與具體生活觀察…">${esc(ui.salonDraft || '')}</textarea>
      <ul class="im-checklist">
        ${item.salonChecks.map((c, ci) => `<li><label><input type="checkbox" data-salon-check="${ci}" ${(ui.salonChecks || {})[ci] ? 'checked' : ''}><span>${esc(c)}</span></label></li>`).join('')}
      </ul>
      <div class="im-actions">
        <button type="button" class="im-btn primary" data-action="submit-salon" data-id="${esc(item.id)}">提交觀點並參考編輯示範 →</button>
      </div>
      ${salonSubmitted ? `
        <div class="im-feedback ok">
          <strong>沙龍觀點示範：</strong>
          <p lang="en" style="margin:.35rem 0">${esc(item.salonModel)}</p>
          <button type="button" class="im-btn sm" data-action="speak-text" data-text="${esc(item.salonModel)}">🔊 朗讀示範</button>
        </div>
      ` : ''}
    </section>
  `;
}

export function renderDramaList(state) {
  return `
    <span class="im-kicker">美劇影集實境劇場 · 喜劇 / 職人 / 商戰 / 醫療 / 療癒</span>
    <h1>關掉字幕，聽懂美劇裡的連音、反諷與潛台詞</h1>
    <p class="im-lead">採用「四輪觀影科學法」：① 無字幕盲聽 → ② 溫室 ⇄ 叢林連音透視 &amp; 潛台詞翻譯 → ③ 靜音扮演其中一角同步對戲 → ④ 一鍵收錄口語神句。</p>
    <div class="im-grid">
      ${DRAMA_SCENES.map(scene => {
        const rec = state.drama[scene.id];
        return `
          <a class="im-card-link" href="#drama/${esc(scene.id)}">
            <div class="im-card-meta">
              <span class="im-tag yamabuki">${esc(scene.genre)}</span>
              <span class="im-tag">${esc(scene.level)}</span>
              ${rec?.completedAt ? `<span class="im-tag wakatake">✓ 已通關 ${(rec.shadowedTurns?.length || 0) > 0 ? `· 配音 ${rec.shadowedTurns.length} 句` : ''}</span>` : (rec?.shadowedTurns?.length || 0) > 0 ? `<span class="im-tag asagi">🎙️ 已跟讀 ${rec.shadowedTurns.length} 句</span>` : ''}
            </div>
            <h3 lang="en">${esc(scene.title)}</h3>
            <p class="im-muted">${esc(scene.settingZh)}</p>
            <small class="im-muted">${esc(scene.vibe)} · ${scene.turns.length} 輪快節奏對白</small>
          </a>
        `;
      }).join('')}
    </div>
  `;
}

export function renderDramaDetail(scene, state, ui) {
  const answers = ui.dramaAnswers || {};
  const unlocked = Boolean(ui.dramaUnlocked || Object.hasOwn(answers, 0));
  const showJungle = ui.dramaJungle !== false;
  const showSubtext = ui.dramaSubtext !== false;
  const showZh = Boolean(ui.dramaZh);
  const speed = ui.speed || 1.0;
  const roleMute = ui.dramaMuteRole || '';
  const speakingIdx = Number.isInteger(ui.speakingIdx) ? ui.speakingIdx : -1;
  const rec = state.drama[scene.id] || { shadowedTurns: [] };
  const shadowedSet = new Set(rec.shadowedTurns || []);

  return `
    <div class="im-actions">
      <a class="im-btn sm" href="#drama">← 返回劇集清單</a>
      <span class="im-tag yamabuki">${esc(scene.genre)}</span>
      <span class="im-tag">${esc(scene.vibe)}</span>
    </div>

    <section class="im-panel">
      <h1 lang="en">${esc(scene.title)}</h1>
      <p>${esc(scene.settingZh)}</p>
      <p class="im-panel-soft" style="margin:.6rem 0"><strong>聽前聚焦：</strong>${esc(scene.predictPrompt)}</p>

      <div class="im-actions">
        <button type="button" class="im-btn primary" data-action="play-drama" data-id="${esc(scene.id)}">
          ${roleMute ? `🎭 開始對戲配音（你演 ${esc(roleMute)} · ${speed}x）` : `▶ 播放整場對白（${speed}x）`}
        </button>
        <button type="button" class="im-btn" data-action="stop-audio">⏹ 停止</button>
        ${[0.85, 1.0, 1.12].map(r => `<button type="button" class="im-btn sm" data-action="set-speed" data-speed="${r}" aria-pressed="${speed === r}">${r}x</button>`).join('')}
      </div>

      <div class="im-actions" role="group" aria-label="選擇角色配音模式">
        <span class="im-muted" style="font-size:.88rem"><strong>角色配音模式：</strong></span>
        <button type="button" class="im-btn sm" data-action="set-role" data-role="" aria-pressed="${roleMute === ''}">全劇收聽</button>
        ${scene.characters.map(c => `<button type="button" class="im-btn sm" data-action="set-role" data-role="${esc(c.name)}" aria-pressed="${roleMute === c.name}">🎙️ 扮演 ${esc(c.name)}（${esc(c.roleZh)}）</button>`).join('')}
      </div>
      ${roleMute ? `<p class="im-muted" style="font-size:.88rem;margin:0">已開啟對戲配音！輪到 <strong>${esc(roleMute)}</strong> 時系統會自動靜音並亮起粉紅提示，換你開口唸出該句。</p>` : ''}
    </section>

    <section class="im-panel" aria-labelledby="im-drama-script">
      <div class="im-strand-head">
        <h2 id="im-drama-script">${unlocked ? 'Pass 2 & 3 · 劇本連音透視與潛台詞' : 'Pass 1 · 無字幕盲聽挑戰'}</h2>
        ${unlocked ? `
          <div class="im-actions" style="margin:0">
            <button type="button" class="im-btn sm" data-action="toggle-ui" data-key="dramaJungle" aria-pressed="${showJungle}">🔊 叢林連音</button>
            <button type="button" class="im-btn sm" data-action="toggle-ui" data-key="dramaSubtext" aria-pressed="${showSubtext}">🎭 潛台詞</button>
            <button type="button" class="im-btn sm" data-action="toggle-ui" data-key="dramaZh" aria-pressed="${showZh}">繁中翻譯</button>
          </div>
        ` : ''}
      </div>

      ${!unlocked ? `
        <div class="im-panel-soft">
          <p style="margin:0">先按上方「▶ 播放整場對白」盲聽一遍，再回答下方第 1 題，劇本、叢林連音透視與潛台詞就會自動展開！</p>
          <div class="im-actions" style="margin-bottom:0">
            <button type="button" class="im-btn sm" data-action="toggle-ui" data-key="dramaUnlocked">直接展開劇本（記為閱讀輔助）</button>
          </div>
        </div>
      ` : `
        <div>
          ${scene.turns.map((t, idx) => {
            const isSpeaking = speakingIdx === idx;
            const isMutedCue = isSpeaking && roleMute === t.speaker;
            const shadowed = shadowedSet.has(idx);
            const cls = ['im-turn', isSpeaking ? 'speaking' : '', isMutedCue ? 'muted-cue' : ''].filter(Boolean).join(' ');
            return `
              <article class="${cls}">
                <div class="im-turn-head">
                  <div>
                    <strong>${esc(t.speaker)}</strong>
                    <span class="im-tag" style="margin-left:.35rem">${esc(t.emotion)}</span>
                    ${isMutedCue ? '<span class="im-tag sakura">🎙️ 換你唸這句！</span>' : ''}
                  </div>
                  <div class="im-actions" style="margin:0">
                    <button type="button" class="im-btn sm" data-action="speak-turn" data-id="${esc(scene.id)}" data-idx="${idx}" data-rate="1">🔊 原速</button>
                    <button type="button" class="im-btn sm" data-action="speak-turn" data-id="${esc(scene.id)}" data-idx="${idx}" data-rate="0.78">🐢 慢速</button>
                    <button type="button" class="im-btn sm ${shadowed ? '' : 'asagi'}" data-action="mark-shadow" data-id="${esc(scene.id)}" data-idx="${idx}">${shadowed ? '✓ 已跟讀' : '🎙️ 我跟讀了'}</button>
                  </div>
                </div>
                <p class="im-turn-en" lang="en">${esc(t.en)}</p>
                ${showJungle ? `
                  <div class="im-jungle-line">
                    <strong>Jungle 實際聽感：</strong><span lang="en">${esc(t.jungle)}</span>
                    <div style="font-size:.84rem;margin-top:.2rem">${esc(t.ipa)} · ${esc(t.phonicsTag)}</div>
                  </div>
                ` : ''}
                ${showZh ? `<p class="im-muted" style="margin:.25rem 0">${esc(t.zh)}</p>` : ''}
                ${showSubtext ? `<div class="im-subtext"><strong>潛台詞解碼：</strong>${esc(t.subtextZh)}</div>` : ''}
              </article>
            `;
          }).join('')}
        </div>
      `}
    </section>

    <section class="im-panel" aria-labelledby="im-drama-quiz">
      <h2 id="im-drama-quiz">盲聽張力 &amp; 潛台詞檢測</h2>
      ${scene.questions.map((q, qi) => renderMcqBlock(q, qi, answers[qi], 'answer-drama', scene.id)).join('')}
    </section>

    <section class="im-panel" aria-labelledby="im-drama-phrases">
      <h2 id="im-drama-phrases">劇中必收道地美語神句</h2>
      <div class="im-grid-2">
        ${scene.phrases.map((p, pi) => {
          const cardId = `${scene.id}-p${pi}`;
          const saved = Boolean(state.deck[cardId]);
          return `
            <div class="im-panel-soft" style="margin:0">
              <div class="im-turn-head">
                <strong lang="en">${esc(p.phrase)}</strong>
                <span class="im-tag yamabuki">${esc(p.registerZh)}</span>
              </div>
              <p style="margin:.25rem 0"><strong>${esc(p.meaningZh)}</strong></p>
              <p lang="en" style="font-size:.92rem"><em>“${esc(p.example)}”</em></p>
              <div class="im-actions" style="margin-bottom:0">
                <button type="button" class="im-btn sm" data-action="speak-text" data-text="${esc(p.example)}">🔊 聽例句</button>
                <button type="button" class="im-btn sm ${saved ? '' : 'primary'}" data-action="capture-card" data-card-id="${esc(cardId)}" data-phrase="${esc(p.phrase)}" data-meaning="${esc(p.meaningZh)}" data-context="${esc(p.example)}" data-source="美劇實境" ${saved ? 'disabled' : ''}>${saved ? '✓ 已收錄回想庫' : '+ 收錄進回想庫'}</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

export function renderJungleView(state, ui) {
  const cat = ui.jungleCat || 'all';
  const filtered = cat === 'all' ? JUNGLE_DRILLS : JUNGLE_DRILLS.filter(d => d.category === cat);
  const current = filtered.find(d => d.id === ui.jungleId) || filtered[0];
  const decodedCount = Object.values(state.jungle).filter(x => x?.decoded).length;
  const result = ui.jungleResult && ui.jungleResult.id === current.id ? ui.jungleResult : null;
  const revealed = Boolean(ui.jungleRevealedId === current.id || result);
  const cardId = `jg-${current.id}`;
  const saved = Boolean(state.deck[cardId]);
  const curIdx = filtered.findIndex(d => d.id === current.id);
  const nextItem = filtered[(curIdx + 1) % filtered.length];

  return `
    <span class="im-kicker">Cauldwell &amp; Field 叢林語音解碼室 · 已解碼 ${decodedCount}/${JUNGLE_DRILLS.length}</span>
    <h1>為什麼單字都背過，美劇一開口卻聽不懂？</h1>
    <p class="im-lead">因為教室只教「溫室單字發音（Greenhouse）」，但美國人講話活在「連音叢林（Jungle）」。先聽叢林原速、拼出你聽到的標準英文，再打開音韻透視鏡！</p>

    <div class="im-actions" role="group" aria-label="篩選連音法則類別">
      <button type="button" class="im-btn sm" data-action="jungle-cat" data-cat="all" aria-pressed="${cat === 'all'}">全部（${JUNGLE_DRILLS.length}）</button>
      ${JUNGLE_CATEGORIES.map(c => `<button type="button" class="im-btn sm" data-action="jungle-cat" data-cat="${esc(c.id)}" aria-pressed="${cat === c.id}">${esc(c.label)}</button>`).join('')}
    </div>

    <section class="im-panel" aria-labelledby="im-jg-active">
      <div class="im-turn-head">
        <span class="im-tag akane">${esc(JUNGLE_CATEGORIES.find(c => c.id === current.category)?.label || '')} · 第 ${curIdx + 1}/${filtered.length} 組</span>
        ${state.jungle[current.id]?.decoded ? '<span class="im-tag wakatake">✓ 已解碼通關</span>' : ''}
      </div>
      <h2 id="im-jg-active">盲聽挑戰：這句連音背後是哪幾個標準英文單字？</h2>
      <p class="im-muted">語境提示：${esc(current.tvExample)}</p>
      <div class="im-actions">
        <button type="button" class="im-btn primary" data-action="speak-jungle" data-id="${esc(current.id)}" data-mode="jungle">🔊 叢林原速（1.12x 自然連讀）</button>
        <button type="button" class="im-btn asagi" data-action="speak-jungle" data-id="${esc(current.id)}" data-mode="greenhouse">🌱 溫室慢速（0.76x 逐字對比）</button>
        <button type="button" class="im-btn sm" data-action="reveal-jungle" data-id="${esc(current.id)}">${revealed ? '已展開音韻解剖' : '先看音韻透視'}</button>
      </div>

      <form data-action="check-jungle" data-id="${esc(current.id)}" style="margin-top:.75rem">
        <label for="im-jungle-input" style="font-weight:650;display:block;margin-bottom:.35rem">打下你聽到的完整英文句子（標準寫法或縮寫皆可）：</label>
        <input id="im-jungle-input" class="im-input" type="text" value="${esc(ui.jungleInput || '')}" placeholder="例如：What did you end up telling him?" autocomplete="off">
        <div class="im-actions">
          <button type="submit" class="im-btn primary">核對聽寫結果</button>
          <button type="button" class="im-btn" data-action="pick-jungle" data-id="${esc(nextItem.id)}">下一組連音 →</button>
        </div>
      </form>

      ${result ? `
        <div class="im-feedback ${result.matched ? 'ok' : 'warn'}">
          <strong>${result.matched ? `✓ 解碼成功！（命中率 ${result.score}%）` : `還差一點（命中率 ${result.score}%），看看哪幾個連音字溜掉了：`}</strong>
          <div class="im-diff" aria-label="逐字聽寫比對">
            ${result.tokens.map(t => `<span class="${t.hit ? 'hit' : 'miss'}" lang="en">${esc(t.word)}</span>`).join('')}
          </div>
        </div>
      ` : ''}

      ${revealed ? `
        <div class="im-panel-soft" style="margin-top:.9rem">
          <div class="im-grid-2" style="margin:0">
            <div>
              <span class="im-tag wakatake">🌱 Greenhouse 溫室標準寫法</span>
              <p lang="en" style="font-size:1.12rem;font-weight:700;margin:.35rem 0">${esc(current.greenhouse)}</p>
              <small class="im-muted">${esc(current.ipaGreenhouse)}</small>
            </div>
            <div>
              <span class="im-tag yamabuki">🔊 Jungle 叢林實際聽感</span>
              <p lang="en" style="font-size:1.12rem;font-weight:700;margin:.35rem 0">${esc(current.jungleDisplay)}</p>
              <small class="im-muted">${esc(current.ipaJungle)}</small>
            </div>
          </div>
          <p style="margin:.7rem 0 .25rem"><strong>中文意思：</strong>${esc(current.zh)}</p>
          <p style="margin:.25rem 0"><strong>核心連音法則（<span lang="en">${esc(current.targetChunk)}</span>）：</strong>${esc(current.lawZh)}</p>
          <p class="im-muted" style="margin:.25rem 0"><strong>舌位與節奏秘訣：</strong>${esc(current.mouthTipZh)}</p>
          <div class="im-actions" style="margin-bottom:0">
            <button type="button" class="im-btn sm ${saved ? '' : 'primary'}" data-action="capture-card" data-card-id="${esc(cardId)}" data-phrase="${esc(current.targetChunk)}" data-meaning="${esc(current.lawZh)}" data-context="${esc(current.greenhouse)}" data-source="叢林語音" ${saved ? 'disabled' : ''}>${saved ? '✓ 已收錄回想庫' : '+ 收錄這條連音法則'}</button>
          </div>
        </div>
      ` : ''}
    </section>

    <section class="im-panel" aria-labelledby="im-jg-list">
      <h2 id="im-jg-list">本類別全部連音清單（點選切換）</h2>
      <div class="im-grid-3">
        ${filtered.map(d => {
          const done = Boolean(state.jungle[d.id]?.decoded);
          const isCur = d.id === current.id;
          return `
            <button type="button" class="im-opt ${isCur ? 'is-right' : ''}" data-action="pick-jungle" data-id="${esc(d.id)}">
              <div style="font-weight:700" lang="en">${esc(d.targetChunk)} ${done ? '✓' : ''}</div>
              <small class="im-muted">${esc(d.zh)}</small>
            </button>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

export function renderConnectHub(state, ui) {
  const tab = ui.connectTab === 'registers' ? 'registers' : 'scenarios';
  return `
    <span class="im-kicker">Taguchi 二語語用學 × 真實人際互動與交心交流</span>
    <h1>說出有溫度、有界線、真正能交心的日常美語</h1>
    <p class="im-lead">文法全對不等於聽起來友善或真誠。在分支情境裡即時觀察你的措辭如何改變對方的信任溫度，並用三層語域表擺脫「教科書冷漠腔」。</p>

    <div class="im-actions" role="tablist" aria-label="切換人際互動與語域工坊">
      <button type="button" role="tab" class="im-btn" data-action="connect-tab" data-tab="scenarios" aria-selected="${tab === 'scenarios'}" aria-pressed="${tab === 'scenarios'}">💛 交心對話分支實境（${SOCIAL_SCENARIOS.length} 組）</button>
      <button type="button" role="tab" class="im-btn" data-action="connect-tab" data-tab="registers" aria-selected="${tab === 'registers'}" aria-pressed="${tab === 'registers'}">🎚️ 三層語域轉換工坊（${REGISTER_SHIFTERS.length} 組）</button>
    </div>

    ${tab === 'scenarios' ? `
      <div class="im-grid">
        ${SOCIAL_SCENARIOS.map(sc => {
          const rec = state.connect[sc.id];
          return `
            <a class="im-card-link" href="#connect/${esc(sc.id)}">
              <div class="im-card-meta">
                <span class="im-tag sakura">${esc(sc.tag)}</span>
                <span class="im-tag">${esc(sc.level)}</span>
                ${rec?.completed ? `<span class="im-tag wakatake">✓ 最高信任度 ${rec.bestTrust}%</span>` : ''}
              </div>
              <h3 lang="en">${esc(sc.title)}</h3>
              <p class="im-muted">${esc(sc.settingZh)}</p>
              <small class="im-muted">對話對象：${esc(sc.partner)}（${esc(sc.partnerRoleZh)}）</small>
            </a>
          `;
        }).join('')}
      </div>
    ` : `
      <div>
        ${REGISTER_SHIFTERS.map(reg => {
          const cardId = `reg-${reg.id}`;
          const saved = Boolean(state.deck[cardId]);
          return `
            <article class="im-panel">
              <div class="im-turn-head">
                <h3>${esc(reg.act)}</h3>
                <button type="button" class="im-btn sm ${saved ? '' : 'primary'}" data-action="capture-card" data-card-id="${esc(cardId)}" data-phrase="${esc(reg.heart)}" data-meaning="${esc(reg.act)}" data-context="${esc(reg.whyZh)}" data-source="交心交流" ${saved ? 'disabled' : ''}>${saved ? '✓ 已收錄回想庫' : '+ 收錄交心句'}</button>
              </div>
              <p class="im-muted" style="margin:.15rem 0 .5rem">${esc(reg.situationZh)}</p>
              <div class="im-reg-grid">
                <div class="im-reg-col blunt">
                  <span class="im-tag akane">❌ 教科書／生硬直譯</span>
                  <p lang="en" style="margin:.45rem 0">${esc(reg.textbook)}</p>
                  <button type="button" class="im-btn sm" data-action="speak-text" data-text="${esc(reg.textbook)}">🔊 聽語氣</button>
                </div>
                <div class="im-reg-col warm">
                  <span class="im-tag wakatake">🌿 自然暖心日常</span>
                  <p lang="en" style="margin:.45rem 0">${esc(reg.warm)}</p>
                  <button type="button" class="im-btn sm" data-action="speak-text" data-text="${esc(reg.warm)}">🔊 聽語氣</button>
                </div>
                <div class="im-reg-col heart">
                  <span class="im-tag sakura">💛 高情商／交心交流</span>
                  <p lang="en" style="margin:.45rem 0;font-weight:600">${esc(reg.heart)}</p>
                  <button type="button" class="im-btn sm" data-action="speak-text" data-text="${esc(reg.heart)}">🔊 聽語氣</button>
                </div>
              </div>
              <p class="im-panel-soft" style="margin:.7rem 0 0;font-size:.92rem"><strong>語用關鍵：</strong>${esc(reg.whyZh)}</p>
            </article>
          `;
        }).join('')}
      </div>
    `}
  `;
}

export function renderConnectDetail(sc, state, ui) {
  const sim = ui.sim && ui.sim.id === sc.id ? ui.sim : { id: sc.id, turnIdx: 0, trust: 50, history: [], picked: null, freeSubmitted: false };
  const finished = sim.turnIdx >= sc.turns.length;
  const currentTurn = finished ? null : sc.turns[sim.turnIdx];
  const trustLabel = sim.trust >= 85 ? '深度交心・敞開心扉' : sim.trust >= 65 ? '溫暖互信・自然流動' : sim.trust >= 45 ? '禮貌安全・尚有距離' : '氣氛轉冷・出現防備';

  return `
    <div class="im-actions">
      <a class="im-btn sm" href="#connect">← 返回人際與交心清單</a>
      <span class="im-tag sakura">${esc(sc.tag)}</span>
      <button type="button" class="im-btn sm" data-action="reset-sim" data-id="${esc(sc.id)}">↺ 重玩本情境</button>
    </div>

    <section class="im-panel">
      <h1 lang="en">${esc(sc.title)}</h1>
      <p>${esc(sc.settingZh)}</p>

      <div class="im-meter-wrap" aria-live="polite">
        <div class="im-strand-head">
          <strong>💛 情感溫度與信任計量表（${esc(sc.partner)}）</strong>
          <span><strong>${sim.trust}%</strong> · ${trustLabel}</span>
        </div>
        <div class="im-meter-track" role="progressbar" aria-valuenow="${sim.trust}" aria-valuemin="0" aria-valuemax="100" aria-label="情感信任度">
          <div class="im-meter-fill" style="width:${sim.trust}%"></div>
        </div>
      </div>

      ${sim.history.map((h, i) => `
        <details class="im-panel-soft" ${i === sim.history.length - 1 ? 'open' : ''}>
          <summary>第 ${i + 1} 回合紀錄（信任度 ${h.delta >= 0 ? '+' : ''}${h.delta}%）</summary>
          <p class="im-muted" lang="en" style="margin:.45rem 0 .2rem"><strong>${esc(sc.partner)}:</strong> ${esc(h.partnerLine)}</p>
          <p style="margin:.2rem 0" lang="en"><strong>你說：</strong>${esc(h.choice.text)}</p>
          <div class="im-chat-reply">
            <div class="im-turn-head">
              <strong>${esc(sc.partner)} 的即時反應：</strong>
              <button type="button" class="im-btn sm" data-action="speak-text" data-text="${esc(h.choice.reaction)}">🔊 聽反應</button>
            </div>
            <p lang="en" style="margin:.2rem 0 0">${esc(h.choice.reaction)}</p>
          </div>
          <p style="margin:.4rem 0 0;font-size:.92rem"><strong>語用教練解說：</strong>${esc(h.choice.coachZh)}</p>
        </details>
      `).join('')}

      ${!finished ? `
        <div style="margin-top:1rem">
          <span class="im-tag asagi">第 ${sim.turnIdx + 1} / ${sc.turns.length} 回合</span>
          <div class="im-chat-bubble" style="margin-top:.5rem">
            <div class="im-turn-head">
              <strong>${esc(sc.partner)}（${esc(sc.partnerRoleZh)}）說：</strong>
              <button type="button" class="im-btn sm" data-action="speak-text" data-text="${esc(currentTurn.partnerLine)}">🔊 聽對方語氣</button>
            </div>
            <p lang="en" style="font-size:1.08rem;font-weight:600;color:var(--wa-ink);margin:.3rem 0">${esc(currentTurn.partnerLine)}</p>
            <p class="im-muted" style="margin:.2rem 0 0;font-size:.92rem">${esc(currentTurn.partnerZh)}</p>
          </div>

          <p><strong>本回合溝通目標：</strong>${esc(currentTurn.goalZh)}</p>

          ${!sim.picked ? `
            <div class="im-opt-list" role="group" aria-label="選擇你的英語回應">
              ${orderedChoices(currentTurn.choices, `${sc.id}-${sim.turnIdx}`).map((ch, idx) => `
                <button type="button" class="im-opt" data-action="pick-sim" data-id="${esc(sc.id)}" data-choice-id="${esc(ch.id)}">
                  <strong style="margin-right:.4rem">${String.fromCharCode(65 + idx)}.</strong>
                  <span lang="en">${esc(ch.text)}</span>
                </button>
              `).join('')}
            </div>
          ` : `
            <div class="im-feedback ${sim.picked.tier === 'heart' ? 'ok' : sim.picked.tier === 'blunt' ? 'warn' : ''}">
              <div class="im-turn-head">
                <strong>${sim.picked.tier === 'heart' ? '💛 深度共鳴回應！' : sim.picked.tier === 'warm' ? '🌿 自然親切回應' : '⚠️ 語氣踩雷，溫度下降'}（信任度 ${sim.picked.delta >= 0 ? '+' : ''}${sim.picked.delta}%）</strong>
                <button type="button" class="im-btn sm" data-action="speak-text" data-text="${esc(sim.picked.reaction)}">🔊 聽對方反應</button>
              </div>
              <p lang="en" style="margin:.45rem 0"><strong>${esc(sc.partner)} 回應：</strong>“${esc(sim.picked.reaction)}”</p>
              <p style="margin:.35rem 0">${esc(sim.picked.coachZh)}</p>
              <div class="im-actions" style="margin-bottom:0">
                <button type="button" class="im-btn primary" data-action="next-sim-turn" data-id="${esc(sc.id)}">${sim.turnIdx === sc.turns.length - 1 ? '進入閉卷真誠開口挑戰 →' : '進入下一回合 →'}</button>
                <button type="button" class="im-btn sm" data-action="capture-card" data-card-id="${esc(sc.id)}-t${sim.turnIdx}" data-phrase="${esc(currentTurn.choices[0].text)}" data-meaning="${esc(currentTurn.goalZh)}" data-context="${esc(currentTurn.choices[0].coachZh)}" data-source="交心交流" ${state.deck[`${sc.id}-t${sim.turnIdx}`] ? 'disabled' : ''}>${state.deck[`${sc.id}-t${sim.turnIdx}`] ? '✓ 已收錄高情商回應' : '+ 收錄本回合最佳交心句'}</button>
              </div>
            </div>
          `}
        </div>
      ` : `
        <section class="im-panel-soft" style="margin-top:1rem">
          <h2>對話結案！最終信任度：${sim.trust}%（${trustLabel}）</h2>
          <p><strong>最後一步・閉卷真誠開口：</strong>${esc(sc.freePrompt)}</p>
          <div class="im-actions">
            <button type="button" class="im-btn asagi sm" data-action="voice-dictate" data-target="im-free-connect">🎙️ 語音開口練習</button>
          </div>
          <label for="im-free-connect" class="im-sr">閉卷交心回覆</label>
          <textarea id="im-free-connect" class="im-textarea" placeholder="用你自己的真誠美語說或寫下 2 句話…">${esc(ui.freeConnectDraft || '')}</textarea>
          <div class="im-actions">
            <button type="button" class="im-btn primary" data-action="submit-free-connect" data-id="${esc(sc.id)}">完成開口並核對母語示範 →</button>
          </div>
          ${sim.freeSubmitted ? `
            <div class="im-feedback ok">
              <strong>自然高情商參考說法：</strong>
              <p lang="en" style="margin:.35rem 0">${esc(sc.freeModel)}</p>
              <button type="button" class="im-btn sm" data-action="speak-text" data-text="${esc(sc.freeModel)}">🔊 聽語氣並跟讀一次</button>
            </div>
          ` : ''}
        </section>
      `}
    </section>
  `;
}

export function renderRecallView(state, ui, now = Date.now()) {
  const filter = ui.recallFilter || 'due';
  const direction = ui.recallDir === 'zh2en' ? 'zh2en' : 'en2zh';
  const allCards = Object.values(state.deck).sort((a, b) => a.dueAt - b.dueAt);
  const due = dueCards(state, now);
  const list = filter === 'due' ? due : filter === 'all' ? allCards : allCards.filter(c => c.source === filter);
  const current = list[0] || null;
  const revealed = Boolean(ui.recallRevealed && ui.recallCardId === current?.id);

  const sources = [...new Set(allCards.map(c => c.source))];

  return `
    <span class="im-kicker">自適應間隔回想庫 · 閉卷提取強化長期記憶</span>
    <h1>把真實美語語料永久鎖進直覺反應</h1>
    <p class="im-lead">先在心裡或開口說出意思／英文表達，再翻牌核對。依回想流暢度自動排程（1 → 3 → 7 → 14 → 30+ 天）；提前重練不會虛灌間隔。</p>

    <div class="im-actions" role="group" aria-label="篩選回想卡片">
      <button type="button" class="im-btn sm" data-action="recall-filter" data-filter="due" aria-pressed="${filter === 'due'}">到期優先（${due.length}）</button>
      <button type="button" class="im-btn sm" data-action="recall-filter" data-filter="all" aria-pressed="${filter === 'all'}">全部語料（${allCards.length}）</button>
      ${sources.map(src => `<button type="button" class="im-btn sm" data-action="recall-filter" data-filter="${esc(src)}" aria-pressed="${filter === src}">${esc(src)}</button>`).join('')}
    </div>

    <div class="im-actions" role="group" aria-label="回想方向">
      <span class="im-muted" style="font-size:.88rem"><strong>提取方向：</strong></span>
      <button type="button" class="im-btn sm" data-action="recall-dir" data-dir="en2zh" aria-pressed="${direction === 'en2zh'}">英 → 中語境理解</button>
      <button type="button" class="im-btn sm" data-action="recall-dir" data-dir="zh2en" aria-pressed="${direction === 'zh2en'}">中 → 英主動輸出（更強記憶！）</button>
    </div>

    ${ui.recallToast ? `<div class="im-feedback ok" style="margin-bottom:1rem">${esc(ui.recallToast)}</div>` : ''}

    ${!current ? `
      <section class="im-panel">
        <h2>今日到期語料已全數回想完成！</h2>
        <p class="im-muted">太棒了！你可以切換到「全部語料」提前練習，或去美語新聞、雜誌、美劇與交心實境一鍵收藏更多道地表達。</p>
        <div class="im-actions">
          <button type="button" class="im-btn" data-action="recall-filter" data-filter="all">瀏覽全部 ${allCards.length} 張語料</button>
          <a class="im-btn primary" href="#drama">去美劇實境收藏新語料 →</a>
        </div>
      </section>
    ` : `
      <section class="im-recall-card" aria-live="polite">
        <div class="im-turn-head">
          <span class="im-tag wakatake">${esc(current.source)}</span>
          <span class="im-muted" style="font-size:.85rem">已回想 ${current.reps} 次 · 目前間隔 ${current.stability || 0} 天${current.dueAt > now ? '（尚未到期，提前練不延長排程）' : '（已到期）'}</span>
        </div>

        ${direction === 'en2zh' ? `
          <p class="im-recall-phrase" lang="en">${esc(current.phrase)}</p>
          <div class="im-actions">
            <button type="button" class="im-btn sm" data-action="speak-text" data-text="${esc(current.phrase)}">🔊 聽發音</button>
          </div>
          <p class="im-muted">先回想它在真實對話／新聞裡的精準意思與語氣，再點揭曉。</p>
        ` : `
          <p class="im-recall-phrase">${esc(current.meaningZh)}</p>
          <p class="im-muted">閉上眼睛想一想：最道地的美語怎麼說這句？先開口說一遍，再核對！</p>
        `}

        ${!revealed ? `
          <div class="im-actions">
            <button type="button" class="im-btn primary" data-action="reveal-recall" data-id="${esc(current.id)}">揭曉答案與真實例句</button>
          </div>
        ` : `
          <div class="im-panel-soft">
            <p style="margin:0 0 .35rem"><strong lang="en" style="font-size:1.15rem">${esc(current.phrase)}</strong></p>
            <p style="margin:0 0 .4rem">${esc(current.meaningZh)}</p>
            ${current.context ? `<p lang="en" class="im-muted" style="margin:0"><em>${esc(current.context)}</em></p>` : ''}
            <div class="im-actions" style="margin-bottom:0">
              <button type="button" class="im-btn sm" data-action="speak-text" data-text="${esc(current.context || current.phrase)}">🔊 聽完整語境</button>
            </div>
          </div>
          <p style="margin:.75rem 0 .35rem"><strong>剛才不看答案時，你的回想流暢度如何？</strong><small class="im-muted" style="margin-left:.5rem">（鍵盤快捷：空白鍵揭曉 · 1–4 評分）</small></p>
          <div class="im-actions">
            <button type="button" class="im-btn" data-action="rate-recall" data-id="${esc(current.id)}" data-rating="1">1 忘了（明天重來）</button>
            <button type="button" class="im-btn" data-action="rate-recall" data-id="${esc(current.id)}" data-rating="2">2 勉強想起</button>
            <button type="button" class="im-btn primary" data-action="rate-recall" data-id="${esc(current.id)}" data-rating="3">3 順暢回想</button>
            <button type="button" class="im-btn asagi" data-action="rate-recall" data-id="${esc(current.id)}" data-rating="4">4 秒答直覺</button>
          </div>
        `}
      </section>
    `}
  `;
}

function renderMcqBlock(q, qi, chosen, actionName, itemId) {
  const answered = Number.isInteger(chosen);
  const isRight = answered && chosen === q.answer;
  const wrongDetail = answered && !isRight && q.wrong?.[String(chosen)] ? q.wrong[String(chosen)] : '';
  return `
    <div class="im-quiz-card">
      <p style="margin:0 0 .5rem;font-weight:700">Q${qi + 1}. ${esc(q.prompt)}</p>
      <div class="im-opt-list" role="group" aria-label="第 ${qi + 1} 題選項">
        ${q.options.map((opt, oi) => {
          const cls = ['im-opt', answered && oi === q.answer ? 'is-right' : answered && oi === chosen ? 'is-wrong' : ''].filter(Boolean).join(' ');
          return `<button type="button" class="${cls}" data-action="${esc(actionName)}" data-id="${esc(itemId)}" data-q="${qi}" data-opt="${oi}" ${answered ? 'disabled' : ''}><strong>${String.fromCharCode(65 + oi)}.</strong> ${esc(opt)}</button>`;
        }).join('')}
      </div>
      ${answered ? `
        <div class="im-feedback ${isRight ? 'ok' : 'warn'}" role="status">
          <strong>${isRight ? '✓ 答對！' : '✕ 差一點，來看看關鍵差異：'}</strong>
          ${wrongDetail ? `<p style="margin:.3rem 0"><strong>你選的選項盲點：</strong>${esc(wrongDetail)}</p>` : ''}
          <p style="margin:.3rem 0 0"><strong>正解依據：</strong>${esc(q.why)}</p>
        </div>
      ` : ''}
    </div>
  `;
}
