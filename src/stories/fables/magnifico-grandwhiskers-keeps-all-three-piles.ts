import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, {name}. MY book!',
  'After you!',
  'Partners! Shake!',
  'Ow! Don’t look!',
  'THWUMP! Figs!',
  'Mine, mine, mine!',
  'Fair? Nod, {name}!',
  'NO? NO? NO?',
  'Before you!',
  'Look! Wanda kicked!',
  'Who drew this?',
  'SQUELCH! Sticky!',
  'One for you, one for me!',
  'After you! No, YOU!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“Hello, {name}. I’m Magnifico. I’m a lion, and I’m the king of the desert. Look at my rosettes, my pretty ribbons! This book is all about ME!”',
  '“That’s Wanda. She’s a wild donkey. She’s so polite! She says ‘After you’ to everybody. She even says it to a cactus.”',
  '“Sweet figs grow on top of this big cactus. Wanda and I will get them together. We’re partners!” “After you,” says Wanda.',
  '“I’ll climb up and get them. Watch me! Ow! Ow! It’s so prickly! Don’t look, {name}. Look at the sky!”',
  'THWUMP! Wanda kicks the cactus very hard. All the figs fall down! “I did that!” says Magnifico. (He didn’t.)',
  'He makes three piles. “This one is mine, because I’m the king. This one is mine too. And so is this one, because… ROAR!”',
  '“That’s fair, {name}. Nod your head!” Wanda got no figs at all. She looks so sad. “After you,” she whispers.',
  '“What? Did you say NO to a king?” asks Magnifico. “Pardon? What? I can’t hear you!”',
  '“Don’t say ‘after you’ this time,” {name} tells Wanda. So Wanda takes a big breath. “No!” she says. “I kicked the cactus!”',
  '“It’s true!” she says. “Look back at the picture, {name}. The lion didn’t get the figs down. I did!”',
  '“Who drew these pictures?” says Magnifico. “If a lion drew them, you would see ME kick the cactus!”',
  'He’s so mad that he sits down hard. SQUELCH! He sat on the figs! Now he’s all sticky.',
  '{name} makes two new piles. “One for you, one for you.” Now they each have the same. “That IS fair,” says Magnifico.',
  '“After you,” says Magnifico. “No, after YOU!” says Wanda. And a little lizard runs off with a fig!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Ahem. Hello, {name}. I am Magnifico Grandwhiskers, King of the Two-Sun Desert. This is MY book. Admire my rosettes. I gave them all to myself. Naturally.”',
  '“That is Wanda Kickwhistle, a wild donkey with stripy legs. She says ‘After you’ to everybody. Even to cactuses.”',
  '“Today we are partners. The sweetest sunfigs grow on top of the Great Prickle Cactus. Shake, partner!” “After you,” says Wanda.',
  '“Watch me climb up and pick them myself, {name}. Ow! Ow! Prickles! Don’t look. Look at the lovely sky instead.”',
  'THWUMP! Wanda kicks the cactus with her strong back legs. Figs rain down. “As I was saying,” says Magnifico, “I did that.”',
  '“Three piles. One for me, because I’m king. One for me, because I’m your partner. And one for me, because… ROAR.”',
  '“That’s fair, isn’t it, {name}? Nod your head. Go on. Nod.” Wanda’s ears droop. “After you,” she whispers.',
  '“Did you just say NO to a king? Lions hear very well. What’s that? Pardon? I can’t hear you!”',
  '{name} whispers to Wanda, “Not ‘after you’ this time.” Wanda takes a big breath. “Before you, actually. I kicked the cactus.”',
  '“But I’m the biggest!” says Magnifico. “Then you can carry more,” says Wanda, “not keep more. Look at the pictures, {name}.”',
  '“Who drew these pictures? In MY painting at home, I kick the cactus. If a lion drew this book, it would look different!”',
  'Magnifico sits down in a huff. SQUELCH! Right on the figs. Now his rosettes are stuck in sticky fig jam.',
  '{name} and Wanda make two fair piles: one for you, one for me. “Hmm,” says Magnifico. “Real partners share fairly.”',
  '“After you,” says Magnifico, bowing. “No, after YOU,” says Wanda. And while they bow, a little lizard tiptoes off with a fig.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“Ahem. Hello, {name}. I am Magnifico Grandwhiskers, King of the Two-Sun Desert, and this is MY book. Please admire my rosettes. I gave them all to myself. Naturally.”',
  '“That is Wanda Kickwhistle, a wild donkey with stripy legs. She is very polite. She says ‘After you’ to everybody. Even to cactuses. She is saying it to a cactus right now.”',
  '“Today Wanda and I are partners. The sweetest sunfigs in the desert grow on top of the Great Prickle Cactus. Shake my paw, partner!” “After you,” says Wanda.',
  '“Now watch me climb up and pick the figs all by myself, {name}. Ow! Ow! Prickles in my nose! Don’t look. Look at the lovely sky instead. Isn’t it blue?”',
  'THWUMP! Wanda turns around and kicks the cactus with her strong back legs. Figs rain down everywhere. “As I was saying,” says Magnifico, brushing himself off, “I did that.”',
  '“Now, three piles. One for me, because I’m king. One for me, because I’m your partner. And one for me, because… ROAR.” It is a very polite roar, but it is still a roar.',
  '“That’s fair, isn’t it, {name}? Nod your head. Go on. Just a little nod.” Wanda’s long ears droop all the way down. “After you,” she whispers to the lion.',
  '“Did you just say NO to a king? To ME? Lions have excellent hearing, you know.” Magnifico sticks two rosettes over his ears. “What’s that? Pardon? I can’t hear you!”',
  '{name} whispers to Wanda, “Not ‘after you’ this time.” Wanda takes a big breath, all the way to her stripy knees. “Before you, actually,” she says. “I kicked the cactus.”',
  '“But I’m the BIGGEST!” says Magnifico. “Then you can carry more,” says Wanda, “not keep more.” Magnifico turns to you. “Tell her I did all the work. Show Wanda the pictures, {name}.”',
  'The pictures show Wanda kicking, and a lion with prickles on his nose. “Who drew these?! In MY painting at home, I’m the one kicking. If a lion drew this book, it would look VERY different!”',
  'Magnifico sits down in a big huff. SQUELCH! Right on top of the figs. Now his bottom is sticky, and every one of his rosettes is stuck in fig jam. Wanda tries hard not to laugh.',
  '{name} and Wanda make two fair piles: one for you, one for me. One fig is left, so they split it. Magnifico takes a bite. “Hmm. A fig shared fairly tastes sweeter. Real partners share.”',
  '“After you,” says Magnifico, bowing to Wanda. “No, after YOU,” says Wanda, bowing back. They bow and bow. And while they are bowing, a little lizard tiptoes off with a fig.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“Ahem. Hello, {name}. I am Magnifico Grandwhiskers, King of the Two-Sun Desert, and this is MY book. Please admire my rosettes: Best Mane, Best Roar, Best at Being Me. I gave them all to myself. Naturally.”',
  '“That is Wanda Kickwhistle, a wild donkey with stripy legs. She is very, very polite. She says ‘After you’ to everybody. Even to doors. Even to cactuses. She is saying it to a cactus right now.”',
  '“Today Wanda and I are partners. The sweetest sunfigs in the whole desert grow on top of the Great Prickle Cactus, where nobody can reach. Shake my paw, partner!” “After you,” says Wanda.',
  '“Now watch me climb up and pick the figs all by myself, {name}. Ow! Ow! OW! Prickles in my nose! Don’t look. Look at the lovely sky instead. Isn’t it blue? Two suns! Very interesting.”',
  'THWUMP! Wanda turns around and kicks the cactus with her strong back legs. Figs rain down everywhere, bonk, bonk, bonk. “As I was saying,” says Magnifico, brushing himself off, “I did that. With my mind.”',
  '“Now, three piles. One for me, because I’m king. One for me, because I’m your partner. And one for me, because… ROAR.” It is a very polite roar, but it is still a roar, and the cactus flinches.',
  '“That’s fair, isn’t it, {name}? Nod your head. Go on. Just a teeny little nod.” Wanda’s long ears droop all the way down to her nose. “After you,” she whispers to the lion, very quietly.',
  '“Did you just say NO to a king? To ME? Lions have excellent hearing, you know.” Magnifico sticks two of his rosettes over his ears. “What’s that? Pardon? I can’t hear you! I can’t hear anything at all!”',
  '{name} whispers to Wanda, “Not ‘after you’ this time.” Wanda takes a big breath, all the way down to her stripy knees. “Before you, actually,” she says to the lion. “I kicked the cactus. Not you.”',
  '“But I’m the BIGGEST!” says Magnifico. “Then you can carry more,” says Wanda, “not keep more.” Magnifico turns to you. “Tell her I did all the work. Turn back and show Wanda the pictures, {name}.”',
  'The pictures show Wanda kicking, and a lion with prickles on his nose. “Who drew these?! In MY painting at home, I’m the one kicking, and I’m juggling the figs. If a lion drew this book, it would look VERY different!”',
  'Magnifico sits down in a big huff. SQUELCH! Right on top of the figs. Now his bottom is sticky, and every single one of his rosettes is glued down with fig jam. Wanda tries very hard not to laugh.',
  '{name} and Wanda make two fair piles: one for you, one for me. One fig is left over, so they split it right down the middle. Magnifico takes a bite. “Hmm. A fig shared fairly tastes sweeter. Real partners share.”',
  '“After you,” says Magnifico, bowing to Wanda. “No, after YOU,” says Wanda, bowing back. They bow and bow and bow. And while they are bowing, a little lizard tiptoes off with a fig. “Don’t tell him,” whispers the lizard.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '“Ahem. Hello, {name}. I am Magnifico Grandwhiskers, King of the Two-Sun Desert, and this is MY book. Please admire my rosettes: Best Mane, Best Roar, Best at Being Me. I gave them all to myself, of course. Naturally. Who else would know?”',
  '“That is Wanda Kickwhistle, a wild donkey with stripy legs. She is very, very polite. She says ‘After you’ to everybody. Even to doors. Even to cactuses. In fact, she is saying it to a cactus right now, and the cactus is not moving.”',
  '“Today Wanda and I are partners. The sweetest, juiciest sunfigs in the whole desert grow on top of the Great Prickle Cactus, where nobody can reach them. Shake my paw, partner! This is going to be magnificent.” “After you,” says Wanda.',
  '“Now watch me climb up and pick the figs all by myself, {name}. Ow! Ow! OW! Prickles in my nose! Don’t look. Look at the lovely sky instead. Isn’t it blue? Two suns! Very interesting. Keep looking at the suns, please.”',
  'THWUMP! Wanda turns around and kicks the cactus with her strong back legs, the way wild donkeys do. Figs rain down everywhere, bonk, bonk, bonk. “As I was saying,” says Magnifico, brushing himself off, “I did that. With my mind.”',
  '“Now, three piles. One for me, because I’m king. One for me, because I’m your partner. And one for me, because… ROAR.” It is a very polite roar, the kind with a little bow at the end, but it is still a roar, and the cactus flinches.',
  '“That’s perfectly fair, isn’t it, {name}? Nod your head. Go on. Just a teeny little nod. Nobody will see.” Wanda’s long ears droop all the way down to her nose. “After you,” she whispers to the lion, so quietly the lizard leans in to hear.',
  '“Did you just say NO to a king? To ME? To the owner of SEVEN rosettes? Lions have excellent hearing, you know.” Magnifico sticks two of his rosettes over his ears. “What’s that? Pardon? I can’t hear you! I can’t hear anything at all!”',
  '{name} whispers to Wanda, “Not ‘after you’ this time.” Wanda takes a big breath, all the way down to her stripy knees. “Before you, actually,” she says to the lion, and her voice only wobbles a little. “I kicked the cactus. Not you.”',
  '“But I’m the BIGGEST!” says Magnifico. “Then you can carry more,” says Wanda, “not keep more.” Magnifico turns to you, looking hopeful. “Tell her I did all the work. Turn back the pages and show Wanda the pictures, {name}.”',
  'The pictures show Wanda kicking, and a lion with prickles on his nose. “Who drew these?! In MY painting at home, I’m the one kicking, and I’m juggling the figs, and there’s a rainbow. If a lion had drawn this book, it would look VERY different!”',
  'Magnifico sits down in an enormous huff. SQUELCH! Right on top of the figs. Now his bottom is sticky, and every single one of his rosettes is glued down with purple fig jam. Wanda tries very, very hard not to laugh. So does the lizard.',
  '{name} and Wanda make two fair piles: one for you, one for me, one for you, one for me. One fig is left over, so they split it right down the middle. Magnifico takes a bite. “Hmm. A fig shared fairly tastes sweeter. Real partners share, even with lions.”',
  '“After you,” says Magnifico, bowing to Wanda, and he pins his last clean rosette on her: Best Partner. “No, after YOU,” says Wanda, bowing back. They bow and bow and bow. And while they bow, a little lizard tiptoes off with a fig. “Don’t tell him,” whispers the lizard.',
];

export default {
  id: 'magnifico-grandwhiskers-keeps-all-three-piles',
  title: 'Magnifico Grandwhiskers Keeps All Three Piles (Nod, Please)',
  mood: 'daytime',
  genre: 'fablesTogether',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'grumpy-heart'],
  source: {
    tale: 'The Wild Ass and the Lion',
    origin: 'Aesop’s Fables (Townsend no. 102)',
  },
  blurb:
    'Magnifico the lion and Wanda the very polite wild donkey pick sunfigs together, and then Magnifico makes three piles: mine, mine and mine. He would like {name} to nod. {name} would like to turn back a few pages and look at the pictures.',
  lesson: 'A real partner shares fairly, even when they’re the biggest one there.',
  artStyle:
    'Hot, sunny desert art in thick crayon and oil-pastel texture over warm washes of apricot, terracotta and turquoise, under a sky with two small suns side by side. The Great Prickle Cactus is a tall, wobbly green cactus with round purple sunfigs on top and a little flower on its head. Magnifico Grandwhiskers is a big, broad lion with a huge, blow-dried, perfectly round golden mane and a chest covered in homemade paper rosettes in red, blue and gold (Best Mane, Best Roar, Best at Being Me); he often looks straight out at the reader, eyebrows raised. Wanda Kickwhistle is a slim, pale grey wild donkey with black-and-white zebra stripes on her legs only, very long soft ears and a shy, kind face, usually bowing slightly. A small green lizard with an orange throat appears on every page in the corner, quietly sneaking figs; the reader can spot him growing a pile. Magnifico’s own painting of himself, shown on page 11 in a gold frame, is in a much fancier, silly heroic style. Bright, warm and funny, with big expressive faces and the pictures often disagreeing with what the lion says.',
  scenes: [
    'Magnifico the lion leaning toward the reader, chest full of homemade rosettes, two suns in the sky; the lizard peeking from a rock.',
    'Wanda the wild donkey bowing politely to a cactus, her stripy legs crossed; Magnifico rolling his eyes.',
    'The two partners shaking paw and hoof below the Great Prickle Cactus, purple sunfigs high on top.',
    'Magnifico halfway up the cactus with prickles on his nose and bottom, pointing at the sky to distract the reader.',
    'Wanda kicking the cactus with both back legs, THWUMP; figs raining down and bonking Magnifico.',
    'Three fig piles with signs: KING, PARTNER, ROAR; Magnifico doing a polite roar; Wanda’s ears drooping.',
    'Magnifico leaning out of the page, asking the reader to nod; Wanda whispering “After you.”',
    'Magnifico with two rosettes stuck over his ears, eyes shut, singing “La la la”.',
    'The child whispering to Wanda; Wanda standing tall, taking a big breath.',
    'Wanda calmly facing the lion; Magnifico pointing back at earlier pages.',
    'Magnifico holding up his gold-framed painting of himself kicking and juggling figs under a rainbow.',
    'SQUELCH: Magnifico sitting on a fig pile, rosettes glued with purple jam; Wanda and the lizard holding in laughs.',
    'The child and Wanda counting figs into two equal piles and splitting the last one; Magnifico tasting a fig.',
    'The lion and donkey bowing to each other over and over, Wanda wearing a Best Partner rosette; the lizard tiptoeing off with a fig.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'The lion wants a nod. What will {name} do: shake no, or say “Not fair!”?',
      options: [
        {
          icon: '🙅',
          label: 'Shake no',
          line: '{name} gives a big, slow no-shake. Left, right, left.',
        },
        {
          icon: '📣',
          label: 'Say “Not fair!”',
          line: '“Not fair!” says {name}, loud and clear.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Magnifico is all sticky. How should {name} help: a damp leaf to wipe, or peel off the rosettes?',
      options: [
        {
          icon: '🍃',
          label: 'A damp leaf',
          line: '{name} hands the sticky lion a big damp leaf to wipe with.',
        },
        {
          icon: '🎀',
          label: 'Peel the rosettes',
          line: '{name} peels the sticky rosettes off, one by one.',
        },
      ],
    },
  ],
} satisfies StarterStory;
