import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, hands, {name}!',
  'Hands build. Up!',
  'Hands pat. Soft.',
  'Hands plant. Grow!',
  'Hands paint. Swish!',
  'Hands tie. Loop!',
  'Tiny hand. Hold.',
  'Hands help. Up!',
  'Shaky hands. Hold on.',
  'Hands wave. Stars!',
  'Lumi’s paw. Your hand.',
  'Hands make… a heart.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Look at your hands, {name}. Lumi looks too. You have ten fingers! Do you know all the things your hands will do?',
  'Your hands will make towers out of blocks. Some will fall down. Then your hands will make them again.',
  'Your hands will pat a dog on its soft ears. The dog will be so happy! Its tail will go thump, thump.',
  'Your hands will put a little seed in the ground. One day it will grow into something big.',
  'Your hands will paint a sky. It can be purple. It can have three moons! You can make any sky you want.',
  'Your hands will learn to tie a bow. It’s hard at first. Lumi tries too, and makes a knot!',
  'Your hands will hold a baby’s hand. The baby’s fingers are so tiny. They will hold on to you.',
  'One day a friend will fall down. Your hands will help your friend get up.',
  'Some days you will be scared, and your hands will shake. But they will hold on anyway. That’s brave.',
  'And every night, your hands will wave to the stars. Goodnight, stars!',
  'Lumi puts a soft paw next to your hand. Your hand is so small. But it can do so much!',
  'Now put your two hands together, {name}. Bend your fingers and touch your thumbs. Look! You made a heart.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Look at your hands, {name}. Ten fingers, two thumbs that wiggle hello. Lumi leans in close to look too.',
  'These hands will build towers. Tall ones. Wobbly ones. Brave ones that fall down, and then get built again.',
  'These hands will pat a dog on the head, soft ears and all, and the tail will go thump, thump, thump.',
  'These hands will push a seed into dark, warm dirt. One day it will be a tree, giving shade to someone new.',
  'These hands will paint skies. Purple ones, peach ones, skies with three moons. Skies nobody has ever seen before.',
  'These hands will learn to tie a bow. Loop, swoop and pull. It will take ten tries. Lumi tries too, and ties a proud knot.',
  'These hands will hold a baby’s hand. Tiny fingers will wrap around just one of yours and hold on tight.',
  'These hands will reach down when a friend falls on the playground. “Here,” you’ll say. And up they’ll come.',
  'Some days, these hands will shake a little, when things feel big. They will hold on anyway. That is brave too.',
  'And at the end of every busy day, these hands will wave up to the stars. And the stars will twinkle back.',
  'Lumi puts one soft orange paw beside your hand and stares. So small, Lumi thinks. And so much to do.',
  'Now, {name}, put your hands together. Curve your fingers. Touch your thumbs. Look what your hands can make. A heart.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Look at your hands, {name}. Really look. Ten fingers, ten tiny nails, two palms with little lines like maps, two thumbs that wiggle hello. Lumi leans in close to look too.',
  'These hands will build towers. Tall ones and wobbly ones. Brave ones made of blocks and books and pillows, which will fall down with a crash, and then get built again, higher.',
  'These hands will pat a dog on the head, gently, between the soft ears. And the dog will lean in and close its eyes, and its tail will go thump, thump, thump on the floor.',
  'These hands will push a small seed into dark, warm dirt and pat it down. And one day, after many summers, it will be a tree, giving shade to someone you have never even met.',
  'These hands will paint skies. Purple ones and peach ones. Green skies with three moons. Swirly skies full of birds. Skies that nobody in the whole world has ever seen before.',
  'These hands will learn to tie a bow on your very own shoe. Loop, swoop and pull. It might take ten tries, or twenty. And then, one morning, your hands will just know. (Lumi tries too, with paws, and makes a knot.)',
  'These hands will hold a new baby’s hand. Tiny fingers will wrap around just one of yours and hold on tight, as if you are the most important person in the room. You will be.',
  'These hands will reach down when a friend falls on the playground and scrapes a knee. “Here,” you’ll say. And you will pull, and up they’ll come, and you’ll walk on together.',
  'Some days these hands will shake a little, when the world feels too big. Before a song, or a first day, or a hard goodbye. They will hold on anyway. That is a kind of brave too.',
  'And at the end of every busy, building, painting, patting day, these hands will wave up at the dark sky to the stars. And somewhere far away, the stars will twinkle back.',
  'Lumi puts one soft orange paw beside your hand and stares and stares. Such small hands, Lumi thinks, full of wonder. Such small hands, and so many wonderful things for them to do.',
  'Now, {name}, put your hands together. Curve your fingers down. Touch your thumbs. Hold them up to the light and look at what your hands can make. A heart. You made that. You always will.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Look at your hands, {name}. Really look. Ten fingers, ten tiny nails, two palms with little lines like the rivers on a map, and two thumbs that wiggle hello. Lumi leans in close to look too.',
  'These hands will build towers. Tall ones and wobbly ones. Brave ones made of blocks and books and sofa cushions, which will fall down with a crash, and then get built again, higher and braver than before.',
  'These hands will pat a dog on the head, gently, right between the soft ears. And the dog will lean in and close its eyes, and its happy tail will go thump, thump, thump against the kitchen floor.',
  'These hands will push a small seed into dark, warm dirt and pat it down and water it. And one day, after many, many summers, it will be a tree, giving shade to someone you have never even met.',
  'These hands will paint skies. Purple ones and peach ones. Green skies with three moons. Swirly skies full of birds and kites. Skies that nobody in the whole wide world has ever seen before, until you.',
  'These hands will learn to tie a bow on your very own shoe. Loop, swoop and pull. It might take ten tries, or twenty, or a whole week of mornings. And then, one day, your hands will simply know. (Lumi tries too, with two paws, and makes a very proud knot.)',
  'These hands will hold a new baby’s hand. Tiny, crinkly fingers will wrap around just one of yours and hold on tight, as if you are the most important person in the whole room. And you will be.',
  'These hands will reach down when a friend falls on the playground and scrapes a knee. “Here,” you’ll say. And you will pull, and up they’ll come, dusty and sniffly, and you’ll walk on together.',
  'Some days these hands will shake a little, when the world feels too big. Before a song on a stage, or a first day somewhere new, or a hard goodbye. They will hold on anyway. That is a kind of brave too.',
  'And at the end of every busy, building, painting, patting, helping day, these hands will wave up at the dark sky to the stars. And somewhere far, far away, the stars will twinkle right back at you.',
  'Lumi puts one soft orange paw beside your hand on the blanket and stares and stares. Such small hands, Lumi thinks, full of wonder. Such small hands, and so many wonderful things still waiting for them to do.',
  'Now, {name}, put your hands together. Curve your fingers down. Touch your thumbs at the bottom. Hold them up to the light and look at what your hands can make. A heart. You made that. You always will.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Look at your hands, {name}. Really look. Ten fingers, ten tiny nails, two palms crisscrossed with little lines like the rivers on a map, and two thumbs that wiggle hello. Lumi leans in close to look too, whiskers twitching with curiosity.',
  'These hands will build towers. Tall ones and wobbly ones. Brave ones made of blocks and books and sofa cushions, which will fall down with a glorious crash, and then get built again, higher and braver than before. That is what hands do.',
  'These hands will pat a dog on the head, gently, right between the soft, velvety ears. And the dog will lean in and close its eyes, and its happy tail will go thump, thump, thump against the kitchen floor, like a drum that means thank you.',
  'These hands will push a small seed into dark, warm dirt and pat it down and water it. And one day, after many, many summers, it will be a tall tree, rustling and green, giving shade to someone you have never even met.',
  'These hands will paint skies. Purple ones and peach ones. Green skies with three moons. Swirly skies crowded with birds and kites and hot-air balloons. Skies that nobody in the whole wide world has ever seen before, until you dipped your brush.',
  'These hands will learn to tie a bow on your very own shoe. Loop, swoop and pull. It might take ten tries, or twenty, or a whole week of grumbly mornings. And then, one ordinary day, your hands will simply know, and keep knowing forever. (Lumi tries too, with two paws, and ties a very proud knot.)',
  'These hands will hold a new baby’s hand. Tiny, crinkly fingers will wrap around just one of yours and hold on tight, as if you are the most important person in the whole room. And in that moment, for that baby, you truly will be.',
  'These hands will reach down when a friend falls on the playground and scrapes a knee. “Here,” you’ll say, and you will pull, and up they’ll come, dusty and sniffly and grateful, and you’ll walk on together as if nothing happened.',
  'Some days these hands will shake a little, when the world feels too enormous. Before a song on a stage, or a first day somewhere new, or a hard goodbye at a door. They will hold on anyway. That is a quiet kind of brave too.',
  'And at the end of every busy, building, painting, patting, helping day, these hands will wave up at the dark, deep sky to the stars. And somewhere far, far away, across all that space, the stars will twinkle right back at you.',
  'Lumi puts one soft orange paw beside your hand on the blanket and stares and stares. Such small hands, Lumi thinks, full of wonder. Such small hands, and so many marvelous things still waiting out there for them to do.',
  'Now, {name}, put your hands together. Curve your fingers down. Touch your thumbs at the bottom. Hold them up to the light and look at what your hands can make, all by themselves. A heart. You made that. And you always, always will.',
];

export default {
  id: 'all-the-things-your-hands-will-do',
  title: 'All the Things Your Hands Will Do',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'tender-lyrical',
  touches: ['you-can-be'],
  blurb:
    'A warm, wondering look at {name}’s own two hands, and everything they will build, pat, plant, paint, hold and help with, while Lumi watches in wonder.',
  lesson: 'Your hands, and you, can do so much good in the world.',
  artStyle:
    'Tender, glowing picture-book art in soft watercolor washes with colored-pencil details and lots of light: each spread follows the child’s hands in a new moment, drawn large and close, from block towers and a dog’s velvety ears to a seed in dark soil, a painted sky with three moons, a shoelace bow, a newborn’s tiny fingers, and a friend pulled up on a playground. Lumi, a small orange fox with a softly glowing tail and wide, amazed eyes, peeks in from the edge of every page. Warm peach, honey, sky blue and leaf green, with gentle golden light at the edges. The final page shows two small hands making a heart against a bright window.',
  scenes: [
    'Close-up of the child’s two open hands, palms up; Lumi the orange fox leaning in to look.',
    'The child stacking a tall wobbly tower of blocks, books and cushions; Lumi peeking.',
    'The child’s hand gently patting a shaggy dog between the ears; its tail thumping.',
    'Small hands pressing a seed into dark soil; a faint dream of a tall tree above.',
    'The child painting a huge sky with three moons and flying birds; Lumi amazed.',
    'Close-up of small hands tying a shoelace bow on a sneaker; loop, swoop and pull.',
    'A newborn’s tiny fingers wrapped around one of the child’s fingers.',
    'The child reaching down to pull up a friend with a scraped knee on a playground.',
    'The child’s hands holding a backpack strap tight at a school gate, a little nervous.',
    'The child waving at a starry sky from a window; stars twinkling back.',
    'Lumi’s small orange paw resting beside the child’s hand on a blanket.',
    'Two small hands making a heart shape against a bright window; Lumi watching, delighted.',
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
      ask: 'What should {name}’s hands plant: an apple seed or a sunflower seed?',
      options: [
        {
          icon: '🍎',
          label: 'An apple seed',
          line: 'An apple seed, patted down by {name}. Someday, apples. And then, with muddy hands, on to the paint.',
        },
        {
          icon: '🌻',
          label: 'A sunflower seed',
          line: 'A sunflower seed, patted down by {name}. Someday, sunshine on a stalk. And then, on to the paint.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} wave to tonight: the moon or the brightest star?',
      options: [
        {
          icon: '🌙',
          label: 'The moon',
          line: '{name} waves a slow, wide wave to the round moon.',
        },
        {
          icon: '⭐',
          label: 'The brightest star',
          line: '{name} waves a quick little wave to the brightest star.',
        },
      ],
    },
  ],
} satisfies StarterStory;
