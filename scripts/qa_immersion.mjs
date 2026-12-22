// Real-Chrome CDP end-to-end QA + responsive overflow + screenshot audit for English Quest Immersion Lab.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { setTimeout as wait } from 'node:timers/promises';

const chrome = process.env.EQ_CHROME_PATH || [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/chromium',
  '/usr/bin/google-chrome'
].find(file => existsSync(file));
if (!chrome) throw Error('Set EQ_CHROME_PATH to a local Chromium executable.');

const port = process.env.EQ_IMMERSION_PORT || '49199';
const base = `http://127.0.0.1:${port}/`;
const shotDir = process.env.EQ_IMMERSION_SHOT_DIR ? resolve(process.env.EQ_IMMERSION_SHOT_DIR) : null;
if (shotDir) await mkdir(shotDir, { recursive: true });

const profileRoot = resolve(process.env.EQ_IMMERSION_PROFILE_DIR || tmpdir());
const profile = await mkdtemp(join(profileRoot, 'eq-immersion-qa-'));
const server = spawn(process.execPath, ['scripts/preview_listening.cjs'], {
  env: { ...process.env, EQ_PREVIEW_PORT: port },
  windowsHide: true,
  stdio: 'ignore'
});
const browser = spawn(chrome, [
  '--headless', '--no-sandbox', '--disable-gpu', '--no-first-run',
  '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank'
], { windowsHide: true, stdio: 'ignore' });

const stop = proc => {
  if (proc.exitCode !== null || proc.signalCode) return Promise.resolve();
  return new Promise(done => { proc.once('exit', done); proc.kill(); });
};

let socket;
const until = async (label, cond) => {
  let last;
  for (let i = 0; i < 90; i++) {
    try { const res = await cond(); if (res) return res; } catch (e) { last = e; }
    await wait(100);
  }
  throw Error(`Timed out waiting for: ${label}`, { cause: last });
};

try {
  const debugPort = await until('DevToolsActivePort', async () =>
    (await readFile(join(profile, 'DevToolsActivePort'), 'utf8')).split('\n')[0]
  );
  const tabs = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json();
  await until('preview server ready', async () => (await fetch(base + 'immersion/')).ok);

  socket = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((done, fail) => {
    socket.addEventListener('open', done, { once: true });
    socket.addEventListener('error', fail, { once: true });
  });

  let serial = 0;
  const pending = new Map();
  const exceptions = [];
  const badResponses = [];

  socket.addEventListener('message', ({ data }) => {
    const ev = JSON.parse(data);
    if (ev.method === 'Runtime.exceptionThrown') {
      exceptions.push(ev.params.exceptionDetails.exception?.description || ev.params.exceptionDetails.text);
    }
    if (ev.method === 'Network.responseReceived') {
      const { status, url } = ev.params.response;
      if (status >= 400 && !url.includes('fonts.googleapis.com')) badResponses.push(`${status} ${url}`);
    }
    if (!ev.id) return;
    const entry = pending.get(ev.id);
    if (!entry) return;
    pending.delete(ev.id);
    if (ev.error) entry.fail(Error(ev.error.message));
    else entry.done(ev.result);
  });

  const cdp = (method, params = {}) => new Promise((done, fail) => {
    const id = ++serial;
    pending.set(id, { done, fail });
    socket.send(JSON.stringify({ id, method, params }));
  });

  const run = async (fn, ...args) => {
    const expression = `(${fn})(...${JSON.stringify(args)})`;
    const { result, exceptionDetails } = await cdp('Runtime.evaluate', {
      expression, returnByValue: true, awaitPromise: true, userGesture: true
    });
    if (exceptionDetails) throw Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    return result.value;
  };

  const has = text => until(`text "${text}"`, () => run(t => document.body.innerText.includes(t), text));
  const click = async sel => {
    await until(`selector ${sel}`, () => run(s => !!document.querySelector(s), sel));
    await run(s => document.querySelector(s).click(), sel);
  };
  const fill = async (sel, val) => {
    await until(`selector ${sel}`, () => run(s => !!document.querySelector(s), sel));
    await run((s, v) => {
      const el = document.querySelector(s);
      el.value = v;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    }, sel, val);
  };
  const go = async (path, waitText) => {
    const target = new URL(path, base).href;
    await cdp('Page.navigate', { url: target });
    await has(waitText);
  };
  const viewport = async (w, h = 900) => {
    await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 });
    await wait(120);
    const overflow = await run(() => ({
      scrollW: document.documentElement.scrollWidth,
      innerW: window.innerWidth
    }));
    assert.ok(overflow.scrollW <= overflow.innerW + 1, `Horizontal overflow at ${w}px: scrollWidth=${overflow.scrollW} > innerWidth=${overflow.innerW}`);
  };
  const shot = async name => {
    if (!shotDir) return;
    await wait(150);
    const { data } = await cdp('Page.captureScreenshot', { format: 'png' });
    await writeFile(join(shotDir, `${name}.png`), Buffer.from(data, 'base64'));
  };

  await cdp('Page.enable');
  await cdp('Runtime.enable');
  await cdp('Network.enable');

  // 1. Desktop Homepage check
  await viewport(1280, 900);
  await go('', '美語沉浸（新聞・雜誌・美劇・交心）');
  await run(() => window.eqSetTheme('light'));
  await shot('01-home-desktop-light');

  // Click into Immersion Lab from homepage hero shortcut
  await click('.home-shortcuts a[href="immersion/"]');
  await has('真實美語沉浸實驗室');
  await has('Paul Nation 四股學習平衡儀表板');
  assert.ok(await run(() => !!document.querySelector('.eq-logo')), 'theme.js injected ensō brand logo');
  assert.ok(await run(() => [...document.querySelectorAll('#im-nav a')].every(a => a.offsetHeight >= 44)), 'nav touch targets >= 44px');

  // Switch daily plan 20 -> 35 minutes
  await click('button[data-action="set-plan"][data-min="35"]');
  await has('英美雜誌');
  await shot('02-immersion-today-light');

  // 2. American News flow (Headlinese + Blind gate + Fact/Attribution/Framing + Capture + Retell)
  await go('immersion/#news/news-fed', 'Fed Holds Rates Steady');
  await has('盲聽保護中');
  await click('button[data-key="newsShowPlain"]');
  await has('白話完整還原');
  await click('button[data-action="answer-news"][data-q="0"][data-opt="0"]');
  await has('事實 Fact');
  await click('button[data-action="answer-news"][data-q="1"][data-opt="0"]');
  await click('button[data-action="capture-card"]');
  await has('已收錄回想庫');
  await click('button[data-action="start-retell"]');
  await fill('#im-retell-input', 'The Fed kept rates unchanged while stopping short of promising a summer cut.');
  await click('button[data-action="submit-retell"]');
  await has('主播精煉示範');
  await shot('03-news-decoded');

  // 3. Magazine flow (Rhetorical X-Ray + Lexicon + Quiz + Salon)
  await go('immersion/#magazine/mag-thirdplace', 'The Disappearance of Nowhere in Particular');
  await click('button[data-action="toggle-mag-xray"]');
  await has('敘事開場（Anecdotal Lede）');
  await has('核心命題段（Nut Graf）');
  await run(() => window.scrollTo(0, 0));
  await shot('04-magazine-xray');
  await click('button[data-action="pick-lex"][data-idx="1"]');
  await has('To be sure,');
  await click('button[data-action="answer-mag"][data-q="0"][data-opt="0"]');
  await click('button[data-action="answer-mag"][data-q="1"][data-opt="0"]');
  await fill('#im-salon-input', 'While it is tempting to blame phones, cafe time limits also erode lingering.');
  await click('button[data-action="submit-salon"]');
  await has('沙龍觀點示範');

  // 4. Drama flow (Blind gate -> Unlock -> Jungle & Subtext -> Role-Play -> Shadow)
  await go('immersion/#drama/drama-diner', 'Late-Night Diner After a Rough Pitch');
  await has('Pass 1 · 無字幕盲聽挑戰');
  await click('button[data-action="answer-drama"][data-q="0"][data-opt="0"]');
  await has('Jungle 實際聽感');
  await has('潛台詞解碼');
  await click('button[data-action="answer-drama"][data-q="1"][data-opt="0"]');
  await click('button[data-action="set-role"][data-role="Maya"]');
  await has('扮演 Maya');
  await click('button[data-action="mark-shadow"][data-idx="1"]');
  await has('✓ 已跟讀');
  await run(() => window.scrollTo(0, 340));
  await shot('05-drama-jungle-roleplay');

  // 5. Jungle Dictation flow
  await go('immersion/#jungle', '叢林語音解碼室');
  await fill('#im-jungle-input', 'I am going to grab a quick coffee before we start');
  await run(() => document.querySelector('form[data-action="check-jungle"]').requestSubmit());
  await has('解碼成功');
  await has('Greenhouse 溫室標準寫法');
  await run(() => window.scrollTo(0, 260));
  await shot('06-jungle-dictation');

  // 6. Heart-to-Heart Branching Simulator + 3-Tier Register Shifter
  await go('immersion/#connect/conn-empathy', 'Holding Space for a Friend');
  for (let turn = 0; turn < 3; turn++) {
    await click('button[data-action="pick-sim"][data-choice-id="a"]');
    await has('深度共鳴回應');
    await click('button[data-action="next-sim-turn"]');
  }
  await has('對話結案！最終信任度：100%');
  await fill('#im-free-connect', 'That sounds heavy. Do you want to vent right now or talk through next steps?');
  await click('button[data-action="submit-free-connect"]');
  await has('自然高情商參考說法');
  await shot('07-connect-heart');

  await go('immersion/#connect', '交心對話分支實境');
  await click('button[data-action="connect-tab"][data-tab="registers"]');
  await has('教科書／生硬直譯');
  await has('高情商／交心交流');
  await shot('10-connect-registers');

  // 7. Adaptive Recall Deck flow
  await go('immersion/#recall', '自適應間隔回想庫');
  await click('button[data-action="recall-dir"][data-dir="zh2en"]');
  await click('button[data-action="reveal-recall"]');
  await click('button[data-action="rate-recall"][data-rating="3"]');
  await has('已記錄回想！下次複習安排在 1 天後');

  // 8. Dark Mode & Responsive Mobile (390px + 320px + 768px) checks
  await go('immersion/#today', 'Paul Nation 四股學習平衡儀表板');
  await click('.wa-theme-toggle');
  await until('dark theme applied', () => run(() => document.documentElement.dataset.theme === 'dark'));
  await shot('08-immersion-today-dark');

  await viewport(768, 900);
  await viewport(390, 844);
  await shot('09-immersion-mobile-390-dark');
  await viewport(320, 760);

  // Verify persistence across reload & Mastery Passport reflection on Home
  await viewport(1280, 900);
  await run(() => window.eqSetTheme('light'));
  await go('', '真實美語沉浸實驗室');
  await has('新聞 1/6 · 雜誌 1/5 · 美劇 1/6 · 連音 1/24 · 交心 1/6');

  assert.deepEqual(exceptions, [], `Runtime exceptions: ${exceptions.join('; ')}`);
  assert.deepEqual(badResponses, [], `HTTP >= 400 responses: ${badResponses.join('; ')}`);

  console.log(JSON.stringify({
    ok: true,
    viewportsVerified: [1280, 768, 390, 320],
    themesVerified: ['light', 'dark'],
    flowsVerified: ['home', 'today-plan', 'news', 'magazine-xray', 'drama-jungle-roleplay', 'jungle-dictation', 'connect-branching', 'register-shifter', 'recall-srs', 'passport-sync'],
    exceptions: 0,
    badResponses: 0,
    screenshots: shotDir || 'disabled'
  }, null, 2));
} finally {
  try { socket?.close(); } catch {}
  await stop(browser);
  await stop(server);
  await rm(profile, { recursive: true, force: true }).catch(() => {});
}
