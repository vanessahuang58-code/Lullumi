import type { PageTexts, StarterStory } from '../types';

// A true book about the Indus Valley told by Merlin the eagle, who loves
// making plans and being in charge: the tidy brick cities of Harappa and
// Mohenjo-daro, with straight streets, covered drains, bathrooms in houses,
// the Great Bath, matching weights, seals with writing nobody can read yet,
// clay toys and some of the first cotton cloth.
//
// Facts checked against: Britannica, "Indus civilization," "Mohenjo-daro"
// and "Harappa"; UNESCO World Heritage, "Archaeological Ruins at Moenjodaro";
// Harappa.com (J. M. Kenoyer) on seals, weights and toys. Left out: theories
// about why the cities emptied.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Merlin. I love plans!',
  'A tidy city!',
  'Straight streets!',
  'Drains! Whoosh!',
  'A big bath!',
  'Fair weights!',
  'Secret writing!',
  'Toys! Moo!',
  'Soft cotton!',
  'Good plan, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Merlin the eagle, and I LOVE plans. Let’s visit the tidiest cities ever!',
  'Long ago, near a big river, people built cities out of neat baked bricks.',
  'Their streets were straight, like lines on paper. No getting lost!',
  'Houses had bathrooms, and covered drains took the dirty water away. Whoosh!',
  'One city had a great big bath made of bricks, with steps going down.',
  'Shopkeepers used matching stone weights, so everyone got a fair share.',
  'They made little stamps with animals and writing. Nobody can read it yet!',
  'Kids played with clay carts, whistles and cows that nodded their heads.',
  'They were some of the first people to spin cotton into soft cloth.',
  'Neat streets, clean drains and fair shares. What a plan, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Merlin the eagle, keeper of the Big Book of Plans. Today we’re visiting some of the best-planned cities in history!',
  'About 4,500 years ago, beside the Indus River, in what is now Pakistan and India, people built big cities like Harappa and Mohenjo-daro out of neat baked bricks.',
  'Their main streets ran straight north to south and east to west, like the lines on a map. Even I approve!',
  'Many houses had their own bathroom, and covered drains along the streets carried the dirty water away. Whoosh!',
  'In Mohenjo-daro, people built the Great Bath, a big brick pool with steps at each end, sealed so no water leaked out.',
  'Traders used stone weights that matched all over the land, so a fair share was the same in every city.',
  'They carved little stamps called seals, with animals and a writing that nobody in the world can read yet. A real mystery!',
  'Children played with clay carts on wheels, bird whistles, marbles and little cows that nodded their heads.',
  'They were some of the first people in the world to grow cotton and spin it into soft cloth.',
  'Straight streets, clean drains, fair weights and soft cloth. My kind of city, {name}! Now, let’s plan a city of our own.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Merlin the eagle, keeper of the Big Book of Plans. I plan breakfasts. I plan naps. I plan plans! So today we’re visiting some of the best-planned cities in all of history.',
  'About 4,500 years ago, beside the great Indus River, in what is now Pakistan and India, people built big cities like Harappa and Mohenjo-daro. They used baked bricks that were all made in the same handy shape.',
  'Their main streets ran straight north to south and east to west, in a neat grid, like the lines on a map. Smaller lanes led to the houses. Even I approve, and I am very hard to please!',
  'Many houses had their own bathroom with a floor that sloped to a drain. Covered drains along the streets carried the dirty water away, with little lids so workers could clean them. Whoosh!',
  'In Mohenjo-daro, people built the Great Bath: a big brick pool with steps going down at each end, sealed with sticky tar so no water leaked out. It may have been used for special washing days.',
  'Traders used little stone cubes as weights, and the weights matched all over the land. So a fair bag of beads in one city was a fair bag of beads in every city.',
  'They carved little stamps called seals, with animals like bulls, elephants and tigers, and a short line of writing. Nobody in the world can read that writing yet. Maybe one day, someone will!',
  'Children played with clay carts on wheels, bird-shaped whistles, marbles, and little clay cows whose heads nodded on a string.',
  'They were some of the first people in the world to grow cotton and spin it into soft cloth, and some of them traded with lands far across the sea.',
  'Straight streets, clean drains, fair weights and soft cloth. My kind of city, {name}! Now, shall we plan a city of our own? I have a page ready.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Merlin the eagle, keeper of the Big Book of Plans. I plan breakfasts. I plan naps. I plan plans for my plans! So today we’re visiting some of the best-planned cities in all of history, and I have brought a pencil.',
  'About 4,500 years ago, beside the great Indus River, in what is now Pakistan and India, people built big cities like Harappa and Mohenjo-daro. They used baked bricks made in the same handy shape, always about twice as long as they were wide, so walls fit together neatly.',
  'Their main streets ran straight north to south and east to west, in a neat grid, like the lines on a map. Smaller lanes led off to the houses, and front doors often opened onto the quiet lanes, not the busy streets. Even I approve, and I am very hard to please!',
  'Many houses had their own bathroom with a floor that sloped to a drain, and some even had toilets. Covered drains along the streets carried the dirty water away, with little lids so workers could clean them out. Whoosh! Many cities had nothing like that for thousands of years.',
  'In Mohenjo-daro, people built the Great Bath: a big brick pool with steps going down at each end, its bricks sealed with sticky tar so no water leaked out. It may have been used for special washing days, a little like a festival.',
  'Traders used little stone cubes as weights, and the weights matched all over the land, from one end to the other. So a fair bag of beads in one city was a fair bag of beads in every city. Fair and tidy!',
  'They carved little stamps called seals, with animals like bulls, elephants, tigers and a mysterious one-horned beast, and a short line of writing. Nobody in the world can read that writing yet. Maybe one day, someone will crack the code!',
  'Children played with clay carts on wheels, bird-shaped whistles, marbles, spinning tops, and little clay cows whose heads nodded when you pulled a string. Some toys have tiny fingerprints still on them.',
  'They were some of the first people in the world to grow cotton and spin it into soft cloth, and they traded beads and cloth with lands far away, even across the sea, to Mesopotamia.',
  'Straight streets, clean drains, fair weights and soft cloth. My kind of city, {name}! Now, shall we plan a city of our own? I have a page ready, and a ruler, and three spare pencils.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Merlin the eagle, keeper of the Big Book of Plans. I plan breakfasts. I plan naps. I plan plans for my plans, and then I make a plan to check them! So today we’re visiting some of the best-planned cities in all of history, and I have brought a pencil, just in case.',
  'About 4,500 years ago, beside the great Indus River, in what is now Pakistan and India, people built big cities like Harappa and Mohenjo-daro, and hundreds of towns and villages besides. They used baked bricks made in the same handy shape, always about twice as long as they were wide, so walls fit together neatly wherever you went.',
  'Their main streets ran straight north to south and east to west, in a neat grid, like the lines on a map. Smaller lanes led off to the houses, and front doors often opened onto the quiet lanes instead of the busy streets, so homes stayed peaceful. Even I approve, and I am very, very hard to please!',
  'Many houses had their own bathroom with a floor that sloped to a drain, and some even had toilets. Covered drains along the streets carried the dirty water away, with little lids so workers could lift them and clean them out. Whoosh! In many parts of the world, cities had nothing like that for thousands of years.',
  'In Mohenjo-daro, people built the Great Bath: a big brick pool with steps going down at each end, its bricks fitted tightly and sealed with sticky tar so no water leaked out. Nobody knows exactly what it was for, but it may have been used for special washing days, a little like a festival.',
  'Traders used little stone cubes as weights, and the weights matched all over the land, from one end of it to the other, in a careful pattern of sizes. So a fair bag of beads in one city was a fair bag of beads in every city. Fair, tidy and well planned!',
  'They carved little stamps called seals, with animals like bulls, elephants, tigers and a mysterious one-horned beast, and a short line of writing above. Nobody in the world can read that writing yet, though many clever people have tried. Maybe one day, someone will crack the code!',
  'Children played with clay carts on wheels, bird-shaped whistles, marbles, spinning tops, and little clay cows whose heads nodded when you pulled a string. Some toys still have tiny fingerprints pressed into the clay, from the hands that made them.',
  'They were some of the first people in the world to grow cotton and spin it into soft cloth, and they traded beads, cloth and shiny stones with lands far away, even sailing across the sea to Mesopotamia, where people wrote about their ships.',
  'Straight streets, clean drains, fair weights and soft cloth. My kind of city, {name}! Now, shall we plan a city of our own? I have a page ready, and a ruler, and three spare pencils, and one more plan: a snack first.',
];

export default {
  id: 'indus-valley-the-tidy-cities',
  title: 'The Indus Valley: The Tidy Cities',
  mood: 'daytime',
  genre: 'ancientWorlds',
  blurb:
    'Merlin the eagle loves a good plan, so he flies to the Indus Valley, where people built neat brick cities with straight streets, covered drains, bathrooms in houses, a Great Bath, fair matching weights and a writing nobody can read yet. {name} plans a city too.',
  lesson:
    'True facts: the Indus Valley civilization (Pakistan and northwest India) built planned cities like Harappa and Mohenjo-daro about 4,500 years ago, with grid streets, standard bricks, house bathrooms, covered drains, the Great Bath, matching stone weights, seals with an undeciphered script, clay toys and early cotton cloth.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with an Indus Valley palette: baked-brick orange, river blue, cotton white, sandy gold and soft green, with little seal-stamp borders. Merlin is a proud brown eagle with a white head, a starry purple wizard hat and a big leather Big Book of Plans under one wing; he narrates from the corner of each page, often pointing importantly with a pencil. The pages show the Indus Valley about 4,500 years ago: the wide Indus River, the brick city of Mohenjo-daro seen from above in a neat grid, a house bathroom and covered street drains, the Great Bath with steps, traders with little stone cube weights and beads, a carver making a seal with a bull, children playing with clay carts, whistles and a nodding cow, and people spinning cotton. Peaceful.',
  scenes: [
    'Merlin the eagle in his wizard hat opening his Big Book of Plans with a pencil; the child peeking at a page full of neat squares.',
    'The wide Indus River with boats, and a brick city of tidy flat-roofed houses rising beside it.',
    'Seen from above: straight streets crossing in a neat grid; Merlin nodding with approval, the child tracing the lines.',
    'A brick house bathroom with a sloping floor, and a covered drain along the street with a lifted lid; water whooshing away.',
    'The Great Bath of Mohenjo-daro: a big brick pool with steps at each end, sunlight sparkling on the water.',
    'A trader’s stall with little stone cube weights in a row and a balance scale with beads; the child placing a weight.',
    'A carver making a small square seal with a bull and a line of mysterious writing; the seal pressed into soft clay.',
    'Children playing in a lane with a clay cart on wheels, a bird whistle and a little clay cow whose head nods on a string.',
    'People spinning cotton into thread and weaving soft white cloth; a boat sailing away with bundles of cloth.',
    'Merlin and the child drawing a city plan together on a big page, with straight streets, drains and a bath.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'The Great Bath sparkles in the sun. Should {name} dip a toe in, or count the steps going down?',
      options: [
        {
          icon: '🦶',
          label: 'Dip a toe',
          line: '{name} dips a toe in. Brr, cool! Merlin writes it down: “Water: wet.”',
        },
        {
          icon: '🔢',
          label: 'Count steps',
          line: '{name} counts every step. Merlin writes it down: “Steps: well planned.”',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'A child offers {name} a toy. Which one should {name} play with: the clay cart, or the nodding cow?',
      options: [
        {
          icon: '🛒',
          label: 'The clay cart',
          line: '{name} rolls the little clay cart down the lane. Rumble, rumble!',
        },
        {
          icon: '🐄',
          label: 'The nodding cow',
          line: '{name} pulls the string, and the little clay cow nods: yes, yes, yes!',
        },
      ],
    },
  ],
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'ask-why', 'you-can-be'],
} satisfies StarterStory;
