import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Who is following Tansy?',
  'The moon!',
  'Tansy walks. Moon too.',
  'Tansy runs. Moon too.',
  'Tansy hides. Peek!',
  'Tiptoe. Moon too.',
  'Tired paws.',
  'Hello, {name}.',
  '{name} walks. Moon too!',
  'It’s a friend.',
  'Home. Moon too.',
  'Goodnight, Tansy.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Tansy is a little fox cub. She always thinks that someone is following her.',
  'Tonight she looks up. There is the moon, round and white. It is shining right at her.',
  'Tansy walks across the meadow. She looks back. And the moon walks too.',
  'Tansy runs down the lane, as fast as she can. She looks back. And the moon runs too.',
  'Tansy hides in a hollow log. She waits and waits. Then she peeks out. The moon has found her!',
  'Tansy tiptoes backward, very slowly, very sneaky. And the moon tiptoes too.',
  'Poor Tansy. Her paws are tired. Her tail is dusty. She went such a long way, and the moon is still there.',
  'She stops at a garden gate. Someone in pajamas is sitting on the step. It is {name}.',
  '“The moon is following me!” says Tansy. “It follows me too,” says {name}. “Watch.” {name} walks. And the moon walks too!',
  '“The moon is so far away that it can see all of us,” says {name}. “It isn’t chasing you. It’s a friend, watching over you.”',
  'So Tansy trots home. She looks back. And the moon comes too. This time, she doesn’t mind.',
  'Tansy curls up in her bed, with her tail on her nose. The moon watches over her. Goodnight, moon. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Tansy the fox cub was always quite sure she was being followed. Once, by her own tail. That took all afternoon.',
  'Tonight, Tansy looked up. And there it was, round and white and shining right at her. The moon.',
  'Tansy walked across the meadow, through the tall, wet grass. She looked back. And the moon walked too.',
  'Tansy ran down the lane, past the gate and the sleeping cows. She looked back. And the moon ran too.',
  'Tansy hid in a hollow log and held her breath. She counted to ten. She peeked out. The moon had found her.',
  'So Tansy tiptoed backward, very slowly, very sneaky, all the way to the stream. And the moon tiptoed too.',
  'Poor Tansy. Her paws were tired. Her tail was dusty. Her ears drooped. And the moon was still right there.',
  'At the bottom of a garden, by a little blue gate, someone in pajamas was sitting on the back step. It was {name}.',
  '“The moon is following me,” whispered Tansy. “It follows me too,” said {name}. “Watch.” {name} walked along the fence. And the moon walked too.',
  '“It follows everybody,” said {name}. “It’s so far away, it can look at all of us at once. It’s not chasing. It’s watching over.”',
  'So Tansy trotted home, slow and sleepy, along the stream and up the hill. And the moon came too. This time, she didn’t mind.',
  'Tansy curled up in her den, tail over nose, and didn’t check on it even once. The moon watched. Goodnight, Tansy. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Tansy the fox cub was always quite sure she was being followed. By a beetle. By a butterfly. Once, by her own tail. That one took all afternoon to sort out.',
  'Tonight, at the edge of the woods, Tansy looked up. And there it was, round and white and shining right at her, like a big round eye. The moon.',
  'Tansy walked across the meadow, through the tall, wet grass, where the crickets were singing. She looked back over her shoulder. And the moon walked too.',
  'Tansy ran down the lane, past the gate and the barn and the sleeping cows, as fast as her four paws could go. She looked back. And the moon ran too.',
  'Tansy squeezed into a hollow log and held her breath. She counted all the way to ten, which is a long way for a fox cub. She peeked out. The moon had found her.',
  'So Tansy tiptoed backward, very slowly, very sneakily, one paw at a time, all the way to the edge of the stream. She looked up. And the moon tiptoed too.',
  'Poor Tansy. Her paws were tired. Her tail was dusty. Her ears drooped like two wilted leaves. And the moon was still right there, shining down, not tired at all.',
  'At the bottom of a garden, by a little blue gate, someone in pajamas was sitting on the back step with a cup of warm milk. It was {name}, looking at the moon too.',
  '“The moon is following me,” whispered Tansy. “It follows me too,” said {name}. “Watch.” {name} walked slowly along the fence, all the way to the shed. And the moon walked too.',
  '“It follows everybody,” said {name}. “It’s so far away, it can look at all of us at once, every fox and every kid. It isn’t chasing you. It’s watching over you.”',
  'So Tansy trotted home, slow and sleepy, along the stream and up the hill and under the big oak. And the moon came too, all the way. This time, she didn’t mind at all.',
  'Tansy curled up in her den, tail over nose, and for once she didn’t check whether it was following her. The moon watched over. Goodnight, Tansy. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Tansy the fox cub was always quite sure she was being followed. By a beetle. By a butterfly. By a very slow snail. Once, by her own tail. That one took all afternoon to sort out.',
  'Tonight, at the edge of the woods, Tansy looked up. And there it was, round and white and shining right at her, like a big round eye that never blinked. The moon.',
  'Tansy walked across the meadow, through the tall, wet grass, where the crickets were singing their creaky song. She looked back over her shoulder. And the moon walked too.',
  'Tansy ran down the lane, past the gate and the barn and the sleeping cows, as fast as her four paws could possibly go. She stopped, puffing. She looked back. And the moon ran too.',
  'Tansy squeezed into a hollow log and held her breath. She counted all the way to ten, which is a very long way for a fox cub. Then she peeked out, very slowly. The moon had found her.',
  'So Tansy tiptoed backward, very slowly, very sneakily, one careful paw at a time, all the way to the edge of the stream. She looked up. And the moon tiptoed too.',
  'Poor Tansy. Her paws were tired. Her tail was dusty and full of burrs. Her ears drooped like two wilted leaves. And the moon was still right there, shining down, not even a tiny bit tired.',
  'At the bottom of a garden, by a little blue gate, someone in pajamas was sitting on the back step with a cup of warm milk, looking up at the very same moon. It was {name}.',
  '“The moon is following me,” whispered Tansy. “It follows me too,” said {name}. “Watch.” {name} walked slowly along the fence, all the way to the shed, and looked up. And the moon walked too.',
  '“It follows everybody,” said {name}. “It’s so far away that it can look at all of us at once, every fox and every kid and every cow. It isn’t chasing you, Tansy. It’s watching over you.”',
  'So Tansy trotted home, slow and sleepy, along the stream and up the hill and under the big oak tree. And the moon came too, all the way home. This time, she didn’t mind one little bit.',
  'Tansy curled up in her den, tail over nose, and for once she didn’t check whether it was following her. Outside, the moon kept watch. Goodnight, Tansy. Goodnight, moon. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Tansy the fox cub was always quite sure she was being followed. By a beetle. By a butterfly. By a very slow snail who was not, in fact, going anywhere at all. Once, by her own tail. That one took all afternoon to sort out.',
  'Tonight, at the edge of the woods, Tansy looked up. And there it was, round and white and shining right at her, like a big round eye that never, ever blinked. The moon. “Hmm,” said Tansy, narrowing her eyes.',
  'Tansy walked across the meadow, through the tall, wet grass, where the crickets were singing their creaky little song. She looked back over her shoulder, very casually, as if she didn’t care. And the moon walked too.',
  'Tansy ran down the lane, past the gate and the barn and the sleeping cows, as fast as her four paws could possibly go. She stopped, puffing, and spun around. She looked up. And the moon had run too.',
  'Tansy squeezed into a hollow log that smelled of mushrooms and held her breath. She counted all the way to ten, which is a very long way for a fox cub. Then she peeked out, very, very slowly. The moon had found her.',
  'So Tansy tiptoed backward, very slowly, very sneakily, one careful paw at a time, all the way to the edge of the stream, where the water was full of silver light. She looked up. And the moon tiptoed too.',
  'Poor Tansy. Her paws were tired. Her tail was dusty and full of burrs. Her ears drooped like two wilted leaves. And the moon was still right there, shining down, calm and bright and not even a tiny bit tired.',
  'At the bottom of a garden, by a little blue gate, someone in pajamas was sitting on the back step with a cup of warm milk, looking up at the very same moon. It was {name}, who was also supposed to be asleep.',
  '“The moon is following me,” whispered Tansy. “It follows me too,” said {name}. “Watch.” {name} walked slowly along the fence, past the flowerpots, all the way to the shed, and looked up. And the moon walked too.',
  '“It follows everybody,” said {name}. “It’s so far away that it can look at all of us at once, every fox and every kid and every sleeping cow. It isn’t chasing you, Tansy. It’s watching over you. Like a night-light for everyone.”',
  'So Tansy trotted home, slow and sleepy, along the stream and up the hill and under the big oak tree. And the moon came too, every step of the way home. This time, she didn’t mind one little bit. She even waited for it.',
  'Tansy curled up in her den, tail over nose, and for once she didn’t check whether her tail was following her. Outside, the moon kept watch over the meadow, the garden and the den. Goodnight, Tansy. Goodnight, moon. Goodnight, {name}.',
];

export default {
  id: 'fox-cub-who-followed-the-moon',
  title: 'The Fox Cub Who Followed the Moon',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'tender-lyrical',
  touches: ['slow-down'],
  blurb:
    'Tansy the fox cub is quite sure the moon is following her. She walks, it walks. She runs, it runs. Then she meets {name}, who knows the moon follows everyone.',
  lesson: 'Some things that seem to chase us are really there to watch over us.',
  artStyle:
    'Simple, velvety night picture-book art in soft charcoal and white chalk on deep blue paper, with only one warm color: the fox cub’s russet orange. A big round white moon on every page, always in the same spot above the cub, a silvery meadow of tall wet grass, a lane with a wooden gate, a barn with sleeping cows, a hollow log, a stream full of moonlight, a garden with a little blue gate and a back step, a den under a big oak. Tansy is a small, round fox cub with oversized ears, a white-tipped tail full of burrs and suspicious, narrowed eyes that soften by the end. {name} wears pajamas and holds a cup of warm milk. Quiet, gently funny, calm and cozy.',
  scenes: [
    'Tansy glaring suspiciously at her own tail at the edge of the woods.',
    'Tansy looking up at a big round moon.',
    'Tansy walking through tall wet grass, glancing back at the moon.',
    'Tansy racing down the lane past sleeping cows; the moon above.',
    'Tansy peeking out of a hollow log; the moon right there.',
    'Tansy tiptoeing backward to the silvery stream.',
    'Tired, dusty Tansy with drooping ears under the moon.',
    '{name} on a back step in pajamas with warm milk, meeting Tansy at a blue gate.',
    '{name} walking along the fence, the moon following.',
    '{name} and Tansy sitting together looking up at the moon.',
    'Tansy trotting home under the big oak, the moon above.',
    'Tansy curled in her den, tail over nose, the moon watching.',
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
      ask: 'Far away, {name} sees the moon too. Should {name} wave at it, or blow it a kiss?',
      options: [
        {
          icon: '👋',
          label: 'Wave at it',
          line: 'Far away, in a garden: {name}, waving at the moon.',
        },
        {
          icon: '😘',
          label: 'Blow a kiss',
          line: 'Far away, in a garden: {name}, blowing the moon a kiss.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} do for tired Tansy: share a blanket, or sit close?',
      options: [
        {
          icon: '🛏️',
          label: 'Share a blanket',
          line: 'A soft blanket, shared. A corner for Tansy, a corner for {name}.',
        },
        {
          icon: '🤗',
          label: 'Sit close',
          line: 'A little room on the step, right beside {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
