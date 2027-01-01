import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Forty-two stripes!',
  'SPLOOSH! Soggy jungle!',
  'Zap! Zonk! Who?',
  'I’m the BIGGEST!',
  'SPLOOOOSH! Down, down!',
  'Big splash. Big someone.',
  'Towel, {name}! Achoo!',
  'Peek for me?',
  'Leaf first. SPLOOSH!',
  'Seeds! A garden!',
  'Big elephant! Wow!',
  'Oh dear! Sorry!',
  'Melons, bumpety-bump!',
  'Look, then roar.',
  'Ting-a-ling! Dance, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} meets Zeb. He’s a tiger with forty-two stripes. He counts them every day! “I’m the floomiest!” he says. That means the best.',
  'Every day at three, there’s a big SPLOOSH! Water comes down from the hill, and everyone gets wet.',
  '“I’ll go and stop it!” roars Zeb. “But who’s doing it?” asks Quizzle. She’s a fox.',
  'Zeb doesn’t know. He just walks up the hill. “I’m the BIGGEST!” he says.',
  '“Come out!” he roars. SPLOOOOSH! A huge splash hits him! He slides back down the hill.',
  '“Who did it?” asks Quizzle. “I didn’t see,” says Zeb. “But if the splash is BIG, then they’re BIG!”',
  'Zeb counts his stripes. Did they wash off? No! Forty-two. Phew! {name} gives Zeb a towel.',
  'Zizzy is a bug who can fly. “Zizzy, please fly up and look,” says Quizzle.',
  'But Zizzy doesn’t want to get wet. So she sends a leaf up first. SPLOOSH! “No, thank you!”',
  '{name} looks at the wet leaf. It has seeds on it! “Someone has a garden up there! Let’s say hello.”',
  'Up comes a HUGE elephant! Her name is Bunmi. “A big splash, and a big someone!” whispers Zeb.',
  '“Oh dear!” she says. “I water my garden at three. I didn’t know I got you wet! Now I’ll ring a bell first.”',
  'She gives them all a melon from her garden. Zeb gets the BIGGEST one! “Thank you!”',
  '“Next time, I’ll look first,” says Zeb. “Then I’ll roar.”',
  'TING-A-LING! It’s three! They all dance in the water. And look! Now Zeb has forty-three stripes. One is just melon juice!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the Zangaroo Jungle lived Zeb Stripesby, a tiger who counted his forty-two stripes. “I’m the floomiest!”',
  'But every day at three, SPLOOSH! A splash came from Wobblewump Hill, and the whole jungle got soggy.',
  '“I’ll zap it and zonk it!” roared Zeb. “Who is it?” asked Quizzle the fox. “Is it big?” “Doesn’t matter!”',
  'Up the hill Zeb marched, puffed up like a cloud. “I’m the BIGGEST!” Zizzy the cicada called, “Zizzle-zee!”',
  'At the top, Zeb roared, “Come out!” SPLOOOOSH! A splash like a lake! He slid down like a stripy snail.',
  '“Who did it?” asked Quizzle. “I didn’t see,” dripped Zeb. “But a splash THAT big comes from someone BIG.”',
  'Zeb counted his stripes. Forty… forty-one… FORTY-TWO! Whew. {name} passed Zeb a towel. “Still roarsome! ACHOO!”',
  'Quizzle asked Zizzy, sweet as pie, “Your song is the zingiest! Won’t you fly over and peek?”',
  'But Zizzy had watched Zeb get wet. She sent a leaf first. SPLOOSH! “No, thank you,” said Zizzy.',
  'Then {name} spotted melon seeds on the soggy leaf. “It’s a garden up there! Let’s say hello, not march!”',
  'Up rose two ears, a trunk, and an ENORMOUS elephant: Bunmi Hoseworthy! “Big splash, big sender,” whispered Zeb.',
  '“Oh, my melons!” gasped Bunmi. “I never knew anyone was down there! I’ll ring my bell first from now on.”',
  'She rolled down plumbuckle melons, bumpety-bump! One for everyone, and the BIGGEST for Zeb. “Thank you!”',
  'Zeb munched. “A big splash means a big someone. Next time, I’ll look at the clues before I roar.”',
  'Now at three, the bell goes TING-A-LING! Everyone dances in the sprinkle, and Zeb has forty-three stripes. (Melon juice.)',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In the Zangaroo Jungle, where two suns shine, lived Zeb Stripesby the tiger, who counted each line. “Forty-two stripes! I’m the floomiest cat! How about THAT?”',
  'But at three every day, from Wobblewump Hill, came a SPLOOSH! and a SPLASH! and a drippity spill! Every parrot got soggy. Who did it? Who?',
  '“I’ll stop it!” roared Zeb. “I will zap it and zonk!” “But who is it?” asked Quizzle the fox. “Is it big?” “Doesn’t matter!” said Zeb with a honk.',
  'Up the hill marched the tiger, so proud and so loud. “I’m the BIGGEST!” he bellowed, chest puffed like a cloud. Zizzy buzzed in a tree, and {name} watched, quietly.',
  'At the top, Zeb roared, “Come out, I dare!” SPLOOOOSH! came a splash, like a lake from the air! He slid down the hill like a big stripy snail.',
  '“Who did it?” asked Quizzle. “How tall? Did you see?” Zeb dripped. “I saw nothing. But a splash THAT big comes from someone BIG. I won’t go!”',
  'In a terrible fright, he counted his stripes. Did one wash away? “Forty… forty-one… FORTY-TWO!” Whew. {name} passed Zeb a towel. “Still roarsome. ACHOO!”',
  'But Quizzle still wanted to know. She asked Zizzy, sweet as pie, “Oh, singer, your song is the zingiest! Won’t you fly over the hill and peek?”',
  'But Zizzy had watched Zeb get wet. She sent a leaf first, as a test. SPLOOSH! Back came the leaf, flat. “No, thank you. I’ve learned from the cat.”',
  'Then {name} spotted melon seeds on the soggy leaf, and green vines wiggling over the hilltop. “It’s a garden up there!” said {name}. “Let’s say hello!”',
  'Up rose two ears, then a trunk, then a face: an ENORMOUS elephant, filling the space! It was Bunmi Hoseworthy, the gardener. “Big splash, big sender,” Zeb whispered.',
  '“Oh, my melons!” gasped Bunmi. “I water at three, and I never knew anyone was down there! From now on, I’ll ring my big bell first.”',
  'She rolled down plumbuckle melons, bumpety-bump! One for Quizzle, for Zizzy, for {name}, and the BIGGEST for Zeb, who said “Thank you!” ten times.',
  'Zeb munched, all sticky and pink. “A big splash means a big someone. Next time, I’ll look at the clues before I roar. (And bring a towel.)”',
  'Now at three, Bunmi’s bell goes TING-A-LING-LING! Zizzy zizzles, and everyone dances in the sprinkle, {name} too. And Zeb counts forty-three stripes. (One is melon juice.)',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In the Zangaroo Jungle, where two suns shine, lived a tiger, Zeb Stripesby, who counted each line. “Forty-two stripes! I’m the floomiest cat, the roarsomest, zoomsomest! How about THAT?”',
  'But at three every day, from Wobblewump Hill, came a SPLOOSH! and a SPLASH! and a drippity spill! Down it poured on the jungle, on monkey and moth, and the parrots went soggy as yesterday’s broth.',
  '“I’ll stop it!” roared Zeb. “I’m not scared! Not a bit! I will zap it and zonk it and zibble-zap it!” Quizzle the fox licked her pencil. “But who? Is it big? Is it blue?”',
  'Up the hill marched the tiger, so proud and so loud, with his chest puffed as high as a floomberry cloud. “I’m the BIGGEST!” he bellowed. And high in a tree, Zizzy the cicada called, “Zizzle-zee-zee!”',
  'At the top, Zeb roared, “Come out, I dare!” SPLOOOOSH! came a splash, like a lake from the air! It soaked him from whiskers to tail, and he slid down the hill like a big stripy snail.',
  '“Who did it?” asked Quizzle. “How tall? Did you see?” Zeb dripped. “I saw nothing. But here’s what I know: a splash THAT big comes from someone BIG. I won’t go!”',
  'He counted his stripes in a terrible fright. “Thirty-nine… forty… forty-one… right… FORTY-TWO!” He gave a big whew. {name} passed Zeb a towel. “Still roarsome. ACHOO!”',
  'But Quizzle still itched with a question or two. “Oh, Zizzy,” she cooed, “your song’s zingy, it’s true! Won’t you fly to the top of the hill, just to peek?”',
  'Now Zizzy was clever. She’d watched Zeb get wet. So she sent a leaf first, as a test. Ready? Set… SPLOOSH! Back came the leaf, floppy and flat. “No, thank you. I’ve learned from the cat.”',
  'Then {name} looked closely. On the soggy leaf: melon seeds! One, two, three! And up on the hilltop, green vines wiggled out. “It’s a garden up there!” said {name}. “Let’s shout!”',
  'Then up rose two ears, then a trunk, then a face, then an elephant, ENORMOUS, filling the space! It was Bunmi Hoseworthy, gardener grand. “Big splash, big sender,” Zeb whispered.',
  '“Oh, my melons and marrows!” she gasped. “Oh, dear me! I water at three, and I never could see there was anyone down there! From now on, I’ll ring my big bell first.”',
  'Then she rolled down the hillside, bumpety-bump, plumbuckle melons, all stripy and plump! One for Quizzle, for Zizzy, for {name}, and then the BIGGEST for Zeb, who said “Thank you!” times ten.',
  'Zeb munched and he mumbled, all sticky and pink: “Next time I hear SPLOOSH, I will stop and I’ll think. A big splash means a big someone. So look before roaring!”',
  'Now at three, Bunmi’s bell goes TING-A-LING-LING! Zizzy zizzles, and everyone dances and sings in the sprinkle, {name} too. And Zeb counts his stripes: forty-THREE? (One is melon juice.)',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In the Zangaroo Jungle, where the two suns shine, lived a tiger, Zeb Stripesby, who counted each line. “I have forty-two stripes! I’m the floomiest cat, the roarsomest, zoomsomest, grand-zabbiest! How about THAT?” (He counted them twice, just in case.)',
  'But at three every day, from Wobblewump Hill, came a SPLOOSH! and a SPLASH! and a drippity spill! Down it poured on the jungle, on monkey and moth, and the parrots went soggy as yesterday’s broth. Who did it? Nobody knew.',
  '“I’ll stop it!” roared Zeb. “I’m not scared! Not a bit! I will zap it and zonk it and zibble-zap it!” Quizzle the fox licked her pencil. “But who? Is it big? Is it small? Is it purple or blue?”',
  'Up the hill marched the tiger, so proud and so loud, with his chest puffed as high as a floomberry cloud. “I’m the BIGGEST!” he bellowed. And high in a tree, Zizzy the cicada called, “Zizzle-zee-zee!” {name} watched from below, quiet as quiet can be.',
  'At the top of the hill, Zeb roared, “Come out, I dare!” SPLOOOOSH! came a splash, like a lake from the air! It soaked him from whiskers to tip of his tail, and he slid down the hill like a big stripy snail.',
  '“Who did it?” asked Quizzle. “How tall? Did you see? Did they wear spotty socks? Were they one? Were they three?” Zeb dripped. “I saw nothing. But here’s what I know: a splash THAT big comes from someone BIG. I won’t go!”',
  'Then he counted his stripes in a terrible fright. “Did one wash away? Thirty-nine… forty… right… forty-one… FORTY-TWO!” He gave a big whew. {name} passed Zeb a towel. “Still roarsome, still floomy, just soggy. ACHOO!”',
  'But Quizzle still itched with a question or two. She looked up at Zizzy. “Oh, singer, it’s true, your zizzle’s the zingiest song ever sung! Won’t you fly over the hilltop and peek, little one?”',
  'Now Zizzy was clever. She’d watched Zeb get wet. So she sent a leaf first, as a test. Ready? Set… SPLOOSH! Back came the leaf, dripping, floppy and flat. “No, thank you,” said Zizzy. “I’ve learned from the cat.”',
  'Then {name} looked closely, and what did {name} see? On the soggy old leaf: melon seeds! One, two, three! And up on the hilltop, green vines wiggled out. “It’s a garden up there!” said {name}. “Let’s not march. Let’s shout!”',
  'Then up rose two ears, then a trunk, then a face, then an elephant, ENORMOUS, filling the space! It was Bunmi Hoseworthy, gardener grand, with a trunk full of water and a trowel in her hand. “Big splash, big sender,” Zeb whispered.',
  '“Oh, my melons and marrows!” she gasped. “Oh, dear me! I water at three, and I never could see there was anyone down there! Oh, what a to-do! From now on, I’ll ring my big bell first. Ting-a-loo!”',
  'Then she rolled down the hillside, bumpety-bump, plumbuckle melons, all stripy and plump! One for Quizzle, for Zizzy, for {name}, and then the BIGGEST for Zeb, who said “Thank you!” times ten.',
  'Zeb munched and he mumbled, all sticky and pink: “Next time I hear SPLOOSH, I will stop and I’ll think. A big splash means a big someone. Clues tell you true. So look before roaring. (And bring a towel too.)”',
  'Now at three, Bunmi’s bell goes TING-A-LING-LING! Zizzy zizzles, the parrots all open their wings, and they dance in the sprinkle, {name} with them. Whee! And Zeb counts his stripes. Forty-two… forty-THREE? (One is melon juice.)',
];

export default {
  id: 'zeb-stripesby-is-not-scared-of-splashes',
  title: 'Zeb Stripesby Is Not Scared of Splashes (SPLOOOOSH!)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'nonsense-bounce',
  touches: ['oops-to-wow', 'animal-detectives', 'silly-food'],
  source: { tale: 'The Tiger and the Fox', origin: 'Avianus' },
  blurb:
    'Every day at three, a mystery SPLOOSH soaks the Zangaroo Jungle, and Zeb Stripesby, the floomiest tiger, marches off to zap it and zonk it. A cicada who tests things first and {name}, who spots three little seeds, find a much friendlier answer.',
  lesson:
    'Little clues can tell you a lot about big things, so look and think before you boast or charge in.',
  artStyle:
    'Bold, bouncy picture-book art in screen-printed risograph style: flat overlapping layers of tangerine, teal, hot pink and lime with a slightly off-register print texture and big swirly water shapes. The Zangaroo Jungle sits under two suns (one big and yellow, one small and pink), full of curly palms, wobbly vines and soggy parrots, with round, grassy Wobblewump Hill in the middle and melon vines poking over its top. Zeb Stripesby is a long, bendy orange tiger with exactly forty-two black stripes (numbered in tiny white digits on the first page), a puffed-out white chest and a big swishy tail; when wet, his fur drips in spiky points. Quizzle is a skinny, nosy red fox with bright, curious amber eyes, a stubby pencil always in her paw and a little green notebook labelled WHO-DID-WHATS. Zizzy is a small bright-green cicada with see-through rainbow wings and a big singing mouth, drawn with little zizzle lines. Bunmi Hoseworthy is a huge, gentle grey elephant in a flowered gardening apron, holding a trowel, with a brass bell on a post beside her melon patch. The plumbuckle melons are round, stripy green and purple. The child stands among the animals in shorts and wellies.',
  scenes: [
    'Zeb the orange tiger posing under two suns, counting his forty-two stripes, each one numbered in tiny white digits.',
    'A giant SPLOOSH of water arcing over Wobblewump Hill and drenching the jungle; parrots dripping, monkeys under leaves, moths wringing their wings.',
    'Zeb roaring and flexing; Quizzle the fox with her WHO-DID-WHATS notebook, pencil licked, asking questions; the child watching.',
    'Zeb marching up the hill, chest puffed like a cloud; Zizzy the green cicada singing in a palm tree; the child at the bottom of the hill.',
    'SPLOOOOSH: a wall of water hitting Zeb at the hilltop; Zeb sliding down the grassy slope on his tummy like a stripy snail.',
    'Zeb sitting in a puddle, dripping in spikes; Quizzle firing questions with question marks flying round her head.',
    'Zeb anxiously counting his soggy stripes with a claw; the child handing him a big fluffy towel; a huge ACHOO.',
    'Quizzle sweetly fluttering her eyelashes up at Zizzy in the tree, pointing to the hilltop.',
    'Zizzy flicking a single leaf over the hilltop; the leaf flying back, splashed flat; Zizzy shaking her head politely.',
    'The child crouching over the soggy leaf, finding three melon seeds; melon vines curling over the hilltop.',
    'Over the hilltop rising: two huge ears, a trunk, then the whole enormous elephant Bunmi in her flowered apron, trowel in hand; Zeb whispering.',
    'Bunmi gasping, trunk to her cheek, beside her melon patch and a brass bell on a post.',
    'Stripy plumbuckle melons rolling down the hill, bumpety-bump; the biggest one bowling Zeb gently over.',
    'Zeb, sticky and pink with melon juice, munching and thinking; Quizzle writing CLUES in her notebook.',
    'Three o’clock: Bunmi ringing her bell, a gentle sprinkle falling, everyone dancing in it; Zeb counting forty-three stripes, one of them pink melon juice.',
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
      ask: 'What should {name} tell Zeb before he marches up the hill: “Be careful!” or “Find out who first!”?',
      options: [
        {
          icon: '⚠️',
          label: 'Be careful!',
          line: '“Be careful!” called {name}. But Zeb was already marching.',
        },
        {
          icon: '🔎',
          label: 'Find out who first!',
          line: '“Find out who first!” called {name}. But Zeb was already marching.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} say hello over the hill: shout “HELLO!” or call out with Zizzy?',
      options: [
        {
          icon: '📣',
          label: 'Shout HELLO',
          line: '“HELLO-O-O!” called {name}, from a safe, dry spot.',
        },
        {
          icon: '🎶',
          label: 'Call with Zizzy',
          line: '{name} and Zizzy called, “Zizzle-zee!” from a safe, dry spot.',
        },
      ],
    },
  ],
} satisfies StarterStory;
