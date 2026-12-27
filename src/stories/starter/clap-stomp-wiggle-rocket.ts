import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Cats don’t wiggle.”',
  'CLAP! Clap, clap!',
  'STOMP! Stomp, stomp!',
  '3, 2, 1… BLAST OFF!',
  'Wiggle! Loop-the-loop!',
  'One, two, three Zuzus. FREEZE!',
  'Dance? What’s dance?',
  'Dance! Freeze! Dance!',
  'Bye-bye, Zuzus!',
  'Nova wiggles. Just a bit.',
  'Sit down… slowly… bump.',
  'Home, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is {name}’s rocket. It goes when you dance! Today they have a mission, a big job in space. Nova the cat comes along too. “Cats don’t wiggle,” says Nova.',
  'First, the rocket needs fuel. To fill it up, you have to CLAP! Clap with {name}! Clap, clap, clap!',
  'Now we have to start it. To start the rocket, STOMP! Stomp with {name}! Stomp, stomp, stomp! Rumble!',
  'Now count down with {name}! Ten, nine, eight, seven, six, five, four, three, two, one… BLAST OFF!',
  'To make the rocket turn, WIGGLE! But Nova won’t wiggle. One wiggler isn’t enough! So the rocket goes round and round the moon!',
  'The rocket lands on a new planet. Out come five little round Zuzus! They see {name}, and they FREEZE!',
  'Zuzus freeze when they’re surprised. They’re very good at it. But they don’t know how to dance!',
  'So {name} shows them. Clap! Stomp! Wiggle! Now… FREEZE! Now… DANCE! What a fun game!',
  'All that dancing fills up the rocket. Now {name} and Nova can fly home. Bye-bye, Zuzus!',
  'But the rocket needs two wigglers to fly straight. Nova sighs. Then she wiggles her tail, just a tiny bit. It works!',
  'Now it’s time to land. Sit down very, very slowly. Down, down, down… bump. They’re home!',
  '“I did NOT wiggle,” says Nova. But look at her tail! It’s still wiggling!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is the Boogie Bean, a rocket that runs on dance power. {name} is the pilot. Nova the cat is co-pilot. “Cats don’t wiggle,” says Nova.',
  'Mission step one: fuel! To fill the rocket, CLAP! Clap with {name}! Clap, clap, clap! The fuel gauge goes glug, glug, full.',
  'Mission step two: engines! To start them, STOMP! Stomp, stomp, stomp! The Boogie Bean rumbles and shakes.',
  'Mission step three: count down with {name}, nice and loud! Ten, nine, eight, seven, six, five, four, three, two, one… BLAST OFF!',
  'To steer, everybody WIGGLE! But Nova won’t wiggle. With only one wiggler, the rocket goes loop-the-loop around the moon!',
  'At last the Boogie Bean lands on Planet Polka. Out pop little round Zuzus. Count them! One, two, three, four, five. Then… they FREEZE!',
  'The Zuzus always freeze when they’re surprised. They are the best freezers in space. “Dance?” they ask. “What is dance?”',
  '{name} shows them: clap, stomp, wiggle! The Zuzus try. Bloop, bloop! Now… FREEZE! The Zuzus are perfect. Now… DANCE!',
  'The freeze-dance party fills the Boogie Bean with power, right to the top. Time to go home. Bye-bye, Zuzus!',
  'But to fly straight, the rocket needs two wigglers. Nova sighs a big sigh… and wiggles the very tip of her tail. Just a tiny bit.',
  'Straight home! To land, everybody sit down… slooowly… down, down, down… bump. Mission complete, {name}!',
  '“I did NOT wiggle,” says Nova, nose in the air. But the tip of her tail is still wiggling. And wiggling.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is the Boogie Bean, a rocket shaped like a jelly bean that runs on dance power. {name} is the pilot. Nova the cat is co-pilot. “I’ll press buttons,” says Nova. “But cats don’t wiggle.”',
  'Mission step one: fuel! To fill the rocket, everybody CLAP! Clap with {name}! Clap, clap, clap! Louder! The fuel gauge goes glug, glug, glug… full to the top!',
  'Mission step two: engines! To start them, everybody STOMP! Stomp, stomp, stomp! Stomp your feet with {name}! The Boogie Bean rumbles and shakes and hums.',
  'Mission step three: count down with {name}, nice and loud! Ten, nine, eight, seven, six, five, four, three, two, one… BLAST OFF! Up, up through the clouds!',
  'To steer, everybody WIGGLE! Wiggle left, wiggle right! But Nova won’t wiggle. With only one wiggler, the Boogie Bean goes loop-the-loop, round and round the moon. “Wheee,” says Nova, dizzily.',
  'At last the Boogie Bean lands on Planet Polka, all spots and bumps. Out pop little round Zuzus. Count them with {name}! One, two, three, four, five. Then, surprised, they FREEZE!',
  'The Zuzus always freeze when they’re surprised. They are the best freezers in the whole galaxy. One Zuzu unfreezes one eye. “Dance?” it whispers. “What is dance?”',
  '{name} shows them: clap, stomp, wiggle! The Zuzus try it. Bloop, bloop, wobble! Now… FREEZE! The Zuzus are perfect statues. Now… DANCE! Can you freeze-dance too?',
  'The freeze-dance party is so big that it fills the Boogie Bean with power, right to the very top. Time to go home. The Zuzus wave all five of their arms. Bye-bye, Zuzus!',
  'But to fly straight home, the rocket needs two wigglers, not one. {name} looks at Nova. Nova sighs the biggest sigh in space… and wiggles the very tip of her tail. Just a tiny bit.',
  'Straight home, past the moon, past the clouds! To land, everybody sit down… slooowly… slooowly… down, down, down… bump. Mission complete, {name}!',
  '“I did NOT wiggle,” says Nova, nose high in the air. But the tip of her tail is still wiggling. And wiggling. And it wiggles all the way through dinner.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is the Boogie Bean, a rocket shaped like a jelly bean that runs on dance power. {name} is the pilot. Nova the cat is co-pilot. “I’ll press the buttons,” says Nova, coolly. “But cats don’t wiggle.”',
  'Mission step one: fuel! To fill the rocket, everybody CLAP! Clap with {name}! Clap, clap, clap! Louder! Faster! The fuel gauge goes glug, glug, glug… full to the very top!',
  'Mission step two: engines! To start them, everybody STOMP! Stomp, stomp, stomp! Stomp your feet with {name}, as heavy as an elephant! The Boogie Bean rumbles and shakes and hums.',
  'Mission step three: count down with {name}, nice and loud! Ten, nine, eight, seven, six, five, four, three, two, one… BLAST OFF! Up, up, up through the clouds and into the starry dark!',
  'To steer, everybody WIGGLE! Wiggle left, wiggle right! But Nova won’t wiggle, not one whisker. With only one wiggler, the Boogie Bean goes loop-the-loop, round and round the moon. “Wheee,” says Nova, very dizzily.',
  'At last the Boogie Bean lands on Planet Polka, all spots and bumps and purple puddles. Out pop little round Zuzus. Count them with {name}! One, two, three, four, five. Then, surprised, they FREEZE!',
  'The Zuzus always freeze when they’re surprised, and they’re surprised a lot. They are the best freezers in the whole galaxy. One Zuzu unfreezes one eye. “Dance?” it whispers. “What is dance?”',
  '{name} shows them: clap, stomp, wiggle! The Zuzus try it. Bloop, bloop, wobble! Now… FREEZE! The Zuzus are perfect statues, the best ever. Now… DANCE! Can you freeze-dance too? Ready… FREEZE!',
  'The freeze-dance party is so big and so bouncy that it fills the Boogie Bean with power, right to the very top. Time to go home. The Zuzus wave all five of their arms each. Bye-bye, Zuzus!',
  'But to fly straight home, the rocket needs two wigglers, not one. {name} looks at Nova. Nova sighs the biggest sigh in all of space… and wiggles the very tip of her tail. Just a tiny, tiny bit.',
  'Straight home, past the moon, past the clouds! To land, everybody sit down… slooowly… slooowly… down, down, down… bump. Sit down with {name}. Mission complete!',
  '“I did NOT wiggle,” says Nova, nose high in the air, whiskers straight. But the tip of her tail is still wiggling. And wiggling. And it wiggles all the way through dinner and bathtime.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'This is the Boogie Bean, a rocket shaped like a jelly bean that runs on dance power, and nothing else. {name} is the pilot. Nova the cat is co-pilot. “I’ll press the buttons,” says Nova, coolly. “But cats don’t wiggle. Ever.”',
  'Mission step one: fuel! To fill the rocket, everybody CLAP! Clap with {name}! Clap, clap, clap! Louder! Faster! Over your head! The fuel gauge goes glug, glug, glug… full to the very top!',
  'Mission step two: engines! To start them, everybody STOMP! Stomp, stomp, stomp! Stomp your feet with {name}, as heavy as an elephant in wellies! The Boogie Bean rumbles and shakes and hums like a giant fridge.',
  'Mission step three: count down with {name}, nice and loud, all together! Ten, nine, eight, seven, six, five, four, three, two, one… BLAST OFF! Up, up, up through the clouds and into the starry dark!',
  'To steer, everybody WIGGLE! Wiggle left, wiggle right! But Nova won’t wiggle, not one whisker. With only one wiggler, the Boogie Bean goes loop-the-loop, round and round and round the moon. “Wheee,” says Nova, very dizzily, holding on.',
  'At last the Boogie Bean lands on Planet Polka, all spots and bumps and purple puddles that smell like grape. Out pop little round Zuzus. Count them with {name}! One, two, three, four, five. Then, surprised, they FREEZE!',
  'The Zuzus always freeze when they’re surprised, and they’re surprised by almost everything. They are the best freezers in the whole galaxy. One Zuzu unfreezes one eye. “Dance?” it whispers. “What is dance?”',
  '{name} shows them: clap, stomp, wiggle! The Zuzus try it. Bloop, bloop, wobble! Now… FREEZE! The Zuzus are perfect statues, the best freezers ever. Now… DANCE! Can you freeze-dance too? Ready… FREEZE! And… DANCE!',
  'The freeze-dance party is so big and so bouncy that it fills the Boogie Bean with dance power, right to the very top. Time to go home. The Zuzus wave all five of their arms each, which is a lot of waving. Bye-bye, Zuzus!',
  'But to fly straight home, the rocket needs two wigglers, not one. {name} looks at Nova. Nova looks at the stars. Then she sighs the biggest sigh in all of space… and wiggles the very tip of her tail. Just a tiny, tiny bit.',
  'Straight home, past the moon, past the clouds, past a surprised pigeon! To land, everybody sit down… slooowly… slooowly… down, down, down… bump. Sit down with {name}, right now. Mission complete!',
  '“I did NOT wiggle,” says Nova, nose high in the air, whiskers perfectly straight. But the tip of her tail is still wiggling. And wiggling. And it wiggles all the way through dinner, bathtime and both bedtime stories.',
];

export default {
  id: 'clap-stomp-wiggle-rocket',
  title: 'Clap, Stomp, Wiggle Rocket',
  mood: 'daytime',
  genre: 'adventure',
  voice: 'sing-along',
  touches: ['dance-break', 'counting-along'],
  blurb:
    'The Boogie Bean rocket only flies on dance power! {name} claps to fuel up, stomps to start, counts down from ten and wiggles to steer, while Nova the cat insists that cats don’t wiggle.',
  lesson:
    'Moving together gets big things done, even for the ones who think they’re too cool to join in.',
  artStyle:
    'Bouncy, chunky cut-paper collage picture-book art with torn edges and bold flat shapes: a pink jelly-bean-shaped rocket with round portholes and a big fuel gauge, a dark blue space full of paper stars, a yellow moon with a dotted loop-the-loop trail around it, and Planet Polka covered in spots, bumps and purple puddles. Bubblegum pink, mint, tangerine and deep navy. Nova is a sleek grey cat in a small silver helmet with a very upright, unimpressed tail; the Zuzus are five little round lime-green aliens with antennae, five arms each and big surprised eyes. Big action words in cut-paper letters (CLAP! STOMP! FREEZE!) dance across the pages.',
  scenes: [
    'The pink Boogie Bean rocket on its launch pad; {name} in the pilot seat, Nova with arms folded.',
    '{name} clapping; the fuel gauge filling up.',
    '{name} stomping; the rocket rumbling.',
    'Big countdown numbers and the rocket blasting off.',
    'The rocket looping around the moon; Nova dizzy.',
    'Five little Zuzus frozen in surprise on Planet Polka.',
    'One Zuzu opening one eye, curious.',
    '{name} and the Zuzus freeze-dancing.',
    'The Zuzus waving all their arms as the rocket takes off.',
    'Nova wiggling just the tip of her tail.',
    'The rocket landing gently; {name} sitting down slowly.',
    'Nova with her nose in the air and her tail tip still wiggling at dinner.',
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
      ask: 'What should {name} wear for the mission: a shiny helmet, or space goggles?',
      options: [
        {
          icon: '🪖',
          label: 'Shiny helmet',
          line: '{name} pulls on a shiny silver helmet. Click! Ready.',
        },
        {
          icon: '🥽',
          label: 'Space goggles',
          line: '{name} snaps on big round space goggles. Snap! Ready.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} say hello to the frozen Zuzus: a slow wave, or a soft “bloop”?',
      options: [
        {
          icon: '👋',
          label: 'A slow wave',
          line: '{name} waves hello, very slowly and very friendly.',
        },
        {
          icon: '🫧',
          label: 'A soft “bloop”',
          line: '“Bloop,” says {name} softly, very friendly.',
        },
      ],
    },
  ],
} satisfies StarterStory;
