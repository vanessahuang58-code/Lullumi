import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Beep! Hi, {name}!',
  'Sad Dream.',
  'Tickle, tickle!',
  'Balloons! Pop!',
  'Joke! Ha… no.',
  'Mega hug! Squish!',
  'Uh-oh.',
  'Ask her.',
  'Sit together.',
  'Tuna, please!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Grandma build a robot called Bolt. Bolt wants to help everyone feel happy.',
  'Dream’s kite is torn, and Dream is crying. “Beep!” says Bolt. “I will fix sad!”',
  'Bolt has a plan. Plan A is to tickle Dream with ten wiggly arms! But Dream doesn’t want to be tickled. She is still sad.',
  'So Bolt tries Plan B. A hundred balloons shoot out! Pop, pop! It is too loud! Dream covers her ears.',
  'Plan C is to tell a joke. Nobody laughs. Dream is still sad.',
  'Plan D is a giant hug! But the hug is too tight! Squish! “Ow!” says Dream.',
  'Now Dream cries even more. Bolt’s lights go dim. “Beep… I made it worse,” says Bolt.',
  '“You tried so hard,” says {name}. “But you didn’t ask Dream. Ask her what she needs.”',
  'So Bolt asks. “Just sit with me,” says Dream. So they all sit with her, and she feels better. Then they fix the kite together.',
  'Now Bolt always asks, “What do you need?” Bolt even asks the cat. The cat says, “Tuna!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} and Grandma build a little robot called Bolt. Bolt has blinky lights and wants to help everyone.',
  'In the garden, Dream the bunny is crying. Her favorite kite is torn. “Beep!” says Bolt. “I will fix sad!”',
  'Bolt tries Plan A: a tickle attack! Ten wiggly arms tickle Dream. But she doesn’t want to be tickled. She just cries harder.',
  'Plan B: a balloon blast! A hundred balloons burst out of Bolt. Pop, pop, pop! It’s much too loud, so Dream covers her ears.',
  'Plan C: the joke machine! “Why did the robot cross the road?” Nobody laughs. Dream is still sad.',
  'Plan D: the MEGA HUG! Bolt squeezes Dream much too tight. Squish! “Ow!” says Dream.',
  'Now Dream is sadder than ever. Bolt’s lights go dim. “Beep… I tried everything, and I made it worse,” says Bolt.',
  '{name} notices Dream keeps looking at her kite. “Bolt, before fixing, try asking what she needs.”',
  'Bolt asks. “I just want someone to sit with me,” says Dream. So they sit. Later, they fix the kite together.',
  'Now Bolt asks everyone, “What do you need?” Bolt even asks the cat. The cat says, “Tuna.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} and Grandma build a little robot out of tins, springs and a teapot lid. They call it Bolt. Bolt has blinky lights, wheels for feet and one big wish: to help everyone.',
  'In the garden, Dream the bunny is crying. Her favorite rainbow kite got caught in a tree and tore. Bolt’s lights flash. “BEEP! Sadness detected! I will fix sad!”',
  'Bolt tries Plan A: the Tickle Attack! Ten wiggly feather arms pop out and tickle Dream all over. But Dream doesn’t giggle. She just curls up and cries harder.',
  'Bolt tries Plan B: the Balloon Blast! A hundred balloons burst out of Bolt’s tummy and fill the garden. Pop, pop, POP! Dream covers her ears. Lumi the fox hides behind a bush.',
  'Bolt tries Plan C: the Joke Machine! “Why did the robot cross the road? Because it was programmed to! HA. HA.” Nobody laughs. A cricket chirps. Dream is still sad.',
  'Bolt tries Plan D: the MEGA HUG! Bolt rolls over and squeezes Dream much too tight. SQUISH! Her ears pop straight up. “Ow, ow, ow!” says Dream. “Too much!”',
  'Now Dream is sadder than ever, and very squished. Bolt’s lights go dim, one by one. “Beep… boop,” Bolt says quietly. “I tried everything. I made it worse.”',
  '{name} notices something. Dream keeps looking at her torn kite. “Bolt,” says {name} gently, “before you fix things, try asking what somebody needs. Every sad is different.”',
  'Bolt rolls over slowly. “Dream… what do you need?” Dream sniffs. “I just want someone to sit with me.” So they all sit with her on the grass. Later, they fix the kite together.',
  'Now Bolt asks everybody, “What do you need?” Grandma needs a cup of tea. Lumi needs a snack. And when Bolt asks the cat, the cat opens one eye and says, “Tuna.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} and Grandma build a little robot out of old tins, springs and a teapot lid. They call it Bolt. Bolt has blinky lights, wheels for feet and one great big wish: to help everyone, all the time.',
  'In the garden, Dream the bunny is crying. Her favorite rainbow kite got caught in the apple tree and tore right down the middle. Bolt’s lights flash red. “BEEP! Sadness detected! I will fix sad!”',
  'Bolt tries Plan A: the Tickle Attack! Ten wiggly feather arms pop out and tickle Dream all over, under her chin and on her paws. But Dream doesn’t giggle. She just curls up and cries even harder.',
  'Bolt tries Plan B: the Balloon Blast! A hundred balloons burst out of Bolt’s tummy and fill the garden. Then they start popping. Pop, pop, POP! Dream covers her ears. Lumi the fox hides behind a bush.',
  'Bolt tries Plan C: the Joke Machine! “Why did the robot cross the road? Because it was programmed to! HA. HA. HA.” Nobody laughs. A cricket chirps once. Dream is still sad.',
  'Bolt tries Plan D: the MEGA HUG! Bolt rolls over at top speed and squeezes Dream much too tight. SQUISH! Her ears pop straight up like two flags. “Ow, ow, ow!” says Dream. “That’s too much!”',
  'Now Dream is sadder than ever, and very squished. Bolt’s lights go dim, one by one. “Beep… boop,” Bolt says, very quietly. “I tried every plan I have. I only made it worse.”',
  '{name} notices something. Dream keeps looking over at her torn kite. “Bolt,” says {name} gently, “before you fix things, try asking what somebody needs. Every sad feeling is different.”',
  'Bolt rolls over slowly and carefully. “Dream… what do you need?” Dream sniffs. “I just want someone to sit with me for a bit.” So they all sit with her on the grass. Later, they fix the kite together.',
  'Now Bolt asks everybody, “What do you need?” Grandma needs a cup of tea. Lumi needs a snack. Dream needs a nap. And when Bolt asks the cat, the cat opens one eye and says, very clearly, “Tuna.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} and Grandma build a little robot out of old tins, springs, bottle caps and a teapot lid for a hat. They call it Bolt. Bolt has blinky lights, squeaky wheels for feet and one great big wish: to help everyone, all the time, as fast as possible.',
  'In the garden, Dream the bunny is crying. Her favorite rainbow kite got caught in the apple tree and tore right down the middle. Bolt’s lights flash bright red. “BEEP! BEEP! Sadness detected! Do not worry! I will fix sad!”',
  'Bolt tries Plan A: the Tickle Attack! Ten wiggly feather arms pop out and tickle Dream all over, under her chin, on her paws and behind her ears. But Dream doesn’t giggle at all. She just curls up into a ball and cries even harder.',
  'Bolt tries Plan B: the Balloon Blast! A hundred balloons burst out of Bolt’s tummy and fill the whole garden. Then they start popping on the rose bushes. Pop, pop, POP! Dream covers her ears. Lumi the fox dives behind a bush.',
  'Bolt tries Plan C: the Joke Machine! “Why did the robot cross the road? Because it was programmed to! HA. HA. HA. That is humor.” Nobody laughs. A cricket chirps, just once. Dream is still sad.',
  'Bolt tries Plan D: the MEGA HUG! Bolt zooms over at top speed and squeezes Dream much, much too tight. SQUISH! Her long ears pop straight up like two flags. “Ow, ow, ow!” says Dream. “Bolt, that’s too much!”',
  'Now Dream is sadder than ever, and very squished. Bolt’s lights go dim, one by one, until only a tiny blue one is left. “Beep… boop,” Bolt says, very quietly. “I tried every single plan I have. I only made it worse.”',
  '{name} notices something. Dream keeps looking over at her torn kite in the tree. “Bolt,” says {name} gently, “before you try to fix things, try asking what somebody needs. Every sad feeling is different, and sometimes it doesn’t need fixing.”',
  'Bolt rolls over slowly and carefully, wheels squeaking softly. “Dream… what do you need?” Dream sniffs. “I just want someone to sit with me for a bit.” So they all sit with her on the grass, quietly. Later, when she’s ready, they fix the kite together.',
  'Now Bolt asks everybody, “What do you need?” Grandma needs a cup of tea. Lumi needs a snack. Dream needs a nap in the sun. And when Bolt asks the cat, the cat opens one golden eye and says, very clearly, “Tuna.”',
];

export default {
  id: 'hug-machine',
  title: 'The Hug Machine',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    '{name} and Grandma build Bolt, a little robot who wants to fix every sad feeling. Tickle attack! Balloon blast! MEGA HUG! But fixing Dream’s sadness is trickier than it looks.',
  lesson:
    'The best way to help someone is to ask what they need, and sometimes just to sit with them.',
  artStyle:
    'Funny, heartfelt picture-book art in bright watercolor and ink with a homemade-tinker feel: a cozy garden workshop, a small robot made of tins, springs, bottle caps and a teapot-lid hat with blinky lights and squeaky wheels, ten wiggly feather arms, a hundred balloons bursting out of its tummy, a joke-machine speaker, a too-tight mega hug with a bunny’s ears popping up like flags, dimming robot lights, a torn rainbow kite in an apple tree, friends sitting quietly on the grass, a cat with one golden eye open. Garden greens, tin silver, balloon brights and kite rainbow. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Silly, kind and clear.',
  scenes: [
    'A cozy garden workshop: the child and Grandma building a little robot from tins and a teapot lid.',
    'Dream the white bunny crying under an apple tree with a torn rainbow kite; Bolt flashing red.',
    'Bolt’s ten feather arms tickling Dream, who curls up crying harder.',
    'A hundred balloons bursting out of Bolt and popping; Lumi the orange fox diving behind a bush.',
    'Bolt’s joke machine; nobody laughing; a single cricket.',
    'Bolt’s too-tight mega hug; Dream’s ears popping straight up.',
    'Bolt with dimming lights, looking sad.',
    'The child kneeling by Bolt, explaining gently.',
    'Everyone sitting quietly with Dream on the grass; later mending the kite together.',
    'Bolt asking a lazy cat what it needs; the cat opening one eye.',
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
      ask: 'What should {name} do about all the balloons: catch some, or open the gate to let them float away?',
      options: [
        {
          icon: '🎈',
          label: 'Catch some',
          line: '{name} catches an armful of balloons. But Bolt is already starting Plan C.',
        },
        {
          icon: '🚪',
          label: 'Open the gate',
          line: '{name} opens the gate, and balloons float off over the rooftops. But Bolt is already starting Plan C.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} do for sad Bolt: pat its teapot hat, or polish its dim lights?',
      options: [
        {
          icon: '🫖',
          label: 'Pat its hat',
          line: '{name} gives Bolt’s teapot hat a gentle pat. One little light blinks on.',
        },
        {
          icon: '✨',
          label: 'Polish its lights',
          line: '{name} polishes Bolt’s lights with a sleeve. One little light blinks on.',
        },
      ],
    },
  ],
} satisfies StarterStory;
