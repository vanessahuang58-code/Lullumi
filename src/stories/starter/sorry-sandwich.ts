import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'The red truck!',
  'Mine! Pop!',
  'Grr, Dad.',
  'A sorry sandwich?',
  'Kind word. Sorry. Kind thing.',
  'Pickles? Maybe.',
  'Triangles for Teo!',
  'Beep beep! Delivery!',
  '“Sorry, Teo,” says {name}.',
  '“Sorry too.” Click!',
  'Sandwich delivery game!',
  '“Mm. Crunchy,” says Dad.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Teo are at the park. They both want to play with the same red truck.',
  'They both pull on it. “Mine!” “No, mine!” Pop! The wheel comes off!',
  '{name} goes home and tells Dad. “Teo grabbed the truck,” says {name}. “And… I grabbed it too.”',
  '“You need a sorry sandwich,” says Dad. “What’s that?” asks {name}.',
  '“A sandwich has bread, then a middle, then bread,” says Dad. “First you say something kind. Then you say sorry. Then you do something kind.”',
  '“Can it have pickles?” asks {name}. “Yes,” says Dad. “But it has to have the sorry!”',
  '“I know something kind to do!” says {name}. They make Teo a real sandwich. Teo likes triangles, so they cut it into triangles.',
  'Dad crawls on the floor and pretends to be a truck. “Beep beep! Here comes a sandwich!” They go to see Teo.',
  '“You’re my best friend, Teo,” says {name}. “I’m sorry I grabbed the truck.”',
  '“I’m sorry too,” says Teo. He has the wheel in his hand! They put it back on. Click!',
  'They eat the sandwich. Then they play with the truck together. Now it’s a truck that brings people sandwiches!',
  'They bring Dad a sandwich made of sand. “Mm,” says Dad. “It’s so crunchy!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At the sandpit in Cobbler Park, {name} and Teo both want the red truck, the one with the wobbly wheel.',
  'Tug! “Mine!” “No, MINE!” Pop! The wobbly wheel flies off. Teo has the wheel. {name} has the truck. Nobody is happy.',
  'In the kitchen, “Teo grabbed the truck,” says {name}. Then, more quietly, “Well… I grabbed too.”',
  'Dad puts down the bread knife. “Hmm,” says Dad. “That sounds like a job for a sorry sandwich.” “A what?”',
  '“Top bread is a kind word,” says Dad. “The middle is the real sorry. Bottom bread is a kind thing to do.”',
  '“Can there be pickles?” asks {name}. Dad thinks about it. “Pickles are optional. But the sorry is not.”',
  '“The kind thing could be a real sandwich!” says {name}. Teo only eats triangles, so they cut four.',
  'Dad gets down on all fours. “Beep beep! The Sandwich Express is leaving the kitchen! All aboard!” Off they go.',
  'Teo is on the park bench, holding the wheel. “You’re my best friend,” says {name}. “I’m sorry I grabbed.”',
  '“I’m sorry I grabbed too,” says Teo. He holds out the wheel. {name} holds out the truck. Click!',
  'Then they invent a game: the red truck delivers triangle sandwiches all around the sandpit. Beep beep!',
  'Dad gets a delivery: one triangle, extra sand. “Mm. Crunchy,” says Dad. “Ten out of ten. Needs pickles.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At the sandpit in Cobbler Park, {name} and Teo are best friends, and best friends both want the same red truck: the good one, with the wobbly front wheel.',
  'Tug! “Mine!” “No, it’s MINE!” Tug, tug, POP! The wobbly wheel flies off and lands in the sand. Teo has the wheel. {name} has the truck. Nobody is happy at all.',
  'In the kitchen, “Teo grabbed the truck,” says {name}. Dad waits. He is good at waiting. “Well,” says {name}, more quietly, “I grabbed too.”',
  'Dad puts down the bread knife. “Hmm,” says Dad. “That sounds like a job for a sorry sandwich.” {name} frowns. “Dad. That’s not a real thing.” “It is now,” says Dad.',
  '“Top bread is a kind word,” says Dad, holding up a slice. “The middle is the real sorry. And the bottom bread is a kind thing to do. Then it all sticks together.”',
  '“Can there be pickles?” asks {name}. Dad thinks about it very seriously. “Pickles are optional,” he says. “But the sorry is not optional. The sorry is the cheese.”',
  '“The kind thing could be a real sandwich!” says {name}. “For Teo!” Teo only eats sandwiches cut into triangles, so they cut it into four perfect triangles.',
  'Then Dad gets down on all fours. “Beep beep! The Sandwich Express is leaving the kitchen! Mind the cat!” {name} climbs on with the lunchbox, and off they go.',
  'Teo is sitting on the park bench, holding the wobbly wheel. {name} takes a big breath. “You’re my best friend, Teo,” says {name}. “I’m sorry I grabbed.”',
  '“I’m sorry I grabbed too,” says Teo, and he holds out the wheel. {name} holds out the truck. They push the wheel back on together. Click! Still wobbly. Still the best.',
  'Then they invent a brand-new game: Sandwich Delivery. The red truck carries triangles all around the sandpit, to the slide, to the bench, and to one very interested pigeon.',
  'Dad gets the last delivery: one triangle, with a bit of extra sand. Dad takes a pretend bite. “Mm. Crunchy,” says Dad. “Best sorry sandwich ever. Ten out of ten. Needs pickles.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At the sandpit in Cobbler Park, {name} and Teo are best friends. And best friends, it turns out, both want the very same red truck: the good one, with the wobbly front wheel that goes clicketty-clack.',
  'Tug! “Mine!” “No, it’s MINE!” Tug, tug, tug, POP! The wobbly wheel flies off and lands in the sand. Now Teo has the wheel and {name} has the truck. Nobody is happy at all. Not even a bit.',
  'In the kitchen, “Teo grabbed the truck,” says {name}. Dad waits. Dad is very good at waiting. “Well,” says {name}, much more quietly, looking at the floor, “I grabbed too. First.”',
  'Dad puts down the bread knife. “Hmm,” says Dad. “That sounds like a job for a sorry sandwich.” {name} frowns. “Dad. That’s not a real thing.” Dad smiles. “It is now. Wash your hands.”',
  '“Top bread is a kind word,” says Dad, holding up a slice. “The middle is the real sorry. And the bottom bread is a kind thing to do. Squish them together, and it all sticks. That’s the trick.”',
  '“Can there be pickles?” asks {name}. Dad thinks about this very seriously, stroking his chin. “Pickles are optional,” he says at last. “But the sorry is not optional. The sorry is the cheese.”',
  '“The kind thing could be a real sandwich!” says {name}. “For Teo! A real one!” Teo will only eat sandwiches cut into triangles, everyone knows that, so they cut it into four perfect triangles.',
  'Then Dad gets down on all fours on the kitchen floor. “Beep beep! The Sandwich Express is leaving the kitchen! Mind the cat!” {name} climbs aboard with the lunchbox, and off they go to the park.',
  'Teo is sitting all alone on the park bench, holding the wobbly wheel in both hands. {name} takes a big breath. “You’re my best friend, Teo,” says {name}. “I’m sorry I grabbed. Here. Triangles.”',
  '“I’m sorry I grabbed too,” says Teo, and he holds out the wheel. {name} holds out the truck. They push the wheel back on together, carefully. Click! Still wobbly. Still the very best truck.',
  'Then they invent a brand-new game called Sandwich Delivery. The red truck carries triangles all around the sandpit: to the slide, to the bench, to Teo’s mum, and to one very interested pigeon.',
  'Dad gets the very last delivery: one triangle, with a bit of extra sand on top. Dad takes a big pretend bite. “Mm. Crunchy,” says Dad. “Best sorry sandwich ever made. Ten out of ten. Needs pickles.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At the sandpit in Cobbler Park, {name} and Teo are best friends. And best friends, it turns out, both want the very same red truck: the good one, the fast one, with the wobbly front wheel that goes clicketty-clack over the bumps.',
  'Tug! “Mine!” “No, it’s MINE!” Tug, tug, tug, POP! The wobbly wheel flies off in a little arc and lands in the sand. Now Teo has the wheel and {name} has the truck. Nobody is happy at all. Not even a tiny bit.',
  'In the kitchen, “Teo grabbed the truck,” says {name}. Dad waits, buttering. Dad is very good at waiting. “Well,” says {name}, much more quietly, looking hard at the floor tiles, “I grabbed too. First. A bit.”',
  'Dad puts down the bread knife. “Hmm,” says Dad. “That sounds like a job for a sorry sandwich.” {name} frowns. “Dad. That’s not a real thing. You just made that up.” Dad smiles. “It is a real thing now. Wash your hands.”',
  '“Top bread is a kind word,” says Dad, holding up a slice like a teacher. “The middle is the real sorry. And the bottom bread is a kind thing to do. Squish them all together, and it sticks. That’s the trick of it.”',
  '“Can there be pickles?” asks {name}. Dad thinks about this very seriously, stroking his chin as if he has a beard. “Pickles are optional,” he says at last. “But the sorry is not optional. The sorry is the cheese.”',
  '“The kind thing could be a real sandwich!” says {name}. “For Teo! A real, eating one!” Teo will only eat sandwiches cut into triangles, everyone at the park knows that, so they cut it very carefully into four perfect triangles.',
  'Then Dad gets down on all fours on the kitchen floor. “Beep beep! The Sandwich Express is now leaving the kitchen! Mind the cat! Mind the cat!” {name} climbs aboard with the lunchbox, and off they rumble to the park.',
  'Teo is sitting all alone on the park bench, holding the wobbly wheel in both hands. {name} climbs down and takes a big breath. “You’re my best friend, Teo,” says {name}. “I’m sorry I grabbed. And here. Triangles.”',
  '“I’m sorry I grabbed too,” says Teo, and he holds out the wheel. {name} holds out the truck. They push the wheel back on together, carefully, one hand each. Click! It is still wobbly. It is still the very best truck.',
  'Then they invent a brand-new game called Sandwich Delivery. The red truck carries triangles all around the sandpit: to the top of the slide, to the bench, to Teo’s mum, and to one very interested, very hopeful pigeon.',
  'Dad gets the very last delivery: one triangle, with quite a bit of extra sand on top. Dad takes a big pretend bite and chews slowly. “Mm. Crunchy,” says Dad. “Best sorry sandwich ever made. Ten out of ten. Needs pickles.”',
];

export default {
  id: 'sorry-sandwich',
  title: 'The Sorry Sandwich',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'family-talk',
  touches: ['big-little-moments'],
  blurb:
    'A tug-of-war over the red truck pops its wobbly wheel off, and {name} and best friend Teo stomp off in opposite directions. Back home, Dad has an idea: a sorry sandwich. Pickles optional.',
  lesson: 'A real sorry has three parts: a kind word, the sorry itself, and a kind thing to do.',
  artStyle:
    'Lively, everyday picture-book art in colored pencil and soft gouache, with the warm, slightly messy realness of a real family kitchen: crumbs on the counter, a cat on the windowsill, a lunchbox with stickers. Cobbler Park has a big sandpit, a twisty slide, a green bench and one very interested grey pigeon. The red toy truck has a wobbly front wheel drawn a little crooked on every page. Dad is a tall, gentle dad with rolled-up sleeves and a tea towel over one shoulder who is happy to be a delivery van on all fours. Teo is the child’s best friend, with a stripy T-shirt and a big gap-toothed grin once he is smiling again. Sandwiches are always cut in four neat triangles. Sunny park greens, tomato red, bread gold and kitchen blue. Funny, warm and true to life.',
  scenes: [
    'The sandpit in Cobbler Park: the child and Teo both reaching for a red truck with a wobbly wheel.',
    'A tug-of-war, the wheel popping off in an arc; Teo with the wheel, the child with the truck.',
    'The child home in a cozy kitchen, cross; Dad buttering bread, waiting.',
    'Dad holding up the bread knife with a big idea; the child frowning, unconvinced.',
    'Dad explaining with two slices of bread like a teacher, a tiny diagram of the sorry sandwich.',
    'Dad stroking his chin over a jar of pickles; the child giggling.',
    'The two of them cutting a sandwich into four perfect triangles.',
    'Dad on all fours as the Sandwich Express, the child riding with a lunchbox, the cat jumping aside.',
    'Teo alone on the park bench holding the wheel; the child offering the triangle sandwich.',
    'The two friends clicking the wobbly wheel back onto the truck together.',
    'The Sandwich Delivery game: the truck carrying triangles to the slide, the bench and a hopeful pigeon.',
    'Dad taking a pretend bite of a sandy triangle, giving ten out of ten, the friends laughing.',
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
      ask: 'How should cross {name} come home: stomping like a dinosaur, or flopping like a pancake?',
      options: [
        {
          icon: '🦖',
          label: 'Stomp like a dino',
          line: 'STOMP, STOMP, STOMP! {name} comes home like a very cross dinosaur.',
        },
        {
          icon: '🥞',
          label: 'Flop like a pancake',
          line: 'FLOP! {name} comes home and lies on the floor like a very cross pancake.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should be inside Teo’s triangle sandwich, {name}: cheese, or strawberry jam?',
      options: [
        {
          icon: '🧀',
          label: 'Cheese',
          line: '{name} packs four cheese triangles into the lunchbox.',
        },
        {
          icon: '🍓',
          label: 'Strawberry jam',
          line: '{name} packs four jam triangles into the lunchbox.',
        },
      ],
    },
  ],
} satisfies StarterStory;
