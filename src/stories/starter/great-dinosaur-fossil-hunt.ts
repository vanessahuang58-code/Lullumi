import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Dino Cliffs!',
  'Dig, dig, dig.',
  'A big tooth!',
  'Slow, slow, slow. Look close.',
  'A giant footprint!',
  'An egg? No. A potato!',
  'Brush, brush. Bones!',
  'Rain! Cover the bones!',
  'A long leg bone.',
  'One bone. Two bones. Wrap, wrap!',
  'Build the dinosaur!',
  'No tail tip.',
  'One bone is missing!',
  '{name} looks, looks.',
  'Sit down. Think.',
  'Lumi’s stick!',
  'Click! Hooray!',
  'Fetch? No, Lumi!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, Lumi and Dream go to look for fossils. Fossils are very old bones that turned to stone.',
  '“The biggest dinosaur ever is under this ground,” says Professor Pebble the tortoise. Let’s dig! Lumi finds a long stick to dig with.',
  'Dig, dig, dig. {name} finds a dinosaur tooth. It is as big as a banana!',
  'Professor Pebble draws the tooth in his book. He looks at it very slowly. “When you look slowly, you see more,” he says.',
  'Dream finds a giant footprint in the stone. A dinosaur stepped here! It is so big that Dream can sit inside it.',
  '“I found a dinosaur egg!” shouts Lumi. Professor Pebble looks at it. No, it’s a potato from their picnic!',
  'They brush the dirt away. Brush, brush. Now they can see a long neck bone and some ribs.',
  'Oh no, it’s raining! The bones must stay dry. They cover the bones, sit in a tent and wait.',
  'The rain stops. They dig again and find a leg bone. It is as long as a boat!',
  'They wrap each bone in a blanket to keep it safe. {name} counts the bones. One, two, three…',
  'They take the bones to the museum. There they put them together, like a big puzzle, to build the dinosaur.',
  'It is almost done. But something is wrong. The dinosaur has no tip on its tail!',
  'Professor Pebble looks at his list. “One bone is missing,” he says. “It’s long and bumpy.”',
  'They go back and look for the bone. They look under every rock. Nothing!',
  'They sit down. They are tired and sad. Lumi draws a dinosaur in the dirt with the long stick.',
  '{name} looks at Lumi’s stick. It is long. It is bumpy. It isn’t a stick! It’s the missing bone!',
  'They put the bone on the tail. Click! It fits! The dinosaur is finished!',
  'Lumi still thinks it is a very good stick. Now Lumi wants to play fetch with it!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name}, Lumi and Dream go to Dino Cliffs with Professor Pebble the tortoise, carrying brushes and spades. They’re looking for fossils, old bones that turned into stone.',
  '“The biggest dinosaur ever is buried here,” says Professor Pebble. “Let’s find it!” Lumi picks up a long stick to dig with.',
  'Dig, dig, dig. {name} finds a dinosaur tooth as big as a banana!',
  'Professor Pebble draws the tooth in his book. He draws very slowly. “Slow eyes see more,” he tells {name}.',
  'Dream finds a giant footprint in the rock. Dream sits inside it, ears and all!',
  '“I found a dinosaur egg!” shouts Lumi. Professor Pebble looks closely. “That,” he says, “is a potato. From our picnic.”',
  'Brush, brush, brush. They uncover a long neck bone, and ribs like a giant xylophone.',
  'Plip, plop! Rain! “Cover the bones!” calls {name}. They all squeeze under a tent. Then they wait, and wait, and wait. Wet bones can crumble.',
  'Then they find a leg bone as long as a canoe! It takes all of them to lift it.',
  'They wrap up every bone in a blanket. “One, two, three…” counts {name}. Lumi points at them with the long stick.',
  'At the museum, they build the dinosaur bone by bone. It’s as tall as a house!',
  'But something is wrong. The very tip of the tail is missing!',
  'Professor Pebble looks at his list. “One bone is missing,” he says. “It’s long and knobbly.” “Hmm,” says Lumi, scratching with the stick.',
  'They search the cliffs again, under every rock. There’s no tail bone anywhere.',
  'They sit down, tired and sad. Lumi draws a dinosaur with the stick. {name} looks at it. It has a very good tail.',
  'Then {name} looks at Lumi’s stick. It isn’t a stick at all. It’s the tail bone! It was there all along!',
  'Click! It fits perfectly. Everyone cheers. They name it the {name}-o-saurus!',
  'Now, every time they visit, Lumi tries to borrow the tail bone to play fetch.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny arrive at Dino Cliffs with Professor Pebble the tortoise, carrying hats, brushes, spades and a big picnic.',
  '“Somewhere here,” says Professor Pebble, “are the bones of the biggest dinosaur ever found!” Lumi picks up a long, knobbly stick to dig with, and off they go.',
  'Dig, dig, dig. Scrape, scrape. {name} finds something pointy and shiny poking out of the dirt. It’s a dinosaur tooth, as big as a banana!',
  'Professor Pebble draws the tooth in his book. He draws very slowly. “This one ate leaves,” he says. “See how flat it is?” “Slow eyes see more,” he tells {name}.',
  'Then Dream hops into a big, round dip in the rock and sits down. It’s a giant dinosaur footprint! Dream fits inside it, ears and all.',
  '“I found a dinosaur egg!” shouts Lumi. It’s round and brown and covered in dirt. Professor Pebble looks closely. “That,” he says, “is a potato. From our picnic.”',
  'Brush, brush, brush. Very carefully, they uncover a long, curved neck bone. Then a row of ribs, like a giant’s xylophone. Ding, dong, ding!',
  'Plip, plop! Rain! “Cover the bones!” calls {name}. They pull a tent over them and all squeeze in. Then they wait, and wait, and wait.',
  'Then they find a leg bone as long as a canoe. It takes all of them, and Professor Pebble too, to heave it onto the cart. Heave! Ho!',
  'They wrap up every bone in a blanket. {name} writes a number on each one. “One, two, three…” Lumi points at them with the long stick.',
  'They wheel all the bones to the museum. Bone by bone, they build the dinosaur. Up goes the neck, out goes the tail. It’s as tall as a house!',
  'But something is wrong. They stand back and look. The very tip of the tail is missing! The dinosaur looks a bit like it’s forgotten something.',
  'Professor Pebble looks at his long list. “We have every bone but one,” he says. “It’s long and knobbly, about this big.” “Hmm,” says Lumi, scratching with the stick.',
  'They hurry back to Dino Cliffs and search everywhere: under every rock, behind every bush and in every hole. But there’s no tail bone anywhere.',
  'They sit down on a rock. They’re tired and sad. Lumi draws a dinosaur in the sand with the stick. {name} looks at the drawing. It has a very good tail.',
  'Then {name} looks at Lumi, who has been carrying that knobbly stick around all day. It isn’t a stick at all. It’s the missing tail bone!',
  'Click! It fits perfectly on the end of the tail. The dinosaur is finished! Everyone cheers, and the museum names it the {name}-o-saurus!',
  'Now, every time they visit the museum, Lumi looks up at the {name}-o-saurus and tries to borrow the tail bone to play fetch. The answer is always no.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny arrive at Dino Cliffs with Professor Pebble the tortoise, carrying sun hats, brushes, spades, buckets and a very big picnic.',
  '“Somewhere here,” says Professor Pebble, tapping the rock, “are the bones of the biggest dinosaur ever found!” Lumi picks up a long, knobbly stick to dig with, and off they go.',
  'Dig, dig, dig. Scrape, scrape, scrape. {name} spots something pointy and shiny poking out of the dirt. It’s a dinosaur tooth, as big as a banana and millions of years old!',
  'Professor Pebble draws the tooth in his notebook, one slow line at a time. “It’s flat on top,” he says at last. “So this dinosaur chewed leaves.” {name} would never have noticed that. “Slow eyes see more,” says the professor.',
  'Then Dream hops into a big, round dip in the rock and sits down for a rest. It’s a giant dinosaur footprint! Dream fits inside it, ears and all, with room to spare.',
  '“A dinosaur egg!” shouts Lumi. It’s round. It’s brown. It’s covered in ancient dust. Professor Pebble looks at it for a very long time. “This,” he says, “is a potato. It fell out of our picnic.”',
  'Brush, brush, brush. Very slowly and carefully, they uncover a long, curved neck bone. Then a row of ribs, like the keys of a giant’s xylophone. Ding, dong, ding!',
  'Plip. Plop. SPLOOSH! “Cover the bones!” shouts {name}. They drag a big striped tent over the digging and squeeze in underneath. They wait while it drums. They wait while it drips.',
  'Then they find a leg bone as long as a canoe. It takes all of them, and Professor Pebble too, to heave it onto the cart. Heave! Ho! Heave! Ho!',
  'At sunset, they wrap every bone in a soft blanket, as if they’re putting it to bed. {name} writes a number on each one. Lumi is very helpful, and points at them all with that long, knobbly stick.',
  'They wheel all the bones to the museum. Bone by bone, they build the dinosaur, checking the plans. Up goes the long neck, out goes the long tail. It’s as tall as a house!',
  'But something isn’t right. They stand back and look. The very tip of the tail is missing! The dinosaur looks a bit as if it has forgotten something important.',
  'Professor Pebble unrolls his list right across the floor. “Every bone is here but one,” he says at last. “It’s long and knobbly, and pointed at one end.” “I haven’t seen anything like that,” says Lumi.',
  'They hurry back to Dino Cliffs and search absolutely everywhere: under every rock, behind every bush and down every hole. But there’s no tail bone anywhere at all.',
  'They sit down on a warm rock, and nobody says much. To cheer everybody up, Lumi draws the dinosaur in the sand with the stick: the long neck, the big tummy, the tail. {name} looks at the drawing slowly. Hang on a minute.',
  'Then {name} looks at Lumi, who has been carrying that knobbly stick around all day long. {name} looks closer. It isn’t a stick at all. It’s the missing tail bone!',
  'Click! It fits perfectly on the very end of the tail. The dinosaur is finished at last! Everyone cheers, and the museum names it the {name}-o-saurus!',
  'Now, every time they visit the museum, Lumi gazes up at the {name}-o-saurus and politely asks to borrow the tail bone to play fetch. The answer is always no.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny arrive at the tall, stripy Dino Cliffs in the morning sun, with Professor Pebble the tortoise. They’re carrying sun hats, brushes, spades, buckets and a very big picnic.',
  '“Somewhere in these cliffs,” says Professor Pebble, tapping the rock with his walking stick, “are the bones of the biggest dinosaur ever found!” Lumi picks up a long, knobbly stick to dig with, and off they go.',
  'Dig, dig, dig. Scrape, scrape, scrape. After a while, {name} spots something pointy and shiny poking out of the dusty dirt. It’s a dinosaur tooth, as big as a banana and millions of years old!',
  'Professor Pebble draws the tooth in his notebook, one slow line at a time. “It’s flat on top,” he says at last. “So this dinosaur chewed leaves.” {name} would never have noticed that. “Slow eyes see more,” says the professor, who is, after all, a tortoise.',
  'Then Dream hops into a big, round dip in the rock and plops down for a rest. Professor Pebble gasps. It’s a giant dinosaur footprint! Dream fits inside it, ears and all, with plenty of room to spare.',
  '“A dinosaur egg!” shouts Lumi. It’s round. It’s brown. It’s covered in ancient dust. Professor Pebble looks at it for a very long time. “This,” he says, “is a potato. It fell out of our picnic.” “How old is it?” asks Lumi. “Tuesday.”',
  'Brush, brush, brush. Very slowly and carefully, the way real fossil hunters do, they uncover a long, curved neck bone. Then a whole row of ribs, like the keys of a giant’s xylophone. Lumi taps them. Ding, dong, ding!',
  'Plip. Plop. SPLOOSH! “Cover the bones!” shouts {name}. They drag a big striped tent over the digging and squeeze in underneath. They wait while it drums. They wait while it drips. The dinosaur has waited millions of years, so it doesn’t mind.',
  'Then they find a leg bone as long as a canoe. It takes all of them pushing, and Professor Pebble pulling, to heave it up onto the cart. Heave! Ho! Heave! Ho! Phew.',
  'At sunset, they wrap every bone in a soft blanket, as if they’re putting it to bed. {name} writes a number on each one. Lumi is very helpful, and points at them all with that long, knobbly stick. “Has everything got a number?” asks Professor Pebble.',
  'They wheel all the bones to the museum in town. Bone by bone, they build the dinosaur, carefully following the plans. Up goes the long neck, out goes the long tail. It’s as tall as a house!',
  'But something isn’t quite right. They stand back and look, heads tilted. The very tip of the tail is missing! The great dinosaur looks a bit as if it has forgotten something important.',
  'Professor Pebble unrolls his list right across the floor. “Every bone is here but one,” he says at last. “It’s long and knobbly, and pointed at one end.” “I haven’t seen anything like that,” says Lumi, scratching an ear with the stick.',
  'They hurry back to Dino Cliffs and search absolutely everywhere: under every rock, behind every bush, down every hole and even inside the picnic basket. But there’s no tail bone anywhere at all.',
  'They sit down on a warm rock, and nobody says much. To cheer everybody up, Lumi draws the dinosaur in the sand with the stick: the long neck, the big tummy, the tail. {name} looks at the drawing slowly, all the way to the very tip. Hang on a minute.',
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
    'Professor Pebble holding a magnifying glass to the huge tooth and drawing it very slowly in a notebook; the child watching, Lumi lying flat with impatience.',
    'Dream sitting inside a giant dinosaur footprint in the rock.',
    'Lumi proudly holding up a dusty round lump on a cushion of grass; Professor Pebble leaning in with the magnifying glass; the picnic basket open behind with one gap in it.',
    'The friends brushing off a curved neck bone and ribs like a giant xylophone.',
    'Rain pouring over the cliffs; the child, Lumi, Dream and Professor Pebble crowded under a big striped tent they have pulled over the bones, sitting knee to knee, a drip landing on Dream’s nose.',
    'Everyone heaving a canoe-sized leg bone onto a cart.',
    'Evening at the dig: the child, Dream and Professor Pebble wrapping bones in blankets and writing a number on each label; Lumi using the knobbly stick to point at the list.',
    'A huge dinosaur skeleton being built in a grand museum hall, as tall as a house.',
    'The skeleton with the tip of its tail missing; the friends tilting their heads.',
    'Professor Pebble at the foot of the skeleton unrolling a very long checklist; the child and Dream looking worried; Lumi scratching an ear with the knobbly stick.',
    'The friends searching the cliffs under rocks and behind bushes.',
    'The child, Dream and Lumi sitting in a tired row on a rock at sunset; Lumi drawing a dinosaur in the sand with the stick, the drawing’s tail ending right where the stick touches.',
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
      afterPage: 11,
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
