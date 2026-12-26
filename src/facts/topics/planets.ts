import type { Source, Topic } from '../types';

const weather: Source = {
  name: 'NASA Space Place',
  url: 'https://spaceplace.nasa.gov/weather-on-other-planets/en/',
};
const jupiter: Source = {
  name: 'NASA Space Place',
  url: 'https://spaceplace.nasa.gov/all-about-jupiter/en/',
};
const sizes: Source = {
  name: 'NASA Science',
  url: 'https://science.nasa.gov/solar-system/planets/planet-sizes-and-locations-in-our-solar-system/',
};

export const planets: Topic = {
  id: 'planets',
  icon: '🪐',
  name: 'Planets',
  title: 'Hello, Planets!',
  words: [
    'planet',
    'space',
    'mercury',
    'venus',
    'mars',
    'jupiter',
    'saturn',
    'uranus',
    'neptune',
    'solar system',
  ],
  place: 'space',
  hello: {
    tiny: 'Hi, {name}! Zoom!',
    core: 'Nova the cat had packed three sandwiches and one very small telescope. “Buckle up, {name},” said Nova. “We have planets to visit.”',
  },
  goodbye: {
    tiny: 'Home again!',
    core: 'The last planet on the map was the blue one with the sandwiches still on the table. “Home,” said Nova. “My favorite.”',
  },
  play: {
    ask: 'Which button should {name} press?',
    options: [
      {
        icon: '🔴',
        label: 'The red one',
        line: 'Whoosh! The rocket did a loop-the-loop, and Nova held on to the sandwiches.',
      },
      {
        icon: '🔵',
        label: 'The blue one',
        line: 'Hmmmm. The rocket hummed a little tune and sailed along.',
      },
    ],
  },
  wonders: [
    {
      id: 'small',
      ask: 'Which planets are small?',
      facts: [
        {
          id: 'planets:mercury',
          tiny: 'Tiny Mercury!',
          core: 'Mercury is the smallest planet of all.',
          more: 'If the planets lined up by size, Mercury would be at the very front.',
          quotes: ['Mercury is the smallest planet in our solar system.'],
          source: sizes,
        },
        {
          id: 'planets:venus',
          tiny: 'Hello, Venus!',
          core: 'Venus has a nickname. People call it Earth’s twin!',
          more: 'Even twins can be very different to visit, so pack for space.',
          quotes: ["Venus is sometimes known as Earth's twin"],
          source: sizes,
        },
        {
          id: 'planets:mars',
          tiny: 'Sandy, sandy Mars!',
          core: 'Mars is mostly desert. It would be a very big sandpit!',
          more: 'Bring a bucket, a spade, and a space suit.',
          quotes: ['So, Mars is mostly desert.'],
          source: weather,
        },
      ],
    },
    {
      id: 'giant',
      ask: 'Which planets are giants?',
      facts: [
        {
          id: 'planets:jupiter',
          tiny: 'Big, big Jupiter!',
          core: 'Jupiter is the biggest planet. It is made of gas, so there is no ground to stand on!',
          more: 'The gas is mostly hydrogen and helium. Helium is what makes party balloons float.',
          quotes: [
            'Jupiter is the biggest planet in our solar system.',
            "Jupiter is a gas giant and doesn't have a solid surface.",
            'It is made mostly of hydrogen and helium.',
          ],
          source: jupiter,
          woven: {
            when: ['comet-station', 'milky-way'],
            tiny: 'Big Jupiter! No ground!',
            core: 'They had drifted past Jupiter without stopping for a picnic. It is all gas, {buddy} explained, so there was nowhere to put the blanket.',
          },
        },
        {
          id: 'planets:saturn',
          tiny: 'Pretty icy rings!',
          core: 'Saturn is the second biggest planet. It wears sparkling rings with lots of ice in them.',
          more: 'Those rings are what make Saturn famous.',
          quotes: [
            'Saturn, known for its spectacular icy rings, is the second largest planet in our solar system.',
          ],
          source: sizes,
          woven: {
            when: ['comet-station', 'star-harbour', 'milky-way'],
            tiny: 'Sparkly Saturn!',
            core: 'Saturn slid by, and {name} got a chilly nose from leaning close to its icy rings.',
          },
        },
      ],
    },
    {
      id: 'weather',
      ask: 'What is the weather like there?',
      facts: [
        {
          id: 'planets:weather',
          tiny: 'Windy! Stormy!',
          core: 'Every planet has its own weather. You would need a different coat for each one!',
          more: 'No two planets have a forecast that is quite the same.',
          quotes: ['Each of the planets in our solar system experiences its own unique weather.'],
          source: weather,
        },
        {
          id: 'planets:spot',
          tiny: 'A big red swirl!',
          core: 'Jupiter has a giant storm called the Great Red Spot.',
          more: 'It has been swirling since long before your grandparents’ grandparents were born.',
          quotes: ['a giant, wild storm that has been raging for more than 300 years'],
          source: weather,
        },
        {
          id: 'planets:neptune',
          tiny: 'Whoosh! Windy Neptune!',
          core: 'Hold on to your hat! Neptune has some of the fastest winds of any planet.',
          more: 'They can blow at nearly 1,200 miles an hour.',
          quotes: ['Wind speeds there have been measured at near 1,200 miles per hour'],
          source: weather,
          woven: {
            when: ['comet-station', 'star-harbour'],
            tiny: 'Whoosh! Hat gone!',
            core: 'A postcard came fluttering in from windy Neptune, where nothing ever stays put, with {buddy}’s lost hat stuck to the back.',
          },
        },
      ],
    },
    {
      id: 'days',
      ask: 'How long is a day there?',
      facts: [
        {
          id: 'planets:day',
          tiny: 'Quick! Bedtime again!',
          core: 'A day on Jupiter lasts only about 10 hours. Breakfast, lunch, and it’s bedtime already!',
          more: 'A day on Earth lasts 24 hours, so Jupiter fits in more than two days for each one of ours.',
          quotes: ['One day on Jupiter goes by in just 10 hours.'],
          source: jupiter,
        },
        {
          id: 'planets:year',
          tiny: 'A long, long year!',
          core: 'A year on Jupiter is as long as almost 12 years on Earth. That is a long wait for your birthday!',
          more: 'A year is how long a planet takes to go once around the Sun.',
          quotes: ['One year on Jupiter is the same as 11.8 Earth years.'],
          source: jupiter,
        },
      ],
    },
  ],
};
