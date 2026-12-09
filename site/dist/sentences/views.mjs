import {BY_ID, CATEGORIES, CORE, CORE_BY_DAILY, DAILY, CONVERSATIONS, listeningChoices, wordTiles} from './catalog.mjs';
import {PATTERNS, buildSentence} from './patterns.mjs';
import {MINUTES, SKILLS, dueTasks, metrics, sentenceProgress} from './state.mjs';

export const MODES = {
  flash: ['雙向閃卡', '先回想，再翻面自評。'],
  listen: ['聽力', '先聽，再選意思或默寫。'],
  speak: ['口說', '從中文提示開口，核對參考說法。'],
  shadow: ['分段跟讀', '聽整句或切段播放，跟上節奏。'],
  builder: ['句型組合', '排序、填空，或換個情境自己造句。'],
  conversation: ['情境對話', '跟著情境開口，逐步少看提示。'],
};

export const escape = text => String(text ?? '').replace(/[&<>"']/g, ch => (
  {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]
));
const lang = text => '<span lang="en">' + escape(text) + '</span>';
const heading = (title, body = '') => '<header><h1 tabindex="-1">' + title + '</h1>' + body + '</header>';
export const button = (label, action, value = '', extra = '') =>
  `<button type="button" data-action="${action}" data-value="${escape(value)}" ${extra}>${label}</button>`;
const link = (label, href, primary = false) => `<a class="sf-button${primary ? ' sf-primary' : ''}" href="${href}">${label}</a>`;
const controls = body => '<div class="sf-controls">' + body + '</div>';
const action = (label, route, text) => `<a class="sf-tile" href="${route}"><strong>${label}</strong><small>${text}</small></a>`;
const grid = body => '<div class="sf-grid">' + body + '</div>';
const panel = body => '<section class="sf-panel">' + body + '</section>';
const summary = pairs => '<dl class="sf-summary">' + pairs.map(([title, value]) =>
  `<div><dt>${title}</dt><dd>${value}</dd></div>`).join('') + '</dl>';
const options = (values, current) => values.map(([value, label]) =>
  `<option value="${escape(value)}"${value === current ? ' selected' : ''}>${escape(label)}</option>`).join('');

export const hrefFor = task => task.mode === 'conversation' ? '#conversation/' + task.id
  : `#practice/${task.mode}/${task.id}${task.skill === 'reading' ? '/reading' : ''}`;
const taskTitle = task => task.mode === 'conversation'
  ? CONVERSATIONS.find(item => item.id === task.id).title : SKILLS[task.skill];

export function today(state, plan) {
  const due = dueTasks(state);
  const todo = plan.tasks.findIndex((_, index) => !plan.done.includes(index));
  const firstLink = todo >= 0 ? link('開始今日練習', '#session/' + todo, true) : link('瀏覽核心句型', '#core', true);
  const hero = `<section class="sf-hero"><h1 tabindex="-1">從一句英文開始</h1>
    <p>先聽或讀懂一句，再試著不看答案說出來。練熟後，換個人、時間或情境把它用出來。</p>
    ${controls(firstLink + (due.length ? link('複習 ' + due.length + ' 項', '#review') : ''))}</section>`;
  const tasks = plan.tasks.map((task, index) => {
    const card = BY_ID.get(task.id);
    const done = plan.done.includes(index) ? '已做 · ' : '';
    return `<li><a href="#session/${index}"><strong>${done}${taskTitle(task)}</strong>${card ? '<small>' + CATEGORIES[Number(card.category) - 1].name + ' · ' + card.id + '</small>' : ''}</a></li>`;
  }).join('');
  const planView = panel(`<h2>今日練習</h2>
    <label for="sf-minutes">每日可用時間</label>
    <select id="sf-minutes" data-change="minutes">${options(MINUTES.map(n => [n, n + ' 分鐘']), state.minutes)}</select>
    <p class="sf-muted">先複習到期的能力，再依表現安排新句。隨時可以換時間。</p>
    <p>今日已做 ${plan.done.length} / ${plan.tasks.length} 項</p>
    ${tasks ? '<ol class="sf-list">' + tasks + '</ol>' : '<p>今天沒有到期的項目，可以選一個情境練習。</p>'}`);
  const intro = panel(`<h2>依你的起點練習</h2><div class="sf-list">
    ${action('核心 30 句型', '#core', '從基本問答與需求開始。')}
    ${action('生活 300 句', '#daily', '搜尋 15 個情境，挑今天用得到的句子。')}
    ${action('句型工坊', '#patterns', '替換動詞、主詞、時間和語氣。')}
    ${action('學習紀錄', '#stats', '查看到期、熟練度和最近練習。')}</div>`);
  return hero + '<div class="sf-columns">' + planView + intro + '</div>';
}

export function review(state) {
  const list = tasks => tasks.map(task =>
    `<li><a href="${hrefFor(task)}"><strong>${taskTitle(task)}</strong><small>${CATEGORIES[Number(BY_ID.get(task.id).category) - 1].name} · ${task.id}</small></a></li>`).join('');
  const due = list(dueTasks(state));
  const errors = list(dueTasks(state, Date.now(), true));
  return heading('到期複習', '<p>先試著回想。答錯或想不起來的任務會優先出現。</p>')
    + (due ? '<ol class="sf-list">' + due + '</ol>' : panel('目前沒有到期的練習。'))
    + (errors ? panel('<h2>想再試的錯題</h2><p>重試會給回饋，到期日照常保留。</p><ol class="sf-list">' + errors + '</ol>') : '');
}

export function coreList(state) {
  const next = CORE.find(item => !sentenceProgress(state, item.id).completed);
  return heading('核心 30 句型', '<p>先學一句，再拆解單字，最後把它換成自己的說法。</p>')
    + (next ? controls(link('繼續下一句', '#core/' + next.id, true)) : '')
    + '<ol class="sf-list">' + CORE.map(item => {
      const progress = sentenceProgress(state, item.id);
      return `<li><a href="#core/${item.id}"><strong>${item.order}. ${escape(item.frame)}</strong><small>${escape(item.zh)}${progress.completed ? ' · 已練習' : ''}</small></a></li>`;
    }).join('') + '</ol>';
}

export function library(filters) {
  return heading('生活 300 句', '<p>依情境、難度或關鍵字找句子，也能只看收藏。</p>') + `<form class="sf-panel" id="sf-filters" role="search">
    <div class="sf-grid sf-filters">
      <label for="sf-search">搜尋教材<input id="sf-search" type="search" name="query" value="${escape(filters.query)}" placeholder="例如 退房、checkout"></label>
      <label for="sf-category">情境<select id="sf-category" name="category">${options([['', '所有情境'], ...CATEGORIES.map(item => [item.id, item.name])], filters.category)}</select></label>
      <label for="sf-level">難度<select id="sf-level" name="level">${options([['', '所有難度'], ['A1', 'A1 基礎'], ['A2', 'A2 延伸']], filters.level)}</select></label>
    </div><label class="sf-check"><input name="onlySaved" type="checkbox"${filters.onlySaved ? ' checked' : ''}>只看收藏</label>
    </form><div id="sf-results"></div>`;
}

export function libraryResults(items, state, page = 1) {
  const visible = items.slice(0, page * 20);
  return `<p role="status">找到 ${items.length} 句，顯示 ${visible.length} 句</p><ul class="sf-list">${visible.map(item =>
    `<li><a href="#daily/${item.id}"><strong>${lang(item.en)}</strong><small>${escape(item.zh)} · ${item.level}${state.favorites.includes(item.id) ? ' · 已收藏' : ''}</small></a></li>`).join('')}</ul>`
    + controls((items.length > visible.length ? button('再顯示 20 句', 'more') : '')
      + (items.length ? link('複習這組句子', '#practice/flash/' + items[0].id + '/filtered', true) : ''));
}

export const audioControls = (includeSlow = true) =>
  controls(button('播放英文', 'audio', '1') + (includeSlow ? button('慢速播放', 'audio', '.75') : ''));

export function lesson(card, state) {
  const core = !!card.dailyId;
  const coreLink = CORE_BY_DAILY.get(card.id);
  const dailyId = card.dailyId ?? card.id;
  const saved = state.favorites.includes(dailyId);
  const next = (core ? CORE : DAILY)[card.order];
  const drills = Object.entries(MODES).filter(([mode]) => mode !== 'conversation')
    .map(([mode, [label]]) => link(label, `#practice/${mode}/${card.id}`, mode === 'flash')).join('');
  return `<div class="sf-workspace">
    ${heading(core ? '核心句型 ' + card.order : '生活短句', `<div class="sf-meta">${escape(card.id)} · ${CATEGORIES[Number(card.category) - 1].name} · ${card.level}</div>`)}
    ${panel(`<p class="sf-sentence">${lang(card.en)}</p><p>${escape(card.zh)}</p>${audioControls()}
      ${controls(button('收藏這句', 'favorite', dailyId, `aria-pressed="${saved}"`) + (next ? link('下一句', `#${core ? 'core' : 'daily'}/${next.id}`) : ''))}
      <p class="sf-muted">使用裝置的英文合成語音。若沒有可用語音，可讀句子、依片語分段，或到裝置設定啟用英文語音。</p>`)}
    ${panel(`<h2>單字與文法</h2>
      <dl class="sf-breakdown">${card.chunks.map(([word, zh]) => `<div><dt>${lang(word)}</dt><dd>${escape(zh)}</dd></div>`).join('')}</dl>
      <p>${escape(card.usage)}</p>
      ${core ? `<p><strong>${escape(card.frame)}</strong>　${escape(card.grammar)}</p><p>發音提示　${escape(card.ipa)}</p>` : ''}
      ${card.formal ? `<p>較正式的說法　${lang(card.formal)}</p>` : ''}
      ${card.informal ? `<p>較口語的說法　${lang(card.informal)}</p>` : ''}
      ${core ? `<p><a href="#daily/${dailyId}">查看相同句子的生活教材</a></p>` : coreLink ? `<p><a href="#core/${coreLink.id}">查看相關核心句型和延伸例句</a></p>` : ''}`)}
    ${core ? panel(`<h2>換個說法</h2><ol class="sf-list">${card.examples.map(([en, zh], index) =>
      `<li><strong>${lang(en)}</strong><small>${escape(zh)}</small>${controls(button('播放例句 ' + (index + 1), 'example', index))}</li>`).join('')}</ol>`) : ''}
    ${panel('<h2>練習這一句</h2>' + controls(drills))}
    </div>`;
}

export function practiceHub(state) {
  const due = dueTasks(state);
  return heading('技能練習', '<p>選一種能力練習。也可從教材頁選一句再開始。</p>')
    + controls(link(due.length ? '查看 ' + due.length + ' 項到期練習' : '查看複習和錯題', '#review', !!due.length))
    + grid(Object.entries(MODES).map(([mode, [title, text]]) => {
      const match = due.find(task => task.mode === mode);
      const route = mode === 'conversation' ? '#conversation' : match ? hrefFor(match) : '#practice/' + mode + '/CORE-001';
      return action(title, route, text);
    }).join(''));
}

const RATINGS = [[1, '想不起來'], [3, '有點卡'], [4, '想得起來'], [5, '很順']];
const rate = () => `<div><p>翻面前，你記得多少？</p>${controls(RATINGS.map(([score, label]) => button(label, 'rate', score)).join(''))}</div>`;
const fields = (label, value, name = 'answer') => `<label>${label}<input id="sf-answer" name="${name}" lang="en" autocomplete="off" autocapitalize="none" spellcheck="false" required value="${escape(value)}"></label>`;
const input = (label, value, submit = '核對答案') =>
  `<form id="sf-response">${fields(label, value)}${controls(`<button class="sf-primary" type="submit">${submit}</button>`)}</form>`;

function feedback(card, result) {
  return `<div class="sf-reveal" id="sf-feedback" tabindex="-1"><p><strong>${escape(result.message)}</strong></p>
    ${result.input ? `<p>你的作答　${/\p{Script=Han}/u.test(result.input) ? escape(result.input) : lang(result.input)}</p>` : ''}
    <p>參考英文　${lang(result.model ?? card.en)}</p>${result.zh ?? card.zh ? '<p>' + escape(result.zh ?? card.zh) + '</p>' : ''}
    <p>${escape(card.usage)}</p></div>`;
}

export function chunksForSpeech(text) {
  return text.split(/(?<=[,;.!?])\s+/u).flatMap(part => {
    const words = part.split(/\s+/u);
    return words.length < 6 ? [part] : [words.slice(0, Math.ceil(words.length / 2)).join(' '), words.slice(Math.ceil(words.length / 2)).join(' ')];
  });
}

const toggle = (array, action, current) => controls(array.map(([value, label]) =>
  button(label, action, value, `aria-pressed="${value === current}"`)).join(''));

function modeContent(mode, card, state) {
  const {type, text, shown, result, speed, arranged, heard, fallback, speechMessage, recognizing, transcript} = state;
  const status = speechMessage ? '<p id="sf-media-status">' + escape(speechMessage) + '</p>' : '';
  if (mode === 'flash') {
    return toggle([['translation','中 → 英'],['reading','英 → 中']], 'type', type)
      + `<p class="sf-sentence">${type === 'reading' ? lang(card.en) : escape(card.zh)}</p>`
      + (shown ? `<div class="sf-reveal" id="sf-revealed" tabindex="-1">${type === 'reading' ? escape(card.zh) : lang(card.en)}</div>`
        + audioControls() + (result ? feedback(card, result) : rate())
        : controls(button('翻面核對', 'reveal', '', 'class="sf-primary"'))
          + (type === 'translation' ? '<details id="sf-write"><summary>也可以輸入英文比對</summary>' + input('寫下你想起的英文', text) + '</details>' : ''));
  }
  if (mode === 'listen') {
    const play = audioControls();
    const switcher = fallback ? '' : toggle([['choice', '選擇意思'], ['dictation','聽寫']], 'type', type);
    if (result) return switcher + play + feedback(card, result);
    let exercise = '<p>先播放英文，再作答。</p>' + controls(button('改做閱讀理解', 'audio-fallback'));
    if (heard || fallback) {
      exercise = fallback ? `<p class="sf-sentence">${lang(card.en)}</p>` : '';
      exercise += !fallback && type === 'dictation' ? input('寫下你聽到的英文', text)
        : '<ul class="sf-list" aria-label="選擇正確意思">' + listeningChoices(card).map(item =>
          `<li>${button(escape(item.zh), 'choice', item.id)}</li>`).join('') + '</ul>';
    }
    return switcher + play + status + exercise;
  }
  if (mode === 'speak') {
    const guide = '<p>先對著裝置或自己開口。若無法使用裝置端辨識，可直接開口後查看示範。</p>';
    const options = controls(button(recognizing ? '停止辨識' : '開始裝置端辨識', 'recognize')
      + button('我說過了，顯示示範', 'reveal'));
    const identified = transcript ? `<p>裝置辨識結果　${lang(transcript)}</p>` : '';
    const compare = transcript && !result && !shown ? controls(button('比對辨識文字', 'compare-voice', '', 'class="sf-primary"')) : '';
    return `<p class="sf-sentence">${escape(card.zh)}</p>${guide}${status}${identified}${compare}`
      + (result ? feedback(card, result) + audioControls()
        : shown ? `<div id="sf-revealed" tabindex="-1" class="sf-reveal">${lang(card.en)}</div>` + audioControls() + rate() : options)
      + '<p class="sf-muted">辨識文字僅用於比對說法。口說可另外自評。</p>';
  }
  if (mode === 'shadow') {
    return `<p class="sf-sentence">${lang(card.en)}</p><p>${escape(card.zh)}</p>`
      + toggle([['.65','0.65×'],['.8','0.8×'],['1','1×'],['1.15','1.15×']], 'speed', speed)
      + controls(button('播放整句', 'audio', speed, 'class="sf-primary"') + button('停止播放', 'audio-stop'))
      + '<p>逐段聽，再跟讀整句。可多次重播。</p><ol class="sf-list">'
      + chunksForSpeech(card.en).map((part, i) => `<li>${button(lang(part), 'segment', i)}</li>`).join('') + '</ol>'
      + status + (result ? feedback(card, result)
        : controls([1, 3, 5].map((grade, i) => button(['還不順','能跟上','能順利跟讀'][i], 'rate', grade)).join('')));
  }
  const choices = toggle([['order','單字排序'],['cloze','填空'],['free','自由造句']], 'type', type);
  if (result) return choices + feedback(card, result);
  if (type === 'free') {
    return choices + `<p>試著換一個人、地點或時間，表達相近的意思。</p><p>${escape(card.zh)}</p>`
      + (shown ? feedback(card, {message: '檢查語序、動詞和意思，再自評。', input: text}) + rate()
        : `<form id="sf-free"><label>寫下你的英文句子<textarea lang="en" name="answer" required>${escape(text)}</textarea></label>
          ${controls('<button class="sf-primary" type="submit">看示範並自評</button>')}</form>`);
  }
  if (type === 'cloze') {
    const words = card.en.split(/\s+/u);
    const missing = Math.min(words.length - 1, Math.floor(words.length / 2));
    words[missing] = '＿＿';
    return choices + `<p>${escape(card.zh)}</p><p class="sf-sentence">${lang(words.join(' '))}</p>` + input('填入缺少的英文', text);
  }
  return choices + `<p>${escape(card.zh)}</p><div class="sf-reveal"><p id="sf-assembled">${arranged.length ? lang(arranged.map(index => wordTiles(card.en).find(token => token.index === index).word).join(' ')) : '點選下方單字組成句子。'}</p>`
    + controls(button('移除最後一字', 'undo', '', arranged.length ? '' : 'disabled')) + '</div>'
    + `<div class="sf-tiles" aria-label="可選單字">${wordTiles(card.en).map(({word, index}) =>
      button(lang(word), 'tile', index, arranged.includes(index) ? 'disabled' : '')).join('')}</div>`
    + controls(button('核對語序', 'order-check', '', 'class="sf-primary"' + (arranged.length ? '' : ' disabled')));
}

export function drill(mode, card, view, suffix) {
  return `<div class="sf-workspace">
    ${heading(MODES[mode][0], `<p class="sf-meta">${card.id} · ${CATEGORIES[Number(card.category) - 1].name}</p>`)}
    ${panel(modeContent(mode, card, view))}
    ${suffix}</div>`;
}

export function patternList() {
  return heading('句型工坊', '<p>替換詞語、時間或語氣。選好提示後自己先說或寫，再和示範比對。</p>')
    + grid(PATTERNS.map(item => action(item.title, '#patterns/' + item.id, item.note)).join(''));
}

export function patternLab(pattern, view) {
  const [first, second, form] = view.selection;
  const model = buildSentence(pattern, first, second, form);
  const prompt = '<p>' + escape(pattern.forms[form][0]) + '　' + escape(pattern.slots[0][first][1])
    + ' · ' + escape(pattern.slots[1][second][1]) + '</p>';
  const select = (label, values, index) => `<label>${label}<select data-change="pattern" data-index="${index}">
    ${options(values.map((value, i) => [i, value[0]]), view.selection[index])}</select></label>`;
  return `<div class="sf-workspace">${heading(escape(pattern.title), '<p>' + escape(pattern.note) + '</p>')}
    ${panel(grid(select('換第一個語塊', pattern.slots[0], 0) + select('換第二個語塊', pattern.slots[1], 1) + select('改變說法', pattern.forms, 2))
      + prompt + (view.result ? feedback({en: model, zh: '', usage: pattern.note}, view.result) + audioControls()
        : input('先組成一句英文', view.text, '比對這個句型') + controls(button('顯示參考句', 'pattern-example')))
      + controls(button('再練一組', 'pattern-next') + link('回核心句型', '#core/' + pattern.core)))}</div>`;
}

export function conversations(state) {
  return heading('情境對話', '<p>每個情境有三輪。第一輪提供關鍵字，後面只保留情境目標，讓你自己接話。</p>')
    + grid(CONVERSATIONS.map(scene => action(scene.title, '#conversation/' + scene.id,
      scene.setup + (state.dialogues[scene.id] ? '　已練習' : ''))).join(''));
}

export function dialogue(scene, view, suffix) {
  const turn = scene.turns[view.turn];
  const body = view.completed
    ? '<div class="sf-reveal"><h2>情境練習完成</h2><p>回想剛才最卡的一輪，換一個詞再說一次。</p></div>'
      + controls(button('重練此情境', 'dialog-retry') + link('選其他情境', '#conversation'))
    : `<p class="sf-meta">第 ${view.turn + 1} / ${scene.turns.length} 輪</p><p class="sf-sentence">${lang(turn.line)}</p>
      ${controls(button('播放對方的話', 'dialog-audio'))}<p>${escape(turn.goal)}</p>
      ${turn.hint && !view.shown ? `<p class="sf-muted">可用語塊　${lang(turn.card.chunks[0][0])}</p>` : ''}
      ${view.shown ? feedback(turn.card, {input: view.text, message: '確認你的回答有沒有達成這一輪的目的。'}) + audioControls()
        + controls(button('重新回答', 'dialog-retry') + button('繼續對話', 'dialog-next', '', 'class="sf-primary"'))
        : `<form id="sf-dialog"><label>寫下你的回答<textarea lang="en" name="answer" required>${escape(view.text)}</textarea></label>
          ${controls('<button type="submit">核對示範</button>' + button('我已開口，看看示範', 'reveal'))}</form>`}
      ${view.speechMessage ? '<p>' + escape(view.speechMessage) + '</p>' : ''}`;
  return `<div class="sf-workspace">${heading(escape(scene.title), '<p>' + escape(scene.setup) + '</p>')}${panel(body)}${view.completed ? suffix : ''}</div>`;
}

export function stats(state) {
  const daily = metrics(state, DAILY);
  const core = metrics(state, CORE);
  const pct = ([correct, total]) => total ? `${Math.round(correct / total * 100)}%（${correct}/${total}）` : '尚無作答';
  const progress = (title, activity, maximum) => `<h3>${title}</h3><p>已完成 ${activity.completed} / ${maximum} · 熟練 ${activity.mastered}
    · 尚未熟練 ${maximum - activity.mastered}</p><progress aria-label="${title}完成度" value="${activity.completed}" max="${maximum}"></progress>`;
  const peak = Math.max(1, ...daily.trend.map(day => day.attempts));
  const seven = daily.trend.slice(-7);
  const total = days => days.reduce((sum, day) => sum + day.attempts, 0);
  const recommend = daily.due ? link('複習到期教材', '#review', true)
    : daily.weakness ? link('練習 ' + SKILLS[daily.weakness], hrefFor({
      mode: {reading:'flash', listening:'listen', translation:'flash', speaking:'speak', application:'builder'}[daily.weakness],
      id: CORE.find(item => !state.records[item.id + ':' + daily.weakness])?.id ?? CORE[0].id, skill: daily.weakness,
    }), true) : link('開始今日練習', '#today', true);
  return heading('學習紀錄')
    + panel(`<h2>教材進度</h2>${progress('核心 30', core, 30)}${progress('生活 300', daily, 300)}
      <p class="sf-muted">完成指做過一項回想練習。熟練指至少兩項能力都曾隔天回想成功，目前尚未到期。</p>
      ${summary([['今日到期', daily.due + ' 項'], ['累積練習', (state.totalSeconds / 60).toFixed(1) + ' 分鐘'],
        ['連續練習', daily.streak + ' 天'], ['經驗值', state.xp + ' XP'], ['等級', 1 + Math.floor(state.xp / 30)]])}`)
    + panel(`<h2>能力表現</h2>${summary([['聽力答對率', pct(daily.listening)], ['中譯英答對率', pct(daily.translation)],
      ['口說辨識比對', pct(daily.speaking)], ['口說自評', pct(daily.speakingSelf)], ['已完成對話', Object.keys(state.dialogues).length + ' / 8']])}
      <p>${daily.weakness ? '目前可多練習' + SKILLS[daily.weakness] + '。' : '多做幾次到期複習，就能找出較容易卡住的能力。'}</p>${controls(recommend)}`)
    + panel(`<h2>最近的練習</h2><p>7 天 ${total(seven)} 項 · 30 天 ${total(daily.trend)} 項</p>
      <ol class="sf-trend" aria-label="最近七天練習數量">${seven.map(day => `<li>
        <span class="sf-bar" aria-hidden="true" style="height:${day.attempts / peak * 100}%"></span><strong>${day.attempts}</strong><time datetime="${day.date}">${day.date.slice(5)}</time></li>`).join('')}</ol>
      <details><summary>最近 30 天明細</summary><ul class="sf-list">${[...daily.trend].reverse().map(day => `<li>${day.date} · ${day.attempts} 項 · ${Math.round(day.seconds / 60)} 分鐘</li>`).join('')}</ul></details>`)
    + panel(`<h2>情境熟練度</h2>${CATEGORIES.map(category => {
      const mastered = DAILY.filter(item => item.category === category.id && sentenceProgress(state, item.id).mastered).length;
      return `<div class="sf-category"><span>${category.name}</span><progress aria-label="${category.name}熟練度" value="${mastered}" max="20"></progress><span>${mastered}/20</span></div>`;
    }).join('')}`);
}
