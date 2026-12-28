import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Rain, rain. Restaurant!',
  'Table for one!',
  'Worm spaghetti? Cloud soup?',
  'No, wait! No, wait!',
  'Sprinkle, sprinkle, sprinkle!',
  'Pots! Worms! Clouds!',
  'Hmm. Wigglier, please.',
  'Hmm. Fluffier, please.',
  'Oops! All the sprinkles!',
  'A surprise, says {name}.',
  'Mmm! Three kisses!',
  'Sprinkles in Dad’s ears!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It rains all day. So {name} and little Indi make a pretend restaurant at home. They call it The Soggy Spoon!',
  'Dad comes to eat. He wears a sock for a bow tie. He sits on a tiny chair. “Table for one, please!”',
  '{name} shows him the menu. They have worm spaghetti, cloud soup and puddle pie. “Hmm,” says Dad. “I like surprises.”',
  '“I want the spaghetti,” says Dad. “No, wait! The soup! No, wait! The pie!” Dad can’t pick just one.',
  'Indi is the cook. Indi starts to make the spaghetti. Then the soup. Then the pie! And they all get sprinkles!',
  'What a mess in the kitchen! There are worms made of play dough. There are clouds made of cotton balls. There are pots all over!',
  '{name} gives Dad the worm spaghetti. “Hmm,” says Dad. “Can the worms be more wiggly, please?”',
  'Then they give him the cloud soup. “Can it be more fluffy, please?” Then the puddle pie. “Can it be more splashy, please?”',
  'Oops! Indi drops all the sprinkles! They go everywhere. Now you can’t tell which food is which!',
  'Then {name} remembers what Dad said. He likes surprises! “If Dad can’t pick, let’s pick for him!” whispers {name}.',
  '“Surprise!” It’s a real banana with yogurt and sprinkles! “Mmm!” says Dad. He eats it all. Then he pays with three kisses.',
  'The rain stops, and The Soggy Spoon closes. But Dad still finds sprinkles in his ears for a week!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It rains and rains all day. So {name} and little Indi open a restaurant in the living room. It’s called The Soggy Spoon.',
  'The first customer is Dad, wearing a sock for a bow tie. He sits on a tiny chair with his knees up. “Table for one, please.”',
  'The menu is written in crayon: worm spaghetti, cloud soup and puddle pie. “Hmm,” says Dad. “What do you recommend? I like surprises.”',
  '“I’ll have the spaghetti. No, wait! The soup. No, wait! The pie! No, wait…” Dad can never, ever choose.',
  'Every time Dad changes his order, Chef Indi starts a new dish. And Indi puts sprinkles on everything. Sprinkle, sprinkle, sprinkle!',
  'Soon the kitchen is chaos. There are pots everywhere, play-dough worms on the ceiling of the toy oven, and cotton wool clouds floating about.',
  '{name} serves the worm spaghetti with a bow. Dad looks at it. “Hmm,” he says, very seriously. “Could it be wigglier, please?”',
  'Then the cloud soup. “Hmm. Fluffier, please.” Then the puddle pie. “Hmm. Splashier, please.” {name} and Indi look at each other.',
  'Then Indi tips the whole tub of sprinkles over everything at once. Oops! Now nobody can tell the spaghetti from the soup.',
  '{name} remembers what Dad said: I like surprises. “Indi,” whispers {name}, “if Dad can’t choose, we won’t make him choose!”',
  'They bring a real banana boat with yogurt clouds and sprinkles, hidden under a bowl. “Surprise!” Dad eats it all. “Mmm!” He pays three kisses.',
  'The rain stops, and The Soggy Spoon closes for the day. But Dad keeps finding sprinkles in his ears for a whole week.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It rains and rains all day, and the puddles in the garden get bigger and bigger. So {name} and little Indi open a restaurant in the living room. It’s called The Soggy Spoon.',
  'The first customer is Dad, wearing a stripy sock for a bow tie. He sits on a tiny chair with his knees up by his ears. “Table for one, please,” he says grandly.',
  'The menu is written in crayon: worm spaghetti, cloud soup and puddle pie. “Hmm,” says Dad, stroking his chin. “What do you recommend? I do like a surprise.”',
  '“I’ll have the worm spaghetti. No, wait! The cloud soup. No, wait! The puddle pie! No, wait…” Dad has never, ever been able to choose anything, not even socks.',
  'Every time Dad changes his order, Chef Indi starts a brand-new dish. And Chef Indi has one rule: sprinkles on everything. Sprinkle, sprinkle, sprinkle!',
  'Soon the kitchen is chaos. There are pots on the floor, play-dough worms stuck to the toy oven, and cotton wool clouds drifting under the couch.',
  '{name} serves the worm spaghetti with a deep bow. Dad peers at it for a long time. “Hmm,” he says, very seriously. “Could it be a bit wigglier, please?”',
  'Then the cloud soup. “Hmm. Fluffier, please.” Then the puddle pie. “Hmm. Splashier, please.” {name} and Indi look at each other and sigh a very big sigh.',
  'Then Indi trips over a pot and tips the whole tub of sprinkles over everything at once. Oops! Now nobody can tell the spaghetti from the soup from the pie.',
  'Then {name} remembers something Dad said at the start: I do like a surprise. “Indi,” whispers {name}, “if Dad can’t choose, then we won’t make him choose!”',
  'They bring out a real banana boat with yogurt clouds and sprinkles, hidden under a bowl. “Surprise!” Dad eats every bite. “Mmm!” For the tip, he leaves three kisses.',
  'The rain stops, and The Soggy Spoon closes for the day. It gets five stars from its only customer. But Dad keeps finding sprinkles in his ears for a whole week.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It rains and rains all day, and the puddles in the garden get bigger and bigger. So {name} and little Indi open a restaurant in the living room, with a sign on the door. It’s called The Soggy Spoon.',
  'The first customer is Dad, wearing a stripy sock for a bow tie. He sits on a tiny chair with his knees right up by his ears. “Table for one, please,” he says very grandly.',
  'The menu is written in crayon: worm spaghetti, cloud soup and puddle pie. “Hmm,” says Dad, stroking his chin. “And what do you recommend? I must say, I do like a surprise.”',
  '“I’ll have the worm spaghetti. No, wait! The cloud soup. No, wait! The puddle pie! No, wait…” Dad has never, ever been able to choose anything. Not food, not socks, not even a sock for a bow tie.',
  'Every time Dad changes his order, Chef Indi starts a brand-new dish. And Chef Indi has one very important rule: sprinkles on everything. Sprinkle, sprinkle, sprinkle!',
  'Soon the kitchen is complete chaos. There are pots all over the floor, play-dough worms stuck to the toy oven, and cotton wool clouds drifting under the couch like lost sheep.',
  '{name} serves the worm spaghetti with a deep bow. Dad peers at it for a long, long time. “Hmm,” he says, very seriously indeed. “Could it be a bit wigglier, please?”',
  'Then the cloud soup. “Hmm. Fluffier, please.” Then the puddle pie. “Hmm. Splashier, please.” {name} and Indi look at each other and sigh the biggest sigh of the day.',
  'Then Indi trips over a saucepan and tips the whole tub of sprinkles over everything at once. Oops! Now nobody can tell the spaghetti from the soup from the pie.',
  'That’s when {name} remembers something Dad said right at the start: I do like a surprise. “Indi,” whispers {name}, “if Dad can’t choose, then we won’t make him choose!”',
  'They bring out a real banana boat with yogurt clouds and a rain of sprinkles, hidden under an upside-down bowl. “Surprise!” Dad eats every single bite. “Mmm!” For the tip, he leaves three kisses.',
  'The rain stops, and The Soggy Spoon closes for the day. It gets five stars from its one and only customer. But Dad keeps finding sprinkles in his ears for a whole week.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It rains and rains all day, and the puddles in the garden get bigger and bigger until they join up. So {name} and little Indi open a restaurant in the living room, with a sign taped to the door. It’s called The Soggy Spoon.',
  'The very first customer is Dad, wearing a stripy sock for a bow tie. He folds himself onto a tiny chair with his knees right up by his ears. “Table for one, please,” he says, very grandly for someone so squashed.',
  'The menu is written in three colors of crayon: worm spaghetti, cloud soup and puddle pie. “Hmm,” says Dad, stroking his chin. “And what do you recommend? I must say, I do like a surprise.”',
  '“I’ll have the worm spaghetti. No, wait! The cloud soup. No, wait! The puddle pie! No, wait…” Dad has never, ever been able to choose anything. Not food, not socks, not even which sock to wear as a bow tie.',
  'Every time Dad changes his mind, Chef Indi starts a brand-new dish. And Chef Indi, who is three, has one very important kitchen rule: sprinkles on everything. Sprinkle, sprinkle, sprinkle, sprinkle!',
  'Soon the kitchen is complete chaos. There are pots all over the floor, play-dough worms stuck to the toy oven door, and cotton wool clouds drifting under the couch like lost sheep looking for their field.',
  '{name} serves the worm spaghetti with a deep, waiterly bow. Dad peers at it for a long, long time, as if it might wriggle away. “Hmm,” he says, very seriously indeed. “Could it be a bit wigglier, please?”',
  'Then the cloud soup. “Hmm. Fluffier, please.” Then the puddle pie. “Hmm. Splashier, please.” {name} and Indi look at each other across the messy kitchen and sigh the biggest sigh of the whole rainy day.',
  'Then Indi trips over a saucepan and tips the whole tub of sprinkles over everything at once. Oops! Now nobody can tell the spaghetti from the soup from the pie. It’s just one big rainbow mess.',
  'That’s when {name} remembers something Dad said right at the very start: I do like a surprise. “Indi,” whispers {name}, “if Dad can’t choose, then we won’t make him choose. We’ll choose for him!”',
  'They bring out a real banana boat with yogurt clouds and a rain of sprinkles, hidden under an upside-down bowl. “Surprise!” Dad doesn’t have to choose a thing. He eats every single bite. “Mmm!” For the tip, he leaves three kisses.',
  'The rain stops, and The Soggy Spoon closes for the day. It gets five stars from its one and only customer. But for a whole week afterwards, Dad keeps finding sprinkles in his ears, his pockets and, somehow, his shoes.',
];

export default {
  id: 'rainy-day-restaurant',
  title: 'The Rainy Day Restaurant',
  mood: 'daytime',
  genre: 'funny',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'silly-food'],
  blurb:
    'On a soggy day, {name} and little Indi open The Soggy Spoon, serving worm spaghetti and cloud soup. Their only customer, Dad, can’t choose anything, and Chef Indi puts sprinkles on everything. Chaos!',
  lesson: 'When someone is stuck, a kind surprise can be the best help.',
  artStyle:
    'Messy, joyful picture-book art in wax crayon, chalk pastel and splashy watercolor, like a child’s drawing come to life: a living room on a grey rainy day turned into a restaurant called The Soggy Spoon, with a crayon menu taped to a cardboard box counter, a toy kitchen, real saucepans, wiggly play-dough worm spaghetti, cotton wool cloud soup, a blue puddle pie, and rainbow sprinkles scattered over every single thing. Dad is very tall, folded onto a tiny chair with his knees by his ears and a stripy sock as a bow tie; his face is full of slow, serious “hmm”s. Little Indi is three, with bunches, an oversized chef’s hat that keeps slipping over her eyes, and a giant tub of sprinkles. Rain streaks on the window, then sunshine at the end. Bright primary colors against rainy greys; chaotic, warm and silly.',
  scenes: [
    'Rain on the window; the child and little Indi taping up THE SOGGY SPOON sign.',
    'Dad folded onto a tiny chair, knees by his ears, a stripy sock bow tie.',
    'Dad studying a crayon menu: worm spaghetti, cloud soup, puddle pie.',
    'Dad pointing at one dish, then another, then another; speech bubbles of “No, wait!”',
    'Chef Indi shaking sprinkles over three dishes at once, hat over her eyes.',
    'Kitchen chaos: pots on the floor, play-dough worms, cotton wool clouds under the couch.',
    'The child bowing and serving worm spaghetti; Dad peering at it.',
    'Cloud soup and puddle pie lined up; the child and Indi sighing.',
    'Indi tripping on a saucepan; a rainbow of sprinkles flying over everything.',
    'The child whispering a plan to Indi.',
    'A banana boat with yogurt clouds and sprinkles revealed from under a bowl; Dad blowing three kisses.',
    'Sunshine outside; Dad shaking sprinkles out of his ear and his shoe.',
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
      ask: 'What should {name} put on Dad’s table to make it fancy: a flower in a cup, or a napkin folded like a hat?',
      options: [
        {
          icon: '🌼',
          label: 'A flower in a cup',
          line: '{name} puts a flower in a cup on Dad’s table. Very fancy.',
        },
        {
          icon: '🎩',
          label: 'A napkin hat',
          line: '{name} folds a napkin into a hat. Dad wears it. Very fancy.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} cheer up the tired kitchen: a silly chef dance, or a big high five with Indi?',
      options: [
        {
          icon: '💃',
          label: 'Silly chef dance',
          line: '{name} and Indi do a silly chef dance, round and round.',
        },
        {
          icon: '🙌',
          label: 'Big high five',
          line: '{name} and Indi do the biggest high five. SMACK!',
        },
      ],
    },
  ],
} satisfies StarterStory;
