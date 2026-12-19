import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about glowing deep-sea creatures, guided by Lulu the
// firefly, who glows only a little and is scared of the dark: sunlight fades
// fast in the ocean and the deep sea is pitch dark, but most animals there
// make their own light; the anglerfish dangles a glowing lure; lanternfish
// are covered in glowing spots; some animals glow on their bellies to hide;
// the giant squid has some of the biggest eyes of any animal; the Mariana
// Trench is deeper than Mount Everest is tall; tiny plankton make waves glow
// blue at night.
//
// Facts checked against: NOAA Ocean Exploration, "What is bioluminescence?"
// and "Ocean zones"; Monterey Bay Aquarium Research Institute (MBARI),
// "Bioluminescence"; Smithsonian Ocean, "Giant Squid" and "Deep Sea";
// NOAA, "How deep is the Mariana Trench?"

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Lulu. Dark is scary!',
  'Down, down, darker!',
  'Look! Lights!',
  'A glowing fishing rod!',
  'Spots that glow!',
  'Glow to hide!',
  'Big, big eyes!',
  'So deep!',
  'Sparkly waves!',
  'Glow, glow! Hello, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Lulu the firefly. I glow a little, and the dark scares me. The deep sea is the darkest place of all!',
  'The deeper you go in the ocean, the darker it gets, until it’s black as night.',
  'But look! Most animals down there make their own light!',
  'The anglerfish has a glowing light on its head, like a fishing rod, to catch snacks.',
  'Lanternfish are covered in little glowing spots, like a string of lights.',
  'Some animals glow on their tummies, so fish below can’t see them!',
  'The giant squid has eyes as big as a dinner plate!',
  'The deepest part of the ocean is deeper than the tallest mountain is tall!',
  'At night, tiny sea creatures make waves sparkle blue on the beach!',
  'The dark sea is full of little lights, just like me. Glow, glow! Hello, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Lulu the firefly. I’m very small, I glow just a little, and the dark scares me. And I heard the deep sea is the darkest place on Earth! Will you hold my wing while we go down?',
  'Sunlight only shines into the top part of the ocean. The deeper you go, the darker it gets, until it’s black as midnight, all the time. Brrr, and cold too!',
  'But look! Little lights, blinking and glowing! Most of the animals in the deep sea make their own light, just like fireflies. It’s called bioluminescence.',
  'The anglerfish has a glowing light dangling from its head, like a fishing rod. Little fish swim over to see the light, and gulp! Snack time.',
  'Lanternfish are covered in little glowing spots, like a string of fairy lights. There are billions of them in the ocean!',
  'Some sea animals glow on their tummies. From below, they match the faint light above, so hungry fish can’t see them. Glowing to hide!',
  'Deep down lives the giant squid. It has some of the biggest eyes of any animal, as big as dinner plates, to see tiny glows in the dark.',
  'The deepest part of the ocean, the Mariana Trench, is so deep that the tallest mountain on Earth could sink in and disappear!',
  'Even near the beach, tiny sea creatures glow. At night, they can make crashing waves sparkle bright blue!',
  'The dark sea isn’t empty at all. It’s full of little lights, saying hello, finding friends, glowing bravely. Just like me. Glow, glow! Hello, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Lulu the firefly. I’m very small, I glow just a little, and the dark scares me. When night comes, I hide under a leaf. And I heard the deep sea is the darkest place on Earth! Gulp. Will you hold my wing while we go down in our little submarine?',
  'Sunlight only shines into the top part of the ocean. Below that, the water gets bluer, then darker, then darker still. Deep down, in what’s called the midnight zone, it’s black as night all the time, and very cold.',
  'But look! Little lights, blinking and glowing in blue and green! Scientists think about three out of every four animals in the deep sea make their own light, like fireflies do. It’s called bioluminescence, which means “living light.”',
  'The anglerfish has a glowing light dangling from its head, like a fishing rod with a lamp on the end. Little fish swim over to see the pretty light, and gulp! Snack time. Anglerfish have lots of pointy teeth, but they’re no bigger than a football.',
  'Lanternfish are small fish covered in little glowing spots, like a string of fairy lights. They may be the most common fish in the whole world, with billions and billions of them. Every night, they swim up to eat, and every morning they swim back down.',
  'Some sea animals glow on their tummies. From below, their glow matches the faint light coming from above, so hungry fish looking up can’t see their shadow. Glowing to hide! Other animals flash lights to scare or confuse.',
  'Deep down lives the giant squid, longer than a school bus. It has some of the biggest eyes of any animal, about as big as dinner plates, to spot the tiniest glows in the dark.',
  'The deepest part of the ocean, the Mariana Trench, is almost seven miles deep. If you dropped Mount Everest, the tallest mountain on Earth, into it, its top would still be more than a mile under water! Only a few people have ever been down there, in special submarines.',
  'Even near the beach, tiny sea creatures called plankton can glow. On some warm nights, they make crashing waves and footprints in wet sand sparkle bright blue!',
  'The dark sea isn’t empty at all. It’s full of little lights, saying hello, finding friends, glowing bravely. And my little glow is just like theirs. I’m coming out from under my leaf. Glow, glow! Hello, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Lulu the firefly. I’m very small, I glow just a little, and the dark scares me. When night comes, I hide under a leaf and hum to myself. And I heard the deep sea is the darkest place on Earth! Gulp. Will you hold my wing while we go down in our little round submarine? I’ll keep my glow on, just in case.',
  'Sunlight only shines into the top part of the ocean. Below about 600 feet, the water gets bluer, then darker, then darker still. Below about 3,000 feet, in what’s called the midnight zone, it’s black as night all the time, and very cold, and the water above presses down very hard.',
  'But look! Little lights, blinking and glowing in blue and green! Scientists think about three out of every four animals in the deep sea make their own light, using special chemicals in their bodies, like fireflies do. It’s called bioluminescence, which means “living light.” Blue light travels farthest in water, so most of it is blue.',
  'The anglerfish has a glowing light dangling from its head, like a fishing rod with a lamp on the end. The glow comes from tiny bacteria living inside it. Little fish swim over to see the pretty light, and gulp! Snack time. Anglerfish have lots of pointy teeth, but most are no bigger than a football.',
  'Lanternfish are small fish covered in little glowing spots, like a string of fairy lights. They may be the most common fish in the whole world, with billions and billions of them. Every night, they swim up toward the surface to eat, and every morning they swim back down into the dark, one of the biggest daily journeys on Earth.',
  'Some sea animals glow on their tummies. From below, their glow matches the faint light coming from above, so hungry fish looking up can’t see their shadow. Glowing to hide! Other animals flash lights to scare, squirt glowing goo to confuse, or blink patterns to find a friend.',
  'Deep down lives the giant squid, longer than a school bus. It has some of the biggest eyes of any animal, about as big as dinner plates, to spot the tiniest glows in the dark. It was so hard to find that nobody filmed one alive in the deep until 2012!',
  'The deepest part of the ocean, the Mariana Trench, is almost seven miles deep. If you dropped Mount Everest, the tallest mountain on Earth, into it, its top would still be more than a mile under water! Only a few people have ever been down there, in special submarines strong enough to handle the squeeze.',
  'Even near the beach, tiny sea creatures called plankton, too small to see one by one, can glow. On some warm nights, millions of them make crashing waves, splashing hands and footprints in wet sand sparkle bright electric blue!',
  'The dark sea isn’t empty at all. It’s full of little lights, saying hello, finding friends, finding food and glowing bravely. And my little glow is just like theirs. Maybe being small and a little bit glowy is exactly right. I’m coming out from under my leaf. Glow, glow! Hello, {name}!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Lulu the firefly. I’m very small, I glow just a little, and the dark scares me. When night comes, I hide under a leaf and hum to myself until the sun comes back. And I heard the deep sea is the darkest place on Earth, darker than any night! Gulp. Will you hold my wing while we go down in our little round submarine? I’ll keep my glow on, just in case.',
  'Sunlight only shines into the top part of the ocean. Below about 600 feet, the water gets bluer, then darker, then darker still. Below about 3,000 feet, in what’s called the midnight zone, it’s black as night all the time, close to freezing, and the water above presses down as hard as an elephant standing on a stamp.',
  'But look! Little lights, blinking and glowing in blue and green! Scientists think about three out of every four animals in the deep sea make their own light, by mixing special chemicals in their bodies, like fireflies do. It’s called bioluminescence, which means “living light.” Most of it is blue, because blue light travels farthest through water.',
  'The anglerfish has a glowing light dangling from its head, like a fishing rod with a lamp on the end. The glow comes from tiny bacteria living inside the lure, working together with the fish. Little fish swim over to see the pretty light, and gulp! Snack time. Anglerfish have lots of see-through pointy teeth, but most are no bigger than a football.',
  'Lanternfish are small fish covered in little glowing spots, like a string of fairy lights, in patterns that help them recognise each other. They may be the most common fish in the whole world, with billions and billions of them. Every night, they swim up toward the surface to eat, and every morning they swim back down into the dark, one of the biggest daily journeys of animals on Earth.',
  'Some sea animals glow on their tummies. From below, their glow matches the faint light coming from above, so hungry fish looking up can’t see their shadow. Glowing to hide! Other animals flash lights to scare, squirt glowing goo to confuse, light up whoever is chasing them like a burglar alarm, or blink patterns to find a friend.',
  'Deep down lives the giant squid, longer than a school bus. It has some of the biggest eyes of any animal, about as big as dinner plates, to spot the tiniest glows in the dark, maybe even the glow of a whale stirring up the water. It was so hard to find that nobody filmed one alive in the deep sea until 2012!',
  'The deepest part of the ocean, the Challenger Deep in the Mariana Trench, is almost seven miles deep. If you dropped Mount Everest, the tallest mountain on Earth, into it, its top would still be more than a mile under water! Only a few people have ever been down there, in special submarines strong enough to handle the squeeze. We know the Moon’s surface better than our own ocean floor.',
  'Even near the beach, tiny sea creatures called plankton, too small to see one by one, can glow when the water moves. On some warm nights, millions of them make crashing waves, splashing hands and footprints in wet sand sparkle bright electric blue, like the sea is full of stars!',
  'The dark sea isn’t empty at all. It’s full of little lights, saying hello, finding friends, finding food and glowing bravely in the biggest dark there is. And my little glow is just like theirs. Maybe being small and a little bit glowy is exactly right. I’m coming out from under my leaf. Glow, glow! Hello, {name}!',
];

export default {
  id: 'glowing-creatures-of-the-deep-sea',
  title: 'Glowing Creatures of the Deep Sea',
  mood: 'daytime',
  genre: 'learnOceans',
  blurb:
    'Lulu the firefly is scared of the dark, but {name} holds her wing, and down {name} and Lulu dive to the deepest, darkest sea, where most animals make their own light: an anglerfish with a glowing fishing rod, sparkly lanternfish, glow-to-hide tummies, a giant squid with dinner-plate eyes, and waves that sparkle blue.',
  lesson:
    'True facts: sunlight fades with depth, and the midnight zone below about 3,000 feet is always dark; about three-quarters of deep-sea animals make their own light (bioluminescence), mostly blue; the anglerfish uses a glowing lure lit by bacteria; lanternfish are among the most common fish and migrate up each night; counter-illumination hides animals’ shadows; the giant squid has some of the largest eyes of any animal; the Mariana Trench is about seven miles deep; glowing plankton can make waves sparkle blue.',
  artStyle:
    'Glowing, gentle science picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode sinking into a deep glowing blue), with a deep-sea palette: sunlit turquoise fading to navy and inky black, with glowing electric blue, soft green and gold lights, and a little bubble border. Lulu is a tiny round firefly with big shy eyes and a small golden glow in her tail that gets brighter when she is brave; she rides in a little round submarine with the child. The pages show the ocean getting darker zone by zone, a dark sea full of tiny blue and green lights, a friendly-looking anglerfish with a glowing lure, a school of lanternfish with glowing spots, a fish glowing on its tummy to hide, a giant squid with huge eyes, a submarine above the deep trench with a little mountain for size, glowing blue waves on a beach at night, and Lulu glowing brightly among sea lights. Peaceful.',
  scenes: [
    'Lulu the firefly peeking nervously out of a little round submarine, her glow small; the child holding her wing.',
    'The ocean seen from the side, turquoise at the top fading to dark navy and black at the bottom, the submarine sinking slowly.',
    'The dark deep sea full of tiny blinking blue and green lights; Lulu’s eyes wide with wonder.',
    'A small, round anglerfish with a glowing lure dangling from its head; a little fish swimming over to look.',
    'A school of lanternfish covered in glowing spots like fairy lights, swirling past the submarine window.',
    'A fish glowing softly on its tummy, its shadow disappearing against the faint light above.',
    'A giant squid with enormous dinner-plate eyes peering at the submarine; the child waving gently.',
    'The submarine above a very deep trench, with a little Mount Everest drawn inside it, still under water.',
    'Waves crashing on a beach at night, sparkling electric blue; the child’s footprints glowing in the wet sand.',
    'Lulu glowing big and bright and brave among the deep-sea lights, the child smiling beside her.',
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
      ask: 'If {name} could glow like a sea creature, which colour should it be: ocean blue, or bright green?',
      options: [
        {
          icon: '💙',
          label: 'Ocean blue',
          line: '{name} picks blue, the colour that shines farthest in the sea. Glow!',
        },
        {
          icon: '💚',
          label: 'Bright green',
          line: '{name} picks green, like a happy little lantern. Glow!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'The waves are sparkling blue! What should {name} do: splash in them, or draw a picture in the wet sand?',
      options: [
        {
          icon: '💦',
          label: 'Splash',
          line: '{name} splashes, and the water sparkles like a shower of blue stars!',
        },
        {
          icon: '✏️',
          label: 'Draw',
          line: '{name} draws a firefly in the wet sand, and it glows blue. Lulu gasps.',
        },
      ],
    },
  ],
  voice: 'tender-lyrical',
  touches: ['talks-to-reader', 'feelings-strategy', 'ask-why'],
} satisfies StarterStory;
