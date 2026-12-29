import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'This is Pemrose.',
  'The queen watches.',
  'A lion dream. Ouch.',
  'Up! Ding-dong. Cushions.',
  'More cushions. Ding-dong.',
  'Safe. Very bored.',
  'A painted lion.',
  'Hello, {name}! No ball.',
  'Stare. Stare back.',
  'Your fault! Kick!',
  'OUCH.',
  'Painted, says {name}.',
  'Ding-dong. Who?',
  'A lion. Hello.',
  'His toe? Ouch too.',
  'Outside. Carefully.',
  'Kick! Run! Cushion.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Prince Pemrose. He’s a meerkat, a small furry animal. He likes to run very fast, all day long.',
  'This is the queen, his mother. She looks for danger all day. She always looks far, far away.',
  'One night, she had a bad dream. There was a lion in it. And someone said OUCH!',
  '“No lions! No ouches!” she said. So Pemrose had to live in a tall tower. Ding-dong. Someone brought cushions.',
  'Ding-dong. Here came more cushions. They put them on the walls and the floor. They even put one on his spoon!',
  '“Now nothing can hurt you,” said the queen. He was safe. But there was nothing to do.',
  'She wanted to cheer him up. So she had animals painted on the wall. One of them was a lion.',
  '{name} came up with a ball. “No,” said the queen. “It’s too bouncy.” She gave them a cushion instead.',
  'Every day, Pemrose looked at the painted lion. The painted lion looked at him.',
  '“I’m stuck in here because of you!” he told the lion. And he kicked it very hard.',
  'There was no cushion on the painted lion. He kicked a hard wall! “OUCH!” said Pemrose.',
  'The queen ran in. “Did a lion hurt you?” “Just a painted one,” said {name}. The queen was very quiet.',
  'Ding-dong. More cushions! “Who brings them?” asked {name}. The queen didn’t know. She only looked far away. So she looked down.',
  'It was a lion! He was a real one, with a hat on. “Can you write your name here, please?” he said.',
  'The lion was nice. He brought all the cushions! And he had a sore toe too. “I bumped it on your gate,” he said.',
  '“I hid you, but you still got an ouch,” said the queen. “So you can go out and play. But be careful.”',
  'They all played ball outside, with the real lion. They put a cushion on the painted lion. Just in case.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Prince Pemrose. He is a meerkat. He likes running very fast, everywhere, all day, in a cloud of dust.',
  'This is Queen Florentina, his mother. She stands on her tiptoes and watches for danger. Always. Far, far away.',
  'One night, the queen had a dream. In the dream there was a lion. And an ouch. She did not like it.',
  '“No lions. No ouches,” said the queen. So Pemrose went up the tallest tower. Ding-dong. Cushions arrived.',
  'Ding-dong. More cushions arrived. Cushions on the walls. Cushions on the floor. A small cushion on the spoon.',
  '“Now you are perfectly safe,” said the queen. Pemrose was perfectly safe. He was also perfectly bored.',
  'To cheer him up, the queen had animals painted on the wall. A giraffe. A hippo. And a lion.',
  '{name} climbed the cushiony stairs with a ball. The queen took the ball. “Too bouncy.” She handed over a cushion.',
  'Day after day, Pemrose stared at the painted lion. The painted lion stared back. It did not blink.',
  '“This is all your fault,” said Pemrose to the painted lion. And he gave it a very hard kick.',
  'The painted lion was the only thing in the tower without a cushion. “OUCH,” said Pemrose, hopping.',
  'The queen came running. “A lion did this?” “A painted one,” said {name}. The queen was quiet for a while.',
  'Ding-dong. Another delivery. “Who brings all the cushions?” asked {name}. The queen had never looked. She always looked far away.',
  'So she looked down. It was a lion. A real one, in a cap. “Sign here, please,” said the lion.',
  'His name was Cushionmane. He had brought every cushion. He had a bandage on his toe too. “Your gate,” he said.',
  '“I hid you from every lion,” said the queen, “and the ouch found you anyway. Go outside. Carefully.”',
  'So Pemrose ran down the hill with {name} and Cushionmane, kicking the ball. The painted lion got a cushion. Just in case.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Prince Pemrose, a small meerkat with a very big royal belt. He likes running fast, everywhere, all day long, in a little cloud of dust.',
  'This is Queen Florentina, his mother. She stands on her tiptoes on the tallest rock and watches for danger. Always. All day. Far, far away. She is very good at it.',
  'One night, the queen had a dream. In the dream there was a lion. And an ouch. She woke up and did not like it. Not one bit.',
  '“No lions,” said the queen. “No ouches.” So Pemrose went up into the tallest tower of Castle Burrowmore. Ding-dong. A delivery of cushions arrived.',
  'Ding-dong. More cushions arrived. Cushions on the walls. Cushions on the floor. Cushions on the door. A very small cushion on the end of the spoon.',
  '“There,” said the queen. “Now you are perfectly safe.” Pemrose was perfectly safe. He was also perfectly bored. He tried to run. He went boing.',
  'To cheer him up, the queen had animals painted on the tower wall. A giraffe. A hippo. A smiling snail. And, in the middle, a very large lion.',
  '{name} climbed all the cushiony stairs to play, holding a ball. The queen took the ball away. “Too bouncy,” she said. She handed over a cushion instead.',
  'Day after day, Pemrose sat and stared at the painted lion. The painted lion stared back at Pemrose. It did not blink. It was very good at not blinking.',
  '“You did this,” said Pemrose to the painted lion. “No running. No ball. No outside. This is all your fault.” And he gave it a very hard kick.',
  'The painted lion was the only thing in the whole tower without a cushion on it. “OUCH,” said Pemrose. He hopped. He hopped some more.',
  'The queen came running up the stairs. “A lion did this?” she gasped. “A painted one,” said {name}. The queen did not say anything for quite a long while.',
  'Ding-dong. Another delivery. “Who brings all the cushions?” asked {name}. The queen had never once looked. She was always busy looking far, far away.',
  'So, for the first time, the queen looked down. At the door stood a lion. A real one, in a delivery cap, with a clipboard. “Sign here, please,” said the lion.',
  'His name was Cushionmane. He had brought every single cushion, every single day. He had a bandage on his toe too. “Stubbed it on your gate,” he said.',
  '“I hid you from every lion in the land,” said the queen slowly, “and the ouch found you anyway, up here. Hiding does not work. Go outside. Carefully.”',
  'So Pemrose ran down the hill with {name} and Cushionmane, kicking the ball, very fast, in a cloud of dust. The painted lion got a cushion. Just in case.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Prince Pemrose, a small meerkat with a very big royal belt. He likes running fast. Everywhere. All day long. Round and round the sandy hill, in a little cloud of dust.',
  'This is Queen Florentina, his mother. She stands on her tiptoes on the tallest rock and watches for danger. Always. All day. Far, far away, at the very edge of the sky. She is very good at it.',
  'One night, the queen had a dream. In the dream there was a lion. And an ouch. A big one. She woke up with her fur standing on end. She did not like it. Not one bit.',
  '“No lions,” said the queen. “No ouches. None.” So Pemrose went up into the tallest tower of Castle Burrowmore, where lions could not get in. Ding-dong. A delivery of cushions arrived.',
  'Ding-dong. More cushions arrived. Cushions on the walls. Cushions on the floor. Cushions on the door and the window and the bed. A very small cushion on the end of the spoon.',
  '“There,” said the queen. “Now you are perfectly safe.” Pemrose was perfectly safe. He was also perfectly bored. He tried to run. He went boing. He tried again. Boing.',
  'To cheer him up, the queen had animals painted all around the tower wall. A giraffe. A hippo. A smiling snail. And, right in the middle, a very large lion with a very large mane.',
  '{name} climbed all the cushiony stairs to play, holding a ball. The queen took the ball away. “Too bouncy,” she said, and looked at it very hard. She handed over a cushion instead.',
  'Day after day, Pemrose sat and stared at the painted lion. The painted lion stared back at Pemrose. It did not blink. It did not move. It was very, very good at not blinking.',
  '“You did this,” said Pemrose to the painted lion. “No running. No ball. No outside. No anything. This is all your fault.” And he gave it a very hard kick with his small foot.',
  'The painted lion was the only thing in the whole tower that did not have a cushion on it. “OUCH,” said Pemrose. He hopped. He hopped some more. He sat down on a cushion.',
  'The queen came running up all the stairs. “A lion did this?” she gasped. “A painted one,” said {name}. The queen looked at the painted lion. She did not say anything for quite a long while.',
  'Ding-dong. Another delivery. “Who brings all the cushions?” asked {name}. The queen blinked. She had never once looked. She was always far too busy looking far, far away.',
  'So, for the very first time, the queen looked down. At the door stood a lion. A real one, in a delivery cap, holding a clipboard and a cushion. “Sign here, please,” said the lion.',
  'His name was Cushionmane. He had brought every single cushion, every single day, up every single step. He had a bandage on his toe too. “Stubbed it on your gate,” he said, a bit shyly.',
  '“I hid you from every lion in the land,” said the queen slowly, “and the ouch found you anyway, right up here. Hiding from trouble does not work. Go outside. Look about. Be careful.”',
  'So Pemrose ran down the sandy hill with {name} and Cushionmane, kicking the ball, very fast, in a cloud of dust. Back in the tower, the painted lion got a cushion. Just in case.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Prince Pemrose, a small meerkat with a very big royal belt that keeps slipping down. He likes running fast. Everywhere. All day long. Round and round the sandy hill, in a little cloud of dust.',
  'This is Queen Florentina, his mother. She stands on her tiptoes on the tallest rock and watches for danger, the way meerkats do. Always. All day. Far, far away, at the very edge of the sky. She is extremely good at it.',
  'One night, the queen had a dream. In the dream there was a lion. And an ouch. Quite a big one. She woke up with every hair of her fur standing on end. She did not like it. Not one single bit.',
  '“No lions,” said the queen firmly. “No ouches. None at all.” So Pemrose went up into the tallest tower of Castle Burrowmore, where no lion could possibly get in. Ding-dong. A delivery of cushions arrived.',
  'Ding-dong. More cushions arrived. Cushions on the walls. Cushions on the floor. Cushions on the door and the window and the bed and the bath. A very small, very round cushion on the end of the spoon.',
  '“There,” said the queen. “Now you are perfectly safe.” Pemrose was perfectly safe. He was also perfectly, completely, enormously bored. He tried to run. He went boing. He tried again. Boing.',
  'To cheer him up, the queen had animals painted all around the tower wall. A giraffe. A hippo. A smiling snail in a bobble hat. And, right in the middle, a very large lion with a very large, very orange mane.',
  '{name} climbed all one hundred cushiony stairs to play, holding a ball. The queen took the ball away. “Too bouncy,” she said, and looked at it as if it might bite. She handed over a cushion instead.',
  'Day after day, Pemrose sat on a cushion and stared at the painted lion. The painted lion stared back at Pemrose. It did not blink. It did not move. It was very, very, very good at not blinking.',
  '“You did this,” said Pemrose to the painted lion. “No running. No ball. No outside. No anything. This is all your fault, and I am not your friend.” And he gave it a very hard kick with his small foot.',
  'Now, the painted lion was the only thing in the whole padded tower that did not have a cushion on it. “OUCH,” said Pemrose. He hopped. He hopped some more. Then he sat down, quite carefully, on a cushion.',
  'The queen came running up all one hundred stairs. “A lion did this?” she gasped. “A painted one,” said {name}. The queen looked at the painted lion. Then at the toe. She did not say anything for quite a long while.',
  'Ding-dong. Another delivery. “Who brings all the cushions?” asked {name}. The queen blinked. She had never once looked. She was always far too busy watching for lions far, far away, at the edge of the sky.',
  'So, for the very first time, the queen looked down, right at her own front door. There stood a lion. A real one, in a delivery cap, holding a clipboard and a cushion. “Sign here, please,” said the lion.',
  'His name was Cushionmane. He had brought every single cushion, every single day, up every single step, and nobody had noticed him once. He had a bandage on his toe too. “Stubbed it on your gate,” he said, a bit shyly.',
  '“I hid you from every lion in the land,” said the queen slowly, “and the ouch found you anyway, right up here among the cushions. Hiding from trouble does not keep it away. Go outside. Look about. Be brave, and be careful.”',
  'So Pemrose ran down the sandy hill with {name} and Cushionmane, kicking the ball, very fast, in a cloud of dust, and the queen watched from close by for once. Back in the tower, the painted lion got a cushion. Just in case.',
];

export default {
  id: 'prince-pemrose-is-perfectly-safe',
  title: 'Prince Pemrose Is Perfectly Safe (Ding-Dong, Cushions)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'deadpan',
  touches: ['grumpy-heart', 'kind-heroes'],
  source: {
    tale: "The King's Son and the Painted Lion",
    origin: "Aesop's Fables (Townsend no. 302)",
  },
  blurb:
    'Queen Florentina dreams of a lion, so she pads her son’s tower with cushions. Lots of cushions. Delivered every day by someone nobody ever looks at. Then Prince Pemrose kicks the one thing without a cushion, and {name} asks who has been ringing the doorbell.',
  lesson:
    'Hiding from every trouble doesn’t keep troubles away. Face things bravely, and be careful.',
  artStyle:
    'Flat, calm cut-paper collage with soft pencil texture in a warm desert palette of sand, terracotta, dusty pink, sage and one bold royal purple, lots of empty space and a still, sideways camera like a stage set, so the visual jokes sit quietly in the corners. Castle Burrowmore is a tall, lumpy sandstone tower on a sandy hill with a round wooden front door and a little iron gate. Prince Pemrose is a small, skinny tan meerkat with dark eye patches and a huge purple royal belt that slips down to his knees. Queen Florentina is a taller meerkat in a tiny gold circlet, almost always standing on her tiptoes on a rock and staring at the far horizon with a paw shading her eyes, facing away from the door. Cushionmane is a big, gentle, golden lion with a scruffy brown mane, a green delivery cap, a clipboard and a pencil on a string, always carrying a tower of cushions; from page 4 he appears small in the background of every delivery, never mentioned in the words, and from page 11 he has a white bandage on one toe. The painted lion on the tower wall is drawn flat and stiff with a big orange mane and staring eyes. Cushions are every colour and pattern and multiply on every page.',
  scenes: [
    'Prince Pemrose racing round a sandy hill in a cloud of dust, his huge purple belt slipping down.',
    'Queen Florentina on tiptoe on a tall rock, paw over her eyes, staring at the far horizon.',
    'The queen asleep with a thought bubble: a lion and a small star-shaped ouch; then sitting up wide awake, fur on end.',
    'Pemrose trudging up into the tall tower; down at the gate, small in the corner, a lion in a green cap delivers a stack of cushions while the queen faces the other way.',
    'The tower room filling with cushions on walls, floor and door; a tiny cushion on a spoon; the lion’s tail just visible leaving down the stairs.',
    'Pemrose bouncing off a padded wall, looking very bored; the queen nodding, satisfied.',
    'A painter’s ladder and the finished mural: giraffe, hippo, snail in a bobble hat, and a big staring lion with no cushion on it.',
    'The child arriving at the top of the cushiony stairs with a ball; the queen holding the ball at arm’s length and handing over a cushion.',
    'Pemrose and the painted lion staring at each other; days passing shown by a stack of cushions growing in the window.',
    'Pemrose kicking the painted lion, mid-swing.',
    'Pemrose hopping, holding one foot, his face scrunched; the painted lion staring, unbothered.',
    'The queen panting at the top of the stairs; the child pointing calmly at the painted lion.',
    'The doorbell ringing below; the child looking straight down from the tower window.',
    'The queen looking down for the first time: at the round front door stands Cushionmane the lion in his green cap, clipboard out.',
    'Cushionmane at the door with a cushion, shyly showing a bandaged toe; Pemrose showing his bandaged toe back.',
    'The queen holding her son’s paw, looking at the open door and the bright desert beyond.',
    'Pemrose, the child and Cushionmane kicking the ball down the sandy hill in a cloud of dust; through the tower window, a cushion now leans against the painted lion.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 8,
      ask: 'With no ball, what should {name} and Pemrose play: whisper games, or a cushion tower?',
      options: [
        {
          icon: '🤫',
          label: 'Whisper games',
          line: '{name} and Pemrose play whisper games. It is very quiet. Too quiet.',
        },
        {
          icon: '🧱',
          label: 'A cushion tower',
          line: '{name} and Pemrose build a cushion tower. It falls down. Nobody notices. It is cushions.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'The doorbell rings. Should {name} peek out of the window, or run down to the door?',
      options: [
        {
          icon: '🪟',
          label: 'Peek out the window',
          line: '{name} leans out of the window and looks straight down. Not far away. Down.',
        },
        {
          icon: '🏃',
          label: 'Run down to the door',
          line: '{name} runs down all the cushiony stairs. Boing. Boing. Boing.',
        },
      ],
    },
  ],
} satisfies StarterStory;
