import {BANDS, EXAMS} from './curriculum.mjs';
import {FLUENCY_KEY, ROUTINES, SKILLS, advance, getAttempt, readProgress, resolveMissionRoute, saveProgress} from './progress.mjs';
import {MAX_WORDS, MIN_WORDS, englishWords, hasSentenceEvidence, keepReadingSession, makeReadingSession} from './reading.mjs';
import {renderExams, renderLongRead, renderMission, renderOverview, renderRecord, renderSkeleton} from './training_view.mjs';
import {advanceCase, resolveCase} from './dispatch.mjs';
import {renderCase, renderCases} from './dispatch_view.mjs';
import {MINUTES, PURPOSES, completeWorkshop, reviewWorkshop} from './study_state.mjs';
import {advanceWorkshop, resolveWorkshop, startWorkshop} from './workshop.mjs';
import {renderPlan, renderWorkshop, renderWorkshopIndex} from './workshop_view.mjs';

const root = document.querySelector('#main');
const notice = document.querySelector('#fl-notice');
const clock = document.querySelector('#fl-clock');
let state = readProgress();
let current, currentCase, drillSelection, readingStart, article, draft = '';
let workshopRoute, workshopTask;
let countdown, focusEnds;
let capture, stream, recordedUrl, recordingPending = false, recordingRequest = 0;

function announce(message) {
  notice.textContent = message;
  notice.hidden = !message;
}

function persist(message = '') {
  announce(saveProgress(state) ? message : '此瀏覽器目前無法儲存進度。這次練習可繼續，重開後可能無法接續。');
}

function showRecording() {
  const player = root.querySelector('#fl-recording');
  if (player && recordedUrl) {
    player.src = recordedUrl;
    player.hidden = false;
  }
}

function releaseRecording() {
  recordingRequest++;
  recordingPending = false;
  if (capture?.state === 'recording') capture.stop();
  stream?.getTracks().forEach(track => track.stop());
  if (recordedUrl) URL.revokeObjectURL(recordedUrl);
  capture = stream = recordedUrl = null;
}

function render(focus = '') {
  const hash = location.hash;
  current = resolveMissionRoute(hash);
  currentCase = resolveCase(hash);
  root.querySelectorAll('audio').forEach(player => { if (!player.paused) player.pause(); });
  if (current) root.innerHTML = renderMission(state, current.mission, current.phase, Date.now(), drillSelection);
  else if (currentCase) root.innerHTML = renderCase(state, currentCase);
  else if (hash === '#cases') root.innerHTML = renderCases(state);
  else if (hash === '#long-read') root.innerHTML = renderLongRead(state, article);
  else if (hash === '#record') root.innerHTML = renderRecord(state);
  else if (hash === '#plan') root.innerHTML = renderPlan(state);
  else if (workshopRoute) root.innerHTML = renderWorkshop(state, workshopRoute, workshopTask);
  else if (hash === '#workshop') root.innerHTML = renderWorkshopIndex(state);
  else if (hash === '#exams' || hash.startsWith('#exams/')) root.innerHTML = renderExams(state, hash.split('/')[1]);
  else if (hash === '#skeleton') root.innerHTML = renderSkeleton();
  else root.innerHTML = renderOverview(state);
  const output = root.querySelector('#fl-output');
  if (output && draft) { output.textContent = draft; output.hidden = false; }
  showRecording();
  renderClock();
  const active = hash.startsWith('#exams') ? '#exams' : currentCase ? '#cases' : workshopRoute ? '#workshop'
    : ['#cases','#long-read','#record','#plan','#workshop'].includes(hash) ? hash : '#overview';
  document.querySelectorAll('.fl-header nav a').forEach(anchor => {
    if (anchor.getAttribute('href') === active) anchor.setAttribute('aria-current','page');
    else anchor.removeAttribute('aria-current');
  });
  if (focus) root.querySelector(focus)?.focus();
}

function progress(action, {repaint = true, focus = '.fl-task h2'} = {}) {
  const saved = currentCase ? advanceCase(state, currentCase, action) : current && advance(state, current.mission, current.phase, action);
  if (!saved) return false;
  persist();
  if (repaint) render(focus);
  return true;
}

function openRoute({chooseBand = true} = {}) {
  announce('');
  drillSelection = null;
  readingStart = null;
  article = null;
  draft = '';
  workshopRoute = resolveWorkshop(location.hash);
  workshopTask = workshopRoute && startWorkshop(workshopRoute, state.study);
  releaseRecording();
  const band = BANDS.find(item => location.hash === `#band/${item.id}`);
  if (chooseBand && band && state.settings.band !== band.id) {
    state.settings.band = band.id;
    persist();
  }
  render('h1');
  window.scrollTo(0,0);
}

function stepWorkshop(action) {
  if (!workshopRoute) return;
  const {lesson} = workshopRoute;
  const next = advanceWorkshop(workshopTask, lesson, action);
  if (next === workshopTask) {
    if (action.type === 'infer' || action.type === 'attempt') announce('請先寫下你的想法。');
    return;
  }
  workshopTask = next;
  if (action.type === 'finish' && completeWorkshop(state.study, lesson.id)) persist('已安排第一次回想。');
  else if (action.type === 'rate' && reviewWorkshop(state.study, lesson.id, action.recalled)) persist('已更新下次回想時間。');
  else announce('');
  render('.fl-task h2');
}

async function playClip(control) {
  const clip = root.querySelector('#fl-clip');
  const status = root.querySelector('#fl-audio-status');
  if (!clip || !status) return;
  control.disabled = true;
  status.textContent = '正在播放…';
  const started = () => { if (clip.isConnected) progress({type:'start-audio'},{repaint:false}); };
  const ended = () => { if (clip.isConnected) progress({type:'end-audio'},{focus:'form[data-form="listen"] input'}); };
  const failed = () => {
    if (!clip.isConnected) return;
    control.disabled = false;
    status.textContent = '無法播放。可重試，或改用逐字稿繼續。';
    clip.removeEventListener('playing', started);
    clip.removeEventListener('ended', ended);
  };
  clip.addEventListener('playing', started, {once:true});
  clip.addEventListener('ended', ended, {once:true});
  clip.addEventListener('error', failed, {once:true});
  try { clip.currentTime = 0; await clip.play(); } catch { failed(); }
}

async function toggleRecording(control) {
  const status = root.querySelector('#fl-record-status');
  if (capture?.state === 'recording') { capture.stop(); return; }
  if (recordingPending) return;
  if (!navigator.mediaDevices?.getUserMedia || !globalThis.MediaRecorder) {
    status.textContent = '此瀏覽器不支援錄音。可以直接開口，再繼續自評。';
    return;
  }
  releaseRecording();
  root.querySelector('#fl-recording').hidden = true;
  const request = recordingRequest;
  let start;
  const chunks = [];
  let limit;
  recordingPending = true;
  control.disabled = true;
  try {
    const mic = await navigator.mediaDevices.getUserMedia({audio:true});
    if (request !== recordingRequest) { mic.getTracks().forEach(track => track.stop()); return; }
    stream = mic;
    const recorder = new MediaRecorder(mic);
    capture = recorder;
    recorder.addEventListener('dataavailable', event => { if (event.data.size) chunks.push(event.data); });
    recorder.addEventListener('stop', () => {
      clearTimeout(limit);
      mic.getTracks().forEach(track => track.stop());
      if (request !== recordingRequest) return;
      capture = stream = null;
      if (chunks.length) {
        recordedUrl = URL.createObjectURL(new Blob(chunks,{type:recorder.mimeType}));
        showRecording();
      }
      status.textContent = chunks.length ? `已錄製 ${Math.max(1, Math.round((Date.now() - start) / 1000))} 秒，這段錄音只供本次回放。` : '沒有錄到聲音。你可以重新錄製或直接自評。';
      control.textContent = '重新錄音';
    }, {once:true});
    recorder.addEventListener('error', () => { if (request === recordingRequest) status.textContent = '錄音中斷，可以直接開口並繼續自評。'; }, {once:true});
    recorder.start();
    start = Date.now();
    limit = setTimeout(() => { if (recorder.state === 'recording') recorder.stop(); }, 60_000);
    control.textContent = '停止錄音';
    status.textContent = '錄音中。最多 60 秒，錄音只在此頁暫時播放。';
  } catch {
    if (request !== recordingRequest) return;
    releaseRecording();
    status.textContent = '無法開啟麥克風。你可以直接開口，完成後自評。';
  } finally {
    if (request === recordingRequest) recordingPending = false;
    control.disabled = false;
  }
}

function renderClock() {
  clock.hidden = !focusEnds;
  const control = root.querySelector('[data-action="start-timer"]');
  if (control) control.disabled = Boolean(focusEnds);
  if (!focusEnds) return;
  const remaining = Math.max(0, Math.ceil((focusEnds - Date.now()) / 1000));
  const stamp = `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2,'0')}`;
  clock.querySelector('time').textContent = stamp;
  if (remaining === 0) stopTimer('這段專注時間已完成。可按自己的步調繼續。');
}

function stopTimer(message) {
  clearInterval(countdown);
  focusEnds = null;
  renderClock();
  announce(message);
}

root.addEventListener('click', event => {
  const control = event.target.closest('button');
  if (!control) return;
  const {action, band, drill, workshop} = control.dataset;
  if (workshopRoute && workshop) {
    if (workshop === 'spoken') stepWorkshop({type:'attempt',spoken:true});
    else if (workshop === 'recalled' || workshop === 'forgot') stepWorkshop({type:'rate',recalled:workshop === 'recalled'});
    else stepWorkshop({type:workshop});
  } else if (BANDS.some(item => item.id === band)) {
    state.settings.band = band;
    persist();
    render(`[data-band="${band}"]`);
  } else if (Object.hasOwn(SKILLS, drill)) {
    drillSelection = drill;
    render(`[data-drill="${drill}"]`);
  } else if (action === 'play') void playClip(control);
  else if (action === 'record') void toggleRecording(control);
  else if (action === 'start-timer') {
    const minutes = Number(root.querySelector('#focus-minutes').value);
    if (![...MINUTES,50].includes(minutes) || focusEnds) return;
    focusEnds = Date.now() + minutes * 60_000;
    countdown = setInterval(renderClock, 250);
    renderClock();
    announce(`已開始 ${minutes} 分鐘專注計時。`);
  } else if (action === 'article-recall' && article?.step === 'read') {
    const elapsed = article.started === null ? 0 : Math.ceil((performance.now() - article.started) / 1000);
    article = {...article, step:'recall', seconds:elapsed >= 3 && elapsed <= 3600 ? elapsed : null};
    render('.fl-task h2');
  } else if (action === 'article-reset') {
    article = null;
    render('.fl-task h2');
  } else if (action === 'transcript') progress({type:'transcript'});
  else if (action === 'voice' || action === 'skip-speak') {
    if (capture?.state === 'recording' || recordingPending) {
      root.querySelector('#fl-record-status').textContent = '請先完成或停止錄音，再繼續。';
      return;
    }
    if (action === 'skip-speak') releaseRecording();
    progress({type:'output',mode:action === 'voice' ? 'voice' : 'skip'});
  } else if (action === 'continue') progress({type:'continue'});
  else if (action === 'retry' || action === 'skip-retry') progress({type:'retry',done:action === 'retry'});
  else if (action === 'start-read') {
    readingStart = performance.now();
    progress({type:'start-read'});
  } else if (action === 'finish-drill') {
    const attempt = getAttempt(state, current.mission, current.phase);
    progress({type:'finish-drill',skill:drillSelection || attempt.drill});
  }
});

document.querySelector('.fl-skip').addEventListener('click', event => {
  event.preventDefault();
  root.focus();
});

clock.addEventListener('click', event => {
  if (event.target.closest('[data-action="stop-timer"]')) stopTimer('已結束專注計時。');
});

root.addEventListener('submit', event => {
  const form = event.target;
  const type = form.dataset.form;
  if (!type) return;
  event.preventDefault();
  const data = new FormData(form);
  switch (type) {
    case 'listen':
      if (data.has('choice')) progress({type:'answer-listen',choice:Number(data.get('choice'))});
      break;
    case 'case-reply':
      progress({type:'case-reply',spoken:event.submitter?.value === 'spoken',checks:data.getAll('check').length});
      break;
    case 'case-decision':
      if (data.has('choice') && data.has('evidence')) progress({type:'case-decision',choice:Number(data.get('choice')),evidence:Number(data.get('evidence'))});
      break;
    case 'typed':
    case 'retry': {
      const text = String(data.get('draft') || '').trim();
      if (!text) { announce('請先輸入英文回應。'); break; }
      if (type === 'retry') progress({type:'retry',done:true});
      else {
        releaseRecording();
        draft = text;
        progress({type:'output',mode:'typed'});
      }
      break;
    }
    case 'output':
      draft = '';
      releaseRecording();
      progress({type:'check-output',count:data.getAll('check').length});
      break;
    case 'read':
      if (!data.has('choice') || !data.has('evidence')) break;
      progress({type:'answer-read',choice:Number(data.get('choice')),evidence:Number(data.get('evidence')),
        seconds:readingStart === null ? null : Math.max(1, Math.ceil((performance.now() - readingStart) / 1000))});
      readingStart = null;
      break;
    case 'study-plan': {
      const {band, focus, routine, exam, purpose} = Object.fromEntries(data);
      const minutes = Number(data.get('minutes'));
      if (!BANDS.some(item => item.id === band) || !Object.hasOwn(PURPOSES,purpose) || !MINUTES.includes(minutes)
        || !Object.hasOwn(SKILLS, focus) || !Object.hasOwn(ROUTINES, routine) || (exam && !EXAMS.some(item => item.id === exam))) break;
      state.settings = {...state.settings,band,focus,routine,exam};
      state.study.plan = {purpose,minutes,saved:true};
      persist('已儲存學習計畫。');
      render('h1');
      break;
    }
    case 'workshop-infer':
      stepWorkshop({type:'infer',text:data.get('text')});
      break;
    case 'workshop-output':
      stepWorkshop({type:'attempt',text:data.get('text')});
      break;
    case 'workshop-question': {
      const card = workshopRoute && state.study.cards[workshopRoute.lesson.id];
      if (!card || workshopTask.step !== 'done') break;
      card.question = String(data.get('text') || '').trim().slice(0,140);
      persist(card.question ? '已儲存自我提問。' : '已清除自我提問。');
      break;
    }
    case 'experiment':
      state.experiment = String(data.get('experiment') || '').slice(0,500);
      persist('已儲存本週觀察。');
      break;
    case 'article-start': {
      const source = String(data.get('source') || '').trim();
      const band = data.get('band');
      const words = englishWords(source).length;
      if (words < MIN_WORDS || words > MAX_WORDS || !BANDS.some(item=>item.id===band)) {
        announce(`目前有 ${words} 個英文詞。請貼上 ${MIN_WORDS}–${MAX_WORDS} 個英文詞。`);
        break;
      }
      article = {step:'read',source,band,started:performance.now()};
      announce('');
      render('.fl-task h2');
      break;
    }
    case 'article-gist': {
      if (article?.step !== 'recall') break;
      const gist = String(data.get('gist') || '').trim();
      if (!gist) { announce('請先用自己的話記下大意。'); break; }
      article = {...article,step:'verify',gist};
      announce('');
      render('.fl-task h2');
      break;
    }
    case 'article-proof': {
      if (article?.step !== 'verify') break;
      const quote = String(data.get('proof') || '').trim();
      const supported = data.has('supported');
      if ((supported || quote) && !hasSentenceEvidence(article.source, quote)) {
        announce('找不到這段連續的原文。請再核對引句，或留空並取消勾選以保存本次練習。');
        break;
      }
      const session = makeReadingSession(article.source,article.band,article.seconds,supported);
      const repeated = state.reading.some(item => item.id === session.id);
      state.reading = keepReadingSession(state.reading,session);
      article = {step:'done',session,repeated};
      persist(repeated ? '' : '已儲存本次長讀紀錄。');
      render('.fl-task h2');
      break;
    }
  }
});

window.addEventListener('hashchange', openRoute);
window.addEventListener('storage', event => {
  if (event.key !== FLUENCY_KEY && event.key !== null) return;
  state = readProgress();
  if (workshopRoute && !['done','unavailable'].includes(workshopTask.step)) {
    announce('已更新其他分頁的進度。你可以接著完成這一步。');
    return;
  }
  openRoute({chooseBand:false});
  announce('已載入另一個分頁更新的練習進度。');
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    readingStart = null;
    if (article?.step === 'read') article.started = null;
  }
});
window.addEventListener('pagehide', releaseRecording);
openRoute();
