import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Not lost!” JINGLE!',
  '“Who are you?” “Truth.”',
  '“All alone?” “Yes.”',
  '“Too many fibs.”',
  '“I never fib!” JINGLE!',
  '“I jumped a tree!” JINGLE!',
  '“Jump here.” “Um…”',
  'Boing! Bonk! POP!',
  '“True!” says {name}.',
  'POP! POP! A path!',
  '“Fresh buns!” Clunk.',
  '“It’s a wig!” POP!',
  'POP! POP! POP!',
  '“Truth comes back.”',
  'JINGLE? POP! Ha!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Ferdie the camel are in the desert. “I know the way!” says Ferdie. JINGLE! His bells ring when he tells a fib. They’re lost!',
  'They see a big bird sweeping the sand. She’s an ostrich. “My name is Verity,” she says. “I’m the Truth.”',
  '“Why are you out here all alone?” asks {name}. “Nobody in town wants me anymore,” says Verity.',
  '“They all tell fibs there. The baker says his old buns are new. The mayor says his wig is real hair.”',
  '“I never tell fibs!” says Ferdie. JINGLE! “Well, almost never.” JINGLE! His ears turn pink.',
  '“One time, I jumped over a tall palm tree!” says Ferdie. JINGLE! “Here’s a palm tree,” says Verity. “Show us.”',
  'Uh-oh! Ferdie can’t really do it. “My knees hurt,” he says. “Jump,” says Verity. “I just ate lunch!” “Jump.”',
  'Ferdie runs and jumps. BONK! He hits the tree. “Okay,” he says. “I never jumped over a tree.” It’s the truth! POP!',
  '“Look, a flower!” says {name}. “It popped up when Ferdie told the truth!” So the truth makes flowers grow!',
  '“We’re lost,” says Ferdie. POP! “I’m scared of bugs.” POP! There’s a flower for every true thing. They make a path to town!',
  'Verity comes to town with them. “I have new buns!” shouts the baker. But they’re as hard as rocks. He’s still telling fibs!',
  'Ferdie goes first. “I never jumped over a palm tree!” he tells them all. POP! Now the mayor is brave too. “This is a wig!” POP!',
  '“My buns are old,” says the baker. POP! Everyone tells the truth now. There are flowers all over town!',
  '“When you tell fibs, I go away,” says Verity. “When you tell the truth, I come back.” So she stays!',
  '“I’m the best jumper in town!” says Ferdie. JINGLE! They all look at him. “I’m the only camel in town.” POP! Everyone laughs.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Ferdie the camel and {name} cross the desert under two suns. “I know this desert like my own hump,” says Ferdie. JINGLE! His bells only ring for fibs.',
  'An ostrich is sweeping a sand dune. “Who are you?” asks Ferdie. “Truth. Call me Verity.” “Why sweep a desert?” “It is very messy.”',
  '“Why do you live way out here?” asks {name}. Verity leans on her broom. “Because nobody in Brindlewick wants me anymore.”',
  '“The baker says old buns are fresh. The goat says the wind ate his homework. The mayor says his wig is real hair. No room for me.”',
  '“Well, I never fib,” says Ferdie. JINGLE! “Hardly ever.” JINGLE! “On Tuesdays.” JINGLE! Verity says nothing. Ferdie’s ears go pink.',
  '“Once, in the Far Dunes, I jumped over a whole palm tree,” says Ferdie. JINGLE! Verity points her broom. “Here is a palm tree. Jump here.”',
  '“My knees are sandy.” “Jump.” “The suns are in my eyes.” “Jump.” “I just had lunch.” “… Jump.”',
  'Ferdie runs, leaps… BONK! Coconuts fall. Ferdie slides down into the sand. “I have never jumped over a palm tree.” No jingle. POP!',
  '“A flower!” says {name}. “It popped open when Ferdie told the truth!” “That was itchy,” says Ferdie. “Truth is, at first,” says Verity.',
  '“Come back to town, Verity!” says {name}. “We are lost,” says Ferdie. POP! “Truly lost.” POP! The flowers make a path to town.',
  'In Brindlewick, everyone is fibbing. “Fresh buns!” shouts the baker. The buns go clunk. Verity tries to hide behind Ferdie.',
  'Ferdie stands in the square. “I have never jumped over a palm tree!” POP! The mayor gulps. “This is a wig.” POP! The wig flaps away.',
  '“These buns are from Tuesday,” says the baker. POP! “I did not do my homework,” says the goat. POP! Flowers fill the square.',
  '“When nobody tells the truth, I go far away,” says Verity. “When you tell it, I come back.” “Stay?” asks Ferdie. “I will need a broom.”',
  '“I am the best jumper in Brindlewick!” says Ferdie. JINGLE! Everyone looks. “… I am the only camel in Brindlewick.” POP! Everyone laughs.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Ferdie Puffington the camel and {name} are crossing the Sandglass Desert under two hot suns. “I know this desert like my own hump,” says Ferdie. JINGLE! His saddle bells only ring for fibs.',
  'They find an ostrich sweeping a sand dune with a broom. “Who are you?” asks Ferdie. “Truth. Call me Verity.” “Why are you sweeping a desert?” “Because it is very messy.”',
  '“Why do you live way out here, all alone?” asks {name}. Verity leans on her broom and sighs. “Because nobody in Brindlewick town wants me anymore.”',
  '“The baker says his old buns are fresh. The goat says the wind ate his homework. The mayor says his wig is his real hair. There is no room left for me.”',
  '“Well, I never fib,” says Ferdie. JINGLE! “Hardly ever.” JINGLE! “Only on Tuesdays.” JINGLE! Verity says nothing at all. … Ferdie’s ears go very pink.',
  '“Once, in the Far Dunes, I jumped over a whole palm tree,” says Ferdie. “Everybody cheered.” JINGLE! Verity points her broom. “Here is a palm tree. Jump here.”',
  '“My knees are a bit sandy.” “Jump.” “The suns are in my eyes.” “Jump.” “I have just had lunch.” “… Jump.” Ferdie looks at {name}. Then Ferdie looks at the tree.',
  'Ferdie runs, leaps… BONK! Three coconuts fall on his head. He slides down into the sand. “I have never jumped over a palm tree.” No jingle. Instead, POP!',
  '“A flower!” says {name}. “It popped open when Ferdie told the truth!” “That felt itchy,” says Ferdie. “Truth often does, at first,” says Verity, and she almost smiles.',
  '“Come back to town, Verity!” says {name}. “Nobody wants me,” says Verity. “We are lost,” says Ferdie. POP! “Truly lost.” POP! “And I fear beetles.” POP! The flowers make a path.',
  'In Brindlewick, everyone is fibbing. “Fresh buns!” shouts the baker. The buns go clunk on the counter. Verity tries to hide behind Ferdie, which is hard for an ostrich.',
  'Ferdie stands up tall in the square. “I have never jumped over a palm tree!” POP! The mayor gulps. “This… is a wig.” POP! The wig flaps away like a bird.',
  '“These buns are from Tuesday,” says the baker. POP! “I did not do my homework,” says the goat. POP! Everyone laughs with relief, and flowers fill the whole square.',
  '“When nobody tells the truth, I go far away,” says Verity. “When you tell it, I come back.” Ferdie shuffles his hooves. “Will you stay?” “I will need a broom.”',
  '“I am the best jumper in all of Brindlewick!” says Ferdie. JINGLE! Everyone looks at him. … “I am the only camel in all of Brindlewick.” POP! The whole town laughs.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Ferdie Puffington the camel and {name} are crossing the Sandglass Desert under two hot suns. “I know this desert like my own hump,” says Ferdie. JINGLE! His saddle bells only ever ring for fibs. They are very lost.',
  'Over a dune, they find an ostrich sweeping the sand with a broom. “Who are you?” asks Ferdie. “Truth. Call me Verity.” “Why are you sweeping a desert?” “Because it is very messy.”',
  '“Why do you live way out here, all alone?” asks {name}. Verity leans on her broom and sighs a long, dusty sigh. “Because nobody in Brindlewick town wants me anymore.”',
  '“The baker says his old buns are fresh. The goat says the wind ate his homework. The mayor says his wig is his real hair. Everybody fibs now. There is no room left for me.”',
  '“Well, I never fib,” says Ferdie. JINGLE! “Hardly ever.” JINGLE! “Only on Tuesdays.” JINGLE! Verity says nothing at all. She just waits. … Ferdie’s ears go very, very pink.',
  '“Once, in the Far Dunes, I jumped over a whole palm tree,” says Ferdie, puffing out his chest. “Everybody cheered.” JINGLE! Verity points her broom. “Here is a palm tree. Jump here.”',
  '“My knees are a bit sandy.” “Jump.” “The suns are in my eyes.” “Jump.” “I have just had a big lunch.” “… Jump.” Ferdie looks at {name}. Then Ferdie looks up at the tree.',
  'Ferdie runs, leaps… BONK! Three coconuts bounce off his head. He slides slowly down into the sand. “I have never jumped over a palm tree,” he mumbles. No jingle. Instead, POP!',
  '“A flower!” says {name}. “It popped open when Ferdie told the truth!” “That felt very itchy,” says Ferdie. “Truth often does, at first,” says Verity. And for the first time, she almost smiles.',
  '“Come back to town with us, Verity!” says {name}. “Nobody wants me,” says Verity. “We are lost,” says Ferdie. POP! “Truly lost.” POP! “And I am scared of beetles.” POP! The flowers make a path.',
  'In Brindlewick, everyone is busy fibbing. “Fresh buns!” shouts the baker. The buns go clunk on the counter like stones. Verity tries to hide behind Ferdie, which is not easy for an ostrich.',
  'Ferdie stands up tall in the middle of the square. “I have never jumped over a palm tree!” POP! The mayor gulps. “This… is a wig.” POP! The wig flaps away like a startled bird.',
  '“These buns are from last Tuesday,” says the baker. POP! “I did not do my homework,” says the goat. POP! Everyone laughs with relief, and pink flowers fill every corner of the square.',
  '“When nobody tells the truth, I have to go far away,” says Verity. “When you tell it, I come back.” Ferdie shuffles his hooves. “Will you stay?” Verity nods. “I will need a broom.”',
  '“I am the best jumper in all of Brindlewick!” says Ferdie. JINGLE! Everyone turns and looks at him. … “I am the only camel in all of Brindlewick.” POP! The whole town laughs, and so does Verity.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Ferdie Puffington the camel and {name} are crossing the Sandglass Desert under two blazing suns. “I know this desert like my own hump,” says Ferdie grandly. JINGLE! His saddle bells only ever ring for fibs. They are extremely lost.',
  'Over a tall dune, they find an ostrich sweeping the sand with a broom. “Who are you?” asks Ferdie. “Truth. Call me Verity.” “Why are you sweeping a desert?” “Because it is very messy. Obviously.”',
  '“Why do you live way out here, all alone?” asks {name}. Verity leans on her broom and sighs a long, dusty sigh. “Because nobody in Brindlewick town wants me around anymore. Not one single person.”',
  '“The baker says his old buns are fresh. The goat says the wind ate his homework. The mayor says his wig is his real hair. Everybody fibs now, little fibs, all day long. There is no room left for me.”',
  '“Well, I never fib,” says Ferdie. JINGLE! “Hardly ever.” JINGLE! “Only on Tuesdays.” JINGLE! Verity says nothing at all. She just waits, the way truth does. … Ferdie’s ears go very, very pink.',
  '“Once, in the Far Dunes, I jumped clean over a whole palm tree,” says Ferdie, puffing out his chest. “Everybody cheered for an hour.” JINGLE! Verity points her broom. “Here is a palm tree. Jump here.”',
  '“My knees are a bit sandy today.” “Jump.” “The suns are in my eyes.” “Jump.” “I have just had an enormous lunch.” “… Jump.” Ferdie looks at {name}. Then Ferdie looks up, and up, at the tree.',
  'Ferdie runs, leaps… BONK! Three coconuts bounce off his head, one, two, three. He slides slowly down the trunk into the sand. “I have never jumped over a palm tree,” he mumbles. No jingle. Instead, POP!',
  '“A flower!” says {name}. “It popped open when Ferdie told the truth!” “That felt very itchy,” says Ferdie, scratching. “Truth often does, at first,” says Verity. And for the first time in years, she almost smiles.',
  '“Come back to town with us, Verity!” says {name}. “Nobody wants me there,” says Verity. “We are lost,” says Ferdie. POP! “Truly lost.” POP! “And I am scared of beetles.” POP! The flowers make a path across the sand.',
  'In Brindlewick, everyone is busy fibbing. “Fresh buns!” shouts the baker. The buns go clunk on the counter like stones. Verity tries to hide behind Ferdie, which is not easy when you are a very tall ostrich.',
  'Ferdie stands up tall in the middle of the square and takes a deep breath. “I have never jumped over a palm tree!” POP! The mayor gulps. “This… is a wig.” POP! The wig flaps away like a startled bird.',
  '“These buns are from last Tuesday,” says the baker. POP! “I did not do my homework,” says the goat. POP! Everyone laughs with relief, as if they had all put down heavy bags, and pink flowers fill the square.',
  '“When nobody tells the truth, I have to go far away,” says Verity quietly. “When you tell it, I come back.” Ferdie shuffles his hooves in the dust. “Will you stay?” Verity nods. “I will need a broom.”',
  '“I am the best jumper in all of Brindlewick!” says Ferdie happily. JINGLE! Everyone turns and looks at him. … “I am the only camel in all of Brindlewick.” POP! The whole town laughs, and so, at last, does Verity.',
];

export default {
  id: 'ferdie-puffington-jumped-over-a-palm-tree-jingle',
  title: 'Ferdie Puffington Jumped Over a Palm Tree (JINGLE)',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'shout-along', 'oops-to-wow'],
  source: { tale: 'Truth and the Traveler', origin: "Aesop's Fables (Townsend no. 276)" },
  blurb:
    'Ferdie the camel’s bells jingle every time he fibs, and they jingle a LOT. Out in the desert, {name} and Ferdie meet Truth herself, an ostrich sweeping sand dunes because nobody in town wants her anymore. Shout JINGLE and POP along!',
  lesson: 'When everyone fibs, the truth goes away; tell the truth, and it comes back.',
  artStyle:
    'Warm, sun-baked gouache with chalky texture and loose pencil lines, like a classic two-friends comic picture book with lots of white space around big reactions. The Sandglass Desert has rolling apricot dunes, two suns (one big gold, one small peach), tidy swept paths in the sand and spiky green cactuses that pop open with bright pink flowers whenever someone tells the truth. Brindlewick is a little whitewashed town with blue doors, a bakery and a square with a fountain. Ferdie Puffington is a gangly, knobbly-kneed tan camel with long eyelashes, a red tasselled saddle blanket and a row of little brass bells that jingle (show small JINGLE marks) every time he fibs; his ears turn pink when embarrassed. Verity Dustboot is a very tall, thin, grey-and-white ostrich with a serious face, big round eyes, sturdy boots, and a straw broom she is never without. The child rides on Ferdie or walks beside him in a wide sun hat. Townsfolk: a round baker badger, a goat with a satchel, and a pompous mayor tortoise in a curly white wig. Palette of apricot, sand, sky blue and cactus green, with hot-pink flowers. Big expressions, comic timing, and speech bubbles of sound.',
  scenes: [
    'Two suns over apricot dunes; the child riding Ferdie, who points confidently the wrong way while his brass bells jingle.',
    'Verity the ostrich in boots sweeping a dune with a broom beside a sign reading TRUTH LIVES HERE, POPULATION 1; Ferdie staring.',
    'Close-up of the child asking; Verity leaning on her broom with a long, dusty sigh.',
    'Thought bubbles over Verity: a baker with rock-hard buns, a goat pointing at the wind, a mayor tortoise clutching a wig.',
    'Ferdie protesting while his bells jingle three times; Verity silent; Ferdie’s ears going pink.',
    'Ferdie puffing his chest with a boasting bubble of himself leaping a palm tree; Verity pointing her broom at a real palm tree.',
    'Ferdie making excuses (sandy knees, suns in eyes, round tummy) while Verity says Jump; the child watching.',
    'Ferdie mid-leap into the palm, coconuts bonking; then sliding down into the sand as a pink cactus flower POPs open.',
    'The child pointing at the new flower; Ferdie scratching; Verity almost smiling.',
    'A trail of pink cactus flowers popping open across the sand as Ferdie says true things, leading toward a distant town.',
    'Brindlewick: the baker shouting Fresh buns as a bun clunks like a stone; Verity hiding behind Ferdie with her head sticking out above him.',
    'Ferdie in the town square; the mayor tortoise’s wig flapping away like a bird; flowers popping.',
    'The baker and the goat confessing, everyone laughing with relief, the square filling with pink flowers.',
    'Verity speaking quietly in the middle of the flowering square; Ferdie shuffling his hooves.',
    'Verity sweeping the town square; Ferdie boasting, jingling, then correcting himself as a final flower POPs and the town laughs.',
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
      ask: 'Ferdie has to jump. What should {name} do: count to three, or hold the jingly bells?',
      options: [
        {
          icon: '3️⃣',
          label: 'Count to three',
          line: '“One… two… THREE!” counts {name}.',
        },
        {
          icon: '🔔',
          label: 'Hold the bells',
          line: '{name} holds the jingly bells still. “Ready, Ferdie? Go!”',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'What should {name} shout to the town: “Truth is back!” or “Say one true thing!”?',
      options: [
        {
          icon: '🌵',
          label: 'Truth is back!',
          line: '“Truth is back!” shouts {name}. Everybody stops and stares.',
        },
        {
          icon: '📣',
          label: 'Say one true thing!',
          line: '“Everybody, say one true thing!” shouts {name}. Everybody stops and stares.',
        },
      ],
    },
  ],
} satisfies StarterStory;
