import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A feast! Come!',
  'Set the table.',
  'Bread. Honey. Soup.',
  '{name} brings a pie.',
  'Mouse has nothing.',
  'That’s okay, Mouse.',
  'Leaves! Names!',
  'Thank you for…',
  'Thank you! Thank you!',
  'Thank you for room.',
  'Yum, yum.',
  'Happy Thanksgiving!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s fall. Grandma Hedgehog asks all her friends to come to a big dinner. It’s a Thank-You Feast!',
  '{name}, Lumi and Dream help set a long table under a tree.',
  'The friends come with food. They bring bread, honey cake and soup.',
  '{name} brings a warm pie. Yum!',
  'Then Little Mouse comes. She hides. “I didn’t have anything to bring,” she says.',
  '“You can bring something that isn’t food,” says {name}.',
  'Little Mouse has an idea! She writes everyone’s name on a pretty leaf. Now they all know where to sit!',
  '“Before we eat, let’s all say what we are thankful for,” says Grandma Hedgehog.',
  'Bear is thankful for honey. Rabbit is thankful for sunshine.',
  '“I’m thankful you made room for me,” says Little Mouse.',
  'Then they all share the food. They eat until they are full!',
  'Everyone feels warm inside. Happy Thanksgiving, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The leaves are red and gold. Grandma Hedgehog invites everyone to a Thank-You Feast!',
  '{name}, Lumi and Dream help set a long table under the old oak tree.',
  'The guests arrive. Squirrel brings acorn bread. Bear brings honey cake. Rabbit brings carrot soup.',
  'Lumi brings a basket of blackberries, and {name} carries a warm, golden pie.',
  'Then Little Mouse arrives with empty paws. She hides. “I had nothing to bring,” she whispers.',
  '{name} kneels down. “You can bring something that isn’t food,” says {name} kindly.',
  'Mouse has an idea. She writes everyone’s name on a bright leaf, and puts one at every place.',
  'Before they eat, Grandma Hedgehog says, “Let’s each say one thing we’re thankful for.”',
  'Bear is thankful for honey. Rabbit, for sunshine. Lumi, for Dream. And Dream, for Lumi.',
  'Mouse says, “I’m thankful you made room for me.” Everyone hangs their thank-yous on the oak.',
  'Then they pass the dishes round, and share, and laugh, and eat until they’re full.',
  'Under the tree full of thank-you leaves, everyone feels warm inside. Happy Thanksgiving, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'The autumn leaves are red and gold and crunchy. Grandma Hedgehog sends out little acorn invitations: “Please come to my Thank-You Feast, under the old oak tree!”',
  '{name}, Lumi the fox and Dream the bunny help get ready. They set out a long wooden table with a checked cloth, and decorate it with pinecones and little pumpkins.',
  'Soon the guests arrive. Squirrel brings a loaf of acorn bread. Bear brings a big honey cake. Rabbit brings a pot of warm carrot soup. It all smells delicious!',
  'Lumi brings a basket of shiny blackberries, and {name} carries a warm, golden pie, very carefully, all the way from the kitchen.',
  'Then Little Mouse arrives, with empty paws. She hides behind the oak tree. “I had nothing to bring,” she whispers, her whiskers drooping. “I’m too small.”',
  '{name} kneels down beside her. “That’s okay,” says {name} kindly. “You don’t have to bring food. You can bring something else. Something only you can do.”',
  'Mouse thinks. Then she has an idea! She gathers bright autumn leaves and writes each friend’s name on one, in her tiny, careful writing. She puts one at every place.',
  'Everybody sits down and finds their name. Then Grandma Hedgehog says, “Before we eat, let’s each say one thing we’re thankful for.”',
  'Bear is thankful for honey. Rabbit is thankful for sunshine. Squirrel is thankful for acorns. Lumi is thankful for Dream. And Dream is thankful for Lumi.',
  'Then Mouse says, very quietly, “I’m thankful that you made room for me.” Everyone smiles, and they hang their name leaves on the oak tree, like a Thank-You Tree.',
  'Then they pass all the dishes round the table, and share, and chat, and laugh, and eat until they’re all as round and full as pumpkins.',
  'As the sun sets, the Thank-You Tree glows red and gold above them, full of leaves and names and thank-yous. Happy Thanksgiving, everyone. Happy Thanksgiving, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'The autumn leaves are red and gold and crunchy underfoot. Grandma Hedgehog sends out little invitations, written on acorn caps: “Please come to my Thank-You Feast, under the old oak tree!”',
  '{name}, Lumi the fox and Dream the bunny help her get ready. They set out a long wooden table with a red checked cloth, and decorate it with pinecones, little pumpkins and candles in jars.',
  'Soon the guests arrive, one by one. Squirrel brings a loaf of acorn bread. Bear brings a big, sticky honey cake. Rabbit brings a pot of warm carrot soup. Everything smells delicious!',
  'Lumi brings a basket of shiny blackberries from the hedge, and {name} carries a warm, golden pie, very carefully, all the way from the kitchen without dropping a crumb.',
  'Then Little Mouse arrives, with empty paws. She hides shyly behind the oak tree. “I had nothing to bring,” she whispers, her whiskers drooping. “I’m too small to make a feast.”',
  '{name} kneels down beside her. “That’s okay,” says {name} kindly. “You don’t have to bring food. You can bring something else, something that only you can do.”',
  'Mouse thinks very hard. Then she has an idea! She gathers bright autumn leaves and writes each friend’s name on one, in her tiny, careful writing. She puts one leaf at every place.',
  'Everybody sits down and finds their own name, and they all say how lovely the leaves look. Then Grandma Hedgehog says, “Before we eat, let’s each say one thing we’re thankful for.”',
  'Bear is thankful for honey. Rabbit is thankful for sunshine. Squirrel is thankful for acorns, of course. Lumi is thankful for Dream. And Dream is thankful for Lumi.',
  'Then Mouse says, very quietly, “I’m thankful that you made room for me.” Everyone smiles, and they hang their name leaves on the branches of the oak, turning it into a Thank-You Tree.',
  'Then they pass all the dishes round the table, and share, and chat, and laugh, and eat, and eat some more, until they’re all as round and full as little pumpkins.',
  'As the sun sets, the Thank-You Tree glows red and gold above them, full of leaves and names and thank-yous. Happy Thanksgiving, everyone. Happy Thanksgiving, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'The autumn leaves are red and gold and crunchy underfoot, and the air smells of woodsmoke. Grandma Hedgehog sends out little invitations, written on acorn caps and delivered by a robin: “Please come to my Thank-You Feast, under the old oak tree!”',
  '{name}, Lumi the fox and Dream the bunny help her get everything ready. They set out a long wooden table with a red checked cloth, and decorate it with pinecones, little pumpkins and flickering candles in glass jars.',
  'Soon the guests begin to arrive, one by one, along the leafy path. Squirrel brings a loaf of acorn bread. Bear brings a big, sticky honey cake. Rabbit brings a pot of warm carrot soup. Everything smells absolutely delicious!',
  'Lumi brings a basket of shiny blackberries picked from the hedge, and {name} carries a warm, golden pie, very, very carefully, all the way from the kitchen without dropping a single crumb.',
  'Then Little Mouse arrives, with empty paws. She hides shyly behind the trunk of the oak tree, where nobody can see her. “I had nothing to bring,” she whispers, her whiskers drooping. “I’m much too small to make anything for a feast.”',
  '{name} kneels down beside her in the leaves. “That’s okay,” says {name} kindly. “You don’t have to bring food. You can bring something else instead, something special that only you can do.”',
  'Mouse thinks very hard, twirling her tail. Then she has an idea! She gathers the brightest autumn leaves she can find and writes each friend’s name on one, in her tiny, careful, curly writing. Then she puts one leaf at every place.',
  'Everybody sits down and finds their own name, and they all say how beautiful the leaves look, which makes Mouse glow. Then Grandma Hedgehog taps her glass. “Before we eat,” she says, “let’s each say one thing we’re thankful for.”',
  'Bear is thankful for honey, and for the bees who make it. Rabbit is thankful for sunshine. Squirrel is thankful for acorns, of course. Lumi is thankful for Dream. And Dream is thankful for Lumi.',
  'Then Mouse says, very quietly, “I’m thankful that you made room for me.” Everyone smiles warmly. Then they all hang their name leaves on the low branches of the oak, turning it into a Thank-You Tree.',
  'Then they pass all the dishes round and round the table, and share, and chat, and tell stories, and laugh, and eat, and eat some more, until they’re all as round and full as little pumpkins.',
  'As the sun sets behind the hill, the Thank-You Tree glows red and gold above them in the candlelight, full of leaves and names and thank-yous. Happy Thanksgiving, everyone. Happy Thanksgiving, {name}.',
];

export default {
  id: 'thank-you-feast',
  title: 'The Thank-You Feast',
  mood: 'daytime',
  genre: 'seasons',
  blurb:
    'For Thanksgiving. Grandma Hedgehog is having a Thank-You Feast under the old oak tree, and everyone is bringing something delicious. But Little Mouse arrives with empty paws.',
  lesson:
    'Saying thank you fills us up, and everyone has something to give, even if it isn’t food.',
  artStyle:
    'Warm, cozy autumn picture-book art in rich watercolor and colored pencil: a long wooden table with a red checked cloth under a big old oak, pinecones, little pumpkins and candles in jars, a kind old hedgehog grandma, a squirrel with acorn bread, a bear with a sticky honey cake, a rabbit with carrot soup, a shy little mouse hiding behind the tree, autumn leaves with tiny handwritten names, the oak hung with leaves as a Thank-You Tree glowing at sunset. Autumn red, gold, pumpkin orange and warm candlelight. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Warm, grateful and gentle.',
  scenes: [
    'Red and gold autumn woods; Grandma Hedgehog handing out acorn-cap invitations.',
    'The child, Lumi the orange fox and Dream the white bunny setting a long table under an oak.',
    'Guests arriving: Squirrel with acorn bread, Bear with honey cake, Rabbit with carrot soup.',
    'Lumi with a basket of blackberries; the child carefully carrying a warm golden pie.',
    'Little Mouse hiding behind the oak with empty paws, whiskers drooping.',
    'The child kneeling kindly beside Little Mouse in the leaves.',
    'Little Mouse writing friends’ names on bright autumn leaves.',
    'Everyone seated, finding their leaf names; Grandma Hedgehog raising a glass.',
    'Bear, Rabbit, Squirrel, Lumi and Dream each saying what they’re thankful for.',
    'Little Mouse speaking quietly; everyone hanging name leaves on the oak.',
    'Passing dishes round the table, laughing and eating.',
    'The Thank-You Tree glowing red and gold at sunset above the happy table.',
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
      ask: 'What pie should {name} bring: a pumpkin pie, or an apple pie?',
      options: [
        {
          icon: '🥧',
          label: 'Pumpkin pie',
          line: '{name} decides on pumpkin pie, sprinkled with cinnamon, still warm from the oven.',
        },
        {
          icon: '🍎',
          label: 'Apple pie',
          line: '{name} decides on apple pie, with a crisscross top, still warm from the oven.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What is {name} thankful for: family, or friends?',
      options: [
        {
          icon: '🏡',
          label: 'My family',
          line: '“I’m thankful for my family,” says {name}. Everyone nods and smiles.',
        },
        {
          icon: '🦊',
          label: 'My friends',
          line: '“I’m thankful for my friends,” says {name}, hugging Lumi and Dream.',
        },
      ],
    },
  ],
} satisfies StarterStory;
