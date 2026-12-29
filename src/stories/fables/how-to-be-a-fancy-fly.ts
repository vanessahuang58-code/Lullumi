import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! Rub, rub!',
  'Step 1: No work!',
  'Cake! SPLAT! Custard!',
  'Queen! Swish! Gravy!',
  'Taste! Flap! Out!',
  '“I’m fancy!” “Brr soon.”',
  'Frost! Brrr!',
  'Step 7? No step 7.',
  '{name} knocks! Knock, knock.',
  'Come in! Squeak, squeak!',
  'Help! Save! Snug!',
  'Invited! Divine!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hello, {name}! I’m Lady Fizz. I’m a fly, and I’m fancy! This book tells you how to be fancy too.',
  'Step 1: Never work! Ants work all day. See Grubbina the ant pushing a crumb? How boring! I’m going to a feast. That’s a big party with lots of food!',
  'Step 2: Go to the feast at the palace. Land on the cake before anyone else! SPLAT! Oops, I fell in the custard.',
  'Step 3: Sit on the queen’s head, like a pretty hat! Swish goes her fan! I fall in the gravy.',
  'Step 4: Taste all the food first! But the cook waves his towel at me. Out the window I go!',
  'Step 5: Show off to an ant! “I sit on queens!” I say. “They chase you away,” says Grubbina. “And winter is coming.”',
  'Step 6: Don’t think about winter. Oh no! It gets very cold. The palace shuts its windows. Brrr!',
  'Step 7? I don’t have a step 7. I just sit on a leaf, and I shake. It’s so cold.',
  '{name} sees a little door. It looks warm in there! It says GRUBBINA’S HOUSE. Knock, knock!',
  '“Come in,” says Grubbina. “But in here, everyone helps.” So Lady Fizz washes plates. Squeak, squeak!',
  'All winter, Lady Fizz works with the ants. They saved lots of food. Now she’s warm, and she isn’t hungry.',
  'In spring, Lady Fizz makes a new book. Step 1: Help! And now the queen asks them BOTH to her party!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hello, {name}! I am Lady Fizzaline Buzzworth, the fanciest fly on the moon. This is my how-to book. First, rub your hands. Fancy!',
  'Step 1: Never, ever work. Work is for ants. See Grubbina the ant, pushing a crumb in a wheelbarrow? Dull, darling.',
  'Step 2: Fly to the Crescent Palace feast and land on the cake first. Oops. That’s custard. SPLAT! Still divine.',
  'Step 3: Sit on the queen’s head, like a jewel. Queen Bellamina waves her fan. Swish! Plop, into the gravy.',
  'Step 4: Taste everything before anyone else. Chef Gusto flaps his tea towel. Flap, flap! Out the window you go.',
  'Step 5: Boast to an ant. “I sit on queens!” Grubbina smiles. “They shoo you. They invite me. And winter is coming.”',
  'Step 6: Forget winter. But that night, frost covers the moon. The palace shuts its windows. No feast. Brrr!',
  'Step 7: Um. There is no step 7. Fizz shivers on a frosty leaf. Her boa is frozen stiff.',
  '{name} spots a warm, glowing door that smells of soup. A label says GRUBBINA’S PANTRY. PLEASE KNOCK. Knock, knock!',
  'This was not in the steps! “Come in,” says Grubbina. “But in here, everyone helps.” Fizz rubs her hands… and polishes dishes. Squeak!',
  'All winter, Fizz helps carry, stack and save. She even labels her boa: FIZZ’S BOA. FANCY. Snug as a bug.',
  'In spring, Fizz rewrites her book. Step 1: Help. Step 2: Save some. Step 3: Get invited. And they are! “Simply DIVINE!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hello, {name}! I am Lady Fizzaline Buzzworth, the fanciest fly on the moon, and this is my how-to book. You may be my helper. First, rub your hands together. Fancy hand-wash! Divine.',
  'Step 1: Never, ever work. Work is for ants. See Grubbina Crumbley over there, pushing a crumb in her tiny wheelbarrow? “Up you come, crumb,” she says. Dull, darling. Terribly dull.',
  'Step 2: Fly to the Crescent Palace feast and land on the cake first, before anyone. Like so! Oops. That’s not cake. That’s custard. SPLAT! Still divine. Mostly.',
  'Step 3: Sit on the queen’s head, like a little jewel. Queen Bellamina the hedgehog waves her big fan. Swish! Round and round you spin, and plop, into the gravy.',
  'Step 4: Taste everything before anyone else does. Chef Gusto the walrus flaps his tea towel. Flap, flap, FLAP! Out of the window you go. Wheee. Bump.',
  'Step 5: Boast to an ant. “I sit on queens! I taste cakes first!” Grubbina smiles. “They shoo you out. They invite me in, because I bring things. And winter is coming.”',
  'Step 6: Forget all about winter. Pish! But that very night, frost covers the moon. The palace shuts every window tight. No feast. No crumbs. Brrrr!',
  'Step 7: Um. Hmm. There is no step 7. Lady Fizz shivers on a frosty leaf. Her feather boa is frozen stiff. Her fancy hand-wash is now a shivery hand-warm.',
  '{name} spots a warm, glowing door in the ground that smells of soup. A neat label says GRUBBINA’S PANTRY. PLEASE KNOCK. “Fancy flies never knock on ant doors!” Knock, knock, goes {name}.',
  'This was NOT in the steps! “Come in,” says Grubbina. “But in here, everyone helps.” Fizz tries to carry a crumb. Flop. Then she rubs her hands… and polishes dishes, faster than anyone. Squeak, squeak!',
  'All winter long, Fizz helps carry, stack and save. She learns to talk nicely to crumbs. She even labels her boa: FIZZ’S BOA. FANCY. She is snug as a bug.',
  'In spring, Fizz rewrites her book. Step 1: Help. Step 2: Save some for later. Step 3: Get invited. They take a pie to the palace, and the queen says, “Welcome!” “Simply DIVINE!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hello, {name}! I am Lady Fizzaline Buzzworth, the fanciest fly on the whole moon, and this is my how-to book. You may be my helper. First, rub your hands together, like this. Fancy hand-wash! Simply divine.',
  'Step 1: Never, ever work. Work is for ants. See Grubbina Crumbley over there, pushing a crumb in her tiny wheelbarrow? “Up you come, crumb. You can do it,” she says. Dull, darling. Terribly, terribly dull.',
  'Step 2: Fly to the Crescent Palace feast and land on the birthday cake first, before anyone else. Like so! Oops. That’s not cake. That’s a bowl of custard. SPLAT! Still divine. Mostly. Slightly sticky.',
  'Step 3: Sit on the queen’s head, like a little sparkling jewel. Queen Bellamina the hedgehog waves her big feather fan. Swish! Round and round and round you spin, and plop, right into the gravy.',
  'Step 4: Taste every single dish before anyone else does. Chef Gusto the walrus flaps his stripy tea towel. Flap, flap, FLAP! Out of the kitchen window you go. Wheee. Bump. Ow, my boa.',
  'Step 5: Boast to an ant. “I sit on queens! I taste cakes first!” Grubbina just smiles. “They shoo you out. They invite me in, because I always bring something. And winter is coming, you know.”',
  'Step 6: Forget all about winter. Pish and posh! But that very night, silver frost creeps over the moon. The palace shuts every window tight. No feast. No cake. No crumbs at all. Brrrr!',
  'Step 7: Um. Hmm. Let me look. There is no step 7. Lady Fizz shivers on a frosty leaf. Her fluffy boa is frozen stiff. Her fancy hand-wash has turned into a shivery hand-warm.',
  '{name} spots a warm, glowing door in the ground that smells of pea soup. A neat label says GRUBBINA’S PANTRY. PLEASE KNOCK. “Fancy flies never knock on ant doors!” says Fizz. Knock, knock, goes {name}.',
  'This was NOT in the steps! “Come in,” says Grubbina. “But in here, everyone helps.” Fizz tries to carry a crumb. Flop. Then she rubs her hands together… and polishes dishes, faster than anyone ever. Squeak, squeak, squeak!',
  'All winter long, Fizz helps carry, stack and save. She learns to talk kindly to crumbs. She even labels her own boa: FIZZ’S BOA. VERY FANCY. She is warm, full and snug as a bug.',
  'In spring, Fizz rewrites her book. Step 1: Help. Step 2: Save some for later. Step 3: Get invited. They carry a pie to the palace together, and the queen says, “Welcome!” “Simply DIVINE!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hello, {name}! I am Lady Fizzaline Buzzworth, the fanciest fly on the whole moon, with a boa of dandelion fluff and a necklace of sugar sprinkles. This is my how-to book. You may be my helper. First, rub your hands together, like this. Fancy hand-wash! Simply divine.',
  'Step 1: Never, ever work. Work is for ants. See Grubbina Crumbley over there in her sensible apron, pushing a crumb in her tiny wheelbarrow? “Up you come, crumb. You can do it,” she says. Dull, darling. Terribly, terribly dull.',
  'Step 2: Fly to the Crescent Palace feast and land on the birthday cake first, before anyone else, so everyone can admire you. Like so! Oops. That’s not cake. That’s a bowl of custard. SPLAT! Still divine. Mostly. Slightly sticky.',
  'Step 3: Sit on the queen’s head, like a little sparkling jewel. Queen Bellamina the hedgehog is not impressed. She waves her big feather fan. Swish! Round and round and round you spin, and plop, right into the gravy boat.',
  'Step 4: Taste every single dish before anyone else does. Chef Gusto the walrus, who is very proud of his soup, flaps his stripy tea towel. Flap, flap, FLAP! Out of the kitchen window you go. Wheee. Bump. Ow, my boa.',
  'Step 5: Boast to an ant. “I sit on queens! I taste cakes first! I never lift a thing!” Grubbina just smiles. “They shoo you out. They invite me in, because I always bring something. And winter is coming, you know.”',
  'Step 6: Forget all about winter. Pish and posh! Winter is not fancy. But that very night, silver frost creeps over the moon. The palace shuts every window tight. No feast. No cake. No crumbs at all. Brrrr!',
  'Step 7: Um. Hmm. Let me look. Hold on. There is no step 7. Lady Fizz shivers on a frosty leaf. Her fluffy boa is frozen stiff as a stick. Her fancy hand-wash has turned into a shivery, shaky hand-warm.',
  '{name} spots a warm, glowing little door in the ground that smells of pea soup. A neat label says GRUBBINA’S PANTRY. PLEASE KNOCK. “Fancy flies never, ever knock on ant doors!” says Fizz, teeth chattering. Knock, knock, goes {name}.',
  'This was NOT in the steps! “Come in,” says Grubbina, “but in here, everyone helps.” Fizz tries to carry a crumb. Flop. Then she rubs her hands together, the way she always does… and polishes dishes, faster than anyone ever has. Squeak, squeak, squeak!',
  'All winter long, Fizz helps carry, stack and save. She learns to talk kindly to crumbs. She learns that labels are rather fancy, actually. She even labels her own boa: FIZZ’S BOA. VERY FANCY. She is warm, full and snug as a bug.',
  'In spring, Fizz rewrites her book. Step 1: Help. Step 2: Save some for later. Step 3: Get invited. She and Grubbina carry a pie to the palace together, and Queen Bellamina says, “Welcome!” “Simply DIVINE,” says Fizz.',
];

export default {
  id: 'how-to-be-a-fancy-fly',
  title: 'How to Be a Fancy Fly, by Lady Fizzaline Buzzworth',
  mood: 'daytime',
  genre: 'fablesEffort',
  voice: 'how-to',
  touches: ['talks-to-reader', 'oops-to-wow'],
  source: { tale: 'The Ant and the Fly', origin: 'Phaedrus' },
  blurb:
    'Lady Fizz, the fanciest fly on the moon, will teach {name} everything: never work, land on the cake first, sit on the queen. SPLAT. Swish. FLAP. Then winter comes, and there is no step 7.',
  lesson: 'Showing off is fun for a day, but helping and saving keep you warm all winter.',
  artStyle:
    'Bright risograph-style prints with grainy texture, slightly off-register layers and lots of hand-lettered signs and labels, like a zine made by a very confident fly. The moon has soft grey hills, a glittering Crescent Palace shaped like a curled-up moon with round windows, and a tiny round ant door in the ground. Palette: fluorescent pink, teal, sunflower yellow and moon grey, turning to frosty blue and silver in winter and warm amber inside the pantry. Lady Fizzaline Buzzworth is a small, round, shiny blue-green fly with huge red eyes, glassy wings, a fluffy white dandelion-fluff boa and a necklace of rainbow sugar sprinkles; she is always rubbing her front hands together. Grubbina Crumbley is a small, sturdy red ant in a brown sensible apron, pushing a tiny wooden wheelbarrow, with neat labels stuck on everything she owns. Queen Bellamina is a round hedgehog in a silver robe with a huge feather fan; Chef Gusto is a big walrus in a white chef’s jacket with a stripy tea towel. Each how-to step is lettered like a headline on the page. Funny, bouncy and warm.',
  scenes: [
    'A title-page spread: Lady Fizz posing on a teacup with her boa and sprinkle necklace, rubbing her hands; the child as her helper holding a notebook.',
    'STEP 1 headline: Grubbina the ant pushing a big crumb in her tiny wheelbarrow, talking to it kindly; Fizz yawning behind her wing.',
    'STEP 2: the Crescent Palace feast; Fizz diving at a cake and landing SPLAT in a bowl of custard instead.',
    'STEP 3: Fizz on Queen Bellamina’s spiky head; the queen swishing her feather fan; Fizz spinning toward the gravy boat.',
    'STEP 4: Chef Gusto the walrus flapping his stripy tea towel; Fizz flying backwards out of the kitchen window.',
    'STEP 5: Fizz boasting with arms wide; Grubbina calmly smiling, pointing at a calendar page showing a snowflake.',
    'STEP 6: Silver frost spreading over the moon; the palace shutting every round window; Fizz looking shocked.',
    'STEP 7 crossed out: Fizz shivering alone on a frosty leaf, her boa frozen stiff like a stick.',
    'The child spotting a warm glowing round door labeled GRUBBINA’S PANTRY. PLEASE KNOCK, with steam curling out; the child knocking.',
    'Inside the cosy pantry: Grubbina welcoming them; Fizz dropping a crumb, then polishing dishes at amazing speed with squeak lines.',
    'Winter inside: shelves full of labeled jars; Fizz carrying, stacking and labeling her own boa; everyone snug.',
    'Spring: Fizz’s rewritten how-to list on the wall; Fizz and Grubbina carrying a pie to the palace; Queen Bellamina welcoming them.',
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
      ask: 'What should Lady Fizz wear to the feast, {name}: her fluffy boa or her sprinkle necklace?',
      options: [
        {
          icon: '🪶',
          label: 'The fluffy boa',
          line: 'Fizz flings on her fluffy boa. Divine!',
        },
        {
          icon: '📿',
          label: 'Sprinkle necklace',
          line: 'Fizz clips on her sprinkle necklace. Divine!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Lady Fizz is freezing! Should {name} look for a warm light or sniff for a yummy smell?',
      options: [
        {
          icon: '💡',
          label: 'Look for a light',
          line: '{name} looks around for a warm light.',
        },
        {
          icon: '👃',
          label: 'Sniff for a smell',
          line: '{name} sniffs the frosty air for a yummy smell.',
        },
      ],
    },
  ],
} satisfies StarterStory;
