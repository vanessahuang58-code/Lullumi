import { artStyle, artStyles, type ArtStyle } from './catalog';
import { ideaDna, recommend } from './recommend';
import { picturedStyles } from './samples';
import { score } from './score';

interface Story {
  readonly title: string;
  /** "bedtime" stories only take calm night styles. */
  readonly bedtime: boolean;
  /** One picture note per page. */
  readonly scenes: readonly string[];
}

/**
 * The art style a made story's pictures use: the family's pick when it suits the story as made,
 * else the best fit among the styles families are shown. A pick can stop suiting it when the mixer chose a bedtime story
 * from an idea the picker read as daytime. The looks `seen` lately make room for others.
 */
export function styleForStory(
  idea: string,
  story: Story,
  picked: number | undefined,
  seen?: readonly (readonly ArtStyle[])[],
): number {
  const options = { bedtime: story.bedtime, title: story.title, pages: story.scenes };
  const style = picked === undefined ? undefined : artStyle(picked);
  if (style && score(ideaDna(idea, options), style)) return style.number;
  const best = recommend(idea, picturedStyles, { ...options, count: 1, seen }).top[0];
  // Every story has some usable style; this only falls back if the catalog is empty.
  return best?.style.number ?? artStyles[0]!.number;
}
