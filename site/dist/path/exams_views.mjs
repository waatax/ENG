// 全路徑 19 考制全景頁（#exams）、8 階段學習資料方案頁（#materials）、
// 階段核心突破微課與中式英文診所（stageClinicSection）及單元深度加值（unitBoosterSection）。
import { STAGES, STAGE_BY_ID, SKILLS } from './stages.mjs';
import {
  ATLAS_CHECKED_AT, EXAM_AXES, GOAL_TRACKS, EXAM_ATLAS, EXAM_BY_ID,
  EXAM_SAMPLERS, EXAM_MYTHS, BEYOND_EXAMS_CHECKLIST, NATIVE_REASONING_PLAYBOOK
} from './exams_data.mjs';
import {
  FOUR_STRANDS, BUDGET_TIERS, BLUEPRINT_GOALS, STAGE_MATERIALS, STAGE_MAT_BY_ID,
  AMERICAN_WRITING_LADDER, AMERICAN_SPEECH_LADDER, EXAM_PREP_KITS, TRAINING_PLAYBOOKS, generateStudyBlueprint
} from './materials_data.mjs';
import { STAGE_CLINICS } from './stage_clinics.mjs';
import { emptyClinic } from './clinic_state.mjs';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const multiline = s => esc(s).replace(/\n/g, '<br>');
const hash = s => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
const isLatin = s => !/[\u3400-\u9fff]/.test(s) && /[A-Za-z]/.test(s);

export function samplerOrder(item) {
  const a = item.o.map((_, i) => i);
  let h = hash((item.id || '') + item.q + item.o[0]);
  for (let i = a.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 13), 1540483477) >>> 0;
    const j = (h >>> 8) % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function isSamplerCorrect(item, pick) {
  if (item.select === 2) {
    return Array.isArray(pick) && pick.length === 2 && pick.includes(0) && pick.includes(1);
  }
  return pick === 0;
}

const SKILL_NAMES = ['聽', '說', '讀', '寫'];
const EVIDENCE_META = {
  official: { cls: 'ev-official', label: '官方 CEFR 對照' },
  estimate: { cls: 'ev-estimate', label: '本站教學估計' },
  none: { cls: 'ev-none', label: '無 CEFR 對照（母語推理）' }
};
const TIER_LABEL = { free: '免費', core: '經典書', pro: '進階加速' };

const skillPills = skills => `<span class="mp-skills" aria-label="測驗能力：${skills.map((v, i) => `${SKILL_NAMES[i]}${v ? '有考' : '不考'}`).join('、')}">${skills.map((v, i) => `<i class="${v ? 'on' : 'off'}">${SKILL_NAMES[i]}${v ? '✓' : '—'}</i>`).join('')}</span>`;

function diagnosticQuestion(q, attrName, attrVal, picked) {
  const done = picked != null;
  const ok = picked === 0;
  const wrongNote = done && !ok && q.wrong?.[picked]
    ? `<p class="mp-wrong-note"><strong>你選的「${esc(q.o[picked])}」錯在哪裡：</strong>${esc(q.wrong[picked])}</p>`
    : '';
  return `<fieldset class="mp-q mp-diag-q">
    <legend>${esc(q.q)}</legend>
    ${samplerOrder(q).map(i => {
      const cls = !done ? '' : (i === 0 ? 'ok' : i === picked ? 'no' : '');
      const mark = done ? (i === 0 ? '<b lang="zh-Hant">正解</b>' : i === picked ? '<b lang="zh-Hant">你的答案</b>' : '') : '';
      return `<button type="button" class="mp-opt ${cls}" data-${attrName}="${esc(attrVal)}" data-i="${i}" ${done ? 'disabled' : ''} aria-pressed="${i === picked}"${isLatin(q.o[i]) ? ' lang="en"' : ''}><span>${esc(q.o[i])}</span>${mark}</button>`;
    }).join('')}
    ${done ? `<div class="mp-sampler-fb ${ok ? 'good' : 'bad'}" role="status" tabindex="-1">
      <p><strong>${ok ? '✓ 答對了！你已掌握這項遷移考點。' : '還差一點，看看底層語言規則：'}</strong></p>
      ${wrongNote}
      <p><strong>正解關鍵：</strong>${esc(q.why)}</p>
    </div>` : ''}
  </fieldset>`;
}

export function unitBoosterSection(unitId, booster, clinic = emptyClinic()) {
  if (!booster) return '';
  const rec = clinic?.unitChecks?.[unitId];
  const picked = rec ? rec.pick : null;
  return `<section class="mp-booster-box" aria-labelledby="mp-booster-title">
    <div class="mp-booster-head">
      <span class="mp-tag">單元深度加值</span>
      <h2 id="mp-booster-title">語用微講堂・自然美語升級與遷移檢核</h2>
    </div>
    <p>${esc(booster.note)}</p>
    <div class="mp-upgrade-card">
      <div class="mp-upgrade-row bad"><span class="mp-mark-bad">生硬／中式直譯</span><p lang="en">${esc(booster.upgrade.stiff)}</p></div>
      <div class="mp-upgrade-row good">
        <span class="mp-mark-ok">自然美語升級</span>
        <div class="mp-upgrade-play">
          <button type="button" class="mp-play" data-play-upgrade="${esc(unitId)}" aria-label="播放自然美語升級句">▶</button>
          <p lang="en">${esc(booster.upgrade.natural)}</p>
        </div>
      </div>
      <p class="mp-fine">${esc(booster.upgrade.why)}</p>
    </div>
    <div class="mp-bonus-chunk">
      <button type="button" class="mp-play" data-play-bonus="${esc(unitId)}" aria-label="播放額外母語語塊">▶</button>
      <div><span class="mp-tag">額外母語語塊</span><strong lang="en">${esc(booster.bonusChunk[0])}</strong><small>${esc(booster.bonusChunk[1])}</small></div>
    </div>
    <h3>情境遷移小檢核（測測看換成新場景還會不會用）</h3>
    ${diagnosticQuestion(booster.check, 'unit-pick', unitId, picked)}
  </section>`;
}

export function stageClinicSection(stageId, clinic = emptyClinic()) {
  const c = STAGE_CLINICS[stageId];
  if (!c) return '';
  const doneCount = c.checks.filter(q => clinic?.stageChecks?.[q.id]).length;
  return `<section class="mp-clinic-box" aria-labelledby="mp-clinic-title">
    <div class="mp-row">
      <div><span class="mp-tag">階段核心微課 × 中式英文診所</span><h2 id="mp-clinic-title">${esc(c.title)}</h2></div>
      <span class="mp-fine">診斷題完成 ${doneCount}/${c.checks.length}</span>
    </div>
    <p><strong>為什麼多數學習者卡在這階：</strong>${esc(c.bottleneck)}</p>
    <h3>突破本階三大槓桿</h3>
    <ol class="mp-30days">${c.levers.map(l => `<li>${esc(l)}</li>`).join('')}</ol>
    <h3>華語母語者高頻「中式英文 ⇄ 自然美語」對照（點 ▶ 聽自然說法）</h3>
    <ul class="mp-l1-list">${c.l1Fixes.map((f, idx) => `<li class="mp-l1-item">
      <div class="mp-l1-pair">
        <div class="mp-l1-bad"><span class="mp-mark-bad">✕ 常見直譯</span><span lang="en">${esc(f.bad)}</span></div>
        <div class="mp-l1-good"><button type="button" class="mp-play" data-play-l1="${esc(stageId)}:${idx}" aria-label="播放第 ${idx + 1} 組自然美語">▶</button><div><span class="mp-mark-ok">✓ 自然美語</span><strong lang="en">${esc(f.good)}</strong></div></div>
      </div>
      <p class="mp-fine">${esc(f.why)}</p>
    </li>`).join('')}</ul>
    <p class="mp-status" id="mp-clinic-audio" role="status"></p>
    <h3>本階段綜合診斷挑戰（2 題・逐選項錯因解剖）</h3>
    ${c.checks.map(q => diagnosticQuestion(q, 'clinic-pick', q.id, clinic?.stageChecks?.[q.id]?.pick ?? null)).join('')}
  </section>`;
}

export function stageExamPreview(stageId) {
  const mat = STAGE_MAT_BY_ID.get(stageId);
  if (!mat) return '';
  const exams = mat.exams.map(id => EXAM_BY_ID.get(id)).filter(Boolean);
  return `<section class="mp-stage-extra">
    <div class="mp-row"><h2>本階段對應考試與學習資料方案</h2><a href="#materials">開啟完整資料與個人方案 →</a></div>
    <p class="mp-fine">${esc(mat.corePrinciple)} ${esc(mat.strandNote)}</p>
    ${exams.length ? `<div class="mp-chip-list" aria-label="本階段對應檢定">${exams.map(e => `<a class="mp-chip" href="#exams"><strong>${esc(e.short)}</strong><small>${esc(e.cefr)}</small></a>`).join('')}</div>` : ''}
    <ul class="mp-res-mini">${mat.resources.slice(0, 4).map(r => `<li><span class="mp-tag tier-${r.tier}">${TIER_LABEL[r.tier]}</span><div><strong>${SKILLS[r.skill] || r.skill}｜${esc(r.name)}</strong><small>${esc(r.how)}</small></div></li>`).join('')}</ul>
    <p class="mp-actions-row"><a class="mp-btn ghost" href="#exams">看全部 19 項考試全景</a><a class="mp-btn ghost" href="#materials">產生我的專屬學習方案</a></p>
  </section>`;
}

function renderSamplerCard(item, ans, pending) {
  const done = ans != null;
  const ok = done && isSamplerCorrect(item, ans);
  const picks = item.select === 2 ? (done ? ans : (pending || [])) : (done ? [ans] : []);
  const wrongNotes = done && !ok
    ? picks.filter(i => item.wrong[i]).map(i => `<p class="mp-wrong-note"><strong>你選的「${esc(item.o[i])}」：</strong>${esc(item.wrong[i])}</p>`).join('')
    : '';
  const correctList = item.select === 2 ? [0, 1] : [0];
  return `<article class="mp-sampler-card" data-sampler-id="${esc(item.id)}">
    <div class="mp-sampler-head"><span class="mp-tag">${esc(item.tag)}</span>${item.select === 2 ? '<small>選出 2 個同義正解</small>' : '<small>單選 1 題體驗</small>'}</div>
    <div class="mp-sampler-passage" lang="en">${multiline(item.passage)}</div>
    <p class="mp-sampler-q"><strong>${esc(item.q)}</strong></p>
    <div class="mp-sampler-opts" role="group" aria-label="${esc(item.tag)}選項">
      ${samplerOrder(item).map(i => {
        const isAns = correctList.includes(i);
        const picked = picks.includes(i);
        const cls = !done ? (picked ? 'sel' : '') : (isAns ? 'ok' : picked ? 'no' : '');
        const mark = done ? (isAns ? '<b lang="zh-Hant">正解</b>' : picked ? '<b lang="zh-Hant">你的答案</b>' : '') : '';
        return `<button type="button" class="mp-opt ${cls}" data-smp-pick="${esc(item.id)}" data-i="${i}" ${done ? 'disabled' : ''} aria-pressed="${picked}"><span>${esc(item.o[i])}</span>${mark}</button>`;
      }).join('')}
    </div>
    ${!done && item.select === 2 ? `<p><button type="button" class="mp-btn" data-smp-submit="${esc(item.id)}" ${picks.length === 2 ? '' : 'disabled'}>核對兩個答案（已選 ${picks.length}/2）</button></p>` : ''}
    ${done ? `<div class="mp-sampler-fb ${ok ? 'good' : 'bad'}" role="status" tabindex="-1">
      <p><strong>${ok ? '✓ 答對了！這正是此考試的核心解題邏輯。' : '還差一點，看看這個考試真正的考點：'}</strong></p>
      ${wrongNotes}
      <p><strong>正解關鍵：</strong>${esc(item.why)}</p>
      <p class="mp-fine"><strong>破題心法：</strong>${esc(item.cue)}</p>
    </div>` : ''}
  </article>`;
}

export function examsView(ui = {}, clinic = emptyClinic()) {
  const trackId = GOAL_TRACKS.some(t => t.id === ui.track) ? ui.track : 'all';
  const axisId = EXAM_AXES.some(a => a.id === ui.axis) ? ui.axis : 'all';
  const track = GOAL_TRACKS.find(t => t.id === trackId);
  const mustSet = new Set(track.must);
  const optSet = new Set(track.optional);

  const visibleExams = EXAM_ATLAS.filter(e => {
    if (axisId !== 'all' && e.axis !== axisId) return false;
    if (trackId === 'all') return true;
    return mustSet.has(e.id) || optSet.has(e.id);
  });

  const samplerIdx = Number.isInteger(ui.samplerIdx) && ui.samplerIdx >= 0 && ui.samplerIdx < EXAM_SAMPLERS.length ? ui.samplerIdx : 0;
  const activeSampler = EXAM_SAMPLERS[samplerIdx];
  const savedAnswers = Object.fromEntries(Object.entries(clinic?.samplers || {}).map(([k, v]) => [k, v.pick]));
  const answers = { ...savedAnswers, ...(ui.smpAns || {}) };
  const pending = ui.smpPend || {};
  const solvedCount = Object.keys(answers).length;
  const rightCount = EXAM_SAMPLERS.filter(s => answers[s.id] != null && isSamplerCorrect(s, answers[s.id])).length;

  return `<section class="mp-hero">
    <p class="mp-stage-tag">從零到美語／英語母語級・全路徑考試全景圖（${ATLAS_CHECKED_AT} 查核）</p>
    <h1>所有該認識的英美考試，一張地圖看懂</h1>
    <p>想從小白走到受過高等教育的美語母語聽說讀寫水準，關鍵不是考完 19 張證照，而是分清楚<strong>「語言四技認證」</strong>與<strong>「美語母語推理（SAT・ACT・AP・GRE・GMAT・LSAT）」</strong>兩條軸線——先過四技門檻，再進母語推理，最後跨入真實語用。</p>
    <div class="mp-actions-row">
      <a class="mp-btn" href="#materials">配對我的專屬學習資料方案 →</a>
      <a class="mp-btn ghost" href="../#benchmark">進入 7 考制四卷快篩與週計畫</a>
    </div>
  </section>

  <section aria-labelledby="ex-axes-title">
    <h2 id="ex-axes-title">核心觀念：三條能力軸線，缺一不可</h2>
    <div class="mp-grid-3">${EXAM_AXES.map(a => `<article class="mp-info-card">
      <span class="mp-tag">${esc(a.short)}</span>
      <h3>${esc(a.name)}</h3>
      <p>${esc(a.tagline)}</p>
      <p class="mp-fine">${esc(a.note)}</p>
    </article>`).join('')}</div>
  </section>

  <section aria-labelledby="ex-track-title">
    <div class="mp-row"><h2 id="ex-track-title">先選你的真實目標：看哪些必考、哪些直接跳過</h2></div>
    <div class="mp-filter-bar" role="group" aria-label="目標路線篩選">${GOAL_TRACKS.map(t => `<button type="button" class="mp-pill-btn" data-ex-track="${t.id}" aria-pressed="${t.id === trackId}">${esc(t.label)}</button>`).join('')}</div>
    <div class="mp-track-box">
      <p><strong>適合對象：</strong>${esc(track.who)}</p>
      <p>${esc(track.summary)}</p>
      <p class="mp-fine"><strong>不必浪費時間的考試：</strong>${esc(track.skipNote)}</p>
    </div>
    <div class="mp-filter-bar secondary" role="group" aria-label="能力軸線篩選">
      <button type="button" class="mp-pill-btn" data-ex-axis="all" aria-pressed="${axisId === 'all'}">全部軸線（${visibleExams.length}）</button>
      ${EXAM_AXES.map(a => `<button type="button" class="mp-pill-btn" data-ex-axis="${a.id}" aria-pressed="${axisId === a.id}">${esc(a.short)}</button>`).join('')}
    </div>
  </section>

  <section aria-labelledby="ex-matrix-title">
    <h2 id="ex-matrix-title">從 Pre-A1 到近母語：19 考制全景與盲點對照</h2>
    <p class="mp-fine">每張卡片清楚標示「有沒有考聽、說、讀、寫」以及「官方 CEFR 依據」，避免考完高分紙筆卻留下啞巴英文短板。</p>
    <div class="mp-exam-grid">${visibleExams.map(e => {
      const ev = EVIDENCE_META[e.evidence];
      const st = STAGE_BY_ID.get(e.stage);
      const roleBadge = trackId === 'all' ? '' : mustSet.has(e.id) ? '<span class="mp-role must">本路線核心</span>' : '<span class="mp-role opt">階段選考</span>';
      return `<article class="mp-exam-card axis-${e.axis}">
        <div class="mp-exam-top">
          <div>
            <span class="mp-tag">${esc(st ? `第 ${st.n} 階段 ${st.cefr}` : e.stage)}</span>
            <span class="mp-tag ${ev.cls}">${esc(ev.label)}</span>
            ${roleBadge}
          </div>
          ${skillPills(e.skills)}
        </div>
        <h3>${esc(e.short)}</h3>
        <p class="mp-exam-sub">${esc(e.name)}・${esc(e.region)}・${esc(e.cefr)}</p>
        <dl class="mp-exam-dl">
          <div><dt>最新結構</dt><dd>${esc(e.format)}</dd></div>
          <div><dt>計分與對照</dt><dd>${esc(e.scoring)}</dd></div>
          <div><dt>為何經歷它</dt><dd>${esc(e.whyTake)}</dd></div>
          <div><dt>測驗盲點</dt><dd>${esc(e.blindSpot)}</dd></div>
        </dl>
        <div class="mp-exam-links">
          <a class="mp-btn ghost" href="${esc(e.siteHref)}">${esc(e.siteLabel)}</a>
          <a class="mp-ext-link" href="${esc(e.officialUrl)}" target="_blank" rel="noopener noreferrer">${esc(e.officialLabel)} ↗</a>
        </div>
      </article>`;
    }).join('')}</div>
  </section>

  <section class="mp-playbook-sec" aria-labelledby="ex-playbook-title">
    <h2 id="ex-playbook-title">美語母語四大推理考（SAT・GRE・GMAT・LSAT）Step-0 共通解題心法課</h2>
    <p>${esc(NATIVE_REASONING_PLAYBOOK.intro)}</p>
    <div class="mp-grid-2">${NATIVE_REASONING_PLAYBOOK.steps.map(st => `<article class="mp-info-card">
      <div class="mp-res-head"><span class="mp-tag">Step ${esc(st.n)}</span><span class="mp-fine">${esc(st.sharedBy)}</span></div>
      <h3>${esc(st.title)}</h3>
      <p>${esc(st.teach)}</p>
      <p class="mp-fine">${esc(st.example)}</p>
    </article>`).join('')}</div>
    <h3>四大美語母語考一表對照與建議攻克順序</h3>
    <div class="mp-scroll"><table class="mp-table">
      <thead><tr><th scope="col">考試</th><th scope="col">詞彙要求</th><th scope="col">文章長度</th><th scope="col">核心考點</th><th scope="col">建議順序</th></tr></thead>
      <tbody>${NATIVE_REASONING_PLAYBOOK.compare.map(r => `<tr><th scope="row">${esc(r.exam)}</th><td>${esc(r.vocab)}</td><td>${esc(r.textLen)}</td><td>${esc(r.coreFocus)}</td><td>${esc(r.order)}</td></tr>`).join('')}</tbody>
    </table></div>
  </section>

  <section class="mp-sampler-sec" aria-labelledby="ex-sampler-title">
    <div class="mp-row">
      <h2 id="ex-sampler-title">16 考制 1 題秒懂體驗：從國中會考、學測、多益一路體驗到 SAT・GRE・GMAT・LSAT・OPI</h2>
      <span class="mp-fine">已體驗 ${solvedCount} / ${EXAM_SAMPLERS.length} 題（答對 ${rightCount} 題・全原創體驗不換算分數）</span>
    </div>
    <div class="mp-filter-bar" role="tablist" aria-label="切換體驗考題">${EXAM_SAMPLERS.map((s, idx) => `<button type="button" role="tab" class="mp-pill-btn" data-smp-tab="${idx}" aria-selected="${idx === samplerIdx}">${answers[s.id] != null ? '✓ ' : ''}${esc(s.tag.split('・')[0])}</button>`).join('')}</div>
    ${renderSamplerCard(activeSampler, answers[activeSampler.id], pending[activeSampler.id])}
  </section>

  <section aria-labelledby="ex-beyond-title">
    <h2 id="ex-beyond-title">考試之後：跨入「母語級聽說讀寫」的最後一哩</h2>
    <p>CEFR 官方明確指出，即便考過 C2 也不代表母語者。所有筆試都測不到下面四項真實能力，必須在 C1–C2 期間與之後同步鍛鍊：</p>
    <div class="mp-grid-2">${BEYOND_EXAMS_CHECKLIST.map(b => `<article class="mp-info-card">
      <h3><span class="mp-tag">${esc(b.skill)}</span> ${esc(b.title)}</h3>
      <p>${esc(b.detail)}</p>
      <p><a href="${esc(b.href)}">前往對應實戰館 →</a></p>
    </article>`).join('')}</div>
  </section>

  <section aria-labelledby="ex-myths-title">
    <h2 id="ex-myths-title">五大備考致命迷思與避坑指南</h2>
    <div class="mp-myths">${EXAM_MYTHS.map(m => `<details class="mp-model"><summary>${esc(m.myth)}</summary><p>${esc(m.truth)}</p></details>`).join('')}</div>
  </section>`;
}

export function materialsView(state, ui = {}, clinic = emptyClinic()) {
  const bpStage = STAGE_BY_ID.has(ui.bpStage) ? ui.bpStage : (state.stage || 's1');
  const bpGoal = BLUEPRINT_GOALS.some(g => g.id === ui.bpGoal) ? ui.bpGoal : 'native_c2';
  const bpBudget = BUDGET_TIERS.some(b => b.id === ui.bpBudget) ? ui.bpBudget : 'core';
  const bpMinutes = [30, 60, 90, 120].includes(Number(ui.bpMinutes)) ? Number(ui.bpMinutes) : (state.minutes >= 30 ? state.minutes : 60);
  const matSkill = ['all', 'listen', 'speak', 'read', 'write', 'vocab'].includes(ui.matSkill) ? ui.matSkill : 'all';
  const bp = generateStudyBlueprint({ stage: bpStage, goal: bpGoal, budget: bpBudget, minutes: bpMinutes });
  const checkedSet = new Set(clinic?.resources || []);
  const skillFilters = [['all', '全部技能'], ['listen', '聽力'], ['speak', '口說'], ['read', '閱讀'], ['write', '寫作'], ['vocab', '字彙與搭配']];

  return `<section class="mp-hero">
    <p class="mp-stage-tag">零基礎到母語聽說讀寫・62 項嚴選資料 × 六大實證訓練 SOP</p>
    <h1>每個階段讀什麼、聽什麼、怎麼練，直接配好</h1>
    <p>結合 Paul Nation <strong>四股平衡（Four Strands）</strong>、可理解大量輸入與 2026 官方免費資源，依你的起點、目標與預算產生專屬可執行課表，並可勾選追蹤已啟用的教材。</p>
  </section>

  <section class="mp-bp-box" aria-labelledby="mat-bp-title">
    <h2 id="mat-bp-title">個人化學習與考試方案產生器</h2>
    <div class="mp-bp-controls">
      <label>目前起點
        <select data-bp-field="bpStage">${STAGES.map(x => `<option value="${x.id}"${x.id === bpStage ? ' selected' : ''}>第 ${x.n} 階段 ${esc(x.cefr)}・${esc(x.name)}</option>`).join('')}</select>
      </label>
      <label>最終目標
        <select data-bp-field="bpGoal">${BLUEPRINT_GOALS.map(g => `<option value="${g.id}"${g.id === bpGoal ? ' selected' : ''}>${esc(g.label)}</option>`).join('')}</select>
      </label>
      <label>預算層級
        <select data-bp-field="bpBudget">${BUDGET_TIERS.map(b => `<option value="${b.id}"${b.id === bpBudget ? ' selected' : ''}>${esc(b.label)}</option>`).join('')}</select>
      </label>
      <label>每日投入時間
        <select data-bp-field="bpMinutes">${[30, 60, 90, 120].map(m => `<option value="${m}"${m === bpMinutes ? ' selected' : ''}>每天 ${m} 分鐘</option>`).join('')}</select>
      </label>
    </div>
    <p class="mp-fine">${esc(bp.budgetObj.note)}</p>

    <div class="mp-bp-summary">
      <h3>每天 ${bp.minutes} 分鐘的四股配速（Paul Nation Four Strands）</h3>
      <div class="mp-strands">${bp.dailySplit.map(x => `<div class="mp-strand">
        <div class="mp-strand-top"><strong>${esc(x.name)}</strong><b>${x.min} 分</b></div>
        <small>${esc(x.desc)}</small>
      </div>`).join('')}</div>

      <h3>你的目標考試組合</h3>
      <p><strong>核心里程碑：</strong>${bp.mustExams.map(e => `<a class="mp-inline-chip" href="#exams">${esc(e.short)}（${esc(e.cefr)}）</a>`).join(' ')}</p>
      <p class="mp-fine"><strong>階段選考：</strong>${bp.optExams.slice(0, 6).map(e => esc(e.short)).join('、')}。${esc(bp.track.skipNote)}</p>

      <h3>前 30 天立刻開練步驟</h3>
      <ol class="mp-30days">${bp.first30Days.map(step => `<li>${esc(step)}</li>`).join('')}</ol>

      <div class="mp-actions-row">
        <a class="mp-btn" href="#stage/${bp.startStage.id}">立即進入第 ${bp.startStage.n} 階段（${esc(bp.startStage.cefr)}）開練 →</a>
        <button type="button" class="mp-btn ghost" data-copy-blueprint>複製我的 30 天與資料方案</button>
      </div>
      <p class="mp-status" id="mp-copy-status" role="status">${esc(ui.copyNote || '')}</p>
    </div>
  </section>

  <section aria-labelledby="mat-stages-title">
    <div class="mp-row">
      <h2 id="mat-stages-title">從 ${esc(bp.startStage.cefr)} 到 ${esc(bp.stagePlans.at(-1).stage.cefr)}：逐階段推薦學習資料（${esc(bp.budgetObj.label)}）</h2>
      <span class="mp-fine">已勾選啟用 ${checkedSet.size} 項資料</span>
    </div>
    <p class="mp-fine">按技能篩選下方資料，並勾選你已經開始用的資源，進度會保存在這台裝置並納入全站備份。</p>
    <div class="mp-filter-bar" role="group" aria-label="按技能篩選學習資料">${skillFilters.map(([id, label]) => `<button type="button" class="mp-pill-btn" data-mat-skill="${id}" aria-pressed="${id === matSkill}">${esc(label)}</button>`).join('')}</div>
    <div class="mp-stage-plans">${bp.stagePlans.map((sp, idx) => {
      const matRaw = STAGE_MAT_BY_ID.get(sp.stage.id).resources;
      const filtered = sp.resources.filter(r => matSkill === 'all' || r.skill === matSkill);
      return `<details class="mp-stage-plan" ${idx === 0 ? 'open' : ''}>
      <summary>
        <span><strong>第 ${sp.stage.n} 階段 ${esc(sp.stage.cefr)}・${esc(sp.stage.name)}</strong><small>目標約 ${sp.stage.words.toLocaleString()} 詞族・閱讀 ${(sp.stage.volume.words / 1000).toLocaleString()}k 字・聆聽 ${sp.stage.volume.hours} 小時</small></span>
        <span class="mp-road-p">${filtered.length} 項資料</span>
      </summary>
      <div class="mp-stage-plan-body">
        <p><strong>本階核心原則：</strong>${esc(sp.corePrinciple)}</p>
        <p class="mp-fine">${esc(sp.strandNote)}</p>
        ${sp.exams.length ? `<p class="mp-fine"><strong>本階可對標考試：</strong>${sp.exams.map(e => esc(e.short)).join('、')}</p>` : ''}
        ${filtered.length ? `<ul class="mp-res-list">${filtered.map(r => {
          const origIdx = matRaw.indexOf(r);
          const key = `${sp.stage.id}:${origIdx >= 0 ? origIdx : 0}`;
          const isChecked = checkedSet.has(key);
          return `<li class="${isChecked ? 'is-checked' : ''}">
          <div class="mp-res-top">
            <div class="mp-res-head">
              <span class="mp-tag">${SKILLS[r.skill] || r.skill}</span>
              <span class="mp-tag tier-${r.tier}">${TIER_LABEL[r.tier]}</span>
              <span class="mp-fine">${esc(r.accent)}</span>
            </div>
            <label class="mp-res-check"><input type="checkbox" data-res-toggle="${esc(key)}" ${isChecked ? 'checked' : ''}><span>${isChecked ? '使用中' : '加入書單'}</span></label>
          </div>
          <strong>${esc(r.name)}</strong>
          <p>${esc(r.how)}</p>
          <div class="mp-res-links">
            ${r.siteHref ? `<a href="${esc(r.siteHref)}">站內搭配：${esc(r.siteLabel)} →</a>` : ''}
            ${r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">前往外部資源 ↗</a>` : ''}
          </div>
        </li>`;
        }).join('')}</ul>` : '<p class="mp-fine">本階段在目前篩選條件下沒有對應項目，可切換「全部技能」或調整預算層級。</p>'}
      </div>
    </details>`;
    }).join('')}</div>
  </section>

  <section aria-labelledby="mat-sop-title">
    <h2 id="mat-sop-title">六大二語習得實證訓練法 SOP（把資料真正練成聽說讀寫實力）</h2>
    <p class="mp-fine">好教材如果只是被動「看過、聽過」，三週後幾乎留不住。照這六套步驟操作，輸入才會轉成脫口而出的實力：</p>
    <div class="mp-grid-2">${TRAINING_PLAYBOOKS.map(pb => `<article class="mp-info-card">
      <div class="mp-res-head"><span class="mp-tag">${esc(pb.badge)}</span><span class="mp-fine">${SKILLS[pb.skill] || pb.skill}</span></div>
      <h3>${esc(pb.title)}</h3>
      <p class="mp-fine">${esc(pb.who)}</p>
      <ol class="mp-30days">${pb.steps.map(st => `<li>${esc(st)}</li>`).join('')}</ol>
      <p><a href="${esc(pb.siteHref)}">${esc(pb.siteLabel)} →</a></p>
    </article>`).join('')}</div>
  </section>

  <section aria-labelledby="mat-kits-title">
    <h2 id="mat-kits-title">各大考試專屬資料包（官方免費優先＋避坑提醒）</h2>
    <p class="mp-fine">針對你的目標路線優先展開相關考制，其餘考制亦可展開查閱。</p>
    <div class="mp-kits">${EXAM_PREP_KITS.map(k => {
      const open = bp.examKits.some(x => x.id === k.id);
      return `<details class="mp-stage-plan" ${open ? 'open' : ''}>
        <summary><span><strong>${esc(k.name)}</strong><small>建議程度：${esc(k.level)}</small></span><span class="mp-road-p">${open ? '本路線重點' : '點開查閱'}</span></summary>
        <div class="mp-stage-plan-body">
          <h3>官方免費核心資源（最準確）</h3>
          <ul class="mp-bullet">${k.officialFree.map(o => `<li><a href="${esc(o.url)}" target="_blank" rel="noopener noreferrer">${esc(o.label)} ↗</a></li>`).join('')}</ul>
          <h3>精選經典書籍與搭配</h3>
          <ul class="mp-bullet">${k.books.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
          <p class="mp-avoid"><strong>避坑提醒：</strong>${esc(k.avoid)}</p>
          <p><a class="mp-btn ghost" href="${esc(k.siteHref)}">${esc(k.siteLabel)} →</a></p>
        </div>
      </details>`;
    }).join('')}</div>
  </section>

  <section class="mp-two" aria-labelledby="mat-craft-title">
    <div>
      <h2 id="mat-craft-title">美語語音四階修煉（Pre-A1 → 近母語）</h2>
      <ol class="mp-ladder">${AMERICAN_SPEECH_LADDER.map(x => `<li>
        <span class="mp-tag">Step ${x.step}・${esc(x.level)}</span>
        <h3>${esc(x.title)}</h3>
        <p>${esc(x.how)}</p>
        <p class="mp-fine">工具：${esc(x.tools)}</p>
      </li>`).join('')}</ol>
    </div>
    <div>
      <h2>美式經典寫作書單四階（B1 → 近母語）</h2>
      <ol class="mp-ladder">${AMERICAN_WRITING_LADDER.map(x => `<li>
        <span class="mp-tag">Step ${x.step}・${esc(x.level)}</span>
        <h3>${esc(x.book)}</h3>
        <p>${esc(x.focus)}</p>
        ${x.url ? `<p><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">前往免費網站 ↗</a></p>` : ''}
      </li>`).join('')}</ol>
    </div>
  </section>`;
}
