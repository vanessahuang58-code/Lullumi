import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'This is Ignatius. Hmph.',
  'Ignatius loves big words.',
  'Dig, dig, dig!',
  'Jars! Jars! Jars!',
  'Never keep words too long!',
  'Dusty jars. Uh-oh.',
  '“Is it cheese?”',
  'Ignatius is sad.',
  '{name} sits with him.',
  '{name} sees a tiny jar.',
  'MINUSCULE! Pop!',
  '“A gargantuan crumb!”',
  'FAMISHED! Rumble, rumble!',
  'Under the ground! SUBTERRANEAN!',
  'GLIMMER! Soft, tiny light.',
  'Big words everywhere!',
  'HUG! A good small word.',
  'Empty jars. Happy mole.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Ignatius. He’s a mole. He lives under the ground. He likes everything to be just so.',
  'Ignatius loves big, long words. The bigger, the better! He doesn’t like small words. Hmph!',
  'Ignatius digs long tunnels in the ground. His big paws work like shovels. Scoop, scoop! At the end of his longest tunnel, there’s a secret room.',
  'He keeps his big words in jars! There’s one word in every jar. There’s MAGNIFICENT. There’s GARGANTUAN. There’s SCRUMPTIOUS.',
  'But there’s a rule about words. You have to use them! If nobody uses a word, everyone forgets what it means.',
  'Ignatius never opens his jars. “My words are too special,” he says. So the words get dusty.',
  'His friends don’t know the words. Tamsin the vole thinks GARGANTUAN is a kind of cheese! “Hmph!” says Ignatius.',
  'Ignatius is lonely. But he can’t tell anyone. All his best words are shut up in jars!',
  '{name} crawls down the tunnel and sits next to Ignatius. “Are you okay?” asks {name}. Ignatius doesn’t know what to say. He just looks at his jars.',
  'Then {name} sees the tiniest jar of all. Its lid is loose!',
  'Pop! Out comes the word MINUSCULE. “It means very, very tiny,” says Ignatius. “Like that ant!” says {name}. That’s right!',
  'They open the jars one by one. Ignatius tells what each word means. MAGNIFICENT means great. GARGANTUAN means very, very big!',
  'The next jar says FAMISHED. “It means very, very hungry,” says Ignatius. Rumble, rumble! goes Tamsin’s tummy. “I’m famished!” she says.',
  'Here comes a very long word! SUBTERRANEAN. It means under the ground. “My house is under the ground!” says Ignatius. So he has a subterranean house!',
  'The next word is a pretty one. GLIMMER! It means to shine with a soft little light. {name} finds a wet spider web in the sun. It glimmers!',
  'Soon all the animals use the big words. “This seed is SCRUMPTIOUS!” says Tamsin. That means it’s very yummy!',
  'Then some small words come down the tunnel. HUG. HAPPY. FRIEND. Ignatius doesn’t say “Hmph!” now. “Small words are good too,” he says. And he gets a hug.',
  'Now the jars are empty, and Ignatius has lots of friends to talk to. He’s FLABBERGASTED! That means very, very surprised.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is everything you need to know about Ignatius the mole. He lives under Buttercup Meadow. He is very, very fussy.',
  'Ignatius loves three things: long tunnels, tidy shelves and BIG words. The bigger, the better. Small words? Hmph.',
  'Ignatius digs his tunnels with his wide front paws. Scoop, push, scoop! In soft soil, a mole can dig a tunnel longer than a car in one hour. And his longest tunnel leads to a secret room.',
  'He keeps his words in jars with neat labels: MAGNIFICENT. GARGANTUAN. SCRUMPTIOUS. KERFUFFLE. He dusts them every morning.',
  'Now, here is the most important rule. A big word must NEVER stay in a jar too long. If nobody uses it, nobody remembers what it means.',
  'So of course, Ignatius never opens his jars. “Too precious,” he says. The lids stay tight. The words go quiet.',
  'Agnes the rabbit thinks the jars are full of jam. Tamsin the vole thinks GARGANTUAN is a kind of cheese. “Hmph!” says Ignatius.',
  'Nobody understands his jars. Ignatius feels very lonely, but he can’t say so. All his best words are stuck in jars.',
  '{name} crawls down the tunnel and sits beside Ignatius. “You look sad,” says {name}. “What’s wrong?” Ignatius opens his mouth, but no words come out. He just points at his jars.',
  'Then {name} spots the tiniest jar on the shelf. It’s so small that Ignatius could never screw its lid on tight. Something is peeking out.',
  'Pop! Out comes MINUSCULE. “What does it mean?” asks {name}. “Very, very tiny,” says Ignatius. “Like that ant!” says {name}.',
  'One jar at a time, they let the words out and explain them. GARGANTUAN means enormous. SCRUMPTIOUS means very, very delicious.',
  'The next jar says FAMISHED. “That means very, very hungry,” says Ignatius. Just then, Tamsin’s tummy goes rumble, rumble. “That’s me!” she says. “I’m famished!”',
  'Then a very long word squeezes out: SUBTERRANEAN. Say it slowly with {name}: sub-ter-RAY-nee-an! It means under the ground. “Like my house!” says Ignatius.',
  'The next word floats out softly: GLIMMER. It means to shine with a small, soft light. {name} looks for something that glimmers, and finds a wet spider web in the morning sun.',
  'Soon the whole meadow is using big words for tiny things. “What a gargantuan crumb!” says Agnes. “A scrumptious seed!” says Tamsin.',
  'Then some small words come down the tunnel: HUG. HAPPY. FRIEND. This time, Ignatius doesn’t say “Hmph!” He tries one. “Friend,” he says to {name}. It fits just right.',
  'The jars are empty, and the words are everywhere. And Ignatius? Ignatius is not lonely. He is FLABBERGASTED, which means very, very surprised.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is everything you need to know about Ignatius the mole. He lives under Buttercup Meadow. He has velvet fur, tiny eyes and paws like two pink shovels. He is very, very fussy.',
  'Ignatius loves three things: long tunnels, tidy shelves and BIG words. The bigger, the better. Small words like “nice” and “big”? Ignatius sniffs at them. Hmph.',
  'A mole’s front paws are wide and strong, just right for digging. Scoop, push, scoop! In soft soil, a mole can dig a tunnel longer than a car in just one hour. Ignatius keeps all his tunnels neat. And the longest one leads to a secret room.',
  'He keeps his words in jars with neat labels: MAGNIFICENT. GARGANTUAN. SCRUMPTIOUS. KERFUFFLE. Rows and rows of them. He dusts every jar each morning with a feather.',
  'Now, here is the most important rule about big words. A big word must NEVER stay in a jar too long. If nobody uses it, soon nobody remembers what it means.',
  'So of course, Ignatius never opens his jars. “Far too precious,” he says, and screws the lids on tighter. The words go quiet. The labels start to fade.',
  'Agnes the rabbit thinks the jars are full of jam. Tamsin the vole thinks GARGANTUAN is a kind of cheese, and asks for a slice. “Hmph!” says Ignatius, very loudly.',
  'Nobody understands his jars. Ignatius feels lonely, right down to his shovel paws. But he can’t find the words to say so. All his best words are stuck in jars.',
  '{name} crawls all the way down the tunnel and sits beside Ignatius. “You look sad,” says {name}. “What’s wrong?” Ignatius opens his mouth. No words come out. He just waves a paw at his jars.',
  'Then {name} spots the tiniest jar on the shelf. It’s so small that Ignatius could never screw its little lid on tight. Something is peeking out from under it.',
  'Pop! Out comes MINUSCULE. “What does it mean?” asks {name}. “Very, very tiny,” says Ignatius. {name} points at an ant carrying a crumb. “Like that ant!”',
  'One jar at a time, {name} and Ignatius let the words out and explain each one. GARGANTUAN means enormous. SCRUMPTIOUS means very delicious. KERFUFFLE means a big fuss.',
  'The next jar says FAMISHED. “That means very, very hungry,” says Ignatius. “So hungry you can’t think about anything else.” Just then, a tummy goes rumble, rumble. Everyone looks at Tamsin. “I’m famished!” she says.',
  'Then a very long word squeezes out of a very long jar: SUBTERRANEAN. Say it slowly with {name}: sub-ter-RAY-nee-an! It means under the ground. “And so am I!” says Ignatius.',
  'The next word floats out so softly that everyone whispers: GLIMMER. It means to shine with a small, soft, wobbly light. “What glimmers?” asks Ignatius. {name} finds a spider web hung with drops of dew, and tells him all about it.',
  'Soon the whole meadow is using big words for tiny things. “What a gargantuan crumb!” says Agnes. “A scrumptious seed!” says Tamsin. A beetle drops a pea. “KERFUFFLE!”',
  'Then some small words come creeping back down the tunnel: HUG. HAPPY. FRIEND. This time, Ignatius doesn’t sniff at them. “Friend,” he says to {name}. It’s exactly the right one.',
  'The jars are empty, and the words are everywhere. And Ignatius? He is not lonely one bit. He is FLABBERGASTED, which means very, very surprised. He keeps that one out, too.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is everything you need to know about Ignatius the mole. He lives under Buttercup Meadow. He has velvet fur, tiny eyes and paws like two pink shovels. He is very, very fussy about everything.',
  'Ignatius loves three things: long tunnels, tidy shelves and BIG words. The bigger, the better. Small words like “nice” and “big” and “good”? Ignatius sniffs at them. Hmph. Far too ordinary.',
  'A mole’s front paws are wide and strong, just right for digging. Scoop, push, scoop! In soft soil, a mole can dig a tunnel longer than a car in just one hour. He can hardly see, so he feels his way with his very clever nose. Ignatius keeps all his tunnels neat. And the longest one leads to a secret room.',
  'He keeps his words in jars with neat labels: MAGNIFICENT. GARGANTUAN. SCRUMPTIOUS. KERFUFFLE. Rows and rows of them, all the way down the tunnel. He dusts every jar each morning with a feather.',
  'Now, here is the most important rule about big words. A big word must NEVER stay in a jar too long. If nobody uses it, it gets dusty, and soon nobody remembers what it means.',
  'So of course, Ignatius never opens his jars. “Far too precious,” he says, and screws the lids on tighter. The words go quiet. The labels start to fade. Dust settles on the shelves.',
  'Agnes the rabbit thinks the jars are full of jam. Tamsin the vole thinks GARGANTUAN is a kind of cheese, and politely asks for a slice. “Hmph!” says Ignatius, so loudly his whiskers shake.',
  'Nobody understands his jars. Ignatius feels lonely, right down to his shovel paws. But he can’t find the words to say so. All his best words are stuck in jars, and the little ones he sniffed at are gone.',
  '{name} crawls all the way down the tunnel and sits beside Ignatius. “You look sad,” says {name}. “What’s wrong?” Ignatius opens his mouth. No words come out. He opens it again. Still nothing. So he just waves a paw at his jars.',
  'Then {name} spots the tiniest jar at the end of the shelf. It’s so small that Ignatius’s big paws could never screw its little lid on tight. Something is peeking out from under it.',
  'Pop! Out comes MINUSCULE. “What does it mean?” asks {name}. “Very, very tiny,” says Ignatius, a little shyly. {name} points at an ant carrying a crumb. “Like that ant!” The word sparkles in the air.',
  'One jar at a time, {name} and Ignatius let the words out and explain each one. GARGANTUAN means enormous. SCRUMPTIOUS means very delicious. KERFUFFLE means a big fuss about something.',
  'The next jar says FAMISHED. “That means very, very hungry,” says Ignatius. “So hungry you can’t think about anything else.” Just then, a tummy goes rumble, rumble. Everyone looks at Tamsin. “I’m famished!” she says. “I’ve been famished all my life, and I never knew the word for it!”',
  'Then a very long word squeezes out of a very long jar: SUBTERRANEAN. Say it slowly with {name}: sub-ter-RAY-nee-an! It means under the ground. Worms are subterranean. So are carrots, until somebody pulls them up. “And so am I!” says Ignatius.',
  'The next word floats out so softly that everyone whispers: GLIMMER. It means to shine with a small, soft, wobbly light. “What glimmers?” asks Ignatius, who doesn’t see very well. {name} finds a spider web hung with drops of dew, and tells him all about it.',
  'Soon the whole meadow is using big words for tiny things. “What a gargantuan crumb!” says Agnes. “A scrumptious seed!” says Tamsin. A beetle drops one pea. “What a KERFUFFLE!” shouts everyone.',
  'Then some small words come creeping back down the tunnel: HUG. HAPPY. FRIEND. This time, Ignatius doesn’t sniff at them. He holds the last one in his paws for a while. “Friend,” he says to {name}. It’s a short word, and exactly the right one.',
  'The jars are empty, and the words are everywhere. And Ignatius? He is not lonely one bit. He is FLABBERGASTED, which means very, very surprised. And Agnes still calls every pebble gargantuan.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Here is everything you need to know about Ignatius the mole. He lives under Buttercup Meadow. He has velvet fur, tiny eyes and paws like two pink shovels. His fur lies flat both ways, so he can go backward in a tunnel as easily as forward. He is very, very fussy.',
  'Ignatius loves three things: long tunnels, tidy shelves and BIG words. The bigger, the better. Small words like “nice” and “big” and “good”? Ignatius sniffs at them. Hmph. Far too ordinary for a mole of his quality.',
  'A mole’s front paws are wide and strong, just right for digging. Scoop, push, scoop! In soft soil, a mole can dig a tunnel longer than a car in just one hour. He can hardly see, so he feels his way with his very clever nose. Ignatius keeps all his tunnels neat. And the longest one leads to a secret room, with a sign on the door that says WIPE YOUR PAWS.',
  'He keeps his words in jars with neat labels: MAGNIFICENT. GARGANTUAN. SCRUMPTIOUS. KERFUFFLE. Rows and rows of them, all the way down the tunnel and around the corner. He dusts every jar each morning with a pigeon feather.',
  'Now, here is the most important rule about big words, and you must remember it. A big word must NEVER stay in a jar too long. If nobody uses it, it gets dusty, and soon nobody remembers what it means.',
  'So of course, Ignatius never opens his jars. “Far too precious,” he says, and screws the lids on tighter, and tighter, and tighter. The words go quiet. The labels start to fade. Dust settles on the shelves like grey snow.',
  'Agnes the rabbit thinks the jars are full of jam. Tamsin the vole thinks GARGANTUAN is a kind of cheese, and very politely asks for a slice with crackers. “Hmph!” says Ignatius, so loudly his whiskers shake.',
  'Nobody understands his jars. Ignatius feels lonely, right down to the tips of his shovel paws. But he can’t find the words to say so. All his best words are stuck in jars, and the little ones he sniffed at have wandered off.',
  '{name} crawls all the way down the tunnel and sits beside Ignatius. “You look sad,” says {name}. “What’s wrong?” Ignatius opens his mouth. No words come out. He opens it again. Still nothing. So he just waves a paw at his jars. {name} doesn’t mind. Sometimes sitting beside somebody says enough.',
  'Then {name} spots the tiniest jar at the very end of the shelf. It’s so small that Ignatius’s big shovel paws could never screw its little lid on tight. Something is peeking out from under it, like a mouse from a hole.',
  'Pop! Out comes MINUSCULE. “What does it mean?” asks {name}. “Very, very tiny,” says Ignatius, a little shyly. {name} points at an ant carrying a crumb twice its size. “Like that ant!” The word sparkles in the air, happy to be used.',
  'One jar at a time, {name} and Ignatius let the words out and explain each one. GARGANTUAN means enormous. SCRUMPTIOUS means extremely delicious. KERFUFFLE means a big fuss about something. MAGNIFICENT means splendid and grand.',
  'The next jar says FAMISHED. “That means very, very hungry,” says Ignatius. “So hungry you can’t think about anything else.” Just then, a tummy goes rumble, rumble. Everyone looks at Tamsin. “I’m famished!” she says. “I’ve been famished all my life, and I never knew the word for it!” Agnes finds her a radish.',
  'Then a very long word squeezes out of a very long jar: SUBTERRANEAN. Say it slowly with {name}: sub-ter-RAY-nee-an! It means under the ground. Worms are subterranean. So are carrots, until somebody pulls them up. “And so am I!” says Ignatius, who has never felt so grand in his life.',
  'The next word floats out so softly that everyone whispers: GLIMMER. It means to shine with a small, soft, wobbly light. “What glimmers?” asks Ignatius, who doesn’t see very well. {name} finds a spider web hung with drops of dew, and tells him all about it, drop by drop, until he can almost see it himself.',
  'Soon the whole meadow is using big words for tiny things. “What a gargantuan crumb!” says Agnes. “A scrumptious seed!” says Tamsin. A beetle drops one single pea, and everyone shouts, “What a KERFUFFLE!”',
  'Then some small words come creeping back down the tunnel: HUG. HAPPY. FRIEND. This time, Ignatius doesn’t sniff at them. He holds the last one in his paws for a while. “Friend,” he says to {name}. It’s a short word, and exactly the right one. The best word isn’t always the longest. It’s the one that says what you mean.',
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
    'Ignatius digging a long tunnel with his wide pink paws, soil flying behind him.',
    'Long shelves of labeled word jars; Ignatius dusting with a feather.',
    'One jar with a dusty, fading label.',
    'Ignatius screwing a lid on tighter; dust settling.',
    'Agnes reaching for “jam”; Tamsin asking for a slice of GARGANTUAN.',
    'Ignatius alone among his jars, lonely.',
    '{name} sitting down beside Ignatius in the lamplit jar room.',
    '{name} spotting the tiniest jar with a loose lid.',
    'MINUSCULE popping out; an ant carrying a crumb.',
    '{name} and Ignatius opening jars; bright words floating up.',
    'Tamsin the vole holding her round rumbling tummy as FAMISHED floats out of its jar.',
    'Ignatius proudly pointing up at the soil ceiling with roots poking through, SUBTERRANEAN floating by.',
    'A dewy spider web shining at the tunnel mouth in the morning sun; GLIMMER floating beside it.',
    'The meadow shouting “KERFUFFLE!” at a beetle with one pea.',
    'Little words like HUG and FRIEND drifting back down the tunnel to Ignatius; Agnes, Tamsin and {name} close by.',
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
      afterPage: 4,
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
      afterPage: 11,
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
