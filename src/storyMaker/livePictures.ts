import { useEffect, useState } from 'react';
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

/**
 * A page's scene with nothing about the child in it: their name becomes "a child",
 * and any name the family typed in their idea (a capitalised word from it) becomes
 * "their friend".
 */
export function sceneForPainter(scene: string, heard: readonly string[]): string {
  const typed = new Set(heard.map((word) => word.toLowerCase()));
  const startsSentence = (text: string, at: number) =>
    at === 0 || /[.!?]\s*["“]?$/.test(text.slice(0, at));
  const named = scene
    .replace(/\{name\}/g, (_, at: number, text: string) =>
      startsSentence(text, at) ? 'A child' : 'a child',
    )
    .replace(/\b[A-Z][a-z'’]+\b/g, (word, at: number, text: string) =>
      !startsSentence(text, at) && typed.has(word.toLowerCase()) ? 'their friend' : word,
    );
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
    void (async () => {
      const found = [...painted];
      for (let page = 0; page < pages && !stopped; page++) {
        if (found[page]) continue;
        const scene = sceneForPainter(made.story.scenes[page]!, made.heard);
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

  return painted.map((url) => url ?? fallback);
}
