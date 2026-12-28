import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Look, {name}! An acorn!',
  'Mine! No, mine!',
  'Pull! Pop!',
  'Roll, roll!',
  'Splash!',
  'Dig, dig!',
  'Still fighting!',
  'A little sprout!',
  'Share it!',
  'You have it!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, Lumi and Dream see two squirrels in the woods. They are Nutmeg and Hazel. They find a shiny gold acorn!',
  '“Mine! I saw it first!” says Nutmeg. “Mine! I touched it first!” says Hazel.',
  'They both pull on it. They pull and pull. POP! The acorn flies away!',
  'The acorn lands on a hill and rolls down, faster and faster. They all run after it!',
  'SPLASH! It falls in the stream and floats away like a little boat.',
  'The water takes it to a garden, and it sinks into the mud. The squirrels dig and dig!',
  'Now they are muddy all over. And they’re still fighting! “Mine!” “No, mine!”',
  '{name} looks at the acorn. A tiny green plant is growing out of it!',
  '“It can grow into a big tree!” says {name}. “Then there will be acorns for both of you.” So they plant it together.',
  'Years go by. Now it’s a giant tree! One acorn falls. “You have it!” “No, you have it!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the autumn woods, {name}, Lumi the fox and Dream the bunny watch two squirrels, Nutmeg and Hazel, find a shiny golden acorn.',
  '“Mine! I saw it first!” says Nutmeg. “No, mine! I touched it first!” says Hazel.',
  'They pull and tug and wrestle. Then POP! The acorn shoots out of their paws and flies away!',
  'It bounces down the hill, faster and faster. The squirrels chase it, still shouting “Mine!”',
  'SPLASH! It falls into the stream and floats away like a little boat. The squirrels jump from stone to stone.',
  'The acorn washes up in a garden and sinks into soft mud. Both squirrels dig and dig, flinging mud everywhere!',
  'Now they’re muddy from ears to tails, and still arguing. Lumi and Dream are muddy too!',
  '{name} kneels down to look. The acorn has split open, and a tiny green sprout is peeking out!',
  '“If you share it,” says {name}, “it will grow into a tree with thousands of acorns.” So they plant it together.',
  'Many years later, it’s a giant oak. An acorn drops between them. “You have it!” “No, you have it!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In the crunchy autumn woods, {name}, Lumi the fox and Dream the bunny watch two squirrels, Nutmeg and Hazel. Suddenly, they both spot the same thing: a perfect, shiny, golden acorn.',
  '“Mine! I saw it first!” says Nutmeg, grabbing it. “No, mine! I touched it first!” says Hazel, grabbing it too. Their tails puff up like bottle brushes.',
  'They pull and tug and wrestle and twist. Then POP! The acorn shoots right out of their paws, flies through the air and lands on the hill with a bonk.',
  'It bounces down the hill, faster and faster, boing, boing, boing. Nutmeg and Hazel chase after it, both still shouting “Mine! Mine! MINE!”',
  'SPLASH! The acorn falls into the stream and floats away like a little golden boat. The squirrels hop from stone to stone, pushing each other out of the way.',
  'The stream carries the acorn into a garden, where it sinks into a patch of soft, squishy mud. Both squirrels dig and dig, flinging mud everywhere. Splat! Splat!',
  'Now Nutmeg and Hazel are muddy from their ears to the tips of their tails, and they’re still arguing. Lumi has mud on the nose. Dream has mud on both ears. What a mess!',
  '“Wait!” says {name}, kneeling down to look in the hole. The golden acorn has split open, and a tiny green sprout is peeking out, reaching for the sun.',
  '“If you fight over it, you’ll have one acorn,” says {name}. “If you share it, it’ll grow into a tree with thousands of acorns.” So Nutmeg and Hazel plant it, together.',
  'Many, many years later, it has grown into a giant oak tree. Nutmeg lives on one side, and Hazel lives on the other. An acorn drops between them. “You have it!” “No, you have it!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In the crunchy autumn woods, where the leaves are red and gold, {name}, Lumi the fox and Dream the bunny watch two squirrels, Nutmeg and Hazel. Suddenly, they both spot the very same thing: a perfect, shiny, golden acorn.',
  '“Mine! I saw it first!” says Nutmeg, grabbing it with both paws. “No, mine! I touched it first!” says Hazel, grabbing it too. Their bushy tails puff up like two angry bottle brushes.',
  'They pull and tug and wrestle and twist, round and round in a circle. Then POP! The acorn shoots right out of their paws, flies high through the air and lands on top of the hill with a bonk.',
  'It bounces down the hill, faster and faster, boing, boing, boing, over roots and rocks. Nutmeg and Hazel chase after it, tumbling over each other, both still shouting “Mine! Mine! MINE!”',
  'SPLASH! The acorn falls into the stream and floats away like a little golden boat. The squirrels hop from stone to stone, pushing each other out of the way, and both fall in. Splash, splash!',
  'The stream carries the acorn into somebody’s vegetable garden, where it sinks into a patch of soft, squishy mud. Both squirrels dig and dig, flinging mud everywhere. Splat! Splat! A carrot flies over the fence.',
  'Now Nutmeg and Hazel are muddy from their ears to the very tips of their tails, and they’re still arguing about whose acorn it is. Lumi has mud on the nose. Dream has mud on both ears. What a mess!',
  '“Wait!” says {name}, kneeling down to look into the hole. The golden acorn has split open, and a tiny green sprout is peeking out, reaching up for the sun. The squirrels stop and stare.',
  '“If you fight over it, you’ll only ever have one acorn,” says {name}. “But if you share it, it’ll grow into a tree with thousands of acorns.” So Nutmeg and Hazel plant it carefully, together.',
  'Many, many years later, it has grown into a giant oak tree that touches the clouds. Nutmeg lives on one side, and Hazel lives on the other. An acorn drops right between them. “You have it!” “No, you have it!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In the crunchy autumn woods, where the leaves are red and gold and smell like toast, {name}, Lumi the fox and Dream the bunny watch two squirrels, Nutmeg and Hazel. Suddenly, they both spot the very same thing: a perfect, shiny, golden acorn, glowing in a sunbeam.',
  '“Mine! I saw it first!” says Nutmeg, grabbing it with both paws. “No, mine! I touched it first!” says Hazel, grabbing it too. Their bushy tails puff up like two angry bottle brushes, and they glare nose to nose.',
  'They pull and tug and wrestle and twist, round and round in a dizzy circle. Then POP! The acorn shoots right out of their paws, flies high through the air like a tiny comet and lands on top of the hill with a bonk.',
  'It bounces down the hill, faster and faster, boing, boing, boing, over roots and rocks and a very surprised hedgehog. Nutmeg and Hazel chase after it, tumbling over each other, both still shouting “Mine! Mine! MINE!”',
  'SPLASH! The acorn falls into the stream and floats away like a little golden boat. The squirrels hop from stone to stone, pushing each other out of the way, until they both slip and fall in. Splash, splash! They come up spluttering.',
  'The stream carries the acorn into somebody’s vegetable garden, where it sinks into a patch of soft, squishy mud. Both squirrels dig and dig, as fast as they can, flinging mud everywhere. Splat! Splat! A carrot sails right over the fence.',
  'Now Nutmeg and Hazel are muddy from their ears to the very tips of their tails, and they’re still arguing about whose acorn it really is. Lumi has mud on the nose. Dream has mud on both ears. Even a passing snail is muddy. What a mess!',
  '“Wait!” says {name}, kneeling down to look into the hole. The golden acorn has split open in the warm, wet mud, and a tiny green sprout is peeking out of it, reaching up for the sun. The squirrels stop and stare, paws dripping.',
  '“If you fight over it, you’ll only ever have one acorn,” says {name}. “But if you share it, and look after it, it’ll grow into a tree with thousands and thousands of acorns.” So Nutmeg and Hazel plant it carefully, together, and water it every day.',
  'Many, many years later, it has grown into a giant oak tree that touches the clouds. Nutmeg lives in a cozy hole on one side, and Hazel lives in a cozy hole on the other. An acorn drops right between them. “You have it!” “No, you have it!” “No, YOU!”',
];

export default {
  id: 'squirrels-who-fought-over-an-acorn',
  title: 'The Squirrels Who Fought Over an Acorn',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'Nutmeg and Hazel both find the same perfect golden acorn. “Mine!” “No, mine!” POP! It flies away, bouncing down the hill and floating down the stream, with two squabbling squirrels in hot pursuit.',
  lesson: 'Fighting over something can leave you with nothing, but sharing can make it grow.',
  artStyle:
    'Warm, lively autumn picture-book art in rich watercolor and gouache with exaggerated motion: crunchy red and gold woods, a perfect golden acorn glowing in a sunbeam, two fluffy squirrels with puffed-up bottle-brush tails tugging it, the acorn bouncing downhill past a surprised hedgehog, floating down a stream like a tiny boat, squirrels flinging mud in a vegetable garden with a carrot flying over the fence, a tiny green sprout peeking out of a split acorn, and a giant oak tree touching the clouds with two cozy squirrel homes. Autumn reds, oranges, golds and fresh sprout green. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Funny, warm and clear.',
  scenes: [
    'Autumn woods; the child, Lumi the orange fox and Dream the white bunny watching two squirrels spot a glowing golden acorn.',
    'Nutmeg and Hazel nose to nose, both grabbing the acorn, tails puffed up.',
    'The acorn popping out of their paws and flying through the air.',
    'The acorn bouncing down a hill; the squirrels tumbling after it.',
    'The acorn floating down a stream like a little golden boat; the squirrels slipping off stones.',
    'Both squirrels digging in a vegetable garden, flinging mud; a carrot flying over the fence.',
    'Muddy squirrels still arguing; Lumi and Dream muddy too.',
    'The child kneeling to discover a tiny green sprout in the split acorn.',
    'The squirrels planting the sprout together and watering it.',
    'A giant oak years later with two cozy squirrel homes; an acorn dropping between them.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'What should {name} shout to the squirrels: “Stop!” or “Look out below!”?',
      options: [
        {
          icon: '✋',
          label: 'Stop!',
          line: '“Stop!” shouts {name}. But the squirrels are much too busy chasing to listen.',
        },
        {
          icon: '🌊',
          label: 'Look out!',
          line: '“Look out below!” shouts {name}. Too late!',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} get the squirrels to stop arguing: whistle loudly, or offer them a snack?',
      options: [
        {
          icon: '😙',
          label: 'Whistle',
          line: '{name} gives a big whistle. They stop for one second, then start again. Mine! Mine!',
        },
        {
          icon: '🥕',
          label: 'Offer a snack',
          line: '{name} holds out a crunchy snack. “Not now!” they both shout. Then they keep arguing.',
        },
      ],
    },
  ],
} satisfies StarterStory;
