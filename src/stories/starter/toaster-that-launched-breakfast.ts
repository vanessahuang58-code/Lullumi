import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Toast, {name}?',
  'POP! Up, up!',
  'Out the window!',
  'Flying waffles!',
  'Bagel hats!',
  'Toast rain!',
  'Hop, toaster!',
  'The dial! Moon!',
  'Click. Medium.',
  'Toast on the moon!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s time for breakfast. {name}, Lumi and Dream put some bread in Grandpa’s toaster.',
  'POP! The toast shoots up so high that it sticks to the ceiling!',
  'They try again. POP! This time, the toast flies right out the window!',
  'Lumi puts in some waffles. POP! They fly out the window like frisbees! A dog jumps up and gets one.',
  'Dream puts in some bagels. POP! They land on people’s heads, like little hats!',
  'Now the toaster won’t stop! Pop, pop, pop! Toast falls on the whole town, like rain!',
  'Then the toaster starts to shake and hop. It looks like a rocket that is about to take off!',
  '{name} looks closely at the knob on the toaster. It’s turned to MOON! That’s why the toast goes so high. The toaster is trying to send it to the moon!',
  '{name} turns the knob back. Click! The toaster stops shaking. Pop! Out comes one nice piece of toast, right onto the plate.',
  'That night, they look up at the moon with Grandpa’s telescope. There’s a piece of toast on it! It really went all the way there!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s breakfast time. {name}, Lumi the fox and Dream the bunny put two slices of bread into Grandpa’s shiny toaster.',
  'POP! The toast shoots up so high that it sticks to the ceiling! “Goodness,” says Grandpa.',
  'They try again. POP! This time the toast flies through the window, over the roof and out of sight!',
  'Lumi puts in some waffles. POP! They spin out of the window like frisbees. A dog leaps and catches one!',
  'Dream tries bagels. POP! They land on people’s heads all down the street, like hats!',
  'Now everything is flying: crumpets, muffins, a whole loaf! Toast rains down on the town square.',
  'Then the toaster starts to hop and shake on the counter, like it’s getting ready to launch itself!',
  '{name} looks closely at the dial. It doesn’t say Light or Dark. It says MOON! Grandpa turned it by mistake when he cleaned it. That’s why the toast goes so high!',
  '{name} turns the dial back to Medium. Click. The toaster calms down and pops out one perfect slice of toast.',
  'That night, they look through Grandpa’s telescope. There, on the moon, is a slice of buttered toast!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s breakfast time on a sleepy Sunday. {name}, Lumi the fox and Dream the bunny put two slices of bread into Grandpa’s shiny old toaster, push down the lever and wait, plates ready.',
  'POP! The toast shoots up so high and so fast that it sticks to the kitchen ceiling, butter side down! Grandpa looks up from his newspaper. “Goodness,” he says. “That’s keen toast.”',
  'They try again, holding their plates up high. POP! This time the toast flies straight out of the open window, over the roof, over the chimney and out of sight!',
  'Lumi puts in some waffles. POP! POP! They spin out of the window like frisbees and sail across the garden. A dog next door leaps into the air and catches one in his mouth!',
  'Dream tries a bag of bagels. POP! POP! POP! They fly down the street and land neatly on people’s heads, like little hats. The mail carrier gets a sesame one. She looks quite pleased.',
  'Now everything in the bread bin is flying: crumpets, muffins, croissants and a whole loaf, still in its bag! Toast rains down on the town square, and people run out with butter knives.',
  'Then the toaster itself starts to hop and rattle and shake on the counter, puffing out little clouds of crumbs, like a rocket getting ready to blast off. “It’s going to launch itself!” cries Dream.',
  '{name} looks very closely at the toaster’s dial. It doesn’t say Light, or Medium, or Dark. It says MOON! Grandpa turned the dial all the way round by mistake when he was polishing it.',
  '{name} carefully turns the dial back to Medium. Click. The toaster stops hopping, gives a tired little puff and pops out one perfect, golden slice of toast. Everybody cheers.',
  'That night, Grandpa sets up his telescope in the garden. {name} looks through it. There, on the big round moon, is a slice of buttered toast. And it looks like somebody has taken a bite!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s breakfast time on a sleepy Sunday morning. {name}, Lumi the fox and Dream the bunny put two slices of bread into Grandpa’s shiny old toaster, push down the lever and wait, plates and butter at the ready.',
  'POP! The toast shoots up so high and so fast that it sticks to the kitchen ceiling, butter side down! Grandpa looks up slowly from his newspaper. “Goodness,” he says. “That’s very keen toast.”',
  'They try again, holding their plates up high this time, just in case. POP! The toast flies straight out of the open window, over the roof, over the chimney and right out of sight!',
  'Lumi puts in some waffles. POP! POP! They spin out of the window like frisbees and sail across the garden. The dog next door leaps high into the air and catches one in his mouth. What a catch!',
  'Dream tries a whole bag of bagels. POP! POP! POP! They fly down the street and land neatly on people’s heads, like little round hats. The mail carrier gets a sesame one. She looks rather pleased about it.',
  'Now everything in the bread bin is flying: crumpets, muffins, croissants and a whole loaf, still in its bag! Toast rains down on the town square like a crunchy snowstorm, and people run out with butter knives and jam.',
  'Then the toaster itself starts to hop and rattle and shake on the counter, puffing out little clouds of crumbs, like a rocket getting ready to blast off. “Oh no! It’s going to launch itself!” cries Dream.',
  '{name} looks very closely at the toaster’s little dial. It doesn’t say Light, or Medium, or Dark. It says MOON! Grandpa must have turned the dial all the way round by mistake when he was polishing it.',
  '{name} carefully turns the dial back to Medium. Click. The toaster stops hopping, gives a tired little puff of crumbs and pops out one perfect, golden slice of toast. Everybody cheers, and Grandpa butters it.',
  'That night, Grandpa sets up his old telescope in the garden. {name} peers through it. There, on the big round moon, is a slice of buttered toast. And it looks very much like somebody has taken a bite out of it!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s breakfast time on a sleepy Sunday morning, and the kitchen smells of coffee. {name}, Lumi the fox and Dream the bunny put two slices of bread into Grandpa’s shiny old toaster, push down the lever and wait, plates and butter at the ready.',
  'POP! The toast shoots up so high and so fast that it sticks to the kitchen ceiling, butter side down, of course! Grandpa looks up slowly from his newspaper, then back down. “Goodness,” he says. “That’s very keen toast.”',
  'They try again, holding their plates up high this time, just in case. POP! The toast flies straight out of the open window, over the roof, over the chimney, past a surprised pigeon and right out of sight!',
  'Lumi puts in some waffles. POP! POP! They spin out of the window like frisbees and sail across the garden in a long, lazy curve. The dog next door leaps high into the air and catches one in his mouth. What a catch!',
  'Dream tries a whole bag of bagels. POP! POP! POP! They fly down the street and land neatly on people’s heads, like little round hats. The mail carrier gets a sesame one. She looks rather pleased about it and wears it all day.',
  'Now everything in the bread bin is flying: crumpets, muffins, croissants and a whole loaf, still in its bag! Toast rains down on the town square like a crunchy snowstorm, and people rush out with butter knives, honey and jam.',
  'Then the toaster itself starts to hop and rattle and shake on the counter, puffing out little clouds of crumbs from its slots, like a rocket counting down to blast off. “Oh no! It’s going to launch itself!” cries Dream, hiding behind the teapot.',
  '{name} looks very closely at the toaster’s little dial, ignoring all the chaos. It doesn’t say Light, or Medium, or Dark. It says MOON! Grandpa must have turned the dial all the way round by mistake when he was polishing it last night.',
  '{name} carefully turns the dial back to Medium. Click. The toaster stops hopping, gives a tired little puff of crumbs and pops out one perfect, golden slice of toast, landing gently on a plate. Everybody cheers, and Grandpa butters it.',
  'That night, Grandpa sets up his old brass telescope in the garden. {name} peers through it at the sky. There, on the big round moon, is a slice of buttered toast. And it looks very much as if somebody up there has taken a bite out of it!',
];

export default {
  id: 'toaster-that-launched-breakfast',
  title: 'The Toaster That Launched Breakfast',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'POP! {name}’s toast sticks to the ceiling. POP! The next slice flies over the roof! Soon waffles are flying like frisbees, bagels are landing as hats and the toaster is getting ready to blast off!',
  lesson:
    'When something goes haywire, check the simple things first, like a dial turned the wrong way.',
  artStyle:
    'Zany fever-dream picture-book art with exaggerated scale, rocket-like motion trails and crunchy textures: a cozy Sunday kitchen with a shiny chrome toaster, toast stuck butter-side-down on the ceiling, toast rocketing out of a window over the chimney past a pigeon, waffles spinning like frisbees with a dog leaping to catch one, bagels landing as hats on townsfolk, a toast snowstorm over the town square with people holding butter knives, the toaster hopping and puffing crumbs like a rocket, a dial marked Light, Medium, Dark and MOON, a brass telescope showing a bitten slice of toast on the moon. Golden toast browns, chrome silver and morning yellows, then night blue. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Silly and clear.',
  scenes: [
    'A Sunday morning kitchen; the child, Lumi the orange fox and Dream the white bunny putting bread in a shiny toaster; Grandpa with a newspaper.',
    'Toast stuck butter-side-down on the ceiling; Grandpa looking up.',
    'Toast flying out of the window over the roof and chimney past a pigeon.',
    'Waffles spinning out like frisbees; the dog next door leaping to catch one.',
    'Bagels landing as hats on people down the street; the mail carrier with a sesame bagel.',
    'Crumpets, muffins, croissants and a whole loaf raining on the town square; people with butter knives.',
    'The toaster hopping and puffing crumbs like a rocket; Dream hiding behind the teapot.',
    'A close-up of the toaster dial turned to MOON.',
    'The child turning the dial back; one perfect slice landing on a plate.',
    'Night: the child at a brass telescope; a bitten slice of toast on the moon.',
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
      ask: 'How should {name} try to catch the next breakfast: with a big plate, or a butterfly net?',
      options: [
        {
          icon: '🍽️',
          label: 'A big plate',
          line: '{name} holds up a big plate, ready. But the next thing in the toaster is waffles!',
        },
        {
          icon: '🥅',
          label: 'A butterfly net',
          line: '{name} holds up a butterfly net, ready. But the next thing in the toaster is waffles!',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} spread on the toast raining in the square: strawberry jam, or honey?',
      options: [
        {
          icon: '🍓',
          label: 'Strawberry jam',
          line: '{name} spreads strawberry jam on a slice that landed nearby. Yum! Then a rattle comes from the kitchen…',
        },
        {
          icon: '🍯',
          label: 'Honey',
          line: '{name} drizzles honey on a slice that landed nearby. Yum! Then a rattle comes from the kitchen…',
        },
      ],
    },
  ],
} satisfies StarterStory;
