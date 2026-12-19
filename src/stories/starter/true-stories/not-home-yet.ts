import type { PageTexts, StarterStory } from '../types';

// A true story with a question to guess on every page: Merlin the eagle, who
// likes trips to go exactly to plan, follows Ibn Battuta with the child. Is he
// going home now? Not yet!

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Merlin has a plan, {name}.',
  'A boy by the sea.',
  'Off he goes! Bye-bye!',
  'He made it! Home now? Not yet!',
  'A ship! Home now? Not yet!',
  'Snow. Mangoes. Not yet!',
  'Islands! Coconuts! Not yet!',
  'Camels! Sand! Home now? YES!',
  'Tell it. Write it down.',
  'A new plan, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Merlin the eagle has a plan, {name}: go there, come straight back.',
  'Long ago in Morocco, a boy lived by the sea.',
  'At twenty-one, Ibn Battuta set off on a long trip.',
  'He reached the holy city. Is he going home now? Not yet!',
  'He sailed on a ship. Is he going home now? Not yet!',
  'He saw snow. He ate mangoes in India. Home? Not yet!',
  'He sailed to islands with coconuts. Home? Not yet!',
  'He crossed the sand on a camel. Home now? Yes!',
  'He told his stories, and a writer wrote them down.',
  'Merlin makes a new plan with {name}: go, look, tell!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Merlin the eagle opens his Big Book of Plans. “A good trip, {name}, goes there and comes straight back.” Hmm. Not this trip!',
  'About seven hundred years ago, in Morocco, a boy named Ibn Battuta grew up beside the sea. He studied hard and dreamed of faraway places.',
  'When he was twenty-one, he set off all alone on a pilgrimage, a very special trip to the holy city of Mecca. He missed his mum and dad.',
  'It took more than a year, but he made it to Mecca! The plan was done. Is he going home now? Not yet!',
  'He made a rule: never take the same road twice. He rode to new cities and sailed down the coast of Africa. Home now? Not yet!',
  'He rolled across snowy lands in a wagon. He went to India, where he worked as a judge and tasted mangoes. Home now? Not yet!',
  'He sailed to islands full of coconuts, and on toward China. Some journeys were tricky. Home now? Not yet!',
  'At last he went home. Then off again, across the great desert on a camel! Home for good now? Yes! He had traveled for about thirty years.',
  'The ruler of Morocco said, “Tell us everything!” So Ibn Battuta talked, and a writer wrote it all down in a book.',
  'Merlin crosses out his old plan and writes a new one for {name}: “Go. Look around. Come home and tell the story.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Merlin the eagle straightens his wizard hat and opens his Big Book of Plans. “A good trip, {name}, goes there and comes straight back. No dawdling.” Hmm. Wait until Merlin hears about this trip!',
  'About seven hundred years ago, in the city of Tangier in Morocco, a boy named Ibn Battuta grew up beside the sea. Many people in his family were judges, so he studied hard. He also dreamed of faraway places.',
  'When he was twenty-one, he set off all alone on a pilgrimage, a very special trip to the holy city of Mecca. Leaving his mother and father made him sad. But off he went, along the edge of Africa.',
  'He joined other travellers for company and saw the great river Nile in Egypt. After more than a year, he reached Mecca! The plan was done. So, is he going home now? Not yet!',
  'Ibn Battuta made himself a rule: never take the same road twice, if you can help it. He rode to new cities, then sailed far down the coast of Africa. Is he going home now? Not yet!',
  'He rolled across wide, snowy lands in a wagon. He traveled on to India, where he worked as a judge for years and tasted sweet mangoes. Is he going home now? Not yet!',
  'He sailed to islands where coconuts grew everywhere, and then on toward China. Some journeys were tricky, and some of his things got lost. Is he going home now? Not yet!',
  'At last he went home to Morocco. Then off again, to Spain, and across the great Sahara desert with a line of camels! Home for good now? Yes! He had traveled for about thirty years.',
  'The ruler of Morocco said, “Tell us everything!” So Ibn Battuta told his stories from memory, and a young writer wrote them down. The book is called the Rihla, which means “the Journey.”',
  'Merlin looks at his plan for a long time. Then he crosses it out and writes a new one for {name}: “Go. Look around the next corner. Then come home and tell the story.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Merlin the eagle straightens his wizard hat and opens his Big Book of Plans. “A good trip, {name}, goes there and comes straight back. No dawdling, no detours.” Hmm. Wait until Merlin hears about this trip! On every page, guess the answer: is he going home now?',
  'About seven hundred years ago, in the city of Tangier in Morocco, a boy named Ibn Battuta grew up beside the sea, watching ships come and go. Many people in his family were judges, so he studied hard to be one too. He also dreamed of faraway places.',
  'In 1325, when he was twenty-one, he set off all alone on a pilgrimage, a very special trip to the holy city of Mecca. He wrote later that leaving his mother and father made him very sad. But off he went, along the top edge of Africa.',
  'He joined groups of travellers called caravans for company, and he saw the great river Nile in Egypt. After more than a year on the road, he reached Mecca! The plan was done. So, is he going home now? Not yet!',
  'Ibn Battuta made himself a rule: never take the same road twice, if you can help it. He rode to famous cities in Iraq and Persia. Then he sailed far down the coast of East Africa on a wooden ship. Is he going home now? Not yet!',
  'He rolled across wide, snowy grasslands in a wagon and visited the great city of Constantinople. He traveled on to India, where he worked as a judge for about eight years and tasted sweet mangoes. Is he going home now? Not yet!',
  'He sailed to the Maldives, islands where coconuts grew everywhere, and then on toward China. Some journeys were tricky. Ships went the wrong way and some of his things got lost. Is he going home now? Not yet!',
  'At last he went home to Morocco. Then off again, to Spain, and across the great Sahara desert with a long line of camels to the kingdom of Mali! Home for good now? Yes! He had traveled for about thirty years.',
  'The ruler of Morocco said, “Tell us everything!” So Ibn Battuta told his stories from memory, and a young writer named Ibn Juzayy wrote them down. The book has a very long name, so people call it the Rihla, which means “the Journey.”',
  'Merlin looks at his plan for a long time. “Thirty years,” he mutters. Then he crosses it out and writes a new one for {name}: “Go. Look around the next corner. Be kind to the people you meet. Then come home and tell the story.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Merlin the eagle straightens his wizard hat and opens his Big Book of Plans. “A good trip, {name}, goes there and comes straight back. No dawdling, no detours, and home in time for tea.” Hmm. Wait until Merlin hears about this trip! It is all true, and on every page you can guess the answer to one question: is he going home now?',
  'About seven hundred years ago, in the city of Tangier in Morocco, a boy named Ibn Battuta grew up beside the sea, watching ships come and go. Many people in his family were judges, so he studied hard to become one too. But while he learned his lessons, he also dreamed of faraway places he had only heard about.',
  'In 1325, when he was twenty-one, he set off all alone on a pilgrimage, a very special trip to the holy city of Mecca, far away in Arabia. People say he rode a donkey. He wrote later that leaving his mother and father made him very sad. But off he went, along the top edge of Africa, with the sea on one side.',
  'He joined groups of travellers called caravans for company, and he saw the great river Nile and the busy city of Cairo in Egypt. After more than a year on the road, he reached Mecca! His pilgrimage was complete, and the plan was done. So, is he going home now? Not yet! The world was too interesting.',
  'Ibn Battuta made himself a rule: never take the same road twice, if you can help it. He rode to famous cities in Iraq and Persia. Then he sailed far down the coast of East Africa on a wooden ship with a slanting sail, stopping at busy trading towns. Is he going home now? Not yet!',
  'He rolled across wide, snowy grasslands in a wagon and visited the great city of Constantinople. He traveled on to India, where he worked as a judge for about eight years and tasted sweet mangoes. He never forgot good food. He wrote that the melons in one faraway land were the best in the world! Is he going home now? Not yet!',
  'He sailed to the Maldives, islands where coconuts grew everywhere, and worked as a judge there too. Then he went on toward China. Some people wonder if he really got that far, and nobody knows for sure. Some journeys were tricky. Ships went the wrong way and some of his things got lost. Is he going home now? Not yet!',
  'At last, after twenty-four years, he went home to Morocco. Then off again, to Spain, and across the great Sahara desert with a long line of camels to the kingdom of Mali! Home for good now? Yes! He had traveled for about thirty years and about 75,000 miles, through the lands of more than forty of today’s countries.',
  'The ruler of Morocco said, “Tell us everything!” So Ibn Battuta told his stories from memory, and a young writer named Ibn Juzayy wrote them down. Maybe a few bits got muddled after so many years. The book has a very long name, so people call it the Rihla, which means “the Journey.” People still read it to learn what the world was like back then.',
  'Merlin looks at his plan for a long time. “Thirty years,” he mutters. “And never the same road twice.” Then he crosses it out and writes a new one, in very neat handwriting, for {name}: “Go. Look around the next corner. Be kind to the people you meet. Then come home and tell the story.”',
];

export default {
  id: 'not-home-yet',
  title: 'Not Home Yet! The True Story of Ibn Battuta',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Merlin the eagle thinks every trip should go there and come straight back, until {name} and Merlin follow Ibn Battuta, who set out from Morocco at twenty-one and kept travelling for about thirty years. Is he going home now? Not yet!',
  lesson:
    'True facts: Ibn Battuta left Morocco in 1325 at twenty-one for a pilgrimage to Mecca and kept travelling for about thirty years through Africa, Asia and Europe; back home he told his travels to a writer, who wrote the Rihla. Curiosity takes you far, and stories are for sharing.',
  artStyle:
    'Sunny, adventurous history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Merlin is a brown eagle in a pointy blue wizard hat with stars, carrying a huge Big Book of Plans; he and the child watch from a corner of each page, with a dotted map line growing longer and longer along the bottom. The history pages show the 1300s world of Ibn Battuta, a friendly young man (older and grey-bearded by the end) in a white turban and long travelling robe: the white harbour city of Tangier, camel caravans, the river Nile, wooden sailing ships with slanting sails, snowy grasslands with wagons, Indian palaces and mango trees, coconut islands, Sahara dunes, and a tiled Moroccan courtyard. Warm sand, sea-blue and gold colors with small starry sparkles.',
  scenes: [
    'Merlin the eagle in his wizard hat pointing a wing at a page of his Big Book of Plans that shows an arrow going there and straight back; the child looking on.',
    'The white harbour city of Tangier beside a blue sea; a boy with a book watching sailing ships come and go.',
    'Young Ibn Battuta, twenty-one, riding a small donkey out of the city gate, waving goodbye to his mother and father.',
    'A caravan of travellers arriving at the holy city of Mecca; Ibn Battuta smiling with his arms wide. A signpost points back home, but he is looking the other way.',
    'A wooden ship with a slanting sail gliding along a green coast of East Africa, Ibn Battuta at the front pointing ahead.',
    'A wagon rolling across snowy grassland on one side; on the other, Ibn Battuta in India in a judge’s robe happily eating a mango.',
    'Small islands covered in coconut palms, a ship sailing between them toward a far shore, a bundle of luggage bobbing away on a wave.',
    'A long line of camels crossing golden Sahara dunes, and at the end of the dotted map line, an older Ibn Battuta stepping through his own front gate.',
    'A tiled Moroccan courtyard: grey-bearded Ibn Battuta telling stories with big gestures while a young writer writes quickly with a reed pen, pages piling up.',
    'Merlin crossing out his old plan and writing a new one, the child helping to hold the Big Book of Plans, the whole dotted map of the journey behind them.',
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
      ask: 'He is not going home yet! Which way would {name} go next: over the land or over the sea?',
      options: [
        {
          icon: '🐪',
          label: 'Over the land',
          line: '“Over the land!” says {name}. Ibn Battuta did both. Merlin gulps.',
        },
        {
          icon: '⛵',
          label: 'Over the sea',
          line: '“Over the sea!” says {name}. Ibn Battuta did both. Merlin gulps.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Home at last, with so many stories! Which would {name} ask to hear first: the camels or the ships?',
      options: [
        {
          icon: '🐫',
          label: 'The camels',
          line: '“The camels!” says {name}. Luckily, every story was saved.',
        },
        {
          icon: '🚢',
          label: 'The ships',
          line: '“The ships!” says {name}. Luckily, every story was saved.',
        },
      ],
    },
  ],
  voice: 'repeat-predict',
  touches: ['shout-along', 'talks-to-reader', 'ask-why'],
} satisfies StarterStory;
