import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A stripy seed!',
  'Plant it, {name}. Pat, pat.',
  'Monday: one sprout.',
  'Tuesday: two leaves. Hee-hee!',
  'Wednesday: three hats.',
  'Thursday: four guesses!',
  'Friday: five branches.',
  'Saturday… wait.',
  'Wait together.',
  'Sunday! Seven blooms!',
  'Pear! Plum! Lemon!',
  'A wumbleberry for {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} finds a stripy seed at Nana’s house. The tag on it says, “Wumbleberry. Wait and see.” What is a wumbleberry?',
  '{name} plants it in a blue pot and gives it water. Seeds need a drink to grow!',
  'On Monday, one little green plant comes up. What will the wumbleberry be?',
  'On Tuesday, it has two leaves. Mrs. Abebe from next door tells it a joke. The plant giggles! Hee-hee!',
  'On Wednesday, it has three round buds. A bud is a flower that isn’t open yet. Each one wears a tiny hat!',
  'On Thursday, four friends come to guess. “A pumpkin!” “A pickle!” “A broom!” What will the wumbleberry be?',
  'On Friday, it has five branches. It’s taller than {name}! It leans to the sun, because plants need sunshine.',
  'On Saturday, nothing happens. They wait for six whole hours! It’s hard to wait.',
  '“Waiting is part of growing,” says Nana. So everyone brings a blanket, and they all wait together.',
  'On Sunday, seven flowers open! And each one turns into a different fruit!',
  'There’s a pear for Nana. There’s a mango for Mrs. Abebe. There are lemons and cherries too!',
  'And at the top is one stripy wumbleberry, just for {name}! It has a stripy seed in it. Nana will save that seed.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Nana Ines keeps everything in tins. In the button tin, {name} finds a seed striped like a candy. Its tag says: “Wumbleberry. Wait and see.”',
  '{name} plants it in a blue pot on the back step and gives it a drink. Why water? A seed drinks, then sends a root down.',
  'On Monday, there is one green sprout, curled up like a question mark. What will the wumbleberry be?',
  'On Tuesday, there are two leaves. Mrs. Abebe next door, who talks to every plant, tells it a joke. The plant giggles: hee-hee-hee!',
  'On Wednesday, there are three round buds, and every bud is wearing a tiny striped hat.',
  'On Thursday, four neighbors come to guess. “A beanstalk!” “A pumpkin!” “A pickle!” “A broom!” What will the wumbleberry be?',
  'On Friday, there are five branches, taller than {name}. They lean toward the sun. Why? Leaves make food from sunlight.',
  'On Saturday, nothing happens. One hour, two, three, four, five, six hours. {name} wants to peek inside a bud.',
  '“Waiting is part of growing,” says Nana. So everyone brings a blanket and waits together, and Mrs. Abebe tells the plant more jokes.',
  'On Sunday morning, seven blooms open at once. And each one turns into a different fruit!',
  'A pear for Nana. A mango for Mrs. Abebe, wobbling as if it’s laughing. A lemon for Mr. Ruiz. A cherry, a plum, and blueberries for Lumi!',
  'And at the very top, for {name}, one stripy wumbleberry with a stripy seed inside. Nana already has a tin for it.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Nana Ines keeps everything in tins: string, stamps, birthday candles. In the button tin, next to a key that opens nothing, {name} finds a seed striped like a candy. Its tag says: “Wumbleberry. Wait and see.”',
  '{name} plants it in a blue pot on the back step on Lark Lane and gives it a drink. “Why water?” asks {name}. “A seed drinks first,” says Nana, “then it sends a root down.”',
  'On Monday, there is one green sprout, curled up like a question mark. {name} counts it: one. What will the wumbleberry be? Nobody knows. Not even Nana.',
  'On Tuesday, there are two leaves, soft as rabbit ears. Mrs. Abebe next door, who talks to every plant on Lark Lane, leans over the fence and tells it a joke. The plant giggles: hee-hee-hee!',
  'On Wednesday, there are three round buds, and every bud is wearing a tiny striped hat, tipped to one side, as if it’s about to go somewhere nice.',
  'On Thursday, four neighbors come to guess. “A beanstalk!” says Mrs. Abebe. “A pumpkin!” says Mr. Ruiz, who guesses pumpkin for everything. “A pickle!” “A broom!” say the twins. What will the wumbleberry be?',
  'On Friday, there are five branches, taller than {name}. They all lean toward the sun. “Why?” asks {name}. “Leaves make food from sunlight,” says Nana, “so they reach for it.”',
  'On Saturday, nothing happens. One hour, two, three, four, five, six hours of nothing at all. {name} wants very much to peek inside a bud, just a little.',
  '“Waiting is part of growing,” says Nana. So {name} has an idea, and everyone brings a blanket and waits together under the branches. Mrs. Abebe tells jokes all night.',
  'On Sunday morning, as the sun comes up, seven blooms open at once, pop, pop, pop! And each bloom turns into a different fruit, right before their eyes.',
  'A pear for Nana. A mango for Mrs. Abebe, wobbling as if it’s still laughing. A lemon for Mr. Ruiz, not a pumpkin. A cherry for Tess, a plum for Tomás, and blueberries for Lumi!',
  'And at the very top, for {name}, there’s one stripy wumbleberry. It tastes like strawberries and birthdays. Inside is a stripy seed, and of course, Nana already has a tin for it.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Nana Ines keeps everything in tins: string, stamps, birthday candles, more string. In the button tin, next to a key that opens nothing, {name} finds a seed striped like a candy cane. Its tag says: “Wumbleberry. Plant it. Wait and see.”',
  '{name} plants it in a blue pot on the back step on Lark Lane and gives it a drink. “Why water?” asks {name}. “A seed drinks first,” says Nana, “and then it sends a root down to hold on tight.”',
  'On Monday, there is one green sprout, curled up like a question mark. {name} counts it: one. What will the wumbleberry be? Nobody knows. Not even Nana, and she knows almost everything.',
  'On Tuesday, there are two leaves, soft as rabbit ears. Mrs. Abebe next door, who talks to every plant on Lark Lane, leans over the fence and tells it a joke about a carrot. The plant giggles: hee-hee-hee!',
  'On Wednesday, there are three round buds, and every bud is wearing a tiny striped hat, tipped to one side, as if it’s about to go somewhere very nice for lunch.',
  'On Thursday, four neighbors lean over the fence to guess. “A beanstalk!” says Mrs. Abebe. “A pumpkin!” says Mr. Ruiz the mail carrier, who guesses pumpkin for everything. “A pickle!” “A broom!” say the twins. What will it be?',
  'On Friday, there are five branches, taller than {name}. They all lean the same way, toward the sun. “Why?” asks {name}. “Leaves make food from sunlight,” says Nana, “so they reach for it.”',
  'On Saturday, nothing happens. One hour, two, three, four, five, six whole hours of nothing at all. {name} wants very much to peek inside a bud, just a tiny bit, just once.',
  '“Waiting is part of growing,” says Nana, “for plants and for people.” So {name} has an idea, and everyone brings a blanket and cocoa and waits together under the branches. Mrs. Abebe tells jokes all night.',
  'On Sunday morning, as the sun comes up pink, seven blooms open at once, pop, pop, pop, pop, pop, pop, pop! And each bloom swells into a different fruit, right before their eyes.',
  'A pear for Nana. A mango for Mrs. Abebe, wobbling as if it’s still laughing at her jokes. A lemon for Mr. Ruiz, who is a little disappointed it isn’t a pumpkin. A cherry for Tess, a plum for Tomás, blueberries for Lumi!',
  'And at the very top, for {name}, there’s one stripy wumbleberry. It tastes like strawberries and birthdays and a little bit of thunder. Inside is a stripy seed, and of course, Nana already has a tin for it.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Nana Ines keeps everything in tins: string, stamps, birthday candles, more string, and a tin labeled “Tins.” In the button tin, next to a key that opens nothing, {name} finds a seed striped like a candy cane. Its tag says: “Wumbleberry. Plant it. Wait and see.”',
  '{name} plants it in a blue pot on the back step on Lark Lane and gives it a drink from the watering can. “Why water?” asks {name}. “A seed drinks first,” says Nana, “and then it sends a root down to hold on tight.”',
  'On Monday, there is one green sprout, curled up like a question mark, as if the plant is asking something too. {name} counts it: one. What will the wumbleberry be? Nobody knows. Not even Nana, and she knows almost everything.',
  'On Tuesday, there are two leaves, soft as rabbit ears and just as twitchy. Mrs. Abebe next door, who talks to every plant on Lark Lane and says good morning to her tomatoes, leans over the fence and tells it a joke about a carrot. The plant giggles: hee-hee-hee!',
  'On Wednesday, there are three round buds, and every single bud is wearing a tiny striped hat, tipped to one side, as if it’s about to go somewhere very nice for lunch and doesn’t want to be late.',
  'On Thursday, four neighbors lean over the fence to guess. “A beanstalk!” says Mrs. Abebe. “A pumpkin!” says Mr. Ruiz the mail carrier, who guesses pumpkin for absolutely everything. “A pickle!” “A broom!” say the twins, Tess and Tomás. What will the wumbleberry be?',
  'On Friday, there are five branches, taller than {name}, taller than the fence. They all lean the same way, toward the sun. “Why?” asks {name}. “Leaves make food from sunlight,” says Nana, “so the whole plant reaches for it.”',
  'On Saturday, nothing happens. One hour, two, three, four, five, six whole hours of absolutely nothing at all. {name} wants very much to peek inside a bud, just a tiny bit, just once, just to check.',
  '“Waiting is part of growing,” says Nana, “for plants and for people.” So {name} has an idea: if waiting is hard, wait together. Everyone brings a blanket and cocoa and settles under the branches, and Mrs. Abebe tells the plant jokes all night.',
  'On Sunday morning, as the sun comes up pink over Lark Lane, seven blooms open at once, pop, pop, pop, pop, pop, pop, pop! And each bloom swells into a different fruit, right before everyone’s astonished eyes.',
  'A pear for Nana. A mango for Mrs. Abebe, wobbling as if it’s still laughing at her jokes. A lemon for Mr. Ruiz, who is only a tiny bit disappointed it isn’t a pumpkin. A cherry for Tess, a plum for Tomás, and blueberries for Lumi. The tree was listening all week!',
  'And at the very top, for {name}, there’s one stripy wumbleberry. It tastes like strawberries and birthdays and a little bit of thunder. Inside is one stripy seed, and of course, Nana already has a tin for it. And next Monday? Well. It all starts again.',
];

export default {
  id: 'what-will-the-wumbleberry-be',
  title: 'What Will the Wumbleberry Be?',
  mood: 'daytime',
  genre: 'magic',
  voice: 'counting-days',
  touches: ['counting-along', 'ask-why'],
  blurb:
    '{name} plants a stripy seed from Nana’s button tin. On Monday it sprouts, on Tuesday it giggles at the neighbor’s jokes, on Wednesday it grows tiny hats, and the whole street guesses what it will be.',
  lesson: 'Waiting is part of growing, and waiting is easier together.',
  artStyle:
    'Soft cut-paper collage with painted tissue and hand-printed textures, each day a new spread with the day’s number hidden somewhere in the picture: a small brick back step on Lark Lane, a blue clay pot, a picket fence with neighbors leaning over it, Nana’s shelves of mismatched tins. The wumbleberry plant has candy-striped stems in pink and green, leaves like rabbit ears, buds wearing tiny striped hats, and grows a little each page until it is a round tree. Nana Ines is small and silver-haired in a mustard cardigan; Mrs. Abebe wears a bright patterned headwrap and always has a watering can; Mr. Ruiz the mail carrier has a blue cap and a satchel with a pumpkin badge; the twins Tess and Tomás wear matching dungarees. Lumi is a small orange fox with a white-tipped tail. Fresh spring greens, buttery yellows and berry pinks; a dusky blue for the Saturday night wait.',
  scenes: [
    'The child finding a candy-striped seed in a tin of buttons; shelves of tins behind.',
    'Planting the seed in a blue pot on the back step with a little watering can.',
    'Monday: one sprout curled like a question mark.',
    'Tuesday: Mrs. Abebe telling the two-leaf plant a joke; it giggles.',
    'Wednesday: three buds in tiny striped hats.',
    'Thursday: four neighbors over the fence with thought bubbles of a beanstalk, pumpkin, pickle and broom.',
    'Friday: five striped branches leaning toward the sun.',
    'Saturday: the child waiting with chin in hands; the plant doing nothing.',
    'Everyone under the branches at night in blankets with cocoa.',
    'Sunday sunrise: seven blooms popping open.',
    'Each friend holding a different fruit from the same tree; Mr. Ruiz eyeing his lemon.',
    'The child holding one stripy wumbleberry; Nana holding out a little tin.',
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
      ask: 'What should {name} share with the new seed: a counting rhyme, or a humming song?',
      options: [
        {
          icon: '🔢',
          label: 'A counting rhyme',
          line: '{name} says, “One, two, three, grow for me!” Then, wait.',
        },
        {
          icon: '🎵',
          label: 'A humming song',
          line: '{name} hums a soft, low hum to the pot. Then, wait.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Waiting is hard! How should {name} help the time pass: invite the neighbors, or count the stars?',
      options: [
        {
          icon: '🏡',
          label: 'Invite neighbors',
          line: '{name} knocks on every door on Lark Lane. “Come and wait with us!”',
        },
        {
          icon: '⭐',
          label: 'Count the stars',
          line: '{name} starts counting stars, and soon the neighbors come to help.',
        },
      ],
    },
  ],
} satisfies StarterStory;
