import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Ride the comet, {name}!',
  'The big Sun!',
  'Little Mercury!',
  'Hot Venus!',
  'Hello, Earth!',
  'Red Mars! A volcano! A rover!',
  'Big Jupiter!',
  'Saturn’s rings!',
  'Blue and windy!',
  'Carrot planet?',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Luna the star pup comes to {name}’s window. She is riding a comet, a fast ball of ice! “Let’s go and meet the planets!”',
  'First they see the Sun. The Sun is a star. It is very, very big and very hot.',
  'This is Mercury. It is the smallest planet. It is the one closest to the Sun.',
  'This is Venus. It is the hottest planet. Its thick clouds keep the heat in, like a blanket.',
  'This one is blue and white. It is Earth! Earth is our home. Hello, Earth!',
  'This is Mars. It is red, because its dust is red. It has a giant volcano. A little robot drives around to look at it.',
  'This is Jupiter. It is the biggest planet. The big red spot on it is a giant storm!',
  'This is Saturn. It has pretty rings all around it. The rings are made of bits of ice and rock.',
  'This is Uranus. It rolls on its side, like a ball. And this is Neptune. It is far away and very windy.',
  'That’s all eight planets! Now they are home again. Dream loves carrots. “Is there a carrot planet?” she asks.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'One night, Luna the star pup lands at the window on a sparkly comet. “Want to meet the planets?” {name}, Lumi the fox and Dream the bunny climb on!',
  'First, the Sun. It’s a star, a giant ball of hot, glowing gas. It’s so big that about a million Earths could fit inside!',
  'Next is Mercury, the smallest planet and the closest to the Sun. It zooms around the Sun so fast that its year is only 88 days long!',
  'Then Venus, the hottest planet. Its thick clouds trap the heat like a giant blanket. And it spins the other way from Earth!',
  'There’s Earth, our home, with blue oceans and white clouds. It’s the only planet we know of with living things. Hello, Earth!',
  'Mars is red because its dust is rusty, like an old bike. It has the tallest volcano in the solar system! A little robot rover explores it!',
  'Jupiter is the biggest planet of all. Its Great Red Spot is a giant storm, bigger than the whole Earth!',
  'Saturn has beautiful rings, made of lots of pieces of ice and rock. Some are as small as sand, some as big as houses!',
  'Uranus spins on its side, rolling like a ball. Neptune, far away, is blue and super windy. That’s eight planets!',
  'Back home, Dream asks, “Is there a carrot planet?” Luna laughs. “Not yet! Maybe you’ll discover one someday.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'One night, Luna the star pup lands at {name}’s window riding a sparkly comet with a long, glittering tail. “Want to meet the planets?” she yips. {name}, Lumi the fox and Dream the bunny climb on and hold tight. WHOOSH!',
  'First, they visit the Sun, wearing their darkest sunglasses. The Sun is a star, a giant ball of hot, glowing gas. It’s so enormous that about a million Earths could fit inside it!',
  'Next is Mercury, the smallest planet and the closest one to the Sun. It zooms around the Sun so fast that a year there is only 88 days long. “You’d have a birthday every three months!” says Lumi.',
  'Then comes Venus, the hottest planet of all, even hotter than Mercury. Its thick, swirly clouds trap the heat like a giant blanket. And it spins backwards, so the Sun rises in the west!',
  'And there’s Earth, our home, with blue oceans, green forests and white clouds. It’s the only planet we know of where things live: plants, animals and people. Everyone waves. Hello, Earth!',
  'Mars is red because its dust is rusty, just like an old bike left in the rain. It has the tallest volcano in the whole solar system, more than twice as tall as Mount Everest! Robot rovers drive around exploring.',
  'Jupiter is the biggest planet of all, with stripes of colorful clouds. Its Great Red Spot is a giant spinning storm that is bigger than the whole Earth. It has lots and lots of moons, too!',
  'Saturn has the most beautiful rings, made of billions of pieces of ice and rock. Some are as small as grains of sand, and some are as big as houses. Saturn is so light it could float in a giant bathtub!',
  'Uranus spins on its side, rolling around the Sun like a ball. And far, far away is Neptune, deep blue and the windiest planet of all. “That’s eight planets!” says {name}.',
  'Back home in bed, Dream asks, “Is there a carrot planet?” Luna laughs a twinkly laugh. “Not that we know of. Maybe you’ll discover one someday!” And she zooms back to the stars.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'One night, Luna the star pup lands at {name}’s window riding a sparkly comet with a long, glittering tail. “Want to meet the planets?” she yips, wagging. {name}, Lumi the fox and Dream the bunny climb aboard and hold on tight. WHOOSH! Off they go!',
  'First, they visit the Sun, wearing their very darkest sunglasses. The Sun is actually a star, a gigantic ball of hot, glowing gas. It’s so enormous that about a million Earths could fit inside it!',
  'Next is Mercury, the smallest planet and the closest one to the Sun. It zooms around the Sun so quickly that a whole year there is only 88 days long. “You’d have a birthday every three months!” says Lumi, delighted.',
  'Then comes Venus, the hottest planet of all, even hotter than Mercury. Its thick, swirly clouds trap the heat like a giant blanket. And Venus spins backwards compared to Earth, so the Sun there rises in the west!',
  'And there’s Earth, our home, with blue oceans, green forests and swirling white clouds. It’s the only planet we know of where things live: plants, animals and people. Everyone waves out of the comet. Hello, Earth!',
  'Mars is red because its dust is rusty, just like an old bike left out in the rain. It has the tallest volcano in the whole solar system, more than twice as tall as Mount Everest! Robot rovers drive around down there, exploring.',
  'Jupiter is the biggest planet of all, with stripes of orange and cream clouds. Its Great Red Spot is a giant spinning storm that is bigger than the whole Earth, and it has been swirling for hundreds of years!',
  'Saturn has the most beautiful rings, made of billions of pieces of ice and rock. Some pieces are as small as grains of sand, and some are as big as houses. Saturn is so light that it could float in a giant bathtub!',
  'Uranus spins on its side, rolling around the Sun like a ball. And far, far away is Neptune, deep blue and the windiest planet of all, with winds faster than any on Earth. “That’s all eight planets!” says {name}.',
  'Back home in bed, Dream asks sleepily, “Is there a carrot planet?” Luna laughs a twinkly laugh. “Not that anyone knows of. Maybe you’ll discover one someday!” And she zooms back up to the stars.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'One night, Luna the star pup lands at {name}’s window riding a sparkly comet with a long, glittering tail of ice and dust. “Want to meet the planets?” she yips, wagging happily. {name}, Lumi the fox and Dream the bunny climb aboard and hold on tight. WHOOSH! Off they go into space!',
  'First, they visit the Sun, wearing their very darkest sunglasses. The Sun is actually a star, a gigantic ball of hot, glowing gas, and it gives our whole solar system light and warmth. It’s so enormous that about a million Earths could fit inside it!',
  'Next is Mercury, the smallest planet and the closest one to the Sun. It zooms around the Sun so quickly that a whole year there is only 88 days long. “You’d have a birthday every three months!” says Lumi, delighted. “Think of all the cake!”',
  'Then comes Venus, the hottest planet of all, even hotter than Mercury, which is closer to the Sun. Its thick, swirly clouds trap the heat like a giant blanket. And Venus spins backwards compared to Earth, so the Sun there rises in the west and sets in the east!',
  'And there’s Earth, our home, with blue oceans, green forests and swirling white clouds. It’s the only planet we know of where things live: plants, animals and people, all together. Everyone leans out of the comet and waves. Hello, Earth!',
  'Mars is red because its dust is full of rust, just like an old bike left out in the rain. It has the tallest volcano in the whole solar system, called Olympus Mons, more than twice as tall as Mount Everest! Robot rovers trundle around down there, exploring.',
  'Jupiter is the biggest planet of all, with stripes of orange, brown and cream clouds. Its Great Red Spot is a giant spinning storm that is bigger than the whole Earth, and it has been swirling for hundreds of years. Jupiter has lots and lots of moons, too.',
  'Saturn has the most beautiful rings in the solar system, made of billions of pieces of ice and rock. Some pieces are as small as grains of sand, and some are as big as houses. Saturn is so light for its size that it could float in a giant bathtub, if you could ever find one big enough!',
  'Uranus spins on its side, rolling around the Sun like a ball. And far, far away is Neptune, deep blue and the windiest planet of all, with winds faster than any storm on Earth. “That’s all eight planets!” says {name}, counting on both hands.',
  'Back home in bed, Dream asks sleepily, “Is there a carrot planet?” Luna laughs a twinkly laugh. “Not that anyone knows of. Scientists are still finding new things out there. Maybe you’ll discover one someday!” And she zooms back up to the stars.',
];

export default {
  id: 'hello-planets',
  title: 'Hello, Planets!',
  mood: 'daytime',
  genre: 'learn',
  blurb:
    'Luna the star pup lands at the window on a sparkly comet and takes {name}, Lumi and Dream on a tour of the Sun and all eight planets, from tiny Mercury to windy blue Neptune.',
  lesson:
    'True facts: the Sun is a star, Jupiter is the biggest planet, Venus is the hottest, Mars is red from rusty dust, and there are eight planets.',
  artStyle:
    'Vivid, wondrous space picture-book art in glowing gouache and airbrushed watercolor with dramatic scale: a sparkly comet with a glittering tail and a happy star pup riding it, the blazing Sun with tiny friends in sunglasses, small gray Mercury, swirly cloudy Venus, blue-and-green Earth with white clouds, red rusty Mars with a towering volcano and a little rover, giant striped Jupiter with its Great Red Spot, Saturn with shining rings of ice and rock, sideways-rolling Uranus, deep blue windy Neptune. Deep space indigo, starry white and each planet’s true colors. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Exciting, accurate and clear.',
  scenes: [
    'A bedroom window at night; Luna the star pup on a sparkly comet; the child, Lumi the orange fox and Dream the white bunny climbing aboard.',
    'The huge blazing Sun; the friends in dark sunglasses.',
    'Small gray cratered Mercury racing around the Sun.',
    'Swirly cloud-covered Venus glowing with heat.',
    'Blue-and-green Earth with white clouds; everyone waving.',
    'Red rusty Mars with a giant volcano and a small robot rover.',
    'Giant striped Jupiter with its Great Red Spot storm and many moons.',
    'Saturn with sparkling rings of ice and rock pieces, big and small.',
    'Uranus rolling on its side; deep blue windy Neptune far away.',
    'Back in bed; Dream asking a sleepy question; Luna zooming back to the stars.',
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
      ask: 'What should {name} do as the comet zooms past Mercury: count the bumps on Mercury, or wave at the Sun?',
      options: [
        {
          icon: '🔭',
          label: 'Count the bumps',
          line: '{name} counts bumps: one, two, three… too many to count! On to the next planet!',
        },
        {
          icon: '☀️',
          label: 'Wave at the Sun',
          line: '{name} waves goodbye to the Sun. On to the next planet!',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} do as the comet leaves Mars: wave to the robot rover, or spot the giant volcano?',
      options: [
        {
          icon: '🤖',
          label: 'Wave to the rover',
          line: '{name} looks back and waves to a little robot rover far below. It keeps busily exploring.',
        },
        {
          icon: '🌋',
          label: 'Spot the volcano',
          line: '{name} looks back and spots the giant volcano poking up above the dusty red plains.',
        },
      ],
    },
  ],
} satisfies StarterStory;
