import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Baa! Hi, {name}!',
  'Bored. Bored. Zibble.',
  'Hee hee. A trick!',
  '“WOLF! WOLF!”',
  'Fibble-fobble! Joking!',
  '“WOLF!” Fibble-fobble!',
  '“Flumph!” Grr.',
  'A real wolf! A-WOOL-choo!',
  '“WOLF! A real one!”',
  'Nobody comes.',
  'Oh no. Sniff.',
  'Fluff! Look, {name}!',
  'Brush, brush. Knit!',
  '“I’m cold.”',
  'Fluff for you!',
  '“Sorry. It’s true!”',
  'True shouts only.',
  '“LUNCH!” Yum!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Zebedee takes care of the sheep, up on a hill. He has to watch them all day. {name} comes to help.',
  'But Zebedee is so bored! There’s just grass and sheep, and more grass and sheep. Zibble-zabble!',
  '“I know a funny trick,” he says. “I’ll say there’s a wolf!” {name} doesn’t think it’s funny.',
  '“WOLF! WOLF!” he shouts. Everyone in the village runs up the hill to help him. Puff, puff, puff!',
  'But there’s no wolf. Zebedee laughs. “Fibble-fobble, I was only joking!” “Flumph!” they say. They go home. They’re mad.',
  'He does it again the next day. “WOLF! WOLF!” Up they run again. “Fibble-fobble, only joking!”',
  '“Flumph!” says the baker. “You tricked us two times. Next time, we won’t come!”',
  'The next day, a wolf comes out of the woods. He’s a REAL wolf! He’s cold, and he sneezes. A-WOOL-choo!',
  'The sheep walk away with the wolf! “WOLF!” shouts Zebedee. “There’s a wolf! A REAL one!”',
  'They hear him in the village. But they just laugh. “He’s joking again!” So nobody comes. Not one.',
  'Zebedee sits down. He’s so sad. “I tricked them too many times,” he says. “Now they don’t believe me.”',
  '{name} sees some fluffy wool on a bush. And there’s more on the next one! It makes a trail! “The sheep went this way!”',
  'There they are, in the woods! The wolf isn’t hurting them. He’s brushing them! Brush, brush. Then he knits with the wool.',
  '“I’m always so cold,” says the wolf. “I just want to make a jumper. But nobody ever listens to a wolf.”',
  '“Nobody listens to me now either,” says Zebedee. He and {name} help the wolf. Soon he has a warm jumper!',
  'They all go down to the village. “I tricked you before,” says Zebedee. “I’m sorry. But this time, it’s true.”',
  'They see the wolf in his jumper. “So it IS true!” says the baker. “Keep telling the truth, and we’ll believe you.”',
  'Now Zebedee just shouts true things. “LUNCH!” he shouts. And everyone comes running!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Zibberty Hill, where the grass grows blue, Zebedee Wobblesock counts sheep: “One, two, zibbly-three, floo!” {name} has come to help.',
  'Zebedee is bored, so bored, so bored. Grass and sheep and grass and sheep. Zibble-zabble, flibber-flab, it’s enough to make you weep!',
  'Then he grins a wiggly grin. “I know a trick, a funny one!” {name} is not so sure it will be fun.',
  '“WOLF! WOLF!” Up the hill come the village folk, with a ladle, a bathtub and a trombone. Puff, puff, puff!',
  'Zebedee laughs. “Fibble-fobble, wibble-wobble, only joking, ha!” The village folk stomp back down. “Flumph!”',
  'Next day: “WOLF! WOLF!” Up they run again, Grandpa Nobbins in one slipper. “Fibble-fobble, wibble-wobble, only joking, ha!”',
  'Baker Dumplingham shakes her ladle. “Flumph! You fooled us once, you fooled us twice. We won’t come up a third time!”',
  'Next day, out of Wiggleberry Wood comes a real wolf: scruffy, shivery, with a blue nose and knitting needles in his fur. “A-WOOL-choo!”',
  'He leads the sheep away, trip-trop, trip-trop, along a trail of yarn. “WOLF!” shouts Zebedee. “A REAL ONE!”',
  'Down in the village, the folk just laugh. “Fibble-fobble, not again!” They stir their soup. Nobody comes. Not one.',
  'Zebedee shouts until his voice goes squeaky. Then he sits down. “I fibbed so much that nobody believes me now, even when it’s true.”',
  'But {name} spots something: little tufts of sheep fluff, caught on the brambles, all leading into the wood.',
  'At the end of the trail sits the wolf. The sheep are in a row, and he is brushing them gently. Brush, brush. Knit, knit!',
  '“I’m Snorvald,” sniffs the wolf. “I’m always cold. I only wanted fluff for a jumper. But nobody ever listens to a wolf.”',
  '“I know that feeling,” says Zebedee. Then {name} and Zebedee help brush. The sheep love it. Soon Snorvald has a cosy jumper.',
  'They all trot down to the village. Zebedee takes a big breath. “I fibbed before. I’m sorry. This time it’s true.”',
  'The folk see the sheep, and the wolf in his jumper. “Hmm,” says Baker Dumplingham. “Keep telling the truth, and we’ll keep believing you.”',
  'Now Zebedee shouts true things only. One day he shouts, “LUNCH!” And everyone comes running, with a ladle, a bathtub and a trombone.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Zibberty Hill, where the grass grows blue and the clouds go plip, Zebedee Wobblesock minds the Flumpity Flock. He counts them: “One, two, zibbly-three, floo, a dozen and a woo!” {name} has come to help.',
  'Zebedee is bored, so bored, so bored. Grass and sheep and grass and sheep, and sheep who are eating grass. Zibble-zabble, flibber-flab, it’s enough to make you weep!',
  'Then Zebedee grins a wiggly grin. His odd socks wiggle too. “I know a trick, a funny one! A trick to make the village run!” {name} is not so sure it will be fun.',
  '“WOLF! WOLF!” Up the hill come the village folk, gasping and galloping, with a ladle, a bathtub, a trombone and a teapot. Puff, puff, puff!',
  'Zebedee rolls on the grass. “Fibble-fobble, wibble-wobble, only joking, ha!” The village folk stand very still. Then they stomp back down the hill. “Flumph!”',
  'The next day, Zebedee is bored again. “WOLF! WOLF!” Up they run again, Grandpa Nobbins in just one slipper. “Fibble-fobble, wibble-wobble, only joking, ha!”',
  'Baker Dumplingham shakes her ladle at him. “Flumph and double flumph! You fooled us once, you fooled us twice. We will NOT come up a third time!”',
  'The very next day, out of Wiggleberry Wood comes a real wolf. He is scruffy and shivery, with a blue nose and knitting needles poking out of his fur. “A-WOOL-choo!”',
  'He leads the sheep away, trip-trop, trip-trop, along a wiggly trail of yarn. Zebedee jumps up. “WOLF! WOLF! A REAL ONE! Truly, truly, ruly!”',
  'Down in the village, the folk just laugh. “Fibble-fobble, not again!” They stir their soup. They polish their trombone. Nobody comes. Not one.',
  'Zebedee shouts until his voice goes squeaky. Then he sits down in the blue grass. “I fibbed so much,” he says, “that nobody believes me now, even when it’s true.”',
  'But {name} notices something. Little tufts of sheep fluff are caught on the brambles, one, then another, then another, all leading into Wiggleberry Wood.',
  'At the end of the fluffy trail sits the wolf, on a stump. The sheep are in a neat row, and he is brushing them, very gently. Brush, brush. Knit, knit!',
  '“I’m Snorvald,” sniffs the wolf. “I’m always, always cold. I only wanted some fluff for a jumper. I didn’t ask, because nobody ever listens to a wolf.”',
  '“I know that feeling,” says Zebedee quietly. Then {name} and Zebedee grab brushes and help. The sheep love it. Soon Snorvald is wearing a cosy jumper.',
  'They all trot down to the village: boy, wolf, {name} and twelve shiny sheep. Zebedee takes a big breath. “I fibbed before. I’m sorry. This time it’s true.”',
  'The folk look at the sheep. They look at the wolf in his jumper. “Hmm,” says Baker Dumplingham. “Keep telling the truth, and we’ll start believing you again.”',
  'Now Zebedee shouts true things only. One fine day he shouts, “LUNCH!” And everyone comes running, with a ladle, a bathtub, a trombone and a teapot. Yum!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Zibberty Hill, where the grass grows blue and the clouds go plip, Zebedee Wobblesock minds the Flumpity Flock. He counts them all: “One, two, zibbly-three, floo, a dozen and a woo!” {name} has come up the hill to help.',
  'Zebedee is bored, so bored, so bored. Grass and sheep and grass and sheep, and sheep who are eating grass. Zibble-zabble, flibber-flab, it’s enough to make a boy weep!',
  'Then Zebedee grins a wiggly grin, and his odd socks wiggle too, one stripy and one spotty. “I know a trick, a funny one! A trick to make the village run!” {name} is not so sure it will be fun.',
  '“WOLF! WOLF!” Up the hill come the village folk, gasping and galloping, with a ladle, a bathtub, a trombone and a teapot, all ready to help. Puff, puff, puff!',
  'Zebedee rolls on the grass, kicking his odd socks. “Fibble-fobble, wibble-wobble, only joking, ha!” The village folk stand very still. Then they stomp back down the hill. “Flumph!”',
  'The next day, Zebedee is bored all over again. “WOLF! WOLF!” Up they run again, Grandpa Nobbins in just one slipper and a towel. “Fibble-fobble, wibble-wobble, only joking, ha!”',
  'Baker Dumplingham shakes her ladle at him. “Flumph and double flumph! You fooled us once, you fooled us twice, and that was not one bit nice. We will NOT come up a third time!”',
  'The very next day, out of Wiggleberry Wood comes a real wolf. He is scruffy and shivery, with a bright blue nose and knitting needles poking out of his fur. “A-WOOL-choo!”',
  'He leads the sheep away, trip-trop, trip-trop, along a wiggly trail of yarn. Zebedee jumps up so fast his socks fall down. “WOLF! WOLF! A REAL ONE! Truly, truly, ruly!”',
  'Down in the village, the folk just laugh. “Fibble-fobble, not again!” They stir their soup. They polish their trombone. They fill the bathtub with bubbles. Nobody comes. Not one.',
  'Zebedee shouts until his voice goes squeaky. Then he sits down in the blue grass. “I fibbed so much,” he says, “that nobody believes me now, even when it’s really, truly true.”',
  'But {name} notices something. Little tufts of sheep fluff are caught on the brambles, one, then another, then another, like a fluffy dotted line, all leading into Wiggleberry Wood.',
  'At the end of the fluffy trail sits the wolf, on a mossy stump. The sheep are in a neat row, and he is brushing them, very gently, and knitting the fluff. Brush, brush. Knit, knit!',
  '“I’m Snorvald,” sniffs the wolf. “I’m always, always cold, even in summer. I only wanted some fluff for a jumper. I didn’t ask, because nobody ever listens to a wolf.”',
  '“I know exactly how that feels,” says Zebedee quietly. Then {name} and Zebedee grab brushes and help. The sheep love it and baa for more. Soon Snorvald is wearing a cosy, lumpy jumper.',
  'They all trot down to the village: boy, wolf, {name} and twelve shiny sheep. Zebedee takes a big breath. “I fibbed before, and I’m sorry. This time, every word is true.”',
  'The folk look at the sheep. They look at the wolf in his jumper. “Hmm,” says Baker Dumplingham. “Keep telling the truth, Zebedee, and bit by bit, we’ll start believing you again.”',
  'Now Zebedee shouts true things only. One fine day he shouts, “LUNCH!” And everyone comes running, with a ladle, a bathtub, a trombone and a teapot, and Snorvald brings the scones. Yum!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Zibberty Hill, where the grass grows blue and the little clouds go plip, Zebedee Wobblesock minds the Flumpity Flock. He counts them all, his own way: “One, two, zibbly-three, floo, a dozen and a woo!” {name} has come up the hill to help.',
  'Zebedee is bored, so bored, so bored. Grass and sheep and grass and sheep, and sheep who are eating the grass, and grass that is waiting for sheep. Zibble-zabble, flibber-flab, it’s enough to make a shepherd weep!',
  'Then Zebedee grins a wiggly grin, and his odd socks wiggle too, one stripy and one spotty. “I know a trick, a funny one! A trick to make the whole village run!” {name} is not at all sure it will be fun.',
  '“WOLF! WOLF!” Up the hill come the village folk, gasping and galloping and wheezing, with a ladle, a bathtub, a trombone and a teapot, all ready to help as fast as they can. Puff, puff, puff!',
  'Zebedee rolls on the grass, kicking his odd socks at the sky. “Fibble-fobble, wibble-wobble, only joking, ha!” The village folk stand very, very still. Then they stomp back down the hill. “Flumph!”',
  'The next day, Zebedee is bored all over again. “WOLF! WOLF!” Up they run again, Grandpa Nobbins in just one slipper and a bath towel. “Fibble-fobble, wibble-wobble, only joking, ha!”',
  'Baker Dumplingham shakes her ladle at him. “Flumph and double flumph! You fooled us once, you fooled us twice, and that was not one teeny bit nice. We will NOT come up this hill a third time!”',
  'The very next day, out of Wiggleberry Wood comes a real wolf. He is scruffy and shivery, with a bright blue nose, droopy ears and knitting needles poking out of his fur like a hedgehog. “A-WOOL-choo!”',
  'He leads the sheep away, trip-trop, trip-trop, along a wiggly trail of yarn. Zebedee jumps up so fast that both his socks fall down. “WOLF! WOLF! A REAL ONE THIS TIME! Truly, truly, ruly!”',
  'Down in the village, the folk just laugh. “Fibble-fobble, not again!” They stir their soup. They polish their trombone. They fill the bathtub with bubbles and climb in. Nobody comes. Not one.',
  'Zebedee shouts until his voice goes squeaky and small. Then he sits down in the blue grass. “I fibbed so much,” he says, “that nobody believes me now, even when it’s really, truly, ruly true.”',
  'But {name} notices something. Little tufts of sheep fluff are caught on the brambles, one, then another, then another, like a fluffy dotted line on a map, all leading into Wiggleberry Wood.',
  'At the end of the fluffy trail sits the wolf, on a mossy stump. The sheep are standing in a neat row, and he is brushing them, very gently, then knitting the fluff as fast as his needles can click. Brush, brush. Knit, knit!',
  '“I’m Snorvald,” sniffs the wolf. “I’m always, always cold, even in the middle of summer. I only wanted some fluff for a jumper. I didn’t ask, because nobody ever listens to a wolf.”',
  '“I know exactly how that feels,” says Zebedee quietly. Then {name} and Zebedee grab brushes and help. The sheep love being brushed and baa for more. Soon Snorvald is wearing a cosy, lumpy, slightly wonky jumper.',
  'They all trot down to the village together: boy, wolf, {name} and twelve shiny, fluffed-up sheep. Zebedee takes the biggest breath of his life. “I fibbed before, and I’m sorry. This time, every word is true.”',
  'The folk look at the sheep. They look at the wolf in his wonky jumper. “Hmm,” says Baker Dumplingham. “A fibber isn’t believed, even when telling the truth. So keep telling the truth, Zebedee, and bit by bit, we’ll believe you again.”',
  'Now Zebedee shouts true things only. One fine day he shouts, “LUNCH!” And everyone comes running, with a ladle, a bathtub, a trombone and a teapot, and Snorvald brings a plate of warm scones. Yum!',
];

export default {
  id: 'zebedee-wobblesock-shouts-wolf',
  title: 'Zebedee Wobblesock Shouts WOLF! (Fibble-Fobble)',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'nonsense-bounce',
  touches: ['shout-along', 'grumpy-heart'],
  source: { tale: 'The Shepherd’s Boy and the Wolf', origin: 'Aesop’s Fables (Townsend no. 55)' },
  blurb:
    'Zebedee Wobblesock is so bored minding sheep that he shouts “WOLF!” for fun, and the whole village gallops up the hill with a ladle, a bathtub and a trombone. Twice. Then a real, very shivery wolf turns up, and only {name} is listening.',
  lesson: 'If you fib, people stop believing you, even when you tell the truth.',
  artStyle:
    'Loose, bouncy ink line and bright risograph-style colour, slightly off-register, with wobbly hand-lettered sound words and invented words that bounce across the page. Palette: blue-violet grass, tangerine, bubblegum pink, mint and sunshine yellow, on cream paper. Zibberty Hill is a round blue-grass hill with curly little clouds, a village of tall thin wonky houses at the bottom, and Wiggleberry Wood of lollipop-shaped trees with purple berries. Zebedee Wobblesock is a skinny boy with a bouncy mop of ginger curls, a shepherd’s crook twice as tall as him, green dungarees with patches, and odd socks, one red-and-white stripy and one yellow with blue spots, that slide down when he jumps. The Flumpity Flock are twelve round cream sheep like clouds with legs. Baker Dumplingham is a round, rosy-cheeked baker in a flour-dusted apron, always carrying a big wooden ladle; Grandpa Nobbins is a tiny bald old man with one slipper; the other village folk carry a bathtub, a trombone and a teapot. Snorvald Scruffleknit is a tall, thin, scruffy grey wolf with droopy ears, a bright blue cold nose, a basket of yarn, and knitting needles poking out of his fur; later he wears a lumpy cream jumper. Bouncy, silly and kind.',
  scenes: [
    'Zibberty Hill with blue grass; Zebedee counting twelve cloud-like sheep on his fingers; the child arriving.',
    'Zebedee lying upside down on a rock, bored, surrounded by sheep eating grass.',
    'Zebedee grinning a wiggly grin, odd socks wiggling; the child looking doubtful.',
    'The village folk galloping uphill with a ladle, a bathtub, a trombone and a teapot.',
    'Zebedee rolling on the grass laughing; the village folk stomping downhill with a big “Flumph!”',
    'The second run: Grandpa Nobbins in one slipper and a towel; Zebedee laughing again.',
    'Baker Dumplingham shaking her ladle at Zebedee, very cross.',
    'A shivery scruffy wolf with a blue nose and knitting needles coming out of the lollipop trees, sneezing.',
    'The wolf leading the sheep along a trail of yarn; Zebedee jumping up shouting, socks falling down.',
    'The village below: folk stirring soup, polishing the trombone, sitting in a bubble bath, ignoring the shouts.',
    'Zebedee sitting sadly in the blue grass; the child beside him.',
    'Close-up: tufts of sheep fluff on brambles making a dotted line into the wood; the child pointing.',
    'A clearing: the wolf on a mossy stump gently brushing a row of happy sheep and knitting the fluff.',
    'Snorvald sniffling, explaining he is cold; Zebedee listening.',
    'Zebedee and the child brushing sheep; Snorvald pulling on a lumpy cream jumper.',
    'Everyone trotting down to the village; Zebedee taking a big breath in front of the folk.',
    'The village folk looking from the shiny sheep to the wolf in his jumper; Baker Dumplingham lowering her ladle.',
    'A big outdoor lunch: everyone running up with ladle, bathtub, trombone and teapot; Snorvald carrying scones.',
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
      ask: 'Zebedee has a trick in mind. What should {name} say?',
      options: [
        {
          icon: '🙅',
          label: 'Better not!',
          line: '“Better not!” says {name}. But Zebedee is already shouting.',
        },
        {
          icon: '🤔',
          label: 'Is that kind?',
          line: '“Is that kind?” asks {name}. But Zebedee is already shouting.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How should {name} follow the fluffy trail: tiptoe quietly, or hop from tuft to tuft?',
      options: [
        {
          icon: '🦶',
          label: 'Tiptoe quietly',
          line: '{name} and Zebedee tiptoe along the trail.',
        },
        {
          icon: '🐇',
          label: 'Hop tuft to tuft',
          line: '{name} and Zebedee hop from tuft to tuft.',
        },
      ],
    },
  ],
} satisfies StarterStory;
