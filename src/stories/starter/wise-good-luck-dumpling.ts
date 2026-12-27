import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Red paper, red doors.',
  'Fold, fold, a coin!',
  '“Hmmmm.” Whoa!',
  'Kite stuck. “Hmmmm.” Whoa!',
  'Grumpy Jiujiu. Whoa!',
  'A big round table.',
  'Lingling is scared.',
  'Bunny ears! BANG! Whoa!',
  'Who needs the luck?',
  'Round and round.',
  '{name} says, “Whoa!”',
  'Goodnight, Jin.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s New Year’s Eve in China. {name} and Dream the bunny are at Laolao’s house. Laolao means Grandma. There’s red paper on all the doors.',
  'Laolao makes dumplings. They’re little bags of dough with food inside. She hides a shiny coin in one of them. Whoever finds it will have good luck!',
  'Then one dumpling opens its eyes! It’s the one with the coin inside. “Hmmm,” it says. “Hello. My name is Jin.” Whoa! It can talk!',
  'Cousin Hao’s kite is stuck in a tree. He pulls very hard, but it won’t come out. “Hmmm,” says Jin. “Don’t pull.” Hao lets go a little. The wind blows the kite free! Whoa!',
  'Uncle Jiujiu is grumpy. “Hmmm,” says Jin. “Maybe he wants someone to ask him to play.” So {name} asks him. And Jiujiu smiles! Whoa!',
  'Now it’s time for a big dinner. The whole family sits at a round table. Jin sits on a little plate, next to {name}.',
  'But little Lingling is hiding under the table. There will be fireworks soon, and she’s scared of the loud bangs.',
  '“Hmmm,” says Jin. “Put your hands over your ears, like bunny ears. Then look for the colors.” BANG! “Red! Gold!” says Lingling. She’s not scared now! Whoa!',
  'Now, who should get the lucky coin? “Hmmm,” says Jin. “Give it to the one who needs it most.” Everyone thinks.',
  '“Hao needs it for his kite,” says Lingling. “Lingling needs it, because she was brave,” says Jiujiu. They pass the coin around and around the table.',
  'The coin goes to everybody! “Hmmm,” says Jin. “When you share good luck, it gets bigger.” “Whoa!” says {name}.',
  'It’s late now. Jin falls asleep in a teacup by the window. The moon is shining. Goodnight, little Jin.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Listen, {name}. It is the last night of the old year in Beijing, and Laolao’s courtyard house is dressed in red paper, from the doors to the windows.',
  'Laolao folds dumplings shaped like little gold ingots, counting every one. Into one dumpling she tucks a shiny coin. Whoever finds it gets good luck all year.',
  '“…ninety-nine, one hundred, one hundred and one?” The coin dumpling has opened its eyes. “Hmmmm,” it says, very slowly. “Good evening. I am Jin.” Whoa!',
  'Cousin Hao’s kite is stuck in the jujube tree. He pulls and pulls. “Hmmmm,” says Jin. “Let the string go loose.” The breeze lifts the kite free. Whoa!',
  'Uncle Jiujiu is grumpy, lining up his chopsticks just so. “Hmmmm,” says Jin. “Grumpy people are often waiting to be asked.” So {name} asks him to play. Whoa!',
  'Then everyone squeezes around the big round table for the reunion dinner. Steam rises. Jin sits on a saucer of honor, not on a plate.',
  'But little Lingling slips under the table. Midnight is coming, and with it, fireworks. “They’re so LOUD,” she whispers.',
  '“Hmmmm,” says Jin. “Make bunny ears over your ears, like Dream. Count the colors, not the bangs.” BANG! “Red! Gold! Green!” Whoa!',
  'Now, who should get the lucky coin? “Hmmmm,” says Jin. “Give it to whoever needs it most.” Everyone thinks hard.',
  '“Hao, for his kite,” says Lingling. “Lingling, for being brave,” says Jiujiu. Hand to hand, the coin goes round the round table.',
  'It comes back to the middle. “Hmmmm,” says Jin. “Luck grows when you pass it on. And tonight, everyone was together.” {name} whispers, “Whoa.”',
  'Jin falls asleep in a teacup on the windowsill. Dream looks up at the moon, hoping her cousin is waving. Goodnight, wise little Jin.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Listen, {name}. It is the last night of the old year in Beijing. Laolao’s courtyard house is dressed for luck: red paper cuttings on the windows, red rhyming poems beside the doors, and a lucky sign hung upside down.',
  'In the kitchen, Laolao folds dumplings shaped like little gold ingots, and she counts every single one out loud. Into one dumpling she tucks a shiny coin. Whoever finds it, the old story says, gets good luck all year.',
  '“…ninety-nine, one hundred, one hundred and ONE?” Laolao frowns. The coin dumpling has opened its eyes. “Hmmmm,” it says, so slowly that everybody leans in. “Good evening. I am Jin.” Whoa!',
  'Out in the courtyard, Cousin Hao’s kite is stuck in the bare jujube tree. He pulls and he pulls. “Hmmmmmm,” says Jin, and while everyone waits, Hao stops pulling. “Let the string go loose.” A breeze lifts the kite free. Whoa!',
  'Uncle Jiujiu is grumpy, lining up his chopsticks exactly straight. The cousins tiptoe past. “Hmmmm,” says Jin. “Grumpy people are often waiting to be asked.” So {name} asks Jiujiu to fold a dumpling. He folds one shaped like a tiny mouse! Whoa!',
  'Then everyone squeezes around the big round table for the reunion dinner, the most important meal of the whole year. Steam rises, chopsticks click, and the room is warm and loud. Jin sits on a saucer of honor, far from anyone’s plate.',
  'But little Lingling slips under the tablecloth. Midnight is coming, and with it, fireworks. “They’re so LOUD,” she whispers, hugging her knees.',
  '“Hmmmmmm,” says Jin, so long that Lingling peeks out to see if Jin fell asleep. “Make bunny ears over your ears, like Dream. Count the colors, not the bangs.” BANG! “Red! Gold! Green!” Lingling laughs. Whoa!',
  'Now, who should get the lucky coin? Everyone looks at Jin. “Hmmmm,” says Jin. “Give it to whoever needs it most.” The whole table goes quiet, thinking.',
  '“Hao should have it, for his kite,” says Lingling. “Lingling, for being brave,” says Jiujiu. “Jiujiu, for the mouse,” says Hao. Hand to hand to hand, the coin goes round and round the round table.',
  'At last it comes back to the middle. “Hmmmm,” says Jin. “You see? Luck grows when you pass it on. And everyone here was lucky tonight already. You were together.” {name} whispers it first: “Whoa.”',
  'Laolao tucks the coin into a red envelope for next year. Jin falls asleep in a teacup on the windowsill, under the red paper flowers. Dream looks up at the moon, hoping her cousin is waving. Goodnight, wise little Jin.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Listen, {name}. It is the last night of the old year in Beijing, and the lanes are full of happy noise. Laolao’s courtyard house is dressed for luck: red paper cuttings on the windows, red rhyming poems beside the doors, and a lucky sign hung upside down.',
  'In the kitchen, Laolao folds dumplings shaped like little gold ingots, and she counts every single one out loud, because Laolao counts everything. Into one dumpling she tucks a shiny coin. Whoever finds it, the old story says, gets good luck all year.',
  '“…ninety-nine, one hundred, one hundred and ONE?” Laolao frowns and counts again. The coin dumpling has opened its eyes. “Hmmmm,” it says, so slowly that everybody leans in close. “Good evening. I am Jin.” Whoa!',
  'Out in the courtyard, Cousin Hao’s kite is stuck in the bare jujube tree. He pulls and he pulls. “Hmmmmmm,” says Jin, and while everyone waits for the rest, Hao stops pulling. “Let the string go loose.” A soft breeze lifts the kite free. Whoa!',
  'Uncle Jiujiu is grumpy, lining up his chopsticks exactly straight. The cousins tiptoe past. “Hmmmm,” says Jin. “Grumpy people are often only waiting to be asked.” So {name} asks Jiujiu to fold a dumpling. He folds one shaped like a tiny mouse, with a tail! Whoa!',
  'Then everyone squeezes around the big round table for the reunion dinner, the most important meal of the whole year, when families come home from near and far. Steam rises, chopsticks click, and the room is warm and loud. Jin sits on a saucer of honor, far from anyone’s plate.',
  'But little Lingling slips under the tablecloth. Midnight is coming, and with it, the fireworks that chase the old year away. “They’re so LOUD,” she whispers, hugging her knees in the dark.',
  '“Hmmmmmm,” says Jin, so long that Lingling peeks out to see if Jin has fallen asleep. “Make bunny ears over your ears, like Dream. Count the colors, not the bangs.” BANG! “Red! Gold! Green! Silver!” Lingling laughs. Whoa!',
  'Now, who should get the lucky coin? Everyone looks at Jin. “Hmmmm,” says Jin, and the whole table holds its breath. “Give it to whoever needs it most.” The room goes quiet, thinking.',
  '“Hao should have it, for his kite,” says Lingling. “Lingling, for being brave,” says Jiujiu. “Jiujiu, for the mouse,” says Hao. “{name}, for asking,” says Laolao. Hand to hand to hand, the coin goes round and round the round table.',
  'At last it comes back to the middle. “Hmmmm,” says Jin. “You see? Luck grows when you pass it on. And everyone here was lucky tonight already. You were together.” {name} whispers it first, and then everyone: “Whoa.”',
  'Laolao tucks the coin into a red envelope for next year, and counts her family one more time: all here. Jin falls asleep in a teacup on the windowsill, under the red paper flowers. Dream looks up at the moon, hoping her cousin is waving. Goodnight, wise little Jin.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Listen, {name}. It is the last night of the old year in Beijing, and the narrow lanes are full of happy noise. Laolao’s courtyard house is dressed for luck: red paper cuttings on the windows, red rhyming poems beside the doors, and the lucky sign for good fortune hung upside down, so that luck will “arrive.”',
  'In the kitchen, Laolao folds dumplings shaped like little gold ingots, the old money of long ago, and she counts every single one out loud, because Laolao counts everything: stairs, buttons, grandchildren. Into one dumpling she tucks a shiny coin. Whoever finds it, the old story says, gets good luck all year.',
  '“…ninety-nine, one hundred, one hundred and ONE?” Laolao frowns and counts again. The coin dumpling has opened its eyes. “Hmmmm,” it says, so slowly that everybody leans in close, closer, closest. “Good evening. I am Jin.” Whoa!',
  'Out in the courtyard, Cousin Hao’s kite is stuck in the bare jujube tree. He pulls and he pulls, and the string gets tighter. “Hmmmmmm,” says Jin, and while everyone waits for the rest, Hao forgets to pull. “Let the string go loose.” A soft breeze lifts the kite free. Whoa!',
  'Uncle Jiujiu is grumpy, lining up his chopsticks exactly straight and sighing at the noise. The cousins tiptoe past. “Hmmmm,” says Jin. “Grumpy people are often only waiting to be asked.” So {name} asks Jiujiu to fold a dumpling. He folds one shaped like a tiny mouse, with a tail and two ears! Whoa!',
  'Then everyone squeezes around the big round table for the reunion dinner, the most important meal of the whole year, when families travel home from near and far just to sit together. Steam rises, chopsticks click, and the room is warm and loud. Jin sits on a saucer of honor, far from anyone’s plate.',
  'But little Lingling slips under the tablecloth. Midnight is coming, and with it, the fireworks that chase the old year away with a crackle and a boom. “They’re so LOUD,” she whispers, hugging her knees in the red-tinted dark.',
  '“Hmmmmmm,” says Jin, so long that Lingling peeks out to see if Jin has fallen asleep, and forgets to be scared for a moment. “Make bunny ears over your ears, like Dream. Count the colors, not the bangs.” BANG! “Red! Gold! Green! Silver!” Lingling laughs. Whoa!',
  'Now, who should get the lucky coin? Everyone looks at Jin. “Hmmmm,” says Jin, and the whole table holds its breath, even Jiujiu. “Give it to whoever needs it most.” The room goes quiet, everyone thinking about everyone else.',
  '“Hao should have it, for his kite,” says Lingling. “Lingling, for being brave,” says Jiujiu. “Jiujiu, for the mouse,” says Hao. “{name}, for asking,” says Laolao. Hand to hand to hand, the coin goes round and round the round table, and nobody keeps it.',
  'At last it comes back to the middle. “Hmmmm,” says Jin, smiling a small dumpling smile. “You see? Luck grows when you pass it on. And everyone here was lucky tonight already. You were together.” {name} whispers it first, and then the whole family: “Whoa.”',
  'Laolao tucks the coin into a red envelope for next year, then counts her family one more time: all here, every one. Jin falls asleep in a teacup on the windowsill, under the red paper flowers. Dream looks up at the moon, hoping her cousin is waving back. Goodnight, wise little Jin.',
];

export default {
  id: 'wise-good-luck-dumpling',
  title: 'The Wise Good-Luck Dumpling',
  mood: 'daytime',
  genre: 'cultures',
  voice: 'tender-lyrical',
  touches: ['silly-food', 'big-little-moments', 'shout-along'],
  blurb:
    'On New Year’s Eve in Beijing, Laolao hides a lucky coin in one dumpling, and that dumpling wakes up wise. Jin helps a cousin, a grumpy uncle and a little sister who fears fireworks, while {name} and Dream shout “Whoa!” Then comes the biggest question: who should get the luck?',
  lesson: 'Luck grows when you pass it on.',
  artStyle:
    'Soft, glowing ink-and-watercolor art with the warm reds and golds of New Year: a gray-brick Beijing courtyard house with a bare jujube tree, red paper cuttings of flowers and fish on the windows, red rhyming poems beside the doors and a lucky sign hung upside down, a kitchen dusted with flour, a big round table full of steaming bowls, fireworks blooming in a navy sky. Jin is a small, plump dumpling folded like a gold ingot, pale and pleated, with a coin glinting through, sleepy half-moon eyes and a tiny wise smile. Laolao is small and quick in a padded jacket, flour on her sleeves; Uncle Jiujiu is tall with neat glasses; Cousin Hao carries a swallow-shaped kite; little Lingling wears a red coat with frog buttons. Dream is a soft white bunny with long ears. Warm, gentle and glowing, never scary.',
  scenes: [
    'A Beijing courtyard house at dusk, red paper on every window and door.',
    'Laolao folding ingot-shaped dumplings and tucking in a shiny coin.',
    'One dumpling opening its eyes on the floury board; Laolao counting again.',
    'Cousin Hao’s swallow kite floating free of the jujube tree.',
    'Uncle Jiujiu folding a tiny mouse-shaped dumpling, the cousins amazed.',
    'The whole family round the big table; Jin on a saucer of honor.',
    'Lingling hiding under the red tablecloth.',
    'Lingling and Dream with paws and hands up like bunny ears, fireworks blooming.',
    'Everyone at the table looking at Jin, thinking.',
    'The coin passing hand to hand around the round table.',
    'The coin back in the middle; every face glowing.',
    'Jin asleep in a teacup on the windowsill; Dream gazing at the moon.',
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
      ask: 'How should {name} carry Jin around the courtyard?',
      options: [
        {
          icon: '🍵',
          label: 'In a teacup',
          line: '{name} carries Jin in a little teacup, warm and safe.',
        },
        {
          icon: '🧥',
          label: 'In a coat pocket',
          line: '{name} tucks Jin into a coat pocket, snug as a nap.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} bring Lingling under the table?',
      options: [
        {
          icon: '🧸',
          label: 'A cuddly toy',
          line: '{name} crawls under the table with a cuddly toy to hug.',
        },
        {
          icon: '🔦',
          label: 'A little lantern',
          line: '{name} crawls under the table with a little red lantern.',
        },
      ],
    },
  ],
} satisfies StarterStory;
