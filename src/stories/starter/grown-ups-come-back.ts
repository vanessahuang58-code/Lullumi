import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'First day, {name}!',
  'Bigger than the sky!',
  'Bye-bye. Grown-ups come back.',
  'Jingle! Not yet.',
  'Grown-ups come back.',
  'Rafi is sad.',
  'Sing it, Rafi!',
  'Jingle! Soup. Not yet.',
  'Jingle! Rafi’s mum!',
  'Jingle… jingle…',
  'JINGLE! There!',
  'They come back!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Today is {name}’s first day of school. {name} is a little scared to say goodbye.',
  '“How much will you miss me?” asks {name}’s grown-up. “Bigger than a bus!” says {name}. “I’ll miss you bigger than the sky.”',
  'Kiss, kiss. Bye-bye! The door closes, and its bell goes jingle. {name} sings a little song. “Grown-ups come back.”',
  '{name} paints a big yellow bus. Then, jingle! Someone opens the door! Is it {name}’s grown-up? No. It’s the man who washes the windows.',
  'So {name} sings the song again. It helps. “Grown-ups come back, grown-ups come back.”',
  'A boy named Rafi is crying. “I want my mum,” he says. He misses her a lot.',
  '{name} sits down next to him. “I know a song,” says {name}. “Grown-ups come back.” Now they both sing it.',
  'It’s snack time. Jingle! Someone opens the door! Is it a grown-up they know? No. It’s the cook with some soup.',
  'It’s story time. Jingle! This time it’s Rafi’s mum! She came back! Rafi runs to give her a hug.',
  'Jingle! It’s someone’s grandpa. Jingle! It’s someone’s big sister. {name} waits and sings.',
  'JINGLE! Look who’s at the door, with arms open wide! {name}’s grown-up came back!',
  '“I missed you bigger than the sky,” says {name}’s grown-up. Grown-ups come back. They always do.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Today is {name}’s very first day at Plum Lane Nursery. {name} holds on tight at the green gate.',
  '“How much will you miss me?” asks {name}’s grown-up. “Bigger than a bus!” says {name}. “I’ll miss you bigger than the sky.”',
  'Bye-bye. Kiss, kiss. The door closes with a jingle. {name} sings very quietly, “Grown-ups come back. Grown-ups come back.”',
  'At painting time, {name} paints a big yellow bus. Then, jingle! The door opens. Is it…? No. It’s the window cleaner.',
  '{name} keeps singing, “Grown-ups come back, grown-ups come back.” Mr. Kofi the teacher sings it too.',
  'By the coat pegs, a boy called Rafi is counting the pegs and crying. “Seven pegs. I want my mum,” he sniffs.',
  '{name} sits down next to Rafi. “I know a song,” says {name}. “Grown-ups come back.” Rafi sings it too, very small.',
  'At snack time, jingle! “Jingle number two,” counts Rafi. Is it…? No. It’s the cook with a big pot of soup. “Grown-ups come back,” sings Rafi.',
  'At story time, jingle! “Number three,” counts Rafi. And it’s his mum! She came back! Rafi runs to her and waves at {name}. “They DO come back!”',
  'Jingle four… it’s somebody’s grandpa. Jingle five… it’s a big sister. {name} hugs the yellow bus painting and keeps singing.',
  'Jingle number SIX! And there, in the doorway, with arms open wide, is {name}’s grown-up. Grown-ups come back!',
  '“How much did you miss me?” “Bigger than a bus. Bigger than the sky.” Grown-ups come back. They always do.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Today is {name}’s very first day at Plum Lane Nursery. The gate is green. The door has a little bell on it. {name} holds on tight to a big, warm hand.',
  '“How much will you miss me?” asks {name}’s grown-up. “Bigger than a bus!” says {name}. “Well, I’ll miss you bigger than the sky, with the moon on top.”',
  'Bye-bye. Kiss, kiss. The door closes with a jingle. {name}’s tummy feels empty. So {name} sings, very quietly, “Grown-ups come back. Grown-ups come back.”',
  'At painting time, {name} paints a big yellow bus full of balloons. Then, jingle! The door opens. {name} looks up fast. Is it…? No. It’s the window cleaner, with a squeaky bucket.',
  '{name} keeps singing, a little louder, “Grown-ups come back, grown-ups come back.” Mr. Kofi the teacher, who has paint on his beard, hums it too.',
  'By the coat pegs, a boy called Rafi is counting the coat pegs and crying into his sleeve. Rafi counts everything when he’s worried. Nobody can cheer him up, not even with the toy fire engine. “I want my mum,” he sniffs.',
  '{name} sits down on the floor next to Rafi. “I know a song for that,” says {name}. “Grown-ups come back. Grown-ups come back.” Rafi sings it too, very small.',
  'At snack time, jingle! “Jingle number two,” counts Rafi. {name} and Rafi both look. Is it…? No. It’s the cook with a big pot of carrot soup. “Grown-ups come back,” sings Rafi, all by himself.',
  'At story time, on the squashy cushions, jingle! “Number three,” counts Rafi. And it’s his mum! She came back! Rafi runs to her, then turns and waves at {name}. “They DO come back!”',
  'Jingle four… it’s somebody’s grandpa. Jingle five… it’s somebody’s big sister. {name} hugs the yellow bus painting, watches the door and keeps on singing.',
  'Jingle number SIX! And there, in the doorway, with arms open wide and a big smile, is {name}’s grown-up. Just like the song said. Grown-ups come back!',
  '“How much did you miss me?” “Bigger than a bus. Bigger than the sky, with the moon on top.” {name} sings it all the way home. Grown-ups come back. They always do.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Today is {name}’s very first day at Plum Lane Nursery. The gate is green. The door has a little brass bell on it. Inside it smells of crayons and toast. {name} holds on tight to a big, warm hand.',
  '“How much will you miss me?” asks {name}’s grown-up, crouching down. “Bigger than a bus!” says {name}. “Well, I’ll miss you bigger than the sky, with the moon on top.”',
  'Bye-bye. Kiss, kiss, one on each cheek. The door closes with a jingle. {name}’s tummy feels empty, like a cup with nothing in it. So {name} sings, very quietly, “Grown-ups come back. Grown-ups come back.”',
  'At painting time, {name} paints a big yellow bus full of balloons. Then, jingle! The door opens. {name} looks up fast. Is it…? No. It’s the window cleaner, with a squeaky bucket.',
  '{name} keeps singing, a little louder, “Grown-ups come back, grown-ups come back.” Mr. Kofi the teacher, who has a smudge of blue paint in his beard, hums along too.',
  'By the coat pegs, a boy called Rafi is counting the coat pegs and crying into his sleeve. Rafi counts everything when he’s worried. Nobody can cheer him up, not even with the toy fire engine that really goes nee-naw. “I want my mum,” he sniffs.',
  '{name} sits down on the floor next to Rafi, close enough for knees to touch. “I know a song for that,” says {name}. “Grown-ups come back. Grown-ups come back.” Rafi sings it too, very small.',
  'At snack time, jingle! “Jingle number two,” counts Rafi. {name} and Rafi both look. Is it…? No. It’s the cook with a big pot of carrot soup. “Grown-ups come back,” sings Rafi, all by himself this time.',
  'At story time, on the squashy cushions, jingle! “Number three,” counts Rafi. And it’s his mum! She came back, just like the song said! Rafi runs to her, then turns and waves at {name}. “They DO come back!”',
  'Jingle four… it’s somebody’s grandpa in a flat cap. Jingle five… it’s somebody’s big sister. {name} hugs the yellow bus painting, watches the door and keeps on singing, slow and sure.',
  'Jingle number SIX! And there, in the doorway, with arms open wide and the biggest smile, is {name}’s grown-up. Just like the song said, every single word. Grown-ups come back!',
  '“How much did you miss me?” “Bigger than a bus. Bigger than the sky, with the moon on top.” {name} sings the song all the way home, swinging hands. Grown-ups come back. They always do.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Today is {name}’s very first day at Plum Lane Nursery. The gate is green. The door has a little brass bell on it that jingles. Inside it smells of crayons and warm toast. {name} holds on tight to a big, warm hand and doesn’t want to let go.',
  '“How much will you miss me?” asks {name}’s grown-up, crouching down to eye level. “Bigger than a bus!” says {name}. “Well, I’ll miss you bigger than the sky, with the moon on top and all the stars as sprinkles.”',
  'Bye-bye. Kiss, kiss, one on each cheek. The door closes with a jingle. {name}’s tummy feels empty, like a cup with nothing in it. So {name} sings, very, very quietly, “Grown-ups come back. Grown-ups come back.”',
  'At painting time, {name} paints a big yellow bus full of red balloons. Then, jingle! The door opens. {name} looks up fast, brush dripping. Is it…? No. It’s the window cleaner, with a squeaky bucket and a cheerful whistle.',
  '{name} keeps singing, a little louder now, “Grown-ups come back, grown-ups come back.” Mr. Kofi the teacher, who has a smudge of blue paint in his beard, hums along too, because it’s a good song.',
  'By the coat pegs, a boy called Rafi is counting the coat pegs and crying into his sleeve. Rafi counts everything when he’s worried. Nobody can cheer him up, not even with the toy fire engine that really goes nee-naw. “I want my mum,” he sniffs. “What if she forgets?”',
  '{name} sits down on the floor next to Rafi, close enough for knees to touch. “I know a song for that,” says {name}. “Grown-ups come back. Grown-ups come back.” Rafi sings it too, very small and wobbly.',
  'At snack time, jingle! “Jingle number two,” counts Rafi. {name} and Rafi both look. Is it…? No. It’s the cook with a big steaming pot of carrot soup. “Grown-ups come back,” sings Rafi, all by himself this time, a little less wobbly.',
  'At story time, on the squashy cushions, jingle! “Number three,” counts Rafi. And it’s his mum! She came back, just like the song said! Rafi runs to her, then turns around and waves both hands at {name}. “They DO come back!”',
  'Jingle four… it’s somebody’s grandpa in a flat cap. Jingle five… it’s somebody’s big sister with a scooter. {name} hugs the yellow bus painting, watches the door and keeps on singing, slow and sure.',
  'Jingle number SIX! And there, in the doorway, with arms open wide and the biggest smile in the whole wide world, is {name}’s grown-up. Just like the song said, every single word. Grown-ups come back!',
  '“How much did you miss me?” “Bigger than a bus. Bigger than the sky, with the moon on top.” {name} sings the song all the way home, swinging hands, and again at bedtime. Grown-ups come back. They always, always do.',
];

export default {
  id: 'grown-ups-come-back',
  title: 'Grown-Ups Come Back',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'feelings-song',
  touches: ['feelings-strategy', 'love-game'],
  blurb:
    'On {name}’s first day at nursery, a tiny song helps every time the door jingles: “Grown-ups come back.” {name} even teaches it to a new friend who misses his mum.',
  lesson: 'Saying goodbye is hard, and grown-ups always come back.',
  artStyle:
    'Tender, airy picture-book art in soft pencil line and loose watercolor, with lots of white space and small, careful details: a cozy nursery with a green gate, a door with a little brass bell, coat pegs with picture labels, easels with drippy paintings, squashy story cushions and a window full of morning light. Peach, sage green and butter yellow. The grown-up is shown warmly but simply, often just a big hand, a scarf or open arms in the doorway. Mr. Kofi is a tall teacher with a round beard and a smudge of blue paint in it. Rafi is a small boy with curly hair and a red jumper. The door bell is drawn with little curved jingle lines every time it rings. Calm, reassuring and loving.',
  scenes: [
    '{name} holding a big hand at the green nursery gate.',
    'The grown-up crouching down, arms stretched wide to show “bigger than the sky”.',
    'The nursery door closing with a jingle; {name} singing quietly.',
    '{name} painting a yellow bus; the window cleaner in the doorway.',
    'Mr. Kofi humming along with paint in his beard.',
    'Rafi crying by the coat pegs.',
    '{name} sitting knee to knee with Rafi, singing.',
    'The cook in the doorway with a big pot of carrot soup.',
    'Rafi running to his mum, waving back at {name}.',
    '{name} hugging the bus painting and watching the door.',
    '{name}’s grown-up in the doorway with arms open wide.',
    '{name} and the grown-up walking home, swinging hands.',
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
      ask: 'Which coat peg should be {name}’s: the one with a star, or the one with a boat?',
      options: [
        {
          icon: '⭐',
          label: 'The star peg',
          line: '{name} hangs a coat on the star peg. That peg is {name}’s now.',
        },
        {
          icon: '⛵',
          label: 'The boat peg',
          line: '{name} hangs a coat on the boat peg. That peg is {name}’s now.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} share with Rafi at snack time: apple slices, or crackers?',
      options: [
        {
          icon: '🍎',
          label: 'Apple slices',
          line: '{name} and Rafi share crunchy apple slices, side by side.',
        },
        {
          icon: '🍘',
          label: 'Crackers',
          line: '{name} and Rafi share crackers, side by side.',
        },
      ],
    },
  ],
} satisfies StarterStory;
