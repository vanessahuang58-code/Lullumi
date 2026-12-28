import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A patchwork quilt.',
  'Ripple! Tumble in!',
  'Tiny waves.',
  'Woolly sheep.',
  'Soft snow.',
  'Sleepy flowers.',
  'An empty square.',
  'Silver thread.',
  'Stitch, stitch.',
  'Out we climb.',
  'Snuggle down.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} has a special quilt. It is a blanket made of many squares, and every square has a picture sewn on it.',
  'Tonight, {name} touches the sea square. The water moves! {name}, Lumi and Dream fall right into the picture!',
  'Now they are as tiny as the pictures. They sail across the sea in a boat made from a button.',
  'Next they come to the farm square. Sheep made of soft wool are sleeping there. Shh.',
  'Next is the snow square. The snow is made of soft cotton. It falls without a sound.',
  'Next is the garden square. All the flowers are made of thread. They close up for the night.',
  'The last square is in the corner. There is nothing on it. It has no picture yet.',
  'The Moonmoths fly in with a needle and silver thread. “We can sew a picture here,” they say.',
  'In and out goes the silver thread. In and out. Now the last square has a picture too.',
  'It’s time to go back. The friends climb out of the quilt, and they are big again.',
  '{name} snuggles under the quilt. All the little pictures keep {name} warm.',
  'The sea is asleep. The sheep are asleep. The snow is asleep. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} has a patchwork quilt. Every square has a little stitched picture on it.',
  'Tonight, {name} touches the sea square. The stitched water ripples like real water! {name}, Lumi and Dream tumble right into the picture.',
  'Now they are as tiny as the pictures. They sail across the stitched sea in a little boat made from a button.',
  'Next is the farm square. Woolly sheep made of soft fluff are fast asleep. The friends tiptoe past.',
  'Next is the snowy square. Soft cotton snowflakes fall without a sound. Everything is quiet and white.',
  'Next is the garden square. The stitched flowers fold their petals up for the night. Goodnight, roses. Goodnight, daisies.',
  'In the corner is one square with no picture at all. “It’s waiting for somebody to finish it,” says Lumi.',
  'The Moonmoths flutter in with a needle and silver thread. “What shall we stitch?”',
  'In and out, in and out, goes the silver thread, until the new square is done. Now it shows three friends in a button boat.',
  'Then the friends climb up and out of the quilt, and they are big again. It’s time for bed.',
  '{name} snuggles under the quilt. Every square feels warm and full of good dreams.',
  'The sea, the sheep and the snow are all asleep. Goodnight, quilt. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} has a very special patchwork quilt. Every square has a little stitched picture on it: a sea, a farm, a snowy hill, a garden, and lots more.',
  'Tonight, at bedtime, {name} touches the blue sea square. It ripples like real water! And {name}, Lumi the fox and Dream the bunny tumble softly in.',
  'They are tiny now, as small as thimbles. They sail across the gentle stitched sea in a little boat made from a button, with a handkerchief for a sail.',
  'Next they hop into the farm square. Woolly sheep made of soft white fluff are fast asleep in a field of green velvet, snoring very quietly.',
  'Next they wander into the snowy square. Soft cotton snowflakes drift down without a sound, and little snowmen made of buttons smile at them.',
  'Next they tiptoe into the garden square. The stitched flowers are slowly folding up their petals, one by one, getting ready for the night.',
  'In the very corner, they find one square with no picture at all, just plain soft cloth. “This square is waiting for a picture,” says Lumi quietly.',
  'Just then, the Moonmoths flutter in, carrying a tiny needle and a spool of silver thread. “We’ve come to stitch the new square,” they say. “What shall it be?”',
  'In and out, in and out, the silver thread goes, shining in the moonlight. Stitch by stitch, the empty square fills up, until the new picture is finished.',
  'Then the friends climb up and out of the quilt, one after another. And as soon as they step out, they are big again, back in {name}’s cozy bedroom.',
  '{name} snuggles down under the quilt and pulls it right up. Every single square feels warm and soft and full of good dreams waiting to happen.',
  'The stitched sea is calm. The woolly sheep are asleep. The cotton snow is still. And the brand-new square shines softly in the corner. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} has a very special patchwork quilt, made by hand a long time ago. Every square has a little stitched picture on it: a sea, a farm, a snowy hill, a garden, and lots and lots more.',
  'Tonight, at bedtime, {name} touches the blue sea square with one finger. It ripples, just like real water! And {name}, Lumi the fox and Dream the bunny tumble softly in.',
  'They are tiny now, as small as thimbles. They sail across the gentle stitched sea in a little boat made from a big wooden button, with a lacy handkerchief for a sail.',
  'Next they hop over the stitches into the farm square. Woolly sheep made of soft white fluff are fast asleep in a field of green velvet, snoring very, very quietly.',
  'Next they wander into the snowy square. Soft cotton snowflakes drift down all around them without a single sound, and little snowmen with button eyes smile at them.',
  'Next they tiptoe into the garden square. The stitched flowers are slowly folding up their petals, one by one, like tiny umbrellas, getting ready for the night.',
  'In the very corner of the quilt, they find one square with no picture at all, just plain, soft, empty cloth. “This square is waiting for a picture,” says Lumi quietly.',
  'Just then, the Moonmoths flutter in, carrying a tiny silver needle and a spool of shimmering silver thread. “We’ve come to stitch the new square,” they say. “What shall it be?”',
  'In and out, in and out, the silver thread goes, shining in the moonlight. Stitch by careful stitch, the empty square fills up, until at last the new picture is finished.',
  'Then the friends climb up and out of the quilt, one after another. And as soon as they step out, they grow big again, and they’re back in {name}’s cozy, quiet bedroom.',
  '{name} snuggles down under the quilt and pulls it right up to the chin. Every single square feels warm and soft and full of good dreams, just waiting to happen.',
  'The stitched sea is calm. The woolly sheep are asleep. The cotton snow is still. And the brand-new square shines softly in the corner, like a little moon. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} has a very special patchwork quilt, made by hand a long, long time ago and passed down with love. Every square has a little stitched picture on it: a sea, a farm, a snowy hill, a garden, and lots and lots more besides.',
  'Tonight, just at bedtime, {name} touches the blue sea square with one finger. To everyone’s surprise, it ripples, just like real water in a pond! And {name}, Lumi the fox and Dream the bunny tumble softly in, like falling into a feather bed.',
  'They are tiny now, as small as thimbles. They sail across the gentle stitched sea in a little boat made from a big wooden button, with a lacy handkerchief for a sail, and the stitched waves rock them slowly up and down.',
  'Next they hop over the thick stitches into the farm square. Woolly sheep made of soft white fluff are fast asleep in a field of green velvet, under a little felt tree, snoring very, very quietly, so as not to wake each other.',
  'Next they wander into the snowy square. Soft cotton snowflakes drift down all around them without a single sound, landing on their noses, and little snowmen with button eyes and wool scarves smile at them as they pass.',
  'Next they tiptoe into the garden square. The stitched flowers are slowly folding up their petals, one by one, like tiny umbrellas being closed, getting ready for a long and peaceful night of sleep.',
  'In the very corner of the quilt, they find one square with no picture at all, just plain, soft, empty cloth, the color of cream. “I think this square is waiting for a picture,” says Lumi quietly. “Every quilt needs a new one, now and then.”',
  'Just then, the Moonmoths flutter in on silent wings, carrying a tiny silver needle and a spool of shimmering silver thread between them. “We’ve come to stitch the new square,” they say softly. “What shall it be?”',
  'In and out, in and out, the silver thread goes, shining in the moonlight that falls through the window. Stitch by careful stitch, the empty square slowly fills up, until at last the new picture is finished and glowing.',
  'Then the friends climb up and out of the quilt, one after another, over the soft hills of the patches. And as soon as they step out, they grow big again, and they’re back in {name}’s cozy, quiet, moonlit bedroom.',
  '{name} snuggles down under the quilt and pulls it right up to the chin, the way it feels best. Every single square feels warm and soft and full of good dreams, all just waiting quietly to happen.',
  'The stitched sea is calm and still. The woolly sheep are fast asleep. The cotton snow has stopped falling. And the brand-new square shines softly in the corner, like a little moon of its own. Goodnight, quilt. Goodnight, {name}.',
];

export default {
  id: 'goodnight-quilt',
  title: 'The Goodnight Quilt',
  mood: 'bedtime',
  genre: 'sleepy',
  blurb:
    'Every square of your patchwork quilt has a little stitched picture. Tonight the sea square ripples, and you, Lumi and Dream tumble inside, as tiny as thimbles, for a journey across the quilt.',
  lesson: 'Cozy things hold our memories, and there’s always room for a new happy one.',
  artStyle:
    'Soft, tactile bedtime picture-book art in watercolor with fabric textures, felt and visible stitching: a patchwork quilt seen up close as a landscape, a stitched blue sea with a button boat and handkerchief sail, sheep of white fluff on green velvet, cotton snowflakes and button-eyed snowmen, embroidered flowers folding up, a plain cream corner square, Moonmoths with a tiny silver needle and shimmering thread. Warm cream, faded blue, sage green, rose and silver. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Cozy, handmade and quiet.',
  scenes: [
    'A cozy moonlit bedroom with a patchwork quilt, each square showing a stitched picture.',
    'The child touching the sea square as it ripples; the friends tumbling in.',
    'The tiny child, Lumi the orange fox and Dream the white bunny sailing a button boat on a stitched sea.',
    'Woolly sheep of white fluff asleep in a green velvet field under a felt tree.',
    'Cotton snowflakes drifting down; little button-eyed snowmen smiling.',
    'Embroidered flowers folding their petals up like tiny umbrellas.',
    'A plain, empty cream square in the corner of the quilt; the friends looking at it.',
    'Moonmoths arriving with a tiny silver needle and a spool of shimmering thread.',
    'Silver thread going in and out, a new picture appearing on the square.',
    'The friends climbing out of the quilt, growing big again in the bedroom.',
    'The child snuggled under the quilt pulled up to the chin.',
    'The sleeping quilt in moonlight, the new square glowing softly in the corner.',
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
      ask: 'How should {name} steer the button boat: with a sewing-pin paddle, or by blowing on the sail?',
      options: [
        {
          icon: '📍',
          label: 'A pin paddle',
          line: '{name} paddles slowly with a sewing pin. Dip, dip, dip, across the stitched waves.',
        },
        {
          icon: '🌬️',
          label: 'Blow on the sail',
          line: '{name} blows gently on the sail. Whoosh. The button boat glides to the shore.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} ask the Moonmoths to stitch: the three friends together, or the big round moon?',
      options: [
        {
          icon: '🦊',
          label: 'The three friends',
          line: '“Us three, together,” says {name}. The Moonmoths smile and start stitching.',
        },
        {
          icon: '🌕',
          label: 'The big round moon',
          line: '“The big round moon,” says {name}. The Moonmoths smile and start stitching.',
        },
      ],
    },
  ],
} satisfies StarterStory;
