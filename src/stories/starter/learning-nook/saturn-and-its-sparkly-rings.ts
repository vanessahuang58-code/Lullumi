import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about Saturn, guided by Nori the narwhal, who looks
// different from every other sea friend and loves to sing: Saturn is the
// sixth planet and second biggest; its rings are billions of pieces of ice and
// rock, very wide but very thin; it is so light for its size it would float
// in a giant bathtub; it has a six-sided storm at its north pole and more
// moons than any other planet; Titan has orange haze and lakes, Enceladus
// sprays icy fountains; the Cassini spacecraft explored it for 13 years.
//
// Facts checked against: NASA Science, "Saturn: Facts," "Saturn's Rings" and
// "Saturn Moons" (science.nasa.gov/saturn); NASA JPL, "Cassini-Huygens
// Mission" and "Cassini sounds of Saturn"; International Astronomical Union
// Minor Planet Center moon announcements (2023, 2025).

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Nori. La la la!',
  'Saturn! So pretty!',
  'Sparkly rings!',
  'Wide and thin!',
  'Saturn floats! Splash!',
  'A six-sided storm!',
  'Lots of moons!',
  'Orange moon! Icy spray!',
  'A spaceship sings!',
  'Shine, Saturn! Shine, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Nori the narwhal. I look different, with my long tooth. Saturn looks different too!',
  'Saturn is the sixth planet from the Sun, and the second biggest.',
  'Saturn has beautiful rings made of billions of bits of ice and rock!',
  'The rings are very, very wide, but very, very thin.',
  'Saturn is so light, it would float in a giant bathtub!',
  'At the top of Saturn, there’s a storm shaped like a hexagon, with six sides!',
  'Saturn has more moons than any other planet!',
  'One moon has orange skies and lakes. Another sprays icy fountains!',
  'A spaceship called Cassini visited Saturn for thirteen years.',
  'Saturn is different, and that’s why it’s beautiful. Just like you, {name}. La la la!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Nori the narwhal. I look different from my sea friends, because of my long, spiral tooth. Sometimes that makes me shy. Let’s visit a planet that looks different too, and sing to it! La la la!',
  'Saturn is the sixth planet from the Sun, and the second biggest, after Jupiter. It’s a giant ball of gas, pale gold like butterscotch.',
  'Saturn has the most beautiful rings in the solar system, made of billions of pieces of ice and rock. Some are as tiny as dust, and some are as big as a house!',
  'Saturn’s rings are so wide that Earth could fit across them many times. But they are very thin, often only as tall as a house!',
  'Saturn is huge, but it’s made of such light gas that it would float, if you could find a bathtub big enough!',
  'At the top of Saturn, there’s a giant storm shaped like a hexagon, with six sides, like a honeycomb cell!',
  'Saturn has more moons than any other planet, well over a hundred, and scientists keep finding more!',
  'Saturn’s biggest moon, Titan, has orange skies, rain and lakes. Another moon, Enceladus, sprays icy fountains into space!',
  'A spaceship called Cassini explored Saturn for thirteen years. Scientists even turned its radio signals into spooky, singing space sounds!',
  'Saturn is different, and that’s exactly why everyone loves it. Being different can make you shine, {name}. Just like you. Just like me. La la la!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Nori the narwhal. I look different from all my sea friends, because of my long, spiral tooth, and sometimes that makes me shy. But do you know what? There’s a planet that looks different from all the others, and everyone thinks it’s the most beautiful. Let’s go and sing to it! La la la!',
  'Saturn is the sixth planet from the Sun, and the second biggest, after Jupiter. More than 700 Earths could fit inside it. It’s a giant ball of gas, pale gold like butterscotch, with soft stripes, and you can see it in the night sky without a telescope.',
  'Saturn has the most beautiful rings in the solar system. They are made of billions and billions of pieces of ice and rock, all circling the planet. Some are as tiny as grains of dust, and some are as big as a house! Their ice makes them sparkle in the sunlight.',
  'Saturn’s rings are enormous. They stretch so wide that Earth could fit across them many times over. But they are surprisingly thin, often no taller than a house. If Saturn’s rings were as thin as a piece of paper, they’d be as wide as a football field!',
  'Saturn is huge, but it’s made of such light gas that it’s less heavy than the same amount of water. So if you could find a bathtub big enough, Saturn would float! Splish, splash!',
  'At the very top of Saturn, around its north pole, there’s a giant swirling storm shaped like a hexagon, with six straight sides, like a cell in a honeycomb. Each side is wider than the whole Earth!',
  'Saturn has more moons than any other planet, well over a hundred, from big round ones to tiny ones hiding in the rings, and scientists keep finding more! Some little moons even help keep the rings in shape, like sheepdogs.',
  'Saturn’s biggest moon, Titan, is bigger than the planet Mercury, with orange, hazy skies, rain and real lakes, though not of water. Another moon, Enceladus, has an ocean under its ice and sprays icy fountains out into space!',
  'A spaceship called Cassini explored Saturn for thirteen years, flying between the planet and its rings. It even dropped a little probe called Huygens onto Titan. Scientists turned Cassini’s radio signals into spooky, singing space sounds!',
  'Saturn is different, and that’s exactly why everyone loves it. Being different can make you shine, {name}. Just like you. Just like me, with my long, glowing tooth. Let’s sing Saturn a song. La la la!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Nori the narwhal. I look different from all my sea friends, because of my long, spiral tooth, and sometimes that makes me shy, especially when the dolphins giggle. But do you know what? There’s a planet that looks different from all the others, and everyone thinks it’s the most beautiful. Let’s go and sing to it! La la la!',
  'Saturn is the sixth planet from the Sun, and the second biggest, after Jupiter. More than 700 Earths could fit inside it. It’s a giant ball of gas, pale gold like butterscotch, with soft stripes and fast winds. It’s the farthest planet you can see in the night sky without a telescope, shining like a steady, creamy star.',
  'Saturn has the most beautiful rings in the solar system. They are made of billions and billions of pieces of ice and rock, all circling the planet like tiny moons. Some are as tiny as grains of dust, and some are as big as a house! Their ice makes them sparkle brightly in the sunlight.',
  'Saturn’s rings are enormous. They stretch so wide that Earth could fit across them many times over. But they are surprisingly thin, often no taller than a house. If Saturn’s rings were shrunk down to be as thin as a sheet of paper, they’d be wider than a football field!',
  'Saturn is huge, but it’s made of such light gas, mostly hydrogen and helium, that it’s less dense than water. That means if you could find a bathtub big enough, which you can’t, Saturn would float! It’s the only planet that would. Splish, splash!',
  'At the very top of Saturn, around its north pole, there’s a giant swirling storm shaped like a hexagon, with six straight sides, like a cell in a honeycomb. Each side is wider than the whole Earth! Scientists think it’s made by streams of wind racing around the pole.',
  'Saturn has more moons than any other planet, well over a hundred, from big round ones to tiny ones hiding inside the rings, and scientists keep finding more! Some little moons even help keep the rings neat and in shape, like sheepdogs herding sheep.',
  'Saturn’s biggest moon, Titan, is bigger than the planet Mercury, with thick orange haze, clouds, rain, rivers and real lakes, though they’re filled with icy-cold liquid gas, not water. Another moon, Enceladus, hides a salty ocean under its ice and sprays tall icy fountains out into space!',
  'A spaceship called Cassini explored Saturn for thirteen years, flying around it again and again, even diving between the planet and its rings. It dropped a little probe called Huygens onto Titan, the farthest landing ever made. Scientists turned Cassini’s radio signals into spooky, swooping, singing space sounds!',
  'Saturn is different, and that’s exactly why everyone loves it. It doesn’t try to look like Jupiter or Earth. Being different can make you shine, {name}. Just like you. Just like me, with my long, glowing tooth. Let’s sing Saturn a song, the loudest, sparkliest song we know. La la la!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Nori the narwhal. I look different from all my sea friends, because of my long, spiral tooth, and sometimes that makes me shy, especially when the dolphins giggle and the crabs point. But do you know what? There’s a planet that looks different from all the others, and everyone agrees it’s the most beautiful. Let’s go and sing to it! La la la!',
  'Saturn is the sixth planet from the Sun, and the second biggest, after Jupiter. More than 700 Earths could fit inside it. It’s a giant ball of gas, pale gold like butterscotch, with soft stripes and winds faster than any on Earth. It’s the farthest planet you can see in the night sky without a telescope, shining like a steady, creamy star. It’s named after the Roman god of farming.',
  'Saturn has the most beautiful rings in the solar system. They are made of billions and billions of pieces of ice and rock, all circling the planet like tiny moons, in many separate rings with gaps between. Some pieces are as tiny as grains of dust, and some are as big as a house! Their ice makes them sparkle brightly in the sunlight.',
  'Saturn’s rings are enormous. The main ones stretch about 175,000 miles wide, so Earth could fit across them many times over. But they are surprisingly thin, often no taller than a house. If Saturn’s rings were shrunk down to be as thin as a sheet of paper, they’d be wider than a football field! Some scientists think the rings are fairly young, and slowly raining down onto Saturn.',
  'Saturn is huge, but it’s made of such light gas, mostly hydrogen and helium, that it’s less dense than water. That means if you could find a bathtub big enough, which you can’t, and it would leave a ring, Saturn would float! It’s the only planet that would. Splish, splash!',
  'At the very top of Saturn, around its north pole, there’s a giant swirling storm shaped like a hexagon, with six straight sides, like a cell in a honeycomb. Each side is wider than the whole Earth! Scientists think it’s made by a stream of wind racing around and around the pole. No other planet has anything quite like it.',
  'Saturn has more moons than any other planet, well over a hundred, from big round ones to tiny ones hiding inside the rings, and scientists keep finding more! Some little moons even help keep the rings neat and in shape, like sheepdogs herding sheep. They are called shepherd moons.',
  'Saturn’s biggest moon, Titan, is bigger than the planet Mercury, with thick orange haze, clouds, rain, rivers and real lakes, though they’re filled with icy-cold liquid gas, not water. It’s the only moon with a thick sky. Another moon, Enceladus, hides a salty ocean under its ice and sprays tall icy fountains out into space, and some of that spray becomes one of Saturn’s rings!',
  'A spaceship called Cassini explored Saturn for thirteen years, flying around it again and again, even diving between the planet and its rings, where nothing had ever flown. It dropped a little probe called Huygens onto Titan, the farthest landing ever made. Scientists turned Cassini’s radio signals into spooky, swooping, singing space sounds. Saturn has a voice!',
  'Saturn is different, and that’s exactly why everyone loves it. It doesn’t try to look like Jupiter or Earth. It just shines as itself, rings and all. Being different can make you shine, {name}. Just like you. Just like me, with my long, glowing tooth. Let’s sing Saturn a song, the loudest, sparkliest song we know. La la la!',
];

export default {
  id: 'saturn-and-its-sparkly-rings',
  title: 'Saturn and Its Sparkly Rings',
  mood: 'daytime',
  genre: 'learnSpace',
  blurb:
    'Nori the narwhal looks different, and so does Saturn! {name} sings along to the ringed planet: rings of billions of icy pieces, a planet that would float in a bathtub, a six-sided storm, more moons than any other planet, and the spaceship Cassini that made Saturn sing.',
  lesson:
    'True facts: Saturn is the sixth planet and second biggest; its rings are billions of ice and rock pieces, very wide but thin; Saturn is less dense than water and would float; a six-sided (hexagon) storm circles its north pole; it has more moons than any other planet; Titan has orange haze and lakes of liquid methane and ethane; Enceladus sprays icy plumes; Cassini explored Saturn for 13 years and dropped Huygens onto Titan.',
  artStyle:
    'Dreamy, gentle science picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending in starlight), with a Saturn palette: butterscotch gold, ice white, sparkle silver, soft peach and deep space blue, with a little ring-and-note border. Nori is a soft speckled grey narwhal with a long spiral tooth that glows faintly when she sings; music notes bubble up around her as she swims through space. The pages show butterscotch Saturn with its wide, sparkly rings, a close-up of ring pieces from dust to house-sized ice chunks, the thin rings seen edge-on, Saturn floating in a giant bathtub, the six-sided hexagon storm at Saturn’s north pole, lots of little moons and shepherd moons, orange hazy Titan with lakes and icy Enceladus spraying fountains, the Cassini spacecraft diving through the rings, and Nori singing beside Saturn. Peaceful.',
  scenes: [
    'Nori the narwhal swimming through starry space, a little shy, her spiral tooth glowing; the child floating beside her.',
    'Butterscotch-gold Saturn with soft stripes and wide sparkly rings, Jupiter a little bigger behind it.',
    'A close-up of Saturn’s rings: billions of sparkling ice and rock pieces, from dust to house-sized chunks; the child reaching out.',
    'Saturn’s rings seen almost edge-on, very wide and very thin, like a paper-thin disc.',
    'Saturn floating in a giant bathtub with bubbles and a rubber duck; Nori laughing.',
    'The six-sided hexagon storm swirling at Saturn’s north pole, like a honeycomb cell.',
    'Saturn surrounded by lots of little moons, tiny shepherd moons herding the rings like sheepdogs.',
    'Orange hazy Titan with lakes, and icy Enceladus spraying tall sparkly fountains into space.',
    'The Cassini spacecraft diving between Saturn and its rings, music notes rippling from its antenna.',
    'Nori and the child singing beside Saturn, Nori’s tooth glowing bright, notes swirling into the rings.',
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
      ask: 'Saturn would float in a giant bath! What should {name} add to the bath: a rubber duck, or lots of bubbles?',
      options: [
        {
          icon: '🦆',
          label: 'A rubber duck',
          line: '{name} adds a giant rubber duck. Squeak! It bobs right next to Saturn.',
        },
        {
          icon: '🫧',
          label: 'Bubbles',
          line: '{name} adds bubbles, and Saturn floats in a fizzy, sparkly foam. Pop, pop!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Which moon should {name} wave to: orange Titan, or icy, sprinkly Enceladus?',
      options: [
        {
          icon: '🟠',
          label: 'Titan',
          line: '{name} waves to orange Titan. Its hazy sky seems to glow a little warmer.',
        },
        {
          icon: '⛲',
          label: 'Enceladus',
          line: '{name} waves to Enceladus. It sprays a sparkly icy fountain right back!',
        },
      ],
    },
  ],
  voice: 'sing-along',
  touches: ['talks-to-reader', 'dance-break', 'you-can-be'],
} satisfies StarterStory;
