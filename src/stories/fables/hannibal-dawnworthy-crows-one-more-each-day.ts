import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Monday! Cock-a-ONE!',
  'Night, {name}.',
  'Tuesday! Two crows!',
  'Wednesday! Three! Slipper?',
  'Thursday! Four! “After you!”',
  'Friday! Five crows!',
  'Saturday! Six crows!',
  'Sunday! SEVEN!',
  '“Come down!”',
  '“Knock first.”',
  'Knock, knock, knock.',
  'WOOF! After you!',
  'Run, fox, run!',
  'A note!',
  'Seven! Hooray!',
  'Good morning, fox!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is walking to the market with two friends. Hannibal is a rooster. Ruffkin is a big dog. It’s Monday. Hannibal crows once!',
  'At night, Hannibal sleeps up in a tree. Ruffkin sleeps in the hollow. That’s the hole at the bottom. He’s like a guard at a door.',
  'On Tuesday, Hannibal crows two times! Far away, Slinksby the fox wakes up. “I need that rooster!” he says.',
  'On Wednesday, Hannibal crows three times! {name} sees a print in the mud. It’s from a fox’s slipper. He’s coming after them!',
  'On Thursday, Hannibal crows four times! Ruffkin holds the gate open for everyone. “After you!” he says. He’s so polite.',
  'On Friday, Hannibal crows five times! Someone in a robe is hiding behind the hay. It’s the fox!',
  'On Saturday, Hannibal crows six times! That night, he sleeps up in a tree. Ruffkin sleeps in the hole.',
  'On Sunday, Hannibal crows SEVEN times! The fox is standing right under the tree. He smiles at Hannibal.',
  '“You crow so well!” says Slinksby. “Come down here, and I’ll give you a hug.” But he has a sack behind his back!',
  'Hannibal sees the sack. So he plays a trick! “My friend is at the door,” he says. “Just knock, and he’ll let you in.”',
  'Slinksby knocks on the tree. Knock, knock, knock! He doesn’t know who’s in there.',
  'Out jumps Ruffkin! “WOOF! Good morning! After you!” He’s SO big!',
  'Slinksby runs away so fast that he loses his slipper. “He tried to trick me,” says Hannibal. “So I tricked him!”',
  '{name} finds a note in the fox’s sack. “I need a rooster to wake me up.” Oh! Slinksby just wanted to get up on time!',
  'At the market, Hannibal crows seven times, and he wins! The fox comes back. “Will you please wake me up?” he asks nicely.',
  'On Monday, Hannibal crows once by the fox’s house. Slinksby jumps right out of bed! He holds the door for them. “After you!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Monday, {name}, Hannibal Dawnworthy the rooster and Ruffkin Holdwell the dog set off for Starlamp Market. Hannibal crows once.',
  'At night they find a hollow oak. Hannibal sleeps on a high branch. Ruffkin curls up inside the trunk, like a doorman.',
  'On Tuesday, Hannibal crows twice. Five hills away, Slinksby Lieabed the fox wakes up on time for once. “I need that rooster!”',
  'On Wednesday, Hannibal crows three times. Slinksby is four hills behind. {name} spots one slipper print in the mud.',
  'On Thursday, four crows. Three hills behind. Ruffkin holds a gate for a cow and a barn door for a duck. “After you!”',
  'On Friday, five crows. Two hills behind. {name} spots a stripy dressing gown poking out from behind a haystack.',
  'On Saturday, six crows. One hill behind. That night, Hannibal perches high and Ruffkin snores in the hollow of the last oak.',
  'On Sunday, Hannibal crows SEVEN times for practice. And there, at the foot of the tree, stands Slinksby, smiling very sweetly.',
  '“Seven! Magnificent!” says Slinksby. “Come down and let me give you a hug.” Behind his back, he holds a big sack.',
  'Hannibal sees the sack. “How kind,” he says. “But the door is locked. Knock, and my doorman will let you in.”',
  'Slinksby grins and knocks on the oak tree. Knock, one. Knock, two. Knock, three. The tree rumbles.',
  'Out bounds Ruffkin, huge and shaggy. “WOOF! Good morning! After you! May I take your sack?” Slinksby squeaks.',
  'Slinksby runs away so fast he loses his slipper. “He tried to trick me,” says Hannibal, “so I tricked him back.”',
  '{name} opens the sack. Inside is a note: “Alarm clock: one rooster.” Slinksby only wanted to wake up on time!',
  'At Starlamp Market, Hannibal crows seven times and wins. Slinksby, wearing the slipper {name} gave back, asks, “Would you crow for me? Please?”',
  'Next Monday, Hannibal crows once outside Slinksby’s den. Up jumps the fox, first of all! He holds the door. “After you!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Monday, {name}, Hannibal Dawnworthy the rooster and Ruffkin Holdwell the dog set off down Wandering Lane to Starlamp Market. Hannibal is practising for the Seven-Crow Championship. Today: one crow!',
  'At night they find a hollow oak. Hannibal sleeps on a high branch. Ruffkin, who used to be a hotel doorman, curls up inside the trunk, as if he were guarding the front door.',
  'On Tuesday, Hannibal crows twice. Five hills away, Slinksby Lieabed the fox wakes up on time for the first time in years. He always oversleeps. “I need that rooster,” he mutters.',
  'On Wednesday, Hannibal crows three times. Slinksby is four hills behind, in his stripy dressing gown and only one slipper. {name} spots a single slipper print in the mud. Hmm.',
  'On Thursday, four crows. Slinksby is three hills behind. Ruffkin holds open every gate and door they pass, for a cow, a duck and a very surprised bat. “After you! After you!”',
  'On Friday, five crows. Two hills behind. {name} spots a stripy dressing gown poking out from behind a haystack. The haystack has a fluffy orange tail. Hannibal just keeps counting.',
  'On Saturday, six crows. One hill behind. That night, at the last oak before Starlamp Market, Hannibal perches high, Ruffkin snores in the hollow, and the bushes rustle.',
  'On Sunday morning, Hannibal crows all SEVEN times for practice. One, two, three, four, five, six, seven! And there, at the foot of the tree, stands Slinksby, smiling very sweetly.',
  '“Seven! Magnificent!” says Slinksby. “I am a judge at the Championship. Come down and let me give you a congratulations hug.” Behind his back, he holds a big empty sack.',
  'Hannibal peeks at the sack. “How very kind,” he says. “But I never open the door myself. Please knock, and my doorman will let you in.”',
  'Slinksby grins and knocks on the trunk. Knock, one. Knock, two. Knock, three. Deep inside the oak, something big rumbles and stretches. The whole tree wobbles.',
  'Out bounds Ruffkin, huge and shaggy, in his white doorman’s gloves. “WOOF! Good morning, sir! After you! May I take your sack?” Slinksby goes as stiff as a broom.',
  'Slinksby runs away so fast that his last slipper flies off. Hannibal fluffs his feathers. “He tried to trick me,” he says, “so I tricked him right back.”',
  '{name} picks up the sack. Pinned inside is a note: “Alarm clock: one rooster.” Slinksby did not want a hug. He just wanted someone to wake him up on time!',
  'At Starlamp Market, Hannibal crows seven perfect times and wins the gold ribbon. Slinksby, wearing the slippers that {name} gave back, shuffles up. “Would you crow for me? Please? Just once?”',
  'Next Monday, Hannibal crows once outside Slinksby’s den. Up jumps the fox, first of everybody! He even holds the door for Ruffkin. “After you!” Ruffkin is so happy he wags for an hour.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Monday, {name}, Hannibal Dawnworthy the rooster and Ruffkin Holdwell the dog set off down Wandering Lane to Starlamp Market. Hannibal is practising for the Seven-Crow Championship, one more crow each day. Today: one crow! Cock-a-doodle-ONE!',
  'At night they find a hollow oak. Hannibal sleeps on a high branch, counting stars. Ruffkin, who used to be a hotel doorman, curls up inside the trunk, as if he were guarding the front door of a grand hotel.',
  'On Tuesday, Hannibal crows twice. Five hills away, Slinksby Lieabed the fox sits up in bed, wide awake on time for the first time in years. He always oversleeps. “I need that rooster,” he mutters.',
  'On Wednesday, Hannibal crows three times. Slinksby is four hills behind, flapping along in his stripy dressing gown and only one slipper. {name} spots a single slipper print in the mud and frowns.',
  'On Thursday, four crows. Slinksby is three hills behind. Ruffkin holds open every gate and door they pass, for a cow, a duck and a very surprised bat. “After you! After you! Mind the step!”',
  'On Friday, five crows. Two hills behind. {name} spots a stripy dressing gown poking out from behind a haystack. The haystack also has a fluffy orange tail. Hannibal keeps counting and says nothing.',
  'On Saturday, six crows. One hill behind. That night, at the last oak before Starlamp Market, Hannibal perches high, Ruffkin snores in the hollow, and the bushes rustle in a sneaky sort of way.',
  'On Sunday morning, Hannibal crows all SEVEN times for practice. One, two, three, four, five, six, seven! And there, at the foot of the tree, stands Slinksby Lieabed, smiling very, very sweetly.',
  '“Seven! Simply magnificent!” says Slinksby. “I am a judge at the Championship, you know. Come down and let me give you a congratulations hug.” Behind his back, he holds a big empty sack.',
  'Hannibal peeks at the sack and does a little sum in his head. “How very kind,” he says. “But I never open the door myself. Please knock, and my doorman will let you in.”',
  'Slinksby grins and knocks on the trunk. Knock, one. Knock, two. Knock, three. Deep inside the oak, something very big rumbles and stretches and yawns. The whole tree wobbles, leaves and all.',
  'Out bounds Ruffkin, huge and shaggy, in his white doorman’s gloves. “WOOF! Good morning, sir! Welcome! After you! May I take your sack?” Slinksby goes as stiff as a broom handle.',
  'Slinksby runs away so fast that his last slipper flies off. Hannibal fluffs his feathers and smooths his comb. “He tried to trick me,” he says, “so I tricked him right back. Fair is fair.”',
  '{name} picks up the sack. Pinned inside is a crumpled note: “Alarm clock: one rooster.” Slinksby did not want a hug at all. He just wanted someone to wake him up on time, every single day!',
  'At Starlamp Market, Hannibal crows seven perfect times and wins the gold ribbon. Slinksby, wearing both slippers that {name} gave back, shuffles up shyly. “Would you crow for me? Please? Just once each morning?”',
  'Next Monday, Hannibal crows once outside Slinksby’s den. Up jumps the fox, first of everybody! He even holds the door for Ruffkin. “After you!” Ruffkin is so happy that his tail wags for a whole hour.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Monday, {name}, Hannibal Dawnworthy the rooster and Ruffkin Holdwell the dog set off down Wandering Lane to Starlamp Market. Hannibal is training for the Seven-Crow Championship by adding one more crow each day. Today: one crow! Cock-a-doodle-ONE!',
  'At night there is no inn, only a hollow oak. Hannibal sleeps on a high branch, counting stars until he loses track. Ruffkin, who used to be a hotel doorman, curls up inside the trunk, as if he were guarding the front door of the grandest hotel in the world.',
  'On Tuesday, Hannibal crows twice. Five hills away, Slinksby Lieabed the fox sits bolt upright in bed, wide awake on time for the first time in years. He always, always oversleeps. “I need that rooster,” he mutters, rubbing his eyes.',
  'On Wednesday, Hannibal crows three times. Slinksby is four hills behind, flapping along in his stripy dressing gown and only one slipper, because he lost the other one oversleeping. {name} spots a single slipper print in the mud and frowns.',
  'On Thursday, four crows. Slinksby is three hills behind. Meanwhile Ruffkin holds open every gate and door they pass, for a cow, a duck and a very surprised bat. “After you! After you! Mind the step!” Nobody has ever been so politely let through a hedge.',
  'On Friday, five crows. Two hills behind. {name} spots a stripy dressing gown poking out from behind a haystack. The haystack also has a fluffy orange tail and is tiptoeing. Hannibal keeps counting and says nothing, but his eyes twinkle.',
  'On Saturday, six crows. One hill behind. That night, at the last oak before Starlamp Market, Hannibal perches high, Ruffkin snores like a rumbling train in the hollow, and the bushes below rustle in a sneaky, slippery sort of way.',
  'On Sunday morning, Hannibal crows all SEVEN times for practice. One, two, three, four, five, six, seven! It is perfect. And there, at the foot of the tree, stands Slinksby Lieabed, smiling very, very sweetly and blinking far too much.',
  '“Seven! Simply magnificent!” says Slinksby. “I am a judge at the Championship, you know. Come down here at once and let me give you a congratulations hug.” Behind his back, he holds a big empty sack, wriggling his fingers.',
  'Hannibal peeks at the sack and does a quick sum in his head: one fox, plus one sack, equals trouble. “How very kind,” he says. “But I never open the door myself. Please knock, and my doorman will let you in.”',
  'Slinksby grins and knocks on the trunk. Knock, one. Knock, two. Knock, three. Deep inside the oak, something very big rumbles and stretches and yawns an enormous yawn. The whole tree wobbles, leaves, acorns and all.',
  'Out bounds Ruffkin, huge and shaggy, in his white doorman’s gloves. “WOOF! Good morning, sir! Welcome, welcome! After you! May I take your sack?” He reaches for it with a giant grin. Slinksby goes as stiff as a broom handle.',
  'Slinksby runs away so fast that his last slipper flies off and lands on a mushroom. Hannibal fluffs his feathers and smooths his comb. “He tried to trick me,” he says, “so I tricked him right back. Tricksters should expect that.”',
  '{name} picks up the sack. Pinned inside is a crumpled note in wobbly writing: “Alarm clock: one rooster.” Slinksby never wanted a hug at all. He just wanted someone to wake him up on time, every single morning, because he is always late for everything!',
  'At Starlamp Market, Hannibal crows seven perfect times and wins the gold ribbon while the crowd counts along. Then Slinksby, wearing both slippers that {name} gave back, shuffles up shyly. “Would you crow for me? Please? Just once each morning? I should have simply asked.”',
  'Next Monday, Hannibal crows once outside Slinksby’s den, on the way home. Up jumps the fox, first of everybody for the first time ever! He even holds the door for Ruffkin. “After you!” Ruffkin is so delighted that his tail wags for a whole hour.',
];

export default {
  id: 'hannibal-dawnworthy-crows-one-more-each-day',
  title: 'Hannibal Dawnworthy Crows One More Each Day (Knock, Knock)',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'counting-days',
  touches: ['counting-along', 'small-outsmarts-big', 'grumpy-heart'],
  source: { tale: 'The Dog, the Cock, and the Fox', origin: 'Aesop’s Fables (Townsend no. 216)' },
  blurb:
    'Monday, one crow. Tuesday, two. By Sunday, Hannibal the rooster is ready for the Seven-Crow Championship, and a fox in a dressing gown is creeping one hill closer every day. Luckily the hollow tree has a doorman, and he is VERY polite.',
  lesson:
    'If you try to trick someone, you might get tricked right back. It works better to just ask.',
  artStyle:
    'Warm gouache and colored-pencil picture-book art with a sunny countryside palette of wheat gold, apple green, brick red and soft sky blue; each spread has a small hand-lettered weekday and a row of little crow symbols counting up, and a tiny map strip at the bottom shows how many hills behind the fox is. Hannibal Dawnworthy is a tall, upright rooster with a fiery red comb, bronze and green tail feathers and a string of seven wooden counting beads round his neck that he slides along as he crows. Ruffkin Holdwell is an enormous shaggy grey-and-white dog with a gentle face and white doorman’s gloves on his front paws, forever holding things open. Slinksby Lieabed is a skinny, rumpled orange fox with sleepy half-closed eyes, a stripy blue-and-white dressing gown and one tartan slipper (none by the end). The hollow oak has a round knothole doorway like a booth. Starlamp Market has strings of star-shaped lamps and striped tents. Bright, clear, gently comic.',
  scenes: [
    'Monday: the child, Hannibal the rooster with counting beads and huge Ruffkin in white gloves setting off down Wandering Lane; one crow symbol in the sky.',
    'Night at a hollow oak: Hannibal perched high, Ruffkin curled in the round doorway like a doorman in a booth, the child snug beside the roots.',
    'Tuesday: two crows; far off, Slinksby the fox bolt upright in a messy bed, alarm clocks all broken around him, eyes wide.',
    'Wednesday: three crows; the child crouching over a single tartan slipper print in the mud.',
    'Thursday: four crows; Ruffkin holding a gate for a cow, a barn door for a duck, and a cave curtain for a startled bat.',
    'Friday: five crows; a stripy dressing gown and fluffy orange tail poking out from behind a haystack.',
    'Saturday night: the last oak before the market, Hannibal high, Ruffkin snoring, bushes rustling with one fox ear showing.',
    'Sunday dawn: Hannibal crowing seven times, beads all slid along; Slinksby at the foot of the tree, smiling far too sweetly.',
    'Slinksby spreading his arms for a hug, a big empty sack hidden behind his back.',
    'Hannibal peeking down at the sack and pointing a wing politely at the knothole door.',
    'Slinksby knocking three times on the trunk; the whole oak wobbling, acorns jumping.',
    'Ruffkin bursting out of the hollow with gloved paws wide and a giant grin, reaching for the sack; Slinksby frozen stiff.',
    'Slinksby racing away over the hill, his last slipper flying off onto a mushroom; Hannibal smoothing his comb.',
    'The child holding up a crumpled note from the sack: “Alarm clock: one rooster.”',
    'Starlamp Market: Hannibal winning the gold ribbon, the crowd counting on fingers; Slinksby in both slippers shuffling up shyly.',
    'Next Monday at Slinksby’s den: Hannibal crowing once, Slinksby wide awake holding the door for a delighted, wagging Ruffkin.',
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
      ask: 'Where should {name} sleep tonight: snug by Ruffkin in the hollow, or on a soft mossy root?',
      options: [
        {
          icon: '🐕',
          label: 'Snug by Ruffkin',
          line: '{name} snuggles up beside Ruffkin in the hollow. Soon it is morning.',
        },
        {
          icon: '🌿',
          label: 'On a mossy root',
          line: '{name} curls up on a soft mossy root. Soon it is morning.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} whisper up to Hannibal: “Stay put!” or “Look at that sack!”?',
      options: [
        {
          icon: '🪵',
          label: 'Stay put!',
          line: '“Stay put, Hannibal,” whispers {name}.',
        },
        {
          icon: '👀',
          label: 'Look at that sack!',
          line: '“Look at that sack,” whispers {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
