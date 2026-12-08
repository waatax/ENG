import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, statSync} from 'node:fs';
import {BANDS, EXAMS, MISSIONS, SKELETON, VERBS} from '../dist/fluency/curriculum.mjs';
import {DAY, FLUENCY_KEY, advance, assessAttempt, availability, getAttempt, nextMission, readProgress, resolveMissionRoute, saveProgress, skillSummary} from '../dist/fluency/progress.mjs';
import {renderMission} from '../dist/fluency/training_view.mjs';
import {hasSentenceEvidence, keepReadingSession, makeReadingSession, readingWpm, weeklyWords} from '../dist/fluency/reading.mjs';
import {computeMasteryPassport, exportFullSiteBackup, restoreFullSiteBackup} from '../dist/mastery_passport.mjs';

const [mission] = MISSIONS;
const now = Date.UTC(2026,11,8);
const memory = () => { const values = new Map(); return {getItem: key => values.get(key), setItem:(key, value) => values.set(key, value)}; };

function complete(state, phase, at = now, {assist = '', mode = 'voice', missEvidence = false} = {}) {
  const correctEvidence = mission.forms[phase].reading.evidence;
  const actions = [
    ...(assist === 'text' ? [{type:'transcript'}] : [
      {type:'start-audio'},{type:'end-audio'},
      ...(assist === 'replay' ? [{type:'start-audio'},{type:'end-audio'}] : [])
    ]),
    {type:'answer-listen',choice:0},{type:'continue'},
    {type:'output',mode},
    ...(mode === 'skip' ? [{type:'continue'}] : [{type:'check-output',count:2},{type:'continue'},{type:'retry',done:true}]),
    {type:'start-read'}, {type:'answer-read',choice:0,evidence:missEvidence ? Number(!correctEvidence) : correctEvidence,seconds:28},
    {type:'continue'}, ...(phase === 0 ? [{type:'finish-drill',skill:'reading'}] : [])
  ];
  for (const action of actions) assert.ok(advance(state,mission,phase,action,at), action.type);
}

test('four bands, 50 unique skeleton words, 20 verbs, 48 original forms and audio', () => {
  assert.equal(new Set(SKELETON.flatMap(group => group.words)).size,50);
  assert.equal(new Set(VERBS).size,20);
  assert.equal(new Set(MISSIONS.map(item => item.id)).size,12);
  assert.equal(new Set(MISSIONS.flatMap(item => item.forms.map(form => form.listening.audio))).size,48);
  assert.equal(new Set(MISSIONS.flatMap(item => item.forms.map(form => form.reading.lines.map(([en]) => en).join(' ')))).size,48);
  for (const band of BANDS) assert.equal(MISSIONS.filter(item => item.band === band.id).length,3);
  for (const item of MISSIONS) {
    assert.equal(item.forms.length,4);
    for (const [phase,form] of item.forms.entries()) {
      assert.equal(new Set(form.listening.choices).size,3);
      assert.equal(new Set(form.reading.choices).size,3);
      assert.equal(form.speaking.checks.length,2);
      assert.ok(form.reading.lines[form.reading.evidence]?.[0]);
      for (const suffix of ['', '-model']) assert.ok(statSync(new URL(`../dist/fluency/audio/${item.id}-${phase}${suffix}.mp3`,import.meta.url)).size > 2000);
    }
  }
  assert.ok(EXAMS.every(exam => MISSIONS.some(item => item.id === exam.mission && item.band === exam.band)));
  assert.ok(existsSync(new URL('../dist/quest/simulation.html',import.meta.url)));
});

test('listening is gated by playback and survives reload without promoting a failed first attempt', () => {
  const storage = memory();
  const state = readProgress(storage);
  assert.equal(advance(state,mission,0,{type:'answer-listen',choice:0},now),false);
  assert.equal(advance(state,mission,0,{type:'end-audio'},now),false);
  assert.ok(advance(state,mission,0,{type:'start-audio'},now));
  assert.ok(saveProgress(state,storage));
  const reloaded = readProgress(storage);
  advance(reloaded,mission,0,{type:'start-audio'},now);
  advance(reloaded,mission,0,{type:'end-audio'},now);
  advance(reloaded,mission,0,{type:'answer-listen',choice:2},now);
  assert.equal(assessAttempt(getAttempt(reloaded,mission,0),mission.forms[0]).blind,false);
  assert.equal(advance(reloaded,mission,0,{type:'answer-listen',choice:0},now),false);
  assert.equal(getAttempt(reloaded,mission,0).listen,2);
});

test('reading requires a claim and evidence, and translation appears after committing', () => {
  const state = readProgress(memory());
  advance(state,mission,0,{type:'transcript'},now);
  advance(state,mission,0,{type:'answer-listen',choice:0},now);
  advance(state,mission,0,{type:'continue'},now);
  advance(state,mission,0,{type:'output',mode:'skip'},now);
  advance(state,mission,0,{type:'continue'},now);
  advance(state,mission,0,{type:'start-read'},now);
  assert.equal(advance(state,mission,0,{type:'answer-read',choice:0},now),false);
  assert.doesNotMatch(renderMission(state,mission,0,now),/飯不含蛋/);
  assert.ok(advance(state,mission,0,{type:'answer-read',choice:0,evidence:1,seconds:28},now));
  assert.match(renderMission(state,mission,0,now),/飯不含蛋/);
});

test('the immediate transfer and delayed forms have separate first results', () => {
  const state = readProgress(memory());
  assert.equal(nextMission(state,now).mission.id,'order');
  assert.equal(availability(state,mission,1,now).open,false);
  complete(state,0);
  assert.equal(nextMission(state,now).phase,1);
  assert.equal(skillSummary(state).listening.total,0);
  complete(state,1);
  assert.equal(availability(state,mission,2,now+3*DAY-1).open,false);
  assert.equal(nextMission(state,now+3*DAY).phase,2);
  complete(state,2,now+5*DAY);
  assert.equal(availability(state,mission,3,now+7*DAY).open,false);
  assert.equal(nextMission(state,now+9*DAY).phase,3);
  complete(state,3,now+9*DAY);
  assert.equal(advance(state,mission,1,{type:'start-audio'},now+9*DAY),false);
  assert.deepEqual(skillSummary(state).reading,{correct:3,total:3});
});

test('assisted listening, writing an oral reply, and a lucky reading answer do not inflate evidence', () => {
  const state = readProgress(memory());
  complete(state,0);
  complete(state,1,now,{assist:'text',mode:'typed',missEvidence:true});
  complete(state,2,now+3*DAY,{assist:'replay',mode:'skip'});
  const summary = skillSummary(state);
  assert.deepEqual(summary.listening,{correct:0,total:0});
  assert.deepEqual(summary.speaking,{correct:0,total:0});
  assert.deepEqual(summary.reading,{correct:1,total:2});
});

test('legacy backup and fluency can coexist and malformed stored state is recoverable', () => {
  const storage = memory();
  storage.setItem(FLUENCY_KEY,'broken');
  storage.setItem('english-quest-game-v2',JSON.stringify({xp:{total:99}}));
  const state = readProgress(storage);
  complete(state,0);
  complete(state,1);
  assert.ok(saveProgress(state,storage));
  const target = memory();
  assert.equal(restoreFullSiteBackup(exportFullSiteBackup(storage),target).restored,2);
  const passport = computeMasteryPassport(target);
  assert.equal(passport.questXp,99);
  assert.deepEqual(passport.direct.listening,{correct:1,total:1});
  assert.equal(resolveMissionRoute('#mission/constructor/0'),null);
  assert.equal(resolveMissionRoute('#mission/order/7'),null);
  assert.equal(resolveMissionRoute('#mission/order/1').phase,1);
});

test('long reading checks source quotes, stores summaries, and finds words across distinct articles', () => {
  const first = 'The library will extend its opening hours during the summer. The library team expects more visitors after work. Staff will run a four week trial and record the number of people entering in the evening before deciding whether to continue.';
  const second = 'The library offers a free weekly reading group. Visitors can sign up at the front desk and pick up a short story to read before the session. The organizer starts by asking each reader to point out a telling detail.';
  assert.ok(hasSentenceEvidence(first,'The LIBRARY will extend its opening hours'));
  assert.equal(hasSentenceEvidence(first,'summer hours begin next week'),false);
  assert.equal(hasSentenceEvidence(first,'the library'),false);
  assert.equal(makeReadingSession('Too short','advanced',30,true,now),null);
  const a = makeReadingSession(first,'intermediate',30,true,now);
  const b = makeReadingSession(second,'intermediate',30,false,now+DAY);
  let history = keepReadingSession([],a);
  history = keepReadingSession(history,makeReadingSession(first,'intermediate',15,true,now+DAY));
  assert.equal(history.length,1);
  assert.equal(history[0].seconds,30);
  assert.deepEqual(weeklyWords(history,now+DAY),[]);
  history = keepReadingSession(history,b);
  assert.deepEqual(weeklyWords(history,now+DAY).find(row=>row.word==='library'),{word:'library',count:3,articles:2});
  assert.deepEqual(weeklyWords(history,now+8*DAY),[]);
  assert.equal(readingWpm(a),a.words*2);
  assert.equal(readingWpm(b),null);
  assert.equal(readingWpm({...a,seconds:null}),null);
  const storage = memory();
  const state = readProgress(storage);
  state.reading = history;
  saveProgress(state,storage);
  assert.equal(readProgress(storage).reading.length,2);
  assert.doesNotMatch(exportFullSiteBackup(storage),/The library will extend/);
});
