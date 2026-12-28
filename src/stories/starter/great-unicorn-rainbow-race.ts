import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Willow and Comet. Unicorns!',
  '“You can’t win!” Hmm.',
  'Practice! Run! Jump!',
  'Boing! Plop! Try again!',
  '“I don’t need practice.”',
  'Go! Zoom!',
  'Boing! Comet is stuck!',
  '“Help!” Willow stops.',
  'Pull! Pop! Free!',
  'Run! Willow wins!',
  '“Great race!” Friends!',
  'Practice together! Go, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Comet is the fastest unicorn. Willow is little and slow. But Willow loves to try! {name} and Dream are her friends.',
  'There will be a big race next week. “You’ll never win,” says Comet. Willow is sad. “Let’s practice!” says {name}.',
  'So they practice every morning. They run. They jump over logs. They hop on bouncy clouds!',
  'The clouds are hard. Willow bounces off! Boing! Plop! But she tries again and again. Soon she can hop on all of them!',
  'Comet trots by. “I don’t need to practice. I’m already the fastest.”',
  'Race day! Ready, set, GO! Comet zooms ahead. Willow runs steadily behind.',
  'Then they come to the bouncy clouds. Comet didn’t practice! She jumps too fast. BOING! Now she is upside down, stuck in a cloud. Willow hops past her.',
  'Then Willow hears, “Help! I’m stuck!” Willow could run on and win. But she stops to help. {name} and Dream run over too.',
  'They push and pull. POP! Comet is free! “Thank you!” she says. “Now run!”',
  'They both race to the end. They run side by side. And Willow wins, but just by a nose!',
  '“I’m sorry I was mean to you,” says Comet. “You practiced, and you were kind. Will you teach me how to hop on the clouds?”',
  'Now Willow and Comet practice together every morning. And {name} says, “Ready, set, go!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Cloudmeadow, Comet is the fastest unicorn of all. Willow is little and slow, but she loves to try new things. {name} and Dream the bunny are her best friends.',
  'The Great Rainbow Race is in one week. Comet tosses her shiny mane. “Willow, you’ll never win.” Willow’s ears droop. “Let’s practice every day,” says {name}.',
  'Every morning they practice: running up the hills, jumping over logs and the trickiest part of all, the Cloud Hops, ten bouncy clouds over the river.',
  'At first Willow falls off the clouds. Boing! Plop! But she tries again, and again, and again. By Friday she can hop all ten without falling once.',
  'Comet trots past and laughs. “I don’t need to practice. I’m already the fastest unicorn in Cloudmeadow!”',
  'Race day! Ready, set, GO! Comet zooms ahead, over the Rainbow Bridge, as fast as the wind. Willow runs steadily behind her.',
  'Then come the Cloud Hops. Comet leaps much too fast. BOING! She bounces sky high and lands upside down in a cloud, legs kicking. Willow hops past. Hop, hop, hop!',
  'But then Willow hears a cry behind her. “Help! I’m stuck!” Willow stops. {name} and Dream run over to help too.',
  'Willow and {name} pull. Dream pushes. POP! Comet tumbles free. “Thank you,” says Comet. “Now go! Run!”',
  'They race to the finish line side by side, hooves flying. And Willow crosses first, just by a nose! Everyone cheers.',
  '“Great race, Comet!” says Willow. “You’re so fast.” Comet smiles. “I’m sorry I teased you. You practiced, and you were kind. Will you teach me Cloud Hops?”',
  'Now Willow and Comet practice together every morning, and {name} holds the stopwatch. Ready, set, go!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Cloudmeadow, where the grass is soft and the sky is full of rainbows, Comet is the fastest unicorn of all. Willow is little and slow, but she loves to try new things. {name} and Dream the bunny are her very best friends.',
  'The Great Rainbow Race is in one week. Comet tosses her shiny silver mane. “Willow, you’ll never win. You’re too slow.” Willow’s ears droop. “Then let’s practice every single day,” says {name}.',
  'Every morning they practice: running up the hills, jumping over fallen logs and the trickiest part of the whole race, the Cloud Hops, ten bouncy clouds floating over the river.',
  'At first Willow falls off the clouds. Boing! Plop! Right into the soft grass. But she gets up and tries again, and again, and again. By Friday she can hop all ten clouds without falling once.',
  'Comet trots past the practice field and laughs. “I don’t need to practice,” she says. “I’m already the fastest unicorn in Cloudmeadow!”',
  'Race day! The whole meadow comes to watch. Ready, set, GO! Comet zooms ahead, over the Rainbow Bridge, as fast as the wind. Willow runs steadily behind her, step by step.',
  'Then come the Cloud Hops. Comet leaps onto the first cloud much too fast. BOING! She bounces sky high and lands upside down in a cloud, her legs kicking. Willow hops carefully past. Hop, hop, hop!',
  'But then Willow hears a cry behind her. “Help! I’m stuck!” Willow stops right there in the middle of the race. {name} and Dream run over from the crowd to help too.',
  'Willow and {name} pull Comet’s front legs. Dream pushes from behind. POP! Comet tumbles free. “Thank you,” says Comet, surprised. “Now go! Run! You can still win!”',
  'They race to the finish line side by side, manes streaming and hooves flying. And Willow crosses first, just by a nose! The whole meadow cheers.',
  '“Great race, Comet!” says Willow, out of breath. “You’re so fast.” Comet smiles a real smile. “I’m sorry I teased you. You practiced, and you stopped to help me. Will you teach me the Cloud Hops?”',
  'Now Willow and Comet practice together every single morning, and {name} holds the stopwatch. And they always cheer for each other. Ready, set, go!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Cloudmeadow, where the grass is soft and the sky is full of rainbows, Comet is the fastest unicorn of all. Willow is little and slow, but she loves to try new things. {name} and Dream the bunny are her very best friends.',
  'The Great Rainbow Race is in one week. Comet tosses her shiny silver mane. “Willow, you’ll never win. You’re much too slow.” Willow’s ears droop. “Then let’s practice every single day,” says {name}.',
  'Every morning they practice: running up the hills, jumping over fallen logs and the trickiest part of the whole race, the Cloud Hops, ten bouncy clouds floating in a row over the river.',
  'At first Willow falls off the clouds. Boing! Plop! Right into the soft grass. But she gets up, shakes off her mane and tries again, and again, and again. By Friday she can hop all ten clouds without falling once.',
  'Comet trots past the practice field and laughs. “I don’t need to practice,” she says, tossing her mane. “I’m already the fastest unicorn in all of Cloudmeadow!”',
  'Race day! The whole meadow comes to watch, waving rainbow flags. Ready, set, GO! Comet zooms ahead, over the Rainbow Bridge, as fast as the wind. Willow runs steadily behind her, step by step.',
  'Then come the Cloud Hops. Comet leaps onto the first cloud much too fast. BOING! She bounces sky high and lands upside down in a cloud, her legs kicking in the air. Willow hops carefully past. Hop, hop, hop!',
  'But then Willow hears a cry behind her. “Help! I’m stuck!” Willow stops right there in the middle of the race. {name} and Dream run over from the crowd to help too.',
  'Willow and {name} pull Comet’s front legs. Dream pushes from behind with all her might. POP! Comet tumbles free. “Thank you,” says Comet, very surprised. “Now go! Run! You can still win!”',
  'They race to the finish line side by side, manes streaming and hooves flying. And Willow crosses first, just by the tip of her nose! The whole meadow cheers and waves their flags.',
  '“Great race, Comet!” says Willow, out of breath. “You’re so fast.” Comet smiles a real smile. “I’m sorry I teased you. You practiced hard, and you stopped to help me. Will you teach me the Cloud Hops?”',
  'Now Willow and Comet practice together every single morning, and {name} holds the stopwatch. And no matter who wins, they always cheer for each other. Ready, set, go!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In Cloudmeadow, where the grass is soft and the sky is full of rainbows, Comet is the fastest unicorn of all. Willow is little and slow, with knobbly knees, but she loves to try new things. {name} and Dream the bunny are her very best friends.',
  'The Great Rainbow Race is in one week. Comet tosses her shiny silver mane. “Willow, you’ll never win. You’re much too slow.” Willow’s ears droop. “Then let’s practice every single day,” says {name}. “Fast isn’t the only thing that matters.”',
  'Every morning they practice: running up the hills, jumping over fallen logs and the trickiest part of the whole race, the Cloud Hops, ten bouncy clouds floating in a row over the river.',
  'At first Willow falls off the clouds. Boing! Plop! Right into the soft grass. But she gets up, shakes off her mane and tries again, and again, and again. By Friday she can hop all ten clouds without falling once, and Dream throws her a party.',
  'Comet trots past the practice field and laughs. “I don’t need to practice,” she says, tossing her mane. “I’m already the fastest unicorn in all of Cloudmeadow!”',
  'Race day! The whole meadow comes to watch, waving rainbow flags. Ready, set, GO! Comet zooms ahead, over the Rainbow Bridge, as fast as the wind. Willow runs steadily behind her, step by careful step.',
  'Then come the Cloud Hops. Comet leaps onto the first cloud much too fast. BOING! She bounces sky high and lands upside down in a cloud, her legs kicking in the air. Willow hops carefully past, just the way she practiced. Hop, hop, hop!',
  'But then Willow hears a cry behind her. “Help! I’m stuck!” Willow stops right there in the middle of the race, even though she could win. {name} and Dream run over from the crowd to help too.',
  'Willow and {name} pull Comet’s front legs. Dream pushes from behind with all her might. POP! Comet tumbles free. “Thank you,” says Comet, very surprised. “Now go! Run! You can still win!”',
  'They race to the finish line side by side, manes streaming and hooves flying. And Willow crosses first, just by the tip of her nose! The whole meadow cheers and waves their rainbow flags.',
  '“Great race, Comet!” says Willow, out of breath. “You’re so fast.” Comet smiles a real smile. “I’m sorry I teased you. You practiced hard, and you stopped to help me when you didn’t have to. Will you teach me the Cloud Hops?”',
  'Now Willow and Comet practice together every single morning, and {name} holds the stopwatch. And no matter who wins, they always cheer for each other at the finish line. Ready, set, go!',
];

export default {
  id: 'great-unicorn-rainbow-race',
  title: 'The Great Unicorn Rainbow Race',
  mood: 'daytime',
  genre: 'sparkle',
  blurb:
    'Comet is the fastest unicorn in Cloudmeadow, and she says little Willow will never win the Rainbow Race. So {name} helps Willow practice the tricky Cloud Hops every single day.',
  lesson:
    'Practice helps you get better, kindness matters more than winning, and good racers cheer for each other.',
  artStyle:
    'Dreamy, sparkly picture-book art in glowing watercolor and gouache with a soft galaxy shimmer: a soft green meadow under a sky full of rainbows, a little pale-lilac unicorn with knobbly knees and a sleek silver unicorn with a flowing mane, a rainbow bridge, ten bouncy fluffy clouds floating over a sparkling river, a crowd waving rainbow flags, a finish-line ribbon, a stopwatch, joyful and kind, pastel pinks, lilacs and sky blues. Dream is a white bunny with a pink nose.',
  scenes: [
    'Willow the little unicorn with the child and Dream; sleek Comet galloping past.',
    'Comet tossing her silver mane; Willow’s ears drooping; the child encouraging her.',
    'Practice: running hills, jumping logs and the ten bouncy Cloud Hops over the river.',
    'Willow falling off a cloud into the grass, then trying again.',
    'Comet trotting past the practice field, laughing.',
    'Race day; Comet zooming over the Rainbow Bridge; Willow steady behind.',
    'Comet upside down in a cloud, legs kicking; Willow hopping past.',
    'Willow stopping at Comet’s cry; the child and Dream running over.',
    'Pulling and pushing Comet free: POP!',
    'Willow and Comet racing side by side; Willow winning by a nose.',
    'Comet and Willow nuzzling; Comet saying sorry.',
    'Willow and Comet practicing together; the child holding a stopwatch.',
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
      ask: 'What should {name} bring to Willow’s practice: a cheer song, or a basket of crunchy carrots?',
      options: [
        {
          icon: '📣',
          label: 'Cheer song',
          line: '{name} makes up a cheer song: “Go, Willow, go!” Practice starts tomorrow morning!',
        },
        {
          icon: '🥕',
          label: 'Crunchy carrots',
          line: '{name} packs a basket of crunchy carrots for energy. Practice starts tomorrow morning!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} shout from the crowd: “Go, Willow, go!”, or “Hop, hop, hop!”?',
      options: [
        {
          icon: '🎉',
          label: 'Go, Willow, go!',
          line: '“Go, Willow, go!” shouts {name}, jumping up and down.',
        },
        {
          icon: '☁️',
          label: 'Hop, hop, hop!',
          line: '“Hop, hop, hop!” shouts {name}, hopping along.',
        },
      ],
    },
  ],
} satisfies StarterStory;
