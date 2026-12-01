// Maps every hard-coded solid colour in dist CSS (and inline style="" in JS templates)
// to the semantic "wa" palette defined in dist/theme.css, so one data-theme switch
// (light 和紙白 / dark 墨黑) restyles the whole site. Re-running is a no-op.
// Usage: node scripts/apply_wa_theme.mjs [--dry]
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../dist/', import.meta.url));
const DRY = process.argv.includes('--dry');
const SKIP_FILES = new Set(['theme.css', 'theme.js', 'sw.js']);
const SKIP_DIRS = new Set(['audio', 'illustrations', 'node_modules']);

// ---------- colour science ----------
const lin = c => (c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
function labL(r, g, b) {
  const y = 0.2126729 * lin(r) + 0.7151522 * lin(g) + 0.072175 * lin(b);
  return y > 0.008856 ? 116 * Math.cbrt(y) - 16 : 903.3 * y;
}
function oklch(r, g, b) {
  const R = lin(r), G = lin(g), B = lin(b);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  let h = Math.atan2(bb, a) * 180 / Math.PI; if (h < 0) h += 360;
  return { C: Math.hypot(a, bb), h };
}
function family(h) {
  if (h >= 335 || h < 15) return 'sakura';
  if (h < 50) return 'akane';
  if (h < 115) return 'yamabuki';
  if (h < 170) return 'wakatake';
  if (h < 230) return 'asagi';
  if (h < 285) return 'ai';
  return 'fuji';
}
const band = (v, cuts, names) => { for (let i = 0; i < cuts.length; i++) if (v >= cuts[i]) return names[i]; return names.at(-1); };

// prop-aware roles keep "white text on a strong block" readable in both themes:
//  - strong (L<62) backgrounds become *-solid (mid tone in light, deep tone in dark)
//  - near-white text colours become on-solid (white-ish in both themes)
//  - dark solid shadows (3D button lips) become *-shade (stays dark in dark mode)
export function tokenFor(r, g, b, dark, prop = '') {
  const L = labL(r, g, b);
  const { C, h } = oklch(r, g, b);
  // slate/stone greys (Tailwind slate-500 ≈ C 0.04) count as neutral ink, not blue
  const neutral = C < (L < 25 ? 0.05 : L > 92 ? 0.035 : 0.045);
  if (!dark) {
    const isBg = /^background(-color|-image)?$/.test(prop);
    if (isBg && L < 62 && (!neutral || L < 35)) return neutral ? 'solid-ink' : `${family(h)}-solid`;
    if (/^(color|-webkit-text-fill-color)$/.test(prop) && L > 88 && (neutral || L > 95)) return 'on-solid';
    if (/shadow$/.test(prop) && L < 55) return neutral ? 'shade-ink' : `${family(h)}-shade`;
  }
  if (neutral) {
    return dark
      ? band(L, [88, 72, 58, 40, 30, 22, 15, 9], ['ink', 'text', 'muted', 'faint', 'line-strong', 'line', 'wash', 'card', 'paper'])
      : band(L, [99.5, 97, 93, 88, 78, 62, 45, 28], ['card', 'paper', 'wash', 'line', 'line-strong', 'faint', 'muted', 'text', 'ink']);
  }
  const tone = dark
    ? band(L, [88, 72, 45, 30, 20], ['9', '7', '5', '3', '2', '1'])
    : band(L, [93, 84, 70, 48, 30], ['1', '2', '3', '5', '7', '9']);
  return `${family(h)}-${tone}`;
}

// ---------- colour literal parsing ----------
const NAMED = { white: [255, 255, 255], black: [0, 0, 0] };
const COLOR_RE = /#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})\b|\brgba?\(\s*([\d.]+%?)[\s,]+([\d.]+%?)[\s,]+([\d.]+%?)\s*(?:[,/]\s*([\d.]+%?))?\s*\)|\b(white|black)\b/g;
const chan = v => v.endsWith('%') ? Math.round(parseFloat(v) * 2.55) : Math.round(parseFloat(v));
let stats = { replaced: 0, keptAlpha: 0 };

function mapValue(value, dark, prop = '') {
  return value.replace(COLOR_RE, (m, hex, r, g, b, a, named) => {
    let rgb;
    if (hex) {
      if (hex.length === 4 || hex.length === 8) { stats.keptAlpha++; return m; }
      const full = hex.length === 3 ? [...hex].map(c => c + c).join('') : hex;
      rgb = [0, 2, 4].map(i => parseInt(full.slice(i, i + 2), 16));
    } else if (r) {
      if (a !== undefined && parseFloat(a) < (a.endsWith('%') ? 100 : 1)) { stats.keptAlpha++; return m; }
      rgb = [chan(r), chan(g), chan(b)];
    } else rgb = NAMED[named];
    stats.replaced++;
    return `var(--wa-${tokenFor(...rgb, dark, prop)})`;
  });
}

// ---------- CSS walker ----------
const DARK_PRELUDE = /prefers-color-scheme\s*:\s*dark|\[data-(?:en-)?theme\s*=\s*["']?dark/;
const isDark = preludes => preludes.some(p => DARK_PRELUDE.test(p.replace(/:not\((?:[^()]|\([^()]*\))*\)/g, '')));

function mapDecls(text, dark) {
  return text.split(';').map(decl => {
    const i = decl.indexOf(':');
    if (i < 0) return decl;
    const prop = decl.slice(0, i).trim().toLowerCase();
    if (!prop || prop.startsWith('@')) return decl;
    return decl.slice(0, i + 1) + mapValue(decl.slice(i + 1), dark, prop);
  }).join(';');
}

export function transformCss(css) {
  const urls = [];
  let src = css.replace(/url\((?:[^()"']|"[^"]*"|'[^']*')*\)/g, m => `\u0000${urls.push(m) - 1}\u0000`)
               .replace(/\/\*[\s\S]*?\*\//g, m => `\u0001${urls.push(m) - 1}\u0001`);
  let out = '', buf = '';
  const stack = [];
  for (const ch of src) {
    if (ch === '{') { out += buf + ch; stack.push(buf.trim()); buf = ''; }
    else if (ch === '}') { out += mapDecls(buf, isDark(stack)) + ch; stack.pop(); buf = ''; }
    else if (ch === ';' && stack.length) { out += mapDecls(buf, isDark(stack)) + ch; buf = ''; }
    else buf += ch;
  }
  out += buf;
  out = out.replace(/\{[^{}]*\}/g, onAccent);
  return out.replace(/[\u0000\u0001](\d+)[\u0000\u0001]/g, (_, i) => urls[+i]);
}

// White text over a background taken from a site custom property (e.g. var(--green)):
// that colour lightens in dark mode, so the text has to darken with it.
const onAccent = block => /background(?:-color)?\s*:\s*var\(--(?!wa-)/.test(block)
  ? block.replace(/(\bcolor\s*:\s*)var\(--wa-on-solid\)/g, '$1var(--wa-on-accent)') : block;

// Inline style attributes inside JS/HTML templates (always light context).
export function transformInline(code) {
  return code.replace(/(\bstyle\s*=\s*)(["'])((?:(?!\2)[^\n])*?)\2/g, (m, pre, q, body) => {
    if (!/[:;]/.test(body)) return m;
    return pre + q + onAccent(mapDecls(body, false)) + q;
  });
}

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { if (!SKIP_DIRS.has(name)) walk(p, files); }
    else if (!SKIP_FILES.has(name) && /\.(css|mjs|js|html)$/.test(name)) files.push(p);
  }
  return files;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const changed = [];
  for (const file of walk(ROOT)) {
    const before = readFileSync(file, 'utf8');
    const n0 = stats.replaced;
    let after = file.endsWith('.css') ? transformCss(before) : transformInline(before);
    if (file.endsWith('.html')) after = after.replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/g, (m, a, css, c) => a + transformCss(css) + c);
    if (after !== before) { changed.push(`${relative(ROOT, file)}: ${stats.replaced - n0}`); if (!DRY) writeFileSync(file, after); }
  }
  console.log(changed.join('\n'));
  console.log(`replaced ${stats.replaced} colours, kept ${stats.keptAlpha} translucent ones${DRY ? ' (dry run)' : ''}`);
}
