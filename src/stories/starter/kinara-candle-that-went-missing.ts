import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Happy Kwanzaa!',
  'Seven candles.',
  'One is missing!',
  'Look, look!',
  'Not here!',
  'Busy, busy!',
  'Oh no!',
  '{name} sees red scribbles.',
  'A candle crayon!',
  'Light! Glow!',
  'Feast! Dance!',
  'A red picture of Lumi!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Kwanzaa! For seven days, Zuri’s family gets together. They celebrate their African American family and their history.',
  'Zuri shows {name} seven candles in a holder, on a woven mat. They are red, black and green. Each night, the family lights one more.',
  'Tonight they need to light the next red candle. Zuri goes to get it. But it’s gone!',
  'They look for the candle. They look under the mat. They look in the fruit bowl. It isn’t there!',
  'Lumi looks inside the big cup, and then sniffs under the sofa. Achoo! Lots of dust, but no candle!',
  'Aunties and uncles come in with food for the big dinner. Now everyone helps to look.',
  '“The dinner is starting,” says Zuri sadly. “And we can’t light tonight’s candle!”',
  'Then {name} sees Zuri’s little brother, Jabari. He has made a picture, with red lines all over it. What did he draw with?',
  'It was the red candle! Candles are made of wax, just like crayons. Jabari thought it was a crayon! It’s a bit shorter now, but it still works.',
  'They light the candles. “Kuumba!” everyone says. That means making new things. Jabari made a new picture, so he did kuumba too!',
  'Then they have a big dinner, with drums and dancing!',
  'Jabari has a present for Lumi. It’s a drawing of Lumi, made with the red candle!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Kwanzaa! For seven days, Zuri’s family celebrates African American family, community and culture.',
  'Zuri shows {name} the kinara, a candle holder with seven candles: three red, one black and three green. Each night, they light one more.',
  'Tonight is the sixth night, and there’s a big feast. Zuri goes to get the next red candle. But it’s missing!',
  'They look under the woven mat. They look in the fruit bowl, between the ears of corn. No candle!',
  'Lumi peeks into the big unity cup and sniffs under the sofa. Achoo! Still no candle.',
  'The aunties, uncles and cousins arrive with dishes of food. Everyone helps search. Now Grandma has lost her glasses too!',
  '“The feast is starting, and we can’t light tonight’s candle,” says Zuri sadly.',
  'Then {name} notices something. Zuri’s little brother, Jabari, is holding a card for Grandma, covered in waxy red scribbles!',
  'Jabari used the red candle as a crayon to make a homemade gift! It’s a bit shorter, but it still works. “That’s Kuumba,” laughs Grandma. “Being creative!”',
  'They light the candles. “Habari gani?” asks Zuri. That means “What’s the news?” Everyone answers, “Kuumba!”',
  'Then there’s a big feast, with drums, dancing and stories about the family’s great-great-grandparents.',
  'Jabari gives Lumi a gift too: a red, waxy drawing of Lumi! Lumi loves it. And Grandma finds her glasses, on her head. Happy Kwanzaa, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Kwanzaa! From December 26 to January 1, Zuri’s family celebrates African American family, community and culture, with a special idea to think about each day.',
  'Zuri shows {name} the kinara, a wooden candle holder with seven candles: three red, one black in the middle and three green. “Every night, we light one more candle,” she says, “and each one stands for one of the seven principles.”',
  'Tonight is the sixth night, and there’s going to be a big feast called the karamu. Zuri goes to get the next red candle from the box. But it’s missing!',
  'They look under the woven straw mat. They look in the fruit bowl, between the ears of corn, one for each child in the family. No candle anywhere!',
  'Lumi peeks into the big wooden unity cup and sniffs all along under the sofa. Achoo! Lots of dust bunnies, but still no candle.',
  'Then the doorbell rings, and the aunties, uncles and cousins arrive with dishes of food. Everybody joins the search. And now Grandma has lost her glasses too!',
  '“The feast is about to start,” says Zuri sadly, “and we can’t light tonight’s candle. It’s for Kuumba, my favorite one.”',
  'Then {name} notices something small. Zuri’s little brother, Jabari, is holding a homemade card for Grandma, and it’s covered in waxy red scribbles!',
  'Jabari had been using the red candle as a crayon, to make a gift! It’s a bit shorter now, but it still works. “Kuumba means creativity,” laughs Grandma, “and Jabari was being very creative!”',
  'They light the candles, one, two, three, four, five, six. “Habari gani?” asks Zuri, which is Swahili for “What’s the news?” Everyone answers together, “Kuumba!”',
  'Then the karamu feast begins: gumbo, cornbread, greens and spicy jollof rice. There are drums and dancing, and Grandpa tells stories about the family’s great-great-grandparents.',
  'At the end, Jabari gives Lumi a gift too: a red, waxy drawing of Lumi! Lumi loves it. And Grandma finds her glasses, on top of her head. Happy Kwanzaa, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Kwanzaa! From December 26 to January 1, Zuri’s family celebrates African American family, community and culture, and remembers their roots in Africa. Every day has its own special idea to think about.',
  'Zuri shows {name} the kinara, a carved wooden candle holder with seven candles: three red, one black in the middle and three green. “Every night, we light one more candle,” she says, “and each one stands for one of the seven principles, like unity and working together.”',
  'Tonight is the sixth night, and there’s going to be a big feast called the karamu. Zuri goes to the box to get the next red candle. She looks inside, then looks again. It’s missing!',
  'They look under the woven straw mat called the mkeka. They look in the fruit bowl, between the ears of corn, one for each child in the family. No candle anywhere!',
  'Lumi peeks into the big wooden unity cup and sniffs all along under the sofa. Achoo! Lots of dust bunnies, one lost sock and a marble, but still no candle.',
  'Then the doorbell rings, and the aunties, uncles and cousins arrive carrying dishes of food. Everybody joins the search, lifting cushions and opening drawers. And now Grandma has lost her glasses too!',
  '“The feast is about to start,” says Zuri, flopping into a chair, “and we can’t light tonight’s candle. It’s for Kuumba, and that’s my favorite one.”',
  'Then {name} notices something small. Over in the corner, Zuri’s little brother, Jabari, is proudly holding a homemade card for Grandma, and it’s covered in thick, waxy red scribbles!',
  'Jabari had borrowed the red candle to use as a crayon, to make a gift! It’s a little shorter now, but it still works. “Kuumba means creativity,” laughs Grandma, “and Jabari was being very creative indeed!”',
  'They light the candles, one, two, three, four, five, six, and everyone’s faces glow. “Habari gani?” asks Zuri, which is Swahili for “What’s the news?” Everyone answers together, “Kuumba!”',
  'Then the karamu feast begins: gumbo, cornbread, collard greens and spicy jollof rice. There are drums and dancing, and Grandpa tells stories about the family’s great-great-grandparents, who were brave and strong.',
  'At the end, Jabari gives Lumi a gift too: a red, waxy drawing of Lumi, with an extra-big tail! Lumi loves it. And Grandma finds her glasses, sitting on top of her head. Happy Kwanzaa, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s Kwanzaa! From December 26 to January 1, Zuri’s family celebrates African American family, community and culture, and remembers their roots in Africa. The name comes from Swahili words that mean “first fruits of the harvest,” and every day has its own special idea to think about.',
  'Zuri shows {name} the kinara, a carved wooden candle holder with seven candles: three red, one black in the middle and three green. “Every night, we light one more candle,” she says, “and each one stands for one of the seven principles, like unity, working together and having a purpose.”',
  'Tonight is the sixth night, and there’s going to be a big feast called the karamu, with the whole family. Zuri goes to the box to get the next red candle. She looks inside, then turns the box upside down. It’s missing!',
  'They look under the woven straw mat called the mkeka. They look in the fruit bowl, between the ears of corn, one for each child in the family. They even look in the box of homemade gifts. No candle anywhere!',
  'Lumi peeks into the big wooden unity cup and sniffs all along under the sofa. Achoo! Lots of dust bunnies, one lost sock, a marble and a very old raisin, but still no candle.',
  'Then the doorbell rings, and the aunties, uncles and cousins arrive carrying steaming dishes of food. Everybody joins the search, lifting cushions, opening drawers and checking pockets. And now Grandma has lost her glasses too!',
  '“The feast is about to start,” says Zuri, flopping into a chair with a sigh, “and we can’t light tonight’s candle. It’s for Kuumba, which means creativity, and that’s my favorite one of all.”',
  'Then {name} notices something small. Over in the corner, Zuri’s little brother, Jabari, is proudly holding up a homemade card for Grandma, and it’s covered in thick, waxy red scribbles that shine in the light!',
  'Jabari had borrowed the red candle to use as a crayon, because gifts at Kwanzaa are often handmade! It’s a little shorter now, but it still works perfectly. “Kuumba means creativity,” laughs Grandma, “and Jabari was being very creative indeed!”',
  'They light the candles, one, two, three, four, five, six, and everyone’s faces glow golden. “Habari gani?” asks Zuri, which is Swahili for “What’s the news?” Everyone answers together, “Kuumba!” Then they each share one thing they love to make.',
  'Then the karamu feast begins: gumbo, cornbread, collard greens and spicy jollof rice. There are drums and dancing, and Grandpa tells stories about the family’s great-great-grandparents, who were brave and strong, so that nobody forgets them.',
  'At the end, Jabari gives Lumi a gift too: a red, waxy drawing of Lumi, with an extra-big tail and a smile. Lumi loves it more than anything. And Grandma finds her glasses, sitting on top of her head the whole time. Happy Kwanzaa, {name}!',
];

export default {
  id: 'kinara-candle-that-went-missing',
  title: 'The Kinara Candle That Went Missing',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'It’s Kwanzaa, and every night Zuri’s family lights one more candle on the kinara. But on the night of the big feast, the red candle has vanished!',
  lesson:
    'Creativity is something to celebrate, and family is strongest when everyone works together.',
  artStyle:
    'Warm, joyful picture-book art in rich reds, blacks, greens and golds with patterned textiles: a cozy African American family living room at Kwanzaa, a carved wooden kinara with three red, one black and three red candles on a woven straw mat, ears of corn, a fruit bowl and a wooden unity cup, a big family searching under cushions, a little boy holding a homemade card covered in waxy red scribbles, a glowing family feast with gumbo, cornbread and jollof rice, drums and dancing, a grandma with glasses on her head. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Zuri’s family living room decorated for Kwanzaa.',
    'Zuri showing the child the kinara with seven candles.',
    'Zuri looking in an empty candle box.',
    'Looking under the mat and in the fruit bowl with ears of corn.',
    'Lumi peeking into the unity cup and under the sofa.',
    'The whole family searching; Grandma looking for her glasses.',
    'Zuri sad in a chair.',
    'Little Jabari holding a card covered in red waxy scribbles.',
    'Jabari handing over the shorter candle; Grandma laughing.',
    'Six candles glowing; everyone answering “Kuumba!”',
    'The karamu feast with drums and dancing.',
    'Jabari giving Lumi a waxy drawing; Grandma’s glasses on her head.',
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
      ask: 'What should {name} help put on the woven mat: ears of corn, or a bowl of fruit?',
      options: [
        {
          icon: '🌽',
          label: 'Ears of corn',
          line: '{name} sets out ears of corn, one for each child. It looks just right.',
        },
        {
          icon: '🍎',
          label: 'A bowl of fruit',
          line: '{name} sets out a bowl of fruit, for the harvest. It looks just right.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Where should {name} look next: in the toy box, or in the kitchen?',
      options: [
        {
          icon: '🧸',
          label: 'The toy box',
          line: '{name} digs through the toy box. Blocks and dolls, but no candle.',
        },
        {
          icon: '🍳',
          label: 'The kitchen',
          line: '{name} looks round the kitchen. Pots and pans, but no candle.',
        },
      ],
    },
  ],
} satisfies StarterStory;
