import {CASES, CASE_BY_ID} from './dispatch_cases.mjs';

const STEPS = ['listen','reply','verify','done'];
const choice = (value, length) => Number.isInteger(value) && value >= 0 && value < length ? value : null;

function emptyCase() {
  return {step:'listen', plays:0, heard:false, transcript:false, choice:null,
    spoken:false, checks:0, decision:null, evidence:null, completedAt:null};
}

export function readCases(input) {
  const records = {};
  for (const scene of CASES) {
    const saved = input?.[scene.id];
    if (!saved || !STEPS.includes(saved.step)) continue;
    const record = {
      step:saved.step,
      plays:choice(saved.plays,100) ?? 99,
      heard:saved.heard === true,
      transcript:saved.transcript === true,
      choice:choice(saved.choice,scene.choices.length),
      spoken:saved.spoken === true,
      checks:choice(saved.checks,scene.reply.checks.length + 1) ?? 0,
      decision:choice(saved.decision,scene.decisions.length),
      evidence:choice(saved.evidence,scene.notice.length),
      completedAt:Number.isFinite(saved.completedAt) && saved.completedAt > 0 ? saved.completedAt : null
    };
    if (record.step !== 'listen' && (record.choice === null || (!record.heard && !record.transcript))) continue;
    if (record.step === 'done' && (record.decision === null || record.evidence === null || record.completedAt === null)) continue;
    records[scene.id] = record;
  }
  return records;
}

export const caseRecord = (state, scene) => state.cases[scene.id] || emptyCase();

export function advanceCase(state, scene, action, now = Date.now()) {
  const record = caseRecord(state,scene);
  switch (record.step) {
    case 'listen':
      if (action.type === 'start-audio') record.plays = Math.min(99,record.plays + 1);
      else if (action.type === 'end-audio' && record.plays > 0) record.heard = true;
      else if (action.type === 'transcript') record.transcript = true;
      else if (action.type === 'answer-listen' && (record.heard || record.transcript) && choice(action.choice,scene.choices.length) !== null) {
        record.choice = action.choice;
        record.step = 'reply';
      } else return false;
      break;
    case 'reply':
      if (action.type !== 'case-reply' || choice(action.checks,scene.reply.checks.length + 1) === null) return false;
      record.spoken = action.spoken === true;
      record.checks = record.spoken ? action.checks : 0;
      record.step = 'verify';
      break;
    case 'verify':
      if (action.type !== 'case-decision' || choice(action.choice,scene.decisions.length) === null
        || choice(action.evidence,scene.notice.length) === null) return false;
      record.decision = action.choice;
      record.evidence = action.evidence;
      record.completedAt = now;
      record.step = 'done';
      break;
    default:
      return false;
  }
  state.cases[scene.id] = record;
  return true;
}

export function caseEvidence(record, scene) {
  return {
    listening:record.choice === 0 && record.heard && record.plays === 1 && !record.transcript,
    speaking:record.spoken && record.checks === scene.reply.checks.length,
    reading:record.decision === 0 && record.evidence === scene.evidence
  };
}

export function caseSummary(state, since = 0) {
  const completed = CASES.filter(scene => state.cases[scene.id]?.step === 'done' && state.cases[scene.id].completedAt >= since);
  const clear = completed.filter(scene => Object.values(caseEvidence(caseRecord(state,scene),scene)).every(Boolean)).length;
  return {completed:completed.length,clear,all:CASES.length};
}

export function nextCase(state) {
  const inBand = CASES.filter(scene => scene.band === state.settings.band);
  return inBand.find(scene => state.cases[scene.id] && caseRecord(state,scene).step !== 'done')
    || inBand.find(scene => !state.cases[scene.id])
    || CASES.find(scene => caseRecord(state,scene).step !== 'done')
    || null;
}

export function resolveCase(hash) {
  const [, id] = /^#cases\/([a-z]+)$/.exec(hash) || [];
  return CASE_BY_ID.get(id) || null;
}
