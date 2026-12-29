import type { PageTexts, StarterStory } from './types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'Tonight is the Mid-Autumn Festival, when the moon is the roundest and brightest of the whole year. {name}’s family sits in the garden with glowing paper lanterns and a plate of round, golden mooncakes.',
  'Grandma tells an old, old story. “Far up on the moon lives a kind lady named Chang’e. And with her lives the Jade Rabbit, who is always busy with a little bowl and stick. Look closely, and you can see the rabbit in the moon.”',
  '{name} looks up. There it is: a rabbit shape on the moon. And then the rabbit waves! A soft silver moonbeam stretches down like a path. {name}, Lumi the fox and Dream the bunny take a lantern and walk up, up, up.',
  'The moon is silver and quiet. A sweet-smelling osmanthus tree grows there. And under it sits the Jade Rabbit, going pom, pom, pom, with a little bowl and stick.',
  '“Welcome!” says the Jade Rabbit. “Tonight, everyone on Earth eats mooncakes together. But I’ve never tasted one. I’m trying to make one out of moon dust, but it just goes poof!”',
  'From her moon palace, Chang’e smiles gently. She is looking down at the Earth. “Tonight is the night for being together,” she says softly. “Sometimes I miss everyone down there.”',
  'Then {name} notices something in the lantern basket, wrapped in a napkin. Grandma tucked in a mooncake! “We brought one!” says {name}. They cut it into pieces, one for everyone.',
  'They sit together at the edge of the moon and share it. It’s sweet and soft inside. The Jade Rabbit’s ears wiggle with joy. “A mooncake is round like the moon,” says Chang’e, “because it means everyone together.”',
  'They look down at the Earth and find {name}’s garden, with its tiny glowing lanterns. Everyone down there is waving! “When you see the full moon,” says Chang’e, “you are never far from the people you love.”',
  'Then, sleepy and happy, they walk back down the moonbeam. Grandma tucks {name} into bed. On the windowsill is a sprig of sweet osmanthus from the moon. And up in the sky, the rabbit in the moon waves goodnight.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'Tonight is the Mid-Autumn Festival, when the moon is the roundest and brightest of the whole year. {name}’s family sits together in the garden with glowing paper lanterns and a plate of round, golden mooncakes.',
  'Grandma tells an old, old story. “Far up on the moon lives a kind lady named Chang’e. And with her lives the Jade Rabbit, who is always busy with a little bowl and stick. Look closely, and you can see the rabbit in the moon.”',
  '{name} looks up. There it is: a rabbit shape on the bright moon. And then the rabbit waves! A soft silver moonbeam stretches down like a path. {name}, Lumi the fox and Dream the bunny take a lantern and walk up, up, up.',
  'The moon is silver and very quiet. A sweet-smelling osmanthus tree grows there, covered in tiny golden flowers. And under it sits the Jade Rabbit, going pom, pom, pom, with a little bowl and stick.',
  '“Welcome!” says the Jade Rabbit. “Tonight, everyone on Earth eats mooncakes together. But I’ve never tasted one. I keep trying to make one out of moon dust, but it just goes poof!”',
  'From her shining moon palace, Chang’e smiles gently. She is looking down at the Earth. “Tonight is the night for being together,” she says softly. “Sometimes I miss everyone down there.”',
  'Then {name} notices something in the lantern basket, wrapped in a napkin. Grandma tucked in a mooncake! “We brought one!” says {name}. They cut it into pieces, one for everyone.',
  'They sit together at the edge of the moon and share it. It’s sweet and soft inside, with lotus paste. The Jade Rabbit’s ears wiggle with joy. “A mooncake is round like the moon,” says Chang’e, “because it means everyone together.”',
  'They look down at the Earth and find {name}’s garden, with its tiny glowing lanterns. Everyone down there is waving! “When you see the full moon,” says Chang’e, “you are never far from the people you love.”',
  'Then, sleepy and happy, they walk back down the moonbeam. Grandma tucks {name} into bed. On the windowsill is a sprig of sweet osmanthus from the moon. And up in the sky, the rabbit in the moon waves goodnight.',
];

/** Ages 6-7 at the hardest level and ages 8-9 at the middle level share these words. */
const sixToSevenChallenging: PageTexts = [
  'Tonight is the Mid-Autumn Festival, when the moon is the roundest and brightest of the whole year. {name}’s family sits together in the garden with glowing paper lanterns, cups of warm tea, and a plate of round, golden mooncakes stamped with pretty patterns.',
  'Grandma tells an old, old story. “Far up on the moon lives a kind lady named Chang’e, in a palace made of light. And with her lives the Jade Rabbit, who is always busy with a little bowl and stick. If you look very closely, you can see the rabbit in the moon.”',
  '{name} looks up. There it is: a rabbit shape on the bright, round moon. And then, very softly, the rabbit waves! A silver moonbeam stretches down to the garden like a path. {name}, Lumi the fox and Dream the bunny take a lantern and walk up, up, up.',
  'The moon is silver and still and very quiet. A sweet-smelling osmanthus tree grows there, covered in tiny golden flowers. And under the tree sits the Jade Rabbit, going pom, pom, pom, with a little stone bowl and stick.',
  '“Welcome, welcome!” says the Jade Rabbit. “Tonight, everyone on Earth eats mooncakes with their families. But I’ve never tasted one, not ever. I keep trying to make one out of moon dust, but it just goes poof!”',
  'From her shining moon palace, Chang’e smiles gently. She is looking down at the blue Earth, far below. “Tonight is the night for being together,” she says softly. “Sometimes I miss everyone down there.”',
  'Then {name} notices something in the lantern basket, wrapped in a soft napkin. Grandma must have tucked in a mooncake! “We brought one!” says {name}. They carefully cut it into pieces, one for everyone.',
  'They sit together at the edge of the moon and share it, slowly. It’s sweet and soft inside, filled with lotus paste. The Jade Rabbit’s ears wiggle with joy. “A mooncake is round like the moon,” says Chang’e, “because it means everyone together.”',
  'They look down at the Earth and find {name}’s garden, with its tiny glowing lanterns like fireflies. Everyone down there is waving up at the moon! “Whenever you see the full moon,” says Chang’e, “you are never far from the people you love.”',
  'Then, sleepy and happy, they walk slowly back down the moonbeam. Grandma tucks {name} into bed and kisses {name}’s forehead. On the windowsill is a sprig of sweet osmanthus from the moon. And up in the sky, the rabbit in the moon waves goodnight.',
];

export default {
  id: 'mooncake-and-the-jade-rabbit',
  title: 'The Mooncake and the Jade Rabbit',
  mood: 'bedtime',
  genre: 'seasons',
  blurb:
    'On the night of the Mid-Autumn Festival, Grandma tells the legend of the rabbit in the moon, and then the rabbit waves! You, Lumi and Dream walk up a moonbeam to share a mooncake with the Jade Rabbit and Chang’e.',
  lesson:
    'The full moon reminds us that the people we love are never far away, and sharing makes everything sweeter.',
  artStyle:
    'Serene, glowing Mid-Autumn picture-book art inspired by traditional Chinese brush painting, with soft ink washes and silk textures: a big round golden full moon, a family garden with red and gold paper lanterns, round mooncakes stamped with patterns, a silver moonbeam path, a quiet silver moon with a golden osmanthus tree, a white Jade Rabbit with a little stone bowl and stick, a graceful, kind lady Chang’e in flowing robes at a palace of soft light, the blue Earth far below with tiny glowing lanterns. Moonlit silvers, warm lantern reds and golds, and deep calm indigo. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Peaceful, respectful and warm.',
  scenes: [
    'A family garden at night under a huge full moon: glowing paper lanterns, tea and a plate of round mooncakes; the child with Lumi the orange fox and Dream the white bunny.',
    'Grandma telling the legend, pointing up at the rabbit shape in the moon.',
    'The rabbit in the moon waving; a silver moonbeam path stretching down; the friends walking up it with a lantern.',
    'The quiet silver moon with a golden osmanthus tree; the Jade Rabbit with a little stone bowl and stick.',
    'The Jade Rabbit trying to make a mooncake from moon dust that puffs away.',
    'Chang’e in flowing robes at her palace of light, gazing gently down at the Earth.',
    'The child finding a mooncake wrapped in a napkin in the lantern basket.',
    'Everyone sitting at the edge of the moon sharing mooncake pieces; the Jade Rabbit’s ears wiggling.',
    'Looking down at the Earth: the child’s garden with tiny lanterns and family waving up.',
    'The child tucked in bed by Grandma; a sprig of osmanthus on the windowsill; the rabbit in the moon waving goodnight.',
  ],
  text: {
    '2-3': {
      simple: [
        'A big round moon!',
        'A rabbit in the moon.',
        'Up, up, up!',
        'Pom, pom, pom.',
        'No mooncake?',
        'Chang’e smiles.',
        'We have one!',
        'Share! Yum!',
        'Wave to Earth!',
        'Goodnight, {name}.',
      ],
      harder: [
        'It’s the moon festival!',
        'Grandma tells a moon story.',
        'They walk up a moonbeam.',
        'The Jade Rabbit says hello.',
        'He has never had a mooncake.',
        'Chang’e misses her family.',
        '{name} brought a mooncake!',
        'They share it all together.',
        'Everyone waves from Earth.',
        'Goodnight, moon. Goodnight, {name}.',
      ],
      challenging: [
        'It’s the Mid-Autumn Festival. Lanterns and mooncakes!',
        'Grandma says a rabbit lives on the moon.',
        'The rabbit waves! They walk up a moonbeam.',
        'The Jade Rabbit goes pom, pom, pom.',
        '“I’ve never tasted a mooncake,” he says.',
        'Kind Chang’e looks down at the Earth.',
        '{name} finds a mooncake in the basket!',
        'They share it. Round means together!',
        'Down on Earth, the family waves.',
        'Back in bed, the moon rabbit waves goodnight, {name}.',
      ],
    },
    '4-5': {
      simple: [
        'Tonight is the Moon Festival. The moon is big and round. {name}’s family has lanterns and little round cakes called mooncakes.',
        'Grandma tells a story. “A kind lady named Chang’e lives on the moon. A white rabbit lives there with her. Can you see it?”',
        '{name} looks up. The rabbit is waving! A moonbeam comes down like a silver path. {name}, Lumi and Dream walk up it to the moon.',
        'The Jade Rabbit is busy. He pounds with a stick in a little bowl. Pom, pom, pom!',
        '“Everyone on Earth is eating mooncakes tonight,” says the Jade Rabbit. “But I never had one.”',
        'Chang’e looks down at the Earth. It’s very far away. She misses the people there.',
        '{name} looks in the lantern basket. There’s a mooncake in it! Grandma put it there. “You can have some of ours!” says {name}.',
        'They cut it up and share it. “A mooncake is round like the moon,” says Chang’e. “Round means we are all together.”',
        'They look down. There is {name}’s family, tiny and far away. They all wave to each other.',
        'Then they walk back down the moonbeam. {name} snuggles into bed. Goodnight, moon rabbit.',
      ],
      harder: [
        'Tonight is the Mid-Autumn Festival. The moon is big and round, and {name}’s family has lanterns and mooncakes.',
        'Grandma tells a legend: a kind lady named Chang’e and the Jade Rabbit live on the moon. “Can you see the rabbit?”',
        'The rabbit in the moon waves! A moonbeam stretches down, and {name}, Lumi and Dream walk up it with a lantern.',
        'On the quiet silver moon, under a sweet osmanthus tree, the Jade Rabbit goes pom, pom, pom with a little bowl.',
        '“Everyone on Earth eats mooncakes tonight,” says the Jade Rabbit. “But I’ve never tasted one!”',
        'Chang’e smiles from her palace and looks down at the Earth. “Tonight is for being together,” she says. The moon is lovely, but it’s quiet.',
        '{name} finds a mooncake in the lantern basket! Grandma tucked it in. They cut a piece for everyone.',
        'They share it at the edge of the moon. “It’s round like the moon,” says Chang’e, “because it means together.”',
        'Far below, {name}’s family waves from the garden. “With the full moon, you’re never far from those you love.”',
        'Sleepy and happy, they walk back down. On the windowsill is a sprig of sweet osmanthus from the moon. Goodnight, {name}.',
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
        'Tonight is the Mid-Autumn Festival, when the moon is the roundest and brightest of the whole year. {name}’s family sits together in the garden with glowing paper lanterns, cups of warm jasmine tea, and a plate of round, golden mooncakes stamped with pretty flower patterns. Everyone is home, and everyone is together.',
        'Grandma tells an old, old story that her own grandma once told her. “Far up on the moon lives a kind lady named Chang’e, in a palace made of light. And with her lives the Jade Rabbit, who is always busy with a little bowl and stick. If you look very closely, you can see the rabbit in the moon.”',
        '{name} looks up and squints. There it is: a rabbit shape on the bright, round moon. And then, very softly, the rabbit waves! A silver moonbeam stretches all the way down to the garden like a shimmering path. {name}, Lumi the fox and Dream the bunny take a lantern and walk up, up, up.',
        'The moon is silver and still and wonderfully quiet, like the hush after snowfall. A sweet-smelling osmanthus tree grows there, covered in tiny golden flowers. And under the tree sits the Jade Rabbit, going pom, pom, pom, with a little stone bowl and stick.',
        '“Welcome, welcome!” says the Jade Rabbit, ears twitching. “Tonight, everyone on Earth eats mooncakes with their families. But I’ve never tasted one, not ever. I keep trying to make one out of moon dust, but every time, it just goes poof!”',
        'From her shining moon palace, Chang’e smiles gently. She is looking down at the blue Earth, far, far below. “Tonight is the night for being together,” she says softly, in a voice like wind chimes. “And sometimes, I miss everyone down there.”',
        'Then {name} notices something in the lantern basket, wrapped up in a soft napkin. Grandma must have quietly tucked in a mooncake! “We brought one!” says {name}. They carefully cut it into pieces, so that there is exactly one for everyone.',
        'They sit together at the edge of the moon, feet dangling over the stars, and share it slowly. It’s sweet and soft inside, filled with lotus paste. The Jade Rabbit’s ears wiggle with joy. “A mooncake is round like the moon,” says Chang’e, “because it means everyone, together.”',
        'They look down at the Earth and find {name}’s garden, with its tiny glowing lanterns like fireflies. Everyone down there is waving up at the moon! “Whenever you see the full moon,” says Chang’e, “you are never far from the people you love, wherever they are.”',
        'Then, sleepy and happy, they walk slowly back down the moonbeam. Grandma tucks {name} into bed and kisses {name}’s forehead. On the windowsill is a sprig of sweet osmanthus from the moon, still smelling of honey. And up in the sky, the rabbit in the moon waves goodnight.',
      ],
    },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'Which lantern should {name} carry up the moonbeam: a rabbit lantern, or a round red lantern?',
      options: [
        {
          icon: '🐇',
          label: 'A rabbit lantern',
          line: '{name} carries a little white rabbit lantern. It glows softly, like it’s smiling.',
        },
        {
          icon: '🏮',
          label: 'A round red lantern',
          line: '{name} carries a round red lantern with a golden tassel that swings with every step.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Who should {name} give the very first piece of mooncake to: the Jade Rabbit, or Chang’e?',
      options: [
        {
          icon: '🐰',
          label: 'The Jade Rabbit',
          line: '{name} gives the first piece to the Jade Rabbit, who holds it with both paws, eyes shining.',
        },
        {
          icon: '🌕',
          label: 'Chang’e',
          line: '{name} gives the first piece to Chang’e. She bows her head and says, “Thank you, little friend.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
