import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A royal tea party!',
  'Nova wears a bow tie!',
  'Knock, knock! A dragon!',
  'SLURP! Crunch, crunch!',
  'Sandwiches on his claws! Ha, ha!',
  'ACHOO! Toasty crumpets!',
  'Crunch! The teacup! Oh no!',
  'Cinder hides. “Come out!”',
  '“Let’s show him,” says {name}.',
  'Sip. Don’t slurp. Good!',
  'Queen Grandma! Cold tea!',
  'Cold tea! Nova sits on the pot.',
  '“Warm it, Cinder!”',
  'Hhhh. Hot tea! Yay!',
  'The Queen looks. Shh!',
  '“Thank you, Cinder!”',
  'The Queen slurps! SLUUURP!',
  'Tea for everyone!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Princess Lily loves tea parties. Today her grandma, the Queen, is coming to tea! {name} and Nova the cat help set the table.',
  'Lily wants it to be perfect. She puts all the spoons in a very straight line. Nova puts on a tiny bow tie.',
  'Knock, knock! It’s Cinder, a little dragon. “I found an invitation in the grass. Can I come too?” “Yes!” says {name}. “Everyone is welcome!”',
  'Cinder has never been to a tea party. He doesn’t know what to do. He slurps his tea. SLURP! He eats all the sugar!',
  'Cinder tries to pick up a tiny sandwich. But his claws are sharp, and the sandwich gets stuck on one! {name} laughs, and Cinder laughs too.',
  'Then he sneezes. ACHOO! Dragons are hot inside, so warm smoke puffs out. It toasts the little cakes, called crumpets, until they are golden. Yum!',
  'Then Cinder bites his teacup. CRUNCH! He thinks it is food! “Oh no! That’s the Queen’s teacup!” says Lily.',
  'Cinder feels bad. He hides under the table. “I always spoil things,” he says.',
  'Lily is a little mad. {name} whispers, “He isn’t trying to be bad. He just doesn’t know how to have tea. Let’s show him.”',
  'So they show Cinder how to take little sips and not slurp. “And we don’t eat the teacups,” says Nova. Cinder tries very hard.',
  'Ta-ra! The Queen is here! But oh no! It took so long to help Cinder that the tea got cold!',
  '“We can’t give the Queen cold tea!” says Lily. Nova sits on the teapot to warm it up. But it is still cold!',
  '{name} thinks about the toasty cakes. Cinder’s breath made them hot! “Cinder, can you breathe on the teapot? Do it very gently.”',
  'Cinder breathes out softly. Hhhh. His warm breath heats up the teapot. Now the tea is nice and hot!',
  'The Queen sits down. She looks at the spoons. She looks at Cinder. Will she be mad? Nobody moves.',
  'Cinder pours her some tea. He doesn’t spill a drop. “Please enjoy your tea,” he says. “What a lovely guest!” says the Queen.',
  'Then the Queen picks up her cup. SLURP! “I think it tastes better this way!” she says. So they all slurp together!',
  'Now Cinder comes to every tea party. It’s his job to warm the tea and toast the cakes!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Princess Lily loves tea parties: lace tablecloths, tiny sandwiches and pinkies up. Today is the Royal Tea Party, and Queen Grandma is coming! {name} and Nova help set the table.',
  'Lily lines up every spoon with a ruler. Nova puts on a tiny bow tie. “Do I look royal?” asks Nova. “Very,” says {name}.',
  'Knock, knock! At the door is Cinder, a little green dragon from the hill. “I saw the invitation blow by. Am I invited?” Lily isn’t sure, but {name} smiles. “Everyone is welcome at a tea party!”',
  'Cinder has never been to a tea party before. He slurps his tea. SLUUURP! He eats the sugar cubes by the handful. Crunch, crunch!',
  'Cinder tries to pick up a tiny sandwich. It gets stuck on his claw. Now he has ten sandwiches, like ten rings! {name} laughs, and so does he.',
  'Then the pepper tickles his nose. ACHOO! A puff of warm smoke whooshes over the table and toasts all the crumpets a perfect golden brown. Yum!',
  'Then Cinder bites his teacup. CRUNCH! “That’s one of the royal teacups!” gasps Lily. Cinder’s face falls. “Oh. I’m sorry.”',
  'Cinder hides under the table. Only his tail sticks out. “I always spoil things,” he says. “I broke a cup once,” says {name}. “Really?” asks Cinder.',
  'Lily feels cross. But {name} whispers, “He isn’t being rude. He just doesn’t know how. Let’s show him.”',
  'So they show Cinder how to sip, not slurp. “And teacups are not snacks,” says Nova kindly. Cinder tries very, very hard.',
  'Ta-ra! A trumpet sounds. Queen Grandma has arrived! But oh no, while they were busy, the tea has gone stone cold, and the kitchen fire has gone out.',
  '“We can’t give Queen Grandma cold tea!” says Lily. Nova sits on the teapot to warm it up. Queen Grandma is walking to the table!',
  '{name} remembers the toasty crumpets. “Cinder! Can you breathe on the teapot? Very, very gently?”',
  'Cinder takes a breath and breathes out softly, warm as a summer breeze. Hhhhh. The teapot starts to steam. Perfect hot tea!',
  'Queen Grandma sits down. She looks at the spoons. She looks at the napkins. She looks at Cinder. Nobody breathes. “I’ll have some tea,” she says.',
  'Cinder pours a cup for Queen Grandma and says, “Please enjoy, Your Majesty.” “What a charming guest!” she says. Lily hugs Cinder. “I’m sorry I was cross.”',
  'Then Queen Grandma looks left, and looks right. SLUUURP! “It tastes so much better like that,” says the Queen. So everybody slurps together, just once.',
  'Now Cinder comes to every royal tea party as the Official Tea Warmer and Crumpet Toaster. And he hasn’t eaten a single teacup since. Well, maybe one.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Princess Lily loves tea parties more than anything: lace tablecloths, tiny sandwiches, teacups with roses on them and pinkies up. Today is the Royal Tea Party, and Queen Grandma is coming! {name} and Nova help set the table just right.',
  'Lily lines up every spoon with a ruler. “Queen Grandma notices spoons,” she says. Nova puts on a tiny bow tie. “Do I look royal?” asks Nova. “Very,” says {name}.',
  'Knock, knock! At the door is Cinder, a little green dragon from the hill, holding his tail shyly. “I saw an invitation blow by. Am I invited?” Lily isn’t sure, but {name} smiles. “Everyone is welcome at a tea party!”',
  'Cinder has never been to a tea party before, not once. He slurps his tea so loudly that the spoons rattle. SLUUURP! Then he eats the sugar cubes by the handful. Crunch, crunch, crunch!',
  'Cinder tries to pick up a tiny sandwich. It gets stuck on his claw. So he tries with the other claws. Now he has ten sandwiches, like ten rings! {name} laughs, and so does he.',
  'Then the pepper tickles his nose. Ah… ah… ACHOO! A puff of warm smoke whooshes over the table and toasts all the crumpets a perfect golden brown. Everyone tries one. They are delicious!',
  'Then Cinder bites right into his teacup. CRUNCH! “That’s one of the royal teacups!” gasps Lily. Cinder’s face falls, and his little wings droop. “Oh. I’m sorry. I thought it was a cookie.”',
  'Cinder hides under the table. Only his tail sticks out. “I always spoil things,” he says. {name} lies down on the grass to talk to him. “I broke a cup once,” says {name}. “Really?” asks Cinder.',
  'Lily feels cross, and her cheeks go pink. But {name} whispers to her, “He isn’t being rude on purpose. He just doesn’t know how yet. Let’s show him.”',
  'So they show Cinder how to sip his tea, not slurp it. “And teacups are not snacks,” says Nova kindly, passing him a biscuit instead. Cinder tries very, very hard, with his pinky up.',
  'Ta-ra! A trumpet sounds. Queen Grandma has arrived! But oh no, while everyone was busy teaching, the tea has gone stone cold, and the kitchen fire has gone out completely.',
  '“We can’t give Queen Grandma cold tea!” says Lily. Nova sits on the teapot to warm it up. It’s a kind idea, but a slow one. Queen Grandma is already walking to the table!',
  '{name} remembers the perfectly toasted crumpets. “Cinder! Can you breathe on the teapot? Very, very gently, like a summer breeze?”',
  'Cinder takes a careful breath and breathes out as softly as he can. Hhhhh. The teapot starts to steam and whistle. Perfect hot tea, just in time!',
  'Queen Grandma sits down. She looks at the spoons. She looks at the napkins, folded like swans. She looks at Cinder for a very long time. Nobody breathes. “I’ll have some tea,” she says.',
  'Cinder pours a cup for Queen Grandma, without slurping or crunching, and says, “Please enjoy, Your Majesty.” “What a charming guest!” she says. Lily gives Cinder a big hug. “I’m sorry I was cross. You’re a wonderful guest.”',
  'Then Queen Grandma looks left, and looks right. SLUUURP! Lily nearly falls off her chair. “It tastes so much better like that,” says the Queen. So everybody slurps together, just once.',
  'Now Cinder comes to every royal tea party as the Official Tea Warmer and Crumpet Toaster. And he hasn’t eaten a single teacup since. Well, maybe just one.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Princess Lily loves tea parties more than anything: lace tablecloths, tiny sandwiches, teacups with painted roses on them and pinkies up. Today is the Royal Tea Party, and Queen Grandma is coming! {name} and Nova help set the table just right.',
  'Lily lines up the spoons with a ruler, because Queen Grandma notices spoons. {name} folds the napkins into swans. Nova puts on a tiny bow tie and looks in the back of a teapot. “I look royal,” says Nova.',
  'Knock, knock! At the door is Cinder, a little green dragon from the hill, holding his tail shyly in his claws. “I saw an invitation blow by. Am I invited?” Lily isn’t sure, but {name} smiles. “Everyone is welcome at a tea party!”',
  'Cinder has never been to a tea party before, not even once. He slurps his tea so loudly that the spoons rattle in their saucers. SLUUURP! Then he eats the sugar cubes by the handful. Crunch, crunch, crunch!',
  'Next, Cinder tries a tiny sandwich. It gets stuck on his claw. He tries another, and that one sticks, too. Soon he’s wearing ten little sandwiches, like rings. “Very fancy,” says {name}.',
  'Then the pepper tickles his nose. Ah… ah… ACHOO! A puff of warm smoke whooshes over the table and toasts all the crumpets a perfect golden brown. Everyone tries one. They are absolutely delicious!',
  'Then Cinder bites right into his teacup. CRUNCH! “That’s one of the royal teacups!” gasps Lily. Cinder’s face falls, and his little wings droop. “Oh. I’m so sorry. I thought it was a fancy cookie.”',
  'Cinder slides under the table until only his curly tail sticks out. “I’m too big for tea,” says a small voice. {name} lifts the edge of the cloth. “I dropped a whole cake once,” says {name}. “On a king?” asks Cinder.',
  'Lily feels cross, and her cheeks go pink. But {name} whispers to her, “He isn’t being rude on purpose. He just doesn’t know how yet. Nobody ever showed him. Let’s show him.”',
  'So they show Cinder how to sip his tea, not slurp it. “And teacups are not snacks,” says Nova kindly, passing him a biscuit instead. Cinder tries very, very hard, with his pinky claw up.',
  'Ta-ra! A trumpet sounds. Queen Grandma has arrived! But oh no, while everyone was busy teaching, the tea has gone stone cold, and the kitchen fire has gone out completely.',
  '“Cold tea! For a QUEEN!” cries Lily. She fans the kitchen fire. Nothing. Nova sits on the teapot like a hen on an egg. “It might take until Thursday,” says Nova. By the gate, Queen Grandma stops to smell the roses.',
  '{name} remembers the perfectly toasted crumpets. “Cinder! Can you breathe on the teapot? Very, very gently, like a summer breeze?”',
  'Cinder takes a careful breath and breathes out as softly as he possibly can. Hhhhh. The teapot starts to steam and whistle. Perfect hot tea, just in time!',
  'Queen Grandma sits down, very straight, and puts on her tiny glasses. She looks at the spoons. She looks at the napkin swans. She looks at Cinder for a long, long time. “Well,” she says at last, “who is going to pour?”',
  'Cinder pours a cup for Queen Grandma, without a single slurp or crunch, and says, “Please enjoy, Your Majesty.” “What a charming guest!” she says. Lily gives Cinder a big hug. “I’m sorry I was cross. You’re a wonderful guest.”',
  'Then Queen Grandma leans over to Cinder. “Can you keep a secret?” she whispers. She picks up her cup. SLUUUURP! “I’ve wanted to do that for sixty years,” says the Queen. So they all have one enormous slurp together.',
  'Now Cinder comes to every royal tea party as the Official Tea Warmer and Crumpet Toaster. And he hasn’t eaten a single teacup since. Well, maybe just one, by accident.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Princess Lily loves tea parties more than anything: lace tablecloths, tiny sandwiches with the crusts cut off, teacups with painted roses on them and pinkies up. Today is the Royal Tea Party, and Queen Grandma is coming! {name} and Nova help set the table just right.',
  'Lily lines up the spoons with a ruler, because Queen Grandma notices spoons. {name} folds the napkins into swans. Nova puts on a tiny bow tie and looks in the back of a teapot. “I look royal,” says Nova. “I always thought so.”',
  'Knock, knock! At the door is Cinder, a little green dragon from the hill, holding his tail shyly in his claws. “I saw an invitation blow by on the wind. Am I invited?” Lily isn’t sure, but {name} smiles. “Everyone is welcome at a tea party!”',
  'Cinder has never been to a tea party before, not even once. He slurps his tea so loudly that the spoons rattle in their saucers. SLUUURP! Then he eats the sugar cubes by the handful, and the bowl too, almost. Crunch, crunch, crunch!',
  'Next, Cinder tries a tiny sandwich. It gets stuck on his claw. He tries another, and that one sticks, too. Soon he’s wearing ten little sandwiches, like rings. “Very fancy,” says {name}, and they eat them off, one claw at a time.',
  'Then the pepper tickles his nose. Ah… ah… ACHOO! A puff of warm smoke whooshes over the table and toasts all the crumpets a perfect golden brown. Everyone tries one, a little nervously. They are absolutely delicious!',
  'Then Cinder bites right into his teacup. CRUNCH! “That’s one of the royal teacups!” gasps Lily. Cinder’s face falls, and his little wings droop. “Oh. I’m so sorry. I thought it was a very fancy cookie.”',
  'Cinder slides under the table until only his curly tail sticks out. “I’m too big for tea,” says a small voice. {name} lifts the edge of the cloth. “I dropped a whole cake once,” says {name}. “On a king?” asks Cinder. “On a carpet.”',
  'Lily feels cross, and her cheeks go pink. But {name} whispers to her, “He isn’t being rude on purpose. He just doesn’t know how yet. Nobody ever showed him. Let’s show him, the way somebody once showed us.”',
  'So they show Cinder how to sip his tea, not slurp it. “And teacups are not snacks,” says Nova kindly, passing him a biscuit instead. Cinder tries very, very hard, with his pinky claw sticking up.',
  'Ta-ra! A trumpet sounds at the gate. Queen Grandma has arrived! But oh no, while everyone was busy teaching, the tea has gone stone cold, and the kitchen fire has gone out completely.',
  '“Cold tea! For a QUEEN!” cries Lily. She fans the kitchen fire. Nothing. Nova sits on the teapot like a hen on an egg. “It might take until Thursday,” says Nova. Luckily, Queen Grandma has stopped to smell the roses, and there are quite a lot of roses.',
  '{name} remembers the perfectly toasted crumpets. “Cinder! Can you breathe on the teapot? Very, very gently, like a summer breeze, not like a dragon?”',
  'Cinder takes a careful breath and breathes out as softly as he possibly can. Hhhhh. The teapot starts to steam and whistle a happy tune. Perfect hot tea, just in time!',
  'Queen Grandma sits down, very straight, and puts on her tiny glasses. She looks at the spoons. She looks at the napkin swans. She looks at Cinder for a long, long time. Nova’s bow tie droops. “Well,” she says at last, “who is going to pour?”',
  'Cinder pours a cup for Queen Grandma, without a single slurp or crunch, and says, “Please enjoy, Your Majesty.” “What a charming guest!” she says. Lily gives Cinder a big hug. “I’m sorry I was cross. You’re a wonderful guest.”',
  'Then Queen Grandma leans over to Cinder. “Can you keep a secret?” she whispers. She picks up her cup. SLUUUURP! “I’ve wanted to do that for sixty years,” says the Queen. So they all have one enormous slurp together, pinkies up, of course.',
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
    'The palace garden table: the child putting a small stool on top of a chair for Nova, who is wearing a tiny bow tie and looking pleased; Princess Lily measuring the gap between two spoons with a ruler.',
    'A shy little green dragon at the door holding his tail; the child welcoming him.',
    'Cinder slurping tea loudly and eating sugar cubes by the handful.',
    'Cinder trying to pick up one tiny sandwich with big claws, a stack of sandwiches stuck on all his claws like rings; the child helping, Nova watching from the next chair.',
    'Cinder sneezing a puff of smoke that toasts the crumpets golden.',
    'Cinder biting a teacup: CRUNCH! Lily gasping.',
    'Cinder making himself small under the lace tablecloth, only his curly tail sticking out; the child lying on the grass to talk to him, lifting the edge of the cloth.',
    'The child whispering to a cross Lily.',
    'Teaching Cinder to sip with his pinky claw up; Nova passing a biscuit.',
    'Trumpets; Queen Grandma arriving; a cold teapot.',
    'The palace garden by the kitchen door: Queen Grandma in her huge crown and feathered hat just inside the garden gate, stopping to smell a rose; at the tea table Princess Lily fanning a cold stove, Nova sitting on the teapot to warm it, Cinder looking worried and the child thinking.',
    'The child asking Cinder to breathe gently on the teapot.',
    'Cinder breathing softly; the teapot steaming and whistling.',
    'Queen Grandma sitting very straight at the table with her tall crown, looking down at the spoons through a tiny pair of glasses; Lily, the child, Cinder and Nova in a stiff row, holding their breath.',
    'Cinder pouring tea for Queen Grandma; Lily hugging him.',
    'Queen Grandma with her crown tipped sideways, slurping her tea with her eyes closed in delight; Cinder slurping too, Lily, the child and Nova open-mouthed and giggling.',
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
      afterPage: 3,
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
      afterPage: 10,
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
