import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Science fair day!',
  'FIZZ! Volcano!',
  'Magnet! Click! Paper clip!',
  'Squish! Tick-tock!',
  'Raisins up! Raisins down!',
  'Goo! Drip! Punch! Hard!',
  '{name}’s bouncy egg!',
  'Boing! Uh-oh!',
  'The egg is loose!',
  'Boing, boing, boing!',
  'Chase, {name}, chase!',
  'Lower… and lower…',
  'Hat out, low!',
  'Plip! Caught!',
  'Bye, shell! Hello, bubbles!',
  'High! Lower! Lower! Stop!',
  'Egg. Vinegar. Wait. Wait!',
  'A ribbon! Hooray!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s the science fair at school! The kids will show what they made. Mr. Pumphrey has a microphone, and he tells everyone what’s happening.',
  'Priya and Ravi made a little volcano. They pour something in it, and… FIZZ! Bubbles come out all over!',
  'Lucia has a magnet on a string. What will stick to it? A paper clip? Click! Yes! A leaf? No. A penny? No! Magnets only stick to some kinds of metal.',
  'The next kid made some green, squishy slime. Another kid made a clock that runs on potatoes! Tick-tock!',
  'Here’s a glass of fizzy water with raisins in it. The raisins are dancing! Bubbles stick to them and lift them up. Pop! The bubbles are gone, and down they go again.',
  'Then there’s a bowl of funny goo. Push it slowly, and your hand goes in. It’s wet! Hit it fast, and it’s hard! It’s made with just water and cornstarch.',
  '{name} put an egg in vinegar for two days. The hard shell went away! Now the egg is squishy, like a rubber ball.',
  'Boing! The egg bounces! “WOW!” shouts Mr. Pumphrey. But his arm bumps the table. Uh-oh! The egg bounces away!',
  '“Look out, everyone!” shouts Mr. Pumphrey. “The egg is LOOSE!”',
  'Boing! It goes over the slime! Boing! It goes past the potato clock!',
  'Everyone runs after it. “It’s going left!” shouts Mr. Pumphrey. “Now it’s going right!”',
  '{name} watches the egg. Each time it bounces, it doesn’t go as high. Soon it will stop!',
  'The principal is standing by the door. She has a very big hat. “Hold your hat down low!” says {name}.',
  'Boing… boing… plip! The egg lands right in the hat! It didn’t break! “WHAT A CATCH!” shouts Mr. Pumphrey.',
  '“How did you do it?” asks the principal. {name} tells everyone. “The vinegar made bubbles on the shell, just like in the volcano! It took the whole shell away. But there’s a thin skin inside, and that stays.”',
  'But why does a bounce get smaller? They try it with a ball. They put tape on the wall to show how high it goes. High, lower, lower, lower, stop! Each bounce uses up some of the ball’s push.',
  'Do you want to make one too? Ask a grown-up to help. Put an egg in a jar. Cover it with vinegar. Wait two days. Then wash it softly. Don’t eat it! Wash your hands after. And only drop it from very low.',
  'The principal gives {name} a blue ribbon. It says, “The Bounciest Science!” Hooray!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s science fair day at Pebblebrook School! Mr. Pumphrey, who talks like a sports announcer about everything, grabs the microphone. “Gooood morning, scientists!”',
  'Priya and Ravi pour vinegar on baking soda. FIZZ! Their volcano bubbles over. “The bubbles are gas!” says Priya.',
  'At the next table, Lucia goes fishing with a magnet on a string. Click! It catches a paper clip. Does it catch a leaf? No. A penny? No! Magnets pull on iron and steel, but not on every metal.',
  'Next table: SQUISH goes the green slime. Next: two potatoes, a nail and a copper coin make the tiniest bit of electricity. Tick-tock!',
  'Next: dancing raisins! They’re in a glass of fizzy water. Bubbles stick to the wrinkly raisins and carry them up, like little balloons. At the top, the bubbles pop, and down they sink. Up, down, up, down!',
  'Then there’s a bowl of very strange goo, made with cornstarch and water. Put your hand in slowly, and it drips like milk. Hit it fast, and it’s as hard as a table! Is it a liquid or a solid? A bit of both!',
  'Then there’s {name}’s project. An egg sat in vinegar for two days. The hard shell fizzed away. Now it’s squishy and rubbery!',
  'Boing! The egg bounces. “AND THE CROWD GOES WILD!” booms Mr. Pumphrey. His elbow bumps the table. Off the egg bounces!',
  '“The egg is LOOSE, folks!” shouts Mr. Pumphrey. “It’s heading for the volcano! It’s over the volcano!”',
  'Boing over the slime! Boing past the potato clock! Boing off a model of the moon! Everyone gasps.',
  '{name} chases. Priya and Ravi chase. And Mr. Pumphrey keeps calling it: “Left! Now right! It’s going for the gym!”',
  'Then {name} notices something. Every bounce is a little lower than the one before. The egg is running out of bounce!',
  'Principal Okonkwo is by the gym door, in her huge sunhat with plastic cherries. “Hold your hat out, low!” calls {name}.',
  'Boing… boing… plip. The egg lands softly in the hat, right between the cherries. “WHAT A CATCH!” yells Mr. Pumphrey.',
  '“How does it work?” asks the principal. {name} takes the microphone. “The shell is a bit like chalk. Vinegar turns it into bubbles, just like in the volcano! After two days, only the stretchy skin inside is left.”',
  'Why do bounces get smaller? They test it with a ball, and mark each bounce on the wall with tape. High. Lower. Lower. Stop. Every time it hits the floor, the ball loses a little of its energy.',
  '{name} has made a poster, so everyone can try it with a grown-up. One: put an egg in a jar. Two: cover it with vinegar. Three: wait two days. Four: rinse it gently. Don’t eat it, wash your hands after, and drop it only from very low down!',
  'The principal pins a blue ribbon on the table: Bounciest Science. And Mr. Pumphrey commentates the slime cleanup.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s science fair day at Pebblebrook School! Mr. Pumphrey, who talks like a sports announcer about everything, even sandwiches, grabs the microphone. “Gooood morning, scientists! Let’s get FIZZY!”',
  'Priya and Ravi pour vinegar onto baking soda. FIZZ! Their paper volcano bubbles over the top. “Those bubbles are a gas,” says Ravi, “made when the two mix!”',
  'At the next table, Lucia goes fishing with a magnet on a string. Guess what it will catch! A steel paper clip? Click, yes! A leaf? No. A penny? No, not even though it’s metal! “She’s hooked a BIG one, folks!” booms Mr. Pumphrey.',
  'Next table: SQUISH goes a bowl of green slime. Next: two potatoes, a nail and a copper coin make a tiny bit of electricity, enough for a little clock. Tick-tock!',
  'Next: a tall glass of dancing raisins! Somebody has dropped them into fizzy water. Tiny bubbles stick to all those wrinkles and carry each raisin up, like a bunch of balloons. At the top, the bubbles pop, and down it sinks to get some more. “And it’s UP goes number four!” calls Mr. Pumphrey.',
  'Then there’s a bowl of very strange goo. It’s only cornstarch and water. Sink your hand in slowly, and it runs between your fingers like milk. Punch it, and it’s as hard as a table! So is it a liquid or a solid? “It’s BOTH, folks!” shouts Mr. Pumphrey, and he shakes hands with it.',
  'Then there’s {name}’s project. An egg sat in a jar of vinegar for two whole days. The hard shell fizzed away, and now only a squishy, rubbery skin is left!',
  'Boing! It bounces back up! “AND THE CROWD GOES WILD!” booms Mr. Pumphrey, throwing his arms up. His elbow bumps the table. Off the egg bounces!',
  '“The egg is LOOSE, folks!” shouts Mr. Pumphrey into the microphone. “It’s heading for the volcano! It’s over the volcano! What a jump!”',
  'Boing over the slime! Boing past the potato clock! Boing off a cardboard model of the moon! Every single scientist in the hall gasps.',
  '{name} chases. Priya and Ravi chase. And Mr. Pumphrey keeps calling every bounce: “Left! Now right! Folks, it’s going for the gym doors!”',
  'Then {name} notices something small. Every bounce is a little lower than the one before. The egg is running out of bounce! It just needs a soft place to land.',
  'Principal Okonkwo is standing by the gym doors in her enormous sunhat with plastic cherries on top. “Take off your hat and hold it out, low!” calls {name}.',
  'Boing… boing… plip. The egg lands softly in the hat, right between the cherries, not even a crack. “WHAT A CATCH!” yells Mr. Pumphrey. “UNBELIEVABLE!”',
  '“But how does it work?” asks the principal. Mr. Pumphrey hands {name} the microphone. “An eggshell is made of the same kind of stuff as chalk,” says {name}. “The vinegar breaks it down, and makes a gas. Those are the same bubbles as in the volcano! What’s left is a thin, stretchy skin that was hiding under the shell.”',
  '“But why did it run out of bounce?” asks Lucia. So they test it with a rubber ball, and mark each bounce on the wall with tape. High. Lower. Lower still. Each time the ball hits the floor, it loses some of its energy. Try it with a tennis ball, then with a rolled-up sock.',
  '{name} hands out a list, so everybody can try it at home with a grown-up. One: put an egg in a jar. Two: cover it with vinegar. Three: wait two whole days, which is the hardest part. Four: rinse it gently under the tap. Don’t eat it, and wash your hands after. “Most eggs can’t do what THAT egg did,” says {name}.',
  'Principal Okonkwo pins a blue ribbon on {name}’s table: Bounciest Science. And Mr. Pumphrey commentates the slime cleanup: “He’s going for the mop… he’s got it!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s science fair day at Pebblebrook School! Mr. Pumphrey, the gym teacher, who talks like a sports announcer about everything, even sandwiches, grabs the microphone. “Gooood morning, scientists! Let’s get FIZZY!”',
  'Priya and Ravi pour vinegar onto baking soda. FIZZ! Their paper volcano bubbles all over the table. “Those bubbles are a gas,” explains Ravi, “made when the vinegar and baking soda mix!”',
  'At the next table, Lucia goes fishing with a magnet on a string. Guess what it will catch! A steel paper clip? Click, yes! A leaf? No. A penny? No, not even though it’s metal! Magnets pull hard on iron and steel, but not on copper or gold. “She’s hooked a BIG one, folks!” booms Mr. Pumphrey.',
  'Next table: SQUISH goes a big bowl of green slime. Next: two potatoes, a nail and a copper coin make a tiny bit of electricity, just enough to run a little clock. Tick-tock!',
  'Next: a tall glass of dancing raisins! Somebody has dropped them into fizzy water. Tiny bubbles stick to all those wrinkles and carry each raisin up, like a bunch of balloons. At the top, the bubbles pop, and down it sinks to get some more. You can try it at home with any clear, fizzy drink. “And it’s UP goes number four!” calls Mr. Pumphrey.',
  'Then there’s a bowl of very strange goo. It’s only cornstarch and water. Sink your hand in slowly, and it runs between your fingers like milk. Punch it, and it’s as hard as a table! So is it a liquid or a solid? When you hit it, the tiny grains jam together and can’t move out of the way. “It’s BOTH, folks!” shouts Mr. Pumphrey, and he shakes hands with it.',
  'Then there’s {name}’s project. An egg sat in a jar of vinegar for two whole days. The vinegar fizzed the hard shell away, and now only a squishy, see-through, rubbery skin is left!',
  'Boing! It bounces right back up to {name}’s hand! “AND THE CROWD GOES WILD!” booms Mr. Pumphrey, throwing both arms up. His elbow bumps the table. Off the egg bounces, all by itself!',
  '“The egg is LOOSE, folks!” shouts Mr. Pumphrey into the microphone. “It’s heading for the volcano! It’s over the volcano! I have never seen a jump like that in all my years!”',
  'Boing over the slime! Boing past the potato clock! Boing off a cardboard model of the moon, and back again! Every single scientist in the hall gasps at once.',
  '{name} chases. Priya and Ravi chase. Half the school chases. And Mr. Pumphrey keeps calling every bounce: “Left! Now right! Folks, it’s going for the gym doors!”',
  'Then {name} notices something small. Every bounce is a little lower than the one before. The egg is running out of bounce! Soon it will hardly hop at all. It just needs a soft place to land.',
  'Principal Okonkwo is standing by the gym doors in her enormous sunhat with plastic cherries on top. “Take off your hat and hold it out, low to the floor!” calls {name}. Mr. Pumphrey shouts, “Two steps left!”',
  'Boing… boing… plip. The egg lands softly in the hat, right between the cherries, without even a crack. “WHAT A CATCH!” yells Mr. Pumphrey. “UNBELIEVABLE! Somebody get that hat a trophy!”',
  '“But how does it work?” asks the principal. Mr. Pumphrey hands {name} the microphone. “An eggshell is made of the same kind of stuff as chalk,” says {name}. “The vinegar breaks it down, and makes a gas. Those are the same bubbles as in the volcano! What’s left is a thin, stretchy skin that was hiding under the shell.” Priya and Ravi give each other a high five.',
  '“But why did it run out of bounce?” asks Lucia. So they test it with a rubber ball, and mark each bounce on the wall with tape. High. Lower. Lower still. Each time the ball hits the floor, it loses some of its energy. Some of it turns into that BOING you hear, and some into a tiny bit of heat. Try it with a tennis ball, then with a rolled-up sock.',
  '{name} hands out a list, so everybody can try it at home with a grown-up. One: put an egg in a jar. Two: cover it with vinegar. Three: wait two whole days, which is the hardest part. Four: rinse it gently under the tap. Don’t eat it, and wash your hands after. Do your bouncing over a bowl, from very low down. “Most eggs can’t do what THAT egg did,” says {name}.',
  'Principal Okonkwo pins a blue ribbon on {name}’s table: Bounciest Science. And Mr. Pumphrey commentates the slime cleanup, too: “He’s going for the mop… he’s going for the mop… he’s got it!”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s science fair day at Pebblebrook School! Mr. Pumphrey, the gym teacher, who talks like a sports announcer about absolutely everything, even sandwiches and shoelaces, grabs the microphone. “Gooood morning, scientists! Let’s get FIZZY!”',
  'Priya and Ravi pour vinegar onto baking soda. FIZZ! Their paper volcano bubbles all over the table and onto Ravi’s shoes. “Those bubbles are a gas,” explains Ravi, wiping his sneaker, “made when the vinegar and baking soda mix!”',
  'At the next table, Lucia goes fishing with a magnet on a string. Guess what it will catch! A steel paper clip? Click, yes! A leaf? No. A penny? No, not even though it’s metal! Magnets pull hard on iron and steel, but not on copper or gold. “She’s hooked a BIG one, folks!” booms Mr. Pumphrey, as the magnet swings over and sticks to his whistle.',
  'Next table: SQUISH goes a big bowl of green slime. Next: two potatoes, a nail and a copper coin make a tiny bit of electricity, just enough to run a little clock. Tick-tock! A potato is telling the time!',
  'Next: a tall glass of dancing raisins! Somebody has dropped them into fizzy water. Tiny bubbles stick to all those wrinkles and carry each raisin up, like a bunch of balloons. At the top, the bubbles pop, and down it sinks to get some more. You can try it at home with any clear, fizzy drink. “And it’s UP goes number four!” calls Mr. Pumphrey. “Number two is taking a rest. What a pro.”',
  'Then there’s a bowl of very strange goo. It’s only cornstarch and water. Sink your hand in slowly, and it runs between your fingers like milk. Punch it, and it’s as hard as a table! So is it a liquid or a solid? When you hit it, the tiny grains jam together and can’t move out of the way. “It’s BOTH, folks!” shouts Mr. Pumphrey, and he shakes hands with it. It takes a while to get his hand back.',
  'Then there’s {name}’s project. An egg sat in a jar of vinegar for two whole days. The vinegar slowly fizzed the hard shell away, and now only a squishy, see-through, rubbery skin is left, holding everything inside!',
  'Boing! It bounces right back up to {name}’s hand, like a rubber ball! “AND THE CROWD GOES WILD!” booms Mr. Pumphrey, throwing both arms in the air. His elbow bumps the table. Off the egg bounces, all by itself!',
  '“The egg is LOOSE, folks!” shouts Mr. Pumphrey into the microphone. “It’s heading for the volcano! It’s over the volcano! I have never seen a jump like that in all my years of coaching!”',
  'Boing over the slime! Boing past the potato clock! Boing off a cardboard model of the moon, and back again! Every single scientist in the hall gasps at once, and somebody drops a magnet.',
  '{name} chases. Priya and Ravi chase. Half the school chases. And Mr. Pumphrey keeps calling every bounce like the last minute of a championship game: “Left! Now right! Folks, it’s going for the gym doors!”',
  'Then {name} notices something small. Every bounce is a little lower than the one before. The egg is running out of bounce! Soon it will hardly hop at all. It doesn’t need to be grabbed. It just needs a soft place to land.',
  'Principal Okonkwo is standing by the gym doors in her enormous sunhat with plastic cherries on top. “Please take off your hat and hold it out, low to the floor!” calls {name}. Mr. Pumphrey helps: “Two steps left, Principal!”',
  'Boing… boing… plip. The egg lands softly in the hat, nestled right between the cherries, without even a crack. “WHAT A CATCH!” yells Mr. Pumphrey. “UNBELIEVABLE! Somebody get that hat a trophy!”',
  '“But how does it work?” asks the principal. Mr. Pumphrey hands {name} the microphone. “An eggshell is made of the same kind of stuff as chalk,” says {name}. “The vinegar breaks it down, and makes a gas. Those are the same bubbles as in the volcano! What’s left is a thin, stretchy skin that was hiding under the shell.” Priya and Ravi give each other a high five. For once, Mr. Pumphrey is speechless. It lasts four seconds.',
  '“But why did it run out of bounce?” asks Lucia. So they test it with a rubber ball, and mark each bounce on the wall with tape. High. Lower. Lower still. Each time the ball hits the floor, it loses some of its energy. Some of it turns into that BOING you hear, and some into a tiny bit of heat. Try it with a tennis ball, then with a rolled-up sock. “The sock is OUT, folks, in the very first round!”',
  '{name} hands out a list, so everybody can try it at home with a grown-up. One: put an egg in a jar. Two: cover it with vinegar. Three: wait two whole days, which is the hardest part. Four: rinse it gently under the tap. Don’t eat it, and wash your hands after. Do your bouncing over a bowl, from very low down. “Most eggs can’t do what THAT egg did,” says {name}. “That egg was a legend,” whispers Mr. Pumphrey.',
  'Principal Okonkwo pins a blue ribbon on {name}’s table: Bounciest Science. And as everyone tidies up, Mr. Pumphrey commentates the slime cleanup, too: “He’s going for the mop… he’s going for the mop… HE’S GOT IT!”',
];

export default {
  id: 'squishy-science-fair',
  title: 'The Squishy Science Fair',
  mood: 'daytime',
  genre: 'funny',
  voice: 'curious-why',
  touches: ['oops-to-wow', 'ask-why'],
  blurb:
    'At the science fair there’s a fizzing volcano, squishy slime and a clock that runs on potatoes. But when {name}’s bouncy vinegar egg escapes, the whole school gives chase, with the gym teacher calling every bounce.',
  lesson: 'Noticing small things, like a shrinking bounce, solves big messes.',
  artStyle:
    'Zippy, high-energy ink-and-marker art with splashy watercolor fills and motion lines everywhere, like a comic-strip sports highlight: a school hall lined with science tables, a bubbling paper volcano, a bowl of neon-green slime, a potato clock with wires, a cardboard moon on a string. The bouncy egg is a glossy, see-through, slightly golden oval with little BOING bursts and a dotted bounce trail that gets lower each time. Mr. Pumphrey is a gym teacher in a tracksuit and whistle, always mid-shout into a microphone; Principal Okonkwo is tall and calm in a huge straw sunhat with plastic cherries; Priya and Ravi are twins in matching lab coats. Palette: slime green, volcano orange, ribbon blue and lots of bright white paper.',
  scenes: [
    'The busy science fair hall; Mr. Pumphrey at the microphone.',
    'Priya and Ravi’s volcano fizzing over.',
    'Ravi’s neighbor Lucia fishing with a magnet on a string over a tray of paper clips, a penny, a key and a leaf.',
    'Green slime and a potato clock ticking with wires and a coin.',
    'A tall glass of fizzy water with raisins bobbing up and down; two children giggling.',
    'A bowl of white goo made with cornstarch: one child punching it hard, another letting it drip through the fingers.',
    '{name}’s table: a jar of vinegar and a squishy, see-through egg.',
    'Mr. Pumphrey’s elbow bumping the table; the egg bouncing off.',
    'The egg sailing over the volcano with a big BOING.',
    'The egg bouncing past slime, potatoes and a cardboard moon.',
    '{name} and half the school chasing; Mr. Pumphrey shouting directions.',
    'A dotted bounce trail getting lower and lower; {name} noticing.',
    'Principal Okonkwo holding out her cherry sunhat, low to the floor.',
    'The egg landing safely in the hat between the cherries.',
    'A diagram-like view of an egg in vinegar with bubbles leaving the shell; {name} explaining at the microphone.',
    'Children dropping a rubber ball beside a wall with strips of tape at each lower bounce.',
    '{name}’s big how-to poster with four drawings: egg in a jar, vinegar, two suns, rinsing under a tap.',
    'A blue ribbon on {name}’s table; Mr. Pumphrey cheering a mop.',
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
      ask: 'How high should {name} drop the egg for the test: knee-high or a bit higher?',
      options: [
        {
          icon: '🦵',
          label: 'Knee-high',
          line: '{name} holds the egg knee-high, takes a breath, and lets go.',
        },
        {
          icon: '⬆️',
          label: 'A bit higher',
          line: '{name} holds the egg a bit higher, takes a breath, and lets go.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'How should {name} chase the egg: tiptoe fast or giant strides?',
      options: [
        {
          icon: '🩰',
          label: 'Tiptoe fast',
          line: '{name} tiptoes fast behind the egg, watching every boing.',
        },
        {
          icon: '🦶',
          label: 'Giant strides',
          line: '{name} takes giant strides behind the egg, watching every boing.',
        },
      ],
    },
  ],
} satisfies StarterStory;
