import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Plod, plod. Pant, pant.',
  'ROLLY-ROLL! PBBBT!',
  'A tree! Ahhh.',
  'Scrabble, scrabble!',
  'Wheee! Boop.',
  'Swish, swish. Snore.',
  'Grumble! Snack?',
  'No fruit! Useless!',
  'BOINK! Ow, beak!',
  'Mask! Hat! Juggle!',
  'Come on. FLOP!',
  'SIZZLE! DRIP! Back!',
  'Stretch… SIZZLE! Hmmm?',
  '{name} counts: lots!',
  'Thank you! SQUEEZE!',
  'Plant. Pat. Parasol.',
  'Bye, Old Umbra! PBBBT!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is on a long walk with Pipkin and Uncle Fitzroy. It’s so hot! Uncle Fitzroy is a grumpy old bird.',
  'Pipkin is a little armadillo. He curls up, and he rolls like a ball! Then he sticks out his tongue. PBBBT!',
  '{name} sees a big tree. It’s nice and cool under it. They all sit down in the shade. Ahhh!',
  'But Pipkin can’t sit still. He climbs up the tree! His hat falls down. It lands on Uncle Fitzroy!',
  'Pipkin swings on a branch. Wheee! Then he slips. But the tree catches him! Her name is Old Umbra.',
  'Uncle takes a nap. Old Umbra moves a big leaf to keep him cool. Swish, swish. He doesn’t even see!',
  'Pipkin is hungry. He looks for fruit in the tree. But there isn’t any!',
  '“A tree with no fruit is useless,” says Uncle. That means it’s no good for anything. That’s not nice!',
  'Pipkin kicks a ball of seeds from the tree. BOINK! It hits Uncle on the beak!',
  'Pipkin makes a mask and a hat from the tree. He throws the seed balls up and catches them. What fun!',
  '“Let’s find a better tree, with fruit,” says Uncle. So they walk away from the shade.',
  'It’s SO hot in the sun! Uncle’s feathers curl up. “Go back to the shade!”',
  'But Old Umbra heard what he said. So she lifts up her branches, and the shade goes away. “Am I useless?” she asks.',
  '“No!” says {name}. “You gave us shade. You kept us cool. You gave us a swing, and a hat, and balls!”',
  'Uncle feels bad. “Thank you, Old Umbra,” he says. So she gives them the shade again. Pipkin gives her a big hug!',
  'They put a seed ball in the ground. Now a new tree can grow! Uncle gives it his umbrella for shade.',
  'Now it’s time to go. They all wave to Old Umbra. “You’re the best tree in the world!” PBBBT!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Plod, plod. Pant, pant. {name}, Pipkin and Great-Uncle Fitzroy walk down the hot Comet Road. FLOP! Uncle’s parasol flips inside out.',
  'Little Pipkin the armadillo rolls ahead. ROLLY-ROLL! His big straw hat bounces. He blows a raspberry at the sun. PBBBT!',
  '“Hot,” grumbles Uncle Fitzroy. “Technically, TOO hot.” Then {name} points. A huge tree! Shade! Everyone flops down. Ahhh.',
  'Pipkin cannot sit still. Scrabble, scrabble, up the trunk he goes! His straw hat drops, plop, onto Uncle Fitzroy’s head.',
  'Pipkin swings. Wheee! His claws slip. But the tree catches him with a twig. Boop. “Hmmm,” says Old Umbra.',
  'Uncle Fitzroy naps. A big leaf fans him gently. Swish, swish. “Not one breath of breeze here,” he mumbles. Snore.',
  'GRUMBLE goes Pipkin’s tummy. He looks up for a snack. No apples. No pears. No plums. Only spiky little balls.',
  '“Technically,” sniffs Uncle Fitzroy, “a tree with no fruit is a useless tree.” “Hmmm,” says Old Umbra.',
  'Pipkin kicks a spiky seed ball. BOINK! Right on Uncle’s beak! “PIPKIN!” Round and round the trunk they chase, puffing.',
  'Pipkin makes a bark mask and a leaf hat, and juggles seed balls. “Useless,” sniffs Uncle. “Not even one cherry.”',
  '“Come along,” says Uncle Fitzroy. “We’ll find a proper tree, with pears.” FLOP goes the parasol. “But…” says {name}.',
  'Out in the sun: SIZZLE! Pipkin’s lolly melts. DRIP. Uncle’s feathers frizz. POOF! “Back! Back to the shade!”',
  'Ahhh. But Uncle mutters, “Useless tree.” So Old Umbra stretches up high. The shade slides away. SIZZLE! “Useless, am I?”',
  '{name} counts on fingers. “Shade. A breeze. A swing. A hat. Bouncy balls. That is a lot of useful!”',
  'Uncle Fitzroy goes pink. “Technically… thank you, Old Umbra.” Down come the branches. Pipkin hugs the trunk. SQUEEZE!',
  'They plant a seed ball by the road for the next tired travelers. Uncle props his flippy parasol over it.',
  'Off they go, Pipkin rolling and Uncle waving. “Technically,” says Uncle, “the best tree in the world.” PBBBT!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Plod, plod. Pant, pant. {name}, little Pipkin and Great-Uncle Fitzroy are walking the long Comet Road under a big hot sun. FLOP! Uncle’s lacy parasol flips inside out. Again.',
  'Pipkin is a tiny armadillo in a huge straw hat. He rolls ahead in a ball. ROLLY-ROLL! Then he pops up and blows a raspberry at the sun. PBBBT!',
  '“Hot,” grumbles Uncle Fitzroy, a lanky ostrich. “Technically, TOO hot.” Then {name} points. A huge tree, with deep, cool shade! Everyone flops down underneath. Ahhh.',
  'Pipkin cannot sit still. Scrabble, scrabble, up the patchy trunk he goes, all the way to the top! His straw hat drops, plop, right onto Uncle Fitzroy’s head.',
  'Pipkin swings from a branch. Wheee! Wheee! Then his claws slip. But the tree bends a long twig, catches him, and sets him down. Boop. “Hmmm,” says Old Umbra, patiently.',
  'Uncle Fitzroy takes a nap. A big leaf above him fans him gently. Swish, swish. “Not one breath of breeze in this place,” he mumbles. Snore. Swish, swish.',
  'GRUMBLE goes Pipkin’s tummy. He looks up for a snack. No apples. No pears. No plums. Only spiky little balls hanging down like baubles. “Hmph,” says Pipkin.',
  '“Technically,” sniffs Uncle Fitzroy, brushing crumbs off his beak, “a tree with no fruit is a useless tree.” Above him, the big leaf keeps fanning. “Hmmm,” says Old Umbra.',
  'Pipkin kicks a spiky seed ball. BOINK! Right on Uncle’s beak! “PIPKIN!” Round and round the trunk they chase, puffing, and the tree lifts a root so nobody trips.',
  'Pipkin makes a mask from peeling bark, a hat from a giant leaf, and juggles three seed balls. Plonk, plonk, plonk. “Useless,” sniffs Uncle. “Not even one cherry.”',
  '“Come along,” says Uncle Fitzroy. “We’ll find a proper tree, one with pears.” FLOP goes the parasol. “But…” says {name}, looking back at all that lovely shade.',
  'Out in the sun: SIZZLE! Pipkin’s lolly melts. DRIP, DRIP. Uncle’s feathers frizz up. POOF! Pipkin hops from foot to foot. “Hot-hot-hot! Back! Back to the shade!”',
  'Ahhh. But Uncle still mutters, “Useless tree.” So Old Umbra stretches her branches up high, in a very big yawn. The shade slides away. SIZZLE! “Useless,” she rumbles, “am I?”',
  '{name} starts counting on fingers. “Shade. A breeze. A swing. A hat. A mask. Bouncy balls. A root bridge.” Pipkin runs out of fingers. “That’s a LOT of useful!”',
  'Uncle Fitzroy goes pink to the tips of his feathers. “Technically… thank you, Old Umbra.” Down come the cool, green branches. Pipkin hugs the trunk. SQUEEZE!',
  'Before they go, they plant one seed ball by the road, for the next hot, tired travelers. Uncle props his flippy parasol over it. For once, it stays up.',
  'Off they go, Pipkin rolling and Uncle waving. “Technically,” says Uncle Fitzroy, “that was the best tree in the whole world.” Old Umbra waves back. PBBBT!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Plod, plod. Pant, pant. {name}, little Pipkin and Great-Uncle Fitzroy are walking the long, dusty Comet Road under a big hot sun. FLOP! Uncle’s lacy parasol flips inside out. Again. “Hmph.”',
  'Pipkin is a tiny armadillo in a huge straw hat that keeps sliding over his eyes. He rolls ahead in a ball. ROLLY-ROLL! Then he pops up and blows a raspberry at the sun. PBBBT!',
  '“Hot,” grumbles Uncle Fitzroy, a lanky ostrich with knobbly knees. “Technically, TOO hot.” Then {name} points. A huge tree, with deep, cool shade! Everyone flops down underneath it. Ahhh.',
  'Pipkin cannot sit still for one second. Scrabble, scrabble, up the patchy trunk he goes, all the way to the top! His straw hat drops, plop, right onto Uncle Fitzroy’s head.',
  'Pipkin swings from a branch. Wheee! Wheee! Then his claws slip. But the tree bends a long twig, catches him, and sets him gently down. Boop. “Hmmm,” says Old Umbra, very patiently.',
  'Uncle Fitzroy takes a nap with his beak open. A big leaf above him fans him gently. Swish, swish. “Not one breath of breeze in this whole place,” he mumbles. Snore. Swish, swish.',
  'GRUMBLE goes Pipkin’s tummy. He looks up for a snack. No apples. No pears. No plums. Only spiky little balls hanging down like baubles. “Hmph,” says Pipkin, just like his uncle.',
  '“Technically,” sniffs Uncle Fitzroy, brushing picnic crumbs off his beak, “a tree with no fruit is a useless tree.” Above him, the big leaf keeps on fanning. “Hmmm,” says Old Umbra.',
  'Pipkin kicks a spiky seed ball. BOINK! Right on Uncle’s beak! “PIPKIN!” Round and round the trunk they chase, puffing and huffing, and the tree quietly lifts a root so nobody trips.',
  'Pipkin makes a mask from peeling bark, a hat from a giant leaf, and juggles three seed balls. Plonk, plonk, plonk. “Useless,” sniffs Uncle Fitzroy, sitting in the cool shade. “Not even one cherry.”',
  '“Come along,” says Uncle Fitzroy. “We’ll find a proper tree, one with pears.” FLOP goes the parasol. “But…” says {name}, looking back at all that lovely, cool shade.',
  'Out in the sun: SIZZLE! Pipkin’s lolly melts. DRIP, DRIP. Uncle’s feathers frizz up like a dandelion. POOF! Pipkin hops from foot to foot. “Hot-hot-hot! Back! Back to the shade!”',
  'Ahhh. But Uncle still mutters, “Useless tree.” So Old Umbra stretches her branches up high, in a very big, very slow yawn. The shade slides away. SIZZLE! “Useless,” she rumbles, “am I?”',
  '{name} starts counting on fingers. “Shade. A breeze. A swing. A hat. A mask. Bouncy balls. A root bridge so nobody trips.” Pipkin runs out of fingers and toes. “That’s a LOT of useful!”',
  'Uncle Fitzroy goes pink to the tips of his feathers. “Technically… you are very useful. Thank you, Old Umbra.” Down come the cool, green branches. Pipkin hugs the trunk. SQUEEZE!',
  'Before they go, they plant one seed ball by the road, for the next hot, tired travelers. Uncle props his flippy parasol over the little mound. And for once, it stays up.',
  'Off they go, Pipkin rolling and Uncle waving his hat. “Technically,” says Uncle Fitzroy, “that was the best tree in the whole wide world.” Old Umbra waves every branch. PBBBT!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Plod, plod. Pant, pant. {name}, little Pipkin and Great-Uncle Fitzroy are walking the long, dusty Comet Road across the Pebblepan Plain, under a big, white, sizzling sun. FLOP! Uncle’s lacy parasol flips inside out. Again. “Hmph.”',
  'Pipkin is a tiny armadillo in a huge straw hat that keeps sliding over his eyes. He tucks into a ball and rolls ahead. ROLLY-ROLL! Then he pops up and blows a long, rude raspberry at the sun. PBBBT!',
  '“Hot,” grumbles Uncle Fitzroy, a lanky ostrich with knobbly knees and a picnic hamper. “Technically, TOO hot.” Then {name} points. A huge tree stands by the road, with deep, cool shade! Everyone flops down underneath it. Ahhh.',
  'Pipkin cannot sit still for one single second. Scrabble, scrabble, up the patchy, peeling trunk he goes, all the way to the top! His straw hat drops, plop, right onto Uncle Fitzroy’s head, and stays there.',
  'Pipkin swings from a high branch. Wheee! Wheee! Then his little claws slip. But the tree bends a long, leafy twig, catches him like a net, and sets him gently down. Boop. “Hmmm,” says Old Umbra, very patiently.',
  'Uncle Fitzroy takes a nap with his beak wide open. A big leaf above him fans him, gently and kindly. Swish, swish. “Not one single breath of breeze in this whole place,” he mumbles. Snore. Swish, swish.',
  'GRUMBLE goes Pipkin’s tummy. He looks up for a snack. No apples. No pears. No plums. Not one cherry. Only spiky little seed balls hanging down like baubles. “Hmph,” says Pipkin, sounding exactly like his uncle.',
  '“Technically,” sniffs Uncle Fitzroy, brushing picnic crumbs off his beak, “a tree with no fruit is a useless tree.” Above him, the big leaf keeps on fanning, swish, swish. “Hmmm,” says Old Umbra, a little more slowly.',
  'Pipkin kicks a spiky seed ball. BOINK! It bounces right off Uncle’s beak! “PIPKIN!” Round and round the trunk they chase, puffing and huffing, and the tree quietly lifts a root like a little bridge so nobody trips.',
  'Pipkin makes a mask from a curl of peeling bark, a hat from a giant leaf, and juggles three seed balls. Plonk, plonk, plonk. “Useless,” sniffs Uncle Fitzroy, sitting in the cool, green shade. “Not even one measly cherry.”',
  '“Come along,” says Uncle Fitzroy, standing up. “We’ll find a proper tree, one with pears.” FLOP goes the parasol. “But…” says {name}, looking back at all that lovely, cool shade. Old Umbra says nothing at all.',
  'Out in the sun: SIZZLE! Pipkin’s orange lolly melts. DRIP, DRIP. Uncle’s feathers frizz up like a dandelion clock. POOF! Pipkin hops from foot to foot on the hot pebbles. “Hot-hot-hot! Back! Back to the shade!”',
  'Ahhh. But Uncle still mutters, “Useless old tree.” So Old Umbra stretches her branches up high, in a very big, very slow yawn. The cool shade slides away. SIZZLE! “Useless,” she rumbles, “am I?” Uncle gulps.',
  '{name} starts counting on fingers. “Shade. A breeze. A swing. A safe catch. A hat. A mask. Bouncy balls. A root bridge so nobody trips.” Pipkin runs out of fingers and toes. “That’s a LOT of useful!”',
  'Uncle Fitzroy goes pink to the very tips of his feathers. “Technically… you are the most useful tree I ever sat under. Thank you, Old Umbra.” Down come the cool, green branches. Pipkin hugs the trunk. SQUEEZE!',
  'Before they go, they plant one seed ball by the road, for the next hot, tired travelers. Uncle props his flippy parasol over the little mound of earth. And for the very first time all day, it stays up.',
  'Off they go down the Comet Road, Pipkin rolling and Uncle waving his straw hat. “Technically,” says Uncle Fitzroy, “that was the best tree in the whole wide world.” Old Umbra waves every branch. PBBBT, says Pipkin, happily.',
];

export default {
  id: 'uncle-fitzroy-says-this-tree-is-useless',
  title: 'Uncle Fitzroy Says This Tree Is Useless (Swish, Swish)',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'mischief',
  touches: ['cheeky-and-patient', 'grumpy-heart'],
  source: { tale: 'The Travelers and the Plane-Tree', origin: "Aesop's Fables (Townsend no. 284)" },
  blurb:
    'Old Umbra the tree gives Pipkin the armadillo a swing, a hat and a safe catch, and fans grumpy Uncle Fitzroy all through his nap. “Technically,” says Uncle, “a tree with no fruit is useless.” ROLLY-ROLL, BOINK, SIZZLE, and {name} starts counting…',
  lesson: 'Notice the good things you already have, and say thank you for them.',
  artStyle:
    'Bold risograph-style prints in three or four inks (sun orange, leaf green, dusty pink and a deep teal) with visible grain and slightly off-register edges, lots of white space for the hot sky and big hand-drawn sound words (ROLLY-ROLL, BOINK, SIZZLE, PBBBT) worked into the pictures. The Comet Road is a pale pebbly track across the flat Pebblepan Plain, with a faint daytime comet streak in the sky. Old Umbra is a huge, broad plane tree with patchwork bark in cream, sage and grey, wide hand-shaped leaves, spiky round seed balls hanging like baubles, and a sleepy, kind face in the bark that only opens its eyes properly when she speaks; she moves slowly and gently, like a big, patient grandmother. Pipkin Scuttleby is a tiny pinkish-grey armadillo with a banded shell, a pointy nose and an enormous frayed straw hat that slides over his eyes; he is almost always mid-roll, mid-climb or mid-raspberry. Great-Uncle Fitzroy Dustmore is a lanky, grumpy ostrich with knobbly knees, a long neck, a wicker picnic hamper and a white lacy parasol that keeps flipping inside out; his feathers frizz up into a puff in the sun and turn pink when he is embarrassed. The pictures always show the tree helping while Uncle says she is useless.',
  scenes: [
    'A wide hot plain: the child carrying a lemonade flask, Pipkin in his huge hat, Uncle Fitzroy with his parasol flipping inside out.',
    'Pipkin rolling ahead in a ball, then popping up to blow a raspberry at the big sun; the hat bouncing behind.',
    'The child pointing at a giant patchy tree and its pool of shade; everyone flopping down in it.',
    'Pipkin scrabbling up the trunk; his straw hat dropping onto Uncle Fitzroy’s head.',
    'Pipkin swinging from a branch, slipping, and a long leafy twig catching him like a net.',
    'Uncle napping with his beak open while a big leaf fans him; a speech bubble complaining there is no breeze.',
    'Pipkin looking up at the branches for fruit: only spiky seed balls hanging like baubles.',
    'Uncle brushing crumbs off his beak and sniffing at the tree while a leaf keeps fanning him.',
    'BOINK: a seed ball bouncing off Uncle’s beak; the chase round the trunk; a root lifting like a tiny bridge.',
    'Pipkin in a bark mask and a leaf hat, juggling three seed balls; Uncle sitting in the shade, sniffing.',
    'Uncle marching off with the parasol flopping; the child looking back at the shade; the tree’s face very still.',
    'Out in the glaring sun: an orange lolly dripping, Uncle’s feathers frizzed into a puff, Pipkin hopping on hot pebbles.',
    'The tree stretching her branches up in a huge yawn, the shade sliding off; Uncle blinking in the sun, gulping.',
    'The child counting on fingers; little pictures of shade, breeze, swing, hat, mask, balls and the root bridge floating around.',
    'Uncle bright pink, bowing; the branches coming back down; Pipkin hugging the trunk with all four legs.',
    'Planting a seed ball by the road; Uncle propping his parasol over the little mound, staying up at last.',
    'The travelers waving goodbye down the road, Pipkin mid-roll, the tree waving every branch.',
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
      ask: 'Where should {name} sit in the shade: on a big root, or on the soft moss?',
      options: [
        {
          icon: '🪵',
          label: 'On a big root',
          line: 'A big root makes a perfect seat. But Pipkin does not sit at all.',
        },
        {
          icon: '🌿',
          label: 'On the soft moss',
          line: 'The moss is soft and cool. But Pipkin does not sit at all.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Uncle Fitzroy is marching off! Should {name} follow, or stay in the shade and call?',
      options: [
        {
          icon: '🚶',
          label: 'Follow them',
          line: '{name} trots after them, holding the lemonade.',
        },
        {
          icon: '📣',
          label: 'Stay and call',
          line: '{name} stays in the shade and calls, “Come back!”',
        },
      ],
    },
  ],
} satisfies StarterStory;
