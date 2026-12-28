import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'THUD. THUD. A monster!',
  'Swish! Click! Hide!',
  'Peek… “Hello?” Eek!',
  'Sniff, sniff. Mmm!',
  'Knock, knock.',
  'ACHOO! Floury {name}!',
  'Muffins, muffins, muffins!',
  'Shy Mungo. Tiny wave.',
  'Ding-dong! Muffin!',
  'Doors open. Sniff!',
  'Muffin party!',
  'ACHOO! Hooray!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'THUD! THUD! Someone new moves into the house next door. He’s big and green and furry. He’s a monster!',
  'All the neighbors are scared. They close their curtains. They shut their doors. Everyone hides!',
  'But {name} isn’t scared. {name} looks over the fence and says, “Hello!” Then the monster hides! He’s shy.',
  'The next morning, there’s a yummy smell floating in the air. Sniff, sniff. It’s coming from the monster’s house!',
  'Knock, knock. The door opens just a little. One big eye looks out. “Hello,” whispers the monster. His name is Mungo.',
  'ACHOO! Mungo sneezes. He always sneezes when he’s nervous. There’s flour all over his nose, and now it’s all over {name} too!',
  '{name} looks inside. There are muffins everywhere! They’re on the table. They’re on the stairs. There’s even one on Mungo’s head!',
  '“I made them for everyone,” whispers Mungo. He points to the street. “But I’m too shy to give them out.” He hides behind his apron.',
  '“I’ll help you!” says {name}. {name} puts a muffin at every door. Ding-dong! Each one has a note. It says, “From Mungo, next door.”',
  'The neighbors open their doors. Sniff, sniff. The muffins are so good! They all walk over to Mungo’s house to say thank you.',
  'They have a muffin party in the street! Nobody is scared of Mungo now. He’s so happy that he turns pink under his fur.',
  'ACHOO! Mungo sneezes again. All the paper muffin cups fly up in the air! “Hooray!” says everyone.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'THUD. THUD. THUD. A moving van stops at Number 9, Plumtree Lane. Out climbs the new neighbor: huge, green and furry.',
  'Swish! Curtains close. Click! Doors lock. Woof! The dog hides under a car. Plumtree Lane goes very, very quiet.',
  '{name} peeks over the fence. Two big eyes peek back. “Hello?” says {name}. Eek! The monster ducks behind his bins. He’s even more scared than they are!',
  'Next morning: sniff, sniff. A warm, sweet smell floats over the fence, down the lane and up every nose.',
  'Tiptoe, tiptoe. Knock, knock. The door opens a tiny crack. One big eye. A floury nose. “…Hello,” it whispers.',
  'Then: “Ah… ah… ACHOO!” Mungo always sneezes when he’s nervous. Poof! Now {name} is white with flour, like a sugar doughnut.',
  'Inside, there are muffins on the table, on the stairs, in the bath and on Mungo’s head. Hundreds of muffins!',
  '“I baked them for everyone,” whispers Mungo, pointing at the street. Then he hides his face in his apron. He’s much too shy to knock on a door.',
  '{name} grins a cheeky grin and grabs a tray. Ding-dong! A muffin on a doorstep. Run! Ding-dong! Another one. Run!',
  'Doors open. Sniff, sniff. Each muffin has a note: “From Mungo, Number 9.” Everyone follows the crumbs.',
  'Soon there are tables in the lane and a muffin party for everyone. Mungo goes pink under his green fur.',
  'Then: “Ah… ah… ACHOO!” Paper muffin cases fly into the air like confetti. “Hooray!” shouts Plumtree Lane. {name} takes a bow.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'THUD. THUD. THUD. A moving van stops outside Number 9, Plumtree Lane. Out climbs the new neighbor: huge, green and very, very furry, carrying a rolling pin and a lamp.',
  'Swish! Curtains close. Click! Doors lock. Woof! The dog at Number 7 hides under a car. The postman hides behind his bag. Plumtree Lane goes very, very quiet.',
  '{name} peeks over the fence. Two big yellow eyes peek back. “Hello?” says {name}. Eek! The monster squeaks and ducks behind his bins. Only his ears stick out.',
  'Next morning: sniff, sniff. A warm, sweet smell floats over the fence. It drifts down the lane, under the doors and right up everybody’s noses.',
  'Tiptoe, tiptoe, tiptoe. Knock, knock. The door opens a tiny crack. One big eye. A floury nose. A very small voice says, “…Hello. I’m Mungo.”',
  'Then: “Ah… ah… ah… ACHOO!” Mungo always sneezes when he’s nervous. Poof! A cloud of flour flies out. Now {name} is white from top to toe, like a sugar doughnut.',
  'Inside, there are muffins everywhere: on the table, on the stairs, in the bath and on Mungo’s head. Hundreds of muffins, still warm. Mungo has been baking all night.',
  '“For everyone,” Mungo whispers, pointing at the street. Then he hides his whole face in his flowery apron. Too shy to give them out. Much, much too shy.',
  '{name} grins a cheeky grin and grabs a tray. Ding-dong! A muffin on a doorstep. Run! Ding-dong! Another muffin. Run, run! Mungo peeks out, eyes wide.',
  'Doors open. Sniff, sniff. Each muffin has a little note: “From Mungo, Number 9.” One by one, everybody follows the trail of crumbs to his door. Knock, knock.',
  'Soon there are tables in the lane and a muffin party for the whole street. The postman tries to post one. Mungo goes pink, right under his green fur.',
  'Then: “Ah… ah… ah… ACHOO!” Paper muffin cases fly up into the air like confetti. “Hooray!” shouts all of Plumtree Lane. {name}, still floury, takes a bow.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'THUD. THUD. THUD. A moving van stops outside Number 9, Plumtree Lane. Out climbs the new neighbor: huge, green and very, very furry, carrying a rolling pin, a lamp and a tiny potted cactus.',
  'Swish! Curtains close. Click! Doors lock. Woof! The dog at Number 7 hides under a car. The postman hides behind his own bag. Plumtree Lane goes very, very, very quiet.',
  '{name} peeks over the fence. Two big yellow eyes peek back. “Hello?” says {name}. Eek! The monster squeaks like a mouse and ducks behind his bins. Only his ears stick out, trembling.',
  'Next morning: sniff, sniff. A warm, sweet smell floats over the fence. It drifts down the lane, slides under every door and climbs right up everybody’s noses. Sniff. Sniff. Sniiiiiff.',
  'Tiptoe, tiptoe, tiptoe. Knock, knock. The door opens a tiny crack. One big eye. A floury nose. A very small voice for a very big monster says, “…Hello. I’m Mungo.”',
  'Then: “Ah… ah… ah… ACHOO!” Mungo always sneezes when he’s nervous. Poof! A huge cloud of flour flies out of the door. Now {name} is white from top to toe, like a sugar doughnut.',
  'Inside, there are muffins everywhere: on the table, on the stairs, in the bath, on the lamp and on Mungo’s head. Hundreds of muffins, still warm. Mungo has been baking all night long.',
  '“For everyone,” Mungo whispers, pointing a big furry finger at the street. Then he hides his whole face in his flowery apron. Too shy to give them out. Much, much, much too shy.',
  '{name} grins a cheeky grin and grabs a tray. Ding-dong! A muffin on a doorstep. Run! Ding-dong! Another muffin. Run, run! Ding-dong! Run, run, run! Mungo peeks out, eyes wide.',
  'Doors creak open. Sniff, sniff. Each muffin has a little note: “From Mungo, Number 9.” One by one, everybody follows the trail of crumbs to his green door. Knock, knock. Knock, knock.',
  'Soon there are tables in the lane, bunting on the lamp posts and a muffin party for the whole street. The postman tries to post one. Mungo goes pink, right under his green fur.',
  'Then: “Ah… ah… ah… ACHOO!” Paper muffin cases fly up into the air like confetti, and land in everybody’s hair. “Hooray!” shouts all of Plumtree Lane. {name}, still floury, takes a bow.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'THUD. THUD. THUD. A moving van stops outside Number 9, Plumtree Lane. Out climbs the new neighbor: huge, green and very, very furry, carrying a rolling pin, a lamp, a tiny potted cactus and a cookbook the size of a door.',
  'Swish! Curtains close. Click! Doors lock. Woof! The dog at Number 7 hides under a car. The postman hides behind his own bag, which doesn’t work very well. Plumtree Lane goes very, very, very quiet.',
  '{name} peeks over the fence. Two big yellow eyes peek back. “Hello?” says {name}. Eek! The monster squeaks like a mouse and ducks behind his bins. Only his ears stick out, trembling a little, like two leaves.',
  'Next morning: sniff, sniff. A warm, sweet smell floats over the fence. It drifts down the lane, slides under every door, curls round every lamp post and climbs right up everybody’s noses. Sniff. Sniff. Sniiiiiff.',
  'Tiptoe, tiptoe, tiptoe. Knock, knock. The door opens a tiny crack. One big eye. A floury nose. Some whiskers. A very small voice for a very big monster says, “…Hello. I’m Mungo. Sorry. Hello.”',
  'Then: “Ah… ah… ah… ACHOO!” Mungo always sneezes when he’s nervous, and he is VERY nervous. Poof! A huge cloud of flour flies out of the door. Now {name} is white from top to toe, like a sugar doughnut.',
  'Inside, there are muffins everywhere: on the table, on the stairs, in the bath, on the lamp, in the cactus pot and on Mungo’s head. Hundreds of muffins, still warm. Mungo has been baking all night long.',
  '“For everyone,” Mungo whispers, pointing a big furry finger at the quiet street. Then he hides his whole face in his flowery apron, and his ears go flat. Too shy to give them out. Much, much, much too shy.',
  '{name} grins a cheeky grin, wipes off a bit of flour and grabs a tray. Ding-dong! A muffin on a doorstep. Run! Ding-dong! Another muffin. Run, run! Ding-dong! Run, run, run! Mungo peeks out, eyes as wide as plates.',
  'Doors creak open. Sniff, sniff. Each muffin has a little note in wobbly writing: “From Mungo, Number 9.” One by one, everybody follows the trail of crumbs to his green door. Knock, knock. Knock, knock. Knock, knock.',
  'Soon there are tables in the lane, bunting on the lamp posts and a muffin party for the whole street. The dog comes out from under the car. The postman tries to post one. Mungo goes pink, right under his green fur.',
  'Then: “Ah… ah… ah… ACHOO!” Paper muffin cases fly up into the air like confetti and flutter down into everybody’s hair. “Hooray!” shouts all of Plumtree Lane. {name}, still a little floury, takes a very grand bow.',
];

export default {
  id: 'monster-next-door-bakes-muffins',
  title: 'The Monster Next Door Bakes Muffins',
  mood: 'daytime',
  genre: 'funny',
  voice: 'mischief',
  touches: ['grumpy-heart', 'silly-food'],
  blurb:
    'A huge furry monster moves in at Number 9 and the whole street hides. But something smells delicious, and only {name} is brave (and cheeky) enough to knock.',
  lesson: 'Shy hearts sometimes just need a friend to ring the doorbell.',
  artStyle:
    'Bouncy, physical-comedy cartoon style in thick brush ink and bright flat digital-gouache color, with big sound words drawn right into the pictures (THUD, ACHOO, DING-DONG): a curving terrace street called Plumtree Lane with colorful front doors, lamp posts and wheelie bins. Mungo is enormous, round and moss-green with shaggy fur, tiny ears, big shy yellow eyes, a flowery apron and flour on his nose; the child is small and quick, mostly in motion, and spends half the book dusted white with flour. Muffins everywhere, purple-speckled and golden, in paper cases. A nervous postman, a scruffy dog under a car, curtains twitching. Palette of moss green, blueberry purple, muffin gold and pillar-box red. Lively, cheeky and warm-hearted.',
  scenes: [
    'A moving van and a huge furry green monster climbing out with a lamp and a cactus.',
    'Curtains swishing shut all along the street; a dog under a car.',
    'The child peeking over the fence; the monster ducking behind the bins.',
    'A wavy smell trail floating down the lane into every window.',
    'One big eye in a door opened a crack.',
    'A huge flour sneeze; the child white from top to toe.',
    'Muffins everywhere inside: table, stairs, bath, Mungo’s head.',
    'Mungo hiding his face in his flowery apron.',
    'The child ringing doorbells and running, a tray of muffins.',
    'Neighbors following a trail of crumbs to the green door.',
    'A street party with tables of muffins; Mungo blushing pink.',
    'A sneeze sending paper muffin cases up like confetti; the child bowing.',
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
      ask: 'What does {name} smell floating over the fence: blueberry muffins, or banana muffins?',
      options: [
        {
          icon: '🫐',
          label: 'Blueberry',
          line: 'Blueberry! {name} follows the smell, nose first.',
        },
        {
          icon: '🍌',
          label: 'Banana',
          line: 'Banana! {name} follows the smell, nose first.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Which door should {name} start with: the red door, or the blue door?',
      options: [
        {
          icon: '🔴',
          label: 'The red door',
          line: '{name} starts with the red door at Number 7.',
        },
        {
          icon: '🔵',
          label: 'The blue door',
          line: '{name} starts with the blue door at Number 11.',
        },
      ],
    },
  ],
} satisfies StarterStory;
