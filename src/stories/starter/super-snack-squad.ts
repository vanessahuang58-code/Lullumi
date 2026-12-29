import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Picnic! Yum, yum.',
  'Ants! March, march.',
  'Uh-oh! Lunch is going!',
  'Snack up!',
  'Beep! Beep! Ants!',
  'Boing! Zoom! Follow!',
  'A tiny hill.',
  '{name} says, “Hungry!”',
  'An ant picnic!',
  'Munch, munch, munch.',
  'Ants bring it back!',
  'Crunch time! Yum!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}’s class is having a picnic in the park. They have sandwiches, grapes and watermelon. Yum, yum!',
  'But look! Here come the ants! There are hundreds of them! March, march, march!',
  'The ants pick up the sandwiches. They pick up the grapes. They even pick up the watermelon! “Our lunch!” everyone shouts.',
  '{name}, Lumi and Dream the bunny are the Super Snack Squad! They put on their capes. Lumi’s cape is made of crackers. Crunch! “Snack up!”',
  'They have snack tools to help them. Dream has a box of raisins that beeps. It can find food! Beep! Beep! “The ants went that way!”',
  'Lumi has boots made of jelly. Boing, boing! {name} looks through two breadsticks to see far away. “I see them!”',
  'The ants go into a tiny hill under a log. That’s their home. They push the sandwiches in the door.',
  '“Do we chase them away?” asks Lumi. {name} looks at the ants. They’re so thin! They eat every crumb that falls from Lumi’s cape. “They’re not mean. They’re just hungry!”',
  'So the squad makes a tiny picnic just for the ants. They put out a napkin, some honey and lots of crumbs.',
  'The ants stop. They sniff. They put down the big lunch and eat their own little picnic. Munch, munch!',
  'Now the ants are full and happy. So they carry the sandwiches back! And they bring a wild strawberry to say thank you.',
  '“Crunch time!” shouts {name}. The kids eat on the big blanket. The ants eat on the little napkin. Everyone has lunch!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s the class picnic at Clover Hill Park! Ms. Ottoline spreads out a checkered blanket with sandwiches, grapes and a big slice of watermelon.',
  'Then a tickly line comes through the grass. March, march, march! It’s ants. Hundreds and hundreds of ants!',
  'The ants carry off the cheese sandwiches. They carry off the grapes. Twenty ants carry off the watermelon! “Our lunch!” cries everyone.',
  '{name}, Lumi and Dream leap up and hit their lunchbox buttons. Click! Capes pop out. Lumi’s is made of crackers. Nibble. “Super Snack Squad, snack up!”',
  'Gadget check! Dream switches on the Raisin Radar. Beep… beep… BEEP! “The ants went that way, toward the old log!”',
  'Lumi bounces ahead on wobbly Jelly Boots. Boing, boing! {name} zooms in with the Breadstick Binoculars. “I see them!”',
  'The ants are carrying everything into a tiny hill under the log. The sandwiches only just fit through the door.',
  '“Should we chase them away?” asks Lumi. {name} notices ants behind Lumi, gobbling every cracker crumb Lumi has dropped. Thin, tired ants. “No. Heroes don’t fight. They’re just hungry!”',
  'So the squad makes an ant picnic: a napkin for a blanket, a bottle cap of honey, and tiny crumbs in a long, neat line.',
  'The ants stop. They sniff. They put down the lunch and munch their own picnic instead. Munch, munch, munch!',
  'Then the ants march the sandwiches, grapes and watermelon all the way back to the blanket, plus a gift: a tiny wild strawberry!',
  '“Crunch time!” shouts {name}. Everyone eats together, the class on the big blanket and the ants on the little napkin. Lunch saved!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s the class picnic at Clover Hill Park! Ms. Ottoline spreads out a red checkered blanket with cheese sandwiches cut into triangles, because squares are only for Tuesdays, purple grapes, crunchy carrots and one enormous slice of watermelon.',
  'Then a tickly little line comes winding through the grass. March, march, march! It’s ants. Hundreds and hundreds and hundreds of ants, all in a row!',
  'The ants carry off the cheese sandwiches. They carry off the grapes, one each. Twenty ants work together to carry off the watermelon! “Our lunch!” cries the whole class.',
  '{name}, Lumi and Dream leap up and press the secret buttons on their lunchboxes. Click! Capes pop out. Lumi’s is made of crackers, and Lumi nibbles a corner. “Super Snack Squad, snack up!”',
  'Gadget check! Dream switches on the Raisin Radar, a lunchbox with a raisin for a dial. Beep… beep… BEEP! “The ants went that way, toward the old log!”',
  'Lumi bounces ahead on wobbly, wiggly Jelly Boots. Boing, boing, boing! {name} zooms in with the Breadstick Binoculars. “I see them! They’re heading home!”',
  'The ants are carrying everything into a tiny hill under the mossy log. The sandwiches only just squeeze through the door, and the watermelon gets a bit stuck.',
  '“Should we chase them away?” asks Lumi. {name} notices ants behind Lumi, gobbling every cracker crumb Lumi has dropped. Thin, tired ants with empty tummies. “No. Snack heroes never fight. These ants aren’t mean. They’re just hungry!”',
  'So the squad gets to work on an ant picnic: a paper napkin for a blanket, a bottle cap full of honey, and cookie crumbs set out in a long, neat line.',
  'The ants stop. They wave their feelers. They sniff. Then they put down the class lunch and munch their very own picnic instead. Munch, munch, munch!',
  'With full tummies, the ants march the sandwiches, grapes and watermelon all the way back to the blanket. And on top, they’ve left a gift: one tiny wild strawberry!',
  '“Crunch time!” shouts {name}. Everyone eats together, the class on the big blanket and the ants on their little napkin. Super Snack Squad saves lunch, and nobody gets squished! And Lumi’s cracker cape? It’s now a very small cracker collar.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s the class picnic at Clover Hill Park! Ms. Ottoline spreads out a red checkered blanket with cheese sandwiches cut into triangles, because squares are only for Tuesdays, purple grapes, crunchy carrots and one enormous slice of watermelon, all dripping and pink.',
  'Then a tickly little line comes winding through the grass. March, march, march! It’s ants. Hundreds and hundreds and hundreds of ants, all in a row, all heading straight for the blanket!',
  'The ants carry off the cheese sandwiches. They carry off the grapes, one ant per grape. Twenty ants work together to carry off the watermelon! “Our lunch!” cries the whole class at once.',
  '{name}, Lumi and Dream leap up and press the secret buttons on their lunchboxes. Click! Capes pop out. Lumi’s is made of crackers, and Lumi can’t help nibbling a corner. “Super Snack Squad, snack up!”',
  'Gadget check! Dream switches on the Raisin Radar, a lunchbox with a raisin for a dial and a straw for an antenna. Beep… beep… BEEP! “The ants went that way, toward the old log!”',
  'Lumi bounces ahead on wobbly, wiggly, strawberry-flavored Jelly Boots. Boing, boing, boing! {name} zooms in with the Breadstick Binoculars. “I see them! They’re carrying it all home!”',
  'The ants are carrying everything into a tiny hill under the mossy log. The sandwiches only just squeeze through the door, and the watermelon gets stuck halfway, like a pink roof.',
  '“Should we chase them away?” asks Lumi. {name} notices ants behind Lumi, gobbling every cracker crumb Lumi has dropped. Thin, tired ants with empty little tummies. “No. Snack heroes never fight. These ants aren’t mean. They’re just very, very hungry!”',
  'So the squad gets to work on an ant picnic: a paper napkin for a blanket, a bottle cap full of honey, and cookie crumbs set out in a long, neat line, just the right size for ants.',
  'The ants stop. They wave their feelers. They sniff, sniff, sniff. Then, one by one, they put down the class lunch and munch their very own picnic instead. Munch, munch, munch!',
  'With full tummies, the ants march the sandwiches, grapes and watermelon all the way back to the blanket. And sitting right on top, they’ve left a thank-you gift: one tiny, perfect wild strawberry!',
  '“Crunch time!” shouts {name}. Everyone eats together, the class on the big blanket and the ants on their little napkin. The Super Snack Squad saves lunch, and nobody, not even the smallest ant, gets squished! And Lumi’s cracker cape? It’s now a very small cracker collar.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s the class picnic at Clover Hill Park! Ms. Ottoline spreads out a red checkered blanket with cheese sandwiches cut into triangles, because squares are only for Tuesdays, purple grapes, crunchy carrots and one enormous slice of watermelon, all dripping and pink and perfect.',
  'Then a tickly little line comes winding through the grass, past the dandelions and over a pebble. March, march, march! It’s ants. Hundreds and hundreds and hundreds of ants, all in a row, all heading straight for the blanket!',
  'The ants carry off the cheese sandwiches. They carry off the grapes, one ant per grape. Twenty ants work together to lift the watermelon over their heads and carry it off! “Our lunch!” cries the whole class at once.',
  '{name}, Lumi and Dream leap up and press the secret buttons on their lunchboxes. Click! Capes pop out. Lumi’s is made of crackers, and Lumi, who is always a little bit hungry, nibbles a corner. “Super Snack Squad, snack up! No snack too small, no lunch too lost!”',
  'Gadget check! Dream switches on the Raisin Radar, a lunchbox with a raisin for a dial and a bendy straw for an antenna. Beep… beep… BEEP! “The ants went that way, straight toward the old log by the pond!”',
  'Lumi bounces ahead on wobbly, wiggly, strawberry-flavored Jelly Boots. Boing, boing, boing! {name} zooms in with the Breadstick Binoculars, which smell a bit of garlic. “I see them! They’re carrying it all home!”',
  'The ants are carrying everything into a tiny hill under the mossy log. The sandwiches only just squeeze through the little door, and the watermelon gets stuck halfway, sticking out like a bright pink roof.',
  '“Should we chase them away?” asks Lumi, boots wobbling. {name} kneels down and notices ants behind Lumi, gobbling every cracker crumb Lumi has dropped. Thin, tired ants with empty little tummies. “No. Snack heroes never fight. These ants aren’t mean. They’re just very, very hungry!”',
  'So the squad gets to work on an ant picnic: a paper napkin for a blanket, a bottle cap full of honey, and cookie crumbs set out in a long, neat line, every crumb exactly the right size for a hungry ant.',
  'The ants stop. They wave their feelers in the air. They sniff, sniff, sniff. Then, one by one, they put down the class lunch, line up along the napkin, and munch their very own picnic instead. Munch, munch, munch!',
  'With full tummies, the ants march the sandwiches, grapes and watermelon all the way back across the grass to the blanket. And sitting right on top, they’ve left a thank-you gift: one tiny, perfect wild strawberry from their hill!',
  '“Crunch time!” shouts {name}. Everyone eats together, the class on the big blanket and the ants on their little napkin, sharing honey and crumbs. The Super Snack Squad saves lunch, and nobody, not even the very smallest ant, gets squished! And Lumi’s cracker cape? It’s now a very small cracker collar.',
];

export default {
  id: 'super-snack-squad',
  title: 'The Super Snack Squad Saves the Picnic',
  mood: 'daytime',
  genre: 'heroes',
  voice: 'rescue-mission',
  touches: ['rescue-team', 'silly-food'],
  blurb:
    'Hundreds of ants are marching off with the class picnic! {name}, Lumi and Dream suit up with snack gadgets, and save lunch without squishing a single ant.',
  lesson: 'Sometimes the best way to stop a problem is to share.',
  artStyle:
    'Zippy, sunny cut-paper collage with crayon textures and food-photo bits glued in, like a superhero comic made at a craft table: a green park on a hill with clover, a red checkered picnic blanket, a mossy log with a tiny anthill and a door. Long dotted lines of small black ants carrying sandwiches, grapes and a big pink watermelon slice. The squad wears lunchbox backpacks and capes made of paper napkins (Lumi’s is a cracker cape, nibbled at the corners, leaving a trail of crumbs): {name} with breadstick binoculars, Lumi (a small orange fox with a white-tipped tail) on wobbly red jelly boots, Dream (a soft gray bunny) with a lunchbox radar that has a raisin dial and a bendy straw antenna. Ms. Ottoline is a tall teacher with a sun hat. Bright, bouncy, comic-style “BOING!” and “BEEP!” lettering.',
  scenes: [
    'The class picnic on a checkered blanket at Clover Hill Park.',
    'A long line of ants marching through the grass toward the food.',
    'Ants carrying off sandwiches, grapes and a giant watermelon slice.',
    '{name}, Lumi and Dream with capes popping out of their lunchboxes.',
    'Dream’s Raisin Radar beeping and pointing toward an old log.',
    'Lumi boinging on jelly boots; {name} peeking through breadstick binoculars.',
    'A tiny anthill under a log, with the watermelon stuck in the door.',
    '{name} kneeling close to see tired, hungry ants.',
    'A tiny ant picnic: a napkin, a bottle cap of honey, a line of crumbs.',
    'Ants lined up munching crumbs on the napkin.',
    'Ants marching the lunch back, with a tiny wild strawberry on top.',
    'Everyone eating together, the class on the big blanket, the ants on the small one.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'Which snack gadget should {name} grab first: the Cracker Compass, or the Pretzel Phone?',
      options: [
        {
          icon: '🧭',
          label: 'Cracker Compass',
          line: '{name} grabs the Cracker Compass. It points to the ants!',
        },
        {
          icon: '🥨',
          label: 'Pretzel Phone',
          line: '{name} grabs the Pretzel Phone. “Squad, follow the ants!”',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What extra treat should {name} add to the ant picnic: tiny apple bits, or a sliced grape?',
      options: [
        {
          icon: '🍎',
          label: 'Tiny apple bits',
          line: '{name} adds tiny apple bits, the juiciest ones.',
        },
        {
          icon: '🍇',
          label: 'A sliced grape',
          line: '{name} adds a grape, sliced as thin as paper.',
        },
      ],
    },
  ],
} satisfies StarterStory;
