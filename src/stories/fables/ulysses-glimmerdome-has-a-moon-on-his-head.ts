import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, {name}. Shh.',
  'Polish, polish. Shine!',
  'Blink! A firefly.',
  'Tickle, tickle.',
  'BOINK! Ow.',
  '“Hic!” Blink, blink.',
  'Slip! Splat.',
  'Bonk! Lamp dim.',
  '{name} sees.',
  'Lost. Hic.',
  '“Sorry,” says Ulysses.',
  'Rub, rub. Glow!',
  'Boat home. Toot!',
  'Swim, swim, {name}.',
  'Blink, blink, blink!',
  'Goodnight, little light.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'You’re by the sea, {name}. There’s a lighthouse here. Its big light helps boats find the way home.',
  'Ulysses the walrus takes care of the light. He makes everything shine. Even his head, because it has no hair!',
  'Flicket is a tiny firefly, and she’s lost. She sees his shiny head. She thinks it’s the moon! So she lands on it.',
  'Her little feet tickle him. “Shoo!” he says. But she stays. Then she gets the hiccups. Hic!',
  'He tries to hit her. She flies away. BOINK! He hits his own head!',
  '“Hic! You hit yourself!” says Flicket. She doesn’t talk. She says it with her little light!',
  'Now Ulysses is mad. He runs after her. But he slips, and he falls down! Splat!',
  'Bonk! He bumps into the big lamp. Now it’s all dirty. It can’t shine for the boats!',
  'But you see something, {name}. Flicket keeps looking up at the sky. What does she want?',
  '“Are you lost?” you ask. Flicket nods. She needs the moon to find her home. But the clouds are in front of it.',
  '“Oh,” says Ulysses. “I tried to hit you, and I just hit myself. I’m sorry, little one.”',
  'You help him clean the big lamp. Rub, rub, rub! Now it shines on the sea again.',
  'A little boat sees the light. Now it can find the way home. Toot, toot!',
  'Then Ulysses takes Flicket home. He swims, and she sits on his head. He pulls you in his boat!',
  'All of her friends are there. They all land on his shiny head! They tickle. But now he smiles.',
  'The clouds go away, and there’s the moon. Goodnight, Flicket. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here you are, {name}, at Thimble Bay, where the Starlit Lighthouse hums and the sea says hush, hush.',
  'Ulysses Glimmerdome the walrus keeps the light. He polishes everything a hundred times, even his round, bald head.',
  'His head shines so brightly that a tiny lost firefly called Flicket thinks it is the moon, and lands.',
  'Her little feet tickle. Ulysses wiggles his whiskers. “Shoo!” But Flicket stays, blinking happily. Blink. Blink. Hic!',
  'Ulysses swats with his big flipper. BOINK! Flicket zips away. The only thing he hits is his own head.',
  '“Hic! You swatted me for one tickle,” Flicket blinks, “and now look. You only bonked yourself!”',
  '“My flipper meant well,” huffs Ulysses. “But you!” He chases her, knocks over the polish, and slips. Splat!',
  'Up the curly stairs he puffs. Swish, swat, bonk! His polishy flippers smudge the big lamp. It goes dim.',
  'But you, {name}, notice something quiet. Flicket only lands on round, shiny things, and she keeps looking up.',
  '“Are you lost?” you ask. Flicket nods. The clouds have hidden the moon, and she cannot find home.',
  'Ulysses’s whiskers droop. “Getting even only bonked my head and dimmed my lamp,” he says. “I am sorry, little one.”',
  'So you and Ulysses rub the lamp together, slowly and gently, until it glows gold across the water.',
  'Far out at sea, a little fishing boat sees the light and turns for home. Toot, toot!',
  'Then Ulysses swims across the bay, pulling you in his little rowing boat, with Flicket on his shiny head.',
  'In the meadow, hundreds of fireflies blink hello, and they all land on his head. He lets them stay.',
  'Back home, the moon peeks out. Far away, one tiny light blinks. Hic! Goodnight, Flicket. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here you are, {name}, at Thimble Bay, where the Starlit Lighthouse hums like a kettle and the sea says hush, hush to the sand. The first stars are coming out to meet you.',
  'Ulysses Glimmerdome the walrus keeps the light. He has whiskers like a broom and a head as round and bald as an egg, and he polishes everything a hundred times. Even his head.',
  'His head shines so brightly that a tiny firefly called Flicket, lost and far from home, looks up and thinks, “The moon!” Down she floats, and lands right on top.',
  'Her six little feet tickle. Ulysses wiggles his whiskers. “Shoo, please,” he grumbles. But Flicket stays, blinking happily, and when she is happy she hiccups. Blink. Blink. Hic!',
  'Ulysses lifts his big flipper and swats. BOINK! Flicket zips away without a scratch. The only thing Ulysses hits is his own shiny head. “Ow,” he says, quite quietly.',
  '“Hic! You wanted to swat me for one little tickle,” blinks Flicket from the window, “and look what happened. The only one you bonked was you!”',
  '“My flipper meant well. I forgive it,” huffs Ulysses. “But YOU!” He chases her round the room, knocks over his tin of polish, and slips right across the floor. Splat!',
  'Up the curly stairs he puffs. Swish, swat, bonk! He bumps his head on the lamp, and his polishy flippers smudge the glass. The great light goes dim and grey.',
  'But you, {name}, with your quiet, noticing eyes, see what Ulysses cannot. Flicket only lands on round, shiny things. And every time, she looks up at the cloudy sky.',
  '“Are you lost?” you ask softly. Flicket’s glow goes very small. “Hic. The moon shows us the way home,” she whispers, “but tonight the clouds have hidden it.”',
  'Ulysses’s whiskers droop like wet seaweed. “I chased a lost little one,” he says, “and every swat only bonked me and dimmed my lamp. Getting even never works. I am sorry.”',
  'So you and Ulysses rub the lamp together, slowly and gently, round and round, until the smudges are gone and the light glows gold across the dark water.',
  'Far out at sea, a little fishing boat with a red sail sees the light and turns towards home. Toot, toot! Its captain waves a woolly hat.',
  'Then Ulysses swims across the bay, pulling you in his little rowing boat, with Flicket sitting on his shiny head like a tiny lantern, showing the way.',
  'In Dewbottle Meadow, hundreds of fireflies blink hello. They think his head is the moon too, and they all land on it. Ulysses does not swat. He smiles.',
  'Back home, the clouds drift away and the real moon peeks out. Ulysses polishes his head once, softly. Far away, one tiny light blinks. Hic! Goodnight, Flicket. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here you are, {name}, at Thimble Bay, where the Starlit Lighthouse hums like a kettle and the sea says hush, hush to the sand. The first stars are coming out, one by one, just to meet you.',
  'Ulysses Glimmerdome the walrus keeps the light. He has whiskers like a broom and a head as round and bald as an egg, and he polishes everything a hundred times: the brass, the bell, the lamp. Even his head.',
  'His head shines so brightly that a tiny firefly called Flicket, lost and far from home, looks up through the window and thinks, “The moon! At last!” Down she floats, and lands right on top.',
  'Her six little feet tickle like crumbs. Ulysses wiggles his whiskers. “Shoo, please,” he grumbles. But Flicket stays, blinking happily, and whenever she is happy, she hiccups little puffs of light. Blink. Blink. Hic!',
  'Ulysses lifts his big flipper and swats. BOINK! Flicket zips away without a single scratch. The only thing Ulysses hits is his own shiny head. “Ow,” he says, quite quietly, and rubs it.',
  '“Hic! You wanted to swat me for one little tickle,” blinks Flicket from the windowsill, “and look what happened. The only one you bonked was yourself! What will you do to yourself next?”',
  '“My flipper meant well. I forgive it,” huffs Ulysses. “But YOU, I shall get even with!” He chases her round the room, knocks over his tin of polish, and slides right across the floor. Splat!',
  'Up the curly stairs he puffs. Swish, swat, bonk! He bumps his head on the lamp, and his polishy flippers smudge the glass all over. The great light goes dim and grey, like a sleepy eye.',
  'But you, {name}, with your quiet, noticing eyes, see what Ulysses cannot. Flicket only lands on round, shiny things: the bell, the lamp, his head. And every time she lands, she looks up at the cloudy sky.',
  '“Are you lost?” you ask, very softly. Flicket’s glow shrinks to a tiny dot. “Hic. The moon shows us fireflies the way home,” she whispers, “but tonight the clouds have hidden it, and I can’t find mine.”',
  'Ulysses’s whiskers droop like wet seaweed. “I chased a lost little one,” he says, “and every swat only bonked my head and dimmed my lamp. Getting even never helped anyone. I am truly sorry, Flicket.”',
  'So you and Ulysses rub the lamp together, slowly and gently, round and round, the way you might stroke a sleepy cat, until the smudges are gone and the light glows gold across the dark water.',
  'Far out at sea, a little fishing boat with a red sail had lost its way in the cloudy dark. It sees the golden light and turns towards home. Toot, toot! Its captain waves a woolly hat.',
  'Then Ulysses swims across the bay, pulling you along in his little rowing boat, with Flicket sitting on his shiny head like a tiny lantern, hic, blink, showing the way to her meadow.',
  'In Dewbottle Meadow, hundreds of fireflies blink hello. They think his head is the moon too, and they all land on it at once, until it glows like a lamp. Ulysses does not swat. He just smiles.',
  'Back home, the clouds drift away and the real moon peeks out. Ulysses polishes his head once, softly, for luck. Far across the bay, one tiny light blinks. Hic! Goodnight, Flicket. Goodnight, dear {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here you are, {name}, at Thimble Bay, where the Starlit Lighthouse hums like a kettle on the stove and the sea says hush, hush to the pebbles. The first stars are coming out, one by one, just to meet you.',
  'Ulysses Glimmerdome the walrus keeps the light. He has whiskers like a broom and a head as round and bald as a boiled egg, and he polishes everything exactly one hundred times: the brass, the bell, the great lamp. Even his own head.',
  'His head shines so brightly that a tiny firefly called Flicket, lost and very far from home, looks up through the round window and thinks, “The moon! At last!” Down she floats, light as a crumb, and lands right on top.',
  'Her six little feet tickle like toast crumbs in bed. Ulysses wiggles his whiskers. “Shoo, please,” he grumbles. But Flicket stays, blinking happily, and whenever she is happy, she hiccups tiny puffs of green-gold light. Blink. Blink. Hic!',
  'Ulysses lifts his big, heavy flipper and swats. BOINK! Flicket zips away without a single scratch. The only thing Ulysses manages to hit is his own shiny head. “Ow,” he says, quite quietly, and rubs the spot.',
  '“Hic! You wanted to swat me for one little tickle,” blinks Flicket from the windowsill, “and look what happened. The only one you bonked was yourself! Whatever will you do to yourself next?”',
  '“My flipper meant well, so I forgive it,” huffs Ulysses. “But YOU, I shall get even with!” He chases her round and round the room, knocks over his tin of polish, and slides right across the floor on his tummy. Splat!',
  'Up the curly stairs he puffs. Swish, swat, bonk! He bumps his head on the lamp, and his polishy flippers smudge the glass all over with prints. The great light goes dim and grey, like an eye that wants to close.',
  'But you, {name}, with your quiet, noticing eyes, see what grumpy Ulysses cannot. Flicket only lands on round, shiny things: the bell, the lamp, his head. And every single time she lands, she looks up at the cloudy sky.',
  '“Are you lost?” you ask, very softly. Flicket’s glow shrinks to a tiny dot. “Hic. The moon shows us fireflies the way home across the bay,” she whispers, “but tonight the clouds have hidden it, and I can’t find mine.”',
  'Ulysses’s whiskers droop like wet seaweed. “I chased a lost little one,” he says slowly, “and every swat only bonked my own head and dimmed my own lamp. Trying to get even never helped anybody. I am truly sorry, Flicket.”',
  'So you and Ulysses rub the lamp together, slowly and gently, round and round, the way you might stroke a sleepy cat, until every smudge is gone and the light glows warm and gold across the dark, wrinkly water.',
  'Far out at sea, a little fishing boat with a patched red sail had lost its way in the cloudy dark. Its captain sees the golden light and turns the boat towards home. Toot, toot! She waves her woolly hat.',
  'Then Ulysses swims across the bay, pulling you along in his little rowing boat, with Flicket sitting on his shiny head like a tiny lantern, hic, blink, hic, blink, showing the way to her meadow.',
  'In Dewbottle Meadow, hundreds of fireflies blink hello. They think his head is the moon too, and they all land on it at once, until it glows like a lighthouse of its own. Ulysses does not swat. He just smiles a whiskery smile.',
  'Back home, the clouds drift away and the real moon peeks out at last. Ulysses polishes his head once, softly, for luck. Far across the bay, one tiny light blinks. Hic! Goodnight, Flicket. Goodnight, Ulysses. Goodnight, dear {name}.',
];

export default {
  id: 'ulysses-glimmerdome-has-a-moon-on-his-head',
  title: 'Ulysses Glimmerdome Has a Moon on His Head (Hic!)',
  mood: 'bedtime',
  genre: 'fablesKindness',
  voice: 'tender-lyrical',
  touches: ['grumpy-heart', 'slow-down'],
  source: { tale: 'The Bald Man and the Fly', origin: 'Aesop’s Fables (Townsend no. 306)' },
  blurb:
    'Ulysses the lighthouse walrus polishes his bald head so well that a lost firefly mistakes it for the moon. Every swat only bonks his own head, until {name} asks the one quiet question that changes everything.',
  lesson: 'Trying to get even only bonks your own head; a kind question works much better.',
  artStyle:
    'Glowing oil-pastel on deep navy paper, with soft smudged edges and little scratched-in highlights, in midnight blue, sea-glass green, lamp gold, firefly lime and a touch of red for the fishing boat; quiet, warm and wonder-filled, getting darker and calmer toward the end. Thimble Bay is a small round bay with pebbly sand; the Starlit Lighthouse is white with a blue spiral stripe, a round porthole window, a curly iron staircase and a great glass lamp at the top; across the water lies Dewbottle Meadow, full of long grass. Ulysses Glimmerdome is a big, plump, silvery-brown walrus with a bristly moustache of whiskers like a broom, two short cream tusks, and a perfectly round, bald, gleaming head that always has a white highlight on top like a little moon; he carries a yellow polishing cloth tucked under one flipper and a dented tin of polish. Flicket is a tiny firefly with a round lime-glowing bottom, big dark eyes and wobbly wings; each hiccup is drawn as a small puff of green-gold light with the word Hic. The child sits in a little blue rowing boat or stands beside Ulysses.',
  scenes: [
    'Dusk at Thimble Bay: the child on the pebbly sand before the white-and-blue Starlit Lighthouse, first stars appearing.',
    'Inside the lighthouse: Ulysses polishing the brass, the bell and the lamp, then his own bald head until it gleams.',
    'Through the round window, tiny Flicket floating down towards Ulysses’s shining head, a thought bubble showing the moon.',
    'Flicket sitting on top of Ulysses’s head, hiccupping puffs of light; Ulysses cross-eyed, whiskers wiggling.',
    'BOINK: Ulysses’s flipper landing on his own head, little stars circling; Flicket zipping away unharmed.',
    'Flicket on the windowsill, blinking and laughing; Ulysses rubbing his head.',
    'Ulysses chasing Flicket, the polish tin tipping over, Ulysses sliding across the floor on his tummy.',
    'Top of the spiral stairs: Ulysses bumping the great lamp, smudgy flipper prints all over the glass, the light going grey.',
    'The child pointing quietly: Flicket landing on the bell and looking up at a cloudy, moonless sky.',
    'Close-up of Flicket’s glow shrunk to a dot as the child kneels down to ask; clouds covering the moon outside.',
    'Ulysses with drooping whiskers, saying sorry to tiny Flicket on his flipper.',
    'The child and Ulysses gently rubbing the lamp clean; golden light spreading across the dark water.',
    'Far out at sea, a little fishing boat with a patched red sail turning towards the light; the captain waving a woolly hat.',
    'Ulysses swimming across the bay pulling the child in a little blue rowing boat, Flicket glowing on his head like a lantern.',
    'Dewbottle Meadow: hundreds of fireflies landing on Ulysses’s head until it glows like a lighthouse; Ulysses smiling.',
    'Back at the lighthouse at night: the real moon peeking out, Ulysses softly polishing his head, one tiny light blinking far across the bay.',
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
      ask: 'A tiny firefly lands on Ulysses’s head. How should {name} say hello: a whisper, or a wave?',
      options: [
        {
          icon: '🤫',
          label: 'Whisper hello',
          line: '{name} whispers, “Hello, little light.”',
        },
        { icon: '👋', label: 'Wave hello', line: '{name} waves hello to the tiny light.' },
      ],
    },
    {
      afterPage: 11,
      ask: 'What should {name} use to clean the lamp: a soft sock, or a fluffy feather?',
      options: [
        { icon: '🧦', label: 'A soft sock', line: '{name} picks up a soft, clean sock.' },
        {
          icon: '🪶',
          label: 'A fluffy feather',
          line: '{name} picks up a fluffy seagull feather.',
        },
      ],
    },
  ],
} satisfies StarterStory;
