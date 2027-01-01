import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Goodnight, round window.',
  'Goodnight, green planet.',
  'Goodnight, water bubble.',
  'Goodnight, robot. Oh?',
  'A floating sock!',
  'Blink, blink! Lights on.',
  'Tuck. Goodnight, sock.',
  'Goodnight, buttons.',
  'Goodnight, comet.',
  'Goodnight, Luna.',
  'Hmmm. Goodnight, stars.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is the Snug. It’s a little spaceship, up above the clouds. {name} and Luna live in it. Goodnight, window.',
  'Look out the window! There’s a little green planet. It turns around slowly. Goodnight, planet.',
  'Goodnight, toothbrush. Goodnight, water. In space, water floats in the air like a ball!',
  'Goodnight, Dustpan. Dustpan is a robot who cleans up. Oh no! His eyes open. He sees a mess!',
  'It’s a sock! It’s floating in the air. Dustpan flies up to get it. Bump! He hits all the buttons.',
  'Blink, blink, beep! Now all the lights are on. It’s too bright! Nobody can sleep.',
  '{name} has the sock and puts it away in the sock pocket! Now Dustpan is happy. Goodnight, sock.',
  'Now they turn off the lights. Goodnight, red light. Goodnight, yellow light. Goodnight, blue light.',
  'A comet flies by, far away. It’s a ball of ice with a long, bright tail. Goodnight, comet. {name} gets into a sleeping bag.',
  'The sleeping bag is on the wall! It zips up, so {name} won’t float away. Goodnight, Luna.',
  'Now it’s dark. The spaceship makes a soft sound. Hmmm. Goodnight, stars.',
  'The room is clean, and the sock is put away. Goodnight, {name}. Goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is the Snug, a little round spaceship, far above the clouds. Here are {name} and Luna, in pajamas. Goodnight, round window.',
  'Goodnight, little green planet, turning slowly outside, wearing its ring like a sleepy hat.',
  'Goodnight, toothbrush. Goodnight, water bubble. In space, water floats in round, wobbly balls.',
  'Goodnight, Dustpan the robot, who likes everything just so. Dustpan’s eyes dim, then pop open. “Something is out of place.”',
  'Goodnight, floating sock? No! A sock drifts past the ceiling. Dustpan zooms after it. Bump! Right into the buttons.',
  'Blink, blink, beep! Every button wakes up, red and yellow and blue. “A sock. Floating,” says Dustpan. “Not just so.”',
  '{name} folds the sock into a neat square and tucks it in the sock pocket. Dustpan sighs. “Just so.” Goodnight, sock.',
  'Goodnight, buttons, one by one: red, then yellow, then blue. Goodnight, Dustpan, purring softly in the corner.',
  'Goodnight, comet, far, far away, with your long bright tail, going somewhere quiet.',
  '{name} zips into a sleeping bag clipped to the wall, so there’s no floating in the night. Goodnight, Luna, curled up glowing.',
  'The lights go low. The Snug hums. Hmmm. Goodnight, hum. Goodnight, stars.',
  'Everything is just so. The window, the planet, the sock. Goodnight, {name}. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is the Snug, a little round spaceship, far above the clouds. Here are {name} and Luna the star pup, in their softest pajamas. Here is the round window. Goodnight, round window.',
  'Goodnight, little green planet, turning slowly outside the window, wearing its ring like a sleepy hat. Goodnight, little moons, going round and round it.',
  'Goodnight, toothbrush, all clean. Goodnight, water bubble. In space, water doesn’t pour. It floats in round, wobbly balls, and you sip it like a giant raindrop.',
  'Goodnight, Dustpan the robot, who likes everything just so: cups in rows, crayons in order, socks in pairs. Dustpan’s eyes dim… then pop open. “Something is out of place.”',
  'Goodnight, floating sock? No! A stripy sock drifts slowly past the ceiling. Dustpan zooms after it, reaching and reaching. Bump! Right into the button panel.',
  'Blink, blink, beep! Every button wakes up, red and yellow and blue, and the whole ship is bright again. “A sock. Floating,” says Dustpan. “That is not just so.”',
  '{name} folds the sock into a neat little square and tucks it into the sock pocket by the door. Dustpan looks. Dustpan sighs. “Just so.” Goodnight, sock.',
  'Goodnight, buttons, one by one: red, then yellow, then blue. Goodnight, Dustpan, curled into a ball in the corner, purring like a tiny fridge.',
  'Goodnight, comet, far, far away out the window, with your long bright tail, going somewhere quiet. Goodnight, dust. Goodnight, dark.',
  '{name} zips into a sleeping bag clipped to the wall. That’s how astronauts sleep, so they don’t float around at night. Goodnight, Luna, curled up glowing at {name}’s feet.',
  'The lights go low. The Snug hums, slow and steady. Hmmm. Hmmm. Goodnight, hum. Goodnight, stars, every single one.',
  'Everything is just so. The window, the planet, the bubble, the sock. Hush, little ship. Goodnight, {name}. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is the Snug, a little round spaceship, far, far above the clouds. Here are {name} and Luna the star pup, in their softest pajamas, ready for bed. Here is the round window. Goodnight, round window.',
  'Goodnight, little green planet, turning slowly outside the window, wearing its ring like a sleepy hat. Goodnight, two little moons, going round and round it like a pair of slippers.',
  'Goodnight, toothbrush, all clean and clipped in its holder. Goodnight, water bubble. In space, water doesn’t pour. It floats in round, wobbly balls, and you sip it like a giant raindrop.',
  'Goodnight, Dustpan the robot, who likes everything just so: cups in rows, crayons in rainbow order, socks in pairs. Dustpan’s blue eyes dim, slowly… then pop wide open. “Something is out of place.”',
  'Goodnight, floating sock? No! A stripy sock drifts slowly past the ceiling, all by itself, with no pair at all. Dustpan zooms after it, reaching and reaching. Bump! Right into the button panel.',
  'Blink, blink, beep! Every button wakes up, red and yellow and blue, and the whole ship is bright as morning again. “A sock. Floating. Alone,” says Dustpan. “That is not just so.”',
  '{name} folds the sock into a neat little square, the way Dustpan likes, and tucks it into the sock pocket by the door. Dustpan looks. Dustpan sighs a long, happy sigh. “Just so.” Goodnight, sock.',
  'Goodnight, buttons, one by one: red, then yellow, then blue, then dark. Goodnight, Dustpan, curled into a ball in the corner, purring like a tiny fridge in the middle of the night.',
  'Goodnight, comet, far, far away out the window, with your long, bright tail, going somewhere quiet. Goodnight, space dust, drifting. Goodnight, deep, soft dark.',
  '{name} zips into a sleeping bag clipped to the wall. That’s how real astronauts sleep, so they don’t float around in the night. Goodnight, Luna, curled up and glowing softly at {name}’s feet.',
  'The lights go low, lower, lowest. The Snug hums, slow and steady, like someone humming in the next room. Hmmm. Hmmm. Goodnight, hum. Goodnight, stars, every single one.',
  'Everything is just so. The window, the planet, the bubble, the buttons, the sock. Hush, little ship. Hush, Luna. Goodnight, {name}. Goodnight.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Here is the Snug, a little round spaceship with a patched blue door, far, far above the clouds. Here are {name} and Luna the star pup, in their softest pajamas, ready for bed. Here is the round window. Goodnight, round window.',
  'Goodnight, little green planet, turning slowly outside the window, wearing its ring like a sleepy hat pulled down over one ear. Goodnight, two little moons, going round and round it like a pair of slippers.',
  'Goodnight, toothbrush, all clean and clipped in its holder. Goodnight, water bubble. In space, water doesn’t pour. It floats in round, wobbly balls that shiver when you breathe on them, and you sip it like a giant raindrop.',
  'Goodnight, Dustpan the robot, who likes everything just so: cups in rows, crayons in rainbow order, socks in pairs, always in pairs. Dustpan’s blue eyes dim, slowly, slowly… then pop wide open. “Something,” says Dustpan, “is out of place.”',
  'Goodnight, floating sock? No! A stripy sock drifts slowly past the ceiling, all by itself, with no pair anywhere. Dustpan zooms after it, reaching and reaching with one long silver arm. Bump! Right into the button panel.',
  'Blink, blink, beep! Every button wakes up, red and yellow and blue, and the whole ship is bright as morning again. Luna sits up and sneezes. “A sock. Floating. Alone,” says Dustpan, very upset. “That is not just so.”',
  '{name} folds the sock into a neat little square, the way Dustpan likes things, and tucks it into the sock pocket by the door, right next to its missing pair. Dustpan looks. Dustpan sighs a long, happy sigh. “Just so.” Goodnight, sock.',
  'Goodnight, buttons, one by one: red, then yellow, then blue, then dark. Goodnight, Dustpan, curled into a round ball in the corner, purring like a tiny fridge in the middle of the night, one eye still a little bit open.',
  'Goodnight, comet, far, far away out the window, with your long, bright tail, going somewhere quiet where nobody needs you to hurry. Goodnight, space dust, drifting. Goodnight, deep, soft, velvet dark.',
  '{name} zips into a sleeping bag clipped to the wall. That’s how real astronauts sleep in space, so they don’t float around and bump into things in the night. Goodnight, Luna, curled up and glowing softly at {name}’s feet.',
  'The lights go low, then lower, then lowest. The Snug hums, slow and steady, like someone humming a song in the next room. Hmmm. Hmmm. Goodnight, hum. Goodnight, stars, every single one, near and far.',
  'Everything is just so. The window, the planet, the bubble, the buttons, the pair of socks. Hush, little ship. Hush, Luna. Hush, Dustpan. Goodnight, {name}. Goodnight.',
];

export default {
  id: 'goodnight-spaceship',
  title: 'Goodnight, Spaceship',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'hushed-list',
  touches: ['slow-down'],
  blurb:
    'Aboard the cozy little spaceship Snug, {name} and Luna say goodnight to everything: the round window, the green planet, the floating water bubble. But tidy robot Dustpan can’t power down while one stripy sock is floating free!',
  lesson: 'When everything is snug and in its place, it’s easy to rest.',
  artStyle:
    'Hushed, velvety gouache paintings in deep navy, plum and teal, warmed by small pools of amber lamplight, with soft dry-brush edges and tiny pinprick stars. The inside of the Snug is round and cozy like a burrow: a big round porthole window, a padded wall with a clipped-on sleeping bag, a toothbrush holder, a button panel with red, yellow and blue lights, a sock pocket by a patched blue door. Dustpan is a small, round, silver robot with a dome head, two blue lamp-eyes and one long bendy arm, very neat and a little fussy. Luna is a small grey wolf pup with a glowing gold star on her head. Outside, a little green planet with a ring like a hat and two tiny moons. The stripy sock is red and white. Each page is a little darker than the one before, and the final page is almost all dark blue with one soft glow.',
  scenes: [
    'The little round spaceship Snug in the dark; {name} and Luna at the porthole.',
    'A little green planet with a ring like a sleepy hat and two tiny moons.',
    'A floating wobbly water bubble next to a toothbrush in its holder.',
    'Dustpan the robot with eyes popping open.',
    'A stripy sock floating by the ceiling, Dustpan zooming after it.',
    'The button panel blinking red, yellow and blue; the ship bright again.',
    '{name} tucking a folded sock into the sock pocket; Dustpan sighing happily.',
    'Buttons dark one by one; Dustpan curled up in the corner.',
    'A comet with a long tail far away outside the window.',
    '{name} zipped into a sleeping bag on the wall, Luna curled at the feet.',
    'Lights low, the ship humming, stars outside.',
    'The whole ship dark and still, one soft glow; goodnight.',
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
      ask: 'How should {name} catch the floating sock: with slow gentle hands, or a little net?',
      options: [
        {
          icon: '🤲',
          label: 'Gentle hands',
          line: '{name} reaches up, slow and gentle, and the sock floats right into {name}’s hands.',
        },
        {
          icon: '🥅',
          label: 'A little net',
          line: '{name} holds up a little net, and the sock floats right in.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} cuddle in the sleeping bag: the moon pillow, or the star blanket?',
      options: [
        {
          icon: '🌙',
          label: 'Moon pillow',
          line: '{name} hugs the soft moon pillow close.',
        },
        {
          icon: '⭐',
          label: 'Star blanket',
          line: '{name} pulls the star blanket up close.',
        },
      ],
    },
  ],
} satisfies StarterStory;
