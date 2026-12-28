import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Magnus. Not scared, {name}.',
  'Brush, fluff. Bedtime.',
  'RIBBIT! Not scared.',
  'RIBBIT! Big!',
  'RIBBIT! Shut the door.',
  'Under the bed. Dust.',
  '“Let’s look,” says {name}.',
  'Tiptoe, tiptoe…',
  'A tiny frog!',
  '“I knew that.”',
  'Fearless… after looking.',
  'Snore! Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Magnus the lion. He says he’s not scared of anything! He even made a sign that says so.',
  'It’s bedtime. {name} brushes the lion’s big mane. That’s all the hair around his face.',
  'RIBBIT! What’s that sound? “I’m not scared,” says Magnus. But all his hair is standing up!',
  'RIBBIT! “It sounds so big,” says Magnus. “It’s bigger than a hippo! But I’m not scared.”',
  'RIBBIT! Magnus shuts the door. He puts a chair by it, and a plant too. “I’m not scared,” he says.',
  'RIBBIT! Now Magnus is under the bed. “I’m not scared,” he says. “I’m just looking for dust.”',
  '{name} gets a lantern. “Let’s go to the pond and look,” says {name}. “Yes,” says Magnus. He’s still under the bed. “You go first.”',
  'They walk to the pond in the dark. RIBBIT! It’s so close now! Magnus shuts his eyes. “I’m just resting them,” he says.',
  '{name} holds up the lantern. It’s just a frog! She’s tiny. She sits on a leaf, and she says, “Good evening.”',
  'How can a tiny frog be so loud? She fills up her neck with air, like a balloon! “I knew that,” says Magnus.',
  'They go back home. Magnus writes more on his sign. Now it says, “I’m not scared… after I look.”',
  'Now Magnus is asleep. He snores so loudly! ROAR! The frog jumps. “What was THAT?” “Let’s go and look,” says {name}. Goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Magnus Boldwhiskers. Magnus is not scared of anything. It says so on his certificate. He made it himself.',
  'It is bedtime in the den. {name} helps brush the big mane. Magnus fluffs his pillow and straightens his certificate.',
  'RIBBIT. Magnus is not scared. His mane is standing straight up, but that is just his mane.',
  'RIBBIT. “That sounds big,” says Magnus. “Bigger than a hippo. Bigger than two hippos.” Magnus is still not scared.',
  'RIBBIT. Magnus shuts the door. He pushes a chair against it, and a bookcase, and a plant. Not because he is scared.',
  'RIBBIT. RIBBIT. Magnus is under the bed now. “I am checking for dust,” he says. There is a lot of dust.',
  '{name} picks up the lantern. “Let’s go and look,” says {name}. “Yes,” says Magnus from under the bed. “You go first.”',
  'They tiptoe down to the moonlit pond. RIBBIT. It is very close now. Magnus closes his eyes. Just to rest them.',
  'On a lily pad sits a frog the size of a plum. Her throat puffs up like a balloon. RIBBIT. “Good evening.”',
  '“Frogs blow up a stretchy throat bubble to make their song louder,” says {name}. Magnus looks at the frog. “I knew that.”',
  'Back home, Magnus takes down his certificate and adds two words. Now it says FEARLESS (AFTER LOOKING). Ribbleswick the frog sings softly.',
  'Magnus falls asleep. He snores. ROOOAR-snore. The frog jumps. “What was THAT?” “Let’s go and look,” whispers {name}. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Magnus Boldwhiskers. Magnus is not scared of anything. Not spiders. Not thunder. Not the dark. It says so on his certificate, in big crayon letters. He made it himself.',
  'It is bedtime in the den under the big moon tree. {name} helps brush the big golden mane, one hundred strokes. Magnus fluffs his pillow and straightens his certificate. Just so.',
  'RIBBIT. Magnus is not scared. His mane is now standing straight up, like a dandelion clock. But that is just his mane. It does that. Magnus says it does that.',
  'RIBBIT. “That sounds big,” says Magnus. “Bigger than a hippo. Bigger than two hippos standing on each other.” Magnus is still not scared. He is holding the certificate rather tightly.',
  'RIBBIT. Magnus shuts the door. He pushes a chair against it, and a bookcase, and a large plant, and the rug. “To keep the draught out,” he says. Not because he is scared.',
  'RIBBIT. RIBBIT. Magnus is under the bed now. Only his tail is sticking out. “I am checking for dust,” he says. There is a lot of dust. He checks for quite a long time.',
  '{name} picks up the lantern. “Let’s go and look,” says {name}. “Before we decide it’s a monster.” “Yes,” says Magnus, from under the bed. “Good idea. You go first.”',
  'They tiptoe out and down to the moonlit pond, past the reeds. RIBBIT. It is very, very close now. Magnus closes his eyes. Just to rest them. They are tired eyes.',
  'On a lily pad sits a green frog the size of a plum. Her throat puffs up like a bubblegum balloon. RIBBIT. “Good evening,” she says. “I am practising for the moon choir.”',
  '“Frogs blow up a stretchy throat bubble to make their song much louder,” says {name}. Magnus looks at the little frog for a long time. The frog looks back. “I knew that,” says Magnus.',
  'Back home, Magnus takes down his certificate and adds two words with his crayon. Now it says FEARLESS (AFTER LOOKING). Out at the pond, Ribbleswick the frog sings a soft song.',
  'Magnus falls asleep. He snores. ROOOAR-snore. Down at the pond, Ribbleswick jumps right off her lily pad. “What was THAT?” “Let’s go and look,” whispers {name}. Goodnight, Magnus. Goodnight, Ribbleswick.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Magnus Boldwhiskers. Magnus is not scared of anything. Not spiders. Not thunder. Not the dark. It says so on his certificate, in big orange crayon letters, with a gold star. He made it himself.',
  'It is bedtime in the den under the big moon tree. {name} helps brush the big golden mane, one hundred strokes exactly. Magnus fluffs his pillow, folds his blanket and straightens his certificate. Just so.',
  'RIBBIT. Magnus is not scared. His mane is now standing straight up, like a dandelion clock. But that is just his mane. It does that sometimes. Magnus says it does that sometimes.',
  'RIBBIT. “That sounds big,” says Magnus. “Bigger than a hippo. Bigger than two hippos standing on each other’s shoulders.” Magnus is still not scared. He is holding the certificate rather tightly, though.',
  'RIBBIT. Magnus shuts the door. He pushes a chair against it, and a bookcase, and a large plant, and the rug, and a lamp. “To keep the draught out,” he explains. Not because he is scared.',
  'RIBBIT. RIBBIT. Magnus is under the bed now. Only the tip of his tail is sticking out. “I am checking for dust,” he says. There is a lot of dust. He checks for a very long time.',
  '{name} picks up the lantern. “Let’s go and look,” says {name}. “Before we decide it’s a monster.” “Yes,” says Magnus, from under the bed. “Excellent idea. You go first. I will be right behind.”',
  'They tiptoe out and down to the moonlit pond, past the whispering reeds. RIBBIT. It is very, very close now. Magnus closes his eyes. Just to rest them. They are extremely tired eyes.',
  'On a lily pad sits a green frog the size of a plum. Her throat puffs up like a bubblegum balloon, round and shiny. RIBBIT. “Good evening,” she says politely. “I am practising for the moon choir.”',
  '“Frogs blow up a stretchy throat bubble to make their song much, much louder,” says {name}. Magnus looks at the little frog for a long time. The frog looks back at Magnus. “I knew that,” says Magnus.',
  'Back home, Magnus takes down his certificate and adds two words with his orange crayon. Now it says FEARLESS (AFTER LOOKING). Out at the pond, Ribbleswick the frog sings a soft, small song.',
  'Magnus falls fast asleep. He snores. ROOOAR-snore. Down at the pond, Ribbleswick jumps right off her lily pad. “What was THAT?” “Let’s go and look,” whispers {name}, smiling. Goodnight, Magnus. Goodnight, Ribbleswick.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Magnus Boldwhiskers. Magnus is not scared of anything. Not spiders. Not thunder. Not the dark. Not even the dark with thunder in it. It says so on his certificate, in big orange crayon letters, with a gold star. He made it himself.',
  'It is bedtime in the den under the big moon tree. {name} helps brush the big golden mane, one hundred strokes exactly. Magnus fluffs his pillow, folds his blanket into a neat square and straightens his certificate. Just so.',
  'RIBBIT. Magnus is not scared. His mane is now standing straight up, like a dandelion clock in a breeze. But that is just his mane. It does that sometimes. Magnus says it does that sometimes. Nobody asked.',
  'RIBBIT. “That sounds big,” says Magnus. “Bigger than a hippo. Bigger than two hippos standing on each other’s shoulders, wearing boots.” Magnus is still not scared. He is holding the certificate rather tightly, though.',
  'RIBBIT. Magnus shuts the door. He pushes a chair against it, and a bookcase, and a large plant, and the rug, and a lamp, and a cushion. “To keep the draught out,” he explains. Not because he is scared. Obviously.',
  'RIBBIT. RIBBIT. Magnus is under the bed now. Only the tip of his tail is sticking out, and it is trembling slightly. “I am checking for dust,” he says. There is a lot of dust. He checks for a very, very long time.',
  '{name} picks up the lantern. “Let’s go and look,” says {name}. “Before we decide it’s a monster.” “Yes,” says Magnus, from under the bed. “An excellent idea. You go first. I will be right behind. Quite far behind.”',
  'They tiptoe out of the den and down to the moonlit pond, past the whispering reeds and the sleepy dragonflies. RIBBIT. It is very, very close now. Magnus closes his eyes. Just to rest them. They are extremely tired eyes.',
  'On a lily pad sits a small green frog, about the size of a plum. Her throat puffs up like a bubblegum balloon, round and shiny. RIBBIT. “Good evening,” she says politely. “I am Ribbleswick. I am practising for the moon choir.”',
  '“Frogs blow up a stretchy throat bubble to make their song much, much louder,” says {name}. Magnus looks at the little frog for a long, long time. The frog looks back at Magnus. “Yes,” says Magnus. “I knew that.”',
  'Back home, Magnus takes down his certificate and adds two words with his orange crayon, very carefully. Now it says FEARLESS (AFTER LOOKING). Out at the pond, Ribbleswick the frog sings a soft, small song, just loud enough.',
  'Magnus falls fast asleep. He snores. ROOOAR-snore. Down at the pond, Ribbleswick jumps right off her lily pad with a splash. “What was THAT?” “Let’s go and look,” whispers {name}, smiling. Goodnight, Magnus. Goodnight, Ribbleswick.',
];

export default {
  id: 'magnus-boldwhiskers-is-not-scared',
  title: 'Magnus Boldwhiskers Is Not Scared (It Says So on His Certificate)',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'deadpan',
  touches: ['grumpy-heart', 'ask-why'],
  source: { tale: 'The Lion and the Frog', origin: 'Aesopic tradition' },
  blurb:
    'Magnus the lion is not scared of anything. He has a crayon certificate to prove it. Then something outside goes RIBBIT, and he becomes very interested in the dust under his bed. {name} brings the lantern.',
  lesson: 'Don’t be scared of a big noise until you go and look at what made it.',
  artStyle:
    'Dry, quiet ink-and-wash bedtime pictures with soft brown ink lines, muted watercolour washes and lots of empty paper, so the pictures can show what the words don’t say. Palette: dusky blue, moss green, warm lamplight amber, and lion gold. The den is a round room in the roots of a huge old moon tree, with a bed, a bookcase, a large potted plant, a rug, a lamp and a framed crayon certificate on the wall reading FEARLESS with a wobbly gold star; outside, a reedy pond with lily pads under a big pale moon. Magnus Boldwhiskers is a large lion with a huge, round golden mane that stands straight up like a dandelion clock whenever he is frightened, a very straight serious face, and enormous worried eyes he insists are calm. Ribbleswick Warbleton is a tiny bright-green frog about the size of a plum, with a cream tummy and a stretchy throat bubble that puffs up pink and shiny when she sings. The child carries a small tin lantern with a warm glow.',
  scenes: [
    'Magnus the lion standing proudly beside his framed crayon certificate that says FEARLESS; the child in pyjamas next to him.',
    'Bedtime in the root den: the child brushing the lion’s huge mane, the pillow fluffed, the certificate straightened just so.',
    'A giant RIBBIT in the window; Magnus with a straight face and his mane standing completely straight up.',
    'Another RIBBIT; Magnus clutching the certificate to his chest, a thought bubble with two hippos stacked up.',
    'Magnus pushing a chair, bookcase, plant, rug and lamp against the door in a teetering pile, face calm.',
    'Only the tip of a trembling tail sticking out from under the bed; dust clouds; the child holding a lantern, eyebrows raised.',
    'The child at the door with the lantern; a pair of big eyes peeping out from under the bed.',
    'The child tiptoeing down to the moonlit pond, the lion close behind with his eyes squeezed shut.',
    'A tiny green frog on a lily pad with a huge shiny pink throat bubble; the lion’s enormous shadow looming over her and the lion looking very small inside it.',
    'The child explaining, holding up fingers to show a bubble; the lion and the frog staring at each other; the lion with a very straight face.',
    'Back in the den, the lion adding “(AFTER LOOKING)” to his certificate in crayon; through the window, the frog singing softly.',
    'The lion asleep with a huge snore cloud; at the pond, the frog leaping off her lily pad in surprise; the child smiling with the lantern.',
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
      ask: 'What does {name} think is making that big RIBBIT?',
      options: [
        {
          icon: '🦛',
          label: 'A giant hippo',
          line: '“A giant hippo?” wonders {name}. Magnus nods, very calmly.',
        },
        {
          icon: '👾',
          label: 'A fuzzy monster',
          line: '“A fuzzy monster?” wonders {name}. Magnus nods, very calmly.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} walk down to the pond?',
      options: [
        {
          icon: '🦶',
          label: 'Tiptoe quietly',
          line: '{name} tiptoes, quiet as a moth.',
        },
        {
          icon: '🔦',
          label: 'Hold the lantern high',
          line: '{name} holds the lantern high and bright.',
        },
      ],
    },
  ],
} satisfies StarterStory;
