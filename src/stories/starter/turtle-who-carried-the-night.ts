import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Still bright!',
  'Where is the night?',
  'Hello, turtle.',
  'Stars on the shell!',
  'A wagon ride.',
  'Pull, pull. Slow.',
  'Night on the meadow.',
  'Night on the village.',
  'Night on {name}’s house.',
  'Sleep, turtle.',
  'Stars, stars.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s bedtime. But the sky is still bright. Where is the night?',
  'Old Shellby is a turtle. Shellby brings the night, every night. But Shellby is late.',
  'They find Shellby on the hill. “My legs are tired,” says Shellby.',
  'Look at Shellby’s shell! It’s dark and full of stars. When Shellby walks, the night comes out of it.',
  '{name} gets a little red wagon. Now Shellby can ride!',
  'They pull Shellby along, slowly, slowly. And the sky gets dark behind them.',
  'It gets dark over the meadow. The birds go to sleep.',
  'It gets dark over the village. The lights go out, one by one.',
  'It gets dark over {name}’s house. Here is the first star.',
  'Shellby rests by the pond. “Slow is fine,” says Shellby.',
  '{name} walks home. Now the sky is full of stars.',
  'Goodnight, Shellby. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It is bedtime, but the sky is still bright and pink. The birds can’t settle down.',
  '“Old Shellby must be late,” says Lumi. “Shellby carries the night, every evening.”',
  '{name}, Lumi and Dream find Shellby on the hill. “My legs are tired,” sighs Shellby.',
  'Shellby’s shell is dark blue and full of stars. Wherever Shellby walks, night spills out.',
  '{name} has an idea and fetches a little red wagon. Shellby climbs in, slowly.',
  'They pull the wagon along the path. Behind them, the night spreads like a blanket.',
  'Over the meadow, the flowers close up. The birds tuck their heads under their wings.',
  'Over the village, the windows glow, and then the lights go out, one by one.',
  'Over {name}’s house, the sky turns deep blue, and the first star comes out.',
  'Shellby settles by the pond to rest. “Slow is fine,” Shellby says. “Night likes slow.”',
  '{name} walks home under a sky full of stars, all spilled from Shellby’s shell.',
  'The whole world is cozy and dark and quiet. Goodnight, Shellby. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It is bedtime, but something is wrong. The sky is still bright and pink, long after it should be dark. The birds are flapping about, unable to settle down.',
  '“Old Shellby must be running late,” says Lumi the fox. “Every evening, Shellby the turtle carries the night across the land, on that big old shell.”',
  '{name}, Lumi and Dream the bunny find Shellby resting on top of the hill. “Oh, my legs are so tired tonight,” sighs Shellby. “And there’s such a long way to go.”',
  'Shellby’s shell is beautiful. It is deep dark blue and full of tiny twinkling stars. Wherever Shellby walks, the night spills softly out behind, like ink.',
  '{name} has an idea. {name} fetches a little red wagon from the garden. Shellby climbs in, slowly and carefully, and settles down with a happy sigh.',
  'Together they pull the wagon along the winding path, slowly, slowly. And behind them, the night spreads out across the land like a soft blue blanket.',
  'Over the meadow, the night drifts down. The flowers fold up their petals. The birds tuck their heads under their wings. The crickets begin to sing.',
  'Over the village, the night drifts down. The windows glow yellow for a while, and then the lights go out, one by one, as everybody goes to bed.',
  'Over {name}’s own house, the night drifts down. The sky turns deep, deep blue, and the very first star peeks out above the chimney.',
  'Shellby settles down by the quiet pond to rest. “Thank you, little ones,” says Shellby. “Don’t worry about being slow. The night likes to come slowly.”',
  '{name} walks home under a sky full of stars, every one of them spilled from Shellby’s shell. Lumi’s tail glows softly. Dream yawns a big yawn.',
  'And now the whole world is cozy and dark and quiet, all tucked in under the night that Shellby carried. Goodnight, Shellby. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It is bedtime, but something is not quite right. The sky is still bright and pink, long after it should be dark. The birds are flapping about in the trees, unable to settle down for the night.',
  '“Old Shellby must be running late,” says Lumi the fox, looking up at the pink sky. “Every evening, Shellby the turtle carries the night across the land, on that big, old, beautiful shell.”',
  '{name}, Lumi and Dream the bunny find Shellby resting on top of the hill, under an apple tree. “Oh, my old legs are so tired tonight,” sighs Shellby. “And there’s still such a long way to go.”',
  'Shellby’s shell is the most beautiful thing. It is deep dark blue and full of tiny twinkling stars. And wherever Shellby walks, the night spills softly out behind, like ink in water.',
  '{name} has an idea. {name} runs to fetch a little red wagon from the garden shed. Shellby climbs in, slowly and carefully, one foot at a time, and settles down with a long, happy sigh.',
  'Together they pull the wagon along the winding path, slowly, slowly, so Shellby isn’t bumped. And behind them, the night spreads out across the land like a soft blue blanket.',
  'Over the meadow, the night drifts gently down. The flowers fold up their petals. The birds tuck their heads under their wings at last. And in the long grass, the crickets begin their song.',
  'Over the village, the night drifts gently down. The windows glow warm and yellow for a while, and then the lights go out, one by one, as everybody climbs into bed.',
  'Over {name}’s very own house, the night drifts gently down. The sky turns deep, deep blue, and the very first star of the evening peeks out, just above the chimney.',
  'Shellby settles down by the quiet pond to rest. “Thank you, little ones,” says Shellby softly. “And don’t you worry about being slow. The night always likes to come slowly.”',
  '{name} walks home under a sky full of stars, every one of them spilled from Shellby’s shell. Lumi’s tail glows softly in the dark. Dream yawns a big, sleepy yawn.',
  'And now the whole wide world is cozy and dark and quiet, all tucked in under the night that Shellby carried. Goodnight, Shellby. Goodnight, stars. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It is bedtime, but something is not quite right tonight. The sky is still bright and pink, long after it should be dark and starry. The birds are flapping about in the trees, cheeping and fussing, unable to settle down for the night.',
  '“Old Shellby must be running late,” says Lumi the fox, looking up at the pink sky with a little frown. “You see, every evening, Shellby the turtle carries the night across the land, on that big, old, beautiful shell.”',
  '{name}, Lumi and Dream the bunny find Shellby resting on top of the hill, in the shade of an old apple tree. “Oh, my old legs are so very tired tonight,” sighs Shellby. “And there’s still such a long, long way to go.”',
  'Shellby’s shell is the most beautiful thing {name} has ever seen. It is deep dark blue, like the sea at night, and full of tiny twinkling stars. And wherever Shellby walks, the night spills softly out behind, like ink in water.',
  '{name} has an idea. {name} runs all the way to the garden shed and fetches a little red wagon. Shellby climbs in, slowly and carefully, one wrinkly foot at a time, and settles down inside with a long, happy sigh.',
  'Together they pull the wagon along the winding path, slowly, slowly, so that Shellby isn’t bumped about. And behind them, as they go, the night spreads out across the land like a soft blue blanket being shaken over a bed.',
  'Over the meadow, the night drifts gently down. The flowers fold up their petals for sleep. The birds tuck their heads under their wings at last. And somewhere in the long grass, the crickets begin their slow, soft evening song.',
  'Over the village, the night drifts gently down. The windows glow warm and yellow for a little while, like lanterns, and then the lights go out, one by one, as everybody brushes their teeth and climbs into bed.',
  'Over {name}’s very own house, the night drifts gently down. The sky turns deep, deep blue, the color of a velvet blanket, and the very first star of the evening peeks out shyly, just above the chimney.',
  'Shellby settles down by the quiet pond to rest. “Thank you, little ones,” says Shellby softly, eyes half closed. “And don’t you ever worry about being slow. The night always likes to come slowly, gently, a little at a time.”',
  '{name} walks home under a sky full of stars, every single one of them spilled from Shellby’s shell. Lumi’s tail glows softly in the dark like a nightlight. Dream yawns a big, sleepy yawn, and so does {name}.',
  'And now the whole wide world is cozy and dark and quiet, all tucked in under the night that Shellby carried, slowly and carefully, across the land. Goodnight, Shellby. Goodnight, stars. Goodnight, {name}.',
];

export default {
  id: 'turtle-who-carried-the-night',
  title: 'The Turtle Who Carried the Night',
  mood: 'bedtime',
  genre: 'sleepy',
  blurb:
    'It’s bedtime, but the sky is still bright pink. Old Shellby the turtle, who carries the night on that starry shell, is too tired to finish the journey, so you pull Shellby along in a little red wagon.',
  lesson:
    'Slow is okay. Going gently and helping a friend along gets everyone where they need to be.',
  artStyle:
    'Soft, calm bedtime picture-book art in watercolor and gouache: a pink evening sky slowly turning to deep blue night, an old wrinkly turtle whose big shell is dark blue and full of twinkling stars, night spilling softly from the shell like ink, a little red wagon on a winding path, a meadow with folding flowers and sleeping birds, a village with windows going dark one by one, a house with the first star over the chimney, a quiet pond. Dusky pink fading to indigo and starlight. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Slow, hushed and peaceful.',
  scenes: [
    'A bright pink sky at bedtime; birds fluttering, unable to settle.',
    'Lumi the orange fox pointing toward the hill, explaining about Shellby.',
    'Old Shellby the turtle resting under an apple tree on a hill, looking tired.',
    'Shellby’s dark blue starry shell, with night spilling out softly behind like ink.',
    'The child bringing a little red wagon; Shellby climbing in.',
    'The child, Lumi and Dream the white bunny pulling the wagon; night spreading behind them like a blanket.',
    'The meadow at dusk: flowers folding, birds tucking their heads under wings.',
    'A village with warm windows going dark one by one.',
    'The child’s house under a deep blue sky with the first star above the chimney.',
    'Shellby resting by a quiet pond, eyes half closed, shell glowing softly.',
    'The child walking home under a sky full of stars with Lumi and Dream.',
    'The whole land asleep under the starry night; the child tucked into bed.',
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
      ask: 'What should {name} bring for Shellby: a crunchy lettuce leaf, or a juicy strawberry?',
      options: [
        {
          icon: '🥬',
          label: 'A lettuce leaf',
          line: '{name} tucks a crunchy lettuce leaf into a pocket, just in case Shellby is hungry.',
        },
        {
          icon: '🍓',
          label: 'A strawberry',
          line: '{name} picks a juicy red strawberry, just in case Shellby is hungry.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help the night settle in: hum a soft song, or whisper “goodnight” to every house?',
      options: [
        {
          icon: '🎵',
          label: 'Hum a soft song',
          line: '{name} hums a soft, slow song as the wagon rolls on. Hmm, hmm, hmm.',
        },
        {
          icon: '🏡',
          label: 'Whisper goodnight',
          line: '{name} whispers “goodnight” to every little house the wagon rolls past.',
        },
      ],
    },
  ],
} satisfies StarterStory;
