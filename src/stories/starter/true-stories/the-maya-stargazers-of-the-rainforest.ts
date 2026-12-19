import type { PageTexts, StarterStory } from '../types';

// A true book about the ancient Maya told by Lulu the firefly, who is small,
// glows only a little and is scared of the dark: rainforest cities with
// stone pyramids, glyph writing and folding bark-paper books, one of the
// first zeros, chocolate drinks and cacao-bean money, the rubber ball game,
// careful star-watching and calendars, the serpent shadow at Chichén Itzá,
// and the Maya people who still live there today.
//
// Facts checked against: Britannica, "Maya," "Maya hieroglyphic writing,"
// "codex," "Mesoamerican ballgame," "Chichén Itzá" and "zero"; Smithsonian
// National Museum of the American Indian, "Living Maya Time"; UNESCO World
// Heritage, "Pre-Hispanic City of Chichen-Itza." Left out: sacrifice and wars.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Lulu. Dark is scary!',
  'Pyramids in the trees!',
  'Picture writing!',
  'Zero! Nothing!',
  'Chocolate! Yum!',
  'Bounce the ball!',
  'Look at the stars!',
  'A snake shadow!',
  'Maya friends today!',
  'Glow, glow! I’m brave, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Lulu the firefly. I glow just a little, and I’m scared of the dark.',
  'Long ago, the Maya built cities with stone pyramids in the rainforest.',
  'They wrote with little pictures called glyphs, in folding books.',
  'They used a sign for zero, a shell. One of the first zeros ever!',
  'They made a frothy chocolate drink, and used cocoa beans like money!',
  'They played a game with a bouncy rubber ball, using their hips!',
  'They watched the stars and planets every night, and made calendars.',
  'On one special day, the sun makes a snake shadow slide down a pyramid!',
  'Maya people still live there today. They still speak Maya languages!',
  'The Maya loved the night sky. So I’m glowing bravely, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Lulu the firefly. I’m very small, I glow just a little, and I’m scared of the dark. But I heard about some people who loved the night sky. Let’s visit the ancient Maya.',
  'Long ago, the Maya built great cities in the green rainforests of Mexico and Central America, with stone pyramids poking up above the trees.',
  'The Maya wrote with little pictures and signs called glyphs. They made folding books out of bark paper, painted in bright colours.',
  'The Maya were great at maths. They used a little shell shape to mean zero. They were one of the first people in the world to use zero!',
  'The Maya made a frothy chocolate drink from cacao beans. Cacao beans were so special, people used them like money!',
  'They played a ball game with a big bouncy rubber ball. Players hit it with their hips, trying to get it through a stone ring high on a wall!',
  'The Maya watched the sun, moon, stars and planets very carefully, night after night, and made calendars that were very exact.',
  'At the pyramid of Chichén Itzá, on two special days each year, the sunset makes a shadow that looks like a giant snake sliding down the steps!',
  'Maya people still live there today, millions of them, and many still speak Maya languages. Hello, friends!',
  'The Maya watched the dark sky and found it full of wonders. So here I go, {name}. I’m glowing bravely, and look, the stars are glowing with me.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Lulu the firefly. I’m very small, I glow just a little, and I’m scared of the dark. When night comes, I hide under a leaf. But I heard about some people who loved the night sky. Let’s visit the ancient Maya. Hold my wing?',
  'Long ago, for thousands of years, the Maya built great cities in the green rainforests of what are now Mexico, Guatemala, Belize and Honduras. Their stone pyramids poked up above the trees, and monkeys and parrots called all around.',
  'The Maya wrote with hundreds of little pictures and signs called glyphs. They carved them into stone and painted them in folding books made from bark paper, in bright reds, blues and blacks.',
  'The Maya were great at maths. They counted with dots and bars, and used a little shell shape to mean zero. They were one of the first people in the world to use a zero!',
  'The Maya made a frothy chocolate drink from cacao beans, sometimes with chili in it. Cacao beans were so special, people used them like money at the market!',
  'They played a ball game on long stone courts, with a big bouncy ball made of rubber from trees. Players hit it with their hips, trying to get it through a stone ring high on a wall. That’s hard!',
  'The Maya watched the sun, moon, stars and planets very carefully, night after night, especially the bright planet Venus. They used what they saw to make calendars that were very exact.',
  'At the pyramid of Chichén Itzá, on two special days each year, the setting sun makes a zigzag shadow on the steps that looks like a giant snake sliding down to the ground!',
  'The Maya are not just people from long ago. Millions of Maya people still live there today, and many still speak Maya languages, weave bright cloth and keep old traditions. Hello, friends!',
  'The Maya watched the dark sky and found it full of wonders. So here I go, {name}. I’m coming out from under my leaf. I’m glowing bravely, and look, the stars are glowing with me.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Lulu the firefly. I’m very small, I glow just a little, and I’m scared of the dark. When night comes, I hide under a leaf and hum to myself. But I heard about some people who loved the night sky so much, they studied it for hundreds of years. Let’s visit the ancient Maya. Hold my wing?',
  'Long ago, for thousands of years, the Maya built great cities in the green rainforests of what are now Mexico, Guatemala, Belize and Honduras. Their stone pyramids, painted red long ago, poked up above the trees, and howler monkeys and parrots called all around.',
  'The Maya wrote with hundreds of little pictures and signs called glyphs, some for whole words and some for sounds. They carved them into stone and painted them in folding books made from bark paper, in bright reds, blues and blacks. Only four of those books survive today.',
  'The Maya were great at maths. They counted with dots for ones and bars for fives, and used a little shell shape to mean zero, or “nothing here.” They were one of the first people in the world to use a zero, and that made big numbers much easier!',
  'The Maya made a frothy chocolate drink from cacao beans, pouring it from cup to cup to make it bubbly, sometimes with chili in it. Cacao beans were so special, people used them like money at the market!',
  'They played a ball game on long stone courts, with a big, heavy, bouncy ball made from the sap of rubber trees, long before most of the world knew about rubber. Players hit it with their hips, trying to get it through a stone ring high on the wall. That’s very hard!',
  'The Maya watched the sun, moon, stars and planets very carefully, night after night, especially the bright planet Venus. They wrote down what they saw and made calendars so exact that they could tell when the moon would cover the sun.',
  'At the pyramid of Chichén Itzá, on the spring and autumn days when day and night are the same length, the setting sun makes a zigzag shadow on the steps that looks like a giant snake sliding down to a stone snake head at the bottom!',
  'The Maya are not just people from long ago. Millions of Maya people still live there today, and many still speak Maya languages, weave bright patterned cloth, grow corn and keep the old calendars. Hello, friends!',
  'The Maya watched the dark sky and found it full of wonders. So here I go, {name}. I’m coming out from under my leaf. I’m glowing bravely, and look, there are other fireflies, and the stars are glowing with me. The dark isn’t empty at all.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Lulu the firefly. I’m very small, I glow just a little, and I’m scared of the dark. When night comes, I hide under a leaf and hum to myself until the sun comes back. But I heard about some people who loved the night sky so much, they studied it for hundreds and hundreds of years. Let’s visit the ancient Maya. Hold my wing?',
  'Long ago, for thousands of years, the Maya built great cities in the green rainforests of what are now Mexico, Guatemala, Belize and Honduras, with plazas, palaces and markets. Their stone pyramids, painted bright red long ago, poked up above the trees, and howler monkeys and parrots called all around.',
  'The Maya wrote with hundreds of little pictures and signs called glyphs, some for whole words and some for sounds, so they could write anything they could say. They carved them into stone and painted them in folding books made from bark paper, in bright reds, blues and blacks. Only four of those books survive today.',
  'The Maya were great at maths. They counted in twenties, with dots for ones and bars for fives, and used a little shell shape to mean zero, or “nothing here.” They were one of the first people in the world to use a zero, and that made counting very big numbers much easier!',
  'The Maya made a frothy chocolate drink from cacao beans, pouring it from cup to cup to make it bubbly, sometimes with chili or flowers in it. It was bitter, not sweet! Cacao beans were so special, people used them like money at the market.',
  'They played a ball game on long stone courts, with a big, heavy, bouncy ball made from the sap of rubber trees, long before most of the world knew about rubber. Players hit it with their hips and knees, never their hands, trying to get it through a stone ring high on the wall. That’s very, very hard!',
  'The Maya watched the sun, moon, stars and planets very carefully, night after night, especially the bright planet Venus. They wrote down what they saw, year after year, and made calendars so exact that they could tell when the moon would cover the sun.',
  'At the pyramid of Chichén Itzá, on the spring and autumn days when day and night are the same length, the setting sun makes a zigzag shadow on the steps that looks like a giant snake sliding down to a stone snake head at the bottom! Thousands of people still come to watch.',
  'The Maya are not just people from long ago. Millions of Maya people still live there today, and many still speak one of about thirty Maya languages, weave bright patterned cloth, grow corn, and keep the old calendars for planting and festivals. Hello, friends!',
  'The Maya watched the dark sky and found it full of wonders. So here I go, {name}. I’m coming out from under my leaf. I’m glowing bravely, and look, there are other fireflies, and Venus, and all the stars, glowing with me. The dark isn’t empty at all. It’s full of friends.',
];

export default {
  id: 'the-maya-stargazers-of-the-rainforest',
  title: 'The Maya: Stargazers of the Rainforest',
  mood: 'daytime',
  genre: 'ancientWorlds',
  blurb:
    'Lulu the firefly is scared of the dark, so she visits the ancient Maya, who built pyramids in the rainforest, wrote in glyphs, used one of the first zeros, drank frothy chocolate, played with rubber balls and studied the night sky. {name} helps Lulu glow bravely under the stars.',
  lesson:
    'True facts: the Maya built rainforest cities in Mexico and Central America; they wrote in glyphs and made bark-paper folding books; they used one of the first zeros (a shell sign); they drank chocolate and used cacao beans as money; they played a rubber-ball game with their hips; they watched Venus and made exact calendars; the Chichén Itzá serpent shadow appears at the equinoxes; millions of Maya people live there today.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending at dusk), with a Maya palette: rainforest green, jade, cacao brown, temple red and turquoise, with a little glyph border. Lulu is a tiny round firefly with big shy eyes and a small golden glow in her tail that gets brighter when she is brave; she narrates from a leaf at the edge of each page. The pages show the ancient Maya: stone pyramids above a green rainforest with monkeys and parrots, a scribe painting glyphs in a folding bark book, dot-and-bar numbers with a shell for zero, frothy chocolate poured from cup to cup and cacao beans at a market, a rubber-ball game through a stone ring, stargazers watching Venus, the serpent shadow on the steps of Chichén Itzá, Maya people today weaving bright cloth, and a starry dusk full of fireflies. Peaceful.',
  scenes: [
    'Lulu the tiny firefly peeking out from under a leaf as evening comes, her glow very small; the child kneeling beside her.',
    'Stone pyramids poking above a green rainforest, howler monkeys and parrots in the trees.',
    'A Maya scribe painting colourful glyphs in a folding bark-paper book; the child admiring the pictures.',
    'Dot-and-bar Maya numbers with a little shell for zero; Lulu sitting inside the zero.',
    'Frothy chocolate poured high from cup to cup, and a market where cacao beans are traded like coins.',
    'A long stone ball court, players bouncing a big rubber ball off their hips toward a stone ring high on the wall.',
    'Maya stargazers on top of a round observatory, watching the bright planet Venus in the evening sky.',
    'The zigzag snake shadow sliding down the steps of the Chichén Itzá pyramid at sunset, crowds watching.',
    'Maya people today weaving bright patterned cloth and smiling, a village with corn fields; the child waving hello.',
    'A starry dusk over the rainforest full of glowing fireflies; Lulu glowing bright and brave beside the child.',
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
      ask: 'At the market, {name} has three cacao beans. What should {name} do with them: trade them for a treat, or make a frothy drink?',
      options: [
        {
          icon: '🫘',
          label: 'Trade',
          line: '{name} trades the beans for a sweet ripe papaya. Lulu claps her wings.',
        },
        {
          icon: '☕',
          label: 'Frothy drink',
          line: '{name} pours the drink from cup to cup. Froth, froth, bubbles!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'The snake shadow slides down the pyramid! What should {name} do: wave hello to it, or count the steps?',
      options: [
        {
          icon: '👋',
          label: 'Wave hello',
          line: '{name} waves at the shadow snake. Lulu waves too, glowing a little brighter.',
        },
        {
          icon: '🔢',
          label: 'Count steps',
          line: '{name} counts the steps all the way down. Lulu glows to light each one.',
        },
      ],
    },
  ],
  voice: 'tender-lyrical',
  touches: ['talks-to-reader', 'feelings-strategy', 'you-can-be'],
} satisfies StarterStory;
