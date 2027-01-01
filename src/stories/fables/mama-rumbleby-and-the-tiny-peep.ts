import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Big Mama Rumbleby.',
  'One star, two… PEEP!',
  'Night two. Reasons!',
  'PEEP! Hide!',
  'PEEP! Hide again!',
  'Hmm, {name}…',
  'Night four. One step.',
  'Night five. Three steps.',
  'Night six. Seven steps!',
  'Night seven. Look!',
  'A tiny frog!',
  'Hello, little Peet.',
  'One peep, two peeps…',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Mama Rumbleby is a rhino. She’s so big! She lives by a river. “I’m not scared of anything!” she says.',
  'Night one. Her baby is Wobbin. He counts the stars. One, two… PEEP! What’s that? Mama runs away!',
  'Night two. “Don’t be scared, Mama,” says Wobbin. “You’re so big! You have a horn, and you’re strong!”',
  '“That’s right,” says Mama. PEEP! She hides behind a tree. But she’s too big to hide!',
  'Night three. Wobbin tells her again how strong she is. Mama nods. PEEP! She hides again.',
  '“Telling her doesn’t help,” says Wobbin. {name} listens. The peep is coming from the tall grass. Let’s go and see!',
  'Night four. {name} and Wobbin hold Mama’s foot. They take one step. PEEP! This time, she doesn’t run!',
  'Night five. They take three steps. PEEP! Mama shakes a little. But she keeps going!',
  'Night six. They take seven steps. Now they’re right next to the tall grass. Mama’s knees go knock, knock!',
  'Night seven. Mama takes a big breath. She looks behind the grass, and she sees…',
  'A tiny frog! His name is Peet. He’s shaking. “Please don’t step on me!” he says. He’s scared of HER!',
  'Mama gets down very low. “I was scared of you,” she whispers. “And you were scared of me!”',
  'Now Peet sings softly. Peep, peep. It’s a nice sound! Wobbin counts the peeps to fall asleep.',
  'Mama lies down. She’s not scared now. Peet sits on her horn. Goodnight, Peet. Goodnight, Wobbin. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'By Mudmellow River lives Mama Rumbleby, the biggest rhino of all. “Nothing frightens a Rumbleby!” she says.',
  'On night one, little Wobbin counts the stars. One, two, three… PEEP! Mama crashes into the reeds.',
  'On night two, Wobbin counts reasons. “One, you’re as big as a hill. Two, your horn! Three, your tough skin!”',
  '“Quite right,” says Mama. PEEP! She hides behind a skinny palm tree. Both her ends stick out.',
  'On night three, Wobbin counts five reasons, louder. Mama nods. PEEP! She hides under a lily pad.',
  'Wobbin sighs. “Talking doesn’t make her brave.” {name} listens. The peep always comes from one tall reed.',
  'On night four, Wobbin and {name} hold Mama’s big foot. Together they take one step. PEEP! She stays!',
  'On night five, they take three steps. PEEP! Mama wobbles, and hums a little hum, and keeps going.',
  'On night six, they take seven steps, right up to the tall reed. Mama’s knees knock like coconuts.',
  'On night seven, Mama takes a deep breath, holds {name} close and peeks behind the reed. Something is there…',
  'It’s a frog the size of a button! PEEP! And he is shaking. “Please don’t squash me!” says Peet.',
  'Mama kneels down very slowly. “I was scared of you,” she whispers, “and you were scared of me.”',
  'Peet sings his peep softly, like a lullaby. Wobbin counts peeps instead of stars. One peep, two peeps…',
  'Mama lies down with a sleepy sigh. Peet sits on her horn. Goodnight, Wobbin. Goodnight, Peet. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'By Mudmellow River lives Mama Rumbleby, the biggest rhino in the valley, with skin like a stone wall and a daisy chain on her horn. “Nothing frightens a Rumbleby!” she says.',
  'On night one, little Wobbin lies on her back and counts the stars. One, two, three… PEEP! Mama crashes into the reeds, and Wobbin has to start again.',
  'On night two, Wobbin counts reasons instead. “One, you’re as big as a hill. Two, your horn is as long as a paddle. Three, your skin is super tough!”',
  '“Quite right,” says Mama. “Nothing frightens a Rumbleby.” PEEP! She dives behind a skinny palm tree. Her head sticks out one side and her bottom sticks out the other.',
  'On night three, Wobbin counts five reasons, even louder. “Four, you run fast! Five, your snore scares thunder!” Mama nods. PEEP! She hides under a very small lily pad.',
  'Wobbin flops down. “Five good reasons, and she’s still scared. Talking doesn’t make anyone brave.” {name} listens hard. The peep always comes from one tall reed.',
  'On night four, Wobbin holds the other side of Mama’s great big foot. Together, they take one step towards the tall reed. PEEP! Mama trembles, but she stays.',
  'On night five, they take three steps. PEEP! Mama wobbles. She hums a little rhino hum to herself, and she keeps going, one, two, three.',
  'On night six, they take seven whole steps, right up to the tall reed. Mama’s knees knock together like two coconuts. “Tomorrow,” she whispers. “I’ll look tomorrow.”',
  'On night seven, Mama takes a deep breath, holds {name} close, and peeks very slowly behind the tall reed. Something small is sitting there in the moonlight…',
  'It’s a frog the size of a button, with a throat that puffs up like a bubble. PEEP! And he is shaking all over. “Please don’t squash me!” squeaks Peet.',
  'Mama kneels down very, very slowly. “I was scared of you,” she whispers, “and you were scared of me.” Peet stops shaking. Wobbin beams.',
  'Peet sings his peep again, soft and sleepy now, like a lullaby. Wobbin counts peeps instead of stars. One peep… two peeps… three peeps…',
  'Mama Rumbleby lies down by the river with a big, sleepy sigh. Peet curls up in her daisy chain. Goodnight, Wobbin. Goodnight, Peet. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'By Mudmellow River, under a sky full of stars, lives Mama Rumbleby, the biggest rhino in the valley, with skin like a stone wall and a daisy chain on her horn. “Nothing frightens a Rumbleby!” she says.',
  'On night one, little Wobbin lies on Mama’s back and counts the stars. One, two, three… PEEP! Mama crashes headfirst into the reeds, and Wobbin has to start counting all over again.',
  'On night two, Wobbin counts reasons instead. “One, you’re as big as a hill. Two, your horn is as long as a paddle. Three, your skin is tougher than a tree trunk!”',
  '“Quite right,” says Mama. “Nothing frightens a Rumbleby.” PEEP! She dives behind a skinny palm tree. Her head sticks out one side and her round bottom sticks out the other.',
  'On night three, Wobbin counts five reasons, even louder. “Four, you can run faster than a truck! Five, your snore scares away thunder!” Mama nods. PEEP! She hides under a very small lily pad.',
  'Wobbin flops into the mud. “Five good reasons, and she’s still scared. Talking doesn’t make anyone brave.” {name} sits very still and listens. The peep always comes from one tall reed.',
  'On night four, Wobbin holds the other side of Mama’s great big foot. Together, all three of them take one step towards the tall reed. PEEP! Mama trembles, but she stays.',
  'On night five, they take three steps. PEEP! Mama wobbles. She hums a low rhino hum to herself, “Hmm-mm, hmm-mm,” and she keeps going. One, two, three.',
  'On night six, they take seven whole steps, right up to the tall reed. Mama’s knees knock together like two coconuts. “Tomorrow,” she whispers. “I’ll look tomorrow. Probably.”',
  'On night seven, Mama takes a long, deep breath, holds {name} close, and peeks very, very slowly behind the tall reed. Something small is sitting there in the moonlight…',
  'It’s a frog the size of a button, with a throat that puffs up like a bubble. PEEP! He is the loudest tiny singer on the river, and he is shaking all over. “Please don’t squash me!” squeaks Peet.',
  'Mama kneels down very, very slowly. “I was scared of you,” she whispers, “and you were scared of me.” Peet stops shaking. Wobbin beams from ear to ear.',
  'Peet sings his peep again, soft and sleepy now, like a lullaby across the water. Wobbin counts peeps instead of stars. One peep… two peeps… three peeps…',
  'Mama Rumbleby lies down by the river with a big, sleepy sigh. Peet curls up in her daisy chain. Goodnight, Wobbin. Goodnight, Peet. Goodnight, brave Mama. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'By Mudmellow River, under a sky full of stars, lives Mama Rumbleby, the biggest rhino in the valley, with skin like an old stone wall and a daisy chain on her horn. “Nothing frightens a Rumbleby!” she tells everyone, every single day.',
  'On night one, little Wobbin lies on Mama’s broad back and counts the stars, because Wobbin counts everything. One, two, three… PEEP! Mama crashes headfirst into the reeds, and Wobbin has to start counting all over again.',
  'On night two, Wobbin counts reasons instead. “One, you’re as big as a hill. Two, your horn is as long as a canoe paddle. Three, your skin is tougher than a tree trunk. So why run?”',
  '“Quite right,” says Mama. “Nothing frightens a Rumbleby.” PEEP! She dives behind a skinny palm tree. Her head sticks out one side, her round bottom sticks out the other, and the palm tree looks embarrassed.',
  'On night three, Wobbin counts five reasons, even louder. “Four, you can run faster than a truck! Five, your snore scares away thunder!” Mama nods firmly. PEEP! She hides under a very small lily pad.',
  'Wobbin flops into the mud. “Five excellent reasons, and she’s still scared. Talking doesn’t make anyone brave.” {name} sits very still and listens to the river. The peep always comes from one tall reed.',
  'On night four, Wobbin holds the other side of Mama’s great big foot. Together, all three of them take one careful step towards the tall reed. PEEP! Mama trembles from horn to tail, but she stays.',
  'On night five, they take three steps. PEEP! Mama wobbles. She hums a low rhino hum to calm herself, “Hmm-mm, hmm-mm,” and she keeps going anyway, one slow step at a time. One, two, three.',
  'On night six, they take seven whole steps, right up to the tall reed. Mama’s knees knock together like two coconuts in a bag. “Tomorrow,” she whispers to the stars. “I’ll look tomorrow. Probably. Maybe. Possibly.”',
  'On night seven, Mama takes a long, deep breath, holds {name} close, and peeks very, very slowly behind the tall reed. Something small is sitting there, glowing green in the moonlight…',
  'It’s a frog the size of a button, with a throat that puffs up like a bubble. PEEP! He is the loudest tiny singer on the whole river, and he is shaking all over. “Please don’t squash me!” squeaks Peet.',
  'Mama kneels down very, very slowly, so the ground hardly shakes. “I was scared of you,” she whispers, “and you were scared of me.” Peet stops shaking. Wobbin beams from one ear to the other.',
  'Peet sings his peep again, soft and sleepy now, like a lullaby drifting across the water. Wobbin counts peeps instead of stars. One peep… two peeps… three peeps… and his eyes grow heavy and slow.',
  'Mama Rumbleby lies down by the river with a big, sleepy sigh. Peet curls up in her daisy chain, as snug as a bead. Goodnight, Wobbin. Goodnight, Peet. Goodnight, brave Mama. Goodnight, {name}.',
];

export default {
  id: 'mama-rumbleby-and-the-tiny-peep',
  title: 'Mama Rumbleby and the Tiny Peep (Seven Nights, Seven Steps)',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'counting-days',
  touches: ['counting-along', 'feelings-strategy', 'big-little-moments'],
  source: { tale: 'The Fawn and His Mother', origin: "Aesop's Fables (Townsend no. 20)" },
  blurb:
    'Mama Rumbleby is the biggest rhino by the river, and nothing frightens a Rumbleby. Except a PEEP in the dark. Little Wobbin counts out five excellent reasons to be brave, and none of them work, so {name} tries counting something else: steps.',
  lesson:
    'You can’t talk someone out of being scared, but you can walk beside them, one small step at a time.',
  artStyle:
    'Soft chalk pastel on dusky blue-grey paper, with smudgy edges and moonlight drawn in pale yellow strokes. Palette of night blue, river teal, reed green, warm clay grey for the rhinos, cream daisies and one bright frog green. Mudmellow River winds through a warm valley with tall reeds, skinny palm trees, round lily pads and a huge starry sky; each night page shows a small moon that grows a little fuller, and a row of chalk tally marks for the night’s number. Mama Rumbleby is an enormous, rounded grey rhino with wrinkly, stone-wall skin, small kind eyes, long eyelashes and a daisy chain hung on her big horn; she looks proud by day and wonderfully silly when she hides. Wobbin is a small, pudgy rhino calf with just a bump of a horn, who counts on his toes. Peet is a frog the size of a button, bright green with a dark X on his back and a throat that puffs into a big pale bubble when he peeps. The child is wrapped in a soft blanket and sits close to the rhinos. Gentle, cozy and funny, getting darker and quieter towards the end.',
  scenes: [
    'Mudmellow River at dusk: huge Mama Rumbleby with a daisy chain on her horn, chin up proudly; little Wobbin beside her; the child wrapped in a blanket.',
    'Night one, one tally mark: Wobbin lying on Mama’s back counting stars; a PEEP sound shape from the reeds; Mama crashing headfirst into the reeds.',
    'Night two, two tally marks: Wobbin counting reasons on his toes; little thought pictures of a hill, a paddle and a tree trunk.',
    'Mama hiding behind a skinny palm tree, her head out one side and her bottom out the other; the palm tree looking embarrassed.',
    'Night three, three tally marks: Wobbin shouting reason number five; Mama crouched under a lily pad far too small for her.',
    'Wobbin flopped in the mud; the child listening, one hand cupped to an ear, pointing at a single tall reed.',
    'Night four, four tally marks: the child and Wobbin each holding a side of Mama’s huge foot; one footprint in the mud towards the reed.',
    'Night five, five tally marks: three footprints; Mama humming with her eyes shut, music notes floating up.',
    'Night six, six tally marks: seven footprints reaching the tall reed; Mama’s knees knocking.',
    'Night seven, seven tally marks, a full moon: Mama peeking round the reed, holding the child close; a small green glow behind it.',
    'Close up: tiny Peet the frog, throat puffed like a bubble mid-PEEP, shaking, looking up at an enormous rhino face.',
    'Mama kneeling very slowly, nose to nose with Peet; Wobbin beaming.',
    'Peet singing softly on a lily pad; Wobbin counting peeps with sleepy eyes; little music notes drifting over the water.',
    'Mama asleep by the river, Wobbin snuggled against her, Peet curled in the daisy chain on her horn, the child yawning under the blanket and the stars.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'How can {name} help Mama be brave: hold her big foot, or hum her a song?',
      options: [
        {
          icon: '🦶',
          label: 'Hold her foot',
          line: '{name} holds one side of Mama’s big foot.',
        },
        {
          icon: '🎵',
          label: 'Hum a song',
          line: '{name} hums a soft song and pats Mama’s big foot.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'What should Mama say to tiny Peet, {name}: “Hello,” or “Sorry I hid”?',
      options: [
        {
          icon: '👋',
          label: 'Hello',
          line: '“Hello, little one,” whispers Mama.',
        },
        {
          icon: '💚',
          label: 'Sorry I hid',
          line: '“Sorry I hid from you,” whispers Mama.',
        },
      ],
    },
  ],
} satisfies StarterStory;
