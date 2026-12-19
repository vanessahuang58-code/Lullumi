import type { PageTexts, StarterStory } from '../types';

// A true story told by Tiny the dinosaur, who is big, clumsy and often told
// he is "too big" for things: how Hatshepsut became one of the very few women
// to rule ancient Egypt as pharaoh, wore a pretend beard in her statues, and
// sent ships to the far-off Land of Punt for trees, gold and baboons.
//
// Facts checked against: The Metropolitan Museum of Art, "Hatshepsut"
// (https://www.metmuseum.org/essays/hatshepsut); Britannica, "Hatshepsut"
// (https://www.britannica.com/biography/Hatshepsut); World History
// Encyclopedia, "Hatshepsut" (https://www.worldhistory.org/hatshepsut/) and
// "Punt" (https://www.worldhistory.org/punt/). Left out: who erased her name
// and why.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Tiny. Oops! Crash!',
  'Egypt! A princess!',
  'Queen? No. Pharaoh!',
  'A pretend beard!',
  'Build! Build!',
  'Ships! Sail away!',
  'Trees! Gold! Monkeys!',
  'A temple! So tall!',
  'Found again!',
  'Big is good!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Tiny. I’m big and I bump into things. Oops!',
  'Long ago in Egypt, by the river Nile, a princess named Hatshepsut lived.',
  'Egypt’s rulers were called pharaohs. Hatshepsut became pharaoh!',
  'In her statues, she wore a pretend beard, like pharaohs did.',
  'She ruled in peace and built beautiful things.',
  'She sent five ships far away to a land called Punt.',
  'The ships came back with trees, gold and funny baboons!',
  'She built a giant temple in the cliffs and tall stone needles.',
  'Later her name was hidden. But people found her story again!',
  'She did it her own way. Big Tiny can too, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Tiny the dinosaur. I’m not tiny at all! I’m big and clumsy, and I bump into things. CRASH. Oops!',
  'About 3,500 years ago in Egypt, beside the long river Nile, lived a princess named Hatshepsut. Say it with me: hat-SHEP-soot!',
  'Egypt’s rulers were called pharaohs, and they were almost always men. But Hatshepsut became pharaoh anyway!',
  'Pharaohs wore a special pretend beard tied on for big days. So in her statues, Hatshepsut wore one too!',
  'Hatshepsut ruled Egypt for about 20 years. It was a peaceful time, full of building and trading.',
  'She sent five big ships far away across the sea, to a land called Punt. Nobody had gone there for a very long time!',
  'The ships came home loaded with little trees in baskets, gold, beautiful wood, and even baboons!',
  'She built a giant temple in the cliffs, with the trip to Punt carved on the walls. She also put up giant stone towers called obelisks.',
  'Much later, someone hid her name. But clever explorers found her story again, and one of her obelisks still stands today!',
  'Hatshepsut did things her own way. And being big is great for carrying trees, {name}. CRASH. Oops! Mostly great.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Tiny the dinosaur. I’m not tiny at all! I’m big and clumsy, and I bump into things. CRASH! Sometimes people say, “Tiny, you’re too big for that.” That’s why I love this true story.',
  'About 3,500 years ago in Egypt, beside the long river Nile, lived a princess named Hatshepsut. Say it with me: hat-SHEP-soot! Her father was the pharaoh, the ruler of all Egypt.',
  'Egypt’s pharaohs were almost always men. People thought only a man could be pharaoh. But Hatshepsut became pharaoh anyway, one of the very few women ever to do it!',
  'Pharaohs wore a special pretend beard, tied on with string, for important days. So in many of her statues, Hatshepsut wore the pharaoh’s beard too, and the pharaoh’s crown.',
  'Hatshepsut ruled Egypt for about 20 years. It was a peaceful, busy time, full of building, trading and making Egypt beautiful.',
  'She sent five big ships far away across the Red Sea, to a land called Punt. Nobody from Egypt had sailed there in a very long time!',
  'The ships came home loaded with treasure: little incense trees growing in baskets, gold, beautiful dark wood, animal skins, and even baboons swinging in the rigging!',
  'Hatshepsut built a giant temple carved into the cliffs, with long ramps and rows of columns. The whole trip to Punt is carved on its walls. She also put up tall stone towers called obelisks.',
  'Much later, someone chipped her name off many of her monuments. But explorers and scientists pieced her story back together, and one of her obelisks still stands, more than 3,000 years later!',
  'Hatshepsut did things her own way, even when people said she couldn’t. And you know what, {name}? Being big is great for carrying baby trees. CRASH! Oops. Mostly great.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Tiny the dinosaur. Ha, I know, I’m not tiny at all! I’m big and clumsy, and my tail bumps into things. CRASH! Sometimes people say, “Tiny, you’re too big for that,” or “Dinosaurs can’t do that.” That’s why I love this true story.',
  'About 3,500 years ago in Egypt, beside the long river Nile, lived a princess named Hatshepsut. Say it with me: hat-SHEP-soot! Her father was the pharaoh, the ruler of all Egypt, and she grew up in palaces full of painted walls.',
  'Egypt’s pharaohs were almost always men, and people thought only a man could be pharaoh. But Hatshepsut became pharaoh anyway, wearing the double crown of Egypt. She was one of the very few women ever to rule Egypt as pharaoh!',
  'Pharaohs wore a special pretend beard, made of braided hair and tied on with string, for important days. So in many of her statues, Hatshepsut wore the pharaoh’s beard too, along with the pharaoh’s crown and striped headcloth.',
  'Hatshepsut ruled Egypt for about 20 years. It was a peaceful, busy time, full of building, trading with other lands and making temples beautiful.',
  'She sent five big ships far away down the Red Sea, to a land called Punt, a land of sweet-smelling incense. Nobody from Egypt had sailed there in a very long time, and it was a great adventure!',
  'The ships came home loaded with treasure: little incense trees growing in baskets, gold, ebony wood, ivory, leopard skins, and even baboons climbing in the ropes! Hatshepsut had the trees planted outside her temple.',
  'Hatshepsut built a giant temple carved into the cliffs, with long ramps, wide terraces and rows of columns. The whole trip to Punt is carved on its walls, like a picture book in stone. She also put up tall stone towers called obelisks, taller than a ten-story building.',
  'Much later, someone chipped her name and her face off many of her monuments. But explorers and scientists pieced her story back together like a puzzle. One of her obelisks still stands at a temple called Karnak, more than 3,000 years later!',
  'Hatshepsut did things her own way, even when people said she couldn’t. And you know what, {name}? Being big is great for carrying baby trees in baskets. CRASH! Oops. Well. Mostly great.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Tiny the dinosaur. Ha, I know, I’m not tiny at all! I’m big and clumsy, my tail has a mind of its own, and I bump into things. CRASH! Sometimes people say, “Tiny, you’re too big for that,” or “Dinosaurs can’t do that.” So I was thrilled to find this true story about someone who was told she couldn’t, and did anyway.',
  'About 3,500 years ago in Egypt, beside the long, green river Nile, lived a princess named Hatshepsut. Say it with me: hat-SHEP-soot! Her father was the pharaoh, the ruler of all Egypt, and she grew up in palaces with painted walls, lotus pools and very serious servants.',
  'Egypt’s pharaohs were almost always men, and people believed that only a man could be pharaoh. But Hatshepsut first helped rule for a young king, and then became pharaoh herself, wearing the double crown of Egypt. She was one of the very few women in all of Egypt’s long history to rule as pharaoh!',
  'Pharaohs wore a special pretend beard, made of braided hair and tied on with string, for important ceremonies. So in many of her statues, Hatshepsut is shown wearing the pharaoh’s beard too, along with the crown and the striped headcloth. She was showing everyone: I am pharaoh.',
  'Hatshepsut ruled Egypt for about 20 years. It was a peaceful, busy time, full of building, trading with other lands, and filling temples with statues, gardens and gold.',
  'She sent five big ships far away down the Red Sea, to a land called Punt, a land famous for sweet-smelling incense. Nobody from Egypt had sailed there for a very long time, and nobody today is completely sure where Punt was. It is still a mystery!',
  'The ships came home loaded with treasure: living incense trees growing in baskets, gold, dark ebony wood, ivory, leopard skins, and even baboons scrambling around in the ropes! Hatshepsut had the incense trees planted in front of her temple, like a garden from the far side of the world.',
  'Hatshepsut built a giant temple tucked into the cliffs, with long ramps, wide terraces and rows of columns. The whole adventure to Punt is carved on its walls, like a picture book made of stone. She also raised tall stone towers called obelisks, each one cut from a single piece of granite, taller than a ten-story building.',
  'Much later, someone chipped her name and her face off many of her monuments, almost as if she had never been there. But explorers and scientists pieced her story back together like a giant puzzle. One of her obelisks still stands at the temple of Karnak today, more than 3,000 years later!',
  'Hatshepsut did things her own way, even when people said she couldn’t. And you know what, {name}? I think being big is great for carrying baby trees in baskets, and for reaching high shelves, and for... CRASH! Oops. Well. Mostly great. Let’s go plant some trees.',
];

export default {
  id: 'hatshepsut-and-the-ships-to-punt',
  title: 'Hatshepsut and the Ships to Punt',
  mood: 'daytime',
  genre: 'trueLeaders',
  blurb:
    'Big, clumsy Tiny the dinosaur is often told he’s “too big” for things, so he loves this true story: Hatshepsut, one of the very few women to rule ancient Egypt as pharaoh, wore a pretend beard in her statues and sent ships to the mysterious Land of Punt. {name} sails along.',
  lesson:
    'True facts: Hatshepsut ruled Egypt as pharaoh about 3,500 years ago for about 20 peaceful years, was shown with the pharaoh’s false beard, sent five ships to Punt that brought back incense trees, gold and baboons, and built a cliff temple and obelisks; one obelisk still stands at Karnak. You can do things your own way.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with an ancient Egyptian palette: desert sand, lapis blue, turquoise, gold and Nile green, with little hieroglyph-style borders. Tiny is a big, round, friendly green dinosaur with small arms, a long swishy tail that knocks things over, and a sheepish grin; he narrates from a corner of each page. The history pages show Egypt about 3,500 years ago: the Nile with papyrus and boats, a palace with lotus pools, Hatshepsut as a confident pharaoh with the double crown, striped headcloth and a neat pretend beard tied on, five wooden sailing ships on the Red Sea, sailors carrying incense trees in baskets and baboons climbing the ropes, her terraced temple at the foot of tall cliffs, and a tall granite obelisk. Peaceful and sunny.',
  scenes: [
    'Tiny the dinosaur standing in a room of toppled vases, his tail mid-swish, grinning sheepishly; the child laughing and catching one vase.',
    'The river Nile long ago with papyrus reeds, sailing boats and a palace with lotus pools; young princess Hatshepsut feeding ducks.',
    'Hatshepsut being crowned pharaoh with the red and white double crown; surprised courtiers whispering; the child clapping.',
    'A tall statue of Hatshepsut with a pretend beard and striped headcloth; Tiny trying on a tied-on beard and knocking over a jar.',
    'A busy, peaceful Egypt: builders, traders with donkeys, farmers by the river, and Hatshepsut smiling at a plan of a temple.',
    'Five wooden ships with big square sails setting off down the blue Red Sea, sailors waving; the child standing at the front of one ship.',
    'Sailors carrying little incense trees in baskets up a gangplank, chests of gold, and baboons climbing the ropes and stealing hats.',
    'Hatshepsut’s great temple with ramps and terraces at the foot of tall golden cliffs, carvings of ships on its walls, and a giant obelisk being raised nearby.',
    'A modern explorer with a notebook and brush carefully uncovering Hatshepsut’s carved name; a tall obelisk standing at Karnak behind.',
    'Tiny proudly carrying a baby incense tree in a basket while the child plants another; his tail knocking over a watering can behind him.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'The ships are sailing to Punt! What job should {name} do on board: steer the ship, or look out for land?',
      options: [
        {
          icon: '⛵',
          label: 'Steer the ship',
          line: '{name} holds the big steering oar and keeps the ship straight all the way to Punt.',
        },
        {
          icon: '🔭',
          label: 'Look out for land',
          line: '{name} climbs up high and shouts, “Land ho! I see Punt!”',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How would {name} move a giant stone obelisk down the river: on a huge boat, or rolling on logs?',
      options: [
        {
          icon: '🛶',
          label: 'A huge boat',
          line: '“On a huge boat!” says {name}. That’s just how the Egyptians did it, floating it down the Nile.',
        },
        {
          icon: '🪵',
          label: 'Rolling on logs',
          line: '“Rolling on logs!” says {name}. Heave, ho! It’s very, very heavy.',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['talks-to-reader', 'oops-to-wow', 'you-can-be'],
} satisfies StarterStory;
