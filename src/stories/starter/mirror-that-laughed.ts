import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'The attic.',
  'A big mirror.',
  'Big nose! Hee hee!',
  'Ha ha ha!',
  'The teapot giggles.',
  'The house giggles!',
  'Help! Can’t stop!',
  'A feather!',
  '{name} pulls it out.',
  'Ahhh. Quiet.',
  'Smile!',
  'Long ears! Ha!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s a rainy day. {name}, Lumi and Dream go up to the dusty attic.',
  'They find something big under a sheet. It’s an old mirror!',
  'In this mirror, everyone looks funny! {name} has a giant nose! “Hee hee!” laughs the mirror.',
  'The friends laugh too. So the mirror laughs even louder!',
  'Now the teapot is laughing. And the cat is laughing on the rug!',
  'Soon the whole house is laughing! The chairs shake!',
  '“Help!” says the mirror. “Hee hee! I can’t stop!”',
  '{name} looks behind the mirror. There’s a fluffy feather duster stuck there.',
  '“The feathers are tickling you!” says {name}. {name} pulls the duster out.',
  'The mirror stops laughing. Ahhh. Now the house is quiet.',
  '“Thank you,” says the mirror. Now it shows the friends just as they are, with big smiles.',
  'But Dream’s ears still look extra long! Dream loves them.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On a rainy day, {name}, Lumi and Dream climb up to explore the dusty old attic.',
  'Under a sheet, they find a tall mirror with a curly gold frame. Whoosh, off comes the sheet.',
  'In the mirror, {name} has a giant nose. Lumi has teeny legs. Dream’s ears are huge! “Hee hee!” giggles the mirror.',
  'Everyone laughs. So the mirror laughs louder. “Ha ha ha!” The friends laugh even more!',
  'The laugh is catching. The teapot rattles with giggles. The cat rolls about on the rug.',
  'Soon the whole house is giggling. The stairs squeak. The curtains shake. The chairs wobble!',
  '“Help!” laughs the mirror. “Hee hee! I can’t stop!” The whole house shakes with laughter.',
  'Then {name} spots something. A fluffy feather duster is stuck behind the mirror’s frame.',
  '“The mirror isn’t being silly,” says {name}. “It’s being tickled!” {name} pulls the duster out.',
  'The mirror’s laugh slows down to a happy sigh. The house goes still. The teapot hiccups, once.',
  '“Thank you,” says the mirror. Now it shows them just as they are, all smiling.',
  'But when Dream looks in, her ears are still extra long. Dream thinks they look wonderful.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On a grey, rainy afternoon, {name}, Lumi the fox and Dream the bunny climb the creaky ladder to explore the dusty old attic, full of boxes and trunks and cobwebs.',
  'In the corner, under a big white sheet, they find something tall. Whoosh, off comes the sheet. It’s an old mirror with a curly, golden frame.',
  'In the mirror, {name} has a giant nose like a potato. Lumi has teeny-tiny legs. Dream’s ears are as long as ladders! “Hee hee hee!” giggles the mirror.',
  'The friends burst out laughing. So the mirror laughs even louder. “Ha ha HA!” And that makes the friends laugh even more, until their tummies ache.',
  'The laughter is catching. Downstairs, the teapot rattles with giggles. The cat rolls about on the rug with its paws in the air. The clock goes “tick-hee-tock.”',
  'Soon the whole house is giggling. The stairs squeak with laughter. The curtains shake. The chairs wobble on their legs. Even the doorbell starts to chuckle!',
  '“Help!” laughs the mirror. “Hee hee! I can’t stop! Ha ha! Somebody, please!” The whole house is shaking with laughter now, and books are wobbling off the shelves.',
  'Then {name} spots something small. Behind the mirror’s curly frame, a fluffy feather duster is stuck. Every time the mirror wobbles, the feathers tickle it.',
  '“The mirror isn’t being silly on purpose,” says {name}. “It’s being tickled!” So {name} reaches behind the frame and gently pulls the feather duster out.',
  'The mirror’s laugh slows down to a giggle, then a chuckle, then a long, happy sigh. The house goes still. Downstairs, the teapot gives one last hiccup.',
  '“Oh, thank you,” says the mirror, wiping a tear from its glass. And now it shows the three friends just as they really are, all of them smiling.',
  'But whenever Dream looks in the mirror, her ears are still as long as ladders. And do you know what? Dream thinks they look absolutely wonderful.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On a grey, rainy afternoon, {name}, Lumi the fox and Dream the bunny climb the creaky ladder to explore the dusty old attic, which is full of boxes and trunks and cobwebs and forgotten things.',
  'In the far corner, under a big white sheet, they find something very tall. Whoosh, off comes the sheet in a cloud of dust. It’s an old mirror with a curly, twisty, golden frame.',
  'In the mirror, {name} has a giant nose like a potato. Lumi has teeny-tiny legs like matchsticks. Dream’s ears are as long as ladders! “Hee hee hee!” giggles the mirror.',
  'The friends burst out laughing. So the mirror laughs even louder. “Ha ha HA!” And that makes the friends laugh even more, until their tummies ache and their eyes water.',
  'The laughter is catching, like a yawn. Downstairs, the teapot rattles with giggles. The cat rolls about on the rug with its paws in the air. And the clock goes “tick-hee-tock.”',
  'Soon the whole house is giggling. The stairs squeak with laughter. The curtains shake. The chairs wobble on their wooden legs. Even the doorbell starts to chuckle: ding-ha-dong!',
  '“Help!” laughs the mirror. “Hee hee! I can’t stop! Ha ha! Somebody, please!” The whole house is shaking with laughter now, and books are wobbling right off the shelves.',
  'Then {name} spots something small. Behind the mirror’s curly frame, a fluffy feather duster is stuck. And every time the mirror wobbles, the feathers tickle it again.',
  '“The mirror isn’t being silly on purpose,” says {name}. “It’s being tickled!” So {name} reaches carefully behind the frame and gently pulls the feather duster out.',
  'The mirror’s laugh slows down to a giggle, then a chuckle, then a long, happy sigh. The whole house goes still and calm. Downstairs, the teapot gives one last little hiccup.',
  '“Oh, thank you,” says the mirror, wiping a tear from its glass. And now it shows the three friends just as they really are, standing together, all of them smiling.',
  'But whenever Dream looks in the mirror, her ears are still as long as ladders. And do you know what? Dream thinks they look absolutely, completely wonderful.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On a grey, rainy afternoon, when the drops are drumming on the roof, {name}, Lumi the fox and Dream the bunny climb the creaky ladder to explore the dusty old attic, which is full of boxes and trunks and cobwebs and long-forgotten things.',
  'In the far corner, under a big white sheet that looks a little like a ghost, they find something very tall. Whoosh, off comes the sheet in a great cloud of dust. Underneath is an old mirror with a curly, twisty, golden frame.',
  'In the mirror, {name} has a giant nose like a potato. Lumi has teeny-tiny legs like matchsticks, holding up a very round body. And Dream’s ears are as long as ladders, poking right out of the top! “Hee hee hee!” giggles the mirror.',
  'The friends burst out laughing at once. So the mirror laughs even louder. “Ha ha HA!” And that makes the friends laugh even more, until their tummies ache and their eyes water and they have to sit down on a trunk.',
  'The laughter is catching, just like a yawn. Downstairs, the teapot rattles on the table with giggles. The cat rolls about on the rug with its paws waving in the air. And the grandfather clock goes “tick-hee-tock, tick-hee-tock.”',
  'Soon the whole house is giggling. The stairs squeak with laughter under nobody’s feet. The curtains shake. The chairs wobble on their wooden legs. Even the doorbell starts to chuckle all by itself: ding-ha-dong, ding-ha-dong!',
  '“Help!” laughs the mirror. “Hee hee! I can’t stop! Ha ha! Somebody, please, hee!” The whole house is shaking with laughter now, the windows are rattling, and books are wobbling right off the shelves, one after another.',
  'Then, in the middle of it all, {name} spots something small. Wedged behind the mirror’s curly frame is a fluffy feather duster, left there years ago. And every time the mirror wobbles with laughter, the feathers tickle it all over again.',
  '“The mirror isn’t being silly on purpose,” says {name}. “It’s being tickled! That’s why it can’t stop!” So {name} reaches carefully behind the golden frame and gently pulls the feather duster out.',
  'The mirror’s laugh slows down to a giggle, then a chuckle, then a little snort, then a long, happy sigh. The whole house goes still and calm and quiet. Downstairs, the teapot gives one last little hiccup. Hic.',
  '“Oh, thank you,” says the mirror, wiping a happy tear from its glass. “I’ve been tickled for twenty years.” And now it shows the three friends just as they really are, standing close together, all of them smiling.',
  'But whenever Dream looks in that mirror, her ears are still as long as ladders. And do you know what? Dream has decided that they look absolutely, completely, utterly wonderful, and visits the attic every day to admire them.',
];

export default {
  id: 'mirror-that-laughed',
  title: 'The Mirror That Laughed',
  mood: 'daytime',
  genre: 'magic',
  blurb:
    'Up in the attic, under a dusty sheet, you find an old mirror that shows a giant nose, teeny legs and ears as long as ladders. It giggles, you giggle, and soon the whole house can’t stop laughing!',
  lesson:
    'When someone can’t stop, look for what’s bothering them. A small, kind fix can help a lot.',
  artStyle:
    'Funny, fever-dream magical picture-book art in warm watercolor and ink with exaggerated funhouse reflections: a cozy cluttered attic with trunks and cobwebs, a tall mirror with a curly golden frame and a cheerful face in the glass, silly reflections (a child with a potato nose, a fox on matchstick legs, a bunny with ladder-long ears), a giggling teapot, a cat rolling on a rug, wobbling chairs, shaking curtains, a feather duster wedged behind the frame. Warm gold, attic browns, dusty rose and rainy-day blue. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Silly, warm and clear.',
  scenes: [
    'A rainy day; the child, Lumi the orange fox and Dream the white bunny climbing into a dusty attic.',
    'A white sheet whooshing off a tall mirror with a curly golden frame.',
    'Silly reflections: the child with a giant nose, Lumi on teeny legs, Dream with ladder-long ears; the mirror giggling.',
    'The friends doubled over laughing; the mirror laughing louder.',
    'Downstairs: a giggling teapot, a cat rolling on a rug, a chuckling clock.',
    'The whole house giggling: squeaking stairs, shaking curtains, wobbling chairs.',
    'The mirror laughing helplessly; books wobbling off shelves; the house shaking.',
    'Close-up: a fluffy feather duster wedged behind the mirror’s frame.',
    'The child gently pulling out the feather duster.',
    'The mirror sighing happily; the house still; the teapot giving one last hiccup.',
    'The mirror showing the three friends as they really are, all smiling.',
    'Dream admiring her ladder-long ears in the mirror, delighted.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'What silly face should {name} make at the mirror: puffy cheeks, or a wiggly tongue?',
      options: [
        {
          icon: '😗',
          label: 'Puffy cheeks',
          line: '{name} puffs up both cheeks. In the mirror, they look like two big balloons!',
        },
        {
          icon: '😛',
          label: 'A wiggly tongue',
          line: '{name} wiggles a tongue at the mirror. In there, it’s as long as a scarf!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Where should {name} put the feather duster: safe in the cupboard, or give it to the cat to play with?',
      options: [
        {
          icon: '🗄️',
          label: 'In the cupboard',
          line: '{name} tucks the feather duster safely away in the cupboard, far from the mirror.',
        },
        {
          icon: '🐈',
          label: 'Give it to the cat',
          line: '{name} gives the feather duster to the cat, who pounces on it happily.',
        },
      ],
    },
  ],
} satisfies StarterStory;
