import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Tall, tall Gigi.',
  'Bonk! Ouch.',
  'Peekaboo, Gigi!',
  'Too big to fit.',
  'Sad Gigi.',
  '{name} sits close.',
  'Oh no! The kite!',
  'Too high. Jump!',
  'Gigi can reach!',
  'Up high! Wow!',
  'A tall tea party.',
  'Happy, tall Gigi.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Gigi is a giraffe. She is very, very tall. She is taller than the trees!',
  'Gigi bumps her head on the branches. Bonk! Ouch!',
  'When they play hide-and-seek, everyone can see Gigi’s head. They always find her first.',
  'Her friends have a tea party under a table. But Gigi is too big to fit. She sits all alone.',
  'Gigi is sad. “I wish I was small, like my friends,” she says.',
  '{name}, Lumi and Dream sit with her. “It’s okay to be sad,” says {name}.',
  'Then Little Mouse comes. “Help! My kite is stuck at the top of the tall tree!”',
  'Everyone jumps up to get it. But they are too short.',
  '“Gigi, you can reach it!” says {name}. Gigi stretches her long neck and gets the kite!',
  'Then Gigi gives everyone a ride. They can see so far from up there!',
  '{name} has an idea. “Next time, let’s have our tea party on the hill. We’ll all fit there!”',
  'Gigi smiles. “Maybe tall is just right for me!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Gigi the giraffe is the tallest animal in the whole meadow. Taller than the trees!',
  'Gigi bumps her head on branches. Bonk! She has to duck under every doorway.',
  'In hide-and-seek, Gigi’s head sticks up above every bush. She is always found first.',
  'At the tea party under the big table, Gigi can’t fit. She sits outside, all alone.',
  'Gigi sits by the pond and sighs. “I wish I were small, like everybody else.”',
  '{name}, Lumi and Dream sit with her. “It’s okay to feel sad,” says {name}. “We’re here.”',
  'Suddenly, Little Mouse squeaks. “My kite! It’s stuck at the top of the tall tree!”',
  'Everyone jumps and stretches and climbs. But nobody can reach. They are all too short.',
  '{name} turns to Gigi. “You can reach!” Gigi stretches up and gently lifts the kite down.',
  'Then Gigi gives everyone a ride up high. They can see the whole meadow. “Wow!”',
  '{name} has an idea. The next tea party will be on the hilltop, where everyone fits.',
  'Gigi smiles a big, tall smile. “Maybe tall is just right for me,” she says.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Gigi the giraffe is the tallest animal in the whole meadow. She is taller than the bushes, taller than the fences, and even taller than some of the trees.',
  'But being tall is tricky. Gigi bumps her head on branches. Bonk! She has to bend right down to get through every doorway. And her legs get tangled on the swings.',
  'When the animals play hide-and-seek, Gigi’s long neck sticks up above every bush. “Found you, Gigi!” they call. She is always found first.',
  'At the tea party, everybody squeezes under the big wooden table. But Gigi can’t fit. She sits outside on her own, feeling left out.',
  'So Gigi walks down to the pond and sits by the water, looking at her long reflection. “I wish I were small,” she sighs, “like everybody else.”',
  '{name}, Lumi the fox and Dream the bunny come and sit beside her. “It’s okay to feel sad,” says {name} gently. “Feelings are allowed. We’re right here with you.”',
  'Suddenly, they hear a squeak. Little Mouse is running toward them. “Help! My new kite is stuck at the very top of the tallest tree!”',
  'Everyone hurries over. They jump. They stretch. Lumi tries to climb. Dream bounces as high as she can. But nobody can reach. They are all too short.',
  '{name} turns to Gigi and smiles. “Gigi, you can reach!” So Gigi stretches her long, long neck right up to the top and lifts the kite down, ever so gently.',
  'Little Mouse cheers. Then Gigi lowers her neck and gives everyone a ride up high. From up there, they can see the whole meadow, the river and the hills. “Wow!”',
  '{name} has an idea. “Next time, let’s have the tea party up on the hilltop, on a big blanket, where everybody fits, tall and small.” Everyone agrees.',
  'Gigi smiles a big, tall smile, the tallest smile in the meadow. “Maybe being tall isn’t too tall at all,” she says. “Maybe it’s just right for me.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Gigi the giraffe is the tallest animal in the whole meadow. She is taller than the bushes, taller than the fences, and even taller than some of the trees. When she stands up, the birds say hello to her.',
  'But being tall can be tricky. Gigi bumps her head on low branches. Bonk! She has to bend right down to squeeze through every doorway. And her long legs get tangled up on the swings.',
  'When the animals play hide-and-seek, Gigi’s long, spotty neck sticks up above every bush and every wall. “Found you, Gigi!” they call, every time. She is always the very first one found.',
  'At the tea party, everybody squeezes in under the big wooden table, all cozy together. But Gigi can’t fit, no matter how she folds herself. She sits outside on her own, feeling left out.',
  'So Gigi walks slowly down to the pond and sits by the water, looking at her long, long reflection. “I wish I were small,” she sighs, “just like everybody else.”',
  '{name}, Lumi the fox and Dream the bunny come and sit down beside her. “It’s okay to feel sad,” says {name} gently. “Feelings are allowed. And we’re right here with you.”',
  'Suddenly, they hear a squeak. Little Mouse is running toward them as fast as her tiny legs can go. “Help! My new kite is stuck at the very top of the tallest tree!”',
  'Everyone hurries over. They jump. They stretch. Lumi tries to climb the trunk. Dream bounces as high as she possibly can. But nobody can reach it. They are all much too short.',
  '{name} turns to Gigi and smiles. “Gigi, you can reach it!” So Gigi stretches her long, long neck right up to the very top of the tree and lifts the kite down, ever so gently.',
  'Little Mouse cheers and claps. Then Gigi lowers her neck like a slide and gives everyone a ride up high. From up there, they can see the whole meadow, the winding river and the far blue hills. “Wow!”',
  '{name} has an idea. “Next time, let’s have the tea party up on the hilltop, on a great big blanket, where everybody fits, tall and small.” Everyone agrees at once.',
  'Gigi smiles a big, tall smile, the tallest smile in the whole meadow. “Maybe being tall isn’t too tall at all,” she says softly. “Maybe it’s just exactly right for me.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Gigi the giraffe is the tallest animal in the whole meadow. She is taller than the bushes, taller than the fences, and even taller than some of the trees. When she stands up straight, the birds in their nests say good morning to her.',
  'But being tall can be tricky. Gigi bumps her head on low branches. Bonk! She has to bend right down to squeeze through every doorway, like going under a limbo stick. And her long, knobbly legs always get tangled up on the swings.',
  'When the animals play hide-and-seek, Gigi’s long, spotty neck sticks up above every bush and every wall, no matter where she hides. “Found you, Gigi!” they call, every single time. She is always the very first one found.',
  'At the tea party, everybody squeezes in under the big wooden table, all cozy together, passing cakes. But Gigi can’t fit, no matter how she folds and bends and tucks herself. So she sits outside on her own, feeling very left out.',
  'Gigi walks slowly down to the pond and sits by the water, looking at her long, long reflection wobbling on the surface. “I wish I were small,” she sighs, and a tear plops into the pond. “Just like everybody else.”',
  '{name}, Lumi the fox and Dream the bunny come and sit down beside her, close and quiet. “It’s okay to feel sad,” says {name} gently. “Feelings are allowed, all of them. And we’re right here with you for as long as you need.”',
  'Suddenly, they hear a frantic squeak. Little Mouse is running toward them as fast as her tiny legs can go, tail flying. “Help! Help! My brand-new kite is stuck at the very top of the tallest tree in the meadow!”',
  'Everyone hurries over to the tree. They jump. They stretch. Lumi tries to climb the slippery trunk. Dream bounces as high as she possibly can, ears flapping. But nobody can reach it. They are all much, much too short.',
  '{name} turns to Gigi and smiles. “Gigi, you can reach it!” Gigi blinks. Then she stretches her long, long neck right up to the very top of the tree, past the birds’ nests, and lifts the kite down between her lips, ever so gently.',
  'Little Mouse cheers and claps and hugs Gigi’s hoof. Then Gigi lowers her neck like a slide and gives everyone a ride up high. From up there, they can see the whole meadow, the winding river and the far blue hills. “Wow!” they breathe.',
  '{name} has an idea. “Next time, let’s have the tea party up on the hilltop, on a great big picnic blanket, where everybody fits, tall and small.” Everyone agrees at once, and Little Mouse says she’ll bring the kite.',
  'Gigi smiles a big, tall smile, quite possibly the tallest smile in the whole meadow. “Maybe being tall isn’t too tall at all,” she says softly, looking out at the hills. “Maybe it’s just exactly right for me.”',
];

export default {
  id: 'giraffe-who-felt-too-tall',
  title: 'The Giraffe Who Felt Too Tall',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'Gigi the giraffe is the tallest animal in the meadow. She bumps her head, she’s always found first at hide-and-seek, and she can’t fit under the tea party table. She wishes she were small.',
  lesson:
    'It’s okay to feel different. The things that make us different are often our special gifts.',
  artStyle:
    'Warm, gentle feelings picture-book art in soft watercolor and colored pencil: a sunny meadow, a very tall, sweet giraffe named Gigi with big eyelashes bumping her head on a branch, her spotty neck poking above bushes in hide-and-seek, small animals squeezed under a wooden tea-party table, Gigi alone by a pond looking at her long reflection, a little mouse with a kite stuck at the top of a tall tree, Gigi lifting it down gently, friends riding up high on Gigi’s neck, a hilltop picnic. Soft greens, buttery yellow, warm giraffe orange and sky blue. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Tender, warm and reassuring.',
  scenes: [
    'Gigi the very tall giraffe in a sunny meadow, taller than the trees.',
    'Gigi bumping her head on a branch and ducking through a doorway.',
    'Hide-and-seek: Gigi’s spotty neck sticking up above a bush.',
    'Small animals squeezed under a tea-party table; Gigi sitting outside alone.',
    'Gigi sitting by a pond looking sadly at her long reflection.',
    'The child, Lumi the orange fox and Dream the white bunny sitting close beside Gigi.',
    'Little Mouse running up, pointing at her kite stuck at the top of a tall tree.',
    'Everyone jumping and stretching; Lumi climbing, Dream bouncing; nobody can reach.',
    'Gigi stretching her long neck to gently lift the kite down.',
    'Friends riding high on Gigi’s neck, gazing over the meadow, river and hills.',
    'The child sharing an idea for a hilltop tea party; everyone nodding.',
    'Gigi smiling a big, tall smile at a picnic on the hilltop with all her friends.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'How should {name} comfort Gigi: a big hug around her leg, or a gentle pat on her nose?',
      options: [
        {
          icon: '🤗',
          label: 'A leg hug',
          line: '{name} gives Gigi’s long leg a big, warm hug. Gigi feels a tiny bit better.',
        },
        {
          icon: '🦒',
          label: 'A nose pat',
          line: 'Gigi lowers her head, and {name} gives her soft nose a gentle pat. Gigi smiles a little.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} spot from up high: a rainbow over the hills, or a boat on the river?',
      options: [
        {
          icon: '🌈',
          label: 'A rainbow',
          line: '“Look, a rainbow over the hills!” calls {name}. Only Gigi could have shown them that.',
        },
        {
          icon: '⛵',
          label: 'A boat',
          line: '“Look, a little boat on the river!” calls {name}. Only Gigi could have shown them that.',
        },
      ],
    },
  ],
} satisfies StarterStory;
