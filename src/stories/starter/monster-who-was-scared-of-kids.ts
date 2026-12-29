import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Grumbo under the slide.',
  'Too loud! Too sticky!',
  'Kids! GRR! “Awww!”',
  'ROAR! “Awww!”',
  'Big arms! “HUGS!”',
  'Grumbo hides. Shiver.',
  '{name} sees. Scared!',
  '“Too loud?” Nod.',
  'Statues. Freeze!',
  'Hide and seek!',
  'Where is Grumbo?',
  'A fuzzy box! Found!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Grumbo is a fuzzy green monster. He lives under the big red slide in the park.',
  'Kids are scared of monsters. But Grumbo is scared of kids! They’re too loud! They’re too sticky! They’re too fast!',
  'Here come the kids! Grumbo makes a scary face to make them go away. GRR! “Awww!” say the kids.',
  'He tries a big ROAR. But it comes out as a tiny squeak. “Awww! He’s so cute!” they say.',
  'He puts his arms up to look big. The kids think he wants a hug. “HUGS!” They all run at him!',
  'Oh no! Grumbo runs back under the slide and hides. He shakes and shakes.',
  '{name} looks at him. He’s shaking. His eyes are shut tight. “He’s not scary,” says {name}. “He’s SCARED!”',
  '{name} sits down and whispers, “Are we too loud?” Grumbo nods.',
  '“Let’s play a quiet game,” whispers {name}. “We all stand very still.” Grumbo is GREAT at that!',
  'Then they play hide-and-seek. Grumbo hides from kids every day. So he’s great at that too!',
  'The kids walk softly and whisper, “Grumbo, where are you?” Now Grumbo isn’t scared. He smiles.',
  'Where is he? He looks just like a box full of lost hats! Nobody can find him. He’s the best hider ever!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Under the big red slide in Pickering Park lives Grumbo, a fuzzy green monster with one cushion, one blanket and everything just so.',
  'Grumbo is scared of kids. Too loud! Too sticky! Too fast! Too many! They shriek, they slide, they drip ice lollies.',
  'Here come the kids! Grumbo makes his scariest face. He puffs his cheeks and wiggles his ears. GRR! The kids say, “Awww!”',
  'He tries his biggest ROAR. It comes out as a squeak, like a dog toy. “Awww! He’s so cute!”',
  'He stretches his arms up high to look huge. The kids think he wants a hug. “HUGS!” they shout, and run at him!',
  'Grumbo dives under the slide and freezes, perfectly still, shivering like a jelly on a plate. Too loud! Too sticky! Too many!',
  '{name} notices the fur trembling, the eyes squeezed shut, the paws over his ears. “He’s not scary,” says {name}. “He’s scared!”',
  '{name} kneels down quietly and whispers, “Is it all too loud?” Grumbo opens one eye and nods.',
  '“Let’s play a quiet game,” whispers {name}. “Statues!” Grumbo freezes. He doesn’t even blink. He is the best at statues ever!',
  'Then hide-and-seek. Grumbo has been hiding his whole life! He hides like a bush. He hides like a pile of leaves.',
  'Now the kids tiptoe and whisper. “Grumbo, where are you?” Nobody shrieks. Nobody drips. Grumbo smiles behind the bin.',
  'And last Tuesday? Nobody found him until snack time. He was being the lost-property box. Champion!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Under the big red slide in Pickering Park lives Grumbo, a fuzzy green monster. He has one cushion, one blanket and one tidy jar of pickles, and he likes everything just so.',
  'Grumbo is scared of kids. Too loud! Too sticky! Too fast! Too many! They shriek, they stomp, they drip ice lollies on his nice clean slide. Every morning, he hopes they won’t come.',
  'But here come the kids! Grumbo puffs out his cheeks and wiggles his ears to make his scariest face ever. GRR! And the kids all say… “Awww!”',
  'So he tries his biggest, fiercest ROAR. It comes out as a squeak, like a squeaky dog toy. “Awww!” say the kids. “He’s so cute!” Grumbo is offended.',
  'He stretches his arms up high to look as huge as a house. But the kids think he wants a hug. “HUGS!” they shout, and they all run at him at once!',
  'Grumbo dives under the slide and freezes, perfectly still, which is what he always does when he’s scared. He shivers like a jelly on a plate. Too loud! Too sticky! Too many!',
  '{name} notices the trembling fur, the eyes squeezed shut and the paws over his ears. “Wait, everyone,” says {name}. “He’s not scary. He’s scared!”',
  '{name} kneels down very slowly and whispers, “Is it all too loud?” Grumbo opens one eye. He nods. “And too sticky,” he whispers back.',
  '“Then let’s play a quiet game,” whispers {name}. “Statues!” And Grumbo freezes. He doesn’t blink. He doesn’t wobble. A butterfly lands on his nose. He is the best at statues the park has ever seen!',
  'Then hide-and-seek. And Grumbo, who has been hiding his whole life, is amazing. He hides like a bush. He hides like a pile of leaves. He hides like a very fuzzy rubbish bin.',
  'Now the kids tiptoe and whisper. “Grumbo, where are you?” Nobody shrieks. Nobody stomps. One small boy offers him a half-licked lollipop. Grumbo holds it at arm’s length, very politely.',
  'And last Tuesday? Nobody found him until snack time. He was being the lost-property box, with a mitten on his head. Grumbo, champion of hiding, and now, a little bit, a fan of kids.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Under the big red slide in Pickering Park lives Grumbo, a fuzzy green monster. He has one cushion, one blanket and one tidy jar of pickles, and he likes everything exactly, precisely just so.',
  'Grumbo is scared of kids. Too loud! Too sticky! Too fast! Too many! They shriek, they stomp, they drip ice lollies on his nice clean slide. Every single morning, he hopes they won’t come.',
  'But here come the kids, all rushing and loud! Grumbo puffs out his cheeks and wiggles his ears and makes the scariest face that a monster could make. GRR! And the kids all say… “Awww!”',
  'So he takes a deep breath for his biggest, fiercest ROAR. It comes out as a squeak, like a squeaky dog toy. “Awww!” say the kids. “He’s so cute!” Grumbo is deeply offended.',
  'He stretches his arms up high to look as huge as a house, as tall as a tree. But the kids think he wants a hug. “HUGS!” they shout, and they all run at him at once, sticky fingers first!',
  'Grumbo dives under the slide and freezes, perfectly still, which is what he always does when he’s scared. He shivers like a jelly on a plate. Too loud! Too sticky! Too fast! Too many!',
  '{name} notices the trembling fur, the eyes squeezed shut and the fuzzy paws pressed over his ears. “Wait, everyone,” says {name}. “He’s not scary. He’s scared!” The kids stop. Oh.',
  '{name} kneels down very slowly and whispers, “Is it all too loud?” Grumbo opens one eye. He nods. “And too sticky,” he whispers back. “And there are SO many of you.”',
  '“Then let’s play a quiet game,” whispers {name}. “Statues!” And Grumbo freezes. He doesn’t blink. He doesn’t wobble. A butterfly lands on his nose and stays for a rest. He is the best at statues the park has ever seen!',
  'Then hide-and-seek. And Grumbo, who has been hiding his whole life, is simply amazing. He hides like a bush. He hides like a pile of leaves. He hides like a very fuzzy rubbish bin with excellent posture.',
  'Now the kids tiptoe and whisper. “Grumbo, where are you?” Nobody shrieks. Nobody stomps. One small boy offers Grumbo a half-licked lollipop. Grumbo holds it at arm’s length, very politely, and says, “Thank you.”',
  'And last Tuesday? Nobody found him until snack time. He was being the lost-property box, with a mitten on his head. Grumbo, champion of hiding, and now, just a little bit, a fan of kids. Clean ones.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Under the big red slide in Pickering Park lives Grumbo, a fuzzy green monster. He has one cushion, one blanket and one tidy jar of pickles, lined up in a row, and he likes everything exactly, precisely, perfectly just so.',
  'Grumbo is scared of kids. Too loud! Too sticky! Too fast! Too many! They shriek and they stomp and they slide down his roof, and they drip ice lollies on his nice clean slide. Every single morning, he hopes they won’t come. Every single morning, they do.',
  'And here come the kids, all rushing and loud! So Grumbo puffs out his cheeks and he wiggles his ears, and he makes the most terrible face of his years. GRR! And the kids, every one, stop and stare and say… “Awww!”',
  'So he takes a deep breath for a roar like a bear, a roar that will blow all the kids out of there. ROAR! But it comes out a squeak, like a squeaky dog toy. “Awww!” say the kids. “He’s so cute!” Grumbo is deeply, deeply offended.',
  'He stretches his arms up as high as a tree, to look as enormous as monsters should be. But the kids think he wants a hug, because that is what arms up means. “HUGS!” they shout, and they all run at him at once, sticky fingers first!',
  'Grumbo dives under the slide and freezes, perfectly, totally still, which is what he always does when he’s scared. He shivers like a jelly on a plate. He squeezes his eyes shut. Too loud! Too sticky! Too fast! Too many!',
  'But {name} notices something small: the trembling fur, the eyes squeezed shut, the fuzzy paws pressed over his ears. “Wait, everyone,” says {name}. “He isn’t scary. He’s scared!” The kids stop. Oh. They had never thought of that.',
  '{name} kneels down very slowly, the way you would for a shy cat, and whispers, “Is it all too loud?” Grumbo opens one eye. He nods. “And too sticky,” he whispers back. “And there are SO many of you.”',
  '“Then let’s play a quiet game,” whispers {name}. “Statues!” And Grumbo freezes. He doesn’t blink. He doesn’t wobble. A butterfly lands on his nose and stays for a little rest. He is, without any doubt, the best at statues the park has ever seen!',
  'Then hide-and-seek. And Grumbo, who has been hiding his whole life, turns out to be simply amazing. He hides like a bush. He hides like a pile of leaves. He hides like a very fuzzy rubbish bin with excellent posture. Nobody can find him anywhere.',
  'Now the kids tiptoe and whisper. “Grumbo, where are you?” Nobody shrieks. Nobody stomps. One small boy offers Grumbo a half-licked lollipop as a present. Grumbo holds it at arm’s length, very politely, and says, “Thank you. How… sticky.”',
  'And last Tuesday? Nobody found him until snack time. He was being the lost-property box, with a mitten on his head and a sock on one ear. Grumbo, champion of hiding, and now, just a little bit, a fan of kids. Clean ones. Mostly.',
];

export default {
  id: 'monster-who-was-scared-of-kids',
  title: 'The Monster Who Was Scared of Kids',
  mood: 'daytime',
  genre: 'funny',
  voice: 'rhyme-chant',
  touches: ['grumpy-heart'],
  blurb:
    'Grumbo, the very tidy monster under the slide, is terrified of kids: too loud, too sticky, too many! His scariest faces only make them say “Awww!” until {name} notices what Grumbo is really feeling.',
  lesson: 'Sometimes the one who seems scary is the one who is scared, and quiet kindness helps.',
  artStyle:
    'Bright, bouncy playground picture-book art in thick cut-paper collage with crayon scribble texture: a sunny park with a big red slide, swings, a sandpit, a bin and a lost-property box. Grumbo is a round, fuzzy, moss-green monster with tiny horns like gumdrops, enormous worried eyes, short arms and a very neat nook under the slide (one cushion, one blanket, one jar of pickles). His “scary” faces are drawn in big comic panels that come out adorable. The kids are a lively, diverse bunch with sticky ice lollies and sandy knees. Hand-lettered “Awww!” in pink bubbles. Funny and warm, never scary.',
  scenes: [
    'Grumbo in his tidy nook under the big red slide with his jar of pickles.',
    'Grumbo covering his ears as noisy kids with dripping ice lollies rush in.',
    'Grumbo’s puffed-cheek scary face; kids saying “Awww!”',
    'Grumbo’s big roar coming out as a tiny squeak.',
    'Grumbo with arms up; kids charging in for hugs.',
    'Grumbo frozen under the slide, shivering like jelly.',
    '{name} noticing Grumbo’s paws over his ears.',
    '{name} kneeling and whispering to Grumbo, who opens one eye.',
    'A game of statues; a butterfly resting on Grumbo’s nose.',
    'Grumbo hiding as a fuzzy bush, a leaf pile and a rubbish bin.',
    'Kids tiptoeing; Grumbo holding a half-licked lollipop at arm’s length.',
    'Grumbo disguised as the lost-property box, a mitten on his head.',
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
      ask: 'What should {name} bring to the park: a bucket and spade, or a bubble wand?',
      options: [
        {
          icon: '🪣',
          label: 'Bucket and spade',
          line: '{name} skips into the park with a bucket and spade.',
        },
        {
          icon: '🫧',
          label: 'Bubble wand',
          line: '{name} skips into the park with a bubble wand.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} help Grumbo feel calm: breathe slowly together, or count to five?',
      options: [
        {
          icon: '🌬️',
          label: 'Breathe slowly',
          line: '{name} and Grumbo breathe in… and out… slowly.',
        },
        {
          icon: '🖐️',
          label: 'Count to five',
          line: '{name} and Grumbo count softly: one, two, three, four, five.',
        },
      ],
    },
  ],
} satisfies StarterStory;
