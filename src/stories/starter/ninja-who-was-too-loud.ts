import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Kiko the ninja! So loud!',
  'Shh! A surprise party!',
  'Tiptoe. SQUEAK, SQUEAK!',
  'Scarves on his feet! Soft!',
  'ACHOO! A flower!',
  'CLANG! BANG! Pots!',
  'Freeze! Be a statue!',
  '“Shhh!” Kiko is sad.',
  'Hide! The door opens.',
  '“surprise…” Too quiet!',
  'Kiko holds it in. Mmmf!',
  '“Be loud!” says {name}.',
  '“SURPRISE!” Ha, ha!',
  'Cake! A gold ribbon!',
  'Tiptoe like this. Creak! Oops!',
  'BONG! Dinner time!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Kiko is a little red panda. He goes to ninja school with {name} and Dream. Ninjas have to be very quiet. But Kiko is LOUD!',
  'Today is Grandmaster Bao’s birthday. He is their teacher. The ninjas plan a surprise party for him. Shh! He can’t find out!',
  'They carry the cake down the hall. They have to tiptoe so Bao won’t hear. But Kiko’s sandals go SQUEAK, SQUEAK!',
  '{name} wraps soft scarves around Kiko’s sandals. Now they don’t squeak! But the scarves are slippery. Wheee! Kiko slides all the way down the hall!',
  'Kiko hides behind a big flower pot. He is very quiet. Then a petal falls on his nose, and it tickles. ACHOO!',
  'Kiko steps on a rubber duck. SQUEAK! He jumps and falls into some pots. CLANG! BANG! BONG!',
  'A door opens. It’s Bao! “Freeze!” whispers {name}. They all stand very still, like statues. Bao looks at them and goes back in. Phew!',
  '“Shhh!” the other ninjas say to Kiko. Kiko looks down at his feet. “I’m too loud. I am the worst ninja ever.”',
  'They all hide in the party room and turn off the lights. The door opens. Here comes Bao!',
  '“Surprise,” whisper the ninjas. But they are too quiet! Bao doesn’t hear them. He yawns and starts to go back to bed!',
  'Kiko wants to shout so much! But he thinks he has to be quiet. So he puts both paws over his mouth. Mmmf!',
  '{name} looks at Kiko. “We need someone loud! This is your job, Kiko. Be LOUD!”',
  '“SURPRISE!” shouts Kiko. It is so loud that the lanterns swing! Bao jumps. Then he laughs and laughs.',
  'They all eat cake. Bao gives Kiko a gold ribbon. “Sometimes a ninja must be quiet,” he says. “And sometimes a ninja must be LOUD!”',
  '“I’ll show you how to tiptoe,” says Bao. He puts one foot down very slowly. Creak! “Oops!” says Bao. “That was me!”',
  'Now Kiko has a special job. He shouts SURPRISE at every party! And he rings the gong when it’s time for dinner. BONG!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Cherry Blossom Valley there is a ninja school. Kiko the little red panda goes there with {name} and Dream. Kiko loves being a ninja. But Kiko is very, very LOUD.',
  'Today is old Grandmaster Bao’s birthday. The ninjas plan a surprise party. Their mission: sneak the cake into the party room without Bao hearing.',
  'The ninjas tiptoe down the hall with the cake. Tiptoe, tiptoe. But Kiko’s sandals go SQUEAK, SQUEAK, SQUEAK!',
  '“I’ve got an idea,” whispers {name}. They wrap soft scarves around Kiko’s sandals. No more squeak! But wheee, he slides all the way down the hall.',
  'Kiko hides behind a big flower pot, very still. Then a cherry blossom petal tickles his nose. Ah… ah… ACHOO!',
  'He steps on a rubber duck. SQUEEEAK! He jumps and lands in a stack of pots. CLANG! BANG! BONG!',
  'A door opens. Bao looks out! “Freeze!” whispers {name}. They all stand as still as statues. “Nice statues,” says Bao, and shuts the door.',
  '“Shhh!” say all the other ninjas. Kiko hangs his head. “I am the loudest ninja ever. I am the worst ninja ever.”',
  'Everyone hides in the party room, under tables and behind curtains. The lights go out. The door creaks open. Here comes Bao!',
  'The ninjas whisper, “surprise,” very, very softly. Too softly! Bao doesn’t hear a thing. He yawns and turns around to go to bed!',
  'Kiko wants to shout. He wants to shout so much! He puts both paws over his mouth and holds it in. His cheeks get rounder and rounder.',
  '{name} nudges Kiko. “Kiko! This is your job! Nobody can do it but you. Be LOUD!”',
  'Kiko takes a huge breath. “SURPRISE!!!” The lanterns swing. Bao jumps so high his hat flies off. Then he laughs a big belly laugh.',
  'They eat cake together. Bao gives Kiko a gold ribbon. “A ninja must be quiet sometimes,” he says. “And sometimes, a ninja must be LOUD!”',
  '“Let me show you how to tiptoe,” says Bao. “It took me fifty years to learn.” Slowly, slowly, he puts one foot down. CREAK! “Fifty-one,” says Bao.',
  'Now Kiko is the Official Surprise Shouter, and he rings the dinner gong every night. BONG! And he practices tiptoeing, too. Squeak… a little less.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Cherry Blossom Valley, under the pink trees, there is a ninja school. Kiko the little red panda goes there with {name} and Dream the bunny. Kiko loves being a ninja more than anything. But Kiko is very, very LOUD.',
  'Today is old Grandmaster Bao’s birthday. The ninjas plan a secret surprise party. Their mission: sneak a giant cake into the party room without Bao hearing a single sound.',
  'The ninjas tiptoe down the long wooden hall, carrying the cake. Tiptoe, tiptoe, tiptoe. But Kiko’s new sandals go SQUEAK, SQUEAK, SQUEAK with every step!',
  '“I’ve got an idea,” whispers {name}. They wrap soft scarves around Kiko’s sandals. Now his feet look like two pillows. No more squeak! But wheee, he slides all the way down the hall.',
  'Kiko hides behind a big flower pot and stays very, very still, just like a real ninja. Then a cherry blossom petal floats down and tickles his nose. Ah… ah… ACHOO!',
  'He steps backward onto a rubber duck. SQUEEEAK! He jumps in surprise and lands right in a tall stack of cooking pots. CLANG! BANG! BONG! CLATTER!',
  'A door opens. Bao looks out! “Freeze!” whispers {name}. They all stand as still as statues. Kiko’s nose itches, but he doesn’t move. “Nice statues,” says Bao, and shuts the door.',
  '“Shhh!” say all the other ninjas at once. Kiko hangs his head and his tail droops. “I am the loudest ninja ever,” he whispers. “I am the worst ninja ever.”',
  'Everyone hides in the party room, under the tables and behind the curtains. The lights go out. Then the door creaks slowly open. Here comes Grandmaster Bao!',
  'The ninjas jump out and whisper, “surprise,” very, very softly, like good quiet ninjas. Too softly! Bao doesn’t hear a thing. He yawns, stretches and turns around to go to bed!',
  'Kiko wants to shout. He wants to shout so much! But a good ninja is quiet. He puts both paws over his mouth and holds it in. His cheeks get rounder and rounder.',
  '{name} nudges Kiko with an elbow. “Kiko! This is your job! Nobody else can do it but you. Be as LOUD as you can!”',
  'Kiko takes the biggest breath of his life. “SURPRISE!!!” The lanterns swing. The windows rattle. Bao jumps so high his hat flies off. Then he laughs a big, booming belly laugh.',
  'They all eat cake together. Then Bao pins a gold ribbon on Kiko. “A good ninja must be quiet sometimes,” he says, “and sometimes, a good ninja must be LOUD!”',
  '“Let me show you how to tiptoe,” says Bao. “It took me fifty years to learn.” Slowly, slowly, he puts one foot down. CREAK! Everyone looks at the floor. “Fifty-one,” says Bao.',
  'Now Kiko is the school’s Official Surprise Shouter, and he rings the dinner gong every night. BONG! And he practices his tiptoeing, too. Squeak… squeak… a little bit less every day.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Cherry Blossom Valley, under the pink trees, there is a ninja school. Kiko the little red panda goes there with {name} and Dream the bunny. Kiko loves being a ninja more than anything. But Kiko is very, very, very LOUD.',
  'Today is old Grandmaster Bao’s birthday. The ninjas plan a secret surprise party. Their mission: sneak a giant three-layer cake into the party room without Bao hearing a single sound.',
  'The ninjas tiptoe down the long wooden hall, carrying the wobbly cake. Tiptoe, tiptoe, tiptoe. But Kiko’s brand-new sandals go SQUEAK, SQUEAK, SQUEAK with every single step!',
  '“I have an idea,” whispers {name}. Dream fetches two fluffy scarves, and they wrap up Kiko’s sandals until his feet look like pillows. No squeak at all! There’s just one thing. Fluffy feet are slippery. Wheeeeee! Off goes Kiko.',
  'Kiko hides behind a big flower pot and stays very, very still, just like a real ninja. Then a cherry blossom petal floats down and tickles his nose. Ah… ah… ah… ACHOO!',
  'He steps backward onto a rubber duck. SQUEEEAK! He jumps in surprise and lands right in a tall stack of cooking pots. CLANG! BANG! BONG! CLATTER! A lid rolls all the way down the hall.',
  'Creak. Bao’s door opens, and one sleepy eye looks out. “Freeze!” whispers {name}. They all stand like statues, with a big hat over the cake. Bao looks at them. “I don’t remember buying those,” he says.',
  '“Shhh!” say all the other ninjas at once. Kiko hangs his head and his stripy tail droops. “I am the loudest ninja ever,” he whispers. “I am the worst ninja in the whole valley.”',
  'Everyone hides in the party room, under the tables and behind the curtains. The lights go out. Then the door creaks slowly open. Here comes Grandmaster Bao, in his slippers!',
  'The ninjas jump out and whisper, “surprise,” very, very softly, like good quiet ninjas. Much too softly! Bao doesn’t hear a thing. He yawns, stretches and turns around to go to bed!',
  'Kiko has both paws over his mouth. All day long, everyone has told him to hush, and now he’s trying his very best. There’s a big sound inside him, and it wants to come out. {name} looks at him, and sees.',
  '{name} nudges Kiko with an elbow. “Kiko! This is your job! Nobody else can do it but you. Be as LOUD as you possibly can!”',
  'Kiko takes the biggest breath of his whole life. “SURPRISE!!!” The lanterns swing. The windows rattle. Bao jumps so high his hat flies off. Then he laughs a big, booming belly laugh.',
  'They all eat cake together. Then Bao pins a shiny gold ribbon on Kiko’s jacket. “A good ninja must be quiet sometimes,” he says, “and sometimes, a good ninja must be LOUD!”',
  '“Shall I tell you a secret?” says Bao. “I was a loud ninja, too. It took me fifty years to learn to tiptoe. Watch.” Slowly, softly, he puts down one fuzzy slipper. CREEEAK! They look at each other.',
  'Now Kiko is the school’s Official Surprise Shouter, and he rings the dinner gong every night. BONG! And he practices his tiptoeing, too. Squeak… squeak… a tiny bit less every day.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In Cherry Blossom Valley, under the pink trees, there is a ninja school. Kiko the little red panda goes there with {name} and Dream the bunny. Kiko loves being a ninja more than anything. There is just one problem. Kiko is very, very, very LOUD.',
  'Today is old Grandmaster Bao’s birthday, and he thinks everyone has forgotten. The ninjas plan a secret surprise party. Their mission: sneak a giant three-layer cake into the party room without Bao hearing a single sound.',
  'The ninjas tiptoe down the long wooden hall, carrying the wobbly cake between them. Tiptoe, tiptoe, tiptoe. But Kiko’s brand-new sandals go SQUEAK, SQUEAK, SQUEAK with every single step!',
  '“I have an idea,” whispers {name}. Dream fetches two fluffy scarves, and they wrap up Kiko’s sandals until his feet look like pillows. No squeak at all! There’s just one thing. Fluffy feet are slippery. Very slippery. Wheeeeee! Off goes Kiko.',
  'Kiko hides behind a big flower pot and stays very, very still, just like a real ninja in a story. Then a cherry blossom petal floats down and tickles his nose. Ah… ah… ah… ACHOO!',
  'He steps backward onto somebody’s rubber duck. SQUEEEAK! He jumps in surprise and lands right in a tall stack of cooking pots. CLANG! BANG! BONG! CLATTER! A lid rolls all the way down the hall and spins to a stop.',
  'Creak. Bao’s door opens, and one sleepy eye looks out. “Freeze!” whispers {name}. They all stand like statues, with a big hat over the cake. Bao looks at them. “I don’t remember buying those,” he says, and he shuffles back inside.',
  '“Shhh!” say all the other ninjas at once. Kiko hangs his head, and his stripy tail droops to the floor. “I am the loudest ninja ever,” he whispers. “I am the worst ninja in the whole valley.”',
  'Everyone hides in the party room, under the tables and behind the curtains, holding their breath. The lights go out. Then the door creaks slowly open. Here comes Grandmaster Bao, in his fuzzy slippers!',
  'The ninjas jump out and whisper, “surprise,” very, very softly, like good quiet ninjas. Much too softly! Bao doesn’t hear a thing. He yawns, stretches, scratches his ear and turns around to go to bed!',
  'Kiko has both paws over his mouth. All day long, everyone has told him to hush, and now he’s trying his very best. There’s a big sound inside him, and it wants to come out. His cheeks are as round as two plums. {name} looks at him, and sees.',
  '{name} nudges Kiko with an elbow. “Kiko! This is your job! Nobody else in the whole school can do it but you. Be as LOUD as you possibly can!”',
  'Kiko takes the biggest breath of his whole life. “SURPRISE!!!” The lanterns swing. The windows rattle. Bao jumps so high that his hat flies off and lands on the cake. Then he laughs a big, booming belly laugh.',
  'They all eat cake together, hat crumbs and all. Then Bao pins a shiny gold ribbon on Kiko’s jacket. “A good ninja must be quiet sometimes,” he says, “and sometimes, a good ninja must be LOUD!”',
  '“Shall I tell you a secret?” says Bao. “I was a loud ninja, too. It took me fifty years to learn to tiptoe. Watch.” Slowly, softly, he puts down one fuzzy slipper. CREEEAK! They look at each other. “Fifty-one years,” says Bao, and they giggle.',
  'Now Kiko is the school’s Official Surprise Shouter, and he rings the dinner gong every night. BONG! And he still practices his tiptoeing, too. Squeak… squeak… a tiny bit less every single day.',
];

export default {
  id: 'ninja-who-was-too-loud',
  title: 'The Ninja Who Was Too Loud',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'Kiko the little red panda loves ninja school, but his sandals squeak, his nose sneezes and pots go CLANG. At Grandmaster Bao’s surprise party, {name} finds the perfect job for the loudest ninja.',
  lesson:
    'Everyone has something they are good at, and there is a time to be quiet and a time to be loud.',
  artStyle:
    'Bright, playful picture-book art in glowing gouache: a peaceful ninja school with paper lanterns, wooden halls and pink cherry blossom trees, a little red panda in a blue ninja outfit and squeaky sandals, a kind old giant panda grandmaster with a long beard, fuzzy slippers and a tall hat, a three-layer birthday cake, a tumble of cooking pots, warm evening light with a soft starry sky in the windows, funny and gentle, no weapons. Dream is a white bunny with a pink nose in a ninja headband. The child wears a ninja headband.',
  scenes: [
    'Kiko the little red panda at ninja school with the child and Dream, shouting cheerfully.',
    'The ninjas planning Grandmaster Bao’s surprise party around a giant cake.',
    'Tiptoeing down the wooden hall with the cake; Kiko’s sandals squeaking.',
    'The hallway: Dream and the child winding fluffy scarves around Kiko’s sandals; Kiko’s feet as big as two pillows, the wobbly cake waiting on a stool.',
    'Kiko behind a flower pot, a cherry blossom petal tickling his nose: ACHOO!',
    'Kiko tumbling into a stack of pots, a lid rolling away.',
    'Grandmaster Bao’s bedroom door open a crack with one sleepy eye and a long beard looking out; the child, Dream and Kiko frozen like garden statues in a row, the cake hidden under a big hat.',
    'The ninjas going “Shhh!”; Kiko hanging his head.',
    'Ninjas hiding under tables in the dark party room; the door creaking open.',
    'Bao yawning and turning to leave while the ninjas whisper.',
    'The dark party room: Kiko with both paws clamped over his own mouth and cheeks puffed out, eyes huge; the child looking from Bao’s back to Kiko, Dream wringing her paws.',
    'The child nudging Kiko: “Be LOUD!”',
    'Kiko shouting SURPRISE!; lanterns swinging; Bao’s hat flying off.',
    'Bao pinning a gold ribbon on Kiko; everyone eating cake.',
    'Bao kneeling on a cushion showing Kiko how to tiptoe in fuzzy slippers; Bao’s own floorboard going creak under him, both of them giggling, the child and Dream copying.',
    'Kiko ringing the big dinner gong: BONG!',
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
      ask: 'What should {name} put on top of Bao’s birthday cake: bamboo candles, or a little sugar panda?',
      options: [
        {
          icon: '🎋',
          label: 'Bamboo candles',
          line: '{name} puts tall bamboo candles on top. Now the ninjas must sneak it to the party room.',
        },
        {
          icon: '🐼',
          label: 'Sugar panda',
          line: '{name} puts a little sugar panda on top. Now the ninjas must sneak it to the party room.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} cheer Kiko up: a high five, or a silly face?',
      options: [
        {
          icon: '🙌',
          label: 'High five',
          line: '{name} gives Kiko a high five. He smiles a little, and they hurry to the party room.',
        },
        {
          icon: '🤪',
          label: 'Silly face',
          line: '{name} makes a silly face. Kiko giggles, and they hurry to the party room.',
        },
      ],
    },
  ],
} satisfies StarterStory;
