import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A royal tea party!',
  'Knock, knock! A dragon!',
  'SLURP! Crunch, crunch!',
  'ACHOO! Toasty crumpets!',
  'Crunch! The teacup! Oh no!',
  '“Let’s show him,” says {name}.',
  'Sip. Don’t slurp. Good!',
  'Queen Grandma! Cold tea!',
  '“Warm it, Cinder!”',
  'Hhhh. Hot tea! Yay!',
  '“Thank you, Cinder!”',
  'Tea for everyone!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Princess Lily loves tea parties. Today Queen Grandma is coming! {name} and Nova help set the table.',
  'Knock, knock! It’s Cinder, a little dragon. “Am I invited?” “Everyone is welcome!” says {name}.',
  'Cinder has never been to a tea party. He slurps his tea. SLURP! He eats all the sugar cubes!',
  'He sneezes. ACHOO! A puff of warm smoke toasts all the crumpets golden. Yum!',
  'Then he eats a teacup. CRUNCH! “That’s a royal teacup!” gasps Lily.',
  'Lily feels cross. “He doesn’t know how,” whispers {name}. “Let’s show him.”',
  'They show Cinder how to sip, not slurp. “Teacups are not snacks,” says Nova. Cinder tries hard.',
  'Ta-ra! Queen Grandma is here! But oh no, the tea has gone cold!',
  '{name} remembers the toasty crumpets. “Cinder, can you breathe gently on the teapot?”',
  'Cinder breathes very softly. Hhhh. The teapot steams. Hot tea!',
  'Cinder pours tea for Queen Grandma. “Please enjoy!” “What a lovely guest!” says Queen Grandma.',
  'Now Cinder comes to every tea party. He warms the tea and toasts the crumpets!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Princess Lily loves tea parties: lace tablecloths, tiny sandwiches and pinkies up. Today is the Royal Tea Party, and Queen Grandma is coming! {name} and Nova help set the table.',
  'Knock, knock! At the door is Cinder, a little green dragon from the hill. “I saw the invitation blow by. Am I invited?” Lily isn’t sure, but {name} smiles. “Everyone is welcome at a tea party!”',
  'Cinder has never been to a tea party before. He slurps his tea. SLUUURP! He eats the sugar cubes by the handful. Crunch, crunch!',
  'Then the pepper tickles his nose. ACHOO! A puff of warm smoke whooshes over the table and toasts all the crumpets a perfect golden brown. Yum!',
  'Then Cinder bites his teacup. CRUNCH! “That’s one of the royal teacups!” gasps Lily. Cinder’s face falls. “Oh. I’m sorry.”',
  'Lily feels cross. But {name} whispers, “He isn’t being rude. He just doesn’t know how. Let’s show him.”',
  'So they show Cinder how to sip, not slurp. “And teacups are not snacks,” says Nova kindly. Cinder tries very, very hard.',
  'Ta-ra! A trumpet sounds. Queen Grandma has arrived! But oh no, while they were busy, the tea has gone stone cold, and the kitchen fire has gone out.',
  '{name} remembers the toasty crumpets. “Cinder! Can you breathe on the teapot? Very, very gently?”',
  'Cinder takes a breath and breathes out softly, warm as a summer breeze. Hhhhh. The teapot starts to steam. Perfect hot tea!',
  'Cinder pours a cup for Queen Grandma and says, “Please enjoy, Your Majesty.” “What a charming guest!” she says. Lily hugs Cinder. “I’m sorry I was cross.”',
  'Now Cinder comes to every royal tea party as the Official Tea Warmer and Crumpet Toaster. And he hasn’t eaten a single teacup since. Well, maybe one.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Princess Lily loves tea parties more than anything: lace tablecloths, tiny sandwiches, teacups with roses on them and pinkies up. Today is the Royal Tea Party, and Queen Grandma is coming! {name} and Nova help set the table just right.',
  'Knock, knock! At the door is Cinder, a little green dragon from the hill, holding his tail shyly. “I saw an invitation blow by. Am I invited?” Lily isn’t sure, but {name} smiles. “Everyone is welcome at a tea party!”',
  'Cinder has never been to a tea party before, not once. He slurps his tea so loudly that the spoons rattle. SLUUURP! Then he eats the sugar cubes by the handful. Crunch, crunch, crunch!',
  'Then the pepper tickles his nose. Ah… ah… ACHOO! A puff of warm smoke whooshes over the table and toasts all the crumpets a perfect golden brown. Everyone tries one. They are delicious!',
  'Then Cinder bites right into his teacup. CRUNCH! “That’s one of the royal teacups!” gasps Lily. Cinder’s face falls, and his little wings droop. “Oh. I’m sorry. I thought it was a cookie.”',
  'Lily feels cross, and her cheeks go pink. But {name} whispers to her, “He isn’t being rude on purpose. He just doesn’t know how yet. Let’s show him.”',
  'So they show Cinder how to sip his tea, not slurp it. “And teacups are not snacks,” says Nova kindly, passing him a biscuit instead. Cinder tries very, very hard, with his pinky up.',
  'Ta-ra! A trumpet sounds. Queen Grandma has arrived! But oh no, while everyone was busy teaching, the tea has gone stone cold, and the kitchen fire has gone out completely.',
  '{name} remembers the perfectly toasted crumpets. “Cinder! Can you breathe on the teapot? Very, very gently, like a summer breeze?”',
  'Cinder takes a careful breath and breathes out as softly as he can. Hhhhh. The teapot starts to steam and whistle. Perfect hot tea, just in time!',
  'Cinder pours a cup for Queen Grandma, without slurping or crunching, and says, “Please enjoy, Your Majesty.” “What a charming guest!” she says. Lily gives Cinder a big hug. “I’m sorry I was cross. You’re a wonderful guest.”',
  'Now Cinder comes to every royal tea party as the Official Tea Warmer and Crumpet Toaster. And he hasn’t eaten a single teacup since. Well, maybe just one.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Princess Lily loves tea parties more than anything: lace tablecloths, tiny sandwiches, teacups with painted roses on them and pinkies up. Today is the Royal Tea Party, and Queen Grandma is coming! {name} and Nova help set the table just right.',
  'Knock, knock! At the door is Cinder, a little green dragon from the hill, holding his tail shyly in his claws. “I saw an invitation blow by. Am I invited?” Lily isn’t sure, but {name} smiles. “Everyone is welcome at a tea party!”',
  'Cinder has never been to a tea party before, not even once. He slurps his tea so loudly that the spoons rattle in their saucers. SLUUURP! Then he eats the sugar cubes by the handful. Crunch, crunch, crunch!',
  'Then the pepper tickles his nose. Ah… ah… ACHOO! A puff of warm smoke whooshes over the table and toasts all the crumpets a perfect golden brown. Everyone tries one. They are absolutely delicious!',
  'Then Cinder bites right into his teacup. CRUNCH! “That’s one of the royal teacups!” gasps Lily. Cinder’s face falls, and his little wings droop. “Oh. I’m so sorry. I thought it was a fancy cookie.”',
  'Lily feels cross, and her cheeks go pink. But {name} whispers to her, “He isn’t being rude on purpose. He just doesn’t know how yet. Nobody ever showed him. Let’s show him.”',
  'So they show Cinder how to sip his tea, not slurp it. “And teacups are not snacks,” says Nova kindly, passing him a biscuit instead. Cinder tries very, very hard, with his pinky claw up.',
  'Ta-ra! A trumpet sounds. Queen Grandma has arrived! But oh no, while everyone was busy teaching, the tea has gone stone cold, and the kitchen fire has gone out completely.',
  '{name} remembers the perfectly toasted crumpets. “Cinder! Can you breathe on the teapot? Very, very gently, like a summer breeze?”',
  'Cinder takes a careful breath and breathes out as softly as he possibly can. Hhhhh. The teapot starts to steam and whistle. Perfect hot tea, just in time!',
  'Cinder pours a cup for Queen Grandma, without a single slurp or crunch, and says, “Please enjoy, Your Majesty.” “What a charming guest!” she says. Lily gives Cinder a big hug. “I’m sorry I was cross. You’re a wonderful guest.”',
  'Now Cinder comes to every royal tea party as the Official Tea Warmer and Crumpet Toaster. And he hasn’t eaten a single teacup since. Well, maybe just one, by accident.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Princess Lily loves tea parties more than anything: lace tablecloths, tiny sandwiches with the crusts cut off, teacups with painted roses on them and pinkies up. Today is the Royal Tea Party, and Queen Grandma is coming! {name} and Nova help set the table just right.',
  'Knock, knock! At the door is Cinder, a little green dragon from the hill, holding his tail shyly in his claws. “I saw an invitation blow by on the wind. Am I invited?” Lily isn’t sure, but {name} smiles. “Everyone is welcome at a tea party!”',
  'Cinder has never been to a tea party before, not even once. He slurps his tea so loudly that the spoons rattle in their saucers. SLUUURP! Then he eats the sugar cubes by the handful, and the bowl too, almost. Crunch, crunch, crunch!',
  'Then the pepper tickles his nose. Ah… ah… ACHOO! A puff of warm smoke whooshes over the table and toasts all the crumpets a perfect golden brown. Everyone tries one, a little nervously. They are absolutely delicious!',
  'Then Cinder bites right into his teacup. CRUNCH! “That’s one of the royal teacups!” gasps Lily. Cinder’s face falls, and his little wings droop. “Oh. I’m so sorry. I thought it was a very fancy cookie.”',
  'Lily feels cross, and her cheeks go pink. But {name} whispers to her, “He isn’t being rude on purpose. He just doesn’t know how yet. Nobody ever showed him. Let’s show him, the way somebody once showed us.”',
  'So they show Cinder how to sip his tea, not slurp it. “And teacups are not snacks,” says Nova kindly, passing him a biscuit instead. Cinder tries very, very hard, with his pinky claw sticking up.',
  'Ta-ra! A trumpet sounds at the gate. Queen Grandma has arrived! But oh no, while everyone was busy teaching, the tea has gone stone cold, and the kitchen fire has gone out completely.',
  '{name} remembers the perfectly toasted crumpets. “Cinder! Can you breathe on the teapot? Very, very gently, like a summer breeze, not like a dragon?”',
  'Cinder takes a careful breath and breathes out as softly as he possibly can. Hhhhh. The teapot starts to steam and whistle a happy tune. Perfect hot tea, just in time!',
  'Cinder pours a cup for Queen Grandma, without a single slurp or crunch, and says, “Please enjoy, Your Majesty.” “What a charming guest!” she says. Lily gives Cinder a big hug. “I’m sorry I was cross. You’re a wonderful guest.”',
  'Now Cinder comes to every royal tea party as the Official Tea Warmer and Crumpet Toaster. And he hasn’t eaten a single teacup since. Well, maybe just one, by accident, on his birthday.',
];

export default {
  id: 'royal-tea-party-and-the-dragon',
  title: 'The Royal Tea Party and the Dragon',
  mood: 'daytime',
  genre: 'sparkle',
  blurb:
    'Princess Lily’s perfect tea party gets a surprise guest: Cinder the little dragon, who slurps, sneezes smoke and eats a teacup! Then the tea goes cold, and {name} remembers the toasty crumpets.',
  lesson:
    'Good manners are about making everyone feel welcome, and we can kindly teach someone who doesn’t know yet.',
  artStyle:
    'Dreamy, sparkly picture-book art in glowing watercolor and gouache with a soft galaxy shimmer: a pastel palace garden with a lace-covered table, tiny sandwiches, golden crumpets and rose-painted teacups, a princess in a ruffled pink gown, a small shy green dragon with little wings and a curly tail, puffs of warm smoke, a grand grandmother queen with a tall crown, trumpets, funny and charming, pinks, mints and golds. Nova is a fluffy grey cat in a tiny bow tie.',
  scenes: [
    'Princess Lily, the child and Nova setting a lace tea table in the palace garden.',
    'A shy little green dragon at the door holding his tail; the child welcoming him.',
    'Cinder slurping tea loudly and eating sugar cubes by the handful.',
    'Cinder sneezing a puff of smoke that toasts the crumpets golden.',
    'Cinder biting a teacup: CRUNCH! Lily gasping.',
    'The child whispering to a cross Lily.',
    'Teaching Cinder to sip with his pinky claw up; Nova passing a biscuit.',
    'Trumpets; Queen Grandma arriving; a cold teapot.',
    'The child asking Cinder to breathe gently on the teapot.',
    'Cinder breathing softly; the teapot steaming and whistling.',
    'Cinder pouring tea for Queen Grandma; Lily hugging him.',
    'Cinder in a little apron as Official Tea Warmer; a teacup with a bite out of it.',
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
      ask: 'Where should {name} seat Cinder at the tea table: right next to {name}, or beside cozy Nova?',
      options: [
        {
          icon: '🪑',
          label: 'Next to me',
          line: '{name} pats the seat right beside. “Sit here, Cinder!” The tea party begins!',
        },
        {
          icon: '🐱',
          label: 'Beside Nova',
          line: '{name} pulls out the chair beside Nova. “Sit here, Cinder!” The tea party begins!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} teach Cinder next: to say “please” and “thank you”, or to put his napkin on his lap?',
      options: [
        {
          icon: '🙏',
          label: 'Please and thank you',
          line: '{name} teaches Cinder to say “please” and “thank you.” He says them both, twice!',
        },
        {
          icon: '🧻',
          label: 'Napkin on lap',
          line: '{name} shows Cinder how to put his napkin on his lap. He tucks it in very neatly!',
        },
      ],
    },
  ],
} satisfies StarterStory;
