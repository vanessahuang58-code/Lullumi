import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Moon on the sea.',
  'Splash! Flip!',
  'Hmmm… Old Hum.',
  '“Ours!” “OURS!”',
  'Just a sprat! That’s all!',
  'Hello, {name}!',
  'Plink! Old Hum sinks.',
  'Too big! Wobble.',
  'Just a sprat! That’s all!',
  'Gold? “No.”',
  'Silver? “No.” Old Hum!',
  '“Take all three!”',
  'The best sprat of all!',
  '“Share!”',
  'Splash… hmmm… yawn.',
  'Goodnight, sprat.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'The moon makes a bright spot in the deep, dark sea. It’s just as pretty as can be.',
  'The dolphins jump in it. “This spot is for PLAY!” Twirly’s a dolphin. He flips there all day.',
  'The whale says, “No, it’s for lullabies!” She sings in her old shell. That’s when she’s sleepy.',
  '“It’s ours!” “No, it’s OURS!” They’re all so loud! Nobody can sleep in this noisy crowd.',
  'Tiddly’s a sprat, a fish that’s small. “Please stop!” They all laugh. “Just a sprat! That’s all!”',
  '{name} floats by in a moon-bubble, so bright. “I heard you, Tiddly! And I think you’re right.”',
  'Twirly flips too much. Bump! Oh, no! Down a deep crack the whale’s shell will go!',
  'The whale can’t fit in. She’s much too big! The dolphins can’t fit. They can’t even dig!',
  '“I’m small!” Tiddly says. “I’ll fit, so I’ll go!” {name} holds a light, to make it glow.',
  'A fish down there has a gold shell. “Is this one yours?” “No. I can tell.”',
  '“Is it this silver one?” “No, it’s not that.” “Is it this old one?” “Yes, it is!” says the sprat.',
  '“You didn’t say gold! You told me what’s true! Take all three shells, a present for you!”',
  'Up swims Tiddly. The whale’s shell is here! “You’re the best!” they all shout and cheer.',
  '“Now listen,” says Tiddly. They all listen too! “First dolphins can play. Then whales can sing to you.”',
  'The dolphins play first. Then the whales sing low. {name} yawns. It’s so nice and slow.',
  'Goodnight, little Tiddly. You’re small, and that’s all. But you are the very best sprat of them all!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The moon makes a pool on the deep, dark sea, and two big families quarrel there, one, two, three.',
  'Here come the dolphins, with Twirly in front. He flips while he talks. “This pool is for PLAY!”',
  'Here comes Great-Aunt Barnacula, humming in her chipped old shell, Old Hum. “It’s for LULLABIES!”',
  '“It’s ours!” “No, it’s OURS!” The waves slosh about. Nobody can sleep, not a crab, not a trout.',
  'Up swims a sprat with a tiny shell horn. “Please stop!” They laugh. “Just a sprat! That’s all!”',
  '{name} floats by in a moon-bubble boat. “I heard you, Tiddly. And I think you are right.”',
  'Twirly flips one flip too many. Bump! Old Hum falls from the whale’s fin, down into a crack.',
  'The whale’s nose is too wide. The dolphins don’t fit. Barnacula’s chin wobbles. “I can’t sleep without it.”',
  '“I’m small. I’ll go!” peeps Tiddly. “Just a sprat! That’s all!” they say. {name} shines the bubble lamp.',
  'Down in the dark glows Mother Lanternjaw. She holds up a gold shell. “Is this it?” “No. Old Hum is chipped.”',
  'A silver shell? “No.” Then a plain, chipped, worn one. “Yes! That’s Old Hum!”',
  '“You could have said gold,” smiles Lanternjaw. “But you told the truth. Take all three!”',
  'Up swims Tiddly with three shells. “Just a sprat? That’s all?” Twirly shakes his head. “The best of all!”',
  '“Now listen,” peeps Tiddly, and this time they do. “Dolphins play first. Whales sing after. There’s room for you two.”',
  'The dolphins splash softly. The whales hum low. Everyone yawns, {name} too, nice and slow.',
  'Goodnight, dolphins. Goodnight, whales. Goodnight, Tiddly. Just a sprat… the best sprat of all.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'The moon makes a pool on the deep, dark sea, where the starfish twinkle as bright as can be. But two big families argue there all through the night.',
  'Here come the dolphins, the Splashby crew, with Captain Twirly, who flips right through every word that he squeaks: “This pool is for PLAY!”',
  'Here comes Great-Aunt Barnacula, huge and slow, humming in Old Hum, her shell, down low. “This pool is for LULLABIES!” grumbles the whale.',
  '“It’s ours!” “No, it’s OURS!” The waves slosh and roar. The crabs cover their ears. The clams slam their door. Nobody sleeps on the whole of the sea.',
  'Up swims a sprat with a whelk-shell horn, the tiniest fish that was ever born. “Please stop!” peeps Tiddly. They laugh and they call, “JUST A SPRAT! THAT’S ALL!”',
  'Nearby, in a moon-bubble, bobbing afloat, sits {name}, who hears every peep of that note. “I heard you,” says {name}. “And I think you are right.”',
  'The quarrel gets wilder, and then, with a spin, Twirly flips backwards and bumps the whale’s fin. Down falls Old Hum, to the deep, dark Crack. Plink! In.',
  'The whale’s nose is too wide. The dolphins don’t fit. Barnacula’s chin wobbles. “Oh no, I can’t sleep without Old Hum. Not one little bit.”',
  '“I’m small. I’ll go!” peeps Tiddly. They laugh, not so loud: “Just a sprat! That’s all!” But {name} shines the lamp, and down swims Tiddly, brave and proud.',
  'Deep in the Crack glows Mother Lanternjaw, kind and old. She holds up a beautiful conch made of gold. “Is this it?” “No,” says Tiddly. “Old Hum is chipped.”',
  'Next comes a silver one, shiny and new. “No,” says Tiddly, the way honest fish do. Then a plain one, all chipped and worn. “That’s it! That’s Old Hum!”',
  'Lanternjaw beams, and her lantern glows bright. “You could have said gold, but you told me what’s right. Take all three, little sprat, and a seaweed sweet!”',
  'Up swims Tiddly. Old Hum for the whale, gold for the dolphins, silver to share. “Just a sprat? That’s all?” “No!” cries Twirly. “The best one there!”',
  '“Now listen,” peeps Tiddly, and this time they do. “The Moonpool is big enough, really, for two. Dolphins play first. Then whales sing, soft as a sigh.”',
  'So the dolphins splash gently, a flip and a twirl. The whales start to hum, and the slow waters curl. {name} yawns too, without making a sound.',
  'Goodnight, dolphins, asleep in a curl. Goodnight, whales, and the moon like a pearl. Goodnight, {name}. Goodnight, little sprat… the best sprat of all.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Where the moon makes a pool on the deep, dark sea, and the starfish twinkle as bright as can be, two big families splash in the silvery light, and they argue and argue, all night, every night.',
  'Here come the dolphins, the Splashby crew, with Captain Twirly, who flips right through the middle of every word he speaks. “This pool is for PLAY!” he whistles and squeaks.',
  'And here come the whales, so huge and so slow, with Great-Aunt Barnacula humming down low into Old Hum, her chipped little shell. “This pool is for LULLABIES!” Her barnacles shake as well.',
  '“It’s ours!” “No, it’s OURS!” The waves slosh and roar. The crabs cover their ears. The clams slam their door. Nobody sleeps on the whole of the sea.',
  'Then up swims a sprat with a whelk-shell horn, the tiniest fish that was ever born. “Please stop!” peeps Tiddly. They laugh and they call, “JUST A SPRAT! THAT’S ALL!”',
  'Nearby, in a moon-bubble, bobbing afloat, sits {name}, who hears every peep of that note. “I heard you,” says {name}, “and I think you are right.”',
  'The quarrel grows splashier, wilder and worse, till Twirly flips backwards, then flips in reverse, and his tail knocks Old Hum from the great whale’s fin. Down to the Crack it goes. Plink. In.',
  'The whale tries to reach it. Her nose is too wide. The dolphins try next. They can’t fit inside. Barnacula’s barnacled chin starts to wobble. “Oh, no. I can’t sleep without my Old Hum, you know.”',
  '“I’m small,” peeps Tiddly. “I’ll fit. I’ll go!” They all laugh again, but a little more slow: “Just a sprat! That’s all!” Then {name} lifts the light. “I’ll come too, and we’ll shine the way bright.”',
  'Down, down through the Crack, where the sleepy weeds sway, lives old Mother Lanternjaw, glowing like day. She holds up a conch made of shimmering gold. “Is this it, little sprat?” “No. Old Hum is chipped and old.”',
  'Next she holds up a silver one, shiny and new. Tiddly looks hard, the way honest fish do. “No, that isn’t it either.” Then out comes one, worn and so chipped. “That’s it! That’s Old Hum!” Tiddly flipped.',
  'Old Lanternjaw beams, and her lantern glows bright. “You could have said gold, but you told me what’s right. An honest small fish is the best kind to meet. Take all three, little sprat, and a seaweed sweet.”',
  'Up, up swims Tiddly with three shells in tow: Old Hum for the whale, who hums soft and low, the gold for the dolphins, the silver to share. “Just a sprat? That’s all?” “No!” cries Twirly. “The best one there!”',
  '“Now listen,” peeps Tiddly, and this time they do. “The Moonpool is big enough, really, for two. First, dolphins, you play while the moon’s climbing high. Then whales sing the lullaby, soft as a sigh.”',
  'So the dolphins splash gently, a flip and a twirl. Then the whales start to hum, and the slow waters curl. Old Hum hums the sea to a hush, deep and round, and {name} yawns too, without making a sound.',
  'Goodnight to the dolphins, asleep in a curl. Goodnight to the whales, and the moon like a pearl. Goodnight, {name}. Goodnight to the sprat who was small: just a sprat… that’s all… the best sprat of all.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Where the moon makes a pool on the deep, dark sea, and the starfish twinkle as bright as can be, two big families splash in the silvery light, and they argue and argue, all night, every night. Shall we see who they are?',
  'Here come the dolphins, the Splashby crew, with Captain Twirly, who flips right through the middle of every word he speaks. “This pool is for PLAY, for splashing!” he whistles and squeaks, and does a double flip to prove it.',
  'And here come the whales, so huge and so slow, with Great-Aunt Barnacula humming down low into Old Hum, the chipped little shell she loves well. “This pool is for LULLABIES!” Her barnacled chin wobbles as well.',
  '“It’s ours!” “No, it’s OURS!” The waves slosh and roar. The crabs cover their ears. The clams slam their door. Nobody sleeps on the whole of the sea, not the shrimp, not the seals, not the sleepy old manatee.',
  'Then up swims a sprat with a whelk-shell horn, the tiniest fish that was ever born. “Please stop!” peeps Tiddly Glimmerfin. They turn round to stare, and they laugh till they hiccup and bubble the air: “JUST A SPRAT! THAT’S ALL!”',
  'Nearby, in a moon-bubble, bobbing afloat, sits {name}, who hears every peep of that note. “I heard you,” says {name}, “and I think you are right.” “Thank you,” sighs Tiddly. “But they’ll quarrel all night. They never listen to anyone small.”',
  'The quarrel grows splashier, wilder and worse, till Twirly flips backwards, then flips in reverse, and his tail knocks Old Hum from the great whale’s fin. Down, down to the Crack it goes tumbling. Plink. In.',
  'The whale tries to reach it. Her nose is too wide. The dolphins try next. They can’t squeeze inside. Barnacula’s barnacled chin starts to wobble and quake. “I can’t sleep without my Old Hum, for goodness’ sake.”',
  '“I’m small,” peeps Tiddly. “I’ll fit. I’ll go!” They all laugh again, but a little more slow: “Just a sprat! That’s all!” Then {name} lifts the moon-bubble light. “I’ll come too, Tiddly, and we’ll shine the way bright.”',
  'Down, down through the Crack, where the sleepy weeds sway, lives old Mother Lanternjaw, glowing like day, She is knitting a seaweed sock, slow and neat. She holds up a conch made of gold. “Is it this, my sweet?” “No,” says Tiddly. “Old Hum is chipped and old.”',
  'Next she holds up a silver one, shiny and new. Tiddly looks hard, the way honest fish do. “No, that isn’t it either.” Then out comes a plain shell, all chipped and worn. “That’s it! That’s Old Hum! She’s had it since the day she was born!”',
  'Old Lanternjaw beams, and her lantern glows bright. “You could have said gold, but you told me what’s right. An honest small fish is the very best kind to meet. Take all three, little sprat, and a seaweed treat.”',
  'Up, up swims Tiddly with three shells in tow: Old Hum for the whale, who hums soft and low, the gold for the dolphins, the silver to share. “Just a sprat? That’s all?” Twirly stops mid-flip. “No! The best one there!”',
  '“Now listen,” peeps Tiddly, and this time they do. “The Moonpool is big enough, really, for two. First, dolphins, you play while the moon’s climbing high. Then whales sing the lullaby, soft as a sigh.” Nobody laughs this time.',
  'So the dolphins splash gently, a flip and a twirl. Then the whales start to hum, and the slow waters curl. Old Hum hums the sea to a hush, deep and round, and the seals and the shrimp and {name} yawn without making a sound.',
  'Goodnight to the dolphins, asleep in a curl. Goodnight to the whales, and the moon like a pearl. Goodnight, {name}, and goodnight to the sprat who is small, tucked in a barnacle bed: just a sprat… that’s all… the best sprat of all.',
];

export default {
  id: 'tiddly-glimmerfin-is-just-a-sprat',
  title: 'Tiddly Glimmerfin Is Just a Sprat (That’s All)',
  mood: 'bedtime',
  genre: 'fablesTogether',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'small-outsmarts-big', 'grumpy-heart'],
  source: {
    tale: 'The Dolphins, the Whales, and the Sprat',
    origin: "Aesop's Fables (Townsend no. 81)",
  },
  blurb:
    'The dolphins want the Moonpool for splashing, the whales want it for lullabies, and nobody listens to the tiny sprat with the whelk-shell horn. Then the grumpy old whale’s favourite humming shell sinks into a crack only a sprat can fit through, and {name} lights the way down to a glowing anglerfish with a golden test.',
  lesson:
    'Even the smallest voice is worth hearing, and telling the truth makes everyone trust you.',
  artStyle:
    'Hand-printed monotype and soft pastel on deep navy paper, like a moonlit sea seen through glass: inky blues and teals, glowing pearl-white moonlight, sea-glass green, coral pink and little flecks of gold, getting darker and stiller toward the end. A round silver Moonpool of light lies on the sea’s surface under a huge pearly moon; below it, kelp forests, starfish and a narrow black Crack in the seabed glowing faintly at the bottom. Tiddly Glimmerfin is a tiny silver sprat with a blue back, big round eyes, a pink blush on her cheeks and a curly whelk-shell horn tied to her side with a strand of seaweed; she is always drawn tiny, so the reader must find her. Captain Twirly Splashby is a sleek grey dolphin with a speckled belly and a permanent grin, drawn mid-flip with curly motion lines, leading a pod of bouncy dolphins. Great-Aunt Barnacula Rumbleton is an enormous blue-grey humpback whale with long knobbly flippers, sleepy heavy eyes and a little beard of white barnacles on her chin; she holds Old Hum, a small, plain, cream conch with a big chip out of its lip. Mother Lanternjaw is a round, wrinkly, kindly anglerfish with a warm yellow lantern dangling over her head, knitting with seaweed. The child rides in the moon-bubble, a round glass bubble-boat with a brass rim, a little lamp and a tiny bell. The golden conch gleams, the silver one shines cool blue. Nothing creepy in the deep: it is cosy and glowing.',
  scenes: [
    'A big pearly moon over a dark sea, its reflection making a round silver Moonpool; dolphins leaping on one side, whale backs rising on the other, starfish twinkling below.',
    'Captain Twirly mid-flip with curly motion lines, the Splashby pod splashing behind him.',
    'Great-Aunt Barnacula, huge and slow, humming into the chipped conch Old Hum, her barnacle beard wobbling.',
    'Dolphins and whales nose to nose, waves sloshing; crabs covering their ears, clams snapping shut, a grumpy old manatee wide awake with one eye open.',
    'Tiny Tiddly with her whelk-shell horn in the middle of the page; dolphins and whales laughing so hard bubbles burst from their blowholes.',
    'The child in the glass moon-bubble boat bobbing nearby, leaning down to listen to Tiddly, the little lamp glowing.',
    'Twirly flipping backwards; his tail knocking Old Hum from Barnacula’s flipper; the conch spinning down toward a narrow black crack.',
    'Barnacula pressing her huge nose to the crack, a dolphin stuck halfway, Barnacula’s barnacle chin wobbling sadly.',
    'Tiddly bravely swimming toward the crack; the child’s moon-bubble lamp shining a beam down into it; the big animals laughing, more quietly now.',
    'Deep in the Crack: a cosy glowing cave where Mother Lanternjaw knits with seaweed, holding up a gleaming golden conch; Tiddly shaking her head.',
    'Lanternjaw holding up a cool silver conch, then the plain chipped Old Hum; Tiddly flipping with joy.',
    'Lanternjaw beaming, handing Tiddly all three shells and a seaweed sweet, her lantern glowing warm gold.',
    'Tiddly rising from the crack with three shells; the dolphins and whales amazed; Twirly frozen in mid-flip.',
    'Tiddly in the middle of the Moonpool speaking through her whelk horn, the big animals all leaning in to listen.',
    'Dolphins splashing gently in curls of silver; whales humming in slow blue waves; the child yawning in the moon-bubble.',
    'Deep blue stillness: dolphins asleep in a curl, whales floating, the moon like a pearl, and tiny Tiddly asleep in Barnacula’s barnacle beard, the child’s lamp low.',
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
      ask: 'How should {name} help Tiddly be heard: shine the moon-bubble lamp on her, or ring its little bell?',
      options: [
        {
          icon: '🔦',
          label: 'Shine the lamp',
          line: '{name} shines the moon-bubble lamp on Tiddly.',
        },
        {
          icon: '🔔',
          label: 'Ring the bell',
          line: '{name} rings the moon-bubble’s little bell.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'How should {name} and everyone say thank you to Tiddly: with a dolphin flip, or a great big whale bow?',
      options: [
        {
          icon: '🐬',
          label: 'A dolphin flip',
          line: 'Everyone does a flip for Tiddly, even the whales, very slowly.',
        },
        {
          icon: '🐋',
          label: 'A big whale bow',
          line: 'Everyone bows to Tiddly, even the dolphins, very low.',
        },
      ],
    },
  ],
} satisfies StarterStory;
