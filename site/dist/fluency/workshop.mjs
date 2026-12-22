import {WORKSHOPS, diagnoseOutput} from './workshop_content.mjs';
import {reviewDue} from './study_state.mjs';

export function resolveWorkshop(hash) {
  const [, id, review] = /^#workshop\/([a-z]+)(\/review)?$/.exec(hash) || [];
  const lesson = WORKSHOPS.find(item => item.id === id);
  return lesson ? {lesson, review:Boolean(review)} : null;
}

export function startWorkshop(route, study, now = Date.now()) {
  const card = study.cards[route.lesson.id];
  if (route.review && (!card || reviewDue(card) > now)) return {step:'unavailable'};
  return {step:route.review ? 'output' : 'preview', review:route.review};
}

export function advanceWorkshop(task, lesson, action) {
  const typed = typeof action.text === 'string' ? action.text.trim().slice(0, 500) : '';
  switch (task.step) {
    case 'preview':
      if (action.type === 'start') return {...task, step:'infer'};
      break;
    case 'infer':
      if (action.type === 'infer' && typed) return {...task, guess:typed, step:'compare'};
      break;
    case 'compare':
      if (action.type === 'continue') return {...task, step:'output'};
      break;
    case 'output':
      if (action.type === 'attempt' && (typed || action.spoken)) {
        return {...task, step:'feedback', output:typed, note:typed ? diagnoseOutput(typed, lesson) : ''};
      }
      break;
    case 'feedback':
      if (action.type === 'hide') return {step:'retry', review:task.review};
      break;
    case 'retry':
      if (action.type === 'attempt' && (typed || action.spoken)) {
        return {...task, step:task.review ? 'rate' : 'transfer'};
      }
      break;
    case 'transfer':
      if (action.type === 'attempt' && (typed || action.spoken)) return {...task, step:'reflect'};
      break;
    case 'reflect':
      if (action.type === 'finish') return {...task, step:'done'};
      break;
    case 'rate':
      if (action.type === 'rate' && typeof action.recalled === 'boolean') return {...task, step:'done'};
      break;
  }
  return task;
}
