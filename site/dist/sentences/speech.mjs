import {LANGUAGE} from './catalog.mjs';

export function createSpeech(environment = globalThis) {
  const synth = environment.speechSynthesis;
  let utterance;
  let recognition;
  let token = 0;
  function stop() {
    if (utterance) {
      utterance.onend = utterance.onerror = null;
      synth.cancel();
      utterance = undefined;
    }
  }
  function speak(text, rate, finish = () => {}) {
    stop();
    const voices = synth?.getVoices().filter(voice => voice.localService && /^en(?:-|$)/i.test(voice.lang));
    const voice = voices?.find(item => item.lang.toLowerCase() === LANGUAGE.toLowerCase()) ?? voices?.[0];
    if (!voice || typeof environment.SpeechSynthesisUtterance !== 'function') {
      finish(false);
      return false;
    }
    const current = new environment.SpeechSynthesisUtterance(text);
    utterance = current;
    current.lang = voice.lang;
    current.voice = voice;
    current.rate = rate;
    const end = success => {
      if (utterance !== current) return;
      utterance = undefined;
      finish(success);
    };
    current.onend = () => end(true);
    current.onerror = () => end(false);
    try { synth.speak(current); } catch { end(false); return false; }
    return true;
  }
  async function recognize({started, text, ended}) {
    const Recognition = environment.SpeechRecognition ?? environment.webkitSpeechRecognition;
    const unavailable = '目前沒有可用的裝置端英文辨識。可以先開口，再和示範自評。';
    const request = ++token;
    if (typeof Recognition?.available !== 'function' || !('processLocally' in Recognition.prototype)) {
      ended(unavailable);
      return;
    }
    try {
      const result = await Recognition.available({langs: [LANGUAGE], processLocally: true});
      if (request !== token) return;
      if (result !== 'available') { ended(unavailable); return; }
      const session = new Recognition();
      recognition = session;
      session.processLocally = true;
      session.lang = LANGUAGE;
      session.interimResults = false;
      session.maxAlternatives = 1;
      session.onstart = () => { if (recognition === session) started(); };
      session.onresult = event => {
        if (recognition === session) text(event.results[0][0].transcript);
      };
      const complete = message => {
        if (recognition !== session) return;
        recognition = undefined;
        ended(message);
      };
      session.onend = () => complete('');
      session.onerror = () => complete('辨識未完成。可以重試，或直接開口後自評。');
      session.start();
    } catch {
      if (request === token) {
        recognition = undefined;
        ended(unavailable);
      }
    }
  }
  function stopRecognition() {
    token++;
    const current = recognition;
    recognition = undefined;
    try { current?.abort(); } catch {}
  }
  return {speak, stop, recognize, stopRecognition};
}
