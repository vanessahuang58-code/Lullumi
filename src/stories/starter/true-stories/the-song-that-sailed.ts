import type { PageTexts, StarterStory } from '../types';

// A true story told by Homer the otter, whose ideas spin as fast as he does:
// how a poet named Homer, long ago in Greece, made story-songs so good that
// people sang them from memory until they could be written down. The first and
// last pages are the namesake star notes.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A star! Homer is named after a poet!',
  'Hi, {name}! I’m Homer. Spin!',
  'Long ago, a poet named Homer.',
  'Who was he? Nobody knows!',
  'Stories were songs!',
  'His song was so, so long!',
  'Tum-ta-ta! Clap the beat!',
  'A man sails home.',
  'Wag, wag! His dog knows him!',
  'People listen. Night after night.',
  'Now the songs are books!',
  'A star for you! A tiny lyre!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Fun star! Homer the otter is named after a real poet. Let’s find out who!',
  'Hi, {name}! I’m Homer. I spin, and I hold my stone.',
  'Long, long ago in Greece, there was a poet named Homer.',
  'Nobody knows for sure who Homer was. People say he could not see.',
  'Back then, hardly anyone could read. People sang their stories out loud.',
  'Homer’s stories were very, very long. How could anyone remember them?',
  'With a beat! Tum-ta-ta, tum-ta-ta. Clap it with me, {name}!',
  'One story is about Odysseus, who sails the sea to get home.',
  'At last he gets home. His old dog wags and wags!',
  'People listened night after night. Then they sang the stories to others.',
  'Later, people wrote the songs down. We still read them today!',
  'Now you know! Homer the otter earns a tiny lyre!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Fun star! Did you know? Homer the otter was named after a real poet named Homer. Let’s find out why!',
  'Hi, {name}! I’m Homer. I’m always spinning, and I keep my smooth grey stone under my arm. I have ten ideas at once!',
  'Almost three thousand years ago, in Greece, by the sparkly blue sea, there lived a poet named Homer.',
  'Here is a funny thing. Nobody knows for sure who Homer was! People say he could not see. Many towns said, “He was ours!”',
  'Back then in Greece, hardly anyone could read or write. Stories lived in people’s heads. Singers sang them out loud.',
  'But Homer’s stories were long. Thousands and thousands of lines! How could anyone keep all that in one head?',
  'With a beat! Tum-ta-ta, tum-ta-ta. And favorite words came back again and again. Clap the beat with me, {name}!',
  'One story is called the Odyssey. A man named Odysseus sails home across the sea. Oh! And there’s a dog! Wait, wait, back to the story.',
  'The trip takes ten whole years. When Odysseus gets home at last, his old dog Argos knows him and wags his tail.',
  'People loved these stories. They listened night after night. Then new singers learned them and sang them too.',
  'Much later, people wrote the songs down. That is why we can still read Homer’s stories today!',
  'Now you know why I’m called Homer! A good story can travel a long, long way. You earned me a tiny lyre, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Fun star! Did you know? Homer the otter was named after a real poet named Homer, one of the most famous storytellers ever. Turn the page to find out why!',
  'Hi, {name}! I’m Homer. I’m always in the middle of a spin, and I keep my smooth grey stone tucked under my arm. My brain has ten ideas at once. This true story is my favorite one!',
  'Almost three thousand years ago, in Greece, by the sparkly blue sea, there lived a poet named Homer. A poet is someone who makes stories and songs out of beautiful words.',
  'Here is a funny thing. Nobody knows for sure who Homer was! People say he could not see. Many different towns each said, “Homer was born here!” It is a real mystery.',
  'Back then in Greece, hardly anyone could read or write. Stories lived in people’s heads. Singers went from place to place and sang them out loud, often with a little harp called a lyre.',
  'But Homer’s stories were long. Not bedtime-story long. Thousands and thousands of lines long! How could anyone keep all of that in one head? Ooh, I know, I know! Wait, wait. You guess first.',
  'The singers had tricks. Every line had a beat: tum-ta-ta, tum-ta-ta. And favorite words came back again and again, like a chorus. Clap the beat with me, {name}! Tum-ta-ta, tum-ta-ta!',
  'One story is called the Odyssey. A clever man named Odysseus wants to sail home to his island. Oh! There’s a grumpy giant with one eye! And a bag full of wind! And a dog! Wait, wait, back to the story.',
  'The trip home takes ten whole years. His family waits and waits. When Odysseus walks in at last, his old dog Argos knows him right away and wags his tail. Home!',
  'People loved these stories so much that they listened night after night. Then younger singers learned the lines and sang them in new places. The stories traveled from head to head.',
  'Much later, when more people in Greece learned to write, the songs were written down. That is why we can still read them today. We even say “an odyssey” when we mean a long, long trip!',
  'Now you know why I’m called Homer! My ideas spin like I do, {name}, but a beat helps me keep a story in order. A good story can travel a very long way. You earned me a tiny lyre!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Fun star! Did you know? Homer the otter was named after a real poet named Homer, one of the most famous storytellers who ever lived. His stories are almost three thousand years old. Turn the page to find out how they lasted so long!',
  'Hi, {name}! I’m Homer. I’m always in the middle of a spin, and I keep my smooth grey stone tucked under my arm so I never lose it. My brain has ten ideas at once, so I sometimes rush ahead. This is my favorite true story of all!',
  'Almost three thousand years ago, in Greece, by the sparkly blue sea, there lived a poet named Homer. A poet is someone who makes stories and songs out of beautiful words. Homer’s two great story-songs are called the Iliad and the Odyssey.',
  'Here is a funny thing. Nobody knows for sure who Homer was! Old legends say he could not see. Many different towns and islands each said, “Homer was born here!” Nobody wrote down his birthday or his favorite breakfast. It is a real mystery.',
  'Back then in Greece, hardly anyone could read or write. Stories lived in people’s heads. Singers went from place to place and sang them out loud at feasts and festivals, often with a little harp called a lyre.',
  'But Homer’s stories were long. Not bedtime-story long. The Odyssey has more than twelve thousand lines! How could anyone keep all of that in one head, with nothing written down? Ooh, I know, I know! Wait, wait. You guess first.',
  'The singers had tricks. Every line had a beat with six strong thumps: tum-ta-ta, tum-ta-ta. And favorite words came back again and again, like a chorus. In these songs, morning nearly always arrives with “rosy fingers.” Clap the beat with me, {name}! Tum-ta-ta, tum-ta-ta!',
  'The Odyssey is about a clever man named Odysseus who wants to sail home to his island, Ithaca. Oh! There’s a grumpy giant with one eye! And singers whose song is too lovely to sail past! And a bag full of wind! And a dog! Wait, wait, back to the story.',
  'The trip home takes ten whole years. His wife, Penelope, and his son, Telemachus, wait and wait. When Odysseus walks in at last, he looks so different that people do not know him. But his old dog Argos knows him right away and wags his tail. Home at last!',
  'People loved these stories so much that they listened night after night, because one song was far too long for a single evening. Then younger singers learned the lines and carried them to new towns. The stories traveled from head to head for a very long time.',
  'Much later, when more people in Greece learned to write, the songs were written down on scrolls. That is why we can still read them today, in languages all over the world. We even say “an odyssey” when we mean a long trip full of adventures!',
  'Now you know why I’m called Homer! My ideas spin like I do, {name}, but a steady beat helps me keep a story in order, one line at a time. A good story can travel a very long way. And look: you earned me a tiny lyre!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Fun star! Did you know? Homer the otter was named after a real poet named Homer, one of the most famous storytellers who ever lived. His stories are almost three thousand years old, and people still read them, act them out and make films of them. Turn the page to find out how a story can last that long!',
  'Hi, {name}! I’m Homer. I’m always in the middle of a spin, and I keep my smooth grey stone tucked under my arm so I never lose it. My brain has ten ideas at once, so I sometimes rush ahead and have to paddle back. If I do that, just say, “Homer, back to the story!” This is my favorite true story of all, so I will try very hard to tell it in order.',
  'Almost three thousand years ago, in Greece, by the sparkly blue sea, there lived a poet named Homer. A poet is someone who makes stories and songs out of beautiful words. Homer’s two great story-songs are called the Iliad and the Odyssey. The Iliad is about heroes and one enormous quarrel. The Odyssey is about a long, long trip home, and that is the one I like best.',
  'Here is a funny thing. Nobody knows for sure who Homer was! Old legends say he could not see. Many different towns and islands each said, “Homer was born here!” Nobody wrote down his birthday or his favorite breakfast. Some people even wonder whether the songs were made by one poet or by many singers over many years. It is a real mystery, and it may stay one.',
  'Back then in Greece, hardly anyone could read or write. Stories lived in people’s heads instead of on shelves. Singers went from place to place and sang them out loud at feasts and festivals, often with a little harp called a lyre. Imagine it, {name}: the sun goes down, the lamps are lit, everybody hushes, and the singer plays the first note.',
  'But Homer’s stories were long. Not bedtime-story long. Not even whole-rainy-afternoon long. The Odyssey has more than twelve thousand lines, and the Iliad has even more! How could anyone keep all of that in one head, with nothing written down to peek at? Ooh, I know, I know! Wait, wait. I am rushing again. You guess first.',
  'The singers had tricks. Every line had the same beat, with six strong thumps: tum-ta-ta, tum-ta-ta. A beat carries the words along, the way a river carries an otter. And favorite words came back again and again, like a chorus. In these songs, morning nearly always arrives with “rosy fingers,” and the sea is often “wine-dark.” Clap the beat with me, {name}! Tum-ta-ta, tum-ta-ta!',
  'The Odyssey is about a clever man named Odysseus who wants to sail home to his island, Ithaca. Oh! There’s a grumpy giant with one eye, and Odysseus gets away by being clever! And singers whose song is too lovely to sail past! And a bag with all the winds tied up inside! And a dog! The dog is the best part! Wait, wait, back to the story. The dog comes at the end.',
  'The trip home takes ten whole years. His wife, Penelope, and his son, Telemachus, wait and wait, and they never stop hoping. When Odysseus walks in at last, he looks so different that people do not know him. But his old dog Argos lifts his head, knows him right away and wags his tail. See? I told you the dog was the best part. Home at last!',
  'People loved these stories so much that they listened night after night, because one song was far too long for a single evening. Then younger singers learned the lines, practiced them over and over, and carried them to new towns and islands. The stories traveled from head to head for a very long time, and all that while, nobody needed a single page.',
  'Much later, when more people in Greece learned to write, the songs were written down on long scrolls so that nobody would forget them. That is why we can still read them today, in languages all over the world. We even say “an odyssey” when we mean a long trip full of adventures. A walk to the park with me, with ten stops for ten ideas, is a small odyssey!',
  'Now you know why I’m called Homer! My ideas spin like I do, {name}, and sometimes they all tumble out at once. But a steady beat helps me keep a story in order, one line at a time, and a friend who listens helps even more. A good story, told with care, can travel a very long way. And look: you earned me a tiny lyre! Tum-ta-ta!',
];

export default {
  id: 'the-song-that-sailed',
  title: 'The Song That Sailed: The True Story of Homer the Poet',
  mood: 'daytime',
  genre: 'trueWriters',
  namesake: {
    friend: 'Homer the otter',
    person: 'Homer, the ancient Greek poet of the Iliad and the Odyssey (about 2,700 years ago)',
    unlocks: 'tiny-lyre',
  },
  blurb:
    'Homer the otter sings the true story of the poet he was named after: Homer of ancient Greece, whose giant story-songs were remembered by heart with a beat. {name} claps the beat and hears how Odysseus sailed home.',
  lesson:
    'True facts: Homer’s Iliad and Odyssey were sung from memory, with a steady beat and repeated phrases, long before they were written down, and nobody knows for sure who Homer was; a beat and a bit of practice help a busy brain hold a big story.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Homer is a sleek brown otter, always drawn mid-spin or mid-tumble with a swirl line behind him, a smooth grey stone tucked under one arm; he narrates from a watery corner of each page, and little idea-sparkles pop around his head when he rushes ahead. The history pages are sunny scenes of ancient Greece almost three thousand years ago: white stone villages above a bright blue sea, olive trees, painted clay pots, a wooden ship with one square sail, people in simple tunics sitting around a singer who holds a small lyre. The poet Homer is shown as a kind, bearded singer whose face is soft and a little hazy, because nobody knows what he looked like. No fighting or weapons anywhere. The beat “tum-ta-ta” is drawn as little golden notes hopping across the page. The first and last pages are glowing star cards: a big golden star frame with Homer the otter’s picture inside and sparkles.',
  scenes: [
    'Star note: a big glowing golden star card with Homer the otter spinning inside it, stone under his arm, sparkles all around, and a small sketch of a bearded Greek singer with a lyre beside him.',
    'Homer the otter mid-spin in the water, waving at the child, his smooth grey stone tucked under one arm and ten little idea-sparkles popping round his head.',
    'A white stone village in ancient Greece above a sparkling blue sea, olive trees on the hill, and a kind bearded poet sitting on a wall in the sun.',
    'The poet drawn soft and hazy like a mystery, with several tiny island towns around him each waving a little flag as if to say “ours!”; Homer the otter shrugging happily.',
    'Evening in a Greek courtyard: a singer with a small lyre, and families in tunics sitting close to listen, children at the front.',
    'A very, very long ribbon of golden song-lines unrolling from the singer all the way off the page; Homer the otter trying to hold the end of it, eyes wide.',
    'Golden notes hopping in a tum-ta-ta pattern across the page; the child and Homer the otter clapping along, and a pink sunrise with long rosy rays behind them.',
    'A wooden ship with one square sail on the blue sea, Odysseus at the front looking toward a far island; in the corners, small friendly sketches of a one-eyed giant, a bag puffing wind, and a dog, each with an otter-paw arrow pointing at it.',
    'Odysseus in a traveller’s cloak stepping into a courtyard, and an old grey dog, Argos, lifting his head and wagging his tail; Penelope and Telemachus in the doorway.',
    'A line of singers passing a glowing golden song from one to the next across hills and islands, listeners gathered at each stop under the stars.',
    'A writer’s hand copying lines onto a long scroll; beside it a modern child’s bookshelf with the same story as a book.',
    'Star note: the golden star card again with Homer the otter strumming a new tiny lyre, his stone still under his arm, the child clapping the beat beside him.',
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
      ask: 'Homer’s song was very, very long. How would {name} remember it: clap it with a beat, or say it over and over?',
      options: [
        {
          icon: '👏',
          label: 'Clap a beat',
          line: '“With a beat!” says {name}. Yes! That is just what the singers did!',
        },
        {
          icon: '🔁',
          label: 'Over and over',
          line: '“Say it over and over!” says {name}. Yes! The singers practiced like that too!',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Homer’s stories lived in songs first, and in books later. Where will {name} keep a favorite story: in a song, or in a book?',
      options: [
        {
          icon: '🎵',
          label: 'In a song',
          line: '“In a song!” says {name}. “I’ll sing it, just like Homer!”',
        },
        {
          icon: '📖',
          label: 'In a book',
          line: '“In a book!” says {name}. “Then everyone can read it!”',
        },
      ],
    },
  ],
  voice: 'sing-along',
  touches: ['shout-along', 'talks-to-reader', 'ask-why'],
} satisfies StarterStory;
