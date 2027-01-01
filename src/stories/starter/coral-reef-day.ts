import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Splash, {name}!',
  'Hi, turtle!',
  'Coral! Alive!',
  'So many fish!',
  'Clownfish home!',
  'Crunch, parrotfish!',
  'Octopus! Hide!',
  'Clean teeth!',
  'Big, big reef!',
  'Sand… poop?',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} puts on a magic bubble helmet, to breathe under the water. Lumi and Dream have one too. Splash!',
  'Shelly the sea turtle swims up. “Hop on! I’ll show you the coral reef!” Down, down they go.',
  'This is the reef. The coral looks like rocks. But it is alive! It is made of lots of tiny animals.',
  'Lots and lots of fish live on the reef. Some have stripes. Some have spots. The coral is their home.',
  'Orange clownfish hide in a wiggly sea animal called an anemone. It stings other fish, but it doesn’t hurt the clownfish.',
  'Crunch, crunch! The parrotfish bites the hard coral. Its tummy grinds the coral up. Then it poops out sand!',
  'Something moves! It is an octopus. It can change its color to look like the rocks, so it can hide.',
  'A big fish opens its mouth wide. Tiny shrimp go in and clean its teeth. The big fish doesn’t eat them.',
  'Some reefs are huge! They need clean water. We can help to keep them safe.',
  'Back on the beach, Dream makes a sandcastle. Then she thinks about the parrotfish. “Wait. Is this sand… poop?”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At the beach, {name}, Lumi the fox and Dream the bunny put on magic bubble helmets and splash into the warm sea.',
  'Shelly, a green sea turtle, swims up. “Hop on! I’ll show you the coral reef!” Down, down they go.',
  'The reef is full of color. “Coral looks like rocks and plants,” says Shelly, “but it’s made of tiny animals called polyps!”',
  'Reefs cover only a tiny part of the ocean floor, but about a quarter of all sea creatures live there. Stripy fish, spotty fish and puffy fish everywhere!',
  'Orange clownfish hide in a wiggly sea anemone. Its tentacles sting, but a slimy coat keeps the clownfish safe.',
  'Crunch, crunch! A rainbow parrotfish nibbles algae off the coral with its beak. Then it poops out white sand!',
  'Something moves! An octopus turns red, then sandy, then spotty. It can change color and squeeze into tiny cracks!',
  'At the cleaning station, tiny shrimp clean a big fish’s teeth. The fish opens wide and doesn’t mind at all!',
  'The biggest reef, the Great Barrier Reef, is so big you can see it from space! Reefs need warm, clean water to stay healthy.',
  'Back on the beach, Dream builds a sandcastle. Then she stops. “Wait. Did parrotfish make this sand?”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At a sunny beach with turquoise water, {name}, Lumi the fox and Dream the bunny pull on magic bubble helmets that let them breathe underwater. Then they splash into the warm sea.',
  'A green sea turtle with a kind, wrinkly face swims up. “I’m Shelly,” she says. “Hop on my shell, and I’ll show you the coral reef!” Down, down, down they glide.',
  'The reef is bursting with color: pink fans, purple branches and yellow bumpy mounds. “Coral looks like rocks and plants,” says Shelly, “but it’s really made of tiny animals called polyps, all living together!”',
  'Coral reefs cover only a tiny part of the ocean floor, but about a quarter of all the creatures in the sea live on them. Fish zoom everywhere: stripy ones, spotty ones one shaped like a box and one that puffs up like a ball!',
  'Two orange-and-white clownfish peek out of a wiggly sea anemone. “Its tentacles sting other fish,” says Shelly, “but clownfish have a special slimy coat that keeps them safe. It’s their home!”',
  'CRUNCH, CRUNCH! A rainbow-colored parrotfish nibbles algae off the coral with its strong, beaky teeth. Then, out of its other end, comes a puff of white sand. “Parrotfish poop sand,” says Shelly. Lumi laughs so hard that the bubble helmet fogs up.',
  'Something on a rock blinks. It’s an octopus! It turns red, then sandy, then spotty to match the rocks. It has three hearts, and it can squeeze its whole soft body through a crack the size of a coin!',
  'At the reef’s cleaning station, a big grouper opens its mouth wide, and tiny striped shrimp hop inside to pick its teeth clean. “It’s like a dentist visit,” says Dream. “The fish gets clean, and the shrimp get a snack!”',
  '“The biggest reef in the world is the Great Barrier Reef,” says Shelly. “It’s so big you can see it from space! But reefs need warm, clean water to stay healthy, so we all have to help look after them.”',
  'Back on the beach, the friends wave goodbye to Shelly. Dream starts to build a sandcastle. Then she stops, with sand on her paws, and looks at it very carefully. “Wait. Did a parrotfish make this sand?”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At a sunny beach with clear turquoise water, {name}, Lumi the fox and Dream the bunny pull on magic bubble helmets that let them breathe underwater. Then, with a big SPLASH, they dive into the warm sea.',
  'A green sea turtle with a kind, wrinkly face and a shell like a mosaic swims up. “I’m Shelly,” she says. “Hop on, and I’ll show you the coral reef!” Down, down, down they glide, past swaying seagrass.',
  'The reef is bursting with color: pink fans, purple branches, yellow bumpy mounds and green brain-shaped domes. “Coral looks like rocks and plants,” says Shelly, “but it’s really made of tiny animals called polyps, millions of them, all living together!”',
  'Coral reefs cover only a tiny part of the ocean floor, but about a quarter of all the creatures in the sea live on them. Fish zoom everywhere: stripy ones, spotty ones, one shaped exactly like a box and one that puffs up like a ball.',
  'Two orange-and-white clownfish peek out of a wiggly sea anemone. “Its tentacles sting other fish,” says Shelly, “but clownfish have a special slimy coat that keeps them safe. The anemone protects them, and they keep it clean. They help each other!”',
  'CRUNCH, CRUNCH! A rainbow-colored parrotfish nibbles algae off the coral with its strong, beaky teeth. Then, out of its other end, comes a puff of fine white sand. “Parrotfish poop sand,” says Shelly. Lumi laughs so hard that the bubble helmet fogs right up.',
  'Something on a rock blinks. It’s an octopus! It turns red, then sandy, then spotty to blend in with the rocks. It has three hearts and blue blood, and it can squeeze its whole soft body through a crack no bigger than a coin!',
  'At the reef’s cleaning station, a big grouper opens its mouth wide, and tiny striped shrimp hop right inside to pick its teeth clean. “It’s like a dentist visit,” says Dream. “The fish gets clean teeth, and the shrimp get a free snack!”',
  '“The biggest reef in the world is the Great Barrier Reef,” says Shelly. “It’s so big that astronauts can see it from space! But reefs need warm, clean, sunny water to stay healthy, so we all have to help look after the ocean.”',
  'Back on the beach, the friends wave goodbye to Shelly as she paddles away. Dream starts to build a sandcastle. Then she stops, with sand all over her paws, and looks at it very, very carefully. “Wait. Did a parrotfish make this sand?”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At a sunny beach with clear turquoise water, {name}, Lumi the fox and Dream the bunny pull on magic bubble helmets that let them breathe underwater, just like fish. Then, with a big SPLASH, they dive into the warm, salty sea.',
  'A green sea turtle with a kind, wrinkly face and a shell like a mosaic swims up to meet them. “I’m Shelly,” she says. “Hop on, and I’ll show you the coral reef!” Down, down, down they glide, past swaying seagrass and silver flashes of fish.',
  'The reef is bursting with color: pink fans, purple branches, yellow bumpy mounds and green domes that look like giant brains. “Coral looks like rocks and plants,” says Shelly, “but it’s really made of tiny animals called polyps, millions of them, building their homes together, very slowly, over hundreds of years!”',
  'Coral reefs cover only a tiny part of the ocean floor, but about a quarter of all the creatures in the sea live on them. That’s why they’re called the rainforests of the sea. Fish zoom everywhere: stripy ones, spotty ones, one shaped exactly like a box and one that puffs up like a spiky ball.',
  'Two orange-and-white clownfish peek out of a wiggly sea anemone. “Its tentacles sting other fish,” says Shelly, “but clownfish have a special slimy coat that keeps them safe. The anemone protects them, and they keep it clean. They help each other, like good neighbors!”',
  'CRUNCH, CRUNCH! A rainbow-colored parrotfish nibbles algae off the coral with its strong, beaky teeth. Then, out of its other end, comes a puff of fine white sand. “Parrotfish poop sand,” says Shelly. “Lots of the white sand on tropical beaches was made that way!” Lumi laughs so hard that the bubble helmet fogs right up.',
  'Something on a rock blinks. It’s an octopus! It turns red, then sandy, then spotty to blend in perfectly with the rocks. It has three hearts and blue blood, and it can squeeze its whole soft body through a crack no bigger than a coin, because it has no bones at all!',
  'At the reef’s cleaning station, a big grouper opens its mouth wide, and tiny striped cleaner shrimp hop right inside to pick its teeth clean. “It’s like a dentist visit,” says Dream. “The fish gets clean teeth, and the shrimp get a free snack. Everybody wins!”',
  '“The biggest reef in the world is the Great Barrier Reef,” says Shelly. “It’s so big that astronauts can see it from space! But reefs need warm, clean, sunny water to stay healthy, and they’re delicate. So we all have to help look after the ocean.”',
  'Back on the beach, the friends wave goodbye to Shelly as she paddles away into the blue. Dream starts to build a sandcastle. Then she stops, with sand all over her paws, and looks at it very, very carefully. “Wait just a minute. Did a parrotfish make this sand?”',
];

export default {
  id: 'coral-reef-day',
  title: 'A Day on the Coral Reef',
  mood: 'daytime',
  genre: 'learn',
  blurb:
    'Shelly the sea turtle gives {name}, Lumi and Dream a ride to the coral reef, where clownfish hide in stingy anemones, octopuses change color and parrotfish… poop sand!',
  lesson:
    'True facts: coral is made of tiny animals, about a quarter of sea creatures live on reefs, octopuses have three hearts and parrotfish make sand.',
  artStyle:
    'Dazzling underwater picture-book art in luminous watercolor and gouache with shimmering light rays and rich textures: turquoise water, friends in round magic bubble helmets riding a kind green sea turtle with a mosaic shell, a coral reef of pink fans, purple branches, yellow mounds and brain-shaped domes, clouds of stripy, spotty, box and puffer fish, clownfish in a wiggly anemone, a rainbow parrotfish crunching coral with a puff of white sand, a color-changing octopus squeezing into a crack, cleaner shrimp inside a big grouper’s open mouth, a sandy beach with a sandcastle. Turquoise, coral pink, sunny yellow and deep sea blue. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Bright, funny and accurate.',
  scenes: [
    'A turquoise beach; the child, Lumi the orange fox and Dream the white bunny in magic bubble helmets splashing in.',
    'Shelly the green sea turtle carrying the friends down past swaying seagrass.',
    'A colorful coral reef of fans, branches and brain-shaped domes.',
    'Clouds of colorful reef fish, including a box fish and a puffer fish.',
    'Clownfish peeking out of a wiggly sea anemone.',
    'A rainbow parrotfish crunching coral and puffing out white sand; Lumi laughing, helmet fogging.',
    'An octopus changing color to match the rocks and squeezing into a crack.',
    'Tiny striped shrimp cleaning inside a big grouper’s open mouth.',
    'A wide view of a huge reef stretching far away; Shelly talking about keeping it healthy.',
    'Back on the beach, Dream with sandy paws staring suspiciously at her sandcastle.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'Which reef fish should {name} swim beside: the stripy one, or the puffy one?',
      options: [
        {
          icon: '🐠',
          label: 'The stripy fish',
          line: '{name} swims beside a stripy fish. It wiggles hello and leads the way.',
        },
        {
          icon: '🐡',
          label: 'The puffy fish',
          line: '{name} swims beside a puffer fish. It puffs up round, then shrinks back. Hello!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} try to spot next: the octopus’s eyes, or its curly arms?',
      options: [
        {
          icon: '👀',
          label: 'Its eyes',
          line: '{name} spots two eyes peeking out of the rocks. The octopus winks!',
        },
        {
          icon: '🐙',
          label: 'Its curly arms',
          line: '{name} counts its curly arms: eight! The octopus waves all of them.',
        },
      ],
    },
  ],
} satisfies StarterStory;
