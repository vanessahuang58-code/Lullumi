import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Curly-curl!',
  'SPLOSH! Phew!',
  'Hang on, {name}!',
  'Curly-curl!',
  'Curly-curl, curly-curl!',
  'No fibs!',
  'Sandbar.',
  'Curly-curl!',
  'Jump it here!',
  'Wiggle. Waggle.',
  'Hop! Straight!',
  'Clap, clap!',
  'Hop on!',
  'True songs.',
  'Bunk. Yawn.',
  'Goodnight, Rocco.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Rocco’s a monkey. “I jumped twelve barrels!” he says. It’s not true! When he fibs, his tail goes curly-curl!',
  '“Watch me!” he says, and he jumps on the boat. SPLOSH! He falls off! He lands on a dolphin.',
  'The dolphin is Coralie. {name} is on her back too! “Hang on!” she says. She’s taking them home.',
  '“I’m the captain of seven ships!” says Rocco. That’s a fib too. Curly-curl goes his tail!',
  '“Do you know Shinglesnap Point?” asks Coralie. “Yes! He’s my best friend!” says Rocco. Curly-curl!',
  '“It’s not a person! It’s a beach!” laughs Coralie. “I can’t carry you if you fib. Fibs are too heavy.”',
  'So she lets him off on some sand in the sea. {name} gets off too, so Rocco won’t be alone.',
  'An old turtle wakes up. “I jumped twelve barrels!” Rocco tells her. Curly-curl goes his tail!',
  '“Here’s a little rock,” says the turtle. “Show me! Jump over it right here.” Uh-oh!',
  'The crabs all come to watch. Rocco wiggles. But he doesn’t jump. His tail curls and curls.',
  '“Do you want the truth?” says Rocco. “I can only hop this far.” Hop! And his tail goes straight!',
  'The crabs all clap! “A little hop that’s true is better than a big fib,” says the turtle.',
  'Coralie comes back. “You told the truth!” she says. “That’s not heavy at all. Hop on!”',
  'They ride home over the sea. Rocco sings songs, and they’re all true now. He says, “I like figs. I snore.”',
  'Now Rocco’s in bed. Look at his tail! It isn’t curly at all. It’s straight.',
  'That’s because he told the truth. Goodnight, Rocco. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The ferry bobs home under the moon. “I leapt twelve barrels!” says Rocco. Curly-curl, curly-curl, a fib makes Rocco’s tail go curl!',
  '“Watch this!” cries Rocco, up on the rail. SPLOSH! He lands on a dolphin, tail and all. Phew!',
  'It’s Coralie the dolphin, star-speckled and sleek, and {name} is riding along. “Hang on to my fin!”',
  '“I’m captain of seven ships!” Rocco boasts. Curly-curl, curly-curl, a fib makes Rocco’s tail go curl!',
  '“Do you know Shinglesnap Point?” asks Coralie. “He’s my best friend! We have tea!” His tail curls tight as can be.',
  '“Shinglesnap Point is a beach!” laughs Coralie. “I can carry you, Rocco, but fibs are too heavy for me.”',
  'She sets Rocco down on a sandbar. {name} hops down too, so Rocco won’t be alone.',
  'Auntie Shellbright the turtle wakes. “I leapt barrels, a dozen!” Curly-curl, curly-curl, a fib makes Rocco’s tail go curl!',
  'Auntie points at a little rock. “Here is the rock, Rocco. No need to go far. Jump it right here.”',
  'The crabs line up. Rocco wiggles. Rocco waggles. He doesn’t jump. His tail curls and curls.',
  '“The truth?” says Rocco. “I can hop this far.” Hop! And his tail goes as straight as a star.',
  'The crabs clap. “A small, true hop beats a big fib,” says Auntie. Now Rocco tells only true things.',
  'Back swims Coralie. “I heard you,” she clicks. “True words are light! Hop on, you two!”',
  'Home over the sea, Rocco strums his banjo and says true things: “I like figs. I snore.”',
  'At the dock, Rocco curls up in his bunk. His tail hangs as straight as a string.',
  'No curly-curl now. Straight and true, straight and true. Goodnight, Rocco, and {name} too.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'The ferry bobs home by the light of the moon. Rocco the monkey boasts loud as a loon: “I leapt twelve barrels!” Curly-curl, curly-curl, a fib makes Rocco’s tail go curl!',
  '“Watch this!” cries Rocco, up on the rail, with a wiggle, a wobble, a whirl of his tail. SPLOSH! Down he tumbles… right onto a dolphin. Phew!',
  'It’s Coralie Moonfin, star-speckled and sleek, and {name} is riding, with spray on one cheek. “Hold tight,” Coralie clicks. “Hang on to my fin.”',
  'But Rocco can’t help it. He puffs out his chest: “I’m captain of seven great ships! I’m the best!” Curly-curl, curly-curl, a fib makes Rocco’s tail go curl!',
  '“Then you know Shinglesnap Point?” Coralie hums. “Know HIM?” Rocco crows. “We’re the best of chums! We have tea every Tuesday, with seaweed pie!” And his tail curls so tight it could spring to the sky.',
  '“Shinglesnap Point is a BEACH! It can’t drink tea or say hi. I carry the small and I carry the tall, but fibs are too heavy to carry at all.”',
  'So she glides to a sandbar, all silver and still. Rocco slides off with a bump and a spill. {name} hops down too, so Rocco won’t be alone.',
  'Up blinks Auntie Shellbright, the turtle. Rocco boasts: “I’m the greatest of jumpers! I leapt barrels, a dozen!” Curly-curl, curly-curl, a fib makes Rocco’s tail go curl!',
  'Auntie Shellbright points with her flipper at a little round rock, about as big as a slipper. “Here is the rock, Rocco. Jump it right here.”',
  'The crabs line up in a sleepy row. Rocco stares at the rock. He wiggles. He waggles. He doesn’t jump. His tail is a spiral, curled curl over curl.',
  'Rocco looks at his toes. “The truth? Not that high. I can hop about… this far.” And he hops, just a bit, and his tail goes as straight as a candle that’s lit.',
  'The crabs clap their claws. Auntie Shellbright says, “There! A small, true hop beats a big fib, anywhere.” Then Rocco tells more, and it all comes out true.',
  'Back swims Coralie, her speckles aglow. “True words are as light as a bubble, you know. Hop on, both of you. You’re as light as a pea!”',
  'Home through the hush of the starry night sea, Rocco strums his small banjo and says only true things: “I like figs. I snore. I fell off a ferry. I won’t anymore.”',
  'The ferry dock glimmers. The lanterns burn low. Rocco curls in his bunk, all cosy and slow, his tail hanging straight, like a long piece of string.',
  'The moon tucks the bay in. The crabs snore below. No curly-curl now, not a twist, not a twirl. Straight and true, straight and true… goodnight, Rocco, and {name} too.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'The night ferry bobs over Hush Bay to a tune. Rocco the monkey shows off to the moon: “At Leapington Fair, I leapt barrels, a dozen!” Curly-curl, curly-curl, a fib makes Rocco’s tail go curl!',
  '“Watch this!” cries Rocco, up on the rail, with a wiggle, a wobble, a whirl of his tail. Then SPLOSH! Down he tumbles, kersplish and kersplew… right onto a dolphin! Phew, phew, phew!',
  'The dolphin is Coralie, star-speckled and sleek, and {name} is riding, salt spray on one cheek. “Hold tight, little monkey,” she clicks with a grin. “I’ll carry you home if you hang on my fin.”',
  'But Rocco can’t help it. He puffs out his chest: “I’m captain of SEVEN great ships! I’m the best!” His tail starts to twist in a curly-cue swirl. Curly-curl, curly-curl, a fib makes Rocco’s tail go curl!',
  '“Then you must know Shinglesnap Point,” Coralie hums. “Know HIM?” Rocco crows. “We’re the very best chums! We have tea every Tuesday, with seaweed pie!” And his tail curls so tight it could spring to the sky.',
  '“Shinglesnap Point is a BEACH!” Coralie laughs at the sky. “A beach can’t drink tea, and a beach can’t say hi. I carry the small and I carry the tall, but fibs are too heavy to carry at all.”',
  'So she glides to a sandbar, all silver and still, and Rocco slides off with a bump and a spill. Then {name} hops down too, so Rocco won’t be alone, where small crabs are snoozing, each one on a stone.',
  'Up blinks a turtle, old Auntie Shellbright. Rocco puffs up his chest in the silvery light: “I’m the greatest of jumpers! I leapt barrels, a dozen!” Curly-curl, curly-curl, a fib makes Rocco’s tail go curl!',
  'Auntie Shellbright smiles, and she points with her flipper at one little rock, about as big as a slipper. “No need to go back to that fair far away. Here is the rock, Rocco. Jump it today.”',
  'The crabs all wake up, and they line up in a row. Rocco stares at the rock. He bends down low… He wiggles. He waggles. No jump, not a twirl. His tail is a spiral, curled curl over curl.',
  'Rocco looks at his toes, and he lets out a sigh. “The truth? I can’t jump twelve barrels. Not high. I can hop about… this far.” And he hops, just a bit, and his tail goes as straight as a candle that’s lit.',
  'The crabs clap their claws, and Auntie Shellbright says, “There! A small, true hop beats a big fib, anywhere.” Then Rocco tells more, and it all comes out true: “I’ve never seen Leapington. I can’t sail a canoe.”',
  'Splish! Back swims Coralie, her speckles aglow. “I heard you,” she clicks, “from the water below. True words are as light as a bubble, you see. Hop on, both of you. You’re as light as a pea!”',
  'Home through the hush of the starry night sea, Rocco strums his small banjo, as soft as can be. He says only true things: “I like figs. I snore. I once fell off a ferry. I won’t anymore.”',
  'The ferry dock glimmers. The lanterns burn low. Rocco curls in his bunk, all cosy and slow. His tail, long and straight, hangs down like a string, as he hums a true lullaby: “Goodnight, everything.”',
  'The moon tucks the bay in. The waves whisper low. The crabs and the turtle are snoring below. No curly-curl now, not a twist, not a twirl. Straight and true, straight and true… goodnight, Rocco, and {name} too.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'The night ferry bobs over Hush Bay to a tune, and Rocco Fibbleton shows off to the moon: “At Leapington Fair, I leapt barrels, a dozen!” (He didn’t. He fibbed to a seagull’s first cousin.) Curly-curl, curly-curl, a fib makes Rocco’s tail go curl!',
  '“Watch this!” cries Rocco, and he springs on the rail, with a wiggle, a wobble, a whirl of his tail. He bows to the stars and he waves to the crew… then SPLOSH! Down he tumbles, kersplish and kersplew… right onto a dolphin! Phew!',
  'The dolphin is Coralie Moonfin, star-speckled and sleek, and {name} is riding along, with salt spray on one cheek. “Hold tight, little monkey,” she clicks with a grin. “I’ll carry you both home, if you hang on my fin.”',
  'But Rocco can’t help it. He puffs out his chest: “I’m captain of SEVEN great ships! I’m the best!” His tail starts to twist in a curly-cue swirl. Curly-curl, curly-curl, a fib makes Rocco’s tail go curl!',
  '“Then you must know Shinglesnap Point,” Coralie hums. “Know HIM?” Rocco crows. “We’re the very best chums! We have tea every Tuesday, with seaweed pie!” And his tail curls so tight it could spring to the sky.',
  '“Shinglesnap Point is a BEACH!” Coralie laughs at the sky. “A beach can’t drink tea, and a beach can’t say hi. I carry the small and I carry the tall, but fibs are too heavy. I can’t carry those at all.”',
  'So she glides to a sandbar, all silver and still, and Rocco slides off with a bump and a spill. Then {name} hops down too, so Rocco won’t be alone, where small crabs are snoozing, each one on a stone.',
  'Up blinks a turtle, old Auntie Shellbright, with barnacle freckles that shine in the night. Rocco puffs up his chest: “I’m the greatest of jumpers! I leapt barrels, a dozen!” Curly-curl, curly-curl, a fib makes Rocco’s tail go curl!',
  'Auntie Shellbright smiles, and she points with her flipper at one little rock, not much bigger than a slipper. “No need to go back to that fair far away. Here is the rock, Rocco. Jump it, right here, today.”',
  'The crabs all wake up, and they line up in a row. Rocco stares at the rock. He bends down… nice and low… He wiggles. He waggles. He doesn’t jump, not a twirl. His tail is a spiral, curled curl over curl.',
  'Rocco looks at his toes, and he lets out a sigh. “The truth? I can’t jump twelve barrels. Not high. I can hop about… this much.” And he hops, just a bit, and his tail goes as straight as a candle that’s lit.',
  'The crabs clap their claws, and Auntie Shellbright says, “There! A small, true hop beats a big fib, anywhere.” Then Rocco tells more, and it all comes out true: “I’ve never seen Leapington. I can’t sail a canoe.”',
  'Splish! Back swims Coralie, her speckles aglow. “I heard you,” she clicks, “from the water below. True words are as light as a bubble, you see. Hop on, both of you. You’re as light as a pea!”',
  'Home through the hush of the starry night sea, Rocco strums his small banjo, as soft as can be. He says only true things: “I like figs. I snore. I once fell off a ferry. I won’t anymore.”',
  'The ferry dock glimmers. The lanterns burn low. Rocco curls in his bunk, all cosy and slow. His tail, long and straight, hangs down like a string, as he hums a true lullaby: “Goodnight, everything.”',
  'The moon tucks the bay in. The waves whisper low. The crabs and the turtle are snoring below. No curly-curl now, not a twist, not a twirl. Straight and true, straight and true… goodnight, Rocco, and {name} too.',
];

export default {
  id: 'rocco-fibbleton-leapt-twelve-barrels',
  title: 'Rocco Fibbleton Leapt Twelve Barrels (Curly-Curl!)',
  mood: 'bedtime',
  genre: 'fablesTruth',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'slow-down'],
  source: {
    tale: 'The Monkey and the Dolphin + The Boasting Traveler',
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'Rocco the monkey has leapt twelve barrels, captained seven ships and has tea with Shinglesnap Point every Tuesday. Funny how his tail curls up every time he says so. A bouncy bedtime rhyme for {name} to shout along with: “Curly-curl, curly-curl!”',
  lesson: 'Boasting and fibs always get found out, and a small true thing beats a big made-up one.',
  artStyle:
    'Dreamy watercolor on rough cotton paper with soft blooms and salt-sprinkle textures for the starry sky and sea spray, finished with fine white-gel-pen highlights for moonlight on the water. Palette of deep ink blue, teal, seafoam, pearly silver and warm lantern gold, getting darker and quieter page by page toward bedtime. Setting: Hush Bay at night under a big moon, a small round wooden night ferry strung with lanterns, a silver sandbar with sleepy little crabs each curled on its own stone, and a glimmering ferry dock with bunks under the stars. Rocco Fibbleton is a small brown monkey with a cream face, a blue-and-white stripy sea shirt and a little banjo on a strap; his long tail curls into a tight spiral every time he fibs and hangs perfectly straight when he tells the truth (draw this the same way every time, it is the book’s running visual gag). Coralie Moonfin is a sleek silver-grey dolphin with tiny glowing speckles along her back like stars, and a wide, kind grin. Auntie Shellbright is an old green sea turtle with a domed shell spotted with pale barnacle freckles and a knowing smile. The child rides on Coralie’s back. Calm, funny and cosy; the sea is always gentle, nothing scary.',
  scenes: [
    'The lantern-lit night ferry on Hush Bay under a big moon; Rocco in his stripy shirt boasting to a seagull, his tail curling into a spiral.',
    'Rocco up on the ferry rail mid-wobble, bowing to the stars; then landing with a soft splosh right on a dolphin’s back.',
    'Coralie the star-speckled dolphin gliding through calm water, the child riding along, Rocco clinging to her fin.',
    'Rocco puffing out his chest with a thought bubble of seven grand ships; his tail curling again.',
    'Rocco crowing about his “best chum” Shinglesnap Point, a thought bubble of a tea party; his tail curled so tight it looks like a spring.',
    'Coralie laughing at the sky, a little inset picture showing Shinglesnap Point is just a pebbly beach.',
    'Coralie gently sliding Rocco onto a silver sandbar; the child hopping down beside him; tiny crabs asleep on stones.',
    'Old Auntie Shellbright the turtle blinking awake; Rocco boasting again with his tail spiralling.',
    'Auntie Shellbright pointing a flipper at one small slipper-sized rock.',
    'A row of sleepy crabs watching; Rocco crouched at the rock, wiggling, not jumping; tail a tight spiral.',
    'Rocco doing one small honest hop; his tail springing perfectly straight.',
    'The crabs clapping their claws; Auntie Shellbright beaming; Rocco telling true things, tail still straight.',
    'Coralie swimming back with glowing speckles; the child and Rocco climbing aboard.',
    'Riding home over the starry sea; Rocco softly strumming his banjo, singing true things.',
    'The glimmering ferry dock; Rocco tucked in a bunk, tail hanging straight like a string.',
    'The quiet moonlit bay; crabs and turtle snoring; everyone asleep; one straight tail peeking from a blanket.',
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
      ask: 'Rocco’s tail is curling again! How should {name} tell Coralie: whisper in her ear, or point at the tail?',
      options: [
        {
          icon: '🤫',
          label: 'Whisper to Coralie',
          line: '{name} whispers to Coralie about the curly tail.',
        },
        {
          icon: '👉',
          label: 'Point at the tail',
          line: '{name} points at the curly tail.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} ask Rocco: “How far can you really jump?” or “Shall we jump together?”',
      options: [
        {
          icon: '❓',
          label: 'How far, really?',
          line: '“How far can you really jump?” asks {name}.',
        },
        {
          icon: '🤝',
          label: 'Jump together',
          line: '“Shall we jump together?” asks {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
