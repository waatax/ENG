// 從小白到母語級英美考試全景（19 考制＋16 題型體驗＋Step-0 推理課）、八階段學習資料方案（62 項＋6 大 SOP）、
// 40 單元語用升級與遷移檢核、以及 8 階段中式英文診所（32 組對照＋16 題診斷）完整自動化測試。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { STAGES, STAGE_BY_ID } from '../dist/path/stages.mjs';
import { UNITS } from '../dist/path/views.mjs';
import {
  ATLAS_CHECKED_AT, EXAM_AXES, GOAL_TRACKS, EXAM_ATLAS, EXAM_BY_ID,
  EXAM_SAMPLERS, EXAM_MYTHS, BEYOND_EXAMS_CHECKLIST, NATIVE_REASONING_PLAYBOOK
} from '../dist/path/exams_data.mjs';
import {
  FOUR_STRANDS, BUDGET_TIERS, BLUEPRINT_GOALS, STAGE_MATERIALS, STAGE_MAT_BY_ID,
  AMERICAN_WRITING_LADDER, AMERICAN_SPEECH_LADDER, EXAM_PREP_KITS, TRAINING_PLAYBOOKS, generateStudyBlueprint
} from '../dist/path/materials_data.mjs';
import { UNIT_BOOSTERS } from '../dist/path/unit_boosters.mjs';
import { STAGE_CLINICS } from '../dist/path/stage_clinics.mjs';
import {
  CLINIC_KEY, emptyClinic, readClinic, updateClinic,
  recordUnitCheck, recordStageCheck, recordSamplerAnswer, toggleResourceDone, clinicSummary
} from '../dist/path/clinic_state.mjs';
import {
  examsView, materialsView, stageExamPreview, stageClinicSection, unitBoosterSection, samplerOrder, isSamplerCorrect
} from '../dist/path/exams_views.mjs';
import { emptyPath } from '../dist/path/state.mjs';
import { EXTRA_LADDER_ROWS, BENCH_EXAMS } from '../dist/exam_benchmark_data.mjs';
import { renderExamBenchmark } from '../dist/exam_benchmark.mjs';
import { STORAGE_KEYS, exportFullSiteBackup, restoreFullSiteBackup, computeMasteryPassport } from '../dist/mastery_passport.mjs';

const dist = new URL('../dist/', import.meta.url);
const site = new URL('../site/dist/', import.meta.url);
const memory = () => { const m = new Map(); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), m }; };

test('19-exam zero-to-native atlas covers all three axes, verified facts, Step-0 playbook, and valid links', () => {
  assert.equal(ATLAS_CHECKED_AT, '2026-12-24');
  assert.equal(EXAM_AXES.length, 3);
  assert.equal(GOAL_TRACKS.length, 5);
  assert.equal(EXAM_ATLAS.length, 19);
  assert.equal(EXAM_BY_ID.size, 19);
  assert.equal(NATIVE_REASONING_PLAYBOOK.steps.length, 4);
  assert.equal(NATIVE_REASONING_PLAYBOOK.compare.length, 4);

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
    if (e.siteHref.startsWith('../')) {
      const target = e.siteHref.slice(3).split('#')[0];
      if (target) assert.ok(existsSync(new URL(target.endsWith('.html') ? target : target + 'index.html', dist)), `${e.id} link ${e.siteHref}`);
    }
  }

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

test('16 original exam samplers (+60%) have balanced option lengths, deterministic order, and full distractor reasons', () => {
  assert.equal(EXAM_SAMPLERS.length, 16);
  const seen = new Set();
  let longestCount = 0;
  let singleCount = 0;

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
      singleCount++;
      assert.equal(item.o.length, 3, `${item.id} 3 options`);
      for (let i = 1; i < 3; i++) assert.ok(item.wrong[i]?.length >= 10, `${item.id} wrong[${i}]`);
      assert.equal(isSamplerCorrect(item, 0), true);
      assert.equal(isSamplerCorrect(item, 1), false);
      if (item.o[0].length > Math.max(item.o[1].length, item.o[2].length)) longestCount++;
    }
  }
  assert.ok(longestCount / singleCount <= 0.4, `correct option is longest in ${longestCount}/${singleCount} single-choice samplers`);
});

test('all 40 units have deep pragmatic boosters, stiff→natural upgrades, bonus chunks (+25%), and transfer checks (+50%)', () => {
  assert.equal(Object.keys(UNIT_BOOSTERS).length, 40);
  let longest = 0;
  for (const u of UNITS) {
    const b = UNIT_BOOSTERS[u.id];
    assert.ok(b, `missing booster for ${u.id}`);
    assert.ok(b.note.length >= 25, `${u.id} note`);
    assert.ok(b.upgrade.stiff.length >= 8 && b.upgrade.natural.length >= 8 && b.upgrade.why.length >= 15, `${u.id} upgrade`);
    assert.equal(b.bonusChunk.length, 2, `${u.id} bonusChunk`);
    assert.match(b.bonusChunk[0], /[A-Za-z]/);
    assert.match(b.bonusChunk[1], /[\u3400-\u9fff]/);
    const q = b.check;
    assert.equal(q.o.length, 3, `${u.id} check 3 options`);
    assert.equal(new Set(q.o).size, 3, `${u.id} distinct options`);
    assert.ok(q.wrong[1]?.length >= 10 && q.wrong[2]?.length >= 10, `${u.id} wrong notes`);
    assert.ok(q.why.length >= 15, `${u.id} why`);
    if (q.o[0].length > Math.max(q.o[1].length, q.o[2].length)) longest++;
  }
  assert.ok(longest / 40 <= 0.4, `unit booster correct option is longest in ${longest}/40`);
});

test('all 8 stages have mastery clinics with 32 L1 interference fixes and 16 diagnostic questions', () => {
  assert.equal(Object.keys(STAGE_CLINICS).length, 8);
  let totalFixes = 0, totalChecks = 0, longest = 0;
  const checkIds = new Set();
  for (const st of STAGES) {
    const c = STAGE_CLINICS[st.id];
    assert.ok(c, `missing clinic for ${st.id}`);
    assert.equal(c.levers.length, 3, `${st.id} 3 levers`);
    assert.equal(c.l1Fixes.length, 4, `${st.id} 4 L1 fixes`);
    assert.equal(c.checks.length, 2, `${st.id} 2 checks`);
    for (const f of c.l1Fixes) {
      totalFixes++;
      assert.ok(f.bad.length >= 6 && f.good.length >= 6 && f.why.length >= 15);
    }
    for (const q of c.checks) {
      totalChecks++;
      assert.ok(!checkIds.has(q.id), `duplicate ${q.id}`);
      checkIds.add(q.id);
      assert.equal(q.o.length, 3);
      assert.equal(new Set(q.o).size, 3);
      assert.ok(q.wrong[1]?.length >= 10 && q.wrong[2]?.length >= 10);
      assert.ok(q.why.length >= 15);
      if (q.o[0].length > Math.max(q.o[1].length, q.o[2].length)) longest++;
    }
  }
  assert.equal(totalFixes, 32);
  assert.equal(totalChecks, 16);
  assert.ok(longest / totalChecks <= 0.4, `stage clinic correct option is longest in ${longest}/${totalChecks}`);
});

test('8-stage study materials (62 resources, +35%), 6 SLA training playbooks, ladders, and 11 exam prep kits are complete', () => {
  assert.equal(FOUR_STRANDS.reduce((n, x) => n + x.pct, 0), 100);
  assert.equal(STAGE_MATERIALS.length, 8);
  assert.equal(STAGE_MAT_BY_ID.size, 8);
  assert.equal(AMERICAN_WRITING_LADDER.length, 4);
  assert.equal(AMERICAN_SPEECH_LADDER.length, 4);
  assert.equal(EXAM_PREP_KITS.length, 11);
  assert.equal(TRAINING_PLAYBOOKS.length, 6);
  assert.equal(EXAM_MYTHS.length, 5);
  assert.equal(BEYOND_EXAMS_CHECKLIST.length, 4);

  const totalResources = STAGE_MATERIALS.reduce((n, m) => n + m.resources.length, 0);
  assert.ok(totalResources >= 62, `expected >= 62 resources, got ${totalResources}`);

  for (const st of STAGES) {
    const mat = STAGE_MAT_BY_ID.get(st.id);
    assert.ok(mat, `missing materials for ${st.id}`);
    assert.ok(mat.resources.length >= 7, `${st.id} has >=7 resources`);
    assert.ok(mat.resources.some(r => r.tier === 'free'), `${st.id} has free resources`);
    for (const r of mat.resources) {
      assert.ok(['free', 'core', 'pro'].includes(r.tier), `${st.id} ${r.name}`);
      if (r.url) assert.match(r.url, /^https:\/\//);
    }
  }

  for (const pb of TRAINING_PLAYBOOKS) {
    assert.equal(pb.steps.length, 3, `${pb.id} 3 steps`);
    assert.ok(pb.title.length >= 10 && pb.who.length >= 10);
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

test('clinic state persists unit checks, stage checks, samplers, resources, survives corrupt data, and round-trips full-site backup', () => {
  assert.ok(STORAGE_KEYS.includes(CLINIC_KEY));
  const st = memory();
  const T0 = Date.UTC(2026, 11, 24, 2);
  updateClinic(c => {
    assert.equal(recordUnitCheck(c, 's1-u1', 0, T0), true);
    assert.equal(recordUnitCheck(c, 's1-u1', 1, T0 + 5), false, 'first answer only');
    assert.equal(recordStageCheck(c, 'cl-s5-1', 1, T0), true);
    assert.equal(recordSamplerAnswer(c, 'smp-gre-se', [0, 1], true, T0), true);
    assert.equal(toggleResourceDone(c, 's5:0'), true);
    assert.equal(toggleResourceDone(c, 's5:1'), true);
    assert.equal(toggleResourceDone(c, 's5:1'), false);
  }, { storage: st, now: T0 });

  const sum = clinicSummary(st);
  assert.deepEqual(sum, { unitDone: 1, unitRight: 1, stageDone: 1, stageRight: 0, samplersDone: 1, samplersRight: 1, resourcesChecked: 1 });
  assert.equal(computeMasteryPassport(st).hasAnyProgress, true);

  const copy = memory();
  assert.ok(restoreFullSiteBackup(exportFullSiteBackup(st), copy).ok);
  assert.deepEqual(readClinic(copy), readClinic(st));

  // Corrupt or newer version storage is never overwritten
  for (const raw of ['{bad', JSON.stringify({ version: 99, resources: ['s1:0'] })]) {
    const b = memory();
    b.setItem(CLINIC_KEY, raw);
    assert.equal(updateClinic(c => recordUnitCheck(c, 's1-u1', 0, T0), { storage: b }).saved, false);
    assert.equal(b.getItem(CLINIC_KEY), raw);
  }
});

test('all new exam/materials/clinic/booster views render cleanly with zero simplified CJK', () => {
  const s = emptyPath();
  s.stage = 's3';
  const c = emptyClinic();
  const ok = h => assert.doesNotMatch(h, /undefined|\[object|NaN|\bnull\b/);

  for (const t of GOAL_TRACKS) {
    const html = examsView({ track: t.id, axis: 'all', samplerIdx: 0, smpAns: {}, smpPend: {} }, c);
    ok(html);
    assert.ok(html.includes(t.label));
  }
  ok(examsView({ track: 'all', axis: 'all', samplerIdx: 11, smpAns: { 'smp-gre-se': [0, 1] }, smpPend: {} }, c));
  ok(examsView({ track: 'all', axis: 'all', samplerIdx: 15, smpAns: { 'smp-opi': 1 }, smpPend: {} }, c));

  ok(materialsView(s, { bpStage: 's1', bpGoal: 'native_c2', bpBudget: 'core', bpMinutes: 60, matSkill: 'all' }, c));
  ok(materialsView(s, { bpStage: 's6', bpGoal: 'us_grad', bpBudget: 'free', bpMinutes: 90, matSkill: 'listen' }, c));
  for (const st of STAGES) {
    ok(stageExamPreview(st.id));
    ok(stageClinicSection(st.id, c));
  }
  for (const u of UNITS) {
    ok(unitBoosterSection(u.id, UNIT_BOOSTERS[u.id], c));
  }

  const corpus = JSON.stringify([
    EXAM_AXES, GOAL_TRACKS, EXAM_ATLAS, EXAM_SAMPLERS, EXAM_MYTHS, BEYOND_EXAMS_CHECKLIST, NATIVE_REASONING_PLAYBOOK,
    STAGE_MATERIALS, AMERICAN_WRITING_LADDER, AMERICAN_SPEECH_LADDER, EXAM_PREP_KITS, TRAINING_PLAYBOOKS,
    UNIT_BOOSTERS, STAGE_CLINICS
  ]);
  assert.doesNotMatch(corpus, /[这们说话时对问开关门见学习认识让应该没边]/u);

  assert.equal(BENCH_EXAMS.length, 7);
  assert.equal(EXTRA_LADDER_ROWS.length, 6);
  const mem = new Map();
  const benchHtml = renderExamBenchmark({ getItem: k => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, String(v)) });
  assert.match(benchHtml, /TOEFL 26/);
  assert.match(benchHtml, /IELTS/);
  assert.match(benchHtml, /劍橋五階/);
  assert.match(benchHtml, /LSAT \/ OPI/);
});

test('dist/ and site/dist/ maintain 100% byte parity for all updated roadmap, booster, clinic, and benchmark files', () => {
  const files = [
    'index.html', 'start.mjs', 'app.js', 'sw.js', 'theme.js', 'mastery_passport.mjs',
    'home_experience.mjs', 'home_experience.css', 'learning_hub.mjs',
    'exam_benchmark.mjs', 'exam_benchmark_data.mjs',
    'path/index.html', 'path/path.css', 'path/app.mjs', 'path/views.mjs',
    'path/exams_data.mjs', 'path/materials_data.mjs', 'path/exams_views.mjs',
    'path/unit_boosters.mjs', 'path/stage_clinics.mjs', 'path/clinic_state.mjs'
  ];
  for (const f of files) {
    assert.ok(readFileSync(new URL(f, dist)).equals(readFileSync(new URL(f, site))), `mirror parity failed: ${f}`);
  }
});
