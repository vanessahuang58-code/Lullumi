import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'First day! Wobbly.',
  'Back in the pouch!',
  'A warm pebble.',
  'Hello, Kip!',
  'Bye-bye, Mum.',
  '{name} holds a paw.',
  'Paint, paint.',
  'Hello, Wren.',
  'Hop! Dig!',
  'Snack and story.',
  'Mum is back!',
  'Tomorrow too!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Kip is a baby kangaroo. Today is his first day at school. He is nervous.',
  'Kip hops back into Mum’s pouch. “I don’t want to go!” he says.',
  'Mum gives him a warm stone from home. “Hold this when you miss me,” she says. “I’ll come back after story time.”',
  '{name}, Lumi and Dream say hello. {name} shows Kip where to put his bag.',
  'Mum hops away. Kip feels sad. He holds his stone tight.',
  '“It’s okay to miss your mum,” says {name}. “She’ll come back. Let’s go and have fun!”',
  'Kip paints a picture. Then he sees a little wombat. She is sitting all alone.',
  'Her name is Wren. She misses home too. She has a feather from home, just like Kip has his stone!',
  'Kip shows Wren how to hop. Wren shows Kip how to dig. Now they are friends!',
  'They share their snacks. Then it’s story time.',
  'Mum comes back, just like she said! “I had the best day!” says Kip.',
  'At night, Kip puts his stone under his pillow. He can’t wait to go back to school!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Today is Kip the joey’s first day at Bush School. His tummy feels full of butterflies.',
  'At the gate, Kip dives right back into Mum’s pouch. “I don’t want to go!” he says.',
  'Mum gives Kip a smooth, warm pebble from home. “Hold this when you miss me. I’ll be back after story time.”',
  '{name}, Lumi and Dream are school helpers. They say hello and show Kip a hook for his bag.',
  'Mum hops away, waving. Kip’s lip wobbles. He holds his pebble tight. It feels warm.',
  '{name} holds Kip’s paw. “It’s okay to miss your mum. She’ll come back. Let’s have some fun.”',
  'At painting time, Kip paints a big red sun. Then he sees a little wombat, sitting alone.',
  'Her name is Wren, and she’s nervous too. She shows Kip a feather from home. Kip shows his pebble.',
  'Kip teaches Wren to hop. Wren teaches Kip to dig. They laugh and laugh.',
  'They share snacks under the gum tree. Then everyone listens to a story.',
  'After story time, there’s Mum! Kip hops into her arms. “I had the best day!”',
  'That night, Kip puts his pebble under his pillow. He can’t wait for tomorrow.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Today is a big day. It’s Kip the little kangaroo’s very first day at Bush School. His tummy feels wiggly, as if it’s full of fluttering butterflies.',
  'When they reach the school gate, Kip takes one look at all the new faces and dives right back into Mum’s pouch, head first. “I don’t want to go!” he says.',
  'Mum gives Kip a smooth, round pebble from the creek by their home. It’s warm from her paw. “Hold this whenever you miss me,” she says. “I’ll be back after story time.”',
  '{name}, Lumi the fox and Dream the bunny are school helpers today. They say a friendly hello and show Kip a little hook, just for him, to hang his bag on.',
  'Then Mum gives Kip a big hug and hops away, waving. Kip’s lip wobbles. He holds his pebble very tight. It still feels warm, like Mum’s paw.',
  '{name} kneels down and holds Kip’s other paw. “It’s okay to miss your mum,” says {name}. “She’s coming back. Shall we go and do something fun?”',
  'At painting time, Kip paints a big red sun with a smiley face. Then he notices a little wombat in the corner, sitting all by herself, looking at her toes.',
  'Her name is Wren, and it’s her first day too. She’s nervous, just like Kip. She shows him a soft grey feather from home. Kip shows her his pebble.',
  'Out in the yard, Kip teaches Wren how to hop, boing, boing. Wren teaches Kip how to dig a tunnel in the sand. They laugh so much they fall over.',
  'At snack time, they share apple slices under the big gum tree. Then everybody sits on the mat to listen to a story about a brave little emu.',
  'And when story time ends, there’s Mum, waiting at the gate, just like she promised! Kip hops into her arms. “Mum, I had the best day!”',
  'That night, Kip tucks his warm pebble under his pillow. He thinks about painting and hopping and digging and Wren. And he can’t wait for tomorrow.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Today is a big, big day. It’s Kip the little kangaroo’s very first day at Bush School. His tummy feels wiggly and jiggly, as if it’s full of fluttering butterflies that won’t sit still.',
  'When they reach the school gate, Kip takes one look at all the new faces and the big, noisy playground, and dives right back into Mum’s pouch, head first. “I don’t want to go!” he says, muffled.',
  'Mum gives Kip a smooth, round pebble from the creek by their home. It’s warm from her paw. “Hold this whenever you miss me,” she says softly. “And I’ll be back after story time. I promise.”',
  '{name}, Lumi the fox and Dream the bunny are school helpers today. They say a friendly hello and show Kip a little hook with his name on it, just for him, to hang his bag on.',
  'Then Mum gives Kip a great big hug and hops away, waving over her shoulder. Kip’s lip wobbles. He holds his pebble very tight. It still feels warm, just like Mum’s paw.',
  '{name} kneels down and holds Kip’s other paw. “It’s okay to miss your mum,” says {name} gently. “Missing someone means you love them. She’s coming back. Shall we go and do something fun?”',
  'At painting time, Kip paints a big red sun with a smiley face. Then he notices a little wombat in the corner, sitting all by herself, looking down at her toes and not painting anything.',
  'Her name is Wren, and it’s her first day too. She’s nervous, just like Kip. She shows him a soft grey feather from her home. Kip shows her his pebble. They both smile a little.',
  'Out in the yard, Kip teaches Wren how to hop, boing, boing, boing. Wren teaches Kip how to dig a tunnel in the sandpit. They laugh so much that they both fall over in the sand.',
  'At snack time, they share apple slices under the big gum tree. Then everybody sits together on the mat to listen to a story about a brave little emu who learned to swim.',
  'And when story time ends, there’s Mum, waiting at the gate, just like she promised she would be! Kip hops into her arms so fast. “Mum, Mum, I had the best day!”',
  'That night, Kip tucks his warm pebble under his pillow. He thinks about painting and hopping and digging and his new friend Wren. And he can’t wait for tomorrow.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Today is a big, big day. It’s Kip the little kangaroo’s very first day at Bush School, and he has a brand-new bag. But his tummy feels wiggly and jiggly, as if it’s full of fluttering butterflies that simply won’t sit still.',
  'When they reach the school gate, Kip takes one look at all the new faces and the big, noisy playground, and dives straight back into Mum’s pouch, head first, with only his feet sticking out. “I don’t want to go!” he says, all muffled.',
  'Mum gently lifts him out and gives him a smooth, round pebble from the creek by their home. It’s still warm from her paw. “Hold this whenever you miss me,” she says softly. “And I’ll be back right after story time. I promise.”',
  '{name}, Lumi the fox and Dream the bunny are school helpers today, with special badges. They say a friendly hello and show Kip a little hook with his name painted above it, just for him, to hang his new bag on.',
  'Then Mum gives Kip a great big hug and hops away down the path, waving over her shoulder. Kip’s lip wobbles, and his eyes go blurry. He holds his pebble very tight. It still feels warm, just like Mum’s paw.',
  '{name} kneels down and holds Kip’s other paw. “It’s okay to miss your mum,” says {name} gently. “Missing someone just means you love them a lot. She’s coming back. Shall we go and do something fun while we wait?”',
  'At painting time, Kip paints a big red sun with a smiley face and long, wiggly rays. Then he notices a little wombat in the corner, sitting all by herself, looking down at her toes and not painting anything at all.',
  'Her name is Wren, and it’s her first day too. She’s nervous, just like Kip, maybe even more. She shows him a soft grey feather that she brought from home. Kip shows her his warm pebble. They both smile, just a little bit.',
  'Out in the yard, Kip teaches Wren how to hop, boing, boing, boing, though she’s not very bouncy. Wren teaches Kip how to dig a tunnel in the sandpit, which he’s not very good at. They laugh so much that they both fall over in the sand.',
  'At snack time, they sit together and share apple slices in the shade of the big gum tree. Then everybody gathers on the mat to listen to a story about a brave little emu who was scared of water but learned to swim.',
  'And when story time ends, there’s Mum, waiting at the gate, exactly as she promised she would be! Kip hops across the yard and into her arms so fast that he nearly knocks her over. “Mum, Mum, I had the best day ever!”',
  'That night, Kip tucks his warm pebble under his pillow, just in case. He thinks about red suns and hopping and digging and his new friend Wren, and the butterflies in his tummy have all gone to sleep. He can’t wait for tomorrow.',
];

export default {
  id: 'little-kangaroos-first-day',
  title: 'The Little Kangaroo’s First Day',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'It’s Kip the joey’s very first day at Bush School, and his tummy is full of butterflies. At the gate, he dives straight back into Mum’s pouch. “I don’t want to go!”',
  lesson:
    'New things can feel scary. It’s okay to miss someone, and grown-ups who love us come back.',
  artStyle:
    'Warm, reassuring feelings picture-book art in soft watercolor and colored pencil: a sunny Australian bush school with a gum tree, a tiny joey named Kip with a new bag diving into his mum’s pouch, a smooth warm creek pebble, little hooks with painted names, a painting table with a big red smiley sun, a shy little wombat named Wren with a grey feather, a sandpit with tunnels, apple slices in the shade, a story mat, Kip leaping into Mum’s arms at the gate. Warm ochre, eucalyptus green, sky blue and soft red. Lumi is a small orange fox with a glowing tail, Dream a white bunny, both wearing helper badges. Gentle, cozy and hopeful.',
  scenes: [
    'Kip the little kangaroo with a new bag, a nervous tummy, at the gate of Bush School.',
    'Kip diving head first back into Mum’s pouch, feet sticking out.',
    'Mum giving Kip a smooth, warm pebble from the creek.',
    'The child, Lumi the orange fox and Dream the white bunny, wearing helper badges, showing Kip his named hook.',
    'Mum hopping away waving; Kip holding his pebble tight, lip wobbling.',
    'The child kneeling and holding Kip’s paw kindly.',
    'Kip painting a big red smiley sun; a little wombat sitting alone in the corner.',
    'Wren the wombat showing a grey feather; Kip showing his pebble.',
    'Kip teaching Wren to hop; Wren teaching Kip to dig in the sandpit; both laughing.',
    'Sharing apple slices under a gum tree; story time on the mat.',
    'Kip leaping into Mum’s arms at the gate after story time.',
    'Kip asleep with the pebble under his pillow, smiling.',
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
      ask: 'What should {name} tell Kip about school: “There’s a sandpit!” or “There’s a story mat!”?',
      options: [
        {
          icon: '🏖️',
          label: '“A sandpit!”',
          line: '“There’s a sandpit for digging,” {name} tells Kip. Kip’s ears twitch with interest.',
        },
        {
          icon: '📖',
          label: '“A story mat!”',
          line: '“There’s a story mat with cushions,” {name} tells Kip. Kip’s eyes grow wide.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} help Kip and Wren dig: a long tunnel, or a deep, deep hole?',
      options: [
        {
          icon: '🕳️',
          label: 'A long tunnel',
          line: '{name} helps them dig a long tunnel. Their paws meet in the middle. Hooray!',
        },
        {
          icon: '⛏️',
          label: 'A deep hole',
          line: '{name} helps them dig a hole so deep that Wren disappears inside, giggling.',
        },
      ],
    },
  ],
} satisfies StarterStory;
