import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Dino Cliffs!',
  'Dig, dig, dig.',
  'A big tooth!',
  'A giant footprint!',
  'Brush, brush. Bones!',
  'A long leg bone.',
  'Build the dinosaur!',
  'No tail tip.',
  '{name} looks, looks.',
  'Lumi’s stick!',
  'Click! Hooray!',
  'Fetch? No, Lumi!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} goes on a fossil hunt.',
  'The biggest dinosaur ever is buried here!',
  '{name} digs up a tooth as big as a banana.',
  'Dream sits in a giant stone footprint.',
  'They brush off a neck bone and ribs.',
  'They find a leg bone as long as a canoe.',
  'At the museum, they build the dinosaur.',
  'But the very tip of the tail is missing.',
  'They search the cliffs. Nothing!',
  '{name} looks at Lumi’s stick. It’s the bone!',
  'Click! The dinosaur is finished!',
  'Now Lumi wants to play fetch with it!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name}, Lumi and Dream go to Dino Cliffs with Professor Pebble the tortoise, carrying brushes and spades.',
  '“The biggest dinosaur ever is buried here,” says Professor Pebble. “Let’s find it!” Lumi picks up a long stick to dig with.',
  'Dig, dig, dig. {name} finds a dinosaur tooth as big as a banana!',
  'Dream finds a giant footprint in the rock. Dream sits inside it, ears and all!',
  'Brush, brush, brush. They uncover a long neck bone, and ribs like a giant xylophone.',
  'Then they find a leg bone as long as a canoe! It takes all of them to lift it.',
  'At the museum, they build the dinosaur bone by bone. It’s as tall as a house!',
  'But something is wrong. The very tip of the tail is missing!',
  'They search the cliffs again, under every rock. There’s no tail bone anywhere.',
  'Then {name} looks at Lumi’s stick. It isn’t a stick at all. It’s the tail bone!',
  'Click! It fits perfectly. Everyone cheers. They name it the {name}-o-saurus!',
  'Now, every time they visit, Lumi tries to borrow the tail bone to play fetch.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny arrive at Dino Cliffs with Professor Pebble the tortoise, carrying hats, brushes, spades and a big picnic.',
  '“Somewhere here,” says Professor Pebble, “are the bones of the biggest dinosaur ever found!” Lumi picks up a long, knobbly stick to dig with, and off they go.',
  'Dig, dig, dig. Scrape, scrape. {name} finds something pointy and shiny poking out of the dirt. It’s a dinosaur tooth, as big as a banana!',
  'Then Dream hops into a big, round dip in the rock and sits down. It’s a giant dinosaur footprint! Dream fits inside it, ears and all.',
  'Brush, brush, brush. Very carefully, they uncover a long, curved neck bone. Then a row of ribs, like a giant’s xylophone. Ding, dong, ding!',
  'Then they find a leg bone as long as a canoe. It takes all of them, and Professor Pebble too, to heave it onto the cart. Heave! Ho!',
  'They wheel all the bones to the museum. Bone by bone, they build the dinosaur. Up goes the neck, out goes the tail. It’s as tall as a house!',
  'But something is wrong. They stand back and look. The very tip of the tail is missing! The dinosaur looks a bit like it’s forgotten something.',
  'They hurry back to Dino Cliffs and search everywhere: under every rock, behind every bush and in every hole. But there’s no tail bone anywhere.',
  'Then {name} looks at Lumi, who has been carrying that knobbly stick around all day. It isn’t a stick at all. It’s the missing tail bone!',
  'Click! It fits perfectly on the end of the tail. The dinosaur is finished! Everyone cheers, and the museum names it the {name}-o-saurus!',
  'Now, every time they visit the museum, Lumi looks up at the {name}-o-saurus and tries to borrow the tail bone to play fetch. The answer is always no.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny arrive at Dino Cliffs with Professor Pebble the tortoise, carrying sun hats, brushes, spades, buckets and a very big picnic.',
  '“Somewhere here,” says Professor Pebble, tapping the rock, “are the bones of the biggest dinosaur ever found!” Lumi picks up a long, knobbly stick to dig with, and off they go.',
  'Dig, dig, dig. Scrape, scrape, scrape. {name} spots something pointy and shiny poking out of the dirt. It’s a dinosaur tooth, as big as a banana and millions of years old!',
  'Then Dream hops into a big, round dip in the rock and sits down for a rest. It’s a giant dinosaur footprint! Dream fits inside it, ears and all, with room to spare.',
  'Brush, brush, brush. Very slowly and carefully, they uncover a long, curved neck bone. Then a row of ribs, like the keys of a giant’s xylophone. Ding, dong, ding!',
  'Then they find a leg bone as long as a canoe. It takes all of them, and Professor Pebble too, to heave it onto the cart. Heave! Ho! Heave! Ho!',
  'They wheel all the bones to the museum. Bone by bone, they build the dinosaur, checking the plans. Up goes the long neck, out goes the long tail. It’s as tall as a house!',
  'But something isn’t right. They stand back and look. The very tip of the tail is missing! The dinosaur looks a bit as if it has forgotten something important.',
  'They hurry back to Dino Cliffs and search absolutely everywhere: under every rock, behind every bush and down every hole. But there’s no tail bone anywhere at all.',
  'Then {name} looks at Lumi, who has been carrying that knobbly stick around all day long. {name} looks closer. It isn’t a stick at all. It’s the missing tail bone!',
  'Click! It fits perfectly on the very end of the tail. The dinosaur is finished at last! Everyone cheers, and the museum names it the {name}-o-saurus!',
  'Now, every time they visit the museum, Lumi gazes up at the {name}-o-saurus and politely asks to borrow the tail bone to play fetch. The answer is always no.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny arrive at the tall, stripy Dino Cliffs in the morning sun, with Professor Pebble the tortoise. They’re carrying sun hats, brushes, spades, buckets and a very big picnic.',
  '“Somewhere in these cliffs,” says Professor Pebble, tapping the rock with his walking stick, “are the bones of the biggest dinosaur ever found!” Lumi picks up a long, knobbly stick to dig with, and off they go.',
  'Dig, dig, dig. Scrape, scrape, scrape. After a while, {name} spots something pointy and shiny poking out of the dusty dirt. It’s a dinosaur tooth, as big as a banana and millions of years old!',
  'Then Dream hops into a big, round dip in the rock and plops down for a rest. Professor Pebble gasps. It’s a giant dinosaur footprint! Dream fits inside it, ears and all, with plenty of room to spare.',
  'Brush, brush, brush. Very slowly and carefully, the way real fossil hunters do, they uncover a long, curved neck bone. Then a whole row of ribs, like the keys of a giant’s xylophone. Lumi taps them. Ding, dong, ding!',
  'Then they find a leg bone as long as a canoe. It takes all of them pushing, and Professor Pebble pulling, to heave it up onto the cart. Heave! Ho! Heave! Ho! Phew.',
  'They wheel all the bones to the museum in town. Bone by bone, they build the dinosaur, carefully following the plans. Up goes the long neck, out goes the long tail. It’s as tall as a house!',
  'But something isn’t quite right. They stand back and look, heads tilted. The very tip of the tail is missing! The great dinosaur looks a bit as if it has forgotten something important.',
  'They hurry back to Dino Cliffs and search absolutely everywhere: under every rock, behind every bush, down every hole and even inside the picnic basket. But there’s no tail bone anywhere at all.',
  'Then {name} looks over at Lumi, who has been carrying that knobbly stick around all day long, digging with it, waving it and chewing it a little. {name} looks closer. It isn’t a stick at all. It’s the missing tail bone!',
  'Click! It fits perfectly on the very end of the tail. The dinosaur is complete at last! Everyone in the museum cheers, and Professor Pebble announces that it will be called the {name}-o-saurus!',
  'Now, every single time they visit the museum, Lumi gazes up at the {name}-o-saurus and very politely asks the guard if the tail bone can be borrowed for a quick game of fetch. The answer is always no.',
];

export default {
  id: 'great-dinosaur-fossil-hunt',
  title: 'The Great Dinosaur Fossil Hunt',
  mood: 'daytime',
  genre: 'adventure',
  blurb:
    'At Dino Cliffs, Professor Pebble the tortoise says the biggest dinosaur ever found is buried somewhere close. Grab a brush and a spade: there are teeth, footprints and giant bones to dig up!',
  lesson:
    'Patience and careful looking pay off, and sometimes what you need is right under your nose.',
  artStyle:
    'Sunny, exciting fossil-hunt picture-book art in warm watercolor and ink with exaggerated scale: tall stripy cliffs, a wise old tortoise professor with a walking stick and sun hat, kids’ brushes and spades, a dinosaur tooth as big as a banana, a bunny sitting inside a giant stone footprint, ribs like a giant xylophone, a leg bone as long as a canoe on a cart, a huge dinosaur skeleton as tall as a house in a grand museum hall, a fox carrying a knobbly “stick” that is really a tail bone. Sandy gold, terracotta, sky blue and bone cream. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Adventurous, funny and clear.',
  scenes: [
    'The child, Lumi the orange fox, Dream the white bunny and Professor Pebble the tortoise arriving at tall stripy cliffs.',
    'Professor Pebble tapping the rock; Lumi picking up a long knobbly stick.',
    'The child uncovering a dinosaur tooth as big as a banana.',
    'Dream sitting inside a giant dinosaur footprint in the rock.',
    'The friends brushing off a curved neck bone and ribs like a giant xylophone.',
    'Everyone heaving a canoe-sized leg bone onto a cart.',
    'A huge dinosaur skeleton being built in a grand museum hall, as tall as a house.',
    'The skeleton with the tip of its tail missing; the friends tilting their heads.',
    'The friends searching the cliffs under rocks and behind bushes.',
    'The child realizing Lumi’s knobbly stick is really the missing tail bone.',
    'The tail bone clicking into place; a cheering crowd; a sign reading “-o-saurus.”',
    'Lumi gazing up at the dinosaur, hoping to borrow the tail bone for fetch.',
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
      ask: 'Where should {name} start digging: at the bottom of the cliff, or by a big rock?',
      options: [
        {
          icon: '⛏️',
          label: 'The bottom',
          line: '{name} starts digging at the bottom of the cliff, where the dirt is soft and dusty.',
        },
        {
          icon: '🧗',
          label: 'By a big rock',
          line: '{name} sets up a digging spot by a big rock, with a great view of the whole cliff.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What sound should {name} make for the dinosaur: a giant ROAR, or a tiny squeak?',
      options: [
        {
          icon: '🦖',
          label: 'A giant ROAR',
          line: '“ROAAAR!” goes {name}, loud enough to echo around the whole museum.',
        },
        {
          icon: '🐭',
          label: 'A tiny squeak',
          line: '“Squeak!” goes {name}, in a teeny voice. Everyone giggles. What a funny dinosaur!',
        },
      ],
    },
  ],
} satisfies StarterStory;
