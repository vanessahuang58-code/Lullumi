import type { PageTexts, StarterStory } from '../types';

// A true story guided by Lulu the firefly, who glows and is a little afraid of
// the dark: Rumi, the Persian poet whose poems about friendship and joy are
// loved all over the world, and the whirling dance of his followers. Told as a
// sing-along with Lulu's own turning song as the chorus and a freeze at the end.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Turn, turn, {name}! Lulu glows.',
  'Long ago. A boy. Rumi!',
  'A long, long trip.',
  'Teacher Rumi. So many books!',
  'A new friend! Talk, talk, talk.',
  'Poems, poems, poems!',
  'Tap, tap, tap. Turn, turn, turn!',
  'A flute sings. Toot-too!',
  'White skirts spin like flowers.',
  'Turn, turn… and freeze, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Lulu the firefly glows and hums for {name}: “Turn, turn, slow and light!”',
  'Long ago and far away, a boy was born. We call him Rumi.',
  'His family went on a long, long trip to find a new home.',
  'Rumi grew up to be a teacher with lots of books.',
  'Then Rumi met a friend named Shams. They talked for days and days!',
  'Rumi’s heart was so full that poems came pouring out.',
  'Tap, tap went the hammers at the market. People say Rumi began to turn!',
  'He made poems about friends, love and joy. Turn, turn, slow and light!',
  'Today dancers in white still turn, slow and calm, to remember Rumi.',
  'Stand up, {name}! Turn, turn, slow and light… and freeze. Hand on your heart.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Lulu the firefly glows gold and hums a little song for {name}. “Turn, turn, slow and light. A friend, a song, a heart so bright!”',
  'About 800 years ago, far away in the east, a boy named Jalal was born. Today the whole world calls him Rumi. His father was a teacher.',
  'When he was a boy, his family went on a very long journey over mountains and deserts. After many years, they found a new home in a city called Konya.',
  'Rumi grew up to be a teacher, just like his father. He had lots of students and lots and lots of books.',
  'One day Rumi met a wandering man named Shams. They talked and talked, for days and days. Shams became his very best friend.',
  'Later, Shams went away, and Rumi missed him so much. All that love and missing turned into poems. They came pouring out of him!',
  'People say Rumi once heard hammers in the market going tap, tap, tap. He began to turn round and round to the beat, saying poems out loud.',
  'His poems are about friendship, love and joy. One begins with the song of a little reed flute. Sing with Lulu: turn, turn, slow and light!',
  'After Rumi, his followers kept on turning. Their white skirts open like flowers. It is slow and peaceful, like a prayer. People still read his poems all over the world.',
  'Stand up, {name}! Arms out. Turn, turn, slow and light. A friend, a song, a heart so bright… and freeze! Hand on your heart. Lulu glows.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Lulu the firefly glows gold and hums a little song for {name}. “Turn, turn, slow and light. A friend, a song, a heart so bright!” It is Lulu’s own song, for a poet she loves. Hum along!',
  'About 800 years ago, far away in the east, a boy named Jalal was born. Today the whole world calls him Rumi. His father was a well-known teacher, and their house was full of books.',
  'When he was a boy, his family set off on a very long journey over mountains and deserts, riding with camels and carts. After many years, they found a new home in a city called Konya, in the land that is now Turkey.',
  'Rumi grew up to be a teacher, just like his father. He had lots of students, and lots and lots of books. People came from far away to hear him.',
  'One day, a wandering man named Shams came to town. He and Rumi began to talk, and they talked for days and days! Shams became Rumi’s very best friend, and showed him new ways to think and feel.',
  'Later, Shams went away, and Rumi missed him so much. All that love and missing had to go somewhere. It turned into poems! They came pouring out of him, hundreds and hundreds of them.',
  'People say that one day in the market, Rumi heard the goldsmiths’ hammers going tap, tap, tap. He began to turn round and round to the beat! Often he said his poems out loud, and his friends wrote them down.',
  'His poems are about friendship, love and joy. His longest book begins with the song of a little reed flute. Sing with Lulu: turn, turn, slow and light. A friend, a song, a heart so bright!',
  'After Rumi, his followers kept on turning. They wear tall hats and white skirts that open like flowers. One hand points up and one points down. It is slow and peaceful, like a prayer. And people still read his poems all over the world.',
  'Stand up, {name}! Arms out wide. Turn, turn, slow and light. A friend, a song, a heart so bright… and freeze! Hand on your heart. Feel it? Lulu glows a little brighter.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Lulu the firefly glows gold and hums a little song for {name}. “Turn, turn, slow and light. A friend, a song, a heart so bright!” It is Lulu’s own song, made up for a poet she loves. When it comes back, hum along. At the very end, there is a freeze!',
  'About 800 years ago, in the year 1207, far away in the east, a boy named Jalal was born. Nobody is quite sure in which town. Today the whole world calls him Rumi. His father was a well-known teacher, and their house was full of books.',
  'When he was a boy, his family set off on a very long journey over mountains and deserts, riding with camels and carts. After many years, they found a new home in a city called Konya, in the land that is now Turkey. Back then that land was called Rum, and that is where the name Rumi comes from.',
  'Rumi grew up to be a teacher, just like his father. He had lots of students, and lots and lots of books. He wrote and spoke in a language called Persian. People came from far away to hear him, and he was very, very serious.',
  'One day, when Rumi was grown up, a wandering man named Shams came to town. He and Rumi began to talk, and they talked for days and days! Shams became Rumi’s very best friend, and showed him that there was more to learn than what is in books.',
  'Later, Shams went away, and Rumi missed him so much. All that love and missing had to go somewhere. It turned into poems! They came pouring out of him, thousands and thousands of lines. Lulu understands. When the dark feels big, a song makes it smaller.',
  'People say that one day in the market, Rumi heard the goldsmiths’ hammers going tap, tap, tap. He began to turn round and round to the beat, right there in the street! Often he said his poems out loud as they came to him, and a friend wrote them down as fast as he could.',
  'His poems are about friendship, love and joy. His longest book has more than 25,000 rhyming pairs of lines, and it begins with the song of a little reed flute. Sing with Lulu: turn, turn, slow and light. A friend, a song, a heart so bright!',
  'After Rumi, his followers kept on turning. They wear tall hats and white skirts that open like flowers. One hand points up and one points down, and a reed flute plays. It is slow and peaceful, a kind of prayer. People still gather in Konya to watch, and Rumi’s poems are read all over the world.',
  'Stand up, {name}! Arms out wide. Turn, turn, slow and light. A friend, a song, a heart so bright… and freeze! Hand on your heart. Feel it going bump, bump? Rumi’s poems are 800 years old, and they still make hearts feel warm. Lulu glows a little brighter.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Lulu the firefly glows gold and hums a little song for {name}. “Turn, turn, slow and light. A friend, a song, a heart so bright!” It is Lulu’s own song, made up for a poet she loves, because his poems feel like a small lamp when the night is very dark. When the song comes back, hum along. At the very end, there is a freeze!',
  'About 800 years ago, in the year 1207, far away in the east, a boy named Jalal was born. Nobody is quite sure in which town, but it was in the part of the world where Afghanistan and Tajikistan are today. Now the whole world calls him Rumi. His father was a well-known teacher, and their house was full of books and visitors.',
  'When he was a boy, his family set off on a very long journey over mountains and deserts, riding with camels and carts and stopping in famous cities along the way. After many years, they found a new home in a city called Konya, in the land that is now Turkey. Back then that land was called Rum, and that is where the name Rumi comes from.',
  'Rumi grew up to be a teacher, just like his father, and took over his father’s school. He had lots of students, and lots and lots of books. He wrote and spoke in a beautiful language called Persian. People came from far away to hear him, and everyone agreed he was very clever and very, very serious.',
  'One day, when Rumi was grown up, a wandering man named Shams came to town. He owned almost nothing and asked surprising questions. He and Rumi began to talk, and they talked for days and days! Shams became Rumi’s very best friend, and showed him that there was more to learn than what is written in books: music, wonder and joy.',
  'Later, Shams went away, and Rumi missed him so much. All that love and missing had to go somewhere. It turned into poems! They came pouring out of him, thousands and thousands of lines, and he put his friend’s name on a whole book of them. Lulu understands. When the dark feels big, a song or a poem makes it smaller.',
  'People say that one day in the market, Rumi heard the goldsmiths’ hammers going tap, tap, tap. He was so happy that he began to turn round and round to the beat, right there in the street! Often he said his poems out loud as they came to him, walking or turning, and a friend wrote them down as fast as his pen could go.',
  'His poems are about friendship, love and joy, and many tell little stories with parrots, lions and merchants in them. His longest book has more than 25,000 rhyming pairs of lines, and it begins with the song of a little reed flute that misses its home. Sing with Lulu: turn, turn, slow and light. A friend, a song, a heart so bright!',
  'After Rumi, his followers kept on turning. They wear tall hats and white skirts that open like flowers. One hand points up and one points down, and a reed flute and drums play. It is slow and peaceful, a kind of prayer. People still gather in Konya every year to watch, and Rumi’s poems have been put into many, many languages and are read all over the world.',
  'Stand up, {name}! Arms out wide. Turn, turn, slow and light. A friend, a song, a heart so bright… and freeze! Hand on your heart. Feel it going bump, bump? Rumi’s poems are 800 years old, and they still make hearts feel warm, like a lamp that never goes out. Lulu glows a little brighter. The dark is not so dark tonight.',
];

export default {
  id: 'turn-turn-little-poem',
  title: 'Turn, Turn, Little Poem: The True Story of Rumi',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Lulu the firefly hums a turning song with {name} and tells of Rumi, the Persian poet whose great friendship filled him with poems about love and joy, and whose followers still turn in a slow, peaceful dance.',
  lesson:
    'True facts: Rumi was born in 1207, settled in Konya, wrote in Persian, and his friendship with Shams inspired thousands of lines of poetry still read worldwide; his followers are known for their whirling dance. Big feelings can become songs and poems.',
  artStyle:
    'Glowing, musical history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, with warm lamplight). Lulu is a tiny firefly with a soft golden glow that grows brighter when she is happy; her light leaves a curling golden trail that loops through every page like a line of music. The history pages show the lands of Persia and the city of Konya about 800 years ago in turquoise, deep blue, rose and gold: tiled domes, patterned carpets, a caravan of camels crossing mountains, a busy market with goldsmiths, shelves of hand-written books. Rumi is a gentle man with a beard, a turban and a long robe. The whirling dancers are drawn calm and graceful, in tall hats and wide white skirts, never comic.',
  scenes: [
    'Lulu the firefly glowing gold beside the child at dusk, her light trail curling into a spiral like a tiny dance.',
    'A house full of books and patterned carpets long ago; a small boy looking up at his teacher father, a blue tiled dome through the window.',
    'A caravan of camels and carts winding over mountains toward a far-off city with domes, a boy riding and looking at the stars.',
    'Grown-up Rumi in a turban teaching a circle of students, towers of hand-written books around him.',
    'Rumi and Shams, a wanderer in a plain dark cloak, sitting together deep in talk while the sun and then the moon pass the window.',
    'Rumi alone at a window with a pen, pages of poems fluttering out and up like a flock of birds into the evening sky; Lulu glowing nearby.',
    'A market street with goldsmiths tapping hammers on shining gold, Rumi turning with his arms out, robe swirling, a friend scribbling on paper.',
    'A reed flute lying on an open book of beautiful curling writing, with a small parrot and a friendly lion peeking from the page borders.',
    'Dancers in tall hats and wide white skirts turning calmly in a domed hall, one hand up and one down, a flute player to one side.',
    'The child standing still with a hand on heart after turning, Lulu glowing brightest of all, her golden spiral settling around them like a hug.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'What does {name} like best to do with a good friend: talk, or sing?',
      options: [
        {
          icon: '💬',
          label: 'Talk',
          line: '“Talk!” says {name}. Rumi loved that too! Here is what happened next.',
        },
        {
          icon: '🎵',
          label: 'Sing',
          line: '“Sing!” says {name}. Rumi would love that! Here is what happened next.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How will {name} turn for Lulu’s song: slow like the moon, or soft like a leaf?',
      options: [
        {
          icon: '🌙',
          label: 'Like the moon',
          line: '“Slow like the moon!” says {name}. Lovely. Ready?',
        },
        {
          icon: '🍃',
          label: 'Like a leaf',
          line: '“Soft like a leaf!” says {name}. Lovely. Ready?',
        },
      ],
    },
  ],
  voice: 'sing-along',
  touches: ['dance-break', 'talks-to-reader', 'feelings-strategy'],
} satisfies StarterStory;
