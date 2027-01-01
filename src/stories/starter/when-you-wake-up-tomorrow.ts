import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Pitter-pat. Rain, {name}.',
  'Tomorrow: sun. Not yet.',
  'Tomorrow: birds. Not yet.',
  'Tomorrow: puddles!',
  'A slow, slow snail.',
  'Shoes wait.',
  'A friend waits.',
  'Something new.',
  'Toast! Nova begs.',
  'It all waits.',
  'Nova sleeps.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Listen, {name}. Can you hear the rain on the roof? Pitter, patter. It’s time to sleep. Tomorrow is coming.',
  'When you wake up tomorrow, the sun will come up. It will shine into your room. But not yet.',
  'The birds will start to sing. Nova the cat will sit at the window and talk to them. But not yet.',
  'Tonight’s rain will make puddles outside. They will be waiting for your boots. Splash! But not yet.',
  'A snail will go for a walk up the garden wall. It will go very, very slowly.',
  'Your shoes will be by the door, side by side. They will be ready to go with you. But not yet.',
  'You will go to school. Your friend will save you a seat and wave to you.',
  'You will learn something new tomorrow. Maybe it will be a new word. Maybe it will be a new song.',
  'There will be warm toast with butter for breakfast. Nova will want a bite too!',
  'The sun, the birds, the puddles and the toast will all wait for you. You won’t miss any of it.',
  'Now even Nova is sleepy. She curls up in a soft, round ball. Shh.',
  'So close your eyes, {name}. When you open them, it will be tomorrow. Goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Listen, {name}. Can you hear it? Rain on the roof, pitter, patter. Tonight is almost done, and tomorrow is on its way.',
  'When you wake up tomorrow, the sun will stretch its long yellow arms over the rooftops and into your room. But not yet.',
  'The birds will tune up in the hedge, one note, then two. Nova the cat will sit at the window and chatter right back.',
  'Tonight’s rain will turn into puddles, round and shining like little mirrors, waiting for your boots to say hello. Splash.',
  'A snail will go for a slow, slow walk up the wet garden wall. It will take all morning. It does not mind.',
  'Your shoes will be waiting by the door, side by side, laces loose, ready to go wherever you go. But not yet.',
  'Your friend at school will save you a seat, the one with the wobbly leg, and wave both arms when you come in.',
  'There will be something new to learn tomorrow. A new word, or a new song, or a new way to count. Nobody knows yet.',
  'There will be warm toast, with butter melting in the middle. Nova will ask for the crust. Then ask again, louder.',
  'The sun, the birds, the puddles, the snail, your shoes, your friend, the toast. All of it will wait for you. It always does.',
  'Nova has been waiting for morning since tea time. Now even Nova gives up, and curls into a soft, round ball. Pitter… pat.',
  'So close your eyes now, {name}. Tomorrow is coming, quietly, the way it always comes. It will be there when you wake. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Listen, {name}. Can you hear it? Rain on the roof, pitter, patter, and rain in the gutter, gurgle, glug. Tonight is almost done now. And tomorrow is already on its way.',
  'When you wake up tomorrow, the sun will stretch. It will reach its long yellow arms over the rooftops, past the chimney, and in through the gap in your curtains. But not yet. Not yet.',
  'When you wake up tomorrow, the birds will tune up in the hedge by the gate. One sleepy note. Then two. Nova the cat will sit at the window, chattering back as if she knows the words.',
  'Tonight’s rain will turn into puddles, round and still and shining like little mirrors. They will lie on the path with the sky inside them, waiting for your boots to come and say hello.',
  'A snail will go for a slow, slow walk up the wet garden wall, one stone at a time. It will take all morning. It will leave a thin silver line behind, like a note that says, I was here.',
  'Your shoes will be waiting by the front door, side by side, laces loose and tongues out, ready to go wherever you decide to go tomorrow. Up the hill, or round the block. But not yet.',
  'Your friend at school will save you a seat, the one by the window with the wobbly leg. And keep looking at the classroom door. And when you walk in, your friend will wave both arms high in the air.',
  'There will be something new to learn tomorrow. Maybe a new word, long and fun to say. Or a new song. Or a new way to count to a hundred. Nobody knows yet. That is the best part.',
  'There will be warm toast for breakfast, crunchy at the edges, with butter melting into a little gold pool in the middle. Nova will ask for the crust. Politely. Then not politely. But not yet.',
  'The sun, the birds, the puddles, the snail. Your shoes, your friend, the new thing, the toast. Every bit of tomorrow will wait for you, patiently, all through the night. It always does.',
  'Nova has been waiting for breakfast since tea time, sitting by her bowl, staring at it. Now even Nova gives up. She turns around three times and curls into a soft, round ball. Pitter… patter… pat.',
  'So close your eyes now, {name}. Let your arms go heavy. Tomorrow is coming, quietly, the way it always comes, with the sun at the very front. It will be there when you wake. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Listen, {name}. Can you hear it? Rain on the roof, pitter, patter, and rain in the gutter, gurgle, glug. The street lamps are blurry and gold. Tonight is almost done now. And tomorrow is already on its way.',
  'When you wake up tomorrow, the sun will stretch. It will reach its long yellow arms over the wet rooftops, past the chimney pots, and in through the gap in your curtains to find your pillow. But not yet. Not yet.',
  'When you wake up tomorrow, the birds will tune up in the hedge by the gate. First one note, a little sleepy and croaky. Then two. And Nova the cat will sit at the window, chattering back as if she knows all the words.',
  'Tonight’s rain will turn into puddles, round and still and shining like little mirrors dropped on the path. Each one will hold a piece of sky inside it, and wait for your boots to come and say hello.',
  'A snail will go for a slow, slow walk up the wet garden wall, one mossy stone at a time. It will take the whole morning. It will leave a thin silver line shining behind it, like a note that says, quietly, I was here.',
  'Your shoes will be waiting by the front door, side by side, laces loose and tongues out, ready to go wherever you decide to go tomorrow. Up the hill, or round the block, or all the way to the park. But not yet.',
  'Your friend at school will save you a seat, the one by the window with the wobbly leg. And keep looking at the classroom door. And when you walk in, your friend will wave both arms high in the air.',
  'There will be something new to learn tomorrow. Maybe a new word, long and fun to say, like “marvelous.” Or a new song. Or a new way to count all the way to a hundred. Nobody knows yet. That is the best part.',
  'There will be warm toast for breakfast, crunchy at the edges, with butter melting slowly into a little gold pool in the very middle. Nova will ask for the crust. Politely, at first. Then not politely at all. But not yet.',
  'The sun, the birds, the puddles, the snail. Your shoes, your friend, the new thing, the toast. Every single bit of tomorrow will wait for you, patiently, quietly, all through the dark night. It always does.',
  'Nova has been waiting for breakfast since tea time, sitting by her bowl and staring at it very hard. Now even Nova gives up. She turns around three times and curls into a soft, round ball. Pitter… patter… pat. Then the hush.',
  'So close your eyes now, {name}. Let your arms go heavy and your toes go still. Tomorrow is coming, quietly, the way it always comes, with the sun right at the front. It will be there when you wake. Goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Listen, {name}. Can you hear it? Rain on the roof, pitter, patter, and rain running through the gutter, gurgle, glug. The street lamps outside are blurry and gold. Tonight is almost finished now. And tomorrow is already quietly on its way.',
  'When you wake up tomorrow, the sun will stretch. It will reach its long yellow arms over the wet, shining rooftops, past the crooked chimney pots, and in through the gap in your curtains to find your pillow. But not yet. Not yet.',
  'When you wake up tomorrow, the birds will tune up in the hedge by the gate, like a tiny orchestra. First one note, a little sleepy and croaky. Then two. And Nova the cat will sit at the window, chattering back as if she knows all the words.',
  'Tonight’s rain will turn into puddles, round and still and shining like little mirrors someone dropped along the path. Each one will hold a piece of the sky inside it, clouds and all, and wait for your boots to come and say hello.',
  'A snail will go for a slow, slow walk up the wet garden wall, one mossy stone at a time, taking the whole morning about it and not minding one bit. It will leave a thin silver line shining behind, like a note that says, I was here.',
  'Your shoes will be waiting by the front door, side by side, laces loose and tongues out, ready to go wherever you decide to go tomorrow. Up the steep hill, or round the block, or all the way to the park and back. But not yet.',
  'Your friend at school will save you a seat, the one by the window with the slightly wobbly leg. And keep glancing at the classroom door. And when you finally walk in, your friend will wave both arms high in the air, as if you’ve been gone a year.',
  'There will be something new to learn tomorrow. Maybe a new word, long and delicious to say, like “marvelous.” Or a new song. Or a new way to count all the way to a hundred. Nobody knows yet, not even your teacher. That is the very best part.',
  'There will be warm toast for breakfast, crunchy at the edges, with butter melting slowly into a little gold pool in the very middle. Nova will ask for the crust. Politely, at first, with one soft paw. Then not politely at all. But not yet. Not yet.',
  'The sun, the birds, the puddles, the snail. Your shoes, your friend, the new thing, the toast. Every single bit of tomorrow will wait for you, patiently and quietly, all through the long dark night. Nothing will start without you. It never does.',
  'Nova has been waiting for breakfast since tea time, sitting by her bowl and staring at it very hard, in case that helps. Now even Nova gives up. She turns around three slow times and curls into a soft, round ball. Pitter… patter… pat. Then only the hush.',
  'So close your eyes now, {name}. Let your arms go heavy and your toes go still. Tomorrow is coming, quietly, gently, the way it always comes, with the sun right at the front. It will be right there when you wake. Goodnight. Goodnight.',
];

export default {
  id: 'when-you-wake-up-tomorrow',
  title: 'When You Wake Up Tomorrow',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'tender-lyrical',
  touches: ['you-can-be', 'slow-down'],
  blurb:
    'On a rainy night, a slow, wondering list of everything waiting for {name} tomorrow: the stretching sun, the birds tuning up, puddles like mirrors, a saved seat at school. All of it will wait. Even Nova, who is very bad at waiting.',
  lesson: 'Tomorrow’s good things will still be there, so it is safe to rest tonight.',
  artStyle:
    'Hushed, dreamy picture-book art in soft pastel and watercolor on textured paper, with blurred rain-wet edges: a cozy bedroom on a rainy night with a gap in the curtains, warm lamplight and gold blurry street lamps outside, then gentle glimpses of tomorrow drawn as if through a misted window: a sun stretching over chimney pots, small birds on a hedge by a gate, round sky-filled puddles on a garden path, a snail with a silver trail on a mossy wall, two sneakers by a front door, a friend waving from a classroom, toast with a pool of butter. Nova, a soft gray cat with white paws and a hopeful stare, keeps turning up beside her empty food bowl until she finally sleeps curled at the foot of the bed. Plum, dusk blue and lamp gold for the night pages; pale butter yellow and leaf green for tomorrow. Each page a little dimmer and calmer.',
  scenes: [
    'A cozy bedroom on a rainy night; rain streaks on the window; the child in bed listening; Nova the cat staring at her empty bowl.',
    'A dream-glimpse of the morning sun stretching long yellow arms over wet rooftops and chimney pots.',
    'Small birds on a hedge by a garden gate; Nova at the window, chattering back.',
    'Round puddles on a garden path, each with a piece of sky and cloud inside.',
    'A snail climbing a mossy, rain-wet garden wall, leaving a silver line.',
    'Two small shoes side by side by a front door, laces loose.',
    'A friend at a classroom table by the window, saving a wobbly chair and waving both arms.',
    'A chalkboard with a new long word and a song sheet; question marks floating gently.',
    'Warm toast with butter melting into a gold pool; Nova’s paw reaching up for the crust.',
    'All of tomorrow’s things in a gentle row, softly glowing, waiting.',
    'Nova curled into a round ball at the foot of the bed, tail over her nose; rain slowing on the glass.',
    'The child asleep in the dim room; the first hint of dawn at the curtain edge.',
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
      ask: 'Which boots should {name} wear to the puddles tomorrow?',
      options: [
        {
          icon: '💛',
          label: 'Yellow boots',
          line: 'Yellow boots for {name}, then, for the biggest puddle by the gate. And beside the gate…',
        },
        {
          icon: '❤️',
          label: 'Red boots',
          line: 'Red boots for {name}, then, for the biggest puddle by the gate. And beside the gate…',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What new thing might {name} learn tomorrow?',
      options: [
        {
          icon: '🎶',
          label: 'How to whistle',
          line: 'Maybe {name} will learn to whistle. Maybe not on the first try. But first…',
        },
        {
          icon: '🐸',
          label: 'How to hop-skip',
          line: 'Maybe {name} will learn to hop-skip. Maybe not on the first try. But first…',
        },
      ],
    },
  ],
} satisfies StarterStory;
