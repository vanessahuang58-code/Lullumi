import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Pumpkins! Pick, pick.',
  'Little Lumpkin. Sigh.',
  'A tiny sigh!',
  '{name} picks Lumpkin.',
  'Scoop, scoop.',
  'A happy face!',
  'Costumes! Boo!',
  'Glow, glow.',
  'Dark path. Scared.',
  'Follow the smile!',
  'Treats!',
  'Happy Halloween!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s almost Halloween. People come to pick the big, round pumpkins.',
  'But Lumpkin is little and lumpy. Nobody picks him. “I just want to glow,” he says.',
  '{name}, Lumi and Dream walk by. {name} hears a tiny, sad sigh.',
  'It’s Lumpkin! {name} picks him up. “This one is perfect!” says {name}.',
  'At home, they scoop all the seeds out of him. Squish!',
  'A grown-up helps {name} cut a kind, smiley face. Lumpkin loves it!',
  'Now it’s Halloween night. Lumi is dressed as a bat. Dream is dressed as a little ghost!',
  'They put a light inside Lumpkin. Look! Now he glows!',
  'Some little kids come down the street. But the path is dark, and they are scared.',
  'Then they see Lumpkin’s glowing smile. It lights up the path. Now they feel brave!',
  'Everyone shares treats. “What a friendly pumpkin!” they say.',
  'Lumpkin glows all night long. Little and lumpy is just right!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the autumn pumpkin patch, the big, round pumpkins are picked one by one for Halloween.',
  'But little Lumpkin is small and lumpy. “Nobody picks me,” he sighs. “I just want to glow.”',
  '{name}, Lumi and Dream walk past all the big pumpkins. Then {name} hears a tiny sigh.',
  '{name} kneels down and picks up Lumpkin. “This one’s perfect,” says {name}.',
  'At home, with a grown-up’s help, they scoop out all the seeds. Squish! Squelch!',
  '{name} gives Lumpkin a kind, smiley face, with one wonky tooth. Lumpkin loves it.',
  'On Halloween night, Lumi dresses as a bat, and Dream is a little ghost with ear holes!',
  'A little light goes inside Lumpkin. Now he can glow! He shines a warm, golden orange.',
  'Down the street, some little trick-or-treaters stop. The path is dark. They feel scared.',
  'Then they see Lumpkin’s friendly smile, glowing. They feel brave and follow his light.',
  'Everyone shares treats on the doorstep. “That’s the friendliest pumpkin!” they say.',
  'Lumpkin glows proudly all night long. Being small and lumpy is just right after all.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s autumn, and the pumpkin patch is full of pumpkins. One by one, the biggest, roundest, shiniest ones are picked to be jack-o’-lanterns for Halloween.',
  'But one little pumpkin is small and lumpy, with a bent stalk. His name is Lumpkin. “Nobody ever picks me,” he sighs. “And I just want to glow, like the others.”',
  '{name}, Lumi the fox and Dream the bunny walk up and down the patch, past all the big, round pumpkins. Then {name} hears something: a tiny, sad little sigh.',
  '{name} kneels down in the leaves and finds Lumpkin. {name} picks him up very carefully. “This one,” says {name} with a smile. “This one is perfect.”',
  'At home, with a grown-up helping, they cut off the top and scoop out all the seeds and the stringy insides. Squish! Squelch! It feels cold and slimy, and they giggle.',
  '{name} draws Lumpkin a face: a big, kind, smiley face, with round eyes and one wonky tooth. Lumpkin looks at himself in the mirror and loves it.',
  'On Halloween night, everyone dresses up. Lumi is a bat with paper wings. And Dream is a little ghost, in a sheet with two holes cut out for her ears!',
  'As it gets dark, they put a little light inside Lumpkin and set him on the doorstep. He glows a warm, golden orange, all the way from inside.',
  'Down the street, some very little trick-or-treaters stop at the end of the path. It’s dark, and the big pumpkins next door have spooky faces. They feel scared.',
  'Then they see Lumpkin, glowing with his big, friendly smile and wonky tooth. They feel brave again, and they follow his warm light all the way to the door.',
  'Everybody shares treats on the doorstep, laughing at each other’s costumes. “That’s the friendliest pumpkin on the whole street!” the little ones say.',
  'Lumpkin glows proudly all night long. Being small and lumpy, it turns out, was exactly right. Happy Halloween, Lumpkin. Happy Halloween, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s autumn, and the pumpkin patch is full of orange pumpkins of every size. One by one, the biggest, roundest, shiniest ones are picked and carried away to be jack-o’-lanterns for Halloween.',
  'But one little pumpkin is small and lumpy and a bit lopsided, with a bent green stalk. His name is Lumpkin. “Nobody ever picks me,” he sighs. “And I just want to glow, like all the others.”',
  '{name}, Lumi the fox and Dream the bunny walk up and down the rows of the patch, past all the big, round pumpkins. Then {name} hears something small: a tiny, sad little sigh.',
  '{name} kneels down in the crunchy leaves and finds Lumpkin, hiding under a vine. {name} picks him up very carefully. “This one,” says {name} with a smile. “This one is perfect.”',
  'At home, with a grown-up helping, they cut off the top and scoop out all the seeds and the stringy insides. Squish! Squelch! It feels cold and slimy, and everybody giggles. The seeds get roasted for a snack.',
  '{name} draws Lumpkin a face: a big, kind, smiley face, with round, happy eyes and one wonky tooth. Lumpkin looks at himself in the mirror and loves it more than anything.',
  'On Halloween night, everyone dresses up. Lumi is a bat with flappy paper wings. And Dream is a little ghost, in a white sheet with two holes cut out at the top for her long ears!',
  'As the sky gets dark, they put a little light inside Lumpkin and set him on the front doorstep. He glows a warm, golden orange, all the way from the inside out.',
  'Down the street, some very little trick-or-treaters stop at the end of the path. It’s dark, and the big pumpkins next door have spooky, jagged faces. They hold hands and feel scared.',
  'Then they see Lumpkin, glowing on the doorstep with his big, friendly smile and his wonky tooth. They feel brave again, and they follow his warm light all the way up the path to the door.',
  'Everybody shares treats on the doorstep, laughing at each other’s costumes. “That’s the friendliest pumpkin on the whole street!” the little ones say, waving goodbye to him.',
  'Lumpkin glows proudly all night long. Being small and lumpy and a bit lopsided, it turns out, was exactly right. Happy Halloween, Lumpkin. Happy Halloween, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s autumn, crisp and golden, and the pumpkin patch is full of orange pumpkins of every shape and size. One by one, the biggest, roundest, shiniest ones are picked and carried away in wheelbarrows to become jack-o’-lanterns for Halloween.',
  'But one little pumpkin is small and lumpy and a bit lopsided, with a bent green stalk like a question mark. His name is Lumpkin. “Nobody ever picks me,” he sighs, as another big pumpkin rolls away. “And I just want to glow, like all the others.”',
  '{name}, Lumi the fox and Dream the bunny walk slowly up and down the long rows of the patch, past all the big, round, perfect pumpkins. Then, in the quiet, {name} hears something very small: a tiny, sad little sigh.',
  '{name} kneels down in the crunchy brown leaves and finds Lumpkin, half hidden under a curly vine. {name} picks him up very carefully, in both hands. “This one,” says {name}, with a big smile. “This one is absolutely perfect.”',
  'At home, with a grown-up helping, they cut off the top and scoop out all the seeds and the stringy, gooey insides. Squish! Squelch! It feels cold and slimy, and everybody giggles. The seeds get washed and roasted for a crunchy snack.',
  '{name} draws Lumpkin a face, thinking carefully: not a scary face, but a big, kind, smiley face, with round, happy eyes and one wonky tooth. Lumpkin looks at himself in the mirror and loves it more than anything in the world.',
  'On Halloween night, everyone dresses up in costumes. Lumi is a bat with flappy paper wings. And Dream is a little ghost, in a white sheet with two holes cut out at the top so that her long ears can poke through!',
  'As the sky turns dark blue and the first stars appear, they put a little light inside Lumpkin and set him on the front doorstep. He glows a warm, golden orange, all the way from the inside out, like a tiny cozy fireplace.',
  'Down the street, some very little trick-or-treaters stop at the end of the path, holding their buckets. It’s dark, the wind is rustling the leaves, and the big pumpkins next door have spooky, jagged faces. They hold hands tightly and feel scared.',
  'Then they spot Lumpkin, glowing on the doorstep with his big, friendly smile and his wonky tooth. Suddenly, the dark doesn’t feel so dark anymore. They feel brave again, and they follow his warm light all the way up the path to the door.',
  'Everybody shares treats on the doorstep, laughing at each other’s costumes: a tiny dragon, a wobbly robot, a sleepy cat. “That’s the friendliest pumpkin on the whole street!” the little ones say, waving goodbye to him.',
  'Lumpkin glows proudly on the doorstep all night long, helping everyone find their way. Being small and lumpy and a bit lopsided, it turns out, was exactly right for him. Happy Halloween, Lumpkin. Happy Halloween, {name}.',
];

export default {
  id: 'pumpkin-who-wanted-to-glow',
  title: 'The Pumpkin Who Wanted to Glow',
  mood: 'daytime',
  genre: 'seasons',
  blurb:
    'For Halloween. In the autumn pumpkin patch, the big round pumpkins get picked one by one. Little lumpy Lumpkin is always left behind, and all he wants is to glow.',
  lesson: 'Being different can be just right. A kind face can help others feel brave.',
  artStyle:
    'Cozy, gentle Halloween picture-book art in warm watercolor and gouache, friendly and never scary: an autumn pumpkin patch with crunchy leaves and curly vines, a small lumpy lopsided pumpkin with a bent stalk, children carrying pumpkins in wheelbarrows, scooping slimy seeds at a kitchen table, a kind smiling jack-o’-lantern with one wonky tooth glowing warm gold on a doorstep, a fox in paper bat wings, a bunny ghost in a sheet with ear holes, tiny trick-or-treaters in cute costumes. Pumpkin orange, warm gold, deep plum night and autumn reds. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Warm, cozy and sweet.',
  scenes: [
    'An autumn pumpkin patch; big round pumpkins being carried away in wheelbarrows.',
    'Little lumpy Lumpkin with a bent stalk, sighing among the vines.',
    'The child, Lumi the orange fox and Dream the white bunny walking the rows; the child hearing a sigh.',
    'The child kneeling in the leaves, lifting Lumpkin carefully.',
    'Scooping slimy seeds out of Lumpkin at the kitchen table, giggling.',
    'Lumpkin with a kind smiling face and one wonky tooth, admiring himself.',
    'Halloween costumes: Lumi in paper bat wings, Dream as a ghost with ear holes.',
    'Lumpkin glowing warm gold on the doorstep under the first stars.',
    'Tiny trick-or-treaters holding hands at the end of a dark path, looking scared.',
    'The little ones smiling as they follow Lumpkin’s friendly glow to the door.',
    'Everyone sharing treats on the doorstep in cute costumes.',
    'Lumpkin glowing proudly on the doorstep late at night.',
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
      ask: 'What should {name} draw on Lumpkin’s face: a cheeky wink, or big rosy cheeks?',
      options: [
        {
          icon: '😉',
          label: 'A cheeky wink',
          line: '{name} decides Lumpkin should have one eye winking. How cheeky!',
        },
        {
          icon: '😊',
          label: 'Rosy cheeks',
          line: '{name} decides Lumpkin should have big round cheeks. How jolly!',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What costume should {name} wear for Halloween: a twinkly wizard, or a friendly dinosaur?',
      options: [
        {
          icon: '🧙',
          label: 'A twinkly wizard',
          line: '{name} dresses as a twinkly wizard, with a tall hat covered in stars.',
        },
        {
          icon: '🦕',
          label: 'A friendly dinosaur',
          line: '{name} dresses as a friendly dinosaur, with a long, swishy tail.',
        },
      ],
    },
  ],
} satisfies StarterStory;
