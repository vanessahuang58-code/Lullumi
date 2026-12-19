import type { PageTexts, StarterStory } from '../types';

// A true book about the Polynesian wayfinders told by Nori the narwhal, who
// looks different from every other sea friend and loves to sing to the waves:
// the huge Pacific and its tiny islands, double-hulled voyaging canoes, the
// plants and animals they carried, finding the way by stars, songs, swells,
// birds and clouds, settling Hawaiʻi, Aotearoa and Rapa Nui, the moai, and
// the voyaging canoe Hōkūleʻa that brought wayfinding back.
//
// Facts checked against: Britannica, "Polynesian culture," "Polynesian
// Triangle" and "Easter Island"; Polynesian Voyaging Society, "Hōkūleʻa" and
// "Wayfinding" (hokulea.com); Smithsonian Magazine on Mau Piailug and the
// 1976 voyage to Tahiti. Left out: wars.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Nori. La la la!',
  'Big sea! Tiny islands!',
  'A double canoe!',
  'Coconuts! Chickens!',
  'Follow the stars!',
  'Waves! Birds! Clouds!',
  'Land ho! New islands!',
  'Big stone faces!',
  'Sail again! Hooray!',
  'Sing us home, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Nori the narwhal. I love to sing to the waves. La la la!',
  'The Pacific Ocean is the biggest sea in the world, with tiny islands far apart.',
  'Long ago, people sailed it in big canoes with two hulls side by side.',
  'They packed coconuts, plants, chickens and dogs to start new homes.',
  'They had no maps. They followed the stars, and sang songs to remember them!',
  'They felt the waves, watched the birds and looked at the clouds to find land.',
  'They found Hawaii, New Zealand and many, many more islands!',
  'On one island, they carved giant stone faces called moai.',
  'Today, people sail a canoe called Hōkūleʻa the old way, all around the world!',
  'Follow the stars and sing, {name}. That’s how wayfinders find home!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Nori the narwhal. I look different from all my sea friends, because of my long, spiral tooth. But I love to sing to the waves. La la la! Let’s sail with the wayfinders!',
  'The Pacific Ocean is the biggest sea in the whole world. Its islands are like tiny dots, with lots and lots of water in between.',
  'Long ago, brave sailors called wayfinders crossed it in big voyaging canoes, with two hulls side by side and woven sails.',
  'They packed everything for a new home: coconuts, breadfruit and taro plants, plus chickens, pigs and dogs!',
  'They had no maps and no compass. They followed the stars as they rose and set, and sang songs to remember where each star would be!',
  'They felt the shape of the waves under the canoe, watched which way the birds flew, and looked for clouds that sit over islands.',
  'Over many hundreds of years, they found and settled Hawaiʻi, Aotearoa, which is New Zealand, Rapa Nui and many, many more islands!',
  'On Rapa Nui, people carved hundreds of giant stone statues with big faces, called moai.',
  'In 1976, a canoe called Hōkūleʻa sailed from Hawaiʻi to Tahiti the old way, with no maps, and showed the world the wayfinders’ skill!',
  'Follow the stars, feel the waves and sing, {name}. That’s how wayfinders find home. La la la!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Nori the narwhal. I look different from all my sea friends, because of my long, spiral tooth, and sometimes that makes me shy. But I love to sing to the waves. La la la! Today, let’s sail with the greatest sailors of the sea: the wayfinders.',
  'The Pacific Ocean is the biggest sea in the whole world, bigger than all the land on Earth put together. Its islands are like tiny dots, with thousands of miles of water in between.',
  'Thousands of years ago, brave sailors called wayfinders began to cross it in big voyaging canoes. Each one had two hulls side by side, joined by a deck, with sails woven from leaves.',
  'They packed everything for a new home: coconuts, breadfruit, bananas and taro plants to grow, plus chickens, pigs and dogs. A floating farm!',
  'They had no maps and no compass. Instead, they learned where hundreds of stars rose and set, and followed them across the sea. They sang songs and chants to remember them all!',
  'In the day, they felt the shape of the waves under the canoe, watched which way the birds flew at evening, and looked for clouds that sit still over islands, sometimes tinted green by a lagoon below.',
  'Over many hundreds of years, they found and settled almost every island in a giant triangle of ocean: Hawaiʻi, Aotearoa, which is New Zealand, and Rapa Nui, and many, many more!',
  'On Rapa Nui, also called Easter Island, people carved hundreds of giant stone statues with big faces, called moai, and set them up to watch over the villages.',
  'Later, the old ways were almost forgotten. Then, in 1976, a canoe called Hōkūleʻa sailed from Hawaiʻi to Tahiti with no maps, guided by a master wayfinder named Mau Piailug. Since then, it has even sailed around the world!',
  'Follow the stars, feel the waves, watch the birds and sing, {name}. That’s how wayfinders find home. And look! Being different is how I find my way too. La la la!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Nori the narwhal. I look different from all my sea friends, because of my long, spiral tooth, and sometimes that makes me shy. But I love to sing to the waves, and the waves never mind what I look like. La la la! Today, let’s sail with the greatest sailors of the sea: the wayfinders.',
  'The Pacific Ocean is the biggest sea in the whole world, bigger than all the land on Earth put together. Its islands are like tiny dots of green and sand, with hundreds or even thousands of miles of blue water in between.',
  'Thousands of years ago, brave sailors called wayfinders began to cross it in big voyaging canoes. Each one had two hulls side by side, joined by a wide deck with a little shelter, and sails woven from pandanus leaves. Some could carry dozens of people.',
  'They packed everything for a new home: coconuts, breadfruit, bananas, sweet potatoes and taro plants to grow, plus chickens, pigs and dogs. A floating farm, ready to start a village wherever they landed!',
  'They had no maps and no compass. Instead, they learned where hundreds of stars rose and set on the edge of the sea, and followed them like a path. They sang songs and chants to remember them all, and passed them down from grown-ups to children.',
  'In the day, they felt the shape of the swells under the canoe, watched which way certain birds flew home at evening, and looked for clouds that sit still over islands, sometimes tinted green by a lagoon below. The whole ocean was a map, if you knew how to read it.',
  'Over many hundreds of years, they found and settled almost every island in a giant triangle of ocean, with Hawaiʻi at the top, Aotearoa, which is New Zealand, in one corner, and Rapa Nui in the other, and many, many islands in between!',
  'On Rapa Nui, also called Easter Island, people carved hundreds of giant stone statues with big faces, called moai, some taller than two houses. They set them up along the shore, facing inland, to watch over the villages.',
  'Later, the old ways were almost forgotten. Then, in 1976, a canoe called Hōkūleʻa sailed from Hawaiʻi to Tahiti with no maps or instruments, guided by a master wayfinder named Mau Piailug. People cheered! Since then, Hōkūleʻa has even sailed all the way around the world.',
  'Follow the stars, feel the waves, watch the birds and sing, {name}. That’s how wayfinders find home. And look! My long tooth points the way, like a little compass. Maybe being different is how I find my way too. La la la!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Nori the narwhal. I look different from all my sea friends, because of my long, spiral tooth, and sometimes that makes me shy, especially when the dolphins giggle. But I love to sing to the waves, and the waves never mind what I look like. La la la! Today, let’s sail with the greatest sailors of the sea: the wayfinders.',
  'The Pacific Ocean is the biggest sea in the whole world, bigger than all the land on Earth put together. Its islands are like tiny dots of green and sand, with hundreds or even thousands of miles of deep blue water in between. Finding one is like finding a single grain of rice on a giant floor.',
  'Thousands of years ago, brave sailors called wayfinders began to cross it in big voyaging canoes. Each one had two hulls side by side, joined by a wide deck with a little shelter, and sails woven from pandanus leaves. Some could carry dozens of people and sail for weeks.',
  'They packed everything for a new home: coconuts, breadfruit, bananas, sweet potatoes and taro plants to grow, plus chickens, pigs and dogs. It was a floating farm, ready to start a village wherever they landed, and many of those plants still grow on the islands today.',
  'They had no maps and no compass. Instead, they learned where hundreds of stars rose and set on the edge of the sea, and followed them like a path, one star after another through the night. They sang songs and chants to remember them all, and passed them down from grown-ups to children, again and again.',
  'In the day, they felt the shape of the swells rocking the canoe, watched which way certain birds flew home to land at evening, and looked for clouds that sit still over islands, sometimes tinted green by a lagoon below. The whole ocean was a map, if you knew how to read it, and they knew.',
  'Over many hundreds of years, they found and settled almost every island in a giant triangle of ocean, with Hawaiʻi at the top, Aotearoa, which is New Zealand, in one corner, and Rapa Nui in the other, and many, many islands in between. It was one of the greatest journeys in human history.',
  'On Rapa Nui, also called Easter Island, people carved hundreds of giant stone statues with big faces, called moai, some taller than two houses and heavier than a truck. They set them up along the shore, facing inland, to watch over the villages, and many still stand there today.',
  'Later, the old ways were almost forgotten, and some people even said the islands were found by accident. Then, in 1976, a canoe called Hōkūleʻa sailed from Hawaiʻi to Tahiti with no maps or instruments, guided by a master wayfinder named Mau Piailug. It proved them wrong! Since then, Hōkūleʻa has even sailed all the way around the world.',
  'Follow the stars, feel the waves, watch the birds and sing, {name}. That’s how wayfinders find home. And look! My long tooth points the way, like a little compass needle. Maybe being different is exactly how I find my way too. La la la! Sing with me?',
];

export default {
  id: 'polynesian-wayfinders-sailing-by-the-stars',
  title: 'Polynesian Wayfinders: Sailing by the Stars',
  mood: 'daytime',
  genre: 'ancientWorlds',
  blurb:
    'Nori the narwhal loves to sing to the waves, so she sails with the Polynesian wayfinders, who crossed the biggest ocean in double canoes with no maps, following stars, songs, waves, birds and clouds to Hawaiʻi, New Zealand and Rapa Nui. {name} learns to sing the way home.',
  lesson:
    'True facts: Polynesian wayfinders crossed the Pacific in double-hulled voyaging canoes, carrying plants and animals, and navigated without instruments by stars, swells, birds and clouds, using chants to remember; they settled the Polynesian Triangle (Hawaiʻi, Aotearoa/New Zealand, Rapa Nui), where moai were carved; in 1976 Hōkūleʻa, guided by Mau Piailug, sailed Hawaiʻi to Tahiti the traditional way.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending at dusk), with a Pacific palette: ocean turquoise, deep sea blue, palm green, sand gold, sunset coral and starry indigo, with a little wave-and-star border. Nori is a soft speckled grey narwhal with a long spiral tooth that glows faintly when she sings; she narrates from the waves at the edge of each page, music notes bubbling up. The pages show the wayfinders: the huge Pacific with tiny islands, a double-hulled voyaging canoe with woven sails, coconuts, taro, chickens and dogs on deck, wayfinders reading rising stars and singing, swells, homing birds and a green-tinted cloud over a lagoon, new islands of Hawaiʻi, Aotearoa and Rapa Nui, the moai on Rapa Nui, and the canoe Hōkūleʻa at sea. Peaceful.',
  scenes: [
    'Nori the narwhal singing to the waves, music notes bubbling up, her spiral tooth glowing; the child listening from a rock.',
    'The huge blue Pacific Ocean seen from high above, with tiny green islands scattered far apart.',
    'A big double-hulled voyaging canoe with woven sails sailing across the open sea, Nori swimming alongside.',
    'The canoe deck packed with coconuts, taro plants, breadfruit, chickens and a dog; the child holding a coconut.',
    'Wayfinders on the canoe at night, pointing to stars rising over the sea and singing; the child pointing too.',
    'A wayfinder feeling the waves with a hand, a bird flying toward the horizon, and a green-tinted cloud over a lagoon.',
    'The canoe arriving at a new green island with a sandy beach, people jumping out with joy.',
    'Giant moai stone statues with big faces standing along the shore of Rapa Nui.',
    'The canoe Hōkūleʻa sailing proudly with crowds waving from the shore.',
    'Nori and the child sailing under a starry dusk sky, singing, Nori’s glowing tooth pointing the way home.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'There’s room for one more thing on the canoe! What should {name} pack: a coconut plant, or a little chicken?',
      options: [
        {
          icon: '🥥',
          label: 'A coconut plant',
          line: '{name} packs a little coconut plant. One day it will be a tall palm!',
        },
        {
          icon: '🐔',
          label: 'A chicken',
          line: '{name} packs a little chicken. Cluck, cluck! It settles in for the trip.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'Which clue should {name} follow to find land: the bird flying home, or the green cloud?',
      options: [
        {
          icon: '🐦',
          label: 'The bird',
          line: '“Follow the bird!” says {name}. The canoe turns, and Nori sings the way.',
        },
        {
          icon: '☁️',
          label: 'The green cloud',
          line: '“Follow the green cloud!” says {name}. The canoe turns, and Nori sings the way.',
        },
      ],
    },
  ],
  voice: 'sing-along',
  touches: ['talks-to-reader', 'dance-break', 'you-can-be'],
} satisfies StarterStory;
