import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Baa! “Too woolly!”',
  'Hush, says the sea.',
  'Boat! Dates! Bye, {name}!',
  'Whiskers droop!',
  'Wibble, wobble!',
  'CRASH! Remember that!',
  'Plop! Gobble, gobble!',
  'Squelch! Splosh!',
  '“My sheep!”',
  '“What a calm sea!”',
  '“It wants dates.”',
  'One, two, three sheep.',
  'Hush… Remember that.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Old Angus the badger has sheep by the sea. “Sheep, sheep, sheep! They’re too woolly for me!”',
  '“Hush,” says the sea. It looks calm. It looks flat. But the sea can get mad! Remember that!',
  'He trades his wool for a boat and some dates. Dates are sweet fruit. “Watch my sheep, {name}! I won’t be late!”',
  '“Your whiskers droop down! That means rain!” {name} says. “No, no!” says old Angus. He goes anyway!',
  'The wind starts to blow. Up and down the boat goes. Wibble and wobble! And harder it blows!',
  'CRASH! says the sea. It’s not calm! It’s not flat! The dates all fall in. Plop! Remember that!',
  'A seal eats up three, and a crab eats up four. The fish eat the rest. Then they look for some more!',
  '{name} holds up a light, so that Angus can see. Squelch! He gets home. He’s as wet as can be!',
  'His sheep run to meet him. They’re soft, and they’re warm. “My sheep!” He hugs them. He’s safe from the storm.',
  'The next day, the sea is as calm as can be. “How nice!” says a bird. “What a very nice sea!”',
  '“Hmph!” says old Angus. “It looks very nice. It won’t trick me twice!”',
  'When his whiskers droop down, now he knows it means rain. He’s happy at home with his sheep once again.',
  '“Hush,” says the sea. It looks calm. It looks flat. “Yes,” says old Angus. “But I remember that.”',
  'The stars are all out now. The sheep are asleep. Goodnight, {name}. Goodnight, sheep.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Up on the cliff, Old Angus the badger counts sheep. “Sheep after breakfast and sheep after tea! Too woolly for me!”',
  'Below lies the sea. Hush, says the sea, all silver and flat. But the sea has a temper. Remember that!',
  'He swaps all his wool for a boat and a heap of sweet dates. “Look after my sheep, {name}! I won’t be late!”',
  '“Your whiskers are drooping!” calls {name} from the shore. “Nonsense!” says Angus. “The sea’s calm, what’s more!”',
  'Then over the water a grumbly wind blows. Wibble, says the sea. Wobble! Up the boat goes!',
  'CRASH, says the sea, and it isn’t flat! The sea has a temper. Remember that! Plop go the dates!',
  'A seal catches three, and a crab catches four. The fish gobble dates and they wriggle for more.',
  '{name}’s lantern shines out on the cliff, bright and kind. Angus lands with a splosh and a squelch behind.',
  'His sheep come a-trotting, all woolly and warm. “My sheep!” Angus sniffs, and he hugs the whole swarm.',
  'Next evening the bay is as calm as can be. A gull on holiday squawks, “What a sea!”',
  'Old Angus just snorts, and his whiskers twitch twice. “It looks calm. It wants dates. It won’t fool me twice!”',
  'Now Angus listens when whiskers say “rain,” and counts his own sheep, and is happy again.',
  'The stars blink awake. Hush, says the sea, all silver and flat. And Angus says, “Yes. But I remember that.”',
  'The sheep fold their legs in the clover so deep. Goodnight, sea. Goodnight, {name}. Angus’s fast asleep.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Up on the cliff where the clover grows sweet, Old Angus the badger counts woolly white feet. “Sheep after breakfast and sheep after tea! It’s all far too woolly for me!”',
  'Below lies the bay, all silver and still. “A sailor’s life!” Angus sighs on the hill. Hush, says the sea, all silver and flat. But the sea has a temper. Remember that!',
  'He swaps all his wool for a boat called The Gull, with sweet sticky dates till the boat is quite full. “Look after my sheep, {name}!” he says with a grin.',
  '“Your whiskers!” calls {name}. “They droop more and more!” “Nonsense, my whiskers!” says Angus from the boat. “The sea is as calm as a cat in a coat!”',
  'Then over the water a grumbly wind blows. Wibble, says the sea. Wobble! Up the boat goes! The ripples get rumbly, the clouds turn to grey.',
  'CRASH, says the sea, and it isn’t flat! The sea has a temper. Remember that! “Too heavy!” cries Angus. So plop go the dates, every one, from the ship.',
  'A seal catches three, and a crab catches four. The fish gobble dates and they wriggle for more. “My dates!” wails poor Angus. But the sea looks quite full.',
  'The shore is all hidden in drizzle and dark, till {name}’s lantern shines out like a spark. Angus rows to the light, and he lands with a splosh, as soggy as any old galosh.',
  'His sheep come a-trotting, all woolly and warm, and huddle round Angus away from the storm. “My sheep!” Angus sniffs. “I’ll not grumble again!”',
  'Next evening the bay is as calm as can be. A gull on her holiday squawks, “What a sea! So gentle and flat!” And Angus’s long whiskers go twitch at that.',
  'Old Angus just snorts. “It looks calm, and it looks very nice. But it’s waiting for one more boat full of dates. It won’t fool me twice!”',
  'So now Angus listens when whiskers say “rain,” and counts his own sheep, and is happy again. “Enough is enough. And my sheep are the boss.”',
  'The stars blink awake and the waves softly sigh. Two moons float on high. Hush, says the sea, all silver and flat. And Angus says, “Yes. But I remember that.”',
  'The sheep fold their legs in the clover so deep. Old Angus counts one… two… and falls fast asleep. Goodnight to the sea. And to {name}, goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Up on the cliff where the clover grows sweet, Old Angus the badger counts woolly white feet. “Sheep in the morning and sheep after tea! Sheep, sheep, SHEEP! It’s too woolly for me!”',
  'Below lies the bay, all silver and still, not a ripple, a wrinkle, a splash or a spill. “A sailor!” sighs Angus. Hush, says the sea, all silver and flat. But the sea has a temper. Remember that!',
  'He swaps all his wool for a boat called The Gull and a heap of sweet dates, till the boat is quite full. “Look after my sheep, {name}!” he says with a grin. “I’ll sail to the Starfish Fair. Watch me. I’ll win!”',
  'He hops in the boat and he pushes from shore. “Your whiskers!” calls {name}. “They droop more and more!” “Nonsense, my whiskers!” he says with a wave. “The sea is as calm as a cat in a cave!”',
  'Then over the water a grumbly wind blows. Wibble, says the sea. Wobble! Up the boat goes! The ripples get rumbly, the clouds turn to grey, and the Starfish Fair lights look a long way away.',
  'CRASH, says the sea, and it isn’t silver or flat! The sea has a temper. Remember that! “Too heavy!” cries Angus. “We’re going to tip!” So plop go the dates, every one, from the ship.',
  'A seal catches three, and a crab catches four. The fish gobble dates and they wriggle for more. “My dates!” wails poor Angus. “My wool! Oh, my wool!” But the sea looks quite smug, and remarkably full.',
  'The shore is all hidden in drizzle and dark, till {name}’s lantern shines out from the cliff like a spark. He rows to the light with a squelch and a splosh, and lands on the sand like a soggy galosh.',
  'His sheep come a-trotting, all woolly and warm, and huddle round Angus away from the storm. Mrs Clump stamps her hoof. Little Flossbert says, “Baa!” “My sheep!” Angus sniffs. “Oh, how lovely you are!”',
  'Next evening the bay is as calm as can be. A gull on her holiday squawks, “What a sea! So silver! So gentle! So peaceful and flat!” And Angus’s long whiskers go twitch, just like that.',
  'Old Angus just snorts, and his whiskers twitch twice. “It looks calm,” he says, “and it looks very nice. But it isn’t calm, dear. It’s waiting, you see, for one more boat full of dates. And it won’t be from me!”',
  'So now Angus listens when whiskers say “rain,” and never swaps sheep for a sea-sailing gain. He counts them each evening, from Muffkin to Floss: “Enough is enough. And my sheep are the boss.”',
  'The stars blink awake and the waves softly sigh. The lighthouse winks slowly. Two moons float on high. Hush, says the sea, all silver and flat. And Angus says, “Yes, sea. But I remember that.”',
  'The sheep fold their legs in the clover so deep. Old Angus counts one… and two… and falls fast asleep. Goodnight to the sheep and the lantern’s small light. Goodnight, sleepy sea. And to {name}, goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Up on the cliff where the clover grows sweet, Old Angus the badger counts woolly white feet. “Sheep in the morning and sheep after tea! Sheep, sheep, SHEEP!” Angus grumbles to {name}. “It’s all far too woolly for me!”',
  'Below lies the bay, all silver and still, not a ripple, a wrinkle, a splash or a spill. “Now THAT is the life!” sighs Angus. Hush, says the sea, all silver and flat. But the sea has a temper. Remember that!',
  'He swaps all his wool for a boat called The Gull and a heap of sweet, sticky dates, till the boat is quite full. “Look after my sheep, {name}!” he says with a grin. “I’ll sail to the Starfish Fair. Just watch me. I’ll win!”',
  'He hops in the boat and he pushes from shore. “Your whiskers!” calls {name}. “They’re drooping, more and more! They droop before storms!” “Nonsense, my whiskers!” he says with a wave. “The sea is as calm as a cat in a cave!”',
  'Then over the water a grumbly wind blows. Wibble, says the sea. Wobble! Up the boat goes! The ripples get rumbly, the clouds turn to grey, and the lights of the Starfish Fair look a long, long way away.',
  'CRASH, says the sea, and it isn’t silver or flat! The sea has a temper. Remember that! “Too heavy!” cries Angus. “We’re going to tip!” So plop go the dates, every last one, from the ship, plop, plop, plop.',
  'A seal catches three, and a crab catches four. The fish gobble dates and they wriggle for more. “My dates!” wails poor Angus. “My wool! Oh, my wool!” But the sea looks quite smug, and remarkably full, and does a small burp.',
  'The shore is all hidden in drizzle and dark, till {name}’s lantern shines out from the cliff like a spark. He rows to the light with a squelch and a splosh, and lands on the sand like a soggy galosh, with seaweed on his nose.',
  'His sheep come a-trotting, all woolly and warm, and huddle round Angus away from the storm. Mrs Clump stamps her hoof. Little Flossbert says, “Baa!” And Muffkin just leans. “My sheep!” Angus sniffs. “Oh, how lovely you are!”',
  'Next evening the bay is as calm as can be. A gull on her holiday, in a sun visor, squawks, “What a sea! So silver! So gentle! So peaceful and flat!” And Angus’s long whiskers go twitch, just like that.',
  'Old Angus just snorts, and his whiskers twitch twice. “It looks calm,” he says, “and it looks very nice. But it isn’t calm, dear. It’s waiting, you see, for one more boat full of sticky dates. And they won’t come from me!”',
  'So now Angus listens when whiskers say “rain,” and he never swaps sheep for a sea-sailing gain. He counts them each evening, from Muffkin to Floss, and says, “Enough is enough. And my sheep are the boss.”',
  'The stars blink awake and the waves softly sigh. The lighthouse winks slowly. Two moons float on high. Hush, says the sea, all silver and flat. And Angus says, “Yes, sea. Goodnight. But I remember that.”',
  'The sheep fold their legs in the clover so deep. Old Angus counts one… and two… and falls fast asleep, his whiskers quite still. Goodnight to the sheep and the lantern’s small light. Goodnight, sleepy sea. And to {name}, goodnight.',
];

export default {
  id: 'old-angus-heatherpatch-swaps-his-sheep-for-the-sea',
  title: 'Old Angus Heatherpatch Swaps His Sheep for the Sea',
  mood: 'bedtime',
  genre: 'fablesEnough',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'grumpy-heart'],
  source: { tale: 'The Shepherd and the Sea', origin: 'Aesop’s Fables (Townsend no. 110)' },
  blurb:
    'Old Angus the badger is fed up with sheep, sheep, SHEEP, so he swaps all his wool for a boat of sticky dates and sails off across a very calm sea. His weather whiskers droop, {name} shouts a warning, and the sea, as everyone learns, has a temper. Remember that!',
  lesson: 'Be happy with what you have, and remember what a soggy mistake taught you.',
  artStyle:
    'Soft, textured gouache on warm paper with gentle chalky edges, like a seaside picture book from a cosy cupboard. Palette that moves from honey-gold evening and clover green on the cliff, to slate grey and deep teal in the storm, to a hushed night of navy, silver and lantern yellow under two small moons. Saltbramble Bay has a grassy clover cliff, a white lighthouse with a red stripe, a little sandy beach and, far across the water, the twinkly lights of the Starfish Fair. Old Angus Heatherpatch is a stout, elderly badger with a silver-grey stripe, a patched brown fisherman’s jumper, a crooked wooden crook and very long grey whiskers that droop down like wet string before bad weather and curl up when the sky is fine. The Gull is a small blue rowing boat with a patched sail, piled high with sticky brown dates. His sheep: Muffkin is the roundest and always leans on things, Mrs Clump is a stern sheep who stamps one hoof, and Flossbert is a tiny lamb with a fluffy topknot. A cheery seal, a sideways crab and silver fish catch the dates. A seagull tourist wears a striped sun visor. Gentle, funny, never scary: the storm waves have grumpy faces but no teeth.',
  scenes: [
    'A golden evening on the clover cliff: Old Angus counting sheep with his crook, grumbling; the child beside him; Muffkin leaning on him.',
    'The bay below, silver and perfectly flat; Angus gazing dreamily; the sea’s calm face with one eye slyly open.',
    'Angus handing over sacks of wool and climbing into The Gull, piled high with dates; the child waving, holding Flossbert.',
    'The boat pushing off; the child on the beach pointing at Angus’s drooping whiskers; Angus waving them away.',
    'Wind rising: rumbly grey clouds, waves with grumpy faces, the little boat bobbing up; far-off fair lights.',
    'The storm: a big CRASH wave, Angus tossing dates overboard, plop, plop, plop.',
    'Under the waves: a seal catching dates, a crab holding four, fish gobbling; the sea’s face looking smug and full.',
    'Night and drizzle: the child’s lantern shining from the cliff; Angus rowing towards it, landing in the sand with seaweed on his nose.',
    'The sheep trotting down to huddle around soggy Angus; Mrs Clump stamping, Flossbert baa-ing, Muffkin leaning.',
    'The next calm evening: a seagull in a striped sun visor admiring the flat silver sea; Angus’s whiskers twitching.',
    'Angus snorting, arms folded, explaining to the gull; the sea’s face peeking hopefully for another boat of dates.',
    'Angus counting his sheep at sunset, content, his whiskers curled up for fine weather; The Gull upside down on the grass with flowers growing in it.',
    'Night: stars and two small moons, the lighthouse winking, the sea hushed and silver; Angus nodding to it knowingly.',
    'Angus asleep in the clover among his folded-up sheep, the child’s lantern glowing low, the sea quiet below.',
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
      ask: 'How should {name} look after the sheep while Angus is away: sing them a song, or pick them extra clover?',
      options: [
        {
          icon: '🎵',
          label: 'Sing them a song',
          line: '{name} sings to the sheep, and the sheep sway along.',
        },
        {
          icon: '🍀',
          label: 'Pick extra clover',
          line: '{name} picks extra clover, and the sheep munch along.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help Angus find his way home: hold the lantern up high, or swing it round and round?',
      options: [
        {
          icon: '🏮',
          label: 'Hold it up high',
          line: '{name} holds the lantern up high, high, high.',
        },
        {
          icon: '🔄',
          label: 'Swing it round',
          line: '{name} swings the lantern round and round and round.',
        },
      ],
    },
  ],
} satisfies StarterStory;
