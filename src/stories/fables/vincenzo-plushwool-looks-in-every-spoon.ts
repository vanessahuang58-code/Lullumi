import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Fluffalina. Cool as a pool!',
  'Vincenzo. So fluffy!',
  '“You’re scruffy!” Oh.',
  'Crash! Apples! Cool as a pool.',
  'PARP! Flat fluff!',
  'Little goat crying.',
  'The mirror, {name}!',
  'Flash! Mama! Hooray!',
  '“I’m the handsomest!”',
  'Big Papa hug.',
  'BOING! Ha ha!',
  'Flash! Hello, Bibby!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Fluffalina, a little llama. When things go wrong, she doesn’t get mad. She sings, “Cool as a pool, soft as wool!”',
  'Vincenzo is her big brother. His hair is so fluffy! He looks at himself in anything that shines.',
  'They’re at the market with {name}. Vincenzo looks in a mirror. “I look good!” he says. “You’re messy.” That’s mean. Fluffalina just sings.',
  'He looks at himself in a shiny teapot. Crash! He knocks over the apples! Fluffalina and {name} pick them up. “Cool as a pool!”',
  'He looks at himself in a trumpet. PARP! Now his hair is all flat! Fluffalina fluffs it up for him.',
  'A little goat named Bibby is crying. She can’t find her mama. “Not now,” says Vincenzo. But Fluffalina sits with her.',
  '{name} has an idea. Vincenzo’s little mirror can flash in the sun! “Then her mama will see it!”',
  'Flash! Flash! Bibby’s mama sees the light, up on the mountain. She runs down.',
  'Then they go home. “Papa, I look the best of all the llamas!” says Vincenzo. “And I’m the messy one,” says Fluffalina.',
  'Papa hugs them both. “It’s nice to look good,” he says. “But it’s even better to be kind, like Fluffalina.”',
  '“You were the best today,” Vincenzo tells her. He lets her use his comb. BOING! Now her hair sticks up. They laugh!',
  'Now Vincenzo uses his mirror to help others. Flash! Hello, Bibby! And they all sing, “Cool as a pool, soft as wool!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Fluffalina Plushwool, the coolest little llama in Highpuff. When things go wrong, she sings, “Cool as a pool, soft as wool.”',
  'Her big brother Vincenzo has the fluffiest topknot in the mountains. He admires himself in every shiny thing.',
  'At the market mirror, Vincenzo says, “I’m so handsome. You’re so scruffy.” Fluffalina’s ears wobble. “Cool as a pool…”',
  'Vincenzo admires himself in a teapot. Crash! Apples everywhere! Fluffalina and {name} pick them up. “Cool as a pool, soft as wool.”',
  'Vincenzo admires himself in a trumpet. PARP! His topknot goes flat as a pancake. Fluffalina calmly fluffs it. “Cool as a pool.”',
  'A tiny goat called Bibby is lost and crying. “Not now,” says Vincenzo. “My fluff is busy.” Fluffalina sits down with Bibby.',
  'Where is Bibby’s mama? {name} spots a twinkle in Vincenzo’s pocket. “Your mirror! Flash a sunbeam up the mountain!”',
  '“It’s for looking at ME,” says Vincenzo. But he lends it. Flash! Flash! Mama Bleatrice sees it and comes bounding down.',
  'At home, Vincenzo says, “Papa, I’m the handsomest llama in Highpuff!” “And I’m the scruffy one,” says Fluffalina quietly.',
  'Papa hugs them both. “Vincenzo, make your heart as lovely as your fluff. Fluffalina, your kindness shines brighter than any fluff.”',
  '“You were the coolest one today,” Vincenzo tells Fluffalina. He lends her his comb. Her wool goes BOING! They both laugh.',
  'Now Vincenzo uses shiny things to help. Flash! Hello, Bibby! And {name} sings along, “Cool as a pool, soft as wool!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Fluffalina Plushwool, the coolest little llama in Highpuff Village. Her wool is short and shaggy. When things go wrong, she just sings, “Cool as a pool, soft as wool.”',
  'Her big brother, Vincenzo, has the fluffiest topknot in the mountains. He combs it a hundred times a day and admires himself in every shiny thing: spoons, windows, kettles.',
  'At the Moon Market there’s a big mirror. “Look! I’m so handsome,” says Vincenzo. “And you’re so scruffy.” Fluffalina’s ears wobble. Then she sings, “Cool as a pool…”',
  'Mishap one: Vincenzo admires himself in a teapot and bumps the apple cart. Crash! Apples everywhere! Fluffalina and {name} calmly pick them up. “Cool as a pool, soft as wool.”',
  'Mishap two: Vincenzo admires himself in the band’s trumpet. PARP! His topknot goes flat as a pancake. “My fluff!” Fluffalina calmly fluffs it back up. “Cool as a pool.”',
  'Mishap three: a tiny goat called Bibby is lost and crying. “Not now,” says Vincenzo. “My fluff is busy.” But Fluffalina sits right down beside Bibby, calm as anything.',
  'Where is Bibby’s mama? The mountain is huge. Then {name} spots a twinkle in Vincenzo’s pocket. “Your little mirror!” says {name}. “Flash a sunbeam up the mountain!”',
  '“But it’s for looking at ME,” says Vincenzo. “Cool as a pool. Just lend it,” says Fluffalina. Flash! Flash! Mama Bleatrice sees the twinkle and comes bounding down. Hooray!',
  'That evening, Vincenzo looks in the hall mirror. “Papa, I’m the handsomest llama in Highpuff!” Fluffalina looks too. “And I’m the scruffy one,” she says quietly.',
  'Papa Plushwool hugs them both. “Vincenzo, make your heart as lovely as your fluff. Fluffalina, your kindness shines brighter than any fluff. And your wool is perfect for hugs.”',
  '“Fluffalina, you were the coolest one today,” says Vincenzo. He lends her his comb. She combs her wool up tall. BOING! It springs right back out. They both laugh.',
  'Now Vincenzo uses shiny things to help. Flash! Hello, Bibby, up the mountain! And Fluffalina, Vincenzo and {name} all sing, “Cool as a pool, soft as wool!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Fluffalina Plushwool, the coolest little llama in Highpuff Village, way up in the mountains under two suns. Her wool is short and shaggy. When things go wrong, she just sings, “Cool as a pool, soft as wool.”',
  'This is her big brother, Vincenzo. He has the fluffiest topknot in the mountains, and he combs it a hundred times a day. He admires himself in every shiny thing he passes: spoons, windows, puddles, kettles.',
  'At the Moon Market there is a big old mirror. “Look at me! I’m so handsome,” says Vincenzo. “And you’re so scruffy.” Fluffalina’s ears wobble a little. Then she sings, “Cool as a pool, soft as wool.”',
  'Mishap number one: Vincenzo stops to admire himself in a shiny teapot and bumps the apple cart. Crash! Apples roll everywhere. Fluffalina and {name} calmly pick them all up. “Cool as a pool, soft as wool.”',
  'Mishap number two: Vincenzo admires himself in the shiny trumpet of the market band. PARP! His topknot goes as flat as a pancake. “My fluff!” he wails. Fluffalina calmly fluffs it back up. “Cool as a pool, soft as wool.”',
  'Mishap number three: a tiny goat called Bibby is lost and crying by the cheese stall. “Not now,” says Vincenzo. “My fluff is very busy.” But Fluffalina sits right down beside Bibby, as calm as anything.',
  'Where is Bibby’s mama? The mountain is huge. Then {name} spots a twinkle poking out of Vincenzo’s pocket. “Your little mirror!” says {name}. “Flash a sunbeam up the mountain!”',
  '“But it’s for looking at ME,” says Vincenzo. Fluffalina smiles. “Cool as a pool. Just lend it.” So he does. Flash! Flash! High on the slope, Mama Bleatrice sees the twinkle and comes bounding down. Hooray!',
  'That evening, Vincenzo looks in the big hall mirror. “Papa, I’m the handsomest llama in Highpuff!” Fluffalina looks too. “And I’m the scruffy one,” she says quietly. Her ears droop.',
  'Papa Plushwool, big and grey in his pompom poncho, hugs them both. “Vincenzo, make your heart as lovely as your fluff. Fluffalina, your kindness shines brighter than any fluff. And your wool is perfect for hugs.”',
  'Vincenzo thinks for a long time. “Fluffalina, you were the coolest one today,” he says. He lends her his comb. She combs her wool up tall, and it goes BOING, right back out. They both laugh.',
  'Now when Vincenzo sees something shiny, he doesn’t just admire himself. He uses it to help. Flash! Hello, Bibby, up the mountain! And Fluffalina, Vincenzo and {name} all sing, “Cool as a pool, soft as wool!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Fluffalina Plushwool, the coolest little llama in Highpuff Village, way up in the mountains under two warm suns. Her wool is short and shaggy, and it sticks out sideways. When anything goes wrong, she just sings, “Cool as a pool, soft as wool.”',
  'This is her big brother, Vincenzo. He has the fluffiest, tallest topknot in all the mountains, and he combs it a hundred times a day. He admires himself in every shiny thing he passes: spoons, windows, puddles, kettles, even doorknobs.',
  'At the Moon Market there is a big old mirror with a golden frame. “Look at me! I’m so handsome,” says Vincenzo. “And you’re so scruffy.” Fluffalina’s ears wobble a little. Then she sings, “Cool as a pool, soft as wool.”',
  'Mishap number one: Vincenzo stops to admire himself in a shiny teapot and bumps right into the apple cart. Crash! Apples roll everywhere. Fluffalina and {name} calmly pick them all up, one by one. “Cool as a pool, soft as wool.”',
  'Mishap number two: Vincenzo admires himself in the shiny trumpet of the market band. PARP! His topknot goes as flat as a pancake. “My fluff!” he wails. Fluffalina calmly fluffs it back up with her nose. “Cool as a pool, soft as wool.”',
  'Mishap number three: a tiny goat called Bibby is lost and crying by the cheese stall. “Not now,” says Vincenzo, fixing his topknot. “My fluff is very busy.” But Fluffalina sits right down beside Bibby, as calm as anything.',
  'But where is Bibby’s mama? The mountain is enormous, and goats could be anywhere. Then {name} spots a twinkle poking out of Vincenzo’s pocket. “Your little mirror!” says {name}. “Flash a sunbeam up the mountain!”',
  '“But it’s for looking at ME,” says Vincenzo. Fluffalina smiles. “Cool as a pool. Just lend it, please.” So he does. Flash! Flash! High on the slope, Mama Bleatrice sees the twinkle and comes bounding all the way down. Hooray!',
  'That evening, Vincenzo looks in the big hall mirror and fluffs his topknot. “Papa, I’m the handsomest llama in Highpuff!” Fluffalina looks too. “And I’m the scruffy one,” she says quietly. Her ears droop.',
  'Papa Plushwool, big and grey in his poncho with seven pompoms, hugs them both. “Vincenzo, make your heart as lovely as your fluff. Fluffalina, your kindness shines brighter than any fluff. And your wool is perfect for hugs.”',
  'Vincenzo thinks for a long, long time. “Fluffalina, you were the coolest one today,” he says. He lends her his special comb. She combs her wool up tall, and it goes BOING, right back out sideways. They both laugh and laugh.',
  'Now when Vincenzo sees something shiny, he doesn’t just admire himself. He uses it to help. Flash! Hello, Bibby, up on the mountain! And Fluffalina, Vincenzo and {name} all sing together, “Cool as a pool, soft as wool!”',
];

export default {
  id: 'vincenzo-plushwool-looks-in-every-spoon',
  title: 'Vincenzo Plushwool Looks in Every Spoon',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'cool-and-calm',
  touches: ['shout-along', 'feelings-strategy', 'oops-to-wow'],
  source: { tale: 'The Brother and the Sister', origin: "Aesop's Fables (Townsend no. 232)" },
  blurb:
    'Vincenzo the llama has the fluffiest topknot in the mountains and admires it in every spoon, teapot and trumpet. His little sister Fluffalina has scruffy wool and the calmest song in Highpuff. When a tiny goat gets lost, {name} finds a much better use for Vincenzo’s pocket mirror.',
  lesson: 'Being kind is what makes you truly lovely, inside and out.',
  artStyle:
    'Bright, playful cut-paper collage with painted tissue and patterned papers, crisp edges and soft drop shadows, on a sunny mountain-village background under two small suns. Palette: sky turquoise, sunflower yellow, raspberry pink, leaf green and warm cream wool. Highpuff Village is a cluster of round adobe houses on a green slope, with a Moon Market of striped stalls (an apple cart, a cheese stall, a three-piece band) and a big mirror in a curly golden frame. Fluffalina Plushwool is a small cream llama with short, shaggy wool that sticks out sideways like a dandelion clock, half-closed relaxed eyes, a little woven pink-and-orange saddle blanket and a daisy behind one ear; little musical notes float around her whenever she sings. Vincenzo Plushwool is a taller cream llama with a huge, swirly, perfectly combed topknot, long eyelashes, a gold neck ribbon, a tortoiseshell comb tucked in it and a small round pocket mirror in a satchel; he is always glancing sideways at shiny things, which show his tiny reflection. Papa Plushwool is a big grey llama in a striped poncho with seven bobbly pompoms. Bibby is a tiny white goat kid with a brass bell; Mama Bleatrice is a sturdy brown goat. The child wears a woolly hat with ear flaps and carries a market basket.',
  scenes: [
    'Fluffalina in Highpuff Village under two suns, shaggy wool sticking out, a daisy behind her ear, notes floating as she sings; the child waving hello.',
    'Vincenzo combing his huge swirly topknot, winking at his reflection in a spoon, a window, a kettle and a puddle.',
    'The Moon Market mirror in a curly gold frame: Vincenzo posing grandly, Fluffalina beside him with wobbly ears, the child watching.',
    'Vincenzo gazing into a shiny teapot while the apple cart tips over; apples everywhere; Fluffalina and the child calmly picking them up.',
    'The market trumpeter blowing PARP right at Vincenzo; his topknot blown flat as a pancake; Fluffalina fluffing it with her nose.',
    'Tiny Bibby crying by the cheese stall; Vincenzo fixing his fluff; Fluffalina sitting calmly beside the little goat.',
    'The child pointing at a twinkle poking out of Vincenzo’s satchel; the huge mountain behind, with tiny goats far up the slope.',
    'Vincenzo holding up his pocket mirror; a bright sunbeam flashing up the slope; Mama Bleatrice bounding down to hug Bibby.',
    'Evening in the Plushwool home: Vincenzo posing at the big hall mirror, Fluffalina behind him with drooping ears.',
    'Papa Plushwool in his seven-pompom poncho wrapping both llamas in a huge hug.',
    'Fluffalina combing her wool tall, and it boinging straight back out sideways; both llamas laughing, the comb flying.',
    'Next morning: Vincenzo flashing a friendly sunbeam up the mountain; tiny Bibby waving back; Fluffalina, Vincenzo and the child singing together.',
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
      ask: 'Fluffalina’s ears are wobbling. What should {name} say to her: “I like your wool,” or “Let’s explore the market”?',
      options: [
        {
          icon: '🦙',
          label: 'I like your wool',
          line: '“I like your wool,” {name} tells Fluffalina. She smiles a small smile.',
        },
        {
          icon: '🧺',
          label: 'Let’s explore',
          line: '“Let’s explore the market,” says {name}. Fluffalina nods.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'Little Bibby is crying. How should {name} cheer her up: sing Fluffalina’s song, or pull a funny face?',
      options: [
        {
          icon: '🎶',
          label: 'Sing the song',
          line: '{name} sings, “Cool as a pool, soft as wool,” and Bibby sniffs a smile.',
        },
        {
          icon: '😜',
          label: 'Pull a funny face',
          line: '{name} pulls a funny face, and Bibby sniffs a smile.',
        },
      ],
    },
  ],
} satisfies StarterStory;
