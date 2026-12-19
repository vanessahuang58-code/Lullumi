import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about Mars, guided by Rascal the raccoon, a tinkerer
// whose gadgets keep breaking: Mars is the fourth planet, red from rusty
// dust, cold with thin air and a day a little longer than ours; it has the
// biggest volcano in the solar system and a giant canyon, two tiny potato
// moons, dry riverbeds and polar ice; robot rovers explore it (Opportunity
// was planned for 90 days and lasted about 15 years; Spirit kept doing
// science after getting stuck); Perseverance brought Ingenuity, the first
// helicopter to fly on another planet; and Mars sunsets look blue.
//
// Facts checked against: NASA Science, "Mars: Facts" (science.nasa.gov/
// mars); NASA JPL, "Mars Exploration Rovers: Spirit and Opportunity,"
// "Perseverance Rover" and "Ingenuity Mars Helicopter"; NASA, "Blue Sunset
// on Mars" (Curiosity, 2015).

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Rascal. Stuck! Grr!',
  'Mars! It’s red!',
  'Cold! Brrr!',
  'A giant volcano!',
  'Two tiny moons!',
  'Old rivers! Ice!',
  'Robot cars! Vroom!',
  'Stuck? Keep going!',
  'A tiny helicopter!',
  'Try again! It works, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Rascal the raccoon. I’m building a robot car, but its wheels keep getting stuck. Grr!',
  'Mars is the fourth planet from the Sun. It’s red, because its dust is rusty!',
  'Mars is very cold, and its air is too thin to breathe.',
  'Mars has the biggest volcano of all the planets. It’s three times taller than Earth’s tallest mountain!',
  'Mars has two tiny moons, shaped like lumpy potatoes.',
  'Long ago, rivers flowed on Mars. Now there’s ice at the top and bottom.',
  'Robot cars called rovers drive around Mars, taking pictures and studying rocks.',
  'Rovers sometimes get stuck in the sand. The team keeps trying new ideas!',
  'One rover brought a tiny helicopter. It was the first to fly on another planet!',
  'Sunsets on Mars are blue! And look, {name}, my robot car is rolling. I kept trying!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Rascal the raccoon. I’m building a robot car to explore the backyard, but its wheels keep getting stuck in the sandpit. GRR! Let’s go and see how the real robots on Mars do it.',
  'Mars is the fourth planet from the Sun, next door to Earth. It looks red, because its dust and rocks are full of rust, like an old bike left in the rain!',
  'Mars is very cold, much colder than winter here, and its air is so thin that you couldn’t breathe it. A day there is just a little longer than ours.',
  'Mars has the biggest volcano of all the planets, called Olympus Mons. It’s about three times taller than Mount Everest! It also has a canyon longer than the whole United States.',
  'Mars has two tiny moons, named Phobos and Deimos. They are lumpy, bumpy and shaped like potatoes!',
  'Long ago, rivers and lakes of water flowed on Mars. We can still see their dry riverbeds. Today, there’s ice at the top and bottom of the planet.',
  'Robot cars called rovers drive around Mars, taking pictures and studying rocks. One, called Opportunity, was meant to work for three months. It kept going for almost fifteen years!',
  'A rover called Spirit got stuck in soft sand. The team tried and tried to free it. When it couldn’t move, it kept studying the rocks right where it was!',
  'In 2021, a rover named Perseverance, which means “keep trying,” brought a tiny helicopter called Ingenuity. It became the first helicopter ever to fly on another planet!',
  'And guess what? Sunsets on Mars look blue! Look, {name}, I gave my robot car wider wheels, like a rover. It rolls! I’m calling it “Try Again.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Rascal the raccoon, inventor of many gadgets, most of them broken. Right now I’m building a robot car to explore the backyard, but its wheels keep getting stuck in the sandpit. Stuck, stuck, STUCK! GRR! Let’s go and see how the real robots on Mars do it.',
  'Mars is the fourth planet from the Sun, the next one out after Earth. It’s about half as wide as Earth. It looks red, because its dust and rocks are full of rusty iron, like an old bike left out in the rain. That’s why it’s called the Red Planet!',
  'Mars is very cold, much colder than the coldest winter here, and its air is so thin that you couldn’t breathe it. A day on Mars is just a little longer than ours, about 24 and a half hours, but a Mars year lasts almost two of our years!',
  'Mars has the biggest volcano of all the planets, called Olympus Mons. It’s about three times taller than Mount Everest, and as wide as a whole country! Mars also has a giant canyon that would stretch across the United States.',
  'Mars has two tiny moons, named Phobos and Deimos, which means Fear and Dread, but they’re not scary at all. They’re lumpy, bumpy and shaped like potatoes!',
  'Long ago, rivers and lakes of water flowed on Mars. We can still see their dry riverbeds and old lake beds from space. Today, there’s ice at the top and bottom of the planet, and sometimes giant dust storms cover the whole thing.',
  'Robot cars called rovers drive slowly around Mars, taking pictures, drilling rocks and sending messages home. One, called Opportunity, was meant to work for just three months. It kept going for almost fifteen years and drove farther than a marathon!',
  'Mars is tricky to drive on. A rover called Spirit got stuck in soft sand. The team on Earth tried idea after idea to free it. When it couldn’t move any more, Spirit kept studying the rocks and sky right where it was. Stuck, but still useful!',
  'In 2021, a rover named Perseverance, which means “keep trying,” landed on Mars with a tiny helicopter called Ingenuity tucked underneath. Ingenuity became the first helicopter ever to fly on another planet, and it flew again and again!',
  'And guess what? On Mars, sunsets look blue! Back home, I tried again, {name}. I gave my robot car wider, bumpier wheels, like a real rover. It rolls right over the sand! I’m calling it “Try Again.” It seemed right.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Rascal the raccoon, inventor of many gadgets, most of them broken. Right now I’m building a robot car to explore the backyard, but its wheels keep getting stuck in the sandpit. Stuck, stuck, STUCK! My tail is all puffed up. GRR! Let’s go and see how the real robots on Mars do it. They must get stuck sometimes too.',
  'Mars is the fourth planet from the Sun, the next one out after Earth. It’s about half as wide as Earth. It looks red, because its dust and rocks are full of iron that has rusted, like an old bike left out in the rain. That’s why it’s called the Red Planet, and why it glows reddish in our night sky.',
  'Mars is very cold, about 80 degrees below zero on an average day, and its air is so thin that you couldn’t breathe it. A day on Mars is just a little longer than ours, about 24 hours and 37 minutes, but a Mars year lasts 687 days, almost two of our years!',
  'Mars has the biggest volcano of all the planets, called Olympus Mons. It’s about three times taller than Mount Everest, and as wide as a whole country! Mars also has a giant canyon, Valles Marineris, that would stretch all the way across the United States.',
  'Mars has two tiny moons, named Phobos and Deimos, which means Fear and Dread in Greek, but they’re not scary at all. They’re lumpy, bumpy and shaped like potatoes, and Phobos is so close to Mars that it zips around three times a day!',
  'Long ago, rivers and lakes of water flowed on Mars. We can still see their dry riverbeds, deltas and old lake beds from space. Today, there’s ice at the top and bottom of the planet, and sometimes giant dust storms cover the whole planet for weeks.',
  'Robot cars called rovers drive slowly around Mars, taking pictures, drilling rocks and sending messages home. One, called Opportunity, was meant to work for just three months. It kept going for almost fifteen years and drove farther than a marathon! Its friends on Earth were amazed.',
  'Mars is tricky to drive on. A rover called Spirit got stuck in soft sand. The team on Earth built a pretend Mars sandpit and tried idea after idea to free it. When it couldn’t move any more, Spirit kept studying the rocks and sky right where it was, for almost another year. Stuck, but still useful!',
  'In 2021, a rover named Perseverance, which means “keep trying,” landed on Mars with a tiny helicopter called Ingenuity tucked underneath. Ingenuity was meant to try five short flights. It became the first helicopter ever to fly on another planet, and then flew more than seventy times!',
  'And guess what? On Mars, sunsets look blue, because of the way the fine dust scatters light. Back home, I tried again, {name}. And again. I gave my robot car wider, bumpier wheels, like a real rover. It rolls right over the sand! I’m calling it “Try Again.” It seemed right.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Rascal the raccoon, inventor of many gadgets, most of them broken. Right now I’m building a robot car to explore the backyard, but its wheels keep getting stuck in the sandpit. Stuck, stuck, STUCK! My tail is all puffed up, and I said a word I’m not allowed to say. GRR! Let’s go and see how the real robots on Mars do it. They must get stuck sometimes too.',
  'Mars is the fourth planet from the Sun, the next one out after Earth. It’s about half as wide as Earth. It looks red, because its dust and rocks are full of iron that has rusted, like an old bike left out in the rain. That’s why it’s called the Red Planet, and why it glows a reddish orange in our night sky.',
  'Mars is very cold, about 80 degrees below zero on an average day, and its air is so thin, and so full of carbon dioxide, that you couldn’t breathe it. A day on Mars, called a sol, is just a little longer than ours, about 24 hours and 37 minutes, but a Mars year lasts 687 days, almost two of our years. Two birthdays for the price of one!',
  'Mars has the biggest volcano of all the planets, called Olympus Mons. It’s about three times taller than Mount Everest, and as wide as a whole country, with gentle slopes you could walk up for days. Mars also has a giant canyon, Valles Marineris, that would stretch all the way across the United States.',
  'Mars has two tiny moons, named Phobos and Deimos, which means Fear and Dread in Greek, but they’re not scary at all. They’re lumpy, bumpy and shaped like potatoes, and some scientists think they might be captured space rocks. Phobos is so close to Mars that it zips around three times a day!',
  'Long ago, rivers and lakes of water flowed on Mars. We can still see their dry riverbeds, deltas and old lake beds from space, and rovers have found pebbles rounded by flowing water. Today, there’s ice at the top and bottom of the planet, and sometimes giant dust storms cover the whole planet for weeks.',
  'Robot cars called rovers drive slowly around Mars, taking pictures, drilling rocks and sending messages home, which take several minutes to reach Earth. One, called Opportunity, was meant to work for just three months. It kept going for almost fifteen years and drove farther than a marathon! Its friends on Earth were amazed.',
  'Mars is tricky to drive on. A rover called Spirit got stuck in soft sand. The team on Earth built a pretend Mars sandpit and tried idea after idea to free it, for months. When it couldn’t move any more, they didn’t give up: Spirit kept studying the rocks and sky right where it was, for almost another year. Stuck, but still useful!',
  'In 2021, a rover named Perseverance, which means “keep trying,” landed on Mars with a tiny helicopter called Ingenuity tucked underneath. Flying in such thin air is very hard, so its blades spun super fast. Ingenuity was meant to try five short flights. It became the first helicopter ever to fly on another planet, and then flew more than seventy times!',
  'And guess what? On Mars, sunsets look blue, because of the way the fine dust scatters the light. Back home, I tried again, {name}. And again. And again. I gave my robot car wider, bumpier wheels, like a real rover, and slowed it down. It rolls right over the sand! I’m calling it “Try Again.” It seemed right. Next, a helicopter. What could go wrong?',
];

export default {
  id: 'mars-the-red-planet',
  title: 'Mars: The Red Planet',
  mood: 'daytime',
  genre: 'learnSpace',
  blurb:
    'Rascal the raccoon’s robot car keeps getting stuck, so he takes {name} to Mars, the rusty red planet with the biggest volcano and two potato moons, where real robot rovers drive, get stuck, keep trying, and even fly a tiny helicopter.',
  lesson:
    'True facts: Mars is the fourth planet, red from rusty iron dust, very cold with thin air; a Mars day is about 24 h 37 min and its year 687 days; it has Olympus Mons (about three times Everest’s height) and the canyon Valles Marineris; two potato-shaped moons, Phobos and Deimos; dry riverbeds and polar ice; rovers like Opportunity (planned 90 days, lasted about 15 years), Spirit, and Perseverance with Ingenuity, the first helicopter to fly on another planet; Mars sunsets look blue.',
  artStyle:
    'Bright, gentle science picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending with a blue sunset), with a Mars palette: rusty red, dusty orange, butterscotch sky, ice white and cool blue, with a little rover-track border. Rascal is a grey raccoon with a black mask, a tool belt and a backpack of junk gadgets; his striped tail puffs up when he is frustrated, and he tinkers with a little homemade robot car. The pages show Mars as a rusty red planet next to Earth, a cold dusty Mars landscape under a butterscotch sky, the giant volcano Olympus Mons and a huge canyon, two lumpy potato moons, dry riverbeds and white polar ice, six-wheeled rovers taking pictures, a rover stuck in sand, the tiny Ingenuity helicopter flying, and a blue Mars sunset. Peaceful.',
  scenes: [
    'Rascal the raccoon in a backyard sandpit, tail puffed up, his little robot car stuck; the child kneeling to help.',
    'Mars as a rusty red planet in space next to the blue Earth, with a little rusty bike for comparison.',
    'A cold, dusty red Mars landscape under a butterscotch sky; Rascal in a tiny spacesuit, shivering.',
    'The giant gentle-sloped volcano Olympus Mons towering over tiny Mount Everest, and a long canyon beside it.',
    'Two lumpy, bumpy potato-shaped moons, Phobos and Deimos, circling Mars; the child laughing.',
    'Dry riverbeds winding across red Mars, and a white icy cap at the top of the planet.',
    'A six-wheeled rover with a camera head driving across red sand, taking a selfie.',
    'A rover stuck in soft sand, still pointing its camera at the rocks and sky; Rascal patting its wheel.',
    'The tiny Ingenuity helicopter lifting off from red dust, its blades spinning, the big Perseverance rover watching.',
    'A blue sunset over Mars, and back home Rascal’s robot car rolling over the sand on wide wheels, the child cheering.',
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
      ask: 'Mars has a giant volcano and a giant canyon. Which should {name} explore: up the volcano, or down the canyon?',
      options: [
        {
          icon: '🌋',
          label: 'Up the volcano',
          line: '{name} hikes up the gentle volcano. From the top, Mars stretches out red and wide.',
        },
        {
          icon: '🏜️',
          label: 'Down the canyon',
          line: '{name} peeks down the canyon. It goes on and on. “Echo!” says Rascal.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Rascal wants to fix his robot car. What should {name} suggest: wider wheels, or a little helicopter?',
      options: [
        {
          icon: '🛞',
          label: 'Wider wheels',
          line: '“Wider wheels, like a rover!” says {name}. Rascal’s eyes light up.',
        },
        {
          icon: '🚁',
          label: 'A helicopter',
          line: '“A helicopter, like Ingenuity!” says {name}. “Wheels first,” says Rascal. “Then flying!”',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['talks-to-reader', 'oops-to-wow', 'you-can-be'],
} satisfies StarterStory;
