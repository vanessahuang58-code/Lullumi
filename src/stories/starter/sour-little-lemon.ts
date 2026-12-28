import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am sour. Pucker!',
  '“Ooh, strawberries!”',
  '“Eek, lemon!” Green.',
  'A sugar hat. Plop.',
  'Sticky! Still sour.',
  'Grey. Sigh.',
  'Plain water? Hmm.',
  '{name} asks me!',
  'Sour, then sweet!',
  'Pink! Orange inside!',
  'Pucker… smile!',
  'Sour and sweet. Zing!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I am a lemon. I’m yellow. I’m very, very sour! If you lick me, your face goes like this: pucker!',
  'I live in the fruit bowl at {name}’s house. The strawberries live here too. They’re sweet, and everyone loves them.',
  'Nobody wants a lemon. I wish they liked me too. I feel jealous!',
  'So I try to be sweet. I put on a hat made of sugar. Plop! It falls off.',
  'I roll in something sweet and sticky. Now a bee follows me! But I’m still sour.',
  'I am sad. I’ll never be sweet. Sigh.',
  '{name} wants to sell lemonade. But the jug just has water in it. Something is missing!',
  '{name} picks me up. “We can’t make lemonade without a lemon! How sour should it be?” Me? {name} needs ME!',
  'In goes some sour juice. In go some sweet strawberries. Stir, stir!',
  'The lemonade turns pink! It’s sour and sweet, all mixed up. Now I feel happy and warm.',
  'People stand in a line to get some. They take a sip. They pucker. Then they smile!',
  'I’m still sour, and that’s good. You need sour AND sweet to make lemonade!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am a lemon. Bright yellow outside. Very, very sour inside. One lick and your face goes pucker! Go on. Make the face.',
  'In the fruit bowl on {name}’s porch, everyone loves the strawberries. Red and sweet, with little seed freckles.',
  'Nobody ever says, “Ooh, lemon!” They say, “Eek, lemon!” I feel green. Jealous green, like a frog that missed a fly.',
  'So I try to be sweet. I wear a sugar hat. I do a big dramatic sigh. Haaah. The hat blows off. Plop.',
  'Now I’m sticky, and a bee follows me all around the porch. I am still sour. Sour, sour, sour.',
  'I feel grey. Rainy-day grey, all the way down to my pips. The strawberries look at me kindly. Somehow that’s worse.',
  'Then {name} sets up a lemonade stand by the gate. The sign says LEMONADE. But the jug is just plain water.',
  'I sigh my biggest sigh. HAAAH. {name} turns around and picks me up. “Lemon, how sour should it be?” Me? Nobody asks me anything!',
  'A splash of sour juice from the bottle, I say. Pucker! Then the strawberries call, “A spoon of sweet!” Stir, stir.',
  'The lemonade turns pink. Pink! Sour and sweet, swirled together. I feel orange now. Warm, sunset orange.',
  'People line up down the street. “Ooh, pink lemonade!” They take a sip. Pucker. Then smile. Pucker-smile!',
  'I’m still a little sour. The strawberries are still sweet. Together, we are the best thing on the porch. That’s my zing.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am a lemon. Bright yellow outside. Very, very sour inside. One lick and your whole face goes pucker! Go on. Make the face. See? That’s me. That’s what I do.',
  'In the fruit bowl on {name}’s porch on Willowmere Street, everyone loves the strawberries. Red and sweet and round, with tiny seed freckles. Ugh. So cute.',
  'Nobody ever says, “Ooh, lemon!” They say, “Eek, lemon!” and step back. I feel green. Jealous green, like a frog that just missed a fly.',
  'So I decide to be sweet. I wear a tall sugar hat. Then I do one of my big, dramatic sighs. Haaaah. The hat blows right off. Plop. Sugar everywhere.',
  'Now I’m sticky all over, from my top to my tip, and a bee follows me all around the porch. And I am still sour. Sour, sour, sour.',
  'I feel grey. Rainy-day grey, all the way down to my pips. The strawberries look at me so kindly. Somehow, that makes it worse.',
  'Then {name} sets up a lemonade stand by the gate. It’s a hot, buzzy afternoon. The sign says LEMONADE. But the big jug is just plain water.',
  '“Nobody will stop for plain water,” sighs {name}. Then I do my biggest sigh of the whole summer. HAAAAH. {name} turns around and picks me up. “Lemon, how sour should it be?” Me? Nobody asks me anything!',
  'So I tell {name} how much sour lemon juice to pour from the big bottle. Pucker! Then the strawberries call, “Now a spoon of sweet!” Stir, stir, stir.',
  'The lemonade turns pink. Pink! Sour and sweet, swirled together like a sunset. And I feel orange now. Warm, glowing, end-of-the-day orange.',
  'People line up all the way down Willowmere Street. “Ooh, pink lemonade!” They take a sip. Pucker. Then smile. Pucker, smile! That’s what sour and sweet do together.',
  'I’m still a little sour. I checked. The strawberries are still sweet. But together, we are the best thing on the whole porch. That’s my zing. Now, one more time: pucker!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am a lemon. Bright yellow outside. Very, very sour inside. One lick and your whole face goes pucker! Go on. Make the face. Squeeze your eyes. See? That’s me. That’s what I do.',
  'In the fruit bowl on {name}’s porch on Willowmere Street, everyone loves the strawberries. Red and sweet and round, with tiny seed freckles and little green hats. Ugh. So cute.',
  'Nobody ever says, “Ooh, lemon!” They say, “Eek, lemon!” and take a step back. I feel green. Jealous green, like a frog that just missed a fly by this much.',
  'So I decide to be sweet. Sweet things wear sugar, so I wear a tall sugar hat. Then I do one of my big, dramatic sighs. Haaaah. The hat blows right off. Plop. Sugar everywhere.',
  'Now I’m sticky all over, from my top to my tip, and a bee follows me all around the porch, humming hopefully. And I am still sour. Sour, sour, sour.',
  'I feel grey. Rainy-day grey, all the way down to my pips. The strawberries look at me so kindly and say, “You’re fine as you are.” Somehow, that makes it worse.',
  'Then {name} sets up a lemonade stand by the garden gate. It’s a hot, buzzy afternoon. The sign says LEMONADE in big letters. But the big jug is just plain water.',
  '“Nobody will stop for plain water,” sighs {name}. Then I do my biggest sigh of the whole summer. HAAAAH. {name} turns around and picks me up. “Lemon, how sour should it be?” Me? Nobody asks me anything!',
  'So I tell {name} exactly how much sour lemon juice to pour from the big bottle. Pucker! Then the strawberries call out, “Now a spoon of sweet strawberry syrup!” Stir, stir, stir.',
  'The lemonade turns pink. Pink! Sour and sweet, swirled together like a sunset in a jug. And I feel orange now. Warm, glowing, end-of-the-day orange, from my peel to my pips.',
  'People line up all the way down Willowmere Street. “Ooh, pink lemonade!” They take a sip. Pucker. Then smile. Pucker, smile! It turns out that’s what sour and sweet do together.',
  'I’m still a little sour. I checked twice. The strawberries are still sweet. But together, we are the best thing on the whole porch. That’s not a problem. That’s my zing. Now, one more time: pucker!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'I am a lemon. Bright yellow outside. Very, very sour inside. One lick and your whole face goes pucker! Go on. Make the face. Squeeze your eyes and scrunch your nose. See? That’s me. That’s what I do to people.',
  'In the fruit bowl on {name}’s porch on Willowmere Street, everyone loves the strawberries. Red and sweet and round, with tiny seed freckles and little green leaf hats. Ugh. They are so cute it is almost rude.',
  'Nobody ever says, “Ooh, lemon!” They say, “Eek, lemon!” and take a polite step back. I feel green. Jealous green, the exact green of a frog that just missed a fly by this much.',
  'So I decide to be sweet. Sweet things wear sugar, everyone knows that, so I wear a tall sugar hat. Then I do one of my big, dramatic sighs, the kind I am famous for. Haaaah. The hat blows right off. Plop. Sugar everywhere.',
  'Now I’m sticky all over, from my top to my tip, and a bee follows me all around the porch, humming hopefully, like I might turn into a flower. And I am still sour. Sour, sour, sour.',
  'I feel grey. Rainy-day grey, all the way down to my pips. The strawberries look at me so kindly and say, “You’re fine just as you are.” Somehow, that makes it worse. Have you ever felt that?',
  'Then {name} sets up a lemonade stand by the garden gate. It’s a hot, buzzy afternoon, the kind that makes dogs lie flat. The sign says LEMONADE in big letters. But the big jug is just plain water.',
  '“Nobody will stop for plain water,” sighs {name}. Then I do my biggest, most dramatic sigh of the whole summer. HAAAAAH. {name} turns around, looks at me for a long thinking moment, and picks me up. “Lemon, how sour should it be?” Me? Nobody ever asks me anything!',
  'So I tell {name} exactly how much sour lemon juice to pour from the big bottle, because if anyone knows sour, it’s me. Pucker! Then the strawberries call out, “Now a spoon of sweet strawberry syrup!” Stir, stir, stir.',
  'The lemonade turns pink. Pink! Sour and sweet, swirled together like a sunset in a jug. And I feel orange now. Warm, glowing, end-of-the-day orange, from the tip of my peel to the middle of my pips.',
  'People line up all the way down Willowmere Street, even the mail carrier. “Ooh, pink lemonade!” They take a sip. Pucker. Then smile. Pucker, smile! It turns out that’s what sour and sweet do when they’re together.',
  'I’m still a little sour. I checked twice. The strawberries are still sweet. But together, we are the best thing on the whole porch, and maybe the street. Sour isn’t my problem. Sour is my zing. Now, one more time, for me: pucker!',
];

export default {
  id: 'sour-little-lemon',
  title: 'The Sour Little Lemon',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'wry-first-person',
  touches: ['feelings-as-colors', 'silly-food'],
  blurb:
    'A lemon in {name}’s fruit bowl feels green with envy of the sweet strawberries, and tries everything to be sweet. Then {name}’s lemonade stand needs exactly what only a lemon knows.',
  lesson: 'You don’t have to be like someone else: your own zing is what makes things work.',
  artStyle:
    'Loose, juicy watercolor with wet edges and lots of white paper, where the background washes change color with the lemon’s feelings: green for jealous, grey for sad, warm orange for happy, pink for together. A sunny wooden porch with a striped awning, a blue fruit bowl, a homemade lemonade stand by a garden gate with a hand-lettered sign and a big glass jug. The lemon is small and oval with a pointy nose-tip, a leaf on top, expressive eyebrows and very dramatic poses; the strawberries are a friendly little bunch with seed freckles and leaf hats. Funny, summery and warm, nothing scary.',
  scenes: [
    'A lemon making a sour pucker face straight at the reader.',
    'A fruit bowl on a porch; everyone smiling at the strawberries.',
    'The lemon alone on a green wash, watching a frog miss a fly.',
    'The lemon in a tall sugar hat sliding over its eyes.',
    'The sticky lemon rolling along with a bee following.',
    'The lemon on a grey rainy wash; strawberries looking kindly.',
    '{name} at a lemonade stand by the gate with a jug of plain water.',
    '{name} holding the lemon up, asking a question.',
    'The lemon directing a splash of juice; strawberries calling out.',
    'A jug of pink lemonade on a warm orange wash.',
    'A long line of neighbors puckering, then smiling.',
    'The lemon and strawberries side by side on the stand sign.',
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
      ask: 'What should {name} give the lemon to try next: a honey pot or a jar of sticky sprinkles?',
      options: [
        {
          icon: '🍯',
          label: 'A honey pot',
          line: '{name} sets out a honey pot. In I roll.',
        },
        {
          icon: '🍬',
          label: 'Sticky sprinkles',
          line: '{name} sets out sticky sprinkles. In I roll.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How much sour should {name} pour in: one splash or two?',
      options: [
        {
          icon: '💧',
          label: 'One splash',
          line: '“One splash,” I say, and {name} pours.',
        },
        {
          icon: '💦',
          label: 'Two splashes',
          line: '“Two splashes,” I say, and {name} pours.',
        },
      ],
    },
  ],
} satisfies StarterStory;
