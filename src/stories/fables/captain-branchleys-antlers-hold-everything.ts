import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Ooh, antlers! Boo, legs.',
  'More gadgets! Clink!',
  'Help! Hoof it, GO!',
  'Zoom, legs, zoom!',
  'Got you, Yorick!',
  'CLANG! Stuck!',
  '{name} says, “Too wide!”',
  'Unclip! Wiggle… POP!',
  'Zoom home!',
  '“Thank you, legs.”',
  'Leg dance!',
  'Hoof it, team!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Branchley is a deer. He’s the captain of a team that saves animals. He loves his big antlers. But he thinks his legs are boring.',
  'He hangs lots of gadgets on his antlers. Gadgets are handy things. There’s a loud foghorn, a flask of soup and a bell. Clink, clank! Now they’re very wide!',
  '“Help!” Yorick the marmot is stuck on a rock in the river, and a storm is coming! “Let’s go!” shouts the team.',
  'The team rides on Branchley’s back. His long legs run so fast! They jump over logs. They jump over the water. Whee!',
  'The water is deep. But his legs are so long that he can walk right in! Yorick climbs up on his back. He’s safe!',
  'They go home through the woods. CLANG! Oh no! The big antlers get stuck in the trees! Branchley can’t move!',
  '{name} looks up. “You have too many gadgets on your antlers!” says {name}. “They make them too wide. Let’s take them off!”',
  'The team takes off the foghorn, the soup flask and the bell. Wiggle, wiggle… POP! He’s free!',
  'His legs run all the way home, very fast. They get inside just before the storm!',
  '“I loved my antlers, but they got me stuck,” says Branchley. “I didn’t like my legs, and they saved us all!”',
  'The next day, he looks at his legs in the water. “What great legs!” he says. And he does a little dance.',
  'Now the team has a new helper. “Who’s here today?” “Branchley’s LEGS!” they all shout.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Captain Branchley the stag admires himself in the pool. “Magnificent antlers! But these legs? Knobbly twigs.” Roll call: Inigo, Wigeon, {name}!',
  'Branchley hangs more gadgets on his antlers: a foghorn, a first-aid tin, a soup flask, a wind-chime. Clink, clank! “A bit wide, Captain,” says Inigo.',
  'Wigeon the duck squawks. “Yorick the marmot is stuck on Wobble Rock, and a storm is coming!” “Hoof it, paw it, wing it, GO!”',
  'The team jumps on. Branchley’s long legs zoom over logs and leap the stream. “My antlers keep me balanced,” he says. (It’s the legs.)',
  'Branchley wades into the rising water on his long, strong legs. Yorick scrambles onto his back. “Got you!” Rescue done!',
  '“Shortcut through Tangle Wood!” But CLANG! JANGLE! The wide antlers catch in the branches. The captain is stuck. Drip, drip, goes the rain.',
  '{name} looks up at the tangle. “It’s the gadgets! They make your antlers too wide. Take them off!”',
  'Inigo unclips the foghorn. Wigeon unhooks the flask. {name} unties the wind-chime. Branchley backs up on careful legs. Wiggle, wiggle… POP!',
  'Free! Branchley’s legs gallop all the way home, everyone holding tight, just before the thunder. Safe and dry at HQ!',
  '“My fancy antlers nearly stopped us,” says Branchley. “My boring legs saved everybody. I was proud of the wrong part.”',
  'Next morning, Branchley looks in the pool again. This time he admires his knees. He does a little tap dance. Clippity-clop!',
  'The gadgets hang on a hook now. New roll call: “Inigo, Wigeon, {name}, Yorick… and Captain Branchley’s legs!” Hoof it, team!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Captain Branchley, leader of the Bracken Ridge Rescue Crew, admires himself in the pool. “Magnificent antlers! But these legs? Knobbly twigs.” Roll call: Inigo, knots! Wigeon, lookout! {name}, spotter!',
  'Branchley hangs even more gadgets on his antlers: a foghorn, a first-aid tin, a soup flask and a wind-chime. Clink, clank, jingle! “They’re getting a bit wide, Captain,” says Inigo the stoat.',
  'Wigeon the duck squawks from the treetop. “Emergency! Yorick the marmot is stuck on Wobble Rock, the water is rising, and a storm is coming!” “Hoof it, paw it, wing it, GO!”',
  'The team jumps onto Branchley’s back. His long legs zoom over logs and leap right across the stream. “It’s my antlers,” he puffs. “They keep me balanced.” (It is very clearly the legs.)',
  'Branchley wades into the rising water on his long, strong legs. Yorick scrambles up onto his back, soggy and shivering. “Got you!” says Branchley. “Rescue done! No job too small!”',
  '“Shortcut through Tangle Wood!” calls Branchley. But CLANG! JANGLE! CLONK! The wide, gadgety antlers catch in the low branches. The captain is stuck fast. Drip, drip, goes the rain.',
  '{name} looks up at the tangle and spots the problem. “It’s the gadgets! They make your antlers much too wide for these trees. Take them off!”',
  'Inigo unclips the foghorn. Wigeon unhooks the soup flask. {name} unties the wind-chime. Then Branchley steps backwards on careful legs, bit by bit. Wiggle, wiggle, wiggle… POP!',
  'Free! Branchley’s legs gallop all the way home through the woods, with everyone holding tight. They reach the HQ just before the thunder. BOOM! Safe and dry!',
  'Branchley wraps Yorick in a towel and sighs. “My fancy antlers nearly stopped us,” he says. “My boring legs saved everybody. I was proud of the wrong part of me.”',
  'Next morning, Branchley looks in the pool again. This time he admires his knobbly knees. “Fast knees! Strong knees!” He does a little tap dance on the bank. Clippity-clippity-clop!',
  'The gadgets hang on a hook by the door now. New roll call: “Inigo, knots! Wigeon, lookout! {name}, spotter! Yorick, junior helper! And Captain Branchley… LEGS!” Hoof it, team!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Captain Branchley, leader of the Bracken Ridge Rescue Crew, admires himself in the pool every morning. “Magnificent antlers! But these legs? Knobbly old twigs.” Roll call: Inigo, knots! Wigeon, lookout! {name}, spotter!',
  'Today Branchley hangs even more gadgets on his antlers: a foghorn, a first-aid tin, a soup flask and a tinkly wind-chime. Clink, clank, jingle! “They’re getting a bit wide, Captain,” says Inigo the stoat. “Nonsense!”',
  'Wigeon the duck squawks from the top of the tallest pine. “Emergency! Yorick the marmot is stuck on Wobble Rock, the water is rising, and a big storm is coming!” “Hoof it, paw it, wing it, GO!”',
  'The team jumps onto Branchley’s back. His long legs zoom over fallen logs and leap right across the stream in one bound. “It’s my antlers,” he puffs. “They keep me balanced.” (It is very clearly the legs.)',
  'Branchley wades into the rising water on his long, strong legs, where nobody else could reach. Yorick scrambles up onto his back, soggy and shivering. “Got you!” says Branchley. “Rescue done! No job too small!”',
  '“Shortcut through Tangle Wood!” calls Branchley proudly. But CLANG! JANGLE! CLONK! The wide, gadgety antlers catch in the low, twisty branches. The captain is stuck fast. Drip, drip, goes the rain on his nose.',
  '{name} looks up at the tangle and spots the problem straight away. “It’s the gadgets! They make your antlers much too wide for these trees. We need to take them off!”',
  'Inigo unclips the foghorn. Wigeon unhooks the soup flask. {name} unties the wind-chime. Then Branchley steps backwards on careful, clever legs, bit by bit. Wiggle, wiggle, wiggle… POP! Leaves everywhere!',
  'Free! Branchley’s legs gallop all the way home through the woods, with everyone holding on tight. They reach the HQ just before the thunder rolls. BOOM! Everyone is safe and dry.',
  'Branchley wraps Yorick in a fluffy towel and sighs a long sigh. “My fancy antlers nearly stopped us,” he says. “My boring legs saved everybody. I’ve been proud of the wrong part of me.”',
  'Next morning, Branchley looks in the pool again. This time he admires his knobbly knees. “Fast knees! Strong knees! Wading knees!” He does a little tap dance on the bank. Clippity-clippity-clop!',
  'The gadgets hang on a hook by the door now. New roll call: “Inigo, knots! Wigeon, lookout! {name}, spotter! Yorick, junior helper! And Captain Branchley… LEGS!” Hoof it, paw it, wing it, GO!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Captain Branchley, leader of the Bracken Ridge Rescue Crew, admires himself in the pool every single morning. “Magnificent antlers! Majestic! But these legs? Knobbly old twigs.” Then the roll call: Inigo, knots! Wigeon, lookout! {name}, spotter!',
  'Today Branchley hangs even more gadgets on his antlers: a foghorn, a first-aid tin, a soup flask and a tinkly wind-chime. Clink, clank, jingle! “They’re getting a bit wide, Captain,” says Inigo the stoat, measuring with his paws. “Nonsense! A captain’s antlers hold everything!”',
  'Wigeon the duck squawks from the top of the tallest pine. “Emergency! Yorick the marmot is stuck on Wobble Rock, the water in Burblewater Meadow is rising, and a big storm is coming!” The team stamps, claps and flaps. “Hoof it, paw it, wing it, GO!”',
  'The team jumps onto Branchley’s back. His long legs zoom over fallen logs, skip between the rocks and leap right across the stream in one enormous bound. “It’s my antlers,” he puffs. “They keep me balanced.” (It is very, very clearly the legs.)',
  'Branchley wades into the rising water on his long, strong legs, out to where nobody else could reach. Yorick scrambles up onto his back, soggy and shivering. “Got you!” says Branchley. “Rescue done! No job too small, no marmot too soggy!”',
  '“Shortcut through Tangle Wood!” calls Branchley proudly. But CLANG! JANGLE! CLONK! The wide, gadgety antlers catch in the low, twisty branches. The foghorn honks by itself. The captain is stuck fast. Drip, drip, goes the rain on his nose.',
  '{name} looks up at the tangle of branches, gadgets and antlers, and spots the problem straight away. “It’s the gadgets! They make your antlers much too wide for these trees. We need to take them all off, quickly!”',
  'Inigo unclips the foghorn. Wigeon unhooks the soup flask. {name} unties the wind-chime. Then Branchley steps backwards on careful, clever legs, bit by bit, turning his head this way and that. Wiggle, wiggle, wiggle… POP! Leaves everywhere!',
  'Free! Branchley’s legs gallop all the way home through the dripping woods, with everyone holding on tight and Yorick squeaking “Faster!” They reach the HQ just before the thunder rolls. BOOM! Everyone is safe, warm and dry.',
  'Branchley wraps Yorick in a fluffy towel and sighs a long, thoughtful sigh. “My fancy antlers nearly stopped us,” he says. “My boring legs saved everybody. All this time, I’ve been proud of the wrong part of me.”',
  'Next morning, Branchley looks in the pool again. This time he admires his knobbly knees. “Fast knees! Strong knees! Wading, leaping, backing-up knees!” He does a little tap dance on the muddy bank. Clippity-clippity-clop! Wigeon applauds with her wings.',
  'The gadgets hang on a hook by the door now, and only a small bell jingles on his antlers. New roll call: “Inigo, knots! Wigeon, lookout! {name}, spotter! Yorick, junior helper! And Captain Branchley… LEGS!” Hoof it, paw it, wing it, GO!',
];

export default {
  id: 'captain-branchleys-antlers-hold-everything',
  title: 'Captain Branchley’s Antlers Hold Everything (Hoof It!)',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'rescue-mission',
  touches: ['rescue-team', 'kind-heroes'],
  source: { tale: 'The Stag at the Pool', origin: 'Aesop’s Fables (Townsend no. 263)' },
  blurb:
    'Captain Branchley of the Bracken Ridge Rescue Crew is very proud of his antlers, which hold a foghorn, a soup flask and a wind-chime, and not at all proud of his knobbly legs. Then a marmot needs rescuing, a storm rolls in, and spotter {name} finds out which part of the captain really saves the day.',
  lesson: 'The plain parts of you that work hard are worth more than the fancy parts you show off.',
  artStyle:
    'Bold risograph-style prints in forest green, fluorescent orange and sky blue, with grainy overlapping inks and chunky shapes, like an action comic for little ones. Bracken Ridge is a ferny hillside with a clear round pool, a wooden HQ hut with a flag, Burblewater Meadow with a stream and a lone rock called Wobble Rock, and Tangle Wood full of low, twisty branches. Captain Branchley is a tall, proud red stag with huge branching antlers hung with a brass foghorn, a white first-aid tin with a red cross, a tartan soup flask and a silver wind-chime, plus very long, thin, knobbly-kneed legs; he wears an orange rescue neckerchief. Inigo is a slim brown-and-cream stoat with a coil of rope over his shoulder. Wigeon is a duck with a chestnut head and a tiny spyglass. Yorick is a round, damp, fluffy marmot. Action lines and sound words in big orange letters.',
  scenes: [
    'Branchley admiring his antlers in a round pool, frowning at his knobbly legs; Inigo, Wigeon and the child lined up for roll call.',
    'Branchley hanging a foghorn, a first-aid tin, a soup flask and a wind-chime on his antlers; Inigo measuring how wide they are.',
    'Wigeon squawking from a pine top with her spyglass; far off, a marmot on a rock in a rising stream, storm clouds rolling in; the team shouting GO.',
    'Branchley galloping and leaping a stream with the team on his back; his legs in a blur; speech bubble crediting his antlers.',
    'Branchley knee-deep in water; soggy Yorick climbing onto his back; the team cheering.',
    'Tangle Wood: the gadgety antlers caught in low branches, foghorn honking, rain dripping on Branchley’s nose.',
    'The child pointing up at the tangle of gadgets, explaining.',
    'Inigo unclipping the foghorn, Wigeon the flask, the child the wind-chime; Branchley backing out with a POP and flying leaves.',
    'Branchley galloping home through the rain, everyone holding on; the HQ hut ahead; a thunderbolt behind them.',
    'Inside the dry hut: Yorick in a fluffy towel; Branchley looking thoughtfully at his legs.',
    'Branchley tap-dancing by the pool, admiring his knees in the reflection; Wigeon clapping her wings.',
    'The gadgets on a hook by the door; the team lined up, Yorick included, everyone pointing proudly at Branchley’s legs.',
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
      ask: 'What should spotter {name} grab for the mission: the rope, or the spyglass?',
      options: [
        {
          icon: '🪢',
          label: 'The rope',
          line: '{name} grabs the rope, and off they go!',
        },
        {
          icon: '🔭',
          label: 'The spyglass',
          line: '{name} grabs the spyglass, and off they go!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Which gadget should {name} tell the team to take off first: the loud foghorn, or the soup flask?',
      options: [
        {
          icon: '📯',
          label: 'The foghorn',
          line: '“Foghorn first!” says {name}.',
        },
        {
          icon: '🥣',
          label: 'The soup flask',
          line: '“Soup flask first!” says {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
