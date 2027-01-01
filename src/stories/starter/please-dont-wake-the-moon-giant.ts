import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shh… a giant sleeps.',
  'My slipper! Up there!',
  'Softly, {name}. Softly.',
  'Squeak! Shh, comet.',
  'Luna’s nose… tickle…',
  'Hooo… a snore.',
  'She hugs my slipper.',
  'Gently… gently…',
  'Ah… tchoo. Tiny!',
  'Plop. Got it!',
  'Slide home… shh.',
  'Goodnight, Moon Giant.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Shh! Can you whisper? The Moon Giant is asleep up in the sky. She’s very, very big. We don’t want to wake her up.',
  '{name} kicked off a slipper at bedtime. Oops! It went out the window and way up into the sky. Now the Moon Giant has it!',
  'So {name} and Luna the star pup walk across the stars to get it. They walk very softly. Shh.',
  'Squeak! A little comet flies by. It’s so loud! Let’s whisper to it. “Shh, little comet.” Good! Now it’s quiet.',
  'Oh no! Some stardust is by Luna’s nose. It makes her want to sneeze! Don’t sneeze, Luna! You’ll wake the giant!',
  'Hooo! The Moon Giant is snoring. When she snores, little clouds come out of her mouth! Hold on to a star until they float by!',
  'There’s the slipper! The giant is hugging it like a teddy bear. She looks so cozy.',
  'How can {name} get it back? If {name} pulls on it, the giant will wake up. {name} has to be very, very gentle.',
  'The stardust floats up to Luna’s nose. Ah, ah, choo! It’s only a little sneeze. The giant doesn’t wake up! She just smiles and rolls over.',
  'When she rolls over, she lets go of the slipper! Down, down it comes. Plop! {name} catches it.',
  'Now it’s time to go home. They slide down on the light from the moon. They go in the window and into bed.',
  'The Moon Giant is still asleep. Now it’s time for you to sleep, too. Goodnight, Moon Giant. Goodnight, Luna. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Shh. Can you whisper this page? Good. Up across the whole sky, the Moon Giant is taking a nap.',
  'At bedtime, {name} kicked off a slipper, and it flew right out the window. Always the left one. Now it’s up there, with her.',
  'So across the stars go {name} and Luna the star pup. Softly, softly. Walk your fingers with them, very gently.',
  'Squeak! A little comet zooms by, squeaking like a new shoe. Whisper to it: “Shh, little comet.” It slows down and wags.',
  'Oh no. Stardust is floating near Luna’s nose. Luna always sneezes when she’s excited. Hold it, Luna. Hold it.',
  'Hooo… The Moon Giant snores, and out come little round clouds, like O’s. Hold on to a star until they drift by. A snore that big makes its own weather.',
  'And there is the slipper, tucked under her chin. The Moon Giant is hugging it like a teddy. She looks so cozy.',
  'How can {name} get it back without waking her? Not a pull. Not a tug. Something gentle. Something very, very gentle.',
  'The stardust floats up… right to Luna’s nose. Ah… ah… tchoo! The tiniest sneeze. The giant smiles in her sleep and turns over. And when she turns over, her arms let go.',
  'And the slipper tumbles down, slowly, slowly, past a star, past a comet… plop. Right into {name}’s hands.',
  'Now home. Slide down a moonbeam, quiet as a feather, all the way back through the window and into bed.',
  'Slipper on the floor. Luna curled up. Moon Giant still dreaming. Goodnight, Moon Giant. Goodnight, Luna. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Shh. Can you read this page in a whisper? Good. Just like that. Because up across the whole night sky, from one side to the other, the Moon Giant is taking a nap.',
  'At bedtime, {name} kicked off a slipper, and it flew right out of the open window. It’s always the left one. And now that slipper is up there, somewhere, with her.',
  'So across the stars go {name} and Luna the star pup, from one twinkle to the next. Softly, softly. Walk your fingers across the page with them, very, very gently.',
  'Squeak! A little comet zooms by, squeaking like a brand-new shoe. Whisper to it, nice and kind: “Shh, little comet.” The comet slows down, wags its sparkly tail and tiptoes too.',
  'Oh no. A puff of stardust is floating near Luna’s nose. Luna always sneezes when she’s excited, and Luna is very excited. Hold it, Luna. Hold it. Hold it…',
  'Hooo… The Moon Giant snores, and out come little round clouds, like O’s, drifting by. Hold on to a star until they pass. Hooo… there goes another one.',
  'And there is the slipper, tucked under her chin. The Moon Giant is hugging it like a little teddy. She hugs whatever floats by when she sleeps. She looks so cozy.',
  'How can {name} get the slipper back without waking her? Not a pull. Not a tug. Not a poke. It has to be something gentle. Something very, very gentle.',
  'The stardust floats up… and up… right to Luna’s nose. Ah… ah… tchoo! The tiniest sneeze in the sky. The Moon Giant smiles in her sleep, sighs, and turns over.',
  'And the slipper tumbles down, slowly, slowly, past a star, past the comet, past a little round cloud… plop. It lands right in {name}’s two waiting hands.',
  'Now home. Slide down a long silver moonbeam, quiet as a feather, quiet as a yawn, all the way back through the window and into a warm, soft bed.',
  'Slipper on the floor. Luna curled up at the end of the bed. Moon Giant still dreaming, still smiling. Goodnight, Moon Giant. Goodnight, Luna. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Shh. Can you read this page in a whisper? Good. Just like that. Because up across the whole night sky, from one side to the other, the Moon Giant is taking a long, cozy nap, and we must not wake her.',
  'At bedtime, {name} kicked off a slipper, a little too hard, and it flew right out of the open window. It’s always the left one. And now that slipper is up there, somewhere, with her.',
  'So across the stars go {name} and Luna the star pup, from one twinkle to the next, like stepping stones in a dark pond. Softly, softly. Walk your fingers across the page with them, very gently.',
  'Squeak! A little comet zooms by, squeaking like a brand-new shoe on a shiny floor. Whisper to it, nice and kind: “Shh, little comet.” The comet slows down, wags its sparkly tail and tiptoes too.',
  'Oh no. A puff of stardust is floating near Luna’s nose. Luna always sneezes when she’s excited, and right now Luna is very, very excited. Hold it, Luna. Hold it. Hold it…',
  'Hooo… The Moon Giant snores, and out come little round clouds, like O’s, drifting by as slow as bubbles. Hold on to a star until they pass. Hooo… there goes another one.',
  'And there is the slipper, tucked under her chin. The Moon Giant is hugging it like a little teddy. She always hugs whatever floats by when she sleeps: clouds, birds, once a kite. She looks so cozy.',
  'How can {name} get the slipper back without waking her? Not a pull. Not a tug. Not a poke, not even a tiny one. It has to be something gentle. Something very, very gentle.',
  'The stardust floats up… and up… right to Luna’s nose. Ah… ah… tchoo! The tiniest sneeze in the whole sky. It tickles the Moon Giant’s ear. She smiles in her sleep, sighs, and turns over.',
  'And the slipper tumbles down, slowly, slowly, past a star, past the comet, past a little round snore cloud… plop. It lands right in {name}’s two waiting hands. Not a sound. Well done.',
  'Now home. Slide down a long silver moonbeam, quiet as a feather, quiet as a yawn, all the way back through the window and into a warm, soft bed with the covers turned down.',
  'Slipper on the floor, next to the other one. Luna curled up at the end of the bed. Moon Giant still dreaming, still smiling. Goodnight, Moon Giant. Goodnight, Luna. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Shh. Can you read this page in a whisper? Good. Just like that, soft as a sock. Because up across the whole night sky, from one side to the other, the Moon Giant is taking a long, cozy nap, and we must not wake her.',
  'At bedtime, {name} kicked off a slipper, a little bit too hard, and it flew right out of the open window and up into the dark. It’s always the left one. And now that slipper is up there, somewhere, with her.',
  'So across the stars go {name} and Luna the star pup, from one twinkle to the next, like stepping stones across a dark, still pond. Softly, softly. Walk your fingers across the page with them, very, very gently.',
  'Squeak! A little comet zooms by, squeaking like a brand-new shoe on a shiny floor. Whisper to it, nice and kind: “Shh, little comet.” The comet slows right down, wags its sparkly tail and tiptoes along behind them.',
  'Oh no. A puff of glittery stardust is floating near Luna’s nose. Luna always sneezes when she’s excited, and right now Luna is very, very excited. Hold it, Luna. Hold it. Hold it… Phew. Not yet.',
  'Hooo… The Moon Giant snores, and out come little round clouds, like O’s, drifting by as slow as bubbles in a bath. Hold on tight to a star until they pass. Hooo… there goes another one. That one is a bit wobbly.',
  'And there is the slipper, tucked under her chin. The Moon Giant is hugging it like a little teddy. She always hugs whatever floats by when she sleeps: clouds, sleepy birds, once a runaway kite. She looks so cozy.',
  'How can {name} get the slipper back without waking her? Not a pull. Not a tug. Not a poke, not even a tiny one with one finger. It has to be something gentle. Something very, very, very gentle.',
  'The stardust floats up… and up… right to Luna’s nose. Ah… ah… tchoo! The tiniest sneeze in the whole sky, no bigger than a hiccup. It tickles the Moon Giant’s ear. She smiles in her sleep, sighs a long sigh, and turns over.',
  'And the slipper tumbles down, slowly, slowly, past a star, past the comet, past a little round snore cloud… plop. It lands right in {name}’s two waiting hands. Not a sound. Not a squeak. Well done, both of you.',
  'Now home. Slide down a long silver moonbeam, quiet as a feather, quiet as a yawn, quiet as snow, all the way back through the window and into a warm, soft bed with the covers already turned down.',
  'Slipper on the floor, right next to the other one. Luna curled up at the end of the bed, nose tucked in. Moon Giant still dreaming, still smiling. Goodnight, Moon Giant. Goodnight, Luna. Goodnight, {name}.',
];

export default {
  id: 'please-dont-wake-the-moon-giant',
  title: 'Please Don’t Wake the Moon Giant',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'slow-down'],
  blurb:
    '{name}’s slipper has flown up to the sleeping Moon Giant. Whisper every page, shush a squeaky comet and help Luna the star pup hold in a sneeze as you tiptoe across the stars to get it back.',
  lesson: 'Gentle and quiet can do what pulling and pushing can’t.',
  artStyle:
    'Hushed ink-and-wash night pictures: soft indigo and midnight-blue washes, silver-white gouache stars and thin, trembling pencil lines, with tiny warm touches of lamp-gold. The Moon Giant is a vast, gentle, pearly-white sleeper stretched across the sky, round cheeks, closed crescent eyes, a soft smile and long silvery hair that becomes the Milky Way, hugging a small pink fluffy slipper under her chin. Luna is a small grey wolf pup with a glowing gold star on her head; a small comet with a sparkly wagging tail; little O-shaped snore clouds drifting by. Calm, slow and cozy, never scary.',
  scenes: [
    'The Moon Giant asleep across the whole night sky, smiling.',
    'A small pink slipper flying out of a bedroom window into the stars.',
    'The child and Luna tiptoeing across stepping-stone stars.',
    'A little comet slowing down, wagging its sparkly tail.',
    'A puff of stardust floating toward Luna’s nose.',
    'Round O-shaped snore clouds drifting past; the child holding a star.',
    'The slipper tucked under the Moon Giant’s chin like a teddy.',
    'The child and Luna close by, thinking how to be gentle.',
    'Luna’s tiny sneeze; the Moon Giant smiling and turning over.',
    'The slipper drifting down into the child’s hands.',
    'The child and Luna sliding down a silver moonbeam to a window.',
    'The child asleep in bed, slippers together, Luna curled up, the giant dreaming.',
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
      ask: 'How should {name} cross the stars: on tippy toes or on soft cloud steps?',
      options: [
        {
          icon: '🦶',
          label: 'Tippy toes',
          line: '{name} goes on tippy, tippy toes. Hush…',
        },
        {
          icon: '☁️',
          label: 'Cloud steps',
          line: '{name} steps on soft little clouds, one by one. Hush…',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What gentle thing should {name} do: hum a lullaby or blow a soft breeze?',
      options: [
        {
          icon: '🎵',
          label: 'Hum a lullaby',
          line: '{name} hums the softest lullaby. Mmm… mmm… The stardust starts to float.',
        },
        {
          icon: '🌬️',
          label: 'Blow a breeze',
          line: '{name} blows a soft, warm breeze. Hhhh… The stardust starts to float.',
        },
      ],
    },
  ],
} satisfies StarterStory;
