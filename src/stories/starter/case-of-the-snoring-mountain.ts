import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Rumble. Snore. WHOOSH!',
  'Detectives {name} and Cheddar. Cheese!',
  'A sleeping giant?',
  'Clue one: steam!',
  'Clue two: warm!',
  'Pee-yew! Not the sandwich!',
  'Clue four: a hole.',
  'Gurgle, gurgle… Stand back!',
  'WHOOSH!',
  'Case closed!',
  'Picnic! Munch! WHOOSH!',
  'Full Cheddar. Snore!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Grumbleback Mountain is snoring. Rumble, snore… WHOOSH!',
  'Detective {name} and Inspector Cheddar the mouse take the case. Cheddar packs cheese. “Follow me!”',
  '“A sleeping giant!” whispers Cheddar. “Tiptoe, everybody.”',
  'Clue number one: white steam puffs out of the cracks.',
  'Clue number two: the ground is warm. Why? Hot rock underneath!',
  'Clue three: bubbly, bright pools. Pee-yew! Cheddar sniffs his cheese. Not guilty!',
  'Clue number four: a round hole, slowly filling with water.',
  '{name} looks at every clue. Water, heat, a hole… “Stand back!”',
  'WHOOSH! Hot water shoots up to the sky. A geyser!',
  'Case closed! No giant. Just a mountain blowing off steam.',
  'At last, a picnic! Cheddar eats cheese sandwich after cheese sandwich. WHOOSH!',
  'Then: rumble, snore… It’s Inspector Cheddar, full and fast asleep!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Grumbleback Mountain is snoring. Rumble, rumble, snore… WHOOSH! The whole valley can hear it.',
  'Detective {name} and Inspector Cheddar the mouse take the case. “Squeak!” Cheddar packs the kit: a notebook, a pencil and eleven cheese sandwiches. “Follow me,” he says. “I know the way.”',
  '“I know what it is,” whispers Cheddar. “A sleeping giant! Everybody tiptoe.” Detectives write down every guess.',
  'Clue number one: white steam puffs out of cracks in the ground, like breath on a cold morning.',
  'Clue number two: the ground is warm under their feet. Why? Deep down, the rock is very, very hot.',
  'Clue number three: orange and blue pools, bubbling and smelling like old eggs. Pee-yew! Cheddar sniffs his sandwiches. Not guilty.',
  'Clue number four: a round hole in the rock, full of water. Gurgle. It’s filling up. Gurgle, gurgle.',
  '{name} looks at every clue together. Water. Hot rock. A hole. “That’s no giant,” says {name}. “Stand back!”',
  'WHOOSH! A tower of hot water and steam shoots up, higher than the trees. It’s a geyser!',
  'Case closed! Cheddar crosses out SLEEPING GIANT and writes GEYSER in big letters. “Squeak!”',
  'At last, a picnic on the wooden path! Cheddar eats cheese sandwich after cheese sandwich, counting between bites. Rumble… WHOOSH!',
  'On the way home: rumble, snore. A new case? No. It’s Cheddar, full of sandwiches, fast asleep in the basket.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Grumbleback Mountain is snoring. Rumble, rumble, snore… WHOOSH! The whole valley can hear it, and the goats won’t go near it.',
  'Detective {name} and Inspector Cheddar the mouse take the case. “Squeak!” Mice really do squeak to each other, and some squeaks are too high for people to hear. Cheddar packs the case kit: one notebook, one pencil, eleven cheese sandwiches. “Follow me,” he says. “I know the way.”',
  '“I know what it is,” whispers Cheddar. “A sleeping giant! A hungry one, probably. Tiptoe.” He hugs the sandwich basket. A good detective writes down every guess, even the wobbly ones.',
  'Clue number one: white steam puffs out of cracks in the ground, like breath on a cold morning. The mountain is breathing?',
  'Clue number two: the ground is warm under their feet. Why? Deep, deep down, the rock is so hot it could cook an egg.',
  'Clue number three: pools of orange, yellow and blue, bubbling and blooping. Tiny living things make those colors. And the smell? Pee-yew! Old eggs! Cheddar sniffs his sandwiches. Not guilty. “And not stinky cheese either,” he sighs.',
  'Clue number four: a round hole in the rock, full of water. Gurgle. It’s filling up. Gurgle, gurgle. It’s getting louder.',
  '{name} looks at every clue together. Water. Hot rock. A hole that’s filling up. “That’s no giant,” says {name}. “Everybody, stand back!”',
  'WHOOSH! A tower of hot water and steam shoots up, higher than the trees, and rains down warm. It’s a geyser!',
  'Case closed! Cheddar crosses out SLEEPING GIANT and writes GEYSER in big letters. “Squeak, squeak!” That’s a happy mouse squeak.',
  'At last, a picnic on the wooden path, the safe way to watch. Cheddar eats cheese sandwich after cheese sandwich and counts between bites. Some geysers go off almost like a clock. WHOOSH!',
  'On the way home, they hear it again: rumble, rumble, snore. A new case? No. It’s Cheddar, full of eleven sandwiches, fast asleep in the empty picnic basket.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Grumbleback Mountain is snoring. Rumble, rumble, snore… WHOOSH! The whole valley can hear it. The goats won’t go near it, and the eagles fly the long way round.',
  'Detective {name} and Inspector Cheddar the mouse take the case. “Squeak!” Mice really do squeak to each other, and some squeaks are too high for people to hear. Cheddar packs the case kit: one notebook, one pencil, eleven cheese sandwiches. “Follow me,” he says. “I know the way.”',
  '“I know what it is,” whispers Cheddar, pulling his hat down. “A sleeping giant! A hungry one, probably. Everybody tiptoe.” He hugs the sandwich basket tight. A good detective writes down every guess, even the wobbly ones.',
  'Clue number one: white steam puffs out of cracks in the ground, curling up like breath on a cold morning. Is the mountain breathing?',
  'Clue number two: the ground is warm under their feet. Why? Deep, deep under the mountain, the rock is hot enough to cook an egg. Hot enough to boil water, too.',
  'Clue number three: pools of orange, yellow and blue, bubbling and blooping. Tiny living things, too small to see, paint those colors. And the smell? Pee-yew! Old eggs! Cheddar sniffs his sandwiches, worried. Not guilty.',
  'Clue number four: a round hole in the rock, full of clear water. Gurgle. It’s filling up from underneath. Gurgle, gurgle. It’s getting louder and louder.',
  '{name} lines up every clue, one, two, three, four. Water. Hot rock. Steam. A hole that’s filling up. “That’s no giant,” says {name}. “Everybody, stand back!”',
  'WHOOSH! A tower of hot water and steam shoots up, higher than the trees, and rains down warm. It’s a geyser! Water underground gets so hot it bursts up and out.',
  'Case closed! Cheddar crosses out SLEEPING GIANT and writes GEYSER in big, proud letters. “Squeak, squeak!” That’s the happiest mouse squeak there is.',
  'At last, a picnic on the wooden path, the safe way to watch. Cheddar eats cheese sandwich after cheese sandwich and counts between bites. Some geysers go off almost like a clock. Ninety-eight, munch, ninety-nine… WHOOSH!',
  'On the way home, they hear it again: rumble, rumble, snore. A new case? No. It’s Cheddar, full of eleven sandwiches, fast asleep in the empty picnic basket. Mice can sleep for about half of every day.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Grumbleback Mountain is snoring. Rumble, rumble, snore… WHOOSH! The whole valley can hear it. The goats won’t go near it, the eagles fly the long way round, and nobody can get a nap.',
  'Detective {name} and Inspector Cheddar the mouse take the case. Cheddar squeaks, “Squeak!” Mice really do squeak to each other, and some squeaks are too high for people to hear. Then he packs the case kit: one notebook, one pencil and eleven cheese sandwiches. Detective work is hungry work. “Follow me,” he says. “I know the way.”',
  '“I know exactly what it is,” whispers Cheddar, pulling his hat down over his ears. “A sleeping giant! A hungry one, probably. Everybody tiptoe.” He hugs the sandwich basket very tight. A good detective writes down every guess, even the wobbly ones.',
  'Clue number one: white steam puffs out of cracks in the ground, curling up like breath on a cold morning. Cheddar gulps. Is the mountain breathing? Is the giant waking up?',
  'Clue number two: the ground is warm under their feet. Why? Deep, deep under the mountain, the rock is hot enough to cook an egg. Rain trickles down through the cracks and meets that heat.',
  'Clue number three: pools of orange, yellow and blue, bubbling and blooping like soup. Tiny living things, much too small to see, paint those colors. And the smell? Pee-yew! Old eggs! Cheddar sniffs his sandwiches, very worried. Not guilty. It’s a gas from deep underground.',
  'Clue number four: a round hole in the rock, full of clear water. Gurgle. It’s filling up from underneath. Gurgle, gurgle. The water trembles. It’s getting louder and louder and louder.',
  '{name} lines up every clue, one, two, three, four. Water seeping down. Rock as hot as an oven. Steam. A narrow hole that keeps filling. “That’s no giant,” says {name}. “Everybody, stand back!”',
  'WHOOSH! A tower of hot water and steam shoots up, higher than the trees, and rains down warm. It’s a geyser! Water deep underground gets so hot that it bursts up through the hole and out.',
  'Case closed! Cheddar crosses out SLEEPING GIANT and writes GEYSER in big, proud letters, then underlines it twice. “Squeak, squeak!” That’s the happiest mouse squeak there is. The mountain wasn’t snoring. It was boiling.',
  'At last, a picnic on the wooden path, the safe way to watch, because geyser water is hot. Cheddar eats cheese sandwich after cheese sandwich and counts between bites. Some geysers go off almost like a clock. Ninety-eight, munch, ninety-nine, munch… WHOOSH!',
  'On the way home, they hear it again: rumble, rumble, snore. A brand-new case? No. It’s Cheddar, full of eleven cheese sandwiches, fast asleep in the empty picnic basket. Mice can sleep for about half of every day. Cheddar is dreaming about the moon, which is definitely cheese.',
];

export default {
  id: 'case-of-the-snoring-mountain',
  title: 'The Case of the Snoring Mountain',
  mood: 'daytime',
  genre: 'mysteries',
  voice: 'case-file',
  touches: ['animal-detectives', 'ask-why'],
  blurb:
    'Grumbleback Mountain is snoring, and Cheddar the mouse is sure it’s a sleeping giant. Detective {name} follows the clues (steam, warm ground, smelly pools) to a real-life WHOOSH.',
  lesson: 'Look at all the clues together before you decide what something is.',
  artStyle:
    'Detailed adventure-comic picture-book art (an original look, not any one artist’s style): crisp, confident black ink lines with fine hatching, rich saturated colour with soft cel shading, wide sweeping views with deep layered landscapes, dramatic but friendly perspective, and lots of small hidden details to find on every page. Grumbleback Mountain is a huge, rumpled, mossy mountain with a gentle sleepy-face shape in its rocks, rising over a valley of warm ochre cliffs, pine trees and mist; curls of white steam drift from cracks; wooden boardwalk paths with rope rails wind between hot pools ringed in bright orange, yellow and turquoise; a round stone hole gurgles; a tall white geyser plume sparkles in the sun. Sunlit rocks glow warm gold while shadows go cool teal and blue. Little hand-lettered clue cards, numbered CLUE 1 to CLUE 4, are pinned into the scenes like pages of a detective’s notebook. Inspector Cheddar (from the Lullumi friends) is a small round tan mouse with big pink ears in a tiny checked deerstalker hat, with a notebook, a stubby pencil behind one ear and an overstuffed basket of cheese sandwiches. Mountain goats peek from ledges and a few eagles circle far off. Bright, curious, funny and safe, nothing scary; the giant only ever appears as a silly cloud-shaped guess in Cheddar’s imagination.',
  scenes: [
    'A wide view of the whole valley: Grumbleback Mountain looming, steam curling from its cracks, goats peeking nervously from ledges, a tiny village far below with its windows shut.',
    'Inspector Cheddar in his deerstalker hat leading the child up a winding boardwalk path, notebook raised, sandwich basket bouncing, the mountain huge behind them.',
    'Cheddar tiptoeing with exaggerated care; above him a silly cloud-shaped sleeping giant in a thought bubble, snoring Zzz clouds.',
    'Close on steam puffing from cracks in the warm rocks, curling like breath; a pinned clue card reads CLUE 1.',
    'The child kneeling with a hand flat on the warm ground, a cutaway below showing glowing orange rock deep underneath; clue card CLUE 2.',
    'Bright orange, yellow and turquoise bubbling pools from above; Cheddar holding his nose and sniffing his sandwiches; clue card CLUE 3.',
    'A round stone hole full of trembling, gurgling water, bubbles rising, the child and Cheddar leaning in; clue card CLUE 4.',
    'The child holding out an arm, “Stand back!”, with all four clue cards lined up in a row like a detective’s board.',
    'A huge white geyser plume shooting high over the pine trees, sparkling in the sun, rainbow in the spray, everyone far back on the path.',
    'Cheddar crossing out SLEEPING GIANT and writing GEYSER in big letters in his notebook, squeaking with joy.',
    'A picnic on the wooden path, Cheddar surrounded by cheese sandwiches, everyone counting, the geyser going off in the distance.',
    'Sunset walk home through the valley, Cheddar curled up asleep in the empty picnic basket, snoring, the mountain quiet and golden.',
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
      ask: 'Where should {name} and Cheddar watch from: the wooden path, or the grassy hill?',
      options: [
        {
          icon: '🪵',
          label: 'Wooden path',
          line: '{name} and Cheddar step back onto the wooden path and wait.',
        },
        {
          icon: '⛰️',
          label: 'Grassy hill',
          line: '{name} and Cheddar hurry up the grassy hill and wait.',
        },
      ],
    },
  ],
} satisfies StarterStory;
