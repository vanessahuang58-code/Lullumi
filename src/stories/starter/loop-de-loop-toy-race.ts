import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '{name} builds a track!',
  'Five cars. Wheels together!',
  '3, 2, 1, GO!',
  'Loop-de-loop!',
  'Jump! Oops! Plop!',
  'Car down! Help!',
  'Seven books, says Marvin.',
  'Build a bridge!',
  'Roll, roll, roll.',
  'Up! Down! Zoom!',
  'Everyone wins!',
  'Sock Splash! Again!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} makes a race track for toy cars. It goes all around the bedroom! It has a big loop. It has a jump made from a slipper.',
  'Here are the five cars! Rita is a race car. Bumper is a monster truck. Marvin is a digger. Ladder Lou is a fire truck. And Lugnut is little. They always say, “Wheels together! Nobody left behind!”',
  'Lumi tells everyone when to start. Count with Lumi! Three, two, one, GO!',
  'They go up and around the loop! They’re upside down! Lugnut is the smallest car. He wants to be the fastest.',
  'Now they jump over the slipper. But Lugnut goes too fast! Wheee! He flies off the track and lands in the laundry basket!',
  '“Stop! We lost a car!” says Lumi. All the cars stop. Lugnut is stuck on a big pile of socks.',
  '“We need a bridge to get him,” says {name}. “How long does it have to be?” Marvin loves to count. “Seven books long!”',
  '{name} puts the books in a line. It’s a bridge! Ladder Lou puts out his ladder on the side, so nobody will fall.',
  'Lugnut rolls over the bridge, very slowly. One, two, three… He’s safe! “Nobody left behind!”',
  'Now they can race again! They go up the bookshelf. They go down the hills in the blanket. Vroom, vroom!',
  'All five cars get to the end together. “Everyone wins!” shouts Lumi.',
  'Lugnut had fun in the socks. So now the basket is part of the track! Plop! “Again!” says Lugnut.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} builds a race track all around the bedroom: a loop-de-loop, a slipper jump, and Bookshelf Mountain. Marvin the digger counts the pieces. “Twenty-three!”',
  'Roll call! Rita the racer. Bumper the monster truck. Marvin, who counts everything. Ladder Lou the fire truck. And little Lugnut. “Wheels together! Nobody left behind!”',
  'Lumi is the announcer, with a cardboard-tube megaphone. “Racers, ready? Count with me! 3, 2, 1, GO!”',
  'Round the loop-de-loop they go! Upside down and round again! Little Lugnut is the smallest, so he always tries to be the fastest.',
  'Here comes the slipper jump! Lugnut zooms way too fast. Wheee! He flies off the track and lands, plop, in the laundry basket.',
  '“Car down!” calls Lumi. The whole team stops. Lugnut is stuck on top of a sock mountain, and the basket is too far from the track.',
  '“We need a bridge,” says {name}. “But how long?” Marvin counts the gap. “Seven books long!” For once, nobody groans at his counting.',
  '{name} lays the books down, one to seven. Ladder Lou stretches the ladder over as a railing. Bumper holds it steady.',
  'Lugnut rolls across, slow and careful. Count his wheels going round! One, two, three, four, five… safe! “Nobody left behind!”',
  'Back on the track, all together! Up Bookshelf Mountain, down the blanket hills, round the bed post. Vroom, vroom!',
  'They cross the finish line side by side, and Lugnut is last, by one nose. Lumi shouts, “Last car’s home! Everyone wins!”',
  'Now the laundry basket is part of the track. It’s called Sock Splash. Marvin counts the socks: “Fourteen.” Lugnut zooms in on purpose. Plop!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} builds a race track all the way around the bedroom: a loop-de-loop, a jump over a fluffy slipper, and Bookshelf Mountain. Marvin the digger counts every piece out loud. “Twenty-three! Twenty-three pieces!”',
  'Roll call! Rita the red racer, super fast! Bumper the monster truck, big wheels! Marvin the digger, who counts absolutely everything! Ladder Lou the fire truck, stretchy ladder! And little Lugnut, the smallest car, with the biggest spoiler. “Wheels together! Nobody left behind!”',
  'Lumi is the announcer, with a megaphone made from a cardboard tube. “Racers, are you ready? Count down with me! Three… two… one… GO!” Off they zoom across the rug!',
  'Round the loop-de-loop they go! Upside down and round again! One, two, three, four cars make it round. Little Lugnut is the smallest, so he always tries extra hard to be the fastest.',
  'Here comes the slipper jump! Lugnut zooms way, way too fast. Wheeee! He flies right off the track, spins in the air, and lands, plop, in the laundry basket.',
  '“Car down! Car down!” calls Lumi. The whole team screeches to a stop. Lugnut is stuck on top of a sock mountain, and the laundry basket is much too far from the track.',
  '“We need a bridge,” says {name}. “But how long?” Marvin rolls up and counts the gap with his scoop. “Seven books long, exactly!” For once, nobody groans at his counting. They cheer.',
  '{name} lays the books down in a line, counting with Marvin: one, two, three, four, five, six, seven. Ladder Lou stretches the ladder across as a railing. Bumper parks at the end to hold it steady.',
  'Lugnut rolls across the bridge, slow and careful, not one bit fast. Count his wheels going round! One, two, three, four, five… he’s safe! “Wheels together!” shouts the team. “Nobody left behind!”',
  'Back on the track, all together this time! Up Bookshelf Mountain, down the blanket hills, round the bed post and along the windowsill straight. Vroom, vroom, vroom! Nobody rushes ahead.',
  'They cross the masking-tape finish line side by side, and Lugnut comes in last, by one tiny nose. Lumi shouts through the megaphone, “Last car’s home! That means everyone wins!”',
  'Now the laundry basket is part of the track. It’s called Sock Splash. Marvin counts the socks: “Fourteen. And one with a hole.” And Lugnut zooms in, on purpose, again and again. Plop! Plop!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} builds a race track all the way around the bedroom: a loop-de-loop, a jump over a fluffy slipper, and the steep climb up Bookshelf Mountain. Marvin the digger counts every piece out loud. “Twenty-three! Twenty-three whole pieces!”',
  'Roll call! Rita the red racer, super fast! Bumper the monster truck, big bouncy wheels! Marvin the digger, who counts absolutely everything! Ladder Lou the fire truck, stretchy ladder! And little Lugnut, the smallest car, with the biggest spoiler. “Wheels together! Nobody left behind!”',
  'Lumi is the announcer today, with a megaphone made from a cardboard tube. “Racers, are you ready? Count down with me, nice and loud! Three… two… one… GO!” Off they zoom across the rug!',
  'Round the loop-de-loop they go! Upside down and round again, with a clackety-clack! One, two, three, four cars make it round. Little Lugnut is the smallest, so he always tries extra, extra hard to be the fastest.',
  'Here comes the slipper jump! Lugnut zooms way, way, way too fast. Wheeee! He flies right off the end of the track, spins twice in the air, and lands, plop, in the laundry basket.',
  '“Car down! Car down!” calls Lumi through the megaphone. The whole team screeches to a stop. Lugnut is stuck on top of a sock mountain, wheels spinning, and the laundry basket is much too far from the track.',
  '“We need a bridge,” says {name}. “But how long should it be?” Marvin rolls up and counts the gap with his scoop. “Seven books long, exactly!” For once, nobody groans at all his counting. They cheer instead.',
  '{name} lays the books down in a careful line, counting with Marvin: one, two, three, four, five, six, seven. Ladder Lou stretches the ladder across as a railing. Bumper parks at the far end to hold it steady.',
  'Lugnut rolls across the bridge, slow and careful, not one bit fast this time. Count his wheels going round! One, two, three, four, five… he’s safe! “Wheels together!” shouts the whole team. “Nobody left behind!”',
  'Back on the track, all together this time! Up Bookshelf Mountain, down the wrinkly blanket hills, round the bed post and along the windowsill straight. Vroom, vroom, vroom! Nobody rushes ahead, not even Rita.',
  'They cross the masking-tape finish line side by side, and Lugnut comes in last, by one tiny nose. Lumi shouts through the megaphone, “Last car’s home! And when the last car is home, everyone wins!”',
  'Now the laundry basket is a brand-new part of the track. It’s called Sock Splash. Marvin counts the socks: “Fourteen. And one with a hole.” And Lugnut zooms into it, on purpose, again and again. Plop! Plop! Plop!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  '{name} builds a race track all the way around the bedroom: a loop-de-loop, a jump over a fluffy slipper, and the steep climb up Bookshelf Mountain. Marvin the digger counts every piece out loud, the way he always does. “Twenty-three! Twenty-three whole pieces! And one spare!”',
  'Roll call! Rita the red racer, super fast! Bumper the monster truck, big bouncy wheels! Marvin the digger, who counts absolutely everything, even sneezes! Ladder Lou the fire truck, stretchy ladder! And little Lugnut, the smallest car, with the biggest spoiler. “Wheels together! Nobody left behind!”',
  'Lumi is the announcer today, with a megaphone made from a cardboard tube and a tie made from a ribbon. “Racers, are you ready? Count down with me, nice and loud! Three… two… one… GO!” Off they zoom across the rug, past the sleeping cat!',
  'Round the loop-de-loop they go! Upside down and round again, with a clackety-clackety-clack! One, two, three, four cars make it round. Little Lugnut is the smallest, so he always tries extra, extra hard to be the fastest, which is not always a good idea.',
  'Here comes the slipper jump! Lugnut zooms way, way, way too fast. Wheeee! He flies right off the end of the track, spins twice in the air like a pancake, and lands, plop, in the laundry basket. The cat opens one eye, then closes it again.',
  '“Car down! Car down!” calls Lumi through the megaphone. The whole team screeches to a stop. Lugnut is stuck on top of a mountain of socks, wheels spinning in the air, and the laundry basket is much too far from the track to roll back.',
  '“We need a bridge,” says {name}. “But how long should it be?” Marvin rolls up and measures the gap with his scoop, very seriously. “Seven books long, exactly!” For once, nobody groans at all his counting. Everybody cheers instead, and Marvin goes a little bit pink.',
  '{name} lays the books down in a careful line, counting along with Marvin: one, two, three, four, five, six, seven. Ladder Lou stretches the ladder across as a railing. Bumper parks at the far end to hold it steady. Rita checks that every book is flat.',
  'Lugnut rolls across the bridge, slow and careful, not one bit fast this time. Count his wheels going round with him! One, two, three, four, five… he’s safe! “Wheels together!” shouts the whole team, honking and beeping. “Nobody left behind!”',
  'Back on the track, all together this time! Up Bookshelf Mountain, down the wrinkly blanket hills, round the bed post and along the windowsill straight, where the sun is warm. Vroom, vroom, vroom! Nobody rushes ahead, not even Rita, who really, really wants to.',
  'They cross the masking-tape finish line side by side, and Lugnut comes in last, by one tiny nose. Lumi shouts through the cardboard megaphone, “Last car’s home! And on this team, when the last car is home, everyone wins!” Honk, honk, hooray!',
  'Now the laundry basket is a brand-new part of the track. It’s called Sock Splash. Marvin counts the socks: “Fourteen. And one with a hole. And one that isn’t a sock, it’s a mitten.” And Lugnut zooms into it, on purpose, again and again. Plop! Plop! Plop!',
];

export default {
  id: 'loop-de-loop-toy-race',
  title: 'The Loop-de-Loop Toy Race',
  mood: 'daytime',
  genre: 'adventure',
  voice: 'rescue-mission',
  touches: ['vehicles-with-faces', 'counting-along'],
  blurb:
    '{name}’s toy cars race round the bedroom: loop-de-loop, slipper jump, Bookshelf Mountain. When little Lugnut flies into the laundry basket, the whole team, and Marvin’s endless counting, come to the rescue.',
  lesson: 'On a good team, nobody gets left behind, and everyone wins together.',
  artStyle:
    'Crisp, playful cut-paper collage with bold flat shapes and photo-like textures of real things (wood grain, knitted socks, book spines), seen from a toy car’s low-down view so the bedroom feels huge: an orange plastic track with a loop-de-loop, a fluffy pink slipper jump, a tall Bookshelf Mountain, wrinkly blanket hills, a wicker laundry basket overflowing with striped socks, a masking-tape finish line and a sleeping tabby cat. The toy cars have headlight eyes and bumper smiles: Rita is a sleek red racer, Bumper a green monster truck with huge wheels, Marvin a yellow digger with a little scoop, Ladder Lou a red fire truck with a stretchy silver ladder, and tiny blue Lugnut has a comically big spoiler. Lumi is a small orange fox with a white-tipped tail and a cardboard-tube megaphone. Fast, funny and bright, never scary.',
  scenes: [
    'The child building an orange track around the bedroom; Marvin counting pieces.',
    'Five toy cars lined up for roll call at the start.',
    'Lumi with a cardboard-tube megaphone counting down; cars zooming off.',
    'Cars going upside down round the loop-de-loop.',
    'Tiny Lugnut flying off the slipper jump toward the laundry basket.',
    'Lugnut stuck on a mountain of socks; the team stopped on the track.',
    'Marvin measuring the gap with his scoop, very seriously.',
    'A bridge of seven books with Ladder Lou’s ladder as a railing.',
    'Lugnut rolling carefully across the book bridge.',
    'All five cars climbing Bookshelf Mountain together.',
    'Five cars crossing the masking-tape finish line side by side.',
    'Lugnut plopping into the laundry basket on purpose: Sock Splash.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'What should {name} wave as the starting flag?',
      options: [
        {
          icon: '🧦',
          label: 'A stripy sock',
          line: '{name} holds up a stripy sock as the starting flag. The cars rev their engines.',
        },
        {
          icon: '🏁',
          label: 'A tea towel',
          line: '{name} holds up a checked tea towel as the starting flag. The cars rev their engines.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} use to build the bridge?',
      options: [
        {
          icon: '📚',
          label: 'Picture books',
          line: '“Picture books it is!” says {name}, pulling seven from the shelf.',
        },
        {
          icon: '📘',
          label: 'Fat storybooks',
          line: '“Fat storybooks it is!” says {name}, pulling seven from the shelf.',
        },
      ],
    },
  ],
} satisfies StarterStory;
