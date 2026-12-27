/**
 * Lullumi's recorded storyteller: Heart, day and night, made with the free
 * Kokoro voice by `scripts/narration/record.py`.
 *
 * Recordings are kept a sentence at a time in `public/narration/`, with the
 * child's name recorded on its own, so any book page, any answer line and
 * any common name can be put together from them. Words with no recording
 * fall back to the device's voice.
 */

/** What the manifest knows: how to put each sentence together, and the recorded names. */
export interface NarrationManifest {
  /**
   * A sentence with `{name}` for the child, to its pieces in order: clip ids, name slots
   * (`{name}`, `{name}’s`, or `{name}.` as a sentence's last word), and pauses in seconds.
   */
  readonly sentences: Readonly<Record<string, readonly (string | number)[]>>;
  readonly names: readonly string[];
  /** How many names share a file, in the order of `names`. */
  readonly namesPerFile: number;
}

/** One recording to play. */
export interface Clip {
  /** Its file under `narration/heart/`. */
  readonly file: string;
  /**
   * Which recording in the file, for a name. Many names share each file, so
   * asking for one never tells the site what the child is called.
   */
  readonly key?: string;
  /** Seconds of silence before it. */
  readonly pause: number;
}

const nameSlot = '{name}';

/** Each name slot, to what its recording's key ends with. */
const slotKeys: Readonly<Record<string, string>> = {
  [nameSlot]: '',
  [`${nameSlot}’s`]: '-s',
  [`${nameSlot}.`]: '-end',
};

/** Seconds of silence between sentences. */
const sentencePause = 0.55;

/** Marks where a sentence ends while splitting; no story has this character. */
const sentenceBreak = '\u0000';

/**
 * Splits words into sentences the way the recordings were made: after
 * . ! ? or …, with an optional closing quote. A small letter after it means
 * the sentence goes on (“Boo!” cries Owl), and so does a title like Mr.
 */
export function sentences(text: string): string[] {
  return text
    .replace(/\b(?:Mrs?|Dr)\.\s+|([.!?…][”’"]?)\s+(?![a-z\s])/g, (found, end?: string) =>
      end === undefined ? found : `${end}${sentenceBreak}`,
    )
    .split(sentenceBreak)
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

/** The words with `{name}` where the child's name stands as a word of its own. */
function withNameSlot(text: string, name: string): string {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return text.replace(new RegExp(`(^|[^\\p{L}])${escaped}(?!\\p{L})`, 'gu'), `$1${nameSlot}`);
}

/** Where a name is among the recorded ones; -1 for one that was not recorded. */
const nameIndex = (manifest: NarrationManifest, slug: string) =>
  manifest.names.findIndex((known) => nameSlug(known) === slug);

const namesFile = (manifest: NarrationManifest, nameAt: number) =>
  `names/${Math.floor(nameAt / manifest.namesPerFile)}.json`;

/** The recording of a name said on its own, if there is one. */
export function nameClip(manifest: NarrationManifest, slug: string): Clip | undefined {
  const nameAt = nameIndex(manifest, slug);
  if (nameAt === -1) return undefined;
  return { file: namesFile(manifest, nameAt), key: `${slug}-end`, pause: 0 };
}

/** Words to say without a change of voice. */
export interface Part {
  readonly words: string;
  /** The recordings that say them, to play as one; without them the device's voice does. */
  readonly clips?: readonly Clip[];
}

/**
 * What says `text`, in order: its recordings, with the device's voice for only
 * the sentences that say a name with no recording. If any other sentence was
 * not recorded, the device says it all, so voices don't take turns on a page.
 * `slug` is the recorded name to say for `name`, where a grown-up picked another.
 */
export function partsFor(
  manifest: NarrationManifest,
  text: string,
  name: string,
  slug = nameSlug(name),
): readonly Part[] {
  const nameAt = nameIndex(manifest, slug);
  const parts: { words: string; clips?: Clip[] }[] = [];
  // Not a plain lookup, which would find "constructor" and the like in any object.
  const piecesOf = (sentence: string) =>
    Object.hasOwn(manifest.sentences, sentence) ? manifest.sentences[sentence] : undefined;
  // Split with the slot in place, so a name typed in small letters still starts a sentence.
  for (const sentence of sentences(name === '' ? text : withNameSlot(text, name))) {
    const printed = sentence.replaceAll(nameSlot, () => name);
    // The words as printed come first: a name can also be a word or friend in the story.
    const pieces = piecesOf(printed) ?? piecesOf(sentence);
    if (pieces === undefined) return [{ words: text }];
    const unknownName = nameAt === -1 && pieces.some((piece) => Object.hasOwn(slotKeys, piece));
    let part = parts.at(-1);
    if (part !== undefined && (part.clips === undefined) === unknownName) {
      part.words += ` ${printed}`;
    } else {
      part = { words: printed, clips: unknownName ? undefined : [] };
      parts.push(part);
    }
    if (part.clips === undefined) continue;
    let pause = parts.length > 1 || part.clips.length > 0 ? sentencePause : 0;
    for (const piece of pieces) {
      if (typeof piece === 'number') {
        pause = piece;
        continue;
      }
      const slot = slotKeys[piece];
      if (slot === undefined) part.clips.push({ file: `${piece}.mp3`, pause });
      else {
        part.clips.push({ file: namesFile(manifest, nameAt), key: slug + slot, pause });
      }
      pause = 0;
    }
  }
  return parts.length > 0 ? parts : [{ words: text }];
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
