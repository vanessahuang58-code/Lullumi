import type { Source, Topic } from '../types';

const psu: Source = {
  name: 'Penn State’s Center for Pollinator Research',
  url: 'https://pollinators.psu.edu/news/happy-national-honey-bee-day',
};
const honey: Source = {
  name: 'NC State University',
  url: 'https://news.ncsu.edu/2013/06/how-do-bees-make-honey',
};

export const bees: Topic = {
  id: 'bees',
  icon: '🐝',
  name: 'Honey Bees',
  title: 'The Bees Who Dance',
  words: ['bee', 'honeybee', 'honey', 'beehive', 'hive'],
  friends: /^honey ?bee$/,
  place: 'garden',
  hello: {
    tiny: 'Hi, {name}! Bzzz!',
    core: 'Bzzzz. Lumi sat very still. A honey bee was walking around the edge of Lumi’s hat. “{name},” whispered Lumi, “let’s follow her home.”',
  },
  goodbye: {
    tiny: 'Bye-bye, bees!',
    core: 'The last bee went in for the night, and the hive hummed quietly. Lumi’s hat smelled of flowers for a week.',
  },
  play: {
    ask: 'Which flower should {name} sniff?',
    options: [
      { icon: '🌻', label: 'The tall one', line: '{name} stood on tiptoe and got a yellow nose.' },
      {
        icon: '🌼',
        label: 'The tiny one',
        line: '{name} lay down in the grass and sniffed. It smelled like summer.',
      },
    ],
  },
  wonders: [
    {
      id: 'family',
      ask: 'Who lives in the hive?',
      facts: [
        {
          id: 'bees:sisters',
          tiny: 'So many bees!',
          core: 'A hive is very full! One bee family can have 50,000 workers in it, and the workers are all girls.',
          more: 'Together they are called a colony.',
          quotes: ['A single western honey bee colony can have upwards of 50,000 female workers.'],
          source: psu,
        },
        {
          id: 'bees:jobs',
          tiny: 'Busy, busy, busy!',
          core: 'Every worker bee has a job. Some look after the babies, some guard the door, and some build.',
          more: 'They get a new job as they grow up. Only the oldest ones fly out to find flowers.',
          quotes: [
            'Before becoming a forager, young bees have other jobs including nurse, guard, comb builder',
            'Only the oldest workers are foragers',
          ],
          source: psu,
          woven: {
            when: 'friend',
            tiny: 'A new job! Buzz!',
            core: '“I’ve been a nurse, a builder and a door guard,” said {friend}. “In my family you get a new job every time you grow up a bit.”',
          },
        },
      ],
    },
    {
      id: 'honey',
      ask: 'How do bees make honey?',
      facts: [
        {
          id: 'bees:nectar',
          tiny: 'Sip, sip! Honey!',
          core: 'Some bees fly out and sip nectar, a sweet juice, from flowers. They carry it home in a special pocket inside!',
          more: 'The pocket is called a crop. It is only for carrying, so none of the nectar turns into the bee’s lunch.',
          quotes: [
            'forager” bees, which collect nectar from flowering plants',
            'The crop is used solely for storage, and the bee does not digest the nectar at all.',
          ],
          source: honey,
        },
        {
          id: 'bees:fan',
          tiny: 'Flap, flap! Dry, dry!',
          core: 'Nectar is runny, so the bees dry it out. They fan it with their wings, like tiny hair dryers!',
          more: 'The moving air helps the water float away, and what is left gets thicker.',
          quotes: [
            'During the ripening process, the bees “dry out” the nectar.',
            'One of the ways they do this is by fanning their wings',
            'helps water evaporate from the nectar',
          ],
          source: honey,
        },
        {
          id: 'bees:lid',
          tiny: 'Pop on a lid!',
          core: 'When the honey is ready, the bees put a lid on it. The lid is made of wax!',
          more: 'The lid shuts so tightly that no air gets in.',
          quotes: ['At this stage, the processor bees “cap” the cell with an airtight wax seal.'],
          source: honey,
        },
      ],
    },
    {
      id: 'dance',
      ask: 'Why do bees dance?',
      facts: [
        {
          id: 'bees:waggle',
          tiny: 'Wiggle, waggle!',
          core: 'When a bee finds good flowers, she comes home and dances! The dance tells the other bees where to go.',
          more: 'It tells them how far to fly, which way, and how good the food is.',
          quotes: [
            'This dance communicates the distance, direction, and quality of the food source.',
          ],
          source: psu,
          woven: {
            when: ['backyard-garden', 'bug-meadow'],
            tiny: 'Wiggle! A bee dance!',
            core: 'A bee was waggling her tail for all her sisters, and off they flew together. “She gives very good directions,” said {buddy}.',
          },
        },
        {
          id: 'bees:far',
          tiny: 'A long, long waggle!',
          core: 'A short waggle means the flowers are near. A long waggle means they are far away.',
          more: 'So the bees who are watching know whether it will be a long trip.',
          quotes: [
            'The length of the ‘waggle’ portion of the dance indicates the distance of the food source.',
          ],
          source: psu,
        },
        {
          id: 'bees:sun',
          tiny: 'Follow the Sun!',
          core: 'Bees use the Sun to find their way. The dance shows which way to fly by where the Sun is.',
          more: 'It works like a map, with the Sun as the big arrow.',
          quotes: [
            'communicates to other bees that the food source is 0° from the sun in relation to the hive',
          ],
          source: psu,
        },
      ],
    },
    {
      id: 'flowers',
      ask: 'How do bees help flowers?',
      facts: [
        {
          id: 'bees:pollen',
          tiny: 'Flower dust! Puff!',
          core: 'Bees carry a soft dust called pollen from flower to flower. The flowers need them to!',
          more: 'That job is called pollination. It only works between flowers of the same kind.',
          quotes: [
            'For pollination to occur, bees need to carry pollen from plant to plant of the same species.',
          ],
          source: psu,
        },
        {
          id: 'bees:patch',
          tiny: 'Back again! Buzz!',
          core: 'When bees find a good patch of flowers, they keep coming back until it is all used up.',
          more: 'Then it’s time for somebody to find a new patch.',
          quotes: [
            'A colony of honey bees will visit a specific patch of flowers until the pollen or nectar is exhausted',
          ],
          source: psu,
        },
        {
          id: 'bees:everywhere',
          tiny: 'Bees here! Bees there!',
          core: 'Honey bees live almost everywhere people do. The only continent without them is icy Antarctica.',
          more: 'There are not many flowers to visit there!',
          quotes: ['Found on every continent except Antarctica'],
          source: psu,
        },
      ],
    },
  ],
};
