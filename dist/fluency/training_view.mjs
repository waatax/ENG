import {BANDS, EXAMS, MISSIONS, PRACTICE_NOUNS, SKELETON, VERBS} from './curriculum.mjs';
import {DAY, PHASES, ROUTINES, SKILLS, assessAttempt, availability, getAttempt, isFinished, skillSummary} from './progress.mjs';
import {MAX_WORDS, MIN_WORDS, readingWpm, weeklyWords} from './reading.mjs';
import {caseSummary, nextCase} from './dispatch.mjs';
import {recommendStudy} from './study_plan.mjs';
import {MINUTES, PURPOSES, dueWorkshops} from './study_state.mjs';
import {WORKSHOPS} from './workshop_content.mjs';

const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtDate = new Intl.DateTimeFormat('zh-TW', {month:'numeric', day:'numeric', hour:'2-digit', minute:'2-digit', hourCycle:'h23'});
const route = (mission, phase) => `#mission/${mission.id}/${phase}`;
const button = (action, label, tone = '') => `<button type="button" class="fl-btn ${tone}" data-action="${action}">${label}</button>`;
const link = (url, label, tone = '') => `<a class="fl-btn ${tone}" href="${url}">${label}</a>`;
const links = content => `<div class="fl-actions">${content}</div>`;
const prompt = value => `<p class="fl-prompt">${esc(value)}</p>`;
const audio = (mission, phase, model = false) => `audio/${mission.id}-${phase}${model ? '-model' : ''}.mp3`;
const bandOf = id => BANDS.find(band => band.id === id);
const option = (id, label, current) => `<option value="${esc(id)}"${id === current ? ' selected' : ''}>${esc(label)}</option>`;

function trackPicker(state) {
  return `<div class="fl-tracks" role="group" aria-label="情境難度">${BANDS.map(band => `<button type="button" class="fl-track" data-band="${band.id}" aria-pressed="${band.id === state.settings.band}"><strong>${band.label}</strong><span>${band.title}</span></button>`).join('')}</div>`;
}

function missionCard(state, mission, now) {
  return `<article class="fl-card"><h3>${mission.title}</h3><ol class="fl-phases">${PHASES.map((label, phase) => {
    const when = availability(state, mission, phase, now);
    const current = getAttempt(state, mission, phase);
    if (current?.step === 'done') return `<li><a href="${route(mission, phase)}">${label}<small>看紀錄</small></a></li>`;
    if (when.open) return `<li><a href="${route(mission, phase)}">${label}<small>${current ? '接續' : '開始'}</small></a></li>`;
    return `<li><span>${label}<small>${when.dueAt ? `${fmtDate.format(when.dueAt)} 起` : '完成前一階段後開放'}</small></span></li>`;
  }).join('')}</ol></article>`;
}

export function renderOverview(state, now = Date.now()) {
  const next = recommendStudy(state, now);
  const band = bandOf(state.settings.band);
  const since = now - 7 * DAY;
  const weekly = skillSummary(state, since).completed + caseSummary(state, since).completed;
  const target = {pilot:3, sprint:5, maintain:1}[state.settings.routine];
  const scene = nextCase(state);
  const cases = caseSummary(state);
  const due = dueWorkshops(state.study, now);
  const availableReviews = MISSIONS.flatMap(mission => [2,3].filter(phase => availability(state,mission,phase,now).open && !isFinished(state,mission,phase)).map(phase => ({mission,phase})));
  return `<section class="fl-hero fl-study-hero">
    <div><h1 tabindex="-1">把英文用在情境裡</h1><p class="fl-lead">先完成一件事，補練最卡的一步，再換個情境試一次。</p>
      <div class="fl-next"><p class="fl-context">${next.label}</p><h2>${next.title}</h2><p>${next.detail}</p>${link(next.href,next.cta,'fl-primary')}</div></div>
    <aside class="fl-routine"><p class="fl-context">${PURPOSES[state.study.plan.purpose]} · ${band.label}</p>
      <h2>每週${ROUTINES[state.settings.routine]}</h2><p><strong>${weekly}</strong> / ${target} 次情境練習</p>
      <progress aria-label="近七天練習次數" max="${target}" value="${Math.min(target, weekly)}"></progress>
      ${link('#plan',state.study.plan.saved ? '調整學習計畫' : '設定學習計畫')}
      <details class="fl-details"><summary>專注計時</summary><div class="fl-focus"><label for="focus-minutes">練習時間</label><select id="focus-minutes">${[...MINUTES,50].map(value => option(value,`${value} 分鐘`,state.study.plan.minutes)).join('')}</select>${button('start-timer','開始')}</div></details>
    </aside></section>
  ${availableReviews.length || due.length ? `<section class="fl-card fl-due" aria-labelledby="fl-due-title"><h2 id="fl-due-title">到期複測與回想</h2>${links(availableReviews.map(({mission,phase})=>link(route(mission,phase),`${mission.title} · ${PHASES[phase]}`)).concat(due.map(({id,title})=>link(`#workshop/${id}/review`,`${title} · 語塊回想`))).join(''))}</section>` : ''}
  <section class="fl-section"><h2>選一種練習</h2><div class="fl-grid fl-practice-menu">
    <article class="fl-card"><h3>情境案件</h3><p>聽英文線索後做決定，對方會依你的選擇回應。${cases.completed ? `已結案 ${cases.completed}/${cases.all} 件。` : ''}</p>${links((scene ? link(`#cases/${scene.id}`,`${state.cases[scene.id] ? '接續' : '試一件'} · ${scene.title}`) : '')+'<a href="#cases">所有案件</a>')}</article>
    <article class="fl-card"><h3>平行閱讀與造句</h3><p>從原文猜意思，核對中英，再用同一個語塊說自己的句子。</p>${links(link('#workshop','練一組語塊')+'<a href="#skeleton">骨架詞與核心動詞</a>')}</article>
    <article class="fl-card"><h3>把練習延伸到長文</h3><p>帶一篇分級讀物、新聞或公告來練閉卷重述和找句證。</p>${links(link('#long-read','練一篇長文')+'<a href="../quest/#stories">站內故事</a>')}</article>
  </div></section>
  <section class="fl-section"><h2>依難度選情境</h2>${trackPicker(state)}<p class="fl-muted">${band.goal}</p><div class="fl-grid">${MISSIONS.filter(mission => mission.band === band.id).map(mission => missionCard(state, mission, now)).join('')}</div></section>`;
}

export function renderLongRead(state, task) {
  const title = '<header class="fl-page-title"><h1 tabindex="-1">長讀與語境推論</h1><p>先讀完一篇，再憑記憶說或寫大意。回到原文找句證，最後才看閱讀速度與反覆出現的詞。</p></header>';
  const text = () => `<article lang="en" class="fl-long-source">${task.source.split(/\n\s*\n/).map(paragraph => `<p>${esc(paragraph)}</p>`).join('')}</article>`;
  let content;
  switch (task?.step) {
    case 'read':
      content = `<h2 tabindex="-1">先從頭讀一遍</h2><p>試著掌握大意，把只出現一次又不妨礙理解的陌生詞先放過。</p>${text()}${button('article-recall','收起原文，回想大意','fl-primary')}`;
      break;
    case 'recall':
      content = '<h2 tabindex="-1">原文在說什麼？</h2><form data-form="article-gist"><label for="article-gist">先用一句自己的話重述大意，可以先說再記下來。</label><textarea id="article-gist" name="gist" maxlength="500" rows="3" required></textarea><button class="fl-btn fl-primary" type="submit">重讀，核對我抓到的大意</button></form>';
      break;
    case 'verify':
      content = `<h2 tabindex="-1">找到能支持重述的句子</h2><p><strong>你的重述</strong> ${esc(task.gist)}</p>${text()}<form data-form="article-proof"><label for="article-proof">引用一段連續的原文，至少四個英文詞（若找不到可留空）</label><textarea id="article-proof" name="proof" maxlength="500" rows="2"></textarea><label class="fl-radio"><input type="checkbox" name="supported">核對後，我的大意與作者原意相符，這段句證能支持重述。</label><button class="fl-btn fl-primary" type="submit">記下本次閱讀</button></form>`;
      break;
    case 'done': {
      const {session} = task;
      const speed = readingWpm(session);
      content = `<h2 tabindex="-1">本次讀了 ${session.words} 個英文詞</h2><p>${speed ? `首讀 ${session.seconds} 秒，約 ${speed} 詞／分。理解與句證由你核對。` : '閱讀速度只在連續首讀且核對理解與句證後顯示。'} ${task.repeated ? '同一篇已記錄，這次可用來複習。' : ''}</p>${button('article-reset','開始下一篇','fl-primary')}`;
      break;
    }
    default:
      content = `<h2 tabindex="-1">用你想讀的材料練習</h2><p>可用分級讀物、公告、新聞或工作文件中適合貼入的段落。文章、重述與引句只供這次操作，存檔保留時間、字數、自評與詞頻。</p><form data-form="article-start"><label for="article-band">材料難度</label><select name="band" id="article-band">${BANDS.map(band => option(band.id,band.label,state.settings.band)).join('')}</select><label for="article-text">貼上 ${MIN_WORDS}–${MAX_WORDS} 個英文詞</label><textarea id="article-text" name="source" maxlength="14000" rows="7" required spellcheck="false" lang="en"></textarea><button class="fl-btn fl-primary" type="submit">展開文章並開始計時</button></form><p class="fl-muted"><a href="https://learnenglish.britishcouncil.org/free-resources/reading">找分級閱讀材料</a> · <a href="../quest/#stories">找站內分級故事</a></p>`;
  }
  const recent = state.reading.slice(-6).reverse();
  const vocabulary = weeklyWords(state.reading);
  return `${title}<section class="fl-card fl-task">${content}</section>${!task || task.step === 'done' ? `<section class="fl-section fl-card"><h2>近七天常遇到的詞</h2><p>出現在至少兩篇不同文章、合計至少三次。先試著說出上下文中的意思，再把它用進一句自己的話。</p>${vocabulary.length ? `<ul class="fl-word-list">${vocabulary.map(word=>`<li><strong lang="en">${esc(word.word)}</strong> <small>${word.articles} 篇／${word.count} 次</small></li>`).join('')}</ul>` : '<p class="fl-muted">讀更多不同文章後，會在這裡整理反覆出現的詞。</p>'}</section><section class="fl-section fl-card"><h2>最近的長讀</h2><p>比較相近難度、篇幅和理解品質，才有辦法知道閱讀速度是否改善。</p>${recent.length ? `<ul>${recent.map(item=>`<li>${bandOf(item.band).label} · ${item.words} 詞${readingWpm(item) ? ` · ${readingWpm(item)} 詞／分（理解自評）` : ' · 缺少可比較的速度紀錄'}</li>`).join('')}</ul>` : '<p class="fl-muted">完成第一篇文章後即可查看。</p>'}</section>` : ''}`;
}

export function renderSkeleton() {
  return `<header class="fl-page-title"><h1 tabindex="-1">用骨架詞把意思說完整</h1><p>用五個熟悉的詞暖身。每次換一個人物、時間或關係，先說出完整意思，再對答案。</p></header>
  <section class="fl-card"><p class="fl-words" lang="en">${PRACTICE_NOUNS.join(' · ')}</p><ol class="fl-stair"><li lang="en">I need water.</li><li lang="en">We need water before work.</li><li lang="en">We need water before work, but I want coffee.</li><li lang="en">If you want coffee, we can get it after work.</li></ol><p>試著開口說「我想喝咖啡，但得先回家」，再換成「我們明天可以在學校見」。</p><details><summary>說完後核對示範</summary><p lang="en">I want coffee, but I need to go home first. / We can meet at school tomorrow.</p></details></section>
  <section class="fl-section fl-grid">${SKELETON.map(group => `<article class="fl-card"><h2>${group.label}</h2><p class="fl-words" lang="en">${group.words.join(' · ')}</p></article>`).join('')}<article class="fl-card"><h2>核心動詞</h2><p class="fl-words" lang="en">${VERBS.join(' · ')}</p></article></section>${link('#overview','把骨架用進情境','fl-primary')}`;
}

export function renderExams(state, requested) {
  const selected = EXAMS.some(exam => exam.id === requested) ? requested : state.settings.exam;
  return `<header class="fl-page-title"><h1 tabindex="-1">把實用能力帶進考場</h1><p>先用情境確認共同能力，再練該考試的題型、計時與作答規則。</p></header><div class="fl-grid">${[...EXAMS].sort((a,b) => Number(b.id === selected) - Number(a.id === selected)).map(exam => {
    const mission = MISSIONS.find(item => item.id === exam.mission);
    return `<article class="fl-card${exam.id === selected ? ' fl-selected' : ''}"><h2>${exam.label}</h2><p>${exam.focus}</p>${links(link(route(mission,0),'先練共同能力')+link(exam.href, exam.id === 'gept' ? '開啟英檢模考選單' : exam.id === 'toefl' ? '開啟英檢與托福課程' : '開啟考試對標','fl-primary'))}</article>`;
  }).join('')}</div><p class="fl-muted">本站的情境表現與口說自評僅供學習使用。報考者的正式成績以主辦單位公布為準。</p>`;
}

function scores(attempt, form) {
  const result = assessAttempt(attempt, form);
  const listening = `${result.listening ? '答對' : '待補強'} · ${result.blind ? '一次盲聽' : attempt.transcript ? '逐字稿輔助' : '非一次完整盲聽'}`;
  const speaking = result.speaking === null ? (attempt.mode === 'typed' ? '文字表達' : '未口說') : `自評 ${result.speaking}/${result.speakingTotal} 項`;
  const reading = `${result.reading ? '理解答對' : '理解待補強'} · ${result.evidence ? '句證選對' : '句證待補強'}`;
  return `<dl class="fl-evidence"><div><dt>聽懂</dt><dd>${listening}</dd></div><div><dt>說清楚</dt><dd>${speaking}${attempt.retry ? ' · 已閉卷重做' : ''}</dd></div><div><dt>讀準</dt><dd>${reading}${result.readSeconds ? ` · ${result.readSeconds} 秒` : ''}</dd></div></dl>`;
}

export function renderRecord(state, now = Date.now()) {
  const summary = skillSummary(state);
  const cases = caseSummary(state);
  const cards = Object.values(state.study.cards);
  const recall = dueWorkshops(state.study, now).length;
  const reviews = cards.reduce((total, card) => total + card.reviews, 0);
  const recalled = cards.reduce((total, card) => total + card.recalled, 0);
  return `<header class="fl-page-title"><h1 tabindex="-1">新情境裡，哪些事做得到？</h1><p>下方累計換情境及第 3、7 天的首次作答。口說以有開口的任務自評統計，閱讀需理解和句證都答對。</p></header><div class="fl-grid">${Object.entries(SKILLS).map(([id,label]) => `<div class="fl-card"><h2>${label}</h2><p class="fl-tally">${summary[id].correct} / ${summary[id].total}</p><p>${{listening:'一次完整盲聽答對',speaking:'有開口，自評完成兩個溝通重點',reading:'讀懂且找到支持答案的句子'}[id]}</p></div>`).join('')}</div>
  <section class="fl-section fl-case-hero"><div><h2>案件紀錄</h2><p>${cases.completed}/${cases.all} 件已結案 · ${cases.clear} 件三項皆達成</p></div>${link('#cases','檢視案件')}</section>
  <section class="fl-card fl-section"><h2>語塊回想</h2><p>已練 ${cards.length} 組 · ${recall} 組可回想</p>${reviews ? `<p>看示範前能說出兩個意思，共 ${recalled}／${reviews} 次（自評）。</p>` : ''}${link('#workshop','查看回想與提問')}</section>
  <section class="fl-section"><h2>各情境練習紀錄</h2><p class="fl-muted">短文時間從打開英文到提交，含找句證的時間。建議在理解與句證都正確後，比較相近篇幅的任務。</p>${summary.completed ? MISSIONS.filter(m => isFinished(state,m,0)).map(m => `<details class="fl-card fl-details"><summary>${m.title}</summary>${m.forms.map((form,phase) => {
    const attempt = getAttempt(state,m,phase);
    const due = availability(state,m,phase,now);
    if (attempt?.step === 'done') return `<section class="fl-record-row"><h3>${PHASES[phase]} · ${form.title}</h3>${scores(attempt,form)}</section>`;
    if (due.open) return `${link(route(m,phase),`${PHASES[phase]} · ${attempt ? '接續' : '開始'}`)}`;
    return due.dueAt ? `<p>${PHASES[phase]}：${fmtDate.format(due.dueAt)} 起</p>` : '';
  }).join('')}</details>`).join('') : '<p>做完第一個情境後，即可在此查看結果。</p>'}</section>
  <section class="fl-card"><h2>每週檢討：測一個方法</h2><p>一次只換一個做法，例如「純盲聽」和「先抓關鍵詞」。分開記錄兩次的素材、方法和隔天能說出或能理解的內容。</p><form data-form="experiment"><label for="experiment">我的方法與觀察</label><textarea id="experiment" name="experiment" maxlength="500" rows="3">${esc(state.experiment)}</textarea><button type="submit" class="fl-btn">儲存觀察</button></form>${links(link('#long-read','查看長讀速度與常見詞'))}</section>`;
}

const optOrder = (items, rotation) => items.map((_, i) => (i + rotation) % items.length);
export function radios(items, name, order) {
  return `<div class="fl-radios">${order.map(i => `<label class="fl-radio"><input type="radio" name="${name}" value="${i}" required><span>${esc(items[i])}</span></label>`).join('')}</div>`;
}

function readingText(form, withTranslation = false) {
  return `<ol class="fl-passage${withTranslation ? ' fl-parallel' : ''}">${form.reading.lines.map(([en,zh],i) => `<li${withTranslation && i === form.reading.evidence ? ' class="fl-key-line"' : ''}><p lang="en">${esc(en)}</p>${withTranslation ? `<p>${esc(zh)}</p>` : ''}</li>`).join('')}</ol>`;
}

function drillContent(skill, mission, form, attempt, phase) {
  if (skill === 'listening') return `<p>看逐字稿，圈出改變意思的詞。聽一遍，遮住文字跟說。再解釋哪個細節讓你排除其他答案。</p><p class="fl-example" lang="en">${esc(form.listening.audio)}</p><audio controls preload="none" src="${audio(mission,phase)}"></audio><p>${mission.usage}</p>`;
  if (skill === 'reading') return `<p>只看關鍵句。用自己的話說明它提供了什麼證據，然後把人、時間或條件換掉，觀察答案會怎麼變。</p><p class="fl-example" lang="en">${esc(form.reading.lines[form.reading.evidence][0])}</p><p>${esc(form.reading.lines[form.reading.evidence][1])}</p>`;
  return `<p>用這個語塊說一句，再換一個人、時間或條件。換情境時，試著在第一次回應就把兩個訊息說完整。</p><p class="fl-example" lang="en">${esc(mission.pattern)}</p><p>${esc(mission.cue)}</p>${attempt.mode !== 'voice' ? '<p class="fl-muted">可以先用文字構思，再開口說一次。</p>' : ''}`;
}

export function renderMission(state, mission, phase, now = Date.now(), drillSelection = null) {
  const current = getAttempt(state, mission, phase);
  const when = availability(state, mission, phase, now);
  const header = `<header class="fl-page-title"><a href="#overview">← 情境列表</a><p>${bandOf(mission.band).label} · ${PHASES[phase]}</p><h1 tabindex="-1">${mission.title}</h1></header>`;
  if (!when.open) return `${header}<div class="fl-card"><h2>這次練習尚未開放</h2><p>${when.dueAt ? `${fmtDate.format(when.dueAt)} 起可做這組新情境。` : '請先完成前一階段。'}</p>${link('#overview','返回情境列表')}</div>`;
  const form = mission.forms[phase];
  const rotation = phase + MISSIONS.indexOf(mission);
  const attempt = current || {step:'listen', plays:0};
  const stage = attempt.step.split('-')[0];
  const stageStrip = `<ol class="fl-steps" aria-label="練習進度">${[['listen','聽懂'],['speak','說清楚'],['read','讀準'],...(phase === 0 ? [['drill','集中補練']] : [])].map(([id,label]) => `<li${id === stage ? ' aria-current="step"' : ''}>${label}</li>`).join('')}</ol>`;
  let task;
  switch (attempt.step) {
    case 'listen':
      task = `<h2 tabindex="-1">先聽一次</h2>${prompt(form.listening.prompt)}<audio id="fl-clip" preload="none" src="${audio(mission,phase)}"></audio>${links(button('play',attempt.plays ? '再聽一次' : '播放英文','fl-primary')+(!attempt.transcript ? button('transcript','改用逐字稿') : ''))}<p id="fl-audio-status" role="status">${attempt.heard ? '音檔已完整播畢。' : '播放完畢後才會出現選項。'}</p>${attempt.transcript ? `<p class="fl-example" lang="en">${esc(form.listening.audio)}</p>` : ''}${attempt.heard || attempt.transcript ? `<form data-form="listen"><fieldset><legend>選一個答案</legend>${radios(form.listening.choices,'choice',optOrder(form.listening.choices,rotation))}</fieldset><button class="fl-btn fl-primary" type="submit">送出聽力答案</button></form>` : ''}`;
      break;
    case 'listen-feedback':
      task = `<h2 tabindex="-1">核對你聽到的細節</h2><p>你的答案：${esc(form.listening.choices[attempt.listen])}。正確答案：<strong>${esc(form.listening.choices[0])}</strong>。</p><p class="fl-example" lang="en">${esc(form.listening.audio)}</p><audio controls preload="none" src="${audio(mission,phase)}"></audio>${links(button('continue','下一步：自己開口','fl-primary'))}`;
      break;
    case 'speak':
      task = `<h2 tabindex="-1">先自己說</h2>${prompt(form.speaking.prompt)}<p>現在就開口。你可以先錄下自己，再回放核對；也可以直接說給自己聽。</p><div class="fl-actions"><button type="button" class="fl-btn" data-action="record">開始錄音</button><audio id="fl-recording" controls hidden></audio></div><p id="fl-record-status" role="status"></p>${links(button('voice','我已開口，開始自評','fl-primary')+button('skip-speak','略過口說'))}<details class="fl-typed"><summary>現在不方便說，改用文字</summary><form data-form="typed"><label for="fl-draft">寫下你會怎麼回應</label><textarea id="fl-draft" name="draft" lang="en" required maxlength="1200" rows="3"></textarea><button type="submit" class="fl-btn">核對這次文字表達</button></form></details>`;
      break;
    case 'speak-check':
      task = `<h2 tabindex="-1">對照你的第一次回應</h2><p>只勾選剛才已表達清楚的意思。</p><p id="fl-output" class="fl-example" lang="en" hidden></p><audio id="fl-recording" controls hidden></audio><form data-form="output"><fieldset><legend>這次有做到</legend><div class="fl-radios">${form.speaking.checks.map(check => `<label class="fl-radio"><input type="checkbox" name="check"><span>${esc(check)}</span></label>`).join('')}</div></fieldset><button class="fl-btn fl-primary" type="submit">保存自評並看示範</button></form>`;
      break;
    case 'speak-feedback':
      task = `<h2 tabindex="-1">對照一種自然說法</h2>${prompt(form.speaking.prompt)}<p class="fl-example" lang="en">${esc(form.speaking.model)}</p><audio controls preload="none" src="${audio(mission,phase,true)}"></audio><p>${esc(mission.usage)}</p><p>其他說法只要完成相同的溝通目的，也可以成立。</p>${links(button('continue',attempt.mode === 'skip' ? '下一步：讀英文' : '隱藏示範再答一次','fl-primary'))}`;
      break;
    case 'speak-retry':
      task = `<h2 tabindex="-1">閉卷再答一次</h2>${prompt(form.speaking.prompt)}${attempt.mode === 'typed' ? '<p>現在憑記憶重寫一次，能開口時再把這句話說出來。</p><form data-form="retry"><label for="fl-retry">閉卷重寫</label><textarea id="fl-retry" name="draft" lang="en" required maxlength="1200" rows="3"></textarea><button class="fl-btn fl-primary" type="submit">我已重寫</button></form>' : `<p>用自己的話再說一遍，放入剛才漏掉的資訊。</p>${button('retry','我已閉卷重說','fl-primary')}`}${links(button('skip-retry','先往下讀'))}`;
      break;
    case 'read-ready':
      task = `<h2 tabindex="-1">讀英文，找出答案的根據</h2><p>先決定原文要你做什麼、哪個條件最重要。遇到不熟的字先看上下文，再用翻譯驗證。</p>${button('start-read','打開英文短文','fl-primary')}`;
      break;
    case 'read':
      task = `<h2 tabindex="-1">讀原文，選答案和句證</h2>${readingText(form)}<form data-form="read"><fieldset><legend>${esc(form.reading.prompt)}</legend>${radios(form.reading.choices,'choice',optOrder(form.reading.choices,rotation+1))}</fieldset><fieldset><legend>哪一句最直接支持你的答案？</legend>${radios(form.reading.lines.map((_,index) => `第 ${index + 1} 句`),'evidence',form.reading.lines.map((_,i)=>i))}</fieldset><button class="fl-btn fl-primary" type="submit">送出閱讀答案</button></form>`;
      break;
    case 'read-feedback':
      task = `<h2 tabindex="-1">核對答案和句證</h2>${prompt(form.reading.prompt)}<p>你選「${esc(form.reading.choices[attempt.read])}」和第 ${attempt.evidence+1} 句。正確答案是「<strong>${esc(form.reading.choices[0])}</strong>」，證據在第 <strong>${form.reading.evidence+1}</strong> 句。</p>${readingText(form,true)}<p class="fl-muted">${attempt.readSeconds ? `本次閱讀和作答共 ${attempt.readSeconds} 秒。` : '本次未取得連續的閱讀與作答時間。'}</p>${button('continue',phase === 0 ? '下一步：集中補練' : '完成情境，查看結果','fl-primary')}`;
      break;
    case 'drill': {
      const skill = drillSelection || attempt.drill;
      task = `<h2 tabindex="-1">集中補練一個卡點</h2><p>依第一次的表現與你的目標，建議先練<strong>${SKILLS[attempt.drill]}</strong>。你可以切換卡住的環節。</p><div class="fl-actions" role="group" aria-label="補練能力">${Object.entries(SKILLS).map(([id,label]) => `<button class="fl-btn" type="button" data-drill="${id}" aria-pressed="${id === skill}">${label}</button>`).join('')}</div>${drillContent(skill,mission,form,attempt,phase)}${links(button('finish-drill','完成補練，準備換情境','fl-primary')+link('../quest/#practice','查看相關練習'))}`;
      break;
    }
    case 'done': {
      const next = phase+1;
      const whenNext = availability(state, mission, next, now);
      const message = whenNext.dueAt && !whenNext.open ? `<p>${PHASES[next]}在 ${fmtDate.format(whenNext.dueAt)} 開放。</p>` : '';
      const lesson = WORKSHOPS.find(item => item.mission === mission.id);
      const practice = lesson && (attempt.firstChecks < form.speaking.checks.length || attempt.mode !== 'voice');
      task = `<h2 tabindex="-1">${PHASES[phase]}已完成</h2>${scores(attempt,form)}${message}${links((whenNext.open ? link(route(mission,next),`前往${PHASES[next]}`,'fl-primary') : link('#overview','返回實戰主線','fl-primary'))+link('#record','查看學習紀錄')+(practice ? link(`#workshop/${lesson.id}`,'補練情境語塊') : ''))}`;
      break;
    }
  }
  return `${header}${stageStrip}<section class="fl-card fl-task"><p class="fl-context">${esc(form.title)}</p>${task}</section>`;
}
