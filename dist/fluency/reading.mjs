import {BANDS, SKELETON} from './curriculum.mjs';

export const MIN_WORDS = 40;
export const MAX_WORDS = 1200;
const WEEK = 7 * 86_400_000;
const HISTORY_LIMIT = 28;
const COMMON_WORDS = new Set([...SKELETON.flatMap(group => group.words.map(word => word.toLowerCase())),
  ...'the are was were been being can could will would may might shall should must has had have does did done one two three some any many much very their them her him than each more most such also all over out not how here there these those our your its'.split(' ')]);

export const englishWords = text => (String(text ?? '').toLowerCase().replaceAll('’', "'").match(/[a-z]+(?:'[a-z]+)*/g) || []);

export function hasSentenceEvidence(source, quote) {
  const terms = englishWords(quote);
  return terms.length >= 4 && ` ${englishWords(source).join(' ')} `.includes(` ${terms.join(' ')} `);
}

function buildTerms(words) {
  const terms = new Map();
  for (const word of words) {
    if (word.length >= 4 && !COMMON_WORDS.has(word) && !word.includes("'")) terms.set(word, (terms.get(word) || 0) + 1);
  }
  return Object.fromEntries([...terms].sort(([a],[b]) => a.localeCompare(b)));
}

export function makeReadingSession(source, band, seconds, supported, at = Date.now()) {
  const words = englishWords(source);
  if (words.length < MIN_WORDS || words.length > MAX_WORDS || !BANDS.some(item => item.id === band)) return null;
  let fingerprint = 2166136261;
  for (const character of words.join(' ')) fingerprint = Math.imul(fingerprint ^ character.charCodeAt(0),16777619);
  return {id:(fingerprint >>> 0).toString(16), band, words:words.length, seconds,
    supported:supported === true, terms:buildTerms(words), at};
}

export function cleanReadingSessions(sessions) {
  if (!Array.isArray(sessions)) return [];
  const history = new Map();
  for (const item of sessions.slice(-HISTORY_LIMIT)) {
    if (!/^[a-f0-9]{1,8}$/.test(item?.id) || !BANDS.some(band => band.id === item.band)
      || !Number.isInteger(item.words) || item.words < MIN_WORDS || item.words > MAX_WORDS
      || !Number.isFinite(item.at) || item.at <= 0 || history.has(item.id)) continue;
    const entries = Object.entries(item.terms || {}).slice(0,MAX_WORDS).filter(([word,count]) => /^[a-z]{4,40}$/.test(word)
      && Number.isInteger(count) && count >= 1 && count <= item.words);
    if (entries.reduce((sum,[,count]) => sum + count,0) > item.words) continue;
    history.set(item.id,{id:item.id,band:item.band,words:item.words,at:item.at,supported:item.supported === true,
      seconds:Number.isInteger(item.seconds) && item.seconds >= 3 && item.seconds <= 3600 ? item.seconds : null,
      terms:Object.fromEntries(entries)});
  }
  return [...history.values()];
}

export function keepReadingSession(sessions, session) {
  if (sessions.some(item => item.id === session.id)) return sessions;
  return cleanReadingSessions([...sessions, session]);
}

export function weeklyWords(history, now = Date.now()) {
  const totals = new Map();
  for (const session of history) {
    if (session.at < now - WEEK || session.at > now) continue;
    for (const [word,count] of Object.entries(session.terms)) {
      const row = totals.get(word) || {word, count:0, articles:0};
      row.count += count;
      row.articles++;
      totals.set(word,row);
    }
  }
  return [...totals.values()].filter(row => row.articles >= 2 && row.count >= 3)
    .sort((a,b) => b.articles-a.articles || b.count-a.count || a.word.localeCompare(b.word)).slice(0,12);
}

export function readingWpm(session) {
  return session?.supported && session.seconds >= 3 ? Math.round(session.words * 60 / session.seconds) : null;
}
