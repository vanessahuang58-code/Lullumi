import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Best friends, {name}!',
  'To the moon?',
  'Hide the bag!',
  'Tie the rocket!',
  'Whoosh! Bye!',
  'Empty swing.',
  'Look! The moon!',
  'Blink, blink!',
  'Blink back!',
  'Boing, moon rock!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Benny the bear are best friends.',
  'Benny is moving away to the moon!',
  '{name} hides Benny’s suitcase.',
  '{name} ties ribbons to the rocket.',
  'Whoosh! The rocket flies away. Bye, Benny!',
  'The swing feels empty. {name} is sad.',
  'That night, {name} looks at the moon.',
  '{name} blinks a flashlight at the moon.',
  'A tiny light blinks back. It’s Benny!',
  'Benny sends a bouncy moon rock. Boing!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} and Benny the bear cub are best friends. They swing together, share snacks and build the best dens.',
  'One day, Benny has big news. “My mom has a new job, polishing the moon. We’re moving there!”',
  '{name} doesn’t want Benny to go. So {name} hides Benny’s suitcase under the bed. But Benny’s mom finds it.',
  'Then {name}, Lumi the fox and Dream the bunny tie a hundred ribbons to the rocket, to hold it down!',
  'But the rocket goes WHOOSH! The ribbons flutter like a tail. Benny waves from the window. Bye, Benny!',
  'The next day, the swing next to {name} is empty. Nothing feels fun. {name} misses Benny so much.',
  'That night, {name} looks up. The moon is big and round. “Benny is up there,” {name} whispers.',
  '{name} has an idea. {name} points a flashlight at the moon and blinks it. On, off. On, off.',
  'Far away, a tiny light blinks back! It’s Benny! Now they say goodnight every night, across the sky.',
  'A week later, a parcel arrives from the moon. Inside is a moon rock that bounces all over the room. Boing!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} and Benny the bear cub are best friends. They swing side by side, share their snacks and build the best blanket dens in the whole street.',
  'One day, Benny comes over with big news and a wobbly lip. “My mom has a new job,” he says. “Polishing the moon. We’re moving there next week.”',
  '{name} doesn’t want Benny to go. Not one bit. So {name} sneaks Benny’s suitcase out and hides it under the bed. But Benny’s mom finds it straight away.',
  'Then {name}, Lumi the fox and Dream the bunny tie a hundred ribbons to the rocket and tie the other ends to the fence. “Now it can’t take off!”',
  'But on moving day, the rocket goes WHOOSH! The fence posts pop out, and the ribbons flutter behind it like a rainbow tail. Benny waves from the little round window. Bye, Benny!',
  'The next day, the swing next to {name} is empty. Snacks don’t taste as nice. Dens are no fun. {name} feels sad and grumpy, and a bit like crying. {name} misses Benny so much.',
  'That night, {name} can’t sleep. {name} looks out the window. The moon is big and round and silver. “Benny is up there somewhere,” {name} whispers.',
  'Then {name} has an idea. {name} grabs a flashlight, points it at the moon and blinks it. On, off. On, off. Lumi and Dream hold their breath.',
  'Far, far away, on the edge of the moon, a tiny light blinks back. On, off. It’s Benny! Now they blink goodnight to each other every single night, across the whole sky.',
  'A week later, a parcel arrives with a moon stamp on it. Inside is a letter from Benny and a moon rock. {name} drops it, and it bounces all over the room. Boing, boing, boing!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} and Benny the bear cub are best friends. They swing side by side, share their snacks and build the best blanket dens in the whole street. They even have a secret handshake with three wiggles.',
  'One day, Benny comes over with big news and a wobbly lip. “My mom has a new job,” he says quietly. “Polishing the moon, to keep it shiny. We’re moving there next week.”',
  '{name} doesn’t want Benny to go. Not one little bit. So {name} sneaks Benny’s suitcase out and hides it under the bed. But Benny’s mom finds it straight away, of course.',
  'Then {name}, Lumi the fox and Dream the bunny tie a hundred ribbons to the rocket and tie the other ends to the garden fence. “There,” says {name}. “Now it can’t possibly take off!”',
  'But on moving day, the rocket goes WHOOSH! The fence posts pop right out of the ground, and the ribbons flutter behind it like a rainbow tail. Benny waves from the little round window. Bye, Benny!',
  'The next day, the swing next to {name} is empty. Snacks don’t taste as nice. Dens are no fun to build alone. {name} feels sad and grumpy and a bit like crying, all at once. {name} misses Benny so much.',
  'That night, {name} can’t sleep. {name} looks out of the window. The moon is big and round and silver, hanging over the rooftops. “Benny is up there somewhere,” {name} whispers.',
  'Then {name} has an idea. {name} grabs a flashlight, points it right at the moon and blinks it. On, off. On, off. On, off. Lumi and Dream press their noses to the glass and hold their breath.',
  'Far, far away, on the very edge of the moon, a tiny light blinks back. On, off. On, off. It’s Benny! Now they blink goodnight to each other every single night, across the whole sky.',
  'A week later, a parcel arrives with a moon stamp on it. Inside is a letter from Benny, a drawing of his new moon house and a moon rock. {name} drops it, and it bounces all over the room. Boing, boing, boing!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} and Benny the bear cub are best friends. They swing side by side, share their snacks and build the best blanket dens in the whole street. They even have a secret handshake with three wiggles and a growl.',
  'One day, Benny comes over with big news and a very wobbly lip. “My mom has a new job,” he says quietly, looking at his paws. “Polishing the moon, to keep it shiny. We’re moving there next week.”',
  '{name} doesn’t want Benny to go. Not one tiny little bit. So {name} sneaks Benny’s suitcase out of his room and hides it under {name}’s own bed. But Benny’s mom finds it straight away, of course. Moms always do.',
  'Then {name}, Lumi the fox and Dream the bunny tie a hundred colorful ribbons to the rocket and tie the other ends tightly to the garden fence. “There,” says {name}, dusting off both hands. “Now it can’t possibly take off!”',
  'But on moving day, the rocket goes WHOOSH! The fence posts pop right out of the ground, and the ribbons flutter behind it like a long rainbow tail. Benny presses his paw to the little round window and waves. Bye, Benny!',
  'The next day, the swing next to {name} is empty, creaking in the wind. Snacks don’t taste as nice. Dens are no fun to build alone. {name} feels sad and grumpy and a bit like crying, all mixed up together. {name} misses Benny so very much.',
  'That night, {name} can’t sleep at all. {name} climbs out of bed and looks out of the window. The moon is big and round and silver, hanging just above the rooftops. “Benny is up there somewhere,” {name} whispers.',
  'Then {name} has an idea. {name} grabs a flashlight, points it right at the moon and blinks it. On, off. On, off. On, off. Lumi and Dream press their noses against the cold glass and hold their breath.',
  'Far, far away, on the very edge of the moon, a tiny light blinks back. On, off. On, off. It’s Benny! They’re far apart, but they’re still best friends. Now they blink goodnight to each other every single night, across the whole sky.',
  'A week later, a parcel arrives with a shiny moon stamp on it. Inside is a letter from Benny, a drawing of his new moon house and a moon rock. {name} drops it by accident, and it bounces all over the room, off the walls and the ceiling. Boing, boing, boing!',
];

export default {
  id: 'best-friend-who-moved-to-the-moon',
  title: 'The Best Friend Who Moved to the Moon',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    '{name}’s best friend Benny the bear is moving away, all the way to the moon! {name} hides Benny’s suitcase and ties the rocket down with ribbons, but the rocket goes WHOOSH.',
  lesson: 'When a friend moves far away, you can miss them and still stay friends.',
  artStyle:
    'Tender, whimsical picture-book art in soft watercolor and colored pencil with a storybook-space feel: a cozy street with two swings and a blanket den, a sweet bear cub and his mom, a little round-windowed rocket tied to a garden fence with a hundred colorful ribbons that flutter behind it like a rainbow tail as it lifts off, an empty swing creaking, a big silver moon over rooftops, a child at a bedroom window blinking a flashlight, a tiny light blinking back from a little house on the moon’s edge, a parcel with a moon stamp and a bouncing moon rock. Soft blues, silver, warm lamp gold and ribbon brights. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Bittersweet, hopeful and clear.',
  scenes: [
    'The child and Benny the bear cub swinging side by side and building a blanket den.',
    'Benny with a wobbly lip sharing his news; a picture of the moon in his paws.',
    'The child sneaking Benny’s suitcase under a bed; Benny’s mom finding it.',
    'The child, Lumi the orange fox and Dream the white bunny tying a hundred ribbons from a little rocket to the fence.',
    'The rocket whooshing up, fence posts popping, ribbons fluttering like a rainbow tail; Benny waving.',
    'An empty swing creaking; the child sitting sadly.',
    'Nighttime: the child at the window looking at a big silver moon.',
    'The child blinking a flashlight at the moon; Lumi and Dream with noses to the glass.',
    'A tiny light blinking back from a little house on the moon’s edge.',
    'A parcel with a moon stamp; a moon rock bouncing off walls and ceiling.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'What should {name} give Benny before he goes: a friendship bracelet, or a drawing of them together?',
      options: [
        {
          icon: '📿',
          label: 'A bracelet',
          line: '{name} ties a friendship bracelet on Benny’s paw. But {name} still wants him to stay.',
        },
        {
          icon: '🖍️',
          label: 'A drawing',
          line: '{name} draws them both on the swings. But {name} still wants Benny to stay.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What helps {name} feel a little better: a hug from Dream, or swinging slowly on Benny’s swing?',
      options: [
        {
          icon: '🤗',
          label: 'A hug from Dream',
          line: 'Dream gives {name} a soft, long hug. It helps a little bit.',
        },
        {
          icon: '🪢',
          label: 'Swing on his swing',
          line: '{name} swings slowly on Benny’s swing, remembering. It helps a little bit.',
        },
      ],
    },
  ],
} satisfies StarterStory;
