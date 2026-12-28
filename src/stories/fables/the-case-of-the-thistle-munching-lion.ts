import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Case file! {name}!',
  '“A lion!” Puff!',
  'Puff, puff! Hic!',
  'Clue one: fluff.',
  'Clue two: munch!',
  'A big round thing!',
  'Wrong guess! Hic!',
  'Rrrr… a lion?',
  'Push! BRAAAP!',
  'HEE-HAW!',
  '{name}: “Hooves!”',
  'A tiny donkey!',
  '“I wanted big.”',
  '“We like you small!”',
  '“Just me.”',
  'Crumble time!',
  'Yum! No hic.',
  'Case closed!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Delvina are detectives. Delvina is a mole. She can’t see well, so she feels things with her nose.',
  '“We saw a lion!” yell the baby frogs. Uncle Bulgerton is a big frog. “Was it this big?” he asks.',
  '“It was bigger!” So he puffs up with air. Puff, puff! Now he’s as round as a ball. Hic!',
  'Clue one! Here’s some yellow fluff. Delvina feels it. “It’s not soft, like fur,” she says.',
  'Clue two! Something ate the thistles. They’re prickly plants. But lions don’t eat plants!',
  'Something big and round is stuck in the tall grass. Delvina feels it. “It’s the lion!” she says.',
  'No, it’s Uncle Bulgerton! He puffed up so big that he got stuck. “I wanted to be as big as a lion.”',
  'Then a lion looks out of the grass. “Rrrr…” Oh no! The baby frogs hide!',
  'But the lion is nice. It gives Uncle a push, to help him. BRAAAP! Out comes all the air!',
  'Now Uncle is free! The lion is so happy that it yells, “HEE-HAW!” Lions don’t say that!',
  '{name} looks at its feet. “It has hooves! And look at those long ears! It’s a donkey!”',
  'The donkey takes off his lion costume. He’s so small! His name is Tiberius.',
  '“I wanted to be big and scary,” he says. “Me too,” says Uncle. “That’s why I puffed up.”',
  'The baby frogs hug Uncle. “We like you the way you are!” they say.',
  '“I want you to like me too,” says Tiberius. “Not a costume. Just me.” And they do!',
  'Tiberius loves thistles. And Delvina has a recipe for thistle crumble! So they all bake it.',
  'Everyone eats some. Tiberius sings, “Hee-haw!” And Uncle doesn’t have hiccups now.',
  'Case closed! You can be big, or you can be small. Just be you!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Case file! Detective Delvina Starnose, a mole with a pink star nose, and Detective {name} are on the case.',
  '“A LION!” cry three froglets. “With a huge mane!” Uncle Bulgerton Croakley puffs himself up. “Was it this big?”',
  '“Bigger!” Puff, puff! Uncle grows rounder and rounder. Hic! Real fact: some frogs puff up with air to look big.',
  'Clue one: golden fluff on the reeds. Delvina feels it with her star nose. “Scratchy. Like a doormat.”',
  'Clue two: thistles, nibbled. Munch, munch. But lions only eat meat. They never munch thistles!',
  'Something big and round is stuck in the reeds. Delvina feels it. “It’s the lion! Case solved!”',
  'It’s Uncle Bulgerton, puffed up like a beach ball, stuck tight. “I wanted to be as big as the lion.” Hic! Wrong guess.',
  'Then a golden mane pokes out of the reeds. “Rrrrr,” it says, a bit wobbly. The froglets dive under a lily pad.',
  'But the lion sees Uncle stuck. It tiptoes over and gives him a gentle push. BRAAAP! Out comes all the air.',
  'Uncle is free! The lion is so relieved, it forgets itself. “HEE-HAW!” Everyone freezes.',
  '{name} looks down at the mud. “Hoofprints! And long ears poking out! That’s not a lion. That’s a donkey!”',
  'Off comes the costume. Inside is Tiberius Bramblebray, a miniature donkey no bigger than a sheepdog.',
  '“Everyone pats my head,” says Tiberius. “I wanted to be big and scary.” Uncle sighs. “Me too. Hic.”',
  'The froglets hug Uncle. “We like you frog-sized!” “Puffing up is very uncomfortable,” Uncle admits.',
  '“They weren’t scared of me,” says Tiberius. “Just a costume. I’d rather be liked as me.”',
  'Delvina flips her notebook. It’s her granny’s recipe book! Between the clues is a recipe for thistle crumble.',
  'Everyone eats thistle crumble. Tiberius brays, loud and happy. Uncle is exactly frog-sized, and his hiccups stop.',
  'Case closed! You don’t have to be bigger or scarier. The real you is plenty.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Case file! Detective Delvina Starnose is a mole with a pink star on her nose. Delvina’s partner is Detective {name}. Today’s case: a lion has been seen in Puddlemere Marsh!',
  '“A LION!” cry three froglets, Wimpet, Lilypip and Little Splodge. “With a huge mane!” Their Uncle Bulgerton Croakley, the proudest frog in the marsh, puffs himself up. “Was it this big?”',
  '“Bigger!” Puff, puff! Uncle grows rounder and rounder. “This big?” “Much bigger!” Hic! Real fact: some frogs and toads gulp air and puff up to look bigger when they’re scared.',
  'Clue one: golden fluff caught on the reeds. Delvina can hardly see, so she feels it with the twenty-two tiny feelers on her nose. “Scratchy,” she says. “Like a doormat.”',
  'Clue two: a row of thistles, nibbled right down. Munch, munch. {name} writes it down. Real fact: lions eat meat. They would never munch a thistle. Very suspicious.',
  'Something big, round and green is stuck in the reeds. Delvina feels it with her star nose. “Smooth. Huge. Breathing. It’s the lion! Case solved!”',
  'It’s Uncle Bulgerton, puffed up like a beach ball, wedged between the reeds. “I wanted to be as big as the lion,” he wheezes, “to scare it away.” Hic! WRONG GUESS.',
  'Then a golden mane pokes out of the bullrushes. “Rrrrr,” it says, in a slightly wobbly way. The froglets dive under a lily pad. Delvina shakes the wrong reed. “Freeze, lion!”',
  'But the lion sees Uncle stuck. It tiptoes over and gives his round tummy a gentle push. BRAAAP! Out comes all the air, the biggest burp in Puddlemere history.',
  'Uncle bounces free, frog-sized again. The lion is so relieved that it forgets itself completely and shouts, “HEE-HAW!” The whole marsh freezes. Even the dragonflies stop.',
  '{name} looks down at the mud. “Clue three! These aren’t paw prints. They’re hoofprints! And look, long ears poking through the mane. That’s not a lion. That’s a donkey!”',
  'Off comes the costume, which washed off a float at the Two-Sun Fair. Inside is Tiberius Bramblebray, a miniature donkey no bigger than a sheepdog, chewing a thistle nervously.',
  '“Everyone calls me Little Tiberius and pats my head,” he mumbles. “I wanted to be big and scary, just once.” Uncle Bulgerton sighs. “I know that feeling. Hic.”',
  'The froglets cuddle their uncle. “We like you frog-sized!” Uncle smiles. “Being puffed up is very uncomfortable,” he admits. “And I couldn’t see my own feet.”',
  '“Nobody was scared of me,” says Tiberius slowly. “They were scared of a costume. That’s not the same as anyone liking me.” {name} nods. “We like the real you.”',
  'Delvina flips through her notebook. Oh! It’s her granny’s recipe book. Between “Clue two: thistles” and “Clue three: hooves” is a recipe for Granny’s thistle crumble.',
  'So everyone shares thistle crumble on the bank. Tiberius brays a big happy HEE-HAW to call everyone to eat. Uncle is exactly frog-sized, and at last his hiccups stop.',
  'Delvina stamps the book: CASE CLOSED. Facts learned: frogs puff up, lions don’t eat thistles, and you don’t have to be bigger or scarier. The real you is plenty.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Case file! Detective Delvina Starnose is a velvety mole with a pink star on the end of her nose. Delvina’s partner is Detective {name}. Today’s case: a lion has been spotted in Puddlemere Marsh!',
  '“A LION!” cry three froglets, Wimpet, Lilypip and Little Splodge. “With a huge, shaggy mane!” Their Uncle Bulgerton Croakley, the proudest frog in the whole marsh, puffs himself up. “Was it as big as this?”',
  '“Bigger!” Puff, puff! Uncle grows rounder and rounder. “This big?” “Much bigger!” Hic! Real fact: some frogs and toads gulp in air and puff themselves up to look bigger when they feel scared.',
  'Clue one: golden fluff caught on the reeds. Delvina can hardly see, so she feels it with the twenty-two tiny pink feelers on her nose. “Scratchy,” she says. “Like a doormat. Write that down.”',
  'Clue two: a whole row of thistles, nibbled right down to the stalks. Munch, munch. {name} writes it down. Real fact: lions eat meat. A lion would never munch a thistle. Very suspicious indeed.',
  'Something big, round and green is stuck in the reeds. Delvina reaches out with her star nose. “Smooth. Enormous. Breathing,” she whispers. “It’s the lion! Case solved!”',
  'It’s Uncle Bulgerton, puffed up like a beach ball and wedged between the reeds. “I wanted to be as big as the lion,” he wheezes, “to scare it away from the froglets.” Hic! WRONG GUESS.',
  'Then a golden mane pokes out of the bullrushes. “Rrrrr,” it says, in a slightly wobbly way. The froglets dive under a lily pad. Delvina grabs the wrong reed. “Freeze, lion! You’re surrounded!”',
  'But the lion sees Uncle stuck. It tiptoes over and gives his round tummy a gentle push. BRAAAP! Out comes all the air at once, the biggest burp in the history of Puddlemere Marsh.',
  'Uncle bounces free, frog-sized again. The lion is so relieved that it forgets itself completely and shouts, “HEE-HAW!” The whole marsh freezes. Even the dragonflies stop in mid-air.',
  '{name} looks down at the mud. “Clue three! These aren’t paw prints. They’re hoofprints! And look, long ears poking through holes in the mane. That’s not a lion at all. That’s a donkey!”',
  'Off comes the costume, which washed off a parade float at the Two-Sun Fair. Inside is Tiberius Bramblebray, a miniature donkey no bigger than a sheepdog, nervously chewing a thistle.',
  '“Everyone calls me Little Tiberius and pats me on the head,” he mumbles. “I wanted to be big and scary, just once.” Uncle Bulgerton sighs. “I know exactly that feeling. Hic.”',
  'The froglets cuddle their uncle. “We like you frog-sized!” Uncle smiles a wide frog smile. “Being puffed up is very uncomfortable,” he admits. “And I couldn’t even see my own feet.”',
  '“Nobody was scared of me,” says Tiberius slowly. “They were scared of a costume. That’s not the same as anyone liking me.” {name} gives Tiberius a pat on the fuzzy neck. “We like the real you.”',
  'Delvina flips through her notebook. Oh dear! It’s her granny’s recipe book. Between “Clue two: thistles” and “Clue three: hooves” is a recipe for Granny Starnose’s famous thistle crumble.',
  'So everyone shares thistle crumble on the sunny bank. Tiberius brays a big happy HEE-HAW to call everyone to eat. Uncle is exactly frog-sized, and at long last his hiccups stop.',
  'Delvina stamps the book: CASE CLOSED. Facts learned: frogs can puff up, lions don’t eat thistles, and you never have to be bigger or scarier than you are. The real you is plenty.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Case file! Detective Delvina Starnose is a velvety black mole with a pink star on the end of her nose. Delvina’s partner is Detective {name}. Today’s case is a big one: a lion has been spotted in Puddlemere Marsh!',
  '“A LION!” cry three froglets, Wimpet, Lilypip and Little Splodge. “With a huge, shaggy mane!” Their Uncle Bulgerton Croakley, the proudest frog in the whole marsh, takes a deep breath and puffs himself up. “Was it as big as this?”',
  '“Bigger!” Puff, puff! Uncle grows rounder and rounder. “This big?” “Much, much bigger!” Hic! Real fact: some frogs and toads gulp in air and puff themselves up to look bigger when they feel scared.',
  'Clue one: golden fluff caught on the reeds. Delvina can hardly see at all, so she feels it with the twenty-two tiny pink feelers on her nose, quick as a blink. “Scratchy,” she says. “Like a doormat. Write that down.”',
  'Clue two: a whole row of thistles, nibbled right down to the stalks. Munch, munch. {name} writes it down. Real fact: lions eat meat. A lion would never, ever munch a prickly thistle. Very suspicious indeed.',
  'Something big, round and green is stuck in the reeds. Delvina reaches out with her star nose. “Smooth. Enormous. Breathing,” she whispers dramatically. “It’s the lion! Case solved! Somebody fetch my stamp!”',
  'It’s Uncle Bulgerton, puffed up like a beach ball and wedged tight between the reeds. “I wanted to be as big as the lion,” he wheezes, “to scare it away from the froglets.” Hic! A large rubber stamp: WRONG GUESS.',
  'Then a golden mane pokes out of the bullrushes. “Rrrrr,” it says, in a slightly wobbly way. The froglets dive under a lily pad. Delvina grabs the wrong reed and holds it firmly. “Freeze, lion! You’re surrounded!”',
  'But the lion sees Uncle stuck and wheezing. It tiptoes over and gives his round tummy a gentle push. BRAAAP! Out comes all the air at once, the biggest burp in the long history of Puddlemere Marsh.',
  'Uncle bounces free, frog-sized again. The lion is so relieved that it forgets itself completely and shouts, “HEE-HAW!” The whole marsh freezes. Even the dragonflies stop in mid-air and stare.',
  '{name} looks down at the mud. “Clue three! These aren’t soft paw prints. They’re round, hard hoofprints! And look, two long ears poking through holes in the mane. That’s not a lion at all. That’s a donkey!”',
  'Off comes the costume, which had washed off a parade float at the Two-Sun Fair. Inside is Tiberius Bramblebray, a miniature donkey no bigger than a sheepdog, nervously chewing a thistle, which explains clue two.',
  '“Everyone calls me Little Tiberius and pats me on the head like a puppy,” he mumbles. “I wanted to be big and scary, just once.” Uncle Bulgerton sighs a long, leaky sigh. “I know exactly that feeling. Hic.”',
  'The froglets cuddle their uncle. “We like you frog-sized!” Uncle smiles a wide, wobbly frog smile. “Being puffed up is very uncomfortable,” he admits. “And I couldn’t even see my own feet.”',
  '“Nobody was really scared of me,” says Tiberius slowly. “They were scared of a costume. That isn’t the same as anyone liking me.” {name} gives Tiberius a pat on the fuzzy neck. “We like the real you. Even the hee-haw.”',
  'Delvina flips through her notebook, nose first. Oh dear! It’s her granny’s recipe book. Right between “Clue two: thistles” and “Clue three: hooves” is a recipe for Granny Starnose’s famous thistle crumble.',
  'So everyone shares thistle crumble on the sunny bank under two suns. Tiberius brays a big, happy HEE-HAW to call everyone to eat. Uncle is exactly frog-sized, and at long last his hiccups stop.',
  'Delvina stamps the recipe book: CASE CLOSED. Facts learned: frogs can puff up, lions don’t eat thistles, and you never have to be bigger or scarier than you really are. The real you is plenty.',
];

export default {
  id: 'the-case-of-the-thistle-munching-lion',
  title: 'The Case of the Thistle-Munching Lion',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'case-file',
  touches: ['animal-detectives', 'ask-why', 'grumpy-heart'],
  source: {
    tale: "The Ass in the Lion's Skin + The Ox and the Frog",
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'A lion is loose in Puddlemere Marsh, and it eats thistles. Detective {name} and a star-nosed mole who keeps her case notes in her granny’s recipe book follow the clues past a frog who is puffing himself up to lion size, a burp for the history books, and one very loud HEE-HAW.',
  lesson: 'You don’t have to be bigger or scarier than you are; the real you is plenty.',
  artStyle:
    'Wet-on-wet watercolour with crisp brown ink outlines and pencil notes in the margins, arranged like pages of an old spattered recipe book used as a detective’s case file: recipe cards, clue tags tied with string, REAL FACT boxes, red rubber stamps (WRONG GUESS, CASE CLOSED) and the odd flour thumbprint. Palette of reed green, mud brown, marigold yellow and duck-egg blue, with two small suns in the sky over Puddlemere Marsh, a sunny wetland of bullrushes, lily pads, thistle patches and a muddy bank. Detective Delvina Starnose is a small, plump, velvety black mole with tiny eyes she can barely see with, enormous pink digging paws, and a pink star of twenty-two little feelers on her nose; she wears a mustard trench coat and carries a fat, flour-dusted recipe book with a ribbon bookmark. Uncle Bulgerton Croakley is a large olive-green bullfrog with a bright yellow throat and a tiny red bow tie; when he puffs up he turns perfectly round like a beach ball, bow tie stretched. Wimpet, Lilypip and Little Splodge are tiny froglets: Wimpet spotty, Lilypip stripy, Splodge with one blotch on her head. The lion costume is a faded parade costume: a big orange-yellow woolly mane like a doormat, a floppy tail with a tuft, and two holes where long grey donkey ears poke through. Tiberius Bramblebray is a miniature grey donkey no bigger than a sheepdog, with a cream nose, huge ears, a fuzzy fringe and usually a thistle in his mouth. Funny and sunny, never scary: the “lion” always looks more wobbly than fierce.',
  scenes: [
    'A recipe-book case file cover with a CASE FILE stamp and clue string; the child with a pencil and Delvina in her mustard trench coat, star nose wiggling.',
    'Three froglets pointing wildly; Uncle Bulgerton with his bow tie, starting to puff up, chest out.',
    'Uncle much rounder, bow tie stretched, a big “Hic!”; a REAL FACT box showing a toad puffing itself up.',
    'CLUE ONE tag on golden fluff caught on a reed; Delvina’s star nose touching it; a little doormat doodle in the margin.',
    'CLUE TWO: a row of nibbled thistle stalks; a REAL FACT box with a lion and a crossed-out thistle; the child writing.',
    'A huge round green shape between the reeds; Delvina pressing her star nose to it, very sure of herself.',
    'Uncle Bulgerton as a beach-ball frog wedged in the reeds, embarrassed; a red WRONG GUESS stamp across the corner.',
    'A droopy woolly mane poking out of the bullrushes, two long grey ears showing through holes; froglets diving under a lily pad; Delvina gripping a reed.',
    'The “lion” gently pushing Uncle’s round tummy; a giant BRAAAP cloud of air; reeds bending.',
    'Uncle bouncing free; the “lion” with head back shouting HEE-HAW; dragonflies frozen mid-air; everyone staring.',
    'Close-up of round hoofprints in the mud beside a sketch of a lion paw print with four toes; the child pointing at the long ears.',
    'The costume pulled off: tiny Tiberius standing in a heap of woolly mane, a thistle in his mouth, ears flat with embarrassment.',
    'Tiberius and Uncle Bulgerton side by side on the bank, both small and sheepish.',
    'The froglets cuddling Uncle, who is properly frog-sized again, looking down happily at his own feet.',
    'Tiberius with the empty costume at his hooves; the child patting his fuzzy neck.',
    'The recipe book open: handwritten clues squeezed between recipes, and a big recipe card for Granny Starnose’s Thistle Crumble with a flour thumbprint.',
    'A bankside picnic under two suns: everyone eating crumble, Tiberius braying happily as a dinner bell, Uncle sitting frog-sized with no hiccups.',
    'The recipe book stamped CASE CLOSED, with a REAL FACTS box listing what they learned, and a crumble crumb on the page.',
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
      ask: 'How should {name} and Delvina follow the trail: tiptoe through the reeds, or float across on a lily pad?',
      options: [
        {
          icon: '🌾',
          label: 'Tiptoe through reeds',
          line: '{name} and Delvina tiptoe through the reeds. Shh.',
        },
        {
          icon: '🪷',
          label: 'Float on a lily pad',
          line: '{name} and Delvina float quietly across on a lily pad.',
        },
      ],
    },
    {
      afterPage: 16,
      ask: 'What should {name} put on top of the thistle crumble: a pile of berries, or a big dollop of cream?',
      options: [
        {
          icon: '🫐',
          label: 'A pile of berries',
          line: '{name} piles juicy berries on top of the crumble.',
        },
        {
          icon: '🍦',
          label: 'A dollop of cream',
          line: '{name} plops a big dollop of cream on the crumble.',
        },
      ],
    },
  ],
} satisfies StarterStory;
