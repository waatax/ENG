// Network-first Service Worker for English Quest (caches core HTML/CSS/MJS/JSON shell; never bulk-caches MP3s).
const CACHE_NAME = 'english-quest-shell-v20261231-opt';

const SENTENCE_SHELL = [
  'sentences/', 'sentences/index.html', 'sentences/sentences.css', 'sentences/app.mjs',
  'sentences/views.mjs', 'sentences/speech.mjs', 'sentences/state.mjs', 'sentences/catalog.mjs',
  'sentences/daily.mjs', 'sentences/core.mjs', 'sentences/patterns.mjs',
  'immersion/', 'immersion/index.html', 'immersion/immersion.css', 'immersion/app.mjs',
  'immersion/views.mjs', 'immersion/state.mjs', 'immersion/audio.mjs',
  'immersion/news_data.mjs', 'immersion/magazine_data.mjs', 'immersion/drama_data.mjs',
  'immersion/jungle_data.mjs', 'immersion/connect_data.mjs',
  'path/', 'path/index.html', 'path/path.css', 'path/app.mjs', 'path/views.mjs', 'path/state.mjs', 'path/stages.mjs', 'path/audio.mjs',
  'path/units_a.mjs', 'path/units_b.mjs', 'path/units_c.mjs', 'path/units_d.mjs', 'path/units_e.mjs', 'path/links.mjs', 'path/dictation.mjs', 'path/writing_coach.mjs', 'path/gates.mjs', 'path/gates_b.mjs',
  'path/exams_data.mjs', 'path/materials_data.mjs', 'path/exams_views.mjs',
  'path/unit_boosters.mjs', 'path/stage_clinics.mjs', 'path/clinic_state.mjs',
  'theme.js?v=wa2', 'theme.css?v=wa2', 'brand/favicon.svg',
].map(path => new URL(path, self.registration.scope).href);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SENTENCE_SHELL)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('.mp3')) return;

  event.respondWith(
    fetch(req)
      .then(res => {
        if (res?.status === 200 && (req.mode === 'navigate' || /\.(html|css|mjs|js|json|webmanifest)$/.test(url.pathname))) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
