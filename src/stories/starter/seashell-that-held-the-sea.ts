import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Beach day!',
  'No sea!',
  'Where did it go?',
  'A big shell. Whoosh.',
  'The sea is inside!',
  'A lonely shell.',
  '{name} listens.',
  'We’ll visit!',
  'Pour, pour.',
  'Splash! Waves!',
  'A special rock.',
  'A tiny wave. Splish!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} goes to the beach with a bucket.',
  'But the sea is gone! Only sand.',
  'They walk across the wet sand.',
  'They find a big pink shell, humming.',
  'Inside is the whole sea, tiny!',
  'The shell is lonely. Nobody picks it.',
  '{name} holds it close and listens.',
  '“We will visit you every day!”',
  'The shell pours out the sea.',
  'The waves roll back. Boats float!',
  'They put the shell on a special rock.',
  'One tiny wave still splashes in {name}’s bucket.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s a sunny morning. {name}, Lumi and Dream run to the beach with buckets and spades.',
  'But the sea is gone! There’s only wet sand. The boats sit on the sand, and the crabs look puzzled.',
  'They walk far out across the sand, past shells and starfish, looking for the sea.',
  'There, on a rock, is a big pink shell. It hums softly. Whoosh, whoosh.',
  '{name} peeks inside. There is the whole sea, tiny, with tiny waves and tiny whales!',
  '“I’m sorry,” says the shell. “Everyone picks the pretty shells. Nobody listens to me.”',
  '{name} picks up the shell and holds it to one ear. Its sea song is beautiful.',
  '“If you let the sea go,” says {name}, “we’ll come and listen to you every single day.”',
  'The shell gives a happy sigh and tips over. Whoosh! The sea pours out, bigger and bigger.',
  'The waves roll back up the beach. The boats float. The crabs dance sideways.',
  'They put the shell on a special rock, where everyone can stop and listen.',
  '{name} visits every day. And one tiny wave stayed in {name}’s bucket. Splish, splash!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s a bright, sunny morning, and {name}, Lumi the fox and Dream the bunny race down to the beach with buckets, spades and a big striped towel.',
  'But something is very strange. The sea is gone! There’s nothing but wet sand. The fishing boats are sitting on the sand, and the crabs are scratching their heads.',
  'So they walk far out across the wet, rippled sand, past shells and starfish and puzzled seagulls, looking everywhere for the missing sea.',
  'At last, on a rock all by itself, they find a big pink shell, curly like an ice cream. It is humming softly to itself. Whoosh, whoosh, whoosh.',
  '{name} peeks carefully inside. And there, all curled up, is the whole sea, tiny! Tiny waves, tiny boats and tiny whales, spouting tiny fountains.',
  '“I’m sorry,” says the shell in a small, echoey voice. “Everyone picks up the pretty shells. Nobody ever listens to me. I just wanted the sea to stay close.”',
  '{name} picks up the shell gently and holds it to one ear. Inside, the sea sings a soft, swooshing song. It’s the most beautiful sound {name} has ever heard.',
  '“If you let the sea go home,” says {name} kindly, “we promise we’ll come and listen to you every single day.” The shell goes quiet, thinking.',
  'Then the shell gives a long, happy sigh and slowly tips over. Whoosh! The sea pours out, growing bigger and bigger and bigger as it goes.',
  'The waves roll all the way back up the beach. The fishing boats bob and float. The crabs do a happy sideways dance. The seagulls cheer.',
  'They carry the shell to a special flat rock at the edge of the beach, where everyone can stop, pick it up and listen to its song.',
  '{name} visits every day, just like the promise. And one tiny wave decided to stay in {name}’s bucket. It still splashes everybody. Splish, splash!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s a bright, sunny morning, and {name}, Lumi the fox and Dream the bunny race down to the beach with buckets, spades, a picnic and a big striped towel, ready for a day of splashing.',
  'But something is very strange. The sea is gone! There’s nothing but wet sand as far as they can see. The fishing boats are sitting on the sand, and the crabs are scratching their heads with their claws.',
  'So they walk far out across the wet, rippled sand, past shells and starfish and puzzled seagulls, looking everywhere for the missing sea. Where could a whole sea go?',
  'At last, on a rock all by itself, they find a big pink shell, curly like a scoop of ice cream. It is humming softly to itself, over and over. Whoosh, whoosh, whoosh.',
  '{name} peeks very carefully inside. And there, all curled up in the spiral, is the whole sea, tiny! Tiny waves, tiny boats and tiny whales, spouting tiny fountains.',
  '“I’m sorry,” says the shell in a small, echoey voice. “Everyone always picks up the pretty shells. Nobody ever listens to me. I just wanted the sea to stay close, so I wouldn’t be lonely.”',
  '{name} picks up the shell gently and holds it to one ear. Inside, the sea sings a soft, swooshing, whispering song. It’s the most beautiful sound {name} has ever heard.',
  '“If you let the sea go home,” says {name} kindly, “we promise we’ll come and listen to you every single day. You won’t be lonely anymore.” The shell goes quiet, thinking it over.',
  'Then the shell gives a long, happy sigh and slowly tips over onto its side. Whoosh! The sea pours out, growing bigger and bigger and bigger as it flows gently back across the sand.',
  'The waves roll all the way back up the beach, sparkling. The fishing boats bob and float again. The crabs do a happy sideways dance, and the seagulls cheer.',
  'They carry the shell to a special flat rock at the edge of the beach, where everyone who passes can stop, pick it up and listen to its swooshing song.',
  '{name} visits every single day, just as promised. And one tiny wave decided to stay behind in {name}’s bucket. It still splashes everybody when they least expect it. Splish, splash!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s a bright, sunny morning, the kind that smells of salt and sunscreen, and {name}, Lumi the fox and Dream the bunny race down to the beach with buckets, spades, a picnic and a big striped towel, ready for a whole day of splashing.',
  'But something is very, very strange. The sea is gone! There’s nothing but wet, shiny sand as far as they can see. The fishing boats are sitting on the sand, tipped over sideways, and the crabs are scratching their heads with their claws.',
  'So they walk far, far out across the wet, rippled sand, past shells and starfish and puzzled seagulls standing on one leg, looking everywhere for the missing sea. After all, where could a whole sea possibly go?',
  'At last, on a rock all by itself, they find a big pink shell, curly like a scoop of strawberry ice cream. It is humming softly to itself, over and over again, the way someone hums when they’re trying not to feel sad. Whoosh, whoosh, whoosh.',
  '{name} kneels down and peeks very carefully inside. And there, all curled up in the spiral, is the whole sea, tiny! Tiny waves rolling, tiny boats bobbing and tiny whales, no bigger than peas, spouting tiny fountains.',
  '“I’m sorry,” says the shell in a small, echoey voice. “Everyone always picks up the pretty shells, the shiny ones. Nobody ever stops to listen to me. I just wanted the sea to stay close to me, so I wouldn’t be so lonely.”',
  '{name} picks up the shell very gently and holds it to one ear. Inside, the sea sings a soft, swooshing, whispering song, rising and falling like someone breathing. It’s the most beautiful sound {name} has ever, ever heard.',
  '“If you let the sea go home,” says {name} kindly, “we promise we’ll come and listen to you every single day. Then you won’t be lonely anymore.” The shell goes very quiet, thinking it over for a long moment.',
  'Then the shell gives a long, happy sigh and slowly tips over onto its side. Whoosh! The sea pours out of the spiral, growing bigger and bigger and bigger as it flows gently back across the sand, to where it belongs.',
  'The waves roll all the way back up the beach, sparkling in the sunshine. The fishing boats bob up and float again. The crabs do a happy sideways dance, clacking their claws, and the seagulls cheer from the sky.',
  'Together, they carry the shell to a special flat rock at the edge of the beach and set it down carefully. Now everyone who passes can stop, pick it up, hold it to their ear and listen to its swooshing song.',
  '{name} visits every single day, just as promised. And here’s the funny thing: one tiny wave decided to stay behind in {name}’s bucket. It still lives there, and it still splashes everybody when they least expect it. Splish, splash!',
];

export default {
  id: 'seashell-that-held-the-sea',
  title: 'The Seashell That Held the Sea',
  mood: 'daytime',
  genre: 'magic',
  blurb:
    'You race down to the beach for a day of splashing, but the sea is gone! The boats are sitting on the sand and the crabs are scratching their heads. Then you find a big pink shell, humming to itself.',
  lesson:
    'Listening to someone who feels left out can change everything, for them and for everyone.',
  artStyle:
    'Bright, magical seaside picture-book art in sunny watercolor and gouache with playful exaggerated scale: a beach with the sea vanished, fishing boats tipped on wet rippled sand, puzzled crabs scratching their heads, seagulls on one leg, a big curly pink shell like a scoop of ice cream on a lonely rock, a whole tiny sea inside the shell with pea-sized whales spouting, the sea pouring back out in a huge swooshing wave, a single tiny wave splashing in a bucket. Turquoise, sandy gold, coral pink and white foam. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Sunny, wondrous and warm.',
  scenes: [
    'A sunny morning; the child, Lumi the orange fox and Dream the white bunny racing to the beach with buckets and spades.',
    'The beach with no sea: boats tipped on wet sand, crabs scratching their heads.',
    'The friends walking far out across rippled sand past starfish and puzzled seagulls.',
    'A big curly pink shell on a lonely rock, humming.',
    'Close-up inside the shell: a whole tiny sea with tiny waves, boats and pea-sized whales.',
    'The shell speaking in a small voice, looking lonely.',
    'The child holding the shell to one ear, eyes closed, listening.',
    'The child making a kind promise to the shell.',
    'The shell tipping over; the sea pouring out and growing huge.',
    'Waves rolling back up the beach; boats floating, crabs dancing, seagulls cheering.',
    'The shell placed on a special flat rock where people stop to listen.',
    'A single tiny wave splashing everyone from the child’s bucket.',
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
      ask: 'Who should {name} ask for help finding the sea: a crab, or a seagull?',
      options: [
        {
          icon: '🦀',
          label: 'A crab',
          line: '“Have you seen the sea?” {name} asks a crab. The crab points a claw: that way!',
        },
        {
          icon: '🐦',
          label: 'A seagull',
          line: '“Have you seen the sea?” {name} asks a seagull. It flaps off to show them the way.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} say about the shell’s song: “It sounds like a lullaby,” or “It sounds like a giant breathing”?',
      options: [
        {
          icon: '🎶',
          label: '“Like a lullaby”',
          line: '“It sounds like a lullaby,” whispers {name}. The shell glows a happy pink.',
        },
        {
          icon: '🐋',
          label: '“Like a giant breathing”',
          line: '“It sounds like a gentle giant breathing,” whispers {name}. The shell giggles.',
        },
      ],
    },
  ],
} satisfies StarterStory;
