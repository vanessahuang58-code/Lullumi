import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Case file! {name}!',
  'Holes! Who?',
  'Stripy glove prints.',
  '“Hello, Snufflebert.”',
  'The twins? WRONG!',
  'Acorns!',
  'Shh… roll, roll!',
  'Great-Granny Gruntilda!',
  '“This is Moribel.”',
  '“That takes forever!”',
  'Oaks grow slowly.',
  '{name}: “Who is it for?”',
  '“Grandpa planted that.”',
  'Oh. Thank you.',
  'Everyone helps!',
  'A hundred acorns!',
  'A shoot! Case closed!',
  'Hello, Snufflebert!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is a detective. Clinkerby helps. She’s an armadillo. When she’s scared, she rolls up in a ball!',
  'Bald Hill is hot. It has no trees. Every morning, there’s a new little hole in it. Who does that?',
  'Clue one! There are tiny footprints with stripes in them. Someone wears stripy gloves!',
  'Clue two! There’s a tag in the ground. It says, “Hello, Snufflebert.” Who’s that?',
  'Is it the Zippet twins? They’re two fast rabbits. “It’s not us!” they say. “We don’t have time to dig!”',
  'Clue three! Here are the little cups that acorns sit in. An acorn is a nut. It can grow into a big oak tree!',
  '{name} and Clinkerby hide, and they wait. Crunch! Clinkerby gets scared. She rolls up, and down the hill she goes!',
  'Bump! She rolls into Great-Granny Gruntilda. She’s very old. She has stripy gloves, and a basket of acorns!',
  '“I plant an acorn every morning,” she says. “And I give each one a name. This one is Moribel.”',
  'The Zippet twins laugh. “Trees grow so slowly! You’ll be too old to sit in the shade!”',
  'That’s true. An oak tree grows very slowly. But it can live for hundreds of years!',
  '“Then who is the shade for?” asks {name}. “It’s for the people who come after me,” she says.',
  'Gruntilda points to a big tree. The twins sit under it every day. “My grandpa planted that one,” she says.',
  'The twins are quiet. “We sit in his shade,” they say. “And we never said thank you.”',
  'So now they all help! The twins carry acorns. Clinkerby rolls the dirt flat. {name} writes the tags.',
  'Soon there are a hundred acorns in the ground. They all have names. Two of them are Zoom and Zoom Two!',
  'Look by the first tag! There’s a tiny green plant. Snufflebert is growing! Case closed!',
  'Many years go by. Now there are big trees all over the hill. It’s not hot now! Hello, Snufflebert!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Case file: The Case of the Morning Holes. Detective {name} and Constable Clinkerby, an armadillo who rolls up when scared.',
  'Bald Hill is hot and bare, with no shade. Every morning, a new little hole appears, neatly filled in.',
  'Clue one: tiny prints beside each hole. Clinkerby peers through her magnifying glass. “Knitted stripes! Our culprit wears gloves.”',
  'Clue two: a lollipop stick in the newest bump, with a tag that says, “Hello, Snufflebert.” Who is Snufflebert?',
  '“The Zippet twins!” says Clinkerby. But the jackrabbits only leave scooter tracks. “Holes? We’re too busy being fast.” Wrong guess!',
  'Clue three: acorn cups. Real fact: squirrels bury acorns, forget some, and they grow into oaks. But squirrels don’t write tags.',
  'So, a stakeout. At dawn they hide. Crunch, crunch! Clinkerby gets a fright and rolls all the way downhill.',
  'Bump! Into Great-Granny Gruntilda, a ninety-nine-year-old pangolin in striped gloves, with a basket of acorns. “Have you met Snufflebert?”',
  '“I plant an acorn every morning,” says Gruntilda, “and give each one a name. This is Moribel.” {name} writes it down.',
  'Zoom! The Zippet twins skid up and laugh. “An oak takes forever! You’ll never sit in its shade!”',
  'Real fact: an acorn takes many years to become a big oak. But an oak can live for hundreds of years.',
  '{name} asks the big question: “Then who is the shade for?” Gruntilda smiles. “For whoever comes next.”',
  'She points at the big walnut tree where the twins park every day. “My grandpa planted that one. For me.”',
  'The twins go very quiet. “We’ve been sitting in somebody’s present,” says Scootle, “and we never said thank you.”',
  'So everybody helps. The twins zoom acorns uphill. Clinkerby rolls the soil flat. {name} writes the name tags.',
  'By lunchtime there are a hundred acorns, each with a tag. Hello, Gherkinsby! Hello, Zoom and Zoom Two!',
  'Last clue: beside “Hello, Snufflebert,” a tiny green shoot! Case closed. Gruntilda’s crime? Being kind to people she’ll never meet.',
  'Many years later, Bald Hill is a shady oak wood. A little detective finds an old tag: “Hello, Snufflebert.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'CASE FILE: The Case of the Morning Holes. Detective: {name}. Partner: Constable Clinkerby Wigglesnout, a young armadillo with a huge magnifying glass, who rolls up when frightened.',
  'The scene: Bald Hill, above Dribbleford. It is hot and bare, with no shade at all. Every morning, a new little hole appears, neatly filled in.',
  'Clue number one: tiny prints beside each hole. Not paws. Not claws. Clinkerby peers through her magnifying glass. “Knitted stripes,” she whispers. “Our culprit wears gloves.”',
  'Clue number two: a lollipop stick in the newest bump, with a paper tag. In wobbly writing it says, “Hello, Snufflebert.” {name} writes it down. Who is Snufflebert?',
  '“The Zippet twins!” says Clinkerby. But Scootle and Whizzby, two jackrabbits on scooters, only leave skinny wheel tracks. “Holes?” says Scootle. “We’re far too busy being fast.” WRONG GUESS.',
  'Clue number three: little acorn cups. Real fact: squirrels and jays bury acorns, forget some, and those grow into oak trees. “A squirrel!” says Clinkerby. But squirrels don’t write tags.',
  'So, a stakeout. At dawn the detectives hide and wait. The ringed planet fades. Crunch, crunch! Clinkerby gets a fright and rolls all the way down the hill.',
  'Bump! Right into Great-Granny Gruntilda Scaleworth, a ninety-nine-year-old pangolin in striped gloves and a cherry sunhat, with a basket of acorns. “Good morning,” she says. “Have you met Snufflebert?”',
  '“I plant one acorn every morning,” says Gruntilda, “and every acorn gets a name and a tag. This is Moribel.” {name} writes it all down. The culprit is very polite.',
  'Zoom! Zoom! The Zippet twins skid up on their scooters and laugh. “An oak? That takes forever!” says Whizzby. “You’ll never sit in its shade!” says Scootle.',
  'Real fact: the twins are right about one thing. An acorn takes many years to grow into a shady oak. But an oak can live for hundreds of years.',
  '{name} looks at the bare hill and asks, “Then who is the shade for?” Gruntilda smiles. “For whoever comes next. I won’t sit under it. But someone will.”',
  'Then she points at the huge walnut tree by the scooter track, where the twins park every afternoon. “My grandpa planted that one. He planted it for me.”',
  'The twins go very quiet. “So all this time,” says Scootle slowly, “we’ve been sitting in somebody’s present.” “And we never said thank you,” says Whizzby.',
  'So everybody helps. The twins zoom acorns up the hill in their scooter baskets. Clinkerby rolls along each row, pressing the soil down. {name} writes the name tags.',
  'By lunchtime there are a hundred acorns on Bald Hill, each with a tag. Hello, Gherkinsby. Hello, Sir Crumbs. Hello, Zoom and Zoom Two, the fastest acorns ever.',
  'One last clue: beside “Hello, Snufflebert,” a tiny green shoot is poking up. CASE CLOSED. The culprit: Great-Granny Gruntilda. The crime: being kind to people she’ll never meet.',
  'Many, many years later, Bald Hill is a shady oak wood. A small armadillo detective finds an old, faded tag: “Hello, Snufflebert.” Right beside it, someone is planting an acorn.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'CASE FILE: The Case of the Morning Holes. Detective: {name}. Partner: Constable Clinkerby Wigglesnout, a young armadillo with a magnifying glass bigger than her head, who rolls up when frightened.',
  'The scene: Bald Hill, above Dribbleford village. It is hot and bare, with not one scrap of shade. And every morning, a new little hole appears, neatly filled in.',
  'Clue number one: tiny prints in the dust beside each hole. Not paws. Not claws. Clinkerby peers through her magnifying glass. “Knitted stripes,” she whispers. “Our culprit,” she says gravely, “wears gloves.”',
  'Clue number two: a lollipop stick poking out of the newest bump, with a paper tag tied on. In wobbly writing it says, “Hello, Snufflebert.” {name} writes it in the notebook. Who is Snufflebert?',
  '“The Zippet twins!” says Clinkerby. But Scootle and Whizzby, two jackrabbits who zoom everywhere on scooters, only leave skinny wheel tracks. “Holes?” says Scootle. “We’re far too busy being fast.” WRONG GUESS.',
  'Clue number three: little acorn cups. Real fact: squirrels and jays bury acorns, forget some, and those grow into oak trees. “A forgetful squirrel!” says Clinkerby. But squirrels don’t write name tags.',
  'So, a stakeout. At dawn the two detectives hide and wait. The ringed planet fades. Crunch, crunch, footsteps! Clinkerby gets a fright and rolls all the way down the hill.',
  'Bump! Right into Great-Granny Gruntilda Scaleworth, a ninety-nine-year-old pangolin in striped gloves and a cherry sunhat, carrying a basket of acorns. “Good morning,” she says. “Have you met Snufflebert?”',
  '“I plant one acorn every morning,” says Gruntilda, “and every acorn gets a name and a tag.” She holds one up. “This is Moribel.” {name} writes it all down. The culprit is extremely polite.',
  'Zoom! Zoom! The Zippet twins skid up on their scooters and laugh. “An oak tree? That takes forever!” says Whizzby. “You’ll never sit in its shade!” says Scootle. Gruntilda just smiles.',
  'Real fact: the twins are right about one thing. An acorn takes many, many years to grow into a big, shady oak. But an oak can live for hundreds of years.',
  '{name} looks at the bare hill and asks the most important question: “Then who is the shade for?” Gruntilda smiles. “For whoever comes next. I won’t sit under it. But someone will.”',
  'Then she points down the hill at the huge walnut tree by the scooter track, where the twins park every afternoon. “My grandpa planted that one,” she says. “He planted it for me.”',
  'The twins go very quiet. Scootle looks at Whizzby. “So all this time,” says Scootle slowly, “we’ve been sitting in somebody’s present.” “And we never even said thank you,” says Whizzby.',
  'So everybody helps. The twins zoom acorns up the hill in their scooter baskets, faster than anyone. Clinkerby rolls along each row, pressing the soil down just right. {name} writes the name tags.',
  'By lunchtime there are a hundred acorns on Bald Hill, each with a tag. Hello, Gherkinsby. Hello, Sir Crumbs. Hello, Zoom and Zoom Two, the fastest acorns ever planted. Gruntilda thanks every helper.',
  'And one last clue: beside the very first tag, “Hello, Snufflebert,” a tiny green shoot is poking up. CASE CLOSED. The culprit: Great-Granny Gruntilda. The crime: being kind to people she’ll never meet.',
  'Many, many years later, Bald Hill is a shady oak wood full of picnics. A small armadillo detective finds an old, faded tag: “Hello, Snufflebert.” And right beside it, someone is planting a new acorn.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'CASE FILE: The Case of the Morning Holes. Detective: {name}. Partner: Constable Clinkerby Wigglesnout, an armadillo with a magnifying glass bigger than her head. When Clinkerby gets a fright, she rolls into a ball. She gets a lot of frights.',
  'The scene: Bald Hill, above Dribbleford village. It is hot and bare, with not one tree and not one scrap of shade. And every morning there is a new little hole, neatly filled in, with a bump on top.',
  'Clue number one: tiny prints in the dust beside each hole. Not paws. Not claws. Clinkerby peers through her magnifying glass. “Stripes,” she whispers. “Knitted stripes. Our culprit,” she says gravely, “wears gloves.”',
  'Clue number two: a lollipop stick poking out of the newest bump, with a little paper tag tied on. In wobbly writing it says, “Hello, Snufflebert.” {name} writes it down. Who is Snufflebert? And why is he underground?',
  'Clinkerby snaps her fingers. “The Zippet twins!” Scootle and Whizzby are two young jackrabbits who zoom everywhere on scooters. But their tracks are skinny wheel lines, not gloves. “Holes?” says Scootle. “We’re far too busy being fast.” WRONG GUESS.',
  'Clue number three: little acorn cups. Real fact: an acorn is an oak tree’s seed. Squirrels and jays bury acorns, forget some, and those grow into oaks. “A forgetful squirrel!” says Clinkerby. But squirrels don’t write name tags.',
  'So, a stakeout. At dawn the two detectives hide and wait. The sky turns pink, and the ringed planet fades. Crunch, crunch, footsteps! Clinkerby gets a fright, curls up and rolls all the way down the hill.',
  'Bump! Very gently, into a pair of striped gardening gloves. They belong to Great-Granny Gruntilda Scaleworth, a ninety-nine-year-old pangolin in a sunhat with cherries on it, carrying a basket of acorns. “Good morning,” she says. “Have you met Snufflebert?”',
  'Gruntilda confesses. “I plant one acorn every morning,” she says. Every acorn gets a name and a tag. She holds one up. “This is Moribel.” {name} writes it all down. The culprit is extremely polite.',
  'Zoom! Zoom! The Zippet twins skid up on their scooters and laugh. “An oak tree? That takes forever!” says Whizzby. “You’ll never get to sit in its shade!” says Scootle. Gruntilda just smiles and pats Moribel into the ground.',
  'Real fact: the twins are right about one thing. An acorn takes many, many years to grow into a big, shady oak. But an oak can live for hundreds of years, giving shade the whole time.',
  '{name} looks at the bare hill and asks the most important question: “Then who is the shade for?” Gruntilda takes off her sunhat. “For whoever comes next,” she says. “I won’t sit under it. But someone will.”',
  'Then she points down the hill, at the huge walnut tree by the scooter track, where the twins park every afternoon. “My grandpa planted that one,” she says. “He never sat under it either. He planted it for me.”',
  'The twins go very quiet. Scootle looks at Whizzby. Whizzby looks at the walnut tree. “So all this time,” says Scootle slowly, “we’ve been sitting in somebody’s present.” “And we never even said thank you,” says Whizzby.',
  'So everybody helps. The twins zoom acorns up the hill in their scooter baskets, faster than anyone. Clinkerby rolls along each row, pressing the soil down just right. {name} writes the name tags in the neatest handwriting.',
  'By lunchtime there are a hundred acorns on Bald Hill, each with a tag. Hello, Gherkinsby. Hello, Sir Crumbs. Hello, Zoom and Zoom Two, which the twins insist are the fastest acorns ever planted. Gruntilda thanks every helper twice.',
  'And one last clue. Next to the very first tag, “Hello, Snufflebert,” a tiny green shoot is poking up. CASE CLOSED. The culprit: Great-Granny Gruntilda. The crime: being kind to people she will never even meet.',
  'Many, many years later, Bald Hill is a shady oak wood full of picnics. Under the biggest tree, a small armadillo detective finds an old, faded tag: “Hello, Snufflebert.” And right beside it, someone has just planted a new acorn.',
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
    'Every morning a new hole appears on bare, baking Bald Hill, with a tag that says “Hello, Snufflebert.” Detective {name} and a very jumpy armadillo follow the knitted glove prints to a ninety-nine-year-old pangolin with a basket of acorns, two scooter-mad jackrabbits get a surprise about their favourite tree, and nobody ever finds out who Sir Crumbs is.',
  lesson: 'Kind people plant good things for others, even ones they will never meet.',
  artStyle:
    'Warm crayon and coloured-pencil drawings over soft watercolour washes, on textured cream paper, laid out like a detective’s case file: paper-clipped polaroids, CLUE tags on string, a dotted map of the hill, big rubber stamps (WRONG GUESS, CASE CLOSED) and margin doodles in the child’s pencil. Palette of sun-baked ochre, dusty pink, leaf green and sky blue, with a pale ringed planet in the daytime sky. Bald Hill is a round, bare, sandy-green hill above the little red-roofed village of Dribbleford, with one enormous old walnut tree by a looping scooter track at the bottom. Constable Clinkerby Wigglesnout is a small grey-pink armadillo in a tiny police-style cap, carrying a magnifying glass bigger than her head; when startled she curls into a neat round ball (often shown rolling, with dotted motion lines). Great-Granny Gruntilda Scaleworth is a ninety-nine-year-old bronze pangolin with overlapping scales, round spectacles, red-and-cream striped knitted gardening gloves, and a wide straw sunhat with a bunch of red cherries on the brim, carrying a wicker basket of acorns, each with a little paper tag on string. Scootle and Whizzby Zippet are lanky young jackrabbit twins with enormous ears poking through orange helmets, riding blue scooters with front baskets; Scootle has a lightning-bolt sticker, Whizzby has a star. Acorn tags are on lollipop sticks with wobbly handwriting. Bright, cosy and curious, nothing scary.',
  scenes: [
    'A case file cover stamped THE CASE OF THE MORNING HOLES, with paper-clipped portraits of the child with a notebook and Clinkerby in her cap with her giant magnifying glass.',
    'Bald Hill under a hot sun and a pale ringed planet: bare, shadeless, with a neat row of filled-in holes and small bumps; a dotted map in the corner.',
    'CLUE ONE: Clinkerby peering through her huge magnifying glass at striped knitted glove prints in the dust.',
    'CLUE TWO: a lollipop stick in a bump with a paper tag reading “Hello, Snufflebert”; the child writing in the notebook with a big question mark.',
    'The Zippet twins skidding to a stop on their scooters, ears flapping, looking offended; skinny wheel tracks; a big WRONG GUESS stamp.',
    'CLUE THREE: acorn cups like tiny hats; a little diagram of a squirrel burying acorns and a forgotten one sprouting into an oak.',
    'Dawn stakeout behind a rock, pink sky, the ringed planet fading; Clinkerby curled into a ball rolling down the hill with dotted lines.',
    'Clinkerby bumping gently into Great-Granny Gruntilda’s striped gloves; Gruntilda in her cherry sunhat with a basket of tagged acorns, smiling.',
    'Gruntilda holding up an acorn tagged “Moribel”; the child writing everything down; Clinkerby unrolling, embarrassed.',
    'The Zippet twins laughing on their scooters, pointing at the tiny planted acorn; Gruntilda calmly patting the soil.',
    'A REAL FACT panel: a timeline from acorn to sprout to young tree to huge old oak, with little figures growing up beside it.',
    'The child looking at the bare hill and asking the question; Gruntilda taking off her sunhat, gazing out with a gentle smile.',
    'Gruntilda pointing down at the enormous walnut tree by the scooter track, where two scooters are parked in its cool shade.',
    'The twins sitting quietly on their scooters, ears drooping, looking back at the walnut tree.',
    'Everyone planting: twins zooming acorns uphill in scooter baskets, Clinkerby rolling along a row, the child writing name tags.',
    'A hillside of a hundred tags on lollipop sticks: Gherkinsby, Sir Crumbs, Zoom and Zoom Two; Gruntilda shaking hands with the twins.',
    'A close-up of the first tag, “Hello, Snufflebert,” with a tiny green shoot beside it; a big CASE CLOSED stamp.',
    'Many years later: Bald Hill covered in tall, shady oaks with picnics underneath; a small armadillo detective holding a faded “Hello, Snufflebert” tag while someone plants a new acorn.',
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
      ask: 'Where should {name} and Clinkerby hide for the stakeout: behind a big rock, or under a picnic blanket?',
      options: [
        {
          icon: '🪨',
          label: 'Behind a big rock',
          line: '{name} and Clinkerby crouch behind a big rock and keep very still.',
        },
        {
          icon: '🧺',
          label: 'Under a blanket',
          line: '{name} and Clinkerby hide under a picnic blanket and keep very still.',
        },
      ],
    },
    {
      afterPage: 14,
      ask: 'What should {name} name the next acorn: Fudgekin, or Mr. Bumble?',
      options: [
        {
          icon: '🍬',
          label: 'Fudgekin',
          line: '{name} writes a tag that says “Hello, Fudgekin.” One acorn down!',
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
