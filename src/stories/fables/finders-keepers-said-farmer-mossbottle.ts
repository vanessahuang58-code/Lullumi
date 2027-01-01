import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A lion at the gate!',
  'Finders keepers! CLANG!',
  'RUMBLE! Thunder? No! LION!',
  'Peeble sings at night.',
  'CRUNCH! Goat? No! LION!',
  'SPLOOSH! Ducks? No! LION!',
  'ROAR! Cow? No! LION!',
  'Story, milk, toes. Yawn.',
  '{name} sees the hills.',
  'Open the gate!',
  'Bye, lion! Bye, Peeble!',
  'Shh. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is on a farm. Farmer Mossbottle keeps everything he finds. Then a very big lion walks in!',
  '“Finders keepers!” says the farmer. That means, “I found it, so it’s mine!” CLANG! He shuts the gate. The lion doesn’t want to stay.',
  'It’s the middle of the night. RUMBLE! Who’s that? Is it thunder? No! It’s the LION’S tummy! He’s hungry.',
  'The farmer has a little bird in a cage too. Her name is Peeble. She used to sing outside in the sun. Now she just sings at night.',
  'CRUNCH! Who’s that? Is it the goat? No! It’s the LION! He’s eating the farmer’s big pie!',
  'SPLOOSH! Who’s that? Is it the ducks? No! It’s the LION! He’s taking a bath in the pond!',
  'ROAR! Who’s that? Is it the cow? No! It’s the LION! He’s singing, and it’s so loud that nobody can sleep!',
  'Now the farmer has to read to the lion all night. “I wanted to keep a lion,” he says. “But now the lion is keeping ME up!”',
  '{name} sees the lion look at the far hills. That’s his home! Peeble looks up at the sky. “They want to go home,” says {name}.',
  '“I’m sorry,” says the farmer. He opens the big gate for the lion. He opens the little cage for Peeble too.',
  'The lion walks home. “That was good pie,” he says. He’s happy now.',
  'Who’s that? Is it the lion? No! It’s Peeble, singing in her own tree. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Pebblecup Farm, Farmer Mossbottle keeps everything, even one old roller skate. Then a huge lion with plaits in his mane wanders in.',
  '“Finders keepers!” CLANG! The farmer shuts the gate. “A guard lion!” {name} asks the lion, “Do you want to stay?” “Absolutely not.”',
  'At midnight: RUMBLE! Pecksie the bat asks, “Who’s that? Is it thunder?” No! It’s the LION’S tummy. He wants supper.',
  'Peeble the linnet only sings at night now. “I got kept for singing in the sunshine,” she peeps. “Bit late for careful,” says Pecksie.',
  'CRUNCH! “Who’s that? Is it the goat?” No! It’s the LION, eating the giant pumpkin pie for the fair.',
  'SPLOOSH! “Who’s that? Is it the ducks?” No! It’s the LION, having his bath in the duck pond.',
  'ROAR! “Who’s that? Is it the cow?” No! It’s the LION, singing himself a goodnight song. Nobody sleeps a wink.',
  'Now the farmer reads lion stories and counts lion toes all night. “I kept a lion,” he groans, “and now the lion keeps ME!”',
  '{name} notices the lion staring at the far hills, and Peeble staring at the sky. “Some things aren’t for keeping,” says {name}.',
  'Farmer Mossbottle opens the gate wide, and the little cage door too. “Off you go, both of you. Sorry.”',
  'The lion stomps away, grumbling. “Terrible bath. Excellent pie.” From the hill comes one small, polite goodnight roar.',
  '“Who’s that? Is it the lion?” No! It’s Peeble, singing in her own apple tree. The farm sleeps. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Pebblecup Farm sits under a big, low moon. Farmer Mossbottle keeps everything in his fourteen pockets. Then a huge lion with two neat plaits in his mane wanders in to rest.',
  '“Finders keepers!” cries the farmer. CLANG! He shuts the gate. “A lion to guard my hens!” {name} asks the lion, “Do you want to be kept?” Gustavo the lion says, “Absolutely not.”',
  'At midnight: RUMBLE! Pecksie the bat hangs from the barn beam. “Who’s that? Is it thunder?” No! It’s the LION’S tummy! Gustavo always has supper at midnight. Always.',
  'Peeble the linnet lives in a brass cage by the door. She only sings at night now. “He kept me for singing in the sunshine,” she peeps. “Bit late to be careful now, pet,” says Pecksie.',
  'CRUNCH! “Who’s that? Is it the goat?” No! It’s the LION! Gustavo is eating the giant pumpkin pie for the fair. “Midnight supper,” he grumbles, with pie on his whiskers.',
  'SPLOOSH! “Who’s that? Is it the ducks?” No! It’s the LION! Gustavo always has a bedtime bath, so he climbs into the duck pond. The ducks sit on the roof, cross.',
  'ROAR! “Who’s that? Is it the cow?” No! It’s the LION, singing himself his goodnight song, very loudly. The windows rattle. The hens wake up. Nobody sleeps a wink.',
  'By three o’clock, the farmer is warming milk, reading stories and counting lion toes. “I kept a lion,” he groans, “and now the lion keeps ME!” “Next time, I’ll be careful.” “Next time?” says Pecksie.',
  '{name} notices something. Gustavo keeps staring at the far hills, and Peeble keeps staring at the sky. “Some things aren’t for keeping,” says {name}. “Not lions. Not birds.”',
  'Farmer Mossbottle opens the gate wide. Then, slowly, he opens the little cage door too. “Off you go, both of you,” he says. “Sorry. I should have thought first.”',
  'Gustavo stomps out, grumbling. “Terrible bath. Lumpy farm. Excellent pie.” Peeble flutters to the apple tree. From the dark hill comes one small, polite goodnight roar.',
  'Later, a soft sound. “Who’s that? Is it the lion?” No! It’s Peeble, singing in her own apple tree, just because she wants to. The farm sleeps. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Pebblecup Farm sits under a big, low moon. Farmer Mossbottle keeps everything in his fourteen pockets: string, buttons, odd socks, one roller skate. Then a huge lion with two neat plaits in his mane wanders in to rest.',
  '“Finders keepers!” cries the farmer. CLANG! He shuts the gate. “A lion to guard my hens!” {name} asks the lion, “Do you want to be kept?” Gustavo the lion folds his paws. “Absolutely not. And I have a bedtime routine.”',
  'At midnight: RUMBLE! Pecksie the bat hangs upside down from the barn beam. “Who’s that? Is it thunder?” No! It’s the LION’S tummy! Gustavo has supper at midnight. Always. Step one of the routine.',
  'Peeble the linnet lives in a brass cage by the kitchen door. She only sings at night now. “He kept me for singing in the sunshine,” she peeps, “so now I’m careful.” Pecksie sighs. “Bit late to be careful now, pet.”',
  'CRUNCH! “Who’s that? Is it the goat?” No! It’s the LION! Gustavo is eating the giant pumpkin pie for the fair. “Midnight supper,” he grumbles, with orange crumbs on his whiskers.',
  'SPLOOSH! “Who’s that? Is it the ducks?” No! It’s the LION! Step two: a bedtime bath. Gustavo climbs right into the duck pond. The ducks sit on the farmhouse roof, very cross.',
  'ROAR! “Who’s that? Is it the cow?” No! It’s the LION! Step three: a goodnight song, sung very loudly. The windows rattle. The hens wake up. The farmer’s pockets spill. Nobody sleeps a wink.',
  'By three o’clock, the farmer is warming milk, reading stories and counting lion toes. “I kept a lion,” he groans, “and now the lion keeps ME! Next time, I’ll be careful.” Pecksie shakes her head. “Next time? It’s THIS time.”',
  '{name} notices something. Gustavo keeps staring at the far blue hills, and Peeble keeps staring at the sky. “Some things aren’t for keeping,” says {name} gently. “Not lions. Not birds.”',
  'Farmer Mossbottle looks at the lion, and at the little bird. He opens the gate wide. Then, slowly, he opens the cage door too. “Off you go, both of you,” he says. “Sorry. I should have thought first.”',
  'Gustavo stomps out, grumbling. “Terrible bath. Lumpy farm. Excellent pie.” Peeble flutters up into the apple tree. From the dark hill comes one small, polite goodnight roar.',
  'Later, a soft sound. “Who’s that? Is it the lion?” No! It’s Peeble, singing in her own apple tree, just because she wants to. The ducks come down. The farm sleeps. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Pebblecup Farm sits under a big, low moon. Farmer Mossbottle keeps absolutely everything in his fourteen pockets: string, buttons, odd socks, one roller skate. Then a huge lion with two neat plaits in his mane wanders through the gate to rest.',
  '“Finders keepers!” cries the farmer. CLANG! He shuts the gate. “A lion to guard my hens!” {name} asks the lion, “Do you want to be kept?” Gustavo the lion folds his enormous paws. “Absolutely not. And I have a very particular bedtime routine.”',
  'At midnight: RUMBLE! Pecksie the bat hangs upside down from the barn beam and opens one eye. “Who’s that? Is it thunder?” No! It’s the LION’S tummy! Gustavo has supper at midnight. Always. Step one of the routine.',
  'Peeble the linnet lives in a brass cage by the kitchen door. She only sings at night now. “He kept me for singing in the sunshine,” she peeps, “so now I’m very careful.” Pecksie sighs. “Bit late to be careful now, pet. Careful is for before.”',
  'CRUNCH! “Who’s that? Is it the goat?” No! It’s the LION! Gustavo is gobbling the giant pumpkin pie meant for the summer fair. “Midnight supper,” he grumbles, with orange crumbs all over his magnificent whiskers.',
  'SPLOOSH! “Who’s that? Is it the ducks?” No! It’s the LION! Step two: a bedtime bath. Gustavo climbs right into the duck pond and scrubs behind his ears. The ducks sit on the farmhouse roof, extremely cross.',
  'ROAR! “Who’s that? Is it the cow?” No! It’s the LION! Step three: a goodnight song, sung at full volume. The windows rattle. The hens wake up. The farmer’s fourteen pockets spill everywhere. Nobody sleeps a single wink.',
  'By three o’clock, the farmer is in his slippers, warming milk, reading stories and counting lion toes. “I kept a lion,” he groans, “and now the lion keeps ME! Next time, I’ll be careful.” Pecksie shakes her upside-down head. “Next time? It’s THIS time.”',
  '{name} notices something nobody else has. Gustavo keeps staring at the far blue hills, and Peeble keeps staring at the starry sky. “Some things aren’t for keeping,” says {name} gently. “Not lions. Not birds. Not anybody.”',
  'Farmer Mossbottle looks at the bedraggled lion, and then at the little bird. He opens the gate wide. Then, slowly, he opens the brass cage door too. “Off you go, both of you,” he says. “Sorry. I should have thought before I grabbed.”',
  'Gustavo stomps out into the night, grumbling. “Terrible bath. Lumpy farm. Excellent pie.” Peeble flutters up into the apple tree. And from the dark hill comes one small, surprisingly polite goodnight roar.',
  'Later, there is a soft sound. “Who’s that? Is it the lion?” No! It’s Peeble, singing in her very own apple tree, just because she wants to. The ducks come down. The farmer empties one pocket. The farm sleeps. Goodnight, {name}.',
];

export default {
  id: 'finders-keepers-said-farmer-mossbottle',
  title: 'Finders Keepers, Said Farmer Mossbottle',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'repeat-predict',
  touches: ['grumpy-heart', 'shout-along'],
  source: { tale: 'The Lion in a Farmyard', origin: 'Aesop’s Fables (Townsend no. 130)' },
  blurb:
    'Farmer Mossbottle keeps everything, so when a lion with a very particular bedtime routine wanders in, CLANG goes the gate. Who’s that rumbling, crunching and splooshing all night? {name} knows. It’s the LION.',
  lesson:
    'Don’t grab hold of something too big for you to handle, and think before you shut the gate, not after.',
  artStyle:
    'Soft chalk pastel on deep blue-grey paper, smudgy and cosy, with a big low cream moon over every night page and warm lamplight spilling from the farmhouse. Palette: midnight blue, moon cream, hay gold, pumpkin orange and duck-egg green. Pebblecup Farm has a crooked white gate, a red barn with a hanging beam, a round duck pond and one apple tree. Farmer Mossbottle is a short, round farmer with a fluffy grey beard and patched green dungarees with fourteen bulging pockets (a string end, an odd sock and a roller-skate wheel always poking out), plus tartan slippers from page 8. Gustavo is a huge, tidy, golden lion with his mane in two neat plaits tied with blue ribbons and a serious frown; after the bath his plaits drip. Pecksie is a small brown bat who always hangs upside down, with big round ears and half-closed eyes. Peeble is a tiny rose-breasted linnet in a brass birdcage by the kitchen door, later free in the apple tree. The child is the farmer’s helper in wellies. Each noise word (RUMBLE, CRUNCH, SPLOOSH, ROAR) is drawn big in chalk across the page.',
  scenes: [
    'Pebblecup Farm under a big low moon: Farmer Mossbottle with his fourteen bulging pockets, the child beside him, and a huge plaited lion strolling through the open gate.',
    'The farmer slamming the gate shut, CLANG, beaming; the child asking the lion, who folds his paws with a deep frown.',
    'Midnight in the barn: Pecksie the bat hanging upside down, one eye open; a giant RUMBLE word rising from Gustavo’s tummy.',
    'By the kitchen door: Peeble singing in her brass cage under the moon, Pecksie hanging from the porch roof beside her, sighing.',
    'Gustavo in the farmyard eating the giant fair pumpkin pie, orange crumbs on his whiskers; the goat staring, outraged.',
    'Gustavo in the duck pond, scrubbing behind his ears; the ducks sitting in a cross row on the farmhouse roof.',
    'Gustavo singing to the moon, mouth wide; windows rattling, hens awake, the farmer’s pockets spilling buttons and socks.',
    'Three o’clock: the farmer in tartan slippers reading a story, a mug of warm milk in his other hand, counting Gustavo’s enormous toes.',
    'The child looking from Gustavo, who stares at the far blue hills, to Peeble, who stares at the stars.',
    'The farmer swinging the gate wide open, then opening the little brass cage door; the child smiling.',
    'Gustavo stomping up the moonlit hill with dripping plaits; Peeble fluttering into the apple tree; a tiny roar drawn on the hilltop.',
    'The quiet farm: Peeble singing in the apple tree, ducks back on the pond, Pecksie dozing upside down, the farmer and the child asleep.',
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
      ask: 'The lion is grumpy. What should {name} bring him for the night: a carrot or a cabbage?',
      options: [
        {
          icon: '🥕',
          label: 'A carrot',
          line: '“A carrot?” sniffs the lion. “I am a LION.” Later that night…',
        },
        {
          icon: '🥬',
          label: 'A cabbage',
          line: '“A cabbage?” sniffs the lion. “I am a LION.” Later that night…',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'The lion wants a bedtime story. Which story should {name} pick: one about sheep or one about the moon?',
      options: [
        {
          icon: '🐑',
          label: 'About sheep',
          line: 'The farmer reads a story about sheep. The lion wants another.',
        },
        {
          icon: '🌙',
          label: 'About the moon',
          line: 'The farmer reads a story about the moon. The lion wants another.',
        },
      ],
    },
  ],
} satisfies StarterStory;
