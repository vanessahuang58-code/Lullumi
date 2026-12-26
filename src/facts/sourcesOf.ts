import type { Topic } from './types';

/** The pages a topic's facts come from, each once, with a name of its own for its link. */
export function sourcesOf(
  topic: Topic,
): readonly { readonly url: string; readonly label: string }[] {
  const names = new Map(
    topic.wonders.flatMap(({ facts }) =>
      facts.map(({ source }) => [source.url, source.name.replace(/^the /, '')] as const),
    ),
  );
  const pages = [...names];
  return pages.map(([url, name], i) => {
    const nth = pages.slice(0, i + 1).filter(([, other]) => other === name).length;
    return { url, label: nth > 1 ? `${name}, page ${nth}` : name };
  });
}
