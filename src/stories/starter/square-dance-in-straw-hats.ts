import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Flags! Music! Corn!',
  'Straw hats on!',
  'Dance time!',
  'Swing! Bump!',
  'Wrong way!',
  'A big tangle!',
  'Oh, Lucas.',
  '{name} sees strings.',
  'Tie, tie. Stay on!',
  'Dance, dance!',
  'Yum! Corn cake.',
  'Look, a fox!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi are in Brazil. It is June, and there’s a big party! There are little flags, a big fire and yummy food made from corn.',
  'Everyone wears a straw hat for the dance. Lucas wears his grandpa’s hat. It’s much too big for him!',
  'The music starts. A man calls out what to do, and everyone does it. It’s time to dance!',
  '“Swing!” calls the man. Lucas swings, and the big hat falls down over his eyes. He can’t see! Bump!',
  '“Turn!” calls the man. Lucas still can’t see, so he turns the wrong way. He is first in line, so everyone follows him!',
  'Round and round they go. Now everyone is in a big tangle!',
  '“I spoiled the dance,” says Lucas. He is sad.',
  '{name} looks inside the big hat. There are two strings in there! What are they for?',
  'The strings are there to hold the hat on! They tie them under Lucas’s chin. Now the hat can’t fall down.',
  'They try the dance again. Swing, turn, clap! Now Lucas can see, and he goes the right way. It’s perfect!',
  'After the dance, they sit by the big fire and eat corn cake. Yum!',
  'Then Lumi comes out to dance in a tiny straw hat. “Look, a fox!” they all call. Everyone laughs and claps!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Brazil, in June, people celebrate Festa Junina. There are little colored flags, a big glowing bonfire and lots of yummy corn treats.',
  'Everyone wears straw hats and checked shirts for the quadrilha, a big square dance. Lucas wears Grandpa’s old straw hat. It’s much too big!',
  'The music starts, and the caller shouts out the dance moves. Lucas and his partner, Bia, are right at the front of the line.',
  '“Swing your partner!” calls the caller. Lucas’s hat slips down over his eyes. Bump! He bumps into Bia.',
  '“Walk to the farm!” Lucas can’t see, so he turns the wrong way. The whole line follows him, round the popcorn stand!',
  'Round and round they go, until everyone is in a giggly, wiggly tangle. Hats fly everywhere!',
  '“I spoiled the dance,” says Lucas, holding the big hat.',
  'Then {name} notices something small. Inside the hat, two thin strings are tucked under the band.',
  'They tie the strings under Lucas’s chin. Now the hat stays on! “From the start!” calls the caller.',
  'This time, the dance is perfect. They swing, make a tunnel with their arms and spin like a snail. “Look, the rain!” calls the caller. “It’s a joke!” everyone shouts.',
  'Then they eat corn cake, popcorn and peanut sweets by the bonfire. Lucas’s hat doesn’t slip once.',
  'Then Lumi dances out in a tiny straw hat, tied with string. “Look, a fox!” calls the caller. “It’s true!” everyone laughs.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Brazil, in June, people celebrate Festa Junina, a big party for the harvest. There are little colored flags strung overhead, a big glowing bonfire and lots of yummy corn treats.',
  'Everyone wears straw hats and checked shirts for the quadrilha, a big, bouncy square dance. Lucas wears Grandpa’s old straw hat for luck. But it’s much, much too big!',
  'The accordion starts to play, and the caller shouts out the dance moves. Lucas and his partner, Bia, stand proudly at the very front of the line.',
  '“Swing your partner!” calls the caller. Lucas swings, and his hat slips down over his eyes. Bump! He bumps right into Bia.',
  '“Walk to the farm!” Lucas can’t see a thing, so he turns the wrong way. And the whole line follows him, round the popcorn stand and past the corn cakes!',
  'Round and round they go, until everyone is in one giggly, wiggly tangle in the middle of the yard. Straw hats fly everywhere!',
  '“I spoiled the whole dance,” says Lucas, holding the big hat in his hands.',
  'Then {name} notices something small. Inside the hat, two thin strings are tucked under the band, all coiled up.',
  'They pull out the strings and tie them under Lucas’s chin. Now the hat stays on! “From the start!” calls the caller.',
  'This time, the dance is perfect. They swing, make a long tunnel with their arms and spin into a snail. “Look, the rain!” calls the caller. “It’s a joke!” everyone shouts back.',
  'Then they eat corn cake, warm popcorn and crumbly peanut sweets by the bonfire. Lucas’s hat doesn’t slip once all night.',
  'Then Lumi dances out in a tiny straw hat, tied on with string. “Look, a fox!” calls the caller. “It’s true!” everyone laughs.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Brazil, in June, people celebrate Festa Junina, a big party for the harvest. There are little colored paper flags strung overhead, a big glowing bonfire, and lots of yummy corn treats.',
  'Everyone wears straw hats and checked shirts for the quadrilha, a big, bouncy square dance. Lucas wears Grandpa’s old straw hat for luck. But it’s much, much too big, and it wobbles when he walks!',
  'The accordion starts to play, and the caller shouts out the dance moves for everyone to follow. Lucas and his partner, Bia, stand proudly at the very front of the line.',
  '“Swing your partner!” calls the caller. Lucas swings, and his hat slips right down over his eyes. Bump! He bumps straight into Bia, who bumps into the next dancer.',
  '“Walk to the farm!” Lucas can’t see a thing, so he turns the wrong way. And because he’s the leader, the whole line follows him, round the popcorn stand and past the corn cakes!',
  'Round and round they go, faster and faster, until everyone is in one giggly, wiggly tangle in the middle of the yard. Straw hats fly everywhere like flying saucers!',
  '“I spoiled the whole dance,” says Lucas, holding the big hat in his hands and looking at his shoes.',
  'Then {name} notices something small. Inside the hat, two thin strings are tucked under the band, all coiled up, as if they’ve been waiting there for years.',
  'They pull out the strings and tie them in a bow under Lucas’s chin. Now the hat stays on, snug and steady! “From the start!” calls the caller with a smile.',
  'This time, the dance is perfect. They swing, make a long tunnel with their arms and spin into a snail. “Look, the rain!” calls the caller, which is a joke in the dance. “It’s a fib!” everyone shouts back.',
  'Then they eat corn cake, warm popcorn and crumbly peanut sweets by the bonfire. Lucas’s hat doesn’t slip once all night, and Grandpa gives him a thumbs up.',
  'Then Lumi dances out in a tiny straw hat, tied on with string, and spins on two back paws. “Look, a fox!” calls the caller. “It’s true!” everyone laughs.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In Brazil, in June, people celebrate Festa Junina, a big party that began as a celebration of the harvest. There are little colored paper flags strung overhead, a big glowing bonfire and lots of yummy treats made from corn.',
  'Everyone wears straw hats and checked shirts for the quadrilha, a big, bouncy square dance with lots of couples. Lucas wears Grandpa’s old straw hat for luck. But it’s much, much too big, and it wobbles every time he takes a step!',
  'The accordion starts to play, and the caller shouts out the dance moves for everyone to follow. Lucas and his partner, Bia, stand proudly at the very front of the long line of dancers.',
  '“Swing your partner!” calls the caller. Lucas swings, and his hat slips right down over his eyes. Bump! He bumps straight into Bia, who bumps into the next dancer, who bumps into the next.',
  '“Walk to the farm!” Lucas can’t see a thing, so he turns the wrong way. And because he’s the leader, the whole line follows him, round the popcorn stand, past the corn cakes and right through the flag poles!',
  'Round and round they go, faster and faster, until everyone is in one giggly, wiggly tangle in the middle of the yard. Straw hats fly everywhere like flying saucers, and one lands on the accordion player.',
  '“I spoiled the whole dance,” says Lucas quietly, holding the big hat in his hands and looking down at his shoes.',
  'Then {name} notices something small. Inside the hat, two thin strings are tucked under the band, all coiled up, as if they’ve been waiting there for years for someone to find them.',
  'They pull out the strings and tie them in a bow under Lucas’s chin. Now the hat stays on, snug and steady! “From the start!” calls the caller with a big smile.',
  'This time, the dance is perfect. They swing, make a long tunnel with their arms and spin into a snail. “Look, the rain!” calls the caller, which is a joke in the dance, because there’s no rain at all. “It’s a fib!” everyone shouts back.',
  'Then they eat corn cake, warm popcorn and crumbly peanut sweets by the glowing bonfire. Lucas’s hat doesn’t slip once all night, and Grandpa gives him a proud thumbs up.',
  'Then Lumi dances out in a tiny straw hat, tied on with string, and spins on two back paws. “Look, a fox!” calls the caller. And this time, everyone laughs and shouts, “It’s true!”',
];

export default {
  id: 'square-dance-in-straw-hats',
  title: 'The Square Dance in Straw Hats',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'At Festa Junina in Brazil, Lucas leads the big square dance in Grandpa’s straw hat. But the hat is much too big, and soon the whole line is in a giggly tangle.',
  lesson: 'Mistakes can be fixed, and it’s fun to try again together.',
  artStyle:
    'Bright, festive Brazilian-inspired picture-book art with warm gouache and folk patterns: a country yard at evening strung with rows of small colorful paper flags, a big glowing bonfire behind a fence, stands of popcorn, corn cakes and peanut sweets, dancers in straw hats and red, blue and yellow checked shirts and dresses, an accordion player, a long line of dancers making a tunnel with their arms, a boy in a too-big straw hat. Joyful, bouncy and gentle, nothing scary. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'A yard full of little paper flags, a bonfire and corn treats.',
    'Lucas in a straw hat much too big for him.',
    'The accordion playing; Lucas and Bia at the front of the line.',
    'Lucas’s hat over his eyes; bumping into Bia.',
    'The whole line following Lucas round the popcorn stand.',
    'Dancers in a giggly tangle; hats flying.',
    'Lucas holding the big hat, looking down.',
    'Two thin strings tucked inside the hat band.',
    'Tying the strings under Lucas’s chin.',
    'Dancers making a tunnel with their arms.',
    'Eating corn cake and popcorn by the bonfire.',
    'Lumi dancing in a tiny straw hat.',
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
      ask: 'Which shirt should {name} wear for the dance: red and white checks, or blue and yellow checks?',
      options: [
        {
          icon: '🟥',
          label: 'Red and white',
          line: '{name} puts on a red and white checked shirt and a straw hat that fits just right.',
        },
        {
          icon: '🟦',
          label: 'Blue and yellow',
          line: '{name} puts on a blue and yellow checked shirt and a straw hat that fits just right.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help Lucas: hold the hat on, or push it way back?',
      options: [
        {
          icon: '✋',
          label: 'Hold it on',
          line: '{name} tries holding the hat on. But Lucas needs both hands to dance!',
        },
        {
          icon: '👒',
          label: 'Push it back',
          line: '{name} pushes the hat way back. Flop! It slides right down again.',
        },
      ],
    },
  ],
} satisfies StarterStory;
