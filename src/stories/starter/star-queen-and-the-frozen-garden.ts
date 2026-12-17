import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Wren and Tobin grow roses.',
  'A frosty speck! Grumpy Tobin.',
  'Whoosh! The Star Queen takes him.',
  'Let’s find him, {name}!',
  'A reindeer! Hop on!',
  'Follow the warm light.',
  'An ice palace. Brrr!',
  'Big hug. A warm tear.',
  'The Queen is sad.',
  '“Be our friend!”',
  'The palace glows warm.',
  'Roses bloom. Goodnight!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Wren and Tobin grow star-roses. {name} and Lumi come to play.',
  'A grumpy comet breaks. A frosty speck lands in Tobin’s eye.',
  'Now Tobin is grumpy. The Star Queen takes him in her sleigh.',
  'Wren is sad. {name} says, “Let’s go and find him!”',
  'A kind starlight reindeer says, “Hop on my back!”',
  'A wise lady says, “Only a warm heart melts that frost.”',
  'They find a big, cold ice palace. Tobin sits all alone.',
  'Wren gives Tobin a big hug. A warm tear melts the frost!',
  'The Star Queen comes in. “Now I am alone again,” she says.',
  '{name} says, “You don’t have to take friends. Just ask!”',
  'The Queen smiles. Her cold palace glows warm and pink.',
  'Home again, the roses bloom. The Queen waves. Goodnight!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Wren and Tobin are best friends. They grow glowing star-roses in window boxes, and {name} and Lumi come to help.',
  'One night, a grumpy comet crashes and breaks into frosty specks. One lands in Tobin’s eye, and now everything looks grumpy to him.',
  'Then the Star Queen glides by in a sleigh made of ice. “Come with me,” she says, and whoosh, Tobin rides away.',
  'Wren is very sad. {name} holds her hand. “Don’t worry. Let’s go and find Tobin together!”',
  'Far away in the snowy stars, they meet a starlight reindeer called Moss. “Hop on,” says Moss. “I know the way.”',
  'A wise old lady in a snow hut gives them warm socks. “Only a warm heart can melt that frost,” she says.',
  'At last they find a huge ice palace. It is cold and quiet. Tobin sits alone, moving ice pieces around.',
  'Wren runs to him and gives him the biggest hug. A warm tear falls, and the frosty speck melts away. “Wren!” says Tobin.',
  'Then the Star Queen sweeps in. She looks sad, not mean. “Now I will be alone again,” she whispers.',
  '{name} has an idea. “You don’t need to take friends. You can just ask! Do you want to be our friend?”',
  'The Star Queen smiles for the very first time. Her cold palace sparkles pink and gold and warm.',
  'She gives them a sleigh ride home, and the star-roses bloom. Now she visits every winter. Goodnight!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Wren and Tobin are best friends who live in two little moon-cottages side by side. Between their windows they grow star-roses that glow softly at night, and {name} and Lumi the fox come over to help water them.',
  'One night, a grumpy old comet crashes into a mountain and breaks into a million frosty specks. One tiny speck flies right into Tobin’s eye, and suddenly everything looks grumpy to him. “Roses are silly,” he grumbles.',
  'Then the Star Queen glides past in a sleigh carved from ice, pulled by snowy owls. “Come with me, boy,” she says. Tobin climbs in without even saying goodbye, and whoosh, the sleigh disappears into the stars.',
  'Wren cries and cries. {name} squeezes her hand. “Don’t worry, Wren. We’ll go and find Tobin together.” Lumi wags a glowing tail, ready to go.',
  'Far, far away in the snowy part of the sky, they meet a reindeer made of starlight. “My name is Moss,” he says kindly. “I know the way to the Star Queen’s palace. Hop on!”',
  'On the way, they stop at a little snow hut. A wise old lady gives them warm socks and hot soup. “Only a warm heart can melt that frosty speck,” she tells them.',
  'At last they find the Star Queen’s palace, huge and glittering and very, very cold. Inside, Tobin sits alone on the icy floor, pushing pieces of ice around to spell a word.',
  'Wren runs to him and gives him the biggest, warmest hug in the world. One warm tear falls on his face, and the frosty speck melts away. Tobin blinks. “Wren! You came for me!”',
  'Then the Star Queen sweeps into the room. But she doesn’t look angry. She looks sad. “Now he will leave, and I will be all alone again,” she whispers.',
  '{name} looks at the ice pieces on the floor. They spell FRIEND. “Oh! You don’t need to take a friend,” {name} says gently. “You can just ask. Would you like to be our friend?”',
  'The Star Queen smiles for the very first time in a thousand years. All at once her cold palace sparkles pink and gold, and it feels as warm as a hug.',
  'She gives everyone a sleigh ride home, where the star-roses are blooming again. Now the Star Queen visits every winter, bringing the softest snow for snow forts and sleepy snowflake songs. Goodnight!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Wren and Tobin are best friends who live in two little moon-cottages side by side. Between their windows they grow star-roses that glow softly at night, and {name} and Lumi the fox often come over to help water them with a silver watering can.',
  'One night, a grumpy old comet crashes into a mountain and breaks into a million frosty specks. One tiny speck flies right into Tobin’s eye, and suddenly everything looks grumpy to him. “Roses are silly,” he grumbles, and he won’t smile at all.',
  'Then the Star Queen glides past in a sleigh carved from ice, pulled by six snowy owls. “Come with me, boy,” she says in a voice like falling snow. Tobin climbs in without even saying goodbye, and whoosh, the sleigh disappears into the stars.',
  'Wren cries and cries. {name} squeezes her hand. “Don’t worry, Wren. We’ll go and find Tobin together, however far it is.” Lumi wags a glowing tail, ready to go.',
  'Far, far away in the snowy part of the sky, they meet a reindeer made of starlight, with antlers like silver branches. “My name is Moss,” he says kindly. “I know the way to the Star Queen’s palace. Hop on and hold tight!”',
  'On the way, they stop at a little snow hut with a smoking chimney. A wise old lady gives them warm socks and hot soup. “Remember,” she tells them, “only a warm heart can melt that frosty speck.”',
  'At last they find the Star Queen’s palace, huge and glittering and very, very cold, with icicles as tall as trees. Inside, Tobin sits alone on the icy floor, pushing pieces of ice around to spell a word.',
  'Wren runs to him and gives him the biggest, warmest hug in the whole world. One warm tear falls on his cheek, and the frosty speck melts away like a snowflake on a tongue. Tobin blinks. “Wren! You came all this way for me!”',
  'Then the Star Queen sweeps into the room, her long cape swishing. But she doesn’t look angry. She looks sad. “Now he will leave,” she whispers, “and I will be all alone again, just like always.”',
  '{name} looks at the ice pieces on the floor. They spell FRIEND. “Oh! You don’t need to take a friend,” {name} says gently. “You can just ask. Would you like to be our friend?”',
  'The Star Queen smiles for the very first time in a thousand years. All at once her cold palace sparkles pink and gold, the icicles chime like little bells, and the whole place feels as warm as a hug.',
  'She gives everyone a sleigh ride home, where the star-roses are blooming again. Now the Star Queen visits every winter, bringing the softest snow for snow forts and sleepy snowflake songs. Tobin and Wren save her the best seat. Goodnight!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Wren and Tobin are best friends who live in two little moon-cottages side by side. Between their windows they grow star-roses that glow softly at night, and {name} and Lumi the fox often come over to help water them with a silver watering can that never runs dry.',
  'One night, a grumpy old comet crashes into a mountain and breaks into a million frosty specks that scatter across the sky. One tiny speck flies right into Tobin’s eye, and suddenly everything looks grumpy to him. “Roses are silly,” he grumbles, and he won’t smile at all.',
  'Then the Star Queen glides past in a sleigh carved from ice, pulled by six snowy owls. “Come with me, boy,” she says in a voice like softly falling snow. Tobin climbs in without even saying goodbye, and whoosh, the sleigh disappears into the stars.',
  'Wren cries and cries until her mittens are soggy. {name} squeezes her hand. “Don’t worry, Wren. We’ll go and find Tobin together, however far away it is.” Lumi wags a glowing tail, ready to go.',
  'Far, far away in the snowy part of the sky, they meet a reindeer made of starlight, with antlers like silver branches. “My name is Moss,” he says kindly. “I know the way to the Star Queen’s palace. Hop on my back and hold on tight!”',
  'On the way, they stop at a little snow hut with a smoking chimney and a pot bubbling inside. A wise old lady gives them warm socks and hot soup. “Remember,” she tells them, “only a warm heart can melt that frosty speck.”',
  'At last they find the Star Queen’s palace, huge and glittering and very, very cold, with icicles as tall as trees and floors as slippery as glass. Inside, Tobin sits alone on the icy floor, pushing pieces of ice around to spell a word.',
  'Wren runs to him and gives him the biggest, warmest hug in the whole wide world. One warm tear falls on his cheek, and the frosty speck melts away like a snowflake on a tongue. Tobin blinks. “Wren! You came all this way for me!”',
  'Then the Star Queen sweeps into the room, her long cape swishing across the ice. But she doesn’t look angry. She looks sad. “Now he will leave,” she whispers, “and I will be all alone again, just like always.”',
  '{name} looks at the ice pieces on the floor. They spell FRIEND. “Oh! You don’t need to take a friend,” {name} says gently. “You can just ask, and see if they say yes. Would you like to be our friend?”',
  'The Star Queen smiles for the very first time in a thousand years. All at once her cold palace sparkles pink and gold, the icicles chime like little bells, and the whole place feels as warm as a hug by the fire.',
  'She gives everyone a sleigh ride home, where the star-roses are blooming again. Now the Star Queen visits every winter, bringing the softest snow for snow forts and sleepy snowflake songs. Tobin and Wren always save her the best seat. Goodnight!',
];

export default {
  id: 'star-queen-and-the-frozen-garden',
  title: 'The Star Queen and the Frozen Garden',
  mood: 'bedtime',
  genre: 'fairytales',
  source: { tale: 'The Snow Queen', origin: 'Hans Christian Andersen, Denmark, 1844' },
  blurb:
    'A frosty speck makes Tobin grumpy and the lonely Star Queen whisks him away, so {name}, Lumi and Tobin’s best friend Wren ride a starlight reindeer to bring him home.',
  lesson:
    'A warm heart melts the coldest frost, and friends are something you ask for, never something you take.',
  artStyle:
    'Soft painterly storybook art with a gentle galaxy glow: deep indigo and violet skies, icy blues and silvers warmed by rose pink and golden light, sparkling snow, rounded friendly shapes and a calm, cozy mood. Lumi is a small orange fox with a softly glowing tail. The Star Queen is tall, pale and lonely-looking, never scary.',
  scenes: [
    'Two little moon-cottages side by side with glowing star-roses in window boxes; Wren, Tobin, the child and Lumi the fox watering them.',
    'A grumpy comet breaking into frosty sparkles; one tiny speck flying into Tobin’s eye; Tobin frowning at the roses.',
    'The Star Queen in an ice sleigh pulled by snowy owls; Tobin climbing in; the sleigh swooshing into the stars.',
    'Wren crying; the child holding her hand; Lumi ready to go.',
    'Moss, a reindeer made of starlight with silver antlers, kneeling in the snowy sky for the child, Wren and Lumi.',
    'A cozy snow hut; a wise old lady handing out warm socks and soup.',
    'A huge, glittering ice palace; Tobin alone on the icy floor with pieces of ice.',
    'Wren hugging Tobin; a warm tear; the frost melting from his eye; Tobin smiling.',
    'The Star Queen in the doorway, looking lonely rather than angry.',
    'The ice pieces spelling FRIEND; the child reaching out a hand to the Queen.',
    'The Queen smiling as the palace glows pink and gold and the icicles chime.',
    'Everyone home by the blooming star-roses; the Queen waving from her sleigh with soft snow falling; the child yawning.',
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
      ask: 'How should {name} and Wren set off to find Tobin: in a little boat made of moonlight, or on a sled down a rainbow?',
      options: [
        {
          icon: '⛵',
          label: 'Moonlight boat',
          line: '{name} and Wren sail off in a little boat made of moonlight, along the silver river of stars.',
        },
        {
          icon: '🛷',
          label: 'Rainbow sled',
          line: '{name} and Wren zoom off on a sled, sliding all the way down a rainbow. Wheee!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} give Tobin to help warm him up: a cozy scarf, or a mug of hot cocoa?',
      options: [
        {
          icon: '🧣',
          label: 'Cozy scarf',
          line: '{name} wraps a cozy scarf around Tobin’s neck. He shivers a little less.',
        },
        {
          icon: '☕',
          label: 'Hot cocoa',
          line: '{name} hands Tobin a mug of hot cocoa. His cold fingers curl around it.',
        },
      ],
    },
  ],
} satisfies StarterStory;
