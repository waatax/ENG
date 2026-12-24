// 主線的真實 Chrome 檢查：語音播放、四種寬度、亮暗主題、站內補強連結。
// 用法：node scripts/qa_path.mjs audio|layout|links|shots [截圖資料夾]，四段可平行執行。
// 無頭 Chrome 的網路聲線不會播放，測 audio 時設 EQ_HEADED=1。
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { STAGES } from '../dist/path/stages.mjs';

const chrome = process.env.EQ_CHROME_PATH || ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(existsSync);
const part = process.argv[2] || 'layout', port = 49231 + ['audio', 'layout', 'links', 'shots'].indexOf(part), base = `http://127.0.0.1:${port}/`, shots = part === 'shots' && (process.argv[3] || 'docs/redesign/verification/path20261223');
if (shots) mkdirSync(shots, { recursive: true });
const profile = mkdtempSync(join(tmpdir(), 'eq-path-'));
const server = spawn(process.execPath, ['scripts/preview_listening.cjs'], { env: { ...process.env, EQ_PREVIEW_PORT: port }, stdio: 'ignore', windowsHide: true });
const browser = spawn(chrome, [...(process.env.EQ_HEADED ? ['--window-size=500,700', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-features=CalculateNativeWinOcclusion'] : ['--headless=new']), '--no-first-run', '--mute-audio', '--autoplay-policy=no-user-gesture-required', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore', windowsHide: true });
const problems = [], stop = p => new Promise(r => { if (p.exitCode !== null) r(); else { p.once('exit', r); if (process.platform === 'win32') spawnSync('taskkill', ['/F', '/T', '/PID', p.pid], { stdio: 'ignore', windowsHide: true, timeout: 10000 }); else p.kill(); } });
const until = async (what, f, ms = 15000) => { const end = Date.now() + ms; while (Date.now() < end) { try { const v = await f(); if (v) return v; } catch { /* 再試 */ } await wait(100); } throw Error('等不到：' + what); };
try {
  const dbg = await until('Chrome', () => readFileSync(join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]);
  await until('伺服器', async () => (await fetch(base)).ok);
  const tab = (await (await fetch(`http://127.0.0.1:${dbg}/json/list`)).json()).find(t => t.type === 'page' && t.url === 'about:blank');
  const ws = new WebSocket(tab.webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r));
  let n = 0; const pending = new Map();
  ws.addEventListener('message', ({ data }) => { const m = JSON.parse(data); if (m.id) { pending.get(m.id)?.(m); pending.delete(m.id); } else if (m.method === 'Runtime.exceptionThrown') problems.push('例外：' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text).slice(0, 200)); });
  const send = (method, params = {}) => new Promise(r => { pending.set(++n, r); ws.send(JSON.stringify({ id: n, method, params })); });
  const run = async code => { const r = await send('Runtime.evaluate', { expression: `(async()=>{${code}})()`, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) throw Error(r.result.exceptionDetails.exception?.description); return r.result.result.value; };
  const open = async (url, ready) => { await send('Page.navigate', { url: 'about:blank' }); await send('Page.navigate', { url: base + url }); await until(url, () => run(`return document.readyState==='complete' && (${ready})`)); };
  await send('Page.enable'); await send('Runtime.enable');
  const heading = `[...document.querySelectorAll('h1')].some(h=>h.textContent.trim())`;

  await open('path/', heading);
  await run(`const {emptyPath,finishStep}=await import('/path/state.mjs');const s=emptyPath();s.stage='s5';finishStep(s,'s5-u1','listen',{pick:0,ok:true});finishStep(s,'s5-u1','sound',{});Object.values(s.cards).forEach(c=>c.due=1);localStorage.eq_path_v1=JSON.stringify(s);`);
  if (part === 'audio') {
  await open('path/#unit/s1-u1/listen', heading);
  const voices = await run(`document.querySelector('[data-play-all]').click();await new Promise(r=>setTimeout(r,1700));return speechSynthesis.getVoices().filter(v=>/^en/.test(v.lang)).map(v=>v.name)`);
  console.log('英文聲線：', voices.join('、') || '無');
  // 先單獨試一句，看這個環境的聲線到底會不會播；再看頁面最後停在題目或失敗訊息。
  await open('path/', heading); await wait(500);
  const probe = await run(`const u=new SpeechSynthesisUtterance('Hello there.');u.voice=speechSynthesis.getVoices().find(v=>/^en/.test(v.lang))||null;const t=performance.now(),log=[];await new Promise(r=>{u.onstart=()=>log.push('start '+Math.round(performance.now()-t));u.onend=()=>{log.push('end '+Math.round(performance.now()-t));r()};u.onerror=e=>{log.push('error '+e.error);r()};speechSynthesis.speak(u);setTimeout(r,20000)});speechSynthesis.cancel();return log.join('、')||'二十秒內沒有任何事件'`);
  console.log('單句試播：', probe);
  await open('path/#unit/s1-u1/listen', heading);
  // 播放途中再按一次，舊的那輪不能讓新的一輪誤報失敗。
  await run(`document.querySelector('[data-play-all]').click();await new Promise(r=>setTimeout(r,1500));document.querySelector('[data-play-all]').click()`);
  const began = Date.now();
  const outcome = await until('播放後的題目或失敗訊息', () => run(`return document.querySelector('[data-pick=gist]')?'題目出現':/沒有播出|無法播放|沒有英文|播不出|改用/.test([...document.querySelectorAll('[role=status],[aria-live]')].map(x=>x.textContent).join(''))?'失敗訊息：'+[...document.querySelectorAll('[role=status],[aria-live]')].map(x=>x.textContent.trim()).filter(Boolean).join('／'):''`), 25000);
  console.log('整段播放：', outcome, `${Math.round((Date.now() - began) / 1000)} 秒`);
  if (!/^start.*end/.test(probe) || outcome !== '題目出現') problems.push('語音沒有完整播放');
  }

  const pages = [['', heading], ['#benchmark', heading], ...['', '#exams', '#materials', '#stage/s5', '#unit/s5-u1/listen', '#unit/s5-u1/read', '#unit/s5-u1/sound', '#unit/s5-u1/say', '#unit/s5-u1/write', '#gate/s7', '#recall', '#method'].map(h => ['path/' + h, heading])];
  if (part === 'layout') for (const width of [320, 390, 768, 1280]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 768 });
    for (const [url, ready] of pages) {
      await open(url, ready);
      const r = await run(`const w=document.documentElement.scrollWidth-innerWidth;const small=location.pathname.startsWith('/path')?[...document.querySelectorAll('button,.mp-main nav a,.mp-btn')].filter(b=>b.offsetParent&&b.getBoundingClientRect().height<43).map(b=>b.className):[];return {w,small}`);
      if (r.w > 0) problems.push(`${width}px ${url} 水平溢出 ${r.w}px`);
      if (r.small.length) problems.push(`${width}px ${url} 觸控目標過小：${[...new Set(r.small)]}`);
    }
  }
  const shot = async (name, url, width, theme) => { await send('Emulation.setDeviceMetricsOverride', { width, height: width < 700 ? 844 : 900, deviceScaleFactor: 1, mobile: width < 700 }); await run(`localStorage.eq_reading_theme='${theme}'`); await open(url, heading); await wait(300); writeFileSync(join(shots, name + '.png'), Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).result.data, 'base64')); };
  if (shots) { await shot('home-1280', '', 1280, 'light'); await shot('home-390', '', 390, 'light'); await shot('path-390', 'path/', 390, 'light'); await shot('stage-1280', 'path/#stage/s5', 1280, 'light'); await shot('read-390', 'path/#unit/s5-u1/read', 390, 'dark'); await shot('gate-768', 'path/#gate/s7', 768, 'light'); }

  const links = [...new Set(STAGES.flatMap(s => s.boosts.map(b => b[2])))];
  if (part === 'links') for (const l of links) { try { await open(l, `document.querySelector('h1,h2')&&!/載入中|正在開啟/.test(document.querySelector('main')?.innerText.slice(0,80)||'')`); await wait(250); console.log(l.padEnd(32), await run(`return [...document.querySelectorAll('main h1, main h2, h1')].map(h=>h.textContent.trim()).filter(Boolean)[0]+' | '+location.hash`)); } catch (e) { problems.push(l + ' ' + e.message); } }
  await Promise.race([send('Browser.close'), wait(2000)]);
} catch (e) { problems.push(e.message); } finally {
  await Promise.race([Promise.all([stop(browser), stop(server)]), wait(4000)]);
  try { rmSync(profile, { recursive: true, force: true }); } catch { /* 暫存檔由系統清理 */ }
}
console.log(problems.length ? '問題：\n' + problems.join('\n') : '全部通過');
process.exit(problems.length ? 1 : 0);
