import { STEPS, STAGE_BY_ID } from './stages.mjs';
import { createAudio } from './audio.mjs';
import { readPath, updatePath, finishStep, saveDraft, saveGateDraft, answerCard, dueCards, saveDictation, recordGate, addLog, nextStep, MINUTES } from './state.mjs';
import { UNIT_BY_ID, gateForm, homeView, stageView, unitView, gateView, gateReady, recallView, methodView, examsView, materialsView, cardOf, wordCount, esc } from './views.mjs';
import { renderWritingCoach } from './writing_coach.mjs';
import { EXAM_SAMPLERS } from './exams_data.mjs';
import { dictationLine, compare } from './dictation.mjs';
import { UNIT_BOOSTERS } from './unit_boosters.mjs';
import { STAGE_CLINICS } from './stage_clinics.mjs';
import { readClinic, updateClinic, recordUnitCheck, recordStageCheck, recordSamplerAnswer, toggleResourceDone } from './clinic_state.mjs';
import { isSamplerCorrect } from './exams_views.mjs';

const $ = s => document.querySelector(s);
const main = $('#main'), live = $('#mp-live'), audio = createAudio();
const fresh = () => ({ rate: 1, zh: new Set(), g: [], gs: [], gw: [], sayChecks: [], writeChecks: [], track: 'all', samplerIdx: 0, smpAns: {}, smpPend: {} });
const three = a => [0, 1, 2].map(i => Boolean(a[i]));
let ui = fresh(), route = null, recorder = null, timer = 0, pendingSave = null;
const announce = t => { live.textContent = ''; setTimeout(() => { live.textContent = t; }, 30); };

function commit(fn) {
  const r = updatePath(fn);
  $('#mp-warn').hidden = r.saved;
  return r;
}
function resolve() {
  const [page = 'home', id, want] = location.hash.slice(1).split('/'), { state } = readPath();
  if (page === 'unit' && UNIT_BY_ID.has(id)) return { page, id, state, step: STEPS.some(s => s.id === want) ? want : nextStep(state, id)?.id || 'listen' };
  if ((page === 'stage' || page === 'gate') && STAGE_BY_ID.has(id)) return { page, id, state };
  return { page: ['recall', 'method', 'exams', 'materials'].includes(page) ? page : 'home', state };
}
function selectorOf(a) {
  if (!a || a === main || !main.contains(a)) return '';
  if (a.id) return '#' + a.id;
  return [...a.attributes].filter(x => x.name.startsWith('data-')).map(x => `[${x.name}="${CSS.escape(x.value)}"]`).join('');
}
function render(focusMain = false) {
  const r = resolve(), had = main.contains(document.activeElement), sel = selectorOf(document.activeElement), s = r.state, { state: clinic } = readClinic();
  main.innerHTML = { home: () => homeView(s), stage: () => stageView(s, r.id, clinic), unit: () => unitView(s, r.id, r.step, ui, clinic), gate: () => gateView(s, r.id, ui), recall: () => recallView(s, ui), exams: () => examsView(ui, clinic), materials: () => materialsView(s, id => UNIT_BY_ID.get(id), clinic), method: methodView }[r.page]();
  const due = dueCards(s).length;
  $('#mp-due').hidden = !due; $('#mp-due').textContent = due;
  const tab = ['recall', 'method', 'exams', 'materials'].includes(r.page) ? r.page : 'home';
  document.querySelectorAll('.mp-nav a').forEach(l => { if (l.hash === '#' + tab) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current'); });
  document.title = `${{ unit: () => UNIT_BY_ID.get(r.id).title, stage: () => STAGE_BY_ID.get(r.id).name, gate: () => '升級檢核', recall: () => '回想', exams: () => '考試對照', materials: () => '教材地圖', method: () => '設計說明', home: () => '從零到近母語' }[r.page]()}｜English Quest`;
  if (focusMain) { scrollTo(0, 0); main.focus({ preventScroll: true }); return; }
  if (!had) return;
  // 重繪後把焦點放回原控制項；它已停用或消失時，移到解說或主要內容。
  const el = sel && main.querySelector(sel);
  (el && !el.disabled ? el : main.querySelector('.mp-why') || main).focus({ preventScroll: true });
}
function stopRecording() { try { if (recorder?.state === 'recording') recorder.stop(); } catch { /* 已停止 */ } recorder = null; }
function navigate() {
  if (location.hash === '#main') return;
  audio.stop();
  if (ui.audioUrl) URL.revokeObjectURL(ui.audioUrl);
  route = location.hash; stopRecording(); ui = fresh();
  const r = resolve(), st = r.page === 'unit' ? r.state.units[r.id]?.steps || {} : {};
  const redo = location.hash.endsWith('/redo');
  if (st.listen && !(redo && r.step === 'listen')) ui.gist = st.listen.pick;
  if (st.read && !(redo && r.step === 'read')) ui.detail = st.read.pick;
  ui.sayChecks = [...(st.say?.checks || [])]; ui.writeChecks = [...(st.write?.checks || [])];
  render(true);
}
const unmark = () => document.querySelectorAll('.mp-line.now').forEach(l => l.classList.remove('now'));
function note(t) { ui.audioNote = t; const el = $('#mp-audio-status'); if (el) el.textContent = t; else announce(t); }
function play(lines, { track = false, rate = ui.rate } = {}) {
  const at = route;
  unmark();
  const started = audio.play(lines, {
    rate,
    onLine: i => { if (track) document.querySelectorAll('[data-line]').forEach(l => l.classList.toggle('now', Number(l.dataset.line) === i)); },
    onDone: ok => {
      if (at !== route) return;
      unmark();
      if (!ok) { note('聲音沒有播出。可以再按一次，或改用閱讀；如果一直沒有聲音，請在系統設定安裝英文語音。'); return; }
      if (!track) return;
      ui.heard = true; note('播放完畢');
      if ($('.mp-wait')) render();
    }
  });
  if (started && track) note('播放中');
}
const script = r => r.page === 'unit' ? UNIT_BY_ID.get(r.id).text.map(t => t[0]) : gateForm(r.state, r.id, Boolean(ui.result)).listen.text;
const recNote = t => { const el = $('.mp-rec small'); if (el) el.textContent = t; announce(t); };
async function toggleRecord() {
  if (recorder?.state === 'recording') { recorder.stop(); return; }
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { recNote('這個瀏覽器不支援錄音，直接開口說就好。'); return; }
  const at = route;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true }), off = () => stream.getTracks().forEach(t => t.stop());
    if (at !== route) { off(); return; }
    audio.stop();
    const parts = [], rec = new MediaRecorder(stream);
    rec.ondataavailable = e => { if (e.data.size) parts.push(e.data); };
    rec.onstop = () => {
      off();
      if (at !== route) return;
      if (ui.audioUrl) URL.revokeObjectURL(ui.audioUrl);
      ui.recording = false; ui.audioUrl = URL.createObjectURL(new Blob(parts, { type: rec.mimeType }));
      render();
    };
    rec.start(); recorder = rec; ui.recording = true; render();
  } catch { recNote('沒有取得麥克風權限，直接開口說也可以。'); }
}
const gateText = r => ui.draft ?? r.state.gates[r.id]?.draft ?? '';
const actions = {
  start: (v, r) => { flush(); commit(s => { s.stage = v; }); if (r.page === 'home') render(true); else location.hash = '#home'; },
  minutes: v => { if (MINUTES.includes(Number(v))) { commit(s => { s.minutes = Number(v); }); render(); } },
  rate: v => { ui.rate = Number(v); render(); },
  playAll: (_, r) => play(script(r), { track: true }),
  stop: () => { audio.stop(); unmark(); note('已停止'); },
  playLine: (v, r) => play([script(r)[v]]),
  playSound: (v, r) => play(UNIT_BY_ID.get(r.id).sound.lines[v].split(' / '), { rate: 0.85 }),
  playChunk: (v, r) => play([UNIT_BY_ID.get(r.id).chunks[v][0]], { rate: 0.9 }),
  playUpgrade: v => { const b = UNIT_BOOSTERS[v]; if (b) play([b.upgrade.natural], { rate: 0.92 }); },
  playBonus: v => { const b = UNIT_BOOSTERS[v]; if (b) play([b.bonusChunk[0]], { rate: 0.92 }); },
  playL1: v => {
    const [sid, idx] = String(v).split(':');
    const fix = STAGE_CLINICS[sid]?.l1Fixes?.[Number(idx)];
    if (!fix) return;
    audio.play([fix.good], {
      rate: 0.92,
      onDone: ok => {
        const el = $('#mp-clinic-audio');
        if (el) el.textContent = ok ? '' : '聲音沒有播出，請確認系統已安裝英文語音。';
      }
    });
  },
  unitPick: (uid, _, b) => {
    const i = Number(b.dataset.i);
    updateClinic((c, now) => recordUnitCheck(c, uid, i, now));
    render();
    announce(i === 0 ? '答對了' : '已顯示錯因解析');
  },
  clinicPick: (cid, _, b) => {
    const i = Number(b.dataset.i);
    updateClinic((c, now) => recordStageCheck(c, cid, i, now));
    render();
    announce(i === 0 ? '答對了' : '已顯示錯因解析');
  },
  playDict: (_, r) => play([dictationLine(UNIT_BY_ID.get(r.id)).text]),
  dictCheck: (_, r) => {
    const text = $('#mp-dict').value;
    if (!text.trim()) { announce('先打出你聽到的字'); $('#mp-dict').focus(); return; }
    ui.dictText = text; ui.dictDone = true;
    const result = compare(dictationLine(UNIT_BY_ID.get(r.id)).text, text);
    commit((s, now) => saveDictation(s, r.id, result, now));
    render(); $('#mp-dict-out').focus({ preventScroll: true });
  },
  dictAgain: () => { ui.dictText = ''; ui.dictDone = false; render(); $('#mp-dict').focus(); },
  playModel: (_, r) => play([UNIT_BY_ID.get(r.id).say.model]),
  playCard: () => play([cardOf(ui.card).en]),
  textMode: () => { audio.stop(); ui.text = true; render(); },
  zh: v => { ui.zh.add(Number(v)); render(); main.querySelector(`[data-play-line="${v}"]`).focus({ preventScroll: true }); },
  zhAll: (_, r) => { UNIT_BY_ID.get(r.id).text.forEach((_line, i) => ui.zh.add(i)); render(); },
  pick: (v, r, b) => {
    const i = Number(b.dataset.i);
    if (v[0] === 'g' && v !== 'gist') { ui.g[Number(v.slice(1))] = i; render(); return; }
    ui[v] = i;
    commit((s, now) => finishStep(s, r.id, v === 'gist' ? 'listen' : 'read', { pick: i, ok: i === 0, mode: v === 'gist' && !ui.text ? 'audio' : 'text' }, now));
    render(); announce(i === 0 ? '答對了' : '答錯了，正解已標出');
  },
  said: () => { ui.said = true; render(); },
  wrote: () => { flush(); ui.wrote = true; render(); },
  coachGate: () => { flush(); ui.coachGate = true; render(); },
  done: (v, r) => {
    flush();
    const info = v === 'say' ? { checks: three(ui.sayChecks) } : v === 'write' ? { checks: three(ui.writeChecks), words: wordCount($('#mp-draft').value) } : {};
    commit((s, now) => finishStep(s, r.id, v, info, now)); render(); announce('已記錄');
  },
  rec: toggleRecord,
  submitGate: (_, r) => {
    flush(); audio.stop();
    const text = gateText(r);
    const g = gateForm(r.state, r.id);
    if (!gateReady(g, ui, text)) return;
    ui.draft = text;
    ui.result = commit((s, now) => recordGate(s, r.id, { answers: [0, 1, 2, 3].map(i => ui.g[i] === 0), speak: three(ui.gs), write: three(ui.gw), words: wordCount(text), minWords: g.write.min, text, listenMode: ui.text ? 'text' : ui.heard ? 'audio' : 'none' }, now)).result;
    render(); $('#mp-result').scrollIntoView(); $('#mp-result').focus({ preventScroll: true });
  },
  flip: (_, r) => { ui.card = dueCards(r.state)[0]; ui.flip = true; render(); },
  answer: v => { commit((s, now) => answerCard(s, ui.card, v === '1', now)); audio.stop(); ui.card = null; ui.flip = false; ui.audioNote = ''; render(); },
  exTrack: v => { ui.track = v; render(); },
  smpTab: v => { ui.samplerIdx = Number(v); render(); },
  smpPick: (id, _, b) => {
    const item = EXAM_SAMPLERS.find(x => x.id === id);
    const { state: clinic } = readClinic();
    if (!item || ui.smpAns[id] != null || clinic.samplers[id]) return;
    const i = Number(b.dataset.i);
    if (item.select === 2) {
      const cur = ui.smpPend[id] || [];
      ui.smpPend[id] = cur.includes(i) ? cur.filter(x => x !== i) : cur.length < 2 ? [...cur, i] : cur;
      render();
      return;
    }
    ui.smpAns[id] = i;
    updateClinic((c, now) => recordSamplerAnswer(c, id, i, isSamplerCorrect(item, i), now));
    render();
    announce(i === 0 ? '答對了' : '已顯示解說與破題心法');
  },
  smpSubmit: id => {
    const item = EXAM_SAMPLERS.find(x => x.id === id);
    const cur = ui.smpPend[id] || [];
    if (!item || item.select !== 2 || cur.length !== 2) return;
    const sorted = [...cur].sort((a, b) => a - b);
    ui.smpAns[id] = sorted;
    updateClinic((c, now) => recordSamplerAnswer(c, id, sorted, isSamplerCorrect(item, sorted), now));
    render();
    announce(isSamplerCorrect(item, sorted) ? '兩個正解都答對了' : '已顯示六選二解說');
  }
};
main.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b || b.disabled) return;
  const key = Object.keys(actions).find(k => k in b.dataset);
  if (key) actions[key](b.dataset[key], resolve(), b);
});
main.addEventListener('change', e => {
  const resKey = e.target.dataset.resToggle;
  if (resKey) {
    updateClinic(c => toggleResourceDone(c, resKey));
    render();
    return;
  }
  const k = e.target.dataset.check;
  if (!k) return;
  const r = resolve(), list = { say: ui.sayChecks, write: ui.writeChecks, gspeak: ui.gs, gwrite: ui.gw }[k];
  list[Number(e.target.dataset.i)] = e.target.checked;
  if (r.page === 'unit' && r.state.units[r.id]?.steps[k]) commit(s => { s.units[r.id].steps[k].checks = three(list); });
});
function flush() { if (pendingSave) { clearTimeout(timer); const f = pendingSave; pendingSave = null; f(); } }
main.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && e.target.id === 'mp-dict') { e.preventDefault(); $('[data-dict-check]')?.click(); } });
main.addEventListener('input', e => {
  if (e.target.id === 'mp-dict') { ui.dictText = e.target.value; return; }
  if (e.target.id !== 'mp-draft') return;
  const r = resolve(), text = ui.draft = e.target.value;
  $('#mp-count').textContent = wordCount(text);
  $('#mp-saved').textContent = '';
  if (r.page === 'unit') {
    const b = $('[data-wrote]');
    if (b) b.disabled = wordCount(text) < STAGE_BY_ID.get(UNIT_BY_ID.get(r.id).stage).minWords;
    const coach = $('#mp-coach-box');
    if (coach) coach.innerHTML = renderWritingCoach(text, UNIT_BY_ID.get(r.id).stage, esc);
  } else {
    const ok = gateReady(gateForm(r.state, r.id), ui, text);
    $('[data-submit-gate]').disabled = !ok;
    $('#mp-need').hidden = ok;
    const cb = $('[data-coach-gate]');
    if (cb) cb.disabled = wordCount(text) === 0;
    const coach = $('#mp-coach-box');
    if (coach) coach.innerHTML = renderWritingCoach(text, r.id, esc);
  }
  clearTimeout(timer);
  pendingSave = () => { const { saved } = commit(s => (r.page === 'unit' ? saveDraft : saveGateDraft)(s, r.id, text)), el = $('#mp-saved'); if (el) el.textContent = saved ? '草稿已保存' : '無法保存草稿'; };
  timer = setTimeout(flush, 400);
});
main.addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target), { result } = commit((s, now) => addLog(s, f.get('kind'), f.get('amount'), f.get('title'), now));
  if (result) render(true);
  announce(result ? '已記下' : '份量超出範圍。閱讀一次最多 200,000 字，聆聽一次最多 600 分鐘。');
});
addEventListener('hashchange', () => { flush(); navigate(); });
addEventListener('pagehide', () => { flush(); audio.stop(); });
navigate();
