// State management, Paul Nation Four Strands balance tracker, Adaptive SRS (FSRS/SM-2 inspired),
// daily balanced immersion routine generator, and dictation word-diff engine.
import { NEWS_REPORTS } from './news_data.mjs';
import { MAGAZINE_FEATURES } from './magazine_data.mjs';
import { DRAMA_SCENES } from './drama_data.mjs';
import { JUNGLE_DRILLS } from './jungle_data.mjs';
import { SOCIAL_SCENARIOS } from './connect_data.mjs';

export const IMMERSION_KEY = 'eq_immersion_v1';
export const DAY_MS = 86_400_000;
export const SCHEMA_VERSION = 1;
export const PLAN_DURATIONS = [10, 20, 35];

export const STRAND_META = [
  { id: 'input', label: '意義輸入', en: 'Meaning-Focused Input', desc: '盲聽新聞與美劇、閱讀雜誌長文，在真實語境累積理解力。', href: '#news' },
  { id: 'output', label: '意義輸出', en: 'Meaning-Focused Output', desc: '30 秒主播口播、雜誌沙龍評論、交心對話實境回應。', href: '#connect' },
  { id: 'language', label: '語言解碼', en: 'Language-Focused Decoding', desc: '叢林連音聽寫、標題文法、文章結構 X 光與語域轉換。', href: '#jungle' },
  { id: 'fluency', label: '流利與回想', en: 'Fluency & Retrieval', desc: '美劇角色三速跟讀配音、間隔回想庫閉卷提取。', href: '#drama' }
];

export const STARTER_CARDS = [
  { id: 'seed-stop-short', phrase: 'stop short of (doing)', meaningZh: '點到為止；尚未進一步做到……', context: 'Officials stopped short of promising a rate cut this summer.', source: '美語新聞' },
  { id: 'seed-on-paper', phrase: 'on paper … in practice', meaningZh: '紙面上（理論上）……實際上……', context: 'On paper the gains look dazzling; in practice much of that labor shifted to customers.', source: '英美雜誌' },
  { id: 'seed-whadja', phrase: 'What did you → Whadja (/ˈwʌdʒə/)', meaningZh: '美語顎化連音：d + y 融合成 /dʒ/', context: 'Whadja end up tellin’ ’em?', source: '叢林語音' },
  { id: 'seed-plead-fifth', phrase: 'I plead the Fifth.', meaningZh: '我行使緘默權（幽默回避自爆）', context: '“Did you eat anything this shift?” “I plead the Fifth.”', source: '美劇實境' },
  { id: 'seed-rain-check', phrase: 'take a rain check', meaningZh: '改天補約（婉轉改期但不傷感情）', context: 'I’m running on fumes tonight—can I take a rain check for next week?', source: '人際互動' },
  { id: 'seed-vent-brainstorm', phrase: 'Do you want to vent, or brainstorm?', meaningZh: '你此刻想盡情宣洩，還是想一起想辦法？', context: 'I’m so glad you told me. Do you want to vent right now, or would brainstorming help?', source: '交心交流' },
  { id: 'seed-part-of-me', phrase: 'Part of me…, and another part…', meaningZh: '有一部分的我……，另一部分的我……', context: 'Part of me is excited, and another part feels like I’m uprooting everything safe.', source: '交心交流' },
  { id: 'seed-feel-seen', phrase: 'make someone feel seen', meaningZh: '讓某人感到被真正理解與看見', context: 'Thank you for remembering the details—you always make people feel seen.', source: '交心交流' }
];

export function localDay(now = Date.now()) {
  const d = new Date(now);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function createEmptyState(now = Date.now()) {
  const deck = {};
  for (const card of STARTER_CARDS) {
    deck[card.id] = {
      ...card,
      stability: 0,
      difficulty: 5,
      reps: 0,
      lapses: 0,
      dueAt: now,
      lastReviewedAt: 0,
      addedAt: now
    };
  }
  return {
    version: SCHEMA_VERSION,
    planMinutes: 20,
    strands: { input: 0, output: 0, language: 0, fluency: 0 },
    days: [],
    news: {},
    magazine: {},
    drama: {},
    jungle: {},
    connect: {},
    deck,
    recent: []
  };
}

function browserStorage() {
  try { return globalThis.localStorage; } catch { return null; }
}

function sanitizeRecordMap(raw) {
  return raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
}

export function readImmersionState(storage = browserStorage(), now = Date.now()) {
  const base = createEmptyState(now);
  try {
    const raw = storage?.getItem?.(IMMERSION_KEY);
    if (!raw) return { state: base, corrupt: false, futureVersion: false };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { state: base, corrupt: true, futureVersion: false };
    }
    if (typeof parsed.version === 'number' && parsed.version > SCHEMA_VERSION) {
      return { state: base, corrupt: false, futureVersion: true };
    }
    const strands = parsed.strands && typeof parsed.strands === 'object' ? {
      input: Math.max(0, Number(parsed.strands.input) || 0),
      output: Math.max(0, Number(parsed.strands.output) || 0),
      language: Math.max(0, Number(parsed.strands.language) || 0),
      fluency: Math.max(0, Number(parsed.strands.fluency) || 0)
    } : base.strands;

    const mergedDeck = { ...base.deck };
    const storedDeck = sanitizeRecordMap(parsed.deck);
    for (const [id, entry] of Object.entries(storedDeck)) {
      if (!entry || typeof entry !== 'object' || typeof entry.phrase !== 'string') continue;
      mergedDeck[id] = {
        id,
        phrase: entry.phrase,
        meaningZh: String(entry.meaningZh || ''),
        context: String(entry.context || ''),
        source: String(entry.source || '自收語料'),
        stability: Math.max(0, Number(entry.stability) || 0),
        difficulty: Math.min(10, Math.max(1, Number(entry.difficulty) || 5)),
        reps: Math.max(0, Number(entry.reps) || 0),
        lapses: Math.max(0, Number(entry.lapses) || 0),
        dueAt: Number.isFinite(Number(entry.dueAt)) ? Number(entry.dueAt) : now,
        lastReviewedAt: Number.isFinite(Number(entry.lastReviewedAt)) ? Number(entry.lastReviewedAt) : 0,
        addedAt: Number.isFinite(Number(entry.addedAt)) ? Number(entry.addedAt) : now
      };
    }

    return {
      corrupt: false,
      futureVersion: false,
      state: {
        version: SCHEMA_VERSION,
        planMinutes: PLAN_DURATIONS.includes(parsed.planMinutes) ? parsed.planMinutes : 20,
        strands,
        days: Array.isArray(parsed.days) ? parsed.days.filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d)).slice(-90) : [],
        news: sanitizeRecordMap(parsed.news),
        magazine: sanitizeRecordMap(parsed.magazine),
        drama: sanitizeRecordMap(parsed.drama),
        jungle: sanitizeRecordMap(parsed.jungle),
        connect: sanitizeRecordMap(parsed.connect),
        deck: mergedDeck,
        recent: Array.isArray(parsed.recent) ? parsed.recent.slice(-40) : []
      }
    };
  } catch {
    return { state: base, corrupt: true, futureVersion: false };
  }
}

export function saveImmersionState(state, storage = browserStorage(), options = {}) {
  if (options.protectExisting) return false;
  try {
    storage?.setItem?.(IMMERSION_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function createImmersionStore(storage = browserStorage(), now = () => Date.now()) {
  const loaded = readImmersionState(storage, now());
  let state = loaded.state;
  const protectedStore = loaded.corrupt || loaded.futureVersion;
  let temporary = protectedStore;

  function persist() {
    if (protectedStore) { temporary = true; return false; }
    const ok = saveImmersionState(state, storage);
    if (!ok) temporary = true;
    return ok;
  }

  return {
    get state() { return state; },
    get temporary() { return temporary; },
    get corrupt() { return loaded.corrupt; },
    get futureVersion() { return loaded.futureVersion; },
    update(mutator) {
      const result = mutator(state, now());
      persist();
      return result;
    }
  };
}

function touchDay(state, now) {
  const today = localDay(now);
  if (!state.days.includes(today)) {
    state.days = [...state.days, today].slice(-90);
  }
}

export function recordStrand(state, strand, label, now = Date.now()) {
  if (!Object.hasOwn(state.strands, strand)) return false;
  state.strands[strand] = (state.strands[strand] || 0) + 1;
  touchDay(state, now);
  state.recent = [...state.recent, { strand, label, day: localDay(now), at: now }].slice(-40);
  return true;
}

export function recordNewsResult(state, id, { blindCorrect = 0, blindTotal = 0, literacyCorrect = 0, retellDone = false } = {}, now = Date.now()) {
  const prev = state.news[id] || { blindCorrect: 0, blindTotal: 0, literacyCorrect: 0, retellDone: false, completedAt: 0 };
  const isNewQuiz = !prev.completedAt && blindTotal > 0;
  const isNewRetell = !prev.retellDone && retellDone;
  state.news[id] = {
    blindCorrect: Math.max(prev.blindCorrect, blindCorrect),
    blindTotal: Math.max(prev.blindTotal, blindTotal),
    literacyCorrect: Math.max(prev.literacyCorrect, literacyCorrect),
    retellDone: prev.retellDone || retellDone,
    completedAt: now
  };
  if (isNewQuiz) {
    recordStrand(state, 'input', `新聞盲聽：${id}`, now);
    recordStrand(state, 'language', `新聞標題與立場解碼：${id}`, now);
  }
  if (isNewRetell) {
    recordStrand(state, 'output', `主播 30 秒口播：${id}`, now);
  }
  return state.news[id];
}

export function recordMagazineResult(state, id, { quizCorrect = 0, quizTotal = 0, xrayUsed = false, salonDone = false } = {}, now = Date.now()) {
  const prev = state.magazine[id] || { quizCorrect: 0, quizTotal: 0, xrayUsed: false, salonDone: false, completedAt: 0 };
  const isNewQuiz = !prev.completedAt && quizTotal > 0;
  const isNewSalon = !prev.salonDone && salonDone;
  const isNewXray = !prev.xrayUsed && xrayUsed;
  state.magazine[id] = {
    quizCorrect: Math.max(prev.quizCorrect, quizCorrect),
    quizTotal: Math.max(prev.quizTotal, quizTotal),
    xrayUsed: prev.xrayUsed || xrayUsed,
    salonDone: prev.salonDone || salonDone,
    completedAt: now
  };
  if (isNewQuiz) recordStrand(state, 'input', `雜誌長文閱讀：${id}`, now);
  if (isNewXray) recordStrand(state, 'language', `雜誌修辭 X 光：${id}`, now);
  if (isNewSalon) recordStrand(state, 'output', `讀者沙龍觀點輸出：${id}`, now);
  return state.magazine[id];
}

export function recordDramaResult(state, id, { blindCorrect = 0, subtextCorrect = 0, shadowedTurn = null } = {}, now = Date.now()) {
  const prev = state.drama[id] || { blindCorrect: 0, subtextCorrect: 0, shadowedTurns: [], completedAt: 0 };
  const turns = new Set(Array.isArray(prev.shadowedTurns) ? prev.shadowedTurns : []);
  const hadShadow = turns.size > 0;
  if (Number.isInteger(shadowedTurn) && shadowedTurn >= 0) turns.add(shadowedTurn);
  const isNewQuiz = !prev.completedAt && (blindCorrect > 0 || subtextCorrect > 0);
  state.drama[id] = {
    blindCorrect: Math.max(prev.blindCorrect, blindCorrect),
    subtextCorrect: Math.max(prev.subtextCorrect, subtextCorrect),
    shadowedTurns: [...turns].sort((a, b) => a - b),
    completedAt: prev.completedAt || (isNewQuiz ? now : 0)
  };
  if (isNewQuiz) {
    recordStrand(state, 'input', `美劇無字幕盲聽：${id}`, now);
    recordStrand(state, 'language', `美劇連音與潛台詞：${id}`, now);
  }
  if (!hadShadow && turns.size > 0) {
    recordStrand(state, 'fluency', `美劇角色跟讀配音：${id}`, now);
  }
  return state.drama[id];
}

export function recordJungleResult(state, id, passed, now = Date.now()) {
  const prev = state.jungle[id] || { decoded: false, attempts: 0, lastPass: false };
  const firstPass = !prev.decoded && passed;
  state.jungle[id] = {
    decoded: prev.decoded || passed,
    attempts: prev.attempts + 1,
    lastPass: Boolean(passed),
    updatedAt: now
  };
  if (firstPass) {
    recordStrand(state, 'language', `叢林連音解碼：${id}`, now);
  }
  return state.jungle[id];
}

export function recordConnectResult(state, id, { trust = 50, completed = false, freeDone = false } = {}, now = Date.now()) {
  const prev = state.connect[id] || { bestTrust: 0, completed: false, freeDone: false };
  const firstComplete = !prev.completed && completed;
  const firstFree = !prev.freeDone && freeDone;
  state.connect[id] = {
    bestTrust: Math.max(prev.bestTrust, Math.min(100, Math.max(0, Math.round(trust)))),
    completed: prev.completed || completed,
    freeDone: prev.freeDone || freeDone,
    updatedAt: now
  };
  if (firstComplete) recordStrand(state, 'output', `人際交心實境：${id}`, now);
  if (firstFree) recordStrand(state, 'fluency', `閉卷真誠開口：${id}`, now);
  return state.connect[id];
}

export function captureCard(state, { id, phrase, meaningZh, context = '', source = '沉浸語料' }, now = Date.now()) {
  if (!id || !phrase) return { added: false, card: null };
  if (state.deck[id]) return { added: false, card: state.deck[id] };
  const card = {
    id,
    phrase: String(phrase).trim(),
    meaningZh: String(meaningZh || '').trim(),
    context: String(context || '').trim(),
    source: String(source || '沉浸語料'),
    stability: 0,
    difficulty: 5,
    reps: 0,
    lapses: 0,
    dueAt: now,
    lastReviewedAt: 0,
    addedAt: now
  };
  state.deck[id] = card;
  return { added: true, card };
}

// Adaptive Spaced Retrieval (FSRS/SM-2 inspired) with anti-same-day-inflation guard.
// Ratings: 1 = Again (忘了), 2 = Hard (勉強想起), 3 = Good (順暢回想), 4 = Easy (秒答)
export function scheduleCard(card, rating, now = Date.now()) {
  const grade = Math.min(4, Math.max(1, Math.round(Number(rating) || 3)));
  const isDue = !card.lastReviewedAt || card.dueAt <= now;
  const isEarlyRepeat = card.reps > 0 && !isDue;

  // Early practice before due date never inflates spacing interval (only lapses reset if forgotten).
  if (isEarlyRepeat && grade >= 2) {
    return {
      card: { ...card, lastReviewedAt: now },
      advanced: false,
      intervalDays: Math.max(1, Math.round((card.dueAt - now) / DAY_MS))
    };
  }

  let difficulty = card.difficulty || 5;
  let stability = card.stability || 0;
  let reps = card.reps || 0;
  let lapses = card.lapses || 0;

  if (grade === 1) {
    lapses += 1;
    reps = 0;
    stability = 1;
    difficulty = Math.min(10, Number((difficulty + 0.8).toFixed(2)));
  } else {
    reps += 1;
    if (grade === 2) {
      difficulty = Math.min(10, Number((difficulty + 0.25).toFixed(2)));
      stability = stability < 1 ? 1 : Math.max(1, Math.round(stability * 1.25));
    } else if (grade === 3) {
      difficulty = Math.max(1, Number((difficulty - 0.1).toFixed(2)));
      if (reps === 1) stability = 1;
      else if (reps === 2) stability = 3;
      else if (reps === 3) stability = 7;
      else stability = Math.min(180, Math.round(stability * (2.35 - difficulty * 0.075)));
    } else {
      difficulty = Math.max(1, Number((difficulty - 0.35).toFixed(2)));
      if (reps === 1) stability = 4;
      else stability = Math.min(180, Math.round(Math.max(3, stability) * (2.75 - difficulty * 0.075)));
    }
  }

  const nextDue = now + stability * DAY_MS;
  return {
    card: {
      ...card,
      stability,
      difficulty,
      reps,
      lapses,
      dueAt: nextDue,
      lastReviewedAt: now
    },
    advanced: true,
    intervalDays: stability
  };
}

export function reviewCard(state, cardId, rating, now = Date.now()) {
  const existing = state.deck[cardId];
  if (!existing) return null;
  const result = scheduleCard(existing, rating, now);
  state.deck[cardId] = result.card;
  if (result.advanced) {
    recordStrand(state, 'fluency', `間隔回想：${existing.phrase}`, now);
  }
  return result;
}

export function dueCards(state, now = Date.now()) {
  return Object.values(state.deck)
    .filter(c => c.dueAt <= now)
    .sort((a, b) => (a.lapses === b.lapses ? a.dueAt - b.dueAt : b.lapses - a.lapses));
}

export function fourStrandsSummary(state) {
  const total = state.strands.input + state.strands.output + state.strands.language + state.strands.fluency;
  const rows = STRAND_META.map(meta => {
    const count = state.strands[meta.id] || 0;
    const pct = total > 0 ? Math.round((count / total) * 100) : 0;
    return { ...meta, count, pct };
  });

  if (total === 0) {
    return {
      total: 0,
      rows,
      weakest: rows[0],
      adviceZh: '依據 Paul Nation《Four Strands》語言習得研究：將學習時間均衡分配於「意義輸入、意義輸出、語言解碼、流利度」各約 25%，最能打通真實聽說讀。先從下方今日課表開始第一輪！'
    };
  }

  const sorted = [...rows].sort((a, b) => a.count - b.count);
  const weakest = sorted[0];
  const strongest = sorted[sorted.length - 1];
  const gap = strongest.pct - weakest.pct;
  const adviceZh = gap >= 20
    ? `目前「${weakest.label}」佔比最低（${weakest.pct}%），建議優先練一輪「${weakest.label}」（${weakest.desc}）讓四股能力重新平衡。`
    : '你的四股學習比例非常均衡！繼續交替真實輸入、叢林解碼、開口輸出與間隔回想。';

  return { total, rows, weakest, adviceZh };
}

export function buildDailyRoutine(state, minutes = state.planMinutes, now = Date.now()) {
  const due = dueCards(state, now);
  const nextJungle = JUNGLE_DRILLS.find(d => !state.jungle[d.id]?.decoded) || JUNGLE_DRILLS[0];
  const nextNews = NEWS_REPORTS.find(n => !state.news[n.id]?.completedAt) || NEWS_REPORTS[0];
  const nextDrama = DRAMA_SCENES.find(d => !state.drama[d.id]?.completedAt) || DRAMA_SCENES[0];
  const nextMag = MAGAZINE_FEATURES.find(m => !state.magazine[m.id]?.completedAt) || MAGAZINE_FEATURES[0];
  const nextConnect = SOCIAL_SCENARIOS.find(c => !state.connect[c.id]?.completed) || SOCIAL_SCENARIOS[0];

  const tasks = [];
  if (due.length > 0) {
    tasks.push({
      strand: 'fluency',
      min: 3,
      tag: '間隔回想',
      title: `回想 ${Math.min(due.length, minutes >= 20 ? 6 : 4)} 張到期語料卡`,
      why: '閉卷提取激活長期記憶，不靠死背。',
      href: '#recall'
    });
  }
  tasks.push({
    strand: 'language',
    min: 4,
    tag: '叢林解碼',
    title: `連音聽辨：${nextJungle.targetChunk}`,
    why: '打通溫室字典音 → 美式叢林語音的聽力瓶頸。',
    href: `#jungle/${nextJungle.id}`
  });
  tasks.push({
    strand: 'input',
    min: 6,
    tag: '美劇實境',
    title: `無字幕盲聽＋配音：${nextDrama.title}`,
    why: '訓練真實語速、潛台詞與反諷聽懂力。',
    href: `#drama/${nextDrama.id}`
  });

  if (minutes >= 20) {
    tasks.push({
      strand: 'output',
      min: 7,
      tag: '交心實境',
      title: `人際對話模擬：${nextConnect.title}`,
      why: '練習高情商自然回應，建立真正能交心的語感。',
      href: `#connect/${nextConnect.id}`
    });
  }
  if (minutes >= 35) {
    tasks.push({
      strand: 'input',
      min: 7,
      tag: '美語新聞',
      title: `新聞解碼＋30 秒口播：${nextNews.category}`,
      why: '讀懂 Headlinese 並區分事實、引述與立場框架。',
      href: `#news/${nextNews.id}`
    });
    tasks.push({
      strand: 'input',
      min: 8,
      tag: '英美雜誌',
      title: `長文修辭 X 光：${nextMag.title}`,
      why: '拆解 Lede → Nut Graf → 讓步轉折，並寫下沙龍觀點。',
      href: `#magazine/${nextMag.id}`
    });
  }
  return tasks;
}

export function immersionSummary(storage = browserStorage(), now = Date.now()) {
  const { state } = readImmersionState(storage, now);
  const newsDone = Object.values(state.news).filter(x => x?.completedAt).length;
  const magDone = Object.values(state.magazine).filter(x => x?.completedAt).length;
  const dramaDone = Object.values(state.drama).filter(x => x?.completedAt).length;
  const jungleDone = Object.values(state.jungle).filter(x => x?.decoded).length;
  const connectDone = Object.values(state.connect).filter(x => x?.completed).length;
  const due = dueCards(state, now).length;
  const totalDeck = Object.keys(state.deck).length;
  const totalSessions = state.strands.input + state.strands.output + state.strands.language + state.strands.fluency;
  return {
    newsDone,
    newsTotal: NEWS_REPORTS.length,
    magDone,
    magTotal: MAGAZINE_FEATURES.length,
    dramaDone,
    dramaTotal: DRAMA_SCENES.length,
    jungleDone,
    jungleTotal: JUNGLE_DRILLS.length,
    connectDone,
    connectTotal: SOCIAL_SCENARIOS.length,
    due,
    totalDeck,
    totalSessions,
    daysCount: state.days.length
  };
}

// Text normalization & word-level diff for connected-speech dictation
const CONTRACTIONS = [
  [/\bi['’]m\b/g, 'i am'],
  [/\byou['’]re\b/g, 'you are'],
  [/\bwe['’]re\b/g, 'we are'],
  [/\bthey['’]re\b/g, 'they are'],
  [/\bwhat['’]re\b/g, 'what are'],
  [/\bdon['’]t\b/g, 'do not'],
  [/\bdoesn['’]t\b/g, 'does not'],
  [/\bdidn['’]t\b/g, 'did not'],
  [/\bcan['’]t\b/g, 'cannot'],
  [/\bwon['’]t\b/g, 'will not'],
  [/\bi['’]ll\b/g, 'i will'],
  [/\byou['’]ve\b/g, 'you have'],
  [/\bshould['’]ve\b/g, 'should have'],
  [/\bcould['’]ve\b/g, 'could have'],
  [/\bwould['’]ve\b/g, 'would have'],
  [/\bmust['’]ve\b/g, 'must have'],
  [/\bgonna\b/g, 'going to'],
  [/\bwanna\b/g, 'want to'],
  [/\bgotta\b/g, 'got to'],
  [/\blemme\b/g, 'let me'],
  [/\bgimme\b/g, 'give me'],
  [/\bkinda\b/g, 'kind of'],
  [/\bsorta\b/g, 'sort of'],
  [/\boutta\b/g, 'out of'],
  [/\bdunno\b/g, 'do not know']
];

export function normalizeEnglish(text) {
  let out = String(text || '').toLowerCase().replace(/[’‘]/g, "'");
  for (const [re, rep] of CONTRACTIONS) out = out.replace(re, rep);
  return out
    .replace(/[^a-z0-9'\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function matchDictation(input, variants = []) {
  const norm = normalizeEnglish(input);
  if (!norm) return { matched: false, score: 0, tokens: [] };
  const targetNorm = normalizeEnglish(variants[0] || '');
  const exact = variants.some(v => normalizeEnglish(v) === norm);
  const targetWords = targetNorm.split(' ').filter(Boolean);
  const inputSet = new Set(norm.split(' ').filter(Boolean));
  const tokens = targetWords.map(word => ({ word, hit: inputSet.has(word) }));
  const hits = tokens.filter(t => t.hit).length;
  const score = targetWords.length ? Math.round((hits / targetWords.length) * 100) : 0;
  return { matched: exact || score >= 85, exact, score, tokens };
}
