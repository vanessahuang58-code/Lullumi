import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A bike! No pedals?',
  '“Chair with wheels!”',
  'It’s Custard the racehorse!',
  'Run, run… thud.',
  'Wobble, wobble.',
  'Wheee… CRUNCH!',
  'Leaf monster {name}! Cap off!',
  'One elephant!',
  'Look ahead.',
  'Five elephants! Glide!',
  '“Wait! My cap!”',
  'Cap… and ice cream!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Grandpa gives {name} a little blue bike. But there’s no place to push with your feet! It has no pedals!',
  '“Grandpa,” says {name}, “how does it go? This isn’t a bike. It’s a chair with wheels!”',
  '“It’s not a chair,” says Grandpa. “It’s a race horse! Her name is Custard. You run with your feet, and then you lift them up.” They go to the park.',
  'At the park, {name} runs and runs. But {name}’s feet come right back down. Thud. Custard won’t go.',
  '{name} tries again. Custard wobbles this way. Custard wobbles that way. “Hold on!” says Grandpa.',
  'Run, run, run, lift your feet! Wheee! Custard rolls! CRUNCH! They roll right into a pile of leaves!',
  '{name} pops up, all covered in leaves. “I’m a leaf monster!” Grandpa laughs so hard that his cap falls off!',
  '“You did it!” says Grandpa. “Your feet were up! You were gliding, for as long as it takes to say ‘one elephant’!”',
  '“Here’s a secret,” says Grandpa. “Don’t look at your feet. Look at the place where you want to go.”',
  'Run, run, run, lift! One elephant, two elephants, three elephants, four elephants, FIVE elephants! {name}’s feet are still up!',
  '{name} rolls all the way down the path! Grandpa runs behind. Whoops! There goes his cap again!',
  'The ice-cream man finds Grandpa’s cap. He puts something in it. It’s an ice-cream cone for {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Saturday, Grandpa wheels in a present: a small blue bike with a silver bell. {name} looks at it. “Grandpa. It’s got no pedals.”',
  '“That’s right,” says Grandpa. “Then how does it go?” asks {name}. “That’s not a bike. That’s a chair with wheels.”',
  '“Ah,” says Grandpa, stroking his mustache. “Then it’s a racehorse. Her name is Custard.” Off go {name} and Grandpa to Bellbird Park.',
  '“Run, run, run, then lift your feet,” says Grandpa. {name} runs, runs… but down come the feet. Thud. Custard won’t go.',
  'Custard wobbles left. Custard wobbles right. “And Custard is wobbling at the start line, folks!” says Grandpa, in his race voice.',
  'Run, run, run, lift! Wheee… and Custard rolls straight into a big pile of orange leaves. CRUNCH!',
  'Up pops {name}, with leaves in every pocket. “Raaa! I’m a leaf monster!” Grandpa laughs so much his flat cap falls off. Again.',
  '“But did you see?” says Grandpa, cap on backwards. “Before the leaves, your feet were up! You glided! One whole elephant!”',
  '“Here’s the secret,” says Grandpa. “Look where you want to go, not at your feet. Your feet already know.”',
  'Run, run, lift! One elephant, two elephants, three elephants… five elephants! {name} is gliding!',
  'Down the long path goes {name}. Grandpa runs behind, puffing. Whoops, off flies the cap! “Wait for me! Wait for my cap!”',
  'At the end, the ice-cream man is holding Grandpa’s cap. Inside it sits a cone, just for {name}. “Not yet, pedals,” puffs Grandpa.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Saturday, Grandpa wheels in a present with a big bow on it: a small blue bike with a silver bell. {name} walks all the way around it. “Grandpa. It’s got no pedals.”',
  '“That’s right,” says Grandpa. “No pedals.” “Then how does it go?” asks {name}. “Your feet.” {name} folds both arms. “That’s not a bike, Grandpa. That’s a chair with wheels.”',
  '“Ah,” says Grandpa, stroking his mustache. “You’re right. It’s not a bike at all. It’s a racehorse. Her name is Custard.” And off go {name} and Grandpa to Bellbird Park, clip-clop.',
  '“Run, run, run, then lift your feet,” says Grandpa, showing how, with his knees up high. {name} runs, runs, runs… but down come the feet, every time. Thud. Custard won’t go.',
  'Custard wobbles left. Custard wobbles right. “And Custard is wobbling at the start line, folks!” says Grandpa, in his best race voice. “The crowd goes wild!”',
  'Run, run, run, LIFT! Wheee… and Custard rolls straight off the path and into a big pile of orange leaves. CRUNCH! Oops.',
  'Up pops {name}, with leaves in every pocket and one stuck on the nose. “Raaa! I’m a leaf monster!” Grandpa laughs so much his flat cap falls off. It always does.',
  '“But wait. Did you see?” says Grandpa, jamming his cap back on, backwards. “Before the leaves, your feet were up! You glided! That was one whole elephant!”',
  '“Here’s the secret,” says Grandpa. “Look where you want to go, not down at your feet. Your feet already know what to do. It’s your eyes that steer.”',
  'Run, run, LIFT! One elephant, two elephants, three elephants, four… five elephants! The wind whistles. The bell goes ting. {name} is gliding!',
  'Down the whole long path goes {name}, past the bandstand, past the duck pond. Grandpa runs behind, puffing. A gust, and off flies the cap! “Wait for me! Wait for my cap!”',
  'At the end of the path, the ice-cream man is holding Grandpa’s cap. Inside it sits a vanilla cone for {name}. “Pedals next?” asks {name}. “Not yet,” puffs Grandpa. “Ice cream first.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Saturday, Grandpa wheels in a present with a big bow on it: a small blue bike with a silver bell and a squashy seat. {name} walks all the way around it. “Grandpa. It’s got no pedals.”',
  '“That’s right,” says Grandpa. “No pedals.” “Then how does it go?” asks {name}. “Your feet.” {name} folds both arms. “That’s not a bike, Grandpa. That’s a chair with wheels. A rolling chair.”',
  '“Ah,” says Grandpa, stroking his mustache very seriously. “You’re right. It’s not a bike at all. It’s a racehorse. Her name is Custard, and she’s very fast.” And off go {name} and Grandpa to Bellbird Park, clip-clop.',
  '“Run, run, run, then lift your feet,” says Grandpa, showing how, with his knees up high like a pony. {name} runs, runs, runs… but down come the feet, every time. Thud. Custard won’t go.',
  'Custard wobbles left. Custard wobbles right. “And Custard is wobbling at the start line, folks!” says Grandpa, in his best race voice, talking into a pinecone. “The crowd goes wild!”',
  'Run, run, run, LIFT! Wheee… and Custard rolls straight off the path, bumps over a root and tips into a big pile of crunchy orange leaves. CRUNCH! Oops.',
  'Up pops {name}, with leaves in every pocket and one stuck on the nose. “Raaa! I’m a leaf monster!” Grandpa laughs so much his flat cap falls off. It always does. It is a very loose cap.',
  '“But wait. Did you see?” says Grandpa, jamming his cap back on, backwards. “Before the leaves, your feet were up off the ground! You glided! That was one whole elephant long!”',
  '“Here’s the secret,” says Grandpa, kneeling down. “Look where you want to go, not down at your feet. Your feet already know what to do. It’s your eyes that do the steering.”',
  'Run, run, LIFT! One elephant, two elephants, three elephants, four… five elephants! The wind whistles in {name}’s ears. The bell goes ting-ting. {name} is gliding!',
  'Down the whole long path goes {name}, past the bandstand, past the duck pond. Grandpa runs behind, puffing. Then a gust of wind, and off flies the cap, rolling ahead like a wheel! “Wait for me! Wait for my cap!”',
  'At the end of the path, the ice-cream man is holding Grandpa’s cap. Inside it sits a vanilla cone, just for {name}. “Pedals next?” asks {name}. “Not yet,” puffs Grandpa, flopping on a bench. “Ice cream first.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'On Saturday, Grandpa wheels in a present with a big floppy bow on it: a small blue bike with a silver bell and a squashy seat. {name} walks all the way around it, twice. “Grandpa. It’s got no pedals.”',
  '“That’s right,” says Grandpa. “No pedals.” “Then how does it go?” asks {name}. “Your feet.” {name} folds both arms and frowns. “That’s not a bike, Grandpa. That’s a chair with wheels. A rolling chair for babies.”',
  '“Ah,” says Grandpa, stroking his mustache very seriously. “You’re quite right. It’s not a bike at all. It’s a racehorse. Her name is Custard, and she’s the fastest in the land.” And off go {name} and Grandpa to Bellbird Park, clip-clop.',
  '“Run, run, run, then lift your feet,” says Grandpa, showing how, with his knees up high like a prancing pony. {name} runs, runs, runs… but down come the feet, every single time. Thud. Custard won’t go.',
  'Custard wobbles left. Custard wobbles right. “And Custard is wobbling at the start line, folks!” says Grandpa, in his best race voice, talking into a pinecone like a microphone. “The crowd goes wild!”',
  'Run, run, run, LIFT! Wheee… and Custard rolls straight off the path, bumps over a knobbly root and tips, very slowly, into a big pile of crunchy orange leaves. CRUNCH! Oops.',
  'Up pops {name}, with leaves in every pocket and one stuck right on the nose. “Raaa! I’m a leaf monster!” Grandpa laughs so much his flat cap falls off. It always does. It is a very loose cap, and Grandpa refuses to buy a new one.',
  '“But wait. Did you see?” says Grandpa, jamming his cap back on, backwards. “Before the leaves, your feet were up off the ground! You glided! That was one whole elephant long! Sometimes oops is the start of wow.”',
  '“Here’s the secret,” says Grandpa, kneeling down on the damp grass. “Look where you want to go, not down at your feet. Your feet already know what to do. It’s your eyes that do the steering.”',
  'Run, run, LIFT! One elephant, two elephants, three elephants, four… five elephants! The wind whistles past {name}’s ears. The silver bell goes ting-ting. {name} isn’t wobbling. {name} is gliding!',
  'Down the whole long path goes {name}, past the bandstand, past the duck pond, past the man selling balloons. Grandpa runs behind, puffing. Then a gust, and off flies the cap, rolling ahead like a wheel! “Wait for me! Wait for my cap!”',
  'At the end of the path, the ice-cream man is holding Grandpa’s runaway cap. Inside it sits a vanilla cone, just for {name}. “Pedals next?” asks {name}, ringing the bell. “Not yet,” puffs Grandpa, flopping on a bench. “Ice cream first. And maybe a tighter cap.”',
];

export default {
  id: 'bike-with-no-pedals',
  title: 'The Bike With No Pedals',
  mood: 'daytime',
  genre: 'funny',
  voice: 'family-talk',
  touches: ['big-little-moments', 'oops-to-wow'],
  blurb:
    'Grandpa gives {name} a bike with no pedals. It’s not a bike, it’s a racehorse called Custard! After a crunchy fall into the leaves, {name} glides so far that Grandpa, and his runaway cap, can’t keep up.',
  lesson: 'Wobbles and falls are part of learning, and your eyes steer you where you want to go.',
  artStyle:
    'Lively, loose ink-and-wash picture-book art with splashy autumn color and quick, funny gesture lines: a leafy town park with a winding path, a round bandstand, a duck pond, a man with a bunch of balloons, an ice-cream hut and great crunchy piles of orange and red leaves. Rust orange, mustard, sky blue and pillar-box red. Grandpa is tall and bendy, with a grey mustache, a long knitted scarf and a loose tweed flat cap that falls off in nearly every picture; he gallops, kneels and commentates with his whole body. The bike is small and sky blue with a silver bell and no pedals; a few dotted speed lines show the glide. Warm, family-funny, everyday-epic.',
  scenes: [
    'Grandpa wheeling in a small blue bike with a bow; {name} staring at the missing pedals.',
    '{name} with folded arms beside the bike; Grandpa grinning.',
    'Grandpa stroking his mustache; the bike imagined as a little blue racehorse.',
    '{name} running with the bike, feet thumping down; Grandpa high-kneeing.',
    'The bike wobbling; Grandpa commentating into a pinecone.',
    'The bike rolling into a huge pile of orange leaves.',
    '{name} popping up covered in leaves; Grandpa’s cap flying off.',
    'Grandpa with his cap on backwards, holding up one finger.',
    'Grandpa kneeling and pointing far down the path.',
    '{name} gliding with feet up, speed lines and a ringing bell.',
    '{name} zooming past the bandstand; Grandpa chasing his rolling cap far behind.',
    'The ice-cream man holding out Grandpa’s cap with a cone inside; Grandpa flopped on a bench.',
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
      ask: 'What should {name} give Custard the racehorse: a red ribbon, or a name tag?',
      options: [
        {
          icon: '🎀',
          label: 'A red ribbon',
          line: '{name} ties a red ribbon on Custard’s handlebars. Giddy-up!',
        },
        {
          icon: '🏷️',
          label: 'A name tag',
          line: '{name} sticks a name tag on Custard: CUSTARD. Giddy-up!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Where should {name} look while gliding: at the ice-cream hut, or at the big oak tree?',
      options: [
        {
          icon: '🍦',
          label: 'Ice-cream hut',
          line: '{name} looks right at the ice-cream hut, far down the path.',
        },
        {
          icon: '🌳',
          label: 'Big oak tree',
          line: '{name} looks right at the big oak tree, far down the path.',
        },
      ],
    },
  ],
} satisfies StarterStory;
