import type { PageTexts, StarterStory } from './types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'In a sunny meadow lives Prickles, a little porcupine covered in thousands of spiky quills. Prickles is kind and funny and loves everyone. But Prickles wants one thing more than anything in the world: a hug.',
  'Prickles asks Bear for a hug. “OUCH!” Bear jumps up high. Prickles asks Rabbit. “OUCH!” Rabbit hops away. Everyone loves Prickles, but nobody can hug him. Prickles sits alone under a tree.',
  '{name}, Lumi the fox and Dream the bunny find him there, looking sad. “What’s wrong, Prickles?” asks {name}. Prickles sniffs. “Nobody can hug me. I’m just too prickly.”',
  'Lumi has an idea. They cover Prickles in pillows, so many that he looks like a giant marshmallow. But he can’t walk! He wobbles, topples over, and rolls all the way down the hill. Bonk!',
  'Dream has an idea. She tries to brush the quills down flat. But boing, boing, boing! They pop right back up. Prickles sighs. “My quills keep me safe. I can’t take them off.”',
  '{name} sits down and thinks very hard. Then {name} says something wise. “Prickles, you don’t need to change. Maybe the hug needs to change!”',
  '{name} looks closely at Prickles. The quills are all on his back. His nose, his paws and his round tummy are soft and fuzzy. “Your front is soft!” says {name}. “We can do a gentle front hug!”',
  'And they invent more hugs too. A blanket hug, wrapped in a big fluffy blanket. A nose-boop hug. A paw-holding hug. And a heart hug, with hands in a heart shape, that works from far away.',
  'Soon the whole meadow is learning the new hugs. Bear gives a blanket hug. The rabbits boop noses. The birds make little wing hearts. Prickles has never felt so loved.',
  'At sunset, Prickles gives {name} the gentlest front hug, soft and warm. “Best hug ever,” whispers Prickles. And down the hill, Lumi is still wearing one pillow, just in case.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'In a sunny meadow lives Prickles, a little porcupine covered in thousands and thousands of spiky quills. Prickles is kind and funny and loves everyone. But Prickles wants one thing more than anything else in the world: a hug.',
  'Prickles asks Bear for a hug. “OUCH!” Bear jumps up high. Prickles asks Rabbit. “OUCH!” Rabbit hops far away. Everyone loves Prickles, but nobody can hug him. So Prickles sits all alone under a tree.',
  '{name}, Lumi the fox and Dream the bunny find him there, looking very sad. “What’s wrong, Prickles?” asks {name} gently. Prickles sniffs. “Nobody can ever hug me. I’m just too prickly.”',
  'Lumi has an idea. They cover Prickles in pillows, so many that he looks like a giant marshmallow. But now he can’t walk! He wobbles, topples over, and rolls all the way down the hill. Bonk!',
  'Dream has an idea. She tries to brush all the quills down flat. But boing, boing, boing! They pop right back up again. Prickles sighs. “My quills keep me safe. I can’t just take them off.”',
  '{name} sits down in the grass and thinks very hard. Then {name} says something wise. “Prickles, you don’t need to change at all. Maybe the hug is what needs to change!”',
  '{name} looks very closely at Prickles. All the quills are on his back. His nose, his little paws and his round tummy are soft and fuzzy. “Your front is soft!” says {name}. “We can do a gentle front hug!”',
  'And they invent even more hugs. A blanket hug, wrapped in a big fluffy blanket. A nose-boop hug. A paw-holding hug. And a heart hug, with hands in a heart shape, that works from far away.',
  'Soon the whole meadow is learning the new hugs. Bear gives a big blanket hug. The rabbits boop noses. The birds make little wing hearts in the air. Prickles has never felt so loved.',
  'At sunset, Prickles gives {name} the gentlest front hug, soft and warm. “That’s the best hug ever,” whispers Prickles. And down the hill, Lumi is still wearing one pillow, just in case.',
];

/** Ages 6-7 at the hardest level and ages 8-9 at the middle level share these words. */
const sixToSevenChallenging: PageTexts = [
  'In a sunny meadow full of daisies lives Prickles, a little porcupine covered in thousands and thousands of spiky quills. Prickles is kind and funny and shares his berries with everyone. But Prickles wants one thing more than anything else in the whole world: a hug.',
  'Prickles asks Bear for a hug. “OUCH!” Bear jumps up so high that he lands in a bush. Prickles asks Rabbit. “OUCH!” Rabbit hops far, far away. Everyone loves Prickles, but nobody can hug him. So Prickles sits all alone under a tree.',
  '{name}, Lumi the fox and Dream the bunny find him there, looking very sad, with his nose pointing at the ground. “What’s wrong, Prickles?” asks {name} gently. Prickles sniffs. “Nobody can ever hug me. I’m just too prickly.”',
  'Lumi has an idea. They cover Prickles in pillows, so many pillows that he looks like a giant marshmallow. But now he can’t walk! He wobbles, topples over, and rolls all the way down the hill, bonk, bonk, bonk, into a haystack.',
  'Dream has an idea. She tries to brush all the quills down flat, like combing hair. But boing, boing, boing! They pop right back up again. Prickles sighs a long sigh. “My quills keep me safe. I can’t just take them off.”',
  '{name} sits down in the soft grass and thinks very, very hard. Then {name} says something wise. “Prickles, you don’t need to change at all. You’re just right. Maybe it’s the hug that needs to change!”',
  '{name} looks very closely at Prickles. All the spiky quills are on his back. But his nose, his little paws and his round tummy are soft and fuzzy. “Your front is soft!” says {name}. “We can do a gentle front hug!”',
  'And then they invent even more hugs. A blanket hug, all wrapped up in a big fluffy blanket. A nose-boop hug. A paw-holding hug. And a heart hug, with two hands in a heart shape, that works even from far away.',
  'Soon the whole meadow is learning the new hugs. Bear gives a big blanket hug. The rabbits boop noses, one after another. The birds make little wing hearts in the air. Prickles has never, ever felt so loved.',
  'At sunset, Prickles gives {name} the gentlest front hug, soft and warm as a muffin. “That’s the best hug ever,” whispers Prickles. And down the hill, Lumi is still wearing one pillow on top, just in case.',
];

export default {
  id: 'porcupine-who-wanted-a-hug',
  title: 'The Porcupine Who Wanted a Hug',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'Prickles the porcupine wants a hug more than anything, but everyone who tries says “OUCH!” You, Lumi and Dream try pillows and brushes, then find a much better idea.',
  lesson:
    'You don’t have to change who you are to be loved: there are many ways to show someone you care.',
  artStyle:
    'Warm, tender picture-book art with soft gouache and fuzzy textures: a sunny daisy meadow, a small round porcupine named Prickles with a soft fuzzy face and tummy and a back of spiky quills, a big brown bear landing in a bush, hopping rabbits, Prickles covered in pillows like a giant marshmallow, a brush bouncing off springy quills, a big fluffy blanket hug, nose boops and paw-holding, birds making wing hearts, a golden sunset. Meadow greens, buttery yellows and soft pinks. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Gentle, funny and loving.',
  scenes: [
    'A sunny daisy meadow: Prickles the little porcupine with spiky quills and a soft fuzzy face, looking hopeful.',
    'Bear jumping up and Rabbit hopping away shouting ouch; Prickles sitting alone under a tree.',
    'The child, Lumi the orange fox and Dream the white bunny finding sad Prickles under the tree.',
    'Prickles covered in pillows like a giant marshmallow, toppling and rolling down a hill.',
    'Dream brushing Prickles’ quills flat as they boing back up.',
    'The child sitting in the grass, thinking hard, then smiling with an idea.',
    'The child pointing to Prickles’ soft fuzzy tummy, nose and paws.',
    'The friends trying new hugs: a blanket hug, a nose boop, holding paws and a heart made with hands.',
    'The whole meadow sharing new hugs: Bear in a blanket hug, rabbits booping noses, birds making wing hearts.',
    'Sunset: Prickles giving the child a gentle front hug; Lumi still wearing one pillow.',
  ],
  text: {
    '2-3': {
      simple: [
        'Prickles wants a hug.',
        'Ouch! Ouch!',
        'Sad Prickles.',
        'Pillows! Roll!',
        'Brush! Boing!',
        'Hmm… an idea!',
        'A soft tummy!',
        'Boop! Hold paws!',
        'Hugs for all!',
        'A soft hug, {name}!',
      ],
      harder: [
        'Prickles wants a big hug.',
        'But hugs go OUCH!',
        'Prickles feels sad.',
        'Pillows? He rolls away!',
        'Brush? Boing! No.',
        '{name} has a new idea.',
        'His tummy is soft!',
        'Nose boops! Paw hugs!',
        'Everyone learns new hugs.',
        'Prickles hugs {name}. Aww!',
      ],
      challenging: [
        'Prickles the porcupine wants a hug more than anything.',
        'But everyone says “OUCH!” His quills are spiky!',
        'Prickles sits alone. “I’m too prickly,” he says.',
        'They try pillows. Prickles rolls down the hill!',
        'They try a brush. Boing! The quills pop up.',
        '“Let’s change the hug, not you!” says {name}.',
        'Prickles has a soft, fuzzy tummy and nose!',
        'Blanket hugs, nose boops and heart hugs!',
        'The whole meadow learns the new hugs.',
        'Prickles gives {name} a gentle hug. The best!',
      ],
    },
    '4-5': {
      simple: [
        'Prickles is a little porcupine. He has sharp spikes called quills all over his back. He really, really wants a hug.',
        'Bear tries to hug him. “OUCH!” Rabbit tries too. “OUCH!” The quills are too sharp!',
        '{name}, Lumi and Dream find Prickles all alone. He is sad. “Nobody can hug me,” he says.',
        'Lumi ties soft pillows all over him. But now he’s so round that he rolls down the hill! Bonk!',
        'Dream tries to brush the spikes down flat. Boing! They pop right back up.',
        '{name} thinks. “Your spikes keep you safe,” says {name}. “You don’t have to change. We need a new kind of hug!”',
        '{name} looks closely. Prickles has a soft, fuzzy tummy! There are no spikes there. So a hug from the front won’t hurt!',
        'They think of more hugs. You can boop noses. You can hug with a blanket. You can make a heart with your hands!',
        'They show all the animals. Now everyone can hug Prickles, and Prickles is so happy!',
        'Prickles gives {name} a soft hug from the front. It’s the best hug ever!',
      ],
      harder: [
        'Prickles is a kind little porcupine with thousands of spiky quills. More than anything, Prickles wants a hug.',
        'Bear tries to hug him. “OUCH!” Rabbit tries too. “OUCH!” So Prickles sits alone under a tree.',
        '{name}, Lumi and Dream find him. “What’s wrong?” asks {name}. “Nobody can hug me,” says Prickles.',
        'Lumi covers him in pillows. He looks like a marshmallow! But he topples over and rolls down the hill. Bonk!',
        'Dream tries to brush his quills flat. Boing, boing! They pop right back up. “They keep me safe,” says Prickles.',
        '{name} thinks hard. “You don’t need to change, Prickles. Maybe the hug needs to change!”',
        '{name} looks closely. Prickles’ nose, paws and tummy are soft! “We can do a gentle front hug!” No spikes there!',
        'They invent more hugs: a blanket hug, a nose-boop hug, a paw hug, and a heart hug made with hands.',
        'Soon the whole meadow is doing the new hugs. Bear gives a blanket hug, and the rabbits boop noses!',
        'At sunset, Prickles gives {name} a soft, gentle hug. “Best hug ever!” And Lumi still wears one pillow!',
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
        'In a sunny meadow full of daisies lives Prickles, a little porcupine covered in thousands and thousands of spiky quills. Prickles is kind and funny, tells wonderful stories, and shares his berries with everyone. But Prickles wants one thing more than anything else in the whole wide world: a hug.',
        'Prickles asks Bear for a hug. “OUCH!” Bear jumps up so high that he lands in a bush. Prickles asks Rabbit. “OUCH!” Rabbit hops far, far away, rubbing her nose. Everyone loves Prickles, but nobody can hug him. So Prickles sits all alone under a tree, feeling small.',
        '{name}, Lumi the fox and Dream the bunny find him there, looking very sad, with his little nose pointing at the ground. “What’s wrong, Prickles?” asks {name} gently, sitting down beside him. Prickles sniffs. “Nobody can ever hug me. I’m just too prickly.”',
        'Lumi has an idea. They cover Prickles in pillows, so many pillows that he looks like a giant marshmallow with feet. But now he can’t walk! He wobbles, topples over, and rolls all the way down the hill, bonk, bonk, bonk, into a haystack. Even Prickles has to giggle.',
        'Dream has an idea. She tries to brush all the quills down flat, like combing very spiky hair. But boing, boing, boing! They pop right back up again, every single one. Prickles sighs a long sigh. “My quills keep me safe. I can’t just take them off.”',
        '{name} sits down in the soft grass and thinks very, very hard. Then {name} says something wise. “Prickles, you don’t need to change at all. You’re exactly right the way you are. Maybe it’s the hug that needs to change!”',
        '{name} looks very closely at Prickles, the way a scientist would. All the spiky quills are on his back. But his nose, his little paws and his round tummy are soft and fuzzy. “Your front is soft!” says {name}. “We can do a gentle front hug!”',
        'And then they get creative and invent even more hugs. A blanket hug, all wrapped up in a big fluffy blanket. A nose-boop hug. A paw-holding hug. And a heart hug, with two hands in a heart shape, that works even from all the way across the meadow.',
        'Soon the whole meadow is learning the new hugs. Bear gives a big, squashy blanket hug. The rabbits boop noses, one after another, in a long line. The birds make little wing hearts in the air. Prickles has never, ever felt so loved.',
        'At sunset, Prickles gives {name} the gentlest front hug, soft and warm as a fresh muffin. “That’s the best hug ever,” whispers Prickles happily. And down at the bottom of the hill, Lumi is still wearing one pillow on top, just in case.',
      ],
    },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'How should {name} cheer Prickles up first: share a snack, or tell a funny joke?',
      options: [
        {
          icon: '🍓',
          label: 'Share a snack',
          line: '{name} shares some strawberries. Prickles nibbles one and smiles a tiny smile.',
        },
        {
          icon: '😄',
          label: 'Tell a joke',
          line: '{name} tells a silly joke. Prickles snorts with laughter, and his quills wiggle.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Which new hug should {name} teach the meadow first: the nose boop, or the heart hug?',
      options: [
        {
          icon: '👃',
          label: 'The nose boop',
          line: '{name} boops Bear’s big nose. Bear giggles and boops back, ever so gently.',
        },
        {
          icon: '🫶',
          label: 'The heart hug',
          line: '{name} makes a heart with two hands, and soon the whole meadow is full of hearts.',
        },
      ],
    },
  ],
} satisfies StarterStory;
