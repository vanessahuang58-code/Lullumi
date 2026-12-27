import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bye-bye, playground!',
  'Whoosh! A mitten flies!',
  'Swing, swing, swing…',
  'Shh. Sleep tight, swing.',
  'Smooth, smooth, sandbox.',
  'Up? Down? Seesaw!',
  'Level. Sleep tight.',
  'Creak… round… stop.',
  'Plip. Last drip.',
  'Click! Lamp on.',
  'Whoosh into bed!',
  'Shh, goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'The sun is going down. Everyone goes home from the playground. {name} stops to wave goodnight. The playground can talk!',
  '“One more whoosh!” says the slide. Whoosh! Someone left a red mitten on it, and the mitten flies off!',
  'The mitten lands on a swing. Swish, swish. The swing goes back and forth. It can’t stop!',
  '{name} holds the swing. Slower, slower. Now it stops, and {name} takes the mitten. Shh, goodnight, sleep tight.',
  'The sandbox makes its sand nice and flat, like a blanket. Shh, goodnight, sleep tight.',
  'The seesaw goes up and down. Up? Down? It doesn’t know which way to sleep!',
  '{name} holds it so both sides are the same. Ahh. Now it can rest. Shh, goodnight, sleep tight.',
  'The merry-go-round goes slower and slower. Creak… stop. Shh, goodnight, sleep tight.',
  'One last drop of water falls from the fountain. Plip. But where can the red mitten sleep?',
  '{name} leaves the mitten by the gate. The lamp turns on. It will watch the mitten all night.',
  '{name} goes home. There’s time for one more whoosh, right into bed!',
  'Shh, goodnight, sleep tight, playground. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The sun is going down over the Hollyhock Street playground. Everyone has gone home. {name} stops at the gate to wave goodnight.',
  'But the slide is a show-off. “One last whoosh!” it says. Whoosh! Down zooms a forgotten red mitten, and off the end it flies!',
  'The red mitten lands on a swing. Swish, swish, swish! The swing swoops back and forth and can’t stop. Nobody can sleep!',
  'Slower… slower… slower. The swing hangs still at last, and {name} holds the little red mitten. Shh, goodnight, sleep tight.',
  'The sandbox smooths its sandy blanket, all except one lumpy castle. It tucks the castle in, too. Shh, goodnight, sleep tight.',
  'The seesaw can never make up its mind. Up? Down? Up? Down? Clunk, clunk! “Which way do I sleep?” it groans.',
  '{name} puts a hand on the seesaw and holds it level, flat and still. “Like this,” says {name}. Ahh. Shh, goodnight, sleep tight.',
  'The roundabout turns slower and slower. Creak… creak… stop. It gives one sleepy squeak. Shh, goodnight, sleep tight.',
  'The water fountain gives one last drip. Plip. The red mitten needs a place to wait for morning.',
  'The lamp post clicks on, warm and yellow, to watch over the mitten all night. The gate creaks closed. Shh.',
  'At home, {name} does one last whoosh of the day, straight down the hall and right into bed.',
  'Slide, swings, sandbox, seesaw, roundabout, all asleep. Shh, goodnight, sleep tight. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'The sun is going down, pink and orange, over the Hollyhock Street playground. Everyone has gone home for dinner. {name} stops at the gate to wave goodnight.',
  'But the slide is a show-off, and it always wants one more turn. “One last whoosh!” it says. Whoosh! Down zooms a forgotten red mitten, and right off the end it flies!',
  'The red mitten lands, flop, on a swing. Swish, swish, swish! The swing swoops back and forth and can’t stop, and the chains go jingle, jingle. Nobody can sleep!',
  'Slower… slower… slower. The swing hangs still at last, and {name} picks up the little red mitten. It has a hole in the thumb. Shh, goodnight, sleep tight.',
  'The sandbox smooths its sandy blanket, flat and soft, all except one lumpy castle with a flag made of a lolly stick. It tucks the castle in, too. Shh, goodnight, sleep tight.',
  'The seesaw can never, ever make up its mind. Up? Down? Up? Down? Clunk, clunk, clunk! “Which way do I sleep?” it groans. “I’ve been wondering for years.”',
  '{name} puts a hand on the middle of the seesaw and holds it level, flat and still. “Not up, not down,” says {name}. “Just like this.” Ahh. Shh, goodnight, sleep tight.',
  'The roundabout turns slower and slower, the way a top does at the end. Creak… creak… stop. It gives one sleepy squeak. Shh, goodnight, sleep tight.',
  'The water fountain gives one last drip. Plip. Then it’s quiet. But the red mitten still needs a safe place to wait until its owner comes back in the morning.',
  'The lamp post clicks on, warm and yellow, to watch over the mitten all night long. The gate creaks closed. The birds fluff up in the hedge. Shh.',
  'At home, {name} has a bath, brushes teeth, and does one last whoosh of the day, straight down the hall in socks and right into bed.',
  'Slide, swings, sandbox, seesaw, roundabout, fountain, all asleep in the dark. The mitten waits under the lamp. Shh, goodnight, sleep tight. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'The sun is going down, pink and orange, over the Hollyhock Street playground. Everyone has gone home for dinner, and the last scooter has rattled away. {name} stops at the gate to wave goodnight.',
  'But the slide is a show-off, and it always wants one more turn. “One last whoosh!” it says. Whoosh! Down zooms a forgotten red mitten, faster than any child ever went, and right off the end it flies!',
  'The red mitten lands, flop, on a swing. Swish, swish, swish! The swing swoops back and forth and can’t stop, and its chains go jingle, jingle, jingle. Nobody on the playground can sleep!',
  'Slower… slower… slower. The swing hangs still at last, and {name} picks up the little red mitten. It is small and soft, with a hole in the thumb. Shh, goodnight, sleep tight.',
  'The sandbox smooths its sandy blanket, flat and soft, all except one lumpy castle with a flag made from a lolly stick. It doesn’t knock the castle down. It tucks it in, too. Shh, goodnight, sleep tight.',
  'The seesaw can never, ever make up its mind. Up? Down? Up? Down? Clunk, clunk, clunk! “Which way do I sleep?” it groans. “I’ve been wondering about it for years.”',
  '{name} puts a hand on the middle of the seesaw and holds it level, flat and still, like a sleepy shelf. “Not up, not down,” says {name}. “Just like this.” Ahh. Shh, goodnight, sleep tight.',
  'The roundabout turns slower and slower, the way a spinning top does at the very end. Creak… creak… creak… stop. It gives one sleepy squeak. Shh, goodnight, sleep tight.',
  'The water fountain gives one last drip. Plip. Then everything is quiet. But the red mitten still needs a safe place to wait until its owner comes back in the morning, looking for it.',
  'The lamp post clicks on, warm and yellow, to watch over the mitten all night long. The gate creaks closed. The sparrows fluff up their feathers in the hedge. Shh.',
  'At home, {name} has a bath, brushes teeth, and does one last whoosh of the day, straight down the hall in slippery socks and right into bed. The slide would be proud.',
  'Slide, swings, sandbox, seesaw, roundabout, fountain, all asleep in the dark. The mitten waits under the lamp. Shh, goodnight, sleep tight. Goodnight, {name}. Sleep tight.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'The sun is going down, pink and orange, over the Hollyhock Street playground. Everyone has gone home for dinner, and the last scooter has rattled away round the corner. {name} stops at the gate to wave goodnight to everything.',
  'But the slide is a show-off, and it always wants one more turn. “One last whoosh!” it says, shining in the sunset. Whoosh! Down zooms a forgotten red mitten, faster than any child ever went, and right off the end it flies!',
  'The red mitten lands, flop, on the middle swing. Swish, swish, swish! The swing swoops back and forth and can’t stop, and its chains go jingle, jingle, jingle. With all that noise, nobody on the playground can sleep!',
  'Slower… slower… slower. The swing hangs still at last, and {name} picks up the little red mitten. It is small and soft, with a hole in the thumb, and it smells a bit like strawberry yogurt. Shh, goodnight, sleep tight.',
  'The sandbox smooths its sandy blanket, flat and soft, all except one lumpy castle with a flag made from a lolly stick. It doesn’t knock the castle down, because someone worked hard on it. It tucks it in, too. Shh, goodnight, sleep tight.',
  'The seesaw can never, ever make up its mind. Up? Down? Up? Down? Clunk, clunk, clunk! “Which way do I sleep?” it groans. “I’ve been wondering about it for years, and I still don’t know.”',
  '{name} puts a hand on the middle of the seesaw and holds it level, flat and still, like a sleepy shelf. “Not up, not down,” says {name}. “Just like this. Right in the middle.” Ahh. Shh, goodnight, sleep tight.',
  'The roundabout turns slower and slower, the way a spinning top does at the very end, wobbling a little. Creak… creak… creak… stop. It gives one small, sleepy squeak. Shh, goodnight, sleep tight.',
  'The water fountain gives one last drip. Plip. Then everything is quiet. But the red mitten still needs a safe place to wait until its owner comes back in the morning, worried, looking everywhere for it.',
  'The lamp post clicks on, warm and yellow, to watch over the mitten all night long, like a grown-up leaving the hall light on. The gate creaks closed. The sparrows fluff up their feathers in the hedge. Shh.',
  'At home, {name} has a bath, brushes teeth, and does one last whoosh of the day, straight down the hall in slippery socks and right into bed. Somewhere down the street, the slide would be very proud.',
  'Slide, swings, sandbox, seesaw, roundabout, fountain, all asleep in the dark, and the little red mitten waiting under the lamp. Shh, goodnight, sleep tight, playground. Goodnight, {name}. Sleep tight.',
];

export default {
  id: 'goodnight-playground',
  title: 'Goodnight, Playground',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'sleepy-machines',
  touches: ['slow-down', 'objects-with-feelings'],
  blurb:
    'At sunset, the Hollyhock Street playground gets ready for bed, but the show-off slide wants one last whoosh, and a forgotten red mitten sets the swings swaying. {name} helps tuck in every swing, sandbox and seesaw. Shh, goodnight, sleep tight.',
  lesson: 'Winding down slowly, one thing at a time, helps everyone rest.',
  artStyle:
    'Warm, grainy colored-pencil and soft pastel drawings on toned paper, like a cozy sketchbook at dusk: a city playground with a shiny silver slide, three swings on jingly chains, a wooden sandbox with a lumpy castle and a lolly-stick flag, a green seesaw, a red roundabout, a stone water fountain, an old curly lamp post and an iron gate, all with gentle faces drawn into their shapes (the slide has a cheeky grin, the seesaw raised worried eyebrows). A small red mitten with a hole in the thumb appears on most pages. The sky moves from pink and orange to lavender to deep blue as the pages turn, and the lines get softer and sleepier. Calm, funny and tender.',
  scenes: [
    'Sunset over the Hollyhock Street playground; {name} waving at the gate.',
    'The grinning slide launching a red mitten off the end.',
    'The red mitten on a swing swooping back and forth.',
    'The swing hanging still; {name} holding the mitten.',
    'The sandbox smoothing its sand around a lumpy castle with a lolly-stick flag.',
    'The worried seesaw clunking up and down.',
    '{name} holding the seesaw perfectly level.',
    'The roundabout slowing to a stop.',
    'The water fountain giving one last drip; the mitten in {name}’s hand.',
    'The lamp post glowing over the mitten; the gate closing.',
    '{name} sliding down the hall in socks into bed.',
    'The dark, sleeping playground with the mitten under the lamp.',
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
      ask: 'How should {name} help the swaying swing: hold the chains gently, or hum a slow song?',
      options: [
        {
          icon: '🤲',
          label: 'Hold the chains',
          line: '{name} holds the cold chains gently.',
        },
        {
          icon: '🎵',
          label: 'Hum a slow song',
          line: '{name} hums a slow, swaying song.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Where should {name} leave the red mitten for its owner: on the gate post, or on the bench?',
      options: [
        {
          icon: '🚪',
          label: 'On the gate post',
          line: '{name} pops the red mitten on top of the gate post.',
        },
        {
          icon: '🪑',
          label: 'On the bench',
          line: '{name} lays the red mitten on the bench, right in the middle.',
        },
      ],
    },
  ],
} satisfies StarterStory;
