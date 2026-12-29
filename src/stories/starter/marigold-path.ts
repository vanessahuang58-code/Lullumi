import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Flowers! Music!',
  'Photos and candles.',
  'An orange path.',
  'Whoosh! Wind!',
  'Whoosh again!',
  'Candles soon.',
  'Oh, Sofía.',
  '{name} sees wet stones.',
  'Splash! Stick!',
  'Glow, glow.',
  'Warm hearts.',
  'Achoo! Still there!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi are in Mexico with Sofía. Today is a special day. Families remember people they love who have died. There is music and good food!',
  'Sofía’s family fills a table with photos, candles and flowers. The table is called an ofrenda. Sofía puts up a photo of her great-grandma Rosa, who loved to dance.',
  'Next, they make a path of orange flower petals from the gate to the table. The bright path is there to show Great-Grandma Rosa the way home.',
  'Whoosh! The wind blows the petals away!',
  'They put the petals back. Whoosh! The wind blows again. Now there are petals in their hair!',
  'Soon it will be dark, and it will be time to light the candles. But the path isn’t done!',
  '“The path is gone,” says Sofía softly. “How will it show the way?”',
  'Then {name} sees something. Some petals are on wet stones. The wind blows, but those petals don’t move! The water makes them stick.',
  'So they sprinkle water on the path and put the petals down again. The wind blows, but the wet petals stay!',
  'Now it is dark. The candles glow, and everyone tells happy stories about Great-Grandma Rosa.',
  'Sofía feels warm inside. It feels like Great-Grandma Rosa is close, because they are all thinking about her.',
  'Then Lumi smells the flowers. Achoo! It’s a big sneeze, but the petals stay put!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Mexico, it’s Día de los Muertos, a day to remember people we love who aren’t with us anymore. It isn’t sad. It’s full of music, flowers and food!',
  'Sofía’s family builds an ofrenda, a table full of photos, candles and favorite things. Sofía puts up a photo of her great-grandma Rosa, who loved to dance.',
  'The last job is a path of orange marigold petals from the gate to the table. “The bright color shows the way home,” says Sofía.',
  'They lay the petals carefully, all the way along. Then… whoosh! The wind blows them away!',
  'They try again. Whoosh! Petals fly into their hair and onto the dog. Lumi chases them round the yard.',
  'They try one more time. Whoosh! The sun is going down, and soon it will be time to light the candles.',
  '“The path is gone,” says Sofía softly. “How will it show the way?”',
  'Then {name} notices something. By the watering can, the stones are wet, and the petals there haven’t moved at all!',
  'They sprinkle water along the path and lay the petals again. The wet petals stick! The path stays bright and orange.',
  'At night, the candles glow. Everyone tells happy stories about Great-Grandma Rosa and eats sweet bread and hot chocolate.',
  'Sofía feels warm inside, as if Great-Grandma Rosa is close by. “Remembering keeps people in our hearts,” says Mamá.',
  'Then Lumi sniffs the marigolds. Achoo! But this time, the petals stay put. Everyone laughs. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Mexico, early in November, it’s Día de los Muertos, the Day of the Dead. It’s a time to remember the people we love who aren’t with us anymore. It isn’t a sad day. It’s full of music, flowers and food!',
  'Sofía’s family builds an ofrenda, a table full of photos, candles, colorful cut-paper flags and favorite things. Sofía places a photo of her great-grandma Rosa, who loved hot chocolate and dancing.',
  'The very last job is a path of bright orange marigold petals, from the garden gate all the way to the ofrenda. “Our family says the bright color and sweet smell show loved ones the way home,” says Sofía.',
  'They lay the petals carefully, one handful at a time, all the way along. It looks beautiful. Then… whoosh! A gust of wind blows them all away!',
  'They try again. Whoosh! Petals fly into their hair, onto Grandpa’s hat and all over the dog. Lumi chases them round and round the yard.',
  'They try one more time. Whoosh! The sun is going down, the sky is turning pink, and soon it will be time to light the candles.',
  '“The path is gone again,” says Sofía softly, holding her empty basket. “How will it show the way?”',
  'Then {name} notices something small. Over by the watering can, the stones are still wet, and the petals that landed there haven’t moved at all!',
  'So they sprinkle water all along the path and lay the petals again. The wet petals stick tight! Now the path stays bright and orange, even in the wind.',
  'At night, the candles glow on the ofrenda. Everyone tells happy stories about Great-Grandma Rosa, and they eat sweet pan de muerto and sip hot chocolate, just how she liked it.',
  'Sofía feels warm inside, as if Great-Grandma Rosa is close by. “When we remember people,” says Mamá, “we keep them in our hearts.”',
  'Then Lumi sniffs the marigolds very closely. Achoo! But this time, the wet petals stay put. Everyone laughs softly. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Mexico, on the first days of November, it’s Día de los Muertos, the Day of the Dead. It’s a time to remember the people we love who aren’t with us anymore. It isn’t a sad day. It’s full of music, flowers, stories and food!',
  'Sofía’s family builds an ofrenda, a special table full of photos, candles, colorful cut-paper flags called papel picado and favorite things. Sofía places a photo of her great-grandma Rosa, who loved hot chocolate and dancing to the radio.',
  'The very last job is a path of bright orange marigold petals, from the garden gate all the way to the ofrenda. “In our family, we say the bright color and sweet smell show our loved ones the way home,” says Sofía.',
  'They lay the petals carefully, one handful at a time, all the way along the stone path. It looks like a river of sunshine. Then… whoosh! A gust of wind blows them all away!',
  'They try again. Whoosh! Petals fly into their hair, onto Grandpa’s straw hat and all over the sleepy dog. Lumi chases them round and round the yard, snapping at the air.',
  'They try one more time, faster. Whoosh! The sun is going down, the sky is turning pink and gold, and soon it will be time to light the candles.',
  '“The path is gone again,” says Sofía softly, holding her empty basket. “How will it show the way?”',
  'Then {name} notices something small. Over by the watering can, the stones are still wet, and the petals that landed there haven’t moved at all, not even one!',
  'So they sprinkle water all along the path and lay the petals once more. The wet petals stick tight to the stones! Now the path stays bright and orange, even when the wind blows.',
  'At night, the candles glow on the ofrenda. Everyone tells happy stories about Great-Grandma Rosa, like the time she danced at a wedding until her shoes fell off. They eat sweet pan de muerto and sip hot chocolate, just how she liked it.',
  'Sofía feels warm inside, as if Great-Grandma Rosa is sitting right beside her. “When we remember the people we love,” says Mamá, “we keep them in our hearts forever.”',
  'Then Lumi sniffs the marigolds very, very closely. Achoo! But this time, the wet petals stay exactly where they are. Everyone laughs softly in the candlelight. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In Mexico, on the first days of November, it’s Día de los Muertos, the Day of the Dead. It’s a time to remember the people we love who aren’t with us anymore. It isn’t a sad day. It’s full of music, flowers, stories and food, and the whole town glows orange and pink.',
  'Sofía’s family builds an ofrenda, a special table full of photos, candles, colorful cut-paper flags called papel picado and the favorite things of the people they remember. Sofía places a photo of her great-grandma Rosa, who loved hot chocolate and dancing to the radio in the kitchen.',
  'The very last job is a path of bright orange marigold petals, from the garden gate all the way to the ofrenda. “In our family, we say the bright color and sweet smell of the marigolds show our loved ones the way home,” says Sofía, holding a full basket.',
  'They lay the petals carefully, one handful at a time, all the way along the stone path. It looks like a river of sunshine winding through the garden. Then… whoosh! A gust of wind blows them all away!',
  'They try again. Whoosh! Petals fly into their hair, onto Grandpa’s straw hat and all over the sleepy dog, who sneezes. Lumi chases them round and round the yard, snapping at the air.',
  'They try one more time, faster than ever. Whoosh! The sun is going down, the sky is turning pink and gold, and soon it will be time to light the candles on the ofrenda.',
  '“The path is gone again,” says Sofía softly, holding her empty basket. “How will it show the way now?” Her eyes fill with tears.',
  'Then {name} notices something small. Over by the watering can, the stones are still wet from watering the plants, and the petals that landed there haven’t moved at all, not even one!',
  'So they sprinkle water all along the path and lay the petals once more. The wet petals stick tight to the stones! Now the path stays bright and orange, even when the evening wind blows.',
  'At night, the candles glow on the ofrenda. Everyone tells happy stories about Great-Grandma Rosa, like the time she danced at a wedding until her shoes flew off. They eat sweet pan de muerto, a soft bread dusted with sugar, and sip hot chocolate, just how she liked it.',
  'Sofía feels warm inside, as if Great-Grandma Rosa is sitting right beside her, tapping her foot to the music. “When we remember the people we love,” says Mamá, “we keep them in our hearts forever.”',
  'Then Lumi sniffs the marigolds very, very closely. Achoo! But this time, the wet petals stay exactly where they are. Everyone laughs softly in the candlelight, and the orange path glows all the way to the gate. Goodnight, {name}.',
];

export default {
  id: 'marigold-path',
  title: 'The Marigold Path',
  mood: 'bedtime',
  genre: 'cultures',
  blurb:
    'For Día de los Muertos in Mexico, Sofía’s family remembers Great-Grandma Rosa with photos, candles and stories. But the wind keeps blowing away their path of orange marigold petals.',
  lesson: 'Remembering the people we love keeps them close in our hearts.',
  artStyle:
    'Warm, glowing Mexican-inspired picture-book art with soft gouache and candlelight: a family courtyard garden in Mexico at sunset with a stone path, an ofrenda table with framed family photos, many candles, colorful cut-paper flags, bowls of fruit, sweet bread and cups of hot chocolate, baskets of bright orange marigolds, a path of orange petals from the gate to the table, petals swirling in the wind into hair and onto a straw hat, a pink and gold evening sky turning to night. Gentle, cozy and joyful, nothing scary. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'A Mexican town glowing orange and pink with marigolds.',
    'Sofía placing Great-Grandma Rosa’s photo on the ofrenda.',
    'Baskets of orange marigold petals at the garden gate.',
    'A gust of wind blowing the petal path away.',
    'Petals in hair, on Grandpa’s hat and on the dog; Lumi chasing them.',
    'A pink sunset; candles waiting to be lit.',
    'Sofía holding an empty basket.',
    'Petals stuck on wet stones by the watering can.',
    'Sprinkling water and laying a path that stays.',
    'Candles glowing; the family telling stories with hot chocolate.',
    'Sofía feeling warm and close to Great-Grandma Rosa.',
    'Lumi sneezing; the orange path glowing to the gate.',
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
      ask: 'What should {name} add to the ofrenda for Great-Grandma Rosa: a cup of hot chocolate, or a little radio for dancing?',
      options: [
        {
          icon: '☕',
          label: 'Hot chocolate',
          line: '{name} sets down a cup of hot chocolate. “Her favorite!” says Sofía.',
        },
        {
          icon: '📻',
          label: 'A little radio',
          line: '{name} sets down a little radio. “She loved to dance!” says Sofía.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} try to keep the petals still: hold them down with stones, or lay them very fast?',
      options: [
        {
          icon: '🪨',
          label: 'Use stones',
          line: '{name} puts little stones on the petals. Whoosh! They blow out from underneath.',
        },
        {
          icon: '⚡',
          label: 'Lay them fast',
          line: '{name} lays the petals super fast. Whoosh! Away they go.',
        },
      ],
    },
  ],
} satisfies StarterStory;
