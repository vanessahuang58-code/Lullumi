import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Sister and brother!',
  'A sparkly bracelet.',
  'Sweets. Yum!',
  'Oops! Roll, roll!',
  'A monkey! Grab!',
  'Up the tree!',
  'Oh no!',
  '{name} sees the sweets.',
  'A swap!',
  'Tie, tie. Love!',
  'Hug!',
  'One for Lumi!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi visit Aanya in India. Today is a special day for brothers and sisters.',
  'Sisters give their brothers a bracelet on this day. It’s called a rakhi. It means “I love you.” Aanya made one for her big brother, Arjun. It has a shiny gold bead.',
  'Aanya has a plate of round orange sweets for Arjun too. Yum!',
  'Aanya holds out the bracelet. Oops! She drops it, and it rolls away!',
  'It rolls outside. A little monkey grabs it!',
  'The monkey puts it on its head like a crown! Then it hops up a tree. Lumi goes after it!',
  '“My bracelet!” cries Aanya. The monkey won’t give it back.',
  '{name} looks at the monkey. It keeps looking at the plate of sweets!',
  'So {name} gives it one sweet. The monkey comes down. It drops the bracelet and takes the sweet!',
  'Now Aanya can tie the bracelet on Arjun’s arm. She gives him a sweet too.',
  '“I’ll always look after you,” says Arjun. He gives her a big hug.',
  'Then Aanya ties a tiny bracelet on Lumi. “You’re family too!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Raksha Bandhan in India, a special day for brothers and sisters to show how much they love each other.',
  'Aanya has made a rakhi for her big brother, Arjun: a bracelet of red thread with a shiny golden bead.',
  'She has a plate ready too, with red powder for a dot and round orange sweets called ladoos.',
  'Aanya holds out the rakhi. But it slips from her fingers, and the golden bead rolls across the floor!',
  'It rolls out onto the balcony. And a little monkey on the railing grabs it! Chitter, chitter!',
  'The monkey puts the rakhi on its head like a crown and hops into the mango tree. Lumi climbs after it!',
  '“My rakhi!” cries Aanya. The monkey hops onto the neighbor’s roof.',
  'Then {name} notices something. The monkey keeps staring at the plate of round orange ladoos!',
  '{name} puts one ladoo on the wall. The monkey hops down, drops the rakhi and takes the sweet. A fair swap!',
  'Aanya ties the rakhi on Arjun’s wrist, puts a red dot on his forehead and gives him a sweet.',
  '“I’ll always look out for you,” says Arjun, and gives her a big hug and a present.',
  'Then Aanya ties a tiny rakhi on Lumi’s paw. “You’re family too.” Up on the roof, the monkey munches happily. Happy Raksha Bandhan, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Raksha Bandhan in India, a special day for brothers and sisters. On this day, sisters tie a bracelet called a rakhi on their brothers’ wrists, and everyone promises to look after each other.',
  'Aanya has made a rakhi all by herself for her big brother, Arjun: a bracelet of twisted red thread with a big shiny golden bead in the middle.',
  'She has a little plate ready too, with red powder for a dot on Arjun’s forehead, a few grains of rice and four round orange sweets called ladoos.',
  'Aanya holds out the rakhi proudly. But it slips from her fingers, and the heavy golden bead rolls across the floor, bump, bump, bump!',
  'It rolls right out onto the balcony. And a little monkey sitting on the railing snatches it up! Chitter, chitter, chitter!',
  'The monkey puts the rakhi on its head like a golden crown and leaps into the mango tree. Lumi scrambles up after it, but the monkey is much better at climbing!',
  '“My rakhi!” cries Aanya, as the monkey hops onto the neighbor’s roof, looking very pleased with itself.',
  'Then {name} notices something small. The monkey isn’t looking at the rakhi at all. It keeps staring at the plate of round orange ladoos!',
  '{name} places one ladoo on top of the garden wall. The monkey hops down, drops the rakhi, grabs the sweet and scampers off. A fair swap!',
  'Aanya ties the rakhi round Arjun’s wrist, puts a little red dot on his forehead and pops a sweet into his mouth.',
  '“I promise I’ll always look out for you,” says Arjun, with his mouth full, and he gives her a big hug and a present wrapped in shiny paper.',
  'Then Aanya ties a tiny rakhi on Lumi’s paw. “You’re family too,” she says. And up on the roof, the monkey munches happily, covered in crumbs. Happy Raksha Bandhan, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Raksha Bandhan in India, a special day for brothers and sisters. On this day, sisters tie a bracelet called a rakhi round their brothers’ wrists, and brothers promise to always look after them. Many families today tie rakhis on sisters and cousins too.',
  'Aanya has made a rakhi all by herself for her big brother, Arjun. It’s a bracelet of twisted red and gold thread with a big, shiny golden bead in the middle. She has been working on it for days.',
  'She has a little silver plate ready too, with red powder for a dot on Arjun’s forehead, a few grains of rice and four round orange sweets called ladoos, his favorite.',
  'Aanya holds out the rakhi proudly. But it slips from her fingers, and the heavy golden bead rolls away across the shiny floor, bump, bump, bump, faster and faster!',
  'It rolls right out of the open door onto the balcony. And a little monkey sitting on the railing snatches it up and looks at it closely! Chitter, chitter, chitter!',
  'The monkey puts the rakhi on its head like a golden crown and leaps into the mango tree. Lumi scrambles up after it, but the monkey is much, much better at climbing!',
  '“My rakhi!” cries Aanya, as the monkey hops onto the neighbor’s roof and sits there, looking very pleased with itself.',
  'Then {name} notices something small. The monkey isn’t looking at the rakhi at all. Its eyes keep going back to the plate of round orange ladoos in Aanya’s hand!',
  '{name} gently places one ladoo on top of the garden wall and steps back. The monkey hops down, drops the rakhi, grabs the sweet and scampers away. A fair swap!',
  'Aanya ties the rakhi round Arjun’s wrist with a neat bow, puts a little red dot on his forehead and pops a sweet into his mouth.',
  '“I promise I’ll always look out for you,” says Arjun, with his mouth full of ladoo, and he gives her a big hug and a present wrapped in shiny paper.',
  'Then Aanya ties a tiny rakhi round Lumi’s paw. “You’re family too,” she says, and Lumi beams. Up on the roof, the monkey munches happily, covered in orange crumbs. Happy Raksha Bandhan, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s Raksha Bandhan in India, a special day for brothers and sisters that falls on a full moon in the summer. On this day, sisters tie a bracelet called a rakhi round their brothers’ wrists, and brothers promise to always look after them. Many families today tie rakhis on sisters, cousins and close friends too.',
  'Aanya has made a rakhi all by herself for her big brother, Arjun. It’s a bracelet of twisted red and gold thread with a big, shiny golden bead in the middle, and tiny sequins sewn on either side. She has been working on it secretly for days.',
  'She has a little silver plate ready too, with red powder for a dot on Arjun’s forehead, a few grains of rice for good luck and four round orange sweets called ladoos, his very favorite.',
  'Aanya holds out the rakhi proudly. But it slips from her fingers, and the heavy golden bead rolls away across the shiny floor, bump, bump, bump, faster and faster, with the red threads trailing behind like a tail!',
  'It rolls right out of the open door onto the balcony. And a little brown monkey sitting on the railing snatches it up and looks at it very closely, turning it round and round in its clever hands! Chitter, chitter, chitter!',
  'The monkey puts the rakhi on its head like a golden crown and leaps into the mango tree. Lumi scrambles up the trunk after it, but the monkey is much, much better at climbing, and swings away from branch to branch.',
  '“My rakhi!” cries Aanya, as the monkey hops onto the neighbor’s roof and sits down there, looking very pleased with itself and very grand in its new crown.',
  'Then {name} notices something small. The monkey isn’t really looking at the rakhi at all. Its eyes keep going back, again and again, to the plate of round orange ladoos in Aanya’s hand!',
  '{name} gently places one ladoo on top of the garden wall and steps back, very calmly. The monkey hops down, drops the rakhi on the wall, grabs the sweet and scampers away. A fair swap!',
  'Back inside, Aanya ties the rakhi round Arjun’s wrist with a neat bow, puts a little red dot on his forehead and pops a sweet into his mouth, just the way their mom and her brother do every year.',
  '“I promise I’ll always look out for you,” says Arjun, with his mouth full of ladoo, “even when you borrow my bike.” He gives her a big hug and a present wrapped in shiny paper.',
  'Then Aanya ties a tiny rakhi round Lumi’s paw. “You’re family too,” she says, and Lumi beams from ear to ear. Up on the roof, the monkey munches happily, covered in orange crumbs from nose to tail. Happy Raksha Bandhan, {name}!',
];

export default {
  id: 'rakhi-that-rolled-away',
  title: 'The Rakhi That Rolled Away',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'On Raksha Bandhan in India, sisters tie a special bracelet on their brothers’ wrists. Aanya made a sparkly one for her brother, but it rolls away, right into the hands of a cheeky monkey!',
  lesson:
    'Brothers and sisters look after each other, and a calm, kind idea works better than a chase.',
  artStyle:
    'Bright, playful Indian-inspired picture-book art with warm colors and fine patterns: a sunny apartment balcony in an Indian city with potted plants and a mango tree, a girl in a festive outfit holding a handmade bracelet of red and gold thread with a shiny golden bead, a silver plate with red powder, rice and round orange sweets, a cheeky little brown monkey wearing the bracelet like a crown on a rooftop, a fox clinging to a tree trunk, a brother and sister hugging. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Aanya and Arjun at home on Raksha Bandhan.',
    'Aanya holding her handmade rakhi with a golden bead.',
    'The silver plate with red powder, rice and orange sweets.',
    'The rakhi slipping and rolling across the floor.',
    'A little monkey on the balcony railing grabbing it.',
    'The monkey in the mango tree wearing the rakhi as a crown; Lumi climbing.',
    'The monkey on the neighbor’s roof; Aanya upset.',
    'The monkey staring at the plate of sweets.',
    'A sweet on the wall; the monkey dropping the rakhi.',
    'Aanya tying the rakhi on Arjun’s wrist.',
    'Arjun hugging Aanya and giving her a present.',
    'A tiny rakhi on Lumi’s paw; the monkey munching on the roof.',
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
      ask: 'What should {name} help add to the rakhi: a tiny bell, or sparkly sequins?',
      options: [
        {
          icon: '🔔',
          label: 'A tiny bell',
          line: '{name} helps sew on a tiny bell. Jingle! It’s perfect.',
        },
        {
          icon: '✨',
          label: 'Sparkly sequins',
          line: '{name} helps sew on sparkly sequins. Shimmer! It’s perfect.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} ask the monkey for the rakhi: say please very nicely, or hold out an open hand?',
      options: [
        {
          icon: '🙏',
          label: 'Say please',
          line: '“Please may we have it back?” asks {name}. The monkey just tilts its head.',
        },
        {
          icon: '🤲',
          label: 'Hold out a hand',
          line: '{name} holds out an open hand. The monkey just tilts its head.',
        },
      ],
    },
  ],
} satisfies StarterStory;
