import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Rowena the mole.',
  'Stuck jar? Not for long!',
  'Stuck kite? Not for long!',
  'Stuck… eagle?',
  'Not stuck. Hmph.',
  'Not for long!',
  'No thank you.',
  'What do you count?',
  'Three cracks.',
  'Six cracks!',
  'TEN! Swoop!',
  'Run, {name}!',
  'Crumble… rumble.',
  'A thank-you?',
  'Kind comes back.',
  'Pie in the clover.',
  'Goodnight, mole.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Rowena the mole lives on Glowbury Hill. She grows turnips that glow. She can’t see well, but she can feel everything.',
  '“Rowena, what do you feel?” “A jar that is stuck. Stuck? Not for long!” Pop! She opens it. Rowena likes to help.',
  '“Rowena, what do you feel?” “A kite, stuck in a tree. Stuck? Not for long!” Down it comes.',
  '“Rowena, what do you feel?” “Feathers!” {name} looks. It’s a big eagle, all tangled up in a net!',
  '“I am NOT stuck,” says the eagle. Her name is Grisela. She is very stuck.',
  'Rowena opens the knots in the net, one by one. It takes a long time. Stuck? Not for long!',
  'Now Grisela is free. She flies off. “Eagles do not say thank you,” she says. But she will not forget.',
  'Every night, Grisela flies over the hill and counts what she sees. “Eagle, what do you count?” “One kind mole.”',
  'Rowena eats supper by an old stone wall. “Eagle, what do you count?” “Three cracks in the wall.”',
  'The next night: “Eagle, what do you count?” “Six cracks.” The wall wobbles. Rowena can’t see it!',
  '“TEN cracks!” The wall is going to fall! The eagle swoops down and grabs Rowena’s supper!',
  '“Hey! My pie!” {name} and Rowena chase the eagle down the hill, away from the wall. The eagle drops the pie in the soft clover.',
  'Behind them, the old wall falls down. Crumble! It falls right where Rowena was sitting!',
  'The eagle took the pie so that Rowena would run. She saved her! “Was that a thank-you?” asks {name}. “Hmph,” says the eagle.',
  '“I helped you, and you helped me back!” says Rowena. When you are kind, kindness comes back.',
  'Now everyone is safe. They sit in the soft clover and share the squashed pie. It is still yummy.',
  '“Eagle, what do you count now?” “One full tummy. One sleepy mole. All safe.” Goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Glowbury Hill, under two moons, lives Rowena Moonfurrow, a round little mole who grows glowing moon turnips.',
  'Rowena can’t see far, but she can feel everything. “Rowena, Rowena, what do you feel?” “A stuck jam jar. Stuck? Not for long!”',
  '“Rowena, Rowena, what do you feel?” “A kite stuck in the plum tree. Stuck? Not for long!” Supper will be late again.',
  '“Rowena, Rowena, what do you feel?” “Something big and feathery and grumpy.” {name} looks closely. An eagle, tangled in a berry net!',
  'The eagle is Grisela Highcrag. Her crest sticks up like a broken brush. “I am NOT stuck,” she snaps. “I am resting.”',
  'Rowena picks open the net, one knot at a time, for a very long time. Stuck? Not for long!',
  'Grisela flaps free. “Eagles do not say thank you,” she sniffs. But she counts: “One kind mole. Remembered.” Then she is gone.',
  'Every night, Grisela circles the hill. “Grisela, Grisela, up so high, what do you count from the sky?” “Two moons. One mole.”',
  'Rowena always eats supper late, by the old stone wall, still warm from the sun. “Grisela, what do you count?” “Three cracks.”',
  'The next night: “Grisela, Grisela, what do you count?” “Six cracks.” The old wall gives a tiny wobble. Rowena can’t see it.',
  '“Grisela, what do you count?” “TEN cracks!” Down she swoops, and snatches Rowena’s spotty supper bundle. “Hey! My turnip pie!”',
  'Rowena and {name} chase the eagle all the way down the hill. Grisela drops the bundle softly in the clover.',
  'Then, behind them, the old wall slowly slumps. Crumble… rumble… into a heap. Right where Rowena was sitting.',
  '{name} looks up. “Grisela, was that a thank-you?” Grisela fluffs her crest. “Eagles do not say thank you.”',
  '“Eagles DO thank you,” says Rowena softly. “I helped you, and you helped me back.” Kindness comes back.',
  'So they sit in the soft clover, far from walls, and share the squashed turnip pie. It is still delicious.',
  '“Grisela, what do you count now?” “One full tummy. One sleepy mole. One {name}. All safe.” Goodnight, Glowbury Hill.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Glowbury Hill, under two round moons, lives Rowena Moonfurrow. She is a small velvety mole with big pink digging paws and a patchwork apron, and she grows glowing moon turnips.',
  'Rowena can’t see very far, but she can feel everything. “Rowena, Rowena, what do you feel?” “A hedgehog’s jam jar, stuck tight. Stuck? Not for long!” Pop!',
  '“Rowena, Rowena, what do you feel?” “A kite, stuck in the plum tree. Stuck? Not for long!” Rowena’s tummy rumbles. Her supper will be late again. It always is.',
  '“Rowena, Rowena, what do you feel?” “Something big and feathery and very grumpy.” {name} peers through the bushes. It’s an enormous eagle, all tangled up in a berry net!',
  'The eagle is Grisela Highcrag. Her golden crest sticks up like a broken brush, and one wing is knotted to her tail. “I am NOT stuck,” she snaps. “I am resting. In a net.”',
  'Rowena unpicks the net with her clever pink paws, one knot at a time, for a very long time. The moons rise higher. Stuck? Not for long!',
  'Grisela shakes out her wings. “Eagles do not say thank you,” she sniffs, and up she flies. But from high above, she counts: “One kind mole. Remembered.”',
  'After that, every night, Grisela circles the hill. “Grisela, Grisela, up so high, what do you count from the sky?” “I count two moons, forty turnips and one mole.”',
  'Because she is always busy unsticking things, Rowena always eats supper late, leaning on the old stone wall, still warm from the sun. “Grisela, what do you count?” “Three cracks.”',
  'The next night: “Grisela, Grisela, what do you count?” “Six cracks.” The old wall gives a tiny wobble, and a pebble rolls out. Rowena can’t see it. She just munches.',
  '“Grisela, Grisela, what do you count?” “TEN CRACKS!” Down she swoops like a falling star, and snatches Rowena’s spotty supper bundle right off her lap. “Hey! My turnip pie!”',
  'Rowena and {name} chase the eagle all the way down the hill, puffing and shouting. At the bottom, Grisela drops the bundle, very gently, into the soft clover.',
  'Then, behind them, the old stone wall slowly slumps. Crumble… rumble… bump. It settles into a tidy heap of stones, right where Rowena was sitting a moment ago.',
  '{name} looks from the heap to the eagle. “Grisela, was that a thank-you?” Grisela fluffs her crest and stares at the moons. “Eagles do not SAY thank you.”',
  '“No,” says Rowena softly, “but eagles DO thank you.” She gives Grisela a velvety hug. “I helped you when you were stuck, and you helped me back.” Kindness comes back.',
  'So they all sit in the soft clover, far away from walls, and share the squashed turnip pie. It is a bit flat. It is still the best pie on the hill.',
  '“Grisela, Grisela, what do you count now?” “One full tummy. One sleepy mole. One {name}. All safe.” Grisela keeps watch, and the hill goes quiet. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Glowbury Hill, under two round moons, lives Rowena Moonfurrow. She is a small velvety mole with big pink digging paws, a patchwork apron and a ball of string in the pocket, and she grows glowing moon turnips.',
  'Rowena can’t see very far, but she can feel everything with her paws and whiskers. “Rowena, Rowena, what do you feel?” “A hedgehog’s jam jar, stuck tight. Stuck? Not for long!” Pop!',
  '“Rowena, Rowena, what do you feel?” “A kite, stuck in the plum tree. Stuck? Not for long!” Rowena’s tummy rumbles. Her supper will be late again. It always is, because stuck things come first.',
  '“Rowena, Rowena, what do you feel?” “Something big and feathery and very, very grumpy.” {name} peers through the brambles. It’s an enormous eagle, all tangled up in a sticky berry net!',
  'The eagle is Grisela Highcrag. Her golden crest sticks up like a broken brush, and one wing is knotted to her tail. “I am NOT stuck,” she snaps. “I am resting. In a net. On purpose.”',
  'Rowena unpicks the sticky net with her clever pink paws, one knot at a time, for a very long time. The moons rise higher and higher. Grisela grumbles at every knot. Stuck? Not for long!',
  'Grisela shakes out her great wings. “Eagles do not say thank you,” she sniffs, and up she flies into the dark. But from high above, she counts: “One kind mole. Remembered.”',
  'After that, every single night, Grisela circles the hill. “Grisela, Grisela, up so high, what do you count from the sky?” “I count two moons, forty turnips, one plum tree and one mole.”',
  'Because she is always busy unsticking things, Rowena always eats supper late, leaning on the old stone wall that stays warm from the sun. “Grisela, what do you count?” “Three cracks in that wall.”',
  'The next night: “Grisela, Grisela, what do you count?” “Six cracks.” The old wall gives a tiny wobble, and a pebble rolls out. Rowena can’t see it. She just munches her pie, very happily.',
  '“Grisela, Grisela, what do you count?” “TEN CRACKS!” Down she swoops like a falling star, and snatches Rowena’s spotty supper bundle right off her lap. “Hey!” cries Rowena. “My turnip pie!”',
  'Rowena and {name} chase the eagle all the way down the hill, puffing and shouting and tripping over turnips. At the bottom, Grisela drops the bundle, very gently, into the soft clover.',
  'Then, behind them, the old stone wall slowly slumps. Crumble… rumble… bump. It settles into a tidy heap of stones and dust, right where Rowena was sitting just a moment ago.',
  '{name} looks from the heap to the eagle, and back again. “Grisela, was that a thank-you?” Grisela fluffs her crest and stares hard at the moons. “Eagles do not SAY thank you.”',
  '“No,” says Rowena softly, “but eagles DO thank you.” She gives Grisela a velvety hug, and Grisela allows it, just this once. “I helped you when you were stuck, and you helped me back.”',
  'So they all sit in the soft clover, far away from walls, and share the squashed turnip pie. It is rather flat. It is still the best pie on the whole hill. Kindness comes back.',
  '“Grisela, Grisela, what do you count now?” “One full tummy. One sleepy mole. One sleepy {name}. All safe.” Grisela keeps watch, and the hill grows quiet and still. Goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Glowbury Hill, under two round moons, lives Rowena Moonfurrow. She is a small velvety mole with big pink digging paws, a patchwork apron and a ball of string in the pocket, and she grows rows and rows of softly glowing moon turnips.',
  'Rowena can’t see very far, but she can feel everything with her paws and whiskers. “Rowena, Rowena, what do you feel?” “A hedgehog’s jam jar, stuck tight as a drum. Stuck? Not for long!” Pop! goes the lid.',
  '“Rowena, Rowena, what do you feel?” “A kite, stuck high in the plum tree. Stuck? Not for long!” Rowena’s tummy rumbles. Her supper will be late again. It always is, because on Glowbury Hill, stuck things come first.',
  '“Rowena, Rowena, what do you feel?” “Something big and feathery and very, very grumpy.” {name} peers through the brambles to see. It’s an enormous eagle, all tangled up in a sticky berry net!',
  'The eagle is Grisela Highcrag. Her golden crest sticks up like a broken brush, and one wing is knotted firmly to her tail. “I am NOT stuck,” she snaps, glaring. “I am resting. In a net. On purpose. Go away.”',
  'Rowena unpicks the sticky net with her clever pink paws, one knot at a time, for a very, very long time. The moons rise higher and higher. Grisela grumbles at every single knot. Stuck? Not for long!',
  'At last Grisela shakes out her great wings. “Eagles do not say thank you,” she sniffs, and up she flies into the dark blue sky. But from high above, she quietly counts: “One kind mole. Remembered.”',
  'After that, every single night, Grisela circles the hill. Eagles count everything; it is what they do. “Grisela, Grisela, up so high, what do you count from the sky?” “I count two moons, forty turnips, one plum tree and one mole.”',
  'Because she is always so busy unsticking things, Rowena always eats supper late, leaning on the old stone wall that stays warm from the sun. “Grisela, Grisela, what do you count?” “Three cracks in that wall. Hmm.”',
  'The next night: “Grisela, Grisela, what do you count?” “Six cracks.” The old wall gives a tiny wobble, and a pebble rolls out of it. Rowena can’t see it, of course. She just munches her pie, very happily.',
  '“Grisela, Grisela, what do you count?” “TEN CRACKS!” Down she swoops like a falling star, and snatches Rowena’s spotty supper bundle right off her lap. “Hey!” cries Rowena, scrambling up. “That is my turnip pie!”',
  'Rowena and {name} chase the eagle all the way down the hill, puffing and shouting and tripping over turnips. At the very bottom, Grisela drops the bundle, very gently, into the soft, sweet-smelling clover.',
  'Then, behind them, the old stone wall slowly slumps. Crumble… rumble… bump. It settles into a tidy heap of stones and dust, right where Rowena was sitting just a moment ago. Everyone is safe down here.',
  '{name} looks from the heap to the eagle, and back again, and works it out. “Grisela, was that a thank-you?” Grisela fluffs her crest and stares very hard at the moons. “Eagles do not SAY thank you.”',
  '“No,” says Rowena softly, “but eagles DO thank you.” She gives Grisela a velvety hug, and Grisela allows it, just this once. “I helped you when you were stuck,” says Rowena, “and you helped me right back.”',
  'So they all sit together in the soft clover, far away from any walls, and share the squashed turnip pie. It is rather flat. It is still the best pie on the whole hill. A kindness always finds its way home.',
  '“Grisela, Grisela, what do you count now?” “One full tummy. One sleepy mole. One sleepy {name}. All safe.” Grisela keeps watch with her wings folded, and the whole hill grows quiet and still. Goodnight.',
];

export default {
  id: 'grisela-highcrag-counts-the-cracks',
  title: 'Grisela Highcrag Counts the Cracks (Eagles Do Not Say Thank You)',
  mood: 'bedtime',
  genre: 'fablesKindness',
  voice: 'repeat-predict',
  touches: ['grumpy-heart', 'counting-along', 'shout-along'],
  source: { tale: 'The Peasant and the Eagle', origin: "Aesop's Fables (Townsend no. 155)" },
  blurb:
    'Rowena the mole can’t walk past anything stuck, not even a very grumpy eagle who insists she is just resting in a net. The eagle never says thank you. But she does keep counting the cracks in a certain wall…',
  lesson: 'A kindness you do comes back to you, sometimes in a surprising way.',
  artStyle:
    'Soft, glowing gouache with dry-brush texture on toned blue-grey paper, like a cosy night-time picture book. Glowbury Hill is a gentle round hill under two moons (one big and creamy, one small and peach), with rows of turnips whose tops glow a faint lantern-yellow, a crooked plum tree, a bramble patch and an old mossy stone wall that gains more visible cracks on every night page (3, then 6, then 10). Rowena Moonfurrow is a small, round, velvety charcoal-grey mole with a pink nose, big pink spade-like digging paws, tiny closed-up eyes and long whiskers, wearing a patchwork apron (red, mustard and teal squares) with a ball of string poking out of the pocket. Grisela Highcrag is a huge golden-brown eagle with a pale head, a sharp yellow beak, fierce amber eyes and a golden crest that sticks up in spikes like a broken brush; she always looks slightly offended. Her supper bundle is a red hanky with white spots. Colours deepen from dusky lilac to deep blue as the book goes on, ending in hushed navy and gold.',
  scenes: [
    'Glowbury Hill under two moons, with glowing turnip rows and Rowena the velvety mole in her patchwork apron, waving.',
    'Rowena feeling a hedgehog’s stuck jam jar with her pink paws; the lid pops off; the hedgehog delighted.',
    'Rowena unhooking a kite from the plum tree while her tummy rumbles; a clock on the cottage shows it is late.',
    'The child peering through brambles at a huge feathery shape tangled in a sticky berry net; Rowena’s whiskers twitching.',
    'Grisela the eagle upside-down in the net, crest spiky, one wing knotted to her tail, insisting she is resting.',
    'Rowena patiently unpicking knots by lantern light, the child helping; moons higher; Grisela grumbling.',
    'Grisela soaring off with her beak in the air; a tiny thought bubble above her shows one mole.',
    'Grisela circling high over the hill at night; the two moons, the turnip rows and tiny Rowena far below.',
    'Rowena eating supper from her spotty bundle, leaning on the old stone wall; three cracks in the wall.',
    'The same spot the next night; six cracks; a pebble rolling out; Rowena munching happily, unaware.',
    'Grisela swooping like a falling star and snatching the spotty bundle; ten cracks in the wall; Rowena leaping up.',
    'Rowena and the child chasing Grisela down the hill, tripping over turnips; the bundle landing softly in clover.',
    'Far behind them, the old wall slumping into a tidy heap of stones with a small puff of dust; everyone safe at the bottom.',
    'The child looking from the heap to Grisela; Grisela staring hard at the moons, crest fluffed, pretending not to care.',
    'Rowena hugging Grisela’s feathery leg; Grisela’s crest going slightly soft and droopy.',
    'Everyone in the clover sharing a very flat turnip pie on the spotty hanky under the moons.',
    'Rowena and the child asleep in the clover; Grisela standing watch, wings folded, under two quiet moons.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'How should {name} help Rowena untangle the grumpy eagle: hold up the lantern, or hum a calm song?',
      options: [
        {
          icon: '🏮',
          label: 'Hold the lantern',
          line: '{name} holds the lantern up high, so the knots glow.',
        },
        {
          icon: '🎵',
          label: 'Hum a calm song',
          line: '{name} hums a slow song, and the eagle stops flapping.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'The eagle has the pie! How should {name} and Rowena chase after it: run, or roll down the hill?',
      options: [
        {
          icon: '🏃',
          label: 'Run!',
          line: 'Off they run, as fast as their legs will go.',
        },
        {
          icon: '🌀',
          label: 'Roll down the hill',
          line: 'Off they roll, like two runaway turnips.',
        },
      ],
    },
  ],
} satisfies StarterStory;
