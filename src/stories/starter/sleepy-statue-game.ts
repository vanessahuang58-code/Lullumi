import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'One game, then bed.',
  'Plink, plonk. Music!',
  'Stop! A sleepy cat.',
  'Stop! A round moon.',
  'Stop! A falling leaf.',
  'Stop! A snail, tucked in.',
  'Plink… plonk… slow.',
  'Last one. A bear.',
  'Snug in the den.',
  'Still. So still.',
  'Not pretend now.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is in pajamas, and it’s almost time for bed. “One last game,” says Mum. “Dance when the music plays. When it stops, freeze like a statue!”',
  'Mum has a little music box. She turns the key. Plink, plonk! {name} dances.',
  'The music stops. “Freeze like a sleepy cat!” says Mum. {name} curls up. Mum yawns. Pudge the cat yawns too.',
  'Plink… plonk. The music stops. “Freeze like the moon!” says Mum. “Be round and still.” Mum yawns again.',
  'Now the music is soft and slow. It stops. “Freeze like a leaf,” says Mum. “Fall down, down, down onto the bed.”',
  'The music is even slower. It stops. “Freeze like a snail,” says Mum. “Hide in your shell.” So {name} hides under the blanket.',
  'The music box is almost done. It plays very, very slowly. Plink… … plonk… …',
  '“This is the last one,” whispers Mum. “Freeze like a bear, asleep in its warm cave.”',
  '{name} curls up like a bear. The blanket is the cave. {name} yawns a big, big yawn.',
  'The music stops. {name} doesn’t move. {name} doesn’t wiggle. Not even a toe!',
  '“You win,” whispers Mum. But {name} doesn’t hear her. This bear is really asleep!',
  'Pudge the cat curls up on the bed. Mum tiptoes out. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Bath done. Teeth brushed. Pajamas on. “One game,” says Mum, “and then bed. Let’s play sleepy statues.”',
  'Mum winds the little music box with the ballerina inside. Plink, plonk, plink! {name} dances round the bedroom rug.',
  'The music stops. “Freeze like a sleepy cat!” {name} curls up on the rug. Mum yawns a big yawn. Then Pudge the cat yawns too.',
  'Mum winds the music box again. The tune is a little slower now. Stop! “Freeze like the moon, round and still.”',
  'Plink… plonk… Stop! “Freeze like a leaf, falling down, down, down.” {name} drifts onto the bed. Mum yawns. {name} nearly yawns too.',
  'Slower still. Stop! “Freeze like a snail, tucked in its shell.” {name} slides under the quilt, with just the nose poking out.',
  'Mum turns the little key once more. The music box is getting tired. Plink… … plonk… … plink.',
  '“Last statue,” whispers Mum, very softly. “Freeze like a big brown bear, sleeping in a cosy den all winter long.”',
  '{name} curls up tight. The quilt is the den. The pillow is soft moss. {name} yawns a big, slow bear yawn, just like Mum’s.',
  'The music stops. Mum waits for {name} to wiggle. But the little bear doesn’t move. Not a toe. Not a whisker.',
  '“You win,” whispers Mum, and smiles. Because the little bear isn’t pretending anymore. The little bear is fast asleep.',
  'Pudge curls up at the end of the bed, the best statue of all. Mum yawns one last yawn and tiptoes out. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Bath done. Teeth brushed. Pajamas on, the soft blue ones with the bears. “One game,” says Mum, sitting on the edge of the bed, “and then it’s sleep time. Let’s play sleepy statues.”',
  'Mum winds the little wooden music box with the ballerina inside. Plink, plonk, plink! The ballerina spins, and {name} dances round and round the bedroom rug.',
  'The music stops. “Freeze like a sleepy cat!” {name} curls up on the rug with a paw under the chin. Mum yawns a great big yawn. Then Pudge the cat yawns too.',
  'Mum winds the music box again. The tune is a little bit slower now. {name} sways. Stop! “Freeze like the moon, round and still and shining.”',
  'Plink… plonk… plink. Stop! “Freeze like a leaf, falling down, down, down.” {name} drifts slowly onto the bed. Mum yawns again. {name} nearly yawns too.',
  'Slower still. Stop! “Freeze like a snail, tucked away in its shell.” {name} slides right under the quilt, with only the tip of a nose poking out.',
  'Mum turns the little key once more. But the music box is getting tired too. Every note takes longer to arrive. Plink… … plonk… … plink.',
  '“Last statue,” whispers Mum, very softly now. “Freeze like a big brown bear, sleeping in a cosy den, all through the long, snowy winter.”',
  '{name} curls up tight. The quilt is the den. The pillow is soft green moss. {name} yawns a big, slow bear yawn, exactly like Mum’s, and breathes in, and out.',
  'The music box plays its very last plink, then stops. Mum waits for {name} to wiggle. But the little bear doesn’t move. Not a toe. Not a whisker.',
  '“You win,” whispers Mum, and smiles, and strokes {name}’s hair. Because the little bear isn’t pretending anymore. The little bear is fast, fast asleep.',
  'Pudge the cat curls up at the end of the bed, still the best statue of all. Mum yawns one last enormous yawn and tiptoes out. Goodnight, little bear. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Bath done. Teeth brushed. Pajamas on, the soft blue ones with the little bears. “One game,” says Mum, sitting on the edge of the bed, “and then it’s sleep time. How about sleepy statues?”',
  'Mum winds the little wooden music box with the ballerina inside. Plink, plonk, plink! The ballerina spins, and {name} dances round and round the bedroom rug in fuzzy socks.',
  'The music stops. “Freeze like a sleepy cat!” {name} curls up on the rug with a paw tucked under the chin. Mum yawns a great big yawn. Then Pudge the cat yawns too. Yawns are catching.',
  'Mum winds the music box again. The tune is a little bit slower now, like it’s walking instead of running. {name} sways. Stop! “Freeze like the moon, round and still and shining.”',
  'Plink… plonk… plink. Stop! “Freeze like a leaf, falling down, down, down.” {name} drifts slowly onto the bed. Mum yawns again, and {name} very nearly yawns too.',
  'Slower still. Stop! “Freeze like a snail, tucked away in its shell.” {name} slides right under the quilt, with only the tip of a nose poking out, like a snail peeking.',
  'Mum turns the little brass key once more. But the music box is getting tired too. Every note takes longer and longer to arrive. Plink… … plonk… … plink.',
  '“Last statue,” whispers Mum, very softly now. “Freeze like a big brown bear, sleeping in a cosy den under the snow, all through the long, quiet winter.”',
  '{name} curls up tight. The quilt is the den. The pillow is soft green moss. {name} yawns a big, slow bear yawn, exactly like Mum’s, and breathes in, and out, and in.',
  'The music box plays its very last plink, then stops. Mum waits for {name} to wiggle, the way {name} always does. But the little bear doesn’t move. Not a toe. Not a whisker.',
  '“You win,” whispers Mum, and smiles, and gently strokes {name}’s hair. Because the little bear isn’t pretending anymore. The little bear is fast, fast asleep.',
  'Pudge the cat curls up at the end of the bed, still the best statue in the house. Mum yawns one last enormous yawn and tiptoes out. Goodnight, little bear. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Bath done. Teeth brushed. Pajamas on, the soft blue ones with the little bears on the pockets. “One game,” says Mum, sitting on the edge of the bed, “and then it really is sleep time. How about sleepy statues?”',
  'Mum winds the little wooden music box, the one with the ballerina inside who has lost one shoe. Plink, plonk, plink! The ballerina spins, and {name} dances round and round the bedroom rug in fuzzy socks.',
  'The music stops. “Freeze like a sleepy cat!” {name} curls up on the rug with a paw tucked under the chin. Mum yawns a great big yawn. Then Pudge the cat yawns too. Mum’s yawns are always catching.',
  'Mum winds the music box again. The tune is a little bit slower now, like it’s walking instead of running. {name} sways from side to side. Stop! “Freeze like the moon, round and still and quietly shining.”',
  'Plink… plonk… plink. Stop! “Freeze like a leaf, falling from a tall tree, down, down, down.” {name} drifts slowly onto the bed. Mum yawns again, and {name} very nearly yawns too.',
  'Slower still. Stop! “Freeze like a snail, all tucked away in its shell.” {name} slides right under the quilt, with only the tip of a nose poking out, like a snail peeking at the rain.',
  'Mum turns the little brass key once more. But the music box is getting tired too, like everyone else. Every note takes longer and longer to arrive. Plink… … plonk… … … plink.',
  '“Last statue,” whispers Mum, very softly now, so softly it’s nearly just breath. “Freeze like a big brown bear, sleeping in a cosy den under the snow, all through the long, quiet winter.”',
  '{name} curls up tight. The quilt is the den. The pillow is soft green moss. Outside, snow is falling, maybe. {name} yawns a big, slow bear yawn, exactly like Mum’s, and breathes in, and out, and in.',
  'The music box plays its very last plink, then stops. Mum waits for {name} to wiggle, the way {name} always, always does. But the little bear doesn’t move. Not a toe. Not a whisker. Not a single eyelash.',
  '“You win,” whispers Mum, and smiles, and gently strokes {name}’s hair off that warm forehead. Because the little bear isn’t pretending anymore. The little bear is fast, fast asleep in the den.',
  'Pudge the cat curls up at the end of the bed, still the best statue in the whole house. Mum yawns one last enormous yawn, turns off the lamp and tiptoes out. Goodnight, little bear. Goodnight, {name}.',
];

export default {
  id: 'sleepy-statue-game',
  title: 'The Sleepy Statue Game',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'slow-down'],
  blurb:
    'At bedtime, {name} and Mum play sleepy statues. Each time the little music box winds down, the music gets slower and the statues get sleepier: a cat, the moon, a falling leaf… and one very sleepy bear.',
  lesson: 'Slowing down, one gentle step at a time, helps our bodies get ready for sleep.',
  artStyle:
    'Hushed, glowing bedtime art in soft pastel and smudgy charcoal on dark blue paper, lit only by a warm bedside lamp: a small bedroom with a round rug, a quilt patterned with pine trees, a little wooden music box with a one-shoed ballerina, and a window where the moon and slow snowflakes show. Each statue is drawn twice: the child in pose, and a faint dreamy ghost-image of the real thing behind them (a curled cat, a round moon, a drifting leaf, a snail in its shell, a big brown bear in a snowy den), so the pretend glows into real. Mum has long hair in a loose plait and a cardigan, yawning in almost every picture. Pudge is a round grey cat who never moves once in the whole book. Colors grow darker, softer and slower page by page: amber, dusky blue, moss green.',
  scenes: [
    'The child in bear pajamas after a bath; Mum on the edge of the bed holding a music box.',
    'Mum winding the music box; the child dancing on the rug in fuzzy socks.',
    'The child curled like a sleepy cat; Mum and Pudge the cat both yawning.',
    'The child as a round, still moon; a dreamy moon glowing behind.',
    'The child drifting like a leaf onto the bed; a faint falling leaf behind.',
    'The child under the quilt like a snail, only a nose peeking out.',
    'Close-up of the slowing music box, notes floating far apart.',
    'Mum whispering; a dreamy bear den in the snow appearing behind the bed.',
    'The child curled in the quilt den, yawning a bear yawn.',
    'Mum waiting; the child completely still; the music box silent.',
    'Mum stroking the sleeping child’s hair.',
    'Pudge curled at the end of the bed; Mum tiptoeing out; lamp off, moon at the window.',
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
      ask: 'How should {name} dance while the music plays: like a wiggly worm, or a twirly snowflake?',
      options: [
        {
          icon: '🪱',
          label: 'A wiggly worm',
          line: '{name} wiggles like a worm, round the rug.',
        },
        {
          icon: '❄️',
          label: 'A twirly snowflake',
          line: '{name} twirls like a snowflake, round the rug.',
        },
      ],
    },
    {
      afterPage: 4,
      ask: 'How should Mum play the next song for {name}: a little slower, or a little softer?',
      options: [
        {
          icon: '🐢',
          label: 'A little slower',
          line: 'Mum plays the next song a little slower for {name}.',
        },
        {
          icon: '🤫',
          label: 'A little softer',
          line: 'Mum plays the next song a little softer for {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
