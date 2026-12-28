import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Waddle, waddle. Last.',
  'Paddle, paddle. Last.',
  'Slowpoke. Sad Daisy.',
  '{name} says hello.',
  'A frog! A mushroom!',
  'A long walk.',
  'Fog! Can’t see!',
  'Lost! Quack!',
  'Ribbit! The frog!',
  'This way!',
  'Home! Hug!',
  'Clever Daisy.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Mama Duck walks with her ducklings, all in a line. Daisy is always the last one.',
  'Daisy swims slowly too. She is always the last to eat.',
  '“Hurry up, Slowpoke!” say the other ducklings. That makes Daisy sad.',
  '{name}, Lumi and Dream sit with her. “It’s okay to be slow,” says {name}. “What do you see when you go slow?”',
  '“I see lots of things!” says Daisy. “A crooked tree. A red mushroom. And a frog who sings!”',
  'The next day, the ducks go on a long walk. Daisy looks at everything.',
  'On the way home, there is thick fog. It’s like walking in a cloud!',
  'They can’t see the way home. Even Mama Duck is lost!',
  'Then Daisy hears a ribbit. It’s the frog who sings! He lives by their pond. “I know the way!” says Daisy.',
  'Daisy goes first. She walks past the red mushroom. She walks past the crooked tree.',
  'They’re home! Mama hugs Daisy. “You saved us!” she says.',
  'Now nobody calls her Slowpoke. When you go slow, you see so much!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Mama Duck and seven ducklings waddle in a line. Daisy is always at the very back.',
  'When they swim, Daisy paddles slowest. At breakfast, she’s last to the juicy bugs.',
  '“Hurry up, Slowpoke!” call her brothers and sisters. Daisy’s feathers droop.',
  '{name}, Lumi and Dream find Daisy by the pond. “Being slow is okay,” says {name}. “What do you see?”',
  'Daisy looks. “A crooked willow tree. A red spotted mushroom. A frog who sings on a lily pad.”',
  'The next day, the ducks go on a long walk to the big lake. Daisy waddles at the back, noticing.',
  'On the way home, a thick white fog rolls in. They can’t see a thing!',
  'Mama Duck doesn’t know the way. The ducklings huddle together, quacking.',
  'Then Daisy hears something. Ribbit! It’s the singing frog! “I know the way!” she says.',
  'Daisy leads them past the red mushroom, past the crooked willow, toward the frog’s song.',
  'And there’s their pond! They’re home! “Daisy, you saved us,” says Mama, hugging her.',
  'Now Daisy walks wherever she likes. And she always notices the most wonderful things.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Every morning, Mama Duck and her seven fluffy ducklings waddle down to the pond in a long line. And Daisy, the littlest duckling, is always at the very back.',
  'When they swim, Daisy paddles the slowest. When they race for breakfast, she’s always last to the juicy bugs. When they play, she’s last to be found.',
  '“Hurry up, Slowpoke!” her brothers and sisters call. They don’t mean to be unkind, but Daisy’s feathers droop, and her little beak wobbles.',
  '{name}, Lumi the fox and Dream the bunny find Daisy sitting alone by the reeds. “Being slow is okay,” says {name} gently. “Tell me, what do you see when you go slowly?”',
  'Daisy looks around. “I see a crooked willow tree, bent like an old lady. A red mushroom with white spots. And a frog who sings on a lily pad, every evening.”',
  'The next day, the whole duck family goes on a long, long walk to the big lake. As always, Daisy waddles at the back. And as always, she notices everything along the way.',
  'But on the way home, a thick, white fog rolls in, soft and grey like a blanket. Suddenly, nobody can see a thing, not even their own feet!',
  'Mama Duck stops. She doesn’t know which way to go. The ducklings huddle together, quacking softly. “We’re lost!” they peep. “We’ll never find the pond!”',
  'Then Daisy hears something through the fog. Ribbit, ribbit, ribbit! It’s the singing frog on the lily pad! “I know the way!” says Daisy. “Follow me!”',
  'So Daisy leads them, step by step, past the red spotted mushroom, past the crooked willow tree, toward the sound of the frog’s song. Everyone follows her.',
  'And there, through the fog, is their very own pond! They’re home! Mama Duck wraps her wings around Daisy. “Daisy, you saved us all,” she says.',
  'Now Daisy walks wherever she likes in the line: sometimes at the front, sometimes in the middle, sometimes at the back. And she always notices the most wonderful things.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Every morning, Mama Duck and her seven fluffy yellow ducklings waddle down to the pond in a long, wiggly line. And Daisy, the littlest duckling of all, is always at the very back.',
  'When they swim, Daisy paddles the slowest. When they race for breakfast, she’s always the last one to reach the juicy bugs. And when they play hide-and-seek, she’s always last to be found.',
  '“Hurry up, Slowpoke!” her brothers and sisters call over their shoulders. They don’t mean to be unkind, but Daisy’s feathers droop, and her little orange beak starts to wobble.',
  '{name}, Lumi the fox and Dream the bunny find Daisy sitting all alone by the reeds. “Being slow is okay,” says {name} gently. “Tell me something. What do you see when you go slowly?”',
  'Daisy looks around carefully. “I see a crooked willow tree, bent like an old lady. A red mushroom with white spots. And a little frog who sings on a lily pad, every single evening.”',
  'The next day, the whole duck family goes on a long, long walk to the big lake on the other side of the meadow. As always, Daisy waddles at the back. And as always, she notices everything along the way.',
  'But on the way home, a thick, white fog rolls in across the meadow, soft and grey like a blanket. Suddenly, nobody can see a thing, not even their own webbed feet!',
  'Mama Duck stops still. She doesn’t know which way to go. The ducklings huddle close together, quacking softly. “We’re lost!” they peep. “We’ll never find our pond again!”',
  'Then Daisy hears something, faint, through the fog. Ribbit, ribbit, ribbit! It’s the singing frog on the lily pad! “I know the way!” says Daisy, standing up tall. “Follow me!”',
  'So Daisy leads them, step by careful step, past the red spotted mushroom, past the crooked willow tree, toward the sound of the frog’s song. And everyone follows the littlest duckling.',
  'And there, through the swirling fog, is their very own pond! They’re home! Mama Duck wraps both her wings around Daisy. “Daisy,” she says, “you saved us all.”',
  'Now Daisy walks wherever she likes in the line: sometimes at the front, sometimes in the middle, and sometimes at the back. And she always notices the most wonderful things.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Every morning, Mama Duck and her seven fluffy yellow ducklings waddle down to the pond in a long, wiggly line, one behind the other. And Daisy, the littlest duckling of all, is always, always at the very back.',
  'When they swim, Daisy paddles the slowest, her little feet churning. When they race for breakfast, she’s always the last one to reach the juicy bugs. And when they play hide-and-seek, she’s always the very last to be found.',
  '“Hurry up, Slowpoke!” her brothers and sisters call over their shoulders. They don’t really mean to be unkind, but every time they say it, Daisy’s feathers droop a little more, and her little orange beak starts to wobble.',
  '{name}, Lumi the fox and Dream the bunny find Daisy sitting all alone among the reeds at the edge of the pond. “Being slow is okay,” says {name} gently, sitting down beside her. “Tell me something. What do you see when you go slowly?”',
  'Daisy looks around carefully, the way she always does. “I see a crooked willow tree, bent over like an old lady. A red mushroom with white spots, like a little umbrella. And a tiny frog who sings on a lily pad, every single evening.”',
  'The next day, the whole duck family goes on a long, long walk to the big lake on the far side of the meadow. As always, Daisy waddles along at the back. And as always, she notices absolutely everything along the way.',
  'But on the way home, a thick, white fog comes rolling in across the meadow, soft and grey and heavy, like a blanket being pulled over the world. Suddenly, nobody can see a thing, not even their own webbed feet!',
  'Mama Duck stops still and looks this way and that. For the first time ever, she doesn’t know which way to go. The ducklings huddle close together, quacking softly. “We’re lost!” they peep. “We’ll never find our pond again!”',
  'Then Daisy hears something, very faint, through the fog. Ribbit, ribbit, ribbit! It’s the little singing frog on the lily pad! “I know the way!” says Daisy, standing up as tall as a tiny duckling can. “Everybody, follow me!”',
  'So Daisy leads them, step by careful step, past the red spotted mushroom, past the crooked willow tree bent like an old lady, toward the sound of the frog’s song. And for the very first time, everyone follows the littlest duckling.',
  'And there, through the swirling fog, is their very own pond, with the frog on the lily pad, singing them home! They’re home! Mama Duck wraps both her wings around Daisy. “Daisy,” she says softly, “you saved us all.”',
  'Now Daisy walks wherever she likes in the line: sometimes at the front, sometimes in the middle and sometimes at the back. Nobody calls her Slowpoke anymore. And she always, always notices the most wonderful things.',
];

export default {
  id: 'duckling-who-was-always-last',
  title: 'The Duckling Who Was Always Last',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'Daisy is the littlest duckling, always last in line, last to swim across the pond and last to breakfast. “Hurry up, Slowpoke!” call her brothers and sisters, and Daisy’s feathers droop.',
  lesson: 'Everyone has their own pace. Going slowly helps us notice things that others miss.',
  artStyle:
    'Soft, gentle feelings picture-book art in delicate watercolor and colored pencil: a pond with reeds and lily pads, Mama Duck leading a wiggly line of seven fluffy yellow ducklings, the littlest duckling Daisy at the back with drooping feathers, a crooked willow bent like an old lady, a red mushroom with white spots, a tiny frog singing on a lily pad, a meadow swallowed by thick white fog, Daisy leading everyone through the mist, Mama Duck hugging Daisy with her wings. Soft pond greens, duckling yellow, misty greys and a pop of mushroom red. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Tender, quiet and uplifting.',
  scenes: [
    'Mama Duck and seven ducklings waddling in a line; Daisy at the very back.',
    'Daisy paddling slowest in the pond and last to breakfast.',
    'Brothers and sisters calling “Slowpoke!”; Daisy’s feathers drooping.',
    'The child, Lumi the orange fox and Dream the white bunny sitting with Daisy by the reeds.',
    'Daisy pointing out a crooked willow, a red spotted mushroom and a frog on a lily pad.',
    'The duck family on a long walk to a big lake; Daisy at the back, looking around.',
    'Thick white fog rolling across the meadow; the ducks unable to see.',
    'The ducklings huddled together in the fog; Mama Duck unsure of the way.',
    'Daisy hearing the frog’s song through the fog, standing up tall.',
    'Daisy leading the line past the mushroom and the crooked willow through the mist.',
    'The family arriving home at the pond; Mama Duck hugging Daisy with her wings.',
    'Daisy walking happily in the middle of the line, noticing a butterfly.',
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
      ask: 'How should {name} cheer Daisy up: give her a gentle wing hug, or tell her a duck joke?',
      options: [
        {
          icon: '🤗',
          label: 'A gentle hug',
          line: '{name} gives Daisy a gentle hug. Her feathers feel soft as dandelion fluff.',
        },
        {
          icon: '😄',
          label: 'A duck joke',
          line: '“What do ducks eat with soup? Quackers!” says {name}. Daisy giggles a tiny quack.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} help keep everyone together in the fog: quack a marching song, or hold on in a line?',
      options: [
        {
          icon: '🎵',
          label: 'A marching song',
          line: '{name} starts a quacky marching song so nobody gets lost: quack, quack, step!',
        },
        {
          icon: '🔗',
          label: 'Hold on in a line',
          line: '{name} has everyone hold on to the one in front, all in a line.',
        },
      ],
    },
  ],
} satisfies StarterStory;
