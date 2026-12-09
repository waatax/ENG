import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {existsSync} from 'node:fs';
import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {basename, dirname, join, resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {setTimeout as wait} from 'node:timers/promises';

const chrome = process.env.EQ_CHROME_PATH || [
  'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/chromium', '/usr/bin/google-chrome'
].find(file => existsSync(file));
if (!chrome) throw Error('Set EQ_CHROME_PATH to a local Chromium executable.');
const port = process.env.EQ_SENTENCE_PORT || '49197';
const base = 'http://127.0.0.1:' + port + '/';
const profileRoot = resolve(process.env.EQ_SENTENCE_PROFILE_DIR || tmpdir());
const profile = await mkdtemp(join(profileRoot, 'eq-sentence-browser-'));
const server = spawn(process.execPath, ['scripts/preview_listening.cjs'], {
  env: {...process.env, EQ_PREVIEW_PORT: port}, windowsHide: true, stdio: 'ignore',
});
const browser = spawn(chrome, ['--headless', '--no-sandbox', '--disable-gpu', '--no-first-run',
  ...(process.env.EQ_SENTENCE_INCOGNITO ? ['--incognito'] : []),
  '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank'], {windowsHide: true, stdio: 'ignore'});
const stop = process => {
  if (process.exitCode !== null || process.signalCode) return Promise.resolve();
  return new Promise(done => { process.once('exit', done); process.kill(); });
};
let socket;
const until = async (label, condition) => {
  let last;
  for (let i = 0; i < 80; i++) {
    try { const result = await condition(); if (result) return result; } catch (error) { last = error; }
    await wait(100);
  }
  throw Error(label, {cause: last});
};
try {
  const debug = await until('DevTools port', async () => (await readFile(join(profile, 'DevToolsActivePort'), 'utf8')).split('\n')[0]);
  const tabs = await (await fetch('http://127.0.0.1:' + debug + '/json/list')).json();
  await until('preview server', async () => (await fetch(base + 'sentences/')).ok);
  socket = new WebSocket(tabs.find(tab => tab.type === 'page').webSocketDebuggerUrl);
  await new Promise((done, fail) => {
    socket.addEventListener('open', done, {once: true});
    socket.addEventListener('error', fail, {once: true});
  });
  let serial = 0;
  const pending = new Map();
  const errors = [];
  socket.addEventListener('message', ({data}) => {
    const event = JSON.parse(data);
    if (event.method === 'Runtime.exceptionThrown') errors.push(event.params.exceptionDetails.exception?.description);
    if (!event.id) return;
    const {done, fail} = pending.get(event.id);
    pending.delete(event.id);
    if (event.error) fail(Error(event.error.message));
    else done(event.result);
  });
  const cdp = (method, params = {}) => new Promise((done, fail) => {
    const id = ++serial;
    pending.set(id, {done, fail});
    socket.send(JSON.stringify({id, method, params}));
  });
  const run = async (fn, ...args) => {
    const expression = '(' + fn + ')(...' + JSON.stringify(args) + ')';
    const {result, exceptionDetails} = await cdp('Runtime.evaluate', {expression, returnByValue: true, awaitPromise: true, userGesture: true});
    if (exceptionDetails) throw Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    return result.value;
  };
  const select = selector => until(selector, () => run(value => !!document.querySelector(value), selector));
  const click = async selector => {
    await select(selector);
    await run(value => document.querySelector(value).click(), selector);
  };
  const fill = async (selector, value) => {
    await select(selector);
    await run((selector, value) => {
      const field = document.querySelector(selector);
      field.value = value;
      field.dispatchEvent(new Event('input', {bubbles: true}));
      field.dispatchEvent(new Event('change', {bubbles: true}));
    }, selector, value);
  };
  const has = text => until(text, () => run(text => document.body.innerText.includes(text), text));
  const present = async (fragment, text) => {
    const target = new URL(fragment, base);
    await cdp('Page.navigate', {url: target.href});
    await until(target.href, () => run(url => location.href === url, target.href));
    await has(text);
  };
  const action = (name, value) => '[data-action="' + name + '"]' + (value === undefined ? '' : '[data-value="' + value + '"]');
  const width = async width => {
    await cdp('Emulation.setDeviceMetricsOverride', {width, height: 900, deviceScaleFactor: 1, mobile: false});
    assert.ok(await run(() => document.documentElement.scrollWidth <= innerWidth), 'viewport ' + width + ' has overflow');
  };

  await cdp('Page.enable');
  await cdp('Runtime.enable');
  await present('', '短句練習');
  await click('.home-hero a[href="sentences/"]');
  await has('從一句英文開始');
  await run(() => window.eqSetTheme('light'));
  assert.equal(await run(() => document.documentElement.dataset.theme), 'light');
  await width(320);
  if (process.env.EQ_SENTENCE_SCREENSHOT) {
    const captured = await cdp('Page.captureScreenshot', {format: 'png'});
    await writeFile(process.env.EQ_SENTENCE_SCREENSHOT, Buffer.from(captured.data, 'base64'));
  }
  assert.ok(await run(() => [...document.querySelectorAll('#sf-nav a')].every(link => link.offsetHeight >= 44)));
  await fill('#sf-minutes', '15');
  await until('15-minute plan', () => run(() => JSON.parse(localStorage.eq_sentences_v1).minutes === 15));
  await click('a[href="#session/0"]');
  await has('雙向閃卡');
  await click(action('reveal'));
  assert.equal(await run(() => document.activeElement.id), 'sf-revealed');
  await click(action('rate', '4'));
  await has('回想自評已記下');
  assert.equal(await run(() => JSON.parse(localStorage.eq_sentences_v1).plan.done.length), 1);
  await present('sentences/#core/CORE-001', '核心句型 1');
  await has('Good morning!');
  assert.equal(await run(() => document.querySelectorAll('[data-action="example"]').length), 5);
  await click(action('favorite', 'DAILY-001'));
  await present('sentences/#daily', '生活 300 句');
  await click('input[name="onlySaved"]');
  await has('找到 1 句');
  await click('input[name="onlySaved"]');
  await fill('#sf-search', 'checkout 退房');
  await has('找到 1 句');
  await click('a[href="#daily/DAILY-183"]');
  await has('What time is checkout?');

  await present('sentences/#practice/listen/DAILY-001', '先播放英文，再作答');
  assert.equal(await run(() => document.querySelectorAll('[data-action="choice"]').length), 0);
  // Also exercise real fallback before installing the synthetic API fixture below.
  await click(action('audio-fallback'));
  await click(action('choice', 'DAILY-001'));
  await has('這次是閱讀練習');
  assert.equal(await run(() => !!JSON.parse(localStorage.eq_sentences_v1).records['DAILY-001:reading']), true);
  assert.equal(await run(() => !!JSON.parse(localStorage.eq_sentences_v1).records['DAILY-001:listening']), false);
  const installSpeechFixture = () => {
    Object.defineProperty(window, 'speechSynthesis', {value: {
      getVoices: () => [{lang:'en-US', localService: true}],
      speak: utterance => setTimeout(() => utterance.onend?.(), 10), cancel: () => {},
    }});
    window.SpeechSynthesisUtterance = class {};
    window.SpeechRecognition = class {
      static available = async options => options.processLocally ? 'available' : 'unavailable';
      get processLocally() { return this.local; }
      set processLocally(value) { this.local = value; }
      start() { this.onstart(); setTimeout(() => { this.onresult({results: [[{transcript:'Good morning'}]]}); this.onend(); }, 25); }
      abort() {}
    };
  };
  await cdp('Page.addScriptToEvaluateOnNewDocument', {source: '(' + installSpeechFixture + ')()'});
  await present('sentences/#practice', '技能練習');
  await run(installSpeechFixture);
  // The app captures the synthesis interface on load.
  await cdp('Page.reload');
  await has('技能練習');
  await present('sentences/#practice/listen/DAILY-001', '先播放英文，再作答');
  await click(action('type', 'dictation'));
  await click(action('audio', '.75'));
  await has('已播放，可以開始作答');
  await fill('#sf-answer', 'Good morning');
  await click('#sf-response button[type="submit"]');
  await has('和參考說法相符');
  await present('sentences/#practice/speak/DAILY-001', '開始裝置端辨識');
  await click(action('recognize'));
  await has('裝置辨識結果');
  await click(action('compare-voice'));
  await has('和參考說法相符');
  await present('sentences/#practice/shadow/DAILY-001', '逐段聽');
  await click(action('speed', '.65'));
  await click(action('segment', '0'));
  await present('sentences/#practice/builder/DAILY-001', '單字排序');
  await click(action('tile', '0'));
  await click(action('tile', '1'));
  await click(action('order-check'));
  await has('和參考說法相符');
  await click(action('type', 'cloze'));
  await select('#sf-answer');
  await click(action('type', 'free'));
  await fill('textarea', 'Good afternoon!');
  await click('#sf-free button[type="submit"]');
  await has('檢查語序');
  await present('sentences/#patterns/PATTERN-001', '能力與時間');
  await fill('[data-index="2"]', '2');
  await fill('#sf-answer', 'Can you swim after work?');
  await click('#sf-response button[type="submit"]');
  await has('這個句型組合正確');
  await present('sentences/#conversation/restaurant', '第 1 / 3 輪');
  for (const turn of [1, 2, 3]) {
    await has('第 ' + turn + ' / 3 輪');
    assert.equal(await run(() => document.body.innerText.includes('可用語塊')), turn === 1);
    await click(action('reveal'));
    await click(action('dialog-next'));
  }
  await has('情境練習完成');
  await present('sentences/#stats', '能力表現');
  await has('1 / 8');
  assert.equal(await run(() => document.querySelectorAll('.sf-category').length), 15);
  await width(390);
  await width(768);
  await width(1280);
  await run(() => window.eqSetTheme('dark'));
  assert.equal(await run(() => document.documentElement.dataset.theme), 'dark');
  await width(320);
  assert.ok(await run(() => [...document.querySelectorAll('select,input,textarea,progress')].every(element => element.labels?.length || !!element.getAttribute('aria-label'))));
  await cdp('Input.dispatchKeyEvent', {type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9});
  await cdp('Input.dispatchKeyEvent', {type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9});
  assert.ok(await run(() => document.activeElement !== document.body));
  assert.equal(await run(() => JSON.parse(localStorage.eq_sentences_v1).records['DAILY-001:speaking'].voice[1]), 1);
  await present('fluency/', '短句');
  await click('a[href="../sentences/"]');
  await has('從一句英文開始');
  await present('sentences/#stats', '能力表現');
  try {
    await until('offline shell cached', () => run(async () => !!(await caches.match(location.origin + '/sentences/app.mjs'))));
  } catch (error) {
    const registration = await run(async () => {
      try {
        const worker = await navigator.serviceWorker.register('/sw.js');
        let probe;
        try {
          const cache = await caches.open('qa-probe');
          await cache.add('/sentences/app.mjs');
          probe = await cache.match('/sentences/app.mjs').then(Boolean);
        } catch (error) {
          probe = String(error);
        }
        return {scope: worker.scope, active: worker.active?.state, waiting: worker.waiting?.state, caches: await caches.keys(), probe};
      } catch (error) {
        return String(error);
      }
    });
    throw Error('Offline registration: ' + JSON.stringify(registration), {cause: error});
  }
  await run(() => { window.sentenceOfflineReloadMarker = true; });
  await stop(server);
  await assert.rejects(fetch(base + 'sentences/'));
  await cdp('Page.reload');
  await until('new document loaded from offline shell', () => run(() =>
    window.sentenceOfflineReloadMarker === undefined && !!document.querySelector('main .sf-category')));
  await has('學習紀錄');
  await has('1 / 8');
  assert.equal(await run(() => document.documentElement.dataset.theme), 'dark');
  assert.deepEqual(errors, []);
  console.log('Verified Chromium flows, both theme settings, four widths, keyboard focus, saved progress and offline reload.');
} finally {
  socket?.close();
  await Promise.all([stop(browser), stop(server)]);
  const target = resolve(profile);
  assert.ok(dirname(target) === profileRoot && basename(target).startsWith('eq-sentence-browser-'));
  await rm(target, {recursive: true, force: true, maxRetries: 5}).catch(() => {});
}
