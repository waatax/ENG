// 考試對照頁（#exams）、教材地圖頁（#materials）、階段直譯對照與單元自然說法。
import { STAGES, STAGE_BY_ID, SKILLS } from './stages.mjs';
import { ATLAS_CHECKED_AT, GOAL_TRACKS, EXAM_ATLAS, EXAM_BY_ID, EXAM_SAMPLERS, NATIVE_REASONING_PLAYBOOK } from './exams_data.mjs';
import { STAGE_MAT_BY_ID, TRAINING_PLAYBOOKS } from './materials_data.mjs';
import { STAGE_CLINICS } from './stage_clinics.mjs';
import { UNIT_LINKS } from './links.mjs';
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
const TIER_LABEL = { free: '免費', core: '書籍', pro: '付費' };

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
      <p><strong>${ok ? '✓ 答對了' : '再看一次：'}</strong></p>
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
      <h2 id="mp-booster-title">說得更自然</h2>
    </div>
    ${booster.note ? `<p>${esc(booster.note)}</p>` : ''}
    <div class="mp-upgrade-card">
      <div class="mp-upgrade-row bad"><span class="mp-mark-bad">直譯</span><p lang="en">${esc(booster.upgrade.stiff)}</p></div>
      <div class="mp-upgrade-row good">
        <span class="mp-mark-ok">自然說法</span>
        <div class="mp-upgrade-play">
          <button type="button" class="mp-play" data-play-upgrade="${esc(unitId)}" aria-label="播放自然說法">▶</button>
          <p lang="en">${esc(booster.upgrade.natural)}</p>
        </div>
      </div>
      <p class="mp-fine">${esc(booster.upgrade.why)}</p>
    </div>
    <div class="mp-bonus-chunk">
      <button type="button" class="mp-play" data-play-bonus="${esc(unitId)}" aria-label="播放延伸語塊">▶</button>
      <div><span class="mp-tag">延伸語塊</span><strong lang="en">${esc(booster.bonusChunk[0])}</strong><small>${esc(booster.bonusChunk[1])}</small></div>
    </div>
    <h3>換個情境試試</h3>
    ${diagnosticQuestion(booster.check, 'unit-pick', unitId, picked)}
  </section>`;
}

export function stageClinicSection(stageId, clinic = emptyClinic()) {
  const c = STAGE_CLINICS[stageId];
  if (!c) return '';
  const doneCount = c.checks.filter(q => clinic?.stageChecks?.[q.id]).length;
  return `<section class="mp-clinic-box" aria-labelledby="mp-clinic-title">
    <h2 id="mp-clinic-title">這個階段常見的直譯</h2>
    <ul class="mp-l1-list">${c.l1Fixes.map((f, idx) => `<li class="mp-l1-item">
      <div class="mp-l1-pair">
        <div class="mp-l1-bad"><span class="mp-mark-bad">✕ 直譯</span><span lang="en">${esc(f.bad)}</span></div>
        <div class="mp-l1-good"><button type="button" class="mp-play" data-play-l1="${esc(stageId)}:${idx}" aria-label="播放第 ${idx + 1} 組自然說法">▶</button><div><span class="mp-mark-ok">✓ 自然說法</span><strong lang="en">${esc(f.good)}</strong></div></div>
      </div>
      <p class="mp-fine">${esc(f.why)}</p>
    </li>`).join('')}</ul>
    <p class="mp-status" id="mp-clinic-audio" role="status"></p>
    <h3>試兩題（完成 ${doneCount}/${c.checks.length}）</h3>
    ${c.checks.map(q => diagnosticQuestion(q, 'clinic-pick', q.id, clinic?.stageChecks?.[q.id]?.pick ?? null)).join('')}
  </section>`;
}

// 站外素材清單：階段頁與教材地圖共用，可勾選正在用的項目。
export function resourceList(stageId, clinic = emptyClinic()) {
  const on = new Set(clinic?.resources || []);
  return `<ul class="mp-res-list">${STAGE_MAT_BY_ID.get(stageId).resources.map(r => {
    const key = `${stageId}:${r.n}`, used = on.has(key), name = `${esc(r.name)}`;
    return `<li class="${used ? 'is-checked' : ''}"><div class="mp-res-top"><strong>${SKILLS[r.skill] || '字彙'}｜${r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${name} ↗</a>` : name}</strong><span class="mp-tag tier-${r.tier}">${TIER_LABEL[r.tier]}</span></div><p>${esc(r.how)}</p><label class="mp-res-check"><input type="checkbox" data-res-toggle="${esc(key)}" ${used ? 'checked' : ''}><span>正在用</span></label></li>`;
  }).join('')}</ul>`;
}
export function stageExamLine(stageId) {
  const exams = STAGE_MAT_BY_ID.get(stageId).exams.map(id => EXAM_BY_ID.get(id)).filter(Boolean);
  return `<p class="mp-fine">這個階段可以考慮的考試：${exams.map(e => esc(e.short)).join('、')}。<a href="#exams">看考試對照</a></p>`;
}
export const linkList = id => `<ul class="mp-links">${(UNIT_LINKS[id] || []).map(([h, t, w]) => `<li><a href="../${esc(h)}"><strong>${esc(t)}</strong><small>${esc(w)}</small></a></li>`).join('')}</ul>`;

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
      <p><strong>${ok ? '✓ 答對了' : '再看一次：'}</strong></p>
      ${wrongNotes}
      <p><strong>正解關鍵：</strong>${esc(item.why)}</p>
      <p class="mp-fine"><strong>破題心法：</strong>${esc(item.cue)}</p>
    </div>` : ''}
  </article>`;
}

export function examsView(ui = {}, clinic = emptyClinic()) {
  const trackId = GOAL_TRACKS.some(t => t.id === ui.track) ? ui.track : 'all';
  const track = GOAL_TRACKS.find(t => t.id === trackId);
  const mustSet = new Set(track.must), optSet = new Set(track.optional);
  const visibleExams = EXAM_ATLAS.filter(e => trackId === 'all' || mustSet.has(e.id) || optSet.has(e.id));

  const samplerIdx = Number.isInteger(ui.samplerIdx) && ui.samplerIdx >= 0 && ui.samplerIdx < EXAM_SAMPLERS.length ? ui.samplerIdx : 0;
  const activeSampler = EXAM_SAMPLERS[samplerIdx];
  const savedAnswers = Object.fromEntries(Object.entries(clinic?.samplers || {}).map(([k, v]) => [k, v.pick]));
  const answers = { ...savedAnswers, ...(ui.smpAns || {}) };
  const pending = ui.smpPend || {};
  const solvedCount = Object.keys(answers).length;
  const rightCount = EXAM_SAMPLERS.filter(s => answers[s.id] != null && isSamplerCorrect(s, answers[s.id])).length;

  return `<section class="mp-hero"><h1>考試對照</h1><p>考試是檢查點，不是課程。先選目標，看哪些該考、哪些可以跳過。規格查核日期：${ATLAS_CHECKED_AT}，報名前請以官方公告為準。</p></section>
  <section aria-labelledby="ex-track-title">
    <h2 id="ex-track-title">你的目標</h2>
    <div class="mp-filter-bar" role="group" aria-label="目標路線篩選">${GOAL_TRACKS.map(t => `<button type="button" class="mp-pill-btn" data-ex-track="${t.id}" aria-pressed="${t.id === trackId}">${esc(t.label)}</button>`).join('')}</div>
    <div class="mp-track-box"><p>${esc(track.summary)}</p><p class="mp-fine">${esc(track.skipNote)}</p></div>
  </section>
  <section aria-labelledby="ex-matrix-title">
    <h2 id="ex-matrix-title">${visibleExams.length} 項考試</h2>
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
        <p><strong>測不到的：</strong>${esc(e.blindSpot)}</p>
        <details class="mp-model"><summary>題型與計分</summary><p>${esc(e.format)}</p><p>${esc(e.scoring)}</p></details>
        <div class="mp-exam-links">
          <a class="mp-btn ghost" href="${esc(e.siteHref)}">${esc(e.siteLabel)}</a>
          <a class="mp-ext-link" href="${esc(e.officialUrl)}" target="_blank" rel="noopener noreferrer">${esc(e.officialLabel)} ↗</a>
        </div>
      </article>`;
    }).join('')}</div>
  </section>

  <section aria-labelledby="ex-playbook-title">
    <h2 id="ex-playbook-title">推理題的四個觀念</h2>
    <p>SAT、GRE、GMAT、LSAT 考的是閱讀與論證，不是單字量。先弄懂這四件事，再開始刷題。</p>
    <div class="mp-grid-2">${NATIVE_REASONING_PLAYBOOK.steps.map(st => `<article class="mp-info-card"><h3>${esc(st.title)}</h3><p>${esc(st.teach)}</p><p class="mp-fine">${esc(st.example)}</p></article>`).join('')}</div>
  </section>

  <section class="mp-sampler-sec" aria-labelledby="ex-sampler-title">
    <div class="mp-row">
      <h2 id="ex-sampler-title">題型體驗</h2>
      <span class="mp-fine">做過 ${solvedCount}/${EXAM_SAMPLERS.length} 題，答對 ${rightCount} 題。原創題，不換算分數。會考、統測、學測、多益、SAT、GRE、GMAT 各有 24 題，放在<a href="../#benchmark">考試對標</a>。</span>
    </div>
    <div class="mp-filter-bar" role="tablist" aria-label="切換體驗考題">${EXAM_SAMPLERS.map((s, idx) => `<button type="button" role="tab" class="mp-pill-btn" data-smp-tab="${idx}" aria-selected="${idx === samplerIdx}">${answers[s.id] != null ? '✓ ' : ''}${esc(s.tag.split('・')[0])}</button>`).join('')}</div>
    ${renderSamplerCard(activeSampler, answers[activeSampler.id], pending[activeSampler.id])}
  </section>`;
}

export function materialsView(state, unitOf, clinic = emptyClinic()) {
  const here = state.stage || 's1';
  return `<section class="mp-hero"><h1>教材地圖</h1><p>文法、會話、任務、新聞、美劇和精進課，都排進了 48 個單元。照主線走，做完單元就會看到下一份該練的；想單獨練，也可以從這裡進去。</p></section>
  <div class="mp-stage-plans">${STAGES.map(x => `<details class="mp-stage-plan" ${x.id === here ? 'open' : ''}><summary><span><strong>第 ${x.n} 階段　${x.cefr}　${esc(x.name)}</strong></span></summary><div class="mp-stage-plan-body">
    <h3>站內教材</h3><ol class="mp-map">${Object.keys(UNIT_LINKS).filter(id => id.startsWith(x.id + '-')).map(id => `<li><a href="#unit/${id}">第 ${id.slice(-1)} 單元　<span lang="en">${esc(unitOf(id).title)}</span></a>${linkList(id)}</li>`).join('')}</ol>
    <h3>站外素材</h3><p>${esc(STAGE_MAT_BY_ID.get(x.id).corePrinciple)}</p>${resourceList(x.id, clinic)}</div></details>`).join('')}</div>
  <section aria-labelledby="mat-sop-title"><h2 id="mat-sop-title">同一份素材，怎麼練到會</h2><div class="mp-grid-3">${TRAINING_PLAYBOOKS.map(p => `<article class="mp-info-card"><h3>${esc(p.title)}</h3><ol class="mp-30days">${p.steps.map(t => `<li>${esc(t)}</li>`).join('')}</ol><p><a href="${esc(p.siteHref)}">${esc(p.siteLabel)}</a></p></article>`).join('')}</div></section>`;
}
