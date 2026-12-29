import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Big giant. Grumpy!',
  'Tiny flea. Top hat!',
  'NIP! Itch-a-ma-zitch!',
  'NIP! Specs fly!',
  'NIP! Pudding! Sploo!',
  'Knock, knock! {name}!',
  'Clink! Caught!',
  '“Small is still ouch.”',
  '“Oops. Sorry.”',
  '“Jump!” says {name}.',
  'BOING! Specs!',
  '“Thank you.” Hmph.',
  'No zitch! Just BOING!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Up on a hill, in a house like a boot, lives a giant named Glumm, in a big green suit.',
  'A flea lives in his beard. He wears a tall hat. “I’m Zippity Fleck, and I’m tiny! How’s that?”',
  'NIP! He bites Glumm. “ITCH-A-MA-ZITCH!” yells he. He jumps up so fast that he spills all his tea!',
  'NIP! He does it again! Glumm hops all about. His glasses fall into his beard. Now he can’t see out!',
  'NIP! Glumm bumps into things. Something falls on his head. It’s his pudding! “My beautiful pudding!” he said.',
  'Knock, knock! It’s {name}, who’s come for some tea, and who sees a small hat in Glumm’s beard. It’s a flea!',
  'Clink! Now the flea’s in a thimble. “Let me go!” says he. “I just bit you a smidge! That’s so small! Look at me!”',
  '“A small bite still hurts,” says Glumm. “Now, look and see. You made me spill all of my pudding and tea!”',
  'So Zippity looks. What a mess, on the floor! “Oh dear. I’m so sorry. I won’t anymore.”',
  '“Glumm’s glasses are lost,” says {name}. “They’re in there! You jump so high, Zippity! Look in his hair!”',
  'BOING! He jumps in the beard, and he looks all around. Here’s a button! A biscuit! The glasses are found!',
  'Glumm puts on his glasses. Now he can see! “Thank you,” he says. “No more nips,” says the flea.',
  'Now Zippity jumps on a sock, not on Glumm. BOING! And they make a new pudding. Yum, yum!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Snorkelbump Hill, in a house like a boot, lives Glumm the big giant, in a tweedy green suit.',
  'In his beard lives a flea, Zippity Fleck, in a top hat. “It’s only a smidge!” he says. Fancy that!',
  'NIP! Up jumps Glumm. “ITCH-A-MA-ZITCH!” Splish goes his tea. “Only a smidge,” chuckles Zippity. “Just a wee nip from me!”',
  'NIP! Glumm hops and wobbles about. Ping! His specs fly off into his beard. Now he can’t see out!',
  'NIP! Glumm bumps the cupboard. Down comes the wibble-pudding, SPLOO, and lands on his head like a wobbly hat, too!',
  'Knock, knock! It’s {name}, come for tea, who spots in Glumm’s beard a top hat, as small as can be!',
  'Clink! Glumm pops a thimble over the flea. “Let me go!” cries Zippity. “My nips are so wee!”',
  '“Small is still ouch,” says Glumm. “One nip, my tea. Two, my specs. Three, my pudding! A small wrong is still wrong, you see.”',
  'Zippity peeks at the tea and the pudding and mess. “Oh, flibbering fiddlesticks. I’m sorry. A smidge was too much, I guess.”',
  '{name} has an idea, bouncy and bright: “Fleas jump so high! Zippity, can you find the specs in that beard, left and right?”',
  'BOING! Up through the tangles, the knots and the curls, past a biscuit, a button, three peas and some pearls… THE SPECS!',
  'Glumm puts on his specs and sees the small flea. “Hmph. Thank you.” “No more nips,” says Zippity. “Not one, not from me.”',
  'Now Zippity lives in the thimble, with a sock trampoline. They bake a new pudding with {name}. No ZITCH! Just BOING! What a scene.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Snorkelbump Hill, in a house like a boot, lives Wumbleton Glumm in a tweedy green suit. He’s a grumpy old giant with a beard like a hedge.',
  'Deep in that beard, smaller than any speck, lives a flea in a top hat called Zippity Fleck. Whatever goes wrong, he says, “Fiddle! It’s only a smidge, just a diddle!”',
  'As Glumm pours his tea, Zippity nips him. NIP! Up jumps Glumm. “ITCH-A-MA-ZITCH!” Splish! Tea on the floor. “Only a smidge,” says Zippity, and nips him some more.',
  'NIP! Glumm hops and he wiggles and wobbles about. Ping! His specs fly off and land in his beard, in a tangle. Now Glumm can’t see a thing.',
  'NIP! Glumm bumbles about, blinking and blind, and bumps the wobble-cupboard, bottom behind. Down comes the wibble-pudding, SPLOO, right on his head!',
  'Knock, knock! It’s {name}, come round for tea. What a sight to see! A pudding-hat giant, sticky and cross, and in his beard, a top hat as small as a pea.',
  'Glumm scoops up a thimble. CLINK! Zippity’s caught! “Oh, please let me go!” cries the flea. “My nips are so teensy, so wee! Just a zibble of a bite!”',
  '“Small is still ouch,” rumbles Glumm. “One nip spilled my tea. Two nips, and off my spectacles shook. Three, and the pudding fell. A small wrong is still wrong.”',
  'Zippity peeks at the tea and the pudding and the mess, and the giant who can’t see a thing. “Oh, flibbering fiddlesticks,” whispers the flea. “I’m sorry.”',
  'Then {name} has a thought, and it’s bouncy and bright: “Fleas can jump nearly a hundred times their own height! Zippity, could you hop through that beard and find the specs?”',
  'BOING! Up through the tangles, the knots and the curls, past a biscuit, a button, three peas and some pearls, Zippity bounces, and there… THE SPECS!',
  'Glumm pops on his specs and he blinks and he peers, and sees a small flea with a hat to its ears. “Hmph. Thank you.” “No more nips,” says Zippity. “Not one.”',
  'Now Zippity lives in a thimble, all neat, with a sock trampoline. They bake a new pudding with {name}, all three. No ITCH-A-MA-ZITCH! Just a BOING, and some tea.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Snorkelbump Hill, in a house like a boot, lives Wumbleton Glumm in a tweedy green suit. He’s a giant, he’s grumpy, he’s gruff as a gate, with a beard like a hedge.',
  'Deep in that beard, smaller than any speck, lives a flea in a top hat called Zippity Fleck. Whatever goes wrong, he shrugs, “Fiddle! It’s only a smidge, just a diddle!”',
  'As Glumm pours his tea, Zippity nips him. NIP! Up jumps Glumm, up, up! “ITCH-A-MA-ZITCH!” Splish! Tea on the floor. “Only a smidge,” says Zippity. Then nips more.',
  'NIP! Glumm hops and he wiggles and wobbles about, and his specs give a ping and go flying straight out. They land in his beard. Now Glumm can’t see a thing.',
  'NIP! Glumm goes bumbling, blinking and blind, into the wobble-cupboard, bottom behind. Down comes the wibble-pudding, SPLOO! It lands on his head like a wobbly hat, too.',
  'Knock, knock! It’s {name}, come round for tea. What a sight to see! A pudding-hat giant, sticky and cross, and in his beard, one top hat, as small as a pea.',
  'Glumm scoops up a thimble. CLINK! Zippity’s caught! “Oh, please let me go!” cries the flea. “My nips are so teensy, so wee, so slight! Just a zibble, a crumb of a bite!”',
  '“Small is still ouch,” rumbles Glumm. “Have a look. One nip spilled my tea. Two, and my spectacles shook. Three, and the pudding came down on my head. A small wrong is still wrong.”',
  'Zippity peeks at the tea and the pudding and mess, and the giant who can’t see a thing, more or less. “Oh, flibbering fiddlesticks,” whispers the flea. “A smidge wasn’t small. I’m sorry.”',
  'Then {name} has a thought, and it’s bouncy and bright: “Fleas jump nearly a hundred times their own height! Zippity, hop through that beard, high and low, and look for the specs. Ready? Go!”',
  'BOING! Into the beard, through the tangles and frizz, past a biscuit, a button, a pea and a whizz, up through the curls and round the knots, Zippity hunts, and the spectacles… SPOTS!',
  'Glumm pops on his specs, and he blinks, and he peers, and sees a small flea with a hat to its ears. “Hmph,” says the giant. “Thank you.” “No more nips,” says Zippity. “Not one.”',
  'Now Zippity lives in the thimble, all neat, with a trampoline sock and a teaspoon seat. They bake a new pudding with {name}, all three. No ITCH-A-MA-ZITCH! Just a BOING, and some tea.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Snorkelbump Hill, in a house like a boot, lives Wumbleton Glumm in a tweedy green suit. He’s a giant, he’s grumpy, he’s gruff as a gate, with a beard like a hedge and his specs on quite straight.',
  'And deep in that beard, smaller than any speck, lives a flea in a top hat called Zippity Fleck. Whatever goes wrong, Zippity shrugs and says, “Fiddle! It’s only a smidge, just a skerrick, a diddle!”',
  'One morning, while Glumm pours his tea in a cup, Zippity nips him. NIP! Up jumps Glumm, up, up, up! “ITCH-A-MA-ZITCH!” Splish! The tea’s on the floor. “Only a smidge,” Zippity says. Then nips more.',
  'NIP! Glumm hops and he wiggles and wobbles about, and his specs give a ping and go flying straight out. Where did they land? In the beard! In the tangle! Now Glumm can’t see a thing, from any angle.',
  'NIP! Glumm goes bumbling, blinking and blind, into the wobble-cupboard, bottom behind. Down come the bloopers, the wibble-pudding too, which lands on his head with a soft, squishy SPLOO.',
  'Knock, knock! It’s {name}, come round for some tea. What a sight for {name}! What a thing to see! A pudding-hat giant, all sticky and cross, and up in his beard, one small top hat in the floss!',
  'Glumm scoops up a thimble. CLINK! Zippity’s caught! “Oh, please let me go!” cries the flea. “I’m so short! My nips are so teensy, so wee and so slight! Just a zibble, a smidgeon, a crumb of a bite!”',
  '“Small is still ouch,” rumbles Glumm. “Have a look. One nip spilled my tea. Two, and off my specs shook. Three, and the pudding came down on my head. A small wrong is still wrong,” the giant said.',
  'Zippity peeks at the tea and the pudding and mess, and the giant who can’t see a thing, more or less. “Oh, flibbering fiddlesticks,” whispers the flea. “A smidge wasn’t small. I’m sorry. That was me.”',
  'Then {name} has a thought, and it’s bouncy and bright: “Fleas can jump nearly a hundred times their own height! Zippity, you could hop through that beard, high and low, and look for the specs. Will you? Ready? Go!”',
  'BOING! Into the beard, through the tangles and frizz, past a biscuit, a button, a pea and a whizz-fizz, up through the curls and around all the knots, Zippity hunts, and the spectacles… SPOTS!',
  'Glumm pops on his specs, and he blinks, and he peers, and he sees a small flea with a hat to its ears. “Hmph,” says the giant. “Well. Thank you, I s’pose.” “No more nips,” says Zippity. “Not one. Not on toes.”',
  'Now Zippity lives in the thimble, all neat, with a trampoline sock and a teaspoon-sized seat. They bake a new pudding with {name}, all three. No ITCH-A-MA-ZITCH! Just a BOING, and some tea.',
];

export default {
  id: 'zippity-fleck-says-it-is-only-a-smidge',
  title: 'Zippity Fleck Says It’s Only a Smidge',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'nonsense-bounce',
  touches: ['grumpy-heart', 'small-outsmarts-big'],
  source: { tale: 'The Flea and the Man', origin: "Aesop's Fables (Townsend no. 294)" },
  blurb:
    'Zippity Fleck, a flea in a top hat, nips a grumpy giant “just a smidge”. One nip spills the tea, two lose the specs, three bring down the pudding. ITCH-A-MA-ZITCH! A galloping rhyme where {name} finds the bounce in a very small flea.',
  lesson: 'A small wrong is still a wrong, so own up to it instead of saying it’s only a smidge.',
  artStyle:
    'Loud, bouncy picture-book art in thick wax crayon and bright flat gouache, with wobbly hand-drawn lines, big sound words lettered into the pictures, and a playful sense of scale where the giant fills the page and the flea is a tiny dot you have to hunt for. Palette of tomato red, mustard yellow, grass green and sky blue on off-white. Snorkelbump Hill is a round green hill with a house shaped like a giant lace-up boot, smoke curling from the ankle. Wumbleton Glumm is a huge, soft, round-nosed giant in a tweedy green suit with patched elbows, bushy eyebrows, a wild brown beard like a hedge full of curls and small lost things, and little round wire spectacles. Zippity Fleck is a speck-sized flea with springy back legs, a tall black top hat and a tiny red cape, always drawn with a small arrow or a circle so children can find him. The wibble-pudding is pink, wobbly and dome-shaped. The thimble is silver; Zippity’s trampoline is a stretched striped sock.',
  scenes: [
    'Snorkelbump Hill with the boot-shaped house; Glumm frowning at the door in his tweedy suit and round specs.',
    'A zoomed-in circle inside the hedge-like beard: Zippity in his top hat and cape, shrugging, beside a lost biscuit.',
    'Glumm leaping off his chair with tea flying from his cup; ITCH-A-MA-ZITCH in big crayon letters; Zippity grinning.',
    'Glumm wobbling on one leg; his specs pinging off in an arc and vanishing into his beard.',
    'Glumm bumping a tall wobbly cupboard; a pink wibble-pudding landing on his head like a hat, SPLOO.',
    'The child at the boot-house door, staring at the sticky pudding-hat giant; a tiny top hat poking out of the beard.',
    'Glumm’s huge fingers lowering a silver thimble over Zippity; Zippity pleading with a tiny pinch gesture.',
    'Glumm pointing at the puddle of tea, the empty spec spot on his nose and the pudding on his head, counting one, two, three.',
    'Zippity peeking out from under the thimble at the mess, hat in hands, looking sorry.',
    'The child with one finger up, having a bright idea; a little chart showing a flea jumping very high.',
    'A jungle view inside the beard: Zippity boinging past a biscuit, a button and peas, spotting the specs in a curl.',
    'Glumm with his specs back on, peering closely at Zippity on his fingertip; both looking a bit shy.',
    'The thimble home on the windowsill with a striped-sock trampoline; the child, Glumm and Zippity with a new pudding and tea.',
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
      ask: 'How should {name} help Glumm catch the tiny flea: with a thimble or with a teaspoon?',
      options: [
        {
          icon: '🧵',
          label: 'A thimble',
          line: '“Try a thimble!” calls {name}, and passes one up.',
        },
        {
          icon: '🥄',
          label: 'A teaspoon',
          line: '“Try a teaspoon!” calls {name}. It’s too wobbly, so the thimble it is.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} say to sorry Zippity: “Thank you for saying sorry” or “Let’s fix it”?',
      options: [
        {
          icon: '💛',
          label: 'Thanks for saying sorry',
          line: '“Thank you for saying sorry,” says {name}.',
        },
        {
          icon: '🔧',
          label: 'Let’s fix it',
          line: '“Let’s fix it,” says {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
