import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Elsie. A kind heart.',
  'Hungry? Here, have bread.',
  'Cold ears? Here, a hat.',
  'Cold? Here, a coat.',
  'A puppy! Here, a scarf.',
  'All gone. Snuggle!',
  'Look up! Stars!',
  'Tink! Tink! Stars fall!',
  'A starlight cloak! Warm!',
  'Silver coins! Wow!',
  '{name} helps give. Yay!',
  'Twinkle. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Elsie doesn’t have much. She has some bread, a hat, a coat and a scarf. But she is very kind. Tonight, {name} and Lumi walk with her.',
  'They meet an old man. “I’m so hungry,” he says. So Elsie gives him all her bread.',
  'They meet a little boy. “My ears are so cold,” he says. So Elsie gives him her warm hat.',
  'They meet a girl who has no coat. She is shivering. So Elsie takes off her own coat and gives it to the girl.',
  'They see a puppy out in the snow. It’s so cold! So Elsie wraps it up in her scarf.',
  'Now Elsie has nothing left. “Are you sad?” asks {name}. “No,” says Elsie. “I’m happy, because now they are warm.”',
  'They sit down in the cold meadow and look up. The stars are so bright tonight! It’s like they are looking at Elsie.',
  'Then the stars fall down, one by one, soft as snow. Tink, tink! When they land, they turn into silver coins! It’s a present for Elsie, because she was so kind.',
  'Then a coat made of starlight floats down and wraps around Elsie. Now she’s warm too!',
  'Elsie picks up all the silver coins. “Now I can buy things for everyone who needs them!”',
  'The next day, {name}, Lumi and Elsie buy bread and hats and coats. They give them to people in the village.',
  'And Elsie wears her coat of starlight every night. Goodnight, Elsie.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At the edge of the Star Meadow lives a girl named Elsie. She has very little: a loaf of bread, a woolly hat, a warm coat, a scarf and a kind, kind heart. Tonight {name} and Lumi walk with her to the village.',
  'On the path, they meet an old man with a walking stick. “I’m so hungry,” he says softly. Elsie gives him her whole loaf of bread. “Thank you, child,” he says.',
  'Farther on, a little boy sits on a rock, holding his ears. “My ears are so cold,” he says. Elsie takes off her woolly hat and puts it on his head.',
  'Then they meet a girl with no coat, her teeth chattering. Elsie takes off her own warm coat and wraps it around the girl’s shoulders.',
  'Then they hear a tiny whimper. A puppy is shivering in the snow. Elsie wraps it in her scarf and tucks it in a basket by a cottage door, where it will be safe.',
  'Now Elsie has nothing left but her dress, and the night is cold. “Are you sad you gave everything away?” asks {name}. “No,” says Elsie. “Now they are all warm.”',
  'They all sit down together in the Star Meadow and look up at the sky. The stars are twinkling brighter than they ever have before.',
  'Then something wonderful happens. One by one, the stars begin to fall, soft as snowflakes. Tink, tink, tink! They land in the grass as shining silver coins! It’s a present from the sky, because Elsie is so kind.',
  'Then a soft cloak made of starlight floats down from the sky and wraps itself around Elsie’s shoulders. It is warmer than any coat in the world.',
  'Elsie fills her apron with the silver coins. “Now I can buy bread and hats and coats for everyone who needs them!” she says.',
  'The next day, Elsie, {name} and Lumi give out bread and hats and coats all over the village. The old man, the boy and the girl help too.',
  'Now Elsie wears her starlight cloak every night, and the stars over the meadow twinkle a little bit brighter. Goodnight, Elsie.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At the edge of the Star Meadow lives a girl named Elsie. She has very little: a loaf of bread, a woolly hat, a warm coat, a striped scarf and a kind, kind heart. Tonight {name} and Lumi walk with her along the path to the village.',
  'On the path, they meet an old man leaning on his walking stick. “I’m so very hungry,” he says softly. Elsie gives him her whole loaf of bread, without even taking a bite. “Thank you, child,” he says, smiling.',
  'Farther on, a little boy sits on a cold rock, holding his ears. “My ears are so cold they hurt,” he says. Elsie takes off her woolly hat and pulls it down gently over his ears.',
  'Then they meet a girl walking with no coat, her teeth chattering, chatter, chatter. Elsie takes off her own warm coat and wraps it snugly around the girl’s shoulders.',
  'Then they hear a tiny whimper. A little puppy is shivering in the snow. Elsie wraps it up in her striped scarf and tucks it into a basket by a cottage door, where kind people will find it.',
  'Now Elsie has nothing left but her dress, and the night is getting colder. “Are you sad you gave everything away?” asks {name}. “No,” says Elsie. “Now they are all warm, and that makes me happy.”',
  'They all sit down close together in the Star Meadow and look up at the sky. The stars are twinkling brighter than they ever have before, as if they have been watching.',
  'Then something wonderful happens. One by one, the stars begin to fall, slow and soft as snowflakes. Tink, tink, tink! They land in the grass all around Elsie as shining silver coins!',
  'Then a soft cloak made of starlight floats down from the sky and wraps itself around Elsie’s shoulders. It shimmers, and it is warmer than any coat in the whole world.',
  'Elsie gathers the silver coins in her apron. “Now I can buy bread and hats and coats for everyone who needs them!” she says, her eyes shining like the stars.',
  'The next day, Elsie, {name} and Lumi go all over the village giving out bread and hats and coats. The old man, the little boy and the girl help too, and the puppy wags along behind.',
  'Now Elsie wears her starlight cloak every night, and the stars over the meadow twinkle a little bit brighter, just for her. Goodnight, Elsie. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At the edge of the Star Meadow lives a girl named Elsie. She has very little: a loaf of bread, a woolly hat, a warm coat, a striped scarf and a kind, kind heart. Tonight {name} and Lumi walk with her along the snowy path to the village.',
  'On the path, they meet an old man leaning on his walking stick. “I’m so very hungry,” he says softly. Elsie gives him her whole loaf of bread, without even taking a single bite. “Thank you, child,” he says, smiling.',
  'Farther on, a little boy sits on a cold rock, holding his ears with his mittens. “My ears are so cold they hurt,” he says. Elsie takes off her woolly hat and pulls it down gently over his ears.',
  'Then they meet a girl walking with no coat, her teeth chattering, chatter, chatter, chatter. Elsie takes off her own warm coat and wraps it snugly around the girl’s shoulders.',
  'Then they hear a tiny whimper behind a fence. A little puppy is shivering in the snow. Elsie wraps it up in her striped scarf and tucks it into a basket by a cottage door, where kind people will find it.',
  'Now Elsie has nothing left but her dress, and the night is getting colder. “Are you sad you gave everything away?” asks {name}. “No,” says Elsie. “Now they are all warm, and that makes me happy inside.”',
  'They all sit down close together in the Star Meadow and look up at the sky. The stars are twinkling brighter than they ever have before, as if they have been watching the whole time.',
  'Then something wonderful happens. One by one, the stars begin to fall, slow and soft as snowflakes. Tink, tink, tink! They land in the grass all around Elsie as shining silver coins!',
  'Then a soft cloak made of starlight floats down from the sky and wraps itself around Elsie’s shoulders. It shimmers like a river at night, and it is warmer than any coat in the whole world.',
  'Elsie gathers the silver coins in her apron. “Now I can buy bread and hats and coats for everyone who needs them!” she says, her eyes shining just like the stars.',
  'The next day, Elsie, {name} and Lumi go all over the village giving out bread and hats and coats. The old man, the little boy and the girl help too, and the puppy wags along behind them.',
  'Now Elsie wears her starlight cloak every night, and the stars over the meadow twinkle a little bit brighter, just for her. Goodnight, Elsie. Goodnight, stars. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At the edge of the Star Meadow lives a girl named Elsie. She has very little: a loaf of bread, a woolly hat, a warm coat, a striped scarf and a kind, kind heart. Tonight {name} and Lumi walk with her along the snowy path to the village, their breath making little clouds.',
  'On the path, they meet an old man leaning on his walking stick. “I’m so very hungry,” he says softly. Elsie gives him her whole loaf of bread, without even taking a single bite for herself. “Thank you, child,” he says, smiling a wrinkly smile.',
  'Farther on, a little boy sits on a cold rock, holding his ears with his mittens. “My ears are so cold they hurt,” he says. Elsie takes off her woolly hat and pulls it down gently over his ears, all the way to his eyebrows.',
  'Then they meet a girl walking with no coat, her teeth chattering, chatter, chatter, chatter. Elsie takes off her own warm coat, still toasty from wearing it, and wraps it snugly around the girl’s shoulders.',
  'Then they hear a tiny whimper behind a fence. A little puppy is shivering in the snow. Elsie wraps it up in her striped scarf and tucks it into a basket by a cottage door, where kind people will find it in the morning.',
  'Now Elsie has nothing left but her dress, and the night is getting colder. “Are you sad you gave everything away?” asks {name}. “No,” says Elsie. “Now they are all warm, and that makes me happy and warm inside.”',
  'They all sit down close together in the Star Meadow and look up at the sky. The stars are twinkling brighter than they ever have before, as if they have been watching every step of the way.',
  'Then something wonderful happens. One by one, the stars begin to fall, slow and soft as snowflakes. Tink, tink, tink! They land in the frosty grass all around Elsie as shining silver coins!',
  'Then a soft cloak made of starlight floats down from the sky and wraps itself around Elsie’s shoulders. It shimmers like a river at night, and it is warmer than any coat in the whole wide world.',
  'Elsie gathers the silver coins in her apron, one by one. “Now I can buy bread and hats and coats for everyone who needs them!” she says, her eyes shining just like the stars above.',
  'The next day, Elsie, {name} and Lumi go all over the village giving out warm bread and woolly hats and cozy coats. The old man, the little boy and the girl help too, and the puppy wags along behind them in its scarf.',
  'Now Elsie wears her starlight cloak every night, and the stars over the meadow twinkle a little bit brighter, just for her. Goodnight, Elsie. Goodnight, stars. Goodnight, {name}.',
];

export default {
  id: 'elsie-and-the-falling-stars',
  title: 'Elsie and the Falling Stars',
  mood: 'bedtime',
  genre: 'fairytales',
  source: { tale: 'The Star Money', origin: 'The Brothers Grimm, Germany, 1812' },
  blurb:
    'Elsie has very little, but on a cold night she gives her bread, her hat, her coat and her scarf to people who need them more. {name} and Lumi watch what the stars do next.',
  lesson: 'Giving to others warms your own heart, and kindness has a way of coming back to you.',
  artStyle:
    'Soft painterly storybook art with a gentle galaxy glow: a snowy path through a meadow at night under a sky full of bright stars, a cozy village with lit windows, a girl in a simple dress with a striped scarf and woolly hat, an old man with a walking stick, a little boy on a rock, a shivering puppy in a basket, stars falling softly like snowflakes and turning into silver coins in the frosty grass, a shimmering cloak of starlight, calm, tender and cozy. Lumi is a small orange fox with a softly glowing tail.',
  scenes: [
    'Elsie, the child and Lumi walking a snowy path under the stars.',
    'Elsie handing her loaf of bread to an old man with a walking stick.',
    'Elsie pulling her woolly hat over a little boy’s ears.',
    'Elsie wrapping her coat around a shivering girl.',
    'Elsie tucking a puppy in her scarf into a basket by a cottage door.',
    'Elsie in just her dress, smiling; the child and Lumi snuggling close.',
    'Everyone sitting in the Star Meadow looking up at bright stars.',
    'Stars falling softly and turning into silver coins in the grass.',
    'A shimmering starlight cloak floating down around Elsie.',
    'Elsie gathering silver coins in her apron, eyes shining.',
    'Elsie, the child and Lumi handing out bread and coats in the village.',
    'Elsie in her starlight cloak under a twinkling sky; goodnight.',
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
      ask: 'What should {name} share with the hungry old man too: a cup of warm cocoa, or a cheerful song?',
      options: [
        {
          icon: '☕',
          label: 'Warm cocoa',
          line: '{name} shares a cup of warm cocoa. The old man’s cheeks turn pink. Then they walk on.',
        },
        {
          icon: '🎵',
          label: 'Cheerful song',
          line: '{name} sings a cheerful song. The old man taps his stick along. Then they walk on.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} keep everyone cozy in the cold meadow: a big group hug, or snuggle by Lumi’s glowing tail?',
      options: [
        {
          icon: '🤗',
          label: 'Group hug',
          line: '{name} pulls everyone into a big group hug. Everyone feels a little warmer.',
        },
        {
          icon: '🦊',
          label: 'Lumi’s glowing tail',
          line: '{name} and Elsie snuggle by Lumi’s warm, glowing tail. Everyone feels a little warmer.',
        },
      ],
    },
  ],
} satisfies StarterStory;
