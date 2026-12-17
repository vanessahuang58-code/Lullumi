import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Movie night, {name}!',
  'Pop! Pop! No stop!',
  'Up, up! Oh, Dream!',
  'Out the door!',
  'Popcorn snow!',
  'Wheee! Slide!',
  'Big wave! Run!',
  'Hic? Who is that?',
  'BOO! Stop!',
  'Hic! Plop!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Movie night! {name} fills the pot. Lumi can’t wait!',
  'Pop, pop, pop! It will not stop!',
  'Popcorn to the top! Where is Dream?',
  'Out the window, down the street!',
  'White like snow. A popcorn snowman!',
  'Kids slide. Ducks ride. Pop, pop, pop!',
  'A big popcorn wave! Run, run, run!',
  '“Hic!” A baby dragon under the stove!',
  '{name} says “BOO!” The hiccups stop!',
  'Movie time! One last hic. Plop!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s movie night! {name}, Lumi and Dream put corn in the pot. They sit with a bowl, and they wait quite a lot. Lumi can never wait for snacks.',
  'Pop! Pop, pop, POP! The lid flies off the top. Pop, pop, pop! It will NOT stop!',
  'It fills up the kitchen, from floor up to light. Lumi munches and munches. Dream is stuck tight! “Just one more bite!” says Lumi.',
  'It pours out the window and down every stair, a buttery river. It’s everywhere! Pop, pop, pop!',
  'The street turns all white, like the first winter snow. A dog digs a tunnel. Where did that dog go?',
  'Kids slide down on trays. Ducks ride popcorn boats. The ice cream van is buried, but its music still floats.',
  'Then a big popcorn wave rolls into town. “Run!” shouts the mayor, in her slippers and gown.',
  'Crunch, crunch! “Shh, Lumi!” “Hic!” {name} peeks under the stove, way down low. A baby dragon! Each hic makes the pot glow. Hic, POP!',
  '{name} tiptoes close and shouts a big “BOO!” The hiccups stop, and the popping stops too!',
  'The town watches the movie, all cozy and snug. One last “hic!” One popcorn lands, plop, in Grandma’s mug. Lumi is full. Almost.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s movie night, the best night of all! {name}, Lumi and Dream pour corn in the pot. They sit by the stove with the biggest bowl, and they wait, and they wait, and they wait a lot. Lumi, who has never once waited patiently for a snack, is already licking those whiskers.',
  'Pop! Pop, pop, POP! The lid gives a CLANG! It flies off the pot with a bump and a bang. The popcorn spills over, a fluffy white flop. Pop, pop, pop! It will NOT stop!',
  'It fills up the kitchen, up past every shelf, right up to the ceiling, all by itself! Lumi munches and munches, with cheeks like a ball. But Dream is buried, ears, whiskers and all! “Just one more handful,” says Lumi, every single time.',
  'It pours out the windows, it slides down the stairs, it squeezes through cat flaps and tumbles on chairs. A buttery river rolls down to the shop. Pop, pop, pop! It will NOT stop!',
  'The whole street turns white, like the first winter snow. The neighbors make snowmen, all in a row. A dog digs a tunnel, then pops out with glee, in a fluffy white beard for the whole street to see!',
  'Kids slide down the hills on their trays. Whoosh! Crunch! The ducks ride on rafts, and they nibble their lunch. The ice cream van’s buried right up to the top. Pop, pop, pop! It will NOT stop!',
  'Then a giant wave rises, all crunchy and white, and rolls toward the cinema with all of its might! “Run!” shouts the mayor, in slippers so pink. So everyone runs, faster than you can blink.',
  'Back in the kitchen, Lumi is crunching so loudly that nobody can hear a thing. “Shh, Lumi!” says {name}. Lumi stops, mid-crunch. And in the quiet, {name} hears a small sound. “Hic!” It comes from under the stove, near the ground. A baby dragon! Each hic puffs warm heat up into the pot. Hic, POP! Hic, POP! So that’s what it’s got!',
  '{name} creeps up on tiptoe, as quiet as a mouse, then shouts a big “BOO!” that rings round the house. The dragon jumps up, and the hiccups go… stop. Pop… pop… pop. Then not one single pop.',
  'That night the whole town shares the movie, all snug, in a big popcorn fort, with a blanket and rug. The dragon cuddles {name}. Then… “Hic!” One last pop! One popcorn sails over, and lands in Grandma’s tea. Plop! And Lumi? Lumi is full at last. Well, almost.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s movie night, the very best night of the week! {name}, Lumi the fox and Dream the bunny pour corn in the pot. They sit by the stove with the biggest bowl in the house, and they wait, and they wait, and they wait quite a lot. Lumi, who has never once waited patiently for a snack, is already licking those whiskers.',
  'Pop! Pop, pop, POP! The lid gives a CLANG! It flies off the pot with a bump and a bang. The popcorn spills over the side, plop after plop, like a fluffy white mountain. Pop, pop, pop! It will NOT stop!',
  'It fills up the kitchen, up past every shelf, right up to the light and the ceiling itself! Lumi munches and munches, with cheeks round as a ball. But poor Dream is buried, ears, whiskers and all! “Just one more handful,” says Lumi, every single time.',
  'It pours out the windows, it slides down the stairs, it squeezes through cat flaps and tumbles on chairs. A buttery river rolls down past the shop, through the gate, down the street. Pop, pop, pop! It will NOT stop!',
  'The whole street turns white, like the first winter snow. The neighbors make snowmen with raisins, all in a row. A dog digs a tunnel, then pops out with glee, in a fluffy white beard for the whole street to see!',
  'Kids slide down the hills on their trays. Whoosh! Crunch! The ducks ride on popcorn rafts, nibbling their lunch. The ice cream van’s buried right up to the top, but its tune still tinkles. Pop, pop, pop! It will NOT stop!',
  'Then a giant wave rises, all crunchy and white, and rolls toward the cinema with all of its might! “Popcorn wave! Run!” shouts the mayor, in slippers so pink. So everyone runs, faster than you can blink.',
  'Back in the kitchen, Lumi is crunching so loudly that nobody can hear a thing. “Shh, Lumi!” says {name}. Lumi stops, mid-crunch. And in the quiet, {name} hears a small sound. “Hic!” It comes from under the stove, near the ground. {name} lies flat and peeks. A baby dragon! Each hic puffs warm heat up into the pot. Hic, POP! Hic, POP! So that’s what it’s got!',
  '{name} creeps up on tiptoe, as quiet as a mouse, holds one big breath, and shouts “BOO!” through the house. The dragon jumps up, and the hiccups go… stop. Pop… pop… pop. Then not one single pop.',
  'That night the whole town shares the movie, all snug, in a big popcorn fort, with a blanket and rug. The baby dragon cuddles up close to {name}. Then… “Hic!” One last pop! One popcorn sails over, and lands in Grandma’s tea. Plop! And Lumi? Lumi is full at last. Well, almost.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s movie night, the very best night of the week! {name}, Lumi the fox and Dream the bunny pour a cup of corn in the pot. They sit by the stove with the biggest bowl in the house, ready and drooling, and they wait, and they wait, and they wait quite a lot. Lumi, who has never once waited patiently for a snack, is already licking those whiskers.',
  'Pop! Pop, pop, POP! The lid gives a CLANG! It flies off the pot with a bump and a bang. The popcorn spills over the side, plop after plop, like a fluffy volcano of butter. Pop, pop, pop! It will NOT stop!',
  'It fills up the kitchen, up past every shelf, right up to the light and the ceiling itself! Lumi munches and munches, with cheeks round as a ball, as fast as a hamster. But poor Dream is buried, ears, whiskers and all! “Just one more handful,” says Lumi, every single time.',
  'It pours out the windows, it slides down the stairs, it squeezes through cat flaps and tumbles on chairs. A buttery river rolls down past the shop, through the gate and along the whole street. Pop, pop, pop! It will NOT stop!',
  'The whole street turns white, like the first winter snow. The neighbors make snowmen with raisin eyes, all in a row, and lie down to make popcorn angels. A dog digs a tunnel, then pops out with glee, in a fluffy white beard for the whole street to see!',
  'Kids slide down the hills on their trays and saucepan lids. Whoosh! Crunch! The ducks ride on popcorn rafts, nibbling their lunch. The ice cream van’s buried right up to the top, but its tune still tinkles from somewhere below. Pop, pop, pop! It will NOT stop!',
  'Then a giant wave rises, all crunchy and white, rustling like a thousand paper bags, and rolls toward the cinema on Main Street with all of its might! “Popcorn wave! Run!” shouts the mayor, in slippers so pink. So everyone runs, faster than you can blink.',
  'Back in the kitchen, Lumi is crunching so loudly that nobody can hear a thing. “Shh, Lumi!” says {name}. Lumi stops, mid-crunch. And in the quiet, {name} hears a small sound. “Hic!” It comes from under the stove, near the ground. {name} lies flat on the floor and peeks. A baby dragon, warm and pink! Each hic puffs warm heat up into the pot. Hic, POP! Hic, POP! So that’s what it’s got!',
  '{name} creeps up on tiptoe, as quiet as a mouse, holds one big breath, and shouts “BOO!” through the house. The dragon jumps so high it bumps the stove, and the hiccups go… stop. Pop… pop… pop. And all over town, not one single pop.',
  'That night the whole town shares the movie, all snug, in a big popcorn fort in the square, with a blanket and rug. The baby dragon cuddles up close to {name}. Then… “Hic!” Just one last pop! One popcorn sails over the crowd, and lands in Grandma’s tea. Plop! And Lumi? Lumi is full at last. Well, almost.',
];

export default {
  id: 'popcorn-that-wouldnt-stop-popping',
  title: 'The Popcorn That Wouldn’t Stop Popping',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'On movie night, the popcorn pops and pops and doesn’t stop. It fills the kitchen, pours down the street like snow and rolls toward the cinema in a giant popcorn wave!',
  lesson:
    'When everything goes bananas, stop and listen: the cause might be very small and very sweet.',
  artStyle:
    'Fever-dream comic picture-book art with exaggerated scale and rich buttery textures: a cozy kitchen with a pot erupting popcorn like a fluffy volcano, popcorn filling the room to the ceiling with a bunny buried to her ears, a buttery popcorn river pouring out of windows and a cat flap, a street white like snow with popcorn angels and snowmen, kids sledding on trays, ducks on popcorn rafts, a buried ice cream van, a giant popcorn wave rolling toward a cinema, a tiny pink baby dragon hiccuping under the stove, a popcorn fort movie night. Butter yellow, cream white, cozy reds and night blue. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Funny and clear.',
  scenes: [
    'A cozy kitchen on movie night; the child, Lumi the orange fox and Dream the white bunny with a big pot and a huge bowl.',
    'Popcorn erupting from the pot like a fluffy volcano.',
    'Popcorn filling the kitchen to the ceiling; Dream buried to her ears; Lumi’s cheeks bulging.',
    'A popcorn river pouring out of windows and the cat flap, down the steps.',
    'A street white with popcorn; neighbors making popcorn angels and snowmen.',
    'Kids sledding on trays down popcorn hills; ducks on popcorn rafts; a buried ice cream van.',
    'A giant popcorn wave rolling toward the cinema; the mayor running in slippers.',
    'The child peeking under the stove at a tiny pink hiccuping baby dragon.',
    'The child saying BOO; the dragon jumping; the popping stopping.',
    'A town popcorn fort movie night; one popcorn landing in Grandma’s tea.',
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
      ask: 'How should {name} rescue Dream from the popcorn: dig her out, or eat a tunnel to her?',
      options: [
        {
          icon: '🥄',
          label: 'Dig her out',
          line: '{name} digs with a big spoon until Dream’s nose pops out. “Thank you!”',
        },
        {
          icon: '😋',
          label: 'Eat a tunnel',
          line: '{name} munches a tunnel all the way to Dream. Crunch, crunch, hello!',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} ride down the popcorn hill: a tray, or a big saucepan lid?',
      options: [
        {
          icon: '🛷',
          label: 'A tray',
          line: '{name} zooms down on a tray. Wheee! Then {name} sees something big coming.',
        },
        {
          icon: '🍳',
          label: 'A saucepan lid',
          line: '{name} spins down on a saucepan lid. Wheee! Then {name} sees something big coming.',
        },
      ],
    },
  ],
} satisfies StarterStory;
