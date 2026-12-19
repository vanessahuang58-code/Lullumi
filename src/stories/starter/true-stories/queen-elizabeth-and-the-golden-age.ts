import type { PageTexts, StarterStory } from '../types';

// A true story told by Merlin the eagle, who loves being in charge a little
// too much: how Queen Elizabeth I of England learned six languages, listened
// before she spoke, loved plays, music and pearls, and ruled for 45 years.
//
// Facts checked against: Royal Collection Trust and The Royal Family,
// "Elizabeth I" (https://www.royal.uk/elizabeth-i); Britannica, "Elizabeth I"
// (https://www.britannica.com/biography/Elizabeth-I); Royal Museums Greenwich,
// "Francis Drake" (https://www.rmg.co.uk). Her motto "Video et taceo" means
// "I see and say nothing." Left out: her mother's death, prison, plots, war.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Merlin. I’m the boss!',
  'A princess! Elizabeth!',
  'Hello! Bonjour! Hola!',
  'A crown! Queen!',
  'Shh. Look. Listen.',
  'Pearls! Sweets!',
  'A play! Clap, clap!',
  'Ships! All the way round!',
  'A golden time!',
  'I listen first!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Merlin. I like being in charge. A lot!',
  'Long ago in England, a princess named Elizabeth was born.',
  'Elizabeth loved to learn. She could speak six languages!',
  'When she grew up, she became queen. Everyone cheered!',
  'Her rule was: look and listen first, then decide. Hmm!',
  'She loved pearls, fancy dresses and sweet treats.',
  'She loved plays and music. Actors put on shows just for her!',
  'A sailor sailed all the way around the world and came home!',
  'She was queen for 45 years. People called it the Golden Age.',
  'Okay, {name}, I’ll listen first. What do you think?',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Merlin the eagle, and I’m in charge of this story! Rule number one: everybody listens to me. Ahem!',
  'About 490 years ago in England, a baby princess named Elizabeth was born. Her father was King Henry the Eighth.',
  'Elizabeth loved her lessons. She learned to speak at least six languages, including French, Spanish, Italian and Latin!',
  'When she was 25, Elizabeth became queen. Crowds lined the streets to cheer for her new crown.',
  'Her motto meant “I see and say nothing.” She watched and listened carefully before deciding. Listened? Before bossing? Hmm.',
  'Queen Elizabeth loved pearls, sparkly dresses, dancing and sweet treats. She had a big sweet tooth!',
  'She loved plays and music. Actors came to her palace to put on shows, and some were written by William Shakespeare!',
  'In her time, a sailor named Francis Drake sailed all the way around the world. When he came home, she made him a knight.',
  'Elizabeth was queen for 45 years. People still call that time the Golden Age.',
  'Okay, {name}, let me try it her way. I’ll listen first. So, what do you think we should do next?',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Merlin the eagle, and I am in charge of this story, as usual. I have my starry hat and my Big Book of Plans. Rule number one: everybody listens to Merlin. Ahem! Now, let me tell you about a queen.',
  'About 490 years ago, in 1533, in England, a baby princess named Elizabeth was born. Her father was the famous King Henry the Eighth, who was very fond of being in charge too.',
  'Elizabeth loved her lessons. She learned to speak at least six languages, including French, Spanish, Italian, Latin and Greek! When she was eleven, she translated a whole book as a present.',
  'In 1558, when she was 25, Elizabeth became queen. Crowds lined the streets of London to cheer, and there were music, flowers and parades.',
  'Elizabeth had a motto in Latin that meant “I see and say nothing.” She watched carefully and listened to her advisers before she made up her mind. Listened? Before bossing anyone? Hmm. Interesting.',
  'Queen Elizabeth loved pearls, sparkly dresses with huge ruffled collars, dancing and sweet treats. She had such a big sweet tooth that sugar was one of her favorite things!',
  'She loved plays and music. Actors came to her palace to put on shows, and some of those plays were written by William Shakespeare, the most famous playwright ever!',
  'In her time, a sailor named Francis Drake sailed his ship all the way around the world, and came home again. Queen Elizabeth went aboard his ship and made him a knight: Sir Francis!',
  'Elizabeth was queen for 45 years. England grew strong and full of poems, plays and music. People still call that time the Golden Age.',
  'Okay, {name}. Let me try this the Elizabeth way. I’ll close my Big Book of Plans and listen first. So, what do you think we should do next?',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Merlin the eagle, and I am in charge of this story, as usual. I have my starry wizard hat and my Big Book of Plans, so naturally I know best. Rule number one: everybody listens to Merlin. Ahem! Now, let me tell you about a queen who was very good at being in charge.',
  'About 490 years ago, in 1533, in England, a baby princess named Elizabeth was born at a palace beside the River Thames. Her father was the famous King Henry the Eighth, who was extremely fond of being in charge too.',
  'Elizabeth loved her lessons and studied for hours every day. She learned to speak at least six languages, including French, Spanish, Italian, Latin and Greek! When she was only eleven, she translated a whole book into another language and gave it as a present.',
  'In 1558, when she was 25 years old, Elizabeth became queen. Crowds lined the streets of London to cheer her, with music, flowers and children giving speeches as she rode by.',
  'Elizabeth had a motto in Latin, “Video et taceo,” which means “I see and say nothing.” She watched carefully and listened to her wise advisers before she made up her mind. Listened? Before bossing anyone? Hmm. Interesting. Very interesting.',
  'Queen Elizabeth loved pearls, sparkly dresses with huge ruffled collars, dancing and sweet treats. She had such a big sweet tooth that sugar was one of her very favorite things, and the palace cooks made sugar sculptures just for her!',
  'She loved plays and music, and she played music herself. Actors came to her palace to put on shows, especially at Christmas, and some of those plays were written by William Shakespeare, the most famous playwright who ever lived!',
  'In her time, a sailor named Francis Drake sailed his ship, the Golden Hind, all the way around the world, and came home again three years later. Queen Elizabeth went aboard his ship and made him a knight: Sir Francis Drake!',
  'Elizabeth was queen for 45 years. England grew strong and was full of poems, plays, music and new ideas. People still call that time the Golden Age, or the Elizabethan Age, after her.',
  'Okay, {name}. Let me try this the Elizabeth way. I’ll close my Big Book of Plans, fold my wings and listen first. It feels a bit funny. So, what do you think we should do next? I’m all ears. Well, all feathers.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Merlin the eagle, and I am in charge of this story, as usual. I have my starry wizard hat and my Big Book of Plans, so naturally I know best about everything. Rule number one: everybody listens to Merlin. Rule number two: see rule number one. Ahem! Now, let me tell you about a queen who was very, very good at being in charge.',
  'About 490 years ago, in 1533, in England, a baby princess named Elizabeth was born at a palace beside the River Thames. Her father was the famous King Henry the Eighth, who was extremely fond of being in charge too, and of very large dinners.',
  'Elizabeth loved her lessons and studied for hours every day with her teachers. She learned to speak at least six languages, including French, Spanish, Italian, Latin and Greek! When she was only eleven, she translated a whole book into another language by hand and gave it to her stepmother as a present.',
  'In 1558, when she was 25 years old, Elizabeth became queen. Crowds lined the streets of London to cheer her, with music playing, flowers thrown, and children reciting speeches as she rode by. She stopped to listen to them all.',
  'Elizabeth had a motto in Latin, “Video et taceo,” which means “I see and say nothing.” She watched carefully, asked questions, and listened to her wise advisers before she made up her mind, even when everyone wanted an answer right away. Listened? Before bossing anyone? Hmm. Interesting. Very, very interesting.',
  'Queen Elizabeth loved pearls, sparkly dresses with enormous ruffled collars, dancing and sweet treats. She had such a big sweet tooth that sugar was one of her very favorite things, and the palace cooks made whole castles and animals out of sugar just for her!',
  'She loved plays and music, and she played the keyboard herself. Actors came to her palace to put on shows, especially at Christmas, and some of those plays were written by William Shakespeare, the most famous playwright who ever lived. Imagine having Shakespeare as your entertainment!',
  'In her time, a sailor named Francis Drake sailed his ship, the Golden Hind, all the way around the world, and came home again almost three years later. Queen Elizabeth went aboard his ship and made him a knight right there on the deck: Sir Francis Drake!',
  'Elizabeth was queen for 45 years. England grew strong and was bursting with poems, plays, music, maps and new ideas. People still call that time the Golden Age, or the Elizabethan Age, after the queen who listened before she spoke.',
  'Okay, {name}. Let me try this the Elizabeth way. I’ll close my Big Book of Plans, fold my wings and listen first. It feels a bit funny, like wearing my hat backwards. So, what do you think we should do next? I’m all ears. Well, all feathers. Go on. I’m listening.',
];

export default {
  id: 'queen-elizabeth-and-the-golden-age',
  title: 'Queen Elizabeth and the Golden Age',
  mood: 'daytime',
  genre: 'trueLeaders',
  blurb:
    'Bossy Merlin the eagle wants to be in charge of this story, but the true story of Queen Elizabeth I has a surprise for him: the queen who spoke six languages, loved plays and pearls, and ruled England for 45 years always listened first. {name} picks a royal treasure and a part in a play.',
  lesson:
    'True facts: Elizabeth I (1533-1603) studied at least six languages, became queen at 25 in 1558, had the motto “I see and say nothing,” loved music, dancing and plays (including Shakespeare’s), knighted Francis Drake after his voyage around the world, and ruled for 45 years. Good leaders listen first.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a Tudor palette: ruby red, gold, pearl white, deep green velvet and Thames blue, with little patterned borders like old embroidery. Merlin is a proud brown eagle with a white head, a starry purple wizard hat and a big leather Big Book of Plans under one wing; he narrates from the corner of each page, often pointing importantly. The history pages show England about 490 to 420 years ago: a palace on the river, little Elizabeth at a desk with books and quills, a coronation parade in London with flower-throwing crowds, Queen Elizabeth with red hair, a pearl-covered gown and a huge white ruff, a sugar sculpture banquet, actors performing on a palace stage, and the Golden Hind ship on the river with the queen knighting Drake. No war, no prisons.',
  scenes: [
    'Merlin the eagle in his starry wizard hat, standing on a stack of books, pointing importantly at his Big Book of Plans; the child grinning up at him.',
    'A grand Tudor palace beside a river long ago; a baby princess in a lace cradle; King Henry the Eighth looking proud.',
    'Young Elizabeth at a wooden desk covered in books and quills, writing in a neat hand, speech bubbles saying hello in different languages.',
    'A coronation parade through old London: Elizabeth in a golden gown and crown, crowds cheering, flowers flying, children giving a speech.',
    'Queen Elizabeth sitting quietly on her throne, listening carefully to advisers; Merlin in the corner, beak open in surprise.',
    'Queen Elizabeth in a pearl-covered gown with a huge white ruff, at a banquet table with sugar sculptures of castles and swans.',
    'A palace hall at Christmas with actors performing a play on a little stage, the queen clapping; the child in a costume on stage.',
    'The Golden Hind ship on the river, flags flying; Queen Elizabeth touching a kneeling Francis Drake on the shoulder with a sword to make him a knight.',
    'A golden map of England full of tiny theatres, music, books and ships; Queen Elizabeth smiling over it.',
    'Merlin with his Big Book of Plans closed and his wings folded, listening to the child with his head tilted; a golden sunset behind them.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'Which royal treasure should {name} wear to the palace: a long string of pearls, or a giant ruffled collar?',
      options: [
        {
          icon: '📿',
          label: 'A string of pearls',
          line: '{name} puts on a long string of pearls, just like the queen’s.',
        },
        {
          icon: '🤍',
          label: 'A ruffled collar',
          line: '{name} puts on a giant ruffled collar, so big it looks like a dinner plate.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'The actors need one more player. Which part should {name} play: a fairy, or a king?',
      options: [
        {
          icon: '🧚',
          label: 'A fairy',
          line: '{name} flutters onto the stage as a fairy, and the queen claps.',
        },
        {
          icon: '👑',
          label: 'A king',
          line: '{name} marches onto the stage as a king, and the queen claps.',
        },
      ],
    },
  ],
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'grumpy-heart', 'ask-why'],
} satisfies StarterStory;
