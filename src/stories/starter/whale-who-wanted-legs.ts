import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Wilma wants legs!',
  '“Help me, {name}!”',
  'Stilts! Sproing!',
  'Skates! Zoom! Gone!',
  'A wagon! SPLOOSH!',
  'Sad whale. Sigh.',
  'Wave! “AGAIN!”',
  '{name} has an idea!',
  'The fair comes down!',
  'Ride on Wilma! Wheee!',
  '“Again!” says Gull.',
  'Whales are best!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Wilma is a big, big whale. She sees a fair up on the hill. It looks so fun! But whales can’t walk. “I want LEGS!” she says.',
  '“Help me, {name}!” says Wilma. “I want wiggly legs! I want wobbly legs! Then I can go to the fair!”',
  'First, {name} gives her two tall sticks to stand on. Wilma jumps too hard. Sproing! The sticks fly off into the sea!',
  'Next, she tries roller skates. She pushes hard. Zoom! The skates roll away without her!',
  'Next, she sits on a wagon. The goat pulls it. But Wilma wiggles, and it rolls back down. SPLOOSH! Into the sea she goes!',
  'Wilma sighs a big sigh. “I have no legs. I can’t go to the fair.”',
  'But the SPLOOSH made a giant wave! The goat went for a ride on it. “That was fun!” shouts the goat. “AGAIN!”',
  '{name} looks at the wave. {name} has an idea! “Wilma, you can’t go to the fair…”',
  '“…so the fair can come to you!” They bring it all down to the beach. Here come the balloons and the band and the pies!',
  'The animals climb up on Wilma’s back. She swims and splashes, and they ride the waves. Wheee!',
  'Even the grumpy bird has a ride. Then he says, “Again.”',
  'Now Wilma is the best ride at the fair! And she doesn’t need legs. She just needs to be a whale.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Wilma the whale did nothing halfway. She sang the loudest, splashed the biggest, and today she wanted the Fizzlewick Fair. “I want LEGS!”',
  '“Help me, {name}!” boomed Wilma. “I want wiggly legs, wobbly legs, zippity-zappity legs, so I can go to the fair!”',
  '{name} brought stilts, striped like candy. Wilma gave a giant, happy jump. Sproing! The stilts flew off into the sea.',
  'Then roller skates. Wilma pushed with all her might. Zoom! The skates shot off, without her, and landed on the Ferris wheel.',
  'Then a wagon with wheels! The goat and the donkey pulled. Wilma wiggled with joy, and the wagon rolled backwards… SPLOOSH!',
  'Wilma sighed a sigh so big it blew the hat off the gull. “No legs. No fair. No floofberry pie.” “Tickets,” said the gull.',
  'But that SPLOOSH had made a wave as big as a house! And the goat, riding the wagon lid, shouted, “AGAIN!”',
  '{name} looked at Wilma. {name} looked at the wave. “Wilma! If you can’t go to the fair, the fair can come to you!”',
  'So down came the fair: the balloons, the band, the snorkle-dog stand and a hundred floofberry pies. Zibble-zabble!',
  'Up on Wilma’s back went the goat, the pig, the donkey and the chickens. Wilma swooshed and spouted. Wheee!',
  'Everyone rode the Wilma Whirl. Even the grumpy gull rode it. He climbed off, fluffed his feathers and said, “Again.”',
  'And Wilma? She had never felt so happy, being just exactly what she was: a whale, the best ride of all.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Wilma the whale did nothing halfway. She sang the loudest, splashed the biggest, and blew the tallest spouts in Flapdoodle Bay. And today, she wanted to go to the Fizzlewick Fair up on the cliff. “I want LEGS!”',
  '“Help me, {name}!” boomed Wilma. “I want wiggly legs, wobbly legs, zippity-zappity, ziggery-zoo legs! Then I can ride the rides and eat a floofberry pie!”',
  '{name} brought stilts, as tall as a tree and striped like a candy cane. Wilma was so excited, she gave a giant jump. Sproing! Sproing! The stilts flew off into the sea.',
  'Next, roller skates. Wilma pushed off with all her might, because Wilma did nothing halfway. ZOOM! The skates shot off without her, up the cliff, and landed on the Ferris wheel.',
  'Next, a wagon with wheels! The goat and the donkey pulled the rope. Wilma wiggled with joy, so hard that the wagon rolled backwards, down the beach and into the bay… SPLOOSH!',
  'Wilma sighed a sigh so big it blew the hat off the gull who took the tickets. “No legs. No fair. No floofberry pie.” The gull picked up his hat. “Tickets,” he said.',
  'But that SPLOOSH had made a wave as big as a house, swirly and curly and blue! And the goat, riding the wagon lid like a surfboard, shouted, “AGAIN! AGAIN!”',
  '{name} looked at Wilma. {name} looked at the wave. Then {name} looked at the goat, dripping and grinning. “Wilma! If you can’t go to the fair, then the fair can come to you!”',
  'So down came the fair to the sand: the balloons, the oompah band, the snorkle-dog stand and a hundred floofberry pies, all puffy and purple. Zibble, zabble, zoo!',
  'Up on Wilma’s back went the goat, the pig, the donkey and seven chickens. Wilma swooshed and swirled and spouted, and everyone slid down her tail with a wheee!',
  'Everyone rode the Wilma Whirl, three times, four times, more. Even the grumpy gull rode it. He climbed off, fluffed his feathers and said, “Again.”',
  'And Wilma? She had never felt so happy, being just exactly what she was: a whale, big and splashy, with no legs at all, and the very best ride at the fair. With a floofberry pie on her nose.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Wilma the whale did nothing halfway. She sang the loudest, splashed the biggest and blew the tallest spouts in all of Flapdoodle Bay. And today, she wanted to go to the Fizzlewick Fair up on the cliff, with its lights and its rides. “I want LEGS!”',
  '“Help me, {name}!” boomed Wilma. “I want wiggly legs, wobbly legs, zippity-zappity, ziggery-zoo legs! Then I can ride the twirly-whirl, eat a snorkle-dog and a floofberry pie!”',
  '{name} brought stilts, as tall as a tree and striped like a candy cane. Wilma was so excited, she gave a giant, galumphing jump. Sproing! Sproing! The stilts flew off and plopped into the sea.',
  'Next, roller skates, shiny and red. Wilma pushed off with all her might, because Wilma did nothing halfway. ZOOM! The skates shot off without her, up the cliff and over the hedge, and landed on the Ferris wheel.',
  'Next, a wagon with wheels! The goat and the donkey pulled on the rope, heave-ho. But Wilma wiggled with joy, so very hard that the wagon rolled backwards, down the beach and into the bay… SPLOOSH!',
  'Wilma sighed a sigh so big it blew the hat off the gull who took the tickets. “No legs. No fair. No floofberry pie.” The gull picked up his hat, put it back on, and said, “Tickets.”',
  'But that SPLOOSH had made a wave as big as a house, swirly and curly and wonderfully blue! And the goat, riding the wagon lid like a surfboard, shouted, “AGAIN! AGAIN! DO IT AGAIN!”',
  '{name} looked at Wilma. {name} looked at the wave. Then {name} looked at the goat, dripping and grinning from horn to hoof. “Wilma! If you can’t go to the fair, then the fair can come to you!”',
  'So down came the fair to the sand: the balloons, the oompah band, the snorkle-dog stand, the jingly-jangly carousel horses and a hundred floofberry pies, all puffy and purple. Zibble, zabble, zoo!',
  'Up on Wilma’s back went the goat, the pig, the donkey and seven chickens in a row. Wilma swooshed and swirled and spouted a fountain, and everyone slid down her tail and into the shallows with a wheee!',
  'Everyone rode the Wilma Whirl, three times, four times, eleven times more. Even the grumpy gull rode it, holding his hat. He climbed off, fluffed his feathers, and said, “Again.”',
  'And Wilma? She had never felt so happy, being just exactly what she was: a whale, big and splashy, with no legs at all, and the very best ride at the whole Fizzlewick Fair. With a floofberry pie on her nose.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Wilma the whale did nothing halfway. She sang the loudest, splashed the biggest and blew the tallest spouts in all of Flapdoodle Bay. And today, she wanted to go to the Fizzlewick Fair up on the cliff, with its lights and its rides and its smell of hot sugar. There was only one problem. “I want LEGS!”',
  '“Help me, {name}!” boomed Wilma, so loudly the crabs ran for cover. “I want wiggly legs, wobbly legs, zippity-zappity, ziggery-zoo legs! Long ones, short ones, knobbly-kneed ones! Then I can ride the twirly-whirl and eat a snorkle-dog and a floofberry pie!”',
  '{name} brought stilts, as tall as a tree and striped like a candy cane. Wilma was so excited she couldn’t wait one more second, and she gave a giant, galumphing, flumphing jump. Sproing! Sproing! The stilts flew off and plopped into the sea, like two very surprised fish.',
  'Next, roller skates, shiny and red. Wilma pushed off with all her might, because Wilma never did anything halfway. ZOOM! The skates shot off without her, up the cliff, over the hedge, past the toffee-apple tent, and landed with a clunk on top of the Ferris wheel.',
  'Next, a wagon with wheels! The goat and the donkey pulled on the rope, heave-ho, heave-ho. But Wilma wiggled with joy, and she wiggled so very, very hard that the wagon rolled backwards, down the beach, faster and faster, and into the bay… SPLOOSH!',
  'Wilma sighed a sigh so big it blew the hat off the gull who took the tickets. “No legs. No fair. No floofberry pie. Not even a nibble.” The gull flew off, found his hat, put it back on very carefully, and said, “Tickets.”',
  'But that SPLOOSH had made a wave as big as a house, swirly and curly and wonderfully blue, and the whole beach had gone, “Ooooh!” And the goat, riding the wagon lid like a surfboard, wet from horn to hoof, shouted, “AGAIN! AGAIN! DO IT AGAIN!”',
  '{name} looked at Wilma. {name} looked at the wave. Then {name} looked at the goat, dripping and grinning, and had the very best idea of the whole summer. “Wilma! Your splashes are the best ride I’ve ever seen. If you can’t go to the fair, then the fair can come to you!”',
  'So down came the fair to the sand: the balloons, the oompah band, the snorkle-dog stand, the jingly-jangly carousel horses and a hundred floofberry pies, all puffy and purple and steaming. Zibble, zabble, zoo! Everybody squeezed in, and the band played a song about the sea.',
  'Up on Wilma’s back went the goat, the pig, the donkey and seven chickens in a row. Wilma swooshed and swirled and spouted a fountain as tall as the cliff, and everyone slid down her tail and into the warm shallows with a long, loud, happy wheee!',
  'Everyone rode the Wilma Whirl, three times, four times, eleven times more. Even the grumpy gull rode it, holding on to his hat with one wing. He climbed off, dripping. He fluffed his feathers. He looked at nobody. And he said, “Again.”',
  'And Wilma? She had never felt so happy in all her splashy life, being just exactly what she was: a whale, big and loud and wonderful, with no legs at all, and the very best ride at the whole Fizzlewick Fair. With a floofberry pie on her nose, balanced perfectly.',
];

export default {
  id: 'whale-who-wanted-legs',
  title: 'The Whale Who Wanted Legs',
  mood: 'daytime',
  genre: 'funny',
  voice: 'nonsense-bounce',
  touches: ['silly-food', 'oops-to-wow'],
  blurb:
    'Wilma the whale never does anything halfway, so when she wants legs to visit the Fizzlewick Fair, the stilts go sproing, the skates go zoom and the wagon goes SPLOOSH. Then {name} sees what that splash can do.',
  lesson: 'The things that make you you might be exactly what everyone loves best.',
  artStyle:
    'Wildly bouncy seaside nonsense art in bold flat poster colors and loose, wobbly ink lines, with curly waves and spiral clouds: a turquoise bay, a sandy beach, a cliff-top fair with a Ferris wheel, striped tents, bunting and a carousel. Wilma is an enormous, round, cornflower-blue whale with a pale belly, freckles, a joyful grin and a spout like a fountain; a scruffy grey gull in a tiny ticket-taker’s hat with a permanently unimpressed face; a goat, a pink pig, a donkey and seven speckled chickens. Fair foods with nonsense shapes: puffy purple floofberry pies and curly snorkle-dogs. Big hand-lettered SPROING, ZOOM and SPLOOSH. Joyful chaos, never scary.',
  scenes: [
    'Wilma in the bay gazing up at the cliff-top fair with its Ferris wheel.',
    'Wilma booming a wish for wiggly legs to {name} on the beach.',
    'Candy-striped stilts flying off into the sea with a SPROING.',
    'Red roller skates zooming up the cliff, landing on the Ferris wheel.',
    'A wagon rolling backwards down the beach into the bay. SPLOOSH!',
    'Wilma’s giant sigh blowing the hat off the ticket-taking gull.',
    'A huge curly wave; the goat surfing on the wagon lid shouting “AGAIN!”',
    '{name} pointing from the wave to Wilma, a big idea glowing.',
    'The fair coming down to the sand: balloons, band, pies and carousel horses.',
    'Goat, pig, donkey and chickens sliding down Wilma’s tail into the shallows.',
    'The grumpy gull, dripping, holding his hat, saying “Again.”',
    'Happy Wilma with a floofberry pie balanced on her nose.',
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
      ask: 'What fair treat does {name} promise Wilma: a puffy floofberry pie, or a curly snorkle-dog?',
      options: [
        {
          icon: '🥧',
          label: 'Floofberry pie',
          line: '“A floofberry pie!” sighs Wilma. “Puffy and purple!”',
        },
        {
          icon: '🌭',
          label: 'Snorkle-dog',
          line: '“A snorkle-dog!” sighs Wilma. “Curly and crunchy!”',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} bring down from the fair first: the balloons, or the oompah band?',
      options: [
        {
          icon: '🎈',
          label: 'The balloons',
          line: '{name} ties a hundred balloons to Wilma’s tail.',
        },
        {
          icon: '🎺',
          label: 'The oompah band',
          line: '{name} leads the oompah band down to the sand. Oompah!',
        },
      ],
    },
  ],
} satisfies StarterStory;
