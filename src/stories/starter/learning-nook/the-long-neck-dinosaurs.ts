import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about the long-necked sauropod dinosaurs, guided by
// Stretch the giraffe, who is very tall and very shy: sauropods had long
// necks, long tails and four pillar legs and ate plants; the biggest, like
// Argentinosaurus and Patagotitan, were the largest animals ever to walk on
// land; Brachiosaurus held its head high like a giraffe; Diplodocus had a
// very long, whip-like tail; they had peg-like teeth and swallowed leaves
// without chewing; air pockets made their bones light; their eggs were only
// about football-sized; footprint trails show herds walking together.
//
// Facts checked against: Natural History Museum (London), "Diplodocus" and
// "What were sauropods?"; American Museum of Natural History, "The Titanosaur"
// (Patagotitan); Britannica, "sauropod," "Brachiosaurus" and
// "Argentinosaurus"; Smithsonian Magazine on sauropod trackways and eggs.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Stretch. Look up!',
  'Long necks! Long tails!',
  'Biggest of all!',
  'Head up high!',
  'Swish! Long tail!',
  'Munch, munch, gulp!',
  'Light, airy bones!',
  'Little eggs!',
  'Walk together!',
  'Tall is good, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Stretch the giraffe. I’m tall and shy. But some dinosaurs were even taller!',
  'Long-neck dinosaurs had long necks, long tails and four big legs. They ate plants.',
  'Some were the biggest animals ever to walk on land, longer than three buses!',
  'Brachiosaurus held its head up high, like me, to reach the treetops.',
  'Diplodocus had a super long tail. Swish, swish!',
  'They swallowed leaves without chewing, and ate almost all day long.',
  'Their bones had air pockets inside, to make their long necks light.',
  'Their eggs were only as big as a football. The babies grew and grew!',
  'Their footprints show they walked together in groups, like a family.',
  'Long necks helped them reach high. Maybe being tall is good, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Stretch the giraffe. I’m very tall and very shy, and I curl my neck down so people don’t stare. But long, long ago, there were animals much, much taller than me. Let’s go and meet them!',
  'They’re called sauropods, the long-neck dinosaurs. They had long necks, long tails, little heads and four legs like tree trunks. And they only ate plants!',
  'Some sauropods, like Argentinosaurus, were the biggest animals ever to walk on land, longer than three school buses and heavier than ten elephants!',
  'Brachiosaurus had longer front legs than back legs, so it held its head up high, like a giraffe, to reach the leaves at the tops of trees.',
  'Diplodocus had a super long neck and an even longer, skinny tail. Some scientists think it could swish its tail like a whip. Crack!',
  'Sauropods had little peg-shaped teeth for pulling off leaves. They swallowed the leaves without chewing, and they had to eat almost all day long!',
  'A neck that long could be very heavy. But their bones had air pockets inside, like birds’ bones, to make them light!',
  'Sauropod eggs were only about as big as a football. Babies hatched tiny, then grew and grew and grew!',
  'Scientists have found trails of sauropod footprints side by side. They show that some walked together in groups, like a big family.',
  'Long necks helped them reach high places nobody else could. Maybe being tall is good after all, {name}. I’m standing up tall, just like them!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Stretch the giraffe. I’m very tall and very shy, and when people stare, I curl my long neck down and try to look small. But long, long ago, there were animals much, much taller and longer than me. I might not even reach their knees! Let’s go and meet them.',
  'They’re called sauropods, the long-neck dinosaurs. They had long necks, long tails, surprisingly little heads and four legs like tree trunks. And even though they were giant, they only ate plants. Gentle giants!',
  'Some sauropods, like Argentinosaurus and Patagotitan, were the biggest animals ever to walk on land. They were longer than three school buses parked in a row and heavier than ten elephants! Only some whales today are bigger.',
  'Brachiosaurus had longer front legs than back legs, so its body sloped up like a giraffe’s, and it held its head up high, about as high as a four-storey building, to reach the leaves at the tops of trees. My kind of dinosaur!',
  'Diplodocus had a super long neck and an even longer, skinny tail, about 90 feet from nose to tail in all. Some scientists think it could swish the tip of its tail so fast it went crack, like a whip!',
  'Sauropods had little peg-shaped teeth for raking leaves off branches. They didn’t chew. They just swallowed the leaves whole and let their giant tummies do the work. They had to eat almost all day long to fill up!',
  'A neck that long could be very heavy, like holding a bridge out in front of you. But sauropod bones had air pockets inside, like birds’ bones, so their long necks were much lighter than they looked!',
  'Here’s a surprise: sauropod eggs were only about as big as a football. Babies hatched tiny, about the size of a cat, then grew and grew and grew, for years, until they were bigger than houses!',
  'Scientists have found long trails of sauropod footprints, side by side, all going the same way. They show that some sauropods walked together in groups, like a big family, sometimes with the little ones in the middle.',
  'Long necks helped them reach high places nobody else could reach. Being tall helped them, and it helps me too. I can see far, and spot friends coming. Maybe being tall is good after all, {name}. I’m standing up tall, just like them!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Stretch the giraffe. I’m very tall and very shy, and when people stare, I curl my long neck down and try to look small. It doesn’t work. But long, long ago, there were animals much, much taller and longer than me. I might not even reach their knees! Let’s go and meet them. They won’t stare. They’ll be too busy eating.',
  'They’re called sauropods, the long-neck dinosaurs. They lived on every continent for more than a hundred million years. They had long necks, long tails, surprisingly little heads and four legs like tree trunks. And even though they were giant, they only ate plants. Gentle giants!',
  'Some sauropods, like Argentinosaurus and Patagotitan from South America, were the biggest animals ever to walk on land. They were longer than three school buses parked in a row and heavier than ten elephants, and the ground may have shaken a little when they walked! Only the biggest whales today are heavier.',
  'Brachiosaurus had longer front legs than back legs, so its body sloped up like a giraffe’s, and it held its head up high, about as high as a four-storey building, to reach the leaves at the tops of trees that other dinosaurs couldn’t. My kind of dinosaur!',
  'Diplodocus had a super long neck and an even longer, skinny tail, about 90 feet from nose to tail in all, longer than a tennis court. Some scientists think it could swish the thin tip of its tail so fast that it went crack, like a whip, maybe to talk or to warn others!',
  'Sauropods had little peg-shaped or spoon-shaped teeth for raking leaves off branches, like a comb. They didn’t chew. They just swallowed the leaves whole and let their giant tummies do the work for days. A big sauropod may have needed hundreds of pounds of plants every day!',
  'A neck that long could be very heavy, like holding a bridge out in front of you. But sauropod neck bones had air pockets inside, like birds’ bones, connected to their lungs, so their long necks were much lighter than they looked and they could breathe very well!',
  'Here’s a surprise: even the biggest sauropods laid eggs only about as big as a football. Mothers laid lots of them in nests in the ground. Babies hatched tiny, about the size of a cat, then grew and grew and grew, for years, until they were bigger than houses!',
  'Scientists have found long trails of sauropod footprints, side by side, all going the same way. They show that some sauropods walked together in groups, like a big family on a walk. Some trackways even have small footprints in the middle, as if the little ones were kept safe.',
  'Long necks helped them reach high places nobody else could reach. Being tall helped them, and it helps me too. I can see far, spot friends coming, and reach the very best leaves. Maybe being tall is good after all, {name}. I’m standing up tall, just like them, and I don’t mind who looks.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Stretch the giraffe. I’m very tall and very shy, and when people stare, I curl my long neck down and try to look small. It doesn’t work. My head ends up in a bush. But long, long ago, there were animals much, much taller and longer than me. I might not even reach their knees! Let’s go and meet them. They won’t stare. They’ll be far too busy eating.',
  'They’re called sauropods, the long-neck dinosaurs. They lived on every continent, including Antarctica, for more than a hundred million years. They had long necks, long tails, surprisingly little heads with small brains, and four legs like tree trunks. And even though they were giant, they only ate plants. Gentle giants!',
  'Some sauropods, like Argentinosaurus and Patagotitan from South America, were the biggest animals ever to walk on land. They were longer than three school buses parked in a row and heavier than ten elephants, and the ground may have shaken a little when they walked! Only the biggest whales today, floating in water, are heavier.',
  'Brachiosaurus had longer front legs than back legs, so its body sloped up like a giraffe’s, and it held its head up high, about as high as a four-storey building, to reach the leaves at the tops of trees that other dinosaurs couldn’t. That way, it didn’t have to share with shorter neighbours. My kind of dinosaur!',
  'Diplodocus had a super long neck and an even longer, skinny tail, about 90 feet from nose to tail in all, longer than a tennis court. Some scientists used computers to test it, and think it could swish the thin tip of its tail so fast that it broke the sound barrier and went crack, like a whip, maybe to talk or to warn others!',
  'Sauropods had little peg-shaped or spoon-shaped teeth for raking leaves off branches, like a comb. They didn’t chew. They just swallowed the leaves whole and let their giant tummies do the work, slowly, for days. A big sauropod may have needed hundreds of pounds of plants every day, and new teeth kept growing in to replace worn ones, some every month!',
  'A neck that long could be very heavy, like holding a bridge out in front of you. But sauropod neck bones were full of air pockets, connected to air sacs and their lungs, like birds’ bones. So their long necks were much lighter than they looked, and they could breathe very well, even with such long windpipes.',
  'Here’s a surprise: even the biggest sauropods laid eggs only about as big as a football. Mothers laid lots of them in shallow nests in the ground, sometimes in big nesting grounds with many families together. Babies hatched tiny, about the size of a cat, then grew and grew and grew, for years, until they were bigger than houses!',
  'Scientists have found long trails of sauropod footprints, side by side, all going the same way, pressed into ancient mud that turned to stone. They show that some sauropods walked together in groups, like a big family on a walk. Some trackways even have small footprints in the middle, as if the little ones were kept safe by the big ones.',
  'Long necks helped them reach high places nobody else could reach. Being tall helped them, and it helps me too. I can see far, spot friends coming, and reach the very best leaves to share. Maybe being tall is good after all, {name}. I’m standing up tall, just like them, and I don’t mind one bit who looks.',
];

export default {
  id: 'the-long-neck-dinosaurs',
  title: 'The Long-Neck Dinosaurs',
  mood: 'daytime',
  genre: 'learnDinosaurs',
  blurb:
    'Shy Stretch the giraffe meets dinosaurs even taller than he is: the gentle long-necked sauropods, the biggest animals ever to walk on land. {name} finds out about high-reaching Brachiosaurus, whip-tailed Diplodocus, swallowed-whole leaves, airy bones, football-sized eggs and families walking together.',
  lesson:
    'True facts: sauropods were long-necked, long-tailed, four-legged plant-eating dinosaurs found on every continent; Argentinosaurus and Patagotitan were the largest land animals ever; Brachiosaurus had longer front legs and held its head high; Diplodocus was about 90 feet long with a whip-like tail; sauropods swallowed leaves without chewing; air pockets lightened their bones; their eggs were about football-sized; trackways show some walked in herds.',
  artStyle:
    'Gentle, sunny science picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a prehistoric palette: fern green, tree-top green, warm sand, sky blue and soft earth brown, with a little footprint-trail border. Stretch is a very tall, gangly giraffe with soft caramel patches, big shy eyes and a neck that curls down when he is shy; he narrates from the side of each page, his head often poking in from the top. The pages show friendly giant sauropods in a fern-and-conifer forest, a giant Argentinosaurus beside three school buses, Brachiosaurus reaching treetops with Stretch beside it, Diplodocus swishing its long whip tail, sauropods raking leaves with peg teeth, a see-through neck showing light airy bones, a football-sized egg hatching a tiny baby, a trail of footprints with little ones in the middle, and Stretch standing tall among them. Peaceful and gentle.',
  scenes: [
    'Stretch the giraffe curling his neck shyly, then looking up and up at a giant long neck rising above the trees; the child pointing.',
    'A gentle herd of sauropods with long necks and tails in a fern forest, munching leaves.',
    'A giant Argentinosaurus beside three school buses in a row and ten little elephants, to show its size.',
    'A Brachiosaurus holding its head high in the treetops like a giraffe, with Stretch beside it reaching up too.',
    'A Diplodocus with its super long neck and swishy whip tail, a little crack mark at the tip; the child covering both ears and giggling.',
    'A sauropod raking leaves off a branch with little peg teeth and swallowing them whole.',
    'A see-through drawing of a long neck with light, airy bones like a bird’s; Stretch looking at his own neck.',
    'A football-sized egg in a sandy nest hatching a tiny baby sauropod, next to a giant grown-up foot.',
    'A long trail of footprints in mud, big ones on the outside and little ones in the middle; the herd walking away together.',
    'Stretch standing tall beside a friendly Brachiosaurus, both heads high in the sunshine, the child waving up at them.',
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
      ask: 'The Brachiosaurus can reach the very tops of the trees. What should {name} ask it to share: some juicy leaves, or a big pinecone?',
      options: [
        {
          icon: '🌿',
          label: 'Juicy leaves',
          line: '{name} asks for leaves. The Brachiosaurus drops down a big, leafy branch. Thank you!',
        },
        {
          icon: '🌲',
          label: 'A pinecone',
          line: '{name} asks for a pinecone. The Brachiosaurus nudges one down. Plop! Thank you!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'The long-neck family is going for a walk. Where should {name} walk: in the middle with the little ones, or up front with Stretch?',
      options: [
        {
          icon: '🥚',
          label: 'In the middle',
          line: '{name} walks in the middle with the little ones, safe and snug. Stomp, stomp.',
        },
        {
          icon: '🦒',
          label: 'Up front',
          line: '{name} walks up front with Stretch, leading the way. Stomp, stomp.',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['talks-to-reader', 'ask-why', 'you-can-be'],
} satisfies StarterStory;
