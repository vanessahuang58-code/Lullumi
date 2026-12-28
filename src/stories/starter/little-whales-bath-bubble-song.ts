import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Wavey is not sleepy. Hic!',
  'Bloop, bloop! Bubble up!',
  'Goodnight, coral. Wiggle!',
  'Goodnight, crabs. Click!',
  'Goodnight, seals. Clap… clap…',
  'Freeze! Shh. Turtle.',
  'No more hiccups.',
  '{name} hums. Bloop, bloop.',
  'One big bubble.',
  'Up to {name}’s window.',
  'Pop. “Goodnight, {name}.”',
  'Bloop… bloop… sleep.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Wavey, a little whale in the sea. It’s bedtime. But Wavey is too excited to sleep! Wavey has the hiccups. Hic!',
  'So Wavey sings a bubble song. It helps Wavey get sleepy. Sing it too! “Bloop, bloop, bubble up! Goodnight, goodnight!”',
  'First, Wavey says goodnight to the coral. Coral lives in the sea, and it waves in the water. Wiggle your fingers like coral!',
  'Next, Wavey says goodnight to the crabs. Click your fingers like a crab! “We were ASLEEP,” say the crabs. Oops!',
  'Now Wavey sings slower. “Goodnight, seals.” Clap slowly, like a seal. Clap… clap… The seals yawn.',
  'Shh! Stop! Don’t move. A turtle is asleep in the sea grass. Let’s swim past it very, very quietly.',
  'Each song is slower than the last one. Now Wavey feels calm. And look! The hiccups are all gone!',
  '{name} lives in a house by the sea. {name} is getting ready for bed, and sings the bubble song too.',
  'Wavey hears {name} singing! So Wavey blows one last bubble for {name}. It’s the biggest one of all.',
  'Up, up, up it goes. It floats out of the sea, and all the way to {name}’s window.',
  'Pop! The bubble has a whisper inside. “Goodnight, {name}.” “Goodnight, Wavey,” says {name}.',
  'Wavey snuggles up to Mama Whale. {name} snuggles up in bed. Bloop… bloop… bubble up… goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Down in the deep blue bay, little whale Wavey is not one bit sleepy. Wavey is excited. Hic! And when Wavey gets excited, Wavey gets hiccups.',
  '“First, my bubble song!” Ready? Pop your hands up high and sing it with Wavey: “Bloop, bloop, bubble up! Goodnight, goodnight!”',
  '“Goodnight, coral, pink and bright!” Wiggle your fingers like coral in the water. Wiggle, wiggle, wiggle. Hic! A wobbly bubble.',
  '“Goodnight, crabs, all snug and tight!” Click your fingers like claws. One grumpy crab peeks out. “We were ALREADY asleep.”',
  'Slower now. “Goodnight, seals, upon the rocks.” Clap your hands slowly, like sleepy flippers. Clap… clap… The seals yawn.',
  'FREEZE! Shh. Stay very still. A sea turtle is sleeping in the seagrass. Now tiptoe-swim past, slowly, slowly.',
  'Each song gets slower, and slower. And Wavey notices something. The hiccups have floated away.',
  'Up in the little house above the bay, {name} is at the window in pajamas, humming the bubble song too.',
  'Wavey hears it. “One last bubble,” Wavey whispers, “for {name}.” Wavey blows the biggest, slowest bubble of all.',
  'Up, up it floats, through the dark water, over the sand, all the way to {name}’s window, shining with moonlight.',
  'Pop! goes the bubble, very softly. A tiny whisper comes out: “Goodnight, {name}.” “Goodnight, Wavey,” whispers {name}.',
  'Wavey snuggles up to Mama Whale. {name} snuggles into bed. Whisper it one last time: bloop… bloop… bubble up… goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Down in the deep blue bay, little whale Wavey is not one bit sleepy. Wavey is excited, wiggly and wide awake. Hic! And when Wavey gets excited, Wavey always gets the hiccups.',
  '“First, my bubble song!” says Wavey. Ready? Pop your hands up high, like bubbles, and sing it loud with Wavey: “Bloop, bloop, bubble up! Goodnight, goodnight!”',
  '“Goodnight, coral, pink and bright!” Wiggle your fingers like coral swaying in the water. Wiggle, wiggle, wiggle. Hic! Out pops a funny, wobbly bubble.',
  '“Goodnight, crabs, all snug and tight!” Click your fingers like little claws. Click, click. One grumpy crab peeks out of the sand. “We were ALREADY asleep.”',
  'Slower now. “Goodnight, seals, upon the rocks, with whiskers soft as winter socks.” Clap your hands slowly, like sleepy flippers. Clap… clap… The seals yawn.',
  'FREEZE! Shh. Stay very, very still. A sea turtle is sleeping in the swaying seagrass. Now tiptoe-swim past her, slowly, slowly. Don’t wake her up.',
  'Each song gets slower, and softer, and slower still. And Wavey notices something. The hiccups have gone, floated away like bubbles. Wavey yawns.',
  'Up in the little house above the bay, {name} is at the window in pajamas, swaying and humming the bubble song too. Bloop, bloop…',
  'Wavey hears it, far away. “One last bubble,” Wavey whispers. “The biggest one, for {name}.” Wavey breathes in deep and blows the slowest bubble of all.',
  'Up, up it floats, through the dark water, out into the night, over the sand and the garden gate, all the way to {name}’s window, shining with moonlight.',
  'Pop! goes the bubble, very, very softly. A tiny whisper comes out: “Goodnight, {name}.” {name} leans close to the glass. “Goodnight, Wavey.”',
  'Wavey snuggles up to Mama Whale. {name} snuggles into a warm bed. Now whisper it, one last time, as quiet as you can: bloop… bloop… bubble up… goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Down in the deep blue bay, little whale Wavey is not one bit sleepy. Wavey is excited, wiggly and wide, wide awake. Hic! And when Wavey gets excited, Wavey always, always gets the hiccups.',
  '“Not yet, Mama! First, my bubble song!” says Wavey. Ready? Pop your hands up high, like bubbles, and sing it loud with Wavey: “Bloop, bloop, bubble up! Goodnight, goodnight!”',
  '“Goodnight, coral, pink and bright!” Wiggle your fingers like coral swaying in the water. Wiggle, wiggle, wiggle. Hic! Out pops a funny, wobbly bubble shaped like a bean.',
  '“Goodnight, crabs, all snug and tight!” Click your fingers like little claws. Click, click, click. One grumpy crab peeks out of the sand. “Excuse me. We were ALREADY asleep.”',
  'Slower now. “Goodnight, seals, upon the rocks, with whiskers soft as winter socks.” Clap your hands slowly, like sleepy flippers. Clap… clap… The seals yawn huge, whiskery yawns.',
  'FREEZE! Shh. Stay very, very still. A sea turtle is sleeping in the swaying seagrass, older than anyone. Now tiptoe-swim past her, slowly, slowly. Don’t wake her up.',
  'Each song gets slower, and softer, and slower still, like a wave going out. And Wavey notices something. The hiccups have gone, floated away like bubbles. Wavey yawns.',
  'Up in the little house above the bay, {name} is at the window in pajamas, swaying side to side and humming the bubble song too, very softly. Bloop, bloop…',
  'Wavey hears it, far away and faint. “One last bubble,” Wavey whispers. “The biggest one, for {name}.” Wavey breathes in deep, deep, deep and blows the slowest bubble of all.',
  'Up, up it floats, through the dark water, out into the night, over the pale sand and the garden gate, all the way to {name}’s window, shining like a little moon.',
  'Pop! goes the bubble, very, very softly, against the glass. A tiny whisper comes out: “Goodnight, {name}.” {name} leans close to the window. “Goodnight, Wavey.”',
  'Wavey snuggles up to Mama Whale. {name} snuggles into a warm bed. Now whisper it, one last time, as quiet as you can, as quiet as a bubble: bloop… bloop… bubble up… goodnight.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Down in the deep blue bay, little whale Wavey is not one bit sleepy. Wavey is excited, wiggly and wide, wide awake, flipping a tail at the moon. Hic! And when Wavey gets excited, Wavey always, always gets the hiccups.',
  '“Not yet, Mama! First, my bubble song!” says Wavey. Mama Whale smiles a slow whale smile. Ready? Pop your hands up high, like bubbles, and sing it loud with Wavey: “Bloop, bloop, bubble up! Goodnight, goodnight!”',
  '“Goodnight, coral, pink and bright!” Wiggle your fingers like coral swaying in the water. Wiggle, wiggle, wiggle. Hic! Out pops a funny, wobbly bubble shaped like a bean. The little fish dart round it, puzzled.',
  '“Goodnight, crabs, all snug and tight!” Click your fingers like little claws. Click, click, click. One grumpy crab peeks out of the sand and folds his claws. “Excuse me. We were ALREADY asleep. Thank you so much.”',
  'Slower now. “Goodnight, seals, upon the rocks, with whiskers soft as winter socks.” Clap your hands slowly, like sleepy flippers. Clap… clap… The seals stretch out and yawn huge, whiskery yawns.',
  'FREEZE! Shh. Stay very, very still. A sea turtle is sleeping in the swaying seagrass, older than anyone in the whole bay. Now tiptoe-swim past her, slowly, slowly, slowly. Don’t wake her up.',
  'Each song gets slower, and softer, and slower still, like a wave going out at night. And Wavey notices something. The hiccups have gone, floated away like bubbles. Wavey yawns a long, wobbly yawn.',
  'Up in the little house above the bay, {name} is at the window in pajamas, swaying side to side and humming the bubble song too, very softly, breath making a little cloud on the glass. Bloop, bloop…',
  'Wavey hears it, far away and faint, floating down through the water. “One last bubble,” Wavey whispers. “The biggest one, for {name}.” Wavey breathes in deep, deep, deep and blows the slowest bubble of all.',
  'Up, up it floats, through the dark water, out into the cool night air, over the pale sand and the garden gate, all the way to {name}’s window, shining like a little moon that has come to visit.',
  'Pop! goes the bubble, very, very softly, against the glass. A tiny whisper comes out of it: “Goodnight, {name}.” {name} leans close to the window and whispers back. “Goodnight, Wavey. Sleep tight.”',
  'Wavey snuggles up close to Mama Whale. {name} snuggles into a warm bed. Now whisper it, one last time, as quiet as you can, as quiet as a bubble, as quiet as the sea: bloop… bloop… bubble up… goodnight.',
];

export default {
  id: 'little-whales-bath-bubble-song',
  title: 'Little Whale’s Bubble Song',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'sing-along',
  touches: ['slow-down', 'shout-along'],
  blurb:
    'Little whale Wavey is too excited to sleep, and has the hiccups to prove it! Sing the bubble song along with Wavey to the coral, the crabs and the sleepy seals, slower each time, until the last bubble floats all the way up to {name}’s window.',
  lesson: 'Slowing down, one song at a time, helps big wiggles settle into sleep.',
  artStyle:
    'Dreamy wet-on-wet watercolor in deep night blues and soft glowing teals, with white-ink bubbles and gentle moonlight rippling through the water: a quiet bay with pink coral, sandy hollows where small round crabs peek out, rocks with plump silvery seals, a huge old sea turtle asleep in swaying seagrass, and a small white house with one lit window above the shore. Wavey is a small, round, baby-blue whale with a pale tummy, big sleepy eyes and a little spout; Mama Whale is a vast, gentle shadow in deep indigo. Bubbles get bigger and slower across the pages, and song notes drift up like tiny fish. Palette of midnight blue, sea teal, coral pink and moon silver. Calm, cozy and musical.',
  scenes: [
    'Wavey flipping at the moon with a hiccup bubble; Mama Whale nearby.',
    'Wavey singing; bubbles rising; children’s hands popping up like bubbles.',
    'Pink coral swaying; a wobbly bean-shaped bubble.',
    'A grumpy crab peeking out of the sand with claws folded.',
    'Sleepy seals on the rocks, yawning.',
    'A huge old sea turtle asleep in the seagrass; Wavey frozen still.',
    'Wavey yawning; the hiccups floating away as little bubbles.',
    'The child at a lit window above the bay, humming in pajamas.',
    'Wavey blowing one big, slow bubble.',
    'The bubble floating over the sand and garden gate to the window.',
    'The bubble popping softly against the glass; the child whispering goodnight.',
    'Wavey curled against Mama Whale; the child asleep in bed.',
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
      ask: 'How should {name} sing the bubble song with Wavey: loud like a foghorn, or soft like rain?',
      options: [
        {
          icon: '📯',
          label: 'Loud like a foghorn',
          line: '{name} sings it loud as a foghorn: BLOOP, BLOOP!',
        },
        {
          icon: '🌧️',
          label: 'Soft like rain',
          line: '{name} sings it soft as rain: bloop, bloop.',
        },
      ],
    },
    {
      afterPage: 5,
      ask: 'How should {name} say goodnight to the sleepy seals: a slow wave, or a blown kiss?',
      options: [
        {
          icon: '👋',
          label: 'A slow wave',
          line: '{name} waves goodnight to the seals, slow and sleepy.',
        },
        {
          icon: '😘',
          label: 'A blown kiss',
          line: '{name} blows the seals a sleepy goodnight kiss.',
        },
      ],
    },
  ],
} satisfies StarterStory;
