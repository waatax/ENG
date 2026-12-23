// 裝置語音朗讀：不同說話者盡量用不同聲線。只有一種聲線時改用音高區分。
export const splitSpeaker = line => {
  const i = line.indexOf('|');
  return i > 0 ? { who: line.slice(0, i), text: line.slice(i + 1) } : { who: '', text: line };
};
export const forSpeech = s => s.replace(/[“”]/g, '').replace(/[↗↘→]/g, '').replace(/（[^）]*）/g, '').replace(/…/g, ',').replace(/\s*\/\/?\s*/g, ', ')
  .replace(/\b([A-Z]{3,})\b/g, m => m.toLowerCase()).replace(/\b([a-z]*[A-Z]{2,}[a-z]*|[A-Z]+[a-z]*[A-Z]+[a-z]*)\b/g, m => m.toLowerCase()).replace(/\s+/g, ' ').trim();
export function createAudio(env = globalThis) {
  const synth = env.speechSynthesis;
  synth?.getVoices?.(); // 先觸發載入，Chrome 第一次會回傳空清單
  let token = 0;
  const voices = () => {
    const all = (synth?.getVoices?.() || []).filter(v => /^en([-_]|$)/i.test(v.lang));
    // 本機聲線離線可用也較穩定，其次才是網路聲線；同類中美式優先。
    const rank = v => (v.localService === false ? 2 : 0) + (/US/i.test(v.lang) ? 0 : 1);
    return all.sort((a, b) => rank(a) - rank(b));
  };
  const ready = () => Boolean(voices().length && env.SpeechSynthesisUtterance);
  let watch = 0;
  function stop() { token++; clearTimeout(watch); try { synth?.cancel?.(); } catch { /* 沒有語音 */ } }
  function play(lines, options = {}) {
    stop();
    if (ready() || !synth?.addEventListener || !env.SpeechSynthesisUtterance) return run(lines, options);
    const mine = token;
    let timer = 0;
    const go = () => { clearTimeout(timer); synth.removeEventListener('voiceschanged', go); if (mine === token) run(lines, options); };
    synth.addEventListener('voiceschanged', go);
    timer = setTimeout(go, 1500);
    return true;
  }
  function run(lines, { rate = 1, onLine = () => {}, onDone = () => {} } = {}) {
    const mine = token, list = voices();
    if (!ready()) { onDone(false); return false; }
    const cast = [...new Set(lines.map(l => splitSpeaker(l).who))];
    let i = 0;
    const next = () => {
      if (mine !== token) return;
      if (i >= lines.length) { onDone(true); return; }
      const { who, text } = splitSpeaker(lines[i]), k = Math.max(0, cast.indexOf(who));
      const u = new env.SpeechSynthesisUtterance(forSpeech(text));
      u.voice = list[k % Math.min(2, list.length)];
      u.lang = u.voice.lang; u.rate = rate;
      if (list.length < 2 && k) u.pitch = 1.25;
      onLine(i); i++;
      // 有些網路聲線不會回報事件：遲遲沒開始視為失敗，開始後沒有結束則接著播下一句。
      const once = f => { let used = false; return () => { if (used || mine !== token) return; used = true; clearTimeout(watch); f(); }; };
      const end = once(next), fail = once(() => { stop(); onDone(false); });
      watch = setTimeout(fail, 15000);
      u.onstart = () => { if (mine !== token) return; clearTimeout(watch); watch = setTimeout(end, 5000 + text.length * 130 / rate); };
      u.onend = end;
      u.onerror = fail;
      synth.speak(u);
    };
    next();
    return true;
  }
  return { ready, play, stop };
}
