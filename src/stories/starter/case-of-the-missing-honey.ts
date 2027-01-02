import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Uh-oh. No honey!',
  '{name} and Dream. Detectives!',
  'Sticky prints! Raccoon? Jam.',
  'Badger? “Asleep. Goodbye.”',
  'Bear? “So sorry!” Not him.',
  'Bzzz… over there?',
  'Crunch. Yuck! Wax!',
  'Follow, follow…',
  'The old oak. Bees!',
  'The bees moved it!',
  'Honey party!',
  'Case closed. Sticky ears.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Here is a mystery to solve. Mrs. Mirabel’s beehive is empty. All the honey is gone!',
  'Here come the detectives, {name} and Dream. Detectives look for clues. Dream looks for snacks too. Munch, munch.',
  'Clue one is sticky paw prints! Zuzu the raccoon has sticky paws. Is it honey? “No, it’s jam!” says Zuzu.',
  'Next they ask the badger. He yawns. “I sleep all day, so I didn’t take it. Goodbye.”',
  'Next they ask the bear. “I’m so sorry!” he says. Did he take the honey? “No. I just say sorry a lot.”',
  'Clue two is a sound. Buzz, buzz! It isn’t coming from the empty hive. It’s coming from up the hill!',
  'Dream sees a crumb on the path and eats it. “Yuck! That’s not a crumb. It’s wax!” Bees make wax. That is clue three!',
  'There is wax on the path. There is buzzing up ahead. {name} follows them both up the hill.',
  'At the top is an old tree with a big hole in it. Inside is a brand-new hive, full of happy bees!',
  'So nobody stole the honey! The old hive was too full, so the bees moved to a new home. They took their honey with them.',
  'Mrs. Mirabel laughs. She builds a bigger hive, with lots of room. Then everyone has a honey party.',
  '“We solved it!” says Dream. “Case closed.” She has honey cake on both ears.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Case file: Something has happened at the bottom of Buttercup Hill. Mrs. Mirabel’s beehive is empty. Every drop of honey is gone!',
  'Detectives {name} and Dream arrive at once. Dream is a very good detective, though she is nearly always hungry. Munch, munch, crumbs.',
  'Clue number one: sticky prints on the hive stand! And here is Zuzu the raccoon, with very sticky paws. “Jam,” says Zuzu. “Strawberry. Want some?”',
  'Next, the badger. He opens one eye. “Badgers sleep in the daytime,” he says. “I was asleep. I am still asleep. Goodbye.”',
  '“It must be the bear!” says Dream. “Bears love honey!” But Cuthbert the bear only says, “Oh, I’m so sorry!” He says sorry for everything. His honey jar is dusty.',
  'Then {name} hears clue number two: a buzzing sound. Bzzzz. But it isn’t coming from the empty hive. It’s coming from up the hill.',
  'Dream finds crumbs on the path, and Dream never wastes a crumb. Crunch. “Yuck! That’s not a crumb. That’s wax!” Clue number three.',
  'True fact: bees make wax from their own bodies to build their honeycomb. So {name} follows the wax crumbs and the buzzing, up, up the hill.',
  'At the top stands an old hollow oak tree. Inside: a brand-new honeycomb, and hundreds of busy bees, buzzing away.',
  'True fact: when a hive gets too crowded, lots of bees fly off with their queen to find a new home. They fill up on honey first, like packing a lunch.',
  'So nobody took the honey. The bees moved it themselves! Mrs. Mirabel laughs and builds a bigger hive. Then everyone has a honey party.',
  '“Case closed,” says Dream, with honey cake on both ears. Cuthbert says sorry for eating the last slice. The badger came too. He was asleep.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Case file: Something has happened at the bottom of Buttercup Hill, where the clover grows thick. Mrs. Mirabel’s white beehive is empty. Every last drop of honey is gone!',
  'Detectives {name} and Dream arrive at once. Dream is a very good detective, though she is nearly always hungry, and her pockets are full of crumbs. Munch, munch.',
  'Clue number one: sticky prints on the hive stand! And here is Zuzu the raccoon, with very sticky paws indeed. “Jam,” says Zuzu, licking one. “Strawberry. Want some?”',
  'Next, they knock on the badger’s door. He opens one eye. “Badgers sleep in the daytime,” he says. “I was asleep. I am still asleep. Goodbye.” The door closes.',
  '“It must be the bear!” says Dream. “Bears love honey!” But Cuthbert the bear only says, “Oh dear, I’m so sorry!” He says sorry for everything. And his honey jar is dusty and empty.',
  'Then {name} hears clue number two: a buzzing sound. Bzzzz. But it isn’t coming from the quiet, empty hive. It’s coming from somewhere up the hill.',
  'Dream spots crumbs on the path, and Dream never wastes a crumb. Crunch. “Yuck! That’s not a crumb at all. That’s wax!” Clue number three, and a very surprised bunny.',
  'True fact: bees make wax from their own bodies, and they use it to build their honeycomb. So {name} follows the wax crumbs and the buzzing, up, up the hill.',
  'At the very top stands an old hollow oak tree. Inside: a brand-new honeycomb, golden and dripping, and hundreds of busy bees, buzzing away.',
  'True fact: when a hive gets too crowded, lots of bees fly off with their queen to find a new home. Before they go, they fill up on honey, like packing a lunch for a trip.',
  'So nobody took the honey. The bees moved it themselves! Mrs. Mirabel laughs and builds a bigger hive with an extra room. Then everyone has a honey party on the hill.',
  '“Case closed,” says Dream, with honey cake on both ears. Cuthbert says sorry for eating the last slice. And the badger came too, in a party hat. He says he was asleep.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Case file: Something has happened at the bottom of Buttercup Hill, where the clover grows thick and sweet. Mrs. Mirabel’s white beehive is empty and quiet. Every last drop of honey is gone!',
  'Detectives {name} and Dream arrive at once. Dream is a very good detective, though she is nearly always hungry, and her pockets are full of crumbs from snacks she has saved for later. Munch, munch.',
  'Clue number one: sticky prints on the hive stand! And here is Zuzu the raccoon, with very sticky paws indeed. “Jam,” says Zuzu, licking one to prove it. “Strawberry. I had a sandwich. Want some?”',
  'Next, they knock on the badger’s round door. He opens one eye. “Badgers sleep in the daytime,” he says. “I was asleep. I am still asleep. Goodbye.” The door closes, very firmly.',
  '“It must be the bear!” says Dream. “Bears love honey!” But Cuthbert the bear only says, “Oh dear, I’m so terribly sorry!” He says sorry for everything, even the weather. And his honey jar is dusty and empty.',
  'Then {name} hears clue number two: a buzzing sound. Bzzzz. But it isn’t coming from the quiet, empty hive. {name} turns slowly. It’s coming from somewhere up the hill.',
  'Dream spots little crumbs on the path, and Dream never wastes a crumb. Crunch. “Yuck! That’s not a crumb at all. That’s wax!” Clue number three, and one very surprised bunny.',
  'True fact: bees make wax from their own bodies, and they use it to build their honeycomb, one six-sided cell at a time. So {name} follows the wax crumbs and the buzzing, up, up the hill.',
  'At the very top stands an old hollow oak tree, creaky and wide. Inside: a brand-new honeycomb, golden and dripping, and hundreds of busy bees, buzzing away like a tiny city.',
  'True fact: when a hive gets too crowded, lots of bees fly off with their queen to find a roomier home. And before they go, they fill up on honey, like packing a lunch for a long trip.',
  'So nobody took the honey after all. The bees moved it themselves! Mrs. Mirabel laughs and builds a bigger hive, with an extra room. Then everyone has a honey party on the hill.',
  '“Case closed,” says Dream, with honey cake on both ears. Cuthbert says sorry for eating the last slice. And the badger came too, in a pointy party hat. He says he was asleep the whole time.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Case file: Something has happened at the bottom of Buttercup Hill, where the clover grows thick and sweet and the bees hum all day. Mrs. Mirabel’s white beehive is empty and quiet. Every last drop of honey is gone!',
  'Detectives {name} and Dream arrive at once. Dream is a very good detective, though she is nearly always hungry, and her pockets are full of crumbs from snacks she has been saving for later. Munch, munch, munch.',
  'Clue number one: sticky prints on the hive stand! And here is Zuzu the raccoon, with very sticky paws indeed. “Jam,” says Zuzu, licking one to prove it. “Strawberry. I had a sandwich. Two, actually. Want some?”',
  'Next, they knock on the badger’s round green door. He opens one eye, and only one. “Badgers sleep in the daytime,” he says. “I was asleep. I am still asleep. Goodbye.” The door closes, very firmly indeed.',
  '“It must be the bear!” says Dream. “Bears love honey!” But Cuthbert the bear only says, “Oh dear, I’m so terribly sorry!” He says sorry for everything, even the weather. And his honey jar is dusty, empty and full of buttons.',
  'Then {name} hears clue number two: a buzzing sound. Bzzzz. But it isn’t coming from the quiet, empty hive. {name} turns slowly, one ear at a time, the way good detectives do. It’s coming from somewhere up the hill.',
  'Dream spots little crumbs on the path, and Dream has never wasted a crumb in her life. Crunch. “Yuck! That’s not a crumb at all. That’s wax!” Clue number three, and one very surprised, slightly disappointed bunny.',
  'True fact: bees make wax from their own bodies, and they use it to build their honeycomb, one neat six-sided cell at a time. So {name} follows the trail of wax crumbs and the buzzing, up, up, up the hill.',
  'At the very top stands an old hollow oak tree, creaky and wide, with a hole like an open mouth. Inside: a brand-new honeycomb, golden and dripping, and hundreds of busy bees, buzzing away like a tiny city.',
  'True fact: when a hive gets too crowded, lots of bees fly off with their queen to find a roomier home. And before they go, they fill up on honey, like packing a lunch for a long trip somewhere new.',
  'So nobody took the honey after all. The bees moved it themselves! Mrs. Mirabel laughs until her hat falls off, and she builds them a bigger hive, with an extra room. Then everyone has a honey party on the hill.',
  '“Case closed,” says Dream, with honey cake on both ears. Cuthbert says sorry for eating the last slice, and then sorry for saying sorry. And the badger came too, in a pointy party hat. He says he was asleep the whole time.',
];

export default {
  id: 'case-of-the-missing-honey',
  title: 'The Case of the Missing Honey',
  mood: 'daytime',
  genre: 'mysteries',
  voice: 'case-file',
  touches: ['animal-detectives', 'ask-why'],
  blurb:
    'Every drop of honey has vanished from Mrs. Mirabel’s beehive! Detectives {name} and Dream question a sticky raccoon, a sleepy badger and a very sorry bear, then follow a trail of wax crumbs to the truth.',
  lesson: 'Look at the clues before you blame someone, because the answer may surprise you.',
  artStyle:
    'Cozy, old-fashioned picture-book art in soft pencil and gentle watercolor washes, like a well-loved storybook from a grandparent’s shelf: a rolling hill of clover and buttercups, a white wooden beehive at the bottom, a badger’s round green door in a bank, and a creaky hollow oak at the top full of golden honeycomb. Dream is a white bunny detective in a tiny tweed cap, crumbs always on her whiskers. Zuzu is a raccoon with jam-pink sticky paws, Cuthbert is a large, gentle brown bear who looks apologetic, and the badger is grumpy and sleepy in a striped nightcap (later a pointy party hat). Mrs. Mirabel is a cheerful beekeeper with a big veiled hat. Bees drawn small, round and friendly. Palette of honey gold, clover green and cream.',
  scenes: [
    'Mrs. Mirabel peering into an empty white beehive.',
    '{name} and Dream arriving, Dream munching with crumbs on her whiskers.',
    'Zuzu the raccoon showing jam-sticky paws.',
    'The grumpy badger peeking one eye out of a round green door.',
    'Cuthbert the bear apologizing, holding a dusty empty jar.',
    '{name} listening; a buzz coming from up the hill.',
    'Dream crunching a “crumb” and pulling a yuck face. Wax!',
    'A trail of wax crumbs leading up the clover hill.',
    'A hollow oak full of golden honeycomb and busy bees.',
    'Bees flying with their queen to a new home (a little diagram).',
    'A honey party on the hill with everyone, even the badger.',
    'Dream with honey cake on both ears; the badger in a party hat.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'What should Detective {name} use first: a magnifying glass or a notebook?',
      options: [
        {
          icon: '🔍',
          label: 'A magnifying glass',
          line: '{name} holds up a magnifying glass. Look closely…',
        },
        {
          icon: '📒',
          label: 'A notebook',
          line: '{name} opens a notebook, ready to write clues.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Which clue should {name} follow: the wax crumbs or the buzzing?',
      options: [
        {
          icon: '🟡',
          label: 'The wax crumbs',
          line: '{name} follows the wax crumbs: one, two, three…',
        },
        {
          icon: '🐝',
          label: 'The buzzing',
          line: '{name} follows the buzzing: bzz, bzzz, BZZZ…',
        },
      ],
    },
  ],
} satisfies StarterStory;
