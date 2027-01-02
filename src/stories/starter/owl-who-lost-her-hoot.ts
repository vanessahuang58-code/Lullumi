import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Orla wakes. No hoot!',
  '{name} and Luna help.',
  'Chirp, chirp. Not you!',
  'Flutter. Not you!',
  'A soft grey feather.',
  'Shhh. Not you!',
  'Hoooo? Just wind.',
  'A hollow log!',
  'Listen… hoo… hoo…',
  'There it is!',
  'Hoo-hoo! Hooray!',
  'Hoo. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Orla is an old owl. She wakes up and opens her beak to say “Hoo!” But no sound comes out! Her hoot is gone!',
  '“I had my hoot when the sun went down,” says Orla in a tiny voice. “Now I can’t find it!” {name} and Luna the star pup will help her look.',
  'They hear the crickets. Chirp, chirp! Is that Orla’s hoot? No! That’s not it.',
  'Some moths fly by. “We heard a hoot tonight!” they say. “It went around and around, like it was inside something.”',
  '{name} finds a soft grey feather on the path. It’s Orla’s feather! That means Orla came this way tonight.',
  'They come to the river. “Shhh,” goes the water. Is that Orla’s hoot? No! That’s not it.',
  '“Hoooo!” “I found it!” says Luna. But it’s just the wind. It’s blowing into a tall plant that’s empty inside, and that makes a sound.',
  '{name} thinks. The moths said that the hoot went around inside something. What is big and empty inside?',
  'There’s an old log under the trees! It has a big hole inside it. {name} and Luna listen. Hoo, hoo! The hoot is in there!',
  '“Now I remember!” says Orla. “I used to sing to my babies in this log. I came back tonight to sing again, and I left my hoot here!”',
  'Orla puts her head in the log and takes a big breath. In goes the hoot! “HOO-HOO!” Her hoot is back!',
  'Then Orla sings a soft song for {name}. Hoo, hoo. {name} lies down and looks at the stars. Goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Old owl Orla woke up, fluffed her feathers and opened her beak. But out came… nothing. Her hoot was gone!',
  '“I’m always losing things,” sighed Orla. “I sang at sunset. I think.” So {name} and Luna began the search.',
  'The crickets chirped, rubbing their wings together. Is that Orla’s hoot? “Hoo… hoo? No, no. That’s not you!”',
  'The moths fluttered close. “We have ears on our bodies,” they said. “We heard a hoot at sunset, going round and round.”',
  'On the mossy path, {name} found a soft grey feather. Its edges were fuzzy, so owls fly without a sound. Orla came this way!',
  'The river whispered, “Shhh, shhh.” Is that Orla’s hoot? “Hoo… hoo? No, no. That’s not you!”',
  'By the water, a reed went “hoooo!” “I found it!” cried Luna. But it was only the wind, blowing across the hollow reed.',
  '{name} thought hard. A hoot at sunset. Round and round, like in something hollow. Near the birches. What could it be? A sound can go round and round inside something hollow, because it bounces off the walls.',
  'The old fallen log under the birches! {name} and Luna knelt down and listened. Hoo… hoo… It was echoing inside!',
  '“Oh!” said Orla. “I sang my owlets to sleep in this log, long ago. I came back at sunset to remember… and forgot my hoot!” That’s the hoot the moths heard.',
  'Orla leaned in and breathed in slowly. The hoot came home. “HOO-HOO!” Case closed!',
  'Then Orla hooted a soft song, softer and softer, and {name} curled up under the stars. Hoo. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In the hush of the night wood, old owl Orla woke up, fluffed her feathers, opened her beak and… nothing came out. Not one hoo. Her hoot was gone!',
  '“I’m always losing things,” sighed Orla. “Last week it was my favorite pine cone. It was under my wing.” {name} and Luna looked at each other. A mystery!',
  'The crickets were chirping, rubbing their wings together to make music. Is that Orla’s hoot? “Hoo… hoo? No, no. That’s not you!” But the crickets had seen a hoot fly toward the birches.',
  'Pale moths fluttered by. “We have tiny ears on our bodies,” they said, “for hearing bats. And at sunset we heard a hoot going round and round, like inside something.”',
  'On the mossy path, {name} found a soft grey feather. Its edges were fringed and fuzzy, which is why owls can fly without a sound. Orla had come this way!',
  'Down by the river, the water was whispering, “Shhh, shhh.” Is that Orla’s hoot? “Hoo… hoo? No, no. That’s not you!” Luna bounced. “I know where it is! I know!”',
  'A tall reed went “hoooo.” “Found it!” cried Luna. Orla listened, head tilted. But it was only the wind blowing across the hollow reed, like breath across a bottle. A wrong guess.',
  '{name} thought hard. A hoot at sunset. Going toward the birches. Round and round, like inside something hollow. What was hollow, under the birches?',
  'The old fallen log! {name} and Luna knelt on the moss and listened. Very faint, from deep inside: hoo… hoo… The hoot had been echoing there all along.',
  '“Oh!” said Orla softly. “I sang my owlets to sleep in this log, long ago. They’ve all grown and flown. I came at sunset to remember them, and I left my hoot behind.”',
  'Orla leaned into the log and breathed in, slow and deep. The hoot came home to her, warm and round. “HOO-HOO!” Case closed.',
  'Then Orla sang the old log lullaby, the one for her owlets, for {name}. Hoo… hoo… softer and softer, until the whole wood was asleep. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In the hush of the night wood, old owl Orla woke up in her tree. She fluffed her feathers, she blinked at the moon, she opened her beak for a hoot… and nothing came out. Not one hoo. Her hoot was gone!',
  '“I’m always losing things,” sighed Orla. “Last week it was my favorite pine cone. It was under my wing the whole time.” {name} and Luna looked at each other. This was a mystery.',
  'The crickets were chirping, rubbing their wings together to make their music. Is that Orla’s hoot? “Hoo… hoo? No, no. That’s not you!” But the crickets had seen a hoot drift toward the birches.',
  'Pale moths fluttered by like falling petals. “We have tiny ears on our bodies,” they said, “for hearing bats. And at sunset we heard a hoot going round and round, as if it were inside something.”',
  'On the mossy path, {name} found a soft grey feather. Its edges were fringed and fuzzy, like the end of a paintbrush. That is why owls can fly without a sound. Orla had come this way!',
  'Down by the river, the water was whispering, “Shhh, shhh,” to the stones. Is that Orla’s hoot? “Hoo… hoo? No, no. That’s not you!” Luna bounced. “I know where it is! I know! I know!”',
  'A tall reed went “hoooo.” “Found it!” cried Luna. Orla tilted her head and listened. But it was only the wind blowing across the hollow reed, like breath across a bottle. A wrong guess. Luna’s ears drooped.',
  '{name} thought very hard. A hoot at sunset. Going toward the birches. Round and round, as if inside something hollow. And Orla had come this way… What was hollow, under the birches?',
  'The old fallen log! {name} and Luna knelt on the moss and listened. Very faint, from deep inside: hoo… hoo… The hoot had been echoing round and round in there all along.',
  '“Oh,” said Orla softly. “I sang my owlets to sleep in this log, long ago. They’ve all grown and flown now. I came at sunset to remember them, and I sang, and I left my hoot behind.”',
  'Orla leaned into the log and breathed in, slow and deep. The hoot came home to her, warm and round as an egg. “HOO-HOO!” The crickets clapped their wings. Case closed.',
  'Then Orla sang the old log lullaby, the one for her owlets, for {name}. Hoo… hoo… softer and softer, slower and slower, until the moths settled, the river hushed, and the whole wood was asleep. Goodnight.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In the hush of the night wood, old owl Orla woke up in her tree. She fluffed her feathers, she blinked at the moon, she opened her beak for a good evening hoot… and nothing came out. Not one hoo. Not even half a hoo. Her hoot was gone!',
  '“I’m always losing things,” sighed Orla. “Last week it was my favorite pine cone. It was under my wing the whole time.” She checked under her wing. Just in case. No hoot. {name} and Luna looked at each other. This was a mystery.',
  'The crickets were chirping, rubbing their wings together to make their music, and they insisted on playing the whole song first. Is that Orla’s hoot? “Hoo… hoo? No, no. That’s not you!” But the crickets had seen a hoot drift toward the birches.',
  'Pale moths fluttered by like falling petals. “We have tiny ears on our bodies,” they explained, “for hearing bats. And at sunset we heard a hoot going round and round, round and round, as if it were inside something.”',
  'On the mossy path, {name} found a soft grey feather. Its edges were fringed and fuzzy, like the end of a paintbrush. That is why owls can fly through the dark without making a sound. Clue number three: Orla had come this way!',
  'Down by the river, the water was whispering, “Shhh, shhh,” to the round stones. Is that Orla’s hoot? “Hoo… hoo? No, no. That’s not you!” Luna bounced on all four paws. “I know where it is! I know! I know!”',
  'A tall reed by the water went “hoooo.” “Found it!” cried Luna. Orla tilted her head and listened. But it was only the wind blowing across the top of the hollow reed, like breath across a bottle. A wrong guess. Luna’s ears drooped.',
  '{name} thought very hard, counting the clues. A hoot at sunset. Going toward the birches. Round and round, as if inside something hollow. A feather on the path that led this way… What was hollow, under the birches?',
  'The old fallen log! {name} and Luna knelt on the cool moss and listened. Very faint, from somewhere deep inside: hoo… hoo… The hoot had been echoing round and round in there, all this time, waiting to be found.',
  '“Oh,” said Orla softly. “I sang my owlets to sleep in this log, long ago. They’ve all grown and flown now. I came at sunset to remember them, and I sang, and I sang… and then I went home and left my hoot behind.”',
  'Orla leaned into the log and breathed in, slow and deep. The hoot came home to her, warm and round as an egg. “HOO-HOO!” The crickets clapped their wings. The moths did a loop. Luna said, “I knew it,” which wasn’t quite true. Case closed.',
  'Then Orla sang the old log lullaby, the one for her owlets, for {name}. Hoo… hoo… softer and softer, slower and slower, until the moths settled, the crickets hushed, the river slept, and the whole wood was still. Hoo. Goodnight.',
];

export default {
  id: 'owl-who-lost-her-hoot',
  title: 'The Owl Who Lost Her Hoot',
  mood: 'bedtime',
  genre: 'mysteries',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'animal-detectives'],
  blurb:
    'Forgetful old Orla wakes up and her hoot is gone! {name} and Luna follow clues through the night wood, asking the crickets, the moths and the river, until a soft echo gives the secret away.',
  lesson: 'Careful clues and gentle listening find what rushing guesses miss.',
  artStyle:
    'Hushed moonlit picture-book art in soft pastel chalk on deep navy paper, with glowing edges and velvety shadows: a night wood of silver birches, mossy paths, a slow river with round stones and tall reeds, an old hollow fallen log under the birches. Orla is a round, elderly tawny owl with big amber eyes, ruffled ear tufts and a shawl of soft speckled feathers; Luna is a small grey wolf pup with a glowing gold star on her head who lights the way. Tiny crickets with fiddle-like wings, pale cream moths, one grey fringed feather glowing on the path. Sound words drawn as faint swirls that fade to nothing. Gentle, cozy and calm, never spooky.',
  scenes: [
    'Orla in her tree under the moon, beak open, no hoot coming out.',
    '{name} and Luna beneath the tree, Orla checking under her wing.',
    'Crickets on a mossy stump, playing their wing music.',
    'Pale moths fluttering in Luna’s glow, pointing the way.',
    '{name} holding up a soft grey fringed feather on the mossy path.',
    'The whispering river with round stones; Luna bouncing.',
    'A tall hollow reed swaying in the wind; Luna’s ears drooping.',
    '{name} thinking, clue pictures floating like little moons.',
    '{name} and Luna kneeling by the old hollow log, listening.',
    'Orla remembering her three fluffy owlets in the log long ago.',
    'Orla leaning into the log; a warm round HOO-HOO floating out.',
    '{name} asleep under the birches as Orla sings softly.',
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
      ask: 'Where should {name} and Luna look first: up in the treetops, or down the mossy path?',
      options: [
        {
          icon: '🌳',
          label: 'Up in the treetops',
          line: '{name} and Luna peek up in the treetops. Only leaves.',
        },
        {
          icon: '🍃',
          label: 'Down the path',
          line: '{name} and Luna tiptoe down the mossy path.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} listen for the hoot: ear to the ground, or eyes closed tight?',
      options: [
        {
          icon: '👂',
          label: 'Ear to the ground',
          line: '{name} lies down, one ear to the cool moss.',
        },
        {
          icon: '😌',
          label: 'Eyes closed',
          line: '{name} closes both eyes and listens hard.',
        },
      ],
    },
  ],
} satisfies StarterStory;
