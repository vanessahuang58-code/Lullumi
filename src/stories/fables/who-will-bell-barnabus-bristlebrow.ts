import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'ROAR-SNORE!',
  'Big lion. Fluffy mane!',
  '{name} meets the mice.',
  'Bell the lion? Not me!',
  'Not me! Ah-tishoo!',
  'Not me, not me!',
  'I will! Hic!',
  'Tiptoe, {name}. Hic!',
  'Oops! On his nose!',
  'Please let me go!',
  'Hee-hee! Not ticklish!',
  'ROAR! Help!',
  'I will! Hic!',
  'Me too! Me too!',
  'Nibble, nibble, free!',
  'Thank you, little friend.',
  'Tinkle-tinkle!',
  'Shh. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'The mice live at the bottom of a hill. At night they hear a big noise. Who’s that snoring? ROAR-SNORE!',
  'It’s Barnabus the lion! He sleeps on top of the hill. He always says, “Lions are NOT ticklish!”',
  '{name} comes to see the mice. “That lion scares us!” they say. “Let’s put a bell on him. Then we can hear him coming!”',
  '“Who will put the bell on the lion?” asks the oldest mouse. “Not me!” says Wimsey. “I’m knitting.”',
  '“Who will bell the lion?” “Not me!” says another mouse. “His fur makes me sneeze. Ah-tishoo!”',
  '“Who will bell the lion?” “Not me!” says the oldest mouse. “I just ask.” Now nobody says anything.',
  'Then a tiny voice says, “I will. Hic!” It’s Pindrop, the smallest mouse. She gets the hiccups when she’s scared.',
  '{name} and Pindrop walk up the hill with the bell. They’re very quiet. ROAR-SNORE! Hic!',
  'Pindrop climbs up on the lion. HIC! She bounces onto his nose! He opens one eye.',
  'He puts his big paw on her tail. “Please let me go!” she says. “One day I’ll help you!” The lion laughs. “YOU?”',
  'Her whiskers tickle him. “Hee-hee! Lions are NOT ticklish!” But he is! He laughs so much that he lets her go.',
  'The next night, they hear a ROAR! Barnabus is stuck in a net! He pulls and pulls, but he can’t get out.',
  '“Who will help the lion?” asks the oldest mouse. “I will!” says Pindrop. “Hic!”',
  '“Me too!” says {name}. “Me too!” say all of the mice. So they all run up the hill.',
  'The mice have sharp teeth. Nibble, nibble! They bite the net until it breaks. Now the lion is free!',
  '“Thank you,” says Barnabus. “You’re so little, but you were a big help!” Now they’re friends.',
  '{name} has an idea. “You can put the bell on yourself! Then the mice will hear you coming.” So he does. Tinkle-tinkle!',
  'Now the mice sleep in his soft fur. Who’s that snoring? Shh. It’s Barnabus. Ting. Goodnight!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Every night, a big noise rolls down Rumbletop Hill into Crumb Hollow. Who’s that snoring? ROAR-SNORE! The mouse cups rattle.',
  'It’s Barnabus Bristlebrow, the lion, with eyebrows like hedges and dandelion fluff in his mane. “Lions are NOT ticklish,” he says.',
  '{name} visits the mouse meeting. Elder Grizzelda bangs her walnut. “We need a bell on that lion, so we hear him coming!”',
  '“Hooray!” cheer the mice. Then Elder Grizzelda asks, “Who will bell the lion?” “Not me!” says Wimsey. “I’m busy knitting.”',
  '“Who will bell the lion?” “Not me!” says Osric Snibb. “Lion fluff makes me sneeze. Ah… ah… TISHOO!”',
  '“Who will bell the lion?” “Not me!” says Elder Grizzelda. “I’m in charge of asking.” Everyone stares at their toes.',
  'Then a tiny voice says, “I will. Hic!” It’s Pindrop Squeakby, the smallest mouse, who hiccups when she’s scared.',
  '{name} and Pindrop creep up Rumbletop Hill with the little bell. Who’s that snoring? ROAR-SNORE! The bell shivers. Hic!',
  'Pindrop climbs onto the lion’s chin. HIC! She bounces onto his nose. One eye opens. “Who is ON my NOSE?”',
  'A big paw pins her tail. “Please let me go,” squeaks Pindrop. “One day I’ll help you!” The lion laughs. “YOU?”',
  'Her whiskers tickle his chin. “Hee-hee! Lions are NOT ticklish!” He lets her go. {name} smiles. He really is ticklish.',
  'Next night, a different noise rolls down. Who’s that roaring? Barnabus chased a falling star into the star-catchers’ net!',
  '“Who will help the lion?” asks Elder Grizzelda. The mice open their mouths to say “Not me!”… but Pindrop says, “I will! Hic!”',
  '“Me too!” says {name}. “Me too!” says Wimsey, and Osric, and Elder Grizzelda. Up the hill they all scurry.',
  'Pindrop nibbles. Wimsey unpicks knots like knitting backwards. Osric sneezes the fluff away. Nibble, nibble, ping! The lion is free.',
  '“You did help me,” says Barnabus quietly. “Even little friends can be big help.” Then {name} has an idea about the bell.',
  '“Wear it yourself,” says {name}, “so the mice hear you coming, and you can join their picnics.” Tinkle-tinkle. Who’s that coming?',
  'It’s Barnabus, with his bell and a mane full of sleepy mice. Who’s that snoring? Shh. Ting. Goodnight, Rumbletop Hill.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Every night, a big noise rolls down Rumbletop Hill and into Crumb Hollow, where the mice live under the roots of the moon-tree. Who’s that snoring? ROAR-SNORE! The little mouse cups rattle.',
  'It’s Barnabus Bristlebrow, the lion. He has eyebrows like two hedges and a mane full of dandelion fluff that puffs out every time he snores. “Lions are NOT ticklish,” he likes to say.',
  'Tonight {name} is a guest at the big mouse meeting. Elder Grizzelda Cheddarwick bangs her walnut-shell hammer. “That lion rolls on our picnics! We need a bell on him, so we hear him coming!”',
  '“Hooray! A bell!” cheer the mice. Then Elder Grizzelda asks, “So… who will bell the lion?” “Not me!” says Wimsey Quillwhisker, needles clicking. “I’m far too busy knitting tiny socks.”',
  '“Who will bell the lion?” “Not me!” says Osric Snibb, holding his nose. “Lion fluff makes me sneeze, and a sneeze would wake him right up. Ah… ah… TISHOO!”',
  '“Who will bell the lion?” asks Elder Grizzelda again. Everyone looks at her. “Not me!” she says. “I’m in charge of asking.” All the mice stare very hard at their toes.',
  'Then a tiny voice says, “I will. Hic!” It’s Pindrop Squeakby, the smallest mouse in Crumb Hollow. Pindrop gets hiccups whenever she’s scared, and right now she’s VERY scared. Hic!',
  '{name} and Pindrop creep up Rumbletop Hill, carrying the little silver bell between them. Who’s that snoring? ROAR-SNORE! The bell shivers. Pindrop’s whiskers shiver. Hic! Hic!',
  'Pindrop climbs up the lion’s whiskers onto his chin, holding the bell. Then, HIC! She bounces right onto his nose. One huge golden eye opens. “WHO,” rumbles Barnabus, “is on my NOSE?”',
  'A big paw comes down and gently pins her tail. “Please let me go,” squeaks Pindrop. “If you do, one day I’ll help you!” Barnabus laughs a big rumbly laugh. “YOU? Help ME?”',
  'Pindrop wriggles, and her whiskers tickle his chin. “Hee-hee-HOO! Stop that! Lions are NOT ticklish!” He lets her go, just to make the tickling stop. {name} smiles. He really is ticklish.',
  'The next night, a different noise rolls down the hill. Who’s that roaring? Not a snore. A HELP roar! Barnabus chased a falling star and got tangled in the star-catchers’ big net.',
  '“Who will help the lion?” asks Elder Grizzelda. All the mice open their mouths to say “Not me!”… but a tiny voice gets there first. “I will! Hic!” says Pindrop. “I promised.”',
  '“Me too!” says {name}. Then, one by one: “Me too!” says Wimsey. “Me too!” says Osric. “Me too,” sighs Elder Grizzelda, “and I’m bringing my walnut.” Up the hill they all scurry.',
  'Pindrop nibbles the ropes. Wimsey unpicks knots, just like knitting backwards. Osric sneezes the fluff out of the way. TISHOO! Nibble, nibble, ping! The net falls open, and Barnabus is free.',
  'Barnabus sits very still. “You did help me,” he says quietly. “I laughed at you, and you came anyway. Even little friends can be a big help.” Then {name} spots the silver bell and has an idea.',
  '“Why don’t YOU wear the bell?” says {name}. “Then the mice always hear you coming, and you can join their picnics.” Barnabus grumbles. Then he nods. Tinkle-tinkle. Who’s that coming?',
  'It’s Barnabus, with a bell in his mane and a mane full of sleepy mice. Pindrop gives one last little hiccup. “Hee,” giggles the lion. Who’s that snoring? Shh. Ting. Goodnight, Rumbletop Hill.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Every night, a big noise rolls down Rumbletop Hill and into Crumb Hollow, where the mice live under the silver roots of the moon-tree. Who’s that snoring? ROAR-SNORE! The little mouse cups rattle on their shelves.',
  'It’s Barnabus Bristlebrow, the lion. He has eyebrows like two bushy hedges and a mane full of dandelion fluff that puffs out every time he snores. “Lions are NOT ticklish,” he tells everybody, even when nobody asked.',
  'Tonight {name} is the guest of honour at the big mouse meeting. Elder Grizzelda Cheddarwick bangs her walnut-shell hammer. “That lion snores, stomps and rolls on our picnics! We need a bell on him, so we always hear him coming!”',
  '“Hooray! A bell!” cheer the mice, tossing crumbs in the air. Then Elder Grizzelda asks, “So… who will bell the lion?” “Not me!” says Wimsey Quillwhisker, needles clicking. “I’m far too busy knitting tiny socks for snails.”',
  '“Who will bell the lion?” “Not me!” says Osric Snibb, holding his twitchy nose. “Lion fluff makes me sneeze, and one sneeze would wake him right up. Ah… ah… TISHOO!” Three mice blow over like dandelion seeds.',
  '“Who will bell the lion?” asks Elder Grizzelda again. Everyone turns to look at her. “Not me!” she says. “I’m in charge of asking.” All the mice stare very hard at their toes, as if toes were the most fascinating thing in the world.',
  'Then a tiny voice says, “I will. Hic!” It’s Pindrop Squeakby, the smallest mouse in Crumb Hollow, no bigger than an acorn cup. Pindrop gets hiccups whenever she’s frightened, and right now she’s VERY frightened. Hic!',
  '{name} and Pindrop creep up Rumbletop Hill in the moonlight, carrying the little silver bell between them. Who’s that snoring? ROAR-SNORE! The bell shivers. Pindrop’s whiskers shiver. Even the grass shivers. Hic! Hic!',
  'Pindrop climbs up the lion’s long whiskers onto his chin, holding the bell tight. Then, HIC! She bounces right onto the end of his nose. One huge golden eye opens slowly. “WHO,” rumbles Barnabus, “is on my NOSE?”',
  'A big paw comes down and gently pins her tail to the grass. “Please let me go,” squeaks Pindrop. “If you do, one day I’ll help you!” Barnabus laughs a huge rumbly laugh that wobbles the stars. “YOU? Help ME?”',
  'Pindrop wriggles, and her whiskers tickle his chin. “Hee-hee-HOO! Stop that! Lions are NOT ticklish!” He lets her go, just to make the tickling stop, and pretends he was only yawning. {name} smiles. He really, really is ticklish.',
  'The next night, a different noise rolls down the hill. Who’s that roaring? Not a snore. A HELP roar! Barnabus chased a falling star, bounced after it like a kitten, and got tangled in the star-catchers’ enormous net.',
  '“Who will help the lion?” asks Elder Grizzelda. All the mice take a big breath to say “Not me!”… but a tiny voice gets there first. “I will! Hic!” says Pindrop. “I promised him, and a promise is a promise.”',
  '“Me too!” says {name}. Then, one by one: “Me too!” says Wimsey, grabbing her needles. “Me too!” says Osric, holding his nose. “Me too,” sighs Elder Grizzelda, “and I’m bringing my walnut.” Up the hill they all scurry.',
  'Pindrop nibbles the ropes. Wimsey unpicks the knots, just like knitting backwards. Osric sneezes the dandelion fluff out of the way. TISHOO! Nibble, nibble, ping! The net falls open, and Barnabus rolls out onto the soft grass, free.',
  'Barnabus sits very still for a long time. “You did help me,” he says quietly. “I laughed at you, and you came anyway. Even little friends can be a big help.” Then {name} spots the silver bell in the grass and has an idea.',
  '“Why don’t YOU wear the bell?” says {name}. “Then the mice always hear you coming, and you can come to their picnics instead of rolling on them.” Barnabus grumbles. Then he nods. Tinkle-tinkle. Who’s that coming down the hill?',
  'It’s Barnabus, with a bell in his mane and a mane full of sleepy mice. Pindrop gives one last tiny hiccup against his chin. “Hee,” giggles the lion, very softly. Who’s that snoring? Shh. Ting. Goodnight, Rumbletop Hill.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Every night, a big noise rolls down Rumbletop Hill and into Crumb Hollow, where the mice live under the silver roots of the moon-tree. Who’s that snoring? ROAR-SNORE! The little mouse cups rattle on their shelves, and the cheese wobbles on its plate.',
  'It’s Barnabus Bristlebrow, the lion. He has eyebrows like two bushy hedges and a mane full of dandelion fluff that puffs out in little clouds every time he snores. “Lions are NOT ticklish,” he tells everybody, even when absolutely nobody asked.',
  'Tonight {name} is the guest of honour at the big mouse meeting. Elder Grizzelda Cheddarwick bangs her walnut-shell hammer. “That lion snores, stomps and rolls on our picnics without even looking! We need a bell on him, so we always hear him coming!”',
  '“Hooray! A bell!” cheer the mice, tossing crumbs in the air. Then Elder Grizzelda clears her throat. “So… who will bell the lion?” “Not me!” says Wimsey Quillwhisker, needles clicking. “I’m far too busy knitting tiny socks for snails. They have one very long foot.”',
  '“Who will bell the lion?” “Not me!” says Osric Snibb, holding his twitchy pink nose. “Lion fluff makes me sneeze, and one sneeze would wake him right up. Ah… ah… TISHOO!” Three mice blow over like dandelion seeds and land in the cheese.',
  '“Who will bell the lion?” asks Elder Grizzelda again. Everyone turns to look at her. “Not me!” she says. “I’m in charge of asking.” All the mice stare very hard at their toes, as if toes were the most fascinating thing in the whole wide universe.',
  'Then a tiny voice says, “I will. Hic!” It’s Pindrop Squeakby, the smallest mouse in Crumb Hollow, no bigger than an acorn cup. Pindrop gets hiccups whenever she’s frightened, and right now she’s more frightened than she has ever been. Hic!',
  '{name} and Pindrop creep up Rumbletop Hill in the moonlight, carrying the little silver bell between them very carefully, so it can’t ring. Who’s that snoring? ROAR-SNORE! The bell shivers. Pindrop’s whiskers shiver. Even the grass shivers. Hic! Hic!',
  'Pindrop climbs up the lion’s long whiskers like a rope ladder and onto his chin, holding the bell tight. Then, HIC! She bounces right onto the end of his nose. One huge golden eye opens slowly, like a sunrise. “WHO,” rumbles Barnabus, “is on my NOSE?”',
  'A big paw comes down and gently pins her tail to the grass. “Please let me go,” squeaks Pindrop. “If you do, one day I’ll help you!” Barnabus laughs a huge rumbly laugh that makes the stars wobble. “YOU? Help ME? You’re the size of a crumb!”',
  'Pindrop wriggles, and her whiskers tickle his chin. “Hee-hee-HOO! Stop that! Lions are NOT ticklish!” He lets her go, just to make the tickling stop, and pretends he was only yawning. {name} smiles a secret smile. He really, really, REALLY is ticklish.',
  'The next night, a different noise rolls down the hill. Who’s that roaring? Not a snore. A HELP roar! Barnabus chased a falling star, bounced after it like an overexcited kitten, and got tangled in the star-catchers’ enormous net. The more he wriggles, the tighter it gets.',
  '“Who will help the lion?” asks Elder Grizzelda. All the mice take a big breath to say “Not me!”… but a tiny voice gets there first. “I will! Hic!” says Pindrop, already running. “I promised him, and a promise is a promise, even to a lion who laughed.”',
  '“Me too!” says {name}. Then, one by one: “Me too!” says Wimsey, grabbing her needles. “Me too!” says Osric, pinching his nose. “Me too,” sighs Elder Grizzelda, “and I’m bringing my walnut, in case anybody needs a meeting.” Up the hill they all scurry.',
  'Pindrop nibbles through the ropes. Wimsey unpicks the knots, just like knitting backwards. Osric sneezes the dandelion fluff out of everybody’s way. TISHOO! Nibble, nibble, ping! The net falls open, and Barnabus rolls out onto the soft, cool grass, free at last.',
  'Barnabus sits very still for a long time. “You did help me,” he says quietly. “I laughed at you, and you came anyway. Even the littlest friend can be a very big help.” Then {name} spots the silver bell glinting in the grass and has an idea.',
  '“Why don’t YOU wear the bell?” says {name}. “Then the mice always hear you coming, and you can come to their picnics instead of rolling on them.” Barnabus grumbles that bells are for cats. Then he nods. Tinkle-tinkle. Who’s that coming down the hill?',
  'It’s Barnabus, with a bell in his mane and a mane full of sleepy mice. Pindrop gives one last tiny hiccup against his chin. “Hee,” giggles the lion, very softly, “not ticklish.” Who’s that snoring now? Shh. Ting. Goodnight, Rumbletop Hill.',
];

export default {
  id: 'who-will-bell-barnabus-bristlebrow',
  title: 'Who Will Bell Barnabus Bristlebrow?',
  mood: 'bedtime',
  genre: 'fablesKindness',
  voice: 'repeat-predict',
  touches: ['grumpy-heart', 'small-outsmarts-big', 'shout-along'],
  source: {
    tale: 'The Lion And The Mouse + The Mice in Council',
    origin: 'Aesop’s Fables (two fables woven together)',
  },
  blurb:
    'The mice of Crumb Hollow all agree the snoring lion needs a bell. Who will bell him? “Not me!” “Not me!” “Not me!” Only tiny, hiccupy Pindrop says “I will”, and {name} goes too, straight up the hill to the lion who is absolutely NOT ticklish.',
  lesson:
    'Be kind to everyone, because even the littlest friend can be the biggest help, and doing is braver than just saying.',
  artStyle:
    'Soft, glowing night-time gouache with chalky pastel highlights, on a moon meadow where the grass glows faintly silver and the sky is deep plum and navy dotted with drifting stars. Crumb Hollow is a cosy mouse village tucked into the silvery roots of a huge moon-tree: acorn-cup mugs on root shelves, cheese on a bottle-top plate, round doors with leaf curtains. Barnabus Bristlebrow is an enormous, soft-bellied golden lion with two very bushy brown eyebrows like hedges and a big round mane stuffed with white dandelion fluff that puffs out in little clouds when he snores; later he wears a small silver bell tied into his mane with a red knitted ribbon. Pindrop Squeakby is the tiniest grey mouse, the size of an acorn cup, with huge pink ears and tiny hiccup bubbles (“hic!”) drawn above her head when she is scared. Elder Grizzelda Cheddarwick is a plump, white-whiskered mouse in a lilac shawl holding a walnut-shell hammer. Wimsey Quillwhisker is a brown mouse always holding two knitting needles and a half-knitted snail sock. Osric Snibb is a skinny tan mouse with a big twitchy pink nose and dandelion fluff stuck to him. The star-catchers’ net is a big loose net of glowing silver rope strung between two crooked poles. Quiet, warm and funny, getting darker and stiller toward the end.',
  scenes: [
    'Night over the moon meadow: snore lines rolling down Rumbletop Hill into Crumb Hollow under the moon-tree roots; acorn-cup mugs rattling on shelves.',
    'Barnabus the lion asleep on the hilltop, huge hedge eyebrows, dandelion fluff puffing from his mane with every snore.',
    'The mouse meeting in the root hall: Elder Grizzelda banging her walnut-shell hammer, the child sitting cross-legged among the mice.',
    'Mice cheering and tossing crumbs; Wimsey Quillwhisker knitting a tiny sock for a waiting snail.',
    'Osric Snibb sneezing an enormous TISHOO; three mice blown over like dandelion seeds into the cheese.',
    'Elder Grizzelda pointing at herself, “Not me!”; every mouse staring hard at their own toes.',
    'Tiny Pindrop Squeakby stepping forward with a paw up, hiccup bubbles over her head; the child beside her.',
    'The child and Pindrop creeping up the moonlit hill carrying a small silver bell; the grass shivering.',
    'Pindrop bouncing onto the end of the lion’s nose with a HIC; one huge golden eye opening.',
    'A big paw gently pinning Pindrop’s tail; Barnabus laughing so hard the stars wobble.',
    'Barnabus giggling helplessly as Pindrop’s whiskers tickle his chin; the child smiling a secret smile.',
    'Barnabus tangled in the glowing star-catchers’ net, a falling star zipping away overhead.',
    'The mice mid-breath about to say “Not me!” while Pindrop is already running uphill.',
    'A line of mice and the child scurrying up the hill: Wimsey with needles, Osric pinching his nose, Elder Grizzelda with her walnut.',
    'Pindrop nibbling rope, Wimsey unpicking knots, Osric sneezing fluff away; the net falling open.',
    'Barnabus sitting quietly on the grass, looking at little Pindrop; the child spotting the silver bell glinting.',
    'Barnabus grumpily letting the child tie the bell into his mane with a red knitted ribbon; mice peeking.',
    'Barnabus curled up asleep with mice tucked in his mane, the bell still, Pindrop asleep on his chin; deep, quiet night.',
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
      ask: 'What should {name} take up the hill with Pindrop: a little lantern or a crumb of cheese for courage?',
      options: [
        {
          icon: '🏮',
          label: 'A little lantern',
          line: '{name} holds up a little lantern, glowing like a glow-worm.',
        },
        {
          icon: '🧀',
          label: 'A crumb of cheese',
          line: '{name} tucks a crumb of cheese into Pindrop’s paw for courage.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How should {name} calm the tangled lion: hum him a lullaby, or tell him to breathe slowly?',
      options: [
        {
          icon: '🎶',
          label: 'Hum a lullaby',
          line: '{name} hums a soft lullaby, and the lion stops wriggling.',
        },
        {
          icon: '🌬️',
          label: 'Breathe slowly',
          line: '“Breathe slowly,” says {name}, and the lion stops wriggling.',
        },
      ],
    },
  ],
} satisfies StarterStory;
