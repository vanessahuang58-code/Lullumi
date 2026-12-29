import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A little lantern.',
  'Dates. Soup. Yum.',
  'Glow, Noor, glow.',
  'Where is the moon?',
  'Clouds. Oh no.',
  'Up the hill.',
  'Wait, wait.',
  'Clouds move.',
  'The moon! Eid Mubarak!',
  'Shine, Noor!',
  'Cookies to share.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s a special time called Ramadan. Every night, Grandma Amina puts a little lantern in her window. Its name is Noor.',
  'The family doesn’t eat all day. When the sun goes down, they eat dates and soup together. Dates are sweet fruit. {name}, Lumi and Dream come too.',
  'Noor glows every night. She is waiting for the new moon. When it comes, a happy day called Eid begins!',
  'Tonight, everyone goes out to look for the new moon.',
  'But there are clouds all over the sky. “What if we can’t see it?” asks Noor.',
  '“Let’s go up the hill,” says {name}. {name} carries Noor.',
  'It’s quiet on the hill. They sit and wait.',
  'The wind blows softly. Slowly, slowly, the clouds move away.',
  'There it is! A thin silver moon! Everyone says, “Eid Mubarak!” That means, “Have a happy Eid!”',
  'Noor is so happy. She glows brighter than ever!',
  'Grandma gives {name} some cookies to share with friends for Eid.',
  'Noor glows in the window by the new moon. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'All through Ramadan, Grandma Amina hangs a little lantern named Noor in her window.',
  'At sunset, {name}, Lumi and Dream join the family to break the fast with dates, water and warm soup.',
  'Every night Noor glows softly. But Noor dreams of the night the new moon comes, and Eid begins.',
  'Tonight might be the night! Everyone goes outside to look for the thin new moon.',
  'But grey clouds cover the whole sky. Noor flickers, worried. “What if we can’t see it?”',
  '“Let’s climb the hill for a better look,” says {name}, and carries Noor up, gently.',
  'On the hill, it is quiet and cool. “Waiting is part of it,” says Grandma Amina softly.',
  'A soft breeze blows. Slowly, slowly, the clouds begin to drift apart.',
  'There it is! A thin silver moon, curved like a smile. “Eid Mubarak!” everyone says.',
  'Noor glows brighter than ever, warm and golden. Lanterns shine in windows all over town.',
  'At home, Grandma gives {name} a bag of date cookies to share with friends tomorrow, for Eid.',
  'Noor glows softly on the windowsill, beside the new moon. Eid Mubarak, {name}. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'All through the month of Ramadan, Grandma Amina hangs a little painted lantern in her window every evening. Its name is Noor, which means light.',
  'At sunset, {name}, Lumi the fox and Dream the bunny join Grandma Amina’s family to break the day’s fast together, with sweet dates, cool water and warm lentil soup.',
  'Every night, Noor glows softly in the window. But Noor is waiting for one special night: the night the thin new moon appears in the sky, and Eid begins.',
  'Tonight might be the night! After the meal, everyone goes outside into the cool evening air and looks up, searching the sky for the new moon.',
  'But grey clouds cover the whole sky, thick and soft like a blanket. Noor’s little flame flickers with worry. “What if we can’t see the moon tonight?”',
  '“Let’s climb the hill,” says {name}. “We’ll see more of the sky from up there.” So {name} carries Noor carefully up the path, and everyone follows.',
  'On top of the hill, it is quiet and still and cool. They sit on a blanket and wait. “Waiting is part of it,” says Grandma Amina softly. “Patience is a gift too.”',
  'Then a gentle breeze blows across the hill. Slowly, slowly, the grey clouds begin to drift apart, like curtains opening on a stage.',
  'And there it is, low in the sky: a thin, silver crescent moon, curved like a smile. “The new moon!” says Grandma Amina. “Eid Mubarak, everyone!”',
  'Noor glows brighter than ever before, warm and golden. And down in the town below, lanterns and lights begin to shine in windows, one by one.',
  'Back home, Grandma Amina gives {name} a little bag of date cookies to share tomorrow. Tomorrow there will be new clothes, visits, sweets, and gifts for people who need them.',
  'But tonight, Noor glows softly on the windowsill, right beside the little silver moon, and the whole town is calm and happy. Eid Mubarak, {name}. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'All through the holy month of Ramadan, Grandma Amina hangs a little painted lantern in her front window every evening. Its name is Noor, which means light, and it has colored glass windows like jewels.',
  'At sunset, {name}, Lumi the fox and Dream the bunny join Grandma Amina’s family to break the day’s fast together. They share sweet, sticky dates, cool water and bowls of warm lentil soup.',
  'Every night, Noor glows softly in the window, sending little colored lights across the room. But Noor is waiting for one special night: the night the thin new moon appears in the sky, and Eid begins.',
  'Tonight might be the night! After the meal, everyone goes outside into the cool evening air and looks up, searching every part of the sky for the new moon.',
  'But grey clouds cover the whole sky, thick and soft like a woolly blanket. Noor’s little flame flickers with worry. “What if we can’t see the moon tonight?” it seems to say.',
  '“Let’s climb the hill,” says {name}. “We’ll be able to see much more of the sky from up there.” So {name} carries Noor carefully up the winding path, and everyone follows behind.',
  'On top of the hill, it is quiet and still and cool. They sit together on a blanket and wait. “Waiting is part of it,” says Grandma Amina softly. “Patience is a gift too, you know.”',
  'Then a gentle breeze blows across the top of the hill. Slowly, slowly, the grey clouds begin to drift apart, like soft curtains opening on a stage.',
  'And there it is, low in the sky above the rooftops: a thin, silver crescent moon, curved like a smile. “The new moon!” says Grandma Amina happily. “Eid Mubarak, everyone!”',
  'Noor glows brighter than ever before, warm and golden, its colored windows sparkling. And down in the town below, lanterns and lights begin to shine in the windows, one by one.',
  'Back home, Grandma Amina gives {name} a little bag of date cookies to share tomorrow. Tomorrow there will be new clothes, visits to family, sweets, and gifts for people who need them most.',
  'But tonight, Noor glows softly on the windowsill, right beside the little silver moon, and the whole town feels calm and happy and peaceful. Eid Mubarak, {name}. Goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'All through the holy month of Ramadan, Grandma Amina hangs a little painted lantern in her front window every evening, just as the sun goes down. Its name is Noor, which means light, and it has colored glass windows that shine like jewels.',
  'At sunset, {name}, Lumi the fox and Dream the bunny join Grandma Amina’s family around the big table to break the day’s fast together. They share sweet, sticky dates, glasses of cool water and steaming bowls of warm lentil soup, and everyone talks at once.',
  'Every night, Noor glows softly in the window, sending little colored lights dancing across the room. But Noor is waiting, patiently, for one very special night: the night the thin new moon appears in the sky, and the joyful festival of Eid begins.',
  'Tonight might be the night! After the meal, everyone puts on their shoes and goes outside into the cool evening air. They all look up, searching every part of the darkening sky for the tiny new moon.',
  'But thick grey clouds have rolled in and cover the whole sky, soft and heavy like a woolly blanket. Noor’s little flame flickers with worry. “What if we can’t see the moon tonight?” it seems to whisper.',
  '“Let’s climb the hill,” says {name}. “We’ll be able to see much more of the sky from up there.” So {name} carries Noor carefully up the winding path, holding it steady with both hands, and everyone follows behind.',
  'On top of the hill, it is quiet and still and cool, and the town lights twinkle below. They sit close together on a blanket and wait. “Waiting is part of it,” says Grandma Amina softly. “Patience is a gift too, you know.”',
  'Then a gentle breeze blows across the top of the hill, rustling the grass. Slowly, slowly, the grey clouds begin to drift apart, like soft curtains being drawn back from a window.',
  'And there it is, low in the sky above the rooftops: a thin, delicate, silver crescent moon, curved like a smile. “The new moon!” says Grandma Amina, her eyes shining. “Ramadan is complete. Eid Mubarak, everyone!”',
  'Noor glows brighter than ever before, warm and golden, its colored windows sparkling like stars. And down in the town below, lanterns and lights begin to shine in the windows, one by one, as everyone sees the moon.',
  'Back home, Grandma Amina gives {name} a little bag of date-filled cookies to share with friends tomorrow. Tomorrow there will be new clothes, visits to family, special prayers, sweets, and gifts for people who need them most.',
  'But tonight, Noor glows softly on the windowsill, right beside the little silver moon, and the whole town feels calm and happy and peaceful, ready for tomorrow. Eid Mubarak, {name}. Goodnight.',
];

export default {
  id: 'lantern-that-waited-for-the-moon',
  title: 'The Lantern That Waited for the Moon',
  mood: 'bedtime',
  genre: 'seasons',
  blurb:
    'For Ramadan and Eid. Every evening of Ramadan, Grandma Amina’s little lantern Noor glows in the window. Noor is waiting for one special night: when the new moon appears and Eid begins.',
  lesson: 'Patience is a gift, and sharing makes celebrations shine.',
  artStyle:
    'Calm, glowing bedtime picture-book art in soft watercolor and gouache with warm lantern light: a cozy home at sunset, a little painted lantern with jewel-colored glass windows named Noor, a family table with dates, water and lentil soup, a kind grandmother in a soft headscarf, a cloudy evening sky, a quiet grassy hilltop with a blanket and twinkling town lights below, clouds drifting apart to reveal a thin silver crescent moon, lanterns glowing in windows across town, a bag of date-filled cookies. Deep indigo, warm amber, jewel teal and soft silver. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Peaceful, warm and joyful.',
  scenes: [
    'Sunset: Grandma Amina hanging a little jewel-glass lantern named Noor in her window.',
    'The family table at sunset with dates, water and lentil soup; the child, Lumi the orange fox and Dream the white bunny joining.',
    'Noor glowing in the window, casting colored lights across the room.',
    'Everyone outside in the evening air, looking up at the sky for the new moon.',
    'A sky covered in thick grey clouds; Noor’s flame flickering.',
    'The child carefully carrying Noor up a winding path; everyone following.',
    'Everyone sitting quietly on a blanket on the hilltop, town lights twinkling below.',
    'A gentle breeze; the clouds slowly drifting apart like curtains.',
    'A thin silver crescent moon low over the rooftops; everyone smiling.',
    'Noor glowing brightly; lanterns lighting up in windows across the town.',
    'Grandma Amina giving the child a little bag of date-filled cookies.',
    'Noor glowing softly on a windowsill beside the crescent moon; the child asleep.',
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
      ask: 'What should {name} help Grandma Amina with: passing round the dates, or pouring the water?',
      options: [
        {
          icon: '🌴',
          label: 'Pass the dates',
          line: '{name} carefully passes the plate of dates round the table, one to everyone.',
        },
        {
          icon: '💧',
          label: 'Pour the water',
          line: '{name} carefully pours a glass of cool water for everyone at the table.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} do when the moon appears: whisper “Eid Mubarak,” or give Grandma Amina a big hug?',
      options: [
        {
          icon: '🌙',
          label: 'Whisper “Eid Mubarak”',
          line: '“Eid Mubarak,” whispers {name}, looking up at the thin silver moon.',
        },
        {
          icon: '🤗',
          label: 'Hug Grandma',
          line: '{name} gives Grandma Amina a big hug. “Eid Mubarak, my dear,” she says.',
        },
      ],
    },
  ],
} satisfies StarterStory;
