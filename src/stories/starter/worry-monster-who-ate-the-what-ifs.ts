import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Swim day, {name}!',
  'What if…?',
  'Hi, Mo! Gulp!',
  'More what-ifs!',
  'Gulp, gulp, gulp!',
  'Big tummy, Mo!',
  'Roll… splash!',
  'Answer them!',
  'Pop, pop, pop!',
  'Float, Mo!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Today {name} has a first swimming lesson.',
  '“What if the water is cold?” Worry bubbles float up!',
  'Mo the Worry Monster gobbles them up!',
  'But more what-ifs keep floating up.',
  'Mo eats and eats and eats!',
  'Mo gets so round, he rumbles and groans.',
  'Mo rolls down the hill… SPLASH!',
  '{name} says, “Let’s answer the what-ifs!”',
  'Each answer pops a worry. Pop!',
  'Mo floats like a big fuzzy raft!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Today {name} has a first swimming lesson at the lake, with Lumi the fox and Dream the bunny.',
  'On the way, {name} starts to worry. “What if the water is cold?” A purple worry bubble floats up!',
  'Out pops Mo, a fuzzy little Worry Monster. Gulp! He gobbles the worry bubble right up. “Yum!”',
  '“What if there are fish? What if I sink?” More bubbles float up. Lumi and Dream have what-ifs too!',
  'Mo eats and eats. Gulp, gulp, gulp! But for every worry he eats, two more pop up.',
  'Soon Mo is as round as a beach ball. His tummy rumbles and groans. “Ooh, I ate too many what-ifs!”',
  'Mo wobbles, then rolls all the way down the hill, faster and faster, and lands in the lake. SPLASH!',
  '{name} notices something. Eating worries doesn’t make them go away. “Maybe we need to answer them!”',
  '“What if it’s cold? I’ll splash to warm up!” Pop! “What if I sink? I’ll wear armbands!” Pop, pop, pop!',
  'Mo feels much better. And it turns out that a round, fuzzy monster floats like a giant raft!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Today {name} has a first swimming lesson at the lake. Lumi the fox has a towel, and Dream the bunny has a bright pair of armbands. The sun is shining and the water sparkles.',
  'But on the way, {name} starts to worry. “What if the water is too cold?” Suddenly, a purple bubble with the words WHAT IF floats up out of {name}’s head!',
  'POP! Out of the bushes bounces Mo, a fuzzy little Worry Monster with big teeth and kind eyes. GULP! He gobbles the worry bubble right up. “Yum! What-ifs are my favorite!”',
  '“What if there are fish? What if I sink?” More bubbles float up. Then Lumi worries, “What if I get my tail wet?” And Dream worries, “What if my ears get soggy?”',
  'Mo eats and eats. Gulp, gulp, gulp! But it’s strange. For every worry he eats, two more pop up. The air is getting full of purple bubbles.',
  'Soon Mo is as round as a beach ball, then as round as a hot air balloon. His tummy rumbles and groans. “Ooooh,” he moans. “I ate too many what-ifs.”',
  'Mo wobbles, tips over and rolls all the way down the hill, faster and faster, past the picnic tables and right off the jetty. SPLASH! A huge wave splashes everyone.',
  '{name} notices something. Mo ate every single worry, but they didn’t go away. They just came back, bigger. “Maybe we shouldn’t eat our worries,” says {name}. “Maybe we should answer them.”',
  '“What if the water’s cold? I’ll splash to warm up!” POP! “What if I sink? I’ll wear armbands!” POP! “What if there are fish? I’ll say hello!” POP, POP, POP! The bubbles burst like soap.',
  'Mo’s tummy feels better straight away. And it turns out that a round, fuzzy monster floats like a giant raft. Everyone climbs aboard for the whole swimming lesson!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Today {name} has a very first swimming lesson at the lake. Lumi the fox has packed a big stripy towel, and Dream the bunny has a bright orange pair of armbands. The sun is shining and the water sparkles invitingly.',
  'But on the way down the path, {name} starts to worry. “What if the water is too cold?” Suddenly, a wobbly purple bubble with the words WHAT IF written on it floats up out of {name}’s head!',
  'POP! Out of the bushes bounces Mo, a fuzzy little Worry Monster with big blunt teeth and very kind eyes. GULP! He gobbles the worry bubble right up. “Yum!” he says. “What-ifs are my favorite snack!”',
  '“What if there are fish? What if I sink?” More bubbles float up into the air. Then Lumi starts to worry, “What if my tail gets wet?” And Dream worries, “What if my ears get soggy?”',
  'Mo eats and eats, as fast as he can. Gulp, gulp, gulp! But something strange is happening. For every worry he eats, two more pop up. Soon the air is crowded with purple bubbles.',
  'Mo grows as round as a beach ball, then as round as a hot air balloon. His tummy rumbles and groans like distant thunder. “Ooooh,” he moans. “I think I ate too many what-ifs.”',
  'Mo wobbles, tips over and rolls all the way down the hill, faster and faster, past the picnic tables, across the sand and right off the end of the jetty. SPLASH! A huge wave soaks everybody.',
  '{name} notices something important. Mo ate every single worry, but they didn’t go away. They just came back, bigger and bouncier. “Maybe eating our worries doesn’t work,” says {name}. “Maybe we need to answer them.”',
  '“What if the water’s cold? Then I’ll splash to warm up!” POP! “What if I sink? I’m wearing armbands!” POP! “What if there are fish? I’ll say hello!” POP, POP, POP! The bubbles burst like soap.',
  'Mo’s tummy feels better straight away, and he sighs a happy sigh. And it turns out that a round, fuzzy monster floats like a giant cuddly raft. Everyone climbs aboard for the whole swimming lesson!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Today {name} has a very first swimming lesson at the lake. Lumi the fox has packed a big stripy towel, and Dream the bunny has a bright orange pair of armbands and a bucket. The sun is shining, the dragonflies are zooming and the water sparkles invitingly.',
  'But halfway down the path, {name} starts to worry. “What if the water is too cold?” Suddenly, a wobbly purple bubble with the words WHAT IF written across it in curly letters floats up out of {name}’s head and bobs in the air!',
  'POP! Out of the bushes bounces Mo, a fuzzy little Worry Monster with big blunt teeth, a round belly and very kind eyes. GULP! He gobbles the worry bubble right up. “Yum!” he says, licking his lips. “What-ifs are my absolute favorite snack!”',
  '“What if there are fish? What if I sink?” More bubbles float up into the air. Then Lumi starts to worry, “What if my tail gets wet and droopy?” And Dream worries, “What if my ears get soggy and won’t dry?”',
  'Mo eats and eats, as fast as he possibly can. Gulp, gulp, gulp! But something strange is happening. For every worry he eats, two more pop up in its place. Soon the air is crowded with purple bubbles, bumping into each other.',
  'Mo grows as round as a beach ball, then as round as a hot air balloon. His tummy rumbles and groans like distant thunder. “Ooooh,” he moans, holding his belly. “I think I ate too many what-ifs. They’re bouncing around in there.”',
  'Mo wobbles, tips over and rolls all the way down the hill, faster and faster, past the picnic tables, across the sand and right off the end of the wooden jetty. SPLASH! A huge wave rises up and soaks absolutely everybody.',
  '{name} notices something important. Mo ate every single worry, but they didn’t go away. They just came back, bigger and bouncier than before. “Maybe hiding our worries inside doesn’t work,” says {name} thoughtfully. “Maybe we need to answer them instead.”',
  '“What if the water’s cold? Then I’ll splash to warm up!” POP! “What if I sink? I’m wearing armbands, and the teacher is right here!” POP! “What if there are fish? I’ll say hello!” POP, POP, POP! The bubbles burst like soap, one after another.',
  'Mo’s tummy feels better straight away, and he lets out a long, happy sigh. And it turns out that a round, fuzzy monster floats like a giant, cuddly raft. Everyone climbs aboard, and that’s how {name} spends the whole swimming lesson, kicking and laughing.',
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
