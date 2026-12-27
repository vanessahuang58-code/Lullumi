import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Flit! Play? Zzzz.',
  'Flit? Zzzz. A case!',
  'Is Flit sick? Pack it ALL!',
  'Upside down. Wrapped up.',
  'Squeak! “Not my morning…”',
  'Up at sunset!',
  '{name} knows!',
  'Play at sunset!',
  'Stretch! Flap!',
  'Hello… hello… Zoom!',
  'Case closed!',
  'Morning? Zzzz.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Flit is a bat. She lives in a barn. {name} and Dream the bunny want to play with her. “Flit! Come and play!” “Zzzz.” She’s asleep.',
  'They come back the next day. “Zzzz.” And the next day. “Zzzz.” Why does Flit sleep all day? {name} and Dream will be detectives and find out!',
  '“I think Flit is sick,” says Dream. So she fills a wagon with soup and blankets to help her feel better.',
  'They look for clues. Here’s the first one. Flit sleeps upside down! Her wings are wrapped around her like a blanket. That’s how bats sleep.',
  'Here’s another clue. The wagon squeaks, and Flit wakes up a little. “It’s not my morning yet,” she says.',
  'Here’s the last clue. Farmer Petunia tells them, “Flit always wakes up when the sun goes down.”',
  '“Now I know!” says {name}. “Flit isn’t sick! Bats sleep in the day, and they wake up at night. Our night is her morning!”',
  '“So let’s play at sunset, when the sun goes down,” says {name}. “Then we will all be awake!”',
  'The sun goes down. The sky is pink. Flit wakes up! She stretches her wings and flies out of the barn.',
  'How does Flit fly in the dark? She squeaks! The sound bounces off the trees and comes back to her ears. So she knows where the trees are!',
  'The detectives did it! Now the three friends play every day when the sun goes down.',
  'Then the sun comes up, and Flit goes to sleep. Dream tries to sleep upside down too. Flop! Bunnies can’t do that!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} and Dream the bunny knock on the door of Petunia’s apple barn. “Flit! Come and play!” From the rafters: “Zzzz.”',
  'The next day: “Zzzz.” And the next: “Zzzz.” Every single day, Flit the bat sleeps. But why? It’s a case for two good detectives!',
  'Dream has a guess. “Poor Flit must be sick!” She piles a wagon with a blanket, a thermometer and three bowls of soup.',
  'Clue number one: Flit hangs upside down from a beam, wrapped up in her wings like a tiny umbrella. That’s how bats sleep.',
  'Clue number two: the wagon wheel squeaks. Flit opens one eye and mumbles, “Five more minutes. It’s not my morning yet.”',
  'Clue number three: under the beam, there are little moth wings, left over from dinner. And Farmer Petunia says, “Flit always wakes up at sunset.”',
  '{name} puts the clues together. “Flit isn’t sick! Bats are nocturnal. That means they sleep all day and wake up at night. Flit’s morning is our evening!”',
  '“Our day is Flit’s night,” says {name}. “So let’s play at sunset, when we’re both awake!”',
  'Sunset. The sky goes pink. Flit unwraps, stretches and flaps out of the barn. Bats are the only furry animals that fly!',
  '{name} shouts “Hello!” at the barn wall. “Hello!” comes back: an echo! Flit squeaks and listens for echoes, so she can zoom between trees in the dark.',
  'Case closed! Now, every evening when the sun goes down, the three friends meet in the orchard and play together.',
  'At sunrise Flit yawns, “Goodnight!” Dream tries sleeping upside down in the apple tree. Flop! Not for bunnies.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} and Dream the bunny knock on the big red door of Petunia’s apple barn. “Flit! Come and play!” From high up in the rafters comes a tiny sound: “Zzzz.”',
  'The next day: “Zzzz.” The day after that: “Zzzz.” Every single day, Flit the little brown bat is fast asleep. This is a case for detectives.',
  'Dream has a guess, and her nose twitches with worry. “Poor Flit must be sick!” She piles a wagon with a blanket, a thermometer, a hot-water bottle and three bowls of carrot soup.',
  'Clue number one: Flit hangs upside down from a wooden beam, wrapped up in her wings like a tiny closed umbrella. Bats’ feet hold on tight, even asleep.',
  'Clue number two: Dream’s wagon wheel goes squeak, squeak. Flit squints at the bright doorway, opens one eye and mumbles, “Five more minutes. It’s not my morning yet.”',
  'Clue number three: on the floor under the beam, there are little moth wings. And Farmer Petunia says, “That bat? She wakes up when the sun goes down.”',
  '{name} lines up the clues. “Not my morning yet! Flit isn’t sick at all. Bats are nocturnal. They sleep all day and wake up at night. And they eat bugs, like moths!”',
  '“Our day is Flit’s night,” says {name}. “And Flit’s day is our night. But there’s one time we’re both awake: sunset! Let’s play then!”',
  'Sunset. The sky goes pink and gold. Flit unwraps, stretches wings like long thin fingers, and flaps out of the barn. Bats are the only furry animals that truly fly!',
  '{name} shouts “Hello!” at the barn wall. “Hello!” comes back: an echo! Flit squeaks, too high for us to hear, and listens for echoes to zoom between the trees.',
  'Case closed! Every evening, when the sun dips behind the orchard, {name}, Dream and Flit play echo games together until the first star comes out.',
  'At sunrise, Flit yawns, “Goodnight!” Dream decides to try sleeping upside down, too, hanging from the apple tree. Flop! Bunnies, it turns out, sleep the right way up.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} and Dream the bunny knock on the big red door of Petunia’s apple barn. “Flit! Come out and play!” From high up in the dusty rafters comes one tiny sound: “Zzzz.”',
  'The next day: “Zzzz.” The day after that: “Zzzz.” Every single day, Flit the little brown bat is fast asleep while everybody else is playing. This is a case for detectives.',
  'Dream has a guess, and her nose twitches with worry. “Poor Flit must be sick! Very sick!” She piles a wagon high with a blanket, a thermometer, a hot-water bottle, two scarves and three bowls of carrot soup.',
  'Clue number one: Flit hangs upside down from a wooden beam, wrapped in her wings like a tiny closed umbrella. Bats’ feet lock on tight, so they can hang even while asleep.',
  'Clue number two: Dream’s overloaded wagon goes squeak, squeak, squeak. Flit squints at the bright doorway, big ears twitching, opens one eye and mumbles, “Five more minutes. It’s not my morning yet.”',
  'Clue number three: on the floor under the beam lie little papery moth wings. And Farmer Petunia says, “That bat? She wakes up when the cows come home and the sun goes down.”',
  '{name} lines up all three clues. “Not my morning yet! Flit isn’t sick at all. Bats are nocturnal. That means they sleep all day and wake up at night. And they eat night bugs, like moths!”',
  '“Our day is Flit’s night,” says {name}, “and Flit’s day is our night. But there’s one in-between time when we’re all awake: sunset! Let’s play then!”',
  'Sunset. The sky goes pink and gold. Flit unwraps, stretches wings like long, thin fingers with skin in between, and flaps out of the barn. Bats are the only furry animals that truly fly!',
  '{name} shouts “Hello!” at the barn wall. “Hello!” comes back: an echo! Flit squeaks, too high for people to hear, and listens to the echoes to zoom between the apple trees without one bump.',
  'Case closed! Every evening, when the sun dips behind the orchard, {name}, Dream and Flit play echo games together, and Flit catches supper, until the first star comes out.',
  'At sunrise, Flit yawns, “Goodnight!” and flutters home. Dream decides to try sleeping upside down too, hanging by her feet from the apple tree. Flop! Bunnies, it turns out, sleep the right way up.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  '{name} and Dream the bunny knock on the big red door of Petunia’s apple barn. “Flit! Come out and play!” From high up in the dusty rafters, behind a cobweb and a sack of seed, comes one tiny sound: “Zzzz.”',
  'The next day: “Zzzz.” The day after that: “Zzzz.” Every single day, Flit the little brown bat is fast asleep while everybody else is running and climbing. This is a case for detectives, and they take it.',
  'Dream has a guess, and her nose twitches with worry. “Poor Flit must be sick! Very, very sick!” She piles a wagon high with a blanket, a thermometer, a hot-water bottle, two scarves, a bandage and three bowls of carrot soup, just in case.',
  'Clue number one: Flit hangs upside down from a wooden beam, wrapped in her wings like a tiny closed umbrella. Bats’ feet lock on tight without any effort, so they can hang there even while fast asleep.',
  'Clue number two: Dream’s overloaded wagon goes squeak, squeak, squeak across the barn floor. Flit squints at the bright doorway, big ears twitching, opens one eye and mumbles, “Five more minutes, please. It’s not my morning yet.”',
  'Clue number three: on the floor under the beam lie little papery moth wings, the leftovers of somebody’s supper. And Farmer Petunia says, “That bat? She wakes up when the cows come home and the sun goes down.”',
  '{name} lines up all three clues. “Not my morning yet! That’s it! Flit isn’t sick at all. Bats are nocturnal. That means they sleep all day and wake up at night. And they eat night bugs, like moths. That’s whose supper this was!”',
  '“Our day is Flit’s night,” says {name}, “and Flit’s day is our night. That’s the whole mystery. But there’s one in-between time when we’re all awake: sunset! Let’s play then!” Dream puts the soup away.',
  'Sunset. The sky goes pink and gold. Flit unwraps, stretches wings that are really long, thin fingers with soft skin stretched in between, and flaps out of the barn. Bats are the only furry animals that truly fly!',
  '{name} shouts “Hello!” at the barn wall. “Hello!” comes back: an echo! Flit squeaks, much too high for people to hear, and listens to the echoes bounce back from every branch, zooming between the apple trees without one single bump.',
  'Case closed! Every evening now, when the sun dips behind the orchard, {name}, Dream and Flit play echo games together, and Flit snaps up a few hundred bugs for supper, until the first star comes out.',
  'At sunrise, Flit yawns, “Goodnight!” and flutters home to the rafters. Dream decides to try sleeping upside down too, hanging by her feet from the apple tree. Flop! Bunnies, it turns out, sleep the right way up.',
];

export default {
  id: 'case-of-the-bat-who-slept-all-day',
  title: 'The Case of the Bat Who Slept All Day',
  mood: 'daytime',
  genre: 'mysteries',
  voice: 'case-file',
  touches: ['animal-detectives', 'ask-why'],
  blurb:
    'Flit the little bat sleeps all day, every day. Is she sick? Detectives {name} and Dream follow the clues to a real bat secret, and find the one time of day they can all play.',
  lesson: 'Friends can be different, and still find a time that works for everyone.',
  artStyle:
    'Soft, sunlit farmyard picture-book art in textured colored pencil and warm watercolor on cream paper: a big red apple barn with dusty golden light slanting through the boards, wooden rafters, sacks of seed, an apple orchard outside, a sunset that turns the sky peach and pink and then lavender. Flit is a small, very cute little brown bat with huge soft ears, a button nose and wings like a tiny folded umbrella; Dream is a white bunny with a pink nose and a worried twitch, pulling a squeaky wagon piled far too high with get-well things (blankets, scarves, a thermometer, three bowls of carrot soup). Farmer Petunia wears rubber boots and a patched straw sun hat. Clue notes are pinned on the barn wall with clothespins. Gentle, funny and cozy, nothing spooky at all: the barn is bright and friendly.',
  scenes: [
    'The child and Dream knocking on a red barn door; a tiny bat asleep in the rafters.',
    'A row of days on a calendar, Flit asleep in each one.',
    'Dream pulling a squeaky wagon piled sky-high with get-well things.',
    'Flit hanging upside down from a beam, wrapped in her wings.',
    'Sunbeams through the door; Flit squinting, big ears twitching.',
    'Moth wings on the barn floor; Farmer Petunia pointing at the setting sun.',
    'The child explaining with clue notes pinned to the wall.',
    'The child pointing at a half-sun on the horizon, Dream putting soup away.',
    'Flit stretching her wings and flapping out into a pink sunset.',
    'The child calling at the barn wall, Flit zooming between apple trees.',
    'The three friends playing in the orchard under the first star.',
    'Sunrise: Flit waving goodnight, Dream dangling from an apple branch.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'What should {name} add to Dream’s wagon: a teddy bear, or a get-well card?',
      options: [
        {
          icon: '🧸',
          label: 'A teddy bear',
          line: '{name} adds a teddy bear to the very top. The wagon wobbles.',
        },
        {
          icon: '💌',
          label: 'A get-well card',
          line: '{name} adds a get-well card to the very top. The wagon wobbles.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} bring to the sunset game: a lantern, or a little bell?',
      options: [
        {
          icon: '🏮',
          label: 'A lantern',
          line: '{name} hangs a lantern in the apple tree, and moths flutter round it.',
        },
        {
          icon: '🔔',
          label: 'A little bell',
          line: '{name} ties a little bell to a branch. Ting-a-ling!',
        },
      ],
    },
  ],
} satisfies StarterStory;
