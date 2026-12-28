import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Squeeze. “Hoo-hoo!”',
  'Squeeze… Nothing.',
  '“Batteries!” says Dad.',
  'Oh no! The voice is gone!',
  'Kitchen? No.',
  'Bath? No.',
  'Listen like an owl.',
  'Shh… “hoo… hoo…”',
  'The book tower!',
  '{name} lifts. Found it!',
  'Click. Zip.',
  '“I missed you!”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} has a toy owl. His name is Hooty. When {name} squeezes him, he talks! “Hoo-hoo! Good morning!”',
  'But today, {name} squeezes Hooty, and he doesn’t say anything. {name} squeezes him again. Nothing! Hooty lost his voice!',
  '“He needs new batteries,” says Dad. Dad always says that. He opens the little pocket on Hooty’s back.',
  'The pocket is empty! There should be a little box in there. The box makes Hooty talk. But it’s gone! They need to find it.',
  'Big sister Juno gets her notebook. “Let’s be detectives!” she says. First, they look in the kitchen. The voice box isn’t there.',
  'They look in the bath. They only see a rubber duck. They look in the garden. They only see a snail.',
  '“Owls find things by listening,” says {name}. “Let’s be like owls. Let’s be quiet and listen!”',
  'Everyone is very quiet. Shh. Then they hear a tiny sound. “…hoo… hoo…” It’s Hooty’s voice!',
  'The sound is coming from {name}’s room. It’s coming from a big pile of bedtime books!',
  '{name} picks up the books, one by one. And there it is! The voice box was under all the books!',
  'Dad puts the voice box back in Hooty’s pocket. Click! Now {name} gives Hooty a big squeeze.',
  '“Hoo-hoo! I missed you!” says Hooty. He can talk again! {name} gives him a big hug. Juno writes, “We did it!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Every morning, {name} squeezes Hooty the plush owl’s tummy, and Hooty says, “Hoo-hoo! Good morning!” Every morning. Until today.',
  'Today, {name} squeezes. Nothing. {name} squeezes harder. Still nothing. “Mum! Dad! Hooty has lost his voice!”',
  '“Batteries,” says Dad. Dad says batteries about everything: the clock, the torch, once even the toaster. He unzips Hooty’s back pocket.',
  'The pocket is empty! No batteries. No voice box. Nothing. “Oh,” says Dad. “It’s not the batteries.” Juno gasps. “A mystery!”',
  'Big sister Juno grabs her notebook. She loves being in charge. “Where did Hooty go yesterday? Kitchen first!” Under the table: a raisin and a sock.',
  'The bath? Only the rubber duck, looking guilty. The garden? Only a snail. Juno writes: NO VOICE BOX. NO IDEA.',
  '{name} remembers something. “Owls find things by listening! They can hear a mouse under the snow.” Juno nods. “Then let’s listen like owls.”',
  'Everyone goes very still. Hands behind ears, like big owl ears. Shh. Then, very faint, very muffled: “…hoo… hoo…”',
  'They follow the sound into {name}’s room. It’s coming from the bedtime book tower. {name} always asks for one more story, and one more, and one more.',
  '{name} lifts the books off, one by one: dinosaurs, rockets, a fairy tale. At the very bottom, squished flat: the little voice box!',
  'Dad pops it back into Hooty’s pocket. Click. Zip. Everyone holds their breath. {name} gives Hooty a big squeeze.',
  '“Hoo-hoo! I missed you!” {name} hugs Hooty tight. Juno writes: CASE CLOSED. Then: BOOKS GO ON THE SHELF. (Maybe.)',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Every morning, {name} squeezes the tummy of Hooty, the plush owl with one wonky eyebrow, and Hooty says, “Hoo-hoo! Good morning!” Every single morning. Until today.',
  'Today, {name} squeezes. Nothing. {name} squeezes harder, then gives a gentle shake. Still nothing. “Mum! Dad! Juno! Hooty has lost his voice!”',
  '“Batteries,” says Dad, still in his slippers. Dad says batteries about everything: the clock, the torch, once even the toaster. He unzips the little pocket on Hooty’s back.',
  'The pocket is empty! No batteries. No voice box. Nothing at all. “Oh,” says Dad, scratching his head. “It’s not the batteries.” Juno gasps. “A mystery!”',
  'Big sister Juno grabs her notebook and a pencil. She loves being in charge. “Where did Hooty go yesterday? Kitchen first!” Under the table: one raisin and one sock.',
  'The bath? Only the rubber duck, looking a bit guilty. The garden? Only a snail on a flowerpot. Juno writes in big letters: NO VOICE BOX. NO IDEA.',
  '{name} remembers something from a nature book. “Owls find things by listening! They can hear a mouse moving under the snow.” Juno nods slowly. “Then let’s listen like owls.”',
  'Everyone goes very still. Hands cupped behind ears, like big owl ears. Shh. Even Dad stops wiggling his toes. Then, very faint, very muffled: “…hoo… hoo…”',
  'They follow the sound to {name}’s room. It’s coming from the bedtime book tower. {name} always asks for one more story, and one more, and the pile just keeps growing.',
  '{name} lifts the books off, one by one: the dinosaur book, the rocket book, the fairy tale book. At the very bottom, squished flat and still whispering, is the little voice box!',
  'Dad pops it back into Hooty’s pocket. Click. Zip. Everyone holds their breath. Juno crosses her fingers. {name} gives Hooty the biggest squeeze ever.',
  '“Hoo-hoo! I missed you!” {name} hugs Hooty tight. Juno writes: CASE CLOSED. Then, underneath: BEDTIME BOOKS GO BACK ON THE SHELF. Then, smaller: (Probably.)',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Every morning, {name} squeezes the tummy of Hooty, the plush owl with one wonky eyebrow, and Hooty says, “Hoo-hoo! Good morning!” Every single morning, for years and years. Until today.',
  'Today, {name} squeezes. Nothing. {name} squeezes harder, then gives a gentle shake, then a very gentle tap on the beak. Still nothing. “Mum! Dad! Juno! Hooty has lost his voice!”',
  '“Batteries,” says Dad, still in his slippers. Dad says batteries about everything: the clock, the torch, the remote, once even the toaster, which doesn’t have any. He unzips the little pocket on Hooty’s back.',
  'The pocket is empty! No batteries. No voice box. Nothing but fluff. “Oh,” says Dad, scratching his head. “It’s not the batteries. Huh.” Juno gasps. “A mystery!”',
  'Big sister Juno grabs her notebook and a pencil. She loves being in charge. “Where did Hooty go yesterday? Kitchen first!” Under the table they find one raisin, one sock and Dad’s missing glasses.',
  'The bath? Only the rubber duck, looking a little guilty. The garden? Only a snail on a flowerpot. Juno writes in big letters: NO VOICE BOX. NO IDEA. VERY HUNGRY.',
  '{name} remembers something from a nature book. “Owls find things by listening! They can hear a mouse moving under the snow.” Juno taps her pencil, thinking. “Then let’s listen like owls.”',
  'Everyone goes very still. Hands cupped behind ears, like big owl ears. Shh. Even Dad stops wiggling his toes. Then, very faint, very muffled, like a whisper inside a pillow: “…hoo… hoo…”',
  'They follow the sound to {name}’s room. It’s coming from the tall, wobbly bedtime book tower. {name} always asks for one more story, and one more, and one more, and the pile just keeps on growing.',
  '{name} lifts the books off, one by one: the dinosaur book, the rocket book, the fairy tale book, the book about socks. At the very bottom, squished flat and still whispering, is the little voice box!',
  'Dad pops it back into Hooty’s pocket. Click. Zip. Everyone holds their breath. Juno crosses her fingers and her toes. {name} gives Hooty the biggest, gentlest squeeze ever.',
  '“Hoo-hoo! I missed you!” {name} hugs Hooty tight. Juno writes: CASE CLOSED. Then, underneath: BEDTIME BOOKS GO BACK ON THE SHELF. Then, much smaller: (Probably.) Dad says, “See? I knew it wasn’t batteries.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Every morning, {name} squeezes the soft tummy of Hooty, the plush owl with one wonky eyebrow and a patch on his wing, and Hooty says, “Hoo-hoo! Good morning!” Every single morning, for years and years. Until today.',
  'Today, {name} squeezes. Nothing. {name} squeezes harder, then gives a gentle shake, then a very gentle tap on the beak, just in case. Still nothing. Not a single hoo. “Mum! Dad! Juno! Hooty has lost his voice!”',
  '“Batteries,” says Dad, shuffling in, still in his slippers. Dad says batteries about everything: the clock, the torch, the remote, once even the toaster, which doesn’t have any. He unzips the little pocket on Hooty’s back.',
  'The pocket is empty! No batteries. No voice box. Nothing but a little fluff. “Oh,” says Dad, scratching his head. “It’s not the batteries. Huh. That’s a first.” Juno gasps, delighted. “A mystery! A real one!”',
  'Big sister Juno grabs her notebook and a pencil. She loves being in charge of things. “Where did Hooty go yesterday? Kitchen first!” Under the table they find one raisin, one sock and Dad’s missing glasses.',
  'The bath? Only the rubber duck, looking a little guilty, the way rubber ducks do. The garden? Only a snail on a flowerpot, minding its own business. Juno writes in big letters: NO VOICE BOX. NO IDEA. VERY HUNGRY.',
  '{name} remembers something from a nature book. “Owls find things by listening! Some owls can hear a mouse moving under the snow.” Juno taps her pencil on her chin, thinking hard. “Then let’s listen like owls.”',
  'Everyone goes very still. Hands cupped behind ears, like big owl ears. Shh. Even Dad stops wiggling his toes. Then, very faint, very muffled, like a whisper wrapped inside a pillow: “…hoo… hoo…”',
  'They follow the sound to {name}’s room. It’s coming from the tall, wobbly bedtime book tower by the bed. {name} always asks for one more story, and one more, and one more, and the pile just keeps on growing.',
  '{name} lifts the books off, one at a time, very carefully: the dinosaur book, the rocket book, the fairy tale book, the book about socks. At the very bottom, squished flat and still whispering, is the little voice box!',
  'Dad pops it back into Hooty’s pocket. Click. Zip. Everyone holds their breath. Juno crosses her fingers and her toes. Dad crosses his eyes, by accident. {name} gives Hooty the biggest, gentlest squeeze ever.',
  '“Hoo-hoo! I missed you!” {name} hugs Hooty tight. Juno writes: CASE CLOSED. Then, underneath: BEDTIME BOOKS GO BACK ON THE SHELF. Then, much smaller: (Probably.) Dad nods wisely. “See? I always said it wasn’t batteries.”',
];

export default {
  id: 'talking-plush-who-lost-its-voice',
  title: 'The Talking Plush Who Lost Its Voice',
  mood: 'daytime',
  genre: 'mysteries',
  voice: 'family-talk',
  touches: ['lost-lovey', 'animal-detectives'],
  blurb:
    'Hooty the plush owl says good morning every day, until today. Dad blames the batteries, big sister Juno grabs her notebook, and {name} remembers how real owls find things.',
  lesson: 'When you’re stuck, slow down and listen carefully.',
  artStyle:
    'Warm, homey colored-pencil and soft pastel drawings with cozy cross-hatching, like a well-loved family storybook: a cluttered, happy house with a sunny kitchen, a bathroom with a rubber duck, a little back garden with flowerpots, and a child’s bedroom with a towering, leaning stack of picture books by the bed. Hooty is a soft, round, caramel-brown plush owl with big felt eyes, one wonky stitched eyebrow, a patched wing and a tiny zip pocket on his back; big sister Juno has bunches, a pencil behind her ear and a spiral notebook with dramatic capital-letter notes; Dad wears tartan slippers and keeps losing his glasses. Palette of honey brown, berry red, sage green and cream. Gentle, funny and cozy.',
  scenes: [
    'The child squeezing Hooty the plush owl on the bed in the morning.',
    'The child squeezing a silent Hooty, worried.',
    'Dad in slippers unzipping Hooty’s back pocket.',
    'An empty pocket; Juno gasping with her notebook.',
    'Under the kitchen table: a raisin, a sock and Dad’s glasses.',
    'A guilty-looking rubber duck; a snail on a flowerpot.',
    'The child explaining how owls listen; a picture of an owl over snow.',
    'The whole family still, hands cupped behind their ears.',
    'A tall, wobbly tower of bedtime books by the bed.',
    'The child lifting the last book to find the flattened voice box.',
    'Dad zipping the voice box back in; everyone crossing their fingers.',
    'Hooty talking again in the child’s hug; Juno writing CASE CLOSED.',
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
      ask: 'What should {name} wear to be a detective: Dad’s big hat, or Mum’s spare glasses?',
      options: [
        {
          icon: '🎩',
          label: 'Dad’s big hat',
          line: '{name} puts on Dad’s big floppy hat. Very detective.',
        },
        {
          icon: '👓',
          label: 'Mum’s spare glasses',
          line: '{name} puts on Mum’s spare glasses. Very detective.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} listen like an owl: hands behind ears, or eyes shut tight?',
      options: [
        {
          icon: '👂',
          label: 'Hands behind ears',
          line: '{name} cups both hands behind both ears, like big owl ears.',
        },
        {
          icon: '😌',
          label: 'Eyes shut tight',
          line: '{name} shuts both eyes tight, to hear even better.',
        },
      ],
    },
  ],
} satisfies StarterStory;
