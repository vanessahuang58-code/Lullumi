import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Build-a-Bot Day!',
  '“Olleh!” says Wonky.',
  'Sweep? Un-sweep! Dust!',
  'Jam on the outside! Yuck!',
  'Backwards! Crash! Oops!',
  'Everyone giggles. Oh dear.',
  '“Let’s find out why.”',
  'Look! The head is backwards!',
  'Twist! “Hello!”',
  'Sweep! Stack! Yum!',
  'A prize for {name}!',
  'Backwards Day! Dessert first!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Today, everyone at school gets to build a robot! {name} and Lumi find a bucket, a teapot and some springs. They put them all together.',
  '{name} names the robot Wonky and pushes the ON button. “Olleh!” says Wonky. That’s “Hello” backwards!',
  '“Please sweep the floor,” says {name}. But Wonky does that backwards too! Wonky throws dust all over the room!',
  '“Please make a sandwich,” says {name}. Wonky puts the bread in the middle and the jam on the outside! It’s so sticky!',
  'Now it’s time to show all the robots. Wonky walks in backwards and bumps into a big tower of cups. Crash!',
  'Everyone giggles. {name}’s face feels hot. All the other robots work just right.',
  'But {name} doesn’t give up. “Why is Wonky doing everything backwards? Let’s find out!”',
  'Lumi looks at Wonky and sees it. Wonky’s face is on the wrong side! “We put the head on backwards!” says Lumi.',
  'That’s why Wonky does everything backwards! {name} turns the head around. Twist, twist, click! “Hello!” says Wonky.',
  'Now Wonky can sweep the floor and stack the cups. Wonky makes a sandwich with the jam on the inside!',
  '{name} gets a prize. It isn’t for the best robot. It’s for never giving up!',
  'On Sundays, {name} turns Wonky’s head around again, just for fun. It’s Backwards Day! They have dessert first!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Build-a-Bot Day at school! {name} and Lumi the fox collect junk: a bucket, a teapot, some springs and a whisk.',
  '{name} builds a robot and calls it Wonky. Then {name} presses the big ON button. Wonky blinks and says, “Olleh!”',
  '“Please sweep the floor,” says {name}. So Wonky un-sweeps it, flinging dust all over the classroom!',
  '“Please make a sandwich.” Wonky puts the bread in the middle and the jam on the outside. “Please sit down.” Wonky stands on the chair!',
  'At the Bot Show, Wonky walks in backwards, crashes into a tower of paper cups, and says “Goodbye!” to the judges.',
  'Everyone giggles. All the other robots work perfectly. {name}’s cheeks go pink. {name} feels very embarrassed.',
  'But {name} doesn’t give up. “Wonky isn’t broken. Something’s just a little bit wrong. Let’s find out what.”',
  'Then Lumi spots it. Wonky’s face is painted on the back of the bucket. The head is on backwards!',
  'Twist, twist, click! {name} turns Wonky’s head the right way round. Wonky blinks and says, “Hello!”',
  'Now Wonky sweeps the floor, stacks the cups and makes a perfect jam sandwich. The judges clap!',
  'Wonky wins the Never Give Up prize. {name} learned that looking closely can fix a big muddle.',
  'And on Sundays, {name} turns Wonky’s head around for Backwards Day. Pajamas at lunch, and dessert first! “Thginddoog!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Build-a-Bot Day at school! Everyone has to build a robot. {name} and Lumi the fox collect junk from the shed: an old bucket, a teapot, a box of springs, a whisk and a pair of rain boots.',
  '{name} bolts it all together and calls the robot Wonky. Then {name} takes a deep breath and presses the big red ON button. Wonky whirrs, blinks and says, “Olleh!”',
  '“Please sweep the floor,” says {name}. So Wonky picks up the broom and un-sweeps the floor, flinging every speck of dust back out of the dustpan and all over the classroom!',
  '“Please make a sandwich.” Wonky puts the bread in the middle and the jam on the outside. “Please sit down.” Wonky climbs up and stands on top of the chair. Everything is backwards!',
  'At the Bot Show that afternoon, Wonky walks in backwards, crashes into the teacher’s tower of paper cups, claps when someone looks sad, and says “Goodbye!” to the judges on the way in.',
  'Everyone giggles. All the other robots are working perfectly, beeping and spinning and sorting. {name}’s cheeks go pink, and {name} wishes the floor would swallow both of them up.',
  'But {name} doesn’t give up. {name} takes a deep breath and says, “Wonky isn’t broken. Something’s just a little bit wrong. Let’s look really closely and find out what.”',
  'Then Lumi spots it, a tiny detail nobody noticed. Wonky’s smiley face is painted on the back of the bucket, and the eyes are pointing at the wall. The head is on backwards!',
  'Twist, twist, click! {name} turns Wonky’s head the right way round. Wonky blinks, whirrs, looks around properly for the very first time, and says, “Hello!”',
  'Now Wonky sweeps every speck of dust into the dustpan, stacks the paper cups into a perfect tower and makes a beautiful jam sandwich, with the jam on the inside. The judges clap and cheer!',
  'Wonky wins a shiny ribbon for Never Giving Up. And {name} learns something important: when things go wrong, don’t give up. Look closely, and the answer might be tiny.',
  'And on Sundays, {name} turns Wonky’s head back around on purpose, just for fun. It’s Backwards Day! Everyone wears pajamas at lunchtime and eats dessert first. “Thginddoog!” says Wonky.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Build-a-Bot Day at school! Everyone has to build a robot from things they find. {name} and Lumi the fox collect junk from the shed: an old bucket, a teapot, a box of springs, a whisk and a pair of rain boots.',
  '{name} bolts it all together and calls the robot Wonky. Then {name} takes a deep breath and presses the big red ON button. Wonky whirrs, rattles, blinks and says, “Olleh!”',
  '“Please sweep the floor,” says {name}. So Wonky picks up the broom and un-sweeps the floor, flinging every speck of dust back out of the dustpan and all over the classroom!',
  '“Please make a sandwich.” Wonky puts the bread in the middle and the jam on the outside. “Please sit down.” Wonky climbs up and stands on top of the chair. Everything Wonky does is backwards!',
  'At the Bot Show that afternoon, Wonky walks in backwards, crashes into the teacher’s tower of paper cups, claps when someone looks sad, and says “Goodbye!” to the judges on the way in.',
  'Everyone giggles. All the other robots are working perfectly, beeping and spinning and sorting crayons. {name}’s cheeks go pink, and {name} wishes the floor would swallow both of them up.',
  'But {name} doesn’t give up. {name} takes a deep breath and says, “Wonky isn’t broken. Something’s just a little bit wrong. Let’s look really, really closely and find out what.”',
  'Then Lumi spots it, a tiny detail that nobody else noticed. Wonky’s smiley face is painted on the back of the bucket, and the eyes are pointing at the wall. The head is on backwards!',
  'Twist, twist, click! {name} turns Wonky’s head the right way round. Wonky blinks, whirrs, looks around properly for the very first time, and says, “Hello! Oh, what a nice classroom!”',
  'Now Wonky sweeps every speck of dust into the dustpan, stacks the paper cups into a perfect tower and makes a beautiful jam sandwich, with the jam on the inside where it belongs. The judges clap and cheer!',
  'Wonky wins a shiny ribbon for Never Giving Up. And {name} learns something important: when things go wrong, don’t give up. Look closely, and the answer might be tiny.',
  'And on Sundays, {name} turns Wonky’s head back around on purpose, just for fun. It’s Backwards Day! Everyone wears pajamas at lunchtime and eats dessert first. “Thginddoog!” says Wonky happily.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s Build-a-Bot Day at school! Everyone has to build a robot from things they find at home. {name} and Lumi the fox collect junk from the shed: an old bucket, a teapot, a box of springs, a whisk and a pair of muddy rain boots.',
  '{name} bolts it all together and calls the robot Wonky. Then {name} takes a deep breath and presses the big red ON button. Wonky whirrs, rattles, blinks its flashlight eyes and says, “Olleh!”',
  '“Please sweep the floor,” says {name}. So Wonky picks up the broom and un-sweeps the floor, flinging every speck of dust back out of the dustpan and all over the classroom, like snow!',
  '“Please make a sandwich.” Wonky puts the bread in the middle and the jam on the outside. “Please sit down.” Wonky climbs up and stands on top of the chair. Everything Wonky does is completely backwards!',
  'At the Bot Show that afternoon, Wonky walks in backwards, crashes into the teacher’s tower of paper cups, claps when someone looks sad, and says “Goodbye!” to the judges on the way in.',
  'Everyone giggles. All the other robots are working perfectly, beeping and spinning and sorting crayons by color. {name}’s cheeks go pink, and {name} wishes the floor would swallow both of them up.',
  'But {name} doesn’t give up. {name} takes a deep breath and says, “Wonky isn’t broken. Something’s just a little bit wrong. Let’s look really, really closely and find out what.”',
  'Then Lumi spots it, a tiny detail that nobody else noticed. Wonky’s smiley face is painted on the back of the bucket, and the flashlight eyes are pointing at the wall. The head is on backwards!',
  'Twist, twist, click! {name} turns Wonky’s head the right way round. Wonky blinks, whirrs, looks around properly for the very first time, and says, “Hello! Oh, what a nice classroom! Sorry about the cups.”',
  'Now Wonky sweeps every speck of dust into the dustpan, stacks the paper cups into a perfect tower and makes a beautiful jam sandwich, with the jam on the inside where it belongs. The judges clap and cheer!',
  'Wonky wins a shiny ribbon for Never Giving Up. And {name} learns something important: when things go wrong, don’t give up. Look closely, because the answer might be tiny.',
  'And on Sundays, {name} turns Wonky’s head back around on purpose, just for fun. It’s Backwards Day! Everyone wears pajamas at lunchtime and eats dessert first. “Thginddoog!” says Wonky happily.',
];

export default {
  id: 'wonky-the-backwards-robot',
  title: 'Wonky the Backwards Robot',
  mood: 'daytime',
  genre: 'robots',
  blurb:
    '{name} builds a robot from junk for Build-a-Bot Day, but Wonky does everything backwards, from un-sweeping the floor to saying goodbye on the way in.',
  lesson: 'Don’t give up when things go wrong; look closely and the fix might be tiny.',
  artStyle:
    'Bright, funny galaxy picture-book art in glowing gouache: a cheerful classroom with star posters, a junk robot made of a bucket head, teapot nose, spring arms, a whisk hand and rain boots, dust flying everywhere, a jam-on-the-outside sandwich, a toppling tower of paper cups, other tidy robots, motion lines and sparkles, silly and warm. Lumi is a small orange fox with a softly glowing tail. The child wears overalls with a screwdriver in the pocket.',
  scenes: [
    'The child and Lumi collecting junk from a shed: a bucket, a teapot, springs, a whisk and rain boots.',
    'Wonky the junk robot switched on, blinking and saying “Olleh!”',
    'Wonky un-sweeping the classroom floor; dust flying everywhere.',
    'A sandwich with jam on the outside; Wonky standing on a chair.',
    'Wonky walking backwards into a tower of paper cups at the Bot Show.',
    'Other robots working perfectly; classmates giggling; the child pink-cheeked.',
    'The child taking a deep breath, determined.',
    'Lumi pointing at Wonky’s smiley face painted on the back of the bucket.',
    'The child twisting Wonky’s head round; Wonky saying “Hello!”',
    'Wonky sweeping, stacking cups and making a perfect jam sandwich; judges clapping.',
    'Wonky with a Never Giving Up ribbon; the child proud.',
    'Backwards Day: Wonky’s head turned round on purpose, everyone in pajamas eating dessert first.',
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
      ask: 'What should {name} use for the robot’s hands: a whisk and a spoon, or two oven mitts?',
      options: [
        {
          icon: '🥄',
          label: 'Whisk and spoon',
          line: '{name} gives the robot a whisk for one hand and a spoon for the other.',
        },
        {
          icon: '🧤',
          label: 'Oven mitts',
          line: '{name} gives the robot two puffy oven mitts for hands.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Where should {name} look first: inside Wonky’s tummy, or under Wonky’s feet?',
      options: [
        {
          icon: '🔩',
          label: 'Inside the tummy',
          line: '{name} peeks inside Wonky’s tummy. Just springs, and a lost sock. Hmm.',
        },
        {
          icon: '🥾',
          label: 'Under the feet',
          line: '{name} looks under Wonky’s rain boots. Just mud. Hmm.',
        },
      ],
    },
  ],
} satisfies StarterStory;
