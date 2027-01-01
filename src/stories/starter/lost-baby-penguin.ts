import type { PageTexts, StarterStory } from './types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'One snowy morning, {name} hears a tiny honk in the garden. Sitting on a chunk of ice is a fluffy grey baby penguin. “Pip,” says the penguin. Pip is lost, and very far from home.',
  'Pip points his flipper toward the sea. So {name}, Lumi the fox and Dream the bunny pack a backpack with scarves, mittens and fish crackers, and set off in a little red boat.',
  'Out at sea, a huge friendly whale rises up beside them. “I’m Grandma Blue,” she rumbles. “Climb on!” They ride on her back past shining icebergs, and her spout sprays like a fountain.',
  'At last they reach the land of ice. Everything is white and sparkly. Pip shows them how penguins travel, and they all slide down an icy hill on their tummies. Wheee!',
  'Then a snowstorm blows in. Everything is whirling white. They hold paws and flippers and walk in a line, slowly, slowly. Lumi’s tail glows like a lantern to show the way.',
  'The storm clears, and there it is: Pip’s home! Thousands of penguins, all black and white, all honking. “Which one is your mum?” asks Dream. Oh dear. They all look the same!',
  'Everyone thinks hard. Then {name} remembers something. “Penguin families know each other’s voices! Pip, sing your special song!”',
  'So Pip takes a deep breath and sings his squeaky little song. All the penguins go quiet. And far, far away, one voice sings the very same song back.',
  'A penguin waddles through the crowd as fast as she can. It’s Pip’s mum! Pip slides straight into a big penguin hug, and the whole colony honks and flaps hooray.',
  'Pip gives {name} a smooth round pebble, the best present a penguin can give. Then Grandma Blue carries them home. And the pebble on {name}’s windowsill always stays a little bit cold.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'One snowy morning, {name} hears a tiny honk coming from the garden. Sitting on a chunk of ice that floated down the river is a fluffy grey baby penguin. “Pip,” says the penguin, shivering. Pip is lost, and very far from home.',
  'Pip points one small flipper toward the sea. So {name}, Lumi the fox and Dream the bunny pack a backpack with scarves, mittens and a big bag of fish crackers, and set off together in a little red boat.',
  'Out at sea, an enormous friendly whale rises up beside the boat. “I’m Grandma Blue,” she rumbles. “Climb aboard!” They ride on her wide back past shining icebergs, and her spout sprays up like a fountain.',
  'At last they reach the land of ice. Everything is white and blue and sparkly. Pip shows them how penguins travel fastest, and they all slide down an icy hill on their tummies. Wheeeee!',
  'Then a snowstorm blows in. Everything is whirling, swirling white. They hold paws and flippers and walk in a careful line, slowly, slowly. Lumi’s tail glows like a little lantern to show the way.',
  'The storm clears, and there it is: Pip’s home! Thousands and thousands of penguins, all black and white, all honking at once. “Which one is your mum?” asks Dream. Oh dear. They all look exactly the same!',
  'Everyone thinks very hard. Then {name} remembers something from a nature book. “Penguin families know each other’s voices! Every family has its own song. Pip, sing yours!”',
  'So Pip takes a deep breath and sings his squeaky little song. One by one, all the penguins go quiet to listen. And far, far away, one voice sings the very same song back.',
  'A penguin waddles through the crowd as fast as her feet can go. It’s Pip’s mum! Pip slides straight into a big, warm penguin hug, and the whole colony honks and flaps hooray.',
  'Pip gives {name} a smooth round pebble, the best present a penguin can ever give. Then Grandma Blue carries them all the way home. And the pebble on {name}’s windowsill always stays a little bit cold.',
];

/** Ages 6-7 at the hardest level and ages 8-9 at the middle level share these words. */
const sixToSevenChallenging: PageTexts = [
  'One snowy morning, {name} hears a tiny honk coming from the bottom of the garden. Sitting on a chunk of ice that has floated all the way down the river is a fluffy grey baby penguin, no bigger than a teapot. “Pip,” says the penguin, shivering. Pip is lost, and very, very far from home.',
  'Pip points one small flipper firmly toward the sea. So {name}, Lumi the fox and Dream the bunny pack a backpack with woolly scarves, mittens, a flask of cocoa and a big bag of fish crackers, and set off together in a little red rowing boat.',
  'Out at sea, an enormous friendly whale rises up beside the boat, as big as a house. “I’m Grandma Blue,” she rumbles in a voice like distant thunder. “Climb aboard!” They ride on her wide, smooth back past shining icebergs, and her spout sprays up like a fountain.',
  'At last they reach the land of ice. Everything is white and pale blue and sparkly, and their breath makes little clouds. Pip shows them how penguins travel fastest, and they all flop down and slide down an icy hill on their tummies. Wheeeeee!',
  'Then, suddenly, a snowstorm blows in. Everything is whirling, swirling white, and they can hardly see their own feet. They hold paws and flippers and walk in a careful line, slowly, slowly. Lumi’s tail glows like a little lantern to show the way.',
  'At last the storm clears, and there it is: Pip’s home! Thousands and thousands of penguins stand on the ice, all black and white, all honking at once. “Which one is your mum?” asks Dream. Oh dear. They all look exactly the same!',
  'Everyone thinks very hard. Pip’s flippers droop. Then {name} remembers something from a nature book. “Penguin families know each other’s voices! Every family has its very own song. Pip, sing yours, as loud as you can!”',
  'So Pip takes the deepest breath of his whole life and sings his squeaky little song. One by one, all the penguins stop honking to listen. The ice goes completely quiet. And far, far away, one voice sings the very same song back.',
  'A penguin waddles through the crowd as fast as her feet can possibly go, saying “excuse me, excuse me.” It’s Pip’s mum! Pip slides straight into a big, warm penguin hug, and the whole colony honks and flaps hooray.',
  'Pip gives {name} a smooth round pebble, which is the very best present a penguin can ever give. Then Grandma Blue carries them all the way home across the sea. And the pebble on {name}’s windowsill always stays a little bit cold.',
];

export default {
  id: 'lost-baby-penguin',
  title: 'The Lost Baby Penguin',
  mood: 'daytime',
  genre: 'adventure',
  blurb:
    'A fluffy baby penguin named Pip turns up in your garden, lost and far from home. You, Lumi and Dream sail, ride a whale and brave a snowstorm to take Pip back to the land of ice.',
  lesson:
    'Helping someone find their way home is a true adventure, and the people who love you always know your voice.',
  artStyle:
    'Crisp, sparkling adventure picture-book art with soft gouache and glittering snow textures: a fluffy grey baby penguin named Pip, a little red rowing boat on a deep blue sea, an enormous gentle blue whale with a fountain spout, towering icebergs, a white and pale-blue land of ice, a whirling snowstorm lit by a glowing fox tail, a vast colony of black-and-white penguins. Icy blues and whites with warm reds and oranges. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Brave, bright and heartwarming.',
  scenes: [
    'A snowy garden: the child finding a fluffy grey baby penguin sitting on a chunk of ice.',
    'The child, Lumi the orange fox and Dream the white bunny in scarves setting off in a little red boat, Pip pointing toward the sea.',
    'The friends riding on the back of an enormous friendly blue whale past icebergs, her spout spraying like a fountain.',
    'A sparkling land of ice: the friends and Pip sliding down an icy hill on their tummies.',
    'A whirling snowstorm: the friends holding paws and flippers in a line, Lumi’s tail glowing like a lantern.',
    'A vast colony of thousands of black-and-white penguins; the friends looking puzzled.',
    'The child explaining a big idea to Pip, who looks hopeful.',
    'Pip singing his squeaky song; all the penguins quiet and listening; one far-away penguin singing back.',
    'Pip sliding into a big hug with his mum; the colony flapping and cheering.',
    'Pip giving the child a smooth round pebble; later, the pebble on a windowsill at home.',
  ],
  text: {
    '2-3': {
      simple: [
        'Honk! A baby penguin!',
        'Off we go!',
        'A big whale! Ride!',
        'Slide! Wheee!',
        'Snow! Hold paws.',
        'So many penguins!',
        'Sing, Pip!',
        'Pip sings!',
        'Mum! Hug!',
        'A pebble for {name}!',
      ],
      harder: [
        'A baby penguin is lost!',
        'The friends sail off to help.',
        'They ride on a big whale.',
        'They slide on their tummies!',
        'Snow! They hold paws tight.',
        'So many penguins! Which is Mum?',
        '“Sing your song!” says {name}.',
        'Pip sings. Someone sings back!',
        'It’s Mum! A big penguin hug!',
        'Pip gives {name} a pebble.',
      ],
      challenging: [
        'A baby penguin named Pip is lost in the garden!',
        'The friends sail off in a little red boat.',
        'A big kind whale gives them a ride. Splash!',
        'In the land of ice, they slide on their tummies!',
        'A snowstorm! They hold paws and walk slowly.',
        'So many penguins! They all look the same!',
        '“Sing your special song, Pip!” says {name}.',
        'Pip sings. Far away, someone sings it back!',
        'It’s Pip’s mum! A big warm penguin hug!',
        'Pip gives {name} a smooth pebble. Thank you!',
      ],
    },
    '4-5': {
      simple: [
        '{name} finds a baby penguin in the snow. His name is Pip. He is lost, and he wants to go home.',
        'Pip’s home is far away, where it’s icy cold. So {name}, Lumi and Dream pack scarves and fish crackers. They sail off with Pip in a boat.',
        'They meet a big, kind whale. Her name is Grandma Blue. “Get on my back!” she says. She gives them a ride!',
        'They come to the land of ice. Pip shows them how penguins go down a hill. They slide on their tummies! Whee!',
        'Now it’s snowing very hard. They hold hands so nobody gets lost. Lumi’s tail glows to light the way.',
        'They find Pip’s home! But there are lots and lots of penguins, and they all look the same. Which one is his mum?',
        '“Penguins know their family’s voices,” says {name}. “If you sing, Pip, your mum will know it’s you!”',
        'So Pip sings his song. Everyone is quiet. Far away, one penguin sings the same song back!',
        'It’s Pip’s mum! She runs to him, and they have a big penguin hug. Hooray!',
        'Pip gives {name} a smooth little stone. When penguins like you, that’s what they give you!',
      ],
      harder: [
        'One snowy morning, {name} finds a fluffy grey baby penguin on a chunk of ice. “Pip,” it says. Pip is lost!',
        'Penguins live far away, where it’s icy cold. So {name}, Lumi and Dream pack scarves, mittens and fish crackers. They sail off with Pip in a little red boat.',
        'A huge friendly whale named Grandma Blue gives them a ride on her back, past shining icebergs.',
        'In the sparkly land of ice, Pip shows them how penguins travel: sliding down a hill on their tummies!',
        'A snowstorm blows in! They hold paws and flippers and walk slowly. Lumi’s glowing tail lights the way.',
        'They find Pip’s home: thousands of penguins, all honking. But which one is Mum? They all look the same!',
        '{name} has an idea. “Penguin families know each other’s voices! Pip, sing your special song, and your mum will know it’s you!”',
        'Pip sings his squeaky song. All the penguins go quiet. Far away, one voice sings the same song back!',
        'Pip’s mum waddles through the crowd. Pip slides into a big penguin hug, and everyone cheers!',
        'Pip gives {name} a smooth round pebble, the best present a penguin can give. Then it’s time to go home.',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: sixToSevenChallenging,
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: sixToSevenChallenging,
      challenging: [
        'One snowy morning, {name} hears a tiny, worried honk coming from the bottom of the garden. Sitting on a chunk of ice that has floated all the way down the river is a fluffy grey baby penguin, no bigger than a teapot. “Pip,” says the penguin, shivering and blinking. Pip is lost, and very, very far from home.',
        'Pip points one small flipper firmly toward the sea, as if to say, “That way.” So {name}, Lumi the fox and Dream the bunny pack a backpack with woolly scarves, mittens, a flask of hot cocoa and a big bag of fish crackers, and set off together in a little red rowing boat.',
        'Out at sea, an enormous friendly whale rises up beside the boat, as big as a house and twice as gentle. “I’m Grandma Blue,” she rumbles in a voice like distant thunder. “Climb aboard!” They ride on her wide, smooth back past shining icebergs, and every so often her spout sprays up like a fountain.',
        'At last they reach the land of ice. Everything is white and pale blue and glittering, and their breath makes little clouds in the cold air. Pip shows them how penguins travel fastest, and they all flop down and toboggan down an icy hill on their tummies, laughing the whole way. Wheeeeee!',
        'Then, without any warning, a snowstorm blows in. Everything is whirling, swirling white, and they can hardly see their own feet. They hold paws and flippers tightly and walk in a careful line, one step at a time, slowly, slowly. Lumi’s tail glows like a little lantern to show the way.',
        'At last the storm clears, and there it is: Pip’s home! Thousands upon thousands of penguins stand on the ice, all black and white, all honking at once, like the noisiest playground in the world. “Which one is your mum?” asks Dream. Oh dear. They all look exactly the same!',
        'Everyone thinks very hard. Pip’s little flippers droop. Then {name} remembers something from a nature book at the library. “Penguin families know each other’s voices! Even in a huge crowd, every family has its very own song. Pip, sing yours, as loud as you possibly can!”',
        'So Pip takes the deepest breath of his whole life and sings his squeaky little song. One by one, all the penguins stop honking to listen, until the ice is completely, wonderfully quiet. And from far, far away, one voice sings the very same song back.',
        'A penguin comes waddling through the crowd as fast as her feet can possibly go, saying “excuse me, excuse me, pardon me.” It’s Pip’s mum! Pip slides straight into a big, warm penguin hug, and the whole colony honks and flaps hooray.',
        'Pip gives {name} a smooth round pebble, which is the very best present a penguin can ever give. Then Grandma Blue carries them all the way home across the sparkling sea. And the pebble on {name}’s windowsill always stays a little bit cold, like a tiny piece of the land of ice.',
      ],
    },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'How should {name} thank Grandma Blue for the ride: sing her a song, or share the fish crackers?',
      options: [
        {
          icon: '🎵',
          label: 'Sing her a song',
          line: '{name} sings a sea song, and Grandma Blue hums along so deeply the water tickles.',
        },
        {
          icon: '🐟',
          label: 'Share fish crackers',
          line: '{name} tosses a fish cracker. Grandma Blue catches it, very politely, and winks.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help Pip be heard: lift Pip up high, or hush the crowd first?',
      options: [
        {
          icon: '🙌',
          label: 'Lift Pip up high',
          line: '{name} lifts Pip up high, so the little song can float over every penguin head.',
        },
        {
          icon: '🤫',
          label: 'Hush the crowd',
          line: '{name} puts a finger to lips and says, “Shhh!” Thousands of penguins say, “Shhh!” too.',
        },
      ],
    },
  ],
} satisfies StarterStory;
