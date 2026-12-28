import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Walrus rules, {name}!',
  'Rule one: pie!',
  'Rule two: moustaches!',
  'Rule three: grumpy!',
  'Rule four: NEVER same boat!',
  'Oh no. One boat.',
  'Creak! Creak!',
  'MEE-MEE-POP!',
  '“Her end sinks!”',
  '“Hmph!” Splash.',
  '“My end too?”',
  '{name}: “ONE boat!”',
  'Scoop, scoop!',
  'Middle! Hole fixed!',
  '“It was me!”',
  'New rule: same boat!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} works on a little ferry. That’s a boat that takes people across the water. {name} knows all the rules about walruses!',
  'Rule one. Walruses LOVE fish pie. Yum!',
  'Rule two. Walruses LOVE their big moustaches. Bartleby combs his all day. Henrietta curls hers with a teaspoon.',
  'Rule three. Bartleby and Henrietta are mad at each other. Somebody threw a snowball thirty years ago, and they’re STILL mad!',
  'Rule four. This is a big one! NEVER put Bartleby and Henrietta in the same boat!',
  'But today is the Pie Fair, and it’s on an island. They both want to go. And Captain Squibb the puffin has only one boat. Uh-oh!',
  'Bartleby sits at the back. Henrietta sits at the front. They won’t look at each other. The boat goes up and down. Creak, creak!',
  'Henrietta sings a very high note. “MEEEE!” It’s so high that the plug pops out of the boat! POP! Now there’s a hole in it!',
  'Water comes in at the front. That’s where Henrietta sits. “Good!” says Bartleby. “She’ll get wet, and I won’t!”',
  '“I won’t ask HIM to help me!” says Henrietta. She sits in the water. It gets higher and higher.',
  'Then the water gets to the back of the boat. Now Bartleby is wet too! His pie floats away. “Hey! Why am I wet?”',
  '“There’s only ONE boat!” shouts {name}. “If her side sinks, your side sinks too! You’re in it together!”',
  'The walruses look at each other. Then they work fast! Bartleby throws out water with his comb. Henrietta throws out water with her teaspoon. But the hole is still open!',
  'Bartleby and Henrietta sit in the middle, side by side. Now the front of the boat comes up, and {name} can reach the hole. {name} plugs it up tight. They’re safe!',
  'They get to the fair. “I have to tell you something,” says Captain Squibb. “That old snowball? I threw it. I’m sorry!” They were mad for nothing!',
  'Here’s the new rule. ALWAYS put Bartleby and Henrietta in the same boat. Put them in the middle, and give them some pie!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is everything you need to know about the walruses of Floe Street. {name} knows it all, because {name} is the ferry deckhand.',
  'Rule One: walruses LOVE fish pie. Bartleby Blubbington bakes his with a pastry fish on top that winks.',
  'Rule Two: walruses LOVE their moustaches. Bartleby counts his whiskers every hour. Henrietta Whiskerwide curls hers with a teaspoon.',
  'Rule Three: Bartleby and Henrietta are cross with each other. They have been cross for thirty years, since the Great Snowball. Nobody remembers who threw it.',
  'Rule Four, the most important rule of all: NEVER, EVER put Bartleby and Henrietta in the same boat.',
  'So, of course, Saturday is the Pie Fair on Custard Isle. And there is only one ferry: Captain Squibb’s little boat, the Wobbly Dumpling.',
  'Bartleby stomps to the back. Henrietta stomps to the front. The boat see-saws. Creak! Creak! “Don’t rock the boat!” cries Captain Squibb.',
  'Bartleby counts whiskers, loudly. Henrietta sings, louder: “MEE-MEE-MEEEE!” Her top note is so high that it pops the plug right out of the boat. POP! Now there’s a hole!',
  'Water bubbles in at the front. “Captain, which end sinks first?” asks Bartleby. “The front.” “Splendid! She gets soggy first!”',
  '“Hmph! I won’t ask HIM for help,” says Henrietta. So she just sits there in the puddle, and the puddle gets bigger and bigger.',
  'Then the water trickles to the back. Bartleby’s tail gets wet. His pie floats away. “Why is MY end soggy?”',
  '{name} points at the hole. “There is only ONE boat! If the front sinks, the back sinks too. You’re in the same boat!”',
  'The walruses look at each other for the first time in thirty years. Bartleby scoops with his comb. Henrietta scoops with her teaspoon.',
  '“Sit in the middle, together!” calls Captain Squibb. They squeeze in, moustache to moustache. That lifts the front out of the water, and {name} fills the hole! Safe!',
  'At the Pie Fair, Henrietta shares her pie. Then Captain Squibb coughs. “About that Great Snowball… it was me. Sorry!”',
  'New rule: ALWAYS put Bartleby and Henrietta in the same boat. In the middle. With pie.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is everything you need to know about the walruses of Floe Street, a chilly little street of blue igloos. {name} knows it all, because {name} is the deckhand on the ferry.',
  'Rule One: walruses LOVE fish pie. Bartleby Blubbington bakes his with a pastry fish on top that winks. He carries it everywhere, in case of emergencies. Pie emergencies.',
  'Rule Two: walruses LOVE their moustaches. Bartleby counts his whiskers every hour. He has four hundred and twelve. Henrietta Whiskerwide curls hers with a teaspoon, and when she’s cross, she sings: MEE-MEE-MEE!',
  'Rule Three: Bartleby and Henrietta have been cross with each other for thirty years, ever since the Great Snowball. Nobody remembers who threw it. They only talk through a seagull.',
  'Rule Four, the most important rule of all: NEVER, EVER, under any circumstances, put Bartleby and Henrietta in the same boat. Write it down. Underline it twice.',
  'So, of course, Saturday is the Pie Fair on Custard Isle. And there is only one ferry: the Wobbly Dumpling, with Captain Squibb the puffin at the wheel. “All aboard!”',
  'Bartleby stomps to the back. Henrietta stomps to the front. The little boat see-saws up and down. Creak! Creak! “Rule Five,” cries Captain Squibb. “Don’t rock the boat!”',
  'Bartleby counts his whiskers, loudly. “Four hundred and ELEVEN…” Henrietta sings, louder. “MEE-MEE-MEEEEE!” Her very highest note pops the plug right out of the bottom of the boat. POP!',
  'Water bubbles in at the front. Bartleby leans back. “Captain, which end will sink first?” “The front, I expect.” “Splendid!” says Bartleby. “Then SHE gets soggy first.”',
  'Henrietta folds her flippers. “Hmph! I would rather sit in a puddle than ask HIM for help.” So she sits in a puddle. The puddle gets bigger. And bigger.',
  'Then the water trickles all the way to the back. Bartleby’s tail gets wet. His pie floats off, winking. “Captain! Why is MY end soggy?”',
  '{name} points at the hole, then at both walruses. “There is only ONE boat! If the front sinks, the back sinks too. You’re in the same boat!”',
  'The walruses look at each other for the first time in thirty years. “Do you have a bucket?” “I have a teaspoon.” “I have a comb.” Scoop, scoop. It is not enough.',
  '“Sit in the middle, together!” calls Captain Squibb. They squeeze in, moustache to moustache. Up comes the front, out of the water. {name} plugs the hole. Hooray!',
  'At the Pie Fair, Henrietta shares her pie with Bartleby. Then Captain Squibb coughs. “About that Great Snowball, thirty years ago… it was me. I was aiming at a seagull. Sorry!”',
  'New rules: Bartleby and Henrietta are best friends. They count each other’s whiskers and sing duets. And ALWAYS put them in the same boat. In the middle. With pie.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is everything you need to know about the walruses of Floe Street, a chilly little street of blue igloos by the sea. {name} knows it all, because {name} is the deckhand on the ferry and hears everything.',
  'Rule One: walruses LOVE fish pie. Bartleby Blubbington bakes his with a pastry fish on top that winks at you. He carries it everywhere in a tartan tin, in case of emergencies. Pie emergencies.',
  'Rule Two: walruses LOVE their moustaches. Bartleby counts his whiskers every single hour. He has four hundred and twelve. Henrietta Whiskerwide curls hers with a silver teaspoon, and when she’s cross, she sings: MEE-MEE-MEE!',
  'Rule Three: Bartleby and Henrietta have been cross with each other for thirty whole years, ever since the Great Snowball. Nobody remembers who threw it. They only talk through a seagull called Norris.',
  'Rule Four, the most important rule of all: NEVER, EVER, under any circumstances, put Bartleby and Henrietta in the same boat. Write it down. Underline it twice. Stick it on the fridge.',
  'So, of course, Saturday is the Pie Fair on Custard Isle. And there is only one ferry: the Wobbly Dumpling, a small round boat with Captain Squibb the puffin at the wheel. “All aboard!” she squawks.',
  'Bartleby stomps to the back. Henrietta stomps to the front. The little boat see-saws up and down, up and down. Creak! Creak! “Rule Five,” cries Captain Squibb, holding her cap. “Don’t rock the boat!”',
  'Bartleby counts his whiskers, very loudly. “Four hundred and TEN… ELEVEN…” Henrietta sings, even louder. “MEE-MEE-MEEEEE!” Her very highest note pops the plug right out of the bottom of the boat. POP!',
  'Water bubbles in at the front. Bartleby leans back with his pie tin. “Captain, which end will sink first?” “The front, I expect.” “Splendid!” says Bartleby. “Then SHE gets soggy first, and I get to watch.”',
  'Henrietta folds her flippers. “Hmph! I would rather sit in a puddle than ask HIM for help.” So she sits in a puddle, nose in the air. The puddle gets bigger. And bigger. And BIGGER.',
  'Then the water trickles all the way to the back. Bartleby’s tail gets wet. His toes get wet. His pie tin floats off, the pastry fish still winking. “Captain! Why is MY end soggy?”',
  '{name} points at the hole, then at the front, then at the back. “There is only ONE boat! If the front sinks, the back sinks too. You two are in the same boat!”',
  'The walruses look at each other for the first time in thirty years. “Do you, er, have a bucket?” “I have a teaspoon.” “I have a comb.” Scoop, scoop, scoop. It is not nearly enough.',
  '“Sit in the middle, together!” calls Captain Squibb. They squeeze in, moustache to moustache, very squashed. Up comes the front, right out of the water. {name} plugs the hole. Hooray!',
  'At the Pie Fair, Henrietta shares her pie with Bartleby. Then Captain Squibb coughs a small cough. “About that Great Snowball, thirty years ago… it was me. I was aiming at Norris. Sorry!”',
  'New rules: Bartleby and Henrietta are best friends now. They count each other’s whiskers and sing duets: MEE-MEE-FOUR-HUNDRED! And ALWAYS put them in the same boat. In the middle. With pie.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is everything you need to know about the walruses of Floe Street, a chilly little street of blue igloos beside a fizzy green sea under three tiny moons. {name} knows it all, because {name} is the deckhand on the ferry and hears absolutely everything.',
  'Rule One: walruses LOVE fish pie. Bartleby Blubbington bakes his with a pastry fish on top that winks at you. He carries it everywhere in a tartan tin, in case of emergencies. Pie emergencies. There are a surprising number of those.',
  'Rule Two: walruses LOVE their moustaches. Bartleby counts his whiskers every single hour. He has four hundred and twelve. Henrietta Whiskerwide curls hers with a silver teaspoon, and when she’s cross, which is often, she sings: MEE-MEE-MEE!',
  'Rule Three: Bartleby and Henrietta have been cross with each other for thirty whole years, ever since the Great Snowball. Nobody remembers who threw it. They only talk through a seagull called Norris, who would rather they didn’t.',
  'Rule Four, the most important rule of all: NEVER, EVER, under any circumstances, not even on a Tuesday, put Bartleby and Henrietta in the same boat. Write it down. Underline it twice. Stick it on the fridge with a magnet.',
  'So, of course, Saturday is the Pie Fair on Custard Isle. And there is only one ferry: the Wobbly Dumpling, a small round boat with a striped funnel and Captain Squibb the puffin at the wheel. “All aboard!” she squawks.',
  'Bartleby stomps to the back. Henrietta stomps to the front. The little boat see-saws up and down, up and down, like a playground plank. Creak! Creak! “Rule Five,” cries Captain Squibb, holding on to her cap. “Don’t rock the boat!”',
  'Bartleby counts his whiskers, very loudly. “Four hundred and TEN… ELEVEN…” Henrietta sings, even louder. “MEE-MEE-MEEEEE!” Her very highest note wobbles the windows and pops the plug right out of the bottom of the boat. POP!',
  'Cold water bubbles in at the front. Bartleby leans back with his pie tin. “Captain, which end will sink first?” “The front, I expect.” “Splendid!” says Bartleby, rubbing his flippers. “Then SHE gets soggy first, and I get to watch.”',
  'Henrietta folds her flippers. “Hmph! I would rather sit in a puddle than ask HIM for help.” So she sits in a puddle, nose high in the air, whiskers curled tight. The puddle gets bigger. And bigger. And BIGGER.',
  'Then the water trickles all the way to the back. Bartleby’s tail gets wet. His toes get wet. His tartan pie tin floats off across the deck, the pastry fish still winking. “Captain! Why is MY end soggy?”',
  '{name} points at the hole, then at the front, then at the back. “There is only ONE boat! If the front sinks, the back sinks too. Being cross with each other won’t keep anybody dry. You two are in the same boat!”',
  'The walruses look at each other for the first time in thirty years. “Do you, er, happen to have a bucket?” “I have a teaspoon.” “I have a comb.” Scoop, scoop, scoop. It is not nearly enough, and they both know it.',
  '“Sit in the middle, together!” calls Captain Squibb. They squeeze in, moustache to moustache, very squashed and very pink. Up comes the front, right out of the water. {name} leans over and plugs the hole tight. Hooray!',
  'At the Pie Fair, Henrietta shares her pie with Bartleby, and Bartleby says thank you twice. Then Captain Squibb coughs a small, embarrassed cough. “About that Great Snowball, thirty years ago… it was me. I was aiming at Norris. Sorry!”',
  'New rules: Bartleby and Henrietta are best friends now. They count each other’s whiskers and sing duets: MEE-MEE-FOUR-HUNDRED! Norris is on holiday. And ALWAYS put them in the same boat. In the middle. With pie.',
];

export default {
  id: 'bartleby-blubbington-would-rather-get-soggy',
  title: 'Bartleby Blubbington Would Rather Get Soggy',
  mood: 'daytime',
  genre: 'fablesTogether',
  voice: 'silly-rules',
  touches: ['grumpy-heart', 'opposite-pals', 'silly-food'],
  source: { tale: 'The Two Men Who Were Enemies', origin: "Aesop's Fables (Townsend no. 237)" },
  blurb:
    'Rule Four: NEVER put Bartleby and Henrietta in the same boat. They have been cross for thirty years over a snowball nobody remembers throwing. So of course there is only one ferry to the Pie Fair, and it has a plug, and Henrietta can sing very, very high. Deckhand {name} points out the obvious.',
  lesson:
    'When you are busy being cross with someone, you can miss your own trouble. If you are in the same boat, help each other.',
  artStyle:
    'Bright, clean risograph-style prints in fizzy sea green, igloo blue, coral pink and mustard yellow, with chunky shapes, visible print grain and big hand-lettered RULE signs on each rules page. Floe Street is a row of round blue igloos with little chimneys beside a fizzy green sea, under three tiny moons in a pale daytime sky; Custard Isle is a round yellow island with bunting and pie stalls. The Wobbly Dumpling is a small, round, wooden ferry with a red-and-white striped funnel and a cork plug in its bottom. Bartleby Blubbington is a big brown walrus with an enormous bristly moustache, short tusks, a striped scarf and a tartan pie tin under one flipper (the pie has a pastry fish on top that winks). Henrietta Whiskerwide is a big grey-pink walrus with a moustache curled into neat spirals, a silver teaspoon tucked behind one tusk, and a string of shell beads; when she sings, musical notes zigzag out. Captain Squibb is a small, round puffin with a captain’s cap and a whistle. Norris is a weary white seagull who carries their messages. The child wears a deckhand’s striped top.',
  scenes: [
    'Floe Street: blue igloos by a fizzy green sea under three tiny moons; the child in a deckhand’s striped top holding a big rulebook.',
    'Rule One sign: Bartleby the walrus proudly holding his tartan pie tin, the pastry fish on top winking.',
    'Rule Two sign: Bartleby counting whiskers with a tiny abacus; Henrietta curling her moustache with a silver teaspoon, notes zigzagging out.',
    'Rule Three sign: the two walruses back to back outside neighbouring igloos; Norris the seagull between them carrying a note, looking tired; a faded picture of a snowball in mid-air.',
    'Rule Four sign in huge letters, underlined twice, stuck to an igloo fridge with a fish magnet.',
    'The harbour: the little round Wobbly Dumpling ferry with its striped funnel; Captain Squibb the puffin waving everyone aboard; both walruses arriving from opposite directions.',
    'The ferry see-sawing wildly with Bartleby at the back and Henrietta at the front; Captain Squibb clutching her cap.',
    'Henrietta singing a sky-high note; Bartleby counting whiskers with his eyes shut; the cork plug popping up out of the bottom of the boat.',
    'Water bubbling in at the front around Henrietta; Bartleby lounging at the back with his pie tin, looking pleased.',
    'Henrietta sitting stubbornly in a growing puddle, nose in the air; a small fish swimming past her flipper.',
    'Water reaching the back: Bartleby’s tail and toes wet, his pie tin floating away, the pastry fish winking.',
    'The child pointing from the hole to the front to the back, with arrows showing it is one boat; both walruses looking surprised.',
    'The walruses face to face for the first time, scooping water with a teaspoon and a comb; a tiny splash each.',
    'Both walruses squashed together in the middle, moustache to moustache; the front lifting out of the water; the child pushing the plug back in.',
    'Custard Isle Pie Fair: Henrietta sharing her pie; Captain Squibb confessing, with a picture of a young puffin throwing a snowball at Norris.',
    'Bartleby and Henrietta singing a duet in the middle of the ferry, counting each other’s whiskers; Norris in a deckchair on holiday; a new sign: ALWAYS SAME BOAT.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'Deckhand {name} hands out snacks for the trip. Sardine sandwiches, or seaweed lollies?',
      options: [
        {
          icon: '🐟',
          label: 'Sardine sandwiches',
          line: '{name} hands out sardine sandwiches. Nobody says thank you to anybody.',
        },
        {
          icon: '🍭',
          label: 'Seaweed lollies',
          line: '{name} hands out seaweed lollies. Nobody says thank you to anybody.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'The plug is floating by! What should {name} grab to fill the hole: the plug, or a big carrot?',
      options: [
        { icon: '🍾', label: 'The plug', line: '“Wait!” says {name}, grabbing the plug.' },
        {
          icon: '🥕',
          label: 'A big carrot',
          line: '“Wait!” says {name}, grabbing a big carrot from the lunch box.',
        },
      ],
    },
  ],
} satisfies StarterStory;
