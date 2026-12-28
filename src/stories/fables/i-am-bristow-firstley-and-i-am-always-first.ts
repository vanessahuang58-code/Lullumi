import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am FIRST, {name}!',
  'Hot, hot, hot.',
  'First! Oh. A paw.',
  'A lion. Ahem.',
  'I was first!',
  'Nudge. Nudge.',
  'Snort! Growl!',
  'First! First! Ahem!',
  'Look up, {name}?',
  'Buzzards! Long straws!',
  'Slurp. Slurp. Slurp.',
  'Share, says {name}.',
  'Oh. Hm.',
  'Together. Ahh.',
  'You too, buzzards.',
  'Shared. Nice.',
  'Goodnight, says Lion.',
  'First asleep. Zzz.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m Bristow. I’m a pig with tusks. I’m always first at everything! Hi, {name}!',
  'It’s so hot today. Everyone needs a drink. But there’s only one little pool of water left.',
  'I run there as fast as I can. “FIRST!” But a big paw gets there at the same time.',
  'It’s Casimir the lion. “Ahem,” he says. “Before I drink, I’ll say a few words.” Oh no!',
  '“I was first!” I say. “Lions are always first,” he says. “Pigs are MORE first!” I say.',
  'I push him with my nose. He pushes me with his nose. Now we’re nose to nose!',
  'Snort! Growl! Huff! We’re so busy fighting that nobody gets a drink.',
  'He talks and talks. So I tell him all the things I was ever first at. We just won’t stop!',
  '{name} pulls on my ear. “Bristow,” whispers {name}, “look up in that tree.”',
  'There are two big birds up there. They have long straws, and they’re drinking our water!',
  'Slurp, slurp. The water gets lower and lower. We were too busy to see it!',
  '“If you keep fighting, they’ll drink it all,” says {name}. “Then nobody will get any.”',
  'I look at the lion. The lion looks at me. There’s just a little bit left. “Oh,” we say.',
  '“You go first,” I say. That’s hard for me! “Let’s go together,” he says. So we all drink. Ahh.',
  'The birds feel bad. “Sorry,” they say. So we let them have one sip each.',
  'The night is nice and cool. I write in my book, “I shared. It was better than being first.”',
  'Now Casimir can say his few words. But he’s so sleepy that he only says one. “Goodnight.”',
  'We all lie down by the water. And I’m the first one to fall asleep! Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am Bristow Firstley, the boar. I am first at everything. First awake, first in the mud. Hello, {name}!',
  'Today is the hottest day ever on Thornback Hill. Only one little spring has any water left.',
  'At sunset I race to the spring. “FIRST!” I shout. But a big, dusty paw lands at the very same moment.',
  'It is Casimir Duskmane, the lion, with burrs in his mane. “Ahem,” he says. “Before I drink, a little speech.”',
  '“I was first,” I say. “Lions are always first,” he says. “Boars are MORE first,” I say. That is a real rule.',
  'I nudge him with my snout. He nudges me with his nose. We are nose to nose, and nobody drinks.',
  'I snort. He growls. I stamp. He swishes. It is very loud, and very hot, and very silly.',
  'He makes his speech longer. I list everything I was ever first at. Neither of us will stop.',
  '{name} tugs my ear, gently. “Bristow,” {name} whispers. “Look up in that tree.”',
  'Two buzzards sit on a branch, with very long, bendy straws. The straws go right down into our spring.',
  'Slurp, slurp, slurp. While we argue, our spring gets smaller, and smaller, and smaller.',
  '{name} says, “If you two keep fighting, they will drink it all. Then nobody gets any.”',
  'Casimir looks at me. I look at Casimir. The spring is now the size of a saucer. “Oh,” we say.',
  '“You go first,” I say. It is the hardest thing I have ever said. “Together,” he says. So we drink side by side.',
  'The buzzards look at their feet. “Sorry,” they mumble. We let them have one polite sip each.',
  'The night grows cool. The spring fills up again, slowly. In my notebook I write: “Shared. Better than first.”',
  'Casimir yawns a giant yawn. At last he gives his speech. It is one word long. “Goodnight.”',
  'We lie down by the spring, under the stars. And I am the very first one asleep. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am Bristow Firstley, the boar, with a ginger stripe of bristles down my back. I am first at everything. First awake. First in the mud. Hello, {name}!',
  'Today is the hottest day ever on Thornback Hill. The grass is crispy. The moon comes up orange. Only one little spring, Sipwell Spring, has any water left.',
  'At sunset I race to the spring, as fast as my trotters will go. “FIRST!” I shout. But a big, dusty paw lands in the mud at the very same moment.',
  'It is Casimir Duskmane, the lion, with burrs and twigs stuck in his mane. “Ahem,” he says, clearing his throat. “Before I drink, I shall make a little speech.”',
  '“I was first,” I say. “Lions are always first,” he says. “Boars are MORE first,” I say. That is a real rule. It is written in my notebook, so there.',
  'I nudge him with my snout. He nudges me with his big nose. Soon we are nose to nose over the water, and nobody is drinking anything at all.',
  'I snort. He growls. I stamp. He swishes his tail. It is very loud, and very hot, and, if I am honest, very silly. But I am not being honest yet.',
  'He makes his speech longer, just to annoy me. “Friends! Thirst! History!” I read out my whole list of firsts, just to annoy him. Neither of us stops.',
  '{name} tugs my ear, very gently. “Bristow,” {name} whispers, pointing. “Casimir. Stop for one second and look up in that tree.” We stop. We look.',
  'Two buzzards sit on a branch, with very long, bendy straws. Their names are Sip and Sup Longstraw. Their straws go all the way down into our spring. Slurp.',
  'Slurp, slurp, slurp. While we argue, our spring gets smaller, and smaller, and smaller. The buzzards’ tummies get rounder, and rounder. Sip winks at Sup.',
  '{name} says, “If you two keep fighting about who goes first, they will drink it all. Then nobody gets any water. Not the lion, and not the boar.”',
  'Casimir looks at me. I look at Casimir. The spring is now the size of a saucer. “Oh,” we say, together. It is the first thing we have agreed on.',
  '“You go first,” I say. It is the hardest thing I have ever said. “No,” says Casimir, “together.” So we drink side by side, with {name} in the middle.',
  'The buzzards look at their feet. “Sorry,” they mumble. “We were thirsty too.” So we let them have one polite sip each. That is plenty.',
  'The night grows cool, and the spring fills up again, slowly, from deep down. In my notebook I write: “First time I shared. Better than first.”',
  'Casimir yawns a giant, rumbly yawn. At last he gives his speech. Everyone listens. It is only one word long. “Goodnight.” It is a very good speech.',
  'We lie down by the spring, under the orange moon and all the stars. And guess who is the very first one asleep? Me. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am Bristow Firstley, the boar, with a ginger stripe of bristles down my back. I am first at everything. First awake. First in the mud. First at the acorns. I keep a list. Hello, {name}!',
  'Today is the hottest day ever on Thornback Hill. The grass is crispy. Even the shadows are panting. The moon comes up orange. Only one little spring, Sipwell Spring, has any water left.',
  'At sunset I race to the spring, as fast as my trotters will go, to be first, of course. “FIRST!” I shout. But a big, dusty paw lands in the mud at the very same moment.',
  'It is Casimir Duskmane, the lion, with burrs and twigs stuck all over his mane. “Ahem,” he says, clearing his throat. “Before I drink, I shall make a little speech. A grand one.”',
  '“I was first,” I say. “Lions are always first,” he says. “Boars are MORE first,” I say. That is a real rule. It is written in my notebook, in my best writing, so there.',
  'I nudge him with my snout. He nudges me with his big nose. Soon we are nose to nose over the cool, shiny water, and nobody is drinking anything at all. Not one drop.',
  'I snort. He growls. I stamp. He swishes his tail. It is very loud, and very hot, and, if I am honest, very silly. But I am not being honest yet. I am being first.',
  'He makes his speech longer, just to annoy me. “Friends! Thirst! History! Manes!” I read out my whole list of firsts, just to annoy him. Page one. Page two. Neither of us stops.',
  '{name} tugs my ear, very gently. “Bristow,” {name} whispers, pointing up. “Casimir. Stop for one second and look up in that tree.” We stop. We look. Then we look again.',
  'Two buzzards sit on a branch, with very long, bendy, stripy straws. Their names are Sip and Sup Longstraw. Their straws go all the way down into our spring. Slurp.',
  'Slurp, slurp, slurp. While we argue, our spring gets smaller, and smaller, and smaller. The buzzards’ tummies get rounder, and rounder, and rounder. Sip winks at Sup. Sup winks back.',
  '{name} says, “If you two keep fighting about who goes first, they will drink it all. Then nobody gets any water. Not the lion, and not the boar. Just the buzzards.”',
  'Casimir looks at me. I look at Casimir. The spring is now the size of a saucer. “Oh,” we say, together. It is the very first thing we have ever agreed on. I write that down.',
  '“You go first,” I say. It is the hardest thing I have ever said. My bristles go flat. “No,” says Casimir kindly, “together.” So we drink side by side, with {name} in the middle.',
  'The buzzards look down at their feet. “Sorry,” they mumble. “We were thirsty too.” So we let them have one polite sip each, with their stripy straws. That is plenty for a buzzard.',
  'The night grows cool, and the spring fills up again, slowly, from deep down under the hill. In my notebook, under all the firsts, I write: “First time I shared. Better than first.”',
  'Casimir yawns a giant, rumbly yawn. At last he gives his speech. Everyone listens, even the buzzards. It is only one word long. “Goodnight.” It is a very good speech. The best.',
  'We lie down by the spring, under the orange moon and all the quiet stars. And guess who is the very first one asleep? Me, of course. Some things never change. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'I am Bristow Firstley, the boar, with a ginger stripe of bristles down my back and a notebook tucked behind my ear. I am first at everything. First awake. First in the mud. First at the acorns. I keep a list. Hello, {name}!',
  'Today is the hottest day ever on Thornback Hill. The grass is crispy, the stones are toasty, and even the shadows are panting. The moon comes up orange. Only one little spring, Sipwell Spring, has any water left.',
  'At sunset I race to the spring, as fast as my trotters will go, to be first, obviously. Being first is my whole thing. “FIRST!” I shout. But a big, dusty paw lands in the mud at the very same moment.',
  'It is Casimir Duskmane, the lion, with burrs and twigs stuck all over his enormous mane. “Ahem,” he says, clearing his throat for a long time. “Before I drink, I shall make a little speech. A grand one, with pauses.”',
  '“I was first,” I say. “Lions are always first,” he says. “Boars are MORE first,” I say. That is a real rule. It is written in my notebook, in my very best writing, underlined twice, so there.',
  'I nudge him with my snout. He nudges me with his big velvety nose. Soon we are nose to nose over the cool, shiny water, glaring, and nobody is drinking anything at all. Not one single drop.',
  'I snort. He growls. I stamp. He swishes his tail and knocks over a beetle. It is very loud, and very hot, and, if I am honest, very silly. But I am not being honest yet. I am being first.',
  'He makes his speech longer, just to annoy me. “Friends! Thirst! History! Manes through the ages!” I read out my whole list of firsts, just to annoy him. Page one. Page two. Page nine. Neither of us stops.',
  '{name} tugs my ear, very gently. “Bristow,” {name} whispers, pointing up. “Casimir. Please stop for one second and look up in that tree.” We stop. We look. Then we look again, more carefully.',
  'Two buzzards sit on a branch, with very long, bendy, stripy straws. Their names are Sip and Sup Longstraw, and they are very patient birds. Their straws go all the way down into our spring. Slurp.',
  'Slurp, slurp, slurp. While we argue, our spring gets smaller, and smaller, and smaller. The buzzards’ tummies get rounder, and rounder, and rounder. Sip winks at Sup. Sup winks back. They are clearly enjoying the show.',
  '{name} says, “If you two keep fighting about who goes first, they will drink it all while you are busy. Then nobody gets any water. Not the lion, and not the boar. Just the buzzards.”',
  'Casimir looks at me. I look at Casimir. The spring is now the size of a saucer. “Oh,” we say, together. It is the very first thing we have ever agreed on. I write that down, because it feels important.',
  '“You go first,” I say. It is the hardest thing I have ever said. My bristles go completely flat. “No,” says Casimir kindly, “together.” So we drink side by side, slurp for slurp, with {name} in the middle.',
  'The buzzards look down at their feet. “Sorry,” they mumble. “We were thirsty too, and you two were taking forever.” So we let them have one polite sip each, with their stripy straws. That is plenty for a buzzard.',
  'The night grows cool and soft, and the spring fills up again, slowly, from deep down under the hill. In my notebook, under all the firsts, I write in small, careful letters: “First time I shared. Better than first.”',
  'Casimir yawns a giant, rumbly yawn that ruffles every burr in his mane. At last he gives his speech. Everyone listens, even the buzzards. It is only one word long. “Goodnight.” It is a very good speech.',
  'We lie down by the spring, under the orange moon and all the quiet, blinking stars. The water hums softly. And guess who is the very first one asleep? Me, of course. Some things never change. Goodnight, {name}.',
];

export default {
  id: 'i-am-bristow-firstley-and-i-am-always-first',
  title: 'I Am Bristow Firstley, and I Am Always First (Ahem)',
  mood: 'bedtime',
  genre: 'fablesTogether',
  voice: 'wry-first-person',
  touches: ['grumpy-heart', 'opposite-pals'],
  source: { tale: 'The Lion and the Boar', origin: "Aesop's Fables (Townsend no. 106)" },
  blurb:
    'Bristow the boar must be first at everything, and Casimir the lion must make a speech before he drinks. On the hottest night ever, they argue nose to nose over the last little spring, while two buzzards with very long straws quietly slurp it dry. Luckily {name} looks up.',
  lesson: 'It is better to share and be friends than to fight and both end up with nothing.',
  artStyle:
    'Soft chalk pastel on warm brown paper, dusty and glowing, getting darker, cooler and calmer toward the end: a rocky hilltop called Thornback Hill with crispy yellow grass, one thorny tree and a small round spring ringed with smooth stones, under a huge orange moon that rises higher as the book goes on, with more and more stars appearing. Palette of toasted ochre, sunset coral, dusky plum, then deep blue and silver. Bristow Firstley is a stocky little grey-brown boar with small curved tusks, a stripe of spiky ginger bristles down his back that stands up when he is cross and lies flat when he softens, and a tiny notebook tucked behind one ear. Casimir Duskmane is a big golden lion with a huge, untidy mane full of burrs and twigs, who clears his throat with one paw raised like a speaker. Sip and Sup Longstraw are two lanky, sleepy-eyed buzzards on a branch with very long red-and-white stripy bendy straws curling all the way down to the spring.',
  scenes: [
    'Bristow the boar showing the child his notebook list of firsts; his ginger bristles standing proud.',
    'Thornback Hill in the heat: crispy grass, panting shadows, an orange moon rising over the one little spring.',
    'Bristow skidding up to the spring shouting “FIRST!” just as a big dusty lion paw lands beside him.',
    'Casimir the lion with a burr-filled mane, one paw raised, clearing his throat for a speech.',
    'Bristow and Casimir side by side, arguing; Bristow holding up his notebook.',
    'Boar snout and lion nose pressed together over the shiny water.',
    'Snorting, growling, stamping and tail-swishing; a beetle tipped over on its back, unbothered.',
    'Casimir mid-speech with grand gestures; Bristow reading a long scroll-like list; the child sighing.',
    'The child gently tugging Bristow’s ear and pointing up into the thorny tree.',
    'Two lanky buzzards on a branch with long stripy straws curling down into the spring.',
    'The spring shrinking while the buzzards’ tummies grow rounder; one buzzard winking.',
    'The child talking to both animals, hands on hips, the tiny spring between them.',
    'Lion and boar staring at a spring now only the size of a saucer.',
    'Lion, child and boar drinking side by side, Bristow’s bristles lying flat.',
    'The buzzards looking at their feet, then taking one polite sip each through their straws.',
    'Cool night: the spring filling up again; Bristow writing carefully in his notebook.',
    'Casimir giving a one-word speech with a giant yawn; everyone listening sleepily.',
    'Everyone curled up around the starry spring under the high moon; Bristow first asleep, smiling.',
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
      ask: 'What should {name} do while Casimir clears his throat: fan everyone with a leaf, or count the first stars?',
      options: [
        {
          icon: '🍃',
          label: 'Fan with a leaf',
          line: '{name} fans us both with a big leaf. Flap, flap. It does not help.',
        },
        {
          icon: '⭐',
          label: 'Count the stars',
          line: '{name} counts the first stars. One, two. It does not help.',
        },
      ],
    },
    {
      afterPage: 15,
      ask: 'How should {name} help everyone get sleepy: hum a soft song, or find a mossy spot?',
      options: [
        {
          icon: '🎶',
          label: 'Hum a soft song',
          line: '{name} hums a soft, slow song. Everyone yawns.',
        },
        {
          icon: '🌿',
          label: 'Find a mossy spot',
          line: '{name} finds a soft, mossy spot. Everyone yawns.',
        },
      ],
    },
  ],
} satisfies StarterStory;
