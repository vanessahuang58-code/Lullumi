// The Cloudflare Worker "lullumi-publish" at https://publish.lullumi.app: takes
// what this repository's GitHub Actions publish and stores it in the buckets
// behind Lullumi's addresses. The scripts using scripts/publisher.mjs call it.
//   /books/...            painted pages: https://pictures.lullumi.app
//   /voice                the storyteller's recordings: https://pictures.lullumi.app/voice/
//   /site/...             the website: https://test.lullumi.app and https://lullumi.app
//   /previews/pr-<N>/...  a pull request's preview: https://preview.lullumi.app/pr-<N>/
//   /shared/...           files previews have in common: https://preview.lullumi.app/shared/
//
// The free plan allows 100,000 requests a day for the whole account, families
// using the website included, so files travel many to a request.
//
// No key is saved anywhere: GitHub signs a short-lived pass for each run, which
// says what it runs for, and only this repository's passes are taken. Any run
// can add painted pages and recordings, whose names must hold their own
// fingerprint and which are never changed or deleted. Only a push to main
// changes the website, and only a pull request's own run changes its preview.
// Any pull request can add shared files, whose names are their own fingerprint
// too.
//
// A merge doesn't deploy this file. After changing it, deploy it with
// Cloudflare's API as a module Worker with the R2 bindings PICTURES
// (lullumi-pictures), SITE (lullumi-site) and PREVIEWS (lullumi-previews).
//
// Set up in Cloudflare beside it: each address above is its bucket's custom
// domain, and two URL rewrite rules on lullumi.app add `index.html` to a path
// ending in a slash and `.html` to one with no file ending. A lifecycle rule on
// lullumi-previews deletes shared files 60 days after they were last sent.

const issuer = 'https://token.actions.githubusercontent.com';
const audience = 'https://publish.lullumi.app';
// Numbers, not names, because a name can pass to someone else.
const repository = '1488728465';
const owner = '366616127';
const maxPageBytes = 5_000_000;
const maxFileBytes = 25_000_000;
/** Shared files older than this are sent again, long before they are deleted at 60 days. */
const freshMs = 30 * 24 * 60 * 60 * 1000;

const bytes = (text) =>
  Uint8Array.from(atob(text.replace(/-/g, '+').replace(/_/g, '/')), (char) => char.charCodeAt(0));
const json = (text) => JSON.parse(new TextDecoder().decode(bytes(text)));

/** What a pass says about its run, if GitHub signed it for us and this repository and it is still valid. */
async function readPass(pass) {
  const [head, body, signature, ...rest] = pass.split('.');
  if (!signature || rest.length > 0) return undefined;
  const { alg, kid } = json(head);
  if (alg !== 'RS256') return undefined;
  const keys = await fetch(`${issuer}/.well-known/jwks`, { cf: { cacheTtl: 3600 } });
  const jwk = (await keys.json()).keys.find((key) => key.kid === kid);
  if (!jwk) return undefined;
  const rsa = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' };
  const { kty, n, e } = jwk;
  const key = await crypto.subtle.importKey('jwk', { kty, n, e }, rsa, false, ['verify']);
  const signed = new TextEncoder().encode(`${head}.${body}`);
  if (!(await crypto.subtle.verify(rsa.name, key, bytes(signature), signed))) return undefined;
  const claims = json(body);
  const now = Date.now() / 1000;
  const ours =
    claims.iss === issuer &&
    claims.aud === audience &&
    claims.exp > now &&
    claims.nbf <= now + 60 &&
    claims.repository_id === repository &&
    claims.repository_owner_id === owner;
  return ours ? claims : undefined;
}

/** Lists 1,000 stored files at a time: `{ keys, cursor? }`, where `toKeys` picks what to tell of them. */
async function list(url, bucket, prefix, toKeys) {
  const cursor = url.searchParams.get('cursor') ?? undefined;
  const found = await bucket.list({ prefix, cursor });
  return Response.json({
    keys: toKeys(found.objects),
    ...(found.truncated ? { cursor: found.cursor } : {}),
  });
}

const types = {
  css: 'text/css; charset=utf-8',
  html: 'text/html; charset=utf-8',
  ico: 'image/x-icon',
  jpg: 'image/jpeg',
  js: 'text/javascript; charset=utf-8',
  json: 'application/json',
  m4a: 'audio/mp4',
  mp3: 'audio/mpeg',
  mp4: 'video/mp4',
  ogg: 'audio/ogg',
  png: 'image/png',
  svg: 'image/svg+xml',
  ttf: 'font/ttf',
  txt: 'text/plain; charset=utf-8',
  wasm: 'application/wasm',
  wav: 'audio/wav',
  webp: 'image/webp',
  woff2: 'font/woff2',
};

const immutable = 'public, max-age=31536000, immutable';

const metadata = (name, cacheControl) => ({
  contentType: types[/\.(\w+)$/.exec(name)?.[1]] ?? 'application/octet-stream',
  cacheControl,
});

/** Stores one page, if its name is a page's and holds the picture's own fingerprint. */
async function store(name, request, bucket) {
  const print = /^books\/[a-z0-9-]+\/page-\d{2,3}\.([0-9a-f]{10})\.webp$/.exec(name)?.[1];
  if (!print) return new Response('Not a page name', { status: 400 });
  const picture = await request.arrayBuffer();
  if (picture.byteLength > maxPageBytes) return new Response('Too big', { status: 413 });
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', picture));
  const hex = Array.from(digest, (byte) => byte.toString(16).padStart(2, '0')).join('');
  if (!hex.startsWith(print)) return new Response('Wrong fingerprint', { status: 400 });
  await bucket.put(name, picture, {
    onlyIf: new Headers({ 'if-none-match': '*' }),
    httpMetadata: metadata(name, immutable),
  });
  return Response.json({ stored: name });
}

/** How long browsers may keep a file. Expo puts a hash of its contents in the name of everything in assets/. */
function keepFor(name) {
  if (name.endsWith('.html')) return 'no-cache';
  return name.startsWith('assets/') ? immutable : 'public, max-age=600';
}

/** The files of a bundle: a line of JSON, `[[name, size], ...]`, and then their contents in that order. */
function unpack(bundle) {
  const all = new Uint8Array(bundle);
  let at = all.indexOf(10) + 1;
  return JSON.parse(new TextDecoder().decode(all.subarray(0, at))).map(([name, size]) => {
    const body = all.subarray(at, at + size);
    if (body.length !== size) throw new Error(`${name} is cut short`);
    at += size;
    return { name, body };
  });
}

/** Stores files, `toOptions` giving the bucket's options for each name. */
async function storeAll(files, bucket, prefix, toOptions) {
  if (files.some(({ body }) => body.byteLength > maxFileBytes)) {
    return new Response('Too big', { status: 413 });
  }
  await Promise.all(
    files.map(({ name, body }) => bucket.put(prefix + name, body, toOptions(name))),
  );
  return Response.json({ stored: files.length });
}

/** Lists the shared files that needn't be sent again, or stores a bundle of them. */
async function share(request, url, bucket) {
  if (request.method === 'GET') {
    return list(url, bucket, 'shared/', (objects) =>
      objects
        .filter(({ uploaded }) => Date.now() - uploaded < freshMs)
        .map(({ key }) => key.slice('shared/'.length)),
    );
  }
  if (request.method !== 'PUT') return new Response('Not found', { status: 404 });
  return storePrints(await request.arrayBuffer(), bucket, 'shared/', /^[0-9a-f]{32}\.\w+$/);
}

/** Lists the storyteller's recordings, or stores a bundle of them. */
async function voice(request, url, bucket) {
  if (request.method === 'GET') {
    return list(url, bucket, 'voice/', (objects) =>
      objects.map(({ key }) => key.slice('voice/'.length)),
    );
  }
  if (request.method !== 'PUT') return new Response('Not found', { status: 404 });
  return storePrints(await request.arrayBuffer(), bucket, 'voice/', /^[0-9a-f]{32}\.mp3$/);
}

/** Stores a bundle of files that are all named after the MD5 of their contents. */
async function storePrints(bundle, bucket, prefix, names) {
  const files = unpack(bundle);
  if (!files.every(({ name }) => names.test(name))) {
    return new Response('Not a fingerprint', { status: 400 });
  }
  // The bucket refuses contents that don't match the MD5.
  return storeAll(files, bucket, prefix, (name) => ({
    md5: name.slice(0, 32),
    httpMetadata: metadata(name, immutable),
  }));
}

/** Lists, stores or removes the files of one published site, kept under `prefix`. */
async function publish(request, url, bucket, prefix, name) {
  if (request.method === 'GET' && !name) {
    return list(url, bucket, prefix, (objects) =>
      objects.map(({ key, etag }) => [key.slice(prefix.length), etag]),
    );
  }
  if (request.method === 'PUT') {
    const sent = await request.arrayBuffer();
    // A name in the address means one file, as scripts/publish-site.mjs on older branches sends them.
    const files = name ? [{ name, body: sent }] : unpack(sent);
    return storeAll(files, bucket, prefix, (stored) => ({
      httpMetadata: metadata(stored, keepFor(stored)),
    }));
  }
  if (request.method === 'POST' && !name) {
    const names = await request.json();
    await bucket.delete(names.map((old) => prefix + old));
    return Response.json({ removed: names.length });
  }
  return new Response('Not found', { status: 404 });
}

/** Removes everything under `prefix`. */
async function takeDown(bucket, prefix) {
  for (;;) {
    const { objects, truncated } = await bucket.list({ prefix });
    if (objects.length > 0) await bucket.delete(objects.map(({ key }) => key));
    if (!truncated) return Response.json({ removed: prefix });
  }
}

const publisher = {
  async fetch(request, env) {
    const pass = /^Bearer (\S+)$/.exec(request.headers.get('authorization') ?? '')?.[1];
    const run = pass && (await readPass(pass).catch(() => undefined));
    if (!run) return new Response('Not allowed', { status: 401 });

    const url = new URL(request.url);
    const path = decodeURIComponent(url.pathname);
    if (request.method === 'GET' && path === '/books') {
      return list(url, env.PICTURES, 'books/', (objects) => objects.map(({ key }) => key));
    }
    if (request.method === 'PUT' && path.startsWith('/books/')) {
      return store(path.slice(1), request, env.PICTURES);
    }
    if (path === '/voice') return voice(request, url, env.PICTURES);
    if (path === '/shared') {
      if (run.event_name !== 'pull_request') {
        return new Response('Only pull requests share files', { status: 403 });
      }
      return share(request, url, env.PREVIEWS);
    }
    const [, site, number, name] = /^\/(?:(site)|previews\/pr-(\d+))(?:\/(.+))?$/.exec(path) ?? [];
    if (number) {
      const removes = request.method === 'DELETE' && !name;
      const own = run.ref === `refs/pull/${number}/merge`;
      // A merged pull request's last run is for the branch it went into, so its pass has lost the number.
      const merged = removes && run.ref.startsWith('refs/heads/');
      if (run.event_name !== 'pull_request' || !(own || merged)) {
        return new Response('Not this pull request', { status: 403 });
      }
      if (removes) return takeDown(env.PREVIEWS, `pr-${number}/`);
      return publish(request, url, env.PREVIEWS, `pr-${number}/`, name);
    }
    if (site) {
      if (run.event_name !== 'push' || run.ref !== 'refs/heads/main') {
        return new Response('Only main publishes the website', { status: 403 });
      }
      return publish(request, url, env.SITE, '', name);
    }
    return new Response('Not found', { status: 404 });
  },
};

export default publisher;
