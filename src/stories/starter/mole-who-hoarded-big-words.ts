import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'This is Ignatius. Hmph.',
  'Ignatius loves big words.',
  'Jars! Jars! Jars!',
  'Never keep words too long!',
  'Dusty jars. Uh-oh.',
  '“Is it cheese?”',
  'Ignatius is sad.',
  '{name} sees a tiny jar.',
  'MINUSCULE! Pop!',
  '“A gargantuan crumb!”',
  'Big words everywhere!',
  'Empty jars. Happy mole.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Ignatius. He’s a mole. He lives under the ground. He likes everything to be just so.',
  'Ignatius loves big, long words. The bigger, the better! He doesn’t like small words. Hmph!',
  'He keeps his big words in jars! There’s one word in every jar. There’s MAGNIFICENT. There’s GARGANTUAN. There’s SCRUMPTIOUS.',
  'But there’s a rule about words. You have to use them! If nobody uses a word, everyone forgets what it means.',
  'Ignatius never opens his jars. “My words are too special,” he says. So the words get dusty.',
  'His friends don’t know the words. Tamsin the vole thinks GARGANTUAN is a kind of cheese! “Hmph!” says Ignatius.',
  'Ignatius is lonely. But he can’t tell anyone. All his best words are shut up in jars!',
  'Then {name} sees the tiniest jar of all. Its lid is loose!',
  'Pop! Out comes the word MINUSCULE. “It means very, very tiny,” says Ignatius. “Like that ant!” says {name}. That’s right!',
  'They open the jars one by one. Ignatius tells what each word means. MAGNIFICENT means great. GARGANTUAN means very, very big!',
  'Soon all the animals use the big words. “This seed is SCRUMPTIOUS!” says Tamsin. That means it’s very yummy!',
  'Now the jars are empty, and Ignatius has lots of friends to talk to. He’s FLABBERGASTED! That means very, very surprised.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is everything you need to know about Ignatius the mole. He lives under Buttercup Meadow. He is very, very fussy.',
  'Ignatius loves three things: long tunnels, tidy shelves and BIG words. The bigger, the better. Small words? Hmph.',
  'He keeps his words in jars with neat labels: MAGNIFICENT. GARGANTUAN. SCRUMPTIOUS. KERFUFFLE. He dusts them every morning.',
  'Now, here is the most important rule. A big word must NEVER stay in a jar too long. If nobody uses it, nobody remembers what it means.',
  'So of course, Ignatius never opens his jars. “Too precious,” he says. The lids stay tight. The words go quiet.',
  'Agnes the rabbit thinks the jars are full of jam. Tamsin the vole thinks GARGANTUAN is a kind of cheese. “Hmph!” says Ignatius.',
  'Nobody understands his jars. Ignatius feels very lonely, but he can’t say so. All his best words are stuck in jars.',
  'Then {name} spots the tiniest jar on the shelf. It’s so small that Ignatius could never screw its lid on tight. Something is peeking out.',
  'Pop! Out comes MINUSCULE. “What does it mean?” asks {name}. “Very, very tiny,” says Ignatius. “Like that ant!” says {name}.',
  'One jar at a time, they let the words out and explain them. GARGANTUAN means enormous. SCRUMPTIOUS means very, very delicious.',
  'Soon the whole meadow is using big words for tiny things. “What a gargantuan crumb!” says Agnes. “A scrumptious seed!” says Tamsin.',
  'The jars are empty, and the words are everywhere. And Ignatius? Ignatius is not lonely. He is FLABBERGASTED, which means very, very surprised.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is everything you need to know about Ignatius the mole. He lives under Buttercup Meadow. He has velvet fur, tiny eyes and paws like two pink shovels. He is very, very fussy.',
  'Ignatius loves three things: long tunnels, tidy shelves and BIG words. The bigger, the better. Small words like “nice” and “big”? Ignatius sniffs at them. Hmph.',
  'He keeps his words in jars with neat labels: MAGNIFICENT. GARGANTUAN. SCRUMPTIOUS. KERFUFFLE. Rows and rows of them. He dusts every jar each morning with a feather.',
  'Now, here is the most important rule about big words. A big word must NEVER stay in a jar too long. If nobody uses it, soon nobody remembers what it means.',
  'So of course, Ignatius never opens his jars. “Far too precious,” he says, and screws the lids on tighter. The words go quiet. The labels start to fade.',
  'Agnes the rabbit thinks the jars are full of jam. Tamsin the vole thinks GARGANTUAN is a kind of cheese, and asks for a slice. “Hmph!” says Ignatius, very loudly.',
  'Nobody understands his jars. Ignatius feels lonely, right down to his shovel paws. But he can’t find the words to say so. All his best words are stuck in jars.',
  'Then {name} spots the tiniest jar on the shelf. It’s so small that Ignatius could never screw its little lid on tight. Something is peeking out from under it.',
  'Pop! Out comes MINUSCULE. “What does it mean?” asks {name}. “Very, very tiny,” says Ignatius. {name} points at an ant carrying a crumb. “Like that ant!”',
  'One jar at a time, {name} and Ignatius let the words out and explain each one. GARGANTUAN means enormous. SCRUMPTIOUS means very delicious. KERFUFFLE means a big fuss.',
  'Soon the whole meadow is using big words for tiny things. “What a gargantuan crumb!” says Agnes. “A scrumptious seed!” says Tamsin. A beetle drops a pea. “KERFUFFLE!”',
  'The jars are empty, and the words are everywhere. And Ignatius? He is not lonely one bit. He is FLABBERGASTED, which means very, very surprised. He keeps that one out, too.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is everything you need to know about Ignatius the mole. He lives under Buttercup Meadow. He has velvet fur, tiny eyes and paws like two pink shovels. He is very, very fussy about everything.',
  'Ignatius loves three things: long tunnels, tidy shelves and BIG words. The bigger, the better. Small words like “nice” and “big” and “good”? Ignatius sniffs at them. Hmph. Far too ordinary.',
  'He keeps his words in jars with neat labels: MAGNIFICENT. GARGANTUAN. SCRUMPTIOUS. KERFUFFLE. Rows and rows of them, all the way down the tunnel. He dusts every jar each morning with a feather.',
  'Now, here is the most important rule about big words. A big word must NEVER stay in a jar too long. If nobody uses it, it gets dusty, and soon nobody remembers what it means.',
  'So of course, Ignatius never opens his jars. “Far too precious,” he says, and screws the lids on tighter. The words go quiet. The labels start to fade. Dust settles on the shelves.',
  'Agnes the rabbit thinks the jars are full of jam. Tamsin the vole thinks GARGANTUAN is a kind of cheese, and politely asks for a slice. “Hmph!” says Ignatius, so loudly his whiskers shake.',
  'Nobody understands his jars. Ignatius feels lonely, right down to his shovel paws. But he can’t find the words to say so. All his best words are stuck in jars, and the little ones he sniffed at are gone.',
  'Then {name} spots the tiniest jar at the end of the shelf. It’s so small that Ignatius’s big paws could never screw its little lid on tight. Something is peeking out from under it.',
  'Pop! Out comes MINUSCULE. “What does it mean?” asks {name}. “Very, very tiny,” says Ignatius, a little shyly. {name} points at an ant carrying a crumb. “Like that ant!” The word sparkles in the air.',
  'One jar at a time, {name} and Ignatius let the words out and explain each one. GARGANTUAN means enormous. SCRUMPTIOUS means very delicious. KERFUFFLE means a big fuss about something.',
  'Soon the whole meadow is using big words for tiny things. “What a gargantuan crumb!” says Agnes. “A scrumptious seed!” says Tamsin. A beetle drops one pea. “What a KERFUFFLE!” shouts everyone.',
  'The jars are empty, and the words are everywhere. And Ignatius? He is not lonely one bit. He is FLABBERGASTED, which means very, very surprised. And Agnes still calls every pebble gargantuan.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Here is everything you need to know about Ignatius the mole. He lives under Buttercup Meadow. He has velvet fur, tiny eyes and paws like two pink shovels. His fur lies flat both ways, so he can go backward in a tunnel as easily as forward. He is very, very fussy.',
  'Ignatius loves three things: long tunnels, tidy shelves and BIG words. The bigger, the better. Small words like “nice” and “big” and “good”? Ignatius sniffs at them. Hmph. Far too ordinary for a mole of his quality.',
  'He keeps his words in jars with neat labels: MAGNIFICENT. GARGANTUAN. SCRUMPTIOUS. KERFUFFLE. Rows and rows of them, all the way down the tunnel and around the corner. He dusts every jar each morning with a pigeon feather.',
  'Now, here is the most important rule about big words, and you must remember it. A big word must NEVER stay in a jar too long. If nobody uses it, it gets dusty, and soon nobody remembers what it means.',
  'So of course, Ignatius never opens his jars. “Far too precious,” he says, and screws the lids on tighter, and tighter, and tighter. The words go quiet. The labels start to fade. Dust settles on the shelves like grey snow.',
  'Agnes the rabbit thinks the jars are full of jam. Tamsin the vole thinks GARGANTUAN is a kind of cheese, and very politely asks for a slice with crackers. “Hmph!” says Ignatius, so loudly his whiskers shake.',
  'Nobody understands his jars. Ignatius feels lonely, right down to the tips of his shovel paws. But he can’t find the words to say so. All his best words are stuck in jars, and the little ones he sniffed at have wandered off.',
  'Then {name} spots the tiniest jar at the very end of the shelf. It’s so small that Ignatius’s big shovel paws could never screw its little lid on tight. Something is peeking out from under it, like a mouse from a hole.',
  'Pop! Out comes MINUSCULE. “What does it mean?” asks {name}. “Very, very tiny,” says Ignatius, a little shyly. {name} points at an ant carrying a crumb twice its size. “Like that ant!” The word sparkles in the air, happy to be used.',
  'One jar at a time, {name} and Ignatius let the words out and explain each one. GARGANTUAN means enormous. SCRUMPTIOUS means extremely delicious. KERFUFFLE means a big fuss about something. MAGNIFICENT means splendid and grand.',
  'Soon the whole meadow is using big words for tiny things. “What a gargantuan crumb!” says Agnes. “A scrumptious seed!” says Tamsin. A beetle drops one single pea, and everyone shouts, “What a KERFUFFLE!”',
  'The jars are empty, and the words are everywhere, a little bit wrong and very much loved. And Ignatius? He is not lonely one bit. He is FLABBERGASTED, which means very, very surprised. And Agnes still calls every pebble gargantuan.',
];

export default {
  id: 'mole-who-hoarded-big-words',
  title: 'The Mole Who Hoarded Big Words',
  mood: 'daytime',
  genre: 'learn',
  voice: 'silly-rules',
  touches: ['ask-why', 'collect-them'],
  blurb:
    'Fussy Ignatius the mole keeps big words in jars and never lets them out. {name} helps him open them one by one, until the whole meadow is using them for tiny things.',
  lesson: 'Words are for sharing, and big words are fun to learn.',
  artStyle:
    'Warm, detailed underground picture-book art in pen-and-ink with soft colored-pencil and watercolor washes, cross-section style: Buttercup Meadow on top, full of buttercups and clover, and Ignatius’s tidy tunnel home below, with root ceilings, a little reading lamp and long shelves of glass jars, each with a neat handwritten label and a glowing word curled inside like a firefly. Ignatius is a plump velvety grey-black mole with tiny eyes, a pointy pink nose, big pink shovel paws and a feather duster. Agnes is a tall brown rabbit with one floppy ear; Tamsin is a tiny round vole in a knitted scarf. Freed words float in curly bright letters. Earthy browns, buttercup yellow and jar-glass blues; cozy, clever and funny.',
  scenes: [
    'A cross-section of Buttercup Meadow with Ignatius’s tunnel below.',
    'Ignatius sniffing at small words, nose in the air.',
    'Long shelves of labeled word jars; Ignatius dusting with a feather.',
    'One jar with a dusty, fading label.',
    'Ignatius screwing a lid on tighter; dust settling.',
    'Agnes reaching for “jam”; Tamsin asking for a slice of GARGANTUAN.',
    'Ignatius alone among his jars, lonely.',
    '{name} spotting the tiniest jar with a loose lid.',
    'MINUSCULE popping out; an ant carrying a crumb.',
    '{name} and Ignatius opening jars; bright words floating up.',
    'The meadow shouting “KERFUFFLE!” at a beetle with one pea.',
    'Empty jars, words everywhere, Ignatius flabbergasted; Agnes holding a pebble.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'Which jar label should {name} read out loud first?',
      options: [
        {
          icon: '🍰',
          label: 'SCRUMPTIOUS',
          line: '{name} reads the label out loud: SCRUMPTIOUS. What a word!',
        },
        {
          icon: '🐘',
          label: 'GARGANTUAN',
          line: '{name} reads the label out loud: GARGANTUAN. What a word!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Which tiny thing should {name} call MAGNIFICENT?',
      options: [
        {
          icon: '💧',
          label: 'A dewdrop',
          line: '{name} points at a dewdrop on a leaf. “Magnificent!”',
        },
        {
          icon: '🌼',
          label: 'A daisy',
          line: '{name} points at a little daisy. “Magnificent!”',
        },
      ],
    },
  ],
} satisfies StarterStory;
