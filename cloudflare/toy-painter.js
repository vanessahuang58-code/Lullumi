// The Cloudflare Worker "lullumi-toy-painter": draws a child's favorite toy like the kids in
// the character builder, with FLUX.2 [klein] 4B on Cloudflare's Workers AI. The app draws the
// toy itself when this can't, and asks for another picture when it is not a toy.
//
//   POST /api/toy  a JPEG: the toy cut out, on white, under 512 pixels a side
//     ->  200  the drawing, a JPEG on white
//         422 { reason: 'not-a-toy' }     it shows a person, or nothing for a child to see
//         429 { reason: 'daily-limit' }
//         400 / 403 / 503                 a bad or foreign ask, or the painter is away
//
// Neither picture is kept or written to a log. The only things stored are counts of the day's
// drawings: in all, and for each visitor under a name made from the day, their address and a
// secret. A grown-up okays sending the toy each time (src/toy/AddToy.web.tsx).
//
// It never costs money: a drawing with its two checks uses about 120 of the 10,000 free units
// a day, and it counts among the paintings that "lullumi-painter" allows itself.
//
// A merge doesn't deploy this file. Deploy it with Cloudflare's API as a module Worker with
// the bindings AI (Workers AI), PICTURES (R2 bucket lullumi-pictures) and VISITOR_KEY (a
// secret of 32 random bytes as hex; a new one only starts the day's visitor counts over), on
// the routes <host>/api/toy* for lullumi.app, test.lullumi.app and preview.lullumi.app.
//
// A lifecycle rule on lullumi-pictures deletes what is under painter/visitors/ after 2 days.
// The privacy policy promises that, so the visitors' counts stay in that folder.

export const painter = '@cf/black-forest-labs/flux-2-klein-4b';
export const checker = '@cf/google/gemma-4-26b-a4b-it';
/** Paintings a day over everything the free units pay for: the same count, and limit, as "lullumi-painter". */
export const dailyPictures = 80;
/** Of those, how many may be toys, so that stories keep most of them. */
export const dailyToys = 25;
/** Toys a day for one visitor: a few tries at four toys. */
export const visitorToys = 8;
/** A cut-out toy of this size is far smaller. */
const maxBytes = 400_000;
const allowedOrigin = /^https:\/\/((test|preview)\.)?lullumi\.app$/;

const prompt =
  "Redraw this toy as a clean cartoon illustration for a children's app: flat solid colors, soft cel shading, and bold clean dark brown ink outlines around every shape. Big, friendly, simple shapes. Same toy, same pose, same details, and every part keeps the exact color it has in the picture. No fur texture, not a photo, no paint splashes, no border, no shadow on the ground. The whole toy, alone on a plain pure white background.";
/** A random seed now and then gave a pale watercolor with splashes around it. This one draws like the builder's kids. */
const seed = '7';
const question = `This picture will be shown to a small child. Answer with JSON only: {"person": false, "childSafe": true}
person is true only when a real, living human being is in it. A doll, an action figure, a statue or any other toy is not a person.
childSafe is false only for violence, frightening or adult content.`;

const answer = (reason, status, headers) => Response.json({ reason }, { status, headers });

/**
 * Names a visitor for one day without their address. The bucket is public, so the name takes a
 * secret: without it, anyone who knew an address could open that family's count.
 */
async function visitorOf(secret, day, address) {
  const utf8 = new TextEncoder();
  const hmac = { name: 'HMAC', hash: 'SHA-256' };
  const key = await crypto.subtle.importKey('raw', utf8.encode(secret), hmac, false, ['sign']);
  const bytes = await crypto.subtle.sign('HMAC', key, utf8.encode(`${day} ${address}`));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Takes one from a count kept in the bucket, or says none are left. */
async function takeOne(bucket, name, limit) {
  for (let attempt = 0; attempt < 5; attempt++) {
    const current = await bucket.get(name);
    const used = current ? Number((await current.json()).used) || 0 : 0;
    if (used >= limit) return false;
    const stored = await bucket.put(
      name,
      JSON.stringify({ used: used + 1 }),
      current ? { onlyIf: { etagMatches: current.etag } } : {},
    );
    // put answers null when someone else counted first; read again and retry.
    if (stored) return true;
  }
  return false;
}

/** Whether a picture shows no person and nothing a child shouldn't see. */
async function isFine(ai, jpeg) {
  let binary = '';
  for (const b of jpeg) binary += String.fromCharCode(b);
  const out = await ai.run(checker, {
    messages: [
      {
        role: 'user',
        content: [
          { type: 'text', text: question },
          { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${btoa(binary)}` } },
        ],
      },
    ],
    max_tokens: 100,
    // Thinking first would use up max_tokens before the answer.
    chat_template_kwargs: { enable_thinking: false },
  });
  const text = String(out?.response ?? out?.choices?.[0]?.message?.content ?? '');
  // An answer that can't be read throws: the painter is away, which says nothing about the toy.
  const said = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));
  return said.person === false && said.childSafe === true;
}

async function draw(ai, jpeg) {
  const form = new FormData();
  form.append('prompt', prompt);
  form.append('seed', seed);
  form.append('input_image_0', new Blob([jpeg], { type: 'image/jpeg' }), 'toy.jpg');
  form.append('width', '768');
  form.append('height', '768');
  const body = new Response(form);
  const out = await ai.run(painter, {
    multipart: { body: body.body, contentType: body.headers.get('content-type') },
  });
  const image = out?.image ?? out?.result?.image;
  if (typeof image !== 'string') throw new Error('The painter sent no picture');
  return Uint8Array.from(atob(image), (c) => c.charCodeAt(0));
}

const toyPainter = {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') ?? '';
    // A browser always says which page is asking, and only ours may.
    if (!allowedOrigin.test(origin)) return answer('not-ours', 403);
    const headers = {
      'Access-Control-Allow-Origin': origin,
      Vary: 'Origin',
      'Cache-Control': 'no-store',
    };
    if (request.method !== 'POST') return answer('post-only', 405, headers);
    if (Number(request.headers.get('Content-Length')) > maxBytes)
      return answer('bad-ask', 400, headers);
    const toy = new Uint8Array(await request.arrayBuffer());
    const isJpeg = toy[0] === 0xff && toy[1] === 0xd8 && toy[2] === 0xff;
    if (!isJpeg || toy.length > maxBytes) return answer('bad-ask', 400, headers);

    const day = new Date().toISOString().slice(0, 10);
    // Without the secret, a count's name would give the visitor away, so nothing is counted.
    if (!env.VISITOR_KEY) return answer('painter-unavailable', 503, headers);
    const address = request.headers.get('CF-Connecting-IP') ?? '';
    const visitor = await visitorOf(env.VISITOR_KEY, day, address);
    for (const [name, limit] of [
      [`painter/visitors/${day}/${visitor}-toys.json`, visitorToys],
      [`painter/days/${day}-toys.json`, dailyToys],
      [`painter/days/${day}.json`, dailyPictures],
    ]) {
      if (!(await takeOne(env.PICTURES, name, limit))) return answer('daily-limit', 429, headers);
    }
    try {
      if (!(await isFine(env.AI, toy))) return answer('not-a-toy', 422, headers);
      const drawing = await draw(env.AI, toy);
      // The toy was fine, so the app may still draw it.
      if (!(await isFine(env.AI, drawing))) return answer('bad-drawing', 503, headers);
      return new Response(drawing, { headers: { ...headers, 'Content-Type': 'image/jpeg' } });
    } catch {
      return answer('painter-unavailable', 503, headers);
    }
  },
};

export default toyPainter;
