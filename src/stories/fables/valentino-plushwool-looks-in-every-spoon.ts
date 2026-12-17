import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Pepita. Cool as a pool!',
  'Valentino. So fluffy!',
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
  'Pepita the llama sings, “Cool as a pool, soft as wool!”',
  'Her big brother Valentino has the fluffiest topknot. He loves shiny things.',
  'At the market mirror, Valentino says, “I’m handsome. You’re scruffy!” Pepita sings softly.',
  'Valentino admires himself in a teapot. Crash! Apples everywhere! “Cool as a pool.”',
  'He admires himself in a trumpet. PARP! His topknot goes flat! Pepita fluffs it.',
  'A little goat called Bibby is lost and crying. “Not now,” says Valentino.',
  '{name} has an idea. “Flash your little mirror up the mountain!”',
  'Flash! Flash! Mama goat sees it and comes running. Hooray!',
  'At home, Valentino says, “Papa, I’m the handsomest!” Pepita’s ears droop.',
  'Papa hugs them both. “A kind heart makes you truly lovely.”',
  '“You were the coolest today,” Valentino tells Pepita. Her wool goes BOING!',
  'Now Valentino uses shiny things to help. Flash! Hello, Bibby! “Cool as a pool!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Pepita Plushwool, the coolest little llama in Highpuff. When things go wrong, she sings, “Cool as a pool, soft as wool.”',
  'Her big brother Valentino has the fluffiest topknot in the mountains. He admires himself in every shiny thing.',
  'At the market mirror, Valentino says, “I’m so handsome. You’re so scruffy.” Pepita’s ears wobble. “Cool as a pool…”',
  'Valentino admires himself in a teapot. Crash! Apples everywhere! Pepita and {name} pick them up. “Cool as a pool, soft as wool.”',
  'Valentino admires himself in a trumpet. PARP! His topknot goes flat as a pancake. Pepita calmly fluffs it. “Cool as a pool.”',
  'A tiny goat called Bibby is lost and crying. “Not now,” says Valentino. “My fluff is busy.” Pepita sits down with Bibby.',
  'Where is Bibby’s mama? {name} spots a twinkle in Valentino’s pocket. “Your mirror! Flash a sunbeam up the mountain!”',
  '“It’s for looking at ME,” says Valentino. But he lends it. Flash! Flash! Mama Bleatrice sees it and comes bounding down.',
  'At home, Valentino says, “Papa, I’m the handsomest llama in Highpuff!” “And I’m the scruffy one,” says Pepita quietly.',
  'Papa hugs them both. “Valentino, make your heart as lovely as your fluff. Pepita, your kindness shines brighter than any fluff.”',
  '“You were the coolest one today,” Valentino tells Pepita. He lends her his comb. Her wool goes BOING! They both laugh.',
  'Now Valentino uses shiny things to help. Flash! Hello, Bibby! And {name} sings along, “Cool as a pool, soft as wool!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Pepita Plushwool, the coolest little llama in Highpuff Village. Her wool is short and shaggy. When things go wrong, she just sings, “Cool as a pool, soft as wool.”',
  'Her big brother, Valentino, has the fluffiest topknot in the mountains. He combs it a hundred times a day and admires himself in every shiny thing: spoons, windows, kettles.',
  'At the Moon Market there’s a big mirror. “Look! I’m so handsome,” says Valentino. “And you’re so scruffy.” Pepita’s ears wobble. Then she sings, “Cool as a pool…”',
  'Mishap one: Valentino admires himself in a teapot and bumps the apple cart. Crash! Apples everywhere! Pepita and {name} calmly pick them up. “Cool as a pool, soft as wool.”',
  'Mishap two: Valentino admires himself in the band’s trumpet. PARP! His topknot goes flat as a pancake. “My fluff!” Pepita calmly fluffs it back up. “Cool as a pool.”',
  'Mishap three: a tiny goat called Bibby is lost and crying. “Not now,” says Valentino. “My fluff is busy.” But Pepita sits right down beside Bibby, calm as anything.',
  'Where is Bibby’s mama? The mountain is huge. Then {name} spots a twinkle in Valentino’s pocket. “Your little mirror!” says {name}. “Flash a sunbeam up the mountain!”',
  '“But it’s for looking at ME,” says Valentino. “Cool as a pool. Just lend it,” says Pepita. Flash! Flash! Mama Bleatrice sees the twinkle and comes bounding down. Hooray!',
  'That evening, Valentino looks in the hall mirror. “Papa, I’m the handsomest llama in Highpuff!” Pepita looks too. “And I’m the scruffy one,” she says quietly.',
  'Papa Plushwool hugs them both. “Valentino, make your heart as lovely as your fluff. Pepita, your kindness shines brighter than any fluff. And your wool is perfect for hugs.”',
  '“Pepita, you were the coolest one today,” says Valentino. He lends her his comb. She combs her wool up tall. BOING! It springs right back out. They both laugh.',
  'Now Valentino uses shiny things to help. Flash! Hello, Bibby, up the mountain! And Pepita, Valentino and {name} all sing, “Cool as a pool, soft as wool!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Pepita Plushwool, the coolest little llama in Highpuff Village, way up in the mountains under two suns. Her wool is short and shaggy. When things go wrong, she just sings, “Cool as a pool, soft as wool.”',
  'This is her big brother, Valentino. He has the fluffiest topknot in the mountains, and he combs it a hundred times a day. He admires himself in every shiny thing he passes: spoons, windows, puddles, kettles.',
  'At the Moon Market there is a big old mirror. “Look at me! I’m so handsome,” says Valentino. “And you’re so scruffy.” Pepita’s ears wobble a little. Then she sings, “Cool as a pool, soft as wool.”',
  'Mishap number one: Valentino stops to admire himself in a shiny teapot and bumps the apple cart. Crash! Apples roll everywhere. Pepita and {name} calmly pick them all up. “Cool as a pool, soft as wool.”',
  'Mishap number two: Valentino admires himself in the shiny trumpet of the market band. PARP! His topknot goes as flat as a pancake. “My fluff!” he wails. Pepita calmly fluffs it back up. “Cool as a pool, soft as wool.”',
  'Mishap number three: a tiny goat called Bibby is lost and crying by the cheese stall. “Not now,” says Valentino. “My fluff is very busy.” But Pepita sits right down beside Bibby, as calm as anything.',
  'Where is Bibby’s mama? The mountain is huge. Then {name} spots a twinkle poking out of Valentino’s pocket. “Your little mirror!” says {name}. “Flash a sunbeam up the mountain!”',
  '“But it’s for looking at ME,” says Valentino. Pepita smiles. “Cool as a pool. Just lend it.” So he does. Flash! Flash! High on the slope, Mama Bleatrice sees the twinkle and comes bounding down. Hooray!',
  'That evening, Valentino looks in the big hall mirror. “Papa, I’m the handsomest llama in Highpuff!” Pepita looks too. “And I’m the scruffy one,” she says quietly. Her ears droop.',
  'Papa Plushwool, big and grey in his pompom poncho, hugs them both. “Valentino, make your heart as lovely as your fluff. Pepita, your kindness shines brighter than any fluff. And your wool is perfect for hugs.”',
  'Valentino thinks for a long time. “Pepita, you were the coolest one today,” he says. He lends her his comb. She combs her wool up tall, and it goes BOING, right back out. They both laugh.',
  'Now when Valentino sees something shiny, he doesn’t just admire himself. He uses it to help. Flash! Hello, Bibby, up the mountain! And Pepita, Valentino and {name} all sing, “Cool as a pool, soft as wool!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Pepita Plushwool, the coolest little llama in Highpuff Village, way up in the mountains under two warm suns. Her wool is short and shaggy, and it sticks out sideways. When anything goes wrong, she just sings, “Cool as a pool, soft as wool.”',
  'This is her big brother, Valentino. He has the fluffiest, tallest topknot in all the mountains, and he combs it a hundred times a day. He admires himself in every shiny thing he passes: spoons, windows, puddles, kettles, even doorknobs.',
  'At the Moon Market there is a big old mirror with a golden frame. “Look at me! I’m so handsome,” says Valentino. “And you’re so scruffy.” Pepita’s ears wobble a little. Then she sings, “Cool as a pool, soft as wool.”',
  'Mishap number one: Valentino stops to admire himself in a shiny teapot and bumps right into the apple cart. Crash! Apples roll everywhere. Pepita and {name} calmly pick them all up, one by one. “Cool as a pool, soft as wool.”',
  'Mishap number two: Valentino admires himself in the shiny trumpet of the market band. PARP! His topknot goes as flat as a pancake. “My fluff!” he wails. Pepita calmly fluffs it back up with her nose. “Cool as a pool, soft as wool.”',
  'Mishap number three: a tiny goat called Bibby is lost and crying by the cheese stall. “Not now,” says Valentino, fixing his topknot. “My fluff is very busy.” But Pepita sits right down beside Bibby, as calm as anything.',
  'But where is Bibby’s mama? The mountain is enormous, and goats could be anywhere. Then {name} spots a twinkle poking out of Valentino’s pocket. “Your little mirror!” says {name}. “Flash a sunbeam up the mountain!”',
  '“But it’s for looking at ME,” says Valentino. Pepita smiles. “Cool as a pool. Just lend it, please.” So he does. Flash! Flash! High on the slope, Mama Bleatrice sees the twinkle and comes bounding all the way down. Hooray!',
  'That evening, Valentino looks in the big hall mirror and fluffs his topknot. “Papa, I’m the handsomest llama in Highpuff!” Pepita looks too. “And I’m the scruffy one,” she says quietly. Her ears droop.',
  'Papa Plushwool, big and grey in his poncho with seven pompoms, hugs them both. “Valentino, make your heart as lovely as your fluff. Pepita, your kindness shines brighter than any fluff. And your wool is perfect for hugs.”',
  'Valentino thinks for a long, long time. “Pepita, you were the coolest one today,” he says. He lends her his special comb. She combs her wool up tall, and it goes BOING, right back out sideways. They both laugh and laugh.',
  'Now when Valentino sees something shiny, he doesn’t just admire himself. He uses it to help. Flash! Hello, Bibby, up on the mountain! And Pepita, Valentino and {name} all sing together, “Cool as a pool, soft as wool!”',
];

export default {
  id: 'valentino-plushwool-looks-in-every-spoon',
  title: 'Valentino Plushwool Looks in Every Spoon',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'cool-and-calm',
  touches: ['shout-along', 'feelings-strategy', 'oops-to-wow'],
  source: { tale: 'The Brother and the Sister', origin: "Aesop's Fables (Townsend no. 232)" },
  blurb:
    'Valentino the llama has the fluffiest topknot in the mountains and admires it in every spoon, teapot and trumpet. His little sister Pepita has scruffy wool and the calmest song in Highpuff. When a tiny goat gets lost, {name} finds a much better use for Valentino’s pocket mirror.',
  lesson: 'Being kind is what makes you truly lovely, inside and out.',
  artStyle:
    'Bright, playful cut-paper collage with painted tissue and patterned papers, crisp edges and soft drop shadows, on a sunny mountain-village background under two small suns. Palette: sky turquoise, sunflower yellow, raspberry pink, leaf green and warm cream wool. Highpuff Village is a cluster of round adobe houses on a green slope, with a Moon Market of striped stalls (an apple cart, a cheese stall, a three-piece band) and a big mirror in a curly golden frame. Pepita Plushwool is a small cream llama with short, shaggy wool that sticks out sideways like a dandelion clock, half-closed relaxed eyes, a little woven pink-and-orange saddle blanket and a daisy behind one ear; little musical notes float around her whenever she sings. Valentino Plushwool is a taller cream llama with a huge, swirly, perfectly combed topknot, long eyelashes, a gold neck ribbon, a tortoiseshell comb tucked in it and a small round pocket mirror in a satchel; he is always glancing sideways at shiny things, which show his tiny reflection. Papa Plushwool is a big grey llama in a striped poncho with seven bobbly pompoms. Bibby is a tiny white goat kid with a brass bell; Mama Bleatrice is a sturdy brown goat. The child wears a woolly hat with ear flaps and carries a market basket.',
  scenes: [
    'Pepita in Highpuff Village under two suns, shaggy wool sticking out, a daisy behind her ear, notes floating as she sings; the child waving hello.',
    'Valentino combing his huge swirly topknot, winking at his reflection in a spoon, a window, a kettle and a puddle.',
    'The Moon Market mirror in a curly gold frame: Valentino posing grandly, Pepita beside him with wobbly ears, the child watching.',
    'Valentino gazing into a shiny teapot while the apple cart tips over; apples everywhere; Pepita and the child calmly picking them up.',
    'The market trumpeter blowing PARP right at Valentino; his topknot blown flat as a pancake; Pepita fluffing it with her nose.',
    'Tiny Bibby crying by the cheese stall; Valentino fixing his fluff; Pepita sitting calmly beside the little goat.',
    'The child pointing at a twinkle poking out of Valentino’s satchel; the huge mountain behind, with tiny goats far up the slope.',
    'Valentino holding up his pocket mirror; a bright sunbeam flashing up the slope; Mama Bleatrice bounding down to hug Bibby.',
    'Evening in the Plushwool home: Valentino posing at the big hall mirror, Pepita behind him with drooping ears.',
    'Papa Plushwool in his seven-pompom poncho wrapping both llamas in a huge hug.',
    'Pepita combing her wool tall, and it boinging straight back out sideways; both llamas laughing, the comb flying.',
    'Next morning: Valentino flashing a friendly sunbeam up the mountain; tiny Bibby waving back; Pepita, Valentino and the child singing together.',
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
      ask: 'Pepita’s ears are wobbling. What should {name} say to her: “I like your wool,” or “Let’s explore the market”?',
      options: [
        {
          icon: '🦙',
          label: 'I like your wool',
          line: '“I like your wool,” {name} tells Pepita. She smiles a small smile.',
        },
        {
          icon: '🧺',
          label: 'Let’s explore',
          line: '“Let’s explore the market,” says {name}. Pepita nods.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'Little Bibby is crying. How should {name} cheer her up: sing Pepita’s song, or pull a funny face?',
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
