import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Mei weaves the sky!',
  'Lonely. Whee! A rainbow slide!',
  'Hello, Lang! Hello, ox!',
  'Play, play, every day!',
  'Uh-oh. A gray sky.',
  'A river of stars!',
  'Sad sunsets. Sad songs.',
  '“An idea!” says {name}.',
  'Magpies! Flap, flap!',
  'A bridge! Once a year.',
  'Pretty sunsets! Friends!',
  'Two stars. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Mei lives high up above the clouds. She makes the sky out of shiny thread, like a big blanket! She makes pink mornings, gold nights and fluffy clouds. {name} and Lumi come to visit her.',
  'But Mei is lonely. She works all day long and never plays. So one day, she slides down a rainbow to the grass below. {name} and Lumi slide down too!',
  'They meet a boy named Lang and his wise old ox. Lang takes care of the cows. He shows Mei how to whistle with a piece of grass. Mei laughs!',
  'Every day, Mei comes back to play. She and Lang pick flowers and watch fireflies. Now they are best friends!',
  'But now nobody is making the sky. There are no pink mornings. There are no fluffy clouds. The sky turns gray.',
  'The Sky Queen is mad. “Mei has to work!” She draws a line across the sky, and it turns into a big river of stars. Now Mei is on one side, and Lang is on the other.',
  'Mei makes the sky again, but she is sad. Lang sits by the river and plays his whistle. They can see each other, but they can’t get across.',
  '{name} goes to see the Sky Queen. “Mei can make the sky every day,” says {name}. “But can she please see her friend one time each year?”',
  '“How will she get across the river?” asks the Queen. {name} whistles. Hundreds of birds fly up! They are magpies. They fly side by side, close together.',
  'The birds make a bridge! Now Mei can walk across on their backs. The Queen smiles. “Yes. Once a year, the birds can make a bridge.”',
  'Now Mei is happy, so she makes the prettiest skies ever. And once a year, Mei and Lang meet on the bridge of birds.',
  'Look up on a summer night. You can see two bright stars, far apart. They are Mei and Lang! Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'High above the clouds, Mei the weaver girl sits at her loom and weaves the sky: pink sunrises, gold sunsets and fluffy white clouds. {name} and Lumi have come to visit.',
  'But Mei is lonely. She weaves all day and never gets to play. One day, she takes their hands, and they slide down a rainbow to the meadow below. Whee!',
  'In the meadow they meet Lang, a cowherd boy, and his wise old ox. Lang shows them how to make whistles from blades of grass. Mei laughs for the first time in ages.',
  'Every day after that, Mei slides down to play. They pick flowers, race the little calves and watch the fireflies. Mei and Lang become the best of friends.',
  'But up in the sky, the loom sits quiet. No new sunsets. No new clouds. Little by little, the whole sky turns plain and gray.',
  'The Sky Queen frowns. “Mei must weave!” She draws her silver hairpin across the sky, and a wide, sparkling river of stars appears, with Mei on one side and Lang on the other.',
  'Mei weaves again, but her sunsets are pale and sad. Lang sits by the river of stars and plays his grass whistle. They can see each other, but they can’t cross.',
  'Then {name} has an idea and goes to see the Sky Queen. “Mei can weave every day,” says {name}. “But could she visit her friend just once a year?”',
  'The Sky Queen thinks. “But how will she cross the river of stars?” {name} whistles a long whistle. Up fly hundreds and hundreds of magpies, wing to wing!',
  'The magpies make a bridge across the river of stars! The Sky Queen smiles at last. “Once a year, on the seventh night of the seventh month, the magpies may make a bridge.”',
  'Now Mei weaves the most beautiful sunsets ever, because she is happy again. And once a year, Mei and Lang meet on the magpie bridge, with {name} and Lumi too.',
  'Look up on a summer night. There is a bright star on each side of the Milky Way. That’s Mei and Lang, waving to each other. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'High above the clouds, Mei the weaver girl sits at her golden loom and weaves the sky: pink sunrises, gold sunsets, purple twilights and fluffy white clouds. {name} and Lumi have come to visit her.',
  'But Mei is lonely. She weaves all day long and never gets to play. One day she says, “Come with me!” She takes their hands, and they slide down a rainbow to the green meadow below. Whee!',
  'In the meadow they meet Lang, a cowherd boy, and his wise old ox. Lang shows them how to make whistles from blades of grass. Tweet! Mei laughs for the first time in ages and ages.',
  'Every day after that, Mei slides down the rainbow to play. They pick wildflowers, race the wobbly little calves and watch the fireflies blink. Mei and Lang become the very best of friends.',
  'But up in the sky, the golden loom sits quiet and dusty. No new sunsets. No new clouds. Little by little, the whole sky turns plain and gray, and people below look up and wonder why.',
  'The Sky Queen frowns. “Mei must weave!” She draws her silver hairpin across the sky, and a wide, sparkling river of stars appears, with Mei on one side and Lang on the other.',
  'Mei weaves again, but her sunsets are pale and sad. On the other side, Lang sits by the river of stars with his old ox and plays his grass whistle. They can see each other, but they can’t cross.',
  'Then {name} has an idea and goes to see the Sky Queen. “Mei can weave every single day,” says {name}. “She loves the sky. But could she visit her friend, just once a year?”',
  'The Sky Queen thinks for a long time. “But how would she cross the river of stars?” {name} whistles a long, clear whistle on a blade of grass. Up fly hundreds and hundreds of magpies, wing to wing!',
  'The magpies make a bridge right across the river of stars! The Sky Queen smiles at last. “Very well. Once a year, on the seventh night of the seventh month, the magpies may make a bridge.”',
  'Now Mei weaves the most beautiful sunsets the world has ever seen, because she is happy again. And once a year, Mei and Lang meet in the middle of the magpie bridge, with {name} and Lumi there too.',
  'Look up on a summer night. There is a bright star on each side of the Milky Way. Some people call them Vega and Altair. That’s Mei and Lang, waving to each other. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'High above the clouds, Mei the weaver girl sits at her golden loom and weaves the sky: pink sunrises, gold sunsets, purple twilights and fluffy white clouds. {name} and Lumi have come to visit her in her palace of mist.',
  'But Mei is lonely. She weaves all day long and never gets to play. One day she says, “Come with me!” She takes their hands, and they slide down a rainbow to the green meadow below. Whee!',
  'In the meadow they meet Lang, a cowherd boy, and his wise old ox. Lang shows them how to make whistles from blades of grass. Tweet, tweet! Mei laughs for the first time in ages and ages.',
  'Every day after that, Mei slides down the rainbow to play. They pick wildflowers, race the wobbly little calves and watch the fireflies blink in the evening. Mei and Lang become the very best of friends.',
  'But up in the sky, the golden loom sits quiet and dusty. No new sunsets. No new clouds. Little by little, the whole sky turns plain and gray, and people below look up and wonder where the colors went.',
  'The Sky Queen frowns. “Mei must weave!” She draws her silver hairpin across the sky, and a wide, sparkling river of stars appears, with Mei on one side and Lang on the other.',
  'Mei weaves again, but her sunsets are pale and sad. On the other side, Lang sits by the river of stars with his old ox and plays his grass whistle every evening. They can see each other, but they can’t cross.',
  'Then {name} has an idea and goes to see the Sky Queen. “Mei can weave every single day,” says {name}. “She really does love the sky. But could she visit her friend, just once a year?”',
  'The Sky Queen thinks for a long, long time. “But how would she cross the river of stars?” {name} whistles a long, clear whistle on a blade of grass. Up fly hundreds and hundreds of magpies, wing to wing!',
  'The magpies make a bridge right across the river of stars! The Sky Queen smiles at last. “Very well. Once a year, on the seventh night of the seventh month, the magpies may make a bridge.”',
  'Now Mei weaves the most beautiful sunsets the world has ever seen, because she is happy again. And once a year, Mei and Lang meet in the middle of the magpie bridge, with {name} and Lumi there too.',
  'Look up on a summer night. There is a bright star on each side of the Milky Way. Some people call them Vega and Altair. That’s Mei and Lang, waving to each other across the stars. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'High above the clouds, Mei the weaver girl sits at her golden loom and weaves the sky: pink sunrises, gold sunsets, purple twilights and fluffy white clouds. {name} and Lumi have come to visit her in her palace of mist, where the floors are soft as pillows.',
  'But Mei is lonely. She weaves all day long and never gets to play. One day she says, “Come with me!” She takes their hands, and they slide down a long rainbow to the green meadow far below. Whee!',
  'In the meadow they meet Lang, a cowherd boy, and his wise old ox, who has a twinkle in his eye. Lang shows them how to make whistles from blades of grass. Tweet, tweet! Mei laughs for the first time in ages and ages.',
  'Every day after that, Mei slides down the rainbow to play. They pick wildflowers, race the wobbly little calves and lie in the grass watching the fireflies blink in the evening. Mei and Lang become the very best of friends.',
  'But up in the sky, the golden loom sits quiet and dusty. No new sunsets. No new clouds. Little by little, the whole sky turns plain and gray, and people below look up and wonder where all the colors have gone.',
  'The Sky Queen frowns. “Mei must weave!” She draws her silver hairpin across the sky, and a wide, sparkling river of stars appears, with Mei on one side and Lang on the other, too wide for anyone to cross.',
  'Mei weaves again, but her sunsets are pale and sad. On the other side, Lang sits by the river of stars with his old ox and plays his grass whistle every evening. They can see each other, but they can’t cross.',
  'Then {name} has an idea and goes to see the Sky Queen, bowing politely. “Mei can weave every single day,” says {name}. “She really does love the sky. But could she visit her friend, just once a year?”',
  'The Sky Queen thinks for a long, long time. “But how would she cross the river of stars?” {name} smiles and whistles a long, clear whistle on a blade of grass. Up fly hundreds and hundreds of magpies, wing to wing!',
  'The magpies make a bridge right across the river of stars! The Sky Queen smiles at last. “Very well. Once a year, on the seventh night of the seventh month, the magpies may make a bridge.”',
  'Now Mei weaves the most beautiful sunsets the world has ever seen, because she is happy again. And once a year, Mei and Lang meet in the middle of the magpie bridge, with {name} and Lumi there too, and the old ox mooing happily below.',
  'Look up on a summer night. There is a bright star on each side of the Milky Way. Some people call them Vega and Altair. That’s Mei and Lang, waving to each other across the stars. Goodnight, Mei. Goodnight, Lang. Goodnight, {name}.',
];

export default {
  id: 'weaver-girl-and-the-magpie-bridge',
  title: 'The Weaver Girl and the Magpie Bridge',
  mood: 'bedtime',
  genre: 'fairytales',
  source: {
    tale: 'The Cowherd and the Weaver Girl',
    origin: 'Chinese folk tale, over 2,000 years old',
  },
  blurb:
    'Mei weaves the sunsets, but she is lonely, until she slides down a rainbow and meets Lang the cowherd. When a river of stars keeps them apart, {name} has an idea with wings.',
  lesson:
    'Do your work with care and make time for friends, and when friends are far apart, a little patience and a good idea can bring them together.',
  artStyle:
    'Soft painterly storybook art with a gentle galaxy glow, inspired by delicate Chinese watercolor and ink painting: a misty palace above the clouds with a golden loom weaving sunsets and clouds, a girl in flowing pastel silks, a long rainbow slide, a green meadow with a cowherd boy in a straw hat, a wise old ox and little calves, fireflies, a wide sparkling river of stars (the Milky Way), a kind Sky Queen with a silver hairpin, hundreds of black-and-white magpies forming a bridge, two bright stars on either side of the Milky Way, tender and calm. Lumi is a small orange fox with a softly glowing tail.',
  scenes: [
    'Mei at her golden loom weaving sunsets and clouds; the child and Lumi watching.',
    'Mei, the child and Lumi sliding down a rainbow to a green meadow.',
    'Lang the cowherd and his wise old ox; making grass whistles; Mei laughing.',
    'Mei and Lang picking flowers, racing calves and watching fireflies.',
    'The quiet, dusty loom; the sky turning plain and gray.',
    'The Sky Queen drawing her hairpin across the sky; a river of stars appearing.',
    'Mei weaving pale sunsets; Lang playing his whistle on the far side of the river.',
    'The child bowing politely before the Sky Queen with an idea.',
    'The child whistling; hundreds of magpies flying up wing to wing.',
    'A magpie bridge across the river of stars; the Sky Queen smiling.',
    'Mei and Lang meeting on the magpie bridge; the child and Lumi beside them.',
    'Two bright stars on either side of the Milky Way on a summer night.',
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
      ask: 'How should {name} ride the rainbow slide: zoom down fast, or slide slowly to see the view?',
      options: [
        {
          icon: '💨',
          label: 'Zoom down fast',
          line: '{name} zooms down so fast that everyone lands in a giggly heap in the grass.',
        },
        {
          icon: '🌈',
          label: 'Slow, see the view',
          line: '{name} slides slowly, looking at the rivers and hills, and lands softly in the grass.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help Mei and Lang feel closer: send paper boats across the river, or sing a song across it?',
      options: [
        {
          icon: '⛵',
          label: 'Paper boats',
          line: '{name} sends little paper boats with notes across the river of stars. They help a little. But not enough.',
        },
        {
          icon: '🎶',
          label: 'Sing a song',
          line: '{name} sings a song across the river of stars, and both friends sing along. It helps a little. But not enough.',
        },
      ],
    },
  ],
} satisfies StarterStory;
