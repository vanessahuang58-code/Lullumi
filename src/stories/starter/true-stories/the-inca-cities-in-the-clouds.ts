import type { PageTexts, StarterStory } from '../types';

// A true book about the Inca told by Opal the unicorn, who listens more than
// he fixes: Cusco and Machu Picchu high in the Andes, stone walls that fit
// like puzzles, long roads and woven grass bridges still rebuilt today,
// chasqui runners who carried messages by listening carefully, khipu knotted
// strings, terrace farms and thousands of potatoes, llamas and alpacas, and
// the Quechua language still spoken today.
//
// Facts checked against: Britannica, "Inca," "Machu Picchu," "Inca road
// system," "quipu" and "Quechua language"; UNESCO, "Qhapaq Ñan, Andean Road
// System" and "Knowledge, skills and rituals related to the annual renewal of
// the Q'eswachaka bridge"; Smithsonian National Museum of the American
// Indian, "The Great Inka Road." Left out: wars and the Spanish conquest.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Opal. I listen.',
  'Big, tall mountains!',
  'A city in the clouds!',
  'Stones fit like puzzles!',
  'A grass bridge! Wobble!',
  'Run! Pass the message!',
  'Knots for counting!',
  'Giant steps! Potatoes!',
  'Llamas! Soft wool!',
  'We listened, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Opal the unicorn. I like to listen. Let’s visit the Inca.',
  'Long ago, the Inca lived high in the Andes, some of the tallest mountains in the world.',
  'They built a city on a mountaintop called Machu Picchu. It’s up in the clouds!',
  'They cut stones to fit together like puzzle pieces, with no glue at all!',
  'They built long roads, and bridges woven out of grass. People still make one every year!',
  'Runners carried messages from one to the next. They had to listen very carefully!',
  'They kept count with knots tied on strings, called khipu.',
  'They grew food on giant steps up the mountains, with lots and lots of potatoes!',
  'They kept llamas and alpacas, with soft wool. And people still speak their language!',
  'We listened to the mountains and the people, {name}. That’s the best way to learn.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Opal the unicorn. Some friends like to fix things. I like to listen first. Let’s go and listen to the story of the Inca, high in the mountains.',
  'About 600 years ago, the Inca lived high in the Andes mountains of South America, in what is now Peru. Their big city was called Cusco.',
  'They built a city on a mountaintop called Machu Picchu, with houses, gardens and stairs. Sometimes it’s right up in the clouds!',
  'Inca builders cut big stones to fit together like puzzle pieces, so tightly that you can’t slide a piece of paper between them. And no glue!',
  'The Inca built thousands of miles of roads, and bridges woven out of grass rope. People still weave one grass bridge again every single year!',
  'Runners called chasquis carried messages along the roads. Each one listened carefully, then ran and told the next runner. Listening was their job!',
  'The Inca kept count with knots tied on colourful strings, called khipu. Different knots meant different numbers.',
  'They farmed on giant steps cut into the mountains, called terraces, and grew hundreds of kinds of potatoes!',
  'They kept llamas and alpacas, for carrying things and for soft, warm wool. Millions of people still speak the Inca language, Quechua!',
  'We listened to the mountains, the runners and the people, {name}. You know what? Listening is the best way to learn.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Opal the unicorn. Some friends like to fix things right away. I like to listen first, with both ears turned. Let’s go and listen to the story of the Inca, high up in the mountains. Can you hear the wind?',
  'About 600 years ago, the Inca lived high in the Andes, some of the tallest mountains in the world, in South America. Their big city was called Cusco, in what is now Peru, and their land stretched along the mountains for thousands of miles.',
  'They built a city on a mountaintop called Machu Picchu, with houses, temples, gardens and hundreds of stone stairs. Sometimes clouds float right through it! It was hidden from most of the world until about a hundred years ago.',
  'Inca builders cut big stones to fit together like puzzle pieces, so tightly that you can’t slide a piece of paper between them. They used no glue at all, and their walls still stand, even after earthquakes!',
  'The Inca built about 25,000 miles of roads over mountains and valleys, and bridges woven out of grass rope over deep rivers. In one place, families still weave a new grass bridge together every single year!',
  'Runners called chasquis carried messages along the roads, like a relay race. Each one listened carefully to the message, then ran to the next runner and told it again. A message could travel a very long way in just a few days!',
  'The Inca didn’t write with letters. They kept count with knots tied on colourful strings, called khipu. The kind of knot, and where it was, showed different numbers.',
  'They farmed on giant steps cut into the mountains, called terraces, and grew hundreds and hundreds of kinds of potatoes, in purple, red, yellow and blue. They even freeze-dried potatoes in the cold mountain air!',
  'They kept llamas and alpacas, for carrying loads and for soft, warm wool. And the Inca language, Quechua, is still spoken by millions of people today. Even our word “llama” comes from it!',
  'We listened to the mountains, the runners and the people, {name}. And you know what? We learned more by listening than by talking. Now, it’s your turn. What did you hear?',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Opal the unicorn. Some friends like to fix things right away, with tools and plans. I like to listen first, with both ears turned toward whoever is talking. Let’s go and listen to the story of the Inca, high up in the mountains. Shh. Can you hear the wind?',
  'About 600 years ago, the Inca lived high in the Andes, some of the tallest mountains in the world, in South America. Their big city was called Cusco, in what is now Peru, and their land stretched along the mountains for thousands of miles, from the sea to the snowy peaks.',
  'They built a city on a mountaintop called Machu Picchu, with houses, temples, gardens and hundreds of stone stairs. Sometimes clouds float right through it! It was hidden from most of the outside world until about a hundred years ago, but local farmers always knew it was there.',
  'Inca builders cut big stones to fit together like puzzle pieces, so tightly that you can’t slide a piece of paper between them. They used no glue or cement at all, and the stones were shaped so they could wiggle a little and settle back. Their walls still stand, even after big earthquakes!',
  'The Inca built about 25,000 miles of roads over mountains, deserts and valleys, with steps, tunnels and resting houses. Over deep rivers, they hung bridges woven out of grass rope. In one place, families still weave a brand-new grass bridge together every single year!',
  'Runners called chasquis carried messages along the roads, like a relay race. Each one listened carefully to the message, then ran to the next runner, blew on a seashell horn, and told it again, word for word. A message could travel hundreds of miles in just a few days!',
  'The Inca didn’t write with letters. They kept count with knots tied on colourful hanging strings, called khipu. The kind of knot, its colour and where it sat on the string showed different numbers, a bit like an abacus made of string.',
  'They farmed on giant steps cut into the mountainsides, called terraces, which stopped the soil from sliding away. They grew hundreds and hundreds of kinds of potatoes, in purple, red, yellow and blue, and even freeze-dried them in the cold mountain nights and the sunny days.',
  'They kept llamas and alpacas, for carrying loads up the mountains and for soft, warm wool woven into bright cloth. And the Inca language, Quechua, is still spoken by millions of people today. Our words “llama,” “puma” and even “jerky” come from it!',
  'We listened to the mountains, the runners and the people, {name}. And you know what? We learned more by listening than we ever could by talking. Now, it’s your turn. What did you hear? I’m listening.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Opal the unicorn. Some friends like to fix things right away, with tools and plans and lots of banging. I like to listen first, with both ears turned toward whoever is talking. Let’s go and listen to the story of the Inca, high up in the mountains. Shh. Can you hear the wind whistling through the peaks?',
  'About 600 years ago, the Inca lived high in the Andes, some of the tallest mountains in the world, in South America. Their big city was called Cusco, in what is now Peru, and their land stretched along the mountains for thousands of miles, from the warm sea coast to the snowy peaks, the biggest land in the Americas at that time.',
  'They built a city on a mountaintop called Machu Picchu, with houses, temples, gardens and hundreds of stone stairs, more than 2,000 metres up. Sometimes clouds float right through it! It was hidden from most of the outside world until about a hundred years ago, but local farmers always knew it was there.',
  'Inca builders cut big stones to fit together like puzzle pieces, so tightly that you can’t slide a piece of paper between them. They used no glue or cement at all, and the stones were shaped so they could wiggle a little during an earthquake and then settle back into place. Their walls still stand, after more than 500 years!',
  'The Inca built about 25,000 miles of roads over mountains, deserts and valleys, with steps, tunnels and resting houses along the way. Over deep rivers, they hung bridges woven out of grass rope. At Q’eswachaka, families from nearby villages still weave a brand-new grass bridge together every single year, singing as they work!',
  'Runners called chasquis carried messages along the roads, like a relay race. Each one listened very carefully to the message, then ran to the next runner, blew on a seashell horn to say “I’m coming!”, and told it again, word for word. A message could travel hundreds of miles in just a few days, all because people listened well.',
  'The Inca didn’t write with letters the way we do. They kept count with knots tied on colourful hanging strings, called khipu. The kind of knot, its colour and where it sat on the string showed different numbers, a bit like an abacus made of string. Some khipu may hold stories too, a puzzle people are still working on.',
  'They farmed on giant steps cut into the mountainsides, called terraces, which stopped the soil from sliding away and caught the rain. They grew hundreds and hundreds of kinds of potatoes, in purple, red, yellow and blue, and freeze-dried them by leaving them out in the freezing mountain nights and stomping out the water by day.',
  'They kept llamas and alpacas, for carrying loads up the steep mountains and for soft, warm wool woven into bright cloth. And the Inca language, Quechua, is still spoken by millions of people today, in Peru, Bolivia, Ecuador and beyond. Our words “llama,” “puma,” “condor” and even “jerky” come from it!',
  'We listened to the mountains, the runners and the people, {name}. And you know what? We learned more by listening than we ever could by talking. That’s what the chasquis knew, too. Now, it’s your turn. What did you hear? Go ahead. I’m listening, with both ears.',
];

export default {
  id: 'the-inca-cities-in-the-clouds',
  title: 'The Inca: Cities in the Clouds',
  mood: 'daytime',
  genre: 'ancientWorlds',
  blurb:
    'Opal the unicorn loves to listen, so he visits the Inca high in the Andes, who built Machu Picchu, fitted stones like puzzles, wove grass bridges, sent messages with listening runners, counted with knotted strings and grew hundreds of kinds of potatoes. {name} listens too.',
  lesson:
    'True facts: the Inca lived in the Andes about 600 years ago, with their capital at Cusco (Peru); they built Machu Picchu, tight-fitting stone walls without mortar, about 25,000 miles of roads and woven grass bridges (Q’eswachaka is still rebuilt yearly); chasqui runners relayed messages; khipu knotted strings recorded numbers; they farmed on terraces and grew hundreds of potato kinds; they kept llamas and alpacas; Quechua is still spoken by millions.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with an Andean palette: mountain green, sky blue, cloud white, stone grey and bright woven reds, pinks and golds, with a little woven-pattern border. Opal is a white unicorn with a sunrise pink-gold mane and a softly glowing horn; he narrates quietly from the edge of each page, ears turned to listen. The pages show the Inca: snowy Andes peaks, Machu Picchu among the clouds, stone walls fitted like puzzles, a woven grass rope bridge over a deep river, a chasqui runner with a seashell horn on a mountain road, colourful knotted khipu strings, green terraces climbing a mountain with baskets of colourful potatoes, llamas and alpacas, and people weaving bright cloth. Peaceful.',
  scenes: [
    'Opal the unicorn with ears turned to listen to the wind; the child listening too, eyes closed.',
    'The snowy Andes mountains, and the Inca city of Cusco in a green valley below.',
    'Machu Picchu on a green mountaintop with clouds drifting through its stone houses and stairs.',
    'A close-up of Inca stones fitted together like puzzle pieces; the child trying to slide a paper between them.',
    'A woven grass rope bridge swaying over a deep river canyon; families weaving a new bridge together.',
    'A chasqui runner on a mountain road blowing a seashell horn, passing a message to the next runner.',
    'Colourful knotted khipu strings hanging from a cord; Opal and the child counting the knots.',
    'Green terraces climbing up a mountain like giant steps, with baskets of purple, red, yellow and blue potatoes.',
    'Llamas and alpacas on a mountain path, and people weaving bright cloth; the child petting a fluffy alpaca.',
    'Opal and the child sitting on a mountain ledge at golden afternoon, listening together, clouds below.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'The grass bridge sways over the river. How should {name} cross it: slow and steady, or holding Opal’s mane?',
      options: [
        {
          icon: '🐢',
          label: 'Slow and steady',
          line: '{name} crosses slow and steady, step by step. Wobble, wobble, made it!',
        },
        {
          icon: '🦄',
          label: 'Hold Opal’s mane',
          line: '{name} holds Opal’s soft mane, and the two friends cross together. Made it!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'A farmer offers {name} a potato. Which colour should {name} pick: a purple one, or a yellow one?',
      options: [
        {
          icon: '🟣',
          label: 'Purple',
          line: '{name} picks a purple potato. Who knew potatoes came in purple?',
        },
        {
          icon: '🟡',
          label: 'Yellow',
          line: '{name} picks a sunny yellow potato. The farmer smiles and nods.',
        },
      ],
    },
  ],
  voice: 'tender-lyrical',
  touches: ['talks-to-reader', 'ask-why', 'feelings-strategy'],
} satisfies StarterStory;
