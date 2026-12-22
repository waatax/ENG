import {BANDS, EXAMS, MISSION_BY_ID} from './curriculum.mjs';
import {SKILLS, ROUTINES} from './progress.mjs';
import {planTarget} from './study_plan.mjs';
import {MINUTES, PURPOSES, dueWorkshops, reviewDue} from './study_state.mjs';
import {WORKSHOPS} from './workshop_content.mjs';

const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const btn = (action, label, primary = true) => `<button type="button" class="fl-btn${primary ? ' fl-primary' : ''}" data-workshop="${action}">${label}</button>`;
const link = (url, label, primary = false) => `<a class="fl-btn${primary ? ' fl-primary' : ''}" href="${url}">${label}</a>`;
const field = (name, label, choices, selected) => `<label>${label}<select name="${name}">${choices.map(([id, title]) => `<option value="${id}"${id === selected ? ' selected' : ''}>${title}</option>`).join('')}</select></label>`;
const date = new Intl.DateTimeFormat('zh-TW',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});

export function renderPlan(state) {
  const {purpose, minutes, saved} = state.study.plan;
  const {band, focus, routine, exam} = state.settings;
  const mission = planTarget(state);
  const lesson = WORKSHOPS.find(item => item.band === band);
  const examLabel = EXAMS.find(item => item.id === exam)?.label;
  const purposeDetail = {
    daily:'先練日常請求和澄清，專門術語可等有需要再補。',
    work:'先練交接、期限與條件，長篇正式寫作可留給後續任務。',
    exam:'先在短情境練共同能力，再到考試對標練題型與計時。'
  }[purpose];
  return `<header class="fl-page-title"><a href="#overview">← 實戰主線</a><h1 tabindex="-1">我的學習計畫</h1><p>選一件想用英文做到的事。練習時間和優先補強項目都可以再調整。</p></header>
    <div class="fl-grid fl-secondary-grid"><section class="fl-card"><h2>設定起點</h2>
    <form data-form="study-plan" class="fl-study-settings">
      ${field('purpose','主要用途',Object.entries(PURPOSES),purpose)}
      ${field('band','情境難度',BANDS.map(({id,label}) => [id,label]),band)}
      ${field('minutes','一次可用時間',MINUTES.map(value => [value,`${value} 分鐘`]),minutes)}
      ${field('focus','優先補強',Object.entries(SKILLS),focus)}
      ${field('routine','每週節奏',Object.entries(ROUTINES),routine)}
      ${field('exam','準備的考試（選填）',[['','尚未選擇'],...EXAMS.map(({id,label}) => [id,label])],exam)}
      <button class="fl-btn fl-primary" type="submit">${saved ? '更新學習計畫' : '儲存學習計畫'}</button>
    </form></section>
    <section class="fl-card fl-plan-map"><h2>這輪先練什麼？</h2>
    <p><strong>${mission.title}</strong></p><p>${purposeDetail}</p>
    <dl><div><dt>概念</dt><dd>${esc(mission.usage)}</dd></div>
    <div><dt>語塊</dt><dd lang="en">${esc(mission.pattern)}</dd></div>
    <div><dt>動手練</dt><dd>${esc(mission.cue)}</dd></div></dl>
    ${purpose === 'exam' && examLabel ? `<p>${examLabel}的題型與模考可從 <a href="#exams/${exam}">備考頁</a> 進入。</p>` : ''}
    <div class="fl-actions">${link(`#mission/${mission.id}/0`,'練推薦情境',true)}${link(`#workshop/${lesson.id}`,'練一組語塊')}</div></section></div>`;
}

export function renderWorkshopIndex(state, now = Date.now()) {
  const due = dueWorkshops(state.study, now);
  const sorted = [...WORKSHOPS].sort((a,b) => Number(b.band === state.settings.band) - Number(a.band === state.settings.band));
  return `<header class="fl-page-title"><a href="#overview">← 實戰主線</a><h1 tabindex="-1">平行閱讀與造句</h1><p>從一段情境猜出意思，核對中英對照，再把語塊用在自己的句子裡。</p></header>
    ${due.length ? `<section class="fl-card fl-due"><h2>今天可回想</h2><div class="fl-actions">${due.map(({id,title}) => link(`#workshop/${id}/review`,title,true)).join('')}</div></section>` : ''}
    <div class="fl-grid fl-secondary-grid">${sorted.map(lesson => {
      const card = state.study.cards[lesson.id];
      const band = BANDS.find(item => item.id === lesson.band);
      const status = card && (reviewDue(card) <= now ? '回想已到期' : `下次回想 ${date.format(reviewDue(card))}`);
      return `<article class="fl-card fl-workshop-choice"><p class="fl-context">${band.label}</p><h2>${lesson.title}</h2>
        <p lang="en">${esc(lesson.pattern)}</p>${status ? `<p class="fl-muted">${status}</p>` : ''}
        <div class="fl-actions">${card && reviewDue(card) <= now ? link(`#workshop/${lesson.id}/review`,'回想語塊',true) : ''}
        ${link(`#workshop/${lesson.id}`,card ? '重做練習' : '開始練習',!card)}</div></article>`;
    }).join('')}</div>`;
}

function textForm(name, label, submit, voice = false) {
  return `<form data-form="${name}" class="fl-workshop-form"><label for="workshop-input">${label}</label>
    <textarea id="workshop-input" name="text" rows="3" maxlength="500" required${voice ? ' lang="en"' : ''}></textarea>
    <button type="submit" class="fl-btn${voice ? '' : ' fl-primary'}">${submit}</button></form>`;
}

function outputControls(spoken, typed) {
  return `${btn('spoken',spoken)}<details class="fl-typed"><summary>改用文字</summary>${textForm('workshop-output','寫下英文回應',typed,true)}</details>`;
}

export function renderWorkshop(state, route, task, now = Date.now()) {
  const {lesson, review} = route;
  const card = state.study.cards[lesson.id];
  const band = BANDS.find(item => item.id === lesson.band);
  const section = (heading, body) => `<section class="fl-card fl-task fl-workshop-task"><h2 tabindex="-1">${heading}</h2>${body}</section>`;
  const prompt = value => `<p class="fl-prompt">${esc(value)}</p>`;
  const checks = () => `<ul>${lesson.checks.map(check => `<li>${esc(check)}</li>`).join('')}</ul>`;
  const example = value => `<p class="fl-example" lang="en">${esc(value)}</p>`;
  const header = `<header class="fl-page-title"><a href="#workshop">← 平行閱讀與造句</a><p>${band.label}${review ? ' · 到期回想' : ''}</p><h1 tabindex="-1">${lesson.title}</h1></header>`;
  switch (task.step) {
    case 'preview':
      return header + section('先知道發生了什麼', `${prompt(lesson.scene)}${btn('start','讀英文，從上下文猜意思')}`);
    case 'infer':
      return header + section('你從哪裡猜出意思？', `<blockquote class="fl-workshop-passage" lang="en">${lesson.lines.map(([en]) => `<p>${esc(en)}</p>`).join('')}</blockquote>
        <details class="fl-typed"><summary>給我一個線索</summary><p>${esc(lesson.hint)}</p></details>
        ${textForm('workshop-infer',lesson.question,'核對中英對照')}`);
    case 'compare':
      return header + section('對照中英，核對你的推論', `<p><strong>你的推論</strong> ${esc(task.guess)}</p><p><strong lang="en">${esc(lesson.target)}</strong> · ${esc(lesson.meaning)}</p>
        <div class="fl-parallel">${lesson.lines.map(([en,zh]) => `<div><p lang="en">${esc(en)}</p><p lang="zh-Hant">${esc(zh)}</p></div>`).join('')}</div>
        ${btn('continue','把語塊用在一個情境')}`);
    case 'output':
      return header + section(review ? '先憑記憶說一次' : '先自己說一次', `${review && card?.question ? `<p><strong>留給自己的提問</strong> ${esc(card.question)}</p>` : ''}
        ${prompt(lesson.prompt)}${outputControls('我已開口，核對示範','核對這句話')}`);
    case 'feedback':
      return header + section('核對你想傳達的兩件事', `${task.output ? `<p><strong>你的句子</strong></p>${example(task.output)}` : ''}
        ${task.note ? `<p class="fl-coach-note">${esc(task.note)}</p>` : ''}${checks()}
        <p><strong>一種自然說法</strong></p>${example(lesson.model)}
        <p class="fl-muted">用你自己的說法也可以。核對重點是意思和條件是否清楚。</p>${btn('hide','收起示範，閉卷再說')}`);
    case 'retry':
      return header + section('收起答案，重說一遍', `${prompt(lesson.prompt)}${outputControls('我已閉卷重說','送出閉卷重寫')}`);
    case 'transfer':
      return header + section('換個情境，用同一個句型', `${prompt(lesson.transfer)}
        <details class="fl-typed"><summary>需要提示時看可替換的詞</summary>${example(lesson.pattern)}<ul lang="en">${lesson.slots.map(slot => `<li>${esc(slot)}</li>`).join('')}</ul></details>
        ${outputControls('我已在新情境開口','核對這次換情境的表達')}`);
    case 'reflect':
      return header + section('用自己的話講清楚', `<p><strong>新情境的一種說法</strong></p>${example(lesson.example)}
        ${prompt(lesson.why)}<p>先試著解釋，也可以舉一個生活例子。</p>
        <details class="fl-typed"><summary>說完後核對重點</summary><p>${esc(lesson.insight)}</p></details>
        ${btn('finish','完成練習，安排回想')}`);
    case 'rate':
      return header + section('剛才第一次回想，說得出來嗎？', `<p>以看示範以前的表達為準，想想兩個意思是否都說清楚。</p>${checks()}
        <div class="fl-actions">${btn('recalled','兩個意思都說得出來')}${btn('forgot','有卡住，明天再練',false)}</div>`);
    case 'done': {
      const title = review ? '已完成本次回想' : '已完成造句練習';
      return header + section(title, `${card ? `<p>下次回想 ${date.format(reviewDue(card))}</p>
        <form data-form="workshop-question" class="fl-workshop-form"><label for="workshop-question">留一道自我提問（選填）</label>
        <textarea id="workshop-question" name="text" maxlength="140" rows="2" placeholder="${esc(lesson.why)}">${esc(card.question)}</textarea>
        <button type="submit" class="fl-btn">儲存提問</button></form>` : ''}
        <div class="fl-actions">${link(`#mission/${MISSION_BY_ID[lesson.mission].id}/0`,'用在完整的聽說讀情境',true)}${link('#overview','回實戰主線')}</div>`);
    }
    default:
      return header + section('這組語塊還沒到回想時間', `${card && reviewDue(card) > now ? `<p>${date.format(reviewDue(card))} 起可回想。</p>` : '<p>先完成一輪造句練習，才會排入回想。</p>'}${link(`#workshop/${lesson.id}`,'開啟造句練習',true)}`);
  }
}
