import { useEffect, useMemo, useState } from 'react';
import { Platform } from 'react-native';

import { artStyle } from '@/artStyles/catalog';
import type { Picture } from '@/reader/books';
import { loadSaved, save } from '@/storage/device';

import type { MadeStory } from './endpoints';
import { mascotKinds } from './types';

/**
 * Real pictures for a story the family made, painted by our free picture maker
 * (cloudflare/painter.js). Every page starts with today's place picture and
 * swaps to its painting once it is ready; anything that goes wrong keeps today's
 * picture. Painted pictures are remembered on the device, so they come once.
 */

/** Where the picture maker answers: the same site on the web, the live site in the app. */
function painterAddress(): string | undefined {
  if (Platform.OS !== 'web') return 'https://lullumi.app/api/paint';
  const origin = globalThis.location?.origin ?? '';
  return /^https:\/\/((test|preview)\.)?lullumi\.app$/.test(origin)
    ? `${origin}/api/paint`
    : undefined;
}

/** Words that start with a capital letter, in any alphabet. */
const capitalised = /[\p{Lu}][\p{L}\p{M}'’]*/gu;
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

/**
 * A page's scene with nothing about the child in it: their name becomes "a child",
 * and the names the family typed (see typedNames) become "their friend".
 */
export function sceneForPainter(scene: string, names: ReadonlySet<string>): string {
  const named = scene
    .replace(/\{name\}/g, (_, at: number, text: string) =>
      startsSentence(text, at) ? 'A child' : 'a child',
    )
    .replace(capitalised, (word, at: number, text: string) => {
      if (!names.has(word.toLowerCase())) return word;
      return startsSentence(text, at) ? 'Their friend' : 'their friend';
    });
  // The painter doesn't know our friends: say what each one is.
  const kinds = Object.entries(mascotKinds)
    .filter(([friend]) => new RegExp(`\\b${friend}\\b`).test(named))
    .map(([friend, kind]) => `${friend} is a little ${kind}.`);
  return [named, ...kinds].join(' ');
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

/** The look the family picked, in words for the painter, or the story's own. */
function styleOf({ story, pictureStyle }: Pick<MadeStory, 'story' | 'pictureStyle'>): string {
  const picked = pictureStyle === undefined ? undefined : artStyle(pictureStyle);
  return picked ? `${picked.name}: ${picked.look}` : story.artStyle;
}

const savedName = (id: string) => `made-pictures:${id}`;

/**
 * The pictures for a made story's pages: today's place picture at first, then
 * each painted page as it arrives, the first page first. Stops asking for the
 * day once the picture maker's daily pictures are used up.
 */
export function useLivePictures(
  made: Pick<MadeStory, 'id' | 'story' | 'heard' | 'pictureStyle'>,
  fallback: Picture,
): readonly Picture[] {
  const pages = made.story.scenes.length;
  const [painted, setPainted] = useState<readonly (string | null)[]>(() => {
    const saved = loadSaved<(string | null)[]>(savedName(made.id));
    return Array.isArray(saved) && saved.length === pages ? saved : Array(pages).fill(null);
  });

  useEffect(() => {
    const address = painterAddress();
    if (!address) return;
    let stopped = false;
    const names = typedNames(made.story.scenes, made.heard);
    void (async () => {
      const found = [...painted];
      for (let page = 0; page < pages && !stopped; page++) {
        if (found[page]) continue;
        const scene = sceneForPainter(made.story.scenes[page]!, names);
        const answer = await paintPage(address, scene, styleOf(made));
        if (stopped) return;
        if ('url' in answer) {
          found[page] = answer.url;
          save(savedName(made.id), found);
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
    // Paint once per story opened; `painted` only seeds the first run.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [made.id]);

  return useMemo(() => painted.map((url) => url ?? fallback), [painted, fallback]);
}
