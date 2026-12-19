import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about the Moon, guided by Cheddar the mouse, who is
// sure the Moon is a giant cheese: the Moon is a ball of rock going around
// Earth, shines with borrowed sunlight, changes shape over about a month,
// is covered in craters, was visited by twelve astronauts whose footprints
// are still there, has gentle gravity, pulls the tides, and is made of rock.
//
// Facts checked against: NASA Science, "Earth's Moon: Facts" and "Moon
// Phases" (science.nasa.gov/moon); NASA, "Apollo 11 Mission Overview" and
// "Apollo Moon rocks"; NASA Space Place, "What causes tides?"

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Cheddar. Moon cheese!',
  'The Moon is a rock!',
  'Sunshine on the Moon!',
  'Round, half, thin!',
  'Holes! Like cheese!',
  'People went there!',
  'Footprints! Still there!',
  'Boing! Big jumps!',
  'Splash! The sea moves!',
  'Real cheese with friends, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Cheddar the mouse. The Moon is a giant cheese! I just know it.',
  'The Moon is a big ball of rock. It goes around and around the Earth.',
  'The Moon has no light of its own. It shines because the Sun lights it up.',
  'The Moon seems to change shape: round, half, then a thin smile, all in a month.',
  'The Moon has big round holes called craters. Just like cheese! See?',
  'Long ago, astronauts flew to the Moon in a rocket and walked on it!',
  'Their footprints are still there, because there’s no wind or rain to wipe them away.',
  'On the Moon, you are so light, you can jump really, really high. Boing!',
  'The Moon gently pulls on the sea. That makes the tide go in and out.',
  'Astronauts brought back Moon rocks. Rock, not cheese. Oh. But look, {name}, my friends brought real cheese!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Cheddar the mouse. Look up! The Moon is a giant wheel of cheese. I can almost taste it. Let’s go and find out everything about it. Mostly the cheese part.',
  'The Moon is a big ball of rock. It travels around and around the Earth, once about every month, like a dog circling a park.',
  'The Moon has no light of its own. It shines because sunlight bounces off it, like light off a mirror.',
  'Every night, a little more or less of the Moon is lit up. It goes from a big round full moon, to a half moon, to a thin smile, and back again, in about a month.',
  'The Moon is covered in round holes called craters, made when space rocks crashed into it long ago. Holes! Just like cheese! I knew it!',
  'In 1969, astronauts flew to the Moon in a rocket. Neil Armstrong was the first person ever to step on it. Twelve people have walked there!',
  'The astronauts’ footprints are still on the Moon, because there’s no wind or rain there to wipe them away.',
  'The Moon pulls you down much less than the Earth does. So on the Moon, you could jump about six times higher! Boing!',
  'The Moon gently pulls on Earth’s oceans. That pull helps make the tide go in and out at the beach, twice a day.',
  'The astronauts brought back Moon rocks. Just rock. No cheese at all. My whiskers droop. But look, {name}! My friends made a cheese picnic under the Moon. That’s even better.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Cheddar the mouse. Look up! The Moon is a giant wheel of cheese, round and yellow and just waiting for me. I can almost taste it. Let’s go and find out everything about the Moon. Mostly the cheese part.',
  'The Moon is a big ball of rock, about a quarter as wide as Earth. It travels around and around the Earth, about once a month, and it’s about 239,000 miles away. That’s a long way for a mouse.',
  'The Moon has no light of its own. It shines because sunlight bounces off it, like light off a mirror. So moonlight is really sunlight, taking the long way round.',
  'As the Moon travels around Earth, we see different amounts of its sunny side. It goes from a big round full moon, to a half moon, to a thin crescent smile, to almost nothing, and back again, in about a month. These are called phases.',
  'The Moon is covered in round holes called craters, made when space rocks crashed into it long ago. Some are bigger than whole cities. Holes! Just like Swiss cheese! I knew it!',
  'In 1969, astronauts flew to the Moon in a huge rocket called Saturn V. Neil Armstrong was the first person ever to step on it, and Buzz Aldrin came next. Twelve people have walked on the Moon so far!',
  'The astronauts’ footprints are still there, more than fifty years later, because the Moon has no wind or rain to wipe them away. They also left a flag and some tools.',
  'The Moon pulls you down much less than the Earth does. Its gravity is about one-sixth of ours. So on the Moon, you could jump about six times higher! Astronauts bounced around like kangaroos. Boing!',
  'The Moon gently pulls on Earth’s oceans, making the water bulge a little. As Earth spins, that bulge helps make the tide go in and out at the beach, about twice a day.',
  'The astronauts brought back 842 pounds of Moon rocks. Just rock. Grey, dusty rock. No cheese at all. My whiskers droop. But look, {name}! My friends made a surprise cheese picnic under the Moon. Real cheese, with real friends. That’s even better.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Cheddar the mouse. Look up! The Moon is a giant wheel of cheese, round and yellow and just waiting for me. I’ve been sure of it since I was a tiny mouseling. I can almost taste it. Let’s go and find out everything about the Moon. Mostly the cheese part.',
  'The Moon is a big ball of rock, about a quarter as wide as Earth. It travels around and around the Earth, about once a month, and it’s about 239,000 miles away. That’s a very long way for a mouse with short legs. It has no air to breathe, either.',
  'The Moon has no light of its own. It shines because sunlight bounces off it, like light off a mirror. So moonlight is really sunlight, taking the long way round. And the Moon always shows us the same face, because it spins exactly once each time it goes around us.',
  'As the Moon travels around Earth, we see different amounts of its sunny side. It goes from a big round full moon, to a half moon, to a thin crescent smile, to a dark new moon, and back again, in about twenty-nine and a half days. These are called the Moon’s phases.',
  'The Moon is covered in round holes called craters, made when space rocks crashed into it long ago. Some are bigger than whole cities, and there are hundreds of thousands of them. Holes! Just like Swiss cheese! I knew it! I KNEW it!',
  'In 1969, astronauts flew to the Moon in a huge rocket called Saturn V, as tall as a 36-story building. Neil Armstrong was the first person ever to step on it, and Buzz Aldrin came next. Twelve people have walked on the Moon so far, and more are getting ready to go.',
  'The astronauts’ footprints are still there, more than fifty years later, because the Moon has no wind or rain to wipe them away. They also left a flag, some tools and a little mirror that scientists still bounce lasers off to measure how far away the Moon is.',
  'The Moon pulls you down much less than the Earth does. Its gravity is about one-sixth of ours. So on the Moon, you would weigh much less, and you could jump about six times higher! The astronauts hopped around like kangaroos. Boing! Boing!',
  'The Moon gently pulls on Earth’s oceans, making the water bulge a little toward it. As Earth spins, that bulge helps make the tide go in and out at the beach, about twice a day. Crabs and seashells know all about it.',
  'The astronauts brought back 842 pounds of Moon rocks and dust. Just rock. Grey, dusty rock. No cheese at all, not even a crumb. My whiskers droop. My tail droops. But look, {name}! My friends made a surprise cheese picnic under the Moon. Real cheese, with real friends. That’s even better than a cheese Moon.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Cheddar the mouse. Look up! The Moon is a giant wheel of cheese, round and yellow and just waiting for me. I’ve been sure of it since I was a tiny mouseling. I have a cracker in my pocket, ready. I can almost taste it. Let’s go and find out everything about the Moon. Mostly the cheese part.',
  'The Moon is a big ball of rock, about a quarter as wide as Earth. It travels around and around the Earth, about once a month, and it’s about 239,000 miles away, which is like going around the whole Earth almost ten times. That’s a very long way for a mouse with short legs. It has no air to breathe, either.',
  'The Moon has no light of its own. It shines because sunlight bounces off it, like light off a mirror. So moonlight is really sunlight, taking the long way round. And the Moon always shows us the same face, because it spins exactly once each time it goes around us. The far side isn’t dark, though. It gets sunshine too!',
  'As the Moon travels around Earth, we see different amounts of its sunny side. It goes from a big round full moon, to a half moon, to a thin crescent smile, to a dark new moon, and back again, in about twenty-nine and a half days. These are called the Moon’s phases, and they gave us the idea of a “month.”',
  'The Moon is covered in round holes called craters, made when space rocks crashed into it long ago. Some are bigger than whole cities, and there are hundreds of thousands of them. The dark patches are old, flat lava plains. Holes! Just like Swiss cheese! I knew it! I KNEW it!',
  'In 1969, astronauts flew to the Moon in a huge rocket called Saturn V, as tall as a 36-story building. Neil Armstrong was the first person ever to step on it, and Buzz Aldrin came next, while Michael Collins circled above. Twelve people have walked on the Moon so far, and new astronauts are getting ready to go back.',
  'The astronauts’ footprints are still there, more than fifty years later, because the Moon has no wind or rain to wipe them away. They also left a flag, some tools and a little mirror that scientists still bounce lasers off, to measure exactly how far away the Moon is. It is drifting away from us by about an inch and a half every year!',
  'The Moon pulls you down much less than the Earth does. Its gravity is about one-sixth of ours. So on the Moon, you would weigh much less, and you could jump about six times higher! The astronauts found that hopping was the easiest way to get around, so they bounced like kangaroos in their big puffy suits. Boing! Boing!',
  'The Moon gently pulls on Earth’s oceans, making the water bulge a little toward it, and on the opposite side too. As Earth spins through those bulges, the tide goes in and out at the beach, about twice a day. Crabs, seashells and sandcastle builders all know about it.',
  'The astronauts brought back 842 pounds of Moon rocks and dust, and scientists are still studying them. Just rock. Grey, dusty, very old rock. No cheese at all, not even a crumb. My whiskers droop. My tail droops. But look, {name}! My friends made a surprise cheese picnic under the Moon. Real cheese, with real friends. Honestly? That’s even better than a cheese Moon.',
];

export default {
  id: 'the-moon-is-not-cheese',
  title: 'The Moon Is Not Cheese (Sorry, Cheddar)',
  mood: 'daytime',
  genre: 'learnSpace',
  blurb:
    'Cheddar the mouse is sure the Moon is a giant cheese, so {name} helps him find out the truth: the Moon is rock, it shines with sunlight, it changes shape every month, its craters look like cheese holes, astronauts left footprints there, and it pulls the tides. Then comes a happy surprise.',
  lesson:
    'True facts: the Moon is a ball of rock about 239,000 miles away that orbits Earth about once a month; it reflects sunlight; its phases repeat about every 29.5 days; craters come from space-rock impacts; Apollo 11 landed in 1969 and 12 astronauts walked there; footprints remain because there is no wind; gravity is about one-sixth of Earth’s; the Moon helps cause tides; astronauts brought back 842 pounds of Moon rock.',
  artStyle:
    'Soft, gentle science picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending at moonrise), with a moonlit palette: cheese yellow, silver grey, soft lavender, deep blue and warm cream, with a little crescent-moon border. Cheddar is a small tan mouse with big round ears, a cream belly and a cracker in his pocket, his whiskers drooping when he is disappointed. The pages show the Moon as a big glowing ball with craters, the Moon circling Earth, sunlight bouncing off the Moon, the Moon’s phases in a row from full to crescent, a close-up of craters, a rocket and astronauts stepping onto the grey Moon, footprints in Moon dust, an astronaut bouncing high, waves of the tide at a beach, and a cheese picnic with friends under the rising Moon. Peaceful.',
  scenes: [
    'Cheddar the mouse pointing up at a big yellow full Moon, licking his lips, a cracker in his pocket; the child giggling.',
    'The grey, rocky Moon circling around the blue Earth on a dotted path, far out in space.',
    'Golden sunbeams bouncing off the Moon and down to Earth like light off a mirror.',
    'The Moon’s phases in a row: full, half, thin crescent smile and dark new moon; the child pointing at one.',
    'A close-up of the Moon’s grey surface full of round craters; Cheddar shouting “Holes! Like cheese!”',
    'A tall rocket on the launch pad, and astronauts in white suits stepping onto the grey Moon with a flag.',
    'Astronaut footprints pressed in grey Moon dust, still there, with Earth hanging in the black sky.',
    'An astronaut bouncing very high over the Moon like a kangaroo; Cheddar bouncing too.',
    'Waves of the tide coming in at a beach at night, the Moon glowing above, a crab on the sand.',
    'Cheddar, the child and friends having a cheese picnic on a hill under the rising Moon, Cheddar smiling again.',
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
      ask: 'Which Moon shape does {name} like best: the big round full moon, or the thin smiley crescent?',
      options: [
        {
          icon: '🌕',
          label: 'Full moon',
          line: '“The big round one!” says {name}. “Like a cheese wheel!” squeaks Cheddar.',
        },
        {
          icon: '🌙',
          label: 'Crescent',
          line: '“The thin smiley one!” says {name}. “Like a cheese slice!” squeaks Cheddar.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'On the Moon, {name} can jump super high! How should {name} jump: a big bunny hop, or a twirly spin?',
      options: [
        {
          icon: '🐰',
          label: 'Bunny hop',
          line: '{name} does a giant bunny hop. Boing! Up, up, and slowly down.',
        },
        {
          icon: '🌀',
          label: 'Twirly spin',
          line: '{name} jumps and spins in the air. Wheee! Slowly, slowly down.',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['talks-to-reader', 'oops-to-wow', 'ask-why'],
} satisfies StarterStory;
