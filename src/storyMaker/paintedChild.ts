import type { LookValues } from '@/avatar/look';
import { lookInWords } from '@/avatar/lookInWords';

import { numberFrom, seededRandom } from './random';

/** A child we made up: how they look, and what they wear by day and to bed. */
interface InventedChild {
  readonly who: string;
  readonly day: string;
  readonly night: string;
}

/** Colors and shapes a painter can repeat: one kind of hair, one or two plain clothes. */
const children: readonly InventedChild[] = [
  {
    who: 'girl with brown skin and black curly hair in two puffs',
    day: 'a yellow dress and white sneakers',
    night: 'yellow pajamas',
  },
  {
    who: 'boy with light skin, freckles and short curly red hair',
    day: 'a green striped shirt and blue shorts',
    night: 'green striped pajamas',
  },
  {
    who: 'girl with light tan skin and straight black hair cut to the chin',
    day: 'a red sweater and blue overalls',
    night: 'red pajamas',
  },
  {
    who: 'boy with dark brown skin and very short black hair',
    day: 'an orange hoodie and gray pants',
    night: 'orange pajamas',
  },
  {
    who: 'girl with tan skin and one long dark brown braid',
    day: 'a teal shirt and a purple skirt',
    night: 'teal pajamas',
  },
  {
    who: 'boy with light tan skin and straight black hair',
    day: 'a blue striped shirt and tan shorts',
    night: 'blue striped pajamas',
  },
  {
    who: 'girl with light skin and wavy blond hair',
    day: 'a purple sweater and green pants',
    night: 'purple pajamas',
  },
  {
    who: 'boy with tan skin and wavy dark brown hair',
    day: 'a red shirt and blue jeans',
    night: 'red pajamas',
  },
];

/**
 * How the painter is told to draw a made story's child: "a 6-year-old girl with ... wearing ...".
 * The same words on every page, so every page shows the same child.
 *
 * With `look` it is the family's own character: girl or boy, hair, skin and clothes, and nothing else about
 * the child (see `lookInWords`). Every child is 6 to the painter, whatever their real age. Pass it
 * only for a family that agrees to today's promise. Without it, it is a child we made up, picked
 * by the story's id alone.
 */
export function paintedChild(
  story: { readonly id: string; readonly mood: string },
  look?: LookValues,
): string {
  if (look) return `a 6-year-old ${look.kid} ${lookInWords(look)}`;
  const { who, day, night } = seededRandom(numberFrom(story.id)).pick(children);
  return `a 6-year-old ${who}, wearing ${story.mood === 'bedtime' ? night : day}`;
}
