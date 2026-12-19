import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about Vincent van Gogh, guided by Nova the cat, who
// needs her own space and quiet before she can be with others: Vincent was
// born in the Netherlands in 1853, loved nature and long walks, and decided
// to become an artist at about 27; he practised drawing farmers and workers,
// first in dark browns; in France he found bright colours; he used thick
// paint you can see in ridges and swirling brushstrokes; he painted a series
// of sunflower paintings to decorate a room for a friend; he wrote hundreds
// of letters to his brother Theo, often with little sketches, and Theo
// helped him; in 1889 he painted The Starry Night from the view from his
// window before sunrise, adding a village from his imagination; he made
// around 900 paintings in about ten years but sold hardly any; today his
// paintings are loved all over the world, and The Starry Night is at the
// Museum of Modern Art in New York.
//
// Facts checked against: Van Gogh Museum, Amsterdam ("Vincent's life,"
// "Sunflowers," "The letters"); Museum of Modern Art, "The Starry Night";
// Britannica, "Vincent van Gogh." His illness and death are left out for
// young readers.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Mew. Hi, {name}. I’m Nova. Shh.',
  'Vincent loved walks!',
  'Draw, draw, draw!',
  'Bright colours! Yellow! Blue!',
  'Thick paint! Swirl!',
  'Sunflowers! So many!',
  'Letters to his brother!',
  'Swirly stars! Big moon!',
  'Everyone loves them now!',
  'My starry night, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Mew. Hi, {name}. I’m Nova the cat. I like quiet. Let’s meet a painter who loved quiet fields: Vincent van Gogh!',
  'Vincent lived long ago in the Netherlands. He loved nature and long walks.',
  'When he was grown up, he decided to be an artist. He drew and drew to get better.',
  'Then he moved to France and found bright colours: sunny yellow and deep blue!',
  'He painted with thick, thick paint. You can see every swirly brushstroke!',
  'He painted big, bright sunflowers to make a room happy for a friend.',
  'He wrote lots of letters to his brother Theo, with little drawings inside.',
  'One night, he painted a sky full of swirly stars and a glowing moon: The Starry Night!',
  'Back then, hardly anyone bought his paintings. Now people all over the world love them!',
  'I’m painting my own starry night, in my own quiet way. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Mew. Hi, {name}. I’m Nova the cat. Busy, noisy places make my fur prickle, so I need my own quiet space sometimes. Let’s meet a painter who loved quiet fields and big skies: Vincent van Gogh!',
  'Vincent was born long ago, in 1853, in the Netherlands. He loved nature. He went on long walks and looked closely at birds’ nests, flowers and farmers working.',
  'When he was a grown-up, Vincent decided to become an artist. He wasn’t very good at first! So he drew and drew, every day, to get better. His first paintings were dark brown.',
  'Then Vincent moved to France, where the sunshine was bright. He started using bright colours: sunny yellow, deep blue, fresh green and orange!',
  'Vincent painted with thick, thick paint. You can see the ridges and swirls of every brushstroke, like icing on a cake!',
  'Vincent painted big, bright sunflowers in a vase, again and again. He wanted to make a room happy for a friend who was coming to visit.',
  'Vincent wrote hundreds of letters to his brother Theo. He often drew little sketches inside, to show what he was painting. Theo helped him and believed in him.',
  'In 1889, Vincent looked out of his window before sunrise. He painted a sky full of swirly stars, a glowing moon, a tall dark tree and a sleepy village. It’s called The Starry Night!',
  'Vincent made hundreds of paintings, but back then, hardly anyone bought them. Now people all over the world love them and visit them in museums.',
  'I’m painting my own starry night, swirl by swirl, in my own quiet way. Vincent showed that you can do things your own way. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Mew. Hi, {name}. I’m Nova the cat. Busy, noisy places make my fur prickle, so I need my own quiet space sometimes. Please ask before you pat me! Today, let’s meet a painter who loved quiet fields, sunshine and big night skies: Vincent van Gogh!',
  'Vincent was born long ago, in 1853, in a little village in the Netherlands. As a boy, he loved nature. He went on long walks on his own, collecting beetles and looking closely at birds’ nests, flowers and farmers working in the fields.',
  'When he was about twenty-seven, Vincent decided to become an artist. He wasn’t very good at first! So he drew and drew, every single day, to get better. He drew farmers, weavers and their families, and his first paintings were in dark browns and greens.',
  'Then Vincent moved to France, first to Paris and then to the sunny south. He saw paintings by new artists and started using bright colours: sunny yellow, deep blue, fresh green and orange, sometimes right next to each other to make them glow!',
  'Vincent painted with thick, thick paint, straight from the tube sometimes. You can see the ridges and swirls of every brushstroke, like icing on a cake. His trees, skies and fields look like they’re moving!',
  'Vincent painted big, bright sunflowers in a vase, again and again. He wanted to decorate a room to make it happy for his friend Paul, another painter who was coming to visit. Yellow was his favourite colour.',
  'Vincent wrote hundreds of letters to his brother Theo. He often drew little sketches inside, to show Theo what he was painting. Theo sent him money for paint, and most of all, he believed in him.',
  'In 1889, Vincent looked out of his window before sunrise. He painted a sky full of swirly stars, a glowing moon, a tall, dark cypress tree and a sleepy village, which he partly imagined. It’s called The Starry Night!',
  'Vincent made about nine hundred paintings in just ten years, but back then, hardly anyone bought them. Today, people all over the world love them. The Starry Night hangs in a museum in New York, and crowds come to see it every day.',
  'I’m painting my own starry night, swirl by swirl, in my own quiet way. Vincent showed that you can see the world your own way, even if others don’t understand yet. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Mew. Hi, {name}. I’m Nova the cat. Busy, noisy places make my fur prickle, so I need my own quiet space sometimes, and then I can be a good friend again. Please ask before you pat me! Today, let’s meet a painter who loved quiet fields, sunshine and big night skies: Vincent van Gogh!',
  'Vincent was born long ago, in 1853, in a little village in the Netherlands. As a boy, he loved nature. He went on long walks on his own, collecting beetles and looking closely at birds’ nests, wildflowers and farmers working in the fields.',
  'When he was about twenty-seven, after trying lots of other jobs, Vincent decided to become an artist. He wasn’t very good at first! So he drew and drew, every single day, to get better. He drew farmers, weavers and their families, and his first paintings were in dark browns and greens.',
  'Then Vincent moved to France, first to Paris and then to the sunny south, to a town called Arles. He saw paintings by new artists and started using bright colours: sunny yellow, deep blue, fresh green and orange, often right next to each other to make them glow!',
  'Vincent painted with thick, thick paint, sometimes squeezed straight from the tube. You can see the ridges and swirls of every brushstroke, like icing on a cake. He painted fast, and his trees, skies and wheat fields look like they’re moving in the wind!',
  'Vincent painted big, bright sunflowers in a vase, again and again. He wanted to decorate a room to make it happy for his friend Paul Gauguin, another painter who was coming to stay. Yellow was his favourite colour. To him, it meant sunshine and friendship.',
  'Vincent wrote hundreds of letters to his brother Theo, and many of them still exist. He often drew little sketches inside, to show Theo what he was painting. Theo sent him money for paint and canvas, and most of all, he believed in him.',
  'In 1889, Vincent looked out of his window just before sunrise. He painted a sky full of swirling stars, a glowing crescent moon, a tall, dark cypress tree like a flame, and a sleepy village with a church, which he partly imagined. It’s called The Starry Night!',
  'Vincent made about nine hundred paintings in just ten years, but back then, hardly anyone bought them. Today, people all over the world love them. The Starry Night hangs in a museum in New York, and there’s a whole museum of his work in Amsterdam.',
  'I’m painting my own starry night, swirl by swirl, in my own quiet corner. Vincent showed that you can see the world your own way, even if others don’t understand it yet. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Mew. Hi, {name}. I’m Nova the cat. Busy, noisy places make my fur prickle, so I need my own quiet space sometimes, and then I can be a good friend again. Please ask before you pat me! Today, let’s meet a painter who loved quiet fields, sunshine and big night skies, and who saw the world in his own way: Vincent van Gogh!',
  'Vincent was born long ago, in 1853, in a little village in the Netherlands. As a boy, he loved nature. He went on long walks on his own, collecting beetles and looking closely at birds’ nests, wildflowers and farmers working in the fields. He was quiet and thoughtful, and he read lots of books.',
  'When he was about twenty-seven, after trying jobs in an art shop, a school and a bookshop, Vincent decided to become an artist. He wasn’t very good at first! So he taught himself, drawing every single day to get better. He drew farmers, weavers and their families, and his first paintings were in dark browns and greens.',
  'Then Vincent moved to France, first to Paris and then to the sunny south, to a town called Arles. He saw paintings by new artists called the Impressionists and started using bright colours: sunny yellow, deep blue, fresh green and orange, often right next to each other, so each one makes the other glow!',
  'Vincent painted with thick, thick paint, sometimes squeezed straight from the tube. This is called impasto. You can see the ridges and swirls of every brushstroke, like icing on a cake. He painted fast, and his trees, skies and wheat fields look like they’re moving in the wind!',
  'Vincent painted big, bright sunflowers in a vase, again and again. He wanted to decorate a room to make it happy for his friend Paul Gauguin, another painter who was coming to stay in his little yellow house. Yellow was his favourite colour. To him, it meant sunshine and friendship.',
  'Vincent wrote hundreds of letters to his brother Theo, and many of them still exist, so we know what he was thinking. He often drew little sketches inside, to show Theo what he was painting. Theo sent him money for paint and canvas, and most of all, he believed in him when almost nobody else did.',
  'In 1889, Vincent looked out of his window just before sunrise. He painted a sky full of swirling stars, a glowing crescent moon, the morning star, a tall, dark cypress tree like a flame, and a sleepy village with a church spire, which he partly imagined. It’s called The Starry Night!',
  'Vincent made about nine hundred paintings in just ten years, but back then, hardly anyone bought them. Today, people all over the world love them, and they’re some of the most famous paintings ever made. The Starry Night hangs in a museum in New York, and there’s a whole museum of his work in Amsterdam.',
  'I’m painting my own starry night, swirl by swirl, in my own quiet corner. Vincent showed that you can see the world your own way, even if others don’t understand it yet, and that someone believing in you matters a lot. Goodnight, {name}.',
];

export default {
  id: 'van-gogh-and-the-starry-night',
  title: 'Van Gogh and the Starry Night',
  mood: 'daytime',
  genre: 'learnArtists',
  blurb:
    'Nova the cat needs her own quiet space, so she and {name} meet a painter who loved quiet fields and big skies: Vincent van Gogh, who practised every day, found bright colours in sunny France, painted sunflowers for a friend, wrote to his brother Theo and swirled the stars in The Starry Night.',
  lesson:
    'True facts: Vincent van Gogh was born in the Netherlands in 1853, loved nature and became an artist at about 27; he taught himself by drawing every day, starting with dark paintings of farmers and weavers; in Paris and Arles he took up bright colours; he used thick paint (impasto) and swirling brushstrokes; he painted a series of sunflowers to decorate a room for Paul Gauguin; he wrote hundreds of letters to his brother Theo, often with sketches, and Theo supported him; in 1889 he painted The Starry Night from his window before sunrise, partly imagining the village; he made about 900 paintings in ten years but sold hardly any; The Starry Night is at the Museum of Modern Art in New York and the Van Gogh Museum is in Amsterdam.',
  artStyle:
    'Swirling, thick-brushstroke picture-book art in watercolour and ink with a gentle nod to Van Gogh’s style (never copying his paintings exactly), in the Lullumi Storybook Galaxy look (Day mode, ending at a starry night), with a sunflower-and-night palette: sunflower yellow, cobalt blue, wheat gold, cypress green and starry white, with a little swirling-star border. Nova is a slim purple cat with a pale belly and calm green eyes, who likes to sit a little apart and watch. The pages show Nova in her quiet spot, young Vincent walking in Dutch fields, Vincent drawing farmers in dark colours, a bright sunny French town, a close-up of thick swirly paint like icing, a vase of sunflowers in a little yellow house, letters with tiny sketches, a swirly night sky over a sleepy village from a window, a calm museum visit, and Nova painting her own starry night.',
  scenes: [
    'Nova the cat sitting quietly on a windowsill a little apart, tail curled; the child waving gently from a respectful distance.',
    'Young Vincent long ago walking alone in Dutch fields, looking closely at a bird’s nest and wildflowers.',
    'Vincent at a simple table drawing farmers and weavers in dark brown, sketches piling up around him.',
    'A bright, sunny town in the south of France, Vincent with his easel, yellow and blue paint glowing.',
    'A close-up of thick, swirly paint on a canvas, ridges like icing on a cake, Nova peering at it.',
    'A vase of big, bright sunflowers in a cosy little yellow house, a guest bed ready for a friend.',
    'Letters spread on a table with tiny sketches drawn inside, addressed to his brother Theo.',
    'A swirly night sky with glowing stars, a crescent moon, a tall dark cypress tree and a sleepy village, seen from a window.',
    'A calm museum room with people quietly admiring a swirly night-sky painting; the child and Nova looking up.',
    'Nova painting her own starry night with swirly brushstrokes in her quiet corner, the child painting beside her.',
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
      ask: 'Which colour should {name} squeeze onto Vincent’s palette: sunny yellow, or deep blue?',
      options: [
        {
          icon: '🌻',
          label: 'Sunny yellow',
          line: '{name} squeezes out a big blob of sunny yellow. Vincent smiles and scoops it up, thick and swirly.',
        },
        {
          icon: '🌌',
          label: 'Deep blue',
          line: '{name} squeezes out a big blob of deep blue. Vincent smiles and scoops it up, thick and swirly.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} sketch in a letter to Theo: a sunflower, or the night sky?',
      options: [
        {
          icon: '🌻',
          label: 'A sunflower',
          line: '{name} sketches a sunflower for Theo. That night, Vincent looks out of his window at the stars.',
        },
        {
          icon: '✨',
          label: 'The night sky',
          line: '{name} sketches the night sky for Theo. That night, Vincent looks out of his window at the stars.',
        },
      ],
    },
  ],
  voice: 'tender-lyrical',
  touches: ['draw-your-way', 'slow-down', 'talks-to-reader'],
} satisfies StarterStory;
