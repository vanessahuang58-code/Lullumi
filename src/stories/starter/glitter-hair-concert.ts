import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A sparkly comb!',
  'Coco sings. Poof!',
  'Grow, mane, grow!',
  'Mane! Wool!',
  'Mane! Wool! Bun!',
  'And {name}’s curls!',
  'Tangle! FREEZE!',
  'Louder? No, no!',
  'Hmmm, hums {name}.',
  'Over, under, braid!',
  'Jump, jump, jump!',
  'Birds in the bun!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Grandma Opal go to a big show. Everyone gets a sparkly comb! It’s called the Glitter Hair Concert. Why? You’ll see!',
  'Coco Curl is a poodle who sings. Her songs are magic! They make hair grow! She sings, and her hair goes POOF!',
  'Coco sings the first song. The lion’s hair gets bigger and bigger! Grow, hair, grow!',
  'Coco sings the next song, but louder. Now the lion’s hair AND the sheep’s wool grow and grow!',
  'The next song is even louder. Now Grandma’s hair grows too! Her bun is as tall as a lamp! “Lovely!” says Grandma.',
  'The next song is the LOUDEST of all! Now the lion, the sheep, Grandma AND {name} all have giant hair!',
  'Everybody dances. Swish! Swoosh! Oh no! All that hair gets twisted into one big knot! They’re all stuck together! FREEZE!',
  '“Play it louder!” says the lion. That makes the hair grow MORE! Then the music stops, and so does the hair. Now {name} knows what to do!',
  '{name} hums a soft, slow song on the comb. Hmmm, hmmm. If loud songs make hair grow, a soft song will make it rest.',
  'It works! Now the hair is soft and easy to move. They all help to make it into one giant braid. Over, under, over!',
  'The braid is so long that it’s a jump rope! Everybody jumps! One, two, three!',
  'Grandma likes her tall hair, so she keeps it. In the morning, there are birds living in it! “Lovely!” says Grandma.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Tonight is the Glitter Hair Concert on Pompom Hill! At the gate, {name} and Grandma Opal each get a free sparkly comb.',
  'Coco Curl, the poodle singer, steps on stage. “When I sing, your hair will swing!” She sings one note. Her hair goes POOF!',
  'First song! Grow, hair, grow! Curl, twirl, glow! The lion in the front row checks his little mirror. His mane grows bigger and bigger.',
  'Second song, louder! Grow, hair, grow! Now the mane AND the sheep’s wool grow and grow, puffy as a cloud.',
  'Third song, even louder! The mane, the wool, and Grandma Opal’s bun, as tall as a lamppost! “Lovely,” says Grandma.',
  'Fourth song, LOUDEST! The mane, the wool, the bun, Coco’s poof, and {name}’s own curls! Curl, twirl, glow!',
  'Everybody dances. Swish! Swoosh! The hair swings and twists and tangles into one big sparkly knot. FREEZE! Nobody can move.',
  '“Play louder!” huffs the lion. Bang! The hair grows MORE! Then the drummer stops for a sip of water, and {name} sees the hair stop too.',
  '{name} puts a leaf over the sparkly comb and hums a soft, slow song. Hmmm, hmmm. The hair goes droopy and calm.',
  'Now the hair is soft and loose. Everybody helps. Over, under, over, under. It’s the biggest braid in the world!',
  'The giant braid makes a jump rope! The lion and the sheep swing it. Everybody jumps! One, two, three, jump!',
  'Grandma Opal keeps her lamppost bun. By morning, a family of birds has moved in. “Lovely neighbors,” says Grandma.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Tonight is the Glitter Hair Concert on Pompom Hill! At the gate, a smiling goat hands {name} and Grandma Opal each a free sparkly comb. “You’ll need these,” the goat says, winking.',
  'Coco Curl, the poodle singer, bounces on stage in pink boots. “When I sing, your hair will swing!” She sings one big note, and her own hair goes POOF, twice as tall!',
  'First song! Grow, hair, grow! Curl, twirl, glow! The lion in the front row is very fussy about his mane. He checks it in his little hand mirror. It grows bigger and bigger, like a sunflower.',
  'Second song, louder! Grow, hair, grow! Now the mane AND the sheep’s wool grow and grow. The sheep looks like a cloud that ate another cloud. Curl, twirl, glow!',
  'Third song, even louder! The mane, the wool, and Grandma Opal’s bun, which grows as tall as a lamppost and wobbles to the music. “Lovely,” says Grandma. She says that about everything.',
  'Fourth song, LOUDEST of all! The mane, the wool, the bun, Coco’s poof, and {name}’s own hair, curling and twirling and glittering. Shake your head with {name}! Grow, hair, grow!',
  'Everybody dances. Swish! Swoosh! The hair swings and twists and tangles into one enormous sparkly knot, right in the middle of the stage. FREEZE! Nobody can move a single toe.',
  '“Play louder, and we’ll shake loose!” huffs the lion. Bang! The hair grows even more, and his mirror gets stuck in the wool. But when the drummer stops for a sip of water, {name} notices that the hair stops growing too.',
  'So {name} puts a leaf over the sparkly comb and hums the softest, slowest song. Hmmm, hmmm, hmmm. Bit by bit, the hair stops twirling. It goes droopy and calm, like sleepy spaghetti.',
  'Now the hair is soft and loose. Everybody helps, even the band. Over, under, over, under. The mane, the wool, the bun, the poof and the curls become the biggest braid in the world!',
  'The giant braid makes a perfect jump rope! The lion holds one end and the sheep holds the other. Everybody jumps, and everybody sings! One, two, three, jump! Four, five, six, jump!',
  'Next morning, Grandma Opal keeps her lamppost bun, just as it is. By breakfast, a family of little birds has moved in at the very top. “Lovely neighbors,” says Grandma, “and very tidy.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Tonight is the Glitter Hair Concert on Pompom Hill! At the gate, a smiling goat in a striped vest hands {name} and Grandma Opal each a free sparkly comb. “You’ll need these later,” the goat says, winking.',
  'Coco Curl, the poodle singer, bounces on stage in pink boots. “When I sing, your hair will swing!” She sings one big, round note, and her own hair goes POOF, twice as tall as before!',
  'First song! Grow, hair, grow! Curl, twirl, glow! The lion in the front row is very, very fussy about his mane. He checks it in his little hand mirror after every note. It grows bigger and bigger, like a giant sunflower.',
  'Second song, louder! Grow, hair, grow! Now the mane AND the sheep’s wool grow and grow. The sheep looks like a cloud that swallowed another cloud. Curl, twirl, glow! Twirl your fingers in the air!',
  'Third song, even louder! The mane, the wool, and Grandma Opal’s neat grey bun, which grows as tall as a lamppost and wobbles to the music. “Lovely,” says Grandma. Grandma says that about absolutely everything.',
  'Fourth song, LOUDEST of all! The mane, the wool, the bun, Coco’s poof, and {name}’s own hair, curling and twirling and glittering like a firework. Shake your head with {name}! Grow, hair, grow!',
  'Everybody dances. Swish! Swoosh! The hair swings and twists and tangles into one enormous sparkly knot, right in the middle of the stage. FREEZE! Nobody can move a single toe. The lion’s tail is stuck in the wool.',
  '“Play louder, and we’ll shake loose!” huffs the lion. Bang, crash! The hair grows even more, and now his precious mirror is lost somewhere in the wool. But when the drummer stops for a sip of water, {name} notices the hair stop growing too.',
  'So {name} puts a leaf over the sparkly comb and hums the softest, slowest song through it. Hmmm, hmmm, hmmm. Bit by bit, the hair stops twirling. It goes droopy and calm, like a bowl of sleepy spaghetti.',
  'Now the hair is soft and loose. Everybody helps untangle, even the band. Over, under, over, under. The mane, the wool, the bun, the poof and the curls become the biggest braid in the whole wide world!',
  'The giant braid makes a perfect jump rope! The lion holds one end and the sheep holds the other, and they swing it round and round. Everybody jumps, and everybody sings! One, two, three, jump! Four, five, six, jump!',
  'Next morning, Grandma Opal keeps her lamppost bun, just as it is. By breakfast, a family of little birds has moved in at the very top, with a tiny door. “Lovely neighbors,” says Grandma, “and very, very tidy.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Tonight is the Glitter Hair Concert on Pompom Hill, and the whole town has come! At the gate, a smiling goat in a striped vest hands {name} and Grandma Opal each a free sparkly comb. “You’ll be needing these later,” the goat says, winking.',
  'Coco Curl, the famous poodle singer, bounces on stage in pink boots with tiny bells on them. “When I sing, your hair will swing!” She sings one big, round note, and her own hair goes POOF, twice as tall as before!',
  'First song! Grow, hair, grow! Curl, twirl, glow! The lion in the front row is very, very fussy about his mane. He checks it in his little hand mirror after every single note. It grows bigger and bigger, like a giant sunflower, and the rabbits behind him can’t see a thing.',
  'Second song, louder! Grow, hair, grow! Now the mane AND the sheep’s wool grow and grow. The sheep looks like a cloud that swallowed another cloud and then had a little nap. Curl, twirl, glow! Twirl your fingers in the air!',
  'Third song, even louder! The mane, the wool, and Grandma Opal’s neat grey bun, which grows as tall as a lamppost and wobbles to the music like a jelly. “Lovely,” says Grandma, still dancing. Grandma says that about absolutely everything, even rain.',
  'Fourth song, LOUDEST of all! The mane, the wool, the bun, Coco’s poof, and {name}’s own hair, curling and twirling and glittering like a slow firework. Shake your head with {name}! Grow, hair, grow! Curl, twirl, glow! Is it getting too big?',
  'Everybody dances. Swish! Swoosh! The hair swings and twists and tangles into one enormous sparkly knot, right in the middle of the stage. FREEZE! Nobody can move a single toe. The lion’s tail is stuck in the wool, and the sheep is sneezing glitter.',
  '“Play louder, and we’ll shake loose!” huffs the lion. Bang, crash, BOOM! The hair grows even more, and now his precious mirror is lost somewhere deep in the wool. But when the drummer stops for a sip of water, {name} notices something small and important. The hair stops growing too.',
  'So {name} puts a leaf over the sparkly comb, just like a little kazoo, and hums the softest, slowest song through it. Hmmm, hmmm, hmmm. Bit by bit, the hair stops twirling. It goes droopy and calm, like a big bowl of sleepy spaghetti.',
  'Now the hair is soft and loose and easy to untangle. Everybody helps, even the band and the goat from the gate. Over, under, over, under. The mane, the wool, the bun, the poof and the curls become the biggest braid in the whole wide world!',
  'The giant braid makes a perfect jump rope! The lion holds one end and the sheep holds the other, and they swing it round and round under the stars. Everybody jumps, and everybody sings! One, two, three, jump! Four, five, six, jump! Out pops the lion’s mirror!',
  'Next morning, Grandma Opal keeps her lamppost bun, just as it is, because she likes it. By breakfast, a family of little birds has moved in at the very top, with a tiny round door and a welcome mat. “Lovely neighbors,” says Grandma, “and very, very tidy.”',
];

export default {
  id: 'glitter-hair-concert',
  title: 'The Glitter Hair Concert',
  mood: 'daytime',
  genre: 'sparkle',
  voice: 'sing-along',
  touches: ['star-on-stage', 'pile-up'],
  blurb:
    'At the Glitter Hair Concert, every song makes everyone’s hair grow: the fussy lion’s mane, the sheep’s wool, Grandma Opal’s bun and {name}’s curls, until the whole stage is one big sparkly tangle.',
  lesson: 'Sometimes the softest, slowest answer fixes the biggest muddle.',
  artStyle:
    'Joyful, swirly risograph-style prints in hot pink, tangerine, teal and gold, with glitter speckles and big bouncy hand-lettered chant words: a little outdoor bandstand on a round green hill strung with pompom bunting, a goat in a striped vest handing out sparkly combs at a wooden gate, a fussy lion with a tiny hand mirror whose mane swells like a sunflower, a sheep puffed up like a double cloud, a kind grandmother whose grey bun grows as tall as a lamppost. Coco Curl is a lavender poodle singer in pink boots with a towering poof. The tangled hair is drawn as one huge glittery swirl full of surprised faces; the final braid stretches across the whole spread. Busy, funny and bright, never scary.',
  scenes: [
    'A goat at the gate handing the child and Grandma Opal sparkly combs.',
    'Coco Curl the poodle singing on the bandstand, her hair going POOF.',
    'The fussy lion checking his swelling mane in a tiny hand mirror.',
    'The mane and the sheep’s wool growing, the sheep like a double cloud.',
    'Grandma Opal’s bun growing as tall as a lamppost.',
    'Everyone’s hair growing at once, the child’s curls glittering.',
    'One giant sparkly tangle on stage, everyone frozen inside it.',
    'The lion shouting for louder music; the drummer pausing for water.',
    'The child humming through a leaf on the comb; hair going droopy.',
    'Everyone braiding the biggest braid in the world.',
    'The lion and the sheep swinging the braid as a jump rope.',
    'Grandma Opal’s tall bun with a family of birds at the top.',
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
      ask: 'What color glitter should {name} sprinkle on the sparkly comb?',
      options: [
        {
          icon: '✨',
          label: 'Golden glitter',
          line: '{name} sprinkles golden glitter on the comb, just as the music starts.',
        },
        {
          icon: '💜',
          label: 'Purple glitter',
          line: '{name} sprinkles purple glitter on the comb, just as the music starts.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What kind of soft song should {name} hum to calm the hair?',
      options: [
        {
          icon: '🌙',
          label: 'A sleepy lullaby',
          line: '{name} thinks of a sleepy lullaby, the kind for bedtime.',
        },
        {
          icon: '🌊',
          label: 'A slow sea song',
          line: '{name} thinks of a slow sea song, soft as small waves.',
        },
      ],
    },
  ],
} satisfies StarterStory;
