import {BANDS} from './curriculum.mjs';
import {CASES} from './dispatch_cases.mjs';
import {caseEvidence, caseRecord, caseSummary, nextCase} from './dispatch.mjs';
import {radios} from './training_view.mjs';

const href = scene => `#cases/${scene.id}`;
const clip = (scene, model = false) => `audio/case-${scene.id}${model ? '-model' : ''}.mp3`;
const order = (size, offset) => Array.from({length:size}, (_,index) => (index+offset)%size);
const routeLink = (url, label, tone = '') => `<a class="fl-btn ${tone}" href="${url}">${label}</a>`;
const button = (action,label,primary = false) => `<button class="fl-btn${primary ? ' fl-primary' : ''}" type="button" data-action="${action}">${label}</button>`;

export function renderCases(state) {
  const summary = caseSummary(state);
  const next = nextCase(state);
  return `<header class="fl-page-title"><h1 tabindex="-1">英語情境案件</h1><p>接下委託，聽出線索並選擇行動。對方會依你的決定回應，最後要讀一份新資料，才能把事情處理完。</p></header>
    <section class="fl-case-hero"><div><h2>案件紀錄</h2><p><strong>${summary.completed}/${summary.all}</strong> 件已結案 · <strong>${summary.clear}</strong> 件三項皆達成</p><progress aria-label="案件完成數" max="${summary.all}" value="${summary.completed}"></progress></div>
    <div>${next ? routeLink(href(next),`${state.cases[next.id] ? '繼續案件' : '下一件案件'} · ${next.title}`,'fl-primary') : routeLink('#record','查看學習紀錄','fl-primary')}</div></section>
    ${BANDS.map(band => `<section class="fl-section" aria-labelledby="case-${band.id}"><h2 id="case-${band.id}">${band.label} · ${band.title}</h2><div class="fl-grid fl-secondary-grid">${CASES.filter(scene => scene.band === band.id).map(scene => {
      const record = caseRecord(state,scene);
      const earned = Object.values(caseEvidence(record,scene)).filter(Boolean).length;
      const stateText = record.step === 'done' ? `已結案 · 達成 ${earned}/3 項` : state.cases[scene.id] ? '進行中' : '';
      return `<article class="fl-card fl-case-card"><h3>${scene.title}</h3><p>${scene.goal}</p>${stateText ? `<p class="fl-muted">${stateText}</p>` : ''}${routeLink(href(scene),record.step === 'done' ? '查看紀錄' : state.cases[scene.id] ? '繼續案件' : '接受委託')}</article>`;
    }).join('')}</div></section>`).join('')}`;
}

export function renderCase(state, scene) {
  const record = caseRecord(state,scene);
  const offset = CASES.indexOf(scene);
  const head = `<header class="fl-page-title"><a href="#cases">← 所有案件</a><h1 tabindex="-1">${scene.title}</h1><p>${scene.goal}</p></header>`;
  const stages = `<ol class="fl-steps fl-case-steps" aria-label="案件進度">${[['listen','接收線索'],['reply','回覆對方'],['verify','查證行動'],['done','結案']].map(([id,label]) => `<li${record.step === id ? ' aria-current="step"' : ''}>${label}</li>`).join('')}</ol>`;
  const references = `<details class="fl-case-notes"><summary>回顧英文線索與說法</summary><p class="fl-example" lang="en">${scene.audio}</p><p><strong>一種回覆方式</strong></p><p class="fl-example" lang="en">${scene.reply.model}</p><audio controls preload="none" src="${clip(scene,true)}"></audio><p><strong>這裡的關鍵句</strong></p><p lang="en">${scene.notice[scene.evidence]}</p></details>`;
  let task;
  switch (record.step) {
    case 'listen':
      task = `<h2 tabindex="-1">接收線索</h2><p>${scene.scene}</p>
        <p class="fl-prompt">${scene.question}</p><audio id="fl-clip" preload="none" src="${clip(scene)}"></audio>
        <div class="fl-actions">${button('play',record.plays ? '再聽一次' : '播放英文線索',true)}${record.transcript ? '' : button('transcript','改用逐字稿')}</div>
        <p id="fl-audio-status" role="status">${record.heard ? '音檔已完整播畢。' : '先完整聽一次，再選擇行動。'}</p>
        ${record.transcript ? `<p class="fl-example" lang="en">${scene.audio}</p>` : ''}
        ${record.heard || record.transcript ? `<form data-form="listen"><fieldset><legend>你要怎麼做？</legend>${radios(scene.choices.map(([label])=>label),'choice',order(scene.choices.length,offset))}</fieldset><button class="fl-btn fl-primary" type="submit">採取行動</button></form>` : ''}`;
      break;
    case 'reply':
      task = `<h2 tabindex="-1">${record.choice === 0 ? '接上對方的回應' : '用一句話修正方向'}</h2><p class="fl-case-event">${scene.choices[record.choice][1]}</p><p class="fl-example" lang="en">${scene.reactions[record.choice]}</p><audio controls preload="none" aria-label="對方的英文回應" src="audio/case-${scene.id}-reply-${record.choice}.mp3"></audio><p class="fl-prompt">${record.choice === 0 ? scene.reply.prompt : scene.reply.repair}</p>
        <p>先開口，再勾選剛才實際說到的意思。</p><form data-form="case-reply"><fieldset><legend>我的回覆</legend><div class="fl-radios">${scene.reply.checks.map(check => `<label class="fl-radio"><input type="checkbox" name="check"><span>${check}</span></label>`).join('')}</div></fieldset><div class="fl-actions"><button class="fl-btn fl-primary" type="submit" value="spoken">已開口，繼續查證</button><button class="fl-btn" type="submit" value="skip">先略過口說</button></div></form>`;
      break;
    case 'verify':
      task = `<h2 tabindex="-1">讀完證據再做決定</h2><ol class="fl-passage" lang="en">${scene.notice.map(line=>`<li><p>${line}</p></li>`).join('')}</ol><form data-form="case-decision">
        <fieldset><legend>${scene.readQuestion}</legend>${radios(scene.decisions,'choice',order(scene.decisions.length,offset+1))}</fieldset>
        <fieldset><legend>${scene.evidencePrompt || '哪一句最直接支持這個決定？'}</legend>${radios(scene.notice.map((_,index)=>`第 ${index+1} 句`),'evidence',order(scene.notice.length,0))}</fieldset><button class="fl-btn fl-primary" type="submit">做出決定並結案</button></form>`;
      break;
    case 'done': {
      const result = caseEvidence(record,scene);
      const pass = Object.values(result).every(Boolean);
      const labels = {
        listening:result.listening ? '一次盲聽並選對行動' : record.transcript ? '用逐字稿完成' : record.choice === 0 ? '重播後選對行動' : '找到可練習的聽力細節',
        speaking:record.spoken ? `開口自評 ${record.checks}/${scene.reply.checks.length} 項` : '本案略過口說',
        reading:result.reading ? '行動與原文句證皆選對' : record.decision === 0 ? '行動選對，句證可再核對' : '可重讀公告，確認行動'
      };
      task = `<h2 tabindex="-1">${pass ? '委託完成，三項皆達成' : '案件已結案'}</h2><p class="fl-case-event">${record.decision === 0 ? scene.success : scene.repair}</p>
      <dl class="fl-evidence">${[['listening','聽懂'],['speaking','說清楚'],['reading','讀準']].map(([id,label]) => `<div${result[id] ? ' class="fl-case-earned"' : ''}><dt>${label}</dt><dd>${labels[id]}</dd></div>`).join('')}</dl>${references}
      <div class="fl-actions">${routeLink('#cases','探索下一件案件','fl-primary')}${routeLink(`#mission/${scene.training}/0`,'練同一能力的新情境')}</div>`;
      break;
    }
  }
  return `${head}${stages}<section class="fl-task fl-card fl-case-task">${task}</section>`;
}
