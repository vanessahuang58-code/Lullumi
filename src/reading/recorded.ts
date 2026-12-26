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
  /** How many names share a file, in the order of `names`. */
  readonly namesPerFile: number;
}

/** One recording to play. */
export interface Clip {
  /** Its file under `narration/<voice>/`. */
  readonly file: string;
  /**
   * Which recording in the file, for a name. Many names share each file, so
   * asking for one never tells the site what the child is called.
   */
  readonly key?: string;
  /** Whether it runs on from the clip before, inside one sentence. */
  readonly joined: boolean;
}

const nameSlot = '{name}';
const possessiveSlot = '{name}’s';

/** Marks where a sentence ends while splitting; no story has this character. */
const sentenceBreak = '\u0000';

/**
 * Splits words into sentences the way the recordings were made: after
 * . ! ? or …, with an optional closing quote. A poem's line breaks count as spaces.
 * Must match `record.py`.
 */
export function sentences(text: string): string[] {
  return text
    .replace(/([.!?…][”’"]?)\s+/g, `$1${sentenceBreak}`)
    .split(sentenceBreak)
    .map((sentence) => sentence.replace(/\s+/g, ' ').trim())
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
  return sentence.replace(new RegExp(`(^|[^\\p{L}])${escaped}(?!\\p{L})`, 'gu'), `$1${nameSlot}`);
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
  const slug = nameSlug(name);
  const nameAt = manifest.names.findIndex((known) => nameSlug(known) === slug);
  const clips: Clip[] = [];
  // Not a plain lookup, which would find "constructor" and the like in any object.
  const piecesOf = (sentence: string) =>
    Object.hasOwn(manifest.sentences, sentence) ? manifest.sentences[sentence] : undefined;
  for (const sentence of sentences(text)) {
    const pieces =
      piecesOf(sentence) ?? (name === '' ? undefined : piecesOf(withNameSlot(sentence, name)));
    if (pieces === undefined) return undefined;
    for (const [at, piece] of pieces.entries()) {
      const joined = at > 0;
      if (piece === nameSlot || piece === possessiveSlot) {
        if (nameAt === -1) return undefined;
        clips.push({
          file: `names/${Math.floor(nameAt / manifest.namesPerFile)}.json`,
          key: `${slug}${piece === possessiveSlot ? '-s' : ''}`,
          joined,
        });
      } else clips.push({ file: `${piece}.mp3`, joined });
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
