import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hard hat on, {name}! Pencil?',
  'Scraaape! Hi, worm!',
  'The cab spins round!',
  'Rumble! Push, Boris!',
  'Wide tracks. No sinking!',
  'Up, up, Tallulah!',
  'Heavy back. No tipping!',
  'Beep, beep, beep!',
  'Spin, Pepita, spin!',
  'Press! Glooop!',
  'First brick. Tap, tap.',
  'Pencil! Behind your ear!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} gets a hard hat. Marisol can’t find her pencil!',
  'Question one: how does Dolores dig? Scraaape! Hello, worm!',
  'Tubes full of oil push her arm. Her cab spins!',
  'Question two: why does Boris the bulldozer have tracks?',
  'Wide tracks spread him out, so he won’t sink in mud.',
  'Question three: why doesn’t Tallulah the tall crane tip over?',
  'Heavy blocks on her back end balance her, like a seesaw.',
  'Beep, beep, beep! Machines beep when they back up.',
  'Pepita the mixer spins so the concrete stays soft.',
  '{name} presses the big green button. Glooop! Concrete pours!',
  'Marisol spreads mortar. {name} lays the very first brick.',
  '“A library!” says Marisol. Her pencil? Behind her ear!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Field trip day! Marisol the builder gives {name} a hard hat and a clipboard, then pats every pocket. “Has anyone seen my pencil?”',
  'QUESTION ONE: How does an excavator dig? Dolores bends her long arm. Scraaape! Up comes dirt and one very surprised worm.',
  'ANSWER: Strong tubes full of oil push her arm in and out. And her cab can spin all the way around!',
  'QUESTION TWO: Why does a bulldozer have tracks, not wheels? Boris the bulldozer pushes a dirt hill. Rumble!',
  'ANSWER: Wide tracks spread his heavy weight out, like snowshoes, so he doesn’t sink into the mud.',
  'QUESTION THREE: Why doesn’t a tall crane tip over? Tallulah the tower crane lifts a bundle of steel beams.',
  'ANSWER: Heavy concrete blocks on her back end balance the load, like a seesaw. Up, up, up go the beams!',
  'BEEP, BEEP, BEEP! Boris is backing up. Machines beep in reverse, so everyone knows to step away.',
  'QUESTION FOUR: Why does the cement mixer spin? Pepita turns and turns, so her concrete stays soft and mixed.',
  'Now {name} gets to press the big green button, with Marisol’s hand right beside. GLOOOP! Gray concrete pours out!',
  'Marisol spreads mortar like frosting. {name} sets the first brick down, and taps it straight. Tap, tap.',
  '“This will be our new library!” says Marisol. “Now, where’s my pencil?” {name} points. It was behind her ear all along!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Field trip day! Marisol the builder gives {name} a yellow hard hat, an orange vest and a clipboard of questions. Then she pats every pocket. “Has anyone seen my pencil? I lose one every day.”',
  'QUESTION ONE: How does an excavator dig? Dolores the excavator bends her long arm, down, down, into the ground. Scraaape! Up comes a bucket of dirt and one very surprised worm.',
  'ANSWER: Her arm has three parts: the boom, the stick and the bucket. Strong tubes full of oil push them in and out. And her cab can spin all the way around!',
  'QUESTION TWO: Why does a bulldozer have tracks, not wheels? Boris the bulldozer pushes a whole hill of dirt with his big flat blade. Rumble, rumble!',
  'ANSWER: Wide tracks spread his heavy weight over lots of ground, like snowshoes in the snow. So Boris doesn’t sink into the squishy mud.',
  'QUESTION THREE: Why doesn’t a tall crane tip over? Tallulah the tower crane reaches high above the site and lifts a bundle of steel beams.',
  'ANSWER: Heavy concrete blocks sit on the back end of her arm. They balance the load, like a seesaw. Up, up, up go the beams, steady as can be!',
  'BEEP, BEEP, BEEP! Boris is backing up. Big machines beep when they go in reverse, so everyone knows to step out of the way.',
  'QUESTION FOUR: Why does the cement mixer spin? Pepita turns and turns her big striped drum, so the concrete inside stays soft and mixed, not hard and lumpy.',
  'Now {name} gets to press the big green button, with Marisol’s hand right beside it. GLOOOP! Gray concrete pours down the chute into the ground.',
  'Marisol spreads sticky mortar like frosting on a cake. {name} sets the very first brick down on top, and taps it straight with a handle. Tap, tap.',
  '“This will be our new library!” says Marisol. “I should write today’s date… now where’s my pencil?” {name} points. It was tucked behind her ear the whole time! All four machines beep with laughter.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Field trip day! Marisol the builder gives {name} a yellow hard hat, an orange vest and a clipboard of questions. “Hats keep heads safe,” she says. Then she pats every pocket. “Has anyone seen my pencil? I lose one every single day.”',
  'QUESTION ONE: How does an excavator dig? Dolores the excavator bends her long arm, down, down, down, into the ground. Scraaape! Up comes a bucket full of dirt, pebbles and one very surprised worm.',
  'ANSWER: Her arm has three parts: the boom, the stick and the bucket. Strong tubes full of oil push them in and out, like muscles. And her cab can spin all the way around in a circle!',
  'QUESTION TWO: Why does a bulldozer have tracks, not wheels? Boris the bulldozer pushes a whole hill of dirt with his big flat blade, smoothing the ground. Rumble, rumble!',
  'ANSWER: Wide tracks spread his heavy weight over lots of ground, like snowshoes in deep snow. So Boris can roll right over the squishy mud without sinking in.',
  'QUESTION THREE: Why doesn’t a tall crane tip over? Tallulah the tower crane reaches high above the whole site, higher than the trees, and lifts a bundle of steel beams.',
  'ANSWER: Heavy concrete blocks sit on the short back end of her arm. They balance the load on the front, like a seesaw. Up, up, up go the beams, steady as can be!',
  'BEEP, BEEP, BEEP! Boris is backing up. Big machines beep when they go in reverse, because the driver can’t easily see behind. Everyone knows to step out of the way.',
  'QUESTION FOUR: Why does the cement mixer spin? Pepita turns and turns her big striped drum, so the concrete inside stays soft and mixed. If it stopped, it could start to harden!',
  'Now {name} gets to press the big green button, with Marisol’s hand right beside it. GLOOOP! Gray concrete pours down the chute into the ground, to make a strong base.',
  'Marisol spreads sticky mortar like frosting on a cake. {name} sets the very first brick down on top, and taps it straight with the handle of a trowel. Tap, tap. Perfect.',
  '“This will be our new library!” says Marisol. “I must write down today’s date… now where is my pencil?” {name} points and grins. It was tucked behind her ear the whole time! Dolores, Boris, Tallulah and Pepita beep with laughter.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Field trip day! Marisol the builder gives {name} a yellow hard hat, a bright orange vest, and a clipboard full of questions. “Hats keep heads safe,” she says. Then she pats every pocket, twice. “Has anyone seen my pencil? I lose one every single day.”',
  'QUESTION ONE: How does an excavator dig? Dolores the excavator bends her long, jointed arm, down, down, down, into the ground. Scraaape! Up comes a bucket full of dirt, pebbles and one surprised worm!',
  'ANSWER: Her arm has three parts: the boom, the stick and the bucket. Strong tubes full of oil push them in and out, working like muscles. And her cab can spin all the way around in a circle!',
  'QUESTION TWO: Why does a bulldozer have tracks, not wheels? Boris the bulldozer pushes a whole hill of dirt with his big flat blade, smoothing the ground until it is flat as a table. Rumble, rumble!',
  'ANSWER: Wide tracks spread his heavy weight over lots of ground, like snowshoes in deep snow. Wheels would press down in one small spot. So Boris can roll right over squishy mud without sinking in.',
  'QUESTION THREE: Why doesn’t a tall crane tip over? Tallulah the tower crane reaches high above the whole site, higher than the tallest trees, and gently lifts a bundle of long steel beams.',
  'ANSWER: Heavy concrete blocks, called counterweights, sit on the short back end of her arm. They balance the load on the front, like a seesaw. Up, up, up go the beams, steady as can be!',
  'BEEP, BEEP, BEEP! Boris is backing up. Big machines beep when they go in reverse, because the driver can’t easily see what’s behind. Everyone on the site knows that sound means step out of the way.',
  'QUESTION FOUR: Why does the cement mixer spin? Pepita turns and turns her big striped drum, so the concrete inside, made of cement, sand, small stones and water, stays soft and mixed. If it stopped, it could start to harden!',
  'Now {name} gets to press the big green button, with Marisol’s hand right beside it, just in case. GLOOOP! Gray concrete pours down the chute into a deep trench, to make a strong base called a foundation.',
  'Marisol spreads sticky mortar like frosting on a cake. {name} sets the very first brick down on top, checks the little bubble in the level, and taps the brick straight with the handle of a trowel. Tap, tap. Perfect.',
  '“This will be our new library!” says Marisol. “I must write down today’s date… now where is my pencil?” {name} points and grins. It was tucked behind her ear the whole time! Dolores, Boris, Tallulah and Pepita beep with laughter, and {name} writes one last question: “When can I borrow a book?”',
];

export default {
  id: 'excavator-field-trip',
  title: 'The Excavator Field Trip',
  mood: 'daytime',
  genre: 'learn',
  voice: 'curious-why',
  touches: ['ask-why', 'vehicles-with-faces'],
  blurb:
    'With a hard hat and a clipboard full of questions, {name} visits a building site with Marisol the builder, meets four friendly machines, presses the big green button and lays the first brick of a brand-new library.',
  lesson: 'Big things get built one question and one brick at a time.',
  artStyle:
    'Bold, dusty-bright crayon and gouache art with thick textured strokes, like a sunny afternoon on a real building site: rust-orange dirt, blue sky, chain-link fence with a FUTURE LIBRARY sign. The machines have soft friendly faces in their windows and grilles: Dolores, a yellow excavator with a long jointed arm; Boris, a sturdy orange bulldozer with wide tracks; Tallulah, a tall red tower crane with gray counterweight blocks; Pepita, a cement mixer with a turquoise-and-white striped drum. Marisol is a cheerful builder with a long dark braid under a white hard hat, a reflective vest, and a pencil tucked behind one ear that she never notices. Each question appears in a clipboard box with a checkmark. Palette: construction yellow, safety orange, sky blue and concrete gray.',
  scenes: [
    'Marisol handing {name} a hard hat, a vest and a clipboard.',
    'Dolores the excavator scooping a bucket of dirt.',
    'A diagram of the boom, stick and bucket; the cab spinning around.',
    'Boris the bulldozer pushing a hill of dirt with his blade.',
    'Boris’s wide tracks rolling over squishy mud.',
    'Tallulah the tower crane lifting steel beams high in the sky.',
    'Counterweight blocks balancing the crane like a seesaw.',
    'Boris backing up with beep lines; everyone stepping aside.',
    'Pepita the mixer turning her striped drum.',
    '{name} pressing the big green button; concrete pouring down the chute.',
    '{name} setting the first brick on mortar, tapping it straight.',
    'All four machines beeping hooray beside the FUTURE LIBRARY sign.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'Marisol’s pencil is lost! Which one should {name} lend her: red or green?',
      options: [
        {
          icon: '🖍️',
          label: 'Red pencil',
          line: '{name} lends Marisol a red pencil and keeps one to write answers.',
        },
        {
          icon: '✏️',
          label: 'Green pencil',
          line: '{name} lends Marisol a green pencil and keeps one to write answers.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Which brick should {name} lay first: a red one or a speckled one?',
      options: [
        {
          icon: '🧱',
          label: 'A red brick',
          line: '{name} picks a bright red brick, warm from the sun.',
        },
        {
          icon: '🪨',
          label: 'A speckled brick',
          line: '{name} picks a speckled brick, rough and heavy.',
        },
      ],
    },
  ],
} satisfies StarterStory;
