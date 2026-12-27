// Lullumi's service worker: opens the star game when a page can't load because there's no
// internet, as src/app/offline.tsx builds it. It leaves everything else to the browser, so it can
// never show an old copy of the app.

const name = 'offline';
const page = new URL('offline', self.registration.scope).href;

/** Keeps the game and its pictures on the device. */
async function keep() {
  const response = await fetch(page);
  if (!response.ok) throw new Error(`The offline page answered ${response.status}`);
  const html = await response.text();
  const pictures = [...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map(
    ([, src]) => new URL(src, page).href,
  );
  const cache = await caches.open(name);
  await cache.addAll([...new Set(pictures)]);
  // The game needs none of the app's scripts, and they aren't here without internet.
  const still = html
    .replace(/<script\b[^>]*\bsrc=[^>]*><\/script>/g, '')
    .replace('</body>', `<script>addEventListener('online',()=>location.reload())</script></body>`);
  await cache.put(page, new Response(still, { headers: { 'content-type': 'text/html' } }));
}

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(keep());
});
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

/** Once each time the browser wakes this file: the newest version of the game is kept. */
let fresh;

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).then(
        (response) => {
          fresh ??= keep().catch(() => {});
          event.waitUntil(fresh);
          return response;
        },
        async () => (await caches.match(page)) ?? Response.error(),
      ),
    );
  } else if (request.destination === 'image') {
    event.respondWith(
      fetch(request).catch(async () => (await caches.match(request.url)) ?? Response.error()),
    );
  }
});
