import type { PageTexts, StarterStory } from '../types';

// A true story told by Dream the bunny, who misses her far-away family and
// does something kind whenever she feels sad: how Ashoka, emperor of India,
// stopped fighting forever and filled his land with wells, shade trees and
// hospitals for people and animals.
//
// Facts checked against: Britannica, "Ashoka"
// (https://www.britannica.com/biography/Ashoka); World History Encyclopedia,
// "Ashoka the Great" (https://www.worldhistory.org/Ashoka_the_Great/); his
// Rock Edict II on care for people and animals; Government of India, "State
// Emblem" (https://www.mha.gov.in). Left out: the details of the Kalinga war.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Dream.',
  'A king! Ashoka!',
  'Fighting. So sad.',
  'No more fighting!',
  'Be kind! Be kind!',
  'Wells! Shady trees!',
  'Help the animals!',
  'Old letters. Read them!',
  'Four lions! A wheel!',
  'Kind wins. Hug!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Dream. When I feel sad, I do something kind.',
  'Long ago in India, there was a great king named Ashoka.',
  'At first his armies fought. Ashoka saw how sad it made everyone.',
  'So he made a big promise: no more fighting, ever.',
  'He wrote kind words on rocks and tall stone pillars.',
  'He dug wells and planted shady trees along the roads.',
  'He even made places to care for sick animals!',
  'Later, people forgot how to read his words. Then someone figured it out!',
  'His four stone lions and his wheel are still loved in India today.',
  'Kindness can be bigger than any army. Let’s plant a tree, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Dream the bunny. My cousin lives far away on the moon, and I miss her. When I feel sad, I do something kind.',
  'About 2,250 years ago, a king named Ashoka ruled a giant empire in India. He was called an emperor.',
  'At first, Ashoka wanted his empire bigger and bigger, so his armies fought. After one big battle, he saw how sad and hurt everyone was.',
  'Ashoka felt terrible. So he made a giant promise: no more fighting, ever. He would win hearts with kindness instead.',
  'He had kind messages carved into rocks and tall stone pillars all over his land. Be kind. Tell the truth. Be gentle with animals.',
  'He dug wells so travelers had water, and planted shady trees along the roads so they could rest in the cool.',
  'He made places to care for sick people, and sick animals too! Helpers grew healing plants for them.',
  'Hundreds of years later, nobody could read his old writing anymore. Then, about 190 years ago, a clever man figured it out!',
  'Today, Ashoka’s four stone lions are on India’s money, and his wheel is right in the middle of India’s flag.',
  'Kindness can be bigger than any army. When I miss my cousin, I’ll be kind, like Ashoka. Want to plant a tree with me, {name}?',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Dream the bunny. My cousin lives far, far away on the moon, and sometimes I miss her so much my ears flop. When I feel sad, I do something kind. It helps! And this true story is all about kindness.',
  'About 2,250 years ago, a king named Ashoka ruled a giant empire that covered most of India. A king who rules many lands is called an emperor.',
  'At first, Ashoka wanted his empire to be bigger and bigger, so his armies fought other lands. After one big battle in a place called Kalinga, he looked around and saw how sad and hurt so many people were.',
  'Ashoka felt terrible inside. So he made a giant promise: no more fighting, ever. From now on, he would win people’s hearts with kindness instead.',
  'He had kind messages carved into big rocks and tall stone pillars all over his land, so everyone could see them. Be kind. Tell the truth. Respect each other. Be gentle with animals.',
  'He dug wells so thirsty travelers had water. He planted rows of shady trees along the roads, and built rest houses where people could sleep on long trips.',
  'And he did something very special: he made places to care for sick people and for sick animals too! Helpers grew healing herbs and plants for them.',
  'As hundreds of years passed, people forgot how to read Ashoka’s old writing. The pillars kept their secret, until about 190 years ago, when a clever man named James Prinsep finally cracked it!',
  'Today, four stone lions from the top of one of Ashoka’s pillars are India’s special symbol, and his wheel sits right in the middle of India’s flag.',
  'Kindness can be bigger than any army. Next time I miss my cousin, {name}, I’m going to do something kind, just like Ashoka. Want to plant a little tree with me?',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Dream the bunny. My cousin is the Moon Rabbit, and she lives far, far away on the moon. Sometimes I miss her so much my ears flop right down. When I feel sad, I do something kind for someone. It helps every time! And this true story is all about kindness.',
  'About 2,250 years ago, a king named Ashoka ruled a giant empire that stretched across most of India. A king who rules over many lands is called an emperor. His grandfather had been an emperor too.',
  'At first, Ashoka wanted his empire to grow bigger and bigger, so his armies fought other lands. After one big battle in a place called Kalinga, he walked around and saw how sad and hurt so many families were. It did not feel like winning at all.',
  'Ashoka felt terrible inside. So he made a giant promise: no more fighting, ever again. From now on, he would win people’s hearts with kindness, fairness and good ideas instead.',
  'He had kind messages carved into big rocks and tall, shiny stone pillars all over his land, by busy roads where everyone could read them. Be kind. Tell the truth. Respect your elders and each other’s ways. Be gentle with animals.',
  'He dug wells so thirsty travelers always had water. He planted rows of shady banyan trees and mango trees along the roads, and built rest houses, so people on long trips could sit in the cool and rest their feet.',
  'And he did something very special: he set up care for sick people and for sick animals too! Where healing herbs and plants were missing, he had them brought from far away and planted.',
  'As hundreds and hundreds of years passed, people forgot how to read Ashoka’s old writing. The pillars kept their secret for a very long time, until about 190 years ago, when a clever man named James Prinsep finally cracked the code!',
  'Today, four stone lions from the top of one of Ashoka’s pillars are India’s special symbol, on its money and important papers. And Ashoka’s wheel sits right in the middle of India’s flag.',
  'So now I know, {name}. Kindness can be bigger than any army. Next time I miss my cousin, I’m going to do something kind, just like Ashoka did. Want to plant a little tree with me? Someone might rest in its shade one day.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Dream the bunny. My cousin is the Moon Rabbit, and she lives far, far away on the moon. Sometimes I miss her so much that my long ears flop right down to my toes. When I feel sad, I have a trick: I do something kind for someone. It helps every single time. And this true story is all about kindness.',
  'About 2,250 years ago, a king named Ashoka ruled a giant empire that stretched across most of India. A king who rules over many lands is called an emperor. His grandfather, Chandragupta, had been a great emperor too, and young Ashoka wanted to be even greater.',
  'At first, Ashoka thought great meant big, so his armies fought other lands to make his empire bigger and bigger. After one big battle in a place called Kalinga, he walked among the people and saw how sad and hurt so many families were. It did not feel like winning. It felt like the opposite.',
  'Ashoka felt terrible inside, and he did not hide from that feeling. He listened to it. Then he made a giant promise: no more fighting, ever again. From now on, he would win people’s hearts with kindness, fairness and good ideas instead.',
  'He had kind messages carved into big rocks and tall, polished stone pillars all over his land, beside busy roads where everyone could read them. Be kind. Tell the truth. Respect your elders, and respect people whose ways are different from yours. Be gentle with animals.',
  'He dug wells so thirsty travelers always had water. He planted long rows of shady banyan trees and sweet mango trees along the roads, and built rest houses every few miles, so people on long journeys could sit in the cool, eat some fruit and rest their tired feet.',
  'And he did something very special: he set up care for sick people and for sick animals too! Wherever healing herbs, roots and fruits were missing, he had them brought from far away and planted, so there would always be medicine nearby.',
  'As hundreds and hundreds of years passed, people forgot how to read Ashoka’s old writing. The pillars stood there keeping their secret, until about 190 years ago, when a clever man named James Prinsep compared letter after letter, like a giant puzzle, and finally cracked the code!',
  'Today, four stone lions, standing back to back from the top of one of Ashoka’s pillars, are India’s special symbol, printed on its money and important papers. And Ashoka’s wheel, with its 24 spokes, sits right in the middle of India’s flag.',
  'So now I know, {name}. Kindness can be bigger than any army, and it can last longer than stone. Next time I miss my cousin, I’m going to do something kind, just like Ashoka did. Want to plant a little tree with me? One day, someone tired might rest in its shade and smile.',
];

export default {
  id: 'ashoka-and-the-kindness-pillars',
  title: 'Ashoka and the Kindness Pillars',
  mood: 'daytime',
  genre: 'trueLeaders',
  blurb:
    'Dream the bunny tells the true story of Ashoka, an emperor of India who stopped fighting forever and filled his land with wells, shady trees, kind words carved in stone, and even hospitals for animals. {name} gets to plant a tree and help a sick animal.',
  lesson:
    'True facts: Ashoka ruled most of India about 2,250 years ago, gave up war after the Kalinga battle, carved kind rules on rocks and pillars, built wells, shade trees and care for people and animals; his lions and wheel are India’s emblem and flag wheel today. Kindness can be bigger than any army.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a sunny Indian palette: saffron, mango yellow, leaf green, terracotta and sky blue. Dream is a soft white bunny with long ears that flop when she is sad and perk up when she is being kind; she narrates from a corner of each page, sometimes holding a watering can. The history pages show India about 2,250 years ago: Emperor Ashoka as a thoughtful king in simple fine robes and a gold headband, tall polished stone pillars topped with lions, kind words carved in rocks, wells, roads lined with banyan and mango trees, rest houses, and helpers caring for a deer, an elephant and people with healing herbs. The battle is never shown: only a quiet, sad field at dusk and Ashoka thinking.',
  scenes: [
    'Dream the bunny on a little hill under the day sky, ears flopped, looking up at a faint moon; the child sitting beside her with an arm around her.',
    'A grand old Indian city about 2,250 years ago, with wooden palaces and busy streets; Emperor Ashoka in fine robes and a gold headband on a balcony.',
    'A quiet, empty field at dusk with a few broken flags; Ashoka standing alone, hand on his heart, looking sad and thoughtful.',
    'Ashoka lifting one hand like a promise, a soft golden glow around him, his helpers putting down their swords and picking up spades and baskets.',
    'Stone carvers chiselling kind words into a big rock and a tall polished pillar topped with a lion; travelers stopping to read.',
    'A long road lined with banyan and mango trees, a stone well with people drinking cool water, and a little rest house; the child holding a sapling.',
    'Gentle helpers caring for a deer with a bandaged leg and an elephant with a sore foot, herbs drying in baskets; Dream offering a carrot.',
    'Many years later: a man in old-fashioned clothes at a desk covered in papers, copying the pillar letters, a lightbulb-bright smile as he cracks the code.',
    'The four stone lions standing back to back on a pillar top, and India’s flag waving with the blue wheel in the middle; the child pointing.',
    'Dream and the child planting a little tree by a road under the stars, Dream’s ears standing tall, the moon smiling far above.',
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
      ask: 'Ashoka planted trees along the roads. Which tree should {name} plant: a mango tree, or a big banyan tree?',
      options: [
        {
          icon: '🥭',
          label: 'A mango tree',
          line: '{name} plants a little mango tree. One day, travelers will eat sweet mangoes in its shade.',
        },
        {
          icon: '🌳',
          label: 'A banyan tree',
          line: '{name} plants a little banyan tree. One day, it will grow so wide that a whole family can rest under it.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Which animal should {name} help first: the little deer with a sore leg, or the elephant with a sore foot?',
      options: [
        {
          icon: '🦌',
          label: 'The little deer',
          line: '{name} gently wraps the little deer’s leg, and the deer nuzzles a thank-you.',
        },
        {
          icon: '🐘',
          label: 'The elephant',
          line: '{name} gently rubs soothing herbs on the elephant’s foot, and the elephant trumpets a happy thank-you.',
        },
      ],
    },
  ],
  voice: 'tender-lyrical',
  touches: ['talks-to-reader', 'ask-why', 'feelings-strategy'],
} satisfies StarterStory;
