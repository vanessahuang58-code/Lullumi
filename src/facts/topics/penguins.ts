import type { Source, Topic } from '../types';

const smithsonian: Source = {
  name: 'Smithsonian Ocean',
  url: 'https://ocean.si.edu/ocean-life/seabirds/penguins',
};
const antarctic: Source = {
  name: 'the Australian Antarctic Program',
  url: 'https://www.antarctica.gov.au/about-antarctica/animals/penguins/',
};
const emperor: Source = {
  name: 'the Australian Antarctic Program',
  url: 'https://www.antarctica.gov.au/about-antarctica/animals/penguins/emperor-penguin/',
};
const wwf: Source = {
  name: 'the World Wildlife Fund',
  url: 'https://www.worldwildlife.org/species/penguin/',
};

export const penguins: Topic = {
  id: 'penguins',
  icon: '🐧',
  name: 'Penguins',
  title: 'Waddle, Splash, Penguin!',
  words: ['penguin'],
  friends: /\bpenguin$/,
  place: 'snow',
  hello: {
    tiny: 'Hi, {name}! Waddle, waddle!',
    core: 'Waddle, waddle, waddle. “Are you doing the penguin walk, {name}?” asked Dream the bunny. “Wait for me! I keep hopping by mistake.”',
  },
  goodbye: {
    tiny: 'Bye-bye, penguins!',
    core: 'Splash, splash, splash, went the penguins, one after another. Dream waddled the whole way home and only hopped twice.',
  },
  play: {
    ask: 'How does {name} want to travel?',
    options: [
      {
        icon: '🐧',
        label: 'Waddle',
        line: 'Waddle, waddle, wobble! {name} kept both arms tucked in.',
      },
      {
        icon: '🛷',
        label: 'Slide',
        line: 'Wheeeee! {name} slid along and stopped in a puff of snow.',
      },
    ],
  },
  wonders: [
    {
      id: 'bodies',
      ask: 'Are penguins birds?',
      facts: [
        {
          id: 'penguins:flippers',
          tiny: 'Flap, flap, flippers!',
          core: 'Yes, penguins are birds! But instead of wings for flying, they have flippers for swimming.',
          more: 'A penguin can’t fly in the sky. It does its flying in the sea.',
          quotes: ['Though they are birds, penguins have flippers instead of wings.'],
          source: wwf,
        },
        {
          id: 'penguins:coat',
          tiny: 'A good warm coat!',
          core: 'A penguin wears a waterproof coat made of short feathers. The feathers overlap, a bit like tiles on a roof.',
          more: 'A waterproof coat keeps the wet out, just like your raincoat.',
          quotes: ['Penguins have a waterproof coat of short, overlapping feathers.'],
          source: antarctic,
        },
        {
          id: 'penguins:preen',
          tiny: 'Tidy, tidy, tidy!',
          core: 'Penguins take good care of their feathers. They often spend three hours a day tidying them!',
          more: 'Tidying feathers has a special name. It is called preening.',
          quotes: ['Penguins take great care of their feathers, often preening three hours a day.'],
          source: smithsonian,
          woven: {
            when: 'friend',
            tiny: 'Wait! Tidy, tidy!',
            core: '“Nearly ready,” said {friend}, who had been tidying the same feathers for three hours. For a penguin, that was not even slow.',
          },
        },
        {
          id: 'penguins:sneeze',
          tiny: 'Achoo! Bless you!',
          core: 'Yes, penguins can sneeze! Achoo!',
          more: 'Even an emperor penguin, the grandest-sounding penguin of all, can do it.',
          quotes: ['Yes, penguins can sneeze!'],
          source: emperor,
        },
      ],
    },
    {
      id: 'swimming',
      ask: 'How do they swim?',
      facts: [
        {
          id: 'penguins:fast',
          tiny: 'Zoom! Splash!',
          core: 'On land a penguin waddles. In the water it zooms! Some penguins can swim faster than an Olympic swimmer.',
          more: 'Their smooth shape and strong flippers help them do it.',
          quotes: [
            'below the waves penguins cruise at speeds faster than Olympic swimmers',
            'torpedo shaped bodies combined with powerful flippers',
          ],
          source: smithsonian,
          woven: {
            when: 'friend',
            tiny: 'Waddle… ZOOM!',
            core: '{friend} was the slowest walker of them all, and the fastest swimmer by far. There was nothing left to see but bubbles.',
          },
        },
        {
          id: 'penguins:porpoise',
          tiny: 'Hop! Splash! Hop!',
          core: 'Sometimes penguins hop in and out of the water as they swim. Up, splash! Up, splash!',
          more: 'This has a funny name: porpoising.',
          quotes: [
            'Porpoising is a shallow skimming across the water through a series of consecutive leaps',
          ],
          source: smithsonian,
        },
        {
          id: 'penguins:eat',
          tiny: 'Yum! Fish!',
          core: 'Penguins eat small fish and krill. They catch them one at a time.',
          more: 'Krill are like very little shrimp.',
          quotes: ['Penguins feed on small fish and krill which they catch one at a time.'],
          source: antarctic,
        },
      ],
    },
    {
      id: 'chicks',
      ask: 'How do they look after their babies?',
      facts: [
        {
          id: 'penguins:egg',
          tiny: 'An egg on Dad’s feet!',
          core: 'An emperor penguin dad keeps the egg on his feet. It stays there for about two months!',
          more: 'Try walking with a ball on your feet, and don’t let it roll off.',
          quotes: ['The egg will sit on the father’s feet for roughly two months'],
          source: smithsonian,
        },
        {
          id: 'penguins:call',
          tiny: 'Peep! I hear you!',
          core: 'How does a penguin find its own chick in a big crowd? It listens! Every chick has its own special call.',
          more: 'It is a bit like knowing your best friend’s voice.',
          quotes: [
            'a returning parent can pin point their chick from the rest of the colony based on its unique call',
          ],
          source: smithsonian,
        },
      ],
    },
    {
      id: 'homes',
      ask: 'Do they all live in the snow?',
      facts: [
        {
          id: 'penguins:desert',
          tiny: 'A sunny penguin!',
          core: 'No! Humboldt penguins live beside a desert, in Chile and Peru.',
          more: 'It is called the Atacama Desert, and the penguins live along its shore.',
          quotes: [
            'The Humboldt penguin of Chile and Peru lives on the shores of the Atacama Desert',
          ],
          source: smithsonian,
        },
        {
          id: 'penguins:rockhopper',
          tiny: 'Feet first! Splash!',
          core: 'Rockhopper penguins jump into the sea feet first. No other penguin does that!',
          more: 'The other kinds go in another way when they dive.',
          quotes: [
            'Rockhopper penguins are the only species to jump feet first into the water when they dive.',
          ],
          source: smithsonian,
        },
      ],
    },
  ],
};
