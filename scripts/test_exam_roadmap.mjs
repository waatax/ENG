// 從小白到母語級英美考試全景（19 考制＋10 題型體驗）與八階段學習資料方案自動化測試。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { STAGES, STAGE_BY_ID } from '../dist/path/stages.mjs';
import {
  ATLAS_CHECKED_AT, EXAM_AXES, GOAL_TRACKS, EXAM_ATLAS, EXAM_BY_ID,
  EXAM_SAMPLERS, EXAM_MYTHS, BEYOND_EXAMS_CHECKLIST
} from '../dist/path/exams_data.mjs';
import {
  FOUR_STRANDS, BUDGET_TIERS, BLUEPRINT_GOALS, STAGE_MATERIALS, STAGE_MAT_BY_ID,
  AMERICAN_WRITING_LADDER, AMERICAN_SPEECH_LADDER, EXAM_PREP_KITS, generateStudyBlueprint
} from '../dist/path/materials_data.mjs';
import {
  examsView, materialsView, stageExamPreview, samplerOrder, isSamplerCorrect
} from '../dist/path/exams_views.mjs';
import { emptyPath } from '../dist/path/state.mjs';
import { EXTRA_LADDER_ROWS, BENCH_EXAMS } from '../dist/exam_benchmark_data.mjs';
import { renderExamBenchmark } from '../dist/exam_benchmark.mjs';

const dist = new URL('../dist/', import.meta.url);
const site = new URL('../site/dist/', import.meta.url);

test('19-exam zero-to-native atlas covers all three axes, verified facts, and valid links', () => {
  assert.equal(ATLAS_CHECKED_AT, '2026-12-24');
  assert.equal(EXAM_AXES.length, 3);
  assert.equal(GOAL_TRACKS.length, 5);
  assert.equal(EXAM_ATLAS.length, 19);
  assert.equal(EXAM_BY_ID.size, 19);

  // Confirm all flagship US/UK/TW exams requested are present
  for (const id of ['yle', 'toefl_young', 'cap', 'gept', 'tve', 'gsat', 'toeic_lr', 'toeic_sw', 'det', 'toefl_ibt', 'ielts', 'cambridge_suite', 'sat', 'act', 'ap_lang', 'gre', 'gmat', 'lsat', 'actfl_opi']) {
    assert.ok(EXAM_BY_ID.has(id), `missing exam ${id}`);
  }

  for (const e of EXAM_ATLAS) {
    assert.ok(STAGE_BY_ID.has(e.stage), `${e.id} stage`);
    assert.ok(e.stages.every(s => STAGE_BY_ID.has(s)), `${e.id} stages`);
    assert.ok(['official', 'estimate', 'none'].includes(e.evidence), `${e.id} evidence`);
    assert.equal(e.skills.length, 4, `${e.id} 4 skills array`);
    assert.ok(e.skills.every(v => v === 0 || v === 1));
    assert.match(e.officialUrl, /^https:\/\//, `${e.id} official https url`);
    assert.ok(e.format.length > 20 && e.scoring.length > 15 && e.whyTake.length > 15 && e.blindSpot.length > 15, `${e.id} rich copy`);
    // Verify siteHref resolves to a real route or file
    if (e.siteHref.startsWith('../')) {
      const target = e.siteHref.slice(3).split('#')[0];
      if (target) assert.ok(existsSync(new URL(target.endsWith('.html') ? target : target + 'index.html', dist)), `${e.id} link ${e.siteHref}`);
    }
  }

  // Verify 2026 key exam updates are accurate
  const toefl = EXAM_BY_ID.get('toefl_ibt');
  assert.match(toefl.scoring, /1\.0–6\.0/);
  assert.match(toefl.format, /自適應/);
  assert.equal(toefl.evidence, 'official');

  const gmat = EXAM_BY_ID.get('gmat');
  assert.match(gmat.format, /移除 Sentence Correction/);
  assert.equal(gmat.evidence, 'none');

  const gre = EXAM_BY_ID.get('gre');
  assert.match(gre.format, /Analyze an Issue/);
  assert.match(gre.format, /Sentence Equivalence/);
  assert.equal(gre.evidence, 'none');

  const sat = EXAM_BY_ID.get('sat');
  assert.match(sat.format, /54 題/);
  assert.equal(sat.evidence, 'none');

  const lsat = EXAM_BY_ID.get('lsat');
  assert.match(lsat.format, /移除 Logic Games/);
});

test('10 original exam samplers have balanced option lengths, deterministic order, and full distractor reasons', () => {
  assert.equal(EXAM_SAMPLERS.length, 10);
  const seen = new Set();
  let longestCount = 0;

  for (const item of EXAM_SAMPLERS) {
    assert.ok(!seen.has(item.id), `duplicate ${item.id}`);
    seen.add(item.id);
    assert.ok(EXAM_BY_ID.has(item.exam), `${item.id} exam ref`);
    assert.equal(new Set(item.o).size, item.o.length, `${item.id} distinct options`);
    assert.ok(item.why.length >= 25 && item.cue.length >= 15, `${item.id} explanation`);

    const ord = samplerOrder(item);
    assert.deepEqual([...ord].sort((a, b) => a - b), item.o.map((_, i) => i));
    assert.deepEqual(ord, samplerOrder(item), 'order is deterministic');

    if (item.select === 2) {
      assert.equal(item.o.length, 6, `${item.id} GRE SE has 6 options`);
      for (let i = 2; i < 6; i++) assert.ok(item.wrong[i]?.length >= 10, `${item.id} wrong[${i}]`);
      assert.equal(isSamplerCorrect(item, [0, 1]), true);
      assert.equal(isSamplerCorrect(item, [1, 0]), true);
      assert.equal(isSamplerCorrect(item, [0, 2]), false);
    } else {
      assert.equal(item.o.length, 3, `${item.id} 3 options`);
      for (let i = 1; i < 3; i++) assert.ok(item.wrong[i]?.length >= 10, `${item.id} wrong[${i}]`);
      assert.equal(isSamplerCorrect(item, 0), true);
      assert.equal(isSamplerCorrect(item, 1), false);
      if (item.o[0].length > Math.max(item.o[1].length, item.o[2].length)) longestCount++;
    }
  }
  assert.ok(longestCount <= 3, `correct option is longest in ${longestCount}/9 single-choice samplers`);
});

test('8-stage study materials, writing/speech ladders, and 11 exam prep kits are complete', () => {
  assert.equal(FOUR_STRANDS.reduce((n, x) => n + x.pct, 0), 100);
  assert.equal(STAGE_MATERIALS.length, 8);
  assert.equal(STAGE_MAT_BY_ID.size, 8);
  assert.equal(AMERICAN_WRITING_LADDER.length, 4);
  assert.equal(AMERICAN_SPEECH_LADDER.length, 4);
  assert.equal(EXAM_PREP_KITS.length, 11);
  assert.equal(EXAM_MYTHS.length, 5);
  assert.equal(BEYOND_EXAMS_CHECKLIST.length, 4);

  for (const st of STAGES) {
    const mat = STAGE_MAT_BY_ID.get(st.id);
    assert.ok(mat, `missing materials for ${st.id}`);
    assert.ok(mat.resources.length >= 5, `${st.id} has >=5 resources`);
    assert.ok(mat.resources.some(r => r.tier === 'free'), `${st.id} has free resources`);
    for (const r of mat.resources) {
      assert.ok(['free', 'core', 'pro'].includes(r.tier), `${st.id} ${r.name}`);
      if (r.url) assert.match(r.url, /^https:\/\//);
    }
  }

  for (const kit of EXAM_PREP_KITS) {
    assert.ok(kit.officialFree.length >= 1 && kit.officialFree.every(o => /^https:\/\//.test(o.url)), `${kit.id} official`);
    assert.ok(kit.books.length >= 2 && kit.avoid.length > 15, `${kit.id} books & avoid`);
  }
});

test('blueprint generator adapts daily minutes, budget tiers, and target stages cleanly', () => {
  for (const stage of ['s1', 's4', 's6', 's8']) {
    for (const goal of BLUEPRINT_GOALS.map(g => g.id)) {
      for (const budget of BUDGET_TIERS.map(b => b.id)) {
        for (const minutes of [30, 60, 90, 120]) {
          const bp = generateStudyBlueprint({ stage, goal, budget, minutes });
          assert.equal(bp.dailySplit.reduce((n, x) => n + x.min, 0), minutes, `split sums to ${minutes}`);
          assert.ok(bp.stagePlans.length >= 1);
          assert.equal(bp.first30Days.length, 4);
          assert.ok(bp.plainText.includes('English Quest'));
          if (budget === 'free') {
            for (const sp of bp.stagePlans) {
              assert.ok(sp.resources.every(r => r.tier === 'free'), 'free budget filters paid tiers');
            }
          }
          if (budget === 'core') {
            for (const sp of bp.stagePlans) {
              assert.ok(sp.resources.every(r => r.tier !== 'pro'), 'core budget excludes pro tier');
            }
          }
        }
      }
    }
  }
});

test('all new exam/materials views and expanded benchmark ladder render cleanly with zero simplified CJK', () => {
  const s = emptyPath();
  s.stage = 's3';
  const ok = h => assert.doesNotMatch(h, /undefined|\[object|NaN|null/);

  for (const t of GOAL_TRACKS) {
    const html = examsView({ track: t.id, axis: 'all', samplerIdx: 0, smpAns: {}, smpPend: {} });
    ok(html);
    assert.ok(html.includes(t.label));
  }
  // Test answered single-choice & GRE 6-choose-2 sampler states
  ok(examsView({ track: 'all', axis: 'all', samplerIdx: 6, smpAns: { 'smp-gre-se': [0, 1] }, smpPend: {} }));
  ok(examsView({ track: 'all', axis: 'all', samplerIdx: 8, smpAns: { 'smp-gmat': 1 }, smpPend: {} }));

  ok(materialsView(s, { bpStage: 's1', bpGoal: 'native_c2', bpBudget: 'core', bpMinutes: 60 }));
  ok(materialsView(s, { bpStage: 's6', bpGoal: 'us_grad', bpBudget: 'free', bpMinutes: 90 }));
  for (const st of STAGES) ok(stageExamPreview(st.id));

  // Verify zero simplified CJK characters in newly authored copy
  const corpus = JSON.stringify([EXAM_AXES, GOAL_TRACKS, EXAM_ATLAS, EXAM_SAMPLERS, EXAM_MYTHS, BEYOND_EXAMS_CHECKLIST, STAGE_MATERIALS, AMERICAN_WRITING_LADDER, AMERICAN_SPEECH_LADDER, EXAM_PREP_KITS]);
  assert.doesNotMatch(corpus, /[这们说话时对问开关门见学习认识让应该没边]/u);

  // Verify benchmark ladder includes expanded international rows while preserving the 7 interactive benchmark exams
  assert.equal(BENCH_EXAMS.length, 7);
  assert.equal(EXTRA_LADDER_ROWS.length, 6);
  const mem = new Map();
  const benchHtml = renderExamBenchmark({ getItem: k => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, String(v)) });
  assert.match(benchHtml, /TOEFL 26/);
  assert.match(benchHtml, /IELTS/);
  assert.match(benchHtml, /劍橋五階/);
  assert.match(benchHtml, /LSAT \/ OPI/);
  assert.match(benchHtml, /path\/#exams/);
  assert.match(benchHtml, /path\/#materials/);
});

test('dist/ and site/dist/ maintain 100% byte parity for all updated roadmap and benchmark files', () => {
  const files = [
    'index.html', 'start.mjs', 'app.js', 'sw.js', 'theme.js',
    'home_experience.mjs', 'home_experience.css', 'learning_hub.mjs',
    'exam_benchmark.mjs', 'exam_benchmark_data.mjs',
    'path/index.html', 'path/path.css', 'path/app.mjs', 'path/views.mjs',
    'path/exams_data.mjs', 'path/materials_data.mjs', 'path/exams_views.mjs'
  ];
  for (const f of files) {
    assert.ok(readFileSync(new URL(f, dist)).equals(readFileSync(new URL(f, site))), `mirror parity failed: ${f}`);
  }
});
