import {EXAMS} from './curriculum.mjs';
import {WORKSHOPS} from './workshop_content.mjs';

export const PURPOSES = {daily:'生活與旅行', work:'工作與討論', exam:'考試準備'};
export const MINUTES = [5, 10, 15, 25];
export const REVIEW_DAYS = [1, 3, 7, 14, 30];
const DAY = 86_400_000;
const isTime = value => Number.isSafeInteger(value) && value > 0 && value <= 8.64e15 - REVIEW_DAYS.at(-1) * DAY;
const validCount = value => Number.isInteger(value) && value >= 0 && value <= 100000;

export function readStudy(input, exam) {
  const plan = input?.plan;
  const cards = {};
  for (const {id} of WORKSHOPS) {
    const card = input?.cards?.[id];
    if (!isTime(card?.completedAt)) continue;
    const stage = Number.isInteger(card.stage) && card.stage >= 0 && card.stage < REVIEW_DAYS.length ? card.stage : 0;
    const reviewedAt = isTime(card.reviewedAt) && card.reviewedAt >= card.completedAt ? card.reviewedAt : null;
    const reviews = reviewedAt && validCount(card.reviews) ? card.reviews : 0;
    cards[id] = {
      completedAt:card.completedAt,
      reviewedAt,
      stage:reviewedAt ? stage : 0,
      reviews,
      recalled:validCount(card.recalled) && card.recalled <= reviews ? card.recalled : 0,
      question:typeof card.question === 'string' ? card.question.trim().slice(0, 140) : ''
    };
  }
  return {
    plan:{
      purpose:Object.hasOwn(PURPOSES, plan?.purpose) ? plan.purpose : EXAMS.some(item => item.id === exam) ? 'exam' : 'daily',
      minutes:MINUTES.includes(plan?.minutes) ? plan.minutes : 10,
      saved:plan?.saved === true
    },
    cards
  };
}

export function reviewDue(card) {
  return (card.reviewedAt || card.completedAt) + REVIEW_DAYS[card.stage] * DAY;
}

export function dueWorkshops(study, now = Date.now()) {
  return WORKSHOPS.filter(({id}) => study.cards[id] && reviewDue(study.cards[id]) <= now)
    .sort((a, b) => reviewDue(study.cards[a.id]) - reviewDue(study.cards[b.id]));
}

export function completeWorkshop(study, id, now = Date.now()) {
  if (!WORKSHOPS.some(item => item.id === id) || study.cards[id] || !isTime(now)) return false;
  study.cards[id] = {completedAt:now, reviewedAt:null, stage:0, reviews:0, recalled:0, question:''};
  return true;
}

export function reviewWorkshop(study, id, recalled, now = Date.now()) {
  const card = Object.hasOwn(study.cards, id) && study.cards[id];
  if (!card || !isTime(now) || now < reviewDue(card) || typeof recalled !== 'boolean') return false;
  card.reviewedAt = now;
  card.stage = recalled ? Math.min(card.stage + 1, REVIEW_DAYS.length - 1) : 0;
  if (card.reviews < 100000) {
    card.reviews++;
    card.recalled += Number(recalled);
  }
  return true;
}
