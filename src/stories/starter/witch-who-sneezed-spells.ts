import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“I’m FINE!” Sniff.',
  'A-a-a-CHOO! Purple cat!',
  'A-a-a-CHOO! Noodle broom!',
  'A-a-a-CHOO! Pudding pond!',
  'CHOO! CHOO! CHOO!',
  'Oh, what will she do?',
  '{name} sees the wand.',
  'A hanky!',
  'Honey tea.',
  'Shh. Rest.',
  'a-tchoo. All better!',
  'Purple cat. Purr.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Wenna is a kind witch. Her nose is red, because she has a cold. But she says, “I’m FINE.”',
  'A-a-a-CHOO! Wenna sneezes, and it does magic! Her cat turns purple! Oh, what will she do?',
  'A-a-a-CHOO! Her broom turns into a long, floppy noodle!',
  'A-a-a-CHOO! The pond turns into pudding! Oh, what will she do?',
  'CHOO! Now the teapot is a tuba! CHOO! Now her hat is a hen!',
  '“I’m FINE! I’ll fix it!” says Wenna. A-a-a-CHOO! Now marshmallows fall from the sky like snow!',
  '{name} looks at Wenna. Her magic wand is behind her ear, right by her nose! She sneezes on it, and that makes the magic!',
  'So {name} takes the wand and puts it away. “You’re not fine, Wenna,” says {name}. “You have a cold.”',
  '{name} makes her a cup of hot tea with honey. “Maybe I’m a little bit not fine,” says Wenna.',
  'Now Wenna is warm and cozy. She takes a long nap. Shh.',
  'When she wakes up, {name} holds up the wand. Wenna does one tiny sneeze. A-tchoo! And everything turns back!',
  'But the cat is still purple. He likes it!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At the end of Pinwhistle Lane lives Wenna, a kind witch with a cold. “I’m FINE,” she sniffs. “It’s only a tickle.”',
  'A-a-a-CHOO! Her cat, Parsnip, turns bright purple! A-a-a-CHOO! Oh, what will she do? Parsnip looks in a puddle. Hmm. Handsome.',
  '“I’m fine,” says Wenna, and grabs her broom. A-a-a-CHOO! The broom turns into a long floppy noodle. It still tries to sweep.',
  'A-a-a-CHOO! Oh, what will she do? The duck pond turns into vanilla pudding. The newts get out their spoons.',
  'CHOO! The kettle is a tuba. CHOO! Her hat is a hen. CHOO! The gate is made of jelly. Wobble, wobble!',
  '“I’ll fix it!” says Wenna. She starts a fixing spell, and… A-a-a-CHOO! Now it’s snowing marshmallows on Pinwhistle Lane!',
  '{name} looks closely. Wenna keeps her wand tucked behind her ear, right next to her nose. Every sneeze goes through the wand!',
  '{name} gives Wenna a hanky and slides the wand gently into the bread bin. “You’re not fine, Wenna. You have a cold.”',
  '{name} makes hot tea with honey. Wenna sips it. “Maybe,” she sniffs, “I’m a teeny bit not fine.”',
  'Wenna rests in her armchair all snug and warm. The noodle broom curls up at her feet. Shh. Snore.',
  'When she wakes, {name} holds up the wand. One tiny sneeze, a-tchoo, and everything turns back again!',
  'Everything except Parsnip. He’s still purple, and he loves it. “Leave him,” says Wenna. “He’s never been so pleased.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At the end of Pinwhistle Lane lives Wenna, a kind witch who mends umbrellas and finds lost socks with spells. Today her nose is red. “I’m FINE,” she sniffs. “It’s only a tickle.”',
  'A-a-a-CHOO! Her cat, Parsnip, turns bright purple, from whiskers to tail! A-a-a-CHOO! Oh, what will she do? Parsnip peers into a puddle. Hmm. Rather handsome, actually.',
  '“Still fine,” says Wenna, and grabs her broom to fly to market. A-a-a-CHOO! The broom turns into a long, floppy noodle. It flops about, still trying to sweep.',
  'A-a-a-CHOO! Oh, what will she do? The duck pond turns into vanilla pudding, wobbling in the sun. The newts look at each other, and then get out their spoons.',
  'CHOO! The kettle is a tuba, tooting when it boils. CHOO! Her hat is a hen. CHOO! The garden gate turns to jelly. A-a-a-CHOO! Oh, what will she do?',
  '“I’ll fix it all!” says Wenna. She waves her arms, starts a fixing spell, and… A-a-a-CHOO! Now it’s snowing marshmallows all over Pinwhistle Lane. The neighbors open their umbrellas.',
  'Then {name} notices something small. Wenna keeps her wand tucked behind her ear for safekeeping, right next to her nose. Every sneeze goes straight through the wand!',
  '{name} hands Wenna a hanky and slides the wand gently into the bread bin. “Wenna, you’re not fine. You have a cold. Even witches get colds.”',
  '{name} makes a mug of hot tea with honey. Wenna wraps her hands around it and sips. “Maybe,” she sniffs, “I’m a teeny, tiny bit not fine.”',
  'Wenna rests in her armchair all snug and warm. The noodle broom curls up at her feet. The tuba stops tooting. The whole cottage goes quiet. Shh. Snore.',
  'When Wenna wakes, her nose feels much better. {name} holds up the wand. One last tiny sneeze, a-tchoo, and everything turns back: broom, pond, kettle, hat and gate.',
  'Everything except Parsnip. He’s still purple, and he loves it. “Leave him,” says Wenna. “I’ve never seen him so pleased.” And now she keeps a hanky in every pocket.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At the end of Pinwhistle Lane, in a cottage of crooked green stone, lived Wenna, a kind witch who mended umbrellas and found lost socks with spells. Today her nose was red as a berry. “I’m FINE,” she sniffed. “It’s only a tickle.”',
  'Her nose gave a twitch and her eyes gave a blink… A-a-a-CHOO! Her cat, Parsnip, turned purple, from whiskers to tail! A-a-a-CHOO! Oh, what will she do? Parsnip peered in a puddle. Hmm. Rather handsome, actually.',
  '“Still fine,” said Wenna, and grabbed her broom to fly off to market. A-a-a-CHOO! The broom went all bendy and floppy and new: a long, wiggly noodle. It flopped about, still trying to sweep.',
  'A-a-a-CHOO! Oh, what will she do? The duck pond went wobbly, all yellow and smooth: a pond of vanilla pudding. The newts looked at each other, and then got out their spoons.',
  'CHOO! The kettle turned into a tuba that tooted when it boiled. CHOO! Her pointy black hat became a hen. CHOO! The garden gate went to jelly. A-a-a-CHOO! Oh, what will she do?',
  '“I’ll fix it all!” said Wenna. She waved both her arms and began a big fixing spell, and… A-a-a-CHOO! Now marshmallows were snowing all over Pinwhistle Lane. The neighbors put up their umbrellas.',
  'Then {name} noticed something small. Wenna kept her wand tucked behind her ear, for safekeeping, right next to her nose. Every sneeze went zooming straight through the wand!',
  '{name} handed Wenna a big hanky and slid the wand gently into the bread bin, where it couldn’t hear any sneezes. “Wenna, you’re not fine. You have a cold. Even witches get colds.”',
  '{name} made a mug of hot tea with a big spoon of honey. Wenna wrapped her cold hands round it and sipped. “Maybe,” she sniffed, “I’m a teeny, tiny, little bit not fine.”',
  'Wenna rested in her armchair all snug and warm. The noodle broom curled up at her feet like a sleepy snake. The tuba stopped tooting. The hen stopped clucking. The cottage went quiet. Shh. Snore.',
  'When Wenna woke, her nose felt much, much better. {name} held up the wand. One last tiny sneeze, a-tchoo, and everything turned back: the broom, the pond, the kettle, the hat and the gate.',
  'Everything except Parsnip. He was still purple, and he loved it. “Leave him,” said Wenna. “I’ve never seen him so pleased with himself.” And from that day, Wenna kept a hanky in every pocket. Just in case.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'At the end of Pinwhistle Lane, in a cottage of crooked green stone, lived Wenna, a kind witch who mended umbrellas and found lost socks with spells. Today her nose was as red as a berry and her eyes were all droopy. “I’m FINE,” she sniffed. “It’s only a tickle.”',
  'Her nose gave a twitch and her eyes gave a blink, and her mouth opened wide as a sink… A-a-a-CHOO! Her cat, Parsnip, turned purple, from whiskers to tail! A-a-a-CHOO! Oh, what will she do? Parsnip peered in a puddle. Hmm. Rather handsome, actually.',
  '“Still fine,” said Wenna, and grabbed her broom to fly off to market for eggs. A-a-a-CHOO! The broom went all bendy and floppy and new: a long, wiggly noodle with nowhere to go. It flopped round the kitchen, still trying to sweep.',
  'A-a-a-CHOO! Oh, what will she do? The duck pond went wobbly, all yellow and smooth: a pond of vanilla pudding, quivering in the sun. The ducks looked confused. The newts looked at each other, and then got out their spoons.',
  'CHOO! The kettle turned into a tuba that tooted whenever it boiled. CHOO! Her pointy black hat became a hen, who laid a pom-pom. CHOO! The garden gate went to jelly and wibbled at the postman. A-a-a-CHOO! Oh, what will she do?',
  '“I’ll fix it all!” said Wenna, who did not like to make a fuss. She waved both her arms and began a big, grand fixing spell, and… A-a-a-CHOO! Now marshmallows were snowing all over Pinwhistle Lane. The neighbors put up their umbrellas, which Wenna had mended.',
  'Then {name} noticed something small. Wenna kept her wand tucked behind her ear, for safekeeping, right next to her nose. Every single sneeze went zooming straight through the wand and out into the world!',
  '{name} handed Wenna a big hanky and slid the wand gently into the bread bin, where it couldn’t hear any sneezes at all. “Wenna, you’re not fine,” said {name}. “You have a cold. Even witches get colds. Even very good ones.”',
  '{name} made a mug of hot tea with a big spoon of honey swirled in. Wenna wrapped her cold hands round it and sipped, and the steam warmed her red nose. “Maybe,” she sniffed, “I’m a teeny, tiny, little bit not fine.”',
  'Wenna rested in her armchair all snug and warm. The noodle broom curled up at her feet like a sleepy snake. The tuba stopped tooting. The hen stopped clucking. The marshmallows stopped falling. The whole cottage went quiet. Shh. Snore.',
  'When Wenna woke, her nose felt much, much better. {name} held up the wand, just in time. One last tiny sneeze, a-tchoo, as soft as a mouse, and everything turned back: the broom, the pond, the kettle, the hat and the gate. The newts were disappointed.',
  'Everything except Parsnip. He was still purple, and he loved it. “Leave him,” said Wenna. “I’ve never seen him so pleased with himself.” And from that day on, Wenna kept a hanky in every pocket, and her wand in the sock drawer. Just in case.',
];

export default {
  id: 'witch-who-sneezed-spells',
  title: 'The Witch Who Sneezed Spells',
  mood: 'daytime',
  genre: 'funny',
  voice: 'rhyme-chant',
  touches: ['pile-up', 'shout-along'],
  blurb:
    'Kind witch Wenna insists she is FINE, but every sneeze turns something wrong: a purple cat, a noodle broom, a pudding pond. Shout “A-a-a-CHOO! Oh, what will she do?” until {name} spots where all those sneezes are going.',
  lesson: 'Even the strongest helpers need help, and rest, sometimes.',
  artStyle:
    'Jaunty, scratchy ink-and-watercolor witch-cottage art with lots of busy comic detail to spot: a crooked green-stone cottage at the end of a cobbled lane, a duck pond, a jelly garden gate, a kitchen of jars and mended umbrellas. Wenna is a tall, kind, slightly untidy witch with a red nose, frizzy grey hair, stripy stockings and her wand tucked behind one ear; Parsnip is a fluffy cat who turns a glorious violet and admires himself in puddles; the broom is a long floppy noodle with bristles; newts with tiny spoons; a hen in the shape of a pointy hat. Big hand-lettered A-a-a-CHOO! bursting across spreads. Bright, warm, silly, never spooky.',
  scenes: [
    'Wenna at her crooked green cottage, red nose, wand behind her ear, saying “I’m FINE.”',
    'A-CHOO! Parsnip turns purple and admires himself in a puddle.',
    'The broom flops into a long noodle, still trying to sweep.',
    'The duck pond turned to wobbly pudding; newts with spoons.',
    'A tuba-kettle, a hen-hat and a jelly gate, all at once.',
    'Marshmallows snowing on Pinwhistle Lane; neighbors under umbrellas.',
    '{name} pointing at the wand tucked right beside Wenna’s nose.',
    '{name} handing Wenna a hanky; the wand peeping from the bread bin.',
    'Wenna sipping steaming honey tea in her armchair.',
    'Wenna asleep all snug and warm, the noodle broom curled at her feet.',
    'A tiny a-tchoo into the wand; everything popping back to normal.',
    'Purple Parsnip, very pleased, on Wenna’s lap; hankies in every pocket.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'Which hanky should {name} give Wenna: a spotty one, or a stripy one?',
      options: [
        {
          icon: '🔴',
          label: 'Spotty hanky',
          line: '{name} pulls out a big spotty hanky.',
        },
        {
          icon: '🌈',
          label: 'Stripy hanky',
          line: '{name} pulls out a big stripy hanky.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} tuck around Wenna for her rest: a patchwork quilt, or a woolly shawl?',
      options: [
        {
          icon: '🧩',
          label: 'Patchwork quilt',
          line: '{name} tucks a patchwork quilt all around Wenna.',
        },
        {
          icon: '🧶',
          label: 'Woolly shawl',
          line: '{name} wraps a woolly shawl round Wenna’s shoulders.',
        },
      ],
    },
  ],
} satisfies StarterStory;
