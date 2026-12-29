import { expect, it } from '@jest/globals';

import { paintPage, picturesFor, sceneForPainter, typedNames } from './livePictures';
import { paintedChild } from './paintedChild';

const painting = {
  child: 'a 6-year-old girl in a yellow dress',
  friends: [],
  names: new Set<string>(),
};
const theChild = 'The only child in the picture is a 6-year-old girl in a yellow dress.';

it("takes the child's name and typed names out of a scene", () => {
  const scenes = ['{name} and Zara the dragon fly.', 'Zara’s wings touch Zoë.', 'Then Zoë waves.'];
  const names = typedNames(scenes, ['dragon', 'zara', 'zoë']);
  expect(names).toEqual(new Set(['zara', 'zoë']));
  expect(scenes.map((scene) => sceneForPainter(scene, { ...painting, names }))).toEqual([
    `The child and their friend the dragon fly. ${theChild}`,
    `Their friend’s wings touch their friend. ${theChild}`,
    `Then their friend waves. ${theChild}`,
  ]);
});

it('says how the child, the friends and the mascots look on every page they are on', () => {
  const friends = [
    { name: 'Dottie', kind: 'bear', look: 'a shy bear with big wings' },
    { name: 'Mo', kind: 'snail', look: 'a snail' },
    { name: 'Zoe', kind: 'dragon', look: 'a blue dragon' },
  ];
  const paint = (scene: string) => sceneForPainter(scene, { ...painting, friends });
  expect(paint('A shy bear named Dottie with big wings met {name}.')).toBe(
    `A shy bear with big wings met the child. ${theChild} The bear is a shy bear with big wings.`,
  );
  expect(paint('Dottie hugged Mo. Lumi clapped.')).toBe(
    `The bear hugged the snail. Lumi clapped. ${theChild} The bear is a shy bear with big wings. Lumi is a little orange fox with a white tail tip.`,
  );
  expect(paint('Zoe flew.')).toContain('The dragon is a blue dragon.');
});

it('keeps a long page short enough for the painter, with the looks whole', () => {
  const scene = sceneForPainter('{name} jumped over the big moon. '.repeat(40).trim(), painting);
  expect(scene.length).toBeLessThanOrEqual(700);
  expect(scene).toMatch(/moon\. The only child in the picture/);
  expect(scene.endsWith(theChild)).toBe(true);
});

it('keeps a typed word that only starts sentences, which is not a name', () => {
  const scenes = ['Pancakes fall from the sky.', 'Everyone loves pancakes.'];
  const names = typedNames(scenes, ['pancakes']);
  expect(sceneForPainter(scenes[0]!, { ...painting, names })).toContain('Pancakes fall');
});

it('picks one made-up child per story, the same every time', () => {
  const childOf = (id: string, mood = 'daytime') => paintedChild({ id, mood });
  expect(childOf('made-1')).toBe(childOf('made-1'));
  expect(childOf('made-1', 'bedtime')).toMatch(/pajamas$/);
  const seen = new Set(Array.from({ length: 200 }, (_, i) => childOf(`made-${i}`)));
  expect(seen.size).toBe(8);
});

it('shows another painted page where one is missing, so the child stays the same', () => {
  const standIn = 'stand-in';
  expect(picturesFor([null, 'two', null, 'four', null], standIn)).toEqual([
    'two',
    'two',
    'two',
    'four',
    'four',
  ]);
  expect(picturesFor([null, null], standIn)).toEqual([standIn, standIn]);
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
