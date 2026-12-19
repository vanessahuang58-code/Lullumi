import type { PageTexts, StarterStory } from '../types';

// A true bedtime story guided by Hazel the owl, who dislikes loud sounds and
// notices tiny things: Matsuo Bashō, the haiku master of Japan, his banana
// plant, his frog and his very long walks. Told deadpan: few words, calm, with
// the jokes left quietly unsaid.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shh, {name}. Hazel likes quiet.',
  'Long ago. A boy. Poems.',
  'A big city. Too loud.',
  'Banana plant. His new name!',
  'A tiny poem.',
  'Old pond. Frog. Plop!',
  'A long, long walk.',
  'A bug sings. He writes.',
  'Tiny poems everywhere.',
  'Listen, {name}. Good night.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hazel the owl likes quiet. {name} is being quiet too. Mostly.',
  'Long ago in Japan, there was a boy who loved poems.',
  'He grew up and moved to a big city. It was loud.',
  'A student gave him a banana plant. He named himself Bashō, after it.',
  'Bashō wrote tiny poems. Very tiny. Three short lines.',
  'An old pond. A frog jumps in. Plop! He wrote that down.',
  'Then Bashō went for a walk. It took five months.',
  'He saw small things. He heard small things. He wrote them down.',
  'Today children everywhere write tiny poems like his.',
  'Shh. Hazel hears one tiny sound. Does {name}? Good night.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hazel the owl likes quiet. Loud sounds bother her. {name} is being very quiet. Mostly. Hazel has a quiet story.',
  'Almost 400 years ago in Japan, there was a boy who loved poems. He and a friend wrote poems together. That was their idea of fun.',
  'He grew up and moved to a big, busy city to teach people to write poems. The city was loud. Hazel would not have liked it.',
  'His students built him a little hut by the river. One gave him a banana plant. He liked it so much that he took its name: Bashō.',
  'Bashō wrote tiny poems. Three short lines. No more. Today we call a poem like that a haiku.',
  'One day there was an old pond. It was quiet. A frog jumped in. Plop. Bashō wrote that down. It became very famous.',
  'Then Bashō went for a walk. He took a straw hat, a friend and a notebook. The walk took five months.',
  'On the way he noticed small things. A bug singing. Stars over a wild sea. Rain. He wrote them all down.',
  'Today children all over the world write haiku at school. All because a man looked closely at small, quiet things.',
  'Shh. Hazel hears one tiny sound. Does {name} hear it? That could be a poem. Tomorrow. Now it is time to sleep.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hazel the owl likes quiet. Loud sounds bother her. {name} is being very quiet tonight. Mostly. So Hazel has a quiet story. It has a frog in it. The frog is not very quiet.',
  'Almost 400 years ago in Japan, there was a boy who loved poems. He worked in a great house, and the young master there loved poems too. They wrote poems together. That was their idea of fun.',
  'He grew up and moved to a big, busy city called Edo to teach people to write poems. He was good at it. The city was loud and crowded. Hazel would not have liked it. He did not like it much either.',
  'So his students built him a little hut by the river. One of them gave him a banana plant for the garden. It had big, floppy leaves. He liked it so much that he took its name: Bashō. It means banana plant.',
  'Bashō wrote tiny poems. Three short lines. No more. Each one is about a small thing he noticed. Today we call a poem like that a haiku. You can say a whole one in a single breath.',
  'One day there was an old pond. It was quiet. A frog jumped in. Plop. The pond was quiet again. Bashō wrote that down. That is the whole poem. It became the most famous haiku in the world.',
  'Then Bashō went for a walk. He took a straw hat, sandals, his friend Sora and a notebook. He walked to the far north of Japan and back around. The walk took about five months.',
  'On the way he noticed small things. A bug singing on a rock. Stars over a wild sea. Rain on a river. He wrote them all down. Once there were fleas in his bed. He wrote that down too.',
  'He made a book about his long walk. Today children all over the world write haiku at school. All because a man with a banana-plant name looked closely at small, quiet things.',
  'Shh. Hazel hears one tiny sound. Does {name} hear it? That could be a poem. Three short lines. Tomorrow. Now it is time to sleep. The pond is quiet. The frog is asleep. Probably.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hazel the owl likes quiet. Loud sounds bother her. {name} is being very quiet tonight. Mostly. So Hazel has a quiet story about a man who liked quiet as much as she does. It has a frog in it. The frog is not very quiet. Hazel has decided to forgive the frog.',
  'Almost 400 years ago, in 1644, in a town in Japan, there was a boy who loved poems. He worked in a great house, and the young master there loved poems too. They wrote poems together, taking turns, line after line. That was their idea of fun.',
  'He grew up and moved to a big, busy city called Edo to teach people to write poems. Today that city is called Tokyo. He was good at teaching, and he had many students. The city was loud and crowded. Hazel would not have liked it. He did not like it much either.',
  'So his students built him a little hut by the river. One of them gave him a banana plant for the garden. It had big, floppy leaves that tore in the wind, and it grew no bananas worth eating. He liked it very much. He took its name: Bashō. It means banana plant.',
  'Bashō wrote tiny poems. In English, they are three short lines. In Japanese, they are just seventeen little sounds. Each one is about a small thing he noticed. Today we call a poem like that a haiku. You can say a whole one in a single breath.',
  'One day there was an old pond. It was quiet. A frog jumped in. There was the sound of water. Plop. Then the pond was quiet again. Bashō wrote that down. That is the whole poem. It became the most famous haiku in the world. The frog never knew.',
  'Then Bashō went for a walk. He took a straw hat, sandals, his friend Sora and a notebook. He walked to the far north of Japan and back around, about 2,400 kilometres. The walk took about five months. He did not hurry.',
  'On the way he noticed small things. A cicada, which is a very noisy bug, singing on a quiet rock. Stars over a wild sea. Rain filling a fast river. He wrote them all down. One night there were fleas in his bed. He wrote that down too.',
  'He made a book about his long walk. People still read it. Today children all over the world write haiku at school, and in Japan his poems are carved on stones for walkers to find. All because a man with a banana-plant name looked closely at small, quiet things.',
  'Shh. Hazel hears one tiny sound. Does {name} hear it? A leaf, perhaps. Or a sock. That could be a poem. Three short lines. Tomorrow. Now it is time to sleep. The pond is quiet. The banana plant is quiet. The frog is asleep. Probably.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hazel the owl likes quiet. Loud sounds bother her. {name} is being very quiet tonight. Mostly. So Hazel has a quiet story about a man who liked quiet as much as she does, and who noticed tiny things, as she does. It has a frog in it. The frog is not very quiet. Hazel has thought about this and has decided to forgive the frog.',
  'Almost 400 years ago, in 1644, in a town called Ueno in Japan, there was a boy who loved poems. He worked in a great house, and the young master there loved poems too. They wrote poems together, taking turns, line after line, the way some people play catch. That was their idea of fun. Nobody had to tell them to practise.',
  'He grew up and moved to a big, busy city called Edo to teach people to write poems. Today that city is called Tokyo. He was good at teaching, and he had many students who thought he was wonderful. The city was loud and crowded and full of people in a hurry. Hazel would not have liked it. He did not like it much either.',
  'So his students built him a little hut by the river, away from the noise. One of them gave him a banana plant for the garden. It had big, floppy leaves that tore in the wind, and in that chilly garden it grew no bananas worth eating. He liked it very much. He liked it so much that he took its name: Bashō. It means banana plant.',
  'Bashō wrote tiny poems. In English, they are three short lines. In Japanese, they are just seventeen little sounds: five, then seven, then five. Each one is about a small thing he noticed, often with a hint of the season in it. Today we call a poem like that a haiku. You can say a whole one in a single breath, with breath left over.',
  'One day there was an old pond. It was quiet. A frog jumped in. There was the sound of water. Plop. Then the pond was quiet again, and somehow even quieter than before. Bashō wrote that down. That is the whole poem. It became the most famous haiku in the world. People have thought about it for more than 300 years. The frog never knew.',
  'Then Bashō went for a walk. He took a straw hat, sandals, his friend Sora and a notebook. He walked to the far north of Japan and back around, about 2,400 kilometres, over mountains and along the sea. The walk took about five months. He did not hurry. He stopped to look at pine trees, old stones and the moon. That was the point.',
  'On the way he noticed small things. A cicada, which is a very noisy bug, singing on a rock in a place so still that its song seemed to sink into the stone. Stars over a wild sea. Rain filling a fast river. He wrote them all down. One night there were fleas in his bed, and a horse nearby. He wrote that down too.',
  'He made a book about his long walk, part diary and part poems, and people still read it and follow his path. Today children all over the world write haiku at school, and in Japan his poems are carved on stones for walkers to find. All because a man with a banana-plant name looked closely at small, quiet things, and wrote down just enough.',
  'Shh. Hazel hears one tiny sound. Does {name} hear it? A leaf, perhaps. Or a sock sliding off a bed. That could be a poem. Three short lines. Tomorrow. Now it is time to sleep. The pond is quiet. The banana plant is quiet. Hazel is quiet. The frog is asleep. Probably. Good night.',
];

export default {
  id: 'plop-goes-the-frog',
  title: 'Plop! The True Story of Bashō and the Frog',
  mood: 'bedtime',
  genre: 'trueWriters',
  blurb:
    'Hazel the owl, who loves quiet, tells {name} about Bashō, the Japanese poet who named himself after a banana plant, wrote a tiny world-famous poem about a frog and walked for five months with a notebook.',
  lesson:
    'True facts: Matsuo Bashō (born 1644) took his pen name from a banana plant by his hut, wrote the famous frog haiku and walked about 2,400 kilometres through northern Japan writing poems; slowing down helps you notice small, quiet wonders.',
  artStyle:
    'Quiet, spacious bedtime picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Night mode, soft moonlit blues and grays with small touches of leaf green). Lots of empty space on every page, like a haiku. Hazel is a small tawny owl with huge, watchful eyes who perches at the edge of each picture and winces a little at anything loud. The history pages show Japan in the 1600s: a wooden town, the crowded streets of Edo, a tiny thatched hut by a river with one big floppy-leaved banana plant, a mossy old pond, mountain paths, pine trees and a low moon. Bashō is a slim, calm man in a plain dark robe, a round straw hat and straw sandals, with a walking stick and a little notebook. The frog is small, green and completely unbothered.',
  scenes: [
    'Hazel the owl perched on a branch by the child’s window at night, one wing to her beak for quiet, a wide starry sky.',
    'Two boys in old Japan kneeling at a low table with brushes and paper, passing a poem back and forth, a paper lantern glowing.',
    'A crowded, lantern-lit city street of old Edo full of carts and people; the young poet in the middle looking slightly pained; Hazel covering her ears.',
    'A tiny thatched hut by a river with one big banana plant, its floppy leaves flapping; the poet sitting happily beneath it.',
    'A single sheet of paper with three short brushstroke lines, a brush resting beside it, lots of empty space.',
    'A mossy old pond under the moon, a small green frog in mid-jump, rings of water spreading; the poet watching with his notebook.',
    'Bashō and his friend Sora as two small figures in straw hats walking a long winding path over misty mountains toward the north.',
    'A cicada on a big quiet rock, stars over a wild sea and rain on a river in three small panels; a tiny flea hopping in a corner.',
    'A mossy stone carved with a poem beside a path, and beyond it a classroom of children today writing three-line poems.',
    'The child asleep in bed, Hazel dozing on the windowsill, the pond outside perfectly still with one frog asleep on a lily pad.',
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
      ask: 'He named himself after a plant. Which plant name would {name} pick: Sunflower, or Pine Tree?',
      options: [
        {
          icon: '🌻',
          label: 'Sunflower',
          line: '“Sunflower,” says {name}. A fine name. Now, about the poems.',
        },
        {
          icon: '🌲',
          label: 'Pine Tree',
          line: '“Pine Tree,” says {name}. A fine name. Now, about the poems.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What small thing will {name} notice tonight: a tiny sound, or a tiny light?',
      options: [
        {
          icon: '👂',
          label: 'A tiny sound',
          line: '“A tiny sound,” whispers {name}. Hazel nods.',
        },
        {
          icon: '✨',
          label: 'A tiny light',
          line: '“A tiny light,” whispers {name}. Hazel nods. And listen, too.',
        },
      ],
    },
  ],
  voice: 'deadpan',
  touches: ['slow-down', 'talks-to-reader', 'ask-why'],
} satisfies StarterStory;
