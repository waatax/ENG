/* English Quest light/dark theme: applied before first paint (no flash), one-tap toggle.
   Shares localStorage 'eq_reading_theme' with the reading settings drawer. */
(function () {
  var KEY = 'eq_reading_theme', VALID = ['light', 'warm', 'dark', 'sage'];
  var root = document.documentElement;
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function initial() {
    var t = saved();
    if (VALID.indexOf(t) >= 0) return t;
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function paint(t) {
    root.setAttribute('data-theme', t);
    if (root.hasAttribute('data-en-theme')) root.setAttribute('data-en-theme', t === 'dark' ? 'dark' : t === 'warm' ? 'warm' : 'light');
    if (document.body) document.body.setAttribute('data-theme', t);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = 'theme-color'; document.head && document.head.appendChild(meta); }
    meta.content = t === 'dark' ? '#121314' : '#fbfaf7';
  }
  function set(t) {
    try { localStorage.setItem(KEY, t); } catch (e) {}
    paint(t);
    try { document.dispatchEvent(new CustomEvent('eq-theme-change', { detail: { theme: t } })); } catch (e) {}
  }
  paint(initial());
  window.eqSetTheme = set;

  var SUN = '<svg class="wa-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';
  var MOON = '<svg class="wa-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';

  /* ---------- Brand: 円相 Q + E monogram, leaf tail, sun dot ---------- */
  var MARK = '<svg class="eq-logo" viewBox="0 0 64 64" aria-hidden="true" focusable="false">'
    + '<path class="eq-ring" d="M43.45 50.93A23.5 23.5 0 1 1 51.75 42.03A2.3 2.3 0 0 1 48.82 38.53A18.6 18.6 0 1 0 42.26 45.57A2.75 2.75 0 0 1 43.45 50.93z"/>'
    + '<path class="eq-e" d="M25 23v16.4M25 23h11.6M25 31.2h8.6M25 39.4h12" fill="none" stroke-width="3.9" stroke-linecap="round" stroke-linejoin="round"/>'
    + '<path class="eq-leaf" d="M45.4 46.2c5.4-2.4 11.6.8 13.4 12.6-11-1.1-15.1-6.3-13.4-12.6z"/>'
    + '<path class="eq-vein" d="M47 48l9.4 8.8" fill="none" stroke-width="1.2" stroke-linecap="round"/>'
    + '<circle class="eq-sun" cx="52.2" cy="12.6" r="3.5"/></svg>';
  window.eqLogo = MARK;

  /* Line icons (24px grid, 1.7 stroke) replacing the mixed emoji/symbol nav glyphs. */
  var P = {
    home: '<path d="M3.5 10.5 12 3.5l8.5 7"/><path d="M5.5 9v11h13V9"/><path d="M10 20v-5.5h4V20"/>',
    words: '<path d="M3.5 19 8.5 5l5 14"/><path d="M5.3 14h6.4"/><circle cx="17.5" cy="15.6" r="3"/><path d="M20.5 12.5V19"/>',
    game: '<path d="M12 3.5l2 6.5 6.5 2-6.5 2-2 6.5-2-6.5-6.5-2 6.5-2z"/>',
    school: '<rect x="5" y="7.5" width="14" height="13" rx="4"/><path d="M9 7.5V6a3 3 0 0 1 6 0v1.5"/><path d="M9 14h6"/>',
    compass: '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    mountain: '<path d="M3 19.5 9.5 8l4 7 2.5-4 5 8.5z"/>',
    audio: '<path d="M4.5 15v-3a7.5 7.5 0 0 1 15 0v3"/><rect x="3.5" y="14" width="4" height="6" rx="1.6"/><rect x="16.5" y="14" width="4" height="6" rx="1.6"/>',
    bulb: '<path d="M9.5 17.5h5M10.5 20.5h3"/><path d="M12 3.5a5.8 5.8 0 0 0-3.4 10.5c.6.5.9 1.1.9 1.9v.1h5v-.1c0-.8.3-1.4.9-1.9A5.8 5.8 0 0 0 12 3.5z"/>',
    sprout: '<path d="M12 20.5V12"/><path d="M12 13C12 9.2 9.3 7 5 7c0 3.9 2.7 6 7 6z"/><path d="M12 11c0-3.6 2.6-6 7-6 0 3.9-2.7 6-7 6z"/>',
    library: '<path d="M5 4.5h3v15H5zM10 4.5h3v15h-3z"/><path d="M15.2 5.4l2.9-.8 3.4 14.2-2.9.8z"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>',
    pencil: '<path d="M4.5 19.5l1-4L16 5l3 3L8.5 18.5z"/><path d="M14 7l3 3"/>',
    book: '<path d="M12 6.5C10 5 7.5 4.5 4 4.5v14c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2v-14c-3.5 0-6 .5-8 2z"/><path d="M12 6.5v14"/>',
    user: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
    timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 2M9.5 3h5"/>'
  };
  function icon(name) { return '<svg class="eq-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + P[name] + '</svg>'; }
  var ROUTES = [
    [/#home$|\/ENG\/?$|\/index\.html$/, 'home'], [/#words$/, 'words'], [/quest\/(index\.html)?$/, 'game'], [/#jh\//, 'school'],
    [/#benchmark/, 'compass'], [/#advanced/, 'mountain'], [/#(wordaudio|listening)/, 'audio'], [/mnemonics\//, 'bulb'],
    [/roots\//, 'sprout'], [/#knowledge/, 'library'], [/#learn$/, 'home'], [/#school$/, 'school'], [/#exams$/, 'target'],
    [/#practice$/, 'pencil'], [/#stories$/, 'book'], [/#library$/, 'library'], [/#profile$/, 'user'], [/simulation\.html/, 'timer'],
    [/#placement/, 'compass'], [/fluency\//, 'audio'], [/immersion\//, 'book'], [/path\/$/, 'mountain'], [/#materials$/, 'book'], [/sentences\//, 'pencil']
  ];
  function iconFor(href) { for (var i = 0; i < ROUTES.length; i++) if (ROUTES[i][0].test(href)) return ROUTES[i][1]; return null; }
  // Leading glyph such as "⌂ ", "Aa ", "✦", "🧭 " before the label text.
  var LEAD = /^\s*(?:Aa|[^\s\w㐀-鿿＀-￯])+\s*/;

  function decorateBrand(el) {
    if (el.hasAttribute('data-eq')) return;
    var text = el.textContent || '';
    if (!/English\s*Quest/i.test(text)) return;
    var small = el.querySelector('small');
    var sub = small ? small.textContent.trim() : '';
    var next = el.nextElementSibling;
    if (!sub && next && next.classList.contains('brand-sub')) sub = next.textContent.trim();
    if (!sub) sub = /^en/i.test(root.lang || '') ? 'English Academy' : '英語學習之旅';
    el.setAttribute('data-eq', '');
    el.classList.add('eq-brand');
    el.removeAttribute('style');
    el.innerHTML = MARK + '<span class="eq-wordmark"><b>English <em>Quest</em></b><small></small></span>';
    el.querySelector('.eq-wordmark small').textContent = sub;
    if (el.tagName === 'A' && !el.getAttribute('aria-label')) el.setAttribute('aria-label', 'English Quest ' + sub);
  }
  function decorateNav(a) {
    if (a.hasAttribute('data-eq')) return;
    a.setAttribute('data-eq', '');
    var name = iconFor(a.href || '');
    if (!name) return;
    var i = a.querySelector(':scope > i, :scope > span[aria-hidden]');
    if (i && !i.querySelector('svg')) { i.innerHTML = icon(name); i.classList.add('eq-ic-slot'); return; }
    var first = a.firstChild;
    if (first && first.nodeType === 3 && LEAD.test(first.nodeValue)) first.nodeValue = first.nodeValue.replace(LEAD, '');
    a.insertAdjacentHTML('afterbegin', icon(name));
  }
  function decorate() {
    var b = document.querySelectorAll('.brand:not([data-eq])');
    for (var i = 0; i < b.length; i++) decorateBrand(b[i]);
    var n = document.querySelectorAll('.side .nav a:not([data-eq]), .platform-nav a:not([data-eq]), #game .side > a:not(.brand):not([data-eq]), .tabbar a:not([data-eq]), .bottom-tabs a:not([data-eq])');
    for (var j = 0; j < n.length; j++) decorateNav(n[j]);
    var home = document.querySelector('body > header:first-of-type > a:first-child:not([data-eq])');
    if (home && /English Quest/.test(home.textContent)) { home.setAttribute('data-eq', ''); home.classList.add('eq-home-link'); home.setAttribute('aria-label', root.lang && /^en/i.test(root.lang) ? 'English Quest home' : '回 English Quest 首頁'); home.innerHTML = MARK + '<span><b>English <em>Quest</em></b></span>'; }
    var lv = document.querySelector('.level-top-entry:not([data-eq])');
    if (lv) { lv.setAttribute('data-eq', ''); lv.textContent = lv.textContent.replace(LEAD, ''); lv.insertAdjacentHTML('afterbegin', icon('compass')); }
  }
  // Sidebar: mark where the learner is now.
  function markCurrent() {
    var hash = (location.hash || '#home').split('/')[0];
    var links = document.querySelectorAll('.shell .side .nav a');
    for (var i = 0; i < links.length; i++) {
      var h = links[i].getAttribute('href') || '';
      var on = h.charAt(0) === '#' ? h.split('/')[0] === hash : false;
      if (on) links[i].setAttribute('aria-current', 'page'); else if (links[i].getAttribute('aria-current') === 'page') links[i].removeAttribute('aria-current');
    }
  }
  window.addEventListener('hashchange', function () { setTimeout(markCurrent, 0); });
  // Runs as a MutationObserver microtask: before paint, and also in background tabs (no rAF).
  var busy = false;
  function schedule() { if (busy) return; busy = true; try { decorate(); markCurrent(); } finally { busy = false; } }

  function mount() {
    if (document.body) document.body.setAttribute('data-theme', root.getAttribute('data-theme'));
    decorate();
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
    if (document.querySelector('.wa-theme-toggle')) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'wa-theme-toggle';
    b.innerHTML = SUN + MOON + '<span></span>';
    function label() {
      var dark = root.getAttribute('data-theme') === 'dark';
      var en = /^en/i.test(root.lang || '');
      b.querySelector('span').textContent = en ? (dark ? 'Dark' : 'Light') : (dark ? '墨黑' : '和紙白');
      b.setAttribute('aria-label', en ? (dark ? 'Dark background on. Switch to white background' : 'White background on. Switch to dark background')
        : (dark ? '目前為黑背景，切換為白背景' : '目前為白背景，切換為黑背景'));
      b.setAttribute('aria-pressed', String(dark));
      b.title = b.getAttribute('aria-label');
    }
    b.addEventListener('click', function () { set(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); });
    new MutationObserver(label).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    label();
    document.body.appendChild(b);
    // EN Academy's own theme buttons also switch the site-wide theme
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-theme-set]');
      if (t && VALID.indexOf(t.getAttribute('data-theme-set')) >= 0) set(t.getAttribute('data-theme-set'));
    });
  }
  // keep other open tabs in sync
  window.addEventListener('storage', function (e) { if (e.key === KEY && VALID.indexOf(e.newValue) >= 0) paint(e.newValue); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
