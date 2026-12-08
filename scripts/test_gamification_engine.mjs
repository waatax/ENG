import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  GAMIFICATION_KEY,
  STATUS_TIERS,
  MYSTERY_REWARDS,
  ACHIEVEMENTS,
  GamificationMath,
  studyDay,
  readGamificationState,
  recordLearningAction,
  claimDailyQuest,
  toggleGamificationPref,
  rollMysteryReward,
  renderGamificationHud,
  renderGamificationBanner,
  renderGamificationDashboard
} from '../dist/game_juice.mjs';
import { STORAGE_KEYS, exportFullSiteBackup, restoreFullSiteBackup } from '../dist/mastery_passport.mjs';

function makeStore() {
  const m = new Map();
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(k, String(v)),
    removeItem: (k) => m.delete(k)
  };
}

test('GamificationMath computes exponential levels and SAPS Japanese status tiers', () => {
  assert.equal(GamificationMath.getLevel(0), 1);
  assert.equal(GamificationMath.getLevel(99), 1);
  assert.equal(GamificationMath.getLevel(100), 2);
  assert.equal(GamificationMath.getLevel(400), 3);
  assert.equal(GamificationMath.getLevel(1600), 5);
  assert.equal(GamificationMath.getProgress(0).status.title, STATUS_TIERS[0].title);
  assert.equal(GamificationMath.getProgress(1600).status.title, '句型職人');
  assert.equal(GamificationMath.getProgress(22500).status.title, '圓相大師');
});

test('Grace-period 4:00 AM streak, Freeze Shield protection, Rest Mode, and 5-day shield refill work ethically', () => {
  const store = makeStore();
  // 02:30 AM counts as previous day (4:00 AM grace window)
  assert.equal(studyDay(new Date(2026, 11, 8, 2, 30)), '2026-12-07');
  assert.equal(studyDay(new Date(2026, 11, 8, 5, 0)), '2026-12-08');

  // Day 1 active
  let res = recordLearningAction({ correct: true, xp: 15, storage: store, now: new Date(2026, 11, 1, 10, 0), silent: true });
  assert.equal(res.state.streak.currentStreak, 1);
  assert.equal(res.state.streak.freezeTokens, 1);

  // Skip Dec 2 -> active on Dec 3 automatically consumes Freeze Shield and keeps streak alive!
  res = recordLearningAction({ correct: true, xp: 15, storage: store, now: new Date(2026, 11, 3, 10, 0), silent: true });
  assert.equal(res.streakResult.protectedByFreeze, true);
  assert.equal(res.state.streak.currentStreak, 2);
  assert.equal(res.state.streak.freezeTokens, 0);

  // Enable Rest Mode -> skip Dec 4 & 5 -> active on Dec 6 preserves streak without losing it!
  toggleGamificationPref('restMode', store);
  res = recordLearningAction({ correct: true, xp: 15, storage: store, now: new Date(2026, 11, 6, 10, 0), silent: true });
  assert.equal(res.streakResult.protectedByRest, true);
  assert.equal(res.state.streak.currentStreak, 2);

  // Disable Rest Mode -> consecutive days 7, 8, 9 reach streak 5 -> auto refills +1 Freeze Shield!
  toggleGamificationPref('restMode', store);
  recordLearningAction({ correct: true, xp: 15, storage: store, now: new Date(2026, 11, 7, 10, 0), silent: true });
  recordLearningAction({ correct: true, xp: 15, storage: store, now: new Date(2026, 11, 8, 10, 0), silent: true });
  res = recordLearningAction({ correct: true, xp: 15, storage: store, now: new Date(2026, 11, 9, 10, 0), silent: true });
  assert.equal(res.state.streak.currentStreak, 5);
  assert.equal(res.state.streak.freezeTokens, 1);
});

test('Combo escalation, mistake-healer & night-owl achievements, daily quests, pity guarantee, and healthy break work', () => {
  const store = makeStore();
  const day = new Date(2026, 11, 8, 14, 0);

  // 5 consecutive right answers -> combo 5 unlocks first_spark + combo_5 and finishes daily_warmup + daily_retrieval
  let res;
  for (let i = 0; i < 5; i++) {
    res = recordLearningAction({ correct: true, xp: 15, storage: store, now: day, silent: true });
  }
  assert.equal(res.state.combo, 5);
  assert.ok(res.state.unlockedBadgeIds.includes('first_spark'));
  assert.ok(res.state.unlockedBadgeIds.includes('combo_5'));

  // Wrong answer resets combo and still awards +3 effort XP
  res = recordLearningAction({ correct: false, xp: 15, storage: store, now: day, silent: true });
  assert.equal(res.state.combo, 0);
  assert.equal(res.gainedXp, 3);

  // Mistake healed unlocks mistake_healer
  res = recordLearningAction({ correct: true, xp: 15, storage: store, now: day, silent: true, mistakeHealed: true });
  assert.ok(res.state.unlockedBadgeIds.includes('mistake_healer'));

  // Claim daily_warmup and daily_retrieval
  const claim1 = claimDailyQuest('daily_warmup', { storage: store, now: day, silent: true });
  assert.ok(claim1 && claim1.quest.isClaimed);
  // Cannot claim twice
  assert.equal(claimDailyQuest('daily_warmup', { storage: store, now: day, silent: true }), null);

  // Complete remaining actions up to 10 -> claim daily_mastery with transparent mystery roll
  for (let i = 0; i < 3; i++) {
    recordLearningAction({ correct: true, xp: 15, storage: store, now: day, silent: true });
  }
  const claim3 = claimDailyQuest('daily_mastery', { storage: store, now: day, silent: true, rand: () => 0.1 });
  assert.ok(claim3 && claim3.mystery);

  // Verify 3-roll hard pity guarantee (Ethics #06)
  const st = readGamificationState(store, day);
  st.mysteryPity = 2;
  const guaranteed = rollMysteryReward(st, () => 0.01);
  assert.notEqual(guaranteed.id, MYSTERY_REWARDS[0].id, '3rd roll must guarantee Rare+ reward via hard pity');

  // Late-night 01:30 unlocks secret night_owl achievement
  const nightRes = recordLearningAction({ correct: true, xp: 15, storage: store, now: new Date(2026, 11, 8, 1, 30), silent: true });
  assert.ok(nightRes.state.unlockedBadgeIds.includes('night_owl'));

  // Healthy break reminder fires at 40th action in a day (Ethics #02)
  const breakStore = makeStore();
  let breakTriggered = false;
  for (let i = 0; i < 40; i++) {
    const r = recordLearningAction({ correct: true, xp: 10, storage: breakStore, now: day, silent: true });
    if (r.needsHealthyBreak) breakTriggered = true;
  }
  assert.equal(breakTriggered, true);
});

test('Ethical opt-out prefs, full-site backup round-trip, Japanese --wa-* CSS compliance, and page wiring hold', () => {
  const store = makeStore();
  toggleGamificationPref('sound', store);
  toggleGamificationPref('motion', store);
  const st = readGamificationState(store);
  assert.equal(st.prefs.sound, false);
  assert.equal(st.prefs.motion, false);

  // Full-site backup includes GAMIFICATION_KEY
  assert.ok(STORAGE_KEYS.includes(GAMIFICATION_KEY));
  const copy = makeStore();
  assert.ok(restoreFullSiteBackup(exportFullSiteBackup(store), copy).ok);
  assert.deepEqual(readGamificationState(copy).prefs, st.prefs);

  // Renderers produce clean HTML with expected hooks
  const hud = renderGamificationHud(st);
  const banner = renderGamificationBanner(st);
  const dash = renderGamificationDashboard(st);
  assert.match(hud, /data-gq-toggle="sound"/);
  assert.match(banner, /OCTALYSIS × GAME FEEL/);
  assert.match(dash, /健康倫理與心流護欄/);
  assert.equal(ACHIEVEMENTS.length, 8);

  // CSS strictly uses --wa-* tokens (no hardcoded solid #rrggbb hex colors!)
  const css = fs.readFileSync('dist/gamification_hub.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  assert.doesNotMatch(css, /#[0-9a-fA-F]{6}\b/, 'gamification_hub.css must use only --wa-* semantic tokens');

  // HTML loads gamification_hub.css BEFORE theme.css
  const indexHtml = fs.readFileSync('dist/index.html', 'utf8');
  const questHtml = fs.readFileSync('dist/quest/index.html', 'utf8');
  assert.ok(indexHtml.indexOf('gamification_hub.css') > 0 && indexHtml.indexOf('gamification_hub.css') < indexHtml.indexOf('theme.css'));
  assert.ok(questHtml.indexOf('gamification_hub.css') > 0 && questHtml.indexOf('gamification_hub.css') < questHtml.indexOf('theme.css'));

  // 100% byte parity between dist/ and site/dist/
  for (const rel of ['game_juice.mjs', 'gamification_hub.css', 'learning_hub.mjs', 'home_experience.mjs', 'app.js', 'jh_path.mjs', 'mastery_passport.mjs', 'index.html', 'quest/index.html', 'sw.js']) {
    assert.ok(fs.readFileSync(`dist/${rel}`).equals(fs.readFileSync(`site/dist/${rel}`)), `Parity failed for ${rel}`);
  }
});
