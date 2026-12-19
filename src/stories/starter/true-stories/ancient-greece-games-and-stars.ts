import type { PageTexts, StarterStory } from '../types';

// A true book about ancient Greece told by Luna the star pup, who counts
// everyone so nobody is left out and finds waiting very hard: islands and
// olives, the word "alphabet," the first Olympic Games and their peace,
// open-air theatres with masks, voting in Athens, the Parthenon, Archimedes'
// "Eureka!", and the Greek star pictures we still use.
//
// Facts checked against: Britannica, "ancient Greek civilization," "Olympic
// Games," "Greek alphabet," "Theatre of Epidaurus," "Athenian democracy,"
// "Parthenon," "Archimedes" and "Antikythera mechanism"; the International
// Olympic Committee, "Ancient Olympic Games." Left out: wars, and the
// writers and thinkers who have their own books.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Luna. One, two, three!',
  'Blue sea! Islands!',
  'Alpha, beta... ABC!',
  'Run! Win a leaf crown!',
  'A happy mask! A sad mask!',
  'Vote! Count, count!',
  'A temple on a hill!',
  'Splash! Eureka!',
  'Star pictures!',
  'We all finished! Yay, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Luna the star pup. I count everyone, so nobody is left out!',
  'Long ago in Greece, people lived on sunny islands by a bright blue sea.',
  'Their first two letters were alpha and beta. That’s where “alphabet” comes from!',
  'They held the first Olympic Games. Winners got a crown of olive leaves!',
  'They put on plays outside, wearing big happy and sad masks.',
  'In Athens, people voted to decide things together. Count the votes!',
  'They built a beautiful temple called the Parthenon on a hill.',
  'A man named Archimedes jumped out of his bath and shouted, “Eureka!”',
  'They told stories about the star pictures in the night sky. We still use the names!',
  'Ready, set, go! We all finished the race, {name}. Nobody was left out!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Luna the star pup. I count everyone, so nobody gets left out. But waiting is SO hard! There’s a race later, and I can’t wait. Let’s visit ancient Greece while we wait.',
  'About 2,500 years ago, people in Greece lived on sunny hills and islands by a bright blue sea, growing olives and grapes.',
  'The first two letters of their alphabet were alpha and beta. Put them together, and you get the word “alphabet”!',
  'The Greeks held the very first Olympic Games. Runners raced, and winners got a crown made of olive leaves. Even fighting stopped, so people could travel to the games safely!',
  'People watched plays in giant theatres outside. Actors wore big masks, happy ones for funny plays and sad ones for sad plays.',
  'In the city of Athens, people met and voted to decide things together. Each vote was counted. I love counting!',
  'On a hill above Athens, they built a beautiful temple called the Parthenon, with rows and rows of tall white columns.',
  'A clever man named Archimedes noticed the water go up when he got in the bath. He jumped out and shouted, “Eureka!” That means “I found it!”',
  'The Greeks told stories about the star pictures in the sky, like the Great Bear and Orion the hunter. We still use those names!',
  'Ready, set, go! We ran the race together, {name}, and I counted everyone at the finish line. Nobody was left out. And the waiting was worth it!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Luna the star pup. I count everyone, so nobody gets left out: one, two, three, four... But waiting is SO hard for me! There’s a big race later today, and my paws won’t stay still. Let’s visit ancient Greece while we wait.',
  'About 2,500 years ago, people in Greece lived on sunny hills and on hundreds of islands in a bright blue sea. They grew olives and grapes, and sailed from island to island in wooden ships.',
  'The first two letters of the Greek alphabet were alpha and beta. Put them together, and you get our word “alphabet”! Many letters we use today came from the Greek ones.',
  'The Greeks held the very first Olympic Games, about 2,800 years ago, every four years in a place called Olympia. Runners raced, and winners got a crown made of olive leaves. During the games, fighting stopped, so everyone could travel there safely!',
  'People watched plays in giant theatres built into hillsides, under the open sky. Actors wore big masks, happy ones for funny plays and sad ones for sad plays. In one theatre, a whisper on the stage can be heard in the very back row!',
  'In the city of Athens, people met together and voted to decide things, instead of one person deciding for everyone. Each vote was counted. At first, only some people could vote. Today, every grown-up in many countries can!',
  'On a rocky hill above Athens, they built a beautiful temple called the Parthenon, with rows and rows of tall white marble columns. It’s still standing, about 2,400 years later!',
  'A clever man named Archimedes noticed the water go up when he stepped into his bath. That gave him a big idea for measuring things. The story says he jumped out and shouted, “Eureka!” That means “I found it!”',
  'The Greeks told stories about the star pictures in the night sky, like the Great Bear and Orion the hunter. We still use many of those names! They even built a tiny machine of gears to show where the sun and moon would be.',
  'Ready, set, go! We ran the race together, {name}, and I counted everyone at the finish line: one, two, three, all of us. Nobody was left out. And you know what? The waiting was worth it!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Luna the star pup. I count everyone, so nobody gets left out: one, two, three, four... But waiting is SO hard for me! There’s a big race later today, and my paws won’t stay still, and my tail won’t stop wagging. Let’s visit ancient Greece while we wait. Maybe it will help the time go faster.',
  'About 2,500 years ago, people in Greece lived on sunny, rocky hills and on hundreds of islands in a bright blue sea. They grew olives and grapes, made olive oil for cooking and lamps, and sailed from island to island in wooden ships.',
  'The first two letters of the Greek alphabet were alpha and beta. Put them together, and you get our word “alphabet”! Many of the letters we use today came from the Greek ones, by way of the Romans.',
  'The Greeks held the very first Olympic Games, about 2,800 years ago, every four years in a place called Olympia. At first there was just one foot race! Winners got a crown made of olive leaves. During the games, a special peace was called, so everyone could travel there safely.',
  'People watched plays in giant theatres built into hillsides, under the open sky, with thousands of seats. Actors wore big masks, happy ones for funny plays and sad ones for sad plays. In the theatre at Epidaurus, a whisper on the stage can be heard in the very back row!',
  'In the city of Athens, people met together and voted to decide things, instead of one king deciding for everyone. This was called democracy, “power of the people.” Each vote was counted. At first, only some men could vote. Today, every grown-up in many countries can!',
  'On a rocky hill above Athens, called the Acropolis, they built a beautiful temple called the Parthenon, with rows and rows of tall white marble columns. It’s still standing, about 2,400 years later, and people come from all over the world to see it.',
  'A clever man named Archimedes noticed the water go up when he stepped into his bath. That gave him a big idea for measuring the size of odd-shaped things, like a crown. The story says he jumped out and shouted, “Eureka!” That means “I found it!”',
  'The Greeks told stories about the star pictures in the night sky, like the Great Bear and Orion the hunter. We still use many of those names! They even built a tiny machine of bronze gears, found in a shipwreck, to show where the sun and moon would be.',
  'Ready, set, go! We ran the race together, {name}, and I counted everyone at the finish line: one, two, three, all of us. Nobody was left out, so everybody gets an olive-leaf crown. And you know what? The waiting was worth it!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Luna the star pup. I count everyone, so nobody gets left out: one, two, three, four... But waiting is SO hard for me! There’s a big race later today, and my paws won’t stay still, my tail won’t stop wagging, and I’ve already asked “Is it time yet?” eleven times. Let’s visit ancient Greece while we wait. Maybe it will help the time go faster.',
  'About 2,500 years ago, people in Greece lived on sunny, rocky hills and on hundreds of islands in a bright blue sea. They grew olives and grapes, made olive oil for cooking and for their lamps, and sailed from island to island in wooden ships with big square sails.',
  'The first two letters of the Greek alphabet were alpha and beta. Put them together, and you get our word “alphabet”! Many of the letters we use today came from the Greek ones, carried along by the Romans, and Greek letters are still used in maths and science.',
  'The Greeks held the very first Olympic Games, about 2,800 years ago, every four years in a place called Olympia. At first there was just one short foot race! Later came wrestling, jumping and chariot races. Winners got a crown made of olive leaves, and during the games a special peace was called, so everyone could travel there safely.',
  'People watched plays in giant theatres built into hillsides, under the open sky, with thousands of stone seats. Actors wore big masks, happy ones for funny plays and sad ones for sad plays, so everyone could see their faces from far away. In the theatre at Epidaurus, a whisper on the stage can be heard in the very back row!',
  'In the city of Athens, people met together and voted to decide things, instead of one king deciding for everyone. This was called democracy, which means “power of the people.” Each vote was counted, sometimes with pebbles. At first, only some men could vote. Today, every grown-up in many countries can, and it all started with an idea in Athens.',
  'On a rocky hill above Athens, called the Acropolis, they built a beautiful temple called the Parthenon, with rows and rows of tall white marble columns that bulge very slightly so they look perfectly straight from far away. It’s still standing, about 2,400 years later.',
  'A clever man named Archimedes noticed the water go up when he stepped into his bath. That gave him a big idea for measuring the size of odd-shaped things, like a king’s crown. The story says he was so excited, he jumped out and ran down the street shouting, “Eureka!” That means “I found it!” Hopefully he grabbed a towel.',
  'The Greeks told stories about the star pictures in the night sky, like the Great Bear and Orion the hunter, and we still use many of those names! They even built a tiny machine of bronze gears, found in an old shipwreck, that could show where the sun and moon would be. Some people call it the first computer.',
  'Ready, set, go! We ran the race together, {name}, and I counted everyone at the finish line: one, two, three, all of us. Nobody was left out, so everybody gets an olive-leaf crown. And you know what? The waiting was worth it! Next time, I’ll only ask “Is it time yet?” ten times.',
];

export default {
  id: 'ancient-greece-games-and-stars',
  title: 'Ancient Greece: Games, Masks and Stars',
  mood: 'daytime',
  genre: 'ancientWorlds',
  blurb:
    'Luna the star pup can’t wait for a big race, so she visits ancient Greece, where people gave us the word “alphabet,” the first Olympic Games, theatres with masks, voting, the Parthenon, “Eureka!” and the star pictures we still use. {name} runs the race too, and nobody is left out.',
  lesson:
    'True facts: ancient Greece (about 2,500 years ago) gave us the word alphabet (alpha + beta), the first Olympic Games at Olympia with olive-leaf crowns and a travel truce, open-air theatres with masks (Epidaurus), democracy in Athens, the Parthenon, Archimedes and his “Eureka,” Greek names for star pictures, and the Antikythera gear machine.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with an ancient Greek palette: sea blue, marble white, olive green, terracotta orange and sunny gold, with a little wave-pattern border. Luna is a lavender grey wolf pup with a golden star on her forehead and a yellow scarf; she counts on her paws and narrates from a corner of each page. The pages show ancient Greece: white houses on islands in a blue sea, olive trees, the letters alpha and beta, runners racing at Olympia and an olive-leaf crown, a hillside stone theatre with happy and sad masks, people voting with pebbles in Athens, the Parthenon on its hill, Archimedes leaping from his bath, Greek star pictures over the sea, and a friendly race. Peaceful.',
  scenes: [
    'Luna the star pup bouncing on her paws by a starting line, counting friends; the child waiting beside her.',
    'White houses on sunny islands in a bright blue sea, olive trees and a wooden ship with a square sail.',
    'The Greek letters alpha and beta glowing, joining to spell the word “alphabet”; the child pointing.',
    'Runners racing in the stadium at Olympia; a winner receiving a crown of olive leaves.',
    'A huge stone theatre built into a hillside; actors in big happy and sad masks; the child in the back row hearing a whisper.',
    'People in Athens voting by dropping pebbles into pots; Luna counting the pebbles on her paws.',
    'The Parthenon with its tall white columns on a rocky hill above the city, under a blue sky.',
    'Archimedes leaping out of his overflowing bath, shouting “Eureka!” with a towel flying; the child laughing.',
    'Greek star pictures like the Great Bear and Orion drawn in gold over the sea, and a tiny bronze gear machine.',
    'Luna, the child and friends crossing a finish line together, everyone wearing an olive-leaf crown.',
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
      ask: 'The actors let {name} try on a mask. Which one: the happy mask, or the sad mask?',
      options: [
        {
          icon: '😄',
          label: 'Happy mask',
          line: '{name} puts on the happy mask, and the whole theatre laughs along.',
        },
        {
          icon: '😢',
          label: 'Sad mask',
          line: '{name} puts on the sad mask. Boo-hoo! Then {name} peeks out and grins.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'It’s time for the race! How should {name} run it: super fast, or hand in hand with Luna?',
      options: [
        {
          icon: '💨',
          label: 'Super fast',
          line: '{name} zooms off like the wind, then waits at the end to cheer for everyone.',
        },
        {
          icon: '🤝',
          label: 'Hand in hand',
          line: '{name} takes Luna’s paw, and the two friends run side by side, laughing.',
        },
      ],
    },
  ],
  voice: 'counting-days',
  touches: ['talks-to-reader', 'shout-along', 'you-can-be'],
} satisfies StarterStory;
