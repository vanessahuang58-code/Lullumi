import type { PageTexts, StarterStory } from '../types';

// A gentle true story spoken softly to the child: Lulu the firefly tells how
// Ada Lovelace, a girl who wanted to fly, grew up to write what is often
// called the first computer program.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Lulu glows for you, {name}.',
  'A girl named Ada.',
  'Ada wants to fly!',
  'Paper wings? Feather wings?',
  'A machine that counts!',
  'Cards with little holes.',
  'Ada writes and writes.',
  'Steps for the machine! Music? Pictures?',
  'Dreams and numbers together.',
  'Dream big, little {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Lulu the firefly glows softly. Do you ever wish to fly, {name}?',
  'Long ago in England, a girl named Ada loved numbers.',
  'When Ada was twelve, she wanted to fly like a bird.',
  'Paper wings? Feather wings? Ada drew a flying machine.',
  'Grown-up Ada met a man who built a counting machine.',
  'He dreamed of a bigger machine that read cards with holes.',
  'Ada thought hard and wrote pages and pages about it.',
  'She wrote steps for the machine. Could it make music and pictures too?',
  'Ada mixed dreams and numbers. Computers came much later.',
  'You can dream and count too, {name}. Lulu glows for you.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Lulu the firefly glows softly beside you, {name}. “Have you ever wished you could fly? Long ago, a girl wished that too.”',
  'Her name was Ada, and she lived in England about two hundred years ago. Her mother loved numbers and gave Ada lots of lessons.',
  'When Ada was twelve, she decided to fly. She studied birds and looked closely at how their wings were made.',
  'Should her wings be paper, or silk, or feathers? She even dreamed up a flying machine shaped like a horse! It was never built, but Ada kept dreaming.',
  'When Ada was seventeen, she met an inventor named Charles Babbage. He showed her a machine of shiny wheels that could do sums.',
  'Mr Babbage dreamed of a bigger machine. It would follow orders from cards with little holes in them. Ada understood it right away.',
  'Ada wrote all about the machine. She worked late, checking every number. Her pages grew longer and longer.',
  'She wrote steps for the machine to follow, one by one. And she wondered: could a machine make music, or pictures, one day?',
  'Ada called her way of thinking “poetical science”: dreams and numbers together. Many years later, people built real computers.',
  'Now little lights glow in computers everywhere. “You can dream and count too, {name},” whispers Lulu. “Just like Ada.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Lulu the firefly glows softly beside you, {name}, so the dark feels friendly. “Have you ever wished you could fly?” Lulu whispers. “I can, a little. Long ago, a girl wished for wings too.”',
  'Her name was Ada, and she lived in England about two hundred years ago. Her father was a famous poet. Her mother loved numbers and made sure Ada had lessons in maths. Ada had a cat called Mrs Puff.',
  'When Ada was twelve, she decided she would fly. She did not just wish. She studied birds, looked closely at their wings, and measured how big wings must be to lift a body.',
  'Should her wings be paper, or silk, or feathers? She planned a book about flying. She even dreamed up a flying machine shaped like a horse, with a steam engine inside! It was never built, but Ada kept dreaming.',
  'When Ada was seventeen, she went to a party and met an inventor named Charles Babbage. He showed her a machine of shiny brass wheels that could do sums. Ada wanted to know exactly how it worked.',
  'Mr Babbage dreamed of a bigger, cleverer machine. It would follow instructions from cards with holes punched in them, just like the weaving machines that made patterns in cloth. Ada understood it right away.',
  'Ada was asked to put an article about the machine into English. Then she added notes of her own. She worked late, checking every number, and her notes grew three times as long as the article!',
  'In her notes, Ada wrote a list of steps for the machine to follow, one by one. It is often called the first computer program. And she wondered: could a machine make music or pictures one day?',
  'Ada called her way of thinking “poetical science”: imagination and numbers together. The big machine was never finished. But about a hundred years later, people built real computers and remembered Ada.',
  'Now little lights glow in computers everywhere, following steps one by one. “You can dream and count too, {name},” whispers Lulu, glowing her warmest glow. “Wings and numbers. Just like Ada.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Lulu the firefly glows softly beside you, {name}, so the dark feels friendly. “Have you ever wished you could fly?” Lulu whispers. “I can, a little, on my good nights. Long ago, there was a girl who wished for wings too. Let me tell you about her.”',
  'Her name was Ada, and she was born in London, in England, in 1815. Her father was a famous poet. Her mother loved numbers and made sure Ada had lessons in maths and science, which was unusual for a girl back then. Ada had a cat called Mrs Puff.',
  'When Ada was twelve, she decided she would fly. She did not just wish. She studied birds, looked closely at their wings, and worked out how big wings must be to lift a body. She signed a letter to her mother as “your Carrier Pigeon.”',
  'Should her wings be paper, or silk, or feathers? She planned a book about flying and named it “Flyology.” She even dreamed up a flying machine shaped like a horse, with a steam engine inside! It was never built, but Ada had learned how to dream carefully.',
  'When Ada was seventeen, she went to a party and met an inventor named Charles Babbage. He showed his guests a machine of shiny brass wheels that could do sums. Most people thought it was a clever toy. Ada wanted to know exactly how it worked, and the two became friends.',
  'Mr Babbage dreamed of a bigger, cleverer machine called the Analytical Engine. It would follow instructions from cards with holes punched in them, just like the weaving machines that made patterns in cloth. Ada understood it better than almost anyone.',
  'Ada was asked to put an article about the machine from French into English. Then she added notes of her own. She worked late, sending letters back and forth with Mr Babbage and checking every number. Her notes grew three times as long as the article!',
  'In her notes, printed in 1843, Ada wrote a list of steps for the machine to follow, one by one, to work out some tricky numbers. It is often called the first computer program. And she wondered: if music and pictures could be turned into numbers, could a machine make those too?',
  'Ada called her way of thinking “poetical science”: imagination and numbers together. The big machine was never finished. But about a hundred years later, people built real computers, read her notes, and were amazed. There is even a computer language named Ada.',
  'Now little lights glow in computers everywhere, following steps one by one, making music and pictures just as she imagined. “You can dream and count too, {name},” whispers Lulu, glowing her warmest glow. “Wings and numbers. Just like Ada.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Lulu the firefly glows softly beside you, {name}, so the dark feels friendly instead of big. “Have you ever wished you could fly?” Lulu whispers. “I can, a little, on my good nights. Long ago, there was a girl who wished for wings too. She never got them. But her wishing took her somewhere nobody had ever been. Let me tell you about her.”',
  'Her name was Ada, and she was born in London, in England, in 1815. Her father was a famous poet called Lord Byron. Her mother loved numbers so much that she made sure Ada had lessons in maths and science, which was very unusual for a girl back then. Ada also had a much-loved cat called Mrs Puff.',
  'When Ada was twelve, she decided she would fly. She did not just wish. She studied birds, looked closely at their wings, and worked out how big wings must be to lift a body. She wrote to her mother all about it, and signed one letter “your very affectionate Carrier Pigeon.” You can tell she was enjoying herself.',
  'Should her wings be paper, or silk, or feathers held on wires? She planned a book about flying and named it “Flyology.” She even dreamed up a flying machine shaped like a horse, with a steam engine inside and a rider on its back! It was never built. But Ada had learned something precious: how to dream boldly and think carefully at the same time.',
  'When Ada was seventeen, she went to a party and met an inventor named Charles Babbage. He showed his guests a machine of shiny brass wheels that could do sums at the turn of a handle. Most people thought it was a clever toy. Ada wanted to know exactly how it worked. The two became friends and wrote to each other for many years.',
  'Mr Babbage dreamed of a bigger, cleverer machine called the Analytical Engine. It would follow instructions from cards with holes punched in them, just like the weaving machines that made patterns of flowers and leaves in cloth. Change the cards, and the machine would do a different job. Ada understood this idea better than almost anyone alive.',
  'Ada, now grown up and called Lady Lovelace, was asked to put an article about the machine from French into English. Then she added notes of her own. She worked late, sending letters back and forth with Mr Babbage and checking every number. She even spotted a mistake in his sums. Her notes grew three times as long as the article!',
  'In her notes, printed in 1843, Ada wrote a list of steps for the machine to follow, one by one, to work out some very tricky numbers. It is often called the first computer program. And she saw further than anyone. If music and pictures could be turned into numbers, she wrote, a machine like this might one day make those too.',
  'Ada called her way of thinking “poetical science”: imagination and numbers working together, like two wings. The big machine was never finished. But about a hundred years later, people built real computers, read her notes, and were amazed. Today there is a computer language named Ada, and every October people celebrate Ada Lovelace Day.',
  'Now little lights glow in computers everywhere, following their steps one by one, making music and pictures just as she imagined. Somewhere in each of them is a small piece of a girl who wanted to fly. “You can dream and count too, {name},” whispers Lulu, glowing her warmest glow. “Wings and numbers. Just like Ada.”',
];

export default {
  id: 'wings-and-numbers',
  title: 'Wings and Numbers: The True Story of Ada Lovelace',
  mood: 'bedtime',
  genre: 'trueWriters',
  blurb:
    'Lulu the firefly glows beside {name} and softly tells the true story of Ada Lovelace, the girl who studied birds and designed a flying machine, then grew up to write steps for a thinking machine: what is often called the first computer program.',
  lesson:
    'True facts: as a girl Ada Lovelace studied birds and designed a flying machine; she worked with Charles Babbage on his Analytical Engine and in 1843 wrote what is often called the first computer program; she called her thinking “poetical science.” Imagination and careful thinking belong together.',
  artStyle:
    'Soft, dreamy history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Night mode, gentle and cozy). Lulu is a tiny firefly with a warm golden glow who hovers close to the child in a corner of each page, lighting the scene like a little lantern. The history pages show England in the early 1800s: a tall house with a garden, a girl in a long pale dress with dark hair and a fluffy cat, sketches of bird wings pinned to a wall, candlelit drawing rooms, a brass machine of stacked number wheels, punched cards on a ribbon, a writing desk with a quill and pages of neat numbers. Deep blues and violets with warm gold light, brass shine and tiny stars.',
  scenes: [
    'Lulu the firefly glowing warm gold beside the child at a window at dusk, the first stars coming out.',
    'A girl, Ada, at a table in a tall English house doing sums with her mother, a fluffy cat called Mrs Puff sitting on the papers.',
    'Twelve-year-old Ada in a garden holding a feather and measuring a drawing of a bird’s wing, real birds flying overhead.',
    'Ada’s drawing table covered in paper, silk and feathers; her sketch of a flying machine shaped like a horse with wings and a puff of steam.',
    'Seventeen-year-old Ada at a candlelit party leaning in to study a shining brass machine of number wheels while Charles Babbage turns the handle.',
    'A dream picture of a much bigger machine of wheels and rods, fed by a ribbon of cards with holes; beside it a loom weaving flowers and leaves into cloth.',
    'Grown-up Ada writing at a desk late at night by lamplight, pages piling up, letters going back and forth, Mrs Puff asleep nearby.',
    'A page of Ada’s notes with a neat table of steps and numbers; above it, musical notes and little pictures floating out of the dream machine.',
    'Two wings, one made of feathers and one made of numbers, joined together; below, small pictures of a modern computer and a calendar page in October.',
    'A dark, cozy bedroom where tiny lights glow on a computer like fireflies; Lulu glowing her warmest glow next to the sleepy child.',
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
      ask: 'Ada wants wings. What would {name} make wings from: paper or feathers?',
      options: [
        {
          icon: '📄',
          label: 'Paper',
          line: '“Paper,” says {name} softly. Ada thought about that too.',
        },
        {
          icon: '🪶',
          label: 'Feathers',
          line: '“Feathers,” says {name} softly. Ada thought about that too.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'If a machine could make anything, what would {name} ask it for: a song or a picture?',
      options: [
        {
          icon: '🎵',
          label: 'A song',
          line: '“A song,” says {name}. Ada would have loved that.',
        },
        {
          icon: '🖼️',
          label: 'A picture',
          line: '“A picture,” says {name}. Ada would have loved that.',
        },
      ],
    },
  ],
  voice: 'tender-lyrical',
  touches: ['you-can-be', 'slow-down', 'talks-to-reader'],
} satisfies StarterStory;
