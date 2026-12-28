import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Rain stops.',
  'A grey rainbow.',
  'Buckets! Brushes!',
  'Red. Orange.',
  'Yellow. Green.',
  'Blue. Sniff, sniff.',
  'Paint, paint.',
  'Where is purple?',
  'Dream’s nose!',
  '{name} dabs. Purple!',
  'Whee! Slide!',
  'A purple dot. Ha!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'The rain stops. {name}, Lumi and Dream look up to see the rainbow.',
  'But she is all grey! “The storm shook my colors off,” she says. She is sad.',
  'Her colors fell on the ground. So the friends get buckets and brushes to pick them up.',
  'They get red from the strawberries. They get orange from the pumpkins.',
  'They get yellow from the sunflowers. They get green from the frog pond.',
  'They get blue from the bluebells. Dream stops to smell a purple flower.',
  'Then they go up a ladder and paint the rainbow, one stripe at a time.',
  'But the last stripe is still grey. They have no purple!',
  '{name} looks at Dream and laughs. Dream’s nose is purple!',
  'The purple came off the flower when Dream smelled it! {name} uses it to paint the last stripe.',
  'Now the rainbow is bright! “Slide down me!” she says. Whee!',
  'And Dream’s nose still has a little purple dot.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The rain stops. {name}, Lumi and Dream look up, waiting for the rainbow.',
  'Out she comes, but she is all grey. “The storm shook my colors off,” she sniffs.',
  'Her colors have splashed all over the land. They grab buckets and big brushes.',
  'They scoop red from the strawberry patch, and orange from the pumpkin field.',
  'They scoop yellow from the sunflowers, and green from the frog pond. Ribbit!',
  'They scoop blue from the bluebell wood. Dream stops to sniff a lavender bush.',
  'Up a ladder they go, painting the rainbow’s stripes, one by one.',
  'But the last stripe is still grey. There’s no purple anywhere!',
  'Then {name} looks at Dream and giggles. Dream’s nose is bright purple!',
  'The lavender left its color on Dream’s nose. {name} dabs it off and paints the stripe.',
  'The rainbow shines bright across the whole sky. “Thank you! Slide down!” Whee!',
  'Everything is colorful again. And Dream’s nose still has a tiny purple dot. Dream loves it.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At last the rain stops, drip, drop, drip. {name}, Lumi the fox and Dream the bunny splash outside and look up at the sky, waiting for the rainbow to come out.',
  'Out she comes, slowly, stretching across the sky. But she is all grey, like a cloudy day. “The storm shook all my colors off,” she sniffs sadly. “Now I’m just grey.”',
  'Her colors have splashed down all over the land, like spilled paint. So {name} grabs buckets, and Lumi and Dream grab paintbrushes as tall as they are.',
  'First they scoop up red from the strawberry patch, where it puddled between the berries. Then they scoop orange from the pumpkin field, all warm and glowy.',
  'Next they scoop yellow from the tall sunflowers, and green from the frog pond. “Ribbit,” says a frog, now slightly less green than before.',
  'Then they scoop blue from the bluebell wood, cool and bright. On the way back, Dream stops to sniff a big lavender bush, very deeply. Sniiiff.',
  'Up a tall ladder they go, and they start to paint the rainbow’s stripes, one by one. Red, orange, yellow, green, blue. Swish, swish, swish.',
  'But the very last stripe is still grey. They need purple, and they’ve looked everywhere: under the bridge, in the clouds, behind the hill. There’s no purple anywhere!',
  'Then {name} looks at Dream and starts to giggle. Right on the end of Dream’s little nose is a big blob of bright purple!',
  'The lavender left its color on Dream’s nose! {name} dabs the purple off very gently with a brush and paints the very last stripe. Swish!',
  'The rainbow shines bright and beautiful across the whole sky. “Thank you!” she beams. “Now slide down!” And whee, down they slide, all the way to the ground.',
  'Everything is colorful again: the strawberries, the pumpkins, the pond. And Dream’s nose still has one tiny purple dot on the end. Dream thinks it’s very fancy.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At last the rain stops, drip, drop, drip, plop. {name}, Lumi the fox and Dream the bunny splash outside in their boots and look up at the sky, waiting for the rainbow to come out.',
  'Out she comes, slowly, stretching right across the sky. But she is all grey, like a dull, cloudy day. “The storm shook all my colors off,” she sniffs sadly. “Now I’m just plain grey.”',
  'Her colors have splashed down all over the land below, like spilled paint pots. So {name} grabs some buckets, and Lumi and Dream grab paintbrushes as tall as they are.',
  'First they scoop up red from the strawberry patch, where it has puddled between the berries. Then they scoop orange from the pumpkin field, all warm and glowing like a sunset.',
  'Next they scoop yellow from the tall, nodding sunflowers, and green from the frog pond. “Ribbit,” says a frog, looking down at itself, now slightly less green than before.',
  'Then they scoop blue from the bluebell wood, cool and bright as the sea. On the way back, Dream stops to sniff a big purple lavender bush, very, very deeply. Sniiiiff.',
  'Up a tall wobbly ladder they go, and they start to paint the rainbow’s stripes, one by one, in the right order. Red, orange, yellow, green, blue. Swish, swish, swish.',
  'But the very last stripe is still grey. They need purple, and they’ve looked everywhere: under the bridge, up in the clouds, behind the hill and inside the shed. There’s no purple anywhere!',
  'Then {name} looks at Dream and starts to giggle, and can’t stop. Right on the very end of Dream’s little pink nose is a big, round blob of bright purple!',
  'The lavender left its color behind on Dream’s nose! {name} dabs the purple off very gently with the tip of a brush, climbs the ladder, and paints the very last stripe. Swish!',
  'The rainbow shines bright and beautiful across the whole sky, every color glowing. “Thank you!” she beams. “Now slide down!” And whee, down they slide, all the way to the soft wet grass.',
  'Everything is colorful again: the strawberries, the pumpkins, the pond and the bluebells. And Dream’s nose still has one tiny purple dot on the end. Dream thinks it looks very fancy indeed.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At last the rain stops, drip, drop, drip, plop, and the clouds begin to drift apart. {name}, Lumi the fox and Dream the bunny splash outside in their wellington boots and look up at the sky, waiting eagerly for the rainbow to come out.',
  'Out she comes, slowly, stretching her long arc right across the sky. But she is all grey, like a dull, drizzly day. “The storm shook all my colors right off,” she sniffs sadly, with a wobble in her voice. “Now I’m just plain grey.”',
  'Her colors have splashed down all over the land below, like paint pots knocked off a shelf. So {name} grabs some buckets, and Lumi and Dream grab paintbrushes that are taller than they are, and off they go.',
  'First they scoop up red from the strawberry patch, where it has puddled in shiny pools between the berries. Then they scoop orange from the pumpkin field, all warm and glowing like a sunset that has fallen to the ground.',
  'Next they scoop yellow from the tall, nodding sunflowers, careful not to bump the bees, and green from the frog pond. “Ribbit,” says a frog, looking down at itself with some concern, now slightly less green than it was before.',
  'Then they scoop blue from the bluebell wood, cool and bright as the sea on a summer morning. On the way back, Dream stops to sniff a big, bushy lavender plant, very, very deeply, nose right in the flowers. Sniiiiiff.',
  'Up a tall, wobbly ladder they go, and they start to paint the rainbow’s stripes, one by one, in exactly the right order. Red, orange, yellow, green, blue. Swish, swish, swish, with long, careful strokes.',
  'But the very last stripe is still grey. They need purple, and they’ve looked absolutely everywhere: under the bridge, up in the clouds, behind the hill, and even inside the garden shed. There’s no purple anywhere at all!',
  'Then {name} looks over at Dream and starts to giggle, and simply can’t stop. Right on the very end of Dream’s little pink nose is a big, round, perfect blob of bright purple!',
  'The lavender left its color behind on Dream’s nose! {name} dabs the purple off very gently with the tip of a brush, so it doesn’t tickle too much, climbs to the top of the ladder, and paints the very last stripe. Swish!',
  'The rainbow shines bright and beautiful across the whole wide sky, every single color glowing. “Thank you, thank you!” she beams. “Now, slide down!” And whee, down they slide, all the way along her arc to the soft, wet grass.',
  'Everything in the valley is colorful again: the strawberries, the pumpkins, the pond and the bluebells. And Dream’s nose still has one tiny purple dot on the very end of it. Dream thinks it looks extremely fancy, and refuses to wash it off.',
];

export default {
  id: 'rainbow-who-lost-her-colors',
  title: 'The Rainbow Who Lost Her Colors',
  mood: 'daytime',
  genre: 'magic',
  blurb:
    'After the storm, the rainbow comes out all grey. The wind shook her colors off, and they’ve splashed all over the land. So you grab buckets and giant paintbrushes and set off to scoop them up.',
  lesson: 'Working together and looking closely helps us put things right, one color at a time.',
  artStyle:
    'Bright, joyful magical picture-book art in juicy watercolor with paint splashes: a grey rainbow with a sad face arching over a rain-washed valley, puddles of color in a strawberry patch, a pumpkin field, tall sunflowers, a frog pond and a bluebell wood, buckets of glowing paint, paintbrushes taller than the animals, a wobbly ladder against the sky, a bunny with a purple blob on its nose, friends sliding down a vivid rainbow. Every color of the rainbow against fresh green and rinsed blue sky. Lumi is a small orange fox with a glowing tail, Dream a white bunny with a pink nose. Cheerful, colorful and clear.',
  scenes: [
    'Rain stopping over a valley; the child, Lumi the orange fox and Dream the white bunny in boots looking up.',
    'A grey rainbow with a sad face arching across the sky.',
    'Splashes of color all over the land; the friends grabbing buckets and huge paintbrushes.',
    'Scooping red from a strawberry patch and orange from a pumpkin field.',
    'Scooping yellow from sunflowers and green from a frog pond; a frog looking down at itself.',
    'Scooping blue in a bluebell wood; Dream sniffing a lavender bush deeply.',
    'The friends up a wobbly ladder painting red, orange, yellow, green and blue stripes.',
    'One stripe still grey; the friends searching under a bridge and behind a hill.',
    'The child giggling at a big blob of purple on the end of Dream’s nose.',
    'The child dabbing purple off Dream’s nose and painting the last stripe.',
    'The bright, glowing rainbow; the friends sliding down it, whee!',
    'The colorful valley again; Dream proudly showing a tiny purple dot on her nose.',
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
      ask: 'What should {name} carry: a whole stack of buckets, or one great big bucket?',
      options: [
        {
          icon: '🪣',
          label: 'A stack of buckets',
          line: '{name} carries a wobbly stack of buckets, one for every color.',
        },
        {
          icon: '🛢️',
          label: 'One giant bucket',
          line: '{name} rolls along one giant bucket, big enough to hold a whole color.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Where should {name} look for purple one last time: under the bridge, or up in the clouds?',
      options: [
        {
          icon: '🌉',
          label: 'Under the bridge',
          line: '{name} peeks under the bridge one more time. Only a sleepy troll-shaped rock. No purple.',
        },
        {
          icon: '☁️',
          label: 'Up in the clouds',
          line: '{name} peeks up into the clouds one more time from the top of the ladder. Only fluff. No purple.',
        },
      ],
    },
  ],
} satisfies StarterStory;
