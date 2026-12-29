import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Gray day. Blue chalk.',
  'Draw a door. Knock!',
  'A chalk world!',
  'Up, up, {name}!',
  'A curly bridge. Boing!',
  'A curl… a dragon!',
  'Achoo! Pink!',
  'Plip. Rain.',
  'An umbrella!',
  'A door home.',
  'Into the pocket.',
  'Not gray now.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s a gray, boring day. {name} has one blue chalk to draw with.',
  '{name} draws a door on the sidewalk. Knock, knock. The door opens! It’s a magic chalk door!',
  'Inside is a world made of chalk. Everything {name} draws here turns real!',
  'It lifts {name} up into the sky! Up, up, over the chalk hills!',
  'Then {name} comes to a river. How can {name} get across? {name} draws a bridge with curly lines. It wobbles, but it holds!',
  'One of the curly lines starts to wiggle. It grows a nose. It grows feet. It’s a baby dragon made of chalk!',
  'The dragon’s name is Smudge. When he’s happy, he sneezes. Achoo! Pink chalk dust goes everywhere!',
  'Plip. Plip. Oh no, it’s rain! Water washes chalk away. The hills start to drip. Smudge’s tail starts to fade!',
  'Quick! {name} draws an umbrella. It’s big enough for two. Now Smudge is dry.',
  'There’s only a little bit of chalk left. {name} uses it to draw one more door. It’s the door home!',
  'Smudge can’t stay out in the rain. So he gets very small and curls up in {name}’s pocket.',
  'Now they’re home. The rain washes the door away. But Smudge is safe in the pocket. Achoo! Pink dust!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Plum Lane, the afternoon is gray and long. Even the cat is bored. In {name}’s pocket is one stick of blue chalk.',
  '{name} draws a door on the sidewalk, tall and blue, with a curly knob, because {name} adds a curl to everything. Knock, knock.',
  'The door swings open. Inside is a quiet chalk world of soft hills and empty sky. A line can be anything here.',
  'It lifts {name} up, up over the dusty hills, so high that the clouds feel like flour.',
  'A wide river of blue scribbles. {name} draws a bridge, with curls on the rails. It wobbles. Boing. But it holds.',
  'On the other side, a curl on a cloud begins to wiggle. It grows a nose, then feet. A tiny chalk dragon!',
  'His name is Smudge, and when he is happy, he sneezes. Achoo! Pink dust drifts over everything, bright and new.',
  'Plip. Plip. A raindrop lands on the chalk sky. The hills begin to run. Smudge’s tail goes pale.',
  'Quick and steady, {name} draws an umbrella big enough for two, with a curly handle, of course.',
  'The chalk is just a stub now. {name} draws one more door. The curly handle hooks the knob, and it opens.',
  'Smudge is too faint to stay out in the rain. He curls up in {name}’s pocket, small as a comma.',
  'Back on Plum Lane, the rain washes the chalk door away. But in a warm pocket, something sneezes. Achoo. Pink.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Plum Lane, the afternoon is gray and long and very, very quiet. Even Mrs. Pell’s cat is bored, and that cat is usually busy doing nothing. In {name}’s pocket is one stick of blue chalk.',
  '{name} kneels and draws a door on the sidewalk, tall and blue, with a curly knob, because {name} always adds one curl to everything. Then, just to see, {name} knocks. Knock, knock.',
  'The door swings open without a sound. Inside is a quiet chalk world of soft gray hills and wide, empty sky, all of it waiting. Here, a line can be anything at all.',
  'It lifts {name} up, up over the dusty hills, so high that the clouds feel like flour and the wind smells of sidewalks after rain.',
  'Below is a wide river of blue scribbles. {name} draws a bridge across it, with curls on the rails. The curls make it wobble. Boing, boing. But it holds, and {name} crosses.',
  'On the other side, a curl on a cloud begins to wiggle. It grows a nose, then four small feet, then a tail. A tiny chalk dragon blinks at {name}, as if to say, “At last.”',
  'His name is Smudge, and when he is happy, he sneezes. Achoo! Pink dust drifts over the gray hills, and everything it touches turns bright, like a morning that just woke up.',
  'Plip. Plip. A raindrop lands on the chalk sky, then another. The hills begin to run like wet paint. Smudge’s tail grows pale, and his sneezes come out small and gray.',
  'Quick and steady, {name} draws an umbrella big enough for two, with a curly handle, of course. Under it, the rain drums softly, and the colors stop running.',
  'The chalk is just a stub now, enough for one last thing. {name} draws a door home. The curly umbrella handle hooks the curly knob, and with one tug, it opens.',
  'Smudge is too faint to stay out in the rain. So he climbs into {name}’s pocket and curls up there, small as a comma, warm as a sleepy thought.',
  'Back on Plum Lane, the rain washes the chalk door away, line by line. But in a warm pocket, something sneezes. Achoo. A puff of pink. The afternoon is not gray anymore.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Plum Lane, the afternoon is gray and long and very, very quiet. Even Mrs. Pell’s cat is bored, and that cat is usually so busy doing nothing. But in {name}’s pocket is one stick of blue chalk, waiting.',
  '{name} kneels and draws a door on the sidewalk, tall and blue, with a curly knob, because {name} always adds one curl to everything, even to the letter I. Then, just to see, {name} knocks. Knock, knock.',
  'The door swings open without a sound. Inside is a quiet chalk world of soft gray hills and wide, empty sky, all of it holding its breath. Here, {name}, a line can be anything at all.',
  'It lifts {name} up, up over the dusty hills, so high that the clouds feel like flour between the fingers and the wind smells like sidewalks after rain.',
  'Below is a wide river of blue scribbles. {name} draws a bridge across it, with curls on the rails, of course. The curls make it wobble. Boing, boing, boing. But it holds, and {name} crosses, laughing.',
  'On the other side, a curl on a cloud begins to wiggle. It grows a nose, then four small feet, then a tail with a curl at the end. A tiny chalk dragon blinks at {name}, as if to say, “At last.”',
  'His name is Smudge, and when he is happy, he sneezes. Achoo! Pink dust drifts over the gray hills, and everything it touches turns bright, like a morning that has only just woken up and stretched.',
  'Plip. Plip. A raindrop lands on the chalk sky, then another, and another. The hills begin to run like wet paint. Smudge’s tail grows pale, and his sneezes come out small and gray and sad.',
  'Quick and steady, {name} draws an umbrella big enough for two, with a curly handle, of course. Under it, the rain drums softly overhead, like fingers on a table, and the colors stop running.',
  'The chalk is just a stub now, enough for only one last thing. {name} draws a door home. The curly umbrella handle hooks the curly knob, and with one gentle tug, the door swings open.',
  'Smudge is much too faint to stay out in the rain. So he climbs into {name}’s pocket and curls up there, small as a comma, warm as a sleepy thought, his pale tail tucked around his nose.',
  'Back on Plum Lane, the rain washes the chalk door away, line by line. But in a warm pocket, something sneezes. Achoo. A puff of pink. The afternoon is not gray anymore. Not even a little bit.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'On Plum Lane, the afternoon is gray and long and very, very quiet. Even Mrs. Pell’s cat is bored, and that cat is usually so busy doing nothing. But in {name}’s pocket is one stick of blue chalk, warm from waiting, ready for something.',
  '{name} kneels and draws a door on the sidewalk, tall and blue, with a curly knob, because {name} always adds one curl to everything, even to the letter I and the tails of dogs. Then, just to see, {name} knocks. Knock, knock.',
  'The door swings open without a sound. Inside is a quiet chalk world of soft gray hills and wide, empty sky, all of it holding its breath, the way a page does before the first word. Here, {name}, a line can be anything at all.',
  'It lifts {name} up, up over the dusty hills, so high that the clouds feel like flour between the fingers and the wind smells like sidewalks after rain, and the whole chalk world looks small enough to hold.',
  'Below is a wide river of blue scribbles. {name} draws a bridge across it, with curls on the rails, of course. The curls make it wobble. Boing, boing, boing. But it holds, and {name} crosses, laughing so hard the chalk dust shivers.',
  'On the other side, a curl on a cloud begins to wiggle. It grows a nose, then four small feet, then a tail with a curl at the very end. A tiny chalk dragon blinks up at {name}, as if to say, “At last. I wondered when you’d come.”',
  'His name is Smudge, and when he is happy, he sneezes. Achoo! Pink dust drifts over the gray hills, and everything it touches turns bright, like a morning that has only just woken up and stretched its arms out wide.',
  'Plip. Plip. A raindrop lands on the chalk sky, then another, and another. The hills begin to run like wet paint down a window. Smudge’s tail grows pale, and his happy sneezes come out small and gray and sad.',
  'Quick and steady, {name} draws an umbrella big enough for two, with a curly handle, of course. Under it, the rain drums softly overhead, like fingers tapping on a kitchen table, and the colors around them stop running.',
  'The chalk is just a stub now, enough for only one last thing. So {name} chooses carefully, and draws a door home. The curly umbrella handle hooks the curly knob, and with one gentle tug, the door swings open.',
  'Smudge is much too faint to stay out in the rain. So he climbs into {name}’s pocket and curls up there, small as a comma, warm as a sleepy thought, with his pale little tail tucked neatly around his nose.',
  'Back on Plum Lane, the rain washes the chalk door away, line by line, until the sidewalk is only a sidewalk again. But in a warm pocket, something sneezes. Achoo. A puff of pink. The afternoon is not gray anymore. Not even a little bit.',
];

export default {
  id: 'the-chalk-door',
  title: 'The Chalk Door',
  mood: 'daytime',
  genre: 'magic',
  voice: 'tender-lyrical',
  touches: ['draw-your-way'],
  blurb:
    'On a gray, nothing afternoon, {name} draws a door on the sidewalk, and it opens. Inside, everything {name} draws comes true, including a small chalk dragon who sneezes when happy.',
  lesson: 'Your own ideas can make a gray day bright, and can find the way home too.',
  artStyle:
    'Soft, dusty chalk pastel on charcoal-gray paper, with visible strokes, smudged edges and fingerprints, so the chalk world feels drawn by a child’s hand. Plum Lane is a quiet street of gray paving slabs, a purple front door and a bored tabby cat on a wall. Inside the door, everything is drawn in long chalk strokes: gray hills that turn bright wherever pink dust falls, a scribbly blue river, a bridge with curly rails, an umbrella with a curly handle. Every drawing carries one extra curl. Smudge is a tiny pale-blue chalk dragon with pink wing edges, a curly tail and a round, happy nose. Palette of slate gray, chalk blue, rose pink and buttery yellow, with rain shown as soft streaks.',
  scenes: [
    'A gray street with a bored cat on a wall; {name} holding a blue chalk.',
    '{name} drawing a tall door with a curly knob on the sidewalk.',
    'The door open onto a soft, empty chalk world of gray hills.',
    'A chalk balloon or kite lifting {name} over dusty hills.',
    'A wobbly bridge with curly rails over a scribbly blue river.',
    'A curl on a cloud turning into a tiny chalk dragon.',
    'Smudge sneezing pink dust that turns the hills bright.',
    'Raindrops on the chalk sky; colors running, Smudge going pale.',
    '{name} and Smudge under a big chalk umbrella with a curly handle.',
    'The curly umbrella handle hooking the knob of a new chalk door.',
    'Smudge curled small in {name}’s pocket.',
    'Rain washing the sidewalk door away; a puff of pink from a pocket.',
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
      ask: 'What should {name} draw first: a round red balloon, or a yellow kite?',
      options: [
        {
          icon: '🎈',
          label: 'A red balloon',
          line: '{name} draws a round red balloon on a long, curly string.',
        },
        {
          icon: '🪁',
          label: 'A yellow kite',
          line: '{name} draws a yellow kite with a long, curly tail.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What wings should {name} draw for the little dragon: soft pink, or leafy green?',
      options: [
        {
          icon: '🌸',
          label: 'Soft pink wings',
          line: '{name} adds two pink wings, soft as petals. The dragon flutters.',
        },
        {
          icon: '🍃',
          label: 'Leafy green wings',
          line: '{name} adds two green wings, bright as leaves. The dragon flutters.',
        },
      ],
    },
  ],
} satisfies StarterStory;
