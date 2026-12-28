import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Row, row. An island!',
  'The ground is warm!',
  'Picnic time!',
  'Rumble, rumble.',
  'Thump. Thump. Thump.',
  'It moves!',
  'Dolphins! Splash!',
  'Hello! We can’t stop!',
  'Hold on tight!',
  'ZZZ. A snore?',
  'A crab! Is it you? No!',
  'A big head! A turtle!',
  'Don’t shout. Be gentle!',
  'Wake up, turtle.',
  'Hello, {name}!',
  'Swim home.',
  'Bye, crab! You stay?',
  'See you next summer!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} rows a boat to a tiny island.',
  '{name} ties the boat to a palm tree. Lumi lies down. “The ground is warm,” says Lumi. “It feels like a tummy.”',
  'They have a picnic on the sand and build a sandcastle. A little crab moves into it.',
  'Rumble, rumble! The island shakes. The sandwiches bounce off the plates! Why did it do that?',
  'Dream puts one long ear on the ground. Thump… thump… thump. It sounds like a heart!',
  'Whoosh! Now the island is moving! It is swimming across the sea, and home looks smaller and smaller.',
  'The island goes faster. Dolphins swim next to it and leap out of the water. Splash!',
  'They zoom past a man in a fishing boat. “Stop!” he shouts. “We can’t stop!” shouts {name}. “The island won’t let us!”',
  'Splash! A big wave comes over the island. They hold on tight to the palm tree.',
  'Then they hear a big, loud snore. ZZZ! Someone is asleep. But who?',
  'Is it the crab in the sandcastle? They look inside. No! The crab is wide awake.',
  '{name} looks over the edge and sees a giant head. Its eyes are closed. The island is a giant turtle, swimming in its sleep!',
  '“I’ll shout to wake it up!” says Lumi. “No,” says {name}. “It might jump, and we would fall off. Let’s be gentle.”',
  '{name} pats the turtle’s shell and sings softly. “Wake up, sleepy.”',
  'The turtle opens its eyes. “Oh my! Hello! I slept so long that a tree grew on my back!”',
  '“Can you take us home?” asks {name}. “Yes!” says the turtle. It turns around and swims them safely home.',
  'They get back in their boat. “Are you coming?” they ask the crab. No! The crab likes a house that moves. Bye, crab!',
  'Now the turtle comes back to visit every summer. And the crab still lives in the sandcastle!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name}, Lumi and Dream row a little boat out to a tiny island with one palm tree.',
  '{name} ties the boat to the palm tree. Lumi lies down on the moss. “It’s warm,” says Lumi. “Like a tummy.”',
  'They have a picnic on the sand and build a sandcastle. A crab moves into it.',
  'Then the island rumbles. Rumble, rumble! The sandwiches bounce off the plates.',
  'Dream puts one long ear on the ground. Thump… thump… thump. “Is somebody knocking?” asks {name}. “From underneath?”',
  'The island is moving! Water rushes past, and home gets smaller and smaller. But islands don’t swim!',
  'Dolphins leap alongside them, splashing and squeaking. The island goes faster!',
  'They zoom past a fishing boat. “That island isn’t on my map!” shouts the fisherman. “We know!” shouts {name}. “We can’t stop!”',
  'A big wave splashes over the picnic. They climb up the palm tree and hold on tight.',
  'Then they hear a big, deep, rumbly sound. ZZZZZ. Is that a snore?',
  '“Is it you?” Lumi asks the crab. The crab is wide awake. It isn’t the crab. So who is it?',
  '{name} looks over the edge. There’s a giant head with its eyes shut. The island is a turtle, and it’s swimming in its sleep!',
  'Lumi takes a big breath. “I’ll wake it up! I’ll shout!” “No,” says {name}. “It might jump! We have to be gentle.”',
  '“It’s not naughty, it’s asleep,” says {name}. {name} pats the shell and sings, “Wake up, sleepy.”',
  'The turtle opens its eyes. “Oh my! I fell asleep for a hundred years, and a tree grew on me!”',
  'The turtle, Old Mossback, turns around and swims them home, with the dolphins too.',
  'They untie the little red boat. “Are you coming?” {name} asks the crab. No, thank you! It likes a house that moves.',
  'Now Old Mossback visits every summer. And the crab still lives in the sandcastle.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny row a little red boat out across the calm, blue sea to a tiny round island with just one palm tree.',
  '{name} ties the boat to the palm tree. Lumi lies down on the moss. “This island is warm,” says Lumi. “Like a tummy.” That’s funny!',
  'They spread a blanket on the warm sand and have a picnic. Then they build a sandcastle with towers and a moat. A little crab moves right in.',
  'Suddenly the island rumbles. Rumble, rumble, RUMBLE! The sandwiches bounce right off their plates, and the lemonade wobbles in its cups.',
  'Dream puts one long ear on the ground. Thump… thump… thump. “Somebody is knocking,” says Dream. “From underneath?” asks {name}. Who could be down there?',
  'Then the island starts to move! The water rushes past on both sides, and the beach where they started gets smaller and smaller behind them.',
  'A family of dolphins leaps alongside, splashing and squeaking, as if it’s a race. And the island goes faster and faster across the waves!',
  'They zoom past a fishing boat. “That island isn’t on my map!” shouts the fisherman. “It was over there this morning!” “We know!” shouts {name}. “We can’t stop!”',
  'Then the island dips, and a big wave splashes right over the picnic. Everyone scrambles up the palm tree and holds on tight. Wheee!',
  'Then they hear a big, deep, rumbly sound coming from the front of the island. ZZZZZZZ. It sounds exactly like a snore!',
  '“Is it you?” Lumi asks the crab. The crab is wide awake. It folds its claws and looks cross. It isn’t the crab. So who is it?',
  '{name} peeks over the edge. Sticking out of the water is a giant head with wrinkly cheeks and sleepy, half-closed eyes. The island is a giant turtle!',
  '“I’ll wake it up!” says Lumi, and takes a big, big breath. “Don’t shout!” says {name}. “If you scare someone who is asleep, they jump. And we’re on top!”',
  '“The turtle isn’t trying to take us away,” says {name}. “It’s just sleep-swimming!” So {name} pats the mossy shell gently and sings, “Wake up, sleepy turtle.”',
  'The turtle blinks and opens its eyes. “Oh my!” it says. “I fell asleep for a hundred years, and now there’s a whole tree growing on me!”',
  'The turtle’s name is Old Mossback. Mossback turns around and swims them all the way home, slow and steady, with the dolphins leaping alongside.',
  'They untie the little red boat. “Are you coming?” {name} asks the crab. The crab hugs its tower with both claws. No, thank you! It likes a house that moves.',
  'Now Old Mossback comes to visit every summer, and everyone has picnics on that shell. And the little crab still lives in the sandcastle on top.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny row a little red boat out across the calm, blue sea to a tiny round island, with soft green moss and just one tall palm tree.',
  '{name} ties the boat to the palm tree. Lumi flops down on the moss. “This island is warm,” says Lumi. “Like a tummy.” “Islands don’t have tummies,” says Dream, patting the ground.',
  'They spread a blanket on the warm sand and have a picnic. Then they build a sandcastle with four towers and a moat all around it. A little crab moves right in.',
  'Suddenly the island rumbles. Rumble, rumble, RUMBLE! The sandwiches bounce right off their plates, and the lemonade wobbles in its cups. “What was that?”',
  'Dream has the best ears, so she puts one flat on the ground. Thump… thump… thump. It’s very slow and very deep. “Somebody’s knocking,” says Dream. “From underneath?” says {name}.',
  'Then the whole island starts to move! The water rushes past on both sides, and the beach where they started gets smaller and smaller and smaller behind them.',
  'A family of dolphins leaps alongside them, splashing and squeaking, as if it’s a race. And the island goes faster and faster, bouncing over the waves!',
  'They zoom past a man in a fishing boat. He looks at the island, looks at his map, and turns the map upside down. “You can’t park that here!” he shouts. “We don’t know how to park it!” shouts {name}.',
  'Then the island dips forward, and a big wave splashes right over the picnic, soaking the sandwiches. Everyone scrambles up the palm tree and holds on tight. Wheee!',
  'Then they hear a big, deep, rumbly sound coming from the front of the island, rising and falling. ZZZZZZZ. It sounds exactly like somebody snoring!',
  '“It’s the crab,” says Lumi. They all look at the sandcastle. The crab is standing on the tallest tower, wide awake and very offended. “Sorry,” says Lumi. ZZZZZZ.',
  '{name} peeks carefully over the edge. Sticking up out of the water is a giant head, with wrinkly cheeks and sleepy, half-closed eyes. The island is a giant sea turtle!',
  '“Leave this to me,” says Lumi, and takes such an enormous breath that both cheeks go round. “I’ll SHOUT!” “Wait,” says {name}. “If you frighten somebody awake, they jump. We need to be gentle.”',
  '“The turtle isn’t trying to take us away,” says {name}. “It’s just sleep-swimming!” So {name} pats the mossy shell gently and sings, “Wake up, sleepy turtle, wake up.”',
  'The turtle blinks slowly and opens its eyes. “Oh my!” it says, in a deep, slow voice. “I fell asleep for a hundred years, and now there’s a whole tree growing on me!”',
  'The turtle’s name is Old Mossback. Mossback turns carefully around and swims them all the way back home, slow and steady, with the dolphins leaping alongside.',
  'Back at the beach, they untie the little red boat. “Are you coming, too?” {name} asks the crab. It looks at the nice, still beach. Then it hugs its tower with both claws. “I’d be glad of the company,” says the turtle.',
  'Now Old Mossback comes to visit every single summer, and everyone has picnics on that big, mossy shell. And the little crab still lives in the sandcastle on top.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On a hot summer day, {name}, Lumi the fox and Dream the bunny row a little red boat out across the calm, glittering blue sea to a tiny round island, covered in soft green moss, with just one tall palm tree in the middle.',
  '{name} ties the boat to the palm tree. Lumi flops down on the moss. “This island is warm,” says Lumi. “Like a tummy.” “Islands don’t have tummies,” says Dream, patting the ground, which seems to go up a little bit, and then down.',
  'They spread a checked blanket on the warm sand and have a picnic of sandwiches, strawberries and lemonade. Then they build a magnificent sandcastle with four towers and a moat all around it. A little crab moves right in.',
  'Suddenly, the whole island rumbles. Rumble, rumble, RUMBLE! The sandwiches bounce right off their plates, the strawberries roll away, and the lemonade wobbles in its cups. “What was that?” whispers Dream.',
  'Dream has the best ears, so she puts one flat on the ground. Thump… thump… thump. It’s very slow and very deep. “Somebody’s knocking,” says Dream. “From underneath?” says {name}. Nobody has an answer to that.',
  'Then, very slowly, the whole island starts to move! The water rushes past on both sides, making little waves, and the beach where they started gets smaller and smaller and smaller behind them, until it’s just a thin line.',
  'A family of dolphins leaps up alongside them, splashing and squeaking and grinning, as if it’s a race. And the island goes faster and faster, bouncing over the waves like a speedboat, with the palm tree swaying wildly.',
  'They zoom past a man in a fishing boat. He looks at the island, looks at his map, and turns the map upside down. “You can’t park that here!” he shouts. “We don’t know how to park it!” shouts {name}, as they whiz by.',
  'Then the island dips forward, and a big, foamy wave splashes right over the picnic, soaking all the sandwiches. Everyone scrambles up the palm tree as quick as squirrels and holds on tight. Wheee!',
  'Then they hear a big, deep, rumbly sound coming from the front of the island, rising and falling, rising and falling, very slowly. ZZZZZZZZ. It sounds exactly like somebody enormous snoring!',
  '“It’s the crab,” says Lumi. They all look at the sandcastle. The crab is standing on the tallest tower, wide awake and very offended. “Sorry,” says Lumi. ZZZZZZ. The noise is still coming from the front of the island.',
  '{name} climbs down and peeks very carefully over the edge. Sticking up out of the water is a giant head, with wrinkly cheeks, a wise old face and sleepy, half-closed eyes. The island isn’t an island at all. It’s a giant sea turtle!',
  '“Leave this to me,” says Lumi, and takes such an enormous breath that both cheeks go round. “I’ll SHOUT!” “Wait,” says {name}. “If you frighten somebody awake, they jump. And we’re sitting on this somebody. We need to be gentle.”',
  '“The turtle isn’t trying to take us away,” says {name}. “It’s just sleep-swimming, like sleepwalking!” So {name} pats the mossy shell very gently and sings softly, “Wake up, sleepy turtle, wake up, wake up.”',
  'The turtle blinks slowly, once, twice, and opens its great dark eyes. “Oh my, oh my!” it says, in a deep, slow, rumbling voice. “I must have fallen asleep for a hundred years. And now there’s a whole tree growing on me!”',
  'The turtle’s name is Old Mossback. Mossback is terribly sorry for the fright, turns carefully around and swims them all the way back home, slow and steady, with the dolphins leaping alongside like an escort.',
  'Back at the beach, they untie the little red boat. “Are you coming, too?” {name} asks the crab. It looks at the nice, still beach. Then it hugs its tower with both claws. It likes a house that goes places. “I’d be glad of the company,” says the turtle.',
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
    'The child tying the red boat to the palm tree, Lumi lying on the moss with a surprised face, Dream patting the warm ground.',
    'A picnic on the sand; a sandcastle with four towers and a crab moving in.',
    'The island rumbling; sandwiches bouncing off plates.',
    'Dream lying flat with one long ear pressed to the moss, listening; round thump-lines under the ground, the child and Lumi holding very still beside the palm tree.',
    'The island moving across the sea; the starting beach shrinking behind.',
    'Dolphins leaping alongside the speeding island.',
    'A small fishing boat beside the speeding island; a fisherman with a huge map upside down, his sandwich dropping from his mouth as the child, Lumi and Dream wave from the shore of the island.',
    'A wave splashing the picnic; the friends clinging to the swaying palm tree.',
    'A big snore rising from the front of the island: ZZZZ.',
    'The child, Lumi and Dream looking suspiciously at the little crab in its sandcastle tower; the crab wide awake, standing with claws on hips, offended.',
    'The child peeking over the edge at a giant sleepy turtle head in the water.',
    'On the turtle’s mossy back beside the palm tree, out at sea: Lumi with round, puffed-out cheeks, about to shout; the child holding one finger to the lips; Dream covering both ears; the giant turtle’s sleeping head in front of them.',
    'The child patting the mossy shell and singing softly.',
    'The giant turtle opening its eyes in surprise, a palm tree on its back.',
    'Old Mossback swimming the friends home, dolphins escorting them.',
    'Back at the beach: the red boat bobbing by the shore, the child holding out a hand to the crab on its tower; the crab hugging the sandcastle with both claws.',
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
      afterPage: 3,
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
      afterPage: 15,
      ask: 'What should {name} say to the turtle: “Good morning!” or “What a cozy shell!”?',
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
