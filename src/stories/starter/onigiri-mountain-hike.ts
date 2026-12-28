import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Little rice ball.',
  'Up the mountain.',
  'Kororin! Roll!',
  'The mice cheer!',
  'See the sun?',
  '{name} says, “Together!”',
  'Step, step, step.',
  'Bow. Clap, clap.',
  'Lights below.',
  'Step, breathe, step.',
  'The sun!',
  'You did it.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hello, little rice ball. Grandma made you this morning with her warm hands. She gave you a little green coat made of seaweed.',
  '{name} and Grandpa are going up a mountain today. They put you in their lunch bag, so you get to go too!',
  'You looked out of the bag. It was so pretty that you leaned out too far! Roll, roll, roll! You went right down a hole.',
  'Little mice live in the hole. They were so happy to see you! They danced around you and cheered, “A rice ball rolled in, what fun!”',
  '“Do you know what’s at the top of the mountain?” asked the mice. “You can see the sun come up!” You had never seen that.',
  '“But I’m so small,” you said. “And the mountain is so big.” {name} found you in the hole. “We’ll go together,” said {name}.',
  '{name} carried you up and up, on old stone steps. The trees were so tall! “It’s only five more minutes,” said Grandpa. He says that every time!',
  'You came to a red gate. It’s a special, quiet place. {name} bowed and clapped two times to say hello.',
  'At night, you slept in a little wooden house on the mountain. Far, far below, you could see the lights of the town.',
  'You all got up when it was still dark. The last steps were very hard. Take a step. Take a breath. Take a step.',
  'Then the sky turned pink and gold. And up came the sun! It was big and round and red. You did it! You saw the sun come up!',
  'Little rice ball, you’re very small. But you went all the way to the top of a big, big mountain.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Little rice ball, you were made this morning by Grandma’s warm hands, pressed into a triangle and wrapped in a jacket of seaweed.',
  'Inside you was a red pickled plum, like a tiny hidden sun. You rode up the mountain in {name}’s picnic bag.',
  'You peeked out at the view. You were so excited that you rolled. Kororin, kororin! Down the slope and into a hole.',
  'Down below, in a cozy burrow, tiny mice danced around you and cheered, “Kororin, sutton-ton! A rice ball rolled in, what fun!”',
  '{name} knelt by the hole and listened. “Climb all the way to the very top,” squeaked the oldest mouse. “Then you can watch the sun come up.”',
  'You had never seen the sun come up. “But I’m so small,” you said, “and the mountain is so big.” “We’ll go together,” said {name}.',
  'Up mossy stone steps you went, under cedar trees as tall as towers. “Only five more minutes,” said Grandpa at every bend.',
  'You came to a little shrine with a red gate, a quiet and special place. {name} bowed twice, clapped twice and bowed once more. A bell rang softly.',
  'That night you rested in a wooden mountain hut. Far below, the town lights twinkled like spilled rice. You almost rolled with joy.',
  'Before dawn, the last steps were steep and cold. Step, breathe, step. “Only five more minutes,” said Grandpa. And this time, it was true.',
  'The sky turned pink, then gold. And up came the sun, round and red, just like the little plum inside you! This time you did not roll. You glowed.',
  'Little rice ball, you are small, and you climbed a mountain. Far below, in their burrow, the mice were still cheering for you.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Little rice ball, you were made this morning by Grandma’s warm, wet hands, pressed into a neat triangle and wrapped in a crisp jacket of dark green seaweed.',
  'Inside you, right in your middle, was a red pickled plum, sour and bright, like a tiny hidden sun. You rode up the mountain in {name}’s picnic bag, bump, bump, bump.',
  'At the picnic rock you peeked out at the view. You were so excited that you did what you always do when you are excited. You rolled. Kororin, kororin! Down the slope and into a hole.',
  'Down below, in a cozy burrow lit by acorn lamps, tiny mice danced around you in a ring and cheered, “Kororin, sutton-ton! A rice ball rolled in, what fun!”',
  '{name} knelt by the hole and listened to the happy cheers. “From the very top of the mountain,” squeaked the oldest mouse, “you can watch the sun come up.”',
  'You had never seen the sun come up. Not once. “But I’m so small,” you whispered, “and the mountain is so big.” “Then we’ll go together,” said {name}, “one step at a time.”',
  'Up mossy stone steps you went, under cedar trees as tall as towers. Hikers passed and called “Konnichiwa!” “Only five more minutes,” said Grandpa at every single bend.',
  'At a little shrine with a bright red gate, {name} bowed twice, clapped twice and bowed once more, the way people do at shrines in Japan. A bell rang softly in the wind.',
  'That night you rested in a wooden mountain hut. Far, far below, the town lights twinkled like spilled grains of rice. You were so happy you almost rolled right off the windowsill.',
  'Before dawn, in the cold and the dark, the last steps were the steepest. Step, breathe, step. “Only five more minutes,” said Grandpa. And this time, it was true.',
  'The sky turned pink, then orange, then gold. And the sun rose, round and red, just like the little plum inside you. You were very excited. But you did not roll. You glowed.',
  'Little rice ball, you are small, and you climbed a whole mountain. Grandpa said “Good morning” to the sun. And far below, in their burrow, the mice were still cheering for you.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Little rice ball, you were made this morning by Grandma’s warm, wet hands, pressed into a neat triangle and wrapped in a crisp jacket of dark green seaweed, called nori.',
  'Inside you, right in your middle, was a red pickled plum, sour and bright, like a tiny hidden sun. You rode up the mountain in {name}’s picnic bag, bump, bump, bump, past fields and a slow little stream.',
  'At the picnic rock you peeked out at the view. You were so excited that you did what you always do when you are excited. You rolled. Kororin, kororin! Down the grassy slope and into a hole.',
  'Down below, in a cozy burrow lit by acorn lamps, tiny mice danced around you in a ring and cheered, “Kororin, sutton-ton! A rice ball rolled in, what fun!” They had never had such a round guest.',
  '{name} knelt by the hole and listened to the happy cheers. “From the very top of the mountain,” squeaked the oldest mouse, wiggling her whiskers, “you can watch the sun come up.”',
  'You had never seen the sun come up. Not once. “But I’m so small,” you whispered, “and the mountain is so big.” “Then we’ll go together,” said {name}, “one step at a time.”',
  'Up mossy stone steps you went, under cedar trees as tall as towers. Hikers passed and called “Konnichiwa!” which means hello. “Only five more minutes,” said Grandpa at every single bend.',
  'At a little shrine with a bright red gate, {name} bowed twice, clapped twice and bowed once more, the way people do at shrines in Japan. A bell rang softly in the wind, like a hello from the mountain.',
  'That night you rested in a wooden mountain hut. Far, far below, the town lights twinkled like spilled grains of rice. You were so happy you almost rolled right off the windowsill. Almost.',
  'Before dawn, in the cold and the dark, the last steps were the steepest of all. Step, breathe, step. Your seaweed jacket shivered. “Only five more minutes,” said Grandpa. And this time, it was true.',
  'The sky turned pink, then orange, then gold. And the sun rose, round and red, just like the little plum inside you. You were very, very excited. But you did not roll. You stayed, and you glowed.',
  'Little rice ball, you are small, and you climbed a whole mountain. Grandpa said “Ohayō, good morning” to the sun. And far below, in their burrow, the mice were still cheering for you.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Little rice ball, you were made this morning by Grandma’s warm, wet hands, pressed into a neat triangle and wrapped in a crisp jacket of dark green seaweed, called nori. She hummed while she made you, so you began the day with a song.',
  'Inside you, right in your middle, was a red pickled plum, sour and bright, like a tiny hidden sun. You rode up the mountain in {name}’s picnic bag, bump, bump, bump, past rice fields and a slow little stream full of clouds.',
  'At the picnic rock you peeked out at the view, at all the green folds of the hills. You were so excited that you did what you always do when you are excited. You rolled. Kororin, kororin! Down the grassy slope and into a hole.',
  'Down below, in a cozy burrow lit by acorn lamps, tiny mice danced around you in a ring and cheered, “Kororin, sutton-ton! A rice ball rolled in, what fun!” They had never had such a round, polite guest.',
  '{name} knelt by the hole and listened to the happy cheers drifting up from the dark. “From the very top of the mountain,” squeaked the oldest mouse, wiggling her silver whiskers, “you can watch the sun come up.”',
  'You had never seen the sun come up. Not once in your whole short life. “But I’m so small,” you whispered, “and the mountain is so very big.” “Then we’ll go together,” said {name}, “one step at a time.”',
  'Up mossy stone steps you went, under cedar trees as tall as towers, older than anyone could remember. Hikers passed and called “Konnichiwa!” which means hello. “Only five more minutes,” said Grandpa at every single bend.',
  'At a little shrine with a bright red gate, {name} bowed twice, clapped twice and bowed once more, the way people do at shrines in Japan. A bell rang softly in the wind, like a hello from the mountain itself.',
  'That night you rested in a wooden mountain hut with paper lanterns and warm tea for the grown-ups. Far, far below, the town lights twinkled like spilled grains of rice. You were so happy you almost rolled right off the windowsill. Almost.',
  'Before dawn, in the cold and the dark, the last steps were the steepest of all. Step, breathe, step. Your seaweed jacket shivered, and the stars felt close enough to touch. “Only five more minutes,” said Grandpa. And this time, it was true.',
  'The sky turned pink, then orange, then gold. And the sun rose, round and red, just like the little plum hidden inside you. You were very, very excited. But you did not roll, not one bit. You stayed right where you were, and you glowed.',
  'Little rice ball, you are small, and you climbed a whole mountain to meet the morning. Grandpa said “Ohayō, good morning” to the sun. And far below, in their burrow, the mice were still cheering for you.',
];

export default {
  id: 'onigiri-mountain-hike',
  title: 'The Rice Ball Who Climbed a Mountain',
  mood: 'daytime',
  genre: 'cultures',
  voice: 'tender-lyrical',
  touches: ['silly-food', 'you-can-be'],
  blurb:
    'A little rice ball rolls out of {name}’s picnic bag and into a singing mouse burrow, then climbs a whole mountain in Japan with {name} to see the sun come up.',
  lesson: 'Being small never stops you from going high, one step at a time.',
  artStyle:
    'Soft, luminous watercolor and ink-wash picture-book art with gentle grainy paper and loose brush lines, quiet and full of air, like a hand-painted scroll. Misty green mountains in layers, tall dark cedars, mossy stone steps, a little shrine with a red gate and a hanging bell, a wooden mountain hut with paper lanterns, and a dawn sky melting from violet to pink to gold. The rice ball is a small white triangle with a dark green seaweed jacket, a speck of red plum peeking from its middle, round dot eyes and rosy cheeks. The mice are tiny and brown with pink ears and acorn-cap lamps. Grandpa is slim with a walking stick, a grey beard and a straw hat. Palette: moss green, rice white, plum red and sunrise gold. Calm, wondering and warm.',
  scenes: [
    'Grandma’s hands pressing a rice ball into a triangle, nori jacket ready.',
    'The rice ball peeking out of the child’s picnic bag on the mountain path.',
    'The rice ball rolling down a grassy slope toward a little hole.',
    'A cozy mouse burrow with acorn lamps, mice dancing in a ring around the rice ball.',
    'The child kneeling by the hole, listening; an old mouse pointing up the mountain.',
    'The tiny rice ball looking up at the huge mountain, the child smiling beside it.',
    'Mossy stone steps under giant cedars; Grandpa holding up five fingers.',
    'A small shrine with a red gate; the child bowing, a bell swinging.',
    'A wooden mountain hut at night; town lights far below like spilled rice.',
    'Climbing the last steep steps in the cold blue dark under close stars.',
    'Sunrise at the summit, the sun round and red like a plum, the rice ball glowing.',
    'Grandpa greeting the sun; far below, the mice still singing in their burrow.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'How should {name} carry the little rice ball up the mountain?',
      options: [
        {
          icon: '🤲',
          label: 'In two hands',
          line: 'So {name} held you in two warm hands, like a nest.',
        },
        {
          icon: '👕',
          label: 'In a front pocket',
          line: 'So {name} tucked you in a front pocket, your seaweed peeking out.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'It is cold near the top. How should {name} keep the rice ball warm?',
      options: [
        {
          icon: '🧣',
          label: 'A soft cloth',
          line: '{name} wrapped you in a soft cloth printed with blue waves.',
        },
        {
          icon: '🧤',
          label: 'A woolly mitten',
          line: '{name} tucked you inside a woolly mitten, snug as a bun.',
        },
      ],
    },
  ],
} satisfies StarterStory;
