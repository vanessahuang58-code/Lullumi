import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A magic spoon!',
  'Tink! Shrinky-shrink!',
  'Mum is tiny! Squeak!',
  'Spoon down. Up the table!',
  'Hello, sugar bowl!',
  'Wheee, tiny Mum!',
  'Uh-oh. Where’s the spoon?',
  'Not here. Not there.',
  'Under the couch!',
  'Tink! Unshrinky-unshrink!',
  'Big Mum! Big hug, {name}!',
  'Tink! Squeak, Dad!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} finds a little spoon in the kitchen. It has a star on it. “Mum! I think it’s a magic spoon! It makes people small!”',
  '“Really?” says Mum. “Try it on me!” {name} taps her on the nose. Tink! “Shrinky-shrink!”',
  'Mum gets smaller and smaller. Now she’s as small as a peanut! “Help!” she squeaks. “Everything is HUGE!”',
  '{name} puts the spoon down for a second and helps tiny Mum. Tiny Mum climbs up onto the table.',
  'To tiny Mum, the table is a whole new world! The bowl of sugar is a snowy hill. The salt shaker is a tall tower!',
  'Tiny Mum looks all around. She jumps over the crumbs. “What a view!” she squeaks.',
  '“I want to be big again,” squeaks Mum. “Tap me with the spoon, please!” But where is the spoon?',
  '{name} looks in the drawer. {name} looks in the sink. {name} even looks in the dog’s bowl. No spoon! Where did {name} put it down?',
  '{name} looks under the couch with a flashlight. Something shines! It’s the little star on the spoon! It fell down there.',
  '{name} taps Mum on the nose. Tink! “Unshrinky-unshrink!” Mum grows and grows and GROWS!',
  'Now Mum is big again! “Thank you, {name}!” She gives {name} the biggest hug.',
  'Then Dad walks in. Mum has the spoon. Tink! “Shrinky-shrink!” “Squeak!” says Dad.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the back of the cutlery drawer, {name} finds a little spoon with a star on the handle. “Mum! It’s a magic spoon!”',
  '“Is it really?” asks Mum. {name} taps her very gently on the nose. Tink! “Shrinky-shrink!”',
  'Suddenly Mum is as small as a peanut! “Oh my!” she squeaks in a teeny-weeny voice. “Everything is HUGE!”',
  '{name} puts the spoon on the couch arm, just for a second, and puts tiny Mum at the foot of the kitchen table mountain. Up she climbs, up the tablecloth!',
  'From the top, tiny Mum can see everything. The sugar bowl is a snowy hill, and the salt shaker is a lighthouse!',
  'Tiny Mum leaps from crumb to crumb and peeks over the edge of a teacup. “What an adventure!” she squeaks.',
  '“Time to grow back now,” squeaks Mum. “Tap me with the spoon, please!” But where is the magic spoon?',
  '{name} looks in the drawer. In the sink. In the bread bin. Even in the dog’s bowl. The spoon is gone!',
  '“Will I be tiny forever?” squeaks Mum. {name} kneels down by the couch, shines a torch… and a little star twinkles back!',
  '{name} pulls out the magic spoon, and a crayon put down “just for a second” last week. Tink! “Unshrinky-unshrink!” Mum grows and grows and GROWS, right back to Mum size.',
  '“Thank you, {name},” says Mum, and gives the biggest, squeeziest hug. “Being tiny was fun. But this is better.”',
  'Just then Dad wanders in, eating an apple. Mum takes the spoon. Tink! “Shrinky-shrink!” “Squeak!” says Dad.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In the very back of the cutlery drawer, behind the bottle opener, {name} finds a little silver spoon with a star on the handle. “Mum! Look! It’s a magic spoon!”',
  '“Is it really?” asks Mum, drying a plate. “What does it do?” {name} reaches up and taps her very gently on the nose. Tink! “Shrinky-shrink!”',
  'Suddenly Mum is as small as a peanut, standing on the kitchen floor in her tiny socks. “Oh my!” she squeaks in a teeny-weeny voice. “Everything is HUGE!”',
  '{name} puts the spoon on the arm of the couch, just for a second, scoops tiny Mum up in one hand and sets her down at the foot of the kitchen table mountain. Up she climbs, hand over hand, up the tablecloth!',
  'From the very top, tiny Mum can see everything. The sugar bowl is a snowy hill. A raisin is a boulder. And the salt shaker is a tall white lighthouse!',
  'Tiny Mum leaps from crumb to crumb, waves from the top of the snowy sugar hill, and peeks over the edge of a teacup. “What an adventure!” she squeaks.',
  '“Time to grow back now,” squeaks Mum at last. “I’ve got to make dinner. Tap me with the spoon, please!” {name} turns around. But where is the magic spoon?',
  '{name} looks in the drawer. In the sink. In the bread bin. Even in the dog’s water bowl, which is not a good place for a spoon. The spoon is gone!',
  '“Oh dear,” squeaks Mum. “Will I be tiny forever?” {name} kneels down by the couch, shines a torch into the dark… and a little silver star twinkles back!',
  '{name} pulls out the magic spoon, along with a crayon, a sock and a puzzle piece, all put down “just for a second.” Tink! “Unshrinky-unshrink!” Mum grows and grows and GROWS, right back to Mum size.',
  '“Thank you, {name},” says Mum, and gives the biggest, squeeziest hug in the world. “Being tiny was fun. But being big enough to hug you is better.”',
  'Just then Dad wanders into the kitchen, crunching an apple. “What are you two up to?” Mum takes the spoon and smiles. Tink! “Shrinky-shrink!” “Squeak!” says Dad.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In the very back of the cutlery drawer, behind the bottle opener and the birthday candles, {name} finds a little silver spoon with a star on the handle. “Mum! Look! It’s a magic spoon!”',
  '“Is it really?” asks Mum, drying a plate. “And what exactly does it do?” {name} reaches up and taps her very gently on the end of her nose. Tink! “Shrinky-shrink!”',
  'Suddenly Mum is as small as a peanut, standing on the kitchen floor in her tiny striped socks. “Oh my goodness!” she squeaks in a teeny-weeny voice. “Everything is HUGE!”',
  '{name} puts the spoon on the arm of the couch, just for a second, scoops tiny Mum up in one hand and sets her down at the foot of the kitchen table mountain. Up she climbs, hand over hand, up the long, flowery tablecloth!',
  'From the very top, tiny Mum can see the whole kitchen. The sugar bowl is a snowy hill. A raisin is a wrinkly boulder. And the salt shaker is a tall white lighthouse!',
  'Tiny Mum leaps from crumb to crumb, waves from the top of the snowy sugar hill, and peeks over the edge of a teacup like a sailor looking out to sea. “What an adventure!” she squeaks.',
  '“Time to grow back now,” squeaks Mum at last. “I’ve got to make dinner, and I can’t lift a potato. Tap me with the spoon, please!” {name} turns around. But where is the magic spoon?',
  '{name} looks in the drawer. In the sink. In the bread bin. Even in the dog’s water bowl, which is not a good place for a spoon at all. The magic spoon is gone!',
  '“Oh dear,” squeaks Mum. “Will I be tiny forever? Will I have to sleep in a matchbox?” {name} kneels down by the couch, shines a torch into the dark… and a little silver star twinkles back!',
  '{name} pulls out the magic spoon, along with a crayon, a sock and a puzzle piece, all put down “just for a second” by somebody. Tink! “Unshrinky-unshrink!” Mum grows and grows and GROWS, right back to Mum size.',
  '“Thank you, {name},” says Mum, and gives the biggest, squeeziest hug in the world. “Being tiny was fun. But being big enough to hug you properly is much, much better.”',
  'Just then Dad wanders into the kitchen, crunching an apple. “What are you two up to?” Mum takes the spoon, winks at {name}, and smiles. Tink! “Shrinky-shrink!” “Squeak!” says Dad.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In the very back of the cutlery drawer, behind the bottle opener, the birthday candles and a rubber band shaped like a dinosaur, {name} finds a little silver spoon with a star on the handle. “Mum! Look! It’s a magic spoon!”',
  '“Is it really?” asks Mum, drying a plate and putting it away. “And what exactly does it do?” {name} reaches up and taps her very gently on the end of her nose. Tink! “Shrinky-shrink!”',
  'Suddenly Mum is as small as a peanut, standing on the kitchen floor in her tiny striped socks with a tiny tea towel over her shoulder. “Oh my goodness!” she squeaks in a teeny-weeny voice. “Everything is HUGE!”',
  '{name} puts the spoon on the arm of the couch, just for a second, scoops tiny Mum up in one careful hand and sets her down at the foot of the kitchen table mountain. Up she climbs, hand over hand, all the way up the long, flowery tablecloth like a mountaineer!',
  'From the very top, tiny Mum can see the whole kitchen spread out below. The sugar bowl is a snowy hill. A raisin is a wrinkly boulder. And the salt shaker is a tall white lighthouse, guarding the butter dish.',
  'Tiny Mum leaps from crumb to crumb, waves from the top of the snowy sugar hill, and peeks over the edge of a teacup like a sailor looking out to sea. “What an adventure!” she squeaks. “I can see my own house!”',
  '“Time to grow back now,” squeaks Mum at last. “I’ve got to make dinner, and I can’t even lift a potato. Tap me with the spoon, please!” {name} turns around to grab it. But where is the magic spoon?',
  '{name} looks in the drawer. In the sink. In the bread bin. In the washing machine. Even in the dog’s water bowl, which is not a good place for a spoon at all. The magic spoon has completely disappeared!',
  '“Oh dear,” squeaks Mum. “Will I be tiny forever? Will I have to sleep in a matchbox and wear a thimble for a hat?” {name} kneels down by the couch, shines a torch into the dusty dark… and a little silver star twinkles back!',
  '{name} pulls out the magic spoon, along with a crayon, a sock and a puzzle piece nobody has seen since spring, all put down “just for a second” by a certain somebody. Tink! “Unshrinky-unshrink!” Mum grows and grows and GROWS, right back to exactly Mum size.',
  '“Thank you, {name},” says Mum, and gives the biggest, squeeziest, rockiest hug in the whole wide world. “Being tiny was fun, I must say. But being big enough to hug you properly is much, much better.”',
  'Just then Dad wanders into the kitchen, crunching an apple. “What are you two up to? Why is there a sock on the table?” Mum picks up the spoon, winks at {name}, and smiles. Tink! “Shrinky-shrink!” “Squeak!” says Dad.',
];

export default {
  id: 'shrinking-spoon-game',
  title: 'The Shrinking Spoon Game',
  mood: 'daytime',
  genre: 'funny',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'tiny-world'],
  blurb:
    'Tink! With one tap of a star-handled spoon, {name} shrinks Mum to the size of a peanut. Tiny Mum has a grand adventure on the kitchen table, until the magic spoon goes missing.',
  lesson: 'Games are more fun when we look after each other, and a hug is the best way back.',
  artStyle:
    'Playful, detailed picture-book art in soft colored pencil and watercolor, with big changes of scale: an ordinary sunny open-plan kitchen with a green couch, seen at child height, then from tiny-Mum height where sugar cubes are snowy boulders, the sugar bowl is a white hill, a raisin is a wrinkly brown rock and the salt shaker is a lighthouse with a little light. Mum has a dark bob, rolled-up sleeves, striped socks and a tea towel over her shoulder; when tiny she is drawn exactly the same, just peanut-sized, with a speech bubble in teeny letters. The magic spoon is a small silver teaspoon with a five-pointed star on the handle that twinkles. A flowery tablecloth, a blue teacup, a dark dusty space under a green couch lit by a torch beam. Mint green, butter yellow and warm wood tones. Gentle, funny, full of little things to spot.',
  scenes: [
    'The child pulling a star-handled silver spoon from the back of a cutlery drawer.',
    'The child tapping Mum on the nose with the spoon; a little twinkle.',
    'Peanut-sized Mum on the kitchen floor, looking up at a giant chair leg.',
    'Tiny Mum climbing the flowery tablecloth like a rope.',
    'The tabletop as a landscape: sugar bowl hill, raisin boulder, salt shaker lighthouse.',
    'Tiny Mum peeking over the rim of a blue teacup like a sailor.',
    'The child spinning around, no spoon anywhere; tiny Mum waving from the table.',
    'The child searching the sink, the bread bin and the dog’s bowl.',
    'The child lying on the floor with a torch; a little star twinkling under the couch.',
    'Mum growing back to full size in a swirl of twinkles; a crayon, sock and puzzle piece on the floor.',
    'Mum and the child in a huge hug.',
    'Dad with an apple, Mum tapping him with the spoon, Dad squeaking.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'Where should {name} take tiny Mum next: up the snowy sugar hill, or for a sail in a teacup?',
      options: [
        {
          icon: '🏔️',
          label: 'The sugar hill',
          line: '{name} helps tiny Mum to the top of the snowy sugar hill.',
        },
        {
          icon: '☕',
          label: 'A teacup sail',
          line: '{name} pops tiny Mum into a blue teacup boat.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Where should {name} look next: under the couch, or behind the big curtains?',
      options: [
        {
          icon: '🛋️',
          label: 'Under the couch',
          line: '{name} lies flat on the floor by the couch.',
        },
        {
          icon: '🪟',
          label: 'Behind the curtains',
          line: 'Behind the curtains: just a hair clip. So {name} tries the couch.',
        },
      ],
    },
  ],
} satisfies StarterStory;
