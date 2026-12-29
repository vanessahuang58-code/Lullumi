import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Zoomer the rocket! 3, 2, 1!',
  'Whoosh! To the moon!',
  'Bonk! An asteroid!',
  '“I forgot how to land!”',
  'Look in the big book!',
  'A cloud? Poof! No!',
  'A giraffe? No, no!',
  'A trampoline? BOING! No!',
  'Round and round. Dizzy!',
  'Home has a light, says {name}.',
  'Flashlights! Flash, flash!',
  'A puppy! Wrong way! This way!',
  'Follow the light, Zoomer!',
  'Bump. Home! Hooray!',
  'Up. Down. Bump! Good!',
  'A sticky note: LAND!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, Lumi and Nova the cat get into a rocket. His name is Zoomer, and he can talk! 3, 2, 1, blast off!',
  'Whoosh! They fly all the way to the moon and have a moon picnic.',
  'On the way home, BONK! Zoomer bumps his nose on a big space rock. It makes him dizzy.',
  '“Uh-oh,” says Zoomer. “That bump made me forget something. I forgot how to land!”',
  'They look in the rocket book. It says how to go up. But it doesn’t say how to come down!',
  'Zoomer tries to land on a cloud. Poof! A cloud is just mist. They fall right through!',
  'He tries to land on a giraffe. “No, thank you!” says the giraffe.',
  '“That looks soft!” says Zoomer. But it’s a trampoline! BOING! Up they go again!',
  'They fly round and round the world. Now everyone is dizzy!',
  'Then {name} remembers. “Zoomer always looks for our porch light, and he lands next to it! He just needs to see a light!”',
  'Nova calls home. Everyone in town comes out with flashlights. They stand in the shape of a big arrow!',
  'Oh no! A puppy runs off with one of the flashlights. Everyone runs after it. Now the arrow points the wrong way!',
  'They get back in line. Zoomer sees the arrow. “Oh! I remember now!” Down, down, down he comes.',
  'Bump! A soft landing, right in {name}’s backyard. Hooray!',
  'The next day, Zoomer practices so he won’t forget again. Up, down, bump! Good job, Zoomer!',
  'And now there’s a note inside Zoomer. It says: LOOK FOR THE PORCH LIGHT!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name}, Lumi the fox and Nova the cat climb into Zoomer, the friendly red rocket. Buckle up! 3, 2, 1, BLAST OFF!',
  'Whoosh! They fly past the clouds and the stars, all the way to the moon, and have a picnic on a crater.',
  'On the way home, BONK! Zoomer bumps his pointy nose on a wobbly asteroid. His lights blink. Blink, blink.',
  '“Um, everyone?” says Zoomer. “That bump knocked something right out of my head. I forgot how to land!”',
  '“Let’s read the book!” says {name}. Page one: how to go up. Page two: how to go up faster. Where’s down?',
  'Zoomer tries to land on a fluffy cloud. Poof! They go straight through it and come out the bottom, all wet.',
  'Then he tries to land on a giraffe. “No, thank you!” says the giraffe. Then he tries a skyscraper. Too pointy!',
  '“That looks soft!” says Zoomer. It’s a trampoline. BOING! “Do that again!” shouts a boy down below.',
  'Round and round the world they go, faster and faster. Lumi feels dizzy. Nova feels dizzy. Even Zoomer feels dizzy.',
  '{name} thinks hard. “Zoomer, you always land at home, next to our porch light! You just need to see it!”',
  'Nova calls home on the rocket radio. Soon everyone in town comes outside with flashlights and makes a giant glowing arrow!',
  'Oh no! A puppy runs off with a flashlight. Everyone runs after it. Now the arrow points at the bakery! “Back in line!” calls Grandma.',
  'Zoomer sees the arrow pointing to {name}’s house. “Oh! The porch light! I remember now!” Down, down, down he comes.',
  'Bump. A soft, gentle landing, right in {name}’s backyard, next to the flower bed. Everyone cheers and waves their flashlights!',
  'The next day, Zoomer practices. Up, down, bump! Up, down, bump! “Again!” says Zoomer. “I like the down part now.”',
  'Now Zoomer keeps a sticky note on his dashboard. It says: TO LAND, FOLLOW THE PORCH LIGHT! Just in case.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name}, Lumi the fox and Nova the cat climb into Zoomer, the friendly red rocket with round windows and a big smile painted on his side. Buckle up! 3, 2, 1, BLAST OFF!',
  'Whoosh! They fly up past the clouds, past the satellites, past the twinkling stars, all the way to the moon. They have a picnic on a crater and bounce around in the low gravity.',
  'But on the way home, BONK! Zoomer bumps his pointy nose on a wobbly asteroid. His dashboard lights blink, blink, blink, and then he goes very quiet.',
  '“Um, everyone?” says Zoomer in a small voice. “I have a teeny tiny problem. I forgot how to land! I remember how to fly, but the landing part is just… gone.”',
  '“Let’s read the book!” says {name}. Lumi reads it upside down. Page one: how to go up. Page two: how to go up faster. Where’s down?',
  'First, Zoomer tries to land on a big fluffy cloud. Poof! They go straight through it and come out of the bottom, dripping wet. “Clouds aren’t solid,” says Nova, wringing out her tail.',
  'Then Zoomer tries to land on a giraffe. “No, thank you!” says the giraffe, ducking. Then he tries the top of a skyscraper. Much too pointy! Then a lighthouse. Much too wobbly!',
  '“That looks soft!” says Zoomer. It’s a trampoline. BOING! Up they go again, higher than before. “Do that again!” shouts a boy down below.',
  'Round and round the world they go, faster and faster. Lumi feels dizzy. Nova feels dizzy. Even Zoomer feels dizzy, and rockets aren’t supposed to get dizzy.',
  '{name} thinks very hard. Then {name} remembers something. “Zoomer! You always land at home, right next to our porch light! You just need to see it from up here!”',
  'Nova grabs the rocket radio and calls home. “Hello, Star Street? We need help!” Soon everyone in town runs outside with flashlights and stands in the field, making a giant glowing arrow.',
  'Oh no! A puppy runs off with a flashlight. Everyone at that end runs after it. Now the arrow points at the bakery! “Back in line!” calls Grandma.',
  'Zoomer spots the arrow pointing straight at {name}’s house, with the porch light glowing at the tip. “Oh! The porch light! I remember now!” And down, down, down he comes, gently.',
  'Bump. A soft, perfect landing, right in {name}’s backyard, next to the flower bed. Everyone cheers and waves their flashlights in the air!',
  'The next day, Zoomer practices. Up, down, bump! Up, down, bump! {name} holds up a card with a gold star on it. “Again!” says Zoomer. “I like the down part now.”',
  'Now Zoomer keeps a bright yellow sticky note on his dashboard. It says: TO LAND, FOLLOW THE PORCH LIGHT! And {name} always leaves the porch light on, just in case.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name}, Lumi the fox and Nova the cat climb into Zoomer, the friendly red rocket with round windows and a big smile painted on his side. Buckle up, everyone! 3, 2, 1, BLAST OFF!',
  'Whoosh! They fly up past the clouds, past the satellites, past the twinkling stars, all the way to the moon. They have a picnic on a crater and bounce around in the floaty low gravity.',
  'But on the way home, BONK! Zoomer bumps his pointy nose on a wobbly asteroid. His dashboard lights blink, blink, blink, and then he goes very, very quiet.',
  '“Um, everyone?” says Zoomer in a small voice. “I have a teeny tiny problem. I forgot how to land! I remember how to fly, but the landing part is just… completely gone.”',
  '“There’s a rocket book!” says {name}. Lumi reads out loud. “Chapter One: Going Up. Chapter Two: Going Up Faster. Chapter Three: Snacks.” The page about landing is stuck shut. “Jam,” says Zoomer in a tiny voice.',
  'First, Zoomer tries to land on a big fluffy cloud. Poof! They go straight through it and come out of the bottom, dripping wet. “Clouds aren’t solid,” says Nova, wringing out her soggy tail.',
  'Then Zoomer tries to land on a giraffe. “No, thank you!” says the giraffe, ducking. Then he tries the top of a skyscraper. Much too pointy! Then a lighthouse. Much too wobbly!',
  '“That one looks soft,” says Zoomer. Down, down, down, and… BOING! It’s a trampoline. Up they go, past the lighthouse, past the skyscraper, past the giraffe. “That’s the opposite of landing!” shouts {name}.',
  'Round and round the world they go, faster and faster. Lumi feels dizzy. Nova feels dizzy. Even Zoomer feels dizzy, and rockets aren’t even supposed to get dizzy.',
  '{name} thinks very hard. Then {name} remembers something important. “Zoomer! You always land at home, right next to our porch light! You just need to see it from up here!”',
  'Nova grabs the rocket radio and calls home. “Hello, Star Street? We need your help!” Soon everyone in town runs outside with flashlights and stands in the field, making a giant glowing arrow.',
  'But a puppy runs off with a flashlight, and six people run after it. Now the arrow is pointing at the bakery! “Back in line, please!” calls Grandma. Shuffle, shuffle, shuffle. There! Perfectly straight.',
  'Zoomer spots the arrow pointing straight at {name}’s house, with the porch light glowing at the very tip. “Oh! The porch light! I remember now!” And down, down, down he comes, slowly and gently.',
  'Bump. A soft, perfect landing, right in {name}’s backyard, next to the flower bed. Everyone cheers and waves their flashlights in the air, and Grandma brings out hot cocoa.',
  'The next day, Zoomer wants to practice. {name} draws a big chalk circle on the grass. Up, down, bump. Up, down, bump. By lunchtime, he can do it every time. “I always liked going up,” he says.',
  'Now Zoomer keeps a bright yellow sticky note on his dashboard. It says: TO LAND, FOLLOW THE PORCH LIGHT! And {name} always leaves the porch light on, just in case.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name}, Lumi the fox and Nova the cat climb into Zoomer, the friendly red rocket with round windows and a big smile painted on his side. Buckle up, everyone! 3, 2, 1, BLAST OFF! The whole backyard shakes.',
  'Whoosh! They fly up past the clouds, past the satellites, past the twinkling stars, all the way to the moon. They have a picnic on a crater and bounce around in the floaty low gravity, giggling.',
  'But on the way home, BONK! Zoomer bumps his pointy nose on a wobbly asteroid that wasn’t looking where it was going. His dashboard lights blink, blink, blink, and then he goes very, very quiet.',
  '“Um, everyone?” says Zoomer in a small voice. “I have a teeny tiny problem. I forgot how to land! I remember how to fly, but the landing part is just… completely gone.”',
  '“There’s a rocket book!” says {name}. Lumi reads out loud. “Chapter One: Going Up. Chapter Two: Going Up Faster. Chapter Three: Snacks.” The page about landing is stuck shut. “Jam,” says Zoomer in a tiny voice. “I’m so sorry.”',
  'First, Zoomer tries to land on a big fluffy cloud. Poof! They go straight through it and come out of the bottom, dripping wet. “Clouds aren’t solid,” says Nova, wringing out her soggy tail.',
  'Then Zoomer tries to land on a giraffe. “No, thank you!” says the giraffe, ducking just in time. Then he tries the top of a skyscraper. Much too pointy! Then a lighthouse. Much too wobbly!',
  '“That one looks soft,” says Zoomer. Down, down, down, and… BOING! It’s a trampoline. Up they go, past the lighthouse, past the skyscraper, past the giraffe, who ducks again. “That’s the opposite of landing!” shouts {name}.',
  'Round and round the world they go, faster and faster. Lumi feels dizzy. Nova feels dizzy. Even Zoomer feels dizzy, and rockets aren’t even supposed to be able to get dizzy.',
  '{name} thinks very hard. Then {name} remembers something important. “Zoomer! You always land at home, right next to our porch light! You just need to see it from up here!”',
  'Nova grabs the rocket radio and calls home. “Hello, Star Street? This is Zoomer. We need your help!” Soon everyone in town runs outside with flashlights and stands in the field, making a giant glowing arrow.',
  'But a puppy runs off with a flashlight, and six people run after it. Now the arrow is pointing at the bakery! “Back in line, please!” calls Grandma. Shuffle, shuffle, shuffle. Even the puppy gets in line. There! Perfectly straight.',
  'Zoomer spots the arrow pointing straight at {name}’s house, with the porch light glowing at the very tip. “Oh! The porch light! I remember now!” And down, down, down he comes, slowly and gently.',
  'Bump. A soft, perfect landing, right in {name}’s backyard, next to the flower bed, without squashing a single tulip. Everyone cheers and waves their flashlights, and Grandma brings out hot cocoa.',
  'The next day, Zoomer wants to practice. {name} draws a big chalk circle on the grass. Up, down, bump. Up, down, bump. By lunchtime, he can do it every time. “I always liked going up,” he says. “But coming home is good, too.”',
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
    'Lumi reading a huge rocket manual upside down inside the cabin, pages floating everywhere; the child turning the book round, Zoomer’s dashboard face hopeful.',
    'Zoomer going straight through a fluffy cloud; Nova wringing out her wet tail.',
    'Zoomer trying to land on a ducking giraffe, a pointy skyscraper and a wobbly lighthouse.',
    'Zoomer bouncing high off a backyard trampoline with a “boing,” a boy in a party hat watching with a dropped cupcake, the child, Lumi and Nova inside pressed against the round windows.',
    'Zoomer circling the world; everyone dizzy with swirly eyes.',
    'The child remembering the porch light, finger up.',
    'Nova on the rocket radio; townspeople running out with flashlights.',
    'Seen from above at dusk: the arrow of flashlights bent the wrong way because everyone at one end is following a runaway puppy; Grandma waving them back into line.',
    'A giant glowing flashlight arrow pointing at the child’s house and porch light.',
    'Zoomer landing gently in the backyard; everyone cheering; Grandma with cocoa.',
    'Morning in the backyard: Zoomer practicing small hops on to a round target chalked on the grass, the child holding up a score card with a star, Nova asleep in a deck chair.',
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
      afterPage: 9,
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
