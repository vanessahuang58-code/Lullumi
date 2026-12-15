import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Row, row. An island!',
  'Picnic time!',
  'Rumble, rumble.',
  'It moves!',
  'Dolphins! Splash!',
  'Hold on tight!',
  'ZZZ. A snore?',
  'A big head! A turtle!',
  'Wake up, turtle.',
  'Hello, {name}!',
  'Swim home.',
  'See you next summer!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} rows a boat to a tiny island.',
  'They have a picnic and build a sandcastle.',
  'The island rumbles. Sandwiches bounce!',
  'The island moves across the sea!',
  'Dolphins leap alongside them. Splash!',
  'A wave splashes. They hold the palm tree.',
  'They hear a big, loud snore. ZZZ!',
  '{name} sees a head. It’s a giant turtle!',
  '{name} pats the shell and sings softly.',
  'The turtle wakes up. “Oh my! Hello!”',
  'The turtle swims them safely home.',
  'Every summer, the turtle comes back to visit.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name}, Lumi and Dream row a little boat out to a tiny island with one palm tree.',
  'They have a picnic on the sand and build a sandcastle. A crab moves into it.',
  'Then the island rumbles. Rumble, rumble! The sandwiches bounce off the plates.',
  'The island is moving! Water rushes past, and home gets smaller and smaller.',
  'Dolphins leap alongside them, splashing and squeaking. The island goes faster!',
  'A big wave splashes over the picnic. They climb up the palm tree and hold on tight.',
  'Then they hear a big, deep, rumbly sound. ZZZZZ. Is that a snore?',
  '{name} looks over the edge. There’s a giant head with sleepy eyes. The island is a turtle!',
  '“It’s not naughty, it’s asleep,” says {name}. {name} pats the shell and sings, “Wake up, sleepy.”',
  'The turtle opens its eyes. “Oh my! I fell asleep for a hundred years, and a tree grew on me!”',
  'The turtle, Old Mossback, turns around and swims them home, with the dolphins too.',
  'Now Old Mossback visits every summer. And the crab still lives in the sandcastle.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny row a little red boat out across the calm, blue sea to a tiny round island with just one palm tree.',
  'They spread a blanket on the warm sand and have a picnic. Then they build a sandcastle with towers and a moat. A little crab moves right in.',
  'Suddenly the island rumbles. Rumble, rumble, RUMBLE! The sandwiches bounce right off their plates, and the lemonade wobbles in its cups.',
  'Then the island starts to move! The water rushes past on both sides, and the beach where they started gets smaller and smaller behind them.',
  'A family of dolphins leaps alongside, splashing and squeaking, as if it’s a race. And the island goes faster and faster across the waves!',
  'Then the island dips, and a big wave splashes right over the picnic. Everyone scrambles up the palm tree and holds on tight. Wheee!',
  'Then they hear a big, deep, rumbly sound coming from the front of the island. ZZZZZZZ. It sounds exactly like a snore!',
  '{name} peeks over the edge. Sticking out of the water is a giant head with wrinkly cheeks and sleepy, half-closed eyes. The island is a giant turtle!',
  '“The turtle isn’t trying to take us away,” says {name}. “It’s just sleep-swimming!” So {name} pats the mossy shell gently and sings, “Wake up, sleepy turtle.”',
  'The turtle blinks and opens its eyes. “Oh my!” it says. “I fell asleep for a hundred years, and now there’s a whole tree growing on me!”',
  'The turtle’s name is Old Mossback. Mossback turns around and swims them all the way home, slow and steady, with the dolphins leaping alongside.',
  'Now Old Mossback comes to visit every summer, and everyone has picnics on that shell. And the little crab still lives in the sandcastle on top.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny row a little red boat out across the calm, blue sea to a tiny round island, with soft green moss and just one tall palm tree.',
  'They spread a blanket on the warm sand and have a picnic. Then they build a sandcastle with four towers and a moat all around it. A little crab moves right in.',
  'Suddenly the island rumbles. Rumble, rumble, RUMBLE! The sandwiches bounce right off their plates, and the lemonade wobbles in its cups. “What was that?”',
  'Then the whole island starts to move! The water rushes past on both sides, and the beach where they started gets smaller and smaller and smaller behind them.',
  'A family of dolphins leaps alongside them, splashing and squeaking, as if it’s a race. And the island goes faster and faster, bouncing over the waves!',
  'Then the island dips forward, and a big wave splashes right over the picnic, soaking the sandwiches. Everyone scrambles up the palm tree and holds on tight. Wheee!',
  'Then they hear a big, deep, rumbly sound coming from the front of the island, rising and falling. ZZZZZZZ. It sounds exactly like somebody snoring!',
  '{name} peeks carefully over the edge. Sticking up out of the water is a giant head, with wrinkly cheeks and sleepy, half-closed eyes. The island is a giant sea turtle!',
  '“The turtle isn’t trying to take us away,” says {name}. “It’s just sleep-swimming!” So {name} pats the mossy shell gently and sings, “Wake up, sleepy turtle, wake up.”',
  'The turtle blinks slowly and opens its eyes. “Oh my!” it says, in a deep, slow voice. “I fell asleep for a hundred years, and now there’s a whole tree growing on me!”',
  'The turtle’s name is Old Mossback. Mossback turns carefully around and swims them all the way back home, slow and steady, with the dolphins leaping alongside.',
  'Now Old Mossback comes to visit every single summer, and everyone has picnics on that big, mossy shell. And the little crab still lives in the sandcastle on top.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On a hot summer day, {name}, Lumi the fox and Dream the bunny row a little red boat out across the calm, glittering blue sea to a tiny round island, covered in soft green moss, with just one tall palm tree in the middle.',
  'They spread a checked blanket on the warm sand and have a picnic of sandwiches, strawberries and lemonade. Then they build a magnificent sandcastle with four towers and a moat all around it. A little crab moves right in.',
  'Suddenly, the whole island rumbles. Rumble, rumble, RUMBLE! The sandwiches bounce right off their plates, the strawberries roll away, and the lemonade wobbles in its cups. “What was that?” whispers Dream.',
  'Then, very slowly, the whole island starts to move! The water rushes past on both sides, making little waves, and the beach where they started gets smaller and smaller and smaller behind them, until it’s just a thin line.',
  'A family of dolphins leaps up alongside them, splashing and squeaking and grinning, as if it’s a race. And the island goes faster and faster, bouncing over the waves like a speedboat, with the palm tree swaying wildly.',
  'Then the island dips forward, and a big, foamy wave splashes right over the picnic, soaking all the sandwiches. Everyone scrambles up the palm tree as quick as squirrels and holds on tight. Wheee!',
  'Then they hear a big, deep, rumbly sound coming from the front of the island, rising and falling, rising and falling, very slowly. ZZZZZZZZ. It sounds exactly like somebody enormous snoring!',
  '{name} climbs down and peeks very carefully over the edge. Sticking up out of the water is a giant head, with wrinkly cheeks, a wise old face and sleepy, half-closed eyes. The island isn’t an island at all. It’s a giant sea turtle!',
  '“The turtle isn’t trying to take us away,” says {name}. “It’s just sleep-swimming, like sleepwalking!” So {name} pats the mossy shell very gently and sings softly, “Wake up, sleepy turtle, wake up, wake up.”',
  'The turtle blinks slowly, once, twice, and opens its great dark eyes. “Oh my, oh my!” it says, in a deep, slow, rumbling voice. “I must have fallen asleep for a hundred years. And now there’s a whole tree growing on me!”',
  'The turtle’s name is Old Mossback. Mossback is terribly sorry for the fright, turns carefully around and swims them all the way back home, slow and steady, with the dolphins leaping alongside like an escort.',
  'Now Old Mossback comes to visit every single summer, floating just off the beach, and everyone has picnics on that big, mossy shell. And the little crab still lives in the sandcastle on top, and refuses to move out.',
];

export default {
  id: 'island-that-was-a-turtle',
  title: 'The Island That Was a Turtle',
  mood: 'daytime',
  genre: 'adventure',
  blurb:
    'You row out to a tiny island with one palm tree for a picnic. Then the island rumbles, the sandwiches bounce, and the whole island starts zooming out to sea, with you on it!',
  lesson: 'When something big and scary happens, stay calm and look for the gentle answer.',
  artStyle:
    'Sunny, sweeping sea adventure picture-book art in bright watercolor with exaggerated scale: a calm glittering blue sea, a little red rowing boat, a tiny round mossy island with one tall palm tree, a picnic on a checked blanket, a sandcastle with four towers and a resident crab, the island speeding through waves with leaping dolphins, the friends clinging to the palm tree, a giant wise sea turtle head with wrinkly cheeks and sleepy eyes rising from the water. Ocean blue, turquoise, moss green and sandy gold. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Thrilling, gentle and clear.',
  scenes: [
    'The child, Lumi the orange fox and Dream the white bunny rowing a little red boat to a tiny island with one palm tree.',
    'A picnic on the sand; a sandcastle with four towers and a crab moving in.',
    'The island rumbling; sandwiches bouncing off plates.',
    'The island moving across the sea; the starting beach shrinking behind.',
    'Dolphins leaping alongside the speeding island.',
    'A wave splashing the picnic; the friends clinging to the swaying palm tree.',
    'A big snore rising from the front of the island: ZZZZ.',
    'The child peeking over the edge at a giant sleepy turtle head in the water.',
    'The child patting the mossy shell and singing softly.',
    'The giant turtle opening its eyes in surprise, a palm tree on its back.',
    'Old Mossback swimming the friends home, dolphins escorting them.',
    'A summer picnic on Old Mossback’s shell; the crab still in the sandcastle.',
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
      ask: 'What should {name} put on top of the sandcastle: a seashell, or a feather flag?',
      options: [
        {
          icon: '🐚',
          label: 'A seashell',
          line: '{name} puts a pink seashell on the tallest tower. The crab looks very pleased.',
        },
        {
          icon: '🪶',
          label: 'A feather flag',
          line: '{name} sticks a seagull feather on top, like a flag. It flutters in the breeze.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} say to Old Mossback: “Good morning!” or “What a cozy shell!”?',
      options: [
        {
          icon: '🌅',
          label: '“Good morning!”',
          line: '“Good morning!” says {name}. “Good morning, after a hundred years!” laughs the turtle.',
        },
        {
          icon: '🐢',
          label: '“What a cozy shell!”',
          line: '“What a cozy shell!” says {name}. The turtle smiles a slow, proud smile.',
        },
      ],
    },
  ],
} satisfies StarterStory;
