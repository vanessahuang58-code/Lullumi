import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Here is the pan.',
  'Here is Dimple. Yaaawn.',
  'Flip! Up, up, up!',
  'Goodnight, kitchen.',
  'Goodnight, craters.',
  'Goodnight, stars.',
  'Goodnight, Luna.',
  'A moonbeam slide.',
  'Slow… slow…',
  'Onto {name}’s plate.',
  'Goodnight, Dimple.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s night, and {name} is making pancakes for dinner! Here is the warm kitchen. Here is the pan. Here is the butter.',
  'Here is Dimple. Dimple is a very sleepy pancake. When Dimple yawns, Dimple fills up with air, just like a balloon! Yaaawn.',
  '{name} flips the pancake. At the same time, Dimple does a great big yawn! Now Dimple is full of air. Up, up, up! Dimple floats out the window, all the way to the moon!',
  'Dimple lands on the soft moon. The kitchen is so small and far away. “Goodnight, kitchen,” says Dimple.',
  'There are big round holes on the moon. They look like bowls. Goodnight, moon holes.',
  'Here comes Luna the star pup! She’s counting the stars. “One, two, three, four, five, six, seven. Um, what comes next?”',
  'Luna always forgets what comes after seven. Then she starts again at one. She likes it that way! Goodnight, stars. Goodnight, Luna.',
  '“It’s time to go home, little pancake,” says the moon. The moon makes a long slide out of light. It goes all the way down to {name}’s house!',
  'Dimple goes down the slide, nice and slow. Dimple goes past the sleepy clouds. Dimple goes past a cat on a wall.',
  'Dimple goes in the window. {name} is in bed now. There’s a little plate next to the bed, and Dimple lands on it.',
  'Nobody is going to eat Dimple. Dimple is a friend! Dimple lies down on the plate like a little pillow. Goodnight, Dimple.',
  'Dimple yawns one more time. It’s just a little yawn, so Dimple doesn’t float away. Goodnight, moon. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is the warm kitchen, with the window dark and blue. Here is the pan. Here is the butter, melting slowly. It’s pancakes for supper.',
  'Here is Dimple, the sleepiest pancake in the whole pan. Whenever Dimple yawns, Dimple puffs up, round and wobbly. Yaaawn.',
  '{name} lifts the spatula and flips, just as Dimple yawns the biggest yawn of all. Up, up, out the window, all the way to the moon! All that yawning made Dimple as light as a balloon.',
  'Dimple lands softly in the moon dust, light as a feather. Far below, the kitchen window glows. “Goodnight, kitchen,” whispers Dimple.',
  'Goodnight, moon craters, round and quiet, like little bowls with nothing in them. Dimple yawns, and a puff of moon dust floats up.',
  'Goodnight, stars. Here comes Luna the star pup, counting them. “One, two, three… seven…” Luna stops. “Where was I?”',
  'Goodnight, Luna, who always forgets after seven and has to start again. That’s the nicest way to count stars, says Luna.',
  'Then the moon hums softly, “Time to go home, little pancake,” and lays down a long silver moonbeam, all the way to the ground.',
  'Slow, slow, Dimple slides down the moonbeam. Past the sleepy clouds. Past the quiet chimneys. Past a cat on a wall.',
  'In through a window, into a bedroom, where {name} is tucked in bed, and a little plate waits on the table by the pillow.',
  'Dimple settles on the plate and curls up like a tiny, soft pillow. Not for eating. Just for dreaming. Goodnight, Dimple.',
  'Dimple yawns one last, small yawn. Goodnight, moon. Goodnight, Luna, still counting. Goodnight, {name}. Shh.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is the warm kitchen, with the window dark and blue and one star showing. Here is the black pan. Here is the butter, melting slowly into a golden puddle. It’s pancakes for supper tonight.',
  'Here is Dimple, the sleepiest pancake in the whole pan, with a little dip in the middle. Whenever Dimple yawns, Dimple puffs up, round and wobbly, like a balloon. Yaaawn.',
  '{name} lifts the spatula and flips, just as Dimple yawns the biggest yawn of all. Puff! Flip! Up, up, out the open window, over the roofs, all the way to the moon!',
  'Dimple lands softly in the moon dust, light as a feather, with hardly a sound. Far, far below, the kitchen window glows like a tiny lamp. “Goodnight, kitchen,” whispers Dimple.',
  'Goodnight, moon craters, round and quiet, like little bowls with nothing in them. Goodnight, gray moon hills. Dimple yawns again, and a soft puff of moon dust floats up and settles.',
  'Goodnight, stars, so many and so bright. Here comes Luna the star pup, padding softly, counting them with her nose. “One, two, three, four… seven…” Luna stops. “Where was I?”',
  'Goodnight, Luna, who always forgets after seven and has to start all over again. “That’s the nicest way to count stars,” says Luna. “They last longer.”',
  'Then the moon hums softly, a low, kind hum, “Time to go home, little pancake.” And the moon lays down a long, silver moonbeam, all the way to the sleeping town.',
  'Slow, slow, Dimple slides down the moonbeam, the gentlest slide there is. Past the sleepy clouds. Past the quiet chimneys. Past a cat on a wall, who doesn’t even look up.',
  'In through an open window, into a bedroom, where {name} is tucked in bed, warm and snug, and a little plate waits on the table by the pillow.',
  'Dimple settles on the plate and curls up like a tiny, soft pillow. Dimple is not for eating. Dimple is for breakfast-in-dreams. Goodnight, Dimple.',
  'Dimple yawns one last, small yawn, and doesn’t puff up at all. Goodnight, moon. Goodnight, Luna, still counting. Goodnight, kitchen. Goodnight, {name}. Shh.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is the warm kitchen, with the window dark and blue and one early star showing. Here is the heavy black pan. Here is the butter, melting slowly into a golden puddle. It’s pancakes for supper tonight, the coziest kind of supper.',
  'Here is Dimple, the sleepiest pancake in the whole pan, with a little dip in the middle like a thumbprint. Whenever Dimple yawns, Dimple puffs up, round and wobbly, like a balloon. Yaaawn.',
  '{name} lifts the spatula and flips, just as Dimple yawns the biggest yawn of all. Puff! Flip! Up, up, out the open window, over the roofs and the tall trees, all the way to the moon!',
  'Dimple lands softly in the moon dust, light as a feather, with hardly a sound at all. Far, far below, the kitchen window glows like a tiny lamp. “Goodnight, kitchen,” whispers Dimple. “Goodnight, pan.”',
  'Goodnight, moon craters, round and quiet, like little bowls with nothing in them. Goodnight, gray moon hills, soft as flour. Dimple yawns again, and a soft puff of moon dust floats up, and slowly settles.',
  'Goodnight, stars, so many and so bright. Here comes Luna the star pup, padding softly, counting them with the tip of her nose. “One, two, three, four, five, six… seven…” Luna stops. “Where was I?”',
  'Goodnight, Luna, who always forgets after seven and has to start all over again. “That’s the nicest way to count stars,” says Luna, settling down beside Dimple. “That way, they last longer.”',
  'Then the moon hums softly, a low, kind hum like a lullaby, “Time to go home, little pancake.” And the moon lays down a long, silver moonbeam, all the way down to the sleeping town.',
  'Slow, slow, Dimple slides down the moonbeam, the gentlest slide there ever was. Past the sleepy clouds. Past the quiet chimneys. Past a cat on a wall, who doesn’t even look up. Slower now. Slower.',
  'In through an open window, into a dim bedroom, where {name} is tucked in bed, warm and snug, eyes nearly closed, and a little plate waits on the table by the pillow.',
  'Dimple settles on the plate and curls up like a tiny, soft pillow, still warm. Dimple is not for eating. Dimple is for breakfast-in-dreams. Goodnight, little plate. Goodnight, Dimple.',
  'Dimple yawns one last, small yawn, and doesn’t puff up at all. Goodnight, moon. Goodnight, Luna, still counting, one, two, three… Goodnight, kitchen. Goodnight, {name}. Shh. Sleep now.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Here is the warm kitchen, with the window dark and blue and one early star showing. Here is the heavy black pan, ticking as it heats. Here is the butter, melting slowly into a golden puddle. It’s pancakes for supper tonight, the coziest kind of supper there is.',
  'Here is Dimple, the sleepiest pancake in the whole pan, with a little dip in the middle like a thumbprint. Dimple has one habit: whenever Dimple yawns, Dimple puffs up, round and wobbly, like a balloon taking a breath. Yaaawn.',
  '{name} lifts the spatula and flips, just as Dimple yawns the biggest, roundest yawn of all. Puff! Flip! Up, up, out the open window, over the roofs and the tall dark trees, all the way to the moon!',
  'Dimple lands softly in the moon dust, light as a feather, with hardly a sound at all. Far, far below, the kitchen window glows like a tiny lamp, and somebody laughs. “Goodnight, kitchen,” whispers Dimple. “Goodnight, pan. Goodnight, butter.”',
  'Goodnight, moon craters, round and quiet, like little bowls with nothing in them. Goodnight, gray moon hills, soft as flour in a sack. Dimple yawns again, and a soft puff of moon dust floats up, hangs there for a moment, and slowly settles.',
  'Goodnight, stars, so many and so bright and so far. Here comes Luna the star pup, padding softly over the moon, counting them with the tip of her nose. “One, two, three, four, five, six… seven…” Luna stops. “Hmm. Where was I?”',
  'Goodnight, Luna, who always forgets after seven and has to start all over again. “That’s the nicest way to count stars,” says Luna, settling down beside Dimple with a sigh. “That way, they last much longer.”',
  'Then the moon hums softly, a low, kind hum like a lullaby you almost remember, “Time to go home, little pancake.” And the moon lays down a long, silver moonbeam, smooth as ribbon, all the way down to the sleeping town.',
  'Slow, slow, Dimple slides down the moonbeam, the gentlest slide there ever was. Past the sleepy clouds. Past the quiet chimneys, with no smoke now. Past a cat on a wall, who doesn’t even look up. Slower now. Slower. Slower still.',
  'In through an open window, into a dim bedroom with a night-light glowing, where {name} is tucked in bed, warm and snug, eyes nearly closed, and a little plate waits on the table by the pillow, as if it knew.',
  'Dimple settles on the plate and curls up like a tiny, soft pillow, still a little warm. Dimple is not for eating. Dimple is for breakfast-in-dreams, the kind that lasts all night. Goodnight, little plate. Goodnight, Dimple.',
  'Dimple yawns one last, small yawn, and doesn’t puff up at all. Goodnight, moon. Goodnight, Luna, still counting, one, two, three… Goodnight, kitchen, all cleaned up. Goodnight, {name}. Shh. Everything is still. Sleep now.',
];

export default {
  id: 'pancake-who-flipped-to-the-moon',
  title: 'The Pancake Who Flipped to the Moon',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'hushed-list',
  touches: ['silly-food', 'slow-down'],
  blurb:
    'Dimple, the sleepiest pancake, puffs up every time she yawns, so when {name} flips mid-yawn, Dimple sails all the way to the moon. A soft goodnight to the craters, the stars and Luna, then a slow moonbeam slide back to a little plate by {name}’s pillow.',
  lesson: 'Slowing down and saying goodnight to small things helps us drift to sleep.',
  artStyle:
    'Hushed, velvety soft-pastel art on deep blue paper, with glowing warm light and lots of quiet space, in midnight navy, butter gold, moon silver and soft pink: a cozy kitchen with a black pan and a glowing window, a pale moon with round shallow craters and gentle gray hills, a sky of soft-edged stars, a long silver moonbeam slide over sleeping rooftops and chimneys, and a dim bedroom with a night-light and a small plate by the pillow. Dimple is a small golden pancake with a thumbprint dip, droopy sleepy eyes and a round yawning mouth. Luna is a small grey wolf pup with a glowing gold star on her head and a twinkly nose. Each page a little darker and calmer than the last. Gentle and still, nothing scary.',
  scenes: [
    'A warm kitchen at night; butter melting in a black pan.',
    'Dimple in the pan, puffing up in a big yawn.',
    '{name} flipping; Dimple sailing out the window toward the moon.',
    'Dimple landing softly in moon dust; a tiny glowing window far below.',
    'Round quiet craters; a puff of moon dust settling.',
    'Luna the star pup counting stars with her nose.',
    'Luna curled beside Dimple, losing count again.',
    'The moon laying down a long silver moonbeam to the town.',
    'Dimple sliding slowly down the moonbeam past chimneys and a cat.',
    '{name} tucked in bed; a little plate waiting by the pillow.',
    'Dimple curled on the plate like a tiny pillow.',
    'A still, dark bedroom; the moon outside; everything asleep.',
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
      ask: 'How should {name} say goodbye to Dimple up on the moon?',
      options: [
        {
          icon: '👋',
          label: 'A slow wave',
          line: '{name} waves a slow, soft wave up at the moon.',
        },
        {
          icon: '😘',
          label: 'Blow a kiss',
          line: '{name} blows a soft kiss up to the moon.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should Luna give Dimple for the trip home, {name}?',
      options: [
        {
          icon: '⭐',
          label: 'A tiny star',
          line: 'Luna gives Dimple a tiny star, to glow on the way down.',
        },
        {
          icon: '🌙',
          label: 'A pinch of moon dust',
          line: 'Luna gives Dimple a pinch of moon dust, soft as sugar.',
        },
      ],
    },
  ],
} satisfies StarterStory;
