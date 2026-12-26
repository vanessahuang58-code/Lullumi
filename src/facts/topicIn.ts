import type { Topic } from './types';

/** The topic a child's words ask for: the one named first, or none. */
export function topicIn(said: string, topics: readonly Topic[]): Topic | undefined {
  const text = ` ${said.toLowerCase().replace(/[^a-z]+/g, ' ')} `;
  let found: Topic | undefined;
  let first = Infinity;
  for (const topic of topics) {
    for (const word of topic.words) {
      for (const form of [word, `${word}s`, `${word}es`]) {
        const at = text.indexOf(` ${form} `);
        if (at >= 0 && at < first) {
          first = at;
          found = topic;
        }
      }
    }
  }
  return found;
}
