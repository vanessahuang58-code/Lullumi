import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Making Day, {name}!',
  'Look… PRICKLE!',
  'Cloud cow! PRICKLE!',
  'Ouchy words… one, two.',
  'Bubble friend! PRICKLE!',
  'Twig house! PRICKLE!',
  'You make one, then!',
  'Wobbly kite. Ouchy…',
  'Ouchy words… one, two.',
  'Glass down, {name}!',
  'Oh! Lovely!',
  'Wheels? Yes!',
  'Kind words! Wheee!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is up on a cloud. Today, everyone here will make something! {name} is the helper.',
  'Fusswell is a porcupine. He looks at what they make through a little magnifying glass, so it looks bigger. He always finds something wrong! Then his sharp quills go PRICKLE!',
  'Oskar the moose makes a cow out of cloud. “Her name is Moobelle!” Fusswell looks very close. “Her horns are in the wrong place!” PRICKLE!',
  'That hurts Oskar’s feelings. So he says a little rhyme. “Ouchy words, I hear you. I breathe in slow, one, two.” Now he feels better.',
  'Granny Otter makes a friend out of bubbles. “He needs a window in his tummy!” says Fusswell. “It’s wrong!” PRICKLE!',
  'Kiri is a little bird. She makes a house out of sticks. “It doesn’t have wheels!” says Fusswell. “It’s wrong!” PRICKLE!',
  '“Then YOU make something!” they say. “That’s easy!” says Fusswell. He stomps away.',
  'He makes a kite. But it’s hard! It’s all crooked. Flop! It falls down. Now Fusswell’s feelings are hurt too.',
  '{name} sits down with him. They say the rhyme. “Ouchy words, I hear you. I breathe in slow, one, two.”',
  '“You always look through that little glass,” says {name}. “It makes you see just one tiny bit. Put it down, and look at everything!”',
  'Fusswell puts it down and looks. “Oh! The cow is so pretty! The bubble friend has a nice smile! The house is so cosy!”',
  '“What if the house had wheels, so it could go and see friends?” asks Fusswell nicely. “Yes!” says Kiri. Then they all help him fix his kite.',
  'Now they all ride in the house on wheels, and the kite flies high! Wheee! Fusswell’s quills don’t prickle at all.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It is Making Day on Cloud Nine, high above the Moon! {name} is the helper. Three makers have their sleeves rolled up.',
  'The judge is Fusswell Prickleby, a porcupine with a magnifying glass on a chain. When he finds something wrong, his quills go PRICKLE!',
  'Oskar the moose makes a cloud cow called Moobelle. “Moo!” Fusswell peers close. “Horns on top? She can’t see what she bonks!” PRICKLE!',
  'Oskar’s ears droop. He pats his chest and whispers, “Ouchy words, I hear you. I breathe in slow, one, two.” He feels better.',
  'Granny Seraphina the otter makes a bubble friend with a big smile. “No window in his tummy? How can we see what he thinks?” PRICKLE!',
  'Professor Kiri the kiwi builds a twig cottage. “No wheels? What if the neighbours are noisy?” PRICKLE! Kiri mutters the ouchy rhyme too.',
  '“If it’s so easy,” sniffs Granny Seraphina, “you make something.” “Easy peasy!” huffs Fusswell, and stomps off with his glass.',
  'He makes a cloud kite through his magnifying glass. One knot is perfect. The rest is a lopsided tangle. Flop. Now Fusswell feels ouchy.',
  '{name} sits down beside Fusswell and says the ouchy rhyme. Fusswell joins in, very small. “Ouchy words, I hear you… one, two.”',
  '{name} notices something. “You only ever look through that glass! Put it down. Look at the whole thing.” Slowly, Fusswell does.',
  'Now Fusswell sees it all. “The cow is lovely! The bubble friend’s smile shows what he thinks! The cottage is so cosy!”',
  'Then, kindly, Fusswell asks, “What if the cottage had wheels, so it could visit friends?” “Yes!” cheers Kiri. Everyone fixes the kite together.',
  'They all ride the cottage on wheels across Cloud Nine, the kite flying high. Fusswell’s quills lie flat and happy. Wheee!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It is Making Day on Cloud Nine, high above the Moon! {name} is the official helper. Three makers have rolled up their sleeves to make the best thing ever, and one judge will choose.',
  'The judge is Fusswell Prickleby, a small porcupine with a big magnifying glass on a chain. He looks at everything up very close. When he finds something wrong, his quills go PRICKLE!',
  'Oskar Thunderhoof the moose makes a cloud cow called Moobelle. “Moo!” Fusswell peers through his glass. “Horns on TOP? She can’t see what she bonks! They belong under her eyes!” PRICKLE!',
  'Oskar’s big ears droop. Then he pats his chest and whispers, “Ouchy words, I hear you. I breathe in slow, one, two. I made it with my whole heart, and that part is still true.”',
  'Granny Seraphina the sea otter makes a bubble friend called Bubbleby, with a huge smile. “No window in his tummy? How will we see what he’s thinking?” PRICKLE! Granny murmurs the ouchy rhyme.',
  'Professor Kiri Twigsworth the kiwi builds a twig cottage with a round red door. “No wheels? What if the neighbours are noisy? It can’t even move away!” PRICKLE! Kiri mutters the ouchy rhyme too.',
  '“If it’s so easy, dear,” sniffs Granny Seraphina, “why don’t you make something?” “Easy peasy!” huffs Fusswell, and stomps off with his magnifying glass held up to his nose.',
  'He makes a cloud kite, looking only through his glass. One knot is perfect, tiny and neat. The rest is a lopsided tangle. The wind blows. Flop. Fusswell’s quills droop. Now he feels ouchy.',
  '{name} sits down beside Fusswell, carefully, and says the ouchy rhyme. Fusswell joins in, very small. “Ouchy words, I hear you. I breathe in slow, one, two.” Breathing helps a little.',
  '{name} notices something. “You only ever look through that glass, close up! Put it down. Look at the whole thing.” Slowly, slowly, Fusswell lowers the magnifying glass.',
  'Now Fusswell sees it all at once. “Moobelle is lovely, and her horns are perfect for scratching. Bubbleby’s smile shows exactly what he’s thinking! And that cottage is so cosy!”',
  'Then, kindly, Fusswell asks, “What if the cottage had wheels, so it could go and visit friends?” “Oh, yes!” cheers Kiri. Then everyone helps to fix the kite together.',
  'They all ride the cottage on wheels across Cloud Nine, the kite flying high. Moobelle moos, Bubbleby bobs, and Fusswell’s quills lie flat and happy. The magnifying glass is just for ladybirds now.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It is Making Day on Cloud Nine, high above the Moon! {name} is the official helper. Three makers have rolled up their sleeves to make the best thing ever, and one very particular judge will choose.',
  'The judge is Fusswell Prickleby, a small porcupine with a big magnifying glass on a chain. He looks at everything up very, very close. And whenever he finds something wrong, his quills shoot up. PRICKLE!',
  'Oskar Thunderhoof the moose makes a cloud cow called Moobelle. “Moo!” Fusswell peers through his glass. “Horns on TOP? She can’t see what she’s bonking! They belong under her eyes!” PRICKLE!',
  'Oskar’s big ears droop. Then he pats his chest and whispers his little rhyme: “Ouchy words, I hear you. I breathe in slow, one, two. I made it with my whole heart, and that part is still true.”',
  'Granny Seraphina the sea otter makes a bubble friend called Bubbleby, with an enormous smile. “No window in his tummy? How will we ever see what he’s thinking?” PRICKLE! Granny pats her pebble and murmurs the ouchy rhyme.',
  'Professor Kiri Twigsworth the kiwi builds a twig cottage with a round red door. “No wheels? What if the neighbours are noisy? It can’t even move away!” PRICKLE! Kiri mutters the ouchy rhyme too.',
  '“If it’s so very easy, dear,” sniffs Granny Seraphina, “why don’t you make something?” “Easy peasy lemon squeezy!” huffs Fusswell, and stomps off with his magnifying glass held right up to his nose.',
  'He makes a cloud kite, looking only through his glass. One knot is perfect, tiny and neat. But the rest is a lopsided tangle. The wind blows. Flop. Fusswell’s quills droop. For the first time, he feels ouchy.',
  '{name} sits down beside Fusswell, carefully, because of the quills, and says the ouchy rhyme. Fusswell joins in, very small. “Ouchy words, I hear you. I breathe in slow, one, two.” Breathing helps a little.',
  '{name} notices something important. “You only ever look through that glass, close up! So you only see tiny bits. Put it down. Look at the whole thing.” Slowly, slowly, Fusswell lowers the magnifying glass.',
  'Now Fusswell sees everything at once. “Moobelle is lovely, and her horns are perfect for scratching itchy clouds. Bubbleby’s smile shows exactly what he’s thinking! And that cottage is the cosiest thing I’ve ever seen!”',
  'Then, kindly and quietly, Fusswell asks, “What if the cottage had wheels, so it could go and visit friends?” “Oh, yes!” cheers Kiri. Then everyone helps untangle the lopsided kite together.',
  'They all ride the cottage on wheels across Cloud Nine, the kite flying high behind them. Moobelle moos, Bubbleby bobs, and Fusswell’s quills lie flat and happy. The magnifying glass is only for looking at ladybirds now.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It is Making Day on Cloud Nine, high above the Moon! {name} is the official helper, with a badge to prove it. Three makers have rolled up their sleeves to make the best thing ever, and one very particular judge will choose the winner.',
  'The judge is Fusswell Prickleby, a small porcupine with a big brass magnifying glass on a chain. He looks at everything up very, very close, nose almost touching. And whenever he finds something wrong, his quills shoot straight up. PRICKLE!',
  'Oskar Thunderhoof the moose, who hangs his tools on his antlers, makes a cloud cow called Moobelle. “Moo!” Fusswell peers through his glass. “Horns on TOP? She can’t see what she’s bonking! They belong under her eyes!” PRICKLE!',
  'Oskar’s big ears droop, and a spanner slides off one antler. Then he pats his chest and whispers his little rhyme: “Ouchy words, I hear you. I breathe in slow, one, two. I made it with my whole heart, and that part is still true.”',
  'Granny Seraphina the sea otter makes a bubble friend called Bubbleby, with an enormous smile. “No window in his tummy? How will we ever see what he’s really thinking?” PRICKLE! Granny pats her lucky pebble and murmurs the ouchy rhyme.',
  'Professor Kiri Twigsworth the kiwi, who measures everything with her long beak, builds a twig cottage with a round red door. “No wheels? What if the neighbours are noisy? It can’t even move away!” PRICKLE! Kiri mutters the ouchy rhyme too.',
  '“If it’s so very easy, dear,” sniffs Granny Seraphina, “why don’t you make something?” “Easy peasy lemon squeezy!” huffs Fusswell, and he stomps off across the clouds with his magnifying glass held right up to his nose.',
  'He makes a cloud kite, looking only through his glass the whole time. One knot is perfect, tiny and neat. But the rest is a lopsided tangle, like a sneeze made of string. The wind blows. Flop. Fusswell’s quills droop. For the first time, he feels ouchy.',
  '{name} sits down beside Fusswell, carefully, because of the quills, and quietly tries the ouchy rhyme. Fusswell joins in, very small. “Ouchy words, I hear you. I breathe in slow, one, two.” Breathing helps a little, and then a little more.',
  '{name} notices something important. “You only ever look through that glass, close up! So you only ever see tiny bits. Put it down for a moment. Look at the whole thing.” Slowly, slowly, Fusswell lowers the magnifying glass.',
  'Now Fusswell sees everything at once. “Moobelle is lovely, and her horns are just right for scratching itchy clouds. Bubbleby’s smile shows exactly what he’s thinking! And that cottage is the cosiest thing I have ever seen!”',
  'Then, kindly and quietly, Fusswell asks, “What if the cottage had wheels, so it could go and visit friends?” “Oh, what a splendid idea!” cheers Kiri, measuring for wheels at once. Then everyone helps untangle the lopsided kite together.',
  'They all ride the cottage on wheels across Cloud Nine, the kite flying high behind them. Moobelle moos, Bubbleby bobs, and Fusswell’s quills lie flat and happy. His magnifying glass is only for looking at ladybirds now, and they are all perfect.',
];

export default {
  id: 'fusswell-prickleby-finds-something-wrong',
  title: 'Fusswell Prickleby Finds Something Wrong (PRICKLE!)',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'feelings-song',
  touches: ['feelings-strategy', 'grumpy-heart', 'shout-along'],
  source: {
    tale: 'Jupiter, Neptune, Minerva, and Momus',
    origin: 'Aesop’s Fables (Townsend no. 258)',
  },
  blurb:
    'Fusswell Prickleby judges Making Day with his nose stuck to a magnifying glass, and everything has something wrong with it. PRICKLE! Until he tries making something himself, and {name} teaches him the ouchy-words rhyme.',
  lesson:
    'If you only look for what’s wrong, nothing will ever look right, so look at the whole thing, say the good first, and share your ideas kindly.',
  artStyle:
    'Soft, airy picture-book art in watercolor and colored pencil on creamy paper, with puffy clouds drawn in white gouache and little pencil motion lines: Cloud Nine is a floating workshop of fluffy clouds above a pale silver Moon, with cloud workbenches, twig piles, sea-foam buckets and a big hand-painted MAKING DAY banner. Palette of sky blue, cloud white, apricot, mint green and soft lilac. Fusswell Prickleby is a small round brown porcupine with a pale face, round pink nose and a big brass magnifying glass on a chain around his neck, usually held up to one huge magnified eye; his quills shoot straight up with a PRICKLE when he finds fault, and lie flat and smooth when he is happy. Oskar Thunderhoof is a huge gentle brown moose with spanners, brushes and a tape measure hanging from his antlers. Granny Seraphina Wavecurl is a plump grey sea otter with silver whiskers, a blue apron and a smooth lucky pebble in her paw. Professor Kiri Twigsworth is a round brown kiwi bird with a very long beak and tiny green boots. Moobelle is a fluffy white cloud cow with two small horns on top of her head. Bubbleby is a see-through sea-foam figure with an enormous smile. The twig cottage has a round red door and flower boxes. Gentle, warm and funny.',
  scenes: [
    'Cloud Nine above the Moon: a MAKING DAY banner, three makers rolling up their sleeves, the child wearing a helper badge.',
    'Fusswell the porcupine peering through his magnifying glass at a cloud, one huge magnified eye, quills shooting up: PRICKLE!',
    'Oskar the moose proudly showing Moobelle the cloud cow; Fusswell’s nose almost touching her horn through the glass.',
    'Oskar with drooping ears and a spanner sliding off an antler, paw on his chest, singing; small music notes.',
    'Granny Seraphina and smiling Bubbleby; Fusswell peering at Bubbleby’s tummy; Granny holding her pebble, singing.',
    'Kiri the kiwi beside her twig cottage with a round red door; Fusswell inspecting the bottom of the house for wheels.',
    'The three makers with paws and wings folded; Fusswell stomping off across the clouds, glass to his nose.',
    'Fusswell holding up a lopsided tangle of a kite with one perfect tiny knot; the kite flopping; quills drooping.',
    'The child sitting carefully beside Fusswell, both singing quietly with eyes closed.',
    'The child gently pointing; Fusswell slowly lowering the magnifying glass.',
    'Fusswell seeing everything at once, eyes wide: Moobelle, Bubbleby and the cottage all shining; the makers beaming.',
    'Kiri measuring for wheels with her beak; everyone untangling the kite together.',
    'The cottage on wheels rolling across Cloud Nine with everyone aboard, the kite flying behind; Fusswell looking at a ladybird through the glass.',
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
      ask: 'Poor Oskar’s ears are drooping. What should {name} do: pat his hoof, or give a kind smile?',
      options: [
        {
          icon: '🤚',
          label: 'Pat his hoof',
          line: '{name} gives Oskar’s hoof a gentle pat.',
        },
        {
          icon: '😊',
          label: 'A kind smile',
          line: '{name} gives Oskar a big, kind smile.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Now Fusswell feels ouchy. What should {name} do: sit beside him, or bring Moobelle for a cuddle?',
      options: [
        {
          icon: '🪑',
          label: 'Sit beside him',
          line: '{name} comes over to sit with Fusswell.',
        },
        {
          icon: '☁️',
          label: 'Bring Moobelle',
          line: '{name} brings Moobelle the cloud cow over for a soft cuddle.',
        },
      ],
    },
  ],
} satisfies StarterStory;
