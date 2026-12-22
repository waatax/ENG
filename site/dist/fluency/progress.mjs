import {BANDS, EXAMS, MISSIONS, MISSION_BY_ID} from './curriculum.mjs';
import {cleanReadingSessions} from './reading.mjs';
import {readCases} from './dispatch.mjs';
import {readStudy} from './study_state.mjs';

export const FLUENCY_KEY = 'eq_fluency_v1';
export const DAY = 86_400_000;
export const PHASES = ['首次實作','換情境驗證','第 3 天複測','第 7 天複測'];
export const SKILLS = {listening:'聽懂', speaking:'說清楚', reading:'讀準'};
export const ROUTINES = {pilot:'試跑', sprint:'衝刺', maintain:'維持'};
const STEPS = ['listen','listen-feedback','speak','speak-check','speak-feedback','speak-retry','read-ready','read','read-feedback','drill','done'];
const isTime = value => Number.isFinite(value) && value > 0;
const isIndex = (value, length) => Number.isInteger(value) && value >= 0 && value < length;
const checkCount = (value, max) => isIndex(value, max + 1) ? value : null;

export function browserStorage() {
  try { return globalThis.localStorage; } catch { return undefined; }
}

function cleanAttempt(input, form, phase) {
  if (!input || typeof input !== 'object' || !STEPS.includes(input.step)) return null;
  const answer = (value, length) => isIndex(value, length) ? value : null;
  const attempt = {
    step:input.step, plays:isIndex(input.plays, 100) ? input.plays : 99,
    heard:input.heard === true, transcript:input.transcript === true,
    listen:answer(input.listen, form.listening.choices.length),
    mode:['voice','typed','skip'].includes(input.mode) ? input.mode : null,
    firstChecks:checkCount(input.firstChecks, form.speaking.checks.length),
    retry:input.retry === true,
    read:answer(input.read, form.reading.choices.length),
    evidence:answer(input.evidence, form.reading.lines.length),
    readSeconds:isTime(input.readSeconds) && input.readSeconds <= 900 ? input.readSeconds : null,
    drill:Object.hasOwn(SKILLS, input.drill) ? input.drill : null,
    completedAt:isTime(input.completedAt) ? input.completedAt : null
  };
  const step = STEPS.indexOf(attempt.step);
  if ((step >= 1 && attempt.listen === null) || (step >= 3 && !attempt.mode)
    || (step >= 4 && attempt.mode !== 'skip' && attempt.firstChecks === null)
    || (step >= 8 && (attempt.read === null || attempt.evidence === null))
    || (attempt.step === 'drill' && phase !== 0)
    || (attempt.step === 'done' && !attempt.completedAt)) return null;
  return attempt;
}

export function readProgress(storage = browserStorage()) {
  let input;
  try { input = JSON.parse(storage?.getItem(FLUENCY_KEY) || 'null'); } catch {}
  const settings = input?.settings;
  const state = {
    settings:{
      band:BANDS.some(band => band.id === settings?.band) ? settings.band : 'starter',
      focus:Object.hasOwn(SKILLS, settings?.focus) ? settings.focus : 'listening',
      routine:Object.hasOwn(ROUTINES, settings?.routine) ? settings.routine : 'pilot',
      exam:EXAMS.some(exam => exam.id === settings?.exam) ? settings.exam : ''
    },
    attempts:{},
    cases:readCases(input?.cases),
    study:readStudy(input?.study, settings?.exam),
    reading:cleanReadingSessions(input?.reading),
    experiment: typeof input?.experiment === 'string' ? input.experiment.slice(0, 500) : ''
  };
  for (const mission of MISSIONS) {
    for (let phase = 0; phase < mission.forms.length; phase++) {
      const key = attemptKey(mission, phase);
      const attempt = cleanAttempt(input?.attempts?.[key], mission.forms[phase], phase);
      if (!attempt || !availability(state, mission, phase, attempt.completedAt || Infinity).open) break;
      state.attempts[key] = attempt;
      if (attempt.step !== 'done') break;
    }
  }
  return state;
}

export function saveProgress(state, storage = browserStorage()) {
  try {
    if (!storage) return false;
    storage.setItem(FLUENCY_KEY, JSON.stringify(state));
    return true;
  } catch { return false; }
}

export const attemptKey = (mission, phase) => `${mission.id}:${phase}`;
export const getAttempt = (state, mission, phase) => state.attempts[attemptKey(mission, phase)];
export const isFinished = (state, mission, phase) => getAttempt(state, mission, phase)?.step === 'done';

export function availability(state, mission, phase, now = Date.now()) {
  if (!isIndex(phase, mission.forms.length)) return {open:false};
  if (phase === 0) return {open:true};
  if (!isFinished(state, mission, phase - 1)) return {open:false};
  if (phase === 1) return {open:true};
  const immediate = getAttempt(state, mission, 1).completedAt;
  const dueAt = phase === 2 ? immediate + 3 * DAY : Math.max(immediate + 7 * DAY, getAttempt(state, mission, 2).completedAt + 4 * DAY);
  return {open:now >= dueAt, dueAt};
}

const emptyAttempt = () => ({step:'listen', plays:0, heard:false, transcript:false, listen:null, mode:null,
  firstChecks:null, retry:false, read:null, evidence:null, readSeconds:null, drill:null, completedAt:null});

export function assessAttempt(attempt, form) {
  return {
    blind:attempt.heard && !attempt.transcript && attempt.plays === 1,
    listening:attempt.listen === 0,
    speaking:attempt.mode === 'voice' ? attempt.firstChecks : null,
    speakingTotal:form.speaking.checks.length,
    reading:attempt.read === 0,
    evidence:attempt.evidence === form.reading.evidence,
    readSeconds:attempt.readSeconds
  };
}

export function recommendedDrill(attempt, form, focus) {
  const result = assessAttempt(attempt, form);
  const gaps = [!result.blind || !result.listening ? 'listening' : null,
    result.speaking === null || result.speaking < result.speakingTotal ? 'speaking' : null,
    !result.reading || !result.evidence ? 'reading' : null].filter(Boolean);
  return gaps.includes(focus) ? focus : gaps[0] || focus;
}

export function advance(state, mission, phase, action, now = Date.now()) {
  if (!availability(state, mission, phase, now).open) return false;
  const form = mission.forms[phase];
  const attempt = getAttempt(state, mission, phase) || emptyAttempt();
  switch (attempt.step) {
    case 'listen':
      if (action.type === 'start-audio') attempt.plays = Math.min(99, attempt.plays + 1);
      else if (action.type === 'end-audio' && attempt.plays > 0) attempt.heard = true;
      else if (action.type === 'transcript') attempt.transcript = true;
      else if (action.type === 'answer-listen' && (attempt.heard || attempt.transcript) && isIndex(action.choice, form.listening.choices.length)) {
        attempt.listen = action.choice;
        attempt.step = 'listen-feedback';
      } else return false;
      break;
    case 'listen-feedback':
      if (action.type !== 'continue') return false;
      attempt.step = 'speak';
      break;
    case 'speak':
      if (action.type !== 'output' || !['voice','typed','skip'].includes(action.mode)) return false;
      attempt.mode = action.mode;
      attempt.step = action.mode === 'skip' ? 'speak-feedback' : 'speak-check';
      break;
    case 'speak-check': {
      if (action.type !== 'check-output') return false;
      const checks = checkCount(action.count, form.speaking.checks.length);
      if (checks === null) return false;
      attempt.firstChecks = checks;
      attempt.step = 'speak-feedback';
      break;
    }
    case 'speak-feedback':
      if (action.type !== 'continue') return false;
      attempt.step = attempt.mode === 'skip' ? 'read-ready' : 'speak-retry';
      break;
    case 'speak-retry':
      if (action.type !== 'retry') return false;
      attempt.retry = action.done === true;
      attempt.step = 'read-ready';
      break;
    case 'read-ready':
      if (action.type !== 'start-read') return false;
      attempt.step = 'read';
      break;
    case 'read':
      if (action.type !== 'answer-read' || !isIndex(action.choice, form.reading.choices.length)
        || !isIndex(action.evidence, form.reading.lines.length)) return false;
      attempt.read = action.choice;
      attempt.evidence = action.evidence;
      attempt.readSeconds = isTime(action.seconds) && action.seconds <= 900 ? action.seconds : null;
      attempt.step = 'read-feedback';
      break;
    case 'read-feedback':
      if (action.type !== 'continue') return false;
      if (phase === 0) {
        attempt.step = 'drill';
        attempt.drill = recommendedDrill(attempt, form, state.settings.focus);
      } else {
        attempt.step = 'done';
        attempt.completedAt = now;
      }
      break;
    case 'drill':
      if (action.type !== 'finish-drill' || !Object.hasOwn(SKILLS, action.skill)) return false;
      attempt.drill = action.skill;
      attempt.step = 'done';
      attempt.completedAt = now;
      break;
    default:
      return false;
  }
  state.attempts[attemptKey(mission, phase)] = attempt;
  return true;
}

export function nextMission(state, now = Date.now()) {
  const list = MISSIONS.filter(mission => mission.band === state.settings.band);
  for (const inProgress of [true, false]) {
    for (const phase of [3, 2, 1, 0]) {
      const mission = list.find(item => !isFinished(state, item, phase) && availability(state, item, phase, now).open
        && (!inProgress || getAttempt(state, item, phase)));
      if (mission) return {mission, phase};
    }
  }
  return null;
}

export function skillSummary(state, since = 0) {
  const scores = {listening:{correct:0,total:0}, speaking:{correct:0,total:0}, reading:{correct:0,total:0}, completed:0};
  for (const mission of MISSIONS) {
    for (let phase = 0; phase < mission.forms.length; phase++) {
      const attempt = getAttempt(state, mission, phase);
      if (attempt?.step !== 'done' || attempt.completedAt < since) continue;
      scores.completed++;
      // Measure carryover separately from the first, supported learning cycle.
      if (phase === 0) continue;
      const result = assessAttempt(attempt, mission.forms[phase]);
      if (result.blind) {
        scores.listening.total++;
        scores.listening.correct += Number(result.listening);
      }
      if (result.speaking !== null) {
        scores.speaking.total++;
        scores.speaking.correct += Number(result.speaking === result.speakingTotal);
      }
      scores.reading.total++;
      scores.reading.correct += Number(result.reading && result.evidence);
    }
  }
  return scores;
}

export function resolveMissionRoute(hash) {
  const [, id, phase] = /^#mission\/([a-z]+)\/([0-3])$/.exec(hash) || [];
  return Object.hasOwn(MISSION_BY_ID, id) ? {mission:MISSION_BY_ID[id], phase:Number(phase)} : null;
}
