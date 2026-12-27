import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, {name}!',
  'Stomp! Stomp! Flap!',
  'One leaf. Mine! MINE!',
  'CHOMP! The bell! Ow-ish.',
  'Clonk? Nap time? NO!',
  'Boing! Up, up!',
  'Wobble… THUMP!',
  'Achoo! Achoo! Achoo!',
  '{name} stomps. Stomp!',
  'Sway… yawn… flop.',
  'Zzz. Zzz. Zzz.',
  'Messy mats. Who cares? Zzz.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} helps at a day care for baby dinosaurs! Mrs. Fernsby is in charge. She has a very long neck, and she likes everything to be neat.',
  'Here come the babies! Stomp, stomp! That’s Nibs, a T-Rex. Thud, thud! Tuff and Tully have horns. Flap, flap! Little Skree.',
  'It’s snack time. There are lots of leaves to eat. But they all want the same big one! “Mine!” “MINE!”',
  'Baby Nibs has new teeth, so Nibs bites everything! CHOMP! Nibs bites the blocks. CHOMP! Nibs bites the nap bell. CHOMP! Nibs bites Mrs. Fernsby’s tail!',
  'It’s nap time. Mrs. Fernsby rings the bell. But Nibs bit it, so now it just goes clonk! Nobody hears it. They all keep jumping. Boing, boing!',
  'Then the babies climb up on Mrs. Fernsby! They sit on top of each other. Up, up, up!',
  'Wobble, wobble… THUMP! They all fall down on the soft mats. Mrs. Fernsby sighs. How will they ever nap?',
  'Then Mrs. Fernsby sneezes. Achoo! And all the babies sneeze too! Achoo! Achoo! Achoo! {name} sees that.',
  '“They do what we do!” says {name}. “Okay, everyone. Do what I do! Stomp, stomp! Wiggle, wiggle!” And they all do it!',
  'Now {name} goes slower and slower. Stretch… yaaawn… and FLOP. {name} lies down. All the babies lie down too!',
  'It worked! Zzz. The babies are all asleep. Nibs still has a block in his mouth!',
  'The mats are a big mess. But Mrs. Fernsby doesn’t mind. She fell asleep too! Zzz.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Ding-dong! {name} comes to help at Fern Hollow Dinosaur Day Care. Mrs. Fernsby, the very tall long-neck, likes her ferns in straight rows. “Hello, helper.”',
  'Here come the babies! Stomp, stomp! That’s Nibs, the baby T-Rex. Thud, thud! Tuff and Tully, the triceratops twins. Flap, flap! Little Skree.',
  'Snack time! There are lots of leaves, but everyone wants the SAME big leaf. Tug! Pull! “Mine!” “MINE!”',
  'Baby Nibs has new teeth, and new teeth make Nibs want to bite everything! CHOMP! There goes a block. CHOMP! There goes the nap bell. CHOMP! Mrs. Fernsby’s tail!',
  'Nap time! Mrs. Fernsby rings the nap bell. Clonk. (Nibs chewed it.) Nobody hears it. Nobody naps. Boing, boing, boing!',
  'Then Tuff climbs on Mrs. Fernsby. Tully climbs on Tuff. Nibs climbs on Tully. Skree sits on top. Up, up, up!',
  'The pile wobbles. Wobble… wobble… THUMP! Everyone lands on the mats in a heap. Mrs. Fernsby sighs a long, long sigh.',
  'Then Mrs. Fernsby sneezes. ACHOO! And {name} sees something funny. Achoo! Achoo! Achoo! Every baby sneezes too!',
  '“They copy!” says {name}. “Everybody, copy me!” Stomp, stomp! Wiggle, wiggle! Roar! The babies do it all.',
  'Then {name} goes slower. Sway… sway… stretch… yaaawn… and FLOP. Sway… stretch… yawn… flop, flop, flop, flop.',
  'Zzz-rawr-zzz. The whole nursery snores. Nibs is asleep with a block in his mouth, chomping very slowly.',
  'The loudest snore is Mrs. Fernsby’s, curled around everyone. The mats are crooked. The ferns are flat. She doesn’t mind one bit. Shhh, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Ding-dong! {name} comes to help for the day at Fern Hollow Dinosaur Day Care. Mrs. Fernsby, the very tall long-neck, bends her neck all the way down. She likes her ferns in very straight rows. “Hello, helper.”',
  'Here come the babies! Stomp, stomp! That’s Nibs, the baby T-Rex, with tiny arms and a big grin. Thud, thud! Tuff and Tully, the triceratops twins. Flap, flap! Little Skree, who never lands.',
  'Snack time! The basket is full of leaves, but everyone wants the SAME big, shiny leaf. Tug! Pull! Stretch! “Mine!” “No, MINE!” Skree just sits on it.',
  'Nibs has brand-new teeth, and brand-new teeth love to chomp. CHOMP goes a block! CHOMP goes the shiny nap bell! CHOMP goes Mrs. Fernsby’s tail! “Ow-ish,” she says, very patiently.',
  'Nap time! Mrs. Fernsby rings the nap bell. Clonk. (Nibs chewed it flat.) Nobody hears it, so nobody naps. Boing, boing, boing! Skree hangs upside down from the lamp.',
  'Then Tuff climbs up Mrs. Fernsby’s long neck. Tully climbs on Tuff. Nibs climbs on Tully. Skree flaps on top of the whole pile, like a hat. Up, up, up!',
  'The pile wobbles. Wobble… wobble… wibble… THUMP! Everybody lands on the mats in one big dinosaur heap. Mrs. Fernsby sighs a long, long, long-neck sigh.',
  'Then Mrs. Fernsby sneezes. ACHOO! And {name} notices something small and funny. Achoo! Achoo! Achoo! Achoo! Every single baby sneezes too, right after her!',
  '“They copy everything!” says {name}. “Okay, everybody, copy me!” Stomp, stomp! Wiggle, wiggle! Roar! Flap! The babies stomp and wiggle and roar, all together.',
  'Then {name} goes slower and slower. Sway… sway… stretch… yaaawn… and FLOP. The babies sway. They stretch. They yawn. Flop, flop, flop, flop.',
  'Zzz-rawr-zzz. Zzz-rawr-zzz. The whole nursery is snoring. Nibs is fast asleep with a block in his mouth, still chomping, very, very slowly.',
  'The loudest snore is Mrs. Fernsby’s, curled around everyone like a green scarf. The mats are crooked and the ferns are squashed, and she doesn’t mind one bit. Shhh, {name}. Tiptoe.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Ding-dong! {name} comes to help for the whole day at Fern Hollow Dinosaur Day Care. Mrs. Fernsby, the very tall long-neck, bends her neck all the way down from the ceiling. She likes everything neat: neat mats, neat ferns, neat rows. “Hello, helper.”',
  'Here come the babies! Stomp, stomp! That’s Nibs, the baby T-Rex, with tiny arms and a big toothy grin. Thud, thud! Tuff and Tully, the triceratops twins. Flap, flap, flap! Little Skree, who never, ever lands.',
  'Snack time! The basket is full of fresh green leaves, but everyone wants the SAME big, shiny leaf. Tug! Pull! Stretch! “Mine!” “No, MINE!” While they argue, Skree just sits on it.',
  'Nibs has brand-new teeth, and brand-new teeth love to chomp. CHOMP goes a block! CHOMP goes the shiny nap bell! CHOMP goes Mrs. Fernsby’s tail! “Ow-ish,” she says, very, very patiently.',
  'Nap time! Mrs. Fernsby lays out the mossy mats, in neat rows, and rings the nap bell. Clonk. (Nibs chewed it flat.) Nobody hears it, so nobody naps. Boing, boing, boing!',
  'Then Tuff climbs up Mrs. Fernsby’s long neck. Tully climbs on Tuff. Nibs climbs on Tully, chomping a pillow. Skree flaps on top of the whole pile, like a flappy little hat. Up, up, up!',
  'The pile wobbles. Wobble… wobble… wibble… THUMP! Everybody lands on the mats in one big, happy dinosaur heap. Mrs. Fernsby sighs a long, long, extremely long-neck sigh.',
  'Then a fern tickles Mrs. Fernsby’s nose. ACHOO! And {name} notices something small and funny. Achoo! Achoo! Achoo! Achoo! Every single baby sneezes too, one after the other, just like her!',
  '“They copy everything!” says {name}. “Okay, everybody, copy me!” Stomp, stomp! Wiggle, wiggle! Roar! Flap! The babies stomp and wiggle and roar and flap, all together, all in a row.',
  'Then {name} goes slower and slower, softer and softer. Sway… sway… stretch… yaaawn… and FLOP onto a mat. The babies sway. They stretch. They yawn enormous yawns. Flop, flop, flop, flop.',
  'Zzz-rawr-zzz. Zzz-rawr-zzz. The whole nursery is snoring. Nibs is fast asleep with a block in his mouth, still chomping, very, very slowly, like a sleepy little nutcracker.',
  'And the loudest snore of all? Mrs. Fernsby’s, curled around everyone like a big green scarf. The mats are crooked, the ferns are squashed, and she doesn’t mind one bit. Shhh, {name}. Tiptoe out.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Ding-dong! {name} comes to help for the whole day at Fern Hollow Dinosaur Day Care, the only nursery with a ceiling high enough for the teacher. Mrs. Fernsby, the very tall long-neck, bends her neck all the way down. She likes everything neat: neat mats, neat ferns, neat rows. “Hello, helper. Good luck.”',
  'Here come the babies! Stomp, stomp! That’s Nibs, the baby T-Rex, with tiny arms and a big toothy grin. Thud, thud! Tuff and Tully, the triceratops twins, who bump horns to say hello. Flap, flap, flap! Little Skree, who never, ever lands.',
  'Snack time! The basket is overflowing with fresh green leaves, but everyone wants the SAME big, shiny leaf on top. Tug! Pull! Stretch! “Mine!” “No, MINE!” And while the others argue, Skree quietly sits on it.',
  'Nibs has brand-new teeth, and brand-new teeth love to chomp. CHOMP goes a wooden block! CHOMP goes the shiny nap bell! CHOMP goes the very tip of Mrs. Fernsby’s tail! “Ow-ish,” she says, very, very patiently, and rubs it.',
  'Nap time! Mrs. Fernsby lays out the mossy mats in perfectly neat rows and rings the nap bell. Clonk. (Nibs chewed it flat.) Nobody hears it, so nobody naps. Boing, boing, boing! Skree hangs upside down from the lamp and squeaks like a shoe.',
  'Then Tuff climbs up Mrs. Fernsby’s long neck. Tully climbs on Tuff. Nibs climbs on Tully, chomping a pillow on the way. And Skree flaps down on top of the whole teetering pile, like a flappy little hat. Up, up, up!',
  'The pile wobbles. Wobble… wobble… wibble… THUMP! Everybody lands on the mats in one big, happy, tangled dinosaur heap. Mrs. Fernsby sighs a long, long, extremely long-neck sigh that seems to go on for a minute.',
  'Then a feathery fern tickles Mrs. Fernsby’s nose. ACHOO! And {name} notices something small and funny. Achoo! Achoo! Achoo! Achoo! Every single baby sneezes too, one after the other, exactly the way she did, even Skree.',
  '“They copy everything!” says {name}, eyes wide. “Okay, everybody, copy me!” Stomp, stomp! Wiggle, wiggle! Roar! Flap! The babies stomp and wiggle and roar and flap, all together, all in a row, as loud as a thunderstorm.',
  'Then {name} goes slower and slower, softer and softer, like a music box winding down. Sway… sway… stretch… yaaawn… and FLOP onto a mat. The babies sway. They stretch. They yawn enormous yawns. Flop, flop, flop, flop.',
  'Zzz-rawr-zzz. Zzz-rawr-zzz. The whole nursery is snoring in a gentle, rumbly chorus. Nibs is fast asleep with a block in his mouth, still chomping, very, very slowly, like a sleepy little nutcracker who is nearly out of nuts.',
  'And the loudest snore of all? Mrs. Fernsby’s, curled around everyone like a big green scarf. The mats are crooked, the ferns are squashed flat, and she doesn’t mind one bit. Shhh, {name}. Tiptoe out. That sneaky dance is called the Dino Dance-Nap now.',
];

export default {
  id: 'dinosaur-day-care',
  title: 'Dinosaur Day Care',
  mood: 'daytime',
  genre: 'funny',
  voice: 'mischief',
  touches: ['cheeky-and-patient', 'pile-up'],
  blurb:
    '{name} helps for a day at a day care for baby dinosaurs, where nobody naps, everybody wants the same leaf and baby Nibs chomps everything in sight.',
  lesson: 'Little ones copy what they see, so showing calm is the best way to share it.',
  artStyle:
    'Chunky, bright crayon-and-gouache picture-book art with thick, wobbly outlines and lots of motion lines and big hand-lettered sound words (STOMP, CHOMP, THUMP) bursting across the pages. A cozy prehistoric nursery with a very high ceiling, round windows full of giant ferns, mossy green nap mats, fern pillows, a basket of leaves and a hanging lamp shaped like a seed pod. Mrs. Fernsby is an enormous, soft sage-green long-neck dinosaur with pale freckles and kind, sleepy eyes. Nibs is a small tangerine baby T-Rex with tiny arms and a toothy grin; Tuff and Tully are round lilac triceratops twins with stubby horns; Skree is a tiny sky-blue flyer with stretchy wings. Palette of leaf greens, tangerine, lilac and warm cream, slapstick and gentle, never scary.',
  scenes: [
    'Mrs. Fernsby, beside her ferns in neat rows, bending down to greet {name}.',
    'The babies arriving: Nibs stomping, the twins bumping horns, Skree flapping.',
    'Everyone tugging the same big shiny leaf; Skree sitting on it.',
    'Nibs chomping a block, the shiny nap bell and the tip of Mrs. Fernsby’s tail.',
    'Nap mats empty; babies bouncing and Skree upside down from the lamp.',
    'A tall pile of babies on Mrs. Fernsby’s neck, Skree on top like a hat.',
    'The pile toppling with a giant THUMP onto the mats.',
    'Mrs. Fernsby sneezing and every baby sneezing in a row; {name} noticing.',
    '{name} leading a stomping, wiggling dance with every baby copying.',
    '{name} and the babies swaying and yawning, flopping onto mats.',
    'The whole nursery asleep, Nibs with a block in his mouth.',
    'Mrs. Fernsby curled around the sleeping babies on crooked mats; {name} tiptoeing out.',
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
      ask: 'How should {name} fix the leaf fight: tear it into pieces, or pick more leaves?',
      options: [
        {
          icon: '🍃',
          label: 'Tear it into pieces',
          line: '{name} tears the big leaf into four pieces. Munch, munch, gone!',
        },
        {
          icon: '🌿',
          label: 'Pick more leaves',
          line: '{name} hands out four big leaves. Munch, munch, gone!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} start the copy dance: a big stomp, or a tail wiggle?',
      options: [
        {
          icon: '🦶',
          label: 'A big stomp',
          line: '{name} starts with one giant STOMP!',
        },
        {
          icon: '🦖',
          label: 'A tail wiggle',
          line: '{name} starts with a wiggle-waggle, like a tail!',
        },
      ],
    },
  ],
} satisfies StarterStory;
