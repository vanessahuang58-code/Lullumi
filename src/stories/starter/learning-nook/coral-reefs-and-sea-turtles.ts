import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about coral reefs and sea turtles, guided by Mimi the
// turtle, who needs a little more time for everything (Mimi has no pronoun
// until Vanessa picks one): reefs are built by tiny animals called coral
// polyps; reefs cover a tiny part of the ocean floor but are home to about a
// quarter of sea creatures; clownfish live safely in anemones; parrotfish
// crunch coral and make white sand; fish wait their turn at cleaning
// stations; there are seven kinds of sea turtle, which can't pull their heads
// into their shells; mothers return to the beach where they hatched; babies
// hatch at night and head for the bright sea; reefs need clean, cool water.
//
// Facts checked against: NOAA, "What are corals?," "Coral reef ecosystems"
// and "Sea turtles" (noaa.gov, fisheries.noaa.gov); Great Barrier Reef Marine
// Park Authority, "About the Reef"; Smithsonian Ocean, "Parrotfish" and
// "Corals and Coral Reefs"; Sea Turtle Conservancy, "Information About Sea
// Turtles."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Mimi. Slow... and steady.',
  'Coral! Tiny animals!',
  'A busy reef!',
  'Clownfish! Hello!',
  'Crunch! Sand!',
  'Wait your turn!',
  'Sea turtles!',
  'Back to the beach!',
  'Babies! Go, go!',
  'Slow and steady, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Mimi the turtle. I like to take my time. Let’s swim slowly to the coral reef.',
  'Coral looks like rocks and plants, but it’s made of tiny animals!',
  'A coral reef is like a busy city, full of fish and sea creatures.',
  'Clownfish live in wiggly anemones, which keep them safe.',
  'Parrotfish crunch on coral, and they make soft white sand!',
  'Fish wait in line for little shrimp to clean them. How polite!',
  'There are seven kinds of sea turtles. They can’t hide their heads in their shells.',
  'Mother turtles swim back to the beach where they were born, to lay their eggs.',
  'Baby turtles hatch at night and wiggle to the sea. Go, go, go!',
  'Reefs need clean, cool water. Slow and steady, we can take care of them, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Mimi the turtle. Some friends rush. I like to take my time. Slow... and... steady. Let’s swim slowly to the coral reef. We’ll see more if we don’t hurry.',
  'Coral looks like colourful rocks and plants, but it’s really made of tiny animals called polyps. Millions of them build the reef, little by little, over a very long time.',
  'Coral reefs cover only a tiny bit of the sea floor, but about a quarter of all sea creatures live there! It’s like a busy underwater city.',
  'Clownfish live in wiggly sea anemones, whose tentacles sting other fish. A slimy coat keeps the clownfish safe, so the anemone is its cosy home.',
  'Parrotfish have beaks like parrots. They crunch on coral to eat the tiny plants on it, and then they poop out soft white sand! Lots of beach sand comes from parrotfish.',
  'At a cleaning station, little shrimp and fish clean big fish, even inside their mouths! The big fish wait their turn in line. How polite!',
  'There are seven kinds of sea turtles. Unlike land turtles, sea turtles can’t pull their heads into their shells. They swim with big flippers instead.',
  'When they grow up, mother sea turtles swim far across the ocean, back to the very beach where they hatched, to dig nests and lay their eggs.',
  'Baby turtles hatch at night and wiggle across the sand toward the bright sea, following the moonlight on the water. Go, go, go!',
  'Coral reefs and sea turtles need clean, cool water and quiet beaches. If we take care of them, slow and steady, they’ll be here for a long, long time, {name}. Just like me.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Mimi the turtle. Some friends rush, rush, rush. I like to take my time. Slow... and... steady. People sometimes wait for me, and that’s okay. Let’s swim slowly to the coral reef. We’ll see so much more if we don’t hurry.',
  'Coral looks like colourful rocks, fans and antlers, but it’s really made of tiny soft animals called polyps, relatives of jellyfish. Each one builds a little stony cup around itself, and millions of them build the reef, little by little, over hundreds and thousands of years.',
  'Coral reefs cover only a tiny bit of the sea floor, but about a quarter of all sea creatures live there! The Great Barrier Reef in Australia is the biggest thing built by living things on Earth. You can even see it from space!',
  'Clownfish live in wiggly sea anemones, whose tentacles sting other fish. A special slimy coat keeps the clownfish safe, so the anemone is its cosy, wiggly home, and the clownfish helps keep the anemone clean.',
  'Parrotfish have beaks like parrots. They crunch on coral to eat the tiny plants growing on it, and then they poop out soft white sand! Lots of the white sand on tropical beaches comes from parrotfish. Surprise!',
  'At a cleaning station on the reef, little shrimp and cleaner fish pick bits off big fish, even inside their mouths and gills! The big fish line up and wait their turn, and nobody gets eaten. How polite!',
  'There are seven kinds of sea turtles, from little ones to giant leatherbacks bigger than a sofa. Unlike land turtles, sea turtles can’t pull their heads into their shells. They swim with big flippers, and some can rest underwater for hours.',
  'When they grow up, mother sea turtles swim far across the ocean, sometimes thousands of miles, back to the very beach where they hatched. Then they crawl up the sand at night, dig a nest and lay around a hundred eggs.',
  'After about two months, baby turtles hatch, usually at night, and wiggle across the sand toward the sea, following the moonlight shining on the water. They are tiny, but they are brave. Go, go, go!',
  'Coral reefs and sea turtles need clean, cool water, beaches without litter, and dark nights without bright lights. If we take care of them, slow and steady, they’ll be here for a long, long time, {name}. Slow and steady gets there. Just like me.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Mimi the turtle. Some friends rush, rush, rush. I like to take my time, and I need a little more time for most things. Slow... and... steady. People sometimes wait for me, and that’s okay. Let’s swim slowly to the coral reef. We’ll see so much more if we don’t hurry.',
  'Coral looks like colourful rocks, fans and antlers, but it’s really made of tiny soft animals called polyps, relatives of jellyfish and sea anemones. Each one builds a little stony cup around itself, and tiny plant-like helpers living inside them give them colour and food. Millions of polyps build the reef, little by little, over thousands of years.',
  'Coral reefs cover less than one percent of the sea floor, but about a quarter of all sea creatures live there! It’s like a busy underwater city. The Great Barrier Reef in Australia is the biggest thing built by living things on Earth, longer than the whole coast of California. You can even see it from space!',
  'Clownfish live in wiggly sea anemones, whose tentacles sting other fish. A special slimy coat keeps the clownfish safe, so the anemone is its cosy, wiggly home. In return, the clownfish keeps the anemone clean and chases away fish that might nibble it. Good neighbours!',
  'Parrotfish have beaks like parrots, made of teeth squashed together. They crunch on coral to eat the tiny plants growing on it, and then they poop out the ground-up coral as soft white sand! One parrotfish can make hundreds of pounds of sand a year. Lots of the white sand on tropical beaches comes from parrotfish. Surprise!',
  'At a cleaning station on the reef, little shrimp and cleaner fish pick bits and tiny pests off big fish, even inside their mouths and gills! The big fish line up and wait their turn, opening wide, and nobody gets eaten. How polite! Even sea turtles come to be cleaned.',
  'There are seven kinds of sea turtles, from little Kemp’s ridleys to giant leatherbacks bigger than a sofa. Unlike land turtles, sea turtles can’t pull their heads into their shells. They swim with big flippers, and some can rest underwater for hours without coming up to breathe. Green sea turtles munch seagrass like underwater cows.',
  'When they grow up, mother sea turtles swim far across the ocean, sometimes thousands of miles, back to the very beach where they hatched, maybe by feeling Earth’s magnetism like a compass. Then they crawl up the sand at night, dig a nest with their back flippers and lay around a hundred eggs, then cover them up and return to the sea.',
  'After about two months, baby turtles hatch, usually at night, and wiggle up through the sand together. Then they scurry toward the sea, following the moonlight shining on the water. Warm sand makes more girl turtles, and cool sand makes more boys! They are tiny, but they are brave. Go, go, go!',
  'Coral reefs and sea turtles need clean, cool water, beaches without litter, and dark nights without bright lights to confuse the babies. If we take care of them, slow and steady, they’ll be here for a long, long time, {name}. Some sea turtles live for more than fifty years. Slow and steady gets there. Just like me.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Mimi the turtle. Some friends rush, rush, rush, and some finish their sentences before I’ve started mine. I like to take my time, and I need a little more time for most things. Slow... and... steady. People sometimes wait for me, and that’s okay. Let’s swim slowly to the coral reef. We’ll see so much more if we don’t hurry.',
  'Coral looks like colourful rocks, fans and antlers, but it’s really made of tiny soft animals called polyps, relatives of jellyfish and sea anemones. Each one builds a little stony cup around itself, and tiny algae living inside them give them colour and share food made from sunlight. Millions of polyps build the reef, little by little, a few centimetres a year, over thousands of years.',
  'Coral reefs cover less than one percent of the sea floor, but about a quarter of all sea creatures live there! It’s like a busy underwater city, with apartments, restaurants and hiding places. The Great Barrier Reef in Australia is the biggest thing built by living things on Earth, made of thousands of reefs and longer than the whole coast of California. You can even see it from space!',
  'Clownfish live in wiggly sea anemones, whose tentacles sting other fish. A special slimy coat keeps the clownfish safe, so the anemone is its cosy, wiggly home. In return, the clownfish keeps the anemone clean, chases away fish that might nibble it, and its wriggling helps bring the anemone fresh water. Good neighbours help each other.',
  'Parrotfish have beaks like parrots, made of teeth squashed together. They crunch on coral to eat the tiny algae growing on it, and then they poop out the ground-up coral as soft white sand! One big parrotfish can make hundreds of pounds of sand a year. Lots of the white sand on tropical beaches comes from parrotfish. Some even sleep in a bubble of their own slime. Surprise!',
  'At a cleaning station on the reef, little shrimp and cleaner fish pick bits and tiny pests off big fish, even inside their mouths and gills! The big fish line up and wait their turn, opening wide and changing colour to say “ready,” and nobody gets eaten. How polite! Even sea turtles and manta rays come to be cleaned.',
  'There are seven kinds of sea turtles, from little Kemp’s ridleys to giant leatherbacks bigger than a sofa, which dive deeper than most whales. Unlike land turtles, sea turtles can’t pull their heads into their shells. They swim with big flippers, and some can rest underwater for hours without coming up to breathe. Green sea turtles munch seagrass like underwater cows, keeping the seagrass meadows healthy.',
  'When they grow up, mother sea turtles swim far across the ocean, sometimes thousands of miles, back to the very beach where they hatched, maybe by feeling Earth’s magnetism like a built-in compass. Then they crawl up the sand at night, dig a nest with their back flippers, lay around a hundred eggs the size of ping-pong balls, cover them up and return to the sea.',
  'After about two months, baby turtles hatch, usually at night, and wiggle up through the sand together, as a team. Then they scurry toward the sea, following the moonlight shining on the water. Here’s a strange fact: warm sand makes more girl turtles, and cool sand makes more boys! They are tiny, but they are brave. Go, go, go!',
  'Coral reefs and sea turtles need clean, cool water, beaches without litter, and dark nights without bright lights that confuse the babies. When the water gets too warm, corals can lose their colour and get sick. If we take care of them, slow and steady, they’ll be here for a long, long time, {name}. Some sea turtles live for more than fifty years. Slow and steady gets there. Just like me.',
];

export default {
  id: 'coral-reefs-and-sea-turtles',
  title: 'Coral Reefs and Sea Turtles',
  mood: 'daytime',
  genre: 'learnOceans',
  blurb:
    'Mimi the turtle likes to take things slowly, so {name} swims along at Mimi’s pace to a coral reef, an underwater city built by tiny animals, with clownfish, sand-making parrotfish and polite fish waiting at a cleaning station, then meets sea turtles who swim all the way home to the beach where they hatched.',
  lesson:
    'True facts: coral reefs are built by tiny animals called polyps; reefs cover less than 1% of the sea floor but hold about a quarter of marine species; the Great Barrier Reef is the largest structure built by living things; clownfish live safely in anemones; parrotfish crunch coral and make white sand; fish line up at cleaning stations; there are seven kinds of sea turtles, which cannot pull their heads into their shells; mothers return to the beach where they hatched; hatchlings head for the moonlit sea; sand temperature affects whether hatchlings are male or female.',
  artStyle:
    'Bright, gentle science picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending on a moonlit beach), with a reef palette: turquoise, coral pink, sunny yellow, clownfish orange and sand white, with a little bubble-and-shell border. Mimi is a small, friendly green turtle with a mossy, patterned shell and kind sleepy eyes, swimming slowly with the child. The pages show a colourful coral reef in clear water, a close-up of tiny coral polyps with waving arms, a busy reef city full of fish, a clownfish peeking from a wiggly anemone, a parrotfish crunching coral with a little cloud of white sand, big fish lining up at a shrimp cleaning station, sea turtles gliding over the reef, a mother turtle digging a nest on a beach at night, baby turtles scurrying toward moonlit waves, and Mimi and the child on a clean beach. Peaceful.',
  scenes: [
    'Mimi the turtle swimming slowly through clear blue water; the child swimming alongside in a snorkel mask, not rushing.',
    'A close-up of tiny coral polyps with waving arms, building a colourful stony reef.',
    'A busy coral reef full of fish of every colour, like an underwater city.',
    'A little orange clownfish peeking out of a wiggly sea anemone; the child waving.',
    'A blue-green parrotfish crunching on coral with its beak, a little cloud of white sand drifting behind it.',
    'Big fish waiting in a polite line while little cleaner shrimp tidy one fish’s open mouth.',
    'Sea turtles gliding over the reef with big flippers, heads out, a leatherback far behind.',
    'A mother sea turtle digging a nest on a sandy beach under the moon, round eggs inside.',
    'Tiny baby turtles hatching and scurrying across the sand toward the moonlit waves; the child cheering softly.',
    'Mimi and the child on a clean, dark beach at night, the reef glowing faintly under the sea, a baby turtle swimming away.',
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
      ask: 'A clownfish peeks out of its anemone. How should {name} say hello: a little wave, or a stream of bubbles?',
      options: [
        {
          icon: '👋',
          label: 'A little wave',
          line: '{name} gives a little wave. The clownfish wiggles, then darts back inside. Shy!',
        },
        {
          icon: '🫧',
          label: 'Bubbles',
          line: '{name} blows a stream of bubbles. The clownfish swims through them. Wheee!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'The baby turtles are racing to the sea! How should {name} cheer them on: a soft whisper, or quiet clapping?',
      options: [
        {
          icon: '🤫',
          label: 'A soft whisper',
          line: '“Go, little turtles,” whispers {name}. One by one, they reach the waves.',
        },
        {
          icon: '👏',
          label: 'Quiet clapping',
          line: '{name} claps very quietly. One by one, the little turtles reach the waves.',
        },
      ],
    },
  ],
  voice: 'tender-lyrical',
  touches: ['talks-to-reader', 'slow-down', 'kind-heroes'],
} satisfies StarterStory;
