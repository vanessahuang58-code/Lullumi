import type { PageTexts, StarterStory } from './types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'On the beach, {name} finds a giant teacup with pink flowers, big enough to sit in. It has a saucer for a lid and a little propeller on the back. {name}, Lumi the fox and Dream the bunny climb in, close the lid, and… glug, glug. It’s a submarine!',
  'Down, down they go. Sunlight wiggles through the water. Fish of every color swim past the window, and a sea turtle gives them a slow, friendly wave.',
  'They float over Coral City. Seahorses race, crabs dance sideways down the street, and a group of clownfish get into a giggly traffic jam.',
  'Deeper down, it gets dark. But then the lights come on: glowing jellyfish like lanterns, tiny sparkly sea-specks like stars, and a fish with a little light on its head.',
  'At the very bottom, by an old sunken ship, a giant shadow moves. Two huge eyes blink. It’s a GIANT SQUID! Its long arms reach toward the teacup.',
  '“Go, go, go!” says Lumi. The propeller whirrs. They zoom around rocks and through a forest of seaweed. But the giant squid follows them everywhere!',
  'Then {name} notices something. The squid isn’t looking at them. It’s looking at the teacup. And it’s holding a giant saucer with the very same pink flowers. “I think this is the squid’s teacup!” says {name}.',
  'They stop. The squid taps very gently on the window. “Excuse me,” it says shyly. “That’s my teacup. I lost it in a storm. And it’s nearly tea time.”',
  'So they all have tea time at the bottom of the sea, with seaweed tea and sea biscuits. The turtle comes, and the jellyfish too. The giant squid tells the funniest jokes.',
  'To get home, the squid blows a giant bubble around them. It floats up, up, up, and pops softly on the beach. And sticking out of the sand is the squid’s giant teaspoon, which it forgot to take back.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'On the beach, {name} finds a giant teacup painted with pink flowers, big enough to sit in. It has a saucer for a lid and a little propeller on the back. {name}, Lumi the fox and Dream the bunny climb in, close the lid, and… glug, glug. It’s a submarine!',
  'Down, down, down they go. Sunlight wiggles through the green-blue water. Fish of every color swim past the round window, and a sea turtle gives them a slow, friendly wave.',
  'They float over Coral City, bright with pinks and oranges. Seahorses race, crabs dance sideways down the street, and a group of clownfish get into a giggly traffic jam.',
  'Deeper down, it gets darker and darker. But then the lights come on: glowing jellyfish like lanterns, tiny sparkly sea-specks like stars, and a little fish with a light on its head.',
  'At the very bottom, beside an old sunken ship, a giant shadow moves. Two huge eyes blink open. It’s a GIANT SQUID! Its long, long arms reach slowly toward the teacup.',
  '“Go, go, go!” says Lumi. The propeller whirrs. They zoom around rocks and through a swaying forest of seaweed. But wherever they go, the giant squid follows!',
  'Then {name} notices something important. The squid isn’t looking at them. It’s looking at the teacup. And it’s holding a giant saucer with the very same pink flowers. “I think this is the squid’s teacup!” says {name}.',
  'They stop. The squid taps very gently on the window with the tip of one arm. “Excuse me,” it says shyly. “That’s my teacup. I lost it in a storm. And it’s nearly tea time.”',
  'So they all have tea time at the bottom of the sea, with seaweed tea and crunchy sea biscuits. The turtle comes, and the jellyfish too. The giant squid tells the funniest jokes they’ve ever heard.',
  'To get home, the squid blows a giant bubble around them. It floats up, up, up, and pops softly on the beach. And sticking out of the sand is the squid’s giant teaspoon, which it forgot to take back.',
];

/** Ages 6-7 at the hardest level and ages 8-9 at the middle level share these words. */
const sixToSevenChallenging: PageTexts = [
  'On the beach, {name} finds a giant teacup painted with pink flowers, big enough for three friends to sit in. It has a saucer for a lid, a round glass window and a little propeller on the back. {name}, Lumi the fox and Dream the bunny climb in, close the lid, and… glug, glug, glug. It’s a submarine!',
  'Down, down, down they go. Sunlight wiggles and dances through the green-blue water. Fish of every color you can think of swim past the round window, and a sea turtle gives them a slow, friendly wave with one flipper.',
  'They float over Coral City, bright with pinks and oranges and purples. Seahorses race each other, crabs dance sideways down the main street, and a group of clownfish get into a very giggly traffic jam.',
  'Deeper down, it gets darker and darker, until it’s as dark as night. But then the lights come on: glowing jellyfish like floating lanterns, tiny sparkly sea-specks like stars, and a funny little fish with a light dangling on its head.',
  'At the very bottom, beside an old sunken ship, a giant shadow moves in the gloom. Two huge eyes, as big as dinner plates, blink open. It’s a GIANT SQUID! Its long, long arms reach slowly toward the teacup.',
  '“Go, go, go!” says Lumi. The propeller whirrs as fast as it can. They zoom around rocks, under the sunken ship and through a swaying forest of seaweed. But wherever they go, the giant squid follows close behind!',
  'Then {name} notices something important. The squid isn’t looking at them at all. It’s looking at the teacup. And in one arm it’s holding a giant saucer with the very same pink flowers. “Wait! I think this is the squid’s teacup!” says {name}.',
  'They stop the propeller. The squid swims up and taps very gently on the window with the tip of one arm. “Excuse me,” it says shyly, in a bubbly voice. “That’s my teacup. I lost it in a storm. And it’s nearly tea time.”',
  'So they all have tea time together at the bottom of the sea, with warm seaweed tea and crunchy sea biscuits. The turtle comes, and the jellyfish too, glowing for extra light. The giant squid tells the funniest jokes they’ve ever heard.',
  'To get home, the squid blows a giant bubble around the three friends. It floats up, up, up through the water, and pops softly on the beach. And sticking out of the sand is the squid’s giant teaspoon, which it forgot to take back.',
];

export default {
  id: 'deep-sea-teacup-submarine',
  title: 'The Deep Sea Teacup Submarine',
  mood: 'daytime',
  genre: 'adventure',
  blurb:
    'A giant flowery teacup on the beach turns out to be a submarine! You, Lumi and Dream dive past Coral City to the very bottom of the sea, where a giant squid starts to follow you.',
  lesson:
    'Not everything big and surprising is scary: look closely, and you might find a new friend who just wants tea.',
  artStyle:
    'Dreamy, deep-sea adventure picture-book art with exaggerated scale and rich watery textures: a giant pink-flowered teacup submarine with a saucer lid, round window and little propeller, sunlight rippling through green-blue water, a friendly sea turtle, a bright Coral City with racing seahorses, dancing crabs and a clownfish traffic jam, glowing jellyfish lanterns and sparkly sea-specks in the dark depths, an old sunken ship, a swaying seaweed forest, a huge, gentle giant squid with dinner-plate eyes holding a matching saucer, a tea party on the seabed, a giant bubble rising to the beach. Ocean blues and teals with coral pinks and glowing golds. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Wondrous, surprising and cozy.',
  scenes: [
    'A sunny beach: the child, Lumi the orange fox and Dream the white bunny climbing into a giant pink-flowered teacup with a saucer lid and a propeller.',
    'The teacup submarine sinking through sunlit water, colorful fish passing the window, a sea turtle waving.',
    'Coral City: seahorses racing, crabs dancing sideways, a giggly clownfish traffic jam.',
    'The dark deep sea lit by glowing jellyfish lanterns, sparkly sea-specks and a little fish with a light on its head.',
    'An old sunken ship and a giant squid with huge eyes reaching slowly toward the teacup.',
    'The teacup zooming through a seaweed forest, the giant squid following.',
    'The child pointing at the squid holding a giant saucer with the same pink flowers as the teacup.',
    'The giant squid shyly tapping on the teacup window with the tip of one arm.',
    'A tea party at the bottom of the sea with the squid, the turtle and glowing jellyfish.',
    'A giant bubble popping on the beach; the friends laughing beside a giant teaspoon stuck in the sand.',
  ],
  text: {
    '2-3': {
      simple: [
        'A big teacup! Get in!',
        'Down, down! Fish!',
        'Crabs dance!',
        'Glowy lights!',
        'Big eyes! A squid!',
        'Zoom, zoom!',
        'Look! Its saucer!',
        '“My teacup, please.”',
        'Tea time! Yum!',
        'Bubble! Pop! Hi, {name}!',
      ],
      harder: [
        'The teacup is a submarine!',
        'Down they go. Hello, fish!',
        'Crabs dance in Coral City.',
        'Jellyfish glow like lanterns.',
        'Oh! A giant squid!',
        'They zoom away. It follows!',
        '{name} sees a matching saucer.',
        'The squid wants its teacup!',
        'Everyone has tea time.',
        'A bubble takes {name} home!',
      ],
      challenging: [
        '{name} finds a giant teacup. It’s a submarine!',
        'Down they go! A turtle waves hello.',
        'In Coral City, crabs dance and seahorses race.',
        'Deep down, jellyfish glow like lanterns.',
        'By a sunken ship, a giant squid blinks!',
        'Zoom! They swim away, but the squid follows!',
        '{name} sees the squid has the same saucer!',
        '“Excuse me, that’s my teacup,” says the squid.',
        'Tea time under the sea! The squid tells jokes.',
        'A big bubble floats {name} home. Pop!',
      ],
    },
    '4-5': {
      simple: [
        '{name} finds a giant teacup on the beach. It has a lid on top and an engine. It’s a submarine, a boat that goes under the water!',
        '{name}, Lumi and Dream get in. Glug, glug! Down they go. Fish swim by, and a turtle waves hello.',
        'This is Coral City. It’s full of bright coral. Crabs are dancing, and seahorses are having a race!',
        'They go down some more. It’s dark here. But the jellyfish glow like lamps and light the way.',
        'Then two huge eyes open. It’s a GIANT squid! It reaches out for the teacup!',
        '“Go, go, go!” says Lumi. They zoom away. But the squid swims after them! What does it want?',
        '{name} looks back. The squid is holding a little plate. It has pink flowers on it, just like the teacup! They go together!',
        '“Excuse me,” says the squid in a shy voice. “That’s my teacup. I lost it. And now it’s time for tea.”',
        'The squid isn’t scary at all! They all sit down and have tea at the bottom of the sea. The squid tells funny jokes.',
        'The friends give back the teacup. So how do they get home? The squid blows a giant bubble, and it floats them up. Pop!',
      ],
      harder: [
        'On the beach, {name} finds a giant flowery teacup with a lid and a propeller. It’s a submarine, a boat that goes under the water! Glug, glug!',
        'Down, down they go. Sunlight wiggles in the water, fish swim by, and a sea turtle waves hello.',
        'Over Coral City, seahorses race, crabs dance sideways, and clownfish get into a giggly traffic jam.',
        'Deeper down it’s dark, but glowing jellyfish light the way like lanterns. The sea-specks twinkle like stars.',
        'By an old sunken ship, two huge eyes blink open. A GIANT SQUID reaches for the teacup!',
        '“Go, go, go!” says Lumi. They zoom through a seaweed forest. But the squid follows them everywhere! Is it angry with them?',
        'Then {name} notices: the squid is holding a saucer with the same pink flowers. “It’s the squid’s teacup!”',
        'The squid taps gently on the window. “Excuse me, that’s my teacup. I lost it. And it’s tea time.”',
        'The squid isn’t scary at all! So they all have tea time at the bottom of the sea. There’s seaweed tea and sea biscuits, and the squid tells jokes!',
        'How will they get home without the teacup? The squid blows a giant bubble that floats them up to the beach. Pop! What a kind squid!',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: sixToSevenChallenging,
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: sixToSevenChallenging,
      challenging: [
        'On the beach, half buried in the sand, {name} finds a giant teacup painted with pink flowers, big enough for three friends to sit in. It has a saucer for a lid, a round glass window and a little propeller on the back. {name}, Lumi the fox and Dream the bunny climb in, close the lid, and… glug, glug, glug. It’s a submarine!',
        'Down, down, down they go. Sunlight wiggles and dances through the green-blue water in long, wobbly stripes. Fish of every color you can possibly think of swim past the round window, and an old sea turtle gives them a slow, friendly wave with one wrinkly flipper.',
        'They float over Coral City, bright with pinks and oranges and purples, like a garden made of candy. Seahorses race each other, crabs dance sideways down the main street, and a group of clownfish get into a very giggly traffic jam.',
        'Deeper down, it gets darker and darker, until it’s as dark as the middle of the night. But then the lights come on, one by one: glowing jellyfish like floating lanterns, tiny sparkly sea-specks like stars, and a funny little fish with a light dangling on its head.',
        'At the very bottom, beside an old sunken ship covered in barnacles, a giant shadow moves in the gloom. Two huge eyes, as big as dinner plates, blink slowly open. It’s a GIANT SQUID! Its long, long arms reach slowly toward the teacup.',
        '“Go, go, go!” says Lumi. The little propeller whirrs as fast as it possibly can. They zoom around rocks, under the sunken ship and through a swaying forest of seaweed. But wherever they go, the giant squid follows close behind!',
        'Then {name} notices something important, something the others have missed. The squid isn’t looking at them at all. It’s looking at the teacup. And in one arm it’s holding a giant saucer with the very same pink flowers. “Wait! I think this is the squid’s teacup!” says {name}.',
        'They stop the propeller. The squid swims up and taps very, very gently on the window with the tip of one arm. “Excuse me,” it says shyly, in a deep, bubbly voice. “That’s my teacup. I lost it in a storm last week. And it’s nearly tea time.”',
        'So they all have tea time together at the bottom of the sea, with warm seaweed tea and crunchy sea biscuits. The turtle comes, and the jellyfish too, glowing for extra light. The giant squid turns out to tell the funniest jokes anyone has ever heard.',
        'To get home, the squid blows a giant, shimmering bubble around the three friends. It floats up, up, up through the water, and pops softly on the warm sand. And sticking out of the beach like a flagpole is the squid’s giant teaspoon, which it forgot to take back.',
      ],
    },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'Who should {name} cheer for in Coral City: the racing seahorses, or the dancing crabs?',
      options: [
        {
          icon: '🐴',
          label: 'The seahorses',
          line: '{name} cheers for the seahorses. The littlest one wins by a nose and does a twirl.',
        },
        {
          icon: '🦀',
          label: 'The dancing crabs',
          line: '{name} claps along, and the crabs dance sideways faster and faster. Click-clack!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} bring to the squid’s tea time: a song, or a funny joke?',
      options: [
        {
          icon: '🎵',
          label: 'A song',
          line: '{name} sings a song, and the jellyfish glow in time with the music.',
        },
        {
          icon: '😄',
          label: 'A funny joke',
          line: '{name} tells a joke. The giant squid laughs so hard that its tea goes bubbly.',
        },
      ],
    },
  ],
} satisfies StarterStory;
