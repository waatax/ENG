import {test} from 'node:test';
import assert from 'node:assert/strict';
import {statSync} from 'node:fs';
import {CASES} from '../dist/fluency/dispatch_cases.mjs';
import {advanceCase, caseEvidence, caseRecord, caseSummary, nextCase, resolveCase} from '../dist/fluency/dispatch.mjs';
import {renderCase, renderCases} from '../dist/fluency/dispatch_view.mjs';
import {BANDS, MISSION_BY_ID} from '../dist/fluency/curriculum.mjs';
import {DAY, readProgress, saveProgress, skillSummary} from '../dist/fluency/progress.mjs';
import {renderOverview} from '../dist/fluency/training_view.mjs';
import {exportFullSiteBackup, restoreFullSiteBackup} from '../dist/mastery_passport.mjs';

const now = Date.UTC(2026,11,8);
const [station,market] = CASES;
const memory = () => {const store=new Map();return {getItem:key=>store.get(key),setItem:(key,value)=>store.set(key,value)};};
const apply = (state,scene,actions) => {for (const action of actions) assert.equal(advanceCase(state,scene,action,now),true,action.type);};
const play = [{type:'start-audio'}, {type:'end-audio'}];
const listen = choice => ({type:'answer-listen',choice});
const speak = {type:'case-reply',spoken:true,checks:2};
const decide = (choice,evidence) => ({type:'case-decision',choice,evidence});

test('eight cases cover every course band and ship audio for all three branches', () => {
  assert.equal(new Set(CASES.map(scene=>scene.id)).size,8);
  for (const band of BANDS) assert.equal(CASES.filter(scene=>scene.band===band.id).length,2);
  for (const scene of CASES) {
    assert.equal(MISSION_BY_ID[scene.training].band,scene.band);
    assert.equal(new Set(scene.reactions).size,scene.choices.length);
    assert.ok(scene.notice[scene.evidence]);
    for (const suffix of ['','-model',...scene.reactions.map((_,i)=>`-reply-${i}`)]) {
      assert.ok(statSync(new URL(`../dist/fluency/audio/case-${scene.id}${suffix}.mp3`,import.meta.url)).size > 1000);
    }
  }
  assert.equal(resolveCase('#cases/constructor'),null);
  assert.equal(resolveCase('#cases/station'),station);
});

test('first listening decisions produce different English replies and cannot be changed on reload', () => {
  const storage = memory();
  const state = readProgress(storage);
  assert.equal(advanceCase(state,station,listen(0),now),false);
  assert.equal(advanceCase(state,station,{type:'end-audio'},now),false);
  apply(state,station,[...play,listen(1)]);
  assert.match(renderCase(state,station),/修正方向/);
  assert.ok(renderCase(state,station).includes(station.reactions[1]));
  assert.ok(!renderCase(state,station).includes(station.reactions[0]));
  saveProgress(state,storage);
  const restored = readProgress(storage);
  assert.equal(caseRecord(restored,station).step,'reply');
  assert.equal(advanceCase(restored,station,listen(0),now),false);
  assert.equal(caseRecord(restored,station).choice,1);
});

test('only an unassisted first listen, actual oral self-check and supported reading qualify', () => {
  const state = readProgress(memory());
  apply(state,station,[...play,listen(0),speak]);
  assert.equal(advanceCase(state,station,decide(0,-1),now),false);
  assert.doesNotMatch(renderCase(state,station),/It’s platform four today/);
  apply(state,station,[decide(0,station.evidence)]);
  assert.deepEqual(caseEvidence(caseRecord(state,station),station),{listening:true,speaking:true,reading:true});
  assert.match(renderCase(state,station),/委託完成，三項皆達成/);
  assert.equal(advanceCase(state,station,decide(1,0),now),false);
  apply(state,market,[{type:'transcript'},listen(0),{...speak,spoken:false},decide(0,0)]);
  assert.deepEqual(caseEvidence(caseRecord(state,market),market),{listening:false,speaking:false,reading:false});
  assert.deepEqual(caseSummary(state),{completed:2,clear:1,all:8});
  assert.equal(skillSummary(state).listening.total,0);
});

test('case progress contributes once to the weekly goal and survives a site backup', () => {
  const storage = memory();
  const state = readProgress(storage);
  assert.equal(nextCase(state),station);
  apply(state,station,[...play,listen(0),speak,decide(0,station.evidence)]);
  assert.equal(nextCase(state),market);
  assert.equal(caseSummary(state,now+1).completed,0);
  assert.match(renderOverview(state,now+DAY),/<strong>1<\/strong> \/ 3 次情境練習/);
  assert.match(renderOverview(state,now+8*DAY),/<strong>0<\/strong> \/ 3 次情境練習/);
  assert.match(renderCases(state),/已結案 · 達成 3\/3 項/);
  saveProgress(state,storage);
  const copy = memory();
  assert.equal(restoreFullSiteBackup(exportFullSiteBackup(storage),copy).ok,true);
  assert.equal(caseSummary(readProgress(copy)).clear,1);
});
