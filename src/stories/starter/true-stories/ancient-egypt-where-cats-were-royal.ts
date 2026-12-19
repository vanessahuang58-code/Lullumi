import type { PageTexts, StarterStory } from '../types';

// A true book about ancient Egypt told by Nova the cat, who likes to be
// treated with respect and is delighted to learn that Egyptian cats were
// treated like royalty: the Nile's floods, hieroglyphs, the pyramids, cats,
// gentle mummies, the boy king Tutankhamun, games, and the Rosetta Stone.
//
// Facts checked against: The British Museum, "Ancient Egypt" and "The
// Rosetta Stone" (https://www.britishmuseum.org); Smithsonian National Museum
// of Natural History, "Egyptian Mummies"; National Geographic Kids, "Ancient
// Egypt"; Britannica, "Pyramids of Giza" and "Tutankhamun". Mummies are
// described gently as careful wrapping for a long journey.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Nova. Meow!',
  'A big river! Splash!',
  'Picture writing!',
  'Pyramids! So big!',
  'Cats! Cats! Cats!',
  'Wrap, wrap. Safe!',
  'A boy king! Gold!',
  'A game! Your turn!',
  'A stone! Read it!',
  'Sit like a sphinx!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Nova. In ancient Egypt, cats were treated like royalty!',
  'Long ago, people lived by a long river called the Nile.',
  'They wrote with little pictures called hieroglyphs.',
  'They built giant pyramids out of huge stone blocks!',
  'Egyptians loved cats. Cats kept mice away from the food!',
  'They wrapped special people very carefully, for a long trip after life.',
  'A boy named Tutankhamun became king at nine. His tomb was full of gold!',
  'Kids played a board game called senet.',
  'A special stone helped people read hieroglyphs again!',
  'Let’s sit like the Sphinx, {name}. Very royal!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Nova the cat. I like to be treated with respect. And guess what? In ancient Egypt, cats were treated like royalty! Purr.',
  'About 5,000 years ago, people in Egypt lived beside a long river called the Nile. Every year it flooded and left rich black mud, perfect for growing food.',
  'The Egyptians wrote with little pictures called hieroglyphs: birds, eyes, feet and snakes! They wrote on paper made from river reeds, called papyrus.',
  'They built giant pyramids out of huge stone blocks. The Great Pyramid was the tallest building in the world for almost 4,000 years!',
  'Egyptians loved cats. Cats chased mice away from the grain. They even had a goddess with a cat’s head, named Bastet!',
  'Egyptians believed in a long journey after life. So they carefully wrapped special people, and sometimes their pets, in cloth to keep them safe. These are called mummies.',
  'A boy named Tutankhamun became king, called pharaoh, when he was about nine. His tomb was found full of treasure, including a shining golden mask.',
  'Egyptian kids played with toys and balls, and a board game called senet. It’s one of the oldest board games in the world!',
  'For a long time, nobody could read hieroglyphs. Then a stone was found with the same words written three ways. It was a code-breaker: the Rosetta Stone!',
  'Near the pyramids is the Great Sphinx, a giant lion with a human head. Let’s sit like a sphinx, {name}. Very royal. Purr.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Nova the cat. I like to be treated with respect: ask before hugs, please, and no tail-pulling. And guess what? In ancient Egypt, cats were treated like royalty! Finally, a place that understood. Purr.',
  'About 5,000 years ago, people in Egypt built towns beside a long river called the Nile, in the middle of a hot desert. Every year the river flooded and left rich black mud behind, perfect for growing wheat, onions and figs.',
  'The Egyptians wrote with hundreds of little pictures called hieroglyphs: birds, eyes, feet, water and snakes! Some pictures were sounds, and some were whole words. They wrote on paper made from river reeds, called papyrus.',
  'They built giant pyramids out of huge stone blocks, using ramps, sledges and teams of strong workers. The Great Pyramid at Giza is about 4,500 years old, and it was the tallest building in the world for almost 4,000 years!',
  'Egyptians loved cats. Cats chased mice and snakes away from the grain stores, so families were grateful. They even had a goddess with a cat’s head, named Bastet, and some cats wore little gold earrings!',
  'Egyptians believed that after life there was a long journey. So they carefully wrapped special people, and sometimes their beloved pets, in strips of cloth to keep them safe for the trip. These are called mummies.',
  'Egypt’s kings were called pharaohs. A boy named Tutankhamun became pharaoh when he was about nine. In 1922, his tomb was found, still full of treasure, including a shining golden mask.',
  'Egyptian kids played with dolls, balls and toy animals, and a board game called senet, which is one of the oldest board games in the world!',
  'For hundreds of years, nobody could read hieroglyphs. Then a stone was found with the same message written in three kinds of writing. It was a code-breaker! The Rosetta Stone helped people read hieroglyphs again.',
  'Near the pyramids sits the Great Sphinx, a giant lion with a human head, guarding the desert. Let’s sit like a sphinx, {name}: paws in front, chin up, very royal. Purr.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Nova the cat. I like to be treated with respect: ask before hugs, please, no tail-pulling, and my food bowl should never, ever be empty. And guess what? In ancient Egypt, cats were treated like royalty! Finally, a place that understood. Purr.',
  'About 5,000 years ago, people in Egypt built towns beside a long river called the Nile, right through the middle of a hot desert. Every summer the river flooded and left rich black mud behind, perfect for growing wheat, onions, figs and flax. The Egyptians called their land Kemet, “the black land,” after that mud.',
  'The Egyptians wrote with hundreds of little pictures called hieroglyphs: birds, eyes, feet, water and snakes! Some pictures stood for sounds, and some for whole words. Specially trained writers, called scribes, wrote on paper made from river reeds, called papyrus. That’s where our word “paper” comes from!',
  'They built giant pyramids out of huge stone blocks, using ramps, wooden sledges and teams of strong, well-fed workers. The Great Pyramid at Giza is about 4,500 years old and has more than two million blocks. It was the tallest building in the world for almost 4,000 years!',
  'Egyptians loved cats. Cats chased mice and snakes away from the grain stores, so families were very grateful. They had a goddess with a cat’s head, named Bastet, and some cats wore little gold earrings and collars! Hurting a cat was against the law.',
  'Egyptians believed that after life there was a long, long journey. So they carefully prepared special people, and sometimes their beloved pets, and wrapped them in strips of linen to keep them safe for the trip. These are called mummies, and scientists still learn a lot from them.',
  'Egypt’s kings were called pharaohs. A boy named Tutankhamun became pharaoh when he was about nine. In 1922, an explorer named Howard Carter found his tomb, still packed with treasure: chariots, games, jewelry and a shining golden mask.',
  'Egyptian kids played with dolls, balls, spinning tops and toy animals with moving jaws, and a board game called senet, which is one of the oldest board games in the world! Even pharaohs played it.',
  'For hundreds of years, nobody could read hieroglyphs. Then, in 1799, a stone was found with the same message written in three kinds of writing, including Greek, which people could still read. It was a code-breaker! Using the Rosetta Stone, a Frenchman named Champollion finally cracked hieroglyphs in 1822.',
  'Near the pyramids sits the Great Sphinx, a giant lion with a human head, guarding the desert for thousands of years. Let’s sit like a sphinx, {name}: paws in front, chin up, perfectly still, very royal. Now that’s how you treat a cat. Purr.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Nova the cat. I like to be treated with respect: ask before hugs, please, no tail-pulling, and my food bowl should never, ever be empty. My friends say I’m fussy. I say I have standards. And guess what? In ancient Egypt, cats were treated like royalty! Finally, a place that understood. Purr.',
  'About 5,000 years ago, people in Egypt built towns beside a long river called the Nile, which runs right through the middle of a hot, dry desert. Every summer the river flooded and left rich black mud behind, perfect for growing wheat, onions, figs and flax for linen. The Egyptians called their land Kemet, “the black land,” after that wonderful mud.',
  'The Egyptians wrote with hundreds of little pictures called hieroglyphs: birds, eyes, feet, water and snakes! Some pictures stood for sounds, and some for whole words, a bit like emojis mixed with letters. Specially trained writers, called scribes, wrote on paper made from river reeds, called papyrus. That’s where our word “paper” comes from!',
  'They built giant pyramids out of huge stone blocks, using ramps, wooden sledges and teams of strong, well-fed workers who lived in a town nearby. The Great Pyramid at Giza is about 4,500 years old and has more than two million blocks, some heavier than an elephant. It was the tallest building in the world for almost 4,000 years!',
  'Egyptians loved cats. Cats chased mice and snakes away from the grain stores, so families were very grateful. They had a goddess with a cat’s head, named Bastet, and a whole city held festivals for her. Some cats wore little gold earrings and collars, and hurting a cat was against the law. Exactly as it should be.',
  'Egyptians believed that after life there was a long, long journey. So they carefully prepared special people, and sometimes their beloved pets, and wrapped them in strips of linen to keep them safe for the trip, with food and favorite things beside them. These are called mummies, and scientists still learn a lot about how people lived from them.',
  'Egypt’s kings were called pharaohs. A boy named Tutankhamun became pharaoh when he was about nine. Most pharaohs’ tombs were emptied long ago, but in 1922, an explorer named Howard Carter found Tutankhamun’s tomb still packed with treasure: chariots, board games, jewelry, even sandals, and a shining golden mask.',
  'Egyptian kids played with dolls, balls, spinning tops and toy animals with moving jaws, and a board game called senet, which is one of the oldest board games in the world! Even pharaohs played it, and Tutankhamun had several sets.',
  'For hundreds of years, nobody could read hieroglyphs. Then, in 1799, a stone was found with the same message written in three kinds of writing, including ancient Greek, which people could still read. It was a code-breaker! Using the Rosetta Stone, a Frenchman named Jean-François Champollion finally cracked hieroglyphs in 1822, and the old stones started to talk again.',
  'Near the pyramids sits the Great Sphinx, a giant lion with a human head, carved out of the rock and guarding the desert for about 4,500 years. Let’s sit like a sphinx, {name}: paws in front, chin up, perfectly still, very royal. Now that’s how you treat a cat. Purr.',
];

export default {
  id: 'ancient-egypt-where-cats-were-royal',
  title: 'Ancient Egypt: Where Cats Were Royal',
  mood: 'daytime',
  genre: 'ancientWorlds',
  blurb:
    'Nova the cat is thrilled to discover a land where cats were treated like royalty: ancient Egypt, with its flooding Nile, picture writing, giant pyramids, a boy king’s golden treasure and the stone that cracked the code. {name} moves a pyramid block and writes in hieroglyphs.',
  lesson:
    'True facts: ancient Egypt grew along the Nile about 5,000 years ago, wrote in hieroglyphs on papyrus, built the Great Pyramid about 4,500 years ago, honored cats and the cat goddess Bastet, made mummies for the journey after life, buried Tutankhamun with treasure found in 1922, played senet, and its writing was cracked with the Rosetta Stone in 1822.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with an ancient Egyptian palette: desert gold, lapis blue, Nile green, turquoise and terracotta, with hieroglyph borders. Nova is a slim blue-grey cat with a white chest, sitting very upright like a statue; she narrates from a corner of each page, sometimes wearing a tiny gold earring. The pages show Egypt about 5,000 to 3,300 years ago: the green Nile valley between deserts with farmers and boats, a scribe writing hieroglyphs on papyrus, the pyramids of Giza with teams pulling a block on a sledge, cats lounging in homes and a statue of Bastet, a gentle scene of linen-wrapped mummies in painted cases with flowers, Tutankhamun’s golden mask, children playing senet, the Rosetta Stone in a museum, and the Great Sphinx at sunset. Nothing spooky.',
  scenes: [
    'Nova the cat sitting very upright on a cushion with a tiny gold earring, looking pleased; the child bowing to her playfully.',
    'The green Nile valley between golden deserts, farmers planting in black mud, sailing boats on the river.',
    'A scribe sitting cross-legged writing hieroglyphs on a papyrus scroll with a reed pen; the child copying a bird hieroglyph.',
    'The pyramids of Giza under a blue sky; a team of workers pulling a huge stone block on a wooden sledge up a ramp.',
    'An Egyptian home with cats lounging on cushions and chasing a mouse from the grain jars; a statue of the cat goddess Bastet.',
    'A calm, golden room with painted mummy cases decorated with flowers and eyes, a little wrapped cat beside them, soft lamplight.',
    'Tutankhamun’s shining golden mask with blue stripes, surrounded by treasures; explorers with lanterns peering in with amazed faces.',
    'Egyptian children playing senet on a board with little cone pieces, with a toy wooden cat and a ball nearby; the child taking a turn.',
    'The Rosetta Stone in a museum case, three kinds of writing on it; a man at a desk cracking the code with a delighted shout.',
    'The Great Sphinx at sunset with the pyramids behind; Nova and the child sitting in the same sphinx pose in front of it.',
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
      ask: 'The workers need help moving a giant stone block. How should {name} help: pour water on the sand in front of the sledge, or push from behind?',
      options: [
        {
          icon: '💧',
          label: 'Pour water',
          line: '{name} pours water on the sand, and the sledge slides much more easily. Scientists say the Egyptians really did that!',
        },
        {
          icon: '💪',
          label: 'Push from behind',
          line: '{name} pushes from behind with all the workers. Heave, ho! The block creeps forward.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What would {name} like to try in ancient Egypt: another game of senet, or writing a name in hieroglyphs?',
      options: [
        {
          icon: '🎲',
          label: 'Play senet',
          line: '{name} plays another game of senet, and wins, with Nova cheering.',
        },
        {
          icon: '🪶',
          label: 'Write in hieroglyphs',
          line: '{name} writes a name in hieroglyphs, with a little bird and a wavy line of water.',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['talks-to-reader', 'ask-why'],
} satisfies StarterStory;
