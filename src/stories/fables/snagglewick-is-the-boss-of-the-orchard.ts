import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! Mm-hm.',
  'Rattle, rattle! “Me!”',
  'Squeak! “No, me!”',
  '“Me!” “No, ME!”',
  'BONK! PLOP! Catch!',
  'CLACK, CLACK! “ORDER!”',
  '“Stand up straight!”',
  'SNAG! SNAG! Oops.',
  'SQUOOSH. Wobble!',
  'Plop, plop, plop!',
  'Sniff, sniff, {name}!',
  'Bubble, bubble. BLOP!',
  'Crunch! Pop! Mmm!',
  '“ALL of it!”',
  'Snagglewick… shh.',
  '“JAM!” Ha, ha!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! We’re on the moon, where things fall slowly. Ermentrude the hippo takes care of the fruit trees.',
  'Lady Rubiola is a tree with red pomegranates. They’re round fruits full of seeds. “I’m the prettiest tree!” she says.',
  'Sir Crunchley is an apple tree. He makes his apples shine. Squeak, squeak! “No, I’M the prettiest!” he says.',
  '“No, ME!” “No, ME!” The two trees are so mad that they shake and shake!',
  'BONK! PLOP! Their fruit falls off. But it falls so slowly! Ermentrude catches it in her big bowl.',
  'CLACK, CLACK! Up pops Snagglewick. He’s a small bush with blackberries and lots of prickles. “Stop it!” he yells.',
  '“I’m the boss!” he says. He tells everyone what to do. “Stand up straight! Have fewer seeds!” But nobody asked him!',
  'His prickles get stuck on everyone. SNAG! SNAG! He’s stuck on {name}’s sock too. Oops!',
  'What a mess! Ermentrude sits down to think. SQUOOSH! She’s so big that the little moon shakes!',
  'All the fruit bounces up. Then it comes down slowly. Plop, plop, plop! It all lands in her bowl.',
  '{name} smells it. “It smells so good all mixed up!” “Mm-hm,” says Ermentrude. “Let’s make jam!”',
  'They put it all in a big pot, and they cook it. Bubble, bubble… BLOP!',
  'Then they put the jam on toast. Crunch! Everyone gets some. It’s so good! Mmm!',
  '“So which fruit is the best?” asks {name}. The trees think about it. “ALL of them!” they say.',
  'Snagglewick wants to boss them again. But he stops. He gets his prickles out of {name}’s sock. Now he’s helping!',
  'Then a little flower pops up. “I’m the prettiest!” it says. Oh no, not again! “JAM!” they all yell.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! Welcome to the orchard on Slowdrop Moon, where everything falls slowly. Ermentrude the hippo is watering. SPLOSH. “Mm-hm.”',
  'Here is Lady Rubiola Seedsworth, a pomegranate tree with ruby fruits like lanterns. Rattle, rattle! “I am the prettiest tree!”',
  'Here is Sir Crunchley Pippington, an old apple tree, polishing his apples with a leaf. Squeak, squeak! “Nonsense. I am!”',
  '“Me!” “No, ME!” “ME, ME, ME!” The two trees shake their branches crossly. Ermentrude keeps watering. “Mm-hm.”',
  'BONK! An apple drops. PLOP! A pomegranate drops. They float down slowly, and Ermentrude catches them in her big bowl.',
  'CLACK, CLACK! A scruffy little bramble pops out of the hedge. “ORDER! How dare you squabble in front of ME!”',
  'This is Snagglewick. Nobody asked him, but he is the boss now. “You! Stand up straight! You! Fewer seeds!”',
  'He bosses so hard that he snags everything. SNAG! Leaves. SNAG! Ermentrude’s apron. SNAG! {name}’s sock. Oops.',
  '“I’m the best!” “I’m the boss!” What a muddle! Ermentrude sits down to think. SQUOOSH. The little moon wobbles.',
  'Everything bounces. Boing! Apples, pomegranates and blackberries float up… and drift slowly down. Plop, plop, plop! Right into the bowl.',
  '{name} sniffs the bowl. “Ooh. They smell best all mixed together!” Ermentrude nods. “Mm-hm. We’re in a jam. So, jam.”',
  'The big pot bubbles on the sun stove. Snagglewick tries very hard not to boss the pot. Bubble, bubble… BLOP!',
  'Crunch goes the toast. Pop go the pomegranate seeds. Squish goes the blackberry. Jam for everyone. Mmmmm!',
  '“So which fruit is the best?” asks {name}. The trees think hard. “ALL of them!” they laugh, together.',
  'Snagglewick opens his mouth to boss. Then he shuts it. The bramble unsnags {name}’s sock instead. “Mm-hm,” says Ermentrude. “Bossing doesn’t make you big.”',
  'Just then, a tiny daisy pops up. “Ahem! I am the prettiest flower in the—” “JAM!” everyone shouts.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! Welcome to the orchard on Slowdrop Moon, where everything falls slowly. Ermentrude Wallowmere, a huge, patient hippo, waters the trees with a can as big as a bath. SPLOSH. “Mm-hm.”',
  'Here is Lady Rubiola Seedsworth, a pomegranate tree whose ruby fruits hang like lanterns. She counts her seeds out loud all day. Rattle, rattle! “Six hundred and twelve! I am the prettiest tree!”',
  'And here is Sir Crunchley Pippington, a round old apple tree with a bird’s nest on top. He polishes his apples with a leaf. Squeak, squeak! “Nonsense, madam. I am!”',
  '“Me!” “No, ME!” “ME, ME, ME!” The two trees shake their branches crossly at each other, harder and harder. Leaves fly everywhere. Ermentrude keeps on watering. SPLOSH. “Mm-hm.”',
  'BONK! An apple drops. PLOP! A pomegranate drops. On Slowdrop Moon they float down slowly, like bubbles, and Ermentrude catches every one in her big blue bowl.',
  'CLACK, CLACK! A scruffy little bramble pops out of the hedge, clacking two acorn cups. He has one blackberry for a nose. “ORDER! How dare you squabble in front of ME!”',
  'This is Snagglewick. Nobody asked him to be in charge, but he is in charge now. “You! Stand up straight! You! Fewer seeds! Hippo! Water more quietly!”',
  'He bosses so hard that his prickles snag everything. SNAG! Leaves. SNAG! Ermentrude’s apron. SNAG! {name}’s sock. Soon everybody is tied together in one big prickly tangle. Oops.',
  '“I’m the prettiest!” “I’m the prettiest!” “I’m the BOSS!” What a muddle! Ermentrude sits down to think. SQUOOSH. The whole little moon wobbles like a jelly.',
  'Everything bounces. Boing! Apples, pomegranates and Snagglewick’s blackberries all float up into the sky… then drift slowly, slowly down. Plop, plop, plop! Right into the big blue bowl.',
  '{name} sniffs the bowl and smiles. “Ooh. They smell best all mixed together!” Ermentrude looks at the bowl. She looks at the tangle. “Mm-hm. We’re in a jam. So, jam.”',
  'The big pot bubbles on the sun stove. Everyone waits. Snagglewick tries very hard not to boss the pot. His prickles twitch. Bubble, bubble… BLOP! Ready.',
  'Crunch goes the toast. Pop go the tangy pomegranate seeds. Squish goes the purple blackberry. Everyone gets a slice, even the bird in the nest. Mmmmm!',
  '“So which fruit is the best?” asks {name}. The trees think very hard. Rubiola counts. Crunchley polishes. Then they both laugh. “ALL of them, together!”',
  'Snagglewick opens his mouth to boss. Then he shuts it again. The bramble quietly unsnags {name}’s sock instead. “Mm-hm,” says Ermentrude. “You don’t need to be bossy to be big.”',
  'Just then, a tiny daisy pops up at their feet. “Ahem! Everyone look at me! I am the prettiest flower in the whole—” “JAM!” everyone shouts, and laughs.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! Welcome to the orchard on Slowdrop Moon, a moon so small that everything falls slowly. Ermentrude Wallowmere, a huge, patient hippo, waters the trees with a can as big as a bath. SPLOSH. “Mm-hm.”',
  'Here is Lady Rubiola Seedsworth, a pomegranate tree whose ruby fruits hang like lanterns. She counts her seeds out loud all day long. Rattle, rattle! “Six hundred and twelve! Clearly, I am the prettiest tree!”',
  'And here is Sir Crunchley Pippington, a round old apple tree with a bird’s nest on top like a hairdo. He polishes his apples with a leaf. Squeak, squeak! “Nonsense, madam. I am!”',
  '“Me!” “No, ME!” “ME, ME, ME!” The two trees shake their branches crossly at each other, harder and harder. Leaves fly everywhere. One lands on Ermentrude’s nose. She keeps watering. “Mm-hm.”',
  'BONK! An apple drops. PLOP! A pomegranate drops. But on Slowdrop Moon they float down slowly, like soap bubbles, and Ermentrude catches every single one in her big blue bowl.',
  'CLACK, CLACK! A scruffy little bramble pops out of the hedge, clacking two acorn cups. He has one fat blackberry for a nose. “ORDER! ORDER! How dare you squabble in front of ME!”',
  'This is Snagglewick. Nobody asked him to be in charge, but he has decided he is. “You! Stand up straight! You! Fewer seeds! And you, hippo! Water more quietly!”',
  'He bosses so hard that his prickles snag everything nearby. SNAG! Leaves. SNAG! Ermentrude’s apron. SNAG! {name}’s sock. Soon everybody is tied together in one big, prickly, wriggly tangle. Oops.',
  '“I’m the prettiest!” “No, I’m the prettiest!” “And I’m the BOSS!” What a muddle! Ermentrude sits down to think about it. SQUOOSH. The whole little moon wobbles like a jelly.',
  'Everything bounces. Boing! Boing! Apples, pomegranates and Snagglewick’s blackberries all float up into the sky… then drift slowly, slowly down again. Plop, plop, plop! Right into the big blue bowl.',
  '{name} sniffs the bowl and smiles. “Ooh. They smell best all mixed together!” Ermentrude looks at the bowl. She looks at the prickly tangle. She nods slowly. “Mm-hm. We’re in a jam. So, jam.”',
  'The big pot bubbles on the sun stove. Everyone waits. And waits. Snagglewick tries very, very hard not to boss the pot. His prickles twitch. His nose wobbles. Bubble, bubble… BLOP! Ready.',
  'Crunch goes the toast. Pop go the tangy pomegranate seeds. Squish goes the purple blackberry. Everyone gets a slice, even the little bird in Crunchley’s nest. Mmmmm! It tastes like a party.',
  '“So which fruit is the best?” asks {name}. The trees think very hard. Rubiola counts her seeds. Crunchley polishes an apple. Then they look at each other and laugh. “ALL of them, together!”',
  'Snagglewick opens his mouth to boss. Then he shuts it again. Instead, the bramble quietly unsnags {name}’s sock and hands it back. “Mm-hm,” says Ermentrude. “You don’t need to be bossy to be big.”',
  'Just then, a tiny daisy pops up between their feet. “Ahem! Everybody look at me! I am the prettiest flower in the whole entire—” “JAM!” everyone shouts, and they all fall about laughing.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! Welcome to the orchard on Slowdrop Moon, a moon so small and light that everything falls slowly. Ermentrude Wallowmere, a huge, patient hippo in a flowerpot apron, waters the trees with a can as big as a bath. SPLOSH. “Mm-hm.”',
  'Here is Lady Rubiola Seedsworth, a pomegranate tree whose ruby fruits hang like little lanterns. She counts her seeds out loud all day long, and never loses count. Rattle, rattle! “Six hundred and twelve! Clearly, I am the prettiest tree!”',
  'And here is Sir Crunchley Pippington, a round old apple tree with a bird’s nest on top like a hairdo. He polishes his apples with a leaf until they squeak. Squeak, squeak! “Nonsense, madam. Clearly, I am!”',
  '“Me!” “No, ME!” “ME, ME, ME!” The two trees shake their branches crossly at each other, harder and harder. Leaves fly everywhere. One lands on Ermentrude’s nose. She just keeps on watering. SPLOSH. “Mm-hm.”',
  'BONK! An apple drops. PLOP! A pomegranate drops. But on Slowdrop Moon they float down slowly, like soap bubbles, and Ermentrude catches every single one in her big blue bowl without even looking up.',
  'CLACK, CLACK! A scruffy little bramble pops out of the hedge, clacking two acorn cups together. He has one fat blackberry for a nose and prickles sticking out everywhere. “ORDER! ORDER! How dare you squabble in front of ME!”',
  'This is Snagglewick. Nobody asked him to be in charge, but he has decided he is, and that is that. “You! Stand up straight! You! Fewer seeds! And you, hippo! Water more quietly, please!”',
  'He bosses so hard, waving his prickly arms, that he snags everything nearby. SNAG! Leaves. SNAG! Ermentrude’s apron. SNAG! {name}’s sock. Soon everybody is tied together in one big, prickly, wriggly tangle. Oops.',
  '“I’m the prettiest!” “No, I’m the prettiest!” “And I’m the BOSS of both of you!” What a muddle! Ermentrude sits down to think about it. SQUOOSH. The whole little moon wobbles like a jelly on a plate.',
  'Everything bounces. Boing! Boing! The tangle springs loose. Apples, pomegranates and Snagglewick’s blackberries all float up into the starry sky… then drift slowly, slowly down again. Plop, plop, plop! Right into the big blue bowl.',
  '{name} sniffs the bowl and smiles. “Ooh. They smell best all mixed up together!” Ermentrude looks at the bowl. She looks at the grumpy trees and the bramble. She nods, very slowly. “Mm-hm. We’re in a jam. So, jam.”',
  'The big pot bubbles on the sun stove. Everyone waits. And waits. Snagglewick tries very, very hard not to boss the pot. His prickles twitch. His blackberry nose wobbles. He sits on his hands. Bubble, bubble… BLOP! Ready.',
  'Crunch goes the toast. Pop go the tangy pomegranate seeds. Squish goes the purple blackberry. Everyone gets a slice, even the little bird in Crunchley’s nest. Mmmmm! It tastes like a birthday party in your mouth.',
  '“So which fruit is the best?” asks {name}. The trees think very hard. Rubiola counts her seeds. Crunchley polishes an apple. Then they look at each other, a bit pink, and laugh. “ALL of them, together! Obviously!”',
  'Snagglewick opens his mouth to boss. Then he shuts it again. Instead, the bramble quietly unsnags {name}’s sock and hands it back, with a blackberry on top. “Mm-hm,” says Ermentrude. “You don’t need to be bossy to be big.”',
  'Just then, a tiny daisy pops up between their feet. “Ahem! Everybody look at me! I am the prettiest flower in the whole entire orchard, and—” “JAM!” everyone shouts, and they all fall about laughing, even the daisy.',
];

export default {
  id: 'snagglewick-is-the-boss-of-the-orchard',
  title: 'Snagglewick Is the Boss of the Orchard (Nobody Asked)',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'mischief',
  touches: ['cheeky-and-patient', 'oops-to-wow', 'silly-food'],
  source: {
    tale: 'The Pomegranate, Apple-Tree, and Bramble',
    origin: "Aesop's Fables (Townsend no. 26)",
  },
  blurb:
    'A pomegranate tree and an apple tree squabble over who is prettiest, until a tiny bramble pops out of the hedge and declares himself the boss. SNAG! Now everybody, {name} included, is in a jam.',
  lesson: 'Squabbling over who is best is silly, and bossing others doesn’t make you big.',
  artStyle:
    'Bouncy, cheeky picture-book art in bright cut paper and gouache with crayon scribbles for every sound: a tiny round moon with a curved horizon, a little orchard of two trees and a prickly hedge, a striped ringed planet in a mint-green sky, and fruit that drifts down slowly with dotted float lines. Palette of ruby red, apple green, blackberry purple and sunny yellow. Lady Rubiola Seedsworth is a tall, elegant pomegranate tree with a curly trunk and ruby fruits hanging like lanterns, a small open fruit always showing her seeds. Sir Crunchley Pippington is a short, round old apple tree with a messy bird’s nest on top like a hairdo (a tiny blue bird lives in it) and one leaf he uses like a hanky to polish apples. Snagglewick is a scruffy knee-high bramble with twiggy prickly arms, two acorn cups he clacks together, and one fat shiny blackberry for a nose. Ermentrude Wallowmere is an enormous grey-violet hippo in a terracotta flowerpot-print apron, with a watering can as big as a bath and a big blue bowl; she is always calm, with half-closed eyes. The child wears one striped sock that gets snagged and comes back with a blackberry on it.',
  scenes: [
    'Slowdrop Moon’s tiny orchard under a ringed planet; the child waving; Ermentrude the huge hippo watering with a bath-sized can, SPLOSH.',
    'Lady Rubiola the pomegranate tree rattling her ruby lantern fruits, counting seeds, very proud.',
    'Sir Crunchley the round apple tree polishing an apple with a leaf, the little bird peeking out of his nest hairdo.',
    'The two trees shaking branches at each other, leaves flying, one leaf landing on Ermentrude’s calm nose.',
    'An apple and a pomegranate drifting down slowly like bubbles; Ermentrude catching them in the blue bowl without looking.',
    'Snagglewick bursting out of the hedge, clacking acorn cups, blackberry nose shining, shouting ORDER.',
    'Snagglewick pointing his prickly arms at everyone, bossing; the trees and the hippo staring at him.',
    'A great prickly tangle: leaves, Ermentrude’s apron and the child’s striped sock all snagged on the bramble.',
    'Everyone shouting in the tangle; Ermentrude sitting down, SQUOOSH, the little moon wobbling like a jelly.',
    'Apples, pomegranates and blackberries floating up into the sky and drifting down into the blue bowl.',
    'The child sniffing the bowl of mixed fruit; Ermentrude nodding slowly.',
    'A big pot bubbling on a stove warmed by a sunbeam; Snagglewick sitting on his hands so as not to boss it.',
    'Everyone eating three-fruit jam on toast, even the tiny bird in the nest, purple smiles all round.',
    'The two trees laughing together, a bit pink, as the child asks which fruit is best.',
    'Snagglewick handing back the child’s striped sock with a blackberry on top; Ermentrude smiling.',
    'A tiny proud daisy popping up to show off, and everyone shouting JAM and falling about laughing, the daisy too.',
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
      ask: 'Snagglewick says he is the boss. What should {name} say: “Who made you boss?” or “Let’s all calm down”?',
      options: [
        {
          icon: '🤨',
          label: 'Who made you boss?',
          line: '“Who made you boss?” asks {name}. But Snagglewick is too busy bossing.',
        },
        {
          icon: '🫧',
          label: 'Let’s all calm down',
          line: '“Let’s all calm down,” says {name}. But nobody is listening.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Jam time! How should {name} help Ermentrude: stir the pot, or butter the toast?',
      options: [
        {
          icon: '🥄',
          label: 'Stir the pot',
          line: '{name} stirs the pot round and round. Swish, swish!',
        },
        {
          icon: '🍞',
          label: 'Butter the toast',
          line: '{name} butters the toast. Scrape, scrape!',
        },
      ],
    },
  ],
} satisfies StarterStory;
