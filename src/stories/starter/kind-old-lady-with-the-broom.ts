import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'La Befana is coming!',
  'A kind old lady. A broom!',
  'No chimney here!',
  'A box chimney. Flop!',
  'Lumi is stuck!',
  'Bedtime soon.',
  'Oh, Giulia.',
  '{name} sees the balcony.',
  'Hang the stocking.',
  'Snuggle in.',
  'Swish, swish.',
  'Sleepy Lumi. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'In Italy, on the night of January 5, La Befana comes!',
  'She’s a kind old lady who flies on a broom with sweets.',
  'But Giulia’s new apartment has no chimney!',
  'They make a chimney from a big box. Flop! It falls down.',
  'Lumi climbs in the box and gets stuck. Wiggle, wiggle!',
  'It’s almost bedtime, and there’s still no way in.',
  '“How will La Befana find us?” asks Giulia.',
  '{name} sees Nonna’s old broom on the balcony, in the moonlight.',
  'They hang a stocking by the balcony door, with an orange.',
  'Giulia snuggles into bed, warm and cozy.',
  'Swish, swish… a broom sweeps softly outside.',
  'Lumi’s tail sweeps too, in a dream. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Italy, on the night of January 5, children wait for La Befana. She brings sweets to fill their stockings while they sleep.',
  'La Befana is a kind old lady in a patched shawl who flies on a broomstick. People say she even sweeps the floor before she leaves!',
  'But this year, Giulia’s family has moved to a new apartment in the city, and it has no chimney! “How will La Befana get in?” asks Giulia.',
  'Papà makes a chimney from a big cardboard box, with painted bricks. But it wobbles, tips and flops down flat!',
  'Lumi climbs inside to look and gets stuck in the box. Wiggle, wiggle! Only a fluffy tail pokes out. Everyone giggles.',
  'Now it’s nearly bedtime, the stars are out, and there’s still no chimney for La Befana.',
  '“How will La Befana find us?” asks Giulia, holding her empty stocking.',
  'Then {name} notices something small. Out on the balcony, Nonna’s old broom is leaning in the moonlight. “In the city,” Nonna smiles, “La Befana lands on balconies.”',
  'So they hang the stocking by the balcony door and leave an orange and some biscuits on a plate, for a hungry traveler.',
  'Giulia snuggles into bed, warm and cozy, with Lumi curled up at her feet.',
  'Just as her eyes close, she hears it, soft and far away: swish, swish, swish. A broom, sweeping. Giulia smiles.',
  'And Lumi’s tail sweeps gently too, swish, swish, in a happy dream. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Italy, on the night of January 5, children wait for La Befana. She brings sweets and little presents to fill their stockings while they sleep.',
  'La Befana is a kind old lady with a patched shawl and a big smile, who flies over the rooftops on a broomstick. People say she even sweeps the floor before she leaves!',
  'But this year, Giulia’s family has moved to a new apartment high above the city, and it has no chimney at all! “How will La Befana get in?” asks Giulia.',
  'Papà makes a chimney from a big cardboard box, with red bricks painted on the sides. But it wobbles, tips over and flops down flat!',
  'Lumi climbs inside to have a look and gets stuck in the box. Wiggle, wiggle, wiggle! Only a fluffy tail pokes out. Everyone giggles.',
  'Now it’s nearly bedtime. The stars are out over the rooftops, and there’s still no chimney for La Befana.',
  '“How will La Befana find us?” asks Giulia softly, holding her empty stocking.',
  'Then {name} notices something small. Out on the balcony, Nonna’s old broom is leaning against the railing in the moonlight. “In the city,” Nonna smiles, “La Befana lands on balconies.”',
  'So they hang the stocking by the balcony door, and leave an orange and some almond biscuits on a plate, for a hungry traveler on a long night.',
  'Giulia snuggles into bed under her warm blanket, with Lumi curled up at her feet like a little orange cushion.',
  'Just as her eyes close, she hears it, soft and far away: swish, swish, swish. A broom, gently sweeping. Giulia smiles in the dark.',
  'And Lumi’s tail sweeps gently too, swish, swish, in a happy dream. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Italy, on the night of January 5, children wait for La Befana. She brings sweets and little presents to fill their stockings while they sleep, and maybe a lump of sugar coal, just for fun.',
  'La Befana is a kind old lady with a patched shawl, a pointy hat and a big smile, who flies over the rooftops on her broomstick. People say she even sweeps the floor before she leaves!',
  'But this year, Giulia’s family has moved to a new apartment high above the city, and it has no chimney at all! “How will La Befana get in?” asks Giulia, very worried.',
  'Papà makes a chimney from a big cardboard box, with red bricks painted on the sides. It looks great! But it wobbles, tips over and flops down flat.',
  'Lumi climbs inside to have a look and gets stuck in the box. Wiggle, wiggle, wiggle! Only a fluffy, waving tail pokes out. Everyone giggles.',
  'Now it’s nearly bedtime. The stars are out over the tiled rooftops, the church bells have rung, and there’s still no chimney for La Befana.',
  '“How will La Befana find us?” asks Giulia softly, holding her empty stocking.',
  'Then {name} notices something small. Out on the balcony, Nonna’s old broom is leaning against the railing in the moonlight. “In the city,” Nonna smiles, “La Befana lands on balconies. Brooms like to visit other brooms.”',
  'So they hang the stocking by the balcony door, and leave an orange and some almond biscuits on a plate, for a hungry traveler on a long, cold night.',
  'Giulia snuggles into bed under her warm blanket, with Lumi curled up at her feet like a little orange cushion.',
  'Just as her eyes close, she hears it, soft and far away: swish, swish, swish. A broom, gently sweeping across the balcony. Giulia smiles in the dark.',
  'And Lumi’s tail sweeps gently too, swish, swish, in a happy dream full of biscuits. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In Italy, on the night of January 5, children wait for La Befana. She brings sweets and little presents to fill their stockings while they sleep, and maybe a lump of black sugar coal, just as a joke.',
  'La Befana is a kind old lady with a patched shawl, a pointy hat, sooty cheeks and a big smile, who flies over the rooftops on her broomstick. People say she’s so tidy that she even sweeps the floor before she leaves!',
  'But this year, Giulia’s family has moved to a new apartment high above the city, and it has no chimney at all! “How will La Befana get in?” asks Giulia, very worried. “Every story says she comes down the chimney.”',
  'Papà makes a chimney from a big cardboard box, with red bricks painted on the sides and cotton-ball smoke on top. It looks great! But it wobbles, tips over and flops down flat.',
  'Lumi climbs inside to have a look and gets stuck in the box. Wiggle, wiggle, wiggle! Only a fluffy, waving tail pokes out, like a little flag. Everyone giggles.',
  'Now it’s nearly bedtime. The stars are out over the tiled rooftops, the church bells have rung nine times, and there’s still no chimney for La Befana.',
  '“How will La Befana find us?” asks Giulia softly, holding her empty stocking against her cheek.',
  'Then {name} notices something small. Out on the balcony, Nonna’s old broom is leaning against the railing in the moonlight. “In the city,” Nonna smiles, “La Befana lands on balconies. Brooms like to visit other brooms.”',
  'So they hang the stocking by the balcony door, and leave an orange and some almond biscuits on a plate, for a hungry traveler on a long, cold night of flying.',
  'Giulia snuggles into bed under her warm wool blanket, with Lumi curled up at her feet like a little orange cushion.',
  'Just as her eyes close, she hears it, soft and far away: swish, swish, swish. A broom, gently sweeping across the balcony, and a tiny crunch, like someone nibbling a biscuit. Giulia smiles in the dark.',
  'And Lumi’s tail sweeps gently too, swish, swish, in a happy dream full of biscuits and flying brooms. Goodnight, {name}.',
];

export default {
  id: 'kind-old-lady-with-the-broom',
  title: 'The Kind Old Lady With the Broom',
  mood: 'bedtime',
  genre: 'cultures',
  blurb:
    'In Italy, La Befana flies on her broom on the night of January 5 to fill children’s stockings. But Giulia’s new apartment has no chimney. How will she get in?',
  lesson: 'There’s always a way for kindness to find you.',
  artStyle:
    'Cozy, moonlit Italian picture-book art with soft gouache and warm lamplight: an apartment high above an Italian city at night with tiled rooftops, church towers and a big moon, a small balcony with an iron railing and an old straw broom leaning against it, a stocking hanging by the balcony door, a plate with an orange and almond biscuits, a cardboard chimney with painted bricks, a kind old lady in a patched shawl flying on a broom far off among the stars, a girl tucked into bed. Gentle, magical and calm, nothing scary. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'A child waiting for La Befana on a starry night in Italy.',
    'A kind old lady in a patched shawl flying on a broom.',
    'Giulia’s new apartment with no chimney.',
    'A cardboard chimney with painted bricks flopping down.',
    'Lumi stuck in the box, tail poking out.',
    'Stars over the rooftops at bedtime.',
    'Giulia holding her empty stocking.',
    'Nonna’s broom on the moonlit balcony.',
    'A stocking by the balcony door; an orange and biscuits on a plate.',
    'Giulia snuggled in bed, Lumi at her feet.',
    'A far-off broom sweeping softly in the moonlight.',
    'Lumi’s tail sweeping in a dream.',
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
      ask: 'What should {name} hang up for La Befana: a big red stocking, or a little striped sock?',
      options: [
        {
          icon: '🧦',
          label: 'A red stocking',
          line: '{name} picks a big red stocking, room for lots of sweets.',
        },
        {
          icon: '🦶',
          label: 'A striped sock',
          line: '{name} picks a little striped sock. Small, but very cheerful.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help La Befana find the way: draw her a map, or leave a lamp on?',
      options: [
        {
          icon: '🗺️',
          label: 'Draw a map',
          line: '{name} draws a little map. But how will she see it from the sky?',
        },
        {
          icon: '💡',
          label: 'Leave a lamp on',
          line: '{name} leaves a lamp glowing. But every window in the city glows too.',
        },
      ],
    },
  ],
} satisfies StarterStory;
