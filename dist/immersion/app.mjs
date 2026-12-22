// Controller & router for Real-World American English Immersion Lab.
import { NEWS_BY_ID } from './news_data.mjs';
import { MAGAZINE_BY_ID } from './magazine_data.mjs';
import { DRAMA_BY_ID } from './drama_data.mjs';
import { JUNGLE_BY_ID, JUNGLE_DRILLS } from './jungle_data.mjs';
import { SCENARIO_BY_ID } from './connect_data.mjs';
import {
  PLAN_DURATIONS,
  captureCard,
  createImmersionStore,
  dueCards,
  matchDictation,
  recordConnectResult,
  recordDramaResult,
  recordJungleResult,
  recordMagazineResult,
  recordNewsResult,
  reviewCard
} from './state.mjs';
import { createImmersionAudio } from './audio.mjs';
import {
  renderConnectDetail,
  renderConnectHub,
  renderDramaDetail,
  renderDramaList,
  renderJungleView,
  renderMagazineDetail,
  renderMagazineList,
  renderNewsDetail,
  renderNewsList,
  renderRecallView,
  renderTodayView
} from './views.mjs';

const main = document.querySelector('#main');
const nav = document.querySelector('#im-nav');
const dueBadge = document.querySelector('#im-due-badge');
const notice = document.querySelector('#im-notice');
const storageWarn = document.querySelector('#im-storage-warn');
const live = document.querySelector('#im-live');

const store = createImmersionStore();
const audio = createImmersionAudio();

let ui = {
  speed: 1.0,
  speakingIdx: -1,
  connectTab: 'scenarios',
  jungleCat: 'all',
  jungleId: JUNGLE_DRILLS[0].id,
  recallFilter: 'due',
  recallDir: 'en2zh'
};

let lastRouteKey = '';

function announce(msg) {
  if (live) live.textContent = msg;
}

function showNotice(msg) {
  if (!notice) return;
  if (!msg) { notice.hidden = true; notice.textContent = ''; return; }
  notice.textContent = msg;
  notice.hidden = false;
}

function parseRoute() {
  const raw = (location.hash || '#today').replace(/^#/, '');
  const [section = 'today', id = ''] = raw.split('/');
  return { section, id };
}

function syncNav(section) {
  if (!nav) return;
  nav.querySelectorAll('a').forEach(a => {
    const target = (a.getAttribute('href') || '').replace(/^#/, '');
    if (target === section) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (dueBadge) {
    const count = dueCards(store.state).length;
    dueBadge.textContent = String(count);
    dueBadge.hidden = count === 0;
  }
  if (storageWarn) storageWarn.hidden = !store.temporary;
}

function resetDetailUiIfRouteChanged(routeKey, section, id) {
  if (routeKey === lastRouteKey) return;
  audio.stop();
  audio.stopRecognition();
  lastRouteKey = routeKey;
  if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') window.scrollTo(0, 0);
  ui.speakingIdx = -1;
  ui.newsAnswers = {};
  ui.newsTranscriptOpen = false;
  ui.newsShowPlain = false;
  ui.retellMode = false;
  ui.retellSubmitted = false;
  ui.retellDraft = '';
  ui.retellChecks = {};
  ui.magXray = false;
  ui.magLexIdx = 0;
  ui.magAnswers = {};
  ui.salonSubmitted = false;
  ui.salonDraft = '';
  ui.salonChecks = {};
  ui.dramaAnswers = {};
  ui.dramaUnlocked = false;
  ui.dramaMuteRole = '';
  ui.recallRevealed = false;
  ui.recallToast = '';
  if (section === 'jungle' && id && JUNGLE_BY_ID.has(id)) {
    ui.jungleId = id;
    ui.jungleResult = null;
    ui.jungleInput = '';
    ui.jungleRevealedId = null;
  }
  if (section === 'connect' && id && SCENARIO_BY_ID.has(id)) {
    ui.sim = { id, turnIdx: 0, trust: 50, history: [], picked: null, freeSubmitted: false };
    ui.freeConnectDraft = '';
  }
}

function render() {
  const { section, id } = parseRoute();
  const routeKey = `${section}/${id}`;
  resetDetailUiIfRouteChanged(routeKey, section, id);
  syncNav(section);

  let html = '';
  let title = '真實美語沉浸實驗室';

  if (section === 'news') {
    const item = id ? NEWS_BY_ID.get(id) : null;
    html = item ? renderNewsDetail(item, store.state, ui) : renderNewsList(store.state);
    title = item ? `${item.category}｜美語新聞解碼` : '美語新聞解碼室';
  } else if (section === 'magazine') {
    const item = id ? MAGAZINE_BY_ID.get(id) : null;
    html = item ? renderMagazineDetail(item, store.state, ui) : renderMagazineList(store.state);
    title = item ? `${item.topic}｜英美雜誌工坊` : '英美雜誌長文工坊';
  } else if (section === 'drama') {
    const scene = id ? DRAMA_BY_ID.get(id) : null;
    html = scene ? renderDramaDetail(scene, store.state, ui) : renderDramaList(store.state);
    title = scene ? `${scene.title}｜美劇實境劇場` : '美劇影集實境劇場';
  } else if (section === 'jungle') {
    html = renderJungleView(store.state, ui);
    title = '叢林語音解碼室';
  } else if (section === 'connect') {
    const sc = id ? SCENARIO_BY_ID.get(id) : null;
    html = sc ? renderConnectDetail(sc, store.state, ui) : renderConnectHub(store.state, ui);
    title = sc ? `${sc.tag}｜人際互動與交心` : '日常互動與交心實境';
  } else if (section === 'recall') {
    html = renderRecallView(store.state, ui);
    title = '沉浸語料間隔回想庫';
  } else {
    html = renderTodayView(store.state);
    title = '真實美語沉浸實驗室';
  }

  document.title = `${title}｜English Quest`;
  main.innerHTML = html;
}

function speakOrNotify(text, opts = {}) {
  showNotice('');
  const started = audio.speak(text, opts, ok => {
    if (!ok) showNotice('此裝置目前沒有可用的英語語音聲線，你仍可完整使用文字透視、互動測驗與自評功能。');
  });
  if (!started) {
    showNotice('此裝置目前沒有可用的英語語音聲線，你仍可完整使用文字透視、互動測驗與自評功能。');
  }
}

main.addEventListener('click', event => {
  const btn = event.target.closest('button[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;

  if (action === 'set-plan') {
    const min = Number(btn.dataset.min);
    if (PLAN_DURATIONS.includes(min)) {
      store.update(s => { s.planMinutes = min; });
      announce(`已切換為每日 ${min} 分鐘課表`);
      render();
    }
    return;
  }

  if (action === 'speak-text') {
    speakOrNotify(btn.dataset.text || '', { rate: ui.speed || 1.0 });
    return;
  }

  if (action === 'stop-audio') {
    audio.stop();
    ui.speakingIdx = -1;
    render();
    return;
  }

  if (action === 'set-speed') {
    ui.speed = Number(btn.dataset.speed) || 1.0;
    render();
    return;
  }

  if (action === 'toggle-ui') {
    const key = btn.dataset.key;
    if (key) {
      ui[key] = ui[key] === false ? true : !ui[key];
      render();
    }
    return;
  }

  if (action === 'play-news') {
    const item = NEWS_BY_ID.get(btn.dataset.id);
    if (!item) return;
    showNotice('');
    const segs = item.sentences.map(s => ({ text: s.en, rate: 1.0, pitch: 1.0 }));
    const ok = audio.playSequence(segs, {
      speed: ui.speed || 1.0,
      onSegment: idx => { ui.speakingIdx = idx; render(); },
      onComplete: success => {
        ui.speakingIdx = -1;
        if (!success) showNotice('此裝置目前沒有可用的英語語音聲線，可直接點擊下方「直接開啟原文」進行閱讀與媒體素養解碼。');
        render();
      }
    });
    if (!ok) showNotice('此裝置目前沒有可用的英語語音聲線，可直接點擊下方「直接開啟原文」進行閱讀與媒體素養解碼。');
    return;
  }

  if (action === 'answer-news') {
    const item = NEWS_BY_ID.get(btn.dataset.id);
    const qi = Number(btn.dataset.q);
    const opt = Number(btn.dataset.opt);
    if (!item || !item.questions[qi]) return;
    ui.newsAnswers = { ...(ui.newsAnswers || {}), [qi]: opt };
    const answers = ui.newsAnswers;
    const totalAnswered = Object.keys(answers).length;
    if (totalAnswered === item.questions.length) {
      const blindCorrect = answers[0] === item.questions[0].answer ? 1 : 0;
      const literacyCorrect = answers[1] === item.questions[1].answer ? 1 : 0;
      store.update((s, now) => recordNewsResult(s, item.id, { blindCorrect, blindTotal: 1, literacyCorrect }, now));
    }
    render();
    return;
  }

  if (action === 'start-retell') {
    ui.retellMode = true;
    ui.newsTranscriptOpen = false;
    render();
    main.querySelector('#im-retell-input')?.focus();
    return;
  }

  if (action === 'submit-retell') {
    const item = NEWS_BY_ID.get(btn.dataset.id);
    if (!item) return;
    const ta = main.querySelector('#im-retell-input');
    ui.retellDraft = ta ? ta.value : '';
    ui.retellSubmitted = true;
    store.update((s, now) => recordNewsResult(s, item.id, { retellDone: true }, now));
    announce('已完成主播閉卷口播並記錄意義輸出');
    render();
    return;
  }

  if (action === 'toggle-mag-xray') {
    const item = MAGAZINE_BY_ID.get(btn.dataset.id);
    ui.magXray = !ui.magXray;
    if (item && ui.magXray) {
      store.update((s, now) => recordMagazineResult(s, item.id, { xrayUsed: true }, now));
    }
    render();
    return;
  }

  if (action === 'play-magazine') {
    const item = MAGAZINE_BY_ID.get(btn.dataset.id);
    if (!item) return;
    showNotice('');
    const segs = item.paragraphs.map(p => ({ text: p.en, rate: 0.96, pitch: 1.0 }));
    const ok = audio.playSequence(segs, {
      speed: ui.speed || 1.0,
      onComplete: success => {
        if (!success) showNotice('此裝置未提供英語語音聲線，仍可完整閱讀並開啟修辭 X 光。');
      }
    });
    if (!ok) showNotice('此裝置未提供英語語音聲線，仍可完整閱讀並開啟修辭 X 光。');
    return;
  }

  if (action === 'pick-lex') {
    ui.magLexIdx = Number(btn.dataset.idx) || 0;
    render();
    return;
  }

  if (action === 'answer-mag') {
    const item = MAGAZINE_BY_ID.get(btn.dataset.id);
    const qi = Number(btn.dataset.q);
    const opt = Number(btn.dataset.opt);
    if (!item || !item.questions[qi]) return;
    ui.magAnswers = { ...(ui.magAnswers || {}), [qi]: opt };
    const answers = ui.magAnswers;
    if (Object.keys(answers).length === item.questions.length) {
      const correct = item.questions.filter((q, i) => answers[i] === q.answer).length;
      store.update((s, now) => recordMagazineResult(s, item.id, { quizCorrect: correct, quizTotal: item.questions.length }, now));
    }
    render();
    return;
  }

  if (action === 'submit-salon') {
    const item = MAGAZINE_BY_ID.get(btn.dataset.id);
    if (!item) return;
    const ta = main.querySelector('#im-salon-input');
    ui.salonDraft = ta ? ta.value : '';
    ui.salonSubmitted = true;
    store.update((s, now) => recordMagazineResult(s, item.id, { salonDone: true }, now));
    announce('已完成讀者沙龍觀點輸出');
    render();
    return;
  }

  if (action === 'set-role') {
    ui.dramaMuteRole = btn.dataset.role || '';
    if (ui.dramaMuteRole) ui.dramaUnlocked = true;
    render();
    return;
  }

  if (action === 'play-drama') {
    const scene = DRAMA_BY_ID.get(btn.dataset.id);
    if (!scene) return;
    showNotice('');
    const charMap = new Map(scene.characters.map(c => [c.name, c]));
    const segs = scene.turns.map(t => {
      const ch = charMap.get(t.speaker) || { pitch: 1.0, rate: 1.0 };
      return { speaker: t.speaker, text: t.en, pitch: ch.pitch, rate: ch.rate };
    });
    const ok = audio.playSequence(segs, {
      speed: ui.speed || 1.0,
      muteSpeaker: ui.dramaMuteRole || null,
      onSegment: idx => { ui.speakingIdx = idx; render(); },
      onComplete: success => {
        ui.speakingIdx = -1;
        if (!success) showNotice('此裝置目前沒有英語語音聲線，你可直接展開劇本練習叢林連音與潛台詞解碼。');
        render();
      }
    });
    if (!ok) showNotice('此裝置目前沒有英語語音聲線，你可直接展開劇本練習叢林連音與潛台詞解碼。');
    return;
  }

  if (action === 'speak-turn') {
    const scene = DRAMA_BY_ID.get(btn.dataset.id);
    const idx = Number(btn.dataset.idx);
    const rate = Number(btn.dataset.rate) || 1.0;
    const turn = scene?.turns[idx];
    if (!turn) return;
    const ch = scene.characters.find(c => c.name === turn.speaker);
    speakOrNotify(turn.en, { rate: rate * (ch?.rate || 1.0), pitch: ch?.pitch || 1.0 });
    return;
  }

  if (action === 'mark-shadow') {
    const scene = DRAMA_BY_ID.get(btn.dataset.id);
    const idx = Number(btn.dataset.idx);
    if (!scene) return;
    store.update((s, now) => recordDramaResult(s, scene.id, { shadowedTurn: idx }, now));
    announce('已記錄本句跟讀配音');
    render();
    return;
  }

  if (action === 'answer-drama') {
    const scene = DRAMA_BY_ID.get(btn.dataset.id);
    const qi = Number(btn.dataset.q);
    const opt = Number(btn.dataset.opt);
    if (!scene || !scene.questions[qi]) return;
    ui.dramaAnswers = { ...(ui.dramaAnswers || {}), [qi]: opt };
    const answers = ui.dramaAnswers;
    if (Object.keys(answers).length === scene.questions.length) {
      const blindCorrect = answers[0] === scene.questions[0].answer ? 1 : 0;
      const subtextCorrect = answers[1] === scene.questions[1].answer ? 1 : 0;
      store.update((s, now) => recordDramaResult(s, scene.id, { blindCorrect, subtextCorrect }, now));
    }
    render();
    return;
  }

  if (action === 'jungle-cat') {
    ui.jungleCat = btn.dataset.cat || 'all';
    const list = ui.jungleCat === 'all' ? JUNGLE_DRILLS : JUNGLE_DRILLS.filter(d => d.category === ui.jungleCat);
    if (list.length) ui.jungleId = list[0].id;
    ui.jungleResult = null;
    ui.jungleInput = '';
    ui.jungleRevealedId = null;
    render();
    return;
  }

  if (action === 'pick-jungle') {
    if (JUNGLE_BY_ID.has(btn.dataset.id)) {
      ui.jungleId = btn.dataset.id;
      ui.jungleResult = null;
      ui.jungleInput = '';
      ui.jungleRevealedId = null;
      render();
      main.querySelector('#im-jg-active')?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
    }
    return;
  }

  if (action === 'speak-jungle') {
    const drill = JUNGLE_BY_ID.get(btn.dataset.id);
    if (!drill) return;
    const mode = btn.dataset.mode;
    speakOrNotify(drill.greenhouse, { rate: mode === 'greenhouse' ? 0.76 : 1.12 });
    return;
  }

  if (action === 'reveal-jungle') {
    ui.jungleRevealedId = btn.dataset.id;
    render();
    return;
  }

  if (action === 'connect-tab') {
    ui.connectTab = btn.dataset.tab === 'registers' ? 'registers' : 'scenarios';
    render();
    return;
  }

  if (action === 'reset-sim') {
    const sc = SCENARIO_BY_ID.get(btn.dataset.id);
    if (!sc) return;
    ui.sim = { id: sc.id, turnIdx: 0, trust: 50, history: [], picked: null, freeSubmitted: false };
    ui.freeConnectDraft = '';
    render();
    return;
  }

  if (action === 'pick-sim') {
    const sc = SCENARIO_BY_ID.get(btn.dataset.id);
    if (!sc || !ui.sim || ui.sim.id !== sc.id || ui.sim.picked) return;
    const turn = sc.turns[ui.sim.turnIdx];
    const choice = turn?.choices.find(c => c.id === btn.dataset.choiceId);
    if (!choice) return;
    ui.sim.picked = choice;
    ui.sim.trust = Math.min(100, Math.max(0, ui.sim.trust + choice.delta));
    if (audio.hasVoice()) audio.speak(choice.reaction, { rate: 1.0 });
    render();
    return;
  }

  if (action === 'next-sim-turn') {
    const sc = SCENARIO_BY_ID.get(btn.dataset.id);
    if (!sc || !ui.sim || ui.sim.id !== sc.id || !ui.sim.picked) return;
    const turn = sc.turns[ui.sim.turnIdx];
    ui.sim.history.push({ partnerLine: turn.partnerLine, choice: ui.sim.picked, delta: ui.sim.picked.delta });
    ui.sim.picked = null;
    ui.sim.turnIdx += 1;
    if (ui.sim.turnIdx >= sc.turns.length) {
      store.update((s, now) => recordConnectResult(s, sc.id, { trust: ui.sim.trust, completed: true }, now));
    }
    render();
    return;
  }

  if (action === 'submit-free-connect') {
    const sc = SCENARIO_BY_ID.get(btn.dataset.id);
    if (!sc || !ui.sim) return;
    const ta = main.querySelector('#im-free-connect');
    ui.freeConnectDraft = ta ? ta.value : '';
    ui.sim.freeSubmitted = true;
    store.update((s, now) => recordConnectResult(s, sc.id, { trust: ui.sim.trust, completed: true, freeDone: true }, now));
    announce('已完成交心閉卷開口挑戰');
    render();
    return;
  }

  if (action === 'capture-card') {
    const res = store.update((s, now) => captureCard(s, {
      id: btn.dataset.cardId,
      phrase: btn.dataset.phrase,
      meaningZh: btn.dataset.meaning,
      context: btn.dataset.context,
      source: btn.dataset.source
    }, now));
    if (res.added) announce(`已收錄「${btn.dataset.phrase}」至間隔回想庫`);
    render();
    return;
  }

  if (action === 'recall-filter') {
    ui.recallFilter = btn.dataset.filter || 'due';
    ui.recallRevealed = false;
    ui.recallToast = '';
    render();
    return;
  }

  if (action === 'recall-dir') {
    ui.recallDir = btn.dataset.dir === 'zh2en' ? 'zh2en' : 'en2zh';
    ui.recallRevealed = false;
    render();
    return;
  }

  if (action === 'reveal-recall') {
    ui.recallRevealed = true;
    ui.recallCardId = btn.dataset.id;
    render();
    return;
  }

  if (action === 'rate-recall') {
    const rating = Number(btn.dataset.rating) || 3;
    const res = store.update((s, now) => reviewCard(s, btn.dataset.id, rating, now));
    ui.recallRevealed = false;
    if (res) {
      ui.recallToast = res.advanced
        ? `已記錄回想！下次複習安排在 ${res.intervalDays} 天後。`
        : `已完成提前複習！此卡尚未到期，排程維持原定 ${res.intervalDays} 天後不虛灌間隔。`;
    }
    render();
    return;
  }

  if (action === 'voice-dictate') {
    const targetId = btn.dataset.target;
    showNotice('正在聆聽英語語音（請開始說英文）…');
    audio.startRecognition({
      onStart: () => showNotice('🎙️ 正在聆聽中… 請用自然語速說出英文句子。'),
      onResult: transcript => {
        const el = document.getElementById(targetId);
        if (el) {
          el.value = (el.value ? `${el.value} ` : '') + transcript;
          if (targetId === 'im-retell-input') ui.retellDraft = el.value;
          if (targetId === 'im-free-connect') ui.freeConnectDraft = el.value;
        }
        showNotice(`辨識完成：「${transcript}」`);
      },
      onEnd: msg => { if (msg) showNotice(msg); }
    });
  }
});

main.addEventListener('submit', event => {
  const form = event.target.closest('form[data-action="check-jungle"]');
  if (!form) return;
  event.preventDefault();
  const drill = JUNGLE_BY_ID.get(form.dataset.id);
  if (!drill) return;
  const inputEl = form.querySelector('#im-jungle-input');
  const text = inputEl ? inputEl.value : '';
  ui.jungleInput = text;
  const evalRes = matchDictation(text, drill.acceptVariants);
  ui.jungleResult = { id: drill.id, ...evalRes };
  ui.jungleRevealedId = drill.id;
  store.update((s, now) => recordJungleResult(s, drill.id, evalRes.matched, now));
  announce(evalRes.matched ? '連音解碼成功' : '已核對聽寫差異');
  render();
});

main.addEventListener('change', event => {
  const cb = event.target;
  if (cb.dataset.retellCheck !== undefined) {
    ui.retellChecks = { ...(ui.retellChecks || {}), [cb.dataset.retellCheck]: cb.checked };
  }
  if (cb.dataset.salonCheck !== undefined) {
    ui.salonChecks = { ...(ui.salonChecks || {}), [cb.dataset.salonCheck]: cb.checked };
  }
});

window.addEventListener('hashchange', render);
document.addEventListener('keydown', event => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  const tag = event.target?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  const { section } = parseRoute();
  if (section !== 'recall') return;
  if (event.code === 'Space') {
    const rev = main.querySelector('button[data-action="reveal-recall"]');
    if (rev) { event.preventDefault(); rev.click(); }
  } else if (['1', '2', '3', '4'].includes(event.key)) {
    const rate = main.querySelector(`button[data-action="rate-recall"][data-rating="${event.key}"]`);
    if (rate) { event.preventDefault(); rate.click(); }
  }
});
if (globalThis.speechSynthesis?.addEventListener) {
  globalThis.speechSynthesis.addEventListener('voiceschanged', () => {});
}
render();
