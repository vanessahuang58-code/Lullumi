import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Clip-clop, {name}!',
  'Bijou gets… a cupcake!',
  'Hilda gets… hay.',
  'Me too! KA-CHOO!',
  'Lick! A soggy baker!',
  'Dance! A flour storm!',
  'Jump! CRUNCH! Dough!',
  'Bijou wants… the cart?',
  'Big cake! Who can pull?',
  'Hilda can! Clip-clop!',
  'Ka… ka… phew, {name}!',
  'A hay cupcake!',
  'Hilda, being Hilda!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} helps at the bakery. Hilda the donkey pulls the flour cart.',
  '“Bijou, what do you do?” “I sit on laps. I get cupcakes!”',
  '“Hilda, what do you do?” “I pull the cart. I get… hay.”',
  '“I’ll be a lapdog too!” says Hilda. She gets excited. KA-CHOO!',
  'Hilda licks the baker’s nose. What does she get? A soggy baker!',
  'Hilda dances on two legs. KA-CHOO! What does she get? A flour storm!',
  'Hilda jumps on the baker’s lap. CRUNCH! What does she get? A baker in the dough!',
  '“Bijou, what do you want?” “To pull the cart! Laps are boring.”',
  'The Mayor’s giant cake must go up the hill! Bijou can’t pull it.',
  'Hilda pulls the cart. Clip-clop, clip-clop. Bijou rides on top.',
  'At the top, Hilda nearly sneezes on the cake! {name} has a hanky.',
  '“Best cart-puller ever,” says the baker. Hilda gets a hay cupcake!',
  '“Hilda, what do you do?” “I’m Hilda! I pull the cart!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} helps at Bunbury’s Bakery on Treacle Hill. Every day, Hilda Haybottle the donkey pulls the flour cart up and down.',
  '“Bijou, Bijou, what do you do?” “I sit on the baker’s lap and wag. And what do I get? A cupcake!”',
  '“Hilda, Hilda, what do you do?” “I pull the cart, up and down. And what do I get? Hay. Plain hay.”',
  '“I’ll be a lapdog too!” says Hilda. When Hilda gets excited, she sneezes. KA-CHOO! Flour flies everywhere.',
  '“Hilda, what will you do?” “Lick the baker’s nose, like Bijou!” Slurp! What does she get? A cupcake? No! A soggy baker!',
  '“Hilda, what will you do?” “Dance on two legs!” Wobble… KA-CHOO! What does she get? A cupcake? No! A flour storm!',
  '“Hilda, what will you do?” “Jump on his lap!” CRUNCH! What does she get? A cupcake? No! A baker in the dough!',
  'Hilda sulks in the stable. Bijou creeps in. “Hilda, I wish I could pull the cart. Laps are boring. I’m tired of cupcakes!”',
  'Then the Mayor’s seven-layer moon cake must go up Treacle Hill by noon! Bijou tugs and tugs. It won’t budge. “Who can pull it?”',
  'Clip-clop, clip-clop! Hilda pulls the cart, slow and steady. Bijou rides on top. “Bump ahead!” he barks. “Wobbly cake!”',
  'At the top, Hilda feels a tickle. “Ka… ka…” Not on the cake! {name} holds up a hanky just in time. Phew!',
  '“Hmph. Best cart-puller in the world,” says Baker Bunbury. He gives Hilda a carrot-and-hay cupcake as big as a bucket.',
  '“Hilda, Hilda, what do you do?” “I pull the cart, because I’m Hilda! And what do I get? Exactly what I like.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} is the delivery helper at Bunbury’s Bakery on Treacle Hill, under two warm suns. Every day, Hilda Haybottle the donkey pulls the heavy flour cart up the hill and down again.',
  '“Bijou, Bijou, what do you do?” The fluffy little lapdog wags his bow-tied tail. “I sit on the baker’s lap and look sweet. And what do I get? A cupcake!”',
  '“Hilda, Hilda, what do you do?” Hilda flicks her one floppy ear. “I pull the cart, up the hill and down. And what do I get? Hay. Plain hay. Every day.”',
  '“I’ll be a lapdog too!” says Hilda. Now, when Hilda gets excited, she sneezes. KA-CHOO! A cloud of flour flies up, and Baker Bunbury the warthog says, “Hmph.”',
  '“Hilda, Hilda, what will you do?” “Lick the baker’s nose, like Bijou!” SLURRRP! What does she get? A cupcake? No! A soggy baker, dripping from his snout to his apron!',
  '“Hilda, Hilda, what will you do?” “Dance on my back legs!” Wobble, wobble… KA-CHOO! A flour sack bursts. What does she get? A cupcake? No! A flour storm!',
  '“Hilda, Hilda, what will you do?” “Jump on his lap!” Hilda leaps. CRUNCH goes the chair. What does she get? A cupcake? No! A baker in the dough bowl! “OUT!”',
  'Hilda sulks in the stable. Then Bijou creeps in. “Hilda, can I tell you a secret? I wish I could pull the cart. Laps are boring. And I am SO tired of cupcakes.”',
  'Just then, the bell rings. The Mayor’s seven-layer moon cake must go up Treacle Hill by noon! Bijou tugs the cart. It won’t budge. The baker tugs. Nothing. “Who can pull it?”',
  'Clip-clop, clip-clop! Hilda pulls the cart up the hill, slow and steady. Bijou rides on top as lookout. “Bump ahead!” he barks. “Wobbly layer! Steady, Hilda!”',
  'At the very top, Hilda feels a tickle in her nose. “Ka… ka…” Not on the cake! {name} whips out a hanky just in time. “…choo.” Phew! The cake is perfect.',
  'Everyone cheers. “Hmph,” says Baker Bunbury, and then he smiles. “Best cart-puller in the world.” He gives Hilda a carrot-and-hay cupcake as big as a bucket.',
  '“Hilda, Hilda, what do you do?” “I pull the cart, because I’m Hilda! And what do I get? Exactly what a donkey likes.” And Bijou gets to ride along every day.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} is the delivery helper at Bunbury’s Bakery on Treacle Hill, under two warm suns. Every single day, Hilda Haybottle the donkey pulls the heavy flour cart up the hill and down again, clip-clop.',
  '“Bijou, Bijou, what do you do?” The fluffy little lapdog wags his bow-tied tail. “I sit on the baker’s lap and look extremely sweet. And what do I get? A cupcake, of course!”',
  '“Hilda, Hilda, what do you do?” Hilda flicks her one floppy ear. “I pull the cart, up the hill and down the hill. And what do I get? Hay. Plain hay. Every single day.”',
  '“I’ll be a lapdog too!” says Hilda. Now, here is the thing about Hilda: when she gets excited, she sneezes. KA-CHOO! A cloud of flour flies up, and Baker Bunbury the warthog says, “Hmph.”',
  '“Hilda, Hilda, what will you do?” “Lick the baker’s nose, just like Bijou!” SLURRRP! And what does she get? A cupcake? No! A very soggy baker, dripping from his snout to his apron!',
  '“Hilda, Hilda, what will you do?” “Dance on my back legs, just like Bijou!” Wobble, wobble… KA-CHOO! A flour sack bursts. And what does she get? A cupcake? No! A flour storm!',
  '“Hilda, Hilda, what will you do?” “Jump on his lap, just like Bijou!” Hilda leaps. CRUNCH goes the chair. And what does she get? A cupcake? No! A baker in the dough bowl! “OUT, DONKEY!”',
  'Hilda sulks in the stable with her ear drooping. Then Bijou creeps in. “Hilda, can I tell you a secret? I wish I could pull the cart and see the hill. Laps are boring. And I am SO tired of cupcakes.”',
  'Just then, the shop bell jangles. The Mayor’s seven-layer moon cake must go up Treacle Hill by noon! Bijou tugs the cart with his teeth. It won’t budge. The baker tugs. Nothing. “Who can pull it?”',
  'Clip-clop, clip-clop! Hilda pulls the cart up the steep hill, slow and steady, exactly the way she always does. Bijou rides on top as lookout. “Bump ahead!” he barks. “Wobbly layer! Steady, Hilda!”',
  'At the very top, Hilda feels a tickle in her nose. Oh no. “Ka… ka…” Not on the Mayor’s cake! {name} whips out a hanky just in time. “…choo.” Phew! The cake is perfect, every layer.',
  'Everyone cheers. “Hmph,” says Baker Bunbury, and then, for the first time all week, he smiles. “Best cart-puller in the world.” He gives Hilda a carrot-and-hay cupcake as big as a bucket.',
  '“Hilda, Hilda, what do you do?” “I pull the cart, because I’m Hilda! And what do I get? Exactly what a donkey likes.” And from now on, Bijou gets to ride along every single day.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} is the delivery helper at Bunbury’s Bakery on Treacle Hill, a sugary town under two warm suns. Every single day, Hilda Haybottle the donkey pulls the heavy flour cart up the steep hill and all the way down again, clip-clop, clip-clop.',
  '“Bijou, Bijou, what do you do?” The fluffy little lapdog wags his bow-tied tail and blinks his big eyes. “I sit on the baker’s lap and look extremely sweet. And what do I get? A cupcake, of course! With sprinkles!”',
  '“Hilda, Hilda, what do you do?” Hilda flicks her one floppy ear and sighs. “I pull the cart, up the hill and down the hill. And what do I get? Hay. Plain hay. Every single, solitary day.”',
  '“I’ll be a lapdog too!” says Hilda. Now, here is the important thing about Hilda: when she gets excited, she sneezes. KA-CHOO! A cloud of flour flies up, and Baker Bunbury, a grumpy warthog with a pot belly, says, “Hmph.”',
  '“Hilda, Hilda, what will you do?” “Lick the baker’s nose, just like Bijou!” SLURRRP! And what does she get? A cupcake? No! A very soggy baker, dripping from the tip of his snout all the way down to his apron!',
  '“Hilda, Hilda, what will you do?” “Dance on my back legs, just like Bijou!” Wobble, wobble, totter… KA-CHOO! A flour sack bursts open. And what does she get? A cupcake? No! A flour storm, and one very white warthog!',
  '“Hilda, Hilda, what will you do?” “Jump on his lap, just like Bijou!” Hilda takes a run and leaps. CRUNCH goes the chair. And what does she get? A cupcake? No! A baker in the dough bowl! “OUT, DONKEY!”',
  'Hilda sulks in the stable, her floppy ear drooping lower than ever. Then Bijou creeps in. “Hilda, can I tell you a secret? I wish I could pull the cart and see the whole hill. Laps are boring. And I am SO tired of cupcakes.”',
  'Just then, the shop bell jangles. The Mayor’s enormous seven-layer moon cake must go up Treacle Hill by noon! Bijou tugs the cart with his tiny teeth. It won’t budge. The baker tugs and puffs. Nothing. “Who can possibly pull it?”',
  'Clip-clop, clip-clop! Hilda pulls the cart up the steep hill, slow and steady, exactly the way she does every day. Bijou rides on top as lookout, ears flapping in the wind. “Bump ahead!” he barks. “Wobbly layer! Steady, Hilda!”',
  'At the very top, in front of the whole town, Hilda feels a tickle in her nose. Oh no. “Ka… ka…” Not on the Mayor’s cake! {name} whips out a hanky just in time. “…choo.” Phew! The cake is perfect, every single layer.',
  'Everyone cheers. “Hmph,” says Baker Bunbury, and then, for the first time all week, he smiles a floury smile. “Best cart-puller in the world.” He gives Hilda her very own carrot-and-hay cupcake, as big as a bucket.',
  '“Hilda, Hilda, what do you do?” “I pull the cart, because I’m Hilda! And what do I get? Exactly what a donkey likes.” And from now on, Bijou rides along every single day, happily eating hay. Well, sniffing it.',
];

export default {
  id: 'hilda-haybottle-wants-a-lap',
  title: 'Hilda Haybottle Wants a Lap (KA-CHOO!)',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'repeat-predict',
  touches: ['grumpy-heart', 'shout-along', 'oops-to-wow'],
  source: { tale: 'The Ass and the Lapdog', origin: "Aesop's Fables (Townsend no. 53)" },
  blurb:
    'Bijou the lapdog sits on a lap and gets a cupcake. Hilda the donkey pulls a cart and gets plain hay. So Hilda decides to be a lapdog too, and she sneezes when she’s excited. Can {name} guess what she gets? (It is not a cupcake.)',
  lesson: 'Don’t try to be somebody else. Be the best you, because some jobs only you can do.',
  artStyle:
    'Bright, bouncy cut-paper collage with crayon scribbles on top, like a scrapbook: patterned papers for the bakery tiles, tissue-paper flour clouds and torn-paper hills. Palette of strawberry pink, butter yellow, mint and toasty brown under two round paper suns. Treacle Hill is a steep, winding cobbled hill with candy-striped awnings; Bunbury’s Bakery has a big round window full of cupcakes and a jangly shop bell. Hilda Haybottle is a big, soft grey donkey with one tall ear and one floppy ear, a pale muzzle, striped red-and-white leg-warmers and a little harness with brass bells; when she sneezes, a huge KA-CHOO is drawn in cut-paper letters with a flour cloud. Bijou Puffbutton is a tiny, round, cloud-white lapdog with huge shiny eyes and a pink bow on the tip of his tail. Baker Bunbury Tusk is a grumpy, pot-bellied warthog with little round tusks, flour always on his snout, a tall crooked baker’s apron and a wooden spoon behind one ear. The Mayor is a tall stork with a chain of office. The child wears a delivery satchel. The moon cake is seven pale layers with a silver crescent on top. Slapstick but gentle: nobody is hurt, and the soggy, floury baker looks more surprised than cross.',
  scenes: [
    'Treacle Hill under two suns: Hilda the donkey in leg-warmers pulling the flour cart uphill; the child walking beside her with a delivery satchel; Bunbury’s Bakery at the top.',
    'Inside the bakery: Bijou the tiny white lapdog on grumpy Baker Bunbury’s lap, being handed a sprinkled cupcake.',
    'Hilda in the yard eating a dull pile of hay, one ear drooping, peering through the window at Bijou.',
    'Hilda with a sudden idea, eyes sparkling, sneezing a giant KA-CHOO; a flour cloud; Baker Bunbury saying “Hmph.”',
    'Hilda giving the baker a huge lick; the baker dripping from snout to apron; Bijou covering his eyes.',
    'Hilda wobbling on her back legs; a flour sack bursting; the whole bakery and the baker turned white.',
    'Hilda landing on the baker’s lap; the chair crunching flat; the baker bouncing into a giant dough bowl; Bijou leaping clear.',
    'Hilda sulking in the stable; tiny Bijou creeping in, whispering a secret, a pile of uneaten cupcakes behind him.',
    'The shop bell jangling; the tall stork Mayor pointing at the seven-layer moon cake on the cart; Bijou tugging the cart with his teeth, going nowhere.',
    'Hilda pulling the cake cart up the steep hill; Bijou perched on top as lookout, ears flapping, barking directions.',
    'At the top in front of a crowd: Hilda mid-sneeze, eyes squeezed; the child holding a hanky to her nose just in time; the cake safe.',
    'The crowd cheering; Baker Bunbury smiling a floury smile, handing Hilda a carrot-and-hay cupcake as big as a bucket.',
    'Hilda proudly pulling the empty cart home at sunset with Bijou riding on her back sniffing a piece of hay; the child waving.',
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
      ask: 'Hilda wants to be a lapdog. What should {name} say to Hilda: “You’re great just as you are!” or “Be careful!”?',
      options: [
        {
          icon: '💛',
          label: 'Great as you are',
          line: '“You’re great just as you are!” says {name}. But Hilda is already trotting inside.',
        },
        {
          icon: '⚠️',
          label: 'Be careful!',
          line: '“Be careful!” says {name}. But Hilda is already trotting inside.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Nobody can pull the cake cart! Who should {name} run and fetch: Hilda, or… Hilda?',
      options: [
        {
          icon: '🫏',
          label: 'Hilda',
          line: '{name} runs to the stable to fetch Hilda.',
        },
        {
          icon: '😄',
          label: 'Hilda (obviously)',
          line: '{name} runs to the stable to fetch Hilda, obviously.',
        },
      ],
    },
  ],
} satisfies StarterStory;
