import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Boom! Loud heroes.',
  'Trip! Big capes.',
  'Hum. Quiet Ines.',
  'Hum. Litter, gone.',
  'Hum. Door, held.',
  'Hum. Birds, fed.',
  '{name} hums too.',
  'Quiet is brave.',
  'Who did this?',
  'Shh. Listen.',
  'Thank you, Ines!',
  'Hum, hum, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'In this town, everyone wants to be a hero. They’re all very loud about it!',
  'Captain Kaboom shouts from the roof, “Look at me!” But his cape is too long. He trips on it every time!',
  '{name} hears something quiet. Hum, hum. It’s a girl named Ines. She hums a little song.',
  'Hum, hum. Ines sees a paper cup on the ground. She picks it up. Nobody sees her do it.',
  'Hum, hum. A man has too many books to open the library door. So Ines holds it open for him.',
  'Hum, hum. The birds are hungry. Ines gives them crumbs from her pocket.',
  '{name} hums the song too. Now they help together. They give water to a thirsty tree.',
  '“You don’t need a cape to help,” says Ines. You can be loud and brave. You can be quiet and brave too.',
  'One day, people start to ask, “Who cleaned the park? Who feeds the birds every day?” They want to know!',
  'Everyone stops shouting, so they can listen. Shh. Hum, hum. It’s Ines! She’s the one who helps!',
  'They all write notes that say thank you. Then they sew the notes together and make a cape for Ines!',
  'Now the whole town hums and helps. They’re just like Ines and {name}. Hum, hum!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the town of Bellwether, everybody wants to be a hero. Capes flap. Boots stomp. Everyone wants to be seen.',
  'Captain Kaboom shouts “Never fear!” from the rooftops. His cape is so long, he trips on it every single time.',
  'But under all that noise, {name} hears something smaller. A soft little hum. It belongs to a girl in a red scarf named Ines.',
  'Hum, hum. Ines picks up a paper cup that blew under the bench. Nobody sees her. But you can, if you look.',
  'Hum, hum. Ines holds the library door open for a man with a wobbly tower of books. He doesn’t even notice.',
  'Hum, hum. Ines shakes crumbs from her pocket for the sparrows. Her pockets are always full of something useful.',
  '{name} learns the tune and hums it too. Together they water a droopy tree and untangle a little boy’s kite.',
  '“Help doesn’t need a cape,” Ines whispers. Loud can be brave. Quiet can be brave too. Your kind of brave counts.',
  'One day the town starts to wonder. Who cleaned the park? Who fixed the kite? Who feeds the birds every morning?',
  'Even Captain Kaboom stops shouting to listen. Shh. There it is, under the trees. Hum, hum. It’s Ines!',
  'So everyone in Bellwether writes Ines a thank-you note, and they stitch them all together into a cape.',
  'Ines wears it quietly, and hums. Now the whole town hums while it helps. You can hear it, if you listen. Can’t you, {name}?',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In the town of Bellwether, everybody wants to be a hero. Capes flap on every washing line. Boots stomp on every street. Everyone wants to be the one that gets seen.',
  'Captain Kaboom shouts “Never fear!” from the rooftops, twice before breakfast. His cape is so long, he trips on it every single time. Mostly, it sweeps the street.',
  'But under all that noise, {name} hears something much smaller. A soft little hum, like a bee in a teacup. It belongs to a girl in a red scarf named Ines.',
  'Hum, hum. Ines picks up a paper cup that blew under a bench and drops it in the bin. Nobody sees her do it. But you can, if you look very closely.',
  'Hum, hum. Ines holds the library door open for a man carrying a wobbly tower of books. He says nothing. He doesn’t even notice she was there.',
  'Hum, hum. Ines shakes crumbs from her coat pocket for the sparrows. Her pockets are always full of something useful: crumbs, string, a spare button, a plaster.',
  '{name} learns the little tune and hums it too. Together they water a droopy tree on Penny Street and untangle a little boy’s kite from a bush.',
  '“Help doesn’t need a cape,” Ines whispers. And it’s true. Loud can be brave. Quiet can be brave too. Whatever kind of brave you are, your kind counts.',
  'One day the town starts to wonder. Who cleaned up the park? Who fixed the kite? Who feeds the birds every morning before anyone wakes up?',
  'Even Captain Kaboom stops shouting to listen. Shh. There it is, soft under the trees, like a secret. Hum, hum. It’s Ines! It was Ines all along.',
  'So everyone in Bellwether writes Ines a thank-you note, big ones and tiny ones, and the tailor stitches them all together into the softest cape in town.',
  'Ines wears it quietly, of course, and hums. And now the whole town hums while it helps. You can hear it in Bellwether, if you listen. Can’t you, {name}?',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In the town of Bellwether, everybody wants to be a hero. Capes flap on every washing line. Boots stomp on every street. Everyone wants to be the one who gets seen, and clapped for, and remembered.',
  'Captain Kaboom shouts “Never fear!” from the rooftops, twice before breakfast. His cape is so long, he trips on it every single time. Mostly, if we’re honest, it just sweeps the street.',
  'But under all that noise, {name} hears something much smaller. A soft little hum, like a bee inside a teacup. It belongs to a girl in a red scarf named Ines, who never shouts at all.',
  'Hum, hum. Ines picks up a paper cup that blew under a bench and drops it in the bin. Nobody sees her do it. But you can, if you look very closely at the corner of the page.',
  'Hum, hum. Ines holds the library door open for a man carrying a wobbly tower of books. He says nothing. He doesn’t even notice she was there. She doesn’t mind. She keeps humming.',
  'Hum, hum. Ines shakes crumbs from her coat pocket for the sparrows. Her pockets are always full of something useful: crumbs, string, a spare button, a bandage, half a pencil.',
  '{name} learns the little tune and hums it too. Together they water a droopy tree on Penny Street and untangle a little boy’s kite from a prickly bush, without a single “Ta-da!”',
  '“Help doesn’t need a cape,” Ines whispers. And it’s true. Loud can be brave. Quiet can be brave too. Whatever kind of brave you are, quiet or loud, small or tall, your kind counts.',
  'One day the town starts to wonder. Who cleaned up the park? Who fixed the kite? Who feeds the birds every morning, before anyone in Bellwether is even awake?',
  'Even Captain Kaboom stops shouting to listen. Shh. There it is, soft under the trees, like a secret being kept. Hum, hum. It’s Ines! It was Ines, all along.',
  'So everyone in Bellwether writes Ines a thank-you note, big ones and tiny ones, crayon ones and ink ones, and the tailor stitches them all together into the softest cape in town.',
  'Ines wears it quietly, of course, and hums. And now the whole town hums while it helps. You can hear it in Bellwether, if you stop and listen. And you can hum it too. Can’t you, {name}?',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In the town of Bellwether, everybody wants to be a hero. Capes flap on every washing line. Boots stomp on every street. Everyone wants to be the one who gets seen, and clapped for, and written about in the newspaper.',
  'Captain Kaboom shouts “Never fear!” from the rooftops, twice before breakfast and once after lunch. His cape is so long, he trips on it every single time. Mostly, if we’re honest, it just sweeps the street, which is helpful in its own way.',
  'But under all that noise, {name} hears something much smaller. A soft little hum, like a bee inside a teacup. It belongs to a girl in a red scarf named Ines, who never shouts, never stomps, and never, ever says “Ta-da!”',
  'Hum, hum. Ines picks up a paper cup that blew under a bench and drops it in the bin. Nobody sees her do it. Nobody says thank you. But you can see her, if you look very closely at the corner of the page.',
  'Hum, hum. Ines holds the library door open for a man carrying a wobbly tower of books. He says nothing. He doesn’t even notice she was there, holding it. She doesn’t mind one bit. She just keeps humming.',
  'Hum, hum. Ines shakes crumbs from her coat pocket for the sparrows, who hop right up to her shoes. Her pockets are always full of something useful: crumbs, string, a spare button, a bandage, and half a pencil.',
  '{name} learns the little tune and hums it too, quietly at first. Together they water a droopy tree on Penny Street and untangle a little boy’s kite from a prickly bush, without a single “Ta-da!” between them.',
  '“Help doesn’t need a cape,” Ines whispers. And it’s true. Loud can be brave. Quiet can be brave too. Whatever kind of brave you are, quiet or loud, small or tall, first or last, your kind of brave counts, every single time.',
  'One day the town starts to wonder. Who cleaned up the park? Who fixed the kite? Who feeds the birds every morning, before anyone in Bellwether has even found their slippers?',
  'Even Captain Kaboom stops shouting to listen, and his cape finally lies still. Shh. There it is, soft under the trees, like a secret being kept very carefully. Hum, hum. It’s Ines! It was Ines, all along.',
  'So everyone in Bellwether writes Ines a thank-you note, big ones and tiny ones, crayon ones and ink ones, one with a drawing of a sparrow, and the tailor stitches them all together into the softest cape in town.',
  'Ines wears it quietly, of course, and hums. And now the whole town hums while it helps, even Captain Kaboom, a little out of tune. You can hear it in Bellwether, if you stop and listen. And you can hum it too. Can’t you, {name}?',
];

export default {
  id: 'hero-who-helped-quietly',
  title: 'The Hero Who Helped Quietly',
  mood: 'daytime',
  genre: 'heroes',
  voice: 'tender-lyrical',
  touches: ['kind-heroes'],
  blurb:
    'In a town full of loud heroes, {name} follows a soft little hum to Ines, a quiet girl who helps when nobody is looking.',
  lesson: 'Quiet kindness is a kind of brave, and it counts.',
  artStyle:
    'Tender, airy watercolor with delicate pencil lines and lots of soft white space, in gentle reds, butter yellows and dusty blues, like a quiet book you read twice: a hilly little town called Bellwether with washing lines full of capes, a library with tall doors, a park with a droopy tree, a street called Penny Street. Captain Kaboom is a big, cheerful man in a far-too-long purple cape that sweeps the street. Ines is a small, shy girl with a red scarf and bulging coat pockets, always half hidden at the edge of the picture, with little music notes floating from her hum. Sparrows follow her. The final cape is a patchwork of paper thank-you notes in every color. Hidden details reward a second look.',
  scenes: [
    'A busy town of capes on washing lines and stomping would-be heroes.',
    'Captain Kaboom shouting from a rooftop, tripping on his long cape.',
    '{name} turning toward a soft hum; Ines in a red scarf at the edge of the page.',
    'Ines picking up a paper cup under a bench, tiny in the corner.',
    'Ines holding the library door for a man with a wobbly tower of books.',
    'Ines scattering crumbs from her pocket for hopping sparrows.',
    '{name} and Ines watering a droopy tree and untangling a kite.',
    'Ines whispering, music notes drifting around both of them.',
    'Townsfolk puzzling over a clean park and happy birds.',
    'Captain Kaboom listening, finger to his lips, as the town follows the hum.',
    'The tailor stitching a cape of colorful thank-you notes.',
    'Ines in the thank-you cape, the whole town humming and helping.',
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
      ask: 'What should {name} do: follow the soft hum, or wave a small hello?',
      options: [
        {
          icon: '🎵',
          label: 'Follow the hum',
          line: '{name} follows the hum, on tiptoe.',
        },
        {
          icon: '👋',
          label: 'Wave hello',
          line: '{name} waves a small hello. Ines waves back.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} draw on a thank-you note for Ines: a heart, or a sparrow?',
      options: [
        {
          icon: '❤️',
          label: 'A heart',
          line: '{name} draws a big red heart on a thank-you note.',
        },
        {
          icon: '🐦',
          label: 'A sparrow',
          line: '{name} draws a little sparrow on a thank-you note.',
        },
      ],
    },
  ],
} satisfies StarterStory;
