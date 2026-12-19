import type { PageTexts, StarterStory } from '../types';

// A true story told by Rascal the raccoon, a tinkerer who gets frustrated
// when his gadgets break: how Akbar, the Mughal emperor of India, loved books,
// big questions and clever friends, and the riddles people still tell about
// his witty friend Birbal.
//
// Facts checked against: Britannica, "Akbar"
// (https://www.britannica.com/biography/Akbar); World History Encyclopedia,
// "Akbar" (https://www.worldhistory.org/Akbar/); UNESCO, "Fatehpur Sikri"
// (https://whc.unesco.org/en/list/255/). Birbal was a real member of Akbar's
// court; the riddle stories are folk tales told about him later, and the book
// says so. Left out: battles.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Rascal.',
  'A boy king! Akbar!',
  'Read to me! Books!',
  'A red stone city!',
  'Clever Birbal!',
  'A line. Make it short!',
  'Ha! A long line!',
  'Crows! How many?',
  'Some went visiting!',
  'Look again! Fixed!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Rascal. I build things. When they break, I get grumpy.',
  'Long ago in India, a boy named Akbar became king at thirteen!',
  'Akbar could not read well, so people read books out loud to him.',
  'He built a red stone city with a hall for big questions.',
  'His friend Birbal was super clever. People still tell funny Birbal stories!',
  'Akbar drew a line. “Make it shorter, but don’t touch it!”',
  'Birbal drew a longer line next to it. Now it looked short!',
  'Then Akbar asked, “How many crows live in our city?”',
  'Birbal said a number. “If there are more, some came to visit!”',
  'When I’m stuck, I look again a new way. My gadget works!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Rascal the raccoon. I build gadgets out of junk. When they break, I get SO grumpy. But I love puzzles!',
  'About 450 years ago in India, a boy named Akbar became emperor when he was only thirteen years old!',
  'Akbar never learned to read well. But he loved books so much that people read to him every day, and painters made giant picture books.',
  'Akbar built a whole new city of red stone. It had a special hall where people with different beliefs came to talk and listen.',
  'Akbar loved clever friends. One was Birbal. People still tell funny stories about Birbal’s quick thinking. Here’s one!',
  'Akbar drew a line on the floor. “Make this line shorter,” he said, “but you may not touch it!” Hmm. Tricky!',
  'Birbal smiled and drew a longer line right next to it. Now Akbar’s line looked short! Everyone laughed. I didn’t think of that!',
  'Another day, Akbar asked, “Birbal, how many crows live in our city?” That’s impossible to count!',
  'Birbal named a big number. “If you find more, some are visiting. If you find fewer, some went visiting!” Ha!',
  'When my gadget breaks, I’ll be like Birbal and look at it a new way. Ta-da! It works, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Rascal the raccoon. I build gadgets out of junk, like a spoon-catapult and a sock-launcher. When they break, I get SO grumpy. But I love a good puzzle, and this true story is full of them.',
  'About 450 years ago in India, a boy named Akbar became emperor when he was only thirteen years old! He grew up to rule a huge empire for almost fifty years.',
  'Akbar never learned to read well. But he loved books so much that people read to him every single day. He collected thousands of books, and his painters made giant picture books full of adventures.',
  'Akbar built a whole new city out of red stone, called Fatehpur Sikri. It had a special hall where people with different beliefs came to talk, ask questions and listen to each other.',
  'Akbar loved clever people at his court, like a famous singer named Tansen and a witty helper named Birbal. People still tell funny stories about Birbal’s quick thinking. Here’s one of them!',
  'One day, Akbar drew a line on the floor. “Birbal,” he said, “make this line shorter. But you may not touch it, rub it or wipe it!” Everyone scratched their heads. So did I.',
  'Birbal smiled. He picked up the chalk and drew a longer line right next to it. Now Akbar’s line looked short! Everyone laughed. I didn’t fix the line. I fixed how we looked at it!',
  'Another day, Akbar asked, “Birbal, how many crows live in our city?” Nobody could count every crow. They fly away!',
  'Birbal named a big number. “And if you count more,” he said, “their cousins are visiting. If you count fewer, some went to visit their cousins!” Akbar laughed so hard.',
  'Fatehpur Sikri still stands today, and kids all over India love Birbal stories. Next time my gadget breaks, {name}, I’ll try Birbal’s trick: look at it a new way. Ta-da! It works!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Rascal the raccoon. I build gadgets out of junk, like a spoon-catapult and a sock-launcher. When they break, my tail puffs up and I get SO grumpy. But I love a good puzzle, and this true story is full of them.',
  'About 450 years ago in India, a boy named Akbar became emperor when he was only thirteen years old! He was the grandson of the first Mughal emperor, and he grew up to rule a huge empire for almost fifty years.',
  'Akbar never learned to read well. But he loved books so much that people read them aloud to him every single day. He collected thousands of books, and his painters worked for years on giant picture books with hundreds of bright paintings.',
  'Akbar built a whole new city out of red sandstone, called Fatehpur Sikri. It had a special hall where people with different beliefs came to talk, ask big questions and listen to each other. Akbar wanted everyone to be respected.',
  'Akbar loved having clever people at his court, like Tansen, a singer so famous that people still sing his songs, and Birbal, a wise and witty helper. People have told funny stories about Birbal’s quick thinking for hundreds of years. Here’s a favorite!',
  'One day, Akbar drew a line on the floor with chalk. “Birbal,” he said, “make this line shorter. But you may not touch it, rub it or wipe it!” Everyone at court scratched their heads. I scratched mine too.',
  'Birbal smiled. He picked up the chalk and drew a longer line right next to it. Now Akbar’s line looked short! The whole court laughed. Birbal didn’t change the line. He changed how everyone looked at it.',
  'Another day, Akbar asked a very tricky question: “Birbal, how many crows live in our city?” Nobody could count every single crow. They keep flying around!',
  'Birbal thought for a moment and named a big number. “And if you count more,” he said, “their cousins are visiting. If you count fewer, some have gone to visit their cousins!” Akbar laughed until his crown wobbled.',
  'Fatehpur Sikri still stands today, and kids all over India read Birbal stories in books and cartoons. So next time my gadget breaks, {name}, I won’t just get grumpy. I’ll try Birbal’s trick and look at it a brand-new way. Ta-da! It works!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Rascal the raccoon, inventor of the spoon-catapult, the sock-launcher and the automatic snack-grabber (still being fixed). When my gadgets break, my tail puffs up and I get SO grumpy. But I love a good puzzle, and this true story is full of them.',
  'About 450 years ago in India, a boy named Akbar became emperor when he was only thirteen years old! Imagine running a whole country when you are in middle school. He was the grandson of the first Mughal emperor, and he grew up to rule a huge empire for almost fifty years.',
  'Here is a surprising thing: Akbar never learned to read well. But he loved books so much that people read them aloud to him every single day. He collected thousands of books, and his painters worked for years on giant picture books with hundreds of bright, busy paintings.',
  'Akbar built a whole new city out of red sandstone, called Fatehpur Sikri. It had a special hall where people with different beliefs came to talk, ask big questions and really listen to each other. Akbar thought everyone deserved respect, even when they disagreed.',
  'Akbar loved filling his court with clever people, like Tansen, a singer so famous that people still sing his music today, and Birbal, a wise and witty helper. People have told funny stories about Birbal’s quick thinking for hundreds of years. Nobody knows if every one really happened, but here’s a favorite!',
  'One day, Akbar drew a line on the floor with chalk. “Birbal,” he said with a twinkle, “make this line shorter. But you may not touch it, rub it, wipe it or smudge it!” Everyone at court scratched their heads. I scratched mine too, and my tail started to puff.',
  'Birbal just smiled. He picked up the chalk and drew a longer line right next to the first one. Now Akbar’s line looked short! The whole court burst out laughing. Birbal didn’t change the line at all. He changed how everyone looked at it. Oh. OH.',
  'Another day, Akbar asked a very tricky question: “Birbal, how many crows live in our city?” Nobody could ever count every single crow. They hop, they flap, they fly away the moment you point at them!',
  'Birbal thought for a moment and named a big, exact number. “And if you count more than that,” he said, “their cousins are visiting. If you count fewer, some have flown off to visit their cousins!” Akbar laughed until his crown wobbled.',
  'Fatehpur Sikri still stands today, and kids all over India read Birbal stories in books and cartoons. So next time my snack-grabber breaks, {name}, I won’t just puff up and grumble. I’ll try Birbal’s trick: step back and look at it a brand-new way. Ta-da! It works! Snack?',
];

export default {
  id: 'akbar-and-the-clever-court',
  title: 'Akbar and the Clever Court',
  mood: 'daytime',
  genre: 'trueLeaders',
  blurb:
    'Rascal the raccoon tells the true story of Akbar, who became emperor of India at thirteen, loved books he couldn’t read himself, and filled his red stone city with clever friends. {name} tries two of witty Birbal’s famous riddles.',
  lesson:
    'True facts: Akbar became Mughal emperor of India at 13 (1556), had books read aloud to him, built Fatehpur Sikri with a hall for people of different beliefs to talk, and kept clever courtiers like Tansen and Birbal, about whom folk riddles are still told. When you’re stuck, look at the problem a new way.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a Mughal palette: red sandstone, turquoise tiles, saffron, emerald and gold, with little patterned borders like old Mughal paintings. Rascal is a grey raccoon with a black mask, a tool belt and a backpack of junk gadgets; his striped tail puffs up when he is frustrated. He narrates from a corner of each page, often holding a broken gadget. The history pages show India about 450 years ago: young Akbar as a boy emperor with a turban and jewel, grown Akbar listening as a scholar reads aloud, painters working on huge picture books, the red stone city of Fatehpur Sikri with domes and courtyards, a hall full of people talking politely, Tansen singing, and Birbal as a smiling, quick-eyed man with chalk in his hand. No battles.',
  scenes: [
    'Rascal the raccoon surrounded by junk gadgets, holding a broken spoon-catapult, tail puffed up; the child laughing beside him.',
    'A thirteen-year-old Akbar in a turban with a jewel, sitting on a big cushion-throne looking surprised and brave, courtiers bowing.',
    'Grown-up Akbar on cushions listening as a scholar reads aloud from a big book; painters at low desks painting a huge picture book.',
    'The red sandstone city of Fatehpur Sikri with domes and courtyards; inside a hall, people in different clothes sitting in a circle, talking and listening.',
    'Akbar’s court: Tansen singing with a stringed instrument, and Birbal, a smiling man with quick eyes, bowing to Akbar; Rascal peeking from behind a pillar.',
    'Akbar drawing a chalk line on a patterned stone floor, pointing at it with a twinkle; courtiers scratching their heads; the child crouching to look.',
    'Birbal drawing a much longer chalk line next to the first one; the court laughing; Rascal’s mouth open in amazement.',
    'A city skyline full of crows on rooftops and domes; Akbar pointing up and asking; Birbal stroking his chin.',
    'Birbal smiling and holding up a scroll with a big number on it; a few crows flying off wearing tiny travel bags; Akbar laughing so hard his crown tilts.',
    'Rascal and the child under a starry sky beside the red city, Rascal’s gadget working at last, snacks flying gently into the child’s hands.',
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
      ask: 'How would {name} make Akbar’s line shorter without touching it: draw a longer line next to it, or stand far, far away?',
      options: [
        {
          icon: '📏',
          label: 'Draw a longer line',
          line: '“I’ll draw a longer line next to it!” says {name}. Clever! That’s exactly what Birbal thought too.',
        },
        {
          icon: '🔭',
          label: 'Stand far away',
          line: '{name} walks far, far back and squints. Hmm, it still looks the same. Then Birbal picks up the chalk.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How many crows does {name} think live in the city: a hundred, or a million?',
      options: [
        {
          icon: '💯',
          label: 'A hundred',
          line: '“A hundred!” guesses {name}. But how could anyone check? Birbal has an idea.',
        },
        {
          icon: '🐦',
          label: 'A million',
          line: '“A million!” guesses {name}. But how could anyone check? Birbal has an idea.',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['talks-to-reader', 'oops-to-wow', 'grumpy-heart'],
} satisfies StarterStory;
