import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'One nose! Woof!',
  'Two shoes! Woof, woof!',
  'Three bones!',
  'Four snores! Zzz.',
  'Five puddles! Splash!',
  'Six pigeons! Coo!',
  'Bubbles! Ninety… a hundred!',
  'Oh no. Lost count.',
  '{name} says, “Just play!”',
  'Pop! Jump! Wag!',
  'Look. One star.',
  'Two… three… sleep.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Tally is a puppy who loves to count. He looks down at his nose. “One nose!” says Tally. Woof!',
  'He brings {name} some shoes. “Two shoes! One nose, two shoes!”',
  'He finds some bones under the rug. “Three bones! One nose, two shoes, three bones!”',
  'Grandpa is asleep in his chair. Snore, snore, snore, snore. “Four snores!” whispers Tally.',
  'They go out. Tally jumps in the puddles. Splash, splash, splash, splash, SPLASH! “Five puddles!”',
  'They go to the park. Some birds are eating crumbs. “Six birds!” says Tally.',
  'Then a man blows bubbles. There are so many! Tally counts and counts. Ninety-nine, one hundred, and MORE!',
  'There are too many. Tally forgets what number comes next! He is sad. “I lost count,” he says.',
  '{name} sits down with him. “You don’t have to count everything,” says {name}. “Some things are just for fun.”',
  'So Tally jumps and pops the bubbles. Pop! Pop! He doesn’t count them at all. And he has so much fun!',
  'They go home. It’s night. One star comes out. “Can we count the stars?” asks Tally.',
  'They lie down and count the stars together. One… two… three… And if they lose count, that’s okay.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Tally the puppy counts everything. In the morning, Tally looks cross-eyed down his snout. “One nose!” Woof!',
  'Tally trots to the door and brings {name} two shoes. “One nose, two shoes!” Woof, woof!',
  'Under the rug, Tally digs up three bones. “One nose, two shoes, three bones!” Woof, woof, woof!',
  'Grandpa is napping in his armchair. Snore. Snore. Snore. Snore. “Four snores!” whispers Tally.',
  'Outside on Crumpet Lane, Tally jumps in five puddles. Splash! Splash! Splash! Splash! SPLASH! “One nose, two shoes, three bones, four snores, five puddles!”',
  'At Fiddlehead Park, six pigeons peck at crumbs. “Six pigeons!” barks Tally. The list in Tally’s head is getting very tall.',
  'Then a bubble man blows bubbles. One, two, ten, twenty, ninety-nine, a hundred, a hundred and… “Too many!” yelps Tally, spinning round.',
  'All the numbers tumble out of Tally’s head. Tally flops onto the grass, ears down. “I lost count. I lost them all.”',
  '{name} sits in the grass next to Tally. “Some things are for counting,” says {name}. “And some things are just for enjoying.”',
  'So Tally tries it. Jump! Pop! Chase! Pop! Tally doesn’t count a single bubble, and his tail wags the whole time.',
  'That night, one star comes out over the roof. Tally looks at it, then at {name}. “Can we count those?”',
  '“Together,” says {name}. They lie on the blanket and count, slow and happy. One… two… three… And when they lose count, they just start again.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Tally the puppy counts everything. The moment Tally wakes up, he looks cross-eyed down his own snout and starts the day the way he always does. “One nose!” Woof!',
  'Tally trots to the front door and carries back two shoes, one at a time, a little bit slobbery. He drops them at {name}’s feet. “One nose, two shoes!” Woof, woof!',
  'Under the rug, Tally digs up three bones he hid last week. “One nose, two shoes, three bones!” Woof, woof, woof! He lines them up, smallest to biggest.',
  'Grandpa is napping in his armchair with a newspaper on his tummy. Snore. Snore. Snore. Snore. “Four snores!” whispers Tally, very carefully, so he won’t wake him.',
  'Outside on Crumpet Lane, Tally jumps in five puddles. Splash! Splash! Splash! Splash! SPLASH! “One nose, two shoes, three bones, four snores, five puddles!” His list is getting long.',
  'At Fiddlehead Park, six pigeons peck at crumbs by the bench. “Six pigeons!” barks Tally, and the whole list wobbles in his head: nose, shoes, bones, snores, puddles, pigeons!',
  'Then a man with a big wand blows bubbles across the grass. One, two, ten, twenty, ninety-nine, a hundred, a hundred and… “Too many!” yelps Tally, spinning in circles.',
  'The whole wobbly list topples over, and every number tumbles out of Tally’s head. Tally flops onto the grass with his ears down. “I lost count,” he says. “I lost them all.”',
  '{name} sits down in the grass right next to Tally. “Some things are for counting,” says {name}, “and some things are just for enjoying. Bubbles are for enjoying.”',
  'So Tally tries it. Jump! Pop! Chase! Pop! Roll! Pop! Tally doesn’t count a single bubble all afternoon, and his tail wags so hard his whole back end wags too.',
  'That night, after dinner, one star comes out over the roof. Tally looks up at it, then looks at {name}, a little worried. “Can we count those? Or are they for enjoying?”',
  '“Both,” says {name}. “Together.” They lie on a blanket and count, slow and happy. One… two… three… And when they lose count, they don’t mind. They just start again.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Tally the puppy counts everything. The moment Tally wakes up, he looks cross-eyed down his own snout and starts the day the way he always does, with the very first number. “One nose!” Woof!',
  'Tally trots to the front door and carries back two shoes, one at a time, only a little bit slobbery. He drops them proudly at {name}’s feet. “One nose, two shoes!” Woof, woof!',
  'Under the kitchen rug, Tally digs up three bones he hid last week and forgot about. “One nose, two shoes, three bones!” Woof, woof, woof! He lines them up neatly, smallest to biggest.',
  'Grandpa is napping in his armchair with a newspaper on his tummy and his glasses on his head. Snore. Snore. Snore. Snore. “Four snores!” whispers Tally, very carefully, so he won’t wake him up.',
  'Outside on Crumpet Lane, Tally jumps in five puddles, one after another. Splash! Splash! Splash! Splash! SPLASH! “One nose, two shoes, three bones, four snores, five puddles!” His list is getting very long.',
  'At Fiddlehead Park, six pigeons peck at crumbs under the green bench. “Six pigeons!” barks Tally, and the whole list wobbles in his head like a tower of blocks: nose, shoes, bones, snores, puddles, pigeons!',
  'Then a man with a giant rope wand blows bubbles across the grass, big ones and tiny ones. One, two, ten, twenty, ninety-nine, a hundred, a hundred and… “Too many!” yelps Tally, spinning in circles.',
  'The whole wobbly list topples over, and every single number tumbles out of Tally’s head. Tally flops onto the grass with his ears down flat. “I lost count,” he says. “I lost them all, even the nose.”',
  '{name} sits down in the grass right next to Tally and scratches behind his ears. “Some things are for counting,” says {name}, “and some things are just for enjoying. I think bubbles are for enjoying.”',
  'So Tally tries it. Jump! Pop! Chase! Pop! Roll! Pop! Tally doesn’t count a single bubble all afternoon, and his tail wags so hard that his whole back end wags along with it.',
  'That night, after dinner, one star comes out over the roof, then another. Tally looks up at them, then looks at {name}, a little bit worried. “Can we count those? Or are they for enjoying?”',
  '“Both,” says {name}. “Together.” They lie on a blanket in the garden and count, slow and happy. One… two… three… And when they lose count, they don’t mind one bit. They just start again.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Tally the puppy counts everything. The moment Tally wakes up in his basket, he looks cross-eyed down his own snout and starts the day the way he always does, with the very first and most important number. “One nose!” Woof!',
  'Tally trots to the front door and carries back two shoes, one at a time, only a little bit slobbery around the laces. He drops them proudly at {name}’s feet and sits up straight. “One nose, two shoes!” Woof, woof!',
  'Under the kitchen rug, Tally digs up three bones he hid last week and completely forgot about. “One nose, two shoes, three bones!” Woof, woof, woof! He lines them up neatly on the floor, from the smallest to the biggest.',
  'Grandpa is napping in his armchair with a newspaper on his tummy and his glasses pushed up on his head. Snore. Snore. Snore. Snore. “Four snores!” whispers Tally, very carefully, so he won’t wake him up.',
  'Outside on Crumpet Lane, Tally jumps in five puddles, one after another, getting muddier and happier. Splash! Splash! Splash! Splash! SPLASH! “One nose, two shoes, three bones, four snores, five puddles!” His list is getting very long.',
  'At Fiddlehead Park, six pigeons peck at crumbs under the green bench by the pond. “Six pigeons!” barks Tally, and the whole list wobbles in his head like a tall tower of blocks: nose, shoes, bones, snores, puddles, pigeons!',
  'Then a man with a giant rope wand blows bubbles across the grass, big wobbly ones and tiny shiny ones, more and more and more. One, two, ten, twenty, ninety-nine, a hundred, a hundred and… “Too many!” yelps Tally, spinning in circles.',
  'The whole wobbly list topples over, and every single number tumbles out of Tally’s head and rolls away across the park. Tally flops onto the grass with his ears down flat. “I lost count,” he says. “I lost them all, even the nose.”',
  '{name} sits down in the grass right next to Tally and gently scratches behind his floppy ears. “Some things are for counting,” says {name}, “and some things are just for enjoying. I’m pretty sure bubbles are for enjoying.”',
  'So Tally tries it. Jump! Pop! Chase! Pop! Roll! Pop! Tally doesn’t count a single bubble all afternoon, and his tail wags so hard that his whole back end wags along with it, and even the pigeons look impressed.',
  'That night, after dinner, one star comes out over the roof, then another, then another. Tally looks up at them, then looks at {name}, just a little bit worried. “Can we count those?” he asks. “Or are they for enjoying?”',
  '“Both,” says {name}. “Together.” They lie on a blanket in the garden and count, slow and happy. One… two… three… And when they lose count, they don’t mind one bit. They just start again. Inside, Grandpa snores. Five times. Tally lets it go.',
];

export default {
  id: 'puppy-who-counted-everything',
  title: 'The Puppy Who Counted Everything',
  mood: 'daytime',
  genre: 'funny',
  voice: 'counting-days',
  touches: ['counting-along', 'pile-up'],
  blurb:
    'One nose, two shoes, three bones, four snores! Tally the puppy counts everything, until a hundred bubbles make the whole list topple. {name} shows Tally that some things are just for enjoying.',
  lesson: 'Some things are for counting, and some things are just for enjoying.',
  artStyle:
    'Bold, flat, cheerful screen-print look, like a modern risograph picture book: thick rounded shapes in three or four punchy inks (tomato red, sunny yellow, teal and a soft pink), slightly off-register so colors peek out at the edges, with big friendly numerals printed right into the pictures. Tally is a small, round cream puppy with one brown ear, a red collar and a tail that never stops. Every counted thing is drawn in a neat row with its number beside it, and Tally’s growing list floats above his head as a wobbly stack of little pictures (a nose, two shoes, three bones, four snore clouds, five puddles, six pigeons) that topples on page eight. Grandpa naps in a stripy armchair; Fiddlehead Park has a green bench and a bubble man with a rope wand. The last page switches to deep teal night with simple yellow stars. Funny, bouncy and warm.',
  scenes: [
    'Tally in his basket, cross-eyed, looking at his own nose; a big number 1.',
    'Tally dropping two slobbery shoes at {name}’s feet.',
    'Three bones lined up smallest to biggest under the lifted rug.',
    'Grandpa snoring in a stripy armchair, four snore clouds above him.',
    'Tally jumping in five puddles along Crumpet Lane.',
    'Six pigeons by a green bench; a wobbly stack of counted things above Tally.',
    'A bubble man with a rope wand filling the sky with bubbles; Tally spinning.',
    'The stack of things toppling; Tally flopped sadly on the grass.',
    '{name} sitting beside Tally, scratching his ears.',
    'Tally leaping and popping bubbles, tail a blur.',
    'Night: the first star over the roof; Tally looking at {name}.',
    '{name} and Tally on a blanket under the stars, counting slowly.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'Tally brought two shoes! Which should {name} put on: red sneakers, or yellow rain boots?',
      options: [
        {
          icon: '👟',
          label: 'Red sneakers',
          line: '{name} pulls on the red sneakers, and Tally trots off, sniffing.',
        },
        {
          icon: '🥾',
          label: 'Yellow rain boots',
          line: '{name} pulls on the yellow rain boots, and Tally trots off, sniffing.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Tally is sad. How should {name} show Tally the fun: pop a bubble, or blow a giant one?',
      options: [
        {
          icon: '👉',
          label: 'Pop a bubble',
          line: '{name} reaches up and pops one bubble. Pop!',
        },
        {
          icon: '🫧',
          label: 'Blow a giant one',
          line: '{name} blows one giant, wobbly bubble. Ooooh.',
        },
      ],
    },
  ],
} satisfies StarterStory;
