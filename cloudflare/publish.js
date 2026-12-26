// The Cloudflare Worker "lullumi-publish" at https://publish.lullumi.app: takes
// what this repository's GitHub Actions publish and stores it in the buckets
// behind Lullumi's addresses. The scripts using scripts/publisher.mjs call it.
//   /books/...            painted pages: https://pictures.lullumi.app
//   /site/...             the website: https://test.lullumi.app and https://lullumi.app
//   /previews/pr-<N>/...  a pull request's preview: https://preview.lullumi.app/pr-<N>/
//
// No key is saved anywhere: GitHub signs a short-lived pass for each run, which
// says what it runs for, and only this repository's passes are taken. Any run
// can add painted pages, whose names must hold their own fingerprint and which
// are never changed or deleted. Only a push to main changes the website, and
// only a pull request's own run changes its preview.
//
// A merge doesn't deploy this file. After changing it, deploy it with
// Cloudflare's API as a module Worker with the R2 bindings PICTURES
// (lullumi-pictures), SITE (lullumi-site) and PREVIEWS (lullumi-previews).
//
// Set up in Cloudflare beside it: each address above is its bucket's custom
// domain, and two URL rewrite rules on lullumi.app add `index.html` to a path
// ending in a slash and `.html` to one with no file ending.

const issuer = 'https://token.actions.githubusercontent.com';
const audience = 'https://publish.lullumi.app';
// Numbers, not names, because a name can pass to someone else.
const repository = '1488728465';
const owner = '366616127';
const maxPageBytes = 5_000_000;
const maxFileBytes = 25_000_000;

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

/** Lists 1,000 stored pages at a time: `{ keys, cursor? }`. */
async function list(url, bucket) {
  const cursor = url.searchParams.get('cursor') ?? undefined;
  const found = await bucket.list({ prefix: 'books/', cursor });
  return Response.json({
    keys: found.objects.map((object) => object.key),
    ...(found.truncated ? { cursor: found.cursor } : {}),
  });
}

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
    httpMetadata: {
      contentType: 'image/webp',
      cacheControl: 'public, max-age=31536000, immutable',
    },
  });
  return Response.json({ stored: name });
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

/** How long browsers may keep a file. Expo puts a hash of its contents in the name of everything in assets/. */
function keepFor(name) {
  if (name.endsWith('.html')) return 'no-cache';
  return name.startsWith('assets/') ? 'public, max-age=31536000, immutable' : 'public, max-age=600';
}

/** Lists, stores or removes the files of one published site, kept under `prefix`. */
async function publish(request, url, bucket, prefix, name) {
  if (request.method === 'GET' && !name) {
    const cursor = url.searchParams.get('cursor') ?? undefined;
    const found = await bucket.list({ prefix, cursor });
    return Response.json({
      keys: found.objects.map(({ key, etag }) => [key.slice(prefix.length), etag]),
      ...(found.truncated ? { cursor: found.cursor } : {}),
    });
  }
  if (request.method === 'PUT' && name) {
    const contentType = types[/\.(\w+)$/.exec(name)?.[1]] ?? 'application/octet-stream';
    const file = await request.arrayBuffer();
    if (file.byteLength > maxFileBytes) return new Response('Too big', { status: 413 });
    await bucket.put(prefix + name, file, {
      httpMetadata: { contentType, cacheControl: keepFor(name) },
    });
    return Response.json({ stored: name });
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
    if (request.method === 'GET' && path === '/books') return list(url, env.PICTURES);
    if (request.method === 'PUT' && path.startsWith('/books/')) {
      return store(path.slice(1), request, env.PICTURES);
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
