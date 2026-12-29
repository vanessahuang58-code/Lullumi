export const sizes: readonly string[] = 'big little small tiny huge giant tall short long'.split(
  ' ',
);
export const textures: readonly string[] =
  'fluffy fuzzy furry soft sparkly shiny glittery glowing spotted spotty striped stripy silly sleepy brave shy curly pointy round floppy wiggly magic'.split(
    ' ',
  );
export const colors: readonly string[] =
  'red orange yellow green blue purple pink violet teal turquoise gold golden silver brown black white gray grey rainbow'.split(
    ' ',
  );

/** Words that say how a friend or a thing looks, in the order they are said: "tiny fluffy blue". */
export const lookWords: readonly string[] = [...sizes, ...textures, ...colors];

const isLook: ReadonlySet<string> = new Set(lookWords);

/** The look words right before the word at `at`: "tiny red" in "a tiny red bus". Three at most, so it still reads well. */
export function lookBefore(words: readonly string[], at: number): string {
  let from = at;
  while (from > 0 && at - from < 3 && isLook.has(words[from - 1]!)) from--;
  return words.slice(from, at).join(' ');
}

/** A thing without the words in `drop` that lead it: "bus" for "tiny red bus". */
export function plainThing(text: string, drop: readonly string[] = lookWords): string {
  const words = text.split(' ');
  const from = words.findIndex((w) => !drop.includes(w.toLowerCase()));
  return words.slice(Math.max(0, from)).join(' ');
}
