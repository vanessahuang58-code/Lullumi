import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Fish kites! Up high!',
  'A little blue fish.',
  'No wind. Flop.',
  'Puff! Flop.',
  'Wave, wave! Flop.',
  'Yum, rice cake.',
  'Poor little fish.',
  '{name} runs. Whoosh!',
  'Run, run! It swims!',
  'Fish over the river!',
  'Wind! Swim, swim!',
  'Lumi swims too!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Children’s Day in Japan! {name} and Lumi are at Haruto’s house. Big kites that look like fish hang from a tall pole.',
  'Haruto made his own little carp. A carp is a kind of fish. This one is blue. When the wind fills it up, it looks like it’s swimming!',
  'But today there is no wind. The fish kites just hang down.',
  'They blow air into the little fish’s mouth. Puff, puff! It fills up a little. Then it goes flat. Flop!',
  'Lumi waves a fluffy tail to make some wind. Flop! The fish falls on Lumi’s head!',
  'Grandma brings sweet rice cakes. They are wrapped in leaves. Yum! But Haruto is still sad.',
  '“A fish has to swim!” says Haruto.',
  '{name} runs to get a ball. Whoosh! {name}’s sleeves flap. When you run, you make your own wind!',
  'So they hold up the little fish and run by the river. The air goes in, and it swims!',
  'Other kids run with their fish kites too. Now lots of fish swim over the river!',
  'They go home. And now the wind comes! All the fish on the pole swim in the sky.',
  'One big fish wiggles. There’s a tail sticking out of it! Lumi is inside! Happy Children’s Day!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s May 5, Children’s Day in Japan! Big fish kites called koinobori fly from a tall pole at Haruto’s house.',
  'Haruto painted his very own little blue carp. “Carp swim up waterfalls,” he says, “so we grow up strong!”',
  'But today there is no wind at all. The fish kites hang down, flat and droopy.',
  'They puff into the little carp’s mouth. Puff, puff! It fills up a tiny bit. Then, flop.',
  'Lumi waves a fluffy tail like a fan. Flap, flap! The carp flops right onto Lumi’s head.',
  'Grandma brings kashiwa mochi, sweet rice cakes wrapped in oak leaves. Yum! But Haruto is still sad.',
  '“A carp has to swim,” he sighs. All down the street, the fish kites are drooping.',
  'Then {name} runs to fetch the ball, and notices something. Whoosh! Running makes the sleeves flap, like wind!',
  'So they hold the little carp up high and run along the river path. It fills with air and swims!',
  'Other children run with their carp too. At the bridge, a hundred carp kites fly across the river!',
  'At home, the evening wind blows at last. Every carp on the pole swims across the sky.',
  'Then a big black carp wiggles. Lumi has climbed inside, with a tail poking out! Happy Children’s Day, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s May 5, Children’s Day in Japan! Outside Haruto’s house, a tall pole flies koinobori, big fish streamers shaped like carp: a black one, a red one and smaller ones for the children.',
  'This year, Haruto painted his very own little blue carp, with big round eyes. “Carp swim all the way up waterfalls,” he tells {name}. “We fly them so children grow up strong and brave like carp.”',
  'But today there isn’t a breath of wind. The fish streamers hang straight down from the pole, flat and droopy, like wet socks on a washing line.',
  'They take the little carp down and blow into its mouth. Puff, puff, puff! It fills up a tiny bit, wiggles once, and then… flop.',
  'Lumi tries waving a big fluffy tail like a fan. Flap, flap, flap! The carp lifts a tiny bit, then flops right down onto Lumi’s head.',
  'Grandma brings out kashiwa mochi, sweet rice cakes wrapped in oak leaves, a special treat for Children’s Day. They’re delicious, but Haruto is still sad.',
  '“A carp has to swim,” he sighs. All the way down the street, every family’s fish streamers are drooping too. Not one is swimming.',
  'Then {name} runs to fetch a ball and notices something small. Whoosh! When you run, your sleeves flap out behind you, as if it were windy!',
  '“If the wind won’t come to the carp,” says {name}, “we can take the carp to the wind!” So they hold it up high and run along the river path. It fills with air and swims!',
  'Other children see and run with their carp too. At the big bridge, they find a hundred carp streamers hanging across the river, all swimming in the river breeze.',
  'When they get home, the evening wind blows at last. Whoosh! Every carp on Haruto’s pole fills up and swims across the orange sky, with the little blue one bravest of all.',
  'Then the big black carp gives a funny wiggle. Lumi has crawled inside for a nap, with just a white-tipped tail poking out the back! Happy Children’s Day, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s May 5, Children’s Day in Japan! Outside Haruto’s house, a tall pole flies koinobori, big cloth streamers shaped like carp fish. There’s a black carp for Dad, a red carp for Mom, and smaller carp for the children, with a rainbow streamer on top.',
  'This year, Haruto painted his very own little blue carp, with big round eyes and golden scales. “In an old story, a carp swam all the way up a waterfall and turned into a dragon,” he tells {name}. “We fly them so children grow up strong and brave.”',
  'But today there isn’t a breath of wind, not even a whisper. The fish streamers hang straight down from the pole, flat and droopy, like wet socks on a washing line.',
  'Haruto takes his little carp down, and they blow into its open mouth. Puff, puff, puff! It fills up a tiny bit and gives one hopeful wiggle, and then… flop.',
  'Lumi tries waving a big fluffy tail like a fan. Flap, flap, flap! The little carp lifts for a moment, then flops right down onto Lumi’s head, like a floppy blue hat.',
  'Grandma brings out a plate of kashiwa mochi, sweet rice cakes with bean paste inside, each one wrapped in an oak leaf. They’re a special Children’s Day treat, and delicious, but Haruto is still sad.',
  '“A carp has to swim,” he sighs. They look down the street. Every family’s fish streamers are drooping, red ones and black ones and blue ones. Not one is swimming.',
  'Then {name} dashes off to fetch a ball and notices something small. Whoosh! When you run fast, your sleeves flap out behind you, exactly as if it were windy!',
  '“If the wind won’t come to the carp,” says {name}, “we can take the carp to the wind!” So they hold the little blue carp up on a stick and run along the river path. It fills with air and swims behind them!',
  'Other children see and grab their carp too, and soon there’s a whole parade. At the big bridge, they find a hundred carp streamers hanging on ropes across the river, all swimming in the cool river breeze.',
  'When they get home, the evening wind blows at last. Whoosh! Every carp on Haruto’s pole fills up and swims across the orange sky, and the little blue one swims the bravest of all.',
  'Then the big black carp gives a very funny wiggle. Lumi has crawled inside it for a nap, with just a white-tipped tail poking out the back! Everyone laughs. Happy Children’s Day, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s May 5, Children’s Day in Japan, and outside Haruto’s house a tall bamboo pole flies koinobori, huge cloth streamers shaped like carp fish. In Haruto’s family there’s a black carp for Dad, a red carp for Mom and smaller carp for each of the children, with a rainbow streamer fluttering at the very top.',
  'This year, Haruto painted his very own little blue carp, with big round eyes and golden scales. “There’s an old story about a carp that swam all the way up a waterfall and turned into a dragon,” he tells {name}. “We fly them so children grow up strong and brave, and never give up.”',
  'But today there isn’t a breath of wind, not even a whisper. The fish streamers hang straight down from the pole, flat and droopy, like wet socks on a washing line. Even the rainbow streamer at the top has gone still.',
  'Haruto takes his little carp down, and they take turns blowing into its round, open mouth. Puff, puff, puff! It fills up a tiny bit and gives one hopeful wiggle, and then… flop. It hangs there like an empty sleeve.',
  'Lumi tries waving a big fluffy tail back and forth like a fan. Flap, flap, flap! The little carp lifts for one moment, then flops right down onto Lumi’s head, like a floppy blue hat with eyes.',
  'Grandma brings out a plate of kashiwa mochi, soft rice cakes with sweet bean paste inside, each one wrapped in an oak leaf. Oak trees keep their old leaves until the new ones grow, so the leaves stand for families growing strong. They’re delicious, but Haruto is still sad.',
  '“A carp has to swim,” he sighs. They look down the street. Every family’s fish streamers are drooping, red ones and black ones and blue ones and gold ones. Not one single carp is swimming.',
  'Then {name} dashes off to fetch a ball and notices something small. Whoosh! When you run fast, your sleeves flap out behind you and your hair blows back, exactly as if it were a windy day!',
  '“If the wind won’t come to the carp,” says {name}, “then we can take the carp to the wind!” So they tie the little blue carp onto a stick, hold it up high and run along the river path. It fills with air and swims along behind them!',
  'Other children see and grab their own carp, and soon there’s a whole running parade. At the big bridge, they find something amazing: a hundred carp streamers hanging on long ropes across the river, all swimming together in the cool river breeze.',
  'When they get home, the evening wind blows at last. Whoosh! Every carp on Haruto’s pole fills up and swims across the orange sunset sky, and the little blue one swims the bravest of all. That night they soak in a warm bath with iris leaves floating in it, for good health.',
  'Then the big black carp gives a very funny wiggle. Lumi has crawled inside it for a cozy nap, with just a white-tipped tail poking out of the back! Everyone laughs so hard they have to sit down. Happy Children’s Day, {name}!',
];

export default {
  id: 'carp-streamer-that-wouldnt-swim',
  title: 'The Carp Streamer That Wouldn’t Swim',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'On Children’s Day in Japan, fish streamers swim in the wind above every house. But today there’s no wind at all, and Haruto’s brand-new little carp just flops!',
  lesson:
    'When something won’t come to you, sometimes you can go to it, and a little effort goes a long way.',
  artStyle:
    'Breezy, cheerful Japanese-inspired picture-book art with soft watercolor and clean ink lines: a tiled-roof house with a tall bamboo pole of carp streamers in black, red and blue with a rainbow streamer on top, a hand-painted little blue carp with big round eyes, droopy streamers on a still day, oak-leaf-wrapped rice cakes on a plate, children running along a river path with carp streamers swimming behind them, a bridge with a hundred carp streamers strung across a river, an orange sunset sky. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Haruto’s house with a tall pole of carp streamers.',
    'Haruto holding his hand-painted little blue carp.',
    'The streamers hanging flat and droopy on a still day.',
    'Blowing into the little carp’s mouth.',
    'The little carp flopped on Lumi’s head like a hat.',
    'Grandma with a plate of oak-leaf rice cakes.',
    'A street of drooping carp streamers; Haruto sighing.',
    'The child running, sleeves flapping like wind.',
    'Running along the river path; the little carp swimming behind.',
    'A hundred carp streamers strung across the river.',
    'Every carp on the pole swimming in a sunset wind.',
    'Lumi’s tail poking out of the big black carp.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'What should {name} help Haruto add to his little carp: a big smile, or shiny gold fins?',
      options: [
        {
          icon: '😊',
          label: 'A big smile',
          line: '{name} paints a big smile on the little carp. It looks ready to swim!',
        },
        {
          icon: '✨',
          label: 'Shiny gold fins',
          line: '{name} paints shiny gold fins on the little carp. It looks ready to swim!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} cheer Haruto up: fold a paper helmet, or tell a fishy joke?',
      options: [
        {
          icon: '⛑️',
          label: 'Fold a paper helmet',
          line: '{name} folds a newspaper helmet for Haruto. He smiles a little.',
        },
        {
          icon: '🐟',
          label: 'Tell a fishy joke',
          line: '“What do fish say when they’re bored? Glub!” Haruto smiles a little.',
        },
      ],
    },
  ],
} satisfies StarterStory;
