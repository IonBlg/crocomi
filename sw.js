/* Face jocul să meargă și fără internet.
   Cu internet se ia mereu versiunea nouă; fără internet, cea salvată pe telefon. */
const CACHE = 'crocomi-2';
const FILES = ['./', 'grandstander-latin-600.woff2', 'grandstander-latin-800.woff2', 'grandstander-latin-900.woff2', 'grandstander-latin-ext-600.woff2', 'grandstander-latin-ext-800.woff2', 'grandstander-latin-ext-900.woff2', 'nunito-cyrillic-600.woff2', 'nunito-cyrillic-800.woff2', 'nunito-cyrillic-900.woff2', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('croc') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
