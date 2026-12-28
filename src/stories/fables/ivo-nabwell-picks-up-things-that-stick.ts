import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! Weeds!',
  'Prickle, prickle, pick-a-pea!',
  '“Not me!” Plop!',
  'Sprinkle! Tiny Ivo!',
  'March, march, ants.',
  'Prickle, prickle, pick-a-pea!',
  'Big pile. Uh-oh.',
  '“Why, Ivo?” asks {name}.',
  '“It’s me. Change!”',
  'Sorry! Here!',
  'Plant. Drip. Sprout!',
  'Sprinkle! Hedgehog again!',
  'Roll back. Knock!',
  'Not for me!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Ivo’s a hedgehog. “Hi, {name}! Hello!” He has a farm, but he never plants, so there’s nothing to grow!',
  'He rolls on his neighbors’ food. It sticks to his prickles, you see! “Prickle, prickle, pick-a-pea! It stuck to me, so it’s for me!”',
  '“Who took our food?” they say. “Not me!” Plop, plop, plop! Peas, a raisin and cake crumbs! They roll till they stop.',
  'A kind silver hare has some magic to sprinkle. Ivo shrinks! Now he’s an ant, in a twinkle!',
  'Now Ivo lives with the ants. They work all day. They carry little seeds back home. They like it that way.',
  'But Ivo takes their seeds! He sings, one, two, three, “Prickle, prickle, pick-a-pea! It stuck to me, so it’s for me!”',
  'But ants have no prickles, so nothing sticks at all! He just took it. His pile gets tall.',
  '“Nothing sticks to you now,” says {name}. “That’s true. So why do you take things?” Ivo wishes he knew.',
  '“It’s not my prickles,” says Ivo. “It’s me. I have to stop. That’s how it must be.”',
  'He gives it all back. “I’m sorry!” sings he. “Prickle, prickle, pick-a-pea! It’s yours, it’s not for me!”',
  'Then he plants his own seed. He waters it each day. Up comes a little bean! “Hooray!”',
  'The hare comes back. “You changed! It’s true!” Sprinkle! He’s a hedgehog again, with his prickles too.',
  'Now when things stick, he knows what to do. Knock, knock! “I think this belongs to you!”',
  'Listen, {name}! He sings, happy as can be, “Prickle, prickle, pick-a-pea! It stuck to me, but it’s not for me!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Ivo Nabwell, hedgehog farmer, prickly head to toe, had a field of only weeds. Hello, {name}! He never planted a row!',
  'He rolled through his neighbours’ rows. Veggies stuck on tight. “Prickle, prickle, pick-a-pea! It stuck to me, so it’s for me!”',
  'The rabbits lost their carrots, the goat her cabbage crops. “Not me!” said Ivo. Out fell seven peas. Plop, plop!',
  'Then down a moonbeam came Old Moonrake, kind and silver hare. “Try being an ant!” Sprinkle! Ivo shrank right there.',
  'Now Ivo was an ant, in his daisy hat so small. He marched with busy ants who carried crumbs for all.',
  'But Ivo took their seed, and he sang it, one, two, three: “Prickle, prickle, pick-a-pea! It stuck to me, so it’s for me!”',
  'But ants have no prickles, so nothing sticks at all! His pile grew tall and taller. Their piles grew small.',
  '{name} saw the tiny ant and asked, “Ivo, nothing sticks to you. So why are you still taking things?” Ivo whispered, “Ooh.”',
  '“It never was the prickles. It’s me,” Ivo said. “A new shape didn’t change me. I must change instead.”',
  'He gave back every crumb and said sorry, one, two, three. “Prickle, prickle, pick-a-pea! It’s yours, it’s not for me!”',
  'He planted his own seed and watered it each day, till a curly bean sprout grew. Ivo shouted, “Hooray!”',
  'Old Moonrake came and smiled. “You changed yourself, it’s true.” Sprinkle! Back he grew, a hedgehog, hat and daisy too.',
  'Now when things stick on Ivo, he rolls them back, polite. And his own bean poles wobble in the light.',
  'Listen, {name}! He sings it, with an ant upon his hat: “Prickle, prickle, pick-a-pea! It stuck to me, but it’s not for me!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hello, {name}! In Beanrow lived Ivo Nabwell, hedgehog farmer, prickly head to toe, in a daisy hat. His field was full of weeds, for he never planted seeds.',
  'Each morning Ivo rolled through his neighbours’ rows, and veggies stuck on every spike. “Prickle, prickle, pick-a-pea! It stuck to me, so it’s for me!”',
  'The rabbits lost their carrots, and the goat her cabbage crops. “Not me!” said Ivo with a shrug. Out rolled seven peas. Plop, plop!',
  'Then down a moonbeam came Old Moonrake, kind and silver hare. “Ants work hard,” she said. “Try being one!” Sprinkle! Ivo shrank right there.',
  'Now Ivo was an ant, six legs, one tuft, a daisy hat. He marched with the busy ants, pitter-pat, pitter-pat, carrying crumbs home to eat.',
  'But when the ants weren’t looking, Ivo took their sesame seed. “Prickle, prickle, pick-a-pea! It stuck to me, so it’s for me!”',
  'But ants don’t have one prickle. Nothing sticks to ants at all! Ivo’s pile grew tall, and the other piles grew small. “Who took our raisin?” cried the ants.',
  '{name} knelt to see the tiny ant beside a crumb pile as tall as a plant. “Ivo, nothing sticks to ants. So why do you still take things?”',
  '“It never was the prickles,” Ivo said, and hung his head. “Big or small, I’m still the same old me. A new shape didn’t change me. I must change instead.”',
  'So back he marched with every crumb, to every single ant, and said sorry forty times. “Prickle, prickle, pick-a-pea! It’s yours, you see. It’s not for me!”',
  'Then Ivo planted his own seed and watered it with dewdrops, drip by drip. A curly bean sprout grew! Ivo danced on all six feet.',
  'Old Moonrake came at harvest and smiled. “You changed yourself, it’s true.” Sprinkle! Up he grew, a hedgehog, hat and daisy too.',
  'Now when a carrot sticks on Ivo, he rolls it back, polite, and knocks. And in his field, his own bean poles wobble in the light.',
  'Listen, and you’ll hear a hedgehog with an ant on his hat. Sing along, {name}! “Prickle, prickle, pick-a-pea! It stuck to me, but it’s not for me!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Beanrow, where the bean poles wobble in a row, lived Ivo Nabwell, hedgehog farmer, prickly head to toe, in a daisy hat. His field had only weeds, for Ivo never planted seeds.',
  'Each morning, Ivo rolled through all his neighbours’ rows, and veggies stuck on every spike, from nose to tail to toes. “Prickle, prickle, pick-a-pea! It stuck to me, so it’s for me!”',
  'The rabbits lost their carrots, and the moles their turnip tops. The goat lost all her cabbages. “Not me!” said Ivo with a shrug. Out rolled seven peas and a bug.',
  'Then down a moonbeam came Old Moonrake, kind and silver hare, who waters all the stars with care. “Ants work hard,” she said. “Try being one!” Sprinkle! Ivo shrank right there.',
  'Now Ivo was an ant, with six thin legs and one brown tuft, and his daisy hat, all small and scuffed. He marched with busy ants beneath the wheat, carrying crumbs for all to eat.',
  'But when the other ants weren’t looking, Ivo found their pile, took their sesame seed, and strolled off with a smile. “Prickle, prickle, pick-a-pea! It stuck to me, so it’s for me!”',
  'But ants don’t have one prickle. Nothing sticks to ants at all! He took a raisin and a cake crumb, till his pile was tall and theirs was very small.',
  '{name} knelt down on the picnic rug to see the tiny ant. “Ivo, nothing sticks to ants, you know. So why are you still taking things?” Ivo whispered, “Oh.”',
  '“It never was the prickles,” Ivo said, and hung his head. “Big or small, I’m the same inside. A new shape didn’t change me. It’s me who must decide.”',
  'So back he marched with every crumb, to every single ant, and said “I’m sorry” forty times, a lot for one small ant. “Prickle, prickle, pick-a-pea! It’s yours, you see. It’s not for me!”',
  'Then Ivo dug a tiny hole and planted his own seed, and dripped a dewdrop in. It grew a bean sprout, green and curly, and Ivo was the proudest ant you’ve seen.',
  'Old Moonrake came at harvest time and saw the bean sprout grow. “You changed yourself,” she smiled, “the only way, you know.” Sprinkle, sprinkle! Up he grew, a hedgehog, hat and daisy too.',
  'Now when a carrot sticks on Ivo, he rolls it back, polite, and knocks. He calls it his Bring-It-Back Roll. And his own bean poles wobble in the light.',
  'So if you’re passing Beanrow, you’ll hear a hedgehog with an ant on his hat. Sing along, {name}! “Prickle, prickle, pick-a-pea! It stuck to me, but it’s not for me!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In Beanrow, where the bean poles wobble in a row, lived Ivo Nabwell, hedgehog farmer, prickly head to toe. His straw hat had a daisy, but his field had only weeds, for Ivo never bothered planting seeds.',
  'Instead, each morning, Ivo rolled through all his neighbours’ rows, and radishes and beans stuck on, from nose to tail to toes. Then home he bounced and sang: “Prickle, prickle, pick-a-pea! It stuck to me, so it’s for me!”',
  'The rabbits lost their carrots, and the moles their turnip tops. The goat lost all her cabbages, the hens their lettuce crops. “Not me!” said Ivo with a shrug. Out rolled seven peas, a plum and one surprised green bug.',
  'Then down a moonbeam came Old Moonrake, kind and silver hare, who waters all the stars with gentle, careful care. “Ants work hard,” she said. “Let’s see if that rubs off on you.” Sprinkle! Ivo shrank. It’s true!',
  'Now Ivo was an ant, with six thin legs and one brown tuft, and still his daisy hat, now very small and scuffed. He marched with busy ants beneath the wheat, each carrying a crumb home for everyone to eat.',
  'But when the other ants weren’t looking, Ivo found their pile, and picked their sesame seed right up, and strolled off with a smile. “Prickle, prickle, pick-a-pea! It stuck to me, so it’s for me!”',
  'But ants don’t have one prickle. Nothing sticks to ants at all! He took a raisin, then a cake crumb, till his pile was tall and theirs was small. “Who took our raisin?” called the ants, from wall to wall.',
  '{name} knelt down on the picnic rug to see the tiny ant, beside a pile of crumbs as tall as any plant. “Ivo, nothing sticks to ants, you know. So why are you still taking things?” Ivo whispered, “Oh.”',
  '“It never was the prickles,” Ivo said, and hung his head. “Taking’s quicker than growing, so I took instead. Big or small, I’m the same inside. A new shape didn’t change me. It’s me who must decide.”',
  'So back he marched with every crumb, to every single ant, and said “I’m sorry” forty times, which is a lot for one small ant. “Prickle, prickle, pick-a-pea! It’s yours, you see. It’s not for me!”',
  'Then Ivo dug a hole the size of a pin, and planted a seed, and dripped a dewdrop in. It grew a bean sprout, green and curly as could be, and Ivo was the proudest ant you’ll ever see.',
  'Old Moonrake came at harvest time and saw the bean sprout grow. “You changed yourself,” she smiled, “the only way, you know.” Sprinkle, sprinkle, up he grew, a hedgehog, prickles, hat and daisy too.',
  'Now when Ivo rolls through Beanrow and a carrot sticks on tight, he rolls it back and knocks, extremely polite. He calls it his Bring-It-Back Roll, and in his field, his own beans wobble in a row.',
  'So if you’re passing Beanrow, listen out, and you’ll hear a hedgehog with an ant on his hat, singing loud and clear. Sing along, {name}! “Prickle, prickle, pick-a-pea! It stuck to me, but it’s not for me!”',
];

export default {
  id: 'ivo-nabwell-picks-up-things-that-stick',
  title: 'Ivo Nabwell Picks Up Things That Stick',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'grumpy-heart', 'tiny-world'],
  source: { tale: 'The Ant Who Was Once a Farmer', origin: 'Aesopic tradition' },
  blurb:
    'Things just stick to Ivo the hedgehog: carrots, cabbages, seven peas and a very surprised bug. So Old Moonrake shrinks him into an ant, where nothing sticks at all. Shout along with {name}: Prickle, prickle, pick-a-pea!',
  lesson:
    'A new shape won’t change your habits. Only you can choose to stop taking what isn’t yours.',
  artStyle:
    'Warm crayon and colored-pencil drawings on cream paper, with chunky textures and little hand-lettered sound words, like a well-loved farm scrapbook. Palette: radish pink, carrot orange, bean green, wheat gold and soft moonlit lilac for the night pages. Ivo Nabwell is a round brown hedgehog farmer with a cheeky grin and a battered straw hat with one white daisy in the band; whatever he has rolled through is always stuck on his prickles (peas, radishes, a plum, one tiny green bug). As an ant he is small and shiny brown with one brown spiky tuft on his head and the same daisy hat, scaled down. Old Moonrake is a tall, gentle silver hare with long drooping ears, a starry shawl and a long-spouted silver watering can that sprinkles glitter-drops of light. Beanrow is a village of crooked wooden bean poles, little burrows and veggie rows; the ants live under swaying wheat.',
  scenes: [
    'Beanrow village with wobbly bean poles; Ivo the hedgehog in his daisy straw hat, his own field full of weeds.',
    'Ivo rolling through neighbours’ veggie rows like a ball, radishes and beans stuck all over his prickles.',
    'Rabbits, moles, a goat and hens at Ivo’s door; Ivo shrugging as seven peas, a plum and a surprised green bug roll off him.',
    'Night: Old Moonrake the silver hare stepping down a moonbeam, sprinkling her watering can over Ivo.',
    'Ivo as a tiny ant with a brown tuft and a little daisy hat, marching in a line of ants beneath tall wheat.',
    'Ivo sneaking a sesame seed from another ant’s neat pile, grinning.',
    'Ivo’s crumb pile towering, the other ants’ piles tiny; ants searching for their raisin.',
    'The child on a picnic blanket kneeling close to the grass, peering at tiny Ivo beside his crumb tower.',
    'Tiny Ivo with his head hanging, thinking, a thought bubble of his old self rolling through gardens.',
    'Ivo carrying crumbs back to each ant, bowing and saying sorry; ants smiling.',
    'Ivo the ant watering a seed with a dewdrop; a curly bean sprout uncurling above him.',
    'Old Moonrake sprinkling again; Ivo growing back into a hedgehog, daisy hat and all.',
    'Ivo rolling a stuck carrot back to the rabbits’ door and knocking politely; his own bean poles full of beans.',
    'Ivo singing in his bean field with a little ant sitting on his straw hat; the child singing along.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'What should tiny Ivo be called by the ants, {name}: Ant Number Nine or Daisy Hat?',
      options: [
        {
          icon: '9️⃣',
          label: 'Ant Number Nine',
          line: '“Welcome, Ant Number Nine!” say the ants.',
        },
        {
          icon: '🌼',
          label: 'Daisy Hat',
          line: '“Welcome, Daisy Hat!” say the ants.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should Ivo give back first, {name}: the raisin or the cake crumb?',
      options: [
        {
          icon: '🍇',
          label: 'The raisin',
          line: 'First, Ivo gives back the raisin.',
        },
        {
          icon: '🍰',
          label: 'The cake crumb',
          line: 'First, Ivo gives back the cake crumb.',
        },
      ],
    },
  ],
} satisfies StarterStory;
