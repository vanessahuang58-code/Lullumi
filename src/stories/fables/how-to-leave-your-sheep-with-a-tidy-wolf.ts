import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Step 1: Sheep. Baa!',
  'Step 2: Wolf? Hmm.',
  'Tidy wolf. Sweep, sweep.',
  'Measure, measure. Hmm, {name}.',
  'Nice wolf? Maybe.',
  'A SALE!',
  'Mind the sheep, wolf!',
  'Empty field. Uh-oh.',
  'Neat tracks. Follow!',
  'Snip! One bald sheep.',
  'Wolfram! Oh, Mabbles.',
  'Clonk! Stuck.',
  'A tidy job!',
  'Cool sheep. Baa!',
  'Lock the gate, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Step 1: Get some sheep. Mabbles has twenty. She lives on a hill, and {name} helps her take care of them.',
  'Step 2: Look out for wolves! Here’s one now. His name is Wolfram. He looks very neat, and he has a duster.',
  'Step 3: Keep looking at him. But he doesn’t eat the sheep. He just cleans! Sweep, sweep. He puts them all in a row.',
  '{name} sees something funny. Wolfram measures how long their wool is. “I just like it,” he says, with a big smile. Hmm.',
  'Weeks go by. Wolfram finds the lost lambs. He folds up the blankets. “What a nice wolf,” says Mabbles.',
  'Step 6: Stay home! But there’s a big sale at the market. Mabbles loves a sale! Who will watch the sheep?',
  'Step 7: Do NOT ask the wolf! Oops. “You watch them, Wolfram!” says Mabbles. And off she goes with {name}.',
  'When they get back, there are no sheep! The field is very clean. There’s a note. “I’m gone, and I won’t be back. W.”',
  '{name} sees the sheep’s hoofprints. They’re all in a neat row! Only Wolfram would do that. Let’s follow them!',
  'They find a cave. The sheep are in there. Snip, snip! Wolfram is cutting off their wool to keep it! He did one already.',
  '“I trusted you!” says Mabbles. “But I’m a wolf,” says Wolfram. “I wanted this wool from the very first day.”',
  'Then he sees that the cart is messy. He has to stop and fix it! His head gets stuck in the ropes. Now they caught him!',
  '“You’re so good at cleaning,” says {name}. “And the market is a mess! You could clean it. They’ll pay you!” So Wolfram does.',
  'What about the sheep with no wool? It’s a hot day, and she’s nice and cool! The others want to be like her.',
  'Last step: Never leave your sheep with a wolf! Not even a very neat one.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Step 1: Get some sheep. Shepherd Mabbles Haggleby has twenty, up on Cobbleknock Hill. And here is {name}, the helper.',
  'Step 2: Watch out for wolves. Here is one. Wolfram Neatpaw has a combed tail and a feather duster in his belt.',
  'Step 3: Keep watching. Wolfram does not pounce. He sweeps the hill, straightens the daisies and lines the sheep up by size.',
  'Step 4: Notice odd things. {name} sees Wolfram measuring the wool on every sheep. “Just admiring,” says Wolfram, with a lot of teeth.',
  'Step 5: Wait. Weeks go by. Wolfram fetches lost lambs and folds the picnic rug. “What a nice wolf,” says Mabbles.',
  'Step 6: Hear some news. The Moon Market is having a Half-Price Saturday! Mabbles cannot say no to a bargain. Ever.',
  'Step 7: Do NOT leave your sheep with a wolf. “Wolfram, mind the sheep!” says Mabbles. Oh dear. Off goes Mabbles, with {name}.',
  'Back home, the field is empty and very, very tidy. There is a note: “Gone out. Back never. W.”',
  'But {name} spots a perfectly straight line of hoofprints, two by two, all the way to Bramble Wood. Too tidy!',
  'In a cave, the sheep stand in neat rows. Snip, snip! Wolfram has already cut the wool off one sheep, Woolsey.',
  '“I trusted you!” says Mabbles. “Yes,” says Wolfram. “But I am a wolf. I wanted this wool from the very first day.”',
  'Wolfram stops to straighten the hay cart’s harness and gets his head stuck in it. “If only you tidied for honest work,” sighs Mabbles.',
  '{name} has an idea. The Moon Market is a terrible mess. Wolfram could tidy it, for real pay! And he pulls the cart home.',
  'And Woolsey? It is a hot day. Woolsey is cool as a cucumber and very pleased. The other sheep stare at her.',
  'Last step: never leave your sheep with a wolf, however tidy. Mabbles buys a padlock for the gate. Half price, of course.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Step 1: Get some sheep. Shepherd Mabbles Haggleby has twenty, up on Cobbleknock Hill, plus big muddy boots and a coat full of bargains. And here is {name}, the best helper on the hill.',
  'Step 2: Watch out for wolves. Look, here is one now. Wolfram Neatpaw has a perfectly combed tail and a feather duster in his belt. He follows the flock. Mabbles watches him.',
  'Step 3: Keep watching. Wolfram does not pounce. Wolfram tidies. He sweeps the hill, straightens the daisies and lines up the sheep from biggest to smallest. Hmm.',
  'Step 4: Notice odd things. {name} spots Wolfram with a tape measure, measuring the wool on every sheep and writing numbers in a little book. “Just admiring,” says Wolfram, with a lot of teeth.',
  'Step 5: Wait and see. Weeks go by. Wolfram fetches lost lambs, untangles brambles and folds the picnic rug into perfect squares. “What a nice wolf,” says Mabbles. “I’ve quite stopped watching him.”',
  'Step 6: Hear some news. A poster! The Moon Market is having a Grand Half-Price Saturday! Mabbles already owns a half-price canoe paddle, an ironing board and six kettles. She cannot say no.',
  'Step 7: Whatever you do, do NOT leave your sheep with a wolf. “Wolfram, would you mind the sheep?” says Mabbles. Wolfram bows. “Leave everything to me.” And off goes Mabbles, with {name}.',
  'Step 8: Come home. Uh-oh. The field is empty. It has been swept. There is a note on the gate, written very neatly: “Gone out. Back never. Yours tidily, W.”',
  'Step 9: Look for clues. {name} spots a perfectly straight line of little hoofprints, two by two, all the way to Bramble Wood. “Nobody walks that neatly,” says {name}. “Except a tidy wolf.”',
  'Step 10: Peek. In a cave, the sheep stand in rows, waiting. A sign says WOLFRAM’S WOOL, OPENING SOON. Snip, snip! Wolfram has already given one sheep, Woolsey, a very neat haircut.',
  '“Wolfram! I trusted you!” cries Mabbles. Wolfram looks surprised. “Yes, you did. But I am a wolf. I wanted this wool from the very first day. Why do you think I measured it?”',
  'Wolfram grabs a sack of wool to run, but first he stops to straighten the harness on the hay cart. Of course he does. Clonk! His head is stuck. “If only you tidied for honest work,” sighs Mabbles.',
  'Step 13 was not in the plan. {name} says, “The Moon Market is the messiest place ever. Wolfram could tidy it, for real pay.” Wolfram’s ears go up. And since he is stuck, he pulls the cart home.',
  'And Woolsey? It is the hottest day of the year. Woolsey is as cool as a cucumber and very pleased. The other nineteen sheep stand around her, sweating and staring.',
  'Last step: never leave your sheep with a wolf, however tidy and polite. Wolfram tidies the Moon Market now, and it gleams. Mabbles buys a padlock for the gate. Half price, of course.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Step 1: Get some sheep. Shepherd Mabbles Haggleby has twenty, up on Cobbleknock Hill, plus big muddy boots and a long coat stuffed with bargains she did not need. And here is {name}, the best helper on the hill.',
  'Step 2: Watch out for wolves. Look, here is one now. Wolfram Neatpaw has a perfectly combed tail and a feather duster tucked in his belt. He follows the flock all day. Mabbles watches him all day.',
  'Step 3: Keep watching. Wolfram does not pounce. Wolfram tidies. He sweeps the hill, straightens the daisies, and lines up the sheep from biggest to smallest, like a row of fluffy teapots. Hmm.',
  'Step 4: Notice odd things. {name} spots Wolfram with a yellow tape measure, measuring the wool on every sheep and writing numbers in a tiny notebook. “Just admiring,” says Wolfram, with a smile that has a lot of teeth.',
  'Step 5: Wait and see. Weeks go by. Wolfram fetches lost lambs, untangles brambles and folds the picnic rug into perfect squares. “What a nice wolf,” says Mabbles. “Do you know, I’ve quite stopped watching him.”',
  'Step 6: Hear some news. A poster! The Moon Market is having a Grand Half-Price Saturday! Mabbles already owns a half-price canoe paddle, an ironing board and six kettles. She does not own a boat. She cannot say no.',
  'Step 7: Whatever you do, do NOT leave your sheep with a wolf. “Wolfram, would you mind the sheep?” says Mabbles. Wolfram bows very low. “Leave everything to me.” And off goes Mabbles to the market, with {name}.',
  'Step 8: Come home. Uh-oh. The field is empty. It has been swept, and the daisies are in rows. There is a note on the gate, written in very neat letters: “Gone out. Back never. Yours tidily, W.”',
  'Step 9: Look for clues. {name} spots a perfectly straight line of little hoofprints, two by two, marching all the way to Bramble Wood. “Nobody walks that neatly,” says {name}. “Nobody except a wolf who tidies.”',
  'Step 10: Peek. In a cave, the sheep stand in rows, waiting politely. A sign says WOLFRAM’S WOOL, OPENING SOON. Snip, snip! Wolfram has already given one sheep, Woolsey, a very neat, very short haircut.',
  '“Wolfram! I trusted you!” cries Mabbles. Wolfram looks honestly surprised. “Yes, you did. But I am a wolf. I wanted this wool from the very first day. Why do you think I kept measuring it?”',
  'Wolfram grabs a sack of wool to run, but first he stops to straighten the crooked harness on the hay cart. Of course he does. Clonk! Now his head is stuck in it. “If only you used that tidying for honest work,” sighs Mabbles.',
  'Step 13 was not in the plan. {name} says, “The Moon Market is the messiest place in the sky. Wolfram could tidy it, for real pay.” Wolfram’s ears go up. And since he is stuck anyway, he pulls the cart home.',
  'And Woolsey? It is the hottest day of the year. Woolsey is as cool as a cucumber and extremely pleased with herself. The other nineteen sheep stand around her in their thick coats, sweating and staring.',
  'Last step: never leave your sheep with a wolf, however tidy and polite. Wolfram tidies the Moon Market now, and it has never gleamed so much. Mabbles buys a padlock for the sheep gate. Half price, of course.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Step 1: Get some sheep. Shepherd Mabbles Haggleby has twenty, up on Cobbleknock Hill, plus big muddy boots and a long coat stuffed with bargains she did not need, like a half-price whisk. And here is {name}, the best helper on the hill.',
  'Step 2: Watch out for wolves. Look, here is one now. Wolfram Neatpaw is lean and grey, with a perfectly combed tail and a feather duster tucked in his belt. He follows the flock all day. Mabbles watches him all day.',
  'Step 3: Keep watching. Wolfram does not pounce. Wolfram tidies. He sweeps the hill, straightens the daisies, and lines up the sheep from biggest to smallest, like a row of fluffy teapots on a shelf. Hmm.',
  'Step 4: Notice odd things. {name} spots Wolfram with a yellow tape measure, measuring the wool on every single sheep and writing numbers in a tiny notebook. “Just admiring,” says Wolfram, with a smile that has a surprising number of teeth.',
  'Step 5: Wait and see. Weeks go by. Wolfram fetches lost lambs, untangles brambles and folds the picnic rug into perfect squares. “What a nice wolf,” says Mabbles, warmly. “Do you know, I’ve quite stopped watching him.” That is the wrong thing to stop.',
  'Step 6: Hear some news. A poster! The Moon Market is having a Grand Half-Price Saturday! Mabbles already owns a half-price canoe paddle, an ironing board and six kettles. She does not own a boat, or a seventh cup of tea. She cannot say no.',
  'Step 7: Whatever you do, do NOT leave your sheep with a wolf. “Wolfram, would you mind the sheep?” says Mabbles. Wolfram bows very low, so low his combed tail sticks up. “Leave everything to me.” And off goes Mabbles to the market, with {name}.',
  'Step 8: Come home. Uh-oh. The field is empty. It has been swept, and the daisies are standing in rows. There is a note pinned to the gate, written in very neat letters: “Gone out. Back never. Yours most tidily, W.”',
  'Step 9: Look for clues. {name} spots a perfectly straight line of little hoofprints, two by two, marching all the way to Bramble Wood like a dotted line on a map. “Nobody walks that neatly,” says {name}. “Nobody except a wolf who tidies.”',
  'Step 10: Peek, very quietly. In a cave, the sheep stand in rows, waiting politely. A sign says WOLFRAM’S WOOL, OPENING SOON. Snip, snip! Wolfram has already given one sheep, Woolsey, a very neat, very short, very surprising haircut.',
  '“Wolfram! I trusted you!” cries Mabbles. Wolfram looks honestly surprised. “Yes, you did. But I am a wolf, Mabbles. I wanted this wool from the very first day. Why do you think I kept measuring it?” Mabbles goes pink. He has a point.',
  'Wolfram grabs a sack of wool to run, but first he stops to straighten the crooked harness on the hay cart. Of course he does. Clonk! Now his head is stuck right in it. “If only you used all that tidying for honest work,” sighs Mabbles.',
  'Step 13 was not in the plan at all. {name} says, “The Moon Market is the messiest place in the sky. Wolfram could tidy it, for real pay.” Wolfram’s ears shoot up. And since he is stuck in the harness anyway, he pulls the cart home.',
  'And Woolsey? It is the hottest day of the whole year. Woolsey is as cool as a cucumber and extremely pleased with herself. The other nineteen sheep stand around her in their thick winter coats, sweating, puffing and staring.',
  'Last step: never leave your sheep with a wolf, however tidy and polite. Wolfram tidies the Moon Market now, and it has never gleamed so much. Mabbles buys a shiny padlock for the sheep gate, and gives the key to {name}. Half price, of course.',
];

export default {
  id: 'how-to-leave-your-sheep-with-a-tidy-wolf',
  title: 'How to Leave Your Sheep With a Very Tidy Wolf (Step One: Don’t)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'how-to',
  touches: ['talks-to-reader', 'oops-to-wow'],
  source: {
    tale: 'The Wolf and the Shepherd',
    origin: "Aesop's Fables (Townsend no. 211)",
  },
  blurb:
    'Wolfram Neatpaw sweeps the hill, folds the picnic rug and measures every sheep, just admiring. Shepherd Mabbles Haggleby cannot resist a half-price sale. {name} follows the tidiest trail in history, and finds a very surprised, very cool sheep.',
  lesson:
    'Don’t hand something precious to someone who has always wanted it, however nice they seem.',
  artStyle:
    'Crisp, playful risograph-style print in three inks (grass green, sunny tomato red and soft night blue) with bold flat shapes, misregistered edges and lots of little hand-lettered labels, like an instruction manual come to life: every page has a numbered step banner at the top. Cobbleknock Hill is a round green hill with stone walls; the Moon Market floats above it on a cloud with striped stalls; Bramble Wood is a tangle of dark loops. Shepherd Mabbles Haggleby is a tall, cheerful woman with frizzy ginger hair, huge muddy boots and a long brown coat with bargains poking out of it (a whisk, a canoe paddle, price tags fluttering everywhere). Wolfram Neatpaw is a lean, silvery-grey wolf with a perfectly combed, shiny tail, a feather duster tucked into his belt, a yellow tape measure round his neck and a smile with far too many teeth. Woolsey is a round, cheerful sheep who ends up shorn into a neat, tidy shape. Twenty fluffy sheep are drawn as round clouds with legs. The child helps in every scene.',
  scenes: [
    'Step 1 banner: Cobbleknock Hill with twenty cloud-round sheep; Mabbles in her bargain-stuffed coat with price tags fluttering; the child beside her with a crook.',
    'Step 2 banner: Wolfram peeping over a stone wall, tail perfectly combed, feather duster in his belt; Mabbles watching him through a half-price telescope.',
    'Step 3 banner: Wolfram sweeping the hill with a broom, daisies straightened, sheep lined up from biggest to smallest like teapots.',
    'Step 4 banner: Wolfram measuring a sheep’s wool with a yellow tape measure and writing in a tiny notebook; the child squinting at him; a too-toothy grin.',
    'Step 5 banner: Wolfram carrying a lost lamb and folding the picnic rug into perfect squares; Mabbles beaming; her telescope abandoned in the grass.',
    'Step 6 banner: a big poster of the floating Moon Market, GRAND HALF-PRICE SATURDAY; Mabbles’s eyes shining; six kettles poking out of her coat.',
    'Step 7 banner, with a big red DO NOT: Mabbles waving goodbye as she heads off with the child; Wolfram bowing very low, tail sticking up.',
    'Step 8 banner: the empty swept hill, daisies in rows, a neat note pinned to the gate; Mabbles and the child laden with bargains, mouths open.',
    'Step 9 banner: a perfectly straight dotted line of paired hoofprints marching over the hill into Bramble Wood; the child pointing.',
    'Step 10 banner: inside a cave the sheep stand in polite rows; a sign WOLFRAM’S WOOL, OPENING SOON; Woolsey freshly shorn into a neat shape; Wolfram holding shears.',
    'Mabbles with hands on hips; Wolfram shrugging, surprised, holding up his tape measure; his little notebook full of numbers.',
    'Wolfram stopping to straighten the hay-cart harness; a big CLONK; his head stuck through it; Mabbles sighing.',
    'A Step 13 banner that has been crossed out and handwritten in; the child explaining an idea; Wolfram pulling the hay cart home, ears up.',
    'Hot sun; shorn Woolsey looking cool and smug; nineteen woolly sheep sweating and staring at her.',
    'Last Step banner: the floating Moon Market gleaming, stalls neat, Wolfram dusting; Mabbles handing the child the key to a shiny padlock with a half-price tag.',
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
      ask: 'What bargain should {name} help Mabbles look for: a half-price trombone, or a half-price umbrella?',
      options: [
        {
          icon: '🎺',
          label: 'A trombone',
          line: '“A half-price trombone!” says Mabbles. “But who will mind the sheep?”',
        },
        {
          icon: '☂️',
          label: 'An umbrella',
          line: '“A half-price umbrella!” says Mabbles. “But who will mind the sheep?”',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} follow the neat tracks: tiptoe very quietly, or count the hoofprints out loud?',
      options: [
        {
          icon: '🤫',
          label: 'Tiptoe quietly',
          line: '{name} tiptoes along the tidy tracks, very quietly.',
        },
        {
          icon: '🔢',
          label: 'Count the hoofprints',
          line: '{name} counts the hoofprints: one, two, three… lots!',
        },
      ],
    },
  ],
} satisfies StarterStory;
