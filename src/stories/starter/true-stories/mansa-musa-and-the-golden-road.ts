import type { PageTexts, StarterStory } from '../types';

// A true story told by Cheddar the mouse, who is sure the moon is cheese and
// that anything yellow and shiny might be too: how Mansa Musa, king of Mali,
// crossed the Sahara with camels full of gold and brought home the treasure
// he loved even more, books and teachers.
//
// Facts checked against: Britannica, "Musa I of Mali"
// (https://www.britannica.com/biography/Musa-I-of-Mali); World History
// Encyclopedia, "Mansa Musa I" (https://www.worldhistory.org/Mansa_Musa_I/);
// UNESCO World Heritage, "Timbuktu" (https://whc.unesco.org/en/list/119/);
// BnF, "Atlas catalan" (https://www.bnf.fr). Left out: the people made to
// carry loads in the caravan, and wars.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! Cheese? Yellow!',
  'A king! Mansa Musa!',
  'So much gold!',
  'Camels! Off we go!',
  'Gold for you! Gold for you!',
  'Not cheese. Oh no.',
  'A big mud house!',
  'Books! Lots of books!',
  'Look! A map!',
  'Share! Yum!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Cheddar. I smell something yellow. Is it cheese?',
  'Long ago, a king named Mansa Musa lived in Mali, in Africa.',
  'Mali had lots of gold. Mansa Musa was very, very rich!',
  'He went on a long, long trip with camels across the hot desert.',
  'Everywhere he went, he gave gold away. So much gold!',
  'The gold was not cheese. My ears droop. But look what he brought home!',
  'He brought builders. They made a giant house of mud bricks.',
  'He brought teachers and books. Timbuktu became a city of books!',
  'Far away, people drew a map with Mansa Musa holding his gold.',
  'The best treasure is one you share. Want half my cheese, {name}?',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Cheddar the mouse. I sniff out cheese everywhere. Today I smell something yellow and shiny. CHEESE?',
  'About 700 years ago, in Mali in West Africa, there lived a king named Mansa Musa. “Mansa” means king!',
  'Mali had so much gold that Mansa Musa became one of the richest people who ever lived. Gold! Not cheese. Hmm.',
  'One day he set off on a very long trip across the Sahara Desert, to pray in the holy city of Mecca. Thousands of people and camels came too!',
  'In the big city of Cairo, he gave gold to almost everyone he met. He gave so much that gold stopped being special there!',
  'All that gold, and not one crumb of cheese. My whiskers droop. But wait! Mansa Musa brought home something better than gold.',
  'He brought home a clever builder. In the city of Timbuktu, they built a huge mosque out of mud bricks. It is still standing today!',
  'He brought teachers and books too. People came from far away to learn in Timbuktu. It became a city of books!',
  'Far away in Spain, a mapmaker drew Mansa Musa on a map, sitting on his throne and holding a big gold nugget.',
  'I think the best treasure is the kind you share, {name}, like books and stories. And cheese. Here, have half!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Cheddar the mouse. My nose can sniff out cheese from across the galaxy. Today it smells something yellow and shiny in an old story. CHEESE? Let’s find out!',
  'About 700 years ago, in the land of Mali in West Africa, there lived a king named Mansa Musa. “Mansa” means king, so his name is a bit like King Musa.',
  'Mali had more gold than almost anywhere in the world. People say Mansa Musa may have been the richest person who ever lived. Gold, gold, gold. And no cheese. Hmm.',
  'In 1324, Mansa Musa set off across the huge Sahara Desert to pray in the holy city of Mecca. Thousands of people came with him, and camels carried bags of gold.',
  'When he reached the big city of Cairo in Egypt, he gave gold gifts to almost everyone he met. He gave so much that gold stopped being special there for years!',
  'All that gold, and not one crumb of cheese. My ears droop and my whiskers flop. But wait! On his way home, Mansa Musa collected something he loved even more than gold.',
  'He brought home a clever builder. Together they built a great mosque in Timbuktu out of mud bricks, with wooden sticks poking out. It is still standing, almost 700 years later!',
  'He brought home teachers and books too. Timbuktu became a famous city of learning, and people came from far away to study there. Books were treasure!',
  'Far away in Spain, a mapmaker heard about Mansa Musa. He drew him on a big map, sitting on a throne with a crown, holding a shiny gold nugget.',
  'So now I know, {name}. Gold is nice, but the best treasure is the kind you share, like books, stories and learning. And cheese! Here, you have half of mine.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Cheddar the mouse. My nose can sniff out cheese from across the whole galaxy, and I’m almost sure the moon is made of it. Today my nose smells something yellow and shiny in a very old story. CHEESE? Let’s find out!',
  'About 700 years ago, in the land of Mali in West Africa, there lived a king named Mansa Musa. “Mansa” means king, so you could call him King Musa. He ruled a huge, busy empire full of towns, rivers and markets.',
  'Mali had more gold than almost anywhere in the world, dug from the ground near its rivers. People say Mansa Musa may have been the richest person who ever lived. Gold, gold, and more gold. Not one wedge of cheese. Hmm.',
  'In 1324, Mansa Musa set off on a very long journey across the Sahara, the biggest hot desert in the world, to pray in the holy city of Mecca. Thousands of people traveled with him, and long lines of camels carried bags of gold dust.',
  'When the caravan reached the big city of Cairo in Egypt, Mansa Musa gave gold gifts to almost everyone he met. He gave away so much that gold stopped being rare and special there, and things stayed muddled for years. Too much of a good thing!',
  'All that gold, and not one crumb of cheese. My ears droop and my whiskers flop. I was so sure! But wait, wait. On his way home, Mansa Musa collected something he loved even more than gold.',
  'He invited a clever builder and poet to come home with him. In the city of Timbuktu, they built a great mosque out of mud bricks, with wooden sticks poking out of the walls. Every year, people climb those sticks to fix the walls. It is still standing, almost 700 years later!',
  'He brought teachers and books too. Timbuktu grew into a famous city of learning, and students traveled across the desert to study there. People copied books by hand, and some families have kept their very old books safe ever since.',
  'Far away in Spain, a mapmaker heard about the golden king. In 1375 he drew Mansa Musa on a big, beautiful map, sitting on a throne with a crown, holding up a shiny gold nugget. You can still see that map today in a library in Paris.',
  'So now I know, {name}. Gold is shiny, but the best treasure is the kind you share: books, stories and learning, which grow bigger the more you give away. Just like cheese! Well, not exactly like cheese. But here, you have half of mine.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Cheddar the mouse, and my nose is famous. It can sniff out cheese from across the whole galaxy, and it tells me the moon is definitely made of it. Today it smells something yellow, shiny and very, very old in a true story from long ago. Could it be CHEESE? Let’s find out!',
  'About 700 years ago, in the land of Mali in West Africa, there lived a king named Mansa Musa. “Mansa” means king, so you could call him King Musa. He ruled a huge empire of towns, rivers and markets, where traders swapped gold for salt brought across the desert on camels.',
  'Mali had more gold than almost anywhere else in the world, dug and washed from the ground near its rivers. Many people say Mansa Musa may have been the richest person who ever lived, richer than anyone today. Gold, gold, and more gold. And not one single wedge of cheese. Hmm. Suspicious.',
  'In 1324, Mansa Musa set off on a very long journey across the Sahara, the biggest hot desert in the world, to pray in the holy city of Mecca. Thousands of people traveled with him, in their finest clothes, and long lines of camels carried heavy bags of gold dust under the blazing sun and the cold desert stars.',
  'When the caravan reached the big city of Cairo in Egypt, Mansa Musa gave gold gifts to almost everyone he met, from important officials to people in the street. He gave away so much that gold stopped being rare and special in Cairo, and prices stayed muddled for years. Imagine that: too much of a good thing!',
  'All that gold, and not one crumb of cheese. My ears droop, my whiskers flop, and my tail goes limp. I was so sure! This is what my friends call one of my Big Disappointments. But wait, wait, wait. On his way home, Mansa Musa collected a treasure he loved even more than gold.',
  'He invited a clever builder and poet named Abu Ishaq es-Saheli to come home with him. In the city of Timbuktu, they built a great mosque out of mud bricks, with wooden sticks poking out of the walls. Every year, people climb those sticks to patch the walls with fresh mud. It is still standing, almost 700 years later!',
  'He brought home teachers, scholars and books too. Timbuktu grew into one of the most famous cities of learning in the world, and students traveled across the desert to study maths, stars and stories there. People copied books carefully by hand, and some families have kept their very old books safe for hundreds of years.',
  'Far away in Spain, a mapmaker heard stories about the golden king of Mali. In 1375 he painted Mansa Musa on a big, beautiful map called the Catalan Atlas, sitting on a throne with a golden crown, holding up a shiny gold nugget for the whole world to see. That map is still kept in a library in Paris today.',
  'So now I know, {name}. Gold is shiny, but the best treasure is the kind that grows when you share it: books, stories, teachers and learning. Mansa Musa knew it, and now we know it too. A bit like cheese! Well, no. Cheese gets smaller when you share it. But it tastes better with a friend, so here, you have half of mine.',
];

export default {
  id: 'mansa-musa-and-the-golden-road',
  title: 'Mansa Musa and the Golden Road',
  mood: 'daytime',
  genre: 'trueLeaders',
  blurb:
    'Cheddar the mouse is sure the richest king who ever lived must have had a LOT of cheese. Instead, {name} and Cheddar cross the Sahara with Mansa Musa’s golden caravan and find the treasure he loved even more: a whole city of books.',
  lesson:
    'True facts: Mansa Musa of Mali (ruled about 1312-1337) crossed the Sahara in 1324 with a caravan of gold, gave so much away in Cairo that gold lost its value there, and brought home scholars and a builder who helped make Timbuktu a city of learning; the best treasures grow when you share them.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a golden desert palette: sand gold, terracotta, indigo night sky, palm green and soft cream. Cheddar is a small round grey-brown mouse with big pink ears, a twitchy nose, a yellow cheese-wedge backpack and a dreamy look; his ears droop and his whiskers flop when he is disappointed. He narrates from the corner of each page, often sniffing at anything yellow. The history pages show West Africa about 700 years ago: the river Niger, market towns, traders with salt slabs and gold, Mansa Musa as a dignified king in flowing robes and a golden crown, a long camel caravan crossing dunes under stars, the busy city of Cairo with domes and markets, and Timbuktu’s great mud-brick mosque with wooden sticks poking out of its walls. People are drawn with warmth and respect, in rich patterned cloth. No fighting, no one in chains.',
  scenes: [
    'Cheddar the mouse in the corner of a starry sky, nose high, sniffing a shiny yellow glow rising out of an old open book; the child leaning in beside him.',
    'Mali long ago: a wide river with boats, a busy market town of mud-brick houses, and Mansa Musa, a dignified king in flowing robes and a golden crown, greeting his people.',
    'Traders at a market laying out slabs of white salt and little pouches of gold dust; Cheddar peering hopefully at a gold nugget, nose twitching.',
    'A long caravan of camels crossing golden dunes at sunset, people in fine bright robes riding and walking; the child and Cheddar perched on a camel’s saddle.',
    'The city of Cairo with domes and towers; Mansa Musa handing small gold gifts to smiling people in a crowded market street; gold dust sparkling in the air.',
    'Cheddar sitting on a sack of gold, ears drooping, whiskers flopped, holding an empty cheese wedge; the child patting his back; a lantern glowing on the road home.',
    'Timbuktu: workers shaping mud bricks and building the great mosque, with wooden sticks poking out of its walls; a builder with a plan scroll beside Mansa Musa.',
    'Inside a cool Timbuktu library: students reading, a scholar copying a book by hand with a reed pen, shelves of leather-bound books; Cheddar reading upside down.',
    'A huge old painted map spread across a table, with a small painting of Mansa Musa on his throne holding up a gold nugget; the child pointing at him.',
    'Cheddar and the child under the stars, sharing a cheese sandwich and an open book, with Timbuktu’s mud-brick mosque glowing softly behind them.',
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
      ask: 'The desert is a long, hot walk. What should {name} pack for the trip: a big water bag, or a wide sun hat?',
      options: [
        {
          icon: '💧',
          label: 'A big water bag',
          line: '{name} packs a big, sloshy water bag, and Cheddar packs a cheese snack, just in case.',
        },
        {
          icon: '👒',
          label: 'A wide sun hat',
          line: '{name} packs a wide sun hat, and Cheddar packs a cheese snack, just in case.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'If {name} could keep one treasure from Timbuktu, which would it be: a shiny gold nugget, or an old book full of stories?',
      options: [
        {
          icon: '🪙',
          label: 'A gold nugget',
          line: '{name} picks the shiny gold nugget and holds it up to the light. Sparkly!',
        },
        {
          icon: '📜',
          label: 'An old book',
          line: '{name} picks the old book of stories and hugs it tight. Treasure!',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['talks-to-reader', 'ask-why', 'silly-food'],
} satisfies StarterStory;
