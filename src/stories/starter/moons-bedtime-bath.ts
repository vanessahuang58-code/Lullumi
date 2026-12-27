import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Look. The moon.',
  'A dusty moon.',
  'Tiptoe, tiptoe.',
  'Splash, splash.',
  'Bubbles!',
  'In you go, moon.',
  'Scrub, scrub.',
  'Hum, hum.',
  'Pat, pat. Dry.',
  'Up, up, moon.',
  'So bright!',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s bedtime. {name} looks out at the moon. It isn’t very bright.',
  '“I’m dusty and tired,” says the moon. “I need a bath.”',
  '{name}, Lumi and Dream tiptoe out in their pajamas to help.',
  'They find a bath on the hill. They fill it with water.',
  'Dream blows soft bubbles. They glow like little lights.',
  'The moon floats down, very slowly. She sits in the warm bath.',
  'They wash her with a soft sponge. The dust comes off and turns into tiny stars.',
  'The moon hums a sleepy song. Hmm, hmm.',
  'The Moonmoths bring her a soft towel. Pat, pat. Now she’s dry.',
  'The moon is clean and bright. She floats back up to the sky.',
  'She lights the way home. She shines on {name}’s bed.',
  'Goodnight, moon. Goodnight, {name}. Sleep tight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At bedtime, {name} looks out of the window. The moon looks dim and dusty.',
  '“I’ve shined all month,” sighs the moon. “I need a bath, but the lake is so far.”',
  '{name}, Lumi and Dream tiptoe out in pajamas. Lumi’s tail lights the way.',
  'On the hill, they fill an old tin bath with water and sweet-smelling flowers.',
  'Dream blows bubbles. They float up, glowing softly, like tiny lanterns.',
  'The moon floats down, slowly, slowly, and settles into the warm bath.',
  'They wash her with a soft cloud sponge. The dust becomes tiny new stars.',
  'The moon hums a sleepy song. The frogs by the stream hum along.',
  'The Moonmoths bring a towel made of mist. Pat, pat, pat. All dry.',
  'The moon floats back up into the sky, clean and shining silver.',
  'She lights the path home, and lays her soft light across {name}’s bed.',
  'The moon winks through the window. Goodnight, {name}. Sleep tight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At bedtime, {name} looks out of the window to say goodnight to the moon. But tonight, the moon looks dim and grey and dusty, like an old forgotten teacup.',
  '“I’ve been shining every night this month,” sighs the moon softly. “Now I’m covered in star dust. I need my bath. But the lake is so far away, and I’m so tired.”',
  'So {name}, Lumi the fox and Dream the bunny tiptoe outside in their pajamas and slippers. Lumi’s tail glows like a little lantern to light the way.',
  'On top of the hill, they fill an old tin bath with cool water from the stream. {name} adds a handful of sweet-smelling flowers. They float on top, turning slowly.',
  'Dream blows bubbles from a little wand. They drift up into the night, glowing softly, like tiny round lanterns. Pop, pop, so quietly.',
  'Then the moon floats down from the sky, slowly, slowly, as gentle as a feather, and settles into the bath with a long, happy sigh. Somehow, she fits just right.',
  'They wash her with a sponge made from a soft little cloud. Swish, swish. And all the dust that floats away turns into tiny new stars that twinkle in the sky.',
  'The moon hums a sleepy song while they wash her. Down by the stream, the frogs hum along, low and slow. Everything is very, very quiet.',
  'The Moonmoths flutter in with a towel made of silver mist. Pat, pat, pat, they dry her softly, all the way round.',
  'Then the moon floats back up into the sky, round and clean and shining silver, brighter than she has been all month.',
  'She lights up the path home for the three friends, and when {name} is tucked into bed, she lays her soft light across the blanket like a quilt.',
  'Through the window, the moon gives a little wink. And around her twinkle all the tiny new stars they made. Goodnight, moon. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At bedtime, {name} looks out of the window to say goodnight to the moon, like always. But tonight, the moon looks dim and grey and dusty, like an old teacup forgotten at the back of a cupboard.',
  '“I’ve been shining every single night this month,” sighs the moon, in a soft, sleepy voice. “Now I’m covered in star dust. I need my bath. But the lake is so far away, and I’m so very tired.”',
  'So {name}, Lumi the fox and Dream the bunny tiptoe outside in their pajamas and slippers, quiet as mice. Lumi’s tail glows like a little lantern, lighting the path through the dewy grass.',
  'On top of the hill, they fill an old tin bath with cool, clear water from the stream, one bucket at a time. {name} adds a handful of sweet-smelling flowers. They float on top, turning slowly round and round.',
  'Dream blows bubbles from a little wand. They drift up into the night sky, glowing softly, like tiny round lanterns. Pop, pop, they go, so quietly you can hardly hear them.',
  'Then the moon floats down from the sky, slowly, slowly, as gentle as a falling feather, and settles into the bath with a long, happy sigh. Somehow, she fits just right.',
  'They wash her with a sponge made from a soft little cloud. Swish, swish, swish. And all the dust that floats away from her turns into tiny new stars, which drift up and twinkle in the sky.',
  'The moon hums a sleepy song while they wash her, low and soft. Down by the stream, the frogs hum along, slow and deep. Everything on the hill is very, very quiet and calm.',
  'The Moonmoths flutter in with a towel made of silver mist. Pat, pat, pat, they dry her softly, all the way round, until she glows.',
  'Then the moon floats gently back up into the sky, round and clean and shining silver, brighter and happier than she has been all month long.',
  'She lights up the path home for the three sleepy friends, and when {name} is tucked into bed, she lays her soft silver light across the blanket like a quilt.',
  'Through the window, the moon gives a little wink. And all around her twinkle the tiny new stars they made together. Goodnight, moon. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At bedtime, {name} looks out of the window to say goodnight to the moon, just like every night. But tonight, the moon looks dim and grey and dusty, like an old china teacup that has been forgotten at the very back of a cupboard for years.',
  '“I’ve been shining every single night this month, without a break,” sighs the moon, in a soft, sleepy voice like wind through curtains. “Now I’m covered in star dust from top to bottom. I need my bath. But the lake is so far away, and I’m so very tired.”',
  'So {name}, Lumi the fox and Dream the bunny tiptoe outside in their pajamas and slippers, quiet as mice. Lumi’s tail glows like a little lantern, lighting the path through the cool, dewy grass, past the sleeping flowers.',
  'On top of the hill, they fill an old tin bath with cool, clear water from the stream, one careful bucket at a time. {name} adds a handful of sweet-smelling flowers. They float on top of the water, turning slowly round and round like tiny boats.',
  'Dream blows bubbles from a little wand, very gently. They drift up into the night sky, glowing softly from inside, like tiny round lanterns. Pop, pop, they go, so quietly that you can hardly hear them at all.',
  'Then the moon floats down from the sky, slowly, slowly, as gentle as a feather drifting from a pillow, and settles into the bath with a long, happy sigh. Somehow, the way things are at night, she fits just right.',
  'They wash her with a sponge made from a soft little cloud. Swish, swish, swish, in slow circles. And all the dust that floats away from her turns into tiny new stars, which drift up and up and settle in the sky to twinkle.',
  'The moon hums a sleepy song while they wash her, low and soft, like a lullaby from long ago. Down by the stream, the frogs hum along, slow and deep. Everything on the hill is very, very quiet and calm.',
  'The Moonmoths flutter in on silent wings, carrying a towel made of silver mist between them. Pat, pat, pat, they dry her softly, all the way round, until every part of her glows.',
  'Then the moon floats gently back up into the sky, round and clean and shining silver, brighter and happier than she has been all month long. The whole hill glows in her light.',
  'She lights up the winding path home for the three sleepy friends, and when {name} is finally tucked into bed, she lays her soft silver light across the blanket, like a quilt made of moonbeams.',
  'Through the window, the moon gives a slow, sleepy wink. And all around her twinkle the tiny new stars that they made together tonight. Goodnight, moon. Goodnight, stars. Goodnight, {name}.',
];

export default {
  id: 'moons-bedtime-bath',
  title: 'The Moon’s Bedtime Bath',
  mood: 'bedtime',
  genre: 'sleepy',
  blurb:
    'Tonight the moon looks dim and dusty after a whole month of shining, and she’s too tired to reach the lake for her bath. So you, Lumi and Dream fill an old tin bath on the hill.',
  lesson: 'Taking care of someone can be gentle and quiet, and rest helps everyone shine again.',
  artStyle:
    'Soft, dreamy bedtime picture-book art in hazy watercolor with gentle glows: a big round moon with a sleepy face, dim and dusty at first, a moonlit hilltop with an old tin bath of starry water and floating flowers, softly glowing bubbles like little lanterns, the moon settling into the bath, a cloud sponge, dust turning into tiny new stars, frogs by a stream, Moonmoths carrying a silver mist towel, a clean silver moon laying light across a child’s blanket. Deep indigo, soft silver and gentle lavender. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Calm, slow and cozy.',
  scenes: [
    'A cozy bedroom at night: the child at the window looking at a dim, dusty moon.',
    'The moon with a tired, sleepy face, sighing; star dust on her.',
    'The child, Lumi the orange fox and Dream the white bunny tiptoeing out in pajamas, Lumi’s tail glowing.',
    'An old tin bath on a moonlit hill, filled with water and floating flowers.',
    'Dream blowing softly glowing bubbles that drift up like lanterns.',
    'The moon floating gently down into the tin bath with a happy sigh.',
    'The friends washing the moon with a cloud sponge; dust becoming tiny stars.',
    'The moon humming; frogs by the stream humming along; a hushed hilltop.',
    'Moonmoths carrying a towel of silver mist, patting the moon dry.',
    'The clean, shining moon floating back up into the sky.',
    'The moon lighting the path home and laying silver light over the child’s blanket.',
    'The moon winking through the window, surrounded by tiny new stars; the child asleep.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'What should {name} put in the moon’s bath: soft lavender, or pink rose petals?',
      options: [
        {
          icon: '💜',
          label: 'Soft lavender',
          line: '{name} sprinkles in a little lavender. It smells like sleep, and the water turns a little purple.',
        },
        {
          icon: '🌹',
          label: 'Rose petals',
          line: '{name} scatters in some pink rose petals. They drift like little pink clouds on the water.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} whisper to the moon before she goes: “Goodnight,” or “Thank you for shining”?',
      options: [
        {
          icon: '🌙',
          label: '“Goodnight”',
          line: '“Goodnight, moon,” whispers {name}. “Goodnight, little one,” the moon whispers back.',
        },
        {
          icon: '✨',
          label: '“Thank you for shining”',
          line: '“Thank you for shining,” whispers {name}. The moon glows a little warmer.',
        },
      ],
    },
  ],
} satisfies StarterStory;
