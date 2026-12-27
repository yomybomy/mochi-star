/* 앱 파일을 기기에 담아 두어 인터넷 없이도 열리게 한다. 기록은 여기서 다루지 않는다.
   VERSION과 FILES는 `node bump.mjs`가 채운다. 앱 파일을 고쳤으면 올리기 전에 꼭 실행한다. */
const VERSION = '7b24635c70';
const FILES = [
  "./",
  "app.js",
  "assets/fonts/NanumSquareRoundEB.woff2",
  "assets/fonts/NanumSquareRoundR.woff2",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "index.html",
  "js/cal.js",
  "js/cheer.js",
  "js/detail.js",
  "js/est.js",
  "js/food.js",
  "js/garden.js",
  "js/gift.js",
  "js/home.js",
  "js/island.js",
  "js/kitchen.js",
  "js/life.js",
  "js/live.js",
  "js/log.js",
  "js/look.js",
  "js/meal.js",
  "js/mochi.js",
  "js/pwa.js",
  "js/scenes.js",
  "js/shop.js",
  "js/snack.js",
  "js/store.js",
  "js/sweet.js",
  "js/wish.js",
  "manifest.webmanifest",
  "style.css"
];
const PRE = 'mochi-star-app-', CACHE = PRE + VERSION;

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })));
  // 처음 설치할 때는 기다릴 옛 버전이 없으므로 바로 시작된다
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  // 같은 주소를 쓰는 다른 앱의 것은 건드리지 않는다
  for (const k of await caches.keys()) if (k.startsWith(PRE) && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('message', e => { if (e.data === 'go') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true });
    return hit || fetch(e.request);
  })());
});
