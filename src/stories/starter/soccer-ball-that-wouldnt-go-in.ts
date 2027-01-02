import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Soccer day! Go, team!',
  'Tweet! “Hi! I’m Bouncy!”',
  'Kick! Eek! Not the net!',
  'Splat! The snack table!',
  'Up a tree! Under a shirt!',
  'No goals. Puff, puff.',
  '“A spiderweb!” Bouncy is scared.',
  'Hmm. Soft. Swingy.',
  '“A hammock!” says {name}.',
  'Kick! “Cozy!” GOAL!',
  'Good game! High five!',
  'A pillow. Zzz.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s soccer day! {name}, Lumi and Nova are on a team called the Comets. They will play Bo the badger and his team, the Badgers.',
  'Tweet! goes the whistle. Then the ball opens its eyes and winks! “Hello! I’m Bouncy!” It’s a talking ball!',
  '{name} kicks Bouncy at the goal. But Bouncy turns and rolls the other way! “Eek! Not the net!”',
  'Bo kicks Bouncy at the other goal. But Bouncy won’t go in that one! Bouncy flies over it and lands on the snack table. Splat!',
  'Now Bouncy tries to get away! Bouncy bounces up a tree. Bouncy hides under Nova’s shirt. Bouncy rolls between Lumi’s legs!',
  'Nobody can score a goal, because Bouncy won’t go in the net. It’s zero to zero. Everyone is so tired that they flop on the grass.',
  '{name} picks up Bouncy. “Why won’t you go in?” “I’m scared!” whispers Bouncy. “The net looks like a big spiderweb!”',
  '{name} looks at the net. It is soft, and it swings in the wind. It looks just like the hammock, the swinging bed that Nova naps in!',
  '“It’s not a spiderweb, Bouncy,” says {name}. “It’s a cozy bed for a tired ball!” Bouncy yawns. “I am very tired.”',
  'There is one minute left. Bo kicks. This time, Bouncy isn’t scared and rolls right into the net. “Ahh, so cozy!” GOAL! The Badgers win!',
  'The Comets cheer for the Badgers. “We got a goal because you helped Bouncy,” Bo tells {name}. “Thank you!” They all share orange slices.',
  'Now every net has a little pillow in it. After each goal, Bouncy takes a nap. Zzz.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Saturday is the big soccer game! {name}, Lumi and Nova play for the Comets. Bo the badger and his friends play for the Badgers.',
  'Tweet! The owl referee blows the whistle. Then the ball opens its eyes and winks. “Hello! I’m Bouncy! Let’s play!” A talking ball!',
  '{name} dribbles down the field and kicks Bouncy toward the goal. But right before the net, Bouncy swerves away! “Eek! Not the net!”',
  'Bo kicks Bouncy at the other goal. Bouncy zigzags, flies over the net and lands right in the snack table. SPLAT! Orange slices everywhere!',
  'Bouncy bounces up a tree. Bouncy hides under Nova’s shirt. Bouncy rolls through Lumi’s legs, again and again and again!',
  'Nobody can score, because Bouncy won’t go in the net. It is zero to zero. Both teams flop down on the grass, puffing and panting.',
  '{name} picks Bouncy up gently. “Why won’t you go in the goal?” Bouncy whispers, “The net looks like a giant spiderweb. I’m scared!”',
  '{name} looks closely at the net. It is soft and droopy and swingy… just like the hammock Nova likes to nap in!',
  '“Bouncy, it’s not a spiderweb,” says {name}. “It’s a hammock! A cozy hammock for tired balls.” Bouncy yawns. “I am very tired.”',
  'One minute left. Bo kicks. Bouncy rolls happily into the net. “Ahhh, cozy!” GOAL! The Badgers win, one to zero!',
  'The Comets cheer for the Badgers. Bo runs over to {name}. “We only scored because you helped Bouncy. Thank you!” They share orange slices.',
  'Now every soccer net in town has a little pillow in it. And after every goal, Bouncy takes a tiny nap. Zzz.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Saturday is the big soccer game in Comet Park! {name}, Lumi and Nova play for the Comets, in blue shirts. Bo the badger and his friends play for the Badgers, in stripes. Everyone stretches and bounces on their toes.',
  'Tweet! The owl referee blows her whistle. Then the ball opens two little eyes and winks. “Hello, everyone! I’m Bouncy! Let’s play!” Nobody has ever seen a talking ball before.',
  '{name} dribbles all the way down the field and kicks Bouncy straight toward the goal. But right before the net, Bouncy swerves sideways! “Eek! Not the net! Anything but the net!”',
  'Bo kicks Bouncy toward the other goal. Bouncy zigzags, flies right over the net, and lands in the middle of the snack table. SPLAT! Orange slices fly everywhere!',
  'Bouncy bounces up into a tree. Bouncy hides under Nova’s shirt. Bouncy rolls through Lumi’s legs, again and again and again, giggling the whole time!',
  'Nobody can score a single goal. It is zero to zero. Both teams flop down on the grass, puffing and panting and very, very confused.',
  '{name} picks Bouncy up gently. “Bouncy, why won’t you go in the goal?” Bouncy’s eyes fill with tears. “The net looks like a giant spiderweb,” he whispers. “I’m scared of it!”',
  '{name} walks over and looks very closely at the net. It is soft and droopy and swingy… just like the hammock in the backyard where Nova likes to take her naps!',
  '“Bouncy, it’s not a spiderweb,” says {name}. “It’s a hammock! A cozy hammock for tired balls to rest in.” Bouncy yawns a big yawn. “I am very, very tired.”',
  'One minute left. Bo runs up and kicks. Bouncy rolls happily into the net and snuggles in. “Ahhh, so cozy!” GOAL! The Badgers win, one to zero!',
  'The Comets cheer for the Badgers. Bo runs over and shakes {name}’s hand. “We only scored because you helped Bouncy. Thank you!” Then both teams share orange slices together.',
  'Now every soccer net in town has a little pillow in it. And after every goal, no matter which team scores, Bouncy takes a tiny nap. Zzz.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Saturday is the big soccer game in Comet Park! {name}, Lumi and Nova play for the Comets, in bright blue shirts. Bo the badger and his friends play for the Badgers, in black and white stripes. Everyone stretches and bounces on their toes.',
  'Tweet! The owl referee blows her whistle. Then the ball opens two little eyes and winks. “Hello, everyone! I’m Bouncy! Let’s play!” Nobody in the whole park has ever seen a talking ball before.',
  '{name} dribbles all the way down the field and kicks Bouncy straight toward the goal. But right before the net, Bouncy swerves sideways! “Eek! Not the net! Anything but the net!”',
  'Bo kicks Bouncy toward the other goal. Bouncy zigzags left and right, flies right over the net, and lands in the middle of the snack table. SPLAT! Orange slices fly everywhere!',
  'Bouncy bounces up into a tree. Bouncy hides under Nova’s shirt. Bouncy rolls through Lumi’s legs, again and again and again, giggling the whole time, but never going anywhere near a net!',
  'Nobody can score a single goal. It is zero to zero. Both teams flop down on the grass, puffing and panting and very, very confused. Even the owl referee scratches her head.',
  '{name} picks Bouncy up gently. “Bouncy, why won’t you go in the goal?” Bouncy’s eyes fill with tears. “The net looks like a giant spiderweb,” he whispers. “I’m so scared of it!”',
  '{name} walks over and looks very closely at the net. It is soft and droopy and swingy, and it sways in the breeze… just like the hammock in the backyard where Nova likes to take her naps!',
  '“Bouncy, it’s not a spiderweb,” says {name}. “It’s a hammock! A cozy hammock for tired balls to rest in.” Bouncy yawns a big yawn. “I have been bouncing all day. I am very, very tired.”',
  'One minute left. Bo runs up and kicks. Bouncy rolls happily into the net and snuggles right in. “Ahhh, so cozy!” GOAL! The Badgers win, one to zero!',
  'The Comets cheer for the Badgers. Bo runs over and shakes {name}’s hand. “We only scored because you helped Bouncy. That was really kind. Thank you!” Then both teams share orange slices together.',
  'Now every soccer net in town has a little pillow in it. And after every goal, no matter which team scores, Bouncy takes a tiny nap, and everyone waits for him to wake up. Zzz.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Saturday is the big soccer game in Comet Park! {name}, Lumi and Nova play for the Comets, in bright blue shirts. Bo the badger and his friends play for the Badgers, in black and white stripes. Everyone stretches, ties their laces and bounces on their toes.',
  'Tweet! The owl referee blows her whistle. Then the ball opens two little eyes and winks. “Hello, everyone! I’m Bouncy! Let’s play!” Nobody in the whole park has ever seen a talking ball before, and everyone’s mouth falls open.',
  '{name} dribbles all the way down the field, past two Badgers, and kicks Bouncy straight toward the goal. But right before the net, Bouncy swerves sideways! “Eek! Not the net! Anything but the net!”',
  'Bo kicks Bouncy toward the other goal. Bouncy zigzags left and right, flies right over the net, and lands in the middle of the snack table. SPLAT! Orange slices fly everywhere, and one lands on the referee’s head!',
  'Bouncy bounces up into a tree. Bouncy hides under Nova’s shirt. Bouncy rolls through Lumi’s legs, again and again and again, giggling the whole time, but never going anywhere near a net!',
  'Nobody can score a single goal. It is zero to zero. Both teams flop down on the grass, puffing and panting and very, very confused. Even the owl referee scratches her feathery head.',
  '{name} picks Bouncy up gently. “Bouncy, why won’t you go in the goal?” Bouncy’s eyes fill with tears. “The net looks like a giant spiderweb,” he whispers. “And I’m so scared of spiderwebs!”',
  '{name} walks over and looks very closely at the net, the way a detective looks at a clue. It is soft and droopy and swingy, and it sways in the breeze… just like the hammock in the backyard where Nova likes to take her naps!',
  '“Bouncy, it’s not a spiderweb,” says {name}. “It’s a hammock! A cozy hammock for tired balls to rest in.” Bouncy yawns a big yawn. “I have been bouncing all day long. I am very, very tired.”',
  'One minute left. Bo runs up and gives the ball a gentle kick. Bouncy rolls happily into the net and snuggles right in. “Ahhh, so cozy!” GOAL! The Badgers win, one to zero!',
  'The Comets cheer for the Badgers, because that is what good teammates do. Bo runs over and shakes {name}’s hand. “We only scored because you helped Bouncy. That was really kind. Thank you!” Then both teams share orange slices together.',
  'Now every soccer net in town has a little pillow in it. And after every goal, no matter which team scores, Bouncy takes a tiny nap, and both teams wait patiently for him to wake up. Zzz.',
];

export default {
  id: 'soccer-ball-that-wouldnt-go-in',
  title: 'The Soccer Ball That Wouldn’t Go In',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'At the big game, the ball can talk, and it swerves away from every goal! Into the snacks, up a tree, under Nova’s shirt… until {name} finds out what Bouncy is afraid of.',
  lesson:
    'Being a good sport means helping, cheering for the other team and sharing, whether you win or lose.',
  artStyle:
    'Bright, playful picture-book art in glowing gouache: a sunny grassy soccer field in a park with white goal nets that sway in the breeze, a round black-and-white soccer ball with two big expressive eyes, a team in bright blue shirts and a team of badgers in black-and-white stripes, an owl referee with a whistle, a snack table of orange slices, a big tree, funny and warm with a faint daytime moon. Lumi is a small orange fox with a softly glowing tail; Nova a fluffy grey cat.',
  scenes: [
    'The Comets in blue (the child, Lumi, Nova) and the Badgers in stripes, warming up.',
    'The owl referee blowing her whistle; the ball opening its eyes and winking.',
    'The child kicking toward the goal; Bouncy swerving away from the net.',
    'Bouncy landing SPLAT in the snack table, orange slices flying.',
    'Bouncy up a tree, under Nova’s shirt and rolling through Lumi’s legs.',
    'Both teams flopped on the grass, puffing; 0–0 on the scoreboard.',
    'The child holding Bouncy, who whispers fearfully about the “spiderweb”.',
    'The child studying the droopy, swingy net like a detective.',
    'The child explaining; Bouncy yawning a big yawn.',
    'Bouncy snuggled in the net: GOAL!',
    'Bo shaking the child’s hand; both teams sharing orange slices.',
    'Bouncy napping on a little pillow in the net. Zzz.',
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
      ask: 'What should {name} say to Bouncy the talking ball: “Nice to meet you!”, or “Ready to play?”',
      options: [
        {
          icon: '🤝',
          label: 'Nice to meet you!',
          line: '“Nice to meet you, Bouncy!” says {name}. Then the game begins!',
        },
        {
          icon: '⚽',
          label: 'Ready to play?',
          line: '“Ready to play, Bouncy?” asks {name}. “Ready!” says Bouncy. The game begins!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} comfort Bouncy: a gentle pat, or “I’ll stay right here with you”?',
      options: [
        {
          icon: '🤲',
          label: 'Gentle pat',
          line: '{name} gives Bouncy a gentle pat. Then {name} goes to take a closer look at that net.',
        },
        {
          icon: '💙',
          label: 'Stay with you',
          line: '“I’ll stay right here with you,” says {name}, and carries Bouncy over to take a closer look at that net.',
        },
      ],
    },
  ],
} satisfies StarterStory;
