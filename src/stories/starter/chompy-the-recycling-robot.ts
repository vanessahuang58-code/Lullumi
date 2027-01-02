import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Chompy eats bottles. Crunch!',
  'Ding! A new bench!',
  'No recycling today. Hmm.',
  'Chompy is hungry!',
  'Chomp! A bench!',
  'Chomp! The mayor’s bike!',
  '“Stop, Chompy!”',
  '{name} reads: HUNGRY!',
  'Bottles! Cans! Boxes!',
  'Munch, munch. Happy!',
  'Burp! The bike is back!',
  'A bottle-cap rainbow!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Chompy is a robot. He eats old bottles, cans and boxes. Crunch, crunch!',
  'Then his tummy goes DING! He turns the old things into something new, like a bench or a bike bell.',
  'But one week, people forget to give Chompy their old bottles and cans. They throw them in the trash. Chompy has nothing to eat!',
  'Chompy gets very, very hungry. His tummy makes a big, loud sound. GRRRUMBLE!',
  'He’s so hungry that he starts to eat other things. Chomp! He eats a bench. Chomp! He eats a swing!',
  'Chomp! He eats the mayor’s bike! “Stop, Chompy!” everyone shouts.',
  'Luna the wolf pup tries to pull him back. Lumi the fox plays ball with him. But he’s too hungry to stop.',
  'Then {name} sees some words on Chompy’s tummy. They say: HUNGRY. NEEDS RECYCLING. That means old bottles and cans!',
  '“Chompy isn’t bad. He’s hungry!” says {name}. “Everyone, go and get your old bottles, cans and boxes!”',
  'Soon there’s a big pile of them. Chompy eats it all up. Crunch, crunch! Now there’s a happy face on his tummy.',
  'BURP! Out comes the mayor’s bike. Out come the bench and the swing. And out comes a big new slide!',
  'Chompy does one last burp. Out pops a rainbow made of bottle caps! Now everyone remembers to feed Chompy.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Chompy is Star City’s recycling robot. He eats old bottles, cans and boxes. Crunch, crunch, munch!',
  'Then his tummy whirrs, and DING! Out comes something brand new, like a park bench or a shiny bike bell.',
  'But one week, people forget to recycle. They throw all their bottles and boxes into the trash instead. Chompy gets nothing to eat.',
  'Chompy gets hungrier and hungrier. His tummy rumbles so loudly, GRRRUMBLE, that the windows shake.',
  'Then he starts eating everything! Chomp! A park bench. Chomp! A swing. Chomp! A traffic cone!',
  'Chomp! He eats the mayor’s bicycle, with the mayor’s hat still in the basket! Everybody shouts, “Stop, Chompy!”',
  'Luna the wolf pup tries to hold him back. Lumi tries to distract him with a ball. But Chompy is just too hungry.',
  'Then {name} notices the little screen on Chompy’s tummy. It says: HUNGRY. NEEDS RECYCLING.',
  '{name} has an idea. “Everyone! Go home and bring all your bottles, cans and boxes. Chompy is starving!”',
  'Soon there’s a huge pile. Chompy munches it all up, crunch, munch, crunch, and his tummy screen shows a big smile.',
  'BURP! Out comes the mayor’s bike, the bench, the swing, and a giant new slide made of bottles. Everyone cheers!',
  'Then Chompy does one last little burp, and out pops a rainbow of bottle caps. Now everyone remembers to recycle!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Chompy is Star City’s recycling robot, round and green with a big friendly mouth. He eats old bottles, cans and cardboard boxes. Crunch, crunch, munch!',
  'Then his tummy whirrs and clanks, and DING! Out comes something brand new: a park bench made of bottles, a shiny bike bell made of cans, or a cardboard castle for the playground.',
  'But one week, everybody forgets to recycle. They’re busy, so they throw all their bottles, cans and boxes into the trash instead. Chompy waits and waits, but he gets nothing to eat.',
  'Chompy gets hungrier and hungrier. His tummy rumbles so loudly, GRRRUMBLE, that the windows rattle and the dogs hide under the beds.',
  'Then Chompy starts eating everything he can find! Chomp! A park bench. Chomp! A swing from the playground. Chomp! A stripy traffic cone, which tastes funny.',
  'Chomp! He eats the mayor’s bicycle, with the mayor’s best hat still sitting in the basket! Everybody runs after him, shouting, “Stop, Chompy! Stop!”',
  'Luna the wolf pup tries to hold him back with her strong paws. Lumi the fox tries to distract him with a ball. But Chompy just keeps rolling. He’s far too hungry to listen.',
  'Then {name} notices something small that everyone else has missed: a little screen on Chompy’s tummy, blinking red. It says: HUNGRY. NEEDS RECYCLING.',
  '{name} jumps up on a wall and shouts, “Everyone! Chompy isn’t being naughty, he’s starving! Go home and bring all your bottles, cans and boxes!”',
  'Soon there’s an enormous pile in the middle of the square. Chompy munches it all up, crunch, munch, crunch, and his tummy screen turns green and shows a big smile.',
  'BURP! Out comes the mayor’s bike, the bench, the swing, the traffic cone, and a giant new slide made of bottles, as tall as a house. The whole town cheers!',
  'Then Chompy does one last little burp, and out pops a rainbow of bottle caps that rains down over everyone. From now on, everyone in Star City remembers to recycle.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Chompy is Star City’s recycling robot, round and green with a big friendly mouth and twinkly lights for eyes. He eats old bottles, cans and cardboard boxes. Crunch, crunch, munch!',
  'Then his tummy whirrs and clanks, and DING! Out comes something brand new: a park bench made of bottles, a shiny bike bell made of cans, or a cardboard castle for the playground.',
  'But one week, everybody forgets to recycle. They’re busy and in a hurry, so they throw all their bottles, cans and boxes into the trash instead. Chompy waits and waits, but he gets nothing to eat.',
  'Chompy gets hungrier and hungrier. His tummy rumbles so loudly, GRRRUMBLE, that the windows rattle, the teacups jump and the dogs hide under the beds.',
  'Then Chompy starts eating everything he can find! Chomp! A park bench. Chomp! A swing from the playground. Chomp! A stripy traffic cone, which tastes very funny indeed.',
  'Chomp! He eats the mayor’s bicycle, with the mayor’s best hat still sitting in the basket! Everybody runs after him, shouting, “Stop, Chompy! Stop that at once!”',
  'Luna the wolf pup tries to hold him back with her strong paws. Lumi the fox tries to distract him with a bouncy ball. But Chompy just keeps rolling. He’s far too hungry to listen to anybody.',
  'Then {name} notices something small that everyone else has missed: a little screen on Chompy’s tummy, blinking red. It says: HUNGRY. NEEDS RECYCLING.',
  '{name} jumps up on a wall and shouts, “Everyone! Chompy isn’t being naughty, he’s starving! We forgot to feed him! Go home and bring all your bottles, cans and boxes!”',
  'Soon there’s an enormous pile in the middle of the square. Chompy munches it all up, crunch, munch, crunch, and his tummy screen turns green and shows a big, happy smile.',
  'BURP! Out comes the mayor’s bike, the bench, the swing, the traffic cone, and a giant new slide made of bottles, as tall as a house. The whole town cheers, and the mayor gets his hat back.',
  'Then Chompy does one last little burp, and out pops a rainbow of bottle caps that rains down over everyone like confetti. From now on, everyone in Star City remembers to recycle.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Chompy is Star City’s recycling robot, round and green with a big friendly mouth and twinkly lights for eyes. He eats old bottles, cans and cardboard boxes. Crunch, crunch, munch! It’s his favorite thing in the world.',
  'Then his tummy whirrs and clanks, and DING! Out comes something brand new: a park bench made of bottles, a shiny bike bell made of cans, or a cardboard castle for the playground with real flags.',
  'But one week, everybody forgets to recycle. They’re busy and in a hurry, so they throw all their bottles, cans and boxes into the trash instead. Chompy waits and waits by the recycling bins, but he gets nothing to eat.',
  'Chompy gets hungrier and hungrier. His tummy rumbles so loudly, GRRRUMBLE, that the windows rattle, the teacups jump on their saucers and the dogs hide under the beds.',
  'Then Chompy starts eating everything he can find! Chomp! A park bench. Chomp! A swing from the playground. Chomp! A stripy traffic cone, which tastes very funny indeed.',
  'Chomp! He eats the mayor’s bicycle, with the mayor’s best hat still sitting in the basket! Everybody runs after him, shouting, “Stop, Chompy! Stop that at once! That’s not recycling!”',
  'Luna the wolf pup tries to hold him back with her strong paws. Lumi the fox tries to distract him with a bouncy ball. But Chompy just keeps rolling. He’s far too hungry to listen to anybody.',
  'Then {name} notices something small that everyone else has missed: a little screen on Chompy’s tummy, blinking red. It says: HUNGRY. NEEDS RECYCLING. EMPTY FOR 7 DAYS.',
  '{name} jumps up on a wall and shouts, “Everyone! Chompy isn’t being naughty, he’s starving! We forgot to feed him! Go home and bring all your bottles, cans and boxes!”',
  'Soon there’s an enormous pile in the middle of the square, taller than the fountain. Chompy munches it all up, crunch, munch, crunch, and his tummy screen turns green and shows a big, happy smile.',
  'BURP! Out comes the mayor’s bike, the bench, the swing, the traffic cone, and a giant new slide made of bottles, as tall as a house. The whole town cheers, and the mayor gets his hat back, only slightly squashed.',
  'Then Chompy does one last little burp, and out pops a rainbow of bottle caps that rains down over everyone like confetti. From now on, everyone in Star City remembers to recycle, every single week.',
];

export default {
  id: 'chompy-the-recycling-robot',
  title: 'Chompy the Recycling Robot',
  mood: 'daytime',
  genre: 'robots',
  blurb:
    'Chompy turns old bottles into benches and slides, but when Star City forgets to recycle, the hungry robot starts munching everything in sight, even the mayor’s bike!',
  lesson: 'Recycling helps everyone, and when someone acts strangely, find out what they need.',
  artStyle:
    'Bright, funny galaxy picture-book art in glowing gouache: a cheerful Star City square under a pale purple sky, a round green recycling robot with a big friendly mouth and a tummy screen, piles of colorful bottles, cans and boxes, a bottle slide as tall as a house, a bike with a hat in its basket, a rainbow of bottle caps, motion lines and sparkles, silly and joyful. Lumi is a small orange fox with a softly glowing tail; Luna a small grey wolf pup with a glowing gold star on her head. The child wears a green cap.',
  scenes: [
    'Chompy the round green recycling robot munching bottles and cans.',
    'DING! A new park bench made of bottles popping out.',
    'People tossing bottles and boxes into the trash; Chompy waiting by empty recycling bins.',
    'Chompy’s tummy rumbling; windows rattling; dogs hiding.',
    'Chompy chomping a park bench, a swing and a traffic cone.',
    'Chompy chomping the mayor’s bike with a hat in the basket; people chasing.',
    'Luna holding Chompy back; Lumi waving a ball.',
    'The child spotting Chompy’s red tummy screen: HUNGRY, NEEDS RECYCLING.',
    'The child on a wall calling everyone to bring recycling.',
    'A huge recycling pile; Chompy munching; his tummy screen smiling.',
    'BURP! Out come the bike, bench, swing and a giant bottle slide; the mayor with his hat.',
    'A rainbow of bottle caps raining down; everyone recycling happily.',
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
      ask: 'What should {name} ask Chompy to make next: a bike bell, or a cardboard castle?',
      options: [
        {
          icon: '🔔',
          label: 'A bike bell',
          line: '{name} asks for a bike bell. DING! A shiny one pops out. Ring, ring!',
        },
        {
          icon: '🏰',
          label: 'A cardboard castle',
          line: '{name} asks for a cardboard castle. DING! Out it pops, with real flags!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} bring to feed Chompy: a bag of empty cans, or a big stack of boxes?',
      options: [
        {
          icon: '🥫',
          label: 'Empty cans',
          line: '{name} brings a whole bag of empty cans. Clank, clank!',
        },
        {
          icon: '📦',
          label: 'Stack of boxes',
          line: '{name} brings a big wobbly stack of boxes, taller than Lumi.',
        },
      ],
    },
  ],
} satisfies StarterStory;
