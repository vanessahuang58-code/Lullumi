import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Boing! Dougal’s back!',
  'Glumbledoo Gorge!',
  'Ten! Twenty! Fifty!',
  'A zillion and two!',
  'Who saw, {name}?',
  'Jump it HERE!',
  'Um… wumbly wind?',
  'SPLUDGE!',
  'Just a crack.',
  'Practise, Dougal!',
  'Socks! Shoes! Snail!',
  'One, two, three…',
  'WHEE! Dry feet!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Boing, boing! Dougal is back from his trip! He wears a cape made of postcards, and he likes to brag.',
  '“I jumped over Glumbledoo Gorge!” says Dougal. A gorge is a big, deep gap in the ground. “It was in far-off Zabbadoo!”',
  '“How wide was it?” asks the yak. “Ten tails wide! No, twenty! No, fifty!” The number gets bigger and bigger.',
  '“A zillion and two!” says Dougal. Then {name} looks at a postcard on Dougal’s cape. It shows a tiny crack in the ground.',
  '“Did anyone see you jump?” asks {name}. “Yes! The bees in Zabbadoo!” But the bees are too far away to ask.',
  '{name} draws lines by the Great Purple Puddle. “This can be the gorge. Show us! Jump it here!”',
  'Now Dougal doesn’t want to. “Um… my socks are new, and the wind is wumbly!”',
  'Everyone waits. So Dougal jumps. SPLUDGE! He lands right in the middle. He is purple all over!',
  '“It was not a gorge,” says soggy Dougal, very quietly. “It was just a little crack.”',
  '“Saying it won’t make you jump far,” says {name}. “But your legs can learn. Let’s practise!”',
  'So he jumps over little things first. Over socks, over shoes, over one sleepy snail. Boing!',
  'Now he is back at the puddle. This time, Dougal doesn’t brag. He says nothing at all. One, two, three…',
  'WHEE! He jumps right over it! His feet are dry! Now Dougal doesn’t tell. He shows.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Into Wigglewater rolled Dougal Flingaloo, in a cape made of postcards. “I’m back!” Dougal told {name}. “Boing-a-loo-loo!”',
  '“In far-off Zabbadoo, I jumped (can you guess?) the Gorge of Glumbledoo! It was gloopy, no less!”',
  '“How wide?” asked the yak. “Ten tails!” “Twenty!” “No, more! Fifty-two!” The goose in galoshes flopped flat on the floor.',
  '“A zillion and two!” But {name} spied, on the cape, a postcard: a crack in a pavement, fixed with some tape.',
  '“Did someone see?” {name} asked. “Oh yes! All the bees! And the frogs on the rocks and the fish in the trees!”',
  '{name} chalked two lines by the Great Purple Puddle. “This puddle is Glumbledoo. Jump it! No muddle!”',
  '“Ah. Well. The wind’s wumbly, my socks are too new, and Tuesday’s a terrible day. Wouldn’t you?”',
  'A snail wandered past. The crowd waited. Then… SPLUDGE! Dougal landed right in the middle, all purple with sludge.',
  '“The gorge,” Dougal mumbled, all soggy and small, “was really a crack. It was no gorge at all.”',
  '“Big words can’t jump,” said {name}. “But legs can, you know! Let’s practise!” And Dougal said, “Okay… let’s go.”',
  'He jumped over socks and he jumped over shoes, a sleepy old snail and a pile of the news.',
  'On Saturday Dougal stood quiet and near. No zillions. No boasting. He jumped… right from here!',
  'He landed with dry feet! The whole town yelled, “WHOA!” Now when asked how far, Dougal grins: “Come. I’ll show.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Into Wigglewater, wobbly and whirly, rolled Dougal Flingaloo, cape flapping and curly. His cape was all postcards! His suitcase went squonk. “I’m BACK!” Dougal told {name}. “Boing-a-loo-bonk!”',
  'He hopped on a bucket and puffed out his chest. “In far-off Zabbadoo, I jumped best! I jumped Glumbledoo Gorge, all gloopy and green, the wobbliest gorge that was ever seen!”',
  '“How wide?” asked a yak with a yo-yo. “Ten tails!” said Dougal. Then, “Twenty!” Then, “Fifty-two whales!” The goose in galoshes went pale as a pea.',
  '“A hundred! A zillion! A zillion and two!” But {name} spied a postcard that flapped into view: a crack in a pavement, no wider than a shoe, with a sign that said “GLUMBLEDOO.”',
  '{name} asked, very kindly, “Did anyone see?” “Oh, everyone saw! Ask the Zabbadoo bees! Ask the frogs on the rocks and the fish in the trees!” But Zabbadoo’s far, over seven blue seas.',
  'So {name} picked up chalk and drew lines, one and two, by the Great Purple Puddle. “The bees needn’t come. This puddle will do. It’s Glumbledoo Gorge now. Jump it, Dougal!”',
  '“Ah. Hmm. You see, the wind’s a bit wumbly, my socks are too new and my tummy’s too rumbly, the sun’s in my eye, and it’s Tuesday. Oh my!”',
  'The crowd stood and waited. A snail went past, slow. So Dougal took off with a bound and a… SPLUDGE! Right into the middle, all purple with sludge.',
  'He sat in the puddle. His postcards went soggy. “The gorge,” Dougal mumbled, “was really this small. Just a crack in the pavement. Not a gorge at all.”',
  'Nobody laughed. {name} said, “Never mind that! Big words never jumped over anything flat. But legs can! Let’s practise!” And Dougal said, “Oh… all right. Here we go.”',
  'He jumped over socks and he jumped over shoes, a sleepy old snail and a pile of the news, a bucket, a bench and a jiggly jam tart, a bit higher each day.',
  'Then one sunny Saturday, Dougal stood near the Great Purple Puddle. He didn’t say, “Hear!” He didn’t say, “Zillions!” He bent his big knees… and he jumped. One, two, three!',
  'He landed with dry feet on the far chalky line! The town cheered so loudly it rattled the sign. Now, when they ask Dougal, “How far can you go?” he just smiles. “Come and see.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Into Wigglewater, wobbly and whirly, rolled Dougal Flingaloo, cape flapping and curly. His cape was all postcards, a hundred or more, and his suitcase went squonk. “I’m BACK!” Dougal told {name} and the town.',
  'He hopped on a bucket and puffed out his chest. “In far-off Zabbadoo, I jumped the best! I jumped Glumbledoo Gorge, all gloopy and green, the widest, the wobbliest gorge ever seen!”',
  '“How wide?” asked a yak with a yo-yo. “Ten tails!” said Dougal. Then, “Twenty!” Then, “Fifty-two whales!” The goose in galoshes went pale as a pea, and three snizzle-snails fell into their tea.',
  '“A hundred! A thousand! A zillion and two!” But {name} spied a postcard that flapped into view: a crack in a pavement, no wider than a shoe, with a wonky old sign saying “GLUMBLEDOO.”',
  '{name} asked, very kindly, “Did anyone see?” “Oh, everyone saw! Ask the Zabbadoo bees! Ask the frogs on the rocks and the fish in the trees!” But Zabbadoo’s far, over seven blue seas.',
  'So {name} picked up chalk and drew lines, one and two, by the Great Purple Puddle, all purple and blue. “We don’t need the bees. This puddle will do. It’s Glumbledoo Gorge now. Jump it, Dougal! Woo-hoo!”',
  '“Ah. Hmm. You see, the wind’s a bit wumbly, my socks are too new and my tummy’s too rumbly, the puddle’s too purple, the sun’s in my eye, and Tuesday’s a terrible day to jump high.”',
  'The crowd stood and waited. A snail went past, slow. The yak’s yo-yo went up, and the yak’s yo-yo went low. So Dougal took off with a bound and a… SPLUDGE! Right into the middle, all purple with sludge.',
  'He sat in the puddle. His postcards went soggy. His ears drooped down low and his whiskers went foggy. “The gorge,” Dougal mumbled, “was really this small. Just a crack in the pavement. Not a gorge at all.”',
  'Nobody laughed. {name} said, “Never mind that! Big words never jumped over anything flat. But legs can! Let’s practise!” And Dougal said, “Oh… all right. Ready, steady… here we go!”',
  'He jumped over socks and he jumped over shoes, a sleepy old snail and a pile of the news, a bucket, a bench and a jiggly jam tart, a little bit higher each day from the start.',
  'Then one sunny Saturday, Dougal stood near the Great Purple Puddle. He didn’t say, “Hear!” He didn’t say, “Zillions!” He didn’t say, “Me!” He bent his big knees… and he jumped. One, two, three!',
  'He landed with dry feet on the far chalky line! The town cheered so loudly it rattled the sign. And now, when they ask him, “How far can you go?” Dougal just grins. “Come and see. I’ll show.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Into Wigglewater, wobbly and whirly, rolled Dougal Flingaloo, cape flapping and curly. His cape was all postcards, a hundred or more, and his suitcase went squonkity-squonk to the door. “I’m BACK!” Dougal told {name}. “Come gather around!”',
  'He hopped on a bucket and puffed out his chest. “In far-off Zabbadoo, I jumped best of the rest! I jumped Glumbledoo Gorge, all gloopy and green, the widest, the wobbliest gorge ever seen!”',
  '“How wide?” asked a yak with a yo-yo. “Ten tails!” said Dougal. Then, “Twenty!” Then, “Fifty-two whales!” The goose in galoshes went pale as a pea, and three snizzle-snails tumbled into their tea.',
  '“A hundred! A thousand! A zillion and two! I jumped over mountains! I jumped the moon too!” But {name} spied a postcard that flapped into view: a crack in a pavement, no wider than a shoe, with a wonky old sign saying “GLUMBLEDOO.”',
  '{name} asked, very kindly, “Did anyone see?” “Oh, everyone saw! Ask the Zabbadoo bees! Ask the frogs on the rocks and the fish in the trees! Ask the wibbly old walrus who sells cheese!” But Zabbadoo’s far, over seven blue seas.',
  'So {name} picked up chalk and drew lines, one and two, by the Great Purple Puddle on Puddlewump Avenue. “We don’t need the bees, and we don’t need the seas. This puddle is Glumbledoo Gorge now. Jump it here, please!”',
  '“Ah. Hmm. You see, the wind’s a bit wumbly, my socks are too new and my tummy’s too rumbly, the puddle’s too purple, the sun’s in my eye, the snails are all staring, and Tuesday’s a terrible day to jump high.”',
  'The crowd stood and waited. A snail went past, slow. The yak’s yo-yo went up, and the yak’s yo-yo went low. So Dougal took off with a bound and a bounce and a… SPLUDGE! Right into the middle, all purple with sludge.',
  'He sat in the puddle. His postcards went soggy. His ears drooped down low and his whiskers went foggy. “The gorge,” Dougal mumbled, and held his paws small, “was really this wide. Just a crack in the pavement. Not a gorge at all.”',
  'Nobody laughed. {name} said, “Never mind that! Big words never jumped over anything flat. But legs can, and legs learn! Let’s practise!” And Dougal said, “Oh… all right. Ready, steady… here we go!”',
  'He jumped over socks and he jumped over shoes, a sleepy old snail and a pile of the news, a bucket, a bench and a jiggly jam tart, a wheelbarrow, a wombat, a wobbly go-cart, a little bit higher each day from the start.',
  'Then one sunny Saturday, Dougal stood near the Great Purple Puddle. He didn’t say, “Hear!” He didn’t say, “Zillions!” He didn’t say, “Me!” He just bent his big knees, and the whole town held its breath… and he jumped. One, two, three!',
  'He landed with dry feet on the far chalky line! The town cheered so loudly it rattled the sign. And now, when they ask him, “How far can you go?” Dougal never says zillions. He just grins: “Come and see. I’ll show.”',
];

export default {
  id: 'dougal-flingaloo-jumped-a-zillion-and-two',
  title: 'Dougal Flingaloo Jumped a Zillion and Two (SPLUDGE!)',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'nonsense-bounce',
  touches: ['oops-to-wow', 'kind-heroes'],
  source: { tale: 'The Boasting Traveler', origin: "Aesop's Fables (Townsend no. 43)" },
  blurb:
    'Dougal the wallaby jumped Glumbledoo Gorge in far-off Zabbadoo. It was ten tails wide. No, twenty. No, a zillion and two! Then {name} spots a very small postcard and fetches some chalk. A galloping, gloopy, purple-puddled rhyme.',
  lesson: 'Big talk can’t jump over anything. Show what you can do, and practise till you can.',
  artStyle:
    'Bold, bouncy risograph-style prints in three inks, grape purple, tangerine and minty green, with slightly off-register overlaps and lots of white paper showing. Wigglewater is a wobbly little planet whose houses lean in every direction and whose lamp posts curl like question marks; the Great Purple Puddle sits in the middle of Puddlewump Avenue. Dougal Flingaloo is a lanky tan wallaby with enormous feet, a cape stitched entirely from fluttering postcards (one shows only a tiny pavement crack with a wonky sign reading GLUMBLEDOO) and a battered squeaky suitcase on wonky wheels. Recurring townsfolk: a shaggy yak with a yo-yo, a goose in red galoshes, three small snails sipping tea, and a slow snail who crosses the background on nearly every page. Motion lines and big sound words in the art.',
  scenes: [
    'Dougal rolling into wobbly Wigglewater with his postcard cape flapping and squeaky suitcase; the child and townsfolk peeking out.',
    'Dougal on an upturned bucket, chest puffed out, telling his tale; a thought bubble shows a huge green gloopy gorge.',
    'The yak with a yo-yo asking; the gorge in Dougal’s thought bubble growing wider; the goose in galoshes turning pale; snails toppling into a teacup.',
    'Dougal waving his arms at “a zillion and two!”; the child spotting one postcard on the cape showing a tiny pavement crack labelled GLUMBLEDOO.',
    'Dougal listing witnesses: a thought bubble of bees, frogs on rocks, fish in trees and a walrus selling cheese, far over seven seas.',
    'The child chalking two lines either side of the Great Purple Puddle on Puddlewump Avenue; the crowd gathering.',
    'Dougal counting off excuses on his fingers: blowing wind, brand-new socks, a rumbling tummy, the sun in his eye, a calendar saying Tuesday.',
    'Dougal mid-leap, then SPLUDGE: landing in the middle of the puddle, purple splashes everywhere, the yak’s yo-yo still going.',
    'Dougal sitting in the puddle, soggy postcards drooping, holding two fingers close together to show how small the crack really was.',
    'The child holding out a hand to soggy Dougal; nobody laughing; the crowd nodding kindly.',
    'A practice montage: Dougal jumping over socks, shoes, a sleeping snail, newspapers, a bucket, a bench, a jam tart, a wombat and a go-cart.',
    'Saturday: Dougal crouched silently at the chalk line, knees bent; the whole town holding its breath.',
    'Dougal landing with dry feet on the far chalk line; the town cheering; a brand-new postcard on his cape that says “Wigglewater: I really jumped this.”',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'What should everyone do while Dougal gets ready, {name}: cheer or count down?',
      options: [
        {
          icon: '📣',
          label: 'Cheer!',
          line: '“Go, Dougal, go!” cheers the whole town.',
        },
        {
          icon: '🔢',
          label: 'Count down',
          line: '“Ten, nine, eight…” counts the whole town.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should Dougal practise on first, {name}: a pair of socks or a sleepy snail?',
      options: [
        {
          icon: '🧦',
          label: 'A pair of socks',
          line: 'First, {name} lays down a pair of socks. Hop!',
        },
        {
          icon: '🐌',
          label: 'A sleepy snail',
          line: 'First, a sleepy snail. Hop! The snail does not even wake up.',
        },
      ],
    },
  ],
} satisfies StarterStory;
