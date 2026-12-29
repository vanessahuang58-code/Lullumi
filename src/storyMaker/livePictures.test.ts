import { expect, it } from '@jest/globals';

import { paintPage, sceneForPainter, typedNames } from './livePictures';

it("takes the child's name and typed names out of a scene", () => {
  const scenes = ['{name} and Zara the dragon fly.', 'Zara smiles at Zoë.', 'Then Zoë waves.'];
  const names = typedNames(scenes, ['dragon', 'zara', 'zoë']);
  expect(names).toEqual(new Set(['zara', 'zoë']));
  expect(scenes.map((scene) => sceneForPainter(scene, names))).toEqual([
    'A child and their friend the dragon fly.',
    'Their friend smiles at their friend.',
    'Then their friend waves.',
  ]);
  expect(sceneForPainter('Then Lumi hugs {name}.', names)).toBe(
    'Then Lumi hugs a child. Lumi is a little fox.',
  );
});

it('keeps a typed word that only starts sentences, which is not a name', () => {
  const scenes = ['Pancakes fall from the sky.', 'Everyone loves pancakes.'];
  const names = typedNames(scenes, ['pancakes']);
  expect(sceneForPainter(scenes[0]!, names)).toBe('Pancakes fall from the sky.');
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
