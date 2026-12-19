import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about fossils and Mary Anning, guided by Hazel the
// owl, who finds loud, busy places too much and loves quiet noticing:
// fossils are remains of living things turned to stone; Mary Anning
// (1799-1847) of Lyme Regis, England, sold fossils from the cliffs to help
// her family; she searched after storms; at about twelve, with her brother
// Joseph, she found the first ichthyosaur skeleton to be recognised; she
// found the first complete plesiosaur (some thought it was fake) and
// Britain's first pterosaur; she helped show that "bezoar stones" were
// fossil poo; scientists of her day did not let women join them, but they
// learned from her; the tongue twister "She sells seashells" is often said
// to be about her; a statue of her stands in Lyme Regis.
//
// Facts checked against: Natural History Museum (London), "Mary Anning: the
// unsung hero of fossil discovery"; Lyme Regis Museum, "Mary Anning";
// Britannica, "Mary Anning"; BBC News, "Mary Anning statue unveiled in Lyme
// Regis" (2022). Left out: the dangers and losses in her life.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Hazel. Shh. Look.',
  'Bones made of stone!',
  'Mary on the beach!',
  'After the storm!',
  'A big sea dragon!',
  'A long, long neck!',
  'A flying one!',
  'Stone poo! Ha!',
  'Hooray for Mary!',
  'Quiet looking, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Hazel the owl. Loud, busy places are too much for me. I like quiet looking.',
  'Fossils are bones and shells from long ago that turned to stone.',
  'Long ago, a girl named Mary Anning looked for fossils on her beach in England.',
  'After big storms, the cliffs crumbled, and new fossils peeked out!',
  'When Mary was about twelve, she found a giant sea reptile, like a dolphin-lizard!',
  'Later she found a sea reptile with a very long neck and flippers.',
  'She found a flying reptile with big, bony wings, too!',
  'Mary worked out that some funny stones were fossil poo! Ha!',
  'Today, there’s a statue of Mary by the sea. Hooray for Mary!',
  'Mary noticed little things, quietly. So do I. Quiet looking is a superpower, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Hazel the owl. Loud noises and busy crowds are too much for me, and I like to cover my ears. But I’m very good at quiet looking. Let’s go to a beach where a girl did the best quiet looking ever.',
  'Fossils are the bones, shells and footprints of living things from very long ago, which slowly turned to stone over millions of years.',
  'More than 200 years ago, a girl named Mary Anning lived in a seaside town in England with cliffs full of fossils. Her family didn’t have much money, so they sold fossils to visitors.',
  'Mary searched after big storms, when bits of the cliffs crumbled onto the beach and new fossils peeked out. She looked carefully, and quietly.',
  'When Mary was about twelve, she and her brother found the skeleton of a giant sea reptile, shaped a bit like a dolphin with a long snout. It was called an ichthyosaur, a “fish lizard”!',
  'Later, Mary found a whole skeleton of a sea reptile with a very long neck and four flippers. It looked so strange that some people thought it was fake!',
  'Mary also found a pterosaur, a flying reptile with big, bony wings, the first one ever found in Britain.',
  'Mary noticed that some funny stones had fish scales and tiny bones inside. They were fossil poo! They showed what the sea reptiles ate. Ha!',
  'Back then, scientists didn’t let women join their clubs. But they still learned from Mary. Today, there’s a statue of her by the sea, holding her hammer. Hooray for Mary!',
  'Mary Anning noticed little things, quietly and carefully, and changed what the world knew. Quiet looking is a superpower, {name}. Shh. What can you spot?',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Hazel the owl. Loud noises, bright lights and busy crowds are too much for me. When it gets too much, I cover my ears and find a quiet branch. But I’m very good at quiet looking. Let’s go to a beach where a girl did the best quiet looking in history.',
  'Fossils are the bones, teeth, shells and even footprints of living things from very long ago. When something got buried in mud, over millions of years the mud turned to rock, and the bones slowly turned to stone too.',
  'More than 200 years ago, a girl named Mary Anning lived in Lyme Regis, a seaside town in England with crumbly cliffs full of fossils. Her family didn’t have much money, so Mary and her brother Joseph sold fossils to visitors from a little table.',
  'Mary searched after big winter storms, when bits of the cliffs crumbled onto the beach and new fossils peeked out of the rocks. She had to work quickly before the tide came in, but she looked carefully, tapping gently with her hammer.',
  'When Mary was about twelve, Joseph found a long skull, and Mary dug out the rest of the skeleton. It was a giant sea reptile, shaped a bit like a dolphin with a long, toothy snout. It was named an ichthyosaur, which means “fish lizard”!',
  'Later, Mary found a whole skeleton of a sea reptile with a tiny head, a very long neck and four big flippers, called a plesiosaur. It looked so strange that a famous scientist thought it might be fake! But it was real.',
  'Mary also found a pterosaur, a flying reptile with big, bony wings made of skin, the first one ever found in Britain. Flying reptiles! People were amazed.',
  'Mary noticed that some funny lumpy stones had fish scales and tiny bones inside them. She helped work out that they were fossil poo! They showed scientists what the sea reptiles had eaten. Ha!',
  'Back then, scientists didn’t let women join their clubs or write their papers. But they visited Mary to learn from her. Some say the tongue twister “She sells seashells by the seashore” is about her. And today, there’s a statue of Mary by the sea, holding her hammer, with her dog. Hooray for Mary!',
  'Mary Anning noticed little things, quietly and carefully, and she changed what the whole world knew about the past. Quiet looking is a superpower, {name}. You don’t have to be loud to be amazing. Shh. What can you spot?',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Hazel the owl. Loud noises, bright lights, scratchy jumpers and busy crowds are too much for me. When it all gets too much, I cover my ears and find a quiet branch until I feel calm again. But I’m very good at quiet looking. Let’s go to a beach where a girl did some of the best quiet looking in history.',
  'Fossils are the bones, teeth, shells and even footprints of living things from very long ago. When an animal was buried in mud or sand, over millions of years the layers turned to rock, and minerals slowly seeped into the bones and turned them to stone too, keeping their shape.',
  'More than 200 years ago, a girl named Mary Anning lived in Lyme Regis, a seaside town in England with crumbly grey cliffs full of fossils. Her family didn’t have much money, so Mary and her brother Joseph sold fossils, which people called “curiosities,” to visitors from a little table by their house.',
  'Mary searched mostly after big winter storms, when bits of the cliffs crumbled onto the beach and new fossils peeked out of the rocks. She had to work quickly before the tide came in and before the cliffs slipped again, but she looked carefully, tapping gently with her hammer and brushing away the mud.',
  'When Mary was about twelve, Joseph found a long skull, and Mary later dug out the rest of the skeleton from the cliff. It was a giant sea reptile, longer than a car, shaped a bit like a dolphin with a long, toothy snout and huge eyes. It was named an ichthyosaur, which means “fish lizard”!',
  'When she was 24, Mary found a whole skeleton of a sea reptile with a tiny head, a very, very long neck and four big flippers, called a plesiosaur. One writer said it looked like a snake threaded through a turtle! It looked so strange that a famous French scientist thought it might be fake. But it was real, and he changed his mind.',
  'Mary also found a pterosaur, a flying reptile with big wings of skin stretched over one very long finger, the first one ever found in Britain. Flying reptiles from the time of dinosaurs! People were amazed, and came from far away to see it.',
  'Mary noticed that some funny lumpy stones, which people called “bezoar stones,” often lay inside ichthyosaur skeletons and had fish scales and tiny bones inside them. She helped work out that they were fossil poo! They showed scientists what the sea reptiles had eaten. Ha!',
  'Back then, scientists didn’t let women join their clubs or put their names on discoveries. But the top scientists still visited Mary to learn from her. Some say the tongue twister “She sells seashells by the seashore” is about her. Today, museums tell her story, and there’s a statue of Mary by the sea, holding her hammer, with her dog by her side. Hooray for Mary!',
  'Mary Anning noticed little things, quietly and carefully, and she changed what the whole world knew about the past. Quiet looking is a superpower, {name}. You don’t have to be loud to be amazing. Shh. Let’s look together. What can you spot?',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Hazel the owl. Loud noises, bright lights, scratchy jumpers and busy crowds are too much for me. When it all gets too much, I cover my ears and find a quiet branch until I feel calm again, and that’s okay. But I’m very good at quiet looking, the kind where you notice the tiny thing everyone else walked past. Let’s go to a beach where a girl did some of the best quiet looking in history.',
  'Fossils are the bones, teeth, shells and even footprints of living things from very long ago. When an animal was buried in mud or sand, over millions of years the layers pressed down and turned to rock, and minerals slowly seeped into the bones and turned them to stone too, keeping their exact shape, like a stone copy.',
  'More than 200 years ago, a girl named Mary Anning lived in Lyme Regis, a seaside town in England with crumbly grey cliffs full of fossils from the time of the dinosaurs. Her family didn’t have much money, so Mary and her brother Joseph sold fossils, which people called “curiosities,” to visitors from a little table outside their house.',
  'Mary searched mostly after big winter storms, when bits of the cliffs crumbled onto the beach and new fossils peeked out of the rocks. She had to work quickly, before the tide came in and before the cliffs slipped again, but she looked carefully, tapping gently with her hammer, brushing away the mud, and noticing shapes that others would have kicked aside.',
  'When Mary was about twelve, Joseph found a long skull, and Mary later dug out the rest of the skeleton from the cliff. It was a giant sea reptile, longer than a car, shaped a bit like a dolphin, with a long, toothy snout and enormous eyes for seeing in deep water. It was named an ichthyosaur, which means “fish lizard,” and it helped people understand that some animals had lived and vanished long ago.',
  'When she was 24, Mary found a whole skeleton of a sea reptile with a tiny head, a very, very long neck and four big flippers, called a plesiosaur. One writer said it looked like a snake threaded through a turtle! It looked so strange that a famous French scientist, Georges Cuvier, thought it might be fake. After checking, he agreed it was real.',
  'Mary also found a pterosaur, a flying reptile with big wings of skin stretched over one very long finger, the first one ever found in Britain. Flying reptiles from the time of dinosaurs! People were amazed, and came from far away to see it, including scientists, collectors and even a king of Saxony.',
  'Mary noticed that some funny lumpy stones, which people called “bezoar stones,” often lay just where the tummy would be inside ichthyosaur skeletons, and had fish scales and tiny bones inside them. She helped work out that they were fossil poo, now called coprolites! They showed scientists exactly what the sea reptiles had eaten. Ha!',
  'Back then, scientists didn’t let women join their clubs or put their names on discoveries, and Mary was often left out of the books. But the top scientists still visited Mary to learn from her. Some say the tongue twister “She sells seashells by the seashore” is about her. Today, museums tell her story, and in 2022 a statue of Mary was put up by the sea, holding her hammer, with her dog by her side. Hooray for Mary!',
  'Mary Anning noticed little things, quietly and carefully, and she changed what the whole world knew about the deep past. Quiet looking is a superpower, {name}. You don’t have to be the loudest to be amazing. Shh. Let’s look together, slowly, the Mary way. What can you spot?',
];

export default {
  id: 'mary-anning-and-the-fossil-beach',
  title: 'Mary Anning and the Fossil Beach',
  mood: 'daytime',
  genre: 'learnDinosaurs',
  blurb:
    'Hazel the owl loves quiet looking, so she takes {name} to the beach where Mary Anning, a girl in England long ago, found fossils in the cliffs: a giant fish lizard, a long-necked sea reptile some thought was fake, a flying reptile, and even fossil poo! Quiet noticing is a superpower.',
  lesson:
    'True facts: fossils are remains of living things turned to stone; Mary Anning (1799–1847) of Lyme Regis, England, sold fossils to help her family and searched after storms; with her brother Joseph she found an ichthyosaur when she was about twelve; she found the first complete plesiosaur (Cuvier first doubted it) and Britain’s first pterosaur; she helped show “bezoar stones” were coprolites (fossil poo); scientific societies excluded women, yet scientists learned from her; a statue of her was unveiled in Lyme Regis in 2022.',
  artStyle:
    'Quiet, gentle science picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a seaside fossil palette: cliff grey, pebble blue, sea green, warm sand and soft rust, with a little ammonite-swirl border. Hazel is a small round tawny owl with big calm eyes and soft ear tufts who sometimes covers her ears with her wings when things are loud; she narrates from a quiet perch at the edge of each page. The pages show the grey fossil cliffs of Lyme Regis, a cut-away of an animal turning to stone in layers of rock, young Mary Anning in an old-fashioned bonnet and long skirt with a basket and hammer, the beach after a storm, the long ichthyosaur skeleton in the cliff, a long-necked plesiosaur skeleton, a pterosaur with long wings, lumpy fossil poo stones, Mary’s statue by the sea with her dog, and Hazel and the child looking closely with a magnifier. Peaceful.',
  scenes: [
    'Hazel the owl covering her ears on a noisy, busy beach, then flying to a quiet rock; the child following quietly.',
    'A cut-away of rock layers showing a shell and a bone slowly turning to stone over millions of years.',
    'Young Mary Anning in a bonnet and long skirt on the beach below grey cliffs, with a basket of fossils and a little table of “curiosities”.',
    'The beach after a storm, bits of cliff tumbled down, a fossil shell peeking out; Mary tapping gently with a hammer.',
    'Mary and her brother uncovering a long ichthyosaur skeleton with a toothy snout in the cliff.',
    'A long-necked plesiosaur skeleton laid out, and a puzzled gentleman scientist peering at it with a magnifying glass.',
    'A pterosaur skeleton with long bony wings, and a picture of it flying over the old sea.',
    'Lumpy fossil poo stones with fish scales inside; the child giggling; Hazel looking very serious.',
    'The bronze statue of Mary Anning by the sea, holding her hammer, with her little dog; people smiling at it.',
    'Hazel and the child on the quiet beach looking closely at a stone with a magnifying glass, an ammonite swirl inside.',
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
      ask: 'Something is peeking out of the rock! How should {name} look for fossils: tap gently with a little hammer, or look closely with a magnifying glass?',
      options: [
        {
          icon: '🔨',
          label: 'A little hammer',
          line: '{name} taps very gently: tap, tap, tap. A bony shape peeks out!',
        },
        {
          icon: '🔍',
          label: 'A magnifying glass',
          line: '{name} looks closely through the glass. A long bony shape is hiding there!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Try the tongue twister “She sells seashells by the seashore”! How should {name} say it: slowly, or super fast?',
      options: [
        {
          icon: '🐢',
          label: 'Slowly',
          line: '“She... sells... seashells...” {name} says it slowly and perfectly. Hazel hoots happily.',
        },
        {
          icon: '⚡',
          label: 'Super fast',
          line: '“Shesellsseashellsbytheseashore!” {name} gets tangled and giggles. Hazel hoots happily.',
        },
      ],
    },
  ],
  voice: 'hushed-list',
  touches: ['talks-to-reader', 'slow-down', 'you-can-be'],
} satisfies StarterStory;
