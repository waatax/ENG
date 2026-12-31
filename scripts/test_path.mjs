// 從零到近母語主線：教材完整性、紀錄規則、檢核門檻、整合與鏡像。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { STAGES, STEPS } from '../dist/path/stages.mjs';
import { UNITS, UNIT_BY_ID, GATE_BY_ID, gateForm, order, wordCount, cardOf, range, homeView, stageView, unitView, gateView, recallView, methodView } from '../dist/path/views.mjs';
import { GATES as GATES_A } from '../dist/path/gates.mjs';
import { GATES_B } from '../dist/path/gates_b.mjs';
import { splitSpeaker, forSpeech, createAudio } from '../dist/path/audio.mjs';
import { PATH_KEY, INTERVALS, emptyPath, readPath, updatePath, finishStep, saveDraft, unitIds, unitDone, dueCards, answerCard, recordGate, gateWait, saveDictation, missedSteps, addLog, currentTask, todayPlan, estimate, pathSummary, stageProgress, nextDayAt } from '../dist/path/state.mjs';
import { STORAGE_KEYS, exportFullSiteBackup, restoreFullSiteBackup, computeMasteryPassport } from '../dist/mastery_passport.mjs';
import { renderHomeHero, renderPathStrip } from '../dist/home_experience.mjs';

import { UNIT_LINKS } from '../dist/path/links.mjs';
import { dictationLine, compare } from '../dist/path/dictation.mjs';
import { diagnoseWriting, renderWritingCoach } from '../dist/path/writing_coach.mjs';
const GATES = [...GATES_A, ...GATES_B];
const dist = new URL('../dist/', import.meta.url), site = new URL('../site/dist/', import.meta.url);
const T0 = new Date(2026, 11, 23, 9).getTime();
const memory = () => { const m = new Map(); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), m }; };
const fresh = () => ({ rate: 1, zh: new Set(), g: [], gs: [], gw: [], sayChecks: [], writeChecks: [] });
const doStage = (s, id, now) => { for (const u of unitIds(id)) for (const t of STEPS) finishStep(s, u, t.id, { pick: 0 }, now); };
const good = { answers: [true, true, true, false], speak: [true, true, true], write: [true, true, true], words: 200, minWords: 50, listenMode: 'audio' };
const questions = () => [...UNITS.flatMap(u => [u.gist, u.detail]), ...GATES.flatMap(g => [...g.listen.qs, ...g.read.qs])];
const plain = text => text.map(r => splitSpeaker(Array.isArray(r) ? r[0] : r).text).join(' ');

test('eight stages each have seven complete units and one gate', () => {
  assert.equal(STAGES.length, 8); assert.equal(UNITS.length, 56); assert.equal(UNIT_BY_ID.size, 56); assert.equal(GATE_BY_ID.size, 8);
  for (const s of STAGES) for (const id of unitIds(s.id)) {
    const u = UNIT_BY_ID.get(id); assert.equal(u.stage, s.id);
    for (const [e, z] of u.text) { assert.match(e, /[A-Za-z]/); assert.match(z, /[\u3400-\u9fff]/, `${id}: ${e}`); }
    assert.equal(u.chunks.length, 4, id); assert.equal(u.say.points.length, 3, id); assert.equal(u.write.checks.length, 3, id);
    assert.ok(u.sound.lines.length >= 2 && u.pattern.ex.length === 2, id);
    assert.ok(wordCount(u.write.model) >= s.minWords, `${id} writing model ${wordCount(u.write.model)} meets ${s.minWords}`);
  }
  for (const g of GATES) assert.ok(wordCount(g.write.model) >= g.write.min, g.stage);
});
test('texts get longer by stage and gate texts are unseen', () => {
  const mean = STAGES.map(s => unitIds(s.id).reduce((n, id) => n + wordCount(plain(UNIT_BY_ID.get(id).text)), 0) / 7);
  for (let i = 1; i < 5; i++) assert.ok(mean[i] > mean[i - 1], `stage ${i + 1}: ${mean.map(Math.round)}`);
  const seen = UNITS.map(u => plain(u.text)).join(' ');
  for (const g of GATES) for (const line of [...g.listen.text, ...g.read.text]) { const t = splitSpeaker(line).text; if (wordCount(t) > 6) assert.ok(!seen.includes(t), t); }
});
test('questions have distinct options, explanations, and no length giveaway', () => {
  const qs = questions(); assert.equal(qs.length, 176);
  for (const q of qs) { assert.equal(new Set(q.o).size, 3, q.q); assert.ok(q.why.length >= 15, q.q); }
  const longest = qs.filter(q => q.o[0].length > Math.max(q.o[1].length, q.o[2].length)).length;
  assert.ok(longest / qs.length < 0.4, `correct option is longest in ${longest}/${qs.length}`);
  const slots = [0, 0, 0]; for (const q of qs) { const o = order(q); assert.deepEqual([...o].sort(), [0, 1, 2]); assert.deepEqual(o, order(q)); slots[o.indexOf(0)]++; }
  for (const n of slots) assert.ok(n > 20, `answer slots ${slots}`);
});
test('site copy uses no simplified characters in teaching text', () => {
  const all = JSON.stringify([STAGES, UNITS, GATES]);
  assert.doesNotMatch(all, /[这们说话时对问开关门见学习认识让应该没边]/u);
});
test('recording a step keeps the first answer and schedules chunks for the next day', () => {
  const s = emptyPath(); s.stage = 's1';
  assert.equal(finishStep(s, 's1-u1', 'listen', { pick: 2, ok: false }, T0), true);
  assert.equal(finishStep(s, 's1-u1', 'listen', { pick: 0, ok: true }, T0 + 5), false);
  assert.equal(s.units['s1-u1'].steps.listen.pick, 2);
  finishStep(s, 's1-u1', 'sound', {}, T0);
  assert.equal(dueCards(s, T0).length, 0); assert.equal(dueCards(s, nextDayAt(T0, 1)).length, 4);
});
test('spacing advances only on due recall and resets after a miss', () => {
  const s = emptyPath(); s.stage = 's1'; finishStep(s, 's1-u1', 'sound', {}, T0); const id = 's1-u1-0';
  assert.equal(answerCard(s, id, true, T0), false);
  let now = nextDayAt(T0, 1);
  for (const gap of INTERVALS.slice(1)) { assert.equal(answerCard(s, id, true, now), true); assert.equal(s.cards[id].due, nextDayAt(now, gap)); assert.equal(answerCard(s, id, true, now), false); now = s.cards[id].due; }
  answerCard(s, id, false, now); assert.equal(s.cards[id].box, 0); assert.equal(s.cards[id].due, nextDayAt(now, 1));
});
test('gate needs input, speaking and writing together; passing moves on and never moves back', () => {
  for (const bad of [{ answers: [true, true, false, false] }, { speak: [true, true, false] }, { write: [true, false, true] }, { words: 49 }]) {
    const s = emptyPath(); s.stage = 's3'; assert.equal(recordGate(s, 's3', { ...good, ...bad }, T0).pass, false); assert.equal(s.stage, 's3');
    assert.ok(gateWait(s, 's3', T0 + 1000) > 0); assert.equal(gateWait(s, 's3', nextDayAt(T0, 1)), 0);
  }
  const s = emptyPath(); s.stage = 's3'; recordGate(s, 's5', good, T0); assert.equal(s.stage, 's6'); recordGate(s, 's2', good, T0); assert.equal(s.stage, 's6');
  recordGate(s, 's8', good, T0); assert.equal(s.stage, 's6');
  recordGate(s, 's5', { ...good, answers: [] }, T0 + 1); assert.ok(s.gates.s5.passedAt);
});
test('a retest uses new material, keeps the old writing, and starts with an empty draft', () => {
  const s = emptyPath(); s.stage = 's5'; const a = GATES_A[4], b = GATES_B[4];
  assert.equal(gateForm(s, 's5'), a); recordGate(s, 's5', { ...good, answers: [], text: 'My first try.' }, T0);
  assert.equal(gateForm(s, 's5', true), a, 'result still shows the paper just taken'); assert.equal(gateForm(s, 's5'), b); assert.equal(s.gates.s5.draft, '');
  const page = gateView(s, 's5', fresh(), nextDayAt(T0, 1)); assert.ok(page.includes(b.speak.task) && !page.includes(a.speak.task)); assert.match(page, /My first try\./);
  for (const x of STAGES) { const t = emptyPath(); t.gates[x.id] = { passedAt: 0, last: {}, tries: 1, draft: '' }; const v = gateView(t, x.id, fresh(), T0); assert.ok(!v.includes('undefined') && !v.includes('示範') && !v.includes(splitSpeaker(GATES_B.find(g => g.stage === x.id).listen.text[0]).text.slice(0, 14)), x.id); }
});
test('current task walks steps, units, gate, then open-ended practice', () => {
  const s = emptyPath(); assert.equal(currentTask(s), null); s.stage = 's8';
  assert.equal(currentTask(s).href, '#unit/s8-u1/listen'); finishStep(s, 's8-u1', 'listen', {}, T0); assert.equal(currentTask(s).step, 'read');
  doStage(s, 's8', T0); assert.ok(unitDone(s, 's8-u7')); assert.equal(currentTask(s).type, 'gate');
  recordGate(s, 's8', good, T0); assert.equal(currentTask(s).type, 'free');
});
test('daily plan fits the chosen minutes for new, reviewing and gate-ready learners', () => {
  for (const minutes of [15, 30, 60, 90]) for (const kind of ['new', 'review', 'gate']) {
    const s = emptyPath(); s.stage = 's4'; s.minutes = minutes; let now = T0;
    if (kind === 'review') { finishStep(s, 's4-u1', 'sound', {}, T0); now = nextDayAt(T0, 1); }
    if (kind === 'gate') doStage(s, 's4', T0);
    const plan = todayPlan(s, now), sum = plan.reduce((n, p) => n + p.min, 0);
    assert.ok(plan.every(p => Number.isInteger(p.min) && p.min > 0), JSON.stringify(plan));
    if (!(kind === 'gate' && minutes < 30)) assert.ok(sum <= minutes, `${minutes}/${kind}: ${sum}`);
    assert.ok(plan.some(p => ['主線', '檢核'].includes(p.kind)));
  }
});
test('time estimate uses published cumulative hours minus the finished level', () => {
  const zero = estimate('s1', 60); assert.equal(zero.at(-1).cefr, 'C2'); assert.ok(Math.abs(zero.at(-1).months[1] - 1200 / 30.4) < 0.01);
  const b1 = estimate('s4', 60)[0]; assert.ok(Math.abs(b1.months[0] - 170 / 30.4) < 0.01); assert.deepEqual(estimate('s8', 30), []);
  assert.equal(range([2, 5]), '2–5 個月'); assert.equal(range([36, 48]), '3–4 年'); assert.equal(range([14, 24]), '14 個月到 2 年');
});
test('log validates amounts and counts toward the current stage only', () => {
  const s = emptyPath(); assert.equal(addLog(s, 'read', 100, 'x', T0), false); s.stage = 's2';
  for (const n of [0, -5, NaN, 'abc', 200001]) assert.equal(addLog(s, 'read', n, '', T0), false);
  assert.equal(addLog(s, 'listen', 601, '', T0), false); assert.ok(addLog(s, 'read', '1200', 'Book', T0)); assert.ok(addLog(s, 'listen', 20, '', T0));
  assert.equal(stageProgress(s, 's2').words, 1200); assert.equal(stageProgress(s, 's2').minutes, 20); assert.equal(stageProgress(s, 's3').words, 0);
});
test('storage survives reload, damaged fields and backup; corrupt or newer data is never overwritten', () => {
  const st = memory(); updatePath(s => { s.stage = 's2'; finishStep(s, 's2-u1', 'sound', {}, T0); saveDraft(s, 's2-u1', 'Hello'); }, { storage: st, now: T0 });
  assert.equal(readPath(st).state.units['s2-u1'].draft, 'Hello');
  assert.ok(STORAGE_KEYS.includes(PATH_KEY)); const copy = memory(); assert.ok(restoreFullSiteBackup(exportFullSiteBackup(st), copy).ok); assert.deepEqual(readPath(copy), readPath(st));
  for (const raw of ['{oops', JSON.stringify({ version: 99, stage: 's5' })]) { const b = memory(); b.setItem(PATH_KEY, raw); assert.equal(updatePath(s => { s.stage = 's1'; }, { storage: b }).saved, false); assert.equal(b.getItem(PATH_KEY), raw); }
  const odd = memory(); odd.setItem(PATH_KEY, JSON.stringify({ version: 1, stage: 'zz', units: { 'x': 1, 's1-u1': null }, cards: { 's1-u1-0': null, bad: 1 }, gates: { s1: null }, log: [null, 3], days: 'x' }));
  const r = readPath(odd).state; assert.equal(r.stage, null); homeView(r); stageView(r, 's1');
});
test('every page renders for every unit without missing values', () => {
  const s = emptyPath(); s.stage = 's1'; const ok = h => assert.doesNotMatch(h, /undefined|\[object|NaN|null/);
  ok(homeView(emptyPath())); ok(homeView(s)); ok(methodView()); ok(recallView(s, fresh(), T0));
  for (const x of STAGES) { ok(stageView(s, x.id)); const before = gateView(s, x.id, fresh(), T0); ok(before); assert.ok(!before.includes('正解') && !before.includes('示範'), 'no answers before submit'); assert.ok(!before.includes(splitSpeaker(GATE_BY_ID.get(x.id).listen.text[0]).text.slice(0, 14)), 'script hidden'); }
  for (const u of UNITS) for (const t of STEPS) ok(unitView(s, u.id, t.id, fresh()));
  assert.ok(!unitView(s, 's5-u1', 'listen', fresh()).includes('software company'), 'listening hides script');
  assert.ok(!unitView(s, 's5-u1', 'write', fresh()).includes(UNIT_BY_ID.get('s5-u1').write.model.slice(0, 20)), 'model hidden before writing');
  doStage(s, 's1', T0); recordGate(s, 's1', good, T0); ok(gateView(s, 's1', { ...fresh(), g: [0, 0, 0, 1], result: s.gates.s1.last }, T0));
  assert.match(recallView(s, { flip: true }, nextDayAt(T0, 1)), /說出來了/); assert.equal(cardOf('s8-u5-3').unit.id, 's8-u5'); assert.equal(cardOf('bad'), null);
});
test('speech text drops stage directions and gives two speakers different voices', () => {
  assert.equal(forSpeech('It’s QUITE ↘↗ good. （有保留）'), 'It’s quite good.'); assert.equal(forSpeech('ship / sheep'), 'ship, sheep');
  for (const u of UNITS) for (const l of u.sound.lines) assert.doesNotMatch(forSpeech(l), /[/↗↘→（）\u3400-\u9fff]/, `${u.id}: ${l}`);
  const said = [], env = { SpeechSynthesisUtterance: class { constructor(t) { this.text = t; } }, speechSynthesis: { cancel() {}, getVoices: () => [{ lang: 'en-US', n: 1 }, { lang: 'en-GB', n: 2 }, { lang: 'zh-TW', n: 3 }], speak(u) { said.push([u.text, u.voice.n]); u.onend(); } } };
  let done; createAudio(env).play(['A|Hi.', 'B|Hello.', 'A|Bye.'], { onDone: x => { done = x; } }); assert.deepEqual(said, [['Hi.', 1], ['Hello.', 2], ['Bye.', 1]]); assert.equal(done, true);
  let list = [], wake; const late = []; const slow = { SpeechSynthesisUtterance: env.SpeechSynthesisUtterance, speechSynthesis: { cancel() {}, getVoices: () => list, addEventListener: (_, f) => { wake = f; }, removeEventListener() {}, speak(u) { late.push(u.text); u.onend(); } } };
  createAudio(slow).play(['Hi.'], { onDone: x => { done = x; } }); assert.deepEqual(late, []); list = [{ lang: 'en-US' }]; wake(); assert.deepEqual(late, ['Hi.']); assert.equal(done, true);
  const mix = [], both = { ...env, speechSynthesis: { cancel() {}, getVoices: () => [{ lang: 'en-US', n: 'net', localService: false }, { lang: 'en-GB', n: 'local', localService: true }], speak(u) { mix.push(u.voice.n); u.onend(); } } }; createAudio(both).play(['Hi.']); assert.deepEqual(mix, ['local']);
  assert.equal(createAudio({}).play(['Hi'], { onDone: x => { done = x; } }), false); assert.equal(done, false);
});
test('a silent voice reports failure instead of waiting forever', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  let done = null; const env = { SpeechSynthesisUtterance: class {}, speechSynthesis: { cancel() {}, getVoices: () => [{ lang: 'en-US' }], speak() {} } };
  createAudio(env).play(['Hi.'], { onDone: x => { done = x; } }); t.mock.timers.tick(14999); assert.equal(done, null); t.mock.timers.tick(1); assert.equal(done, false);
  done = null; env.speechSynthesis.speak = u => u.onstart(); createAudio(env).play(['Hi.', 'Bye.'], { onDone: x => { done = x; } }); t.mock.timers.tick(20000); t.mock.timers.tick(20000); assert.equal(done, true);
});
test('every deep-linkable lesson on the site belongs to a unit, and every link resolves', async () => {
  const m = f => import(new URL(f, dist)), ids = (list, make) => list.map(x => make(x.id));
  const [g, fl, ca, ws, se, kn, ad, ne, ma, dr, co] = await Promise.all(['grammar_content.mjs', 'fluency/curriculum.mjs', 'fluency/dispatch_cases.mjs', 'fluency/workshop_content.mjs', 'sentences/catalog.mjs', 'knowledge_content.mjs', 'advanced_content.mjs', 'immersion/news_data.mjs', 'immersion/magazine_data.mjs', 'immersion/drama_data.mjs', 'immersion/connect_data.mjs'].map(m));
  const lessons = [...ids(g.grammarTopics, x => '#grammar/' + x), ...ids(fl.MISSIONS, x => `fluency/#mission/${x}/0`), ...ids(ca.CASES, x => 'fluency/#cases/' + x), ...ids(ws.WORKSHOPS, x => 'fluency/#workshop/' + x), ...ids(se.CONVERSATIONS, x => 'sentences/#conversation/' + x),
    ...ids(ad.ADVANCED_UNITS, x => '#advanced/' + x), ...ids(ne.NEWS_REPORTS, x => 'immersion/#news/' + x), ...ids(ma.MAGAZINE_FEATURES, x => 'immersion/#magazine/' + x), ...ids(dr.DRAMA_SCENES, x => 'immersion/#drama/' + x), ...ids(co.SOCIAL_SCENARIOS, x => 'immersion/#connect/' + x)];
  const points = ids(kn.points, x => '#knowledge/' + x), links = Object.values(UNIT_LINKS).flat(), used = new Set(links.map(l => l[0]));
  assert.deepEqual(Object.keys(UNIT_LINKS), UNITS.map(u => u.id)); assert.equal(used.size, links.length, 'each lesson is placed once');
  for (const h of lessons) assert.ok(used.has(h), 'not placed: ' + h);
  const known = new Set([...lessons, ...points]);
  for (const [h, t, w] of links) { assert.ok(t && w, h); const dir = h.split('#')[0]; if (dir) assert.ok(existsSync(new URL(dir + 'index.html', dist)), h); if (/^(#grammar|#knowledge|#advanced|fluency\/#(mission|cases|workshop)|sentences\/#conversation|immersion\/#(news|magazine|drama|connect))\//.test(h)) assert.ok(known.has(h), 'no such lesson: ' + h); }
  const s = emptyPath(); s.stage = 's4'; s.minutes = 60; const boost = todayPlan(s, T0).find(p => p.kind === '補強'); assert.ok(UNIT_LINKS['s4-u1'].some(l => '../' + l[0] === boost.href), 'daily plan uses the current unit');
});
test('dictation picks a fair line and marks only the words that were missed', () => {
  for (const u of UNITS) { const d = dictationLine(u), n = wordCount(d.text); assert.ok(n >= 3 && n <= 17, `${u.id}: ${d.text}`); assert.ok(compare(d.text, d.text).perfect, u.id); assert.ok(compare(d.text, d.text.toLowerCase().replace(/[.,!?;:]/g, '')).perfect, u.id); assert.equal(compare(d.text, '').right, 0); }
  assert.ok(compare('I’m at the bank at seven.', 'i am at the bank at 7').perfect); assert.ok(compare('It can’t be right.', 'it cannot be right').perfect); assert.ok(!compare('It can’t be right.', 'it can be right').perfect);
  assert.ok(compare('It’s ten dollars.', 'its ten dollars').perfect, 'punctuation does not count'); assert.ok(!compare('It’s on its side.', 'its on it is side').perfect);
  const r = compare('Then add the cold rice.', 'then the cold rise'); assert.deepEqual(r.words.filter(w => !w.ok).map(w => w.w), ['add', 'rice.']); assert.equal(r.extra, 1); assert.ok(!compare('Hello there.', 'hello there there').perfect);
  const st = memory(); updatePath(s => { s.stage = 's1'; saveDictation(s, 's1-u1', { right: 3, total: 4 }, T0); saveDictation(s, 's1-u1', { right: 1, total: 4 }, T0 + 1); }, { storage: st, now: T0 }); assert.deepEqual(readPath(st).state.units['s1-u1'].dict, { right: 3, total: 4, at: T0 });
  const s = emptyPath(); s.stage = 's1'; assert.ok(!unitView(s, 's1-u6', 'listen', fresh()).includes('mp-dict'), 'after the gist question only');
  const open = unitView(s, 's1-u6', 'listen', { ...fresh(), gist: 0 }); assert.ok(open.includes('data-dict-check') && !open.includes('ten dollars'), 'line stays hidden before checking');
  assert.match(unitView(s, 's1-u6', 'listen', { ...fresh(), gist: 0, dictText: 'its ten dollar', dictDone: true }), /<mark>dollars\.<\/mark>/);
});
test('missed questions stay on the recall page until answered correctly', () => {
  const s = emptyPath(); s.stage = 's2'; finishStep(s, 's2-u1', 'listen', { pick: 1, ok: false }, T0); finishStep(s, 's2-u1', 'read', { pick: 0, ok: true }, T0);
  assert.deepEqual(missedSteps(s), [['s2-u1', 'listen']]); assert.match(recallView(s, fresh(), T0), /#unit\/s2-u1\/listen\/redo/);
  finishStep(s, 's2-u1', 'listen', { pick: 2, ok: false }, T0 + 1); assert.equal(missedSteps(s).length, 1); finishStep(s, 's2-u1', 'listen', { pick: 0, ok: true }, T0 + 2);
  assert.deepEqual(missedSteps(s), []); assert.equal(s.units['s2-u1'].steps.listen.pick, 1, 'first answer is kept');
});
test('writing coach catches high-frequency L1 traps, stays quiet on clean drafts, and integrates into write & gate views', () => {
  const bad = diagnoseWriting('Because it rained, so i very like to discuss about the price is expensive', 's5');
  const ids = new Set(bad.findings.map(f => f.id));
  for (const id of ['double-because-so', 'lowercase-i', 'very-verb', 'transitive-extra-prep', 'price-expensive', 'missing-end-punct']) {
    assert.ok(ids.has(id), `expected finding ${id}, got ${[...ids]}`);
  }
  const c1Bad = diagnoseWriting('Obviously, in today’s society, the main reason we delayed is because we oppose to the rule.', 's6');
  const c1Ids = new Set(c1Bad.findings.map(f => f.id));
  assert.ok(c1Ids.has('c1-overclaim-filler') && c1Ids.has('reason-is-because') && c1Ids.has('oppose-to'));
  const clean = diagnoseWriting('The team shipped the core dashboard on Friday and scheduled the PDF export for next Tuesday.', 's5');
  assert.equal(clean.findings.length, 0);
  const s = emptyPath(); s.stage = 's5';
  const html = unitView(s, 's5-u7', 'write', { ...fresh(), wrote: true, draft: 'Because it rained, so I suggest you to wait.' });
  assert.match(html, /mp-coach/);
  assert.match(html, /重複連接詞/);
  assert.match(html, /suggest ＋ 人 ＋ to V/);
  assert.doesNotMatch(renderWritingCoach(UNIT_BY_ID.get('s6-u7').write.model, 's6', x => x), /[这们说话时对问开关门见学习认识让应该没边]/u);
});
test('homepage, navigation, passport and offline cache lead to the path', () => {
  const st = memory(); assert.match(renderHomeHero(), /primary" href="path\/"/);
  updatePath(s => { s.stage = 's3'; }, { storage: st, now: T0 }); const p = pathSummary(st, T0); assert.equal(p.next.href, 'path/#unit/s3-u1/listen');
  assert.match(renderHomeHero(null, p), /primary" href="path\/#unit\/s3-u1\/listen"/); assert.match(renderPathStrip(STAGES, p), /stage\/s3" aria-current="step"/); assert.equal(computeMasteryPassport(st).path.started, true);
  const read = f => readFileSync(new URL(f, dist), 'utf8'), sw = read('sw.js');
  for (const f of ['start.mjs', 'app.js']) assert.match(read(f), /href="path\/"/, f); assert.match(read('platform_nav.mjs'), /'path\/'/);
  for (const f of readdirSync(new URL('path/', dist))) { assert.ok(sw.includes(`path/${f}`), `offline ${f}`); assert.ok(readFileSync(new URL('path/' + f, dist)).equals(readFileSync(new URL('path/' + f, site))), `mirror ${f}`); }
  for (const s of STAGES) for (const [, , h] of s.boosts) { const dir = h.split('#')[0]; if (dir) assert.ok(existsSync(new URL(dir + 'index.html', dist)), h); }
});
