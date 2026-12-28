import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A garden, just for you.',
  'Grey flowers. No sparkle.',
  'Hob grumbles. Drizzle!',
  'Music. Sun. Kind words.',
  'Books block the window.',
  'Sunshine! Warm.',
  'You talk, {name}.',
  'A flicker!',
  'You sing, softly.',
  'Twinkle, twinkle, all!',
  'Hob sings too. Creak!',
  'Glow, little garden.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Come close, {name}. Look in the window of this dollhouse. There’s a tiny garden inside!',
  'Fairy flowers grow here. They used to sparkle. But now they’re grey, and their heads hang down.',
  'Hob the mole takes care of the flowers. He talks to them every day. But he only says grumpy things. “It’s going to rain again.”',
  '“The flowers need three things,” says Hob. “They need music. They need sunshine. And they need someone to talk to them.”',
  'You look up, {name}. There’s a big stack of books in front of the window. The sun can’t get in!',
  'Now the sun shines in! It’s so warm. The flowers lift their heads. But they don’t sparkle yet.',
  'So you talk to them. You don’t say grumpy things. You tell them about good things, like puddles and pancakes and friends.',
  'Look! One tiny flower starts to sparkle. It’s just a little bit. What else do they need? Music!',
  'So you sing to them, {name}. Your voice is soft and warm, like a hug.',
  'It works! One flower sparkles. Then another. Then all of them! The whole garden is full of light!',
  'Hob hums along too. He’s not very good at it! But the flowers like it anyway.',
  'Tonight, the little garden glows in the dark. You did that, {name}, with your kind voice.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Kneel down close, {name}, closer still. Look with your whole heart, and you’ll find a garden room inside the dollhouse.',
  'Here grow the fairy flowers: bellcups, starpinks and moonpetals. They used to sparkle like frost. Now they are grey, and they droop.',
  'Hob the mole is the gardener. He talks to the flowers every morning. “Drizzle again,” he grumbles. “And my knees ache.”',
  '“Flowers need three things,” Hob says. “Music, sunshine and someone to talk to them. Well, I talk to them. Every day!”',
  'You look up, {name}, past the tiny watering cans. A tall stack of picture books is leaning against the garden window.',
  'You move the books, and sunshine pours in, warm as buttered toast. The flowers lift their heads, just a little. But no sparkle.',
  'So you kneel down and talk to them. Not about drizzle. About good things: puddle boots, pancakes, a friend’s laugh.',
  'And look! One tiny bellcup flickers, like a firefly waking up.',
  'Then you sing, {name}. Your voice is small and warm, and it fills the garden room like honey fills a spoon.',
  'The garden twinkles back to you, one flower and then another, like a little town lighting its windows at dusk.',
  'Hob clears his throat and hums along. It sounds like a creaky gate. The flowers twinkle anyway. They know he means it.',
  'Tonight, in the dark, the dollhouse window glows. That light is a garden you woke up, {name}, with your kind voice.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Kneel down close, {name}, closer still. If you look with your whole heart, the way only you can, you will find a garden room tucked inside the dollhouse.',
  'Here grow the fairy flowers: bellcups, starpinks and silver moonpetals. Once, they sparkled like frost on a window. Now they are grey, and they droop, and they do not shine at all.',
  'Hob the mole is the gardener, in a waistcoat with one button missing. He talks to the flowers every single morning. “Drizzle again,” he grumbles. “And my knees ache. And my tea’s gone cold.”',
  '“Flowers need three things,” Hob tells you. “Music, sunshine and someone to talk to them. Well, I talk to them. Every day! Nobody can say I don’t talk to them.”',
  'You look up, {name}, past the thimble watering cans and the matchbox potting shed. A tall stack of picture books is leaning against the garden window, blocking out the day.',
  'You move the books, one by one, and sunshine pours in, warm as buttered toast. The flowers lift their faces to it, just a little. But still, not one of them sparkles.',
  'So you kneel down and talk to them. Not about drizzle, and not about knees. About good things: puddle boots, pancakes on Sunday, the sound of a friend laughing.',
  'And look, oh look! One tiny bellcup flickers, like a firefly waking up from a very long nap.',
  'Then you sing, {name}. Your voice is small and warm and brave, and it fills the garden room the way honey fills a spoon, right to the very edges.',
  'The garden twinkles back to you, one flower and then another and another, like a little town lighting its windows at dusk, until every petal shines.',
  'Hob clears his throat and hums along. It sounds like a creaky garden gate. But the flowers twinkle anyway, because they know he means it. “Sunny,” says Hob, “with a chance of singing.”',
  'Tonight, in the dark house, the dollhouse window glows softly. That light is a whole garden, {name}, and you woke it up, with sunshine, kind words and your own warm voice.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Kneel down close, {name}, closer still. If you look with your whole heart, the way only you know how, you will find a garden room tucked inside the dollhouse, behind the tiny green door.',
  'Here grow the fairy flowers: bellcups, starpinks and silver moonpetals. Once, they sparkled like frost on a winter window. Now they are grey and tired, and they droop, and they do not shine at all.',
  'Hob the mole is the gardener, in a mossy waistcoat with one button missing. He talks to the flowers every single morning. “Drizzle again,” he grumbles. “And my knees ache. And my tea’s gone cold. Again.”',
  '“Flowers need three things,” Hob tells you, leaning on his rake. “Music, sunshine and someone to talk to them. Well, I talk to them. Every single day! Nobody can say I don’t talk to them.”',
  'You look up, {name}, past the thimble watering cans and the matchbox potting shed. A tall stack of picture books is leaning against the garden window, blocking out the whole bright day.',
  'You move the books, one by careful one, and sunshine pours in, warm as buttered toast. The flowers lift their faces to it, just a little, like sleepy children. But still, not one of them sparkles.',
  'So you kneel down and talk to them. Not about drizzle, and not about knees, and not about cold tea. About good things: puddle boots, pancakes on Sunday, the sound of your best friend laughing.',
  'And look, oh look! One tiny bellcup flickers, like a firefly waking up from a very long nap. It is the smallest light in the world, and it is enough to begin.',
  'Then you sing, {name}. Your voice is small and warm and brave, and it fills the garden room the way honey fills a spoon, slowly, right to the very edges, until there is no room for grey.',
  'The garden twinkles back to you, one flower and then another and then another, like a little town lighting its windows at dusk, until every single petal shines.',
  'Hob clears his throat and hums along. It sounds exactly like a creaky garden gate. But the flowers twinkle anyway, because they can tell he means it. “Today’s weather,” says Hob, “sunny, with a chance of singing.”',
  'Tonight, in the dark and quiet house, the dollhouse window glows softly gold. That light is a whole garden, {name}, and you are the one who woke it up, with sunshine, kind words and your own warm voice.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Kneel down close, {name}, closer still. If you look with your whole heart, the way only you know how, you will find a garden room tucked inside the dollhouse, behind a tiny green door with a brass knob no bigger than a seed.',
  'Here grow the fairy flowers: bellcups, starpinks and silver moonpetals. Once, they sparkled like frost on a winter window, like sugar in the sun. Now they are grey and tired, and they droop, and they do not shine at all.',
  'Hob the mole is the gardener, in a mossy waistcoat with one button missing. He talks to the flowers every single morning, without fail. “Drizzle again,” he grumbles. “And my knees ache. And my tea’s gone cold. Again. As usual.”',
  '“Flowers need three things,” Hob tells you, leaning on his tiny rake. “Music, sunshine and someone to talk to them. Well, I talk to them. Every single day! Rain or shine! Nobody can ever say that I don’t talk to them.”',
  'You look up, {name}, past the thimble watering cans and the matchbox potting shed with its paper roof. A tall stack of picture books is leaning against the garden window, blocking out the whole bright day.',
  'You move the books, one by careful one, and sunshine pours in, warm as buttered toast. The flowers lift their faces toward it, just a little, like sleepy children at a window. But still, not a single one of them sparkles.',
  'So you kneel down and talk to them. Not about drizzle, and not about knees, and not about cold tea. About good things: puddle boots and the splash they make, pancakes on Sunday, the sound of your best friend laughing.',
  'And look, oh look! One tiny bellcup flickers, like a firefly waking up from a very long nap. It is the smallest light in the whole world, and sometimes the smallest light is all you need to begin.',
  'Then you sing, {name}. Your voice is small and warm and brave, and it fills the garden room the way honey fills a spoon, slowly and sweetly, right to the very edges, until there is no room left for grey.',
  'The garden twinkles back to you, one flower and then another and then another, like a little town lighting its windows at dusk, until every single petal shines and the whole room hums with light.',
  'Hob clears his throat and hums along. It sounds exactly like a creaky garden gate that needs oiling. But the flowers twinkle anyway, because flowers can always tell when someone means it. “Today’s weather,” says Hob, “sunny, with a chance of singing.”',
  'Tonight, in the dark and quiet house, the dollhouse window glows softly gold. That light is a whole garden, {name}, and you are the one who woke it up, with sunshine, kind words and your own warm voice. Never forget you can do that.',
];

export default {
  id: 'sparkle-garden-in-the-dollhouse',
  title: 'The Sparkle Garden in the Dollhouse',
  mood: 'daytime',
  genre: 'sparkle',
  voice: 'tender-lyrical',
  touches: ['tiny-world', 'slow-down'],
  blurb:
    'The fairy flowers in the dollhouse garden have stopped sparkling, and grumbly Hob the mole can’t think why. {name} finds out what they really need.',
  lesson: 'Kind words, warmth and a song can help anything bloom.',
  artStyle:
    'Luminous, tender watercolor with soft wet edges and tiny touches of gold and pearl ink that catch the light, like a treasured gift book. The dollhouse garden room has a tiny green door, thimble watering cans, a matchbox potting shed with a paper roof, and beds of invented fairy flowers: bell-shaped bellcups, star-shaped starpinks and silver moonpetals, grey and drooping at first, then glowing in rose, lemon and silver. A tall stack of picture books leans against the round garden window until it is moved and a shaft of warm sunlight falls in. Hob is a small velvety mole in a mossy waistcoat with one button missing, round glasses and a tiny rake, usually frowning at the sky. {name} kneels close, face lit gold. Palette shifts from dove grey to warm gold and rose. Gentle, glowing, loving.',
  scenes: [
    '{name} kneeling close to a tiny green garden door in the dollhouse.',
    'Grey, drooping fairy flowers: bellcups, starpinks and moonpetals.',
    'Hob the mole in his mossy waistcoat grumbling at the sky.',
    'Hob leaning on his tiny rake, explaining.',
    'A tall stack of picture books blocking the garden window.',
    'Sunshine pouring in; the flowers lifting their faces.',
    '{name} kneeling and talking softly to the flowers.',
    'One tiny bellcup flickering like a waking firefly.',
    '{name} singing, the room filling with warm gold light.',
    'The whole garden twinkling, flower by flower.',
    'Hob humming along like a creaky gate; flowers twinkling anyway.',
    'The dollhouse window glowing gold in a dark bedroom at night.',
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
      ask: 'How should {name} let the sunshine in: lift the books, or slide them aside?',
      options: [
        {
          icon: '📚',
          label: 'Lift the books',
          line: '{name} lifts the books away, one gentle book at a time.',
        },
        {
          icon: '👐',
          label: 'Slide them aside',
          line: '{name} slides the books aside, slow and careful.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} sing to the flowers: a happy song, or a soft hum?',
      options: [
        {
          icon: '🎵',
          label: 'A happy song',
          line: '{name} takes a deep breath and picks a happy song, light as petals.',
        },
        {
          icon: '🎶',
          label: 'A soft hum',
          line: '{name} takes a deep breath and picks a hum, soft as moss.',
        },
      ],
    },
  ],
} satisfies StarterStory;
