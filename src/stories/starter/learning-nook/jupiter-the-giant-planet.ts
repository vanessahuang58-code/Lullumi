import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about Jupiter, guided by Barnaby the bear, who loves
// big naps and is grumpy in the mornings: Jupiter is the fifth and biggest
// planet, more than a thousand Earths could fit inside; a ball of gas with no
// ground and striped clouds; the Great Red Spot is a storm bigger than Earth;
// it spins fastest, with a day of about ten hours; it has nearly a hundred
// moons; Galileo saw the four biggest in 1610: volcanic Io, icy Europa with an
// ocean underneath, Ganymede (bigger than Mercury) and cratered Callisto; the
// Juno spacecraft studies it.
//
// Facts checked against: NASA Science, "Jupiter: Facts" and "Jupiter Moons"
// (science.nasa.gov/jupiter); NASA JPL, "Juno"; Britannica, "Galileo" and
// "Great Red Spot."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Yaaawn. Hi, {name}. I’m Barnaby.',
  'Jupiter! So big!',
  'Stripes! Swirls!',
  'A big red storm!',
  'Short days! Oh no!',
  'So many moons!',
  'Look through a telescope!',
  'Fire moon! Ice moon!',
  'A spaceship visits!',
  'Big planet, big nap. Night, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Yaaawn. Hi, {name}. I’m Barnaby the bear. I love big things: big naps, big pillows, and big planets.',
  'Jupiter is the biggest planet of all. More than a thousand Earths could fit inside!',
  'Jupiter is made of gas, with no ground to stand on, and stripy, swirly clouds.',
  'Jupiter has a giant red storm, bigger than the whole Earth!',
  'Jupiter spins so fast, a day there is only ten hours. That’s a very short night!',
  'Jupiter has nearly a hundred moons. That’s a lot of night-lights!',
  'Long ago, a man named Galileo saw Jupiter’s four biggest moons with a telescope.',
  'One moon has volcanoes. One is covered in ice, with an ocean underneath!',
  'A spaceship called Juno flies around Jupiter, taking pictures of its clouds.',
  'Biggest planet, smallest night. I’ll stay on Earth for my big nap. Goodnight, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Yaaawn. Hi, {name}. I’m Barnaby the bear. I love big things: big naps, big pillows, big bowls of porridge. So today, let’s visit the biggest planet of all. Slowly.',
  'Jupiter is the fifth planet from the Sun and the biggest one of all. More than a thousand Earths could fit inside it!',
  'Jupiter is a giant ball of gas, with no ground to stand on at all. Its clouds swirl in stripes of cream, orange and brown.',
  'Jupiter has a giant storm called the Great Red Spot. It’s bigger than the whole Earth, and it’s been swirling for hundreds of years!',
  'Jupiter spins faster than any other planet. A whole day and night there lasts only about ten hours. A five-hour night? That’s not even a proper nap!',
  'Jupiter has nearly a hundred moons. Scientists keep finding more! That’s a lot of night-lights.',
  'About 400 years ago, a scientist named Galileo looked at Jupiter through his little telescope and saw its four biggest moons. Nobody had seen them before!',
  'Those moons are amazing. Io has bubbling volcanoes. Europa is covered in ice with an ocean underneath. Ganymede is the biggest moon of all!',
  'Today, a spaceship called Juno flies around Jupiter, taking pictures of its swirly clouds and peeking inside the planet.',
  'Jupiter is a wonderful giant, but its nights are far too short. I’ll stay on Earth for my big, long nap. Yaaawn. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Yaaawn. Hi, {name}. I’m Barnaby the bear. My nightcap is crooked and I’m not a morning bear. But I do love big things: big naps, big pillows, big bowls of porridge. So today, let’s visit the biggest planet of all. Slowly. With snacks.',
  'Jupiter is the fifth planet from the Sun and the biggest one of all, bigger than all the other planets put together. More than a thousand Earths could fit inside it! It shines in our night sky like a bright, steady star.',
  'Jupiter is a giant ball of gas, mostly the same stuff as the Sun, with no ground to stand on at all. If you tried to land, you’d just sink into thicker and thicker clouds. Its clouds swirl in stripes of cream, orange and brown.',
  'Jupiter has a giant storm called the Great Red Spot, spinning like a whirlpool. It’s bigger than the whole Earth, and it’s been swirling for at least 150 years, maybe much longer!',
  'Jupiter spins faster than any other planet. A whole day and night there lasts only about ten hours. That means a night of just five hours! That’s not even a proper nap. Barnaby does not approve.',
  'Jupiter has nearly a hundred moons, from big ones to tiny lumpy ones, and scientists keep finding more. It also has thin, faint rings. That’s a lot of night-lights for one planet.',
  'About 400 years ago, in 1610, a scientist named Galileo looked at Jupiter through his little homemade telescope and saw four tiny dots moving around it. They were moons! It showed that not everything goes around the Earth.',
  'Those four moons are amazing. Io has hundreds of bubbling volcanoes. Europa is covered in ice, with a salty ocean hiding underneath. Ganymede is the biggest moon in the whole solar system, bigger than the planet Mercury! And Callisto is covered in craters.',
  'Today, a spaceship called Juno flies around and around Jupiter. It takes beautiful pictures of the swirly clouds and storms, and uses clever tools to peek deep inside the planet.',
  'Jupiter is a wonderful, swirly giant, but its nights are far too short for a bear like me. I’ll stay on Earth for my big, long nap, with my big pillow. Yaaawn. Goodnight, Jupiter. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Yaaawn. Hi, {name}. I’m Barnaby the bear. My nightcap is crooked, my toast was cold, and I am not a morning bear. But I do love big things: big naps, big pillows, big bowls of porridge with honey on top. So today, let’s visit the biggest planet of all. Slowly. With snacks.',
  'Jupiter is the fifth planet from the Sun and the biggest one of all, more than twice as heavy as all the other planets put together. More than a thousand Earths could fit inside it! It shines in our night sky like a bright, steady star, and it’s named after the king of the gods in old Roman stories.',
  'Jupiter is a giant ball of gas, mostly hydrogen and helium, the same stuff as the Sun, with no ground to stand on at all. If you tried to land, you’d just sink into thicker and thicker, hotter and hotter clouds. Its clouds swirl in stripes of cream, orange, red and brown, pulled along by fierce winds.',
  'Jupiter has a giant storm called the Great Red Spot, spinning like a whirlpool, with winds faster than any hurricane on Earth. It’s bigger than the whole Earth, and people have been watching it swirl for at least 150 years, maybe much longer!',
  'Jupiter spins faster than any other planet. A whole day and night there lasts only about ten hours. That means a night of just five hours! That’s not even a proper nap. Barnaby does not approve. Barnaby wishes to file a complaint.',
  'Jupiter has nearly a hundred moons, from big round ones to tiny lumpy ones, and scientists keep finding more. It also has thin, faint rings made of dust, much harder to see than Saturn’s. That’s a lot of night-lights for one planet.',
  'About 400 years ago, in 1610, a scientist named Galileo looked at Jupiter through his little homemade telescope and saw four tiny dots moving around it, night after night. They were moons! It showed people that not everything in the sky goes around the Earth.',
  'Those four moons are amazing. Io has hundreds of volcanoes, more than anywhere else in the solar system. Europa is covered in ice, with a salty ocean hiding underneath that may hold more water than all of Earth’s oceans. Ganymede is the biggest moon in the whole solar system, bigger than the planet Mercury! And Callisto is covered in craters.',
  'Today, a spaceship called Juno flies around and around Jupiter in long loops. It takes beautiful pictures of the swirly clouds and storms near Jupiter’s poles, and uses clever tools to measure what’s deep inside the planet.',
  'Jupiter is a wonderful, swirly giant, but its nights are far too short for a bear like me. I’ll stay on Earth for my big, long nap, with my big pillow and my little teddy. Yaaawn. Goodnight, Jupiter. Goodnight, Io, Europa, Ganymede and Callisto. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Yaaawn. Hi, {name}. I’m Barnaby the bear. My nightcap is crooked, my toast was cold, a bird sang right outside my window, and I am not a morning bear. But I do love big things: big naps, big pillows, big bowls of porridge with honey on top. So today, let’s visit the biggest planet of all. Slowly. With snacks. And possibly a nap on the way.',
  'Jupiter is the fifth planet from the Sun and the biggest one of all, more than twice as heavy as all the other planets put together. More than a thousand Earths could fit inside it! It shines in our night sky like a bright, steady star, and it’s named after the king of the gods in old Roman stories, which seems fair for a planet that size.',
  'Jupiter is a giant ball of gas, mostly hydrogen and helium, the same stuff as the Sun, with no ground to stand on at all. If you tried to land, you’d just sink into thicker and thicker, hotter and hotter clouds, until the gas squeezed into a strange kind of liquid. Its clouds swirl in stripes of cream, orange, red and brown, pulled along by fierce winds.',
  'Jupiter has a giant storm called the Great Red Spot, spinning like a whirlpool, with winds faster than any hurricane on Earth. It’s bigger than the whole Earth, and people have been watching it swirl for at least 150 years, maybe much longer. Lately it has been shrinking a little, and scientists are keeping a close eye on it.',
  'Jupiter spins faster than any other planet. A whole day and night there lasts only about ten hours. That means a night of just five hours! That’s not even a proper nap. Barnaby does not approve. Barnaby wishes to file a complaint with whoever is in charge of planets. Spinning so fast even makes Jupiter bulge out a little in the middle.',
  'Jupiter has nearly a hundred moons, from big round ones to tiny lumpy ones that are probably captured space rocks, and scientists keep finding more. It also has thin, faint rings made of dust, much harder to see than Saturn’s. That’s a lot of night-lights for one planet. Too many, honestly, for good sleeping.',
  'About 400 years ago, in 1610, a scientist named Galileo looked at Jupiter through his little homemade telescope and saw four tiny dots moving around it, night after night, changing places. They were moons! It showed people that not everything in the sky goes around the Earth, which was a very big and surprising idea back then.',
  'Those four moons are amazing worlds of their own. Io has hundreds of volcanoes, more than anywhere else in the solar system, some shooting fountains high into space. Europa is covered in ice, with a salty ocean hiding underneath that may hold more water than all of Earth’s oceans. Ganymede is the biggest moon in the whole solar system, bigger than the planet Mercury! And Callisto is one of the most cratered places we know.',
  'Today, a spaceship called Juno flies around and around Jupiter in long, stretched loops. It takes beautiful pictures of the swirly clouds and storms near Jupiter’s poles, which look like a bowl of swirled blueberry yogurt, and uses clever tools to measure what’s deep inside the planet. Another spaceship is on its way to study icy Europa.',
  'Jupiter is a wonderful, swirly giant, but its nights are far too short for a bear like me. I’ll stay on Earth for my big, long nap, with my big pillow and my little teddy, where the nights are a sensible length. Yaaawn. Goodnight, Jupiter. Goodnight, Io, Europa, Ganymede and Callisto, and all the little lumpy ones. Goodnight, {name}.',
];

export default {
  id: 'jupiter-the-giant-planet',
  title: 'Jupiter: The Giant Planet',
  mood: 'daytime',
  genre: 'learnSpace',
  blurb:
    'Barnaby the bear loves big things, so he takes {name} to Jupiter, the biggest planet of all: a swirly ball of gas with a storm bigger than Earth, days only ten hours long (not nearly enough nap time), and nearly a hundred moons, including volcano Io and icy Europa.',
  lesson:
    'True facts: Jupiter is the fifth and biggest planet; more than 1,000 Earths could fit inside; it is a ball of gas with no solid surface and striped clouds; the Great Red Spot is a storm bigger than Earth; a Jupiter day is about 10 hours; it has nearly a hundred moons and faint rings; Galileo saw its four biggest moons in 1610; Io has volcanoes, Europa an ocean under ice, Ganymede is the largest moon in the solar system; the Juno spacecraft studies it.',
  artStyle:
    'Cozy, gentle science picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending at bedtime), with a Jupiter palette: cream, caramel orange, rusty red, chocolate brown and deep space blue, with a little swirly-stripe border. Barnaby is a big round brown bear in a striped pajama nightcap that sits crooked, always mid-yawn, hugging a small teddy bear; he narrates from a corner of each page. The pages show huge striped Jupiter next to tiny Earth, swirling cloud stripes, the Great Red Spot storm with little Earth beside it, Jupiter spinning fast with a short-night clock, nearly a hundred moons around it, Galileo at his small telescope, the four big moons (volcanic Io, icy Europa, giant Ganymede, cratered Callisto), the Juno spacecraft, and Barnaby tucked in bed on Earth. Peaceful.',
  scenes: [
    'Barnaby the bear yawning in his crooked nightcap, hugging his teddy and a huge pillow; the child laughing.',
    'Giant striped Jupiter in space with a tiny Earth beside it, and lots of little Earths showing how many fit inside.',
    'Close-up of Jupiter’s swirly cream, orange and brown cloud stripes; Barnaby floating above, looking for somewhere to stand.',
    'The Great Red Spot storm swirling like a whirlpool, with the whole Earth drawn beside it, smaller.',
    'Jupiter spinning fast with motion swirls, a little clock showing a very short night; Barnaby looking horrified.',
    'Jupiter surrounded by lots and lots of little moons like night-lights, and a faint dusty ring.',
    'Galileo in his old room at night looking at Jupiter through a small homemade telescope, four dots beside the planet.',
    'The four big moons in a row: orange volcanic Io, icy cracked Europa, big Ganymede and cratered Callisto.',
    'The Juno spacecraft with its three big solar wings flying past Jupiter’s swirly blue poles.',
    'Barnaby tucked into bed on Earth under a long, starry night, Jupiter a bright dot in the window; the child waving goodnight.',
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
      ask: 'Jupiter’s nights are so short! How should {name} help Barnaby sleep fast: hum a quick lullaby, or bring a cozy blanket?',
      options: [
        {
          icon: '🎵',
          label: 'A lullaby',
          line: '{name} hums a quick lullaby. Barnaby’s eyes close. Then the Sun comes up. “Already?!”',
        },
        {
          icon: '🛌',
          label: 'A blanket',
          line: '{name} tucks a cozy blanket around Barnaby. Snore... Then the Sun comes up. “Already?!”',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Which moon would {name} like to see up close: Io with its volcanoes, or Europa with its icy ocean?',
      options: [
        {
          icon: '🌋',
          label: 'Io',
          line: '“Io!” says {name}. Far away and safe, a little volcano puffs. Poof!',
        },
        {
          icon: '🧊',
          label: 'Europa',
          line: '“Europa!” says {name}, peeking at the cracked ice and wondering what swims below.',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['talks-to-reader', 'grumpy-heart', 'ask-why'],
} satisfies StarterStory;
