import {
  blockedParts,
  blockedPhrases,
  blockedStarts,
  blockedWords,
  safeStarts,
} from './blockedWordsData';

const blocked = new Set(blockedWords);

/** Words in a piece of text, lowercase, with apostrophes kept (don't). */
const wordPattern = /[a-z]+(?:'[a-z]+)*/g;

/**
 * Whether a single word must never appear in a Lullumi story: a blocked word
 * (the list holds every form the dictionary knows: kill, kills, killing), or a
 * word that starts with or contains a rude part.
 */
export function isBlockedWord(word: string): boolean {
  const w = word.toLowerCase().replace(/’/g, "'");
  if (blocked.has(w)) return true;
  if (blockedParts.some((part) => w.includes(part))) return true;
  return (
    blockedStarts.some((start) => w.startsWith(start)) && !safeStarts.some((s) => w.startsWith(s))
  );
}

/** Every blocked word and phrase in a piece of text, as written there in lowercase. */
export function findBlocked(text: string): readonly string[] {
  const lower = text.toLowerCase().replace(/’/g, "'");
  const found = (lower.match(wordPattern) ?? []).filter(isBlockedWord);
  const spaced = ` ${(lower.match(wordPattern) ?? []).join(' ')} `;
  for (const phrase of blockedPhrases) {
    if (spaced.includes(` ${phrase} `)) found.push(phrase);
  }
  return found;
}

/**
 * The text with every blocked word taken out, and what was taken. Only whole
 * words are checked, so a word still being typed (`ass` in `assemble`) stays
 * until it is finished: pass `finished: false` while the child is typing.
 */
export function removeBlocked(
  text: string,
  { finished = true }: { readonly finished?: boolean } = {},
): { readonly text: string; readonly removed: readonly string[] } {
  const removed: string[] = [];
  const cleaned = text.replace(/[A-Za-z’']+/g, (word, offset: number) => {
    const last = offset + word.length === text.length;
    if (last && !finished) return word;
    if (!isBlockedWord(word)) return word;
    removed.push(word.toLowerCase());
    return '';
  });
  let out = cleaned;
  for (const phrase of blockedPhrases) {
    const pattern = new RegExp(`\\b${phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
    out = out.replace(pattern, (match) => {
      removed.push(match.toLowerCase());
      return '';
    });
  }
  return { text: removed.length ? out.replace(/ {2,}/g, ' ') : text, removed };
}
