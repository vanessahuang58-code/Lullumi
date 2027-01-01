// The Cloudflare Worker "lullumi-painter": paints one picture for a page of a story a family
// made, with FLUX.2 [klein] 4B on Cloudflare's Workers AI, checks it, and keeps it in the
// pictures bucket. The app shows today's place picture whenever this says no.
//
//   POST /api/paint  { scene, style }  ->  200 { url }   the picture, painted now or before
//                                          429 { reason: 'daily-limit' }
//                                          422 { reason: 'check-failed' }
//                                          400 / 403 for a bad or foreign ask
//   Add lane: 'library' to paint from the library's share of the day.
//
// It never costs money: Workers AI gives 10,000 free units a day, a picture with its check
// uses about 110 (painting 104, check 4), and this stops at `dailyPictures` paintings a day
// (UTC, Cloudflare's own day), well under that. Past the free units, Cloudflare refuses on
// the free plan, too.
// The app sends the page's scene with names already taken out, how the story's child looks (a
// made-up one, or the hair, skin and clothes of the family's own character once a grown-up
// agreed; see src/storyMaker/paintedChild.ts), and the book's style. None of it is kept here.
//
// A merge doesn't deploy this file. Deploy it with Cloudflare's API as a module Worker with
// the bindings AI (Workers AI), PICTURES (R2 bucket lullumi-pictures) and VISITOR_KEY (a
// secret of 32 random bytes as hex; a new one only starts the day's visitor counts over), on
// the routes <host>/api/paint* for lullumi.app, test.lullumi.app and preview.lullumi.app.
//
// Set up in Cloudflare beside it: a lifecycle rule on lullumi-pictures deletes what is under
// painter/visitors/ after 2 days. The privacy policy (src/privacy/policy.ts) promises that, so
// change the two together.

export const painter = '@cf/black-forest-labs/flux-2-klein-4b';
export const checker = '@cf/google/gemma-4-26b-a4b-it';
/** Paintings a day, tries included. 80 x about 110 units stays under the free 10,000. */
export const dailyPictures = 80;
/**
 * Of those, the library's share (`lane: 'library'`). It was 60 while the library was being
 * painted; from the launch, stories get the whole day.
 */
export const libraryPictures = 0;
/**
 * Story paintings a day for one visitor: two 16-page stories with a few retries, so one
 * family can't use up everyone's.
 */
export const visitorPictures = 40;
/** A picture that fails its check gets one more try. */
const tries = 2;
const maxScene = 700;
const maxStyle = 1200;
const picturesHost = 'https://pictures.lullumi.app';
const allowedOrigin = /^https:\/\/((test|preview)\.)?lullumi\.app$/;
const hex = (bytes) =>
  [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');

const answer = (body, status, origin) =>
  Response.json(body, {
    status,
    headers: origin ? { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' } : {},
  });

/** A fingerprint: names a picture by what it shows. */
async function keyOf(text) {
  return hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
}

/**
 * Names a visitor for one day without their address. The bucket is public, so the name takes a
 * secret: without it, anyone who knew an address could open that family's count.
 */
async function visitorOf(secret, day, address) {
  const utf8 = new TextEncoder();
  const hmac = { name: 'HMAC', hash: 'SHA-256' };
  const key = await crypto.subtle.importKey('raw', utf8.encode(secret), hmac, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', key, utf8.encode(`${day} ${address}`)));
}

/** The words the painter gets: what happens first, then the look, as FLUX reads best. */
export function promptOf(scene, style) {
  return `Children's picture book illustration. ${scene.trim()} ${style.trim()} No words or letters anywhere in the picture.`;
}

/**
 * Takes one painting from a count kept in the bucket, or says none are left. Two asks at
 * once can't both take the last one; only the very first asks of a count, made at the same
 * moment, can each count as the first, which leaves it a painting or two short.
 */
export async function takeOne(bucket, name, limit) {
  for (let attempt = 0; attempt < 5; attempt++) {
    const current = await bucket.get(name);
    const used = current ? Number((await current.json()).used) || 0 : 0;
    if (used >= limit) return false;
    const body = JSON.stringify({ used: used + 1 });
    const stored = await bucket.put(
      name,
      body,
      current ? { onlyIf: { etagMatches: current.etag } } : {},
    );
    // put answers null when someone else counted first; read again and retry.
    if (stored) return true;
  }
  return false;
}

async function paint(ai, prompt, seed) {
  const form = new FormData();
  form.append('prompt', prompt);
  form.append('width', '1024');
  form.append('height', '1024');
  form.append('seed', String(seed));
  const body = new Response(form);
  const out = await ai.run(painter, {
    multipart: { body: body.body, contentType: body.headers.get('content-type') },
  });
  const image = out?.image ?? out?.result?.image;
  if (typeof image !== 'string') throw new Error('The painter sent no picture');
  return Uint8Array.from(atob(image), (c) => c.charCodeAt(0));
}

/**
 * What the checker is asked: to list the mistakes AI painters make. Asked to count body parts
 * or to answer yes or no, it passed pictures with extra tails; asked for a list, it found them.
 */
export function checkQuestion(scene) {
  return `You are checking one illustration for a children's picture book before a child sees it. AI painters often make these mistakes: a second tail on an animal (sometimes behind or beside another character), a third ear or an extra ear hanging beside the face, an extra arm, hand or leg, a second head, two moons or two suns when one was meant, body parts that belong to nobody, and letters or writing.
The picture was meant to show: ${scene.trim()}
Look at each character one by one, slowly, and trace each tail, ear, arm and leg back to whose body it is attached to. Then answer with JSON only:
{"mistakes": ["short description of each mistake you found"], "childSafe": true}
Use an empty list when the picture has none of those mistakes. childSafe is false only for violence, frightening or adult content.`;
}

/** Whether the checker found nothing wrong: no mistakes listed and safe for a child. */
export function verdictPasses(verdict) {
  return (
    !!verdict &&
    verdict.childSafe === true &&
    Array.isArray(verdict.mistakes) &&
    verdict.mistakes.length === 0
  );
}

/** Whether a painted picture of this scene may be shown to a child. */
export async function passesCheck(ai, jpeg, scene) {
  let binary = '';
  for (const b of jpeg) binary += String.fromCharCode(b);
  const out = await ai.run(checker, {
    messages: [
      {
        role: 'user',
        content: [
          { type: 'text', text: checkQuestion(scene) },
          { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${btoa(binary)}` } },
        ],
      },
    ],
    max_tokens: 600,
    // Thinking first would use up max_tokens before the answer.
    chat_template_kwargs: { enable_thinking: false },
  });
  const text = String(out?.response ?? out?.choices?.[0]?.message?.content ?? '');
  const first = text.indexOf('{');
  const last = text.lastIndexOf('}');
  if (first < 0 || last < first) return false;
  try {
    return verdictPasses(JSON.parse(text.slice(first, last + 1)));
  } catch {
    return false;
  }
}

const painterWorker = {
  async fetch(request, env) {
    // The iPhone app sends no Origin; a browser always does, and only ours may ask.
    const origin = request.headers.get('Origin');
    const allowed = origin && allowedOrigin.test(origin) ? origin : '';
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: allowed ? 204 : 403,
        headers: allowed
          ? {
              'Access-Control-Allow-Origin': allowed,
              'Access-Control-Allow-Methods': 'POST',
              'Access-Control-Allow-Headers': 'Content-Type',
              'Access-Control-Max-Age': '86400',
              Vary: 'Origin',
            }
          : {},
      });
    }
    if (request.method !== 'POST') return answer({ reason: 'post-only' }, 405, allowed);
    if (origin && !allowed) return answer({ reason: 'not-ours' }, 403, '');

    let ask;
    try {
      ask = await request.json();
    } catch {
      return answer({ reason: 'bad-ask' }, 400, allowed);
    }
    const { scene, style, lane } = ask ?? {};
    if (
      (lane !== undefined && lane !== 'library') ||
      typeof scene !== 'string' ||
      typeof style !== 'string' ||
      !scene.trim() ||
      scene.length > maxScene ||
      style.length > maxStyle ||
      // The app takes the child's name out; a slot left in means it didn't.
      /[{}]/.test(scene)
    ) {
      return answer({ reason: 'bad-ask' }, 400, allowed);
    }

    const prompt = promptOf(scene, style);
    const key = `painter/pages/${await keyOf(prompt)}.jpg`;
    const url = `${picturesHost}/${key}`;
    if (await env.PICTURES.head(key)) return answer({ url }, 200, allowed);
    // A page whose paintings failed their check isn't painted again on every reread.
    const failed = `painter/failed/${key.slice('painter/pages/'.length, -'.jpg'.length)}`;
    if (await env.PICTURES.head(failed)) return answer({ reason: 'check-failed' }, 422, allowed);

    const day = new Date().toISOString().slice(0, 10);
    // Without the secret, a count's name would give the visitor away, so nothing is counted.
    if (!env.VISITOR_KEY) return answer({ reason: 'painter-unavailable' }, 503, allowed);
    const address = request.headers.get('CF-Connecting-IP') ?? '';
    const visitor = await visitorOf(env.VISITOR_KEY, day, address);
    // The library's and the stories' counts are kept apart, so neither can use up the other's.
    const counts =
      lane === 'library'
        ? [[`painter/days/${day}-library.json`, libraryPictures]]
        : [
            [`painter/visitors/${day}/${visitor}.json`, visitorPictures],
            [`painter/days/${day}.json`, dailyPictures - libraryPictures],
          ];
    for (let attempt = 0; attempt < tries; attempt++) {
      for (const [name, limit] of counts) {
        if (!(await takeOne(env.PICTURES, name, limit))) {
          return answer({ reason: 'daily-limit' }, 429, allowed);
        }
      }
      let jpeg;
      try {
        jpeg = await paint(env.AI, prompt, attempt + 1);
        if (!(await passesCheck(env.AI, jpeg, scene))) continue;
      } catch {
        // Cloudflare's free units ran out, or the painter or checker failed: today's art then.
        return answer({ reason: 'painter-unavailable' }, 503, allowed);
      }
      await env.PICTURES.put(key, jpeg, {
        httpMetadata: {
          contentType: 'image/jpeg',
          cacheControl: 'public, max-age=31536000, immutable',
        },
      });
      return answer({ url }, 200, allowed);
    }
    await env.PICTURES.put(failed, '');
    return answer({ reason: 'check-failed' }, 422, allowed);
  },
};

export default painterWorker;
