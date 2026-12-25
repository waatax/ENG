// 深度教學補強進度紀錄：單元遷移檢核（48 題）、階段診所挑戰（16 題）、考制題感體驗（16 題）與已勾選學習資料。
// 獨立鍵值 eq_path_clinic_v1，與既有的 eq_path_v1 零衝突，並納入全站學習護照備份。
export const CLINIC_KEY = 'eq_path_clinic_v1';
export const CLINIC_VERSION = 1;

const store = () => { try { return globalThis.localStorage; } catch { return null; } };
const obj = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});

export const emptyClinic = () => ({
  version: CLINIC_VERSION,
  unitChecks: {},   // { 's1-u1': { pick: 0, ok: true, at: 123 } }
  stageChecks: {},  // { 'cl-s1-1': { pick: 0, ok: true, at: 123 } }
  samplers: {},     // { 'smp-sat': { pick: 0, ok: true, at: 123 } }
  resources: []     // ['s1:0', 's5:2', ...]
});

export function readClinic(storage = store()) {
  let raw = null;
  try { raw = storage?.getItem(CLINIC_KEY); } catch { return { state: emptyClinic(), locked: true }; }
  if (!raw) return { state: emptyClinic(), locked: false };
  let v;
  try { v = JSON.parse(raw); } catch { return { state: emptyClinic(), locked: true }; }
  if (!v || typeof v !== 'object' || Array.isArray(v) || (Number.isFinite(v.version) && v.version > CLINIC_VERSION)) {
    return { state: emptyClinic(), locked: true };
  }
  const s = emptyClinic();
  for (const [id, r] of Object.entries(obj(v.unitChecks))) {
    if (/^s[1-8]-u[1-6]$/.test(id) && Number.isInteger(r?.pick) && r.pick >= 0 && r.pick < 6) {
      s.unitChecks[id] = { pick: r.pick, ok: Boolean(r.ok), at: Number.isFinite(r.at) ? r.at : 0 };
    }
  }
  for (const [id, r] of Object.entries(obj(v.stageChecks))) {
    if (/^cl-s[1-8]-[12]$/.test(id) && Number.isInteger(r?.pick) && r.pick >= 0 && r.pick < 6) {
      s.stageChecks[id] = { pick: r.pick, ok: Boolean(r.ok), at: Number.isFinite(r.at) ? r.at : 0 };
    }
  }
  for (const [id, r] of Object.entries(obj(v.samplers))) {
    if (/^smp-[a-z0-9-]+$/.test(id) && r && (Number.isInteger(r.pick) || (Array.isArray(r.pick) && r.pick.every(Number.isInteger)))) {
      s.samplers[id] = { pick: r.pick, ok: Boolean(r.ok), at: Number.isFinite(r.at) ? r.at : 0 };
    }
  }
  if (Array.isArray(v.resources)) {
    s.resources = [...new Set(v.resources.filter(x => typeof x === 'string' && /^s[1-8]:\d{1,2}$/.test(x)))].slice(0, 200);
  }
  return { state: s, locked: false };
}

export function updateClinic(fn, { storage = store(), now = Date.now() } = {}) {
  const { state, locked } = readClinic(storage);
  const result = fn(state, now);
  let saved = false;
  if (!locked) {
    try { storage?.setItem(CLINIC_KEY, JSON.stringify(state)); saved = true; } catch { /* private mode */ }
  }
  return { state, saved, result };
}

export function recordUnitCheck(s, unitId, pick, now = Date.now()) {
  if (!/^s[1-8]-u[1-6]$/.test(unitId) || !Number.isInteger(pick) || pick < 0 || pick > 2) return false;
  if (s.unitChecks[unitId]) return false;
  s.unitChecks[unitId] = { pick, ok: pick === 0, at: now };
  return true;
}

export function recordStageCheck(s, checkId, pick, now = Date.now()) {
  if (!/^cl-s[1-8]-[12]$/.test(checkId) || !Number.isInteger(pick) || pick < 0 || pick > 2) return false;
  if (s.stageChecks[checkId]) return false;
  s.stageChecks[checkId] = { pick, ok: pick === 0, at: now };
  return true;
}

export function recordSamplerAnswer(s, samplerId, pick, ok, now = Date.now()) {
  if (!/^smp-[a-z0-9-]+$/.test(samplerId)) return false;
  if (s.samplers[samplerId]) return false;
  s.samplers[samplerId] = { pick, ok: Boolean(ok), at: now };
  return true;
}

export function toggleResourceDone(s, resKey) {
  if (!/^s[1-8]:\d{1,2}$/.test(resKey)) return false;
  const set = new Set(s.resources);
  if (set.has(resKey)) set.delete(resKey); else set.add(resKey);
  s.resources = [...set].sort();
  return set.has(resKey);
}

export function clinicSummary(storage = store()) {
  const { state } = readClinic(storage);
  const unitChecks = Object.values(state.unitChecks);
  const stageChecks = Object.values(state.stageChecks);
  const samplers = Object.values(state.samplers);
  return {
    unitDone: unitChecks.length,
    unitRight: unitChecks.filter(x => x.ok).length,
    stageDone: stageChecks.length,
    stageRight: stageChecks.filter(x => x.ok).length,
    samplersDone: samplers.length,
    samplersRight: samplers.filter(x => x.ok).length,
    resourcesChecked: state.resources.length
  };
}
