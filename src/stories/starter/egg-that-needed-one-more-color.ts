import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Spring! Eggs!',
  'Wax lines. Dip!',
  'Oksana’s egg.',
  'Yellow! Orange!',
  'Red! Darker!',
  'All black!',
  'Oh, Oksana.',
  '{name} sees shiny wax.',
  'Warm, wipe… wow!',
  'So many colors!',
  'Pretty eggs.',
  'Yellow paws, Lumi!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi visit Oksana in Ukraine. It’s spring, and families here paint pretty eggs.',
  'First you draw on the egg with wax. Then you dip the egg in color. The color can’t get under the wax!',
  'Oksana makes her first egg with Grandma. She draws a star on it with wax.',
  'Dip! Now the egg is yellow. She draws flowers with more wax. Dip! Now it’s orange. “It needs one more color!” says Oksana.',
  'Dip! Now it’s red. “One more color!” Dip! The egg gets darker and darker.',
  'Now the whole egg is black! She can’t see her star. She can’t see her flowers!',
  '“I ruined it,” says Oksana. She starts to cry.',
  '{name} looks closely. The wax is still on the egg! It’s shiny and bumpy.',
  'Grandma holds the egg near a candle. The wax gets warm and soft, and she wipes it off. Wow!',
  'The colors were hiding under the wax! There’s the star! There are the flowers, yellow and orange and red!',
  '“It’s the prettiest egg of all,” says Grandma.',
  'Lumi stepped in the yellow color. Now there are yellow paw prints all over the floor!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Ukraine, in spring, before Easter, families make pysanky. They’re eggs covered in beautiful patterns of stars, flowers and wheat.',
  'You draw on the egg with warm beeswax, using a little tool like a pen. Then you dip the egg in a color. The wax keeps the color underneath.',
  'Oksana is making her very first pysanka with Babusia, her grandma. She draws a star in wax on the white egg.',
  'Dip in yellow! She draws flowers in wax. Dip in orange! “It needs one more color,” says Oksana.',
  'Dip in red! More wax lines. “Just one more color!” Dip in black! The egg gets darker and darker.',
  'Now the whole egg is black! All her stars and flowers are gone!',
  '“I ruined it,” says Oksana, her eyes filling with tears.',
  'Then {name} notices something small. The black egg isn’t all the same. The wax lines are still there, shiny and bumpy.',
  'Babusia holds the egg near a candle. The wax melts, and she wipes it away with a soft cloth. Wow!',
  'Underneath are all the colors: a white star, yellow flowers, orange swirls and red wheat, all on shiny black!',
  '“Each color was hiding under the wax, waiting,” says Babusia. Oksana’s egg is the most beautiful of all.',
  'And Lumi, who stepped in a little puddle of yellow dye, leaves sunny paw prints all across the kitchen floor!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Ukraine, in spring, before Easter, families make pysanky. They’re eggs covered in beautiful patterns of stars, flowers, wheat and waves, each one different.',
  'You draw on the egg with warm beeswax, using a little tool called a kistka, like a tiny pen. Then you dip the egg in a color. Wherever there’s wax, the color underneath is kept safe.',
  'Oksana is making her very first pysanka with Babusia, her grandma, at the kitchen table. She carefully draws a star in wax on the white egg.',
  'Dip in yellow! She draws little flowers in wax. Dip in orange! “It needs one more color,” says Oksana, very excited.',
  'Dip in red! She draws wheat in wax. “Just one more color!” Dip in black! The egg gets darker and darker with every dip.',
  'Now the whole egg is black, like the night sky! All her stars and flowers have disappeared!',
  '“I ruined it,” says Oksana, her eyes filling with tears. “I added too many colors.”',
  'Then {name} notices something small. The black egg isn’t all the same. In the light, the wax lines are still there, shiny and bumpy, like a secret map.',
  'Babusia holds the egg near a candle. Slowly, the wax melts, and she wipes it away with a soft cloth. Wow!',
  'Underneath are all the colors: a white star, yellow flowers, orange swirls and red wheat, all shining on black, like fireworks at night!',
  '“Each color was hiding under the wax, waiting for its turn,” says Babusia, giving Oksana a hug. Her egg is the most beautiful of all.',
  'And Lumi, who stepped in a little puddle of yellow dye, leaves sunny paw prints all across the kitchen floor. Everyone laughs!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Ukraine, in spring, before Easter, families make pysanky. They’re eggs covered in beautiful patterns of stars, flowers, wheat and waves, and each pattern has a meaning, like hope, sunshine or a good harvest.',
  'You draw on the egg with warm beeswax, using a little tool called a kistka, like a tiny pen. Then you dip the egg in a color. Wherever there’s wax, the color underneath is kept safe, like a secret.',
  'Oksana is making her very first pysanka with Babusia, her grandma, at the kitchen table, with jars of dye lined up like a rainbow. She carefully draws a star in wax on the white egg.',
  'Dip in yellow! She draws little flowers in wax. Dip in orange! “It needs one more color,” says Oksana, getting very excited.',
  'Dip in red! She draws a ring of wheat in wax. “Just one more color!” Dip in black! The egg gets darker and darker with every dip.',
  'Now the whole egg is black, like the night sky with no stars! All her careful stars and flowers have disappeared!',
  '“I ruined it,” says Oksana, her eyes filling with tears. “I added too many colors, and now it’s just black.”',
  'Then {name} notices something small. The black egg isn’t all the same. When it turns in the light, the wax lines are still there, shiny and bumpy, like a secret map.',
  'Babusia holds the egg near a candle, turning it slowly. The wax melts, and she wipes it away with a soft cloth, bit by bit. Wow!',
  'Underneath are all the colors: a white star, yellow flowers, orange swirls and red wheat, all shining on black, like fireworks in the night!',
  '“Each color was hiding under the wax, waiting for its turn,” says Babusia, giving Oksana a big hug. “The black makes them shine.” Her egg is the most beautiful of all.',
  'And Lumi, who stepped in a little puddle of yellow dye, leaves sunny paw prints all across the kitchen floor, like a trail of tiny flowers. Everyone laughs!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In Ukraine, in spring, before Easter, families make pysanky. They’re eggs covered in beautiful patterns of stars, flowers, wheat and waves, and each pattern has a meaning, like hope, sunshine or a good harvest. People have made them for hundreds of years.',
  'You draw on the egg with warm beeswax, using a little tool called a kistka, like a tiny pen. Then you dip the egg in a color. Wherever there’s wax, the color underneath is kept safe, like a secret, while the rest of the egg takes the new color.',
  'Oksana is making her very first pysanka with Babusia, her grandma, at the kitchen table, with jars of dye lined up like a rainbow. She carefully draws a star in wax on the white egg, holding her breath.',
  'Dip in yellow! She draws little flowers in wax. Dip in orange! “It needs one more color,” says Oksana, getting very excited.',
  'Dip in red! She draws a ring of wheat in wax. “Just one more color!” Dip in black! The egg gets darker and darker with every single dip.',
  'Now the whole egg is black, like the night sky with no stars at all! All her careful stars and flowers have disappeared!',
  '“I ruined it,” says Oksana, her eyes filling with tears. “I added too many colors, and now it’s just plain black.”',
  'Then {name} notices something small. The black egg isn’t all the same. When it turns in the lamplight, the wax lines are still there, shiny and bumpy, like a secret map waiting to be read.',
  'Babusia holds the egg near a candle, turning it slowly so it warms all over. The wax melts, and she wipes it away with a soft cloth, bit by bit. Wow!',
  'Underneath are all the colors: a white star, yellow flowers, orange swirls and red wheat, all shining on the black, like fireworks on a dark night!',
  '“Each color was hiding under the wax, waiting for its turn,” says Babusia, giving Oksana a big hug. “And the black makes them all shine brighter.” Oksana’s egg is the most beautiful of all.',
  'And Lumi, who stepped in a little puddle of yellow dye, leaves sunny paw prints all across the kitchen floor, like a trail of tiny flowers. Everyone laughs, and Babusia says, “Lumi made a pattern too!”',
];

export default {
  id: 'egg-that-needed-one-more-color',
  title: 'The Egg That Needed One More Color',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'In Ukraine, Oksana makes her first pysanka, a painted egg, with her grandma. She keeps adding one more color, until the whole egg turns black!',
  lesson: 'Good things are sometimes hiding, just waiting for their turn.',
  artStyle:
    'Warm, folk-art Ukrainian picture-book art with soft gouache and rich embroidery patterns: a cozy kitchen in spring with an embroidered tablecloth and a window of blossoming trees, jars of yellow, orange, red and black dye lined up like a rainbow, a candle and a little wax pen, a grandmother in a flowered headscarf helping a girl, eggs covered in patterns of stars, flowers, wheat and waves, a shiny black egg revealing bright colors as wax is wiped away, yellow paw prints on the floor. Joyful, warm and gentle, nothing scary. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'A basket of beautifully patterned eggs in spring.',
    'Drawing on an egg with warm wax; jars of dye.',
    'Oksana and Babusia at the kitchen table.',
    'Dipping the egg in yellow, then orange.',
    'Dipping in red, then black; the egg getting darker.',
    'A completely black egg.',
    'Oksana with tears in her eyes.',
    'Shiny, bumpy wax lines on the black egg.',
    'Babusia warming the egg by a candle and wiping the wax.',
    'Bright colors shining on black, like fireworks.',
    'Babusia hugging Oksana; the finished egg.',
    'Lumi’s yellow paw prints across the floor.',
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
      ask: 'What should {name} draw in wax on an egg: a shining sun, or a little bird?',
      options: [
        {
          icon: '☀️',
          label: 'A shining sun',
          line: '{name} draws a shining sun in wax, with long wavy rays.',
        },
        {
          icon: '🐦',
          label: 'A little bird',
          line: '{name} draws a little bird in wax, with its wings spread wide.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help Oksana: start a brand-new egg, or wash the black egg?',
      options: [
        {
          icon: '🥚',
          label: 'A new egg',
          line: '{name} picks up a new egg. But Oksana loved the one she made.',
        },
        {
          icon: '🫧',
          label: 'Wash it',
          line: '{name} tries to wash the egg. The black stays put.',
        },
      ],
    },
  ],
} satisfies StarterStory;
