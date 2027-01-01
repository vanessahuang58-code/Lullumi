import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Here is Ottokar. Here is {name}.',
  'Goodnight, stone. Goodnight, fern.',
  'Goodnight, moon puddle.',
  'Bonk! A bee! ACHOO!',
  'Start again. Grrr.',
  'Stomp, stomp, stomp.',
  'THUMP! “Quiet!”',
  'BZZZZZZ!',
  'Buzz! Tickle! Run!',
  'SPLOSH!',
  'Drip. Drip. Oh.',
  'Zumi was sleepy.',
  '“Sorry, bees.”',
  'Goodnight, Zumi.',
  'Hmmm, hum the bees.',
  'Goodnight, {name}.',
  'Shhh. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s bedtime in the woods. Here’s Ottokar the bear in his robe. Here’s {name}, with a jar of glow-worms.',
  'Every night, Ottokar says goodnight to everything. “Goodnight, mossy stone. Goodnight, crooked fern.” He always says it the same way.',
  '“Goodnight, puddle with the moon in it.” Shh! If something stops him, he has to start all over again!',
  'Bonk! A sleepy little bee bumps into his nose. ACHOO! Oh no! Now Ottokar has to start over.',
  '“Goodnight, mossy stone. Goodnight, crooked fern…” Bonk! It’s the same little bee! ACHOO! Grumble, grumble.',
  'Now Ottokar is mad. Stomp, stomp! He walks to the old tree where all the bees sleep.',
  'THUMP! He hits the tree with his big paw. “BE QUIET IN THERE!” he shouts.',
  'Oh dear! He woke them all up! Out come the bees. Ten bees! A hundred bees! A thousand bees! BZZZZ!',
  'They buzz all around his ears. It tickles! Ottokar runs. He trips on the belt of his robe.',
  'SPLOSH! He falls into the puddle with the moon in it. Now he’s all wet.',
  '“It was just one little bump,” says Ottokar. “But I got mad, and I made it so much worse.”',
  '{name} holds up the light. “Look at the little bee! Her name is Zumi, and her eyes are shut. She was flying in her sleep!”',
  '“I’m sorry, bees,” says Ottokar softly. “I’m sorry, Zumi.” Now the buzzing gets quiet.',
  'Zumi lands on his nose again. This time, he isn’t mad. “Goodnight, Zumi,” he whispers.',
  'Hmmm. The bees hum him a soft song. It’s so nice! Nobody ever sang to him at bedtime before.',
  '“Goodnight, mossy stone. Goodnight, crooked fern. Goodnight, bees. Goodnight, {name},” says Ottokar.',
  'Now the woods are quiet. The bear is fast asleep. Goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is the Hum Wood at bedtime. Here is {name}, with a jar of glow-worms. And here is Ottokar Snorrington, in his patchwork dressing gown.',
  'Ottokar has a goodnight list, always in the same order. “Goodnight, mossy stone. Goodnight, crooked fern. Goodnight, old stump.”',
  '“Goodnight, puddle with the moon in it.” If anybody interrupts, Ottokar must start again from the very beginning. He hates that.',
  'Bonk! A small, sleepy bee bumps right into his nose. “A-A-ACHOO!” Ottokar forgets where he was.',
  '“Goodnight, mossy stone,” he starts again, crossly. “Goodnight, crooked fern…” Bonk! The same little bee. ACHOO! Grumble, grumble.',
  '“That’s it,” growls Ottokar. Stomp, stomp, stomp. He marches to the hollow oak where the whole hive sleeps.',
  'THUMP! He thumps the tree with his big paw. “QUIET IN THERE! Some of us are saying goodnight!”',
  'The hive wakes up. Out come the bees. One. Ten. A hundred. A thousand! BZZZZZZZZ! It is not quiet now.',
  'They buzz round and round his ears. Tickle, tickle! Ottokar runs, trips on his dressing gown belt, and wobbles…',
  '…SPLOSH! Right into the puddle with the moon in it. The moon wobbles. Ottokar drips.',
  '“Oh dear,” he says. “One little bonk, and I made it into a whole wood full of buzz.” {name} sits beside the bear.',
  '{name} holds up the glow-worms. The little bee’s eyes are shut tight. “Look, Ottokar! Zumi was flying fast asleep.”',
  'Ottokar climbs out, very soggy. “Sorry, bees,” he says softly. “Sorry, Zumi.” The big buzz grows small, and smaller, and soft.',
  'Zumi lands on his nose again. This time, Ottokar doesn’t mind one bit. “Goodnight, Zumi,” he whispers.',
  'Then the bees begin to hum. Hmmmm. A low, warm hum, like a lullaby. Ottokar has never had a lullaby before.',
  '“Goodnight, mossy stone. Goodnight, crooked fern. Goodnight, bees,” says Ottokar, softer and softer. “Goodnight, {name}.”',
  'Here is the Hum Wood, hushed and still. Here is the moon in the puddle. Here is a bear, fast asleep. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is the Hum Wood at bedtime, where the moss glows faintly blue. Here is {name}, carrying a jar of glow-worms. And here is Ottokar Snorrington, the biggest bear in the wood, in his patchwork dressing gown.',
  'Every night, Ottokar says his goodnight list, always in exactly the same order. “Goodnight, mossy stone. Goodnight, crooked fern. Goodnight, old stump with the face.” {name} walks beside the bear, very quietly.',
  '“Goodnight, puddle with the moon in it.” That is the rule: if anybody interrupts, Ottokar must start again from the very beginning. He does not like starting again. Not one bit.',
  'Bonk! A small, sleepy bee bumps right into the end of his nose. “A-A-ACHOO!” The sneeze rattles the ferns. Ottokar blinks. He has completely forgotten where he was.',
  '“Goodnight, mossy stone,” he starts again, crossly. “Goodnight, crooked fern…” Bonk! The very same little bee. “ACHOO!” Back to the beginning. Grumble, grumble, grumble.',
  '“That’s IT,” growls Ottokar. “It’s ALL those bees’ fault.” Stomp, stomp, stomp. He marches through the dark to the hollow oak, where the whole hive is sleeping, cosy and warm.',
  'THUMP! He thumps the tree with his great big paw. “QUIET IN THERE! Some of us are trying to say goodnight!” The oak shivers all the way to the top.',
  'And the hive wakes up. Out come the bees. One. Ten. A hundred. A thousand! BZZZZZZZZZZ! The Hum Wood is not humming now. It is roaring.',
  'The bees buzz round and round his ears, tickling his whiskers and his toes. “Stop! Stop! I’m ticklish!” Ottokar runs, trips on the belt of his dressing gown, and wobbles…',
  '…SPLOSH! Right into the puddle with the moon in it. The moon wobbles to pieces. Ottokar sits in the middle, dripping, with a lily pad on his head.',
  '“Oh dear,” he says quietly. “One little bonk, and I made it into a whole wood full of buzz.” {name} sits down on the bank beside the soggy bear.',
  '{name} holds up the glow-worm jar. There is the little bee, Zumi, with her eyes shut tight. “Look, Ottokar. Zumi was flying fast asleep. It wasn’t on purpose.”',
  'Ottokar climbs out, very soggy. “Sorry, bees,” he says softly to the hive. “Sorry, Zumi.” And the big buzz grows small, and smaller, and soft, like a kettle cooling.',
  'Zumi lands on the end of his nose again. This time, Ottokar doesn’t mind one bit. He holds very still so she won’t wake. “Goodnight, Zumi,” he whispers.',
  'Then the bees begin to hum. Hmmmmm. A low, warm, golden hum, like a lullaby. In all his years, Ottokar has never once had a lullaby. His big eyes go heavy.',
  '“Goodnight, mossy stone. Goodnight, crooked fern. Goodnight, old stump. Goodnight, bees,” murmurs Ottokar, softer and softer. “And goodnight, {name}.”',
  'Here is the Hum Wood, hushed and still. Here is the moon, back in one piece in the puddle. Here is a bear with a bee on his nose, fast asleep. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is the Hum Wood at bedtime, where the moss glows faintly blue and the stars hang low. Here is {name}, carrying a jar of glow-worms. And here is Ottokar Snorrington, the biggest bear in the wood, in his patchwork dressing gown with one missing button.',
  'Every night, Ottokar says his goodnight list, always in exactly the same order, never skipping. “Goodnight, mossy stone. Goodnight, crooked fern. Goodnight, old stump with the face.” {name} walks beside the bear, very quietly, holding up the glow-worms.',
  '“Goodnight, puddle with the moon in it.” That is the rule: if anybody interrupts, Ottokar must start again from the very beginning, mossy stone and all. He does not like starting again. Not one tiny bit.',
  'Bonk! A small, sleepy bee bumps right into the end of his nose. “A-A-ACHOO!” The sneeze rattles every fern in the wood. Ottokar blinks and blinks. He has completely forgotten where he was.',
  '“Goodnight, mossy stone,” he starts again, crossly. “Goodnight, crooked fern. Goodnight, old…” Bonk! The very same little bee. “ACHOO!” Back to the beginning. Grumble, grumble, grumble.',
  '“That’s IT,” growls Ottokar. “It’s ALL those bees’ fault.” Stomp, stomp, stomp. He marches through the dark to the hollow oak, where the whole hive is sleeping, cosy and warm and golden.',
  'THUMP! He thumps the tree with his great big paw. “QUIET IN THERE! Some of us are trying to say goodnight!” The old oak shivers all the way to the very top branch.',
  'And the hive wakes up. Out come the bees, rubbing their eyes. One. Ten. A hundred. A thousand! BZZZZZZZZZZ! The Hum Wood is not humming now. It is roaring like a waterfall.',
  'The bees buzz round and round his ears, tickling his whiskers, his tummy and his toes. “Stop! Stop! I’m ticklish!” Ottokar runs, trips on the belt of his dressing gown, and wobbles…',
  '…SPLOSH! Right into the puddle with the moon in it. The moon wobbles to pieces. Ottokar sits in the middle, dripping, with a lily pad on his head and a surprised frog on his knee.',
  '“Oh dear,” he says, very quietly. “One little bonk, and I made it into a whole wood full of buzz. I should have just let it go.” {name} sits down on the mossy bank beside the soggy bear.',
  '{name} holds up the glow-worm jar. There, in the light, is the little bee, Zumi, with her eyes shut tight and her wings still flapping. “Look, Ottokar. Zumi was flying fast asleep. It wasn’t on purpose.”',
  'Ottokar climbs out, very soggy, and tiptoes back to the oak. “Sorry, bees,” he says softly. “Sorry, Zumi.” And the big buzz grows small, and smaller, and soft, like a kettle cooling down.',
  'Zumi lands on the end of his nose again. This time, Ottokar doesn’t mind one bit. He holds very, very still so that she won’t wake up. “Goodnight, Zumi,” he whispers, crossing his eyes to see her.',
  'Then the bees begin to hum. Hmmmmm. A low, warm, golden hum, like a lullaby drifting through the trees. In all his long years, Ottokar has never once had a lullaby. His big eyes go heavy.',
  '“Goodnight, mossy stone. Goodnight, crooked fern. Goodnight, old stump. Goodnight, moon in the puddle. Goodnight, bees,” murmurs Ottokar, softer and softer and softer. “And goodnight, {name}.”',
  'Here is the Hum Wood, hushed and still. Here is the moon, back in one piece in the puddle. Here is the hollow oak, humming low. Here is a bear with a bee on his nose, fast asleep. Goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is the Hum Wood at bedtime, where the moss glows faintly blue and the stars hang low enough to touch. Here is {name}, carrying a jar of glow-worms. And here is Ottokar Snorrington, the biggest bear in the wood, in his patchwork dressing gown with one missing button.',
  'Every single night, Ottokar says his goodnight list, always in exactly the same order, never skipping, never swapping. “Goodnight, mossy stone. Goodnight, crooked fern. Goodnight, old stump with the face.” {name} walks beside the bear, very quietly, holding the glow-worms up high.',
  '“Goodnight, puddle with the moon in it.” That is the rule, the most important rule in the wood: if anybody interrupts, Ottokar must start again from the very beginning, mossy stone and all. He does not like starting again. Not one tiny, teeny bit.',
  'Bonk! A small, sleepy bee bumps right into the end of his nose. “A-A-A-ACHOO!” The sneeze rattles every fern in the wood and wakes a snail. Ottokar blinks and blinks. He has completely, utterly forgotten where he was.',
  '“Goodnight, mossy stone,” he starts again, through his teeth. “Goodnight, crooked fern. Goodnight, old…” Bonk! The very same little bee, wobbling about like a dropped button. “ACHOO!” Back to the beginning. Grumble, grumble, grumble.',
  '“That’s IT,” growls Ottokar. “It’s ALL those bees’ fault, every last one of them.” Stomp, stomp, stomp. He marches through the dark to the hollow oak, where the whole hive is sleeping, cosy and warm and golden as toast.',
  'THUMP! He thumps the tree with his great big paw. “QUIET IN THERE! Some of us are trying to say goodnight, you know!” The old oak shivers all the way to the very top branch, and three acorns drop on his head.',
  'And the hive wakes up. Out come the bees, rubbing their eyes and straightening their wings. One. Ten. A hundred. A thousand! BZZZZZZZZZZ! The Hum Wood is not humming now. It is roaring like a waterfall in a bathtub.',
  'The bees buzz round and round his ears, tickling his whiskers, his round tummy and his ten big toes. “Stop! Stop! I’m ticklish!” Ottokar runs this way and that, trips on the trailing belt of his dressing gown, and wobbles… and wobbles…',
  '…SPLOSH! Right into the puddle with the moon in it. The moon wobbles to pieces. Ottokar sits in the middle of the puddle, dripping, with a lily pad on his head and a very surprised frog on his knee.',
  '“Oh dear,” he says, very quietly, while the frog hops away. “One little bonk, and I made it into a whole wood full of buzz. I should have just let the little thing go.” {name} sits down on the mossy bank beside the soggy bear.',
  '{name} holds up the glow-worm jar. There, in the soft light, is the little bee, Zumi, with her eyes shut tight and her wings still flapping. “Look, Ottokar. Zumi was flying fast asleep, like sleepwalking with wings. It wasn’t on purpose.”',
  'Ottokar climbs out, very soggy, and tiptoes back to the oak, squelching. “Sorry, bees,” he says softly into the hollow. “Sorry, Zumi. I made a big buzz out of a little bonk.” And the buzz grows small, and smaller, and soft, like a kettle cooling down.',
  'Zumi lands on the end of his nose again. This time, Ottokar doesn’t mind one bit. He holds very, very still, so that she won’t wake up, and crosses his eyes to see her. “Goodnight, Zumi,” he whispers, hardly moving his mouth.',
  'Then the bees begin to hum. Hmmmmm. A low, warm, golden hum, like a lullaby drifting between the trees. In all his long, grumbly years, Ottokar has never once had a lullaby. His big brown eyes go heavy, heavier, heaviest.',
  '“Goodnight, mossy stone. Goodnight, crooked fern. Goodnight, old stump. Goodnight, moon in the puddle. Goodnight, bees. Goodnight, Zumi,” murmurs Ottokar, softer and softer and softer. “And goodnight, {name}.”',
  'Here is the Hum Wood, hushed and still. Here is the moon, back in one piece in the puddle. Here is the hollow oak, humming low. And here is a bear with a bee on his nose, both fast asleep. Shhh. Goodnight.',
];

export default {
  id: 'goodnight-ottokar-shh-bees',
  title: 'Goodnight, Ottokar Snorrington (Shh, Bees)',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'hushed-list',
  touches: ['grumpy-heart', 'slow-down'],
  source: { tale: 'The Bear and the Bees', origin: 'Aesopic tradition' },
  blurb:
    'Ottokar the bear must say goodnight to everything in the Hum Wood in exactly the right order, so when one sleepy bee bonks his nose, he marches off to tell the WHOLE hive off. Splosh. {name} helps him find a much quieter way to end the night.',
  lesson:
    'When one little thing bothers you, let it go gently: getting cross at everyone only makes a bigger buzz.',
  artStyle:
    'Soft, velvety pastel and chalk on dark blue-black paper, with glowing highlights: a night wood where the moss glows faintly blue, ferns curl, fireflies drift, and a puddle holds a perfect round moon. Palette of midnight blue, moss teal, honey gold and warm brown, growing dimmer and cosier toward the end. Ottokar Snorrington is a huge, round, shaggy brown bear with a grey-flecked muzzle and small sleepy eyes, wearing a patchwork dressing gown (squares of red, mustard and green) with one missing button and a long trailing belt, and fuzzy moss-green slippers. Zumi is a tiny round honeybee with fluffy gold stripes and eyes shut tight as she flies, a faint dotted sleepy flight-path looping behind her. The hive lives in a hollow oak with a round glowing doorway. The child carries a jar of glow-worms that lights each scene. The “old stump with the face” has knots that look like a face and changes expression slightly on every page (surprised at the thump, smiling at the end). Hushed, funny, and gently glowing.',
  scenes: [
    'The Hum Wood at night: the child holding a glowing jar of glow-worms; Ottokar in his patchwork dressing gown setting off on his goodnight walk.',
    'Ottokar bowing goodnight to a mossy stone and a crooked fern; the stump with a face watching; the child tiptoeing beside him.',
    'Ottokar saying goodnight to a puddle with the moon in it, one paw raised like a rule-keeper.',
    'A small sleepy bee with closed eyes bonking into Ottokar’s nose; Ottokar mid-sneeze, ferns flattened; a snail waking up.',
    'Ottokar, cross, starting again at the mossy stone; the bee wobbling back towards him on a dotted path.',
    'Ottokar stomping through the dark towards a hollow oak with a glowing doorway.',
    'Ottokar thumping the oak with his paw; acorns falling on his head; the stump with a face looking shocked.',
    'The hive pouring out: one bee, then ten, then a golden swirling cloud of a thousand.',
    'Bees tickling Ottokar’s ears, whiskers and toes; Ottokar tripping on his trailing dressing-gown belt.',
    'SPLOSH: Ottokar sitting in the moon puddle, the moon broken into ripples, a lily pad on his head and a frog on his knee.',
    'The soggy bear on the mossy bank, dripping and sorry; the child sitting beside him.',
    'The child holding up the glow-worm jar to show tiny Zumi flying with her eyes shut.',
    'Ottokar, still dripping, whispering into the hollow oak; the bee cloud settling softly.',
    'Zumi curled asleep on the tip of Ottokar’s nose; Ottokar cross-eyed and perfectly still.',
    'The bees humming in a golden ring around the oak; music shown as soft wavy lines; Ottokar’s eyes drooping.',
    'Ottokar curled at the foot of the oak murmuring his goodnights; the child waving goodnight; the stump with a face smiling.',
    'The whole wood dim and still: the moon whole again in the puddle, the oak glowing low, Ottokar asleep with Zumi on his nose.',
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
      ask: 'What should Ottokar say goodnight to next, {name}: the sleepy owl or the snoring snail?',
      options: [
        { icon: '🦉', label: 'Sleepy owl', line: '“Goodnight, sleepy owl.” Hoo.' },
        { icon: '🐌', label: 'Snoring snail', line: '“Goodnight, snoring snail.” Zzz.' },
      ],
    },
    {
      afterPage: 12,
      ask: 'How should Ottokar say sorry to the bees, {name}: in a tiny whisper or a soft little hum?',
      options: [
        {
          icon: '🤫',
          label: 'Tiny whisper',
          line: 'Ottokar takes a slow breath, ready to whisper.',
        },
        {
          icon: '🎵',
          label: 'Soft little hum',
          line: 'Ottokar takes a slow breath, ready to hum.',
        },
      ],
    },
  ],
} satisfies StarterStory;
