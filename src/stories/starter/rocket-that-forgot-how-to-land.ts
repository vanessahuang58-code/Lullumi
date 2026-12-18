import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Zoomer the rocket! 3, 2, 1!',
  'Whoosh! To the moon!',
  'Bonk! An asteroid!',
  '“I forgot how to land!”',
  'A cloud? Poof! No!',
  'A giraffe? No, no!',
  'Round and round. Dizzy!',
  'Home has a light, says {name}.',
  'Flashlights! Flash, flash!',
  'Follow the light, Zoomer!',
  'Bump. Home! Hooray!',
  'A sticky note: LAND!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, Lumi and Nova climb into Zoomer, the friendly rocket. 3, 2, 1, blast off!',
  'Whoosh! They fly all the way to the moon and have a moon picnic.',
  'On the way home, BONK! Zoomer bumps his nose on an asteroid.',
  '“Uh-oh,” says Zoomer. “I forgot how to land!”',
  'He tries to land on a cloud. Poof! They fall right through!',
  'He tries to land on a giraffe. “No, thank you!” says the giraffe.',
  'Round and round the world they go. Everyone is dizzy!',
  '{name} remembers. “Zoomer always lands at home by the porch light!”',
  'Nova calls home. Everyone in town shines flashlights in a big arrow!',
  'Zoomer sees the arrow. “Oh! I remember now!” Down he comes.',
  'Bump! A soft landing, right in {name}’s backyard. Hooray!',
  'Now Zoomer keeps a sticky note on his dashboard. It says: LAND HERE!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name}, Lumi the fox and Nova the cat climb into Zoomer, the friendly red rocket. Buckle up! 3, 2, 1, BLAST OFF!',
  'Whoosh! They fly past the clouds and the stars, all the way to the moon, and have a picnic on a crater.',
  'On the way home, BONK! Zoomer bumps his pointy nose on a wobbly asteroid. His lights blink. Blink, blink.',
  '“Um, everyone?” says Zoomer. “I have a teeny problem. I forgot how to land!”',
  'Zoomer tries to land on a fluffy cloud. Poof! They go straight through it and come out the bottom, all wet.',
  'Then he tries to land on a giraffe. “No, thank you!” says the giraffe. Then he tries a skyscraper. Too pointy!',
  'Round and round the world they go, faster and faster. Lumi feels dizzy. Nova feels dizzy. Even Zoomer feels dizzy.',
  '{name} thinks hard. “Zoomer, you always land at home, next to our porch light! You just need to see it!”',
  'Nova calls home on the rocket radio. Soon everyone in town comes outside with flashlights and makes a giant glowing arrow!',
  'Zoomer sees the arrow pointing to {name}’s house. “Oh! The porch light! I remember now!” Down, down, down he comes.',
  'Bump. A soft, gentle landing, right in {name}’s backyard, next to the flower bed. Everyone cheers and waves their flashlights!',
  'Now Zoomer keeps a sticky note on his dashboard. It says: TO LAND, FOLLOW THE PORCH LIGHT! Just in case.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name}, Lumi the fox and Nova the cat climb into Zoomer, the friendly red rocket with round windows and a big smile painted on his side. Buckle up! 3, 2, 1, BLAST OFF!',
  'Whoosh! They fly up past the clouds, past the satellites, past the twinkling stars, all the way to the moon. They have a picnic on a crater and bounce around in the low gravity.',
  'But on the way home, BONK! Zoomer bumps his pointy nose on a wobbly asteroid. His dashboard lights blink, blink, blink, and then he goes very quiet.',
  '“Um, everyone?” says Zoomer in a small voice. “I have a teeny tiny problem. I forgot how to land! I remember how to fly, but the landing part is just… gone.”',
  'First, Zoomer tries to land on a big fluffy cloud. Poof! They go straight through it and come out of the bottom, dripping wet. “Clouds aren’t solid,” says Nova, wringing out her tail.',
  'Then Zoomer tries to land on a giraffe. “No, thank you!” says the giraffe, ducking. Then he tries the top of a skyscraper. Much too pointy! Then a lighthouse. Much too wobbly!',
  'Round and round the world they go, faster and faster. Lumi feels dizzy. Nova feels dizzy. Even Zoomer feels dizzy, and rockets aren’t supposed to get dizzy.',
  '{name} thinks very hard. Then {name} remembers something. “Zoomer! You always land at home, right next to our porch light! You just need to see it from up here!”',
  'Nova grabs the rocket radio and calls home. “Hello, Star Street? We need help!” Soon everyone in town runs outside with flashlights and stands in the field, making a giant glowing arrow.',
  'Zoomer spots the arrow pointing straight at {name}’s house, with the porch light glowing at the tip. “Oh! The porch light! I remember now!” And down, down, down he comes, gently.',
  'Bump. A soft, perfect landing, right in {name}’s backyard, next to the flower bed. Everyone cheers and waves their flashlights in the air!',
  'Now Zoomer keeps a bright yellow sticky note on his dashboard. It says: TO LAND, FOLLOW THE PORCH LIGHT! And {name} always leaves the porch light on, just in case.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name}, Lumi the fox and Nova the cat climb into Zoomer, the friendly red rocket with round windows and a big smile painted on his side. Buckle up, everyone! 3, 2, 1, BLAST OFF!',
  'Whoosh! They fly up past the clouds, past the satellites, past the twinkling stars, all the way to the moon. They have a picnic on a crater and bounce around in the floaty low gravity.',
  'But on the way home, BONK! Zoomer bumps his pointy nose on a wobbly asteroid. His dashboard lights blink, blink, blink, and then he goes very, very quiet.',
  '“Um, everyone?” says Zoomer in a small voice. “I have a teeny tiny problem. I forgot how to land! I remember how to fly, but the landing part is just… completely gone.”',
  'First, Zoomer tries to land on a big fluffy cloud. Poof! They go straight through it and come out of the bottom, dripping wet. “Clouds aren’t solid,” says Nova, wringing out her soggy tail.',
  'Then Zoomer tries to land on a giraffe. “No, thank you!” says the giraffe, ducking. Then he tries the top of a skyscraper. Much too pointy! Then a lighthouse. Much too wobbly!',
  'Round and round the world they go, faster and faster. Lumi feels dizzy. Nova feels dizzy. Even Zoomer feels dizzy, and rockets aren’t even supposed to get dizzy.',
  '{name} thinks very hard. Then {name} remembers something important. “Zoomer! You always land at home, right next to our porch light! You just need to see it from up here!”',
  'Nova grabs the rocket radio and calls home. “Hello, Star Street? We need your help!” Soon everyone in town runs outside with flashlights and stands in the field, making a giant glowing arrow.',
  'Zoomer spots the arrow pointing straight at {name}’s house, with the porch light glowing at the very tip. “Oh! The porch light! I remember now!” And down, down, down he comes, slowly and gently.',
  'Bump. A soft, perfect landing, right in {name}’s backyard, next to the flower bed. Everyone cheers and waves their flashlights in the air, and Grandma brings out hot cocoa.',
  'Now Zoomer keeps a bright yellow sticky note on his dashboard. It says: TO LAND, FOLLOW THE PORCH LIGHT! And {name} always leaves the porch light on, just in case.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name}, Lumi the fox and Nova the cat climb into Zoomer, the friendly red rocket with round windows and a big smile painted on his side. Buckle up, everyone! 3, 2, 1, BLAST OFF! The whole backyard shakes.',
  'Whoosh! They fly up past the clouds, past the satellites, past the twinkling stars, all the way to the moon. They have a picnic on a crater and bounce around in the floaty low gravity, giggling.',
  'But on the way home, BONK! Zoomer bumps his pointy nose on a wobbly asteroid that wasn’t looking where it was going. His dashboard lights blink, blink, blink, and then he goes very, very quiet.',
  '“Um, everyone?” says Zoomer in a small voice. “I have a teeny tiny problem. I forgot how to land! I remember how to fly, but the landing part is just… completely gone.”',
  'First, Zoomer tries to land on a big fluffy cloud. Poof! They go straight through it and come out of the bottom, dripping wet. “Clouds aren’t solid,” says Nova, wringing out her soggy tail.',
  'Then Zoomer tries to land on a giraffe. “No, thank you!” says the giraffe, ducking just in time. Then he tries the top of a skyscraper. Much too pointy! Then a lighthouse. Much too wobbly!',
  'Round and round the world they go, faster and faster. Lumi feels dizzy. Nova feels dizzy. Even Zoomer feels dizzy, and rockets aren’t even supposed to be able to get dizzy.',
  '{name} thinks very hard. Then {name} remembers something important. “Zoomer! You always land at home, right next to our porch light! You just need to see it from up here!”',
  'Nova grabs the rocket radio and calls home. “Hello, Star Street? This is Zoomer. We need your help!” Soon everyone in town runs outside with flashlights and stands in the field, making a giant glowing arrow.',
  'Zoomer spots the arrow pointing straight at {name}’s house, with the porch light glowing at the very tip. “Oh! The porch light! I remember now!” And down, down, down he comes, slowly and gently.',
  'Bump. A soft, perfect landing, right in {name}’s backyard, next to the flower bed, without squashing a single tulip. Everyone cheers and waves their flashlights, and Grandma brings out hot cocoa.',
  'Now Zoomer keeps a bright yellow sticky note on his dashboard. It says: TO LAND, FOLLOW THE PORCH LIGHT! And {name} always leaves the porch light on at night, just in case.',
];

export default {
  id: 'rocket-that-forgot-how-to-land',
  title: 'The Rocket That Forgot How to Land',
  mood: 'daytime',
  genre: 'robots',
  blurb:
    'Zoomer the friendly rocket flies {name}, Lumi and Nova to the moon, then bonks his nose on an asteroid and forgets how to land. A cloud? A giraffe? Not quite!',
  lesson:
    'When you’re stuck, stay calm and think, and don’t be afraid to call home and ask for help.',
  artStyle:
    'Bright, playful galaxy picture-book art in glowing gouache: a friendly red rocket with round windows and a painted smile, a moon picnic on a crater, a wobbly cartoon asteroid, fluffy clouds, a surprised giraffe, a pointy skyscraper and a lighthouse, a town making a giant glowing arrow with flashlights in a field at dusk, a cozy house with a porch light, motion lines and sparkles, funny and warm. Lumi is a small orange fox with a softly glowing tail; Nova a fluffy grey cat. The child wears a space helmet.',
  scenes: [
    'The child, Lumi and Nova buckled into Zoomer the red rocket; blast-off in the backyard.',
    'A picnic on a moon crater; everyone bouncing in low gravity.',
    'Zoomer bonking his nose on a wobbly asteroid; dashboard lights blinking.',
    'Zoomer looking worried: “I forgot how to land!”',
    'Zoomer going straight through a fluffy cloud; Nova wringing out her wet tail.',
    'Zoomer trying to land on a ducking giraffe, a pointy skyscraper and a wobbly lighthouse.',
    'Zoomer circling the world; everyone dizzy with swirly eyes.',
    'The child remembering the porch light, finger up.',
    'Nova on the rocket radio; townspeople running out with flashlights.',
    'A giant glowing flashlight arrow pointing at the child’s house and porch light.',
    'Zoomer landing gently in the backyard; everyone cheering; Grandma with cocoa.',
    'A yellow sticky note on Zoomer’s dashboard; the porch light glowing.',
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
      ask: 'What should {name} do on the moon before flying home: plant a flag, or do the biggest moon bounce?',
      options: [
        {
          icon: '🚩',
          label: 'Plant a flag',
          line: '{name} plants a little flag on the moon that says {name} WAS HERE.',
        },
        {
          icon: '🦘',
          label: 'Moon bounce',
          line: '{name} does the biggest moon bounce ever, boing, right over Lumi’s head!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help everyone stop feeling dizzy: look out at one star, or take slow, deep breaths?',
      options: [
        {
          icon: '⭐',
          label: 'Look at one star',
          line: '“Look at one star and keep looking,” says {name}. Everyone feels steadier.',
        },
        {
          icon: '🌬️',
          label: 'Slow breaths',
          line: '“Breathe in slowly, and out slowly,” says {name}. Everyone feels steadier.',
        },
      ],
    },
  ],
} satisfies StarterStory;
