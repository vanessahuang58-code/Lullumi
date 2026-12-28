import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Seven plum pies!',
  'Cock-a-doodle-hush…',
  'COCK-A-DOODLE-DOO! Flop!',
  '“Poor dears.” Tuck.',
  'Tuesday. Ladder. DOO! Flop!',
  'Wednesday. Pie hats. DOO!',
  '“That rooster!”',
  'Thursday. Basket! Shh.',
  '“I’m useful!” “Exactly.”',
  '“Hmm… why?” Hic!',
  'Friday. Too quiet, {name}!',
  'Basket! Flop, flop.',
  '“We wanted pie.”',
  'Saturday. Sorry. Bake!',
  '“Please?” Yes!',
  'Sunday. Ten pies!',
  'Yawn. Snuggle.',
  'Cock-a-doodle… hush. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Monday, and {name} is on the farm. Mrs Trudgewell the cow bakes seven plum pies. She puts them by the window to cool.',
  'That night, Ruffleby the rooster whispers his crow. “Cock-a-doodle-hush.” Two possums walk up on their toes. They’re Scrounge and Popkin. They want the pies!',
  'Ruffleby sees them, and he jumps. “COCK-A-DOODLE-DOO!” It’s so loud! The possums fall down, and they pretend to be asleep.',
  '“Poor little things. They’re so tired,” says Mrs Trudgewell. She puts a blanket on them. There are still seven pies.',
  'It’s Tuesday night. The possums get a ladder. Up, up… “COCK-A-DOODLE-DOO!” Flop! They pretend to sleep again. Still seven pies!',
  'It’s Wednesday night. They put pie pans on their heads, to look like pies! “COCK-A-DOODLE-DOO!” Flop! Still seven pies!',
  'The possums hide in a bush. They’re mad. “That rooster wakes everyone up!” says Scrounge, the big one. “He has to go!”',
  'It’s Thursday night. They put a big laundry basket on top of Ruffleby. Then they carry him far away from the pies!',
  '“Put me down!” says Ruffleby. “I wake up the farm every day!” “We know!” says Scrounge. “That’s why you have to go!”',
  'Ruffleby thinks hard. “Why don’t you want anyone to wake up? Are you doing something bad?” “No,” says Popkin, the little one. “Hic!”',
  'It’s Friday morning. Nobody crows, so everyone sleeps too late! Where’s Ruffleby? {name} finds some of his feathers on the ground.',
  '{name} and Mrs Trudgewell follow the feathers. They find the basket! The two possums are there too. Flop, flop! They pretend to sleep.',
  'Ruffleby is safe! “Why did you take him?” asks {name}. “We just wanted some pie,” says Popkin. “But he always wakes you up.”',
  '“You didn’t have to take it,” says Mrs Trudgewell. “You can just ask!” The possums say sorry. On Saturday, they help her bake.',
  '“May we have some pie, please?” asks Popkin. “Yes!” says {name}. One pie has a little flag. It says FOR ANYONE WHO ASKS.',
  'It’s Sunday, and they have a picnic under the stars. The possums made three more pies. Now there are ten, and everyone gets some!',
  'The possums are full, and so sleepy. They lie down in the hay with {name}. This time, they’re not pretending!',
  'Ruffleby puts his head under his wing. “Cock-a-doodle-hush,” he whispers. Goodnight, farm. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Monday, {name} comes to Lanternfield Farm for Pie Week. Mrs Trudgewell the cow bakes seven plum pies and sets them on the windowsill.',
  'On Monday night, Ruffleby the rooster practises his crow in a whisper. “Cock-a-doodle-hush.” Then two possums, Scrounge and Popkin, creep out of the hedge.',
  'Ruffleby gets such a fright that his whisper pops out loud. “COCK-A-DOODLE-DOO!” Lights go on. The possums flop and pretend to be asleep.',
  'Mrs Trudgewell finds them under the window. “Poor dears, worn out,” she says, and tucks them in with a tea towel. Still seven pies.',
  'On Tuesday night, Scrounge the big possum draws a plan with a ladder. Creep, creep… “COCK-A-DOODLE-DOO!” Flop! Still seven pies.',
  'On Wednesday night, the possums wear pie tins as hats. Creep, creep… “COCK-A-DOODLE-DOO!” Flop! Seven pies, and two that have tails.',
  'Back in the hedge, Scrounge grumbles. “It’s that rooster. Every time we get close, he wakes the whole farm. He has to go.”',
  'On Thursday night, while Ruffleby whispers his practice, the possums pop a laundry basket over him and carry him off to the orchard.',
  '“Put me down! I’m useful!” says Ruffleby. “I wake the whole farm every morning!” “Exactly,” says Scrounge. “That’s the trouble.”',
  'Ruffleby thinks hard. “Wait. Why wouldn’t you want the farm awake? Unless you’re up to something.” Little Popkin hiccups. “No reason. Hic.”',
  'On Friday morning, nobody crows, and the whole farm oversleeps. {name} wakes late, sees the empty perch, and finds a trail of feathers.',
  '{name} and Mrs Trudgewell follow the feathers to the orchard. There is the laundry basket. And there are two possums. Flop, flop!',
  '“Why did you take Ruffleby?” asks {name}. Popkin sits up. “We only wanted plum pie. And every time we sneak, he crows.”',
  '“When someone wants the honest one gone,” says Mrs Trudgewell, “look at what they are up to.” On Saturday, the possums say sorry and help bake.',
  'On Saturday night, Popkin asks, “Please may we have a pie?” {name} points to the flag on the seventh pie. It says FOR ANYONE WHO ASKS.',
  'On Sunday night, there is a Star Picnic. Seven plum pies, and three more the possums baked. Ten pies, and a slice for everyone.',
  'Sleepy and full, the possums curl up in the hayloft beside {name}. This time they really are asleep. The lantern glows low.',
  'Ruffleby tucks his head under his wing and whispers, very softly, “Cock-a-doodle-hush.” Goodnight, farm. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Monday, {name} arrives at Lanternfield Farm for Pie Week. Mrs Trudgewell, a big gentle cow in a floury apron, bakes seven plum pies for the Sunday Star Picnic and sets them on the windowsill to cool.',
  'On Monday night, Ruffleby the little rooster sits on his perch, practising his crow in a whisper so he won’t wake anyone. “Cock-a-doodle-hush.” Then two possums creep out of the hedge.',
  'Ruffleby gets such a fright that his whisper pops out at full blast. “COCK-A-DOODLE-DOO!” Lights go on all over the farm. The two possums flop down, tongues out, pretending to be fast asleep.',
  'Mrs Trudgewell finds them under the window. “Poor dears, completely worn out,” she says, and tucks them under the hedge with a tea towel. On the windowsill: still seven plum pies.',
  'On Tuesday night, Scrounge, the big possum, draws a plan on a slate: a ladder made from a rake. Creep, creep, up, up… “COCK-A-DOODLE-DOO!” Flop! On the windowsill: still seven pies.',
  'On Wednesday night, the possums disguise themselves as pies, with pie tins on their heads. Creep, creep… “COCK-A-DOODLE-DOO!” Flop! On the windowsill: seven pies, and two pies with tails.',
  'Back in the hedge, Scrounge grumbles and rubs out his plan. “It’s that rooster. Every time we get close, he wakes the whole farm. He has to go.” Popkin, the small possum, hiccups nervously.',
  'On Thursday night, while Ruffleby whispers his practice with his eyes shut, the possums tiptoe up, pop a laundry basket over him, and carry him off to the far end of the orchard.',
  '“Put me down! I’m useful!” squawks Ruffleby from inside the basket. “I wake the whole farm every single morning! The cow, the ducks, the bees!” “Exactly,” says Scrounge. “That’s the whole trouble.”',
  'Ruffleby goes quiet and thinks. “Wait a minute. Why wouldn’t anyone want the farm awake? Unless they’re up to something.” Little Popkin hiccups. “No reason. Hic. No reason at all. Hic.”',
  'On Friday morning, nobody crows. The ducks oversleep. The cow oversleeps. {name} wakes up with the sun already high, sees the empty perch, and finds a little trail of red feathers in the dew.',
  '{name} and Mrs Trudgewell follow the feathers all the way to the orchard. There is the laundry basket, muttering “cock-a-doodle-hush.” And there are two possums, who instantly flop. Flop, flop!',
  '“Why did you take Ruffleby?” asks {name}. Popkin sits up, because it’s hard to pretend when you have hiccups. “We only wanted plum pie. And every time we sneak, he crows. Hic.”',
  'Mrs Trudgewell nods slowly. “When somebody wants the honest one out of the way, look at what they’re up to.” So on Saturday, the possums say sorry, and they help her bake.',
  'On Saturday night, Popkin takes a deep breath. “Please may we have a pie?” {name} points to the little paper flag on the seventh pie. It says: FOR ANYONE WHO ASKS. It has been there since Monday!',
  'On Sunday night, the Star Picnic glows under the stars. Seven plum pies, plus three lumpy ones the possums baked, makes ten pies. Everyone gets a slice, and Ruffleby gets the crust.',
  'Sleepy and full, the possums curl up in the hayloft beside {name}, tails wrapped round their noses. This time, they really are asleep. Mrs Trudgewell turns the lantern down low.',
  'Ruffleby tucks his head under his wing. Tomorrow he will crow, loud and proud. But tonight he whispers, very softly, “Cock-a-doodle-hush.” Goodnight, farm. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Monday, {name} arrives at Lanternfield Farm for Pie Week. Mrs Trudgewell, a big gentle cow in a floury apron, bakes seven plum pies for the Sunday Star Picnic and sets them in a row on the windowsill to cool.',
  'On Monday night, Ruffleby the little rooster sits on his perch, practising his crow in a whisper so he won’t wake anybody. “Cock-a-doodle-hush. Cock-a-doodle-hush.” Then two grey possums creep out of the hedge, noses twitching.',
  'Ruffleby gets such a fright that his whisper pops out at full blast. “COCK-A-DOODLE-DOO!” Lights go on all over the farm, one window after another. The two possums flop down, tongues out, pretending to be fast asleep.',
  'Mrs Trudgewell finds them under the window. “Oh, poor dears, completely worn out,” she says, and tucks them under the hedge with a tea towel each. On the windowsill: still seven plum pies.',
  'On Tuesday night, Scrounge, the big possum, draws a careful plan on a slate: a ladder made from a garden rake. Creep, creep, up, up, up… “COCK-A-DOODLE-DOO!” Flop! On the windowsill: still seven pies.',
  'On Wednesday night, the possums disguise themselves as pies, with pie tins on their heads and crumbs on their noses. Creep, creep… “COCK-A-DOODLE-DOO!” Flop! On the windowsill: seven pies, and two pies with tails.',
  'Back in the hedge, Scrounge grumbles and rubs out his plan with his elbow. “It’s that rooster. Every time we get close, he wakes up the whole farm. He has to go.” Popkin, the small possum, hiccups nervously.',
  'On Thursday night, while Ruffleby whispers his practice with his eyes tight shut, the possums tiptoe up, pop a laundry basket over him, and carry him off to the very far end of the orchard.',
  '“Put me down! I’m useful!” squawks Ruffleby from inside the basket. “I wake up the whole farm every single morning! The cow, the ducks, the bees, the sleepy sheep!” “Exactly,” says Scrounge. “That’s the whole trouble.”',
  'Ruffleby goes quiet and thinks. “Wait a minute. Why wouldn’t anyone want the farm awake? Unless they’re up to something sneaky.” Little Popkin hiccups. “No reason. Hic. No reason at all. Hic. Definitely not pie.”',
  'On Friday morning, nobody crows. The ducks oversleep. The cow oversleeps. Even the bees oversleep. {name} wakes up with the sun already high, sees the empty perch, and finds a little trail of red feathers in the dew.',
  '{name} and Mrs Trudgewell follow the feathers all the way to the orchard. There is the laundry basket, muttering “cock-a-doodle-hush” to itself. And there are two possums, who instantly flop. Flop, flop!',
  '“Why did you take Ruffleby?” asks {name}. Popkin sits up, because it’s very hard to pretend to be asleep when you have hiccups. “We only wanted plum pie. And every time we sneak, he crows. Hic.”',
  'Mrs Trudgewell nods slowly. “When somebody wants the honest one out of the way, it’s worth looking at what they’re up to.” So on Saturday, the possums say sorry to Ruffleby, and they help her bake.',
  'On Saturday night, Popkin takes a deep breath. “Please may we have a pie?” {name} points to the little paper flag stuck in the seventh pie. It says: FOR ANYONE WHO ASKS. It has been there since Monday!',
  'On Sunday night, the Star Picnic glows under a sky full of stars. Seven plum pies, plus three lumpy ones the possums baked, makes ten pies. Everyone gets a slice, and Ruffleby gets the crunchiest crust.',
  'Sleepy and full, the possums curl up in the hayloft beside {name}, tails wrapped round their noses. This time, they really are asleep, and snoring very softly. Mrs Trudgewell turns the lantern down low.',
  'Ruffleby tucks his head under his wing. Tomorrow he will crow, loud and proud, and wake the whole farm. But tonight he whispers, very softly, “Cock-a-doodle-hush.” Goodnight, farm. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Monday, {name} arrives at Lanternfield Farm for Pie Week. Mrs Trudgewell, a big gentle cow in a floury apron with a wooden spoon tucked in its bow, bakes seven plum pies for the Sunday Star Picnic and sets them in a row on the windowsill to cool.',
  'On Monday night, Ruffleby the little rooster sits on his perch, practising his crow in a whisper so he won’t wake anybody before morning. “Cock-a-doodle-hush. Cock-a-doodle-hush.” Then two grey possums creep out of the hedge, noses twitching at the smell of plums.',
  'Ruffleby gets such a fright that his whisper pops out at full blast. “COCK-A-DOODLE-DOO!” Lights go on all over the farm, one window after another. The two possums flop down on the spot, tongues out, pretending to be extremely fast asleep.',
  'Mrs Trudgewell finds them under the window in her dressing gown. “Oh, poor dears, completely worn out,” she says kindly, and tucks them under the hedge with a tea towel each. On the windowsill: still seven plum pies.',
  'On Tuesday night, Scrounge, the big possum, draws a very careful plan on a slate, with arrows: a ladder made from a garden rake. Creep, creep, up, up, up… “COCK-A-DOODLE-DOO!” Flop! On the windowsill: still seven pies.',
  'On Wednesday night, the possums disguise themselves as pies, with pie tins on their heads and crumbs stuck on their noses. Creep, creep… “COCK-A-DOODLE-DOO!” Flop! On the windowsill: seven pies, and two rather furry pies with tails.',
  'Back in the hedge, Scrounge grumbles and rubs out his plan with his elbow. “It’s that rooster. Every single time we get close, he wakes up the whole farm. He has to go.” Popkin, the small possum, hiccups nervously, which is what Popkin does.',
  'On Thursday night, while Ruffleby whispers his practice with his eyes tight shut, the possums tiptoe up behind him, pop a laundry basket over him, and carry him off, wobbling, to the very far end of the orchard.',
  '“Put me down! I’m useful!” squawks Ruffleby from inside the basket. “I wake up the whole farm every single morning! The cow, the ducks, the bees, the sleepy sheep! Nobody misses breakfast with me around!” “Exactly,” says Scrounge. “That’s the whole trouble.”',
  'Ruffleby goes quiet and thinks. “Wait a minute. Why wouldn’t anyone want the farm awake? Unless they’re up to something sneaky.” Little Popkin hiccups. “No reason. Hic. No reason at all. Hic. Definitely not the pies. Hic.”',
  'On Friday morning, nobody crows. The ducks oversleep. The cow oversleeps. Even the bees oversleep, buzzing in their dreams. {name} wakes up with the sun already high, sees the empty perch, and finds a little trail of red feathers in the dew.',
  '{name} and Mrs Trudgewell follow the feathers all the way down to the orchard. There is the laundry basket, muttering “cock-a-doodle-hush” crossly to itself. And there are two possums, who instantly flop over in the grass. Flop, flop!',
  '“Why did you take Ruffleby?” asks {name}. Popkin sits up, because it’s very hard to pretend to be asleep when you have the hiccups. “We only wanted plum pie. And every time we sneak, he crows. So we thought… no rooster, more pie. Hic.”',
  'Mrs Trudgewell nods slowly. “When somebody wants the honest one out of the way, it’s always worth looking at what they’re up to.” So on Saturday, the possums say sorry to Ruffleby, and they spend all day helping her bake.',
  'On Saturday night, Popkin takes a deep, wobbly breath. “Please may we have a pie?” {name} points to the little paper flag stuck in the seventh pie. It says: FOR ANYONE WHO ASKS. It has been there since Monday! Scrounge flops over in pure surprise.',
  'On Sunday night, the Star Picnic glows under a sky full of stars. Seven plum pies, plus three rather lumpy ones the possums baked, makes ten pies altogether. Everyone gets a slice, and Ruffleby, of course, gets the crunchiest crust.',
  'Sleepy and full, the possums curl up in the hayloft beside {name}, tails wrapped round their noses. This time, they really are asleep, snoring the smallest possum snores. Mrs Trudgewell turns the lantern down low, low, low.',
  'Ruffleby tucks his head under his warm wing. Tomorrow he will crow, loud and proud, and wake the whole farm for breakfast. But tonight he whispers, very, very softly, “Cock-a-doodle-hush.” Goodnight, farm. Goodnight, {name}.',
];

export default {
  id: 'seven-plum-pies-and-a-rooster-who-would-not-hush',
  title: 'Seven Plum Pies and a Rooster Who Would Not Hush',
  mood: 'bedtime',
  genre: 'fablesTruth',
  voice: 'counting-days',
  touches: ['counting-along', 'shout-along'],
  source: { tale: 'The Thieves and the Cock', origin: 'Aesop’s Fables (Townsend no. 148)' },
  blurb:
    'Every night of Pie Week, two possums creep toward seven plum pies, and every night a little rooster practising his whisper crow goes off like an alarm clock. So on Thursday they pop him under a laundry basket. Count the nights with {name} to the big reveal on the seventh pie.',
  lesson:
    'Sneaks don’t like the one who keeps everybody honest, so keep being honest, and ask instead of sneaking.',
  artStyle:
    'Soft, cosy gouache with chalky night textures, in deep plum, midnight blue, lantern gold and creamy pastry, on Lanternfield Farm: a whitewashed farmhouse with a deep windowsill, a hedge, a red barn with a hayloft window, an apple orchard, and a sky with one big moon and a faint ringed planet. Each spread has a small chalk tally of the day of the week and the number of pies in a corner. Mrs Trudgewell is a large, gentle brown-and-white cow in a flour-dusted blue apron with a wooden spoon tucked into its bow, and later a striped dressing gown. Ruffleby is a small bantam rooster, chestnut and gold, with a floppy red comb that tips over one eye and a tail that sticks up like a little broom; he whispers with his eyes shut. Scrounge is a big round grey possum carrying a slate covered in chalk plans and arrows; Popkin is a small grey possum with extra-pink ears whose hiccups show as tiny bubbles. When the possums “play possum” they flop on their backs with tongues out, always in a silly spot. The seventh pie has a little paper flag on a toothpick; its words are hidden until the reveal. Warm, funny and sleepy.',
  scenes: [
    'Monday: the child arriving at Lanternfield Farm with an overnight bag; Mrs Trudgewell setting seven plum pies on the windowsill, one with a tiny paper flag.',
    'Monday night: Ruffleby on his perch, eyes shut, whispering; two possums creeping out of the hedge toward the pies.',
    'Ruffleby’s crow bursting out in huge letters; windows lighting up; both possums flopped on their backs, tongues out.',
    'Mrs Trudgewell tucking tea towels over the “sleeping” possums under the hedge; seven pies on the sill; chalk tally: Monday, 7.',
    'Tuesday night: a rake-ladder against the wall, Scrounge’s slate plan, a crow, two possums flopped halfway up the ladder.',
    'Wednesday night: two possums with pie tins on their heads flopped beside seven real pies; one tail poking out.',
    'The hedge: Scrounge rubbing out his slate plan crossly, Popkin hiccuping bubbles.',
    'Thursday night: the possums tiptoeing off with a laundry basket over Ruffleby, his tail sticking out of the weave.',
    'The orchard: the basket wobbling with Ruffleby squawking inside; Scrounge with folded arms saying “Exactly.”',
    'Ruffleby peering through the basket weave with one thoughtful eye; Popkin hiccuping guiltily.',
    'Friday morning: a sleeping farm, ducks and cow snoring in the sunshine, the child at the hayloft window finding the empty perch and red feathers in the dew.',
    'The child and Mrs Trudgewell following the feathers to the orchard; the basket; two possums flopped in the grass.',
    'Popkin sitting up mid-hiccup, explaining; the child listening, hands on hips; Ruffleby popping out of the basket.',
    'Saturday: everyone in the floury kitchen, possums rolling pastry, Ruffleby supervising from the top of the dresser.',
    'Saturday night: close-up of the seventh pie’s flag reading FOR ANYONE WHO ASKS; the child pointing; Scrounge flopped over in surprise.',
    'Sunday night: the Star Picnic on a blanket under the stars, ten pies (three of them lumpy), everyone with a slice; chalk tally: Sunday, 10.',
    'The hayloft: possums curled with tails over their noses beside the child, a lantern turned down low.',
    'Ruffleby asleep on his perch with his head under his wing, the farm dark and quiet under the moon.',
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
      ask: 'What should the possums try next, {name}: a tall ladder or a sneaky disguise?',
      options: [
        { icon: '🪜', label: 'A tall ladder', line: '“A ladder!” whispers Scrounge. “First.”' },
        {
          icon: '🥧',
          label: 'A sneaky disguise',
          line: '“A disguise!” whispers Popkin. “But a ladder first.”',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How should {name} open the laundry basket: lift it slowly, or knock first?',
      options: [
        {
          icon: '🧺',
          label: 'Lift it slowly',
          line: '{name} lifts the basket. Out pops Ruffleby.',
        },
        {
          icon: '✊',
          label: 'Knock first',
          line: '{name} knocks. “Come in!” says the basket. Out pops Ruffleby.',
        },
      ],
    },
  ],
} satisfies StarterStory;
