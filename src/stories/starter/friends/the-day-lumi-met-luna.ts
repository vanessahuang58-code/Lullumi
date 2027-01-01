import type { PageTexts, StarterStory } from '../types';

// Told in two matching halves that take turns, a sunny page for Lumi and a
// starry page for Luna, until the two halves meet at sunset on one page.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Sunny side: Lumi wakes up.',
  'Starry side: Luna wakes up.',
  'Lumi naps. Luna is awake.',
  'Luna naps. Lumi is awake.',
  'A note! “Hello from the day!”',
  '{name} finds the notes.',
  'Sunset! Day and night!',
  '“Stay up!” “Wake up!”',
  'Lumi yawns. Stay awake!',
  'Luna stretches. Wake up!',
  'Pink sky! Up the hill!',
  '“Hello!” “Hello!”',
  'Glow and twinkle. Play!',
  'Yawn. Bye-bye?',
  'Our sun is a star!',
  'See you tomorrow. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Lumi the fox lives on one side of the hill. Lumi wakes up when the sun comes up. “Let’s go!” says Lumi.',
  'Luna the star pup lives on the other side of the hill. She wakes up at night, when the moon comes up.',
  'Lumi wants to meet Luna. But Luna only comes out at night, and Lumi is asleep then.',
  'Luna wants to meet the fox with a tail that glows. But Lumi only comes out in the day, and Luna is asleep then.',
  'So Lumi leaves a note for Luna. It says, “Hello from the day!” At night, Luna finds it and writes back. “Hello from the night!”',
  '{name} lives at the top of the hill, right in the middle. One morning, {name} finds the notes. “They want to meet!”',
  '{name} thinks. When can they both be awake? “I know! At sunset! That’s when the day stops and the night starts.”',
  'So {name} tells Lumi, “Stay up a little late tonight.” Then {name} tells Luna, “Wake up a little early.”',
  'The sun goes down. Lumi is so sleepy! Lumi hops and spins to stay awake. “Is it sunset yet?”',
  'On the other side of the hill, it’s still light out. Luna is so sleepy, too! But she gets up and stretches her paws.',
  'Now the sky is pink. It’s sunset! Lumi runs up one side of the hill. Luna runs up the other side.',
  'They meet at the top! “Hello!” says Lumi. “Hello!” says Luna. Lumi’s tail glows. Luna’s star glows, too!',
  'They play and play with {name} until the sky gets dark. They have so much fun!',
  'Now it’s night, and Lumi is very sleepy. Lumi has to go to bed. “Do you have to go?” asks Luna. She’s sad.',
  '“My light is like the stars,” says Luna. “My light is like the sun,” says Lumi. “But the sun is a star, too!” says Luna. “So we glow the same way!”',
  '“You can meet again tomorrow,” says {name}. “There’s a sunset every day!” “See you tomorrow!” they say. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On the sunny side of the hill lives Lumi the fox. Lumi wakes up with the sun, stretches, and says, “Let’s go!”',
  'On the starry side of the hill lives Luna the star pup. Luna wakes up with the moon, stretches, and hums her sleepy little hum.',
  'Lumi has heard about a pup made of starlight. “I would love to meet her,” says Lumi. But every time the stars come out, Lumi is fast asleep.',
  'Luna has heard about a fox with a glowing tail. “I would love to meet that fox,” says Luna. But every time the sun comes up, Luna is fast asleep.',
  'So Lumi leaves a note on a leaf: “Hello from the day!” That night, Luna finds it, and writes back in stardust: “Hello from the night!”',
  'Right at the very top of the hill, where the sunny side and the starry side meet, lives {name}. One morning, {name} finds both notes.',
  '{name} thinks hard. When are the day and the night in the sky at the same time? “Sunset!” says {name}. “The in-between time!”',
  'So {name} tells Lumi, “Stay up a little late tonight.” And {name} tells Luna, “Wake up a little early.”',
  'On the sunny side, the sun sinks low. Lumi yawns a big yawn. Lumi hops and spins and counts flowers, just to stay awake. Every minute, Lumi asks the bees, “Is it sunset yet?” The bees do not answer. Bees are busy.',
  'On the starry side, the sky is still bright. Luna blinks. She stretches one paw, then the other. “Wake up, sleepy paws,” she hums. Her yawns are so big that the crickets start yawning too.',
  'The sky turns orange, then pink, then purple. The sun is on one side and the first star is on the other. From both sides, two friends climb the hill.',
  'They meet at the top. Lumi’s tail glows. Luna’s star patch twinkles. “You’re glowing,” says Lumi. “So are you,” says Luna.',
  'They play in the purple sky. Lumi plays “warmer, warmer.” Luna joins the stars into a picture of a fox. {name} laughs and laughs.',
  'The sun slips away. Lumi yawns. Luna’s ears droop. Endings are hard for her. “Do you have to go already?”',
  '“Every star is a sun,” says Luna. “Our sun is a star too, just very close.” “So we have the same light!” says Lumi.',
  '“It’s not goodbye,” says {name}. “Sunset comes every day.” So they say, “See you tomorrow!” Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On the sunny side of the hill, where the grass is bright green and the bees are busy, lives Lumi the fox. Lumi wakes up with the sun, stretches long, and says, “Let’s go!”',
  'On the starry side of the hill, where the grass is silver-blue and the crickets sing, lives Luna the star pup. Luna wakes up with the moon, stretches long, and hums her sleepy little hum.',
  'Lumi has heard stories about a pup made of starlight. “I would love to meet her,” says Lumi. But every single time the stars come out, Lumi is already curled up, fast asleep.',
  'Luna has heard stories about a fox with a glowing tail. “I would love to meet that fox,” says Luna. But every single time the sun comes up, Luna is already curled up, fast asleep.',
  'So one day Lumi leaves a note on a big leaf: “Hello from the day!” That night, Luna finds it, and writes back with a sprinkle of stardust: “Hello from the night!”',
  'Right at the very top of the hill, where the sunny side and the starry side meet, lives {name}. One morning, out for a walk, {name} finds both of the notes.',
  '{name} thinks very hard. When are the day and the night in the sky at the very same time? Then {name} knows. “Sunset!” says {name}. “The in-between time!”',
  'So {name} goes down one side and tells Lumi, “Stay up a little bit late tonight.” Then {name} goes down the other side and tells Luna, “Wake up a little bit early.”',
  'On the sunny side, the sun sinks low. Lumi yawns the biggest yawn in the world. So Lumi hops, and spins, and counts every flower on the hill, just to stay awake. Every minute, Lumi asks the bees, “Is it sunset yet?” The bees do not answer. Bees are busy.',
  'On the starry side, the sky is still too bright. Luna blinks her sleepy eyes. She stretches one paw, then the other paw, then her tail. “Wake up, sleepy paws,” she hums. Her yawns are so big that the crickets start yawning too.',
  'The sky turns orange, then pink, then purple. The sun is on one side, and the very first star is on the other. And from both sides at once, two friends climb up the hill.',
  'They meet at the very top. Lumi’s tail glows warm gold. Luna’s star patch twinkles silver. For a moment they are shy. “You’re glowing,” says Lumi. “So are you,” says Luna.',
  'They play in the purple twilight. Lumi teaches them “warmer, warmer.” Luna joins the first stars into a sky picture of a fox with a big bushy tail. {name} laughs until it hurts.',
  'Then the sun slips all the way away. Lumi yawns. Luna’s ears droop down. Endings are hard for Luna, the hardest thing of all. “Do you have to go already?”',
  '“Did you know every star is a sun?” says Luna. “Mine is just very far away.” Lumi thinks. “So the sun is a star too, just close by. We have the same kind of light!”',
  '“It’s not really goodbye,” says {name}. “Sunset comes back every single day.” So Lumi and Luna touch noses and say, “See you tomorrow!” Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On the sunny side of the hill, where the grass is bright green and the bees are always busy, lives Lumi the fox. Every morning Lumi wakes up with the sun, stretches long from nose to tail, and says, “Let’s go!”',
  'On the starry side of the hill, where the grass is silver-blue and the crickets sing all night, lives Luna the star pup. Every evening Luna wakes up with the moon, stretches long from nose to tail, and hums her sleepy little hum.',
  'Lumi has heard stories about a pup who is made of starlight. “I would love to meet her,” says Lumi. But every single time the stars come out, Lumi is already curled up in a cozy den, fast asleep.',
  'Luna has heard stories about a fox with a glowing tail. “I would love to meet that fox,” says Luna. But every single time the sun comes up, Luna is already curled up in a cozy nest of moss, fast asleep.',
  'So one day Lumi leaves a note on a big green leaf at the top of the hill: “Hello from the day!” That night, Luna finds it, and writes back on the other side with a sprinkle of stardust: “Hello from the night!”',
  'Right at the very top of the hill, where the sunny side and the starry side meet, lives {name}. One morning, out for an early walk, {name} finds the leaf with both notes on it.',
  '{name} thinks very hard. When are the day and the night in the sky at the very same time? Then {name} knows. “Sunset!” says {name}. “The in-between time!”',
  'So {name} goes down one side of the hill and tells Lumi, “Stay up a little bit late tonight.” Then {name} goes all the way down the other side and tells Luna, “Wake up a little bit early.”',
  'On the sunny side, the sun sinks low and golden. Lumi yawns the biggest yawn in the whole world. So Lumi hops, and spins, and counts every single flower on the hill, just to stay awake. Every minute, Lumi asks the bees, “Is it sunset yet?” The bees do not answer. Bees are busy.',
  'On the starry side, the sky is still much too bright. Luna blinks her sleepy eyes against the light. She stretches one paw, then the other paw, then her tail. “Wake up, sleepy paws,” she hums to herself. Her yawns are so big that the crickets start yawning too.',
  'The sky turns orange, then pink, then purple. The sun hangs low on one side, and the very first star blinks on the other. And from both sides at once, two friends climb up and up the hill.',
  'They meet at the very top. Lumi’s tail glows warm gold. Luna’s star patch twinkles silver. For a moment they are both a little shy. “You’re glowing,” says Lumi. “So are you,” says Luna, and she smiles.',
  'They play in the purple twilight. Lumi teaches everyone “warmer, warmer.” Luna joins the very first stars together into a sky picture of a fox with a big bushy tail. {name} laughs until it hurts.',
  'Then the sun slips all the way down behind the hill. Lumi yawns. Luna’s ears droop down. Endings are hard for Luna, the very hardest thing of all. “Do you have to go already?” she whispers.',
  '“Did you know that every star is a sun?” says Luna. “Mine is just very, very far away, so it looks tiny.” Lumi thinks about that. “So the sun is a star too, just close by. That means we have the same kind of light!”',
  '“And it’s not really goodbye,” says {name}. “Sunset comes back every single day.” So Lumi and Luna touch noses and say it together: “See you tomorrow!” Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'On the sunny side of the hill, where the grass is bright green, the bees are always busy and the shadows are short, lives Lumi the fox. Every morning Lumi wakes up with the sun, stretches long from nose to tail, and says, “Let’s go!” before anyone else is awake.',
  'On the starry side of the hill, where the grass is silver-blue, the crickets sing all night and the shadows are long and soft, lives Luna the star pup. Every evening Luna wakes up with the moon, stretches long from nose to tail, and hums her sleepy little hum.',
  'Lumi has heard stories about a pup who is made of starlight and can draw pictures in the sky. “I would love to meet her,” says Lumi. But every single time the stars come out, Lumi is already curled up in a cozy den, fast asleep.',
  'Luna has heard stories about a fox with a tail that glows like a lantern. “I would love to meet that fox,” says Luna. But every single time the sun comes up, Luna is already curled up in a cozy nest of moss, fast asleep.',
  'So one day Lumi leaves a note on a big green leaf at the top of the hill: “Hello from the day!” That night, Luna finds it, sniffs it, and writes back on the other side with a sprinkle of stardust: “Hello from the night!”',
  'Right at the very top of the hill, where the sunny side and the starry side meet, lives {name}, who is awake for a bit of the day and a bit of the night. One morning, out for an early walk, {name} finds the leaf with both notes on it.',
  '{name} thinks very hard. When are the day and the night both in the sky at the very same time? Then {name} knows. “Sunset!” says {name}. “The in-between time, when the sun is going and the stars are coming!”',
  'So {name} goes down one side of the hill and tells Lumi, “Stay up a little bit late tonight. It’s important.” Then {name} goes all the way down the other side and tells Luna, “Wake up a little bit early. Trust me.”',
  'On the sunny side, the sun sinks low and golden. Lumi yawns the biggest yawn in the whole world, so wide that a passing bee almost flies in. So Lumi hops, and spins, and counts every single flower on the hill, just to stay awake. Every minute, Lumi asks the bees, “Is it sunset yet?” The bees do not answer. Bees are busy.',
  'On the starry side, the sky is still much too bright for a star pup. Luna blinks her sleepy eyes against the light. She stretches one paw, then the other paw, then her long tail. “Wake up, sleepy paws,” she hums softly to herself. Her yawns are so big that the crickets start yawning too.',
  'The sky turns orange, then pink, then a deep, soft purple. The sun hangs low on one side of the sky, and the very first star blinks awake on the other. And from both sides at once, two friends climb up and up the hill.',
  'They meet at the very top. Lumi’s tail glows warm gold. Luna’s star patch twinkles silver. For a moment they are both a little shy, and just look at each other. “You’re glowing,” says Lumi. “So are you,” says Luna, and she smiles.',
  'They play in the purple twilight. Lumi teaches everyone how to play “warmer, warmer.” Luna joins the very first stars together, like dot-to-dot, into a sky picture of a fox with a big bushy tail. {name} laughs until it hurts.',
  'Then the sun slips all the way down behind the hill, and the purple turns to blue. Lumi yawns. Luna’s ears droop down. Endings are hard for Luna, the very hardest thing of all. “Do you have to go already?” she whispers.',
  '“Did you know that every star is a sun?” says Luna. “Mine is just very, very far away, so it looks tiny from here.” Lumi thinks about that. “So the sun is a star too, just close by. That means we have the same kind of light, you and me!”',
  '“And it’s not really goodbye,” says {name}. “Sunset comes back every single day, like a door that always opens again.” So Lumi and Luna touch noses and say it together: “See you tomorrow!” Goodnight, {name}.',
];

export default {
  id: 'the-day-lumi-met-luna',
  title: 'The Day Lumi Met Luna',
  mood: 'bedtime',
  genre: 'friends',
  blurb:
    'Lumi wakes with the sun. Luna wakes with the moon. They’ve never met, because one is always asleep, until {name} finds the one time of day that belongs to both of them.',
  lesson:
    'Friends can be very different and still share the same light, and goodbye can mean see you tomorrow.',
  artStyle:
    'A split-world picture book in watercolour and ink, in the Lullumi Storybook Galaxy look: one hill, two sides. Sunny pages are warm and bright (green grass, bees, yellow sun, short shadows) for Lumi; starry pages are cool and calm (silver-blue grass, crickets, moon, long shadows) for Luna. Pages alternate between the two looks, and the sunset pages blend both: an orange-pink-purple sky with the low sun on one side and the first star on the other. Lumi is a small orange fox with a white-tipped tail glowing warm gold; Luna is a small grey wolf pup with a glowing gold star on her head, a star that twinkles. The child lives in a small house right on top of the hill.',
  scenes: [
    'The sunny side: Lumi stretching awake in the morning sun.',
    'The starry side: Luna stretching awake under the moon.',
    'Lumi asleep in a den while stars glow on the other side.',
    'Luna asleep in a mossy nest while the sun shines on the other side.',
    'A leaf note at the top of the hill, written on both sides, sun and stardust.',
    'The child at the top of the hill finding the leaf.',
    'The child thinking, the sun and a star drawn in the dirt with a stick.',
    'The child running down one side to Lumi, then down the other to Luna.',
    'Lumi yawning and spinning among flowers in the golden evening.',
    'Luna blinking and stretching in the too-bright sky.',
    'Sunset: both friends climbing the hill from opposite sides.',
    'Lumi and Luna meeting nose to nose at the top, both glowing.',
    'Luna joining stars into a fox picture while the child and Lumi watch.',
    'The sun gone; Luna’s ears drooping, Lumi yawning.',
    'Luna and Lumi looking up at the stars and the last glow of the sun.',
    'The house on the hill at night, the child in bed by a window showing both sides.',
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
      ask: 'How should {name} answer the notes: draw a sun, or draw a star?',
      options: [
        {
          icon: '☀️',
          label: 'Draw a sun',
          line: '{name} draws a big smiling sun on the note.',
        },
        {
          icon: '⭐',
          label: 'Draw a star',
          line: '{name} draws a little twinkly star on the note.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'What should {name} and the friends play in the twilight: a game, or star pictures?',
      options: [
        {
          icon: '🎲',
          label: 'A game',
          line: '“Game time!” says {name}.',
        },
        {
          icon: '✨',
          label: 'Star pictures',
          line: '“Star pictures!” says {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
