/** "A raincoat" as said after "or": "a raincoat". */
export const lowerFirst = (text: string) =>
  text.replace(/^[A-ZÁÉÍÓÚÑ](?=[a-záéíóúñ ])/, (first) => first.toLowerCase());

/** An answer read as a question, unless it already ends in its own ! or ?. */
const asked = (text: string) => (/[!?.…]$/.test(text) ? text : `${text}?`);

/**
 * What is said for an answer in English, by its place in the question. In a file
 * of its own so that scripts/narration/lines.mjs can have it recorded.
 */
export const answerAsked = (label: string, index: number) =>
  asked(index === 0 ? label : `Or ${lowerFirst(label)}`);
