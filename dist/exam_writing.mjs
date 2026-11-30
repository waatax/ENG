// 學測／統測非選擇題評分規準練習：中譯英片段比對、統測填充與句子重組、作文評分練習（校準）與自評。
// 系統只判斷能機械比對的部分（片段、常見錯誤、字數、段落、大小寫、標點），其餘由學生依官方規準判斷。
// 這裡的分數是自我評估練習，不是正式成績。
import {
  WRITING_SOURCES, GSAT_RULES, TVE_RULES, TVE_BANDS, ESSAY_DIMS, DIM_LEVEL, DIM_LEVEL_NAMES, ESSAY_BANDS, ZERO_CASES,
  GSAT_TRANSLATION, TVE_TRANSLATION, TVE_FILL, TVE_ORDER, CALIBRATION_SETS, ESSAY_PROMPTS, CONNECTORS, WRITING_CHECKED_AT,
  GSAT_MIXED, GSAT_MIXED_RULES, MIXED_LEAD, MIXED_MINUTES
} from './exam_writing_data.mjs?v=more20261130';
import {scheduleRecall} from './recall.mjs';

export const WRITE_KEY = 'eq_exam_writing_v1';
export const WRITING_EXAMS = ['gsat', 'tve'];
export const MAX_ESSAYS = 12;
export const ESSAY_MAX_CHARS = 4000;
export const RESCORE_GAP_HOURS = 20;
export const THIN_WORDS = 100; // 本站「字數明顯不足」參考線；官方未公布確切字數
const HOUR = 3_600_000;
const DAY = 24 * HOUR;
const DIM_IDS = ESSAY_DIMS.map(d => d.id);
const DISCLAIMER = '這裡的分數是自我評估練習，不是正式成績。';

const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const paras = text => String(text ?? '').split(/\n+/).map(p => p.trim()).filter(Boolean).map(p => `<p>${esc(p)}</p>`).join('');
function browserStorage() { try { return globalThis.localStorage; } catch { return null; } }
const fmtDate = ms => { const d = new Date(ms); return `${d.getMonth() + 1}/${d.getDate()}`; };
const half = n => Number.isInteger(n) ? String(n) : n.toFixed(1);

// ───────── 題目索引 ─────────
const KINDS = {
  'gsat:mixed': GSAT_MIXED,
  'gsat:trans': GSAT_TRANSLATION,
  'tve:trans': TVE_TRANSLATION,
  'tve:fill': TVE_FILL,
  'tve:order': TVE_ORDER
};
const ITEM_KIND = new Map();
for (const [key, list] of Object.entries(KINDS)) for (const item of list) ITEM_KIND.set(item.id, {key, item});
const SAMPLES = new Map(CALIBRATION_SETS.flatMap(set => set.essays.map(e => [e.id, {...e, set}])));
const PROMPTS = new Map(ESSAY_PROMPTS.map(p => [p.id, p]));
const shownEssays = set => (set.show || set.essays.map(e => e.id)).map(id => set.essays.find(e => e.id === id)).filter(Boolean);

export function itemsOf(examId, kind) { return KINDS[`${examId}:${kind}`] || []; }
// 混合題一組 10 分；其他題型 4 分（學測中譯英分數、統測級分）。
export function maxScore(itemId) { return ITEM_KIND.get(itemId)?.key === 'gsat:mixed' ? 10 : 4; }
function okScoreFor(itemId, n) {
  if (!ITEM_KIND.has(itemId) || !Number.isFinite(n) || n < 0) return false;
  return maxScore(itemId) === 10 ? n <= 10 : n <= 4 && Math.round(n * 2) === n * 2;
}

// ───────── 學測混合題 ─────────
export function setText(set) {
  return [set.intro, ...(set.sections || []).map(s => `${s[1]} ${s[2]}`), ...(set.paragraphs || []), ...(set.posts || []).map(p => p[2]), set.outro].filter(Boolean).join(' ');
}
export function passageWords(set) { return new Set(normalizeText(setText(set)).trim().split(' ')); }
// 學生常把答案加上引號：去掉字詞外圍的引號，但保留 weren't 這類縮寫。
const unquote = s => s.replace(/ '+|'+ /g, ' ').replace(/ +/g, ' ');
// right 2 分、form 選對字但字形錯 1 分、spell 拼錯 1 分、other 文中其他單詞 0 分、wrong、empty
export function checkMixedBlank(blank, value, words) {
  const raw = String(value ?? '').trim().replace(/^["'“”‘’]+|["'“”‘’.,!?]+$/g, '');
  if (/\s/.test(raw)) return {result: 'wrong', points: 0};
  const v = unquote(normalizeText(raw)).trim();
  if (!v) return {result: 'empty', points: 0};
  if (v.includes(' ')) return {result: 'wrong', points: 0};
  if (blank.accept.includes(v)) return {result: 'right', points: 2};
  if (blank.forms?.includes(v)) return {result: 'form', points: 1};
  if (blank.wrong?.includes(v) || words?.has(v)) return {result: 'other', points: 0};
  if ([...blank.accept, ...(blank.forms || [])].some(a => v[0] === a[0] && editDistance(v, a) <= (a.length >= 6 ? 2 : 1))) return {result: 'spell', points: 1};
  return {result: 'wrong', points: 0};
}
// 多選：n 個選項各自判定，答錯 k 個得 (n − 2k)/n；全部未作答 0 分。
export function multiScore(options, picks, answer, full = 4) {
  const n = options.length;
  if (!picks.length) return {points: 0, wrong: n};
  const k = options.filter(([id]) => picks.includes(id) !== answer.includes(id)).length;
  return {points: Math.max(0, Math.round(full * (n - 2 * k) / n * 100) / 100), wrong: k};
}
// 「The word is …」「The phrase in the passage is …」這類開頭不算多抄的字
const FRAME = /^ (?:(?:the|my) )?(?:word|phrase|answer)(?: (?:in|from) the (?:passage|discussion|text|article))? is /;
export function checkShort(short, value) {
  const norm = unquote(normalizeText(value)).replace(FRAME, ' ');
  const words = norm.trim() ? norm.trim().split(' ') : [];
  if (!words.length) return {result: 'empty', points: 0};
  const hit = short.accept.find(p => compilePattern(p).test(norm));
  if (hit) {
    const extra = words.length - hit.split(/\s+/).length;
    if (short.mode === 'phrase' && extra >= 4) return {result: 'long', points: 1, extra};
    return {result: 'right', points: 2};
  }
  if ((short.forms || []).some(p => compilePattern(p).test(norm))) return {result: 'form', points: 1};
  // 拼錯：在答案的每一段連續字詞裡找接近原詞的寫法
  const plain = short.accept.filter(p => !/[()/]|\.\.\./.test(p)).map(p => normalizeText(p).trim());
  for (const t of plain) {
    const n = t.split(' ').length;
    const tol = Math.max(1, Math.floor(t.length / 6));
    for (let size = Math.max(1, n - 1); size <= n + 1; size++) {
      for (let i = 0; i + size <= words.length; i++) {
        if (editDistance(words.slice(i, i + size).join(' '), t) <= tol) return {result: 'spell', points: 1};
      }
    }
  }
  return {result: 'wrong', points: 0};
}
export function scoreMixed(set, {fill = ['', ''], picks = [], short = '', shortCredit = false} = {}) {
  const words = passageWords(set);
  const blanks = set.summary.blanks.map((b, i) => checkMixedBlank(b, fill[i], words));
  const multi = multiScore(set.multi.options, picks, set.multi.answer);
  let sh = checkShort(set.short, short);
  // 內容型簡答只比對關鍵詞；意思相同時學生可以自行改計 2 分（官方依意思給分）
  if (shortCredit && set.short.mode === 'content' && sh.result !== 'right' && sh.result !== 'empty') sh = {result: 'self', points: 2};
  const total = Math.round((blanks.reduce((n, b) => n + b.points, 0) + multi.points + sh.points) * 100) / 100;
  return {blanks, multi, short: sh, total};
}

// ───────── 片段比對 ─────────
export function normalizeText(text) {
  const body = String(text ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[’‘`´]/g, "'").replace(/[^a-z0-9'\s]/g, ' ').replace(/\s+/g, ' ').trim();
  return ` ${body} `;
}
const escapeRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const PATTERNS = new Map();
export function compilePattern(pattern) {
  if (PATTERNS.has(pattern)) return PATTERNS.get(pattern);
  let src = ' ';
  for (const raw of String(pattern).trim().split(/\s+/)) {
    if (raw === '...') { src += "(?:[a-z0-9']+ ){0,4}"; continue; }
    const optional = raw.length > 2 && raw.startsWith('(') && raw.endsWith(')');
    const body = optional ? raw.slice(1, -1) : raw;
    const alts = body.split('/').map(w => normalizeText(w).trim()).filter(Boolean).map(escapeRe);
    if (!alts.length) continue;
    const group = `(?:${alts.join('|')}) `;
    src += optional ? `(?:${group})?` : group;
  }
  const re = new RegExp(src);
  PATTERNS.set(pattern, re);
  return re;
}
export function unitFound(unit, text) {
  const norm = normalizeText(text);
  return unit.accept.some(p => compilePattern(p).test(norm));
}
// 把比對語法轉成學生看得懂的例句（取每組第一個字，可省略的字保留）
const DISPLAY_FIX = [[/\bsingle use\b/g, 'single-use'], [/\bself confident\b/g, 'self-confident'], [/\bai\b/g, 'AI'], [/\ba i\b/g, 'A.I.'], [/\benglish\b/g, 'English'], [/\bi'd\b/g, "I'd"]];
export function exampleOf(pattern) {
  let text = String(pattern).trim().split(/\s+/).map(tok => tok === '...' ? '…' : tok.replace(/^\(|\)$/g, '').split('/')[0]).join(' ');
  for (const [re, to] of DISPLAY_FIX) text = text.replace(re, to);
  return text;
}
export function mechanics(text) {
  const t = String(text ?? '').trim();
  const first = t.match(/[A-Za-z]/);
  return {
    capital: !!first && first[0] === first[0].toUpperCase(),
    endPunct: /[.!?]["'”’)]*$/.test(t),
    chinese: /[㐀-鿿]/.test(t),
    empty: !/[A-Za-z]/.test(t)
  };
}
export function findTraps(item, text) {
  const t = String(text ?? '').toLowerCase().replace(/[’‘]/g, "'");
  return (item.traps || []).filter(trap => new RegExp(trap.re, 'i').test(t)).map(trap => trap.msg);
}
export function checkTranslation(item, text) {
  return {units: item.units.map(u => ({zh: u.zh, accept: u.accept, found: unitFound(u, text)})), traps: findTraps(item, text), ...mechanics(text)};
}
// 學測每句 4 分：本站把 4 分依片段平均分配（0.5 為單位；官方未公布各片段配分）。
export function unitPoints(item) {
  const n = item.units.length;
  const base = Math.floor(4 / n / 0.5) * 0.5;
  let rest = Math.round((4 - base * n) / 0.5);
  return item.units.map(() => base + (rest-- > 0 ? 0.5 : 0));
}
// 片段狀態：ok 全對、e1 一個錯、e2 兩個以上錯、miss 漏譯或錯到不能用、alt 別的正確說法、alt1 別的說法但有一個錯
export const UNIT_LOSS = {ok: 0, alt: 0, e1: 0.5, alt1: 0.5, e2: 1};
// 學測：每個錯誤扣 0.5，各部分獨立、扣完為止；句首大寫、標點各扣 0.5（只扣一次）。
export function gsatTranslationScore({units = [], other = 0, capital = true, endPunct = true} = {}) {
  const kept = units.reduce((n, u) => n + (u.mode === 'miss' ? 0 : Math.max(0, u.pts - (UNIT_LOSS[u.mode] ?? 0))), 0);
  return Math.max(0, kept - 0.5 * Math.max(0, other) - (capital ? 0 : 0.5) - (endPunct ? 0 : 0.5));
}
// 統測：依片段命中與錯誤數建議一個級分；最後由學生對照指標決定。
export function suggestTveBand({total, missing = 0, other = 0, capital = true, endPunct = true}) {
  if (!total) return 0;
  const ratio = (total - missing) / total;
  const mech = (capital ? 0 : 1) + (endPunct ? 0 : 1);
  if (ratio === 1 && other + mech === 0) return 4;
  if (ratio === 1 && other + mech <= 2) return 3;
  if (missing === 1 && total >= 3 && other + mech <= 1) return 3;
  if (ratio >= 0.5) return 2;
  return ratio > 0 ? 1 : 0;
}
export function defaultModes(res) { return res.units.map(u => ({mode: u.found ? 'ok' : 'miss', alt: ''})); }
function tveCounts(res, modes, other) {
  const missing = modes.filter(m => m.mode === 'miss').length;
  const errs = modes.reduce((n, m) => n + (m.mode === 'e1' || m.mode === 'alt1' ? 1 : m.mode === 'e2' ? 2 : 0), 0);
  return {total: res.units.length, missing, other: other + errs, capital: res.capital, endPunct: res.endPunct};
}
const altMissing = modes => modes.some(m => (m.mode === 'alt' || m.mode === 'alt1') && m.alt.trim().length < 2);

// ───────── 統測填充 ─────────
export function editDistance(a, b) {
  const dp = Array.from({length: a.length + 1}, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1); // 相鄰字母對調算一個錯
  }
  return dp[a.length][b.length];
}
// right 正確、partial 字形變化錯（閱卷可能算部分正確）、near 拼字接近（可能只是拼錯，本站以錯誤計）、nohint 少了字首、wrong、empty
export function checkBlank(blank, value) {
  const v = normalizeText(value).trim();
  if (!v) return 'empty';
  if (v.includes(' ')) return 'wrong';
  if (blank.accept.includes(v)) return 'right';
  if (blank.partial?.includes(v)) return 'partial';
  if (blank.wrong?.includes(v)) return 'wrong';
  if (!v.startsWith(blank.hint) && blank.accept.includes(blank.hint + v)) return 'nohint';
  if (blank.accept.some(a => v[0] === a[0] && editDistance(v, a) <= (a.length >= 6 ? 2 : 1))) return 'near';
  return 'wrong';
}
// 統測評閱指標（填充）；near 不確定是拼錯還是另一個字，本站保守以錯誤計。
export function fillBand(results) {
  const right = results.filter(r => r === 'right').length;
  const partial = results.filter(r => r === 'partial').length;
  if (right === 2) return 4;
  if (right === 1 && partial === 1) return 3;
  if (right === 1 || partial === 2) return 2;
  if (partial === 1) return 1;
  return 0;
}

// ───────── 統測句子重組 ─────────
function fnv(text) {
  let h = 0x811c9dc5;
  for (const ch of text) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
  return h;
}
// 洗牌結果要「看不出答案」：留在原位與沒被打散的相鄰順序，合計最多一個。
const solvedHints = idx => idx.filter((v, i) => v === i).length + idx.filter((v, i) => i > 0 && v === idx[i - 1] + 1).length;
export function orderPool(item) {
  let best = null;
  for (let attempt = 0; attempt < 40; attempt++) {
    const idx = item.chunks.map((_, i) => i);
    let seed = fnv(`${item.id}#${attempt}`);
    for (let i = idx.length - 1; i > 0; i--) {
      seed = Math.imul(seed ^ (seed >>> 15), 0x2c1b3c6d) >>> 0;
      const j = seed % (i + 1);
      [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    if (!best || solvedHints(idx) < solvedHints(best)) best = idx;
    if (solvedHints(best) <= 1) break;
  }
  return best;
}
function longestRun(order) {
  const tails = [];
  for (const x of order) { const i = tails.findIndex(y => y >= x); if (i < 0) tails.push(x); else tails[i] = x; }
  return tails.length;
}
// 順序全對：標點也對 4、標點錯約 3。順序錯：依「最長的正確相對順序」推估，只是估計。
export function checkOrder(item, order, punct) {
  const n = item.chunks.length;
  const valid = Array.isArray(order) && order.length === n && new Set(order).size === n;
  const orders = [item.chunks.map((_, i) => i), ...(item.alts || [])];
  const orderOk = valid && orders.some(o => o.every((v, i) => v === order[i]));
  const punctOk = punct === item.punct;
  if (orderOk) return {orderOk, punctOk, band: punctOk ? 4 : 3, estimate: !punctOk};
  const run = valid ? Math.max(...orders.map(o => longestRun(order.map(v => o.indexOf(v))))) : 0;
  return {orderOk, punctOk, band: run >= n - 1 ? 2 : run >= 3 ? 1 : 0, estimate: true};
}

// ───────── 作文 ─────────
const STOP = new Set(['that', 'this', 'with', 'have', 'they', 'will', 'would', 'there', 'their', 'them', 'from', 'what', 'when', 'which', 'about', 'were', 'been', 'also', 'because', 'could', 'should', 'into', 'than', 'then', 'your', 'some', 'more', 'most', 'other', 'these', 'those', 'where', 'while', 'only', 'just', 'like', 'each', 'every', 'being', 'does', 'after', 'before', 'many', 'much']);
const ABBR = /\b(?:a\.m|p\.m|e\.g|i\.e|mr|mrs|ms|dr|etc)\.$/i;
export function countWords(text) { return (String(text ?? '').match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []).length; }
function splitSentences(t) {
  const out = [];
  for (const line of t.split(/\n+/)) {
    let buf = '';
    for (const piece of line.split(/(?<=[.!?]["'”’)]*)\s+/)) {
      buf = buf ? `${buf} ${piece}` : piece;
      if (!ABBR.test(buf.trim())) { out.push(buf.trim()); buf = ''; }
    }
    if (buf.trim()) out.push(buf.trim());
  }
  return out.filter(s => /[A-Za-z]/.test(s));
}
export function essayStats(text, topic = []) {
  const t = String(text ?? '');
  const parasList = t.split(/\n+/).map(p => p.trim()).filter(p => /[A-Za-z]/.test(p));
  const sentences = splitSentences(t);
  const lower = sentences.filter(s => /^[^A-Za-z]*[a-z]/.test(s) && !/^[^A-Za-z]*i[A-Z]/.test(s));
  const skip = new Set(topic.map(w => w.toLowerCase()));
  const counts = new Map();
  for (const w of t.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) || []) {
    if (skip.has(w)) continue;
    if ((w.length >= 4 && !STOP.has(w)) || w === 'very') counts.set(w, (counts.get(w) || 0) + 1);
  }
  const repeats = [...counts].filter(([w, n]) => n >= (w === 'very' ? 3 : 5)).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const lowerText = ` ${t.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z']+/g, ' ')} `;
  const found = CONNECTORS.filter(c => lowerText.includes(` ${c} `));
  // 「at first」已經包含「first」：只有單獨出現時才另外列出
  const connectors = found.filter(c => !found.some(o => o !== c && o.includes(c) && lowerText.split(` ${c} `).length - 1 <= lowerText.split(` ${o} `).length - 1));
  const words = countWords(t);
  return {
    words, paragraphs: parasList.length, sentences: sentences.length,
    avg: sentences.length ? Math.round(words / sentences.length) : 0,
    lowerStarts: lower.length, lowerI: (t.match(/(?:^|[^A-Za-z'’])i(?=[^A-Za-z'’]|$)/g) || []).length,
    noEndParas: parasList.filter(p => !/[.!?]["'”’)]*$/.test(p)).length,
    repeats, connectors, chinese: /[㐀-鿿]/.test(t)
  };
}
export function autoDeductions(text) {
  const st = essayStats(text);
  return {para: st.paragraphs < 2, words: st.words < THIN_WORDS, zero: false};
}
export function bandOf(total) { return ESSAY_BANDS.find(b => total >= b.min) || ESSAY_BANDS.at(-1); }
// 四項加總；零分情形全部 0 分；未分段或字數明顯不足扣 1（兩者同時發生不重複扣）。
export function essayTotal(scores, ded = {}) {
  if (!DIM_IDS.every(id => Number.isInteger(scores?.[id]) && scores[id] >= 0 && scores[id] <= 5)) return null;
  const sum = DIM_IDS.reduce((n, id) => n + scores[id], 0);
  if (ded.zero) return {sum, deduction: 0, total: 0, band: bandOf(0), zero: true};
  const deduction = ded.para || ded.words ? 1 : 0;
  const total = Math.max(0, sum - deduction);
  return {sum, deduction, total, band: bandOf(total), zero: false};
}
export function calibrationStats(state) {
  const rows = Object.entries(state.calib).filter(([id]) => SAMPLES.has(id));
  if (!rows.length) return null;
  const dims = ESSAY_DIMS.map(d => {
    const diffs = rows.map(([id, c]) => c.s[d.id] - SAMPLES.get(id).ref[d.id]);
    return {id: d.id, label: d.label, bias: diffs.reduce((a, b) => a + b, 0) / diffs.length, abs: diffs.reduce((a, b) => a + Math.abs(b), 0) / diffs.length};
  });
  return {count: rows.length, dims, mean: dims.reduce((n, d) => n + d.abs, 0) / dims.length};
}
const biasLine = stats => stats?.dims.filter(d => Math.abs(d.bias) >= 0.5).map(d => `「${d.label}」平均比參考${d.bias > 0 ? '高' : '低'} ${Math.abs(d.bias).toFixed(1)} 分`).join('、') || '';

// ───────── 儲存 ─────────
export function emptyWriting() { return {items: {}, calib: {}, essays: [], draft: null}; }
const okScore = s => s && typeof s === 'object' && DIM_IDS.every(id => Number.isInteger(s[id]) && s[id] >= 0 && s[id] <= 5);
const cleanScores = s => Object.fromEntries(DIM_IDS.map(id => [id, s[id]]));
const cleanDed = d => ({para: d?.para === true, words: d?.words === true, zero: d?.zero === true});
const okHolistic = h => Number.isInteger(h) && h >= 0 && h <= 20;
const str = (v, max) => typeof v === 'string' ? v.slice(0, max) : '';

export function readWriting(storage) {
  let saved;
  try { saved = JSON.parse(storage?.getItem(WRITE_KEY) || '{}'); } catch { saved = {}; }
  if (!saved || typeof saved !== 'object') saved = {};
  const state = emptyWriting();
  for (const [id, r] of Object.entries(saved.items || {})) {
    if (!r || !okScoreFor(id, r.last) || !okScoreFor(id, r.best) || !Number.isFinite(r.at)) continue;
    if (!Number.isFinite(r.due) || !Number.isFinite(r.reviewed) || !Number.isInteger(r.step)) continue;
    state.items[id] = {n: Math.max(1, Math.min(999, Number.parseInt(r.n, 10) || 1)), last: r.last, best: Math.max(r.best, r.last), at: r.at, text: str(r.text, 400),
      step: Math.max(0, Math.min(4, r.step)), days: Number(r.days) || 1, due: r.due, reviewed: r.reviewed, rating: r.rating === 'good' ? 'good' : 'again'};
  }
  for (const [id, c] of Object.entries(saved.calib || {})) {
    if (SAMPLES.has(id) && c && okScore(c.s) && Number.isFinite(c.at)) state.calib[id] = {at: c.at, s: cleanScores(c.s), ded: cleanDed(c.ded)};
  }
  for (const e of Array.isArray(saved.essays) ? saved.essays : []) {
    if (!e || !PROMPTS.has(e.prompt) || typeof e.text !== 'string' || !e.text.trim() || !Number.isFinite(e.at) || typeof e.id !== 'string') continue;
    const scores = (Array.isArray(e.scores) ? e.scores : []).filter(s => s && okScore(s.s) && Number.isFinite(s.at)).slice(0, 3)
      .map(s => ({at: s.at, s: cleanScores(s.s), ded: cleanDed(s.ded), tasks: Math.max(0, Math.min(4, Number.parseInt(s.tasks, 10) || 0)), ...(okHolistic(s.h) ? {h: s.h} : {})}));
    if (!scores.length) continue;
    state.essays.push({id: e.id.slice(0, 40), prompt: e.prompt, text: e.text.slice(0, ESSAY_MAX_CHARS), at: e.at, scores});
  }
  state.essays = state.essays.sort((a, b) => b.at - a.at).slice(0, MAX_ESSAYS);
  const d = saved.draft;
  if (d && PROMPTS.has(d.prompt) && typeof d.text === 'string' && Number.isFinite(d.at)) {
    state.draft = {prompt: d.prompt, text: d.text.slice(0, ESSAY_MAX_CHARS), plan: [str(d.plan?.[0], 300), str(d.plan?.[1], 300)], at: d.at};
  }
  return state;
}
export function saveWriting(storage, state) {
  if (typeof storage?.setItem !== 'function') return false;
  try { storage.setItem(WRITE_KEY, JSON.stringify(state)); return true; } catch { return false; }
}
// 上次作答 24 小時內再做（多半看過答案）只算練習：次數加一，分數與排程都不變。
export function recordItem(state, itemId, score, now = Date.now(), text = '') {
  if (!okScoreFor(itemId, score)) return null;
  const prev = state.items[itemId];
  if (prev && now - prev.at < DAY && now >= prev.at) {
    state.items[itemId] = {...prev, n: prev.n + 1};
    return {...state.items[itemId], practiceOnly: true, practiceScore: score};
  }
  const sched = scheduleRecall(prev ? {step: prev.step, reviewed: prev.reviewed} : null, score >= maxScore(itemId) ? 'good' : 'again', now);
  state.items[itemId] = {n: (prev?.n || 0) + 1, last: score, best: Math.max(prev?.best ?? 0, score), at: now, text: str(text, 400), ...sched};
  return state.items[itemId];
}
export function nextItem(state, list, now = Date.now(), skip = null) {
  const due = list.filter(i => state.items[i.id] && state.items[i.id].due <= now && i.id !== skip).sort((a, b) => state.items[a.id].due - state.items[b.id].due);
  if (due.length) return due[0];
  return list.find(i => !state.items[i.id] && i.id !== skip) || null;
}
// 「換一題」往後找：從目前這題的下一題開始，先找沒做過或到期的；都沒有就照順序換下一題。
export function skipTarget(state, list, currentId, now = Date.now()) {
  const i = list.findIndex(x => x.id === currentId);
  const order = [...list.slice(i + 1), ...list.slice(0, Math.max(0, i))].filter(x => x.id !== currentId);
  return order.find(x => !state.items[x.id] || state.items[x.id].due <= now) || order[0] || null;
}
export function dueCount(state, examId, now = Date.now()) {
  return Object.keys(KINDS).filter(k => k.startsWith(`${examId}:`)).flatMap(k => KINDS[k]).filter(i => state.items[i.id]?.due <= now).length;
}
export function saveEssay(state, {prompt, text, scores, ded, tasks = 0, holistic = null}, now = Date.now()) {
  if (!PROMPTS.has(prompt) || !String(text).trim() || !okScore(scores)) return null;
  const essay = {id: `e${now.toString(36)}`, prompt, text: String(text).slice(0, ESSAY_MAX_CHARS), at: now,
    scores: [{at: now, s: cleanScores(scores), ded: cleanDed(ded), tasks: Math.max(0, Math.min(4, tasks)), ...(okHolistic(holistic) ? {h: holistic} : {})}]};
  state.essays = [essay, ...state.essays].slice(0, MAX_ESSAYS);
  if (state.draft?.prompt === prompt) state.draft = null;
  return essay;
}
export function canRescore(essay, now = Date.now()) {
  return essay.scores.length < 3 && now - essay.scores.at(-1).at >= RESCORE_GAP_HOURS * HOUR;
}
export function rescoreEssay(state, essayId, scores, ded, now = Date.now(), holistic = null) {
  const essay = state.essays.find(e => e.id === essayId);
  if (!essay || !okScore(scores) || !canRescore(essay, now)) return null;
  essay.scores.push({at: now, s: cleanScores(scores), ded: cleanDed(ded), tasks: essay.scores.at(-1).tasks, ...(okHolistic(holistic) ? {h: holistic} : {})});
  return essay;
}

// ───────── 畫面 ─────────
const VIEWS = {
  gsat: [['mixed', '混合題'], ['trans', '中譯英'], ['calib', '作文評分練習'], ['essay', '寫作文'], ['log', '紀錄']],
  tve: [['fill', '填充'], ['order', '句子重組'], ['trans', '中譯英'], ['log', '紀錄']]
};
let wui = null;
function freshEssay() { return {prompt: null, stage: 'pick', text: '', plan: ['', ''], s: {}, ded: null, tasks: [], holistic: null, rescore: null, revising: false}; }
function freshUi(exam) {
  return {exam, view: VIEWS[exam][0][0], itemId: null, stage: 'answer', text: '', modes: [], other: 0, band: null, saved: null, correction: false,
    fill: ['', ''], fillResult: null, order: [], punct: '', orderResult: null,
    mixed: {fill: ['', ''], picks: [], short: '', result: null, startedAt: 0, elapsed: 0, pending: false},
    calibId: null, calib: {s: {}, ded: {para: false, words: false, zero: false}, done: false},
    essay: freshEssay(), msg: ''};
}
export function resetWritingUi() { wui = null; }

function rulesCard(examId) {
  if (examId === 'gsat') {
    return `<section class="bench-card bw-rules" aria-labelledby="bw-rules-title">
      <div class="bench-card-head"><h2 id="bw-rules-title">學測英文非選擇題：閱卷怎麼給分</h2><p>${esc(GSAT_RULES.structure)}系統先標出能機械比對的地方，其餘由你依官方規準判斷。${DISCLAIMER}</p></div>
      <details class="bw-details"><summary>混合題（10 分）怎麼給分</summary><ul class="bw-rule-list">${GSAT_MIXED_RULES.map(r => `<li>${esc(r)}</li>`).join('')}</ul></details>
      <div class="bw-rule-grid"><div><h3>中譯英（每題 4 分）</h3><ul>${GSAT_RULES.translation.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div>
      <div><h3>英文作文（20 分）</h3><ul>${GSAT_RULES.essay.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div></div>
      ${rubricTable()}
      <p class="bench-sources">官方資料（${WRITING_CHECKED_AT} 查核）：${WRITING_SOURCES.gsat.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`).join('')}</p>
    </section>`;
  }
  return `<section class="bench-card bw-rules" aria-labelledby="bw-rules-title">
    <div class="bench-card-head"><h2 id="bw-rules-title">統測英文非選擇題：閱卷怎麼給分</h2><p>${esc(TVE_RULES.structure)}${DISCLAIMER}</p></div>
    <ul class="bw-rule-list"><li>${esc(TVE_RULES.process)}</li><li>${esc(TVE_RULES.answerSheet)}</li></ul>
    <details class="bw-details"><summary>看 0–4 級分評閱指標</summary>
      <div class="bw-band-grid">${[['fill', '填充'], ['order', '句子改寫・重組'], ['translation', '中譯英・英譯中']].map(([k, label]) => `<div><h3>${label}</h3><ol class="bw-bands">${TVE_BANDS[k].map(([n, t]) => `<li><b>${n}</b>${esc(t)}</li>`).join('')}</ol></div>`).join('')}</div>
    </details>
    <p class="bench-sources">官方資料（${WRITING_CHECKED_AT} 查核）：${WRITING_SOURCES.tve.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`).join('')}</p>
  </section>`;
}
function rubricTable() {
  return `<details class="bw-details"><summary>看作文四項評分指標與級距</summary>
    <div class="bench-trend-wrap"><table class="bench-trend bw-rubric"><thead><tr><th scope="col">項目</th>${DIM_LEVEL_NAMES.map(n => `<th scope="col">${n}</th>`).join('')}</tr></thead>
    <tbody>${ESSAY_DIMS.map(d => `<tr><th scope="row">${d.label}</th>${d.levels.map(l => `<td>${esc(l)}</td>`).join('')}</tr>`).join('')}
    <tr><th scope="row">0 分</th><td colspan="4">${esc(ZERO_CASES)}。</td></tr></tbody></table></div>
    <p class="bench-fine">${esc(GSAT_RULES.levelNote)}總分級距：${ESSAY_BANDS.map(b => `${b.label} ${b.range}`).join('・')}。</p></details>`;
}
function subnav(examId, state, now) {
  const due = dueCount(state, examId, now);
  return `<div class="bw-subnav" role="group" aria-label="非選擇題練習類型">${VIEWS[examId].map(([id, label]) => {
    const n = id === 'log' ? 0 : itemsOf(examId, id).filter(i => state.items[i.id]?.due <= now).length;
    return `<button type="button" class="bw-chip${wui.view === id ? ' is-on' : ''}" aria-pressed="${wui.view === id}" data-bw-view="${id}">${label}${n ? `<span class="bw-due">${n} 題到期</span>` : ''}</button>`;
  }).join('')}</div>${due ? `<p class="bench-fine">有 ${due} 題到了重寫時間：沒拿滿分的題目隔天再出現，拿滿分就往後推（1→3→7→14→30 天）。</p>` : ''}`;
}
function emptyDone(list, state, kindLabel) {
  const next = list.map(i => state.items[i.id]?.due).filter(Number.isFinite).sort((a, b) => a - b)[0];
  return `<div class="bw-done"><p>${kindLabel}全部練過了，目前沒有到期的題目。${next ? `下一題 ${fmtDate(next)} 到期。` : ''}</p>
    <button type="button" class="btn secondary small" data-bw-any>挑分數最低的一題再練</button></div>`;
}
function pickItem(state, examId, kind, now) {
  const list = itemsOf(examId, kind);
  if (wui.itemId && list.some(i => i.id === wui.itemId)) return list.find(i => i.id === wui.itemId);
  const item = nextItem(state, list, now);
  wui.itemId = item?.id || null;
  return item;
}
function itemHead(item, list, state, kindLabel) {
  const pos = list.findIndex(i => i.id === item.id) + 1;
  const rec = state.items[item.id];
  const unit = kindLabel === '混合題' ? ' / 10 分' : wui.exam === 'gsat' && kindLabel === '中譯英' ? ' 分' : ' 級分';
  return `<div class="bw-item-head"><span class="bench-kicker">${kindLabel}・第 ${pos} / ${list.length} ${kindLabel === '混合題' ? '組' : '題'}${item.theme ? `・${esc(item.theme)}` : item.genre ? `・${esc(item.genre)}` : ''}</span>${wui.correction ? '<span class="bench-pill">訂正中・不記分</span>' : rec ? `<span class="bench-pill">上次 ${half(rec.last)}${unit}・練過 ${rec.n} 次</span>` : '<span class="bench-pill">新題</span>'}</div>`;
}
function afterSaved(kind) {
  const s = wui.saved;
  const full = s && s.last >= maxScore(wui.itemId);
  const first = s?.practiceOnly ? '<p>距離上次作答不到 24 小時，這次只算練習（分數與排程不變）。</p>'
    : s ? `<p>已記錄。${full ? `滿分！${s.days} 天後再出現一次。` : '明天會再出現，到時候不看答案重做一次。'}</p>` : '<p>這次是訂正，不記分。</p>';
  return `<div class="bw-saved" role="status">${first}
    <div class="bw-actions"><button type="button" class="btn primary small" data-bw-next>${kind === 'mixed' ? '下一組' : '下一題'}</button><button type="button" class="btn quiet small" data-bw-correct>${kind === 'trans' ? '訂正（不計分）' : '再做一次（不計分）'}</button></div></div>`;
}

const MIXED_LABEL = {right: '完全正確', form: '選對字，字形錯', spell: '拼字錯誤', other: '填了文中其他單詞', wrong: '錯誤', empty: '空白', long: '有找到原詞，但多寫了', self: '你判斷意思相同，改計滿分'};
const pts2 = n => Number.isInteger(n) ? String(n) : n.toFixed(2);
// 交卷後把證據句標出來（證據必須是文章原文的一段）
function marked(text, marks) {
  let html = esc(text);
  for (const m of marks) { const e = esc(m); if (html.includes(e)) html = html.split(e).join(`<mark>${e}</mark>`); }
  return html;
}
function passageHtml(set, marks = []) {
  const p = t => `<p>${marked(t, marks)}</p>`;
  return `<article class="bw-passage" lang="en" aria-label="題組文章"><h3>${esc(set.title)}</h3>
    ${set.intro ? p(set.intro) : ''}
    ${(set.sections || []).map(([id, name, text]) => `<div class="bw-sec"><b>${id}. ${esc(name)}</b>${p(text)}</div>`).join('')}
    ${(set.paragraphs || []).map(p).join('')}
    ${(set.posts || []).map(([id, who, text]) => `<div class="bw-post"><b><span class="bw-tag">(${id})</span> ${esc(who)}</b>${p(text)}</div>`).join('')}
    ${set.outro ? p(set.outro) : ''}</article>`;
}
function mixedView(state, now) {
  const list = itemsOf('gsat', 'mixed');
  const set = pickItem(state, 'gsat', 'mixed', now);
  if (!set) return emptyDone(list, state, '混合題');
  const m = wui.mixed;
  const r = m.result;
  if (!r && !m.startedAt) m.startedAt = now;
  const parts = set.summary.text.split(/\{(\d)\}/);
  const summary = parts.map((s, i) => {
    if (i % 2 === 0) return esc(s);
    const k = Number(s);
    const no = set.summary.blanks[k].no;
    if (r) return `<span class="bw-filled is-${r.blanks[k].result === 'right' ? 'right' : r.blanks[k].points ? 'partial' : 'wrong'}">${no}. ${esc(m.fill[k] || '＿＿')}</span>`;
    return `<label class="bw-blank"><span class="sr-only">第 ${no} 題空格</span><span aria-hidden="true">${no}</span><input data-bw-mblank="${k}" value="${esc(m.fill[k])}" maxlength="24" autocomplete="off" autocapitalize="off" spellcheck="false"></label>`;
  }).join('');
  const optLabel = ([id, text]) => `${id}. ${text}`;
  const mins = m.elapsed ? Math.max(1, Math.round(m.elapsed / 60000)) : 0;
  const pendingCredit = r && m.pending;
  const items = r ? `
    ${mins ? `<p class="bench-fine">這組用了約 ${mins} 分鐘（建議 ${MIXED_MINUTES} 分鐘內，本站建議，不計分）。文章中標色的是答案的證據句。</p>` : '<p class="bench-fine">文章中標色的是答案的證據句。</p>'}
    <h3>47–48 填充（${r.blanks.reduce((n, b) => n + b.points, 0)} / 4 分）</h3>
    <p class="bw-sentence" lang="en">${summary}</p>
    <ol class="bw-units">${set.summary.blanks.map((b, k) => `<li class="${r.blanks[k].result === 'right' ? 'is-found' : 'is-miss'}"><div><b>${b.no}</b><span class="${r.blanks[k].result === 'right' ? 'bw-ok' : 'bw-no'}">${MIXED_LABEL[r.blanks[k].result]}・${r.blanks[k].points} 分</span></div><small>答案：${b.accept.map(a => `<code>${esc(a)}</code>`).join(' ')}（文中原字：${esc(b.from)}）</small><small>${esc(b.why)}</small></li>`).join('')}</ol>
    <h3>49 多選（${pts2(r.multi.points)} / 4 分）</h3>
    <p lang="en">${esc(set.multi.stem)}</p>
    <ul class="bw-opts is-result">${set.multi.options.map(o => { const picked = m.picks.includes(o[0]); const right = set.multi.answer.includes(o[0]); return `<li class="${picked === right ? 'is-ok' : 'is-bad'}"><span aria-hidden="true">${picked ? '☑' : '☐'}</span> <span lang="en">${esc(optLabel(o))}</span> <small>${right ? '應選' : '不選'}${picked === right ? '' : '・判斷錯'}</small></li>`; }).join('')}</ul>
    <p class="bench-fine">${set.multi.options.length} 個選項中判斷錯 ${r.multi.wrong} 個：(${set.multi.options.length} − 2×${r.multi.wrong}) / ${set.multi.options.length} × 4 ＝ ${pts2(r.multi.points)} 分${m.picks.length ? '' : '（全部未作答以 0 分計）'}。</p>
    <p class="bw-tip">💡 ${esc(set.multi.why)}</p>
    <h3>50 簡答（${r.short.points} / 2 分）</h3>
    <p lang="en">${esc(set.short.stem)}</p>
    <div class="bw-mine"><span class="bench-kicker">你寫的</span><p lang="en">${esc(m.short || '（空白）')}</p></div>
    <p><strong>${MIXED_LABEL[r.short.result]}${r.short.result === 'long' ? ` ${r.short.extra} 個單詞（本站以 1 分計：簡答只寫題目要的字詞）` : ''}</strong>・參考答案：<span lang="en">${esc(set.short.answer)}</span></p>
    <p class="bw-tip">💡 ${esc(set.short.why)}</p>
    ${pendingCredit ? `<div class="bw-warn"><p>系統只比對關鍵詞；官方依意思給分。你的答案和參考答案意思相同嗎？（選完才會記錄這次分數）</p>
      <div class="bw-actions"><button type="button" class="btn secondary small" data-bw-credit="yes">意思相同，改計 2 分</button><button type="button" class="btn quiet small" data-bw-credit="no">意思不同，維持 ${r.short.points} 分</button></div></div>` : ''}
    <p class="bw-score"><b>${pts2(r.total)}</b> / 10 分<small>填充與簡答：完全正確 2、字形或拼字錯誤 1；多選依 (n − 2k)/n 計分（本站自動判分，可能與正式閱卷不同）。</small></p>
    ${pendingCredit ? '' : afterSaved('mixed')}`
    : `<p class="bench-fine">建議 ${MIXED_MINUTES} 分鐘內完成（本站建議）。先讀題目再回文章找證據。</p>
    <h3>47–48 填充（每格 2 分）</h3><p class="bench-fine">${esc(MIXED_LEAD)}</p>
    <p class="bw-sentence" lang="en">${summary}</p>
    <h3>49 多選（4 分）</h3><p lang="en">${esc(set.multi.stem)}</p><p class="bench-fine">${esc(set.multi.lead)}</p>
    <div class="bw-opts" role="group" aria-label="第 49 題選項">${set.multi.options.map(o => `<label class="bw-opt${m.picks.includes(o[0]) ? ' is-on' : ''}"><input type="checkbox" data-bw-pick="${o[0]}"${m.picks.includes(o[0]) ? ' checked' : ''}> <span lang="en">${esc(optLabel(o))}</span></label>`).join('')}</div>
    <h3>50 簡答（2 分）</h3><label class="bw-label" for="bw-short" lang="en">${esc(set.short.stem)}</label>
    <input id="bw-short" class="bw-input" data-bw-short value="${esc(m.short)}" maxlength="120" autocomplete="off" spellcheck="false" lang="en">
    ${wui.msg ? `<p class="bench-message" role="status">${esc(wui.msg)}</p>` : ''}
    <div class="bw-actions"><button type="button" class="btn primary small" data-bw-mixed-submit>${wui.correction ? '交卷（不計分）' : '交卷對答案'}</button>${!wui.correction && list.length > 1 ? '<button type="button" class="btn quiet small" data-bw-skip>換一組</button>' : ''}</div>
    ${wui.correction ? '' : '<p class="bench-fine">交卷後這次的答案就固定計分；看過答案再做只算練習。</p>'}`;
  return `<section class="bench-card bw-task" aria-labelledby="bw-task-title">${itemHead(set, list, state, '混合題')}
    <h2 id="bw-task-title" class="sr-only">${esc(set.zh)}</h2>
    ${passageHtml(set, r ? set.evidence || [] : [])}
    ${items}
  </section>`;
}

const MODE_LABELS = {
  found: [['ok', '全對'], ['e1', '有 1 個錯（−0.5）'], ['e2', '有 2 個以上錯（−1）'], ['miss', '其實翻錯或漏了（此片段 0 分）']],
  miss: [['miss', '錯或漏（此片段 0 分）'], ['alt', '我用了別的正確說法'], ['alt1', '別的說法，但有 1 個錯（−0.5）']]
};
function transView(state, examId, now) {
  const list = itemsOf(examId, 'trans');
  const item = pickItem(state, examId, 'trans', now);
  if (!item) return emptyDone(list, state, '中譯英');
  const gsat = examId === 'gsat';
  const head = itemHead(item, list, state, '中譯英');
  if (wui.stage === 'answer') {
    return `<section class="bench-card bw-task" aria-labelledby="bw-task-title">${head}
      <h2 id="bw-task-title" class="bw-zh">${esc(item.zh)}</h2>
      <details class="bw-details"><summary>需要提示：句型重點</summary><p>${esc(item.focus)}</p></details>
      <label class="bw-label" for="bw-answer">你的英文翻譯</label>
      <textarea id="bw-answer" class="bw-input" rows="3" maxlength="400" spellcheck="false" autocapitalize="sentences" placeholder="把整句寫出來，含句首大寫與句尾標點。">${esc(wui.text)}</textarea>
      ${wui.msg ? `<p class="bench-message" role="status">${esc(wui.msg)}</p>` : ''}
      <div class="bw-actions"><button type="button" class="btn primary small" data-bw-check>${wui.correction ? '對照（訂正不記分）' : '對照評分'}</button>${!wui.correction && list.length > 1 ? '<button type="button" class="btn quiet small" data-bw-skip>換一題</button>' : ''}</div>
      ${wui.correction ? '' : '<p class="bench-fine">按下「對照評分」後，這次的答案就固定下來計分；看過參考譯文後的修改只算訂正。</p>'}
    </section>`;
  }
  const res = checkTranslation(item, wui.text);
  if (wui.modes.length !== res.units.length) wui.modes = defaultModes(res);
  const pts = unitPoints(item);
  const locked = !!wui.saved || wui.stage === 'done';
  const units = res.units.map((u, i) => ({...u, pts: pts[i], ...wui.modes[i]}));
  let scoreLine;
  if (gsat) {
    const s = gsatTranslationScore({units, other: wui.other, capital: res.capital, endPunct: res.endPunct});
    scoreLine = `<p class="bw-score"><b>${half(s)}</b> / 4 分<small>（片段配分由本站平均分配，官方未公布本題配分；片段裡每個錯扣 0.5，扣到該片段 0 分為止，漏譯的片段不得分；其他錯誤每個 −0.5${res.capital ? '' : '；句首未大寫 −0.5'}${res.endPunct ? '' : '；句尾標點 −0.5'}）</small></p>`;
  } else {
    const suggested = suggestTveBand(tveCounts(res, wui.modes, wui.other));
    const band = Number.isInteger(wui.band) ? wui.band : suggested;
    scoreLine = `<fieldset class="bw-bandpick"><legend>對照指標選一個級分（系統建議 ${suggested}）</legend>${TVE_BANDS.translation.map(([n, t]) => `<label class="bw-band-opt${band === n ? ' is-on' : ''}"><input type="radio" name="bw-band" value="${n}" data-bw-band${band === n ? ' checked' : ''}${locked ? ' disabled' : ''}><b>${n}</b><span>${esc(t)}</span></label>`).join('')}</fieldset>`;
  }
  const blocked = altMissing(wui.modes);
  return `<section class="bench-card bw-task" aria-labelledby="bw-task-title">${head}
    <h2 id="bw-task-title" class="bw-zh">${esc(item.zh)}</h2>
    <div class="bw-mine"><span class="bench-kicker">你寫的${wui.correction ? '（訂正）' : ''}</span><p lang="en">${esc(wui.text)}</p></div>
    ${res.chinese ? '<p class="bw-warn">答案裡還有中文字：正式考試整句都要寫英文。</p>' : ''}
    <h3>標的片段（閱卷重點詞句）比對</h3>
    <p class="bench-fine">✓ 只代表系統找到對應的說法，片段裡的文法仍要自己檢查；沒找到的不一定錯，用了別的正確說法要寫出來。不確定就選「錯或漏」。</p>
    <ol class="bw-units">${units.map((u, i) => {
      const opts = MODE_LABELS[u.found ? 'found' : 'miss'];
      const needAlt = u.mode === 'alt' || u.mode === 'alt1';
      return `<li class="${u.found ? 'is-found' : 'is-miss'}"><div><b>${esc(u.zh)}</b>${u.found ? '<span class="bw-ok">✓ 有對應說法</span>' : '<span class="bw-no">沒找到</span>'}${gsat ? `<small class="bw-pts">配分 ${half(u.pts)}</small>` : ''}</div>
        ${u.found ? '' : `<small>參考說法：${u.accept.slice(0, 3).map(a => `<code>${esc(exampleOf(a))}</code>`).join(' ')}</small>`}
        <label class="bw-mode"><span class="sr-only">${esc(u.zh)} 的判斷</span><select data-bw-mode="${i}"${locked ? ' disabled' : ''}>${opts.map(([v, l]) => `<option value="${v}"${u.mode === v ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
        ${needAlt ? `<label class="bw-alt">你用的說法<input data-bw-alt="${i}" value="${esc(u.alt)}" maxlength="60" lang="en" autocomplete="off"${locked ? ' disabled' : ''}></label>` : ''}</li>`;
    }).join('')}</ol>
    <details class="bw-details"><summary>看系統比對的全部寫法</summary><p class="bench-fine">斜線＝擇一，括號＝可省略，…＝中間可以插入幾個字。</p>
      <ul class="bw-patterns">${res.units.map(u => `<li><b>${esc(u.zh)}</b> ${u.accept.map(a => `<code>${esc(a)}</code>`).join(' ')}</li>`).join('')}</ul></details>
    ${res.traps.length ? `<div class="bw-warn"><p>系統抓到常見錯誤（已先算進下方錯誤數，可自行調整）：</p><ul>${res.traps.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>` : ''}
    <ul class="bw-mech"><li class="${res.capital ? 'is-ok' : 'is-bad'}">${res.capital ? '✓' : '✗'} 句首大寫</li><li class="${res.endPunct ? 'is-ok' : 'is-bad'}">${res.endPunct ? '✓' : '✗'} 句尾標點</li></ul>
    <div class="bw-other"><span>片段以外的拼字或文法錯誤（同一種錯只算一次）</span>
      <div class="bw-stepper"><button type="button" class="btn quiet small" data-bw-other="-1" aria-label="減少一個錯誤"${locked || wui.other <= 0 ? ' disabled' : ''}>－</button><output aria-live="polite">${wui.other}</output><button type="button" class="btn quiet small" data-bw-other="1" aria-label="增加一個錯誤"${locked || wui.other >= 8 ? ' disabled' : ''}>＋</button></div></div>
    ${scoreLine}
    <div class="bw-refs"><h3>參考譯文</h3><ul>${item.refs.map(r => `<li lang="en">${esc(r)}</li>`).join('')}</ul><p class="bw-tip">💡 ${esc(item.tip)}</p></div>
    ${wui.stage === 'done' || wui.saved ? afterSaved('trans')
      : wui.correction ? `<div class="bw-actions"><button type="button" class="btn primary small" data-bw-correct-done>訂正完成</button></div>`
        : `${blocked ? '<p class="bench-fine">選了「別的說法」的片段，請先寫出你用的說法。</p>' : ''}<div class="bw-actions"><button type="button" class="btn primary small" data-bw-save${blocked ? ' disabled' : ''}>記錄這次分數</button></div>`}
  </section>`;
}

const FILL_LABEL = {right: '正確', partial: '部分正確', near: '拼字接近', wrong: '錯誤', empty: '空白', nohint: '少了字首'};
function fillView(state, now) {
  const list = itemsOf('tve', 'fill');
  const item = pickItem(state, 'tve', 'fill', now);
  if (!item) return emptyDone(list, state, '填充');
  const r = wui.fillResult;
  // 試題本把字首印在空格前；這裡改放進輸入框提示，避免重複打字首。
  const parts = item.en.split(/\{(\d)\}/).map((p, i, all) => i % 2 === 0 && i + 1 < all.length ? p.slice(0, p.length - item.blanks[Number(all[i + 1])].hint.length) : p);
  const sentence = parts.map((p, i) => {
    if (i % 2 === 0) return esc(p);
    const k = Number(p);
    const b = item.blanks[k];
    if (r) return `<span class="bw-filled is-${r.results[k]}">${esc(wui.fill[k] || '＿＿')}</span>`;
    return `<label class="bw-blank"><span class="sr-only">空格 ${k + 1}，寫出 ${b.hint} 開頭的完整單字</span><span aria-hidden="true">${'①②'[k]}</span><input data-bw-blank="${k}" value="${esc(wui.fill[k])}" placeholder="${b.hint}…" maxlength="24" autocomplete="off" autocapitalize="off" spellcheck="false"></label>`;
  }).join('');
  const right = r ? r.results.filter(x => x === 'right').length : 0;
  return `<section class="bench-card bw-task" aria-labelledby="bw-task-title">${itemHead(item, list, state, '填充')}
    <h2 id="bw-task-title" class="bw-zh">${esc(item.zh)}</h2>
    <p class="bench-fine">依中文提示，在空格寫出完整單字（含提示的字首，例如提示 r 就寫 reduce）；每格限填一字。</p>
    <p class="bw-sentence" lang="en">${sentence}</p>
    ${r ? `<ol class="bw-units">${item.blanks.map((b, k) => `<li class="${r.results[k] === 'right' ? 'is-found' : 'is-miss'}"><div><b>${'①②'[k]}</b><span class="${r.results[k] === 'right' ? 'bw-ok' : 'bw-no'}">${FILL_LABEL[r.results[k]]}</span></div><small>答案：${b.accept.map(a => `<code>${esc(a)}</code>`).join(' ')}${r.results[k] === 'nohint' ? `・正式考試要寫出含字首 ${esc(b.hint)} 的完整單字` : ''}${r.results[k] === 'partial' ? '・字形變化錯，閱卷可能算部分正確' : ''}${r.results[k] === 'near' ? '・如果你只是拼錯，閱卷可能算部分正確；如果寫的是另一個字就是錯誤（本站以錯誤計）' : ''}</small></li>`).join('')}</ol>
      <p class="bw-score"><b>${r.band}</b> 級分<small>（全對 ${right} 格 × 2 分＝${right * 2} 分；「部分正確」可得幾分官方未公布）</small></p>
      <p class="bw-tip">💡 ${esc(item.note)}</p>${afterSaved('fill')}`
    : `${wui.msg ? `<p class="bench-message" role="status">${esc(wui.msg)}</p>` : ''}<div class="bw-actions"><button type="button" class="btn primary small" data-bw-fill-check>檢查</button>${wui.correction ? '' : '<button type="button" class="btn quiet small" data-bw-skip>換一題</button>'}</div>`}
  </section>`;
}

function orderView(state, now) {
  const list = itemsOf('tve', 'order');
  const item = pickItem(state, 'tve', 'order', now);
  if (!item) return emptyDone(list, state, '句子重組');
  const r = wui.orderResult;
  const pool = orderPool(item).filter(i => !wui.order.includes(i));
  const built = wui.order.map((c, pos) => r ? `<span class="bw-tile is-placed">${esc(item.chunks[c])}</span>` : `<button type="button" class="bw-tile is-placed" data-bw-unchunk="${pos}" aria-label="移除：${esc(item.chunks[c])}">${esc(item.chunks[c])}</button>`).join('');
  const ready = wui.order.length === item.chunks.length && wui.punct;
  const verdict = r && (r.orderOk ? (r.punctOk ? '完全正確・4 級分' : '順序正確，但句尾標點不對・約 3 級分') : `順序不對・約 ${r.band} 級分（本站依相對順序推估，閱卷依句構判斷）`);
  return `<section class="bench-card bw-task" aria-labelledby="bw-task-title">${itemHead(item, list, state, '句子重組')}
    <h2 id="bw-task-title" class="bw-zh">${esc(item.zh)}</h2>
    <p class="bench-fine">依序點選 5 段字詞組成完整句子，再選句尾標點；不能增減或改變字詞。點已排好的字詞可以拿回來。</p>
    <div class="bw-line" aria-label="你排的句子" lang="en">${built || '<span class="bw-placeholder">從下面依序點選</span>'}${wui.punct ? `<span class="bw-punct-mark">${esc(wui.punct)}</span>` : ''}</div>
    ${r ? '' : `<div class="bw-pool" aria-label="提示字詞" lang="en">${pool.map(i => `<button type="button" class="bw-tile" data-bw-chunk="${i}">${esc(item.chunks[i])}</button>`).join('')}</div>
    <div class="bw-punct" role="group" aria-label="句尾標點">${['.', '?', '!'].map(p => `<button type="button" class="bw-chip${wui.punct === p ? ' is-on' : ''}" aria-pressed="${wui.punct === p}" data-bw-punct="${esc(p)}">${p === '.' ? '句號 .' : p === '?' ? '問號 ?' : '驚嘆號 !'}</button>`).join('')}</div>
    <div class="bw-actions"><button type="button" class="btn primary small" data-bw-order-check${ready ? '' : ' disabled'}>檢查</button><button type="button" class="btn quiet small" data-bw-order-reset${wui.order.length || wui.punct ? '' : ' disabled'}>重排</button></div>`}
    ${r ? `<div class="bench-feedback ${r.orderOk && r.punctOk ? 'is-good' : 'is-bad'}"><p><strong>${verdict}</strong></p>
      <p lang="en">正確句子：${esc(item.chunks.join(' ') + item.punct)}</p><p>💡 ${esc(item.note)}</p></div>${afterSaved('order')}` : ''}
  </section>`;
}

function dimPicker(prefix, s, locked = false) {
  return ESSAY_DIMS.map(d => {
    const v = s[d.id];
    return `<fieldset class="bw-dim"><legend>${d.label}${Number.isInteger(v) ? `<span class="bench-pill">${v} 分・${DIM_LEVEL_NAMES[DIM_LEVEL(v)].replace(/（.*）/, '')}</span>` : ''}</legend>
      <div class="bw-dim-opts">${[5, 4, 3, 2, 1, 0].map(n => `<label class="bw-num${v === n ? ' is-on' : ''}"><input type="radio" name="${prefix}-${d.id}" value="${n}" data-bw-dim="${d.id}"${v === n ? ' checked' : ''}${locked ? ' disabled' : ''}><span>${n}</span></label>`).join('')}</div>
      <small>${Number.isInteger(v) ? esc(d.levels[DIM_LEVEL(v)]) : '5–4 優・3 可・2–1 差・0 劣'}</small></fieldset>`;
  }).join('');
}
function dedPicker(ded, locked = false, note = '') {
  return `<fieldset class="bw-ded"><legend>扣分與零分（未分段、字數不足同時發生只扣 1 分）</legend>
    <label><input type="checkbox" data-bw-ded="para"${ded.para ? ' checked' : ''}${locked ? ' disabled' : ''}> 未分段（−1）</label>
    <label><input type="checkbox" data-bw-ded="words"${ded.words ? ' checked' : ''}${locked ? ' disabled' : ''}> 字數明顯不足（−1）</label>
    <label><input type="checkbox" data-bw-ded="zero"${ded.zero ? ' checked' : ''}${locked ? ' disabled' : ''}> 零分情形</label>
    <small>零分情形：${esc(ZERO_CASES)}。${note}</small></fieldset>`;
}
function totalLine(s, ded, holistic = null) {
  const t = essayTotal(s, ded);
  if (!t) return '<p class="bench-fine">四項都選好後會算出總分。</p>';
  const h = Number.isInteger(holistic) ? `<small>你的第一印象 ${holistic} 分，四項檢核後 ${t.total} 分${Math.abs(holistic - t.total) >= 2 ? '：差 2 分以上，回頭看是哪一項跟第一印象不一致' : ''}。</small>` : '';
  return `<p class="bw-score"><b>${t.total}</b> / 20 分・${t.band.label}（${t.band.range}）<small>${t.zero ? '零分情形，全部以 0 分計' : `四項 ${t.sum}${t.deduction ? ' − 扣分 1' : ''}`}</small>${h}</p>`;
}
function holisticPicker(value, locked = false) {
  return `<label class="bw-holistic">先讀完全文，給一個整體分數（0–20 的整數，可略過）<select data-bw-holistic${locked ? ' disabled' : ''}><option value="">略過</option>${Array.from({length: 21}, (_, i) => 20 - i).map(n => `<option value="${n}"${value === n ? ' selected' : ''}>${n}</option>`).join('')}</select></label>`;
}

function calibView(state) {
  const sample = wui.calibId && SAMPLES.get(wui.calibId);
  const stats = calibrationStats(state);
  if (!sample) {
    return `<section class="bench-card" aria-labelledby="bw-calib-title"><div class="bench-card-head"><h2 id="bw-calib-title">作文評分練習：先當閱卷老師</h2>
      <p>先用官方四項指標替別人的作文打分，再對照參考分數。Sadler（1989）指出：學生要先知道好作品的標準，才能比較自己的作品並改進。Andrade、Du 與 Wang（2008）對國小三、四年級的研究發現：先讀範例、列出好作文的條件，再用規準自評並修改，作文品質會進步。這個練習依這些觀點設計，不是重做那些研究。</p>
      <p class="bench-fine">樣本作文為本站原創，有高有低、順序打亂；參考分數由本站依官方指標評定，不是大考中心的評分。</p></div>
      ${stats ? `<p class="bw-calib-sum">已評 ${stats.count} 篇，每項平均和參考差 ${stats.mean.toFixed(1)} 分。${biasLine(stats) ? `${biasLine(stats)}。` : '各項沒有明顯偏高或偏低。'}</p>` : ''}
      ${CALIBRATION_SETS.map(set => `<div class="bw-set"><h3>${esc(set.title)}</h3><p class="bench-fine">${esc(set.prompt)}</p>
        <div class="bw-actions">${shownEssays(set).map((e, i) => { const done = state.calib[e.id]; return `<button type="button" class="btn ${done ? 'quiet' : 'secondary'} small" data-bw-calib="${e.id}">樣本 ${i + 1}${done ? '・已評' : ''}</button>`; }).join('')}</div></div>`).join('')}
    </section>`;
  }
  const done = wui.calib.done;
  const ref = sample.ref;
  const words = countWords(sample.text);
  const idx = shownEssays(sample.set).findIndex(e => e.id === sample.id) + 1;
  const compare = done ? (() => {
    const mine = essayTotal(wui.calib.s, wui.calib.ded);
    const theirs = essayTotal(ref, sample.ded);
    return `<div class="bench-trend-wrap"><table class="bench-trend"><thead><tr><th scope="col">項目</th><th scope="col">你給</th><th scope="col">參考</th><th scope="col">理由</th></tr></thead><tbody>
      ${ESSAY_DIMS.map(d => { const diff = wui.calib.s[d.id] - ref[d.id]; return `<tr><th scope="row">${d.label}</th><td>${wui.calib.s[d.id]}${diff ? `<small class="bw-diff">（${diff > 0 ? '+' : ''}${diff}）</small>` : ' ✓'}</td><td>${ref[d.id]}</td><td class="bw-why">${esc(sample.why[d.id])}</td></tr>`; }).join('')}
      <tr><th scope="row">總分</th><td>${mine.total}（${mine.band.label}）</td><td>${theirs.total}（${theirs.band.label}）</td><td class="bw-why">${sample.ded.para || sample.ded.words ? `參考扣分：${[sample.ded.para && '未分段', sample.ded.words && '字數明顯不足'].filter(Boolean).join('、')}（只扣 1 分）。` : '參考不扣分。'}</td></tr>
    </tbody></table></div>`;
  })() : '';
  return `<section class="bench-card bw-task" aria-labelledby="bw-task-title">
    <div class="bw-item-head"><span class="bench-kicker">作文評分練習・${esc(sample.set.title)}・樣本 ${idx}</span><button type="button" class="btn quiet small" data-bw-calib-back>回到樣本列表</button></div>
    <p class="bench-fine" id="bw-task-title">${esc(sample.set.prompt)}</p>
    <article class="bw-essay" lang="en">${paras(sample.text)}</article>
    <p class="bench-fine">${words} 個單詞・${sample.text.split(/\n+/).filter(p => p.trim()).length} 段</p>
    <h3>${done ? '你的評分與參考分數' : '先自己評：四項各給幾分？'}</h3>
    ${done ? compare : `<div class="bw-dims">${dimPicker('bw-c', wui.calib.s)}</div>${dedPicker(wui.calib.ded)}${totalLine(wui.calib.s, wui.calib.ded)}
      <div class="bw-actions"><button type="button" class="btn primary small" data-bw-calib-submit${essayTotal(wui.calib.s, wui.calib.ded) ? '' : ' disabled'}>對照參考分數</button></div>`}
    ${done ? `<div class="bw-actions">${nextSampleButton(state, sample)}<button type="button" class="btn quiet small" data-bw-calib-back>回到樣本列表</button></div>` : ''}
  </section>`;
}
function nextSampleButton(state, sample) {
  const all = CALIBRATION_SETS.flatMap(shownEssays);
  const next = all.find(e => !state.calib[e.id] && e.id !== sample.id);
  return next ? `<button type="button" class="btn primary small" data-bw-calib="${next.id}">評下一篇</button>` : '';
}

function essayChecks(text, p) {
  const st = essayStats(text, p.topic || []);
  return {st, rows: [
    [st.words >= 120, st.words >= 120 ? `${st.words} 個單詞` : `${st.words} 個單詞：少於題目要求的 120。本站以 ${THIN_WORDS} 個單詞作為「明顯不足」的參考線（官方沒有公布確切字數）${st.words < THIN_WORDS ? '，已先幫你勾選扣分，可自行判斷' : ''}。`],
    [st.paragraphs >= 2, st.paragraphs < 2 ? `${st.paragraphs} 段：未分段會扣 1 分` : `${st.paragraphs} 段${st.paragraphs > 2 ? '（多寫段落不扣分，確認兩個任務都有完成）' : ''}`],
    [st.lowerStarts === 0, st.lowerStarts ? `${st.lowerStarts} 個句子開頭沒有大寫` : '句首都有大寫'],
    [st.lowerI === 0, st.lowerI ? `代名詞 I 寫成小寫 i：${st.lowerI} 處` : '代名詞 I 都有大寫'],
    [st.noEndParas === 0, st.noEndParas ? `${st.noEndParas} 段的最後沒有句尾標點` : '段落結尾都有標點'],
    [!st.chinese, st.chinese ? '裡面還有中文字' : '沒有中文字'],
    [!st.repeats.length, st.repeats.length ? `重複較多：${st.repeats.map(([w, n]) => `${w}（${n} 次）`).join('、')}（主題關鍵字重複是正常的；看看形容詞、動詞能不能換）` : '沒有明顯重複的形容詞或動詞']
  ]};
}
function essayView(state, now) {
  const e = wui.essay;
  if (e.rescore) return rescoreView(state, now);
  if (e.stage === 'pick' || !PROMPTS.has(e.prompt)) {
    return `<section class="bench-card" aria-labelledby="bw-essay-title"><div class="bench-card-head"><h2 id="bw-essay-title">寫一篇學測作文，再依規準自評</h2>
      <p>學測英文全卷 100 分鐘，作文沒有規定時間；練習建議限時 30–35 分鐘寫完兩段、至少 120 個單詞。建議先做過「作文評分練習」。寫完系統先檢查字數、段落、大小寫與標點，再由你依四項指標給分，然後依自評修改一次。</p>
      <p class="bench-fine">針對 1–8 年級的後設分析發現，教學生用規準自評，寫作進步的效果量約 0.62，老師回饋約 0.87（Graham, Hebert &amp; Harris, 2015）；高中生的研究較少，有機會仍請老師看一次。</p></div>
      ${state.draft ? `<p class="bw-draft">有一篇未完成的草稿（${esc(PROMPTS.get(state.draft.prompt).title)}，${countWords(state.draft.text)} 個單詞）。<button type="button" class="btn secondary small" data-bw-prompt="${state.draft.prompt}">繼續寫</button></p>` : ''}
      <div class="bw-prompts">${ESSAY_PROMPTS.map(p => { const n = state.essays.filter(x => x.prompt === p.id).length; return `<button type="button" class="bw-prompt" data-bw-prompt="${p.id}"><strong>${esc(p.title)}</strong><small>${esc(p.prompt.slice(0, 46))}…</small>${n ? `<span class="bench-pill">寫過 ${n} 篇</span>` : ''}</button>`; }).join('')}</div>
    </section>`;
  }
  const p = PROMPTS.get(e.prompt);
  const promptBlock = `<p>${esc(p.prompt)}</p>${p.picture ? '<p class="bench-fine">實際考試是看圖寫作；這裡用文字描述圖片，請用自己的話描述，不要逐字翻譯題目。</p>' : ''}${p.table ? `<div class="bench-trend-wrap"><table class="bench-trend bw-data"><caption>${esc(p.table.caption)}（本站虛構數據）</caption><tbody>${p.table.rows.map(([a, b]) => `<tr><th scope="row">${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</tbody></table></div>` : ''}`;
  if (e.stage === 'write') {
    const st = essayStats(e.text);
    return `<section class="bench-card bw-task" aria-labelledby="bw-task-title">
      <div class="bw-item-head"><span class="bench-kicker">${e.revising ? '依自評修改' : '寫作文'}・${esc(p.title)}</span><button type="button" class="btn quiet small" data-bw-essay-back>換題目</button></div>
      <h2 id="bw-task-title" class="sr-only">${esc(p.title)}</h2>${promptBlock}
      ${e.revising ? '<p class="bw-draft">對照剛才的自評修改：先補完沒完成的任務，再改錯最多的那一項。修改後再自評，會存成新的一篇。</p>' : ''}
      <details class="bw-details"><summary>先花 3 分鐘列重點（可省略）</summary>
        <label class="bw-label" for="bw-plan-0">第一段要寫</label><textarea id="bw-plan-0" class="bw-input" rows="2" maxlength="300" data-bw-plan="0">${esc(e.plan[0])}</textarea>
        <label class="bw-label" for="bw-plan-1">第二段要寫</label><textarea id="bw-plan-1" class="bw-input" rows="2" maxlength="300" data-bw-plan="1">${esc(e.plan[1])}</textarea></details>
      <label class="bw-label" for="bw-essay">作文（換行就是新段落）</label>
      <textarea id="bw-essay" class="bw-input bw-essay-input" rows="14" maxlength="${ESSAY_MAX_CHARS}" spellcheck="false" lang="en" data-bw-essay>${esc(e.text)}</textarea>
      <p class="bw-count" data-bw-count aria-live="polite">${countLine(st)}</p>
      ${wui.msg ? `<p class="bench-message" role="status">${esc(wui.msg)}</p>` : ''}
      <div class="bw-actions"><button type="button" class="btn primary small" data-bw-essay-score>寫完了，開始自評</button></div>
      <p class="bench-fine">草稿會自動存在這台裝置。</p>
    </section>`;
  }
  const {st, rows} = essayChecks(e.text, p);
  if (!e.ded) e.ded = autoDeductions(e.text);
  const saved = e.stage === 'done';
  const stats = calibrationStats(state);
  const taskWarn = Number.isInteger(e.s.content) && e.s.content >= 4 && e.tasks.length < p.tasks.length;
  return `<section class="bench-card bw-task" aria-labelledby="bw-task-title">
    <div class="bw-item-head"><span class="bench-kicker">自評・${esc(p.title)}</span>${saved ? '' : '<button type="button" class="btn quiet small" data-bw-essay-edit>回去修改</button>'}</div>
    <h2 id="bw-task-title" class="sr-only">${esc(p.title)} 自評</h2>
    <details class="bw-details"><summary>看題目</summary>${promptBlock}</details>
    <article class="bw-essay" lang="en">${paras(e.text)}</article>
    <h3>系統先檢查</h3>
    <ul class="bw-checks">${rows.map(([ok, t]) => `<li class="${ok ? 'is-ok' : 'is-bad'}"><span aria-hidden="true">${ok ? '✓' : '!'}</span>${esc(t)}</li>`).join('')}</ul>
    <p class="bench-fine">用到的轉承語：${st.connectors.length ? esc(st.connectors.join('、')) : '沒有'}（評分看是否用得恰當，不是數量）。</p>
    <h3>有沒有完成題目要求？</h3>
    <ul class="bw-tasks">${p.tasks.map((t, i) => `<li><label><input type="checkbox" data-bw-task="${i}"${e.tasks.includes(i) ? ' checked' : ''}${saved ? ' disabled' : ''}> ${esc(t)}</label></li>`).join('')}</ul>
    ${taskWarn ? '<p class="bw-warn">還有任務沒完成，「內容」通常拿不到優（5–4）。</p>' : ''}
    <h3>依規準給自己打分</h3>
    ${stats && biasLine(stats) ? `<p class="bench-fine">提醒：你在評分練習中${biasLine(stats)}，自評時留意。</p>` : ''}
    ${holisticPicker(e.holistic, saved)}
    <div class="bw-dims">${dimPicker('bw-e', e.s, saved)}</div>${dedPicker(e.ded, saved)}${totalLine(e.s, e.ded, e.holistic)}
    ${saved ? `<div class="bw-saved" role="status"><p>已存檔。下一步：依自評修改一次；${RESCORE_GAP_HOURS} 小時後可以在「紀錄」重新評一次（紀錄裡先不顯示這次的分數）。</p>
      <div class="bw-refs"><h3>高分寫法提示</h3><ul>${p.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
      <div class="bw-actions"><button type="button" class="btn primary small" data-bw-revise>依自評修改一次</button><button type="button" class="btn quiet small" data-bw-essay-back>換一題寫</button><button type="button" class="btn quiet small" data-bw-view="log">看紀錄</button></div></div>`
    : `<div class="bw-actions"><button type="button" class="btn primary small" data-bw-essay-save${essayTotal(e.s, e.ded) ? '' : ' disabled'}>存檔這篇</button></div>`}
  </section>`;
}
function countLine(st) {
  return `<b>${st.words}</b>／120 個單詞・段落 <b>${st.paragraphs}</b>／2・句子 ${st.sentences}${st.sentences ? `・平均 ${st.avg} 個單詞一句` : ''}`;
}
function rescoreView(state, now) {
  const e = wui.essay;
  const essay = state.essays.find(x => x.id === e.rescore);
  if (!essay) { e.rescore = null; return essayView(state, now); }
  const p = PROMPTS.get(essay.prompt);
  const done = e.stage === 'redone';
  const first = essay.scores[0];
  const last = essay.scores.at(-1);
  return `<section class="bench-card bw-task" aria-labelledby="bw-task-title">
    <div class="bw-item-head"><span class="bench-kicker">重新評一次・${esc(p.title)}・${fmtDate(essay.at)} 寫的</span><button type="button" class="btn quiet small" data-bw-view="log">回紀錄</button></div>
    <h2 id="bw-task-title" class="sr-only">重新評一次</h2>
    <p class="bench-fine">隔一段時間再讀，比較容易看見當下沒發現的問題。先不看上次的分數，重新給分。</p>
    <article class="bw-essay" lang="en">${paras(essay.text)}</article>
    ${done ? `<div class="bench-trend-wrap"><table class="bench-trend"><thead><tr><th scope="col">項目</th><th scope="col">第一次</th><th scope="col">這次</th></tr></thead><tbody>
      ${ESSAY_DIMS.map(d => `<tr><th scope="row">${d.label}</th><td>${first.s[d.id]}</td><td>${last.s[d.id]}</td></tr>`).join('')}
      <tr><th scope="row">總分</th><td>${essayTotal(first.s, first.ded).total}</td><td>${essayTotal(last.s, last.ded).total}</td></tr></tbody></table></div>
      <p class="bench-fine">兩次差 2 分以上的項目，回頭對照指標文字和樣本作文，找出是哪一次看走眼。</p>
      <div class="bw-actions"><button type="button" class="btn primary small" data-bw-view="log">回紀錄</button></div>`
    : `${holisticPicker(e.holistic)}<div class="bw-dims">${dimPicker('bw-r', e.s)}</div>${dedPicker(e.ded)}${totalLine(e.s, e.ded, e.holistic)}
      <div class="bw-actions"><button type="button" class="btn primary small" data-bw-rescore-save${essayTotal(e.s, e.ded) ? '' : ' disabled'}>存下這次的分數</button></div>`}
  </section>`;
}

function logView(state, examId, now) {
  const kinds = VIEWS[examId].filter(([id]) => KINDS[`${examId}:${id}`]);
  const unit = id => id === 'mixed' ? '/ 10 分' : examId === 'gsat' && id === 'trans' ? '分' : '級分';
  const blocks = kinds.map(([id, label]) => {
    const list = itemsOf(examId, id);
    const done = list.filter(i => state.items[i.id]);
    if (!done.length) return `<div class="bw-log-block"><h3>${label}</h3><p class="bench-fine">還沒練過。</p></div>`;
    return `<div class="bw-log-block"><h3>${label}・練過 ${done.length} / ${list.length} 題</h3>
      <div class="bench-trend-wrap"><table class="bench-trend"><thead><tr><th scope="col">題目</th><th scope="col">最近</th><th scope="col">最佳</th><th scope="col">下次</th></tr></thead><tbody>
      ${done.map(i => { const r = state.items[i.id]; return `<tr><th scope="row">${esc(i.zh)}</th><td>${half(r.last)} ${unit(id)}</td><td>${half(r.best)}</td><td>${r.due <= now ? '<b>到期</b>' : fmtDate(r.due)}</td></tr>`; }).join('')}
      </tbody></table></div></div>`;
  }).join('');
  let essays = '';
  if (examId === 'gsat') {
    const stats = calibrationStats(state);
    essays = `<div class="bw-log-block"><h3>作文（最多保留最近 ${MAX_ESSAYS} 篇）</h3>
      ${state.essays.length ? `<ul class="bw-essay-log">${state.essays.map(x => {
        const totals = x.scores.map(s => essayTotal(s.s, s.ded).total);
        const shown = x.scores.length > 1 ? `自評 ${totals.join(' → ')} 分（${bandOf(totals.at(-1)).label}）` : '已自評（重新評完才顯示分數）';
        return `<li><div><strong>${esc(PROMPTS.get(x.prompt).title)}</strong><small>${fmtDate(x.at)}・${countWords(x.text)} 個單詞</small></div>
          <span>${shown}</span>
          ${canRescore(x, now) ? `<button type="button" class="btn secondary small" data-bw-rescore="${esc(x.id)}">重新評一次</button>` : x.scores.length < 3 ? `<small class="bench-fine">寫完 ${RESCORE_GAP_HOURS} 小時後可重新評</small>` : ''}</li>`;
      }).join('')}</ul>` : '<p class="bench-fine">還沒有存檔的作文。</p>'}
      <h3>評分眼光</h3>${stats ? `<p>已評 ${stats.count} 篇樣本作文，每項平均和參考差 ${stats.mean.toFixed(1)} 分（越接近 0，表示越接近本站參考分數）。</p>` : '<p class="bench-fine">還沒做作文評分練習。</p>'}</div>`;
  }
  return `<section class="bench-card" aria-labelledby="bw-log-title"><div class="bench-card-head"><h2 id="bw-log-title">非選擇題紀錄</h2><p>紀錄只存在這台裝置，並納入全站備份。</p></div>${blocks}${essays}</section>`;
}

function inner(state, examId, now) {
  const view = wui.view;
  const panel = view === 'mixed' ? mixedView(state, now)
    : view === 'trans' ? transView(state, examId, now)
    : view === 'fill' ? fillView(state, now)
      : view === 'order' ? orderView(state, now)
        : view === 'calib' ? calibView(state)
          : view === 'essay' ? essayView(state, now)
            : logView(state, examId, now);
  return `${rulesCard(examId)}${subnav(examId, state, now)}${panel}`;
}
export function writingPanel(examId, storage = browserStorage(), now = Date.now()) {
  if (!WRITING_EXAMS.includes(examId)) return '';
  if (!wui || wui.exam !== examId) wui = freshUi(examId);
  const state = readWriting(storage);
  return `<div class="bw" data-bw>${inner(state, examId, now)}</div>`;
}

// ───────── 互動 ─────────
export function bindWriting(el, storage = browserStorage()) {
  let draftTimer = null;
  const host = () => el.querySelector('[data-bw]');
  const persist = state => { if (!saveWriting(storage, state)) wui.msg = '這個瀏覽器目前無法儲存，重新整理後紀錄會消失。'; };
  const repaint = (focus = '') => {
    const h = host();
    if (!h || !wui) return;
    const y = globalThis.scrollY;
    h.innerHTML = inner(readWriting(storage), wui.exam, Date.now());
    const t = focus && h.querySelector(focus);
    if (t) {
      if (!t.matches('a[href], button, input, textarea, select, [tabindex]')) t.setAttribute('tabindex', '-1');
      t.focus({preventScroll: true}); t.scrollIntoView({block: 'nearest'});
    } else if (Number.isFinite(y)) globalThis.scrollTo?.(0, y);
  };
  const resetItem = () => Object.assign(wui, {stage: 'answer', text: '', modes: [], other: 0, band: null, saved: null, correction: false, fill: ['', ''], fillResult: null, order: [], punct: '', orderResult: null, mixed: {fill: ['', ''], picks: [], short: '', result: null, startedAt: 0, elapsed: 0, pending: false}, msg: ''});
  const currentItem = () => ITEM_KIND.get(wui.itemId)?.item || null;
  const essayTarget = () => wui.view === 'calib' ? wui.calib : wui.essay;

  el.addEventListener('click', event => {
    const b = event.target.closest('button');
    if (!b || b.disabled || !host()?.contains(b) || !wui) return;
    const d = b.dataset;
    const state = readWriting(storage);
    if (d.bwView) { wui.view = d.bwView; wui.itemId = null; resetItem(); wui.essay = freshEssay(); if (d.bwView === 'calib') wui.calibId = null; repaint(`[data-bw-view="${d.bwView}"]`); return; }
    if ('bwSkip' in d || 'bwNext' in d) {
      const list = itemsOf(wui.exam, wui.view);
      const next = 'bwSkip' in d ? skipTarget(state, list, wui.itemId, Date.now()) : nextItem(state, list, Date.now(), wui.itemId);
      resetItem();
      wui.itemId = next?.id || '__none__';
      repaint('#bw-task-title'); return;
    }
    if ('bwAny' in d) {
      const list = itemsOf(wui.exam, wui.view);
      const pick = [...list].sort((a, b2) => (state.items[a.id]?.last ?? 0) - (state.items[b2.id]?.last ?? 0))[0];
      resetItem(); wui.itemId = pick?.id || null; repaint('#bw-task-title'); return;
    }
    // 看過答案後只能訂正，不記分
    if ('bwCorrect' in d) {
      const keep = wui.view === 'trans' ? wui.text : '';
      const id = wui.itemId;
      resetItem(); Object.assign(wui, {itemId: id, correction: true, text: keep});
      repaint(wui.view === 'trans' ? '#bw-answer' : wui.view === 'fill' ? '[data-bw-blank="0"]' : wui.view === 'mixed' ? '[data-bw-mblank="0"]' : '.bw-pool .bw-tile'); return;
    }
    // 混合題
    if ('bwMixedSubmit' in d) {
      const set = currentItem();
      if (!set) return;
      const m = wui.mixed;
      m.fill = [0, 1].map(k => (host().querySelector(`[data-bw-mblank="${k}"]`)?.value || '').slice(0, 24));
      m.short = (host().querySelector('#bw-short')?.value || '').slice(0, 120);
      m.picks = [...host().querySelectorAll('[data-bw-pick]:checked')].map(x => x.dataset.bwPick);
      if (!m.fill.some(v => v.trim()) && !m.picks.length && !m.short.trim()) { wui.msg = '先作答再交卷。'; repaint('[data-bw-mblank="0"]'); return; }
      m.result = scoreMixed(set, m);
      m.elapsed = m.startedAt ? Date.now() - m.startedAt : 0;
      m.pending = !wui.correction && set.short.mode === 'content' && !['right', 'empty'].includes(m.result.short.result);
      if (!wui.correction && !m.pending) { wui.saved = recordItem(state, set.id, m.result.total, Date.now(), `${m.fill.join(' / ')} | ${m.picks.join('')} | ${m.short}`); persist(state); }
      wui.msg = ''; repaint('.bw-sentence'); return;
    }
    if (d.bwCredit) {
      const set = currentItem();
      const m = wui.mixed;
      if (!set || !m.pending) return;
      m.result = scoreMixed(set, {...m, shortCredit: d.bwCredit === 'yes'});
      m.pending = false;
      wui.saved = recordItem(state, set.id, m.result.total, Date.now(), `${m.fill.join(' / ')} | ${m.picks.join('')} | ${m.short}${d.bwCredit === 'yes' ? ' (self-credited)' : ''}`);
      persist(state); repaint('.bw-saved'); return;
    }
    if ('bwCorrectDone' in d) { wui.stage = 'done'; repaint('.bw-saved'); return; }
    // 中譯英
    if ('bwCheck' in d) {
      const text = host().querySelector('#bw-answer')?.value || '';
      if (!/[A-Za-z]/.test(text)) { wui.text = text; wui.msg = '先寫出英文句子再對照。'; repaint('#bw-answer'); return; }
      const item = currentItem();
      Object.assign(wui, {text: text.slice(0, 400), stage: 'check', band: null, saved: null, msg: ''});
      const res = item ? checkTranslation(item, wui.text) : null;
      wui.modes = res ? defaultModes(res) : [];
      wui.other = res ? res.traps.length : 0;
      repaint('.bw-units'); return;
    }
    if (d.bwOther) { wui.other = Math.max(0, Math.min(8, wui.other + Number(d.bwOther))); repaint(`[data-bw-other="${d.bwOther}"]`); return; }
    if ('bwSave' in d) {
      const item = currentItem();
      if (!item || wui.saved || wui.correction || altMissing(wui.modes)) return;
      const res = checkTranslation(item, wui.text);
      const pts = unitPoints(item);
      const score = wui.exam === 'gsat'
        ? gsatTranslationScore({units: res.units.map((u, i) => ({pts: pts[i], ...wui.modes[i]})), other: wui.other, capital: res.capital, endPunct: res.endPunct})
        : (Number.isInteger(wui.band) ? wui.band : suggestTveBand(tveCounts(res, wui.modes, wui.other)));
      wui.saved = recordItem(state, item.id, score, Date.now(), wui.text);
      persist(state); repaint('.bw-saved'); return;
    }
    // 填充
    if ('bwFillCheck' in d) {
      const item = currentItem();
      if (!item) return;
      const values = [0, 1].map(k => host().querySelector(`[data-bw-blank="${k}"]`)?.value || '');
      wui.fill = values.map(v => v.slice(0, 24));
      if (values.every(v => !v.trim())) { wui.msg = '先填入答案再檢查。'; repaint('[data-bw-blank="0"]'); return; }
      const results = item.blanks.map((bl, k) => checkBlank(bl, values[k]));
      const band = fillBand(results);
      wui.fillResult = {results, band};
      if (!wui.correction) { wui.saved = recordItem(state, item.id, band, Date.now(), values.join(' / ')); persist(state); }
      repaint('.bw-score'); return;
    }
    // 句子重組
    if (d.bwChunk !== undefined) {
      const i = Number(d.bwChunk);
      if (!wui.order.includes(i)) wui.order.push(i);
      const rest = [...host().querySelectorAll('.bw-pool [data-bw-chunk]')].map(x => x.dataset.bwChunk).filter(x => x !== String(i));
      repaint(rest.length ? `[data-bw-chunk="${rest[0]}"]` : '[data-bw-punct="."]'); return;
    }
    if (d.bwUnchunk !== undefined) { wui.order.splice(Number(d.bwUnchunk), 1); repaint('.bw-pool .bw-tile'); return; }
    if (d.bwPunct) { wui.punct = d.bwPunct; repaint('[data-bw-order-check]'); return; }
    if ('bwOrderReset' in d) { wui.order = []; wui.punct = ''; repaint('.bw-pool .bw-tile'); return; }
    if ('bwOrderCheck' in d) {
      const item = currentItem();
      if (!item) return;
      const r = checkOrder(item, wui.order, wui.punct);
      wui.orderResult = r;
      if (!wui.correction) { wui.saved = recordItem(state, item.id, r.band, Date.now(), wui.order.map(i => item.chunks[i]).join(' ') + wui.punct); persist(state); }
      repaint('.bench-feedback'); return;
    }
    // 作文評分練習
    if (d.bwCalib) {
      if (!SAMPLES.has(d.bwCalib)) return;
      wui.calibId = d.bwCalib;
      const prev = state.calib[d.bwCalib];
      wui.calib = prev ? {s: {...prev.s}, ded: {...prev.ded}, done: true} : {s: {}, ded: {para: false, words: false, zero: false}, done: false};
      repaint('.bw-essay'); return;
    }
    if ('bwCalibBack' in d) { wui.calibId = null; repaint('#bw-calib-title'); return; }
    if ('bwCalibSubmit' in d) {
      if (!essayTotal(wui.calib.s, wui.calib.ded) || !SAMPLES.has(wui.calibId)) return;
      state.calib[wui.calibId] = {at: Date.now(), s: cleanScores(wui.calib.s), ded: cleanDed(wui.calib.ded)};
      wui.calib.done = true; persist(state); repaint('.bench-trend'); return;
    }
    // 寫作文
    if (d.bwPrompt) {
      if (!PROMPTS.has(d.bwPrompt)) return;
      const draft = state.draft?.prompt === d.bwPrompt ? state.draft : null;
      wui.essay = {...freshEssay(), prompt: d.bwPrompt, stage: 'write', text: draft?.text || '', plan: draft ? [...draft.plan] : ['', '']};
      wui.msg = ''; repaint('#bw-essay'); return;
    }
    if ('bwEssayBack' in d) { wui.essay = freshEssay(); repaint('#bw-essay-title'); return; }
    if ('bwEssayScore' in d) {
      const text = host().querySelector('#bw-essay')?.value || wui.essay.text;
      wui.essay.text = text.slice(0, ESSAY_MAX_CHARS);
      if (countWords(text) < 20) { wui.msg = '至少寫幾句再開始自評。'; repaint('#bw-essay'); return; }
      Object.assign(wui.essay, {stage: 'score', ded: null, s: {}, tasks: [], holistic: null});
      wui.msg = ''; repaint('.bw-checks'); return;
    }
    if ('bwEssayEdit' in d) { wui.essay.stage = 'write'; repaint('#bw-essay'); return; }
    if ('bwEssaySave' in d) {
      const e = wui.essay;
      if (!essayTotal(e.s, e.ded)) return;
      if (!saveEssay(state, {prompt: e.prompt, text: e.text, scores: e.s, ded: e.ded, tasks: e.tasks.length, holistic: e.holistic}, Date.now())) return;
      e.stage = 'done'; persist(state); repaint('.bw-saved'); return;
    }
    if ('bwRevise' in d) {
      Object.assign(wui.essay, {stage: 'write', revising: true, s: {}, ded: null, tasks: [], holistic: null});
      repaint('#bw-essay'); return;
    }
    if (d.bwRescore) {
      const essay = state.essays.find(x => x.id === d.bwRescore);
      if (!essay || !canRescore(essay)) return;
      wui.view = 'essay';
      wui.essay = {...freshEssay(), rescore: essay.id, stage: 'redo', ded: autoDeductions(essay.text)};
      repaint('.bw-essay'); return;
    }
    if ('bwRescoreSave' in d) {
      const e = wui.essay;
      if (!rescoreEssay(state, e.rescore, e.s, e.ded, Date.now(), e.holistic)) return;
      e.stage = 'redone'; persist(state); repaint('.bench-trend'); return;
    }
  });

  el.addEventListener('change', event => {
    const t = event.target;
    if (!wui || !host()?.contains(t)) return;
    const d = t.dataset;
    if (d.bwMode !== undefined) {
      const i = Number(d.bwMode);
      if (wui.modes[i]) wui.modes[i].mode = t.value;
      repaint(['alt', 'alt1'].includes(t.value) ? `[data-bw-alt="${i}"]` : `[data-bw-mode="${i}"]`); return;
    }
    if ('bwBand' in d) { wui.band = Number(t.value); repaint(`[name="bw-band"][value="${t.value}"]`); return; }
    if (d.bwDim) { essayTarget().s[d.bwDim] = Number(t.value); repaint(`[name="${t.name}"][value="${t.value}"]`); return; }
    if (d.bwDed) {
      const target = essayTarget();
      target.ded = {para: false, words: false, zero: false, ...(target.ded || {}), [d.bwDed]: t.checked};
      repaint(`[data-bw-ded="${d.bwDed}"]`); return;
    }
    if ('bwHolistic' in d) { wui.essay.holistic = t.value === '' ? null : Number(t.value); repaint('[data-bw-holistic]'); return; }
    if (d.bwPick) {
      const set = new Set(wui.mixed.picks);
      if (t.checked) set.add(d.bwPick); else set.delete(d.bwPick);
      wui.mixed.picks = [...set].sort();
      t.closest('.bw-opt')?.classList.toggle('is-on', t.checked);
      return;
    }
    if (d.bwTask !== undefined) {
      const i = Number(d.bwTask);
      const set = new Set(wui.essay.tasks);
      if (t.checked) set.add(i); else set.delete(i);
      wui.essay.tasks = [...set].sort();
      repaint(`[data-bw-task="${i}"]`);
    }
  });

  el.addEventListener('input', event => {
    const t = event.target;
    if (!wui || !host()?.contains(t)) return;
    if ('bwEssay' in t.dataset || t.dataset.bwPlan !== undefined) {
      if ('bwEssay' in t.dataset) {
        wui.essay.text = t.value.slice(0, ESSAY_MAX_CHARS);
        const out = host().querySelector('[data-bw-count]');
        if (out) out.innerHTML = countLine(essayStats(wui.essay.text));
      } else wui.essay.plan[Number(t.dataset.bwPlan)] = t.value.slice(0, 300);
      clearTimeout(draftTimer);
      draftTimer = setTimeout(() => {
        const state = readWriting(storage);
        state.draft = {prompt: wui.essay.prompt, text: wui.essay.text, plan: [...wui.essay.plan], at: Date.now()};
        saveWriting(storage, state);
      }, 400);
      return;
    }
    if (t.dataset.bwAlt !== undefined) {
      const i = Number(t.dataset.bwAlt);
      if (wui.modes[i]) wui.modes[i].alt = t.value.slice(0, 60);
      const save = host().querySelector('[data-bw-save]');
      if (save) save.disabled = altMissing(wui.modes);
      return;
    }
    if (t.dataset.bwMblank !== undefined) wui.mixed.fill[Number(t.dataset.bwMblank)] = t.value.slice(0, 24);
    if ('bwShort' in t.dataset) wui.mixed.short = t.value.slice(0, 120);
    if (t.id === 'bw-answer') wui.text = t.value.slice(0, 400);
    if (t.dataset.bwBlank !== undefined) wui.fill[Number(t.dataset.bwBlank)] = t.value.slice(0, 24);
  });
}
