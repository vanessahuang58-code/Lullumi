import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! Safe nest!',
  'Say “clever”!',
  'Bell. Fence. Sign.',
  'Say “No cats!”',
  'Don’t look behind!',
  'Shh! Zero cats.',
  'Fine. I’ll look.',
  'SPLOOSH! Floating!',
  'Blow, {name}! Blow!',
  'Bump. Sand. Soggy.',
  'New list: everywhere!',
  'A riverbank tunnel!',
  'Look up! Oh. Leaf.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hello, {name}! I’m Bettany. I’m a bird, and I make the safest nests in the world!',
  'Cats live on the land, and cats like to eat birds. So I made my nest out here, on a rock in the sea!',
  'Look at all my plans! I have a bell for cats. I have a fence for foxes. They all face the land.',
  'You can help me, {name}. Look at the land. Do you see any cats? Say, “No cats!” Good!',
  'Why do you keep looking behind me? It’s just the sea. The sea is my friend!',
  'Shh! I’m still counting cats. Zero cats! Hmm. Why is that crab waving at me?',
  'FINE. I’ll look behind me. But if nothing is there, you have to say I’m right!',
  'SPLOOSH! It’s a big wave! It picks up my nest, with me in it! Now I’m floating away!',
  'Help me, {name}! Blow on the page! You can push me back to the beach. Blow!',
  'Bump! I’m back on the sand. I watched the land all day. But the trouble came from the sea!',
  'Don’t laugh! Okay, you can laugh a little. I have a new rule. LOOK ALL AROUND!',
  '{name} asks where birds like me should live. Oh! In a hole by the river! It’s high up, and it’s dry. I forgot!',
  'Now look left. Look right. Look behind you. Plop! A leaf falls on my head. Okay. Look up too!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Oh! Hello, {name}. I’m Bettany Splashcroft, kingfisher. I build the safest nests in the world. Please wipe your feet.',
  'Land is full of trouble. Cats! Foxes! Badgers with big feet! They all like birds for dinner. So I build out here on a sea rock. Say “clever.”',
  'My plans are on these shells. A cat bell. A fox fence. A sign: NO BIG FEET. All facing the land.',
  'You’re my lookout. Look at the land. Any cats? Say “No cats.” Any foxes? Say “No foxes.” Good.',
  'Why do you keep looking behind me? That’s just the sea. The sea is my friend. Stop it.',
  'Shh! I’m counting cats. Zero cats. Excellent. Why is that crab waving his claws? Is he on your side?',
  'FINE. I will turn around. But if there’s nothing there, you say, “Bettany, you were right.” Deal?',
  'SPLOOSH! A big wave scoops up my nest, my shells, and me. I’m floating out to sea!',
  'Don’t just sit there with your mouth open! Blow, {name}! Blow me back to the beach! Harder!',
  'Bump. Sand. Soggy. I watched the land all day. And the trouble came from the sea.',
  'Don’t laugh. Okay, laugh a little. My new shell says: LOOK ALL THE WAYS. Even behind.',
  '{name} asks where kingfishers nest. Oh! In a tunnel in a riverbank, high and dry! I forgot.',
  'Now, lookout. Look left. Look right. Look behind. A leaf lands on my head. Fine. Add “up.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Oh! Hello, {name}. I’m Bettany Splashcroft, kingfisher, and I build the safest nests in the whole world. Please wipe your feet on the edge of the page. Thank you.',
  'Land is full of trouble. Cats! Foxes! Badgers with big clumpy feet! So I’m building my nest out here on Limpet Point, a rock in the sea. Clever, right? Say “clever.”',
  'I’ve written my plans on mussel shells. Shell one: a cat bell. Shell two: a driftwood fox fence. Shell three: a sign that says NO BIG FEET. All facing the land.',
  'Now you can be my lookout. Look at the land. Any cats? Say “No cats.” Any foxes? Say “No foxes.” Any big feet? Good. You’re very good at this.',
  'Why do you keep looking behind me? There’s nothing behind me. That’s just the sea. The sea is my friend. It brings me fish. Stop looking over there, please.',
  'Shh! I’m busy counting cats. Zero cats. Excellent. And why is that crab waving both claws at me? Is he on your side now? Have you two been talking?',
  'FINE. I will turn around and look. But if there’s nothing there, you have to say, “Bettany, you were right about everything.” Deal? Right. Here I go.',
  'SPLOOSH! A big wave rolls over Limpet Point and scoops up my nest, my shells, and me. Now I’m floating out to sea in a very small, very wobbly nest-boat!',
  'Don’t just sit there with your mouth open! Do something! Blow, {name}! Blow me back to the beach! Big breath! Harder! The crab is blowing too!',
  'Bump. Sand. Soggy. I watched the land all day, every cat and every fox and every big foot. And the trouble came from the sea. The one place I didn’t look.',
  'Don’t laugh. Okay, you can laugh a little. I’m writing a brand-new shell. It says: LOOK ALL THE WAYS. And underneath, very small: Even behind you, Bettany.',
  '{name} asks where kingfishers usually build nests. Oh! In a tunnel in a riverbank, high and dry! My granny told me that. I wasn’t listening. I was making a list.',
  'So now I have a riverbank tunnel. Look left. Look right. Look behind. A leaf flutters down and lands right on my head. Hmm. Fine. Add “up” to the list.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Oh! Hello, {name}. I’m Bettany Splashcroft, kingfisher, and I build the safest nests in the whole wide world. Please wipe your feet on the edge of the page before you come in. Thank you.',
  'Land is full of trouble. Cats! Foxes! Badgers with big clumpy feet! So I’m building my nest out here on Limpet Point, a rock in the sea. Clever, right? Go on, say “clever.” Louder.',
  'I’ve written my plans on mussel shells. Shell one: a cat bell. Shell two: a driftwood fox fence. Shell three: a sign that says NO BIG FEET. All facing the land. Brilliant.',
  'Now you can be my lookout. Look at the land. Any cats? Say “No cats.” Any foxes? Say “No foxes.” Any big feet at all? Good. You’re very good at this, {name}.',
  'Why do you keep looking behind me? There’s nothing behind me. That’s just the sea. The sea is my friend. It brings me fish every day. Stop looking over there, please. It’s rude.',
  'Shh! I’m busy counting cats. Zero cats. Excellent. And why is that crab waving both his claws at me? Is he on your side now? Have you two been talking about me?',
  'FINE. I will turn around and look. But if there’s nothing there, you have to say, “Bettany, you were right about absolutely everything.” Deal? Shake on it. Right. Here I go.',
  'SPLOOSH! A big wave rolls right over Limpet Point and scoops up my nest, my shells, and me. Now I’m floating out to sea in a very small, very wobbly nest-boat!',
  'Don’t just sit there with your mouth open! Do something! Blow, {name}! Blow me back to the beach! Take a big breath! Harder! Look, the crab is blowing bubbles too!',
  'Bump. Sand. Soggy. I watched the land all day long, every cat and every fox and every big foot. And the trouble came from the sea, the one place I didn’t look.',
  'Don’t laugh. Okay, you can laugh a little bit. I’m writing a brand-new shell. It says: LOOK ALL THE WAYS. And underneath, in very small letters: Even behind you, Bettany.',
  '{name} asks where kingfishers usually build their nests. Oh! In a tunnel in a sandy riverbank, high and dry! My granny told me that once. I wasn’t listening. I was making a list.',
  'So now I have a cosy riverbank tunnel. Ready, lookout? Look left. Look right. Look behind. Then a leaf flutters down and lands right on my head. Hmm. Fine. Add “up” to the list.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Oh! Hello, {name}. I’m Bettany Splashcroft, kingfisher, and I build the safest nests in the whole wide world. Please wipe your feet on the edge of the page before you come in. Thank you. Mind the shells.',
  'Land is full of trouble. Cats! Foxes! Badgers with big clumpy feet! So I’m building my nest out here on Limpet Point, a rock in the middle of the sea. Clever, right? Go on, say “clever.” Louder. Thank you.',
  'I’ve scratched my plans on mussel shells. Shell one: a jingly cat bell. Shell two: a driftwood fox fence. Shell three: a sign that says NO BIG FEET. Everything faces the land. Honestly, I’ve thought of everything.',
  'Now you can be my lookout. Look at the land. Any cats? Say “No cats.” Any foxes? Say “No foxes.” Any big feet at all? Good. You’re very good at this, {name}. Better than the last lookout. He was a snail.',
  'Why do you keep looking behind me? There’s nothing behind me. That’s just the sea. The sea is my friend. It brings me fish every single day. Stop looking over there, please. It’s rude, and it makes me twitchy.',
  'Shh! I’m busy counting cats. Zero cats. Excellent. And why is that crab waving both his claws at me like a windmill? Is he on your side now? Have you two been talking about me behind my back?',
  'FINE. I will turn around and look. But if there’s nothing there, you have to say, “Bettany, you were right about absolutely everything, forever.” Deal? Shake on it. Right. Here I go. Turning around now.',
  'SPLOOSH! A big green wave rolls right over Limpet Point and scoops up my nest, my shells, my sign and me. Now I’m floating out to sea in a very small, very wobbly nest-boat. This was not on any shell!',
  'Don’t just sit there with your mouth open! Do something! Blow, {name}! Blow me back to the beach! Take your biggest breath! Harder! Look, even the crab is blowing bubbles. Everyone is helping except the sea.',
  'Bump. Sand. Soggy. I watched the land all day long, every cat and every fox and every big clumpy foot. And the trouble came from the sea, the one place I never looked, because I was so sure it was my friend.',
  'Don’t laugh. Okay, you can laugh a little bit. I’m scratching a brand-new shell. It says: LOOK ALL THE WAYS. And underneath, in very small letters, so only you can see: Even behind you, Bettany. Especially behind.',
  '{name} asks where kingfishers usually build their nests. Oh! In a tunnel dug into a sandy riverbank, high and dry above the water! My granny told me that once. I wasn’t listening. I was busy making a list.',
  'So now I have a cosy riverbank tunnel, with the crab on sea watch. Ready, lookout? Look left. Look right. Look behind. Then a leaf flutters down and lands right on my head. Hmm. Fine. Add “up” to the list.',
];

export default {
  id: 'bettany-splashcroft-has-thought-of-everything',
  title: 'Bettany Splashcroft Has Thought of Everything',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'grumpy-heart', 'ask-why'],
  source: { tale: 'The Halcyon', origin: 'Aesopic tradition' },
  blurb:
    'Bettany the kingfisher has a cat bell, a fox fence and a NO BIG FEET sign, all pointing at the land. She would like {name} to stop looking at the sea behind her, please. It is very rude. And it is getting closer.',
  lesson: 'Keep a lookout all around: trouble can come from the side you never thought to watch.',
  artStyle:
    'Bright risograph-style prints with grainy overlapping inks and bold flat shapes, like a cheeky seaside poster. Palette: kingfisher turquoise, sunset orange, sand beige, sea green and inky navy, with white foam. Bettany Splashcroft is a small, round kingfisher with a brilliant turquoise back, an orange tummy, a long black dagger-straight beak that she points like a teacher’s stick, and a sharp pebble tucked under one wing for scratching lists onto mussel shells. She looks straight out at the reader on every page. A small red crab with very expressive claws lives at the foot of Limpet Point. Behind Bettany, in every picture, the sea quietly rises a little higher, wave by wave, while all her defenses face the other way.',
  scenes: [
    'Bettany leaning out of the page toward the reader, pointing her beak at a little doormat drawn at the page’s edge.',
    'A rocky shore of land behind, full of tiny cartoon cats, foxes and big badger feet; Bettany proudly perched on a lone sea rock.',
    'Three mussel shells with scratched plans; a cat bell, a driftwood fence and a NO BIG FEET sign all facing the land, while the sea behind is bare.',
    'Bettany holding up her beak like a pointer at the empty land; the tide behind her a little higher.',
    'Bettany glaring at the reader; behind her a wave curling up, taller than she is.',
    'Bettany counting on her feathers with eyes shut; the red crab waving both claws frantically; water lapping onto the rock.',
    'Bettany holding out a wing for a deal, mid-turn, the big wave towering right behind her.',
    'SPLOOSH: the nest floating off like a small round boat with Bettany in it, shells and sign bobbing around her.',
    'The child’s puffed cheeks blowing across the page; the crab blowing bubbles; the nest-boat heading back to shore.',
    'Bettany sitting in her soggy nest on the sand, feathers dripping, looking very small.',
    'Bettany scratching a new shell that reads LOOK ALL THE WAYS, with tiny writing underneath.',
    'A sandy riverbank with a round tunnel entrance; Bettany remembering, with her granny in a thought bubble.',
    'Bettany at her riverbank tunnel, looking left, right and behind, as a leaf lands on her head; the crab on sea watch.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'How should {name} warn Bettany about the sea: shout “WAVE!” or point behind her?',
      options: [
        {
          icon: '📣',
          label: 'Shout “WAVE!”',
          line: '“WAVE!” shouts {name}. Bettany doesn’t turn round.',
        },
        {
          icon: '👉',
          label: 'Point behind her',
          line: '{name} points and points. Bettany doesn’t turn round.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} bring the nest-boat back: blow even harder, or call the crab to push?',
      options: [
        {
          icon: '🌬️',
          label: 'Blow even harder',
          line: '{name} blows the biggest blow ever.',
        },
        {
          icon: '🦀',
          label: 'Call the crab',
          line: '{name} calls the crab, who pushes hard.',
        },
      ],
    },
  ],
} satisfies StarterStory;
