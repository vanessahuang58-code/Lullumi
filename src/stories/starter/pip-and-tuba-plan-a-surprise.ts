import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“TUBA! A SURPRISE!”',
  '“…Shh, Pippa.”',
  'Hide, Tuba! Hmm.',
  '“…I am a lamp.”',
  'Balloons! POP!',
  'Bigger! BIGGER!',
  '{name}: “Lumi’s here!”',
  'CRASH!',
  '“Oh no! Not wrapped!”',
  'Tuba’s pockets! Ribbons!',
  'Lumi helps!',
  '“Happy birthday!”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Pippa is small and very loud. Tuba is big and very quiet. “TUBA! It’s Lumi’s birthday! Let’s plan a SURPRISE!” “…Okay,” says Tuba.',
  '“A surprise is a SECRET! So we have to WHISPER!” shouts Pippa. “…Pippa,” says Tuba. “That was very loud.”',
  '“First, we HIDE!” Tuba hides behind the sofa. But Tuba is too big. One ear sticks out!',
  '“Then pretend to be a lamp!” “…I am a lamp,” says Tuba. Tuba sees a ribbon and puts it in a pocket.',
  '“Next, BALLOONS!” Pippa blows up lots of balloons. Tuba sits down on them. POP! “…Sorry.”',
  '“We need a DRUM! And a CAKE! And lots of pillows!” Pippa piles it all up, higher and higher.',
  '“Lumi is coming!” calls {name}. “I heard someone shout SURPRISE,” says Lumi. Pippa was so loud that Lumi heard it all!',
  'CRASH! The big pile falls down. The pillows, the balloons and the birthday banner all land on Tuba!',
  '“SURPRISE!” shouts Pippa. Then Pippa sees the present. “Oh no! We forgot to WRAP it!”',
  'Tuba looks in every pocket. There’s the ribbon! There’s some string, too! “…I keep things,” says Tuba.',
  '“Can I help?” asks Lumi. So they all wrap the present together. “This is the best surprise ever!” says Lumi.',
  '“Happy birthday, Lumi,” whispers Pippa. That was so quiet! Then Tuba shouts, “HAPPY BIRTHDAY!” That was so loud!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Pippa is small and LOUD. Tuba is big and quiet. “TUBA! Tomorrow is Lumi’s birthday! Let’s plan a SURPRISE! And {name} can be our lookout!” “…Okay,” says Tuba.',
  '“Surprises are SECRET. So we must WHISPER!” shouts Pippa. Tuba blinks, slowly. “…Pippa. That was not a whisper.”',
  '“PLAN ONE: HIDE!” Pippa hides in a teacup. Tuba hides behind the sofa. The sofa hides one of Tuba’s ears.',
  '“PLAN TWO: be a lamp!” “…I am a lamp,” says Tuba. “Lamps don’t have tails!” Tuba finds a ribbon and pockets it.',
  '“PLAN THREE: BALLOONS!” Pippa blows up thirty balloons. Tuba sits down. POP! “…Sorry.” Tuba pockets the balloon string.',
  '“PLAN FOUR: BIGGER!” A drum! A cake! A banner! A mountain of cushions! It piles up higher and higher. And louder.',
  '“Lumi is coming!” calls {name} from the window. “Already? WHY?” “I heard someone shout SURPRISE,” says Lumi, “three streets away.”',
  'CRASH! The cushion mountain slides. The balloons fly. The banner floats down, right on top of Tuba.',
  '“SURPRISE!” shouts Pippa. Then Pippa sees the present. “OH NO! WE FORGOT TO WRAP IT!” “…Oh no,” says Tuba.',
  'Tuba empties every pocket. Out come ribbons, string, a button and a shiny sweet wrapper. “…I keep things,” says Tuba.',
  '“Can I help?” asks Lumi. Lumi holds the corners. Tuba ties the bow. “Best surprise ever! I got to help make it!”',
  '“Happy birthday, Lumi,” whispers Pippa, very small. Everyone stares. Then Tuba takes a big breath. “HAPPY BIRTHDAY!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“TUBA! TUBA! Guess what! Tomorrow is Lumi’s birthday! Let’s plan a SURPRISE! A big one! And {name} can be our lookout!” Tuba thinks about it. “…A surprise,” says Tuba. “Okay.”',
  '“Surprises are SECRET. Nobody can know. So we must WHISPER!” shouts Pippa, as loud as a tiny mouse can shout. Tuba blinks, slowly. “…Pippa. That was not a whisper.”',
  '“PLAN ONE: HIDE!” Pippa hides in a teacup. Perfect! Tuba hides behind the sofa. Tuba is a hippo. The sofa hides one of Tuba’s ears. Just one.',
  '“PLAN TWO: be a lamp!” Tuba stands very still. “…I am a lamp.” “Lamps do NOT have tails, Tuba!” Tuba finds a ribbon on the floor and quietly pockets it.',
  '“PLAN THREE: BALLOONS!” Pippa blows up thirty balloons, puff, puff, puff. Tuba sits down to rest. POP! POP! POP! “…Sorry.” Tuba pockets the balloon strings.',
  '“PLAN FOUR: BIGGER!” A drum! A cake! A banner that says HAPPY BIRTHDAY! A mountain of cushions! Everything piles up higher and higher. And louder and LOUDER.',
  '“Lumi is coming!” calls {name} from the window. “Already? WHY?” squeaks Pippa. Lumi peeks in. “I heard someone shout SURPRISE PARTY,” says Lumi, “from three streets away.”',
  'CRASH! The cushion mountain slides. The drum rolls away, bom, bom, bom. The balloons fly up. And the big banner floats down, right on top of Tuba.',
  '“SURPRISE!” shouts Pippa anyway. Then Pippa sees the present, sitting on the table. Bare. “OH NO! WE FORGOT TO WRAP IT!” Tuba peeks out from the banner. “…Oh no.”',
  'Tuba empties every pocket, one by one. Out come ribbons, balloon strings, a button, a feather and a shiny sweet wrapper. “…I keep things,” says Tuba. “Just in case.”',
  '“Can I help?” asks Lumi. Lumi holds the corners. Pippa holds the tape. Tuba ties the bow with every ribbon at once. “Best surprise ever!” says Lumi. “I got to help make it!”',
  '“Happy birthday, Lumi,” whispers Pippa, very, very small. Everyone stares. Then Tuba takes a big, deep breath. “HAPPY BIRTHDAY!” Pippa’s first whisper. Tuba’s first shout.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“TUBA! TUBA! Guess what! Tomorrow is Lumi’s birthday! Let’s plan a SURPRISE! A big one! The biggest one ever! And {name} can be our lookout!” Tuba thinks about it for a long time. “…A surprise,” says Tuba. “Okay.”',
  '“Surprises are SECRET. Nobody can know. Not even the birds. So we must WHISPER!” shouts Pippa, as loud as a tiny mouse can shout. Tuba blinks, slowly. “…Pippa. That was not a whisper.”',
  '“PLAN ONE: HIDE!” Pippa hides in a teacup. Perfect! Tuba hides behind the sofa. But Tuba is a hippo, and the sofa is a sofa. The sofa hides one of Tuba’s ears. Just one.',
  '“PLAN TWO: be a lamp!” Tuba puts a lampshade on and stands very still. “…I am a lamp.” “Lamps do NOT have tails, Tuba!” Tuba finds a ribbon on the floor and quietly pockets it.',
  '“PLAN THREE: BALLOONS!” Pippa blows up thirty balloons, puff, puff, puff, until those tiny cheeks are pink. Tuba sits down to rest. POP! POP! POP! “…Sorry.” Tuba pockets the balloon strings.',
  '“PLAN FOUR: BIGGER!” A drum! A cake! A banner that says HAPPY BIRTHDAY! A mountain of cushions! A trumpet! Everything piles up higher and higher. And louder and LOUDER and LOUDER.',
  '“Lumi is coming!” calls {name} from the window. “Already? WHY?” squeaks Pippa. Lumi peeks around the door. “I heard someone shout SURPRISE PARTY,” says Lumi, “from three streets away. Twice.”',
  'CRASH! The cushion mountain slides. The drum rolls away, bom, bom, bom, down the hall. The balloons fly up to the ceiling. And the big banner floats down, right on top of Tuba.',
  '“SURPRISE!” shouts Pippa anyway. Then Pippa sees the present, sitting on the table. Bare. Not wrapped at all. “OH NO! WE FORGOT TO WRAP IT!” Tuba peeks out from under the banner. “…Oh no.”',
  'Tuba empties every pocket, one by one. Out come ribbons, balloon strings, a button, a feather, a bottle cap and a shiny sweet wrapper. “…I keep things,” says Tuba quietly. “Just in case.”',
  '“Can I help?” asks Lumi. Lumi holds the corners. Pippa holds the tape. Tuba ties the bow with every ribbon at once. It is enormous. “Best surprise ever!” says Lumi. “I got to help make it!”',
  '“Happy birthday, Lumi,” whispers Pippa, very, very small. Everyone stares. Nobody knew Pippa could do that. Then Tuba takes a big, deep breath. “HAPPY BIRTHDAY!” Pippa’s first whisper. Tuba’s first shout.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  '“TUBA! TUBA! TUBA! Guess what! Tomorrow is Lumi’s birthday! Let’s plan a SURPRISE! A big one! The biggest one in the history of birthdays! And {name} can be our lookout!” Tuba thinks about it for a long time. “…A surprise,” says Tuba. “Okay.”',
  '“Surprises are SECRET. Nobody can know. Not even the birds. Not even the worms. So we must WHISPER!” shouts Pippa, as loud as a tiny mouse can possibly shout. Tuba blinks, slowly. “…Pippa. That was not a whisper.”',
  '“PLAN ONE: HIDE!” Pippa hides in a teacup. Perfect! Tuba hides behind the sofa. But Tuba is a hippo, and the sofa is only a sofa. The sofa hides one of Tuba’s ears. Just one. The small one.',
  '“PLAN TWO: be a lamp!” Tuba puts a lampshade on and stands very, very still. “…I am a lamp.” “Lamps do NOT have tails, Tuba! Or toes!” Tuba finds a curly ribbon on the floor and quietly pockets it.',
  '“PLAN THREE: BALLOONS!” Pippa blows up thirty balloons, puff, puff, puff, until those tiny cheeks are as pink as strawberries. Tuba sits down to rest. POP! POP! POP! “…Sorry.” Tuba pockets the balloon strings.',
  '“PLAN FOUR: BIGGER!” A drum! A cake! A banner that says HAPPY BIRTHDAY! A mountain of cushions! A trumpet! A kazoo! Everything piles up higher and higher and wobblier. And louder and LOUDER and LOUDER.',
  '“Lumi is coming!” calls {name} from the window. “Already? But WHY?” squeaks Pippa. Lumi peeks around the door, looking puzzled. “I heard someone shout SURPRISE PARTY,” says Lumi, “from three streets away. Twice. So I came to see.”',
  'CRASH! The cushion mountain slides. The drum rolls away, bom, bom, bom, all the way down the hall. The balloons fly up and bump the ceiling. And the big banner floats down, gently, right on top of Tuba.',
  '“SURPRISE!” shouts Pippa anyway, because you have to. Then Pippa sees the present, sitting on the table. Bare. Not wrapped at all. “OH NO! WE FORGOT TO WRAP IT!” Tuba peeks out from under the banner. “…Oh no.”',
  'Tuba empties every pocket, one by one. Out come ribbons, balloon strings, a button, a feather, a bottle cap, a tiny bell and a shiny sweet wrapper. “…I keep things,” says Tuba quietly. “Just in case. This is the case.”',
  '“Can I help?” asks Lumi. Lumi holds the corners. Pippa holds the tape. {name} holds the scissors, carefully. Tuba ties the bow with every single ribbon at once. It is enormous. “Best surprise ever!” says Lumi. “I got to help make it!”',
  '“Happy birthday, Lumi,” whispers Pippa, very, very small. Everyone stares. Nobody knew Pippa could do that, not even Pippa. Then Tuba takes a big, deep breath. “HAPPY BIRTHDAY!” Pippa’s first whisper. Tuba’s first shout. Both perfect.',
];

export default {
  id: 'pip-and-tuba-plan-a-surprise',
  title: 'Pippa and Tuba Plan a Surprise',
  mood: 'daytime',
  genre: 'funny',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'pile-up'],
  blurb:
    'Tiny, loud Pippa the mouse and huge, quiet Tuba the hippo plan a secret surprise for Lumi’s birthday, with {name} as lookout. But Pippa cannot whisper, and Tuba cannot hide.',
  lesson: 'The best surprises are the ones we make together.',
  artStyle:
    'Simple, bold cartoon art with clean thick outlines and flat, cheerful color on plain pastel backgrounds, so the two friends and their faces do all the work: Pippa is a tiny grey mouse with huge pink ears, a red bow and a wide-open shouting mouth, always drawn with big capital-letter speech; Tuba is an enormous, gentle lilac hippo with tiny ears, soft eyes and bulging pockets on a striped apron, always drawn with small speech and three dots. A cozy living room that fills up with a teacup, a lampshade, thirty balloons, a drum, a cushion mountain and a HAPPY BIRTHDAY banner. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Pippa shouting up at Tuba; the child at the window as lookout.',
    'Pippa trying to whisper with a huge mouth; Tuba blinking.',
    'Pippa in a teacup; Tuba behind a sofa with one ear hidden.',
    'Tuba standing still in a lampshade, tail showing, pocketing a ribbon.',
    'Thirty balloons; Tuba sitting on one with a POP.',
    'A tall wobbly pile of cushions, drum, cake and banner.',
    'The child pointing out the window; Lumi peeking in the door.',
    'Everything crashing down; the banner landing on Tuba.',
    'Pippa staring at a bare, unwrapped present on the table.',
    'Tuba emptying pockets: ribbons, strings, a button, a feather.',
    'Lumi holding the corners while Tuba ties an enormous bow.',
    'Pippa whispering, Tuba shouting, everyone laughing.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'What present should {name} help pick for Lumi: a star kite or a stripy scarf?',
      options: [
        {
          icon: '🪁',
          label: 'A star kite',
          line: '{name} picks a star kite. “PERFECT!” shouts Pippa.',
        },
        {
          icon: '🧣',
          label: 'A stripy scarf',
          line: '{name} picks a stripy scarf. “PERFECT!” shouts Pippa.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} use to wrap the present: the fallen banner or the spotty tablecloth?',
      options: [
        {
          icon: '🎉',
          label: 'The banner',
          line: '{name} grabs the fallen banner. Just the right size!',
        },
        {
          icon: '🔴',
          label: 'The tablecloth',
          line: '{name} grabs the spotty tablecloth. Just the right size!',
        },
      ],
    },
  ],
} satisfies StarterStory;
