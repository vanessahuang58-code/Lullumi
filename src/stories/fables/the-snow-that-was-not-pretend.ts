import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Pretend snow, Nana!',
  'Scritch, scritch!',
  'A big list!',
  '“Plenty of time!”',
  '“Just in case!”',
  'Honey buns? Gone.',
  'Look, {name}! A comet!',
  'FLUMP! Real snow!',
  'Dig, dig, Gertrude!',
  'A tail? “Plenty of tiiime…”',
  'Pull, {name}! Heave!',
  'POP! Brrr.',
  'Warm now.',
  '“Ready is clever!”',
  '{name}’s list too.',
  'Scritch, scritch. Zzz.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Nana are in the woods. They pretend that they’re walking in the snow. It’s too warm for real snow!',
  'Scritch, scritch! What’s that? It’s a boar, a big wild pig. She’s making her tusks sharp. Those are her long teeth.',
  'Her name is Gertrude. She has a list of things to do before the snow comes. “Sharp tusks. Practice digging. Pack snacks.”',
  'They all have a picnic. Percival the fox lies in a hammock. That’s a bed that hangs from the trees. “There’s no snow!” he laughs. “I have plenty of time!”',
  '“When the snow comes, it’s too late to get ready,” says Gertrude. “So I get ready now. Just in case.”',
  'Percival eats up all of the honey buns from the picnic! “Plenty of time,” he says, and he yawns.',
  '{name} looks up. “Nana! Look at that!” A comet flies over them. It’s like a star with a tail. And its tail is made of snow!',
  'FLUMP! Now there’s snow all over! It’s up to Nana’s knees. “That is NOT pretend,” says Nana.',
  'Gertrude is all ready. She digs with her sharp tusks. Dig, dig, dig! She makes a path in the snow.',
  'But where’s Percival? The snow is on top of him! They can just see his tail. “Plenty of tiiime…” he says.',
  '{name} has an idea. Gertrude digs the snow away. Then {name} and Nana pull him with a rope. Pull!',
  'POP! Out comes Percival! He’s upside down, and he has snow in his ears. He’s so cold.',
  'They help him warm up. “It’s smart to get ready early,” says Percival. “Who knew that?” “Gertrude did,” says Nana.',
  'So Percival makes his own list. “One: take a nap. Two: get ready. Three: take a nap.”',
  'Now {name} and Nana are home. They make a list too. “Six scarves. Hot cocoa. One more honey bun, just in case.”',
  'The next day, Percival is getting ready. Scritch, scritch! He makes his claws sharp. And Gertrude takes a nap in his hammock!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} and Nana play Snow Explorers in Bramblecrumb Wood. “Pretend snow,” says Nana. It is far too warm for the real kind.',
  'Scritch, scritch! A round wild boar in a bobble hat is filing her tusks with a nail file as big as a broom.',
  '“Gertrude Gristlebrush,” says the boar. “And this is my list.” File tusks. Practice digging. Fill snack sacks. Label the labels.',
  'A fox with a big round belly swings in a hammock nearby. “Why bother? No snow, no hurry. Plenty of time!”',
  '“If I wait for the snow,” says Gertrude, “I’ll be too busy digging to get ready. So I get ready now. Just in case.”',
  'The fox, Percival Lollop, eats the whole picnic, bun by sticky bun. “The Frost Comet is always late,” he yawns. “Plenty of time.”',
  '{name} looks up. A silver comet is zooming over the trees, with a long tail of snowflakes. “Nana! Is that pretend?”',
  'FLUMP! Snow falls all at once, right up to Nana’s knees. “That,” says Nana, “is NOT pretend. Six scarves, love.”',
  'Gertrude is ready. Tusks filed, snacks packed, list ticked. She plows through the snow like a little snow truck. Dig, dig, dig!',
  'But where is Percival? His hammock is a snowdrift. One fluffy tail sticks out. “Plenty of tiiime,” it says, muffled.',
  '{name} has an idea. “Gertrude digs, and we pull!” Gertrude digs and digs. {name} and Nana pull the sled rope. Heave!',
  'POP! Out comes Percival, upside down, shivering, with snow in both ears and a honey bun still in one paw.',
  'Warm at last, Percival sniffs. “Getting ready before trouble comes is rather clever,” he says. “Who knew?” “Gertrude,” says Nana.',
  'Percival borrows a pencil and writes his own list. One: nap. Two: get ready. Three: nap. “It’s a start,” says Gertrude.',
  'Back home, {name} and Nana make a Snow Explorers list. Six scarves. Cocoa. A spare honey bun for any fox. Just in case.',
  'Next morning the snow is gone. Scritch, scritch! Percival is filing his claws, getting ready. Gertrude is asleep in his hammock.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} and Nana are playing Snow Explorers in Bramblecrumb Wood, pulling a cardboard sled. “Pretend snow, everywhere,” says Nana, fanning herself with a map. It is far too warm for the real kind.',
  'Scritch, scritch, scritch! Behind a stump sits a round wild boar in a striped bobble hat. She is filing her tusks with a nail file as big as a broom.',
  '“Gertrude Gristlebrush. How do you do,” says the boar, and shows them her clipboard. File tusks. Practice digging. Fill snack sacks. Label the labels. Even her jam jar has a label: JAM.',
  'In a hammock nearby swings a fox with a big round belly, a silk dressing gown and crumbs in his whiskers. “Why file your tusks?” he laughs. “No snow, no hurry. Plenty of time!”',
  '“If I wait until the snow comes,” says Gertrude, “I’ll be too busy digging to get ready. So I get ready now. Just in case.” Nana nods. “Like packing your bag the night before.”',
  'The fox, Percival Lollop, invites himself to the picnic and eats every single honey bun. “The Frost Comet comes once a year,” he yawns, “and it is always late. Plenty of time.”',
  '{name} looks up. A silver comet is zooming low over the treetops, trailing a long tail of snowflakes. “Nana,” says {name}, “is that part of the game?”',
  'FLUMP! Snow falls all at once, right up to Nana’s knees. Nana pulls six scarves out of the picnic basket. “That,” says Nana, “is NOT pretend. Real Snow Explorers now, love.”',
  'Gertrude is ready. Her tusks are filed, her snack sacks are full and her list is ticked. She plows through the snow like a little snow truck. Dig, dig, dig!',
  'But where is Percival? His hammock is now a snowdrift. Only one fluffy tail sticks out of the top. “Plenty of tiiime,” it says, in a very small, muffled voice.',
  '{name} has an idea. “Gertrude can dig, and we can pull!” Gertrude digs all around the tail. {name} and Nana tie the sled rope to the hammock and pull. Heave! Heave!',
  'POP! Out comes Percival, upside down and shivering, with snow in both ears and half a honey bun still in one paw. “I was just about to get ready,” he says.',
  'Warm at last, Percival sniffs. “Getting ready before trouble comes is rather clever,” he says. “Who knew?” “Gertrude knew,” says Nana. “And so did the list.”',
  'Percival borrows Gertrude’s pencil and writes his very own list. One: nap. Two: get ready. Three: another nap. Gertrude reads it carefully. “Well,” she says kindly, “it’s a start.”',
  'Back at the cottage, {name} and Nana write a Snow Explorers list for next time. Six scarves. Cocoa. A spare honey bun for any fox who forgets. Just in case.',
  'Next morning the snow has melted and the wood is warm again. Scritch, scritch! Percival is filing his claws and digging practice holes. And Gertrude? Fast asleep in his hammock.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} and Nana are playing Snow Explorers in Bramblecrumb Wood, pulling a cardboard sled full of sandwiches. “Pretend snow, everywhere,” says Nana, fanning herself with a map. It is far too warm for the real kind.',
  'Scritch, scritch, scritch! Behind a mossy stump sits a round, bristly wild boar in a striped bobble hat. She is filing her curly tusks with a nail file as big as a broom, and humming.',
  '“Gertrude Gristlebrush. How do you do,” says the boar, and shows them her clipboard. File tusks. Practice digging. Fill snack sacks. Label the labels. Even her jam jar has a label. It says: JAM.',
  'In a hammock nearby swings a silver fox with a big round belly, a silk dressing gown and crumbs in his whiskers. “Why file your tusks?” he laughs. “Not one snowflake! No snow, no hurry. Plenty of time!”',
  '“If I wait until the snow comes,” says Gertrude, “I’ll be far too busy digging to get ready. So I get ready now. Just in case.” Nana nods. “Like packing your school bag the night before.”',
  'The fox, Percival Lollop, invites himself to the picnic and eats every single honey bun, one after another. “The Frost Comet comes once a year,” he yawns, “and it is always, always late. Plenty of time.”',
  '{name} looks up from the last sandwich. A silver comet is zooming low over the treetops, trailing a long, glittering tail of snowflakes. “Nana,” says {name}, “is that part of the game?”',
  'FLUMP! Snow falls all at once, right up to Nana’s knees. Nana pulls six woolly scarves out of the picnic basket. “That,” says Nana, “is NOT pretend. We are real Snow Explorers now, love.”',
  'Gertrude is ready. Her tusks are filed, her snack sacks are full and every line on her list is ticked. She plows through the snow like a small, determined snow truck. Dig, dig, dig!',
  'But where is Percival? His hammock has become a snowdrift. Only one fluffy tail sticks out of the top, wagging feebly. “Plenty of tiiime,” it says, in a very small, very muffled voice.',
  '{name} has an idea. “Gertrude can dig, and we can pull!” Gertrude digs a neat ring around the tail. {name} and Nana tie the sled rope to the hammock, plant their boots and pull. Heave! Heave!',
  'POP! Out comes Percival, upside down and shivering, with snow in both ears and half a honey bun still clutched in one paw. “I was just about to get ready,” he says, with chattering teeth.',
  'Warm at last, Percival sniffs and wiggles his toes. “Getting ready before trouble comes is rather clever,” he says. “Who knew?” “Gertrude knew,” says Nana. “And so did the list.”',
  'Percival borrows Gertrude’s pencil and writes his very own list, slowly, with his tongue poking out. One: nap. Two: get ready. Three: another nap. Gertrude reads it carefully. “Well,” she says kindly, “it’s a start.”',
  'Back at the cottage, {name} and Nana write a Snow Explorers list for next time and pin it on the fridge. Six scarves. Hot cocoa. A spare honey bun for any fox who forgets. Just in case.',
  'Next morning the snow has melted and the wood is warm again. Scritch, scritch! Percival is filing his claws and digging practice holes, very seriously. And Gertrude? She is fast asleep in his hammock.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} and Nana are playing Snow Explorers in Bramblecrumb Wood, pulling a cardboard sled full of sandwiches across the bluebells. “Pretend snow, everywhere,” says Nana, fanning herself with a map. It is far too warm for the real kind.',
  'Scritch, scritch, scritch! Behind a mossy stump sits a round, bristly wild boar in a striped bobble hat. She is filing her curly tusks with a nail file as big as a broom, humming a tidy little tune.',
  '“Gertrude Gristlebrush. How do you do,” says the boar, and proudly shows them her clipboard. File tusks. Practice digging. Fill snack sacks. Label the labels. Even her jam jar has a label. It says, very helpfully: JAM.',
  'In a hammock nearby swings a silver fox with a big round belly, a silk dressing gown and crumbs in his whiskers. “Why file your tusks?” he laughs. “There isn’t a single snowflake! No snow, no hurry. Plenty of time!”',
  '“If I wait until the snow comes,” says Gertrude, “I’ll be far too busy digging to get ready. So I get ready now, while it’s calm. Just in case.” Nana nods. “Like packing your school bag the night before.”',
  'The fox, Percival Lollop, invites himself to the picnic and eats every single honey bun, one after another, after another. “The Frost Comet comes once a year,” he yawns, “and it is always, always late. Plenty of time.”',
  '{name} looks up from the very last sandwich. A silver comet is zooming low over the treetops, trailing a long, glittering tail of snowflakes behind it like a scarf. “Nana,” says {name}, “is that part of the game?”',
  'FLUMP! The snow falls all at once, right up to Nana’s knees. Nana calmly pulls six woolly scarves out of the picnic basket. “That,” says Nana, “is NOT pretend. We are real Snow Explorers now, love. Wrap up.”',
  'Gertrude is ready. Her tusks are filed, her snack sacks are full and every line on her list has a tick. She plows through the drifts like a small, determined snow truck, tossing snow left and right. Dig, dig, dig!',
  'But where is Percival? His hammock has become one enormous snowdrift. Only a single fluffy tail sticks out of the top, wagging feebly. “Plenty of tiiime,” it says, in a very small and very muffled voice.',
  '{name} has an idea. “Gertrude can dig, and we can pull!” Gertrude digs a neat ring around the tail, quick as anything. {name} and Nana tie the sled rope to the hammock, plant their boots and pull. Heave! Heave!',
  'POP! Out comes Percival, upside down and shivering, with snow in both ears, an icicle on his nose and half a honey bun still clutched in one paw. “I was just about to get ready,” he says, through chattering teeth.',
  'Warm at last, Percival sniffs and wiggles his toes. “Getting ready before trouble comes is rather clever,” he says slowly, as if it were his own idea. “Who knew?” “Gertrude knew,” says Nana. “And so did the list.”',
  'Percival borrows Gertrude’s pencil and writes his very own list, slowly, with his tongue poking out. One: nap. Two: get ready. Three: another nap, as a reward. Gertrude reads it carefully. “Well,” she says kindly, “it’s a start.”',
  'Back at the cottage, {name} and Nana write a Snow Explorers list for next time and pin it on the fridge with a magnet. Six scarves. Hot cocoa. Thick socks. A spare honey bun for any fox who forgets. Just in case.',
  'Next morning the snow has melted and the wood is warm and green again. Scritch, scritch! Percival is filing his claws and digging practice holes, very seriously indeed. And Gertrude? She is fast asleep in his hammock, snoring.',
];

export default {
  id: 'the-snow-that-was-not-pretend',
  title: 'The Snow That Was Not Pretend',
  mood: 'daytime',
  genre: 'fablesEffort',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'big-little-moments'],
  source: { tale: 'The Wild Boar and the Fox', origin: "Aesop's Fables (Townsend no. 113)" },
  blurb:
    '{name} and Nana are playing pretend snow on a warm day when they meet a boar who labels her jam jar JAM and a pot-bellied fox who says “plenty of time” about everything. Then the Frost Comet arrives early.',
  lesson: 'Get ready before trouble comes, because when it comes you’ll be too busy to start.',
  artStyle:
    'Warm colored pencil over loose watercolor on creamy paper, with scribbly texture, little hand-lettered labels and lists drawn right into the pictures. Bramblecrumb Wood is a sunny bluebell wood of mossy stumps and birch trees that turns, halfway through, into deep blue-white snow under a pale sky. Palette: bluebell blue, moss green, honey yellow, then snowy whites with pops of scarf red. Nana is a small, round grandmother in a floppy straw sunhat with a cherry on the brim, green wellies and a wicker picnic basket that always holds more than it should. Gertrude Gristlebrush is a round, bristly brown wild boar with two curly cream tusks, a red-and-mustard striped bobble hat, a clipboard on a string round her neck and a nail file the size of a broom; everything near her wears a neat paper label. Percival Lollop is a plump silver fox with a big round belly, one bent ear, a burgundy silk dressing gown, slippers, and honey bun crumbs stuck in his whiskers; he is almost always lying down. The Frost Comet is a friendly silver streak with a long tail of snowflakes. Cozy, funny and full of small details to point at.',
  scenes: [
    'A sunny bluebell wood: the child and Nana in her cherry sunhat pulling a cardboard sled of sandwiches, pretending to shiver in the heat.',
    'Behind a mossy stump, a round boar in a striped bobble hat filing a curly tusk with a broom-sized nail file; scritch lines in the air.',
    'Gertrude holding up her clipboard list; around her, labeled snack sacks, a labeled shovel and a jar labeled JAM.',
    'A pot-bellied silver fox in a silk dressing gown lounging in a hammock between two birches, laughing with crumbs in his whiskers.',
    'Gertrude explaining with one hoof raised; Nana nodding wisely; the child looking from one to the other.',
    'Percival sitting in the picnic basket eating honey buns in a tower; a single crumb left on the plate.',
    'The child pointing up: a silver comet with a long tail of snowflakes zooming low over the treetops.',
    'Deep snow up to Nana’s knees; Nana pulling a long string of six scarves out of the basket like a magician.',
    'Gertrude plowing a tunnel through the snow with her tusks, snow flying left and right, her list all ticked.',
    'A big snowdrift where the hammock was; one fluffy silver tail sticking out of the top.',
    'The child and Nana pulling the sled rope tied to the hammock while Gertrude digs a ring around the tail.',
    'Percival popping out upside down, snow in his ears, an icicle on his nose, half a honey bun in his paw.',
    'Percival wrapped in all six scarves, sipping cocoa, looking thoughtful; Gertrude and Nana smiling.',
    'Percival writing a list with his tongue poking out: NAP, GET READY, NAP; Gertrude reading over his shoulder.',
    'A cozy cottage kitchen: the child and Nana pinning a Snow Explorers list to the fridge.',
    'The green wood again: Percival seriously digging practice holes and filing his claws; Gertrude snoring in the hammock with her clipboard on her tummy.',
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
      ask: 'Percival’s tummy is rumbling at the picnic. What should {name} share: a honey bun, or a sandwich?',
      options: [
        {
          icon: '🍯',
          label: 'A honey bun',
          line: '{name} shares one honey bun. Percival takes it… and then the rest.',
        },
        {
          icon: '🥪',
          label: 'A sandwich',
          line: '{name} shares one sandwich. Percival eats it… then spots the honey buns.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Percival is shivering. What should {name} give the cold fox: Nana’s scarves, or cocoa from the flask?',
      options: [
        {
          icon: '🧣',
          label: 'Nana’s scarves',
          line: '{name} wraps a scarf round Percival, then another, then four more.',
        },
        {
          icon: '☕',
          label: 'Cocoa from the flask',
          line: '{name} pours a cup of cocoa. Percival sips, and stops shivering.',
        },
      ],
    },
  ],
} satisfies StarterStory;
