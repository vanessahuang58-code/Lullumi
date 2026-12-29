import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shh. Early, early!',
  'Matariki stars.',
  'Up the hill.',
  'So many stars!',
  'Which ones?',
  'The sun is coming.',
  'Oh, Aroha.',
  '{name} sees three stars.',
  'There! Twinkle!',
  'Hello, stars.',
  'Warm kai. Hugs.',
  'Back to bed. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi visit Aroha and her grandpa in New Zealand. They all get up very early. It’s still dark!',
  'There are some little stars called Matariki. They go away for a while. Today they come back! That means a new year is starting.',
  'It’s cold. They wrap up in warm blankets and walk up a hill.',
  'The sky is full of stars! “Which ones are Matariki?” asks Aroha.',
  'They look and look. Lumi lies down and looks upside down!',
  'The sky turns pink. The sun is coming! Soon it will be too bright to see the stars.',
  '“We’ll miss them,” whispers Aroha.',
  'Then {name} sees three stars in a row. Yesterday, Grandpa drew three dots just like that in the sand!',
  '“Those three stars show us the way,” says Grandpa. They look past them, and there is Matariki! Tiny stars, all close together, twinkling.',
  'They say hello to the stars. They say the names of people they miss, too.',
  'Then they go home and eat warm food with the family.',
  'Aroha gets back into bed. Lumi curls up by her feet. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In New Zealand, in the middle of winter, Aroha and her grandpa, Koro, wake up very early, while it’s still dark.',
  'It’s Matariki, the Māori New Year. A little group of stars called Matariki comes back into the sky before sunrise, and people go out to greet it.',
  'They climb the hill behind the house, wrapped in warm blankets. Lumi trots beside them, breath puffing in the cold air.',
  'At the top, the sky is full of stars, thousands and thousands. “Which ones are Matariki?” asks Aroha.',
  'They look and look. Aroha points at a bright one. Not that one. Lumi lies on the grass and looks upside down!',
  'Slowly, the sky at the edge of the sea is turning pink. The sun is coming soon!',
  '“We’re going to miss them,” whispers Aroha.',
  'Then {name} notices something small. Up in the sky are three bright stars in a row, just like the three dots Koro drew in the sand yesterday.',
  '“Follow those three stars,” says Koro softly. They follow the line… and there’s a tiny, twinkly cluster of stars. Matariki!',
  'They whisper hello to the stars. Then they say the names of the people they miss, so the stars can carry their love.',
  'Back home, the whole family shares warm food, songs and wishes for the new year.',
  'Then Aroha snuggles back into bed, Lumi curls up at her feet, and the Matariki stars fade into the morning. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In New Zealand, in the middle of winter, Aroha and her grandpa, Koro, wake up very early, while the whole house is still dark and quiet.',
  'It’s Matariki, the Māori New Year. A little group of stars called Matariki comes back into the sky just before sunrise, and people go outside to greet it, remember and make wishes.',
  'They climb the hill behind the house, wrapped in warm blankets, with frosty grass crunching under their boots. Lumi trots beside them, breath puffing in the cold air.',
  'At the top, the sky is full of stars, thousands and thousands of them. “Which ones are Matariki?” asks Aroha, turning round and round.',
  'They look and look. Aroha points at a bright one. “Not that one,” says Koro. Lumi lies down on the grass and looks at the sky upside down!',
  'Slowly, the sky at the edge of the sea is turning pink and gold. The sun is coming soon, and the stars will fade!',
  '“We’re going to miss them,” whispers Aroha, pulling her blanket tight.',
  'Then {name} notices something small. Up in the sky are three bright stars in a row, just like the three dots Koro drew in the sand yesterday.',
  '“Follow those three stars,” says Koro softly. They follow the line across the sky… and there’s a tiny, twinkly cluster, like a handful of glitter. Matariki!',
  'They whisper hello to the stars. Then they say the names of the people they miss, so the stars can carry their love up into the sky.',
  'Back home, the whole family shares warm food, songs and wishes for the new year, cozy by the fire.',
  'Then Aroha snuggles back into bed, Lumi curls up at her feet, and outside, the Matariki stars fade softly into the morning. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In New Zealand, in the middle of winter, Aroha and her grandpa, Koro, wake up very early, while the whole house is still dark and quiet and everyone else is asleep.',
  'It’s Matariki, the Māori New Year. A little group of stars called Matariki comes back into the sky just before sunrise, after hiding for a while, and people go outside to greet it, remember loved ones and make wishes for the year ahead.',
  'They climb the hill behind the house, wrapped in warm blankets, with frosty grass crunching under their boots. Lumi trots beside them, breath puffing in little clouds in the cold air.',
  'At the top, the sky is full of stars, thousands and thousands of them, sparkling over the dark sea. “Which ones are Matariki?” asks Aroha, turning round and round.',
  'They look and look. Aroha points at a bright one. “Not that one,” says Koro, smiling. Lumi lies down on the grass and looks at the sky upside down, just in case that helps!',
  'Slowly, the sky at the edge of the sea is turning pink and gold. The sun is coming soon, and when it does, the stars will fade away!',
  '“We’re going to miss them,” whispers Aroha, pulling her blanket tight around her shoulders.',
  'Then {name} notices something small. Up in the sky are three bright stars in a row, just like the three dots Koro drew in the sand on the beach yesterday.',
  '“Follow those three stars,” says Koro softly. They follow the line across the sky… and there’s a tiny, twinkly cluster, like a handful of glitter. Matariki!',
  'They whisper hello to the stars. Then they say the names of the people they miss, like Aroha’s great-grandma, so the stars can carry their love up into the sky.',
  'Back home, the whole family shares warm food, songs and wishes for the new year, cozy by the crackling fire, while the sky turns bright.',
  'Then Aroha snuggles back into her warm bed, Lumi curls up at her feet, and outside, the Matariki stars fade softly into the morning. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In New Zealand, in the middle of winter, Aroha and her grandpa, Koro, wake up very early, while the whole house is still dark and quiet and everyone else is fast asleep.',
  'It’s Matariki, the Māori New Year. A little group of stars called Matariki comes back into the sky just before sunrise, after hiding for about a month, and people go outside to greet it, remember loved ones and make wishes for the year ahead.',
  'They climb the hill behind the house, wrapped in warm blankets, with frosty grass crunching under their boots and their flashlight turned off so their eyes can get used to the dark. Lumi trots beside them, breath puffing in little clouds.',
  'At the top, the sky is full of stars, thousands and thousands of them, sparkling over the dark, whispering sea. “Which ones are Matariki?” asks Aroha, turning round and round.',
  'They look and look. Aroha points at a bright one. “Not that one,” says Koro, smiling. Lumi lies down on the grass and looks at the sky upside down, just in case that helps!',
  'Slowly, the sky at the edge of the sea is turning pink and gold. The sun is coming soon, and when it does, the stars will fade away one by one.',
  '“We’re going to miss them,” whispers Aroha, pulling her blanket tight around her shoulders. “We came all this way.”',
  'Then {name} notices something small. Up in the sky are three bright stars in a row, just like the three dots Koro drew in the sand on the beach yesterday. “That’s Tautoru,” Koro had said.',
  '“Follow those three stars,” says Koro softly. They follow the line across the sky… and there’s a tiny, twinkly cluster, like a handful of glitter tossed into the dark. Matariki!',
  'They whisper hello to the stars. Then they say the names of the people they miss, like Aroha’s great-grandma, who loved to sing, so the stars can carry their love up into the sky.',
  'Back home, the whole family shares warm food, songs and wishes for the new year, cozy by the crackling fire, while the window turns from pink to bright blue.',
  'Then Aroha snuggles back into her warm bed, Lumi curls up at her feet, and outside, the Matariki stars fade softly into the morning, until next year. Goodnight, {name}.',
];

export default {
  id: 'night-the-matariki-stars-came-back',
  title: 'The Night the Matariki Stars Came Back',
  mood: 'bedtime',
  genre: 'cultures',
  blurb:
    'For Matariki, the Māori New Year in New Zealand, Aroha and Koro climb a hill before sunrise to greet a little group of stars. But the sky is full of stars. Which ones are Matariki?',
  lesson: 'We can remember the people we love and look forward with hope.',
  artStyle:
    'Calm, glowing New Zealand picture-book art with deep blue gouache and soft starlight: a grassy hill above a dark sea before dawn in winter, a sky full of thousands of stars, three bright stars in a row and a tiny sparkling cluster, a girl and her grandfather wrapped in blankets on frosty grass, the first pink and gold glow at the edge of the sea, a cozy house with a fire and the family sharing food. Peaceful, hopeful and gentle, nothing scary. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Aroha and Koro waking in a dark, quiet house.',
    'A tiny cluster of stars rising before sunrise.',
    'Climbing a frosty hill in blankets with Lumi.',
    'A sky full of thousands of stars over the sea.',
    'Lumi lying on the grass looking upside down.',
    'Pink and gold glow at the edge of the sea.',
    'Aroha pulling her blanket tight.',
    'Three bright stars in a row.',
    'A tiny twinkly cluster: Matariki.',
    'Whispering names to the stars.',
    'The family sharing warm food by the fire.',
    'Aroha back in bed, Lumi curled at her feet.',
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
      ask: 'What should {name} bring up the hill: a thermos of warm cocoa, or an extra fluffy blanket?',
      options: [
        {
          icon: '☕',
          label: 'Warm cocoa',
          line: '{name} carries a thermos of warm cocoa, cozy in both hands.',
        },
        {
          icon: '🧣',
          label: 'A fluffy blanket',
          line: '{name} wraps up in an extra fluffy blanket, snug as can be.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} look for Matariki: lie down on the grass, or climb onto a big rock?',
      options: [
        {
          icon: '🌌',
          label: 'Lie down',
          line: '{name} lies down on the cold grass and gazes up at the whole sky.',
        },
        {
          icon: '🪨',
          label: 'Climb a rock',
          line: '{name} climbs onto a big rock to get a little closer to the stars.',
        },
      ],
    },
  ],
} satisfies StarterStory;
