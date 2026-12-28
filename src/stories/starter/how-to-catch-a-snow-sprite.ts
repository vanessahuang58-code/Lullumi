import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Catch a sprite, {name}!',
  'Tiny. Fast. Hungry.',
  'Step 1: snowflakes.',
  'Oops. Melted.',
  'Step 2: cocoa.',
  'Marshmallows? Gone!',
  'Step 3: snow fort.',
  'Step 4: be a snowman.',
  'Achoo! Gone.',
  'Hmm. Invite her!',
  '“Thanks!”',
  'Hello, sprite!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'So, {name}, you want to catch a snow sprite! A snow sprite is a tiny fairy made of snow. Come with me. I’ll tell you how.',
  'Snow sprites are very small and very fast. They come when it snows. And they love marshmallows. They love them a lot!',
  'Step 1: Make a trap. Catch snowflakes on your mitten. Then stack them up to make a little cage.',
  'Now take your trap inside to show everyone. Oh no! It’s warm in the house, so the snow melted. Drip. We need some bait. That’s a yummy treat to make the sprite come. Let’s use hot cocoa!',
  'Step 2: Put a cup of hot cocoa outside. Put marshmallows in it. Then hide and wait for the sprite.',
  'Don’t look away! Oh. You looked away. The sprite came, and she ate the marshmallows! She’s too fast!',
  'Step 3: Make a big snow fort with a door. When the sprite goes in, shut the door! But she’s so tiny that she gets out through a crack.',
  'Step 4: Dress up like a snowman. Put a carrot on your nose. Stand very, very still. The sprite will think you’re made of snow.',
  'It works! The sprite sits on your carrot nose! But it tickles. Ah… ah… ACHOO! She flies away.',
  '{name} sits down to think. “Maybe you can’t catch a sprite. But maybe you can ask her to come!”',
  'So {name} puts out a tiny cup of cocoa and one marshmallow. No traps! In the morning, there are words in the frost on the window. “Thanks for the marshmallows!”',
  'So now you know, {name}! Don’t catch a snow sprite. Just ask her to visit. And bring marshmallows!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'So, {name}, you want to catch a snow sprite. Good news: this is the right book. Bad news: nobody has ever done it.',
  'First, the facts. Snow sprites are smaller than a mitten thumb. They come with the first snow. They love marshmallows. Too much.',
  'Step 1: catch snowflakes on a dark mitten, where they are easy to see. Every one has six sides. Stack them into a cage.',
  'Now bring your trap inside to show everyone. Oh dear. It melted. It is a puddle. Step 1 is done. Badly. Now you need bait, which is a treat to tempt her. Cocoa!',
  'Step 2: put a mug of hot cocoa on the back step. Add marshmallows. Twelve. Then hide behind the bin and wait.',
  'Look away for one second. Just one. Eleven marshmallows are gone. Tiny sticky footprints go round the rim. She left one. Rude? Polite?',
  'Step 3: build a giant snow fort with a door and a string. When she goes in, pull! She slips out through a crack.',
  'Step 4: dress up as a snowman. Carrot nose. Stand very, very still. Do not blink. Do not even think about sneezing.',
  'Something lands on your carrot. Something sticky with marshmallow. Your nose tickles. ACHOO! She is gone, in a puff of glitter-snow.',
  '{name} sits in the snow and thinks. She comes back for the sweets every time. Maybe sprites cannot be caught. Maybe only invited.',
  'So {name} sets a tiny table on the windowsill: a thimble of cocoa, one marshmallow, a sign. “Welcome. No traps.” In the morning: frost writing.',
  '“THANKS FOR THE MARSHMALLOWS.” So that is how to catch a snow sprite, {name}. You don’t. You invite her. Bring extra marshmallows.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'So, {name}, you want to catch a snow sprite. Excellent. I am an expert, and this is the right book. Good news: it will be easy. Bad news: nobody has ever done it. Not even me.',
  'First, the facts. Snow sprites are smaller than the thumb of a mitten. They arrive with the first snow. They never sit still. And they love marshmallows. Far, far too much.',
  'Step 1: the Snowflake Trap. Catch snowflakes on a dark mitten, where they are easy to see. Look closely: every snowflake has six sides. Stack them carefully into a tiny cage.',
  'Now bring your trap inside to show everyone how clever you are. Oh dear. It has melted on the radiator. It is a puddle. With a mitten in it. Step 1 is complete. Badly.',
  'Step 2: the Cocoa Bait. Put a mug of hot cocoa on the back step. Add marshmallows. Twelve of them, piled high. Then hide behind the bin. Wait. Do not peek. Peek a little.',
  'Look away for one second. Just one. Eleven marshmallows are gone. Tiny sticky footprints go all the way round the rim. She left one marshmallow. Experts disagree on whether that is rude or polite.',
  'Step 3: the Giant Snow Fort Trap. Build a fort with a door, tie the door to a string, and wait. She flies in! Pull! Too late. She slips out through a crack thinner than a whisker.',
  'Step 4: the Disguise. Dress up as a snowman. Scarf. Hat. Carrot nose. Stand very, very still in the garden. Do not blink. Do not wiggle. Do not even think about sneezing.',
  'Something lands on your carrot. Something tiny, with sticky marshmallow feet. Your nose tickles. And tickles. ACHOO! When you look again, she is gone, in a twirl of glittery snow.',
  '{name} sits down in the snow and thinks hard. She keeps coming back. Every time, for the sweets. She is not running away. She is visiting. Maybe sprites cannot be caught. Maybe only invited.',
  'So {name} writes a new step that is not in this book. A tiny table on the windowsill: a thimble of cocoa, one marshmallow and a sign. “Welcome. No traps.” In the morning, there is frost writing.',
  '“THANKS FOR THE MARSHMALLOWS.” Well. So that is how to catch a snow sprite, {name}. You don’t. You invite her in. And you bring extra marshmallows. (I knew that all along. I am an expert.)',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'So, {name}, you want to catch a snow sprite. Excellent. I am an expert, and you have found exactly the right book. Good news: it will be easy. Bad news: nobody has ever done it. Not even me. Yet.',
  'First, the facts. Snow sprites are smaller than the thumb of a mitten. They arrive with the very first snow. They never, ever sit still. And they love marshmallows. Far, far too much. Remember that. It is important.',
  'Step 1: the Snowflake Trap. Catch snowflakes on a dark mitten, where they are easier to see. Look closely: every snowflake has six sides, and no two look quite alike. Stack them carefully into a tiny cage.',
  'Now bring your trap inside to show everyone how clever you are. Oh dear. You put it down on the radiator. It has melted. It is a puddle, with a mitten in it. Step 1 is complete. Badly.',
  'Step 2: the Cocoa Bait. Put a mug of hot cocoa on the back step. Add marshmallows. Twelve of them, piled high like a tower. Then hide behind the bin and wait. Do not peek. Okay, peek a little.',
  'Look away for one second. Just one. Eleven marshmallows are gone. Tiny sticky footprints go all the way round the rim of the mug. She left one marshmallow. Experts disagree on whether that is rude or polite.',
  'Step 3: the Giant Snow Fort Trap. Build a fort as big as a car, with a door tied to a string. She zooms in! Pull! Too late. She slips out through a crack thinner than a cat’s whisker.',
  'Step 4: the Disguise. Dress up as a snowman. Scarf. Hat. A carrot for a nose. Stand very, very still in the middle of the garden. Do not blink. Do not wiggle. Do not even think about sneezing.',
  'Something lands on your carrot. Something tiny, with sticky marshmallow feet. Your nose tickles. And tickles. And TICKLES. ACHOO! When you open your eyes again, she is gone, in a twirl of glittery snow.',
  '{name} sits down in the snow and thinks very hard. She keeps coming back. Every time, for the sweets. She is not running away from anybody. She is visiting. Maybe sprites cannot be caught at all. Maybe only invited.',
  'So {name} writes a brand-new step that is not in this book. A tiny table on the windowsill: a thimble of warm cocoa, one marshmallow and a little sign. “Welcome. No traps.” In the morning, there is frost writing on the glass.',
  '“THANKS FOR THE MARSHMALLOWS.” Well. So that is how to catch a snow sprite, {name}. You don’t. You invite her in. And you bring extra marshmallows. (I knew that all along, of course. I am an expert.)',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'So, {name}, you want to catch a snow sprite. Excellent. I am an expert, and you have found exactly the right book. Good news: it will be very easy. Bad news: nobody in the history of winter has ever done it. Not even me. Yet.',
  'First, the facts. Snow sprites are smaller than the thumb of a mitten. They arrive with the very first snow of the year. They never, ever sit still. And they love marshmallows. Far, far too much. Remember that. It turns out to be important.',
  'Step 1: the Snowflake Trap. Catch snowflakes on a dark mitten, where they are much easier to see. Look closely: every snowflake has six sides, and no two look quite the same. Stack them very carefully into a tiny, glittering cage.',
  'Now bring your trap inside to show everyone how clever you are. Oh dear. You put it down on the radiator, just for a moment. It has melted. It is a puddle, with a soggy mitten in it. Step 1 is complete. Badly.',
  'Step 2: the Cocoa Bait. Put a steaming mug of hot cocoa on the back step. Add marshmallows. Twelve of them, piled high like a wobbly tower. Then hide behind the recycling bin and wait. Do not peek. Okay, peek a little.',
  'Look away for one second. Just one. Eleven marshmallows are gone. Tiny sticky footprints go all the way round the rim of the mug and off into the snow. She left exactly one marshmallow. Experts disagree on whether that is rude or polite.',
  'Step 3: the Giant Snow Fort Trap. Build a fort as big as a car, with a heavy door tied to a long string. She zooms in to look! Pull! Too late. She slips out through a crack thinner than a cat’s whisker, waving.',
  'Step 4: the Disguise. Dress up as a snowman. Scarf. Hat. A crunchy carrot for a nose. Stand very, very still in the middle of the garden for as long as it takes. Do not blink. Do not wiggle. Do not even think about sneezing.',
  'Something lands on your carrot. Something tiny, with sticky marshmallow feet. Your nose tickles. And tickles. And TICKLES. ACHOO! When you open your eyes again, she is gone, in a twirl of glittery snow, and so is the carrot.',
  '{name} sits down in the snow and thinks very hard. She keeps coming back. Every single time, for the sweets. She is not running away from anybody. She is visiting. Maybe snow sprites cannot be caught at all. Maybe they can only be invited.',
  'So {name} writes a brand-new step that is not in this book. A tiny table on the windowsill: a thimble of warm cocoa, one perfect marshmallow and a little handwritten sign. “Welcome. No traps.” In the morning, there is frost writing on the glass.',
  '“THANKS FOR THE MARSHMALLOWS.” Well. So that is how to catch a snow sprite, {name}. You don’t. You invite her in. You make her welcome. And you always bring extra marshmallows. (I knew that all along, of course. I am an expert.)',
];

export default {
  id: 'how-to-catch-a-snow-sprite',
  title: 'How to Catch a Snow Sprite',
  mood: 'daytime',
  genre: 'seasons',
  voice: 'how-to',
  touches: ['talks-to-reader', 'small-outsmarts-big'],
  blurb:
    'A very confident expert guide walks {name} through every step of catching a snow sprite. Every step goes wonderfully wrong, mostly because of marshmallows, until {name} finds the one way that works.',
  lesson: 'Friends can’t be caught; they can only be welcomed.',
  artStyle:
    'Crisp, funny winter art in colored pencil and white gouache on pale blue-gray paper, laid out like an illustrated field guide with dotted arrows, numbered step labels and little diagrams: a snowy back garden with a recycling bin, a back step, a fort as big as a car, and the child in a puffy coat and mismatched mittens. The snow sprite is a thumb-sized girl made of frost, with a snowflake for a skirt, pale blue cheeks and a trail of glitter-snow, nearly always caught mid-zoom and usually holding a marshmallow. Marshmallows are pink and white and everywhere. Icy blue, snow white, cocoa brown and marshmallow pink.',
  scenes: [
    'A field-guide title page: the child in winter gear looking ready, a dotted outline where a sprite should be.',
    'A diagram of a snow sprite with labels: tiny, fast, loves marshmallows.',
    'The child catching six-sided snowflakes on a dark mitten and stacking them into a little cage.',
    'A puddle with a soggy mitten on a radiator; a family peering at it.',
    'A mug of cocoa piled with twelve marshmallows on the back step; the child hiding behind the bin.',
    'The mug with one marshmallow left and tiny sticky footprints around the rim.',
    'A huge snow fort with a door on a string; the sprite slipping out through a thin crack, waving.',
    'The child dressed as a snowman with a carrot nose, standing very still.',
    'ACHOO! The sprite zooming off in a twirl of glitter-snow with the carrot.',
    'The child sitting in the snow, thinking, sticky footprints all around.',
    'A tiny table on the windowsill: thimble of cocoa, one marshmallow, a little welcome sign.',
    'Frost writing on the window: THANKS FOR THE MARSHMALLOWS; the sprite waving from outside.',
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
      ask: 'The snowflake trap melted. What should {name} put in the bait cocoa?',
      options: [
        {
          icon: '🍡',
          label: 'Lots of marshmallows',
          line: '{name} piles on the marshmallows. The expert says this is very wise.',
        },
        {
          icon: '🍫',
          label: 'Chocolate sprinkles',
          line: '{name} adds sprinkles, then the expert adds marshmallows anyway. Just in case.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} invite the snow sprite?',
      options: [
        {
          icon: '✉️',
          label: 'Write a tiny letter',
          line: '{name} writes a tiny letter in the tiniest letters ever written.',
        },
        {
          icon: '🎨',
          label: 'Draw a welcome sign',
          line: '{name} draws a welcome sign with a big marshmallow on it.',
        },
      ],
    },
  ],
} satisfies StarterStory;
