import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Rumble. Snore. WHOOSH!',
  'Detectives {name} and Otto. Snacks!',
  'A sleeping giant?',
  'Clue one: steam!',
  'Clue two: warm!',
  'Pee-yew! Not the sandwich!',
  'Clue four: a hole.',
  'Gurgle, gurgle… Stand back!',
  'WHOOSH!',
  'Case closed!',
  'Picnic! Munch! WHOOSH!',
  'Full Otto. Snore!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Listen! It sounds like the mountain is snoring! Rumble, snore… WHOOSH! But mountains don’t sleep. So what’s making that sound?',
  '{name} and Otto are detectives. They will find out. Otto is a furry little marmot. He brings eleven egg sandwiches!',
  '“I think it’s a sleeping giant,” whispers Otto. “Walk very quietly, so he won’t wake up.” Then they look for clues.',
  'Here’s the first clue. White steam comes out of cracks in the ground. It looks like the steam from hot soup.',
  'Here’s another clue. The ground is warm! That’s because there’s very hot rock deep down under it.',
  'Here’s another clue. Hot water bubbles in little pools. Pee-yew! It smells like old eggs! Is it Otto’s sandwich? No. It’s the water!',
  'Here’s the last clue. There’s a round hole in the ground. It’s filling up with water. Gurgle, gurgle.',
  '{name} thinks about all the clues. Hot rock. Water. A hole. “It’s not a giant!” says {name}. “Get back!”',
  'WHOOSH! Hot water shoots up out of the hole, high into the sky! It’s called a geyser!',
  'They did it! There’s no giant. The hot rock makes the water so hot that it shoots up. That’s the sound they heard!',
  'Now it’s time for a picnic. Otto eats one sandwich. Then he eats another. And another! WHOOSH! goes the geyser.',
  'Then they hear it again. Rumble, snore… Is it the mountain? No! It’s Otto! He ate too much, and he fell asleep!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Grumbleback Mountain is snoring. Rumble, rumble, snore… WHOOSH! The whole valley can hear it.',
  'Detective {name} and Inspector Otto the marmot take the case. “Wheep!” Otto packs the kit: a notebook, a pencil and eleven egg sandwiches.',
  '“I know what it is,” whispers Otto. “A sleeping giant! Everybody tiptoe.” Detectives write down every guess, and then they look for clues.',
  'Clue number one: white steam puffs out of cracks in the ground, like breath on a cold morning. Something down there must be hot.',
  'Clue number two: the ground is warm under their feet. Why? Deep down, the rock is very, very hot.',
  'Clue number three: orange and blue pools, bubbling and smelling like old eggs. Pee-yew! Otto sniffs his sandwiches. Not guilty.',
  'Clue number four: a round hole in the rock, full of water. Gurgle. It’s filling up. Gurgle, gurgle. The water is starting to boil!',
  '{name} looks at every clue together. Water. Hot rock. A hole. “That’s no giant,” says {name}. “Stand back!”',
  'WHOOSH! A tower of hot water and steam shoots up, higher than the trees. It’s a geyser!',
  'Case closed! There’s no giant. Hot rock heats the water until it shoots out. Otto crosses out SLEEPING GIANT and writes GEYSER in big letters.',
  'At last, a picnic on the wooden path! Otto eats sandwich after sandwich, waiting for the geyser and counting between bites. Rumble… WHOOSH!',
  'On the way home: rumble, snore. Is it a new case? No. It’s only Otto, full of eleven sandwiches, fast asleep in the basket.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Grumbleback Mountain is snoring. Rumble, rumble, snore… WHOOSH! The whole valley can hear it, and the goats won’t go near it.',
  'Detective {name} and Inspector Otto the marmot take the case. “Wheep!” Marmots really do whistle to each other. Otto packs the case kit: one notebook, one pencil, eleven egg sandwiches.',
  '“I know what it is,” whispers Otto. “A sleeping giant! A hungry one, probably. Tiptoe.” He hugs the sandwich basket. A good detective writes down every guess, even the wobbly ones.',
  'Clue number one: white steam puffs out of cracks in the ground, like breath on a cold morning. The mountain is breathing?',
  'Clue number two: the ground is warm under their feet. Why? Deep, deep down, the rock is so hot it could cook an egg.',
  'Clue number three: pools of orange, yellow and blue, bubbling and blooping. Tiny living things make those colors. And the smell? Pee-yew! Old eggs! Otto sniffs his sandwiches. Not guilty.',
  'Clue number four: a round hole in the rock, full of water. Gurgle. It’s filling up. Gurgle, gurgle. It’s getting louder.',
  '{name} looks at every clue together. Water. Hot rock. A hole that’s filling up. “That’s no giant,” says {name}. “Everybody, stand back!”',
  'WHOOSH! A tower of hot water and steam shoots up, higher than the trees, and rains down warm. It’s a geyser!',
  'Case closed! Otto crosses out SLEEPING GIANT and writes GEYSER in big letters. “Wheep, wheep!” That’s a happy marmot whistle.',
  'At last, a picnic on the wooden path, the safe way to watch. Otto eats sandwich after sandwich and counts between bites. Some geysers go off almost like a clock. WHOOSH!',
  'On the way home, they hear it again: rumble, rumble, snore. A new case? No. It’s Otto, full of eleven sandwiches, fast asleep in the empty picnic basket.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Grumbleback Mountain is snoring. Rumble, rumble, snore… WHOOSH! The whole valley can hear it. The goats won’t go near it, and the eagles fly the long way round.',
  'Detective {name} and Inspector Otto the marmot take the case. “Wheep!” Marmots really do whistle to each other across the rocks. Otto packs the case kit: one notebook, one pencil, eleven egg sandwiches.',
  '“I know what it is,” whispers Otto, pulling his hat down. “A sleeping giant! A hungry one, probably. Everybody tiptoe.” He hugs the sandwich basket tight. A good detective writes down every guess, even the wobbly ones.',
  'Clue number one: white steam puffs out of cracks in the ground, curling up like breath on a cold morning. Is the mountain breathing?',
  'Clue number two: the ground is warm under their feet. Why? Deep, deep under the mountain, the rock is hot enough to cook an egg. Hot enough to boil water, too.',
  'Clue number three: pools of orange, yellow and blue, bubbling and blooping. Tiny living things, too small to see, paint those colors. And the smell? Pee-yew! Old eggs! Otto sniffs his sandwiches, worried. Not guilty.',
  'Clue number four: a round hole in the rock, full of clear water. Gurgle. It’s filling up from underneath. Gurgle, gurgle. It’s getting louder and louder.',
  '{name} lines up every clue, one, two, three, four. Water. Hot rock. Steam. A hole that’s filling up. “That’s no giant,” says {name}. “Everybody, stand back!”',
  'WHOOSH! A tower of hot water and steam shoots up, higher than the trees, and rains down warm. It’s a geyser! Water underground gets so hot it bursts up and out.',
  'Case closed! Otto crosses out SLEEPING GIANT and writes GEYSER in big, proud letters. “Wheep, wheep!” That’s the happiest marmot whistle there is.',
  'At last, a picnic on the wooden path, the safe way to watch. Otto eats sandwich after sandwich and counts between bites. Some geysers go off almost like a clock. Ninety-eight, munch, ninety-nine… WHOOSH!',
  'On the way home, they hear it again: rumble, rumble, snore. A new case? No. It’s Otto, full of eleven sandwiches, fast asleep in the empty picnic basket. Marmots are champion sleepers.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Grumbleback Mountain is snoring. Rumble, rumble, snore… WHOOSH! The whole valley can hear it. The goats won’t go near it, the eagles fly the long way round, and nobody can get a nap.',
  'Detective {name} and Inspector Otto the marmot take the case. Otto whistles, “Wheep!” Marmots really do whistle to each other across the rocks. Then he packs the case kit: one notebook, one pencil and eleven egg sandwiches. Detective work is hungry work.',
  '“I know exactly what it is,” whispers Otto, pulling his hat down over his ears. “A sleeping giant! A hungry one, probably. Everybody tiptoe.” He hugs the sandwich basket very tight. A good detective writes down every guess, even the wobbly ones.',
  'Clue number one: white steam puffs out of cracks in the ground, curling up like breath on a cold morning. Otto gulps. Is the mountain breathing? Is the giant waking up?',
  'Clue number two: the ground is warm under their feet. Why? Deep, deep under the mountain, the rock is hot enough to cook an egg. Rain trickles down through the cracks and meets that heat.',
  'Clue number three: pools of orange, yellow and blue, bubbling and blooping like soup. Tiny living things, much too small to see, paint those colors. And the smell? Pee-yew! Old eggs! Otto sniffs his sandwiches, very worried. Not guilty. It’s a gas from deep underground.',
  'Clue number four: a round hole in the rock, full of clear water. Gurgle. It’s filling up from underneath. Gurgle, gurgle. The water trembles. It’s getting louder and louder and louder.',
  '{name} lines up every clue, one, two, three, four. Water seeping down. Rock as hot as an oven. Steam. A narrow hole that keeps filling. “That’s no giant,” says {name}. “Everybody, stand back!”',
  'WHOOSH! A tower of hot water and steam shoots up, higher than the trees, and rains down warm. It’s a geyser! Water deep underground gets so hot that it bursts up through the hole and out.',
  'Case closed! Otto crosses out SLEEPING GIANT and writes GEYSER in big, proud letters, then underlines it twice. “Wheep, wheep!” That’s the happiest marmot whistle there is. The mountain wasn’t snoring. It was boiling.',
  'At last, a picnic on the wooden path, the safe way to watch, because geyser water is hot. Otto eats sandwich after sandwich and counts between bites. Some geysers go off almost like a clock. Ninety-eight, munch, ninety-nine, munch… WHOOSH!',
  'On the way home, they hear it again: rumble, rumble, snore. A brand-new case? No. It’s Otto, full of eleven egg sandwiches, fast asleep in the empty picnic basket. Marmots are champion sleepers. Some nap right through the winter.',
];

export default {
  id: 'case-of-the-snoring-mountain',
  title: 'The Case of the Snoring Mountain',
  mood: 'daytime',
  genre: 'mysteries',
  voice: 'case-file',
  touches: ['animal-detectives', 'ask-why'],
  blurb:
    'Grumbleback Mountain is snoring, and Inspector Otto the marmot is sure it’s a sleeping giant. Detective {name} follows the clues (steam, warm ground, smelly pools) to a real-life WHOOSH.',
  lesson: 'Look at all the clues together before you decide what something is.',
  artStyle:
    'Crisp, cheerful field-guide picture-book art in gouache and colored pencil, with little hand-lettered clue cards and numbered labels pinned to the pages like a detective’s notebook: a rocky green-and-ochre mountain valley under a big blue sky, curls of white steam from cracks, wooden boardwalk paths, hot pools ringed in rings of orange, yellow and turquoise, a round stone hole that gurgles, and a tall white geyser plume. Inspector Otto is a plump golden-brown marmot in a tiny checked deerstalker hat with a notebook, a stubby pencil behind one ear and an overstuffed basket of egg sandwiches. Mountain goats peek from ledges. Bright, curious, funny and safe, nothing scary; the giant only ever appears as a silly cloud-shaped guess in Otto’s imagination.',
  scenes: [
    'A rocky mountain valley with steam rising; goats peeking nervously.',
    'Inspector Otto the marmot in a deerstalker hat whistling beside the child.',
    'Otto tiptoeing, imagining a cloud-shaped sleeping giant.',
    'Steam puffing from cracks in the ground, labeled CLUE 1.',
    'The child kneeling with a hand flat on warm ground, CLUE 2.',
    'Orange, yellow and blue bubbling pools; Otto holding his nose, CLUE 3.',
    'A round stone hole full of gurgling water, CLUE 4.',
    'The child holding out an arm: stand back! Clue cards in a row.',
    'A huge white geyser plume shooting over the trees.',
    'Otto crossing out SLEEPING GIANT and writing GEYSER in his notebook.',
    'A picnic on the wooden path, everyone counting, the geyser in the distance.',
    'Otto curled up asleep in the picnic basket, snoring.',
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
      ask: 'What should Detective {name} pack: a magnifying glass, or a clue notebook?',
      options: [
        {
          icon: '🔍',
          label: 'Magnifying glass',
          line: '{name} packs a magnifying glass, for spotting tiny clues.',
        },
        {
          icon: '📓',
          label: 'Clue notebook',
          line: '{name} packs a notebook, for writing every clue down.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Where should {name} and Otto watch from: the wooden path, or the grassy hill?',
      options: [
        {
          icon: '🪵',
          label: 'Wooden path',
          line: '{name} and Otto step back onto the wooden path and wait.',
        },
        {
          icon: '⛰️',
          label: 'Grassy hill',
          line: '{name} and Otto hurry up the grassy hill and wait.',
        },
      ],
    },
  ],
} satisfies StarterStory;
