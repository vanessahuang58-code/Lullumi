import { expect, it } from '@jest/globals';

import { paintPage, sceneForPainter } from './livePictures';

it("takes the child's name and typed names out of a scene", () => {
  expect(sceneForPainter('{name} and Zara the dragon fly over the sea.', ['dragon', 'zara'])).toBe(
    'A child and their friend the dragon fly over the sea.',
  );
  expect(sceneForPainter('Then Lumi hugs {name}.', [])).toBe(
    'Then Lumi hugs a child. Lumi is a little fox.',
  );
});

it('keeps a typed word that starts a sentence, which is not a name', () => {
  expect(sceneForPainter('Pancakes fall from the sky.', ['pancakes'])).toBe(
    'Pancakes fall from the sky.',
  );
});

const reply = (status: number, body: unknown) =>
  (async () => ({ ok: status < 300, json: async () => body })) as unknown as typeof fetch;

it('turns every answer into a picture or a reason, never an error', async () => {
  const at = 'https://test.lullumi.app/api/paint';
  expect(await paintPage(at, 's', 'st', reply(200, { url: 'https://p/x.jpg' }))).toEqual({
    url: 'https://p/x.jpg',
  });
  expect(await paintPage(at, 's', 'st', reply(429, { reason: 'daily-limit' }))).toEqual({
    reason: 'daily-limit',
  });
  expect(await paintPage(at, 's', 'st', reply(503, { reason: 'painter-unavailable' }))).toEqual({
    reason: 'unavailable',
  });
  const offline = (async () => {
    throw new Error('offline');
  }) as unknown as typeof fetch;
  expect(await paintPage(at, 's', 'st', offline)).toEqual({ reason: 'unavailable' });
});
