import { beforeEach, describe, expect, it } from '@jest/globals';

import { newLook } from '@/artStyles/photo/newLook';
import { AvatarLook } from '@/avatar/look';
import { promiseVersion } from '@/family/promise';
import { forget, save } from '@/storage/device';

import { picturesName, starName } from './endpoints';
import {
  mayPaint,
  paintPage,
  picturesFor,
  sceneForPainter,
  starOf,
  styleOf,
  typedNames,
} from './livePictures';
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

it('says who "the friends" are, counting only the ones met so far', () => {
  const friends = [
    { name: 'Pip', kind: 'penguin', look: 'a tiny penguin' },
    { name: 'Mo', kind: 'snail', look: 'a snail' },
  ];
  const paint = (scene: string, before: string[]) =>
    sceneForPainter(scene, { ...painting, friends }, before);
  const pages = ['{name} met a tiny penguin named Pip.', 'Lumi waved.'];
  const looks = 'The penguin is a tiny penguin. Lumi is a little orange fox with a white tail tip.';
  expect(paint('Then the friends sat in a row.', pages)).toBe(
    `Then the friends sat in a row. ${theChild} With the child are the penguin and Lumi. ${looks}`,
  );
  expect(paint('Everyone slept.', pages.slice(0, 1))).toBe(
    `Everyone slept. ${theChild} With the child is the penguin. The penguin is a tiny penguin.`,
  );
  expect(paint('Pip watched everyone else play.', pages)).toContain(
    'With the child is Lumi. The penguin is a tiny penguin.',
  );
  // A page without the whole group shows only who it names.
  expect(paint('{name} slept.', pages)).toBe(`The child slept. ${theChild}`);
});

it('never sends a name the family typed, even one of our mascots’', () => {
  const friends = [{ name: 'Luna', kind: 'wolf', look: 'a wolf' }];
  expect(
    sceneForPainter('Everyone waved.', { ...painting, friends }, ['{name} met a wolf named Luna.']),
  ).toBe(`Everyone waved. ${theChild} With the child is the wolf.`);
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

describe('the look the painter gets', () => {
  const story = { mood: 'daytime', artStyle: 'soft watercolor' } as Parameters<
    typeof styleOf
  >[0]['story'];
  // Five colors and the longest words for each part: as long as a new look gets.
  const longest = newLook(
    {
      palette: ['#eab632', '#fbe04d', '#7d7f3b', '#93c455', '#a3b594'],
      brightness: 0.2,
      vividness: 0.5,
      contrast: 0.9,
      paper: 0.6,
    },
    'watercolor',
  );

  it('is the one made from a photo, before the best fit', () => {
    expect(styleOf({ story, pictureStyle: 14, newLook: longest })).toBe(
      `${longest.recipe} Light: ${longest.light}.`,
    );
  });

  it('is calm at bedtime, and short enough for the painter', () => {
    const style = styleOf({ story: { ...story, mood: 'bedtime' }, newLook: longest });
    expect(style).toContain(longest.recipe);
    expect(style).toContain('a dim, warm evening');
    expect(style).not.toContain(longest.light);
    // maxStyle in cloudflare/painter.js.
    expect(style.length).toBeLessThanOrEqual(1200);
  });
});

describe('who stars in the pictures', () => {
  const story = { mood: 'daytime' } as Parameters<typeof starOf>[0]['story'];
  const look = AvatarLook.fromJS({ ...AvatarLook.process({ kid: 'boy', skin: 14 }), made: true });
  const star = (id: string, by = look) => starOf({ id, story }, by);
  const madeUp = (id: string) => paintedChild({ id, mood: 'daytime' });
  const agree = (consentVersion: string) =>
    save('family', { consentedAt: '2026-12-29T10:00:00Z', consentVersion });
  beforeEach(() => localStorage.clear());

  it("is the family's own character once a grown-up agreed to today's promise", async () => {
    agree(promiseVersion);
    const words = await star('made-1');
    expect(words).toMatch(/^a 6-year-old boy with very dark brown skin and .* wearing /);
    expect(await star('made-2')).toBe(words);
  });

  it('is a made-up child without that OK, or without a character', async () => {
    expect(await star('made-1')).toBe(madeUp('made-1'));
    agree('2026-12-27b');
    expect(await star('made-1')).toBe(madeUp('made-1'));
    agree(promiseVersion);
    expect(await star('made-1', AvatarLook.fromJS({}))).toBe(madeUp('made-1'));
  });

  it('sends nothing for a family that agreed to an earlier promise, until they agree again', async () => {
    agree('2026-12-27b');
    expect(await mayPaint()).toBe(false);
    agree(promiseVersion);
    expect(await mayPaint()).toBe(true);
  });

  it('sends nothing for a visitor whose grown-up never agreed', async () => {
    expect(await mayPaint()).toBe(false);
  });

  it('is a made-up child again once the OK is taken back, also in a book already begun', async () => {
    agree(promiseVersion);
    save(starName('made-1'), await star('made-1'));
    forget('family');
    expect(await star('made-1')).toBe(madeUp('made-1'));
  });

  it('stays the same child in a book that has painted pages', async () => {
    agree(promiseVersion);
    save(starName('made-1'), madeUp('made-1'));
    expect(await star('made-1')).toBe(madeUp('made-1'));
    // Painted before the child's description was kept.
    save(picturesName('made-2'), ['https://pictures.lullumi.app/painter/pages/a.jpg', null]);
    expect(await star('made-2')).toBe(madeUp('made-2'));
  });
});
