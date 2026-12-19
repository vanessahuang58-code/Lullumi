import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about the Sun, guided by Sparky the dragon, who tells
// tall tales and gets star hiccups when he is excited: the Sun is our closest
// star, huge, very hot and far away; its light takes about eight minutes to
// reach us; Earth spins for day and night and goes around it once a year;
// plants turn sunlight into food; sun storms make the northern lights. Safety
// note: never look straight at the Sun.
//
// Facts checked against: NASA Science, "Sun: Facts" and "Sun by the Numbers"
// (science.nasa.gov/sun); NASA Space Place, "All About the Sun" and "What is
// an aurora?"; Britannica, "Sun."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'PLOMP! Hi, {name}! I’m Sparky!',
  'The Sun is a star!',
  'So, so big!',
  'So, so hot!',
  'Don’t look! Too bright!',
  'Far, far away!',
  'Round and round!',
  'Plants love sun!',
  'Pretty sky lights!',
  'Night-night, Sun! Bye, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'PLOMP! It’s me, Sparky the dragon! Hi, {name}! I’m SO hot, I bet I’m hotter than the Sun!',
  'The Sun is a star, the closest star to us. That’s why it looks so big and bright.',
  'The Sun is huge! A million Earths could fit inside it!',
  'The Sun is much, much hotter than my little flame. Okay, it wins.',
  'Never look straight at the Sun. It’s too bright for eyes, even dragon eyes!',
  'The Sun is very far away. Its light takes eight minutes to get to us!',
  'Earth goes all the way around the Sun once a year. That’s one birthday!',
  'Plants drink up sunlight to grow, and then we eat the plants. Yum!',
  'Sometimes the Sun sends out a puff that makes colourful lights dance in the sky!',
  'The Sun is setting. Hic! Star hiccups! Goodnight, Sun. See you tomorrow, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'PLOMP! In a puff of rainbow smoke, it’s me, Sparky the dragon! Hi, {name}! Did I tell you I’m the hottest thing in the whole sky? Hotter than the Sun! Hmm. Let’s go and check.',
  'The Sun is a star! It’s the closest star to Earth. Other stars look tiny because they are much, much farther away.',
  'The Sun is enormous. About a million Earths could fit inside it, like peas in a giant ball!',
  'The Sun is a giant ball of super-hot gas. Its outside is about 10,000 degrees, and its middle is even hotter. My flame is more like a birthday candle.',
  'Never, ever look straight at the Sun, even with sunglasses. It can hurt your eyes. I learned that the squinty way.',
  'The Sun is about 93 million miles away. Even going as fast as light, its sunshine takes about eight minutes to reach us!',
  'Earth spins around once a day, so we get daytime and nighttime. And it travels all the way around the Sun once a year!',
  'Plants catch sunlight in their leaves and use it to make their food. Then animals and people eat the plants. So almost all food starts with sunshine!',
  'While the plants grow, the Sun sometimes puffs out a stormy wind. When it reaches Earth, it makes green and pink lights dance in the sky near the poles!',
  'The Sun really is hotter than me. A LOT hotter. Hic! Star hiccups. But I can still keep you cozy, {name}. Goodnight, Sun. See you in the morning!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'PLOMP! In a puff of rainbow smoke and glitter, it’s me, Sparky the dragon! Hi, {name}! Did I ever tell you I’m the hottest thing in the whole sky? Hotter than a volcano! Hotter than the Sun! Hmm. Maybe we should go and check.',
  'Here’s a surprise: the Sun is a star! It’s the closest star to Earth. All the other stars you see at night are suns too, but they look tiny because they are much, much farther away.',
  'The Sun is enormous. About a million Earths could fit inside it, like peas in a giant beach ball! It holds almost all the stuff in our whole solar system.',
  'The Sun is a giant ball of glowing, super-hot gas. Its outside is about 10,000 degrees Fahrenheit, and its middle is millions of degrees. My flame is more like a birthday candle. A small one.',
  'Never, ever look straight at the Sun, not even with sunglasses. It is so bright it can hurt your eyes. Scientists use special filters to study it. I learned that the squinty way.',
  'The Sun is about 93 million miles away. Light is the fastest thing there is, and even sunshine takes about eight minutes to zoom from the Sun to your nose!',
  'Earth spins around once a day, so one side faces the Sun for daytime while the other side has night. And Earth travels all the way around the Sun once a year. Every birthday, you’ve gone around the Sun once more!',
  'Plants catch sunlight in their green leaves and use it to make their own food. Then animals and people eat the plants. So almost every snack you’ve ever eaten started with sunshine!',
  'While the plants are growing, the Sun sometimes puffs out a stormy wind of tiny bits. When it reaches Earth, it makes green, pink and purple lights dance in the sky near the North and South Poles. They’re called auroras!',
  'Okay, okay. The Sun really is hotter than me. A LOT hotter. Hic! Star hiccups, sorry. But I can still keep you cozy, {name}. And the Sun will keep shining for billions of years. Goodnight, Sun. See you in the morning!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'PLOMP! In a puff of rainbow smoke and glitter, it’s me, Sparky the dragon! Hi, {name}! Did I ever tell you I’m the hottest thing in the whole sky? Hotter than a volcano! Hotter than a pizza oven! Hotter than the Sun! Hmm. You’re giving me a look. Maybe we should go and check.',
  'Here’s a surprise: the Sun is a star! It’s the closest star to Earth. All the other stars you see at night are suns too, some even bigger than ours, but they look like tiny twinkles because they are much, much farther away.',
  'The Sun is enormous. About a million Earths could fit inside it, like peas in a giant beach ball! It holds more than 99 out of every 100 bits of stuff in our whole solar system. Its gravity keeps all the planets circling around it.',
  'The Sun is a giant ball of glowing, super-hot gas. Deep in its middle, tiny bits squeeze together so hard that they make light and heat. Its outside is about 10,000 degrees Fahrenheit, and its middle is millions of degrees. My flame is more like a birthday candle.',
  'Never, ever look straight at the Sun, not even with sunglasses. It is so bright it can hurt your eyes. Scientists study it with special telescopes and filters. Even a dragon has to squint. I learned that the hard way.',
  'The Sun is about 93 million miles away. Light is the fastest thing there is, and even sunshine takes about eight minutes to zoom from the Sun to your nose! So when you see the Sun, you’re seeing it as it was eight minutes ago.',
  'Earth spins around once a day, so one side faces the Sun for daytime while the other side has night. Earth also travels all the way around the Sun once a year, in a big loop. So every birthday, you’ve ridden around the Sun one more time!',
  'Plants catch sunlight in their green leaves and use it to make their own food from air and water. Then animals and people eat the plants. So almost every snack you’ve ever eaten, even cheese, started with sunshine!',
  'While the plants are growing, the Sun sometimes puffs out a stormy wind of tiny bits, called a solar storm. When it reaches Earth, it makes green, pink and purple lights ripple and dance in the sky near the North and South Poles. They’re called auroras!',
  'Okay, okay. The Sun really is hotter than me. A LOT hotter. Hic! Star hiccups, sorry, they happen when I’m excited. But I can still keep you cozy, {name}. And the Sun will keep shining for billions and billions of years. Goodnight, Sun. See you in the morning!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'PLOMP! In a puff of rainbow smoke and glitter, it’s me, Sparky the dragon! Hi, {name}! Did I ever tell you I’m the hottest thing in the whole sky? Hotter than a volcano! Hotter than a pizza oven! Hotter than the Sun! Did I tell you about the goat? Never mind. You’re giving me a look. Maybe we should go and check.',
  'Here’s a surprise: the Sun is a star! It’s the closest star to Earth, and the only one close enough to warm us. All the other stars you see at night are suns too, some even bigger than ours, but they look like tiny twinkles because they are millions of times farther away.',
  'The Sun is enormous. About a million Earths could fit inside it, like peas in a giant beach ball! It holds more than 99 out of every 100 bits of stuff in our whole solar system, and its gravity is so strong that it keeps all the planets, from little Mercury to faraway Neptune, circling around it.',
  'The Sun is a giant ball of glowing, super-hot gas, mostly hydrogen and helium. Deep in its middle, tiny bits squeeze together so hard that they join up and give off light and heat. Its outside is about 10,000 degrees Fahrenheit, and its middle is about 27 million degrees. My flame is more like a birthday candle. A small, slightly embarrassed one.',
  'Never, ever look straight at the Sun, not even with sunglasses. It is so bright it can hurt your eyes. Scientists study it with special telescopes, filters and spacecraft, and even then they never look straight at it. Even a dragon has to squint. I learned that the hard way.',
  'The Sun is about 93 million miles away. Light is the fastest thing there is, about 186,000 miles every second, and even sunshine takes about eight minutes to zoom from the Sun to your nose! So when you see the Sun, you’re actually seeing it as it was eight minutes ago. Spooky and cool.',
  'Earth spins around once a day, so one side faces the Sun for daytime while the other side has night. Earth also travels all the way around the Sun once a year, in a big loop about 584 million miles long. So every birthday, you’ve ridden around the Sun one more time, without even holding on!',
  'Plants catch sunlight in their green leaves and use it to make their own food from air and water. Then animals and people eat the plants, or eat animals that ate plants. So almost every snack you’ve ever eaten, even cheese and pancakes, started with sunshine!',
  'While the plants are growing, the Sun sometimes puffs out a stormy wind of tiny charged bits, called a solar storm. When it reaches Earth, our planet’s invisible magnetic shield steers it toward the poles, where it makes green, pink and purple lights ripple and dance across the sky. They’re called auroras!',
  'Okay, okay. The Sun really is hotter than me. A LOT hotter. Hic! Star hiccups, sorry, they happen when I’m excited, and the Sun is very exciting. But I can still keep you cozy, {name}. And the Sun is only about halfway through its life, so it will keep shining for billions and billions of years. Goodnight, Sun. See you in the morning!',
];

export default {
  id: 'the-sun-our-very-own-star',
  title: 'The Sun: Our Very Own Star',
  mood: 'daytime',
  genre: 'learnSpace',
  blurb:
    'Sparky the dragon is sure he’s hotter than the Sun, so he takes {name} to find out: the Sun is a star, a million Earths could fit inside, its light takes eight minutes to reach us, plants turn sunshine into food, and sun storms paint the sky with dancing lights.',
  lesson:
    'True facts: the Sun is our closest star, a ball of hot gas about 93 million miles away; about a million Earths could fit inside; its surface is about 10,000°F; sunlight takes about 8 minutes to reach Earth; Earth spins for day and night and orbits the Sun once a year; plants use sunlight to make food; solar storms cause auroras. Never look straight at the Sun.',
  artStyle:
    'Bright, gentle science picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending at sunset), with a sunny palette: golden yellow, warm orange, sky blue and leafy green, with a little sunbeam border. Sparky is a round green dragon with iridescent wings, a crooked grin and a backpack; he lands PLOMP in rainbow smoke and glitter, and tiny gold stars pop out when he hiccups. The pages show the Sun as a glowing friendly ball with swirling gold, a million little Earths fitting inside it, Sparky’s tiny flame next to the huge Sun, sunglasses and a sun-safety hat, a beam of light racing from the Sun to Earth, Earth spinning and looping around the Sun, green leaves catching sunbeams, and green and pink auroras dancing over snowy hills. Peaceful.',
  scenes: [
    'Sparky the dragon landing PLOMP in rainbow smoke and glitter, puffing a tiny flame proudly; the child laughing, one hand shading the eyes.',
    'The Sun glowing big and gold in space, with tiny twinkling faraway stars all around it.',
    'A giant glowing Sun with hundreds of tiny Earths fitting inside it like peas in a ball.',
    'Sparky’s tiny flame next to the enormous, swirling, glowing Sun; Sparky looking a little embarrassed.',
    'The child in a sunhat looking down at a shadow, not at the Sun; Sparky in big sunglasses, squinting.',
    'A beam of golden light racing all the way from the Sun to Earth, with a little clock showing eight minutes.',
    'Earth spinning, half in daylight and half in night, looping around the Sun on a dotted path; a birthday cake on the loop.',
    'Green leaves catching sunbeams, a garden of vegetables and fruit, the child planting a seed.',
    'Green, pink and purple auroras rippling over snowy hills under the night sky.',
    'Sparky and the child sitting on a hill at sunset, the Sun sinking gold and pink, little stars popping from Sparky’s hiccup.',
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
      ask: 'The Sun is very bright today. How should {name} stay safe: put on a sunhat, or sit in the shade?',
      options: [
        {
          icon: '👒',
          label: 'A sunhat',
          line: '{name} puts on a big floppy sunhat. Sparky tries one too. It catches fire. Oops!',
        },
        {
          icon: '🌳',
          label: 'The shade',
          line: '{name} sits in the cool shade of a tree. Sparky squeezes in too. Ahh.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Sparky has seeds for a sunny garden. What should {name} plant: sunflowers, or strawberries?',
      options: [
        {
          icon: '🌻',
          label: 'Sunflowers',
          line: '{name} plants sunflower seeds. Soon they will turn their faces to the Sun!',
        },
        {
          icon: '🍓',
          label: 'Strawberries',
          line: '{name} plants strawberries. Sunshine will make them sweet and red!',
        },
      ],
    },
  ],
  voice: 'curious-why',
  touches: ['talks-to-reader', 'ask-why', 'oops-to-wow'],
} satisfies StarterStory;
