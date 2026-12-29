import type { PageTexts, StarterStory } from './types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'It’s bath time. The bath is full of bubbles, and {name}’s toy pirate ship bobs on top. “I wish I were tiny,” says {name}. POP! {name}, Lumi the fox and Dream the bunny shrink, and land right on the deck!',
  'A rubber duck in a pirate hat waddles up. “Ahoy! I’m Captain Quack,” he says. He points to a map drawn in soap on the tiles. X marks Soap Dish Island. “There be treasure there!”',
  'So they set sail across the bubbly sea. Bubble mountains float by. Plink! A drop from the tap makes a giant splash, and the ship rocks up and down. “Hold on!” cries Captain Quack.',
  'They sail past Sponge Reef, a big yellow island full of holes. A toy whale swims up and squirts a fountain, just to say hello. Dream giggles so much she nearly falls over.',
  'At last they reach Soap Dish Island. They climb up the slippery soap, slip, slide, whoops, and try again. Lumi pushes, Dream pulls, and {name} reaches the top first!',
  'Under the bar of soap, something shines. It’s a tiny golden starfish, {name}’s toy that went missing ages ago! “Treasure!” shouts Captain Quack. “Yo ho ho!”',
  'Then, glug! The plug wobbles loose. The water starts to spin, round and round, in a giant whirlpool. The pirate ship is pulled toward the drain! “Abandon ship?” squeaks Dream.',
  'But {name} notices the plug’s little chain, floating right beside the ship. “The anchor!” says {name}. They throw it, hook the chain, and all pull together. Pop! The plug goes back in.',
  'The water goes calm again. They sail home across the bubbles, singing pirate songs. “I wish I were big again,” says {name}. POP! There’s {name}, sitting in the bath as usual.',
  'A grown-up calls, “Time to get out!” {name} climbs out into a warm fluffy towel, holding the golden starfish. Captain Quack seems to wink. And on the tap hangs a tiny pirate flag made of soap.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'It’s bath time. The bath is full of foamy bubbles, and {name}’s toy pirate ship bobs on top. “I wish I were tiny,” says {name}. POP! {name}, Lumi the fox and Dream the bunny shrink smaller than a thumb, and land right on the deck!',
  'A rubber duck in a pirate hat waddles up and salutes. “Ahoy, me hearties! I’m Captain Quack,” he says. He points to a map drawn in soap on the tiles. X marks Soap Dish Island. “There be treasure there!”',
  'So they set sail across the bubbly sea. Bubble mountains float past, shining like rainbows. Plink! A drop from the tap makes a giant splash, and the ship rocks up and down. “Hold on tight!” cries Captain Quack.',
  'They sail past Sponge Reef, a big yellow island full of holes and tunnels. A toy whale swims up and squirts a tall fountain, just to say hello. Dream giggles so much she nearly topples over.',
  'At last they reach Soap Dish Island. They climb up the slippery bar of soap, slip, slide, whoops, and try again. Lumi pushes from below, Dream pulls from above, and {name} reaches the top first!',
  'Under the bar of soap, something shines. It’s a tiny golden starfish, the toy {name} lost ages and ages ago! “Treasure!” shouts Captain Quack, flapping his wings. “Yo ho ho!”',
  'Then, glug! The plug wobbles loose. The water starts to spin, round and round, faster and faster, in a giant whirlpool. The pirate ship is pulled toward the drain! “Abandon ship?” squeaks Dream.',
  'But {name} notices the plug’s little chain, floating right beside the ship. “The anchor!” says {name}. They throw the anchor, hook the chain, and all pull together, heave-ho! Pop! The plug goes back in.',
  'The water goes calm and still again. They sail home across the bubbles, singing pirate songs. “I wish I were big again,” says {name}. POP! There’s {name}, sitting in the bath just like always.',
  'A grown-up calls, “Time to get out!” {name} climbs into a warm, fluffy towel, still holding the golden starfish. Captain Quack seems to wink. And on the tap hangs a tiny pirate flag made of soap.',
];

/** Ages 6-7 at the hardest level and ages 8-9 at the middle level share these words. */
const sixToSevenChallenging: PageTexts = [
  'It’s bath time. The bath is full to the brim with foamy bubbles, and {name}’s toy pirate ship bobs on top. “I wish I were tiny enough to sail it,” says {name}. POP! {name}, Lumi the fox and Dream the bunny shrink smaller than a thumb, and land with a bump right on the deck!',
  'A rubber duck in a three-cornered pirate hat waddles up and salutes with one wing. “Ahoy, me hearties! I’m Captain Quack,” he says. He points to a map drawn in soap on the steamy tiles. X marks Soap Dish Island. “There be treasure there, or me name’s not Quack!”',
  'So they set sail across the bubbly sea. Bubble mountains float past, shining with rainbows. Plink! A single drop from the tap lands with a giant splash, and the ship rocks up and down like a seesaw. “Hold on tight, crew!” cries Captain Quack.',
  'They sail past Sponge Reef, a big yellow island full of holes and secret tunnels. A toy whale swims up and squirts a tall fountain into the air, just to say hello. Dream giggles so much that she nearly topples over the side.',
  'At last they reach Soap Dish Island. They try to climb up the slippery bar of soap, but slip, slide, whoops, they land in a heap. They try again. Lumi pushes from below, Dream pulls from above, and {name} reaches the top first!',
  'Under the bar of soap, something glints and shines. It’s a tiny golden starfish, the very toy {name} lost ages and ages ago! “Treasure!” shouts Captain Quack, flapping both wings. “Yo ho ho, and a bottle of bubble bath!”',
  'Then, glug, glug! The plug wobbles loose. The water starts to spin, round and round, faster and faster, into a giant whirlpool. The pirate ship is pulled toward the gurgling drain! “Should we abandon ship?” squeaks Dream, holding her ears.',
  'But {name} notices the plug’s little silver chain, floating right beside the ship. “The anchor!” says {name}. They throw the anchor, hook the chain, and all pull together, heave-ho, heave-ho! Pop! The plug slots back into place.',
  'The water goes calm and still again, and the bubbles settle like snow. They sail home slowly, singing pirate songs at the tops of their voices. “I wish I were big again,” says {name}. POP! There’s {name}, sitting in the bath just like always.',
  'A grown-up calls, “Time to get out!” {name} climbs into a warm, fluffy towel, still holding the golden starfish tight. Captain Quack, floating in the corner, seems to wink. And on the tap hangs a tiny pirate flag made entirely of soap.',
];

export default {
  id: 'pirate-ship-in-the-bathtub',
  title: 'The Pirate Ship in the Bathtub',
  mood: 'daytime',
  genre: 'adventure',
  blurb:
    'At bath time you wish you were tiny, and pop, you, Lumi and Dream land on your toy pirate ship! Captain Quack the rubber duck has a soap treasure map, and a whirlpool is coming.',
  lesson:
    'Even big, swirly problems can be fixed when you spot the right small thing and pull together.',
  artStyle:
    'Playful, splashy adventure picture-book art with exaggerated scale and dramatic low angles: a tiny toy pirate ship sailing a bathtub sea of giant rainbow bubbles, a rubber duck captain in a three-cornered pirate hat, a treasure map drawn in soap on steamy tiles, a towering tap dripping giant drops, a yellow sponge reef full of tunnels, a squirting toy whale, a slippery soap-bar island in a soap dish, a tiny golden starfish, a swirling whirlpool and a silver plug chain. Aqua blues, bubble rainbows and sunny yellows. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Silly, splashy and brave.',
  scenes: [
    'A bubbly bathtub: the child, Lumi the orange fox and Dream the white bunny shrinking with a pop and landing on a toy pirate ship.',
    'Captain Quack the rubber duck in a pirate hat pointing to a soap treasure map on the steamy tiles.',
    'The pirate ship sailing between giant rainbow bubble mountains as a huge drop splashes from the tap.',
    'The ship passing a yellow sponge reef full of tunnels; a toy whale squirting a fountain; Dream giggling.',
    'The friends climbing a slippery bar of soap on Soap Dish Island, pushing and pulling each other up.',
    'The child finding a tiny golden starfish under the soap; Captain Quack cheering.',
    'A swirling whirlpool pulling the pirate ship toward the drain; Dream holding her ears.',
    'The friends throwing the anchor to hook the plug chain and pulling together.',
    'The calm bubbly bath; the child big again, sitting in the bath with the toy ship.',
    'The child wrapped in a fluffy towel holding the golden starfish; a tiny soap pirate flag on the tap.',
  ],
  text: {
    '2-3': {
      simple: [
        'Bath time! POP! Tiny!',
        'Ahoy, Captain Quack!',
        'Sail! Splash!',
        'A whale! Squirt!',
        'Slip, slide!',
        'Treasure!',
        'Glug! Spin, spin!',
        'Pull! Pop!',
        'POP! Big again!',
        'Towel time, {name}!',
      ],
      harder: [
        '{name} gets tiny in the bath!',
        'Captain Quack has a map.',
        'They sail on the bubbly sea.',
        'A toy whale says hello!',
        'They climb the slippery soap.',
        'They find a gold starfish!',
        'Oh no! A big whirlpool!',
        'They pull the chain. Phew!',
        'POP! {name} is big again!',
        'A cozy towel. Bath is done!',
      ],
      challenging: [
        'POP! {name}, Lumi and Dream get tiny in the bath!',
        'Captain Quack the duck has a treasure map.',
        'They sail past bubbles. Plink! Splash!',
        'A toy whale squirts a fountain. Hello!',
        'They slip and slide up a bar of soap.',
        'Treasure! A tiny golden starfish! Yo ho ho!',
        'Glug! The water spins. A whirlpool!',
        '{name} hooks the plug chain. Pull! Pop!',
        'The bath is calm. POP! Big again!',
        'A warm towel, and a soap pirate flag!',
      ],
    },
    '4-5': {
      simple: [
        '{name} is in the bath with a toy pirate ship. “I wish I was tiny!” says {name}. POP! It works! Now {name}, Lumi and Dream are on the ship!',
        'A rubber duck is the captain! “I’m Captain Quack,” he says. He has a map. It shows a treasure on the soap!',
        'They sail over the bubbles. Plink! A drop of water falls from the tap. When you are tiny, a drop makes a BIG splash!',
        'A toy whale sprays water up in the air to say hello.',
        'They get to the soap. It’s as big as a hill, and it’s so slippery! Slip, slide! Up they go!',
        'The treasure is under the soap. It’s {name}’s little gold starfish! {name} lost it a long time ago.',
        'Glug! The plug comes out of the bath. The water spins round and round and pulls the ship to the drain! Oh no!',
        '{name} sees the chain on the plug. They hook it with the ship’s anchor and pull it back. Pop! The plug is in!',
        'The water is still again. “I wish I was big!” says {name}. POP! {name} is big again.',
        'Now it’s time for a towel. But look at the tap! There’s a tiny pirate flag on it!',
      ],
      harder: [
        'At bath time, {name} looks at a toy pirate ship and wishes to be tiny. POP! The wish comes true! {name}, Lumi and Dream land on the ship!',
        '“Ahoy! I’m Captain Quack,” says a rubber duck. A soap map on the tiles shows treasure on Soap Dish Island.',
        'They sail across the bubbly sea. Plink! A drop falls from the tap. When you’re this tiny, one drop makes a giant splash. Hold on!',
        'They pass Sponge Reef, full of holes. A toy whale squirts a fountain to say hello! What a big sea a bathtub is!',
        'On Soap Dish Island, they slip and slide up the soap. Lumi pushes, Dream pulls, and up they go!',
        'Under the soap is a tiny golden starfish, {name}’s lost toy! “Treasure! Yo ho ho!” says Captain Quack.',
        'Glug! The plug wobbles loose. The water spins into a whirlpool, pulling the ship toward the drain!',
        '{name} sees the plug chain floating nearby. They hook it with the anchor and pull. Pop! The plug is back!',
        'The water is calm again. They sail home singing. “I wish I were big!” says {name}. POP! {name} is big again.',
        '{name} climbs out into a fluffy towel with the golden starfish. On the tap is a tiny soap pirate flag!',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: sixToSevenChallenging,
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: sixToSevenChallenging,
      challenging: [
        'It’s bath time. The bath is full to the brim with foamy, lavender-scented bubbles, and {name}’s toy pirate ship bobs on top. “I wish I were tiny enough to sail it,” says {name}, half joking. POP! {name}, Lumi the fox and Dream the bunny shrink smaller than a thumb, and land with a bump right on the deck!',
        'A rubber duck in a three-cornered pirate hat waddles up and salutes with one wing. “Ahoy, me hearties! I’m Captain Quack, terror of the tub,” he says. He points to a map drawn in soap on the steamy tiles. X marks Soap Dish Island. “There be treasure there, or me name’s not Quack!”',
        'So they set sail across the bubbly sea. Enormous bubble mountains drift past, shimmering with rainbows. Plink! A single drop from the tap lands with a giant splash, and the ship rocks up and down like a seesaw in a storm. “Hold on tight, crew!” cries Captain Quack.',
        'They sail carefully past Sponge Reef, a big yellow island riddled with holes and secret tunnels. A toy whale swims up from the deep and squirts a tall fountain into the air, just to say hello. Dream giggles so much that she nearly topples over the side.',
        'At last they reach Soap Dish Island. They try to climb up the slippery bar of soap, but slip, slide, whoops, they tumble down in a soapy heap. They try again, and again. Lumi pushes from below, Dream pulls from above, and {name} scrambles to the top first!',
        'Under the bar of soap, something glints and shines. It’s a tiny golden starfish, the very toy {name} lost ages and ages ago and searched for everywhere! “Treasure!” shouts Captain Quack, flapping both wings wildly. “Yo ho ho, and a bottle of bubble bath!”',
        'Then, glug, glug, glug! The plug wobbles loose. The water starts to spin, round and round, faster and faster, into a gigantic whirlpool. The little pirate ship is being pulled toward the gurgling drain! “Should we abandon ship?” squeaks Dream, holding her ears.',
        'But {name} stays calm and notices the plug’s little silver chain, floating right beside the ship. “The anchor!” says {name}. They heave the anchor over the side, hook the chain, and all pull together, heave-ho, heave-ho! Pop! The plug slots neatly back into place.',
        'The water goes calm and still again, and the bubbles settle like freshly fallen snow. They sail home slowly, singing pirate songs at the tops of their voices. “I wish I were big again,” says {name}. POP! There’s {name}, sitting in the bath exactly like always.',
        'A grown-up calls, “Time to get out!” {name} climbs into a warm, fluffy towel, still holding the golden starfish tight. Captain Quack, floating innocently in the corner, seems to wink. And on the tap, fluttering in the steam, hangs a tiny pirate flag made entirely of soap.',
      ],
    },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'What should {name} wear to join the pirate crew: a pirate hat, or an eye patch?',
      options: [
        {
          icon: '🏴‍☠️',
          label: 'A pirate hat',
          line: '{name} gets a pirate hat folded from a bubble-bath label. It fits perfectly.',
        },
        {
          icon: '👁️',
          label: 'An eye patch',
          line: '{name} wears an eye patch made from a soap bubble. It pops, and everyone laughs.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} shout about the treasure: “Yo ho ho!” or “Shiver me bubbles!”?',
      options: [
        {
          icon: '🦜',
          label: '“Yo ho ho!”',
          line: '“Yo ho ho!” shouts {name}, and the toy whale squirts a fountain to celebrate.',
        },
        {
          icon: '🫧',
          label: '“Shiver me bubbles!”',
          line: '“Shiver me bubbles!” shouts {name}. Captain Quack laughs so hard his hat falls off.',
        },
      ],
    },
  ],
} satisfies StarterStory;
