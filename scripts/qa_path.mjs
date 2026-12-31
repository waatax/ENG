// 主線的真實 Chrome 檢查：語音播放、四種寬度、亮暗主題、站內補強連結。
// 用法：node scripts/qa_path.mjs audio|layout|links|shots|flow [截圖資料夾]，各段可平行執行。
// 無頭 Chrome 的網路聲線不會播放，測 audio 時設 EQ_HEADED=1。
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { STAGES } from '../dist/path/stages.mjs';
import { UNIT_LINKS } from '../dist/path/links.mjs';

const chrome = process.env.EQ_CHROME_PATH || ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(existsSync);
const part = process.argv[2] || 'layout', port = 49231 + 10 * Number(process.env.EQ_PART || 0) + ['audio', 'layout', 'links', 'shots', 'flow'].indexOf(part), base = `http://127.0.0.1:${port}/`, shots = part === 'shots' && (process.argv[3] || 'docs/redesign/verification/path20261225');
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

  const pages = [['', heading], ['#benchmark', heading], ...['', '#exams', '#materials', '#stage/s5', '#unit/s5-u1/listen', '#unit/s5-u1/read', '#unit/s5-u1/sound', '#unit/s5-u1/say', '#unit/s5-u1/write', '#unit/s5-u7/write', '#gate/s7', '#unit/s8-u7/read', '#recall', '#method'].map(h => ['path/' + h, heading])];
  if (part === 'layout') for (const width of [320, 390, 768, 1280]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 768 });
    for (const [url, ready] of pages) {
      await open(url, ready);
      const r = await run(`const w=document.documentElement.scrollWidth-innerWidth;const small=location.pathname.startsWith('/path')?[...document.querySelectorAll('button,.mp-main nav a,.mp-btn')].filter(b=>b.offsetParent&&b.getBoundingClientRect().height<43).map(b=>b.className):[];return {w,small}`);
      if (r.w > 0) problems.push(`${width}px ${url} 水平溢出 ${r.w}px`);
      if (r.small.length) problems.push(`${width}px ${url} 觸控目標過小：${[...new Set(r.small)]}`);
    }
  }
  const shot = async (name, url, width, theme, to) => { await send('Emulation.setDeviceMetricsOverride', { width, height: width < 700 ? 844 : 900, deviceScaleFactor: 1, mobile: width < 700 }); await run(`localStorage.eq_reading_theme='${theme}'`); await open(url, heading); await wait(300); if (to) { await run(`document.querySelector('${to}').scrollIntoView({block:'start',behavior:'instant'})`); await wait(200); } writeFileSync(join(shots, name + '.png'), Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).result.data, 'base64')); };
  if (shots) { await shot('home-1280', '', 1280, 'light'); await shot('home-390', '', 390, 'light'); await shot('path-390', 'path/', 390, 'light'); await shot('stage-1280', 'path/#stage/s5', 1280, 'light'); await shot('read-390', 'path/#unit/s5-u1/read', 390, 'dark'); await shot('gate-768', 'path/#gate/s7', 768, 'light'); await shot('map-390', 'path/#materials', 390, 'light'); await shot('exams-1280', 'path/#exams', 1280, 'dark'); await shot('dictation-390', 'path/#unit/s5-u1/listen', 390, 'light', '.mp-dict'); await shot('stage-res-390', 'path/#stage/s3', 390, 'light', '.mp-res-list'); }

  // 實際操作：聽寫、錯題重做、檢核 B 卷、教材地圖勾選。
  if (part === 'flow') {
    const check = async (what, code) => { const v = await run(code); console.log((v === true ? '通過  ' : '失敗  ') + what); if (v !== true) problems.push(`${what}：${JSON.stringify(v)}`); };
    const go = async (hash, f) => { await open('path/' + hash, heading); await wait(200); if (f) await f(); };
    await run(`const {emptyPath,finishStep,recordGate}=await import('/path/state.mjs');const s=emptyPath();s.stage='s1';finishStep(s,'s1-u6','listen',{pick:1,ok:false});recordGate(s,'s2',{answers:[],speak:[],write:[],words:0,minWords:25,text:'My old answer.',listenMode:'none'},Date.now()-2*864e5);localStorage.eq_path_v1=JSON.stringify(s);`);
    await go('#recall'); await check('答錯的題目列在回想頁', `return !!document.querySelector('a[href="#unit/s1-u6/listen/redo"]')`);
    await go('#unit/s1-u6/listen/redo'); await check('重做時不顯示上次答案', `return !document.querySelector('.mp-opt.ok,.mp-opt.no')`);
    await run(`document.querySelector('[data-text-mode]').click()`); await wait(100);
    await run(`[...document.querySelectorAll('[data-pick=gist]')].find(b=>b.textContent.includes('買一頂帽子')).click()`); await wait(150);
    await go('#recall'); await check('答對後從清單移除', `return !document.querySelector('a[href$="/redo"]')`);
    await go('#unit/s1-u6/listen'); await check('聽寫出現且句子未外洩', `return !!document.querySelector('#mp-dict')&&!document.querySelector('main').innerText.includes('ten dollars')`);
    await run(`const i=document.querySelector('#mp-dict');i.focus();i.value='its ten dollar';i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))`); await wait(150);
    await check('按 Enter 核對，只標出漏掉的字', `return [...document.querySelectorAll('.mp-dict-out mark')].map(x=>x.textContent).join()==='dollars.'&&document.activeElement.id==='mp-dict-out'||document.querySelector('.mp-dict')?.innerText`);
    await run(`document.querySelector('[data-dict-again]').click()`); await wait(100);
    await run(`const i=document.querySelector('#mp-dict');i.value='It is ten dollars';i.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('[data-dict-check]').click()`); await wait(150);
    await check('全對，最好成績已保存', `return document.querySelector('.mp-dict').innerText.includes('全部正確')&&JSON.parse(localStorage.eq_path_v1).units['s1-u6'].dict.right===3`);
    await go('#gate/s2'); await check('重考換 B 卷，看得到上次寫的短文，草稿是空的', `const t=document.querySelector('main').textContent;return t.includes('邀請朋友週末')&&t.includes('My old answer.')&&document.querySelector('#mp-draft').value===''`);
    await go('#materials'); await run(`document.querySelector('[data-res-toggle]').click()`); await wait(100);
    await check('教材地圖勾選已保存，56 個單元都在', `return document.querySelector('[data-res-toggle]').checked&&document.querySelectorAll('.mp-map a[href^="#unit/"]').length===56`);
    await go('#unit/s1-u7/write');
    await run(`const ta=document.querySelector('#mp-draft');ta.value='Because it rained, so i very like my blue coat';ta.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('[data-wrote]').click()`); await wait(150);
    await check('即時寫作預檢能抓出中式直譯並在修正後即時消除', `const has=document.querySelector('.mp-coach-list')?.innerText.includes('重複連接詞');const ta=document.querySelector('#mp-draft');ta.value='It is cold today. I really like my blue coat.';ta.dispatchEvent(new Event('input',{bubbles:true}));return has&&!!document.querySelector('.mp-coach-ok')`);
  }
  const links = [...new Set([...STAGES.flatMap(s => s.boosts.map(b => b[2])), ...Object.values(UNIT_LINKS).flat().map(l => l[0])])].filter((_, i) => i % Number(process.env.EQ_OF || 1) === Number(process.env.EQ_PART || 0));
  if (part === 'links') for (const l of links) { try { await open(l, `document.querySelector('h1,h2')&&!/載入中|正在開啟/.test(document.querySelector('main')?.innerText.slice(0,80)||'')`); await wait(250); console.log(l.padEnd(32), await run(`return [...document.querySelectorAll('main h1, main h2, h1')].map(h=>h.textContent.trim()).filter(Boolean)[0]+' | '+location.hash`)); } catch (e) { problems.push(l + ' ' + e.message); } }
  await Promise.race([send('Browser.close'), wait(2000)]);
} catch (e) { problems.push(e.message); } finally {
  await Promise.race([Promise.all([stop(browser), stop(server)]), wait(4000)]);
  try { rmSync(profile, { recursive: true, force: true }); } catch { /* 暫存檔由系統清理 */ }
}
console.log(problems.length ? '問題：\n' + problems.join('\n') : '全部通過');
process.exit(problems.length ? 1 : 0);
