import { useSuspense } from '@data-client/react';
import { useEffect, useMemo, useState } from 'react';
import { Platform } from 'react-native';

import { familyOk } from '@/account/promiseOk';
import { artStyle } from '@/artStyles/catalog';
import { getAvatarLook, type AvatarLook } from '@/avatar/look';
import type { Picture } from '@/reader/books';
import { loadSaved, save } from '@/storage/device';

import { picturesName, starName, type MadeStory } from './endpoints';
import { paintedChild } from './paintedChild';
import { capitalize, withArticle } from './template';
import type { Companion, StoryFriend } from './types';

/**
 * Real pictures for a story the family made, painted by our free picture maker
 * (cloudflare/painter.js). Every page starts with today's place picture and
 * swaps to its painting once it is ready; until then, or if it can't be painted, it
 * borrows another page's painting when there is one. Painted pictures are remembered on the device, so they come once.
 */

/** Where the picture maker answers: the same site on the web, the live site in the app. */
function painterAddress(): string | undefined {
  if (Platform.OS !== 'web') return 'https://lullumi.app/api/paint';
  const origin = globalThis.location?.origin ?? '';
  return /^https:\/\/((test|preview)\.)?lullumi\.app$/.test(origin)
    ? `${origin}/api/paint`
    : undefined;
}

/** What the painter draws for each mascot, the same on every page. It doesn't know our friends. */
const mascotLooks: Readonly<Record<Companion, string>> = {
  Lumi: 'a little orange fox with a white tail tip',
  Luna: 'a little gray wolf pup with a gold star on the forehead',
  Dream: 'a little white bunny',
  Nova: 'a little purple cat',
};

/** Words that start with a capital letter, in any alphabet, without a "’s". */
const capitalised = /[\p{Lu}][\p{L}\p{M}]*/gu;
const startsSentence = (text: string, at: number) =>
  at === 0 || /[.!?]\s*["“]?$/.test(text.slice(0, at));

/**
 * The names a family typed in their idea: words from it that the story writes
 * with a capital letter somewhere other than the start of a sentence.
 */
export function typedNames(scenes: readonly string[], heard: readonly string[]): Set<string> {
  const typed = new Set(heard.map((word) => word.toLowerCase()));
  const names = new Set<string>();
  for (const scene of scenes) {
    for (const found of scene.matchAll(capitalised)) {
      const word = found[0].toLowerCase();
      if (typed.has(word) && !startsSentence(scene, found.index ?? 0)) names.add(word);
    }
  }
  return names;
}

/** The longest scene the picture maker takes (maxScene in cloudflare/painter.js). */
const longestScene = 700;

/** The whole sentences of a text that fit in `room` letters. */
function sentencesWithin(text: string, room: number): string {
  if (text.length <= room) return text;
  if (room <= 0) return '';
  const ends = [...text.matchAll(/[.!?]["”]?(?=\s)/g)].map((end) => end.index + end[0].length);
  return text.slice(0, ends.filter((end) => end <= room).at(-1) ?? room);
}

/** Words for the whole group, which don't tell the painter who is in it. */
const wholeGroup = /\b(?:the friends|the others|everyone|(?:they|them) all|all of them)\b/i;

const mentions = (text: string, name: string) =>
  (text.match(capitalised) as readonly string[] | null)?.includes(name) ?? false;

/** What the painter needs to know about a story to paint any page of it. */
export interface Painting {
  /** Who plays the child: see `paintedChild`. */
  readonly child: string;
  readonly friends: readonly StoryFriend[];
  /** Other names the family typed (see `typedNames`). */
  readonly names: ReadonlySet<string>;
}

/**
 * A page's scene for the painter, who sees one page at a time: it says how the story's child and
 * friends look, the same way on every page. No name goes along: the child is "the child", a friend
 * is what they are ("the bear"), and any other name the family typed is "their friend". A page
 * that says "the friends" or "everyone" also says who else that is: the ones met on the pages
 * `before` it.
 */
export function sceneForPainter(
  scene: string,
  { child, friends, names }: Painting,
  before: readonly string[] = [],
): string {
  const roles = new Map([
    ...[...names].map((name) => [name, 'their friend'] as const),
    ...friends.map(({ name, kind }) => [name.toLowerCase(), `the ${kind}`] as const),
  ]);
  const said = (role: string, at: number, text: string) =>
    startsSentence(text, at) ? capitalize(role) : role;
  const named = friends
    // "a shy bear named Dottie" is "a shy bear".
    .reduce((text, { name }) => text.replaceAll(` named ${name}`, ''), scene)
    .replace(/\{name\}/g, (_, at: number, text: string) => said('the child', at, text))
    .replace(capitalised, (word, at: number, text: string) => {
      const role = roles.get(word.toLowerCase());
      return role ? said(role, at, text) : word;
    });
  // A friend the family called Luna is that friend, not our Luna.
  const mascots = Object.entries(mascotLooks).filter(
    ([mascot]) => !roles.has(mascot.toLowerCase()),
  );
  const met = before.join(' ');
  const unnamed = (name: string) => mentions(met, name) && !mentions(scene, name);
  const group = wholeGroup.test(scene)
    ? [
        ...friends.filter(({ name }) => unnamed(name)).map(({ kind }) => `the ${kind}`),
        ...mascots.map(([mascot]) => mascot).filter(unnamed),
      ]
    : [];
  const company = group.length
    ? [`With the child ${group.length > 1 ? 'are' : 'is'} ${group.join(' and ')}.`]
    : [];
  const shown = [named, ...company].join(' ');
  const looks = [
    `The only child in the picture is ${child}.`,
    ...company,
    // "The dragon is a blue dragon", on every page; "The snail is a snail" says nothing.
    ...friends
      .filter(({ kind, look }) => shown.includes(kind) && look !== withArticle(kind))
      .map(({ kind, look }) => `The ${kind} is ${look}.`),
    ...mascots
      .filter(([mascot]) => mentions(shown, mascot))
      .map(([mascot, look]) => `${mascot} is ${look}.`),
  ].join(' ');
  return `${sentencesWithin(named, longestScene - looks.length - 1)} ${looks}`;
}

/**
 * The picture for each page. A page that isn't painted shows the story's nearest painted page, the
 * one before it first, so the child never turns into the stand-in's; with none painted, all show
 * the stand-in.
 */
export function picturesFor(
  painted: readonly (string | null)[],
  standIn: Picture,
): readonly Picture[] {
  const first = painted.find((url) => url !== null) ?? standIn;
  return painted.map(
    (_, page) => painted.slice(0, page + 1).findLast((url) => url !== null) ?? first,
  );
}

export type PaintAnswer =
  { readonly url: string } | { readonly reason: 'daily-limit' | 'check-failed' | 'unavailable' };

/** Asks the picture maker for one page. Never throws: a failure is an answer too. */
export async function paintPage(
  address: string,
  scene: string,
  style: string,
  fetcher: typeof fetch = fetch,
): Promise<PaintAnswer> {
  try {
    const response = await fetcher(address, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ scene, style }),
    });
    const body = (await response.json()) as { url?: unknown; reason?: unknown };
    if (response.ok && typeof body.url === 'string') return { url: body.url };
    if (body.reason === 'daily-limit' || body.reason === 'check-failed')
      return { reason: body.reason };
  } catch {
    // No connection, or the picture maker is down.
  }
  return { reason: 'unavailable' };
}

/** A new look's words are the same by day and night, so a bedtime story adds this. */
const calmAtBedtime =
  'This is a bedtime book: a dim, warm evening version of these colors, still and quiet.';

/** The look the family picked or made from a photo, in words for the painter, or the story's own. */
export function styleOf({
  story,
  pictureStyle,
  newLook,
}: Pick<MadeStory, 'story' | 'pictureStyle' | 'newLook'>): string {
  if (newLook)
    return story.mood === 'bedtime' ? `${newLook.recipe} ${calmAtBedtime}` : newLook.recipe;
  const picked = pictureStyle === undefined ? undefined : artStyle(pictureStyle);
  return picked ? `${picked.name}: ${picked.look}` : story.artStyle;
}

/**
 * The child on every page of a story: the family's own character, for a family that agrees to
 * that, or one we made up. Once a page is painted it stays that child, whatever changes later,
 * unless the family took back its OK.
 */
export async function starOf(
  { id, story }: Pick<MadeStory, 'id' | 'story'>,
  look: AvatarLook,
): Promise<string> {
  const madeUp = paintedChild({ id, mood: story.mood });
  const agrees = await mayPaint();
  if (!agrees) return madeUp;
  const before = loadSaved<string>(starName(id));
  if (typeof before === 'string') return before;
  // A book painted before we kept the child's description shows a made-up one.
  const begun = loadSaved(picturesName(id)) !== undefined;
  return !begun && look.made ? paintedChild({ id, mood: story.mood }, look) : madeUp;
}

/**
 * Whether a story's descriptions, which can hold a child's own words, may go to the picture maker:
 * only once a grown-up has agreed to today's promise. Until then a story keeps our own pictures.
 */
export const mayPaint = async () => (await familyOk()) === 'today';

/**
 * The pictures for a made story's pages: today's place picture at first, then
 * each painted page as it arrives, the first page first. Stops asking for the
 * day once the picture maker's daily pictures are used up.
 */
export function useLivePictures(
  made: Pick<MadeStory, 'id' | 'story' | 'heard' | 'friends' | 'pictureStyle' | 'newLook'>,
  fallback: Picture,
): readonly Picture[] {
  const look = useSuspense(getAvatarLook);
  const pages = made.story.scenes.length;
  const [painted, setPainted] = useState<readonly (string | null)[]>(() => {
    const saved = loadSaved<(string | null)[]>(picturesName(made.id));
    return Array.isArray(saved) && saved.length === pages ? saved : Array(pages).fill(null);
  });

  useEffect(() => {
    const address = painterAddress();
    if (!address) return;
    let stopped = false;
    void (async () => {
      const found = [...painted];
      if (found.every(Boolean) || !(await mayPaint())) return;
      const painting: Painting = {
        child: await starOf(made, look),
        // Stories saved before friends were kept have none.
        friends: made.friends ?? [],
        names: typedNames(made.story.scenes, made.heard),
      };
      for (let page = 0; page < pages && !stopped; page++) {
        if (found[page]) continue;
        const scene = sceneForPainter(
          made.story.scenes[page]!,
          painting,
          made.story.scenes.slice(0, page),
        );
        const answer = await paintPage(address, scene, styleOf(made));
        if (stopped) return;
        if ('url' in answer) {
          found[page] = answer.url;
          save(starName(made.id), painting.child);
          save(picturesName(made.id), found);
          setPainted([...found]);
        } else if (answer.reason !== 'check-failed') {
          // Out for today, or unreachable: today's pictures stay, and we try again next time.
          return;
        }
      }
    })();
    return () => {
      stopped = true;
    };
    // Paint once per story opened; `painted` and `look` only seed the first run.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [made.id]);

  return useMemo(() => picturesFor(painted, fallback), [painted, fallback]);
}
