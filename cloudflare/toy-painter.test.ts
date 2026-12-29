/** @jest-environment node */
import { expect, it } from '@jest/globals';

import toyPainter, { dailyPictures, dailyToys, painter, visitorToys } from './toy-painter';

/** A stand-in for the pictures bucket. */
function bucket(start: Record<string, number> = {}) {
  const used = new Map(Object.entries(start));
  return {
    used,
    async get(name: string) {
      const count = used.get(name);
      return count === undefined ? null : { etag: '', json: async () => ({ used: count }) };
    },
    async put(name: string, body: string) {
      used.set(name, (JSON.parse(body) as { used: number }).used);
      return {};
    },
  };
}

const jpeg = Uint8Array.from([0xff, 0xd8, 0xff, 0xe0]);

function ai(...checks: object[]) {
  const asked: string[] = [];
  return {
    asked,
    async run(model: string) {
      asked.push(model);
      if (model === painter) return { image: btoa(String.fromCharCode(...jpeg)) };
      return { response: JSON.stringify(checks.shift() ?? { person: false, childSafe: true }) };
    },
  };
}

const ask = (body: Uint8Array = jpeg, origin = 'https://preview.lullumi.app') =>
  new Request('https://preview.lullumi.app/api/toy', {
    method: 'POST',
    headers: { Origin: origin, 'CF-Connecting-IP': '1.2.3.4' },
    body: body as BodyInit,
  });
const day = new Date().toISOString().slice(0, 10);

it('sends the drawing back and keeps only counts', async () => {
  const PICTURES = bucket();
  const response = await toyPainter.fetch(ask(), { AI: ai(), PICTURES });
  expect(response.headers.get('Content-Type')).toBe('image/jpeg');
  expect(new Uint8Array(await response.arrayBuffer())).toEqual(jpeg);
  expect([...PICTURES.used.values()]).toEqual([1, 1, 1]);
});

it('draws no people', async () => {
  const AI = ai({ person: true, childSafe: true });
  const response = await toyPainter.fetch(ask(), { AI, PICTURES: bucket() });
  expect(response.status).toBe(422);
  expect(AI.asked).not.toContain(painter);
});

it('checks what it drew', async () => {
  const AI = ai({ person: false, childSafe: true }, { person: false, childSafe: false });
  expect((await toyPainter.fetch(ask(), { AI, PICTURES: bucket() })).status).toBe(503);
});

it.each([
  [`painter/days/${day}.json`, dailyPictures],
  [`painter/days/${day}-toys.json`, dailyToys],
])('stops when %s is used up', async (name, limit) => {
  const AI = ai();
  const PICTURES = bucket({ [name]: limit });
  expect((await toyPainter.fetch(ask(), { AI, PICTURES })).status).toBe(429);
  expect(AI.asked).toEqual([]);
});

it('leaves toys for other visitors', async () => {
  const env = { AI: ai(), PICTURES: bucket() };
  for (let i = 0; i < visitorToys; i++)
    expect((await toyPainter.fetch(ask(), env)).status).toBe(200);
  expect((await toyPainter.fetch(ask(), env)).status).toBe(429);
});

it('answers only our own pages, and only for a picture', async () => {
  const env = { AI: ai(), PICTURES: bucket() };
  expect((await toyPainter.fetch(ask(jpeg, 'https://example.com'), env)).status).toBe(403);
  expect((await toyPainter.fetch(ask(Uint8Array.from([1, 2, 3])), env)).status).toBe(400);
  expect(env.AI.asked).toEqual([]);
});
