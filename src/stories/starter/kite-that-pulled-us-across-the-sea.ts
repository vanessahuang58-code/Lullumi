import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A big blue kite.',
  'Whoosh! Up we go!',
  'Over the sea.',
  'A whale! Splash!',
  'Hello, pelicans.',
  'A ship! Wave, wave.',
  'Faster, faster!',
  '{name} sees a tag.',
  'Kite Island!',
  'So many kites!',
  'A kite train home.',
  'Hello, little kite!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} finds a big blue kite.',
  'Whoosh! The wind lifts them up high!',
  'They fly far out over the sea.',
  'A whale spouts. The spray tickles!',
  'They fly through a flock of pelicans.',
  'Sailors on a ship wave hello.',
  'The kite pulls faster and faster.',
  '{name} reads a tag on the tail.',
  'The kite is flying home to Kite Island!',
  'Hundreds of kites fly over the island.',
  'The kites make a train to fly them home.',
  'Now a little kite visits {name} on windy days.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On a windy beach, {name}, Lumi and Dream find a big blue kite tangled in seaweed.',
  'They untangle it. Whoosh! A gust lifts the kite, and them with it, up into the sky!',
  'Up they fly, out over the sea. The waves below look like a wrinkled blue blanket.',
  'Below them, a whale spouts. Pshhh! The spray tickles their toes.',
  'They fly through a flock of pelicans. One offers them a fish. “No, thank you!”',
  'They fly over a sailing ship. The sailors wave their hats and cheer.',
  'The wind gets stronger. The kite pulls faster and faster. The beach is far away now!',
  'Then {name} spots an old tag on the kite’s tail. It says, “Please return to Kite Island.”',
  '“The kite isn’t running away,” says {name}. “It’s going home!” And there is the island!',
  'Hundreds of kites are flying over it. They swoop down to say hello. The blue kite is home!',
  'To take them back, the kites link tails into a long kite train and fly them home at sunset.',
  'Now, on windy days, a little blue kite comes to visit {name} on the beach.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On a wild, windy day at the beach, {name}, Lumi the fox and Dream the bunny find a big blue kite with a long tail of bows, all tangled up in seaweed.',
  'They carefully untangle it. Then, WHOOSH! A huge gust catches the kite and lifts it high, and {name}, Lumi and Dream, holding tight to the string, go up with it!',
  'Up, up they fly, out over the sea. Far below, the waves look like a wrinkled blue blanket, and the boats look like little toys in the bath.',
  'Down below, a great grey whale comes up for air. PSHHH! It spouts a fountain of spray so high that it tickles their toes. “Hello, whale!”',
  'Next they fly right through a flock of pelicans. One of them politely offers them a fish from its big beak. “No, thank you!” they giggle.',
  'Then they sail over a tall ship with white sails. The sailors on deck wave their hats and cheer as the kite zooms by above the masts.',
  'But the wind is getting stronger, and the kite is pulling faster and faster. The beach is just a tiny line now, far, far behind them. Where are they going?',
  'Then {name} spots an old, faded tag tied to the kite’s tail. It says, “If found, please return to Kite Island.” The kite has been lost for a long time!',
  '“The kite isn’t running away,” says {name}. “It’s been trying to get home!” And just then, they see an island ahead, with hundreds of kites flying above it.',
  'The blue kite lands softly on the sand, and the other kites swoop down in a swirl of colors to welcome it home. They flutter their tails with joy.',
  'To thank them, the kites link their tails together into one long kite train. Up they go, and the kite train flies {name}, Lumi and Dream all the way home at sunset.',
  'And now, on every windy day, a little blue kite with a tail of bows flies over the sea to visit {name} on the beach, just to say hello.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On a wild, windy day at the beach, {name}, Lumi the fox and Dream the bunny find a big blue kite with a long tail of colorful bows, all tangled up in a heap of seaweed.',
  'They carefully untangle it, bow by bow. Then, WHOOSH! A huge gust catches the kite and lifts it high into the air, and {name}, Lumi and Dream, holding tight to the string, go up with it!',
  'Up, up they fly, far out over the sea. Far below, the waves look like a wrinkled blue blanket, and the fishing boats look like little toys floating in a bath.',
  'Down below, a great grey whale rises up for air. PSHHH! It spouts a fountain of spray so high that it sprinkles their toes. “Hello, whale!” they shout, and the whale waves a flipper.',
  'Next they fly right through the middle of a flock of pelicans. One of them politely offers them a fish from its big, stretchy beak. “No, thank you!” they giggle.',
  'Then they sail over a tall ship with big white sails. The sailors on deck look up in surprise, then wave their hats and cheer as the kite zooms by above the masts.',
  'But the wind is growing stronger, and the kite is pulling faster and faster. The beach is just a tiny line now, far, far behind them. Where in the world are they going?',
  'Then {name} spots an old, faded tag tied to the very end of the kite’s tail. It says, “If found, please return to Kite Island.” This kite has been lost for a long, long time!',
  '“The kite isn’t running away,” says {name}. “It’s been trying to get home!” And just then, they see an island ahead, with hundreds and hundreds of kites flying above it.',
  'The blue kite lands softly on the warm sand, and all the other kites swoop down in a swirl of colors to welcome it home. They flutter their tails and dance in the air with joy.',
  'To say thank you, the kites link their tails together into one long, long kite train. Up they go, and the kite train flies {name}, Lumi and Dream all the way home across the sea at sunset.',
  'And now, on every windy day, a little blue kite with a tail of colorful bows flies all the way over the sea to visit {name} on the beach, just to say hello.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On a wild, windy day at the beach, with the waves crashing and the seagulls tumbling about in the air, {name}, Lumi the fox and Dream the bunny find a big blue kite with a long tail of colorful bows, all tangled up in a heap of seaweed.',
  'They carefully untangle it, bow by bow, string by string. Then, WHOOSH! A huge gust catches the kite and lifts it high into the air, and {name}, Lumi and Dream, holding tight to the string with all their might, go sailing up with it!',
  'Up, up they fly, far out over the sea. Far below, the waves look like a wrinkled blue blanket that someone forgot to smooth out, and the fishing boats look like little toys floating in a bath.',
  'Down below them, a great grey whale rises slowly up for air. PSHHH! It spouts a fountain of spray so high that it sprinkles their dangling toes. “Hello, whale!” they shout, and the whale waves a huge flipper back.',
  'Next they fly right through the middle of a flock of pelicans, who squawk in surprise. One of them politely offers them a fish from its big, stretchy beak, as a welcome gift. “No, thank you!” they giggle. “But it’s very kind of you!”',
  'Then they sail over a tall ship with big white sails puffed out by the wind. The sailors on deck look up in great surprise, then wave their hats and cheer as the kite zooms by, just above the tops of the masts.',
  'But the wind is growing stronger and stronger, and the kite is pulling faster and faster across the sky. The beach is just a tiny golden line now, far, far behind them. Where in the world is this kite taking them?',
  'Then {name} spots an old, faded tag tied to the very end of the kite’s long tail, flapping in the wind. It says, in curly writing, “If found, please return to Kite Island.” This kite has been lost for a long, long time!',
  '“The kite isn’t running away with us,” says {name}. “It’s been trying to get home!” And just then, they see an island ahead, rising out of the sea, with hundreds and hundreds of kites flying above it like a cloud of colors.',
  'The blue kite lands softly on the warm white sand, and all the other kites swoop down in a great swirl of colors to welcome it home. They flutter their tails and loop and dance in the air with joy. The lost kite is home at last.',
  'To say thank you, the kites link their tails together into one long, long kite train that stretches across the sky. Up they go, and the kite train flies {name}, Lumi and Dream all the way home across the sea, glowing pink and gold at sunset.',
  'And now, on every windy day, a little blue kite with a tail of colorful bows flies all the way over the sea to visit {name} on the beach. It does a loop, wiggles its tail, and flies home again, just to say hello.',
];

export default {
  id: 'kite-that-pulled-us-across-the-sea',
  title: 'The Kite That Pulled Us Across the Sea',
  mood: 'daytime',
  genre: 'adventure',
  blurb:
    'On a wild, windy day you find a big blue kite tangled in seaweed. You untangle it, and WHOOSH, a gust lifts the kite, and you, high into the sky and far out over the sea!',
  lesson:
    'Things that seem to be running away might just be trying to get home. Help them get there.',
  artStyle:
    'Breezy, sweeping adventure picture-book art in bright watercolor with big skies and exaggerated scale: a windy beach, a big blue kite with a long tail of colorful bows, the child and friends dangling from the string high over a wrinkled blue sea, a whale spouting spray, a flock of pelicans (one offering a fish), a tall ship with sailors waving hats, an old faded tag on the kite tail, an island with hundreds of colorful kites in the sky, a long kite train at a pink and gold sunset. Ocean blue, sky cyan, sunset pink and rainbow kite colors. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Thrilling, joyful and clear.',
  scenes: [
    'A windy beach; the child, Lumi the orange fox and Dream the white bunny finding a big blue kite tangled in seaweed.',
    'A huge gust lifting the kite and the friends, holding the string, into the sky.',
    'The friends flying high over a sea that looks like a wrinkled blue blanket.',
    'A grey whale spouting spray up to the friends’ toes.',
    'The friends flying through a flock of pelicans; one politely offering a fish.',
    'A tall ship with white sails; sailors waving their hats.',
    'The kite pulling faster; the beach a tiny line far behind.',
    'Close-up of an old faded tag on the kite tail: “Please return to Kite Island.”',
    'An island ahead with hundreds of colorful kites flying above it.',
    'The blue kite landing on white sand; other kites swooping down to welcome it.',
    'A long kite train carrying the friends home across the sea at sunset.',
    'The child on the beach waving to a little blue kite doing a loop.',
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
      ask: 'How should {name} fly: holding the string with both hands, or holding on with one hand and waving?',
      options: [
        {
          icon: '🪁',
          label: 'Hold the string',
          line: '{name} holds the string tight with both hands, feet dangling over the sea.',
        },
        {
          icon: '👋',
          label: 'Hold on with one hand and wave',
          line: '{name} holds on with one hand and waves hello to the clouds. Wheee!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} shout to the island: “Ahoy!” or “We brought your kite home!”?',
      options: [
        {
          icon: '⚓',
          label: '“Ahoy!”',
          line: '“Ahoy, Kite Island!” shouts {name}. Every kite on the island turns to look.',
        },
        {
          icon: '📣',
          label: '“We brought your kite!”',
          line: '“We brought your kite home!” shouts {name}. The kites cheer with a flutter.',
        },
      ],
    },
  ],
} satisfies StarterStory;
