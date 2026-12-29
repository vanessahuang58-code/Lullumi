import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Goats are coming, {name}!',
  'Tap, tap! “Stone!”',
  '“Wood!” “Wool!”',
  'Build, build, build!',
  'Here come the goats!',
  'Crunch! No fence.',
  'Munch! No wool. Brrr!',
  'Hop, hop! Over!',
  '{name} asks, “Why?”',
  '“Pies, please!”',
  'Stone, wood, wool!',
  'Pie for goats! Yum!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'There’s a fair today, with lots of pies! But the goats are coming too. They eat everything! How can {name} keep them out?',
  '“Let’s build a wall,” says Granita the badger. She likes to tap things. Tap, tap. “Stone is the best!”',
  '“No, wood is the best!” says Chipley the beaver. “No, wool is the best!” says Fluffina the sheep.',
  'So they make all three! There’s a stone wall, a wooden fence and a wall made of wool.',
  'Now they wait. But not for long! Here come the goats, and they look very hungry!',
  'Crunch, crunch! The goats eat the wooden fence. “But I measured it two times!” cries Chipley.',
  'Munch, munch! They eat the wool wall too. It was Fluffina’s own wool! Now she’s cold.',
  'There’s still the stone wall. They can’t eat that! But goats can climb. Hop, hop! They jump right over it.',
  'The walls didn’t work. So {name} walks up to the oldest goat. “Why do you come here every year?” asks {name}.',
  '“We smell the pies,” says the goat. He looks sad. “We like pie too. But nobody ever asks us to come in.”',
  'So {name} asks them to come! They use the stones to make a table, and the wood to make seats. Now it’s a picnic!',
  'Pass the pie! Stone is good, and wood is good, and wool is good too. It’s best when they all work together!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'How to keep goats out of a village, by {name}. Step one: know the problem. The Chompington goats come to the Pie Fair. They eat everything.',
  'Step two: ask the experts. Granita Flagstone, the badger builder, taps the table. Tap, tap. “Solid. Stone is best!”',
  'Chipley Notchwood, the beaver, measures the table twice. “Wood is best!” Fluffina Purl, the sheep, never stops knitting. “Wool is best!”',
  '“Stone!” “Wood!” “Wool!” Mayor Gabbleneck can’t choose, so they build all three. Chipley measures every plank twice. His fence has gaps.',
  'Step three: wait for the goats. Do not wait long. Here comes Old Gobbleknees Chompington and his whole hungry herd!',
  'CRUNCH! The goats eat the wooden fence, plank by plank, straight through the gaps. “I measured that twice!” wails Chipley.',
  'MUNCH! The goats eat the woolly wall like candy floss. Fluffina has knitted so much of her own wool, she’s shivering.',
  'Tap, tap. “Solid,” says Granita. But goats are amazing climbers. Hop, skip, hop! They bounce right over the stone wall.',
  'This step was not in the plan. {name} walks up to Old Gobbleknees and asks, “Why do you come here every year?”',
  '“Pies,” sighs Old Gobbleknees. “We smell pies, but nobody ever invites us. We’d like a thistle pie, really.”',
  'So {name} has an idea. A stone table from Granita, wooden benches from Chipley, woolly bibs from Fluffina. A goat picnic!',
  'Step five: pass the thistle pie. Stone, wood and wool are all best, {name}, when they work together. Tap, tap. “Solid.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'How to keep goats out of a village, by {name}. Step one: know the problem. Every year, the Chompington goats come down the crater to the Pie Fair, and they eat everything. Even the tablecloths.',
  'Step two: ask the experts. Granita Flagstone, the dusty badger builder, taps the table with her little hammer. Tap, tap. “Solid. Build a stone wall. Nothing beats stone!”',
  'Chipley Notchwood, the beaver carpenter, measures the table twice. “Wood! Nothing beats wood!” Fluffina Purl, the sheep, never stops knitting, even while talking. “Wool! Nothing beats wool!”',
  '“Stone!” “Wood!” “Wool!” Mayor Gabbleneck the goose honks and flaps, and can’t choose, so they build all three. Chipley measures every plank twice, so his fence has big gaps.',
  'Step three: wait for the goats. Do not wait long. Here comes Old Gobbleknees Chompington, with a beard to his knees and a bib round his neck, and his whole hungry herd!',
  'CRUNCH! The goats nibble the wooden fence, plank by plank, straight through the gaps. “I measured that TWICE!” wails Chipley, measuring the last little stump, just to check.',
  'MUNCH! The goats slurp up the woolly wall like candy floss. Fluffina has knitted so much of her own fleece that she’s nearly bald, and shivering. She knits faster.',
  'Tap, tap. “Solid,” says Granita proudly. But goats are amazing climbers, with grippy hooves for steep rocks. Hop, skip, hop! They bounce right over the stone wall. Granita taps a goat. “Also solid.”',
  'This step was not in the plan. While the grown-ups argue, {name} walks right up to Old Gobbleknees and asks a simple question: “Why do you come here every year?”',
  '“Pies,” sighs Old Gobbleknees. “We smell the pies every year, but nobody ever invites us. We don’t even like apple pie. We’d like a thistle pie, really. With a nice crunchy crust.”',
  'So {name} has an idea that uses everybody. A stone table from Granita, wooden benches from Chipley, woolly bibs from Fluffina, and a big thistle pie, just outside the village. A goat picnic!',
  'Step five: pass the thistle pie. Everyone thinks their own thing is best, {name}, but the best plan uses everybody’s. Granita taps the pie. Tap, tap. “Solid.” A goat eats her hammer.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'How to keep goats out of a village, by {name}. Step one: know the problem. Every year, the Chompington goats come down the side of the moon crater to the Pie Fair, and they eat everything. Even the tablecloths.',
  'Step two: ask the experts. Granita Flagstone, the dusty badger builder, taps the table with her little hammer. Tap, tap. “Solid. Build a big stone wall. Nothing in the world beats stone!”',
  'Chipley Notchwood, the beaver carpenter, measures the table twice. “Wood! Nothing beats wood!” Fluffina Purl, the sheep, never stops knitting, even while she talks. “Wool! Nothing beats a lovely woolly wall!”',
  '“Stone!” “Wood!” “Wool!” Mayor Gabbleneck the goose honks and flaps, and can’t choose, so they build all three. Chipley measures every single plank twice, so his fence is only half finished and has big gaps.',
  'Step three: wait for the goats. Do not wait long. Here comes Old Gobbleknees Chompington, with a beard down to his knobbly knees and a bib round his neck, and his whole hungry herd behind him!',
  'CRUNCH! The goats nibble the wooden fence, plank by plank, straight through the gaps. “I measured that TWICE!” wails Chipley, measuring the very last little stump, just to check it again.',
  'MUNCH! The goats slurp up the woolly wall like candy floss. Fluffina has knitted so much of her own fleece that she’s nearly bald, and shivering in the breeze. So she knits faster.',
  'Tap, tap. “Solid,” says Granita proudly. But goats are amazing climbers, with grippy, bendy hooves made for steep rocks. Hop, skip, hop! They bounce right over the stone wall. Granita taps a goat. “Also solid.”',
  'This step was not in the plan. While the grown-ups argue about whose wall was best, {name} walks right up to Old Gobbleknees and asks a simple question nobody else asked: “Why do you come here every year?”',
  '“Pies,” sighs Old Gobbleknees, chewing a bit of fence. “We smell the pies every year, but nobody ever invites us. We don’t even like apple pie. We’d like a thistle pie, really. With a nice crunchy crust.”',
  'So {name} has an idea that uses everybody. A stone table from Granita, wooden benches from Chipley, woolly bibs from Fluffina, and a giant thistle pie, just outside the village. A proper goat picnic!',
  'Step five: pass the thistle pie. Everyone thinks their own thing is the best, {name}, but the best plan uses everybody’s. Granita taps the pie. Tap, tap. “Solid.” Then a goat eats her hammer. That was not in the plan either.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'How to keep goats out of a village, by {name}. Step one: know the problem. Every year, the Chompington goats come trotting down the side of the moon crater to the Little Pudding Pie Fair, and they eat everything. Even the tablecloths.',
  'Step two: ask the experts. Granita Flagstone, the dusty badger builder, taps the meeting table with her little hammer. Tap, tap. “Solid. Build a big, thick stone wall. Nothing in the whole world beats stone!”',
  'Chipley Notchwood, the beaver carpenter, measures the table twice, then the mayor, twice. “Wood! Nothing beats wood!” Fluffina Purl, the sheep, never stops knitting, even while she talks. “Wool! Nothing beats a lovely, cosy woolly wall!”',
  '“Stone!” “Wood!” “Wool!” Mayor Gabbleneck the goose honks and flaps and simply can’t choose, so they build all three. Chipley measures every single plank twice, so by the end his fence is only half finished and full of big gaps.',
  'Step three: wait for the goats. Do not wait long. Here comes Old Gobbleknees Chompington, with a beard down to his knobbly knees and a stained bib round his neck, and his whole hungry, clattering herd behind him!',
  'CRUNCH! The goats nibble the wooden fence, plank by plank, straight through the gaps, like a row of biscuits. “I measured that TWICE!” wails Chipley, measuring the very last little stump, just to check it again.',
  'MUNCH! The goats slurp up the woolly wall like pink candy floss. Fluffina has knitted so much of her own fleece that she’s nearly bald, and shivering in the moon breeze. So, naturally, she knits faster.',
  'Tap, tap. “Solid,” says Granita proudly. But goats are amazing climbers, with grippy, bendy hooves made for steep mountain rocks. Hop, skip, hop! They bounce right over the stone wall. Granita taps a goat on the head. “Also solid.”',
  'This step was not in the plan. While the grown-ups argue about whose wall was the best, {name} walks right up to Old Gobbleknees and asks a simple question that nobody else had thought of: “Why do you come here every year?”',
  '“Pies,” sighs Old Gobbleknees, chewing a bit of fence. “We smell the pies every year, but nobody ever invites us. And between you and me, we don’t even like apple pie. We’d like a thistle pie, really. With a nice crunchy crust.”',
  'So {name} has an idea that uses everybody’s favourite thing. A stone table from Granita, wooden benches from Chipley, woolly bibs from Fluffina, and a giant thistle pie, set out just beyond the village. A proper goat picnic!',
  'Step five: pass the thistle pie. Everyone thinks their own thing is the very best, {name}, but the best plan listens to everybody. Granita taps the pie. Tap, tap. “Solid.” Then a goat eats her hammer. That was not in the plan either.',
];

export default {
  id: 'how-to-keep-the-chompington-goats-out',
  title: 'How to Keep the Chompington Goats Out (Step One: Argue)',
  mood: 'daytime',
  genre: 'fablesTogether',
  voice: 'how-to',
  touches: ['pile-up', 'silly-food', 'kind-heroes'],
  source: { tale: 'The Three Tradesmen', origin: 'Aesop’s Fables (Townsend no. 117)' },
  blurb:
    'A badger says stone, a beaver says wood, and a sheep who knits her own fleece says wool. The goats eat two of the walls and hop over the third. {name} skips to the step nobody wrote down: ask the goats.',
  lesson: 'Everyone thinks their own idea is best, but the best plan listens to everybody.',
  artStyle:
    'Busy, funny risograph-style pictures with grainy ink texture and slightly off-register colour layers, laid out like a handmade instruction booklet with big numbered step labels, dotted arrows and little diagrams. Palette: moon-dust grey, pie-crust orange, thistle purple, wood brown, and fluffy pink for wool. Little Pudding is a cosy village of round stone cottages inside a shallow moon crater, with bunting, a striped pie tent and long trestle tables of pies; the crater rim rises steeply behind it, and the round blue Earth hangs in the black sky. Granita Flagstone is a stout grey-and-white badger with a dusty canvas apron and a tiny silver hammer she taps on everything. Chipley Notchwood is a chubby brown beaver with big orange teeth and a yellow tape measure always half pulled out. Fluffina Purl is a plump cream sheep with huge pink fluffy wool that gets smaller every page as she knits it away, until she is nearly bald and shivering, with clacking knitting needles. Mayor Gabbleneck is a white goose with a gold chain and a very long list. Old Gobbleknees Chompington is a shaggy grey billy goat with a beard down to his knobbly knees and a stained bib; his herd are small, bouncy goats of brown, white and black, always chewing something.',
  scenes: [
    'Title-page style “STEP ONE” label: the moon-crater village of Little Pudding with its pie tent; the child holding a clipboard; on the crater rim, a row of goat silhouettes licking their lips.',
    '“STEP TWO” label: a meeting at a long table; Granita the badger tapping it with her little hammer, a speech bubble with a stone.',
    'Chipley the beaver measuring the table (and the mayor) with a tape measure; Fluffina the sheep knitting furiously, speech bubbles with wood and wool.',
    'Three walls going up at once: a half-finished wooden fence full of gaps, a thick stone wall, and a pink woolly wall; the goose mayor flapping; Fluffina a little less fluffy.',
    '“STEP THREE” label: the herd of goats streaming down the crater side, led by Old Gobbleknees in his bib.',
    'Goats munching the wooden fence like biscuits; Chipley measuring the last stump with a horrified face.',
    'Goats slurping the pink woolly wall like candy floss; Fluffina, now nearly bald and shivering, knitting faster.',
    'Goats bouncing over the stone wall with springy hooves and motion lines; Granita tapping a goat’s head with her hammer.',
    'A crossed-out “STEP FOUR” label with “NOT IN THE PLAN” scribbled beside it; the child kneeling to talk with Old Gobbleknees while the grown-ups argue behind.',
    'Old Gobbleknees sighing, a thought bubble of a purple thistle pie with a crunchy crust; the herd nodding.',
    'Everyone building together: a stone table, wooden benches, pink woolly bibs on goats, a giant purple thistle pie outside the village.',
    '“STEP FIVE” label: the goat picnic; Granita tapping the pie, a goat chewing her hammer, Chipley measuring slices, Fluffina in a knitted jumper; the child passing the pie.',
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
      ask: 'Which wall should {name} help build?',
      options: [
        {
          icon: '🪨',
          label: 'The stone wall',
          line: '{name} carries stones for Granita. Tap, tap. Then…',
        },
        {
          icon: '🪵',
          label: 'The wooden fence',
          line: '{name} holds the tape for Chipley. Twice. Then…',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} invite the goats?',
      options: [
        {
          icon: '🎶',
          label: 'Call them over',
          line: '{name} calls, “Goats, goats, come and eat with us!”',
        },
        {
          icon: '🪧',
          label: 'Paint a sign',
          line: '{name} paints a sign: GOATS WELCOME. PIE THIS WAY.',
        },
      ],
    },
  ],
} satisfies StarterStory;
