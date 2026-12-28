import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Snow! Cosy, {name}!',
  'Knock! OOMPAH! NO.',
  'Tap-tap. Aww. YES!',
  'Rat-a-tat-TAT!',
  'POP! Pfffft!',
  'POP! SPLOOSH!',
  'Snag! Wrapped up!',
  'Hmmmmmm…',
  'PLEASE GO. “Nope!”',
  'Out! Brrr!',
  'OOMPAH? {name} thinks!',
  'Creak! Slippers!',
  'Rat-a-tat OOMPAH!',
  'Boing! Comfy!',
  'Ask first!',
  'How pointy? Ha!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} goes to see Madame Loopington. She’s a long snake. She lives in a warm hole under the snow.',
  'She never talks. She makes words with her body! KNOCK! A big, loud badger wants to come in. NO.',
  'Tap, tap! Now a tiny hedgehog wants to come in. The hedgehog looks so cute and quiet! The snake makes a YES.',
  'The hedgehog is Tinka. But she’s not quiet! She drums on everything. Rat-a-tat!',
  'And Tinka has sharp prickles all over! She jumps on the bed. It’s full of air. POP! Pfffft! Now it’s flat.',
  'Tinka hugs a bag of warm water. POP! SPLOOSH! Her prickles make a hole in it. Now the snake is all wet!',
  'Tinka rolls on the rug. Her prickles pull at it, and it wraps all around the snake! Oh no!',
  'The snake makes a very, very long word. HMMMMM. This little hedgehog is a big problem!',
  'So she makes the words PLEASE GO. “But I like it here!” says Tinka. “YOU go!”',
  'Now the snake is out in the cold snow! And it’s her house! Brrr! Rat-a-tat goes Tinka inside.',
  'OOMPAH! What’s that sound? It’s the big badger! “He likes loud music too,” says {name}. “And his fur is so thick!”',
  'The door opens. “VISITORS! HOW NICE!” says the badger. He’s very loud, but he’s very kind.',
  'So they bring Tinka to see him. She drums, and he plays his big horn. Rat-a-tat OOMPAH! They love it!',
  'Tinka jumps on his back. Boing! Her prickles can’t hurt him, because his fur is so thick. “You can live with me!” he says.',
  'Now the snake is back in her warm home. She has a new rule. ASK FIRST.',
  'Knock, knock! A cute little porcupine is at the door. This time, the snake asks first. HOW POINTY ARE YOU?',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On a snowy morning, {name} visits Madame Loopington, a long, patient snake with the cosiest burrow under a glowing moon-mushroom.',
  'Loopington never talks. She curls her body into letters. KNOCK! A huge, shaggy badger booms, “ROOM FOR ONE?” She curls: NO.',
  'Tap, tap. A teeny hedgehog with two twig drumsticks blinks big eyes. “Just a tiny corner?” Aww. Loopington curls: YES.',
  'In trots Tinka Thornapple. Rat-a-tat! She drums on the teapot. Rat-a-tat! The shelf. Rat-a-TAT! Loopington’s tail.',
  'Tinka bounces onto the puffy air-bed. POP! Pfffffft! It sinks as flat as a pancake, with Loopington on top.',
  'Tinka cuddles the hot-water bottle. POP! SPLOOSH! Warm water everywhere. One very soggy snake.',
  'Tinka rolls on the knitted rug. Her prickles snag the wool and wrap Loopington up like a stripy parcel.',
  'Loopington wriggles free and curls the longest HMMMMMM ever. {name} nods. This tiny guest is very pointy.',
  'So Loopington curls: PLEASE GO. Tinka reads it upside down. “I’m comfy here,” she says. “If you don’t like it, YOU go!”',
  'And somehow Loopington ends up outside on her own doorstep, with snow on her nose. Inside: rat-a-tat-tat.',
  'Then {name} hears OOMPAH! from the badger’s sett. “Who is loud, loves music and has fur too thick to poke?” {name} asks.',
  'Thudmore Bellowsett opens his door in fluffy slippers, holding a cocoa. “VISITORS! HOW LOVELY!” He booms, but he is very gentle.',
  'Loopington fetches Tinka. Rat-a-tat! goes Tinka. OOMPAH! goes Thudmore. It is the best racket in Frostfern Hollow.',
  'Tinka flops onto Thudmore’s shaggy back. Boing! Her prickles just bounce. “Spare room?” he booms. “Yes, please!”',
  'Home again, Loopington curls new letters in her doorway: ASK FIRST. {name} reads them out: “Think before you say yes!”',
  'Knock, knock! A fluffy little porcupine smiles at the door. Loopington curls into a big question mark: HOW POINTY ARE YOU?',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On a snowy morning in Frostfern Hollow, {name} visits Madame Loopington, a long, patient snake. Her burrow under the glowing moon-mushroom is the cosiest in the whole wood.',
  'Loopington never talks. She curls her long body into letters instead. KNOCK, KNOCK! A huge, shaggy badger with big teeth booms, “ROOM FOR ONE?” She takes one look and curls: NO.',
  'Tap, tap. A teeny hedgehog with a bow on one prickle and two twig drumsticks blinks her big eyes. “Just a tiny corner?” Aww. Before she can think, Loopington curls: YES.',
  'In trots Tinka Thornapple. Rat-a-tat! She drums on the teapot. Rat-a-tat! She drums on the shelf. Rat-a-TAT-TAT! She drums on Loopington’s tail. Loopington blinks. Very slowly.',
  'Tinka bounces onto the big puffy air-bed. BOING, BOING, POP! Pfffffffft! The air-bed sinks as flat as a pancake, with Loopington lying on top of it.',
  'Tinka cuddles the warm hot-water bottle. POP! SPLOOSH! Warm water sloshes everywhere. Loopington sits in a puddle. One very soggy, very patient snake.',
  'Tinka rolls happily on the knitted rug. Her prickles snag the wool, and as she rolls, the rug wraps Loopington up like a stripy birthday parcel.',
  'Loopington wriggles out of the rug and curls the longest HMMMMMMM in snake history. {name} looks at the flat bed, the puddle and the rug. This tiny guest is very, very pointy.',
  'So Loopington curls, as politely as possible: PLEASE GO. Tinka tilts her head and reads it upside down. “I’m comfy here,” she says. “If you don’t like it, YOU go!”',
  'And somehow, nobody is quite sure how, Loopington ends up outside on her own doorstep, with a heap of snow on her nose. From inside comes: rat-a-tat-tat.',
  'Then, across the snow, {name} hears OOMPAH! OOMPAH! from the badger’s sett. “Who is loud, loves music, and has fur much too thick to poke?” {name} asks.',
  'Thudmore Bellowsett opens his door wearing fluffy slippers and holding a mug of cocoa. “VISITORS! HOW LOVELY!” His voice is a boom, but his eyes are as soft as marshmallows.',
  'Loopington fetches Tinka. Rat-a-tat! goes Tinka on the doorframe. OOMPAH! goes Thudmore on his tuba. Rat-a-tat OOMPAH! It is the best racket Frostfern Hollow has ever heard.',
  'Tinka flops onto Thudmore’s thick, shaggy back. Boing! Her prickles just bounce off. “I HAVE A SPARE ROOM,” he booms. “And a drum kit.” “Yes, please!” squeaks Tinka.',
  'Home again, Loopington mops up and curls new letters in her doorway: ASK FIRST. {name} reads them out. “Think before you say yes. Big and loud can be gentle, and small can be pointy!”',
  'Knock, knock! A fluffy little porcupine smiles at the door. Loopington does not curl YES. She curls into one big, wiggly question mark: HOW POINTY ARE YOU?',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On a snowy morning in Frostfern Hollow, {name} visits Madame Loopington, a long, patient green snake. Her burrow under the glowing moon-mushroom is the cosiest in the whole wood: a puffy air-bed, a hot-water bottle and a knitted rug.',
  'Loopington never talks. She curls her long body into letters instead. KNOCK, KNOCK! A huge, shaggy badger with big teeth and a tuba booms, “ROOM FOR ONE?” She takes one look at those teeth and curls: NO.',
  'Tap, tap. A teeny hedgehog with a bow on one prickle and two twig drumsticks blinks her enormous eyes. “Just a tiny, teeny corner?” Aww. Before she can think, Loopington curls her favourite letters: YES.',
  'In trots Tinka Thornapple. Rat-a-tat! She drums on the teapot. Rat-a-tat! She drums on the shelf. Rat-a-TAT-TAT! She drums on the tip of Loopington’s tail. Loopington blinks. Very, very slowly.',
  'Tinka spots the big puffy air-bed and bounces onto it. BOING, BOING, POP! Pfffffffft! The air-bed sinks as flat as a pancake, with Loopington lying on top of it like a long green ribbon.',
  'Tinka cuddles the warm hot-water bottle. POP! SPLOOSH! Warm water sloshes all over the floor. Loopington sits in the middle of a puddle. One very soggy, very patient snake.',
  'Tinka rolls happily on the knitted rug. Her prickles snag the wool, and as she rolls round and round, the rug wraps Loopington up like a stripy birthday parcel, with only her head poking out.',
  'Loopington wriggles out of the rug and curls the longest HMMMMMMMM in snake history. {name} looks at the flat bed, the puddle and the tangled rug. This tiny guest is very, very pointy.',
  'So Loopington curls, as politely as a snake possibly can: PLEASE GO. Tinka tilts her head and reads it upside down. “I’m comfy here,” she says, twirling a drumstick. “If you don’t like it, YOU go!”',
  'And somehow, nobody is quite sure how, Loopington ends up outside on her own doorstep, with a heap of snow on her nose and a frosty tail. From inside comes a happy rat-a-tat-tat.',
  'Then, across the snow, {name} hears OOMPAH! OOMPAH! from the badger’s sett. “Who is loud, loves music, and has fur much too thick to poke?” {name} asks. Loopington’s eyes go wide.',
  'Thudmore Bellowsett opens his door wearing fluffy slippers and holding a mug of cocoa with three marshmallows. “VISITORS! HOW LOVELY!” His voice is a boom, but his eyes are as soft as the marshmallows.',
  'Loopington fetches Tinka. Rat-a-tat! goes Tinka on the doorframe. OOMPAH! goes Thudmore on his tuba. Rat-a-tat OOMPAH! Rat-a-tat OOMPAH! It is the best racket Frostfern Hollow has ever heard.',
  'Tinka flops onto Thudmore’s thick, shaggy back. Boing! Her prickles just bounce off. “I HAVE A SPARE ROOM,” he booms happily. “And a drum kit. Nobody ever stays.” “Yes, please!” squeaks Tinka.',
  'Home again, Loopington mops the puddle, patches the air-bed and curls new letters in her doorway: ASK FIRST. {name} reads them out. “Think before you say yes. Big and loud can be gentle, and small can be pointy!”',
  'Knock, knock! A fluffy little porcupine smiles sweetly at the door. Loopington does not curl YES. Instead, Loopington curls into one big, wiggly question mark, and {name} reads it out: HOW POINTY ARE YOU?',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On a snowy morning in Frostfern Hollow, {name} visits Madame Loopington, a long, patient green snake with a bow at the end of the tail. Her burrow under the glowing moon-mushroom is the cosiest in the whole wood: a puffy air-bed, a hot-water bottle and a knitted rug.',
  'Loopington never talks. She curls her long body into letters instead. KNOCK, KNOCK! A huge, shaggy badger with big teeth and a tuba on his back booms, “ROOM FOR ONE?” Loopington takes one look at those teeth and curls, very quickly: NO.',
  'Tap, tap. A teeny hedgehog with a bow on one prickle and two twig drumsticks blinks her enormous eyes. “Just a tiny, teeny corner?” Aww. Loopington is far too polite to refuse anyone small and sweet, so before she can think, she curls her favourite word: YES.',
  'In trots Tinka Thornapple. Rat-a-tat! She drums on the teapot. Rat-a-tat! She drums on the shelf. Rat-a-TAT-TAT! She drums on the very tip of Loopington’s tail. Loopington blinks. Very, very slowly, the way only a patient snake can.',
  'Tinka spots the big puffy air-bed and bounces onto it, prickles first. BOING, BOING, POP! Pfffffffft! The air-bed sinks as flat as a pancake, with Loopington lying on top of it like a long green ribbon on a very sad present.',
  'Next, Tinka cuddles the warm hot-water bottle. POP! SPLOOSH! Warm water sloshes all over the floor and into the slippers. Loopington sits in the middle of a steaming puddle. One very soggy, very patient snake.',
  'Then Tinka rolls happily on the knitted rug. Her prickles snag the wool, and as she rolls round and round, the rug wraps Loopington up like a stripy birthday parcel, with only her surprised face poking out of the top.',
  'Loopington wriggles out of the rug and curls the longest HMMMMMMMM in the history of snakes. {name} looks at the flat bed, the puddle and the tangled rug, and says what everyone is thinking: this tiny, sweet guest is very, very pointy.',
  'So Loopington curls, as politely as a snake possibly can: PLEASE GO. Tinka tilts her head and reads it upside down. “Og esaelp? Oh! No, thank you. I’m comfy here,” she says, twirling a drumstick. “If you don’t like it, YOU go!”',
  'And somehow, nobody is quite sure how, Loopington ends up outside on her own doorstep, with a heap of snow on her nose and a frosty tail. From inside comes a happy rat-a-tat-tat. It is very hard to get a pointy guest back out.',
  'Then, across the snow, {name} hears OOMPAH! OOMPAH! drifting from the badger’s sett. “Wait. Who is loud, loves music, and has fur much too thick to poke?” {name} asks. Loopington’s eyes go wide, and her tail curls into an exclamation mark.',
  'Thudmore Bellowsett opens his door wearing fluffy slippers and holding a mug of cocoa with three marshmallows. “VISITORS! HOW LOVELY!” His voice is a boom like thunder, but his eyes are as soft as the marshmallows. Loopington curls, a little pink: SORRY.',
  'Loopington fetches Tinka, who comes skipping. Rat-a-tat! goes Tinka on the doorframe. OOMPAH! goes Thudmore on his tuba. Rat-a-tat OOMPAH! Rat-a-tat OOMPAH! It is the best and loudest racket that Frostfern Hollow has ever heard.',
  'Tinka flops onto Thudmore’s thick, shaggy back. Boing! Her prickles just bounce off his fur. “I HAVE A SPARE ROOM,” he booms happily. “And a drum kit. Nobody ever stays, because I look so grumpy.” “Yes, please!” squeaks Tinka.',
  'Home again, Loopington mops the puddle, patches the air-bed and curls new letters in her doorway: ASK FIRST. {name} reads them out. “Think before you say yes, because some guests are hard to get out. And big and loud can be gentle, while small can be pointy!”',
  'Knock, knock! A fluffy little porcupine smiles sweetly at the door. Loopington does not curl YES. Instead, Loopington curls into one big, wiggly question mark, and {name} reads it out with a grin: HOW POINTY ARE YOU? Far away: rat-a-tat OOMPAH!',
];

export default {
  id: 'madame-loopington-says-yes',
  title: 'Madame Loopington Says YES (Rat-a-Tat, POP!)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'mischief',
  touches: ['cheeky-and-patient', 'pile-up'],
  source: { tale: 'The Hedgehog and the Snakes', origin: 'Abstemius, Aesopic tradition' },
  blurb:
    'Madame Loopington the snake only talks by curling into letters, and she curls NO at a big booming badger but YES at a teeny hedgehog with drumsticks. Then come the POP, the SPLOOSH and the snowy doorstep. {name} has an OOMPAH of an idea.',
  lesson:
    'Think before you say yes to a guest, because some are hard to get out, and don’t judge who’s gentle by how they look.',
  artStyle:
    'Cosy cut-paper collage with soft pencil crayon on top, in snowy blues, mushroom pinks and warm lamplight orange, with paper snowflakes and flat, cheeky shapes. Frostfern Hollow is a snowy wood with a burrow tucked under a huge moon-mushroom that glows pale silver. Madame Loopington is a very long, smooth leaf-green snake with a cream tummy, a pink bow at the tip of her tail and kind sleepy-lidded eyes; she always appears curled into clear capital letters or a question mark, never talking. Tinka Thornapple is a tiny round hedgehog with chestnut prickles, a red bow on one prickle, enormous shiny eyes and two twig drumsticks in her paws. Thudmore Bellowsett is a huge, shaggy black-and-white badger with big friendly teeth, a dented brass tuba, fluffy pink slippers and a mug of cocoa. Sound words are drawn big in the pictures.',
  scenes: [
    'A snowy wood; the child arriving at a burrow under a glowing moon-mushroom; inside, a puffy air-bed, a hot-water bottle and a knitted rug; a long green snake waving her tail.',
    'A huge shaggy badger with a tuba at the door; Loopington curled into the letters NO; the child peeking out.',
    'A teeny hedgehog with a bow and twig drumsticks blinking huge eyes; Loopington curled into YES, hearts floating up.',
    'Tinka drumming on the teapot, the shelf and Loopington’s tail; RAT-A-TAT letters bouncing round the burrow.',
    'Tinka bouncing on the air-bed; a big POP; the bed flattening with Loopington stretched on top like a ribbon.',
    'A popped hot-water bottle; a SPLOOSH of water; Loopington sitting in a puddle, slippers floating.',
    'Tinka rolling on the rug; the wool wrapped round Loopington like a stripy parcel with only her face showing.',
    'Loopington curled into an enormously long HMMMMMM that loops round the whole burrow; the child looking at the mess.',
    'Loopington curled into PLEASE GO; Tinka reading it upside down, hands on hips, a drumstick twirling.',
    'Loopington outside on her own doorstep with snow on her nose; RAT-A-TAT drifting from the warm window.',
    'Across the snow, a badger sett with a lit window and OOMPAH notes floating out; the child pointing; Loopington’s tail an exclamation mark.',
    'Thudmore at his round door in fluffy pink slippers with a mug of cocoa; Loopington curled into a small pink SORRY.',
    'Tinka drumming and Thudmore playing his tuba in a duet; music notes and snowflakes dancing together.',
    'Tinka flopped on Thudmore’s shaggy back, prickles bouncing off with little BOING marks; a door marked SPARE ROOM with a drum kit inside.',
    'Loopington back in her tidy burrow, curled into ASK FIRST in the doorway; the child reading it out.',
    'A fluffy porcupine at the door with a sweet smile; Loopington curled into a giant question mark; music notes from the badger sett in the distance.',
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
      ask: 'How should {name} welcome the tiny hedgehog: with a wave, or with a cup of acorn soup?',
      options: [
        {
          icon: '👋',
          label: 'A big wave',
          line: '{name} waves hello, and in trots the hedgehog.',
        },
        {
          icon: '🥣',
          label: 'Acorn soup',
          line: '{name} pours a cup of acorn soup, and in trots the hedgehog.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'How should {name} knock on the badger’s door: a polite little tap, or a big BOOM-BOOM?',
      options: [
        {
          icon: '🤏',
          label: 'A polite tap',
          line: '{name} knocks politely. Tap, tap.',
        },
        {
          icon: '🥁',
          label: 'A big BOOM-BOOM',
          line: '{name} knocks loudly. BOOM, BOOM!',
        },
      ],
    },
  ],
} satisfies StarterStory;
