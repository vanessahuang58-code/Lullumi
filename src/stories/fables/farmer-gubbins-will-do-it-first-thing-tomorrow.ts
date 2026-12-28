import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Four chicks. Hi, {name}!',
  'Monday. “Tomorrow!”',
  '“Move!” “Not yet.”',
  'Tuesday. No neighbours.',
  '“Move?” “Not yet.”',
  'Wednesday. A postcard.',
  'Stuck! “HELP!”',
  'A giant cow! Moo.',
  'Push! SPLOT!',
  '“Hm,” says the pig.',
  'Thursday. “Myself!”',
  'One, two, three… four?',
  'Swing, swing. Found!',
  'Friday. Swish, swish!',
  'Saturday. Bread!',
  'Sunday. Fly, chicks!',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is staying on a farm. Mama Lark is a bird. She has a nest in the tall wheat, with four little chicks.',
  'On Monday, Farmer Gubbins the pig looks at the wheat. “It’s ready to cut!” he says. “My neighbours will do it tomorrow!” Then he takes a nap in his hammock.',
  '“If they cut the wheat, we’ll lose our nest!” cry the chicks. “We have to move!” “Not yet,” says Mama. “Go to sleep.”',
  'On Tuesday, the neighbours don’t come. “Then my cousins will cut it!” says the farmer. “Tomorrow!”',
  '{name} makes a line on the barn for every day. “Not yet,” Mama tells the chicks. “He’s still waiting for someone else.”',
  'On Wednesday, the cousins are too busy. “Then I’ll go and get the Big Helper!” says the farmer. He gets in his cart.',
  'The cart gets stuck in the mud! The farmer lies down. “Big Helper! HELP!” he shouts.',
  'Down from the sky comes a giant cow! She’s the Big Helper. “What did you try?” she asks. “I tried shouting,” he says.',
  '“Try pushing it first,” she says. So he pushes, and {name} pushes too. SPLOT! The cart comes out! They did it without her!',
  'That night, the farmer sits in the bath. He’s thinking. He can do things all by himself!',
  'On Thursday, he says, “I’ll cut the wheat myself tomorrow!” “NOW he’ll really do it,” says Mama. “It’s time to move!”',
  '{name} carries the nest to a safe bush. Mama counts her chicks. One, two, three… Oh no! One is missing. Where’s little Pockle?',
  'There’s Pockle! He’s asleep in the farmer’s hammock! {name} carries him back. One, two, three, four.',
  'On Friday, the farmer cuts the wheat all by himself. Swish, swish! And the nest is safe.',
  'On Saturday, he makes bread out of the wheat. All the birds get some!',
  'On Sunday, the four chicks flap their wings. And they fly! It’s their very first time!',
  'Now there are seven lines on the barn. The chicks are safe, and the farmer is happy. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Deep in the gold wheat, Mama Trillwhistle the lark counts her chicks: one, two, three, four. {name} is staying all week.',
  'On Monday, Farmer Gubbins the pig pats the wheat. “Ready! The neighbours will cut it. First thing tomorrow!” Then he naps.',
  'That night the chicks peep, “We must move!” Mama counts them, one, two, three, four. “Not yet. He’s waiting for others.”',
  'On Tuesday, no neighbours come. The goats are at a yodelling contest. “My cousins will cut it, then! First thing tomorrow!”',
  '{name} draws a second chalk line on the barn door. The chicks peep. Mama counts them. “Not yet. Still waiting. Sleep.”',
  'On Wednesday, a postcard comes: “Too busy knitting. Love, the cousins.” “Then I’ll fetch the Big Helper!” The cart rattles off.',
  'On Squelchbottom Lane, the cart sinks in the mud. Stuck! Farmer Gubbins lies back in his hammock. “Big Helper! HELP!”',
  'Down from the sky comes Great Aunt Moonbelle, a giant cow with a lantern on one horn. “What have you tried?” “… Shouting?”',
  '“Put your shoulder to the wheel first.” Farmer Gubbins pushes, and {name} pushes too. SPLOT! The cart pops out. She never touched it!',
  'That night, {name} draws three chalk lines. Farmer Gubbins sits in his bath, muddy and thinking. Mama says, “Something has changed.”',
  'On Thursday, Farmer Gubbins says, “No more waiting. I’ll cut the wheat myself, tomorrow!” Mama Trillwhistle says, “NOW we move.”',
  'By moonlight, {name} carries the nest to the hedge. Mama counts: one, two, three… three? Where is little Pockle?',
  'There is Pockle, fast asleep in the farmer’s hammock, swinging gently. {name} tiptoes Pockle home. One, two, three, four.',
  'On Friday, Farmer Gubbins cuts the wheat himself. Swish, swish, swish! {name} stacks the sheaves. Mama counts a thousand swishes.',
  'On Saturday, he bakes a loaf as round as his tummy. A crumb for every lark! His gate sign says TODAY now.',
  'On Sunday, the big surprise: Tic, Toc, Twee and Pockle flap… and fly, all four, for the very first time!',
  'Seven chalk lines. Four chicks in the hedge. One tired pig in his hammock, at last. Goodnight, {name}. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Barleybright Farm, under two moons, the wheat is tall and gold. Deep inside, Mama Trillwhistle the lark counts her chicks: one, two, three, four. {name} is staying for a week.',
  'On Monday, Farmer Gubbins, a round pig with one dungaree strap flapping, pats the wheat. “Ready! The neighbours will cut it. First thing tomorrow!” Then he climbs into his hammock.',
  'That night the chicks flap and peep. “We must move house!” Mama counts them, one, two, three, four. “Not yet,” she says. “He is only waiting for others. Sleep.”',
  'On Tuesday, no neighbours come. The goats are at a yodelling contest, and the geese are painting their fence. “Never mind,” yawns Farmer Gubbins. “My cousins will cut it. First thing tomorrow!”',
  '{name} draws a second chalk line on the barn door: two days. The chicks peep, “Now, Mama?” Mama counts them, one, two, three, four. “Not yet. Still waiting. Sleep.”',
  'On Wednesday, a postcard arrives: “Sorry, too busy knitting. Love, the cousins.” “Then I’ll fetch the Big Helper herself!” says Farmer Gubbins. The hammock goes in the cart, and so does {name}.',
  'On Squelchbottom Lane, the cart sinks into the mud, right up to its wheels. Stuck! Farmer Gubbins lies back in his hammock and shouts at the sky, “Big Helper! HELP!”',
  'Down floats Great Aunt Moonbelle, the giant cow who pulls the moon, a lantern on one horn. She chews slowly. “What have you tried?” Farmer Gubbins thinks. “… Shouting?”',
  '“Put your shoulder to the wheel first,” she says. Farmer Gubbins pushes. {name} pushes too. Heave! SPLOT! The cart pops out. Great Aunt Moonbelle never touched it. “Hm,” she says.',
  'That night, {name} draws three chalk lines. Farmer Gubbins sits in his bath, still muddy, thinking hard. The chicks peep. Mama listens. “Something has changed,” she says.',
  'On Thursday, Farmer Gubbins rolls up his sleeves. “No more waiting for anybody. I’ll cut the wheat myself, at sunrise!” Mama Trillwhistle nods. “NOW,” she says, “we move.”',
  'By moonlight, {name} carries the nest to the hedge, very carefully. Mama counts: one, two, three… three? Three! Where is little Pockle, the chick who loves to swing?',
  'There is Pockle, fast asleep in the farmer’s hammock, swinging gently, beside one big snoring pig. {name} tiptoes Pockle back to the hedge. One, two, three, four.',
  'On Friday, Farmer Gubbins cuts the wheat all by himself. Swish, swish, swish! {name} stacks the golden sheaves. It is hard, hot work. Mama counts one thousand swishes.',
  'On Saturday, the wheat becomes flour, and Farmer Gubbins bakes a loaf as round as his tummy. A crumb for every lark! His gate sign said TOMORROW. Now it says TODAY.',
  'On Sunday comes the big surprise. Tic, Toc, Twee and Pockle flap their little wings… and fly! All four, for the very first time, over the field, all by themselves.',
  'Seven chalk lines on the barn door. Four chicks in the hedge. One tired pig in his hammock, and this time he earned it. The moon cow winks. Goodnight, {name}. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Barleybright Farm, under two round moons, the wheat is tall and gold. Deep inside it, Mama Trillwhistle the lark, who counts everything, counts her chicks: one, two, three, four. {name} is staying for a week.',
  'On Monday, Farmer Gubbins strolls by, a round pink pig with one dungaree strap always flapping. He pats the wheat. “Ready! The neighbours will cut it. First thing tomorrow!” Then he climbs back into his hammock.',
  'That night, the four chicks flap and peep. “Mama, we must move house!” Mama counts them, one, two, three, four, and tucks them in. “Not yet,” she says. “He is only waiting for somebody else. Sleep.”',
  'On Tuesday, no neighbours come at all. The goats are away at a yodelling contest, and the geese are painting their fence purple. “Never mind,” yawns Farmer Gubbins. “My cousins will cut it. First thing tomorrow!”',
  '{name} draws a second chalk line on the barn door: two days gone. The chicks peep, “Now, Mama? Now?” Mama counts them, one, two, three, four. “Not yet,” she says. “He is still waiting. Sleep.”',
  'On Wednesday, a postcard arrives: “Sorry, too busy knitting. Love, the cousins.” “Then I’ll fetch the Big Helper herself!” says Farmer Gubbins. The hammock goes in the cart, and so does {name}. Rattle, rattle.',
  'On Squelchbottom Lane, the cart sinks into the mud, right up to its wheels. Stuck! Farmer Gubbins lies back in his hammock, puts his trotters up and shouts at the sky, “Big Helper! HELP!”',
  'Down floats Great Aunt Moonbelle, the giant cow who pulls the moon across the sky, a lantern swinging on one horn. She chews slowly. “What have you tried?” Farmer Gubbins thinks hard. “… Shouting?”',
  '“Put your shoulder to the wheel first,” says Great Aunt Moonbelle. Farmer Gubbins pushes. {name} pushes too. Heave! SPLOT! The cart pops out, and the pig is mud from nose to tail. She never touched it. “Hm.”',
  'That night, {name} draws three chalk lines. Farmer Gubbins sits in his bath, still a bit muddy, thinking very hard. The chicks peep. Mama listens to the splashing. “Something has changed,” she says softly.',
  'On Thursday, Farmer Gubbins rolls up his sleeves. “No more waiting for anybody. I’ll cut the wheat myself, at sunrise!” Mama Trillwhistle nods. “When he does it himself,” she says, “it will really happen. NOW we move.”',
  'By moonlight, {name} carries the nest to the hedge, very, very carefully. Mama counts: one, two, three… three? Three! Where is little Pockle, the smallest chick, who loves anything that swings?',
  'There is Pockle, fast asleep in the farmer’s hammock, swinging gently, right beside one big snoring pig. {name} lifts Pockle out without a sound and tiptoes back to the hedge. One, two, three, four.',
  'On Friday, Farmer Gubbins cuts the wheat all by himself. Swish, swish, swish! {name} stacks the golden sheaves. It is hard, hot, itchy work, and nobody naps. Mama counts one thousand and one swishes.',
  'On Saturday, the wheat is ground into flour, and Farmer Gubbins bakes a loaf as round as his tummy. A crumb for every lark! The sign on his gate used to say TOMORROW. Now it says TODAY.',
  'On Sunday comes the biggest surprise of the week. Tic, Toc, Twee and little Pockle flap their wings… and fly! All four of them, for the very first time, over the field, all by themselves.',
  'Seven chalk lines on the barn door. Four chicks in the hedge. One tired pig asleep in his hammock, and this time he has earned it. High above, the moon cow winks. Goodnight, {name}. Goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Barleybright Farm, under two round moons, the wheat stands tall and gold. Deep inside it, Mama Trillwhistle the lark, who counts absolutely everything, counts her chicks: one, two, three, four. {name} has come to stay for one whole week.',
  'On Monday, Farmer Gubbins strolls by, a round pink pig with a daisy behind one ear and one dungaree strap always flapping. He pats the wheat. “Ready! The neighbours will cut it. First thing tomorrow!” Then he flops back into his hammock.',
  'That night, the four chicks flap and peep and fluster. “Mama, we must move house!” Mama counts them, one, two, three, four, and tucks them under her wings. “Not yet,” she says. “He is only waiting for somebody else. Sleep, my chicks.”',
  'On Tuesday, no neighbours come at all. The goats are away at a yodelling contest, and the geese are painting their fence a rather loud purple. “Never mind,” yawns Farmer Gubbins, swinging. “My cousins will cut it. First thing tomorrow!”',
  '{name} draws a second chalk line on the old barn door: two days gone. The chicks peep, “Now, Mama? Now?” Mama counts them, one, two, three, four, and smooths their fluff. “Not yet,” she says. “He is still waiting. Sleep.”',
  'On Wednesday, a postcard arrives: “Sorry, dear, far too busy knitting. Love, the cousins.” “Then I’ll fetch the Big Helper herself!” announces Farmer Gubbins. The hammock goes into the cart, and so does {name}. Rattle, rattle, off they go.',
  'On Squelchbottom Lane, the cart sinks into the thick brown mud, right up to its wheels. Stuck! Farmer Gubbins lies back in his hammock, puts his trotters up and shouts at the evening sky, “Big Helper! HELP! HELLO? HELP!”',
  'Down floats Great Aunt Moonbelle, the giant cow who pulls the moon across the sky each night, a lantern swinging gently on one horn. She chews, very slowly. “What have you tried?” Farmer Gubbins thinks hard. “… Shouting?”',
  '“Put your shoulder to the wheel first,” says Great Aunt Moonbelle. So Farmer Gubbins pushes. {name} pushes too. Heave! SPLOT! The cart pops free, and the pig is mud from nose to tail. Great Aunt Moonbelle never touched it. “Hm,” she says.',
  'That night, {name} draws three chalk lines. Farmer Gubbins sits in his bath, still slightly muddy, thinking harder than he has ever thought. The chicks peep. Mama listens to the splashing. “Something has changed,” she says softly.',
  'On Thursday, Farmer Gubbins rolls up his sleeves. “No more waiting for anybody. I’ll cut the wheat myself, at sunrise!” Mama Trillwhistle nods slowly. “When someone stops waiting and does it himself,” she says, “it really happens. NOW we move.”',
  'By moonlight, {name} carries the nest to the hedge, very, very carefully, like a bowl of soup. Mama counts: one, two, three… three? Three! Where is little Pockle, the smallest chick of all, who loves anything that swings?',
  'There is Pockle, fast asleep in the farmer’s hammock, swinging gently back and forth, right beside one big snoring pig. {name} lifts Pockle out without a single sound and tiptoes back to the hedge. One, two, three, four. Phew.',
  'On Friday, Farmer Gubbins cuts the wheat all by himself, from sunrise to sunset. Swish, swish, swish! {name} stacks the golden sheaves. It is hard, hot, itchy work, and nobody naps, not even once. Mama counts one thousand and one swishes.',
  'On Saturday, the wheat is ground into flour, and Farmer Gubbins bakes a loaf as round and golden as his tummy. A warm crumb for every lark! The sign on his gate used to say TOMORROW. Now, in fresh red paint, it says TODAY.',
  'On Sunday comes the biggest surprise of the whole week. Tic, Toc, Twee and little Pockle stand in a row, flap their brand-new wings… and fly! All four of them, for the very first time, up over the field, all by themselves.',
  'Seven chalk lines on the barn door. Four chicks asleep in the hedge. One tired pig snoring in his hammock, and this time he has truly earned it. High above, the moon cow winks and pulls the moon along. Goodnight, {name}. Goodnight.',
];

export default {
  id: 'farmer-gubbins-will-do-it-first-thing-tomorrow',
  title: 'Farmer Gubbins Will Do It First Thing Tomorrow',
  mood: 'bedtime',
  genre: 'fablesEffort',
  voice: 'counting-days',
  touches: ['counting-along', 'slow-down'],
  source: {
    tale: 'The Lark and Her Young Ones + Hercules and the Wagoner',
    origin: 'Aesop’s Fables (two fables woven together)',
  },
  blurb:
    'Farmer Gubbins will cut his wheat first thing tomorrow. Or the neighbours will. Or the cousins. Or a giant cow from the sky. Mama Lark keeps counting her chicks, {name} keeps chalking up the days, and nobody moves until the pig finally gets muddy.',
  lesson:
    'Waiting for someone else gets nothing done. When you really want something to happen, start it yourself.',
  artStyle:
    'Warm, sun-baked watercolour and coloured pencil with soft golden light by day and deep blue washes by night, under two round moons, one big and creamy, one small and pink. Barleybright Farm has tall rippling wheat, a red barn with a chalk tally on its door that grows one line each day, a hammock strung between two apple trees and a wooden gate with a hand-painted sign (TOMORROW, later repainted TODAY). Mama Trillwhistle is a speckled brown skylark with a crest that sticks straight up like a shaving brush and a tiny blue gingham apron; she counts on her wingtips. Her four chicks are round fluffballs: Tic and Toc are identical twins, Twee has one extra-long tuft, and little Pockle is the smallest, with a stubby tail. Farmer Gubbins is a round pink pig with a pot belly, blue dungarees with one strap always flapping loose, and a daisy tucked behind one ear. Great Aunt Moonbelle is an enormous, calm, black-and-white cow who floats down from the night sky, chewing slowly, with a glowing lantern hanging from one horn and a long silver harness trailing up to the moon. Gentle, funny, sleepy.',
  scenes: [
    'Golden wheat under two moons; a hidden nest with Mama Trillwhistle counting four fluffy chicks on her wingtips; the child arriving at the farm gate with a small suitcase.',
    'Farmer Gubbins patting the tall wheat with one dungaree strap flapping, then flopping into his hammock between two apple trees; gate sign reads TOMORROW.',
    'Night in the nest: four chicks flapping in a panic, Mama calmly counting and tucking them in; one chalk line on the barn door.',
    'Tuesday: goats yodelling far off on a hill, geese painting their fence loud purple, Farmer Gubbins yawning in his hammock.',
    'The child drawing a second chalk line on the barn door; in the wheat, Mama counting chicks again.',
    'A postman hedgehog handing over a postcard with knitting on the front; Farmer Gubbins loading his hammock into a wooden cart; the child climbing aboard.',
    'Squelchbottom Lane: the cart sunk to its axles in mud, Farmer Gubbins lying in the hammock inside the cart shouting at the sky, trotters up.',
    'Great Aunt Moonbelle floating down from the night sky, enormous and calm, lantern on one horn, harness trailing up to the moon, chewing; Farmer Gubbins shrugging sheepishly.',
    'Farmer Gubbins and the child pushing the wheel together; the cart popping free with a big SPLOT; the pig splattered in mud; Moonbelle with her hooves clearly folded.',
    'Farmer Gubbins in a tin bath under the stars, muddy-eared, chin in trotter, thinking; three chalk lines; Mama listening from the wheat.',
    'Farmer Gubbins rolling up his sleeves and pointing at the wheat; Mama Trillwhistle nodding to her chicks.',
    'Moonlight: the child carrying the nest like a bowl of soup towards the hedge; Mama counting three chicks, wingtips raised in alarm.',
    'Little Pockle asleep in the swaying hammock beside the huge snoring pig; the child tiptoeing in, finger to lips.',
    'Friday sunshine: Farmer Gubbins swishing through the wheat with a long-handled wheat cutter, sweaty and proud; the child stacking sheaves; Mama tallying on a leaf.',
    'Saturday: a giant round loaf; Farmer Gubbins handing out crumbs to the larks; the gate sign repainted TODAY in red.',
    'Sunday: four little larks flying for the first time over the stubble field, Mama cheering, the pig and the child waving.',
    'Night: seven chalk lines; four chicks asleep in the hedge; Farmer Gubbins snoring in his hammock; the child in the hayloft window; the moon cow winking as she pulls the moon.',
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
      ask: 'How should {name} mark Monday on the barn door: one chalk line, or a little chalk sun?',
      options: [
        {
          icon: '✏️',
          label: 'One chalk line',
          line: '{name} draws one chalk line on the barn door for Monday.',
        },
        {
          icon: '☀️',
          label: 'A little chalk sun',
          line: '{name} draws a little chalk sun on the barn door for Monday.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Where should {name} look for little Pockle: under the hammock, or in the hay?',
      options: [
        {
          icon: '🛏️',
          label: 'Under the hammock',
          line: '{name} peeks under the hammock. No Pockle… but what is that tiny snore?',
        },
        {
          icon: '🌾',
          label: 'In the hay',
          line: '{name} digs in the hay. No Pockle… but what is that tiny snore?',
        },
      ],
    },
  ],
} satisfies StarterStory;
