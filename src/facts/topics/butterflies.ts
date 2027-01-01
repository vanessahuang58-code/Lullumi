import type { Source, Topic } from '../types';

const mjv: Source = {
  name: 'the Monarch Joint Venture',
  url: 'https://monarchjointventure.org/monarch-biology/life-cycle',
};
const nwf: Source = {
  name: 'the National Wildlife Federation',
  url: 'https://www.nwf.org/Educational-Resources/Wildlife-Guide/Invertebrates/Monarch-Butterfly',
};
const forest: Source = {
  name: 'the U.S. Forest Service',
  url: 'https://www.fs.usda.gov/wildflowers/pollinators/Monarch_Butterfly/biology/index.shtml',
};
const smithsonian: Source = {
  name: 'the Smithsonian',
  url: 'https://www.si.edu/spotlight/buginfo/butterfly?page=2&iframe=true',
};

export const butterflies: Topic = {
  id: 'butterflies',
  icon: '🦋',
  name: 'Butterflies',
  title: 'The Butterfly’s Long Trip',
  words: ['butterfly', 'butterflies', 'caterpillar', 'monarch', 'chrysalis'],
  friends: /^(?!sea ).*\bbutterfly$/,
  place: 'garden',
  hello: {
    tiny: 'Hi, {name}! Look! A dot!',
    core: '“There’s a dot on this leaf,” said Luna. She looked at the dot. The dot did nothing. “Let’s wait, {name},” she said. “I think it’s going to be somebody.”',
  },
  goodbye: {
    tiny: 'Bye-bye, butterfly!',
    core: 'Up went the butterfly, over the fence and over the trees. Luna waved until it was only a dot again.',
  },
  play: {
    ask: 'How does {name} want to move?',
    options: [
      {
        icon: '🐛',
        label: 'Like a caterpillar',
        line: 'Wiggle, scrunch! Wiggle, scrunch! {name} crossed the whole leaf.',
      },
      {
        icon: '🦋',
        label: 'Like a butterfly',
        line: 'Flap, float, flap! {name} landed on one foot.',
      },
    ],
  },
  wonders: [
    {
      id: 'growing',
      ask: 'How does a caterpillar turn into a butterfly?',
      facts: [
        {
          id: 'butterflies:egg',
          tiny: 'A teeny tiny egg!',
          core: 'A monarch butterfly starts as a tiny egg, about as big as the tip of a pencil.',
          more: 'You would have to look very closely to find one.',
          quotes: ['Eggs are only about the size of a pinhead or pencil tip'],
          source: mjv,
        },
        {
          id: 'butterflies:grow',
          tiny: 'Munch! Grow! Munch!',
          core: 'Out comes a caterpillar, and it eats, and eats, and eats. It ends up almost 2,000 times heavier than when it began!',
          more: 'Monarch caterpillars only eat one kind of plant. It is called milkweed.',
          quotes: [
            'Monarchs have five larval instars and grow to almost 2,000 times their original mass.',
            'monarch caterpillars only eat milkweed',
          ],
          source: mjv,
        },
        {
          id: 'butterflies:chrysalis',
          tiny: 'Shh! A green bed!',
          core: 'Then the caterpillar makes a chrysalis. A monarch’s is green with tiny yellow spots along the edge.',
          more: 'It looks a little like a tiny green lantern.',
          quotes: ['is a beautiful seafoam green with tiny yellow spots along its edge'],
          source: nwf,
        },
      ],
    },
    {
      id: 'eating',
      ask: 'How do butterflies eat?',
      facts: [
        {
          id: 'butterflies:straw',
          tiny: 'Sip, sip, sip!',
          core: 'A butterfly’s tongue is like a drinking straw!',
          more: 'It has a long name too. It is called a proboscis.',
          quotes: ['The straw-like proboscis is the butterfly’s tongue'],
          source: mjv,
          woven: {
            when: 'friend',
            tiny: 'Slurp! No straw!',
            core: 'Everyone else needed a straw for the lemonade. {friend} just unrolled one, because a butterfly’s tongue already is one.',
          },
        },
        {
          id: 'butterflies:feet',
          tiny: 'Yum! Tasty toes!',
          core: 'Butterflies can taste with their feet! When they stand on something sweet and juicy, they know.',
          more: 'Imagine standing on your pancakes to see if you like them.',
          quotes: ['Organs on the back of the tarsi "taste" sweet liquids.'],
          source: mjv,
          woven: {
            when: ['backyard-garden', 'bug-meadow'],
            tiny: 'Tickle! Tasty hand!',
            core: 'A butterfly landed on {name}’s sticky fingers and stood there happily, tasting the jam with its feet.',
          },
        },
        {
          id: 'butterflies:nectar',
          tiny: 'Flower juice! Yum!',
          core: 'Grown-up monarchs drink nectar from flowers.',
          more: 'They like lots of different flowers, so a mixed garden suits them well.',
          quotes: [
            'As adults, monarchs feed on nectar from a wide range of blooming native plants',
          ],
          source: nwf,
        },
      ],
    },
    {
      id: 'wings',
      ask: 'Why are their wings so bright?',
      facts: [
        {
          id: 'butterflies:orange',
          tiny: 'Orange and black!',
          core: 'Monarch wings are deep orange with black lines and little white spots along the edge.',
          more: 'The black lines look a bit like the lead in a stained glass window.',
          quotes: [
            'Their wings are a deep orange with black borders and veins, and white spots along the edges.',
          ],
          source: nwf,
        },
        {
          id: 'butterflies:rainbow',
          tiny: 'Shiny, shiny wings!',
          core: 'Some butterfly colors work like a rainbow! The shine comes from the way light plays on the wing.',
          more: 'Scientists call these structural colors.',
          quotes: [
            'Structural colors are instead produced in a physical manner, similar to a rainbow.',
          ],
          source: smithsonian,
        },
      ],
    },
    {
      id: 'trips',
      ask: 'Where do they fly?',
      facts: [
        {
          id: 'butterflies:far',
          tiny: 'Fly, fly, far away!',
          core: 'Monarch butterflies are very light, but some of them fly 2,000 miles or more!',
          more: 'A few go as far as 3,000 miles. One monarch weighs less than a paper clip.',
          quotes: [
            'Weighing less than a gram, these unique butterflies will fly between 2,000 to 3,000 miles',
          ],
          source: forest,
        },
        {
          id: 'butterflies:north',
          tiny: 'North, north, north!',
          core: 'In summer, monarchs travel north like a relay race. The parents fly some of the way, and then their children fly a little farther.',
          more: 'There can be four sets of children in one summer.',
          quotes: [
            'Monarchs have up to four generations each summer, each one traveling a little further north than the last.',
          ],
          source: forest,
        },
      ],
    },
  ],
};
