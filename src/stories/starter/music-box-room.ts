import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Here is the music box.',
  'Ting, ting. A tiny door.',
  'Here is {name}, inside.',
  'Here is the dancer.',
  'Here are the lamps.',
  'Here is the little clock.',
  'Tick… … tock. Late!',
  'Goodnight, lamps.',
  'Goodnight, curtains.',
  'Goodnight, dancer.',
  'Goodnight, little clock.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is a little blue music box. It has a gold key. When you turn the key, it plays a song.',
  '{name} turns the key. Click, click. Ting, ting. The box opens. Look! There’s a tiny door inside.',
  '{name} goes in the tiny door. Now {name} is in a tiny, quiet room.',
  'There’s a dancer in the room. She turns slowly, round and round, to the music.',
  'There are three tiny lamps. There are soft curtains. They sway to the music too.',
  'There’s a little clock on the wall. Tick… … tock. It’s always a little bit late.',
  'The dancer is so sleepy. She can rest when the song ends. But the clock is late, so the song starts again and again!',
  '{name} will help everyone go to sleep. Goodnight, tiny lamps. One, two, three. Now their light is low.',
  'Goodnight, soft curtains. They sway one more time. Then they’re still.',
  'Goodnight, dancer. The music gets slower and slower. She turns one last time. Then she stops, and she smiles.',
  'Goodnight, little clock. {name} waits. Tick… … … tock. It’s late again. But now it’s asleep too.',
  'The music box closes. {name} is back in bed, warm and cozy. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is the music box on the shelf by the bed, painted blue, with a little gold key in its side.',
  '{name} turns the key. Click, click, click. The lid opens. Ting, ting, ting. And here is a tiny door.',
  'Here is {name}, stepping through the tiny door, into a tiny room where the music is coming from.',
  'Here is the dancer, in a skirt like a pink petal, turning slowly round and round on one toe.',
  'Here are three tiny lamps, no bigger than peas, and tiny plum curtains, swaying in time with the tune.',
  'Here is a little clock, no bigger than a ladybird. Tick… … tock. It is always one tick late.',
  'The dancer yawns. “When the song ends, I can rest. But the clock is always late, so the song starts over.”',
  'So {name} helps everyone get ready, slowly. Goodnight, tiny lamps. One, two, three. Each one glows dimmer.',
  'Goodnight, tiny curtains. Sway… sway… and the curtains fold quietly, and are still.',
  'Goodnight, dancer. The tune plays slower and slower. The dancer turns once more, and stops, and smiles.',
  'Goodnight, little clock. {name} waits. And waits. Tick… … … tock. Late, as always. Now it’s asleep.',
  'Here is {name}’s own bed, and here is {name}, tucked in. The lid closes softly. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is the music box on the shelf by the bed, painted the blue of evening, with stars on the lid and a little gold key in its side.',
  '{name} turns the key. Click, click, click. The lid lifts. Ting, ting, ting, goes the tune. And here, behind the mirror, is a tiny door.',
  'Here is {name}, stepping through the tiny door, into a tiny room where everything is small and soft and the music is coming from the floor.',
  'Here is the dancer, in a skirt like a pink petal, arms in a circle, turning slowly round and round on one toe, in front of the little mirror.',
  'Here are three tiny lamps, no bigger than peas, glowing like warm honey. Here are the tiny plum curtains, swaying in time, though there is no wind.',
  'Here is a little clock, no bigger than a ladybird, on a table the size of a button. Tick… … tock. It is always, always one tick late.',
  'The dancer yawns behind one hand. “When the song ends, I can rest,” she says. “But the clock is always late, so it never knows the song is over. And off we go again.”',
  'So {name} has an idea: everyone will get ready for sleep, slowly, one by one. Goodnight, tiny lamps. One, two, three. Each lamp glows a little dimmer.',
  'Goodnight, tiny curtains. Sway… sway… and the curtains fold their velvet quietly together, and are still.',
  'Goodnight, dancer. The tune plays slower, and slower, and then its very last ting. The dancer turns once more, stops, and smiles.',
  'Goodnight, little clock. {name} waits patiently. And waits. Tick… … … tock. “Goodnight,” says the clock, a little late, as always. And now it’s asleep.',
  'Here is {name}’s own bed, and here is {name}, warm and tucked in. On the shelf, the blue lid closes softly. Goodnight, music box. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is the music box on the shelf by the bed, painted the soft blue of evening, with silver stars on the lid and a little gold key in its side, waiting to be turned.',
  '{name} turns the key. Click, click, click. The lid lifts. Ting, ting, ting, goes the tune, small and clear. And here, behind the round mirror, is a tiny door, open just a crack.',
  'Here is {name}, stepping through the tiny door, into a tiny room where everything is small and soft, and the music is coming up gently through the floor.',
  'Here is the dancer, in a skirt like a pink petal, arms in a circle over her head, turning slowly round and round on one toe in front of the little mirror.',
  'Here are three tiny lamps, no bigger than peas, glowing like drops of warm honey. Here are the tiny plum curtains, swaying in time with the tune, though there is no wind at all.',
  'Here is a little clock, no bigger than a ladybird, on a table the size of a button. Tick… … tock. It is a very kind clock, but it is always, always one tick late.',
  'The dancer yawns behind one hand. “When the song ends, I can rest,” she says. “But the clock is always late, so it never notices the song is over. It ticks, the song starts again, and off I go.”',
  'So {name} has a gentle idea: everyone will get ready for sleep, slowly, one by one, so the clock can keep up. Goodnight, tiny lamps. One, two, three. Each glows a little dimmer.',
  'Goodnight, tiny curtains. Sway… sway… and the curtains fold their velvet quietly together, like hands in a lap, and are still.',
  'Goodnight, dancer. The tune plays slower, and slower, and then its very last ting floats up and away. The dancer turns once more, stops, and smiles a sleepy smile.',
  'Goodnight, little clock. {name} waits patiently, the way you wait for a snail. And waits. Tick… … … tock. “Goodnight,” says the clock, a little late, as always. And now it’s asleep.',
  'Here is {name}’s own bed, and here is {name}, warm and tucked in with eyes nearly closed. On the shelf, the blue lid closes softly. Goodnight, music box. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Here is the music box on the shelf by the bed, painted the soft blue of evening, with silver stars on the lid and a little gold key in its side. It has been waiting all day to be turned.',
  '{name} turns the key. Click, click, click. The lid lifts. Ting, ting, ting, goes the tune, small and clear as raindrops on a window. And here, behind the round mirror, is a tiny door, open just a crack.',
  'Here is {name}, stepping through the tiny door, into a tiny room where everything is small and soft. Under the floor, a little drum turns, and its pins pluck a metal comb. That is where the music comes from.',
  'Here is the dancer, in a skirt like a pink petal, arms in a circle over her head, turning slowly round and round on one toe in front of the little mirror, so there are two dancers turning.',
  'Here are three tiny lamps, no bigger than peas, glowing like drops of warm honey on lace-covered tables. Here are the tiny plum curtains with gold tassels, swaying in time, though there is no wind at all.',
  'Here is a little clock, no bigger than a ladybird, on a table the size of a button. Tick… … tock. It is a very kind and very careful clock, but it is always, always one tick late for everything.',
  'The dancer yawns behind one hand. “When the song ends, I can rest,” she says. “But the clock is always late, so it never notices the song is over. It ticks, the song starts again, and round I go.”',
  'So {name} has a gentle idea: everyone will get ready for sleep slowly, one by one, so slowly that even a late clock can keep up. Goodnight, tiny lamps. One, two, three. Each one glows a little dimmer.',
  'Goodnight, tiny curtains. Sway… sway… and the curtains fold their velvet quietly together, like two hands resting in a lap, and they are still.',
  'Goodnight, dancer. The tune plays slower, and slower, and then its very last ting floats up and away like a bubble. The dancer turns once more, stops, lowers her arms, and smiles a sleepy smile.',
  'Goodnight, little clock. {name} waits patiently, the way you wait for a snail to cross a path. And waits. Tick… … … tock. “Goodnight,” says the clock, a little late, as always. And now, at last, it’s asleep.',
  'Here is {name}’s own bed, and here is {name}, warm and tucked in, with eyes nearly closed. On the shelf, the blue lid closes softly. Goodnight, music box. Goodnight, room. Goodnight, {name}. (Tock.)',
];

export default {
  id: 'music-box-room',
  title: 'The Music Box Room',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'hushed-list',
  touches: ['tiny-world', 'slow-down'],
  blurb:
    '{name} steps through a tiny door inside a music box, where a sleepy dancer can’t rest because the little clock is always one tick late.',
  lesson: 'Going slowly, and waiting kindly, helps everyone rest.',
  artStyle:
    'Hushed, velvety pastel and soft gouache on warm grey paper, like an old lullaby book: deep evening blues and plum, with small pools of honey-gold light. The music box is painted evening blue with silver stars and a gold key; inside is a doll-sized room with three pea-sized lamps on lace-covered tables, plum velvet curtains with gold tassels, a round mirror, a little brass drum and comb glimpsed under a glass floor, and a clock no bigger than a ladybird with a kind, worried face and one hand always a little behind. The dancer is a small figure in a pink petal skirt with a soft bun. {name} wears star pajamas. Each page grows a little darker and quieter, the lamps dimming one by one, until the last page is almost all soft shadow and one glow. Calm, cozy, still.',
  scenes: [
    'A blue music box with silver stars on a shelf by the bed.',
    '{name} turning the gold key; the lid open, a tiny door behind the mirror.',
    '{name} stepping into the tiny room; a drum and comb glimpsed under the floor.',
    'The dancer in a pink petal skirt turning before the mirror.',
    'Three pea-sized lamps and plum velvet curtains swaying.',
    'A clock no bigger than a ladybird on a button-sized table, one tick behind.',
    'The dancer yawning; the clock ticking late and the song starting again.',
    '{name} whispering to the lamps as they dim one by one.',
    'The curtains folding together, still.',
    'The dancer stopped and smiling, the last note floating up.',
    '{name} waiting patiently beside the little clock as it finally says tock.',
    '{name} asleep in bed; the music box lid closed on the shelf.',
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
      ask: 'How should {name} go through the tiny door: on tiptoe, or with a little bow?',
      options: [
        {
          icon: '🩰',
          label: 'On tiptoe',
          line: '{name} goes in on tiptoe, soft as a moth.',
        },
        {
          icon: '🙇',
          label: 'With a little bow',
          line: '{name} gives a little bow and goes in.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} start the goodnights: with a whisper, or with a slow wave?',
      options: [
        {
          icon: '🤫',
          label: 'With a whisper',
          line: '{name} whispers, softer than a feather.',
        },
        {
          icon: '👋',
          label: 'With a slow wave',
          line: '{name} waves a slow, small wave.',
        },
      ],
    },
  ],
} satisfies StarterStory;
