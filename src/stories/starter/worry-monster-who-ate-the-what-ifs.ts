import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi! I’m Mo. Hi, {name}!',
  'Ooh, a what-if!',
  'GULP! Yum!',
  'More! Yum!',
  'Gulp, gulp, gulp!',
  'I’m so round!',
  'Oops! SPLASH!',
  'They come back?',
  'POP! POP! POP!',
  'I float! Wheee!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m Mo. {name} has a swimming lesson.',
  'A worry bubble floats up. Ooh, a snack!',
  'I gobble it up. GULP! Yum!',
  'Then more what-ifs float up. Yum, yum!',
  'I eat and eat. But two more come!',
  'My tummy gets so big. Ooooh.',
  'I roll down the hill. SPLASH! Oops.',
  'The worries came back. Hmm, says {name}.',
  '{name} answers each worry. POP! POP!',
  'My tummy feels better. And I float!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hello. I’m Mo, a Worry Monster. Today {name} has a first swimming lesson. Lumi has a towel. Dream has armbands.',
  'Then {name} thinks, “What if the water is too cold?” A purple WHAT IF bubble floats up. I smell snacks!',
  'So I bounce out of the bushes. GULP! I eat it. What-ifs are my favorite snack. Yum, yum, YUM!',
  '“What if I sink? What if there are fish?” More bubbles! Lumi and Dream worry too. Lunch time for me!',
  'I eat and eat, gulp, gulp, gulp. But here is the strange part. For every worry I eat, two more pop up! “Just one more!” I say.',
  'Now I’m as round as a beach ball. Then a balloon. My tummy rumbles. “Ooooh,” I say. “Too many!”',
  'I wobble. I tip. I roll down the hill, across the sand and off the jetty. SPLASH! Sorry, everyone.',
  '{name} looks at me and thinks. “Eating the worries didn’t work. They came back bigger. Let’s answer them!”',
  '“What if it’s cold? I’ll splash!” POP! “What if I sink? I have armbands!” POP! I didn’t know that trick.',
  'My tummy feels so much better. And guess what? I float like a big, fuzzy raft! Everyone climbs on me. Wheee!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hello. My name is Mo, and I’m a Worry Monster. I live in the bushes by the lake. Today, {name} is having a very first swimming lesson. Lumi the fox has a stripy towel. Dream the bunny has orange armbands.',
  'Halfway down the path, {name} stops. “What if the water is too cold?” Up floats a wobbly purple bubble with WHAT IF written on it. I sniff the air. Mmm. That smells like a snack to me.',
  'So POP! Out I bounce, fuzzy and round, with big blunt teeth. GULP! I gobble that worry bubble right up. “Yum!” I say. I won’t lie to you. What-ifs are my very favorite snack.',
  '“What if there are fish? What if I sink?” More bubbles! Then Lumi worries about a droopy wet tail, and Dream worries about soggy ears. This is the best lunch I have ever had. Or so I think.',
  'I eat and eat, as fast as I can. Gulp, gulp, gulp! But something strange is going on. For every worry I eat, two more pop up in its place. Soon the air is full of purple bubbles, bumping into each other. “Just one more,” I tell myself. I always say that. It is never just one more.',
  'I grow as round as a beach ball. Then as round as a hot air balloon. My tummy rumbles like thunder. “Ooooh,” I groan, holding my belly. “I think I ate too many what-ifs. They’re bouncing around in there.”',
  'I wobble. I tip over. I roll down the hill, faster and faster, across the sand and right off the end of the jetty. SPLASH! A huge wave soaks absolutely everybody. Sorry, everybody.',
  '{name} looks at me, very thoughtful. “Mo ate every worry,” {name} says, “but they didn’t go away. They came back bigger. Maybe hiding worries inside doesn’t work. Maybe we need to answer them instead.”',
  '“What if the water’s cold? Then I’ll splash to warm up!” POP! “What if I sink? I have armbands, and the teacher is here!” POP! “What if there are fish? I’ll say hello!” POP, POP, POP! Well. I never knew that.',
  'My tummy feels better straight away, and I let out a long, happy sigh. And it turns out a round, fuzzy monster floats like a giant cuddly raft! Everyone climbs on me, and {name} kicks and laughs the whole lesson.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hello. My name is Mo, and I’m a Worry Monster. I live in the bushes by the lake. Today, {name} is having a very first swimming lesson. Lumi the fox has packed a big stripy towel, and Dream the bunny has bright orange armbands. The water sparkles.',
  'Halfway down the path, {name} stops. “What if the water is too cold?” Up floats a wobbly purple bubble with WHAT IF written across it in curly letters. I sniff the air. Mmm. That smells like a snack to me. A very good snack.',
  'So POP! Out of the bushes I bounce, fuzzy and round, with big blunt teeth and, people tell me, very kind eyes. GULP! I gobble that worry bubble right up. “Yum!” I say, licking my lips. I won’t lie to you. What-ifs are my absolute favorite snack.',
  '“What if there are fish? What if I sink?” More bubbles float up! Then Lumi worries, “What if my tail gets wet and droopy?” And Dream worries, “What if my ears get soggy?” This is the best lunch I have ever had. Or so I think.',
  'I eat and eat, as fast as I possibly can. Gulp, gulp, gulp! But something strange is going on. For every worry I eat, two more pop up in its place. Soon the air is crowded with purple bubbles, bumping into each other like balloons. “Just one more,” I tell myself. I always say that. It is never just one more.',
  'I grow as round as a beach ball. Then as round as a hot air balloon. My tummy rumbles and groans like faraway thunder. “Ooooh,” I moan, holding my belly. “I think I ate too many what-ifs. They’re bouncing around in there.”',
  'I wobble. I tip over. I roll all the way down the hill, faster and faster, past the picnic tables, across the sand and right off the end of the wooden jetty. SPLASH! A huge wave soaks absolutely everybody. Sorry, everybody.',
  '{name} looks at me, very thoughtful. “Mo ate every single worry,” {name} says, “but they didn’t go away. They just came back, bigger and bouncier. Maybe hiding our worries inside doesn’t work. Maybe we need to answer them instead.”',
  '“What if the water’s cold? Then I’ll splash to warm up!” POP! “What if I sink? I have armbands, and the teacher is right here!” POP! “What if there are fish? I’ll say hello!” POP, POP, POP! The bubbles burst like soap. Well. I never knew that.',
  'My tummy feels better straight away, and I let out a long, happy sigh. And it turns out that a round, fuzzy monster floats like a giant cuddly raft! Everyone climbs aboard me, and that’s how {name} spends the whole swimming lesson, kicking and laughing.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hello. My name is Mo, and I’m a Worry Monster. I live in the bushes by the lake. Today, {name} is having a very first swimming lesson. Lumi the fox has packed a big stripy towel, and Dream the bunny has bright orange armbands and a bucket. The dragonflies are zooming, and the water sparkles.',
  'Halfway down the path, {name} stops. “What if the water is too cold?” Up floats a wobbly purple bubble with the words WHAT IF written across it in curly letters, bobbing in the air. I sniff. Mmm. That smells like a snack to me. A very, very good snack.',
  'So POP! Out of the bushes I bounce, fuzzy and round, with big blunt teeth and, people tell me, very kind eyes. GULP! I gobble that worry bubble right up. “Yum!” I say, licking my lips. I won’t lie to you, because I’m an honest monster. What-ifs are my absolute favorite snack.',
  '“What if there are fish? What if I sink?” More bubbles float up into the air! Then Lumi starts to worry, “What if my tail gets wet and droopy?” And Dream worries, “What if my ears get soggy and won’t dry?” This is the best lunch I have ever had in my whole life. Or so I think.',
  'I eat and eat, as fast as I possibly can. Gulp, gulp, gulp! But something strange is going on, and I don’t like it. For every worry I eat, two more pop up in its place. Soon the air is crowded with purple bubbles, bumping into each other like balloons at a party. “Just one more,” I tell myself. I always say that. It is never just one more.',
  'I grow as round as a beach ball. Then as round as a hot air balloon. My tummy rumbles and groans like faraway thunder. “Ooooh,” I moan, holding my belly with both paws. “I think I ate too many what-ifs. They’re bouncing around in there like popcorn.”',
  'I wobble. I tip over. I roll all the way down the hill, faster and faster, past the picnic tables, across the sand and right off the end of the wooden jetty. SPLASH! A huge wave rises up and soaks absolutely everybody. Sorry, everybody. Truly.',
  '{name} looks at me, very thoughtful. “Mo ate every single worry,” {name} says, “but they didn’t go away. They just came back, bigger and bouncier than before. Maybe hiding our worries inside doesn’t work. Maybe we need to answer them instead.” I had never thought of that.',
  '“What if the water’s cold? Then I’ll splash to warm up!” POP! “What if I sink? I’m wearing armbands, and the teacher is right here!” POP! “What if there are fish? I’ll say hello!” POP, POP, POP! The bubbles burst like soap, one after another. Well. I never knew worries could be answered.',
  'My tummy feels better straight away, and I let out a long, happy sigh. And it turns out that a round, fuzzy monster floats like a giant, cuddly raft! Everyone climbs aboard me, and that’s how {name} spends the whole swimming lesson, kicking and laughing. I still like snacks. But now I like this more.',
];

export default {
  id: 'worry-monster-who-ate-the-what-ifs',
  title: 'The Worry Monster Who Ate the What-Ifs',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'Before {name}’s first swimming lesson, purple what-if bubbles start floating up. Mo the Worry Monster gobbles them all, but the more he eats, the more appear, until he’s as round as a balloon!',
  lesson:
    'Hiding worries doesn’t make them go away, but answering them out loud can make them pop.',
  artStyle:
    'Bouncy, funny picture-book art in bright watercolor and gouache with exaggerated scale: a sunny lake with a wooden jetty, picnic tables and dragonflies, wobbly purple bubbles with WHAT IF written on them floating from a child’s head, a fuzzy round turquoise worry monster with big blunt teeth and kind eyes gobbling bubbles and swelling as big as a hot air balloon, rolling downhill and making a giant splash, bubbles popping like soap, the monster floating as a huge cuddly raft with everyone aboard. Lake blues, sunny yellows, grassy greens and candy purple. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny with orange armbands. Silly, warm and clear.',
  scenes: [
    'A path down to a sparkling lake; the child, Lumi the orange fox with a towel and Dream the white bunny with armbands.',
    'A purple WHAT IF bubble floating up out of the child’s head.',
    'Mo, a fuzzy round worry monster with kind eyes, bouncing out of a bush and gulping the bubble.',
    'Many what-if bubbles floating up from the child, Lumi and Dream.',
    'Mo gulping bubble after bubble as even more appear; the air crowded with purple.',
    'Mo swollen as round as a hot air balloon, holding his rumbling tummy.',
    'Mo rolling down the hill, off the jetty, into the lake with a huge splash.',
    'The soaked child thinking hard, looking at the bubbles.',
    'The friends answering worries out loud as purple bubbles pop like soap.',
    'Mo floating like a giant fuzzy raft with everyone aboard, kicking and laughing.',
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
      ask: 'What should {name} say to Mo the Worry Monster: “Thank you,” or “Are you hungry?”',
      options: [
        {
          icon: '🙏',
          label: 'Thank you',
          line: '“Thank you, Mo,” says {name}. Mo smiles a big toothy smile. Then more bubbles float up.',
        },
        {
          icon: '🍽️',
          label: 'Are you hungry?',
          line: '“Are you hungry?” asks {name}. “Always!” says Mo. And more bubbles float up.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} try to help Mo’s rumbly tummy: rub it gently, or sing it a song?',
      options: [
        {
          icon: '🫶',
          label: 'Rub it gently',
          line: '{name} rubs Mo’s tummy gently. It gurgles and wobbles. Uh-oh, so does Mo!',
        },
        {
          icon: '🎶',
          label: 'Sing a song',
          line: '{name} sings a tummy song. Mo sways along, and sways, and sways too far!',
        },
      ],
    },
  ],
} satisfies StarterStory;
