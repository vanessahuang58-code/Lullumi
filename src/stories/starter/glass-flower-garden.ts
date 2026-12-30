import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A secret door.',
  'Glass flowers!',
  'Dull. Quiet.',
  'Water. Drip.',
  'Polish. Rub.',
  'Lumi sings softly.',
  'Tickle, tickle! Nothing.',
  '“They loved the morning.”',
  'Look up! Leaves.',
  'Lift the ivy.',
  'Sunshine!',
  'Sparkle! Rainbows!',
  'Ting, ting, ting.',
  'A flower for {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} finds a little door in an old wall. Lumi and Dream come to look.',
  'They go in. The flowers in here are made of glass! A mole named Grandpa Fern takes care of them.',
  '“My flowers used to sparkle and sing,” says Grandpa Fern. “But now they don’t.”',
  'They give the flowers water. Drip, drip. It just makes spots.',
  'They rub them with soft cloths. The flowers still don’t sparkle.',
  'Lumi sings to them. The flowers don’t sing back.',
  '“Maybe they’re sad,” says Dream. She tickles a tulip with a feather. Lumi makes a funny face at a rose. {name} laughs, but the flowers don’t.',
  'They stop for tea. “When I was little, they sang every morning,” says Grandpa Fern. “It was so bright in here. I had to shut my eyes!” {name} looks around. It isn’t bright now.',
  '{name} looks up. Ivy has grown all over the glass roof! The sun can’t get in!',
  '“The ivy just wants to climb,” says {name}. So they move it to a new place to climb.',
  'Now the sun shines in. It’s warm and bright!',
  'Glass sparkles in the sun! The flowers make little rainbows on everyone.',
  'The wind blows, and the flowers tap together. Ting, ting! They’re singing!',
  'A new glass flower opens. “I’ll name it {name}!” says Grandpa Fern.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Behind an old wall, {name}, Lumi and Dream find a little door. It creaks open.',
  'Inside is a greenhouse full of flowers made of glass. A gentle mole called Grandpa Fern looks after them.',
  '“They used to sparkle and sing,” he sighs. “Now they are dull and quiet.”',
  'They water the glass flowers. Drip, drip. But that only leaves little spots.',
  'They polish every petal with soft cloths. Rub, rub. But the flowers stay dull.',
  'Lumi sings them a song. Dream hums along. But the flowers don’t make a sound.',
  '“Maybe they just need cheering up,” says Dream. She tickles a tulip with a feather, and Lumi makes a funny face at a rose. {name} laughs. The flowers don’t.',
  'They stop for a cup of tea. “When I was a little mole, they sang every morning,” says Grandpa Fern. “It was so bright in here, I had to shut my eyes!” {name} looks around. It isn’t bright in here now. It’s dim, and a bit green.',
  '{name} lies down and looks up. The glass roof is dark green. Ivy has grown all over it!',
  '“The ivy just wanted to climb,” says {name}. They lift it gently onto a new trellis.',
  'Now the sunshine pours in through the roof, warm and golden.',
  'The glass flowers sparkle! They throw little rainbows all over everyone.',
  'Then a breeze blows, and the flowers chime a tinkly song. Ting, ting, ting.',
  'A tiny new glass bud opens. “I’ll call this one {name},” smiles Grandpa Fern.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Behind the old stone wall at the end of the lane, {name}, Lumi the fox and Dream the bunny find a little green door they’ve never seen before. It creaks slowly open.',
  'Inside is a greenhouse full of flowers made of glass: glass tulips, glass roses, glass daisies. A gentle old mole called Grandpa Fern looks after them all.',
  '“My glass flowers used to sparkle in the sun and sing in the breeze,” he sighs, polishing his spectacles. “But now they’re dull and quiet, and I don’t know why.”',
  'So they help. First they water the glass flowers with a little watering can. Drip, drip, drip. But that only leaves little cloudy spots on the petals.',
  'Next they polish every single petal with soft cloths, very gently. Rub, rub, rub. The glass is clean, but the flowers are still dull and grey.',
  'Then Lumi sings them a sweet song, and Dream hums along. But the glass flowers stay silent. Not one chime. Grandpa Fern’s whiskers droop.',
  '“Maybe they just need cheering up,” says Dream. So she tickles a glass tulip with a feather, and Lumi makes a very funny face at a rose. {name} laughs. Even Grandpa Fern laughs a little. But the glass flowers don’t.',
  'They stop for a cup of tea, sitting on the flowerpots. “When I was a little mole, they sang every morning,” says Grandpa Fern. “It was so bright in here that I had to shut my eyes!” {name} looks around. It isn’t bright in here now. It’s dim, and a bit green, like the bottom of a pond. That’s strange.',
  '{name} lies down on the floor to think, looking straight up. And then {name} sees it. The glass roof is dark and green. Ivy has grown all over it!',
  '“The ivy isn’t naughty. It just wanted to climb,” says {name}. So they lift it off the roof very gently and build it a tall new trellis of its own.',
  'Now the sunshine pours in through the clear glass roof, warm and golden, filling the whole greenhouse with light.',
  'All at once, the glass flowers begin to sparkle! They catch the sunlight and throw tiny rainbows everywhere: on the walls, on the floor and on everyone’s noses.',
  'Then a soft breeze blows in through the door, and the flowers sway and chime a tinkly song, like a hundred tiny bells. Ting, ting, ting-a-ling.',
  'And in the corner, a tiny new glass bud slowly opens in the sunshine. “I think I’ll call this one {name},” says Grandpa Fern, with a great big smile.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Behind the old stone wall at the very end of the lane, {name}, Lumi the fox and Dream the bunny find a little green door they have never noticed before. It creaks slowly open when they push it.',
  'Inside is a greenhouse full of flowers made entirely of glass: glass tulips, glass roses, glass daisies and glass bluebells. A gentle old mole called Grandpa Fern looks after every one of them.',
  '“My glass flowers used to sparkle in the sunshine and sing in the breeze,” he sighs, polishing his little round spectacles. “But now they’re dull and quiet, and I simply don’t know why.”',
  'So they help. First they water the glass flowers with a little watering can. Drip, drip, drip. But glass doesn’t drink, and it only leaves little cloudy spots on the petals.',
  'Next they polish every single petal with soft cloths, very, very gently so nothing breaks. Rub, rub, rub. The glass is clean, but the flowers are still dull and grey.',
  'Then Lumi sings them a sweet, soft song, and Dream hums along. But the glass flowers stay completely silent. Not one chime. Grandpa Fern’s whiskers droop sadly.',
  '“Maybe they just need cheering up,” says Dream. So she tickles a tall glass tulip with a feather, and Lumi makes a very funny face at a rose, with both cheeks puffed out. {name} laughs. Even Grandpa Fern laughs a little. But the glass flowers don’t make a sound.',
  'They stop for a cup of tea, sitting in a row on the flowerpots. “When I was a very little mole, they sang every single morning,” says Grandpa Fern. “It was so bright in here that I had to shut my eyes!” {name} looks around. It isn’t bright in here now. It’s dim, and a bit green, like the bottom of a pond. And that’s strange, because it’s a sunny day.',
  '{name} lies down flat on the floor to think, looking straight up. And then {name} sees it. The glass roof is dark and green and leafy. Ivy has grown right over it!',
  '“The ivy isn’t naughty. It just wanted something to climb,” says {name}. So they lift it off the roof, very gently, and build it a tall new trellis of its very own beside the door.',
  'Now the sunshine pours in through the clear glass roof, warm and golden, filling every corner of the greenhouse with light for the first time in ages.',
  'All at once, the glass flowers begin to sparkle! They catch the sunlight and throw tiny rainbows everywhere: on the walls, across the floor, and on everyone’s noses and ears.',
  'Then a soft breeze drifts in through the open door, and the flowers sway and chime a tinkly song, like a hundred tiny silver bells. Ting, ting, ting-a-ling.',
  'And in the corner, a tiny new glass bud slowly opens in the warm sunshine, the very first in years. “I think I’ll call this one {name},” says Grandpa Fern, with a great big smile.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Behind the old, mossy stone wall at the very end of the lane, {name}, Lumi the fox and Dream the bunny find a little green door that they have never noticed before, though they’ve walked past a hundred times. It creaks slowly open when they push it.',
  'Inside is a greenhouse full of flowers made entirely of glass: glass tulips, glass roses, glass daisies and delicate glass bluebells, each one as thin as a soap bubble. A gentle old mole called Grandpa Fern looks after every single one of them.',
  '“My glass flowers used to sparkle in the sunshine and sing in the breeze,” he sighs, polishing his little round spectacles on his waistcoat. “But for a long time now they’ve been dull and quiet, and I simply can’t work out why.”',
  'So they offer to help. First they water the glass flowers with a little copper watering can. Drip, drip, drip. But of course glass doesn’t drink, and the water only leaves little cloudy spots all over the petals.',
  'Next they polish every single petal with soft cloths, very, very gently so that nothing chips or breaks. Rub, rub, rub. The glass is perfectly clean now, but somehow the flowers are still dull and grey.',
  'Then Lumi sings them a sweet, soft song, and Dream hums along in harmony. But the glass flowers stay completely silent. Not a single chime. Grandpa Fern’s whiskers droop, and he sits down heavily on a flowerpot.',
  '“Maybe they just need cheering up,” says Dream. So she tickles a tall glass tulip with a feather, very politely, and Lumi makes a very funny face at a rose, with both cheeks puffed out. {name} laughs out loud. Even Grandpa Fern laughs a little, into his whiskers. But the glass flowers don’t make a single sound.',
  'They stop for a nice hot cup of tea, sitting in a row on the flowerpots. “When I was a very little mole, they sang every single morning,” says Grandpa Fern. “It was so bright in here that I had to shut my eyes and feel my way around!” {name} looks around slowly. It isn’t bright in here now. It’s dim, and a bit green, like the bottom of a pond. And that’s strange, because outside, it’s a sunny day.',
  '{name} lies down flat on the cool floor to have a really good think, looking straight up. And then {name} sees it. The glass roof isn’t clear at all. It’s dark and green and leafy. Ivy has grown right over the top of it!',
  '“The ivy isn’t being naughty. It just wanted something to climb,” says {name}. So they lift it off the roof, strand by strand, very gently, and build it a tall new trellis of its very own beside the door, where it can climb as high as it likes.',
  'Now the sunshine pours in through the clear glass roof, warm and golden as honey, filling every corner of the greenhouse with light for the first time in a very long while.',
  'All at once, the glass flowers begin to sparkle and gleam! They catch the sunlight and throw tiny rainbows everywhere they can reach: on the walls, across the floor, and on everyone’s noses and ears and tails.',
  'Then a soft breeze drifts in through the open door, and the flowers sway on their glass stems and chime a tinkly song together, like a hundred tiny silver bells ringing all at once. Ting, ting, ting-a-ling.',
  'And there in the corner, a tiny new glass bud slowly opens in the warm sunshine, the very first new flower in years. “I think I’ll call this one {name},” says Grandpa Fern, wiping his spectacles, with the biggest smile you’ve ever seen on a mole.',
];

export default {
  id: 'glass-flower-garden',
  title: 'The Glass Flower Garden',
  mood: 'daytime',
  genre: 'magic',
  blurb:
    'Behind a little green door in an old wall, you find a greenhouse full of flowers made of glass. Grandpa Fern the mole says they used to sparkle and sing, but now they’re dull and silent.',
  lesson:
    'Sometimes the answer is to step back, look at things from a new angle, and let the light in.',
  artStyle:
    'Delicate, sparkling magical picture-book art in luminous watercolor with crisp highlights: a hidden greenhouse behind a mossy stone wall, flowers made of clear and tinted glass (tulips, roses, daisies, bluebells), a gentle old mole gardener in a waistcoat and round spectacles, ivy covering the glass roof, a copper watering can, soft polishing cloths, sunlight pouring in, tiny rainbows scattered over walls and faces, a brand-new glass bud. Clear aqua, soft rose, leaf green and golden sunlight. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Gentle, glittering and wondrous.',
  scenes: [
    'A mossy stone wall with a little green door creaking open; the child, Lumi the orange fox and Dream the white bunny peeking in.',
    'A greenhouse full of glass flowers; Grandpa Fern the mole in a waistcoat and round spectacles.',
    'Grandpa Fern sighing among dull, grey glass flowers.',
    'The friends watering glass flowers, leaving cloudy spots.',
    'The friends polishing glass petals with soft cloths.',
    'Lumi singing and Dream humming to silent glass flowers; Grandpa Fern sitting on a flowerpot.',
    'Dream tickling a glass tulip with a feather while Lumi pulls a funny face at a glass rose; the flowers dull and still; Grandpa Fern trying to smile.',
    'Everyone sitting on flowerpots with cups of tea in the dim green light, Grandpa Fern telling a story; above him, a warm picture of his memory: himself as a little mole, blinking in a greenhouse blazing with morning sun and rainbows.',
    'The child lying on the floor looking up at a glass roof covered in dark green ivy.',
    'The friends gently lifting ivy onto a tall new trellis beside the door.',
    'Golden sunshine pouring in through the clear glass roof.',
    'Glass flowers sparkling, throwing tiny rainbows onto walls and everyone’s noses.',
    'Glass flowers swaying and chiming in a breeze, like tiny bells.',
    'A tiny new glass bud opening; Grandpa Fern smiling at the child.',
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
      ask: 'Which glass flower should {name} look at first: the glass rose, or the glass tulip?',
      options: [
        {
          icon: '🌹',
          label: 'The glass rose',
          line: '{name} peers into the glass rose. Every petal is as thin as a soap bubble.',
        },
        {
          icon: '🌷',
          label: 'The glass tulip',
          line: '{name} peers into the glass tulip. It is shaped just like a tiny cup.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'What should {name} do in the sunshine: twirl around, or hold out both hands?',
      options: [
        {
          icon: '💃',
          label: 'Twirl around',
          line: '{name} twirls slowly round and round in the warm golden light.',
        },
        {
          icon: '🙌',
          label: 'Hold out both hands',
          line: '{name} holds out both hands to catch the warm golden light.',
        },
      ],
    },
  ],
} satisfies StarterStory;
