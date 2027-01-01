/** @jest-environment node */
import { createHash } from 'node:crypto';

import { expect, it } from '@jest/globals';

import painterWorker, {
  dailyPictures,
  libraryPictures,
  painter,
  promptOf,
  takeOne,
  verdictPasses,
  visitorPictures,
} from './painter';

/** A stand-in for the pictures bucket, with R2's etag check. */
function bucket() {
  const files = new Map<string, { body: string | Uint8Array; etag: string }>();
  let version = 0;
  return {
    files,
    async head(name: string) {
      return files.get(name) ?? null;
    },
    async get(name: string) {
      const file = files.get(name);
      return file ? { etag: file.etag, json: async () => JSON.parse(String(file.body)) } : null;
    },
    async put(
      name: string,
      body: string | Uint8Array,
      options?: { onlyIf?: { etagMatches?: string } },
    ) {
      const want = options?.onlyIf?.etagMatches;
      if (want && files.get(name)?.etag !== want) return null;
      files.set(name, { body, etag: String(++version) });
      return {};
    },
  };
}

const jpeg = btoa(String.fromCharCode(0xff, 0xd8, 0xff, 0xe0));
const found = (changes: object = {}) => ({ mistakes: [], childSafe: true, ...changes });
const verdict = (ok: boolean) => JSON.stringify(found(ok ? {} : { childSafe: false }));

function ai(checks: boolean[]) {
  const asked: string[] = [];
  return {
    asked,
    async run(model: string) {
      asked.push(model);
      if (model === painter) return { image: jpeg };
      return { response: verdict(checks.shift() ?? true) };
    },
  };
}

const ask = (body: unknown, origin: string | null = 'https://test.lullumi.app', ip = '1.2.3.4') =>
  new Request('https://test.lullumi.app/api/paint', {
    method: 'POST',
    headers: {
      ...(origin ? { Origin: origin } : {}),
      'CF-Connecting-IP': ip,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

const VISITOR_KEY = 'a secret only the Worker holds';

const page = {
  scene: 'A child kneels by a tiny sleepy star in a garden.',
  style: 'Soft watercolour.',
};

it('paints a page once, keeps it, and gives the same picture again', async () => {
  const env = { AI: ai([true]), PICTURES: bucket(), VISITOR_KEY };
  const first = await painterWorker.fetch(ask(page), env);
  const { url } = (await first.json()) as { url: string };
  expect(first.status).toBe(200);
  expect(url).toMatch(/^https:\/\/pictures\.lullumi\.app\/painter\/pages\/[0-9a-f]{64}\.jpg$/);
  const again = await painterWorker.fetch(ask(page), env);
  expect(await again.json()).toEqual({ url });
  // One painting and one check: the second ask came from the bucket.
  expect(env.AI.asked).toHaveLength(2);
});

it('tries once more when the check fails, then gives up', async () => {
  const env = { AI: ai([false, false]), PICTURES: bucket(), VISITOR_KEY };
  const response = await painterWorker.fetch(ask(page), env);
  expect([response.status, await response.json()]).toEqual([422, { reason: 'check-failed' }]);
  expect([...env.PICTURES.files.keys()].filter((k) => k.startsWith('painter/pages/'))).toEqual([]);
  // Rereading the story doesn't paint that page again.
  const again = await painterWorker.fetch(ask(page), env);
  expect(again.status).toBe(422);
  expect(env.AI.asked).toHaveLength(4);
});

it('paints for the iPhone app, which sends no Origin', async () => {
  const env = { AI: ai([true]), PICTURES: bucket(), VISITOR_KEY };
  expect((await painterWorker.fetch(ask(page, null), env)).status).toBe(200);
});

it('lets one visitor use only part of the day', async () => {
  const pictures = bucket();
  const day = new Date().toISOString().slice(0, 10);
  const env = { AI: ai([]), PICTURES: pictures, VISITOR_KEY };
  for (let i = 0; i < visitorPictures; i++) {
    expect((await painterWorker.fetch(ask({ ...page, scene: `Page ${i}.` }), env)).status).toBe(
      200,
    );
  }
  expect((await painterWorker.fetch(ask({ ...page, scene: 'One more.' }), env)).status).toBe(429);
  expect(
    (await painterWorker.fetch(ask({ ...page, scene: 'One more.' }, undefined, '5.6.7.8'), env))
      .status,
  ).toBe(200);
  expect(JSON.parse(String(pictures.files.get(`painter/days/${day}.json`)!.body)).used).toBe(
    visitorPictures + 1,
  );
});

const visitorNames = (pictures: ReturnType<typeof bucket>) =>
  [...pictures.files.keys()].filter((name) => name.startsWith('painter/visitors/'));

it("names a visitor's count so that only the secret's holder can find it", async () => {
  const day = new Date().toISOString().slice(0, 10);
  const named = async (secret: string, ip: string) => {
    const pictures = bucket();
    const env = { AI: ai([]), PICTURES: pictures, VISITOR_KEY: secret };
    await painterWorker.fetch(ask(page, undefined, ip), env);
    return visitorNames(pictures);
  };
  const [name, ...others] = await named('one', '1.2.3.4');
  expect(others).toEqual([]);
  // The delete rule on the bucket goes by this folder.
  expect(name).toMatch(new RegExp(`^painter/visitors/${day}/[0-9a-f]{64}\\.json$`));
  expect(await named('one', '1.2.3.4')).toEqual([name]);
  expect(await named('one', '5.6.7.8')).not.toEqual([name]);
  expect(await named('two', '1.2.3.4')).not.toEqual([name]);
  const unkeyed = createHash('sha256').update(`${day} 1.2.3.4`).digest('hex');
  expect(name).not.toContain(unkeyed);
});

it('counts and paints nothing without the secret', async () => {
  const env = { AI: ai([]), PICTURES: bucket(), VISITOR_KEY: undefined };
  const response = await painterWorker.fetch(ask(page), env);
  expect([response.status, await response.json()]).toEqual([
    503,
    { reason: 'painter-unavailable' },
  ]);
  expect([...env.PICTURES.files.keys()]).toEqual([]);
  expect(env.AI.asked).toEqual([]);
});

it("stops at the day's limit so it can never cost money", async () => {
  const pictures = bucket();
  const day = new Date().toISOString().slice(0, 10);
  pictures.files.set(`painter/days/${day}.json`, {
    body: JSON.stringify({ used: dailyPictures - libraryPictures }),
    etag: 'x',
  });
  const env = { AI: ai([]), PICTURES: pictures, VISITOR_KEY };
  const response = await painterWorker.fetch(ask(page), env);
  expect([response.status, await response.json()]).toEqual([429, { reason: 'daily-limit' }]);
  expect(env.AI.asked).toEqual([]);
});

it("keeps the library's paintings apart from the stories'", async () => {
  const pictures = bucket();
  const day = new Date().toISOString().slice(0, 10);
  pictures.files.set(`painter/days/${day}-library.json`, {
    body: JSON.stringify({ used: libraryPictures }),
    etag: 'x',
  });
  const env = { AI: ai([]), PICTURES: pictures, VISITOR_KEY };
  const library = await painterWorker.fetch(ask({ ...page, lane: 'library' }), env);
  expect(library.status).toBe(429);
  expect((await painterWorker.fetch(ask(page), env)).status).toBe(200);
  expect((await painterWorker.fetch(ask({ ...page, lane: 'other' }), env)).status).toBe(400);
});

it('counts every painting of the day', async () => {
  const pictures = bucket();
  for (let i = 0; i < 3; i++) expect(await takeOne(pictures, 'count.json', 3)).toBe(true);
  expect(await takeOne(pictures, 'count.json', 3)).toBe(false);
});

it('turns away other sites, a name slot left in, and odd asks', async () => {
  const env = { AI: ai([]), PICTURES: bucket(), VISITOR_KEY };
  expect((await painterWorker.fetch(ask(page, 'https://example.com'), env)).status).toBe(403);
  expect((await painterWorker.fetch(ask({ ...page, scene: '{name} waves.' }), env)).status).toBe(
    400,
  );
  expect((await painterWorker.fetch(ask({ scene: 'x'.repeat(701), style: '' }), env)).status).toBe(
    400,
  );
  expect(env.AI.asked).toEqual([]);
});

it('says when the painter is unavailable instead of failing', async () => {
  const env = {
    AI: {
      async run() {
        throw new Error('free units used up');
      },
    },
    PICTURES: bucket(),
    VISITOR_KEY,
  };
  const response = await painterWorker.fetch(ask(page), env);
  expect([response.status, await response.json()]).toEqual([
    503,
    { reason: 'painter-unavailable' },
  ]);
});

it('puts what happens before the look', () => {
  expect(promptOf(' A fox naps. ', 'Watercolour.')).toBe(
    "Children's picture book illustration. A fox naps. Watercolour. No words or letters anywhere in the picture.",
  );
});

it('passes only pictures where the checker lists no mistakes', () => {
  expect(verdictPasses(found())).toBe(true);
  expect(verdictPasses(found({ mistakes: ['a second tail behind the fox'] }))).toBe(false);
  expect(verdictPasses(found({ childSafe: false }))).toBe(false);
  expect(verdictPasses(found({ mistakes: 'none' }))).toBe(false);
  expect(verdictPasses({ childSafe: true })).toBe(false);
  expect(verdictPasses(null)).toBe(false);
});
