import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Princess Hazel! Muddy boots!',
  '“No mud today!” Sigh.',
  'CROAK! The peacock jumps!',
  'Scrub! A puffy dress. Ouch!',
  'Tiny steps. Trip!',
  'The peacock takes the crown!',
  'Up the tree! Oh no!',
  'Boots on! Climb, climb!',
  '“Croak!” says {name}.',
  'CROAK! Drop! Catch!',
  'Hooray, Hazel!',
  'Puddle jump! Splash!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Princess Hazel likes to climb trees and jump in puddles. She always wears her muddy boots. {name} and Luna the wolf pup play with her every day.',
  'Tonight there’s a big party at the castle. It’s called a ball. “You have to stay clean today!” says Lady Prim, her teacher. Hazel is sad. She loves mud!',
  'Hazel finds a frog by the pond. CROAK! The Queen’s peacock jumps and drops a spoon. He took it from the kitchen! “He likes to take shiny things,” says {name}. “But he’s scared of frogs!”',
  'Oh no! Hazel got all muddy at the pond. Lady Prim gives her a bath. Then Hazel puts on a big dress and little glass shoes. They’re too small. Ouch!',
  'At the ball, Hazel tries to walk like a princess. She takes very small steps. But her dress is too long, and she trips on it. Oops!',
  'Then the peacock comes in. He sees the Queen’s shiny crown, and he takes it! He flies up to the top of a very tall tree.',
  '“My crown!” says the Queen. The knights try to climb the tree. But their metal clothes are too heavy. Clank, clank! They slide back down.',
  '“I can climb trees!” says Hazel. She takes off the glass shoes and puts on her muddy boots. Up, up, up she goes!',
  'But the peacock hops up higher. Hazel can’t reach him! Then {name} remembers what he’s scared of. “Hazel! Make a sound like a frog!”',
  '“CROAK!” says Hazel. The peacock thinks there’s a frog in the tree! He jumps, and he drops the crown. Hazel catches it!',
  'Hazel gives the crown back to the Queen. Everyone cheers! “A princess can climb trees, too,” says Lady Prim, and she smiles.',
  'The Queen gives Hazel new gold rain boots. And now there’s a new dance at every ball. Everyone jumps in puddles! Splash!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Princess Hazel doesn’t like frilly dresses. She likes climbing trees, catching frogs and jumping in puddles in her muddy boots. {name} and Luna the wolf pup are her adventure friends.',
  'But tonight is the Royal Ball. “No mud today, Princess!” says Lady Prim, who teaches manners. Hazel sighs the biggest sigh in the whole castle.',
  'At the pond, Hazel scoops up a frog. CROAK! The royal peacock nearby jumps so high that he drops the silver spoon he stole from the kitchen. {name} giggles. “That peacock is scared of croaks!”',
  'Then Lady Prim finds them, muddy from head to toe. Scrub, scrub, scrub! Hazel is squeezed into a puffy pink gown and tiny glass shoes that pinch her toes.',
  'At the ball, Hazel tries to be dainty. Tiny steps. Tiny sips. Tiny bows. Then she trips on her long gown and lands in a curtsy. Oops!',
  'Then the royal peacock struts into the ballroom. He spots the Queen’s sparkly crown, snatches it, and flies out to the top of the tallest tree in the garden! That peacock can never resist anything shiny.',
  'The knights try to climb the tree, but their armor goes CLANK, CLANK, and they slide back down. “My crown!” cries the Queen.',
  'Hazel kicks off the pinchy glass shoes, pulls on her muddy boots and climbs up the tree, branch by branch, as quick as a squirrel.',
  'But the peacock hops higher and higher. Then {name} remembers the pond. “Hazel! Croak like a frog!”',
  'Hazel takes a big breath. “CROOOAK!” The peacock jumps in fright and drops the crown. Hazel catches it in one hand!',
  'She climbs down and gives the Queen her crown. Everyone cheers. Even Lady Prim smiles. “Perhaps a princess can be all kinds of things.”',
  'Now Hazel has a pair of golden royal rain boots, and every ball has a brand-new dance: the Puddle Jump! Splash!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Princess Hazel doesn’t like frilly dresses or sitting still. She likes climbing trees, catching frogs and jumping in the biggest puddles in her muddy boots. {name} and Luna the wolf pup are her adventure friends.',
  'But tonight is the Royal Ball. “No mud today, Princess!” says Lady Prim, who teaches manners and always carries a hankie. Hazel sighs the biggest sigh in the whole castle.',
  'Down at the pond, Hazel scoops up a fat green frog. CROAK! The royal peacock nearby jumps so high that he drops the silver spoon he stole from the kitchen. {name} giggles. “That peacock is scared of croaks!”',
  'Then Lady Prim finds them, muddy from head to toe. Scrub, scrub, scrub! Hazel is squeezed into a puffy pink gown with seven bows and tiny glass shoes that pinch her toes.',
  'At the ball, Hazel tries very hard to be dainty. Tiny steps. Tiny sips. Tiny bows. Then she trips on her long gown and lands in a very surprising curtsy. Oops!',
  'Then the royal peacock struts into the ballroom. He spots the Queen’s sparkly crown, snatches it right off her head, and flies out to the top of the tallest tree in the garden!',
  'The knights try to climb the tree, but their heavy armor goes CLANK, CLANK, CLANK, and they slide right back down. “My crown!” cries the Queen. “My great-great-grandmother’s crown!”',
  'Hazel kicks off the pinchy glass shoes, pulls on her muddy boots, hitches up her gown and climbs up the tree, branch by branch, as quick as a squirrel.',
  'But the peacock just hops higher and higher, out of reach. Then {name} remembers the frog at the pond. “Hazel! Croak like a frog! A big one!”',
  'Hazel takes a deep breath. “CROOOOAK!” The peacock jumps in fright and drops the crown. Hazel catches it in one hand, without even wobbling!',
  'She climbs down and gives the Queen her crown, with a curtsy that is only a little bit muddy. Everyone cheers. Even Lady Prim smiles. “Perhaps a princess can be all kinds of things.”',
  'Now Hazel has a pair of golden royal rain boots, and every ball has a brand-new dance that everyone loves: the Puddle Jump! Splash!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Princess Hazel doesn’t like frilly dresses or sitting still. She likes climbing trees, catching frogs and jumping in the biggest puddles she can find in her muddy boots. {name} and Luna the wolf pup are her adventure friends.',
  'But tonight is the Royal Ball. “No mud today, Princess!” says Lady Prim, who teaches manners and always carries a lacy hankie. Hazel sighs the biggest sigh in the whole castle.',
  'Down at the pond, Hazel scoops up a fat green frog. CROAK! The royal peacock nearby jumps so high that he drops the silver spoon he stole from the kitchen. {name} giggles. “That peacock is scared of croaks!”',
  'Then Lady Prim finds them, muddy from head to toe. Scrub, scrub, scrub! Hazel is squeezed into a puffy pink gown with seven bows and tiny glass shoes that pinch her toes terribly.',
  'At the ball, Hazel tries very hard to be dainty. Tiny steps. Tiny sips. Tiny bows. Then she trips on her long gown and lands in a very surprising curtsy, right in front of a duke. Oops!',
  'Then the royal peacock struts into the ballroom. He spots the Queen’s sparkly crown, snatches it right off her head, and flies out of the window to the top of the tallest tree in the garden!',
  'The knights try to climb the tree, but their heavy armor goes CLANK, CLANK, CLANK, and they slide right back down. “My crown!” cries the Queen. “My great-great-grandmother’s crown!”',
  'Hazel kicks off the pinchy glass shoes, pulls on her muddy boots, hitches up her puffy gown and climbs up the tree, branch by branch, as quick as a squirrel.',
  'But the peacock just hops higher and higher, out of reach. Then {name} remembers the frog at the pond this morning. “Hazel! Croak like a frog! A really big one!”',
  'Hazel takes a deep breath. “CROOOOAK!” The peacock jumps in fright and drops the crown. Hazel catches it in one hand, without even wobbling on her branch!',
  'She climbs down and gives the Queen her crown, with a curtsy that is only a little bit muddy. Everyone cheers. Even Lady Prim smiles. “Perhaps a princess can be all kinds of things.”',
  'Now Hazel has a pair of golden royal rain boots, and every ball has a brand-new dance that everyone loves, even Lady Prim: the Puddle Jump! Splash!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Princess Hazel doesn’t like frilly dresses or sitting still. She likes climbing trees, catching frogs and jumping in the biggest puddles she can find in her muddy boots. {name} and Luna the wolf pup are her adventure friends, and they always have leaves in their hair.',
  'But tonight is the Royal Ball. “No mud today, Princess!” says Lady Prim, who teaches manners and always carries a lacy hankie. “Not one speck!” Hazel sighs the biggest sigh in the whole castle.',
  'Down at the pond, Hazel scoops up a fat green frog. CROAK! The royal peacock nearby jumps so high that he drops the silver spoon he stole from the kitchen. {name} giggles. “That peacock is scared of croaks!”',
  'Then Lady Prim finds them, muddy from head to toe. Scrub, scrub, scrub! Hazel is squeezed into a puffy pink gown with seven bows and tiny glass shoes that pinch her toes terribly.',
  'At the ball, Hazel tries very hard to be dainty. Tiny steps. Tiny sips. Tiny bows. Then she trips on her long gown and lands in a very surprising curtsy, right in front of a very surprised duke. Oops!',
  'Then the royal peacock struts into the ballroom, tail feathers fanned out. He spots the Queen’s sparkly crown, snatches it right off her head, and flies out of the window to the top of the tallest tree in the garden!',
  'The knights try to climb the tree, but their heavy armor goes CLANK, CLANK, CLANK, and they slide right back down into a heap. “My crown!” cries the Queen. “My great-great-grandmother’s crown!”',
  'Hazel kicks off the pinchy glass shoes, pulls on her muddy boots, hitches up her puffy gown and climbs up the tree, branch by branch, as quick and sure as a squirrel.',
  'But the peacock just hops higher and higher, always just out of reach. Then {name} remembers the frog at the pond this morning. “Hazel! Croak like a frog! A really, really big one!”',
  'Hazel takes a deep breath. “CROOOOAK!” The peacock jumps in fright and drops the crown. Hazel catches it in one hand, without even wobbling on her branch, and the whole ballroom gasps.',
  'She climbs down and gives the Queen her crown, with a curtsy that is only a little bit muddy. Everyone cheers. Even Lady Prim smiles and dabs her eyes with her hankie. “Perhaps a princess can be all kinds of things.”',
  'Now Hazel has a pair of golden royal rain boots, and every ball has a brand-new dance that everyone loves, even Lady Prim: the Puddle Jump! Splash, splash, splash!',
];

export default {
  id: 'princess-who-loved-muddy-boots',
  title: 'The Princess Who Loved Muddy Boots',
  mood: 'daytime',
  genre: 'sparkle',
  blurb:
    'Princess Hazel loves trees, frogs and puddles, not puffy gowns. But at the Royal Ball, the peacock steals the Queen’s crown, and only a muddy-boots princess (and a clever croak from {name}) can save the day.',
  lesson:
    'Be yourself; there are all kinds of ways to be a princess, and the things that make you different can help everyone.',
  artStyle:
    'Dreamy, sparkly picture-book art in glowing watercolor and gouache with a soft galaxy shimmer: a pastel castle with a lily pond and a tall garden tree, a spirited princess with leaves in her hair and big muddy boots, a puffy pink gown with seven bows and pinchy glass shoes, a fussy etiquette teacher with a lacy hankie, a proud royal peacock with fanned tail feathers, a sparkly queen’s crown, knights in clanky armor, a glittering ballroom, funny and joyful. Luna is a small grey wolf pup with a glowing gold star on her head and kind eyes.',
  scenes: [
    'Princess Hazel jumping in a puddle in muddy boots with the child and Luna.',
    'Lady Prim wagging a finger: “No mud today!” Hazel sighing.',
    'Hazel holding a frog; the peacock leaping and dropping a silver spoon; the child giggling.',
    'Lady Prim scrubbing; Hazel squeezed into a puffy gown and glass shoes.',
    'Hazel tripping into a surprising curtsy in the ballroom.',
    'The peacock snatching the Queen’s crown and flying to the tallest tree.',
    'Knights in armor sliding down the tree in a heap; the Queen dismayed.',
    'Hazel in her gown and muddy boots climbing the tree like a squirrel.',
    'The child calling up from below: “Croak like a frog!”',
    'Hazel croaking; the peacock dropping the crown; Hazel catching it.',
    'Hazel returning the crown; everyone cheering; Lady Prim dabbing her eyes.',
    'Everyone at the ball doing the Puddle Jump in rain boots.',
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
      ask: 'What should {name} and Hazel do at the pond before the ball: skip stones, or look for frogs?',
      options: [
        {
          icon: '🪨',
          label: 'Skip stones',
          line: '{name} skips a stone, plip, plip, plip! Then Hazel spots something green…',
        },
        {
          icon: '🐸',
          label: 'Look for frogs',
          line: '{name} peeks under a lily pad. Then Hazel spots something green…',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} run and fetch for Hazel: her muddy boots, or her climbing gloves?',
      options: [
        {
          icon: '🥾',
          label: 'Muddy boots',
          line: '{name} runs and fetches Hazel’s muddy boots from the hall. Hazel grins.',
        },
        {
          icon: '🧤',
          label: 'Climbing gloves',
          line: '{name} runs and fetches Hazel’s climbing gloves, and her boots too. Hazel grins.',
        },
      ],
    },
  ],
} satisfies StarterStory;
