import { STAGES, STAGE_BY_ID, STEPS, SKILLS } from './stages.mjs';
import { UNITS_A } from './units_a.mjs';
import { UNITS_B } from './units_b.mjs';
import { UNITS_C } from './units_c.mjs';
import { UNITS_D } from './units_d.mjs';
import { UNITS_E } from './units_e.mjs';
import { dictationLine, compare } from './dictation.mjs';
import { renderWritingCoach } from './writing_coach.mjs';
import { GATES } from './gates.mjs';
import { GATES_B } from './gates_b.mjs';
import { splitSpeaker } from './audio.mjs';
import { MINUTES, estimate, stageProgress, todayPlan, missedSteps, UNITS_PER_STAGE, unitDone, unitIds, dueCards, gateWait, currentTask } from './state.mjs';
import { UNIT_BOOSTERS } from './unit_boosters.mjs';
import { emptyClinic } from './clinic_state.mjs';
import { stageExamLine, stageClinicSection, unitBoosterSection, resourceList, linkList, examsView, materialsView } from './exams_views.mjs';

export { examsView, materialsView };

export const UNITS = [...UNITS_A, ...UNITS_B, ...UNITS_C, ...UNITS_D, ...UNITS_E].sort((a, b) => (a.id < b.id ? -1 : 1));
export const UNIT_BY_ID = new Map(UNITS.map(u => [u.id, u]));
const FORMS = [GATES, GATES_B].map(list => new Map(list.map(g => [g.stage, g])));
export const GATE_BY_ID = FORMS[0];
// 第一次做 A 卷，再做就換 B 卷；看結果時仍顯示剛交的那一份。
export const gateForm = (s, id, showing = false) => FORMS[Math.max(0, (s.gates[id]?.tries || 0) - (showing ? 1 : 0)) % 2].get(id);
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const wordCount = s => (String(s).match(/[A-Za-z0-9]+(?:[’'-][A-Za-z0-9]+)*/g) || []).length;
const en = s => `<span lang="en">${esc(s)}</span>`;
const hash = s => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);

// 固定種子重排，同一題每次順序相同。回傳原始索引，0 為正解。
export function order(q) {
  const a = q.o.map((_, i) => i);
  let h = hash(q.q + q.o[0]);
  for (let i = a.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 13), 1540483477) >>> 0;
    const j = (h >>> 8) % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export const cardOf = id => {
  const m = id.match(/^(s\d-u\d)-(\d)$/), u = m && UNIT_BY_ID.get(m[1]);
  return u ? { en: u.chunks[+m[2]][0], zh: u.chunks[+m[2]][1], unit: u } : null;
};
const isLatin = s => !/[\u3400-\u9fff]/.test(s) && /[A-Za-z]/.test(s);

export function question(q, key, picked, { locked = false, reveal = true } = {}) {
  const done = picked != null, show = done && reveal;
  const wrongWhy = show && picked !== 0 && q.wrong?.[picked] ? `<p class="mp-wrong-note">你選的這項為什麼不對：${esc(q.wrong[picked])}</p>` : '';
  return `<fieldset class="mp-q" ${locked ? 'disabled' : ''}><legend>${esc(q.q)}</legend>${order(q).map(i => {
    const cls = !done ? '' : reveal ? (i === 0 ? 'ok' : i === picked ? 'no' : '') : i === picked ? 'sel' : '';
    const mark = show && i === 0 ? '<b lang="zh-Hant">正解</b>' : show && i === picked ? '<b lang="zh-Hant">你的答案</b>' : '';
    return `<button type="button" class="mp-opt ${cls}" data-pick="${key}" data-i="${i}" ${show ? 'disabled' : ''} aria-pressed="${i === picked}"${isLatin(q.o[i]) ? ' lang="en"' : ''}><span>${esc(q.o[i])}</span>${mark}</button>`;
  }).join('')}${wrongWhy}${show ? `<p class="mp-why" tabindex="-1">${esc(q.why)}</p>` : ''}</fieldset>`;
}

const span = m => m < 1 ? '不到 1 個月' : m < 18 ? `${Math.round(m)} 個月` : `${(m / 12).toFixed(1).replace('.0', '')} 年`;
export const range = ([a, b]) => {
  const x = span(a), y = span(b);
  if (x === y) return x;
  const same = ['個月', '年'].find(u => x.endsWith(u) && y.endsWith(u));
  return same && a >= 1 ? `${x.replace(' ' + same, '')}–${y}` : `${x}到 ${y}`;
};

function road(s) {
  return `<ol class="mp-road">${STAGES.map(x => {
    const p = stageProgress(s, x.id), cur = s.stage === x.id;
    const note = p.passed ? '已通過' : p.steps ? `${p.units}/${UNITS_PER_STAGE} 單元` : cur ? '目前階段' : '';
    return `<li class="${p.passed ? 'done' : ''} ${cur ? 'cur' : ''}"><a href="#stage/${x.id}" ${cur ? 'aria-current="step"' : ''}><span class="mp-num">${p.passed ? '✓' : x.n}</span><span><strong>${x.cefr}　${x.name}</strong><small>${esc(x.goal)}</small></span><span class="mp-road-p">${note}</span></a></li>`;
  }).join('')}</ol>`;
}

export function homeView(s, now = Date.now()) {
  if (!s.stage) {
    return `<section class="mp-hero"><h1>從零到近母語，一條路走完</h1><p>八個階段，56 個單元。每個單元用同一篇材料練聽、讀、說、寫，再接上站內對應的教材，隔天回想。每階段最後有四技升級檢核。</p></section>
    <section><h2>選一個起點</h2><p>看看下面哪一項你還做不到，就從那裡開始。選得太簡單也沒關係，直接做升級檢核就能跳級。</p><div class="mp-pick">${STAGES.map(x => `<button type="button" data-start="${x.id}"><strong>${x.cefr}　${x.name}</strong><small>${esc(x.can.speak)}</small></button>`).join('')}</div><p><a href="../quest/#placement">不確定？先做程度檢測</a></p></section>`;
  }
  const stage = STAGE_BY_ID.get(s.stage), plan = todayPlan(s, now), est = estimate(s.stage, s.minutes), task = currentTask(s);
  const cta = task.type === 'unit' ? `繼續第 ${task.id.slice(-1)} 單元：${task.label}` : task.type === 'gate' ? '開始升級檢核' : '看持續練習';
  return `<section class="mp-hero"><p class="mp-stage-tag">第 ${stage.n} 階段　${stage.cefr}</p><h1>${esc(stage.name)}</h1><p>${esc(stage.goal)}</p><p><a class="mp-btn" href="${task.href}">${cta}</a></p></section>
  <section><div class="mp-row"><h2>今天的安排</h2><div class="mp-seg" role="group" aria-label="每天練習時間">${MINUTES.map(m => `<button type="button" data-minutes="${m}" aria-pressed="${m === s.minutes}">${m} 分</button>`).join('')}</div></div>
  <ol class="mp-plan">${plan.map(p => `<li><a href="${esc(p.href)}"><span class="mp-kind">${p.kind}</span><span><strong>${esc(p.title)}</strong>${p.note ? `<small>${esc(p.note)}</small>` : ''}</span><span class="mp-min">${p.min} 分</span></a></li>`).join('')}</ol></section>
  <section><h2>全程路線</h2>${road(s)}</section>
  ${est.length ? `<section><h2>大概要多久</h2><p>每天 ${s.minutes} 分鐘，從目前階段起算：</p><div class="mp-scroll"><table class="mp-table"><thead><tr><th scope="col">完成程度</th><th scope="col">從零累計時數</th><th scope="col">換算時間</th></tr></thead><tbody>${est.map(e => `<tr><th scope="row">${e.cefr}</th><td>${e.hours[0].toLocaleString()}–${e.hours[1].toLocaleString()} 小時</td><td>${range(e.months)}</td></tr>`).join('')}</tbody></table></div><p class="mp-fine">時數採用劍橋英語公布的指導學習時數，那是有老師帶的時間，自學通常需要更久。近母語沒有公認的時數，靠的是長年使用。</p></section>` : ''}`;
}

const meter = (label, v, max, unit) => `<div class="mp-meter"><span>${label}</span><progress max="${max}" value="${Math.min(v, max)}" aria-label="${label}"></progress><b>${v.toLocaleString()} / ${max.toLocaleString()} ${unit}</b></div>`;
const gateLine = l => `上次讀聽答對 ${l.correct}/4，說${l.speak ? '達成' : '未達成'}，寫${l.write ? '達成' : '未達成'}。`;

export function stageView(s, id, clinic = emptyClinic()) {
  const x = STAGE_BY_ID.get(id), p = stageProgress(s, id), g = s.gates[id], here = s.stage === id;
  return `<p><a href="#home">← 全程路線</a></p>
  <section class="mp-hero"><p class="mp-stage-tag">第 ${x.n} 階段　${x.cefr}</p><h1>${esc(x.name)}</h1><p>${esc(x.goal)}</p>${here ? '' : `<p><button type="button" class="mp-btn ghost" data-start="${id}">改從這個階段學</button></p>`}</section>
  <section><h2>完成後，你做得到</h2><dl class="mp-can">${Object.entries(x.can).map(([k, v]) => `<div><dt>${SKILLS[k]}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></section>
  <section><h2>七個單元</h2><ol class="mp-units">${unitIds(id).map(uid => {
    const u = UNIT_BY_ID.get(uid), n = STEPS.filter(t => s.units[uid]?.steps[t.id]).length;
    return `<li><a href="#unit/${uid}"><span class="mp-num">${unitDone(s, uid) ? '✓' : uid.slice(-1)}</span><span><strong lang="en">${esc(u.title)}</strong><small>${esc(u.zh)}。${esc(u.can)}</small></span><span class="mp-road-p">${n}/5 步</span></a></li>`;
  }).join('')}</ol></section>
  ${stageClinicSection(id, clinic)}
  <section class="mp-gate-box"><h2>升級檢核</h2><p>用沒看過的材料測四項能力。讀聽 4 題至少對 3 題，說與寫的自評要全部達成。已經有這個程度，可以直接挑戰。</p>${g?.last?.at ? `<p>${g.passedAt ? '<strong>已通過。</strong>' : gateLine(g.last)}</p>` : ''}<p><a class="mp-btn" href="#gate/${id}">${g?.passedAt ? '再做一次檢核' : '做升級檢核'}</a></p></section>
  <section><h2>累積份量</h2>${meter('大量閱讀', p.words, x.volume.words, '字')}${meter('大量聆聽', p.minutes, x.volume.hours * 60, '分')}${meter('回想穩固的語塊', p.solid, p.totalCards, '個')}
  ${here ? `<form class="mp-log"><p>記一筆站外的閱聽</p><label>類型<select name="kind"><option value="read">讀（字數）</option><option value="listen">聽（分鐘）</option></select></label><label>份量<input name="amount" type="number" min="1" max="200000" inputmode="numeric" required></label><label>內容<input name="title" maxlength="80" placeholder="書名或節目"></label><button class="mp-btn">記下來</button></form>` : ''}<p class="mp-fine">一頁平裝書大約 250 字。份量目標與字彙規劃（累計約 ${x.words.toLocaleString()} 個詞族）是本站的規劃值。</p></section>
  <section><h2>站內補強</h2><p>每個單元最後都接了對應的教材。單元之外想多練，從這裡挑一項。<a href="#materials">看整張教材地圖</a></p><ul class="mp-links">${x.boosts.map(([k, t, h, w]) => `<li><a href="../${h}"><strong>${SKILLS[k]}｜${esc(t)}</strong><small>${esc(w)}</small></a></li>`).join('')}</ul></section>
  <section><h2>站外素材</h2>${resourceList(id, clinic)}${stageExamLine(id)}</section>`;
}

const lines = (text, { zh = true, shown = new Set() } = {}) => `<div class="mp-text">${text.map((row, i) => {
  const [e, z] = Array.isArray(row) ? row : [row, ''], { who, text: t } = splitSpeaker(e);
  const tr = !zh ? '' : shown.has(i) ? `<p class="mp-zh">${esc(z)}</p>` : `<button type="button" class="mp-zh-btn" data-zh="${i}">看中文</button>`;
  return `<div class="mp-line" data-line="${i}"><button type="button" class="mp-play" data-play-line="${i}" aria-label="播放第 ${i + 1} 句">▶</button><div><p lang="en">${who ? `<b>${esc(who)}</b> ` : ''}${esc(t)}</p>${tr}</div></div>`;
}).join('')}</div>`;
const player = (rate, extra = '') => `<div class="mp-player"><button type="button" class="mp-btn" data-play-all>▶ 播放全部</button><button type="button" class="mp-btn ghost" data-stop>停止</button><div class="mp-seg" role="group" aria-label="播放速度">${[[0.75, '慢'], [1, '正常'], [1.15, '快']].map(([r, t]) => `<button type="button" data-rate="${r}" aria-pressed="${r === rate}">${t}</button>`).join('')}</div>${extra}</div>`;
const status = ui => `<p class="mp-status" id="mp-audio-status" role="status">${esc(ui.audioNote || '')}</p>`;
const checks = (items, name, vals = []) => `<fieldset class="mp-checks"><legend>對照自己做的，勾選達成的項目</legend>${items.map((c, i) => `<label><input type="checkbox" data-check="${name}" data-i="${i}" ${vals[i] ? 'checked' : ''}><span>${esc(c)}</span></label>`).join('')}</fieldset>`;
const recorder = ui => `<div class="mp-rec"><button type="button" class="mp-btn ghost" data-rec>${ui.recording ? '■ 停止錄音' : '● 錄音'}</button>${ui.audioUrl ? `<audio controls src="${esc(ui.audioUrl)}"></audio>` : ''}<small>錄音只留在這個頁面，離開就清除。</small></div>`;
const textMode = '<p><button type="button" class="mp-link" data-text-mode>沒辦法播放聲音，改用閱讀</button></p>';
const editor = (text, min, rows, readonly = false) => `<label class="mp-label" for="mp-draft">你的英文（至少 ${min} 字）</label><textarea id="mp-draft" lang="en" rows="${rows}" maxlength="6000" spellcheck="false" ${readonly ? 'readonly' : ''}>${esc(text)}</textarea><p class="mp-status"><span id="mp-count">${wordCount(text)}</span> 字　<span id="mp-saved">草稿會自動保存</span></p>`;
const next = (u, step) => {
  const t = STEPS[STEPS.findIndex(x => x.id === step) + 1];
  return `<p>${t ? `<a class="mp-btn" href="#unit/${u.id}/${t.id}">下一步：${t.label}</a>` : `<a class="mp-btn" href="#stage/${u.stage}">完成，回到階段</a>`}</p>`;
};
// 聽寫：句子核對前不顯示。結果逐字標出，漏掉的字用底線與文字說明，不只靠顏色。
const dictation = (u, ui, rec) => {
  const r = ui.dictText != null && ui.dictDone ? compare(dictationLine(u).text, ui.dictText) : null;
  return `<section class="mp-dict"><h3>聽寫一句</h3><p>聽這一句，打出聽到的每個字。可以重播，大小寫和標點不算。${rec.dict ? `最好成績：${rec.dict.right}/${rec.dict.total} 字。` : ''}</p>
    <p><button type="button" class="mp-btn ghost" data-play-dict>▶ 播放這一句</button></p>
    <label class="mp-label" for="mp-dict">你聽到的句子</label><input id="mp-dict" class="mp-input" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="300" value="${esc(ui.dictText || '')}" ${r ? 'readonly' : ''}>
    ${r ? `<div class="mp-dict-out" id="mp-dict-out" tabindex="-1"><p>${r.perfect ? '全部正確。' : `聽對 ${r.right}/${r.total} 個字${r.extra ? `，多打或打錯 ${r.extra} 個字` : ''}。${r.right < r.total ? '畫底線的是漏掉的字，再聽一次那裡怎麼念。' : ''}`}</p><p lang="en">${r.words.map(w => w.ok ? esc(w.w) : `<mark>${esc(w.w)}</mark>`).join(' ')}</p><p><button type="button" class="mp-btn ghost" data-dict-again>再寫一次</button></p></div>` : '<p><button type="button" class="mp-btn ghost" data-dict-check>核對</button></p>'}</section>`;
};
const soundRow = (attr, i, html) => `<li><button type="button" class="mp-play" data-${attr}="${i}" aria-label="播放第 ${i + 1} 項">▶</button><span>${html}</span></li>`;

const stepViews = {
  listen: (u, ui, rec) => `<h2>先聽，不看稿</h2><p>聽一到三遍，抓大意就好，不必每個字都懂。</p>
    ${ui.text ? `<p class="mp-fine">目前改用閱讀，紀錄會標明不是聽力。</p>${lines(u.text, { zh: false })}` : player(ui.rate)}${status(ui)}
    ${ui.heard || ui.text || ui.gist != null ? question(u.gist, 'gist', ui.gist) : `<p class="mp-wait" tabindex="-1">播放完一遍後，這裡會出現問題。</p>${textMode}`}
    ${ui.gist != null ? (ui.text ? '' : dictation(u, ui, rec)) + next(u, 'listen') : ''}`,
  read: (u, ui) => `<h2>讀原文，找細節</h2><p>先試著看懂，卡住的句子再看中文。</p>${player(ui.rate, '<button type="button" class="mp-btn ghost" data-zh-all>全部顯示中文</button>')}${status(ui)}
    ${lines(u.text, { shown: ui.zh })}${question(u.detail, 'detail', ui.detail)}${ui.detail != null ? next(u, 'read') : ''}`,
  sound: (u, ui, rec, _x, clinic) => `<h2>${esc(u.sound.t)}</h2><p>${esc(u.sound.tip)}</p><ul class="mp-sound">${u.sound.lines.map((l, i) => soundRow('play-sound', i, en(l))).join('')}</ul>${status(ui)}
    <h2>句型：${esc(u.pattern.p)}</h2><p>${esc(u.pattern.tip)}</p><ul class="mp-ex">${u.pattern.ex.map(([e, z]) => `<li>${en(e)}<small>${esc(z)}</small></li>`).join('')}</ul>
    <h2>四個語塊</h2><p>每句跟讀兩次，再遮住英文、看中文說一次。明天起會排進回想。</p><ul class="mp-sound">${u.chunks.map(([e, z], i) => soundRow('play-chunk', i, `${en(e)}<small>${esc(z)}</small>`)).join('')}</ul>
    ${unitBoosterSection(u.id, UNIT_BOOSTERS[u.id], clinic)}
    ${rec.steps.sound ? next(u, 'sound') : '<p><button type="button" class="mp-btn" data-done="sound">都跟讀過了</button></p>'}`,
  say: (u, ui, rec) => `<h2>換你開口</h2><p class="mp-task">${esc(u.say.task)}</p>${recorder(ui)}
    ${ui.said || rec.steps.say ? `<h3>要點</h3>${checks(u.say.points, 'say', ui.sayChecks)}<div class="mp-model"><h3>示範說法</h3><p lang="en">${esc(u.say.model)}</p><button type="button" class="mp-btn ghost" data-play-model="say">▶ 聽示範</button></div>${status(ui)}<p>示範只是其中一種說法。挑一個要改的地方，再說一次。</p>${rec.steps.say ? next(u, 'say') : '<p><button type="button" class="mp-btn" data-done="say">第二次也說完了</button></p>'}` : '<p><button type="button" class="mp-btn" data-said>我說完了，看要點</button></p>'}`,
  write: (u, ui, rec, x) => {
    const text = ui.draft ?? rec.draft;
    const revising = Boolean(ui.wrote || rec.steps.write);
    return `<h2>寫下來</h2><p class="mp-task">${esc(u.write.task)}</p>${editor(text, x.minWords, x.n > 4 ? 12 : 7)}
    ${revising ? `<div id="mp-coach-box">${renderWritingCoach(text, x.id, esc)}</div><h3>用這三點修稿</h3>${checks(u.write.checks, 'write', ui.writeChecks)}<details class="mp-model"><summary>看示範</summary><p lang="en">${esc(u.write.model)}</p></details>${rec.steps.write ? `<section class="mp-after"><h3>接著練</h3>${linkList(u.id)}</section>${next(u, 'write')}` : '<p><button type="button" class="mp-btn" data-done="write">修好了</button></p>'}` : `<p><button type="button" class="mp-btn" data-wrote ${wordCount(text) >= x.minWords ? '' : 'disabled'}>寫完了，開始修稿</button></p>`}`;
  }
};
export function unitView(s, id, step, ui, clinic = emptyClinic()) {
  const u = UNIT_BY_ID.get(id), rec = s.units[id] || { steps: {}, draft: '' }, x = STAGE_BY_ID.get(u.stage);
  return `<p><a href="#stage/${u.stage}">← 第 ${x.n} 階段　${x.cefr}</a></p><header class="mp-unit"><h1 lang="en">${esc(u.title)}</h1><p>${esc(u.can)}</p></header>
  <nav class="mp-steps" aria-label="單元步驟">${STEPS.map(t => `<a href="#unit/${id}/${t.id}" ${t.id === step ? 'aria-current="step"' : ''} class="${rec.steps[t.id] ? 'done' : ''}">${t.label}${rec.steps[t.id] ? '<span aria-hidden="true"> ✓</span><span class="mp-sr">（已完成）</span>' : ''}</a>`).join('')}</nav>
  <section class="mp-body">${stepViews[step](u, ui, rec, x, clinic)}</section>`;
}

export function gateView(s, id, ui, now = Date.now()) {
  const x = STAGE_BY_ID.get(id), rec = s.gates[id], r = ui.result, g = gateForm(s, id, Boolean(r));
  const old = !r && rec?.last?.text ? `<details class="mp-model"><summary>你上次檢核寫的短文</summary><p lang="en">${esc(rec.last.text)}</p></details>` : '';
  const back = `<p><a href="#stage/${id}">← 第 ${x.n} 階段　${x.cefr}</a></p>`;
  if (!r && gateWait(s, id, now)) return `${back}<h1>${x.cefr} 升級檢核</h1><p>${gateLine(rec.last)}</p><p>剛看過答案，馬上重做測不出能力。先補未達成的部分，明天換一份材料再考。</p>${old}<p><a class="mp-btn" href="#stage/${id}">回去補強</a></p>`;
  const qs = [...g.listen.qs, ...g.read.qs], text = ui.draft ?? rec?.draft ?? '';
  const q = i => question(qs[i], `g${i}`, ui.g[i], { reveal: Boolean(r), locked: Boolean(r) });
  const ready = gateReady(g, ui, text);
  const model = (t, m) => r ? `<details class="mp-model"><summary>${t}</summary><p lang="en">${esc(m)}</p></details>` : '';
  const heard = r?.listenMode === 'text' ? '<p>聽力這次用閱讀代替，所以沒有驗證到聽力。</p>' : r?.listenMode === 'none' ? '<p>這次沒有完整播放聽力，所以沒有驗證到聽力。</p>' : '';
  const result = r ? `<section class="mp-result ${r.pass ? 'pass' : ''}" tabindex="-1" id="mp-result"><h2>${r.pass ? `通過 ${x.cefr}` : '還差一點'}</h2><ul><li>讀聽：${r.correct}/4，${r.input ? '達成' : '需要 3 題'}</li><li>說：${r.speak ? '三項達成' : '還有項目沒達成'}</li><li>寫：${r.write ? '三項達成' : '還有項目沒達成'}</li></ul>${heard}<p>${!r.pass ? '看完下面的解說，明天可以用另一份材料再考。' : STAGES[x.n] ? `<a class="mp-btn" href="#stage/${STAGES[x.n].id}">前往第 ${x.n + 1} 階段</a>` : '最後一階段完成了。接下來靠持續閱聽、創作和真實使用。'}</p><p class="mp-fine">這是本站的學習門檻，說與寫是自評，不等於 CEFR 認證。需要正式證明請報考外部檢定。</p></section>` : '';
  return `${back}<header class="mp-unit"><h1>${x.cefr} 升級檢核</h1><p>大約 25 分鐘，交卷後才會顯示答案。${r || !rec?.tries ? '' : rec.tries === 1 ? '這次換了一份新的材料。' : '兩份材料你都看過了，分數的參考價值會低一些。'}</p>${old}</header>${result}
  <section class="mp-body"><h2>一　聽</h2>${ui.text ? '<p class="mp-fine">改用閱讀，結果會註明沒有驗證聽力。</p>' : player(ui.rate)}${status(ui)}${r || ui.text ? lines(g.listen.text, { zh: false }) : textMode}${q(0)}${q(1)}</section>
  <section class="mp-body"><h2>二　讀</h2><div class="mp-read" lang="en">${g.read.text.map(t => `<p>${esc(t)}</p>`).join('')}</div>${q(2)}${q(3)}</section>
  <section class="mp-body"><h2>三　說</h2><p class="mp-task">${esc(g.speak.task)}</p>${recorder(ui)}${ui.said || r ? checks(g.speak.points, 'gspeak', ui.gs) : '<p><button type="button" class="mp-btn" data-said>我說完了，開始自評</button></p>'}${model('示範說法', g.speak.model)}</section>
  <section class="mp-body"><h2>四　寫</h2><p class="mp-task">${esc(g.write.task)}</p>${editor(text, g.write.min, 10, Boolean(r))}${r || ui.coachGate ? `<div id="mp-coach-box">${renderWritingCoach(text, id, esc)}</div>` : `<p><button type="button" class="mp-btn ghost" data-coach-gate ${wordCount(text) > 0 ? '' : 'disabled'}>預檢草稿（直譯與句構）</button></p>`}${checks(g.write.points, 'gwrite', ui.gw)}${model('看示範', g.write.model)}</section>
  ${r ? '' : `<p><button type="button" class="mp-btn" data-submit-gate ${ready ? '' : 'disabled'}>交卷</button></p><p class="mp-fine" id="mp-need" ${ready ? 'hidden' : ''}>四題都作答、按下「我說完了」，並寫滿字數後才能交卷。</p>`}`;
}
export const gateReady = (g, ui, text) => [0, 1, 2, 3].every(i => ui.g[i] != null) && Boolean(ui.said) && wordCount(text) >= g.write.min;

const missed = s => {
  const list = missedSteps(s);
  return list.length ? `<section><h2>答錯過的題目</h2><p>重聽或重讀那一篇，再答一次。答對就會從這裡消失。</p><ul class="mp-links">${list.map(([id, step]) => { const u = UNIT_BY_ID.get(id); return `<li><a href="#unit/${id}/${step}/redo"><strong lang="en">${esc(u.title)}</strong><small>第 ${id[1]} 階段第 ${id.slice(-1)} 單元，${step === 'listen' ? '聽力大意' : '閱讀細節'}</small></a></li>`; }).join('')}</ul></section>` : '';
};
export function recallView(s, ui, now = Date.now()) {
  const due = dueCards(s, now), id = ui.card && due.includes(ui.card) ? ui.card : due[0];
  if (!id) {
    const soon = Object.values(s.cards).map(c => c.due).sort((a, b) => a - b)[0];
    return `<h1>回想</h1><p>${soon ? `目前沒有到期的語塊。下一批在 ${new Date(soon).toLocaleDateString('zh-TW', { month: 'long', day: 'numeric' })}。` : '完成單元的「音與句型」後，語塊隔天會出現在這裡。'}</p>${missed(s)}<p><a class="mp-btn" href="#home">回到主線</a></p>`;
  }
  const c = cardOf(id);
  return `<h1>回想</h1><p>還有 ${due.length} 個。先大聲說出英文，再看答案。</p><section class="mp-card"><p class="mp-cue">${esc(c.zh)}</p>${ui.flip ? `<p class="mp-ans" lang="en">${esc(c.en)}</p><p><button type="button" class="mp-btn ghost" data-play-card>▶ 聽</button></p>${status(ui)}<div class="mp-two-btn"><button type="button" class="mp-btn ghost" data-answer="0">沒說出來</button><button type="button" class="mp-btn" data-answer="1">說出來了</button></div>` : '<p><button type="button" class="mp-btn" data-flip>看答案</button></p>'}</section>${missed(s)}`;
}

export const methodView = () => `<h1>這條路怎麼設計</h1>
<h2>「母語等級」是什麼意思</h2><p>CEFR 最高級是 C2，官方明說它不代表母語者。本站第 8 階段的目標是具體行為：接得住玩笑、語氣轉得過來、修稿不必靠別人。聽得懂、有自己的聲音，比口音重要。</p>
<h2>為什麼一篇材料練四技</h2><p>先聽、再讀，同一批語塊接著拿來說和寫。輸入之後馬上使用，才會發現哪裡還不會。隔天起依 1、3、7、14、30、60 天回想，說不出來就從隔天重來。讀聽答錯的題目會留在回想頁，等你重做。</p>
<h2>站內其他教材放在哪裡</h2><p>文法、短句、情境任務、新聞、美劇和精進課都排進了單元，做完「寫」之後會出現對應的兩三項。每日安排的補強也從同一份對應表挑。</p>
<h2>為什麼還要大量閱聽</h2><p>56 個單元只給你骨架。Nation 估計，讀懂一般書面文字約需 8,000–9,000 個詞族，這個量要靠長期閱讀累積。每階段都列了份量目標和素材。</p>
<h2>限制</h2><ul><li>教材由 AI 原創編寫，經程式檢核，沒有經過教師或母語者審定。</li><li>分級與升級檢核是本站編排，不是正式認證。</li><li>說與寫採自評。能找到老師或語伴時，請對方看你的寫作、聽你的錄音。</li><li>語音來自你的裝置，自然度因裝置而異。請搭配站外真人錄音。</li></ul>
<h2>依據</h2><ul>${[['https://support.cambridgeenglish.org/hc/en-gb/articles/202838506-Guided-learning-hours', '劍橋英語：指導學習時數'], ['https://rm.coe.int/16809ea0d4', '歐洲理事會：CEFR 2020 增補版'], ['https://www.wgtn.ac.nz/__data/assets/pdf_file/0018/1626120/2006-How-large-a-vocab.pdf', 'Nation（2006）：讀與聽需要多少字彙'], ['https://www.cambridge.org/core/product/6ABB8C1F32D88D53EA8D05A4565E76F6/core-reader', '高變異語音訓練的統合分析'], ['https://discovery.ucl.ac.uk/id/eprint/10128571', 'Tran 與 Saito（2021）：重複口說與準確度']].map(([h, t]) => `<li><a href="${h}" target="_blank" rel="noopener noreferrer">${t}</a></li>`).join('')}</ul>`;
