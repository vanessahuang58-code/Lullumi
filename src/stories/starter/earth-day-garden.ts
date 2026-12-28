import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Grey and messy.',
  'A little flower!',
  'Pick up, pick up.',
  'Friends help!',
  'Dig! Hello, worm!',
  'Seeds in.',
  'Water, water.',
  'Sun. Rain. Sprout!',
  'Flowers! Buzz!',
  'Butterflies!',
  'Everyone welcome.',
  'Happy Earth Day, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Earth Day. {name}, Lumi and Dream see a place full of trash. A bee is looking for flowers. But there are none.',
  'Then {name} sees one tiny flower in a crack. “If one flower can grow here, more can grow too!”',
  'So they pick up all the trash and put it in bins.',
  'The neighbors see them. They come to help too!',
  'They dig in the dirt. Up pops a worm! “I’m Wiggles! I’ll help make the dirt soft.”',
  'They plant seeds in the soft dirt. Pat, pat, pat.',
  'Seeds need water to grow. So they water them every day.',
  'The sun shines. The rain falls. Then, one day, little green plants pop up!',
  'The plants grow and grow. Now there are flowers! The bee comes back with her friends. Buzz!',
  'Butterflies and birds come too.',
  'They make a big sign for the garden. It says, “Everyone Welcome!”',
  'And the first tiny flower is still there! Happy Earth Day, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Earth Day, {name}, Lumi and Dream pass an empty lot. It’s grey and full of litter. A bee buzzes about, looking for flowers.',
  'Then {name} spots a tiny dandelion growing in a crack. “If one flower can grow here, more can!”',
  'They put on gloves and pick up every can, bottle and wrapper, sorting them into recycling bins.',
  'The neighbors see them and come to help. The baker brings a rake. A girl brings a shovel.',
  'They dig the soil. Up pops Wiggles the worm. “Thank you! I’ll help make the soil soft.”',
  'They plant seeds in neat rows: sunflowers, carrots and wildflowers. Pat, pat, pat.',
  'They water the seeds every day, from a rain barrel made from an old bucket.',
  'The sun shines. The rain falls. And one morning, little green shoots poke up!',
  'Weeks later, the lot is full of flowers. The bee comes back, with all her friends. Buzz!',
  'Butterflies flutter. Birds sing. Children play. The baker brings lemonade for everyone.',
  'They paint a big sign: “Earth Day Garden. Everyone Welcome!”',
  'And the very first dandelion is still there, in its crack, smiling. Happy Earth Day, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Earth Day. {name}, Lumi the fox and Dream the bunny walk past the empty lot on the corner. It’s grey and dusty and full of litter. A lonely bee buzzes about, looking for flowers.',
  'Then {name} spots something small. In a crack in the ground, one tiny yellow dandelion is growing all by itself. “Look!” says {name}. “If one flower can grow here, more can!”',
  'So they put on gloves and pick up every can, bottle, wrapper and bag, and sort them carefully into the recycling bins: paper here, plastic there, cans over there.',
  'The neighbors see what they’re doing and come out to help. The baker brings a rake. A girl from down the street brings a shovel. An old man brings a wheelbarrow.',
  'Together they dig the hard, dusty soil, loosening it up. Up pops a wriggly pink worm. “I’m Wiggles,” he says. “Thank you! I’ll help make the soil soft and rich.”',
  'Then they plant seeds in neat rows: tall sunflowers, crunchy carrots, and wildflowers of every color. They pat the soil down gently on top. Pat, pat, pat.',
  'Every day, they water the seeds from a rain barrel that they made from an old bucket. It catches the rain, so they never waste a drop.',
  'The sun shines warmly. The rain falls gently. And then one morning, tiny green shoots poke up out of the soil, all along the rows. “They’re growing!”',
  'Weeks later, the grey lot is full of flowers: sunflowers taller than Grandpa, red poppies and blue cornflowers. And the bee comes back, with all of her friends. Buzz, buzz!',
  'Butterflies flutter from flower to flower. Birds sing in the sunflowers. Children play on the path. And the baker brings a big jug of lemonade for everyone.',
  'Together, they paint a big wooden sign for the gate, with flowers all around the edges. It says: “Earth Day Garden. Everyone Welcome!”',
  'And the very first dandelion is still there, growing proudly in its crack, right by the gate, as if it’s saying hello to everyone. Happy Earth Day, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Earth Day. {name}, Lumi the fox and Dream the bunny walk past the empty lot on the corner of the street. It’s grey and dusty and full of litter. A lonely bee buzzes round and round, looking for flowers, but there aren’t any.',
  'Then {name} spots something very small. In a crack in the hard ground, one tiny yellow dandelion is growing all by itself, reaching for the sun. “Look!” says {name}. “If one flower can grow here, more can!”',
  'So they put on their gloves and pick up every can, bottle, wrapper and bag, and sort them carefully into the recycling bins: paper in this one, plastic in that one, cans over there.',
  'The neighbors see what they’re doing and come out to help. The baker brings a rake. A girl from down the street brings a shovel. An old man with a cap brings a squeaky wheelbarrow.',
  'Together they dig the hard, dusty soil, loosening it up. Up pops a wriggly pink worm, blinking in the light. “I’m Wiggles,” he says. “Thank you! I’ll help make the soil soft and rich for you.”',
  'Then they plant seeds in long, neat rows: tall sunflowers, crunchy carrots, and wildflowers of every color you can imagine. They pat the soil down gently on top of each one. Pat, pat, pat.',
  'Every day, they water the seeds from a rain barrel that they made out of an old bucket and a pipe. It catches the rain from the roof, so they never waste a single drop.',
  'The sun shines warmly. The rain falls gently. They wait, and wait. And then one morning, tiny green shoots poke up out of the soil, all along the rows. “They’re growing!” cheers {name}.',
  'Weeks later, the grey lot is bursting with flowers: sunflowers taller than Grandpa, red poppies and blue cornflowers. And the bee comes back, bringing all of her friends with her. Buzz, buzz, buzz!',
  'Butterflies flutter from flower to flower. Birds sing from the tops of the sunflowers. Children play hopscotch on the path. And the baker brings out a big, cold jug of lemonade for everyone.',
  'Together, they paint a big wooden sign for the gate, with flowers and bees all around the edges. In bright letters, it says: “Earth Day Garden. Everyone Welcome!”',
  'And the very first dandelion is still there, growing proudly in its crack, right by the gate, as if it’s saying hello to everybody who comes in. Happy Earth Day, {name}!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s Earth Day. {name}, Lumi the fox and Dream the bunny walk past the empty lot on the corner of the street, the one that everybody hurries past. It’s grey and dusty and full of litter. A lonely bee buzzes round and round, looking for flowers, but there isn’t a single one.',
  'Then {name} stops and spots something very small. In a crack in the hard, dry ground, one tiny yellow dandelion is growing all by itself, reaching bravely toward the sun. “Look!” says {name}. “If one flower can grow here, then more can!”',
  'So they pull on their gloves and pick up every can, bottle, wrapper and plastic bag they can find, and sort them all carefully into the recycling bins: paper in this one, plastic in that one, cans over there, so they can be made into something new.',
  'The neighbors peep out of their windows, see what they’re doing and come out to help. The baker brings a rake. A girl from down the street brings a shovel. And an old man in a flat cap brings a squeaky, rusty wheelbarrow.',
  'Together they dig the hard, dusty soil, turning it over and loosening it up. Up pops a wriggly pink worm, blinking in the bright light. “I’m Wiggles,” he says. “Thank you so much! My family and I will help make the soil soft and rich for you.”',
  'Then they plant seeds in long, neat rows: tall sunflowers, crunchy carrots, sweet peas and wildflowers of every color you can imagine. They pat the soil down gently on top of each one and whisper, “Grow, little seed.” Pat, pat, pat.',
  'Every day, they water the seeds from a rain barrel that they made out of an old bucket and a drainpipe. It catches the rain as it runs off the roof, so that they never waste a single precious drop of water.',
  'The sun shines warmly. The rain falls gently. They wait, and wait, and wait some more, which is the hardest part of gardening. And then one morning, tiny green shoots poke up out of the soil, all along the rows. “They’re growing!” cheers {name}.',
  'Weeks later, the grey lot is bursting with life and color: sunflowers taller than Grandpa, red poppies and blue cornflowers nodding in the breeze. And the bee comes back, bringing all of her friends and relations with her. Buzz, buzz, buzz!',
  'Butterflies flutter from flower to flower. Birds sing from the tops of the sunflowers. Children play hopscotch on the new path. And the baker brings out a big, cold jug of lemonade, with slices of lemon floating on top, for everyone.',
  'Together, they paint a big wooden sign for the gate, with flowers and bees and a wriggly worm all around the edges. In bright, cheerful letters, it says: “Earth Day Garden. Everyone Welcome!”',
  'And the very first dandelion is still there, growing proudly in its crack, right by the gate, as if it’s saying hello to everybody who comes in. Because one small thing can start something wonderful. Happy Earth Day, {name}!',
];

export default {
  id: 'earth-day-garden',
  title: 'The Earth Day Garden',
  mood: 'daytime',
  genre: 'seasons',
  blurb:
    'For Earth Day. The empty lot on the corner is grey, dusty and full of litter, and a lonely bee can’t find a single flower. Then you spot one tiny dandelion growing in a crack.',
  lesson:
    'Caring for the Earth starts small. One flower, one helper, can grow into something wonderful.',
  artStyle:
    'Hopeful, bright Earth Day picture-book art in fresh watercolor and colored pencil with a clear before-and-after: a grey, dusty empty lot full of litter, a lonely bee, a single yellow dandelion in a crack, gloved hands sorting recycling into colorful bins, neighbors with a rake, a shovel and a squeaky wheelbarrow, a friendly pink worm named Wiggles, seeds planted in neat rows, a homemade rain barrel, green shoots, then a bursting garden of tall sunflowers, poppies and cornflowers with bees, butterflies and birds, a painted welcome sign. Dusty grey turning to leaf green, sunflower yellow, poppy red and sky blue. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Warm, inspiring and joyful.',
  scenes: [
    'A grey, dusty empty lot full of litter; a lonely bee searching; the child, Lumi the orange fox and Dream the white bunny passing by.',
    'Close-up of one tiny yellow dandelion growing in a crack; the child pointing.',
    'The friends in gloves picking up litter and sorting it into recycling bins.',
    'Neighbors arriving with a rake, a shovel and a squeaky wheelbarrow.',
    'Digging the soil; Wiggles the pink worm popping up to say hello.',
    'Planting seeds in neat rows and patting the soil down.',
    'Watering from a homemade rain barrel made from an old bucket.',
    'Tiny green shoots poking up along the rows after sun and rain.',
    'The lot bursting with sunflowers, poppies and cornflowers; the bee returning with friends.',
    'Butterflies, birds, children playing hopscotch, the baker bringing lemonade.',
    'Painting a wooden sign: “Earth Day Garden. Everyone Welcome!”',
    'The first dandelion still growing proudly by the garden gate.',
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
      ask: 'What should {name} wear to clean up: big yellow gloves, or green gloves with frogs on them?',
      options: [
        {
          icon: '🧤',
          label: 'Big yellow gloves',
          line: '{name} pulls on big yellow gloves, ready for work.',
        },
        {
          icon: '🐸',
          label: 'Froggy gloves',
          line: '{name} pulls on green gloves with little frogs on them, ready for work.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} make to keep hungry beaks off the seeds: a scarecrow, or a jingly wind chime?',
      options: [
        {
          icon: '👒',
          label: 'A scarecrow',
          line: '{name} makes a friendly scarecrow from old clothes and a straw hat.',
        },
        {
          icon: '🎐',
          label: 'A wind chime',
          line: '{name} makes a jingly wind chime from old spoons and bottle caps.',
        },
      ],
    },
  ],
} satisfies StarterStory;
