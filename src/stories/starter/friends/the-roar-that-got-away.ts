import type { PageTexts, StarterStory } from '../types';

// Rory’s roar is a character of its own: it wakes up, runs off and causes
// trouble, until Rory learns to breathe it home and send it where it’s needed.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Rory has a BIG roar.',
  'Rory is gentle. His roar sleeps.',
  'Picnic time with {name}!',
  'A bee! ROAR! It got away!',
  'Hats fly! Birds fly!',
  'Sploosh! Frogs jump!',
  'Rory is sad. “I’m not scary.”',
  'Mochi says, “Breathe.”',
  'In… out. {name} breathes too.',
  'The roar comes home.',
  'Where is Maple?',
  '“Rory, your roar!”',
  'ROAR! Over the hill!',
  'Maple hears it!',
  'Maple is home! Hug!',
  'See you tomorrow, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Rory the lion. He has a very BIG roar. Sometimes it gets out when he doesn’t want it to.',
  'Most days, the roar sleeps inside him, like a cat. Rory is a gentle lion. He likes flowers and naps.',
  'But if something surprises Rory, the roar wakes up! Today there is a big picnic. {name} is there, and so is Maple the red panda.',
  'A bee lands on Rory’s nose. Rory jumps! ROOOAAR! Out comes the roar, and it gets away!',
  'The roar is so big that it bounces across the grass all by itself, like a ball! It knocks off hats. It scares the birds, and they fly up.',
  '“Come back!” calls Rory. But the roar rolls down the hill and falls in the pond. Sploosh!',
  'Rory is sad. “Everyone thinks I’m scary,” he says. “But it’s just my roar that’s scary. I’m not scary inside.”',
  'Mochi the panda sits next to him. “When my feelings get big, I do belly breaths,” she says. “Breathe in, like you smell a flower. Breathe out, like you blow out a candle.”',
  'Rory breathes in and out, very slowly. {name} does it too. Far away, the roar stops bouncing. It listens.',
  'Rory feels calm now, so his roar feels calm too. It comes back up the hill, small and quiet, and curls up in his fur.',
  'The sun goes down, and it’s time to go home. But where is Maple? Maple is lost in the tall, tall grass!',
  '“Maple!” everyone calls. But they aren’t loud enough. Maple can’t hear them. Then {name} looks at Rory. “Rory! Use your roar!”',
  'Rory takes a big belly breath. ROOOAAR! This time, the roar goes just where he wants it to go. It goes over the grass and over the hill.',
  'Far away, Maple hears it. “That’s Rory!” Maple walks and walks to where the sound is, all the way back to the picnic.',
  '“Thank you, Rory!” says Maple. “Your roar isn’t scary. It helped me find my way back!” Rory smiles a big smile.',
  'That night, the roar curls up inside Rory and goes to sleep. See you tomorrow, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Rory the lion has a roar. Not a little roar. A BIG one. And it does not always stay where it belongs.',
  'Most days, the roar sleeps in Rory’s chest, curled up like a cat. Rory is a gentle lion. He likes daisies and sunny naps, and his big mane is always full of grass seeds.',
  'But when Rory is surprised, the roar wakes up. Today is the Grassland Picnic. Everyone is coming, and {name} is there too!',
  'Everyone is having a lovely time. Then a bee lands right on Rory’s nose. Rory jumps. And out it comes: ROOOAAR! The roar gets away!',
  'It bounces across the grass. It knocks the hats off three giraffes. It sends the birds whooshing up. It shakes the plums out of the tree. Bonk, bonk, bonk.',
  '“Come back!” calls Rory. The roar does not come back. It rolls down the hill and into the pond: SPLOOSH! Every frog jumps out at once.',
  'Rory sits down. His ears droop. “Everyone thinks I’m scary,” he says. “But it’s just my roar. I’m not scary inside.” He hides his face in his mane. A butterfly flies out of it.',
  'Mochi the panda sits down next to him. “When my feelings get big,” she says, “I do belly breaths. In, like smelling a flower. Out, like blowing out a candle.”',
  'Rory tries. {name} tries too. In… out. In… out. Rory’s tummy goes up and down. Far away, the roar stops bouncing. It listens.',
  'In… out. Slowly, the roar rolls back up the hill, smaller and quieter, and curls up in Rory’s mane like a sleepy kitten. Rory pats it. “There you are.”',
  'The sun goes down. Time to go home. But where’s Maple? The red panda went looking for berries in the tall grass. Now the grass is taller than everyone, and it’s getting dark.',
  '“Maple!” everyone calls. But their voices are too small. The tall grass swallows them up. Then {name} looks at Rory. “Rory,” says {name}. “Your roar!”',
  'This time, the roar doesn’t run away. It goes exactly where Rory sends it: across the grass and over the hill. A lion’s roar can be heard five miles away!',
  'Far away, in the tall grass, Maple hears it. “That’s Rory!” Maple follows the sound, step by step, all the way back to the picnic blanket.',
  '“Thank you, Rory,” says Maple, with a big hug. “Your roar isn’t scary. It’s a roar that brings friends home.” Rory smiles his biggest smile.',
  'That night, the roar curls up in Rory’s chest and purrs. Rory takes one more belly breath, just because he likes it. See you tomorrow, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Rory the lion has a roar. Not a little roar. Not a medium roar. A BIG one. And it does not always stay where it belongs.',
  'Most days, the roar sleeps quietly in Rory’s chest, curled up like a cat. Rory is a gentle lion. He likes daisies and sunny naps, and his big golden mane is always full of grass seeds and the occasional lost sock.',
  'But when Rory is surprised, the roar wakes up. And it gets away. Today is the Grassland Picnic. Everyone is coming, and {name} is there too!',
  'Everyone is having a lovely time. Then a bee lands right on the tip of Rory’s nose. Rory jumps. And out it comes: ROOOAAAR! The roar gets away!',
  'It bounces across the grass like a big rubber ball. It knocks the hats off three giraffes. It sends the birds whooshing up into the sky. It shakes every plum out of the plum tree. Bonk, bonk, bonk.',
  '“Come back!” calls Rory. The roar does not come back. It rolls all the way down the hill and into the pond: SPLOOSH! Every single frog jumps out at once.',
  'Rory sits down. His ears droop. “Everyone thinks I’m scary,” he says quietly. “But it’s just my roar. I’m not scary inside.” He hides his face in his mane. A butterfly flies out of it.',
  'Mochi the panda sits down next to him. “When my feelings get big,” she says, “I do belly breaths. Breathe in, like smelling a flower. Breathe out, like blowing out a birthday candle.”',
  'Rory tries it. {name} tries it too. In… out. In… out. Rory’s round tummy goes up and down, up and down. Far away, the roar stops bouncing. It listens.',
  'In… out. Slowly, the roar rolls back up the hill, smaller and quieter, and curls up in Rory’s mane like a sleepy kitten. Rory pats it gently. “There you are.”',
  'The sun goes down. Time to go home. But where’s Maple? The red panda went looking for berries in the tall grass. Now the grass is taller than everyone, and it’s getting dark fast.',
  '“Maple!” everyone calls. “MAPLE!” But their voices are too small. The tall grass swallows them right up. Then {name} looks at Rory. “Rory,” says {name}. “Your roar!”',
  'This time, the roar doesn’t run away. It goes exactly where Rory sends it: across the grass, over the hill and far beyond. A lion’s roar can be heard five whole miles away!',
  'Far away, in the tall, dark grass, Maple hears it. “That’s Rory!” Maple follows the sound, step by step, all the way back to the picnic blanket and the friends.',
  '“Thank you, Rory,” says Maple, with a great big hug. “Your roar isn’t scary at all. It’s a roar that brings friends home.” Rory smiles the biggest smile he has ever smiled.',
  'That night, the roar curls up in Rory’s chest and purrs like a kitten. Rory takes one more belly breath, in and out, just because he likes it now. See you tomorrow, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Rory the lion has a roar. Not a little roar. Not a medium roar. A BIG one, the biggest in the Golden Grasslands. And it does not always stay where it belongs.',
  'Most days, the roar sleeps quietly in Rory’s chest, curled up like a cat in the sun. Rory is a gentle lion. He likes daisies and long sunny naps, and his big golden mane is always full of grass seeds, twigs and the occasional lost sock.',
  'But when Rory is surprised, or excited, or a bit too happy, the roar wakes up. And it gets away. Today is the Grassland Picnic. Everyone is coming, and {name} is there too!',
  'Everyone is having a lovely time on the big blanket. Then a buzzy bee lands right on the tip of Rory’s nose. Rory jumps. And out it comes: ROOOAAAR! The roar gets away!',
  'It bounces across the grass like a big rubber ball. It knocks the hats off three giraffes. It sends the birds whooshing up into the sky. It shakes every plum out of the plum tree. Bonk, bonk, bonk. “Sorry!” calls Rory.',
  '“Come back!” calls Rory. The roar does not come back. It rolls all the way down the hill and into the pond: SPLOOSH! Every single frog jumps out at once and looks very offended.',
  'Rory sits down in the grass. His ears droop. “Everyone thinks I’m scary,” he says quietly. “But it’s just my roar. I’m not scary inside. Not one bit.” He hides his face in his mane. A butterfly flies out of it.',
  'Mochi the panda sits down next to him. “When my feelings get too big,” she says softly, “I do belly breaths. Breathe in slowly, like smelling a flower. Breathe out slowly, like blowing out a birthday candle.”',
  'Rory tries it. {name} tries it too. In… out. In… out. Rory’s round tummy goes up and down, up and down. Far away, at the bottom of the hill, the roar stops bouncing. It listens.',
  'In… out. Slowly, the roar rolls back up the hill, smaller and quieter with every breath, and curls up in Rory’s mane like a sleepy kitten. Rory pats it gently. “There you are.”',
  'The sun goes down, orange and pink. Time to go home. But where’s Maple? The red panda went looking for berries in the tall grass. Now the grass is taller than everyone, and it’s getting dark very fast.',
  '“Maple!” everyone calls. “MAPLE!” But their voices are too small. The tall grass swallows them right up. Then {name} looks at Rory, and has an idea. “Rory,” says {name}. “Your roar!”',
  'This time, the roar doesn’t run away. It goes exactly where Rory sends it: across the grass, over the hill and far beyond, strong and steady. A lion’s roar can be heard five whole miles away!',
  'Far away, in the tall, dark grass, Maple hears it, loud and clear. “That’s Rory!” Maple follows the sound, step by step, all the way back to the picnic blanket and the waiting friends.',
  '“Thank you, Rory,” says Maple, with a great big hug. “Your roar isn’t scary at all. It’s a roar that brings friends home.” Rory smiles the biggest smile he has ever smiled, and Maple gets a bit stuck in his mane.',
  'That night, the roar curls up in Rory’s chest and purrs like a kitten. Rory takes one more belly breath, in and out, just because he likes it now. The stars come out over the grass. See you tomorrow, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Rory the lion has a roar. Not a little roar. Not a medium roar. A BIG one, the biggest in all of the Golden Grasslands. And, to be perfectly honest, it does not always stay where it belongs.',
  'Most days, the roar sleeps quietly in Rory’s chest, curled up like a cat in a patch of sun. Rory is a gentle lion. He likes daisies and long sunny naps, and his big golden mane is always full of grass seeds, twigs, feathers and the occasional lost sock.',
  'But when Rory is surprised, or excited, or a bit too happy all at once, the roar wakes up. And it gets away. Today is the Grassland Picnic. Everyone is coming, and {name} is there too!',
  'Everyone is having a lovely time on the big checkered blanket. Then a buzzy bee lands right on the tip of Rory’s nose. Rory jumps a whole foot in the air. And out it comes: ROOOAAAR! The roar gets away!',
  'It bounces across the grass like a big rubber ball. It knocks the hats off three giraffes. It sends the birds whooshing up into the sky in a flutter. It shakes every plum out of the plum tree. Bonk, bonk, bonk. “Sorry!” calls Rory. “Sorry, sorry!”',
  '“Come back!” calls Rory. The roar does not come back. It rolls all the way down the hill and straight into the pond: SPLOOSH! Every single frog jumps out at once and sits on the bank looking very offended.',
  'Rory sits down in the long grass. His ears droop. “Everyone thinks I’m scary,” he says quietly. “But it’s just my roar. I’m not scary inside. Not even one bit.” He hides his face in his mane. A butterfly flies out of it, looking surprised.',
  'Mochi the panda sits down next to him, very close. “When my feelings get too big,” she says softly, “I do belly breaths. Breathe in slowly, like smelling a flower. Breathe out slowly, like blowing out a birthday candle. Want to try?”',
  'Rory tries it. {name} tries it too. In… out. In… out. Rory’s round tummy goes up and down, up and down, slow as a wave. Far away, at the bottom of the hill, the roar stops bouncing. It listens.',
  'In… out. Slowly, the roar rolls back up the hill, smaller and quieter with every breath, and curls up in Rory’s mane like a sleepy kitten. Rory pats it gently with one big paw. “There you are.”',
  'The sun goes down, orange and pink and gold. Time to go home. But where’s Maple? The red panda went looking for berries in the tall grass. Now the grass is taller than everyone, and it’s getting dark very, very fast.',
  '“Maple!” everyone calls. “MAPLE!” But their voices are much too small. The tall grass swallows them right up. Then {name} looks at Rory, and has an idea that makes everyone gasp. “Rory,” says {name}. “Your roar!”',
  'This time, the roar doesn’t run away. It goes exactly where Rory sends it: across the grass, over the hill and far, far beyond, strong and warm and steady. A lion’s roar can be heard five whole miles away!',
  'Far away, in the tall, dark grass, Maple hears it, loud and clear. “That’s Rory!” Maple follows the sound, step by careful step, all the way back to the picnic blanket and the waiting friends.',
  '“Thank you, Rory,” says Maple, with a great big hug. “Your roar isn’t scary at all. It’s a roar that brings friends home.” Rory smiles the biggest smile he has ever smiled, and Maple gets a little bit stuck in his mane.',
  'That night, the roar curls up in Rory’s chest and purrs like a contented kitten. Rory takes one more belly breath, in and out, just because he likes it now. The stars come out, one by one, over the quiet grass. See you tomorrow, {name}.',
];

export default {
  id: 'the-roar-that-got-away',
  title: 'The Roar That Got Away',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'Rory the lion is gentle, but his roar is huge, and when he’s surprised it bounces away and knocks the hats off giraffes. With belly breaths and {name}’s help, Rory learns where his roar belongs.',
  lesson: 'Big feelings can be calmed with slow breaths, and a big voice can be used to help.',
  artStyle:
    'Warm golden savanna picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), playful and sunny. Rory is a young, round, gentle lion with a huge fluffy golden mane full of grass seeds, twigs and once a sock. The Roar is drawn as its own bouncy character: a big round swirl of orange hand-lettered “ROAR” with little arms, which shrinks into a sleepy kitten shape when calm. Mochi is a round black-and-white panda; Maple is a small rusty-red panda with a striped tail. Tall golden grass, a plum tree, a pond with frogs, giraffes in hats, a checkered picnic blanket, sunset pinks.',
  scenes: [
    'Rory with a giant “ROAR” peeking out of his chest.',
    'Rory napping among daisies, mane full of grass seeds; the roar asleep like a cat.',
    'The Grassland Picnic beginning; the child arriving.',
    'A bee on Rory’s nose; the ROAR bursting out.',
    'The roar bouncing across the grass, giraffe hats flying, plums falling.',
    'The roar splashing into the pond; offended frogs on the bank.',
    'Rory hiding in his mane, a butterfly flying out.',
    'Mochi showing belly breaths: smelling a flower, blowing a candle.',
    'Rory and the child breathing together; the far-off roar listening.',
    'The roar curled like a kitten in Rory’s mane.',
    'Sunset; tall grass; an empty spot where Maple should be.',
    'Friends calling into the grass; the child looking at Rory.',
    'Rory sending a steady roar over the hill.',
    'Maple in the tall grass, ears up, following the sound.',
    'Maple hugging Rory, stuck a little in his mane.',
    'Rory under the stars, the roar purring in his chest.',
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
      ask: 'What should {name} bring to the picnic: a jar of bubbles, or a basket of berries?',
      options: [
        {
          icon: '🫧',
          label: 'Bubbles',
          line: '{name} blows bubbles, and they float over the grass. Rory pops one with his nose.',
        },
        {
          icon: '🫐',
          label: 'Berries',
          line: '{name} shares the berries. Rory eats one very politely.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How should Rory roar for Maple, {name}: one big roar, or three friendly roars?',
      options: [
        {
          icon: '🦁',
          label: 'One big roar',
          line: 'Rory takes a belly breath, in and out, and lets out one big, warm ROAR.',
        },
        {
          icon: '3️⃣',
          label: 'Three friendly roars',
          line: 'Rory takes a belly breath, in and out, and roars three times, like knocking on a door.',
        },
      ],
    },
  ],
} satisfies StarterStory;
