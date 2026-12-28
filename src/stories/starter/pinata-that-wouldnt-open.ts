import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Candles! Singing!',
  'Knock, knock. Come in!',
  'A big star piñata.',
  'Bonk! No candy.',
  'Bonk, bonk! Still no.',
  'Everyone is tired.',
  'Oh, Diego.',
  '{name} sees a gold ribbon.',
  'Pull! Candy rain!',
  'Yum! Warm punch.',
  'Gentle wins.',
  'Lumi is a star!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi visit Diego in Mexico. It’s almost Christmas. At night, the neighbors walk down the street with candles and sing. It’s called a procession.',
  'They knock on doors and ask to come in. It’s part of the song! At the last house, Diego’s grandma opens the door. “Come in!”',
  'There’s a big paper star in the yard. It’s a piñata, and it’s full of candy! You hit it with a stick to get the candy out.',
  'Diego hits it. Bonk! It swings up high. But no candy comes out.',
  'Everyone tries. Bonk, bonk, bonk! The star just spins.',
  'They try for a long time. Now everyone is tired. But the star is still closed.',
  '“We’ll never get the candy,” says Diego. He sits down.',
  '{name} looks under the star. It has lots of pink ribbons. But one ribbon is gold!',
  '{name} pulls the gold ribbon. Pop! A little door opens! Candy and oranges fall down like rain!',
  'Everyone shares the candy. They have a warm fruit drink too.',
  '“You don’t always have to hit hard,” says Grandma. “Sometimes a little pull is best.”',
  'Then Lumi puts the empty star on like a hat and walks around in it! Everyone cheers.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Mexico, on the nine nights before Christmas, people celebrate Las Posadas. Diego’s neighbors walk down the street with candles, singing.',
  'They knock on doors and sing a song asking for a place to stay, just like Mary and Joseph long ago. At the last house, Abuela opens the door. “Come in!”',
  'In the yard hangs a giant star piñata with seven points and long paper streamers. Abuela made it herself. Diego puts on a blindfold and holds the stick.',
  'Bonk! Diego hits the piñata. It swings way up high… and nothing falls out.',
  'Everyone takes a turn: the cousins, Tío and even Abuelo. Bonk, bonk, bonk! Tío pulls the rope so the star bobs up and down. It just spins.',
  'The warm fruit punch is cooling down. The little ones are yawning. And the star is still in one piece.',
  '“We’ll never get the candy,” sighs Diego, sitting down on the step.',
  'Then {name} notices something small. Hidden in the streamers under the star, one ribbon is gold, not pink.',
  '{name} gives the gold ribbon a gentle pull. Pop! A little door opens, and candy, oranges and peanuts rain down!',
  '“It’s a secret door for the little ones!” laughs Abuela. Everyone shares the treats and sips warm punch with cinnamon.',
  '“Sometimes a gentle pull works better than a big swing,” says Abuela with a wink.',
  'Then Lumi pokes a head into the empty piñata and trots around the yard wearing a star. Everyone cheers!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Mexico, on the nine nights before Christmas, people celebrate Las Posadas. Every evening, Diego’s neighbors walk down the street together, holding little candles and singing.',
  'They knock on doors and sing a song asking for a place to stay, remembering Mary and Joseph’s long journey. At the last house, Abuela flings open the door and sings back, “Come in!”',
  'In the yard hangs a giant star piñata with seven bright points and long paper streamers. Abuela made it herself, with lots and lots of paper. Diego puts on a blindfold and holds the stick.',
  'Bonk! Diego hits the piñata. It swings way up high, spins around three times… and not one piece of candy falls out.',
  'Everyone takes a turn: the cousins, Tío and even Abuelo. Bonk, bonk, bonk! Tío pulls the rope so the star bobs up and down, and the kids sing, “Dale, dale, dale!” It just keeps spinning.',
  'The warm fruit punch is cooling down. The little ones are yawning. And the star is still in one perfect piece. “Abuela, did you make it out of rocks?” asks a cousin.',
  '“We’ll never get the candy,” sighs Diego, sitting down on the step with the stick across his knees.',
  'Then {name} notices something small. Hidden in the streamers under the star, one ribbon is shiny gold, not pink like all the others.',
  '{name} gives the gold ribbon a gentle pull. Pop! A little door opens in the bottom of the star, and candy, oranges, peanuts and sugar cane rain down!',
  '“It’s a secret door for the little ones!” laughs Abuela. Everyone shares the treats and sips warm ponche, a fruit punch with cinnamon and guava.',
  '“Sometimes,” says Abuela with a wink, “a gentle pull works better than a big swing.” Diego grins with his cheeks full of candy.',
  'Then Lumi pokes a head into the empty piñata, gets stuck, and trots proudly around the yard wearing a big star. Everyone cheers for the littlest star of Las Posadas!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Mexico, on the nine nights before Christmas, people celebrate Las Posadas. Every evening, Diego’s neighbors walk down the street together, holding little candles in paper cups and singing under the stars.',
  'They knock on doors and sing a song asking for a place to stay, remembering Mary and Joseph’s long journey. People inside sing back that there’s no room. But at the last house, Abuela flings open the door and sings, “Come in!”',
  'In the yard hangs a giant star piñata with seven bright points and long, swishy paper streamers. Abuela made it herself, with lots and lots of layers of paper. Diego puts on a blindfold and holds the stick.',
  'Bonk! Diego hits the piñata. It swings way up high, spins around three times, bumps the lemon tree… and not one piece of candy falls out.',
  'Everyone takes a turn: the cousins, Tío and even Abuelo, who swings so hard his glasses slide down his nose. Bonk, bonk, bonk! Tío pulls the rope so the star bobs up and down, and the kids sing, “Dale, dale, dale!” It just keeps spinning.',
  'The warm fruit punch is cooling down in its big pot. The little ones are yawning. And the star is still in one perfect piece. “Abuela, did you make it out of rocks?” asks a cousin.',
  '“We’ll never get the candy,” sighs Diego, sitting down on the step with the stick across his knees.',
  'Then {name} notices something small. Hidden in the streamers under the star, one ribbon is shiny gold, not pink like all the others. And it has a tiny knot at the end.',
  '{name} gives the gold ribbon a gentle pull. Pop! A little door swings open in the bottom of the star, and candy, oranges, peanuts and sticks of sugar cane rain down onto everyone’s heads!',
  '“It’s a secret door for the little ones!” laughs Abuela. “I forgot to tell you!” Everyone shares the treats and sips warm ponche, a fruit punch with cinnamon, apples and guava.',
  '“Sometimes,” says Abuela with a wink, “a gentle pull works better than a big swing.” Diego grins with his cheeks full of candy, like a happy chipmunk.',
  'Then Lumi pokes a head into the empty piñata to sniff for crumbs, gets stuck, and trots proudly around the yard wearing a big star. Everyone cheers for the littlest star of Las Posadas!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In Mexico, on the nine nights before Christmas, from December 16 to Christmas Eve, people celebrate Las Posadas. Every evening, Diego’s neighbors walk down the street together, holding little candles in paper cups and singing under the stars.',
  'They knock on doors and sing a song asking for a place to stay, remembering Mary and Joseph’s long journey to Bethlehem. People inside sing back that there’s no room. But at the last house, Abuela flings open the door and sings, “Come in, come in!”',
  'In the yard hangs a giant star piñata with seven bright points and long, swishy paper streamers in pink, orange and green. Abuela made it herself, with lots and lots of layers of paper and paste. Diego puts on a blindfold and holds the stick.',
  'Bonk! Diego hits the piñata. It swings way up high, spins around three times, bumps the lemon tree, sends a lemon rolling across the yard… and not one piece of candy falls out.',
  'Everyone takes a turn: the cousins, Tío and even Abuelo, who swings so hard his glasses slide down his nose. Bonk, bonk, bonk! Tío pulls the rope so the star bobs up and down, and the kids sing the piñata song, “Dale, dale, dale!” It just keeps spinning.',
  'The warm fruit punch is cooling down in its big clay pot. The little ones are yawning. And the star is still in one perfect, shiny piece. “Abuela, did you make it out of rocks?” asks a cousin, rubbing a sore arm.',
  '“We’ll never get the candy,” sighs Diego, sitting down on the step with the stick across his knees and the blindfold pushed up on his head.',
  'Then {name} notices something small. Hidden in the streamers under the star, one ribbon is shiny gold, not pink like all the others. And it has a tiny knot at the very end, just right for little fingers.',
  '{name} gives the gold ribbon a gentle pull. Pop! A little door swings open in the bottom of the star, and candy, oranges, peanuts and sticks of sweet sugar cane rain down onto everyone’s heads!',
  '“It’s a secret door for the little ones!” laughs Abuela. “I was so busy cooking, I forgot to tell you!” Everyone shares the treats and sips warm ponche, a fruit punch with cinnamon, apples and guava that smells like the holidays.',
  '“Sometimes,” says Abuela with a wink, “a gentle pull works better than a big swing.” Diego grins with his cheeks so full of candy that he looks like a happy chipmunk.',
  'Then Lumi pokes a head into the empty piñata to sniff for crumbs, gets stuck, and trots proudly around the yard wearing a big seven-pointed star. Everyone cheers for the littlest star of Las Posadas!',
];

export default {
  id: 'pinata-that-wouldnt-open',
  title: 'The Piñata That Wouldn’t Open',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'At Las Posadas in Mexico, Diego’s neighbors sing from door to door with candles. Then everyone swings at Abuela’s giant star piñata, but it just won’t open!',
  lesson: 'Sometimes a gentle, careful try works better than a big, strong one.',
  artStyle:
    'Bright, festive Mexican-inspired picture-book art with warm gouache colors: a Mexican street at evening with neighbors holding candles in paper cups, adobe houses with colorful doors, a courtyard with a lemon tree and string lights, a giant seven-pointed star piñata with long pink, orange and green paper streamers hanging from a rope, a blindfolded boy with a stick, a big clay pot of fruit punch, candy, oranges, peanuts and sugar cane raining down. Joyful, cozy and funny, nothing scary. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Neighbors walking down the street with candles, singing.',
    'Abuela opening the door to the singers.',
    'A giant star piñata in the yard; Diego with a blindfold and stick.',
    'The piñata swinging high after Diego’s hit.',
    'Tío bobbing the piñata on its rope while Abuelo swings.',
    'Yawning little ones and a cooling pot of punch.',
    'Diego sitting on the step with the stick.',
    'One gold ribbon hidden among pink streamers.',
    'Candy, oranges and sugar cane raining from a little door.',
    'Everyone sharing treats and sipping warm punch.',
    'Abuela winking; Diego with cheeks full of candy.',
    'Lumi trotting around wearing the empty star piñata.',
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
      ask: 'What should {name} carry in the procession: a little candle, or a shaker to play along with the song?',
      options: [
        {
          icon: '🕯️',
          label: 'A little candle',
          line: '{name} holds a little candle that glows warm and gold all the way to the yard.',
        },
        {
          icon: '🪇',
          label: 'A shaker',
          line: '{name} shakes along with the song, chick-a-chick, all the way to the yard.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help Diego: try one more big swing, or give the piñata a good shake?',
      options: [
        {
          icon: '🏏',
          label: 'One more swing',
          line: '{name} swings with all that strength. Bonk! The star just spins and spins.',
        },
        {
          icon: '🤲',
          label: 'Shake it',
          line: '{name} shakes the star. Rattle, rattle! Candy is inside, but nothing comes out.',
        },
      ],
    },
  ],
} satisfies StarterStory;
