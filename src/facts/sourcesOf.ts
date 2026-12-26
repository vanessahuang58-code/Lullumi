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
  return pages.map(([url, name]) => {
    const same = pages.filter(([, other]) => other === name);
    const nth = same.findIndex(([other]) => other === url) + 1;
    return { url, label: same.length > 1 ? `${name}, page ${nth}` : name };
  });
}
