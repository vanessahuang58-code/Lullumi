import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A little hut!',
  'A leafy roof.',
  'Dinner outside!',
  'Sleep here tonight!',
  'No stars?',
  'Rustle, rustle!',
  'Who’s there?',
  '{name} sees a nose.',
  'A hedgehog! Hello!',
  'Peek! Stars!',
  'Twinkle, twinkle.',
  'Snore, snore. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s a holiday called Sukkot. Eli’s family built a little hut in the garden. {name} and Lumi come to stay.',
  'The roof is made of branches with leaves. It has little holes in it, so you can see the stars!',
  'They eat dinner in the hut. Grandpa shows them a bumpy yellow fruit. It smells like a lemon.',
  'Tonight, Eli, {name} and Lumi will sleep out here! They get in their sleeping bags.',
  'But Lumi put too many leaves on the roof. Now it covers the holes, and they can’t see the stars!',
  'Rustle, rustle! Something is moving outside in the dark!',
  '“What’s that?” whispers Eli. He hides in his sleeping bag.',
  '{name} looks out. There’s a tiny nose down by the apples. Sniff, sniff!',
  'It’s just a little hedgehog! It’s eating an apple that fell down. It isn’t scary at all!',
  'Then Lumi moves a branch off the roof. Now there’s a hole. And there are the stars!',
  'They lie down and count the stars. One, two, three…',
  'The hedgehog goes to sleep by the door. It snores like a tiny whistle. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s autumn, and it’s Sukkot! Eli’s family has built a sukkah in the garden: a little hut with a roof of leafy branches.',
  'Long ago, people traveling through the desert lived in huts like this. Now families eat in the sukkah for a whole week. And the roof must let you see the stars!',
  'They eat dinner in the sukkah. Grandpa shows them a bumpy yellow fruit called an etrog. It smells like lemons and honey.',
  'Tonight, Eli, {name} and Lumi are sleeping in the sukkah, snuggled in sleeping bags. Dad tucks them in.',
  'But Lumi piled lots of extra branches on the roof, to make it cozy. Now nobody can see a single star!',
  'Then… rustle, rustle. Crunch, crunch. Something is moving outside in the dark!',
  'Eli pulls his sleeping bag right up to his nose. “What’s that?” he whispers.',
  'Then {name} notices something. Down by the hanging apples, there’s a tiny pointy nose, sniffing.',
  'It’s a little hedgehog, munching an apple that fell off the decorations! It isn’t scary at all. It’s just hungry.',
  'Lumi carefully moves one leafy branch on the roof. And there they are: stars, peeking through!',
  'They lie back and count the stars through the leaves. The air smells of apples and leaves. Everything is calm.',
  'The hedgehog curls up by the door and snores, like a tiny whistle. Goodnight, Eli. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s autumn, and it’s the Jewish festival of Sukkot! Eli’s family has built a sukkah in the garden: a little hut with wooden walls and a roof of leafy branches.',
  'Long ago, people traveling through the desert lived in little huts like this one. Now, for a whole week, families eat their meals in the sukkah. And the roof must have gaps, so you can see the stars!',
  'They eat dinner in the sukkah by lamplight. Grandpa shows them a bumpy yellow fruit called an etrog, and a bundle of palm, myrtle and willow branches. The etrog smells like lemons and honey.',
  'Tonight is extra special. Eli, {name} and Lumi are going to sleep in the sukkah, snuggled in sleeping bags on soft blankets. Dad tucks them in and says goodnight.',
  'But earlier, Lumi piled lots and lots of extra branches on the roof, to make it extra cozy. Now nobody can see a single star!',
  'Then… rustle, rustle, rustle. Crunch, crunch. Something is moving outside in the dark, very close to the sukkah!',
  'Eli pulls his sleeping bag right up to his nose. “What’s that noise?” he whispers. “Is it a monster?”',
  'Then {name} notices something small. Down by the apples hanging from the walls, there’s a tiny pointy nose, sniffing and twitching in the lamplight.',
  'It’s a little hedgehog, munching an apple that fell off the decorations! It isn’t scary at all. It’s just a hungry new friend.',
  'Lumi stands on tiptoe and carefully moves one leafy branch on the roof. And there they are: stars, peeking through the gap!',
  'They lie back and count the stars through the leaves. The cool night air smells of apples, leaves and etrog. Everything is calm and quiet.',
  'The hedgehog curls up into a prickly ball by the door and snores, like a tiny whistle. Goodnight, Eli. Goodnight, Lumi. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s autumn, and it’s the Jewish festival of Sukkot, a happy time to give thanks for the harvest! Eli’s family has built a sukkah in the garden: a little hut with wooden walls and a roof made of leafy branches.',
  'Long ago, people traveling through the desert lived in little huts like this one. So now, for a whole week, families eat their meals in the sukkah, and some even sleep there. The most important rule is that the roof must have gaps, so you can see the stars!',
  'They eat dinner in the sukkah by lamplight. Grandpa shows them a bumpy yellow fruit called an etrog, and a bundle of palm, myrtle and willow branches that rustles when he waves it. The etrog smells like lemons and honey.',
  'Tonight is extra special. Eli, {name} and Lumi are going to sleep in the sukkah, snuggled in sleeping bags on soft blankets and pillows. Dad tucks them in, turns the lamp down low and says goodnight.',
  'But earlier that day, Lumi piled lots and lots of extra branches on the roof, to make it extra cozy. Now the roof is so thick that nobody can see a single star!',
  'Then… rustle, rustle, rustle. Crunch, crunch, crunch. Something is moving outside in the dark, very close to the walls of the sukkah!',
  'Eli pulls his sleeping bag right up to his nose. “What’s that noise?” he whispers. “Is it a monster? A bear?”',
  'Then {name} notices something small. Down by the apples hanging from the walls on strings, there’s a tiny pointy nose, sniffing and twitching in the lamplight.',
  'It’s a little hedgehog, munching an apple that fell off the decorations! It isn’t scary at all. It’s just a hungry new friend who came to share the harvest.',
  'Lumi stands on tiptoe and carefully moves one leafy branch on the roof. And there they are: stars, peeking through the gap, one, two, three, and more!',
  'They lie back and count the stars through the leaves. The cool night air smells of apples, leaves and lemony etrog. Everything is calm and quiet, and their eyes get heavy.',
  'The hedgehog curls up into a prickly ball by the door of the sukkah and snores, like a tiny whistle. Goodnight, Eli. Goodnight, Lumi. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s autumn, and it’s the Jewish festival of Sukkot, a happy time to give thanks for the harvest! Eli’s family has built a sukkah in the garden: a little hut with wooden walls and a roof made of leafy branches, decorated with paper chains and hanging fruit.',
  'Long ago, the story goes, people traveling through the desert lived in little huts like this one. So now, for a whole week, families eat their meals in the sukkah, and some even sleep there. The most important rule is that the roof must have gaps between the branches, so you can see the stars!',
  'They eat dinner in the sukkah by lamplight. Grandpa shows them a bumpy yellow fruit called an etrog, and a bundle of palm, myrtle and willow branches called a lulav that rustles when he waves it gently in every direction. The etrog smells like lemons and honey.',
  'Tonight is extra special. Eli, {name} and Lumi are going to sleep in the sukkah, snuggled in sleeping bags on soft blankets and pillows. Dad tucks them in, turns the lamp down low and says goodnight, leaving the back door open just in case.',
  'But earlier that day, Lumi piled lots and lots of extra branches on the roof, to make it extra cozy and warm. Now the roof is so thick and leafy that nobody can see a single star!',
  'Then… rustle, rustle, rustle. Crunch, crunch, crunch. Something is moving outside in the dark, very close to the thin wooden walls of the sukkah!',
  'Eli pulls his sleeping bag right up to his nose, so only his eyes show. “What’s that noise?” he whispers. “Is it a monster? Is it a bear?”',
  'Then {name} notices something small. Down by the apples hanging from the walls on strings, there’s a tiny pointy nose, sniffing and twitching in the soft lamplight.',
  'It’s a little hedgehog, munching an apple that fell off the decorations! It isn’t scary at all. It’s just a hungry new friend who came to share the harvest, like a guest at the sukkah.',
  'Lumi stands on tiptoe and very carefully moves one leafy branch on the roof, then another. And there they are: stars, peeking through the gaps, one, two, three, and more and more!',
  'They lie back and count the stars through the leaves. The cool night air smells of apples, fallen leaves and lemony etrog. Everything is calm and quiet, and their eyes get heavier and heavier.',
  'The hedgehog curls up into a prickly ball by the door of the sukkah and snores, softly, like a tiny whistle. Above them, the stars twinkle through the leafy roof. Goodnight, Eli. Goodnight, Lumi. Goodnight, {name}.',
];

export default {
  id: 'hut-with-a-roof-of-stars',
  title: 'The Hut With a Roof of Stars',
  mood: 'bedtime',
  genre: 'cultures',
  blurb:
    'For Sukkot, Eli’s family has built a little hut in the garden with a roof of leafy branches, and tonight the children are sleeping in it! But the roof is too leafy to see the stars, and something is rustling outside.',
  lesson:
    'Noises in the dark are often just small, gentle things; and it’s good to give thanks for the harvest and the stars.',
  artStyle:
    'Cozy, softly glowing autumn picture-book art in gentle watercolor: a little wooden hut in a back garden at night with a roof of leafy branches, paper chains, hanging apples and gourds, a low lamp, children in sleeping bags on blankets and pillows, a bumpy yellow citron fruit and a bundle of palm, myrtle and willow branches, a tiny hedgehog munching a fallen apple, stars peeking through gaps in the leafy roof, falling leaves, deep blue night sky. Low contrast, calm and sleepy. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'The little hut with a leafy roof in Eli’s garden.',
    'Eli explaining; stars to be seen through the roof.',
    'Dinner in the hut by lamplight; Grandpa with the etrog.',
    'The children snuggled in sleeping bags; Dad tucking them in.',
    'A roof piled thick with branches; no stars.',
    'Rustling outside in the dark.',
    'Eli peeking over his sleeping bag.',
    'A tiny pointy nose by the hanging apples.',
    'A little hedgehog munching a fallen apple.',
    'Lumi moving a branch; stars peeking through.',
    'The children counting stars through the leaves.',
    'The hedgehog asleep by the door; stars over the hut.',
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
      ask: 'How should {name} decorate the hut: hang a long paper chain, or hang shiny red apples?',
      options: [
        {
          icon: '🔗',
          label: 'A paper chain',
          line: '{name} hangs a long, colorful paper chain. The hut looks happy.',
        },
        {
          icon: '🍎',
          label: 'Shiny red apples',
          line: '{name} hangs shiny red apples on strings. The hut looks happy.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help Eli feel brave: hold his hand, or hum a quiet song?',
      options: [
        {
          icon: '🤝',
          label: 'Hold his hand',
          line: '{name} holds Eli’s hand tight. Rustle, rustle… the noise is still there.',
        },
        {
          icon: '🎵',
          label: 'Hum a song',
          line: '{name} hums a quiet song. Rustle, rustle… the noise is still there.',
        },
      ],
    },
  ],
} satisfies StarterStory;
