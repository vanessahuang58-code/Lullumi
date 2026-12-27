import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Plain little Mimi.',
  'Pink or green?',
  'Roll, Mimi, roll!',
  'Pink!',
  'Purple!',
  'Green! Wet paint!',
  'Brown! Splash!',
  'Blue! Dab!',
  'Oh, Mimi.',
  '{name} says, “Rainbow!”',
  'Gold!',
  'Coo-coo, Mimi!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'In a shop in Paris, all in a row, sit cookies called macarons, set out for show. Mimi is plain and as white as the snow.',
  'Kids pick the pink ones. They pick green and gold. Nobody picks Mimi. So she sings, “Pink or green or blue or gold, which color will I be, I’m told?”',
  'She wants some color, so out she rolls! The chef runs after her. So does a bird. And {name} and Lumi run too!',
  'She rolls to a shop where the flowers are sweet. A pink petal sticks to her! Now she has pink from her top to her feet!',
  'She rolls through some flowers, all purple, just so. They leave her a stripe! It’s purple! On we go!',
  'A green chair is wet, for the paint is brand new. She bumps it! Oh no! Now she has a green stripe too!',
  'Here is a café. A cup tips and goes SPLASH! Now she has a brown stripe, from cocoa, in a flash!',
  'A man paints the sky by the river, so blue. She rolls by his brush. Now she has a blue stripe too!',
  'At last Mimi stops, and she gives a big sigh. “I took every color! I’m a mess!” And she starts to cry.',
  '“You’re not a mess,” says {name}. “Come and see! You have all the colors! You’re a rainbow, Mimi!”',
  'The tall tower twinkles with lights, gold and bright. The chef adds gold dust to Mimi. She looks just right!',
  'Now Mimi sits in the window all day. Everyone points at her! “Look at the rainbow one!” they say.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Rue Cler, in a pastry shop, macarons sit from the floor to the top. But Mimi’s vanilla, white as milk, from frilly feet to her filling of silk.',
  'Children point at the pink and the green. Nobody points at the plainest one seen. So Mimi whispers, “Pink or green or blue or gold, which color will I be, I’m told?”',
  'The box lid lifts, and out she slips, with a roll and a hop and two skippy skips! The chef gives chase, a pigeon too, and {name} and Lumi join the crew!',
  'She rolls to the flower stalls by the river, where roses nod and the tulips shiver. A rose-pink petal, soft and sweet, paints a stripe from her top to her feet!',
  'Through a garden where lavender grows, a purple stripe! And on she goes: “Pink or green or blue or gold, which color will I be, I’m told?”',
  'In the Luxembourg Garden, green chairs wait. One says WET PAINT. Too late! Too late! A green stripe now, and isn’t it great? The pigeon sits there too. Oh, wait.',
  'At a café with a red-striped awning, where people sip on a sleepy morning, a cup of cocoa wobbles. Splash! A chocolate stripe in a creamy flash!',
  'Down by the Seine, on the riverside, an artist paints the sky blue and wide. Dab! goes the brush as Mimi rolls through, and now she has a stripe of blue!',
  'By the Eiffel Tower, the sun sinks low. Mimi stops rolling, tired and slow. Pink and purple, green, brown and blue. “I couldn’t choose! Now what do I do?”',
  '{name} kneels down by Mimi, gentle and slow, and Lumi sits close with a soft hello. “You picked up a color on every street. You’re a rainbow, Mimi! You’re complete!”',
  'Then right on the hour, the tower’s lights glitter and twinkle, gold and bright. Chef Gaston comes with his hat tied tight and a pinch of gold dust, just right.',
  'Now Mimi sits in the window display, the rainbow star, and she’s there to stay. And who comes by each morning to greet? The pigeon, with its two green feet.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Rue Cler, in a pastry shop, macarons sit from the floor to the top. But Mimi’s vanilla, white as milk, from frilly feet to her filling of silk. Plain little Mimi!',
  'Children point at the pink and the green. Nobody points at the plainest one seen. So Mimi whispers, “Pink or green or blue or gold, which color will I be, I’m told?” Which color, Mimi?',
  'The box lid lifts, and out she slips, with a roll and a hop and two skippy skips! The chef gives chase, a pigeon too, and {name} and Lumi join the crew! Roll, Mimi, roll!',
  'She rolls to the flower stalls by the river, where roses nod and the tulips shiver. A rose-pink petal, soft and sweet, paints a stripe from her top to her feet! Pink! Roll, Mimi, roll!',
  'Through a garden where lavender grows, a purple stripe! And on she goes: “Pink or green or blue or gold, which color will I be, I’m told?” Purple! Roll, Mimi, roll!',
  'In the Luxembourg Garden, green chairs wait. One says WET PAINT. Too late! Too late! A green stripe now, and isn’t it great? The pigeon sits there too. Oh, wait. Green! Roll, Mimi, roll!',
  'At a café with a red-striped awning, where people sip on a sleepy morning, a cup of cocoa wobbles. Splash! A chocolate stripe in a creamy flash! Brown! Roll, Mimi, roll!',
  'Down by the Seine, on the riverside, an artist paints the sky blue and wide. Dab! goes the brush as Mimi rolls through, and now she has a stripe of blue! Blue! Roll, Mimi, roll!',
  'By the Eiffel Tower, the sun sinks low. Mimi stops rolling, tired and slow. Pink and purple, green, brown and blue. “I couldn’t choose! Now what do I do?” Oh, Mimi.',
  '{name} kneels down by Mimi, gentle and slow, and Lumi sits close with a soft hello. “You picked up a color on every street. You’re a rainbow, Mimi! You’re complete!” A rainbow!',
  'Then right on the hour, the tower’s lights glitter and twinkle, gold and bright. Chef Gaston comes with his hat tied tight and a pinch of gold dust, just right. Gold! Hooray!',
  'Now Mimi sits in the window display, the rainbow star, and she’s there to stay. And who comes by each morning to greet? The pigeon, with its two green feet. Coo-coo, Mimi!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Rue Cler, in a pastry shop, macarons sit from the floor to the top. Rose and lemon, mint and plum, each one round as a little drum. But Mimi’s vanilla, white as milk, from frilly feet to her filling of silk.',
  'Children point at the pink and the green. Nobody points at the plainest one seen. She sighs a sigh, so soft and small: “I don’t have any color at all. Pink or green or blue or gold, which color will I be, I’m told?”',
  'The box lid lifts, and out she slips, with a roll and a hop and two skippy skips! But Chef Gaston’s tall hat drops and flops, so every few steps, he stops… and stops. The chef gives chase, a pigeon too, and {name} and Lumi join the crew!',
  'She rolls to the flower stalls by the river, where roses nod and the tulips shiver. Plop! The chef’s hat falls in a pail, so Mimi rolls on down the cobblestone trail. A rose-pink petal, soft and sweet, paints a stripe from her top to her feet!',
  'Through a garden where lavender grows, purple and humming with bees in rows, she brushes past, and what do you know? A purple stripe! And on we go! “Pink or green or blue or gold, which color will I be, I’m told?”',
  'In the Luxembourg Garden, green chairs wait by the fountain, the flowers, the tall iron gate. One says WET PAINT. Too late! Too late! A green stripe now, and isn’t it great? The pigeon lands on that very same seat, and now it has green on both its feet.',
  'At a café with a red-striped awning, where people sip on a sleepy morning, a cup of cocoa wobbles. Splash! A chocolate stripe in a creamy flash! Chef Gaston stops to fix his hat, and Mimi rolls on. Imagine that!',
  'Down by the Seine, on the riverside, an artist paints the sky blue and wide. Dab! goes the brush as Mimi rolls through, and now she has a stripe of blue! The artist looks and gives a sigh: “Your blue is better than my sky!”',
  'By the Eiffel Tower, the sun sinks low. Mimi stops rolling, tired and slow. She looks at her stripes, all jumbled and mixed: “I’m a mess,” she sniffles. “I can’t be fixed. Pink and purple, green, brown and blue. I couldn’t choose! Now what do I do?”',
  '{name} kneels down by Mimi, gentle and slow, and Lumi sits close with a soft hello. “You picked up a color on every street. You’re a rainbow, Mimi! You’re complete!” Mimi looks at her stripes once more, and they look brighter than before.',
  'Then right on the hour, the tower’s lights glitter and twinkle, gold and bright. Chef Gaston comes with his hat tied tight and a pinch of gold dust, just right. “Pink AND green AND blue AND gold, every color is me, I’m told!”',
  'Now Mimi sits in the window display, the rainbow star, and she’s there to stay. Not for sale, just there to say hello to every child who passes below. And who comes by each morning to greet? The pigeon, with its two green feet.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'On Rue Cler, in a pastry shop, macarons sit from the floor to the top. Rose and lemon, mint and plum, each one round as a little drum. But Mimi’s vanilla, white as milk, from frilly feet to her filling of silk. (Those frilly edges? Bakers call them feet. Every macaron has them, tidy and neat.)',
  'Children point at the pink and the green. Nobody points at the plainest one seen. She sighs a sigh, so soft and small: “I don’t have any color at all. Pink or green or blue or gold, which color will I be, I’m told? Tonight I’ll roll out the door and see which color in Paris belongs to me!”',
  'The box lid lifts, and out she slips, with a roll and a hop and two skippy skips! But Chef Gaston’s tall hat drops and flops, so every few steps, he stops… and stops. The chef gives chase, a pigeon too, and {name} and Lumi join the crew! “Come back!” calls the chef. “You’re not yet done!” But Mimi is rolling, and rolling is fun!',
  'She rolls to the flower stalls by the river, where roses nod and the tulips shiver. Plop! The chef’s hat falls in a pail, so Mimi rolls on down the cobblestone trail. A rose-pink petal, soft and sweet, paints a stripe from her top to her feet! This flower market, the sellers say, has sold its blooms for two hundred years to this day.',
  'Through a garden where lavender grows, purple and humming with bees in rows, she brushes past, and what do you know? A purple stripe! And on we go! The bees buzz by with a puzzled hum: “A rolling sweet? Now where’s she from?” “Pink or green or blue or gold, which color will I be, I’m told?”',
  'In the Luxembourg Garden, green chairs wait by the fountain, the flowers, the tall iron gate. One says WET PAINT. Too late! Too late! A green stripe now, and isn’t it great? The pigeon lands on that very same seat, and now it has green on both its feet. Nearby, children push toy sailboats with sticks across the pond, doing tricks.',
  'At a café with a red-striped awning, where people sip on a sleepy morning, a cup of cocoa wobbles. Splash! A chocolate stripe in a creamy flash! Chef Gaston stops to fix his hat, and Mimi rolls on. Imagine that! The waiter just mops it up with a grin: “In Paris, we always let sweets roll in.”',
  'Down by the Seine, on the riverside, an artist paints the sky blue and wide. Dab! goes the brush as Mimi rolls through, and now she has a stripe of blue! The artist looks and gives a sigh: “Your blue is better than my sky!” Booksellers watch from their boxes of green, the oldest bookshops you’ve ever seen.',
  'By the Eiffel Tower, the sun sinks low. Mimi stops rolling, tired and slow. She looks at her stripes, all jumbled and mixed: “I’m a mess,” she sniffles. “I can’t be fixed. Pink and purple, green, brown and blue. I couldn’t choose! Now what do I do?” The pigeon lands with its two green feet and coos a coo that is soft and sweet.',
  '{name} kneels down by Mimi, gentle and slow, and Lumi sits close with a soft hello. “You picked up a color on every street. You’re a rainbow, Mimi! You’re complete! Not choosing was your secret art: you kept a little of Paris in your heart.” Mimi looks at her stripes once more, and they look brighter than before.',
  'Then right on the hour, the tower’s lights glitter and twinkle, gold and bright. (It’s true: after dark, at the top of each hour, the tower twinkles like a giant flower.) Chef Gaston comes with his hat tied tight and a pinch of gold dust, just right. “Pink AND green AND blue AND gold, every color is me, I’m told!”',
  'Now Mimi sits in the window display, the rainbow star, and she’s there to stay. Not for sale, just there to say hello to every child who passes below. Chef Gaston hums as he bakes all day, with his hat tied on so it won’t blow away. And who comes by each morning to greet? The pigeon, with its two green feet.',
];

export default {
  id: 'macaron-who-wanted-every-color',
  title: 'The Macaron Who Wanted Every Color',
  mood: 'daytime',
  genre: 'cultures',
  voice: 'rhyme-chant',
  touches: ['silly-food', 'shout-along'],
  blurb:
    'Mimi is a plain vanilla macaron who rolls out of a Paris pastry shop to find a color of her own. Chased by a chef, a pigeon, {name} and Lumi, she picks up a stripe at every stop, from the flower market to the twinkling Eiffel Tower.',
  lesson: 'You don’t have to be just one thing: everything you love can be part of you.',
  artStyle:
    'Elegant, airy watercolor and fine-ink-line picture-book art with lots of cream paper showing through and pastel washes, like a sketchbook kept on a trip to Paris. Cobbled streets, a pastry shop with a striped awning and glass cases of macarons in rows, the flower market by the river with buckets of roses and tulips, a lavender garden with bees, the Luxembourg Garden’s green metal chairs and a pond of toy sailboats, a café with a red-striped awning, green booksellers’ boxes along the river, and the Eiffel Tower at dusk twinkling gold. Mimi is a small round macaron, plain vanilla cream at first, with a ruffled edge, round eyes and rosy cheeks; she gains one stripe at a time (pink, lavender, green, chocolate brown, sky blue, gold) until she is a rainbow. Chef Gaston is round with a curly mustache and a very tall white hat that keeps falling off. The pigeon is plump and grey and ends up with two bright green feet. Lumi is a small orange fox with a white-tipped tail. Palette: pastel rainbow on cream, with Paris-roof grey. Charming, bouncy and sweet.',
  scenes: [
    'A pastry case of colorful macarons; plain cream Mimi in the middle row.',
    'Children pointing at the pink and green ones; Mimi sighing.',
    'Mimi rolling out the door; Chef Gaston’s tall hat falling; a pigeon, the child and Lumi chasing.',
    'The flower market by the river; a rose petal painting Mimi’s first pink stripe.',
    'A lavender garden full of bees; Mimi gaining a purple stripe.',
    'Green park chairs with a WET PAINT sign; the pigeon with two green feet.',
    'A café cup tipping; a chocolate splash on Mimi; the chef fixing his hat.',
    'An artist by the river dabbing blue on Mimi; green booksellers’ boxes behind.',
    'Dusk by the Eiffel Tower; striped Mimi sniffling; the pigeon landing beside her.',
    'The child kneeling and Lumi nuzzling Mimi, who brightens.',
    'The Eiffel Tower twinkling gold; Chef Gaston, hat tied on, dusting gold onto Mimi.',
    'Rainbow Mimi as the star of the shop window; the green-footed pigeon visiting.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'Where should {name} look for Mimi first: by the flowers or by the river?',
      options: [
        {
          icon: '🌷',
          label: 'By the flowers',
          line: '“By the flowers!” calls {name}. And there she goes!',
        },
        {
          icon: '🌊',
          label: 'By the river',
          line: '“By the river!” calls {name}. And there she goes!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Mimi is sad. What should {name} tell her?',
      options: [
        {
          icon: '🌈',
          label: 'You’re a rainbow',
          line: '“Mimi, you’re a rainbow,” says {name}.',
        },
        {
          icon: '💛',
          label: 'You’re wonderful',
          line: '“Mimi, you’re wonderful,” says {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
