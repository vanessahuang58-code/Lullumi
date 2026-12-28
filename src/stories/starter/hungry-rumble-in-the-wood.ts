import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'RUMBLE-GRUMBLE!',
  '“A monster!” says Badger.',
  'Spiky ears! Big drum!',
  '{name} says, “Clues!”',
  'Splish, splosh! Big paws.',
  'Snag, tug! Brown fur.',
  'Thunder? No!',
  'Crunch, crunch. A cave.',
  'A bear! RUMBLE!',
  '“Hmph. Sorry.”',
  'Breakfast for Bear!',
  'Rumble means thank you.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'RUMBLE-GRUMBLE, low and long! What’s that sound in the woods? Something’s out there, big and strong!',
  '“It’s a monster!” says Badger. “I bet it has spiky ears!” But Badger didn’t see it. He just made it up.',
  'Rabbit tells Squirrel. “It has spiky ears and a long nose!” Squirrel tells everyone. “And a tummy like a drum!” Now everyone is scared!',
  '“We don’t know what it is,” says {name}. “Let’s look for clues and find out!”',
  'They walk over the stream. Splish, splosh! There are big paw prints in the mud. They have five toes!',
  'They walk past some thorns. There’s brown fur stuck on one. So it’s big, and it’s brown!',
  'RUMBLE! “It’s thunder!” says Badger. {name} looks up. The sky is blue. It’s not thunder!',
  'They walk up the hill. Crunch, crunch. The sound comes from a cave!',
  'They look in. It’s a sleepy bear! He slept all winter, and now he’s very hungry. The sound was his tummy! RUMBLE-GRUMBLE!',
  '“I’m hungry,” says Bear. “I’m sorry my tummy scared you.”',
  'So everyone brings Bear some breakfast. They bring flowers and nuts and more!',
  'Bear eats it all up. Then his tummy makes a tiny, soft sound. “That means thank you,” says Bear.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'One spring morning, Thistledown Wood was quiet. Then: RUMBLE-GRUMBLE, low and long! Something’s out there, big and strong!',
  'Badger dropped his acorn. “A MONSTER!” he gasped. Badger always expected the worst. “With ears like spiky pine cones!”',
  'Rabbit told Squirrel, “Spiky ears and a nose like a trumpet!” Squirrel told everyone, “AND a tummy like a drum!”',
  '{name} took out a notebook. “Let’s not guess,” said {name}. “Let’s look for clues.” RUMBLE-GRUMBLE, low and long!',
  'Over the stream, splish, splosh! In the mud were big paw prints. Rabbit counted the toes, because Rabbit counted everything. “Five!”',
  'Through the brambles, snag, tug! On a thorn was a tuft of brown fur. {name} wrote it down. Clue two!',
  '“It’s THUNDER!” cried Badger. {name} looked up. The sky was blue, with no clouds at all. Not thunder. Cross it out.',
  'Up the hill, crunch, crunch. The rumble came from a cave. By the door was a big pile of old winter leaves.',
  'Inside, a bear was waking up, yawning a giant yawn. And his tummy went RUMBLE-GRUMBLE! Bears sleep all winter and wake up hungry.',
  '“Hmph,” said Bear. “Too bright. Too early. Too many visitors.” Then he saw their faces. “Oh. Sorry I scared you.”',
  'So everyone brought Bear breakfast. Rabbit brought twelve dandelions. Squirrel brought hazelnuts. Badger brought one very dramatic mushroom.',
  'Bear ate every bite. Then his tummy gave a tiny rumble, soft as a purr. “That one,” said Bear, “means thank you.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'One spring morning, Thistledown Wood was peaceful and still. Birds sang. Buds popped. Then, from somewhere up the hill: RUMBLE-GRUMBLE, low and long! Something’s out there, big and strong!',
  'Badger dropped his acorn. “A MONSTER!” he gasped. Badger always expected the very worst. “I just know it has ears like spiky pine cones. And it’s coming this way. Probably.”',
  'Rabbit told Squirrel, “Spiky ears and a snoring nose like a trumpet!” Squirrel told everyone, very loudly, “Spiky ears, trumpet nose, AND a tummy like a giant drum!” RUMBLE-GRUMBLE!',
  '{name} opened a little notebook and drew a checklist. “Let’s not guess what it looks like,” said {name}. “Let’s follow the sound and look for clues.” RUMBLE-GRUMBLE, low and long!',
  'Over the stream, splish, splosh! In the mud were big round paw prints. Rabbit counted the toes, because Rabbit counted everything. “One, two, three, four, five!” Clue one: big paws, five toes.',
  'Through the brambles, snag, tug! Caught on a thorn was a tuft of soft brown fur. {name} put a tick in the notebook. Clue two: brown fur. RUMBLE-GRUMBLE! Louder now.',
  '“It’s THUNDER!” cried Badger, diving under a fern. {name} looked up. The sky was blue, without a single cloud. “Thunder needs storm clouds,” said {name}, and crossed it out. Wrong guess.',
  'Up the hill, crunch, crunch. The rumble came from a cave. By the door lay a big pile of old leaves, dragged in last autumn. Clue three: something slept here all winter.',
  'Inside, a bear was waking up, stretching and yawning a giant yawn. And his tummy went RUMBLE-GRUMBLE! Bears sleep all winter and wake up in spring very, very hungry. Mystery solved!',
  '“Hmph,” said Bear, still in his nightcap. “Too bright. Too early. Too many visitors.” Then he saw their worried faces. “Oh. Sorry for the scare. My tummy’s been grumbling since February.”',
  'So everyone brought Bear breakfast. Rabbit brought exactly twelve dandelions. Squirrel brought hazelnuts, the ones she remembered burying. Badger brought one very dramatic mushroom.',
  'Bear ate every bite. Then his tummy gave a tiny rumble, soft as a purr. “That one,” said Bear, “means thank you.” “I knew it wasn’t a monster,” said Badger. Nobody said anything.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'One spring morning, Thistledown Wood was peaceful and still. Birds sang. Buds popped. Bees bumbled. Then, from somewhere up the hill, came a sound: RUMBLE-GRUMBLE, low and long! Something’s out there, big and strong!',
  'Badger dropped his acorn. “A MONSTER!” he gasped. Badger always expected the very worst, usually before breakfast. “I just know it has ears like spiky pine cones. And it’s coming this way. Probably.”',
  'Rabbit told Squirrel, “Spiky ears and a snoring nose like a trumpet!” Squirrel, who could never keep anything quiet, told everyone, “Spiky ears, trumpet nose, AND a tummy like a giant drum!” RUMBLE-GRUMBLE!',
  '{name} opened a little notebook and drew a checklist. “Let’s not guess what it looks like,” said {name}. “Guesses get bigger every time you tell them. Let’s follow the sound and look for clues.” RUMBLE-GRUMBLE, low and long!',
  'Over the stream, splish, splosh! In the mud were big round paw prints. Rabbit counted the toes, because Rabbit counted everything. “One, two, three, four, five!” Clue one: big paws, five toes, long claws.',
  'Through the brambles, snag, tug! Caught on a thorn was a tuft of soft brown fur. {name} put a tick in the notebook. Clue two: brown fur. RUMBLE-GRUMBLE! Louder now. Closer now.',
  '“It’s THUNDER!” cried Badger, diving under a fern. {name} looked up. The sky was bright blue, without a single cloud. “Thunder needs storm clouds,” said {name}, and crossed it out. Wrong guess. Badger came out, looking dignified.',
  'Up the hill, crunch, crunch. The rumble was coming from a cave. By the door lay a big pile of old leaves, dragged in last autumn to make a bed. Clue three: something big slept here all winter.',
  'Inside, a bear was waking up, stretching and yawning a giant yawn. And his tummy went RUMBLE-GRUMBLE! Bears sleep all winter and wake up in spring very thin and very, very hungry. Mystery solved!',
  '“Hmph,” said Bear, still in his nightcap. “Too bright. Too early. Too many visitors.” Then he saw their worried faces peeping round the rock. “Oh. Sorry for the scare. My tummy has been grumbling since February.”',
  'So everyone brought Bear breakfast. Rabbit brought exactly twelve dandelions. Squirrel brought hazelnuts, the ones she remembered burying. Badger brought one very dramatic mushroom and presented it with a bow.',
  'Bear ate every bite. Then his tummy gave a tiny rumble, soft as a purr. “That one,” said Bear, “means thank you.” “I always knew it wasn’t a monster,” said Badger. Nobody said anything. Rabbit counted to ten.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'One spring morning, Thistledown Wood was peaceful and still. Birds sang. Buds popped. Bees bumbled about, still a bit sleepy. Then, from somewhere up the hill, came a sound that shook the bluebells: RUMBLE-GRUMBLE, low and long! Something’s out there, big and strong!',
  'Badger dropped his acorn. “A MONSTER!” he gasped. Badger always expected the very worst, usually before breakfast and often after it too. “I just know it has ears like spiky pine cones. And it’s coming this way. Probably. Almost certainly.”',
  'Rabbit told Squirrel, “Spiky ears and a snoring nose like a trumpet!” Squirrel, who had never kept anything quiet in her whole life, told everyone, “Spiky ears, a trumpet nose, AND a tummy like a giant drum!” RUMBLE-GRUMBLE, low and long!',
  '{name} opened a little notebook and drew a neat checklist. “Let’s not guess what it looks like,” said {name}. “Guesses get bigger every time you tell them. Let’s follow the sound and look for real clues.” RUMBLE-GRUMBLE, low and long! Something’s out there, big and strong!',
  'Over the stream, splish, splosh! In the soft mud were big round paw prints. Rabbit counted the toes, because Rabbit counted absolutely everything. “One, two, three, four, five!” Clue one: big paws, five toes, long claws. Something heavy walked here.',
  'Through the brambles, snag, tug, snag, tug! Caught on a thorn was a tuft of soft brown fur. {name} put a careful tick in the notebook. Clue two: brown fur. RUMBLE-GRUMBLE! Louder now. Closer now. Badger held Rabbit’s paw.',
  '“It’s THUNDER!” cried Badger, diving headfirst under a fern. {name} looked up. The sky was bright blue, without a single cloud. “Thunder needs storm clouds,” said {name}, and crossed it out. Wrong guess. Badger came out backwards, trying to look dignified.',
  'Up the hill, crunch, crunch, crunch. The rumble was coming from a cave. By the door lay a big pile of old leaves and moss, dragged in last autumn to make a bed. Clue three: something big had slept here all winter long.',
  'Inside, a bear was waking up, stretching and yawning a giant, toothy, morning yawn. And his tummy went RUMBLE-GRUMBLE! Bears sleep all winter without eating a thing, and they wake up in spring thin and very, very hungry. Mystery solved!',
  '“Hmph,” said Bear, still wearing his nightcap. “Too bright. Too early. Too many visitors.” Then he saw their worried faces peeping round the rock, and his grumpy face went soft. “Oh. Sorry for the scare. My tummy has been grumbling since February.”',
  'So everyone brought Bear breakfast. Rabbit brought exactly twelve dandelions. Squirrel brought hazelnuts, the ones she remembered burying, which was about half. Badger brought one very dramatic mushroom and presented it with a deep bow, as if it were a crown.',
  'Bear ate every single bite. Then his tummy gave a tiny rumble, soft as a purr. “That one,” said Bear, “means thank you.” “I always knew it wasn’t a monster,” said Badger. Nobody said anything. Rabbit quietly counted to ten.',
];

export default {
  id: 'hungry-rumble-in-the-wood',
  title: 'The Hungry Rumble in the Wood',
  mood: 'daytime',
  genre: 'mysteries',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'grumpy-heart'],
  blurb:
    'A huge RUMBLE-GRUMBLE shakes Thistledown Wood, and by the time the story has gone round, the monster has spiky ears, a trumpet nose and a drum for a tummy. {name} grabs a notebook and follows the real clues.',
  lesson: 'Look for real clues before you believe a scary guess.',
  artStyle:
    'Bold, chunky spring-woodland picture-book art in thick gouache and crayon texture, with a marching, shout-along energy: a fresh green wood full of bluebells and buds, a muddy stream with stepping stones, a bramble patch, a rocky hill with a cave. Badger is a stout black-and-white worrier with a stripy scarf; Rabbit is a tidy grey rabbit always counting on her paws; Squirrel is a red-brown chatterbox mid-gossip; Bear is a huge, thin, rumpled brown bear in a striped nightcap with a grumpy face that melts. {name} carries a little notebook with a hand-drawn checklist shown on the pages. Imagined “monsters” appear as silly doodles in thought bubbles: pine-cone ears, trumpet nose, drum tummy. Funny and warm, never scary.',
  scenes: [
    'A peaceful spring wood; big RUMBLE-GRUMBLE letters rolling down the hill.',
    'Badger dropping his acorn, a doodle of a pine-cone-eared monster above him.',
    'Rabbit and Squirrel spreading the rumor; the doodle monster growing sillier.',
    '{name} opening a notebook with a clue checklist.',
    'Big five-toed paw prints in the mud; Rabbit counting toes.',
    'A tuft of brown fur on a bramble thorn; {name} ticking the list.',
    'Badger diving under a fern; a clear blue sky with no clouds.',
    'A cave on the hill with a pile of old winter leaves at the door.',
    'A thin bear in a nightcap yawning, his tummy rumbling.',
    'The grumpy bear’s face softening as he sees the worried animals.',
    'Breakfast: twelve dandelions, hazelnuts and one dramatic mushroom.',
    'Bear full and happy, a tiny purring rumble; Badger looking innocent.',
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
      ask: 'What should {name} bring on the clue hunt: a magnifying glass, or binoculars?',
      options: [
        {
          icon: '🔍',
          label: 'Magnifying glass',
          line: '{name} grabs a magnifying glass for looking close.',
        },
        {
          icon: '🔭',
          label: 'Binoculars',
          line: '{name} grabs binoculars for looking far.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} bring for Bear’s breakfast: warm porridge, or a honey bun?',
      options: [
        {
          icon: '🥣',
          label: 'Warm porridge',
          line: '{name} brings a big pot of warm porridge.',
        },
        {
          icon: '🍯',
          label: 'A honey bun',
          line: '{name} brings a sticky honey bun.',
        },
      ],
    },
  ],
} satisfies StarterStory;
