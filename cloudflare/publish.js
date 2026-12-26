// The Cloudflare Worker "lullumi-publish" at https://publish.lullumi.app: takes
// painted pages from this repository's GitHub Actions and stores them in the
// bucket behind https://pictures.lullumi.app. scripts/upload-pages.mjs calls it.
//
// No key is saved anywhere: GitHub signs a short-lived pass for each run, which
// says what repository it runs in, and only this repository's passes are taken.
// Even with a pass, a caller can only add pages: a page's name must hold its
// own fingerprint, and nothing stored is ever changed or deleted.
//
// A merge doesn't deploy this file. After changing it, deploy it with
// Cloudflare's API as a module Worker with the R2 binding PICTURES
// (lullumi-pictures).

const issuer = 'https://token.actions.githubusercontent.com';
const audience = 'https://publish.lullumi.app';
// Numbers, not names, because a name can pass to someone else.
const repository = '1488728465';
const owner = '366616127';
const maxBytes = 5_000_000;

const bytes = (text) =>
  Uint8Array.from(atob(text.replace(/-/g, '+').replace(/_/g, '/')), (char) => char.charCodeAt(0));
const json = (text) => JSON.parse(new TextDecoder().decode(bytes(text)));

/** Whether a pass was signed by GitHub, for us, for a run in this repository, and is still valid. */
async function isOurs(pass) {
  const [head, body, signature, ...rest] = pass.split('.');
  if (!signature || rest.length > 0) return false;
  const { alg, kid } = json(head);
  if (alg !== 'RS256') return false;
  const keys = await fetch(`${issuer}/.well-known/jwks`, { cf: { cacheTtl: 3600 } });
  const jwk = (await keys.json()).keys.find((key) => key.kid === kid);
  if (!jwk) return false;
  const rsa = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' };
  const { kty, n, e } = jwk;
  const key = await crypto.subtle.importKey('jwk', { kty, n, e }, rsa, false, ['verify']);
  const signed = new TextEncoder().encode(`${head}.${body}`);
  if (!(await crypto.subtle.verify(rsa.name, key, bytes(signature), signed))) return false;
  const claims = json(body);
  const now = Date.now() / 1000;
  return (
    claims.iss === issuer &&
    claims.aud === audience &&
    claims.exp > now &&
    claims.nbf <= now + 60 &&
    claims.repository_id === repository &&
    claims.repository_owner_id === owner
  );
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
  if (picture.byteLength > maxBytes) return new Response('Too big', { status: 413 });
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

const publisher = {
  async fetch(request, env) {
    const pass = /^Bearer (\S+)$/.exec(request.headers.get('authorization') ?? '')?.[1];
    if (!pass || !(await isOurs(pass).catch(() => false))) {
      return new Response('Not allowed', { status: 401 });
    }
    const url = new URL(request.url);
    if (request.method === 'GET' && url.pathname === '/books') return list(url, env.PICTURES);
    if (request.method === 'PUT') return store(url.pathname.slice(1), request, env.PICTURES);
    return new Response('Not found', { status: 404 });
  },
};

export default publisher;
