import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Grandma’s house. So far.',
  'A new bed.',
  'Look! A glow.',
  'Over the river…',
  '…to the moon!',
  'Hand on heart. Think.',
  'Tug! Warm!',
  '“Goodnight, plants!”',
  'Glows everywhere!',
  'To everyone you love.',
  'You are in the middle.',
  'Glow on. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Tonight, {name}, you’re sleeping at Grandma’s house. It’s a long way from your house.',
  'This bed is soft, but it’s not your bed. You miss your home. It feels so far away.',
  'Luna the star pup lies down next to you. “Look!” she says. A gold light is coming out of your heart!',
  'The light gets longer and longer. It goes out the window. It goes over the hills and the river.',
  'It goes over the mountains and the sea. It goes all the way up to the moon! It never breaks.',
  '“The light comes from love,” says Luna. “Put your hand on your heart. Think of someone you love.”',
  'Oh! Did you feel that? Your light just got warm. That means someone far away is thinking of you, too!',
  'Downstairs, Grandma is saying goodnight to her plants. She does it every night. She loves them very much.',
  '“And goodnight to everyone far away,” says Grandma. Look! A light is coming out of her heart, too!',
  'Your light can go to anyone you love. It can go to a friend, a baby or even a dog!',
  'So you’re not all alone, {name}. All the people you love have lights, and they all come to you.',
  'Your light will stay on all night long. So close your eyes. Goodnight, {name}. Sleep tight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Tonight, {name}, you are sleeping somewhere new: Grandma’s house, past three rivers and one long bridge.',
  'The bed is soft, but it isn’t yours. The pillow smells of lavender. Home feels very far away.',
  'Then Luna the star pup curls up beside you. “Look,” she whispers. A thin golden glow shines from your heart.',
  'Watch it stretch, {name}. Out the window, over the sleeping hills, across the river, bright as a firefly’s path.',
  'Over the mountains, across the wide sea, up to the moon and back. It never breaks. It never tangles.',
  '“When you think of someone,” says Luna, “it glows. Put your hand on your heart, breathe slow, and think of them.”',
  'Tug! Did you feel that? Your glow shines warm. Someone far away is thinking of you, right now.',
  'Downstairs, Grandma is saying goodnight to her plants, the way she always does. “Goodnight, Big Tom. Goodnight, Wilhelmina.”',
  '“And goodnight to everyone far away,” says Grandma. And from her heart, a glow stretches out too. Grown-ups have them!',
  'Your glow can stretch to anyone: a friend, a baby cousin, the dog next door, even someone you haven’t met yet.',
  'So you aren’t small and far away at all, {name}. You are right in the middle of all those glows.',
  'Hand on your heart. Breathe slow. The glow stays on all night long. Goodnight, {name}. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Tonight, {name}, you are sleeping somewhere new: Grandma’s house, at the end of a long road, past three rivers and one long, rattly bridge.',
  'The bed is soft, but it isn’t yours. The pillow smells of lavender instead of home, and the clock in the hall ticks a different tick. Home feels very far away.',
  'Then Luna the star pup curls up beside you on the quilt. “Look,” she whispers. And there, from the middle of your chest, shines a thin golden glow.',
  'Watch it stretch, {name}. It slips out the window, over the sleeping hills, across the river, bright as the path a firefly leaves behind.',
  'It goes over the mountains, across the wide, dark sea, up to the moon and all the way back. However far it goes, it never breaks. It never tangles.',
  '“When you think of someone you love,” says Luna, “it glows. Put your hand on your heart. Breathe in slow, breathe out slow. Then think of them.”',
  'Tug! Did you feel that? A little pull, like a kite string. Your glow shines warm and bright. Someone far away is thinking of you, right now.',
  'Downstairs, Grandma is saying goodnight to her plants, the way she does every night, whether they listen or not. “Goodnight, Big Tom. Goodnight, Wilhelmina. Stop dropping leaves.”',
  '“And goodnight to everyone far away,” says Grandma, softly. And from her heart, too, a golden glow stretches out into the night. So grown-ups have them as well!',
  'Your glow can stretch to anyone you love: a friend from school, a baby cousin, the dog next door, a teacher, even someone you haven’t met yet.',
  'So you aren’t small, and you aren’t far away at all, {name}. You are right in the middle of all those glows, like the star at the center of a sky.',
  'Hand on your heart. Breathe in slow, breathe out slow. The glow stays on all night long, wherever you sleep. Goodnight, {name}. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Tonight, {name}, you are sleeping somewhere new: Grandma’s house, at the end of a long, winding road, past three rivers and one long, rattly bridge.',
  'The bed is soft, but it isn’t yours. The pillow smells of lavender instead of home, and the clock in the hall ticks a different tick. Home feels very, very far away.',
  'Then Luna the star pup curls up beside you on the patchwork quilt. “Look,” she whispers. And there, from the middle of your chest, shines a thin golden glow, fine as a hair.',
  'Watch it stretch, {name}. It slips out the window, over the sleeping hills, across the silver river, bright as the path a firefly leaves behind it in the dark.',
  'It goes over the snowy mountains, across the wide, dark sea, up to the moon and all the way back. However far it goes, it never breaks, and it never, ever tangles.',
  '“When you think of someone you love,” says Luna, “it glows. Here’s how. Put your hand on your heart. Breathe in slow, breathe out slow. Then think of them, and wait.”',
  'Tug! Did you feel that? A little pull, like a kite string on a breezy day. Your glow shines warm and bright. Someone far away is thinking of you, too, right now.',
  'Downstairs, Grandma is saying goodnight to her plants, the way she does every single night, whether they listen or not. “Goodnight, Big Tom. Goodnight, Wilhelmina. And please stop dropping leaves.”',
  '“And goodnight to everyone far away,” says Grandma, softly, to the dark window. And from her heart, too, a golden glow stretches out into the night. So grown-ups have them as well!',
  'Your glow can stretch to anyone you love: a friend from school, a baby cousin, the dog next door, a favorite teacher, even someone you haven’t met yet and will love one day.',
  'So you aren’t small, and you aren’t far away at all, {name}. You are right in the middle of all those glows, like the brightest star at the very center of the sky.',
  'Hand on your heart. Breathe in slow, breathe out slow. The glow stays on all night long, wherever you are and wherever you sleep. Goodnight, {name}. Goodnight.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Tonight, {name}, you are sleeping somewhere new: Grandma’s house, at the end of a long, winding road, past three rivers, a field of sleepy cows, and one long, rattly bridge that hums when you drive across it.',
  'The bed is soft, but it isn’t yours. The pillow smells of lavender instead of home, the curtains have tiny boats on them, and the clock in the hall ticks a different tick. Home feels very, very far away.',
  'Then Luna the star pup curls up beside you on the patchwork quilt, warm as toast. “Look,” she whispers. And there, from the middle of your chest, shines a thin golden glow, fine as a single hair.',
  'Watch it stretch, {name}. It slips out through the window, over the sleeping hills, across the silver river, bright as the path a firefly leaves behind when it draws in the dark.',
  'It goes over the snowy mountains, across the wide, dark, whispering sea, up to the moon and all the way back again. However far it goes, it never breaks, and it never, ever tangles, not even once.',
  '“When you think of someone you love,” says Luna, “it glows. Here’s how you do it. Put your hand on your heart. Breathe in slow, breathe out slow. Then think of them, and wait.”',
  'Tug! Did you feel that? A little pull, like a kite string on a breezy day. Your glow shines warm and bright all the way along. Someone far away is thinking of you, too, at exactly the same moment.',
  'Downstairs, Grandma is saying goodnight to her plants, the way she does every single night, whether they listen or not. “Goodnight, Big Tom. Goodnight, Wilhelmina. And please, I am asking nicely, stop dropping leaves.”',
  '“And goodnight to everyone far away,” says Grandma, softly, to the dark kitchen window. And from her heart, too, a golden glow stretches out into the night, a long one, crossing the hills. So grown-ups have them as well!',
  'Your glow can stretch to anyone you love: a friend from school, a baby cousin, the dog next door, a favorite teacher, a grandpa in a faraway city, even someone you haven’t met yet and will love one day.',
  'So you aren’t small, and you aren’t far away at all, {name}. You are right in the middle of all those glows, shining back and forth across the dark, like the brightest star at the very center of the sky.',
  'Hand on your heart. Breathe in slow, breathe out slow. The glow stays on all night long, wherever you are and wherever you sleep, even when your eyes are closed. Goodnight, {name}. Goodnight.',
];

export default {
  id: 'glow-that-stretches',
  title: 'The Glow That Stretches All the Way',
  mood: 'bedtime',
  genre: 'feelings',
  voice: 'tender-lyrical',
  touches: ['love-game', 'feelings-strategy'],
  blurb:
    'On a first night away at Grandma’s house, {name} feels very far from home, until Luna shows {name} a golden glow that stretches from heart to heart, over rivers and mountains, all the way to the moon.',
  lesson: 'Everyone you love is joined to you, however far away they are.',
  artStyle:
    'Tender, luminous soft-pastel and chalk drawings on deep blue-black paper, so every golden glow line really seems to shine: a cozy spare bedroom at Grandma’s with a patchwork quilt, lavender on the pillow, curtains with tiny boats, and a hall clock. The golden glow is a single fine, shimmering line that loops gracefully out of the window and across wide, sweeping landscapes (sleeping hills, a silver river, snowy mountains, a dark sea, the moon), then becomes a whole gentle web of golden lines joining houses all over the world. Grandma is small and round with a long grey plait, a green dressing gown and a watering can, talking to two potted plants (a tall tomato plant and a red geranium). Luna is a small grey wolf pup with a glowing gold star on her head. Hushed, wondering and warm, never sad.',
  scenes: [
    '{name} looking out of the window of a new bedroom at Grandma’s house.',
    '{name} in the unfamiliar bed with a lavender pillow and boat curtains.',
    'Luna curled beside {name}; a thin golden glow shining from {name}’s heart.',
    'The golden glow stretching over sleeping hills and a silver river.',
    'The glow crossing mountains and the sea, looping round the moon.',
    '{name} with a hand on heart, eyes closed, breathing slowly.',
    'The glow line pulled taut and shining brighter.',
    'Grandma downstairs in her dressing gown saying goodnight to her plants.',
    'A golden glow stretching from Grandma’s heart out of the kitchen window.',
    'A web of golden lines joining houses, a school, a dog’s kennel.',
    '{name} at the center of many glows, like a star.',
    '{name} asleep, hand on heart, a soft glow on the quilt.',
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
      ask: 'What should {name} hold close tonight: the old teddy from home, or Grandma’s knitted blanket?',
      options: [
        {
          icon: '🧸',
          label: 'Teddy from home',
          line: '{name} holds the old teddy from home close and tight.',
        },
        {
          icon: '🧶',
          label: 'Knitted blanket',
          line: '{name} pulls Grandma’s knitted blanket up close and tight.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'Who should {name} think of first: someone at home, or a best friend?',
      options: [
        {
          icon: '🏠',
          label: 'Someone at home',
          line: '{name} thinks of someone at home, and waits.',
        },
        {
          icon: '🤝',
          label: 'A best friend',
          line: '{name} thinks of a best friend, and waits.',
        },
      ],
    },
  ],
} satisfies StarterStory;
