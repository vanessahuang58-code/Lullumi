import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A case, {name}!',
  '“WHO’S THAT?” Grrr!',
  'Round, round, round. Sit.',
  'A dog? No!',
  'Gallop! Clue!',
  'Plod, plod. Clue!',
  'Horse? Ox? Dog?',
  'Knock, knock! Come in!',
  'Three thank-yous!',
  'Case closed, {name}!',
  'Knock, knock! Puppy!',
  'Round, round. Snore!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Case file. Detective {name}. The case: Grandpa Crumpacket next door.',
  'Clue one: the doorbell rings. “WHO’S THAT?” he grumbles. Grrr!',
  'Clue two: he turns round three times before he sits down.',
  'Wrong guess: “Grandpa is secretly a dog!” No tail. Not a dog.',
  'Clue three: an old photo. Young Grandpa, galloping over hedges!',
  'Clue four: grown-up Grandpa, pulling a turnip cart. Plod, plod.',
  '{name} asks, “Did you ever meet a horse, an ox and a dog?”',
  'Long ago, in a big snow, three animals knocked. Grandpa let them in.',
  'To say thank you, each one gave him a gift.',
  'A gallop, a strong back and a dog’s big heart. Case closed!',
  'Knock, knock! “WHO’S THAT?” A tiny puppy in the snow.',
  'The puppy turns round three times. So does Grandpa. Goodnight, case!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'CASE FILE. Detective: {name}. The case: why is Grandpa Crumpacket next door so very, very much like a dog?',
  'Clue one: the doorbell rings. “WHO’S THAT?” he grumbles at the postman. But then {name} brings toast. He beams and taps his foot.',
  'Clue two: before he sits in his armchair, he turns round three times. Real fact: dogs do that to make a cosy bed.',
  'Wrong guess! “Grandpa Crumpacket is secretly a dog!” {name} checks. No tail. No fur. “Don’t be daft,” he says. Not a dog.',
  'Clue three: an old photo. Young Tobias Crumpacket, galloping over hedges and winning every race! Real fact: a baby horse can run on its first day.',
  'Clue four: grown-up Tobias, pulling a turnip cart up Frostbite Hill all day. Plod, plod. Real fact: oxen are strong and steady, and never rush.',
  'A gallop. A plod. A grumble. {name} asks the big question. “Did you ever meet a horse, an ox and a dog?” His eyebrows shoot up.',
  '“Long ago, in the Big Blue Snow,” says Grandpa, “three animals knocked on my door: a horse, an ox and a dog. I let them in and shared my porridge.”',
  'In the morning, each one gave him a gift. The horse: “My gallop, for when you are young.” The ox: “My strength, for when you are grown.”',
  'The dog: “My nose and my loyal heart, for when you are old. Sorry about the grumbling.” Case closed! His kindness came back three times.',
  'KNOCK, KNOCK! “WHO’S THAT?” growls Grandpa. {name} opens the door. A tiny, shivery puppy! “Well, don’t just stand there,” says Grandpa. “Come in!”',
  'The puppy turns round three times and curls up. So does Grandpa. Detective {name} writes: kindness keeps coming back. Case closed.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'CASE FILE. Detective: {name}. The case: why is Grandpa Crumpacket next door, with his snowy caterpillar eyebrows and his cardigan with fourteen pockets, so very much like a dog?',
  'Clue one: the doorbell rings. “WHO’S THAT?” he grumbles at the postman, the milk van and a passing leaf. But then {name} brings toast. Grandpa beams and taps his foot.',
  'Clue two: before he sits in his armchair, he turns round three times. Real fact: dogs do that too. Long ago, wild dogs turned round to squash the grass into a cosy bed.',
  'Wrong guess! “Grandpa Crumpacket is secretly a dog in a cardigan!” {name} checks carefully. No tail. No fur. No wet nose. “Don’t be daft,” he says, and eats a pocket biscuit.',
  'Clue three: a dusty photo album. Young Tobias Crumpacket, galloping over hedges and winning every race, hair flying like a mane! Real fact: a baby horse can stand and run on its very first day.',
  'Clue four: grown-up Tobias, pulling a turnip cart up Frostbite Hill, every day, all day. Plod, plod, plod. Real fact: oxen are strong and steady. They can work for hours without rushing.',
  'A gallop. A plod. A grumble. Three clues, three animals. {name} asks the big question: “Grandpa Crumpacket, did you ever meet a horse, an ox and a dog?” His eyebrows shoot up.',
  '“Long ago, in the Big Blue Snow,” says Grandpa, “three animals knocked on my tiny door: a prancy horse, an enormous ox and a scruffy dog. I let them in by the fire and shared all my porridge.”',
  '“In the morning, each one gave me a gift. The horse said, ‘My gallop, for when you are young.’ The ox said, ‘My strength, for when you are grown up.’”',
  '“The dog said, ‘My good nose and my loyal heart, for when you are old. Sorry about the grumbling.’” Case closed! His kindness that night came back to him three times.',
  'KNOCK, KNOCK! “WHO’S THAT?” growls Grandpa Crumpacket. {name} opens the door. Snow is falling, and there sits a tiny, shivery puppy. “Well, don’t just stand there,” says Grandpa. “Come in!”',
  'The puppy turns round three times and curls up on his slipper. So does Grandpa, in his chair. Detective {name} writes the last line: kindness keeps coming back. Case closed.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'CASE FILE. Detective: {name}. The case: why is Grandpa Crumpacket next door, with his snowy caterpillar eyebrows and his cardigan with fourteen pockets (one biscuit in each), so very, very much like a dog?',
  'Clue one: the doorbell rings. “WHO’S THAT?” he grumbles at the postman, the milk van and a passing leaf. But then {name} brings a slice of toast. Grandpa beams from ear to ear and taps his foot.',
  'Clue two: before he sits in his armchair, he turns round three times. Real fact: dogs do that too. Long ago, wild dogs turned round and round to squash the long grass into a cosy bed.',
  'Wrong guess! “Grandpa Crumpacket is secretly a dog in a cardigan!” {name} checks very carefully. No tail. No fur. No wet nose. “Don’t be daft,” he says, and eats a biscuit from pocket number six.',
  'Clue three: a dusty photo album. Young Tobias Crumpacket, galloping over hedges and winning every race, his hair flying out like a mane! Real fact: a baby horse can stand up and run on its very first day.',
  'Clue four: grown-up Tobias, pulling a turnip cart up Frostbite Hill, every day, all day, never stopping. Plod, plod, plod. Real fact: oxen are strong and steady. They can work for hours and hours without rushing.',
  'A gallop. A plod. A grumble. Three clues, three animals. {name} asks the big question: “Grandpa Crumpacket, did you ever meet a horse, an ox and a dog?” His caterpillar eyebrows shoot right up.',
  '“Long ago, in the Big Blue Snow,” says Grandpa, “three animals knocked on my tiny door: a prancy horse with bells in his mane, an enormous ox and a scruffy dog with one ear inside out. I let them in by the fire and shared all my porridge.”',
  '“In the morning, each one gave me a thank-you gift. The horse said, ‘My gallop, for when you are young.’ The ox said, ‘My strength, for when you are grown up and busy.’”',
  '“And the dog said, ‘My good nose and my loyal heart, for when you are old. Sorry about the grumbling.’” Case closed! His kindness on that snowy night came back to him three times over.',
  'KNOCK, KNOCK! “WHO’S THAT?” growls Grandpa Crumpacket. {name} opens the door. Snow is falling, and there on the step sits a tiny, shivery puppy. “Well, don’t just stand there,” says Grandpa. “Come in, come in!”',
  'The puppy turns round three times and curls up on his slipper. So does Grandpa, in his chair. Detective {name} writes the last line: kindness keeps coming back. Case closed. (Also: who ate all fourteen biscuits? The puppy.)',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'CASE FILE. Detective: {name}. The case: why is Grandpa Crumpacket next door, with his snowy caterpillar eyebrows and his mustard cardigan with fourteen pockets (one biscuit in each), so very, very much like a dog? Magnifying glass ready.',
  'Clue one: the doorbell rings. “WHO’S THAT?” he grumbles at the postman, the milk van, the window cleaner and a passing leaf. But then {name} brings a slice of buttery toast. Grandpa beams from ear to ear and taps his foot.',
  'Clue two: before he sits in his armchair, he turns round exactly three times. Real fact: dogs do that too. Long ago, wild dogs turned round and round to squash the long grass flat and make a cosy, safe bed.',
  'Wrong guess! “Grandpa Crumpacket is secretly a dog in a cardigan!” {name} checks very carefully with the magnifying glass. No tail. No fur. No wet nose. “Don’t be daft,” he says, and crunches a biscuit from pocket number six.',
  'Clue three: a dusty photo album under the stairs. Young Tobias Crumpacket, galloping over hedges and winning every single race, his hair flying out like a mane! Real fact: a baby horse can stand up and run on its very first day.',
  'Clue four: grown-up Tobias, pulling a turnip cart up Frostbite Hill, every day, all day, never stopping and never complaining. Plod, plod, plod. Real fact: oxen are strong and steady. They can work for hours and hours without rushing.',
  'A gallop. A plod. A grumble. Three clues, three animals. {name} taps the notebook and asks the big question: “Grandpa Crumpacket, did you ever meet a horse, an ox and a dog?” His caterpillar eyebrows shoot right up to his hair.',
  '“Long ago, in the Big Blue Snow,” says Grandpa, “three animals knocked on my tiny door: a prancy horse with bells in his mane, an enormous ox who snored like a tuba, and a scruffy dog with one ear inside out. I let them in by the fire and shared every bit of my porridge.”',
  '“In the morning, each one gave me a thank-you gift. The horse said, ‘My gallop, for when you are young.’ The ox said, ‘My strength, for when you are grown up and busy.’ And they meant it.”',
  '“Then the dog said, ‘My good nose and my loyal heart, for when you are old. Sorry about the grumbling. It comes with the heart.’” Case closed! His kindness on that snowy night came back to him three times over.',
  'KNOCK, KNOCK! “WHO’S THAT?” growls Grandpa Crumpacket. {name} opens the door. Snow is falling, and there on the step sits a tiny, shivery puppy with one ear inside out. “Well, don’t just stand there,” says Grandpa. “Come in, come in!”',
  'The puppy turns round three times and curls up on his slipper. So does Grandpa, in his chair. Detective {name} writes the last line: kindness keeps coming back. Case closed. (Also: who ate all fourteen pocket biscuits? The puppy. Case reopened.)',
];

export default {
  id: 'the-case-of-the-galloping-plodding-growling-grandpa',
  title: 'The Case of the Galloping, Plodding, Growling Grandpa',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'case-file',
  touches: ['animal-detectives', 'grumpy-heart'],
  source: {
    tale: 'The Man, the Horse, the Ox, and the Dog',
    origin: 'Aesop’s Fables (Townsend no. 204)',
  },
  blurb:
    'Grandpa Crumpacket next door growls at the doorbell, turns round three times before he sits, and lights up for toast. Detective {name} follows the clues back to one snowy night, a very full cottage and three thank-you gifts.',
  lesson: 'Kindness comes back: share what you have, and it returns in ways you never expected.',
  artStyle:
    'Crayon and watercolor on lined notebook paper, like a detective’s case file: clue cards pinned with paper clips, red “CLUE” and “WRONG GUESS” stamps, and “Real fact” boxes drawn as sticky notes. Present-day pages are in snowy blues, cocoa browns and mustard; the long-ago story pages are softer, bluer and dreamier, framed like old photographs, with a deep blue night and a big pale blue moon over the snow. Grandpa Tobias Crumpacket is a small, round, rosy-cheeked old man with huge white bushy eyebrows like two snowy caterpillars, a mustard cardigan with fourteen bulging pockets (a biscuit peeping from each), and tartan slippers; in old photos he is young and lanky with wild flying hair (galloping), then broad and strong in braces (pulling the turnip cart). The long-ago horse is a skinny dapple-grey with jingle bells braided in his mane; the ox is enormous and caramel brown with a white blaze; the dog is a wiry grey terrier with one ear flipped inside out. The puppy at the end is small and wiry with the same inside-out ear. The child carries a notebook and a magnifying glass.',
  scenes: [
    'A case-file cover page: the child with notebook and magnifying glass peering over a fence at Grandpa Crumpacket in his fourteen-pocket cardigan.',
    'Grandpa scowling “WHO’S THAT?” at the doorbell, the postman and a drifting leaf; inset: beaming at the child’s toast, foot tapping.',
    'Grandpa turning three circles before his armchair; a sticky-note fact box with a wild dog flattening long grass.',
    'The child checking behind Grandpa for a tail with the magnifying glass; a big red WRONG GUESS stamp; Grandpa munching a pocket biscuit.',
    'An old photo: young lanky Tobias leaping a hedge, hair flying like a mane, a race ribbon on his chest; fact box with a wobbly newborn foal running.',
    'An old photo: grown-up Tobias steadily pulling a turnip cart up snowy Frostbite Hill; fact box with a pair of oxen at work.',
    'Three clue cards pinned up: a horseshoe, a turnip, a dog biscuit; the child asking the big question as Grandpa’s eyebrows shoot up.',
    'Long ago: a tiny snowy cottage under a big blue moon; a jingly horse, a huge ox and a scruffy dog crammed in by the fire, sharing porridge with young Tobias.',
    'Morning in the snow: the horse giving a gallop (drawn as a swirl of wind), the ox giving strength (a glowing turnip cart).',
    'The scruffy dog offering a glowing heart and a sniffing nose; a big CASE CLOSED stamp across the page.',
    'The child opening the front door to falling snow and a tiny shivery puppy with an inside-out ear; Grandpa growling, then softening.',
    'The puppy asleep on Grandpa’s slipper and Grandpa asleep in his chair, both curled the same way; crumbs everywhere and fourteen empty pockets.',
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
      ask: 'Not a dog after all! Where should Detective {name} look next: the bookshelf, or the cupboard under the stairs?',
      options: [
        {
          icon: '📚',
          label: 'The bookshelf',
          line: '{name} searches the bookshelf and pulls out a dusty photo album.',
        },
        {
          icon: '🚪',
          label: 'Under the stairs',
          line: '{name} opens the cupboard under the stairs. Out falls a dusty photo album!',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Detective {name} solved the case! How should {name} celebrate: a detective dance, or a cup of cocoa?',
      options: [
        {
          icon: '🕺',
          label: 'A detective dance',
          line: '{name} does a little detective dance, right up until…',
        },
        {
          icon: '☕',
          label: 'A cup of cocoa',
          line: '{name} pours two cups of cocoa, right up until…',
        },
      ],
    },
  ],
} satisfies StarterStory;
