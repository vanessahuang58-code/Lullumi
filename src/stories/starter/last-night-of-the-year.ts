import type { PageTexts, StarterStory } from './types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'It’s the last night of the year. {name}, Lumi the fox and Dream the bunny are in their pajamas, with blankets, cocoa and party hats. “We’re staying up until midnight,” says {name}, “to see the New Year arrive!”',
  'Tick, tock. Nine o’clock. Lumi yawns a big yawn. Dream’s ears flop down. {name} blinks very fast to stay awake. Midnight is still a long, long way away.',
  'Then there’s a soft tap on the window. Floating outside is an old man made of gentle starlight, with a very long scarf. “I’m the Old Year,” he says kindly. “May I come in? It’s my last night.”',
  'The Old Year unrolls his scarf. It has one glowing stitch for every day of the year. Each stitch shows a memory: the first snow, {name}’s birthday cake, the day at the beach, a scraped knee that got better.',
  '“Was it a good year?” asks {name}. “Every year has sunny days and rainy days,” says the Old Year. “But you grew taller. You learned new things. You were kind. That makes it a very good year.”',
  'Tick, tock. Ten o’clock. They write wishes for the New Year on little paper stars. Lumi wishes for more adventures. Dream wishes for carrot cake. And {name} makes a wish too.',
  'Tick, tock. Eleven o’clock. Eyes are getting heavy. “Who will look after the world when you go?” asks Dream. The Old Year smiles. “The New Year. She’s very little, fresh and new, like a clean page.”',
  'Then {name} notices the Old Year’s knitting needles. They’re slowing down. He’s sleepy too. “You don’t have to stay awake for it,” he says softly. “Midnight comes whether you’re awake or asleep.”',
  'So {name} snuggles down under the blanket. Far away, soft fireworks bloom like flowers in the sky. The Old Year tucks his scarf around everyone. “Thank you for a lovely year,” he whispers, and floats up to rest among the stars.',
  'In the morning, there’s a tiny new star twinkling at the window, and a brand-new calendar on the wall. On {name}’s pillow is one glowing stitch from the Old Year’s scarf. “Happy New Year, {name},” whispers the little star.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'It’s the last night of the year. {name}, Lumi the fox and Dream the bunny are in their pajamas, with cozy blankets, mugs of cocoa and shiny party hats. “We’re staying up until midnight,” says {name}, “to see the New Year arrive!”',
  'Tick, tock. Nine o’clock. Lumi yawns a big, long yawn. Dream’s ears flop slowly down. {name} blinks very fast to stay awake. Midnight is still a long, long way away.',
  'Then there’s a soft tap on the window. Floating outside is an old man made of gentle starlight, with a very, very long scarf. “I’m the Old Year,” he says kindly. “May I come in? It’s my very last night.”',
  'The Old Year unrolls his long scarf. It has one glowing stitch for every day of the year. Each stitch shows a memory: the first snow, {name}’s birthday cake, the day at the beach, and a scraped knee that got better.',
  '“Was it a good year?” asks {name}. “Every year has sunny days and rainy days,” says the Old Year. “But you grew taller. You learned so many new things. You were kind. That makes it a very good year.”',
  'Tick, tock. Ten o’clock. They write wishes for the New Year on little paper stars. Lumi wishes for more adventures. Dream wishes for carrot cake. And {name} makes a special wish too.',
  'Tick, tock. Eleven o’clock. Everyone’s eyes are getting heavy. “Who will look after the world when you go?” asks Dream. The Old Year smiles. “The New Year. She’s very little, fresh and new, like a clean page.”',
  'Then {name} notices the Old Year’s knitting needles. They’re slowing down. He’s getting sleepy too. “You don’t have to stay awake for it,” he says softly. “Midnight comes whether you’re awake or asleep.”',
  'So {name} snuggles down under the blanket. Far away, soft fireworks bloom like flowers in the sky. The Old Year tucks his scarf around everyone. “Thank you for a lovely year,” he whispers, and floats up to rest among the stars.',
  'In the morning, there’s a tiny new star twinkling at the window, and a brand-new calendar hangs on the wall. On {name}’s pillow is one glowing stitch from the Old Year’s scarf. “Happy New Year, {name},” whispers the little star.',
];

/** Ages 6-7 at the hardest level and ages 8-9 at the middle level share these words. */
const sixToSevenChallenging: PageTexts = [
  'It’s the very last night of the year. {name}, Lumi the fox and Dream the bunny are in their pajamas, with cozy blankets, mugs of warm cocoa and shiny party hats with elastic that snaps under their chins. “We’re staying up until midnight,” says {name}, “to see the New Year arrive!”',
  'Tick, tock. Nine o’clock. Lumi yawns a big, long, squeaky yawn. Dream’s ears flop slowly down over her eyes. {name} blinks very fast and sits up very straight to stay awake. Midnight is still a long, long way away.',
  'Then there’s a soft tap, tap on the window. Floating outside is an old man made of gentle starlight, with a silvery beard and a very, very long scarf. “I’m the Old Year,” he says kindly. “May I come in? It’s my very last night.”',
  'The Old Year sits down and unrolls his long scarf across the floor. It has one glowing stitch for every day of the year. Each stitch shows a memory: the first snow, {name}’s birthday cake, the day at the beach, and a scraped knee that got better.',
  '“Was it a good year?” asks {name}. “Every year has sunny days and rainy days,” says the Old Year, stroking his beard. “But you grew taller. You learned so many new things. You were kind, even when it was hard. That makes it a very good year.”',
  'Tick, tock. Ten o’clock. They write wishes for the New Year on little paper stars and stick them to the window. Lumi wishes for more adventures. Dream wishes for carrot cake, lots of it. And {name} makes a special wish too.',
  'Tick, tock. Eleven o’clock. Everyone’s eyes are getting heavy. “Who will look after the world when you go?” asks Dream sleepily. The Old Year smiles. “The New Year. She’s very little, all fresh and new, like a clean page waiting to be drawn on.”',
  'Then {name} notices the Old Year’s knitting needles. They’re slowing down, click… click… click. He’s getting sleepy too. “You don’t have to stay awake for it,” he says softly. “Midnight comes whether you’re awake or asleep. The New Year will still be there.”',
  'So {name} snuggles down under the blanket. Far, far away, soft fireworks bloom like flowers in the sky. The Old Year tucks his long scarf around everyone. “Thank you for a lovely year,” he whispers, and floats up to rest among the stars.',
  'In the morning, there’s a tiny new star twinkling at the window, and a brand-new calendar hangs on the wall, every page still empty. On {name}’s pillow is one glowing stitch from the Old Year’s scarf. “Happy New Year, {name},” whispers the little star.',
];

export default {
  id: 'last-night-of-the-year',
  title: 'The Last Night of the Year',
  mood: 'bedtime',
  genre: 'seasons',
  blurb:
    'On New Year’s Eve, you, Lumi and Dream try to stay up until midnight. Then the Old Year, made of starlight, taps on the window to share his memories before he says goodbye.',
  lesson:
    'Every year holds sunny days and rainy days, and you grow through all of them. A new year is a fresh page.',
  artStyle:
    'Hushed, glowing New Year’s Eve picture-book art with soft pastel and starlight textures: a cozy living room at night with blankets, cocoa and party hats, a ticking clock, a gentle old man made of starlight with a silvery beard and an impossibly long knitted scarf whose glowing stitches show tiny memories, paper wish-stars on a window, soft faraway fireworks blooming like flowers, a tiny new star at the window and a fresh calendar in the morning. Deep midnight blues, starlight silvers and soft golds. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Calm, warm and reflective.',
  scenes: [
    'A cozy living room on New Year’s Eve: the child, Lumi the orange fox and Dream the white bunny in pajamas with blankets, cocoa and party hats.',
    'The clock at nine o’clock; Lumi yawning, Dream’s ears flopping, the child blinking to stay awake.',
    'The Old Year, a kind old man made of starlight with a long scarf, floating at the window.',
    'The long scarf unrolled across the floor, its glowing stitches showing memories of snow, a birthday, the beach.',
    'The Old Year talking gently with the child about sunny days and rainy days.',
    'The friends writing wishes on paper stars and sticking them to the window.',
    'Eleven o’clock: heavy eyes; the Old Year describing the tiny New Year like a clean page.',
    'The Old Year’s knitting needles slowing; the child listening, sleepy.',
    'The friends snuggled under the scarf; faraway fireworks blooming; the Old Year floating up to the stars.',
    'Morning: a tiny new star at the window, a new calendar, a glowing stitch on the child’s pillow.',
  ],
  text: {
    '2-3': {
      simple: [
        'Stay up late!',
        'Yawn…',
        'Tap, tap. Hello!',
        'A glowy scarf.',
        'A good year!',
        'Wishes!',
        'Sleepy eyes.',
        'Shh… sleep.',
        'Pop! Pretty sky.',
        'Happy New Year, {name}!',
      ],
      harder: [
        '{name}, Lumi and Dream want to stay up late.',
        'Yawn! Everyone is sleepy.',
        'The Old Year says hello.',
        'His scarf shows memories.',
        '“It was a good year!”',
        'They make wishes on stars.',
        'The New Year is coming.',
        '“You can sleep,” he says.',
        'Soft fireworks. Goodnight!',
        'Happy New Year, {name}!',
      ],
      challenging: [
        'The friends want to stay up until midnight!',
        'Tick, tock. Lumi yawns. Dream’s ears flop.',
        'The Old Year floats to the window. Hello!',
        'His scarf glows with memories of the year.',
        '“You grew and you were kind,” he says.',
        'They write wishes on little paper stars.',
        'The New Year is little and new, like a page.',
        '“Midnight comes, even if you sleep,” he says.',
        'Soft fireworks bloom. The Old Year floats up.',
        'Morning! Happy New Year, {name}!',
      ],
    },
    '4-5': {
      simple: [
        'It’s the last night of the year. At midnight, the new year starts! {name}, Lumi and Dream want to stay up to see it.',
        'Tick, tock. It’s getting late. Lumi yawns. Dream’s ears flop down. They are so sleepy!',
        'Tap, tap! Someone is at the window. It’s an old man made of starlight. “I’m the Old Year,” he says. “This is my last night.”',
        'He has a very long scarf that glows. Each bit of it is something that happened this year. There’s the snow! There’s the beach!',
        '“Some days were happy, and some were sad,” he says. “But you grew, and you were kind. So it was a good year!”',
        'They write wishes for the new year on paper stars. Dream wishes for carrot cake!',
        '“Who comes after you?” asks Dream. “The New Year,” says the old man. “She is little and brand new.”',
        '{name}’s eyes keep closing. “You don’t have to stay awake,” says the Old Year. “The new year will come anyway.”',
        'So {name} lies down. Far away, there are soft fireworks. “Thank you,” whispers the Old Year. He floats up to the stars.',
        'It’s morning! A tiny new star is at the window. It’s the New Year! “Happy New Year, {name}!”',
      ],
      harder: [
        'It’s the last night of the year. At midnight, the new year begins! {name}, Lumi and Dream have party hats and cocoa. “Let’s stay up!”',
        'Tick, tock. Nine o’clock. Lumi yawns. Dream’s ears flop. {name} blinks and blinks. It’s so hard to stay awake!',
        'Tap, tap! An old man made of starlight floats at the window. He has a kind face. “I’m the Old Year. It’s my last night.”',
        'He unrolls his long scarf. Each glowing stitch is a memory: snow, a birthday cake, a day at the beach.',
        '“Every year has sunny days and rainy days,” he says. “But you grew, and you were kind. A good year!”',
        'Ten o’clock. They write wishes on paper stars. Lumi wishes for adventures, and Dream for carrot cake!',
        'Eleven o’clock. “Who will look after the world when you’re gone?” asks Dream. “The New Year,” he says. “She’s little and brand new.”',
        'The Old Year’s knitting slows down. “You don’t have to stay awake,” he says. “Midnight still comes.”',
        '{name} snuggles down. Soft fireworks bloom far away. The Old Year whispers, “Thank you,” and floats to the stars. Now it’s his turn to rest.',
        'In the morning, a tiny new star twinkles at the window. “Happy New Year, {name}!” The New Year is here!',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: sixToSevenChallenging,
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: sixToSevenChallenging,
      challenging: [
        'It’s the very last night of the year. {name}, Lumi the fox and Dream the bunny are in their pajamas, with cozy blankets, mugs of warm cocoa and shiny party hats with elastic that snaps under their chins. “This year, we’re staying up until midnight,” says {name} firmly, “to see the New Year arrive!”',
        'Tick, tock. Nine o’clock. Lumi yawns a big, long, squeaky yawn. Dream’s ears flop slowly down over her eyes, and she pushes them back up. {name} blinks very fast and sits up very straight to stay awake. Midnight is still a long, long way away.',
        'Then there’s a soft tap, tap on the window. Floating outside is an old man made of gentle starlight, with a silvery beard and a very, very long scarf that trails off into the night. “I’m the Old Year,” he says kindly. “May I come in? It’s my very last night.”',
        'The Old Year sits down in the armchair and unrolls his long scarf across the floor. It has one glowing stitch for every single day of the year. Each stitch shows a tiny moving memory: the first snow, {name}’s birthday cake, the day at the beach, and a scraped knee that got better.',
        '“Was it a good year?” asks {name}. “Every year has sunny days and rainy days,” says the Old Year, stroking his beard thoughtfully. “But you grew taller. You learned so many new things. You were kind, even on the days when it was hard. That makes it a very good year indeed.”',
        'Tick, tock. Ten o’clock. They write wishes for the New Year on little paper stars and stick them to the window, where they glow faintly. Lumi wishes for more adventures. Dream wishes for carrot cake, lots and lots of it. And {name} makes a special wish too.',
        'Tick, tock. Eleven o’clock. Everyone’s eyes are getting very heavy. “Who will look after the world when you go?” asks Dream sleepily. The Old Year smiles. “The New Year. She’s very little, all fresh and new, like a clean page just waiting to be drawn on.”',
        'Then {name} notices the Old Year’s knitting needles, adding the very last stitch. They’re slowing down, click… click… click. He’s getting sleepy too. “You don’t have to stay awake for it,” he says softly. “Midnight comes whether you’re awake or asleep. The New Year will still be there.”',
        'So {name} snuggles down under the blanket, warm and heavy. Far, far away, soft fireworks bloom like flowers in the sky, without a sound. The Old Year tucks his long scarf around everyone. “Thank you for a lovely year,” he whispers, and floats up to rest among the stars.',
        'In the morning, there’s a tiny new star twinkling at the window, and a brand-new calendar hangs on the wall, every page still empty and full of possibilities. On {name}’s pillow is one glowing stitch from the Old Year’s scarf. “Happy New Year, {name},” whispers the little star.',
      ],
    },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'How should {name} try to stay awake: tell a story, or play a quiet game of I spy?',
      options: [
        {
          icon: '📖',
          label: 'Tell a story',
          line: '{name} tells a story about a sleepy dragon. Halfway through, the dragon yawns, and so does everyone.',
        },
        {
          icon: '👀',
          label: 'Play I spy',
          line: '“I spy something beginning with C,” says {name}. “Cocoa!” whispers Dream. “Clock!” whispers Lumi.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} wish for on a paper star: a brand-new friend, or a big adventure?',
      options: [
        {
          icon: '🤝',
          label: 'A new friend',
          line: '{name} writes, “A brand-new friend,” and the paper star gives a happy little twinkle.',
        },
        {
          icon: '🗺️',
          label: 'A big adventure',
          line: '{name} writes, “A big adventure,” and Lumi says, “Me too! We can go together.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
