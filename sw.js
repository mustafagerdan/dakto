// Offline support: the page itself is fetched fresh when online and served from cache when not;
// fonts, jsPDF and icons are served from cache and refreshed in the background.
const CACHE = 'dakto-v2';
const SHELL = ['/', '/manifest.webmanifest', '/dakto-logo.svg', '/icons/icon-192.png', '/icons/icon-512.png',
  '/fonts/courier-prime-400-latin-ext.woff2', '/fonts/courier-prime-400-latin.woff2', '/fonts/courier-prime-700-latin-ext.woff2', '/fonts/courier-prime-700-latin.woff2', '/fonts/fonts.css', '/fonts/ibm-plex-sans-latin-ext.woff2', '/fonts/ibm-plex-sans-latin.woff2',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(SHELL.map(u => c.add(u)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith('http')) return;
  const put = res => { if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); } return res; };
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(put).catch(() => caches.match(r).then(m => m || caches.match('/'))));
    return;
  }
  e.respondWith(caches.match(r).then(m => { const net = fetch(r).then(put).catch(() => m); return m || net; }));
});
