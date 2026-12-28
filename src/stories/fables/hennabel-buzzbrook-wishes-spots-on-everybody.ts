import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Honey, {name}! Neat!',
  'Slurp! BZZZ!',
  'Slurp! BZZZ! BZZZ!',
  'Up, up, up!',
  'Hello, Postmaster Moose.',
  '“Spots for everybody!”',
  'Stamp! Zoom!',
  'Pop! Pop! Spots!',
  '“I take it back.”',
  'Hover… one, two, three!',
  '“Who’s there?”',
  'Rinky! Sorry!',
  'Hover… one, two, three!',
  'Scrub, scrub! Shiny!',
  'CRASH! Hover… three!',
  'Cake, {name}! Yum!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hennabel is a bee. She sells honey at the market. She puts her jars in a neat row, and {name} watches.',
  'A paw comes out from under the table. Dip, slurp! It takes some honey! BZZZ! Hennabel is mad.',
  'Here’s the paw again. Slurp! Who is it? Hennabel can’t see. BZZZ! She gets madder and madder.',
  'Hennabel takes a jar of honey and flies up, up, up. There’s a post office in the stars. It sends wishes!',
  'Mossgrove the moose works there. “Is that honey for me? How kind!” he says. “What do you want to send?”',
  '“I want to send a wish!” says Hennabel. “Give itchy spots to ANYONE who touches my honey!”',
  'Stamp! The wish turns into a paper plane. It flies down to the market. Then it turns around!',
  'It lands on Hennabel! Pop, pop! Now she has itchy spots! That’s because she touches her honey more than anyone.',
  '“Take it back!” says {name}. “I take it back,” says Hennabel. “That was a mean wish.” The spots go away.',
  '“When I feel mad, I stop and count,” says the moose. “One, two, three. You can do it too.”',
  'Hennabel counts. One, two, three. Now she isn’t so mad. “Who’s under my table, please?” she asks.',
  'Out comes Rinky. He’s a little raccoon. “I’m sorry! I wanted honey for my mum’s cake. But I have no money.”',
  'Hennabel starts to get mad again. So she counts. One, two, three. “You can help me, and I’ll give you a jar,” she says.',
  'Raccoons love to wash things! Rinky washes all the sticky jars. Scrub, scrub! They’re so shiny.',
  'CRASH! The moose bumps into the jars, and they fall over. Is Hennabel mad? She counts. One, two, three.',
  'Now they all eat honey cake. {name} gets some too! One jar isn’t in the row. Hennabel leaves it like that.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At Hollyhock Market, Hennabel Buzzbrook the bee keeps her honey jars in perfect rows. {name} watches Hennabel straighten them. Pat, pat.',
  'Then a paw sneaks from under the tablecloth. Dip! Slurp! The Clover jar goes crooked. BZZZ! Hennabel is cross and hot.',
  'Another dip! Another slurp! Hennabel buzzes in angry circles, but she can’t see who it is. She gets crosser and crosser.',
  'So she grabs her best jar of Starbloom honey and zooms up the Moonbeam Steps to the Star Post Office.',
  'There sits Postmaster Mossgrove, a gentle moose with stamps stuck on his antlers. “A present? How kind! What shall I post?”',
  '“A wish!” says Hennabel. “Itchy purple spots on ANYONE who touches my honey!” The moose frowns. “Wishes come home, you know.”',
  'STAMP! The wish folds into a paper plane. Down it zooms. It circles the stall. Then it loops round…',
  '…and lands on Hennabel! Who touches her honey most of all? She does! Pop! Pop! Pop! Itchy purple spots, all over.',
  'The moose clops down. “Mean wishes find their way home.” “Take it back!” says {name}. “I take it back,” says Hennabel.',
  '“When I’m buzzy-cross and hot, I hover, hover on the spot,” sings the moose. “Count your stripes, one, two, three.”',
  'Hennabel hovers and counts her stripes. One, two, three. Then she asks, “Who is under my table, please?”',
  'Out crawls Rinky, a raccoon cub. “Sorry! I was tasting for the best honey for Mum’s cake. I had no coins.”',
  '“You could have ASKED!” The cross feeling is back. Hennabel hovers. One, two, three. “Would you like to earn a jar?”',
  'Raccoons love washing things. Rinky washes every sticky jar, every sticky shelf and Hennabel’s sticky feet. Scrub, scrub. Shiny!',
  'CRASH! The moose’s antlers knock the row over! Hennabel sings by herself: “I count my stripes, one, two, three…” “THAT’S ME!”',
  'Then everyone eats honey cake for Rinky’s mum. Hennabel leaves one jar crooked, on purpose. A slice for {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At Hollyhock Market, Hennabel Buzzbrook the bee keeps her honey jars in perfect rows: Acacia, Bramble, Clover. All day she pats them straight with sticky feet. {name} watches. Pat, pat.',
  'Then a paw sneaks out from under the tablecloth. Dip! Slurp! The Clover jar goes crooked. BZZZ! Hennabel feels cross and hot, from stinger to wings.',
  'Another dip! Another slurp! Now Bramble is crooked too. Hennabel buzzes in angry circles, but whoever it is hides too fast. She gets crosser and crosser and CROSSER.',
  'So she grabs her very best jar of Starbloom honey and zooms up the Moonbeam Steps, past the clouds, to the Star Post Office at the top of the sky.',
  'There sits Postmaster Mossgrove, a huge, gentle moose with stamps stuck all over his antlers. He sniffs the honey. “A present? How kind! What would you like me to post?”',
  '“A wish!” says Hennabel. “Itchy purple spots on ANYONE who touches my honey!” The moose frowns. “Hmm. Wishes always come home to the sender, you know.”',
  'STAMP! The wish folds itself into a paper plane. Down, down it zooms to the market. It circles the honey stall once. Twice. Then it loops round, looking for honey-touchers…',
  '{name} sees it coming. “Hennabel, you touch your honey more than anyone!” Too late. It lands right on Hennabel. Pop! Pop! Pop! Itchy purple spots, all over.',
  'The moose clops down the steps. “A mean wish always finds its way home,” he says gently. “Take it back!” says {name}. “I take it back,” says Hennabel. “Sorry.”',
  'The spots fade, pop, pop. But the cross feeling buzzes back. The moose sings, “When I’m buzzy-cross and hot, I hover, hover on the spot. I count my stripes, one, two, three…”',
  '“…and ask before I sting. That’s me!” Hennabel hovers. She counts her stripes. She takes a breath. Then she asks, kindly, “Who is under my table, please?”',
  'Out crawls Rinky, a raccoon cub with honey on his nose. “Sorry! I was tasting for the best honey for Mum’s birthday cake. I had no coins.”',
  '“You could have ASKED!” buzzes Hennabel. Uh-oh. The cross feeling is back. So she hovers on the spot. One, two, three. Then she says, “Would you like to earn a jar?”',
  'Raccoons love washing things. Rinky washes every sticky jar, every sticky shelf and even Hennabel’s sticky feet. Scrub, scrub, scrub. The whole stall shines like the moon.',
  'CRASH! The moose’s antlers knock the whole row over! Hennabel feels hot. Then she sings all by herself, “I count my stripes, one, two, three…” Everybody shouts, “THAT’S ME!”',
  'Then everyone shares honey cake with Rinky’s mum. Hennabel leaves one jar a little bit crooked, on purpose, just to practise. And a big sticky slice goes to {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At Hollyhock Market, Hennabel Buzzbrook the bee keeps her honey jars in perfect rows: Acacia, Bramble, Clover, Dandelion. All day long she pats them straight with her sticky feet. {name} watches. Pat, pat, pat.',
  'Then a paw sneaks out from under the tablecloth. Dip! Slurp! The Clover jar goes crooked. BZZZ! Hennabel feels cross and hot, from the tip of her stinger to her wings.',
  'Another dip! Another slurp! Now Bramble is crooked too, and so is Dandelion. Hennabel buzzes in angry circles, but whoever it is hides too fast. She gets crosser and crosser and CROSSER.',
  'So she grabs her very best jar of Starbloom honey and zooms up the Moonbeam Steps, past the fluffy clouds, all the way to the Star Post Office at the very top of the sky.',
  'There sits Postmaster Mossgrove, a huge, gentle moose with stamps stuck all over his antlers and a sack of starlight letters. “A present? How kind! What would you like me to post?”',
  '“A wish!” says Hennabel. “Itchy purple spots on ANYONE who touches my honey!” The moose frowns and scratches an antler. “Hmm. Wishes always come home to the sender, you know. Are you quite sure?”',
  'STAMP! The wish folds itself into a paper plane. Down, down, down it zooms to the market. It circles the honey stall once. Twice. Then it loops round, looking for the biggest honey-toucher of all…',
  '{name} sees it coming and gasps. “Hennabel, you touch your honey more than anyone!” Too late. The wish lands right on Hennabel. Pop! Pop! Pop! Itchy purple spots, all over her fuzzy stripes.',
  'The moose clops down the Moonbeam Steps. “A mean wish always finds its way home,” he says gently. “Can Hennabel take it back?” asks {name}. “I take it back,” says Hennabel, scratching. “Sorry.”',
  'The spots fade away, pop, pop, pop. But the cross feeling buzzes back. So the moose sings a little song: “When I’m buzzy-cross and hot, I hover, hover on the spot. I count my stripes, one, two, three…”',
  '“…and ask before I sting. That’s me!” Hennabel tries it. She hovers. She counts her stripes. One, two, three. She takes a slow breath. Then she asks, kindly, “Who is under my table, please?”',
  'Out crawls Rinky, a raccoon cub with honey on his nose. “Sorry! I was tasting to find the very best honey for Mum’s birthday cake. But I had no coins, and I was shy.”',
  '“You could have ASKED!” buzzes Hennabel. Uh-oh. The cross feeling is back, hot and fizzy. So she hovers on the spot. One, two, three. Then she says, “Would you like to earn a jar?”',
  'Raccoons love washing things. Rinky washes every sticky jar, every sticky shelf and even Hennabel’s sticky feet. Scrub, scrub, scrub. Soon the whole stall shines like the moon, and so does Rinky.',
  'CRASH! The moose turns round, and his antlers knock the whole row over! Hennabel feels hot. Then she sings all by herself, “I count my stripes, one, two, three…” Everybody shouts, “THAT’S ME!”',
  'Then everyone shares a honey birthday cake with Rinky’s mum. Hennabel leaves one jar a little bit crooked, on purpose, just to practise. And a big sticky slice goes to {name}. Buzz-yum!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At Hollyhock Market, Hennabel Buzzbrook the bee keeps her honey jars in perfect rows: Acacia, Bramble, Clover, Dandelion. All day long she pats them straight and dabs their labels with her sticky feet. {name} watches. Pat, pat, pat.',
  'Then a furry paw sneaks out from under the tablecloth. Dip! Slurp! The Clover jar goes crooked. BZZZ! Hennabel feels cross and hot, from the tip of her stinger to her wings, like a kettle about to whistle.',
  'Another dip! Another slurp! Now Bramble is crooked too, and so is Dandelion. Hennabel buzzes in angry circles, but whoever it is hides much too fast. She gets crosser and crosser and CROSSER, until her antennae fizz.',
  'So she grabs her very best jar of Starbloom honey and zooms up the Moonbeam Steps, past the fluffy clouds and the sleepy daytime stars, all the way to the Star Post Office at the very top of the sky.',
  'There sits Postmaster Mossgrove, a huge, gentle moose with stamps stuck all over his antlers and a sack of starlight letters. He sniffs the honey happily. “A present? How kind! What would you like me to post today?”',
  '“A wish!” says Hennabel. “Itchy purple spots on ANYONE who touches my honey!” The moose frowns and scratches an antler. “Hmm. Wishes always come home to the sender, you know, like letters with no stamp. Are you quite sure?”',
  'STAMP! The wish folds itself into a paper plane. Down, down, down it zooms to the market. It circles the honey stall once. Twice. Three times. Then it loops round, looking for the biggest honey-toucher of all…',
  '{name} sees it coming and gasps. “Hennabel, you touch your honey more than anyone!” Too late. The wish lands right on Hennabel’s nose. Pop! Pop! Pop! Itchy purple spots, all over her fuzzy stripes. Scratch, scratch, scratch.',
  'The moose clops down the Moonbeam Steps, very carefully. “A mean wish always finds its way home,” he says gently. “Can Hennabel take it back?” asks {name}. “I take it back,” says Hennabel, scratching. “I’m sorry.”',
  'The spots fade away, pop, pop, pop. But the cross feeling buzzes back. So the moose sings a little song: “When I’m buzzy-cross and hot, I hover, hover on the spot. I count my stripes, one, two, three…”',
  '“…and ask before I sting. That’s me!” Hennabel tries it. She hovers. She counts her stripes, one, two, three. She takes a slow, deep breath. Then she asks, kindly, “Who is under my table, please? You can come out.”',
  'Out crawls Rinky, a raccoon cub with honey on his nose. “Sorry! I was tasting to find the very best honey for Mum’s birthday cake. But I had no coins, and I was much too shy to ask.”',
  '“You could have ASKED!” buzzes Hennabel. Uh-oh. The cross feeling is back, hot and fizzy. So she hovers on the spot and counts her stripes. One, two, three. Then she says, “Would you like to earn a jar instead?”',
  'Raccoons love washing things. Rinky washes every sticky jar, every sticky shelf, every sticky label and even Hennabel’s sticky feet. Scrub, scrub, scrub. Soon the whole stall shines like the moon, and so does a very proud Rinky.',
  'CRASH! The moose turns round, and his big antlers knock the whole row over! Jars roll everywhere. Hennabel feels hot. Then she sings all by herself, “I count my stripes, one, two, three…” Everybody shouts, “THAT’S ME!”',
  'Then everyone shares a honey birthday cake with Rinky’s mum. Hennabel leaves one jar a little bit crooked, on purpose, just to practise. Not one spot. And a big sticky slice goes to {name}. Buzz-yum!',
];

export default {
  id: 'hennabel-buzzbrook-wishes-spots-on-everybody',
  title: 'Hennabel Buzzbrook Wishes Spots on Everybody (Including Hennabel)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'feelings-song',
  touches: ['feelings-strategy', 'grumpy-heart'],
  source: { tale: 'The Bee and Jupiter', origin: 'Aesop’s Fables (Townsend no. 115)' },
  blurb:
    'Somebody keeps dipping a paw in Hennabel the bee’s perfectly tidy honey jars, so she posts a wish to the sky: itchy purple spots on ANYONE who touches her honey. {name} spots the problem a second too late. Guess who touches Hennabel’s honey most?',
  lesson: 'A mean wish for someone else usually comes home to you, so ask before you sting.',
  artStyle:
    'Warm, sunny cut-paper collage with visible paper edges, honeycomb-patterned papers and soft pencil details: Hollyhock Market with striped awnings, tall pink hollyhocks and a honey stall with a checked tablecloth; the Moonbeam Steps as a pale golden staircase of light climbing past fluffy clouds and daytime stars to a little round Star Post Office with a moon-shaped postbox. Palette of honey amber, buttercup yellow, sky blue, hollyhock pink and, for the spots, a bright friendly purple. Hennabel Buzzbrook is a plump, fuzzy bumblebee with neat black-and-gold stripes, clear sparkly wings, curly antennae that fizz into zigzags when she is cross, and a tiny striped apron; her six feet always look a little sticky. Postmaster Mossgrove is a huge, gentle brown moose with a soft nose, a blue postmaster’s satchel of glowing starlight letters and wide antlers covered in colorful stamps. Rinky is a small grey raccoon cub with a black mask, a ringed tail and a blob of honey on his nose. The honey jars have round handwritten labels: Acacia, Bramble, Clover, Dandelion, Starbloom.',
  scenes: [
    'Hollyhock Market: Hennabel patting her honey jars into perfect rows with sticky feet; the child watching.',
    'A furry paw sneaking out from under the checked tablecloth and dipping into the Clover jar; Hennabel’s antennae zigzagging.',
    'Hennabel buzzing in angry circles above crooked jars; a striped tail just vanishing under the tablecloth.',
    'Hennabel zooming up the golden Moonbeam Steps with a jar of Starbloom honey, past clouds and daytime stars.',
    'The Star Post Office: Postmaster Mossgrove the moose, antlers covered in stamps, delighted with the honey.',
    'Hennabel making her wish with a fierce face; the moose frowning and scratching an antler.',
    'The wish as a folded paper plane zooming down to the market and looping round the stall.',
    'The child gasping and pointing; the paper plane landing on Hennabel; purple spots popping all over her stripes.',
    'The moose clopping carefully down the steps; Hennabel, spotty and scratching, saying sorry.',
    'The spots fading; the moose singing, swaying, with music notes; Hennabel hovering and counting her stripes.',
    'Hennabel hovering politely by the tablecloth; the child about to help peek underneath.',
    'Rinky the raccoon cub crawling out with honey on his nose, looking very shy.',
    'Hennabel hovering on the spot, counting on her feet, then offering Rinky a deal.',
    'Rinky happily scrubbing jars, shelves and Hennabel’s feet in a tub of bubbles; the stall shining.',
    'The moose turning round and his antlers knocking over every jar; Hennabel singing; everyone shouting THAT’S ME!',
    'A honey birthday cake shared with Rinky’s mum; one jar left crooked on purpose; a sticky slice for the child.',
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
      ask: 'What should {name} tell Hennabel: “Wait, think first!” or “Is that kind?”',
      options: [
        {
          icon: '✋',
          label: 'Wait, think first!',
          line: '“Wait, think first!” says {name}. But Hennabel is too cross to listen.',
        },
        {
          icon: '💛',
          label: 'Is that kind?',
          line: '“Is that kind?” asks {name}. But Hennabel is too cross to listen.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'How should {name} help find out who is under the table: lift the tablecloth, or knock on the table?',
      options: [
        {
          icon: '👀',
          label: 'Lift the tablecloth',
          line: '{name} lifts the corner of the tablecloth, very gently.',
        },
        {
          icon: '✊',
          label: 'Knock on the table',
          line: 'Knock, knock! {name} taps on the table, very gently.',
        },
      ],
    },
  ],
} satisfies StarterStory;
