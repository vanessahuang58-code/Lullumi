import type { PageTexts, StarterStory } from './types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'It’s a tea party in the garden. {name}, Lumi the fox and Dream the bunny have cakes and tiny cups. Dream builds a tall, tall tower of sugar cubes. Then Lumi’s tail swishes, and oops! The tower falls down.',
  'Dream gets so cross. “Grrrr!” Her ears go pink and hot. She stamps her foot. And in her teacup, a tiny dark storm cloud appears. Rumble, rumble.',
  'The little cloud is grumpy too. It grows. Thunder grumbles. A tiny zigzag of lightning flashes. Rain splashes all over the cakes. Plip, plop, splat!',
  '“Go away, storm!” says Lumi. The storm gets bigger. “STOP IT!” shouts Dream. The storm gets even bigger! Now it’s raining on the whole garden, and the cat runs inside.',
  'Everyone hides under the table. The wind blows the napkins into the trees. “What do we do?” asks Lumi. Dream folds her arms, still feeling stormy inside.',
  '{name} watches very closely. When Dream huffs, the storm puffs. When Dream stamps, the storm thunders. “It’s copying you, Dream!” says {name}. “It’s your grumpy feeling!”',
  '“Let’s try something,” says {name}. “Smell the flower,” and they breathe in slowly. “Blow out the candle,” and they breathe out slowly. Dream tries it. The storm gets a little smaller.',
  'They do it again, and again. Then Dream says, “I’m cross because my tower fell.” “I’m sorry,” says Lumi. “It was an accident.” The storm shrinks to the size of a pillow, then a teacup.',
  'The little cloud gives a gentle sprinkle, and a rainbow appears over the teapot. Then everyone builds a new sugar tower together, even taller than before.',
  'The tiny cloud still lives in Dream’s teacup, puffing happily. And whenever anyone feels grumpy, it gives a tiny rumble to remind them: smell the flower, blow out the candle. {name} smiles.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'It’s a tea party in the garden. {name}, Lumi the fox and Dream the bunny have little cakes and tiny cups. Dream builds a tall, tall tower of sugar cubes, very carefully. Then Lumi’s tail swishes, and oops! The tower tumbles down.',
  'Dream gets so cross. “Grrrr!” Her ears go pink and hot. She stamps her foot, hard. And in her teacup, a tiny dark storm cloud appears, swirling. Rumble, rumble.',
  'The little cloud is grumpy too, and it starts to grow. Thunder grumbles. A tiny zigzag of lightning flashes. Rain splashes all over the cakes and the cream. Plip, plop, splat!',
  '“Go away, storm!” says Lumi. But the storm only gets bigger. “STOP IT!” shouts Dream. The storm gets even bigger! Now it’s raining on the whole garden, and the cat runs inside.',
  'Everyone hides under the table. The wind blows the napkins up into the trees. “What do we do now?” asks Lumi. Dream folds her arms, still feeling all stormy inside.',
  '{name} watches very closely. When Dream huffs, the storm puffs. When Dream stamps, the storm thunders. “It’s copying you, Dream!” says {name}. “The storm is your grumpy feeling!”',
  '“Let’s try something,” says {name}. “Smell the flower,” and they all breathe in slowly. “Blow out the candle,” and they breathe out slowly. Dream tries it too. The storm gets a little bit smaller.',
  'They do it again, and again. Then Dream says, “I’m cross because my tower fell.” “I’m sorry,” says Lumi. “It was an accident.” The storm shrinks to the size of a pillow, then a teacup.',
  'The little cloud gives a gentle sprinkle, and a rainbow appears over the teapot. Then everyone builds a brand-new sugar tower together, even taller than before.',
  'The tiny cloud still lives in Dream’s teacup, puffing happily. And whenever anyone feels grumpy, it gives a tiny rumble to remind them: smell the flower, blow out the candle. {name} smiles.',
];

/** Ages 6-7 at the hardest level and ages 8-9 at the middle level share these words. */
const sixToSevenChallenging: PageTexts = [
  'It’s a tea party in the garden, with a checked tablecloth. {name}, Lumi the fox and Dream the bunny have little cakes and tiny cups. Dream spends ages building a tall, tall tower of sugar cubes, very carefully. Then Lumi’s tail swishes, and oops! The whole tower tumbles down.',
  'Dream gets so cross. “Grrrr!” Her ears go pink and hot, right to the tips. She stamps her foot, hard. And in her teacup, a tiny dark storm cloud appears, swirling round and round. Rumble, rumble.',
  'The little cloud is grumpy too, and it starts to grow. Thunder grumbles like a tummy. A tiny zigzag of lightning flashes. Rain splashes all over the cakes and the cream and the jam. Plip, plop, splat!',
  '“Go away, storm!” says Lumi. But the storm only gets bigger. “STOP IT!” shouts Dream. The storm gets even bigger! Now it’s raining on the whole garden, the flowers are bending, and the cat runs inside.',
  'Everyone hides under the table. The wind blows the napkins up into the trees, like flags. “What do we do now?” asks Lumi. Dream folds her arms, still feeling all stormy and grumbly inside.',
  '{name} watches the storm very closely. When Dream huffs, the storm puffs. When Dream stamps, the storm thunders. When Dream scowls, the clouds get darker. “It’s copying you, Dream!” says {name}. “The storm is your grumpy feeling!”',
  '“Let’s try something,” says {name}. “Smell the flower,” and they all breathe in slowly through their noses. “Blow out the candle,” and they all breathe out slowly. Dream tries it too. The storm gets a little bit smaller.',
  'They do it again, and again. Then Dream says how she feels. “I’m cross because my tower fell.” “I’m sorry,” says Lumi. “It was an accident.” The storm shrinks to the size of a pillow, then a teacup.',
  'The little cloud gives a gentle, tinkly sprinkle, and a rainbow appears right over the teapot. Then everyone builds a brand-new sugar tower together, taking turns, until it’s even taller than before.',
  'The tiny cloud still lives in Dream’s teacup, puffing happily. And whenever anyone feels grumpy, it gives a tiny rumble to remind them: smell the flower, blow out the candle. {name} smiles. Even storms can be friends.',
];

export default {
  id: 'grumpy-storm-in-dreams-teacup',
  title: 'The Grumpy Storm in Dream’s Teacup',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'When Dream’s sugar-cube tower falls down, she gets so cross that a tiny storm cloud appears in her teacup. And the angrier everyone gets, the bigger the storm grows!',
  lesson:
    'Big feelings are okay. Slow breaths and saying how you feel can turn a storm back into a little cloud.',
  artStyle:
    'Whimsical, expressive garden picture-book art with soft watercolor and exaggerated scale: a cozy tea party on a checked tablecloth, a tall tower of sugar cubes, a tiny swirling storm cloud growing out of a teacup into a huge grumbly storm over the garden, zigzag lightning, rain splashing on cakes, napkins blowing into trees like flags, friends hiding under the table, the storm shrinking back to a tiny puffy cloud, a rainbow over a teapot. Stormy purples and greys that turn into soft rainbow pastels. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny whose ears turn pink when cross. Funny, honest and gentle.',
  scenes: [
    'A garden tea party: the child, Lumi the orange fox and Dream the white bunny; Lumi’s tail knocking over Dream’s tall sugar-cube tower.',
    'Dream stamping her foot with pink ears; a tiny dark storm cloud swirling up out of her teacup.',
    'The storm growing over the table: grumbly thunder, tiny lightning, rain splashing on the cakes.',
    'A huge storm over the whole garden; Lumi and Dream shouting at it; the cat running inside.',
    'The friends hiding under the table while napkins blow into the trees.',
    'The child watching closely as the storm copies Dream’s huffs and stamps.',
    'The child showing Dream how to smell the flower and blow out the candle; the storm shrinking.',
    'Dream saying how she feels and Lumi saying sorry; the storm shrinking to the size of a teacup.',
    'A tiny cloud sprinkling a rainbow over the teapot; the friends building a new sugar tower together.',
    'The tiny puffy cloud living happily in Dream’s teacup; the child smiling.',
  ],
  text: {
    '2-3': {
      simple: [
        'Oops! It fell!',
        'Grrr! Cross!',
        'Rumble! Rain!',
        'Bigger! Bigger!',
        'Hide!',
        'It copies Dream!',
        'Smell. Blow.',
        'Sorry, Dream.',
        'A rainbow!',
        'A little cloud, {name}!',
      ],
      harder: [
        'Oops! Dream’s tower falls.',
        'Dream is cross. Grrr!',
        'A storm comes out of her cup!',
        'The storm gets bigger!',
        'They hide under the table.',
        '{name} says, “It’s copying you!”',
        'Smell the flower. Blow slowly.',
        'Lumi says, “Sorry, Dream.”',
        'The storm makes a rainbow!',
        'A tiny cloud says hi to {name}.',
      ],
      challenging: [
        'Oops! Lumi’s tail knocks over Dream’s tower.',
        'Dream is so cross. A storm comes out of her cup!',
        'Rumble! Rain splashes on all the cakes!',
        '“Stop it!” But the storm gets even bigger!',
        'Everyone hides under the table. Whoosh!',
        '{name} sees the storm is copying Dream!',
        'Smell the flower, blow the candle. Slowly.',
        '“I’m cross,” says Dream. “Sorry,” says Lumi.',
        'The storm shrinks and makes a rainbow!',
        'A tiny cloud lives in Dream’s cup now, {name}!',
      ],
    },
    '4-5': {
      simple: [
        'The friends are having a tea party. Dream makes a tall tower out of sugar cubes. Swish! Lumi’s tail knocks it over. Oops!',
        'Dream is so cross that she stamps her foot. Then a tiny storm cloud pops out of her teacup!',
        'Dream gets more cross, and the storm gets bigger. Thunder rumbles, and rain splashes on the cakes!',
        '“Go away!” they shout at the storm. But shouting makes it even bigger!',
        'The wind blows hard. Whoosh! The napkins fly away. Everyone hides under the table.',
        '{name} looks closely. When Dream huffs, the storm puffs! “It is your cross feeling, Dream!” says {name}. “It does what you do.”',
        '“If you feel calm, the storm will be calm,” says {name}. “Breathe in, like you smell a flower. Breathe out, like you blow out a candle.” Slowly!',
        '“I’m cross because my tower fell,” says Dream. “I’m sorry,” says Lumi. “I didn’t mean to.” Dream feels better, and the storm gets small!',
        'Now it is just a little cloud. It makes a tiny rainbow. The friends build a new sugar tower together.',
        'The tiny cloud lives in Dream’s teacup now. If someone gets grumpy, it tells them to breathe slowly. Hello, {name}!',
      ],
      harder: [
        'At a garden tea party, Dream builds a tall sugar-cube tower. But Lumi’s tail swishes, and it falls down!',
        'Dream is so cross. “Grrr!” She stamps her foot. And a tiny storm cloud appears in her teacup!',
        'The grumpy cloud grows. Thunder grumbles, lightning zigzags, and rain splashes on the cakes! The crosser Dream gets, the bigger it grows.',
        '“Go away!” says Lumi. “STOP IT!” shouts Dream. But the storm just gets bigger and bigger!',
        'Everyone hides under the table, and the napkins blow into the trees. “What do we do?” cries Lumi. “It won’t stop!”',
        '{name} watches closely. When Dream huffs, the storm puffs. “It’s copying you, Dream! It’s your grumpy feeling! If you calm down, the storm will calm down too.”',
        '“Smell the flower,” says {name}, breathing in slowly. “Blow out the candle.” Dream tries, and the storm shrinks!',
        'Dream says, “I’m cross because my tower fell.” Lumi says, “Sorry, it was an accident.” The storm shrinks more!',
        'Dream isn’t cross anymore. The little cloud sprinkles a rainbow over the teapot, and they build a new tower together, even taller.',
        'Now the tiny cloud lives in Dream’s teacup. When anyone gets grumpy, it rumbles: “Smell the flower!” {name} smiles.',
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
        'It’s a tea party in the garden, with a red checked tablecloth and the best teapot. {name}, Lumi the fox and Dream the bunny have little cakes and tiny cups. Dream spends ages building a tall, tall tower of sugar cubes, holding her breath with every one. Then Lumi’s tail swishes, and oops! The whole tower tumbles down.',
        'Dream gets so cross that she can’t even speak at first. “Grrrr!” Her ears go pink and hot, right to the very tips. She stamps her foot, hard. And in her teacup, a tiny dark storm cloud appears, swirling round and round like a little whirlpool. Rumble, rumble.',
        'The little cloud is grumpy too, and it starts to grow. Thunder grumbles like a hungry tummy. A tiny zigzag of lightning flashes across the table. Rain splashes all over the cakes and the cream and the strawberry jam. Plip, plop, splat!',
        '“Go away, storm!” says Lumi. But the storm only gets bigger. “STOP IT!” shouts Dream, louder than ever. The storm gets even bigger! Now it’s raining on the whole garden, the flowers are bending over, and the cat runs inside in a huff.',
        'Everyone dives under the table to hide. The wind blows the napkins up into the trees, where they flap like flags. “What do we do now?” asks Lumi, ears flat. Dream folds her arms tightly, still feeling all stormy and grumbly inside.',
        '{name} watches the storm very closely, like a weather scientist. When Dream huffs, the storm puffs. When Dream stamps, the storm thunders. When Dream scowls, the clouds get darker. “It’s copying you, Dream!” says {name}. “The storm is your grumpy feeling!”',
        '“Let’s try something,” says {name} calmly. “Smell the flower,” and they all breathe in slowly through their noses. “Blow out the candle,” and they all breathe out slowly, slowly. Dream tries it too, frowning at first. The storm gets a little bit smaller.',
        'They do it again, and again. Then Dream finds the words for how she feels. “I’m cross because my tower fell, and I worked really hard on it.” “I’m sorry,” says Lumi. “It was an accident.” The storm shrinks to the size of a pillow, then a teacup.',
        'The little cloud gives a gentle, tinkly sprinkle, and a rainbow appears right over the teapot, bright as a ribbon. Then everyone builds a brand-new sugar tower together, taking turns and holding it steady, until it’s even taller than before.',
        'The tiny cloud still lives in Dream’s teacup, puffing happily like a pet. And whenever anyone feels grumpy, it gives a tiny rumble to remind them: smell the flower, blow out the candle. {name} smiles. It turns out even storms can be friends.',
      ],
    },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'What should {name} save from the rain first: the cakes, or the tiny teacups?',
      options: [
        {
          icon: '🧁',
          label: 'The cakes',
          line: '{name} grabs the plate of cakes and tucks it under the table. Only one cake got soggy.',
        },
        {
          icon: '🫖',
          label: 'The teacups',
          line: '{name} scoops up the tiny teacups and wraps them in a napkin. Not one cup got wet.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} cheer for Dream for calming the storm: a high five, or a happy dance?',
      options: [
        {
          icon: '✋',
          label: 'A high five',
          line: '{name} gives Dream a big high five. Dream’s ears go back to their normal fluffy white.',
        },
        {
          icon: '💃',
          label: 'A happy dance',
          line: '{name} does a happy dance, and the little cloud wiggles along in the teacup.',
        },
      ],
    },
  ],
} satisfies StarterStory;
