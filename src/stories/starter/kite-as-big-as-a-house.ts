import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Kites! So big!',
  'Paper and glue.',
  'Ana’s little kite.',
  'Up… flop!',
  'Up… flop! Flop!',
  'Wind is strong.',
  'Oh, Ana.',
  '{name} sees no tail.',
  'A long tail! Up!',
  'So high! Hello, sky!',
  'Hello, Grandpa.',
  'Lumi, all paper!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi visit Ana in Guatemala. On this day, people make kites as big as houses! They fly kites to remember people who have died.',
  'The kites are made of wood and lots of bright paper. Ana’s family is making a big one with a sun on it.',
  'Ana makes a little kite too. She misses her grandpa. “My kite will go up in the sky and say hello to him,” she says.',
  'Ana runs with her kite. Up it goes! Then flop! It falls down.',
  'She tries again. It spins round and round. Flop! It falls down again.',
  'The wind is blowing. All the other kites are up in the sky!',
  '“My kite won’t fly,” says Ana. “Grandpa won’t get my hello.” She is sad.',
  '{name} looks up at the other kites. They all have long tails. But Ana’s kite has no tail!',
  '“A tail keeps it from spinning!” says {name}. They make a long tail out of paper. Ana runs. Up goes the kite!',
  'It doesn’t spin now. It flies high up over the hill.',
  '“Hello, Grandpa,” whispers Ana. She feels warm inside.',
  'Then the wind blows bits of paper all over Lumi. Now Lumi looks like a kite too!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In a town in Guatemala, on the first day of November, people make kites as big as houses! They’re called barriletes, and they’re a way to remember loved ones.',
  'The giant kites are made of thousands of pieces of bright tissue paper glued onto bamboo. Ana’s family helps make one with a big sun in the middle.',
  'Ana makes her own little kite to fly. Some people say kites carry messages up to the people we miss. Ana wants to say hello to Grandpa.',
  'Ana runs with her kite. Up it goes… then flop! It tips over and falls down.',
  'She tries again. Up… spin, spin, flop! Lumi tries to catch it and gets tangled in the string.',
  'The wind is strong, and the sky is full of colorful kites. Only Ana’s is on the ground.',
  '“My kite won’t fly,” says Ana sadly. “Grandpa won’t get my hello.”',
  'Then {name} notices something small. The flying kites all have long, wiggly tails. Ana’s little kite has no tail at all!',
  'A tail keeps a kite from spinning! They tie paper scraps from the giant kite into a long tail. Ana runs once more, and up goes the kite!',
  'The little kite flies high over the hill, its tail dancing in the wind, right next to all the others.',
  '“Hello, Grandpa,” Ana whispers to the sky, smiling. Remembering makes her feel warm inside.',
  'Then a gust blows the leftover paper scraps everywhere. Lumi is covered from ears to tail, like a little fox-shaped kite!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In a town in Guatemala, on the first day of November, people make kites as big as houses! They’re called barriletes gigantes, giant kites, and they’re a colorful way to remember the people we love.',
  'The giant kites are made of thousands of pieces of bright tissue paper, glued one by one onto frames of bamboo. Ana’s family has worked for weeks on one with a big golden sun in the middle.',
  'Ana makes her own little kite to fly on the hill. In her town, some people say flying kites sends messages up to the people we miss. Ana wants to send a hello to Grandpa.',
  'Ana holds the string and runs as fast as she can. Up goes the little kite… then flop! It tips over and falls flat on the grass.',
  'She tries again. Up… spin, spin, spin… flop! Lumi leaps to catch it and gets tangled in the string, rolling round and round like a ball of yarn.',
  'The wind is strong, and the sky is full of colorful kites, dipping and swooping. Only Ana’s little kite is lying on the ground.',
  '“My kite won’t fly,” says Ana sadly, holding the crumpled paper. “Grandpa won’t get my hello.”',
  'Then {name} notices something small. The kites flying in the sky all have long, wiggly tails. But Ana’s little kite has no tail at all!',
  'They tie leftover paper scraps from the giant kite into a long, bright tail. Ana runs once more, and up goes the little kite, steady and straight!',
  'The little kite flies high over the hill, its rainbow tail dancing in the wind, right next to all the other kites. The giant sun kite watches from below.',
  '“Hello, Grandpa,” Ana whispers to the sky with a big smile. Remembering him makes her feel warm inside, like sunshine.',
  'Then a gust of wind blows the leftover paper scraps everywhere. Lumi is covered from ears to tail in bright tissue paper, like a little fox-shaped kite! Everyone laughs.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In a town in Guatemala, on the first day of November, people make kites as big as houses! They’re called barriletes gigantes, giant kites, and they’re a colorful way to remember the people we love who aren’t with us anymore.',
  'The giant kites are made of thousands of pieces of bright tissue paper, glued one by one onto frames of bamboo, making flowers, birds and patterns. Ana’s family has worked for weeks on one with a big golden sun in the middle.',
  'Ana makes her own little kite to fly on the hill. In her town, some people say flying kites sends messages up to the people we miss. Ana wants to send a hello to Grandpa, who taught her to whistle.',
  'Ana holds the string tight and runs as fast as she can. Up goes the little kite… then flop! It tips over, nose first, and falls flat on the grass.',
  'She tries again. Up… spin, spin, spin… flop! Lumi leaps to catch it and gets tangled in the string, rolling round and round down the hill like a ball of yarn.',
  'The wind is strong, and the sky is full of colorful kites, dipping and swooping like birds. The giant kites stand tall along the edge of the field. Only Ana’s little kite is lying on the ground.',
  '“My kite won’t fly,” says Ana sadly, holding the crumpled paper. “Grandpa won’t get my hello.”',
  'Then {name} notices something small. The kites flying in the sky all have long, wiggly tails, swishing behind them. But Ana’s little kite has no tail at all!',
  'They tie leftover paper scraps from the giant kite into a long, bright tail. A tail keeps a kite steady, so it doesn’t spin. Ana runs once more, and up goes the little kite, steady and straight!',
  'The little kite flies high over the hill, its rainbow tail dancing in the wind, right next to all the other kites. Down below, the giant sun kite seems to smile.',
  '“Hello, Grandpa,” Ana whispers to the sky with a big smile, and she whistles his favorite tune. Remembering him makes her feel warm inside, like sunshine.',
  'Then a gust of wind blows the leftover paper scraps everywhere. Lumi is covered from ears to tail in bright tissue paper, like a little fox-shaped kite! Everyone laughs, and Ana says, “Now you need a tail too!”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In the town of Santiago Sacatepéquez in Guatemala, on the first day of November, people make kites as big as houses! They’re called barriletes gigantes, giant kites, and they’re a colorful way to remember the people we love who aren’t with us anymore.',
  'The giant kites are made of thousands of pieces of bright tissue paper, glued one by one onto frames of bamboo, making flowers, birds and patterns that tell stories. Ana’s family has worked for weeks on one with a big golden sun in the middle.',
  'Ana makes her own little kite to fly on the hill. In her town, some people say flying kites sends messages up to the people we miss. Ana wants to send a hello to Grandpa, who taught her to whistle and to fold paper birds.',
  'Ana holds the string tight and runs as fast as she can across the grass. Up goes the little kite… then flop! It tips over, nose first, and falls flat on the ground.',
  'She tries again, running even faster. Up… spin, spin, spin… flop! Lumi leaps to catch it, gets tangled in the string and rolls round and round down the hill like a ball of yarn.',
  'The wind is strong, and the sky is full of colorful kites, dipping and swooping like birds. The giant kites stand tall along the edge of the field like painted windows. Only Ana’s little kite is lying on the ground.',
  '“My kite won’t fly,” says Ana sadly, holding the crumpled paper and the tangled string. “Grandpa won’t get my hello.”',
  'Then {name} notices something small. The kites flying in the sky all have long, wiggly tails, swishing behind them like ribbons. But Ana’s little kite has no tail at all!',
  'They tie leftover paper scraps from the giant kite into a long, bright tail. A tail adds a little weight at the bottom and keeps a kite steady, so it doesn’t spin. Ana runs once more, and up goes the little kite, steady and straight!',
  'The little kite flies high over the hill, its rainbow tail dancing in the wind, right next to all the other kites. Down below, the giant golden sun kite seems to smile up at it.',
  '“Hello, Grandpa,” Ana whispers to the sky with a big smile, and she whistles his favorite tune. Remembering him makes her feel warm inside, like sunshine on her face.',
  'Then a gust of wind blows the leftover paper scraps everywhere. Lumi is covered from ears to tail in bright tissue paper, like a little fox-shaped kite! Everyone laughs, and Ana giggles, “Now you need a tail too, Lumi!”',
];

export default {
  id: 'kite-as-big-as-a-house',
  title: 'The Kite as Big as a House',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'In Guatemala, Ana’s town builds giant kites to remember loved ones. Ana wants to fly her own little kite to say hello to Grandpa, but it keeps flopping down.',
  lesson:
    'Remembering the people we love keeps them close, and a small fix can make a big difference.',
  artStyle:
    'Bright, joyful Guatemalan-inspired picture-book art with crisp cut-paper textures: a green hillside field in the highlands of Guatemala with volcanoes in the distance, giant round kites of colorful tissue paper on bamboo frames standing tall like painted windows with suns, flowers and birds, a sky full of small kites with long rainbow tails, families in colorful woven clothing, a girl with a small paper kite, tissue paper scraps swirling in the wind. Cheerful, warm and gentle, nothing scary. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Giant round tissue-paper kites standing tall in a hillside field.',
    'Ana’s family gluing tissue paper onto a giant sun kite.',
    'Ana holding her own little paper kite.',
    'Ana’s kite tipping over and falling flat.',
    'Lumi tangled in kite string, rolling down the hill.',
    'A sky full of kites; Ana’s kite on the ground.',
    'Ana holding the crumpled kite.',
    'Flying kites with long wiggly tails.',
    'Tying a bright paper tail; the kite rising straight.',
    'Ana’s kite flying high beside the others.',
    'Ana whispering hello to the sky.',
    'Lumi covered in tissue paper scraps like a kite.',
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
      ask: 'What should {name} glue onto the giant kite: a bright red flower, or a little blue bird?',
      options: [
        {
          icon: '🌺',
          label: 'A red flower',
          line: '{name} glues on a bright red flower, right next to the golden sun.',
        },
        {
          icon: '🐦',
          label: 'A blue bird',
          line: '{name} glues on a little blue bird, flying beside the golden sun.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help Ana: run faster with the kite, or wait for a bigger wind?',
      options: [
        {
          icon: '🏃',
          label: 'Run faster',
          line: '{name} runs with Ana, super fast. The kite rises, wobbles and flops again.',
        },
        {
          icon: '🌬️',
          label: 'Wait for wind',
          line: '{name} waits for a big gust. Whoosh! The kite spins and flops again.',
        },
      ],
    },
  ],
} satisfies StarterStory;
