import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Blink. Blink. Lights!',
  'Shh, {name}. Shh… wag, wag! Luna!',
  'Fallen stars? No.',
  'Low lights. Flying lights.',
  'A bug! Glowing!',
  'Blink, blink, pause.',
  'Glooow… a different one.',
  'They’re talking!',
  'Shh. Wag, wag! Oops.',
  'Blink, blink! Hello!',
  'Case closed. Shh.',
  'Wag… wag… Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'In Foxglove Meadow, tiny lights blink on and off. A case!',
  'Detectives {name} and Luna tiptoe out. Rule one: be quiet. Wag, wag, goes Luna.',
  'Are they fallen stars? Luna looks up. The stars are all there.',
  'Clue one: the lights are low. They float over the grass.',
  'One lands on {name}’s finger. A little bug, glowing at the end!',
  'Clue two: it blinks a pattern. Blink, blink, pause. Blink, blink, pause.',
  'Clue three: other lights go glooow… pause. A different pattern!',
  '“They’re fireflies,” whispers {name}. “And they’re talking to each other!”',
  'Shh. Everyone waits, very still. But Luna’s tail goes wag, wag! Twinkle, twinkle!',
  'Down in the grass, a light blinks back. Blink, blink! It likes the wags!',
  'Case closed, very softly. They watch, and they don’t catch.',
  'Back in bed, Luna’s tail wags slower. Wag… wag… Goodnight, little lights.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Late at night, in Foxglove Meadow behind the house, tiny lights blink on and off. Blink. Blink. A case!',
  'Detectives {name} and Luna the star pup tiptoe out in pajamas. Rule one: be quiet. But Luna’s tail wags when she’s excited, and her star twinkles.',
  'Guess number one: fallen stars? Luna looks up and counts. No, every star is still in its place.',
  'Clue number one: the lights are low, just over the grass. And they move. They float and drift. They fly.',
  'One lands on {name}’s finger. Shh. It’s a little beetle, and the end of its body is glowing, soft and green-gold.',
  'Clue number two: it doesn’t blink just any old way. It goes blink, blink, pause. Blink, blink, pause.',
  'Clue number three: over by the stream, other lights go glooow… pause. Glooow… pause. A different pattern!',
  '“They’re fireflies,” whispers {name}. “Each kind has its own pattern. They’re talking to each other with light!”',
  'Shh. Everyone waits, very still. But Luna is SO excited. Wag! Wag! Her star twinkles with every wag.',
  'Down in the grass, one tiny light blinks back. Blink, blink! The firefly is answering Luna’s wags! Hello, firefly.',
  'Case closed, in a whisper. Fireflies are for watching, not catching. So they watch, and the meadow glows.',
  'Back in bed, the fireflies blink through the window. Luna’s tail wags slower and slower. Wag… wag… Goodnight, little lights. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Late at night, in Foxglove Meadow behind the house, tiny lights blink on and off between the tall grasses. Blink. Blink. Somebody has to look into it. A case!',
  'Detectives {name} and Luna the star pup tiptoe out in pajamas and slippers. Night detectives have one rule: be very, very quiet. Uh-oh. When Luna gets excited, her tail wags and her star twinkles.',
  'Guess number one: fallen stars? Luna tips her head back and counts the sky. No. Every star is still in its place. Cross that one out, softly.',
  'Clue number one: the lights are low, just over the tops of the grass. And they move. They float and drift and bob. These lights can fly.',
  'One lands on {name}’s finger, light as a whisper. It’s a little beetle, and the end of its body is glowing soft green-gold. Is it hot? No. Not even warm.',
  'Clue number two: it doesn’t blink just any old way. It goes blink, blink, pause. Blink, blink, pause. Like a tiny lighthouse with a secret.',
  'Clue number three: over by the stream, other lights do something else. Glooow… pause. Glooow… pause. A long, slow glow. A completely different pattern!',
  '“They’re fireflies,” whispers {name}. “And each kind has its own pattern. They’re talking to each other with light!” Luna’s ears go up. Could they talk back?',
  'Shh. Now everyone waits, very still. The grass is cool and damp. But Luna is SO excited. Wag! Wag! And with every wag, the star on her collar twinkles.',
  'Down in the grass, one tiny light blinks back. Blink, blink! Twinkle, twinkle, goes Luna’s star. Blink, blink, says the firefly. It thinks the wags are hello!',
  'Case closed, in a whisper. Fireflies are for watching, not for catching. So they lie back in the grass and watch, and the whole meadow glows.',
  'Back in bed, {name} can still see them through the window, blinking slower and slower. Luna curls up, and her tail wags slower too. Wag… wag… Goodnight, little lights.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Late at night, in Foxglove Meadow behind the house, tiny lights blink on and off between the tall grasses. Blink. Blink. Nobody else is awake to see. Somebody has to look into it. A case!',
  'Detectives {name} and Luna the star pup tiptoe out in pajamas and slippers. Night detectives have one rule, the most important rule of all: be very, very quiet. Uh-oh. When Luna gets excited, her tail wags and her star twinkles.',
  'Guess number one: fallen stars? Luna tips her head back and counts the whole sky, slowly. No. Every star is still in its place. Cross that one out, softly.',
  'Clue number one: the lights are low, just over the feathery tops of the grass. And they move. They float and drift and bob along. Whatever these are, they can fly.',
  'One lands on {name}’s finger, light as a whisper. It’s a little beetle, and the end of its body is glowing soft green-gold. Is it hot? No. Firefly light isn’t even warm.',
  'Clue number two: it doesn’t blink just any old way. It goes blink, blink, pause. Blink, blink, pause. Every time, the same. Like a tiny lighthouse sending a secret.',
  'Clue number three: over by the stream, other lights do something else. Glooow… pause. Glooow… pause. A long, slow glow, like someone humming. A completely different pattern!',
  '“They’re fireflies,” whispers {name}. “And each kind has its very own pattern. They’re talking to each other with light!” Luna’s ears go up. Could they say something back?',
  'Shh. Now everyone waits, very still. The grass is cool and damp with dew. A cricket chirps once, then stops. But Luna is SO excited. Wag! Wag! And with every wag, the star on her collar twinkles.',
  'Down in the grass, one tiny light blinks back. Blink, blink! Twinkle, twinkle, goes Luna’s star. Blink, blink, says the firefly. It thinks Luna’s wags are hello! Hello, little one. Hello.',
  'Case closed, in the softest whisper. Fireflies are for watching, not for catching. So they lie back in the grass and watch, and the whole meadow glows like a quiet party.',
  'Back in bed, {name} can still see them through the window, blinking slower and slower. Luna curls up at the foot of the bed, and her tail wags slower too. Wag… wag… Goodnight, little lights.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Late at night, in Foxglove Meadow behind the house, tiny lights blink on and off between the tall grasses. Blink. Blink. The owls are busy and nobody else is awake to see. Somebody has to look into it. A case!',
  'Detectives {name} and Luna the star pup tiptoe out in pajamas and slippers, past the sleeping wheelbarrow and the gate that squeaks. Night detectives have one rule: be very, very quiet. Uh-oh. When Luna gets excited, her tail wags and her star twinkles.',
  'Guess number one: fallen stars? Luna tips her head back and counts the whole sky, slowly, the way star pups do. No. Every star is still in its place. Cross that guess out, softly.',
  'Clue number one: the lights are low, just over the feathery tops of the grass, where no star would ever go. And they move. They float and drift and bob along. Whatever these are, they can fly.',
  'One lands on {name}’s finger, light as a whisper. It’s a little beetle, and the end of its body is glowing a soft green-gold. Is it hot? No. Firefly light is a cool light. It isn’t even warm.',
  'Clue number two: it doesn’t blink just any old way. It goes blink, blink, pause. Blink, blink, pause. Every single time, the same. Like a tiny lighthouse sending a secret message across the dark.',
  'Clue number three: over by the stream, other lights do something else. Glooow… pause. Glooow… pause. A long, slow glow, like someone humming a low note. A completely different pattern, from a different kind of firefly!',
  '“They’re fireflies,” whispers {name}. “And each kind has its very own pattern, so they can find each other. They’re talking with light!” Luna’s ears go straight up. Could they say something back?',
  'Shh. Now everyone waits, very still. The grass is cool and damp with dew. A cricket chirps once, then stops, as if it wants to listen too. But Luna is SO excited. Wag! Wag! And with every wag, the star on her collar twinkles.',
  'Down in the grass, one tiny light blinks back. Blink, blink! Twinkle, twinkle, goes Luna’s star. Blink, blink, says the firefly. Fireflies resting in the grass often answer the ones above, and this one thinks Luna’s wags are hello!',
  'Case closed, in the softest whisper there is. Fireflies are for watching, not for catching, so they can keep talking. So the detectives lie back in the grass and watch, and the whole meadow glows like a quiet party.',
  'Back in bed, {name} can still see them through the window, blinking slower and slower, farther and farther away. Luna curls up at the foot of the bed, and her tail wags slower too. Wag… wag… and then, still. Goodnight, little lights.',
];

export default {
  id: 'case-of-the-midnight-lights',
  title: 'The Case of the Midnight Lights',
  mood: 'bedtime',
  genre: 'mysteries',
  voice: 'case-file',
  touches: ['animal-detectives', 'slow-down'],
  blurb:
    'Tiny lights are blinking in the meadow after dark. Night detectives {name} and Luna follow the clues in a whisper, and learn how fireflies talk with light.',
  lesson: 'When you slow down and stay quiet, the world tells you its secrets.',
  artStyle:
    'Hushed, glowing nighttime picture-book art in deep ink-and-watercolor washes on rough paper: an indigo meadow of tall feathery grasses and seed heads, a crooked wooden gate, a small stream with stepping stones, a farmhouse window with a warm lamp far behind. Fireflies are tiny honest beetles with soft green-gold glowing tails, drawn simply and kindly, their blinks shown as small dotted trails of light. Detective notes appear as faint chalky handwriting floating in the dark. The child wears striped pajamas and slippers; Luna the star pup is a small silver-blue puppy with a softly glowing star on her collar that twinkles every time her tail wags. Calm, cozy, slow and quiet, nothing scary; the colors get darker and softer as the book goes on.',
  scenes: [
    'A dark meadow of tall grass with tiny lights blinking, a house window behind.',
    'The child and Luna tiptoeing out through a crooked gate in pajamas.',
    'Luna looking up, counting a sky full of stars.',
    'Small lights floating low over the tops of the grass.',
    'A tiny glowing beetle resting on the child’s finger.',
    'A dotted light trail: blink, blink, pause.',
    'Long slow glows over a little stream.',
    'The child whispering to Luna, Luna’s ears up.',
    'Everyone lying still in the dewy grass, a cricket on a stem.',
    'A small light in the grass blinking back toward the child.',
    'The child and Luna lying back, the whole meadow softly glowing.',
    'The child asleep in bed, fireflies far off through the window, Luna curled up.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'What should {name} wear on the night case: soft slippers, or rain boots?',
      options: [
        {
          icon: '🥿',
          label: 'Soft slippers',
          line: '{name} wears soft slippers, quiet as a moth.',
        },
        {
          icon: '🥾',
          label: 'Rain boots',
          line: '{name} wears rain boots for the wet, dewy grass.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} say hello to the fireflies: with a flashlight, or with Luna’s star?',
      options: [
        {
          icon: '🔦',
          label: 'A flashlight',
          line: '{name} clicks a little flashlight: blink, blink, pause.',
        },
        {
          icon: '⭐',
          label: 'Luna’s star',
          line: '{name} cups a hand over Luna’s star, then opens it: blink, blink, pause.',
        },
      ],
    },
  ],
} satisfies StarterStory;
