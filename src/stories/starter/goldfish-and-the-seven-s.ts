import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Spring! New Year!',
  'Seven special things.',
  'Crunch! The apple!',
  'Only six!',
  'No apples.',
  'A sock? No!',
  'Hurry, hurry!',
  '{name} sees a flower.',
  'Seven again!',
  'Happy New Year!',
  'Sweets and hugs.',
  'An apple for Lumi!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi visit Darya. It’s spring, and it’s Nowruz! That’s the Persian New Year.',
  'Darya puts seven special things on a table for good luck. In her language, all seven names start with S. One of them is an apple. There’s a purple flower too. Darya tells {name} what it’s called.',
  'Crunch! Oh no! Lumi ate the lucky apple!',
  '“Now there are only six!” says Darya. “We need seven!”',
  'They look for one more apple. There are no apples in the house. And the shops are closed!',
  'Lumi brings a sock. {name} brings a spoon. “No!” laughs Grandma. “It has to start with S in our language!”',
  'Tick, tock! The New Year starts in five minutes! What can they do?',
  '{name} looks at the table. There’s a purple flower on it. Darya said its name before. It’s called sonbol!',
  '“Sonbol starts with S!” says Darya. The flower can be number seven! Now they have all seven!',
  'Ding! It’s the New Year! “Nowruz mobarak!” they say. That means “Happy New Year!” Everyone hugs.',
  'They eat sweets. Then they go to visit Great-Grandpa.',
  'Grandma has an apple in her bag. “This one is just for Lumi,” she says. Crunch!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Spring is here, and it’s Nowruz, the Persian New Year! Darya’s family has cleaned the whole house, ready for a fresh start.',
  'Darya shows {name} the special table. It has seven things whose names start with the sound S in Persian: green sprouts, garlic, an apple and more. And a goldfish!',
  'The New Year starts at the exact moment spring begins. Everyone gets ready. Then… crunch! Lumi has eaten the apple!',
  '“Oh no!” says Darya, counting. “Now there are only six S things! We need seven!”',
  'They look in the fruit bowl. Only oranges. And all the shops are closed for the holiday.',
  'Lumi brings a sock. {name} brings a spoon. “They have to start with S in Persian!” laughs Grandma.',
  'Tick, tock. The New Year starts in five minutes! Everyone gathers round the table.',
  'Then {name} notices something. On the table is a purple flower. Darya said its name earlier: sonbol!',
  '“Sonbol starts with S!” says Darya. “We can choose any seven S things!” smiles Grandma. Seven again!',
  'Ding! Spring begins! Everyone hugs and says, “Nowruz mobarak!” That means “Happy New Year!”',
  'They eat rice cookies and sweets, and visit Great-Grandpa, who gives the children crisp new money.',
  'Then Grandma takes an apple out of her bag. “This one is just for Lumi,” she says. Crunch! Happy Nowruz, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Spring is here, and it’s Nowruz, the Persian New Year! Darya’s family has cleaned the whole house from top to bottom, ready for a fresh new start.',
  'Darya shows {name} the haft-sin, a special table with seven things whose names begin with the sound S in Persian: green wheat sprouts for new life, a red apple for health, garlic, sweet pudding and more. There’s also a mirror, painted eggs and a goldfish swimming in a bowl!',
  '“The New Year begins at the exact moment spring begins,” says Grandma. “This year, that’s at three o’clock!” Everyone gets ready. Then… crunch, crunch! Lumi has eaten the apple!',
  '“Oh no!” says Darya, counting on her fingers. “Now there are only six S things! We need seven!”',
  'They look in the fruit bowl, but there are only oranges. They look in the kitchen. No apples! And all the shops are closed for the holiday.',
  'Lumi proudly brings a sock. {name} brings a spoon. “They have to start with S in Persian, not English!” laughs Grandma. Meanwhile, Lumi is staring at the goldfish. “Not the goldfish!” says Darya.',
  'Tick, tock, tick, tock. The New Year starts in five minutes! The whole family is gathering round the table in their new clothes.',
  'Then {name} notices something small. In the middle of the table is a purple flower that smells sweet. When they came in, Darya had said its name: sonbol!',
  '“Sonbol starts with S!” cries Darya. “That’s right,” smiles Grandma. “Many things can go on the table. We just choose seven!” Now there are seven again!',
  'Ding, ding, ding! Spring begins! Everyone hugs and kisses and says, “Nowruz mobarak!” which means “Happy New Year!” The goldfish blows a happy bubble.',
  'They eat crumbly rice cookies and sweets, and then they visit Great-Grandpa, who gives each child a crisp new bill tucked inside a book of poems.',
  'Then Grandma reaches into her bag and takes out a shiny red apple. “This one is just for Lumi,” she says, “so the table stays safe.” Crunch! Happy Nowruz, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Spring is here, and it’s Nowruz, the Persian New Year, celebrated in Iran and in many countries nearby! Darya’s family has done a “house shaking,” cleaning everything from top to bottom, ready for a fresh new start.',
  'Darya shows {name} the haft-sin, a special table with seven things whose names begin with the sound S in Persian: green wheat sprouts for new life, a red apple for health, garlic for good medicine, sweet wheat pudding and more. There’s also a mirror, painted eggs, candles and a goldfish swimming in a round bowl!',
  '“The New Year begins at the exact moment that spring begins,” says Grandma. “This year, that’s at three o’clock this afternoon!” Everyone hurries to get ready. Then… crunch, crunch, crunch! Lumi has eaten the apple!',
  '“Oh no!” says Darya, counting on her fingers. “Now there are only six S things on the haft-sin! We need seven!”',
  'They look in the fruit bowl, but there are only oranges. They look in the kitchen cupboards. No apples anywhere! And all the shops are closed for the holiday.',
  'Lumi proudly brings a sock. {name} brings a spoon. “They have to start with S in Persian, not in English!” laughs Grandma. Meanwhile, Lumi is staring very hard at the goldfish. “Not the goldfish!” says Darya, moving the bowl.',
  'Tick, tock, tick, tock. The New Year starts in five minutes! The whole family is gathering round the table in their brand-new clothes, and the countdown is on the TV.',
  'Then {name} notices something small. In the middle of the table is a purple flower that smells sweet. When they first came in, Darya had told them its name: sonbol, a hyacinth!',
  '“Sonbol starts with S!” cries Darya. “That’s right,” smiles Grandma. “Lots of S things can go on the haft-sin. Every family chooses its own seven!” Now there are seven again, just in time!',
  'Ding, ding, ding! Spring begins! Everyone hugs and kisses and says, “Nowruz mobarak!” which means “Happy New Year!” Even the goldfish seems to blow a happy bubble.',
  'They eat crumbly rice cookies and sweet pastries, and then they visit Great-Grandpa, who gives each child a crisp new bill tucked inside a book of old Persian poems.',
  'Then Grandma reaches into her bag and takes out a shiny red apple. “This one is just for Lumi,” she says, “so the haft-sin stays safe.” Crunch, crunch! Happy Nowruz, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Spring is here, and it’s Nowruz, the Persian New Year, celebrated in Iran and in many countries nearby for more than three thousand years! Darya’s family has done a “house shaking,” cleaning everything from top to bottom and washing every curtain, ready for a fresh new start.',
  'Darya shows {name} the haft-sin, a special table with seven things whose names begin with the sound S in Persian: green wheat sprouts for new life, a red apple for health, garlic for good medicine, sweet wheat pudding for strength and more. There’s also a mirror, painted eggs, candles, coins and a goldfish swimming in a round glass bowl!',
  '“The New Year begins at the exact moment that spring begins, when day and night are the same length,” says Grandma. “This year, that’s at three o’clock this afternoon!” Everyone hurries to get ready. Then… crunch, crunch, crunch! Lumi has eaten the apple!',
  '“Oh no!” says Darya, counting the things on the table on her fingers. “Now there are only six S things on the haft-sin! We need seven, or it isn’t a haft-sin!”',
  'They look in the fruit bowl, but there are only oranges and grapes. They look in the kitchen cupboards and the fridge. No apples anywhere! And all the shops on the street are closed for the holiday.',
  'Lumi proudly brings a sock. {name} brings a spoon. “They have to start with S in Persian, not in English!” laughs Grandma. Meanwhile, Lumi is staring very, very hard at the goldfish. “Not the goldfish!” says Darya, quickly moving the bowl.',
  'Tick, tock, tick, tock. The New Year starts in just five minutes! The whole family is gathering round the table in their brand-new clothes, and the countdown has begun on the TV.',
  'Then {name} notices something small. In the middle of the table is a purple flower that fills the room with a sweet smell. When they first came in, Darya had told them its name: sonbol, a hyacinth!',
  '“Sonbol starts with S!” cries Darya. “That’s right,” smiles Grandma. “Lots of S things can go on the haft-sin: the hyacinth, coins, sumac and more. Every family chooses its own seven!” Now there are seven again, just in time!',
  'Ding, ding, ding! Spring begins! Everyone hugs and kisses each other three times on the cheeks and says, “Nowruz mobarak!” which means “Happy New Year!” Even the goldfish seems to blow a happy bubble.',
  'They eat crumbly rice cookies and sweet pastries, and then they visit Great-Grandpa, the oldest in the family, who gives each child a crisp new bill tucked inside a book of old Persian poems. On the thirteenth day of the New Year, everyone will go for a big picnic outside.',
  'Then Grandma reaches into her big bag and takes out a shiny red apple. “This one is just for Lumi,” she says with a wink, “so the haft-sin stays safe until next year.” Crunch, crunch! Happy Nowruz, {name}!',
];

export default {
  id: 'goldfish-and-the-seven-s',
  title: 'The Goldfish and the Seven S’s',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'For Nowruz, the Persian New Year, Darya’s family sets a table with seven special things that start with S. The New Year begins in minutes, and Lumi has just eaten the apple!',
  lesson:
    'New beginnings are for fresh starts and forgiving little mistakes, and a calm look around often finds the answer.',
  artStyle:
    'Fresh, springy Persian-inspired picture-book art with delicate patterns like miniature painting: a bright, freshly cleaned home with patterned carpets and lace curtains, a festive table with green wheat sprouts tied with a red ribbon, a red apple, garlic, painted eggs, a mirror, candles, coins, a purple hyacinth and a goldfish in a round bowl, a family in new spring clothes, a clock showing almost three, rice cookies and pastries, a fox eyeing a goldfish. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Darya’s family cleaning the house for spring.',
    'The haft-sin table with sprouts, apple, goldfish and more.',
    'Lumi crunching the apple; everyone gasping.',
    'Darya counting six things on her fingers.',
    'Searching the fruit bowl and kitchen; no apples.',
    'Lumi holding a sock; the child holding a spoon; Grandma laughing.',
    'The family gathering; the clock almost at three.',
    'The child noticing the purple hyacinth.',
    'Seven S things again; Grandma smiling.',
    'Everyone hugging at the moment spring begins.',
    'Visiting Great-Grandpa; new money in a poetry book.',
    'Grandma giving Lumi an apple.',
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
      ask: 'How should {name} paint an egg for the table: with bright stripes, or with little flowers?',
      options: [
        {
          icon: '🌈',
          label: 'Bright stripes',
          line: '{name} paints bright rainbow stripes on an egg. It goes on the table.',
        },
        {
          icon: '🌷',
          label: 'Little flowers',
          line: '{name} paints little spring flowers on an egg. It goes on the table.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Where should {name} look for another apple: the garden, or the neighbor’s house?',
      options: [
        {
          icon: '🌳',
          label: 'The garden',
          line: '{name} runs into the garden. Only blossoms, no apples yet!',
        },
        {
          icon: '🚪',
          label: 'The neighbor’s house',
          line: '{name} knocks next door. Nobody’s home!',
        },
      ],
    },
  ],
} satisfies StarterStory;
