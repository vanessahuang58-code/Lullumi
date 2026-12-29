import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“I’m BORED!” says {name}.',
  '“A machine?” “Yes!”',
  'Boxes! Tape! Sock!',
  'Pull! BRRRM-clunk!',
  'A pirate ship!',
  '“Ahoy, Dad!”',
  'A dragon! Rawr.',
  'A fort! Shh.',
  'Pull... nothing?',
  '“It starts here!”',
  '“Rocket, Dad! Go!”',
  'Still in the hallway.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It rains all day. “I’m BORED,” says {name}. “There’s nothing to do.”',
  '“Nothing to do?” says Dad. “Then we need a Nothing-to-Do Machine! It’s a machine that makes nothing.”',
  'They make it from a big box, some tape and an old sock. You pull the sock to make it go!',
  '“Put nothing in,” says Dad. “Then pull the sock.” {name} pulls it. BRRRM-clunk! Out comes…',
  'A pirate ship! {name} and Dad pretend that the floor is the sea. “Dad, that’s not nothing!”',
  '“Ahoy!” says Dad. He puts a towel on his head for a pirate hat. They sail all the way to the bathroom!',
  'Now {name} pulls the sock again. BRRRM-clunk! Out comes a little orange dragon! It’s a very polite dragon.',
  '{name} pulls the sock again. Out comes a fort made of pillows! Everyone gets in. Even the dragon!',
  '“This time, let’s make REAL nothing,” says Dad. {name} pulls the sock. It’s quiet. Nothing comes out. “Oh no, it’s broken!” says Dad.',
  '{name} looks in the box. It’s empty. There’s so much room! “It’s not broken, Dad. When there’s nothing, you can make up anything!”',
  '{name} climbs in the box and draws a window on it. “Now it’s a rocket!” Three, two, one, BLAST OFF!',
  'They keep the machine. Dad puts a note on it. It says, “DON’T THROW THIS AWAY!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Rain on the window, all day. {name} hangs upside down off the sofa. “I’m BORED. There’s nothing to do.”',
  '“Nothing to do?” says Dad. “Well, then we need a Nothing-to-Do Machine.” “A what?” “It makes nothing. Very important job.”',
  'They build it in the hallway from the big fridge box, lots of tape, egg cartons for buttons and one old sock for a lever.',
  '“Rules,” says Dad. “Put in nothing. Pull the sock. Wait.” {name} pulls the sock. BRRRM-clunk! Out comes...',
  'A pirate ship! The hallway floor turns into a wavy blue sea. “Dad,” says {name}, “that is NOT nothing.” “Hmm. Must be a glitch.”',
  '“Ahoy, Captain!” Dad wears a tea towel hat. They sail past the coat hooks, all the way to the bathroom island.',
  'Back to the machine. Pull the sock. BRRRM-clunk! Out comes a dragon, small and orange and very polite. Dad labels it: DRAGON (POLITE). “That’s definitely not nothing.”',
  'Pull the sock again. Out comes a pillow fort with a flag made of a sock. Everyone squeezes inside, even the dragon.',
  '“Last go,” says Dad. “REAL nothing this time.” Pull. Silence. Out comes... nothing at all. “Uh-oh,” says Dad. “It’s broken.”',
  '{name} peeks inside the box. It’s empty and quiet, with lots of space. “It’s not broken, Dad. Nothing is where everything starts!”',
  '{name} climbs in with a crayon and draws a big round window. “Now it’s a rocket.” Dad counts. “Three... two... one... BLAST OFF!”',
  'And the Nothing-to-Do Machine? It’s still in the hallway. Dad’s label says DO NOT RECYCLE. Everyone has to step over it.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It has rained all day. Every toy has been played with twice. {name} hangs upside down off the sofa and sighs a huge sigh. “I’m BORED. There’s nothing to do.”',
  'Dad looks up from the laundry, a roll of tape already on his wrist. Dad labels everything. “Nothing to do? Well, then we need a Nothing-to-Do Machine.” “A what?” “It makes nothing. It’s a very important job.”',
  'They build it in the hallway: the big fridge box for the body, egg cartons for buttons, a paper-towel tube for a chimney, lots of tape and one old sock for a lever.',
  '“Rules,” says Dad, very serious. “You put in nothing. You pull the sock. You wait.” {name} puts in nothing and pulls the sock. BRRRM-clunk! Out comes...',
  'A pirate ship! The hallway floor turns into a wavy blue sea with little white waves. “Dad,” says {name}, “that is NOT nothing.” “Hmm,” says Dad. “Must be a glitch.”',
  '“Ahoy, Captain {name}!” Dad wears a tea towel as a pirate hat. They sail past the coat hooks and the shoe rack, all the way to the bathroom island.',
  'Back to the machine. Nothing in, pull the sock. BRRRM-clunk! Out comes a dragon, small and orange and very polite. Dad tapes a label on it: DRAGON (POLITE). “Dad, that’s definitely not nothing.”',
  'Nothing in, pull the sock. BRRRM-clunk! Out comes a pillow fort with a sock for a flag. Everyone squeezes inside: {name}, Dad, and the polite little dragon.',
  '“Last go,” says Dad. “Let’s make REAL nothing this time.” Nothing in. Pull. BRRRM... Silence. Out comes nothing at all. “Uh-oh,” says Dad. “I think it’s broken.”',
  '{name} peeks inside the box. It’s empty and quiet, with lots of space, like a blank page. “It’s not broken, Dad. It’s waiting. Nothing is where everything starts!”',
  '{name} climbs in with a crayon and draws a big round window and some buttons. “Now it’s a rocket.” Dad kneels down to count. “Three... two... one... BLAST OFF!”',
  'And the Nothing-to-Do Machine? It’s still in the hallway, a week later. Everyone has to step over it. Dad’s label on the side says DO NOT RECYCLE, so nobody does. Dad still wears the tea towel sometimes.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It has rained all day, the slow, grey kind of rain. Every toy has been played with twice. {name} hangs upside down off the sofa and sighs a huge sigh. “I’m BORED. There’s nothing to do.”',
  'Dad looks up from a mountain of laundry, a roll of tape on his wrist like a bracelet. “Nothing to do? Well, then we need a Nothing-to-Do Machine.” “A what?” “A machine that makes nothing. Very important job. Somebody has to do it.”',
  'They build it in the hallway: the big fridge box for the body, egg cartons for buttons, a paper-towel tube for a chimney, a colander for a satellite dish, lots of tape and one old sock for a lever.',
  '“Rules,” says Dad, in his most serious voice. “You put in nothing. You pull the sock. You wait.” {name} puts in nothing, very carefully, and pulls the sock. BRRRM-clunk! Out comes...',
  'A pirate ship! The hallway floor turns into a wavy blue sea with little white waves. “Dad,” says {name}, hands on hips, “that is NOT nothing.” “Hmm,” says Dad, tapping the box. “Must be a glitch.”',
  '“Ahoy, Captain {name}!” Dad wears a tea towel as a pirate hat. They sail past the coat hooks and the shoe rack, around a sock whirlpool, all the way to the bathroom island.',
  'Back to the machine. Nothing in, pull the sock. BRRRM-clunk! Out comes a dragon, small and orange and very polite, who wipes its feet on the mat. Dad tapes on a label: DRAGON (POLITE). “Dad, that is definitely not nothing.”',
  'Nothing in, pull the sock. BRRRM-clunk! Out comes a pillow fort with a sock for a flag and a blanket for a roof. Everyone squeezes inside: {name}, Dad, and the polite little dragon.',
  '“Last go,” says Dad. “Let’s make REAL nothing this time.” Nothing in. Pull. BRRRM... Then silence. Out comes nothing at all. Dad scratches his head. “Uh-oh. I think it’s finally broken.”',
  '{name} peeks inside the box. It’s empty and quiet, with lots and lots of space, like a blank page in a new book. “It’s not broken, Dad. It’s waiting. Nothing is where everything starts!”',
  '{name} climbs in with a crayon and draws a big round window and a row of buttons. “Now it’s a rocket.” Dad kneels down beside it to count. “Three... two... one... BLAST OFF!”',
  'And the Nothing-to-Do Machine? It’s still in the hallway, a whole week later. Everyone has to step over it. Dad’s label on the side says DO NOT RECYCLE, so nobody does. And Dad still wears the tea towel, just in case.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It has rained all day, the slow, grey kind of rain that never makes puddles big enough to jump in. Every toy has been played with twice. {name} hangs upside down off the sofa and sighs a huge sigh. “I’m BORED. There’s nothing to do.”',
  'Dad looks up from a mountain of laundry, a roll of tape on his wrist like a bracelet. Dad labels everything, even the bread. “Nothing to do? Then we need a Nothing-to-Do Machine.” “A what?” “A machine that makes nothing. It’s a very important job,” says Dad. “Somebody has to do it.”',
  'They build it in the hallway: the big fridge box for the body, egg cartons for buttons, a paper-towel tube for a chimney, a colander for a satellite dish, a whole roll of tape and one old sock for a lever.',
  '“Rules,” says Dad, in his most serious voice, the one he uses for reading instructions. “You put in nothing. You pull the sock. You wait.” {name} puts in nothing, very carefully, and pulls the sock. BRRRM-clunk! Out comes...',
  'A pirate ship! The hallway floor turns into a wavy blue sea with little white waves curling at the edges. “Dad,” says {name}, hands on hips, “that is NOT nothing.” “Hmm,” says Dad, tapping the box. “Must be a glitch.”',
  '“Ahoy, Captain {name}!” Dad wears a tea towel as a pirate hat and talks in a gravelly voice. They sail past the coat hooks and the shoe rack, around a dangerous sock whirlpool, all the way to the bathroom island.',
  'Back to the machine. Nothing in, pull the sock. BRRRM-clunk! Out comes a dragon, small and orange and extremely polite, who wipes its feet on the mat before coming in. Dad tapes a label on its tail: DRAGON (POLITE). “Dad,” says {name}, “that is definitely not nothing.”',
  'Nothing in, pull the sock. BRRRM-clunk! Out comes a pillow fort with a sock for a flag and a blanket for a roof. Everyone squeezes inside, knees and elbows everywhere: {name}, Dad, and the polite little dragon.',
  '“Last go,” says Dad. “Let’s make REAL nothing this time.” Nothing in. Pull. BRRRM... Then silence. They wait. Out comes nothing at all. Dad scratches his head. “Uh-oh. I think we’ve finally broken it.”',
  '{name} peeks inside the box. It’s empty and quiet, with lots and lots of space, like the first blank page in a brand-new notebook. “It’s not broken, Dad. It’s waiting for us. Nothing is where everything starts!”',
  '{name} climbs in with a crayon and draws a big round window and a row of very important buttons. “Now it’s a rocket.” Dad kneels down beside it, ready to count. “Three... two... one... BLAST OFF!”',
  'And the Nothing-to-Do Machine? It’s still in the hallway, a whole week later. Everyone has to step over it. Dad’s label on the side says DO NOT RECYCLE (IMPORTANT NOTHING INSIDE), so nobody does. And Dad still wears the tea towel, just in case.',
];

export default {
  id: 'nothing-to-do-machine',
  title: 'The Rainy Day Nothing-to-Do Machine',
  mood: 'daytime',
  genre: 'funny',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'big-little-moments'],
  blurb:
    'Stuck inside on a rainy day, {name} and Dad build a machine that makes nothing. So why does it keep making pirate ships, dragons and forts?',
  lesson: 'Being bored is where new ideas begin.',
  artStyle:
    'Loose, lively ink-and-wash picture-book art with crayon textures, like a family sketchbook: a cozy, slightly messy home on a rainy day, rain streaking the windows, a long hallway with coat hooks and a shoe rack. The Nothing-to-Do Machine is a big brown fridge box with egg-carton buttons, a paper-towel-tube chimney, a colander dish and a striped sock lever, covered in tape. Dad is tall and lanky in a cardigan with a tea towel on his head. Pretend things become real in the pictures: the hallway floor turns into painted blue waves, a small polite orange dragon with tiny wings, a pillow fort with a sock flag. Warm browns, rainy greys and bright pops of blue and orange; funny, warm and homey.',
  scenes: [
    '{name} hanging upside down off the sofa, rain on the window.',
    'Dad with a laundry basket, holding up one finger: an idea.',
    'Building the box machine in the hallway with tape and a sock lever.',
    '{name} pulling the sock lever; the machine rumbling.',
    'A pirate ship sailing on a painted blue hallway sea.',
    'Dad in a tea towel pirate hat steering toward the bathroom.',
    'A small polite orange dragon stepping out of the machine.',
    'Everyone squeezed in a pillow fort with a sock flag.',
    'Dad scratching his head at the quiet, empty machine.',
    '{name} peeking into the empty box, smiling.',
    '{name} inside the box rocket with a drawn window; Dad counting down.',
    'The box machine still in the hallway, everyone stepping over it.',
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
      ask: 'Every machine needs a big button! What should {name} use?',
      options: [
        {
          icon: '🔴',
          label: 'A bottle lid',
          line: '{name} tapes on a red bottle lid for the big button.',
        },
        {
          icon: '🥄',
          label: 'A wooden spoon',
          line: '{name} tapes on a wooden spoon for the big button.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'The polite dragon looks hungry. What should {name} share?',
      options: [
        {
          icon: '🍪',
          label: 'A cracker',
          line: '{name} shares a cracker. The dragon says, “Thank you.”',
        },
        {
          icon: '🍎',
          label: 'Apple slices',
          line: '{name} shares apple slices. The dragon says, “Thank you.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
