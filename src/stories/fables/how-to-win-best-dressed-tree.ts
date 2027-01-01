import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Step 1, {name}: leaves!',
  'Figgis. Bare. Tsk.',
  'Bunting! Ting-a-ling!',
  'More! Creak.',
  '“Mm-hm,” says Figgis.',
  'Wait. Easy.',
  'Snow. Plop, plop.',
  'Bend… bend… BOW.',
  '{name} asks, “Too heavy?”',
  'Brush, brush. BOING!',
  'Sorry, Figgis.',
  'Figgis wins!',
  'Ring for lost things!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Glenda. I’m a tree, and I want to win a prize for the best-dressed tree! Step 1: keep your leaves on.',
  'Figgis is the tree next to me. All his leaves fall off when it’s cold. He has just bare branches! I feel sorry for him.',
  'Step 2: put on pretty things! {name}, please pass me some flags. And some bells! Ting-a-ling!',
  'Step 3: put on MORE! Lights! Bird feeders! A shiny ball! They’re so heavy that my branches creak. Creak!',
  'Nobody dresses Figgis up. People just hang lost things on him, like a kite and a boot. “Mm-hm,” he says.',
  'Step 4: wait for the judge. She comes tomorrow. I’ll win! Oh, look at those big gray clouds.',
  'Then it snows. Plop, plop! The snow lands on my leaves. It lands on my bells and my lights too.',
  'It’s so heavy! I bend down, down, down. Now the top of me is on the ground!',
  'The snow falls right through Figgis. He’s fine! “What’s so heavy?” asks {name}. “Is it the snow, or all your stuff?”',
  'It’s both! So people come to help me. They brush off the snow, and take off my stuff. BOING! I pop back up!',
  '“I laughed at your bare branches, Figgis,” I say. “I’m sorry. When it snows, they’re just right!”',
  'Here’s the judge. She looks at me. She looks at Figgis. “Figgis wins! He’s dressed just right for the snow!”',
  'Now I only keep one bell. Did you lose something, {name}? Ring my bell, and we’ll look for it! Ting-a-ling!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hello, {name}! I’m Glenda, the olive tree on Tuppenny Hill. Step 1 to win Best-Dressed Tree: keep your leaves!',
  'Step 2: feel sorry for the tree next door, Figgis Knuckletwig the fig. Every winter, he drops every leaf.',
  'Step 3: add bunting. {name}, pass it up, please. Now bells! Ting-a-ling. A tree can’t have too many bells.',
  'Step 4: add MORE. Fairy lights, three bird feeders, a mirror ball. I creak a little. That’s the sound of style.',
  'Step 5: give Figgis tips. “Try leaves.” “Mm-hm.” People hang lost things on his twigs: a kite, a welly, a duck.',
  'Step 6: wait for the judge. She comes tomorrow at nine. Easy. Nothing can go wrong. (Don’t look at the clouds.)',
  'Snow was NOT in the steps. Big, wet flakes plop onto every leaf, every bell, every feeder. Plop. Plop. Creak.',
  'I get heavier. I bend down, down, down, until my top touches the snow. “This is… a new pose.”',
  'Snow slides through Figgis’s bare twigs. {name} looks at both trees and asks, “Glenda, what’s heavier: the snow, or your stuff?”',
  'Up the hill come the people who found lost things on Figgis. They brush and unhook. Brush, brush! I spring up. BOING!',
  '“How are you fine, Figgis?” “Bare twigs. Snow falls through.” “I laughed at your twigs. Sorry. They’re just right for winter.”',
  'At nine, the judge looks at bent old me. She looks at Figgis. “Best-Dressed: Figgis, just right for the weather!”',
  'New Step 1: be the right tree for the weather. I kept one bell. Ring it if you lose something, {name}. Ting-a-ling!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hello, {name}! I am Glenda Glossbough, the glossiest olive tree on Tuppenny Hill, and this is my guide to winning Best-Dressed Tree. Step 1: keep your leaves on. All year. Like me.',
  'Step 2: feel sorry for the tree next door. That’s Figgis Knuckletwig, the fig. Every winter he drops every leaf and stands there, bare as a coat rack. Tsk.',
  'Step 3: add bunting. {name}, be a dear and pass it up. Lovely. Now bells! Ting-a-ling-a-ling. Everyone knows a tree can never have too many bells.',
  'Step 4: add MORE. Fairy lights. Three bird feeders. A shiny mirror ball that spins. I creak a little when the wind blows. That is simply the sound of style.',
  'Step 5: give Figgis tips. “Try leaves, Figgis.” “Mm-hm.” Folks hang lost things on his bare twigs: a kite, one welly, a rubber duck. Figgis remembers every owner.',
  'Step 6: wait for the judge, Mrs. Thimbleworth the dormouse. She comes tomorrow at nine. This step is easy. Nothing can possibly go wrong. (Please do not look at the clouds.)',
  'Snow was NOT in my steps. Big, wet, heavy flakes plop onto every leaf, every bell, every bird feeder, every bit of bunting. Plop. Plop. Plop. Creeeak.',
  'I get heavier and heavier. I bend down, and down, and down, until my top is touching the snow and my bells go clonk. “This is… a new pose,” I say.',
  'Next door, snow slides right through Figgis’s bare twigs. Plip. {name} looks at the two trees and asks, “Glenda, what’s heavier: the snow, or all your stuff?”',
  'Up the hill come the welly boy, the kite girl and the duck grandma, who all got their lost things back from Figgis. They brush and unhook. Brush, brush! BOING! I spring up.',
  '“Figgis, how are you fine?” “Mm-hm. Bare twigs. Snow falls through.” I go quiet. “I laughed at your twigs. I’m sorry. They were just right for winter.”',
  'At nine, Mrs. Thimbleworth climbs her little ladder. She looks at bent, plain me. She looks at Figgis. “Best-Dressed Tree: Figgis, dressed just right for the weather!”',
  'New Step 1: be the right tree for the weather. I gave the bunting to the fair. I kept one bell. Ring it if you’ve lost something, {name}. Ting-a-ling!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hello, {name}! I am Glenda Glossbough, the glossiest olive tree on Tuppenny Hill, and this is my guide to winning the Best-Dressed Tree prize. Step 1: keep your leaves on. All year round. Like me.',
  'Step 2: feel sorry for the tree next door. That’s Figgis Knuckletwig, the fig. Every winter he drops every single leaf and just stands there, knobbly and bare as a coat rack. Tsk, tsk.',
  'Step 3: add bunting. {name}, be a dear and pass it up. Lovely. Now bells! Ting-a-ling-a-ling. As everybody knows, a tree can never, ever have too many bells.',
  'Step 4: add MORE. Fairy lights. Three bird feeders. A shiny mirror ball that spins and throws spots of light. I creak a little when the wind blows. That is simply the sound of style.',
  'Step 5: give Figgis helpful tips. “Try leaves, Figgis.” “Mm-hm.” Folks hang lost things on his bare twigs: a kite, one welly, a rubber duck. Figgis remembers every owner. Nobody hangs lost things on me.',
  'Step 6: wait for the judge, Mrs. Thimbleworth the dormouse. She comes tomorrow at nine o’clock sharp. This step is easy. Nothing can possibly go wrong. (Please do not look at the clouds.)',
  'Snow was NOT in my steps. Big, wet, heavy flakes plop onto every leaf, every bell, every bird feeder and every bit of bunting. Plop. Plop. Plop. All night long. Creeeak.',
  'I get heavier and heavier. I bend down, and down, and down, until my top is touching the snow and my bells go clonk. “I meant to do this,” I say. “It’s a new pose.”',
  'Next door, snow slides right through Figgis’s bare twigs. Plip. Plip. {name} looks carefully at the two trees and asks, “Glenda, what’s really heavier: the snow, or all your stuff?”',
  'Up the hill come the welly boy, the kite girl and the duck grandma, who all got their lost things back from Figgis. Out come brooms! They brush and unhook. Brush, brush! BOING! I spring up.',
  '“Figgis, how are you fine?” “Mm-hm. Bare twigs. Snow falls through.” I go very quiet. “I laughed at your twigs. I’m sorry, Figgis. They were just right for winter. Better than leaves.”',
  'At nine, Mrs. Thimbleworth climbs her little ladder. She looks at bent, plain me. She looks at bare Figgis. She writes and writes. “Best-Dressed Tree: Figgis, dressed exactly right for the weather!”',
  'New Step 1: be the right tree for the weather. I gave the bunting to the fair and the feeders to the birds. I kept one bell. Ring it if you’ve lost something, {name}. Ting-a-ling!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hello, {name}! I am Glenda Glossbough, the glossiest olive tree on Tuppenny Hill, and this is my guide to winning the Best-Dressed Tree prize at the Winter Fair. Step 1: keep your leaves on. All year round. Like me.',
  'Step 2: feel sorry for the tree next door. That’s Figgis Knuckletwig, the fig. Every winter he drops every single leaf and just stands there, knobbly and bare as a coat rack. Tsk, tsk. Poor thing.',
  'Step 3: add bunting. {name}, be a dear and pass it up. Lovely. Now bells! Ting-a-ling-a-ling. As everybody with any sense knows, a tree can never, ever have too many bells.',
  'Step 4: add MORE. Fairy lights. Three bird feeders. A shiny mirror ball that spins and throws spots of light over the whole town. I creak a little when the wind blows. That is simply the sound of style.',
  'Step 5: give Figgis helpful tips. “Try leaves, Figgis.” “Mm-hm.” Folks hang lost things on his bare twigs: a kite, one welly, a rubber duck. Figgis remembers every owner. Nobody hangs lost things on me. Not that I mind.',
  'Step 6: wait for the judge, Mrs. Thimbleworth the dormouse. She comes tomorrow at nine o’clock sharp, with her clipboard. This step is easy. Nothing can possibly go wrong. (Please do not look at the clouds.)',
  'Snow was NOT in my steps. Big, wet, heavy flakes plop onto every leaf, every bell, every bird feeder and every bit of bunting. Plop. Plop. Plop. All night long, the snow piles up. Creeeak.',
  'I get heavier and heavier. I bend down, and down, and down, until my top is touching the snow and all my bells go clonk. “I meant to do this,” I announce. “It’s a fashionable new pose.”',
  'Next door, the snow slides right through Figgis’s bare twigs. Plip. Plip. Not one flake stays. {name} looks carefully at the two trees and asks, “Glenda, what’s really heavier: the snow, or all your stuff?”',
  'Up the hill come the welly boy, the kite girl and the duck grandma, who all got their lost things back from Figgis. Out come soft brooms! They brush and unhook, brush and unhook. BOING! I spring up straight.',
  '“Figgis, how are you completely fine?” “Mm-hm. Bare twigs. Snow falls through.” I go very quiet. “I laughed at your twigs. I’m sorry, Figgis. They were just right for winter. Better than leaves, really.”',
  'At nine, Mrs. Thimbleworth climbs her little ladder. She looks at bent, plain me. She looks at bare Figgis. She writes and writes on her clipboard. “Best-Dressed Tree: Figgis, dressed exactly right for the weather!”',
  'New Step 1: be the right tree for the weather. I gave the bunting to the fair and the feeders to the birds. I kept just one bell. Ring it if you’ve lost something, {name}, and Figgis and I will help. Ting-a-ling!',
];

export default {
  id: 'how-to-win-best-dressed-tree',
  title: 'How to Win Best-Dressed Tree (by Glenda Glossbough)',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'how-to',
  touches: ['pile-up', 'objects-with-feelings', 'oops-to-wow'],
  source: { tale: 'The Olive-Tree and the Fig-Tree', origin: "Aesop's Fables (Townsend no. 311)" },
  blurb:
    'Glenda the olive tree has a foolproof guide to winning Best-Dressed Tree: keep your leaves, add bells, add MORE bells, and feel sorry for bare old Figgis next door. Step 7 was not supposed to be snow. {name} asks the question that pops her back up.',
  lesson: 'Don’t laugh at someone who looks plain: what suits them might be exactly right.',
  artStyle:
    'Bright cut-paper collage with gouache snow and crayon outlines, on a round, steep hill above a little harbour town where a big pale moon hangs low in the daytime sky. Palette: olive and silver greens, berry red, warm brass for the bells, then soft blue-white snow and violet shadows. Glenda Glossbough is a round, glossy olive tree with silvery-green leaves, a face in her bark with long eyelashes, and more and more decorations each page: red-and-yellow bunting, brass bells, fairy lights, three bird feeders and a spinning mirror ball. Figgis Knuckletwig is a short, knobbly, completely bare fig tree with a gentle knot-hole face and half-closed eyes, hung with lost things: a red kite, one green welly and a yellow rubber duck. Mrs. Thimbleworth is a tiny dormouse judge with a clipboard and a little stepladder. The welly boy, kite girl and duck grandma are townsfolk in bobble coats. Funny, warm and clear.',
  scenes: [
    'Tuppenny Hill: Glenda the glossy olive tree waves a branch at the child, a big pale moon low in the sky.',
    'Bare, knobbly Figgis the fig next door, standing like a coat rack; Glenda looking at him with pity.',
    'The child passing bunting up a ladder; Glenda covered in brass bells, swaying proudly.',
    'Glenda piled with fairy lights, three bird feeders and a spinning mirror ball, creaking.',
    'A boy collecting his green welly from Figgis’s twig; Figgis still holding a red kite and a rubber duck.',
    'Glenda waiting smugly; behind her, dark grey snow clouds roll in over the town.',
    'Fat, wet snowflakes heaping on every leaf, bell and feeder of Glenda.',
    'Glenda bent right over in a deep bow, her top in the snow, bells clonked in a pile.',
    'Snow falling cleanly through Figgis’s bare twigs; the child looking from one tree to the other, thinking.',
    'The welly boy, kite girl and duck grandma sweeping snow off Glenda with soft brooms; Glenda springing up.',
    'Glenda, plainer now, saying sorry to calm, dry Figgis.',
    'Mrs. Thimbleworth on her stepladder pinning a rosette on Figgis; Glenda clapping her branches.',
    'Glenda with just one bell and a “Ring for lost things” sign beside Figgis; the child ringing it.',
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
      ask: 'What should {name} pass up to Glenda next: a giant red bow or a string of fairy lights?',
      options: [
        {
          icon: '🎀',
          label: 'A giant red bow',
          line: '{name} passes up a giant red bow. “Divine,” says Glenda.',
        },
        {
          icon: '💡',
          label: 'Fairy lights',
          line: '{name} passes up a string of fairy lights. “Divine,” says Glenda.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} help get the snow off Glenda: sweep with a soft broom, or give a gentle shake?',
      options: [
        {
          icon: '🧹',
          label: 'Sweep with a broom',
          line: '{name} sweeps very gently with a soft broom. Swish!',
        },
        {
          icon: '🤲',
          label: 'A gentle shake',
          line: '{name} gives one low branch a gentle shake. Flump!',
        },
      ],
    },
  ],
} satisfies StarterStory;
