export const SENTENCE_KEY = 'eq_sentences_v1';
export const DAY = 86_400_000;
export const MINUTES = [5, 10, 15, 30, 60];
export const SKILLS = {
  reading: '閱讀理解', listening: '聽力理解', translation: '中譯英',
  speaking: '口說表達', application: '句型應用',
};
const MODES = {reading: 'flash', listening: 'listen', translation: 'flash', speaking: 'speak', application: 'builder'};
const validId = id => /^(CORE-0(?:0[1-9]|[12][0-9]|30)|DAILY-(?:00[1-9]|0[1-9][0-9]|[12][0-9]{2}|300))$/.test(id);
const blank = () => ({version: 1, records: {}, favorites: [], dialogues: {}, days: {}, totalSeconds: 0, xp: 0, minutes: 10, plan: null});
const object = item => item && typeof item === 'object' && !Array.isArray(item);
const nonnegative = value => Number.isFinite(value) && value >= 0;
const channels = ['objective', 'self', 'voice'];
const validTotals = pair => Array.isArray(pair) && pair.length === 2 && pair.every(nonnegative) && pair[0] <= pair[1];
const planTask = task => object(task) && (task.mode === 'conversation'
  ? ['restaurant', 'cafe', 'shop', 'transit', 'hotel', 'friends', 'work', 'emergency'].includes(task.id)
  : validId(task.id) && Object.hasOwn(SKILLS, task.skill) && MODES[task.skill] === task.mode);

export function localDate(time = Date.now()) {
  const date = new Date(time);
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}

export function readState(storage) {
  try {
    const value = JSON.parse(storage?.getItem(SENTENCE_KEY) ?? 'null');
    if (value?.version !== 1) return blank();
    const state = blank();
    for (const [key, record] of Object.entries(value.records ?? {})) {
      const [id, skill] = key.split(':');
      if (key === id + ':' + skill && validId(id) && Object.hasOwn(SKILLS, skill)
        && object(record) && ['ease', 'due', 'reps', 'interval', 'grade', 'count', 'correct', 'lapses', 'last'].every(field => nonnegative(record[field]))
        && record.count > 0 && record.correct <= record.count && record.grade >= 1 && record.grade <= 5) {
        const tally = Object.fromEntries(channels.map(channel => [channel, validTotals(record[channel]) ? record[channel] : [0, 0]]));
        state.records[key] = {...record, ...tally};
      }
    }
    if (Array.isArray(value.favorites)) state.favorites = [...new Set(value.favorites.filter(id => /^DAILY/.test(id) && validId(id)))];
    for (const [date, day] of Object.entries(value.days ?? {})) {
      if (/^\d{4}-\d\d-\d\d$/.test(date) && object(day) && Number.isFinite(day.seconds) && Number.isFinite(day.attempts)) state.days[date] = day;
    }
    for (const id of ['restaurant', 'cafe', 'shop', 'transit', 'hotel', 'friends', 'work', 'emergency']) {
      if (Object.hasOwn(value.dialogues ?? {}, id) && Number.isFinite(value.dialogues[id])) state.dialogues[id] = value.dialogues[id];
    }
    for (const field of ['totalSeconds', 'xp']) {
      if (Number.isFinite(value[field]) && value[field] >= 0) state[field] = value[field];
    }
    if (MINUTES.includes(value.minutes)) state.minutes = value.minutes;
    const plan = value.plan;
    if (object(plan) && typeof plan.date === 'string' && MINUTES.includes(plan.minutes) && Array.isArray(plan.tasks)
      && plan.tasks.length <= 40 && plan.tasks.every(planTask) && Array.isArray(plan.done)) {
      state.plan = {...plan, done: [...new Set(plan.done.filter(i => Number.isInteger(i) && i >= 0 && i < plan.tasks.length))]};
    }
    return state;
  } catch {
    return blank();
  }
}

export function browserStore() {
  try { return globalThis.localStorage; } catch { return undefined; }
}

export function createStore(storage = browserStore(), locks = globalThis.navigator?.locks) {
  let memory = readState(storage);
  let temporary = !storage;
  let pending = Promise.resolve();
  return {
    get state() { return temporary ? memory : readState(storage); },
    get temporary() { return temporary; },
    update(change) {
      const persist = () => {
        const fresh = temporary ? memory : readState(storage);
        change(fresh);
        memory = fresh;
        try {
          const raw = storage?.getItem(SENTENCE_KEY);
          const version = raw && JSON.parse(raw)?.version;
          if (version && version !== 1) { temporary = true; return fresh; }
        } catch { /* A damaged entry may be replaced with the recovered state. */ }
        if (!temporary) {
          try { storage.setItem(SENTENCE_KEY, JSON.stringify(fresh)); } catch { temporary = true; }
        }
        return fresh;
      };
      const next = pending.then(() => locks?.request
        ? locks.request(SENTENCE_KEY, persist) : persist());
      pending = next.catch(() => {});
      return next;
    }
  };
}

// SM-2 uses 1 and 6 days for the first two successful recalls.
// Same-day retries give feedback without changing the schedule or accuracy.
export function schedule(previous, grade, now) {
  const prior = previous ?? {reps: 0, interval: 0, ease: 2.5, count: 0, correct: 0, lapses: 0};
  const success = grade >= 3;
  const reps = success ? prior.reps + 1 : 0;
  const interval = reps < 2 ? 1 : reps === 2 ? 6 : Math.min(365, Math.ceil(prior.interval * prior.ease));
  const distance = 5 - grade;
  const ease = success ? Math.max(1.3, prior.ease + 0.1 - distance * (0.08 + distance * 0.02)) : prior.ease;
  return {reps, interval, ease, grade, last: now, due: now + interval * DAY,
    count: prior.count + 1, correct: prior.correct + Number(success), lapses: prior.lapses + Number(!success)};
}

function activity(state, now, seconds) {
  const date = localDate(now);
  const time = Math.min(120, Math.max(0, Math.floor(seconds) || 0));
  const day = state.days[date] ??= {attempts: 0, seconds: 0};
  day.attempts++;
  day.seconds += time;
  state.totalSeconds += time;
}

export function recordPractice(state, {id, skill, grade, method, seconds, now = Date.now()}) {
  if (!validId(id) || !Object.hasOwn(SKILLS, skill) || ![1, 2, 3, 4, 5].includes(grade)) return false;
  const key = id + ':' + skill;
  const old = state.records[key];
  if (old && (localDate(old.last) === localDate(now) || old.due > now)) return false;
  const next = schedule(old, grade, now);
  next.method = method;
  for (const channel of channels) {
    next[channel] = old?.[channel] ?? [0, 0];
  }
  if (channels.includes(method)) {
    next[method] = [next[method][0] + Number(grade >= 3), next[method][1] + 1];
  }
  state.records[key] = next;
  activity(state, now, seconds);
  state.xp += grade >= 3 ? 3 : 1;
  return true;
}

export function recordConversation(state, id, seconds, now = Date.now()) {
  if (state.dialogues[id] && localDate(state.dialogues[id]) === localDate(now)) return;
  state.dialogues[id] = now;
  activity(state, now, seconds);
  state.xp += 3;
}

export function dueTasks(state, now = Date.now(), includeMistakes = false) {
  return Object.entries(state.records).filter(([, item]) => includeMistakes ? item.grade < 3 && item.due > now : item.due <= now)
    .sort(([, a], [, b]) => (a.grade >= 3) - (b.grade >= 3) || b.lapses - a.lapses || a.due - b.due)
    .map(([key]) => {
      const [id, skill] = key.split(':');
      return {id, skill, mode: MODES[skill]};
    });
}

export function sentenceProgress(state, id, now = Date.now()) {
  const results = Object.keys(SKILLS).map(skill => state.records[id + ':' + skill]).filter(Boolean);
  return {completed: results.length > 0,
    mastered: results.filter(record => record.reps >= 2 && record.due > now).length >= 2};
}

export function makePlan(state, minutes, core, daily, conversations, now = Date.now()) {
  const date = localDate(now);
  const budget = {5: 3, 10: 6, 15: 9, 30: 18, 60: 36}[minutes];
  const due = dueTasks(state, now);
  const tasks = due.slice(0, budget);
  const scene = conversations.find(item => !state.dialogues[item.id])
    ?? [...conversations].sort((a, b) => state.dialogues[a.id] - state.dialogues[b.id])[0];
  const includeScene = minutes > 5 && scene && tasks.length < budget - 1;
  const limit = includeScene ? budget - 1 : budget;
  const used = new Set(tasks.map(task => task.id + ':' + task.skill));
  const first = [...core, ...daily].filter(item => !sentenceProgress(state, item.id).completed);
  const performance = Object.values(state.records);
  const weakest = performance.length && performance.reduce((sum, record) => sum + record.correct, 0)
    / performance.reduce((sum, record) => sum + record.count, 0) < 0.7;
  const freshLimit = Math.max(1, Math.floor((budget - due.length) / (weakest ? 6 : 3)));
  const sequence = ['translation', 'listening', 'speaking', 'application', 'reading'];
  const add = (id, skill) => {
    const key = id + ':' + skill;
    if (used.has(key) || state.records[key] || tasks.length >= limit) return;
    tasks.push({id, skill, mode: MODES[skill]});
    used.add(key);
  };
  const selected = first.slice(0, freshLimit);
  const familiar = [...core, ...daily].filter(item => sentenceProgress(state, item.id).completed);
  if (selected.length) add(selected[0].id, 'translation');
  for (const skill of sequence) {
    for (const item of [...selected, ...familiar]) add(item.id, skill);
  }
  if (includeScene) tasks.push({id: scene.id, mode: 'conversation'});
  return {date, minutes, tasks, done: []};
}

export function selectPlan(state, minutes, core, daily, conversations, now = Date.now()) {
  state.minutes = minutes;
  const previous = state.plan?.date === localDate(now) ? state.plan : null;
  if (previous?.minutes === minutes) return;
  const plan = makePlan(state, minutes, core, daily, conversations, now);
  if (previous) {
    const completed = previous.done.map(index => previous.tasks[index]);
    const completedKeys = new Set(completed.map(task => task.id + ':' + task.skill));
    plan.tasks = [...completed, ...plan.tasks.filter(task => !completedKeys.has(task.id + ':' + task.skill))
      .slice(0, Math.max(0, plan.tasks.length - completed.length))];
    plan.done = completed.map((_, index) => index);
  }
  state.plan = plan;
}

export function metrics(state, items, now = Date.now()) {
  const marked = items.map(item => sentenceProgress(state, item.id, now));
  const fields = {listening: [0, 0], translation: [0, 0], speaking: [0, 0], speakingSelf: [0, 0]};
  const weak = {};
  for (const [key, record] of Object.entries(state.records)) {
    const skill = key.split(':')[1];
    const totals = weak[skill] ??= [0, 0];
    totals[0] += record.correct;
    totals[1] += record.count;
    const accumulate = (field, stats) => {
      fields[field][0] += stats?.[0] ?? 0;
      fields[field][1] += stats?.[1] ?? 0;
    };
    if (skill === 'listening' || skill === 'translation') accumulate(skill, record.objective);
    if (skill === 'speaking') {
      accumulate(skill, record.voice);
      accumulate('speakingSelf', record.self);
    }
  }
  const trend = Array.from({length: 30}, (_, i) => {
    const date = new Date(now);
    date.setDate(date.getDate() - (29 - i));
    const id = localDate(date);
    return {date: id, attempts: state.days[id]?.attempts ?? 0, seconds: state.days[id]?.seconds ?? 0};
  });
  let streak = 0;
  const date = new Date(now);
  if (!state.days[localDate(date)]?.attempts) date.setDate(date.getDate() - 1);
  while (state.days[localDate(date)]?.attempts) {
    streak++;
    date.setDate(date.getDate() - 1);
  }
  const weakness = Object.keys(weak).sort((a, b) => weak[a][0] / weak[a][1] - weak[b][0] / weak[b][1])
    .find(skill => weak[skill][1] >= 2 && weak[skill][0] < weak[skill][1]);
  return {completed: marked.filter(row => row.completed).length, mastered: marked.filter(row => row.mastered).length,
    due: dueTasks(state, now).length, ...fields, trend, streak, weakness};
}
