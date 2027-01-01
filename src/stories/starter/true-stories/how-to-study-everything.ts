import type { PageTexts, StarterStory } from '../types';

// A true story guided by Merlin the eagle and his Big Book of Plans: Aristotle,
// who studied nearly everything, sorted the animals, taught a young prince and
// walked while he taught at his school, the Lyceum. Told as a how-to whose
// steps keep going funny-wrong for Merlin.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Merlin has a plan, {name}!',
  'Long ago. A boy. Aristotle!',
  'Step one: go to school.',
  'Step two: look closely!',
  'Step three: sort them!',
  'Where does Merlin go?',
  'Step four: teach a prince.',
  'Step five: walk and talk!',
  'Oops! Look again.',
  'One thing at a time, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Merlin the eagle has a plan for {name}: learn EVERYTHING by teatime!',
  'Long ago in Greece, a boy named Aristotle wanted to know everything too.',
  'Step one: go to school. Aristotle stayed at school for twenty years!',
  'Step two: look closely. He watched an octopus change color in the sea.',
  'Step three: sort things. Fish here, birds there. But dolphins are not fish!',
  'Merlin tries to sort himself. Bird pile? Hat pile? Oh dear.',
  'Step four: share it. A king asked Aristotle to teach a young prince.',
  'Step five: Aristotle started a school. He walked about while he taught!',
  'Aristotle got some things wrong. Later, people looked again and fixed them.',
  'New plan, {name}: wonder, look, sort and share. One thing at a time!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Merlin the eagle taps his Big Book of Plans. “Today’s plan, {name}: learn EVERYTHING. We finish by teatime.” Hmm. Somebody tried that once!',
  'About 2,400 years ago, in the north of Greece, a boy named Aristotle was born. His father was a doctor, and Aristotle wondered about everything.',
  'Step one: go to school. At seventeen, Aristotle went to a famous school in the city of Athens. He stayed for twenty years! “TWENTY?” squawks Merlin.',
  'Step two: look closely. Aristotle lived by the sea and watched the animals. He saw an octopus change color! He watched bees buzzing around their hive.',
  'Step three: sort things into groups. Animals that fly. Animals that swim. But dolphins breathe air and feed their babies milk, so they are not fish!',
  'Aristotle sorted hundreds of animals. Merlin tries to sort himself. Bird pile? Wizard-hat pile? “I do not fit in my own plan,” he grumbles.',
  'Step four: share what you know. A king asked Aristotle to teach his son, a young prince named Alexander. The prince was thirteen.',
  'Step five: start a school! Aristotle’s school in Athens was called the Lyceum. He liked to walk about while he taught, with his students walking beside him.',
  'Aristotle wrote about animals, stars, weather and friendship. He got some things wrong, too. Later, people looked closely, just as he taught, and fixed them.',
  'Merlin crosses out “by teatime.” The new plan: wonder, look closely, sort and share. “One thing at a time, {name},” he says. “Let us start with that ant.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Merlin the eagle straightens his wizard hat and taps his Big Book of Plans. “Today’s plan, {name}: learn EVERYTHING. I have made five steps. We finish by teatime.” Hmm. Somebody tried that once, a very long time ago!',
  'About 2,400 years ago, in a little town in the north of Greece, a boy named Aristotle was born. His father was a doctor to a king. Aristotle wondered about everything: plants, stars, snails, people.',
  'Step one: go to school. At seventeen, Aristotle traveled to the city of Athens to study with a famous teacher named Plato. He stayed for twenty years! “TWENTY?” squawks Merlin. “My plan says one afternoon.”',
  'Step two: look closely. Aristotle went to live on an island and spent his days by the sea. He saw an octopus change color to hide! He watched bees buzzing in and out of their hive and wrote down what they did.',
  'Step three: sort things into groups. Animals that fly, animals that swim, animals that walk. But wait. Dolphins swim, yet they breathe air and feed their babies milk. Aristotle saw that they are not fish at all!',
  'Aristotle wrote about hundreds of different animals and sorted them. Merlin tries to sort himself. Bird pile? Wizard-hat pile? Bossy pile? “I do not fit in my own plan,” he grumbles. Sorting is harder than it looks!',
  'Step four: share what you know. A king named Philip asked Aristotle to teach his son, a young prince named Alexander. The prince was thirteen, and Aristotle taught him about poems, plants and the wide world.',
  'Step five: start a school! Aristotle’s school in Athens was called the Lyceum. He liked to stroll about while he taught, with his students strolling beside him. People called them “the walkers”!',
  'Aristotle wrote about animals, stars, weather, plays, friendship and how to think clearly. He got some things wrong, too. Later, people looked very closely, just as he taught, and fixed them. That is how science grows.',
  'Merlin crosses out “by teatime.” The new plan has four words: wonder, look, sort, share. “One thing at a time, {name},” he says, a little less bossy than before. “Let us start with that ant.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Merlin the eagle straightens his wizard hat and taps his Big Book of Plans with one wing. “Today’s plan, {name}: learn EVERYTHING. I have made five tidy steps. We finish by teatime, and there will be no dawdling.” Hmm. Somebody tried that once, a very long time ago!',
  'About 2,400 years ago, in a little town called Stagira in the north of Greece, a boy named Aristotle was born. His father was a doctor to a king, so the house was full of talk about how bodies work. Aristotle wondered about everything: plants, stars, snails, people.',
  'Step one: go to school. At seventeen, Aristotle traveled to the city of Athens to study with a famous teacher named Plato, who had once been a student of Socrates. Aristotle stayed for twenty years! “TWENTY?” squawks Merlin. “My plan says one afternoon.”',
  'Step two: look closely. Aristotle went to live on an island called Lesbos and spent his days by a calm, shallow bay. He saw an octopus change color to hide! He looked at fish, crabs and cuttlefish. He watched bees buzzing in and out of their hive and wrote down everything they did.',
  'Step three: sort things into groups. Animals that fly, animals that swim, animals that walk. But wait. Dolphins swim, yet they breathe air and feed their babies milk. Aristotle saw that they are not fish at all! Careful looking made the sorting better.',
  'Aristotle wrote about roughly five hundred kinds of animals and sorted them into groups. Merlin tries to sort himself. Bird pile? Wizard-hat pile? Bossy pile? “I do not fit in my own plan,” he grumbles. Sorting is much harder than it looks!',
  'Step four: share what you know. A king named Philip asked Aristotle to come and teach his son, a young prince named Alexander. The prince was thirteen. Aristotle taught him about poems, plants, animals and the wide world, and Alexander stayed curious about them all his life.',
  'Step five: start a school! Back in Athens, Aristotle opened a school called the Lyceum. He liked to stroll along the shady paths while he taught, with his students strolling beside him. People called them “the walkers”! The school gathered books, maps and plants to study.',
  'Aristotle wrote about animals, stars, weather, plays, friendship and how to think clearly. He got some things wrong, too. He thought heavy things always fall faster than light ones! Later, people looked very closely, just as he taught, and fixed it. That is how science grows.',
  'Merlin looks at his plan for a long moment. Then he crosses out “by teatime.” The new plan has four words: wonder, look, sort, share. “One thing at a time, {name},” he says, a little less bossy than before. “Let us start with that ant. I shall hold the notebook.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Merlin the eagle straightens his wizard hat and taps his Big Book of Plans with one wing. “Today’s plan, {name}: learn EVERYTHING. I have made five tidy steps, with a little box to tick beside each one. We finish by teatime, and there will be no dawdling.” Hmm. Somebody tried to learn everything once, a very long time ago. It took a little longer than an afternoon!',
  'About 2,400 years ago, in a little town called Stagira in the north of Greece, a boy named Aristotle was born. His father was a doctor to a king, so the house was full of talk about how bodies work and how to make people well. Aristotle wondered about everything: plants, stars, snails, people. He was the sort of child who asks, “But how do you know?”',
  'Step one: go to school. At seventeen, Aristotle traveled to the great city of Athens to study with a famous teacher named Plato, who had once been a student of Socrates. Aristotle read so much and asked so much that he stayed for twenty years, first as a student and then as a teacher! “TWENTY?” squawks Merlin. “My plan says one afternoon.”',
  'Step two: look closely. Aristotle went to live on an island called Lesbos and spent his days beside a calm, shallow bay. He saw an octopus change color to hide among the rocks! He looked at fish, crabs and cuttlefish. He watched bees buzzing in and out of their hive, and he noticed that on each trip a bee keeps to one kind of flower.',
  'Step three: sort things into groups. Animals that fly, animals that swim, animals that walk. But wait. Dolphins swim, yet they breathe air, and their babies are born alive and drink milk. Aristotle saw that they are not fish at all! Careful looking made the sorting better. Scientists today still sort living things into groups, and he was one of the very first to try.',
  'Aristotle wrote about roughly five hundred kinds of animals, from elephants to sea urchins, and sorted them into groups. Merlin tries to sort himself. Bird pile? Wizard-hat pile? Bossy pile? He hops from one to the next and back again. “I do not fit in my own plan,” he grumbles, and {name} hides a giggle. Sorting is much harder than it looks!',
  'Step four: share what you know. A king named Philip asked Aristotle to come and teach his son, a young prince named Alexander. The prince was thirteen. For a few years they had lessons out of doors, and Aristotle taught him about poems, plants, animals and the wide world. Alexander grew up to be a famous king, and he stayed curious all his life.',
  'Step five: start a school! Back in Athens, Aristotle opened a school called the Lyceum. He liked to stroll along the shady covered walks while he taught, with his students strolling beside him. People called them “the walkers”! The school gathered books, maps and plants to study, and it had one of the first big libraries anyone had ever put together.',
  'Aristotle wrote about animals, stars, weather, plays, friendship and how to think clearly, step by step. He got some things wrong, too. He thought heavy things always fall faster than light ones! Many hundreds of years later, people looked very closely, just as he taught, and fixed it. Being wrong sometimes is part of finding out. That is how science grows.',
  'Merlin looks at his plan for a long, quiet moment. Then he crosses out “by teatime.” He crosses out “EVERYTHING,” too. The new plan has just four words: wonder, look, sort, share. “One thing at a time, {name},” he says, a little less bossy than before. “Aristotle kept at it his whole life. Let us start with that ant. I shall hold the notebook.”',
];

export default {
  id: 'how-to-study-everything',
  title: 'How to Study Everything: The True Story of Aristotle',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Merlin the eagle plans to learn everything by teatime, so he and {name} follow the five steps of Aristotle, the ancient Greek thinker who watched octopuses and bees, sorted the animals, taught a prince and walked while he taught.',
  lesson:
    'True facts: Aristotle studied in Athens for twenty years, observed sea animals and bees, sorted about five hundred kinds of animals, taught young Alexander and founded the Lyceum; learning means looking closely, one thing at a time, and fixing mistakes.',
  artStyle:
    'Bright, funny history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Merlin is a proud brown eagle in a slightly crooked purple wizard hat, always carrying his enormous Big Book of Plans with numbered steps and tick boxes; his plan pages appear as hand-lettered notes pinned to the corners of the pictures. The history pages show ancient Greece about 2,400 years ago in sea blues, sandy golds and olive greens: a northern hill town, the columns of Athens, a calm island bay full of sea creatures, shady covered walkways. Aristotle is a neat, curious man with a short beard and a simple robe, usually crouching to look at something small, a wax tablet in his hand.',
  scenes: [
    'Merlin the eagle in his wizard hat tapping an enormous Big Book of Plans with “Learn EVERYTHING” written at the top; the child looking on, amused.',
    'A little Greek hill town by the sea long ago; a small boy crouching to look at a snail while his doctor father sorts herbs nearby.',
    'Teenage Aristotle arriving at a school among the white columns of Athens, scrolls under both arms; Merlin’s plan note says “one afternoon,” crossed with a wobbly line.',
    'Aristotle kneeling by a calm blue bay watching an octopus turn the color of the rocks; bees buzzing around a clay hive behind him.',
    'A big sorting picture: birds in one group, fish in another, and a smiling dolphin with her baby jumping out of the fish group.',
    'Merlin hopping between three piles labelled with a feather, a hat and a megaphone, looking flustered; the child hiding a giggle.',
    'Aristotle and a thirteen-year-old prince having a lesson outdoors under trees, looking at a plant together.',
    'Aristotle strolling along a shady covered walkway, talking, with a line of students strolling beside him; shelves of scrolls behind.',
    'A table heaped with scrolls about stars, weather and animals; a heavy stone and a small pebble falling side by side with a friendly “oops” star.',
    'Merlin crossing out “by teatime” in his book, the child kneeling to look at an ant through a little glass, Merlin holding the notebook.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'How would {name} sort the animals: by where they live, or by how many legs they have?',
      options: [
        {
          icon: '🌊',
          label: 'Where they live',
          line: '“By where they live!” says {name}. Sea here, sky there. Now look how many there are to sort!',
        },
        {
          icon: '🦵',
          label: 'How many legs',
          line: '“By their legs!” says {name}. Two legs, four legs, eight legs. Now look how many there are to sort!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What will {name} look at very closely first: an ant, or a leaf?',
      options: [
        {
          icon: '🐜',
          label: 'An ant',
          line: '“An ant!” says {name}. That is a plan even Merlin likes.',
        },
        {
          icon: '🍃',
          label: 'A leaf',
          line: '“A leaf!” says {name}. “Look, there is an ant on it!” That is a plan even Merlin likes.',
        },
      ],
    },
  ],
  voice: 'how-to',
  touches: ['ask-why', 'oops-to-wow', 'slow-down'],
} satisfies StarterStory;
