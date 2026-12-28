import type { PageTexts, StarterStory } from './types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'At the edge of town grows a tree so tall that its top disappears into the clouds. Nobody has ever climbed to the very top. “Let’s do it!” says {name}. So {name}, Lumi the fox and Dream the bunny start to climb.',
  'On the first big branch, a squirrel family runs a tiny bakery. It smells of warm acorn muffins. “Going to the top?” asks Grandma Squirrel. “Take a muffin. It’s a long way up!”',
  'Higher up, the tree is like a busy town. Birds of every color peek out of little round doors. A woodpecker drums a welcome song, and a hummingbird zips by with the mail.',
  'Higher still, the leaves grow as big as umbrellas. The friends rest in a leaf hammock and eat their muffins. Below them, the town looks like a toy town.',
  'Then they climb into the clouds. Everything is soft and white and cool. And suddenly the branches stop. The trunk is smooth and slippery. “We’re stuck,” says Dream.',
  'Everyone looks up. The top is so close! But there’s nothing to hold on to. Lumi tries jumping. Dream tries stretching. Nothing works.',
  'Then {name} notices something. Small round mushrooms grow out of the bark, one above another, curling around the trunk. “Look!” says {name}. “They’re like stairs!”',
  'So they climb the mushroom stairs, round and round the trunk, step by careful step. Up, up, up, until they pop out above the clouds.',
  'At the very top, the sky is bright and wide. They can see the whole world: hills, rivers, the sea, and even {name}’s house. One golden leaf grows at the tip. It gives them a little seed.',
  'To get down, they hold the edges of a giant leaf and float all the way down, spinning gently, like a parachute. At home, {name} plants the seed. Who knows how tall it will grow?',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'At the edge of town grows a tree so tall that its top disappears into the clouds. Nobody has ever climbed all the way to the very top. “Let’s be the first!” says {name}. So {name}, Lumi the fox and Dream the bunny start to climb.',
  'On the first big branch, a squirrel family runs a tiny bakery. The whole branch smells of warm acorn muffins. “Going to the top?” asks Grandma Squirrel, dusting off her paws. “Take a muffin each. It’s a long way up!”',
  'Higher up, the tree is like a busy little town. Birds of every color peek out of small round doors in the bark. A woodpecker drums a welcome song, and a hummingbird zips past them, delivering the mail.',
  'Higher still, the leaves grow as big as umbrellas. The friends rest in a swaying leaf hammock and eat their muffins. Far below them, the town looks like a toy town with tiny toy cars.',
  'Then they climb right up into the clouds. Everything is soft and white and cool and damp. And suddenly the branches stop. The trunk is smooth and slippery, like glass. “Oh no,” says Dream. “We’re stuck.”',
  'Everyone looks up. The top is so close they can almost touch it! But there’s nothing to hold on to. Lumi tries jumping. Dream tries stretching her ears. Nothing works at all.',
  'Then {name} notices something small. Little round mushrooms grow out of the bark, one just above another, curling around and around the trunk. “Look!” says {name}. “They’re exactly like stairs!”',
  'So they climb the mushroom stairs, round and round the trunk, one careful step at a time. Up, up, up they go, until they pop out above the clouds into the sunshine.',
  'At the very top, the sky is bright and wide. They can see the whole world: hills, rivers, the shining sea, and even {name}’s own house. One golden leaf grows at the tip, and it gives them a little seed.',
  'To get down, they hold the edges of a giant leaf and float all the way down, spinning gently like a parachute. At home, {name} plants the little seed in the garden. Who knows how tall it will grow?',
];

/** Ages 6-7 at the hardest level and ages 8-9 at the middle level share these words. */
const sixToSevenChallenging: PageTexts = [
  'At the edge of town grows a tree so tall that its top disappears right into the clouds. People say nobody has ever climbed all the way to the very top. “Then let’s be the first!” says {name}. So {name}, Lumi the fox and Dream the bunny take a deep breath and start to climb.',
  'On the first big branch, they find a squirrel family running a tiny bakery, with a striped awning and a sign made from bark. The whole branch smells of warm acorn muffins. “Going to the top?” asks Grandma Squirrel, dusting flour off her paws. “Take a muffin each. It’s a long way up!”',
  'Higher up, the tree is like a busy little town. Birds of every color peek out of small round doors in the bark and wave. A woodpecker drums a welcome song, rat-a-tat-tat, and a hummingbird zips past them with a tiny bag, delivering the mail.',
  'Higher still, the leaves grow as big as umbrellas. The friends rest in a swaying leaf hammock and munch their muffins. Far, far below them, the town looks like a toy town, with tiny toy cars and tiny toy trees.',
  'Then they climb right up into the clouds. Everything is soft and white and cool and a little bit damp. And suddenly the branches simply stop. The trunk is smooth and slippery, like glass. “Oh no,” says Dream. “We’re stuck, and we were so close.”',
  'Everyone looks up. The top is so close they can almost touch it! But there’s nothing to hold on to at all. Lumi tries jumping. Dream tries stretching her long ears. Nothing works. They sit down on the last branch, feeling a bit wobbly inside.',
  'Then {name} notices something small that everyone else has missed. Little round mushrooms grow out of the bark, one just above another, curling around and around the trunk like a ribbon. “Look!” says {name}. “They’re exactly like stairs!”',
  'So they climb the mushroom stairs, round and round the trunk, one careful step at a time, holding on tight. Up, up, up they go through the misty cloud, until, pop, they come out above the clouds into dazzling sunshine.',
  'At the very top, the sky is bright and wide and endless. They can see the whole world: rolling hills, winding rivers, the shining sea, and even {name}’s own house. One golden leaf grows at the very tip. It rustles, and drops a little seed into {name}’s hand.',
  'To get down, they hold the edges of a giant leaf and float all the way back down, spinning gently like a parachute. At home, {name} plants the little seed in the garden and waters it. Who knows? One day it might be the tallest tree in the world.',
];

export default {
  id: 'tallest-tree-in-the-world',
  title: 'The Tallest Tree in the World',
  mood: 'daytime',
  genre: 'adventure',
  blurb:
    'Nobody has ever climbed to the top of the tallest tree in the world. You, Lumi and Dream set out to be the first, past a squirrel bakery and a bird town, all the way into the clouds.',
  lesson:
    'Big goals are reached one careful step at a time, and noticing small things can show you the way.',
  artStyle:
    'Towering, vertical adventure picture-book art with rich bark and leaf textures and dramatic upward and downward perspectives: an impossibly tall tree vanishing into the clouds, a tiny squirrel bakery with a striped awning on a branch, a bird town of round doors in the bark, a woodpecker and a hummingbird mail carrier, umbrella-sized leaves, soft white clouds, a spiral of shelf mushrooms like a staircase around a smooth trunk, a sunlit view of the whole world from the top, a golden leaf, a giant leaf floating down like a parachute. Greens, warm browns and sky blues with golden light. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Adventurous and wondrous.',
  scenes: [
    'An enormous tree at the edge of town with its top lost in the clouds; the child, Lumi the orange fox and Dream the white bunny starting to climb.',
    'A tiny squirrel bakery on a branch with a striped awning; Grandma Squirrel handing out acorn muffins.',
    'A bird town in the tree: round doors in the bark, colorful birds, a drumming woodpecker and a hummingbird delivering mail.',
    'The friends resting in a hammock made of a giant leaf, the town tiny far below.',
    'The friends in the clouds where the branches stop; a smooth, slippery trunk above them.',
    'The friends looking up at the top, Lumi jumping and Dream stretching her ears.',
    'The child pointing at a spiral of little round mushrooms growing up the trunk like stairs.',
    'The friends climbing the mushroom stairs round the trunk and popping out above the clouds.',
    'The very top: a wide sunlit view of hills, rivers and sea; a golden leaf dropping a seed into the child’s hand.',
    'The friends floating down holding a giant leaf like a parachute; the child planting the seed at home.',
  ],
  text: {
    '2-3': {
      simple: [
        'A big, big tree!',
        'Yum! A muffin!',
        'Birds! Hello!',
        'Big leaves. Rest.',
        'Clouds! Stuck!',
        'Too high!',
        'Look! Steps!',
        'Up, up, up!',
        'The top! Wow!',
        'Float down, {name}!',
      ],
      harder: [
        'The friends climb a tall tree.',
        'Squirrels give them muffins.',
        'Birds live in little doors.',
        'They rest on a big leaf.',
        'In the clouds, they get stuck.',
        'The top is too high!',
        '{name} sees mushroom steps!',
        'Up, up, up the steps!',
        'They see the whole world!',
        'They float down on a leaf.',
      ],
      challenging: [
        'The friends climb the tallest tree in the world!',
        'Squirrels in a tiny bakery give them muffins.',
        'Birds wave from little doors. Rat-a-tat!',
        'They rest in a leaf hammock. The town is tiny!',
        'In the clouds, the branches stop. Stuck!',
        'The top is so close, but they can’t reach it.',
        '{name} sees little mushrooms like stairs!',
        'Round and round, up they go to the top!',
        'They see the whole world. A leaf gives a seed.',
        'They float down, and {name} plants the seed.',
      ],
    },
    '4-5': {
      simple: [
        'This is the tallest tree in the world. It goes all the way up into the clouds! {name}, Lumi and Dream want to climb to the top.',
        'On the first branch, some squirrels are baking muffins. “Have one!” they say. “It’s a long way up!”',
        'Higher up, there are little round doors in the tree. Birds live inside! They peek out and say hello.',
        'The leaves up here are giant. One is so big that they can lie down in it and rest! The town looks tiny.',
        'Now they are up in the clouds. But there are no more branches to climb on. They’re stuck!',
        'The top is so close! Lumi jumps. Dream stretches. But there is nothing to hold on to.',
        'Then {name} sees some mushrooms growing on the side of the tree, one above the other. They look just like stairs!',
        'So they step on the mushrooms, up and up, round and round the tree!',
        'They made it to the top! They can see the whole world. A gold leaf gives them a present. It’s a seed!',
        'They hold on to a giant leaf, and it floats them softly down. At home, {name} plants the seed. Now a new tall tree can grow!',
      ],
      harder: [
        'The tallest tree in the world goes into the clouds. {name}, Lumi and Dream decide to climb to the top!',
        'On the first branch, a squirrel family runs a bakery. They bake with acorns. “Take a muffin,” says Grandma Squirrel. “It’s a long way up!”',
        'Higher up, birds peek out of little round doors. A woodpecker drums hello, and a hummingbird brings the mail.',
        'The leaves get as big as umbrellas. The friends rest in a leaf hammock. The town looks like a toy town!',
        'Up in the clouds, the branches stop. There’s nothing left to climb on, and the trunk is smooth and slippery. “We’re stuck!” says Dream.',
        'The top is so close! Lumi tries jumping. Dream tries stretching. But the bark is too smooth, and there’s nothing to hold on to.',
        'Then {name} notices little round mushrooms growing up the trunk, one above another. “They’re like stairs!”',
        'So they climb the mushroom stairs, round and round, until they pop out above the clouds! They made it!',
        'At the top they can see hills, rivers, the sea, and even {name}’s house! A golden leaf gives them a seed.',
        'They float down holding a giant leaf like a parachute. At home, {name} plants the seed. How tall will it grow?',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: sixToSevenChallenging,
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: sixToSevenChallenging,
      challenging: [
        'At the edge of town grows a tree so tall that its top disappears right into the clouds. People say that nobody, not even the bravest climber, has ever reached the very top. “Then let’s be the first!” says {name}. So {name}, Lumi the fox and Dream the bunny take a deep breath, check their shoelaces, and start to climb.',
        'On the first big branch, they find a squirrel family running a tiny bakery, complete with a striped awning and a sign carved from bark. The whole branch smells of warm acorn muffins and cinnamon. “Going to the top?” asks Grandma Squirrel, dusting flour off her paws. “Take a muffin each. It’s a very long way up!”',
        'Higher up, the tree is like a bustling little town. Birds of every color imaginable peek out of small round doors in the bark and wave their wings. A woodpecker drums a welcome song, rat-a-tat-tat, and a hummingbird zips past them carrying a tiny bag, delivering the morning mail.',
        'Higher still, the leaves grow as big as beach umbrellas. The friends rest in a gently swaying leaf hammock and munch their muffins, crumbs and all. Far, far below them, the town looks like a toy town, with tiny toy cars and tiny toy trees and a pond like a puddle.',
        'Then they climb right up into the clouds. Everything is soft and white and cool and a little bit damp, like walking through a sneeze. And suddenly the branches simply stop. The trunk above is smooth and slippery, like polished glass. “Oh no,” says Dream. “We’re stuck, and we were so close.”',
        'Everyone looks up. The top is so close they can almost touch it! But there’s nothing to hold on to at all. Lumi tries jumping. Dream tries stretching her long ears as far as they go. Nothing works. They sit down on the very last branch, feeling a little bit wobbly inside.',
        'Then {name} notices something small that everyone else has missed. Little round mushrooms grow out of the bark, each one just above the last, curling around and around the trunk like a ribbon on a present. “Look!” says {name}, pointing. “They’re exactly like stairs. The tree made us a staircase!”',
        'So they climb the mushroom stairs, round and round the trunk, one careful step at a time, holding on tight and not looking down. Up, up, up they go through the misty cloud, until, pop, they come out above the clouds into dazzling, golden sunshine.',
        'At the very top, the sky is bright and wide and seems to go on forever. They can see the whole world: rolling hills, winding rivers, the shining sea, and even {name}’s own little house. One golden leaf grows at the very tip. It rustles softly, as if saying well done, and drops a little seed into {name}’s hand.',
        'To get down, they hold the edges of a giant leaf and float all the way back to the ground, spinning gently like a parachute. At home, {name} plants the little seed in the garden and gives it a drink of water. Who knows? One day, it might grow into the tallest tree in the world.',
      ],
    },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'Who should {name} say hello to on the way up: the birds in the little round doors, or the squirrel bakers?',
      options: [
        {
          icon: '🐦',
          label: 'The birds',
          line: '{name} waves to the birds, and a little bird waves a wing right back.',
        },
        {
          icon: '🐿️',
          label: 'The squirrels',
          line: '{name} waves down to the squirrel bakers, who wave back with a muffin.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} do at the very top: shout hello to the whole world, or wave to the birds below?',
      options: [
        {
          icon: '📣',
          label: 'Shout hello',
          line: '{name} shouts, “HELLO, WORLD!” Far away, a tiny echo shouts hello back.',
        },
        {
          icon: '👋',
          label: 'Wave to the birds',
          line: '{name} waves, and hundreds of birds pop out of their doors to wave back.',
        },
      ],
    },
  ],
} satisfies StarterStory;
