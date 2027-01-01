import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Warm cocoa, {name}.',
  'Five little boats.',
  'Goodnight, Tugboat.',
  'Goodnight, Sailboat.',
  'Goodnight, Lookout.',
  'Goodnight, Diver.',
  '“One more lap!”',
  'A soft blanket.',
  'Slow, slow steps.',
  'A tiny song.',
  'Shh, Luna.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s almost time for bed. {name} has a cup of warm cocoa. The cup has a little moon on it.',
  'Five little marshmallows float in the cocoa like boats. The smallest one goes around and around. “One more time!” it says.',
  'Here is Tugboat. It pushed the others around the cup all night. Now it’s tired. It yawns and lies down. Goodnight, little marshmallow.',
  'Here is Sailboat. It floats up and down, up and down. Then it stops. It lies down, too. Goodnight, little marshmallow.',
  'Here is Lookout. “I’m not sleepy!” it says. But the little waves rock it like a baby. Its eyes close. Goodnight, little marshmallow.',
  'Here is Diver. It goes under the cocoa one last time. Then it comes up and lies down. Goodnight, little marshmallow.',
  'Now only Tiniest is awake. It’s the smallest one. “One more time!” it says. Around and around it goes, slower and slower.',
  'Shake, shake! {name} covers the marshmallows, just like with a soft blanket. Now Tiniest lies down, too.',
  '{name} takes the cup over to the bed. {name} walks very, very slowly. The cocoa doesn’t spill at all!',
  'Then Tiniest sings a very small song. “Goodnight, cocoa. Goodnight, cup. Goodnight, me.”',
  'The moon looks in the window. Luna the star pup turns around three times. Then she lies down to sleep.',
  'The five little marshmallows are asleep. Now it’s time for {name} to sleep, too. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s bedtime at {name}’s house. On the windowsill sits a warm cup of cocoa in the mug with a little moon-shaped chip on the handle.',
  'In the cocoa sea, five tiny marshmallows bob like busy boats. The tiniest one zooms in circles. “One more lap!” it squeaks. Little waves rock.',
  'Tugboat has pushed everyone around all evening. Now it yawns and sinks into a soft foam pillow. Slow down, settle in. Goodnight, little marshmallow.',
  'Sailboat catches one last curl of steam, then folds its sail. Bob, bob, still. Slow down, settle in. Goodnight, little marshmallow.',
  '“I’m not sleepy,” says Lookout, watching for spoons. The tiniest one’s waves rock, rock, rock. Lookout’s eyes close. Goodnight, little marshmallow.',
  'Diver does one more dip and pops up, drowsy and drippy. It snuggles down in the foam. Slow down, settle in. Goodnight, little marshmallow.',
  'Now only Tiniest is awake. “One more lap!” Round and round, slower… and slower. Those little waves rocked everyone else to sleep.',
  '{name} sprinkles a blanket over all five marshmallows, soft as falling snow. Tiniest wiggles under it and sighs.',
  'Then {name} carries the mug to the nightstand, slowly, slowly, one careful step at a time. Not one splash. Not one ripple.',
  'From under the blanket comes a tiny voice singing. “Goodnight, cocoa sea. Goodnight, foam. Goodnight, moon mug. Goodnight, home.”',
  'The steam stops curling. The moon peeks in the window. Luna the star pup turns around three times and curls up in a glowing ball.',
  'Cocoa time is done, and so is the day. Five little marshmallows are fast asleep. And so, very nearly, is {name}. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s bedtime at {name}’s house. On the windowsill sits a warm cup of cocoa in the special mug, the one with a little moon-shaped chip on the handle. Luna the star pup sniffs it hopefully.',
  'In the cocoa sea, five tiny marshmallows bob like busy boats. The tiniest one zooms in circles, around and around the edge. “One more lap!” it squeaks. Little brown waves rock.',
  'Tugboat has pushed everyone around the mug all evening. Now its work is done. It yawns a big, puffy yawn and sinks into a soft foam pillow. Slow down, settle in. Goodnight, little marshmallow.',
  'Sailboat catches one last curl of steam in its sail, then folds it neatly away. Bob, bob, bob, still. Slow down, settle in, sink into your pillow. Goodnight, little marshmallow.',
  '“I’m not sleepy,” says Lookout, watching very hard for spoons. But the tiniest one’s waves rock, rock, rock, and Lookout’s eyes close, one and then the other. Goodnight, little marshmallow.',
  'Diver does one more dip, down into the warm dark, and pops up drowsy and drippy. It snuggles into the foam with a tiny sigh. Slow down, settle in. Goodnight, little marshmallow.',
  'Now only Tiniest is awake. “One more lap!” Round and round it goes, slower… and slower… and slower. Those little laps made the little waves that rocked everyone else to sleep.',
  '{name} sprinkles a blanket over all five marshmallows, as soft as falling snow. Tiniest wiggles under it, finds the cozy spot and lets out a long, sweet sigh.',
  'Then {name} carries the mug to the nightstand, slowly, slowly, one careful step at a time, holding it with both hands. Not one splash. Not even one ripple.',
  'From under the blanket comes a very tiny voice, singing. “Goodnight, cocoa sea. Goodnight, foam. Goodnight, moon mug. Goodnight, home.”',
  'The steam stops curling. The real moon peeks in the window to see what’s happening. Luna the star pup turns around three times and curls up in a soft, glowing ball.',
  'Cocoa time is done, and so is the day. Five little marshmallows are fast asleep in their warm sea. And so, very nearly, is {name}. Goodnight, goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s bedtime at {name}’s house. On the windowsill sits a warm cup of cocoa in the special mug, the one with a little moon-shaped chip on the handle. Luna the star pup sniffs it very hopefully.',
  'In the cocoa sea, five tiny marshmallows bob like busy little boats. The tiniest one zooms in circles, around and around the edge of the mug. “One more lap!” it squeaks. Little brown waves rock.',
  'Tugboat has pushed everyone around the mug all evening, bump, bump, bump. Now its work is done. It yawns a big, puffy yawn and sinks into a soft foam pillow. Slow down, settle in. Goodnight, little marshmallow.',
  'Sailboat catches one last curl of steam in its sail, then folds it neatly away, the way sailors do at night. Bob, bob, bob, still. Slow down, settle in, sink into your pillow. Goodnight, little marshmallow.',
  '“I’m not sleepy,” says Lookout, watching very hard for spoons. “Not one bit.” But the tiniest one’s waves rock, rock, rock, and Lookout’s eyes close, one and then the other. Goodnight, little marshmallow.',
  'Diver does one more dip, down, down into the warm chocolate dark, and pops up drowsy and drippy. It snuggles into the foam with a tiny sigh. Slow down, settle in. Goodnight, little marshmallow.',
  'Now only Tiniest is awake. “One more lap!” Round and round it goes, slower… and slower… and slower. It never knew that its little laps made the little waves that rocked everyone else to sleep.',
  '{name} sprinkles a blanket over all five marshmallows, as soft and quiet as falling snow. Tiniest wiggles under it, finds the cozy spot by the handle and lets out a long, sweet sigh.',
  'Then {name} carries the mug to the nightstand, slowly, slowly, one careful step at a time, holding it with both hands like something precious. Not one splash. Not even one ripple.',
  'From under the blanket comes a very tiny voice, singing the softest song in the whole house. “Goodnight, cocoa sea. Goodnight, foam. Goodnight, moon mug. Goodnight, home.”',
  'The steam stops curling. The real moon peeks in the window to see what all the hushing is about. Luna the star pup turns around three times and curls up in a soft, glowing ball.',
  'Cocoa time is done, and so is the day. Five little marshmallows are fast asleep in their warm, still sea. And so, very nearly, is {name}. Goodnight, goodnight, goodnight.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s bedtime at {name}’s house. On the windowsill sits a warm cup of cocoa in the special mug, the one with a little moon-shaped chip on the handle that nobody minds. Luna the star pup sniffs it very hopefully, tail glowing.',
  'In the cocoa sea, five tiny marshmallows bob like busy little boats in a harbor. The tiniest one zooms in circles, around and around the edge of the mug. “One more lap!” it squeaks. Little brown waves rock and lap.',
  'Tugboat has pushed everyone around the mug all evening, bump, bump, bump, like a good tugboat should. Now its work is done. It yawns a big, puffy yawn and sinks into a soft foam pillow. Slow down, settle in. Goodnight, little marshmallow.',
  'Sailboat catches one last curl of steam in its sail, then folds it neatly away, the way sailors do when the sea goes dark. Bob, bob, bob, and still. Slow down, settle in, sink into your pillow. Goodnight, little marshmallow.',
  '“I’m not sleepy,” says Lookout, watching very hard for spoons. “Not one single bit.” But the tiniest one’s waves rock, rock, rock, and Lookout’s eyes close, first one and then, after a while, the other. Goodnight, little marshmallow.',
  'Diver does one more dip, down, down into the warm chocolate dark, and pops up drowsy and drippy, with a dot of foam on its nose. It snuggles into the foam with a tiny sigh. Slow down, settle in. Goodnight, little marshmallow.',
  'Now only Tiniest is awake. “One more lap!” Round and round it goes, slower… and slower… and slower. It never knew that its little laps made the little waves that gently rocked everyone else to sleep.',
  '{name} sprinkles a blanket over all five marshmallows, as soft and quiet as snow falling on a sleeping town. Tiniest wiggles under it, finds the cozy spot by the handle and lets out a long, sweet, sugary sigh.',
  'Then {name} carries the mug to the nightstand, slowly, slowly, one careful step at a time, holding it with both hands like something precious. Not one splash. Not one drip. Not even one little ripple to wake them.',
  'From under the blanket comes a very tiny voice, singing the softest song in the whole house, so soft that only {name} can hear it. “Goodnight, cocoa sea. Goodnight, foam. Goodnight, moon mug. Goodnight, home.”',
  'The steam stops curling. The real moon peeks in the window to see what all the hushing is about. Luna the star pup turns around three times, the way pups do, and curls up in a soft, glowing ball at the end of the bed.',
  'Cocoa time is done, and so is the day. Five little marshmallows are fast asleep in their warm, still sea, dreaming sweet dreams. And so, very nearly, is {name}. Goodnight, goodnight, goodnight.',
];

export default {
  id: 'marshmallows-in-the-cocoa-sea',
  title: 'The Marshmallows in the Cocoa Sea',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'sleepy-machines',
  touches: ['silly-food', 'slow-down'],
  blurb:
    'In {name}’s bedtime cocoa, five tiny marshmallows finish their busy day and tuck into soft foam pillows one by one, until even the tiniest, who always wants “one more lap,” sings goodnight.',
  lesson: 'Every busy day ends softly, and slowing down is how we rest.',
  artStyle:
    'Dreamy soft-pastel and chalk picture-book art on warm toned paper, with fuzzy edges, gentle glows and a hush over everything, like a lullaby you can see. A window at night with a big quiet moon, a cozy bedroom in dusky blues and cocoa browns, and close-ups of one round mug of cocoa (cream colored, with a little moon-shaped chip on the handle) that turns into a small sea with foam waves. The five marshmallows are tiny white puffs with sleepy faces: Tugboat is square and sturdy, Sailboat wears a little paper sail, Lookout sits tall on a foam hill, Diver has a drop of cocoa on its nose, and Tiniest is a round little dot that zooms in circles. Luna is a small grey wolf pup with a glowing gold star on her head and a twinkly tail. Palette: cocoa brown, cream, midnight blue and moonlight silver. Calm, cozy and slow, nothing scary.',
  scenes: [
    'A moonlit windowsill; a mug of cocoa steaming; Luna the star pup sniffing it.',
    'Five tiny marshmallow boats in the cocoa sea; the tiniest zooming in circles.',
    'Tugboat yawning and sinking into a foam pillow.',
    'Sailboat folding its little paper sail beside a curl of steam.',
    'Lookout on a foam hill, eyes closing one by one.',
    'Diver popping up from a dip, drowsy, with cocoa on its nose.',
    'Tiniest doing slow laps; tiny waves rocking the sleeping marshmallows.',
    'The child sprinkling a soft blanket over all five.',
    'The child carrying the mug with both hands, very slowly, to the nightstand.',
    'A tiny music note rising from under the blanket.',
    'The steam gone still, the moon peeking in, Luna curled in a glowing ball.',
    'The child asleep in bed; the mug quiet on the nightstand.',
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
      ask: 'How should {name} help the cocoa sea calm down: one slow stir, or a soft blow?',
      options: [
        {
          icon: '🥄',
          label: 'One slow stir',
          line: '{name} gives the cocoa one slow, gentle stir.',
        },
        {
          icon: '🌬️',
          label: 'A soft blow',
          line: '{name} blows across the cocoa, soft as a sigh.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What blanket should {name} sprinkle over the sleepy marshmallows?',
      options: [
        {
          icon: '🍫',
          label: 'Chocolate sprinkles',
          line: 'Chocolate sprinkles, then, tiny and dark like a night sky.',
        },
        {
          icon: '🤎',
          label: 'Cinnamon dust',
          line: 'Cinnamon dust, then, warm and golden like a nightlight.',
        },
      ],
    },
  ],
} satisfies StarterStory;
