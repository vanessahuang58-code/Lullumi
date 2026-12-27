import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Flat pillow. Oh no.',
  'A little cloud!',
  'Up, up, up.',
  'The pillow factory.',
  'Fluff, fluff.',
  'The jar is empty.',
  'Big yawn!',
  'Yawn, yawn, yawn.',
  'Stitch, stitch.',
  'Float home.',
  'So soft.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s bedtime. But {name}’s pillow is as flat as a pancake.',
  'Tap, tap. A little cloud is at the window. “Climb on!” it says.',
  '{name}, Lumi and Dream ride on the cloud. Up, up they go.',
  'They come to a place in the sky where pillows are made.',
  'Little lambs jump on the clouds. That makes the clouds soft. Boing, boing.',
  '“Oh no,” says a lamb. “We put yawns in the pillows to make them sleepy. But our jar of yawns is empty!”',
  '{name} knows what to do. {name} yawns a big, big yawn. Yaaawn!',
  'Then everyone yawns. The yawns go into the jar, soft and glowing.',
  'Now they can make a pillow! The Moonmoths stitch a pillowcase to go over it.',
  'The cloud takes them home, slowly, slowly.',
  '{name} lies down on the new pillow. It’s made of a cloud!',
  'It’s so soft and so sleepy. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At bedtime, {name} lies down. Oh dear. The pillow is as flat as a pancake.',
  'Tap, tap. A little cloud floats at the window. “Climb aboard,” it whispers.',
  '{name}, Lumi and Dream climb on. The cloud floats gently up past the roofs.',
  'High in the sky is the Cloud Pillow Factory, with chimneys puffing little clouds.',
  'Inside, fluffy cloud lambs bounce on clouds to make them soft. Boing, boing.',
  '“Oh no,” says the oldest lamb. “We put yawns in the pillows to make them sleepy. But our jar of yawns is empty!”',
  '{name} has an idea. {name} opens wide and gives the biggest, sleepiest yawn.',
  'Lumi yawns. Dream yawns. The lambs yawn. The jar fills with soft, glowing yawns.',
  'The lambs stuff a new pillow. The Moonmoths stitch a cover out of moonlight.',
  'The little cloud carries everyone home, drifting slowly, slowly through the stars.',
  '{name} lies down on the new pillow. It is soft as a cloud, because it is one.',
  'And every time {name} yawns, it gets a little softer. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At bedtime, {name} snuggles down to sleep. But oh dear, the pillow is as flat as a pancake. Squish. There’s no puff left in it at all.',
  'Tap, tap, tap. A little white cloud is floating at the window. “Climb aboard,” it whispers. “I know a place where pillows are made.”',
  '{name}, Lumi the fox and Dream the bunny climb onto the cloud. It feels like a soft, bouncy bed. Gently, it floats up, up, past the sleeping rooftops.',
  'High in the sky, among the stars, is the Cloud Pillow Factory. It is made of puffy clouds, and its round chimneys puff out tiny clouds like smoke rings.',
  'Inside, fluffy cloud lambs are hard at work. They bounce on the clouds to make them soft. Boing, boing, boing. Then they pat them into pillow shapes.',
  '“Oh no,” sighs the oldest lamb. “Our big jar of yawns is empty. Every pillow needs yawns inside to make it soft and sleepy. Without them, it won’t puff.”',
  '{name} has an idea. {name} stretches both arms up high, opens wide, and gives the biggest, longest, sleepiest yawn ever. Yaaaaawn.',
  'Lumi yawns too. Then Dream. Then all the lambs, one after another. Every yawn floats into the jar as a soft, glowing puff, until the jar is full.',
  'The lambs stuff a brand-new pillow full of yawns. The Moonmoths flutter around it, stitching a pillowcase from a thread of silver moonlight.',
  'Then the little cloud carries everyone home, drifting slowly, slowly through the stars, with the new pillow held safe in {name}’s arms.',
  'Back in bed, {name} lies down on the new pillow. It is the softest pillow in the whole world, as soft as a cloud, because it is one.',
  'And here is the secret: every time {name} yawns, the pillow gets a little bit softer and a little bit sleepier. Yawn. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At bedtime, {name} snuggles down under the blanket, ready to sleep. But oh dear, the pillow is as flat as a pancake. Squish. There’s no puff left in it at all, not even a little bit.',
  'Tap, tap, tap. Something is at the window. It’s a little white cloud, floating just outside. “Climb aboard,” it whispers softly. “I know a place where pillows are made.”',
  '{name}, Lumi the fox and Dream the bunny climb carefully onto the cloud. It feels like a soft, bouncy bed. Gently, gently, it floats up, up, past the chimneys and the sleeping rooftops.',
  'High in the sky, tucked among the stars, is the Cloud Pillow Factory. It is built entirely from puffy clouds, and its round chimneys puff out tiny clouds into the night, like smoke rings.',
  'Inside, fluffy cloud lambs are hard at work. They bounce on the clouds to make them soft and springy. Boing, boing, boing. Then they pat them, very gently, into pillow shapes.',
  '“Oh no,” sighs the oldest lamb, peering into a big glass jar. “Our jar of yawns is empty. Every pillow needs yawns inside to make it soft and sleepy. Without them, it simply won’t puff.”',
  '{name} has an idea. {name} stretches both arms up high, opens wide, and gives the biggest, longest, sleepiest yawn ever. Yaaaaawn. It floats out like a little glowing bubble.',
  'Lumi yawns too. Then Dream. Then all the lambs, one after another, until the whole factory is yawning. Every yawn floats into the jar as a soft, glowing puff, until the jar is full to the top.',
  'The lambs stuff a brand-new pillow full of yawns, as plump as can be. The Moonmoths flutter around it in a circle, stitching a pillowcase from a fine thread of silver moonlight.',
  'Then the little cloud carries everyone home, drifting slowly, slowly through the quiet stars, with the new pillow held safe and warm in {name}’s arms the whole way.',
  'Back in bed, {name} lies down on the new pillow. It is the softest pillow in the whole wide world, as soft as a cloud, because, of course, it is one.',
  'And here is the secret of cloud pillows: every time {name} yawns, the pillow gets a little bit softer and a little bit sleepier. Yaaawn. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At bedtime, {name} snuggles down under the warm blanket, ready for sleep. But oh dear, the pillow is as flat as a pancake. Squish. There’s no puff left in it at all, not even a little bit, no matter how much {name} plumps it.',
  'Tap, tap, tap. Something is knocking softly at the window. It’s a little white cloud, floating just outside like a lost sheep. “Climb aboard,” it whispers in a voice like a sigh. “I know a place where pillows are made.”',
  '{name}, Lumi the fox and Dream the bunny climb carefully onto the cloud. It feels like a soft, bouncy bed beneath them. Gently, gently, it floats up, up, past the chimneys and the sleeping rooftops, where every window is dark.',
  'High in the sky, tucked among the twinkling stars, is the Cloud Pillow Factory. It is built entirely from puffy clouds, with round windows that glow like lamps, and its chimneys puff out tiny clouds into the night, like smoke rings.',
  'Inside, fluffy cloud lambs in little night caps are hard at work. They bounce on the clouds to make them soft and springy. Boing, boing, boing. Then they pat them, very gently, with their woolly hooves, into perfect pillow shapes.',
  '“Oh no,” sighs the oldest lamb, peering into a big glass jar on the shelf. “Our jar of yawns is empty. Every pillow needs yawns inside to make it soft and sleepy. Without them, I’m afraid, a pillow simply won’t puff.”',
  '{name} has an idea. {name} stretches both arms up high above the clouds, opens wide, and gives the biggest, longest, sleepiest yawn ever yawned. Yaaaaawn. It floats out like a little glowing bubble and drifts toward the jar.',
  'Lumi yawns too. Then Dream. Then all the lambs, one after another, until the whole factory is full of yawning. Yawns are catching, after all. Every yawn floats into the jar as a soft, glowing puff, until the jar is full to the very top.',
  'The lambs stuff a brand-new pillow full of yawns, as plump and round as can be. The Moonmoths flutter around it in a slow circle, stitching a pillowcase from a fine thread of silver moonlight, with tiny stars along the edge.',
  'Then the little cloud carries everyone home, drifting slowly, slowly through the quiet stars, rocking like a boat on a calm sea, with the new pillow held safe and warm in {name}’s arms the whole way down.',
  'Back in bed, {name} lies down on the new pillow. It is the softest pillow in the whole wide world, softer than kittens, softer than snow, as soft as a cloud, because, of course, it is one.',
  'And here is the secret of cloud pillows, which only a few people know: every time {name} yawns, the pillow gets a little bit softer and a little bit sleepier. Like right now. Yaaawn. Goodnight, {name}.',
];

export default {
  id: 'cloud-pillow-factory',
  title: 'The Cloud Pillow Factory',
  mood: 'bedtime',
  genre: 'sleepy',
  blurb:
    'Your pillow has gone as flat as a pancake, so a little cloud floats you, Lumi and Dream up to the Cloud Pillow Factory. But the lambs have run out of the most important thing: yawns.',
  lesson: 'Sometimes the smallest thing we have, even a yawn, is exactly what someone needs.',
  artStyle:
    'Soft, dreamy bedtime picture-book art in hazy pastel watercolor: a flat pillow in a cozy bedroom, a little white cloud at the window, a factory built from puffy clouds with round glowing windows and chimneys puffing tiny clouds, fluffy cloud lambs in night caps bouncing on clouds, a big glass jar filling with glowing yawn bubbles, Moonmoths stitching a pillowcase from silver moonlight thread. Pale blue, lavender, cream and soft silver under a starry sky. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Gentle, floaty and sleepy.',
  scenes: [
    'A cozy bedroom at night: the child pressing a pillow as flat as a pancake.',
    'A little white cloud floating at the window, inviting the child aboard.',
    'The child, Lumi the orange fox and Dream the white bunny riding the cloud up past rooftops.',
    'The Cloud Pillow Factory among the stars, its chimneys puffing tiny clouds.',
    'Fluffy cloud lambs in night caps bouncing on clouds and patting them into pillows.',
    'The oldest lamb peering sadly into an empty glass jar labeled with a sleepy face.',
    'The child stretching and giving a huge yawn that floats out as a glowing bubble.',
    'Everyone yawning; glowing yawn puffs filling the big jar.',
    'Moonmoths stitching a silver moonlight pillowcase around a plump new pillow.',
    'The cloud drifting home through the stars, the child hugging the new pillow.',
    'The child lying on the puffy cloud pillow in bed, smiling.',
    'The child asleep, yawning softly; the pillow glowing faintly in the dark.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'Which job should {name} try first: bouncing on clouds, or patting pillows?',
      options: [
        {
          icon: '☁️',
          label: 'Bouncing on clouds',
          line: '{name} bounces on a cloud, softly, softly. Boing. It’s like jumping on a marshmallow.',
        },
        {
          icon: '🤲',
          label: 'Patting pillows',
          line: '{name} pats a cloud into a pillow shape. Pat, pat, pat. It feels like warm snow.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} ask the Moonmoths to stitch on the pillowcase: little stars, or tiny moons?',
      options: [
        {
          icon: '⭐',
          label: 'Little stars',
          line: 'Before the cloud sets off, the Moonmoths stitch little stars all over it. They twinkle when {name} smiles.',
        },
        {
          icon: '🌙',
          label: 'Tiny moons',
          line: 'Before the cloud sets off, the Moonmoths stitch tiny moons all over it, each one a sleepy crescent.',
        },
      ],
    },
  ],
} satisfies StarterStory;
