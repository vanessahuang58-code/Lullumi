import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Case file! {name}!',
  'Holes! Who?',
  'Stripy glove prints.',
  '“Hello, Norbert.”',
  'The twins? WRONG!',
  'Acorns!',
  'Shh… roll, roll!',
  'Great-Granny Petula!',
  '“This is Mabel.”',
  '“That takes forever!”',
  'Oaks grow slowly.',
  '{name}: “Who is it for?”',
  '“Grandpa planted that.”',
  'Oh. Thank you.',
  'Everyone helps!',
  'A hundred acorns!',
  'A shoot! Case closed!',
  'Hello, Norbert!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Case file! Detective {name} and Tuppence the armadillo are on the case.',
  'Every morning, a new hole appears on hot, bare Bald Hill.',
  'Clue one: tiny prints with stripes. Someone wears gloves!',
  'Clue two: a little tag in the dirt. It says, “Hello, Norbert.”',
  '“The Zippet twins!” says Tuppence. But they only zoom. Wrong guess!',
  'Clue three: acorn cups. Acorns grow into big oak trees!',
  'At dawn, they hide. Crunch! Tuppence rolls into a ball, down the hill!',
  'Bump! Into Great-Granny Petula, a pangolin with a basket of acorns.',
  '“I plant one every morning,” she says. “This is Mabel.”',
  'The twins laugh. “Oak trees take forever! You won’t get any shade!”',
  'It’s true. Oaks grow very slowly. But they live a long, long time.',
  '{name} asks, “Then who is the shade for?” “For whoever comes next.”',
  '“My grandpa planted that tree,” says Petula. The twins’ favourite shady tree!',
  'The twins go quiet. “We never said thank you,” says Flick.',
  'Everyone helps! Zoom go the twins. Roll goes Tuppence. {name} writes tags.',
  'A hundred acorns, all with names. Hello, Zoom and Zoom Two!',
  'Look! Norbert has a tiny green shoot. Case closed!',
  'Years later, the hill is full of shady oak trees. Hello, Norbert!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Case file: The Case of the Morning Holes. Detective {name} and Constable Tuppence, an armadillo who rolls up when scared.',
  'Bald Hill is hot and bare, with no shade. Every morning, a new little hole appears, neatly filled in.',
  'Clue one: tiny prints beside each hole. Tuppence peers through her magnifying glass. “Knitted stripes! Our culprit wears gloves.”',
  'Clue two: a lollipop stick in the newest bump, with a tag that says, “Hello, Norbert.” Who is Norbert?',
  '“The Zippet twins!” says Tuppence. But the jackrabbits only leave scooter tracks. “Holes? We’re too busy being fast.” Wrong guess!',
  'Clue three: acorn cups. Real fact: squirrels bury acorns, forget some, and they grow into oaks. But squirrels don’t write tags.',
  'So, a stakeout. At dawn they hide. Crunch, crunch! Tuppence gets a fright and rolls all the way downhill.',
  'Bump! Into Great-Granny Petula, a ninety-nine-year-old pangolin in striped gloves, with a basket of acorns. “Have you met Norbert?”',
  '“I plant an acorn every morning,” says Petula, “and give each one a name. This is Mabel.” {name} writes it down.',
  'Zoom! The Zippet twins skid up and laugh. “An oak takes forever! You’ll never sit in its shade!”',
  'Real fact: an acorn takes many years to become a big oak. But an oak can live for hundreds of years.',
  '{name} asks the big question: “Then who is the shade for?” Petula smiles. “For whoever comes next.”',
  'She points at the big walnut tree where the twins park every day. “My grandpa planted that one. For me.”',
  'The twins go very quiet. “We’ve been sitting in somebody’s present,” says Dash, “and we never said thank you.”',
  'So everybody helps. The twins zoom acorns uphill. Tuppence rolls the soil flat. {name} writes the name tags.',
  'By lunchtime there are a hundred acorns, each with a tag. Hello, Pickle! Hello, Zoom and Zoom Two!',
  'Last clue: beside “Hello, Norbert,” a tiny green shoot! Case closed. Petula’s crime? Being kind to people she’ll never meet.',
  'Many years later, Bald Hill is a shady oak wood. A little detective finds an old tag: “Hello, Norbert.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'CASE FILE: The Case of the Morning Holes. Detective: {name}. Partner: Constable Tuppence Wigglesnout, a young armadillo with a huge magnifying glass, who rolls up when frightened.',
  'The scene: Bald Hill, above Puddlecombe. It is hot and bare, with no shade at all. Every morning, a new little hole appears, neatly filled in.',
  'Clue number one: tiny prints beside each hole. Not paws. Not claws. Tuppence peers through her magnifying glass. “Knitted stripes,” she whispers. “Our culprit wears gloves.”',
  'Clue number two: a lollipop stick in the newest bump, with a paper tag. In wobbly writing it says, “Hello, Norbert.” {name} writes it down. Who is Norbert?',
  '“The Zippet twins!” says Tuppence. But Dash and Flick, two jackrabbits on scooters, only leave skinny wheel tracks. “Holes?” says Dash. “We’re far too busy being fast.” WRONG GUESS.',
  'Clue number three: little acorn cups. Real fact: squirrels and jays bury acorns, forget some, and those grow into oak trees. “A squirrel!” says Tuppence. But squirrels don’t write tags.',
  'So, a stakeout. At dawn the detectives hide and wait. The ringed planet fades. Crunch, crunch! Tuppence gets a fright and rolls all the way down the hill.',
  'Bump! Right into Great-Granny Petula Scaleworth, a ninety-nine-year-old pangolin in striped gloves and a cherry sunhat, with a basket of acorns. “Good morning,” she says. “Have you met Norbert?”',
  '“I plant one acorn every morning,” says Petula, “and every acorn gets a name and a tag. This is Mabel.” {name} writes it all down. The culprit is very polite.',
  'Zoom! Zoom! The Zippet twins skid up on their scooters and laugh. “An oak? That takes forever!” says Flick. “You’ll never sit in its shade!” says Dash.',
  'Real fact: the twins are right about one thing. An acorn takes many years to grow into a shady oak. But an oak can live for hundreds of years.',
  '{name} looks at the bare hill and asks, “Then who is the shade for?” Petula smiles. “For whoever comes next. I won’t sit under it. But someone will.”',
  'Then she points at the huge walnut tree by the scooter track, where the twins park every afternoon. “My grandpa planted that one. He planted it for me.”',
  'The twins go very quiet. “So all this time,” says Dash slowly, “we’ve been sitting in somebody’s present.” “And we never said thank you,” says Flick.',
  'So everybody helps. The twins zoom acorns up the hill in their scooter baskets. Tuppence rolls along each row, pressing the soil down. {name} writes the name tags.',
  'By lunchtime there are a hundred acorns on Bald Hill, each with a tag. Hello, Pickle. Hello, Sir Crumbs. Hello, Zoom and Zoom Two, the fastest acorns ever.',
  'One last clue: beside “Hello, Norbert,” a tiny green shoot is poking up. CASE CLOSED. The culprit: Great-Granny Petula. The crime: being kind to people she’ll never meet.',
  'Many, many years later, Bald Hill is a shady oak wood. A small armadillo detective finds an old, faded tag: “Hello, Norbert.” Right beside it, someone is planting an acorn.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'CASE FILE: The Case of the Morning Holes. Detective: {name}. Partner: Constable Tuppence Wigglesnout, a young armadillo with a magnifying glass bigger than her head, who rolls up when frightened.',
  'The scene: Bald Hill, above Puddlecombe village. It is hot and bare, with not one scrap of shade. And every morning, a new little hole appears, neatly filled in.',
  'Clue number one: tiny prints in the dust beside each hole. Not paws. Not claws. Tuppence peers through her magnifying glass. “Knitted stripes,” she whispers. “Our culprit,” she says gravely, “wears gloves.”',
  'Clue number two: a lollipop stick poking out of the newest bump, with a paper tag tied on. In wobbly writing it says, “Hello, Norbert.” {name} writes it in the notebook. Who is Norbert?',
  '“The Zippet twins!” says Tuppence. But Dash and Flick, two jackrabbits who zoom everywhere on scooters, only leave skinny wheel tracks. “Holes?” says Dash. “We’re far too busy being fast.” WRONG GUESS.',
  'Clue number three: little acorn cups. Real fact: squirrels and jays bury acorns, forget some, and those grow into oak trees. “A forgetful squirrel!” says Tuppence. But squirrels don’t write name tags.',
  'So, a stakeout. At dawn the two detectives hide and wait. The ringed planet fades. Crunch, crunch, footsteps! Tuppence gets a fright and rolls all the way down the hill.',
  'Bump! Right into Great-Granny Petula Scaleworth, a ninety-nine-year-old pangolin in striped gloves and a cherry sunhat, carrying a basket of acorns. “Good morning,” she says. “Have you met Norbert?”',
  '“I plant one acorn every morning,” says Petula, “and every acorn gets a name and a tag.” She holds one up. “This is Mabel.” {name} writes it all down. The culprit is extremely polite.',
  'Zoom! Zoom! The Zippet twins skid up on their scooters and laugh. “An oak tree? That takes forever!” says Flick. “You’ll never sit in its shade!” says Dash. Petula just smiles.',
  'Real fact: the twins are right about one thing. An acorn takes many, many years to grow into a big, shady oak. But an oak can live for hundreds of years.',
  '{name} looks at the bare hill and asks the most important question: “Then who is the shade for?” Petula smiles. “For whoever comes next. I won’t sit under it. But someone will.”',
  'Then she points down the hill at the huge walnut tree by the scooter track, where the twins park every afternoon. “My grandpa planted that one,” she says. “He planted it for me.”',
  'The twins go very quiet. Dash looks at Flick. “So all this time,” says Dash slowly, “we’ve been sitting in somebody’s present.” “And we never even said thank you,” says Flick.',
  'So everybody helps. The twins zoom acorns up the hill in their scooter baskets, faster than anyone. Tuppence rolls along each row, pressing the soil down just right. {name} writes the name tags.',
  'By lunchtime there are a hundred acorns on Bald Hill, each with a tag. Hello, Pickle. Hello, Sir Crumbs. Hello, Zoom and Zoom Two, the fastest acorns ever planted. Petula thanks every helper.',
  'And one last clue: beside the very first tag, “Hello, Norbert,” a tiny green shoot is poking up. CASE CLOSED. The culprit: Great-Granny Petula. The crime: being kind to people she’ll never meet.',
  'Many, many years later, Bald Hill is a shady oak wood full of picnics. A small armadillo detective finds an old, faded tag: “Hello, Norbert.” And right beside it, someone is planting a new acorn.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'CASE FILE: The Case of the Morning Holes. Detective: {name}. Partner: Constable Tuppence Wigglesnout, an armadillo with a magnifying glass bigger than her head. When Tuppence gets a fright, she rolls into a ball. She gets a lot of frights.',
  'The scene: Bald Hill, above Puddlecombe village. It is hot and bare, with not one tree and not one scrap of shade. And every morning there is a new little hole, neatly filled in, with a bump on top.',
  'Clue number one: tiny prints in the dust beside each hole. Not paws. Not claws. Tuppence peers through her magnifying glass. “Stripes,” she whispers. “Knitted stripes. Our culprit,” she says gravely, “wears gloves.”',
  'Clue number two: a lollipop stick poking out of the newest bump, with a little paper tag tied on. In wobbly writing it says, “Hello, Norbert.” {name} writes it down. Who is Norbert? And why is he underground?',
  'Tuppence snaps her fingers. “The Zippet twins!” Dash and Flick are two young jackrabbits who zoom everywhere on scooters. But their tracks are skinny wheel lines, not gloves. “Holes?” says Dash. “We’re far too busy being fast.” WRONG GUESS.',
  'Clue number three: little acorn cups. Real fact: an acorn is an oak tree’s seed. Squirrels and jays bury acorns, forget some, and those grow into oaks. “A forgetful squirrel!” says Tuppence. But squirrels don’t write name tags.',
  'So, a stakeout. At dawn the two detectives hide and wait. The sky turns pink, and the ringed planet fades. Crunch, crunch, footsteps! Tuppence gets a fright, curls up and rolls all the way down the hill.',
  'Bump! Very gently, into a pair of striped gardening gloves. They belong to Great-Granny Petula Scaleworth, a ninety-nine-year-old pangolin in a sunhat with cherries on it, carrying a basket of acorns. “Good morning,” she says. “Have you met Norbert?”',
  'Petula confesses. “I plant one acorn every morning,” she says. Every acorn gets a name and a tag. She holds one up. “This is Mabel.” {name} writes it all down. The culprit is extremely polite.',
  'Zoom! Zoom! The Zippet twins skid up on their scooters and laugh. “An oak tree? That takes forever!” says Flick. “You’ll never get to sit in its shade!” says Dash. Petula just smiles and pats Mabel into the ground.',
  'Real fact: the twins are right about one thing. An acorn takes many, many years to grow into a big, shady oak. But an oak can live for hundreds of years, giving shade the whole time.',
  '{name} looks at the bare hill and asks the most important question: “Then who is the shade for?” Petula takes off her sunhat. “For whoever comes next,” she says. “I won’t sit under it. But someone will.”',
  'Then she points down the hill, at the huge walnut tree by the scooter track, where the twins park every afternoon. “My grandpa planted that one,” she says. “He never sat under it either. He planted it for me.”',
  'The twins go very quiet. Dash looks at Flick. Flick looks at the walnut tree. “So all this time,” says Dash slowly, “we’ve been sitting in somebody’s present.” “And we never even said thank you,” says Flick.',
  'So everybody helps. The twins zoom acorns up the hill in their scooter baskets, faster than anyone. Tuppence rolls along each row, pressing the soil down just right. {name} writes the name tags in the neatest handwriting.',
  'By lunchtime there are a hundred acorns on Bald Hill, each with a tag. Hello, Pickle. Hello, Sir Crumbs. Hello, Zoom and Zoom Two, which the twins insist are the fastest acorns ever planted. Petula thanks every helper twice.',
  'And one last clue. Next to the very first tag, “Hello, Norbert,” a tiny green shoot is poking up. CASE CLOSED. The culprit: Great-Granny Petula. The crime: being kind to people she will never even meet.',
  'Many, many years later, Bald Hill is a shady oak wood full of picnics. Under the biggest tree, a small armadillo detective finds an old, faded tag: “Hello, Norbert.” And right beside it, someone has just planted a new acorn.',
];

export default {
  id: 'the-case-of-the-morning-holes',
  title: 'The Case of the Morning Holes',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'case-file',
  touches: ['animal-detectives', 'kind-heroes'],
  source: { tale: 'The Old Man Planting Trees', origin: 'Abstemius, Aesopic tradition' },
  blurb:
    'Every morning a new hole appears on bare, baking Bald Hill, with a tag that says “Hello, Norbert.” Detective {name} and a very jumpy armadillo follow the knitted glove prints to a ninety-nine-year-old pangolin with a basket of acorns, two scooter-mad jackrabbits get a surprise about their favourite tree, and nobody ever finds out who Sir Crumbs is.',
  lesson: 'Kind people plant good things for others, even ones they will never meet.',
  artStyle:
    'Warm crayon and coloured-pencil drawings over soft watercolour washes, on textured cream paper, laid out like a detective’s case file: paper-clipped polaroids, CLUE tags on string, a dotted map of the hill, big rubber stamps (WRONG GUESS, CASE CLOSED) and margin doodles in the child’s pencil. Palette of sun-baked ochre, dusty pink, leaf green and sky blue, with a pale ringed planet in the daytime sky. Bald Hill is a round, bare, sandy-green hill above the little red-roofed village of Puddlecombe, with one enormous old walnut tree by a looping scooter track at the bottom. Constable Tuppence Wigglesnout is a small grey-pink armadillo in a tiny police-style cap, carrying a magnifying glass bigger than her head; when startled she curls into a neat round ball (often shown rolling, with dotted motion lines). Great-Granny Petula Scaleworth is a ninety-nine-year-old bronze pangolin with overlapping scales, round spectacles, red-and-cream striped knitted gardening gloves, and a wide straw sunhat with a bunch of red cherries on the brim, carrying a wicker basket of acorns, each with a little paper tag on string. Dash and Flick Zippet are lanky young jackrabbit twins with enormous ears poking through orange helmets, riding blue scooters with front baskets; Dash has a lightning-bolt sticker, Flick has a star. Acorn tags are on lollipop sticks with wobbly handwriting. Bright, cosy and curious, nothing scary.',
  scenes: [
    'A case file cover stamped THE CASE OF THE MORNING HOLES, with paper-clipped portraits of the child with a notebook and Tuppence in her cap with her giant magnifying glass.',
    'Bald Hill under a hot sun and a pale ringed planet: bare, shadeless, with a neat row of filled-in holes and small bumps; a dotted map in the corner.',
    'CLUE ONE: Tuppence peering through her huge magnifying glass at striped knitted glove prints in the dust.',
    'CLUE TWO: a lollipop stick in a bump with a paper tag reading “Hello, Norbert”; the child writing in the notebook with a big question mark.',
    'The Zippet twins skidding to a stop on their scooters, ears flapping, looking offended; skinny wheel tracks; a big WRONG GUESS stamp.',
    'CLUE THREE: acorn cups like tiny hats; a little diagram of a squirrel burying acorns and a forgotten one sprouting into an oak.',
    'Dawn stakeout behind a rock, pink sky, the ringed planet fading; Tuppence curled into a ball rolling down the hill with dotted lines.',
    'Tuppence bumping gently into Great-Granny Petula’s striped gloves; Petula in her cherry sunhat with a basket of tagged acorns, smiling.',
    'Petula holding up an acorn tagged “Mabel”; the child writing everything down; Tuppence unrolling, embarrassed.',
    'The Zippet twins laughing on their scooters, pointing at the tiny planted acorn; Petula calmly patting the soil.',
    'A REAL FACT panel: a timeline from acorn to sprout to young tree to huge old oak, with little figures growing up beside it.',
    'The child looking at the bare hill and asking the question; Petula taking off her sunhat, gazing out with a gentle smile.',
    'Petula pointing down at the enormous walnut tree by the scooter track, where two scooters are parked in its cool shade.',
    'The twins sitting quietly on their scooters, ears drooping, looking back at the walnut tree.',
    'Everyone planting: twins zooming acorns uphill in scooter baskets, Tuppence rolling along a row, the child writing name tags.',
    'A hillside of a hundred tags on lollipop sticks: Pickle, Sir Crumbs, Zoom and Zoom Two; Petula shaking hands with the twins.',
    'A close-up of the first tag, “Hello, Norbert,” with a tiny green shoot beside it; a big CASE CLOSED stamp.',
    'Many years later: Bald Hill covered in tall, shady oaks with picnics underneath; a small armadillo detective holding a faded “Hello, Norbert” tag while someone plants a new acorn.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'Where should {name} and Tuppence hide for the stakeout: behind a big rock, or under a picnic blanket?',
      options: [
        {
          icon: '🪨',
          label: 'Behind a big rock',
          line: '{name} and Tuppence crouch behind a big rock and keep very still.',
        },
        {
          icon: '🧺',
          label: 'Under a blanket',
          line: '{name} and Tuppence hide under a picnic blanket and keep very still.',
        },
      ],
    },
    {
      afterPage: 14,
      ask: 'What should {name} name the next acorn: Toffee, or Mr. Bumble?',
      options: [
        {
          icon: '🍬',
          label: 'Toffee',
          line: '{name} writes a tag that says “Hello, Toffee.” One acorn down!',
        },
        {
          icon: '🐝',
          label: 'Mr. Bumble',
          line: '{name} writes a tag that says “Hello, Mr. Bumble.” One acorn down!',
        },
      ],
    },
  ],
} satisfies StarterStory;
