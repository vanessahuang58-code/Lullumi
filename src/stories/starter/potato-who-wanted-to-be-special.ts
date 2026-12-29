import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Potatoes! So many!',
  'Red, yellow, purple!',
  'Plain little Papita.',
  'A flower hat. Slide!',
  'Roll, roll, roll!',
  'Splash! Muddy!',
  'Oh, Killa.',
  '{name} sees purple.',
  'Purple inside!',
  'A ribbon! Hooray!',
  'Plant, plant.',
  'Dig, Lumi, dig!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi are in Peru, high up in the mountains. Today is a happy day just for potatoes! There is a fair with a prize.',
  'Look at all the potatoes! They are red, yellow and purple. Some have spots!',
  'This is Killa. She has a potato named Papita. Papita is small, brown and lumpy.',
  '“Let’s make Papita look special,” says Killa. She gives Papita a little flower hat. It slides right off!',
  'Next, Killa rubs Papita with a cloth to make it shine. Oops! Papita slips. It rolls off the table and bounces down the hill!',
  'Splash! Papita lands in a puddle. Now it’s all muddy! And the judge is coming to pick the best potato.',
  '“Papita isn’t special,” says Killa sadly. “It’s just brown and muddy.”',
  '{name} looks closely at Papita. It got a scrape when it rolled down the hill. Under the brown skin, it is bright purple!',
  '“Papita is brown on the outside and purple on the inside!” says Killa’s grandma. “That kind of potato is very hard to find!”',
  'The judge gives Papita a ribbon for the biggest surprise. Hooray!',
  '“You were special all along,” says Killa. Grandma says, “Let’s plant Papita in the ground. Then more purple potatoes will grow!”',
  'Lumi helps dig a hole. Lumi digs so fast that dirt flies all over everyone!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'High in the mountains of Peru, there’s a happy day just for potatoes! Peru has thousands of kinds of potatoes, more than anywhere in the world.',
  'At the village fair, there are red potatoes, yellow potatoes, purple potatoes and spotty potatoes, all shining on the tables.',
  'Killa brings Papita, a little potato from Grandma’s field. Papita is plain brown, a bit lumpy and very small.',
  '“Let’s make Papita special,” says Killa. She gives Papita a tiny flower hat. It slides right off!',
  'She polishes Papita with a cloth. Papita slips, rolls off the table and bounces down the hill through the baskets! Lumi chases after.',
  'Splash! Papita lands in a puddle at the bottom, all muddy. And the judges are coming!',
  '“Papita isn’t special at all,” says Killa sadly. “Just plain and muddy.”',
  'Then {name} notices something small. Where Papita bumped a stone, a tiny scrape shows bright purple underneath!',
  'Grandma looks closely and smiles. “Papita is a rare old purple potato. Brown outside, purple inside! They’re very hard to find.”',
  'Everyone crowds around. The judge gives Papita a ribbon for the Most Surprising Potato. Hooray!',
  '“You were special all along,” Killa whispers. Grandma says, “Let’s plant Papita, and grow lots more purple potatoes.”',
  'So Lumi helps dig a hole, very fast, and sprays dirt all over Grandma, Killa and {name}. Everyone laughs!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'High in the Andes mountains of Peru, there’s a happy day just for potatoes! Potatoes first grew here, long, long ago, and Peru has thousands of kinds, more than anywhere else in the world.',
  'At the village fair, the tables are full: red potatoes, yellow potatoes, purple potatoes, spotty potatoes, round ones and long ones, all shining in the bright mountain sun.',
  'Killa brings Papita, a little potato from Grandma’s field. But Papita is plain brown, a bit lumpy and very, very small.',
  '“Let’s make Papita special,” says Killa. She gives Papita a tiny flower hat. It slides right off and lands on a llama’s nose!',
  'She polishes Papita with a cloth. Papita slips, rolls off the table and bounces down the hill, through the baskets and between the feet! Lumi chases after, ears flapping.',
  'Splash! Papita lands in a puddle at the bottom of the hill, all muddy. And the judges are starting to look at the potatoes!',
  '“Papita isn’t special at all,” says Killa sadly, holding the muddy little potato. “Just plain and muddy.”',
  'Then {name} notices something small. Where Papita bumped a stone, a tiny scrape on the skin shows bright purple underneath!',
  'Grandma looks closely and smiles. “Papita is a rare old purple potato, like the ones my grandma grew. Plain brown outside, purple inside!”',
  'Everyone crowds around to see. The judge pins a ribbon next to Papita: Most Surprising Potato! Killa jumps for joy.',
  '“You were special all along,” Killa whispers to Papita. Grandma says, “Let’s plant Papita, and next year we’ll grow lots more.”',
  'So Lumi helps dig the hole, very, very fast, and sprays dirt all over Grandma, Killa and {name}. Everyone laughs, brown and muddy, just like Papita!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'High in the Andes mountains of Peru, there’s a happy day just for potatoes! Potatoes first grew here, long, long ago, and Peru has thousands of different kinds, more than anywhere else in the world.',
  'At the village fair, the tables are full: red potatoes, yellow potatoes, purple potatoes, spotty potatoes, round ones, long ones and curly ones, all shining in the bright mountain sun.',
  'Killa brings Papita, a little potato from Grandma’s field. Killa loves Papita. But Papita is plain brown, a bit lumpy and very, very small, next to all the fancy potatoes.',
  '“Let’s make Papita special,” says Killa. She gives Papita a tiny hat made of flowers. It slides right off and lands on a llama’s nose. The llama sneezes!',
  'She polishes Papita with a cloth until it shines. Papita slips, rolls off the table and bounces down the hill, through the baskets and between everyone’s feet! Lumi chases after, ears flapping.',
  'Splash! Papita lands in a puddle at the bottom of the hill, covered in mud. And up at the fair, the judges are starting to look at the potatoes!',
  '“Papita isn’t special at all,” says Killa sadly, holding the muddy little potato. “Just plain and lumpy and muddy.”',
  'Then {name} notices something small. Where Papita bumped a stone on the way down, a tiny scrape on the skin shows bright, bright purple underneath!',
  'Grandma looks closely and smiles. “Papita is a rare old purple potato, like the ones my grandma grew. Plain brown on the outside, purple on the inside!”',
  'Everyone crowds around to see the surprise. The judge pins a shiny ribbon next to Papita: Most Surprising Potato! Killa jumps for joy.',
  '“You were special all along,” Killa whispers to Papita. Grandma says, “Let’s plant Papita in the field. Next year, we’ll grow lots more just like it.”',
  'So Lumi helps dig the hole, very, very fast, and sprays dirt all over Grandma, Killa and {name}. Everyone laughs, brown and lumpy and muddy, just like Papita!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'High in the Andes mountains of Peru, every May, there’s a happy day just for potatoes! Potatoes first grew here, thousands of years ago, and Peru has thousands of different kinds, more than anywhere else in the world.',
  'At the village fair, the tables are full: red potatoes, yellow potatoes, purple potatoes, spotty potatoes, round ones, long ones and curly ones shaped like fingers, all shining in the bright mountain sun.',
  'Killa brings Papita, a little potato from Grandma’s field. Killa loves Papita and even drew it a smiley face. But Papita is plain brown, a bit lumpy and very, very small, next to all the fancy potatoes.',
  '“Let’s make Papita special,” says Killa. She gives Papita a tiny hat made of yellow flowers. It slides right off and lands on a llama’s nose. The llama sneezes, and the hat flies away!',
  'She polishes Papita with a cloth until it shines. Papita slips out of her hand, rolls off the table and bounces down the hill, through the baskets and between everyone’s feet! Lumi chases after, ears flapping.',
  'Splash! Papita lands in a puddle at the bottom of the hill, covered in mud from top to bottom. And up at the fair, the judges are already starting to look at the potatoes!',
  '“Papita isn’t special at all,” says Killa sadly, holding the muddy little potato in both hands. “Just plain and lumpy and muddy.”',
  'Then {name} notices something small. Where Papita bumped a stone on the way down the hill, a tiny scrape on the skin shows bright, bright purple underneath!',
  'Grandma looks closely and smiles. “Papita is a rare old purple potato, like the ones my grandma grew in this very field. Plain brown on the outside, purple on the inside!”',
  'Everyone crowds around to see the surprise. The judge pins a shiny ribbon next to Papita: Most Surprising Potato! Killa jumps for joy, and even the llama seems to nod.',
  '“You were special all along,” Killa whispers to Papita. Grandma says, “Let’s plant Papita in the field. A potato can grow a whole new plant, and next year, we’ll have lots more just like it.”',
  'So Lumi helps dig the hole, very, very fast, and sprays dirt all over Grandma, Killa and {name}. Everyone laughs, brown and lumpy and muddy from head to toe, just like Papita!',
];

export default {
  id: 'potato-who-wanted-to-be-special',
  title: 'The Potato Who Wanted to Be Special',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'At a potato fair high in the mountains of Peru, Killa’s little potato Papita looks plain and lumpy next to all the fancy ones. But Papita has a surprise inside.',
  lesson: 'What makes someone special is sometimes on the inside.',
  artStyle:
    'Bright, earthy Andean-inspired picture-book art with warm gouache and woven-textile patterns: a village fair high in the green Andes mountains of Peru with snowy peaks, tables piled with potatoes of every color (red, yellow, purple, spotty, long and curly), people in colorful woven shawls and hats, a llama with ribbons on its ears, a girl holding a small plain brown potato with a flower hat, a muddy puddle at the bottom of a grassy hill, a field for planting. Funny, sunny and gentle, nothing scary. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'A mountain village fair with snowy peaks behind.',
    'Tables full of potatoes of every color and shape.',
    'Killa holding Papita, a small plain brown potato.',
    'A tiny flower hat sliding onto a llama’s nose.',
    'Papita bouncing down the hill through baskets; Lumi chasing.',
    'Papita landing in a muddy puddle.',
    'Killa holding the muddy potato sadly.',
    'A tiny scrape showing bright purple under the skin.',
    'Grandma smiling over the purple surprise.',
    'The judge pinning a ribbon next to Papita.',
    'Killa whispering to Papita; Grandma pointing to the field.',
    'Lumi digging fast and spraying dirt on everyone.',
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
      ask: 'Which potato should {name} hold up to look at: a long, curly one, or a spotty one?',
      options: [
        {
          icon: '🥔',
          label: 'Long and curly',
          line: '{name} holds up a long, curly potato. It looks like a wiggly finger!',
        },
        {
          icon: '🟣',
          label: 'Spotty',
          line: '{name} holds up a spotty potato, red with little yellow dots.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} clean Papita up: wash it in the stream, or wipe it with a cloth?',
      options: [
        {
          icon: '💧',
          label: 'Wash it',
          line: '{name} gently washes Papita in the cold, clear stream.',
        },
        {
          icon: '🧽',
          label: 'Wipe it',
          line: '{name} gently wipes the mud off Papita with a soft cloth.',
        },
      ],
    },
  ],
} satisfies StarterStory;
