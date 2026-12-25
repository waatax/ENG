// 聽寫：從單元課文挑一句，逐字比對。縮寫與數字的不同寫法都算對（I’m／I am，seven／7）。
import { splitSpeaker } from './audio.mjs';
const TARGET = { s1: 4, s2: 7, s3: 9, s4: 11, s5: 12, s6: 13, s7: 14, s8: 14 };
const NUMBERS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const FULL = { "can't": 'can not', cannot: 'can not', "won't": 'will not', "let's": 'let us' };
const IS = /^(it|he|she|that|what|where|who|how|there|here)'s$/;
const tokens = word => {
  const w = word.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9']/g, '').replace(/^'+|'+$/g, '');
  if (!w) return [];
  if (FULL[w]) return FULL[w].split(' ');
  if (/^\d+$/.test(w) && NUMBERS[w]) return [NUMBERS[w]];
  return w.replace(/n't$/, ' not').replace(/'m$/, ' am').replace(/'re$/, ' are').replace(/'ll$/, ' will').replace(/'ve$/, ' have').replace(IS, '$1 is').split(' ');
};
const split = s => String(s).split(/[\s—–-]+/).filter(w => tokens(w).length);

// 挑長度最接近該階段目標的句子；避開引號與刪節號，免得標點和語氣干擾。
export function dictationLine(unit) {
  const rows = unit.text.map((r, i) => ({ i, text: splitSpeaker(r[0]).text })).map(r => ({ ...r, n: split(r.text).length }));
  const cost = r => Math.abs(r.n - TARGET[unit.stage]) + (/[“”…]/.test(r.text) ? 6 : 0) + (/\d{3}/.test(r.text) ? 20 : 0);
  return rows.reduce((a, b) => (cost(b) < cost(a) ? b : a));
}
// 最長共同子序列：漏字、多字都不會讓後面整串算錯。
export function compare(target, typed) {
  // 標點不算，所以漏打撇號（its → it’s）也算對；句中本來就有 its 這個字時除外。
  const bare = w => w.toLowerCase().replace(/[^a-z0-9]/g, ''), plain = split(target).filter(w => !/['’]/.test(w)).map(bare);
  const short = new Map(split(target).filter(w => /['’]/.test(w) && !plain.includes(bare(w))).map(w => [bare(w), w]));
  const words = split(target).map(w => ({ w, t: tokens(w) })), a = words.flatMap((x, i) => x.t.map(t => ({ t, i }))), b = split(typed).flatMap(w => tokens(short.get(bare(w)) || w));
  const L = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = a[i].t === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const hit = new Array(words.length).fill(0); let i = 0, j = 0;
  while (i < a.length && j < b.length) { if (a[i].t === b[j]) { hit[a[i].i]++; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  const out = words.map((x, k) => ({ w: x.w, ok: hit[k] === x.t.length }));
  return { words: out, right: out.filter(x => x.ok).length, total: out.length, extra: b.length - L[0][0], perfect: out.every(x => x.ok) && b.length === a.length };
}
