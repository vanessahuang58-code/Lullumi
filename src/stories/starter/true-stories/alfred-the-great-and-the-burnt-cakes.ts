import type { PageTexts, StarterStory } from '../types';

// A true story told by the Moonmoths, Dot, Dash and Dusk, who each want to be
// noticed on their own: how Alfred the Great, the youngest of five brothers,
// won a book by learning it by heart, burnt the cakes (so the legend says),
// made peace, invented a candle clock and learned Latin as a grown-up so he
// could turn books into English for everyone.
//
// Facts checked against: Britannica, "Alfred" (https://www.britannica.com/biography/Alfred-king-of-Wessex);
// Asser, "Life of King Alfred" (the poetry book contest, the candle clock in
// a horn lantern, learning Latin); English Heritage and the BBC on the burnt
// cakes legend. Battles are named only as "hard times"; the cakes story is
// told as a legend.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Dot! Dash! Dusk! Hi, {name}!',
  'A little prince! Alfred!',
  'A book! He wins!',
  'King! Hard times. Hide!',
  'Oops! Burnt cakes!',
  'Let’s make peace.',
  'A candle clock! Ooh, light!',
  'Read! Learn!',
  'Alfred the Great!',
  'Dot! Dash! Dusk! Great!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! We’re the Moonmoths. I’m Dot! I’m Dash! I’m Dusk! Not just “the moths”!',
  'Long ago in England, a boy named Alfred had four big brothers.',
  'His mother said, “Whoever learns this book first, keeps it!” Alfred won!',
  'Alfred became king. Then came hard times, and he had to hide.',
  'A woman asked him to watch her cakes. He forgot. Burnt! Oops!',
  'Alfred didn’t give up. He made peace with the invaders.',
  'He made a candle clock to tell the time. Ooh, a light!',
  'He learned and learned, and he started schools for children.',
  'He is the only English king called “the Great.”',
  'Alfred saw each person. See us? Dot, Dash and Dusk!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Hi, {name}! We’re the Moonmoths!” “I’m Dot!” “I’m Dash!” “I’m Dusk!” “And we are NOT just ‘the moths.’ We’re three different moths!”',
  'About 1,170 years ago in England, a boy named Alfred was born. He was the youngest of five brothers, so nobody thought he would ever be king.',
  'His mother showed the boys a beautiful book of poems. “Whoever learns it first, keeps it!” Alfred couldn’t read yet, so he had a teacher read it to him until he knew it by heart. He won!',
  'When he was about 22, Alfred became king. Then came hard times. Invaders from across the sea took over much of the land, and Alfred had to hide in the marshes.',
  'People tell a story: a woman asked Alfred to watch her cakes in the oven. Alfred was busy thinking. The cakes burned! She scolded the king! Oops.',
  'But Alfred didn’t give up. In the end, he made peace with the invaders’ leader, and they agreed where each would live.',
  'Alfred invented a candle clock! Each candle had marks to show the hours. He put it in a lantern so the wind couldn’t blow it out. “Ooh, a light!” said Dot.',
  'As a grown-up, Alfred learned Latin and turned important books into English, so more people could read them. He started schools for children too!',
  'Alfred is the only king of England called “the Great.” There’s a big statue of him in the city of Winchester.',
  '“Alfred made sure everyone could learn,” says Dash. “Even grown-ups!” says Dusk. “And he saw each person,” says Dot. “See us, {name}? Dot, Dash, Dusk!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“Hi, {name}! We’re the Moonmoths!” “I’m Dot, the one with the spots!” “I’m Dash, the speedy one!” “I’m Dusk, the sleepy one.” “And we are NOT just ‘the moths.’ We are three completely different moths. Please remember!”',
  'About 1,170 years ago in England, a boy named Alfred was born. He was the youngest of five brothers, so nobody thought he would ever become king. He loved listening to stories and songs.',
  'One day, his mother showed the boys a beautiful book of English poems with a painted letter on the first page. “Whoever learns it first, keeps it!” Alfred couldn’t read yet. So he asked a teacher to read it to him again and again, until he knew it by heart. He won the book!',
  'When he was about 22, Alfred became king of Wessex, in the south of England. Then came very hard times. Invaders from across the sea, called Vikings, took over much of the land, and Alfred had to hide in the wet, foggy marshes.',
  'People tell a famous story about that time. A woman let Alfred shelter in her hut and asked him to watch her cakes baking by the fire. But Alfred was so busy thinking about his troubles that he forgot. The cakes burned to a crisp! She scolded him, not knowing he was the king!',
  'But Alfred didn’t give up. He gathered his people, and in the end he made peace with the Viking leader, Guthrum. They agreed on where each of their people would live.',
  'Alfred wanted to know how much time had passed, even at night. So he invented a candle clock! Each candle had marks to show the hours, and he put it in a lantern made of thin cow horn so the wind couldn’t blow it out. “Ooh,” said Dash, “a light!”',
  'Alfred thought learning was so important that, as a grown-up, he learned Latin and turned important books into English himself, so more people could read them. He started schools, and wanted children to learn to read.',
  'Alfred is the only king of England ever called “the Great.” Today there’s a big statue of him holding up a sword like a cross, in the city of Winchester.',
  '“Alfred made sure everyone could learn,” says Dash. “Even grown-ups!” says Dusk, yawning. “And he cared about each person,” says Dot. “So, {name}, can you tell us apart now? Dot, Dash, Dusk!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“Hi, {name}! We’re the Moonmoths!” “I’m Dot, the one with the silver spots!” “I’m Dash, the speedy one with the zigzag wings!” “And I’m Dusk... the sleepy one.” “And we are NOT just ‘the moths.’ We are three completely different moths. Please remember. It’s very important to us.”',
  'About 1,170 years ago in England, a boy named Alfred was born. He was the youngest of five brothers, so nobody thought he would ever become king. He was curious, loved hunting for animal tracks, and loved listening to the old English songs and stories by the fire.',
  'One day, his mother showed the boys a beautiful book of English poems, with a painted golden letter on the very first page. “Whoever learns it first, keeps it!” Alfred couldn’t read yet. So he took it to a teacher, who read it to him again and again, until he knew it all by heart. He recited it to his mother and won the book!',
  'When he was about 22, Alfred became king of Wessex, a kingdom in the south of England. Then came very hard times. Invaders from across the sea, called Vikings, took over much of the land, and Alfred had to hide with a few friends in the wet, foggy marshes.',
  'People have told a famous story about that time for a thousand years. A woman let Alfred shelter in her hut, and asked him to watch her cakes baking by the fire. But Alfred was so busy thinking about his troubles that he forgot all about them. The cakes burned to a crisp! She scolded him crossly, never guessing he was the king. Nobody knows if it really happened, but everyone loves it.',
  'But Alfred didn’t give up. He gathered his people again, and in the end he made peace with the Viking leader, Guthrum. They agreed on where each of their people would live, and Guthrum even became Alfred’s godson.',
  'Alfred wanted to use his time well, even at night. So he invented a candle clock! Each candle was marked so that it burned through in a certain number of hours, and he put it inside a lantern made of thin, see-through cow horn so the wind couldn’t blow it out. “Ooh,” said Dash, fluttering closer, “a light!”',
  'Alfred thought learning was so important that, as a grown-up of nearly forty, he learned Latin. Then he turned important books into English himself, so that more people could read them. He started a school at his court, and he wanted all the young people of England to learn to read English.',
  'Alfred is the only king of England ever called “the Great.” Today there’s a huge bronze statue of him, holding up his sword like a cross, in the city of Winchester, where he once lived.',
  '“Alfred made sure everyone could learn,” says Dash. “Even grown-ups!” says Dusk, yawning. “And he cared about each person, not just the crowd,” says Dot. “So, {name}, can you tell us apart now?” “Dot!” “Dash!” “Dusk!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '“Hi, {name}! We’re the Moonmoths!” “I’m Dot, the one with the silver spots!” “I’m Dash, the speedy one with the zigzag wings!” “And I’m Dusk... the sleepy one with the fluffy antennae.” “And we are NOT just ‘the moths.’ We are three completely different moths. People mix us up all the time, and it makes our wings droop.”',
  'About 1,170 years ago in England, a boy named Alfred was born. He was the youngest of five brothers, so nobody thought he would ever become king. He was curious, loved tracking animals in the woods, and loved listening to the old English songs and stories sung by the fire at night.',
  'One day, his mother showed the boys a beautiful book of English poems, with a painted golden letter on the very first page. “Whoever can learn this first,” she said, “may keep it!” Alfred couldn’t read yet. So he took the book to a teacher, who read it to him again and again, until he knew every word by heart. He recited the whole thing to his mother, and the book was his!',
  'When he was about 22, Alfred became king of Wessex, a kingdom in the south of England. Then came very hard times. Invaders from across the sea, called Vikings, took over much of the land, and Alfred had to hide with a few loyal friends in the wet, foggy marshes, wondering what to do.',
  'People have told a famous story about that time for a thousand years. A woman let Alfred shelter in her little hut, and asked him to watch her cakes baking by the fire. But Alfred was so busy thinking about his troubles that he forgot all about them. The cakes burned to a crisp! She scolded him crossly, never guessing that the scruffy stranger was the king. Nobody knows if it really happened, but it’s a good reminder: even kings make mistakes.',
  'But Alfred didn’t give up. He gathered his people again, and in the end he made peace with the Viking leader, Guthrum. They agreed on where each of their people would live, and Guthrum even became Alfred’s godson. Enemies became neighbors.',
  'Alfred wanted to use every hour well, even at night. So he invented a candle clock! Each candle was carefully marked so that it burned down in a certain number of hours, and he put it inside a lantern made of thin, see-through cow horn, so drafts couldn’t make it flicker or blow it out. “Ooh,” said Dash, fluttering much too close, “a light!”',
  'Alfred thought learning was so important that, as a grown-up of nearly forty, he learned Latin, the language most important books were written in. Then he translated those books into English himself, so that more people could read them. He started a school at his court and wished that all the young people of England could learn to read English.',
  'Alfred is the only king of England ever called “the Great.” Today there’s a huge bronze statue of him, holding up his sword like a cross, in the city of Winchester, where he once lived and where his books were kept.',
  '“Alfred made sure everyone could learn,” says Dash. “Even grown-ups! Even kings who burn cakes!” says Dusk, with a sleepy yawn. “And he cared about each person, not just the crowd,” says Dot. “So, {name}, can you tell us apart now?” “Dot!” “Dash!” “Dusk!” “Three moths. Three names. Perfect.”',
];

export default {
  id: 'alfred-the-great-and-the-burnt-cakes',
  title: 'Alfred the Great and the Burnt Cakes',
  mood: 'daytime',
  genre: 'trueLeaders',
  blurb:
    'Dot, Dash and Dusk, the three very different Moonmoths, tell the true story of Alfred the Great: the youngest brother who won a book by learning it by heart, the king who (legend says) burnt the cakes, made peace, invented a candle clock and learned Latin as a grown-up. {name} learns a poem and guards the candle.',
  lesson:
    'True facts: Alfred (849-899), king of Wessex, won his mother’s poetry book by learning it by heart, survived hard times hiding in the marshes (where the burnt-cakes legend is set), made peace with the Viking leader Guthrum, used a candle clock in a horn lantern, learned Latin as an adult and translated books into English, and is the only English king called “the Great.” It’s never too late to learn.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with an Anglo-Saxon palette: misty marsh green, candle gold, wool brown, berry red and parchment cream, with little knotwork borders. The Moonmoths are three small, soft moths who glow faintly: Dot has silver spots, Dash has zigzag wings and is always mid-zoom, Dusk has fluffy antennae and droopy sleepy eyes; they narrate together from a corner of each page and always flutter toward any light. The history pages show England about 1,170 years ago: a timber hall with a fire, a boy listening to a teacher read from a book with a golden painted letter, young King Alfred with a simple crown, foggy marshes with reeds, a little thatched hut with round loaves burning by a fire and a cross woman with a spoon, two leaders shaking hands peacefully, a candle marked with lines inside a glowing horn lantern, monks and children reading, and the tall bronze statue in Winchester. No fighting.',
  scenes: [
    'Three Moonmoths in a row, Dot with silver spots, Dash with zigzag wings mid-zoom, Dusk with fluffy antennae yawning; the child pointing at each one.',
    'A timber hall long ago with a fire; little Alfred, the smallest of five brothers, listening to a story being sung.',
    'Alfred’s mother holding up a beautiful book with a painted golden letter; Alfred listening to a teacher read it aloud, eyes closed, learning it by heart.',
    'Young King Alfred and a few friends hiding in foggy marshes among tall reeds, looking thoughtful.',
    'A little thatched hut: round cakes burning black by the fire, smoke curling up, a cross woman scolding Alfred with a wooden spoon; the child giggling, nose pinched.',
    'Alfred and the Viking leader Guthrum shaking hands peacefully in a meadow, their people watching with relief.',
    'A tall marked candle glowing inside a see-through horn lantern on a table; the three Moonmoths fluttering toward it; the child guarding the lantern.',
    'Grown-up Alfred at a desk with a big book in Latin and a page in English, quill in hand; children learning to read at a long table.',
    'The huge bronze statue of King Alfred holding up his sword like a cross in the middle of the city of Winchester.',
    'The three Moonmoths landing one by one on the child’s hand at dusk, each with its name glowing above it.',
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
      ask: 'Alfred learned a whole book by heart. How would {name} learn a poem by heart: say it again and again, or sing it like a song?',
      options: [
        {
          icon: '🔁',
          label: 'Again and again',
          line: '{name} says the poem again and again and again, until it sticks.',
        },
        {
          icon: '🎵',
          label: 'Sing it',
          line: '{name} sings the poem like a song, and it sticks right away.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'A breeze is coming! How should {name} keep the candle clock from blowing out: tuck it in the horn lantern, or cup both hands around it?',
      options: [
        {
          icon: '🏮',
          label: 'The horn lantern',
          line: '{name} tucks the candle inside the horn lantern. Safe! The moths sigh happily.',
        },
        {
          icon: '🤲',
          label: 'Cup both hands',
          line: '{name} cups both hands around the little flame. Safe! The moths sigh happily.',
        },
      ],
    },
  ],
  voice: 'pals-dialogue',
  touches: ['talks-to-reader', 'oops-to-wow', 'shout-along'],
} satisfies StarterStory;
