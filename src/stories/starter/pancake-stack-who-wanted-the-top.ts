import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Spin, {name}, spin!',
  'Buttermilk on top!',
  'Blueberry on top!',
  'Banana on top!',
  'Chocolate Chip on top!',
  'Tiny one on top!',
  'Wobble, wobble…',
  '“My turn!”',
  'TIMBER!',
  'Five butter hats.',
  'Everyone on top!',
  '“ON TOP!”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is at a diner for breakfast. A diner is a place to eat. {name} spins on a stool. The pancakes sizzle on the grill!',
  'Flip! Hal the cook puts a pancake on a plate. His name is Buttermilk. He has some butter on his head, like a hat. “I’m on top!” he says.',
  'Flip! Here comes Blueberry! She lands on Buttermilk’s head. Now SHE is on top. “Hey!” says Buttermilk. “I was here first!”',
  'Flip! Here comes Banana! Now he’s on top. Banana on Blueberry on Buttermilk! Nobody wants to be on the bottom.',
  'Flip! Here comes Chocolate Chip! Chocolate Chip on Banana on Blueberry on Buttermilk! It’s getting very tall!',
  'Now a tiny pancake climbs up. “Excuse me. Sorry. Excuse me.” Her name is Silver Dollar. She sits on the very top!',
  'Uh-oh. The pancakes are too tall now. Wobble, wobble! The butter slides off. The blueberries roll away!',
  '“It’s MY turn to be on top!” shouts Buttermilk. He wiggles out from the bottom. Now they all push and climb at once!',
  'CRASH! They all fall down! Pancakes fly everywhere! One lands on a man’s head. It looks like a hat!',
  '{name} picks up all five pancakes. They each want to be on top with the butter. So {name} cuts the butter into five little hats, one for each of them.',
  'Then {name} puts the pancakes down like stairs. Now nobody is under anybody! They’re ALL on top!',
  'Flip! Here comes a new pancake. “Where do I go?” it asks. And they all shout, “ON TOP!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Sunday morning at the Blue Spoon Diner. {name} spins on a red stool at the counter. The jukebox plays. The griddle sizzles.',
  'Flip! Hal the cook slides a pancake onto a plate with a pat of butter on top, like a hat. “Order up!” “I’m on top!” says Buttermilk.',
  'Flip! Blueberry lands right on top. Blueberry on Buttermilk! “Hey!” says Buttermilk. “I was here FIRST!” Nobody wants the bottom.',
  'Flip! Banana jumps on top. Banana on Blueberry on Buttermilk! “Me on top!” says Banana. And nobody wants the bottom.',
  'Hal’s favorite song comes on, so he flips extra high. Chocolate Chip on Banana on Blueberry on Buttermilk! And nobody wants the bottom!',
  'A tiny pancake climbs up politely. “Excuse me. Pardon me. So sorry.” Silver Dollar on Chocolate Chip on Banana on Blueberry on Buttermilk!',
  'The stack is taller than the syrup jug. Wobble, wobble! The butter hat slides down. Maple syrup drips. Blueberries roll across the counter!',
  '“My turn on top!” shouts Buttermilk, wriggling out from the bottom. “No, mine!” “Mine!” Everyone swaps at once!',
  'TIMBER! Pancakes fly! One lands on the jukebox. One lands on a stool. One lands on the head of a man reading the newspaper.',
  '{name} gathers up the pancakes and looks at the butter. One pat, five pancakes. So {name} cuts it into five little butter hats.',
  'Then {name} lays the pancakes out like a staircase, each one leaning on the next. Now every pancake is on top, with its own butter hat!',
  '“Order up!” calls Hal. A new pumpkin pancake lands. “Where do I go?” Everyone shouts, “ON TOP!” The newspaper man says, “Coffee, please. Just coffee.” At Hal’s diner, a pancake that can talk is for stacking, never for eating.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Sunday morning at the Blue Spoon Diner. {name} spins on a red stool at the long counter. The jukebox plays an old song. The big griddle sizzles. A man reads his newspaper.',
  'Flip! Hal the cook slides a golden pancake onto a plate, with a pat of butter on top like a little yellow hat. “Order up!” “I’m on top!” says Buttermilk, very pleased.',
  'Flip! Blueberry lands right on top. Blueberry on Buttermilk! “Hey!” grumbles Buttermilk. “I was here FIRST! That’s my butter hat!” But nobody, nobody wants the bottom.',
  'Flip! Banana jumps on top. Banana on Blueberry on Buttermilk! “Me on top!” says Banana. The butter hat moves up again. And nobody, nobody wants the bottom.',
  'Hal’s favorite song comes on the jukebox, so he flips extra high. Chocolate Chip on Banana on Blueberry on Buttermilk! “Me on top!” And nobody, nobody wants the bottom!',
  'A tiny pancake climbs up, very politely. “Excuse me. Pardon me. So sorry. Coming through.” Silver Dollar on Chocolate Chip on Banana on Blueberry on Buttermilk!',
  'Now the stack is taller than the syrup jug. Wobble, wobble, wobble! The butter hat slides down the side. Maple syrup drips. Blueberries roll across the counter like marbles!',
  '“My turn on top!” shouts Buttermilk, wriggling out from the very bottom. “No, mine!” “Mine!” “Excuse me, mine!” Every pancake tries to swap at once!',
  'TIMBER! Pancakes fly through the diner! One lands on the jukebox. One lands on a spinning stool. And one lands, flop, right on the head of the man reading the newspaper.',
  '{name} gathers up all the pancakes and looks at the little pat of butter. One butter hat, five pancakes. No wonder! So {name} cuts the butter into five tiny butter hats.',
  'Then {name} lays the pancakes out in a fan, like a staircase, each one leaning on the next. Now every single pancake is on top, wearing its own butter hat. And everyone holds someone up.',
  '“Order up!” calls Hal. A brand-new pumpkin pancake lands. “Um, where do I go?” Everyone shouts, “ON TOP!” And the newspaper man, still wearing his pancake, says, “Coffee, please. Just coffee.” At Hal’s diner, a pancake that can talk is for stacking, never for eating.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Sunday morning at the Blue Spoon Diner. {name} spins on a red stool at the long counter. The jukebox plays an old song. The big flat griddle sizzles. A man reads his newspaper and does not look up.',
  'Flip! Hal the cook slides a golden pancake onto a plate, with a pat of butter on top like a little yellow hat. “Order up!” he calls. “I’m on top!” says Buttermilk, very pleased with himself.',
  'Flip! Blueberry lands right on top. Blueberry on Buttermilk! “Hey!” grumbles Buttermilk. “I was here FIRST! That’s my butter hat!” But nobody, nobody, NOBODY wants the bottom.',
  'Flip! Banana jumps on top with a squish. Banana on Blueberry on Buttermilk! “Me on top!” says Banana. The butter hat moves up again. And nobody, nobody, NOBODY wants the bottom.',
  'Hal’s favorite song comes on the jukebox, so he hums and flips extra high. Chocolate Chip on Banana on Blueberry on Buttermilk! “Me on top!” And nobody, nobody, NOBODY wants the bottom!',
  'A tiny pancake climbs up, very, very politely. “Excuse me. Pardon me. So sorry. Coming through.” Silver Dollar on Chocolate Chip on Banana on Blueberry on Buttermilk! Phew!',
  'Now the stack is taller than the syrup jug and the ketchup bottle. Wobble, wobble, wobble! The butter hat slides down the side. Maple syrup drips. Blueberries roll across the counter like marbles!',
  '“My turn on top!” shouts Buttermilk, wriggling out from the very bottom. “No, mine!” “Mine!” “Excuse me, terribly sorry, but mine!” Every pancake tries to swap at once!',
  'TIMBER! Pancakes fly through the whole diner! One lands on the jukebox. One lands on a spinning stool and goes round and round. And one lands, flop, right on the head of the man reading the newspaper.',
  '{name} gathers up all the pancakes and looks at the little pat of butter. One butter hat, five pancakes. No wonder everybody wanted the top! So {name} cuts the butter into five tiny butter hats.',
  'Then {name} lays the pancakes out in a fan, like a staircase, each one leaning on the next. Now every single pancake is on top, wearing its own butter hat. And every pancake holds someone else up.',
  '“Order up!” calls Hal. A brand-new pumpkin pancake lands on the plate. “Um, where do I go?” Everyone shouts, “ON TOP!” And the newspaper man, still wearing his pancake like a beret, says, “Coffee, please. Just coffee.” At Hal’s diner, a pancake that can talk is for stacking, never for eating.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s Sunday morning at the Blue Spoon Diner. {name} spins on a red stool at the long counter. The jukebox plays an old song, the big flat griddle sizzles, and the whole place smells like butter. A man reads his newspaper and does not look up.',
  'Flip! Hal the cook slides a golden pancake onto a plate, with a pat of butter on top like a little yellow hat. “Order up!” he calls, ringing the silver bell. “I’m on top!” says Buttermilk, very pleased with himself.',
  'Flip! Blueberry lands right on top. Blueberry on Buttermilk! “Hey!” grumbles Buttermilk from underneath. “I was here FIRST! That’s my butter hat!” But nobody, nobody, NOBODY wants the bottom.',
  'Flip! Banana jumps on top with a soft squish. Banana on Blueberry on Buttermilk! “Me on top!” says Banana, wearing the butter hat now. And nobody, nobody, NOBODY wants the bottom.',
  'Hal’s favorite song comes on the jukebox, so he hums along and flips extra high, the way he always does. Chocolate Chip on Banana on Blueberry on Buttermilk! “Me on top!” And nobody, nobody, NOBODY wants the bottom!',
  'A tiny pancake, no bigger than a coin, climbs up very, very politely. “Excuse me. Pardon me. So sorry. Coming through.” Silver Dollar on Chocolate Chip on Banana on Blueberry on Buttermilk! Phew!',
  'Now the stack is taller than the syrup jug and the ketchup bottle put together. Wobble, wobble, wobble! The butter hat slides down the side. Maple syrup drips like slow gold. Blueberries roll across the counter like marbles!',
  '“My turn on top!” shouts Buttermilk, wriggling out from the very bottom. “No, mine!” “Mine!” “Excuse me, terribly sorry, but I believe it’s mine!” Every pancake tries to swap places at exactly the same time!',
  'TIMBER! Pancakes fly through the whole diner! One lands on the jukebox, which skips. One lands on a spinning stool and goes round and round. And one lands, flop, right on the head of the man reading the newspaper.',
  '{name} gathers up all the pancakes, one by one, and looks hard at the little pat of butter. One butter hat, five pancakes. No wonder everybody wanted the top! So {name} cuts the butter into five tiny butter hats.',
  'Then {name} lays the pancakes out in a fan, like a staircase, each one leaning on the next. Now every single pancake is on top, wearing its very own butter hat. And every pancake is holding someone else up, too.',
  '“Order up!” calls Hal, ringing the bell. A brand-new pumpkin pancake lands on the plate. “Um, where do I go?” Everyone shouts, “ON TOP!” And the newspaper man, still wearing his pancake like a beret, says, “Coffee, please. Just coffee.” At Hal’s diner, a pancake that can talk is for stacking, never for eating.',
];

export default {
  id: 'pancake-stack-who-wanted-the-top',
  title: 'The Pancakes Who All Wanted the Top',
  mood: 'daytime',
  genre: 'cultures',
  voice: 'cumulative',
  touches: ['silly-food', 'pile-up'],
  blurb:
    'At an American diner on a Sunday morning, every pancake wants to be on top, under the butter hat. The stack gets taller and wobblier until TIMBER! Then {name} finds a way for everyone to be on top.',
  lesson: 'When there is only one best spot, share it so everyone gets a turn.',
  artStyle:
    'Retro, cheerful picture-book art in bold flat color with halftone dots and chunky outlines, like a 1950s diner menu come to life. A shiny diner with a long counter, red spinning stools, a chrome jukebox glowing with colored lights, a big flat griddle, a syrup jug of maple syrup, a ketchup bottle and a silver order bell. The pancakes are thick and golden with expressive faces: grumpy Buttermilk with a frown, Blueberry dotted with berries, Banana with banana-slice cheeks, Chocolate Chip with a cheeky grin, and Silver Dollar, tiny and very polite, with little round glasses. The butter pat is a little yellow hat. Hal the cook is tall with a paper cap and a spatula; the man with the newspaper never looks up. Palette: diner red, mint green, golden yellow and chrome silver. Bouncy, noisy and funny.',
  scenes: [
    'The child spinning on a red stool at a diner counter; the jukebox glowing.',
    'Hal flipping Buttermilk onto a plate; a butter pat hat on top.',
    'Blueberry landing on top; Buttermilk grumbling underneath.',
    'Banana jumping onto the stack; the butter hat moving up.',
    'Hal humming to the jukebox, flipping Chocolate Chip high in the air.',
    'Tiny Silver Dollar climbing politely to the top of the stack.',
    'The tall wobbly stack, butter sliding, syrup dripping, blueberries rolling.',
    'Buttermilk wriggling out from the bottom; every pancake swapping at once.',
    'TIMBER! Pancakes flying; one on the jukebox, one on the newspaper man’s head.',
    'The child cutting one butter pat into five tiny butter hats.',
    'The pancakes fanned out like a staircase, each wearing a butter hat.',
    'A new pumpkin pancake arriving; everyone shouting; the newspaper man asking for coffee.',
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
      ask: 'Should {name} ask Hal for one more pancake, or say “No more”?',
      options: [
        {
          icon: '☝️',
          label: 'One more!',
          line: '“One more, please!” says {name}.',
        },
        {
          icon: '✋',
          label: 'No more!',
          line: '“No more!” says {name}. Too late.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Pancakes everywhere! What should {name} do first?',
      options: [
        {
          icon: '🙌',
          label: 'Catch them',
          line: '{name} catches one, two, three… four… five!',
        },
        {
          icon: '🧊',
          label: 'Shout “Freeze!”',
          line: '“FREEZE!” shouts {name}. Every pancake stops.',
        },
      ],
    },
  ],
} satisfies StarterStory;
