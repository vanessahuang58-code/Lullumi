import type { PageTexts, StarterStory } from '../types';

// A true story told by Lulu the firefly, who is small, glows only a little
// and is scared of the dark: how Wangari Maathai of Kenya saw her streams
// drying up, started planting trees with women all over the country, told
// the story of the hummingbird who did her best, and won the Nobel Peace
// Prize.
//
// Facts checked against: The Green Belt Movement, "Wangari Maathai"
// (https://www.greenbeltmovement.org/wangari-maathai); Nobel Prize, "Wangari
// Maathai, Facts" (https://www.nobelprize.org/prizes/peace/2004/maathai/facts/);
// her memoir "Unbowed" (fig tree, tadpoles). The hummingbird story is one
// she told in talks. Left out: arrests, being hurt at protests, her death.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Lulu. Glow, glow.',
  'A girl! A fig tree!',
  'School! Learn!',
  'No trees. Dry. Oh no.',
  'Plant! Plant! Plant!',
  'So many trees!',
  'A tiny bird. Drip, drip!',
  'Save the park!',
  'A big prize!',
  'My best glow!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Lulu. I’m small, and I’m a little scared of the dark.',
  'Long ago in Kenya, a girl named Wangari played by a big fig tree.',
  'She loved school. She studied plants and animals far away, then came home.',
  'Trees were cut down. Streams dried up. People walked far for firewood.',
  'Wangari had an idea: plant trees! Women all over Kenya helped.',
  'They planted millions and millions of trees!',
  'She told a story of a tiny bird who carried water to a fire. “I’m doing my best!”',
  'She bravely stood up to save a forest and a park.',
  'She won a big prize for peace!',
  'I’m small, but I’ll do my best glow. Let’s plant a tree, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Lulu the firefly. I’m very small, my glow is very little, and the dark is very big. Sometimes I wonder if a tiny glow can help at all.',
  'About 85 years ago in Kenya, in Africa, a girl named Wangari lived near a big fig tree. Her mother said, “Never cut it down. It keeps the stream clear.”',
  'Wangari loved school. She went far away to America to study plants and animals, then came home and became a teacher and scientist.',
  'Back home, she saw that trees were being cut down. The streams were drying up, and women had to walk far for firewood.',
  'Wangari had an idea: plant trees! In 1977, she asked women all over Kenya to grow little trees and plant them.',
  'Together they planted more than 51 million trees! That’s more trees than you could count in your whole life.',
  'Wangari loved to tell a story. When a forest caught fire, a tiny hummingbird carried drops of water to it, one by one. “I’m doing the best I can,” she said.',
  'Wangari was brave. When people wanted to build over a park and cut down a forest, she stood up and said no, peacefully.',
  'In 2004, Wangari won the Nobel Peace Prize, a very big prize. She was the first African woman ever to win it!',
  'Maybe my glow is tiny, {name}, like the hummingbird. But I can do the best I can. Let’s plant a tree under the stars. I’ll light the way.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Lulu the firefly. I’m very small, my glow is very little, and the dark is very, very big. Sometimes I wonder if one tiny glow can really help anyone. That’s why I love this true story.',
  'About 85 years ago, in the green hills of Kenya, in Africa, a girl named Wangari Maathai lived near a big fig tree beside a stream. Her mother said, “Never cut down that tree.” Wangari played in the clear water and watched frog eggs and tadpoles.',
  'Wangari loved school. She won a chance to study in America, where she learned all about plants and animals. She came home and became the first woman in East and Central Africa to earn a doctorate, the highest degree in school!',
  'But back home, she saw that many trees had been cut down. The streams were drying up and turning muddy, the soil was washing away, and women had to walk farther and farther to find firewood.',
  'Wangari had a simple idea: plant trees! In 1977, she started the Green Belt Movement. Women all over Kenya grew tiny trees from seeds, planted them, and were paid a little for every tree that grew.',
  'Together they planted more than 51 million trees! The streams began to run clear again, and the hills turned green.',
  'Wangari loved to tell a story. When a big forest caught fire, all the animals watched. But a tiny hummingbird flew to the stream and carried drops of water to the fire, one by one. “I’m doing the best I can,” said the hummingbird.',
  'Wangari was brave. When powerful people wanted to build a tall tower in a park in Nairobi, and cut down a forest, she stood up and said no, peacefully, again and again. The park was saved.',
  'In 2004, Wangari Maathai won the Nobel Peace Prize. She was the first African woman ever to win it! She said that taking care of the earth helps bring peace.',
  'Maybe my glow is tiny, {name}, like the hummingbird. But I can do the best I can. Let’s plant a tree together, right here, under the stars. I’ll light the way. And look, the dark isn’t so scary with you here.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Lulu the firefly. I’m very small, my glow is very little, and the dark is very, very big. Sometimes I hide under a leaf and wonder if one tiny glow can really help anyone. That’s why I love this true story so much.',
  'About 85 years ago, in the green hills of Kenya, in East Africa, a girl named Wangari Maathai lived near a big fig tree beside a stream. Her mother told her, “Never cut down that tree. It keeps the stream alive.” Wangari played in the clear water, watching frog eggs and tadpoles wriggle.',
  'Wangari loved school more than anything. She won a chance to study in America, where she learned all about plants and animals. She came home to Kenya and became the first woman in East and Central Africa to earn a doctorate, the highest degree you can get in school!',
  'But back home, she noticed something sad. Many trees had been cut down. The streams were drying up and turning muddy, the soil was washing away in the rain, and women had to walk farther and farther every day to find firewood for cooking.',
  'Wangari had a simple, powerful idea: plant trees! In 1977, she started the Green Belt Movement. Women all over Kenya grew tiny trees from seeds in their yards, planted them on bare hills, and were paid a little for every tree that grew strong.',
  'Together they planted more than 51 million trees! Slowly, the streams began to run clear again, the soil stayed put, and the hills turned green. People had firewood and fruit again.',
  'Wangari loved to tell a story. One day, a big forest caught fire, and all the animals stood and watched, feeling helpless. But a tiny hummingbird flew to the stream again and again, carrying drops of water in its beak to the fire. The big animals laughed. But the hummingbird said, “I’m doing the best I can.”',
  'Wangari was brave, too. When powerful people wanted to build a giant tower in Uhuru Park in Nairobi, and cut down a forest for houses, she stood up and said no, peacefully, again and again, even when it was hard. The park was saved, and so was the forest.',
  'In 2004, Wangari Maathai won the Nobel Peace Prize. She was the first African woman ever to win it! She said that taking care of the earth, and of each other, is how we make peace.',
  'Maybe my glow is tiny, {name}, just like the hummingbird. But I can do the best I can. Let’s plant a tree together, right here, under the stars. I’ll light the way. And look, the dark doesn’t seem so big when we’re doing something good together.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Lulu the firefly. I’m very small, my glow is very little, and the dark is very, very big. Sometimes I hide under a leaf, blink my little light, and wonder if one tiny glow can really help anyone in such a huge, dark world. That’s why I love this true story so much.',
  'About 85 years ago, in the green hills of Kenya, in East Africa, a girl named Wangari Maathai lived near a big fig tree beside a stream. Her mother told her, “Never cut down that tree. It keeps the stream alive.” Wangari played in the clear water, trying to catch frog eggs that looked like strings of beads, and watching tadpoles wriggle.',
  'Wangari loved school more than anything. She won a chance to study in America, where she learned all about plants and animals. She came home to Kenya and became the first woman in all of East and Central Africa to earn a doctorate, the very highest degree you can get. Then she became a professor.',
  'But back home, she noticed something sad. Many trees had been cut down. The streams she had played in were drying up and turning muddy, the soil was washing away in the rain, and women had to walk farther and farther every day to find firewood for cooking. The land was getting tired.',
  'Wangari had a simple, powerful idea: plant trees! In 1977, she started the Green Belt Movement. Women all over Kenya grew tiny trees from seeds in their own yards, planted them on bare hills and along rivers, and were paid a little money for every tree that grew strong.',
  'Together, they planted more than 51 million trees! Slowly, the streams began to run clear again, the soil stayed put, and the hills turned green. People had firewood, fruit and shade again. And the women who planted them felt proud and strong.',
  'Wangari loved to tell a story. One day, a big forest caught fire, and all the animals stood at the edge and watched, feeling helpless. But a tiny hummingbird flew to the stream again and again, carrying drops of water in its beak to drop on the fire. The elephant laughed: “What can you do? You’re too small!” And the hummingbird said, “I’m doing the best I can.”',
  'Wangari was brave, too. When powerful people wanted to build a giant tower in Uhuru Park in Nairobi, and cut down a forest to build houses, she stood up and said no, peacefully, again and again, even when it was hard and some people were angry with her. The park was saved, and so was the forest.',
  'In 2004, Wangari Maathai won the Nobel Peace Prize. She was the first African woman ever to win it! She explained that when we take care of the earth, there is enough water, food and wood for everyone, and people have less to fight about. Trees, she said, can help make peace.',
  'Maybe my glow is tiny, {name}, just like the hummingbird. But I can do the best I can. Let’s plant a tree together, right here, under the stars. I’ll light the way. And look: the dark doesn’t seem nearly so big when we’re doing something good together.',
];

export default {
  id: 'wangari-maathai-and-the-million-trees',
  title: 'Wangari Maathai and the Million Trees',
  mood: 'daytime',
  genre: 'trueLeaders',
  blurb:
    'Tiny Lulu the firefly wonders if a little glow can help at all, until she tells the true story of Wangari Maathai of Kenya, who started planting trees with women all over the country, more than 51 million of them, and won the Nobel Peace Prize. {name} plants a tree by the light of a very small, very brave glow.',
  lesson:
    'True facts: Wangari Maathai (1940-2011) of Kenya was the first woman in East and Central Africa to earn a doctorate, founded the Green Belt Movement in 1977, which planted more than 51 million trees, protected Uhuru Park and forests, and in 2004 became the first African woman to win the Nobel Peace Prize. Do the best you can, even when you are small.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a Kenyan highlands palette: leaf green, red earth, sky blue, sunflower yellow and the bright patterns of kanga cloth. Lulu is a tiny round firefly with big shy eyes and a small golden glow in her tail that gets brighter when she is brave; she narrates from a leaf at the edge of each page. The history pages show Kenya about 85 to 20 years ago: green hills, a giant fig tree beside a clear stream with tadpoles, a girl in a school uniform with books, a woman scientist with a microscope, bare dry hills and a muddy stream, women in colourful wraps growing seedlings in rows of little pots and planting them on hillsides, a hummingbird carrying a water drop to a forest fire with animals watching, a peaceful crowd in a city park, and Wangari smiling in a bright patterned dress and headwrap holding a medal.',
  scenes: [
    'Lulu the firefly hiding under a big leaf at night, her small glow flickering, the dark forest around her; the child kneeling with a lantern.',
    'Green hills in Kenya long ago: a giant fig tree beside a clear stream, a girl crouching to watch tadpoles, her mother smiling nearby.',
    'Young Wangari in a school uniform with a stack of books, then grown up looking through a microscope in a science lab.',
    'Bare brown hills with tree stumps, a muddy stream, and women carrying big bundles of firewood along a long dusty path.',
    'Women in colourful wraps growing tiny trees in rows of little pots, then planting them on a hillside; the child digging a hole with a small spade.',
    'The same hills now covered in green trees, a clear stream sparkling, children picking fruit in the shade.',
    'A forest fire glowing orange; big animals watching from the edge; a tiny hummingbird carrying a single water drop in its beak toward the flames.',
    'A green city park in Nairobi with tall trees; Wangari standing calmly with friends holding hands in a peaceful line.',
    'Wangari in a bright patterned dress and headwrap holding up a golden Nobel medal, smiling, with a little tree in a pot beside her.',
    'Lulu glowing brightly to light the way as the child plants a little tree under the stars, the dark forest now full of soft friendly glows.',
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
      ask: 'Wangari needs tree planters! Which tree should {name} plant: a big fig tree, or a mango tree?',
      options: [
        {
          icon: '🌳',
          label: 'A fig tree',
          line: '{name} plants a little fig tree, just like the one Wangari played under.',
        },
        {
          icon: '🥭',
          label: 'A mango tree',
          line: '{name} plants a little mango tree. One day, it will be full of sweet fruit.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What small thing can {name} do to help the earth, like the hummingbird: plant a seed, or pick up litter?',
      options: [
        {
          icon: '🌱',
          label: 'Plant a seed',
          line: '“I’ll plant a seed!” says {name}. Small things add up to big things.',
        },
        {
          icon: '🗑️',
          label: 'Pick up litter',
          line: '“I’ll pick up litter!” says {name}. Small things add up to big things.',
        },
      ],
    },
  ],
  voice: 'tender-lyrical',
  touches: ['talks-to-reader', 'small-outsmarts-big', 'you-can-be'],
} satisfies StarterStory;
