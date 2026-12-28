import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Happy New Year!',
  'A soup for freedom.',
  'A big pot. A bus!',
  'Bump! Clink!',
  'Bump, bump! A goat!',
  'A big hill.',
  'Oh, Nadège.',
  '{name} sees a scarf.',
  'Tie, tie. Stay!',
  'Share, share.',
  'Hug, Grand-mère!',
  'Lick, lick, Lumi!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi are in a country called Haiti. It is New Year’s Day. Today, everyone in Haiti eats orange pumpkin soup.',
  'Long ago, many people here were not free. They were not allowed to eat this soup. Then they won their freedom, and everyone ate it together. So this soup means “We are free!”',
  'This is Nadège. She has a big pot of soup for her grandma. She is taking it on a bus that is painted in bright colors.',
  'Bump! The road is bumpy. The lid of the pot jumps up. Clink! The soup nearly spills!',
  'Bump, bump! A goat sticks its head in to smell the soup. Everyone on the bus helps hold the lid down!',
  'Now there’s a big hill, and it’s even more bumpy!',
  '“The soup will spill,” says Nadège. “There won’t be any left for Grandma!”',
  'Then {name} looks at the scarf on Nadège’s head. It has long ends. You could tie them around something!',
  'They put the scarf over the lid and tie it under the pot. Bump, bump! The lid stays on!',
  'The soup smells so good! Nadège gives a little cup to everyone on the bus.',
  'They get to Grandma’s house, and there is still lots of soup. They all sit down and eat it together. “Freedom is for everyone,” says Grandma, “so we share.”',
  'Lumi loves the soup. Lumi licks the bowl so clean that it shines!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Haiti, January 1 is New Year’s Day and Independence Day too. Every family eats soup joumou, a bright orange pumpkin soup.',
  'Long ago, the people of Haiti weren’t free, and they weren’t allowed to eat this soup. When they won their freedom, everyone ate it together. Now it’s a soup that means freedom!',
  'Nadège and Manman made a big pot of soup. Nadège will carry it to Grand-mère’s house on the tap-tap, a bright, painted bus.',
  'Bump! The tap-tap hits a bump in the road. The lid jumps up. Clink! The soup sloshes.',
  'Bump, bump! A goat pokes its head in to sniff the soup, and everyone on the bus grabs the lid to hold it on!',
  'And ahead, the road goes up a big, bumpy hill.',
  '“The soup will spill before we get there,” says Nadège. “There won’t be any left for Grand-mère!”',
  'Then {name} notices something small. Nadège’s bright headscarf has long ends, just like the cloth Grand-mère ties round her pots.',
  'They tie the scarf over the lid in a tight knot. Bump, bump, bump! The lid stays on!',
  'The soup smells so good that everyone on the bus sniffs. So Nadège shares a little cup with each of them. “Happy Freedom Day!”',
  'At Grand-mère’s house, they hug and eat soup together. “Freedom is for everyone,” says Grand-mère. “That’s why we share.”',
  'Then Lumi licks a bowl so clean that it shines. “That one can wash my dishes!” laughs Grand-mère.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Haiti, January 1 is New Year’s Day and Independence Day too. Every family eats soup joumou, a bright orange soup made from a squash like a pumpkin.',
  'Long ago, the people of Haiti weren’t free, and they weren’t allowed to eat this soup. When they won their freedom on January 1, 1804, everyone ate it together. Now it’s a soup that means freedom!',
  'Nadège and Manman made a big pot of soup with squash, vegetables and noodles. Nadège will carry it to Grand-mère’s house on the tap-tap, a bright, painted bus.',
  'Bump! The tap-tap hits a bump in the road. The lid jumps up. Clink! The soup sloshes, and Nadège holds on tight.',
  'Bump, bump! A goat by the road pokes its head through the window to sniff, and everyone on the bus grabs the lid to hold it on!',
  'And ahead, the road goes up a big, bumpy hill, full of holes and stones.',
  '“The soup will spill before we get there,” says Nadège, holding the lid with both hands.',
  'Then {name} notices something small. Nadège’s bright headscarf has long ends, just like the cloth Grand-mère always ties round her pots.',
  'They tie the scarf over the lid in a tight knot. Bump, bump, bump! The lid stays on, all the way up the hill!',
  'The soup smells so good that everyone on the bus sniffs. So Nadège shares a little cup with each of them. “Happy Freedom Day!” they all say.',
  'At Grand-mère’s house, they hug and eat soup together. “Freedom is for everyone,” says Grand-mère. “That’s why we share our soup.”',
  'Then Lumi licks a bowl so clean that it shines like a mirror. “That one can wash my dishes!” laughs Grand-mère.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Haiti, January 1 is New Year’s Day and Independence Day too. Every family eats soup joumou, a bright orange soup made from a squash like a pumpkin, and they visit each other all day long.',
  'Long ago, the people of Haiti weren’t free, and they weren’t allowed to eat this soup. When they won their freedom on January 1, 1804, everyone ate it together. Now it’s a soup that means freedom!',
  'Nadège and Manman made a big pot of soup with squash, vegetables and little noodles. Nadège will carry it all the way to Grand-mère’s house on the tap-tap, a bright, painted bus.',
  'Bump! The tap-tap hits a bump in the road. The lid jumps up. Clink! The orange soup sloshes, and Nadège holds on tight.',
  'Bump, bump! A curious goat by the road pokes its head through the window to sniff, and everyone on the bus grabs the lid to hold it on!',
  'And ahead, the road goes up a big, bumpy hill, full of holes and stones and sharp turns.',
  '“The soup will spill before we get there,” says Nadège, holding the jumping lid with both hands.',
  'Then {name} notices something small. Nadège’s bright headscarf has long ends, just like the cloth Grand-mère always ties round her pots when she carries them.',
  'They tie the scarf over the lid in a tight knot. Bump, bump, bump! The lid stays on, all the way up the bumpy hill!',
  'The soup smells so good that everyone on the bus sniffs the air. So Nadège shares a little cup with each of them. “Happy Freedom Day!” they all say together.',
  'At Grand-mère’s house, they hug and eat soup together. “Freedom is for everyone,” says Grand-mère. “That’s why, on this day, we always share our soup.”',
  'Then Lumi licks a bowl so clean that it shines like a mirror. “That one can wash all my dishes!” laughs Grand-mère.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In Haiti, January 1 is New Year’s Day and Independence Day too. Every family eats soup joumou, a bright orange soup made from a squash like a pumpkin, and people visit each other’s homes all day long.',
  'Long ago, the people of Haiti weren’t free, and they weren’t allowed to eat this soup. When they won their freedom on January 1, 1804, everyone ate it together to celebrate. Now it’s a soup that means freedom, for everyone!',
  'Nadège and Manman made a big pot of soup with squash, vegetables, beef and little noodles. Nadège will carry it all the way to Grand-mère’s house on the tap-tap, a bright, painted bus covered in pictures and words.',
  'Bump! The tap-tap hits a bump in the road. The lid jumps up. Clink! The orange soup sloshes, and Nadège holds on tight to the handles.',
  'Bump, bump! A curious goat by the road pokes its head through the window to sniff, and everyone on the bus reaches over to grab the lid and hold it on!',
  'And ahead, the road goes up a big, bumpy hill, full of holes and stones and sharp turns. The bus starts to climb.',
  '“The soup will spill before we get there,” says Nadège, holding the jumping lid with both hands. “And Grand-mère is waiting.”',
  'Then {name} notices something small. Nadège’s bright headscarf has long ends, just like the cloth Grand-mère always ties round her pots when she carries them to market.',
  'They tie the scarf over the lid and under the handles in a tight knot. Bump, bump, bump! The lid stays on, all the way up the bumpy hill!',
  'The soup smells so good that everyone on the bus sniffs the air. So Nadège shares a little cup with each of them. “Happy Freedom Day!” they all say together, and the bus driver honks the horn.',
  'At Grand-mère’s house, they hug and eat soup together. “Freedom is for everyone,” says Grand-mère, smiling. “That’s why, on this day, we always share our soup with anyone who’s hungry.”',
  'Then Lumi licks a bowl so clean that it shines like a mirror. “That one can wash all my dishes!” laughs Grand-mère, and everyone laughs with her.',
];

export default {
  id: 'soup-that-means-freedom',
  title: 'The Soup That Means Freedom',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'On New Year’s Day in Haiti, everyone eats pumpkin soup to celebrate freedom. Nadège carries a big pot to Grand-mère on a bumpy bus, but the lid won’t stay on!',
  lesson: 'Freedom is for everyone, and sharing makes a celebration better.',
  artStyle:
    'Bright, warm Haitian-inspired picture-book art with bold naive-painting colors: green hills and a bumpy country road in Haiti, a colorful painted tap-tap bus covered in pictures and patterns, passengers holding baskets, a curious goat at the window, a girl in a bright headscarf holding a big pot of orange pumpkin soup, a scarf knotted over the lid, a grandmother’s small painted house with bowls of soup on the table. Joyful, warm and gentle, nothing scary. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'A family table with bowls of bright orange soup on New Year’s Day.',
    'People long ago celebrating together with soup.',
    'Nadège with a big pot on a bright painted bus.',
    'The lid jumping as the bus hits a bump.',
    'A goat at the window; passengers holding the lid.',
    'A big bumpy hill ahead of the bus.',
    'Nadège holding the lid with both hands.',
    'Nadège’s bright headscarf with long ends.',
    'The scarf knotted tight over the lid.',
    'Nadège sharing little cups of soup on the bus.',
    'Grand-mère hugging Nadège; everyone eating together.',
    'Lumi with a shiny, clean bowl.',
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
      ask: 'How should {name} help make the soup: stir the big pot, or drop in the little noodles?',
      options: [
        {
          icon: '🥄',
          label: 'Stir the pot',
          line: '{name} stirs the big pot slowly, round and round, until it smells just right.',
        },
        {
          icon: '🍜',
          label: 'Add noodles',
          line: '{name} drops in the little noodles, one handful at a time. Plop, plop!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help keep the lid on: press it down, or put a heavy bag on top?',
      options: [
        {
          icon: '✋',
          label: 'Press it down',
          line: '{name} presses the lid down. Bump! It jumps right up again.',
        },
        {
          icon: '🎒',
          label: 'A heavy bag',
          line: '{name} puts a heavy bag on top. Bump! The bag slides right off.',
        },
      ],
    },
  ],
} satisfies StarterStory;
