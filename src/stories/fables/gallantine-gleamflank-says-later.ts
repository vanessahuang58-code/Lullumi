import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Rumble! Hungry, {name}.',
  'Munch, munch. Swish.',
  'Bite? “LATER!”',
  'PFFT! Bawk! Meh!',
  'Twirl, twirl! “Later.”',
  'Later, later, later!',
  'Tiny now? PFFT!',
  'YANK! Stuck!',
  'Nibble… POP!',
  'Munch! Bawk! Meh!',
  'Clip-clop, show!',
  'Now! PFFT! Yum, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is on a farm. RUMBLE! What’s that? It’s Tumpy the little donkey’s tummy. He’s so hungry!',
  'Gallantine is a big white horse. He has a full bag of oats. Munch, munch, munch! He brushes his pretty tail.',
  '“Can I have one bite, please?” asks Tumpy. “LATER!” says Gallantine. “I’ll give you a whole sack after the horse show!”',
  'PFFT! goes Tumpy. The hen wants a ride. The goat wants a ribbon. Gallantine told them “later” too!',
  'Tumpy does a spin for him. “Later,” says Gallantine. Tumpy sings a song for him. Hee-haw! “Later,” says Gallantine.',
  '{name} counts. Gallantine said “later” seven times! “Is one bite a lot?” asks {name}. “No,” says Gallantine. “It’s tiny.”',
  '“You won’t give me one tiny bite now,” says Tumpy. “So I don’t think you’ll give me a big sack later!” PFFT!',
  'Gallantine walks off. YANK! Oh no! He tied his own tail to the fence! “Help me! Not later! NOW!”',
  'Tumpy comes to help him right away. Nibble, nibble, tug, tug… POP! He’s free!',
  '“You didn’t say later,” says Gallantine. So he shares right now! Oats for Tumpy! A ride for the hen! A ribbon for the goat!',
  'They all go to the show. Gallantine’s tail is a big mess. But he doesn’t care! He’s with his friends.',
  '“Do you want more oats, Tumpy?” “Later?” asks Tumpy. “NOW!” says Gallantine. Munch, munch! {name} gets a bite too.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'RUMBLE! On Meadowlark Farm, Tumpy the little donkey has a hungry tummy. {name} can hear it from the gate.',
  'Over the fence, Gallantine Gleamflank, the big white show horse, munches a bulging bag of oats. Munch, munch. Swish goes his brush.',
  '“One bite, please?” asks Tumpy. “LATER!” says Gallantine. “After the Silver Meadow Show, I shall give you a WHOLE SACK!”',
  'PFFT! Tumpy blows a raspberry. Behind him wait a hen promised a ride later and a goat promised a ribbon later. Bawk. Meh.',
  'Tumpy does a twirl. Tap, tap, spin! “Later.” Tumpy sings a funny song. Hee-haw! “Later,” says Gallantine, braiding his tail.',
  '{name} counts the laters. One, two, three… SEVEN! “How big is the sack?” “ENORMOUS!” “How big is one bite?” “Tiny.”',
  'Tumpy folds his ears. “If you won’t give one tiny bite now, I don’t believe in an enormous sack later.” PFFT!',
  'Gallantine sniffs and trots off. YANK! He braided his tail right onto the fence post! “Help! Later… I mean NOW!”',
  'Nibble, nibble, tug, tug… POP! Tumpy frees the tail with his teeth. Gallantine sits down in the hay. Flump.',
  'Gallantine tips out his nosebag. Oats for Tumpy, right now! A ride for the hen. A ribbon for the goat. Munch! Bawk! Meh!',
  'Clip-clop, off to the Show they go. Gallantine’s tail is a frizzy mess. “Best day ever,” he says.',
  '“More oats, Tumpy?” asks Gallantine. “Later?” asks Tumpy. “NOW!” Munch, munch, PFFT! {name} gets a bite too.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'RUMBLE! RUMBLE! On Meadowlark Farm, Tumpy the little donkey has a very hungry tummy. His tufty mane sticks straight up like a paintbrush. {name} can hear Tumpy’s tummy from the gate.',
  'Over the fence, Gallantine Gleamflank, the big white show horse, munches from a bulging bag of oats. Munch, munch. Swish, swish goes his brush. Today is the Silver Meadow Show.',
  '“One bite, please?” asks Tumpy, with his best big eyes. “LATER!” says Gallantine grandly. “After the Show, little one, I shall give you a WHOLE SACK of oats!”',
  'PFFT! Tumpy blows a raspberry. Behind him wait a hen promised a ride later and a goat promised a ribbon later. They’ve waited since Monday. Bawk. Meh.',
  'Tumpy does a twirl. Tap, tap, spin! “Later.” Tumpy sings a funny song. Hee-haw! “Later,” says Gallantine, braiding ribbons into his long white tail without looking up.',
  '{name} counts the laters. One, two, three… SEVEN! Then {name} asks a question. “How big is the sack?” “ENORMOUS!” “And how big is one bite?” “Oh, tiny.”',
  'Tumpy folds his ears and stamps a hoof. “If you won’t give me one tiny bite now, I don’t believe in your enormous sack later!” PFFT! The hen nods. Bawk! The goat nods. Meh!',
  'Gallantine sniffs and turns to trot off to the Show. YANK! Oh dear. He has braided his tail right onto the fence post! “Help! Later… I mean NOW! Please!”',
  'Nibble, nibble, tug, tug, wiggle… POP! Tumpy frees the tail with his teeth, one ribbon at a time. Gallantine wobbles and sits down in the hay. Flump.',
  'Gallantine is quiet for a moment. Then he tips out his nosebag. Oats for Tumpy, right now! A ride for the hen, right now! A ribbon for the goat! Munch! Bawk! Meh!',
  'Clip-clop, clip-clop, off to the Show they all go. Gallantine’s tail is a frizzy, nibbled mess. He doesn’t win a rosette. “Best day ever,” he says, and he means it.',
  '“More oats, Tumpy?” asks Gallantine. “Later?” asks Tumpy, with a cheeky grin. “NOW!” says Gallantine. Munch, munch, PFFT! And {name} gets a crunchy bite too.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'RUMBLE! RUMBLE! On Meadowlark Farm, Tumpy the little donkey has a very hungry tummy. His tufty mane sticks straight up like a paintbrush. {name} can hear Tumpy’s tummy all the way from the gate.',
  'Over the fence, Gallantine Gleamflank, the big white show horse, munches from a bulging bag of oats. Munch, munch, munch. Swish, swish goes his brush through his shiny mane. Today is the Silver Meadow Show.',
  '“One bite, please?” asks Tumpy, with his best, biggest eyes. “LATER!” says Gallantine grandly, still munching. Crunch. “After the Show, little one, I shall give you a WHOLE SACK of oats!”',
  'PFFT! Tumpy blows a big raspberry. Behind him wait a hen who was promised a ride later and a goat who was promised a ribbon later. They’ve been waiting since Monday. Bawk. Meh.',
  'Tumpy does a twirl. Tap, tap, spin! “Later.” Tumpy sings a funny song. Hee-haw! “Later,” says Gallantine, braiding ribbons into his long white tail without even looking up. Braid, braid, braid.',
  '{name} counts the laters on both hands. One, two, three… SEVEN! Then {name} asks a question. “How big is the sack?” “ENORMOUS!” “And how big is one bite?” “Oh, tiny. Why?”',
  'Tumpy folds his ears and stamps a little hoof. “If you won’t give me one tiny bite now, I don’t believe in your enormous sack later!” PFFT! The hen nods. Bawk! The goat nods. Meh!',
  'Gallantine sniffs, lifts his nose and turns to trot off to the Show. YANK! Oh dear. He has braided his own tail right onto the fence post! “Help! Later… I mean NOW! Please!”',
  'Nibble, nibble, tug, tug, wiggle, wiggle… POP! Tumpy frees the tail with his teeth, one ribbon at a time. Gallantine wobbles, totters and sits down in the hay. Flump. A hen feather floats down.',
  'Gallantine is quiet for a long moment. Then he tips out his nosebag. Oats for Tumpy, right now! A ride for the hen, right now! A ribbon for the goat, right now! Munch! Bawk! Meh!',
  'Clip-clop, clip-clop, off to the Show they all go together. Gallantine’s tail is a frizzy, nibbled mess. He doesn’t win a single rosette. “Best day ever,” he says, and he really means it.',
  '“More oats, Tumpy?” asks Gallantine. “Later?” asks Tumpy, with a very cheeky grin. “NOW!” says Gallantine, laughing. Munch, munch, PFFT! And {name} gets a big crunchy bite too. Right now.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'RUMBLE! RUMBLE! On Meadowlark Farm, Tumpy the little donkey has a very hungry tummy. His tufty mane sticks straight up like a paintbrush, and his ears twitch at every crunch. {name} can hear Tumpy’s tummy all the way from the gate.',
  'Over the fence, Gallantine Gleamflank, the big white show horse, munches from a bulging bag of oats. Munch, munch, munch. Swish, swish goes his brush through his shiny mane. Today is the Silver Meadow Show, and he plans to win.',
  '“One bite, please?” asks Tumpy, with his best, biggest, roundest eyes. “LATER!” says Gallantine grandly, still munching. Crunch. “After the Show, little one, I shall give you a WHOLE SACK of oats. An enormous one!”',
  'PFFT! Tumpy blows a big, wet raspberry. Behind him wait a hen who was promised a ride later and a goat who was promised a ribbon later. They’ve been waiting since Monday. Bawk. Meh. The hen has brought a snack.',
  'Tumpy does a twirl. Tap, tap, spin! “Later.” Tumpy sings a funny song. Hee-haw! “Later,” says Gallantine, braiding ribbons into his long white tail without even looking up. Braid, braid, braid. He is very good at braiding.',
  '{name} counts the laters on both hands. One, two, three, four… SEVEN! Then {name} asks a question. “How big is the sack?” “ENORMOUS!” “And how big is one bite?” “Oh, tiny,” says Gallantine. “Why do you ask?”',
  'Tumpy folds back his ears and stamps a little hoof. “If you won’t give me one tiny bite now, I don’t believe in your enormous sack later!” PFFT! The hen nods. Bawk! The goat nods. Meh! Even a passing beetle nods.',
  'Gallantine sniffs, lifts his nose high and turns to trot off to the Show. YANK! Oh dear. All that braiding without looking, and he has braided his own tail right onto the fence post! “Help! Later… I mean NOW! Please!”',
  'Nibble, nibble, tug, tug, wiggle, wiggle… POP! Tumpy frees the tail with his teeth, one ribbon at a time, very carefully. Gallantine wobbles, totters and sits down in the hay. Flump. A hen feather floats gently down onto his nose.',
  'Gallantine is quiet for a long moment. Then he tips out his nosebag. Oats for Tumpy, right now! A ride for the hen, right now! A ribbon for the goat, right now! Munch! Bawk! Meh! Nobody has to wait till Monday.',
  'Clip-clop, clip-clop, off to the Show they all go together, the hen riding high. Gallantine’s tail is a frizzy, nibbled mess. He doesn’t win a single rosette. “Best day ever,” he says, and he really, truly means it.',
  '“More oats, Tumpy?” asks Gallantine. “Later?” asks Tumpy, with a very cheeky grin. “NOW!” says Gallantine, laughing his big horsey laugh. Munch, munch, PFFT! And {name} gets a big crunchy bite too. Right now, of course.',
];

export default {
  id: 'gallantine-gleamflank-says-later',
  title: 'Gallantine Gleamflank Says LATER (PFFT!)',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'mischief',
  touches: ['cheeky-and-patient', 'counting-along'],
  source: { tale: 'The Ass and the Horse', origin: 'Aesop’s Fables (Townsend no. 285)' },
  blurb:
    'Gallantine the show horse will give Tumpy the donkey an ENORMOUS sack of oats. Later. He has also promised the hen a ride and the goat a ribbon. Later. {name} counts seven laters and asks one tiny question, and then Gallantine finds out what he has been braiding his tail to.',
  lesson: 'One small kindness now is worth more than a big promise for later.',
  artStyle:
    'Lively, scribbly crayon and colored-pencil art on warm cream paper, with big expressive shapes, lots of hand-lettered sound words (RUMBLE, PFFT, YANK, POP) and bouncy motion lines: Meadowlark Farm on a breezy morning, a wobbly wooden fence, a haystack, buttercups and a winding lane to the Silver Meadow Show with bunting and a striped tent. Palette of hay gold, grass green, sky blue and ribbon red. Tumpy is a small, round, dusty-brown donkey foal with a cream nose, huge dark eyes and a tufty black mane that sticks straight up like a paintbrush; when he blows a raspberry his cheeks puff and his lips flap. Gallantine Gleamflank is a very tall, gleaming white show horse with a long flowing mane, a brush always in his mouth or hoof, a bulging green nosebag of oats, and a long white tail braided with red and gold ribbons. The hen is speckled and carries a tiny snack in a leaf; the goat is shaggy and hopeful. Cheeky, warm and very physical.',
  scenes: [
    'Morning on Meadowlark Farm: Tumpy at the fence with a huge RUMBLE coming out of his tummy; the child at the gate holding ears.',
    'Gallantine, tall and gleaming, munching from a bulging nosebag and brushing his mane; oats flying everywhere but Tumpy’s way.',
    'Tumpy with enormous pleading eyes; Gallantine waving a hoof grandly: LATER!',
    'Tumpy blowing a raspberry; behind him a speckled hen and a shaggy goat in a patient queue, a calendar on the fence showing Monday crossed out.',
    'Tumpy twirling and singing hee-haw; Gallantine not looking, braiding ribbons into his long white tail, which drapes over the fence post.',
    'The child counting laters on both hands, seven fingers up; Gallantine showing ENORMOUS with his hooves, then tiny.',
    'Tumpy with ears folded, stamping; the hen, the goat and a little beetle all nodding.',
    'Gallantine trotting off and YANK: his braided tail tied tight to the fence post, his eyes wide.',
    'Tumpy nibbling ribbons free; POP; Gallantine sitting down in the hay with a feather on his nose.',
    'Gallantine tipping out his nosebag: oats for Tumpy, the hen on his back, a red ribbon on the goat.',
    'Everyone clip-clopping down the lane to the Show; Gallantine’s tail a frizzy nibbled mess; no rosette and a huge smile.',
    'Gallantine and Tumpy sharing oats; Tumpy grinning cheekily; the child crunching a bite too.',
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
      ask: 'What should Tumpy try next to get a bite, {name}: a wobbly handstand, or a knock-knock joke?',
      options: [
        {
          icon: '🤸',
          label: 'A wobbly handstand',
          line: 'Tumpy tries a wobbly handstand. Wobble, FLOP! “Later.”',
        },
        {
          icon: '🚪',
          label: 'A knock-knock joke',
          line: '“Knock, knock!” says Tumpy. “Later,” says Gallantine.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should Tumpy say to the stuck horse, {name}: “Right now!” or a cheeky “Later!”?',
      options: [
        {
          icon: '⚡',
          label: 'Right now!',
          line: '“Right now!” says Tumpy, and trots over.',
        },
        {
          icon: '😜',
          label: 'A cheeky “Later!”',
          line: '“Later!” says Tumpy. Then he grins and trots over.',
        },
      ],
    },
  ],
} satisfies StarterStory;
