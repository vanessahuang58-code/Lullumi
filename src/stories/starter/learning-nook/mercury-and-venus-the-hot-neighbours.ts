import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about Mercury and Venus, guided by Nova the cat, who
// likes her own space and asks first: the two planets closest to the Sun,
// both with no moons; Mercury is the smallest and fastest, with a year of 88
// days and no air, so it is scorching by day and freezing by night; Venus is
// almost Earth's size, the hottest planet under thick clouds, spins
// backwards so slowly its day is longer than its year, and shines as the
// bright "evening star."
//
// Facts checked against: NASA Science, "Mercury: Facts" and "Venus: Facts"
// (science.nasa.gov/mercury, science.nasa.gov/venus); NASA Space Place,
// "All About Mercury" and "All About Venus."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Nova. Space, please!',
  'Two near the Sun!',
  'Little Mercury!',
  'Zoom! So fast!',
  'Hot! Then cold! Brrr!',
  'Venus! Like Earth!',
  'Hot, hot, hot!',
  'Backwards! Slow spin!',
  'A bright star? No, Venus!',
  'Good night, Venus. Bye, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Nova the cat. I like my own space. So do some planets!',
  'Mercury and Venus are the two planets closest to the Sun. They have no moons.',
  'Mercury is the smallest planet. It’s just a little bigger than our Moon.',
  'Mercury is the fastest planet. It zooms around the Sun in just three months!',
  'Mercury is boiling hot in the day and freezing cold at night. Brrr!',
  'Venus is almost the same size as Earth. People call it Earth’s twin.',
  'But Venus is the hottest planet of all, under thick, cloudy skies.',
  'Venus spins backwards, and very, very slowly. The Sun rises in the west!',
  'After sunset, Venus shines so bright that people call it the evening star.',
  'Hot neighbours are lovely, {name}, from far away. Good night, Venus!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Nova the cat. I like my own space, and I like to be asked before a cuddle. Today, let’s visit two planets that like their space too: Mercury and Venus.',
  'Eight planets travel around the Sun. Mercury and Venus are the two closest to it. Neither of them has a single moon. Just space.',
  'Mercury is the smallest planet, only a little bigger than our Moon. It’s grey and covered in craters, a bit like the Moon too.',
  'Mercury is the fastest planet. It zooms all the way around the Sun in just 88 days. If you lived there, you’d have a birthday about every three months!',
  'Mercury has almost no air to keep it warm, like having no blanket. So in the day, it’s hot enough to melt metal, and at night, it’s colder than any freezer.',
  'Venus is almost exactly the same size as Earth, so people call it Earth’s twin. But it is a very different kind of twin.',
  'Venus is the hottest planet of all, even hotter than Mercury! Its thick clouds trap the heat like a giant, stuffy blanket.',
  'Venus spins backwards, and very, very slowly. On Venus, the Sun rises in the west, and one day lasts longer than a whole Venus year!',
  'After sunset, look for the brightest dot in the sky. That’s often Venus! It shines so brightly that people call it the evening star.',
  'Hot, faraway neighbours are best enjoyed from a distance, {name}. Just like me, some days. Good night, Venus. Thank you for the twinkle.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Nova the cat. I like my own space, a quiet corner and a soft cushion, and I like to be asked before a cuddle. Today, let’s visit two planets that like their space too: Mercury and Venus. We’ll keep a polite distance.',
  'Eight planets travel around the Sun, each on its own path. Mercury and Venus are the two closest to it, so they get the most sunshine. Neither of them has a single moon. Just lots and lots of space.',
  'Mercury is the smallest planet in our solar system, only a little bigger than our Moon. It’s grey, rocky and covered in craters from old space-rock bumps, a bit like the Moon too.',
  'Mercury is the fastest planet. It zooms all the way around the Sun in just 88 Earth days. If you lived on Mercury, you’d have a birthday about every three months. That’s a lot of cake!',
  'Mercury has almost no air to hold in the heat, like having no blanket at all. So in the day, it’s about 800 degrees, hot enough to melt some metals, and at night, it drops far colder than any freezer.',
  'Venus is almost exactly the same size as Earth, and it’s our closest planet neighbour, so people call it Earth’s twin. But it is a very different kind of twin, as we’re about to find out.',
  'Venus is the hottest planet of all, even hotter than Mercury, which is closer to the Sun! Venus has thick, yellowish clouds and heavy air that trap the heat like a giant, stuffy blanket. It’s about 900 degrees there.',
  'Venus spins backwards compared to most planets, and very, very slowly. So on Venus, the Sun rises in the west and sets in the east, and one day lasts longer than a whole Venus year!',
  'After sunset or before sunrise, look for the brightest dot in the sky. That’s often Venus! It shines so brightly, because its clouds bounce back sunlight, that people call it the evening star or the morning star. It isn’t a star at all.',
  'Hot, faraway neighbours are best enjoyed from a polite distance, {name}. Just like me, some days. Good night, Venus. Thank you for the twinkle. Now, may I sit next to you? Thank you for asking me back.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Nova the cat. I like my own space, a quiet corner and a soft cushion, and I like to be asked before a cuddle. Today, let’s visit two planets that like their space too: Mercury and Venus. We’ll keep a polite distance, because, I warn you, they are very, very hot.',
  'Eight planets travel around the Sun, each on its own path, called an orbit. Mercury and Venus are the two closest to it, so they get the most sunshine. They are the only two planets with no moons at all. Just lots and lots of space.',
  'Mercury is the smallest planet in our solar system, only a little bigger than our Moon. It’s grey, rocky and covered in craters from old space-rock bumps, a bit like the Moon too. It also has a big iron middle, like a cherry with a huge stone.',
  'Mercury is the fastest planet, named after a speedy messenger in old Roman stories. It zooms all the way around the Sun in just 88 Earth days. If you lived on Mercury, you’d have a birthday about every three months. That’s a lot of cake!',
  'Mercury has almost no air to hold in the heat, like having no blanket at all. So in the day, it’s about 800 degrees Fahrenheit, hot enough to melt some metals, and at night, it drops to almost 300 degrees below zero, far colder than any freezer.',
  'Venus is almost exactly the same size as Earth, and it comes closer to us than any other planet, so people call it Earth’s twin. But it is a very different kind of twin. You could not visit for a picnic, as we’re about to find out.',
  'Venus is the hottest planet of all, even hotter than Mercury, which is closer to the Sun! Venus has thick, yellowish clouds and very heavy air that trap the heat like a giant, stuffy blanket. It’s about 900 degrees there, day and night.',
  'Venus spins backwards compared to most planets, and very, very slowly. So on Venus, the Sun rises in the west and sets in the east. Venus takes so long to turn around once that one Venus day lasts longer than a whole Venus year!',
  'After sunset or before sunrise, look for the brightest dot in the sky, brighter than any star. That’s often Venus! It shines so brightly, because its clouds bounce back lots of sunlight, that people call it the evening star or the morning star. It isn’t a star at all.',
  'Hot, faraway neighbours are best enjoyed from a polite distance, {name}. Just like me, some days. And that’s okay. Good night, Venus. Thank you for the twinkle. Now, may I sit next to you, {name}? Thank you for asking me back.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Nova the cat. I like my own space, a quiet corner and a soft cushion, and I like to be asked before a cuddle, thank you very much. Today, let’s visit two planets that like their space too: Mercury and Venus. We’ll keep a polite distance, because, I warn you, they are very, very hot, and I do not like hot paws.',
  'Eight planets travel around the Sun, each on its own path, called an orbit. Mercury and Venus are the two closest to it, so they get the most sunshine, and they’re called the inner planets along with Earth and Mars. They are the only two planets with no moons at all. Just lots and lots of space.',
  'Mercury is the smallest planet in our solar system, only a little bigger than our Moon. It’s grey, rocky and covered in craters from old space-rock bumps, a bit like the Moon too. Inside, it has an enormous iron middle that takes up most of the planet, like a cherry with a huge stone.',
  'Mercury is the fastest planet, named after a speedy messenger in old Roman stories. It zooms all the way around the Sun in just 88 Earth days, at about 106,000 miles an hour. If you lived on Mercury, you’d have a birthday about every three months. That’s a lot of cake, and a lot of candles.',
  'Mercury has almost no air to hold in the heat, like having no blanket at all. So in the day, it’s about 800 degrees Fahrenheit, hot enough to melt lead, and at night, it drops to almost 300 degrees below zero, far colder than any freezer on Earth. Even so, scientists think there may be ice hiding in shady craters near its poles!',
  'Venus is almost exactly the same size as Earth, and it comes closer to us than any other planet, so people call it Earth’s twin, or sister planet. But it is a very different kind of twin. You could not visit for a picnic, as we’re about to find out. Spacecraft that landed there lasted only a couple of hours.',
  'Venus is the hottest planet of all, even hotter than Mercury, which is closer to the Sun! Venus has thick, yellowish clouds and air about ninety times heavier than ours, which trap the heat like a giant, stuffy blanket. It’s about 900 degrees there, day and night, at the poles and the middle.',
  'Venus spins backwards compared to most planets, and very, very slowly. So on Venus, the Sun rises in the west and sets in the east. Venus takes 243 Earth days to turn around once, but only 225 to go around the Sun, so one Venus day lasts longer than a whole Venus year! Imagine waiting that long for breakfast.',
  'After sunset or before sunrise, look for the brightest dot in the sky, brighter than any star. That’s often Venus! It shines so brightly, because its clouds bounce back most of the sunlight that hits them, that people long ago called it the evening star or the morning star. It isn’t a star at all, of course. It’s our cloudy, sizzling neighbour.',
  'Hot, faraway neighbours are best enjoyed from a polite distance, {name}. Just like me, some days. And that’s okay. Everyone needs a little space sometimes, even planets. Good night, Venus. Thank you for the twinkle. Now, may I sit next to you, {name}? Thank you for asking me back. That’s my favourite kind of closeness.',
];

export default {
  id: 'mercury-and-venus-the-hot-neighbours',
  title: 'Mercury and Venus: The Hot Neighbours',
  mood: 'daytime',
  genre: 'learnSpace',
  blurb:
    'Nova the cat likes her space, and so do Mercury and Venus, the two planets closest to the Sun. {name} finds out that Mercury is tiny and speedy with birthdays every three months, and Venus is Earth’s sizzling twin, where the Sun rises in the west, and that shines as the evening star.',
  lesson:
    'True facts: Mercury and Venus are the two planets closest to the Sun and have no moons; Mercury is the smallest, fastest planet (88-day year), with almost no air, so it is about 800°F by day and far below freezing at night; Venus is nearly Earth’s size, the hottest planet (about 900°F) under thick clouds, spins backwards so the Sun rises in the west, has a day longer than its year, and shines as the evening or morning star.',
  artStyle:
    'Warm, gentle science picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending in the evening), with a warm planet palette: Mercury grey, Venus butter-yellow, sunny orange, soft lavender and deep space blue, with a little orbit-ring border. Nova is a soft blue-grey cat with a pale belly and calm green eyes who sits a little apart on her own cushion and waits to be asked. The pages show the Sun with Mercury and Venus on their orbits, small grey cratered Mercury next to our Moon, Mercury zooming around the Sun with a birthday cake, Mercury half fiery day and half icy night, Venus and Earth side by side like twins, Venus wrapped in thick yellow clouds like a stuffy blanket, the Sun rising in the west on Venus, and Venus shining bright over a sunset. Peaceful.',
  scenes: [
    'Nova the cat on her own cushion with a little space around her; the child sitting nearby, politely waiting.',
    'The Sun with Mercury and Venus on their orbit paths closest to it, no moons around them.',
    'Small, grey, cratered Mercury next to our Moon, almost the same size; the child comparing them.',
    'Mercury zooming around the Sun with speed lines, a little birthday cake riding along.',
    'Mercury split in two: a fiery hot day side and an icy cold night side; Nova in sunglasses on one side and a scarf on the other.',
    'Venus and Earth side by side, almost the same size, like twins; Nova looking from one to the other.',
    'Venus wrapped in thick swirly yellow clouds like a stuffy blanket, heat waves shimmering.',
    'The Sun rising on the wrong side over Venus, a little arrow showing its slow backwards spin; the child puzzled and smiling.',
    'A sunset sky with Venus shining as the brightest dot; the child and Nova pointing at it.',
    'The child and Nova sitting close together on a cushion under the evening star, Nova purring.',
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
      ask: 'Mercury is boiling by day and freezing by night! What should {name} pack: a sunhat, or a woolly hat?',
      options: [
        {
          icon: '👒',
          label: 'A sunhat',
          line: '{name} packs a sunhat. “Very sensible,” says Nova. “Now, to Venus.”',
        },
        {
          icon: '🧶',
          label: 'A woolly hat',
          line: '{name} packs a woolly hat. “Very sensible,” says Nova. “Now, to Venus.”',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'On Venus, the Sun rises in the west! What should {name} say to it: “Good morning,” or “Good night”?',
      options: [
        {
          icon: '🌅',
          label: '“Good morning!”',
          line: '“Good morning, backwards Sun!” says {name}. Nova’s whiskers twitch. That’s a cat laugh.',
        },
        {
          icon: '🌙',
          label: '“Good night!”',
          line: '“Good night, Sun!” says {name}. “It’s a very long day here,” yawns Nova.',
        },
      ],
    },
  ],
  voice: 'deadpan',
  touches: ['talks-to-reader', 'ask-why', 'feelings-strategy'],
} satisfies StarterStory;
