import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Star lights everywhere!',
  'Sticks, paper, tie!',
  'Bigger!',
  'Bigger, bigger!',
  'Biggest!',
  'Stuck in the door!',
  'Oh no!',
  '{name} sees the strings.',
  'Untie! Carry! Tie!',
  'Shine, big star!',
  'Merry Christmas!',
  'Just one more point!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi are in the Philippines. It is almost Christmas! Every window has a lantern that looks like a star.',
  'Paolo and his grandpa, Lolo, are making a star lantern. They use long sticks and bright paper. They tie on each point of the star with string.',
  '“Let’s make it a little bigger!” says Paolo. So they get longer sticks.',
  '“Let’s make it a little bigger!” he says again. Now the star is taller than Paolo!',
  '“Bigger!” says Paolo. Now the star is so big that it touches the ceiling!',
  'They want to hang it outside. But the star is too big to go out the door! It’s stuck!',
  '“Nobody will see our star if it’s stuck in here!” says Paolo sadly.',
  '{name} looks closely at the star. Each point is tied on with string. And you can untie string!',
  'So they untie the five points and carry them out one by one. Outside, they tie the star back together!',
  'They hang the big star in a tree. It shines so bright that the whole street can see it!',
  '“Maligayang Pasko!” everyone says. That means “Merry Christmas!”',
  '“Next year, let’s make a small one,” says Lolo. Paolo smiles. “Okay. Maybe just a little bigger than small!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the Philippines, Christmas starts in September! By December, every window glows with a parol, a star lantern.',
  'Paolo and his grandpa, Lolo, make a parol from bamboo sticks and bright paper. Lolo ties each of the five points with string.',
  '“Let’s make it a little bit bigger,” says Paolo. So they use longer sticks.',
  'Then a bit bigger. Now the star is taller than Paolo! Lumi glues on paper tails.',
  'Then a bit bigger still. Now it touches the ceiling! It is the biggest parol ever.',
  'They try to carry it outside. But the five points poke out, and it’s stuck in the door!',
  'The family is coming tonight for the Christmas Eve feast. “Our star can’t shine for anyone,” says Paolo.',
  'Then {name} notices something. Each point of the star is tied on with Lolo’s strings!',
  'They untie the five points, carry them out one by one, and tie them together again in the yard.',
  'They hang the big star in the mango tree. The whole street cheers! Neighbors hang their little stars around it.',
  'At midnight, everyone eats together. “Maligayang Pasko!” they say. That means “Merry Christmas!”',
  '“Next year, let’s make a small one,” says Lolo. “Small,” says Paolo. “With just one more point.” Merry Christmas, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In the Philippines, Christmas starts in September and lasts for months! By December, every window glows with a parol, a bright star lantern with five points.',
  'Paolo and his grandpa, whom he calls Lolo, are making a parol from thin bamboo sticks and colored paper. Lolo ties each of the five points on with its own string.',
  '“Let’s make it a little bit bigger,” says Paolo. Lolo smiles and finds some longer bamboo sticks.',
  'Then a little bit bigger. Now the star is taller than Paolo! Lumi helps glue long, swishy paper tails to the bottom.',
  'Then a little bit bigger still. Now it bumps the ceiling! It is the biggest parol that anyone in the house has ever seen.',
  'They lift it up to carry it outside. But the five points stick out in five directions, and the giant star gets stuck in the doorway!',
  'Tonight is Noche Buena, the big Christmas Eve feast, and the family is coming. “But our star can’t shine for anyone in here,” says Paolo sadly.',
  'Then {name} notices something small. Each point of the star is tied on with one of Lolo’s strings. “We can take it apart!” says {name}.',
  'So they untie the five points, carry them out the door one at a time, and tie the big star back together in the yard. It works!',
  'They hang the giant parol high in the mango tree, with twinkly lights inside. The whole street cheers, and the neighbors hang their own little stars around it.',
  'At midnight, everyone eats together: sweet rice cakes, ham and a big round cheese. “Maligayang Pasko!” they cheer, which means “Merry Christmas!”',
  '“Next year,” says Lolo, “let’s make a small one.” Paolo nods. “A small one,” he says. “With just one more point.” Merry Christmas, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In the Philippines, Christmas starts in September and lasts for months, which makes it one of the longest Christmas seasons in the world! By December, every house and window glows with a parol, a bright star lantern with five points.',
  'Paolo and his grandpa, whom he calls Lolo, are making a parol at the kitchen table from thin bamboo sticks and tissue paper in bright colors. Lolo ties each of the five points on with its own little string, nice and tight.',
  '“Let’s make it a little bit bigger,” says Paolo, “so it really shines.” Lolo smiles, goes to the shed and finds some longer bamboo sticks.',
  'Then a little bit bigger, and bigger. Now the star is taller than Paolo! Lumi helps glue long, swishy paper tails to the bottom, and gets a few stuck on Lumi’s nose.',
  'Then just a little bit bigger still. Now the top point bumps the ceiling! It is the biggest parol that anybody in the house, or maybe the whole town, has ever seen.',
  'They lift it up to carry it outside. But the five points stick out in five directions, and the giant star wedges itself tight in the doorway. It won’t go forward, and it won’t go back!',
  'Tonight is Noche Buena, the big Christmas Eve feast, and the whole family is coming. “But our star can’t shine for anyone stuck in here,” says Paolo, sadly.',
  'Then {name} notices something small. Each point of the star is tied on with one of Lolo’s little strings. “If we untie the strings,” says {name}, “we can take the star apart!”',
  'So they untie the five points, carefully carry them out the door one at a time, and tie the big star back together in the yard, string by string. It works!',
  'They hang the giant parol high in the mango tree, with twinkly lights glowing inside. The whole street comes out to cheer, and the neighbors hang their own little star lanterns all around it, like a family of stars.',
  'At midnight, everyone eats together: sweet rice cakes called bibingka, ham, and a big round cheese wrapped in red. “Maligayang Pasko!” everyone cheers, which means “Merry Christmas!”',
  '“Next year,” says Lolo, “let’s make a small one, for the window.” Paolo nods seriously. “A small one,” he agrees. “With just one more point.” Everyone laughs. Merry Christmas, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In the Philippines, Christmas starts in September and lasts for months, which makes it one of the longest Christmas seasons in the world! By December, every house and window glows with a parol, a bright star lantern with five points. In one city, people even build giant parols bigger than a bus, with thousands of dancing lights.',
  'Paolo and his grandpa, whom he calls Lolo, are making a parol at the kitchen table, the way Lolo learned when he was a boy. They use thin bamboo sticks and tissue paper in bright reds and golds. Lolo ties each of the five points on with its own little string, nice and tight.',
  '“Let’s make it a little bit bigger,” says Paolo, “so it really shines, like the giant ones.” Lolo chuckles, goes out to the shed and comes back with some longer bamboo sticks.',
  'Then a little bit bigger, and bigger. Now the star is taller than Paolo! Lumi helps glue long, swishy paper tails to the bottom, and somehow ends up with three of them stuck to Lumi’s nose.',
  'Then just a little bit bigger still. Now the top point bumps the ceiling fan! It is the biggest parol that anybody in the house, or maybe the whole town, has ever seen. Lolo scratches his head.',
  'They lift it up to carry it outside. But the five points stick out in five different directions, and the giant star wedges itself tight in the front doorway. It won’t go forward, and it won’t go back!',
  'Tonight is Noche Buena, the big Christmas Eve feast, and the whole family is coming, aunties and uncles and cousins and all. “But our star can’t shine for anyone if it’s stuck in here,” says Paolo, sadly.',
  'Then {name} notices something small. Each point of the star is tied on with one of Lolo’s little strings, just like at the start. “If we untie the strings,” says {name}, “we can take the star apart, and build it again outside!”',
  'So they untie the five points, carefully carry them out the door one at a time, and tie the big star back together in the yard, string by string, point by point. It works! The parol is whole again, and even straighter than before.',
  'They hang the giant parol high in the old mango tree, with twinkly lights glowing inside. The whole street comes out to cheer, and the neighbors bring their own little star lanterns to hang all around it, like a big family of stars.',
  'At midnight, everyone sits down together for the feast: sweet rice cakes called bibingka, ham, and a big round cheese wrapped in red. “Maligayang Pasko!” everyone cheers, which means “Merry Christmas!” in Tagalog.',
  '“Next year,” says Lolo, “let’s make a small one, just for the window.” Paolo nods very seriously. “A small one,” he agrees. “With just one more point. And maybe some more tails.” Everyone laughs. Merry Christmas, {name}!',
];

export default {
  id: 'star-lantern-that-was-too-big',
  title: 'The Star Lantern That Was Too Big',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'In the Philippines, every window glows with a star lantern for Christmas. Paolo and Lolo are making one, but Paolo keeps saying “just a little bit bigger,” until it’s stuck in the door!',
  lesson:
    'Big problems can be solved one small piece at a time, and the best lights are the ones we share.',
  artStyle:
    'Joyful, glowing Filipino-inspired picture-book art with bright paper textures: a cozy home in the Philippines at Christmas, a five-pointed star lantern of bamboo and red and gold tissue paper with swishy paper tails, a grandpa and boy at a kitchen table with bamboo sticks and string, a comically giant star lantern wedged in a front doorway, a big mango tree in a warm night yard lit by the giant star and many little star lanterns, a midnight feast with rice cakes, ham and a round red-wrapped cheese. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'A street of houses glowing with star lanterns in every window.',
    'Paolo and Lolo making a parol with bamboo sticks and string.',
    'Lolo bringing longer bamboo sticks.',
    'The star taller than Paolo; paper tails stuck on Lumi’s nose.',
    'The giant star bumping the ceiling.',
    'The giant star stuck in the front doorway.',
    'Paolo sad beside the stuck star.',
    'The child pointing at the strings on each point.',
    'Carrying the five points out one by one.',
    'The giant parol glowing in the mango tree; neighbors with little stars.',
    'The midnight feast with the family.',
    'Lolo and Paolo laughing; Lumi with paper tails.',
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
      ask: 'What color paper should {name} pick for the star: bright red, or shiny gold?',
      options: [
        {
          icon: '❤️',
          label: 'Bright red',
          line: '{name} picks bright red paper. “Beautiful!” says Lolo.',
        },
        {
          icon: '⭐',
          label: 'Shiny gold',
          line: '{name} picks shiny gold paper. “Beautiful!” says Lolo.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} try to get the star out: tip it sideways, or give it a big push?',
      options: [
        {
          icon: '↩️',
          label: 'Tip it sideways',
          line: '{name} tips the star sideways. Creak! Still stuck.',
        },
        {
          icon: '💪',
          label: 'A big push',
          line: '{name} gives it a great big push. Creak! Still stuck.',
        },
      ],
    },
  ],
} satisfies StarterStory;
