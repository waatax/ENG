// 和紙白／墨黑 site-wide theme: every page loads the boot script and palette, every colour
// token used anywhere is defined for both themes, and no solid hard-coded colours remain.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { transformCss, transformInline } from './apply_wa_theme.mjs';

const dist = new URL('../dist/', import.meta.url);
const read = p => readFileSync(new URL(p, dist), 'utf8');
const pages = ['index.html', 'EN/index.html', 'quest/index.html', 'quest/simulation.html', 'mnemonics/index.html', 'roots/index.html'];

test('every page applies the theme before first paint and loads the palette last', () => {
  for (const page of pages) {
    const html = read(page);
    const boot = html.indexOf('theme.js'), firstCss = html.indexOf('rel="stylesheet"');
    assert.ok(boot > 0 && boot < firstCss, `${page}: theme.js runs before any stylesheet`);
    assert.match(html, /theme\.css\?v=[^"]+"><\/head>/, `${page}: theme.css is the last stylesheet`);
  }
});

test('light and dark both define every --wa- token used across the site', () => {
  const css = read('theme.css');
  const block = sel => css.slice(css.indexOf(sel), css.indexOf('}', css.indexOf(sel)));
  const light = block(':root, :root[data-theme="light"]'), dark = block(':root[data-theme="dark"] {');
  const used = new Set();
  const walk = dir => { for (const n of readdirSync(dir)) { const p = join(dir, n); if (statSync(p).isDirectory()) { if (!['audio', 'illustrations'].includes(n)) walk(p); } else if (/\.(css|mjs|js|html)$/.test(n)) for (const m of readFileSync(p, 'utf8').matchAll(/var\((--wa-[a-z0-9-]+)\)/g)) used.add(m[1]); } };
  walk(fileURLToPath(dist));
  assert.ok(used.size > 50);
  for (const t of used) {
    assert.ok(light.includes(`${t}:`), `light defines ${t}`);
    if (/^--wa-(card|paper|wash|line|line-strong|faint|muted|text|ink|on-solid|solid-ink|shade-ink|[a-z]+-(?:[123579]|solid|shade))$/.test(t)) assert.ok(dark.includes(`${t}:`), `dark redefines colour ${t}`);
  }
});

test('mapping is idempotent and keeps white text readable on strong blocks', () => {
  const css = '.a{background:#176454;color:#fff;border:1px solid #e2e8f0;box-shadow:0 2px 0 #17412b}[data-theme=dark] .a{background:#0b1120;color:#f1f5f9}.b{background:url(data:image/svg+xml;utf8,%23fff)}';
  const once = transformCss(css);
  assert.equal(transformCss(once), once);
  assert.match(once, /\.a\{background:var\(--wa-[a-z]+-solid\);color:var\(--wa-on-solid\);border:1px solid var\(--wa-line\);box-shadow:0 2px 0 var\(--wa-wakatake-shade\)\}/);
  assert.match(once, /\[data-theme=dark\] \.a\{background:var\(--wa-paper\);color:var\(--wa-ink\)\}/, 'dark rules land on the same semantic tokens');
  assert.match(once, /url\(data:image\/svg\+xml;utf8,%23fff\)/, 'url() content untouched');
  assert.equal(transformInline('<p style="color:#64748b;margin:0">'), '<p style="color:var(--wa-muted);margin:0">');
});

test('no solid hard-coded colours remain in site stylesheets', () => {
  for (const f of ['styles.css', 'platform.css', 'home_experience.css', 'quest/quest.css', 'mnemonics/style.css', 'roots/style.css', 'EN/academy.css']) {
    const css = read(f).replace(/url\([^)]*\)/g, '').replace(/\/\*[\s\S]*?\*\//g, '');
    assert.doesNotMatch(css, /:\s*[^;{}]*#[0-9a-fA-F]{6}\b(?![0-9a-fA-F])/, `${f} has no solid #rrggbb values`);
  }
});

test('toggle shares the reading-settings key and offers exactly white and black', () => {
  const js = read('theme.js');
  assert.match(js, /eq_reading_theme/);
  assert.match(js, /'dark' \? 'light' : 'dark'/);
  assert.match(read('theme.css'), /--wa-paper:#fbfaf7/);
  assert.match(read('theme.css'), /--wa-paper:#121314/);
});

test('brand: every page uses the ensō favicon, and manifest icons exist at their stated sizes', async () => {
  const { existsSync } = await import('node:fs');
  for (const page of pages) {
    const html = read(page);
    const m = html.match(/<link rel="icon" type="image\/svg\+xml" href="([^"]+)">/);
    assert.ok(m, `${page}: svg favicon link`);
    assert.ok(existsSync(new URL(m[1], new URL(page, dist))), `${page}: ${m[1]} exists`);
    assert.match(html, /rel="apple-touch-icon" href="[^"]*brand\/apple-touch-icon\.png"/, `${page}: apple touch icon`);
  }
  const manifest = JSON.parse(read('manifest.webmanifest'));
  for (const icon of manifest.icons) {
    const buf = readFileSync(new URL(icon.src, dist));
    if (icon.type === 'image/png') {
      const [w, h] = [buf.readUInt32BE(16), buf.readUInt32BE(20)];
      assert.equal(`${w}x${h}`, icon.sizes, `${icon.src} is ${icon.sizes}`);
    }
  }
  assert.ok(manifest.icons.some(i => i.purpose === 'maskable'), 'maskable icon for Android');
  assert.match(read('index.html'), /og:image" content="https:\/\/waatax\.github\.io\/ENG\/brand\/og-image\.png"/);
});

test('brand: logo mark and nav icons are injected by theme.js without rAF', () => {
  const js = read('theme.js');
  assert.match(js, /class="eq-logo"/);
  assert.match(js, /eq-ring[\s\S]*eq-e[\s\S]*eq-leaf[\s\S]*eq-sun/);
  assert.doesNotMatch(js, /requestAnimationFrame/, 'decoration must also run in background tabs');
  for (const name of ['home', 'words', 'game', 'compass', 'audio', 'bulb', 'sprout', 'library']) assert.ok(js.includes(`${name}: '<`), `icon ${name}`);
});
