import {BANDS, EXAMS, MISSIONS, MISSION_BY_ID} from './curriculum.mjs';
import {PHASES, availability, getAttempt, isFinished, nextMission} from './progress.mjs';
import {dueWorkshops} from './study_state.mjs';
import {WORKSHOPS} from './workshop_content.mjs';
import {CASES} from './dispatch_cases.mjs';
import {caseRecord} from './dispatch.mjs';

const PRIORITY = {
  daily:['order','plans','policy','seminar'],
  work:['schedule','clarify','handover','proposal'],
  exam:['directions','returns','policy','claims']
};

export function planTarget(state) {
  const band = BANDS.findIndex(item => item.id === state.settings.band);
  const {purpose} = state.study.plan;
  const exam = purpose === 'exam' && EXAMS.find(item => item.id === state.settings.exam);
  const preferred = exam?.band === state.settings.band ? exam.mission : PRIORITY[purpose][band];
  return MISSION_BY_ID[preferred];
}

export function recommendStudy(state, now = Date.now()) {
  const selected = nextMission(state, now);
  const openReviews = MISSIONS.flatMap(mission => [2,3].map(phase => ({
    mission, phase, due:availability(state, mission, phase, now)
  })).filter(({phase, due}) => due.open && !isFinished(state, mission, phase)))
    .sort((a, b) => a.due.dueAt - b.due.dueAt);
  const [review] = openReviews;
  const [recall] = dueWorkshops(state.study, now);
  const lesson = WORKSHOPS.find(item => item.band === state.settings.band);
  const target = planTarget(state);
  const active = selected && getAttempt(state, selected.mission, selected.phase);
  const fresh = target && !isFinished(state, target, 0) && {mission:target, phase:0};
  if (active) return missionAction(selected, '接續練習');
  const pendingCase = CASES.find(scene => state.cases[scene.id] && caseRecord(state,scene).step !== 'done');
  if (pendingCase) return {
    title:pendingCase.title, detail:pendingCase.goal, label:'未完成的案件',
    href:`#cases/${pendingCase.id}`, cta:'接續案件'
  };
  if (review) return missionAction(review, '新情境複測');
  if (selected?.phase === 1) return missionAction(selected, '換情境驗證');
  if (recall) return {
    title:recall.title, detail:'先憑記憶說一次，再核對。', label:'到期回想',
    href:`#workshop/${recall.id}/review`, cta:'開始回想'
  };
  if (state.study.plan.saved && state.study.plan.minutes === 5 && lesson && !state.study.cards[lesson.id]) {
    return {
      title:lesson.title, detail:'先從短文猜意思，再換成自己的句子。', label:'短練習',
      href:`#workshop/${lesson.id}`, cta:'開始短練習'
    };
  }
  if (fresh || selected) return missionAction(fresh || selected, PHASES[0]);
  return {title:'本輪情境已完成', detail:'回顧最近在哪些新情境用得上，或調整學習目標。', label:'學習紀錄', href:'#record', cta:'查看實戰紀錄'};
}

function missionAction({mission, phase}, label) {
  return {
    title:mission.title, detail:`這次的情境是「${mission.forms[phase].title}」。`, label,
    href:`#mission/${mission.id}/${phase}`,
    cta:label === '接續練習' ? '接續練習' : '進入情境'
  };
}
