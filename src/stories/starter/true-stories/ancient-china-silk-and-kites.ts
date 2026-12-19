import type { PageTexts, StarterStory } from '../types';

// A true book about ancient China told by Dream the bunny, who misses her
// far-away family and does something kind whenever she feels sad: farms by
// the Yellow River, writing on bones and shells, silk and the legend of
// Leizu, the Silk Road, 4,000-year-old noodles, the Great Wall, the first
// kites, and Zhang Heng's dragon earthquake detector.
//
// Facts checked against: Britannica, "China: history," "silk," "Silk Road,"
// "Great Wall of China," "kite" and "Zhang Heng"; Nature (2005), Lu et al.,
// "Millet noodles in Late Neolithic China" (Lajia); National Museum of
// China on oracle bones. Left out: wars and the emperors' tombs.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Dream. I miss home.',
  'A long yellow river!',
  'Look! Old writing!',
  'Tiny worms make silk!',
  'Camels carry silk far!',
  'Noodles! Slurp!',
  'A long, long wall!',
  'Kites! Up, up!',
  'Dragons and frogs!',
  'Fly, kite, fly home!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Dream the bunny. I miss my family far away. Let’s visit ancient China.',
  'Long ago, farmers grew rice and millet beside a long yellow river.',
  'They wrote with little pictures called characters. Some are still used today!',
  'They found that tiny silkworms spin shiny thread. They made it into silk!',
  'Traders carried silk on camels, far, far away, on a road called the Silk Road.',
  'Someone found a bowl of noodles that is 4,000 years old! Slurp!',
  'They built the Great Wall. It’s so long, it would take months to walk!',
  'They made some of the first kites, out of silk and bamboo.',
  'A clever man made a jar with dragons and frogs that told when the ground shook.',
  'We made a kite, {name}! I sent my family a message on the wind.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Dream the bunny. Today my ears are floppy, because I miss my family far away. When I feel sad, I do something kind. Will you come with me to ancient China?',
  'Thousands of years ago, farmers in China grew rice and millet beside a long river full of yellow mud, called the Yellow River.',
  'People wrote with little pictures called characters. The oldest ones were scratched on bones and turtle shells, and Chinese writing still uses characters today!',
  'An old story says Lady Leizu was sipping tea when a cocoon fell into her cup and unwound into shiny thread. Silkworms spin it, and people wove it into silk!',
  'Traders carried silk on camels, far, far away to the west, along a long road of trails called the Silk Road.',
  'Scientists found a bowl of noodles that is about 4,000 years old! People in China ate with chopsticks, too.',
  'Over hundreds of years, people built the Great Wall to keep their land safe. It is so long, it would take months to walk!',
  'People in China made some of the first kites in the world, out of silk and bamboo, more than 2,000 years ago.',
  'A clever man named Zhang Heng made a bronze jar with eight dragons. When the ground shook, a ball dropped from a dragon’s mouth into a frog’s mouth below. Clink!',
  'We made a kite, {name}, and I sent my family a message on the wind. My ears are perking up already. Doing something kind always helps.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Dream the bunny. Today my ears are floppy, because I miss my family far, far away. When I feel sad, I try to do something kind, and that helps. Will you come with me to ancient China? I have a feeling it will help too.',
  'Thousands of years ago, farmers in China grew rice and millet beside a long river full of yellow mud, called the Yellow River. Their villages grew into towns, and their towns grew into cities.',
  'People wrote with little pictures and signs called characters. The oldest ones we have, more than 3,000 years old, were scratched onto bones and turtle shells. Chinese writing still uses characters today, so it’s one of the oldest kinds of writing still in use!',
  'An old story says Lady Leizu was sipping tea under a mulberry tree when a cocoon fell into her cup and began to unwind into a long, shiny thread. Silkworms spin that thread, and people learned to weave it into soft, shimmering silk.',
  'Silk was so special that people far away wanted it too. Traders carried it on camels, far, far away to the west, along a long web of trails later called the Silk Road. They brought back new foods and ideas, too.',
  'Scientists digging by the Yellow River found a bowl of noodles that is about 4,000 years old! People in China were eating noodles long ago, and they used chopsticks too.',
  'Over hundreds and hundreds of years, people built the Great Wall to keep their land safe. They used stone, brick and packed earth, along mountains and across deserts. It is so long, it would take many months to walk!',
  'People in China made some of the first kites in the world, out of silk and light bamboo, more than 2,000 years ago. At first kites were used to send signals. Later, everyone flew them just for fun.',
  'About 1,900 years ago, a clever man named Zhang Heng made a bronze jar with eight dragons around it. When the ground shook far away, a ball dropped from one dragon’s mouth into a frog’s mouth below. Clink! That showed which way the shaking came from.',
  'We made a kite, {name}, a silk one with a long tail, and I wrote a kind message to my family on it. It’s flying all the way up, toward home. My ears are perking up already. Doing something kind always helps.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Dream the bunny. Today my ears are floppy, because I miss my family far, far away, and the wind keeps blowing in their direction. When I feel sad, I try to do something kind, and that helps. Will you come with me to ancient China? I have a feeling it will help too.',
  'Thousands of years ago, farmers in China grew rice and millet beside a long river full of yellow mud, called the Yellow River. The mud made the fields rich, and their villages grew into towns, and their towns grew into busy cities.',
  'People wrote with little pictures and signs called characters. The oldest ones we have, more than 3,000 years old, were scratched onto bones and turtle shells. Chinese writing still uses characters today, which makes it one of the oldest kinds of writing still used every day!',
  'An old story says Lady Leizu was sipping tea under a mulberry tree when a cocoon fell into her hot cup and began to unwind into one long, shiny thread. Silkworms eat mulberry leaves and spin that thread, and people learned to weave it into soft, shimmering silk. For a very long time, how to make it was a secret.',
  'Silk was so special that people thousands of miles away wanted it too. Traders carried it on camels, far, far away to the west, along a long web of trails across deserts and mountains, later called the Silk Road. They brought back new fruits, new ideas and new friends.',
  'Scientists digging by the Yellow River found an upside-down bowl with noodles still inside, about 4,000 years old, made from millet! People in China were slurping noodles long ago, and they used chopsticks too.',
  'Over hundreds and hundreds of years, many walls were built and joined together into the Great Wall, to keep the land safe. People used stone, brick and packed earth, along mountain tops and across deserts. All its parts together are so long, it would take many months to walk!',
  'People in China made some of the first kites in the world, out of silk and light bamboo, more than 2,000 years ago. At first kites were used to send signals and measure the wind. Later, everyone flew them just for fun, shaped like birds, butterflies and dragons.',
  'About 1,900 years ago, a clever man named Zhang Heng made a bronze jar with eight dragons around it, and eight open-mouthed frogs below. When the ground shook far away, a ball dropped from one dragon’s mouth into a frog’s mouth. Clink! That showed which way the shaking came from.',
  'We made a kite, {name}, a silk one with a long, wiggly tail, and I wrote a kind message to my family on it: “I love you, and I’m doing kind things.” It’s flying all the way up, toward home. My ears are perking up already. Doing something kind always helps.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Dream the bunny. Today my ears are floppy, because I miss my family far, far away, and the wind keeps blowing in their direction like it wants to go there too. When I feel sad, I try to do something kind, and that helps. Will you come with me to ancient China? I have a feeling it will help too.',
  'Thousands of years ago, farmers in China grew rice and millet beside a long river full of yellow mud, called the Yellow River. The mud made the fields rich, and slowly their villages grew into towns, and their towns grew into busy cities with markets, music and craftspeople.',
  'People wrote with little pictures and signs called characters, one for each word or idea. The oldest ones we have, more than 3,000 years old, were scratched onto bones and turtle shells. Chinese writing still uses characters today, which makes it one of the oldest kinds of writing still used every single day!',
  'An old story says Lady Leizu was sipping tea under a mulberry tree when a cocoon fell into her hot cup and began to unwind into one long, shiny thread. Silkworms eat mulberry leaves and spin that thread, and people learned to weave it into soft, shimmering silk. For a very long time, how to make it was a closely kept secret.',
  'Silk was so special that people thousands of miles away wanted it too. Traders carried it on camels, far, far away to the west, along a long web of trails across deserts and mountains, later called the Silk Road. They traded silk for horses and glass, and brought back new fruits, new ideas and new friends.',
  'Scientists digging by the Yellow River found an upside-down bowl with noodles still inside, about 4,000 years old, made from millet! They are some of the oldest noodles ever found. People in China were slurping noodles long ago, and they used chopsticks too.',
  'Over hundreds and hundreds of years, many walls were built and joined together into the Great Wall, to keep the land safe. People used stone, brick and packed earth, and built it along mountain tops and across deserts. All its parts together are so long, it would take many months to walk, and no, you can’t see it from space!',
  'People in China made some of the first kites in the world, out of silk and light bamboo, more than 2,000 years ago. At first kites were used to send signals and to measure the wind. Later, everyone flew them just for fun, shaped like birds, butterflies, fish and long, swishing dragons.',
  'About 1,900 years ago, a clever man named Zhang Heng made a bronze jar with eight dragons around it, and eight open-mouthed frogs sitting below. When the ground shook far away, a ball dropped from one dragon’s mouth into a frog’s mouth. Clink! That showed which way the shaking came from, so help could be sent.',
  'We made a kite, {name}, a silk one with a long, wiggly tail, and I wrote a kind message to my family on it: “I love you, and I’m doing kind things.” It’s flying all the way up, toward home, on the same wind the silk traders felt. My ears are perking up already. Doing something kind always helps.',
];

export default {
  id: 'ancient-china-silk-and-kites',
  title: 'Ancient China: Silk, Noodles and Kites',
  mood: 'daytime',
  genre: 'ancientWorlds',
  blurb:
    'Dream the bunny misses her family, so she visits ancient China, where people wrote with characters, spun silk from silkworms, ate 4,000-year-old noodles, built the Great Wall, flew the first kites and caught earthquakes with a dragon jar. {name} helps send a kind message home on a kite.',
  lesson:
    'True facts: ancient Chinese farmers lived along the Yellow River; the oldest Chinese characters are on oracle bones and shells over 3,000 years old; China made silk (legend of Leizu) and traded it along the Silk Road; 4,000-year-old millet noodles were found at Lajia; the Great Wall was built over centuries; China made some of the first kites; Zhang Heng built an earthquake detector about 1,900 years ago.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with an ancient China palette: silk red, jade green, river yellow, ink black and soft gold, with little cloud-scroll borders. Dream is a soft white bunny with long ears that flop when she is sad and perk up when she is being kind; she narrates from a corner of each page. The pages show ancient China: farmers by the muddy Yellow River, characters scratched on a turtle shell, Lady Leizu with a cocoon unwinding in her teacup under a mulberry tree, a camel caravan carrying silk, an old bowl of noodles and chopsticks, the Great Wall winding over green mountains, silk-and-bamboo kites in the sky, and Zhang Heng’s bronze jar with eight dragons and eight frogs. Peaceful.',
  scenes: [
    'Dream the bunny with floppy ears looking at the wind blowing toward a faraway hill; the child sitting beside her.',
    'Farmers planting rice and millet beside the wide, muddy Yellow River, with a small village behind.',
    'A scribe carefully scratching characters onto a turtle shell; the child tracing a character in the air.',
    'Lady Leizu under a mulberry tree, a cocoon unwinding into a shiny thread in her teacup; silkworms munching leaves.',
    'A long camel caravan carrying bright rolls of silk across golden desert dunes on the Silk Road.',
    'An old upside-down clay bowl with noodles inside, and a family eating noodles with chopsticks; Dream slurping one.',
    'The Great Wall winding over green mountains as far as the eye can see; Dream and the child waving from a tower.',
    'Silk-and-bamboo kites shaped like birds, butterflies and a long dragon flying over a field.',
    'Zhang Heng’s bronze jar with eight dragons and eight frogs, one ball dropping into a frog’s mouth. Clink!',
    'Dream and the child flying a red silk kite with a kind message on it, high toward home; Dream’s ears perked up.',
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
      ask: 'A family shares a bowl of noodles with {name}. How should {name} eat them: with chopsticks, or with a big slurp?',
      options: [
        {
          icon: '🥢',
          label: 'Chopsticks',
          line: '{name} picks up the chopsticks. Click, click, one noodle at a time!',
        },
        {
          icon: '🍜',
          label: 'A big slurp',
          line: 'SLUUURP! {name} slurps a long noodle, and Dream giggles.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Dream wants to make a kite with {name}. What shape should it be: a dragon, or a butterfly?',
      options: [
        {
          icon: '🐉',
          label: 'A dragon',
          line: '“A dragon!” says {name}, and paints a long, swishy dragon tail with Dream.',
        },
        {
          icon: '🦋',
          label: 'A butterfly',
          line: '“A butterfly!” says {name}, and paints two bright, wide wings with Dream.',
        },
      ],
    },
  ],
  voice: 'tender-lyrical',
  touches: ['talks-to-reader', 'ask-why', 'feelings-strategy'],
} satisfies StarterStory;
