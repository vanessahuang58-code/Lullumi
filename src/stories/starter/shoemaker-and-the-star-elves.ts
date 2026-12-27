import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A little shoe shop.',
  'Cut, cut. Goodnight!',
  'Morning! New shoes! Wow!',
  'Two pairs! Hooray!',
  'More and more shoes!',
  '“Let’s watch,” says {name}.',
  'Two tiny elves! Stitch!',
  'Make gifts! Sew, sew!',
  'Gifts on the bench. Shh.',
  'Coats! Shoes! Dance!',
  'Up the moonbeam! Bye!',
  'Star footprints. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Tobin makes shoes. He and his wife Nell have a little shoe shop. {name} and Lumi help sweep the floor.',
  'Tobin doesn’t have much money. He has just enough leather to make one more pair of shoes. He cuts out the leather and leaves it on his workbench. That’s the table where he works. He will sew it in the morning. Goodnight!',
  'But in the morning, the shoes are all done! They are beautiful, and the stitches sparkle. Who made them?',
  'A lady buys the shoes. Now Tobin has money to get leather for two pairs. He cuts it out and goes to bed. In the morning, two pairs of shoes are done!',
  'The next day there are four pairs, and then eight! There are boots, slippers and dancing shoes. Lots of people come to buy them. Tobin and Nell are so happy!',
  '“Who is helping us?” asks Nell. {name} has an idea. “Let’s hide tonight and watch!”',
  'In the middle of the night, two tiny elves slide down a moonbeam. They sit down and sew the shoes. Stitch, stitch! But they have no shoes of their own, and no coats. They look cold!',
  '“They helped us. Now let’s help them!” says Nell. The next day, she sews two tiny coats. Tobin makes two pairs of tiny shoes. {name} and Lumi help.',
  'That night, they put the tiny coats and shoes on the workbench. Then they all hide again.',
  'The elves come and find the presents. They put on the coats and shoes. They fit! The elves clap and dance and sing!',
  'Then they dance back up the moonbeam to the stars. They wave goodbye.',
  'Every year, on that same night, there are tiny sparkly footprints on the workbench. The elves came back to dance! Goodnight!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Starlight Street there is a crooked little shoe shop. Tobin the shoemaker and his wife Nell work there, and {name} and Lumi help them sweep the floor.',
  'Times are hard, and Tobin has leather for just one more pair of shoes. He cuts it out carefully, leaves it on the workbench, and everyone goes to bed.',
  'In the morning, on the bench stands a pair of beautiful shoes, with tiny, perfect stitches that sparkle like star thread! “Who made these?” gasps Tobin.',
  'A lady buys the shoes and pays enough for leather for two pairs. That night Tobin cuts out two pairs. In the morning, there are two new pairs of shoes!',
  'Then four pairs, then eight: boots and slippers and twirly dancing shoes. Soon the little shop is busy all day, and Tobin and Nell are happy again.',
  '“Who could be helping us?” whispers Nell. {name} has an idea. “Let’s hide behind the curtain tonight and watch!”',
  'At midnight, a moonbeam slides through the window, and down it slide two tiny elves, no taller than spoons. They have bare feet and no coats, but they sew and sew. Stitch, stitch, tap, tap!',
  'The next day, everyone makes thank-you gifts. Nell sews two tiny coats. Tobin makes two pairs of tiny shoes. {name} and Lumi help with the tiniest buttons.',
  'That night, they put the gifts on the workbench instead of leather, and they hide behind the curtain again, very quietly.',
  'The elves slide down and find the gifts. They gasp! They put on the coats and shoes, and they clap and dance and sing all around the bench.',
  'Then they dance right up the moonbeam and into the stars, waving goodbye. They never come back to sew, but the shop stays busy forever.',
  'And every year, on that same night, tiny stardust footprints appear on the workbench, dancing in a circle. Goodnight, little elves.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Starlight Street there is a crooked little shoe shop with a bell over the door. Kind old Tobin the shoemaker and his wife Nell work there, and {name} and Lumi come by every day to help sweep the floor.',
  'Times are hard, and Tobin has leather for just one more pair of shoes. He cuts it out very carefully, leaves the pieces on the workbench to sew in the morning, and everyone goes to bed.',
  'In the morning, on the bench stands a pair of beautiful shoes, finished, with tiny, perfect stitches that sparkle like star thread! “Who made these?” gasps Tobin, turning them over and over.',
  'A lady buys the shoes the minute she sees them, and pays enough for leather for two pairs. That night Tobin cuts out two pairs. In the morning, there are two new pairs of shoes, perfectly made!',
  'Then four pairs, then eight: boots and slippers and twirly dancing shoes. Soon the little shop is busy from morning to night, and Tobin and Nell are happier than they have been in years.',
  '“Who could be helping us?” whispers Nell one evening. {name} has an idea. “Let’s hide behind the curtain tonight and watch!” So they blow out the candles and wait.',
  'At midnight, a moonbeam slides through the window, and down it slide two tiny elves, no taller than spoons. They have bare feet and no coats, and they shiver, but they sew and sew. Stitch, stitch, tap, tap!',
  'The next day, everyone makes thank-you gifts. Nell sews two tiny coats from her softest wool. Tobin makes two pairs of tiny shoes with silver buckles. {name} and Lumi help with the tiniest buttons.',
  'That night, they put the gifts on the workbench instead of leather, with a thimble of warm cocoa, and they hide behind the curtain again, very, very quietly.',
  'The elves slide down the moonbeam and find the gifts. They gasp! They put on the coats and the shoes, and they clap and dance and sing all around the bench. “Now we’re warm from head to feet!”',
  'Then they dance right up the moonbeam and into the stars, waving goodbye. They never come back to sew again, but the little shop stays busy forever, because Tobin remembers every tiny stitch.',
  'And every year, on that same night, tiny stardust footprints appear on the workbench, dancing in a happy circle. Goodnight, little elves. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Starlight Street there is a crooked little shoe shop with a bell over the door. Kind old Tobin the shoemaker and his wife Nell work there, and {name} and Lumi come by every day after school to help sweep the floor.',
  'Times are hard, and Tobin has leather for just one more pair of shoes. He cuts it out very carefully, leaves the pieces on the workbench to sew in the morning, and everyone goes to bed, a little bit worried.',
  'In the morning, on the bench stands a pair of beautiful shoes, finished, with tiny, perfect stitches that sparkle like star thread! “Who made these?” gasps Tobin, turning them over and over in his hands.',
  'A lady buys the shoes the minute she sees them, and pays enough for leather for two pairs. That night Tobin cuts out two pairs. In the morning, there are two new pairs of shoes, perfectly made!',
  'Then four pairs, then eight: boots and slippers and twirly dancing shoes. Soon the little shop is busy from morning to night, the bell jingling, and Tobin and Nell are happier than they have been in years.',
  '“Who could be helping us?” whispers Nell one evening. {name} has an idea. “Let’s hide behind the curtain tonight and watch!” So they blow out the candles and wait in the dark.',
  'At midnight, a moonbeam slides through the window, and down it slide two tiny elves, no taller than spoons. They have bare feet and no coats, and they shiver in the cold, but they sew and sew. Stitch, stitch, tap, tap!',
  'The next day, everyone makes thank-you gifts. Nell sews two tiny coats from her softest blue wool. Tobin makes two pairs of tiny shoes with silver buckles. {name} and Lumi help with the tiniest buttons in the world.',
  'That night, they put the gifts on the workbench instead of leather, along with a thimble of warm cocoa, and they hide behind the curtain again, very, very quietly.',
  'The elves slide down the moonbeam and find the gifts. They gasp! They put on the coats and the shoes, and they clap and dance and sing all around the bench. “Now we’re warm from head to feet!”',
  'Then they dance right up the moonbeam and into the stars, waving goodbye. They never come back to sew again, but the little shop stays busy forever, because Tobin remembers every tiny stitch they made.',
  'And every year, on that same night, tiny stardust footprints appear on the workbench, dancing in a happy circle. Goodnight, little elves. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Starlight Street there is a crooked little shoe shop with a bell over the door. Kind old Tobin the shoemaker and his wife Nell work there, and {name} and Lumi come by every day after school to help sweep up the leather scraps.',
  'Times are hard, and Tobin has leather for just one more pair of shoes. He cuts it out very carefully, leaves the pieces on the workbench to sew in the morning, and everyone goes to bed, a little bit worried about tomorrow.',
  'In the morning, on the bench stands a pair of beautiful shoes, finished, with tiny, perfect stitches that sparkle like star thread! “Who made these?” gasps Tobin, turning them over and over in his hands. “Not one stitch is crooked!”',
  'A lady buys the shoes the minute she sees them through the window, and pays enough for leather for two pairs. That night Tobin cuts out two pairs. In the morning, there are two new pairs of shoes, perfectly made!',
  'Then four pairs, then eight: boots and slippers and twirly dancing shoes. Soon the little shop is busy from morning to night, the bell jingling and jingling, and Tobin and Nell are happier than they have been in years.',
  '“Who could be helping us?” whispers Nell one evening. {name} has an idea. “Let’s hide behind the curtain tonight and watch!” So they blow out the candles and wait in the dark, trying not to giggle.',
  'At midnight, a moonbeam slides through the window, and down it slide two tiny elves, no taller than spoons. They have bare feet and no coats, and they shiver in the cold, but they sew and sew as fast as hummingbirds. Stitch, stitch, tap, tap!',
  'The next day, everyone makes thank-you gifts. Nell sews two tiny coats from her softest blue wool. Tobin makes two pairs of tiny shoes with silver buckles. {name} and Lumi help with the tiniest buttons in the whole world, using a magnifying glass.',
  'That night, they put the gifts on the workbench instead of leather, along with a thimble of warm cocoa and two crumbs of cake, and they hide behind the curtain again, very, very quietly.',
  'The elves slide down the moonbeam and find the gifts. They gasp! They put on the coats and the shoes, and they clap and dance and sing all around the bench. “Now we’re warm from head to feet, with shiny shoes upon our feet!”',
  'Then they dance right up the moonbeam and into the stars, waving goodbye. They never come back to sew again, but the little shop stays busy forever, because Tobin remembers every tiny, perfect stitch they made.',
  'And every year, on that same night, tiny stardust footprints appear on the workbench, dancing in a happy circle. Goodnight, little elves. Goodnight, Tobin and Nell. Goodnight, {name}.',
];

export default {
  id: 'shoemaker-and-the-star-elves',
  title: 'The Shoemaker and the Star Elves',
  mood: 'bedtime',
  genre: 'fairytales',
  source: { tale: 'The Elves and the Shoemaker', origin: 'The Brothers Grimm, Germany, 1812' },
  blurb:
    'Every morning, beautiful shoes appear on the shoemaker’s bench. Who is making them? {name} and Lumi hide behind the curtain at midnight and see something tiny slide down a moonbeam.',
  lesson: 'When someone helps you, say thank you with a kindness of your own.',
  artStyle:
    'Soft painterly storybook art with a gentle galaxy glow: a crooked little shoe shop on a cobbled street at night with a bell over the door, a cozy workbench with leather, tools and candles, rows of beautiful shoes, boots and dancing slippers, a silver moonbeam through the window, two tiny elves no taller than spoons sewing with glowing star thread, tiny blue wool coats and silver-buckled shoes, a thimble of cocoa, stardust footprints, calm and cozy. Lumi is a small orange fox with a softly glowing tail.',
  scenes: [
    'The crooked little shoe shop on Starlight Street; the child and Lumi sweeping.',
    'Tobin cutting the last leather at the workbench by candlelight.',
    'A pair of beautiful sparkly shoes on the bench in the morning; Tobin amazed.',
    'A lady buying the shoes; two new pairs the next morning.',
    'Shelves full of boots, slippers and dancing shoes; a busy happy shop.',
    'Everyone hiding behind a curtain in the dark, peeking.',
    'Two tiny barefoot elves sliding down a moonbeam and sewing fast.',
    'Nell sewing tiny coats; Tobin making tiny shoes; the child with a magnifying glass.',
    'Gifts and a thimble of cocoa laid out on the workbench at night.',
    'The elves dancing in their new coats and shoes.',
    'The elves dancing up the moonbeam into the stars, waving.',
    'Tiny stardust footprints in a circle on the workbench.',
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
      ask: 'What should {name} leave on the workbench overnight: a little glowing candle, or a lucky star sticker?',
      options: [
        {
          icon: '🕯️',
          label: 'Glowing candle',
          line: '{name} leaves a little candle glowing on the bench. Then everyone sleeps until morning.',
        },
        {
          icon: '⭐',
          label: 'Star sticker',
          line: '{name} sticks a lucky star sticker on the bench. Then everyone sleeps until morning.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} add to the elves’ thank-you gifts: tiny star scarves, or tiny pom-pom hats?',
      options: [
        {
          icon: '🧣',
          label: 'Star scarves',
          line: '“Tiny star scarves!” whispers {name}. “They look so cold.” Tomorrow will be busy!',
        },
        {
          icon: '🧢',
          label: 'Pom-pom hats',
          line: '“Tiny pom-pom hats!” whispers {name}. “They look so cold.” Tomorrow will be busy!',
        },
      ],
    },
  ],
} satisfies StarterStory;
