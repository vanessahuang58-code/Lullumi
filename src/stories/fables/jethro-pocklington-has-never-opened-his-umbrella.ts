import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Scratch! A button. Eat it? No.',
  '“Treasure!” Bury it.',
  'A bell! Bury it.',
  'A spoon! Bury it.',
  'A marble! Bury it.',
  'A thimble! Bury it.',
  'A ribbon! Bury it.',
  'A JEWEL! “Eat it? No.”',
  'Rain! Umbrella shut.',
  'Pile, pile, wobble…',
  'FLUMPH! Gone!',
  '“Count a pebble!”',
  'Ding-a-ling, {name}!',
  'Door bell! Soup spoon!',
  'A jewel light!',
  'Pop! Umbrella open!',
  'Corn! Yum!',
  'Ding! Party!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Prue the hen digs for corn, and {name} helps. Scratch! She finds a button. “I can’t eat that!” says Prue. She doesn’t want it.',
  'Jethro the rat lives behind the wall. He catches the button! “A treasure!” he says. He digs a hole and hides it. Now he has a button.',
  'The next day, Prue finds a bell. “I can’t eat that!” Over the wall it goes! Jethro hides it. Now he has a bell and a button.',
  'Then she finds a spoon. She can’t eat that! Over the wall! Now he has a spoon, a bell and a button.',
  'Then she finds a marble. Over the wall! Now he has a marble, a spoon, a bell and a button.',
  'Then she finds a thimble. That’s a little cap for your finger. Every day, Jethro digs up his treasure and counts it. But he never uses it!',
  'Then she finds a ribbon! Now he has a ribbon, a thimble, a marble, a spoon, a bell and a button. That’s a lot!',
  'Then she finds a big shiny jewel! “I can’t eat that,” says Prue. “I just want some corn!” So that goes over the wall too!',
  'Now it rains. Jethro has an umbrella. But he won’t open it! He just gets wet. “I’m saving it,” he says. “What for?” asks {name}.',
  'Jethro digs up all his treasure to count it. He makes a tall pile. It wobbles, and wobbles…',
  'FLUMPH! The ground falls in! There’s a deep hole under it. All his treasure falls down the hole. “It’s gone!” cries Jethro.',
  '“Just hide a rock, and count that,” says Prue. “You never used your treasure. You only counted it!”',
  'Ding-a-ling! {name} hears something under the ground. It’s Jethro’s bell! “Who’s ringing it?” asks {name}. They go down to see.',
  'Corbin the mole lives down there. The treasure fell into his house! The bell is on his door. He eats his soup with the spoon!',
  'The jewel is his night light. The marble is his toy. “It all fell from the sky!” says Corbin. “I love my presents!”',
  'Jethro looks at it all. He smiles. “You use them! That’s better. Keep them,” he says. Then he opens his umbrella at last!',
  'Jethro has a big bag of corn too. He was saving it for three years. He gives it to Prue! “Now THAT’S a treasure!” she says.',
  'They have a big party! They ring the bell, and they play with the marble, and they eat the corn. Now everything gets used! Ding-a-ling!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} helps Prue Peckaby the hen scratch for corn. Scratch, scratch… a button! “Can I eat it? No. Worth nothing to me,” says Prue.',
  'Over the wall it flies. Jethro Pocklington the pack rat catches it. “Treasure!” He buries it under the plum tree. This is the hoard: a button.',
  'Next morning, Prue scratches up a bell. Can’t eat it! Over the wall it goes. This is the hoard: a bell and a button.',
  'Then a spoon. Can’t eat it! Over the wall. This is the hoard: a spoon, a bell and a button.',
  'Then a marble. Can’t eat it! Over the wall. This is the hoard: a marble, a spoon, a bell and a button.',
  'Then a thimble. Over the wall. Every morning, Jethro digs it all up, counts it, and buries it again. He never uses any of it.',
  'Then a ribbon. This is the hoard: a ribbon, a thimble, a marble, a spoon, a bell and a button.',
  'Then, scratch, scratch… a big glittering jewel! Prue sniffs. “Can I eat it? No. I’d swap it for one corn kernel.” Over the wall it goes!',
  'It starts to rain. Jethro sits in the rain, soggy, with his umbrella shut. “I’m saving it,” he says. {name} asks, “For what?”',
  'Jethro piles all his treasure up high to count it: a jewel, a ribbon, a thimble, a marble, a spoon, a bell and a button. Wobble, wobble…',
  'FLUMPH! The ground falls in, and the whole pile slides down a dark hole. Gone! “My treasure!” wails Jethro.',
  'Prue peers in. “Put a pebble in the hole and count that every morning. It will do you just as much good. You never used any of it.”',
  'Then {name} hears something. Ding-a-ling! A bell is ringing, right under the ground. “Who is ringing your bell?” asks {name}.',
  'Down the tunnel lives Corbin Dimmock the mole. The bell is his doorbell. The spoon stirs his soup. The thimble is his cup!',
  'The marble rolls in his games, the ribbon hangs as bunting, and the jewel glows as his nightlight. “Presents from the sky!” says Corbin.',
  'Jethro stares. “They look so much better when they’re used.” He smiles. “Keep them, Corbin.” And at last, he opens his umbrella. Pop!',
  'Prue clucks. “What about me?” Jethro brings out a sack of corn he has been saving for three years. Prue gasps. “NOW that’s treasure!”',
  'They throw a party: the bell rings, the spoon stirs, the marble rolls, the ribbon flutters, the jewel glows, and {name} eats corn cake.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Scratchbury Farm, {name} helps Prue Peckaby the hen scratch for corn. Scratch, scratch… a button! Prue sniffs it. “Can I eat it? No. Worth exactly nought corn kernels to me.”',
  'Over the wall it flies, and Jethro Pocklington the pack rat catches it. “Treasure!” He buries it under the plum tree and pats the earth. This is the hoard of Jethro Pocklington: a button.',
  'Next morning, Prue scratches up a bell. Can I eat it? No! Over the wall it goes. This is the hoard of Jethro Pocklington: a bell and a button.',
  'The morning after that, a spoon. Can I eat it? No! Over the wall. This is the hoard of Jethro Pocklington: a spoon, a bell and a button.',
  'Then a marble. Can I eat it? No! Over the wall. This is the hoard of Jethro Pocklington: a marble, a spoon, a bell and a button.',
  'Then a thimble. Over the wall. Every single morning, Jethro digs everything up, counts it twice, polishes it with his tail, and buries it again. He never uses any of it. Not once.',
  'Then a ribbon. This is the hoard of Jethro Pocklington: a ribbon, a thimble, a marble, a spoon, a bell and a button. He hums while he counts.',
  'Then, scratch, scratch… a big glittering jewel, as bright as a star! Prue sniffs it. “Can I eat it? No. I’d swap it for one single corn kernel.” Over the wall it goes!',
  'It starts to rain. Jethro sits in the rain, very soggy, holding a brand-new umbrella that has never been opened. “I’m saving it,” he says. “For what?” asks {name}. Jethro isn’t sure.',
  'Jethro stacks all his treasure up high to count it: a jewel, a ribbon, a thimble, a marble, a spoon, a bell and a button. The pile wobbles, and wobbles, and wobbles…',
  'FLUMPH! The soft ground falls in, and the whole pile slides down into a dark hole. Gone! “My treasure!” wails Jethro. “My beautiful, never-used treasure!”',
  'Prue peers into the hole. “Put a pebble down there and count that every morning instead. It will do you just as much good. You never used any of the rest.”',
  'Then {name} hears something. Ding-a-ling! A bell is ringing, right under their feet. {name} kneels down by the hole. “Who is ringing your bell, Jethro?”',
  'At the end of the tunnel lives Corbin Dimmock, a velvety mole. The bell is his new doorbell. Ding-a-ling! Inside, the spoon stirs his soup, and the thimble is his teacup.',
  'The marble rolls in his games, the ribbon hangs across the ceiling, and the jewel glows in the dark as his nightlight. “Presents fell from the sky!” says Corbin happily.',
  'Jethro stares for a long time. “They look so much more like treasure when they’re used.” He smiles. “Keep them, Corbin.” And at last, he opens his umbrella. Pop! Dry!',
  'Prue clucks. “And what about me?” Jethro fetches a sack of corn he has been saving for three whole years. Prue gasps. “NOW that is treasure. Worth a thousand jewels!”',
  'They throw a party: the bell rings, the spoon stirs, the marble rolls, the ribbon flutters, the jewel glows, and {name} and Prue eat corn cakes under the open umbrella.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Scratchbury Farm, at the foot of Moonstone Hill, {name} helps Prue Peckaby the hen scratch for corn. Scratch, scratch… a button! Prue sniffs it. “Can I eat it? No. Worth exactly nought corn kernels to me.”',
  'Over the wall it flies, and Jethro Pocklington the pack rat catches it in his little wheelbarrow. “Treasure!” He buries it under the plum tree and pats the earth flat. This is the hoard of Jethro Pocklington: a button.',
  'Next morning, Prue scratches up a bell. Can I eat it? No! Over the wall it goes, ting! This is the hoard of Jethro Pocklington: a bell and a button.',
  'The morning after that, a spoon. Can I eat it? No! Over the wall it goes, clink! This is the hoard of Jethro Pocklington: a spoon, a bell and a button.',
  'Then a marble. Can I eat it? No! Over the wall it goes, plink! This is the hoard of Jethro Pocklington: a marble, a spoon, a bell and a button.',
  'Then a thimble. Over the wall. Every single morning, Jethro digs everything up, counts it twice, polishes each piece with his tail, and buries it all again. He never uses any of it. Not once. Not ever.',
  'Then a ribbon, long and red. This is the hoard of Jethro Pocklington: a ribbon, a thimble, a marble, a spoon, a bell and a button. He hums a little counting hum while he counts.',
  'Then, scratch, scratch… a big glittering jewel, as bright as a falling star! Prue sniffs it. “Can I eat it? No. I would swap it for one single corn kernel.” Over the wall it goes, twinkling!',
  'It starts to rain. Jethro sits in the rain, extremely soggy, holding a brand-new umbrella that has never once been opened. “I’m saving it,” he says. “Saving it for what?” asks {name}. Jethro opens his mouth, and closes it.',
  'Jethro stacks all his treasure up high to count it: a jewel, a ribbon, a thimble, a marble, a spoon, a bell and a button. The pile wobbles, and wobbles, and wobbles some more…',
  'FLUMPH! The soft, wet ground falls in, and the whole pile slides down into a dark hole. Gone! “My treasure!” wails Jethro. “My beautiful, shiny, never-ever-used treasure!”',
  'Prue peers into the hole. “Put a pebble down there and count that every morning instead. It will do you exactly as much good. You never used any of the rest, did you?”',
  'Then {name} hears something odd. Ding-a-ling! A bell is ringing, right under their feet. {name} kneels down by the hole and listens. “Jethro, who is ringing your bell?”',
  'At the end of the tunnel lives Corbin Dimmock, a velvety mole in a patched cardigan. The bell is his brand-new doorbell. Ding-a-ling! Inside, the spoon stirs his soup, and the thimble is his teacup.',
  'The marble rolls in his games, the ribbon hangs across his ceiling, and the jewel glows in the dark as his nightlight, so he never bumps his nose. “Presents fell from the sky!” says Corbin happily.',
  'Jethro stares for a long, long time. “They look so much more like treasure when they’re being used.” He smiles. “Keep them, Corbin.” And at last, he opens his umbrella. Pop! He is dry!',
  'Prue clucks. “And what about me?” Jethro fetches a sack of corn he has been saving for three whole years. Prue gasps. “NOW that is treasure. Worth a thousand jewels, that is!”',
  'They throw a party: the bell rings, the spoon stirs, the marble rolls, the ribbon flutters, the jewel glows, and {name} and Prue eat warm corn cakes under the wide-open umbrella.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Scratchbury Farm, at the foot of Moonstone Hill, {name} is helping Prue Peckaby the hen scratch for corn. Scratch, scratch… a button! Prue sniffs it suspiciously. “Can I eat it? No. Worth exactly nought corn kernels to me. Next!”',
  'Over the wall it flies, and Jethro Pocklington the pack rat catches it in his little wheelbarrow. “Treasure!” He buries it under the old plum tree and pats the earth flat with both paws. This is the hoard of Jethro Pocklington: a button.',
  'Next morning, Prue scratches up a bell. Can I eat it? No! Over the wall it goes, ting! Jethro buries it beside the first. This is the hoard of Jethro Pocklington: a bell and a button.',
  'The morning after that, a spoon. Can I eat it? No! Over the wall it goes, clink! Jethro buries it with the others. This is the hoard of Jethro Pocklington: a spoon, a bell and a button.',
  'Then a marble. Can I eat it? No! Over the wall it goes, plink! Jethro buries it, a little deeper. This is the hoard of Jethro Pocklington: a marble, a spoon, a bell and a button.',
  'Then a thimble. Over the wall. Every single morning, Jethro digs everything up, counts it twice, polishes each piece with the tip of his tail, and buries it all again. He never uses any of it. Not once. Not ever. Not even a little bit.',
  'Then a ribbon, long and red and silky. This is the hoard of Jethro Pocklington: a ribbon, a thimble, a marble, a spoon, a bell and a button. He hums a little counting hum while he counts, so he never loses his place.',
  'Then, scratch, scratch… a big glittering jewel, as bright as a falling star! Prue sniffs it. “Can I eat it? No. Honestly, I would swap it for one single corn kernel.” Over the wall it goes, twinkling all the way.',
  'It starts to rain. Jethro sits in the rain, extremely soggy, holding a brand-new umbrella that has never once been opened. “I’m saving it,” he says, dripping. “Saving it for what?” asks {name}. Jethro opens his mouth, and closes it again.',
  'Jethro stacks all his treasure up high, all at once, to count it properly: a jewel, a ribbon, a thimble, a marble, a spoon, a bell and a button. The pile wobbles, and wobbles, and wobbles some more…',
  'FLUMPH! The soft, rain-soaked ground falls in, and the whole pile slides down into a dark hole. Gone! “My treasure!” wails Jethro, peering after it. “My beautiful, shiny, never-ever-used treasure!”',
  'Prue peers into the hole beside him. “Put a pebble down there and count that every morning instead. It will do you exactly as much good. You never used any of the rest, did you? Not one single thing.”',
  'Then {name} hears something rather odd. Ding-a-ling! A bell is ringing, right under their feet. {name} kneels down by the hole and listens very hard. “Jethro, who is ringing your bell?”',
  'At the end of the tunnel lives Corbin Dimmock, a velvety mole in a patched cardigan. The bell hangs by his round front door as a brand-new doorbell. Ding-a-ling! Inside, the spoon stirs his soup, and the thimble is his teacup.',
  'The marble rolls in his games, the ribbon hangs across his ceiling as bunting, and the jewel glows in the dark as his nightlight, so he never bumps his nose. “Presents fell out of the sky!” says Corbin happily. “Every single one useful!”',
  'Jethro stares for a long, long time. “They look so much more like treasure when they’re being used.” Slowly, he smiles. “Keep them, Corbin. They like it here.” And at last, he opens his umbrella. Pop! He is dry!',
  'Prue clucks. “And what about me?” Jethro fetches a dusty sack of corn he has been saving for three whole years, just in case. Prue gasps and fluffs. “NOW that is treasure. Worth a thousand jewels, that is!”',
  'They throw a party in the orchard: the bell rings, the spoon stirs, the marble rolls, the ribbon flutters, the jewel glows, and {name} and Prue eat warm corn cakes under the wide-open umbrella. Nothing is saved. Everything is used.',
];

export default {
  id: 'jethro-pocklington-has-never-opened-his-umbrella',
  title: 'Jethro Pocklington Has Never Opened His Umbrella',
  mood: 'daytime',
  genre: 'fablesEnough',
  voice: 'cumulative',
  touches: ['pile-up', 'oops-to-wow'],
  source: {
    tale: 'The Cock and the Jewel + The Miser',
    origin: 'Aesop’s Fables (two fables woven together)',
  },
  blurb:
    'Prue the hen digs up a button, a bell, a spoon and a glittering jewel, and throws them all away, because you can’t eat any of them. Jethro the pack rat buries every one and counts them every morning. He has never even opened his umbrella. Then the pile goes FLUMPH, and {name} hears a bell ringing underground.',
  lesson:
    'A treasure is only worth something if it’s useful, so use and share what you have instead of hiding it away.',
  artStyle:
    'Cheerful cut-paper collage with patterned papers and gentle colored-pencil shading, in plum purple, corn yellow, soil brown and grass green, on Scratchbury Farm at the foot of Moonstone Hill, where a pale moon shaped like a pebble shows in the daytime sky. A low stone wall divides the hen yard from an old plum tree. Prue Peckaby is a plump speckled hen in a yellow corn-cob-print headscarf, beak always slightly sniffy. Jethro Pocklington is a small brown pack rat in a too-neat green velvet waistcoat, pushing a tiny wooden wheelbarrow, with a tightly rolled red umbrella (still with its paper label) under one arm; soggy fur in the rain pages. Corbin Dimmock is a velvety black mole in a patched oatmeal cardigan who lives in a round, cosy burrow. The hoard is always drawn the same: a brass button, a little silver bell, a dented spoon, a blue swirl marble, a thimble, a long red ribbon and a jewel as big as a plum, sparkling. Each cumulative page lines up the hoard along the bottom like a growing row. Busy, bright and funny.',
  scenes: [
    'The hen yard: the child and Prue scratching in the dirt; Prue holding up a brass button with a sniffy look.',
    'The button flying over the wall into Jethro’s wheelbarrow; Jethro burying it under the plum tree; a row with one button at the bottom.',
    'A silver bell going over the wall; Jethro burying it; the row now shows a bell and a button.',
    'A dented spoon going over the wall; the row grows: spoon, bell, button.',
    'A blue swirl marble bouncing over the wall; the row grows to four.',
    'Morning: Jethro digging everything up, polishing a thimble with his tail, counting on his fingers.',
    'A long red ribbon floating over the wall; Jethro humming, the row now six things long.',
    'Prue holding up a huge glittering jewel and looking unimpressed; the jewel arcing over the wall, twinkling.',
    'Rain: Jethro sitting soggy and dripping with his rolled-up umbrella still wearing its label; the child under a leaf, asking “For what?”',
    'Jethro balancing all seven treasures in a teetering tower, the tower leaning, everyone wincing.',
    'FLUMPH: the ground caving in; the treasures sliding into a dark hole; Jethro’s paws in the air.',
    'Prue peering into the hole, holding up a plain grey pebble; Jethro looking miserable.',
    'The child kneeling by the hole, hand cupped to one ear; little music notes rising out of the ground.',
    'Cutaway of Corbin’s burrow: the bell as a doorbell by a round door, the spoon in a soup pot, the thimble as a teacup.',
    'Inside the burrow: the marble in a game, the ribbon as bunting, the jewel glowing as a nightlight; Corbin beaming.',
    'Jethro opening his umbrella at last, pop, the label flying off, the rain bouncing off it.',
    'Jethro handing Prue a dusty sack of corn; Prue gasping with delight, feathers fluffed.',
    'A party in the orchard: every treasure in use, corn cakes, Corbin, Prue, Jethro and the child under the open umbrella.',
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
      ask: 'What should Prue do with the button, {name}: toss it high, or kick it over the wall?',
      options: [
        { icon: '🪶', label: 'Toss it high', line: 'Prue tosses the button up and over. Plink!' },
        { icon: '🦶', label: 'Kick it over', line: 'Prue kicks the button up and over. Plink!' },
      ],
    },
    {
      afterPage: 12,
      ask: 'How should {name} find the ringing bell: follow the tunnel, or knock on the molehill?',
      options: [
        {
          icon: '🕳️',
          label: 'Follow the tunnel',
          line: '{name} follows the tunnel to a little round door.',
        },
        {
          icon: '✊',
          label: 'Knock on the molehill',
          line: '{name} knocks on the molehill. A little round door opens.',
        },
      ],
    },
  ],
} satisfies StarterStory;
