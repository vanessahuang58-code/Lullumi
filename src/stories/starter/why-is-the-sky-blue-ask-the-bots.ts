import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '{name} asks: why blue?',
  'Bots, GO! Boing, Ludo!',
  'Zoom! Hello, sun!',
  'Ride the light!',
  'Boing! Ludo bounces air!',
  'Blue bounces most!',
  'All the colors!',
  'Bot report: blue!',
  'Why orange, {name}?',
  'Long, long way.',
  'Orange gets through!',
  'Shh, Ludo. Beep.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} lies on the grass. “Why is the sky blue?”',
  'Five tiny bots pop out. Ludo can’t stop bouncing. “Bots, GO!”',
  'Rivet zooms toward the sun. “What color are you?”',
  'Pim rides a beam of sunlight all the way down.',
  'Ludo bounces right off the air! Boing! Now that’s useful!',
  'Sunlight hits the air, and blue bounces everywhere!',
  'Dabble shows it: sunlight has every color inside.',
  '“Bot report!” says Tock. “Air bounces blue the most!”',
  '{name} has one more. “Why is the sunset orange?”',
  'At sunset, light goes a long way through air.',
  'Blue bounces away. Orange and red get through!',
  'Four bots sleep in {name}’s pocket. Ludo boings, then snores.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} lies on the warm grass and looks up, up, up. “Why is the sky blue?”',
  'Click! The toy box flips open. Five tiny bots zip out in a row, except Ludo, who can’t stop bouncing. “Bots, GO!”',
  'Rivet the rocket bot zooms toward the sun, staying very far away. “Sun, what color is your light?”',
  'Pim jumps onto a beam of sunlight and rides it all the way down to Earth. Wheee!',
  'All that bouncing pays off! Ludo dives into the air and bounces off tiny bits too small to see. Boing! Boing!',
  'When sunlight hits those tiny bits, the blue light bounces off in every direction, much more than red.',
  'Dabble holds up a glass prism. Out comes a stripe of colors! Sunlight looks white, but every color is mixed inside.',
  '“Bot report!” beeps Tock. “Sunlight has all the colors. Air bounces the blue all over. So blue comes from everywhere!”',
  '{name} thinks. “Then why is the sunset orange?” Tock spins around. “New question received!”',
  'In the evening, the sun is low. Its light has to travel sideways through lots and lots of air.',
  'On that long trip, the blue bounces away. Orange and red make it all the way to {name}’s eyes.',
  'Five tired bots curl up in {name}’s pocket. Four power down. Ludo goes boing… boing… b-o-i-n-g… and snores.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} lies on the warm grass behind the house and looks up, up, up. Blue, blue, everywhere blue. “Why is the sky blue?”',
  'Click! The lid of the toy box flips open. Five tiny bots zip out and stand in a row, all except Ludo, who never stops bouncing. “Question received! Bots, GO!”',
  'Rivet the rocket bot zooms toward the sun, wearing brand-new extra-dark goggles, price tag still dangling, and staying very, very far away. “Sun, what color is your light?”',
  'Pim jumps onto a beam of sunlight and rides it all the way down to Earth. Sunlight takes about eight minutes to get here. Wheee!',
  'Ludo’s bouncing finally pays off! Ludo dives into the air. Air is made of tiny, tiny bits, much too small to see. Ludo bounces off them. Boing! Boing! Boing!',
  'When sunlight hits those tiny bits, the blue light bounces off in every direction, much more than red or yellow does.',
  'Dabble holds up a glass prism, and out comes a stripe of colors on the wall! Sunlight looks white, but every color is mixed inside.',
  '“Bot report!” beeps Tock, the captain. “Sunlight has all the colors. Air bounces the blue all over the sky. So blue comes at you from everywhere!”',
  '{name} thinks for a moment. “Then why is the sunset orange?” Tock spins around twice, lights flashing. “New question received! Bots, GO again!”',
  'In the evening, the sun sinks low. Its light has to travel sideways through lots and lots of air, a much longer trip than at lunchtime.',
  'On that long trip, the blue gets bounced away, a bit here and a bit there. Orange and red keep going, all the way to {name}’s eyes.',
  'Five tired bots curl up in {name}’s pocket like warm pebbles. “Final bot report,” yawns Tock. “Questions are the best fuel.” Four bots power down. Ludo goes boing… boing… and snores.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} lies on the warm grass behind the house and looks up, up, up. Blue over the roof, blue over the trees, blue everywhere. “Why is the sky blue?”',
  'Click! The lid of the toy box flips open. Five tiny bots zip out and stand in a neat row, all except Ludo, who never, ever stops bouncing. “Question received!” they call. “Bots, GO!”',
  'Rivet the rocket bot zooms toward the sun, wearing brand-new extra-dark goggles, price tag still dangling, and staying very, very far away. “Sun,” Rivet calls, “what color is your light?” The sun answers, “All of them!”',
  'Pim jumps onto a beam of sunlight and rides it all the way down to Earth. Light is the fastest thing there is. Sunlight takes about eight minutes to get here. Wheee!',
  'For once, Ludo’s bouncing is exactly what the team needs! Ludo dives into the air. Air is made of tiny, tiny bits, much too small to see. Ludo bounces off them. Boing! Boing! Boing!',
  'When sunlight hits those tiny bits of air, the blue light bounces off in every direction, much more than red or yellow does. Scientists call this scattering.',
  'Dabble holds up a glass prism, and out comes a stripe of colors on the kitchen wall! Red, orange, yellow, green, blue, violet. Sunlight looks white, but every color is mixed inside.',
  '“Bot report!” beeps Tock, the captain, reading from a screen. “One: sunlight has all the colors. Two: air scatters the blue all over the sky. So blue comes at you from everywhere you look!”',
  '{name} thinks for a moment. “Then why is the sunset orange?” Tock spins around twice, lights flashing red and green. “New question received!” Tock shouts. “Bots, GO again!”',
  'In the evening, the sun sinks low near the edge of the world. Its light has to travel sideways through lots and lots of air, a much longer trip than at lunchtime.',
  'On that long, long trip, the blue gets scattered away, a bit here and a bit there, until there’s hardly any left. Orange and red keep going, all the way to {name}’s eyes.',
  'Five tired bots curl up in {name}’s pocket like warm pebbles. “Final bot report,” yawns Tock. “Questions are the best fuel for bots.” Four bots power down. Ludo goes boing… boing… b-o-i-n-g… and finally snores.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  '{name} lies on the warm grass behind the house and looks up, up, up. Blue over the roof, blue over the trees, blue all the way to the edges. “Why,” {name} asks out loud, “is the sky blue?”',
  'Click! The lid of the toy box flips open. Five tiny bots zip out and stand in a neat row, each about the size of a thumb, all except Ludo, who has never stood still for one second. “Question received!” they call. “Bots, GO!”',
  'Rivet the rocket bot zooms toward the sun, wearing brand-new extra-dark goggles, price tag still dangling, and staying very, very far away, because the sun is a giant ball of burning gas. “Sun,” Rivet calls, “what color is your light?” The sun answers, “All of them!”',
  'Pim jumps onto a beam of sunlight and rides it all the way down to Earth. Light is the fastest thing in the whole universe. Even so, sunlight takes about eight minutes to travel here. Wheee!',
  'For once, Ludo’s bouncing is exactly what the team needs! Ludo dives headfirst into the air. Air is made of tiny, tiny particles, much too small to see. Ludo bounces off them like a pinball. Boing! Boing! Boing!',
  'When sunlight hits those tiny particles of air, the blue light bounces off in every direction, much more than red or yellow light does. Scientists have a word for this bouncing around. They call it scattering.',
  'Dabble holds up a glass prism, and out comes a stripe of colors on the kitchen wall! Red, orange, yellow, green, blue, violet. Sunlight looks plain and white, but every color is secretly mixed inside it.',
  '“Bot report!” beeps Tock, the captain, reading from a tiny screen. “Fact one: sunlight has all the colors. Fact two: air scatters the blue all over the sky. Conclusion: blue light comes at you from everywhere you look!”',
  '{name} thinks for a moment, chewing on a blade of grass. “Then why is the sunset orange?” Tock spins around twice, lights flashing red and green. “New question received!” Tock shouts. “Bots, GO again!”',
  'In the evening, the sun sinks low near the edge of the world. Its light can’t shine straight down anymore. It has to travel sideways through lots and lots of air, a much longer trip than at lunchtime.',
  'On that long, long trip, the blue gets scattered away, a bit here and a bit there, until there’s hardly any left. Orange and red are harder to scatter, so they keep going, all the way to {name}’s eyes.',
  'Five tired bots curl up in {name}’s pocket like warm pebbles. “Final bot report,” yawns Tock. “Questions are the very best fuel for bots.” Four bots power down. Ludo goes boing… boing… b-o-i-n-g… and at last, very quietly, snores.',
];

export default {
  id: 'why-is-the-sky-blue-ask-the-bots',
  title: 'Why Is the Sky Blue? Ask the Bots!',
  mood: 'daytime',
  genre: 'robots',
  voice: 'curious-why',
  touches: ['ask-why', 'rescue-team'],
  blurb:
    '{name} asks why the sky is blue, and five thumb-sized bots blast off to find out: one visits the sun, one rides a light beam, one bounces off the air. Real science in kid words, plus a bonus: why sunsets are orange.',
  lesson: 'Every good question is the start of finding out.',
  artStyle:
    'Bright, bouncy digital-gouache picture-book art with chunky shapes and clean outlines, like a cheerful science cartoon: a sunny back garden with a striped toy box, a huge blue sky, and five thumb-sized bots, each its own shape and color: Tock the captain (a round teal bot with a clock-face screen), Rivet (a red bullet-shaped rocket bot in dark goggles with a dangling price tag), Pim (a tiny yellow bot surfing a beam of light), Ludo (a springy green bot with a coil for legs, always mid-bounce) and Dabble (a purple bot holding a prism). Little dotted lines and arrows show light bouncing, like a friendly diagram. Ends in a glowing orange sunset. Palette: sky blue, sunny yellow, tomato red, mint and violet.',
  scenes: [
    '{name} lying on the grass, staring up at a huge blue sky.',
    'Five tiny bots zipping out of a striped toy box in a row.',
    'Rivet the rocket bot in dark goggles, far from a smiling sun.',
    'Pim surfing down a long golden beam of sunlight.',
    'Ludo bouncing off tiny dots of air, little boing lines everywhere.',
    'Blue light arrows bouncing all over the sky; red arrows going straight.',
    'Dabble holding a prism that throws a rainbow stripe on the kitchen wall.',
    'Tock reading the bot report from a tiny screen, the other bots cheering.',
    '{name} asking a new question; Tock spinning with flashing lights.',
    'A low evening sun, its light crossing a long, long stretch of air.',
    'Blue arrows dropping away while orange and red arrows reach {name}.',
    'Five sleepy bots curled in {name}’s pocket under an orange sunset.',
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
      ask: 'How should {name} send the bots off: a countdown or a big whistle?',
      options: [
        {
          icon: '🔢',
          label: 'A countdown',
          line: '{name} counts: three, two, one… and the bots blast off!',
        },
        {
          icon: '📣',
          label: 'A big whistle',
          line: '{name} whistles, loud and long. Tweeeet! The bots blast off!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Where should {name} and the bots watch the sunset: a hill or the beach?',
      options: [
        {
          icon: '⛰️',
          label: 'A grassy hill',
          line: 'Up on a grassy hill, {name} and the bots wait for evening.',
        },
        {
          icon: '🏖️',
          label: 'The beach',
          line: 'Down on the sandy beach, {name} and the bots wait for evening.',
        },
      ],
    },
  ],
} satisfies StarterStory;
