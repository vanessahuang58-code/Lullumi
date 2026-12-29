import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Golden field, {name}.',
  'Hush, hush.',
  'Hello, scarecrow.',
  'Tiny mouse nest.',
  'Waves of wheat.',
  'Chirp, cricket.',
  'Lights go out.',
  'Stars peek.',
  'Hush… hush…',
  'Sleep, sleep.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'The day is almost over. {name}, Lumi and Dream walk into a big field of golden wheat.',
  'The wind blows, and the tall wheat bends. It makes a soft sound. “Hush… hush…”',
  'Mr. Button is a kind old scarecrow. He stands in the field all day. He waves his straw hand to say hello.',
  'Down low in the wheat, there are little round nests made of grass. Tiny mice are going to sleep in them.',
  'The wind blows again. The wheat moves up and down, like soft waves in the sea.',
  'The crickets sing a sleepy song. Chirr, chirr. Chirr, chirr.',
  'Far away, the lights in the farmhouse go out, one by one. The people are going to sleep too.',
  'The friends lie down in the soft wheat and look up. The first stars peek out.',
  'Mr. Button hums a quiet song. And the wheat whispers, “Hush… hush…”',
  '{name}’s eyes close. {name} feels sleepy and safe. Goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At the end of a long summer day, {name}, Lumi the fox and Dream the bunny walk into a field of tall, golden wheat.',
  'A soft wind blows across the field. The wheat bends and sways and whispers, “Hush… hush… hush.”',
  'In the middle stands Mr. Button, a kind old scarecrow with a patched hat. He waves a straw hand. “Welcome.”',
  'Low in the wheat, tiny harvest mice are tucking into round grass nests, no bigger than an apple.',
  'The wind brushes the wheat like a big, gentle hand. It moves in long golden waves, like the sea.',
  'Crickets begin to sing their evening song. Chirr, chirr. A sleepy hare curls up by the hedge.',
  'Far away, the farmhouse lights go out, one by one. The sky turns from orange to purple to blue.',
  'The friends lie down in a soft, flat spot and look up. The first stars are peeking out.',
  'Mr. Button hums a quiet tune. And the wheat whispers along: “Hush… hush… hush.”',
  '{name}’s eyes close. The field rocks everyone to sleep, gently, like a cradle. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At the end of a long summer day, when the sun is low and orange, {name}, Lumi the fox and Dream the bunny walk along a little path into a field of tall, golden wheat.',
  'A soft, warm wind blows across the field. All the wheat bends and sways together and whispers in a thousand tiny voices, “Hush… hush… hush.”',
  'In the middle of the field stands Mr. Button, a kind old scarecrow with a patched hat and two button eyes. He doesn’t scare anybody. He waves a straw hand. “Welcome, little ones.”',
  'Low in the wheat, tiny harvest mice are getting ready for bed. They curl their tails around the stalks and tuck into round nests woven from grass, no bigger than an apple.',
  'The wind brushes across the wheat like a big, gentle hand stroking a cat. The whole field moves in long golden waves, rolling slowly, like a calm sea.',
  'The crickets begin to sing their evening song. Chirr, chirr, chirr. A sleepy hare stretches, yawns and curls up in the long grass by the hedge, ears folded down.',
  'Far away, the farmhouse lights go out, one by one, window by window. The sky turns from orange to purple to a deep, velvety blue.',
  'The friends find a soft, flat spot in the wheat and lie down on their backs. Above them, the first stars are peeking out, shy and twinkly.',
  'Mr. Button hums a quiet, creaky tune, the oldest lullaby in the countryside. And all the wheat sways and whispers along with him: “Hush… hush… hush.”',
  '{name}’s eyes grow heavy and close. The golden field rocks everyone to sleep, gently, like a cradle in the wind. Goodnight, wheat. Goodnight, Mr. Button. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At the end of a long summer day, when the sun is low and orange and the shadows are long, {name}, Lumi the fox and Dream the bunny walk along a narrow path into a field of tall, golden wheat.',
  'A soft, warm wind blows across the field. All the wheat bends and sways together and whispers in a thousand tiny, papery voices, “Hush… hush… hush.”',
  'In the middle of the field stands Mr. Button, a kind old scarecrow with a patched hat, a stripy scarf and two big button eyes. He has never scared anybody. He waves a straw hand. “Welcome, little ones.”',
  'Low down in the wheat, tiny harvest mice are getting ready for bed. They curl their tails around the stalks to hold on, then tuck into round nests woven from grass, no bigger than an apple.',
  'The wind brushes across the wheat like a big, gentle hand stroking a sleeping cat. The whole field moves in long golden waves, rolling slowly from one side to the other, like a calm sea at dusk.',
  'The crickets begin to sing their evening song in the hedges. Chirr, chirr, chirr. A sleepy hare stretches, yawns and curls up in the long grass by the hedge, ears folded flat along her back.',
  'Far away across the fields, the farmhouse lights go out, one by one, window by window. The sky slowly turns from orange to purple to a deep, velvety blue.',
  'The friends find a soft, flat spot in the wheat and lie down on their backs, side by side. Above them, the first stars are peeking out, shy and twinkly, one here and one there.',
  'Mr. Button hums a quiet, creaky tune, the oldest lullaby in the whole countryside. And all the wheat sways and whispers along with him, soft as breathing: “Hush… hush… hush.”',
  '{name}’s eyes grow heavy and slowly close. The golden field rocks everyone to sleep, gently, like a cradle in the wind. Goodnight, wheat. Goodnight, Mr. Button. Goodnight, little mice. Goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At the end of a long summer day, when the sun is low and orange and the shadows stretch across the land, {name}, Lumi the fox and Dream the bunny walk along a narrow, dusty path into a field of tall, golden wheat that reaches up to their shoulders.',
  'A soft, warm wind blows across the field. All the wheat bends and sways together and whispers in a thousand tiny, papery voices, as if the whole field is telling a secret: “Hush… hush… hush.”',
  'In the middle of the field stands Mr. Button, a kind old scarecrow with a patched hat, a stripy scarf and two big button eyes. In all his years, he has never scared anybody, not even a sparrow. He waves a straw hand. “Welcome, little ones.”',
  'Low down in the wheat, tiny harvest mice are getting ready for bed. They curl their tails around the stalks to hold on tight, then tuck themselves into round nests woven from grass, each no bigger than an apple, swaying gently.',
  'The wind brushes across the wheat like a big, gentle hand stroking a sleeping cat. The whole field moves in long golden waves, rolling slowly from one side to the other, like a calm sea at dusk, shimmering in the last of the light.',
  'The crickets begin to sing their evening song in the hedgerows. Chirr, chirr, chirr. A sleepy hare stretches her long legs, yawns and curls up in the long grass by the hedge, ears folded flat along her back.',
  'Far away across the fields, the farmhouse lights go out, one by one, window by window, as everyone inside goes to bed. The sky slowly turns from orange to purple to a deep, velvety blue, like a curtain being drawn.',
  'The friends find a soft, flat spot in the wheat and lie down on their backs, side by side, with the stalks around them like walls. Above them, the first stars are peeking out, shy and twinkly, one here and one there.',
  'Mr. Button hums a quiet, creaky tune, the oldest lullaby in the whole countryside, older than the farmhouse and the fence. And all the wheat sways and whispers along with him, soft as breathing: “Hush… hush… hush.”',
  '{name}’s eyes grow heavy and slowly close. The golden field rocks everyone to sleep, gently, like a cradle in the wind. Goodnight, wheat. Goodnight, Mr. Button. Goodnight, little mice and sleepy hare. Goodnight.',
];

export default {
  id: 'hush-goes-the-wheat',
  title: 'Hush Goes the Wheat',
  mood: 'bedtime',
  genre: 'sleepy',
  blurb:
    'At the end of a summer day, {name} walks into a golden wheat field, where a kind scarecrow hums, harvest mice tuck into tiny nests and the wheat whispers, “Hush… hush… hush.”',
  lesson: 'Slowing down and listening to the quiet world helps our bodies get ready for sleep.',
  artStyle:
    'Warm, hushed bedtime picture-book art in soft golden watercolor and pastel with gentle rolling lines: a wide wheat field at sunset moving in long golden waves like a calm sea, a kind old scarecrow with a patched hat, stripy scarf and button eyes, tiny harvest mice curled in round grass nests on wheat stalks, a hare curled by a hedgerow, crickets, a distant farmhouse with lights going out one by one, a sky fading from orange to purple to velvet blue with the first shy stars, friends lying on their backs in a nest of wheat. Honey gold, wheat cream, lavender dusk and soft navy. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Peaceful and slow.',
  scenes: [
    'A golden wheat field at sunset; the child, Lumi the orange fox and Dream the white bunny walking along a narrow path.',
    'Wind sweeping the wheat; stalks bending and whispering.',
    'Mr. Button the kind scarecrow waving a straw hand.',
    'Tiny harvest mice curling into round grass nests on the stalks.',
    'The whole field moving in long golden waves.',
    'Crickets in the hedgerow; a hare curling up, ears flat.',
    'A distant farmhouse with lights going out; the sky turning purple and blue.',
    'The friends lying on their backs in the wheat watching the first stars.',
    'Mr. Button humming; the wheat swaying along.',
    'The friends asleep in the softly swaying field under the stars.',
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
      ask: 'What should {name} do with Mr. Button: shake his straw hand, or straighten his hat?',
      options: [
        {
          icon: '🤝',
          label: 'Shake his hand',
          line: '{name} shakes Mr. Button’s straw hand. It’s soft and tickly. He smiles his stitched smile.',
        },
        {
          icon: '🎩',
          label: 'Straighten his hat',
          line: '{name} gently straightens Mr. Button’s patched hat. “Thank you,” he creaks.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} listen for in the quiet field: the crickets, or the wind in the wheat?',
      options: [
        {
          icon: '🦗',
          label: 'The crickets',
          line: '{name} listens to the crickets. Chirr, chirr. Slow and steady.',
        },
        {
          icon: '🌾',
          label: 'The wind',
          line: '{name} listens to the wind in the wheat. Hush, hush. Slow and steady.',
        },
      ],
    },
  ],
} satisfies StarterStory;
