import type { PageTexts, StarterStory } from '../types';

// A true story told by Nori the narwhal, who looks different from every other
// sea friend and loves to sing to the waves: how Liliʻuokalani, the last
// queen of Hawaii, wrote more than 150 songs, including "Aloha ʻOe," and
// never stopped caring for her people.
//
// Facts checked against: ʻIolani Palace, "Queen Liliʻuokalani"
// (https://www.iolanipalace.org); Liliʻuokalani Trust, "Our Queen"
// (https://onipaa.org); Britannica, "Liliuokalani"
// (https://www.britannica.com/biography/Liliuokalani); Library of Congress,
// "Aloha ʻOe" sheet music. The 1893 overthrow is named gently, with no
// details.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Nori. La la la!',
  'Islands! A baby girl!',
  'Music! Strum, strum!',
  'A song! Aloha!',
  'A big ship! London!',
  'Queen! Bright lights!',
  'So sad. Be calm.',
  'Sing! Write!',
  'Help the children!',
  'Aloha, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Nori. I look different from other sea friends. And I love to sing!',
  'Long ago, on the islands of Hawaii, a girl named Liliʻuokalani was born.',
  'She loved music. She played the piano, the guitar and the ukulele!',
  'She wrote more than 150 songs. Her most famous is “Aloha ʻOe.”',
  'She sailed all the way to London to meet another queen!',
  'Then she became queen of Hawaii. Her palace had electric lights!',
  'Later, other people took over her kingdom. She was sad, but she stayed calm.',
  'She kept writing songs and stories about Hawaii.',
  'She gave her land to help Hawaiian children. It still helps today!',
  'Aloha means hello, goodbye and love. Aloha, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Nori the narwhal. I have a long, swirly tooth, so I look different from all my sea friends. But I sing to the waves every day!',
  'About 185 years ago, on the islands of Hawaii, a baby girl named Liliʻuokalani was born. Say it with me: lee-LEE-oo-oh-kah-LAH-nee!',
  'Liliʻuokalani loved music more than anything. She played the piano, the guitar, the organ and the ukulele, and she sang in a choir.',
  'She wrote more than 150 songs! Her most famous is “Aloha ʻOe,” which means “farewell to you.” People in Hawaii still sing it today.',
  'Once, she sailed all the way across the world to London, to a big party for Queen Victoria of England!',
  'In 1891, Liliʻuokalani became queen of Hawaii. Her palace, ʻIolani Palace, had electric lights even before the White House did!',
  'She loved her people. But later, other people took over her kingdom. It was a very sad time. The queen asked everyone to stay peaceful.',
  'She kept writing music, and she turned an old Hawaiian song about how the world began into English, so everyone could know it.',
  'She gave her land to help Hawaiian children who needed care. It still helps children today!',
  'In Hawaii, aloha means hello, goodbye and love, all in one. Let’s sing her song together, {name}. Aloha!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Nori the narwhal. I have a long, swirly tooth sticking out of my head, so I look different from all my sea friends. Some fish stare. But I sing to the waves every day, and this true story is about a queen who loved to sing too.',
  'About 185 years ago, on the green islands of Hawaii in the middle of the Pacific Ocean, a baby girl named Liliʻuokalani was born. Say it with me: lee-LEE-oo-oh-kah-LAH-nee!',
  'Liliʻuokalani loved music more than anything. She played the piano, the guitar, the organ and the ukulele, she sang in a choir, and she wrote music down on paper so others could play it.',
  'She wrote more than 150 songs! Her most famous is “Aloha ʻOe,” which means “farewell to you.” It’s a gentle goodbye song, and people in Hawaii still sing it at special times.',
  'In 1887, she sailed all the way across the world to London, to the big celebration for Queen Victoria of England, who had been queen for fifty years.',
  'In 1891, Liliʻuokalani became queen of Hawaii, the first woman to rule Hawaii as queen in her own right. Her home, ʻIolani Palace, had electric lights even before the White House did!',
  'She loved her people and wanted Hawaii to stay Hawaiian. But in 1893, other people took over her kingdom. It was a very sad time. The queen asked everyone to stay peaceful, so no one would get hurt.',
  'She never stopped making music. She also translated a very old Hawaiian chant about how the world began into English, so people everywhere could learn it.',
  'She gave her land and money to help Hawaiian children who needed care. Her gift still helps thousands of children in Hawaii today!',
  'In Hawaii, aloha means hello, goodbye and love, all in one word. So let’s sing her song together, {name}, me and you and the waves. Aloha!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Nori the narwhal. I have a long, swirly tooth sticking straight out of my head, so I look different from all my sea friends. Some fish stare, and some ask if I’m a unicorn. But I sing to the waves every day, and this true story is about a queen who loved to sing too.',
  'About 185 years ago, on the green islands of Hawaii, in the middle of the great Pacific Ocean, a baby girl named Liliʻuokalani was born into a family of Hawaiian chiefs. Say it with me: lee-LEE-oo-oh-kah-LAH-nee!',
  'Liliʻuokalani loved music more than anything. At school she learned to read and write music. She played the piano, the guitar, the organ and the ukulele, she sang in a church choir, and she was always humming something new.',
  'She wrote more than 150 songs! Her most famous is “Aloha ʻOe,” which means “farewell to you.” It’s a gentle goodbye song about two people parting, and people in Hawaii still sing it at special times, often with everyone holding hands.',
  'In 1887, she sailed all the way across the world to London, to the big Golden Jubilee celebration for Queen Victoria of England, who had been queen for fifty whole years. She met kings and queens from all over the world.',
  'In 1891, Liliʻuokalani became queen of Hawaii, the first woman to rule Hawaii as queen in her own right. Her home, ʻIolani Palace in Honolulu, had electric lights and telephones even before the White House did!',
  'She loved her people and wanted Hawaii to stay Hawaiian. But in 1893, a group of powerful people, with help from American soldiers, took over her kingdom. It was a very sad time. The queen asked everyone to stay peaceful, so no one would get hurt.',
  'She never stopped making music. She also carefully translated the Kumulipo, a very old Hawaiian chant about how the world began, into English, so people everywhere could learn about Hawaiian ways.',
  'She left her land and money to help Hawaiian children who needed care. Her gift still helps thousands of children in Hawaii today, more than a hundred years later!',
  'In Hawaii, aloha means hello, goodbye and love, all in one little word. So let’s sing her song together, {name}: you, me and all the waves. Different voices sound best together anyway. Aloha!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Nori the narwhal. I have a long, swirly tooth sticking straight out of my head, so I look different from every other friend in the sea. Some fish stare, some ask if I’m a unicorn, and one crab asked if I was lost. But I sing to the waves every single day, and this true story is about a queen who loved to sing too.',
  'About 185 years ago, on the green, volcanic islands of Hawaii, in the middle of the great Pacific Ocean, a baby girl named Liliʻuokalani was born into a family of Hawaiian chiefs. Say it with me: lee-LEE-oo-oh-kah-LAH-nee! It’s a beautiful mouthful.',
  'Liliʻuokalani loved music more than anything. At school she learned to read and write music, which was rare in Hawaii then. She played the piano, the guitar, the organ and the ukulele, she sang in a church choir, and she was always humming a new tune under her breath.',
  'She wrote more than 150 songs, in Hawaiian and in English! Her most famous is “Aloha ʻOe,” which means “farewell to you.” It’s a gentle goodbye song about two people parting, and people in Hawaii still sing it at special times, often with everyone holding hands and swaying.',
  'In 1887, she sailed all the way across the world to London, to the grand Golden Jubilee celebration for Queen Victoria of England, who had been queen for fifty whole years. Liliʻuokalani met kings, queens and princes from all over the world, and she sang for some of them too.',
  'In 1891, Liliʻuokalani became queen of Hawaii, the first woman to rule the Hawaiian Kingdom as queen in her own right. Her home, ʻIolani Palace in Honolulu, had electric lights and telephones even before the White House in America did!',
  'She loved her people and wanted Hawaii to stay Hawaiian, with Hawaiians making their own choices. But in 1893, a group of powerful businessmen, with help from American soldiers, took over her kingdom. It was a very sad and unfair time. The queen asked everyone to stay peaceful, so that no one would get hurt.',
  'She never stopped making music, even in hard times. She also carefully translated the Kumulipo, a very old Hawaiian chant of more than 2,000 lines about how the world began, into English, so that people everywhere could learn about Hawaiian ways.',
  'She left her land and money to help Hawaiian children who needed care. Her gift, the Queen Liliʻuokalani Trust, still helps thousands of children in Hawaii today, more than a hundred years later. A queen’s song can keep playing for a very long time.',
  'In Hawaii, aloha means hello, goodbye and love, all in one little word. So let’s sing her song together, {name}: you, me and all the waves. I may look different, but different voices sound best together anyway. Aloha!',
];

export default {
  id: 'queen-liliuokalani-and-her-songs',
  title: 'Queen Liliʻuokalani and Her Songs',
  mood: 'daytime',
  genre: 'trueLeaders',
  blurb:
    'Nori the narwhal, who looks different from every sea friend and sings to the waves, tells the true story of Liliʻuokalani, the last queen of Hawaii, who wrote more than 150 songs, including “Aloha ʻOe,” and still helps Hawaiian children today. {name} picks an instrument and sings along.',
  lesson:
    'True facts: Liliʻuokalani (1838-1917) was a musician who wrote over 150 songs including “Aloha ʻOe,” visited Queen Victoria’s jubilee in 1887, became Hawaii’s queen in 1891 (her palace had electric lights before the White House), lost her kingdom in 1893 but urged peace, translated the Kumulipo, and left a trust that still helps Hawaiian children. Music and kindness outlast hard times.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a Hawaiian palette: ocean turquoise, hibiscus red, plumeria yellow, deep leaf green and volcanic black sand, with flower-lei borders. Nori is a soft speckled grey narwhal with a long spiral tooth that glows faintly when she sings; she narrates from the waves at the edge of each page, music notes bubbling up. The history pages show Hawaii about 185 to 110 years ago: green volcanic islands and surf, young Liliʻuokalani at a piano and with a ukulele, a choir, sheet music with “Aloha ʻOe” written at the top, a steamship to London and a grand jubilee hall, Queen Liliʻuokalani in an elegant dress with a feather lei and a calm, kind face, ʻIolani Palace glowing with electric lights at night, the queen writing at a desk, and Hawaiian children playing on green land. The 1893 takeover is shown only as the queen standing calmly at a window, with no soldiers.',
  scenes: [
    'Nori the narwhal in turquoise waves, spiral tooth glowing, singing with music notes bubbling up; the child on the shore singing along.',
    'Green volcanic islands of Hawaii with surf and palm trees long ago; a family of Hawaiian chiefs holding a baby girl.',
    'Young Liliʻuokalani at a piano, a ukulele and a guitar beside her, music notes dancing around the room.',
    'Liliʻuokalani writing “Aloha ʻOe” on sheet music by a window, flowers on the desk; people holding hands and singing in a circle outside.',
    'A big steamship crossing the ocean, then a grand hall in London with flags, where Liliʻuokalani curtsies to an old queen.',
    'ʻIolani Palace at night, glowing with electric lights; Queen Liliʻuokalani in an elegant dress and feather lei on the steps.',
    'Queen Liliʻuokalani standing calmly at a palace window at dusk, hand on her heart, a soft rain falling; peaceful people below holding candles.',
    'The queen at a desk writing music and translating an old chant, papers covered in Hawaiian words, a lamp glowing.',
    'Hawaiian children playing on green land by the sea under a rainbow, a gentle portrait of the queen smiling in the clouds.',
    'Nori and the child on a beach at sunset, the child playing a ukulele, Nori singing, the whole ocean swaying along.',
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
      ask: 'The queen played lots of music. Which instrument should {name} play: the ukulele, or the piano?',
      options: [
        {
          icon: '🪕',
          label: 'The ukulele',
          line: '{name} strums the little ukulele. Plink, plink, plink!',
        },
        {
          icon: '🎹',
          label: 'The piano',
          line: '{name} plays the piano. Plink, plonk, plink!',
        },
      ],
    },
    {
      afterPage: 4,
      ask: '“Aloha ʻOe” is a goodbye song. How should {name} sing it: softly and slowly, or with everyone holding hands?',
      options: [
        {
          icon: '🎶',
          label: 'Softly and slowly',
          line: '{name} sings it softly and slowly, like a wave rolling in.',
        },
        {
          icon: '🤝',
          label: 'Holding hands',
          line: '{name} holds hands with everyone, and everyone sways and sings together.',
        },
      ],
    },
  ],
  voice: 'sing-along',
  touches: ['talks-to-reader', 'dance-break', 'you-can-be'],
} satisfies StarterStory;
