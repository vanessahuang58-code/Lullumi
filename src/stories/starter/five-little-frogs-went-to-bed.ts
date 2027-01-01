import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Five little frogs.',
  'Yawn… plip! Four.',
  'Stretch… plop! Three.',
  'Stars… ploop! Two.',
  'Hum… bloop! One.',
  'One frog. Shiny things!',
  '“Too dark.”',
  '{name} looks. The moon!',
  'Shiniest thing ever!',
  'Plink. None!',
  'Hush, {name}. Hush.',
  'Goodnight, frogs.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s bedtime at the pond. Five little frogs sit on a big green leaf. {name} sits close by, in pajamas.',
  'One little frog yawns. She slips into the water to go to sleep. Plip! Now there are four.',
  'One little frog stretches. He slips into the water to go to sleep. Plop! Now there are three.',
  'One little frog counts the stars. She slips into the water to go to sleep. Ploop! Now there are two.',
  'One little frog hums a song. He slips into the water to go to sleep. Bloop! Now there is one.',
  'There’s only one little frog now. She’s the smallest one of all. She loves shiny things. She has a shiny bead and a paper star.',
  '“It’s too dark down there,” she whispers. She’s scared to go in the water. “I’ll stay up here.”',
  '{name} looks down at the pond. The big, bright moon is shining in the water! It isn’t so dark now.',
  '“Look, little frog,” says {name}. The frog looks down. Ooh! It’s the shiniest thing she has ever seen! She wants to go to it.',
  'So she slips into the water, right by the moon. Plink! Now there are no little frogs. They’re all in bed.',
  'Everything is quiet and still. Then the moon sings one last song, just for {name}.',
  '“All the little frogs have gone to bed. Now it’s your turn, sleepy head. Goodnight, {name}. Sleep tight.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Five little frogs on a lily-pad bed, at the edge of Hushwater Pond. {name} sits on a mossy log in pajamas, listening.',
  'One little frog gives a great big yawn. “I’m sleepy,” she says, and down she goes into the pond-bed. Plip! Now there are four.',
  'One little frog gives a long, slow stretch. “I’m sleepy,” he says, and down he goes. Plop! Now there are three.',
  'One little frog counts the stars, one, two, three. “I’m sleepy,” she says, and down she goes. Ploop! Now there are two.',
  'One little frog hums a sleepy tune. He only knows three notes, hm-hm-hmm. “I’m sleepy,” he says, and down he goes. Bloop! Now there is one.',
  'One little frog on the lily-pad bed, no bigger than a button. She collects shiny things: a bottle cap, a blue bead, one silver paper star.',
  '“It’s too dark down there,” whispers the littlest frog, holding on tight. “I think I’ll stay up here.”',
  'So {name} kneels by the water and looks down. And there, in the pond, floats the round, bright moon.',
  'The littlest frog peeks over the edge. It’s the shiniest thing she has ever seen! And it glows on every sleepy frog below, like a nightlight.',
  'Plink! The littlest frog slips down, the tiniest sound of all. Now there are no little frogs on the lily-pad bed.',
  'The reeds stop swaying. The water goes still. And the moon sings the very last verse, soft and low, just for {name}.',
  '“No little frogs on the lily-pad bed. All tucked in, every sleepy head. Now you too, {name}. Goodnight.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Five little frogs on a lily-pad bed, at the edge of Hushwater Pond, where the reeds grow tall. {name} sits on a mossy log in soft pajamas, listening to the night.',
  'One little frog gives a great big yawn, so wide you can see her pink tongue. “I’m sleepy,” she says, and down she goes into the pond-bed. Plip! Now there are four.',
  'One little frog gives a long, slow stretch, toes spread out like little stars. “I’m sleepy,” he says, and down he goes. Plop! Now there are three.',
  'One little frog counts the stars in the sky, one, two, three, and loses count. “I’m sleepy,” she says, and down she goes. Ploop! Now there are two.',
  'One little frog hums a sleepy tune. He only knows three notes, so he hums them over and over, hm-hm-hmm, like a bumblebee far away. “I’m sleepy,” he says, and down he goes. Bloop! Now there is one.',
  'One little frog on the lily-pad bed. It’s the littlest frog of all, no bigger than a button, and she collects shiny things: a bottle cap, a blue bead and one silver paper star, all lined up on her pad.',
  '“It’s too dark down there,” whispers the littlest frog, holding on tight to the lily pad. “I think I’ll just stay up here, all night long.”',
  'So {name} kneels by the water, very gently, and looks down. And there, in the middle of the pond, floats the round, bright moon.',
  'The littlest frog peeks over the edge. It’s the shiniest thing she has ever seen, much shinier than her bottle cap! And it glows on every sleepy frog below, curled up in the soft green moss.',
  'Plink! The littlest frog slips down to join them, the tiniest sound of all. Now there are no little frogs on the lily-pad bed. Not one.',
  'The reeds stop swaying. The water goes still and smooth. A dragonfly folds its wings. And the moon sings the very last verse, soft and low, just for {name}.',
  '“No little frogs on the lily-pad bed. All tucked in, every sleepy head. The pond is quiet, the night is deep. Now you too, {name}. Time to sleep.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Five little frogs on a lily-pad bed, at the edge of Hushwater Pond, where the reeds grow tall and whisper. {name} sits on a mossy log in soft pajamas, listening to the night say its quiet things.',
  'One little frog gives a great big yawn, so wide you can see her little pink tongue. “I’m sleepy,” she says, and down she goes into the cool pond-bed. Plip! Now there are four.',
  'One little frog gives a long, slow stretch, with his toes spread out like little green stars. “I’m sleepy,” he says, and down he goes. Plop! Now there are three.',
  'One little frog counts the stars in the sky, one, two, three, four, and then loses count and starts again. “I’m sleepy,” she says, and down she goes. Ploop! Now there are two.',
  'One little frog hums a sleepy tune. He only knows three notes, so he hums them over and over, hm-hm-hmm, like a bumblebee very far away. “I’m sleepy,” he says, and down he goes, slow as a leaf. Bloop! Now there is one.',
  'One little frog on the lily-pad bed. It’s the littlest frog of all, no bigger than a button, and she collects shiny things: a bottle cap, a blue bead and one silver paper star, all lined up neatly on her pad.',
  '“It’s too dark down there,” whispers the littlest frog, holding on tight to the edge of the lily pad. “I think I’ll just stay up here, all night long.”',
  'So {name} kneels by the water, very gently, so as not to make a ripple, and looks down. And there, in the middle of the pond, floats the round, bright moon.',
  'The littlest frog peeks over the edge. It’s the shiniest thing she has ever seen, much shinier than her bottle cap, even shinier than her star! And it glows on every sleepy frog below, curled up in the soft green moss.',
  'Plink! The littlest frog slips down to join them, the tiniest, quietest sound of all. Now there are no little frogs on the lily-pad bed. Not one. Only a single drop of water.',
  'The reeds stop swaying. The water goes still and smooth as glass. A dragonfly folds its wings on a stalk. And the moon sings the very last verse, soft and low, just for {name}.',
  '“No little frogs on the lily-pad bed. All tucked in, every sleepy head. The pond is quiet, the night is deep. Now it’s your turn, {name}. Time to sleep.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Five little frogs on a lily-pad bed, at the edge of Hushwater Pond, where the reeds grow tall and whisper to each other. {name} sits on a mossy log in soft pajamas, listening to the night say all its quiet, sleepy things.',
  'One little frog gives a great big yawn, so wide you can see her little pink tongue and all the way to her toes. “I’m sleepy,” she says, and down she goes into the cool, soft pond-bed. Plip! Now there are four.',
  'One little frog gives a long, slow stretch, with his toes spread out like little green stars and his back as round as a pebble. “I’m sleepy,” he says, and down he goes. Plop! Now there are three.',
  'One little frog counts the stars in the sky, one, two, three, four, and then loses count and starts all over again, more slowly. “I’m sleepy,” she says, and down she goes. Ploop! Now there are two.',
  'One little frog hums a sleepy tune. He only knows three notes, so he hums them over and over, hm-hm-hmm, like a bumblebee very far away on a summer afternoon. “I’m sleepy,” he says, and down he goes, drifting as slow as a leaf. Bloop! Now there is one.',
  'One little frog on the lily-pad bed. It’s the littlest frog of all, no bigger than a button on a coat, and she collects shiny things: a bottle cap, a blue bead, a gum wrapper and one silver paper star, all lined up neatly on her pad.',
  '“It’s too dark down there,” whispers the littlest frog, holding on tight to the curly edge of the lily pad. “I don’t like not seeing. I think I’ll just stay up here, all night long.”',
  'So {name} kneels by the water, very gently, so as not to make a single ripple, and looks down. And there, right in the middle of the pond, floats the round, bright, silver moon.',
  'The littlest frog peeks over the edge. It’s the shiniest thing she has ever seen, much shinier than her bottle cap, even shinier than her star! And it glows on every sleepy frog below, curled up together in the soft green moss, like a nightlight someone kind left on.',
  'Plink! The littlest frog slips down to join them, the tiniest, quietest sound of all. Now there are no little frogs on the lily-pad bed. Not one. Only a single shining drop of water, rolling slowly to the edge.',
  'The reeds stop swaying. The water goes still and smooth as glass. A dragonfly folds its thin wings on a stalk, and a snail tucks into its shell. And the moon sings the very last verse, soft and low, just for {name}.',
  '“No little frogs on the lily-pad bed. All tucked in, every sleepy head. The pond is quiet, the night is deep, the stars are counting themselves to sleep. Now it’s your turn, {name}. Goodnight.”',
];

export default {
  id: 'five-little-frogs-went-to-bed',
  title: 'Five Little Frogs Went to Bed',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'sing-along',
  touches: ['counting-along', 'slow-down'],
  blurb:
    'Five little frogs on a lily-pad bed say goodnight one by one, each with its own soft sound. When the littlest frog is afraid of the dark water, {name} finds a light in the pond.',
  lesson: 'The dark is softer when you look for the light inside it.',
  artStyle:
    'Hushed, dreamy watercolor with soft wet-into-wet edges and fine pencil lines, like a lullaby you can see: a small round pond under a deep indigo sky, tall whispering reeds, wide lily pads, a mossy log, and the moon both in the sky and shining in the water. Five small green frogs with round sleepy eyes, each a little different (one speckled, one with long toes, one plump), and the littlest frog no bigger than a button, with a bright green spot on her nose. Below the water, the frogs curl up together in glowing green moss. The child sits on the log in soft pajamas. Palette of navy, sage, silver and pale moon yellow, growing darker and quieter page by page.',
  scenes: [
    'Five frogs on a lily pad; {name} on a mossy log in pajamas.',
    'A frog with a huge yawn dropping into the water. Plip!',
    'A frog stretching long green toes before diving.',
    'A frog counting stars before slipping down.',
    'A frog humming, drifting down slow as a leaf.',
    'The littlest frog alone on the big lily pad.',
    'The littlest frog clinging to the lily-pad edge, peering into dark water.',
    '{name} kneeling at the water, the moon reflected in the pond.',
    'Under the water, four frogs curled in glowing moss in moonlight.',
    'The empty lily pad with one shining drop of water.',
    'The still pond, a sleeping dragonfly, the moon singing softly.',
    '{name} heading home to bed under the moon.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'What should {name} cuddle while the frogs say goodnight: a cozy blanket or a soft pillow?',
      options: [
        {
          icon: '🧣',
          label: 'A cozy blanket',
          line: '{name} snuggles into a cozy blanket and counts along.',
        },
        {
          icon: '🛏️',
          label: 'A soft pillow',
          line: '{name} hugs a soft pillow and counts along.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'The littlest frog is scared. How should {name} help: hum a lullaby, or hold out a finger?',
      options: [
        {
          icon: '🎵',
          label: 'Hum a lullaby',
          line: '{name} hums a lullaby. The littlest frog listens, but stays put.',
        },
        {
          icon: '☝️',
          label: 'Hold out a finger',
          line: '{name} holds out a finger. The littlest frog holds on, but stays put.',
        },
      ],
    },
  ],
} satisfies StarterStory;
