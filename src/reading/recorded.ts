/**
 * Lullumi's recorded storyteller: Heart by day, a softer Heart blend at
 * night, made with the free Kokoro voice by `scripts/narration/record.py`.
 *
 * Recordings are kept a sentence at a time in `public/narration/`, with the
 * child's name recorded on its own, so any book page, any answer line and
 * any common name can be put together from them. Words with no recording
 * fall back to the device's voice.
 */

/** Which recorded voice reads: day's Heart, or night's softer blend. */
export type NarrationVoice = 'day' | 'night';

/** What the manifest knows: each sentence as clip ids and name slots, and the recorded names. */
export interface NarrationManifest {
  /** A sentence with `{name}` for the child, to its pieces: clip ids, `{name}` or `{name}’s`. */
  readonly sentences: Readonly<Record<string, readonly string[]>>;
  readonly names: readonly string[];
}

/** One recording to play. */
export interface Clip {
  /** Its path under `narration/<voice>/`, without `.mp3`. */
  readonly path: string;
  /** The words from this clip's sentence on, for the device to say if the clip can't play. */
  readonly rest: string;
}

const nameSlot = '{name}';
const possessiveSlot = '{name}’s';

/**
 * Splits words into sentences the way the recordings were made: after
 * . ! ? or …, with an optional closing quote. Must match `record.py`.
 */
export function sentences(text: string): string[] {
  return text
    .split(/(?<=[.!?…])\s+|(?<=[.!?…][”’"])\s+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence !== '');
}

/** The file name a name is recorded under: lowercase letters only, accents dropped (Zoë is zoe). */
export function nameSlug(name: string): string {
  return name
    .normalize('NFD')
    .toLowerCase()
    .replace(/[^a-z]/g, '');
}

/** The sentence with `{name}` where the child's name stands as a word of its own. */
function withNameSlot(sentence: string, name: string): string {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return sentence.replace(new RegExp(`(?<!\\p{L})${escaped}(?!\\p{L})`, 'gu'), nameSlot);
}

/**
 * The recordings that say `text`, in order, or undefined if any sentence of
 * it was not recorded, or it uses a name that was not.
 */
export function clipsFor(
  manifest: NarrationManifest,
  text: string,
  name: string,
): readonly Clip[] | undefined {
  const recordedName = manifest.names.find((known) => nameSlug(known) === nameSlug(name));
  const clips: Clip[] = [];
  // Not a plain lookup, which would find "constructor" and the like in any object.
  const piecesOf = (sentence: string) =>
    Object.hasOwn(manifest.sentences, sentence) ? manifest.sentences[sentence] : undefined;
  const all = sentences(text);
  for (const [at, sentence] of all.entries()) {
    const pieces =
      piecesOf(sentence) ?? (name === '' ? undefined : piecesOf(withNameSlot(sentence, name)));
    if (pieces === undefined) return undefined;
    const rest = all.slice(at).join(' ');
    for (const piece of pieces) {
      if (piece === nameSlot || piece === possessiveSlot) {
        if (recordedName === undefined) return undefined;
        const slug = nameSlug(recordedName);
        clips.push({ path: `names/${slug}${piece === possessiveSlot ? '-s' : ''}`, rest });
      } else clips.push({ path: piece, rest });
    }
  }
  return clips.length > 0 ? clips : undefined;
}

/**
 * How night's voice settles through a book, by where the page falls: plain,
 * then a touch slower and softer, then slower and softer still (8 + 8 + 4).
 */
export function nightStep(page: number, pages: number): { rate: number; volume: number } {
  const through = pages <= 1 ? 0 : page / (pages - 1);
  if (through < 0.4) return { rate: 1, volume: 1 };
  if (through < 0.8) return { rate: 0.97, volume: 0.9 };
  return { rate: 0.94, volume: 0.8 };
}
