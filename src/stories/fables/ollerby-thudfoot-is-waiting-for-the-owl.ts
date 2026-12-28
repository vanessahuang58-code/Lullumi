import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, Old Hootwood!',
  'Pumpkins, please. Knot!',
  'Chk-chk! Plop!',
  'Carrots, please. Knot!',
  'Knot, knot, KNOT! Clunk.',
  'Chk-chk! Munch! Hmmm.',
  'Hello, {name}!',
  'Plop, plop… creak!',
  'Big shadow! No sun!',
  'Pop, pop, pop!',
  'Push! Wobble!',
  'THUD! WHOOSH!',
  'Seeds! Chk-chk?!',
  'Dig, pat, sploosh!',
  'Sprout, sprout!',
  'Pumpkins! Hooray!',
  'Doing did it!',
  'Plop… stuck! Ha!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Ollerby is a very big elephant. He has a garden with a giant owl in it. The owl is made of wood. “Good morning, owl!”',
  '“Please grow some pumpkins for me,” he tells the owl. He ties a knot in his trunk, so he won’t forget.',
  'Nothing grows. But a tiny squirrel named Nim runs up the owl. She puts an acorn in its mouth. Plop!',
  'The next day, he asks for carrots. He ties another knot. He waits and waits. Nothing grows. Plop! goes another acorn.',
  'He makes a new wish every day, and a new knot too. Now his trunk can’t pick up his watering can. Clunk!',
  'Nim takes Ollerby’s sandwich! She puts the crusts in the owl’s mouth. Ollerby just waits for his garden to grow. Hmmm.',
  '{name} looks over the gate. “Why is your garden empty?” “I’m waiting for the owl to grow it,” says Ollerby.',
  'Nim puts more and more seeds in the owl. Plop, plop, plop! It gets so heavy that it starts to lean. Creak!',
  '{name} sees a big shadow. “The owl is so big that it keeps the sun off your garden! Plants need sun to grow.”',
  '“Then I’ll move it!” says Ollerby. {name} helps to get the knots out of his trunk. Pop, pop, pop!',
  'Now he can push! The owl wobbles. “NO, NO, NO!” yells Nim. All her seeds are in there!',
  'THUD! The owl falls over. It pops open. WHOOSH! Out come all of Nim’s seeds!',
  '“Look at all these seeds!” says Ollerby. “They’re MY seeds!” says Nim. She’s so mad.',
  '“Let’s share them,” says Ollerby. So Nim digs, and Ollerby gives them water. Sploosh!',
  'Now the sun shines on the garden. They water it every day. Soon little green plants pop up!',
  'Look! There are big pumpkins, and carrots, and very tall flowers! Nim sits on top of one. Hooray!',
  '“The owl didn’t grow my garden,” says Ollerby. “Wishing didn’t do it. We did it, with lots of work!”',
  'Nim tries to put a pumpkin in the owl’s mouth. It’s much too big! It gets stuck. They all laugh. Ha!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On the Plum Moon Allotments, Ollerby Thudfoot, a huge elephant in polka-dot wellies, bows to a giant wooden owl. “Good morning, Old Hootwood!”',
  '“Please grow me some pumpkins,” Ollerby asks the owl. He ties a knot in his trunk to remember. Then he waits. Hmmm.',
  'Nothing grows. But a tiny squirrel called Nim scampers up the owl and posts an acorn into its open beak. Chk-chk! Plop!',
  'Next day: “Please grow me some carrots.” Another knot. Ollerby waits very patiently. Nothing grows. Plop! goes another acorn.',
  'Every day, a new wish and a new knot. Soon his trunk is so twisty he can’t lift his watering can. Clunk!',
  'Chk-chk! Nim snatches Ollerby’s cheese sandwich and posts the crusts into the owl. Ollerby just sighs a long, patient “Hmmm.”',
  '{name} peeks over the gate. “Why is your garden so empty?” “Old Hootwood hasn’t grown it yet,” says Ollerby.',
  'Nim posts seed after seed into the owl’s beak. Plop, plop, plop! The heavy wooden owl begins to lean. Creeeak!',
  '{name} notices the owl’s enormous shadow lying over the whole garden. “Ollerby! Nothing can grow. Your garden gets no sun!”',
  '“Then I’ll move Hootwood myself,” says Ollerby. {name} helps untie the knots. Pop! Pop! Pop! The trunk is free at last.',
  'Ollerby pushes. Heave! The owl rocks. Wobble, wobble! Up on top, Nim chatters, “Chk-chk! NO, NO, NO!”',
  'THUD! Old Hootwood tips onto the soft weeds. Its bottom pops open, and WHOOSH! Out pours a river of seeds!',
  '“Treasure!” cheers Ollerby. “MY treasure!” squeaks Nim, so cross that her tail frizzes up twice as big.',
  '“Let’s share and plant them,” says Ollerby. Nim digs and buries. Ollerby waters. {name} pats the soil. Sploosh!',
  'Now the sun shines on every row. Each day, they water and weed. Tiny green sprouts pop up everywhere.',
  'Soon there are fat orange pumpkins, crunchy carrots and sunflowers taller than Ollerby. Nim sits on top. Hooray!',
  'They stand Old Hootwood up in the corner. “Wishing didn’t grow my garden,” says Ollerby. “Doing did.”',
  'Ollerby ties one knot to remember the watering. Nim tries to post a pumpkin into Hootwood. Stuck! Everyone laughs.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'High on the Plum Moon Allotments lives Ollerby Thudfoot, a huge, patient elephant in polka-dot wellies and a waistcoat buttoned wrong. Every morning, he bows to a giant wooden owl. “Good morning, Old Hootwood!”',
  'People say the owl brings luck. So Ollerby asks, “Please grow me some pumpkins.” He ties a knot in his trunk so he won’t forget he asked. Then he sits. And waits. Hmmm.',
  'Nothing grows. Not one leaf. But a tiny red squirrel called Nim Pocketnibble scampers up the owl and posts an acorn into its open beak. Chk-chk! Plop!',
  'Next morning: “Please grow me some carrots.” Another knot. Ollerby waits all day, very patiently, without lifting a spade. Nothing grows. Plop! goes another acorn into the owl.',
  'Every day, a new wish and a new knot. Soon Ollerby’s trunk is so twisty and knobbly that he can’t lift his watering can. Clunk! It rolls away. “Hmmm,” he says.',
  'Chk-chk! Nim snatches Ollerby’s cheese sandwich, nibbles the middle, and posts the crusts into the owl’s beak. Ollerby doesn’t chase. He only sighs a long, patient “Hmmm.”',
  '{name} peeks over the garden gate. “Why is your garden so empty?” Ollerby points his knotty trunk at the owl. “Old Hootwood hasn’t grown it yet. I’m waiting.”',
  'Nim posts seed after seed into the owl’s beak. Plop, plop, plop! Sunflower seeds, pumpkin seeds, a button, a spoon. The heavy wooden owl starts to lean. Creeeak!',
  '{name} notices something nobody noticed before. The owl’s enormous shadow lies over the whole garden like a blanket. “Ollerby! Nothing can grow under there. Your garden gets no sun!”',
  '“Then I shall move Hootwood myself,” says Ollerby. But first, the knots. {name} helps untie them, one by one. Pop! Pop! Pop! The long trunk stretches out, free at last.',
  'Ollerby leans his shoulder on the owl and pushes. Heave! Heave! The owl rocks. Wobble, wobble! Up on top, Nim waves tiny paws. “Chk-chk! NO, NO, NO!”',
  'THUD! Old Hootwood tips over onto the soft weeds. Its round bottom pops off like a cork, and WHOOSH! Out pours a river of seeds, acorns, crusts, a spoon and one lost sock.',
  '“Treasure!” cheers Ollerby. “MY treasure!” squeaks Nim, stamping tiny feet. Her bottle-brush tail frizzes up twice as big. She hid those seeds all year!',
  'Ollerby thinks, patiently. “Let’s share, and plant them.” Nim is brilliant at burying seeds. Dig, dig, pat! Ollerby waters with his free trunk. {name} pats the soil down. Sploosh!',
  'Now the sun shines on every row. Each day, they water, weed and wiggle the soil. And one morning, tiny green sprouts pop up everywhere. Sprout! Sprout! Sprout!',
  'Soon there are fat orange pumpkins, crunchy carrots and sunflowers taller than an elephant. Nim sits on the very top of the tallest one, munching. Hooray!',
  'They stand Old Hootwood up again in the sunny corner. “Wishing didn’t grow my garden,” says Ollerby, smiling. “Doing did. And doing with friends is best.”',
  'Ollerby ties just one knot, to remember tomorrow’s watering. Nim tries to post a whole pumpkin into Hootwood’s beak. It sticks. Chk?! Everyone laughs until they hiccup. Ha!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'High on the Plum Moon Allotments, under a lilac sky, lives Ollerby Thudfoot, a huge, patient elephant in polka-dot wellies and a patchy waistcoat buttoned wrong. Every morning, he bows to a giant wooden owl. “Good morning, Old Hootwood!”',
  'Everyone says the old carved owl brings luck. So Ollerby asks it, “Please grow me some pumpkins.” He ties a knot in his trunk so he won’t forget he asked. Then he sits. And waits. Hmmm.',
  'Nothing grows. Not one leaf, not one wiggly root. But a tiny red squirrel called Nim Pocketnibble scampers up the owl and posts an acorn into its wide-open beak. Chk-chk! Plop!',
  'Next morning: “Please grow me some carrots.” Another knot. Ollerby waits all day, very patiently, without lifting a single spade. Nothing grows, of course. Plop! goes another acorn into the owl.',
  'Every day brings a new wish and a new knot. Soon Ollerby’s trunk is so twisty and knobbly that he can’t lift his watering can. Clunk! It rolls under a bush. “Hmmm,” he says, patiently.',
  'Chk-chk! Nim snatches Ollerby’s cheese-and-pickle sandwich, nibbles out the middle, and posts the crusts into the owl’s beak. Ollerby doesn’t chase. He only sighs a long, patient, rumbly “Hmmm.”',
  '{name} peeks over the garden gate. “Why is your garden so empty?” Ollerby points his knotty trunk at the owl. “Old Hootwood hasn’t grown it yet. I’m waiting. I’m very good at waiting.”',
  'Nim posts seed after seed into the owl’s beak. Plop, plop, plop! Sunflower seeds, pumpkin seeds, a button, a teaspoon. The heavy wooden owl starts to lean, just a little. Creeeak!',
  '{name} notices something nobody else has noticed. The owl’s enormous shadow lies over the whole garden like a big grey blanket. “Ollerby! Nothing can grow under there. Your garden never gets any sun!”',
  '“Then I shall move Hootwood myself,” says Ollerby slowly, as if it’s a brand-new idea. But first, the knots. {name} helps untie them, one by one. Pop! Pop! Pop! The long trunk stretches out, free at last.',
  'Ollerby leans his great grey shoulder on the owl and pushes. Heave! Heave! The owl rocks back and forth. Wobble, wobble! Up on top, Nim waves tiny paws in a panic. “Chk-chk! NO, NO, NO!”',
  'THUD! Old Hootwood tips over onto the soft weeds. Its round wooden bottom pops off like a cork, and WHOOSH! Out pours a river of seeds, acorns, crusts, a teaspoon and one long-lost sock.',
  '“Treasure!” cheers Ollerby. “MY treasure!” squeaks Nim, stamping tiny feet. Her bottle-brush tail frizzes up twice as big. She spent the whole year hiding those seeds!',
  'Ollerby thinks, patiently. “Let’s share, and plant them together.” And Nim, it turns out, is brilliant at burying seeds. Dig, dig, pat! Ollerby waters with his free trunk. {name} pats the soil down. Sploosh!',
  'Now the sun shines on every row. Each day, the three of them water, weed and wiggle the soil. And one bright morning, tiny green sprouts pop up everywhere. Sprout! Sprout! Sprout!',
  'Soon there are fat orange pumpkins, crunchy carrots and sunflowers taller than an elephant. Nim sits on the very top of the tallest sunflower, munching seeds and looking extremely pleased. Hooray!',
  'Together they stand Old Hootwood up again in the sunny corner. “Wishing didn’t grow my garden,” says Ollerby, beaming. “Doing did. And doing it with friends is the best bit.”',
  'Ollerby ties just one knot in his trunk, to remember tomorrow’s watering. Nim tries to post a whole pumpkin into Hootwood’s beak. It sticks fast. Chk?! Everyone laughs until they hiccup. Ha!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'High on the Plum Moon Allotments, under a lilac sky with two little moons, lives Ollerby Thudfoot, a huge, patient elephant in polka-dot wellies and a patchy waistcoat buttoned wrong. Every morning, he bows to a giant wooden owl. “Good morning, Old Hootwood!”',
  'Everyone says the old carved owl brings luck. So Ollerby asks it, very politely, “Please grow me some pumpkins.” He ties a knot in his trunk so he won’t forget he asked. Then he sits on his upturned bucket. And waits. Hmmm.',
  'Nothing grows. Not one leaf, not one wiggly root, not one pumpkin. But a tiny red squirrel called Nim Pocketnibble, in a stripy jumper with a hole for her tail, scampers up the owl and posts an acorn into its wide-open beak. Chk-chk! Plop!',
  'Next morning: “Please grow me some carrots.” Another knot. Ollerby waits all day, very patiently, without lifting a single spade or pulling a single weed. Nothing grows, of course. Plop! goes another acorn into the owl.',
  'Every day brings a new wish and a new knot. Soon Ollerby’s trunk is so twisty and knobbly that it looks like a pretzel, and he can’t even lift his watering can. Clunk! It rolls away under a bush. “Hmmm,” he says, patiently.',
  'Chk-chk! Nim snatches Ollerby’s cheese-and-pickle sandwich, nibbles out the soft middle, and posts the crusts into the owl’s beak. Ollerby doesn’t chase. He doesn’t even frown. He only sighs a long, patient, rumbly “Hmmm.”',
  '{name} peeks over the garden gate. “Why is your garden so empty?” Ollerby points his knotty trunk at the owl. “Old Hootwood hasn’t grown it yet. I’m waiting. I’m extremely good at waiting. I’ve been doing it since spring.”',
  'Nim posts seed after seed into the owl’s beak. Plop, plop, plop! Sunflower seeds, pumpkin seeds, a button, a teaspoon. The wooden owl gets top-heavy and starts to lean, just a little more each day. Creeeak!',
  '{name} notices something that nobody else has noticed. The owl’s enormous shadow lies across the whole garden like a big grey blanket. “Ollerby! Nothing can grow under there. Your owl isn’t bringing luck. It’s blocking the sun!”',
  '“Then I shall move Hootwood myself,” says Ollerby slowly, as if it’s the most surprising idea in the universe. But first, the knots. {name} helps untie them, one by one. Pop! Pop! Pop! The long grey trunk stretches out, free at last.',
  'Ollerby leans his great grey shoulder against the owl and pushes with all his might. Heave! Heave! The owl rocks back and forth. Wobble, wobble! Up on top, Nim waves tiny paws in a terrible panic. “Chk-chk! NO, NO, NO!”',
  'THUD! Old Hootwood tips gently over onto the soft weeds. Its round wooden bottom pops off like a cork, and WHOOSH! Out pours a glittering river of seeds, acorns, crusts, a teaspoon, a button and one long-lost sock.',
  '“Treasure!” cheers Ollerby, throwing his trunk in the air. “MY treasure!” squeaks Nim, stamping tiny feet. Her bottle-brush tail frizzes up twice as big. She spent the whole year stuffing those seeds into the owl!',
  'Ollerby thinks, patiently. “Let’s share, and plant them together.” And Nim, it turns out, is the best seed-burier on the whole moon. Dig, dig, pat! Ollerby waters with his free trunk. {name} pats the soil down gently. Sploosh!',
  'Now the sun shines on every single row. Each day, the three of them water, weed and wiggle the soil with their toes. And one bright morning, tiny green sprouts pop up everywhere. Sprout! Sprout! Sprout!',
  'Soon there are fat orange pumpkins, crunchy carrots, curly peas and sunflowers taller than an elephant. Nim sits on the very top of the tallest sunflower, munching seeds and looking extremely pleased with herself. Hooray!',
  'Together they stand Old Hootwood up again in the sunny corner, where its shadow only covers a bench. “Wishing didn’t grow my garden,” says Ollerby, beaming. “Doing did. And doing it with friends is the very best bit.”',
  'Ollerby ties just one knot in his trunk, to remember tomorrow’s watering. Then Nim tries to post a whole pumpkin into Hootwood’s beak. It sticks fast. Chk?! Ollerby laughs. {name} laughs. Everyone laughs until they hiccup. Ha!',
];

export default {
  id: 'ollerby-thudfoot-is-waiting-for-the-owl',
  title: 'Ollerby Thudfoot Is Waiting for the Owl (Chk-Chk!)',
  mood: 'daytime',
  genre: 'fablesEffort',
  voice: 'mischief',
  touches: ['cheeky-and-patient', 'oops-to-wow', 'small-outsmarts-big'],
  source: { tale: 'The Man and the Wooden Statue', origin: 'Aesopic tradition' },
  blurb:
    'Ollerby the elephant asks a lucky wooden owl to grow his garden, and ties a knot in his trunk for every wish. Nothing grows, except the knots, while a cheeky squirrel keeps posting things into the owl’s beak. Chk-chk! Plop!',
  lesson: 'Wishing won’t grow a garden. Get up, get busy, and good things grow.',
  artStyle:
    'Chunky, playful gouache with crayon scribbles and big flat shapes, like a slapstick cartoon on thick paper: the Plum Moon Allotments, a hilly vegetable plot under a lilac sky with two small pale moons, wobbly fences, a little blue shed and a gate with a squeaky hinge. Palette of plum, sage green, pumpkin orange and buttery yellow. Ollerby Thudfoot is an enormous, gentle grey elephant with droopy kind eyes, red polka-dot wellies and a patchwork waistcoat buttoned one hole wrong; his trunk gains one more knot each page until it looks like a pretzel, then is smooth again after the untying. Nim Pocketnibble is a tiny red squirrel in a green-and-white stripy jumper with a hole for her frizzy bottle-brush tail, which puffs up twice as big when she is cross. Old Hootwood is a giant, weathered carved wooden owl with round staring eyes, a wide-open beak and a round wooden plug in its base; its long grey shadow covers the whole plot until it is moved. The child appears at the gate and then in the garden. Motion lines, sound words drawn big into the pictures (PLOP, THUD, WHOOSH), lots of small visual jokes.',
  scenes: [
    'The Plum Moon Allotments under a lilac sky with two moons: Ollerby the elephant in polka-dot wellies bowing to a giant wooden owl in the middle of a bare plot.',
    'Ollerby asking the owl politely and tying a first neat knot in his trunk, then sitting on an upturned bucket to wait.',
    'A bare plot; a tiny red squirrel in a stripy jumper scampering up the owl and posting an acorn into its open beak. PLOP.',
    'Ollerby with two knots in his trunk, waiting very patiently; a dandelion and some weeds the only things growing; another acorn plopping into the beak.',
    'Ollerby’s trunk tied in lots of knots like a pretzel, trying and failing to lift a watering can, which rolls away under a bush.',
    'Nim running off with Ollerby’s sandwich and posting the crusts into the owl; Ollerby sighing patiently, not chasing.',
    'The child peeking over the squeaky garden gate at the empty plot; Ollerby pointing his knotty trunk at the owl.',
    'Nim posting sunflower seeds, a button and a teaspoon into the owl, which leans a little with creak lines.',
    'The child pointing at the owl’s huge grey shadow covering the whole garden, while the sun shines everywhere else.',
    'The child untying Ollerby’s knots one by one with little POP shapes; Ollerby stretching his long smooth trunk.',
    'Ollerby leaning his shoulder on the wobbling owl and heaving; Nim on top waving tiny paws in panic.',
    'The owl tipped over on soft weeds, its base plug popped off like a cork, a river of seeds, acorns, crusts, a teaspoon and a sock pouring out.',
    'Ollerby throwing his trunk up in joy; Nim stamping, tail frizzed twice as big.',
    'Nim burying seeds, Ollerby watering with his free trunk, the child patting the soil, a SPLOOSH of water.',
    'Neat sunny rows with tiny green sprouts popping up everywhere; the owl now standing in the corner.',
    'A bursting garden of fat pumpkins, carrots and huge sunflowers; Nim on top of the tallest sunflower, munching.',
    'The three friends beside Old Hootwood in the sunny corner, its shadow only over a bench; Ollerby beaming.',
    'Ollerby with one small knot in his trunk; Nim pushing a whole pumpkin into the owl’s beak where it sticks; everyone laughing.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'What should {name} do first: count the knots in Ollerby’s trunk, or watch the cheeky squirrel?',
      options: [
        {
          icon: '🪢',
          label: 'Count the knots',
          line: '{name} counts the knots. Eleven! Then a tiny squirrel scampers past.',
        },
        {
          icon: '🐿️',
          label: 'Watch the squirrel',
          line: '{name} watches the tiny squirrel scamper up the wooden owl.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'The owl is wobbling! What should {name} shout: “Push!” or “Jump, Nim!”?',
      options: [
        {
          icon: '💪',
          label: 'Push!',
          line: '“PUSH!” shouts {name}. Ollerby gives one more heave.',
        },
        {
          icon: '🐿️',
          label: 'Jump, Nim!',
          line: '“Jump, Nim!” shouts {name}. Nim leaps clear, and Ollerby gives one more heave.',
        },
      ],
    },
  ],
} satisfies StarterStory;
