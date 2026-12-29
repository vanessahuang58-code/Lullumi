import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Happy Onam!',
  'A flower carpet!',
  'So pretty!',
  'Munch, munch!',
  'Oh no, Bella!',
  'Munch, munch, munch!',
  'Guests are coming!',
  '{name} sees the bowl.',
  'Breakfast for Bella!',
  'Here comes the king!',
  'A big feast!',
  'Munch! The umbrella!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi visit Anjali in India. It’s a happy day called Onam. People say a kind old king comes to visit on this day.',
  'Anjali wants to welcome him. So she makes a carpet on the ground. It’s made of flowers!',
  'She makes rings of orange, yellow and white flowers. It’s so pretty! Then everyone goes in to cook.',
  'Munch, munch! Bella the goat comes by. She’s eating the flower carpet!',
  '“Bella, no!” Lumi runs after Bella. Lumi’s tail sweeps the flowers all over the place!',
  'Munch, munch! Bella is still eating. Now half the flowers are gone!',
  '“Oh no!” says Anjali. “Everyone is coming soon, and my carpet is ruined!”',
  '{name} sees Bella’s food bowl. There’s no food in it! Everyone was so busy that they forgot to feed her!',
  'So they give Bella a big breakfast. Now she won’t eat the flowers! The kids bring more flowers and make the carpet again.',
  'Here comes Grandpa! He is dressed as the kind old king, with a crown. Everyone cheers!',
  'They eat lots of good food. Their plates are big green leaves!',
  'Munch! Uh-oh! Now Bella is eating the king’s umbrella! It’s made of leaves too! Happy Onam, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Onam in Kerala, in India! People say that once a year, a kind old king called Mahabali comes to visit his people.',
  'To welcome him, Anjali’s family makes a pookalam: a flower carpet on the ground, with rings of bright petals.',
  'At last it’s finished: rings of orange marigolds, yellow petals, white jasmine and green leaves. Then everyone goes in to cook.',
  'Munch, munch, munch. Bella the goat wanders into the yard and starts eating the marigolds!',
  '“Bella, no!” cries Anjali. Lumi chases Bella round and round, and Lumi’s tail sweeps the petals everywhere!',
  'Munch, munch! Bella eats the jasmine and the yellow petals too. Half the flower carpet is gone!',
  'The guests will arrive soon, and Grandpa is coming dressed as the king! “It’s ruined!” says Anjali.',
  'Then {name} notices something. Bella’s food bowl is empty! In the busy morning, everyone forgot to feed her.',
  'They give Bella a big breakfast of leaves and banana peels. Then all the children bring spare petals and make the flower carpet again!',
  'Here comes Grandpa, dressed as King Mahabali, with a crown, a big tummy and a palm-leaf umbrella. Everyone cheers!',
  'Then they eat a big feast on banana leaves: rice, curries, crispy chips and sweet pudding. Then they swing on the tree swing.',
  'Munch, munch. Uh-oh! Bella is nibbling the king’s umbrella! Everyone laughs. Happy Onam, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Onam, the harvest festival in Kerala, in the south of India! People say that once a year, a kind and generous old king called Mahabali comes back to visit his people and see that they are happy.',
  'To welcome him, Anjali’s family has been making a pookalam, a carpet of flowers on the ground in front of the house. Every day of the festival it gets a little bigger, and today is the biggest day of all.',
  'At last it’s finished: rings of orange marigolds, yellow chrysanthemums, white jasmine and green leaves, round and round like a giant flower. Then everyone hurries inside to cook the feast.',
  'Munch, munch, munch. Bella the goat wanders in from the garden, sniffs the beautiful flower carpet and starts happily eating the marigolds!',
  '“Bella, no!” cries Anjali. Lumi chases Bella round and round the yard, but Lumi’s swishy tail sweeps the petals everywhere, like a flower storm!',
  'Munch, munch, munch! Bella gobbles the jasmine and the yellow petals too. Now half of the flower carpet is gone, and the other half is scattered all over the yard.',
  'The guests will arrive any minute, and Grandpa is coming dressed as King Mahabali! “Our pookalam is ruined,” says Anjali, with tears in her eyes.',
  'Then {name} notices something small by the gate: Bella’s food bowl is completely empty. In the busy festival morning, everybody forgot to give Bella her breakfast!',
  'So they give Bella a big breakfast of leaves and banana peels, and she munches happily. Then all the neighbor children bring their spare petals, and together they make the flower carpet again, even bigger!',
  'Here comes Grandpa, dressed as King Mahabali, with a shiny crown, a pretend big tummy and a palm-leaf umbrella. “Welcome, King!” everyone cheers.',
  'Then they sit in a row and eat the Onam feast from banana leaves: rice, lots of curries, crispy banana chips and sweet payasam pudding. Afterward, the children take turns on the tree swing.',
  'Munch, munch. Uh-oh! Bella has sneaked up behind the king and is nibbling his palm-leaf umbrella! Everyone laughs, even Grandpa. Happy Onam, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Onam, the harvest festival in Kerala, a green state in the south of India full of coconut trees and rivers. People say that once a year, a kind and generous old king called Mahabali comes back to visit his people, to make sure they are all happy.',
  'To welcome him, Anjali’s family has been making a pookalam, a carpet of flowers on the ground in front of the house. They add a new ring of petals every day of the festival, so it grows and grows, and today is the biggest day of all.',
  'At last it’s finished: rings of orange marigolds, yellow chrysanthemums, white jasmine and green leaves, round and round like one giant flower. Then everyone hurries inside to cook the big feast.',
  'Munch, munch, munch. Bella the goat wanders in from the garden, sniffs the beautiful flower carpet and starts happily eating the marigolds, one mouthful at a time.',
  '“Bella, no!” cries Anjali, running out. Lumi chases Bella round and round the yard, but Lumi’s big swishy tail sweeps the petals everywhere, like a flower storm!',
  'Munch, munch, munch! Bella gobbles up the jasmine and the yellow petals too. Now half of the flower carpet is gone, and the other half is scattered all over the yard, the steps and Lumi.',
  'The guests will be arriving any minute, and Grandpa is coming dressed as King Mahabali! “Our pookalam is ruined,” says Anjali, sitting down on the step with tears in her eyes.',
  'Then {name} notices something small by the gate: Bella’s food bowl is completely empty. In the busy festival morning, with all the cooking and cleaning, everybody forgot to give Bella her breakfast!',
  'So they give Bella a big breakfast of fresh leaves and banana peels, and she munches away happily. Then all the neighbor children bring their spare petals, and together they make the flower carpet again, even bigger and brighter than before!',
  'Here comes Grandpa, dressed as King Mahabali, with a shiny golden crown, a pretend big round tummy and a palm-leaf umbrella. “Welcome, King!” everyone cheers, and he waves grandly.',
  'Then everyone sits in a long row and eats the Onam feast from banana leaves: rice, lots of different curries, crispy banana chips and sweet payasam pudding at the end. Afterward, the children take turns on the swing hanging from the mango tree.',
  'Munch, munch. Uh-oh! Bella has sneaked up behind the king and is nibbling the edge of his palm-leaf umbrella! Everyone laughs, and Grandpa laughs loudest of all. Happy Onam, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s Onam, the harvest festival in Kerala, a green state in the south of India full of coconut palms, rice fields and winding rivers. People say that long ago, a kind and generous king called Mahabali ruled the land, when everyone was equal and happy. Once a year, the story goes, he comes back to visit his people, to make sure they still are.',
  'To welcome him, Anjali’s family has been making a pookalam, a carpet of flowers on the ground in front of the house. They add a new ring of petals every day of the ten-day festival, so it grows and grows, and today, Thiruvonam, is the biggest day of all.',
  'At last it’s finished: rings of orange marigolds, yellow chrysanthemums, white jasmine and deep green leaves, round and round like one giant flower with a tiny lamp in the middle. Then everyone hurries inside to cook the big feast.',
  'Munch, munch, munch. Bella the goat wanders in from the garden, sniffs the beautiful flower carpet with great interest and starts happily eating the marigolds, one big mouthful at a time.',
  '“Bella, no!” cries Anjali, running out of the kitchen. Lumi chases Bella round and round the yard, but Lumi’s big swishy tail sweeps the petals everywhere, like an orange-and-white flower storm!',
  'Munch, munch, munch! Bella gobbles up the jasmine and the yellow petals too. Now half of the flower carpet is gone, and the other half is scattered all over the yard, the steps, the bicycle and Lumi.',
  'The guests will be arriving any minute, and Grandpa is coming dressed as King Mahabali to surprise everyone! “Our pookalam is ruined,” says Anjali, sitting down on the step with tears in her eyes. “We worked on it for ten whole days.”',
  'Then {name} notices something small by the gate: Bella’s food bowl is completely empty. In the busy festival morning, with all the cooking, cleaning and flower arranging, everybody forgot to give Bella her breakfast! She wasn’t being naughty. She was just hungry.',
  'So they give Bella a big breakfast of fresh leaves and banana peels, and she munches away happily in her corner. Then all the neighbor children bring their spare petals, and together they make the flower carpet again, ring by ring, even bigger and brighter than before!',
  'Here comes Grandpa, dressed as King Mahabali, with a shiny golden crown, a pretend big round tummy and a palm-leaf umbrella held high over his head. “Welcome, King!” everyone cheers, and he waves to them all very grandly.',
  'Then everyone sits in a long row on the floor and eats the Onam feast, the sadya, from banana leaves: rice, lots of different curries, crispy banana chips, pickles and, at the very end, sweet payasam pudding. Afterward, the children take turns on the swing hanging from the mango tree.',
  'Munch, munch. Uh-oh! Bella has sneaked up behind the king and is nibbling the edge of his palm-leaf umbrella, very politely! Everyone laughs, and Grandpa laughs loudest of all. “Even goats are welcome at Onam,” he says. Happy Onam, {name}!',
];

export default {
  id: 'goat-who-ate-the-flower-carpet',
  title: 'The Goat Who Ate the Flower Carpet',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'For Onam in Kerala, India, Anjali’s family has made a beautiful carpet of flowers to welcome a kind old king. Then Bella the goat wanders in, and starts eating it!',
  lesson:
    'When someone causes trouble, look for the reason; and when something is spoiled, friends can make it again together.',
  artStyle:
    'Lush, joyful Kerala-inspired picture-book art with vivid color and soft painted textures: a house in Kerala with a tiled roof among coconut palms, a huge round flower carpet of rings of orange marigolds, yellow chrysanthemums, white jasmine and green leaves, a cheeky white goat munching petals, a fox tail sweeping a storm of petals, neighbor children rebuilding the flower carpet, a grandpa dressed as a smiling king with a golden crown, round tummy and palm-leaf umbrella, a long row of banana-leaf feasts, a swing on a mango tree. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Anjali’s house among coconut palms on Onam morning.',
    'The family making the flower carpet, ring by ring.',
    'The finished flower carpet glowing in the sun.',
    'Bella the goat munching the marigolds.',
    'Lumi chasing Bella; a storm of petals.',
    'Half the flower carpet gone; petals everywhere.',
    'Anjali sitting on the step, sad.',
    'The child pointing at Bella’s empty food bowl.',
    'Bella eating breakfast; the children rebuilding the flower carpet.',
    'Grandpa dressed as King Mahabali with a palm-leaf umbrella.',
    'The feast on banana leaves; children on the tree swing.',
    'Bella nibbling the king’s umbrella; everyone laughing.',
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
      ask: 'Which ring should {name} add to the flower carpet: orange marigolds, or white jasmine?',
      options: [
        {
          icon: '🌼',
          label: 'Orange marigolds',
          line: '{name} adds a bright ring of orange marigolds. It glows like the sun.',
        },
        {
          icon: '🤍',
          label: 'White jasmine',
          line: '{name} adds a soft ring of white jasmine. It smells so sweet.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} try to stop Bella: wave both arms, or call her name?',
      options: [
        {
          icon: '🙌',
          label: 'Wave both arms',
          line: '{name} waves both arms. Bella blinks, and keeps on chewing.',
        },
        {
          icon: '📣',
          label: 'Call her name',
          line: '{name} calls, “Bella!” Bella blinks, and keeps on chewing.',
        },
      ],
    },
  ],
} satisfies StarterStory;
