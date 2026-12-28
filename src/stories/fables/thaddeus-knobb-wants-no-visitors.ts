import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'No visitors.',
  'Visitors. Hello, {name}.',
  'A low branch. Hm.',
  'Cool shade. Hm.',
  'Acorns. Plop, plop.',
  'A snug hole. Whoo.',
  'Dear Moon Gardener…',
  '“Hm,” says the snail.',
  '{name} asks. Oh.',
  '“You did it, dear.”',
  'One prickle. Soft.',
  'Shh. All asleep.',
  'Goodnight, {name}. “Hm.”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Thaddeus. He’s an oak, a big tree on Pudding Hill. He has a sign. It says NO VISITORS. Nobody should come!',
  'But they all come. Here are three squirrels, and an owl with a ukulele. And here’s {name}, with a book.',
  '“They’re standing on my roots,” says Thaddeus. So he grows a low branch. He says it’s just for him. {name} sits on it.',
  '“It’s too sunny,” he says. So he grows more leaves to make shade. He says it’s just for him. They all have a picnic in it.',
  'He drops some big acorns. He says they’re not for the squirrels. But squirrels love acorns! So more of them come.',
  'He grows a nice, round hole. He says it’s to keep things in. The owl moves in!',
  'So he writes a letter to the Moon Gardener. She helps the trees. She comes right away. But she’s a snail! So it takes four days.',
  '“They all bother me!” says Thaddeus. The snail looks at the branch, the shade, the acorns and the hole. “Hm,” she says.',
  '“Thaddeus, who grew the low branch?” asks {name}. Thaddeus doesn’t say anything. One of his leaves turns red.',
  '“They come because you made it so nice here!” says the snail. “If you want them to go away, you have to be prickly.”',
  'So he tries to be prickly. He grows one prickle. But it’s tiny, and it’s soft! A squirrel hangs a hat on it.',
  'Now it’s night. They all fall asleep in his branches. “It’s my own fault,” says Thaddeus. But he’s not mad about it.',
  'He grows one more leaf, to keep {name} warm. He says he grew it for himself. Goodnight, Thaddeus. “No visitors,” he whispers.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Thaddeus Knobb. He is an oak on Pudding Hill. He has a sign. It says NO VISITORS.',
  'Visitors come anyway. Three squirrels with a kite. An owl with a ukulele. And {name}, with a book.',
  '“Too many feet on my roots,” says Thaddeus. He grows a low branch. That is for himself. {name} sits on it. It is just the right height.',
  '“Too much sun on my bark,” he says. He grows thick, cool shade. For himself. Everyone has a picnic in it.',
  '“Too many squirrels,” he says. He drops fat, sweet acorns. They are not for squirrels. More squirrels come. Squirrels love acorns, you see.',
  'He grows a snug, round hole. It is for storage. The owl moves in with the ukulele.',
  'So Thaddeus writes a complaint to the Moon Gardener. She is a snail. She comes at once. It takes four days. That is fast, for a snail.',
  '“Everyone bothers me,” says Thaddeus. The Moon Gardener looks at the branch, the shade, the acorns and the hole. “Hm,” she says. “They are all very nice.”',
  'Then {name} asks a small question. “Thaddeus, who grew the low branch?” Thaddeus does not answer. One leaf goes a bit red.',
  '“You made this bother yourself, dear,” says the Moon Gardener. “If you want to be left alone, be prickly. Be sour.”',
  'Thaddeus thinks about it all afternoon. He grows one prickle. It is small and soft. A squirrel hangs a hat on it.',
  'Night comes. The squirrels sleep. The owl sleeps. {name} yawns. “I suppose it is my own fault,” says Thaddeus. He does not sound sorry.',
  'One more leaf grows, just over {name}, to keep the dew off. That is for himself. Goodnight, Thaddeus. “No visitors,” he whispers.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Thaddeus Knobb. He is an oak on top of Pudding Hill. He has a sign. It says NO VISITORS. He painted it very neatly.',
  'Visitors come anyway. Three squirrels with a kite. An owl who is learning the ukulele. And {name}, with a book and a bag of plums.',
  '“Too many feet on my roots,” says Thaddeus. So he grows a low branch, just the right height for sitting. That is for himself. {name} sits on it.',
  '“Too much sun on my bark,” he says. So he grows thick, cool, green shade. That is for himself too. Everyone has a picnic in it.',
  '“Too many squirrels,” he says. He drops acorns. The fat, sweet kind. They are not for squirrels. More squirrels come. One of them brings a cousin.',
  'He grows a snug, round hole, exactly the size of an owl. It is for storage. The owl moves in with the ukulele. She practises at night.',
  'So Thaddeus writes a long complaint on a leaf and sends it to the Moon Gardener. She is a snail called Mrs. Opaline Trundle. She comes at once. It takes four days.',
  '“Everyone bothers me,” says Thaddeus. “All day. All night.” The Moon Gardener looks at the low branch, the cool shade, the fat acorns and the snug hole. “Hm,” she says.',
  'Then {name} asks a small question. “Thaddeus, who grew the low branch?” Thaddeus does not answer. One of his leaves goes a little bit red.',
  '“You made this bother yourself, dear,” says the Moon Gardener. “You are very good at it. If you want to be left alone, grow prickles. Drop sour acorns. It is quite easy.”',
  'Thaddeus thinks about prickles all afternoon. Then he grows one. It is small and soft, like a thumb. A squirrel hangs a hat on it. Thaddeus lets him.',
  'Night comes to Pudding Hill. The squirrels sleep in a row. The owl sleeps in the hole. {name} yawns on the low branch. “I suppose it is my own fault,” says Thaddeus. He does not sound sorry.',
  'One more leaf grows, just over {name}, to keep the dew off. That is for himself. Goodnight, Thaddeus. “No visitors,” he whispers, so quietly that nobody wakes up.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Thaddeus Knobb. He is an oak on the very top of Pudding Hill. He has a sign. It says NO VISITORS. He painted it very neatly, with a little flower in the corner.',
  'Visitors come anyway. Three squirrels with a kite. An owl who is learning the ukulele. And {name}, with a book and a paper bag of plums. Thaddeus sighs. It rustles.',
  '“Too many feet on my roots,” says Thaddeus. So he grows a low branch, wide and smooth, just the right height for sitting. That is for himself. {name} sits on it.',
  '“Too much sun on my bark,” he says. So he grows thick, cool, green shade, the best on the hill. That is for himself too. Everyone has a picnic in it.',
  '“Too many squirrels,” he says. He drops acorns. The fat, sweet kind, with the little caps on. They are not for squirrels. More squirrels come. One of them brings a cousin.',
  'He grows a snug, round hole, exactly the size of one owl. It is for storage. The owl moves in that evening, with the ukulele. She practises at night. She knows one song.',
  'So Thaddeus writes a long complaint on his biggest leaf and sends it to the Moon Gardener. She is a snail called Mrs. Opaline Trundle. She comes at once. It takes four days.',
  '“Everyone bothers me,” says Thaddeus. “All day. All night. One song.” The Moon Gardener looks at the low branch, the cool shade, the fat acorns and the snug hole. “Hm,” she says.',
  'Then {name} asks a small question. “Thaddeus, who grew the low branch?” Thaddeus does not answer. He looks at a cloud. One of his leaves goes a little bit red.',
  '“You made this bother yourself, dear,” says the Moon Gardener. “You are very good at it. If you truly want to be left alone, grow prickles. Drop sour acorns. Lean a bit. It is quite easy.”',
  'Thaddeus thinks about prickles all afternoon. Then he grows one. It is small and soft, like a thumb. The smallest squirrel hangs a bobble hat on it. Thaddeus lets him.',
  'Night comes to Pudding Hill. The squirrels sleep in a row. The owl sleeps in the hole, hugging the ukulele. {name} yawns on the low branch. “I suppose it is my own fault,” says Thaddeus. He does not sound sorry.',
  'One more leaf grows, just over {name}, to keep the dew off. That is for himself. Goodnight, Thaddeus. “No visitors,” he whispers, so quietly that nobody wakes up. The Moon Gardener sets off home. She will be there by Thursday.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Thaddeus Knobb. He is an oak on the very top of Pudding Hill, and he has a knot above each eye, like two cross eyebrows. He has a sign. It says NO VISITORS. He painted it very neatly, with a little flower in the corner.',
  'Visitors come anyway. Three squirrels with a kite. An owl who is learning the ukulele. And {name}, with a book and a paper bag of plums. Thaddeus sighs. It rustles all the way down the hill.',
  '“Too many feet on my roots,” says Thaddeus. So he grows a low branch, wide and smooth, just the right height for sitting and swinging your legs. That is for himself. {name} sits on it.',
  '“Too much sun on my bark,” he says. So he grows thick, cool, green shade, the best shade on the whole hill. That is for himself too. Everyone has a picnic in it. Somebody brings a tablecloth.',
  '“Too many squirrels,” he says. He drops acorns. The fat, sweet kind, with the little caps on, a great many of them. They are not for squirrels. More squirrels come. One of them brings a cousin.',
  'He grows a snug, round hole, exactly the size of one owl, with a small shelf inside. It is for storage. The owl moves in that evening, with the ukulele. She practises at night. She knows one song.',
  'So Thaddeus writes a long complaint on his biggest leaf and sends it up to the Moon Gardener, who looks after everything that grows by moonlight. She is a snail called Mrs. Opaline Trundle. She comes at once. It takes four days.',
  '“Everyone bothers me,” says Thaddeus. “All day. All night. One song.” The Moon Gardener looks, slowly, at the low branch, the cool shade, the fat acorns and the snug hole with the shelf. “Hm,” she says.',
  'Then {name} asks a small question. “Thaddeus, who grew the low branch?” Thaddeus does not answer. He looks at a cloud for a while. One of his leaves goes a little bit red, though it is not autumn.',
  '“You made this bother yourself, dear,” says the Moon Gardener. “Every bit. You are very good at it. If you truly want to be left alone, grow prickles. Drop sour acorns. Lean a bit, so nobody can sit. It is quite easy.”',
  'Thaddeus thinks about prickles all afternoon. Then he grows one. It is small and soft, like a thumb, and it has a bud on the end. The smallest squirrel hangs a bobble hat on it. Thaddeus lets him.',
  'Night comes to Pudding Hill. The squirrels sleep in a row, by size. The owl sleeps in the hole, hugging the ukulele. {name} yawns on the low branch. “I suppose it is my own fault,” says Thaddeus. He does not sound sorry at all.',
  'One more leaf grows, just over {name}, to keep the dew off. That is for himself. “No visitors,” he whispers, so quietly that nobody wakes up. The Moon Gardener sets off home. She will be there by Thursday. In the morning the sign has four new words, in the same neat paint: EXCEPT THESE ONES. Goodnight, Thaddeus.',
];

export default {
  id: 'thaddeus-knobb-wants-no-visitors',
  title: 'Thaddeus Knobb Wants No Visitors',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'deadpan',
  touches: ['grumpy-heart', 'slow-down'],
  source: { tale: 'The Oaks and Jupiter', origin: "Aesop's Fables (Townsend no. 162)" },
  blurb:
    'A grumpy oak wants to be left alone, so he grows a perfect sitting branch, lovely shade and a hole exactly the size of an owl. Then he complains to a very slow snail. {name} asks the one question he would rather not answer.',
  lesson: 'A lot of the bother we grumble about is bother we made ourselves.',
  artStyle:
    'Quiet, dry-witted picture-book art in soft graphite and muted watercolor washes on cream paper, with lots of empty sky and small figures, so the jokes sit in the pictures. Palette of moss green, bark brown, plum and a dusky lilac evening that deepens page by page into starry indigo with a large pale moon. Thaddeus Knobb is a broad old oak on a round hill, with two knots above his eyes like cross eyebrows, a mossy patch like a scarf, and a straight unsmiling mouth; his face never looks pleased, but his branches always lean gently toward his visitors. His hand-painted sign reads NO VISITORS with a small flower in one corner. Three squirrels in a row by size, the smallest in a red bobble hat, with a diamond kite; a round owl with a tiny ukulele; Mrs. Opaline Trundle the Moon Gardener, a large calm snail with a pearly shell, half-moon spectacles and a little tin watering can. The child wears pajamas and carries a book and a paper bag of plums. Calm, still, funny and cozy.',
  scenes: [
    'A round green hill at late afternoon; a broad old oak with cross knot-eyebrows beside a neat hand-painted sign reading NO VISITORS with a little flower on it.',
    'Three squirrels with a kite, an owl with a ukulele and the child with a book and a bag of plums all arriving; the oak looking straight ahead.',
    'A wide low branch, clearly freshly grown, at perfect sitting height; the child sitting on it, swinging legs; the oak pretending not to notice.',
    'Deep cool shade under the oak; everyone picnicking on a tablecloth in it while the sun blazes everywhere else.',
    'Fat acorns plopping down; squirrels catching them in the kite; more squirrels hurrying up the hill, one bringing a cousin with a suitcase.',
    'A snug round hole in the trunk with a tiny shelf; the owl already inside, hanging a picture, ukulele under one wing.',
    'A big leaf covered in tiny writing floating up toward the moon; far below, a snail with a pearly shell and a watering can just starting up the hill; a small calendar shows four days crossed off.',
    'The snail in half-moon spectacles looking slowly from branch to shade to acorns to hole; the oak scowling among his happy visitors.',
    'The child on the low branch looking up and asking; the oak staring at a cloud; one single leaf turned red.',
    'The snail calmly pointing her watering can at a small sketch in the dirt of a prickly, leaning, sour oak; the real oak looking doubtful.',
    'One small soft prickle like a thumb, with a bud on the end, on the oak’s side; the smallest squirrel hanging his red bobble hat on it.',
    'Starry indigo night; squirrels asleep in a row by size on a branch, the owl asleep in the hole hugging the ukulele, the child yawning, tucked up snugly on the low branch.',
    'A single new leaf curled over the sleeping child like a little roof; the snail far down the hill heading home; the sign now reads NO VISITORS, EXCEPT THESE ONES.',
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
      ask: 'What is the book {name} brought to read under the oak about: boats, or soup?',
      options: [
        {
          icon: '⛵',
          label: 'A book about boats',
          line: '{name} opens the book about boats, right there on the roots.',
        },
        {
          icon: '🥣',
          label: 'A book about soup',
          line: '{name} opens the book about soup, right there on the roots.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'It is getting dark on Pudding Hill. What should {name} fetch for the low branch: a blanket, or a pillow?',
      options: [
        {
          icon: '🧣',
          label: 'A soft blanket',
          line: '{name} spreads a soft blanket on the low branch. Thaddeus holds very still.',
        },
        {
          icon: '🛏️',
          label: 'A squashy pillow',
          line: '{name} puts a squashy pillow on the low branch. Thaddeus holds very still.',
        },
      ],
    },
  ],
} satisfies StarterStory;
