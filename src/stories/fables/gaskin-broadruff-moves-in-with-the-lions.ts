import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Big paws, big ruff!',
  '“Lion!” Wag! SPLOSH!',
  'Come on, {name}!',
  'BIG shadow!',
  'Nine paws high.',
  'Lions! Snore…',
  'AROOO!',
  'Nap, nap, nap.',
  'Small shadow.',
  'ROAR! Ruff flat.',
  '“Lions don’t wag!”',
  'Just a wolf.',
  'The pups need me.',
  'A-ROAR-OOO?',
  'Home, {name}!',
  'Wag! SPLOSH!',
  'AROOO! Enough!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Here is a wolf who’s so big and so tough! Big paws, big fur! He’s big Gaskin Broadruff!',
  '“You’re big as a LION!” the wolves like to say. His tail starts to wag, and the soup splats away!',
  '“I’ll live with the lions!” says Gaskin. “I’ll go!” And {name} goes with him. They walk, nice and slow.',
  'The sun’s going down, and his shadow gets tall. “Look at me! I am the biggest of all!”',
  'A fox comes to measure how tall he can be. “You’re big for a wolf. But a lion? We’ll see.”',
  'The lions are sleeping, all snug in a heap. They’re big and they’re gold, and they’re fast, fast asleep.',
  'He wants to go ROAR! But it comes out “AROOO!” That’s how a wolf sounds. It’s just what wolves do.',
  'The lions all nap, and they nap the day through. But Gaskin can’t sleep. There is nothing to do!',
  'At noon, with the sun shining over his head, his shadow is tiny. “I’m small now,” he said.',
  'The lions wake up, and they ROAR! What a sound! It blows all his fur flat. He sits on the ground.',
  'His tail starts to wag. It knocks melons! Oh, no! “Lions don’t wag them,” says {name}. “Wolves do, though.”',
  '“You’re big with the wolves,” says the fox. “That is true. But here with the lions, they’re bigger than you.”',
  'He thinks of the wolf pups. They’re little, back there. They can’t reach the berries up high in the air!',
  '“I love how you howl,” says the lion queen. “Oh!” And she tries it too. “A-ROAR-OOO!” Now let’s go!',
  'So Gaskin goes home with {name}. It’s late. “I’m big, and I’m ME,” he says. “And that’s great!”',
  '“Our Lion is back!” “Call me Gaskin,” he said. He wags, and the soup lands on top of his head!',
  'AROOO! Big paws, big fur! He’s Gaskin Broadruff. He’s not any lion, and that is enough!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Grisewood Forest, where the tall pines grow, lives the biggest wolf you will ever know. Big paws, big ruff, big Gaskin Broadruff!',
  '“You’re as big as a LION!” the wolf pack cried, and his tail wagged so hard that the soup flew outside. SPLOSH!',
  '“A lion!” said Gaskin. “Then lions are my crew!” Gaskin packed up a bag, and {name} came too.',
  'The sun sank low, and his shadow grew tall. “Look!” Gaskin shouted. “I’m the biggest of all!”',
  'A fox with a tape said, “Let’s see what you’ve got. Nine paws! For a wolf, that’s a lot.” “For a LION!” said Gaskin. Said Loveday, “Or not.”',
  'On Butterscotch Plains, in a big golden heap, the lions lay snoring, fast, fast asleep.',
  'He puffed out his chest, and he stood on his toes, and “AROOO!” was the roar that came out of his nose.',
  'Now, lions nap all day, and that’s really true. But Gaskin just fidgeted. Nothing to do!',
  'At noon, with the sun sitting right overhead, his shadow was a puddle. “Small Gaskin?” he said.',
  'Then the lions woke up with a ROAR so wide, it blew Gaskin’s big ruff flat on one side.',
  '“Not bad,” said the queen, and he wagged with delight, and the melons went rolling to left and to right. “Lions don’t wag,” said {name}.',
  'Loveday came measuring. “Nine paws, like before. With wolves, you’re the biggest. With lions, no more.”',
  'He thought of the pups by the blackberry tree. “They can’t reach the high ones. They need someone like me.”',
  '“Your howl is so lovely,” the lion queen said. “A-ROAR-OOO?” went the lions, who tried it instead.',
  'Home went Gaskin and {name}. His shadow grew long. “It’s big, but I’m me, and that isn’t wrong.”',
  '“Our Lion is back!” “Just Gaskin,” he said. He picked the high berries. Wag… SPLOSH! Soup on his head!',
  'Then up came the moon, and the pack howled, “AROOO!” Big paws, big ruff, just Gaskin Broadruff, and that’s enough!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Grisewood Forest, where the tall pines grow, lives the biggest wolf the pack will ever know. His ruff is as fluffy as a cloud. Big paws, big ruff, big Gaskin Broadruff!',
  '“You’re as big as a LION!” the wolf pack cried, and his tail wagged so hard that the soup flew outside. SPLOSH! “Lion!” they cheered. And Gaskin thought it was true.',
  '“A lion!” said Gaskin. “Then lions are my crew! I’ll go and live with the lions!” And {name} came too, with a map and some buns in a spotty red sack.',
  'The sun sank low and his shadow grew tall. It stretched over three hills and a waterfall! “Look!” Gaskin shouted. “I’m the biggest of all! Big paws, big ruff, BIGGEST Gaskin Broadruff!”',
  'A fox at the crossroads got out her tape, and measured him nose to tail. “Nine paws high! For a wolf, that’s a lot.” “For a LION,” said Gaskin. Said Loveday, “Or not.”',
  'On Butterscotch Plains, in a big golden heap, the lions lay snoring, fast, fast asleep. Their paws were like doormats, their manes like the sun. The queen opened one eye. “Well, who’s this one?”',
  'Gaskin puffed out his chest, and he stood on his toes, and “AROOO!” was the roar that came out of his nose. The lions all blinked. The littlest cub laughed.',
  'Now, lions nap twenty hours a day, and that’s true. But Gaskin just fidgeted. Nothing to do! He counted the clouds and he counted the flies, while the lions snored on with their paws on their eyes.',
  'At noon, the sun sat right over his head, and his shadow shrank down to a puddle. “Oh dear,” Gaskin said. “Small paws? Small ruff? Small Gaskin Broadruff?”',
  'Then the lions woke up with a ROAR so wide, it blew Gaskin’s big ruff flat on one side. He peeked in the pond, and a wolf peeked out, with a very flat ruff and a worried snout.',
  '“Not bad,” yawned the queen, and he wagged with delight, and the melons went rolling to left and to right. Bonk! Bonk! Bonk! “Gaskin,” said {name}, “lions don’t wag.”',
  'Loveday came measuring. “Nine paws, like before. With wolves, you’re the biggest. With lions, no more. You’re a wolf, Gaskin, and that’s a fine thing to be.”',
  'He thought of the pups by the blackberry tree, who can’t reach the high ones. “They need someone like me,” Gaskin said slowly. “A wolf. Not a lion. A wolf.”',
  '“Your howl is so lovely,” the lion queen said. “We can’t do that!” So the lions tried instead. “A-ROAR-OOO?” went the lions. They tried and they tried, till they giggled.',
  'Home went Gaskin and {name} at sunset. His shadow grew long. “It’s big,” Gaskin said, “but I’m me, and that isn’t wrong. Nine paws is just right for a wolf like me.”',
  '“Our Lion is back!” “Just Gaskin,” he said. He picked the high berries. Wag… SPLOSH! Soup on his head! And the pups laughed so hard that they fell in a heap.',
  'Then up came the moon, and he lifted his snout. “AROOO!” howled the pack, and far off, on the plains, the lions tried too. Big paws, big ruff, just Gaskin Broadruff, and that’s enough!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Grisewood Forest, where the tall pines grow, lives the biggest wolf the pack will ever know. He’s silver and shaggy, with a ruff like a cloud. Big paws, big ruff, big Gaskin Broadruff! (Say it loud!)',
  '“You’re as big as a LION!” the wolf pack cried, and his tail wagged so hard that the soup flew outside. SPLOSH! went the pot, with a carrot or two. “Lion!” they cheered. And Gaskin thought it was true.',
  '“A lion!” said Gaskin. “Then lions are my crew! I’ll go and live with the lions!” And {name} came too, with a map and some buns in a spotty red sack.',
  'The sun sank low, and his shadow grew tall. It stretched over three hills and a waterfall! “Look!” Gaskin shouted. “I’m the biggest of all! Big paws, big ruff, BIGGEST Gaskin Broadruff!”',
  'A fox in a patchwork coat stood at the crossroads, with a tape round her neck. “Hold still, big fellow. I’ll give you a check. Nine paws high! For a wolf, that’s a lot.” “For a LION,” said Gaskin. Said Loveday, “Or not.”',
  'On Butterscotch Plains, in a big golden heap, the lions lay snoring, fast, fast asleep. Their manes were like suns. The lion queen opened one eye. “Well, now. Who’s this one?”',
  'Gaskin puffed out his chest, and he stood on his toes, and “AROOO!” was the roar that came out of his nose. The lions all blinked, very slowly, like cats. The littlest cub laughed and fell off her mat.',
  'Now, lions nap twenty hours a day, and that’s true. But Gaskin just fidgeted. Nothing to do! He counted the clouds and he counted the flies, while the lions snored on with their paws on their eyes.',
  'At noon, the sun sat right over his head, and his shadow shrank down to a puddle. “Oh dear,” Gaskin said. Next to the lions, he looked rather small. “Small paws? Small ruff? Small Gaskin Broadruff?”',
  'Then the lions woke up with a ROAR so wide, it blew Gaskin’s big ruff flat over to one side. He peeked in the pond, and a wolf peeked out, with a very flat ruff and a worried snout.',
  '“Not bad,” yawned the queen, and he wagged with delight, and the melons went rolling to left and to right. Bonk! Bonk! Bonk! went the melons. “Gaskin,” said {name}, “lions don’t wag.”',
  'Loveday came measuring, tape in her paw. “Nine paws,” she said, “same as you were before. With wolves, you’re the biggest. With lions, no more. You’re a wolf, Gaskin, and that’s a fine thing to be.”',
  'He thought of the pups by the blackberry tree, who can’t reach the high ones. “They need someone like me,” Gaskin said slowly. “And who’ll howl them the moon song? A wolf. Not a lion. A wolf.”',
  '“Your howl is so lovely,” the lion queen said. “We can’t do that!” So the lions all tried it instead. “A-ROAR-OOO?” went the lions. They tried and they tried, until they rolled over and giggled inside.',
  'Home went Gaskin and {name} at sunset. His shadow grew long. “It’s big,” Gaskin said, “but I’m me, and that isn’t wrong. Nine paws is just right for a wolf like me.”',
  '“Our Lion is back!” “Just Gaskin,” he said. He picked the high berries. Wag… SPLOSH! Soup on his head! And the pups laughed so hard that they fell in a heap, far too happy to sleep.',
  'Then up came the moon, and he lifted his snout. “AROOO!” howled the pack, and far off, on the plains, the lions tried too: “A-ROAR-OOO!” Big paws, big ruff, just Gaskin Broadruff, and that’s enough!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In Grisewood Forest, where the tall pines grow, lives the biggest wolf the pack will ever know. He’s silver and shaggy, with a ruff like a cloud. Big paws, big ruff, big Gaskin Broadruff! (Say it loud!)',
  '“You’re as big as a LION!” the wolf pack cried, and his tail wagged so hard that the soup flew outside. SPLOSH! went the pot, with a carrot or two. “Lion! Lion!” they cheered. And Gaskin decided that it must be true.',
  '“A lion!” said Gaskin. “Then lions are my crew! I’ll go and live with the lions!” And {name} came too, with a map and some buns in a spotty red sack, while the pups waved their paws and called, “Gaskin, please come back!”',
  'The sun sank low, and his shadow grew tall. It stretched over three hills and a waterfall! Gaskin admired it, turning this way and that. “Look!” he shouted. “I’m the biggest of all! Big paws, big ruff, BIGGEST Gaskin Broadruff!”',
  'A fox in a patchwork coat stood at the crossroads, with a tape round her neck. “Hold still, big fellow. I’ll give you a check. Nine paws high! For a wolf, that’s a lot.” “For a LION,” said Gaskin. Said Loveday, “Or not.”',
  'On Butterscotch Plains, in a big golden heap, the lions lay snoring, fast, fast asleep. Their paws were like doormats, their manes like the sun, and their snores made the grass wave. The lion queen opened one eye. “Well, now. Who’s this one?”',
  'Gaskin puffed out his chest, and he stood on his toes, and “AROOO!” was the roar that came out of his nose. The lions all blinked, very slowly, like cats. The littlest cub laughed and fell off her mat.',
  'Now, lions nap twenty hours a day, and that’s true. But Gaskin just fidgeted. Nothing to do! He counted the clouds and he counted the flies, while the lions snored on with their paws on their eyes. It was the longest afternoon of his life.',
  'At noon, the sun sat right over his head, and his grand shadow shrank to a puddle. “Oh dear,” Gaskin said. Next to the lions, he looked rather small. “Small paws? Small ruff? Small Gaskin Broadruff?”',
  'Then the lions woke up with a ROAR so wide, it blew Gaskin’s big ruff flat over to one side. He peeked in the pond, and a wolf peeked out, with a very flat ruff and a worried snout.',
  '“Not bad,” yawned the queen, and he wagged with delight, and the melons went rolling to left and to right. Bonk! Bonk! Bonk! went the melons, bouncing off sleepy lion heads. “Gaskin,” said {name} gently, “lions don’t wag.”',
  'Loveday came measuring, tape in her paw. “Nine paws,” she said, “same as you were before. With wolves, you’re the biggest. With lions, no more. A name doesn’t change you, whatever they call. You’re a wolf, Gaskin, and that’s a fine thing to be.”',
  'He thought of the pups by the blackberry tree, who can’t reach the high ones. “They need someone like me,” Gaskin said slowly. “And who’ll howl them the moon song, so they can sleep? A wolf. Not a lion. Just a big, silver, wagging wolf.”',
  '“Your howl is so lovely,” the lion queen said. “We can’t do that!” So the lions all tried it instead. “A-ROAR-OOO?” went the lions. They tried and they tried, until they rolled on their backs and giggled inside. Even the queen did, a little.',
  'Home went Gaskin and {name} at sunset. His shadow grew long. “It’s big,” Gaskin said, “but I’m me, and that isn’t wrong. My shadow can grow and my shadow can shrink, but nine paws is just right for a wolf, I think. Exactly right.”',
  '“Our Lion is back!” “Just Gaskin,” he said. He picked all the high berries. Then his tail wagged with joy. SPLOSH! Soup on his head! And the pups laughed so hard that they fell in a heap, all giggly and berry-faced, far too happy to sleep.',
  'Then up came the moon, round and silver and bright, and he lifted his snout to the sky. “AROOO!” howled the pack, and far off, on the plains, the lions tried too: “A-ROAR-OOO!” Big paws, big ruff, just Gaskin Broadruff, and that’s enough!',
];

export default {
  id: 'gaskin-broadruff-moves-in-with-the-lions',
  title: 'Gaskin Broadruff Moves In With the Lions (AROOO!)',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'oops-to-wow'],
  source: { tale: 'The Wolf and the Fox', origin: 'Aesop’s Fables (Townsend no. 187)' },
  blurb:
    'His pack calls him “Lion,” so the biggest wolf in Grisewood Forest moves in with the lions. His roar comes out AROOO, his shadow shrinks at noon, and {name} spots the one thing lions never do: wag.',
  lesson: 'A big nickname doesn’t change who you are, so be happy being exactly you.',
  artStyle:
    'Bold, bouncy risograph-style prints with grainy texture and two-tone overlaps, in pine green, silver grey, butterscotch gold and sunset coral: Grisewood Forest with tall dark pines and star lanterns, a crossroads signpost, and the wide golden Butterscotch Plains with flat-topped trees, a small pond and a pile of striped melons. Gaskin Broadruff is an enormous shaggy silver wolf with a huge, cloud-like white neck ruff, big soft paws and a long feathery tail that is almost always mid-wag with motion lines; he carries a little spotty red sack. His shadow is drawn as a deep coral shape that is huge at sunset and a tiny puddle at noon. Loveday Quickstitch is a thin, sharp-eyed red fox in a patchwork coat with a yellow tailor’s tape measure round her neck. The lions are twice Gaskin’s size, round and golden with sun-like manes, usually asleep in a heap; the lion queen has a wise, sleepy face. Rhythmic, sunny and full of comic scale.',
  scenes: [
    'The wolf pack in Grisewood Forest under star lanterns; Gaskin, the biggest by far, with his cloud-like ruff.',
    'Gaskin’s tail wagging so hard it knocks the soup pot flying; wolves cheering LION; a carrot in mid-air.',
    'Gaskin setting off with his spotty red sack, the child beside him with a map; the pups waving goodbye.',
    'Sunset: Gaskin’s coral shadow stretching over three hills and a waterfall; Gaskin admiring it.',
    'Loveday the fox at a crossroads signpost measuring Gaskin with her yellow tape; the child holding the tape end.',
    'Butterscotch Plains: a huge golden heap of snoring lions; the queen opening one eye at the small-looking wolf.',
    'Gaskin on tiptoe, chest puffed, AROOO coming out; lions blinking slowly; a cub giggling off her mat.',
    'Lions asleep with paws over their eyes; Gaskin fidgeting, counting clouds and flies with his claws.',
    'Noon: Gaskin’s shadow a tiny puddle at his feet beside the lions’ big shadows.',
    'A huge lion ROAR blowing Gaskin’s ruff flat; Gaskin peeking into the pond at a flat-ruffed wolf reflection.',
    'Gaskin wagging with pride, melons bonking off sleepy lion heads; the child pointing at the wagging tail.',
    'Loveday measuring Gaskin again next to a lion; the tape showing nine paws.',
    'A thought bubble of the pups reaching for blackberries on a high branch; Gaskin looking homesick.',
    'Lions trying to howl with round mouths, rolling over giggling; Gaskin smiling.',
    'Gaskin and the child walking home at sunset, his shadow long again, Gaskin looking at it calmly.',
    'Home: Gaskin reaching high blackberries for the pups, tail wagging, soup pot tipping onto his head; pups in a giggling heap.',
    'Moonrise over Grisewood: the whole pack howling with Gaskin; far away, tiny lions on the plains howling too.',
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
      ask: 'How should Gaskin say hello to the lions, {name}: a polite bow, or his biggest roar?',
      options: [
        {
          icon: '🙇',
          label: 'A polite bow',
          line: 'Gaskin bows very low, then tries a roar anyway.',
        },
        {
          icon: '📣',
          label: 'His biggest roar',
          line: 'Gaskin gets ready for his biggest roar ever.',
        },
      ],
    },
    {
      afterPage: 14,
      ask: 'How should {name} say goodbye to the lions?',
      options: [
        {
          icon: '👋',
          label: 'A big wave',
          line: '{name} waves goodbye, and the lions wave sleepy paws back.',
        },
        {
          icon: '🐾',
          label: 'Paw high-fives',
          line: '{name} high-fives a lion paw as big as a doormat.',
        },
      ],
    },
  ],
} satisfies StarterStory;
