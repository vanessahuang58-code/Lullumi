import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Wisp the snow fairy!',
  'The Snowflake Ball!',
  'Carve, carve. Lopsided!',
  'Hide it. Shh.',
  'Twirl on the ice!',
  'ACHOO! The wind!',
  'Snowflakes gone! Oh no!',
  '“Your snowflake!” says {name}.',
  'It didn’t break!',
  'Sparkle! So pretty!',
  'Float down, snowflake.',
  'Snow! Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Wisp is a very small fairy. She lives up in the clouds, and she makes snowflakes. {name} and Luna the star pup go up to visit her.',
  'Tonight the fairies have a big dance. It’s called the Snowflake Ball. The Snow Queen will pick one snowflake. It will be the first snow of winter!',
  'Wisp makes her snowflake out of ice. It has six arms. But one arm is too fat! “Oh no,” she says. “It doesn’t look right.”',
  'She tries again and again, but it never looks like the others. “Mine isn’t pretty,” says Wisp. So she hides it in her pocket.',
  'Now it’s time for the ball. The fairies dance on the ice. All their snowflakes are on a shiny tray. They’re very thin and pretty.',
  'Then the North Wind comes in. He’s the wind that blows in winter, and he has a cold! ACHOO! His big sneeze breaks all the snowflakes!',
  '“Oh no!” says the Snow Queen. “We need a first snowflake, or winter can’t start!” All the fairies are sad.',
  'Then {name} remembers something. “Wisp! There’s still one snowflake. It’s in your pocket!” “But it isn’t pretty,” says Wisp.',
  'Wisp takes it out. It didn’t break! It was safe in her pocket. And its fat arm makes it very strong.',
  'The Snow Queen holds it up in the moonlight. It sparkles! “It’s not like the others, and that’s what makes it beautiful,” she says.',
  'Then she lets it go. Down, down, down it floats. It lands on a sleeping town. It’s the first snow of winter!',
  'Now more and more snow comes down. Every snowflake looks different, just like Wisp’s. Goodnight, Wisp. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'High in the winter clouds lives Wisp, a tiny snowflake fairy. Snowflake fairies make every snowflake, and no two are ever the same. Tonight, {name} and Luna the star pup climb a moonbeam to visit her.',
  'Tonight is the Snowflake Ball! At the end of the ball, the Snow Queen will choose one snowflake to be the very first snowflake of winter.',
  'In the frosty workshop, Wisp carves her snowflake with six arms, like every snowflake. But one arm comes out thick and wobbly. “Oh no,” she sighs. “It’s lopsided.”',
  'She tries again and again, but hers always comes out a little different. So Wisp hides her snowflake in her pocket. “It isn’t as pretty as the others.”',
  'At the ball, the fairies twirl on the shining ice, and music tinkles like icicles. The lacy snowflakes wait in a row on a silver tray.',
  'The Snow Queen is just about to choose when WHOOSH! The North Wind bursts in. He has a cold! ACHOO! The lacy snowflakes crack and blow away in tiny pieces.',
  '“Oh no!” cries the Snow Queen. “Without a first snowflake, winter cannot begin!” All the fairies look very sad.',
  'Then {name} remembers Wisp’s pocket. “Wisp! Your snowflake!” Wisp shakes her head. “But it’s lopsided.”',
  'Slowly, Wisp takes it out. It didn’t break at all! Its thick, wobbly arm made it strong enough to stay whole.',
  'The Snow Queen holds it up to the moon. It sparkles in a way that no other snowflake ever has. “Every snowflake is different,” she says. “That is what makes them beautiful.”',
  'Then the Snow Queen lets Wisp’s snowflake go. Down, down it floats, the very first snowflake of winter, and lands softly on a sleeping town.',
  'Then the snow begins to fall, millions and millions of snowflakes, each one different. Wisp waves from the clouds. Goodnight, Wisp. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'High in the winter clouds, in a palace made of frost, lives Wisp, a tiny snowflake fairy. Snowflake fairies make every single snowflake, and no two are ever the same. Tonight, {name} and Luna the star pup climb a moonbeam to visit her.',
  'Tonight is the Snowflake Ball! At the end of the ball, the Snow Queen will choose one special snowflake to float down to the world below as the very first snowflake of winter.',
  'In the frosty workshop, Wisp carves her snowflake very carefully, with six arms, like every snowflake. But one arm comes out thick and wobbly, no matter how hard she tries. “Oh no,” she sighs. “It’s lopsided.”',
  'She tries again and again, but hers always comes out a little bit different from everyone else’s. So Wisp hides her snowflake deep in her pocket. “It isn’t as pretty as the others.”',
  'At the ball, the fairies twirl and spin on the shining ice, and the music tinkles like icicles. The lacy, delicate snowflakes wait in a perfect row on a silver tray.',
  'The Snow Queen is just about to choose when WHOOSH! The North Wind bursts in through the doors. He has a terrible cold! ACHOO! The lacy snowflakes crack and blow away in a thousand tiny pieces.',
  '“Oh no!” cries the Snow Queen. “Without a first snowflake, winter cannot begin!” All the fairies look at the empty tray, and nobody knows what to do.',
  'Then {name} remembers Wisp’s pocket. “Wisp! Your snowflake! Is it still there?” Wisp shakes her head. “But it’s lopsided. Nobody wants a lopsided snowflake.”',
  'Slowly, Wisp takes it out of her pocket. It didn’t break at all! Its thick, wobbly arm made it strong enough to stay whole through the North Wind’s sneeze.',
  'The Snow Queen holds it up to the moonlight. It sparkles and shimmers in a way that no other snowflake ever has. “Every snowflake is different,” she says softly. “That is what makes each one beautiful.”',
  'Then the Snow Queen lets Wisp’s snowflake go. Down, down, down it floats, the very first snowflake of winter, and lands softly on the rooftops of a sleeping town.',
  'Then the snow begins to fall, millions and millions of snowflakes, each one different from all the others. Wisp waves from the clouds. Goodnight, Wisp. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'High in the winter clouds, in a palace made of frost, lives Wisp, a tiny snowflake fairy. Snowflake fairies make every single snowflake, and no two are ever exactly the same. Tonight, {name} and Luna the star pup climb a moonbeam to visit her.',
  'Tonight is the Snowflake Ball! At the very end of the ball, the Snow Queen will choose one special snowflake to float down to the world below as the very first snowflake of winter.',
  'In the frosty workshop, Wisp carves her snowflake very carefully, with six arms, like every snowflake. But one arm comes out thick and wobbly, no matter how hard she tries. “Oh no,” she sighs. “It’s lopsided.”',
  'She tries again and again, but hers always comes out a little bit different from everyone else’s. So Wisp hides her snowflake deep in her pocket. “It isn’t as pretty as the others. Nobody will choose it.”',
  'At the ball, the fairies twirl and spin on the shining ice, and the music tinkles like icicles. The lacy, delicate snowflakes wait in a perfect row on a silver tray, glittering.',
  'The Snow Queen is just about to choose when WHOOSH! The North Wind bursts in through the doors. He has a terrible cold! ACHOO! The lacy snowflakes crack and blow away in a thousand tiny pieces.',
  '“Oh no!” cries the Snow Queen. “Without a first snowflake, winter cannot begin!” All the fairies look at the empty silver tray, and nobody knows what to do.',
  'Then {name} remembers Wisp’s pocket. “Wisp! Your snowflake! Is it still there?” Wisp shakes her head. “But it’s lopsided. Nobody wants a lopsided snowflake.”',
  'Slowly, Wisp takes it out of her pocket. It didn’t break at all! Its thick, wobbly arm made it strong enough to stay whole through the North Wind’s enormous sneeze.',
  'The Snow Queen holds it up to the moonlight. It sparkles and shimmers in a way that no other snowflake ever has. “Every snowflake is different,” she says softly. “That is what makes each one beautiful.”',
  'Then the Snow Queen lets Wisp’s snowflake go. Down, down, down it floats, the very first snowflake of winter, and lands softly on the rooftops of a sleeping town.',
  'Then the snow begins to fall, millions and millions of snowflakes, each one different from all the others. Wisp waves proudly from the clouds. Goodnight, Wisp. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'High in the winter clouds, in a palace made of frost, lives Wisp, a tiny snowflake fairy. Snowflake fairies make every single snowflake that falls, and no two are ever exactly the same. Tonight, {name} and Luna the star pup climb a moonbeam to visit her.',
  'Tonight is the Snowflake Ball! At the very end of the ball, the Snow Queen will choose one special snowflake to float down to the world below as the very first snowflake of winter. It is the biggest honor a snowflake fairy can have.',
  'In the frosty workshop, Wisp carves her snowflake very carefully, with six arms, like every snowflake. But one arm comes out thick and wobbly, no matter how hard she tries to make it match. “Oh no,” she sighs. “It’s lopsided.”',
  'She tries again and again, but hers always comes out a little bit different from everyone else’s. So Wisp hides her snowflake deep in her pocket. “It isn’t as pretty as the others. Nobody will ever choose it.”',
  'At the ball, the fairies twirl and spin on the shining ice, and the music tinkles like icicles in the wind. The lacy, delicate snowflakes wait in a perfect row on a silver tray, glittering under the chandeliers.',
  'The Snow Queen is just about to choose when WHOOSH! The North Wind bursts in through the great doors. He has a terrible cold! ACHOO! The lacy snowflakes crack and blow away in a thousand tiny pieces.',
  '“Oh no!” cries the Snow Queen. “Without a first snowflake, winter cannot begin!” All the fairies look at the empty silver tray, and nobody knows what to do. The North Wind looks very sorry.',
  'Then {name} remembers Wisp’s pocket. “Wisp! Your snowflake! Is it still there?” Wisp shakes her head. “But it’s lopsided. Nobody wants a lopsided snowflake.”',
  'Slowly, Wisp takes it out of her pocket. It didn’t break at all! Its thick, wobbly arm, the very thing she didn’t like, made it strong enough to stay whole through the North Wind’s enormous sneeze.',
  'The Snow Queen holds it up to the moonlight. It sparkles and shimmers in a way that no other snowflake ever has. “Every snowflake is different,” she says softly. “That is not a mistake. That is what makes each one beautiful.”',
  'Then the Snow Queen lets Wisp’s snowflake go. Down, down, down it floats, the very first snowflake of winter, and lands softly on the rooftops of a sleeping town, right on {name}’s windowsill.',
  'Then the snow begins to fall, millions and millions of snowflakes, each one different from all the others. Wisp waves proudly from the clouds. Goodnight, Wisp. Goodnight, snowflakes. Goodnight, {name}.',
];

export default {
  id: 'snowflake-fairy-ball',
  title: 'The Snowflake Fairy Ball',
  mood: 'bedtime',
  genre: 'sparkle',
  blurb:
    'Wisp the snowflake fairy thinks her snowflake is lopsided, so she hides it in her pocket. Then the North Wind sneezes at the Snowflake Ball, and {name} remembers what is in Wisp’s pocket.',
  lesson:
    'No two snowflakes are the same, and the thing that makes you different can be your strength.',
  artStyle:
    'Dreamy, sparkly picture-book art in glowing watercolor with a soft galaxy shimmer: a frost palace in the winter clouds under a starry indigo sky, tiny snowflake fairies with icy wings and frost-white hair, a frosty workshop for carving six-armed snowflakes, a ballroom of shining ice with chandeliers of icicles, lacy snowflakes on a silver tray, a kind Snow Queen, a sneezing North Wind with puffed cheeks and a red nose, a sleeping snowy town below, calm and magical, silvers, pale blues and lilacs. Luna is a small grey wolf pup with a glowing gold star on her head and a softly glowing tail.',
  scenes: [
    'The child and Luna climbing a moonbeam to Wisp the snowflake fairy in the clouds.',
    'The Snow Queen announcing the Snowflake Ball.',
    'Wisp carving a snowflake with one thick, wobbly arm.',
    'Wisp hiding her lopsided snowflake in her pocket.',
    'Fairies twirling on ice; lacy snowflakes on a silver tray.',
    'The North Wind sneezing; lacy snowflakes cracking and blowing away.',
    'The Snow Queen and fairies looking at the empty tray.',
    'The child pointing at Wisp’s pocket.',
    'Wisp holding up her unbroken lopsided snowflake.',
    'The Snow Queen holding it up to the moon; it sparkles uniquely.',
    'The first snowflake floating down onto a sleeping town.',
    'Snow falling everywhere; Wisp waving from the clouds.',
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
      ask: 'What should {name} wear to the Snowflake Ball: a snowflake crown, or a frosty silver cape?',
      options: [
        {
          icon: '👑',
          label: 'Snowflake crown',
          line: '{name} puts on a snowflake crown. Now, to Wisp’s workshop to watch her work!',
        },
        {
          icon: '🧥',
          label: 'Frosty cape',
          line: '{name} puts on a frosty silver cape. Now, to Wisp’s workshop to watch her work!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help the poor sneezing North Wind: give him a hanky, or a cup of warm honey tea?',
      options: [
        {
          icon: '🤧',
          label: 'A hanky',
          line: '{name} hands the North Wind a big hanky. “Thank you,” he sniffles. Then {name} has a thought…',
        },
        {
          icon: '🍯',
          label: 'Honey tea',
          line: '{name} brings the North Wind warm honey tea. “Thank you,” he sniffles. Then {name} has a thought…',
        },
      ],
    },
  ],
} satisfies StarterStory;
