/**
 * Lullumi's recorded storyteller: Heart, day and night, made with the free
 * Kokoro voice by `scripts/narration/record.py`.
 *
 * Recordings are kept a sentence at a time in `public/narration/`, with the
 * child's name recorded on its own, so any book page, any answer line and
 * any common name can be put together from them. Words with no recording
 * fall back to the device's voice.
 *
 * The list of recorded sentences is split into many small files by a hash of
 * the sentence, so a page fetches only the few that hold its own sentences.
 */

/**
 * How to put a sentence together: clip ids, name slots (`{name}`, `{name}’s`,
 * or `{name}.` as a sentence's last word), and pauses in seconds.
 */
export type Pieces = readonly (string | number)[];

/** The recorded names. */
export interface RecordedNames {
  readonly names: readonly string[];
  /** How many names share a file, in the order of `names`. */
  readonly namesPerFile: number;
}

/** What is known to be recorded: the sentences, with `{name}` for the child, and the names. */
export interface Recorded extends RecordedNames {
  readonly lines: ReadonlyMap<string, Pieces>;
}

/** How many files the list of sentences is split into; record.py's LINE_FILES. */
const lineFiles = 1024;

/** Which file of the list holds a sentence: its FNV-1a hash, as record.py's line_file. */
export function lineFile(sentence: string): string {
  let hash = 2_166_136_261;
  for (let at = 0; at < sentence.length; at++) {
    hash = Math.imul(hash ^ sentence.charCodeAt(at), 16_777_619) >>> 0;
  }
  return `lines/${hash % lineFiles}.json`;
}

/** One recording to play. */
export interface Clip {
  /** Its file under `narration/heart/`, or its whole address if it is stored apart from the site. */
  readonly file: string;
  /**
   * Which recording in the file, for a name. Many names share each file, so
   * asking for one never tells the site what the child is called.
   */
  readonly key?: string;
  /** Seconds of silence before it. */
  readonly pause: number;
}

export const nameSlot = '{name}';

/** Each name slot, to what its recording's key ends with. */
const slotKeys: Readonly<Record<string, string>> = {
  [nameSlot]: '',
  [`${nameSlot}’s`]: '-s',
  [`${nameSlot}.`]: '-end',
};

/**
 * Where the recordings named after their contents' MD5 are; the site's own files
 * have the older ones, with shorter names. scripts/upload-voice.mjs sends them there.
 */
const voiceStore = 'https://pictures.lullumi.app/voice';

const clipFile = (id: string) => (id.length === 32 ? `${voiceStore}/${id}.mp3` : `${id}.mp3`);

/** Seconds of silence between sentences. */
const sentencePause = 0.55;

/** Marks where a sentence ends while splitting; no story has this character. */
const sentenceBreak = '\u0000';

/**
 * Splits words into sentences the way the recordings were made: after
 * . ! ? or …, with an optional closing quote. A small letter after it means
 * the sentence goes on (“Boo!” cries Owl), and so does a title like Mr.
 * A poem's line breaks count as spaces.
 */
export function sentences(text: string): string[] {
  return text
    .replace(/\b(?:Mrs?|Ms|Dr)\.\s+|([.!?…][”’"]?)\s+(?![a-z\s])/g, (found, end?: string) =>
      end === undefined ? found : `${end}${sentenceBreak}`,
    )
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

/** The words with `{name}` where the child's name stands as a word of its own. */
function withNameSlot(text: string, name: string): string {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return text.replace(new RegExp(`(^|[^\\p{L}])${escaped}(?!\\p{L})`, 'gu'), `$1${nameSlot}`);
}

/**
 * The sentences of `text` with `{name}` for the child's name. What is fetched is
 * picked by these, so it never tells the site what the child is called.
 */
export function slottedSentences(text: string, name: string): string[] {
  // Split with the slot in place, so a name typed in small letters still starts a sentence.
  return sentences(name === '' ? text : withNameSlot(text, name));
}

/**
 * How a word said on its own was recorded, as when a child taps "Jars": in small
 * letters, and the child's name as at the end of a sentence. Undefined for more words.
 */
function loneWord(sentence: string): string | undefined {
  if (sentence.includes(' ')) return undefined;
  if (sentence === nameSlot) return `${nameSlot}.`;
  return sentence.toLowerCase().replaceAll("'", '’');
}

/** What a sentence's recording may be listed under, best first. */
export function listedAs(sentence: string): readonly string[] {
  const word = loneWord(sentence);
  return word === undefined || word === sentence ? [sentence] : [sentence, word];
}

/**
 * The word games' hints (src/games/WordCatch.tsx, MeaningMatch.tsx) that end on any word of the child's books: what they and the word
 * were recorded under, to say one after the other. Undefined for other sentences.
 */
export function hintWithWord(sentence: string): readonly [string, string] | undefined {
  const [, hint, word] = /^(That one says|Hmm, that one means) “([^“”]+)”\.$/.exec(sentence) ?? [];
  const alone = word === undefined ? undefined : loneWord(word);
  return alone === undefined ? undefined : [`${hint}:`, alone];
}

/** Seconds of silence between such a hint and its word. */
const wordPause = 0.2;

/**
 * Every way `sentence` may be listed where the child's name is also a friend's, with the
 * printed name in some of its slots: "How should Luna wake {name}?".
 */
function sharedName(sentence: string, name: string): readonly string[] {
  const [first = '', ...rest] = sentence.split(nameSlot);
  // Two slots at least, and never so many that the ways run into the thousands.
  if (rest.length < 2 || rest.length > 8) return [];
  return rest.reduce<readonly string[]>(
    (ways, after) => ways.flatMap((way) => [`${way}${name}${after}`, `${way}${nameSlot}${after}`]),
    [first],
  );
}

/** The slots that say the name, the most common first. */
export const nameSlots = Object.keys(slotKeys);

/** The file with the child's name, and others, as said in `slot`; undefined if it was not recorded. */
export function nameFile(
  { names, namesPerFile }: RecordedNames,
  name: string,
  slot: string,
): string | undefined {
  const slug = nameSlug(name);
  const at = names.findIndex((known) => nameSlug(known) === slug);
  return at === -1 ? undefined : `names/${Math.floor(at / namesPerFile)}${slotKeys[slot]}.json`;
}

/** A word game's hint put together with its word, if both were recorded. */
function hintPieces(lines: Recorded['lines'], sentence: string): Pieces | undefined {
  const [hint, word] = (hintWithWord(sentence) ?? []).map(
    (said) => lines.get(said) ?? (nameSlots.includes(said) ? [said] : undefined),
  );
  return hint && word && [...hint, wordPause, ...word];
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
 * `said` is the recorded name to say for `name`, where a grown-up picked another.
 */
export function partsFor(
  recorded: Recorded,
  text: string,
  name: string,
  said = name,
): readonly Part[] {
  const nameKnown = nameFile(recorded, said, nameSlot) !== undefined;
  const parts: { words: string; clips?: Clip[] }[] = [];
  for (const sentence of slottedSentences(text, name)) {
    const printed = sentence.replaceAll(nameSlot, () => name);
    // The words as printed come first: a name can also be a word or friend in the story.
    // A name alone is said as at a sentence's end, never as inside one.
    const pieces =
      [printed, ...listedAs(sentence), ...sharedName(sentence, name)]
        .map(
          (listed) =>
            recorded.lines.get(listed) ??
            (listed !== nameSlot && nameSlots.includes(listed) ? [listed] : undefined),
        )
        .find((found) => found !== undefined) ?? hintPieces(recorded.lines, sentence);
    if (pieces === undefined) return [{ words: text }];
    const unknownName = !nameKnown && pieces.some((piece) => slotKeys[piece] !== undefined);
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
      const file = slot === undefined ? undefined : nameFile(recorded, said, piece);
      part.clips.push(
        file === undefined
          ? { file: clipFile(piece), pause }
          : { file, key: `${nameSlug(said)}${slot}`, pause },
      );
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
