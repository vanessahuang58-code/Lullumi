import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Over!” “Around!”',
  'A race! {name} judges.',
  'Ready… steady… go.',
  'Slow. So slow.',
  '“Hello, daisy!”',
  'Up, up… one raisin.',
  '“How’s around?” “Round!”',
  'Look. Seven spots.',
  'Down, down… wheee.',
  'Top! At the same time!',
  'A tie! Hooray!',
  '“Home: over?” “Around!”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Pim and Poppet are snails. They see a big red strawberry. But there’s a rock in the way. “Let’s go over it,” said Pim. “No, let’s go around it,” said Poppet.',
  'Which way is faster? “Let’s race!” they said. “{name} can tell us who wins.”',
  '“Ready… steady… go.” Pim went over the rock. Poppet went around the rock. Snails are very, very slow.',
  'An hour went by. “Is it next week yet?” asked Pim. “No,” said {name}.',
  'Poppet stopped to talk. “Hello, beetle. Hello, daisy.” Poppet likes to say hello.',
  'Pim had a tiny bag of snacks. It was too heavy. So Pim ate a raisin, and then it wasn’t so heavy!',
  '“Poppet!” called Pim. “How is it going around?” “It’s good!” called Poppet. “How is it going over?” “It’s good, too!”',
  'Pim got to the top of the rock and saw the whole garden. Down below, Poppet saw a tiny bug with seven spots.',
  'Pim slid down the rock. Poppet’s friend, the daisy, showed Poppet the way.',
  'Pim climbed up one side of the strawberry. Poppet climbed up the other side. They got to the top at the same time!',
  '“You both win!” said {name}. They all ate some strawberry. Yum!',
  '“Now let’s go home,” said Pim. “Over the rock!” “No, around it!” said Poppet. Oh, snails!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At the top of the garden was one big, red strawberry. In the way was a rock. “Over is fastest,” said Pim. “Around is fastest,” said Poppet.',
  '“Let’s have a race,” said Pim. “{name} can be the judge.” Pim packed a tiny backpack: three crumbs, a raisin and a spare raisin.',
  '“Ready… steady… go.” Pim went up the rock. Poppet went round the rock. Very, very slowly.',
  'One hour later, Pim called out, “Is it next week yet?” “No,” said {name}. “It’s ten past nine.”',
  'Poppet stopped to say hello to everyone. “Hello, beetle. Hello, daisy. What lovely petals.” Poppet always stopped to say hello.',
  'Halfway up, Pim’s backpack felt very heavy. So Pim ate the spare raisin. “It has been a hundred years,” said Pim. “Since breakfast,” said {name}.',
  '“Poppet!” called Pim. “How is around?” “Round!” called Poppet. “How is over?” “Up!” said Pim. And they both kept going.',
  'At the top of the rock, Pim saw the whole garden at once. Down below, Poppet saw a ladybird so close up, Poppet could count all seven spots.',
  'Pim slid down the other side, wheee, very slowly. And Poppet’s new friend, the daisy, nodded toward the strawberry.',
  'Pim climbed up one side of the strawberry. Poppet climbed up the other. They met right at the top, feeler to feeler. At the exact same time!',
  '“It’s a tie,” said {name}. “Over and around are both fastest.” “The strawberry is the best part,” said Pim. “Agreed,” said Poppet.',
  'They shared one tiny nibble. “Now, how shall we go home?” “Over,” said Pim. “Around,” said Poppet. {name} fluffed up the cushion again.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At the top of the garden was one big, red, shiny strawberry. In the way was a large grey rock. “Over the rock is fastest,” said Pim. “Around the rock is fastest,” said Poppet.',
  '“Then let’s have a race,” said Pim. “{name} can be the judge.” Pim packed a tiny backpack for the journey: three crumbs, a raisin and a spare raisin. Just in case.',
  '“Ready… steady… go,” said {name}. Pim went up the rock. Poppet went round the rock. They went very, very slowly, leaving two shiny trails behind them.',
  'One hour later, Pim called out, “Is it next week yet?” {name} checked. “No,” said {name}. “It’s ten past nine.” “Oh,” said Pim. “It feels like next week.”',
  'Poppet stopped to say hello to everyone. “Hello, beetle. Hello, worm. Hello, daisy. What lovely petals.” Poppet always stopped to say hello. It took a long time.',
  'Halfway up, Pim’s backpack felt very heavy. So Pim ate the spare raisin, to make it lighter. “It has been a hundred years,” said Pim. “It has been since breakfast,” said {name}.',
  '“Poppet!” called Pim across the rock. “How is around?” “Round!” called Poppet. “How is over?” “Up!” said Pim. And they both kept going. {name} had a little nap.',
  'At the top of the rock, Pim stopped and saw the whole garden at once. Down below, Poppet stopped and saw a ladybird so close up, Poppet could count all seven spots.',
  'Pim slid down the other side of the rock, wheee, very slowly. And Poppet’s new friend, the daisy, nodded in the breeze, pointing the way to the strawberry.',
  'Pim climbed up one side of the strawberry. Poppet climbed up the other side. They met right at the very top, feeler to feeler. At the exact same time!',
  '“It’s a tie,” said {name}. “Over and around are both the fastest.” Pim looked around. “The strawberry is the best part,” said Pim. “Agreed,” said Poppet. It was the first thing they agreed on all day.',
  'They shared one tiny nibble each. “Now, how shall we go home?” asked Poppet. “Over,” said Pim. “Around,” said Poppet. {name} fluffed up the cushion and settled in again.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At the top of the garden was one big, red, shiny strawberry. In the way was a large grey rock. “Over the rock is the fastest way,” said Pim. “Around the rock is the fastest way,” said Poppet. They looked at each other.',
  '“Then let’s have a race,” said Pim. “{name} can be the judge.” Pim packed a tiny backpack for the long journey: three crumbs, a raisin and a spare raisin. Just in case.',
  '“Ready… steady… go,” said {name}. Pim went up the rock. Poppet went round the rock. They went very, very slowly, leaving two shiny, silvery trails behind them in the grass.',
  'One whole hour later, Pim called out, “Is it next week yet?” {name} checked. “No,” said {name}. “It’s ten past nine.” “Oh,” said Pim. “It feels like next week. Maybe next year.”',
  'Poppet stopped to say hello to everyone on the way. “Hello, beetle. Hello, worm. Hello, daisy. What lovely petals you have.” Poppet always stopped to say hello. It took a very long time.',
  'Halfway up, Pim’s backpack felt very, very heavy. So Pim ate the spare raisin, to make it lighter. “It has been a hundred years,” said Pim. “It has been since breakfast,” said {name}.',
  '“Poppet!” called Pim across the rock. “How is around?” “Round!” called Poppet. “How is over?” “Up!” said Pim. And they both kept going, slowly. {name} had a little nap in the sun.',
  'At the top of the rock, Pim stopped and saw the whole garden at once, like a map. Down below, Poppet stopped and saw a ladybird so close up, Poppet could count all seven spots. Neither of them had ever looked so carefully before.',
  'Pim slid down the other side of the rock, wheee, very slowly. And Poppet’s new friend, the daisy, nodded and nodded in the breeze, pointing the way to the strawberry.',
  'Pim climbed up one side of the strawberry. Poppet climbed up the other side. They met right at the very top, feeler to feeler, nose to nose. At the exact same time!',
  '“It’s a tie,” said {name}, waking up. “Over and around are both the fastest.” Pim looked around. “The strawberry is the best part,” said Pim. “Agreed,” said Poppet. It was the first thing they had agreed on all day.',
  'They shared one tiny nibble each, and it was delicious. “Now, how shall we go home?” asked Poppet. “Over,” said Pim. “Around,” said Poppet. {name} sighed, smiled, and fluffed up the cushion.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'At the top of the garden, past the watering can, was one big, red, shiny strawberry. In the way was a large grey rock. “Over the rock is the fastest way,” said Pim. “Around the rock is the fastest way,” said Poppet. They looked at each other for a long time.',
  '“Then let’s have a race,” said Pim. “{name} can be the judge.” Pim packed a tiny backpack for the long journey: three crumbs, a raisin and a spare raisin. Just in case the race took a year.',
  '“Ready… steady… go,” said {name}. Pim went up the rock. Poppet went round the rock. They went very, very slowly, leaving two shiny, silvery trails behind them in the grass, like ribbons.',
  'One whole hour later, Pim called out, “Is it next week yet?” {name} checked. “No,” said {name}. “It’s ten past nine.” “Oh,” said Pim. “It feels like next week. Maybe next year. Is my shell going grey?”',
  'Poppet stopped to say hello to everyone on the way. “Hello, beetle. Hello, worm. Hello, daisy. What lovely petals you have. Have you been a daisy long?” Poppet always stopped to say hello. It took a very long time.',
  'Halfway up, Pim’s backpack felt very, very heavy. So Pim ate the spare raisin, to make it lighter, and then a crumb, to be sure. “It has been a hundred years,” said Pim. “It has been since breakfast,” said {name}.',
  '“Poppet!” called Pim across the rock. “How is around?” “Round!” called Poppet. “How is over?” “Up!” said Pim. And they both kept going, slowly, slowly. {name} had a little nap in the warm sun.',
  'At the top of the rock, Pim stopped and saw the whole garden at once, laid out like a map. Down below, Poppet stopped and saw a ladybird so close up, Poppet could count all seven spots. Neither of them had ever looked so carefully before.',
  'Pim slid down the other side of the rock, wheee, very, very slowly. And Poppet’s new friend, the daisy, nodded and nodded in the breeze, pointing the way to the strawberry. Saying hello had been useful after all.',
  'Pim climbed up one side of the strawberry. Poppet climbed up the other side. They met right at the very top, feeler to feeler, nose to nose. At the exact, same, very slow time!',
  '“It’s a tie,” said {name}, waking up. “Over and around are both the fastest.” Pim looked around at the garden. “The strawberry is the best part,” said Pim. “Agreed,” said Poppet. It was the first thing they had agreed on all day.',
  'They shared one tiny nibble each, and it was the sweetest nibble ever. “Now, how shall we go home?” asked Poppet. “Over,” said Pim. “Around,” said Poppet. {name} sighed, smiled, and fluffed up the cushion for the night.',
];

export default {
  id: 'two-snails-disagree',
  title: 'Two Snails Disagree',
  mood: 'daytime',
  genre: 'funny',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'slow-down'],
  blurb:
    'Pim says over the rock is fastest. Poppet says around it. So the two snails race to the big strawberry, very, very slowly, with {name} as the judge.',
  lesson: 'Going slow lets you notice wonderful things, and there’s often more than one right way.',
  artStyle:
    'Tiny, close-up garden pictures in delicate watercolor with fine ink line and lots of soft green space, seen from a snail’s height: Pim is a small snail with a tall, swirly caramel shell and a tiny red backpack; Poppet is a small snail with a round, speckled lavender shell and a daisy tucked behind one feeler. A big grey rock like a mountain, two silvery slime trails, a giant shiny red strawberry, a ladybird with seven spots, a nodding daisy, a beetle, a worm and the child lying on a cushion with a judge’s whistle, drowsing in the sun. Gentle, funny and slow.',
  scenes: [
    'Two snails at the bottom of a garden, a big rock and a strawberry beyond.',
    'Pim packing a tiny backpack; the child with a judge’s whistle.',
    'The two snails setting off in opposite directions, one up, one around.',
    'Pim halfway up the rock asking the time; the child looking at a watch.',
    'Poppet chatting to a beetle, a worm and a daisy.',
    'Pim on the steep rock, munching a raisin.',
    'The snails calling to each other across the rock; the child napping.',
    'Pim looking out over the whole garden; Poppet nose to nose with a ladybird.',
    'Pim sliding down the rock; the daisy nodding toward the strawberry.',
    'The two snails meeting on top of the strawberry, feeler to feeler.',
    'The child declaring a tie; both snails smiling.',
    'The snails sharing a nibble; the child settling on a cushion again.',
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
      ask: 'What should {name} bring to judge this very slow race: a snack or a comfy cushion?',
      options: [
        {
          icon: '🍪',
          label: 'A snack',
          line: '{name} brings a snack and a comfy cushion, just in case. “Ready…”',
        },
        {
          icon: '🛋️',
          label: 'A comfy cushion',
          line: '{name} brings a comfy cushion, and a snack, just in case. “Ready…”',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Who should {name} cheer for first: Pim on the rock or Poppet down below?',
      options: [
        {
          icon: '⛰️',
          label: 'Pim on the rock',
          line: '{name} cheers, “Go, Pim, go!” Then, to be fair, “Go, Poppet!”',
        },
        {
          icon: '🌼',
          label: 'Poppet below',
          line: '{name} cheers, “Go, Poppet, go!” Then, to be fair, “Go, Pim!”',
        },
      ],
    },
  ],
} satisfies StarterStory;
