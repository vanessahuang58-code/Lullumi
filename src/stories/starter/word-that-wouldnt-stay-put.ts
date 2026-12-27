import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Say it loud: BLORP!',
  'Oh no! It jumped!',
  'Cat says, “BLORP.”',
  'Toast says BLORP!',
  'Teapot: BLORRRP!',
  'Come back, BLORP!',
  'A sentence net!',
  'Swish! Missed!',
  'It slips out!',
  '{name} reads it softly.',
  'Meow. Phew.',
  'Bye-bye, BLORP!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hello. I am a book. I have no silly words in me. Well, I have one. Read this word, and read it LOUD: BLORP.',
  'Oh no! That was too loud! You woke the word up. It wiggles. It jumps right off my page!',
  'Now BLORP is loose in the house! It gets into everything. Admiral the cat tries to say meow. “BLORP!” Admiral is mad.',
  'Ding! The toast pops up. It says BLORP on it!',
  'The teapot whistles, “BLORRRP!” The letters on the fridge spell BLORP too!',
  'Please bring my word back, {name}! A book needs all its words. I’m like a sandwich with no middle!',
  'I know what to do! Pull a sentence off my page. That’s a line of words. Now twist it into a net. You can catch BLORP with it!',
  'Swish! You missed! BLORP jumps into the bath. The rubber duck says, “Blorp.”',
  'You got it! Oh no. BLORP is small, and it slips out of the holes. And look! It’s hard to see now. It’s going away!',
  'Now I know! A word stays when someone reads it. So read it on my last page, {name}. But softly this time. Blorp.',
  'It worked! Now Admiral says, “Meow.” The toast is just toast. Phew!',
  'BLORP lives here now, on my last page. Wave hello! And please, read it softly.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Ahem. This is a very sensible book. No silly words. Now read this word properly, LOUD, with lots of feeling: BLORP.',
  'Oh dear. That was too much feeling. The word is wiggling. It’s bouncing. It jumped right off the page!',
  'Admiral the cat opens wide to say meow. Out comes, “BLORP.” Admiral looks very, very offended.',
  'The toaster pops. Ding! Up come two slices of toast, with BLORP toasted right on top. Nobody wants BLORP toast.',
  'The teapot whistles, “BLORRRP!” The fridge magnets jiggle around and spell B-L-O-R-P. This is not sensible at all.',
  'Please bring it back, {name}! A book with a missing word is like a sandwich with no middle. Just bread. Sad bread.',
  'Here. Pull a sentence off my page. Gently. Now twist it round and round. There! A net made of words.',
  'Swish! Missed! BLORP bounces into the bath bubbles. The rubber duck opens its beak. “Blorp.” Swish! Missed again!',
  'Got it! Oh no. BLORP wriggles out through the spaces between the words. And look. It’s getting pale. It’s fading!',
  'Now I remember! A word only stays where someone reads it. So {name} reads it onto my last page, nice and softly: blorp.',
  'And everything goes back to normal. Admiral says, “Meow,” very grumpily. The toaster makes plain, sensible toast.',
  'BLORP lives on my last page now, waving at you. Fine. One silly word is allowed. But read it softly, {name}. Softly.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Ahem. Good evening. This is a very sensible book, with very sensible words. No silly ones. Now, please read this word properly, nice and LOUD, with lots of feeling: BLORP.',
  'Oh dear. Oh dear, dear. That was far too much feeling. The word is wiggling. It’s wobbling. It’s bouncing. It jumped right off the page and out of the book!',
  'Admiral the cat opens wide to say meow, as cats do. But out comes, “BLORP.” Admiral looks very, very offended and licks one paw to pretend nothing happened.',
  'Next the toaster. Ding! Up pop two slices of toast, with BLORP toasted right on top in big brown letters. Nobody ordered BLORP toast. Nobody ever orders BLORP toast.',
  'The teapot whistles, “BLORRRRP!” The fridge magnets jiggle around and spell B-L-O-R-P. Even the clock goes “tick-blorp.” This is not sensible at all. Not one bit.',
  'Please bring it back, {name}! A book with a missing word is like a sandwich with no middle. Just bread. Sad, empty bread. And I am a book, not a sandwich.',
  'Here is an idea. Pull a sentence off my page. Gently, please, that one is old. Now twist it round and round and tie the ends. There! A net, made of words.',
  'Swish! Missed! BLORP bounces into the bath bubbles. The rubber duck opens its beak and says, “Blorp.” Swish! Missed again! BLORP is very bouncy for a word.',
  'Got it! Oh no. BLORP wriggles out through the spaces between the words. That’s what spaces are for, I suppose. And look. BLORP is getting pale. It’s fading away!',
  'Now I remember! A word only stays where someone reads it. So {name} reads it onto my very last page, nice and softly, not too loud this time: blorp.',
  'And everything goes back to normal. Admiral says, “Meow,” very grumpily. The teapot whistles a plain whistle. The toaster makes plain, sensible, buttery toast.',
  'BLORP lives on my last page now, waving at you. Fine. I admit it. One silly word is allowed. I quite like it, actually. But read it softly, {name}. Softly.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Ahem. Good evening. This is a very sensible book, full of very sensible words, all in neat, tidy rows. No silly ones. Now, please read this word properly, nice and LOUD, with lots of feeling: BLORP.',
  'Oh dear. Oh dear, dear, dear. That was far too much feeling. The word is wiggling. It’s wobbling. It’s bouncing like a ball. It jumped right off the page and out of the book!',
  'Admiral the cat opens wide to say meow, the way cats do. But out comes, “BLORP.” Admiral looks very, very offended, and licks one paw to pretend that nothing happened at all.',
  'Next the toaster. Ding! Up pop two slices of toast, with BLORP toasted right on top in big brown letters. Nobody ordered BLORP toast. In the whole history of breakfast, nobody has ever ordered BLORP toast.',
  'The teapot whistles, “BLORRRRP!” The fridge magnets jiggle around and spell B-L-O-R-P. Even the kitchen clock goes “tick-blorp, tick-blorp.” This is not sensible at all. Not one tiny bit.',
  'Please bring it back, {name}! A book with a missing word is like a sandwich with no middle. Just bread. Sad, empty, lonely bread. And I am a book, not a sandwich. I have standards.',
  'Here is an idea. Pull a sentence off my page. Gently, please, that one is very old. Now twist it round and round and tie the two ends together. There! A net, made entirely of words.',
  'Swish! Missed! BLORP bounces into the bath bubbles. The rubber duck opens its beak and says, “Blorp.” Swish! Missed again! For a word with no legs, BLORP is extremely bouncy.',
  'Got it! Oh no. BLORP wriggles out through the little spaces between the words. That’s what spaces are for, I suppose. And look. BLORP is getting pale and thin. It’s fading away!',
  'Now I remember! A word only stays where somebody reads it. Nobody was reading BLORP. So {name} reads it onto my very last page, nice and softly, not too loud this time: blorp.',
  'And everything goes back to normal. Admiral says, “Meow,” very grumpily. The teapot whistles a plain whistle. The clock just ticks. The toaster makes plain, sensible, buttery toast.',
  'BLORP lives on my last page now, waving at you. Fine. I admit it. One silly word is allowed in a sensible book. I quite like it, actually. But please read it softly, {name}. Very softly.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Ahem. Good evening. This is a very sensible book, full of very sensible words, all standing in neat, tidy rows. No silly ones whatsoever. Now, please read this word properly, nice and LOUD, with lots and lots of feeling: BLORP.',
  'Oh dear. Oh dear, dear, dear. That was far too much feeling. The word is wiggling. It’s wobbling. It’s bouncing like a rubber ball. It jumped right off the page, over the edge and out of the book!',
  'Admiral the cat opens wide to say meow, the way cats always do. But out comes, “BLORP.” Admiral looks very, very offended, and licks one paw slowly to pretend that nothing happened at all.',
  'Next the toaster. Ding! Up pop two slices of toast, with BLORP toasted right on top in big brown letters. Nobody ordered BLORP toast. In the whole history of breakfast, nobody has ever, ever ordered BLORP toast.',
  'The teapot whistles, “BLORRRRP!” The fridge magnets jiggle around all by themselves and spell B-L-O-R-P. Even the kitchen clock goes “tick-blorp, tick-blorp.” This is not sensible at all. Not one tiny, teeny bit.',
  'Please bring it back, {name}! A book with a missing word is like a sandwich with no middle. Just bread. Sad, empty, lonely bread. And I am a book, not a sandwich. I have standards. I have a spine.',
  'Here is an idea. Pull a sentence off my page. Gently, please, that one is very old and a bit creaky. Now twist it round and round and tie the two ends together. There! A net, made entirely of words.',
  'Swish! Missed! BLORP bounces into the bath bubbles. The rubber duck opens its beak and says, “Blorp.” Swish! Missed again! For a word with no legs and no feet, BLORP is extremely, unreasonably bouncy.',
  'Got it! Oh no. BLORP wriggles out through the little spaces between the words. That’s what spaces are for, I suppose. And look closely. BLORP is getting pale and thin, like a word written in steam. It’s fading away!',
  'Now I remember! A word only stays where somebody reads it. Nobody was reading BLORP out there. So {name} reads it onto my very last page, nice and softly, not too loud this time: blorp. And it hops home.',
  'And everything goes back to normal. Admiral says, “Meow,” very grumpily, as if it was all your fault. The teapot whistles a plain whistle. The clock just ticks. The toaster makes plain, sensible, buttery toast.',
  'BLORP lives on my last page now, waving at you. Fine. I admit it. One silly word is allowed in a sensible book. I quite like it, actually. It makes me feel bouncy. But please read it softly, {name}. Very, very softly.',
];

export default {
  id: 'word-that-wouldnt-stay-put',
  title: 'The Word That Wouldn’t Stay Put',
  mood: 'daytime',
  genre: 'funny',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'objects-with-feelings'],
  blurb:
    'A very sensible book makes {name} read one silly word out loud, and BLORP jumps off the page! Soon the cat, the toaster and the teapot are all saying it.',
  lesson: 'Words come alive when we read them, and a little silly makes things better.',
  artStyle:
    'Two-color risograph-style prints in tomato red and deep teal on off-white paper, with visible grain and slightly off-register edges, mixing neat typewriter-style lettering for the fussy, proper book with one wild, chunky, hand-cut word, BLORP, that has little legs of ink and bounces around the house. A tidy kitchen with a round chrome toaster, a whistling teapot, fridge magnets, a ticking clock, a claw-foot bath full of bubbles with a rubber duck, and Admiral, a large, dignified tabby cat with a white bib and a very offended face. Playful, graphic and clever.',
  scenes: [
    'A neat open book with tidy rows of words and one big word: BLORP.',
    'BLORP bouncing up off the page and out of the book.',
    'Admiral the tabby cat with an open mouth and a speech bubble: BLORP.',
    'Two slices of toast popping up with BLORP toasted on top.',
    'A whistling teapot and fridge magnets spelling BLORP.',
    'An open book with a gap in the words, looking upset.',
    'The child twisting a long line of words into a net.',
    'The child swishing the word net over a bubble bath; a rubber duck.',
    'BLORP slipping through the spaces in the net, fading.',
    'The child reading softly to the last page of the book.',
    'Admiral meowing grumpily; plain buttered toast.',
    'BLORP waving from the last page of the book.',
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
      ask: 'Where should {name} look for BLORP first: in the kitchen or under the sofa?',
      options: [
        {
          icon: '🍳',
          label: 'In the kitchen',
          line: '{name} peeks into the kitchen. Something is wiggling by the cat bowl.',
        },
        {
          icon: '🛋️',
          label: 'Under the sofa',
          line: '{name} peeks under the sofa. Just fluff! Then a wiggle by the cat bowl.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Which sentence should {name} make into a net: a long one or a curly one?',
      options: [
        {
          icon: '📏',
          label: 'A long one',
          line: '{name} twists a long, long sentence into a net.',
        },
        {
          icon: '🌀',
          label: 'A curly one',
          line: '{name} twists a curly, swirly sentence into a net.',
        },
      ],
    },
  ],
} satisfies StarterStory;
