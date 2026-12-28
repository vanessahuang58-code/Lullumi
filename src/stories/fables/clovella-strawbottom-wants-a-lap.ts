import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Clip-clop, {name}!',
  'Frufroo gets… a cupcake!',
  'Clovella gets… hay.',
  'Me too! KA-CHOO!',
  'Lick! A soggy baker!',
  'Dance! A flour storm!',
  'Jump! CRUNCH! Dough!',
  'Frufroo wants… the cart?',
  'Big cake! Who can pull?',
  'Clovella can! Clip-clop!',
  'Ka… ka… phew, {name}!',
  'A hay cupcake!',
  'Clovella, being Clovella!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is helping at a bakery on a hill. Clovella the donkey works here too. She pulls the cart full of flour.',
  '“Frufroo, what do you do?” asks Clovella. Frufroo is a little dog. “I sit on the baker’s lap. And I get cupcakes!”',
  '“I pull a heavy cart all day,” says Clovella. “And what do I get? Hay. Just hay.”',
  '“I’ll be a lapdog too!” says Clovella. When she’s excited, she sneezes. KA-CHOO! Flour flies all over!',
  'Dogs lick people. So Clovella licks the baker’s nose. Slurp! What does she get? A cupcake? No! Just a very wet baker!',
  'Dogs dance on two legs. So Clovella tries it. KA-CHOO! What does she get? A cupcake? No! A big cloud of flour!',
  'Dogs sit on laps. So Clovella jumps on the baker’s lap. But she’s so big! CRUNCH! The baker falls in the dough!',
  'Clovella is sad. Then Frufroo comes to see her. “I wish I could pull the cart,” he says. “Laps are so boring!”',
  'The baker made a giant cake for the Mayor. It has to go up the hill! Frufroo tries to pull the cart. But he’s too small.',
  'Clovella can do it! Clip-clop, clip-clop. She pulls the cart up the hill. Frufroo rides on top and looks out for bumps.',
  'They’re almost there. “Ka… ka…” Oh no! She’s going to sneeze on the cake! {name} holds up a hanky just in time. Phew!',
  '“You’re the best cart-puller in the world!” says the baker. He gives her a big cupcake. It’s made of carrots and hay!',
  '“Clovella, what do you do?” asks Frufroo. “I’m Clovella! I pull the cart!” she says.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} helps at Bunbury’s Bakery on Treacle Hill. Every day, Clovella Strawbottom the donkey pulls the flour cart up and down.',
  '“Frufroo, Frufroo, what do you do?” “I sit on the baker’s lap and wag. And what do I get? A cupcake!”',
  '“Clovella, Clovella, what do you do?” “I pull the cart, up and down. And what do I get? Hay. Plain hay.”',
  '“I’ll be a lapdog too!” says Clovella. When Clovella gets excited, she sneezes. KA-CHOO! Flour flies everywhere.',
  '“Clovella, what will you do?” “Lick the baker’s nose, like Frufroo!” Slurp! What does she get? A cupcake? No! A soggy baker!',
  '“Clovella, what will you do?” “Dance on two legs!” Wobble… KA-CHOO! What does she get? A cupcake? No! A flour storm!',
  '“Clovella, what will you do?” “Jump on his lap!” CRUNCH! What does she get? A cupcake? No! A baker in the dough!',
  'Clovella sulks in the stable. Frufroo creeps in. “Clovella, I wish I could pull the cart. Laps are boring. I’m tired of cupcakes!”',
  'Then the Mayor’s seven-layer moon cake must go up Treacle Hill by noon! Frufroo tugs and tugs. It won’t budge. “Who can pull it?”',
  'Clip-clop, clip-clop! Clovella pulls the cart, slow and steady. Frufroo rides on top. “Bump ahead!” he barks. “Wobbly cake!”',
  'At the top, Clovella feels a tickle. “Ka… ka…” Not on the cake! {name} holds up a hanky just in time. Phew!',
  '“Hmph. Best cart-puller in the world,” says Baker Bunbury. He gives Clovella a carrot-and-hay cupcake as big as a bucket.',
  '“Clovella, Clovella, what do you do?” “I pull the cart, because I’m Clovella! And what do I get? Exactly what I like.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} is the delivery helper at Bunbury’s Bakery on Treacle Hill, under two warm suns. Every day, Clovella Strawbottom the donkey pulls the heavy flour cart up the hill and down again.',
  '“Frufroo, Frufroo, what do you do?” The fluffy little lapdog wags his bow-tied tail. “I sit on the baker’s lap and look sweet. And what do I get? A cupcake!”',
  '“Clovella, Clovella, what do you do?” Clovella flicks her one floppy ear. “I pull the cart, up the hill and down. And what do I get? Hay. Plain hay. Every day.”',
  '“I’ll be a lapdog too!” says Clovella. Now, when Clovella gets excited, she sneezes. KA-CHOO! A cloud of flour flies up, and Baker Bunbury the warthog says, “Hmph.”',
  '“Clovella, Clovella, what will you do?” “Lick the baker’s nose, like Frufroo!” SLURRRP! What does she get? A cupcake? No! A soggy baker, dripping from his snout to his apron!',
  '“Clovella, Clovella, what will you do?” “Dance on my back legs!” Wobble, wobble… KA-CHOO! A flour sack bursts. What does she get? A cupcake? No! A flour storm!',
  '“Clovella, Clovella, what will you do?” “Jump on his lap!” Clovella leaps. CRUNCH goes the chair. What does she get? A cupcake? No! A baker in the dough bowl! “OUT!”',
  'Clovella sulks in the stable. Then Frufroo creeps in. “Clovella, can I tell you a secret? I wish I could pull the cart. Laps are boring. And I am SO tired of cupcakes.”',
  'Just then, the bell rings. The Mayor’s seven-layer moon cake must go up Treacle Hill by noon! Frufroo tugs the cart. It won’t budge. The baker tugs. Nothing. “Who can pull it?”',
  'Clip-clop, clip-clop! Clovella pulls the cart up the hill, slow and steady. Frufroo rides on top as lookout. “Bump ahead!” he barks. “Wobbly layer! Steady, Clovella!”',
  'At the very top, Clovella feels a tickle in her nose. “Ka… ka…” Not on the cake! {name} whips out a hanky just in time. “…choo.” Phew! The cake is perfect.',
  'Everyone cheers. “Hmph,” says Baker Bunbury, and then he smiles. “Best cart-puller in the world.” He gives Clovella a carrot-and-hay cupcake as big as a bucket.',
  '“Clovella, Clovella, what do you do?” “I pull the cart, because I’m Clovella! And what do I get? Exactly what a donkey likes.” And Frufroo gets to ride along every day.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} is the delivery helper at Bunbury’s Bakery on Treacle Hill, under two warm suns. Every single day, Clovella Strawbottom the donkey pulls the heavy flour cart up the hill and down again, clip-clop.',
  '“Frufroo, Frufroo, what do you do?” The fluffy little lapdog wags his bow-tied tail. “I sit on the baker’s lap and look extremely sweet. And what do I get? A cupcake, of course!”',
  '“Clovella, Clovella, what do you do?” Clovella flicks her one floppy ear. “I pull the cart, up the hill and down the hill. And what do I get? Hay. Plain hay. Every single day.”',
  '“I’ll be a lapdog too!” says Clovella. Now, here is the thing about Clovella: when she gets excited, she sneezes. KA-CHOO! A cloud of flour flies up, and Baker Bunbury the warthog says, “Hmph.”',
  '“Clovella, Clovella, what will you do?” “Lick the baker’s nose, just like Frufroo!” SLURRRP! And what does she get? A cupcake? No! A very soggy baker, dripping from his snout to his apron!',
  '“Clovella, Clovella, what will you do?” “Dance on my back legs, just like Frufroo!” Wobble, wobble… KA-CHOO! A flour sack bursts. And what does she get? A cupcake? No! A flour storm!',
  '“Clovella, Clovella, what will you do?” “Jump on his lap, just like Frufroo!” Clovella leaps. CRUNCH goes the chair. And what does she get? A cupcake? No! A baker in the dough bowl! “OUT, DONKEY!”',
  'Clovella sulks in the stable with her ear drooping. Then Frufroo creeps in. “Clovella, can I tell you a secret? I wish I could pull the cart and see the hill. Laps are boring. And I am SO tired of cupcakes.”',
  'Just then, the shop bell jangles. The Mayor’s seven-layer moon cake must go up Treacle Hill by noon! Frufroo tugs the cart with his teeth. It won’t budge. The baker tugs. Nothing. “Who can pull it?”',
  'Clip-clop, clip-clop! Clovella pulls the cart up the steep hill, slow and steady, exactly the way she always does. Frufroo rides on top as lookout. “Bump ahead!” he barks. “Wobbly layer! Steady, Clovella!”',
  'At the very top, Clovella feels a tickle in her nose. Oh no. “Ka… ka…” Not on the Mayor’s cake! {name} whips out a hanky just in time. “…choo.” Phew! The cake is perfect, every layer.',
  'Everyone cheers. “Hmph,” says Baker Bunbury, and then, for the first time all week, he smiles. “Best cart-puller in the world.” He gives Clovella a carrot-and-hay cupcake as big as a bucket.',
  '“Clovella, Clovella, what do you do?” “I pull the cart, because I’m Clovella! And what do I get? Exactly what a donkey likes.” And from now on, Frufroo gets to ride along every single day.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} is the delivery helper at Bunbury’s Bakery on Treacle Hill, a sugary town under two warm suns. Every single day, Clovella Strawbottom the donkey pulls the heavy flour cart up the steep hill and all the way down again, clip-clop, clip-clop.',
  '“Frufroo, Frufroo, what do you do?” The fluffy little lapdog wags his bow-tied tail and blinks his big eyes. “I sit on the baker’s lap and look extremely sweet. And what do I get? A cupcake, of course! With sprinkles!”',
  '“Clovella, Clovella, what do you do?” Clovella flicks her one floppy ear and sighs. “I pull the cart, up the hill and down the hill. And what do I get? Hay. Plain hay. Every single, solitary day.”',
  '“I’ll be a lapdog too!” says Clovella. Now, here is the important thing about Clovella: when she gets excited, she sneezes. KA-CHOO! A cloud of flour flies up, and Baker Bunbury, a grumpy warthog with a pot belly, says, “Hmph.”',
  '“Clovella, Clovella, what will you do?” “Lick the baker’s nose, just like Frufroo!” SLURRRP! And what does she get? A cupcake? No! A very soggy baker, dripping from the tip of his snout all the way down to his apron!',
  '“Clovella, Clovella, what will you do?” “Dance on my back legs, just like Frufroo!” Wobble, wobble, totter… KA-CHOO! A flour sack bursts open. And what does she get? A cupcake? No! A flour storm, and one very white warthog!',
  '“Clovella, Clovella, what will you do?” “Jump on his lap, just like Frufroo!” Clovella takes a run and leaps. CRUNCH goes the chair. And what does she get? A cupcake? No! A baker in the dough bowl! “OUT, DONKEY!”',
  'Clovella sulks in the stable, her floppy ear drooping lower than ever. Then Frufroo creeps in. “Clovella, can I tell you a secret? I wish I could pull the cart and see the whole hill. Laps are boring. And I am SO tired of cupcakes.”',
  'Just then, the shop bell jangles. The Mayor’s enormous seven-layer moon cake must go up Treacle Hill by noon! Frufroo tugs the cart with his tiny teeth. It won’t budge. The baker tugs and puffs. Nothing. “Who can possibly pull it?”',
  'Clip-clop, clip-clop! Clovella pulls the cart up the steep hill, slow and steady, exactly the way she does every day. Frufroo rides on top as lookout, ears flapping in the wind. “Bump ahead!” he barks. “Wobbly layer! Steady, Clovella!”',
  'At the very top, in front of the whole town, Clovella feels a tickle in her nose. Oh no. “Ka… ka…” Not on the Mayor’s cake! {name} whips out a hanky just in time. “…choo.” Phew! The cake is perfect, every single layer.',
  'Everyone cheers. “Hmph,” says Baker Bunbury, and then, for the first time all week, he smiles a floury smile. “Best cart-puller in the world.” He gives Clovella her very own carrot-and-hay cupcake, as big as a bucket.',
  '“Clovella, Clovella, what do you do?” “I pull the cart, because I’m Clovella! And what do I get? Exactly what a donkey likes.” And from now on, Frufroo rides along every single day, happily eating hay. Well, sniffing it.',
];

export default {
  id: 'clovella-strawbottom-wants-a-lap',
  title: 'Clovella Strawbottom Wants a Lap (KA-CHOO!)',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'repeat-predict',
  touches: ['grumpy-heart', 'shout-along', 'oops-to-wow'],
  source: { tale: 'The Ass and the Lapdog', origin: "Aesop's Fables (Townsend no. 53)" },
  blurb:
    'Frufroo the lapdog sits on a lap and gets a cupcake. Clovella the donkey pulls a cart and gets plain hay. So Clovella decides to be a lapdog too, and she sneezes when she’s excited. Can {name} guess what she gets? (It is not a cupcake.)',
  lesson: 'Don’t try to be somebody else. Be the best you, because some jobs only you can do.',
  artStyle:
    'Bright, bouncy cut-paper collage with crayon scribbles on top, like a scrapbook: patterned papers for the bakery tiles, tissue-paper flour clouds and torn-paper hills. Palette of strawberry pink, butter yellow, mint and toasty brown under two round paper suns. Treacle Hill is a steep, winding cobbled hill with candy-striped awnings; Bunbury’s Bakery has a big round window full of cupcakes and a jangly shop bell. Clovella Strawbottom is a big, soft grey donkey with one tall ear and one floppy ear, a pale muzzle, striped red-and-white leg-warmers and a little harness with brass bells; when she sneezes, a huge KA-CHOO is drawn in cut-paper letters with a flour cloud. Frufroo Puffbutton is a tiny, round, cloud-white lapdog with huge shiny eyes and a pink bow on the tip of his tail. Baker Bunbury Tusk is a grumpy, pot-bellied warthog with little round tusks, flour always on his snout, a tall crooked baker’s apron and a wooden spoon behind one ear. The Mayor is a tall stork with a chain of office. The child wears a delivery satchel. The moon cake is seven pale layers with a silver crescent on top. Slapstick but gentle: nobody is hurt, and the soggy, floury baker looks more surprised than cross.',
  scenes: [
    'Treacle Hill under two suns: Clovella the donkey in leg-warmers pulling the flour cart uphill; the child walking beside her with a delivery satchel; Bunbury’s Bakery at the top.',
    'Inside the bakery: Frufroo the tiny white lapdog on grumpy Baker Bunbury’s lap, being handed a sprinkled cupcake.',
    'Clovella in the yard eating a dull pile of hay, one ear drooping, peering through the window at Frufroo.',
    'Clovella with a sudden idea, eyes sparkling, sneezing a giant KA-CHOO; a flour cloud; Baker Bunbury saying “Hmph.”',
    'Clovella giving the baker a huge lick; the baker dripping from snout to apron; Frufroo covering his eyes.',
    'Clovella wobbling on her back legs; a flour sack bursting; the whole bakery and the baker turned white.',
    'Clovella landing on the baker’s lap; the chair crunching flat; the baker bouncing into a giant dough bowl; Frufroo leaping clear.',
    'Clovella sulking in the stable; tiny Frufroo creeping in, whispering a secret, a pile of uneaten cupcakes behind him.',
    'The shop bell jangling; the tall stork Mayor pointing at the seven-layer moon cake on the cart; Frufroo tugging the cart with his teeth, going nowhere.',
    'Clovella pulling the cake cart up the steep hill; Frufroo perched on top as lookout, ears flapping, barking directions.',
    'At the top in front of a crowd: Clovella mid-sneeze, eyes squeezed; the child holding a hanky to her nose just in time; the cake safe.',
    'The crowd cheering; Baker Bunbury smiling a floury smile, handing Clovella a carrot-and-hay cupcake as big as a bucket.',
    'Clovella proudly pulling the empty cart home at sunset with Frufroo riding on her back sniffing a piece of hay; the child waving.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'Clovella wants to be a lapdog. What should {name} say to Clovella: “You’re great just as you are!” or “Be careful!”?',
      options: [
        {
          icon: '💛',
          label: 'Great as you are',
          line: '“You’re great just as you are!” says {name}. But Clovella is already trotting inside.',
        },
        {
          icon: '⚠️',
          label: 'Be careful!',
          line: '“Be careful!” says {name}. But Clovella is already trotting inside.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Nobody can pull the cake cart! Who should {name} run and fetch: Clovella, or… Clovella?',
      options: [
        {
          icon: '🫏',
          label: 'Clovella',
          line: '{name} runs to the stable to fetch Clovella.',
        },
        {
          icon: '😄',
          label: 'Clovella (obviously)',
          line: '{name} runs to the stable to fetch Clovella, obviously.',
        },
      ],
    },
  ],
} satisfies StarterStory;
