// Keeps every game on the phone, so they all open without signal after the first visit.
const CACHE = 'christmas-games-fa6b9ca7d7f4', FILES = ["./chomp/", "./chomp.jpg", "./climb/", "./climb.jpg", "./fonts/LICENCES.txt", "./fonts/chango.woff2", "./fonts/lilita-one.woff2", "./fonts/nunito.woff2", "./fonts/pixelify-sans.woff2", "./icon-180.png", "./icon-512.png", "./", "./manifest.webmanifest", "./sleigh/", "./sleigh.jpg", "./star/", "./star.jpg"];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('christmas-games-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const url = e.request.url.replace(/[?#].*$/, '').replace(/index\.html$/, '');
  e.respondWith(caches.open(CACHE).then(c => c.match(url)).then(hit => hit || fetch(e.request)));
});
