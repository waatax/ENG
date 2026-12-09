import {BY_ID, CONVERSATIONS, CORE, DAILY, listeningChoices, matchesAnswer, searchDaily, wordTiles} from './catalog.mjs';
import {PATTERNS, buildSentence} from './patterns.mjs';
import {createStore, MINUTES, localDate, makePlan, recordConversation, recordPractice, selectPlan} from './state.mjs';
import {createSpeech} from './speech.mjs';
import * as view from './views.mjs';

const main = document.querySelector('main');
const storeNote = document.querySelector('#sf-storage');
const live = document.querySelector('#sf-live');
const audioNotice = document.querySelector('#sf-audio-status');
const store = createStore();
const speech = createSpeech();
const filters = {query: '', category: '', level: '', onlySaved: false};
let libraryPage = 1;
let route;
let exercise;
let pendingAnswer = false;

function newExercise(current) {
  const mode = current.mode;
  const type = mode === 'flash' ? (current.skill ?? 'translation')
    : mode === 'listen' ? 'choice' : mode === 'builder' ? 'order' : '';
  return {type, speed: '.8', text: '', shown: false, result: null, arranged: [], heard: false, fallback: false,
    recognizing: false, transcript: '', speechMessage: '', selection: [0, 0, 0], turn: 0, completed: false,
    elapsed: 0, activeSince: document.hidden ? null : performance.now(), planFinished: false};
}

function todaysPlan(state) {
  return state.plan?.date === localDate() ? state.plan : makePlan(state, state.minutes, CORE, DAILY, CONVERSATIONS);
}

function readRoute(state) {
  const [page, id, third, last] = location.hash.slice(1).split('/');
  if (page === 'session') {
    const index = /^\d+$/.test(id) ? Number(id) : -1;
    const task = todaysPlan(state).tasks[index];
    if (!task) return {page: 'today'};
    return {page: task.mode === 'conversation' ? 'conversation' : 'practice', mode: task.mode, id: task.id, skill: task.skill, index};
  }
  if (page === 'practice') {
    return Object.hasOwn(view.MODES, id) && id !== 'conversation' && BY_ID.has(third)
      ? {page, mode: id, id: third, skill: last === 'reading' ? 'reading' : undefined, filtered: last === 'filtered'} : {page};
  }
  if (page === 'core' || page === 'daily') {
    return {page, id: id?.startsWith(page.toUpperCase() + '-') && BY_ID.has(id) ? id : undefined};
  }
  if (page === 'conversation') return {page, id: CONVERSATIONS.some(scene => scene.id === id) ? id : undefined};
  if (page === 'patterns') return {page, id: PATTERNS.some(pattern => pattern.id === id) ? id : undefined};
  return {page: ['today', 'review', 'stats'].includes(page) ? page : 'today'};
}

function setNotice(message) {
  live.textContent = message;
}

function renderLibrary() {
  const results = main.querySelector('#sf-results');
  if (!results) return;
  const state = store.state;
  results.innerHTML = view.libraryResults(searchDaily(filters, state.favorites), state, libraryPage);
}

function trailing(state) {
  if (route.index !== undefined) {
    const plan = todaysPlan(state);
    const next = plan.tasks.findIndex((_, index) => !plan.done.includes(index) && index > route.index);
    const leftover = plan.tasks.findIndex((_, index) => !plan.done.includes(index) && index !== route.index);
    const target = next >= 0 ? next : leftover;
    const href = target >= 0 ? '#session/' + target : '#today';
    const label = target >= 0 ? '下一項今日練習' : '回今日計畫';
    return `<div class="sf-controls">${exercise.planFinished || plan.done.includes(route.index)
      ? `<a class="sf-button sf-primary" href="${href}">${label}</a>`
      : view.button('稍後再練這項', 'skip', href)}<a class="sf-button" href="#today">查看今日計畫</a></div>`;
  }
  if (!route.mode) return '';
  const card = BY_ID.get(route.id);
  const candidates = route.filtered ? searchDaily(filters, state.favorites) : card.dailyId ? CORE : DAILY;
  const index = candidates.findIndex(item => item.id === card.id);
  const next = candidates.length > 1 ? candidates[(index + 1) % candidates.length] : null;
  const option = route.filtered ? '/filtered' : exercise.type === 'reading' ? '/reading' : '';
  return `<div class="sf-controls">${exercise.result ? view.button('再試一次', 'retry') : ''}
    ${next ? `<a class="sf-button sf-primary" href="#practice/${route.mode}/${next.id}${option}">換下一句</a>` : ''}
    <a class="sf-button" href="#${card.dailyId ? 'core' : 'daily'}/${card.id}">看教材</a>
    <a class="sf-button" href="#practice">選其他練習</a></div>`;
}

function render(focusSelector) {
  const state = store.state;
  const {page, id, mode} = route;
  const current = page === 'review' ? 'today' : page === 'conversation' ? 'practice' : page;
  document.querySelectorAll('#sf-nav a').forEach(anchor => {
    if (anchor.hash === '#' + current) anchor.setAttribute('aria-current', 'page');
    else anchor.removeAttribute('aria-current');
  });
  storeNote.hidden = !store.temporary;
  const card = BY_ID.get(id);
  if (page === 'today') main.innerHTML = view.today(state, todaysPlan(state));
  if (page === 'review') main.innerHTML = view.review(state);
  if (page === 'core') main.innerHTML = card ? view.lesson(card, state) : view.coreList(state);
  if (page === 'daily') {
    main.innerHTML = card ? view.lesson(card, state) : view.library(filters);
    if (!card) renderLibrary();
  }
  if (page === 'practice') main.innerHTML = card ? view.drill(mode, card, exercise, trailing(state)) : view.practiceHub(state);
  if (page === 'patterns') main.innerHTML = id ? view.patternLab(PATTERNS.find(item => item.id === id), exercise) : view.patternList();
  if (page === 'conversation') main.innerHTML = id
    ? view.dialogue(CONVERSATIONS.find(item => item.id === id), exercise, trailing(state)) : view.conversations(state);
  if (page === 'stats') main.innerHTML = view.stats(state);
  if (focusSelector) (main.querySelector(focusSelector) ?? main.querySelector('h1'))?.focus();
}

async function navigate(initial = false) {
  if (location.hash === '#main' && route) {
    main.focus();
    return;
  }
  speech.stop();
  speech.stopRecognition();
  const targetHash = location.hash;
  const state = store.state;
  if ((!targetHash || /^#(?:today|session\/)/.test(targetHash)) && state.plan?.date !== localDate()) {
    await store.update(next => selectPlan(next, next.minutes, CORE, DAILY, CONVERSATIONS));
    if (targetHash !== location.hash) return;
  }
  route = readRoute(store.state);
  exercise = newExercise(route);
  audioNotice.hidden = true;
  setNotice('');
  render(initial ? undefined : 'h1');
}

function activeTime() {
  return (exercise.elapsed + (exercise.activeSince == null ? 0 : performance.now() - exercise.activeSince)) / 1000;
}

document.addEventListener('visibilitychange', () => {
  if (!exercise) return;
  if (document.hidden && exercise.activeSince != null) {
    exercise.elapsed += performance.now() - exercise.activeSince;
    exercise.activeSince = null;
  } else if (!document.hidden && exercise.activeSince == null) {
    exercise.activeSince = performance.now();
  }
});

function markTask(state, current, skill) {
  const plan = state.plan;
  if (current.index === undefined || plan?.date !== localDate()) return false;
  const item = plan.tasks[current.index];
  if (item?.id !== current.id || item.mode !== current.mode || item.skill !== skill) return false;
  if (!plan.done.includes(current.index)) plan.done.push(current.index);
  return true;
}

async function evaluate({skill, grade, method = 'objective', input = '', message, model}) {
  const current = route;
  const session = exercise;
  if (pendingAnswer || session.result) return;
  pendingAnswer = true;
  const seconds = activeTime();
  try {
    await store.update(state => {
      recordPractice(state, {id: current.id, skill, grade, method, seconds});
      session.planFinished = markTask(state, current, skill);
    });
    if (session !== exercise) return;
    session.result = {message, input, model};
    if (current.mode === 'flash') session.shown = true;
    render('#sf-feedback');
  } finally {
    pendingAnswer = false;
  }
}

function audio(text, rate = 1) {
  if (!text) return;
  audioNotice.hidden = true;
  const session = exercise;
  const success = speech.speak(text, Number(rate), ended => {
    if (session !== exercise) return;
    if (ended && route.mode !== 'listen') return;
    session.speechMessage = ended ? '已播放，可以開始作答。'
      : '目前沒有可播放的裝置英文語音。可在裝置設定啟用英文語音，或改用文字練習。';
    if (!ended && route.mode !== 'listen') {
      audioNotice.textContent = session.speechMessage;
      audioNotice.hidden = false;
    } else {
      setNotice(session.speechMessage);
    }
    if (ended && route.mode === 'listen') session.heard = true;
    if (route.mode === 'listen') {
      const selector = session.heard || session.fallback ? '#sf-answer, [data-action="choice"]' : '[data-action="audio-fallback"]';
      if (main.contains(document.activeElement) && document.activeElement?.dataset?.action === 'audio' && !session.result) render(selector);
      else render(document.activeElement?.id === 'sf-answer' ? '#sf-answer' : undefined);
    }
  });
  if (success) setNotice('正在播放英文。');
}

async function recognize() {
  if (exercise.recognizing) {
    speech.stopRecognition();
    exercise.recognizing = false;
    exercise.speechMessage = '辨識已停止。';
    render('[data-action="recognize"]');
    return;
  }
  const session = exercise;
  session.recognizing = true;
  session.transcript = '';
  session.speechMessage = '正在檢查裝置端辨識。';
  render('[data-action="recognize"]');
  await speech.recognize({
    started() {
      if (exercise !== session) return;
      session.speechMessage = '正在聽，請說英文。';
      setNotice(session.speechMessage);
      render('[data-action="recognize"]');
    },
    text(transcript) {
      if (exercise === session) session.transcript = transcript.slice(0, 400);
    },
    ended(message) {
      if (exercise !== session) return;
      session.recognizing = false;
      session.speechMessage = message || (session.transcript ? '已取得辨識文字。' : '還沒有辨識文字，可以再試。');
      setNotice(session.speechMessage);
      render(session.transcript ? '[data-action="compare-voice"]' : '[data-action="recognize"]');
    }
  });
}

function markText(skill, text, choices, options = {}) {
  const correct = matchesAnswer(text, choices);
  return evaluate({skill, grade: correct ? 4 : 1, method: options.method, input: text, model: options.model,
    message: correct ? '和參考說法相符。' : options.method === 'voice'
      ? '辨識文字有差異。可以比對單字，或再說一次。'
      : '與本題預設說法有差異。核對參考句，其他自然說法也可以用。'});
}

function dialogStep() {
  return CONVERSATIONS.find(item => item.id === route.id)?.turns[exercise.turn];
}

function selectedPattern() {
  return PATTERNS.find(item => item.id === route.id);
}

main.addEventListener('click', async event => {
  const control = event.target.closest('button[data-action]');
  if (!control || control.disabled) return;
  const {action, value} = control.dataset;
  const card = BY_ID.get(route.id);
  const session = exercise;
  const focus = `[data-action="${action}"][data-value="${CSS.escape(value)}"]`;
  if (action === 'audio') {
    const text = card?.en ?? (route.page === 'patterns' ? buildSentence(selectedPattern(), ...session.selection) : dialogStep()?.card.en);
    audio(text, value);
    return;
  }
  if (action === 'audio-stop') { speech.stop(); return; }
  if (action === 'example') { audio(card.examples[Number(value)][0]); return; }
  if (action === 'segment') { audio(view.chunksForSpeech(card.en)[Number(value)], session.speed); return; }
  if (action === 'dialog-audio') { audio(dialogStep().line); return; }
  if (action === 'more') {
    libraryPage++;
    renderLibrary();
    (main.querySelectorAll('#sf-results li a')[(libraryPage - 1) * 20] ?? main.querySelector('#sf-search'))?.focus();
    return;
  }
  if (action === 'skip') { location.hash = value; return; }
  if (action === 'favorite') {
    await store.update(state => {
      state.favorites = state.favorites.includes(value) ? state.favorites.filter(id => id !== value) : [...state.favorites, value];
    });
    if (session !== exercise) return;
    render(focus);
    setNotice(store.state.favorites.includes(value) ? '已收藏。' : '已取消收藏。');
    return;
  }
  if (action === 'retry' || action === 'type') {
    speech.stop();
    speech.stopRecognition();
    exercise = newExercise(route);
    exercise.type = action === 'type' ? value : session.type;
    render(action === 'type' ? focus : 'h1');
    return;
  }
  if (action === 'speed') { session.speed = value; render(focus); return; }
  if (action === 'reveal') {
    speech.stopRecognition();
    session.recognizing = false;
    session.shown = true;
    render(route.page === 'conversation' ? '#sf-feedback' : '#sf-revealed');
    return;
  }
  if (action === 'recognize') { await recognize(); return; }
  if (action === 'compare-voice') {
    await markText('speaking', session.transcript, [card.en, card.formal, card.informal], {method: 'voice'});
    return;
  }
  if (action === 'rate') {
    const grade = Number(value);
    const skill = route.mode === 'flash' ? session.type : route.mode === 'builder' ? 'application' : 'speaking';
    await evaluate({skill, grade, method: 'self', input: session.text,
      message: grade < 3 ? '已記下，可以明天再回想。' : '回想自評已記下。'});
    return;
  }
  if (action === 'audio-fallback') {
    speech.stop();
    session.fallback = true;
    session.speechMessage = '這次以閱讀理解記錄。';
    render('[data-action="choice"]');
    return;
  }
  if (action === 'choice') {
    const correct = value === card.id;
    const picked = listeningChoices(card).find(item => item.id === value);
    await evaluate({skill: session.fallback ? 'reading' : 'listening', grade: correct ? 4 : 1,
      message: (correct ? '答對了。' : '看一下參考意思。') + (session.fallback ? ' 這次是閱讀練習。' : ''),
      input: picked?.zh});
    return;
  }
  if (action === 'tile' || action === 'undo') {
    if (action === 'tile') session.arranged.push(Number(value));
    else session.arranged.pop();
    render('.sf-tiles button:not(:disabled), [data-action="order-check"]:enabled');
    return;
  }
  if (action === 'order-check') {
    const tiles = wordTiles(card.en);
    const assembled = session.arranged.map(index => tiles.find(tile => tile.index === index).word).join(' ');
    await markText('application', assembled, [card.en]);
    return;
  }
  if (action === 'pattern-next') {
    const pattern = selectedPattern();
    const [a, b, form] = session.selection;
    session.selection = [(a + 1) % pattern.slots[0].length, (b + 3) % pattern.slots[1].length, (form + 1) % pattern.forms.length];
    session.text = '';
    session.result = null;
    render('#sf-answer');
    return;
  }
  if (action === 'pattern-example') {
    session.result = {message: '看看這個版本，再試一組。'};
    render('#sf-feedback');
    return;
  }
  if (action === 'dialog-retry') {
    if (session.completed) exercise = newExercise(route);
    else {
      session.text = '';
      session.shown = false;
    }
    render('textarea');
    return;
  }
  if (action === 'dialog-next' && !pendingAnswer) {
    speech.stop();
    const scene = CONVERSATIONS.find(item => item.id === route.id);
    if (session.turn + 1 < scene.turns.length) {
      session.turn++;
      session.text = '';
      session.shown = false;
      session.speechMessage = '';
      render('h1');
      setNotice('第 ' + (session.turn + 1) + ' 輪。');
    } else {
      pendingAnswer = true;
      const current = route;
      const seconds = activeTime();
      try {
        await store.update(state => {
          recordConversation(state, scene.id, seconds);
          session.planFinished = markTask(state, current, undefined);
        });
        if (session !== exercise) return;
        session.completed = true;
        render('h1');
        setNotice('情境練習完成。');
      } finally {
        pendingAnswer = false;
      }
    }
  }
});

main.addEventListener('input', event => {
  const field = event.target;
  if (field.closest('#sf-filters')) {
    filters[field.name] = field.type === 'checkbox' ? field.checked : field.value;
    libraryPage = 1;
    renderLibrary();
  }
  if (field.name === 'answer') exercise.text = field.value.slice(0, 600);
});

main.addEventListener('change', async event => {
  const control = event.target;
  if (control.dataset.change === 'minutes') {
    const minutes = Number(control.value);
    if (MINUTES.includes(minutes)) await store.update(state => selectPlan(state, minutes, CORE, DAILY, CONVERSATIONS));
    if (route.page === 'today') render('#sf-minutes');
  }
  if (control.dataset.change === 'pattern') {
    exercise.selection[Number(control.dataset.index)] = Number(control.value);
    exercise.result = null;
    exercise.text = '';
    render(`[data-index="${CSS.escape(control.dataset.index)}"]`);
  }
});

main.addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.target;
  const answer = new FormData(form).get('answer')?.trim().slice(0, 600);
  if (!answer) return;
  if (form.id === 'sf-dialog' || form.id === 'sf-free') {
    exercise.text = answer;
    exercise.shown = true;
    render('#sf-feedback');
    return;
  }
  if (route.page === 'patterns') {
    const pattern = selectedPattern();
    const sample = buildSentence(pattern, ...exercise.selection);
    const correct = matchesAnswer(answer, [sample]);
    const current = route;
    const session = exercise;
    const seconds = activeTime();
    await store.update(state => recordPractice(state, {id: pattern.core, skill: 'application', grade: correct ? 4 : 1, method: 'objective', seconds}));
    if (exercise !== session || route !== current) return;
    session.result = {input: answer, message: correct
      ? '這個句型組合正確。' : '比對這組語塊的語序。句型相近但用字不同，也可以讀出來檢查。'};
    render('#sf-feedback');
    return;
  }
  const card = BY_ID.get(route.id);
  if (route.mode === 'flash') await markText('translation', answer, [card.en, card.formal, card.informal]);
  if (route.mode === 'listen') await markText('listening', answer, [card.en]);
  if (route.mode === 'builder' && exercise.type === 'cloze') {
    const words = card.en.split(/\s+/u);
    const target = words[Math.floor(words.length / 2)];
    await markText('application', answer, [target]);
  }
});

window.addEventListener('hashchange', () => navigate());
window.addEventListener('pagehide', () => {
  speech.stop();
  speech.stopRecognition();
});
if ('serviceWorker' in navigator && isSecureContext) {
  navigator.serviceWorker.register(new URL('../sw.js', import.meta.url)).catch(() => {});
}
await navigate(true);
