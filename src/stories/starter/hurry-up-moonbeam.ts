import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bye, Mama Owl!',
  'Hurry up, Moonbeam!',
  'Hello, {name}!',
  'Rustle! Just a moth.',
  'Smell a flower…',
  '…blow a feather.',
  'Toot! Breathe. Okay.',
  'Ooh, a button!',
  'HURRY UP HOME!',
  'Shh… Mama’s back!',
  '“I always come back.”',
  'Everyone’s home. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Bobbin was a baby owl. He wanted a night-light. So Mama Owl flew off to fetch him a glowing moonbeam.',
  'Mama was gone a long time. Bobbin was so worried that he puffed up like a ball. “Hurry up, Moonbeam, hurry up home!”',
  'Along came {name} and sat by the nest. “I’ll stay with you until Mama comes home.”',
  'Rustle, rustle! Was it Mama? No, just a moth. Bobbin puffed up even bigger. “Hurry up home!”',
  '“I know a way to feel better,” said {name}. “Breathe in slow, like smelling a flower.”',
  '“Now breathe out slow, like blowing a feather.” Bobbin did it. He got smaller. He felt a little better.',
  'Toot! What was that? Just a train, far away. Bobbin started to puff up. But then he breathed slowly, all by himself.',
  'And where was Mama Owl? She had stopped to look at something shiny under a tree. It was a blue button!',
  'Mama is still not home. Shout it all together: “Hurry up, Moonbeam, hurry up home!”',
  'Owls fly without a sound. So nobody heard her, but there she was! Mama was home, with the glowing moonbeam in a jar.',
  '“You took so long!” said Bobbin. “I know,” said Mama. “But I always come back. Always, always.”',
  'The moonbeam glowed, a soft little night-light. Goodnight, Bobbin. Goodnight, {name}. Everyone’s home.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'High in the oak on Fernbrake Hill, Mama Owl said, “Snuggle down, still. I’ll fetch a moonbeam to glow till day.” And off she flew, away, away.',
  'Bobbin puffed up, round as a ball. Where was Mama? Not there at all! He hooted, small and all alone: “Hurry up, Moonbeam, hurry up home!”',
  'Along came {name}, quiet and kind, and sat by the nest with a cozy mind. “I’ll stay with you,” said {name}. “Let’s rest.” But Bobbin stayed puffed in his nest.',
  'Rustle, rustle! Was it she? No, just a moth on the twig of the tree. Bobbin puffed bigger: “Hurry up home!”',
  '“Try this,” said {name}. “Breathe in slow, like smelling a flower. Ready? Go.”',
  '“Then out, like blowing a feather away.” And Bobbin’s puff began to sway, and shrink, and settle, soft and small.',
  'Toot! went a train. Bobbin started to puff, then breathed, all by himself. “I’m okay. That’s enough.”',
  'And Mama? She’d stopped. Oh, dear me! She’d spotted a button under a tree. Mama can never pass something shiny!',
  'Shout it with them, you’re not alone: “Hurry up, Moonbeam, hurry up home!”',
  'Not a flap, not a sound: owl wings are quiet. Mama landed, a moonbeam glowing in a jar.',
  '“You took so long!” “I found this, it’s blue. But I always, always come back to you.”',
  'The moonbeam glowed, a soft night-light. “Goodnight, Mama.” “Goodnight, {name}.” Hush now. Everyone’s home.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'High in the oak on Fernbrake Hill, the leaves were hushed, the night was still. Mama Owl smoothed Bobbin’s bed. “I’ll fetch you a moonbeam,” Mama said. And off she flew.',
  'Bobbin waited. One. Two. Three. “Where is Mama? Where can she be?” He puffed his feathers, round and wide, then hooted, small and all alone: “Hurry up, Moonbeam, hurry up home!”',
  'Along came {name}, quiet and kind, with a cozy plan and a calming mind. {name} sat down beside the nest. “I’ll keep you company. You can rest.” But Bobbin stayed a worried ball.',
  'Rustle, rustle! Wings? Was it she? No, just a moth on a twig of the tree. Bobbin puffed bigger, twice his size, and hooted out with big round eyes: “Hurry up, Moonbeam, hurry up home!”',
  '“Let’s try something,” said {name}. “Here’s how. Breathe in slow, like smelling a flower. Now breathe out slow, like blowing a feather. In and out, we’ll do it together.”',
  'In went the breath of a flower, sweet. Out went a feather, soft and neat. And one by one, each fluffed-up feather settled down. They breathed together.',
  'Toot-toot! went a train down the valley line. Bobbin puffed, then breathed: in, out. Fine. A flower, a feather, he did it alone, then whispered, “Hurry up, Moonbeam, hurry up home.”',
  'And where was Mama? Oh, dear me! She’d spotted a button under a tree. Mama Owl can’t pass a shiny thing. She tucked it, quick, beneath her wing, and grabbed the moonbeam, glimmering.',
  'Back in the oak, the two of them sang, and through the dark the chorus rang. Shout it with them, you’re not alone: “HURRY UP, MOONBEAM, HURRY UP HOME!”',
  'Not a flap, not a swish, not a sound, for owl wings are quiet all the way round. Mama landed, soft as snow, with a moonbeam in a jar, aglow.',
  '“You took so long!” Bobbin said. Mama laughed and kissed his head. “I stopped for a button, shiny and blue. But I always, always come back to you.”',
  'The moonbeam glowed, a gentle light. “Goodnight, Mama.” “Bobbin, goodnight.” {name} curled up, cozy and warm. No more puffing, no more storm. Hush now. Everyone’s home.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'High in the oak on Fernbrake Hill, the leaves were hushed, the night was still. Mama Owl smoothed Bobbin’s bed. “I’ll fetch a moonbeam for you,” she said, “a little light to glow till day.” And off she flew, away, away.',
  'Bobbin waited. One. Two. Three. “Where is Mama? Where can she be?” He puffed his feathers, round and wide, the way owls do when they’re worried inside, then hooted, small and all alone: “Hurry up, Moonbeam, hurry up home!”',
  'Along came {name}, quiet and kind, with a cozy plan and a calming mind. {name} sat down beside the nest. “I’ll keep you company. You can rest.” Bobbin peeped out, a fluffy ball, too puffed and worried to rest at all.',
  'Rustle, rustle! Wings? Was it she? No, just a moth on a twig of the tree. Bobbin puffed bigger, twice his size, with two round, worried, watery eyes, and hooted, wobbly in his tone: “Hurry up, Moonbeam, hurry up home!”',
  '“Let’s try something,” said {name}. “Here’s how. First breathe in slow, like smelling a flower. Now breathe out slow, like blowing a feather far across the meadow. In and out, we’ll do it together.”',
  'In went the breath of a flower, sweet. Out went a feather, soft and neat. And one by one, each fluffed-up feather settled down, and smoothed together. Smaller, smoother, snug in his nest, Bobbin’s heart had a little rest.',
  'Toot-toot! went a train down the valley line. Bobbin puffed, then breathed: in, out. Fine. A flower, a feather, he did it alone, then whispered calmly, “Hurry up, Moonbeam, hurry up home.”',
  'And where was Mama? Oh, dear me! She’d spotted a button under a tree. Mama Owl can’t pass a shiny thing, a bottle cap, a lost key ring. She tucked the button beneath her wing, and grabbed the moonbeam, glimmering.',
  'Back in the oak, the two of them sang, and through the dark the chorus rang. Shout it with them, you’re not alone, as loud as the biggest owl you’ve known: “HURRY UP, MOONBEAM, HURRY UP HOME!”',
  'Not a flap, not a swish, not a sound, for owl wings are quiet all the way round. So nobody heard her, high or low, till Mama landed, soft as snow, with a moonbeam in a jar, aglow.',
  '“You took so long!” Bobbin said. Mama laughed and kissed his head. “I stopped for a button, shiny and blue. It’s for your collection. It’s for you. But I always, always come back to you.”',
  'The moonbeam glowed, a gentle light. “Goodnight, Mama.” “Bobbin, goodnight.” {name} curled up, cozy and warm. No more puffing, no worried storm. Hush now, oak tree. Hush now, hill. Everyone’s home, and the night is still.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'High in the oak on Fernbrake Hill, the leaves were hushed, the night was still. Mama Owl smoothed Bobbin’s downy bed. “I’ll fetch a moonbeam for you,” she said, “a little night-light to glow till day. So snuggle down, I’m on my way.” And off she flew, away, away.',
  'Bobbin waited. One. Two. Three. “Where is Mama? Where can she be?” He puffed his feathers, round and wide, the way owls do when they’re worried inside, until he looked like a dandelion clock. Then he hooted, small and all alone: “Hurry up, Moonbeam, hurry up home!”',
  'Along came {name}, quiet and kind, with a cozy plan and a calming mind, and climbed the ladder of knobbly bark. {name} sat down beside the nest. “I’ll keep you company. You can rest.” Bobbin peeped out, a fluffy ball, too puffed and worried to rest at all.',
  'Rustle, rustle! Wings? Was it she? No, just a moth on a twig of the tree, who blinked and said, “Excuse me, please,” and fluttered off between the leaves. Bobbin puffed bigger, twice his size, and hooted, wobbly in his tone: “Hurry up, Moonbeam, hurry up home!”',
  '“Let’s try something,” said {name}. “Here’s how. First breathe in slow, like smelling a flower, the sweetest one in the whole wide meadow. Now breathe out slow, like blowing a feather, far, far away. In and out, we’ll do it together.”',
  'In went the breath of a flower, sweet. Out went a feather, soft and neat. And one by one, each fluffed-up feather settled down and smoothed together. Smaller, smoother, snug in his nest, Bobbin’s fast little heart had a little rest.',
  'Toot-toot! went a train down the valley line, its windows twinkling, one by one. Bobbin started to puff, then breathed: in, out. Fine. A flower, a feather, he did it alone, then whispered, quite calmly, “Hurry up, Moonbeam, hurry up home.”',
  'And where was Mama? Oh, dear me! She’d spotted a button under a tree. Mama Owl can’t pass a shiny thing: a bottle cap, a spoon, a lost key ring. Her nest is full of them. She tucked the button beneath her wing, and grabbed the moonbeam, glimmering.',
  'Back in the oak, the two of them sang, and through the dark the chorus rang, over the hill and the sleeping town, and the train, and the moth, and the meadow down. Shout it with them, you’re not alone: “HURRY UP, MOONBEAM, HURRY UP HOME!”',
  'Not a flap, not a swish, not a sound, for owl wings are made with soft, fringed edges, quiet all the way round. So nobody heard her, high or low, till Mama landed, soft as snow, with a moonbeam in a jar, aglow.',
  '“You took so long!” Bobbin said. Mama laughed and kissed his head. “I stopped for a button, shiny and blue. It’s for your collection, just for you. I might stop for buttons. I might stop for two. But I always, always come back to you.”',
  'The moonbeam glowed, a gentle light, and the button shone beside it, bright. “Goodnight, Mama.” “Bobbin, goodnight.” {name} curled up, cozy and warm. No more puffing, no worried storm. Hush now, oak tree. Hush now, hill. Everyone’s home, and the night is still.',
];

export default {
  id: 'hurry-up-moonbeam',
  title: 'Hurry Up, Moonbeam!',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'rhyme-chant',
  touches: ['feelings-strategy', 'shout-along'],
  blurb:
    'Baby owl Bobbin is tucked in, but Mama Owl is out fetching a moonbeam for his night-light, and she’s taking SO long. {name} keeps Bobbin company with a slow-breathing trick, while everyone shouts, “Hurry up, Moonbeam, hurry up home!”',
  lesson: 'When you’re worried, breathe slow, and remember that the people who love you come back.',
  artStyle:
    'Rich, velvety linocut-style prints with soft watercolor washes underneath, in midnight blue, moss green and warm honey gold, with carved textures in the bark, leaves and feathers. A huge old oak tree on Fernbrake Hill with a cozy hollow nest lined with moss, overlooking a sleeping valley town and a little train with lit windows. Bobbin is a tiny round baby owl with cream fluff, enormous amber eyes and tufts that stick up, who puffs up into a perfect fluffy ball when worried. Mama Owl is a big, soft, tawny owl with spectacles of pale feathers round her eyes and a nest full of collected shiny things (bottle caps, a spoon, a key ring). The moonbeam glows silver-white inside a little glass jar. A polite brown moth appears on the fourth page. The refrain is hand-lettered big and bold whenever it returns.',
  scenes: [
    'Mama Owl leaving the oak hollow; Bobbin tucked in the nest.',
    'Bobbin puffed into a fluffy ball, staring into the dark.',
    '{name} climbing the knobbly bark to sit beside the nest.',
    'A polite brown moth on a twig; Bobbin puffed twice his size.',
    '{name} breathing in slowly, pretending to smell a flower.',
    'Bobbin’s feathers settling smooth as he breathes out.',
    'A little lit-up train in the valley; Bobbin breathing calmly alone.',
    'Mama Owl under a tree, spotting a shiny blue button.',
    '{name} and Bobbin hooting the chorus into the night, big hand-lettered words.',
    'Mama Owl landing silently with a glowing moonbeam in a jar.',
    'Mama kissing Bobbin’s head and giving him the blue button.',
    'The moonbeam night-light glowing; {name}, Bobbin and Mama asleep.',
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
      ask: 'What should {name} give Bobbin to snuggle: a soft grey feather, or a blanket of moss?',
      options: [
        {
          icon: '🪶',
          label: 'A soft feather',
          line: '{name} tucks a soft grey feather round Bobbin.',
        },
        {
          icon: '🌿',
          label: 'A moss blanket',
          line: '{name} tucks a blanket of moss round Bobbin.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} and Bobbin wait now: count the stars, or listen for wings?',
      options: [
        {
          icon: '⭐',
          label: 'Count the stars',
          line: '{name} and Bobbin count the stars: one, two, three.',
        },
        {
          icon: '👂',
          label: 'Listen for wings',
          line: '{name} and Bobbin listen for wings, very still.',
        },
      ],
    },
  ],
} satisfies StarterStory;
