import { withArticle } from './template';
import type { StoryKind } from './types';

/**
 * A little idea to build on: three sentences a parent and child add their own
 * details to. It fixes the story's plot and who and what is in it, so the book
 * tells what the spark said.
 */
export interface Spark {
  /** The plot it starts, by its id in the kind's recipe. */
  readonly premise: string;
  readonly kind: StoryKind;
  /** The three sentences, as shown. */
  readonly text: string;
  /** Who it is about. None in a mystery, where the family makes up who did it. */
  readonly friend?: { readonly kind: string; readonly name: string };
  /** What it names besides, and nothing it doesn't: those the family may still add. */
  readonly food?: string;
  readonly thing?: string;
  readonly toy?: string;
  readonly instrument?: string;
}

/** All that a story from an idea is about: the spark it builds on too, if any. */
export const toldIdea = (idea: string, spark?: Spark) => (spark ? `${spark.text} ${idea}` : idea);

/**
 * Who a spark can be about. Each kind keeps one name, so there are few enough
 * sentences to record them all in the storyteller's voice.
 */
const friends = [
  { kind: 'unicorn', name: 'Pip' },
  { kind: 'dragon', name: 'Ziggy' },
  { kind: 'penguin', name: 'Pickle' },
  { kind: 'hedgehog', name: 'Biscuit' },
  { kind: 'sloth', name: 'Mo' },
  { kind: 'llama', name: 'Dottie' },
  { kind: 'raccoon', name: 'Bo' },
  { kind: 'flamingo', name: 'Kiki' },
  { kind: 'koala', name: 'Bean' },
  { kind: 'giraffe', name: 'Noodle' },
  { kind: 'moose', name: 'Tilly' },
  { kind: 'goat', name: 'Momo' },
  { kind: 'yeti', name: 'Cocoa' },
];
const foods = [
  'pancakes',
  'spaghetti',
  'waffles',
  'cupcakes',
  'meatballs',
  'popcorn',
  'cookies',
  'pizza',
  'muffins',
  'dumplings',
  'tacos',
  'lasagna',
];
const things = ['teapot', 'umbrella', 'lantern', 'alarm clock', 'golden key', 'snow globe'];
const toys = ['teddy bear', 'kite', 'yo-yo', 'rubber duck', 'spinning top'];
const instruments = ['tuba', 'drum', 'trumpet', 'kazoo', 'banjo'];

/**
 * One for each plot: `[plot, three sentences]`. `{friend}` is "a unicorn named
 * Pip", `{it}` is "Pip". Each says only what its plot tells, and ends on
 * something a child will want to add to.
 */
const sentences: Readonly<Record<StoryKind, readonly (readonly [string, string])[]>> = {
  silly: [
    [
      'runaway-food',
      'Lunch was ready, but the {food} grew two tiny legs and ran out the door! {friend} saw it zoom past, laughing all the way. Nobody has ever caught a lunch this fast.',
    ],
    [
      'sneeze-magic',
      'Every time {friend} sneezes, something turns into something else. Achoo! A tree is now a giant stick of candy. And {it} can feel another sneeze coming.',
    ],
    [
      'giant-thing',
      'There is a tiny {thing} on the path, and it will not stop growing. Now it is as big as a house, and {friend} is sitting on top. The {thing} is a little embarrassed.',
    ],
    [
      'toy-party',
      'The {toy} just woke up and wants to throw a party. Now every toy is dancing, and the noise has woken {friend}. This party is getting out of hand!',
    ],
    [
      'upside-down',
      'This morning, everything is upside down. The rain falls up, breakfast is on the ceiling, and {friend} is walking on the sky. {it} would like to know who did this.',
    ],
    [
      'hiccup-bounce',
      '{friend} has the hiccups. But these are bouncing hiccups, and each one goes higher than the last. Even the birds are getting out of the way!',
    ],
    [
      'color-swap',
      'The grass is purple, the sky is green, and the {food} turned bright blue. {friend} is covered in polka dots. {it} would like the old colors back, please.',
    ],
    [
      'shrunk',
      'Somebody pressed a shiny button on the {thing}. Pop! Now they are as small as beans, and {friend} looks as big as a mountain. Please watch your feet!',
    ],
    [
      'joke-weather',
      'Look out the window: it is raining {food}! {friend} ran outside with an umbrella to catch it all. Now it is up to everyone’s knees.',
    ],
    [
      'swapped-voices',
      '{friend} said good morning, but it came out as “Quack!” Now the cats roar, the dogs meow, and somewhere a duck is being very polite. Nobody can find their own voice.',
    ],
  ],
  mystery: [
    [
      'missing-thing',
      'The {thing} is gone from the windowsill! There are tiny footprints and a crumb of {food}. Who took it, and what do they look like?',
    ],
    [
      'glowing-trail',
      'There are glowing footprints all over the grass. They go around the house, over a stream and into the trees. Who has feet like that?',
    ],
    [
      'secret-door',
      'A tiny blue door has popped up at the bottom of the wall. It smells like warm {food}, and someone inside is humming. Who lives in there?',
    ],
    [
      'moved-things',
      'Someone moves things around at night. The {toy} is on the lamp, and all the spoons are in a neat little row. Who is this very tidy visitor?',
    ],
    [
      'message-bottle',
      'A little bottle rolled up with a letter inside. It says, “Can anyone find me?” and there is a map drawn in crayon. Who could have sent it?',
    ],
    [
      'shrinking-garden',
      'Somebody is nibbling the garden. They take very neat bites, and they always leave a thank-you leaf. Who is this polite little nibbler?',
    ],
  ],
  teamwork: [
    [
      'first-day',
      '{friend} is scared to go to work. It is the very first day, and {it} has practiced saying hello to a lamp eleven times. The lamp says {it} is ready.',
    ],
    [
      'stuck-friend',
      '{friend} is stuck in a muddy hole. Everyone pulled, and the mud just went squelch. Now it is starting to rain!',
    ],
    [
      'build-together',
      'The big party is tonight, and the stage just fell down. {friend} has a drawing, a hammer and no idea what to do next. Everybody wants to be the boss.',
    ],
    [
      'big-race',
      'It is the day of the big race, and {friend} has been warming up since breakfast. Then, halfway there, {it} trips on a root. Should everyone keep running?',
    ],
    [
      'lost-home',
      '{friend} followed a butterfly and got lost. {it} only remembers that home is near a very big plant. There are a lot of very big plants.',
    ],
    [
      'heavy-load',
      '{friend} has to push the {thing} up a very tall hill by tonight. Every time {it} gets close to the top, it rolls all the way back down. Bump, bump, bump!',
    ],
    [
      'band-show',
      'The show is tonight, and the band lost the {instrument}! {friend} has looked under every seat. {it} even checked inside a sandwich.',
    ],
    [
      'new-kid',
      '{friend} is new here and does not know anybody yet. Everyone is playing, and {it} is watching from far away. {it} is very good at drawing, but nobody knows that.',
    ],
    [
      'broken-bridge',
      'Crack! The bridge broke right in the middle. {friend} is on the other side with all the party snacks. How will everyone get across?',
    ],
  ],
  galaxy: [
    [
      'stars-going-out',
      'The stars are going out, one by one. {friend} just landed in a tiny rocket to ask for help. Somebody has to fix the Star Lighter!',
    ],
    [
      'planet-rescue',
      'A tiny planet has stopped spinning, so it is daytime forever. {friend} lives there and has not slept for a week. {it} is calling for help and yawning a lot.',
    ],
    [
      'comet-crash',
      '{friend} is riding a comet, and it is going much too fast. It just bounced off a moon. {it} would really like to know where the brakes are.',
    ],
    [
      'moon-melting',
      'The moon is dripping like an ice pop. {friend} is up there, catching the drips in a bucket. {it} is going to need a bigger bucket.',
    ],
    [
      'rainbow-bridge',
      'The rainbow bridge in the sky broke, and its colors are spilling everywhere. {friend} is stuck on the far side. Somebody has to catch the colors!',
    ],
    [
      'space-storm',
      'A giant swirly space storm is coming. Ten little space boats are still out there playing. {friend} has to bring every one of them home.',
    ],
    [
      'dragon-egg',
      'A glowing egg fell out of the sky, and it is humming a little song. {friend} says it has to get home before it hatches. Home is at the very edge of the galaxy.',
    ],
    [
      'sun-overslept',
      'The sun did not come up today, because the sun is snoring. {friend} flew up to wake it. It said, “Five more minutes,” and pulled up a cloud blanket.',
    ],
  ],
  bedtime: [
    [
      'cant-sleep-friend',
      '{friend} cannot sleep, not even a little bit. {it} tried counting sheep and got past a thousand. Now the sheep are tired too.',
    ],
    [
      'lost-blanket',
      'It is time for bed, but the snuggle blanket is gone. There is a trail of soft fluff going out to the garden. {friend} saw something soft float by.',
    ],
    [
      'noisy-night',
      'Someone is playing the {instrument} very loudly in the middle of the night. It is {friend}! The big concert is tomorrow, and {it} is nervous.',
    ],
    [
      'sleepy-star',
      'A very small, very sleepy star rolled off its cloud and landed in the grass. {friend} wants to help it get home. But the sky is so high.',
    ],
    [
      'dream-lost',
      'A happy dream floated out the window like a bubble. Inside it are {food}, the {toy} and a sunny day at the beach. {friend} wants to help catch it.',
    ],
    [
      'moon-hiccups',
      'The moon has the hiccups. Every “hic” makes the whole night wobble, and {friend} fell right out of bed. The moon is very sorry.',
    ],
    [
      'lights-wont-dim',
      'The little night-light will not stop shining, because it is scared of the dark. It is so bright that {friend} thinks it is breakfast time. {it} already has a spoon.',
    ],
    [
      'snack-before-sleep',
      'Grrrumble! The whole bedroom is shaking. It is not thunder. It is the tummy of {friend}, who forgot to eat dinner.',
    ],
  ],
};

/** Every spark there is, by its plot. */
export const allSparks = Object.entries(sentences).flatMap(([kind, list]) =>
  list.map(([premise, words]) => ({ kind: kind as StoryKind, premise, words })),
);

/** What sparks are cast from, for tests. */
export const sparkWords = { friends, foods, things, toys, instruments };

type Slot = 'food' | 'thing' | 'toy' | 'instrument';
const slotWords: Readonly<Record<Slot, readonly string[]>> = {
  food: foods,
  thing: things,
  toy: toys,
  instrument: instruments,
};

const pick = <T>(items: readonly T[]): T => items[Math.floor(Math.random() * items.length)]!;

/**
 * A new spark, of the `kind` when one is picked, on a plot not in `seen` while
 * any is left. Its friend is a new one too, so sparks side by side aren't
 * about three animals who are all named Bean.
 */
export function newSpark(kind: StoryKind | undefined, seen: readonly Spark[]): Spark {
  const ofKind = allSparks.filter((s) => !kind || s.kind === kind);
  const fresh = ofKind.filter((s) => !seen.some((had) => had.premise === s.premise));
  const others = ofKind.filter((s) => s.premise !== seen.at(-1)?.premise);
  const { words, kind: storyKind, premise } = pick(fresh.length ? fresh : others);
  const met = seen.map((had) => had.friend?.kind);
  const strangers = friends.filter(({ kind: animal }) => !met.includes(animal));
  const friend = pick(strangers.length ? strangers : friends);
  const cast: { -readonly [slot in Slot]?: string } = {};
  const text = words
    .replaceAll('{friend}', `${withArticle(friend.kind)} named ${friend.name}`)
    .replaceAll('{it}', friend.name)
    .replace(
      /\{(food|thing|toy|instrument)\}/g,
      (_, slot: Slot) => (cast[slot] ??= pick(slotWords[slot])),
    )
    .replace(/(^|[.!?]”? )([a-z])/g, (_, before: string, ch: string) => before + ch.toUpperCase());
  return { premise, kind: storyKind, text, ...cast, ...(storyKind !== 'mystery' && { friend }) };
}

/** How many more sparks a family may ask for after the first, before they use one or think of their own. */
export const moreSparks = 5;
