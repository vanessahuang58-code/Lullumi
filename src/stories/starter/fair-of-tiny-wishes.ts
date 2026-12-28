import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Tiny things! So many!',
  'Tiny cars. Tiny houses.',
  'A tiny sugar bakery.',
  'Oops! Dropped!',
  'Where? Where?',
  'Noon is coming.',
  'Oh, Wara.',
  '{name} sees ants.',
  'Follow, follow… found!',
  'Petals! A wish!',
  'Hope, hope.',
  'Lumi wants one too!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi visit Wara in Bolivia. There is a special fair here. Everything is tiny! It all fits in your hand.',
  'People buy a tiny thing to make a big wish. Do you wish for a house? Buy a tiny house! Do you wish for a car? Buy a tiny car!',
  'Wara’s mamá wishes for a bigger bakery. So Wara buys her a tiny bakery. It is made of sugar.',
  'The fair is very busy. Sellers stand at little shops called stalls. Bump! Somebody bumps into Wara. Oops! She drops the tiny bakery, and it rolls away.',
  'They look everywhere for it. But everything at the fair is tiny! It is so hard to find one tiny bakery.',
  'At noon, the big bell will ring, and people will bless all the wishes. Wara needs her bakery by then. It’s almost noon!',
  '“My tiny bakery is gone,” says Wara. She is very sad. “Now Mamá can’t have her wish.”',
  'Then {name} looks down. Little ants are walking in a line. Ants love sugar! Where are they going?',
  'They follow the ants. The ants go right to the sugar bakery! They are eating one corner. Wara picks it up just in time.',
  'Dong! It’s noon! Flower petals fall down on all the tiny things. That is how the wishes are blessed.',
  '“I hope Mamá’s bakery grows big,” says Wara.',
  'Then Lumi trots up with a tiny bag of treats. What is Lumi’s big wish? A great big bag of treats!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In La Paz, a city in Bolivia, there’s a fair called Alasitas, full of tiny, tiny things. Everything is small enough to hold in your hand!',
  'People buy tiny things for the big wishes they hope will come true: tiny houses, tiny cars, tiny books for school. There’s even a jolly little figure called Ekeko who carries tiny things for good luck.',
  'Wara’s mamá dreams of a bigger bakery. So Wara buys a tiny bakery made of sugar, with tiny loaves in the window.',
  'Then a man with a big bundle bumps past. Oops! Wara drops the tiny bakery, and it rolls away into the busy crowd.',
  'They look everywhere. But every stall is full of tiny things! Tiny cakes, tiny shops, tiny everything! Lumi sniffs a tiny tractor.',
  'At noon, all the wishes get blessed. The big church bell will ring soon, and it’s almost noon!',
  '“My tiny bakery is gone,” says Wara, her lip wobbling. “There are too many tiny things.”',
  'Then {name} notices something small. A line of little ants is marching across the stones, one by one, all in the same direction.',
  'They follow the ants under a stall. There’s the tiny sugar bakery! The ants are nibbling one corner. Wara gives them a crumb to keep.',
  'Dong! At noon, flower petals and good wishes float over all the tiny things in everyone’s hands.',
  '“I hope Mamá’s bakery grows big,” says Wara, holding her tiny wish close.',
  'Then Lumi trots up holding a tiny bag of treats and wags hopefully. Everyone laughs. “Lumi has a big wish too!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In La Paz, a city high in the mountains of Bolivia, there’s a fair every January called Alasitas. It’s full of tiny, tiny things, all small enough to hold in your hand!',
  'People buy tiny things for the big wishes they hope will come true: tiny houses, tiny cars, tiny books for school, even tiny bags of play money. There’s a jolly little figure called Ekeko, with a big smile, who carries tiny things for good luck.',
  'Wara’s mamá dreams of a bigger bakery. So Wara picks a tiny bakery made of sugar, with tiny loaves of bread in the window and a tiny door.',
  'Then a man with a big bundle on his back bumps past. Oops! Wara drops the tiny bakery, and it rolls away into the busy, bustling crowd.',
  'They look everywhere. But every stall is full of tiny things! Tiny cakes, tiny shops, tiny houses, tiny everything! Lumi sniffs a tiny tractor and sneezes.',
  'At noon, everyone’s wishes get blessed. The big church bell will ring soon. The sun is high, and it’s almost noon!',
  '“My tiny bakery is gone,” says Wara, her lip wobbling. “There are just too many tiny things to find it.”',
  'Then {name} notices something small. A line of little ants is marching across the stones, one by one, all in the very same direction.',
  'They follow the ants under a stall. There’s the tiny sugar bakery! The ants are nibbling one sweet corner. Wara breaks off a crumb for them to keep.',
  'Dong, dong! At noon, flower petals and good wishes float over all the tiny things that people are holding up in their hands.',
  '“I hope Mamá’s bakery grows big,” says Wara, holding her tiny wish close. “Big enough for everyone.”',
  'Then Lumi trots up holding a tiny bag of treats and wags very hopefully. Everyone laughs. “Lumi has a big wish too!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In La Paz, a city high in the mountains of Bolivia, there’s a fair every January called Alasitas. It’s full of tiny, tiny things, all small enough to hold in the palm of your hand!',
  'People buy tiny things for the big wishes they hope will come true: tiny houses, tiny cars, tiny books for school, even tiny bags of play money. There’s a jolly little figure called Ekeko, with a big smile and a hat, who carries tiny things for good luck.',
  'Wara’s mamá dreams of a bigger bakery, with room for more ovens and more customers. So Wara picks a tiny bakery made of sugar, with tiny loaves of bread in the window and a tiny green door.',
  'Then a man with a big bundle on his back bumps past. Oops! Wara drops the tiny bakery, and it rolls away, bouncing between feet, into the busy, bustling crowd.',
  'They look everywhere. But every stall is full of tiny things! Tiny cakes, tiny shops, tiny houses, tiny buses, tiny everything! Lumi sniffs a tiny tractor and sneezes so hard it rolls away.',
  'At noon, everyone’s wishes get blessed. The big church bell will ring soon. The sun is high in the blue mountain sky, and it’s almost noon!',
  '“My tiny bakery is gone,” says Wara, her lip wobbling. “There are just too many tiny things to ever find it.”',
  'Then {name} notices something small. A line of little ants is marching across the stones, one by one, all in the very same direction, as if they know where something sweet is.',
  'They follow the ants under a stall. There’s the tiny sugar bakery! The ants are nibbling one sweet corner. Wara laughs and breaks off a crumb for them to keep.',
  'Dong, dong, dong! At noon, flower petals and good wishes float over all the tiny things that people are holding up in their hands.',
  '“I hope Mamá’s bakery grows big,” says Wara, holding her tiny wish close to her heart. “Big enough for everyone in our street.”',
  'Then Lumi trots up holding a tiny bag of treats and wags very, very hopefully. Everyone laughs. “Lumi has a big wish too!”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In La Paz, a city high in the mountains of Bolivia, there’s a fair every January called Alasitas, which means “buy from me.” It’s full of tiny, tiny things, all small enough to hold in the palm of your hand!',
  'People buy tiny things for the big wishes they hope will come true: tiny houses, tiny cars, tiny books for school, even tiny bags of play money. There’s a jolly little figure called Ekeko, with a big smile and a woolly hat, who carries tiny things for good luck and plenty.',
  'Wara’s mamá dreams of a bigger bakery, with room for more ovens and more customers. So Wara picks a tiny bakery made of sugar, with tiny loaves of bread in the window and a tiny green door that really opens.',
  'Then a man with a big bundle on his back hurries past and bumps her elbow. Oops! Wara drops the tiny bakery, and it rolls away, bouncing between feet, into the busy, bustling crowd.',
  'They look everywhere, under tables and behind baskets. But every stall is full of tiny things! Tiny cakes, tiny shops, tiny houses, tiny buses, tiny everything! Lumi sniffs a tiny tractor and sneezes so hard it rolls away.',
  'At noon, everyone’s wishes get blessed for the year ahead. The big church bell will ring soon. The sun is high in the bright blue mountain sky, and it’s almost noon!',
  '“My tiny bakery is gone,” says Wara, her lip wobbling. “There are just too many tiny things in the whole fair to ever find it.”',
  'Then {name} notices something small. A line of little ants is marching across the stones, one by one, all in the very same direction, as if they know exactly where something sweet is waiting.',
  'They follow the ants under a stall piled with tiny buses. There’s the tiny sugar bakery! The ants are nibbling one sweet corner. Wara laughs and breaks off a crumb for them to keep. “You found it first,” she says.',
  'Dong, dong, dong! At noon, flower petals and good wishes float over all the tiny things that people are holding up in their hands, and the whole street smells of flowers.',
  '“I hope Mamá’s bakery grows big,” says Wara, holding her tiny wish close to her heart. “Big enough for everyone in our street to come in.”',
  'Then Lumi trots up proudly holding a tiny bag of treats and wags very, very hopefully. Everyone laughs. “Lumi has a big wish too!” says Wara.',
];

export default {
  id: 'fair-of-tiny-wishes',
  title: 'The Fair of Tiny Wishes',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'At the Alasitas fair in Bolivia, people buy tiny things for their big wishes. Wara picks a tiny sugar bakery for her mamá, then drops it in a crowd full of tiny things.',
  lesson: 'Looking closely at small things can lead you to what you’re looking for.',
  artStyle:
    'Bright, detailed Andean-inspired picture-book art with warm gouache and tiny details: a sunny street fair in La Paz, Bolivia, high in the mountains under a deep blue sky, stalls piled with tiny miniature houses, cars, buses, books, cakes and shops, a jolly smiling Ekeko figure in a woolly hat, people in colorful shawls and hats, a girl holding a tiny sugar bakery with a green door, a line of little ants on the stones, flower petals floating at noon. Joyful, busy and gentle, nothing scary. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'A busy mountain-city fair full of tiny things.',
    'Stalls of tiny houses, cars and books; a smiling Ekeko figure.',
    'Wara holding a tiny sugar bakery.',
    'The tiny bakery rolling away into the crowd.',
    'Stalls of tiny everything; Lumi sneezing at a tiny tractor.',
    'The church tower and a high noon sun.',
    'Wara with a wobbling lip.',
    'A line of ants marching across the stones.',
    'The tiny bakery found under a stall with the ants.',
    'Flower petals floating over tiny things held up high.',
    'Wara holding her tiny wish close.',
    'Lumi wagging with a tiny bag of treats.',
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
      ask: 'Which tiny thing should {name} look at first: a tiny train, or a tiny library full of books?',
      options: [
        {
          icon: '🚂',
          label: 'A tiny train',
          line: '{name} holds a tiny train with tiny wheels that really spin.',
        },
        {
          icon: '📚',
          label: 'A tiny library',
          line: '{name} peeks into a tiny library with books smaller than a fingernail.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Where should {name} look next: on top of the stalls, or ask the sellers?',
      options: [
        {
          icon: '👀',
          label: 'On top',
          line: '{name} looks on top of every stall. Tiny things everywhere, but no bakery.',
        },
        {
          icon: '🗣️',
          label: 'Ask the sellers',
          line: '{name} asks the sellers. They smile, but no one has seen it.',
        },
      ],
    },
  ],
} satisfies StarterStory;
