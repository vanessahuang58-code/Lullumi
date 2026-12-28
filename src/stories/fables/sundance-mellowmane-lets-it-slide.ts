import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! Swish, swish!',
  'Plop! Mud! No big deal.',
  'Splosh! No big… deal?',
  'SPLAT! That’s IT!',
  'Buckle! A saddle.',
  'Buckle! Buckle! Hmm.',
  'Bye, boar!',
  'More buckles?!',
  'Pull. Plough. Sigh.',
  'Big deal now.',
  'A dry mud hole.',
  'Dig, dig, dig!',
  'Unbuckle! Free!',
  'Swish, swish. No big deal.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} meets Sundance, a farm horse. He drinks at a clean pool. He doesn’t get mad. He says, “Swish your tail, no big deal!”',
  'Plop! Here comes Grunwald the boar, eating a cucumber. A boar is a wild pig. He takes a mud bath in the pool! “No big deal,” says Sundance.',
  'The next day, Grunwald comes back. Splosh! Now the water is even more muddy. “No big… deal?” says Sundance.',
  'The next day, SPLAT! Mud lands in Sundance’s hair. Now he’s mad! “That’s IT! He has to GO!”',
  'Sundance runs to the farmer. “Help me chase him away!” “Yes, I’ll help you,” she says. “But first, you need a saddle.” Buckle!',
  '“And I need reins to hold on to.” Buckle! Buckle! Now she can ride him. “Um… no big deal?” says Sundance.',
  'They run to the pool. Grunwald sees the farmer, and he goes away. Sundance has the pool all to himself!',
  '“Thank you! You can take this off me now,” says Sundance. “Not yet,” she says. “I helped you. So now you work for me!”',
  'Now he has to pull a heavy cart. He has to pull a plough, to dig up the field. He’s so tired.',
  '“Grunwald just made a little mud,” says Sundance. “I got so mad about it. And now I’m not free.”',
  '{name} finds Grunwald. His mud is all dried up. “I’m sorry,” he says. “I didn’t know you drink from that pool.”',
  'So {name} helps Grunwald make a new mud bath. Then Grunwald digs up the whole field with his nose! He loves to dig.',
  '“Now I have a boar who loves to dig!” says the farmer. So she takes everything off Sundance. Buckle, buckle! He’s free!',
  'Now Grunwald has his own mud bath. Sometimes a little mud lands on Sundance. He just says, “Swish your tail, no big deal!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} meets Sundance Mellowmane, the coolest horse in Sunpair Valley. He drinks at Clearwater Pool and murmurs, “Swish your tail, no big deal!”',
  'One morning, Grunwald Snoutcliffe the boar flops into the pool for a mud bath. Plop! The water turns brown. “No big deal,” says Sundance.',
  'Next morning, Grunwald is back, with cucumber slices on his eyes. Splosh! Even browner. “Swish your tail… no big… deal?” mumbles Sundance.',
  'The third morning, a big SPLAT of mud lands on Sundance’s fresh braid. “That’s IT!” he neighs. “That boar has to GO!”',
  'He gallops to Farmer Buckleby. “Help me chase that boar away!” “Happy to,” she says. “First, let me buckle on a saddle.”',
  '“And a bridle to steer you. And reins to hold.” Buckle! Buckle! Buckle! “Um,” gulps Sundance. “No big… deal?”',
  'They gallop to the pool. Grunwald sees the farmer and trots off into the woods, grumbling. The pool is all theirs!',
  '“Thanks!” says Sundance. “Unbuckle me now, please.” “Not yet,” says the farmer. “I helped you. Now you help me.”',
  'Sundance pulls the cart. He pulls the plough. He carries turnips. She even buckles a bow on his tail. Sigh.',
  'Sundance looks at all his buckles. “A little mud was nothing,” he says. “Now I’ve swapped my free days for straps.” It was such a small thing to get so cross about!',
  '{name} finds Grunwald by a dried-up, cracked mud hole. “My spa dried up,” he sniffs. “I didn’t know that pool was for drinking.”',
  'So {name} and Grunwald dig a new mud bath below the pool. Then Grunwald ploughs the farmer’s field with his strong snout!',
  '“A boar who loves digging!” says the farmer. She unbuckles Sundance. Buckle, buckle, buckle. Sundance is free again!',
  'Now Grunwald wallows happily downstream. When a little splash lands on Sundance, he just smiles. “Swish your tail, no big deal!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} meets Sundance Mellowmane, the coolest horse in Sunpair Valley, with a golden mane in one loose braid. Every morning he drinks at Clearwater Pool and murmurs, “Swish your tail, no big deal!”',
  'One morning, Grunwald Snoutcliffe the wild boar flops into the pool for a mud bath. Plop! “Ahh, mud spa,” he sighs. The water turns brown. Sundance just shrugs. “Swish your tail, no big deal.”',
  'Next morning, Grunwald is back, with cucumber slices on his eyes and bubbles everywhere. Splosh! The water is even browner. Sundance sips from the edge. “Swish your tail… no big… deal?”',
  'On the third morning, a big SPLAT of mud lands right on Sundance’s freshly braided mane. That does it. “That’s IT!” he neighs. “That boar has to GO, and I know who can help!”',
  'He gallops to Farmer Buckleby, who loves buckles more than anything. “Help me chase that boar away!” “Happy to,” she says. “But first, let me buckle on a saddle, so I can ride you.”',
  '“And a bridle, so I can steer you. And reins, so I can hold on.” Buckle! Buckle! Buckle! Sundance feels a bit squeezed. “Um,” he gulps. “No big… deal?”',
  'They gallop to the pool. When Grunwald sees the farmer, he scrambles out, shakes off his mud, and trots away into the woods, grumbling. The pool is all theirs!',
  '“Thanks!” says Sundance. “You can unbuckle me now, please.” “Not yet,” says the farmer cheerfully. “I helped you. Now you help me, until all my turnips are in.”',
  'So Sundance pulls the cart. He pulls the plough. He carries turnips up and down the hill. The farmer even buckles a bow on his tail. “Swish your tail,” he sighs. It doesn’t swish.',
  'Sundance looks at all his buckles. “A little mud was nothing,” he says slowly. “I could have drunk from the other side. Now I’ve swapped all my free days for straps.”',
  '{name} follows Grunwald’s trail into the woods and finds the boar by a dried-up, cracked mud hole. “My spa dried up,” Grunwald sniffs. “I didn’t know that pool was anyone’s drinking water.”',
  'So {name} and Grunwald dig a brand-new mud bath, below the pool, where it won’t spoil the water. Then Grunwald roots up the farmer’s whole field with his strong snout. Furrows everywhere!',
  '“A boar who LOVES digging!” cries the farmer. “You can plough for me any day.” She unbuckles Sundance. Buckle, buckle, buckle, bow. Sundance is free again!',
  'Now Grunwald wallows happily downstream. Sundance drinks clear water upstream. When a little splash lands on him, he just smiles. “Swish your tail, no big deal. A bit of mud beats a buckle!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} meets Sundance Mellowmane, the coolest horse in Sunpair Valley, with a golden mane in one loose braid and a daisy at the end. Every morning he drinks at Clearwater Pool and murmurs, “Swish your tail, no big deal!”',
  'One morning, Grunwald Snoutcliffe the wild boar flops into the pool for a mud bath. Plop! “Ahh, mud spa,” he sighs. The water turns brown as gravy. Sundance just shrugs. “Swish your tail, no big deal.”',
  'Next morning, Grunwald is back, with cucumber slices on his eyes and bubbles everywhere. Splosh! The water is even browner. Sundance sips carefully from the edge. “Swish your tail… no big… deal?” he mumbles, a bit less sure.',
  'On the third morning, a big SPLAT of mud lands right on Sundance’s freshly braided mane, daisy and all. That does it. “That’s IT!” he neighs. “That boar has to GO, and I know exactly who can help!”',
  'He gallops to Farmer Buckleby, who loves buckles more than anything in the world. “Help me chase that boar away!” “Happy to,” she says. “But first, let me buckle on a saddle, so I can ride you there.”',
  '“And a bridle, so I can steer you. And reins, so I can hold on tight.” Buckle! Buckle! Buckle! Sundance feels a bit squeezed and a lot less cool. “Um,” he gulps. “No big… deal?”',
  'They gallop to the pool. When Grunwald sees the farmer, he scrambles out, shakes off his mud, and trots away into the woods, grumbling into his bristles. The pool is all theirs!',
  '“Thanks!” says Sundance. “You can unbuckle me now, please.” “Oh, not yet,” says the farmer cheerfully. “I helped you, so now you can help me, until every last turnip is in.”',
  'So Sundance pulls the cart. He pulls the plough. He carries turnips up and down the hill, all day long. The farmer even buckles a bow onto his tail. “Swish your tail,” he sighs. It doesn’t swish.',
  'Sundance looks at all his buckles. “A little mud was nothing,” he says slowly. “I could have drunk from the other side of the pool. Now I’ve swapped all my free, sunny days for straps.”',
  '{name} follows the trotter prints into the woods and finds Grunwald by a dried-up, cracked mud hole. “My spa dried up,” Grunwald sniffs. “I didn’t know that pool was anyone’s drinking water. Sorry.”',
  'So {name} and Grunwald dig a brand-new mud bath, below the pool, where it won’t spoil anyone’s water. Then Grunwald roots up the farmer’s whole field with his strong snout, faster than any plough. Furrows everywhere!',
  '“A boar who LOVES digging!” cries the farmer. “You can plough for me any day you like.” She unbuckles Sundance. Buckle, buckle, buckle, bow. Sundance shakes out his mane. Free again!',
  'Now Grunwald wallows happily downstream, and Sundance drinks clear water upstream. When a little splash lands on him, he just smiles. “Swish your tail, no big deal. A bit of mud beats a buckle!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} meets Sundance Mellowmane, the coolest horse in Sunpair Valley, where two suns rise every morning. He has a golden mane in one loose braid with a daisy at the end. Every day he drinks at Clearwater Pool and murmurs, “Swish your tail, no big deal!”',
  'One morning, Grunwald Snoutcliffe the wild boar flops into the pool for a mud bath. PLOP! “Ahh, mud spa,” he sighs, wriggling his bristles. The water turns as brown as gravy. Sundance just shrugs. “Swish your tail, no big deal.”',
  'Next morning, Grunwald is back, with cucumber slices on his eyes, bubbles everywhere and a little song about mud. Splosh! The water is even browner. Sundance sips carefully from the edge. “Swish your tail… no big… deal?” he mumbles, a little less sure.',
  'On the third morning, a big SPLAT of mud lands right on Sundance’s freshly braided mane, daisy and all. That does it. The coolest horse in the valley gets hot. “That’s IT!” he neighs. “That boar has to GO, and I know exactly who can help!”',
  'He gallops to Farmer Buckleby, who loves buckles more than anything in the world. She has buckles on her boots, her belt and her bag. “Help me chase that boar away!” “Happy to,” she says. “But first, let me buckle on a saddle, so I can ride you there.”',
  '“And a bridle, so I can steer you. And reins, so I can hold on tight.” Buckle! Buckle! Buckle! Sundance feels a bit squeezed and a lot less cool. “Um,” he gulps, in a slightly strangled voice. “No big… deal?”',
  'They gallop to the pool. When Grunwald sees the farmer coming, he scrambles out, shakes off his mud in a brown shower, and trots away into the woods, grumbling into his bristles. The pool belongs to Sundance again!',
  '“Thanks!” says Sundance. “You can unbuckle me now, please.” “Oh, not yet,” says the farmer cheerfully. “I helped you, so now you can help me. Fair’s fair. Just until every last turnip is in.” There are a LOT of turnips.',
  'So Sundance pulls the cart. He pulls the plough. He carries turnips up and down the hill, all day long, for days. The farmer even buckles a bow onto his tail, to match her boots. “Swish your tail,” he sighs. It doesn’t swish.',
  'Sundance looks at all his buckles and sighs. “A little mud was nothing,” he says slowly. “I could have drunk from the other side of the pool. Instead, I got so cross that I swapped all my free, sunny days for straps.”',
  '{name} follows the trotter prints deep into the woods and finds Grunwald sitting sadly by a dried-up, cracked mud hole. “My spa dried up in the heat,” Grunwald sniffs. “I didn’t know that pool was anyone’s drinking water. I’m sorry.”',
  'So {name} and Grunwald dig a brand-new mud bath, below the pool, where it won’t spoil anyone’s water. Then Grunwald roots up the farmer’s whole field with his strong snout, faster than any plough. Wild boars are excellent diggers. Furrows everywhere!',
  '“A boar who LOVES digging!” cries the farmer, clapping her gloves. “You can plough for me any day you like.” Then she unbuckles Sundance. Buckle, buckle, buckle, bow. Sundance shakes out his golden mane. Free again!',
  'Now Grunwald wallows happily downstream, and Sundance drinks clear water upstream. When a little splash lands on him, he doesn’t gallop off anywhere. He just smiles. “Swish your tail, no big deal. A bit of mud beats a buckle!”',
];

export default {
  id: 'sundance-mellowmane-lets-it-slide',
  title: 'Sundance Mellowmane Lets It Slide (Until the Buckles)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'cool-and-calm',
  touches: ['feelings-strategy', 'oops-to-wow'],
  source: { tale: 'The Horse and the Wild Boar', origin: 'Phaedrus' },
  blurb:
    'Sundance is the coolest horse in the valley. A boar’s mud bath in his pool? No big deal. A second one? No big… deal? But one splat on his braid and he asks the farmer for help, and the farmer has a LOT of buckles. {name} helps undo the whole muddle.',
  lesson:
    'Don’t get so cross about a little thing that you give away something big, like your freedom.',
  artStyle:
    'Sun-warmed chalk pastel on toned paper, soft and dusty, in honey gold, sage, sky blue and muddy cocoa brown, with two small suns in every sky. Clearwater Pool is a round blue pool ringed by reeds; the farm has a red barn and endless turnip rows. Sundance Mellowmane is a relaxed palomino horse with half-closed contented eyes, a long golden mane in one loose braid ending in a white daisy, and a swishy cream tail; as the story goes on he gets more and more straps (saddle, bridle, reins, a cart harness, a bow buckled on his tail), drawn in shiny brown leather with bright brass buckles. Grunwald Snoutcliffe is a stocky, bristly dark-brown wild boar with small curved tusks, a long strong snout and two cucumber slices over his eyes when he wallows, often surrounded by mud bubbles. Farmer Buckleby is a brisk, cheerful woman in a green coat with brass buckles on her boots, belt, bag and gloves. Calm and funny, with the sung line hand-lettered in a little wavy music ribbon on each page.',
  scenes: [
    'Sunpair Valley under two suns: the child meeting Sundance, who drinks at Clearwater Pool with eyes half closed, his braid and daisy swinging.',
    'Grunwald the boar flopping into the pool with a big PLOP, brown rings spreading; Sundance shrugging.',
    'Grunwald wallowing with cucumber slices on his eyes and mud bubbles; Sundance sipping from the very edge.',
    'A big mud SPLAT landing on Sundance’s braided mane and daisy; Sundance’s eyes wide open for the first time.',
    'Sundance galloping up to Farmer Buckleby in her buckled boots, belt and bag, as she lifts a saddle.',
    'Sundance with saddle, bridle and reins, brass buckles gleaming, looking squeezed.',
    'The farmer riding Sundance to the pool; Grunwald scrambling out and trotting off into the woods, grumbling.',
    'Sundance asking to be unbuckled while the farmer points cheerfully at a mountain of turnips.',
    'Sundance pulling a cart, then a plough, then carrying turnips, with a bow buckled on his tail.',
    'Sundance alone at dusk, looking at all his straps and buckles.',
    'The child following trotter prints into the woods to Grunwald beside a dry, cracked mud hole.',
    'The child and Grunwald digging a new mud bath below the pool; Grunwald snout-ploughing the farm field in neat furrows.',
    'The farmer unbuckling every strap, a pile of leather and brass on the grass; Sundance shaking out his mane.',
    'Sunset under two suns: Grunwald wallowing happily downstream, Sundance drinking clear water upstream, smiling at a tiny splash.',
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
      ask: 'What should {name} say to cross Sundance: “Take a big breath!” or “Let’s think first!”?',
      options: [
        {
          icon: '🌬️',
          label: 'Take a big breath!',
          line: '“Take a big breath, Sundance!” calls {name}. But Sundance is already galloping off.',
        },
        {
          icon: '🤔',
          label: 'Let’s think first!',
          line: '“Let’s think first!” calls {name}. But Sundance is already galloping off.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} find Grunwald: follow the muddy trotter prints, or the trail of cucumber peel?',
      options: [
        {
          icon: '🐾',
          label: 'Trotter prints',
          line: '{name} follows the muddy trotter prints into the woods.',
        },
        {
          icon: '🥒',
          label: 'Cucumber peel',
          line: '{name} follows a trail of cucumber peel into the woods.',
        },
      ],
    },
  ],
} satisfies StarterStory;
