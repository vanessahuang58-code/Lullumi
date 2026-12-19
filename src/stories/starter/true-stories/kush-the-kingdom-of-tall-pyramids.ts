import type { PageTexts, StarterStory } from '../types';

// A true book about the Kingdom of Kush in ancient Nubia told by Stretch the
// giraffe, who is very tall and very shy: the Nile south of Egypt, the giant
// mud-brick Deffufa of Kerma, gold and giraffes in trade and rock art, the
// Kushite kings who also ruled Egypt, more pyramids than Egypt at Meroë, iron
// making, the powerful Kandake queens, and the Meroitic writing we can sound
// out but not yet understand.
//
// Facts checked against: Britannica, "Kush," "Kerma," "Meroe" and "Meroitic
// language"; UNESCO World Heritage, "Archaeological Sites of the Island of
// Meroe"; The Metropolitan Museum of Art, "Nubia" essays. Left out: wars.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Stretch. I’m shy.',
  'A long river! Kush!',
  'A giant mud house!',
  'Gold! And giraffes!',
  'Kush kings! Egypt too!',
  'So many pyramids!',
  'Hot fire! Iron!',
  'Tall, strong queens!',
  'Secret writing!',
  'I stand tall, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Stretch the giraffe. I’m very tall and very shy. Let’s visit the land of Kush.',
  'Long ago, the kingdom of Kush was beside the river Nile, south of Egypt.',
  'In the city of Kerma, people built a giant building out of mud bricks. It’s still there!',
  'Kush had lots of gold, and people drew giraffes on the rocks. Giraffes like me!',
  'For a while, kings from Kush were the pharaohs of Egypt too!',
  'Kush built more pyramids than Egypt! They are small, tall and pointy.',
  'They made iron in very hot fires, to make tools.',
  'Kush had strong queens called Kandakes. They were drawn big and tall!',
  'They had their own writing. We can sound it out, but we don’t know what it means yet!',
  'Tall pyramids, tall queens... and tall me. I’m standing tall, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Stretch the giraffe. I’m very tall and very shy, and when people stare, I curl my neck down. Let’s visit a place where tall things were special: the kingdom of Kush.',
  'Thousands of years ago, the kingdom of Kush was beside the river Nile, south of Egypt, in the land called Nubia. Today it’s in Sudan.',
  'In the city of Kerma, people built a giant building out of mud bricks, as tall as a house of four floors. It’s still standing, after about 4,000 years!',
  'Kush had lots of gold. Traders carried gold, ebony wood and ivory down the Nile. And people drew giraffes on the rocks. Giraffes like me!',
  'For about a hundred years, kings from Kush were the pharaohs of Egypt too, and they ruled from the far south all the way to the sea!',
  'Kush built more pyramids than Egypt did, about 200 of them at a place called Meroë! They are small, tall and pointy, standing in rows in the sand.',
  'The people of Meroë made iron in very hot fires, and left big hills of leftover slag that are still there today.',
  'Kush had powerful queens called Kandakes. Their pictures show them big, tall and strong, building temples and leading the land.',
  'Kush had its own writing, called Meroitic. We can sound out the letters, but nobody knows what most of the words mean yet!',
  'Tall pyramids, tall queens and tall buildings. Maybe being tall is a good thing, {name}. Look! I’m standing tall, and my neck isn’t curled at all.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Stretch the giraffe. I’m very tall and very shy. When people stare up at me, I curl my long neck down and try to look small. It doesn’t really work. Let’s visit a place where tall things were special: the kingdom of Kush.',
  'Thousands of years ago, the kingdom of Kush grew beside the river Nile, south of Egypt, in the land called Nubia. Today it’s in Sudan. Kush lasted for more than a thousand years, through many kings and queens.',
  'In the old city of Kerma, people built a giant building out of mud bricks, as tall as a house with four floors. People call it the Deffufa. It’s still standing, after about 4,000 years of sun and wind!',
  'Kush had lots of gold, and traders carried gold, dark ebony wood and ivory down the Nile to Egypt and beyond. Long before that, people drew giraffes, elephants and cattle on the rocks. Giraffes like me!',
  'For about a hundred years, kings from Kush were the pharaohs of Egypt too. They ruled from the far south all the way to the sea, and they built and fixed many temples.',
  'Kush built more pyramids than Egypt did, about 200 of them at a place called Meroë! They are smaller than Egypt’s, but steeper and pointier, standing in tall rows in the golden sand.',
  'The people of Meroë were great iron makers. They melted rock in very hot fires to make iron tools, and left big dark hills of leftover slag that are still there today.',
  'Kush had powerful queens called Kandakes. Their carved pictures show them big, tall and strong. One queen, Amanitore, built many temples, including one with lions on the walls.',
  'Kush had its own writing, called Meroitic. Clever scientists worked out how to sound out its letters, but nobody knows what most of the words mean yet. Maybe one day, someone will!',
  'Tall pyramids, tall queens and tall buildings. Maybe being tall is a good thing after all, {name}. Look! I’m standing tall, right up to the clouds, and my neck isn’t curled at all.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Stretch the giraffe. I’m very tall and very shy. When people stare up at me, I curl my long neck down and try to look small. It doesn’t really work. My head just ends up in a bush. Let’s visit a place where tall things were special: the kingdom of Kush.',
  'Thousands of years ago, the kingdom of Kush grew beside the river Nile, south of Egypt, in the land called Nubia. Today it’s in Sudan. Kush lasted for more than a thousand years, through many kings and queens, and its people farmed, traded and built beside the river.',
  'In the old city of Kerma, people built a giant building out of mud bricks, as tall as a house with four floors, with a staircase up to the roof. People call it the Deffufa. It’s still standing, after about 4,000 years of hot sun and desert wind!',
  'Kush had lots of gold, and traders carried gold, dark ebony wood, ivory and animal skins down the Nile to Egypt and beyond. Long before that, people drew giraffes, elephants and cattle on the rocks. Giraffes like me! I look very handsome in rock.',
  'For about a hundred years, kings from Kush were the pharaohs of Egypt too. They ruled from the far south all the way to the sea, and they built and fixed many temples. One of them, Taharqa, built so much that his name is all over Egypt.',
  'Kush built more pyramids than Egypt did, about 200 of them at a place called Meroë! They are smaller than Egypt’s, but much steeper and pointier, standing in tall rows in the golden sand. They were built for kings and queens.',
  'The people of Meroë were great iron makers. They melted rock in very hot clay furnaces to make strong iron tools, and left big dark hills of leftover slag that are still there today. Some people call Meroë an ancient factory town.',
  'Kush had powerful queens called Kandakes. Their carved pictures show them big, tall and strong, and they led the land. One queen, Amanitore, built many temples, including one with a lion-headed god carved on the walls.',
  'Kush had its own writing, called Meroitic. Clever scientists worked out how to sound out its letters, but nobody knows what most of the words mean yet. It’s one of the great puzzles of the ancient world. Maybe one day, someone will solve it!',
  'Tall pyramids, tall queens and tall buildings. Maybe being tall is a good thing after all, {name}. Look! I’m standing tall, right up to the clouds, and my neck isn’t curled at all. Hello, up here!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Stretch the giraffe. I’m very tall and very shy. When people stare up at me, I curl my long neck down and try to look small. It doesn’t really work. My head just ends up in a bush, and then people stare at the giraffe in the bush. Let’s visit a place where tall things were special: the kingdom of Kush.',
  'Thousands of years ago, the kingdom of Kush grew beside the river Nile, south of Egypt, in the land called Nubia. Today it’s in Sudan. Kush lasted for more than a thousand years, through many kings and queens, and its people farmed, traded, made beautiful pottery and built beside the river.',
  'In the old city of Kerma, people built a giant building out of mud bricks, as tall as a house with four floors, with a staircase up to the roof where special ceremonies may have taken place. People call it the Deffufa. It’s still standing, after about 4,000 years of hot sun and desert wind!',
  'Kush had lots of gold, and traders carried gold, dark ebony wood, ivory and animal skins down the Nile to Egypt and far beyond. Long before that, people drew giraffes, elephants and cattle on the rocks of the desert. Giraffes like me! I must say, I look very handsome in rock.',
  'For about a hundred years, kings from Kush were the pharaohs of Egypt too. They ruled from the far south all the way to the sea, and they built and repaired many temples, honouring Egypt’s old ways. One of them, Taharqa, built so much that his name is carved all over Egypt.',
  'Kush built more pyramids than Egypt did, about 200 of them at a place called Meroë! They are smaller than Egypt’s, but much steeper and pointier, standing in tall rows in the golden sand, each with a little temple doorway in front. They were built for the kings and queens of Kush.',
  'The people of Meroë were great iron makers. They melted rock in very hot clay furnaces, pumping air in with bellows, to make strong iron tools for farming and building. They left big dark hills of leftover slag that are still there today. Some people call Meroë an ancient factory town.',
  'Kush had powerful queens called Kandakes. Their carved pictures show them big, tall and strong, and they led the land, sometimes for many years. One queen, Amanitore, built many temples, including one at Naqa with a lion-headed god carved proudly on the walls.',
  'Kush had its own writing, called Meroitic, with its own alphabet. Clever scientists worked out how to sound out its letters more than a hundred years ago, but nobody knows what most of the words mean yet. It’s one of the great puzzles of the ancient world. Maybe one day, someone will solve it. Maybe you!',
  'Tall pyramids, tall queens and tall buildings. Maybe being tall is a good thing after all, {name}. Look! I’m standing tall, right up to the clouds, and my neck isn’t curled at all. Hello, up here! The view is lovely. You should come up sometime.',
];

export default {
  id: 'kush-the-kingdom-of-tall-pyramids',
  title: 'Kush: The Kingdom of Tall Pyramids',
  mood: 'daytime',
  genre: 'ancientWorlds',
  blurb:
    'Shy Stretch the giraffe visits the kingdom of Kush in ancient Nubia, where people built a giant mud-brick Deffufa, traded gold, drew giraffes on rocks, built more pyramids than Egypt, made iron and were led by tall, strong queens. {name} helps Stretch learn to stand tall.',
  lesson:
    'True facts: the kingdom of Kush (ancient Nubia, now Sudan) lay south of Egypt on the Nile; Kerma’s mud-brick Deffufa is about 4,000 years old; Kush traded gold, ebony and ivory; Kushite kings ruled Egypt as pharaohs for about a century; Meroë has about 200 steep pyramids, more than Egypt, and was a great iron-making center; Kandake queens like Amanitore ruled; Meroitic writing can be sounded out but not yet understood.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a Nubian palette: golden sand, Nile blue, mud-brick red, palm green and bright gold, with a little zigzag border. Stretch is a very tall, gangly giraffe with soft caramel patches, big shy eyes and a neck that curls down when he is shy; he narrates from the side of each page, his head often poking in from the top. The pages show ancient Kush: the Nile winding through golden desert with palm trees, the tall mud-brick Deffufa of Kerma, rock drawings of giraffes and traders with gold and ebony, a Kushite pharaoh at a temple, rows of steep pointy pyramids at Meroë, iron furnaces glowing, a tall queen Kandake by a lion temple, and Meroitic writing carved in stone. Peaceful.',
  scenes: [
    'Stretch the giraffe with his long neck curled down shyly while people look up; the child smiling up at him.',
    'The Nile winding through golden desert with palm trees and green fields, boats sailing south.',
    'The tall mud-brick Deffufa of Kerma standing against a blue sky; Stretch looking up at it, impressed.',
    'Rock drawings of giraffes, elephants and cattle; traders carrying gold, ebony and ivory to boats.',
    'A Kushite pharaoh in a double crown standing proudly in front of a temple by the Nile.',
    'Rows of steep, pointy pyramids at Meroë in the golden sand; the child and Stretch counting them.',
    'Iron makers at glowing clay furnaces, pumping bellows, with dark hills of slag behind.',
    'A tall, strong Kandake queen in front of a temple with lions carved on the walls; Stretch standing a little taller.',
    'Meroitic writing carved on a stone, a scientist puzzling over it with a magnifying glass; the child trying to sound it out.',
    'Stretch standing tall with his head up near the clouds, proud and smiling; the child waving up at him.',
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
      ask: 'The pyramids of Meroë stand in rows. What should {name} do: count them, or race Stretch to the tallest one?',
      options: [
        {
          icon: '🔢',
          label: 'Count them',
          line: '{name} counts: one, two, three... so many! Stretch counts from up high.',
        },
        {
          icon: '🏃',
          label: 'Race',
          line: '{name} races Stretch to the tallest one. Stretch’s long legs go clip-clop!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'If {name} were a queen of Kush, what would {name} build: a temple with lions, or a garden by the river?',
      options: [
        {
          icon: '🦁',
          label: 'Lion temple',
          line: '“A temple with lions!” says {name}. Stretch carves a very friendly lion.',
        },
        {
          icon: '🌴',
          label: 'River garden',
          line: '“A garden by the river!” says {name}. Stretch plants the tallest palm tree.',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['talks-to-reader', 'ask-why', 'you-can-be'],
} satisfies StarterStory;
