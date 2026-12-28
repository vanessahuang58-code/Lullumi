import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Baa! Hello, {name}!',
  'Rule one: acorns. Yum!',
  'Rule two: wool for all!',
  'Rule three: NEVER the coat!',
  'Up the oak. Uh-oh.',
  'Shake, shake! Munch!',
  'Munch, munch… holes!',
  '“My coat!” Brrr.',
  '{name} asks, “Wool for Ozias?”',
  'Knit, knit, knit!',
  'New coat! “Hmph.” Smile.',
  'Chewsley… NO! Thank you!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Meet the Fleecewells, {name}! They’re a family of sheep. They like to sing together. Baa! They have some rules.',
  'Rule one: They LOVE acorns. Old Ozias takes care of them. He’s a little grumpy. But he keeps acorn cookies in his coat for them.',
  'Rule two: They give their wool to everyone. The hens get scarves. The snakes get very long socks! So everyone is warm.',
  'Rule three: They must NEVER go near his coat! It smells like acorn cookies. They’ll want to eat it! Chomperly is the hungriest one.',
  'One day, Ozias goes to get them some acorns. But the acorns are way up in a tree. So he puts his coat on the grass, and he climbs up.',
  'He shakes the tree. Acorns fall down on his coat! Here come the sheep. Munch, munch! Oh no! Rule three!',
  'They eat the acorns. They eat the cookies. Then they eat the coat too! Chomperly even eats a button. Now it’s full of holes.',
  '“You give your wool to everyone else,” says Ozias. “But you ate MY coat! And I’m the one who feeds you.” Now he’s so cold. Brrr!',
  '“Did you ever give Ozias any wool?” asks {name}. The sheep look at each other. Nobody did. Not even once! They feel bad.',
  'So every sheep gives some wool. The hens knit it, and the snakes hold the string. Click, click! They’re all making him a new coat!',
  'The new coat is lumpy. One arm is too long. “It’s so silly!” says Ozias. But he smiles, and he never takes it off.',
  'Here’s a new rule. Say thank you to the one who takes care of you! And Chomperly, NO! Put down that button!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is everything you need to know about the Fleecewell sheep of Tuftmoor Valley, {name}. First, they baa in perfect four-part harmony.',
  'Rule one: they LOVE acorns. Their shepherd, grumpy old Ozias, says they are spoiled. But he keeps acorn biscuits in every pocket.',
  'Rule two: every spring, they give their wool to everybody. Scarves for the hens. Long, long socks for the snakes. Everyone is cozy.',
  'Rule three: they must NEVER, EVER go near Ozias’s coat. It has ninety-nine pockets, and it smells like acorn biscuits. Especially not Chomperly.',
  'One autumn day, the only acorns left are at the top of the old oak. Ozias grumbles, takes off his coat, spreads it out, and climbs.',
  'He shakes the branches. Acorns rain down onto the coat. Pitter, patter! And the Fleecewells come running. Oh dear. Rule three.',
  'Munch, munch. The sheep eat the acorns, then the biscuits, then the pockets. Chomperly eats a button. When Ozias climbs down, it’s all holes.',
  '“You give wool to every hen and snake in the valley,” says Ozias, “and you eat the coat of the one who feeds you!” Brrr.',
  '{name} looks at the sheep, then at Ozias. “Has anyone ever given Ozias any wool?” The sheep look at each other. Nobody has. Not once.',
  'So every sheep gives a fluffy tuft. The hens knit. The snakes hold the yarn. Click, clack! Everyone helps make a brand-new coat.',
  'The new coat is lumpy, with one long sleeve and a hundred pockets. “Ridiculous,” says Ozias. But he fills every pocket with biscuits, and he smiles.',
  'New rule four: always say thank you to the one who looks after you. And rule three still counts. Chomperly, NO. Put down that button.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is everything you need to know about the Fleecewell sheep of Tuftmoor Valley, {name}. First of all, they are very woolly. Second, they baa in perfect four-part harmony, even when they sneeze.',
  'Rule one: the Fleecewells LOVE acorns. Their shepherd, grumpy old Ozias Marchbank, a long-armed orangutan, says they are spoiled rotten. But he keeps acorn biscuits in every pocket, just in case.',
  'Rule two: every spring, the Fleecewells give their wool away to everybody. Scarves for the hens. Mittens for the moles. Long, long socks for the snakes. The whole valley is cozy.',
  'Rule three, the big one: they must NEVER, EVER go near Ozias’s coat. It has ninety-nine pockets, it smells like acorn biscuits, and it is the only coat he has. Especially not Chomperly the lamb, who chews everything.',
  'One autumn day, the only acorns left are right at the top of the old oak on Nutwhistle Hill. Ozias grumbles. He takes off his coat, spreads it under the tree to catch the acorns, and climbs.',
  'He shakes the branches. Acorns rain down onto the coat. Pitter, patter, plonk! And the Fleecewells come running, in harmony. Baaa! Oh dear. Remember rule three?',
  'Munch, munch, munch. The sheep eat the acorns, then the biscuits, then the pockets. Chomperly eats a button, and then another. When Ozias climbs down, his coat is nothing but holes.',
  '“You give wool to every hen and snake in the valley,” says Ozias, shivering, “and you eat the coat of the very one who feeds you!” The sheep stop chewing. Brrr.',
  '{name} looks at the sheep, then at the shivering shepherd. “Has anyone ever given Ozias any wool?” The sheep look at each other. Nobody has. Not once, in all these years.',
  'So every Fleecewell gives a fluffy tuft. The hens knit, because they know how. The snakes hold the yarn, because they are long. Click, clack, click! Everyone helps make a brand-new coat.',
  'The new coat is very lumpy, with one long sleeve and exactly one hundred pockets. “Ridiculous,” grumbles Ozias. But he fills every pocket with acorn biscuits, and he does not take it off.',
  'So here is rule four: always say thank you to the one who looks after you, and look after them too. And rule three still counts. Chomperly, NO. Put down that button.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is everything you need to know about the Fleecewell sheep of Tuftmoor Valley, {name}. First of all, they are extremely woolly. Second, they baa in perfect four-part harmony, even when they sneeze, which is often.',
  'Rule one: the Fleecewells LOVE acorns. Crunchy, nutty, glorious acorns. Their shepherd, grumpy old Ozias Marchbank, a long-armed orangutan, says they are spoiled rotten. But he keeps acorn biscuits in every pocket, just in case.',
  'Rule two: every spring, the Fleecewells give their wool away to absolutely everybody. Scarves for the hens. Mittens for the moles. Long, long, very long socks for the snakes. The whole valley is cozy as toast.',
  'Rule three, the big one: they must NEVER, EVER go near Ozias’s coat. It has ninety-nine pockets, it smells like acorn biscuits, and it is the only coat he has. Especially not Chomperly the lamb, who chews absolutely everything.',
  'One autumn day, the only acorns left in the whole valley are right at the top of the old oak on Nutwhistle Hill. Ozias grumbles. He takes off his coat, spreads it under the tree to catch the acorns, and climbs.',
  'He shakes the branches, hard. Acorns rain down onto the coat. Pitter, patter, plonk! And the Fleecewells come running, all together, in perfect harmony. Baaaaa! Oh dear. Do you remember rule three?',
  'Munch, munch, munch. The sheep eat the acorns, then the biscuits, then the pockets that held the biscuits. Chomperly eats a button, then another, then a sleeve. When Ozias climbs down, his coat is nothing but holes.',
  '“You give your wool to every hen and snake in the valley,” says Ozias, shivering in the wind, “and you eat the coat of the very one who feeds you!” The sheep stop chewing. The wind blows. Brrr.',
  '{name} looks at the sheep, then at the shivering shepherd. “Has anyone ever given Ozias any wool?” The sheep look at each other, very slowly. Nobody has. Not once, in all these years.',
  'So every single Fleecewell gives a fluffy tuft. The hens knit, because they know how. The snakes hold the yarn, because they are very long. Click, clack, click! Everyone in the valley helps make a brand-new coat.',
  'The new coat is very lumpy, with one long sleeve and exactly one hundred pockets. “Ridiculous,” grumbles Ozias. “Utterly ridiculous.” But he fills every pocket with acorn biscuits, and he does not take it off, not even in bed.',
  'So here is rule four: always say thank you to the one who looks after you, and look after them right back. And rule three still counts, of course. Chomperly, NO. Put down that button.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is everything you need to know about the Fleecewell sheep of Tuftmoor Valley, {name}. First of all, they are extremely woolly, like clouds with legs. Second, they baa in perfect four-part harmony, even when they sneeze, which is often.',
  'Rule one: the Fleecewells LOVE acorns. Crunchy, nutty, glorious acorns. Their shepherd, grumpy old Ozias Marchbank, a long-armed orangutan with a beard like a bird’s nest, says they are spoiled rotten. But he keeps acorn biscuits in every pocket, just in case.',
  'Rule two: every spring, the Fleecewells give their wool away to absolutely everybody. Scarves for the hens. Mittens for the moles. Long, long, very, very long socks for the snakes. The whole valley is as cozy as hot buttered toast.',
  'Rule three, the big one: they must NEVER, EVER go near Ozias’s coat. It has ninety-nine pockets, it smells deliciously of acorn biscuits, and it is the only coat he has. Especially not Chomperly the lamb, who chews absolutely everything, including fences.',
  'One autumn day, the only acorns left in the whole valley are right at the top of the old oak on Nutwhistle Hill. Ozias grumbles about spoiled sheep. He takes off his coat, spreads it under the tree to catch the acorns, and climbs.',
  'He shakes the branches, hard. Acorns rain down onto the coat. Pitter, patter, plonk! And the Fleecewells come running, all together, in perfect four-part harmony. Baaaaa! Oh dear, oh dear. Do you remember rule three?',
  'Munch, munch, munch. The sheep eat the acorns, then the biscuits, then the pockets that held the biscuits. Chomperly eats a button, then another, then most of a sleeve. When Ozias finally climbs down, his coat is nothing but holes.',
  '“You give your wool to every hen and snake in the valley,” says Ozias, shivering in the autumn wind, “and you eat the coat of the very one who feeds you!” The sheep stop chewing. The wind blows. Brrr.',
  '{name} looks at the sheep, then at the shivering shepherd, and asks a very good question. “Has anyone ever given Ozias any wool?” The sheep look at each other, very slowly. Nobody has. Not once, in all these years.',
  'So every single Fleecewell gives a fluffy tuft. The hens knit, because they know how. The snakes hold the yarn, because they are very long. Click, clack, click! Everyone in the whole valley helps to make a brand-new coat.',
  'The new coat is very lumpy, with one long sleeve and exactly one hundred pockets. “Ridiculous,” grumbles Ozias. “Utterly ridiculous.” But he fills every single pocket with acorn biscuits, and he does not take it off, not even in the bath.',
  'So here is rule four: always say thank you to the one who looks after you, and look after them right back. And rule three still counts, of course, forever and ever. Chomperly, NO. Put down that button. Thank you.',
];

export default {
  id: 'never-let-the-fleecewells-near-the-coat',
  title: 'Never Let the Fleecewells Near the Coat (Chomperly, NO)',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'silly-rules',
  touches: ['grumpy-heart', 'silly-food', 'kind-heroes'],
  source: { tale: 'The Shepherd and the Sheep', origin: 'Aesop’s Fables (Townsend no. 272)' },
  blurb:
    'The Fleecewell sheep give their wool to every hen and snake in the valley. They love acorns. And they must NEVER go near grumpy Ozias’s biscuit-scented coat. Guess what happens. {name} asks the question that fixes it.',
  lesson: 'Be thankful to the ones who look after you, and look after them too.',
  artStyle:
    'Soft, chunky needle-felt and textured clay look, photographed in warm autumn light, in oatmeal creams, acorn browns, moss greens and pumpkin orange, with real-looking knitted textures. Tuftmoor Valley is a rolling patchwork of fields with an enormous old oak on Nutwhistle Hill. The Fleecewell sheep are round, cream, cloud-like sheep with black faces and little black legs, always shown singing together with open mouths. Chomperly is the smallest lamb, with one tuft standing up on top and a button usually in his mouth. Ozias Marchbank is a gangly, long-armed old orange orangutan with a grey beard like a bird’s nest and droopy, grumpy eyes; his first coat is a long mustard-yellow patchwork coat with ninety-nine pockets, and his new coat is a lumpy cream knitted coat with one sleeve longer than the other and a hundred mismatched pockets. Hens in scarves and snakes in very long striped socks appear around the valley.',
  scenes: [
    'Tuftmoor Valley: the Fleecewell flock singing in four-part harmony, one sneezing; the child waving.',
    'RULE ONE: sheep crunching acorns blissfully; grumpy Ozias the orangutan scowling while secretly handing out acorn biscuits from a pocket.',
    'RULE TWO: spring shearing; hens in scarves, moles in mittens, and snakes wearing very long striped socks from head to tail.',
    'RULE THREE: Ozias’s mustard patchwork coat with ninety-nine pockets shown like a museum piece, a big NEVER sign; Chomperly the lamb staring at it hungrily.',
    'Autumn: Ozias spreading his coat under the huge oak on Nutwhistle Hill and climbing up, grumbling.',
    'Ozias shaking the branches; acorns raining onto the coat; the whole flock galloping toward it, mouths open mid-song.',
    'The flock munching acorns, biscuits and pockets; Chomperly with a button in his mouth; Ozias climbing down to a coat full of holes.',
    'Ozias shivering in the wind, holding up the holey coat, scolding; the sheep frozen mid-chew.',
    'The child looking from the sheep to Ozias and asking; the sheep slowly looking at each other.',
    'Every sheep giving a tuft of wool; hens knitting at top speed; snakes holding yarn like long clotheslines.',
    'Ozias in the lumpy new coat with one long sleeve and a hundred pockets, grumbling and smiling at once, filling pockets with biscuits.',
    'RULE FOUR written big; the flock singing thank you to Ozias; Chomperly reaching for a button; Ozias pointing: NO.',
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
      ask: 'Ozias is spreading his coat under the oak! What should {name} do: shout “Rule three!” or cover the coat with leaves?',
      options: [
        {
          icon: '📣',
          label: 'Shout “Rule three!”',
          line: '“Rule three!” shouts {name}. But it is too late.',
        },
        {
          icon: '🍂',
          label: 'Hide it with leaves',
          line: '{name} piles on leaves. But it is too late.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} knit into the new coat: a pocket shaped like an acorn, or a heart on the back?',
      options: [
        {
          icon: '🌰',
          label: 'An acorn pocket',
          line: '{name} knits a pocket shaped like an acorn.',
        },
        { icon: '❤️', label: 'A heart on the back', line: '{name} knits a heart on the back.' },
      ],
    },
  ],
} satisfies StarterStory;
