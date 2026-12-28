import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am a coat. Ooh!',
  'Mr Ganderly believes everything.',
  'Hello, {name}!',
  '“Magnificent coat!”',
  'Yawn… HAAA-WOOO!',
  '“A Tickle-Wolf?!”',
  '{name} sees a peek.',
  'Run, Mr Ganderly!',
  'Off I go. Jingle!',
  '“He peeked!” says {name}.',
  'Jingle, jingle!',
  'Too big! Flump!',
  '“Why?” asks {name}.',
  'A real yawn.',
  '“Is that true?”',
  'Tall tales tonight!',
  'One moon button.',
  'Warm. Happy.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m Bellisande. I’m a coat! I’m purple, and I have buttons like little moons. Everybody loves to look at me.',
  'Mr Ganderly wears me. He’s a badger, and he has an inn, where people come to eat and sleep. He believes everything people say!',
  'Tonight, {name} comes to stay at the inn. {name} looks at me. Good! I like it when people look at me.',
  'Then a thin stoat comes in. His coat is full of holes. “What a beautiful coat you have!” he says. I like him!',
  'He sits by the fire, next to Mr Ganderly. Then he opens his mouth, and he yawns. HAAA-WOOO!',
  '“Oh no!” says the stoat. “When I yawn three times, I turn into a Tickle-Wolf! Then I tickle everyone!”',
  'HAAA-WOOO! That’s two yawns! But {name} sees something. When the stoat yawns, he looks to see if we believe him. Hmm.',
  '“Don’t leave me!” says the stoat. He grabs my sleeve. Mr Ganderly is so scared that he slips out of me and runs!',
  'But the stoat doesn’t yawn again. It was a trick to get me! He picks me up, and he runs off into the night.',
  '“It was a trick!” says {name}. “He was looking at us when he yawned. Nobody does that in a real yawn!”',
  'It’s dark outside. But the moon shines on my buttons, and they go jingle, jingle! {name} hears it, and comes after us!',
  'The stoat tries me on. But I’m too big for him! He trips on me. Flump! Now {name} finds us.',
  '“Why did you take the coat?” asks {name}. “I’m cold,” says the stoat. “My coat is full of holes. And nobody ever looks at me.”',
  'Then he yawns again. This is a real yawn! He doesn’t turn into a wolf. He’s just cold and sleepy.',
  '“I’m sorry,” he says. “Is that true?” asks Mr Ganderly. He never asked that before! And yes, it’s true.',
  'Now the stoat lives at the inn. He tells made-up stories by the fire. We all know they’re not true. That’s the fun!',
  'Mr Ganderly fixes the holes in his old coat. And I give it one of my moon buttons. That’s so nice of me!',
  'You don’t have to believe everything people say, {name}. But I’m warm, and I’m happy. That’s true!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am Bellisande, a plum velvet coat with twelve moon-shaped buttons. Everybody looks at me. I count them. Today: forty-one.',
  'I live on Mr Ganderly, the badger who runs the Lantern and Ladle Inn. Someone said his porridge was shy. He sang to it.',
  'Mr Ganderly believes everything. Tonight a guest called {name} arrives, rubs cold hands by the fire, and looks at me. Forty-two!',
  'Then a long, thin stoat slides in, in a grey cloak full of holes. “What a magnificent coat,” he purrs. I like him at once.',
  'He sits by the fire, right next to Mr Ganderly. Then he opens his mouth wide and yawns. HAAA-WOOO!',
  '“Oh dear,” sighs the stoat. “When I yawn three times, I turn into the Great Tickle-Wolf, and I tickle everybody!”',
  'HAAA-WOOO! Yawn number two. My buttons rattle. But {name} spots something: in the middle of the yawn, the stoat peeks.',
  '“Don’t leave me!” cries the stoat, and grabs my sleeve. Mr Ganderly wriggles right out of me and hides in the pantry.',
  'The third yawn never comes. The stoat folds me up, tucks me under his arm, and tiptoes out into the night.',
  '“He peeked!” {name} tells the pantry door. “Nobody peeks in a real yawn.” Mr Ganderly peeps out, wearing a colander.',
  'Out on the moon road, I jingle my buttons at the moon. It’s showing off, I admit. But {name} follows the jingle!',
  'In a hollow log, the stoat is trying me on. I am far too big. My sleeves drag. He trips. Flump!',
  '{name} asks, “Why did you take the coat?” The stoat’s nose droops. “My cloak is all holes. Nobody ever looks at me.”',
  'Then he yawns a real, tired yawn. No Tickle-Wolf comes. Only a sleepy, shivery stoat. Even I feel sorry for him.',
  '“I’m sorry,” says the stoat. Mr Ganderly squints. “Is that true?” It is the first time he has ever asked. It is true.',
  'Now the stoat tells stories by the fire every night. The sign says: Tall Tales Nightly. Please Do Not Believe Them.',
  'Mr Ganderly mends the grey cloak. And I give it one of my moon buttons. Me! Generous! Who knew?',
  'Not every nice word is true, {name}, and not every tale. I’ve stopped counting who looks at me. I’m busy keeping a badger warm.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am Bellisande, a plum velvet coat with twelve brass buttons shaped like little moons. Everybody looks at me. I know, because I count them. Today, forty-one people looked.',
  'I live on Mr Ganderly, the round, floury badger who runs the Lantern and Ladle Inn. He believes everything. A guest said his porridge was shy, so he sang it a lullaby.',
  'Tonight the inn is cosy and the moon is huge. A new guest called {name} arrives, rubs cold hands by the fire, and looks right at me. Forty-two! Lovely.',
  'Then the door creaks, and a long, thin stoat slides in, wearing a grey cloak with more holes than cloak. “What a magnificent coat,” he purrs. I like him at once. Mistake.',
  'The stoat sits by the fire, very close to Mr Ganderly. He warms his paws. Then he stretches his jaws wide and lets out an enormous yawn. HAAA-WOOO!',
  '“Why do you yawn like that?” asks Mr Ganderly. “Alas,” sighs the stoat. “After three yawns, I turn into the Great Tickle-Wolf, and I tickle everybody until they fall over!”',
  'HAAA-WOOO! Yawn number two. Mr Ganderly trembles, and all my buttons rattle. But {name} spots something odd. Right in the middle of the yawn, the stoat opened one eye and peeked.',
  '“Don’t leave me alone!” wails the stoat, and he grabs my sleeve with both paws. Mr Ganderly wriggles right out of me, pop, and dives into the pantry with the pickles.',
  'And the third yawn? It never comes. The stoat folds me neatly, tucks me under his arm and tiptoes out into the night. I shout, “Help!” But coats can only jingle.',
  '“He peeked!” {name} tells the pantry door. “Nobody peeks in the middle of a real yawn.” Slowly, Mr Ganderly peeps out. He is wearing a colander, just in case.',
  'Out on the moon road, under the big silver moon, I jingle my buttons. Partly it’s showing off. I can’t help it. But {name} and Mr Ganderly hear me, and follow the jingle!',
  'In a hollow log by the road, the stoat is trying me on. I am far too big for him. My sleeves drag along the ground. He takes one step and trips. Flump!',
  '{name} kneels by the log and asks, “Why did you take the coat?” The stoat’s whiskers droop. “My cloak is all holes,” he mumbles. “And nobody ever looks at me.”',
  'Then he yawns again. A real yawn this time, small and tired. No Tickle-Wolf appears. Just one sleepy, shivery stoat in a much too big coat. Even I feel sorry for him.',
  '“I’m sorry,” says the stoat. Mr Ganderly squints. “Is that true?” he asks. It is the very first time he has ever asked that. The stoat nods. It is true.',
  'Now the stoat tells stories by the fire every evening, and the guests love them. There is a new sign by the door: Tall Tales Nightly. Please Do Not Believe Them.',
  'Mr Ganderly mends the holes in the grey cloak. And then I do something surprising. I give the cloak one of my moon buttons. Me! Generous! Who knew I could be?',
  'So here is what I learned, {name}. Not every nice word is true, and not every tale is either. I don’t count who looks at me any more. I’m too busy keeping a badger warm.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am Bellisande, a plum velvet coat with gold braid and twelve brass buttons shaped like little moons. Everybody looks at me. I know, because I count them. Today, forty-one people looked. Not bad at all.',
  'I live on Mr Ganderly, the round, floury badger who runs the Lantern and Ladle Inn on the moon road. He believes everything. A guest once said his porridge was shy, so he sang it a lullaby.',
  'Tonight the inn is cosy, the soup is bubbling and the moon is enormous in the window. A new guest called {name} arrives, rubs cold hands by the fire, and looks right at me. Forty-two! Lovely.',
  'Then the door creaks, and a long, thin stoat slides in, wearing a grey cloak with more holes than cloak. He bows. “What a magnificent coat,” he purrs. I like him at once. That was my first mistake.',
  'The stoat sits by the fire, very close to Mr Ganderly. He warms his paws and admires my buttons. Then he stretches his jaws wide, wider, widest, and lets out an enormous yawn. HAAA-WOOO!',
  '“Goodness, why do you yawn like that?” asks Mr Ganderly. “Alas,” sighs the stoat. “After three yawns, I turn into the Great Tickle-Wolf of the Moon Marsh, and I tickle everybody until they fall over!”',
  'HAAA-WOOO! Yawn number two. Mr Ganderly trembles, and all twelve of my buttons rattle. But {name} spots something odd. Right in the middle of that yawn, the stoat opened one eye and peeked around the room.',
  '“Don’t leave me alone!” wails the stoat, and he grabs my sleeve with both paws. Mr Ganderly squeaks, wriggles right out of me, pop, and dives into the pantry with the pickles and the onions.',
  'And the third yawn? It never comes. The stoat folds me neatly, tucks me under his arm and tiptoes out into the night. I shout, “Help! Thief! Coat-napper!” But coats can only jingle, so nobody understands.',
  '“He peeked!” {name} tells the pantry door. “Nobody peeks in the middle of a real yawn. It was a trick.” Slowly, the door opens. Mr Ganderly peeps out. He is wearing a colander, just in case.',
  'Out on the moon road, under the big silver moon, I jingle my buttons as loudly as I can. Partly it’s showing off to the moon. I can’t help it. But {name} and Mr Ganderly hear me, and follow the jingle!',
  'In a hollow log by the road, the stoat is trying me on. I am far, far too big for him. My sleeves drag along the ground like two sad tails. He takes one proud step and trips. Flump!',
  '{name} kneels down by the log and asks, “Why did you take the coat?” The stoat’s whiskers droop. “My cloak is all holes,” he mumbles. “I’m always cold. And nobody ever looks at me. Not once.”',
  'Then he yawns again. A real yawn this time, small and tired and squeaky. No Tickle-Wolf appears. Of course not. Just one sleepy, shivery stoat in a much too big coat. Even I feel sorry for him.',
  '“I’m sorry,” says the stoat, and hands me back. Mr Ganderly squints at him. “Is that true?” he asks. It is the very first time he has ever asked anybody that. The stoat nods. It is true.',
  'Now the stoat tells stories by the inn’s fire every evening, about sea dragons and singing turnips, and the guests adore them. There is a new sign by the door: Tall Tales Nightly. Please Do Not Believe Them.',
  'Mr Ganderly mends all the holes in the grey cloak. And then I do something very surprising. I give the cloak one of my own moon buttons. Me! Generous! Who knew I could be?',
  'So here is what I learned, {name}. Not every nice word is true, and not every tale is either, so ask first. I don’t count who looks at me any more. I’m far too busy keeping a badger warm.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'I am Bellisande, a plum velvet coat with gold braid on the cuffs and twelve brass buttons shaped like little moons. Everybody looks at me. I know, because I count them. Today, forty-one people looked. Not bad at all.',
  'I live on Mr Ganderly, the round, floury badger who runs the Lantern and Ladle Inn on the moon road. He believes absolutely everything. A guest once told him his porridge was shy, so he sang it a lullaby until it was cold.',
  'Tonight the inn is cosy, the soup is bubbling and the moon fills the whole window. A new guest called {name} arrives, rubs cold hands by the fire, and looks right at me. Forty-two! Lovely. I sparkle my buttons.',
  'Then the door creaks, and a long, thin stoat slides in, wearing a grey cloak with more holes than cloak. He bows very low. “What a magnificent coat,” he purrs. I like him at once. That, I am sorry to say, was my first mistake.',
  'The stoat sits by the fire, very close to Mr Ganderly. He warms his paws and admires my buttons, one by one. Then he stretches his jaws wide, wider, widest, and lets out an enormous, wobbly yawn. HAAA-WOOO!',
  '“Goodness, why do you yawn like that?” asks Mr Ganderly. “Alas,” sighs the stoat, dabbing his eye. “After three yawns, I turn into the Great Tickle-Wolf of the Moon Marsh, and I tickle everybody until they fall over!”',
  'HAAA-WOOO! Yawn number two. Mr Ganderly trembles, and all twelve of my buttons rattle. But {name} spots something odd. Right in the middle of that big yawn, the stoat opened one eye and peeked around the room to see who was watching.',
  '“Don’t leave me alone!” wails the stoat, and he grabs my sleeve with both paws. Mr Ganderly squeaks, wriggles right out of me, pop, and dives into the pantry with the pickles, the onions and a very surprised loaf.',
  'And the third yawn? It never comes. The stoat folds me neatly, tucks me under his arm and tiptoes out into the night. I shout, “Help! Thief! Coat-napper!” But coats can only jingle, so nobody understands a single word.',
  '“He peeked!” {name} tells the pantry door. “Nobody peeks in the middle of a real yawn. It was a trick to get the coat.” Slowly, the door opens. Mr Ganderly peeps out. He is wearing a colander on his head, just in case.',
  'Out on the moon road, under the big silver moon, I jingle my buttons as loudly as I can. Partly, I admit, it’s showing off to the moon. I simply can’t help it. But {name} and Mr Ganderly hear me, and follow the jingle!',
  'In a hollow log by the road, the stoat is trying me on. I am far, far too big for him. My sleeves drag along the ground like two sad tails, and my collar covers his ears. He takes one proud step and trips. Flump!',
  '{name} kneels down by the log and asks, gently, “Why did you take the coat?” The stoat’s whiskers droop. “My cloak is all holes,” he mumbles. “I’m always cold. And nobody ever looks at me. Not once. Not ever.”',
  'Then he yawns again. A real yawn this time, small and tired and a little bit squeaky. No Tickle-Wolf appears. Of course not. Just one sleepy, shivery stoat in a much too big coat. Even I, Bellisande, feel sorry for him.',
  '“I’m sorry,” says the stoat, and hands me back. Mr Ganderly squints at him for a long moment. “Is that true?” he asks. It is the very first time he has ever asked anybody that question. The stoat nods. It is true.',
  'Now the stoat tells stories by the inn’s fire every evening, about sea dragons, singing turnips and a mountain made of jelly, and the guests adore them. There is a new sign by the door: Tall Tales Nightly. Please Do Not Believe Them.',
  'Mr Ganderly mends every hole in the grey cloak with tiny, careful stitches. And then I do something very surprising indeed. I give the cloak one of my very own moon buttons. Me! Generous! Who knew I could be?',
  'So here is what I learned, {name}. Not every nice word is true, and not every tale is either, so it’s smart to ask. I don’t count who looks at me any more. I’m far too busy keeping one floury badger warm.',
];

export default {
  id: 'i-am-bellisande-the-velvet-coat-and-i-believed-him',
  title: 'I Am Bellisande the Velvet Coat, and I Believed Him (HAAA-WOOO!)',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'wry-first-person',
  touches: ['objects-with-feelings', 'grumpy-heart'],
  source: { tale: 'The Thief and the Innkeeper', origin: 'Aesop’s Fables (Townsend no. 193)' },
  blurb:
    'A very vain velvet coat tells how a yawning stoat claimed he would turn into the Great Tickle-Wolf, and how {name} spotted the peek that gave the whole trick away.',
  lesson:
    'Don’t believe every story you hear, especially from someone who wants something from you.',
  artStyle:
    'Warm, cosy linocut-and-gouache picture-book art with chunky carved outlines, soft printed textures and a glowing lamplit palette of plum, honey gold, ember orange, oatmeal and midnight blue, with an enormous pale moon always in a window or over the road. The Lantern and Ladle Inn is a crooked timber inn with a ladle-shaped sign, a big hearth, a bubbling soup pot and a pantry door. Bellisande the coat is a long plum velvet frock coat with gold braid on the cuffs and twelve brass buttons shaped like little crescent moons; when she speaks, her buttons glint and her collar perks up like eyebrows. Mr Ganderly is a round, soft badger with a dusting of flour on his nose and a striped apron under the coat; when scared he wears a tin colander on his head. The stoat is long and very thin, with a pointy face, a sly half-smile and a grey cloak covered in holes; after the ending his cloak is neatly patched and fastened with one brass moon button. Visual gags: a tiny tally of admirers chalked by the hearth, the stoat peeking with one eye mid-yawn, sleeves dragging like tails.',
  scenes: [
    'Close-up of the plum velvet coat with twelve moon buttons, collar perked like eyebrows, a chalk tally of admirers on the wall.',
    'Mr Ganderly the floury badger, wearing the coat, singing earnestly to a bowl of porridge while a guest smirks.',
    'The child arriving at the lamplit inn, rubbing cold hands by the fire and looking at the coat; the tally gets one more mark.',
    'A long, thin stoat in a holey grey cloak bowing low to the coat in the doorway, moonlight behind him.',
    'The stoat by the hearth beside Mr Ganderly, jaws stretched in a giant HAAA-WOOO yawn; soup steam curling.',
    'The stoat telling his tale with dramatic paws; a thought bubble of a silly, fluffy Tickle-Wolf tickling a crowd; Mr Ganderly’s eyes huge.',
    'Second yawn: the stoat with one eye cracked open, peeking; the child pointing; the coat’s buttons rattling.',
    'The stoat clutching a sleeve while Mr Ganderly wriggles out of the coat and dives into a pantry full of pickles and onions.',
    'The stoat tiptoeing out into the night with the folded coat under his arm; little jingle marks around the buttons.',
    'The child talking to the pantry door; Mr Ganderly peeping out wearing a colander on his head.',
    'The moon road at night: the child holding a lantern and Mr Ganderly in his colander, following jingle sounds through the dark.',
    'Inside a hollow log, the tiny stoat lost inside the huge coat, sleeves dragging, tripping flat on his face.',
    'The child kneeling by the log; the stoat with drooping whiskers, holding up his holey grey cloak.',
    'The stoat giving a small, real, tired yawn; no wolf anywhere; the coat’s collar softening with sympathy.',
    'Mr Ganderly squinting thoughtfully at the stoat, colander tipped back; the stoat handing back the coat.',
    'The inn by firelight: the stoat telling a tale to delighted guests, with a sign by the door about tall tales.',
    'Mr Ganderly stitching the grey cloak while the coat proudly offers one brass moon button.',
    'Mr Ganderly warm in the coat by the fire, the stoat in his mended cloak, the child smiling; the admirers tally wiped clean.',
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
      ask: 'What should {name} say to the thin stoat: “Hello!” or “Who are you?”',
      options: [
        { icon: '👋', label: 'Hello!', line: '“Hello!” says {name}. The stoat only smiles.' },
        {
          icon: '🤔',
          label: 'Who are you?',
          line: '“Who are you?” asks {name}. The stoat only smiles.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} find the coat in the dark: carry a lantern, or listen very hard?',
      options: [
        { icon: '🏮', label: 'Carry a lantern', line: '{name} lifts a lantern high.' },
        { icon: '👂', label: 'Listen hard', line: '{name} cups both ears and listens.' },
      ],
    },
  ],
} satisfies StarterStory;
