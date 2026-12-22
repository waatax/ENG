import assert from 'node:assert/strict';
import test from 'node:test';
import {BANDS, MISSION_BY_ID} from '../dist/fluency/curriculum.mjs';
import {DAY, FLUENCY_KEY, advance, readProgress, saveProgress, skillSummary} from '../dist/fluency/progress.mjs';
import {planTarget, recommendStudy} from '../dist/fluency/study_plan.mjs';
import {completeWorkshop, dueWorkshops, reviewDue, reviewWorkshop} from '../dist/fluency/study_state.mjs';
import {advanceWorkshop, resolveWorkshop, startWorkshop} from '../dist/fluency/workshop.mjs';
import {WORKSHOPS, diagnoseOutput} from '../dist/fluency/workshop_content.mjs';
import {renderWorkshop} from '../dist/fluency/workshop_view.mjs';
import {computeMasteryPassport, exportFullSiteBackup, restoreFullSiteBackup} from '../dist/mastery_passport.mjs';

const now = Date.UTC(2026,11,8);
const [lesson] = WORKSHOPS;
const route = {lesson, review:false};
const memory = () => {
  const data = new Map();
  return {getItem:key => data.get(key), setItem:(key,value) => data.set(key,value)};
};

test('goals prioritize real missions at the selected level, and a short plan can start one lesson', () => {
  const state = readProgress(memory());
  assert.equal(planTarget(state).id,'order');
  state.study.plan = {purpose:'work',minutes:15,saved:true};
  state.settings.band = 'intermediate';
  assert.equal(recommendStudy(state,now).href,'#mission/handover/0');
  state.study.plan.minutes = 5;
  assert.equal(recommendStudy(state,now).href,'#workshop/handoff');
  state.study.plan.purpose = 'exam';
  state.settings.exam = 'toefl';
  assert.equal(planTarget(state).band,'intermediate');
  state.settings.band = 'advanced';
  assert.equal(planTarget(state).id,'seminar');
});

test('recommendation resumes a started attempt and exposes due new situations across levels', () => {
  const state = readProgress(memory());
  const mission = MISSION_BY_ID.order;
  advance(state,mission,0,{type:'transcript'},now);
  assert.equal(recommendStudy(state,now).label,'接續練習');
  const done = {step:'done',completedAt:now};
  state.attempts = {'order:0':done,'order:1':done};
  state.settings.band = 'advanced';
  completeWorkshop(state.study,lesson.id,now);
  assert.equal(recommendStudy(state,now+DAY).href,'#workshop/choices/review');
  assert.equal(recommendStudy(state,now+3*DAY).href,'#mission/order/2');
});

test('parallel text and example answers are gated by attempts and the retry hides prior text', () => {
  const state = readProgress(memory());
  let task = startWorkshop(route,state.study,now);
  const show = () => renderWorkshop(state,route,task,now);
  const step = action => { task = advanceWorkshop(task,lesson,action); };
  assert.ok(!show().includes(lesson.target));
  step({type:'start'});
  assert.ok(!show().includes(lesson.lines[0][1]));
  step({type:'infer',text:' '});
  assert.equal(task.step,'infer');
  step({type:'infer',text:'<script> 茶沒了'});
  assert.ok(show().includes('&lt;script&gt;'));
  assert.ok(show().includes(lesson.lines[0][1]));
  step({type:'continue'});
  assert.ok(!show().includes(lesson.model));
  step({type:'attempt',text:'I’d like a glass cold water. Do you have hot tea?'});
  assert.ok(show().includes('杯子和飲料之間用 of'));
  step({type:'hide'});
  assert.ok(!show().includes(lesson.model));
  assert.ok(!show().includes('glass cold water'));
  step({type:'attempt',spoken:true});
  assert.equal(task.step,'transfer');
  assert.ok(!show().includes(lesson.example));
  step({type:'attempt',spoken:true});
  assert.ok(show().includes(lesson.example));
  step({type:'finish'});
  assert.equal(task.step,'done');
  assert.equal(skillSummary(state).speaking.total,0);
});

test('workshop content spans all levels, and common valid alternatives do not get false rule feedback', () => {
  assert.deepEqual(WORKSHOPS.map(item => item.band),BANDS.map(item => item.id));
  for (const item of WORKSHOPS) {
    assert.ok(item.lines.every(([en,zh]) => en && zh));
    assert.equal(MISSION_BY_ID[item.mission].band,item.band);
    assert.equal(diagnoseOutput(item.model,item),'');
  }
  assert.equal(diagnoseOutput('Can I get a cold water? Do you have any hot tea?',lesson),'');
  assert.equal(diagnoseOutput('I can’t meet at two because I have class, so could we meet at four?',WORKSHOPS[1]),'');
  assert.equal(resolveWorkshop('#workshop/constructor'),null);
});

test('early repeats do not advance recall; self-assessed lapses reset the interval', () => {
  const state = readProgress(memory());
  const {study} = state;
  assert.equal(startWorkshop({...route,review:true},study,now).step,'unavailable');
  assert.ok(completeWorkshop(study,lesson.id,now));
  assert.equal(completeWorkshop(study,lesson.id,now+1),false);
  const card = study.cards[lesson.id];
  assert.equal(reviewDue(card),now+DAY);
  assert.equal(reviewWorkshop(study,lesson.id,true,now+DAY-1),false);
  assert.deepEqual(dueWorkshops(study,now+DAY),[lesson]);
  let task = startWorkshop({...route,review:true},study,now+DAY);
  for (const action of [{type:'attempt',spoken:true},{type:'hide'},{type:'attempt',spoken:true},{type:'rate',recalled:true}]) {
    task = advanceWorkshop(task,lesson,action);
  }
  assert.equal(task.step,'done');
  assert.ok(reviewWorkshop(study,lesson.id,true,now+DAY));
  assert.equal(reviewWorkshop(study,lesson.id,true,now+DAY),false);
  assert.equal(reviewDue(card),now+4*DAY);
  assert.ok(reviewWorkshop(study,lesson.id,false,now+4*DAY));
  assert.equal(reviewDue(card),now+5*DAY);
  assert.deepEqual([card.recalled,card.reviews],[1,2]);
});

test('existing backups are readable and new plans, due dates, and questions survive restore', () => {
  const storage = memory();
  storage.setItem(FLUENCY_KEY,JSON.stringify({settings:{band:'foundation',exam:'cap'}}));
  const state = readProgress(storage);
  assert.equal(state.study.plan.purpose,'exam');
  assert.equal(state.study.plan.saved,false);
  completeWorkshop(state.study,'reschedule',now);
  state.study.cards.reschedule.question = 'What could we do instead?';
  state.study.plan.saved = true;
  saveProgress(state,storage);
  const restored = memory();
  assert.ok(restoreFullSiteBackup(exportFullSiteBackup(storage),restored).ok);
  assert.deepEqual(readProgress(restored).study,state.study);
  const passport = computeMasteryPassport(restored);
  assert.ok(passport.hasStudyProgress);
  assert.equal(passport.workshopCount,1);
});
