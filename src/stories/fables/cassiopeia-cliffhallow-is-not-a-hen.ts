import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Big hen!” “EAGLE!”',
  'Buttons. “Alas!”',
  '“Scare crows!” Swoon.',
  'Flap… splash!',
  'Crunch, crunch. Crows!',
  'Wiggle, wiggle, {name}!',
  'Pop, pop, pop!',
  'FLY! “Thank you!”',
  'A snowball gift!',
  '“The farmer?” “Alas!”',
  '“His hat!”',
  'A goat in a hat!',
  'Plop! “My hat.”',
  '“Thank you.” Smile.',
  'Shoo, crows!',
  '“You were right.”',
  'Flap… up! A bit!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is at a farm. There’s a very big bird with the hens. “What a big hen!” says Wenlock the hen. “I’m not a hen! I’m an EAGLE!”',
  'Her name is Cassiopeia. A storm blew her down from the mountain. The farmer put a pyjama top on her, and now she can’t fly! “Alas!” she says. That means “Oh, poor me!”',
  'The farmer thinks she’s a hen too. “Scare those crows away, Big Hen!” he says. Cassiopeia falls down on the hay. “Alas!”',
  '“Hens can fly too, you know,” says Wenlock. “A little bit. Watch me!” Flap, flap… SPLASH! She falls in the water.',
  'The crows eat all the cabbages. Now the farmer is very grumpy. He lost his hat too!',
  '{name} sees a feather sticking out between the pyjama buttons. It’s wiggling! “I think your wing is all better!”',
  '{name} and Wenlock undo the buttons. Pop, pop, pop! Off comes the pyjama top!',
  'Cassiopeia opens her big wings. And she flies! Up, up, up! “Thank you, {name}!”',
  'The next day, she comes back with a present for {name}. It’s a snowball from the top of the mountain!',
  '“Now give the farmer a present,” says Wenlock. “Then he’ll be your friend, and he won’t button you up again.” “The FARMER? Alas!”',
  '“What would he like?” asks Cassiopeia. {name} knows! “He lost his hat in the storm. Let’s find it!”',
  'There’s a goat on the mountain, and the goat has the hat! Cassiopeia tells the goat a poem. The goat loves it and gives her the hat.',
  'She flies over the farm and drops the hat. Plop! It lands right on the farmer’s head.',
  'The farmer smiles a little. “Thank you,” he says. “I’m sorry about the buttons.”',
  'Now Cassiopeia keeps the crows away from the cabbages. She does it because she wants to!',
  '“Say thank you to people who help you,” says Wenlock. “And be nice to grumpy people. Then they might be nice too!”',
  'Wenlock tries to fly again. Flap, flap, flap! She lands on top of the fence! “See? Hens CAN fly. A little bit!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Crabtree Farm, {name} meets the hens. “You’re a very big hen,” says Wenlock. “I am NOT a hen. I am an EAGLE.”',
  '“Cassiopeia Cliffhallow, of Crag Peak! Alas! The storm blew me down and hurt my wing. Then the farmer buttoned me into THIS.” A stripy pyjama top.',
  'Farmer Crabtree stomps past with no hat. “Scare those crows off my cabbages, Big Hen!” Cassiopeia swoons onto a hay bale. “Alas!”',
  '“Cheer up,” says Wenlock. “Hens can fly too, you know. A bit.” Flap, flap, flap… SPLASH! Right into the water trough.',
  'All week, Cassiopeia sighs and swoons. The crows munch the cabbages. “No hat AND no cabbages!” grumbles the farmer.',
  'Then {name} spots something. A feather is wiggling out of the pyjama sleeve. “Cassiopeia! I think your wing is better!”',
  '{name} and Wenlock undo the buttons, one by one. Pop, pop, pop, pop, pop, pop, POP! Seven buttons.',
  'Cassiopeia spreads her wings so wide that Wenlock falls over. Up, up she flies. “I’m FREE! Thank you, {name}!”',
  'Next morning, Cassiopeia swoops back with a gift for {name}: a snowball from the very top of Crag Peak, still cold.',
  '“Lovely,” says Wenlock. “Now take a gift to the farmer, too, or he’ll button you up again.” “The FARMER? Alas!”',
  '“But what does a grump even want?” sighs Cassiopeia. {name} knows. “His hat! It blew away in the storm.”',
  'Up on the mountain, a goat is wearing the hat. Cassiopeia swaps it for a very dramatic poem. The goat weeps happily.',
  'Plop! The hat lands right on the farmer’s head. He stares up. “My hat,” he says. “My hat!”',
  'The farmer’s mouth wobbles into a small smile. “Hmph. Thank you,” he says. “And… sorry about the buttons.”',
  'Now Cassiopeia guards the cabbages from the gatepost, because she wants to. Shoo, crows! The farmer even says good morning.',
  '“See?” says Wenlock. “Thank the ones who help you, and make friends with the grumpy ones.” “Alas,” sighs Cassiopeia. “You’re right.”',
  'Wenlock flaps and flaps… and lands on top of the fence! “Hens CAN fly. A bit!” “Bravo!” cries Cassiopeia. {name} cheers.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Crabtree Farm, {name} meets the hens. One of them is enormous. “You’re a very big hen,” says Wenlock, a small speckled hen. “I am NOT a hen. I am an EAGLE.”',
  '“Cassiopeia Cliffhallow, of Crag Peak! Alas! The storm blew me down with a sore wing, and the farmer buttoned me into THIS.” A stripy pyjama top. Seven buttons.',
  'Farmer Crabtree stomps past, with no hat, squinting in the sun. “Scare those crows off my cabbages, Big Hen!” Cassiopeia swoons onto a hay bale. “Alas! Alas!”',
  '“Cheer up,” says Wenlock. “Hens can fly too, you know. A bit.” She flaps, flaps, flaps… SPLASH! Right into the water trough. “That was a bit,” she says, dripping.',
  'All week, Cassiopeia sighs and swoons, and the crows aren’t scared one bit. They munch the cabbages. “No hat AND no cabbages!” grumbles the farmer, crosser than ever.',
  'Then {name} spots something. A brown feather is wiggling out of the pyjama sleeve, all by itself. “Cassiopeia! Look! I think your wing is better!”',
  '{name} and Wenlock undo the buttons, one by one, while the farmer is in the barn. Pop, pop, pop, pop, pop, pop, POP! Seven buttons.',
  'Cassiopeia stretches her wings, so wide that Wenlock falls over backwards. Then up, up, up she flies, over the barn. “I’m FREE! Thank you, {name}! Thank you!”',
  'Next morning, Cassiopeia swoops back to the farm with a gift for {name}: a perfect round snowball from the very top of Crag Peak, still cold and crunchy.',
  '“Lovely,” says Wenlock. “Now take a gift to the farmer, too. Make friends, or he’ll only button you up again.” Cassiopeia clutches her chest. “The FARMER? Alas!”',
  '“But what does a grump even want?” sighs Cassiopeia. {name} knows the answer. “His hat! He lost it in the storm. That’s why he’s been so grumpy.”',
  'Up on the mountain, a goat is wearing the hat, with a daisy tucked in the band. Cassiopeia swaps it for a very dramatic poem. The goat weeps happily.',
  'Plop! The hat lands right on the farmer’s head. He stares up at the eagle. He stares at the hat. “My hat,” he says. “My actual hat!”',
  'The farmer’s mouth wobbles into a small, rusty smile. “Hmph. Thank you,” he says. He scuffs his boot. “And… sorry about the buttons. I just wanted my cabbages.”',
  'So now Cassiopeia guards the cabbages from the gatepost, because she wants to. Shoo, crows! The farmer even tips his hat to her every morning.',
  '“See?” says Wenlock. “Thank the ones who help you, and make friends with the grumpy ones, too.” “Alas,” sighs Cassiopeia, “you are completely right.”',
  'Then Wenlock flaps and flaps and flaps… and lands right on top of the fence! “Hens CAN fly. A bit!” “Bravo!” cries Cassiopeia. {name} cheers loudest of all.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Crabtree Farm, {name} meets the hens. One of them is enormous, with a hooked yellow beak. “You’re a very big hen,” says Wenlock, a small speckled hen. “I am NOT a hen. I am an EAGLE.”',
  '“Cassiopeia Cliffhallow, of Crag Peak! Alas! The storm blew me down with a sore wing, and the farmer buttoned me into THIS.” It is a stripy pyjama top, with seven buttons, done up tight.',
  'Farmer Crabtree stomps past, with no hat, squinting in the sun. “Scare those crows off my cabbages, Big Hen!” Cassiopeia swoons dramatically onto a hay bale. “Alas! Alas!”',
  '“Cheer up,” says Wenlock. “Hens can fly too, you know. A bit.” She flaps, flaps, flaps… SPLASH! Right into the water trough. “That,” she says, dripping, “was a bit.”',
  'All week, Cassiopeia sighs and swoons, and the crows aren’t scared one tiny bit. They munch the cabbages to stumps. “No hat AND no cabbages!” grumbles the farmer, crosser than ever.',
  'Then {name} spots something. A long brown feather is wiggling out of the pyjama sleeve, all by itself. “Cassiopeia! Look at that! I think your wing is better!”',
  '{name} and Wenlock undo the buttons, one by one, while the farmer is busy in the barn. Pop, pop, pop, pop, pop, pop, POP! Seven buttons, all over the yard.',
  'Cassiopeia stretches her wings, so wide that Wenlock falls over backwards into the straw. Then up, up, up she flies, high over the barn roof. “I’m FREE! Thank you, {name}! Thank you!”',
  'Next morning, Cassiopeia swoops back down to the farm with a gift for {name}: a perfect round snowball from the very top of Crag Peak, still cold and crunchy, in summer.',
  '“Lovely,” says Wenlock. “Now take a gift to the farmer, too. Make friends with him, or he’ll only button you up again.” Cassiopeia clutches her chest. “The FARMER? Alas!”',
  '“But what does a grump even want?” sighs Cassiopeia. {name} knows the answer straight away. “His hat! He lost it in the storm. That’s why he’s been so grumpy.”',
  'Up on the mountain, a goat is wearing the hat, with a daisy tucked in the band. Cassiopeia swaps it for a very long, very dramatic poem. The goat weeps happily.',
  'Plop! The hat lands right on the farmer’s head. He stares up at the eagle. He stares at the hat. He stares at the eagle again. “My hat,” he says. “My actual hat!”',
  'The farmer’s mouth wobbles into a small, rusty smile, as if it hasn’t done that for ages. “Hmph. Thank you,” he says. “And… sorry about the buttons. I just wanted my cabbages.”',
  'So now Cassiopeia guards the cabbages from the gatepost, because she wants to. Shoo, crows! The farmer even tips his hat to her every morning, and she bows back.',
  '“See?” says Wenlock. “Thank the ones who help you, and make friends with the grumpy ones, too. Then nobody gets buttoned.” “Alas,” sighs Cassiopeia, “you are completely right.”',
  'Then Wenlock flaps and flaps and flaps… and lands right on top of the fence! “Hens CAN fly. A bit!” “Bravo!” cries Cassiopeia, swooning with joy. {name} cheers loudest of all.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Crabtree Farm, {name} meets the hens. One of them is enormous, with a hooked yellow beak and very fierce eyebrows. “You’re a very big hen,” says Wenlock, a small speckled hen. “I am NOT a hen. I am an EAGLE.”',
  '“Cassiopeia Cliffhallow, of Crag Peak! Alas! The storm blew me down with a sore wing, and the farmer buttoned me into THIS.” It is a stripy pyjama top, with seven buttons, done up tight to the chin.',
  'Farmer Crabtree stomps past, with no hat, squinting crossly in the sun. “Scare those crows off my cabbages, Big Hen!” Cassiopeia swoons dramatically onto a hay bale, one wing on her brow. “Alas! Alas!”',
  '“Cheer up,” says Wenlock. “Hens can fly too, you know. A bit.” She flaps, flaps, flaps… SPLASH! Right into the water trough. “That,” she says, dripping with great dignity, “was a bit.”',
  'All week, Cassiopeia sighs and swoons, and the crows aren’t scared one tiny bit. They munch the cabbages down to stumps. “No hat AND no cabbages!” grumbles the farmer, getting crosser every single day.',
  'Then {name} spots something. A long brown feather is wiggling out of the pyjama sleeve, all by itself, like it wants to go somewhere. “Cassiopeia! Look at that! I think your wing is better!”',
  '{name} and Wenlock undo the buttons, one by one, while the farmer is busy in the barn. Pop, pop, pop, pop, pop, pop, POP! Seven buttons go rolling all over the yard.',
  'Cassiopeia stretches her wings, so wide that Wenlock falls over backwards into the straw. Then up, up, up she flies, high over the barn roof and the weathervane. “I’m FREE! Thank you, {name}! Thank you!”',
  'Next morning, Cassiopeia swoops back down to the farm with a gift for {name}: a perfect round snowball from the very top of Crag Peak, still cold and crunchy, in the middle of summer.',
  '“Lovely,” says Wenlock. “Now take a gift to the farmer, too. Make friends with him, or he’ll only button you up again next time.” Cassiopeia clutches her chest and staggers. “The FARMER? Alas!”',
  '“But what does a grump even want?” sighs Cassiopeia. {name} knows the answer straight away. “His hat! He lost it in the storm, the same storm as you. That’s why he’s been so grumpy.”',
  'Up on the mountain, a goat is wearing the hat, with a daisy tucked in the band. Cassiopeia swaps it for a very long, very dramatic poem about clouds. The goat weeps happily into her beard.',
  'Plop! The hat lands right on the farmer’s head. He stares up at the eagle. He stares at the hat. He stares at the eagle again, for quite a long time. “My hat,” he says. “My actual hat!”',
  'The farmer’s mouth wobbles into a small, rusty smile, as if it hasn’t done that for ages. “Hmph. Thank you,” he says, scuffing his boot. “And… sorry about the buttons. I only wanted my cabbages.”',
  'So now Cassiopeia guards the cabbages from the gatepost, because she wants to, not because she has to. Shoo, crows! The farmer tips his hat to her every morning, and she bows back.',
  '“See?” says Wenlock. “Thank the ones who help you, and make friends with the grumpy ones, too. Then nobody gets buttoned.” “Alas,” sighs Cassiopeia, which is how she says yes, “you are completely right.”',
  'Then Wenlock flaps and flaps and flaps… and lands right on top of the fence! “Hens CAN fly. A bit!” “Bravo!” cries Cassiopeia, and swoons with joy onto the hay bale. {name} cheers loudest of all.',
];

export default {
  id: 'cassiopeia-cliffhallow-is-not-a-hen',
  title: 'Cassiopeia Cliffhallow Is NOT a Hen (Alas!)',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'grumpy-heart', 'oops-to-wow'],
  source: { tale: 'The Eagle and His Captor', origin: 'Aesop’s Fables (Townsend no. 301)' },
  blurb:
    'A storm has blown a very dramatic eagle into Farmer Crabtree’s henhouse, buttoned into his stripy pyjama top. She swoons. The crows feast. A speckled hen keeps trying to fly (a bit). {name} spots the wiggling feather that changes everything.',
  lesson: 'Thank the ones who help you, and try making friends with the grumpy ones too.',
  artStyle:
    'Warm, sunny crayon and gouache with loose scratchy pencil lines, in buttercup yellow, cabbage green, barn red and sky blue, with snowy white for Crag Peak, a tall mountain behind the farm with a faint daytime moon over it. Crabtree Farm has a wobbly red barn with a weathervane, a water trough, hay bales, a wooden gatepost and a patch of very nibbled cabbages. Cassiopeia Cliffhallow is a huge brown eagle with a white head, a hooked yellow beak and dramatic eyebrows, squeezed into a blue-and-white striped pyjama top with seven big red buttons; she is always mid-swoon, wing to her brow. Wenlock is a small, round, speckled brown hen with a red comb and a determined look, often damp. Farmer Crabtree is a tall, stooped man in green wellies and patched overalls, sunburned and squinting because he has no hat; later he wears his lost straw hat with a daisy in the band. The mountain goat is shaggy and white with a beard. The child wears play clothes and wellies.',
  scenes: [
    'The henyard: the child meeting a row of hens and one enormous eagle in a striped pyjama top; Wenlock looking up at her, puzzled.',
    'Close-up of Cassiopeia gesturing grandly at the seven buttons of her pyjama top, a storm-bent tree behind.',
    'Farmer Crabtree, hatless and squinting, pointing at the cabbages; Cassiopeia swooning flat onto a hay bale.',
    'Wenlock mid-flap, then splashing into the water trough, dripping and dignified.',
    'Crows feasting on cabbage stumps while Cassiopeia sighs on her hay bale; the farmer stamping in the background.',
    'The child pointing at a brown feather wiggling out of the pyjama sleeve.',
    'The child and Wenlock popping buttons, red buttons flying through the air.',
    'Cassiopeia’s enormous wings spread wide over the barn, Wenlock knocked backwards into the straw, the pyjama top dropped on the ground.',
    'Cassiopeia landing with a perfect round snowball for the child, steam rising off it in the summer sun.',
    'Wenlock giving advice with one wing raised; Cassiopeia staggering in horror.',
    'The child explaining, hands on head miming a hat; Cassiopeia listening.',
    'High on Crag Peak: a shaggy goat wearing the farmer’s straw hat with a daisy, weeping happily as Cassiopeia recites with wings flung wide.',
    'The hat dropping plop onto Farmer Crabtree’s head; the farmer staring up, astonished.',
    'The farmer smiling a small rusty smile, scuffing his welly, the eagle on the gatepost.',
    'Cassiopeia guarding the cabbage patch from the gatepost, crows fleeing; the farmer tipping his hat.',
    'Wenlock and Cassiopeia side by side on the hay bale, Wenlock wise, Cassiopeia admitting it.',
    'Wenlock landing triumphantly on top of the fence; Cassiopeia swooning with joy; the child cheering.',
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
      ask: 'Which button should {name} undo first: the top one or the bottom one?',
      options: [
        { icon: '⬆️', label: 'The top one', line: 'Top button first!' },
        { icon: '⬇️', label: 'The bottom one', line: 'Bottom button first!' },
      ],
    },
    {
      afterPage: 11,
      ask: 'Where should Cassiopeia look for the hat, {name}: by the river, or up the mountain?',
      options: [
        {
          icon: '🏞️',
          label: 'By the river',
          line: 'No hat by the river. So up the mountain!',
        },
        { icon: '🏔️', label: 'Up the mountain', line: 'Up the mountain she flies!' },
      ],
    },
  ],
} satisfies StarterStory;
