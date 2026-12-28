import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'New case, {name}!',
  'Grumpy farmer! ACHOO!',
  'Clue one: bzzzz!',
  'Clue two: sticky!',
  'Clue three: petals!',
  'Peek inside… bees!',
  'Honey! Yum!',
  'Bees make apples grow!',
  'Look up! Apples!',
  '“Sorry, old tree.”',
  'Apple pie for all!',
  'ACHOO! Case closed!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is a detective, and finds out why things happen. Some sparrows live in an apple tree. But it has no apples! Why?',
  'Farmer Crumbleboot is mad. “This tree is no good! I’ll dig it up!” Then he sneezes. ACHOO!',
  '{name} looks for clues. Here’s clue one! There’s a hollow in the tree. That’s a hole. And there’s a sound in it! Bzzzz!',
  'Clue two! Something gold and sticky drips down the tree. It smells so sweet.',
  'Clue three! There are tiny pink petals on the ground. They fell off the tree’s flowers. The farmer never saw any flowers.',
  '{name} looks into a hole in the tree. It’s full of bees! They live in there, and they make honey.',
  'The farmer tastes the honey. “Yum! I’ll keep the tree!” But the sparrows are sad. He just wants the honey.',
  '“Bees do more than that!” says {name}. “They fly to all the flowers. That helps the flowers turn into apples!”',
  'The farmer looks up. There are little green apples on the tree! They were hiding behind the leaves.',
  '“The tree was working all the time,” he says. “I just didn’t look. I’m sorry, tree. I’m sorry, sparrows.”',
  'In the fall, the apples are big and red. There’s apple pie for everyone!',
  'The next spring, he comes to see the flowers. ACHOO! His sneeze blows the petals all over! Case closed!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Case file: the apple tree with no apples. Detective: {name}. Clients: the Twitterly sparrows, who live in Old Gnarlington, the tree.',
  'Farmer Osbert Crumbleboot, a grumpy rhino, wants to dig Old Gnarlington up. “No apples! Useless! I want turnips!” HA-RHINO-CHOO!',
  'Clue one: a humming sound, deep in the trunk. Bzzzz. Wrong guess from the farmer: “The tree has a tummy ache.”',
  'Clue two: a sticky, golden drip running down the bark. It smells sweet. A line of ants is queuing up for it.',
  'Clue three: tiny pink petals in the grass. “Blossom? Never seen any,” says the farmer. He hides indoors all spring, sneezing.',
  'Detective {name} peeks into the hollow in the trunk. Inside is a beehive, with honeycomb and hundreds of busy bees!',
  'The farmer licks a drip of honey. “HONEY! Keep the tree!” But the sparrows frown. “Only because of the honey?”',
  'Real fact: bees carry pollen from flower to flower, and that helps blossom grow into apples. These bees came this spring!',
  'The farmer squints up into the branches. Behind the leaves are dozens of small green apples. They were there all along.',
  '“Old Gnarlington was busy,” says the farmer, “just not where I was looking. Sorry, tree. Sorry, sparrows.”',
  'In autumn, the apples are red. There’s apple pie for the sparrows, honey for the farmer and shade for the grasshoppers.',
  'Next spring, the farmer comes to see the blossom. HA-RHINO-CHOO! Petals fly everywhere, like confetti. Case closed!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Case file: the apple tree with no apples. Detective: {name}. Clients: the Twitterly sparrows and Mr. Longshanks the grasshopper, who all live in Old Gnarlington, a twisty old apple tree.',
  'The trouble is Farmer Osbert Crumbleboot, a big grumpy rhino with one dungaree strap always undone. “No apples for five years! Useless! I want turnips!” HA-RHINO-CHOO! He sneezes a lot.',
  'Clue one: a deep humming sound, coming from inside the trunk. Bzzzz. Wrong guess from the farmer: “The tree has a tummy ache. Useless AND noisy.”',
  'Clue two: a sticky, golden drip running slowly down the bark. {name} sniffs it. It smells sweet, like summer. A long line of ants is queuing up to taste it.',
  'Clue three: tiny pink-and-white petals in the long grass. “Blossom? Never seen any,” huffs the farmer. That’s because every spring he hides indoors, sneezing at the pollen.',
  'Detective {name} peeks into the dark hollow in the trunk. There, glowing gold, is a beehive full of honeycomb and hundreds of busy, buzzing bees. Mystery number one, solved.',
  'The farmer dips a finger in the honey and licks it. “HONEY! Keep the tree! Keep it forever!” But the sparrows fold their wings. “Only because of the honey?” The case is not closed yet.',
  'Real fact: when bees visit blossom, they carry pollen from flower to flower, and that helps the blossom grow into apples. “The bees only moved in this spring,” say the sparrows.',
  'The farmer squints up into the branches. He never looks up. He only looks down, at turnips. But there, behind the leaves, are dozens of small green apples. They were there all along.',
  '“Old Gnarlington was busy all along,” mumbles the farmer, “just not where I was looking.” He pats the bark. “Sorry, tree. Sorry, sparrows. Sorry, grasshopper. Also, sorry, bees.”',
  'In autumn, the apples go shiny red. There’s apple pie for the sparrows, honey for the farmer, and cool shade for Mr. Longshanks. A new sign says: OLD GNARLINGTON. VERY USEFUL. ALSO A HOME.',
  'Next spring, the farmer comes out to see the blossom, wearing a beekeeper’s veil. HA-RHINO-CHOO! Petals fly up everywhere, like pink confetti, and land on {name}. Case closed!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Case file: the apple tree with no apples. Detective: {name}. Clients: the Twitterly sparrows and Mr. Longshanks the grasshopper, who all live in Old Gnarlington, a twisty old apple tree at the bottom of Clover Farm.',
  'The trouble is Farmer Osbert Crumbleboot, a big grumpy rhino with one dungaree strap always undone. “No apples for five years! Useless! I want turnips!” HA-RHINO-CHOO! He has hay fever, so he sneezes a lot.',
  'Clue one: a deep, steady humming sound, coming from somewhere inside the trunk. Bzzzz. Wrong guess from the farmer: “The tree has a tummy ache. So it’s useless AND noisy. Dig it up.”',
  'Clue two: a sticky, golden drip running slowly down the bark. {name} sniffs it carefully. It smells sweet, like summer holidays. A long line of ants is politely queuing up to taste it.',
  'Clue three: tiny pink-and-white petals, hidden in the long grass. “Blossom? Never seen any,” huffs the farmer. That’s because every spring he hides indoors with the curtains shut, sneezing at the pollen.',
  'Detective {name} peeks into the dark hollow in the trunk. There, glowing gold, is a beehive full of honeycomb and hundreds of busy, buzzing bees, too busy to mind the visitors. Mystery number one, solved.',
  'The farmer dips one finger in the honey and licks it. “HONEY! Keep the tree! Keep it forever!” But the sparrows fold their wings. “Only because of the honey?” they ask. The case is not closed yet.',
  'Real fact: when bees visit blossom, they carry pollen from flower to flower, and that helps the blossom grow into apples. No bees, no apples. “And the bees only moved in this spring,” chirp the sparrows.',
  'The farmer squints up into the branches. He never looks up. He only ever looks down, at turnips. But there, tucked behind the leaves, are dozens of small, round green apples. They were there all along.',
  '“Old Gnarlington was busy all along,” mumbles the farmer, “just not where I was looking.” He pats the bark gently. “Sorry, tree. Sorry, sparrows. Sorry, grasshopper. And sorry, bees, I suppose.”',
  'In autumn, the apples go shiny red. There’s apple pie for the sparrows, honey for the farmer, and cool shade for Mr. Longshanks. The farmer paints a new sign: OLD GNARLINGTON. VERY USEFUL. ALSO SOMEBODY’S HOME.',
  'Next spring, the farmer marches out to see the blossom himself, wearing a beekeeper’s veil. HA-RHINO-CHOO! Petals fly up everywhere, like pink confetti, and settle all over {name}. Case closed!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Case file: the apple tree with no apples. Detective: {name}. Clients: the Twitterly sparrows and Mr. Longshanks the grasshopper, who all live in Old Gnarlington, a twisty, knotty old apple tree at the very bottom of Clover Farm.',
  'The trouble is Farmer Osbert Crumbleboot, a big grumpy rhino with one dungaree strap that is always undone. “No apples for five whole years! Useless! I want turnips!” HA-RHINO-CHOO! He has hay fever, so he sneezes a great deal.',
  'Clue one: a deep, steady humming sound, coming from somewhere inside the trunk. Bzzzz. Wrong guess from the farmer: “The tree has a tummy ache. So now it’s useless AND noisy. Dig it up by Saturday.”',
  'Clue two: a sticky, golden drip running slowly down the bark. {name} sniffs it carefully, like a real detective. It smells sweet, like summer holidays. A long line of ants is politely queuing up to taste it.',
  'Clue three: tiny pink-and-white petals, hidden in the long grass under the branches. “Blossom? Never seen any,” huffs the farmer. That’s because every spring he hides indoors with the curtains shut, sneezing at the pollen.',
  'Detective {name} peeks into the dark hollow in the trunk. There, glowing gold, is a beehive full of honeycomb and hundreds of busy, buzzing bees, far too busy to mind a visitor. Mystery number one, solved.',
  'The farmer dips one enormous finger in the honey and licks it. “HONEY! Keep the tree! Keep it forever!” But the sparrows fold their wings. “Only because of the honey?” they ask. The case is definitely not closed yet.',
  'Real fact: when bees visit blossom, they carry pollen from flower to flower, and that helps the blossom grow into apples. No bees, no apples. “And the bees only moved in this spring,” chirp the sparrows, all at once.',
  'The farmer squints up into the branches. He never looks up. He only ever looks down, at turnips and boots. But there, tucked behind the leaves, are dozens of small, round green apples, getting bigger. They were there all along.',
  '“Old Gnarlington was busy all along,” mumbles the farmer, “just not where I was looking.” He pats the bark, very gently for a rhino. “Sorry, tree. Sorry, sparrows. Sorry, grasshopper. And sorry, bees, I suppose.”',
  'In autumn, the apples go shiny red. There’s apple pie for the sparrows, honey for the farmer’s toast, and cool shade for Mr. Longshanks. The farmer paints a brand-new sign: OLD GNARLINGTON. VERY USEFUL. ALSO SOMEBODY’S HOME.',
  'Next spring, the farmer marches out to see the blossom with his own eyes, wearing a beekeeper’s veil just in case. HA-RHINO-CHOO! Petals fly up everywhere, like pink confetti, and settle all over {name}. Case closed!',
];

export default {
  id: 'the-case-of-the-appleless-apple-tree',
  title: 'The Case of the Appleless Apple Tree',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'case-file',
  touches: ['animal-detectives', 'grumpy-heart', 'ask-why'],
  source: { tale: 'The Peasant and the Apple-Tree', origin: "Aesop's Fables (Townsend no. 270)" },
  blurb:
    'Farmer Crumbleboot, a sneezy rhino, wants to dig up the apple tree that never grows apples. Detective {name} has three clues (a hum, a drip and some petals), one wrong guess, and one real bee fact that changes everything.',
  lesson:
    'Look closely before you decide something is useless. It may be busy in ways you can’t see.',
  artStyle:
    'Warm, textured cut-paper collage with pencil-crayon details, like a detective’s scrapbook: each page has a small torn-paper “clue card” label stuck in a corner (CLUE ONE, CLUE TWO, WRONG GUESS, REAL FACT, CASE CLOSED). Clover Farm has rolling green fields, a muddy turnip patch and a little red farmhouse. Old Gnarlington is a short, very twisty apple tree with a knotted trunk, a dark round hollow halfway up, and a sparrow nest on one branch; its leaves hide small green apples that a sharp-eyed reader can spot from the first page. Palette: leaf green, honey gold, blossom pink, farmhouse red and denim blue. Farmer Osbert Crumbleboot is a huge grey rhino with a round tummy, small squinty eyes and a big nose horn, in faded blue dungarees with one strap always flapping undone, and a red spotted hanky in his pocket for sneezing; in the last scene he wears a white beekeeper’s veil. The Twitterly sparrows are a round brown mother and four fluffy babies; Mr. Longshanks is a tall, thin green grasshopper with knees higher than his head. The bees are small, round, gold-and-brown and busy.',
  scenes: [
    'Case file cover: the child with a notebook under Old Gnarlington, the sparrow family and the tall grasshopper explaining the problem; tiny green apples hidden in the leaves.',
    'Farmer Crumbleboot the rhino pointing at the tree with a spade, dungaree strap flapping, mid-sneeze, hanky flying.',
    'CLUE ONE: the child with an ear to the trunk, little buzz lines; the farmer holding his own tummy, making his wrong guess.',
    'CLUE TWO: a golden drip running down the bark; the child sniffing; a neat queue of ants waiting their turn.',
    'CLUE THREE: tiny pink petals in the grass; a flashback picture of the farmer indoors behind shut curtains, sneezing.',
    'The child peeking into the hollow: a glowing gold beehive inside, full of honeycomb and bees.',
    'The farmer licking honey off one huge finger, delighted; the sparrows with folded wings, unimpressed.',
    'REAL FACT: a diagram-style page showing a bee carrying yellow pollen from blossom to blossom, then a blossom becoming a little apple.',
    'The farmer squinting up into the branches, amazed; dozens of small green apples peeking from behind the leaves.',
    'The farmer gently patting the bark and saying sorry to the tree, the sparrows, the grasshopper and the bees.',
    'Autumn: shiny red apples, the sparrows with a little pie, the farmer with honey on toast, the grasshopper in the shade, and the new painted sign.',
    'Next spring: Old Gnarlington in full pink blossom; the farmer in a beekeeper’s veil sneezing; petals flying everywhere like confetti and landing on the child. CASE CLOSED.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'Something is humming in the hollow! How should Detective {name} look inside: with a magnifying glass, or with a torch?',
      options: [
        {
          icon: '🔍',
          label: 'Magnifying glass',
          line: '{name} holds up the magnifying glass and leans in close.',
        },
        {
          icon: '🔦',
          label: 'A torch',
          line: '{name} switches on a torch and shines it into the hollow.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Where should the farmer look for apples, {name}: up high, or behind the leaves?',
      options: [
        {
          icon: '⬆️',
          label: 'Up high',
          line: '“Look up high!” says {name}.',
        },
        {
          icon: '🍃',
          label: 'Behind the leaves',
          line: '“Look behind the leaves!” says {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
