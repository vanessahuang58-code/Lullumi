import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Pink flowers! Tet!',
  'A square cake story.',
  'Leaves, rice, fold!',
  'Oops! Round!',
  'Round again!',
  'Roll, roll, roll!',
  'Oh, Linh.',
  '{name} sees Grandma’s cake.',
  'Square and round!',
  'Bubble all night.',
  'Happy New Year!',
  'Lumi’s cake? A star!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s almost Tet! That’s New Year in Vietnam. {name} and Lumi are at Linh’s house.',
  'Grandpa tells a story. Long ago, a prince made a square rice cake for the king. So now families make square cakes for Tet.',
  'They put rice and beans on big green leaves. Then they fold the leaves up to make a square.',
  'Linh ties her cake with string. But when she lets go… oops! Her cake is round!',
  'She tries again. It’s even more round! Lumi tries to help and gets all tangled up in the string.',
  'The round cake rolls off the table. It rolls under the tree and out the door!',
  '“All the other cakes are square,” says Linh sadly. “Mine won’t be square.”',
  '{name} looks at Grandma. Grandma is making a long, round cake. And she’s doing it on purpose!',
  '“Where I grew up, we make them round!” says Grandma. “Square cakes and round cakes are both good for Tet!”',
  'They cook the cakes in a big pot, all night long. Everyone stays up and tells stories.',
  'In the morning, it’s Tet! “Chuc mung nam moi!” That means “Happy New Year!”',
  'Then Lumi opens the cake that Lumi made. It isn’t square, and it isn’t round. It’s a star!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s almost Tet, the Lunar New Year in Vietnam! Linh’s home is full of pink peach blossoms and a little orange kumquat tree.',
  'Grandpa tells a story. Long ago, a prince made a square rice cake to stand for the Earth, and the king loved it.',
  'So the family makes the square cakes. They lay out big green leaves, then sticky rice, yellow beans and more rice, and fold it up.',
  'Linh ties hers with bamboo string. But when she lets go… oops! Her cake comes out round!',
  'She tries again. It’s even rounder! Lumi grabs the string to help and gets all tangled up.',
  'The round cake rolls off the table, under the kumquat tree and right out the door!',
  '“Everyone else’s cake is square,” says Linh sadly. “Mine just won’t be square.”',
  'Then {name} notices something. Grandma is rolling her cake into a long, round log, on purpose!',
  '“In the south, where I grew up, we make them long and round,” Grandma laughs. “Both kinds are Tet cakes!”',
  'All night, the cakes bubble in a big pot over the fire. Everyone stays up, telling stories and keeping watch.',
  'In the morning it’s Tet! “Chuc mung nam moi!” everyone says. That means “Happy New Year!” The children get red envelopes.',
  'Then Lumi unwraps a cake that Lumi made. It isn’t square or round. It’s a lumpy star! Happy Tet, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s almost Tet, the Lunar New Year in Vietnam! Linh’s home in Hanoi is full of pink peach blossoms, and a little kumquat tree covered in orange fruit stands by the door for good luck.',
  'Grandpa tells an old story. Long ago, a poor prince made a square cake of sticky rice to stand for the Earth. The king loved it so much that the prince became the next king.',
  'So the whole family sits on the floor to make square cakes, called banh chung. They lay out big green leaves, then sticky rice, yellow mung beans, a little meat and more rice on top.',
  'Linh folds up the leaves and ties them with bamboo string, just like Grandpa. But when she lets go… oops! Her cake puffs out and comes out round!',
  'She tries again, folding very carefully. It’s even rounder! Lumi grabs the end of the string to help and gets wrapped round and round, like a present.',
  'Then Linh’s round cake rolls off the mat, under the kumquat tree, past the cat and right out the front door. Bump, bump, bump, down the steps!',
  '“Everybody else’s cake is square,” says Linh, with a wobbly lip. “Mine just won’t be square, and it’s supposed to be like the Earth.”',
  'Then {name} notices something small. Over in the corner, Grandma is rolling her cake into a long, round log, on purpose, and tying it with string!',
  '“Where I grew up, in the south of Vietnam, we make our Tet cakes long and round,” laughs Grandma. “We call them banh tet. Square or round, they are both New Year cakes!”',
  'All night long, the cakes bubble in a giant pot over the fire. Everyone stays up late together, telling stories and taking turns keeping watch.',
  'In the morning, it’s Tet! “Chuc mung nam moi!” everyone says, which means “Happy New Year!” The children get red envelopes, and Grandpa slices the cakes with a piece of bamboo string.',
  'Then Lumi unwraps one more cake, the one Lumi made all alone. It isn’t square, and it isn’t round. It’s a lumpy green star! “That one’s for the sky,” laughs Linh. Happy Tet, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s almost Tet, the Lunar New Year in Vietnam, and Linh’s home in Hanoi is getting ready. There are branches of pink peach blossoms in every vase, and a little kumquat tree covered in shiny orange fruit stands by the door for a sweet, lucky year.',
  'Grandpa tells an old, old story. Long ago, a king asked his sons to bring him the best food in the land. One poor prince made a square cake of sticky rice to stand for the Earth. The king loved it so much that the prince became the next king.',
  'So the whole family sits on a mat on the floor to make square cakes, called banh chung. They lay out big, shiny green leaves, then sticky rice, yellow mung beans, a little meat and more rice on top. It smells green and fresh.',
  'Linh folds the leaves up around the rice and ties them tight with bamboo string, just the way Grandpa does. But when she lets go… oops! Her cake puffs out at the sides and comes out round!',
  'She tries again, folding very, very carefully, with her tongue poking out. It’s even rounder! Lumi grabs the end of the bamboo string to help and gets wrapped round and round, like a birthday present.',
  'Then Linh’s round cake rolls right off the mat. It rolls under the kumquat tree, past the sleeping cat and out the front door. Bump, bump, bump, down the steps it goes!',
  '“Everybody else’s cake is square,” says Linh, with a wobbly lip, as {name} carries it back. “Mine just won’t be square. And it’s supposed to be square, like the Earth.”',
  'Then {name} notices something small. Over in the corner, Grandma, who came to visit from far away, is rolling her own cake into a long, round log, on purpose, and tying it up with string!',
  '“In the south of Vietnam, where I grew up, we make our Tet cakes long and round,” laughs Grandma. “We call them banh tet. Square or round, they are both New Year cakes, and they taste just as good!”',
  'All night long, the cakes bubble in a giant pot over the fire in the yard. Everyone stays up late together, wrapped in blankets, telling stories and taking turns to keep watch and add water.',
  'In the morning, it’s Tet! “Chuc mung nam moi!” everyone says, which means “Happy New Year!” The children get red envelopes for luck, and Grandpa slices the cakes neatly with a piece of bamboo string.',
  'Then Lumi proudly unwraps one more cake, the one Lumi made all alone. It isn’t square, and it isn’t round. It’s a lumpy green star! “That one must be for the sky,” laughs Linh. Happy Tet, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s almost Tet, the Lunar New Year in Vietnam, and Linh’s home in Hanoi is getting ready. There are branches of pink peach blossoms in every vase, the house has been cleaned from top to bottom, and a little kumquat tree covered in shiny orange fruit stands by the door for a sweet, lucky year.',
  'Grandpa tells an old, old story. Long ago, a king asked his sons to bring him the best food in all the land. The rich princes brought rare treats from far away, but the poorest prince made a square cake of sticky rice to stand for the Earth. The king loved it so much that the prince became the next king.',
  'So the whole family sits on a mat on the floor to make square cakes, called banh chung. They lay out big, shiny green leaves, then a layer of sticky rice, yellow mung beans, a little meat, and more rice on top. The whole room smells green and fresh, like a garden after rain.',
  'Linh folds the leaves up around the rice and ties them tight with thin bamboo string, just the way Grandpa does. She holds her breath and lets go… oops! Her cake puffs out at the sides and comes out round as a ball!',
  'She tries again, folding very, very carefully, with her tongue poking out of the corner of her mouth. It’s even rounder! Lumi grabs the end of the bamboo string to help and gets wrapped round and round and round, like a birthday present with a tail.',
  'Then Linh’s round cake rolls right off the mat. It rolls under the kumquat tree, past the sleeping cat, along the hall and out the front door. Bump, bump, bump, down the steps it goes, with {name} running after it!',
  '“Everybody else’s cake is square,” says Linh, with a wobbly lip, as {name} carries it back inside. “Mine just won’t be square. And it’s supposed to be square, like the Earth in Grandpa’s story.”',
  'Then {name} notices something small. Over in the corner, Grandma, who came all the way from the south to visit, is rolling her own cake into a long, round log, on purpose, and tying it up with string!',
  '“In the south of Vietnam, where I grew up, we make our Tet cakes long and round,” laughs Grandma. “We call them banh tet. Square or round, they are both New Year cakes, wrapped with the same love, and they taste just as good!”',
  'All night long, the cakes bubble in a giant pot over the fire in the yard, for ten whole hours. Everyone stays up late together, wrapped in blankets, telling stories, roasting sweet potatoes in the embers and taking turns to keep watch and add water.',
  'In the morning, it’s Tet! “Chuc mung nam moi!” everyone says, which means “Happy New Year!” The children wish the grown-ups good health and get red envelopes for luck, and Grandpa slices the cakes neatly, using a piece of bamboo string instead of a knife.',
  'Then Lumi proudly unwraps one more cake, the one Lumi made all alone while nobody was looking. It isn’t square, and it isn’t round. It’s a lumpy green star! “That one must be for the sky,” laughs Linh, and everyone shares it. Happy Tet, {name}!',
];

export default {
  id: 'square-cake-that-kept-going-round',
  title: 'The Square Cake That Kept Going Round',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'For Tet, Vietnamese New Year, Linh’s family makes square rice cakes wrapped in green leaves. But no matter how hard Linh tries, hers keeps coming out round, and rolling away!',
  lesson:
    'There is more than one right way to do something; different families have different ways, and all of them are made with love.',
  artStyle:
    'Warm, lively Vietnamese-inspired picture-book art with soft gouache textures: a Hanoi family home at Lunar New Year with pink peach blossoms and a kumquat tree heavy with orange fruit, a family on a floor mat wrapping sticky-rice cakes in big shiny green leaves tied with bamboo string, a comically round cake rolling down front steps, a little fox tangled in string like a present, a giant cooking pot bubbling over a yard fire at night with the family in blankets, red envelopes on New Year morning. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Linh’s home with peach blossoms and a kumquat tree.',
    'Grandpa telling the story of the prince and the square cake.',
    'The family wrapping cakes in big green leaves on a mat.',
    'Linh’s cake puffing out round.',
    'Lumi wrapped in bamboo string like a present.',
    'The round cake rolling down the front steps.',
    'Linh with a wobbly lip, holding her round cake.',
    'Grandma rolling a long, round cake on purpose.',
    'Square cakes and round cakes side by side.',
    'The giant pot bubbling over the fire at night; the family in blankets.',
    'New Year morning; red envelopes; slicing cake with string.',
    'Lumi’s lumpy star-shaped cake; everyone laughing.',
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
      ask: 'How should {name} help get ready to make the cakes: wash the big green leaves, or scoop the sticky rice?',
      options: [
        {
          icon: '🍃',
          label: 'Wash the leaves',
          line: '{name} washes the big green leaves until they shine. Now they’re ready!',
        },
        {
          icon: '🍚',
          label: 'Scoop the rice',
          line: '{name} scoops sticky rice into a big bowl. Now they’re ready!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} cheer Linh up: give her a big hug, or do a silly rolling-cake dance?',
      options: [
        {
          icon: '🤗',
          label: 'A big hug',
          line: '{name} gives Linh a big, warm hug. She sniffs and smiles a little.',
        },
        {
          icon: '💃',
          label: 'A rolling-cake dance',
          line: '{name} rolls and wobbles like a runaway cake. Linh giggles a little.',
        },
      ],
    },
  ],
} satisfies StarterStory;
