import type { PageTexts, StarterStory } from '../types';

// The true story of Langston Hughes, told as a sing-along led by Lulu the
// firefly: a boy who loved books, a poem written on a train, and poems that
// swing like jazz and blues. The chorus returns and ends in a freeze.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Lulu glows. Tap, tap, {name}!',
  'Langston. Grandma tells stories.',
  'Books, books, books!',
  'Class poet! Clap, clap!',
  'A train. A river. A poem!',
  'Jazz! Tap, tap, snap!',
  'Three poems by a plate.',
  'A book! Words that swing!',
  'Poems for children. Dream!',
  'Tap, tap, snap! Freeze!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Lulu the firefly glows. “Tap your knees, {name}! Tap, tap, snap! Words can swing!”',
  'Long ago, a boy named Langston lived with his grandma. She told wonderful stories.',
  'Langston loved the library. Books were his friends.',
  'At school, his class picked him to be class poet!',
  'On a train, he crossed a big river and wrote a poem.',
  'In Harlem he heard jazz and blues. Tap, tap, snap!',
  'One day he left three poems by a famous poet’s plate.',
  'The poet loved them! Soon Langston had his own book.',
  'He wrote poems for children too, about holding on to dreams.',
  'Tap, tap, snap, {name}! Words can swing! Now... freeze!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Lulu the firefly glows gold. “Sing along, {name}! Tap your knees, then snap. Tap, tap, snap! Words can swing!”',
  'More than a hundred years ago, a boy named Langston Hughes lived in Kansas with his grandma. She held him on her lap and told wonderful stories.',
  'Sometimes Langston felt lonely. Then he found the library! Books became his friends. Tap, tap, snap! Words can swing!',
  'At school, his class chose him to be class poet. He wrote a poem and read it out loud. Everybody clapped!',
  'When Langston was a teenager, he rode a train across the great Mississippi River. He looked at the water and wrote a poem on an envelope.',
  'Langston moved to Harlem in New York. He heard jazz and blues music everywhere. He put that beat into his poems. Tap, tap, snap!',
  'One day he was clearing tables in a hotel. A famous poet came to eat. Langston put three poems beside the poet’s plate.',
  'The poet read the poems to a big crowd that night! Soon Langston had his first book. It was called “The Weary Blues.”',
  'Langston wrote poems for children too. One book is called “The Dream Keeper.” It tells children to hold on tight to their dreams.',
  '“Your turn, {name}!” says Lulu. Tap, tap, snap! Words can swing! Say your name with a beat. Now... freeze!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Lulu the firefly glows gold, like a tiny stage light. “This story is a sing-along, {name}! Tap your knees twice, then snap. Ready? Tap, tap, snap! Words can swing!”',
  'More than a hundred years ago, a boy named Langston Hughes lived in Kansas with his grandma. She held him on her lap and told wonderful stories about brave people. Langston listened to every word.',
  'Sometimes Langston felt lonely. Then he found the library, with its shiny tables and tall shelves. Books became his friends, and he read and read. Tap, tap, snap! Words can swing!',
  'At school, his class chose him to be class poet. Langston had never written a poem before! So he wrote a long one for the last day of school and read it out loud. Everybody clapped!',
  'When Langston was a teenager, he rode a train across the great Mississippi River at sunset. He looked at the wide golden water and thought of rivers all over the world. He wrote a poem on the back of an envelope.',
  'Langston moved to Harlem, a lively part of New York City. Jazz and blues music poured out of doors and windows. He put that bouncing, swaying beat right into his poems. Tap, tap, snap! Words can swing!',
  'One day Langston was clearing tables in a hotel dining room. A famous poet came in for dinner. Langston was too shy to say much. He just put three of his poems beside the poet’s plate and walked away.',
  'That night, the famous poet read Langston’s poems to a big crowd! The next morning, newspaper reporters came to meet Langston. Soon he had his first book. It was called “The Weary Blues.”',
  'Langston wrote poems, stories and plays his whole life. He wrote for children too. One book is called “The Dream Keeper.” It tells children to hold on tight to their dreams. Tap, tap, snap! Words can swing!',
  '“Your turn, {name}!” says Lulu, glowing her brightest. “Say your name with a beat. Say what you see with a beat.” Tap, tap, snap! Words can swing! One more time, then... freeze!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Lulu the firefly glows gold, like a tiny stage light. “This story is a sing-along, {name}! When I sing the chorus, you tap your knees twice, then snap. Let’s try it. Ready? Tap, tap, snap! Words can swing! Perfect. Now, here comes the first verse.”',
  'More than a hundred years ago, a boy named Langston Hughes was born in Missouri. He grew up mostly in Kansas with his grandma. She held him on her lap and told wonderful true stories about brave people who worked to make things fair. Langston listened to every word.',
  'Sometimes Langston felt lonely. Then he found the library, with its shiny tables and tall, tall shelves. Books became his friends, and he read and read. He said he believed in books more than anything. Tap, tap, snap! Words can swing!',
  'When Langston was about fourteen, his class chose him to be class poet. The funny thing was, Langston had never written a poem before! So he wrote a long one for the last day of school, with a verse for the teachers, and read it out loud. Everybody clapped!',
  'When Langston was a teenager, he rode a train across the great Mississippi River, just as the sun was setting. He looked at the wide golden water and thought of rivers all over the world, old and deep. In a few minutes, he wrote a poem on the back of an envelope. It became famous.',
  'Langston moved to Harlem, a lively part of New York City where many Black writers, artists and musicians lived. Jazz and blues music poured out of doors and windows. He put that bouncing, swaying beat right into his poems. Tap, tap, snap! Words can swing!',
  'Langston also worked on ships and saw faraway places. Later he had a job clearing tables in a hotel dining room. One day a famous poet came in for dinner. Langston was too shy to say much. He just put three of his poems beside the poet’s plate and hurried away.',
  'That night, the famous poet read Langston’s poems out loud to a big crowd and said he had found a new poet! The next morning, newspaper reporters came to meet Langston. Soon, in 1926, he had his first book. It was called “The Weary Blues.”',
  'Life was not always fair to Black families then, so Langston wrote about pride, hope and holding on. He wrote poems, stories and plays his whole life, and he wrote for children too. One book is called “The Dream Keeper.” It tells children to hold on tight to their dreams.',
  '“Your turn, {name}!” says Lulu, glowing her brightest. “Langston listened to the music around him and put it into words. So say your name with a beat. Say what you see with a beat.” Tap, tap, snap! Words can swing! One more time, then... freeze!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Lulu the firefly glows gold, like a tiny stage light. She does not like the dark, so she is glad to be the lamp for this show. “This story is a sing-along, {name}! When I sing the chorus, you tap your knees twice, then snap. Let’s try it. Ready? Tap, tap, snap! Words can swing! Perfect. Now, here comes the first verse, and all of it is true.”',
  'More than a hundred years ago, a boy named Langston Hughes was born in Missouri. He moved around a lot, and he grew up mostly in a small town in Kansas with his grandma. She held him on her lap and told wonderful true stories about brave people who worked to make things fair for everyone. Langston listened to every word, and he never forgot them.',
  'Sometimes Langston felt lonely. Then he found the library, with its shiny tables and tall, tall shelves and kind librarians. Books became his friends, and he read and read and read. He said he believed in books more than anything, and in the wonderful world inside them. Call and response now: I say “Words can,” you say “swing!” Tap, tap, snap!',
  'When Langston was about fourteen, his class chose him to be class poet. The funny thing was, Langston had never written a poem before! So he sat down and wrote a long one for the last day of school, with a verse for the teachers and a verse for the class. He read it out loud in front of everybody. When he finished, the whole room clapped.',
  'When Langston was about eighteen, he rode a train across the great Mississippi River, just as the sun was setting. He looked at the wide golden water and thought of rivers all over the world, old and deep, and of all the people who had lived beside them. In a few minutes, he wrote a poem on the back of an envelope. It became one of his most famous poems.',
  'Langston moved to Harlem, a lively part of New York City. So many Black writers, painters and musicians were making wonderful things there that people now call that time the Harlem Renaissance. Jazz and blues music poured out of doors and windows at night. Langston put that bouncing, swaying, sliding beat right into his poems. Tap, tap, snap! Words can swing!',
  'Langston also worked on ships and saw Africa and Europe. Later he had a job clearing tables in a big hotel dining room in Washington. One day a famous poet came in for dinner. Langston was too shy to say much. He just put three of his poems beside the poet’s plate and hurried away to the kitchen with his tray, his heart thumping.',
  'That night, the famous poet read Langston’s poems out loud to a big crowd and told them he had found a new poet, right there in the hotel! The next morning, newspaper reporters came to meet Langston and take his picture. Soon, in 1926, he had his first book. It was called “The Weary Blues,” and its poems sway like slow songs.',
  'Life was not always fair to Black families then, so Langston wrote about pride, hope and holding on. He wrote poems, stories, plays and songs his whole life, and he liked to read his poems out loud while a jazz band played. He wrote for children too. One book is called “The Dream Keeper.” It tells children to hold on tight to their dreams.',
  '“Your turn, {name}!” says Lulu, glowing her brightest. “Langston listened to the music and the voices around him, and he put them into words that everybody could feel. You can too. Say your name with a beat. Say what you see out the window with a beat.” Tap, tap, snap! Words can swing! One more time, as loud as you like, then... freeze!',
];

export default {
  id: 'words-that-swing',
  title: 'Words That Swing: The True Story of Langston Hughes',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Lulu the firefly leads {name} in a tap-and-snap sing-along through the true story of Langston Hughes, the Harlem poet who put the beat of jazz and blues into his poems and told children to hold on to their dreams.',
  lesson:
    'True facts: Langston Hughes was a leading poet of the Harlem Renaissance who wrote poems with the rhythms of jazz and blues, and a book of poems for young readers, “The Dream Keeper.” Words have music in them, and anyone can play with it.',
  artStyle:
    'Warm, musical history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode with glowing evening scenes). Lulu is a tiny firefly with a soft golden glow who lights each page like a little stage lamp; a ribbon of musical notes and floating words runs through every picture. The history scenes show the American Midwest in the early 1900s and Harlem, New York, in the 1920s, in rich golds, deep blues and warm browns: a grandmother’s rocking chair on a Kansas porch, a small-town library, a train crossing a wide river at sunset, Harlem brownstone streets with musicians playing trumpet and piano, a hotel dining room with white tablecloths. Langston is shown as a slim young Black man with a neat suit and a gentle smile. People are drawn warmly and respectfully.',
  scenes: [
    'Lulu the firefly glowing gold like a tiny stage light above the child, who is tapping knees; musical notes floating around them.',
    'A small boy sitting on his grandmother’s lap in a rocking chair on a Kansas porch, her hands shaping a story in the air.',
    'A small-town library with tall shelves and shiny tables; the boy reading with his chin in his hands, books stacked beside him.',
    'A schoolroom on the last day of school: the boy standing at the front reading from a sheet of paper, classmates clapping.',
    'A train crossing a long bridge over a wide golden river at sunset; a young man at the window writing on the back of an envelope.',
    'A Harlem street at evening: brownstone steps, a trumpet player and a piano seen through an open window, words and notes swirling together above the young man with his notebook.',
    'A hotel dining room with white tablecloths: a young man in a waiter’s white jacket setting three sheets of paper beside a dinner plate, then turning shyly away.',
    'A newspaper front page with a photo of the smiling young man holding his tray; beside it, a slim book with a plain cover.',
    'The poet, a little older, reading to a circle of children on a rug, a cloud of soft dream-shapes (a bird, a star, a boat) above their heads.',
    'Lulu glowing her brightest; the child frozen mid-snap in a funny pose, notes and words hanging still in the air.',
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
      ask: 'Langston read his poem to everybody. Would {name} read a poem in a big voice, or a soft voice?',
      options: [
        {
          icon: '📣',
          label: 'A big voice',
          line: '“A BIG voice!” says {name}. Lulu glows bright. Tap, tap, snap! On goes the song.',
        },
        {
          icon: '🤫',
          label: 'A soft voice',
          line: '“A soft voice,” whispers {name}. Lulu glows gently. Tap, tap, snap! On goes the song.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Three poems beside the poet’s plate! Would {name} tiptoe away, or peek from the door?',
      options: [
        {
          icon: '👣',
          label: 'Tiptoe away',
          line: '“Tiptoe!” says {name}. Shh! So what did the famous poet do?',
        },
        {
          icon: '👀',
          label: 'Peek',
          line: '“Peek!” says {name}. Shh! So what did the famous poet do?',
        },
      ],
    },
  ],
  voice: 'sing-along',
  touches: ['shout-along', 'dance-break', 'you-can-be'],
} satisfies StarterStory;
