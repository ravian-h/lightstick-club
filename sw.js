// Stores only the app itself, never profiles or messages.
const CACHE = 'lightstick-v8';
const FILES = ['./', 'style.css', 'art.js', 'play.js', 'cards.js', 'features.js', 'f-quiz.js', 'f-quiz.css', 'f-vote.js', 'f-vote.css', 'f-challenges.js', 'f-challenges.css', 'f-stats.js', 'f-stats.css', 'f-comeback.js', 'f-comeback.css', 'f-mood.js', 'f-mood.css', 'f-notes.js', 'f-notes.css', 'f-badges.js', 'f-badges.css', 'f-wishlist.js', 'f-wishlist.css', 'f-looks.js', 'f-looks.css', 'app.js', 'f-wall.js', 'f-wall.css', 'f-era.js', 'f-era.css', 'f-bingo.js', 'f-bingo.css', 'f-hangul.js', 'f-hangul.css', 'f-letter.js', 'f-letter.css', 'f-party.js', 'f-party.css', 'f-concert.js', 'f-concert.css', 'manifest.webmanifest', 'icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('lightstick-') && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || Response.error()));
});
