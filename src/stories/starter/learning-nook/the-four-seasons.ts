import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about the seasons, guided by Maple the red panda, who
// finds sharing hard: Earth is tilted and goes around the Sun once a year;
// when your half of the Earth leans towards the Sun it gets more direct
// sunshine and longer days (summer), and when it leans away it gets less
// (winter); spring brings longer days, buds, flowers and baby animals; summer
// has the longest days; in autumn many leaves change colour because trees
// stop making green chlorophyll, letting hidden yellows and oranges show, and
// animals store food; in winter days are short, many trees rest, some animals
// hibernate and some birds migrate; the north and south of the Earth have
// opposite seasons, so December is summer in Australia; near the equator it
// is warm all year and many places have wet and dry seasons instead; red
// pandas live in mountain forests of the Himalayas and wrap their bushy tails
// around themselves to keep warm.
//
// Facts checked against: NASA Space Place, "What Causes the Seasons?"; UK
// Met Office, "Seasons"; U.S. Forest Service, "Why Leaves Change Color";
// Smithsonian's National Zoo, "Red panda."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Maple. My bamboo! Mine!',
  'Earth leans over!',
  'Round the Sun we go!',
  'Spring! Flowers! Baby birds!',
  'Summer! Sunny and hot!',
  'Autumn! Red leaves! Crunch!',
  'Winter! Cold! Snow!',
  'Summer over there!',
  'Warm, warm, all year!',
  'Round again! Share, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Maple the red panda. This is MY bamboo. Sharing is hard for me. Let’s look at the seasons!',
  'The Earth leans over a little, like a sleepy head.',
  'The Earth goes all the way around the Sun once a year. The seasons change as it goes.',
  'Spring! The days get longer. Flowers bloom and baby birds hatch.',
  'Summer! It’s hot and sunny. The days are long. Time to play outside!',
  'Autumn! Leaves turn red, orange and yellow, and fall down. Crunch! Animals gather food.',
  'Winter! It’s cold. The days are short. Some places get snow, and some animals sleep.',
  'When it’s winter here, it’s summer on the other side of the world!',
  'In some places near the middle of the Earth, it’s warm all year long.',
  'Every season has something to share. Here, {name}, have some bamboo!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Maple the red panda. I live in the mountains, and this is MY bamboo. Sharing is hard for me. But the seasons share something with everyone. Let’s find out how!',
  'The Earth doesn’t stand up straight. It leans over a little, like a spinning top that’s tipped to one side.',
  'Every year, the Earth goes all the way around the Sun. Part of the year, our side leans towards the Sun, and part of the year, it leans away.',
  'Spring! Our side starts leaning towards the Sun. The days get longer and warmer. Buds pop open, flowers bloom and baby birds hatch.',
  'Summer! Our side leans towards the Sun the most. The sunshine is strong and the days are long. Time to play outside until late!',
  'Autumn! Our side starts leaning away. Leaves turn red, orange and yellow, then float down. Crunch! Squirrels hide nuts for later.',
  'Winter! Our side leans away from the Sun. The days are short and cold. Some places get snow. Some animals sleep all winter. I wrap my fluffy tail around me like a scarf!',
  'Here’s a surprise: when it’s winter in the top half of the world, it’s summer in the bottom half. In Australia, some families have Christmas at the beach!',
  'Near the middle of the Earth, the Sun is strong all year, so it’s always warm. Many places there have a rainy season and a dry season instead.',
  'Spring, summer, autumn, winter, then round again! Every season shares something with everyone. So I’ll share too. Here, {name}, have some bamboo!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Maple the red panda. I live high in the misty mountains, and this is MY bamboo. All mine. Sharing is hard for me. But my grandma says the seasons share something with everyone. How do they do that? Let’s find out!',
  'The Earth doesn’t stand up straight. It leans over a little, like a spinning top that’s tipped to one side. That lean, called a tilt, is the big secret of the seasons.',
  'Every year, the Earth travels all the way around the Sun. For part of the year, our side of the Earth leans towards the Sun, and for part of the year, it leans away. It’s not about being closer to the Sun. It’s about the lean!',
  'Spring! Our side starts leaning towards the Sun. The days get longer and warmer. Buds pop open, flowers bloom, bees buzz, and baby birds, lambs and ducklings are born.',
  'Summer! Our side leans towards the Sun the most. The sunshine shines down more directly, so it’s hot, and the days are long. The longest day of the year is in summer. Time to play outside until late!',
  'Autumn! Our side starts leaning away. Many trees stop making the green colour in their leaves, so hidden reds, oranges and yellows show. Then the leaves float down. Crunch! Squirrels hide nuts for later.',
  'Winter! Our side leans away from the Sun. The sunshine is weaker and the days are short and cold. Some places get snow. Many trees rest, some animals sleep all winter, and some birds fly somewhere warmer. I wrap my fluffy tail around me like a scarf!',
  'Here’s a surprise: when the top half of the world leans away from the Sun, the bottom half leans towards it! So when it’s winter in Canada, it’s summer in Australia. Some families there have Christmas at the beach!',
  'Near the middle of the Earth, around a line called the equator, the Sun shines strongly all year, so it’s always warm. Many places there don’t have four seasons. They have a rainy season and a dry season instead.',
  'Spring, summer, autumn, winter, then round again! Every season shares something: flowers, sunshine, crunchy leaves and snow. So I’ll share too. It feels better than I thought. Here, {name}, have some bamboo!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Maple the red panda. I live high in the misty mountains of the Himalayas, and this is MY bamboo. All mine. Sharing is hard for me. But my grandma says the seasons share something with everyone. How do they do that? Let’s find out!',
  'The Earth doesn’t stand up straight. It leans over a little, like a spinning top that’s tipped to one side. That lean, called a tilt, is the big secret of the seasons. The Earth keeps leaning the same way all year long.',
  'Every year, the Earth travels all the way around the Sun. For part of the year, our side of the Earth leans towards the Sun, and for part of the year, it leans away. Lots of people think the seasons happen because the Earth gets closer to the Sun, but it’s really about the lean!',
  'Spring! Our side starts leaning towards the Sun. The days get longer and warmer. Buds pop open, flowers bloom, bees buzz from flower to flower, and baby birds, lambs and ducklings are born.',
  'Summer! Our side leans towards the Sun the most. The sunshine shines down more directly, so it’s hotter, and the days are long. The longest day of the year is in summer. In some places far up north, the Sun barely sets at all!',
  'Autumn, or fall! Our side starts leaning away. Many trees stop making the green colour in their leaves, called chlorophyll, so the hidden reds, oranges and yellows show through. Then the leaves float down. Crunch! Squirrels hide nuts for later.',
  'Winter! Our side leans away from the Sun. The sunshine is weaker and the days are short and cold. Some places get snow. Many trees rest, some animals sleep all winter, and some birds fly somewhere warmer. My thick fur keeps me warm, and I wrap my fluffy tail around me like a scarf!',
  'Here’s a surprise: when the top half of the world leans away from the Sun, the bottom half leans towards it! So the seasons are opposite. When it’s winter in Canada, it’s summer in Australia. Some families there have Christmas at the beach, with sandcastles!',
  'Near the middle of the Earth, around a line called the equator, the Sun shines strongly all year, so it’s always warm. Many places there don’t have four seasons at all. They have a rainy season, when storms water the forests, and a dry season instead.',
  'Spring, summer, autumn, winter, then round again! Every season shares something with everyone: flowers, sunshine, crunchy leaves and sparkly snow. So I’ll share too. It feels better than I thought it would. Here, {name}, have some bamboo!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Maple the red panda. I live high in the misty mountain forests of the Himalayas, and this is MY bamboo. All mine. Sharing is hard for me, even when I have plenty. But my grandma says the seasons share something with everyone, all around the world. How do they do that? Let’s find out!',
  'The Earth doesn’t stand up straight. It leans over a little, like a spinning top that’s tipped to one side. That lean, called a tilt, is the big secret of the seasons. The Earth keeps leaning the same way, pointing towards the North Star, all year long.',
  'Every year, the Earth travels all the way around the Sun. For part of the year, our side of the Earth leans towards the Sun, and for part of the year, it leans away. Lots of people think the seasons happen because the Earth gets closer to the Sun, but it’s really about the lean!',
  'Spring! Our side starts leaning towards the Sun. The days get longer and warmer. Buds pop open, flowers bloom, bees buzz from flower to flower, and baby birds, lambs and ducklings are born. Birds that flew away for the winter come home.',
  'Summer! Our side leans towards the Sun the most. The sunshine shines down more directly, so each patch of ground gets more heat, and the days are long. The longest day of the year is in summer. In some places far up north, the Sun barely sets at all, even at midnight!',
  'Autumn, or fall! Our side starts leaning away. Many trees stop making the green colour in their leaves, called chlorophyll, so the reds, oranges and yellows that were hiding there all along show through. Then the leaves float down. Crunch! Squirrels hide nuts for later.',
  'Winter! Our side leans away from the Sun. The sunshine comes in at a low slant and is weaker, and the days are short and cold. Some places get snow. Many trees rest, some animals sleep all winter, and some birds fly far away somewhere warmer. My thick fur keeps me warm, and I wrap my fluffy tail around me like a scarf!',
  'Here’s a surprise: when the top half of the world, the Northern Hemisphere, leans away from the Sun, the bottom half, the Southern Hemisphere, leans towards it! So the seasons are opposite. When it’s winter in Canada, it’s summer in Australia. Some families there have Christmas at the beach, with sandcastles!',
  'Near the middle of the Earth, around a line called the equator, the Sun shines strongly all year, so it’s always warm, and the days are about the same length. Many places there don’t have four seasons at all. They have a rainy season, when big storms water the forests, and a dry season instead.',
  'Spring, summer, autumn, winter, then round again! Every season shares something with everyone: flowers, sunshine, crunchy leaves and sparkly snow. Nobody owns a season. So I’ll share too. It feels better than I thought it would. Here, {name}, have some bamboo!',
];

export default {
  id: 'the-four-seasons',
  title: 'The Four Seasons',
  mood: 'daytime',
  genre: 'learnWeather',
  blurb:
    'Maple the red panda doesn’t like sharing his bamboo, so his grandma says to watch how the seasons share with everyone. He and {name} find out why the Earth has seasons: a tilted planet, spring buds, long summer days, crunchy autumn leaves, snowy winters, Christmas at the beach, and places where it’s warm all year.',
  lesson:
    'True facts: Earth is tilted and orbits the Sun once a year; the season depends on whether your hemisphere leans towards the Sun (more direct sunlight, longer days) or away, not on distance from the Sun; spring brings longer days, blossoms and baby animals; the longest day is in summer, and far north the Sun barely sets; autumn leaves change colour when trees stop making chlorophyll and hidden pigments show; in winter many trees go dormant, some animals hibernate and some birds migrate; the Northern and Southern Hemispheres have opposite seasons; near the equator it is warm all year and many places have wet and dry seasons; red pandas live in Himalayan forests and wrap their tails around themselves for warmth. Also: sharing can feel better than we expect.',
  artStyle:
    'Rich, cosy four-seasons picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a turning-year palette: blossom pink and fresh green for spring, sunny gold and sky blue for summer, maple red and pumpkin orange for autumn, snow white and pine blue for winter, with a little leaf-and-snowflake border that changes colour round the page. Maple is a red panda with russet fur, a white-tipped face and a big striped bushy tail, holding a bundle of bamboo close. The pages show Maple guarding his bamboo, a tilted Earth like a tipped spinning top, Earth looping around a friendly Sun, spring blossoms and ducklings, long summer days, falling autumn leaves and a squirrel hiding nuts, Maple wrapped in his tail in the snow, a family at a Christmas beach, a warm rainy forest near the equator, and Maple sharing bamboo with the child.',
  scenes: [
    'Maple the red panda in a misty mountain forest hugging a bundle of bamboo close; the child smiling and waving.',
    'The Earth drawn like a spinning top, tipped a little to one side, with a friendly face.',
    'The tilted Earth looping all the way around a warm, smiling Sun, little season pictures along the path.',
    'Spring: blossoms opening, bees buzzing, baby birds in a nest and ducklings following their mother.',
    'Summer: a long golden evening, the child and Maple playing outside under a high, bright Sun.',
    'Autumn: red, orange and yellow leaves floating down, the child crunching through a leaf pile, a squirrel hiding a nut.',
    'Winter: snowy pines, a bare tree resting, geese flying away, Maple wrapped in his fluffy tail like a scarf.',
    'A family building sandcastles in Santa hats on a sunny Australian beach at Christmas.',
    'A warm, green rainforest near the equator, with a rainy sky on one side and a dry, golden field on the other.',
    'Maple sharing his bamboo with the child under a tree that shows blossoms, sun, red leaves and snow on its four branches.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'Maple finds a pile of nuts. Should {name} help him share them with the squirrels, or tuck some away for winter?',
      options: [
        {
          icon: '🐿️',
          label: 'Share with squirrels',
          line: '{name} helps Maple share the nuts with the squirrels. Maple smiles a tiny smile. Just in time, because winter is coming!',
        },
        {
          icon: '🌰',
          label: 'Save for winter',
          line: '{name} helps Maple tuck some nuts away, and leave the rest for the squirrels. Just in time, because winter is coming!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Where should {name} spend a December day: building a snowman in the north, or a sandcastle in the south?',
      options: [
        {
          icon: '⛄',
          label: 'Snowman',
          line: '{name} builds a snowman in the snowy north. Brrr! And down near the middle of the Earth, it’s warm.',
        },
        {
          icon: '🏖️',
          label: 'Sandcastle',
          line: '{name} builds a sandcastle on a sunny southern beach. Hot! And up near the middle of the Earth, it’s warm too.',
        },
      ],
    },
  ],
  voice: 'family-talk',
  touches: ['grumpy-heart', 'big-little-moments', 'talks-to-reader'],
} satisfies StarterStory;
