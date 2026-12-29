import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Help! A stuck sloth!',
  'Zoom, zoom, Lumi!',
  'Upside down. Smiling.',
  'Rope! Ladder! Tangle!',
  '“Not… stuck.”',
  'Green fur? Tiny plants!',
  'Moved three leaves.',
  '{name}: “She comes down!”',
  'Just a sloth!',
  'Slowly untangle.',
  '“Thank… you…”',
  'Case closed. Slowly.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Tico the toucan calls for help. “A sloth is stuck upside down in a tree! She has been there for three whole days!”',
  'Detectives {name} and Lumi rush to the rainforest to help. Lumi is always in a hurry.',
  'There is the sloth! Her name is Loretta. She is hanging upside down. But she looks calm, and she is chewing a leaf. That is clue one.',
  '“I’ll save her!” shouts Lumi. Lumi grabs a rope, a ladder and pillows, all too fast. Now Lumi is in a tangle!',
  'Loretta opens her mouth very slowly. “Not… stuck.” Sloths like to be upside down! They hang by their long claws.',
  'Clue two is green stuff on her fur. Is it paint? No! Tiny green plants grow on a sloth. They help her hide in the leaves.',
  'Clue three is how slow she is. Tico has been counting. “She has moved past just three leaves since Tuesday.”',
  '“Does she ever come down?” asks {name}. Tico looks at his notes. “Yes! Once a week. Then she climbs back up.”',
  '“So she’s not stuck,” says {name}. “She can come down when she wants to. This is just how sloths live!”',
  'Lumi untangles the rope and the ladder, slowly, for once.',
  'Loretta wants to say thank you. “Thank…” Everyone waits and waits. “…you.” Sloths talk slowly too!',
  'The mystery is solved. Loretta goes back to chewing her leaf. Slowly. Very, very slowly.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Case file, urgent! Tico the toucan calls: “A sloth is stuck upside down! Three days, four hours and eleven minutes! I counted!”',
  'Detectives {name} and Lumi race into the rainforest. Lumi is always in a hurry: zoom ahead, zoom back, zoom ahead again.',
  'There she is: Loretta the sloth, hanging upside down from a branch. Clue number one: she’s calm, she’s smiling and she’s chewing a leaf.',
  '“She’s stuck! Rescue!” shouts Lumi, and in a flash grabs a rope, a ladder and a pile of pillows. In two seconds, it’s all one big tangle.',
  'Loretta opens her mouth. Very. Slowly. “Not… stuck.” True fact: sloths spend almost their whole lives upside down. Their claws hook on like coat hangers.',
  'Clue number two: Loretta’s fur is a little bit green. “Paint?” asks Lumi. No! Tiny plants called algae grow in sloth fur. It helps them hide in the leaves.',
  'Clue number three: Tico checks the notes. “She has moved three leaves since Tuesday.” True fact: sloths move slowly to save energy.',
  'Then {name} asks the best question of all: “Has she ever come down?” Tico flips back. “Yes. Last Tuesday. Then she climbed back up.”',
  '“She’s not stuck,” says {name}. “She comes down once a week, like sloths do. She’s just a sloth!” Case solved.',
  'So Lumi untangles the rope, the ladder and the pillows. Slowly, for once. It feels very strange.',
  'Loretta starts to say thank you. “Thank…” Everybody waits. Lumi taps a foot. A butterfly lands on Tico. “…you.”',
  'Case closed. Slowly. And Tico writes it down: “Sloth: not stuck. Just a sloth. Thank you took four minutes.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Case file, urgent! Tico the toucan calls, all in a flap: “A sloth is stuck upside down in the rainforest! For three days, four hours and eleven minutes! I counted!”',
  'Detectives {name} and Lumi race into the green, dripping rainforest. Lumi is always in a hurry: zoom ahead, zoom back, zoom ahead again, and trip over a root.',
  'There she is: Loretta the sloth, hanging upside down from a high branch. Clue number one: she looks very calm, she’s smiling, and she’s chewing a leaf. Chew. Chew.',
  '“She’s stuck! Rescue mission!” shouts Lumi, and in a flash grabs a rope, a ladder and a pile of pillows, all at once. In two seconds, it’s one big tangle with Lumi in the middle.',
  'Loretta opens her mouth. Very. Slowly. “Not… stuck.” True fact: sloths spend almost their whole lives upside down. Their long, curved claws hook onto branches like coat hangers.',
  'Clue number two: Loretta’s fur is a little bit green. “Paint? Mold?” asks Lumi. No! Tiny plants called algae grow in sloth fur. It helps them hide among the leaves.',
  'Clue number three: Tico checks the notebook. “She has moved three leaves since Tuesday.” True fact: sloths move slowly to save energy, because leaves don’t give them much.',
  'Then {name} asks the best question of all: “Has she ever come down?” Tico flips back through the pages. “Yes! Last Tuesday. She climbed down, then climbed back up.”',
  '“She’s not stuck,” says {name}. “Sloths come down to the ground about once a week, to go potty. Then they climb back up. She’s just a sloth!” Case solved.',
  'So Lumi untangles the rope, the ladder and the pillows. Slowly, for once. One loop. Then another. It feels very strange, and a tiny bit nice.',
  'Loretta starts to say thank you. “Thank…” Everybody waits. Lumi taps a foot. A butterfly lands on Tico’s beak and flies away again. “…you. For… worrying.”',
  'Case closed. Slowly. And Tico writes it down very neatly: “Sloth: not stuck. Just a sloth. Saying thank you took four minutes and nine seconds.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Case file, urgent! Tico the toucan calls, all in a flap: “A sloth is stuck upside down in the rainforest! She hasn’t come down for three days, four hours and eleven minutes! I counted!”',
  'Detectives {name} and Lumi race into the green, dripping rainforest. Lumi is always in a hurry: zoom ahead, zoom back, zoom ahead again, and trip over the very same root, twice.',
  'There she is: Loretta the sloth, hanging upside down from a high branch. Clue number one: she looks very calm, she’s smiling a little smile, and she’s chewing a leaf. Chew. Chew. Chew.',
  '“She’s stuck! Rescue mission!” shouts Lumi, and in a flash grabs a rope, a ladder and a pile of pillows, all at once. In two seconds, it’s one big knotty tangle, with Lumi right in the middle.',
  'Loretta opens her mouth. Very. Slowly. “Not… stuck.” True fact: sloths spend almost their whole lives upside down. Their long, curved claws hook onto branches like coat hangers, so hanging is easy.',
  'Clue number two: Loretta’s fur is a little bit green. “Paint? Mold? Spinach?” asks Lumi. No! Tiny plants called algae grow in sloth fur. The green helps sloths hide among the leaves.',
  'Clue number three: Tico checks the notebook. “She has moved exactly three leaves since Tuesday.” True fact: sloths move slowly to save energy, because the leaves they eat don’t give them much.',
  'Then {name} asks the best question of all: “Has she ever come down?” Tico flips back through the pages, counting. “Yes! Last Tuesday. She climbed all the way down, then all the way back up.”',
  '“She’s not stuck,” says {name}. “Sloths come down to the ground about once a week, to go potty. Then they climb right back up. She’s not stuck. She’s just a sloth!” Case solved.',
  'So Lumi untangles the rope, the ladder and the pillows. Slowly, for once. One loop. Then another loop. It feels very strange, and also, Lumi has to admit, a tiny bit nice.',
  'Loretta starts to say thank you. “Thank…” Everybody waits. Lumi taps a foot. A butterfly lands on Tico’s big beak, has a look around and flies away again. “…you. For… worrying… about… me.”',
  'Case closed. Slowly. And Tico writes it down very neatly: “Sloth: not stuck. Just a sloth. Saying thank you took four minutes and nine seconds. Worth it.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Case file, urgent! Tico the toucan calls, all in a flap, feathers everywhere: “A sloth is stuck upside down in the rainforest! She hasn’t come down for three days, four hours and eleven minutes! I counted! I always count!”',
  'Detectives {name} and Lumi race into the green, dripping rainforest. Lumi is always in a hurry: zoom ahead, zoom back, zoom ahead again, and trip over the very same root, twice. “Faster!” says Lumi, to nobody.',
  'There she is: Loretta the sloth, hanging upside down from a high branch, swaying a little. Clue number one: she looks very calm, she’s smiling a small, sleepy smile, and she’s chewing a leaf. Chew. Chew. Chew.',
  '“She’s stuck! Rescue mission!” shouts Lumi, and in a flash grabs a rope, a ladder and a pile of pillows, all at the very same time. In two seconds, it’s one big knotty tangle, with Lumi right in the middle of it.',
  'Loretta opens her mouth. Very. Slowly. “Not… stuck.” True fact: sloths spend almost their whole lives upside down. Their long, curved claws hook onto branches like coat hangers, so hanging takes hardly any effort at all.',
  'Clue number two: Loretta’s fur is a little bit green. “Paint? Mold? Spinach?” asks Lumi, still tangled. No! Tiny plants called algae grow in sloth fur. The green helps sloths hide among the leaves, where it’s hard to spot them.',
  'Clue number three: Tico checks the notebook. “She has moved exactly three leaves since Tuesday.” True fact: sloths move slowly to save energy, because the leaves they eat don’t give them very much of it.',
  'Then {name} asks the best question of all, a quiet one: “Has she ever come down?” Tico flips back through the pages, counting under her breath. “Yes! Last Tuesday. She climbed all the way down, then all the way back up.”',
  '“She’s not stuck,” says {name}. “Sloths come down to the ground about once a week, to go potty. Then they climb right back up where they feel safe. She’s not stuck at all. She’s just a sloth!” Case solved.',
  'So Lumi untangles the rope, the ladder and the pillows. Slowly, for once in Lumi’s life. One loop. Then another loop. It feels very strange, and also, Lumi has to admit, a tiny bit nice.',
  'Loretta starts to say thank you. “Thank…” Everybody waits. Lumi taps a foot. A butterfly lands on Tico’s big beak, has a good look around and flies away again. A raindrop falls. “…you. For… worrying… about… me.”',
  'Case closed. Slowly. And Tico writes it down very neatly in the notebook: “Sloth: not stuck. Just a sloth. Saying thank you took four minutes and nine seconds. Worth every one.”',
];

export default {
  id: 'case-of-the-upside-down-sloth',
  title: 'The Case of the Upside-Down Sloth',
  mood: 'daytime',
  genre: 'mysteries',
  voice: 'case-file',
  touches: ['animal-detectives', 'ask-why'],
  blurb:
    'Tico the toucan reports a sloth stuck upside down for days! Detectives {name} and Lumi rush to the rescue, but the clues say something much slower is going on.',
  lesson: 'Before you rush to fix something, take a slow look and ask a good question.',
  artStyle:
    'Lush, humid rainforest art in layered gouache and leafy cut-paper shapes, with big dripping leaves, hanging vines and little drops of rain: a tall tree with a mossy branch, ferns, orchids and a misty green canopy. Loretta is a soft brown three-toed sloth with a sleepy smile, dark eye patches and a greenish tint in her fur, always upside down and chewing a leaf. Tico is a black toucan with a huge rainbow beak, a tiny notebook and a pencil behind one ear. Lumi is a small orange fox with a white-tipped tail, drawn with speed lines, often tangled in rope. A tangle of rope, a ladder and striped pillows. Funny contrast between zippy motion and calm stillness. Palette of jungle green, mango orange and misty teal.',
  scenes: [
    'Tico the toucan flapping with a notebook, very worried.',
    '{name} and Lumi racing into the rainforest, Lumi with speed lines.',
    'Loretta the sloth hanging upside down, smiling, chewing a leaf.',
    'Lumi tangled in a rope, a ladder and a pile of pillows.',
    'Loretta slowly saying “Not… stuck,” claws hooked like coat hangers.',
    'A close look at green algae in Loretta’s fur.',
    'Tico reading the notebook: three leaves since Tuesday.',
    '{name} asking a question; Tico flipping back through pages.',
    '{name} explaining; everyone looking up at the calm sloth.',
    'Lumi slowly untangling the rope, loop by loop.',
    'Everyone waiting; a butterfly on Tico’s beak.',
    'Tico writing “Case closed” as Loretta waves, very slowly.',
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
      ask: 'How should {name} get through the rainforest: swing on vines or hop on stepping stones?',
      options: [
        {
          icon: '🌿',
          label: 'Swing on vines',
          line: '{name} swings from vine to vine. Whee! Nearly there!',
        },
        {
          icon: '🪨',
          label: 'Stepping stones',
          line: '{name} hops from stone to stone. Hop, hop! Nearly there!',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} look closer at the green fur: a magnifying glass or binoculars?',
      options: [
        {
          icon: '🔍',
          label: 'Magnifying glass',
          line: '{name} peers through a magnifying glass. Tiny green plants!',
        },
        {
          icon: '🔭',
          label: 'Binoculars',
          line: '{name} looks through binoculars. Tiny green plants!',
        },
      ],
    },
  ],
} satisfies StarterStory;
