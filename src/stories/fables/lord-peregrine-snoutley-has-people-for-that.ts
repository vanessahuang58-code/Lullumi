import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Me? Lord Snoutley!',
  'No Wetherby. Boat!',
  'Push, {name}!',
  'Wobble… SPLOSH!',
  'Help! Turtle!',
  'Statue? Buns?',
  'Kick? Not me!',
  'Geese! HONK. Splosh!',
  'Wait… wait…',
  '{name}: Pigs swim!',
  'Frogs! Oh no.',
  'Kick. Oh!',
  'Kick, kick, paddle!',
  'I did it!',
  'One soggy bun.',
  'Tuesday swim!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I am Lord Snoutley. I don’t do things. I have people.',
  'But Wetherby has a day off. So I go boating alone.',
  'I don’t row. {name} gives my boat a push.',
  'Wind fills my parasol. The boat tips. SPLOSH!',
  'I shout for the Lake Keeper. Up comes a giant turtle!',
  '“Carry me to shore! I’ll give you a golden statue!”',
  '“I’ll swim beside you. But you must kick too.” Kick? Me?',
  'I promise three geese pearls. They tug. HONK! Splosh.',
  'I wait for the shore to come to me. It doesn’t.',
  '{name} shouts, “Pigs can swim!” I have never tried.',
  'I’m drifting to the Muddy End, where the frogs laugh.',
  'So I kick one leg. Oh! I move!',
  'Kick, kick, paddle! I am very good at this!',
  '{name} pulls me up. “You did the swimming,” says the turtle.',
  'I have no statue. But I share my soggy bun.',
  'I still have people. But on Tuesdays, I swim!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am Lord Peregrine Snoutley, and I do not do things. I have people for that. Wetherby even curls my tail.',
  'But today Wetherby’s note says, “Gone to sit down. Back Tuesday.” So I go boating on Lake Wobblemere. How hard can it be?',
  'I do not row. I lie back with my parasol and my cream buns, and {name} gives the boat a push.',
  'In the middle of the lake, the wind fills my parasol like a sail. The boat tips. SPLOSH! My buns float away.',
  'I bob in my duck-shaped ring and shout for the Lake Keeper. Up rises Grandmother Wimbledrift, a turtle as big as an island.',
  '“Carry me to shore,” I say, “and I will give you a golden statue of ME. And a hundred cream buns!”',
  '“I will swim beside you, every stroke,” she says. “But you must kick your trotters too.” Kick? I have people for that.',
  'Three geese fly over. I promise them pearls. (I have no pearls.) They tug my ring. HONK! Up an inch. SPLOSH. Down again.',
  'So I wait for the shore to come to me. I wait and wait. The shore does not come. Wimbledrift raises one eyebrow.',
  'From the jetty, {name} shouts, “Pigs can swim! Real pigs are good swimmers!” Nonsense, I think. I have never even tried.',
  'And now I am drifting toward the Muddy End, where the frogs sit in a row and laugh at everybody. Oh no.',
  'So I kick one trotter. Most undignified. But I move! A little. “Again,” says Wimbledrift, swimming right beside me.',
  'Kick, kick, paddle, paddle! The Pig Paddle! It turns out I am extremely good at this. The frogs look very disappointed.',
  '{name} helps me onto the jetty. “I swam beside you,” says Wimbledrift. “But you did the swimming.” Wishing is fine. Kicking works.',
  'I have no golden statue. So I give her the only thing I have: one soggy cream bun. And Wetherby finds me curling my own tail!',
  'I am Lord Peregrine Snoutley. I still have people for most things. But on Tuesdays, I swim, and {name} counts my laps.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am Lord Peregrine Snoutley, and I do not do things. I have people for that. Wetherby the heron butters my toast, fluffs my pillow and even curls my tail every morning.',
  'But today there is a note on my door: “Gone to sit down. Back Tuesday. Wetherby.” So I decide to go boating on Lake Wobblemere all by myself. How hard can it be?',
  'I do not row, obviously. I lie back in the boat with my frilly parasol and a bag of cream buns, and {name}, from the Boat Hut, gives me a push.',
  'In the middle of the lake, a breeze fills my parasol like a sail. The boat wobbles. The boat tips. SPLOSH! I bob in my duck-shaped ring while my buns float away.',
  'I do what any lord would do. I shout for help. “LAKE KEEPER!” Up rises Grandmother Wimbledrift, an old turtle as big as an island, with a lily pad on her head.',
  '“Carry me to shore,” I say, “and I shall give you a golden statue. Of me. And a hundred cream buns. And a fountain shaped like my nose!”',
  '“I will swim beside you, every single stroke,” she says. “But you must kick your trotters too.” Kick? Me? I have people for that. I fold my trotters.',
  'Three geese fly over. I promise them a sack of pearls (I have no pearls) to carry me home. They grab my ring. HONK! HEAVE! Up one inch. SPLOSH! Down again.',
  'So I wait for the shore to come to me. I wait, and I wait, and I think very hard about the shore. It does not come. Wimbledrift raises one eyebrow.',
  'From the jetty, {name} shouts, “Pigs can swim! Real pigs are good swimmers!” Nonsense, I think. I have never even tried. Which, now I think about it, is not the same thing.',
  'And now I am drifting toward the Muddy End, where the frogs sit in a long green row and laugh at everybody who floats past. I cannot be laughed at. I am a lord.',
  'So I kick one trotter. Most undignified. But I move! Just a little. “Again,” says Wimbledrift, swimming slowly beside me. So I kick again. And again.',
  'Kick, kick, paddle, paddle! I invent the Pig Paddle! It turns out I am extremely good at this. Wimbledrift swims beside me every stroke. The frogs look very disappointed.',
  '{name} helps me up onto the jetty, dripping. “I swam beside you,” says Wimbledrift, “but you did the swimming.” Asking for help is good. Kicking your own trotters is even better.',
  'I have no golden statue, so I give her the only thing I have: one soggy cream bun, fished out of the reeds. On Tuesday, Wetherby comes home and finds me curling my own tail!',
  'I am Lord Peregrine Snoutley. I still have people for most things. But on Tuesdays I swim with Wimbledrift, and {name} sits on the jetty, counting my laps.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am Lord Peregrine Snoutley, and I do not do things. I have people for that. Wetherby the heron butters my toast, fluffs my pillow, reads me the news and even curls my tail every morning.',
  'But today there is a note pinned to my door: “Gone to sit down. Back Tuesday. Wetherby.” So I decide to go boating on Lake Wobblemere all by myself. Honestly, how hard can it be?',
  'I do not row, obviously. Rowing is for people. I lie back in the boat with my frilly parasol and a paper bag of cream buns, and {name}, from the Boat Hut, gives me a push.',
  'In the middle of the lake, a breeze fills my parasol like a sail. The boat wobbles. The boat tips. SPLOSH! I bob about in my duck-shaped rubber ring while my cream buns float away.',
  'I do what any lord would do. I shout for help. “LAKE KEEPER!” Up rises Grandmother Wimbledrift, an old turtle as big as an island, with a lily pad on her head and very bushy eyebrows.',
  '“Carry me to shore,” I say grandly, “and I shall give you a golden statue. Of me. And a hundred cream buns. And a fountain shaped exactly like my nose!”',
  '“I will swim beside you, every single stroke,” she says. “But you must kick your trotters too.” Kick? Me? I have people for that. I fold my trotters and wait.',
  'Three geese fly over. I promise them a sack of pearls (I do not have any pearls) if they will carry me home. They grab my ring. HONK! HEAVE! Up one inch. SPLOSH! Down again.',
  '“Promises don’t make you any lighter, Your Lordship,” honks a goose. So I wait for the shore to come to me. I wait, and I wait. It does not come. Wimbledrift raises one eyebrow.',
  'From the jetty, {name} shouts, “Pigs can swim! Real pigs are good swimmers!” Nonsense, I think. I have never even tried. Which, now I think about it, is not quite the same thing.',
  'And now I am drifting toward the Muddy End, where the frogs sit in a long green row and laugh at everybody who floats past. I cannot be laughed at by frogs. I am a lord.',
  'So I kick one trotter. Most undignified. But I move! Just a little. “Again,” says Wimbledrift, swimming slowly beside me. So I kick again. And again. And then with all four trotters.',
  'Kick, kick, paddle, paddle! I invent the Pig Paddle! It turns out I am extremely, remarkably good at this. Wimbledrift swims beside me every stroke. The frogs look very disappointed indeed.',
  '{name} helps me up onto the jetty, dripping. “I swam beside you,” says Wimbledrift, “but you did the swimming.” Asking for help is good. Kicking your own trotters as well is even better.',
  'I have no golden statue, so I give her the only thing I have: one soggy cream bun, fished out of the reeds. She says it is delicious. On Tuesday, Wetherby comes home and finds me curling my own tail!',
  'I am Lord Peregrine Snoutley. I still have people for most things. But on Tuesdays I swim with Wimbledrift, Wetherby sits in a deckchair, and {name} sits on the jetty, counting my laps.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'I am Lord Peregrine Snoutley of Snoutley Hall, and I do not do things. I have people for that. Wetherby the heron butters my toast, fluffs my pillow, reads me the news and even curls my tail into a perfect spiral every morning.',
  'But today there is a note pinned to my door: “Gone to sit down. Back Tuesday. Wetherby.” So I decide to go boating on Lake Wobblemere all by myself. Honestly, how hard can it be? People do it all the time.',
  'I do not row, obviously. Rowing is for people. I lie back in the boat with my frilly parasol and a paper bag of cream buns, and {name}, who runs the Boat Hut, gives me a push with one sensible foot.',
  'In the very middle of the lake, a breeze fills my parasol like a sail. The boat wobbles. The boat tips. SPLOSH! I bob about in my duck-shaped rubber ring while my cream buns float away, one by one, like little ducklings.',
  'I do what any lord would do. I shout for help. “LAKE KEEPER! A LORD IS WET!” Up rises Grandmother Wimbledrift, an ancient turtle as big as an island, with a lily pad on her head and enormous bushy eyebrows.',
  '“Carry me to shore,” I say grandly, “and I shall give you a golden statue. Of me. And a hundred cream buns. And a fountain shaped exactly like my nose, which is a very fine nose, as you can see.”',
  '“I will swim beside you, every single stroke,” she says kindly. “But you must kick your trotters too.” Kick? Me? I have people for that. I fold my trotters across my tummy and wait to be carried.',
  'Three geese fly over. I promise them a whole sack of pearls (I do not have any pearls) if they will carry me home. They grab my ring in their beaks. HONK! HEAVE! Up one inch. SPLOSH! Down again.',
  '“Promises don’t make you any lighter, Your Lordship,” honks the biggest goose. So I wait for the shore to come to me. I wait, and I wait, and I think very hard at it. The shore does not come. Wimbledrift raises one eyebrow.',
  'From the jetty, {name} cups both hands and shouts, “Pigs can swim! Real pigs are good swimmers!” Nonsense, I think. I have never even tried. Which, now that I think about it, is not quite the same thing at all.',
  'And now I am drifting slowly toward the Muddy End, where the frogs sit in a long green row and laugh at everybody who floats past. I cannot possibly be laughed at by frogs. I am a lord. I have a parasol.',
  'So I kick one trotter. Most undignified. But I move! Just a little. “Again,” says Wimbledrift, swimming slowly beside me. So I kick again. And again. And then, rather bravely, with all four trotters at once.',
  'Kick, kick, paddle, paddle! I invent a stroke and call it the Pig Paddle! It turns out I am extremely, remarkably, astonishingly good at this. Wimbledrift swims beside me every stroke. The frogs look very disappointed indeed.',
  '{name} helps me up onto the jetty, dripping from my ears to my tail. “I swam beside you,” says Wimbledrift, “but you did the swimming.” It is good to ask for help. It is even better to kick your own trotters too.',
  'I have no golden statue, so I give her the only thing I actually have: one soggy cream bun, fished out of the reeds. She says it is delicious. And on Tuesday, Wetherby comes home and finds me curling my own tail!',
  'I am Lord Peregrine Snoutley. I still have people for most things. But on Tuesdays I swim laps with Wimbledrift, Wetherby finally sits in a deckchair, and {name} sits on the jetty with a whistle, counting every lap.',
];

export default {
  id: 'lord-peregrine-snoutley-has-people-for-that',
  title: 'Lord Peregrine Snoutley Has People for That',
  mood: 'daytime',
  genre: 'fablesEffort',
  voice: 'wry-first-person',
  touches: ['grumpy-heart', 'ask-why', 'oops-to-wow'],
  source: {
    tale: 'The Shipwrecked Man and Athena (pray, but swim too)',
    origin: 'Aesopic tradition',
  },
  blurb:
    'Lord Peregrine Snoutley has a heron to butter his toast and curl his tail. So when his boat tips over in the middle of the lake, he offers a giant turtle a golden statue and three geese a sack of pearls he does not have. Kicking? He has people for that. {name} has a fact for him.',
  lesson: 'It’s good to ask for help, but you have to help yourself too.',
  artStyle:
    'Sunny, slightly grand watercolor and ink with crisp pen lines and lots of white space, like an old country-house storybook gone silly: a round blue lake with reeds, a wooden jetty and a striped Boat Hut, Snoutley Hall on the far hill. Lord Peregrine Snoutley is a plump, very pink pig with a frilly white collar on a navy-and-white striped old-fashioned bathing suit, a frilly lace parasol, a duck-shaped yellow rubber ring, a snooty half-closed look and a tail curled into a perfect spiral (until it isn’t). Wetherby is a tall, thin, grey heron butler with a black bow tie and a silver tray, endlessly patient. Grandmother Wimbledrift is a gigantic, mossy, kind old turtle the size of a small island, with a lily pad on her head and two huge bushy white eyebrows that say everything. The three geese are white with orange beaks and grumpy faces. The frogs of the Muddy End sit in a long green row, holding their tummies. The child wears a Boat Hut cap and a whistle on a string. Palette: lake blue, reed green, cream-bun gold, pig pink, navy stripes.',
  scenes: [
    'Snoutley Hall: Wetherby the heron butler buttering toast, fluffing a pillow and curling the pig’s tail with a curling tong, while Lord Snoutley lounges.',
    'A note pinned to the door, “Gone to sit down. Back Tuesday”; Lord Snoutley marching to the lake with his parasol and a bag of cream buns.',
    'The Boat Hut: the child pushing the boat off with one foot while Lord Snoutley lies back under his parasol, two oars ignored beside him.',
    'Mid-lake: the parasol puffed like a sail, the boat tipping, a huge SPLOSH; the pig bobbing in a duck-shaped ring, cream buns floating off like ducklings.',
    'Grandmother Wimbledrift rising up out of the lake like a mossy island with eyebrows, lily pad on her head.',
    'Lord Snoutley making grand promises, with thought bubbles of a golden pig statue, a mountain of buns and a nose-shaped fountain.',
    'Wimbledrift calmly offering to swim beside him; the pig with his trotters folded firmly over his tummy.',
    'Three geese heaving his rubber ring up one inch, HONK, then dropping it with a splash; an empty thought bubble labeled “pearls”.',
    'The pig waiting with his eyes screwed shut, thinking hard at the far-away shore; Wimbledrift with one eyebrow raised.',
    'The child on the jetty, hands cupped, shouting; a little fact box with a happy pig paddling.',
    'The Muddy End: a long row of green frogs holding their tummies laughing as the pig drifts toward them, looking horrified.',
    'One pink trotter kicking, a small ripple; Wimbledrift swimming beside him, eyebrows encouraging.',
    'The Pig Paddle: the pig zooming along with all four trotters going, splashes everywhere; the frogs looking very disappointed.',
    'The child helping the dripping pig onto the jetty; Wimbledrift smiling beside them.',
    'The pig handing the giant turtle one soggy cream bun; inset: Wetherby back on Tuesday, dropping his tray as the pig curls his own tail.',
    'Tuesday laps: the pig and the turtle swimming side by side, Wetherby relaxing in a deckchair, the child on the jetty with a whistle counting laps.',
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
      ask: 'What should {name} hand Lord Snoutley for the boat: two wooden oars, or a paddle shaped like a big spoon?',
      options: [
        {
          icon: '🚣',
          label: 'Two wooden oars',
          line: '{name} hands me two oars. “Oars,” I say, “are for people.”',
        },
        {
          icon: '🥄',
          label: 'A big spoon paddle',
          line: '{name} hands me a paddle shaped like a spoon. “Spoons,” I say, “are for pudding.”',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} cheer from the jetty: clap and stamp, or sing a kicking song?',
      options: [
        {
          icon: '👏',
          label: 'Clap and stamp',
          line: '{name} claps and stamps on the jetty. Clap! Stamp! I pretend not to hear.',
        },
        {
          icon: '🎵',
          label: 'Sing a kicking song',
          line: '{name} sings, “Kick, kick, splash!” I pretend not to hear.',
        },
      ],
    },
  ],
} satisfies StarterStory;
