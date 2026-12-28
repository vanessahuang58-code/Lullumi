import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shrink, {name}!',
  'Six sides!',
  'The queen!',
  'Sip, sip!',
  'Pollen!',
  'Waggle dance!',
  'Fan, fan!',
  'Honey!',
  'Buzz!',
  'Thank you, bees!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Professor Bumble the bee sprinkles magic pollen, a yellow flower dust, on {name}. {name} shrinks! Now {name} is as small as a bee.',
  'They fly into the hive. That is the bees’ house. It has lots of little rooms made of wax. Each room has six sides.',
  'This is the queen bee. She is the mother of the hive. She lays tiny eggs, and the eggs turn into baby bees.',
  'The bees fly out to the flowers. Inside each flower is a sweet juice called nectar. The bees sip it up.',
  'Yellow pollen sticks to their fuzzy legs. The bees carry it from flower to flower. That helps plants grow fruit!',
  'One bee found some very good flowers. She comes home and does a wiggly dance. The dance tells the other bees where to go!',
  'The bees put the nectar in the little wax rooms. They fan it with their wings to dry it. It gets thick and sticky. Now it’s honey!',
  'The honey is done. The bees put a wax lid on top to keep it safe. It’s like the lid on a jar.',
  'Buzz! What makes that sound? It is their wings! They flap so fast that they buzz.',
  '{name} grows big again and plants some flowers. They are a thank-you present for the bees.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the garden, Professor Bumble the bee sprinkles golden pollen on {name}, Lumi the fox and Dream the bunny. They shrink to bee size!',
  'Inside the hive, it’s warm and buzzy. The walls are made of wax rooms called cells. Every one has six sides!',
  'They meet the queen bee. She is the only bee in the hive who lays eggs. In summer, she can lay about two thousand eggs a day!',
  'Then they fly to the flowers. Bees sip sweet nectar with long tongues, like straws, and keep it in a special honey tummy.',
  'Yellow pollen sticks to the bees’ fuzzy bodies. When they fly to the next flower, it helps plants grow fruit, like apples and strawberries!',
  'Back at the hive, a bee does a wiggly dance. It’s called the waggle dance. It tells the other bees where the best flowers are!',
  'To make honey, bees put the nectar in cells and fan their wings to dry it out. It gets thick and sticky. Lumi’s tail gets stuck!',
  'When the honey is ready, the bees put a wax lid on top. One bee makes only a tiny drop of honey in her whole life. That’s why they work together!',
  'Bzzz! That sound is their wings, flapping about two hundred times every second. Time to go! They grow big again.',
  '{name} plants flowers for the bees as a thank you. And Lumi does a waggle dance to show everyone where the cookie jar is!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In the garden, a fuzzy bee in tiny round glasses lands on {name}’s hand. “I’m Professor Bumble. Want to see inside my hive?” She sprinkles golden pollen on {name}, Lumi the fox and Dream the bunny. They shrink to bee size!',
  'Inside the hive, it’s warm, dark and full of buzzing. The walls are made of beeswax rooms called cells, and every single one has six sides. “Six sides fit together with no gaps,” says the professor. “Very tidy!”',
  'In the middle of the hive is the queen bee, bigger than the others. She is the only bee who lays eggs. In summer, she can lay about two thousand eggs in one day, one in each cell!',
  'Then they fly out to the flowers. Bees sip sweet nectar with long tongues, like drinking straws, and carry it home in a special honey tummy. “It’s not for eating,” says the professor. “It’s for sharing.”',
  'Yellow pollen sticks to the bees’ fuzzy bodies. When they fly to the next flower, some of it rubs off, and that helps plants make fruit. Apples, strawberries and pumpkins all need visits like this!',
  'Back at the hive, one bee starts to wiggle in a figure-eight. It’s the waggle dance! The way she wiggles tells the other bees which way to fly and how far to go to find the best flowers.',
  'To make honey, the bees pass nectar to each other, put it in the cells and fan their wings to dry it out, until it turns thick and golden. Lumi leans in for a sniff, and Lumi’s tail gets stuck!',
  'When a cell of honey is ready, the bees seal it with a little wax lid. One bee makes only about a twelfth of a teaspoon of honey in her whole life. A jar of honey takes thousands of bees, working together!',
  'Bzzzz! That buzzing sound is the bees’ wings, flapping about two hundred times every second. “Time to go,” says Professor Bumble. Pop! The friends grow back to their normal size.',
  'To say thank you, {name} plants lavender and sunflowers for the bees. And at teatime, Lumi does a wiggly waggle dance to show everyone exactly where the cookie jar is!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In the garden, a fuzzy bee in tiny round glasses lands on {name}’s hand. “Good morning! I’m Professor Bumble. Would you like to see inside my hive?” She sprinkles golden pollen on {name}, Lumi the fox and Dream the bunny, and they shrink to the size of bees!',
  'Inside the hive, it’s warm, dark and full of buzzing. The walls are made of beeswax rooms called cells, and every single one has six sides, like a hexagon. “Six sides fit together with no gaps at all,” says the professor proudly. “No wasted space!”',
  'In the middle of the hive is the queen bee, longer and bigger than the others. She is the only bee who lays eggs. In summer, she can lay about two thousand eggs in a single day, one in each cell. The worker bees feed the babies.',
  'Then they fly out to the flower meadow. Bees sip sweet nectar with long tongues, like drinking straws, and carry it home in a special honey tummy. “That nectar isn’t for eating,” says the professor. “It’s for sharing with the hive.”',
  'Yellow pollen sticks to the bees’ fuzzy bodies, and they pack some into little baskets on their back legs. When they visit the next flower, some pollen rubs off, and that helps the plant make fruit. Apples, strawberries and pumpkins all need bees!',
  'Back at the hive, one bee starts to wiggle in a figure-eight shape. It’s the famous waggle dance! The direction she waggles and how long she waggles for tell the other bees which way to fly and how far to go for the best flowers.',
  'To make honey, the bees pass nectar from bee to bee, put it into the cells and fan their wings to dry it out, until the runny nectar turns thick, sticky and golden. Lumi leans in for a sniff, and Lumi’s tail gets stuck!',
  'When a cell of honey is ready, the bees seal it with a little lid of wax. One bee makes only about a twelfth of a teaspoon of honey in her whole life. So one jar of honey takes the work of thousands and thousands of bees!',
  'Bzzzz! That buzzing sound is the bees’ wings, flapping about two hundred times every single second. On hot days, bees even fan their wings to keep the hive cool. “Time to go,” says Professor Bumble. Pop! The friends grow back to normal size.',
  'To say thank you, {name} plants lavender, clover and sunflowers for the bees, because bees need lots of flowers. And at teatime, Lumi does a wiggly waggle dance to show everyone exactly where the cookie jar is hidden!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In the garden, a fuzzy bee wearing tiny round glasses lands on {name}’s hand. “Good morning! I’m Professor Bumble. Would you like to see inside my hive?” She sprinkles shimmering golden pollen on {name}, Lumi the fox and Dream the bunny, and they shrink down to the size of bees!',
  'Inside the hive, it’s warm, dark and full of buzzing. The walls are made of beeswax rooms called cells, and every single one has six sides, a shape called a hexagon. “Six-sided rooms fit together with no gaps at all,” says the professor proudly. “No wasted space, and very strong!”',
  'In the middle of the hive is the queen bee, longer and bigger than everyone else. She is the only bee in the hive who lays eggs. In summer, she can lay about two thousand eggs in a single day, one in each cell. The worker bees, who are all girls, feed and look after the babies.',
  'Then they fly out to the flower meadow. Bees sip sweet nectar with long tongues, like drinking straws, and carry it home in a special second stomach called a honey stomach. “That nectar isn’t for eating,” says the professor. “It’s for sharing with the whole hive.”',
  'Yellow pollen sticks to the bees’ fuzzy bodies, and they pack some into little baskets on their back legs. When they visit the next flower, some pollen rubs off, and that helps the plant make seeds and fruit. Apples, strawberries, blueberries and pumpkins all need visits from bees!',
  'Back at the hive, one bee starts to wiggle in a figure-eight shape. It’s the famous waggle dance! The direction she waggles and how long she waggles for tell the other bees exactly which way to fly and how far to go to find the best flowers.',
  'To make honey, the bees pass the nectar from bee to bee, put it into the cells and fan their wings over it to dry it out, until the runny nectar turns thick, sticky and golden. Lumi leans in for a closer sniff, and Lumi’s tail gets stuck fast!',
  'When a cell of honey is ready, the bees seal it with a little lid of fresh wax to keep it safe for winter. One bee makes only about a twelfth of a teaspoon of honey in her whole life. So one jar of honey takes the work of thousands and thousands of bees, all working together!',
  'Bzzzz! That buzzing sound is the bees’ wings, flapping about two hundred times every single second. On hot days, bees even stand at the door and fan their wings to keep the hive cool. “Time to go,” says Professor Bumble. Pop! The friends grow back to their normal size.',
  'To say thank you, {name} plants lavender, clover and sunflowers for the bees, because bees need lots of flowers to stay healthy. And at teatime, Lumi does a wiggly waggle dance to show everyone exactly where the cookie jar is hidden!',
];

export default {
  id: 'inside-the-beehive',
  title: 'Inside the Beehive',
  mood: 'daytime',
  genre: 'learn',
  blurb:
    'Professor Bumble the bee shrinks {name}, Lumi and Dream to bee size for a tour of her hive. Meet the queen, sip nectar, learn the waggle dance and watch real honey being made!',
  lesson:
    'True facts: honeycomb cells have six sides, bees dance to share directions, and one bee makes only a tiny drop of honey, so they work together.',
  artStyle:
    'Warm, glowing nature picture-book art in rich watercolor and gold ink, from a bee’s-eye view with dramatic scale: a sunlit garden, a fuzzy professor bee with tiny round glasses, a glowing golden hive interior of six-sided wax cells, a large queen bee among workers, giant flowers towering like trees with bees sipping nectar and yellow pollen baskets on their legs, a bee waggle-dancing in a figure eight, bees fanning their wings over honey, wax-capped cells, a fox with a tail stuck in honey, a garden of lavender, clover and sunflowers. Honey gold, amber, flower purples and sunny yellows. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Curious, cozy and accurate.',
  scenes: [
    'A sunny garden; a fuzzy bee with tiny glasses on the child’s hand sprinkling golden pollen; Lumi the orange fox and Dream the white bunny shrinking.',
    'Inside a glowing hive of six-sided wax cells, full of busy bees.',
    'The large queen bee laying eggs in cells while worker bees tend babies.',
    'Giant flowers like trees; bees sipping nectar with long straw-like tongues.',
    'Bees covered in pollen with pollen baskets on their legs, visiting an apple blossom.',
    'A bee waggle-dancing in a figure eight; other bees watching.',
    'Bees fanning wings over cells of nectar; Lumi’s tail stuck in honey.',
    'Rows of honey cells capped with wax lids, glowing gold.',
    'Bees with blurred buzzing wings; the friends popping back to normal size.',
    'The child planting lavender and sunflowers; Lumi waggle-dancing toward a cookie jar.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'Which flower should {name} fly to first: a giant sunflower, or a patch of clover?',
      options: [
        {
          icon: '🌻',
          label: 'A sunflower',
          line: '{name} lands on a sunflower as big as a trampoline. Boing!',
        },
        {
          icon: '🍀',
          label: 'The clover',
          line: '{name} lands in the clover, where the tiny white flowers smell sweet.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'Should {name} try the waggle dance too, or count how many times the bee wiggles?',
      options: [
        {
          icon: '💃',
          label: 'Try the dance',
          line: '{name} waggles in a figure eight. The bees buzz happily. Close enough!',
        },
        {
          icon: '🔢',
          label: 'Count wiggles',
          line: '{name} counts the wiggles. More wiggles means the flowers are farther away!',
        },
      ],
    },
  ],
} satisfies StarterStory;
