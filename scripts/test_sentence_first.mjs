import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile, readdir} from 'node:fs/promises';
import {BY_ID, CATEGORIES, CONVERSATIONS, CORE, DAILY, listeningChoices, matchesAnswer, normalize, searchDaily, wordTiles} from '../dist/sentences/catalog.mjs';
import {PATTERNS, buildSentence} from '../dist/sentences/patterns.mjs';
import {DAY, MINUTES, SENTENCE_KEY, createStore, dueTasks, localDate, makePlan, metrics, readState, recordPractice, schedule, selectPlan, sentenceProgress} from '../dist/sentences/state.mjs';
import {createSpeech} from '../dist/sentences/speech.mjs';
import {exportFullSiteBackup, restoreFullSiteBackup} from '../dist/mastery_passport.mjs';

const newStorage = () => {
  const data = new Map();
  return {getItem: key => data.get(key) ?? null, setItem: (key, raw) => data.set(key, raw)};
};
const midnight = new Date(2026, 11, 9, 8).getTime();
const promote = (state, id, skill, now, grade = 4, method = 'objective') =>
  recordPractice(state, {id, skill, grade, method, seconds: 8, now});

test('30 core and 300 daily entries have stable IDs, bilingual glosses, and independent roles', () => {
  assert.equal(DAILY.length, 300);
  assert.equal(CORE.length, 30);
  assert.equal(BY_ID.size, 330);
  assert.equal(new Set(DAILY.map(item => normalize(item.en))).size, 300);
  assert.equal(CATEGORIES.length, 15);
  for (const {id} of CATEGORIES) assert.equal(DAILY.filter(item => item.category === id).length, 20);
  for (const [index, item] of DAILY.entries()) {
    assert.equal(item.id, 'DAILY-' + String(index + 1).padStart(3, '0'));
    assert.ok(item.en && /\p{Script=Han}/u.test(item.zh) && item.usage);
    assert.ok(item.chunks.length >= 1 && item.chunks.every(chunk => chunk[0] && chunk[1]));
    assert.equal(item.language, 'en-US');
    assert.equal(item.version, 1);
    assert.equal(listeningChoices(item).filter(option => option.id === item.id).length, 1);
    assert.equal(new Set(listeningChoices(item).map(option => option.zh)).size, 3);
  }
  const examples = [];
  for (const [index, item] of CORE.entries()) {
    assert.equal(item.id, 'CORE-' + String(index + 1).padStart(3, '0'));
    assert.equal(BY_ID.get(item.dailyId).en, item.en);
    assert.ok(item.frame && item.grammar && item.ipa);
    assert.equal(item.examples.length, 5);
    assert.ok(item.examples.every(([en, zh]) => /[A-Za-z]/u.test(en) && /\p{Script=Han}/u.test(zh)));
    examples.push(...item.examples.map(([en]) => normalize(en)));
  }
  assert.equal(new Set(examples).size, 150);
});

test('search combines category, level, bilingual query and favorites', () => {
  assert.deepEqual(searchDaily({category: '10', query: '退房 CHECKOUT', level: 'A1'}, []).map(item => item.id), ['DAILY-183']);
  assert.deepEqual(searchDaily({onlySaved: true}, ['DAILY-101']).map(item => item.id), ['DAILY-101']);
  assert.deepEqual(searchDaily({query: '無此句子'}, []), []);
});

test('text matching accepts punctuation and contractions, preserves negation and unique word tiles', () => {
  assert.ok(matchesAnswer(' I AM from Taiwan! ', ["I'm from Taiwan."]));
  assert.ok(matchesAnswer('I’d said', ['I had said']));
  assert.ok(matchesAnswer('I can not find my keys', ["I can't find my keys."]));
  assert.ok(!matchesAnswer('I can find my keys', ["I can't find my keys."]));
  const tiles = wordTiles('I saw what I saw.');
  assert.equal(new Set(tiles.map(item => item.index)).size, 5);
  assert.deepEqual(tiles.sort((a,b) => a.index-b.index).map(item => item.word), ['I', 'saw', 'what', 'I', 'saw']);
});

test('3,200 unique sentence permutations and eight three-turn conversations have valid lesson links', () => {
  const outputs = new Set();
  for (const pattern of PATTERNS) {
    assert.ok(BY_ID.has(pattern.core));
    for (const first of pattern.slots[0].keys()) {
      for (const second of pattern.slots[1].keys()) {
        for (const form of pattern.forms.keys()) {
          const result = buildSentence(pattern, first, second, form);
          assert.match(result, /^[A-Z].+[.?]$/);
          assert.doesNotMatch(result, /[{}]|\bundefined\b/);
          outputs.add(normalize(result));
        }
      }
    }
  }
  assert.equal(outputs.size, 3200);
  assert.equal(CONVERSATIONS.length, 8);
  for (const {turns} of CONVERSATIONS) {
    assert.equal(turns.length, 3);
    assert.deepEqual(turns.map(turn => turn.hint), [true, false, false]);
    assert.ok(turns.every(turn => turn.card?.id && turn.goal));
  }
});

test('SM-2 intervals advance after due retrieval, lapses reset and skills remain separate', () => {
  const note = schedule(null, 5, midnight);
  assert.equal(note.interval, 1);
  assert.equal(schedule(note, 5, midnight + DAY).interval, 6);
  assert.equal(schedule(note, 1, midnight + DAY).reps, 0);
  assert.equal(schedule(note, 1, midnight + DAY).ease, note.ease);
  const state = readState(newStorage());
  assert.deepEqual(sentenceProgress(state, 'CORE-001', midnight), {completed: false, mastered: false});
  assert.ok(promote(state, 'CORE-001', 'translation', midnight));
  assert.ok(!promote(state, 'CORE-001', 'translation', midnight + 1000));
  assert.ok(promote(state, 'CORE-001', 'listening', midnight));
  const tomorrow = midnight + DAY;
  assert.equal(dueTasks(state, tomorrow).length, 2);
  assert.ok(!sentenceProgress(state, 'CORE-001', tomorrow).mastered);
  promote(state, 'CORE-001', 'translation', tomorrow);
  promote(state, 'CORE-001', 'listening', tomorrow);
  assert.deepEqual(sentenceProgress(state, 'CORE-001', tomorrow), {completed: true, mastered: true});
  assert.deepEqual(sentenceProgress(state, 'DAILY-001', tomorrow), {completed: false, mastered: false});
  assert.equal(state.xp, 12);
  assert.equal(state.totalSeconds, 32);
});

test('wrong items appear for immediate repair and lead due work without inflating accuracy', () => {
  const state = readState(newStorage());
  promote(state, 'CORE-001', 'translation', midnight, 1);
  promote(state, 'CORE-002', 'translation', midnight, 4);
  assert.equal(dueTasks(state, midnight).length, 0);
  assert.equal(dueTasks(state, midnight, true)[0].id, 'CORE-001');
  assert.equal(dueTasks(state, midnight + DAY)[0].id, 'CORE-001');
  assert.deepEqual(metrics(state, CORE, midnight).translation, [1, 2]);
  promote(state, 'CORE-002', 'speaking', midnight, 3, 'self');
  assert.deepEqual(metrics(state, CORE, midnight).speaking, [0, 0]);
  assert.deepEqual(metrics(state, CORE, midnight).speakingSelf, [1, 1]);
});

test('adaptive plans support five durations, keep due work first and preserve completed tasks when changed', () => {
  const state = readState(newStorage());
  for (const minutes of MINUTES) {
    const plan = makePlan(state, minutes, CORE, DAILY, CONVERSATIONS, midnight);
    assert.equal(plan.minutes, minutes);
    assert.equal(plan.date, localDate(midnight));
    assert.equal(plan.tasks[0].mode, 'flash');
    assert.ok(plan.tasks.length);
    assert.equal(new Set(plan.tasks.map(task => task.id + task.skill)).size, plan.tasks.length);
    if (minutes > 5) assert.ok(plan.tasks.some(task => task.mode === 'conversation'));
  }
  promote(state, 'DAILY-300', 'application', midnight, 1);
  selectPlan(state, 10, CORE, DAILY, CONVERSATIONS, midnight + DAY);
  const first = state.plan.tasks[0];
  assert.equal(first.id, 'DAILY-300');
  state.plan.done.push(0);
  selectPlan(state, 5, CORE, DAILY, CONVERSATIONS, midnight + DAY);
  assert.deepEqual(state.plan.done, [0]);
  assert.deepEqual(state.plan.tasks[0], first);
});

test('consecutive writes, storage failure, and full backup preserve learning data', async () => {
  const storage = newStorage();
  storage.setItem('english-quest-game-v2', JSON.stringify({xp: 12}));
  const store = createStore(storage, null);
  await Promise.all([store.update(state => promote(state, 'CORE-001', 'reading', midnight)),
    store.update(state => state.favorites.push('DAILY-002'))]);
  const backup = exportFullSiteBackup(storage);
  const restored = newStorage();
  assert.ok(restoreFullSiteBackup(backup, restored).ok);
  assert.equal(readState(restored).records['CORE-001:reading'].reps, 1);
  assert.deepEqual(readState(restored).favorites, ['DAILY-002']);
  assert.deepEqual(JSON.parse(restored.getItem('english-quest-game-v2')), {xp: 12});
  const failing = createStore({getItem: () => null, setItem: () => { throw Error('denied'); }}, null);
  await failing.update(state => state.favorites.push('DAILY-001'));
  assert.ok(failing.temporary);
  assert.deepEqual(failing.state.favorites, ['DAILY-001']);
  storage.setItem(SENTENCE_KEY, '{"version":99}');
  await store.update(state => state.favorites.push('DAILY-001'));
  assert.equal(storage.getItem(SENTENCE_KEY), '{"version":99}');
});

test('speech ignores remote synthesis and requires local recognition availability', async () => {
  class VoiceResult {}
  const messages = [];
  const speech = createSpeech({
    speechSynthesis: {getVoices: () => [{lang: 'en-US', localService: false}], speak: () => assert.fail()},
    SpeechSynthesisUtterance: VoiceResult,
  });
  assert.equal(speech.speak('Hello', 1, value => messages.push(value)), false);
  await speech.recognize({ended: message => messages.push(message)});
  assert.equal(messages[0], false);
  assert.match(messages[1], /裝置端英文辨識/);
});

test('static deployment copies are byte-identical and shell references exist', async () => {
  const root = new URL('../dist/sentences/', import.meta.url);
  for (const file of await readdir(root)) {
    const expected = await readFile(new URL(file, root));
    const mirror = await readFile(new URL('../site/dist/sentences/' + file, import.meta.url));
    assert.equal(expected.compare(mirror), 0, file);
    if (!file.endsWith('.html')) assert.match(await readFile(new URL('../dist/sw.js', import.meta.url), 'utf8'), new RegExp('sentences/' + file.replace('.', '\\.')));
  }
});
