import type { PageTexts, StarterStory } from '../types';

// The true story of Rabindranath Tagore, told through the whys that Mochi the
// panda and the child ask under a tree: a boy who disliked strict classrooms,
// the outdoor school he started, his songs and his Nobel Prize.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Mochi sits. {name} sits. Shh.',
  'A boy named Rabi.',
  'School. Walls. Sit still!',
  'Rain! Stars! Rabi writes a poem!',
  'Songs, songs, songs!',
  'A new school! No walls!',
  'Class under a tree!',
  'A big prize for poems!',
  'Two countries sing his songs!',
  'Why? Why? Ask, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Mochi the panda sits under a tree with {name}. It is calm here. Why?',
  'Long ago in India lived a boy named Rabi.',
  'Rabi did not like his strict school. Why must we sit inside?',
  'At home he read and wrote poems. He loved the rain and the stars.',
  'Rabi grew up and wrote poems, stories and many, many songs.',
  'Then he started his own school, a school without walls!',
  'The children had class outdoors, under shady trees.',
  'His poems won a great big prize, the Nobel Prize.',
  'Two countries sing his songs as their special songs!',
  'Why is it calm under a tree, {name}? Keep asking why!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Mochi the panda likes quiet places. She sits under a big tree with {name}. “Why does it feel so nice here?” asks {name}. “A boy once asked that too,” says Mochi.',
  'More than 150 years ago in India, a boy named Rabindranath Tagore lived in a big, busy house. Everyone called him Rabi. He was the youngest child.',
  'Rabi did not like school. The rooms were strict and stuffy. He looked out the window. Why must children learn inside walls?',
  'So Rabi learned mostly at home. He read books and wrote his first poems when he was about eight. He loved the rain and the stars.',
  'Rabi grew up and wrote poems, stories and plays. He wrote songs too, more than two thousand of them!',
  'But he still remembered that stuffy classroom. Why not make a different kind of school? So he did! It began with just five children.',
  'At Rabi’s school, class was outdoors under the trees. The children sang, painted and learned with birds overhead.',
  'In 1913, Rabi’s poems won the Nobel Prize. It is one of the biggest prizes in the world. He used the money for his school.',
  'Two countries, India and Bangladesh, chose his songs as their national anthems. Millions of people sing them!',
  '“So why is it nice under a tree?” asks {name}. Mochi smiles. “Listen. Leaves, birds, wind. Rabi’s school is still there. Children still learn outside.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Mochi the panda likes quiet places. She sits under a big tree with {name}, munching slowly. “Why does it feel so nice under a tree?” asks {name}. Mochi thinks. “A boy once asked a question like that,” she says. “It changed his whole life.”',
  'More than 150 years ago in the city of Calcutta in India, a boy named Rabindranath Tagore lived in a big, busy house. Everyone called him Rabi. He was the youngest child in a very large family that loved music, poems and plays.',
  'But Rabi did not like school. The rooms were strict and stuffy, and children had to sit still and repeat things. He looked out the window at the sky. Why must children learn inside walls? He tried one school after another.',
  'So Rabi learned mostly at home, with teachers who came to the house. He read books, watched the rain fall on the garden and wrote his first poems when he was about eight. He loved the rain and the stars. Why did rain sound like music? He wondered about everything.',
  'Rabi grew up and wrote poems, stories and plays in his language, Bengali. He wrote songs too, more than two thousand of them, with his own tunes! People sang them at work, at festivals and at home.',
  'But he still remembered that stuffy classroom. Why not make a different kind of school? In 1901 he did! He started it in a quiet place in the countryside called Santiniketan. It began with just five children.',
  'At Rabi’s school, class was outdoors under the trees. The children sang, painted, acted in plays and learned with birds overhead. Try it now: close your eyes and count three sounds you can hear.',
  'In 1913, Rabi’s poems won the Nobel Prize in Literature. It is one of the biggest prizes in the world, and he was the first writer from Asia to win it. He used the prize money for his school.',
  'His songs traveled even further. Two countries, India and Bangladesh, each chose one of his songs as their national anthem. Millions of people stand up and sing his words!',
  '“So why is it nice under a tree?” asks {name}. Mochi smiles. “Listen. Leaves, birds, wind. Rabi thought we learn best when we feel free and calm. His school is still there, and children still have class outside. What is your next why?”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Mochi the panda likes quiet places. She sits under a big tree with {name}, munching slowly on a bamboo shoot. A breeze moves the leaves. “Why does it feel so nice under a tree?” asks {name}. Mochi thinks for a long, calm while. “A boy once asked a question like that,” she says. “It changed his whole life, and a lot of other lives too.”',
  'More than 150 years ago, in 1861, in the city of Calcutta in India, a boy named Rabindranath Tagore was born in a big, busy house. Everyone called him Rabi. He was the youngest child in a very large family, and the house was full of music, poems and plays.',
  'But Rabi did not like school. The rooms were strict and stuffy, and children had to sit still and repeat things over and over. He looked out the window at the sky and the treetops. Why must children learn inside walls? He tried one school after another, and he did not like any of them.',
  'So Rabi learned mostly at home, with teachers who came to the house. He read books and watched the rain fall on the garden. He loved the rain, and he loved the stars. The first rhyme he ever loved was about rain pattering and leaves trembling. Why did those words sound like music? When he was about eight, he began writing poems of his own.',
  'Rabi grew up and wrote poems, stories and plays in his language, Bengali. He wrote songs too, more than two thousand of them, and made up the tunes himself! There were songs for rain, for spring, for morning and for missing a friend. People sang them at festivals and at home.',
  'But he still remembered that stuffy classroom. Why not make a different kind of school? In 1901 he did! He started it in a quiet place in the countryside called Santiniketan, which means “home of peace.” It began with just five children, and one of them was his own son.',
  'At Rabi’s school, class was outdoors under the shady trees. The children sang, painted, acted in plays and learned their lessons with birds overhead. Why does that help? Try a little experiment now: close your eyes and count three different sounds you can hear.',
  'In 1913, a book of Rabi’s poems won the Nobel Prize in Literature. It is one of the biggest prizes in the world, and he was the first writer from Asia ever to win it. What did he do with the prize money? He used it for his school.',
  'His songs traveled even further than his books. Two countries, India and Bangladesh, each chose one of his songs as their national anthem. So every day, millions of people stand up and sing words that Rabi wrote.',
  '“So why is it nice under a tree?” asks {name}. Mochi smiles. “Listen. Leaves, birds, wind. Rabi thought we learn best when we feel free and calm, close to growing things. His school is still there, and it grew into a university. The youngest children still have class outside. Now, what is your next why?”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Mochi the panda likes quiet places. She sits under a big tree with {name}, munching slowly on a bamboo shoot. A breeze moves the leaves, and little spots of sunlight wobble on the grass. “Why does it feel so nice under a tree?” asks {name}. Mochi thinks for a long, calm while. “A boy once asked a question like that,” she says. “It changed his whole life, and a lot of other lives too. Shall I tell you?”',
  'More than 150 years ago, in 1861, in the city of Calcutta in India, a boy named Rabindranath Tagore was born in a big, busy house with courtyards and rooftops. Everyone called him Rabi. He was the youngest child in a very large family, and the house was full of music, poems and plays. His older brothers and sisters wrote, sang and acted, and little Rabi watched it all.',
  'But Rabi did not like school. The rooms were strict and stuffy, and children had to sit still on hard benches and repeat things over and over. He looked out the window at the sky and the treetops and wished he were there. Why must children learn inside walls? He tried one school after another, and he did not like any of them. At last he stopped going.',
  'So Rabi learned mostly at home, with teachers who came to the house. He read books and watched the rain fall on the garden pond. The first rhyme he ever loved was about rain pattering and leaves trembling. Why did those words sound like music? When he was about eight, he began writing poems of his own. At eleven he traveled with his father to the great Himalaya mountains, and his father taught him the names of the stars.',
  'Rabi grew up and wrote poems, stories and plays in his language, Bengali. He wrote songs too, more than two thousand of them, and made up the tunes himself! There were songs for rain, for spring, for morning and for missing a friend. People sang them at festivals and at home, and they still do. Later, when he was past sixty, he took up painting as well. Why not?',
  'But he still remembered that stuffy classroom. Why not make a different kind of school, where children felt free? In 1901 he did! He started it in a quiet place in the countryside called Santiniketan, which means “home of peace.” It began with just five children, and one of them was his own son. Rabi himself wrote songs and plays for the children to perform.',
  'At Rabi’s school, class was outdoors under the shady trees. The children sang, painted, acted in plays, celebrated each new season and learned their lessons with birds overhead. Why does that help? Try a little experiment now: close your eyes and count three different sounds you can hear. Did your body feel a bit calmer while you listened? That is what Rabi noticed too.',
  'In 1913, a book of Rabi’s poems called “Gitanjali,” which means “Song Offerings,” won the Nobel Prize in Literature. It is one of the biggest prizes in the world, and he was the first writer from Asia ever to win it. People everywhere wanted to meet him. And what did he do with the prize money? He used it for his school.',
  'His songs traveled even further than his books. Two countries, India and Bangladesh, each chose one of his songs as their national anthem. So every day, in schoolyards and at big sports games, millions of people stand up and sing words that Rabi wrote. Hardly any songwriter in the whole world can say that!',
  '“So why is it nice under a tree?” asks {name}. Mochi smiles. “Listen. Leaves, birds, wind. Rabi thought we learn best when we feel free and calm, close to growing things. His school is still there, and it grew into a university. The youngest children still have class outside, sitting in a circle under the trees. Now, what is your next why?”',
];

export default {
  id: 'the-school-under-the-trees',
  title: 'The School Under the Trees: The True Story of Rabindranath Tagore',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Under a shady tree, calm Mochi the panda and {name} ask why after why, and uncover the true story of Rabindranath Tagore of India: the boy who disliked stuffy classrooms, started a school outdoors, and wrote songs two countries sing.',
  lesson:
    'True facts: Rabindranath Tagore disliked strict classrooms, founded a school at Santiniketan in 1901 where classes are held under trees, wrote the songs that became the national anthems of India and Bangladesh, and won the 1913 Nobel Prize in Literature. Asking “why?” can change how things are done.',
  artStyle:
    'Calm, leafy history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Mochi is a round, quiet black-and-white panda with a bamboo shoot, sitting with the child under a big tree in the corner of each page; small question marks drift up like leaves. The history scenes show Bengal, India, from the 1860s to the early 1900s in warm ochres, deep greens, saffron and soft monsoon blues: a large Calcutta family house with courtyards and a rooftop, a strict schoolroom with benches, rain on a garden pond with a banyan tree, and the red-earth countryside of Santiniketan with children in simple cotton clothes sitting in a circle on mats under mango and sal trees. Rabi is shown as a thoughtful boy with big eyes, then as a tall man with long wavy hair, a long beard and a flowing robe. People, clothing and places are drawn accurately and respectfully.',
  scenes: [
    'Mochi the panda and the child sitting side by side under a big shady tree, spots of sunlight on the grass, a small leaf-shaped question mark floating up.',
    'A large old family house in 1860s Calcutta with courtyards and a rooftop terrace; a small boy peeking around a pillar at musicians and actors rehearsing.',
    'A strict, stuffy schoolroom with rows of benches; the small boy gazing out of the window at a treetop and a bird.',
    'The boy at home by a window, rain falling on a garden pond with a big banyan tree, a notebook and pencil in his lap.',
    'A grown man with wavy hair and a beard writing at a low desk, musical notes and Bengali-style flowing lines (not readable words) rising from the page into a spring sky.',
    'Red-earth countryside with a few simple buildings and tall trees; the man welcoming five small children with open arms.',
    'Children in simple cotton clothes sitting in a circle on mats under a big mango tree, a teacher with them, birds on the branches, one child painting.',
    'The poet, now with a long white beard and a flowing robe, holding a medal in a plain box and looking back toward the trees of his school.',
    'Two crowds of children, side by side, standing and singing with hands at their sides, musical notes joining above them into one ribbon.',
    'Mochi and the child under their tree with eyes closed, listening; faint pictures of a leaf, a bird and the wind above them; in the distance, a tiny circle of children under another tree.',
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
      ask: 'Rabi wrote poems about the things he wondered at. What would {name} write a poem about: the rain or the stars?',
      options: [
        {
          icon: '🌧️',
          label: 'The rain',
          line: '“The rain!” says {name}. Mochi nods slowly. “Rabi loved the rain too. And when he grew up...”',
        },
        {
          icon: '⭐',
          label: 'The stars',
          line: '“The stars!” says {name}. Mochi nods slowly. “Rabi loved the stars too. And when he grew up...”',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Class under a tree! Which lesson would {name} choose to have outdoors: singing or painting?',
      options: [
        {
          icon: '🎶',
          label: 'Singing',
          line: '“Singing!” says {name}. “Rabi’s children sang every day,” says Mochi. “And then came a surprise.”',
        },
        {
          icon: '🎨',
          label: 'Painting',
          line: '“Painting!” says {name}. “Rabi’s children painted every day,” says Mochi. “And then came a surprise.”',
        },
      ],
    },
  ],
  voice: 'curious-why',
  touches: ['ask-why', 'slow-down', 'talks-to-reader'],
} satisfies StarterStory;
