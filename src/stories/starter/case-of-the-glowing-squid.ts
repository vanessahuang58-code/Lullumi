import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'New case! Glowing water!',
  '{name} and Nova. Dive!',
  'Clue one: tiny lights.',
  'Fallen stars? No!',
  'Clue two: lights swim.',
  'Clue three: a trail.',
  'Squeak, squeak. Polish!',
  'A squid! Blink, blink.',
  'She’s calling!',
  'Blink back! Friends!',
  'Glow… slow… low.',
  'Case closed. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Nova the cat are detectives. They find out why things happen. Tonight, a man calls them. “Come fast! The sea is glowing!”',
  'They get in their little submarine. It’s a boat that goes under the water. Nova doesn’t like to get wet, so she brings a towel.',
  'They look for clues. Here’s the first one. There are tiny blue lights all over the water!',
  '“I know!” says Nova. “The stars fell in the sea!” {name} looks up. No, the stars are all still in the sky.',
  'Here’s another clue. The lights are swimming! They’re animals! Some sea animals can make their own light.',
  'Here’s one more clue. A trail of light goes down, down, down into the dark water. They follow it.',
  'Nova can’t swim, but she can clean! She rubs the window with her fluffy tail. Squeak, squeak! Now they can see very well.',
  '{name} looks out the clean window. There’s a little squid! Her light goes on and off. Blink, blink… blink, blink.',
  '“She does it the same way each time!” says {name}. “She’s trying to say something!” But who is she talking to?',
  '{name} blinks the submarine’s light too. Blink, blink! Now it’s a very big message. And glowing squid come from all around!',
  'The little squid was lost! She was calling her friends. Now they swim together and glow.',
  'The detectives did it! They go home. Nova dries off with her towel. But she isn’t even wet! Goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Case file. Nine o’clock at night. Mr. Waverly, the lighthouse keeper, calls with a puzzle: “The water in Moonshell Bay is glowing!”',
  'Detectives {name} and Nova climb into the little round submarine. Nova hates getting wet, so she has brought a towel. Just in case.',
  'Clue number one: tiny lights in the water. Blue-green dots, hundreds of them, twinkling all around the submarine.',
  '“I know!” says Nova. “Stars fell out of the sky!” {name} looks up through the hatch. Every star is still there. Wrong guess.',
  'Clue number two: the lights are moving. They swim! True fact: some sea animals can make their own light. It’s called bioluminescence.',
  'Clue number three: a sparkly trail, curling down into the deep, dark water like a glowing ribbon. The detectives follow it.',
  'Nova won’t touch the water, but she will polish the window. Squeak, squeak, squeak. It’s the cleanest window in the whole sea.',
  'And through that very clean window, {name} spots her: a little squid, glowing. Blink, blink, pause. Blink, blink, pause.',
  '“It’s a pattern,” whispers {name}. “She’s sending a message!” True fact: some squid flash their lights to talk to each other.',
  'So {name} blinks the submarine’s light. Blink, blink. And from all around, glowing friends come swimming. The little squid had been lost!',
  'Now the squid and her friends swim together in a slow, glowing circle. Their lights grow softer, and softer, and soft.',
  'Case closed. Back at home, Nova dries herself carefully with her towel. She never got wet once. Goodnight, detectives.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Case file. Nine o’clock at night. Mr. Waverly, the lighthouse keeper with the very long beard, calls with a puzzle: “The water in Moonshell Bay is glowing! Please come quick.”',
  'Detectives {name} and Nova climb into the little round submarine. Nova is a cat, and she hates getting wet, so she has brought a fluffy towel. Just in case.',
  'Clue number one: tiny lights in the water. Blue-green dots, hundreds of them, twinkling all around the submarine like a snow globe after a shake.',
  '“I’ve solved it,” says Nova. “Stars fell out of the sky!” {name} looks up through the hatch and counts. Every star is still there. Wrong guess.',
  'Clue number two: the lights are moving. They swim and swirl! True fact: some sea animals can make their own light inside their bodies. It’s called bioluminescence.',
  'Clue number three: a sparkly trail, curling down into the deep, dark water like a glowing ribbon. The detectives steer after it, very slowly.',
  'Nova won’t touch the water, not even with one whisker, but she will polish the window with her tail. Squeak, squeak, squeak. It’s the cleanest window in the sea.',
  'And through that very clean window, {name} spots her: a little squid, glowing pale blue. Blink, blink, pause. Blink, blink, pause. Over and over.',
  '“It’s a pattern,” whispers {name}. “She’s sending a message!” True fact: some squid really do flash their lights on and off to signal to each other.',
  'So {name} blinks the submarine’s light. Blink, blink. And from all around, glowing friends come swimming out of the dark. The little squid had been lost, calling for them!',
  'Now the squid and all her friends swim together in a slow, glowing circle. Their lights grow softer, and softer, like the end of a song.',
  'Case closed. Back at home, Nova dries herself very carefully with her fluffy towel. She never got wet once. Goodnight, detectives. Goodnight, little squid.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Case file. Nine o’clock at night. Mr. Waverly, the lighthouse keeper with the very long beard, calls with a puzzle: “The water in Moonshell Bay is glowing! I’ve never seen anything like it. Please come quick.”',
  'Detectives {name} and Nova climb into the little round submarine. Nova is a cat, and she hates getting wet more than anything, so she has brought a fluffy towel. Just in case.',
  'Clue number one: tiny lights in the water. Blue-green dots, hundreds and hundreds of them, twinkling all around the submarine like a snow globe after a good shake.',
  '“I’ve solved it already,” says Nova. “Stars fell out of the sky!” {name} looks up through the hatch and counts. The stars are all still there, right where they belong. Wrong guess.',
  'Clue number two: the lights are moving. They swim and swirl and dart away! True fact: some sea animals can make their very own light inside their bodies. It’s called bioluminescence.',
  'Clue number three: a sparkly trail, curling down into the deep, dark water like a glowing ribbon. The detectives steer after it, slowly, quietly, the way you walk past a sleeping baby.',
  'Nova won’t touch the water, not even with the tip of one whisker, but she will polish the window with her tail. Squeak, squeak, squeak. It is now the cleanest window in the whole sea.',
  'And through that very clean window, {name} spots her: a little squid, glowing pale blue, no bigger than a spoon. Blink, blink, pause. Blink, blink, pause. Over and over again.',
  '“It’s a pattern,” whispers {name}. “She’s sending a message!” True fact: some squid really do flash their lights on and off to signal to each other in the dark.',
  'So {name} blinks the submarine’s light, just the same way. Blink, blink. And from all around, glowing friends come swimming out of the dark. The little squid had been lost, calling for them!',
  'Now the squid and all her friends swim together in a slow, glowing circle around the submarine. Their lights grow softer, and softer, like the very end of a lullaby.',
  'Case closed. Back at home, Nova dries herself very carefully with her fluffy towel, paws and all. She never got wet once. Goodnight, detectives. Goodnight, little squid.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Case file. Nine o’clock at night. Mr. Waverly, the lighthouse keeper with the very long beard and the very small teacup, calls with a puzzle: “The water in Moonshell Bay is glowing! I’ve never seen anything like it. Please come quick.”',
  'Detectives {name} and Nova climb into the little round submarine with the porthole window. Nova is a cat, and she hates getting wet more than anything in the world, so she has brought a fluffy towel. Just in case.',
  'Clue number one: tiny lights in the water. Blue-green dots, hundreds and hundreds of them, twinkling all around the submarine like a snow globe after a good shake. {name} writes it in the case book.',
  '“I’ve solved it already,” says Nova, very sure. “Stars fell out of the sky!” {name} looks up through the hatch and counts. The stars are all still there, right where they belong. Wrong guess, Detective Nova.',
  'Clue number two: the lights are moving. They swim and swirl and dart away! Stars can’t swim. True fact: some sea animals can make their very own light inside their bodies. It’s called bioluminescence.',
  'Clue number three: a sparkly trail, curling down into the deep, dark water like a glowing ribbon. The detectives steer after it, slowly, quietly, the way you tiptoe past a sleeping baby.',
  'Nova won’t touch the water, not even with the tip of one whisker, but she will polish the window with her tail, again and again. Squeak, squeak, squeak. It is now the cleanest window in the whole sea.',
  'And through that very clean window, {name} spots her: a little squid, glowing pale blue, no bigger than a spoon, with big round eyes. Blink, blink, pause. Blink, blink, pause. Over and over again.',
  '“It’s a pattern,” whispers {name}. “She isn’t just glowing. She’s sending a message!” True fact: some squid really do flash their lights on and off to signal to each other in the dark.',
  'So {name} blinks the submarine’s light, just the same way. Blink, blink. And from all around, glowing friends come swimming out of the dark, dozens of them. The little squid had been lost, calling for them!',
  'Now the squid and all her friends swim together in a slow, glowing circle around the submarine. The bay grows still. Their lights grow softer, and softer, like the very last notes of a lullaby.',
  'Case closed. Back at home, Nova dries herself very carefully with her fluffy towel, paws, tail and ears. She never got wet once. The case book goes on the shelf. Goodnight, detectives. Goodnight, little squid.',
];

export default {
  id: 'case-of-the-glowing-squid',
  title: 'The Case of the Glowing Squid',
  mood: 'bedtime',
  genre: 'mysteries',
  voice: 'case-file',
  touches: ['animal-detectives', 'ask-why'],
  blurb:
    'The night sea in Moonshell Bay is glowing, and Detectives {name} and Nova dive in to find out why. Follow the clues to a little squid with a big message.',
  lesson: 'When someone keeps signaling, they may be asking for help, so answer back.',
  artStyle:
    'Hushed, glowing picture-book art in deep ink and wash with luminous gouache highlights, like a detective’s night logbook: a dark indigo sea under a starry sky, a striped lighthouse on a rock, and a little round yellow submarine with a big porthole window. Hundreds of tiny blue-green lights drift and swirl in the water; a soft glowing trail curls into the deep. Nova is a sleek grey cat detective with a tiny notebook and a fluffy pink towel over one shoulder, always polishing the window with her tail. The little squid is pale blue and spoon-sized, with big round eyes, glowing gently. Mr. Waverly is an old lighthouse keeper with a very long beard and a very small teacup. Palette of midnight blue, sea green and soft aqua light, calm and cozy, never scary.',
  scenes: [
    'Mr. Waverly at the lighthouse window, pointing at the glowing bay.',
    '{name} and Nova climbing into a little round submarine; Nova clutching a towel.',
    'Hundreds of tiny blue-green lights around the submarine.',
    'Nova pointing up, {name} counting stars through the hatch.',
    'Glowing lights swimming and swirling past the window.',
    'A glowing ribbon trail curling down into the deep.',
    'Nova polishing the porthole with her tail. Squeak!',
    'A little spoon-sized squid blinking through the clean window.',
    '{name} whispering, noticing the blink-blink pattern.',
    'The submarine light blinking; glowing friends swimming in from all sides.',
    'Squid swimming in a slow glowing circle, lights fading softly.',
    'Back home: Nova drying off with her towel, the case book on the shelf.',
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
      ask: 'What should {name} bring on the case: a flashlight or a magnifying glass?',
      options: [
        {
          icon: '🔦',
          label: 'A flashlight',
          line: '{name} packs a flashlight, just in case.',
        },
        {
          icon: '🔍',
          label: 'A magnifying glass',
          line: '{name} packs a magnifying glass, just in case.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} follow the trail: slow and quiet, or headlights on?',
      options: [
        {
          icon: '🤫',
          label: 'Slow and quiet',
          line: '{name} steers slow and quiet. The little lights stay close.',
        },
        {
          icon: '💡',
          label: 'Headlights on',
          line: '{name} flicks the headlights on. The lights hide! Off again, softly.',
        },
      ],
    },
  ],
} satisfies StarterStory;
