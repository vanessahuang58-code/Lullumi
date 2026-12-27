import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A sand palace!',
  'Splash. Gone.',
  '“I can fix it!”',
  '“Ha! Only sand!”',
  '“Let’s find chips!”',
  'Not yet.',
  'Slow, slow turtle.',
  'Turtle listens.',
  'Tears. Turtle stays.',
  '“Build again?”',
  'Dig, dig, dig!',
  'A silly palace, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} played on the beach all morning. {name} made a big castle out of sand. It had a door made of a shell!',
  'Then a wave came in. It washed the whole castle away.',
  '“I can fix it!” said Lumi. “Let’s dig!” But {name} didn’t want to fix it. Not yet.',
  'Nova the cat laughed. “It was just sand!” But {name} didn’t want to laugh. Not yet.',
  'Gully the seagull said, “Forget it! Let’s go eat!” But {name} didn’t want to forget it. Not yet.',
  'So they all went away. {name} sat alone in the sand.',
  'Then a turtle named Pell came, very slowly. Pell sat down next to {name}. Pell didn’t say anything.',
  '{name} told Pell all about the castle. Pell listened.',
  '{name} cried a little. Pell just stayed.',
  'After a while, {name} felt better. “I think I want to build again,” said {name}.',
  'Lumi came back to help dig. Nova laughed at the funny towers. Gully brought a shell.',
  'Nobody could fix the old castle. That was okay. It was good to be sad for a while. And it was good to have a friend sit there too.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'All morning, {name} built a palace out of sand, with a shell door and a window of green sea glass.',
  'Then a wave came in, quiet as a cat. It went out again with everything. Only smooth sand was left.',
  'Lumi can never keep still. “I can fix it!” Lumi said, digging fast. But {name} didn’t want to fix it. Not yet.',
  'Nova laughs when things feel wobbly. “Ha! It was only sand!” But {name} didn’t feel like laughing. Not yet.',
  'Gully the seagull thinks about chips all day. “Forget it! Let’s find chips!” But {name} didn’t want to forget. Not yet.',
  'So, one by one, they went off down the beach. And {name} sat alone by the smooth, wet place.',
  'Then, very slowly, up the sand came a turtle called Pell. Pell took a long time. Pell sat down. Pell said nothing.',
  '{name} started to talk. “It had a shell door. And a green window. And a staircase.” Pell listened.',
  '{name} cried a little, and was cross a little. The feelings came and went like waves. Pell stayed.',
  'After a long while, {name} felt lighter, like a kite. “Pell,” said {name}, “I think I want to build again.”',
  'Lumi came running back to dig the moat. Nova laughed at the wobbly towers. Gully brought a chip-shaped shell.',
  'The new palace was the silliest one ever. Nobody fixed it, {name}. And that was okay. Pell took a nap.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'All morning, {name} built a palace out of sand: a shell door, a window of green sea glass, and a staircase carved with a spoon. It was the best palace on the whole beach.',
  'Then a wave came in, quiet as a cat. It curled around the towers, soft and slow. And when it went out again, it took everything with it. Only smooth, wet sand was left.',
  'Lumi can never keep still, not even for a minute. “I can fix it!” Lumi said, already digging, sand flying everywhere. But {name} didn’t want to fix it. Not yet.',
  'Nova laughs when things feel wobbly, and this felt very wobbly. “Ha! It was only sand!” Nova said, flicking sand from her whiskers. But {name} didn’t feel like laughing. Not yet.',
  'Gully the seagull thinks about chips all day long. “Forget the palace! Let’s go find chips!” Gully squawked. But {name} didn’t want to forget. Not yet.',
  'So, one by one, they went off down the beach, to dig and to laugh and to look for chips. And {name} sat alone by the smooth, wet place where the palace had been.',
  'Then, very slowly, up the sand came a turtle called Pell. Pell is the slowest one on the beach, so Pell arrived after everyone had gone. Pell sat down. Pell said nothing at all.',
  '{name} started to talk. “It had a shell door. And a green window. And a staircase I made with a spoon.” Pell listened. The sea listened too, going shhh, shhh.',
  '{name} cried a little, and was cross a little, and then cried again. The feelings came and went like waves. Pell didn’t hurry them. Pell just stayed.',
  'After a long, long while, {name} felt lighter, like a kite catching the wind. “Pell,” said {name}, “I think I want to build again. Will you help?” Pell nodded, slowly.',
  'Lumi came running back, ready to dig the moat, very fast. Nova laughed at the wobbly towers, which was exactly the right time to laugh. Gully brought a chip-shaped shell for a window.',
  'The new palace was the silliest one ever, with a chip window, crooked towers and a very slow room just for Pell. Nobody fixed it, {name}. And that was okay. Pell took a nap inside.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'All morning, {name} built a palace out of sand: a shell door, a window of green sea glass, a seaweed garden, and a staircase carved with a spoon. It was the best palace on the whole long beach.',
  'Then a wave came in, quiet as a cat. It curled around the towers, soft and slow, almost kind. And when it went out again, it took everything with it. Only smooth, shining sand was left.',
  'Lumi can never keep still, not even for a minute. “I can fix it! I can fix it!” Lumi said, already digging, sand flying everywhere like rain. But {name} didn’t want to fix it. Not yet.',
  'Nova laughs when things feel wobbly, and this felt very wobbly indeed. “Ha! It was only sand!” Nova said, shaking sand from her whiskers. But {name} didn’t feel like laughing. Not yet.',
  'Gully the seagull thinks about chips all day long, and most of the night. “Forget the palace! Let’s go find chips!” Gully squawked, flapping. But {name} didn’t want to forget. Not yet.',
  'So, one by one, they went off down the beach, to dig and to laugh and to look for chips. And {name} sat all alone beside the smooth, wet place where the palace had been that morning.',
  'Then, very slowly, up the sand came a turtle called Pell. Pell is the slowest one on the whole beach, so Pell arrived after everyone else had gone. Pell sat down beside {name}. Pell said nothing at all.',
  '{name} started to talk. “It had a shell door. And a green glass window. And a staircase I made with a spoon. It took all morning.” Pell listened. The sea listened too, going shhh, shhh, shhh.',
  '{name} cried a little, and was cross a little, and then cried a little again. The feelings came and went like waves, in and out. Pell didn’t hurry them along. Pell just stayed, warm as a stone in the sun.',
  'After a long, long while, {name} felt lighter, like a kite catching the wind. “Pell,” said {name}, “I think I want to build again. A new one. Will you help me?” Pell nodded, very slowly.',
  'Lumi came running back, ready to dig the moat, very fast, which is a good way to dig a moat. Nova laughed at the wobbly towers, which was exactly the right time to laugh. Gully brought a chip-shaped shell.',
  'The new palace was the silliest one ever, with a chip-shaped window, crooked towers and one very slow room, just for Pell. Nobody fixed it, {name}. Nobody needed to. And that was okay. Pell took a nap inside.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'All morning, {name} built a palace out of sand: a scallop-shell door, a window of green sea glass, a little seaweed garden, and a staircase carved, step by careful step, with a teaspoon. It was the best palace on the whole long, bright beach.',
  'Then a wave came in, quiet as a cat. It curled around the towers, soft and slow, almost kind. And when it slid out again, it took everything with it: the door, the window, the stairs. Only smooth, shining sand was left behind.',
  'Lumi can never keep still, not even for one minute. “I can fix it! I can fix it!” Lumi said, already digging, sand flying everywhere like rain. Lumi meant it kindly. But {name} didn’t want to fix it. Not yet.',
  'Nova laughs when things feel wobbly, and this felt very wobbly indeed. “Ha! It was only sand, silly!” Nova said, shaking sand out of her whiskers. Nova meant it kindly too. But {name} didn’t feel like laughing. Not yet.',
  'Gully the seagull thinks about chips all day long, and most of the night. “Forget the palace! Let’s go and find chips!” Gully squawked, flapping hopefully toward the café. But {name} didn’t want to forget. Not yet.',
  'So, one by one, they wandered off down the beach, to dig and to laugh and to look for chips. And {name} sat all alone beside the smooth, wet place where the palace had stood that morning, tall and proud.',
  'Then, very slowly, up the sand came a turtle called Pell. Pell is the slowest one on the whole beach, so Pell arrived only after everyone else had gone. Pell sat down beside {name}, and blinked. Pell said nothing at all.',
  '{name} started to talk. “It had a shell door. And a green glass window. And a staircase I made with a spoon. It took all morning, and it was the best one.” Pell listened. The sea listened too, going shhh, shhh, shhh.',
  '{name} cried a little, and was cross a little, and then cried a little bit again. The feelings came and went like waves, in and out. Pell didn’t hurry them along or tell them to stop. Pell just stayed, warm as a stone in the sun.',
  'After a long, long while, {name} felt lighter, like a kite that has finally caught the wind. “Pell,” said {name}, “I think I want to build again. A new one, not the same one. Will you help me?” Pell nodded, very, very slowly.',
  'Lumi came running back, ready to dig the moat, very fast, which turns out to be the perfect way to dig a moat. Nova laughed at the wobbly towers, which was exactly the right time to laugh. Gully proudly brought a chip-shaped shell.',
  'The new palace was the silliest one ever built, with a chip-shaped window, three crooked towers and one very slow room, just for Pell. Nobody fixed it, {name}. Nobody needed to. And that was okay. Pell took a long nap inside.',
];

export default {
  id: 'nobody-fixed-it',
  title: 'Nobody Fixed It, and That Was Okay',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'tender-lyrical',
  touches: ['feelings-strategy', 'slow-down'],
  blurb:
    'A quiet wave takes {name}’s sand palace. Lumi wants to fix it, Nova wants to laugh, Gully the seagull wants chips. Then Pell, the slowest turtle on the beach, arrives late and simply sits and listens.',
  lesson: 'When something sad happens, being listened to can help more than being fixed.',
  artStyle:
    'Soft, airy watercolor with lots of pale sky and wet-on-wet sea, loose pencil lines and plenty of quiet white space, so the pages breathe. A long sunny beach with a striped café hut in the distance, smooth wet sand that shines like a mirror, scallop shells, green sea glass and ribbons of seaweed. The first palace is neat and grand; the second is gloriously silly, with three crooked towers, a chip-shaped shell window and a low, turtle-sized room. Lumi is a small orange fox with a softly glowing tail, always mid-dig; Nova a sleek grey cat with sandy whiskers; Gully a round white seagull with a hopeful yellow beak; Pell a small olive-green sea turtle with a patterned shell and very kind, heavy-lidded eyes. Palette of sand gold, sea-glass green, pale blue and warm peach. Tender, still and hopeful.',
  scenes: [
    'The child finishing a grand sand palace with a shell door, a green sea-glass window and a spoon-carved staircase.',
    'A quiet wave curling around the palace and sliding away, leaving smooth shining sand.',
    'Lumi digging fast, sand flying; the child turned away, not ready.',
    'Nova laughing and shaking sand from her whiskers; the child not laughing.',
    'Gully the seagull flapping toward a striped café hut; the child staying put.',
    'The child alone beside the smooth wet place, small on the big beach.',
    'Pell the turtle arriving very slowly up the sand and sitting down beside the child.',
    'The child talking with hands showing the window and stairs; Pell listening; gentle waves.',
    'The child crying a little, Pell close by, still as a warm stone.',
    'The child standing up, lighter, asking Pell to help build again.',
    'Lumi digging a moat, Nova laughing at wobbly towers, Gully bringing a chip-shaped shell.',
    'A gloriously silly new palace at golden hour, Pell napping in a turtle-sized room.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'What should {name} put on top of the sand palace: a seaweed flag, or a shell crown?',
      options: [
        {
          icon: '🌿',
          label: 'Seaweed flag',
          line: 'On the very top, {name} put a seaweed flag.',
        },
        {
          icon: '🐚',
          label: 'Shell crown',
          line: 'On the very top, {name} put a crown of shells.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} and Pell build first: a tall tower, or a wiggly moat?',
      options: [
        {
          icon: '🏰',
          label: 'A tall tower',
          line: '{name} started with a tower, tall and a little crooked.',
        },
        {
          icon: '〰️',
          label: 'A wiggly moat',
          line: '{name} started with a moat, long and wiggly.',
        },
      ],
    },
  ],
} satisfies StarterStory;
