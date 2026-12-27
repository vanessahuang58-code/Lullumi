import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Red, red, red!',
  'Dumplings. Fold!',
  'Sniff, sniff. ACHOO!',
  'Flour everywhere!',
  'No sweeping today!',
  'Oh no, more flour!',
  'Knock, knock!',
  '{name} has an idea.',
  'Roll, roll, roll!',
  'Happy New Year!',
  'A lucky coin!',
  'Achoo! Ha ha!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Lunar New Year, the start of a new year! {name} and Lumi are at Mei’s house. There are red lanterns everywhere, because red means good luck.',
  'Mei’s grandma is called Nainai. She shows {name} how to put yummy food inside dough and fold it up. That’s a dumpling!',
  'Lumi sniffs the big bag of flour. It tickles! ACHOO! A white cloud of flour puffs up.',
  'The flour comes down on everything. It’s on the lanterns, the cat and Grandpa! It’s all white!',
  'Mei gets a broom. “No sweeping today!” says Nainai. “If we sweep on New Year’s Day, we sweep out our good luck too!”',
  'Lumi shakes to get clean. Oh no! The flour flies off Lumi and lands all over the floor!',
  'Knock, knock! The family is here for the party! And the house is still a mess. How can they clean it with no broom?',
  '{name} looks at the table. The flour is sticking to the soft dumpling dough! That gives {name} an idea.',
  'Everyone takes a ball of dough and rolls it on the floor. The flour sticks to the dough. Roll, roll, roll! Now the floor is clean!',
  'They open the door. “Xin nian kuai le!” everyone says. That means “Happy New Year!”',
  'They eat fresh dumplings from the pot. One dumpling has a coin hidden inside. Lumi finds it! That means good luck all year.',
  'Lumi sniffs the flour bag again. Achoo! It’s just a tiny puff this time. Everyone laughs!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Lunar New Year! Mei’s home is full of red lanterns and red paper, because red means good luck.',
  'Mei’s grandma, Nainai, shows {name} how to fold dumplings so they look like little gold purses.',
  'Lumi sniffs the big bag of flour. Sniff, sniff… ACHOO! A great white cloud puffs up. What a mess!',
  'Flour lands on the lanterns, the cat and Grandpa’s glasses. Everything is white! It looks like it snowed inside!',
  'Mei grabs a broom. “Not today!” says Nainai. “If we sweep on New Year’s Day, we sweep away the good luck!”',
  'Lumi shakes off the flour, and it flies everywhere. Now there are floury footprints all over the house!',
  'Knock, knock! Bang, bang! Drums boom outside. The aunties and uncles are coming! How can they clean up without a broom?',
  'Then {name} notices something. The flour on the table sticks to the soft dumpling dough! That gives {name} an idea.',
  'Everyone rolls big balls of dough over the floor like a game. Roll, roll, roll. The flour sticks to the dough, and soon the floor is clean. No broom needed!',
  'The door opens. “Xin nian kuai le!” everyone says. That means “Happy New Year!” The children get red envelopes.',
  'They cook a fresh pot of dumplings. They eat the dumplings together. One has a coin hidden inside, and Lumi finds it! That means a lucky year.',
  'Then Lumi sniffs the flour bag again. Achoo! Just a tiny puff this time. Everyone laughs. Happy New Year, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Lunar New Year, and Mei’s home is bright with red lanterns and red paper. “Red means good luck,” says Mei. On the door hangs the word for luck, upside down, which means “luck has arrived!”',
  'In the kitchen, Mei’s grandma, Nainai, is making dumplings. She shows {name} and Lumi how to fold them so they look like little gold purses, for a rich and happy year.',
  'Lumi leans over the big bag of flour and sniffs. Sniff, sniff, sniff… ACHOO! A huge white cloud puffs up to the ceiling.',
  'The flour floats down on everything: the red lanterns, the sleepy cat, the fruit bowl and Grandpa’s glasses. The whole kitchen looks like it has snowed!',
  'Mei grabs a broom. “Not today!” says Nainai. “On New Year’s Day we don’t sweep. If we do, we might sweep all our good luck right out the door!”',
  'Lumi tries to help by giving a big shake. Fwoomp! The flour flies even farther. Now there are floury paw prints in every single room!',
  'Then, boom, boom, boom! Drums sound outside, and someone knocks at the door. The aunties, uncles and cousins have come to visit!',
  'Then {name} notices a small thing. On the table, all the loose flour has stuck to the soft, squishy dumpling dough. “The dough picks up the flour!”',
  'So everyone rolls big balls of dough across the floor, like a game. Roll, roll, roll! The flour sticks, the floor gets clean, and nobody sweeps away any luck.',
  'The door swings open. “Xin nian kuai le!” everyone cheers, which means “Happy New Year!” The grown-ups give the children red envelopes for good luck.',
  'They eat dumplings around the big table. Nainai has hidden a coin in one of them. Crunch! Lumi finds it. “A lucky year for Lumi!” laughs Mei.',
  'After lunch, Lumi sniffs the flour bag one more time. Everyone holds their breath. Achoo! Just a teeny puff. “Happy New Year, {name}!” says Mei.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Lunar New Year, the biggest celebration of the year in China, and Mei’s home glows with red lanterns and red paper. “Red means good luck,” Mei explains. On the front door hangs the word for luck, fu, turned upside down. “Upside down sounds like ‘arrived’,” she says. “So luck has arrived!”',
  'In the kitchen, Mei’s grandma, Nainai, is making dumplings for New Year’s Day. She shows {name} and Lumi how to pinch and fold each one so it looks like a little gold purse, which means a happy, plentiful year ahead.',
  'Lumi leans over the big paper bag of flour to see what’s inside. Sniff, sniff, sniff… Lumi’s nose begins to twitch… ACHOO! An enormous white cloud bursts up to the ceiling.',
  'The flour drifts down slowly, like snow, onto everything: the red lanterns, the sleeping cat, the oranges in the fruit bowl and Grandpa’s round glasses. The whole kitchen is white!',
  'Mei runs to get the broom. “Wait! Not today!” says Nainai, holding up her hands. “On New Year’s Day, we don’t sweep. If we do, we might sweep all of our good luck right out the door!”',
  'Lumi wants to help, so Lumi gives a big, fluffy shake. Fwoomp! The flour flies even farther. Now there are floury paw prints across the hall, up the stairs and all around the sofa.',
  'Then, boom, boom, boom! Drums are beating in the street, where a lion dance is going by, and there’s a knock at the door. The aunties, uncles and cousins have come to visit!',
  'Then {name} notices something small. On the table, the loose flour has stuck all over the soft, squishy ball of spare dumpling dough. “Look!” says {name}. “The dough picks up the flour!”',
  'So everyone grabs a ball of dough and rolls it across the floor like a game. Roll, roll, roll! The flour sticks, the floor gets clean, and not one bit of luck is swept away.',
  'The door swings open. “Xin nian kuai le!” everyone cheers. That means “Happy New Year!” The grown-ups hand the children red envelopes with a little money inside, for good luck.',
  'Then everyone sits around the big round table to eat. Nainai has hidden a clean coin inside one dumpling. Crunch! Lumi finds it. “Lumi will have a lucky year!” laughs Mei.',
  'After lunch, Lumi wanders past the flour bag and sniffs it, just once. Everyone freezes. Achoo! Only a teeny, tiny puff floats up. Everyone laughs. “Happy New Year, {name}!” says Mei.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s Lunar New Year, the biggest celebration of the year in China, and Mei’s home glows with red lanterns, red paper cuttings and red couplets on either side of the door. “Red means good luck,” Mei explains. In the middle of the door hangs the word fu, which means luck, turned upside down. “Upside down sounds like ‘arrived’ in Chinese,” she says. “So luck has arrived!”',
  'In the kitchen, Mei’s grandma, Nainai, is making dumplings for New Year’s Day, the way her own grandma taught her. She shows {name} and Lumi how to pinch and fold each one so it looks like a little gold purse from long ago, which means a happy, plentiful year ahead.',
  'Lumi leans right over the big paper bag of flour to see what’s inside. Sniff, sniff, sniff… Lumi’s nose begins to twitch, and twitch, and twitch… ACHOO! An enormous white cloud bursts up to the ceiling.',
  'The flour drifts down slowly, like snowflakes, onto everything: the red lanterns, the sleeping cat, the shiny oranges in the fruit bowl and Grandpa’s round glasses. Grandpa blinks. The whole kitchen is white, and so are Mei and {name}!',
  'Mei runs to get the broom. “Wait! Not today!” says Nainai, holding up her floury hands. “Before New Year we clean the whole house. But on New Year’s Day, we don’t sweep. If we do, we might sweep all of our good luck right out the door!”',
  'Lumi wants to help, so Lumi gives a big, fluffy, wiggly shake. Fwoomp! The flour flies even farther. Now there are floury paw prints across the hall, up the stairs, around the sofa and even on top of the piano.',
  'Then, boom, boom, boom! Drums are beating in the street, where a lion dance is weaving past the houses, and there’s a knock at the door. The aunties, uncles and cousins have arrived for the New Year visit!',
  'Then {name} notices one small thing. On the table, all the loose flour has stuck to the soft, squishy ball of spare dumpling dough, so that the table underneath is clean. “Look!” says {name}. “The dough picks up the flour!”',
  'So everyone grabs a ball of dough and rolls it across the floor like a game. Roll, roll, roll! Grandpa rolls one round the sofa, and Mei rolls one up the stairs. The flour sticks, the floor gets clean, and not one speck of luck is swept away.',
  'The door swings open. “Xin nian kuai le!” everyone cheers. That means “Happy New Year!” The children bow and wish the grown-ups good health, and the grown-ups hand them red envelopes with a little money inside, for luck in the year ahead.',
  'Then everyone squeezes around the big round table to eat. Nainai has hidden one clean, shiny coin inside a single dumpling, and whoever finds it will have a lucky year. Crunch! Lumi finds it. “Lumi will have the luckiest year of all!” laughs Mei.',
  'After lunch, Lumi wanders past the flour bag and sniffs it, just once. The whole family freezes, holding their breath. Achoo! Only a teeny, tiny puff floats up, like one small snowflake. Everyone laughs until they cry. “Happy New Year, {name}!” says Mei.',
];

export default {
  id: 'new-year-mess-nobody-could-sweep',
  title: 'The New Year Mess Nobody Could Sweep',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'It’s Lunar New Year at Mei’s house in China, and Lumi has just sneezed flour over everything. But on New Year’s Day, nobody is allowed to sweep, or the good luck gets swept away!',
  lesson:
    'Every tradition has a reason behind it, and a clever idea can keep the rules and fix the mess too.',
  artStyle:
    'Bright, funny, warm picture-book art with rich color: a cozy Chinese family home at Lunar New Year with red lanterns, red paper cuttings, couplets by the door and an upside-down fu sign, a busy kitchen table of folded dumplings, a huge comic cloud of white flour, everything dusted white like snow, a grandma with floury hands, a grandpa with floury round glasses, a lion dance passing in the street outside, red envelopes, a big round family table. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Mei’s home with red lanterns and an upside-down fu sign on the door.',
    'Nainai showing the child how to fold dumplings like little gold purses.',
    'Lumi sneezing into the flour bag; a huge white cloud.',
    'Flour on the lanterns, the cat and Grandpa’s glasses.',
    'Nainai stopping Mei from sweeping with the broom.',
    'Lumi shaking; floury paw prints everywhere.',
    'A lion dance outside; a knock at the door.',
    'The child pointing at flour stuck on the dumpling dough.',
    'Everyone rolling dough balls across the floor.',
    'Aunties and uncles at the door; red envelopes.',
    'The family table; Lumi finding the lucky coin.',
    'Lumi’s tiny sneeze; everyone laughing.',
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
      ask: 'How should {name} fold a dumpling: like a little gold purse, or like a half moon?',
      options: [
        {
          icon: '💰',
          label: 'A gold purse',
          line: '{name} pinches a little gold purse. “For a happy year!” says Nainai.',
        },
        {
          icon: '🌙',
          label: 'A half moon',
          line: '{name} folds a little half moon. “Beautiful!” says Nainai.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} try to clear the flour without a broom: wave a fan, or blow very hard?',
      options: [
        {
          icon: '🪭',
          label: 'Wave a fan',
          line: '{name} waves a paper fan. Whoosh! But the flour just floats back down.',
        },
        {
          icon: '💨',
          label: 'Blow very hard',
          line: '{name} blows as hard as a dragon. Whoosh! But the flour just floats back down.',
        },
      ],
    },
  ],
} satisfies StarterStory;
