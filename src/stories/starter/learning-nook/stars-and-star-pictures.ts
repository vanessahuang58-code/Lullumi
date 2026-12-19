import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about stars, guided by Luna the star pup, who counts
// everyone and finds waiting hard: stars are faraway suns; they twinkle
// because our air wobbles; their colours show how hot they are; people join
// them into star pictures (88 official constellations, like the Great Bear
// and Orion), and different peoples see different pictures, like the Emu in
// the Sky and Matariki; the North Star stays put; shooting stars are bits of
// space dust; and the Milky Way holds hundreds of billions of stars.
//
// Facts checked against: NASA Science, "Stars" and "Milky Way Galaxy"; NASA
// Space Place, "Why do stars twinkle?" and "What is a meteor shower?";
// International Astronomical Union, "The Constellations"; Te Papa Tongarewa,
// "Matariki"; Australian Indigenous Astronomy, "The Emu in the Sky."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Luna. Is it dark yet?',
  'Stars are suns!',
  'Twinkle, twinkle!',
  'Blue stars! Red stars!',
  'Star pictures!',
  'An emu in the sky!',
  'The North Star!',
  'Whoosh! A shooting star!',
  'A river of stars!',
  'Too many to count, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Luna the star pup. I want to count the stars, but waiting for dark is so hard!',
  'Every star is a sun, like ours, but very, very far away.',
  'Stars twinkle because the air around Earth wiggles and wobbles.',
  'Stars come in colours! Blue ones are the hottest, and red ones are cooler.',
  'People join stars like dot-to-dots to make pictures, like a big bear and a hunter.',
  'Some people in Australia see a giant emu in the dark patches of the sky!',
  'The North Star stays in the same place all night. It helps people find their way.',
  'A shooting star isn’t a star. It’s a speck of space dust, burning up. Whoosh!',
  'Our galaxy, the Milky Way, looks like a river of stars across the sky.',
  'One, two, three... there are too many stars to count, {name}! I’ll just enjoy them.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Luna the star pup. Tonight I want to count every single star. But first we have to wait for the sky to get dark, and waiting is SO hard! Is it dark yet? How about now?',
  'Here’s a secret: every star is a sun, like ours! Some are even bigger. They look tiny because they are very, very far away.',
  'Stars seem to twinkle because their light passes through the air around Earth, which wiggles and wobbles. Out in space, they don’t twinkle at all!',
  'Stars come in different colours. Blue-white stars are the hottest, yellow ones like our Sun are in the middle, and red ones are cooler.',
  'People have always joined the stars like dot-to-dots to make pictures, called constellations. There’s a Great Bear, and Orion the hunter with his star belt!',
  'Different people see different pictures. Some Aboriginal Australians see a giant emu made of the dark patches between the stars!',
  'One star, the North Star, stays in nearly the same place all night. For thousands of years, it has helped travellers find their way.',
  'A shooting star isn’t really a star. It’s a tiny speck of space dust burning up as it zooms into our air. Whoosh!',
  'On very dark nights, you can see the Milky Way, a misty river of stars. It’s our galaxy, with hundreds of billions of stars!',
  'One, two, three... a hundred... oh my. There are far too many stars to count, {name}. So I’ll just look and enjoy them. The waiting was worth it!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Luna the star pup. I count everything, so nobody gets left out, and tonight I want to count every single star in the sky. But first we have to wait for it to get dark, and waiting is SO hard! Is it dark yet? How about now? Now?',
  'Here’s a secret: every star you see is a sun, a giant glowing ball of hot gas, just like ours! Some are much bigger than our Sun. They look like tiny dots because they are so far away. The nearest one is so far that its light takes more than four years to reach us.',
  'Stars seem to twinkle because their light has to pass through the air around Earth, which is always moving, wiggling and wobbling. Astronauts out in space see stars shining steadily, without any twinkle at all!',
  'If you look closely, stars come in different colours. Blue-white stars are the hottest of all, yellow stars like our Sun are in the middle, and orange and red stars are cooler. It’s the opposite of taps, where red means hot!',
  'For thousands of years, people have joined the stars like dot-to-dots to make pictures, called constellations. Today scientists use 88 of them, like the Great Bear, whose tail and back make the Big Dipper, and Orion the hunter with three bright stars in his belt.',
  'Different people around the world see different pictures. Some Aboriginal Australians see a giant emu stretched across the sky, made from the dark patches between the stars. And in New Zealand, when the little star cluster Matariki rises, the Māori new year begins!',
  'One star, the North Star, stays in nearly the same place all night, while the others slowly wheel around it. For thousands of years, sailors and travellers have used it to find which way is north.',
  'A shooting star isn’t really a star at all. It’s a tiny speck of space dust, often smaller than a grain of sand, burning up in a streak of light as it zooms into our air. Whoosh! On some nights, there are lots of them, called a meteor shower.',
  'On very dark nights, away from city lights, you can see the Milky Way, a misty river of stars across the sky. It’s our own galaxy, a giant spinning swirl with hundreds of billions of stars, and our Sun is just one of them.',
  'One, two, three... a hundred... a thousand... oh my. There are far too many stars to count, {name}, even for me. There may be more stars in the universe than grains of sand on all the beaches on Earth! So I’ll just look, and wonder, and enjoy them. The waiting was worth it!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Luna the star pup. I count everything, so nobody gets left out, and tonight I want to count every single star in the sky. But first we have to wait for it to get dark, and waiting is SO hard! My paws won’t stay still. Is it dark yet? How about now? Now? I’ll count the minutes while we wait.',
  'Here’s a secret: every star you see is a sun, a giant glowing ball of hot gas, just like ours! Some are much bigger and brighter than our Sun. They look like tiny dots because they are so far away. The nearest one, Proxima Centauri, is so far that its light takes more than four years to reach us.',
  'Stars seem to twinkle because their light has to pass through the air around Earth, which is always moving in warm and cool layers, wiggling and wobbling the light. Astronauts out in space see stars shining steadily, without any twinkle at all! Planets twinkle less, because they’re closer.',
  'If you look closely, stars come in different colours. Blue-white stars are the hottest of all, yellow stars like our Sun are in the middle, and orange and red stars are cooler. It’s the opposite of taps, where red means hot! The red star in Orion’s shoulder, Betelgeuse, is a giant.',
  'For thousands of years, people have joined the stars like dot-to-dots to make pictures, called constellations, and told stories about them. Today scientists use 88 of them, like the Great Bear, whose tail and back make the Big Dipper, and Orion the hunter with three bright stars in a row for his belt.',
  'Different people around the world see different pictures in the very same sky. Many Aboriginal Australians see a giant emu stretched across the sky, made from the dark dust patches between the stars. And in New Zealand, when the little star cluster called Matariki rises before dawn in winter, the Māori new year begins!',
  'One star, the North Star, sits almost exactly above the North Pole, so it stays in nearly the same place all night, while the others slowly wheel around it. For thousands of years, sailors and travellers have used it to find which way is north, even with no map.',
  'A shooting star isn’t really a star at all. It’s a tiny speck of space dust, often smaller than a grain of sand, burning up in a streak of light as it zooms into our air very fast. Whoosh! On some nights each year, Earth passes through dusty trails left by comets, and there are lots of them, called a meteor shower.',
  'On very dark nights, away from city lights, you can see the Milky Way, a misty, glowing river of stars across the sky. It’s our own galaxy, a giant spinning swirl with hundreds of billions of stars, and our Sun is just one of them, out in one of its arms. And there are billions of other galaxies beyond it!',
  'One, two, three... a hundred... a thousand... oh my. There are far too many stars to count, {name}, even for me. Scientists think there may be more stars in the universe than grains of sand on all the beaches on Earth! So I’ll stop counting and just look, and wonder, and enjoy them with you. The waiting was worth it!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Luna the star pup. I count everything, so nobody gets left out, and tonight I want to count every single star in the sky. But first we have to wait for it to get dark, and waiting is SO hard! My paws won’t stay still, and my tail keeps thumping. Is it dark yet? How about now? Now? I’ll count the minutes while we wait. One... two...',
  'Here’s a secret: every star you see is a sun, a giant glowing ball of hot gas, just like ours! Some are much bigger and brighter than our Sun, and some are smaller and dimmer. They look like tiny dots because they are so far away. The nearest one, Proxima Centauri, is so far that its light, the fastest thing there is, takes more than four years to reach us.',
  'Stars seem to twinkle because their light has to pass through the air around Earth, which is always moving in warm and cool layers, bending the light this way and that. Astronauts out in space see stars shining steadily, without any twinkle at all! Planets usually twinkle less, because they’re closer and look like tiny discs instead of points.',
  'If you look closely, stars come in different colours. Blue-white stars are the hottest of all, yellow stars like our Sun are in the middle, and orange and red stars are cooler. It’s the opposite of taps, where red means hot! The red star in Orion’s shoulder, Betelgeuse, is a supergiant so big that if it sat where our Sun is, it would swallow Mars.',
  'For thousands of years, people have joined the stars like dot-to-dots to make pictures, called constellations, and told stories about them on long nights. Today scientists use 88 official ones to map the sky, like the Great Bear, whose tail and back make the Big Dipper, and Orion the hunter with three bright stars in a row for his belt.',
  'Different people around the world see different pictures in the very same sky. Many Aboriginal Australians, whose star knowledge is among the oldest on Earth, see a giant emu stretched across the Milky Way, made from the dark dust patches between the stars. And in New Zealand, when the little star cluster called Matariki rises before dawn in winter, the Māori new year begins, with feasts and remembering!',
  'One star, the North Star, or Polaris, sits almost exactly above the North Pole, so it stays in nearly the same place all night, while the others slowly wheel around it as Earth turns. For thousands of years, sailors and travellers have used it to find which way is north, even with no map or compass.',
  'A shooting star isn’t really a star at all. It’s a tiny speck of space dust, often smaller than a grain of sand, burning up in a streak of light as it zooms into our air at tens of thousands of miles an hour. Whoosh! On some nights each year, Earth passes through dusty trails left behind by comets, and there are lots of them, called a meteor shower.',
  'On very dark nights, away from city lights, you can see the Milky Way, a misty, glowing river of stars across the sky. It’s our own galaxy, a giant spinning swirl with hundreds of billions of stars, and our Sun is just one of them, out in one of its spiral arms. And there are billions of other galaxies beyond it, each with billions of stars of their own!',
  'One, two, three... a hundred... a thousand... oh my. There are far too many stars to count, {name}, even for me, even if I counted every night forever. Scientists think there may be more stars in the universe than grains of sand on all the beaches on Earth! So I’ll stop counting and just look, and wonder, and enjoy them with you. The waiting was worth it. It always is.',
];

export default {
  id: 'stars-and-star-pictures',
  title: 'Stars and Star Pictures',
  mood: 'daytime',
  genre: 'learnSpace',
  blurb:
    'Luna the star pup can hardly wait for dark so she can count every star. With {name}, she finds out that stars are faraway suns, why they twinkle, what their colours mean, the star pictures people see around the world, and that there are far too many stars to count.',
  lesson:
    'True facts: stars are suns, very far away (the nearest after the Sun is over four light-years away); they twinkle because Earth’s air moves; blue stars are hottest and red stars coolest; there are 88 official constellations, like the Great Bear and Orion; Aboriginal Australians see the Emu in the Sky in the dark dust, and Matariki’s rising marks the Māori new year; the North Star stays almost still; shooting stars are burning space dust; the Milky Way has hundreds of billions of stars.',
  artStyle:
    'Hushed, gentle science picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode turning to a starry night), with a starry palette: deep indigo, violet, gold, star blue-white and soft red, with a little constellation-dot border. Luna is a lavender grey wolf pup with a golden star on her forehead and a yellow scarf; she counts on her paws and narrates from a corner of each page. The pages show the sky getting dark, a star close up as a glowing sun, twinkling starlight wobbling through the air, stars in blue, yellow and red, golden dot-to-dot lines drawing the Great Bear and Orion, the dark Emu in the Sky along the Milky Way and the little Matariki cluster, the North Star with other stars wheeling around it, a shooting star streak, and the misty Milky Way over a dark hill. Peaceful.',
  scenes: [
    'Luna the star pup bouncing on a hill at sunset, counting on her paws, waiting for dark; the child sitting on a blanket.',
    'One faraway star shown close up as a giant glowing sun, with our Sun small beside it.',
    'Starlight wobbling as it passes through wavy layers of air, making a star twinkle; an astronaut above seeing it steady.',
    'Stars in a row from hot blue-white to yellow to cool red; Luna sorting them like crayons.',
    'Golden dot-to-dot lines joining stars into the Great Bear and Orion with his three-star belt; the child tracing them.',
    'The dark shape of a giant emu along the Milky Way, and the little Matariki star cluster rising over the sea.',
    'The North Star shining still while other stars draw circles around it; a little boat steering by it.',
    'A shooting star streaking across the night sky, a tiny speck of dust glowing; the child pointing.',
    'The misty, glowing Milky Way arching over a dark hill, full of stars.',
    'Luna and the child lying on a blanket, gazing up at a sky full of stars, Luna’s paws finally still.',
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
      ask: 'Which star picture should {name} find first: the Great Bear, or Orion the hunter?',
      options: [
        {
          icon: '🐻',
          label: 'The Great Bear',
          line: '{name} finds the Great Bear, and its tail makes a big dipper spoon. Found it!',
        },
        {
          icon: '⭐',
          label: 'Orion',
          line: '{name} finds Orion’s belt: one, two, three stars in a row. Found it!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Whoosh! A shooting star! What should {name} do: make a quiet wish, or shout “Hooray!”?',
      options: [
        {
          icon: '🤫',
          label: 'A quiet wish',
          line: '{name} closes both eyes and makes a quiet wish. Luna wishes too. Shh.',
        },
        {
          icon: '🎉',
          label: '“Hooray!”',
          line: '“HOORAY!” shouts {name}. Luna howls along. Awoo!',
        },
      ],
    },
  ],
  voice: 'counting-days',
  touches: ['talks-to-reader', 'counting-along', 'slow-down'],
} satisfies StarterStory;
