import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import { NEWS_REPORTS, NEWS_BY_ID } from '../dist/immersion/news_data.mjs';
import { MAGAZINE_FEATURES, MAGAZINE_BY_ID } from '../dist/immersion/magazine_data.mjs';
import { DRAMA_SCENES, DRAMA_BY_ID } from '../dist/immersion/drama_data.mjs';
import { JUNGLE_CATEGORIES, JUNGLE_DRILLS, JUNGLE_BY_ID } from '../dist/immersion/jungle_data.mjs';
import { SOCIAL_SCENARIOS, SCENARIO_BY_ID, REGISTER_SHIFTERS } from '../dist/immersion/connect_data.mjs';
import {
  DAY_MS,
  IMMERSION_KEY,
  PLAN_DURATIONS,
  buildDailyRoutine,
  captureCard,
  createEmptyState,
  createImmersionStore,
  dueCards,
  fourStrandsSummary,
  immersionSummary,
  matchDictation,
  normalizeEnglish,
  readImmersionState,
  recordConnectResult,
  recordDramaResult,
  recordJungleResult,
  recordMagazineResult,
  recordNewsResult,
  reviewCard,
  scheduleCard
} from '../dist/immersion/state.mjs';
import { createImmersionAudio } from '../dist/immersion/audio.mjs';
import {
  orderedChoices,
  renderConnectDetail,
  renderConnectHub,
  renderDramaDetail,
  renderJungleView,
  renderMagazineDetail,
  renderNewsDetail,
  renderRecallView,
  renderTodayView
} from '../dist/immersion/views.mjs';
import { STORAGE_KEYS, computeMasteryPassport, exportFullSiteBackup, restoreFullSiteBackup } from '../dist/mastery_passport.mjs';

const makeStorage = () => {
  const map = new Map();
  return { getItem: k => map.get(k) ?? null, setItem: (k, v) => map.set(k, v), map };
};

const T0 = Date.UTC(2026, 11, 22, 8, 0, 0);

test('1. American News corpus: 6 reports with Headlinese rules, Fact/Attribution/Framing sentences, full wrong-option feedback & anchor retells', () => {
  assert.equal(NEWS_REPORTS.length, 6);
  assert.equal(NEWS_BY_ID.size, 6);
  for (const item of NEWS_REPORTS) {
    assert.ok(item.headline && item.headlinePlain && item.headlineRules.length >= 2, item.id);
    assert.equal(item.sentences.length, 6, item.id);
    const roles = new Set(item.sentences.map(s => s.role));
    assert.ok(roles.has('fact') && roles.has('attribution') && roles.has('framing'), `${item.id} has all 3 media-literacy roles`);
    assert.ok(item.jargon.length >= 4, item.id);
    assert.equal(item.questions.length, 2, item.id);
    for (const q of item.questions) {
      assert.equal(q.options.length, 3);
      assert.ok(q.evidenceIndex >= 0 && q.evidenceIndex < item.sentences.length);
      assert.ok(q.why.length >= 20);
      for (let i = 0; i < q.options.length; i++) {
        if (i !== q.answer) assert.ok(q.wrong?.[String(i)]?.length >= 15, `${item.id} wrong opt ${i}`);
      }
    }
    assert.equal(item.retellGoals.length, 3);
    assert.ok(item.retellModel.length > 60);
  }
});

test('2. Long-Form Magazine corpus: 5 features with Lede/Nut-Graf/Concession/Synthesis rhetoric, idioms & wrong-option diagnoses', () => {
  assert.equal(MAGAZINE_FEATURES.length, 5);
  assert.equal(MAGAZINE_BY_ID.size, 5);
  for (const item of MAGAZINE_FEATURES) {
    assert.equal(item.paragraphs.length, 4, item.id);
    assert.deepEqual(item.paragraphs.map(p => p.rhetoric), ['lede', 'nutgraf', 'concession', 'synthesis'], item.id);
    assert.ok(item.lexicon.length >= 5, item.id);
    assert.equal(item.questions.length, 2, item.id);
    for (const q of item.questions) {
      assert.equal(q.options.length, 3);
      assert.ok(q.evidencePara >= 0 && q.evidencePara < 4);
      for (let i = 0; i < q.options.length; i++) {
        if (i !== q.answer) assert.ok(q.wrong?.[String(i)]?.length >= 15, `${item.id} wrong opt ${i}`);
      }
    }
    assert.ok(item.salonFrame && item.salonModel && item.salonChecks.length >= 2);
  }
});

test('3. American TV Drama corpus: 6 multi-turn scenes with Greenhouse/Jungle phonetics, subtext, role voices & questions', () => {
  assert.equal(DRAMA_SCENES.length, 6);
  assert.equal(DRAMA_BY_ID.size, 6);
  for (const sc of DRAMA_SCENES) {
    assert.equal(sc.characters.length, 2, sc.id);
    assert.ok(sc.turns.length >= 6, sc.id);
    const speakerSet = new Set(sc.characters.map(c => c.name));
    for (const t of sc.turns) {
      assert.ok(speakerSet.has(t.speaker), `${sc.id} valid speaker ${t.speaker}`);
      assert.ok(t.en && t.jungle && t.ipa && t.phonicsTag && t.zh && t.subtextZh, `${sc.id} complete turn metadata`);
    }
    assert.ok(sc.phrases.length >= 4);
    assert.equal(sc.questions.length, 2);
    for (const q of sc.questions) {
      for (let i = 0; i < q.options.length; i++) {
        if (i !== q.answer) assert.ok(q.wrong?.[String(i)]?.length >= 15);
      }
    }
  }
});

test('4. Cauldwell Jungle Decoding Lab: 24 connected-speech laws across 6 categories + dictation normalization', () => {
  assert.equal(JUNGLE_CATEGORIES.length, 6);
  assert.equal(JUNGLE_DRILLS.length, 24);
  assert.equal(JUNGLE_BY_ID.size, 24);
  for (const cat of JUNGLE_CATEGORIES) {
    assert.equal(JUNGLE_DRILLS.filter(d => d.category === cat.id).length, 4, `category ${cat.id} has 4 drills`);
  }
  for (const d of JUNGLE_DRILLS) {
    assert.ok(d.greenhouse && d.jungleDisplay && d.ipaGreenhouse && d.ipaJungle && d.lawZh && d.mouthTipZh);
    assert.ok(matchDictation(d.greenhouse, d.acceptVariants).matched, `${d.id} greenhouse matches self`);
  }
  assert.equal(normalizeEnglish("I'm gonna check—don't you?"), 'i am going to check do not you');
  assert.ok(matchDictation("I'm gonna grab a quick coffee before we start!", JUNGLE_DRILLS[0].acceptVariants).matched);
  assert.equal(matchDictation('totally unrelated words', JUNGLE_DRILLS[0].acceptVariants).matched, false);
});

test('5. Interpersonal & Heart-to-Heart simulator + 12 three-tier Register Shifters', () => {
  assert.equal(SOCIAL_SCENARIOS.length, 6);
  assert.equal(SCENARIO_BY_ID.size, 6);
  for (const sc of SOCIAL_SCENARIOS) {
    assert.equal(sc.turns.length, 3, sc.id);
    for (const turn of sc.turns) {
      assert.equal(turn.choices.length, 3);
      assert.deepEqual(turn.choices.map(c => c.tier).sort(), ['blunt', 'heart', 'warm']);
      for (const c of turn.choices) {
        assert.ok(c.text && c.reaction && c.coachZh.length >= 20);
      }
      const shuffled = orderedChoices(turn.choices, `${sc.id}-seed`);
      assert.equal(shuffled.length, 3);
    }
    assert.ok(sc.freePrompt && sc.freeModel);
  }
  assert.equal(REGISTER_SHIFTERS.length, 12);
  for (const reg of REGISTER_SHIFTERS) {
    assert.ok(reg.act && reg.textbook && reg.warm && reg.heart && reg.whyZh);
    assert.equal(new Set([reg.textbook, reg.warm, reg.heart]).size, 3);
  }
});

test('6. Adaptive SRS scheduling prevents same-day inflation, resets on lapse, and supports capture', () => {
  const state = createEmptyState(T0);
  const cap = captureCard(state, { id: 'custom-1', phrase: 'in your corner', meaningZh: '永遠站在你這邊', context: 'I am always in your corner.', source: '交心交流' }, T0);
  assert.equal(cap.added, true);
  assert.equal(captureCard(state, { id: 'custom-1', phrase: 'in your corner', meaningZh: 'dup' }, T0).added, false);

  const r1 = reviewCard(state, 'custom-1', 3, T0);
  assert.equal(r1.advanced, true);
  assert.equal(r1.intervalDays, 1);

  // Early retry 2 hours later must NOT inflate interval!
  const early = reviewCard(state, 'custom-1', 4, T0 + 2 * 3600_000);
  assert.equal(early.advanced, false);
  assert.equal(state.deck['custom-1'].stability, 1);

  // Due 1 day later -> advances to 3 days
  const r2 = reviewCard(state, 'custom-1', 3, T0 + DAY_MS);
  assert.equal(r2.advanced, true);
  assert.equal(r2.intervalDays, 3);

  // Lapse (Again = 1) resets reps to 0 and interval back to 1 day
  const lapse = reviewCard(state, 'custom-1', 1, T0 + 4 * DAY_MS);
  assert.equal(lapse.advanced, true);
  assert.equal(lapse.card.reps, 0);
  assert.equal(lapse.card.lapses, 1);
  assert.equal(lapse.intervalDays, 1);

  // Easy on fresh card gives 4-day jump
  const easy = scheduleCard({ id: 'x', stability: 0, difficulty: 5, reps: 0, lapses: 0, dueAt: T0, lastReviewedAt: 0 }, 4, T0);
  assert.equal(easy.intervalDays, 4);
});

test('7. Paul Nation Four Strands balance tracker & 10/20/35-minute daily routines', () => {
  const state = createEmptyState(T0);
  assert.equal(fourStrandsSummary(state).total, 0);
  recordNewsResult(state, 'news-fed', { blindCorrect: 1, blindTotal: 1, literacyCorrect: 1, retellDone: true }, T0);
  recordMagazineResult(state, 'mag-thirdplace', { quizCorrect: 2, quizTotal: 2, xrayUsed: true, salonDone: true }, T0);
  recordDramaResult(state, 'drama-diner', { blindCorrect: 1, subtextCorrect: 1, shadowedTurn: 1 }, T0);
  recordJungleResult(state, 'jg-01', true, T0);
  recordConnectResult(state, 'conn-empathy', { trust: 95, completed: true, freeDone: true }, T0);

  const summary = fourStrandsSummary(state);
  assert.ok(summary.total >= 9);
  assert.ok(summary.rows.every(r => r.count >= 2), 'all 4 Nation strands receive credit across pillars');

  for (const min of PLAN_DURATIONS) {
    const routine = buildDailyRoutine(state, min, T0);
    assert.ok(routine.length >= 2);
    if (min === 35) assert.ok(routine.some(t => t.href.startsWith('#magazine/')) && routine.some(t => t.href.startsWith('#news/')));
  }
});

test('8. Views enforce blind-listening gates, escape untrusted drafts, and render without undefined artifacts', () => {
  const state = createEmptyState(T0);
  const newsLocked = renderNewsDetail(NEWS_REPORTS[0], state, { newsAnswers: {} });
  assert.match(newsLocked, /盲聽保護中/);
  assert.ok(!newsLocked.includes(NEWS_REPORTS[0].sentences[0].en), 'blind transcript hidden before Q1');

  const newsUnlocked = renderNewsDetail(NEWS_REPORTS[0], state, { newsAnswers: { 0: 0 }, retellMode: true, retellDraft: '<img src=x onerror=alert(1)>' });
  assert.ok(newsUnlocked.includes(NEWS_REPORTS[0].sentences[0].en));
  assert.ok(!newsUnlocked.includes('<img src=x'));
  assert.ok(newsUnlocked.includes('&lt;img src=x'));

  const dramaLocked = renderDramaDetail(DRAMA_SCENES[0], state, {});
  assert.match(dramaLocked, /Pass 1 · 無字幕盲聽挑戰/);
  assert.ok(!dramaLocked.includes(DRAMA_SCENES[0].turns[0].subtextZh));

  const dramaOpen = renderDramaDetail(DRAMA_SCENES[0], state, { dramaUnlocked: true, dramaMuteRole: 'Maya' });
  assert.ok(dramaOpen.includes(DRAMA_SCENES[0].turns[0].jungle));
  assert.ok(dramaOpen.includes(DRAMA_SCENES[0].turns[0].subtextZh));

  for (const html of [
    renderTodayView(state, T0),
    renderMagazineDetail(MAGAZINE_FEATURES[0], state, { magXray: true }),
    renderJungleView(state, { jungleId: 'jg-05', jungleRevealedId: 'jg-05' }),
    renderConnectHub(state, { connectTab: 'registers' }),
    renderConnectDetail(SOCIAL_SCENARIOS[0], state, {}),
    renderRecallView(state, { recallFilter: 'due' }, T0)
  ]) {
    assert.ok(!/undefined|\[object Object\]/.test(html), 'no undefined or object coercion in rendered HTML');
  }
});

test('9. Corrupt storage, future schema protection, and Mastery Passport full-site backup round-trip', () => {
  const badStore = makeStorage();
  badStore.setItem(IMMERSION_KEY, '{broken json');
  const loadedBad = readImmersionState(badStore, T0);
  assert.equal(loadedBad.corrupt, true);
  const guarded = createImmersionStore(badStore, () => T0);
  guarded.update(s => { s.planMinutes = 35; });
  assert.equal(guarded.temporary, true);
  assert.equal(badStore.getItem(IMMERSION_KEY), '{broken json', 'never overwrites corrupt store');

  const futureStore = makeStorage();
  futureStore.setItem(IMMERSION_KEY, '{"version":99}');
  const guardedFuture = createImmersionStore(futureStore, () => T0);
  guardedFuture.update(s => { s.planMinutes = 10; });
  assert.equal(futureStore.getItem(IMMERSION_KEY), '{"version":99}', 'never downgrades future schema');

  const live = makeStorage();
  const st = createImmersionStore(live, () => T0);
  st.update((s, now) => {
    recordNewsResult(s, 'news-fed', { blindCorrect: 1, blindTotal: 1, retellDone: true }, now);
    recordConnectResult(s, 'conn-heart', { trust: 95, completed: true, freeDone: true }, now);
  });
  assert.ok(STORAGE_KEYS.includes(IMMERSION_KEY));
  const passport = computeMasteryPassport(live);
  assert.equal(passport.immersion.newsDone, 1);
  assert.equal(passport.immersion.connectDone, 1);
  assert.equal(passport.hasAnyProgress, true);

  const restored = makeStorage();
  assert.ok(restoreFullSiteBackup(exportFullSiteBackup(live), restored).ok);
  assert.deepEqual(immersionSummary(restored, T0), immersionSummary(live, T0));
});

test('10. Audio engine picks en-US voice, handles missing voices gracefully, and plays muted role-play beats', () => {
  const silent = createImmersionAudio({ speechSynthesis: { getVoices: () => [] } });
  assert.equal(silent.hasVoice(), false);
  let doneFlag = null;
  assert.equal(silent.speak('Hello', {}, ok => { doneFlag = ok; }), false);
  assert.equal(doneFlag, false);

  const spoken = [];
  class FakeUtt {
    constructor(text) { this.text = text; }
  }
  const fakeEnv = {
    SpeechSynthesisUtterance: FakeUtt,
    speechSynthesis: {
      getVoices: () => [{ lang: 'en-GB', localService: true }, { lang: 'en-US', localService: true, name: 'US Local' }],
      cancel: () => {},
      speak: utt => { spoken.push(utt); utt.onend?.(); }
    }
  };
  const audio = createImmersionAudio(fakeEnv);
  assert.equal(audio.pickVoice().name, 'US Local');
  assert.equal(audio.speak('Test line', { rate: 1.1, pitch: 0.95 }), true);
  assert.equal(spoken.length, 1);
  assert.equal(spoken[0].rate, 1.1);
});

test('11. Wa theme compliance, Service Worker shell coverage, and 100% dist/ <-> site/dist/ byte parity', async () => {
  const html = fs.readFileSync('dist/immersion/index.html', 'utf8');
  const boot = html.indexOf('theme.js');
  const firstCss = html.indexOf('rel="stylesheet"');
  assert.ok(boot > 0 && boot < firstCss, 'theme.js runs before stylesheets');
  assert.match(html, /theme\.css\?v=[^"]+">\s*<\/head>/, 'theme.css is loaded last');
  assert.match(html, /brand\/favicon\.svg/);
  assert.match(html, /brand\/apple-touch-icon\.png/);

  const css = fs.readFileSync('dist/immersion/immersion.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  assert.doesNotMatch(css, /:\s*[^;{}]*#[0-9a-fA-F]{3,6}\b/, 'immersion.css uses zero hard-coded hex colors');

  const sw = fs.readFileSync('dist/sw.js', 'utf8');
  const root = new URL('../dist/immersion/', import.meta.url);
  for (const file of await readdir(root)) {
    const a = await readFile(new URL(file, root));
    const b = await readFile(new URL('../site/dist/immersion/' + file, import.meta.url));
    assert.equal(a.compare(b), 0, `byte parity for immersion/${file}`);
    assert.ok(sw.includes(`immersion/${file}`), `sw.js precaches immersion/${file}`);
  }
});
