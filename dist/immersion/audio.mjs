// Natural US English audio engine: multi-speaker drama playback, Greenhouse vs. Jungle cadence,
// role-play muted cue beats, and graceful local SpeechRecognition support.
export function createImmersionAudio(env = globalThis) {
  const synth = env.speechSynthesis;
  let token = 0;
  let activeTimer = null;
  let recognizer = null;

  function pickVoice() {
    const voices = synth?.getVoices?.() || [];
    if (!voices.length) return null;
    const localUs = voices.find(v => v.localService && /^en[-_]US$/i.test(v.lang));
    if (localUs) return localUs;
    const anyUs = voices.find(v => /^en[-_]US$/i.test(v.lang));
    if (anyUs) return anyUs;
    const localEn = voices.find(v => v.localService && /^en(?:-|_| |$)/i.test(v.lang));
    if (localEn) return localEn;
    return voices.find(v => /^en(?:-|_| |$)/i.test(v.lang)) || null;
  }

  function hasVoice() {
    return Boolean(synth && typeof env.SpeechSynthesisUtterance === 'function' && pickVoice());
  }

  function stop() {
    token += 1;
    if (activeTimer) { clearTimeout(activeTimer); activeTimer = null; }
    try { synth?.cancel?.(); } catch {}
  }

  function speak(text, { rate = 1.0, pitch = 1.0 } = {}, onDone = () => {}) {
    stop();
    const myToken = token;
    const voice = pickVoice();
    if (!voice || typeof env.SpeechSynthesisUtterance !== 'function') {
      onDone(false);
      return false;
    }
    const utt = new env.SpeechSynthesisUtterance(String(text || ''));
    utt.voice = voice;
    utt.lang = voice.lang || 'en-US';
    utt.rate = Math.min(1.45, Math.max(0.6, Number(rate) || 1.0));
    utt.pitch = Math.min(1.4, Math.max(0.7, Number(pitch) || 1.0));
    const finish = ok => {
      if (myToken !== token) return;
      onDone(ok);
    };
    utt.onend = () => finish(true);
    utt.onerror = () => finish(false);
    try {
      synth.speak(utt);
      return true;
    } catch {
      finish(false);
      return false;
    }
  }

  // Play multi-sentence broadcast or multi-character drama script with optional Role-Play mute beats.
  function playSequence(segments, { speed = 1.0, muteSpeaker = null, onSegment = () => {}, onComplete = () => {} } = {}) {
    stop();
    const myToken = token;
    const voice = pickVoice();
    if (!voice || typeof env.SpeechSynthesisUtterance !== 'function' || !Array.isArray(segments) || !segments.length) {
      onComplete(false);
      return false;
    }

    let idx = 0;
    function next() {
      if (myToken !== token) return;
      if (idx >= segments.length) {
        onComplete(true);
        return;
      }
      const seg = segments[idx];
      const currentIdx = idx;
      idx += 1;
      const muted = Boolean(muteSpeaker && seg.speaker === muteSpeaker);
      onSegment(currentIdx, { muted, speaker: seg.speaker || '' });

      if (muted) {
        const words = String(seg.text || '').split(/\s+/).filter(Boolean).length;
        const beatMs = Math.min(6200, Math.max(2200, Math.round((words / 2.2) * 1000 / speed)));
        activeTimer = setTimeout(() => {
          activeTimer = null;
          next();
        }, beatMs);
        return;
      }

      const utt = new env.SpeechSynthesisUtterance(String(seg.text || ''));
      utt.voice = voice;
      utt.lang = voice.lang || 'en-US';
      utt.rate = Math.min(1.45, Math.max(0.6, (seg.rate || 1.0) * speed));
      utt.pitch = Math.min(1.4, Math.max(0.7, seg.pitch || 1.0));
      utt.onend = () => {
        if (myToken !== token) return;
        activeTimer = setTimeout(() => { activeTimer = null; next(); }, 220);
      };
      utt.onerror = () => {
        if (myToken !== token) return;
        onComplete(false);
      };
      try {
        synth.speak(utt);
      } catch {
        onComplete(false);
      }
    }

    next();
    return true;
  }

  function stopRecognition() {
    const cur = recognizer;
    recognizer = null;
    try { cur?.abort?.(); } catch {}
  }

  function startRecognition({ onStart = () => {}, onResult = () => {}, onEnd = () => {} } = {}) {
    stopRecognition();
    const Rec = env.SpeechRecognition || env.webkitSpeechRecognition;
    if (typeof Rec !== 'function') {
      onEnd('此瀏覽器未啟用英語語音辨識，可直接開口練習後自行核對示範句。');
      return false;
    }
    try {
      const rec = new Rec();
      recognizer = rec;
      rec.lang = 'en-US';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.onstart = () => { if (recognizer === rec) onStart(); };
      rec.onresult = event => {
        if (recognizer !== rec) return;
        const transcript = event?.results?.[0]?.[0]?.transcript || '';
        onResult(transcript);
      };
      rec.onerror = () => {
        if (recognizer !== rec) return;
        recognizer = null;
        onEnd('未能取得麥克風語音辨識，你可以直接開口說出並核對下方自評要點。');
      };
      rec.onend = () => {
        if (recognizer !== rec) return;
        recognizer = null;
        onEnd('');
      };
      rec.start();
      return true;
    } catch {
      recognizer = null;
      onEnd('無法啟動語音辨識，可直接開口練習後核對示範。');
      return false;
    }
  }

  return { hasVoice, pickVoice, speak, stop, playSequence, startRecognition, stopRecognition };
}
