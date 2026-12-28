import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Science fair day!',
  'FIZZ! Volcano!',
  'Squish! Tick-tock!',
  '{name}’s bouncy egg!',
  'Boing! Uh-oh!',
  'The egg is loose!',
  'Boing, boing, boing!',
  'Chase, {name}, chase!',
  'Lower… and lower…',
  'Hat out, low!',
  'Plip! Caught!',
  'A ribbon! Hooray!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s the science fair at school! The kids will show what they made. Mr. Pumphrey has a microphone, and he tells everyone what’s happening.',
  'Priya and Ravi made a little volcano. They pour something in it, and… FIZZ! Bubbles come out all over!',
  'The next kid made some green, squishy slime. Another kid made a clock that runs on potatoes! Tick-tock!',
  '{name} put an egg in vinegar for two days. The hard shell went away! Now the egg is squishy, like a rubber ball.',
  'Boing! The egg bounces! “WOW!” shouts Mr. Pumphrey. But his arm bumps the table. Uh-oh! The egg bounces away!',
  '“Look out, everyone!” shouts Mr. Pumphrey. “The egg is LOOSE!”',
  'Boing! It goes over the slime! Boing! It goes past the potato clock!',
  'Everyone runs after it. “It’s going left!” shouts Mr. Pumphrey. “Now it’s going right!”',
  '{name} watches the egg. Each time it bounces, it doesn’t go as high. Soon it will stop!',
  'The principal is standing by the door. She has a very big hat. “Hold your hat down low!” says {name}.',
  'Boing… boing… plip! The egg lands right in the hat! It didn’t break! “WHAT A CATCH!” shouts Mr. Pumphrey.',
  'The principal gives {name} a blue ribbon. It says, “The Bounciest Science!” Hooray!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s science fair day at Pebblebrook School! Mr. Pumphrey, who talks like a sports announcer about everything, grabs the microphone. “Gooood morning, scientists!”',
  'Priya and Ravi pour vinegar on baking soda. FIZZ! Their volcano bubbles over. “The bubbles are gas!” says Priya.',
  'Next table: SQUISH goes the green slime. Next: two potatoes, a nail and a copper coin make the tiniest bit of electricity. Tick-tock!',
  'Then there’s {name}’s project. An egg sat in vinegar for two days. The hard shell fizzed away. Now it’s squishy and rubbery!',
  'Boing! The egg bounces. “AND THE CROWD GOES WILD!” booms Mr. Pumphrey. His elbow bumps the table. Off the egg bounces!',
  '“The egg is LOOSE, folks!” shouts Mr. Pumphrey. “It’s heading for the volcano! It’s over the volcano!”',
  'Boing over the slime! Boing past the potato clock! Boing off a model of the moon! Everyone gasps.',
  '{name} chases. Priya and Ravi chase. And Mr. Pumphrey keeps calling it: “Left! Now right! It’s going for the gym!”',
  'Then {name} notices something. Every bounce is a little lower than the one before. The egg is running out of bounce!',
  'Principal Okonkwo is by the gym door, in her huge sunhat with plastic cherries. “Hold your hat out, low!” calls {name}.',
  'Boing… boing… plip. The egg lands softly in the hat, right between the cherries. “WHAT A CATCH!” yells Mr. Pumphrey.',
  'The principal pins a blue ribbon on the table: Bounciest Science. And Mr. Pumphrey commentates the slime cleanup.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s science fair day at Pebblebrook School! Mr. Pumphrey, who talks like a sports announcer about everything, even sandwiches, grabs the microphone. “Gooood morning, scientists! Let’s get FIZZY!”',
  'Priya and Ravi pour vinegar onto baking soda. FIZZ! Their paper volcano bubbles over the top. “Those bubbles are a gas,” says Ravi, “made when the two mix!”',
  'Next table: SQUISH goes a bowl of green slime. Next: two potatoes, a nail and a copper coin make a tiny bit of electricity, enough for a little clock. Tick-tock!',
  'Then there’s {name}’s project. An egg sat in a jar of vinegar for two whole days. The hard shell fizzed away, and now only a squishy, rubbery skin is left!',
  'Boing! It bounces back up! “AND THE CROWD GOES WILD!” booms Mr. Pumphrey, throwing his arms up. His elbow bumps the table. Off the egg bounces!',
  '“The egg is LOOSE, folks!” shouts Mr. Pumphrey into the microphone. “It’s heading for the volcano! It’s over the volcano! What a jump!”',
  'Boing over the slime! Boing past the potato clock! Boing off a cardboard model of the moon! Every single scientist in the hall gasps.',
  '{name} chases. Priya and Ravi chase. And Mr. Pumphrey keeps calling every bounce: “Left! Now right! Folks, it’s going for the gym doors!”',
  'Then {name} notices something small. Every bounce is a little lower than the one before. The egg is running out of bounce! It just needs a soft place to land.',
  'Principal Okonkwo is standing by the gym doors in her enormous sunhat with plastic cherries on top. “Take off your hat and hold it out, low!” calls {name}.',
  'Boing… boing… plip. The egg lands softly in the hat, right between the cherries, not even a crack. “WHAT A CATCH!” yells Mr. Pumphrey. “UNBELIEVABLE!”',
  'Principal Okonkwo pins a blue ribbon on {name}’s table: Bounciest Science. And Mr. Pumphrey commentates the slime cleanup: “He’s going for the mop… he’s got it!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s science fair day at Pebblebrook School! Mr. Pumphrey, the gym teacher, who talks like a sports announcer about everything, even sandwiches, grabs the microphone. “Gooood morning, scientists! Let’s get FIZZY!”',
  'Priya and Ravi pour vinegar onto baking soda. FIZZ! Their paper volcano bubbles all over the table. “Those bubbles are a gas,” explains Ravi, “made when the vinegar and baking soda mix!”',
  'Next table: SQUISH goes a big bowl of green slime. Next: two potatoes, a nail and a copper coin make a tiny bit of electricity, just enough to run a little clock. Tick-tock!',
  'Then there’s {name}’s project. An egg sat in a jar of vinegar for two whole days. The vinegar fizzed the hard shell away, and now only a squishy, see-through, rubbery skin is left!',
  'Boing! It bounces right back up to {name}’s hand! “AND THE CROWD GOES WILD!” booms Mr. Pumphrey, throwing both arms up. His elbow bumps the table. Off the egg bounces, all by itself!',
  '“The egg is LOOSE, folks!” shouts Mr. Pumphrey into the microphone. “It’s heading for the volcano! It’s over the volcano! I have never seen a jump like that in all my years!”',
  'Boing over the slime! Boing past the potato clock! Boing off a cardboard model of the moon, and back again! Every single scientist in the hall gasps at once.',
  '{name} chases. Priya and Ravi chase. Half the school chases. And Mr. Pumphrey keeps calling every bounce: “Left! Now right! Folks, it’s going for the gym doors!”',
  'Then {name} notices something small. Every bounce is a little lower than the one before. The egg is running out of bounce! Soon it will hardly hop at all. It just needs a soft place to land.',
  'Principal Okonkwo is standing by the gym doors in her enormous sunhat with plastic cherries on top. “Take off your hat and hold it out, low to the floor!” calls {name}. Mr. Pumphrey shouts, “Two steps left!”',
  'Boing… boing… plip. The egg lands softly in the hat, right between the cherries, without even a crack. “WHAT A CATCH!” yells Mr. Pumphrey. “UNBELIEVABLE! Somebody get that hat a trophy!”',
  'Principal Okonkwo pins a blue ribbon on {name}’s table: Bounciest Science. And Mr. Pumphrey commentates the slime cleanup, too: “He’s going for the mop… he’s going for the mop… he’s got it!”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s science fair day at Pebblebrook School! Mr. Pumphrey, the gym teacher, who talks like a sports announcer about absolutely everything, even sandwiches and shoelaces, grabs the microphone. “Gooood morning, scientists! Let’s get FIZZY!”',
  'Priya and Ravi pour vinegar onto baking soda. FIZZ! Their paper volcano bubbles all over the table and onto Ravi’s shoes. “Those bubbles are a gas,” explains Ravi, wiping his sneaker, “made when the vinegar and baking soda mix!”',
  'Next table: SQUISH goes a big bowl of green slime. Next: two potatoes, a nail and a copper coin make a tiny bit of electricity, just enough to run a little clock. Tick-tock! A potato is telling the time!',
  'Then there’s {name}’s project. An egg sat in a jar of vinegar for two whole days. The vinegar slowly fizzed the hard shell away, and now only a squishy, see-through, rubbery skin is left, holding everything inside!',
  'Boing! It bounces right back up to {name}’s hand, like a rubber ball! “AND THE CROWD GOES WILD!” booms Mr. Pumphrey, throwing both arms in the air. His elbow bumps the table. Off the egg bounces, all by itself!',
  '“The egg is LOOSE, folks!” shouts Mr. Pumphrey into the microphone. “It’s heading for the volcano! It’s over the volcano! I have never seen a jump like that in all my years of coaching!”',
  'Boing over the slime! Boing past the potato clock! Boing off a cardboard model of the moon, and back again! Every single scientist in the hall gasps at once, and somebody drops a magnet.',
  '{name} chases. Priya and Ravi chase. Half the school chases. And Mr. Pumphrey keeps calling every bounce like the last minute of a championship game: “Left! Now right! Folks, it’s going for the gym doors!”',
  'Then {name} notices something small. Every bounce is a little lower than the one before. The egg is running out of bounce! Soon it will hardly hop at all. It doesn’t need to be grabbed. It just needs a soft place to land.',
  'Principal Okonkwo is standing by the gym doors in her enormous sunhat with plastic cherries on top. “Please take off your hat and hold it out, low to the floor!” calls {name}. Mr. Pumphrey helps: “Two steps left, Principal!”',
  'Boing… boing… plip. The egg lands softly in the hat, nestled right between the cherries, without even a crack. “WHAT A CATCH!” yells Mr. Pumphrey. “UNBELIEVABLE! Somebody get that hat a trophy!”',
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
    'Green slime and a potato clock ticking with wires and a coin.',
    '{name}’s table: a jar of vinegar and a squishy, see-through egg.',
    'Mr. Pumphrey’s elbow bumping the table; the egg bouncing off.',
    'The egg sailing over the volcano with a big BOING.',
    'The egg bouncing past slime, potatoes and a cardboard moon.',
    '{name} and half the school chasing; Mr. Pumphrey shouting directions.',
    'A dotted bounce trail getting lower and lower; {name} noticing.',
    'Principal Okonkwo holding out her cherry sunhat, low to the floor.',
    'The egg landing safely in the hat between the cherries.',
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
      afterPage: 4,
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
      afterPage: 8,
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
