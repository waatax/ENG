// 主線紀錄：單元步驟、語塊間隔回想、升級檢核、閱聽量。只存在此瀏覽器，並納入全站備份。
import { STAGES, STAGE_BY_ID, STEPS } from './stages.mjs';
import { UNIT_LINKS } from './links.mjs';
export const PATH_KEY = 'eq_path_v1';
export const PATH_VERSION = 1;
export const DAY = 86400000;
export const INTERVALS = [1, 3, 7, 14, 30, 60];
export const MINUTES = [15, 30, 60, 90];
export const UNITS_PER_STAGE = 6;
export const CARDS_PER_UNIT = 4;
export const RETRY_DAYS = 1;
export const unitIds = stage => Array.from({ length: UNITS_PER_STAGE }, (_, i) => `${stage}-u${i + 1}`);
const store = () => { try { return globalThis.localStorage; } catch { return null; } };
const obj = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const num = v => (Number.isFinite(v) ? v : 0);
export function dayOf(now = Date.now()) {
  const d = new Date(now);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export const nextDayAt = (now, days) => { const d = new Date(now); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + days); return d.getTime(); };
export const emptyPath = () => ({ version: PATH_VERSION, stage: null, minutes: 30, units: {}, cards: {}, gates: {}, log: [], days: [] });

export function readPath(storage = store()) {
  let raw = null;
  try { raw = storage?.getItem(PATH_KEY); } catch { return { state: emptyPath(), locked: true }; }
  if (!raw) return { state: emptyPath(), locked: false };
  let v;
  try { v = JSON.parse(raw); } catch { return { state: emptyPath(), locked: true }; }
  if (!v || typeof v !== 'object' || Array.isArray(v) || num(v.version) > PATH_VERSION) return { state: emptyPath(), locked: true };
  const s = emptyPath();
  if (STAGE_BY_ID.has(v.stage)) s.stage = v.stage;
  if (MINUTES.includes(v.minutes)) s.minutes = v.minutes;
  for (const [id, u] of Object.entries(obj(v.units))) {
    if (!/^s[1-8]-u[1-6]$/.test(id)) continue;
    const rec = obj(u);
    s.units[id] = { steps: Object.fromEntries(Object.entries(obj(rec.steps)).filter(([k, x]) => STEPS.some(t => t.id === k) && num(obj(x).at) > 0)), draft: typeof rec.draft === 'string' ? rec.draft.slice(0, 6000) : '' };
    const d = obj(rec.dict); if (num(d.total) > 0) s.units[id].dict = { right: Math.min(d.total, Math.max(0, num(d.right))), total: d.total, at: num(d.at) };
  }
  for (const [id, c] of Object.entries(obj(v.cards))) if (/^s[1-8]-u[1-6]-[0-3]$/.test(id)) s.cards[id] = { box: Math.min(INTERVALS.length, Math.max(0, Math.floor(num(c?.box)))), due: num(c?.due), hits: Math.max(0, num(c?.hits)), misses: Math.max(0, num(c?.misses)) };
  for (const [id, g] of Object.entries(obj(v.gates))) if (STAGE_BY_ID.has(id)) s.gates[id] = { passedAt: num(g?.passedAt), last: obj(g?.last), tries: Math.max(0, num(g?.tries)), draft: typeof g?.draft === 'string' ? g.draft.slice(0, 6000) : '' };
  s.log = (Array.isArray(v.log) ? v.log : []).filter(e => e && ['read', 'listen'].includes(e.kind) && num(e.amount) > 0 && STAGE_BY_ID.has(e.stage)).slice(-1000).map(e => ({ at: num(e.at), kind: e.kind, amount: e.amount, stage: e.stage, title: String(e.title || '').slice(0, 80) }));
  s.days = [...new Set((Array.isArray(v.days) ? v.days : []).filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d)))].sort().slice(-400);
  return { state: s, locked: false };
}
// 每次寫入前重讀，避免另一個分頁的紀錄被蓋掉。
export function updatePath(fn, { storage = store(), now = Date.now() } = {}) {
  const { state, locked } = readPath(storage);
  const result = fn(state, now);
  let saved = false;
  if (!locked) try { storage.setItem(PATH_KEY, JSON.stringify(state)); saved = true; } catch { /* 無法寫入 */ }
  return { state, saved, result };
}
const touch = (s, now) => { const d = dayOf(now); if (!s.days.includes(d)) s.days = [...s.days, d].slice(-400); };
const unitOf = (s, id) => (s.units[id] ??= { steps: {}, draft: '' });
export function finishStep(s, id, step, info = {}, now = Date.now()) {
  if (!STEPS.some(x => x.id === step)) return false;
  const u = unitOf(s, id), first = !u.steps[step];
  // 保留第一次作答結果，重做不會改寫。
  u.steps[step] = first ? { ...info, at: now } : { ...u.steps[step], again: now, ...(info.ok ? { fixed: true } : {}) };
  if (step === 'sound' && first) for (let i = 0; i < CARDS_PER_UNIT; i++) s.cards[`${id}-${i}`] ??= { box: 0, due: nextDayAt(now, 1), hits: 0, misses: 0 };
  touch(s, now);
  return first;
}
// 聽寫只留最好的一次。
export function saveDictation(s, id, r, now = Date.now()) { const u = unitOf(s, id); if (!u.dict || r.right > u.dict.right) u.dict = { right: r.right, total: r.total, at: now }; touch(s, now); }
// 第一次答錯、還沒重做答對的讀聽題。
export const missedSteps = s => STAGES.flatMap(x => unitIds(x.id)).flatMap(id => ['listen', 'read'].filter(k => s.units[id]?.steps[k]?.ok === false && !s.units[id].steps[k].fixed).map(k => [id, k]));
export const saveGateDraft = (s, id, text) => { (s.gates[id] ??= { passedAt: 0, last: {}, tries: 0, draft: '' }).draft = String(text).slice(0, 6000); };
export const saveDraft = (s, id, text) => { unitOf(s, id).draft = String(text).slice(0, 6000); };
export const unitDone = (s, id) => STEPS.every(x => s.units[id]?.steps[x.id]);
export const nextStep = (s, id) => STEPS.find(x => !s.units[id]?.steps[x.id]) || null;
export const dueCards = (s, now = Date.now()) => Object.entries(s.cards).filter(([, c]) => c.due <= now).sort((a, b) => a[1].due - b[1].due).map(([id]) => id);
export function answerCard(s, id, ok, now = Date.now()) {
  const c = s.cards[id];
  if (!c || c.due > now) return false; // 未到期不改排程
  if (ok) { c.hits++; c.due = nextDayAt(now, INTERVALS[Math.min(c.box + 1, INTERVALS.length - 1)]); c.box = Math.min(c.box + 1, INTERVALS.length); }
  else { c.misses++; c.box = 0; c.due = nextDayAt(now, 1); }
  touch(s, now);
  return true;
}
export function stageProgress(s, stageId) {
  const ids = unitIds(stageId), steps = ids.reduce((n, id) => n + STEPS.filter(x => s.units[id]?.steps[x.id]).length, 0);
  const cards = Object.entries(s.cards).filter(([id]) => id.startsWith(stageId + '-'));
  return {
    units: ids.filter(id => unitDone(s, id)).length, steps, totalSteps: ids.length * STEPS.length,
    solid: cards.filter(([, c]) => c.box >= 2).length, totalCards: ids.length * CARDS_PER_UNIT,
    words: s.log.filter(e => e.stage === stageId && e.kind === 'read').reduce((n, e) => n + e.amount, 0),
    minutes: s.log.filter(e => e.stage === stageId && e.kind === 'listen').reduce((n, e) => n + e.amount, 0),
    passed: Boolean(s.gates[stageId]?.passedAt)
  };
}
export const gateWait = (s, stageId, now = Date.now()) => {
  const g = s.gates[stageId];
  if (!g?.last?.at || g.passedAt) return 0;
  return Math.max(0, nextDayAt(g.last.at, RETRY_DAYS) - now);
};
export function recordGate(s, stageId, r, now = Date.now()) {
  const g = (s.gates[stageId] ??= { passedAt: 0, last: {}, tries: 0, draft: '' });
  const correct = r.answers.filter(Boolean).length;
  const need = { input: correct >= 3, speak: r.speak.length === 3 && r.speak.every(Boolean), write: r.write.length === 3 && r.write.every(Boolean) && r.words >= r.minWords };
  const pass = need.input && need.speak && need.write;
  g.tries++; g.last = { at: now, correct, ...need, listenMode: r.listenMode, pass, text: String(r.text || '').slice(0, 6000) }; g.draft = '';
  if (pass && !g.passedAt) {
    g.passedAt = now;
    const i = STAGES.findIndex(x => x.id === stageId), cur = STAGES.findIndex(x => x.id === s.stage);
    if (i >= cur && STAGES[i + 1]) s.stage = STAGES[i + 1].id;
  }
  touch(s, now);
  return g.last;
}
export function addLog(s, kind, amount, title, now = Date.now()) {
  const n = Math.round(Number(amount)), max = kind === 'read' ? 200000 : 600;
  if (!['read', 'listen'].includes(kind) || !(n > 0) || n > max || !s.stage) return false;
  s.log = [...s.log, { at: now, kind, amount: n, stage: s.stage, title: String(title || '').trim().slice(0, 80) }].slice(-1000);
  touch(s, now);
  return true;
}
export function currentTask(s) {
  if (!s.stage) return null;
  for (const id of unitIds(s.stage)) { const step = nextStep(s, id); if (step) return { type: 'unit', id, step: step.id, label: step.label, min: step.min, href: `#unit/${id}/${step.id}` }; }
  if (!s.gates[s.stage]?.passedAt) return { type: 'gate', id: s.stage, min: 25, href: `#gate/${s.stage}` };
  return { type: 'free', id: s.stage, min: 20, href: `#stage/${s.stage}` };
}
// 今日安排：到期回想 → 主線 → 站內補強 → 大量閱聽。
export function todayPlan(s, now = Date.now()) {
  if (!s.stage) return [];
  const stage = STAGE_BY_ID.get(s.stage), out = [], due = dueCards(s, now).length;
  let left = s.minutes;
  if (due) { const m = Math.min(5, Math.ceil(Math.min(due, 20) / 4)); out.push({ kind: '回想', title: `回想 ${Math.min(due, 20)} 個到期語塊`, min: m, href: '#recall' }); left -= m; }
  const main = currentTask(s);
  if (main.type === 'unit') {
    let steps = STEPS.filter(x => !s.units[main.id]?.steps[x.id]), used = 0; const take = [];
    const cap = Math.max(steps[0].min, left * 0.6);
    for (const x of steps) { if (used + x.min > cap && take.length) break; take.push(x); used += x.min; }
    out.push({ kind: '主線', title: `第 ${main.id.slice(-1)} 單元：${take.map(x => x.label).join('、')}`, min: used, href: main.href }); left -= used;
  } else if (main.type === 'gate') { out.push({ kind: '檢核', title: `${stage.cefr} 升級檢核`, min: main.min, href: main.href }); left -= main.min; }
  if (left >= 5) {
    // 單元進行中，補強用該單元對應的教材；其餘時候用階段的通用補強。
    const pool = main.type === 'unit' ? UNIT_LINKS[main.id].map(([h, t, w]) => [null, t, h, w]) : stage.boosts, b = pool[Math.floor(nextDayAt(now, 0) / DAY + 0.5) % pool.length], m = left >= 25 ? 15 : left >= 12 ? Math.floor(left / 2) : left;
    out.push({ kind: '補強', title: b[1], note: b[3], min: m, href: '../' + b[2] }); left -= m;
  }
  if (left >= 5) out.push({ kind: '閱聽', title: '讀或聽你喜歡的內容，再記下份量', min: left, href: `#stage/${s.stage}` });
  return out;
}
// 依劍橋的累計時數換算。回傳年數範圍，並非保證。
export function estimate(stageId, minutes) {
  const i = STAGES.findIndex(x => x.id === stageId);
  const done = [...STAGES.slice(0, i)].reverse().find(x => x.hours)?.hours || [0, 0];
  return STAGES.slice(i).filter(x => x.hours).map(x => {
    const lo = x.hours[0] - done[0], hi = x.hours[1] - done[1];
    return { id: x.id, cefr: x.cefr, hours: x.hours, months: [lo * 60 / minutes / 30.4, hi * 60 / minutes / 30.4] };
  });
}
export function pathSummary(storage = store(), now = Date.now()) {
  const { state } = readPath(storage), stage = STAGE_BY_ID.get(state.stage) || null, p = stage && stageProgress(state, stage.id), task = currentTask(state);
  return {
    started: Boolean(stage), stage, due: dueCards(state, now).length, days: state.days.length,
    unitsDone: STAGES.reduce((n, x) => n + stageProgress(state, x.id).units, 0), unitsTotal: STAGES.length * UNITS_PER_STAGE,
    gatesPassed: STAGES.filter(x => state.gates[x.id]?.passedAt).length,
    next: !stage ? null : { href: 'path/' + task.href, title: task.type === 'unit' ? `第 ${stage.n} 階段 ${stage.cefr}・第 ${task.id.slice(-1)} 單元：${task.label}` : task.type === 'gate' ? `第 ${stage.n} 階段升級檢核` : `第 ${stage.n} 階段・持續閱聽與創作` },
    progress: p
  };
}
