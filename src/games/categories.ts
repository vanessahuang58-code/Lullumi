import { difficulty } from '@/reading/vocab';

import { shuffle, type Random } from './shuffle';

/**
 * Word topics for Picture Match: every word comes with a picture a child
 * knows, so even children who can't read yet can play by sounding the words
 * out. Pictures are emoji, so they need no painting and look right on every
 * device.
 */

/** A word and the picture that shows it. */
export interface PictureWord {
  readonly word: string;
  readonly picture: string;
}

export type TopicId = 'animals' | 'food' | 'colors' | 'feelings' | 'space';

export interface Topic {
  readonly id: TopicId;
  readonly title: string;
  readonly icon: string;
  readonly words: readonly PictureWord[];
}

/** Turns "cat 🐱, dog 🐶" into picture words. */
function words(list: string): readonly PictureWord[] {
  return list
    .split(',')
    .map((entry) => entry.trim().split(/\s+/))
    .map(([word, picture]) => ({ word: word!, picture: picture! }));
}

export const topics: readonly Topic[] = [
  {
    id: 'animals',
    title: 'Animals',
    icon: '🐾',
    words: words(
      `cat 🐱, dog 🐶, pig 🐷, cow 🐮, fox 🦊, owl 🦉, bear 🐻, frog 🐸, duck 🦆, lion 🦁,
      horse 🐴, mouse 🐭, sheep 🐑, shark 🦈, snail 🐌, whale 🐳, rabbit 🐰, turtle 🐢,
      penguin 🐧, monkey 🐵, zebra 🦓, tiger 🐯, giraffe 🦒, octopus 🐙, elephant 🐘,
      dolphin 🐬, kangaroo 🦘, hedgehog 🦔, flamingo 🦩, butterfly 🦋, crocodile 🐊,
      peacock 🦚, raccoon 🦝, squirrel 🐿️, parrot 🦜, otter 🦦, sloth 🦥, beaver 🦫,
      caterpillar 🐛, hippopotamus 🦛, rhinoceros 🦏, ladybug 🐞, unicorn 🦄, dragon 🐉`,
    ),
  },
  {
    id: 'food',
    title: 'Food',
    icon: '🍎',
    words: words(
      `egg 🥚, pie 🥧, apple 🍎, pear 🍐, cake 🍰, corn 🌽, milk 🥛, bread 🍞, grapes 🍇,
      lemon 🍋, cheese 🧀, carrot 🥕, banana 🍌, cookie 🍪, pizza 🍕, cherries 🍒, honey 🍯,
      peach 🍑, rice 🍚, taco 🌮, peanuts 🥜, mango 🥭, coconut 🥥, potato 🥔, tomato 🍅,
      onion 🧅, garlic 🧄, popcorn 🍿, pretzel 🥨, sandwich 🥪, pancakes 🥞, broccoli 🥦,
      avocado 🥑, cucumber 🥒, mushroom 🍄, pineapple 🍍, blueberries 🫐, strawberry 🍓,
      watermelon 🍉, spaghetti 🍝, dumpling 🥟, croissant 🥐`,
    ),
  },
  {
    id: 'colors',
    title: 'Colors',
    icon: '🎨',
    words: words(
      `red 🔴, blue 🔵, green 🟢, pink 🩷, brown 🟤, black ⚫, white ⚪, gray 🩶,
      yellow 🟡, orange 🟠, purple 🟣, rainbow 🌈`,
    ),
  },
  {
    id: 'feelings',
    title: 'Feelings',
    icon: '😊',
    words: words(
      `sad 😢, mad 😠, happy 😊, sleepy 😴, scared 😨, silly 🤪, sick 🤒, shy 🙈,
      cozy 🥰, calm 😌, worried 😟, excited 🤩, surprised 😲, grumpy 😾,
      confused 😕, nervous 😬, bored 🥱, loving 😍, curious 🧐, embarrassed 😳,
      frustrated 😣, disappointed 😞, peaceful 🕊️`,
    ),
  },
  {
    id: 'space',
    title: 'Space',
    icon: '🚀',
    words: words(
      `sun ☀️, moon 🌙, star ⭐, earth 🌍, comet ☄️, alien 👽, rocket 🚀, planet 🪐,
      galaxy 🌌, eclipse 🌒, astronaut 🧑‍🚀, telescope 🔭,
      satellite 🛰️, spaceship 🛸, sunrise 🌅, night 🌃, cloud ☁️, lightning ⚡`,
    ),
  },
];

export function findTopic(id: string | undefined): Topic | undefined {
  return topics.find((topic) => topic.id === id);
}

/** A "Picture match" question: see `answer`'s picture, pick its word among `choices`. */
export interface PictureQuestion {
  readonly answer: PictureWord;
  readonly choices: readonly PictureWord[];
}

/** Words to pick from in "Picture match". */
export const pictureChoices = 3;

/** Questions in one round, the same as the other games. */
const roundLength = 5;

/** Topic words a round draws from: enough for every question and its wrong choices. */
const poolSize = 8;

/**
 * A round of "Picture match" from a topic: the words nearest the child's
 * word level, with words they met in their books first among equals. Two
 * words never share a picture in one question, so the picture always
 * points to one answer.
 */
export function pictureRound(
  topic: Topic,
  level: number,
  met: ReadonlySet<string> = new Set(),
  random: Random = Math.random,
): readonly PictureQuestion[] {
  const nearest = shuffle(topic.words, random)
    .map((entry) => ({ entry, off: Math.abs(difficulty(entry.word) - level) }))
    .sort((a, b) => a.off - b.off || Number(met.has(b.entry.word)) - Number(met.has(a.entry.word)))
    .slice(0, poolSize)
    .map(({ entry }) => entry);
  return shuffle(nearest, random)
    .slice(0, roundLength)
    .map((answer) => {
      const others = shuffle(
        nearest.filter((entry) => entry.picture !== answer.picture),
        random,
      ).slice(0, pictureChoices - 1);
      return { answer, choices: shuffle([answer, ...others], random) };
    });
}
