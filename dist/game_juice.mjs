// Octalysis × Game Feel × Ethical Gamification Engine for English Quest
// Grounded in Antigravity/Game: GAMIFICATION_CORE_THEORY, GamificationEngine.ts,
// 05_antipatterns_and_ethics (70/30 White-Hat/Black-Hat, SAPS, Ethics 10-Point Checklist),
// and 08_game_feel_and_sensory_juice (500ms Sensory Timeline, Web Audio synthesis, Spring Floaties, Confetti).

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const GAMIFICATION_KEY = 'eq_gamification_v1';

// SAPS Status Tiers (和風榮譽稱號 — Status > Stuff, zero marginal cost, enduring pride)
export const STATUS_TIERS = [
  { minLevel: 1, title: '初芽學徒', en: 'Sprout', badge: '🌱', tone: 'wakatake' },
  { minLevel: 3, title: '語感行者', en: 'Pathfinder', badge: '🍃', tone: 'asagi' },
  { minLevel: 5, title: '句型職人', en: 'Craftsman', badge: '🎋', tone: 'ai' },
  { minLevel: 8, title: '會考劍士', en: 'Challenger', badge: '⚔️', tone: 'yamabuki' },
  { minLevel: 12, title: '流暢達人', en: 'Fluent', badge: '✨', tone: 'fuji' },
  { minLevel: 16, title: '圓相大師', en: 'Ensō Master', badge: '👑', tone: 'sakura' }
];

// Transparent Variable Bonus Table (CD7 + Ethics #05/#06: disclosed odds + 3-roll hard pity!)
export const MYSTERY_REWARDS = [
  { id: 'spark_xp', label: '+25 XP 學習動能', chance: 70, xp: 25, coins: 10, shield: 0 },
  { id: 'double_xp', label: '+50 XP 雙倍靈感', chance: 20, xp: 50, coins: 20, shield: 0 },
  { id: 'freeze_shield', label: '+1 連勝凍結護盾', chance: 10, xp: 20, coins: 15, shield: 1 }
];

// ----------------------------------------------------------------------------
// 1. Exponential Progression Math (Level = floor(sqrt(xp / 100)) + 1)
// ----------------------------------------------------------------------------
export const GamificationMath = {
  getLevel(xp) {
    const n = Number(xp) || 0;
    if (n <= 0) return 1;
    return Math.floor(Math.sqrt(n / 100)) + 1;
  },
  getXPForLevel(level) {
    const lv = Math.max(1, Number(level) || 1);
    return Math.pow(lv - 1, 2) * 100;
  },
  getProgress(xp) {
    const safeXp = Math.max(0, Number(xp) || 0);
    const level = this.getLevel(safeXp);
    const currentLevelXP = this.getXPForLevel(level);
    const nextLevelXP = this.getXPForLevel(level + 1);
    const xpInLevel = safeXp - currentLevelXP;
    const xpNeededForNext = Math.max(1, nextLevelXP - currentLevelXP);
    const percent = Math.min(100, Math.max(0, Math.floor((xpInLevel / xpNeededForNext) * 100)));
    const status = [...STATUS_TIERS].reverse().find((t) => level >= t.minLevel) || STATUS_TIERS[0];
    return { level, currentLevelXP, nextLevelXP, xpInLevel, xpNeededForNext, percent, status };
  }
};

// Local Study Day with 4:00 AM Grace Window (Ethics & Habit Engineering: late-night study still counts!)
export function studyDay(now = new Date()) {
  const shifted = new Date(now.getTime() - 4 * 3600_000);
  return `${shifted.getFullYear()}-${String(shifted.getMonth() + 1).padStart(2, '0')}-${String(shifted.getDate()).padStart(2, '0')}`;
}

export function previousStudyDay(now = new Date()) {
  return studyDay(new Date(now.getTime() - 86_400_000));
}

// ----------------------------------------------------------------------------
// 2. Predicate-Driven Meaningful Achievements (Anti-Pattern AP1 Cure: effort-bound)
// ----------------------------------------------------------------------------
export const ACHIEVEMENTS = [
  {
    id: 'first_spark',
    title: '初心者的第一步',
    description: '完成首次主動提取或答題練習',
    icon: '🌱',
    rarity: 'Common',
    isSecret: false,
    predicate: (s) => s.totalActionsCount >= 1
  },
  {
    id: 'combo_5',
    title: '心流五連擊',
    description: '單次練習達成 5 題連續答對不中斷',
    icon: '⚡',
    rarity: 'Rare',
    isSecret: false,
    predicate: (s) => s.bestCombo >= 5
  },
  {
    id: 'mistake_healer',
    title: '錯題修復師',
    description: '完成一次「錯題專攻（Direct → Drill）」或修補 5 道錯題',
    icon: '🩹',
    rarity: 'Rare',
    isSecret: false,
    predicate: (s) => (s.customFlags?.mistakesHealed || 0) >= 1
  },
  {
    id: 'streak_3',
    title: '點燃星火',
    description: '連續學習打卡達到 3 天',
    icon: '🔥',
    rarity: 'Common',
    isSecret: false,
    predicate: (s) => s.streak.highestStreak >= 3
  },
  {
    id: 'streak_7',
    title: '習慣養成家',
    description: '連續學習打卡達到 7 天（穩固神經習慣）',
    icon: '🎋',
    rarity: 'Rare',
    isSecret: false,
    predicate: (s) => s.streak.highestStreak >= 7
  },
  {
    id: 'level_5',
    title: '句型職人',
    description: '累積學習經驗值突破等級 5（1,600 XP）',
    icon: '🏆',
    rarity: 'Epic',
    isSecret: false,
    predicate: (s) => GamificationMath.getLevel(s.xp) >= 5
  },
  {
    id: 'streak_30',
    title: '不可阻擋的傳奇',
    description: '累積連續 30 天穩定學習節奏',
    icon: '👑',
    rarity: 'Legendary',
    isSecret: false,
    predicate: (s) => s.streak.highestStreak >= 30
  },
  {
    id: 'night_owl',
    title: '深夜獨行者（隱藏彩蛋）',
    description: '於深夜 00:00–04:00 靜心完成一次練習（記得早點休息）',
    icon: '🦉',
    rarity: 'Epic',
    isSecret: true,
    predicate: (s, now = new Date()) => {
      const h = now.getHours();
      return h >= 0 && h < 4 && s.totalActionsCount >= 1;
    }
  }
];

export function generateDailyQuests() {
  return [
    {
      id: 'daily_warmup',
      title: '破冰首勝（< 90 秒啟動）',
      description: '完成今日第 1 次有效作答、閃卡回想或閉書提取',
      target: 1,
      current: 0,
      xpReward: 40,
      coinReward: 10,
      isClaimed: false
    },
    {
      id: 'daily_retrieval',
      title: '主動提取五連戰',
      description: '今日累積完成 5 次答對或主動提取練習',
      target: 5,
      current: 0,
      xpReward: 100,
      coinReward: 25,
      isClaimed: false
    },
    {
      id: 'daily_mastery',
      title: '心流深耕十回合',
      description: '今日累積完成 10 次學習互動，解鎖透明驚喜錦囊',
      target: 10,
      current: 0,
      xpReward: 180,
      coinReward: 45,
      isClaimed: false
    }
  ];
}

// ----------------------------------------------------------------------------
// 3. Zero-Asset Sensory Juice: Web Audio API + Haptics + Floating XP + Confetti
// ----------------------------------------------------------------------------
const PENTATONIC_HZ = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

export const SoundJuice = {
  ctx: null,
  getContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  },
  isEnabled(storage) {
    const s = readGamificationState(storage);
    return s.prefs.sound !== false;
  },
  playTone(freqStart, freqEnd, duration = 0.18, type = 'sine', peak = 0.14, delay = 0, storage = null) {
    if (!this.isEnabled(storage)) return;
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, now);
      if (freqEnd && freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(freqEnd, now + duration * 0.65);
      }
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // Audio blocked before user gesture
    }
  },
  playClick(storage = null) {
    this.playTone(1120, 1120, 0.035, 'sine', 0.045, 0, storage);
  },
  /** Harmonic Pitch Escalation: rises smoothly along a C-major pentatonic scale as combo climbs */
  playCoin(combo = 1, storage = null) {
    const idx = Math.min(PENTATONIC_HZ.length - 1, Math.max(0, (Number(combo) || 1) - 1));
    const base = PENTATONIC_HZ[idx];
    this.playTone(base, base * 1.25, 0.22, 'sine', 0.13, 0, storage);
  },
  playSuccess(storage = null) {
    this.playTone(587.33, 587.33, 0.12, 'sine', 0.12, 0, storage);
    this.playTone(880.0, 880.0, 0.22, 'sine', 0.13, 0.08, storage);
  },
  /** Gentle non-punitive low wooden knock on wrong answer */
  playError(storage = null) {
    this.playTone(165, 110, 0.16, 'triangle', 0.1, 0, storage);
  },
  playFire(storage = null) {
    this.playTone(330, 880, 0.2, 'triangle', 0.1, 0, storage);
  },
  playLevelUp(storage = null) {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playTone(f, f, 0.26, 'triangle', 0.16, i * 0.075, storage);
    });
  }
};

export const HapticFeedback = {
  trigger(pattern, storage = null) {
    if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return;
    const s = readGamificationState(storage);
    if (s.prefs.haptics === false) return;
    try {
      navigator.vibrate(pattern);
    } catch {}
  },
  lightTap(storage = null) { this.trigger(12, storage); },
  success(storage = null) { this.trigger([18, 32, 18], storage); },
  milestone(storage = null) { this.trigger([24, 36, 24, 36, 40], storage); }
};

export const VisualJuice = {
  canAnimate(storage = null) {
    if (typeof document === 'undefined' || typeof window === 'undefined') return false;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    const s = readGamificationState(storage);
    return s.prefs.motion !== false;
  },
  /** Floating +XP / Combo floatie (< 16ms optimistic response) */
  spawnFloatie(anchorEl, text, tone = 'xp', storage = null) {
    if (!this.canAnimate(storage) || !document.body) return;
    const el = document.createElement('div');
    el.className = `gq-floatie gq-floatie-${tone}`;
    el.textContent = text;
    el.setAttribute('aria-hidden', 'true');
    let x = window.innerWidth * 0.5;
    let y = window.innerHeight * 0.35;
    if (anchorEl && typeof anchorEl.getBoundingClientRect === 'function') {
      const r = anchorEl.getBoundingClientRect();
      if (r.width || r.height) {
        x = r.left + r.width / 2 + (Math.random() * 24 - 12);
        y = Math.max(48, r.top - 8);
      }
    }
    el.style.left = `${Math.round(x)}px`;
    el.style.top = `${Math.round(y)}px`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 950);
  },
  /** Non-intrusive Achievement / Level-Up / Milestone Toast */
  showToast(icon, title, subtitle = '', tone = 'good') {
    if (typeof document === 'undefined' || !document.body) return;
    let stack = document.querySelector('.gq-toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.className = 'gq-toast-stack';
      stack.setAttribute('aria-live', 'polite');
      document.body.appendChild(stack);
    }
    const toast = document.createElement('div');
    toast.className = `gq-toast gq-toast-${tone}`;
    toast.innerHTML = `<span class="gq-toast-icon" aria-hidden="true">${esc(icon)}</span><div><strong>${esc(title)}</strong>${subtitle ? `<small>${esc(subtitle)}</small>` : ''}</div>`;
    stack.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('is-leaving');
      setTimeout(() => toast.remove(), 260);
    }, 3400);
  },
  /** Lightweight Canvas 2D Confetti (Japanese traditional hues, milestones only!) */
  burstConfetti(storage = null) {
    if (!this.canAnimate(storage) || !document.body) return;
    const canvas = document.createElement('canvas');
    canvas.className = 'gq-confetti-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    document.body.appendChild(canvas);

    const style = getComputedStyle(document.documentElement);
    const colors = [
      style.getPropertyValue('--wa-wakatake-5').trim() || '#387f63',
      style.getPropertyValue('--wa-asagi-5').trim() || '#2c7d90',
      style.getPropertyValue('--wa-yamabuki-5').trim() || '#b47d1d',
      style.getPropertyValue('--wa-sakura-5').trim() || '#bf5878',
      style.getPropertyValue('--wa-fuji-5').trim() || '#7865ad'
    ];
    const particles = Array.from({ length: 64 }, (_, i) => {
      const fromLeft = i % 2 === 0;
      const angle = fromLeft ? -Math.PI * (0.18 + Math.random() * 0.25) : -Math.PI * (0.57 + Math.random() * 0.25);
      const speed = 7 + Math.random() * 8;
      return {
        x: fromLeft ? w * 0.14 : w * 0.86,
        y: h * 0.72,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        size: 5 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.22,
        color: colors[i % colors.length],
        alpha: 1
      };
    });

    let frames = 0;
    const tick = () => {
      frames++;
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.26;
        p.vx *= 0.99;
        p.rot += p.vrot;
        if (frames > 45) p.alpha = Math.max(0, p.alpha - 0.028);
        if (p.alpha > 0.02 && p.y < h + 20) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
          ctx.restore();
        }
      }
      if (alive && frames < 110) {
        requestAnimationFrame(tick);
      } else {
        canvas.remove();
      }
    };
    requestAnimationFrame(tick);
  }
};

// ----------------------------------------------------------------------------
// 4. Persistent State Engine (Pure + LocalStorage Adapter, Safe Against Corruption)
// ----------------------------------------------------------------------------
function browserStorage() {
  try {
    return globalThis.localStorage;
  } catch {
    return null;
  }
}

export function createInitialGamificationState(now = new Date()) {
  const today = studyDay(now);
  return {
    version: 1,
    xp: 0,
    coins: 0,
    combo: 0,
    bestCombo: 0,
    todayActions: 0,
    todayDay: today,
    streak: {
      currentStreak: 0,
      highestStreak: 0,
      lastActiveDate: '',
      freezeTokens: 1,
      restMode: false,
      totalCheckIns: 0,
      history: []
    },
    unlockedBadgeIds: [],
    quests: generateDailyQuests(),
    lastQuestResetDate: today,
    mysteryPity: 0,
    lastMysteryLabel: '',
    totalActionsCount: 0,
    prefs: {
      sound: true,
      motion: true,
      haptics: true
    },
    customFlags: {}
  };
}

export function readGamificationState(storage = null, now = new Date()) {
  const s = storage || browserStorage();
  const base = createInitialGamificationState(now);
  if (!s) return base;
  try {
    const raw = JSON.parse(s.getItem(GAMIFICATION_KEY) || 'null');
    if (!raw || typeof raw !== 'object') return base;
    const today = studyDay(now);
    const sameQuestDay = raw.lastQuestResetDate === today;
    const sameActionDay = raw.todayDay === today;
    const streakRaw = raw.streak && typeof raw.streak === 'object' ? raw.streak : {};
    const prefsRaw = raw.prefs && typeof raw.prefs === 'object' ? raw.prefs : {};
    return {
      ...base,
      xp: Number.isFinite(raw.xp) && raw.xp >= 0 ? Math.floor(raw.xp) : 0,
      coins: Number.isFinite(raw.coins) && raw.coins >= 0 ? Math.floor(raw.coins) : 0,
      combo: Number.isFinite(raw.combo) && raw.combo >= 0 ? Math.floor(raw.combo) : 0,
      bestCombo: Number.isFinite(raw.bestCombo) && raw.bestCombo >= 0 ? Math.floor(raw.bestCombo) : 0,
      todayActions: sameActionDay && Number.isFinite(raw.todayActions) ? Math.max(0, Math.floor(raw.todayActions)) : 0,
      todayDay: today,
      streak: {
        currentStreak: Number.isFinite(streakRaw.currentStreak) ? Math.max(0, Math.floor(streakRaw.currentStreak)) : 0,
        highestStreak: Number.isFinite(streakRaw.highestStreak) ? Math.max(0, Math.floor(streakRaw.highestStreak)) : 0,
        lastActiveDate: typeof streakRaw.lastActiveDate === 'string' ? streakRaw.lastActiveDate : '',
        freezeTokens: Number.isFinite(streakRaw.freezeTokens) ? Math.min(3, Math.max(0, Math.floor(streakRaw.freezeTokens))) : 1,
        restMode: !!streakRaw.restMode,
        totalCheckIns: Number.isFinite(streakRaw.totalCheckIns) ? Math.max(0, Math.floor(streakRaw.totalCheckIns)) : 0,
        history: Array.isArray(streakRaw.history) ? streakRaw.history.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)).slice(-30) : []
      },
      unlockedBadgeIds: Array.isArray(raw.unlockedBadgeIds)
        ? raw.unlockedBadgeIds.filter((id) => ACHIEVEMENTS.some((a) => a.id === id))
        : [],
      quests: sameQuestDay && Array.isArray(raw.quests) && raw.quests.length === 3
        ? raw.quests
        : generateDailyQuests(),
      lastQuestResetDate: today,
      mysteryPity: Number.isFinite(raw.mysteryPity) ? Math.max(0, Math.floor(raw.mysteryPity)) : 0,
      lastMysteryLabel: typeof raw.lastMysteryLabel === 'string' ? raw.lastMysteryLabel : '',
      totalActionsCount: Number.isFinite(raw.totalActionsCount) ? Math.max(0, Math.floor(raw.totalActionsCount)) : 0,
      prefs: {
        sound: prefsRaw.sound !== false,
        motion: prefsRaw.motion !== false,
        haptics: prefsRaw.haptics !== false
      },
      customFlags: raw.customFlags && typeof raw.customFlags === 'object' ? raw.customFlags : {}
    };
  } catch {
    return base;
  }
}

export function saveGamificationState(state, storage = null) {
  const s = storage || browserStorage();
  if (!s) return false;
  try {
    s.setItem(GAMIFICATION_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

function evaluateNewAchievements(state, now = new Date()) {
  const unlocked = [];
  for (const ach of ACHIEVEMENTS) {
    if (!state.unlockedBadgeIds.includes(ach.id) && ach.predicate(state, now)) {
      state.unlockedBadgeIds.push(ach.id);
      unlocked.push(ach);
    }
  }
  return unlocked;
}

function updateStreakInPlace(state, now = new Date()) {
  const today = studyDay(now);
  const yesterday = previousStudyDay(now);
  const st = state.streak;
  if (st.lastActiveDate === today) {
    return { updated: false, protectedByFreeze: false, protectedByRest: false, currentStreak: st.currentStreak };
  }
  let protectedByFreeze = false;
  let protectedByRest = false;

  if (st.lastActiveDate === '' || st.lastActiveDate === yesterday) {
    st.currentStreak += 1;
  } else if (st.restMode) {
    st.currentStreak = Math.max(1, st.currentStreak);
    protectedByRest = true;
  } else if (st.freezeTokens > 0) {
    st.freezeTokens -= 1;
    st.currentStreak += 1;
    protectedByFreeze = true;
  } else {
    st.currentStreak = 1;
  }

  // Earn +1 Freeze Shield every 5-day streak milestone (cap at 3)
  if (st.currentStreak > 0 && st.currentStreak % 5 === 0 && st.freezeTokens < 3) {
    st.freezeTokens = Math.min(3, st.freezeTokens + 1);
  }

  st.highestStreak = Math.max(st.highestStreak, st.currentStreak);
  st.lastActiveDate = today;
  st.totalCheckIns += 1;
  if (!st.history.includes(today)) st.history = [...st.history, today].slice(-30);
  return { updated: true, protectedByFreeze, protectedByRest, currentStreak: st.currentStreak };
}

/**
 * Core Atomic Learning Action Recorder (Octalysis Core Loop)
 * @param {object} opts { correct, xp, kind, anchorEl, storage, now, silent, mistakeHealed }
 */
export function recordLearningAction(opts = {}) {
  const {
    correct = true,
    xp = 15,
    kind = 'practice',
    anchorEl = null,
    storage = null,
    now = new Date(),
    silent = false,
    mistakeHealed = false
  } = opts;

  const state = readGamificationState(storage, now);
  const prevLevel = GamificationMath.getLevel(state.xp);

  state.totalActionsCount += 1;
  state.todayActions += 1;
  if (mistakeHealed) {
    state.customFlags.mistakesHealed = (state.customFlags.mistakesHealed || 0) + 1;
  }

  // Streak check-in on any genuine learning attempt (effort matters!)
  const streakResult = updateStreakInPlace(state, now);

  let gainedXp = 0;
  if (correct) {
    state.combo += 1;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    // Gentle combo bonus capped at +10 XP so points stay grounded in real mastery
    const comboBonus = Math.min(10, Math.max(0, (state.combo - 1) * 2));
    gainedXp = Math.max(0, Math.floor(xp)) + comboBonus;
    state.xp += gainedXp;
    state.coins += Math.max(1, Math.floor(gainedXp / 5));
  } else {
    state.combo = 0;
    // Effort XP (+3) for attempting & reading diagnostic feedback — encourages growth mindset
    gainedXp = 3;
    state.xp += gainedXp;
  }

  // Advance daily quests
  for (const q of state.quests) {
    if (q.isClaimed) continue;
    if (q.id === 'daily_warmup') q.current = Math.min(q.target, q.current + 1);
    else if (q.id === 'daily_retrieval' && correct) q.current = Math.min(q.target, q.current + 1);
    else if (q.id === 'daily_mastery') q.current = Math.min(q.target, q.current + 1);
  }

  const newLevel = GamificationMath.getLevel(state.xp);
  const leveledUp = newLevel > prevLevel;
  const newAchievements = evaluateNewAchievements(state, now);
  const needsHealthyBreak = state.todayActions === 40;

  saveGamificationState(state, storage);

  // Trigger 500ms Sensory Juice Timeline (zero latency, respects opt-out!)
  if (!silent && typeof window !== 'undefined') {
    if (correct) {
      if (leveledUp) {
        SoundJuice.playLevelUp(storage);
        HapticFeedback.milestone(storage);
        VisualJuice.burstConfetti(storage);
        const prog = GamificationMath.getProgress(state.xp);
        VisualJuice.showToast(prog.status.badge, `晉升 Lv.${newLevel}｜${prog.status.title}`, '持續精進，你的英語語感又上了一個台階！', 'level');
      } else {
        SoundJuice.playCoin(state.combo, storage);
        HapticFeedback.lightTap(storage);
      }
      const comboText = state.combo >= 2 ? ` · 🔥 ${state.combo}x` : '';
      VisualJuice.spawnFloatie(anchorEl, `+${gainedXp} XP${comboText}`, state.combo >= 3 ? 'combo' : 'xp', storage);
    } else {
      SoundJuice.playError(storage);
      VisualJuice.spawnFloatie(anchorEl, '+3 XP 診斷回饋', 'learn', storage);
    }

    if (streakResult.updated && streakResult.protectedByFreeze) {
      VisualJuice.showToast('🛡️', '連勝凍結護盾已自動啟動！', `成功守護你的 ${streakResult.currentStreak} 天連續學習紀錄`, 'good');
    }

    for (const ach of newAchievements) {
      SoundJuice.playFire(storage);
      VisualJuice.burstConfetti(storage);
      VisualJuice.showToast(ach.icon, `解鎖成就：${ach.title}`, ach.description, 'achievement');
    }

    if (needsHealthyBreak) {
      VisualJuice.showToast('☕', '健康專注提醒（40 次練習達成）', '建議起身喝水休息 5 分鐘，讓海馬迴鞏固記憶效果更佳！', 'calm');
    }
  }

  return {
    state,
    gainedXp,
    leveledUp,
    newLevel,
    streakResult,
    newAchievements,
    needsHealthyBreak,
    kind
  };
}

/** Transparent Mystery Roll (Ethics #05/#06: explicit probabilities + 3-roll pity guarantee) */
export function rollMysteryReward(state, rand = Math.random) {
  let reward;
  if (state.mysteryPity >= 2) {
    // Hard pity guarantee on 3rd roll: guaranteed Rare+ (double XP or Freeze Shield)
    reward = state.streak.freezeTokens < 3 ? MYSTERY_REWARDS[2] : MYSTERY_REWARDS[1];
    state.mysteryPity = 0;
  } else {
    const r = rand() * 100;
    if (r < 70) {
      reward = MYSTERY_REWARDS[0];
      state.mysteryPity += 1;
    } else if (r < 90) {
      reward = MYSTERY_REWARDS[1];
      state.mysteryPity = 0;
    } else {
      reward = MYSTERY_REWARDS[2];
      state.mysteryPity = 0;
    }
  }
  state.xp += reward.xp;
  state.coins += reward.coins;
  if (reward.shield && state.streak.freezeTokens < 3) {
    state.streak.freezeTokens = Math.min(3, state.streak.freezeTokens + reward.shield);
  }
  state.lastMysteryLabel = reward.label;
  return reward;
}

export function claimDailyQuest(questId, { storage = null, anchorEl = null, now = new Date(), rand = Math.random, silent = false } = {}) {
  const state = readGamificationState(storage, now);
  const quest = state.quests.find((q) => q.id === questId);
  if (!quest || quest.isClaimed || quest.current < quest.target) return null;

  const prevLevel = GamificationMath.getLevel(state.xp);
  quest.isClaimed = true;
  state.xp += quest.xpReward;
  state.coins += quest.coinReward;

  let mystery = null;
  if (quest.id === 'daily_mastery') {
    mystery = rollMysteryReward(state, rand);
  }

  const newLevel = GamificationMath.getLevel(state.xp);
  const leveledUp = newLevel > prevLevel;
  const newAchievements = evaluateNewAchievements(state, now);
  saveGamificationState(state, storage);

  if (!silent && typeof window !== 'undefined') {
    SoundJuice.playLevelUp(storage);
    HapticFeedback.milestone(storage);
    VisualJuice.burstConfetti(storage);
    VisualJuice.spawnFloatie(anchorEl, `+${quest.xpReward} XP · +${quest.coinReward} 🪙`, 'combo', storage);
    VisualJuice.showToast(
      '🎁',
      `任務完成：${quest.title}`,
      mystery ? `額外開啟驚喜錦囊：${mystery.label}` : `獲得 +${quest.xpReward} XP 與 ${quest.coinReward} 學習金幣`,
      'achievement'
    );
  }

  return { state, quest, mystery, leveledUp, newLevel, newAchievements };
}

export function toggleGamificationPref(key, storage = null) {
  const state = readGamificationState(storage);
  if (key === 'restMode') {
    state.streak.restMode = !state.streak.restMode;
  } else if (Object.hasOwn(state.prefs, key)) {
    state.prefs[key] = !state.prefs[key];
  }
  saveGamificationState(state, storage);
  return state;
}

export function celebrateMilestone({ title, subtitle = '', storage = null, silent = false } = {}) {
  if (silent || typeof window === 'undefined') return;
  SoundJuice.playLevelUp(storage);
  HapticFeedback.milestone(storage);
  VisualJuice.burstConfetti(storage);
  if (title) VisualJuice.showToast('🎉', title, subtitle, 'level');
}

// ----------------------------------------------------------------------------
// 5. Renderers (100% --wa-* Japanese Semantic Palette)
// ----------------------------------------------------------------------------

/** Compact HUD Strip for Active Study Pages (#exams, #jh, #flashcards) */
export function renderGamificationHud(state = readGamificationState()) {
  const prog = GamificationMath.getProgress(state.xp);
  const claimable = state.quests.filter((q) => !q.isClaimed && q.current >= q.target).length;
  return `
    <div class="gq-hud" role="region" aria-label="學習遊戲化即時狀態列">
      <div class="gq-hud-level">
        <span class="gq-status-pill gq-tone-${prog.status.tone}">${prog.status.badge} Lv.${prog.level} ${esc(prog.status.title)}</span>
        <div class="gq-xp-wrap" title="距離 Lv.${prog.level + 1} 還差 ${prog.xpNeededForNext - prog.xpInLevel} XP">
          <div class="gq-xp-bar"><i style="width:${prog.percent}%"></i></div>
          <small>${state.xp.toLocaleString()} XP（${prog.percent}%）</small>
        </div>
      </div>
      <div class="gq-hud-metrics">
        <span class="gq-chip ${state.streak.restMode ? 'is-rest' : 'is-fire'}" title="${state.streak.restMode ? '休養護盾開啟中：暫停連勝歸零' : '凌晨 4:00 寬限機制 + 自動凍結護盾保護'}">
          ${state.streak.restMode ? '🛡️ 休養中' : `🔥 ${state.streak.currentStreak} 天`}
        </span>
        <span class="gq-chip is-shield" title="遺漏一天時自動扣 1 枚護盾保全連勝（每滿 5 天自動補發，上限 3 枚）">🛡️ ×${state.streak.freezeTokens}</span>
        ${state.combo >= 2 ? `<span class="gq-chip is-combo">⚡ ${state.combo}x 連擊</span>` : ''}
        ${claimable > 0 ? `<a class="gq-chip is-claim" href="#progress">🎁 ${claimable} 任務可領</a>` : ''}
      </div>
      <div class="gq-hud-controls" aria-label="感官回饋自主設定">
        <button type="button" class="gq-icon-btn ${state.prefs.sound ? 'is-on' : ''}" data-gq-toggle="sound" aria-pressed="${state.prefs.sound}" title="開關 Web Audio 合成音效">
          ${state.prefs.sound ? '🔊' : '🔇'}
        </button>
        <button type="button" class="gq-icon-btn ${state.prefs.motion ? 'is-on' : ''}" data-gq-toggle="motion" aria-pressed="${state.prefs.motion}" title="開關飄字與彩花動效">
          ${state.prefs.motion ? '✨' : '◌'}
        </button>
        <button type="button" class="gq-icon-btn ${state.streak.restMode ? 'is-rest-on' : ''}" data-gq-toggle="restMode" aria-pressed="${state.streak.restMode}" title="休養模式：生病或忙碌時保護連勝不歸零">
          🛌
        </button>
      </div>
    </div>
  `;
}

/** Homepage / Daily Quest Flow Card (Octalysis 70/30 White-Hat Core Loop) */
export function renderGamificationBanner(state = readGamificationState()) {
  const prog = GamificationMath.getProgress(state.xp);
  const doneQuests = state.quests.filter((q) => q.isClaimed).length;
  return `
    <section class="gq-home-card" aria-label="今日心流任務與連勝護盾">
      <div class="gq-home-top">
        <div class="gq-home-identity">
          <span class="gq-eyebrow">OCTALYSIS × GAME FEEL · 白帽正向學習迴圈</span>
          <div class="gq-title-row">
            <span class="gq-status-pill gq-tone-${prog.status.tone}">${prog.status.badge} Lv.${prog.level} ${esc(prog.status.title)}</span>
            <span class="gq-sub-stat">🔥 連勝 ${state.streak.currentStreak} 天 · 🛡️ 護盾 ×${state.streak.freezeTokens} · 🪙 ${state.coins}</span>
          </div>
          <div class="gq-xp-wrap is-wide">
            <div class="gq-xp-bar"><i style="width:${prog.percent}%"></i></div>
            <small>${state.xp.toLocaleString()} XP · 距離 Lv.${prog.level + 1} 還差 ${prog.xpNeededForNext - prog.xpInLevel} XP</small>
          </div>
        </div>
        <div class="gq-home-ethics" role="group" aria-label="自主感官與休養控制">
          <button type="button" class="gq-toggle-pill ${state.prefs.sound ? 'is-on' : ''}" data-gq-toggle="sound" aria-pressed="${state.prefs.sound}">${state.prefs.sound ? '🔊 音效開' : '🔇 靜音'}</button>
          <button type="button" class="gq-toggle-pill ${state.prefs.motion ? 'is-on' : ''}" data-gq-toggle="motion" aria-pressed="${state.prefs.motion}">${state.prefs.motion ? '✨ 特效開' : '◌ 減動效'}</button>
          <button type="button" class="gq-toggle-pill ${state.streak.restMode ? 'is-rest-on' : ''}" data-gq-toggle="restMode" aria-pressed="${state.streak.restMode}">${state.streak.restMode ? '🛌 休養護盾中' : '🛌 休養模式'}</button>
        </div>
      </div>

      <div class="gq-quest-grid">
        ${state.quests.map((q) => {
          const pct = Math.min(100, Math.round((q.current / q.target) * 100));
          const ready = !q.isClaimed && q.current >= q.target;
          return `
            <article class="gq-quest-item ${q.isClaimed ? 'is-claimed' : ready ? 'is-ready' : ''}">
              <div class="gq-quest-head">
                <strong>${esc(q.title)}</strong>
                <span>${q.current} / ${q.target}</span>
              </div>
              <p>${esc(q.description)}</p>
              <div class="gq-quest-bar"><i style="width:${pct}%"></i></div>
              <div class="gq-quest-foot">
                <small>+${q.xpReward} XP · +${q.coinReward} 🪙</small>
                ${q.isClaimed
                  ? '<span class="gq-claimed-tag">✓ 已領取</span>'
                  : ready
                    ? `<button type="button" class="gq-claim-btn" data-gq-claim="${esc(q.id)}">🎁 領取獎勵</button>`
                    : `<span class="gq-pending-tag">進行中</span>`
                }
              </div>
            </article>
          `;
        }).join('')}
      </div>

      <div class="gq-home-foot">
        <small>今日任務 ${doneQuests}/3 完成 · 滿勤解鎖透明驚喜錦囊（70% +25 XP / 20% +50 XP / 10% 護盾，第 3 次必保底稀有）</small>
        <a class="gq-foot-link" href="#progress">查看成就陳列館與 7 日連勝日曆 →</a>
      </div>
    </section>
  `;
}

/** Full Progress Dashboard: 7-Day Streak Calendar + Achievements Gallery + Ethics Controls */
export function renderGamificationDashboard(state = readGamificationState(), now = new Date()) {
  const prog = GamificationMath.getProgress(state.xp);
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now.getTime() - (6 - i) * 86_400_000);
    const key = studyDay(d);
    const label = `${d.getMonth() + 1}/${d.getDate()}`;
    return { key, label, active: state.streak.history.includes(key), isToday: i === 6 };
  });

  return `
    <section class="gq-dashboard card" aria-label="八角動機成就與習慣儀表板">
      ${renderGamificationBanner(state)}

      <div class="gq-dash-row">
        <article class="gq-dash-box">
          <h3>🔥 近 7 日學習習慣軌跡（含 04:00 寬限與護盾保護）</h3>
          <div class="gq-week-strip">
            ${days.map((d) => `
              <div class="gq-day-cell ${d.active ? 'is-active' : ''} ${d.isToday ? 'is-today' : ''}">
                <span class="gq-day-dot" aria-hidden="true">${d.active ? '✓' : '·'}</span>
                <small>${d.label}</small>
              </div>
            `).join('')}
          </div>
          <p class="gq-dash-note">
            最高連勝 <strong>${state.streak.highestStreak} 天</strong> · 最佳單回連擊 <strong>${state.bestCombo}x</strong> · 累計有效行動 <strong>${state.totalActionsCount} 次</strong>
            ${state.lastMysteryLabel ? ` · 最近錦囊：<strong>${esc(state.lastMysteryLabel)}</strong>` : ''}
          </p>
        </article>

        <article class="gq-dash-box">
          <h3>⚖️ 健康倫理與心流護欄（Ethics 10-Point）</h3>
          <ul class="gq-ethics-list">
            <li><strong>自主控制：</strong>上方可隨時一鍵靜音、關閉飄字彩花或啟用「休養模式」。</li>
            <li><strong>防斷簽焦慮：</strong>凌晨 4:00 前算當日，遺漏一天自動啟用凍結護盾，每滿 5 天自動補發。</li>
            <li><strong>對齊真實精通：</strong>所有 XP 與成就僅由答題、提取與錯題修復觸發，拒絕無意義刷點。</li>
          </ul>
        </article>
      </div>

      <div class="gq-ach-section">
        <div class="gq-ach-head">
          <h3>🏅 學習成就陳列館（${state.unlockedBadgeIds.length} / ${ACHIEVEMENTS.length}）</h3>
          <span class="gq-status-pill gq-tone-${prog.status.tone}">目前稱號：${prog.status.badge} ${esc(prog.status.title)}</span>
        </div>
        <div class="gq-ach-grid">
          ${ACHIEVEMENTS.map((ach) => {
            const unlocked = state.unlockedBadgeIds.includes(ach.id);
            const hideSecret = ach.isSecret && !unlocked;
            return `
              <article class="gq-ach-card ${unlocked ? 'is-unlocked' : ''} gq-rarity-${ach.rarity.toLowerCase()}">
                <span class="gq-ach-icon" aria-hidden="true">${hideSecret ? '❓' : ach.icon}</span>
                <div class="gq-ach-copy">
                  <div class="gq-ach-title-row">
                    <strong>${hideSecret ? '隱藏彩蛋成就' : esc(ach.title)}</strong>
                    <span class="gq-rarity-tag">${esc(ach.rarity)}</span>
                  </div>
                  <p>${hideSecret ? '在特別的時間靜心學習即可觸發解鎖…' : esc(ach.description)}</p>
                  <small>${unlocked ? '✨ 已解鎖' : '尚未解鎖'}</small>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    </section>
  `;
}
