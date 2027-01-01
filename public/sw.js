// Lullumi's service worker: opens the star game when a page can't load because there's no
// internet, as src/app/offline.tsx builds it. It leaves everything else to the browser, so it can
// never show an old copy of the app.

const { scope } = self.registration;
// Previews share one address, so each keeps its own.
const name = `lullumi:offline:${scope}`;
const page = new URL('offline', scope).href;

/** Runs in the game's page: opens the real one once it answers, which can be a while after the
    browser says it is online. */
async function reopen() {
  for (;;) {
    try {
      const signal = AbortSignal.timeout(8000);
      const { status } = await fetch(location.href, { method: 'HEAD', cache: 'no-store', signal });
      if (status < 500) return location.reload();
    } catch {
      // Still no internet.
    }
    await new Promise((next) => setTimeout(next, 3000));
  }
}

/** Keeps the game and its pictures on the device, and lets go of an older version's. */
async function keep() {
  const response = await fetch(page);
  if (!response.ok) throw new Error(`The offline page answered ${response.status}`);
  const html = await response.text();
  // The game needs none of the app's scripts, and they aren't here without internet.
  const still = html
    .replace(/<script\b[^>]*\bsrc=[^>]*><\/script>/g, '')
    .replace('</body>', `<script>(${reopen})()</script></body>`);
  const cache = await caches.open(name);

  const pictures = new Set(
    [...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map(([, src]) => new URL(src, page).href),
  );
  // The game still works when a picture doesn't come.
  await Promise.allSettled([...pictures].map((picture) => cache.add(picture)));
  await cache.put(page, new Response(still, { headers: { 'content-type': 'text/html' } }));
  for (const { url } of await cache.keys()) {
    if (url !== page && !pictures.has(url)) await cache.delete(url);
  }
}

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(keep());
});
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

const kept = async (address) => (await caches.open(name)).match(address);

/** Set once the newest version of the game is kept, each time the browser wakes this file. */
let fresh;

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).then(
        (response) => {
          fresh ??= keep().catch(() => (fresh = undefined));
          event.waitUntil(fresh);
          return response;
        },
        async () => (await kept(page)) ?? Response.error(),
      ),
    );
  } else if (request.destination === 'image') {
    event.respondWith(
      fetch(request).catch(async () => (await kept(request.url)) ?? Response.error()),
    );
  }
});
