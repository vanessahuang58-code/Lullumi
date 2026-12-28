import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Fishing Day, {name}!',
  '“THIS big!” Bonk!',
  'What’s on the line?',
  'Let me grow! SPLOSH!',
  'Tiny chalk fish.',
  'What’s on the line? SPLOSH!',
  'Same fish! Plop!',
  'Let me grow! SPLOSH!',
  'Empty board. Grumble.',
  '{name}: Same fish!',
  'Hmm. Keep it!',
  'Draw round. SPLOSH!',
  '“THIS big!” Hooray!',
  'See you tomorrow, Nubbles!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Fishing Day! You catch a fish and draw around it with chalk. Then you put it back. {name} helps Bartholomew. He’s a big yak.',
  '“One time, I almost caught a fish THIS big!” says Bartholomew. He holds his arms out so wide that he knocks things over. Now he puts food on his hook for the fish.',
  '“Bartholomew, Bartholomew, what’s on your line?” “It’s a teeny tiny fish!”',
  '“Let me go, and let me grow!” says the fish. “Come back tomorrow, and I’ll be so BIG!” So Bartholomew lets it go. SPLOSH!',
  'Next to him, Auntie Sedgewick catches a little fish. She’s a tortoise. She draws around it with chalk. “That’s too small,” says Bartholomew. “I want a BIG one.”',
  '“Bartholomew, Bartholomew, what’s on your line?” “It’s a teeny tiny fish!” “Let me go, and let me grow!” So he lets it go. SPLOSH!',
  '{name} looks at the fish’s crooked fin. “I saw that fin before! It’s the same fish!” But Bartholomew doesn’t hear. He knocks the chalk into the sea. Plop!',
  '“Bartholomew, Bartholomew, what’s on your line?” It’s the same tiny fish! “Let me go, and let me grow!” SPLOSH!',
  'The day is almost over. Everyone has fish drawn on their boards. But Bartholomew’s board is empty. He’s sad.',
  'He tries one last time. It’s a teeny tiny fish! “Let me go, and let me…” “Wait!” says {name}. “That’s Nubbles! It’s the same fish, and he never gets bigger!”',
  'Bartholomew thinks about it. “I kept waiting for a big fish,” he says. “But I had a little fish all day. A little fish is better than no fish!”',
  '{name} finds one last piece of chalk. Bartholomew draws around Nubbles. Then he puts Nubbles back in the sea. SPLOSH!',
  '“How big was your fish?” everyone asks. He holds up two fingers, very close together. “THIS big!” And they all cheer!',
  'The next day, they fish again. “What’s on your line?” “It’s Nubbles!” Bartholomew laughs. “See you tomorrow, Nubbles!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Fishing Day at Pebblecrook Harbour! You catch a fish, draw round it in chalk on your Brag Board, and put it back. {name} holds the chalk bucket for Bartholomew Woolstrap.',
  'Bartholomew is a yak with a beard down to his wellies. “I once nearly caught one THIS big!” His arms knock over Auntie Sedgewick’s flask.',
  'He drops in his cheese-and-pickle crumbs. “Woolstrap, Woolstrap, what’s on your line?” “A teeny tiny fish!”',
  '“Let me go, let me grow!” squeaks the fish. “Come back tomorrow, I’ll be ENORMOUS!” Bartholomew wants an enormous fish. “Off you go, then!” SPLOSH!',
  'Next door, Auntie Sedgewick the tortoise draws round her little fish and hums. “Tiddlers,” says Bartholomew. “I want a BIG one.”',
  '“Woolstrap, Woolstrap, what’s on your line?” “A teeny tiny fish!” “Let me go, let me grow!” SPLOSH!',
  '{name} spots a crooked fin and a freckle like a star. “I’ve seen those before! It’s the same fish!” But Bartholomew isn’t listening. His arms are out again. Plop goes the chalk bucket.',
  '“Woolstrap, Woolstrap, what’s on your line?” “A teeny tiny fish!” “Let me go, let me grow!” SPLOSH! The sun sinks lower.',
  'Every Brag Board on the harbour is covered in chalk fish. But Bartholomew’s board is empty. “Grumble, grumble,” he says into his beard.',
  'One last time. “Woolstrap, Woolstrap, what’s on your line?” “Let me go, let me gr—” “Wait!” says {name}. “That’s Nubbles! He hasn’t grown one bit!”',
  'Bartholomew’s beard twitches. He thinks. “All day I waited for a big fish,” he says slowly. “But a little fish on my board is better than a big fish in a maybe.”',
  '{name} finds one last stub of chalk. Bartholomew draws round Nubbles on his board: a teeny, tiny outline. “Get my good fin!” says Nubbles. SPLOSH!',
  '“How big was yours, Woolstrap?” He holds up two fingers, pinched close. “THIS big!” And everybody cheers, Auntie Sedgewick loudest of all.',
  'Next morning: “Woolstrap, Woolstrap, what’s on your line?” “Nubbles again! Same size!” “Let me go, let me—” “Oh, go on, then. See you tomorrow!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Fishing Day at Pebblecrook Harbour! The rule is simple: catch a fish, draw round it in chalk on your Brag Board, then put it back. {name} holds the chalk bucket for Bartholomew Woolstrap.',
  'Bartholomew is a shaggy yak with a beard down to his wellies. “Last year I nearly caught one THIS big!” he says, flinging his arms out. Bonk! Over goes Auntie Sedgewick’s flask.',
  'He drops his line in, baited with cheese-and-pickle crumbs. Something tugs! “Woolstrap, Woolstrap, what’s on your line?” Up it comes. “A teeny tiny fish!”',
  '“Let me go, let me grow!” squeaks the fish. “Come back tomorrow and I’ll be ENORMOUS!” Bartholomew’s eyes go dreamy. “Enormous? Off you go, then!” SPLOSH!',
  'Next door, Auntie Sedgewick the tortoise catches a little fish, draws round it, lets it go and hums. Her board is filling up. “Tiddlers,” sniffs Bartholomew. “I want a BIG one.”',
  'Tug! “Woolstrap, Woolstrap, what’s on your line?” “A teeny tiny fish!” “Let me go, let me grow! Tomorrow I’ll be ENORMOUS!” “Off you go, then!” SPLOSH!',
  '{name} spots something: a crooked fin and a freckle shaped like a star. “It’s the same fish!” But Bartholomew’s arms are out again for a story. Bonk! Plop! There goes the chalk bucket.',
  'Tug! “Woolstrap, Woolstrap, what’s on your line?” “A teeny tiny fish!” “Let me go, let me grow!” SPLOSH! The sun sinks lower and pinker over the harbour.',
  'The bell rings: Brag Board time. Every board is covered in chalk fish, big and small. Bartholomew’s board is completely empty. “Grumble, grumble,” he says into his beard.',
  'One last cast. Tug! “Woolstrap, Woolstrap, what’s on your line?” “Let me go, let me gr—” “Wait!” says {name}. “That’s the same fish ALL DAY. He hasn’t grown one bit!”',
  '“Well,” says the fish, whose name is Nubbles, “maybe a smidge.” He hasn’t. Bartholomew’s beard twitches. He thinks. “A little fish on my board,” he says slowly, “is better than a big fish in a maybe.”',
  'But the chalk is in the sea! Luckily {name} has one last stub in a pocket. Bartholomew draws round Nubbles: a teeny, tiny outline. “Get my good fin!” says Nubbles. Then SPLOSH, home he goes.',
  '“So how big was yours, Woolstrap?” everybody asks. Bartholomew lifts his arms… then holds up two fingers, pinched close together. “THIS big!” And everybody cheers, Auntie Sedgewick loudest of all.',
  'Next morning, tug! “Woolstrap, Woolstrap, what’s on your line?” “Nubbles again! Same size!” “Let me go, let me—” “Oh, go on, then,” says Bartholomew. {name} waves. “See you tomorrow, Nubbles!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Fishing Day at Pebblecrook Harbour! The rule is simple: catch a fish, draw round it in chalk on your Brag Board, then put it gently back. {name} holds the chalk bucket for Bartholomew Woolstrap.',
  'Bartholomew is a shaggy yak with a beard down to his wellies and a fishing hat full of hooks. “Last year I nearly caught one THIS big!” he says, flinging his arms out. Bonk! Over goes Auntie Sedgewick’s flask.',
  'He drops his line in, baited with his favorite cheese-and-pickle crumbs. Something tugs! “Woolstrap, Woolstrap, what’s on your line?” Up it comes, wriggling. “A teeny tiny fish!”',
  '“Let me go, let me grow!” squeaks the fish. “Come back tomorrow and I’ll be ENORMOUS!” Bartholomew’s eyes go all dreamy. “Enormous, you say? Off you go, then!” SPLOSH!',
  'Next door, Auntie Sedgewick the tortoise catches a little fish, draws round it, lets it go and hums a happy hum. Her board is filling up nicely. “Tiddlers,” sniffs Bartholomew. “I want a BIG one.”',
  'Tug! “Woolstrap, Woolstrap, what’s on your line?” “A teeny tiny fish!” “Let me go, let me grow! Tomorrow I’ll be ENORMOUS!” “Off you go, then!” SPLOSH!',
  '{name} spots something: a crooked fin and a freckle shaped like a star. “Bartholomew, it’s the same fish!” But his arms are already out again for another story. Bonk! Plop! There goes the chalk bucket.',
  'Tug! “Woolstrap, Woolstrap, what’s on your line?” “A teeny tiny fish!” “Let me go, let me grow!” “Off you go!” SPLOSH! The sun sinks lower and pinker over the harbour.',
  'The harbour bell rings: Brag Board time. Every board is covered in chalk fish, big and small and wiggly. Bartholomew’s board is completely empty. “Grumble, grumble, grumble,” he says into his beard.',
  'One last cast. Tug! “Woolstrap, Woolstrap, what’s on your line?” “Let me go, let me gr—” “Wait!” says {name}. “That’s the same fish ALL DAY long. He hasn’t grown one single bit!”',
  '“Well,” says the fish, whose name is Nubbles, “maybe a smidge.” He hasn’t. Bartholomew’s beard twitches while he thinks. “A little fish on my board,” he says slowly, “is better than a big fish in a maybe.”',
  'But the chalk is at the bottom of the sea! Luckily {name} has one last stub in a pocket. Bartholomew draws round Nubbles: a teeny, tiny outline. “Get my good fin!” says Nubbles. Then SPLOSH, home he goes.',
  '“So how big was yours, Woolstrap?” everybody asks. Bartholomew lifts his arms out wide… then stops, and holds up two fingers, pinched close together. “THIS big!” And everybody cheers, Auntie Sedgewick loudest of all.',
  'Next morning, tug! “Woolstrap, Woolstrap, what’s on your line?” “Nubbles again! Same size!” “Let me go, let me—” “Oh, go on, then,” says Bartholomew, smiling into his beard. {name} waves. “See you tomorrow, Nubbles!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s Fishing Day at Pebblecrook Harbour, under a big pink moon that hasn’t quite gone to bed! The rule is simple: catch a fish, draw round it in chalk on your Brag Board, then put it gently back. {name} holds the chalk bucket for Bartholomew Woolstrap.',
  'Bartholomew is a shaggy yak with a beard down to his wellies and a fishing hat stuck all over with hooks. “Last year I nearly caught one THIS big!” he says, flinging his arms out wide. Bonk! Over goes Auntie Sedgewick’s flask of tea.',
  'He drops his line into the green water, baited with his very favorite cheese-and-pickle crumbs. Something tugs! “Woolstrap, Woolstrap, what’s on your line?” Up it comes, wriggling and blinking. “A teeny tiny fish!”',
  '“Let me go, let me grow!” squeaks the fish. “Come back tomorrow and I’ll be ENORMOUS! Bigger than your boat!” Bartholomew’s eyes go all dreamy. “Enormous, you say? Bigger than my boat? Off you go, then!” SPLOSH!',
  'Next door, Auntie Sedgewick the tortoise catches a little fish, draws round it carefully, lets it go and hums a happy hum. Her board is filling up nicely. “Tiddlers,” sniffs Bartholomew. “I don’t want tiddlers. I want a BIG one.”',
  'Tug! “Woolstrap, Woolstrap, what’s on your line?” “A teeny tiny fish!” “Let me go, let me grow! Tomorrow I’ll be ENORMOUS!” Bartholomew sighs a dreamy sigh. “Off you go, then!” SPLOSH!',
  '{name} spots something important: a crooked little fin and a freckle shaped exactly like a star. “Bartholomew, it’s the same fish!” But his arms are already flying out for another story. Bonk! Plop! There goes the chalk bucket.',
  'Tug! “Woolstrap, Woolstrap, what’s on your line?” “A teeny tiny fish!” “Let me go, let me grow!” “Oh, all right. Off you go!” SPLOSH! The sun sinks lower and pinker over the bobbing boats.',
  'The harbour bell rings: Brag Board time. Every board is covered in chalk fish, big and small and wiggly and spotty. Bartholomew’s board is completely, totally empty. “Grumble, grumble, grumble,” he says into his enormous beard.',
  'One last cast. Tug! “Woolstrap, Woolstrap, what’s on your line?” “Let me go, let me gr—” “Wait!” says {name}, pointing at the star-shaped freckle. “That’s the same fish ALL DAY long. He hasn’t grown one single bit!”',
  '“Well,” says the fish, whose name is Nubbles, “maybe a smidge.” He hasn’t. Not even a smidge. Bartholomew’s beard twitches while he thinks. “A little fish on my board,” he says slowly, “is better than a big fish in a maybe.”',
  'But the chalk is at the bottom of the sea! Luckily {name} has one last stub in a pocket. Bartholomew draws round Nubbles, very carefully: a teeny, tiny outline. “Make sure you get my good fin!” says Nubbles. Then SPLOSH, home he goes.',
  '“So how big was yours, Woolstrap?” everybody asks. Bartholomew starts to fling his arms out wide… then stops, and holds up two fingers, pinched close together. “THIS big!” And everybody cheers, Auntie Sedgewick loudest of all.',
  'Next morning, tug! “Woolstrap, Woolstrap, what’s on your line?” “Nubbles again! Exactly the same size!” “Let me go, let me—” “Oh, go on, then,” says Bartholomew, smiling into his beard. {name} waves. “See you tomorrow, Nubbles!”',
];

export default {
  id: 'bartholomew-woolstrap-caught-one-this-big',
  title: 'Bartholomew Woolstrap Caught One THIS Big',
  mood: 'daytime',
  genre: 'fablesEnough',
  voice: 'repeat-predict',
  touches: ['shout-along', 'grumpy-heart', 'small-outsmarts-big'],
  source: {
    tale: 'The Fisherman and the Little Fish',
    origin: "Aesop's Fables (Townsend no. 138)",
  },
  blurb:
    'Bartholomew Woolstrap the yak only wants a fish THIS big for his Brag Board, so every time a teeny tiny fish says “Let me go, let me grow!”, back it goes. SPLOSH! {name} is the only one who notices it’s the same fish every single time.',
  lesson: 'A little thing you really have is better than a big thing you only might get.',
  artStyle:
    'Breezy seaside risograph-style prints with a limited ink palette (coral pink, sea teal, sunny yellow and navy) and visible grain and slightly off-register outlines: Pebblecrook Harbour with a stone wall, bobbing boats, gulls, a harbour bell, a pale pink moon still in the morning sky, and a row of black chalkboard Brag Boards covered in white chalk outlines of fish. Bartholomew Woolstrap is a huge, shaggy brown yak with curly horns, a beard that reaches his yellow wellies (with a few crumbs in it), and a floppy fishing hat stuck all over with hooks; whenever he tells a story his arms fling out wide with motion lines and knock something over. Nubbles is a teeny silver fish, about the size of a thumb, with one crooked fin, a star-shaped freckle on his side and a very cheeky grin. Auntie Sedgewick is a small, old, green tortoise in a knitted shawl with a tartan flask, whose board fills up with neat little chalk fish. The child holds a red chalk bucket and later a single chalk stub. Every time a fish goes back there is a big comic SPLOSH.',
  scenes: [
    'Pebblecrook Harbour on Fishing Day: the row of Brag Boards; Bartholomew the yak with his fishing rod; the child holding the red chalk bucket.',
    'Bartholomew flinging his arms out wide mid-story, knocking over Auntie Sedgewick’s tartan flask.',
    'Bartholomew reeling in; a teeny silver fish dangling, much smaller than his enormous hoof.',
    'The tiny fish puffing itself up and boasting; Bartholomew dreamy, imagining a giant fish; then a big SPLOSH.',
    'Auntie Sedgewick drawing round a little fish on her board, humming; Bartholomew sniffing at it.',
    'The same tug, the same tiny fish, the same SPLOSH; Bartholomew’s board still empty.',
    'Close-up: the child pointing at the crooked fin and star-shaped freckle; behind, Bartholomew’s arms knocking the chalk bucket into the sea (plop!).',
    'A third SPLOSH; the sun sinking pink over the boats; Auntie Sedgewick’s board now nearly full.',
    'The harbour bell ringing; every board covered in chalk fish except Bartholomew’s, which is completely blank; Bartholomew grumbling into his beard.',
    'One last catch: the child pointing at the star freckle, Nubbles looking guilty on the hook.',
    'Bartholomew thinking hard, beard twitching; Nubbles trying to look bigger by puffing out his cheeks.',
    'The child handing over one chalk stub; Bartholomew drawing a teeny outline round Nubbles; Nubbles posing; SPLOSH.',
    'Everyone at the Brag Boards; Bartholomew holding up two pinched fingers; the crowd cheering, Auntie Sedgewick loudest.',
    'Next morning: Nubbles on the line again, grinning; the tiny chalk fish still on the board labeled “NUBBLES, THIS BIG”; the child waving.',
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
      ask: 'What should {name} help put on the hook: cheese-and-pickle crumbs, or a crumbly oat biscuit?',
      options: [
        {
          icon: '🧀',
          label: 'Cheese crumbs',
          line: '{name} sprinkles on cheese-and-pickle crumbs. Yum!',
        },
        {
          icon: '🍪',
          label: 'An oat biscuit',
          line: '{name} crumbles on an oat biscuit. Yum!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} cheer up grumbly Bartholomew: a pat on his woolly arm, or a silly fish joke?',
      options: [
        {
          icon: '🤗',
          label: 'A woolly pat',
          line: '{name} pats Bartholomew’s woolly arm. “One more try!”',
        },
        {
          icon: '🐟',
          label: 'A silly fish joke',
          line: '{name} tells a silly fish joke. Bartholomew nearly smiles. “One more try.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
