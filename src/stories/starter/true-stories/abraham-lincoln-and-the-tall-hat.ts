import type { PageTexts, StarterStory } from '../types';

// A true story told by Stretch the giraffe, who is very tall and very shy
// and hates being stared at: how Abraham Lincoln, a tall boy from a log cabin
// who borrowed every book he could find, kept notes in his tall hat, grew a
// beard because a girl wrote to him, and led his country through its hardest
// time.
//
// Facts checked against: National Park Service, "Abraham Lincoln Birthplace"
// (https://www.nps.gov/abli/) and "Lincoln Home"
// (https://www.nps.gov/liho/); Library of Congress, Grace Bedell's 1860
// letter (https://www.loc.gov); Britannica, "Abraham Lincoln"
// (https://www.britannica.com/biography/Abraham-Lincoln). Slavery and the
// Civil War are named gently; his death is left out.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Stretch.',
  'A little cabin!',
  'Books! By the fire!',
  'So tall! A tall hat!',
  'Honest Abe!',
  'A letter! Grow a beard!',
  'Beard! Hello, Grace!',
  'Everyone free!',
  'A cat! A dog!',
  'Stand tall!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Stretch. I’m very tall, and very shy.',
  'Long ago, a boy named Abe was born in a little log cabin.',
  'Abe hardly went to school, so he borrowed books and read by the fire.',
  'He grew very tall. He kept his notes inside his tall hat!',
  'People called him Honest Abe, because he told the truth.',
  'A girl named Grace wrote him a letter: “Grow a beard!”',
  'So he did! He became president and visited Grace.',
  'He worked hard to keep his country together and help everyone be free.',
  'He had cats and a dog named Fido. He loved animals!',
  'Lincoln was tall, and he stood tall. So can I, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Stretch the giraffe. I’m the tallest of all my friends, and the shyest. When everyone looks up at me, I want to hide!',
  'More than 200 years ago, in Kentucky in America, a boy named Abraham Lincoln was born in a little log cabin. Everyone called him Abe.',
  'Abe only went to school for about one year in all. But he borrowed every book he could find and read by the light of the fire.',
  'Abe grew very, very tall. He wore a tall black hat, and he kept letters and notes tucked inside it. A hat with pockets!',
  'People called him Honest Abe, because he always tried to tell the truth, even when it was hard.',
  'One day, an eleven-year-old girl named Grace wrote him a letter. She said his face was thin, and a beard would look nice!',
  'Abe grew a beard. He became president in 1861, and he stopped his train in Grace’s town to say hello!',
  'It was a very hard time. The country split in two. Abe worked to keep it together and to help end slavery, so people could be free.',
  'Abe loved animals. He had cats in the White House, and a dog named Fido back home.',
  'Today, Abe is on the penny and has a giant statue in Washington. He was tall, and he stood tall. Maybe I can too, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Stretch the giraffe. I’m the tallest of all my friends, and the shyest. When everybody looks up at me, I want to fold up like a ladder and hide. That’s why I love this true story about a very tall man.',
  'More than 200 years ago, in Kentucky in America, a baby named Abraham Lincoln was born in a little one-room log cabin. Everyone called him Abe. He grew up on farms, chopping wood and helping his family.',
  'Abe only went to school for about one year in his whole life. But he loved to learn, so he borrowed every book he could find, from neighbors near and far, and read by the light of the fire.',
  'Abe grew very, very tall, taller than almost everyone. He wore a tall black stovepipe hat, and he kept letters and notes tucked inside it, so he wouldn’t lose them.',
  'He worked in a little store, then as a lawyer. People called him Honest Abe, because he always tried to tell the truth and be fair, even when it was hard.',
  'In 1860, when Abe was running to be president, an eleven-year-old girl named Grace Bedell wrote him a letter. She said his face was very thin, and he would look much better with a beard!',
  'Abe grew a beard! He became president in 1861. On his way to Washington, his train stopped in Grace’s town, and he asked to meet her. “You see, I let these whiskers grow for you,” he said.',
  'It was a very hard time for America. The country split in two, and there was a war. Abe worked to keep the country together, and to end slavery, so that no person could ever be owned by another.',
  'Even when he was busy, Abe loved animals. He had cats in the White House, and a dog named Fido back home in Illinois. People say he even fed a cat from the table at a fancy dinner!',
  'Today, Abe is on the penny and the five-dollar bill, and a giant statue of him sits in Washington. He was tall, and he stood tall for what was right. Maybe I can stand tall too, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Stretch the giraffe. I’m the tallest of all my friends, and the shyest. When everybody looks up at me, I want to fold up like a ladder and hide behind a tree. Which doesn’t work, because I’m taller than the tree. That’s why I love this true story about a very tall man.',
  'More than 200 years ago, in 1809, in Kentucky in America, a baby named Abraham Lincoln was born in a little one-room log cabin with a dirt floor. Everyone called him Abe. He grew up on farms, chopping wood, planting corn and helping his family.',
  'Abe only went to school for about one year in his whole life, a few weeks here and there. But he loved to learn, so he borrowed every book he could find, from neighbors near and far, and read by the light of the fire until his eyes were tired.',
  'Abe grew very, very tall: six feet four inches, taller than almost everyone around him. He wore a tall black stovepipe hat, and he kept letters, notes and important papers tucked inside it, so he would always know where they were.',
  'He worked in a little country store, then taught himself to be a lawyer. People called him Honest Abe, because he always tried to tell the truth and be fair, even when it was hard. He also loved telling funny stories.',
  'In 1860, when Abe was running to be president, an eleven-year-old girl named Grace Bedell wrote him a letter. She said his face was very thin, and he would look much better with a beard. She even said she’d get her brothers to vote for him!',
  'Abe grew a beard! He became president in 1861. On his long train trip to Washington, the train stopped in Grace’s little town, and he asked to meet her. “You see,” he said, “I let these whiskers grow for you, Grace.”',
  'It was a very hard time for America. The country split in two, and there was a war. President Lincoln worked day and night to keep the country together, and to end slavery, so that no person could ever be owned by another person again.',
  'Even when he was very busy, Abe loved animals. He had cats in the White House, and a dog named Fido waiting back home in Illinois. People say he once fed a cat from the table at a fancy dinner, with a gold fork!',
  'Today, Abe’s face is on the penny and the five-dollar bill, and a giant statue of him sits in the Lincoln Memorial in Washington. He was tall, and he stood tall for what was right, even when people stared. Maybe I can stand tall too, {name}. From up here, I can see a long way.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Stretch the giraffe. I’m the tallest of all my friends, and the shyest. When everybody looks up at me, I want to fold up like a ladder and hide behind a tree. That never works, because I’m always taller than the tree. So I was very glad to find this true story about a man who was tall, and sometimes shy, too.',
  'More than 200 years ago, in 1809, in Kentucky in America, a baby named Abraham Lincoln was born in a little one-room log cabin with a dirt floor. Everyone called him Abe. He grew up on farms on the edge of the woods, chopping wood, planting corn and helping his family.',
  'Abe only went to school for about one year in his whole life, a few weeks here and there when there was a teacher nearby. But he was hungry to learn, so he borrowed every book he could find, from neighbors near and far, and read by the light of the fire until his eyes drooped.',
  'Abe grew very, very tall: six feet four inches, taller than almost everyone he met. He made it even taller with a black stovepipe hat, and he kept letters, notes and important papers tucked inside it. A hat and a filing cabinet, all in one!',
  'He worked in a little country store, then taught himself the law from books and became a lawyer. People called him Honest Abe, because he tried hard to tell the truth and be fair, even when it was hard. He loved funny stories, and he often joked about his own long face.',
  'In 1860, when Abe was running to be president, an eleven-year-old girl named Grace Bedell wrote him a letter. She told him that his face was very thin, and that he would look a great deal better with whiskers. She even promised to ask her four brothers to vote for him!',
  'Abe grew a beard! He became president in 1861. On his long train trip to Washington, the train stopped in Grace’s little town in New York, and he asked if she was in the crowd. When she came forward, he said, “You see, I let these whiskers grow for you, Grace.”',
  'It was the hardest time in America’s history. The country split in two, and there was a long war. President Lincoln worked day and night to keep the country together, and to end slavery, so that no person could ever again be owned by another person and made to work without pay or freedom.',
  'Even when he was very busy, Abe loved animals. He had cats in the White House, and a yellow dog named Fido waiting back home in Illinois. His wife said cats were his hobby, and people say he once fed a cat from the table at a fancy dinner, with a gold fork!',
  'Today, Abe’s face is on the penny and the five-dollar bill, and a giant marble statue of him sits in the Lincoln Memorial in Washington. He was tall, and he stood tall for what was right, even when people stared. Maybe I can stand tall too, {name}. And here’s a secret: from up here, I can see a very long way.',
];

export default {
  id: 'abraham-lincoln-and-the-tall-hat',
  title: 'Abraham Lincoln and the Tall Hat',
  mood: 'daytime',
  genre: 'trueLeaders',
  blurb:
    'Stretch the giraffe, the tallest and shyest of the friends, tells the true story of Abraham Lincoln: a log-cabin boy who borrowed every book he could find, kept notes in his tall hat, and grew a beard because an eleven-year-old girl wrote and asked him to. {name} gets to vote on the beard.',
  lesson:
    'True facts: Abraham Lincoln (1809-1865) was born in a log cabin, had about a year of school, read borrowed books, kept papers in his stovepipe hat, grew a beard after Grace Bedell’s letter, and as president kept the country together and worked to end slavery. Standing tall for what’s right matters more than being stared at.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with an early-American palette: log brown, firelight orange, prairie green, navy blue and cream paper. Stretch is a very tall, gangly giraffe with soft caramel patches, big shy eyes and a neck that curls down when he is shy; he narrates from the side of each page, his head often poking in from the top. The history pages show America about 200 to 160 years ago: a one-room log cabin in the Kentucky woods, a boy reading by firelight, tall Abe in a black stovepipe hat with papers peeking out, a little country store, a girl writing a letter at a kitchen table, a steam train at a small-town station with a crowd, Lincoln with his beard bending down to greet Grace, the White House with cats, and the Lincoln Memorial. The war is never shown: only Lincoln thinking at a desk by lamplight.',
  scenes: [
    'Stretch the giraffe trying to hide behind a tree that only reaches his shoulders, everyone looking up; the child waving up at him.',
    'A one-room log cabin in the Kentucky woods long ago, smoke curling from the chimney; little Abe chopping wood beside it.',
    'Young Abe lying on the floor reading a borrowed book by firelight, a stack of borrowed books beside him; Stretch peering in through the window.',
    'Tall Abe in a black stovepipe hat, tipping it to show letters and notes tucked inside; the child standing on tiptoe to peek.',
    'Abe behind the counter of a little country store, handing back coins to a customer with a friendly smile.',
    'An eleven-year-old girl, Grace, writing a letter at a kitchen table by a lamp, a drawing of a beard doodled in the corner.',
    'A steam train stopped at a small-town station, a crowd waving; Lincoln, now with a beard, bending down to shake hands with Grace.',
    'President Lincoln at a desk by lamplight, thinking hard, papers everywhere; a gentle map of America behind him being stitched back together.',
    'The White House with cats curled up on a chair and a windowsill; Lincoln feeding a cat with a gold fork at a dinner table; the child giggling.',
    'The Lincoln Memorial with the giant seated statue; Stretch standing tall beside the child, looking far out over the city at sunset.',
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
      ask: 'Grace says Abe should grow a beard. What does {name} think: beard, or no beard?',
      options: [
        {
          icon: '🧔',
          label: 'Beard!',
          line: '“Beard!” says {name}. And guess what? Abe agreed.',
        },
        {
          icon: '🙂',
          label: 'No beard',
          line: '“No beard!” says {name}. But Abe decided to give it a try.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Abe loved cats and dogs. Which pet would {name} bring to the White House: a cat, or a dog?',
      options: [
        {
          icon: '🐈',
          label: 'A cat',
          line: '“A cat!” says {name}. Abe would have shared his dinner with it.',
        },
        {
          icon: '🐕',
          label: 'A dog',
          line: '“A dog, like Fido!” says {name}. Abe would have loved that.',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['talks-to-reader', 'ask-why', 'you-can-be'],
} satisfies StarterStory;
