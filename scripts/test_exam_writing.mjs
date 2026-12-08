import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  GSAT_RULES, TVE_RULES, TVE_BANDS, ESSAY_DIMS, ESSAY_BANDS, DIM_LEVEL, GSAT_TRANSLATION, TVE_TRANSLATION,
  TVE_FILL, TVE_ORDER, CALIBRATION_SETS, ESSAY_PROMPTS, WRITING_SOURCES, ZERO_CASES, GSAT_MIXED, GSAT_MIXED_RULES
} from '../dist/exam_writing_data.mjs';
import {
  WRITE_KEY, WRITING_EXAMS, MAX_ESSAYS, normalizeText, compilePattern, unitFound, checkTranslation, gsatTranslationScore,
  suggestTveBand, checkBlank, fillBand, orderPool, checkOrder, essayStats, essayTotal, bandOf, readWriting, saveWriting,
  recordItem, nextItem, saveEssay, canRescore, rescoreEssay, calibrationStats, writingPanel, resetWritingUi, emptyWriting,
  unitPoints, defaultModes, findTraps, exampleOf, autoDeductions,
  scoreMixed, checkMixedBlank, multiScore, checkShort, passageWords, maxScore, setText, skipTarget
} from '../dist/exam_writing.mjs';
import {renderExamBenchmark, resetBenchUi, BENCH_KEY} from '../dist/exam_benchmark.mjs';
import {STORAGE_KEYS} from '../dist/mastery_passport.mjs';

const memory = (seed = {}) => {
  const data = {...seed};
  return {getItem: k => (k in data ? data[k] : null), setItem: (k, v) => { data[k] = String(v); }, removeItem: k => { delete data[k]; }, data};
};
const DAY = 86_400_000;
const HOUR = 3_600_000;
const t0 = Date.parse('2026-12-01T08:00:00Z');

test('official rule facts are stated as checked (學測 0.5 per error, 20-point essay bands; 統測 16 points, 0–4 bands)', () => {
  assert.match(GSAT_RULES.structure, /混合題的非選擇部分 6 分、中譯英 2 題各 4 分、英文作文 20 分/);
  assert.ok(GSAT_RULES.essay.some(r => /整體式評分/.test(r) && /整數分數/.test(r)), '115 holistic-first procedure');
  assert.match(GSAT_RULES.levelNote, /115 年表一只列等級文字/);
  assert.match(ZERO_CASES, /完全抄襲/);
  assert.equal(ESSAY_DIMS[0].levels[3], '幾乎沒有內容或文意難辨。', '115 表一 wording');
  assert.ok(GSAT_RULES.translation.some(r => /每個錯誤扣 0\.5 分/.test(r) && /扣完為止/.test(r)));
  assert.ok(GSAT_RULES.translation.some(r => /只扣一次/.test(r)));
  assert.ok(GSAT_RULES.essay.some(r => /不重複扣/.test(r)));
  assert.ok(GSAT_RULES.essay.some(r => /120 個單詞/.test(r)));
  assert.deepEqual(ESSAY_DIMS.map(d => d.label), ['內容', '組織', '文法句構', '字彙拼字']);
  assert.ok(ESSAY_DIMS.every(d => d.levels.length === 4));
  assert.deepEqual(ESSAY_BANDS.map(b => [b.label, b.range]), [['特優', '19–20'], ['優', '15–18'], ['可', '10–14'], ['差', '5–9'], ['劣', '0–4']]);
  assert.deepEqual([5, 4, 3, 2, 1, 0].map(DIM_LEVEL), [0, 0, 1, 2, 2, 3]);
  assert.match(TVE_RULES.structure, /16 分/);
  assert.match(TVE_RULES.structure, /每格 2 分/);
  assert.match(TVE_RULES.structure, /句子重組 1 題 6 分、中譯英 1 題 6 分/);
  assert.match(TVE_RULES.process, /0–4 級分/);
  for (const k of ['fill', 'translation', 'order']) assert.deepEqual(TVE_BANDS[k].map(([n]) => n), [4, 3, 2, 1, 0]);
  for (const list of Object.values(WRITING_SOURCES)) assert.ok(list.length >= 2 && list.every(s => /^https:\/\/(www\.ceec|web1\.tcte|www\.tcte)\.edu\.tw\//.test(s.url)));
});

test('pattern syntax: alternatives, optional words, gaps, hyphens and accents', () => {
  assert.equal(normalizeText('Short-term, “life” experience!'), ' short term life experience ');
  assert.equal(normalizeText('Cafés'), ' cafes ');
  const re = compilePattern('keeping/raising (a) pet/pets');
  assert.ok(re.test(normalizeText('Keeping a pet is fun.')));
  assert.ok(re.test(normalizeText('raising pets')));
  assert.ok(!re.test(normalizeText('keep a pet')));
  assert.ok(compilePattern('not only ... but').test(normalizeText('Reading can not only increase our knowledge but also…')));
  assert.ok(!compilePattern('not only ... but').test(normalizeText('not only one two three four five six but')));
  assert.ok(!compilePattern('pet').test(normalizeText('carpet')), 'whole words only');
});

test('every reference translation passes its own units, mechanics and the full score', () => {
  const ids = new Set();
  for (const item of [...GSAT_TRANSLATION, ...TVE_TRANSLATION]) {
    assert.ok(!ids.has(item.id)); ids.add(item.id);
    assert.ok(item.zh && item.focus && item.tip && item.refs.length >= 2, item.id);
    assert.ok(item.units.length >= 3 && item.units.length <= 6, `${item.id} units`);
    for (const u of item.units) {
      assert.ok(u.accept.length >= 1, `${item.id} ${u.zh}`);
      for (const p of u.accept) for (const tok of p.split(/\s+/)) {
        assert.ok(tok === '...' || /^\(?[a-z0-9'/]+\)?$/i.test(tok), `${item.id} bad token "${tok}" in "${p}"`);
        assert.ok(!/\/\/|^\/|\/$|\(\/|\/\)/.test(tok), `${item.id} empty alternative in "${tok}"`);
      }
    }
    for (const ref of item.refs) {
      const r = checkTranslation(item, ref);
      assert.deepEqual(r.units.filter(u => !u.found).map(u => u.zh), [], `${item.id}: ${ref}`);
      assert.ok(r.capital && r.endPunct && !r.chinese);
      assert.deepEqual(r.traps, [], `${item.id} reference trips a trap: ${ref}`);
      const pts = unitPoints(item);
      assert.equal(pts.reduce((a, b) => a + b, 0), 4);
      assert.ok(pts.every(p => p >= 0.5 && p * 2 === Math.round(p * 2)));
      const units = defaultModes(r).map((m, i) => ({...m, pts: pts[i]}));
      assert.equal(gsatTranslationScore({units, capital: r.capital, endPunct: r.endPunct}), 4);
      assert.equal(suggestTveBand({total: r.units.length, capital: r.capital, endPunct: r.endPunct}), 4);
    }
  }
  assert.equal(GSAT_TRANSLATION.length, 12);
  assert.equal(TVE_TRANSLATION.length, 8);
  // 學測題目兩兩一組同主題，像正式考試的兩句相關中譯英
  for (let i = 0; i < GSAT_TRANSLATION.length; i += 2) assert.equal(GSAT_TRANSLATION[i].theme, GSAT_TRANSLATION[i + 1].theme);
});

test('translation scoring follows the official deductions: each part independent, deducted to zero', () => {
  const g1 = GSAT_TRANSLATION[0];
  const weak = checkTranslation(g1, 'many teenager like play phone before sleep');
  assert.ok(weak.units.filter(u => !u.found).length >= 4);
  assert.equal(weak.capital, false);
  assert.equal(weak.endPunct, false);
  const four = mode => [1, 1, 1, 1].map(pts => ({pts, mode}));
  assert.equal(gsatTranslationScore({units: four('ok')}), 4);
  assert.equal(gsatTranslationScore({units: [...four('ok').slice(0, 3), {pts: 1, mode: 'miss'}]}), 3, 'an untranslated part earns nothing');
  assert.equal(gsatTranslationScore({units: [{pts: 0.5, mode: 'e2'}, ...four('ok').slice(1)]}), 3, 'a part cannot go below zero');
  assert.equal(gsatTranslationScore({units: four('ok'), other: 2}), 3);
  assert.equal(gsatTranslationScore({units: four('ok'), capital: false, endPunct: false}), 3);
  assert.equal(gsatTranslationScore({units: four('miss'), other: 3}), 0, 'deduct until zero');
  // 幾乎沒翻：只有一個片段，拿不到一半分數
  const thin = checkTranslation(GSAT_TRANSLATION[4], 'Reading.');
  const pts = unitPoints(GSAT_TRANSLATION[4]);
  assert.ok(gsatTranslationScore({units: defaultModes(thin).map((m, i) => ({...m, pts: pts[i]})), capital: thin.capital, endPunct: thin.endPunct}) <= 1);
  // 片段裡的常見錯誤會被抓出來
  assert.deepEqual(findTraps(g1, 'Many teenagers are used to scroll their phones before bed.'), ['be used to 後面要接 V-ing（are used to scrolling）。']);
  assert.equal(findTraps(GSAT_TRANSLATION[7], 'Helping others made them more confidence.').length, 1);
  assert.equal(unitFound(GSAT_TRANSLATION[7].units[3], 'Helping others made them more confidence.'), false, 'the warned error is not accepted');
  assert.equal(findTraps(GSAT_TRANSLATION[1], 'Experts suggest us to put our phones outside.').length, 1);
  assert.equal(exampleOf('single use plastic/plastics'), 'single-use plastic');
  assert.equal(exampleOf('before (going) (to) bed/sleep'), 'before going to bed');
  assert.ok(checkTranslation(g1, '許多 teenagers').chinese);
  assert.equal(suggestTveBand({total: 4, missing: 0, other: 1}), 3);
  assert.equal(suggestTveBand({total: 4, missing: 2}), 2);
  assert.equal(suggestTveBand({total: 3, missing: 1}), 3, 'one small omission is not 「大多難以理解」');
  assert.equal(suggestTveBand({total: 4, missing: 3}), 1);
  assert.equal(suggestTveBand({total: 4, missing: 4}), 0);
  assert.ok(unitFound(g1.units[4], "They don't realize it."));
});

test('統測 fill-in: two blanks with first-letter hints, partial credit and the official 0–4 table', () => {
  assert.equal(TVE_FILL.length, 8);
  for (const f of TVE_FILL) {
    assert.equal((f.en.match(/\{\d\}/g) || []).join(''), '{0}{1}', f.id);
    const parts = f.en.split(/\{\d\}/);
    assert.ok(parts[0].endsWith(f.blanks[0].hint) && parts[1].endsWith(f.blanks[1].hint), `${f.id} hint letter sits right before each blank`);
    assert.equal(f.blanks.length, 2);
    for (const b of f.blanks) {
      assert.ok(b.accept.every(a => a.startsWith(b.hint) && !/\s/.test(a)), `${f.id} accept starts with hint`);
      assert.ok(!b.partial?.some(p => b.accept.includes(p)), `${f.id} partial overlaps accept`);
    }
    assert.equal(fillBand(f.blanks.map(b => checkBlank(b, b.accept[0].toUpperCase()))), 4);
  }
  const b = {hint: 'r', accept: ['reduce'], partial: ['reduces']};
  assert.equal(checkBlank(b, ' Reduce '), 'right');
  assert.equal(checkBlank(b, 'reduces'), 'partial');
  assert.equal(checkBlank(b, 'reduse'), 'near', 'spelling-close words count as wrong (could be another word)');
  assert.equal(checkBlank({hint: 'e', accept: ['employees'], partial: ['employee'], wrong: ['employer', 'employers']}, 'employers'), 'wrong');
  assert.equal(fillBand(['right', 'near']), 2);
  assert.equal(checkBlank(b, 'educe'), 'nohint');
  assert.equal(checkBlank(b, 'reduce it'), 'wrong', 'one word per blank');
  assert.equal(checkBlank(b, 'cut'), 'wrong');
  assert.equal(checkBlank(b, ''), 'empty');
  assert.equal(fillBand(['right', 'right']), 4);
  assert.equal(fillBand(['right', 'partial']), 3);
  assert.equal(fillBand(['right', 'wrong']), 2);
  assert.equal(fillBand(['partial', 'partial']), 2);
  assert.equal(fillBand(['wrong', 'partial']), 1);
  assert.equal(fillBand(['wrong', 'empty']), 0);
});

test('統測 sentence reordering: five chunks, shuffled pool, punctuation matters', () => {
  assert.equal(TVE_ORDER.length, 8);
  for (const o of TVE_ORDER) {
    assert.equal(o.chunks.length, 5, o.id);
    assert.ok(['.', '?', '!'].includes(o.punct));
    const pool = orderPool(o);
    assert.deepEqual([...pool].sort(), [0, 1, 2, 3, 4]);
    assert.ok(!pool.every((v, i) => v === i), `${o.id} pool must not start solved`);
    const hints = pool.filter((v, i) => v === i).length + pool.filter((v, i) => i > 0 && v === pool[i - 1] + 1).length;
    assert.ok(hints <= 1, `${o.id} pool gives away the order (${pool.join('')})`);
    assert.deepEqual(orderPool(o), pool, 'deterministic');
    assert.match(o.chunks[0], /^[A-Z]/, `${o.id} first chunk carries the capital letter`);
    assert.ok(o.chunks.slice(1).every(c => !/^[A-Z]/.test(c) || /^I\b/.test(c)), `${o.id} later chunks lower-case`);
    assert.equal(checkOrder(o, [0, 1, 2, 3, 4], o.punct).band, 4);
    assert.equal(checkOrder(o, [0, 1, 2, 3, 4], o.punct === '.' ? '?' : '.').band, 3);
    for (const alt of o.alts || []) assert.equal(checkOrder(o, alt, o.punct).band, 4, `${o.id} alternative order`);
    assert.equal(checkOrder(o, [1, 0, 2, 3, 4], o.punct).band, 2, 'one swap is about 2 (estimated)');
    assert.ok(checkOrder(o, [4, 3, 2, 1, 0], o.punct).band <= 1);
  }
});

test('essay scoring: four dimensions, single deduction, the 115 zero-score cases, bands match the official table', () => {
  const s = {content: 4, organization: 4, grammar: 3, vocab: 4};
  assert.equal(essayTotal(s, {}).total, 15);
  assert.equal(essayTotal(s, {}).band.label, '優');
  assert.equal(essayTotal(s, {para: true}).total, 14);
  assert.equal(essayTotal(s, {para: true, words: true}).total, 14, 'not deducted twice');
  assert.equal(essayTotal(s, {zero: true}).total, 0, '115 零分情形');
  assert.equal(essayTotal({...s, content: 0}, {}).total, 11, 'content 0 alone no longer zeroes the essay');
  assert.equal(essayTotal({...s, content: 6}, {}), null);
  assert.equal(essayTotal({content: 4}, {}), null);
  assert.deepEqual([20, 19, 18, 15, 14, 10, 9, 5, 4, 0].map(n => bandOf(n).label), ['特優', '特優', '優', '優', '可', '可', '差', '差', '劣', '劣']);
  const st = essayStats('First, i like it. it is very very very good\n\nHowever, we went home. ');
  assert.equal(st.paragraphs, 2);
  assert.equal(st.lowerStarts, 1, 'only "it is…" starts a sentence in lower case');
  assert.equal(st.noEndParas, 1, 'the first paragraph has no end punctuation');
  assert.equal(st.words, 14);
  assert.deepEqual(st.repeats, [['very', 3]]);
  assert.deepEqual(st.connectors, ['first', 'however']);
  assert.equal(st.lowerI, 1);
  const am = essayStats('I get up at 7 a.m. every day. Then I run.');
  assert.equal(am.lowerStarts, 0, 'a.m. does not end a sentence');
  assert.deepEqual(essayStats('phones phones phones phones phones', ['phones']).repeats, [], 'topic words are not flagged');
  assert.deepEqual(autoDeductions('Short text.'), {para: true, words: true, zero: false});
});

test('calibration essays are original, ranked sensibly and their deductions match the text', () => {
  assert.equal(CALIBRATION_SETS.length, 2);
  for (const set of CALIBRATION_SETS) {
    assert.equal(set.essays.length, 3);
    assert.match(set.prompt, /120 個單詞/);
    const totals = set.essays.map(e => essayTotal(e.ref, e.ded).total);
    assert.ok(new Set(totals.map(t => bandOf(t).label)).size === 3, `${set.id} spans three bands`);
    for (const e of set.essays) {
      const st = essayStats(e.text);
      assert.equal(e.ded.para, st.paragraphs < 2, `${e.id} paragraph deduction`);
      assert.equal(e.ded.words, st.words < 100, `${e.id} word deduction (${st.words})`);
      for (const d of ESSAY_DIMS) assert.ok(e.why[d.id]?.length > 10, `${e.id} ${d.id} reason`);
    }
  }
  for (const set of CALIBRATION_SETS) assert.deepEqual([...set.show].sort(), set.essays.map(e => e.id).sort(), `${set.id} display order`);
  assert.notEqual(CALIBRATION_SETS[0].show[0], 'c1a', 'samples are not shown best-first');
  const c1c = CALIBRATION_SETS[0].essays.find(e => e.id === 'c1c');
  assert.equal((c1c.text.match(/\bvery\b/g) || []).length, 5, 'the reason quotes the real count');
  assert.equal(ESSAY_PROMPTS.length, 4);
  for (const p of ESSAY_PROMPTS) { assert.match(p.prompt, /120 個單詞/); assert.equal(p.tasks.length, 4); assert.ok(p.tips.length >= 3); }
});

test('records schedule rewrites, storage is validated, essays are capped and can be re-scored after 20 hours', () => {
  const state = emptyWriting();
  const r1 = recordItem(state, 'gt1', 3.5, t0, 'x');
  assert.equal(r1.rating, 'again');
  assert.equal(r1.due, t0 + DAY);
  const same = recordItem(state, 'gt1', 4, t0 + 2 * HOUR);
  assert.ok(same.practiceOnly && same.best === 3.5 && same.last === 3.5, 'a rewrite within 24 hours is practice only');
  assert.equal(recordItem(state, 'gt1', 4, t0 + 2 * DAY).rating, 'good');
  assert.equal(state.items.gt1.n, 3);
  assert.equal(state.items.gt1.best, 4);
  assert.equal(recordItem(state, 'nope', 4, t0), null);
  assert.equal(recordItem(state, 'gt2', 3.3, t0), null, 'scores move in half points');
  assert.equal(nextItem(state, GSAT_TRANSLATION, t0 + 2 * DAY).id, 'gt2', 'unseen before not-yet-due');
  assert.equal(nextItem(state, GSAT_TRANSLATION, t0 + 30 * DAY).id, 'gt1', 'due first');

  const scores = {content: 4, organization: 3, grammar: 3, vocab: 3};
  for (let i = 0; i < MAX_ESSAYS + 3; i++) saveEssay(state, {prompt: 'p1', text: `Essay ${i}.`, scores, ded: {}}, t0 + i * 1000);
  assert.equal(state.essays.length, MAX_ESSAYS);
  assert.equal(state.essays[0].text, `Essay ${MAX_ESSAYS + 2}.`);
  assert.equal(saveEssay(state, {prompt: 'zzz', text: 'x', scores, ded: {}}, t0), null);
  const e = state.essays[0];
  assert.equal(canRescore(e, e.at + 19 * HOUR), false);
  assert.equal(rescoreEssay(state, e.id, scores, {}, e.at + 19 * HOUR), null);
  assert.ok(rescoreEssay(state, e.id, {...scores, content: 3}, {}, e.at + 21 * HOUR));
  assert.equal(e.scores.length, 2);
  state.calib.c1a = {at: t0, s: {content: 5, organization: 4, grammar: 4, vocab: 4}, ded: {para: false, words: false}};
  const cs = calibrationStats(state);
  assert.equal(cs.count, 1);
  assert.equal(cs.dims.find(d => d.id === 'organization').bias, -1);

  const s = memory();
  assert.ok(saveWriting(s, state));
  const back = readWriting(s);
  assert.equal(back.essays.length, MAX_ESSAYS);
  assert.equal(back.items.gt1.n, 3);
  assert.equal(back.calib.c1a.s.content, 5);

  const bad = memory({[WRITE_KEY]: JSON.stringify({
    items: {gt1: {last: 9, best: 9, at: 1, due: 1, reviewed: 1, step: 0}, gt2: {last: 4, best: 4, at: 1, due: 2, reviewed: 1, step: 7, n: 2, text: 'y'.repeat(900)}, evil: {last: 4}},
    calib: {c1a: {at: 1, s: {content: 9}}, zz: {at: 1, s: scores}},
    essays: [{id: 'a', prompt: 'p1', text: 'z'.repeat(9000), at: 5, scores: [{at: 5, s: scores, ded: {para: 'yes'}}]}, {id: 'b', prompt: 'nope', text: 'x', at: 5, scores: [{at: 5, s: scores}]}, {id: 'c', prompt: 'p2', text: 'x', at: 5, scores: []}],
    draft: {prompt: 'p3', text: 'hello', plan: ['a'], at: 3}
  })});
  const clean = readWriting(bad);
  assert.deepEqual(Object.keys(clean.items), ['gt2']);
  assert.equal(clean.items.gt2.step, 4);
  assert.equal(clean.items.gt2.text.length, 400);
  assert.deepEqual(clean.calib, {});
  assert.equal(clean.essays.length, 1);
  assert.equal(clean.essays[0].text.length, 4000);
  assert.equal(clean.essays[0].scores[0].ded.para, false);
  assert.deepEqual(clean.draft.plan, ['a', '']);
  assert.deepEqual(readWriting(memory({[WRITE_KEY]: '{oops'})), emptyWriting());
});

test('the writing tab renders for 學測 and 統測 only, with sources and honest scope', () => {
  resetWritingUi();
  const s = memory();
  const g = writingPanel('gsat', s, t0);
  assert.match(g, /data-bw/);
  assert.match(g, /每個錯誤扣 0\.5 分/);
  assert.match(g, /自我評估練習，不是正式成績/);
  assert.match(g, /data-bw-view="calib"/);
  assert.match(g, /ceec\.edu\.tw/);
  assert.match(g, /data-bw-mblank="0"/, '混合題 is the first 學測 view');
  const v = writingPanel('tve', s, t0);
  assert.match(v, /0–4 級分/);
  assert.match(v, /自我評估練習，不是正式成績/);
  assert.match(v, /data-bw-view="order"/);
  assert.match(v, /data-bw-blank="0"/);
  assert.match(v, /tcte\.edu\.tw/);
  assert.equal(writingPanel('cap', s, t0), '');
  assert.deepEqual(WRITING_EXAMS, ['gsat', 'tve']);

  resetBenchUi();
  const bs = memory({[BENCH_KEY]: JSON.stringify({exam: 'gsat'})});
  const html = renderExamBenchmark(bs, t0, 'write');
  assert.match(html, /id="bench-tab-write"/);
  assert.match(html, /aria-selected="true"[^>]*data-bench-tab="write"/);
  assert.match(html, /學測英文非選擇題：閱卷怎麼給分/);
  resetBenchUi();
  const cap = renderExamBenchmark(memory({[BENCH_KEY]: JSON.stringify({exam: 'cap'})}), t0, 'write');
  assert.doesNotMatch(cap, /bench-tab-write/);
  assert.match(cap, /aria-selected="true"[^>]*data-bench-tab="map"/);
  resetBenchUi();
  const plan = renderExamBenchmark(bs, t0, 'plan');
  assert.match(plan, /data-bench-tab="write">非選寫作：中譯英與作文自評/);
  resetBenchUi();
});

test('backup key, stylesheet and cache-busted imports are wired', () => {
  assert.ok(STORAGE_KEYS.includes(WRITE_KEY));
  const bench = fs.readFileSync('dist/exam_benchmark.mjs', 'utf8');
  assert.match(bench, /from '\.\/exam_writing\.mjs\?v=more20261130'/);
  const mod = fs.readFileSync('dist/exam_writing.mjs', 'utf8');
  assert.match(mod, /from '\.\/exam_writing_data\.mjs\?v=more20261130'/);
  const css = fs.readFileSync('dist/exam_benchmark.css', 'utf8');
  assert.match(css, /\.bw-num span \{[^}]*width: 44px; height: 44px/);
  const hub = fs.readFileSync('dist/learning_hub.mjs', 'utf8');
  assert.match(hub, /mastery_passport\.mjs\?v=fluency20261208/);
  assert.match(fs.readFileSync('dist/sw.js', 'utf8'), /english-quest-shell-v20261208-game/);
});

test('學測 mixed sets follow the official format and score with the official rules', () => {
  assert.ok(GSAT_MIXED_RULES.some(r => /111–115 年都是一個題組 10 分/.test(r) && /填充 2 格 4 分、多選 1 題 4 分、簡答 1 題 2 分/.test(r)));
  assert.ok(GSAT_MIXED_RULES.some(r => /111、115 年評分原則/.test(r) && /完全正確（包括選字及字形變化）2 分/.test(r) && /字形錯誤或拼字錯誤 1 分/.test(r)));
  assert.ok(GSAT_MIXED_RULES.some(r => /\(n − 2k\)\/n/.test(r)));
  assert.ok(GSAT_MIXED_RULES.some(r => /^本站自動判分（非官方/.test(r)), 'site-only rules are labelled as such');
  assert.equal(GSAT_MIXED.length, 8);
  const ids = new Set();
  for (const set of GSAT_MIXED) {
    assert.ok(!ids.has(set.id)); ids.add(set.id);
    assert.equal(maxScore(set.id), 10);
    assert.equal((set.summary.text.match(/\{\d\}/g) || []).join(''), '{0}{1}', set.id);
    const text = setText(set);
    const count = (text.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []).length;
    assert.ok(count >= 300 && count <= 450, `${set.id} passage length ${count} is near the real 322–429`);
    assert.ok(set.evidence.length >= 3 && set.evidence.every(e => text.includes(e)), `${set.id} evidence quotes the passage`);
    const words = passageWords(set);
    for (const b of set.summary.blanks) {
      assert.ok(b.from.split(' / ').every(f => words.has(f)), `${set.id} ${b.no} source word is in the passage`);
      assert.ok(b.accept.every(a => !/\s/.test(a)), 'one word per blank');
      assert.ok(!b.forms.some(f => b.accept.includes(f)));
      assert.ok(b.why.length > 10);
    }
    const letters = set.multi.options.map(o => o[0]);
    assert.ok(set.multi.answer.length >= 2 && set.multi.answer.length < letters.length && set.multi.answer.every(a => letters.includes(a)));
    if (set.posts) assert.deepEqual(set.posts.map(p => p[0]), letters, 'forum letters label whole posts, one per speaker');
    assert.ok(['phrase', 'content'].includes(set.short.mode));
    const full = scoreMixed(set, {fill: set.summary.blanks.map(b => b.accept[0]), picks: set.multi.answer, short: set.short.answer});
    assert.equal(full.total, 10, `${set.id} reference answers score 10`);
    assert.equal(scoreMixed(set, {}).total, 0, 'blank sheet scores 0');
  }
  const gm1 = GSAT_MIXED[0];
  const words = passageWords(gm1);
  const b47 = gm1.summary.blanks[0];
  assert.deepEqual(checkMixedBlank(b47, 'Consumers', words), {result: 'right', points: 2});
  assert.deepEqual(checkMixedBlank(b47, "'consumers'", words), {result: 'right', points: 2}, 'quotes around the answer are ignored');
  assert.deepEqual(checkMixedBlank(b47, 'consume', words), {result: 'form', points: 1}, 'right word, wrong form');
  assert.deepEqual(checkMixedBlank(b47, 'consumars', words), {result: 'spell', points: 1});
  assert.deepEqual(checkMixedBlank(b47, 'teenagers', words), {result: 'other', points: 0}, 'another passage word is a wrong choice');
  assert.equal(checkMixedBlank(b47, 'the consumers', words).points, 0, 'one word per blank');
  assert.equal(checkMixedBlank(GSAT_MIXED[2].summary.blanks[0], 'supposed', passageWords(GSAT_MIXED[2])).points, 0, 'a different real word is not a typo');
  // 多選 (n − 2k)/n × 4
  const opts = gm1.multi.options;
  assert.equal(multiScore(opts, ['B', 'E', 'F'], ['B', 'E', 'F']).points, 4);
  assert.equal(multiScore(opts, ['B', 'E'], ['B', 'E', 'F']).points, 2.67);
  assert.equal(multiScore(opts, ['A', 'B', 'C', 'D', 'E', 'F'], ['B', 'E', 'F']).points, 0, 'below zero counts as zero');
  assert.equal(multiScore(opts, [], ['B', 'E', 'F']).points, 0, 'nothing picked is zero');
  // 簡答
  assert.equal(checkShort(gm1.short, 'hands-on').points, 2);
  assert.equal(checkShort(gm1.short, '‘Hands on.’').points, 2);
  assert.equal(checkShort(gm1.short, 'The word is hands-on.').points, 2, 'framing words are not copying');
  assert.equal(checkShort(gm1.short, 'handson').points, 1, 'spelling slip');
  assert.deepEqual(checkShort(gm1.short, 'Every workshop is hands-on so you leave with'), {result: 'long', points: 1, extra: 7});
  assert.equal(checkShort(gm1.short, 'practical').points, 0);
  const gm2s = GSAT_MIXED[1].short;
  for (const ok of ["They weren't hungry at lunch.", "They didn't feel hungry.", 'They were not very hungry.', 'They were full.', 'They had no appetite.']) assert.equal(checkShort(gm2s, ok).points, 2, ok);
  assert.equal(checkShort(gm2s, 'They were not hungery.').points, 1, 'misspelling inside a sentence');
  assert.equal(checkShort(gm2s, 'They were hungry.').points, 0);
  const gm3s = GSAT_MIXED[2].short;
  assert.equal(checkShort(gm3s, "'make the most of'").points, 2);
  assert.equal(checkShort(gm3s, 'making the most of').points, 1, 'wrong form');
  assert.equal(checkShort(gm3s, 'make full use of').points, 0);
  // 內容型簡答：意思相同可自行改計滿分；phrase 型不行
  const set2 = GSAT_MIXED[1];
  const answers = {fill: set2.summary.blanks.map(b => b.accept[0]), picks: set2.multi.answer, short: 'The apples were not tasty enough.'};
  assert.equal(scoreMixed(set2, answers).total, 8);
  assert.equal(scoreMixed(set2, {...answers, shortCredit: true}).total, 10);
  assert.equal(scoreMixed(gm1, {fill: ['consumers', 'designed'], picks: ['B', 'E', 'F'], short: 'practical', shortCredit: true}).total, 8);
  // 紀錄：混合題以 10 分計，滿分才往後推；24 小時內重做只算練習
  const state = emptyWriting();
  assert.equal(recordItem(state, 'gm1', 7.67, t0).rating, 'again');
  const redo = recordItem(state, 'gm1', 10, t0 + 3 * HOUR);
  assert.ok(redo.practiceOnly);
  assert.equal(state.items.gm1.last, 7.67);
  assert.equal(state.items.gm1.n, 2);
  assert.equal(recordItem(state, 'gm1', 10, t0 + 2 * DAY).rating, 'good');
  assert.equal(recordItem(state, 'gm1', 11, t0 + 9 * DAY), null);
  assert.equal(recordItem(state, 'gt1', 7, t0), null, 'translation still caps at 4');
  const store = memory();
  saveWriting(store, state);
  assert.equal(readWriting(store).items.gm1.best, 10);
  resetWritingUi();
  const html = writingPanel('gsat', memory(), t0);
  assert.match(html, /data-bw-view="mixed"/);
  assert.match(html, /bw-passage/);
  assert.match(html, /data-bw-mblank="1"/);
  assert.match(html, /data-bw-pick="F"/);
  assert.match(html, /id="bw-short"/);
  assert.match(html, /混合題（10 分）怎麼給分/);
  assert.match(html, /建議 10 分鐘內完成/);
  resetWritingUi();
});

test('skipping walks forward through every item instead of bouncing between the first two', () => {
  const state = emptyWriting();
  const seen = [];
  let id = GSAT_MIXED[0].id;
  for (let i = 0; i < GSAT_MIXED.length; i++) { seen.push(id); id = skipTarget(state, GSAT_MIXED, id, t0).id; }
  assert.deepEqual(seen, GSAT_MIXED.map(x => x.id));
  assert.equal(id, GSAT_MIXED[0].id, 'wraps around after the last item');
  // 做過且未到期的題目會被跳過，優先找沒做過的
  recordItem(state, 'gt2', 3, t0);
  assert.equal(skipTarget(state, GSAT_TRANSLATION, 'gt1', t0 + HOUR).id, 'gt3');
});
