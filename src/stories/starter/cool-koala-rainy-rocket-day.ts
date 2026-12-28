import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Space Fair! Yawn.',
  'Rain! Plip, plop.',
  '“Cool as a cloud.”',
  'Zzz… oh! Last in line.',
  'Rocket broken. Clunk.',
  'Ice cream… splat!',
  '{name} feels grumpy.',
  '“Cool as a cloud!”',
  'Sun! Rainbow!',
  'Front of the line!',
  'Up, up, up!',
  'Top! Zzz… Koko!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Koko the koala takes {name} to the Space Fair. It has games and a rocket ride! Koko yawns. He’s always a little sleepy.',
  'Then, plip, plop, it rains! Is Koko mad? No. Not one bit.',
  'Koko just smiles. He has calm words for bad days. “No worries, I’m cool as a cloud.”',
  'They wait in line for the rocket ride. But Koko falls asleep! Zzz. Everyone goes around them. Now they’re last.',
  'Clunk! The rocket ride breaks. Is Koko mad? No. “No worries, I’m cool as a cloud.”',
  'Koko gets an ice cream. Oh no! Splat! It falls on the grass. “No worries, I’m cool as a cloud.”',
  'But {name} is wet and very grumpy. {name} stomps in a puddle. “This is the WORST day!”',
  '“Take a big breath,” says Koko. “Now say my calm words.” So {name} says, “No worries, I’m cool as a cloud!” That feels better.',
  'Then the rain stops. Out comes the sun. And look! There’s a big rainbow over the fair!',
  'The rocket ride is fixed too! Everyone else went home in the rain. So now {name} and Koko are first in line!',
  'Three, two, one! Up, up, up goes the rocket! Round and round. Whee!',
  'At the top, they say the calm words together. “We’re cool as a cloud!” Then Koko falls asleep. Zzz!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Koko the koala takes {name} to the Space Fair in the park. He wears star sunglasses. He also yawns a lot.',
  'Then, plip, plop, it rains on the Moon Bounce and the Planet Popcorn. Did Koko fuss? Not one bit.',
  'Koko just smiles and says his calm words: “No worries, I’m cool as a cloud.”',
  'In the line for the Rocket Ride, Koko falls asleep standing up. Zzz. Everyone goes around him. Now they’re last.',
  'Clunk, fizz! The Rocket Ride stops. OUT OF ORDER. Did Koko fuss? Nope. “No worries, I’m cool as a cloud.”',
  'Koko buys a gum-leaf ice cream. Wobble… SPLAT! Right on the grass. “No worries,” says Koko. “I’m cool as a cloud.”',
  'But {name} is wet, and grumpy, and very fed up. “This is the WORST day!” says {name}, stamping in a puddle.',
  '“Big breath in, like a fluffy cloud,” says Koko. “Now say it.” So {name} says it too: “No worries, I’m cool as a cloud!”',
  'And then, the rain stops. The sun peeks out. And a big, bright rainbow stretches right over the Space Fair.',
  'The Rocket Ride is fixed! And everyone else left in the rain, so now {name} and Koko are at the front of the line!',
  'They climb into the rainbow rocket. Three, two, one… up, up, up they go, round and round. Whee!',
  'At the very top, {name} and Koko say, “No worries, we’re cool as a cloud!” Then Koko falls asleep. Of course.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Koko the koala takes {name} to the Space Fair in the park. He wears his star-shaped sunglasses. He also yawns a lot, because koalas sleep most of the day.',
  'Then, plip, plop, plip, it starts to rain, on the Moon Bounce, on the Planet Popcorn, on everyone. Did Koko fuss? Not one bit. Not even a little bit.',
  'Koko just smiles, pushes up his sunglasses, and says his calm words, slow and easy: “No worries, I’m cool as a cloud.”',
  'In the long line for the Rocket Ride, Koko falls asleep standing up. Zzz. Everyone goes around him, one by one. When he wakes up, they’re last in line.',
  'Then, clunk, fizz, BONK! The Rocket Ride stops. A sign says OUT OF ORDER. Did Koko fuss? Nope. He said his calm words: “No worries, I’m cool as a cloud.”',
  'Koko buys the only ice cream koalas like: gum-leaf ripple. Wobble, wobble… SPLAT! Right on the grass. “No worries,” says Koko. “I’m cool as a cloud.”',
  'But {name} is wet, and grumpy, and very, very fed up. “This is the WORST day ever!” says {name}, stamping so hard in a puddle that Koko gets splashed.',
  '“Big breath in, like a cloud getting fluffy,” says Koko. “Big breath out, like a cloud floating away. Now say it.” So {name} says it too: “No worries, I’m cool as a cloud!”',
  'And then, the rain stops. Drip… drip… done. The sun peeks out, and a big, bright rainbow stretches right over the Space Fair, from the Moon Bounce to the popcorn stand.',
  'The Rocket Ride is fixed! And everyone who was ahead of them went home in the rain, so now {name} and Koko are right at the front of the line!',
  'They climb into the rainbow rocket and buckle up. Three, two, one… up, up, up they go, round and round, higher than the trees, higher than the rainbow. Whee!',
  'At the very top, {name} and Koko shout together, as loud as they like: “No worries, we’re cool as a cloud!” Then Koko falls fast asleep. Of course he does.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Koko the koala takes {name} to the Space Fair in the park. He wears his star-shaped sunglasses and a very relaxed smile. He also yawns a lot, because koalas sleep for most of the day.',
  'Then, plip, plop, plip, it starts to rain, on the Moon Bounce, on the Planet Popcorn, on everyone and everything. Did Koko fuss? Not one bit. Not even a teeny little bit.',
  'Koko just smiles, pushes up his sunglasses, and says his calm words, slow and easy, the way he always does: “No worries, I’m cool as a cloud.”',
  'In the long, wet line for the Rocket Ride, Koko falls asleep standing up. Zzz. Everyone goes around him, one by one by one. When he finally wakes up, they’re last in line.',
  'Then, clunk, fizz, BONK! The Rocket Ride stops with a shudder. A sign says OUT OF ORDER. Did Koko fuss? Nope. He just said his calm words: “No worries, I’m cool as a cloud.”',
  'Koko buys the only ice cream koalas like: gum-leaf ripple, with green sprinkles. Wobble, wobble… SPLAT! Right on the soggy grass. “No worries,” says Koko. “I’m cool as a cloud.”',
  'But {name} is wet, and grumpy, and very, very fed up. “This is the WORST day ever!” says {name}, stamping so hard in a puddle that Koko gets splashed right up to his fluffy ears.',
  '“Big breath in, like a cloud getting fluffy,” says Koko, dripping. “Big breath out, like a cloud floating away. Now say it.” So {name} breathes, and says it too: “No worries, I’m cool as a cloud!”',
  'And then, the rain stops. Drip… drip… done. The sun peeks out, and a big, bright rainbow stretches right over the Space Fair, all the way from the Moon Bounce to the popcorn stand.',
  'The Rocket Ride is fixed! And everyone who was ahead of them got tired of the rain and went home, so now {name} and Koko are right at the very front of the line!',
  'They climb into the rainbow rocket and buckle up tight. Three, two, one… up, up, up they go, round and round, higher than the trees, higher than the rainbow. Whee! The whole park twinkles below.',
  'At the very top, {name} and Koko shout together, as loud as they like: “No worries, we’re cool as a cloud!” Then Koko falls fast asleep, snoring softly. Of course he does. No worries.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Koko the koala takes {name} to the Space Fair in the park. He wears his star-shaped sunglasses and a very relaxed smile. He also yawns a lot, because koalas can sleep for up to twenty hours a day, and Koko is very good at being a koala.',
  'Then, plip, plop, plip, it starts to rain, on the Moon Bounce, on the Planet Popcorn, on the Comet Coconut Shy, on everyone and everything. Did Koko fuss? Not one bit. Not even a teeny little bit.',
  'Koko just smiles, pushes up his star sunglasses, and says his calm words, slow and easy, the way he always does when things go wobbly: “No worries, I’m cool as a cloud.”',
  'In the long, wet line for the Rocket Ride, Koko falls asleep standing up, the way koalas do. Zzz. Everyone goes around him, one by one by one. When he finally wakes up with a snort, they’re last in line.',
  'Then, clunk, fizz, BONK! The Rocket Ride stops with a great big shudder. A sign goes up: OUT OF ORDER. Did Koko fuss? Nope. He just said his calm words: “No worries, I’m cool as a cloud.”',
  'Koko buys the only ice cream a koala will eat: gum-leaf ripple, with green sprinkles. Wobble, wobble, wobble… SPLAT! Right on the soggy grass. Koko looks at it for a long moment. “No worries,” he says. “I’m cool as a cloud.”',
  'But {name} is wet, and grumpy, and very, very, very fed up. “This is the WORST day ever!” says {name}, stamping so hard in a puddle that Koko gets splashed right up to his big fluffy ears.',
  '“Big breath in, like a cloud getting fluffy,” says Koko, dripping calmly. “Big breath out, like a cloud floating away. Now say it.” So {name} breathes in, and out, and says it too: “No worries, I’m cool as a cloud!”',
  'And then, the rain stops. Drip… drip… done. The sun peeks out from behind the clouds, and a big, bright rainbow stretches right over the Space Fair, all the way from the Moon Bounce to the popcorn stand.',
  'The Rocket Ride is fixed! And everyone who was ahead of them got tired of the rain and went home, so now {name} and Koko, the very last in line, are right at the very front. Napping, it turns out, can be lucky.',
  'They climb into the rainbow rocket and buckle up tight. Three, two, one… up, up, up they go, round and round, higher than the trees, higher than the rainbow. Whee! The whole park twinkles below like a puddle full of stars.',
  'At the very top, {name} and Koko shout together, as loud as they like: “No worries, we’re cool as a cloud!” Then Koko falls fast asleep, snoring softly against {name}’s shoulder. Of course he does. No worries.',
];

export default {
  id: 'cool-koala-rainy-rocket-day',
  title: 'Cool Koala and the Rainy Rocket Day',
  mood: 'daytime',
  genre: 'funny',
  voice: 'cool-and-calm',
  touches: ['feelings-strategy', 'shout-along'],
  blurb:
    'Rain, a broken rocket ride, a dropped ice cream: Koko the koala meets every mishap at the Space Fair with a song. When {name} gets fed up, Koko shares the song, and even his sleepy habit turns out lucky.',
  lesson: 'When things go wrong, breathe like a cloud and keep your cool.',
  artStyle:
    'Laid-back, groovy picture-book art in thick, slightly wobbly acrylic shapes with bold black outlines and a limited, mellow palette of rainy blue-grey, tangerine, mint and a burst of full rainbow at the end. A park fair with a space theme: a silver Rocket Ride on a tall pole with little rocket cars, a bouncy Moon Bounce, a Planet Popcorn stand shaped like Saturn, strings of star bulbs, puddles everywhere. Koko is a round, silver-grey koala with huge fluffy ears, a big dark nose, star-shaped sunglasses and heavy-lidded, cool eyes, often mid-yawn; his ice cream is pale green with green sprinkles. Funny, cool, cozy.',
  scenes: [
    '{name} and Koko arriving at the Space Fair, Koko in star sunglasses, mid-yawn.',
    'Rain falling on the Moon Bounce and Planet Popcorn; Koko smiling.',
    'Koko singing his song in the rain, eyes half-closed.',
    'Koko asleep standing up in the Rocket Ride line; everyone going around him.',
    'The Rocket Ride stopped with an OUT OF ORDER sign.',
    'Koko’s green ice cream splatting on the grass.',
    '{name} stamping in a puddle, splashing Koko to the ears.',
    '{name} breathing like a cloud and singing with Koko.',
    'Rain stopping, sun peeking out, a big rainbow over the fair.',
    '{name} and Koko alone at the front of the line by the fixed ride.',
    'The rainbow rocket ride lifting high over the park.',
    'At the top, Koko asleep on {name}’s shoulder; {name} grinning.',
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
      ask: 'What should {name} use to keep dry: a raincoat, or a big umbrella?',
      options: [
        {
          icon: '🧥',
          label: 'A raincoat',
          line: '{name} zips up a yellow raincoat. Koko just shrugs.',
        },
        {
          icon: '☂️',
          label: 'A big umbrella',
          line: '{name} pops open a big umbrella. Koko just shrugs.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Where should {name} and Koko sit: in the very front seat, or the back seat?',
      options: [
        {
          icon: '🚀',
          label: 'The front seat',
          line: '{name} and Koko hop into the very front seat.',
        },
        {
          icon: '🪑',
          label: 'The back seat',
          line: '{name} and Koko hop into the cozy back seat.',
        },
      ],
    },
  ],
} satisfies StarterStory;
