import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, Sami! Hello, {name}!',
  'Hurry! Hurry!',
  'Skates? Wobble!',
  'Crash! Oops.',
  'Rush, rush, rush!',
  'Sleepy friends.',
  'Sami sees a bud.',
  'Shh… quiet.',
  'Moonflower! Ooh!',
  'Slow hop… snore!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, Lumi and Dream go to the forest. They meet Sami the sloth. Sami does everything very slowly.',
  'Tonight a special flower will open. Everyone is getting ready. “Hurry up, Sami!” they say.',
  'Sami wants to be fast. So Sami puts on roller skates. Wobble, wobble, whoosh!',
  'CRASH! Sami rolls into the lanterns and knocks them down. Then Sami lands in a holly bush! “Sorry,” says Sami, very slowly.',
  'Now everyone rushes to fix the lanterns. They run and run!',
  'They rush so much that they get very tired. They all fall asleep! Snore! But Sami doesn’t.',
  'Sami is awake and looks slowly around. The flower starts to move!',
  '“Shh, it only opens when it’s quiet,” says Sami. {name} helps wake everyone up, very softly.',
  'Slowly, slowly, the flower opens. It glows like the moon! And Sami was the one who saw it start.',
  'Now everyone wants to be slow like Sami. Dream hops so slowly that she falls asleep!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny visit the forest, where Sami the sloth lives. Sami does everything very slowly.',
  'Tonight is the Moonflower Night. Everyone is busy getting ready. “Hurry up, Sami!” they shout.',
  'Sami wants to help. So Sami puts on roller skates to go faster. Wobble, wobble, whoosh!',
  'CRASH! Sami rolls into the lantern stand. Lanterns bounce everywhere. “Sorry,” says Sami, very slowly, upside down in a holly bush.',
  'Everyone rushes even faster. Squirrels zoom, rabbits race and birds flap about, fixing everything.',
  'By midnight, they have rushed so much that they all fall fast asleep. Snore! Everyone except Sami.',
  'Sami is wide awake, watching slowly. Sami notices the moonflower bud is starting to wiggle.',
  '“It opens when it’s quiet,” whispers Sami. {name} tiptoes around, waking everyone with gentle taps.',
  'Slowly, slowly, the moonflower opens, glowing silver. Everyone gasps. Sami was the only one who noticed!',
  'Now everyone wants to be slow like Sami. Dream tries a slow hop, and falls asleep in the middle of it!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny visit the forest, where Sami the sloth lives. Sami eats slowly, talks slowly and blinks slowly. Sami even smiles slowly.',
  'Tonight is Moonflower Night, when the rarest flower in the forest opens. Everyone is busy getting ready. “Hurry up, Sami!” they shout. “Hurry, hurry, hurry!”',
  'Sami wants to help, so Sami borrows a pair of roller skates to go faster. Wobble, wobble… WHOOSH! Off Sami goes, arms flapping, down the forest path.',
  'CRASH! Sami rolls straight into the lantern stand. Lanterns bounce off in every direction. “Sorr… eee,” says Sami, very slowly, upside down in a bush.',
  'So everyone rushes even faster to fix things. Squirrels zoom, rabbits race and birds flap about with paper chains. Nobody stops. Nobody even looks up.',
  'By midnight, everyone has rushed so much that they’re completely worn out. One by one, they flop down and fall fast asleep. Snore! Everyone except Sami.',
  'Sami is wide awake, hanging from a branch, watching slowly, the way sloths do. Sami notices something tiny. The moonflower bud is starting to wiggle!',
  '“It only opens when it’s quiet,” whispers Sami. {name} helps tiptoe around, waking everyone with the softest taps. “Shh. Don’t rush. Just watch.”',
  'Slowly, slowly, the moonflower opens, glowing silver like a little moon. Everyone gasps. They would have missed it! “Sami,” says {name}, “you notice the best things.”',
  'Now everyone wants to be slow like Sami. The squirrels try slow-motion running. And Dream tries a very slow hop, and falls asleep right in the middle of it!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny visit the deep green forest, where Sami the sloth lives. Sami eats slowly, talks slowly and blinks slowly. Sami even smiles slowly, which takes about a minute.',
  'Tonight is Moonflower Night, when the rarest flower in the whole forest opens for just a little while. Everyone is busy getting ready. “Hurry up, Sami!” they shout. “Hurry, hurry, hurry!”',
  'Sami really wants to help, so Sami borrows a pair of roller skates to go faster. Wobble, wobble… WHOOSH! Off Sami goes, arms flapping like windmills, zooming down the forest path.',
  'CRASH! Sami rolls straight into the lantern stand. Lanterns bounce and roll off in every direction. “Sorr… eee,” says Sami, very slowly, hanging upside down in a holly bush.',
  'So everyone rushes even faster to fix things. Squirrels zoom up and down trees, rabbits race back and forth and birds flap about with paper chains. Nobody stops. Nobody even looks up at the sky.',
  'By midnight, everyone has rushed around so much that they’re completely worn out. One by one, they flop down on the moss and fall fast asleep. Snore! Snore! Everyone except Sami.',
  'Sami is wide awake, hanging from a branch, watching slowly, the way only sloths can. And Sami notices something very tiny. The moonflower bud is starting to wiggle and stretch!',
  '“It only opens when it’s quiet and calm,” whispers Sami. {name} helps, tiptoeing around and waking everyone with the softest little taps. “Shh. Don’t rush. Just watch.”',
  'Slowly, slowly, the moonflower opens, glowing silver like a little moon fallen into the forest. Everyone gasps. They would have missed it! “Sami,” says {name}, “being slow means you notice the best things.”',
  'Now everyone wants to be slow like Sami. The squirrels try slow-motion running, which looks very silly. And Dream tries a very, very slow hop, and falls asleep right in the middle of it!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny visit the deep green forest, where Sami the sloth lives high in a fig tree. Sami eats slowly, talks slowly and blinks slowly. Sami even smiles slowly, which takes about a minute from start to finish.',
  'Tonight is Moonflower Night, when the rarest flower in the whole forest opens for just a little while. Everyone is busy getting ready, hanging lanterns and baking berry pies. “Hurry up, Sami!” they shout. “Hurry, hurry, hurry!”',
  'Sami really, truly wants to help, so Sami borrows a pair of shiny roller skates to go faster. Wobble, wobble… WHOOSH! Off Sami goes, long arms flapping like windmills, zooming down the bumpy forest path.',
  'CRASH! Sami rolls straight into the lantern stand. Lanterns bounce and roll off in every direction, and one lands on a surprised hedgehog. “Sorr… eee,” says Sami, very slowly, hanging upside down in a holly bush.',
  'So everyone rushes even faster to fix things. Squirrels zoom up and down trees, rabbits race back and forth and birds flap about trailing paper chains. Nobody stops. Nobody even looks up at the sky, or at each other.',
  'By midnight, everyone has rushed around so much that they’re completely, utterly worn out. One by one, they flop down on the soft moss and fall fast asleep. Snore! Snore! Snore! Everyone, that is, except Sami.',
  'Sami is wide awake, hanging peacefully from a branch, watching slowly, the way only sloths can. And Sami notices something very, very tiny that nobody else would see. The moonflower bud is starting to wiggle and stretch!',
  '“It only opens when it’s quiet and calm,” whispers Sami. “That’s why it never opened while everyone was rushing.” {name} helps, tiptoeing around and waking everyone with the softest little taps. “Shh. Don’t rush. Just watch.”',
  'Slowly, slowly, the moonflower opens, glowing silver like a little moon that has fallen into the forest. Everyone gasps. They would have missed it completely! “Sami,” says {name}, “being slow means you notice the very best things.”',
  'Now everyone wants to be slow like Sami. The squirrels try slow-motion running, which looks extremely silly. The birds try slow-motion flapping and land on their bottoms. And Dream tries a very, very slow hop, and falls asleep right in the middle of it!',
];

export default {
  id: 'sloth-who-was-told-to-hurry',
  title: 'The Sloth Who Was Always Told to Hurry',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'Everyone in the forest keeps telling Sami the sloth to hurry up. So Sami tries roller skates. CRASH! But on Moonflower Night, being slow turns out to be a superpower.',
  lesson: 'Everyone has their own pace, and going slowly helps you notice wonderful things.',
  artStyle:
    'Lush, gently funny picture-book art in rich watercolor and gouache with dramatic tall-forest perspectives: a deep green rainforest with giant fig trees, a sweet smiling sloth wobbling on shiny roller skates with arms flapping like windmills, lanterns bouncing everywhere, a sloth upside down in a holly bush, squirrels and birds rushing with paper chains, everyone asleep on soft moss at midnight, a tiny silver moonflower bud slowly opening and glowing like a fallen moon, squirrels running in slow motion. Deep jungle greens, moss, lantern gold and moonlit silver. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Warm, funny and calm.',
  scenes: [
    'A deep green forest; the child, Lumi the orange fox and Dream the white bunny meeting a smiling sloth in a fig tree.',
    'Forest animals rushing to prepare Moonflower Night, shouting “Hurry!” up at Sami.',
    'Sami wobbling on roller skates, arms flapping, zooming down the path.',
    'Sami crashing into the lantern stand; lanterns flying; Sami upside down in a holly bush.',
    'Squirrels, rabbits and birds rushing about with paper chains, never looking up.',
    'Midnight: everyone asleep on the moss; only Sami awake on a branch.',
    'Sami noticing a tiny moonflower bud starting to wiggle.',
    'The child tiptoeing around, gently waking sleeping animals.',
    'The moonflower opening, glowing silver; everyone gasping.',
    'Squirrels running in slow motion; Dream falling asleep mid-hop.',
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
      ask: 'What should {name} help Sami with: pulling Sami out of the bush, or picking up the lanterns?',
      options: [
        {
          icon: '🌿',
          label: 'Out of the bush',
          line: '{name} gently helps Sami out of the holly bush. “Thank… you,” says Sami.',
        },
        {
          icon: '🏮',
          label: 'Pick up lanterns',
          line: '{name} picks up the lanterns while Sami slowly climbs out of the bush.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'Should {name} stay awake with Sami: watching the stars, or listening to the night sounds?',
      options: [
        {
          icon: '✨',
          label: 'Watch the stars',
          line: '{name} lies back and watches the stars slowly twinkle, next to Sami.',
        },
        {
          icon: '🦉',
          label: 'Listen to the night',
          line: '{name} listens to owls and crickets, slowly and quietly, next to Sami.',
        },
      ],
    },
  ],
} satisfies StarterStory;
