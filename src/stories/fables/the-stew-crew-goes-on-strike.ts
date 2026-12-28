import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Stew Crew, roll call!',
  'Saved! Moodge stirs.',
  'Moodge did zero?',
  'No more food!',
  'We feel great!',
  'Grumble, grumble.',
  'Ducklings! Go, go!',
  'Floppy arms.',
  'Boop. Squeak.',
  '{name}: “The stew!”',
  'Slurp! Go-go stew!',
  'Saved! Hooray!',
  '…and tummies too!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'The Stew Crew saves animals by the sea! Octavia the octopus grabs. Bounder the kangaroo jumps. Peeper the chameleon looks. Captain Clarion the cockatoo shouts. And {name} sees things that others miss.',
  'They save a bird who’s all tangled up. But Moodge the walrus stays in the kitchen. She just stirs her pot.',
  '“We do all the work!” says Captain Clarion. “Moodge doesn’t do anything! She just sits there and eats!”',
  '“So we won’t bring her any more food!” they say. “Mm. Okay,” says Moodge. She isn’t mad.',
  'It’s day one. They all feel great! “See?” says Clarion. “We don’t need her!”',
  'It’s day two. Rumble! Now they’re hungry. Moodge has no food, so she can’t make any stew.',
  'Help! There are seven ducklings on a raft. It’s going to hit the rocks! Go, Stew Crew!',
  'Octavia grabs on. She has eight arms, but they’re all so tired. They flop like noodles! She can’t hold on.',
  'Bounder can’t jump. Peeper can’t see well. Clarion can’t shout. What’s wrong with them?',
  '{name} sees the empty pot. “It’s the stew! It makes us strong! Moodge DID help us!” “Oh,” says Clarion.',
  'They give Moodge all their snacks. She makes stew, very fast. Slurp! Now they feel strong again!',
  'Grab! Jump! Look! Shout! They all do their jobs, and the ducks are safe!',
  '“Moodge, you helped us all the time,” says Clarion. “We’re sorry.” Now she’s on the team too. Hooray, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Roll call at Puddle Point! Hands: Octavia. Feet: Bounder. Eyes: Peeper. Mouth: Captain Clarion. Noticer: {name}! “No job too small!”',
  'They rescue a pelican tangled in kite string. Back in the galley, Big Moodge the walrus just stirs her pot and hums.',
  'Captain Clarion checks his chart. “Octavia: eight grabs. Bounder: twelve bounces. Moodge: ZERO! She just sits and eats!”',
  '“We’re on strike! No more groceries for the galley!” Big Moodge shrugs. “Mm. As you like, dumplings.” {name} wonders what the stew is for.',
  'Day one. Everyone feels brilliant. Octavia juggles. Bounder bounces. “See?” says Clarion. “Who needs her?”',
  'Day two. Rumble, grumble go the tummies. Everyone feels a bit wobbly. Big Moodge’s pot sits empty and cold.',
  'WEEE-OOO! Seven ducklings on a raft are drifting toward the Foggy Fingers rocks! “No job too small!” squeaks the crew.',
  'Octavia reaches for the raft, but her eight arms flop like cooked noodles. The rope slips away. Plip.',
  'Bounder’s big bounces are tiny boops. Peeper sees fourteen ducklings. Captain Clarion’s mighty shout comes out a squeak.',
  '{name} notices the empty pot. “Moodge turns our groceries into stew, and the stew gives us our GO!” Clarion goes pale. “Oh.”',
  'Pockets empty fast: a turnip from Bounder’s pouch, Peeper’s crackers, Clarion’s seed bar. Big Moodge stirs. Ten seconds. SLURP!',
  'GRAB! Octavia catches the raft. BOUNCE! Bounder hops the rope ashore. Peeper spots the way. Clarion shouts. Saved!',
  'Clarion adds a new top line to his chart: “MOODGE: Made it ALL happen.” Then everyone, with {name}, shouts, “…and TUMMIES TOO!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Roll call at Puddle Point! Hands: Octavia the octopus. Feet: Bounder the kangaroo. Eyes: Peeper the chameleon. Mouth: Captain Clarion. Noticer: {name}! “No job too small!” From the galley, Big Moodge adds, “…and tummies too!” Nobody hears.',
  'They zoom out in the Ladle, their rescue boat, and save a pelican tangled in kite string. Octavia grabs. Bounder bounces. Peeper spots. Clarion shouts. Big Moodge the walrus stays in the galley, stirring her pot and humming.',
  'Back at the pier, Captain Clarion checks his chart. A drip of stew has splashed it, which makes him crosser. “Octavia: eight grabs. Bounder: twelve bounces. Moodge: ZERO! She just sits there and eats!”',
  '“We’re on strike!” squawks Clarion. “No more groceries for the galley!” They hide the fish, the turnips and the crackers. Big Moodge shrugs. “Mm. As you like, dumplings.” {name} asks, “But what is the stew for?”',
  'Day one of the strike. Everyone feels brilliant. Octavia juggles eight buckets. Bounder bounces over the lighthouse. Peeper counts every seagull. “See?” says Clarion, puffing his crest. “Who needs her?”',
  'Day two. Rumble, grumble go the tummies. Octavia yawns. Bounder sits down, which he never does. Peeper’s colours go dull and grey. Big Moodge’s pot sits empty and cold, and she quietly polishes it.',
  'WEEE-OOO! The alarm! Seven ducklings on a raft are drifting toward the Foggy Fingers rocks! “No job too small!” says the crew, but it comes out very small indeed.',
  'Octavia reaches for the raft, but her eight arms flop like cooked noodles. She can’t hold the rope. It slips into the water. Plip. “I’m too wobbly,” she says.',
  'Bounder’s big bounces are tiny boops. Peeper’s eyes swirl, and he sees fourteen ducklings. Captain Clarion takes a huge breath to shout, and out comes a squeak.',
  '{name} notices the empty pot. “Moodge turns our groceries into stew,” says {name}, “and the stew gives us our GO! No groceries, no stew. No stew, no go!” Clarion goes pale. “Oh.”',
  'Pockets empty fast: a turnip from Bounder’s pouch, a fish from Octavia, Peeper’s crackers, Clarion’s seed bar. Big Moodge stirs like lightning. Ten seconds later: Get-Up-and-Go Stew! SLURP!',
  'GRAB! Octavia catches the raft with all eight arms. BOUNCE! Bounder hops the rope ashore. Peeper spots the way through the fog. Clarion shouts, “PULL!” All seven ducklings are safe!',
  'Clarion adds a new top line to his chart: “MOODGE: Made it ALL happen.” He says sorry. Then the whole crew, with {name} loudest of all, shouts, “No job too small… and TUMMIES TOO!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Roll call at Puddle Point! Hands: Octavia the octopus. Feet: Bounder the kangaroo. Eyes: Peeper the chameleon. Mouth: Captain Clarion the cockatoo. Noticer: {name}! “No job too small!” From the galley, Big Moodge adds, “…and tummies too!” Nobody hears.',
  'They zoom out in the Ladle, their soup-spoon-shaped rescue boat, and save a pelican tangled in kite string. Octavia grabs. Bounder bounces. Peeper spots. Clarion shouts. Big Moodge the walrus stays in the galley, stirring her big pot and humming.',
  'Back at the pier, Captain Clarion checks his Who-Did-Most chart. A drip of stew has splashed right on it, which makes him even crosser. “Octavia: eight grabs. Bounder: twelve bounces. Moodge: ZERO! She just sits there and eats!”',
  '“We’re on strike!” squawks Clarion. “No more groceries for the galley!” They hide the fish, the turnips and the crackers. Big Moodge shrugs her huge shoulders. “Mm. As you like, dumplings.” {name} asks, “But what is the stew for?” Nobody answers.',
  'Day one of the strike. Everyone feels brilliant. Octavia juggles eight buckets at once. Bounder bounces right over the lighthouse. Peeper counts every seagull in the bay. “See?” says Clarion, puffing his yellow crest. “Who needs her?”',
  'Day two. Rumble, grumble go the tummies. Octavia yawns. Bounder sits down, which he never, ever does. Peeper’s bright colours go dull and grey. Big Moodge’s pot sits empty and cold, and she quietly polishes it.',
  'WEEE-OOO! The alarm! Seven ducklings on a little raft are drifting toward the Foggy Fingers rocks! “No job too small!” says the crew, leaping into the Ladle. But it comes out very small indeed.',
  'Octavia reaches for the raft, but her eight arms flop like cooked noodles. She can’t hold the rope. It slips into the water. Plip. “I’m too wobbly,” she says. “My arms feel like spaghetti.”',
  'Bounder’s big bounces are tiny boops. Peeper’s eyes swirl in two directions, and he sees fourteen ducklings. Captain Clarion takes a huge breath to shout his biggest order, and out comes a squeak.',
  '{name} notices the empty pot. “Moodge turns our groceries into stew,” says {name}, “and the stew gives us our GO! No groceries, no stew. No stew, no go!” Clarion goes pale under his feathers. “Oh. Oh dear.”',
  'Pockets empty fast: a turnip from Bounder’s pouch, a fish from Octavia’s glove, Peeper’s emergency crackers, Clarion’s secret seed bar. Big Moodge stirs like lightning. Ten seconds later: Get-Up-and-Go Stew! SLURP!',
  'GRAB! Octavia catches the raft with all eight arms. BOUNCE! Bounder hops the rope ashore in one leap. Peeper spots the safe way through the fog. Clarion shouts, “PULL!” All seven ducklings are safe and dry!',
  'Clarion rubs out his chart and writes a new top line: “MOODGE: Made it ALL happen.” He says sorry, twice. Then the whole crew, with {name} loudest of all, shouts, “No job too small… and TUMMIES TOO!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Roll call at Puddle Point! Hands: Octavia the octopus. Feet: Bounder the kangaroo. Eyes: Peeper the chameleon. Mouth: Captain Clarion the cockatoo. Noticer: {name}! “No job too small!” From the steamy galley, Big Moodge adds, “…and tummies too!” Nobody ever hears.',
  'They zoom out in the Ladle, their soup-spoon-shaped rescue boat, and save a pelican tangled in kite string on Teeter Rock. Octavia grabs. Bounder bounces. Peeper spots. Clarion shouts. Big Moodge the walrus stays in the galley, stirring her enormous pot and humming.',
  'Back at the pier, Captain Clarion checks his Who-Did-Most chart. A drip of stew has splashed right across it, which makes him even crosser. “Octavia: eight grabs. Bounder: twelve bounces. Peeper: six spots. Moodge: ZERO! She just sits there and eats!”',
  '“We’re on strike!” squawks Clarion. “No more groceries for the galley!” They hide the fish, the turnips and the crackers in a cupboard. Big Moodge shrugs her huge shoulders. “Mm. As you like, dumplings.” {name} asks, “But what is the stew actually for?” Nobody answers.',
  'Day one of the strike. Everyone feels brilliant. Octavia juggles eight buckets at once. Bounder bounces right over the lighthouse. Peeper counts every single seagull in the bay. “See?” says Clarion, puffing up his yellow crest. “Who needs her?”',
  'Day two. Rumble, grumble go the tummies. Octavia yawns. Bounder sits down, which he never, ever does. Peeper’s bright, swirly colours fade to a dull, droopy grey. Big Moodge’s pot sits empty and cold, and she quietly polishes it.',
  'WEEE-OOO! The alarm! Seven ducklings on a little raft are drifting toward the Foggy Fingers rocks, and the fog is rolling in! “No job too small!” says the crew, leaping into the Ladle. But it comes out very small indeed.',
  'Octavia reaches for the raft, but her eight arms flop like cooked noodles. She can’t hold the rope. It slithers into the water. Plip. “I’m far too wobbly,” she says miserably. “My arms feel like spaghetti.”',
  'Bounder’s mighty bounces have shrunk to tiny boops. Peeper’s eyes swirl in two directions at once, and he sees fourteen ducklings. Captain Clarion takes a gigantic breath to shout his very biggest order, and out comes a squeak.',
  '{name} notices the empty pot and has a thought. “Moodge turns our groceries into stew,” says {name}, “and the stew gives us our GO! No groceries, no stew. No stew, no go!” Clarion goes pale under his feathers. “Oh. Oh dear. Oh, crumbs.”',
  'Pockets empty fast: a turnip from Bounder’s pouch, a fish from Octavia’s glove, Peeper’s emergency crackers, even Clarion’s secret seed bar. Big Moodge stirs like lightning, humming double-speed. Ten seconds later: Get-Up-and-Go Stew! SLURP!',
  'GRAB! Octavia catches the raft with all eight arms. BOUNCE! Bounder hops the rope ashore in one enormous leap. Peeper spots the safe way through the fog. Clarion shouts, “PULL!” All seven ducklings are safe, dry and slightly overexcited!',
  'Clarion rubs out his chart and writes a brand-new top line: “MOODGE: Made it ALL happen.” He says sorry, twice, and means it. Then the whole crew, with {name} loudest of all, shouts, “No job too small… and TUMMIES TOO!”',
];

export default {
  id: 'the-stew-crew-goes-on-strike',
  title: 'The Stew Crew Goes on Strike',
  mood: 'daytime',
  genre: 'fablesTogether',
  voice: 'rescue-mission',
  touches: ['rescue-team', 'grumpy-heart', 'shout-along'],
  source: { tale: 'The Belly and the Members', origin: 'Aesop’s Fables (Townsend no. 76)' },
  blurb:
    'Captain Clarion keeps a chart of who does the most rescuing, and Big Moodge the walrus cook scores a big fat zero. So the Stew Crew goes on strike. What could possibly go wrong? (Plenty. Luckily {name} is the Noticer.)',
  lesson:
    'Every job on a team matters, even the quiet one in the kitchen that keeps everybody going.',
  artStyle:
    'Bold, cheerful risograph-style prints with chunky shapes, slightly off-register colour and dotty halftone shading. Palette: lifeboat orange, sea teal, sunshine yellow, bubblegum pink and stew brown, with grey-green fog on the rescue pages. Puddle Point is a moon-shaped bay with a little lighthouse, a wooden pier and a star-shaped buoy. The Ladle is a round orange rescue boat shaped like a soup ladle, its long handle the mast. Captain Clarion is a white cockatoo with a big yellow crest, an orange life vest, a megaphone and a clipboard chart (stew-splashed from page 3). Octavia is a purple octopus wearing eight rubber gloves, each a different colour. Bounder is a tan kangaroo in red springy wellies with an overstuffed pouch (a turnip top peeking out). Peeper is a small green chameleon whose eyes point two ways and whose colours change with his mood, grey when hungry, rainbow when happy. Big Moodge is a huge, calm grey walrus with long tusks, a frilly yellow apron and a giant wooden spoon, always beside a steaming copper pot. The child wears a yellow crew vest with a NOTICER badge. Big shout-words in chunky letters.',
  scenes: [
    'The crew lined up on the pier for roll call, each with their gadget; the child with a NOTICER badge; Big Moodge leaning out of the galley window, mouth open, unheard.',
    'The Ladle at Teeter Rock: Octavia untangling a pelican from kite string, Bounder leaping, Peeper with a telescope, Clarion with megaphone; Moodge in the galley porthole, stirring.',
    'Clarion glaring at his stew-splashed chart: tally marks for everyone, a big 0 next to Moodge; Moodge in the background, happily eating a spoonful.',
    'The crew hiding fish, turnips and crackers in a cupboard; Moodge shrugging; the child looking curiously into the big pot.',
    'Day one: Octavia juggling eight buckets, Bounder sailing over the lighthouse, Peeper counting seagulls, Clarion with crest puffed proudly.',
    'Day two: the crew slumped on the pier, tummies rumbling (drawn as wiggly lines), Peeper gone grey, Moodge polishing the empty cold pot.',
    'The alarm light flashing; seven ducklings on a raft drifting toward foggy rocks; the crew scrambling into the Ladle with tiny speech bubbles.',
    'Octavia’s eight arms drooping like noodles, the rope sliding into the sea with a small plip.',
    'Bounder doing a tiny boop; Peeper seeing fourteen blurry ducklings; Clarion with a huge open beak and a tiny squeak bubble.',
    'The child pointing at the empty pot in the galley; Clarion turning pale; Moodge raising one eyebrow.',
    'Everyone emptying pockets into the pot: turnip, fish, crackers, seed bar; Moodge stirring in a blur; everyone slurping steaming bowls.',
    'The big rescue: Octavia hugging the raft with all eight arms, Bounder leaping with the rope, Peeper pointing through fog, Clarion shouting PULL; ducklings cheering.',
    'Back on the pier: Clarion’s new chart with MOODGE at the top; the whole crew and the child shouting; Moodge serving duckling-sized bowls of stew.',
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
      ask: 'Every crew member gets a gadget. Which one should {name} take: a big whistle or a bright flashlight?',
      options: [
        {
          icon: '📯',
          label: 'A big whistle',
          line: '{name} clips on a big shiny whistle. Then the first call comes in!',
        },
        {
          icon: '🔦',
          label: 'A bright flashlight',
          line: '{name} clips on a bright flashlight. Then the first call comes in!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'The ducklings need help! What should {name} throw first: the Mega-Rope or the Duck-Float?',
      options: [
        {
          icon: '🪢',
          label: 'The Mega-Rope',
          line: '{name} throws the Mega-Rope, right to Octavia. Good throw!',
        },
        {
          icon: '🛟',
          label: 'The Duck-Float',
          line: '{name} throws the Duck-Float, right to Octavia. Good throw!',
        },
      ],
    },
  ],
} satisfies StarterStory;
