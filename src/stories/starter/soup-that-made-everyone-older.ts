import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Happy New Year!',
  'Bow, bow!',
  'Rice cake soup.',
  'More, please!',
  'Slurp! Slurp!',
  'Five bowls!',
  'So full!',
  '{name} sees the sticks.',
  'Toss! Mo!',
  'Big hug.',
  'Up go the kites!',
  'Half a bowl, please!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi are in Korea with Min-jun. Today is Seollal, the first day of the new year!',
  'The children bow low to Grandma and Grandpa. That is how they say, “Happy New Year! We wish you good luck!”',
  'Then they eat soup with rice cakes in it. “On New Year’s Day, you eat this soup and you turn one year older!” says Grandma.',
  'Min-jun wants to be big like his cousins. If one bowl makes him one year older, what will two bowls do? “More soup, please!”',
  'Slurp! Min-jun eats bowl two. Slurp! He eats bowl three. Lumi has more soup too!',
  '“I had five bowls!” says Min-jun. “I was five, so now I’m ten!” His big cousin laughs. “Ten-year-olds have to wash the dishes!”',
  'Oh dear. Min-jun’s tummy is much too full. So is Lumi’s!',
  'The big cousins are playing a game with sticks. Min-jun thinks he is too little to play. But {name} sees his cousin Ha-eun. She is only three, and she is playing!',
  '“You don’t have to be big,” says Grandpa. “Everyone can play!” So Min-jun throws the sticks. It’s the best throw of all! Hooray!',
  'Grandma hugs him. “Soup is yummy,” she says. “But you grow up by being kind and brave.”',
  'Then they all fly kites on a hill. Min-jun helps little Ha-eun hold her string. That is very kind!',
  'At dinner, there is more soup. “Just half a bowl, please!” says Min-jun. His tummy is still full!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Seollal, the Lunar New Year in Korea! Min-jun’s family wears bright, beautiful clothes called hanbok.',
  'The children bow low to Grandma and Grandpa and wish them lots of luck. This bow is called sebae.',
  'Then it’s time for rice cake soup. “Eat a bowl on New Year,” says Grandma, “and you’re one year older!”',
  'Min-jun’s eyes go wide. The big cousins say he’s too little for their stick game. If one bowl makes him one year older, what will more bowls do? “More soup, please!”',
  'He eats a second bowl, then a third. Slurp, slurp! Lumi has another bowl too.',
  '“Five bowls!” says Min-jun. “I was five, so now I’m ten!” His cousin laughs. “Ten-year-olds wash the dishes!”',
  'Uh-oh. Min-jun’s tummy is as round as a drum, and so is Lumi’s. Nobody can eat one more bite. That’s a lot of soup!',
  'The cousins start the stick game. Then {name} notices something. Little cousin Ha-eun is only three, and she is tossing the sticks too!',
  '“The game is called yut, and yut is for everyone!” says Grandpa. Min-jun tosses the four sticks. Mo! The best throw of all!',
  'Grandma smiles. “Soup makes the number bigger. Being kind and brave is how you really grow.”',
  'In the afternoon, everyone flies kites on the hill. Min-jun helps Ha-eun hold her string.',
  'At dinner, Grandma offers more soup. Min-jun’s tummy is still full. “Just half a bowl,” he says. “I’ll be six and a half!” Happy New Year, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Seollal, the Lunar New Year in Korea! Min-jun’s whole family has come together, and everyone is wearing hanbok, the beautiful traditional clothes with flowing skirts and bright, striped sleeves.',
  'First, the children kneel and bow low to Grandma and Grandpa. This New Year bow is called sebae. “Saehae bok mani badeuseyo!” they say, which means “Have lots of luck in the new year!”',
  'Then it’s time for tteokguk, a warm soup full of round, flat rice cakes that look like coins. “In Korea, eating a bowl on New Year makes you one year older,” says Grandma.',
  'Min-jun’s eyes go wide. The big cousins keep saying he’s too little to play yut, their stick game. “More soup, please!” he says. “I want to be big!”',
  'He gobbles a second bowl, then a third. Slurp, slurp, slurp! Lumi holds out a bowl too. Slurp! {name} counts on both hands.',
  '“Five bowls!” cheers Min-jun. “Now I’m ten years old!” His big cousin grins. “Great! Ten-year-olds wash all the dishes. And do homework!”',
  'Uh-oh. Min-jun’s tummy is as round as a drum, and so is Lumi’s. They flop down on the warm floor. Nobody could eat even one more rice cake.',
  'Then {name} notices something small. Out in the yard, little cousin Ha-eun, who is only three, is tossing the four wooden game sticks, and Grandpa is cheering!',
  '“Yut is for every age!” says Grandpa. “Old and young play on the same team.” So Min-jun throws the four sticks. Clack! They all land the same way. Mo! The best throw of all!',
  'Grandma gives Min-jun a hug. “Soup can only make the number bigger,” she says. “You grow up for real by being kind and brave and helping others.”',
  'In the afternoon, everyone flies kites on the windy hill. Min-jun helps Ha-eun hold her string, and her little kite dances high in the cold blue sky.',
  'At dinner, Grandma offers more tteokguk. Min-jun thinks very hard. “Just half a bowl, please,” he says. “Then I’ll be six and a half!” Happy New Year, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Seollal, the Lunar New Year in Korea, and Min-jun’s whole family has come home to Grandma and Grandpa’s house. Everyone is wearing hanbok, beautiful traditional clothes with flowing skirts, wide sleeves and bright rainbow stripes.',
  'First, the children kneel and bow all the way down to Grandma and Grandpa. This special New Year bow is called sebae. “Saehae bok mani badeuseyo!” they say, which means “Receive lots of luck in the new year!” The grandparents give them small gifts and wise words.',
  'Then it’s time for breakfast: tteokguk, a warm soup full of thin rice cakes sliced into ovals, like coins. “In Korea, eating a bowl of tteokguk on New Year’s Day means you are one year older,” says Grandma.',
  'Min-jun’s eyes go as wide as the rice cakes. All morning, the big cousins have said he is too little to play yut, the New Year stick game. “More soup, please!” he says. “I want to be big right now!”',
  'He gobbles a second bowl, then a third. Slurp, slurp, slurp! Lumi holds out a bowl as well, and Grandma, smiling, fills it up. Slurp! {name} counts the bowls on both hands.',
  '“Five bowls!” cheers Min-jun, waving his spoon. “That makes me ten years old!” His big cousin grins. “Wonderful! Ten-year-olds wash all the dishes. And they do homework. Lots of homework!”',
  'Uh-oh. Min-jun’s tummy is as round as a drum, and so is Lumi’s. They flop down on the warm heated floor, groaning. Nobody could eat one more rice cake, not even a tiny one.',
  'Then {name} notices something small through the window. Out in the yard, little cousin Ha-eun, who is only three, is tossing the four wooden yut sticks onto a blanket, and Grandpa is cheering for her!',
  '“Yut is for every age!” calls Grandpa. “Young and old play on the same team.” So Min-jun throws the four sticks high. Clack, clack! They all land the same way up. “Mo!” everyone shouts. The very best throw!',
  'Afterward, Grandma gives Min-jun a squeeze. “Soup can only change the number,” she says gently. “You grow up for real by being kind, being brave and helping others. And you already do that.”',
  'In the afternoon, everyone climbs the windy hill to fly kites. Min-jun shows Ha-eun how to hold her string, and her little kite dances up into the cold blue sky beside his.',
  'At dinner, Grandma offers another bowl of tteokguk. Min-jun thinks very, very hard. “Just half a bowl, please,” he says. “Then I’ll only be six and a half.” Everyone laughs. Happy New Year, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s Seollal, the Lunar New Year in Korea, and Min-jun’s whole family has traveled home to Grandma and Grandpa’s house in the countryside. Everyone is wearing hanbok, beautiful traditional clothes with flowing skirts, wide sleeves and jackets striped like rainbows. Min-jun spins round to make his sleeves fly.',
  'First, the children kneel and bow all the way down to the floor in front of Grandma and Grandpa. This special New Year bow is called sebae. “Saehae bok mani badeuseyo!” they say, which means “Receive lots of luck in the new year!” The grandparents give them small envelopes and some wise words for the year ahead.',
  'Then it’s time for breakfast: tteokguk, a warm, cloudy soup full of thin rice cakes sliced into ovals, so they look like old coins. “In Korea, we say that eating a bowl of tteokguk on New Year’s Day makes you one year older,” says Grandma, ladling out the bowls.',
  'Min-jun’s eyes go as wide as the rice cakes. All morning, the big cousins have said he is too little to play yut, the New Year stick game. He looks at his bowl, then at the pot. “More soup, please!” he says. “I want to be big right now!”',
  'He gobbles a second bowl, then a third. Slurp, slurp, slurp! Lumi holds out an empty bowl as well, and Grandma, trying not to laugh, fills it up. Slurp! {name} keeps count, holding up one finger for every bowl.',
  '“Five bowls!” cheers Min-jun, waving his spoon in the air. “That makes me ten years old!” His big cousin grins a cheeky grin. “Wonderful! Ten-year-olds wash all the dishes. And they do homework. Lots and lots of homework!”',
  'Uh-oh. Min-jun’s tummy is as round as a drum, and so is Lumi’s. They flop down side by side on the warm heated floor, groaning softly. Nobody could eat one more rice cake, not even a tiny crumb of one.',
  'Then {name} notices a small thing through the window. Out in the yard, little cousin Ha-eun, who is only three, is tossing the four wooden yut sticks onto a blanket, and Grandpa is clapping and cheering for her!',
  '“Yut is for every age!” calls Grandpa. “Young and old play on the same team.” So Min-jun runs outside and throws the four sticks as high as he can. Clack, clack! They all land the same way up. “Mo!” everyone shouts. That’s the very best throw, and it means another turn!',
  'Afterward, Grandma gives Min-jun a squeeze. “Soup can only change the number,” she says gently. “You grow up for real by being kind, being brave and helping the people around you. And you do that already, every single day.”',
  'In the afternoon, everyone climbs the windy hill behind the house to fly kites, a Seollal favorite. Min-jun kneels beside Ha-eun and shows her how to hold her string, and soon her little kite is dancing up into the cold blue sky beside his.',
  'At dinner, Grandma offers everyone another bowl of tteokguk. Min-jun looks at it and thinks very, very hard. “Just half a bowl, please,” he says. “Then I’ll only be six and a half.” Everyone laughs, Lumi loudest of all. Happy New Year, {name}!',
];

export default {
  id: 'soup-that-made-everyone-older',
  title: 'The Soup That Made Everyone a Year Older',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'On Seollal, Korean New Year, a bowl of rice cake soup makes you a year older. Min-jun wants to be big enough to play with his cousins, so he asks for more soup. And more. And more!',
  lesson: 'You don’t grow up all at once; you grow by being kind and brave, a little every day.',
  artStyle:
    'Warm, funny, colorful picture-book art: a Korean countryside home at Lunar New Year with paper doors and a warm wooden floor, a family in bright hanbok with rainbow-striped sleeves, children bowing to smiling grandparents, steaming bowls of rice cake soup with oval rice cakes, a boy with a comically round full tummy, four wooden yut sticks tossed on a blanket in a frosty yard, kites flying over a windy hill in a cold blue sky. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Min-jun’s family in bright hanbok at Grandma and Grandpa’s house.',
    'The children bowing low to the grandparents.',
    'Grandma ladling rice cake soup into bowls.',
    'Min-jun holding out his bowl for more.',
    'Min-jun and Lumi slurping; the child counting bowls on fingers.',
    'Five empty bowls; the big cousin grinning with a dish brush.',
    'Min-jun and Lumi flopped on the floor with round tummies.',
    'Little Ha-eun tossing yut sticks in the yard; Grandpa cheering.',
    'Min-jun throwing the four sticks high: Mo!',
    'Grandma hugging Min-jun.',
    'Kites over the windy hill; Min-jun helping Ha-eun.',
    'Min-jun asking for half a bowl; everyone laughing.',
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
      ask: 'What New Year wish should {name} give Grandma and Grandpa: lots of luck, or good health?',
      options: [
        {
          icon: '🍀',
          label: 'Lots of luck',
          line: '{name} bows and wishes them lots of luck. Grandpa beams.',
        },
        {
          icon: '💪',
          label: 'Good health',
          line: '{name} bows and wishes them good health. Grandma beams.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help two very full tummies: a slow walk, or a gentle tummy rub?',
      options: [
        {
          icon: '🚶',
          label: 'A slow walk',
          line: '{name} takes them for a slow walk to the window. Ahh, that’s better.',
        },
        {
          icon: '🤲',
          label: 'A tummy rub',
          line: '{name} gives two round tummies a gentle rub. Ahh, that’s better.',
        },
      ],
    },
  ],
} satisfies StarterStory;
