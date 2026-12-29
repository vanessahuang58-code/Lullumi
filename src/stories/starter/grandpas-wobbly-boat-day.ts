import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Grandpa’s old boat!',
  '“Perfectly fine!” Hmm.',
  'Wibble, wobble.',
  'Round and round!',
  'Glug. A leak!',
  'Scoop, {name}, scoop!',
  'A duck moves in.',
  'Stuck. Oh, Grandpa.',
  'Pockets! A cork!',
  'Oats for the duck.',
  'Picnic on the pond!',
  'A perfectly fine day.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Grandpa has an old boat. Today he takes it out of the shed. He wants to go on the pond with {name}.',
  '“Is the boat okay?” asks {name}. “It’s perfectly fine!” says Grandpa. His vest has lots and lots of pockets. They’re full of things.',
  'They go out on the pond. Wibble, wobble! The boat is very wobbly. “It’s perfectly fine!” says Grandpa.',
  'One oar is long, and one oar is short. So the boat just goes round and round!',
  'Glug, glug! What’s that? There’s a little hole in the boat. Water is coming in!',
  'Grandpa has a teacup in his pocket. {name} uses it to scoop the water out. Scoop, tip! Scoop, tip!',
  'Then a duck flies down. She sits in the boat like it’s her nest. She wants to stay! They call her Mrs. Featherby.',
  'Now they’re stuck in the middle of the pond. “Maybe this boat isn’t perfectly fine,” says Grandpa. He’s a little sad.',
  '“What else is in your pockets?” asks {name}. They look. A cork! {name} pushes it into the hole. It fits! No more water comes in!',
  'Grandpa has some oats in his pocket too. He gives them to Mrs. Featherby. “You never know what you will need!” he says.',
  'The boat still can’t go anywhere. So they have a picnic, right there in the middle of the pond!',
  '“This is a perfectly fine boat,” says Grandpa. “This is a perfectly fine day,” says {name}. “Quack!” says the duck.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Grandpa pulls his old rowing boat out of the shed. The name on the side says THE AUNTLESS. The D fell off years ago.',
  '“Is it okay?” asks {name}. “Perfectly fine!” says Grandpa, patting his vest. It has fourteen pockets. “You never know,” he says.',
  'They push off onto the pond. Wibble, wobble, wibble. “Perfectly fine!” says Grandpa. It is not perfectly fine.',
  'One oar is shorter than the other, so the boat goes round and round. “We can see the view from every side!” says Grandpa.',
  'Then water bubbles up through a little round hole in the bottom. Glug, glug. {name}’s socks are wet.',
  'Grandpa takes a teacup out of pocket number six. “You never know.” Scoop, tip! Scoop, tip! {name} bails the water out.',
  'A duck flies down and sits in the coil of rope at the front, like it’s her nest. They call her Mrs. Featherby. She moves in.',
  'Now they’re stuck in the middle of the pond, going nowhere. Grandpa sighs. “Maybe it isn’t perfectly fine.”',
  '{name} looks at the little round hole. “Grandpa, what’s in your pockets?” String. A whistle. A toffee. And a cork! It fits.',
  'Grandpa has oats for Mrs. Featherby too, because bread isn’t good for ducks. “You never know,” he says, very pleased.',
  'They aren’t going anywhere. So they have a picnic, right in the middle of the pond: egg sandwiches, plums and cocoa.',
  '“A perfectly fine boat,” says Grandpa. “A perfectly fine day,” says {name}. And Mrs. Featherby says, “Quack.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Grandpa pulls his old green rowing boat out of the shed and brushes off a spider. The name painted on the side says THE AUNTLESS. The D fell off years ago.',
  '“Is it okay?” asks {name}, looking at a crack. “Perfectly fine!” says Grandpa. He pats his fishing vest. It has fourteen pockets, all full. “You never know,” he says.',
  'They push off onto the pond. Wibble, wobble, wibble. The boat tips left, then right. “Perfectly fine!” says Grandpa, holding his hat. It is not perfectly fine.',
  'One oar is a bit shorter than the other, so the boat goes round and round in a circle. “Lovely,” says Grandpa. “We can see the view from every side!”',
  'Then water starts bubbling up through a little round hole in the bottom of the boat. Glug, glug, glug. {name}’s socks are wet. Grandpa’s socks are wetter.',
  'Grandpa takes a teacup out of pocket number six. “You never know.” Scoop, tip! Scoop, tip! {name} bails the water out, one cupful at a time, as fast as possible.',
  'Then a duck flies down and settles in the coil of rope at the front, as if it’s her nest. She fluffs up. She isn’t leaving. They call her Mrs. Featherby.',
  'Now they are stuck in the middle of the pond, going nowhere, with a duck. Grandpa takes off his hat and sighs. “Maybe,” he says, “it isn’t perfectly fine.”',
  '{name} looks at the little round hole. It’s exactly the size of… “Grandpa, what’s in your pockets?” String. A whistle. A toffee. A cork! It fits perfectly. The leak stops!',
  'In pocket eleven, Grandpa even has oats for Mrs. Featherby, because bread isn’t good for ducks. “You see?” he says, very pleased. “You never know.”',
  'They still aren’t going anywhere. So they have a picnic, right in the middle of the pond: egg sandwiches, purple plums and cocoa from a flask. Dragonflies zip past.',
  '“A perfectly fine boat,” says Grandpa. “A perfectly fine day,” says {name}. Mrs. Featherby says, “Quack.” The next week, Grandpa paints the D back on.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Grandpa pulls his old green rowing boat out of the shed and brushes off a sleepy spider. The name painted on the side says THE AUNTLESS. The D fell off years ago, and nobody has found it.',
  '“Is it okay?” asks {name}, looking at a crack. “Perfectly fine!” says Grandpa. He pats his fishing vest. It has fourteen pockets, and every one is full. “You never know,” he says, mysteriously.',
  'They push off onto the pond. Wibble, wobble, wibble. The boat tips left, then right, then left again. “Perfectly fine!” says Grandpa, holding onto his hat. It is not perfectly fine.',
  'One oar is a bit shorter than the other, so the boat goes round and round in a slow circle. “Lovely,” says Grandpa, not at all worried. “We can see the view from every side!”',
  'Then water starts bubbling up through a little round hole in the bottom of the boat. Glug, glug, glug. {name}’s socks are wet. Grandpa’s socks are wetter, because his feet are bigger.',
  'Grandpa takes a teacup out of pocket number six. “You never know.” Scoop, tip! Scoop, tip! {name} bails the water out, one cupful at a time, as fast as two hands can go.',
  'Then a duck flies down and settles in the coil of rope at the front, as if it has always been her nest. She fluffs up. She tucks her head in. She isn’t leaving. They call her Mrs. Featherby.',
  'Now they are stuck in the middle of the pond, going nowhere, with a duck. Grandpa takes off his hat and lets out a long sigh. “Maybe,” he says quietly, “it isn’t perfectly fine.”',
  '{name} looks hard at the little round hole. It’s exactly the size of… “Grandpa, what’s in your pockets?” String. A whistle. A toffee. A cork! It fits perfectly. Pop! The leak stops!',
  'In pocket eleven, Grandpa even has a bag of oats for Mrs. Featherby, because bread isn’t good for ducks. “You see?” he says, very pleased with himself. “You never know.”',
  'They still aren’t going anywhere. So they have a picnic, right in the middle of the pond: egg sandwiches, purple plums and hot cocoa from a flask. Dragonflies zip past like little blue sparks.',
  '“A perfectly fine boat,” says Grandpa. “A perfectly fine day,” says {name}. Mrs. Featherby says, “Quack.” The next week, Grandpa paints the D back on, and adds: AND MRS. FEATHERBY.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Grandpa pulls his old green rowing boat out of the shed and brushes off a sleepy spider. The name painted on the side says THE AUNTLESS. The D fell off years ago, and nobody has ever found it, though Grandpa says it will turn up.',
  '“Is it okay?” asks {name}, looking at a long crack and some flaky paint. “Perfectly fine!” says Grandpa. He pats his fishing vest. It has fourteen pockets, and every single one is full. “You never know,” he says, mysteriously.',
  'They push off onto the pond. Wibble, wobble, wibble. The boat tips left, then right, then left again, like it can’t decide. “Perfectly fine!” says Grandpa, holding tightly onto his hat. It is not perfectly fine.',
  'One oar is a bit shorter than the other, so the boat goes round and round in a slow, dizzy circle. “Lovely,” says Grandpa, not at all worried. “This way we can see the view from every single side!”',
  'Then water starts bubbling up through a little round hole in the bottom of the boat. Glug, glug, glug. {name}’s socks are wet. Grandpa’s socks are even wetter, because his feet are much bigger.',
  'Grandpa takes a flowery teacup out of pocket number six. “You never know.” Scoop, tip! Scoop, tip! {name} bails the water out over the side, one cupful at a time, as fast as two hands can possibly go.',
  'Then a duck flies down and settles in the coil of rope at the front of the boat, as if it has always been her nest. She fluffs up. She tucks her head under her wing. She is clearly not leaving. They call her Mrs. Featherby.',
  'Now they are stuck in the middle of the pond, going nowhere at all, with a duck. Grandpa takes off his hat and lets out a long, slow sigh. “Maybe,” he says quietly, “it isn’t quite perfectly fine.”',
  '{name} looks hard at the little round hole in the bottom. It’s exactly the size of… “Grandpa, what’s in your pockets?” Out come string, a whistle, a toffee, a button, and a cork! It fits perfectly. Pop! The leak stops!',
  'In pocket eleven, Grandpa even has a little bag of oats for Mrs. Featherby, because bread isn’t good for ducks, but oats and peas are. “You see?” he says, very pleased with himself. “You never know.”',
  'They still aren’t going anywhere. So they have a picnic, right in the middle of the pond: egg sandwiches, purple plums and hot cocoa from a dented flask. Dragonflies zip past like little blue sparks, and the water sparkles all around.',
  '“A perfectly fine boat,” says Grandpa. “A perfectly fine day,” says {name}. Mrs. Featherby says, “Quack.” The next week, Grandpa paints the D back on at last, and underneath, in smaller letters: AND MRS. FEATHERBY.',
];

export default {
  id: 'grandpas-wobbly-boat-day',
  title: 'Grandpa’s Wobbly Boat Day',
  mood: 'daytime',
  genre: 'funny',
  voice: 'family-talk',
  touches: ['big-little-moments'],
  blurb:
    'Grandpa says his old rowing boat is “perfectly fine”. It wobbles, it spins, it leaks, and a duck moves in, but Grandpa’s fourteen pockets and {name}’s sharp eyes make it the best day on the pond.',
  lesson: 'A day doesn’t have to go to plan to be a perfectly good day.',
  artStyle:
    'Breezy pen-and-ink line with loose watercolor washes, like a classic summer picture book: wobbly lines, lots of sky, the pond reflecting everything in green and blue. Grandpa is tall and twiggy with a white mustache, a floppy sun hat and a khaki fishing vest bulging with fourteen pockets, things poking out of each one. The boat is a small, chipped green rowing boat with flaky white letters reading THE AUNTLESS, one oar visibly shorter than the other. Mrs. Featherby is a plump brown duck who sits in the coil of rope at the front like a queen on a cushion. A flowery teacup for bailing, a cork, egg sandwiches, purple plums, a dented flask, blue dragonflies. Gentle comic timing: Grandpa smiling while water sloshes round his ankles. Warm, sunny, funny.',
  scenes: [
    'Grandpa pulling an old green rowing boat out of the shed; THE AUNTLESS on its side.',
    'Grandpa patting his fishing vest full of pockets; {name} pointing at a crack.',
    'The boat wobbling on the pond; Grandpa holding his hat.',
    'The boat spinning in a circle, one short oar.',
    'Water bubbling up through a little hole; wet socks.',
    '{name} bailing with a flowery teacup.',
    'A plump duck settling into the coil of rope at the front.',
    'Grandpa sighing, hat in hand, in the middle of the pond.',
    'Grandpa’s pockets emptied out: string, whistle, toffee, cork.',
    'Grandpa feeding oats to Mrs. Featherby.',
    'A picnic in the boat: egg sandwiches, plums, cocoa, dragonflies.',
    'Grandpa painting the D back on the boat, with AND MRS. FEATHERBY below.',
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
      ask: 'Who should row the wobbly boat: {name}, or Grandpa?',
      options: [
        {
          icon: '🚣',
          label: 'Me!',
          line: '{name} grabs the oars and pulls. Heave!',
        },
        {
          icon: '👴',
          label: 'Grandpa',
          line: 'Grandpa grabs the oars and pulls. Heave!',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Where should {name} sit now: next to Mrs. Featherby, or next to Grandpa?',
      options: [
        {
          icon: '🦆',
          label: 'Next to the duck',
          line: '{name} squeezes in next to Mrs. Featherby, who shuffles over.',
        },
        {
          icon: '👴',
          label: 'Next to Grandpa',
          line: '{name} squeezes in next to Grandpa, who shuffles over.',
        },
      ],
    },
  ],
} satisfies StarterStory;
