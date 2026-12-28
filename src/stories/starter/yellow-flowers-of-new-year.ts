import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'New Year soon!',
  'Yellow flowers!',
  'Closed. Shut tight.',
  'Please open!',
  'Drip, drip. Rain.',
  'Coffee! Popcorn!',
  'No flowers.',
  '{name} sees the hill.',
  'Yellow everywhere!',
  'Sing! Happy New Year!',
  'Yum! Big feast!',
  'A yellow Lumi!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi are in Ethiopia with Selam. Here, the new year starts in September, when the rain stops. It’s tomorrow!',
  'Yellow flowers grow all over the hills at New Year. Children pick them and give them to their families.',
  'Selam wants to pick some for her grandma. But the flowers in her garden didn’t open yet. They are still little green buds.',
  '“Please open!” they tell the buds. Lumi blows warm air on them. The buds stay shut.',
  'Then it rains again. Drip, drip, drip! Lumi gets all wet and shakes. Splat! Now everyone is muddy!',
  'They go inside. Grandma is making coffee for the grown-ups. There’s popcorn for the kids!',
  '“We have no flowers for New Year,” says Selam. She looks out at the rain. She is sad.',
  'Then {name} sees something out the window. The sun is shining on a hill far away. The hill looks yellow!',
  'They run up the hill. It’s full of yellow flowers! The sun was shining here, so they opened up. Selam picks a big bunch for Grandma.',
  'The next morning, it’s New Year! Selam and her friends go from house to house and sing the New Year song.',
  'Then the whole family has a big dinner together. Yum!',
  'Lumi rolls in the yellow flowers. Now Lumi is yellow too, just like a little lion!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Tomorrow is Enkutatash, New Year in Ethiopia. It comes in September, when the long rainy season ends!',
  'At New Year, yellow daisies cover the hills, and girls sing a special song with bunches of flowers. Children paint pictures for their neighbors, too.',
  'Selam wants a big bunch of yellow daisies for Grandma. But the flowers in her garden are still green buds, shut tight.',
  'They whisper to the buds, “Please open!” Lumi breathes warm air on them. The buds stay shut.',
  'Then the rain comes again. Drip, drip, drip! Lumi gets soaked and shakes. Splat! Now everyone is muddy.',
  'Inside, Grandma roasts coffee beans for the coffee ceremony. It smells wonderful, and there’s popcorn for the children!',
  '“No flowers for New Year,” sighs Selam, looking out at the gray garden.',
  'Then {name} notices something. Far away, the clouds have opened over the hill, and the hill is glowing yellow in the sun!',
  'They run up the hill. It’s covered in yellow daisies, wide open in the sunshine! They pick a big bunch.',
  'On New Year morning, Selam and her friends sing the New Year song from door to door. “Melkam Addis Amet!” Happy New Year!',
  'Then the family shares a big feast of spongy injera bread with spicy stew.',
  'Lumi rolls in the daisies and comes out covered in yellow petals, like a little lion! Happy New Year, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Tomorrow is Enkutatash, New Year in Ethiopia! It comes in September, just when the long rainy season ends. Ethiopia has its own calendar, with thirteen months in a year!',
  'At New Year, bright yellow daisies called adey abeba cover the green hills. Girls carry bunches of them and sing a special New Year song, and children paint pictures to give to their neighbors.',
  'Selam wants to give Grandma a big bunch of yellow daisies. But the flowers in her garden are still little green buds, shut up tight.',
  'They whisper to the buds, “Please, please open!” They tickle them gently. Lumi breathes warm, puffy air on them. The buds stay shut.',
  'Then the rain comes back. Drip, drip, drip, splash! Lumi gets soaked and shakes. Splat! Now everyone is wet and muddy, and the buds are still closed.',
  'Inside, Grandma is making coffee in a special ceremony. She roasts the beans in a pan, and the smell fills the house. There’s fresh popcorn for the children too!',
  '“There won’t be any flowers for New Year,” sighs Selam, looking out at the gray, rainy garden.',
  'Then {name} notices something small through the window. Far away, the clouds have opened over the big hill, and wherever the sun touches it, the hill glows yellow!',
  'They pull on their boots and run up the hill. It’s covered in yellow daisies, all wide open in the sunshine, like a golden blanket! They pick a big bunch for Grandma.',
  'On New Year morning, Selam and her friends go from door to door singing the New Year song, holding their flowers. “Melkam Addis Amet!” everyone says. “Happy New Year!”',
  'Then the whole family shares a big feast of spongy injera bread and spicy chicken stew, all eating together from one big platter.',
  'Lumi rolls round and round in the daisies and comes out covered in yellow petals, like a fluffy little lion! Happy New Year, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Tomorrow is Enkutatash, New Year in Ethiopia! It comes in September, just when the long rainy season ends. Ethiopia has its very own calendar, with thirteen months in a year, so even the year number is different from other places!',
  'At New Year, bright yellow daisies called adey abeba cover the green hills. Girls carry bunches of them and go from house to house singing a special New Year song, and children paint pictures of flowers to give to their neighbors.',
  'Selam wants to give Grandma the biggest bunch of yellow daisies ever. But the flowers in her garden are still little green buds, shut up tight like fists.',
  'They whisper to the buds, “Please, please open up!” They tickle them very gently. Lumi breathes warm, puffy air on them, one by one. The buds stay firmly shut.',
  'Then the rain comes back. Drip, drip, drip, splash! Lumi gets soaked and gives a big shake. Splat! Now everyone is wet and muddy, and the buds are still closed.',
  'Inside, Grandma is making coffee in the traditional coffee ceremony. She roasts green beans in a pan until they crackle, and the smell fills the house. She pours the coffee from a round clay pot, and there’s fresh popcorn for the children!',
  '“There won’t be any flowers for New Year,” sighs Selam, pressing her nose against the window and looking out at the gray, rainy garden.',
  'Then {name} notices something small through the window. Far away, the clouds have opened over the big hill behind the village, and wherever the sun touches it, the hill glows yellow!',
  'They pull on their boots and run all the way up the hill. It’s covered in yellow daisies, all wide open in the sunshine, like a golden blanket! The flowers were only waiting for the sun. They pick a big bunch for Grandma.',
  'On New Year morning, Selam and her friends go from door to door singing the New Year song, holding their flowers, and the neighbors give them bread and coins. “Melkam Addis Amet!” everyone says. “Happy New Year!”',
  'Then the whole family shares a big feast of spongy injera bread and spicy chicken stew, all eating together from one big round platter, using pieces of injera to scoop.',
  'Lumi rolls round and round and round in the daisies and comes out covered in yellow petals, with a fluffy yellow mane, like a little lion! Happy New Year, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Tomorrow is Enkutatash, New Year in Ethiopia! It comes in September, just when the long rainy season ends and the land turns green. Ethiopia has its very own calendar, with twelve months of thirty days and one tiny thirteenth month of just five or six days, so even the year number is different from other places!',
  'At New Year, bright yellow daisies called adey abeba cover the green hills. Girls carry bunches of them and go from house to house singing a special New Year song, and children paint bright pictures of flowers to give to their neighbors as gifts.',
  'Selam wants to give Grandma the biggest bunch of yellow daisies ever, for the first morning of the year. But the flowers in her garden are still little green buds, shut up tight like tiny fists.',
  'They whisper to the buds, “Please, please open up!” They tickle them very gently with a feather. Lumi breathes warm, puffy air on them, one by one, very carefully. The buds stay firmly shut.',
  'Then the rain comes back. Drip, drip, drip, splash! Lumi gets soaked from ears to tail and gives a big shake. Splat! Now everyone is wet and muddy, and the buds are still closed tight.',
  'Inside, Grandma is making coffee in the traditional coffee ceremony, sitting on a carpet of fresh grass. She roasts green beans in a pan until they crackle and smoke, and the smell fills the whole house. She pours the coffee from a round clay pot with a long neck, and there’s fresh popcorn for the children!',
  '“There won’t be any flowers for New Year,” sighs Selam, pressing her nose against the cold window and looking out at the gray, rainy garden.',
  'Then {name} notices something small through the window. Far away, the clouds have opened over the big hill behind the village, and wherever the sunlight touches it, the hill glows yellow!',
  'They pull on their boots and run all the way up the hill. It’s covered in yellow daisies, all wide open in the sunshine, like a golden blanket! The flowers were only waiting for the sun, like everyone else. They pick a big bunch for Grandma.',
  'On New Year morning, Selam and her friends go from door to door singing the New Year song, holding their flowers, and the neighbors give them bread and coins. “Melkam Addis Amet!” everyone says, which means “Happy New Year!”',
  'Then the whole family shares a big feast of spongy injera bread and spicy chicken stew called doro wat, all eating together from one big round platter, using pieces of injera to scoop up the food.',
  'Lumi rolls round and round and round in the leftover daisies and comes out covered in yellow petals, with a fluffy yellow mane, like a little lion! Grandma laughs until she has to wipe her eyes. Happy New Year, {name}!',
];

export default {
  id: 'yellow-flowers-of-new-year',
  title: 'The Yellow Flowers of New Year',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'In Ethiopia, New Year comes in September, when yellow daisies cover the hills. Selam wants a big bunch for Grandma, but the flowers in her garden just won’t open!',
  lesson:
    'Some things can’t be hurried; and sometimes what you’re waiting for is already happening, just a little farther away.',
  artStyle:
    'Fresh, glowing Ethiopian-inspired picture-book art with soft greens and golds: a highland village in Ethiopia after the rains, a garden of closed green daisy buds, gray rain clouds, a cozy home where a grandma performs a coffee ceremony with a round clay coffee pot on a carpet of fresh grass, popcorn and roasting beans, sun breaking through clouds onto a hillside glowing with thousands of yellow daisies, girls in white dresses with colorful woven borders singing with flowers, a feast of injera and stew on one big platter. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Selam’s village on the day before New Year.',
    'Girls with yellow daisies; children painting pictures.',
    'Closed green buds in Selam’s garden.',
    'Whispering to the buds; Lumi breathing warm air.',
    'Rain falling; Lumi shaking off muddy water.',
    'Grandma’s coffee ceremony with popcorn.',
    'Selam at the window looking at the gray garden.',
    'Sun breaking through onto a glowing yellow hill.',
    'A hillside covered in open yellow daisies.',
    'Selam and friends singing door to door.',
    'The family feast of injera and stew.',
    'Lumi covered in yellow petals like a little lion.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'What should {name} paint for the neighbors: a bunch of yellow flowers, or a big smiling sun?',
      options: [
        {
          icon: '🌼',
          label: 'Yellow flowers',
          line: '{name} paints a bunch of yellow flowers. The neighbors will love it.',
        },
        {
          icon: '☀️',
          label: 'A smiling sun',
          line: '{name} paints a big smiling sun. The neighbors will love it.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What could {name} give Grandma instead: yellow paper flowers, or a flower drawing?',
      options: [
        {
          icon: '📄',
          label: 'Paper flowers',
          line: '{name} folds yellow paper flowers. Pretty! But Selam still wishes for real ones.',
        },
        {
          icon: '🖍️',
          label: 'A flower drawing',
          line: '{name} draws a page of yellow flowers. Pretty! But Selam still wishes for real ones.',
        },
      ],
    },
  ],
} satisfies StarterStory;
