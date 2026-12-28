import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Wheee-oo-ip! Again!',
  'Captain Juno! {name}!',
  'A secret code?',
  'Up, swoop, down, up.',
  'Pfoosh! A dolphin!',
  'A baby. All alone.',
  'Its name! Mum?',
  'Putt-putt! Too loud!',
  'Ding-ding! Engines off!',
  'Wheee-oo-ip! Mum!',
  'Together! Case closed!',
  'SPLASH! A crab? Thank you!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'There’s a funny whistle by the sea. Wheee-oo-ip! Then again. Wheee-oo-ip! Who is whistling?',
  '{name} is a detective. Captain Juno is a pelican. That’s a bird with a very big beak. She keeps lots of things in it! They will find out.',
  '“I think it’s a secret code,” says Juno. “Somebody is sending a message!” They look for clues.',
  'Here’s the first clue. The sound is the same every time. It goes up, then down, then up.',
  'Here’s another clue. Pfoosh! Something comes up out of the water. It has a fin. It’s a dolphin! Dolphins can whistle!',
  'Here’s one more clue. It’s only a baby. And it’s all alone.',
  '“Each dolphin has its own whistle,” says {name}. “It’s just like a name. This baby is calling its mum! It’s saying, ‘Here I am!’”',
  'The mum is out in the sea. She’s looking for her baby. But the boats are so loud that she can’t hear the whistle!',
  'Juno has a bell in her beak! Ding-ding! “Please turn off your boats!” All the boats stop. Now it’s quiet.',
  'Wheee-oo-ip! Now the mum can hear it! She whistles back and swims to her baby as fast as she can.',
  'The mum and the baby touch noses. They’re together again! The detectives did it!',
  'The dolphins jump up high to say thank you. SPLASH! Juno’s beak fills with water. And out comes a very surprised crab!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Strange whistles are coming from Kittiwake Bay. Wheee-oo-ip! Wheee-oo-ip! The same sound, over and over.',
  'Captain Juno the pelican keeps everything in her beak pouch, just in case. She winks at Detective {name}. “Let’s crack this code.”',
  '“I know,” says Juno. “It’s a secret message from a secret submarine!” Detectives write down every guess.',
  'Clue number one: the whistle is always the same shape. Up, swoop, down, up. Like a wave with a hiccup.',
  'Clue number two: Pfoosh! Something pops up in the rocky cove. A fin, and a puff of air from a blowhole. A dolphin!',
  'Clue number three: it’s a small dolphin, a baby, all alone. And every time it comes up, it whistles that same whistle.',
  '{name} remembers a fact. “Each dolphin has its very own whistle, like a name. The baby is calling: Mum, I’m here!”',
  'Out in the bay, a big dolphin swims back and forth, looking. But the boats go putt-putt-RUMBLE. Too loud to hear!',
  'Juno digs in her pouch and pulls out a big brass bell. Ding-ding! “Engines off, please!” The bay goes still and quiet.',
  'Wheee-oo-ip! Mum hears! She whistles the baby’s whistle right back and zooms toward the cove.',
  'Mum and baby swim nose to nose, around and around. “Case closed,” says {name}. Juno sniffles into a hanky from her pouch.',
  'Then both dolphins leap. SPLASH! A dolphin thank-you! Juno’s pouch fills with water, and out swims one very surprised crab.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Strange whistles are coming from Kittiwake Bay. Wheee-oo-ip! Wheee-oo-ip! The same sound, over and over, all morning long. The seagulls are puzzled. So is everyone else.',
  'Captain Juno the pelican runs the little blue ferry boat, and she keeps everything in her beak pouch, just in case. She winks at Detective {name}. “Hop aboard. Let’s crack this code.”',
  '“I know what it is,” says Juno, very seriously. “It’s a secret message from a secret submarine!” Detectives always write down every guess, even a splashy one.',
  'Clue number one: the whistle is always exactly the same shape. Up, swoop, down, up. It looks like a wave with a hiccup. That isn’t a random noise. That’s a pattern.',
  'Clue number two: Pfoosh! Something pops up in the rocky cove. A curved fin, and a puff of air from a blowhole. Dolphins breathe air, so they come up for a breath. A dolphin!',
  'Clue number three: it’s a small dolphin, a baby, all alone among the rocks. And every time it comes up for air, it whistles that same whistle. Up, swoop, down, up.',
  '{name} remembers a fact. “Every dolphin has its very own whistle, like a name. Dolphin mums and babies whistle to find each other. The baby is calling: Mum, I’m over here!”',
  'Out in the bay, a big dolphin swims back and forth, back and forth, looking. But the fishing boats go putt-putt-RUMBLE. It’s far too loud for anyone to hear a baby whistle!',
  'Juno digs deep in her pouch: a spoon, a map, a big brass bell! Ding-ding! “Engines off, please!” One by one, the boats go quiet. Sound travels far through quiet water.',
  'Wheee-oo-ip! Mum hears! She lifts her head, then whistles the baby’s own whistle right back: I hear you! And she zooms toward the cove like an arrow.',
  'Mum and baby swim nose to nose, around and around in happy circles. “Case closed,” says {name}, writing CODE CRACKED in big letters. Juno sniffles into a hanky from her pouch.',
  'Then both dolphins leap high out of the water. SPLASH! A big dolphin thank-you, all over {name} and Juno. Juno’s pouch fills right up, and out swims one very surprised crab.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Strange whistles are coming from Kittiwake Bay. Wheee-oo-ip! Wheee-oo-ip! The same sound, over and over, all morning long. The seagulls are puzzled. The lighthouse keeper is puzzled. So is everyone else.',
  'Captain Juno the pelican runs the little blue ferry boat, and she keeps absolutely everything in her beak pouch, just in case. She winks at Detective {name}. “Hop aboard,” says Juno. “Let’s crack this code.”',
  '“I know exactly what it is,” says Juno, very seriously. “It’s a secret message from a secret submarine!” Detectives always write down every guess, even a splashy one like that.',
  'Clue number one: the whistle is always exactly the same shape. Up, swoop, down, up. It looks like a wave with a hiccup in it. That isn’t a random noise. That’s a pattern, and patterns mean something.',
  'Clue number two: Pfoosh! Something pops up in the rocky cove. A curved gray fin, and a puff of air from a blowhole on top of a head. Dolphins breathe air, so they come up for breaths. A dolphin!',
  'Clue number three: it’s a small dolphin, a baby, all alone among the rocks where the water is shallow. And every single time it comes up for air, it whistles that same whistle. Up, swoop, down, up.',
  '{name} remembers a fact. “Every dolphin has its very own whistle, like a name. Dolphin mums and babies whistle their names to find each other. The baby is calling: Mum, I’m over here!”',
  'Out in the bay, a big dolphin swims back and forth, back and forth, looking. But the fishing boats go putt-putt-RUMBLE, and the motorboats go VROOM. It’s far too loud to hear one small whistle!',
  'Juno digs deep in her pouch: a spoon, a map, one flip-flop, and a big brass bell! Ding-ding! “Engines off, please!” One by one, the boats go quiet. Sound travels faster and farther in water than in air.',
  'Wheee-oo-ip! Mum hears! She lifts her head, then whistles the baby’s own whistle right back, as if to say: I hear you, I’m coming! And she zooms toward the cove like a silver arrow.',
  'Mum and baby swim nose to nose, around and around in happy circles. “Case closed,” says {name}, and writes CODE CRACKED in big letters across the page. Juno sniffles into a spotted hanky from her pouch.',
  'Then both dolphins leap high out of the water, together. SPLASH! It’s a big dolphin thank-you, all over {name} and Captain Juno. Juno’s pouch fills right up with seawater, and out swims one very surprised crab.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Strange whistles are coming from Kittiwake Bay. Wheee-oo-ip! Wheee-oo-ip! The same sound, over and over, all morning long. The seagulls are puzzled. The lighthouse keeper is puzzled. Even the crabs have stopped to listen.',
  'Captain Juno the pelican runs the little blue ferry boat across the bay, and she keeps absolutely everything in her beak pouch, just in case. She winks at Detective {name}. “Hop aboard,” says Juno. “Let’s crack this code before lunch.”',
  '“I know exactly what it is,” says Juno, very seriously, narrowing her eyes. “It’s a secret message from a secret submarine!” Detectives always write down every guess, even a splashy one like that.',
  'Clue number one: the whistle is always exactly the same shape. Up, swoop, down, up. It looks like a wave with a hiccup in it. That isn’t a random noise. That’s a pattern, and patterns always mean something.',
  'Clue number two: Pfoosh! Something pops up in the rocky cove. A curved gray fin, and a puff of misty air from a blowhole on the top of a head. Dolphins breathe air, just like us, so they come up for breaths. A dolphin!',
  'Clue number three: it’s a small dolphin, only a baby, all alone among the rocks where the water is shallow and green. And every single time it comes up for air, it whistles that same whistle. Up, swoop, down, up.',
  '{name} remembers a fact from the library. “Every dolphin has its very own whistle, like a name. Dolphin mums and babies whistle their names to find each other. The baby isn’t sending a code. It’s calling: Mum, I’m over here!”',
  'Out in the bay, a big dolphin swims back and forth, back and forth, looking and looking. But the fishing boats go putt-putt-RUMBLE, and the motorboats go VROOM, VROOM. It’s far too loud to hear one small whistle!',
  'Juno digs deep into her pouch: a spoon, a map, one flip-flop, a birthday candle and, at last, a big brass bell! Ding-ding-DING! “Engines off, please!” One by one, the boats go quiet. Sound travels faster and farther in water than in air.',
  'Wheee-oo-ip! Mum hears! She lifts her head out of the water, then whistles the baby’s own whistle right back, as if to say: I hear you, stay there, I’m coming! And she zooms toward the cove like a silver arrow.',
  'Mum and baby swim nose to nose, around and around in happy, splashy circles. “Case closed,” says {name}, and writes CODE CRACKED in big letters across the page. Juno sniffles and dabs her eyes with a spotted hanky from her pouch.',
  'Then both dolphins leap high out of the water, together, curving like rainbows. SPLASH! It’s a big dolphin thank-you, all over {name} and Captain Juno. Juno’s pouch fills right up with seawater, and out swims one very surprised crab.',
];

export default {
  id: 'case-of-the-dolphin-whistle-code',
  title: 'The Case of the Dolphin Whistle Code',
  mood: 'daytime',
  genre: 'mysteries',
  voice: 'case-file',
  touches: ['animal-detectives', 'ask-why'],
  blurb:
    'The same strange whistle keeps coming from the bay. Is it a secret code? Detective {name} and Captain Juno the pelican crack it, and help a baby dolphin find its mum.',
  lesson: 'Sometimes the kindest thing you can do is make it quiet enough to listen.',
  artStyle:
    'Breezy seaside picture-book art in cut paper and collage with watercolor washes: a curved harbor town with stacked pastel houses and a red-and-white lighthouse, a little blue ferry boat, bobbing fishing boats, a rocky cove of green shallow water, gulls and a crab or two on the rocks. Whistle patterns appear as bold swooping lines drawn on the page (up, swoop, down, up) like a code being solved. Captain Juno is a big, kind, slightly dramatic white pelican in a navy captain’s cap and a striped scarf, with a bulging beak pouch that holds odd things (a spoon, a map, one flip-flop, a brass bell, a spotted hanky). The dolphins are sleek, friendly gray, the baby small and round-headed. Sunny, splashy, warm and funny, nothing scary in the water.',
  scenes: [
    'A sunny harbor with swooping whistle lines drawn over the water.',
    'Captain Juno the pelican winking from the ferry boat, her pouch bulging.',
    'Juno imagining a silly little yellow submarine sending a message.',
    'The whistle shape drawn big: up, swoop, down, up.',
    'A fin and a puff of air rising from a rocky cove.',
    'A baby dolphin alone in the shallow green cove, whistle lines rising.',
    'The child explaining, eyes bright, Juno listening with her beak open.',
    'A big dolphin searching out in the bay among noisy fishing boats.',
    'Juno pulling a spoon, a flip-flop and a brass bell out of her pouch.',
    'Mother dolphin lifting her head and racing toward the cove.',
    'Mother and baby nose to nose; Juno sniffling into a spotted hanky.',
    'Both dolphins leaping; a huge splash, a surprised crab sliding out of Juno’s pouch.',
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
      ask: 'How should Detective {name} remember the whistle: draw it in the sand, or hum it?',
      options: [
        {
          icon: '🏖️',
          label: 'Draw it in sand',
          line: '{name} draws the whistle in the wet sand with a stick.',
        },
        {
          icon: '🎶',
          label: 'Hum it',
          line: '{name} hums the whistle, up and down, to remember it.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} help the bay go quiet: wave a big flag, or hold up a sign?',
      options: [
        {
          icon: '🚩',
          label: 'Wave a big flag',
          line: '{name} waves a big red flag at every boat: please stop!',
        },
        {
          icon: '🪧',
          label: 'Hold up a sign',
          line: '{name} holds up a sign: QUIET, PLEASE! A BABY IS CALLING.',
        },
      ],
    },
  ],
} satisfies StarterStory;
