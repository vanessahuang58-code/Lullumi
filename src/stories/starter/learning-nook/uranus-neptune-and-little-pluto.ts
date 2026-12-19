import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about the far planets, guided by Stretch the giraffe,
// who is very tall, very shy and hates being stared at: Uranus and Neptune
// are icy blue giants far from the Sun; Uranus spins on its side, so each
// season lasts about 21 years, and its moons are named after characters from
// plays and poems; Neptune is the windiest planet and was found by maths
// before anyone saw it; only Voyager 2 has visited them; Pluto is a dwarf
// planet with a heart-shaped plain, named by an 11-year-old girl.
//
// Facts checked against: NASA Science, "Uranus: Facts," "Neptune: Facts" and
// "Pluto: Facts"; NASA JPL, "Voyager 2" and "New Horizons" (heart image,
// 2015); Britannica, "Urbain Le Verrier" and "Venetia Burney Phair."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Stretch. I’m shy.',
  'Far, far away!',
  'Uranus rolls over!',
  'Long, long seasons!',
  'Moons with names!',
  'Neptune! Windy!',
  'Found with maths!',
  'One spaceship came!',
  'Little Pluto! A heart!',
  'Stand tall, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Stretch the giraffe. I’m tall and shy. Let’s go far away, where nobody stares.',
  'Far from the Sun are two icy blue planets: Uranus and Neptune. Brrr!',
  'Uranus is tipped over on its side. It rolls around the Sun like a ball!',
  'Because it’s tipped, each season on Uranus lasts about twenty years!',
  'Uranus’s moons are named after characters from old plays and poems.',
  'Neptune is deep blue, and it’s the windiest planet of all. Whoosh!',
  'People found Neptune using maths, before anyone even saw it!',
  'Only one spaceship, Voyager 2, has ever visited Uranus and Neptune.',
  'Little Pluto is even farther away. It has a big heart shape on it!',
  'Tipped over, far away or small, they are all special. I’m standing tall, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Stretch the giraffe. I’m very tall and very shy, and when people stare, I curl my long neck down. Let’s go far, far away, to the edge of the planets, where nobody stares at all.',
  'Far from the Sun are two icy blue planets: Uranus and Neptune. They are so far away that the Sun looks like a bright star, and it’s very, very cold.',
  'Uranus is tipped right over on its side, maybe from a giant bump long ago. So it rolls around the Sun like a ball, instead of spinning like a top!',
  'Because Uranus is tipped, one end faces the Sun for years and years. Each season there lasts about twenty-one years. A summer that long!',
  'Uranus has dozens of moons, named after characters from old plays and poems, like Miranda, Titania and Puck.',
  'Neptune is the farthest planet from the Sun, and it’s deep, bright blue. It’s the windiest planet of all, with winds faster than a jet plane!',
  'Neptune is so far away that people found it by doing maths first. A scientist worked out where it should be, and there it was!',
  'Only one spaceship has ever visited Uranus and Neptune: Voyager 2, long ago. It’s still flying out into space today!',
  'Past Neptune is little Pluto, a dwarf planet. It has a giant heart shape on it! And it was named by an eleven-year-old girl.',
  'Tipped over, far away or small, every one of them is special, and people love them all. Maybe being different is okay. Look, {name}, I’m standing tall!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Stretch the giraffe. I’m very tall and very shy. When people stare up at me, I curl my long neck down and try to look small. So let’s go far, far away, to the very edge of the planets, where nobody stares at all. Just us and the cold, quiet blue.',
  'Far from the Sun are two icy blue giant planets: Uranus and Neptune. They are so far away that the Sun looks like a bright star, and it’s colder than anywhere on Earth. Their blue colour comes from a gas called methane in their air.',
  'Uranus is tipped right over on its side, maybe because something giant bumped into it long ago. So instead of spinning like a top as it goes around the Sun, it rolls along like a ball. It’s the planet that does a sideways roll!',
  'Because Uranus is tipped, one end faces the Sun for years and years, and then the other end does. Each season there lasts about twenty-one Earth years. Imagine a summer that lasts until you’re all grown up!',
  'Uranus has 28 known moons and faint, dark rings. Its moons are named after characters from old plays and poems, mostly by William Shakespeare, like Miranda, Titania, Oberon and Puck.',
  'Neptune is the farthest planet from the Sun, and it’s deep, bright blue. It’s the windiest planet of all, with winds faster than the fastest jet plane. One trip around the Sun takes Neptune 165 of our years!',
  'Neptune is so far away and so dim that people found it by doing maths first. A French scientist named Urbain Le Verrier noticed Uranus wobbling, worked out that another planet must be pulling it, and told astronomers where to look. There it was!',
  'Only one spaceship has ever visited Uranus and Neptune: Voyager 2, which flew past them more than thirty years ago. It’s still flying out into space today, farther than almost anything people have ever made.',
  'Past Neptune is little Pluto, a dwarf planet, smaller than our Moon. In 2015, a spaceship called New Horizons found a giant heart shape on it! And Pluto was named by an eleven-year-old girl named Venetia.',
  'Tipped over, far away or small, every one of them is special, and people love them all. Maybe being different is okay. Maybe being tall is okay too. Look, {name}! I’m standing tall, right up into the starlight, and I don’t mind if anybody looks.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Stretch the giraffe. I’m very tall and very shy. When people stare up at me, I curl my long neck down and try to look small. It doesn’t work. My head ends up in a bush. So let’s go far, far away, to the very edge of the planets, where nobody stares at all. Just us and the cold, quiet blue.',
  'Far from the Sun are two icy blue giant planets: Uranus and Neptune. They are so far away that the Sun looks like a very bright star, and it’s colder than anywhere on Earth. They’re called ice giants, because they’re full of icy, slushy stuff, and their blue colour comes from a gas called methane in their air.',
  'Uranus is tipped right over on its side, maybe because something as big as a planet bumped into it long ago. So instead of spinning like a top as it goes around the Sun, it rolls along like a ball. It’s the planet that does a sideways roll! It was also the first planet ever found with a telescope, in 1781.',
  'Because Uranus is tipped, one end faces the Sun for years and years, and then the other end does. Each season there lasts about twenty-one Earth years. Imagine a summer that lasts until you’re all grown up, followed by a winter just as long. Uranus also has the coldest air of any planet.',
  'Uranus has 28 known moons and thin, dark rings. Most planets’ moons are named after characters from old myths, but Uranus’s are named after characters from plays and poems, mostly by William Shakespeare, like Miranda, Titania, Oberon and mischievous Puck.',
  'Neptune is the farthest planet from the Sun, and it’s deep, bright blue. It’s the windiest planet of all, with winds faster than the fastest jet plane, whipping around giant dark storms. One trip around the Sun takes Neptune 165 of our years, so it only finished its first lap since we found it in 2011!',
  'Neptune is so far away and so dim that people found it by doing maths first. In 1846, a French scientist named Urbain Le Verrier noticed Uranus wobbling on its path, worked out that another planet must be tugging it, and told astronomers exactly where to look. They found Neptune that very night!',
  'Only one spaceship has ever visited Uranus and Neptune: Voyager 2, which flew past Uranus in 1986 and Neptune in 1989. It found new moons, rings and storms. It’s still flying out into space today, farther than almost anything people have ever made, carrying a golden record of Earth sounds.',
  'Past Neptune is little Pluto, smaller than our Moon. It used to be called the ninth planet, but now it’s called a dwarf planet. In 2015, a spaceship called New Horizons flew past and found a giant heart shape on it! And Pluto was named in 1930 by an eleven-year-old girl named Venetia, who loved stories about the stars.',
  'Tipped over, far away or small, every one of them is special, and people love them all, maybe even more because they’re different. Maybe being different is okay. Maybe being tall is okay too. Look, {name}! I’m standing tall, right up into the starlight, and I don’t mind if anybody looks.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Stretch the giraffe. I’m very tall and very shy. When people stare up at me, I curl my long neck down and try to look small. It doesn’t work. My head ends up in a bush, and then people stare at the giraffe in the bush. So let’s go far, far away, to the very edge of the planets, where nobody stares at all. Just us and the cold, quiet blue.',
  'Far from the Sun are two icy blue giant planets: Uranus and Neptune. They are so far away that the Sun looks like a very bright star, and sunlight takes hours to reach them. They’re called ice giants, because they’re full of icy, slushy water, ammonia and methane around a rocky middle, and their blue colour comes from methane gas in their air soaking up red light.',
  'Uranus is tipped right over on its side, maybe because something as big as a planet bumped into it long ago. So instead of spinning like a top as it goes around the Sun, it rolls along like a ball. It’s the planet that does a sideways roll! It was also the first planet ever found with a telescope, by William Herschel in 1781. Everyone before had seen only six planets.',
  'Because Uranus is tipped, one end faces the Sun for years and years, and then the other end does. Each season there lasts about twenty-one Earth years. Imagine a summer that lasts until you’re all grown up, followed by a winter just as long, with no sunrise at all. Uranus also has the coldest air of any planet, about 370 degrees below zero.',
  'Uranus has 28 known moons and thin, dark rings. Most planets’ moons are named after characters from old myths, but Uranus’s are named after characters from plays and poems, mostly by William Shakespeare and one poet called Alexander Pope, like Miranda, Titania, Oberon, Ariel and mischievous Puck. A whole theatre in the sky!',
  'Neptune is the farthest planet from the Sun, and it’s deep, bright blue. It’s the windiest planet of all, with winds faster than the speed of sound on Earth, whipping around giant dark storms. One trip around the Sun takes Neptune 165 of our years, so it only finished its first lap since we discovered it in 2011!',
  'Neptune is so far away and so dim that people found it by doing maths first. In 1846, a French scientist named Urbain Le Verrier noticed Uranus wobbling on its path, worked out that another planet must be tugging it, and wrote to astronomers telling them exactly where to look. They found Neptune that very night, almost exactly where he said!',
  'Only one spaceship has ever visited Uranus and Neptune: Voyager 2, which flew past Uranus in 1986 and Neptune in 1989. It found new moons, rings and storms, and photographed Neptune’s moon Triton, which orbits backwards and shoots out icy geysers. Voyager 2 is still flying out into space today, carrying a golden record of music, voices and sounds from Earth.',
  'Past Neptune is little Pluto, smaller than our Moon. It used to be called the ninth planet, but in 2006 scientists started calling it a dwarf planet, because it shares its space with lots of other icy bits. In 2015, a spaceship called New Horizons flew past and found a giant heart-shaped plain of ice on it! And Pluto was named in 1930 by an eleven-year-old girl named Venetia Burney, who loved old myths.',
  'Tipped over, far away or small, every one of them is special, and people love them all, maybe even more because they’re different. Nobody tells Uranus to sit up straight or Pluto to grow bigger. Maybe being different is okay. Maybe being tall is okay too. Look, {name}! I’m standing tall, right up into the starlight, and I don’t mind one bit if anybody looks.',
];

export default {
  id: 'uranus-neptune-and-little-pluto',
  title: 'Uranus, Neptune and Little Pluto',
  mood: 'daytime',
  genre: 'learnSpace',
  blurb:
    'Shy Stretch the giraffe takes {name} far away to the icy blue planets: Uranus, which rolls on its side and has 21-year seasons; windy Neptune, which was found with maths; and little Pluto with its heart, named by an eleven-year-old girl. Being different is what makes them special.',
  lesson:
    'True facts: Uranus and Neptune are icy blue giant planets, coloured by methane; Uranus spins on its side, so each season lasts about 21 years, and was the first planet found with a telescope (1781); its moons are named after characters from Shakespeare and Pope; Neptune is the windiest planet, takes 165 years to orbit the Sun, and was predicted by maths (Le Verrier, 1846); Voyager 2 is the only spacecraft to visit both; Pluto is a dwarf planet with a heart-shaped plain, named by 11-year-old Venetia Burney.',
  artStyle:
    'Calm, gentle science picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending in starlight), with an icy palette: aqua, deep blue, ice white, lavender and a touch of warm pink for Pluto’s heart, with a little icy-crystal border. Stretch is a very tall, gangly giraffe with soft caramel patches, big shy eyes and a neck that curls down when he is shy; he floats through space in a tiny spacesuit. The pages show the faraway Sun as a bright star, aqua Uranus tipped on its side rolling like a ball, Uranus with one end in long sunshine, little moons labelled with theatre masks, deep blue windy Neptune with a dark storm, a scientist doing maths by candlelight, the little Voyager 2 spacecraft, small icy Pluto with its pale heart, and Stretch standing tall among the stars. Peaceful.',
  scenes: [
    'Stretch the giraffe curling his long neck down shyly; the child taking his hoof and pointing up to space.',
    'Two icy blue planets, aqua Uranus and deep blue Neptune, far out in space, the Sun a tiny bright star behind.',
    'Aqua Uranus tipped on its side, rolling around the Sun like a ball; Stretch tilting his head to match.',
    'Uranus with one end in long sunshine and the other in long dark, a calendar showing twenty-one years; the child amazed.',
    'Little moons around Uranus, each wearing a tiny theatre mask or crown, like characters in a play.',
    'Deep blue Neptune with swirling white clouds and a dark storm, wind lines whooshing past; Stretch’s ears flapping.',
    'A scientist long ago doing maths by candlelight, a telescope pointing out the window at a tiny blue dot.',
    'The little Voyager 2 spacecraft with its big dish flying past Neptune, a golden record on its side.',
    'Small icy Pluto with a big pale heart shape on it; a girl long ago with a book, smiling up.',
    'Stretch standing tall with his head among the stars, proud and smiling, the child cheering beside him.',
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
      ask: 'If {name} found a brand-new moon, what should it be named after: a favourite pet, or a favourite storybook friend?',
      options: [
        {
          icon: '🐶',
          label: 'A pet',
          line: '{name} names the new moon after a favourite pet. Stretch nods. “Perfect.”',
        },
        {
          icon: '📖',
          label: 'A storybook friend',
          line: '{name} names the new moon after a storybook friend. “Like Uranus’s moons!” says Stretch.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Pluto has a big heart on it. What should {name} send Pluto: a wave, or a big hug?',
      options: [
        {
          icon: '👋',
          label: 'A wave',
          line: '{name} waves to little Pluto, all the way across space. Hello, heart!',
        },
        {
          icon: '🤗',
          label: 'A big hug',
          line: '{name} sends little Pluto a giant hug, all the way across space. Squeeze!',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['talks-to-reader', 'ask-why', 'you-can-be'],
} satisfies StarterStory;
