import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Yam festival!',
  'Dig, dig! Big yam!',
  'Lift! Heavy!',
  'Bump! Stuck!',
  'Push! Pull! Oops!',
  'Boom, boom! Hurry!',
  'Still stuck.',
  '{name} sees a lizard.',
  'Turn it! Through!',
  'Thank you, yams!',
  'Dance! Leap!',
  'Lumi does push-ups!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi are visiting Chidi in Nigeria. Today is a festival for yams! A yam is a big root you can eat, a bit like a potato.',
  'Grandpa digs in the ground. Dig, dig, dig! Out comes the biggest yam ever! It’s as long as a boat!',
  'It’s so heavy that five people have to lift it. Heave-ho! They carry it home sideways.',
  'Bump! The yam is too long to go through the gate sideways. It’s stuck!',
  'They push and they pull. The yam bounces back, and everyone falls down!',
  'Boom, boom! The drums are starting. The biggest yam has to be at the festival! Hurry!',
  '“It will be stuck here forever!” says Chidi.',
  'Then {name} sees a lizard run through the gate. It has a long, long tail. But it goes in nose first, so its tail fits too!',
  '“Let’s turn the yam like the lizard!” says {name}. They point one end at the gate and walk in a long line. It slides right through!',
  'At the festival, everyone says thank you for all the food that grew this year.',
  'Then they eat lots of yams. The drums play, and dancers jump and spin!',
  'Lumi sees the lizard on the wall. It’s doing push-ups! So Lumi does push-ups too!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Chidi’s village in Nigeria, it’s the New Yam Festival! Nobody eats the new yams until today, when everyone gives thanks for the harvest.',
  'Grandpa takes {name}, Chidi and Lumi to the farm. Dig, dig, dig! Out comes the biggest yam anyone has ever seen. It’s as long as a canoe!',
  'It takes five people to lift it. Heave-ho! They carry it sideways back to the family compound.',
  'Bump! The yam is wider than the gate. It won’t go through!',
  'They push. They pull. Lumi pushes from behind. The yam bounces back, and everyone tumbles over!',
  'Boom, boom! The drums are starting. The biggest yam must be at the festival to be blessed. Hurry!',
  '“It’s stuck forever,” says Chidi, sitting in the dust.',
  'Then {name} notices something. A rainbow lizard does push-ups on the wall, then zips through the gate, nose first, with its long tail straight behind.',
  '“Turn the yam like the lizard!” says {name}. They point it nose first and carry it in a long line. It slides right through!',
  'At the festival, the oldest man in the village says thank you for the harvest and tastes the first new yam.',
  'Then everyone eats roasted yams and yam porridge, and dancers leap and spin to the drums.',
  'Lumi climbs onto the wall and does push-ups, just like the lizard. The lizard does push-ups back! Happy New Yam Festival, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Chidi’s village in the east of Nigeria, it’s the New Yam Festival! Yams are the most important crop here, and nobody eats the new yams until today, when everyone gives thanks for a good harvest.',
  'Grandpa takes {name}, Chidi and Lumi out to the farm with a hoe and a basket. Dig, dig, dig! Out of the red earth comes the biggest yam anyone has ever seen. It’s as long as a canoe!',
  'It takes five people to lift it. “Heave-ho!” They carry it sideways along the path back to the family compound, puffing and panting.',
  'Bump! They walk straight into the gate. The yam is much wider than the gateway, and it won’t go through!',
  'They push. They pull. Lumi pushes from behind with all four paws. The yam bounces back, boing, and everyone tumbles over in a heap!',
  'Boom, boom, boom! Over in the village square, the drums are starting. Grandpa’s biggest yam is supposed to be at the festival. Hurry!',
  'More neighbors come to help, but now the gate is crowded and the yam is still stuck. “It’s stuck forever,” says Chidi, sitting down in the dust.',
  'Then {name} notices something small. A rainbow-colored lizard does three push-ups on the wall, then zips through the gate nose first, with its long tail held straight out behind.',
  '“Turn the yam like the lizard!” says {name}. So they point the yam nose first and carry it on their shoulders in one long line. It slides right through the gate!',
  'At the festival, the oldest man in the village thanks the earth for the harvest and is the first to taste the new yam, roasted on the fire. Then everyone cheers.',
  'Then everyone feasts on roasted yams with spicy palm-oil sauce, pounded yam and yam porridge, while dancers in bright clothes leap and spin to the drums.',
  'Lumi climbs onto the wall and does push-ups, just like the lizard. The lizard stares, then does push-ups back! Happy New Yam Festival, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Chidi’s village in the east of Nigeria, it’s the New Yam Festival! Yams are the most important crop here, and by tradition nobody eats the new yams until today, when everyone gives thanks for a good harvest at the end of the rainy season.',
  'Grandpa takes {name}, Chidi and Lumi out to the farm with a hoe and a big basket. Dig, dig, dig! Out of the red earth comes the biggest yam anyone in the village has ever seen. It’s as long as a canoe, and as heavy as a goat!',
  'It takes five people to lift it. “Heave-ho!” They carry it sideways along the dusty path back to the family compound, puffing and panting and laughing.',
  'Bump! They walk straight into the gate of the compound. The yam is much wider than the gateway, and it simply won’t go through!',
  'They push. They pull. Lumi pushes from behind with all four paws. The yam bounces back, boing, and everyone tumbles over in a dusty heap!',
  'Boom, boom, boom! Over in the village square, the drums are starting. Grandpa’s biggest yam is supposed to be shown at the festival. They have to hurry!',
  'More neighbors come running to help, but now the gate is crowded with people and the yam is still stuck. “It’s stuck forever,” sighs Chidi, sitting down in the dust.',
  'Then {name} notices something small. A rainbow-colored lizard with an orange head does three quick push-ups on the wall, then zips through the gate nose first, with its long tail held straight out behind.',
  '“Turn the yam like the lizard!” says {name}. So they turn the yam to point forward and carry it on their shoulders in one long line, like a team carrying a canoe. It slides right through the gate!',
  'At the festival, the oldest man in the village thanks the earth and the ancestors for the harvest and is the very first to taste the new yam, roasted on the fire. Then everyone cheers.',
  'Then everyone feasts on roasted yams with spicy palm-oil sauce, soft pounded yam and yam porridge, while dancers in bright clothes leap, flip and spin to the drums.',
  'Lumi climbs onto the wall and does push-ups, just like the lizard. The lizard stares for a moment, then does push-ups right back! Happy New Yam Festival, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In Chidi’s village in the east of Nigeria, where the Igbo people live, it’s the New Yam Festival! Yams are the most important crop here, and by tradition nobody eats the new yams until today, when everyone gives thanks for a good harvest at the end of the rainy season.',
  'Grandpa takes {name}, Chidi and Lumi out to the farm with a hoe and a big woven basket. Dig, dig, dig! Out of the red earth comes the biggest yam anyone in the village has ever seen. It’s as long as a canoe, as heavy as a goat and covered in hairy brown skin!',
  'It takes five people to lift it onto their shoulders. “Heave-ho!” They carry it sideways along the dusty path back to the family compound, puffing and panting and laughing all the way.',
  'Bump! They walk straight into the gate of the compound. The yam is much wider than the gateway, and no matter how they wriggle, it simply won’t go through!',
  'They push. They pull. Lumi pushes from behind with all four paws and a very serious face. The yam bounces back, boing, and everyone tumbles over backward in a dusty heap!',
  'Boom, boom, boom! Over in the village square, the drums are starting, and people in their best clothes are hurrying past. Grandpa’s biggest yam is supposed to be shown at the festival. They have to hurry!',
  'More neighbors come running to help, but now the gate is crowded with people pushing in different directions, and the yam is still stuck. “It’s stuck forever,” sighs Chidi, sitting down in the dust.',
  'Then {name} notices something small. A rainbow-colored lizard with an orange head does three quick push-ups on the wall, nodding its head, then zips through the gate nose first, with its long tail held straight out behind it.',
  '“Turn the yam like the lizard!” says {name}. So they turn the yam to point forward and carry it on their shoulders in one long line, like a team carrying a canoe. It slides right through the gate, with room to spare!',
  'At the festival, the oldest man in the village thanks the earth and the ancestors for the harvest and is the very first to taste the new yam, roasted on the fire. Then everyone cheers, and the new year of farming can begin.',
  'Then everyone feasts on roasted yams with spicy palm-oil sauce, soft pounded yam and yam porridge, while dancers in bright clothes leap, flip and spin to the drums, higher than seems possible.',
  'Lumi climbs onto the wall and does push-ups, just like the lizard. The lizard stares for a long moment, then does push-ups right back! They go on and on, until everyone is laughing. Happy New Yam Festival, {name}!',
];

export default {
  id: 'yam-too-big-to-carry',
  title: 'The Yam Too Big to Carry',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'It’s the New Yam Festival in Nigeria, and Grandpa has grown the biggest yam ever, as long as a canoe! There’s just one problem: it won’t fit through the gate.',
  lesson:
    'Be thankful for food and the people who grow it, and when pushing harder doesn’t work, try thinking differently.',
  artStyle:
    'Sunny, energetic Nigerian-inspired picture-book art with warm earthy colors: a village in eastern Nigeria with red earth, green farms and a family compound with a wall and gate, a comically giant hairy brown yam as long as a canoe, people carrying it sideways and getting stuck in the gate, a dusty heap of tumbled helpers, a rainbow agama lizard with an orange head doing push-ups on a wall, a village festival with drummers, roasted yams and leaping dancers in bright clothes. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Chidi’s village preparing for the New Yam Festival.',
    'Grandpa digging up a giant yam on the farm.',
    'Five people carrying the yam sideways along the path.',
    'The yam stuck in the gateway.',
    'Everyone tumbling over in a dusty heap.',
    'Drums starting in the village square; people hurrying.',
    'Chidi sitting in the dust; neighbors crowding the gate.',
    'A rainbow lizard zipping through the gate nose first.',
    'Carrying the yam through the gate in a long line.',
    'The oldest man tasting the first roasted yam.',
    'The feast and leaping dancers.',
    'Lumi and the lizard doing push-ups on the wall.',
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
      ask: 'How should {name} help with the giant yam: brush off the earth, or measure how long it is?',
      options: [
        {
          icon: '🧹',
          label: 'Brush off the earth',
          line: '{name} brushes off the red earth. It’s even bigger underneath!',
        },
        {
          icon: '📏',
          label: 'Measure it',
          line: '{name} lies down beside it. The yam is longer than {name}!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} try: lift the yam up high, or push it down low?',
      options: [
        {
          icon: '⬆️',
          label: 'Lift it high',
          line: '{name} helps lift it up high. Bump! Still stuck.',
        },
        {
          icon: '⬇️',
          label: 'Push it low',
          line: '{name} helps push it down low. Bump! Still stuck.',
        },
      ],
    },
  ],
} satisfies StarterStory;
