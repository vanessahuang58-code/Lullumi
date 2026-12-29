import type { Source, Topic } from '../types';

const about: Source = {
  name: 'the U.S. Geological Survey',
  url: 'https://www.usgs.gov/programs/VHP/about-volcanoes',
};
const erupt: Source = {
  name: 'the U.S. Geological Survey',
  url: 'https://www.usgs.gov/faqs/how-do-volcanoes-erupt',
};
const hot: Source = {
  name: 'the U.S. Geological Survey',
  url: 'https://www.usgs.gov/faqs/how-hot-a-hawaiian-volcano',
};
const hawaii: Source = {
  name: 'the National Park Service',
  url: 'https://www.nps.gov/teachers/classrooms/hawaiian-islands-born-of-fire.htm',
};

export const volcanoes: Topic = {
  id: 'volcanoes',
  icon: '🌋',
  name: 'Volcanoes',
  title: 'The Mountain That Rumbles',
  words: ['volcano', 'lava', 'magma', 'eruption'],
  place: 'island',
  hello: {
    tiny: 'Hi, {name}! Rumble, rumble!',
    core: 'Rumble. “Was that your tummy, {name}?” asked Lumi. It wasn’t. It wasn’t Lumi’s either. From a safe, faraway hill, they looked at the mountain.',
  },
  goodbye: {
    tiny: 'Bye-bye, volcano!',
    core: 'The mountain puffed one small, sleepy cloud. Rumble. This time it really was Lumi’s tummy, so they went home for dinner.',
  },
  play: {
    ask: 'What sound should {name} make?',
    options: [
      {
        icon: '😴',
        label: 'A sleepy rumble',
        line: 'Rrrrrr, went {name}, very low and very quiet.',
      },
      { icon: '💥', label: 'A big BOOM', line: 'BOOM, went {name}, and Lumi’s ears went flat.' },
    ],
  },
  wonders: [
    {
      id: 'inside',
      ask: 'What is inside a volcano?',
      facts: [
        {
          id: 'volcanoes:magma',
          tiny: 'Hot, gooey rock!',
          core: 'Deep in the Earth it is so hot that some rock melts. It gets thick and gooey, and it is called magma.',
          more: 'Magma is lighter than the hard rock around it, so it slowly rises.',
          quotes: [
            'Deep within the Earth it is so hot that some rocks slowly melt and become a thick flowing substance called magma.',
            'Since it is lighter than the solid rock around it, magma rises and collects in magma chambers.',
          ],
          source: erupt,
        },
        {
          id: 'volcanoes:vent',
          tiny: 'Steam! Puff, puff!',
          core: 'A volcano is an opening in the ground. Lava, little rocks and steam can come out of it.',
          more: 'The opening has a name too: it is called a vent.',
          quotes: [
            "Volcanoes are openings, or vents where lava, tephra (small rocks), and steam erupt onto the Earth's surface.",
          ],
          source: about,
        },
      ],
    },
    {
      id: 'lava',
      ask: 'What is lava?',
      facts: [
        {
          id: 'volcanoes:lava',
          tiny: 'Out comes lava!',
          core: 'When magma comes out of a volcano, it gets a new name: lava!',
          more: 'Magma is inside, lava is outside. It is the same melted rock.',
          quotes: ['Magma that has erupted is called lava.'],
          source: erupt,
        },
        {
          id: 'volcanoes:hot',
          tiny: 'Hot, hot, hot!',
          core: 'Lava is very, very hot, so we only look from far away. Your oven at home could never get that hot!',
          more: 'Lava from Kīlauea, a volcano in Hawaii, is about 2,140 degrees Fahrenheit.',
          quotes: [
            'The eruption temperature of Kīlauea lava is about 1,170 degrees Celsius (2,140 degrees Fahrenheit).',
          ],
          source: hot,
        },
        {
          id: 'volcanoes:rock',
          tiny: 'Lava turns to rock!',
          core: 'Lava doesn’t stay runny. It cools down, and then it turns into rock.',
          more: 'It cools by giving its heat away to everything it touches.',
          quotes: [
            'It cools (as it transfers its heat to everything it touches) and eventually turns to rock.',
          ],
          source: hawaii,
          woven: {
            when: ['volcano-island'],
            tiny: 'Tap, tap! Lava rock!',
            core: '{buddy} chose a lumpy black rock to sit on. It had been runny red lava once, but it had cooled down since, luckily for {buddy}.',
          },
        },
      ],
    },
    {
      id: 'land',
      ask: 'Can a volcano make an island?',
      facts: [
        {
          id: 'volcanoes:islands',
          tiny: 'A mountain in the sea!',
          core: 'Yes! The islands of Hawaii are the tops of great big mountains. The rest of each mountain is under the sea.',
          more: 'Lava built those mountains up from the bottom of the sea, one layer on top of another.',
          quotes: [
            'The Hawaiian Islands are only the tops of great mountains that reach deep into the sea.',
            'Hawaiian shield volcanoes are formed by lava flowing on the ocean floor and building layer upon layer into great volcanoes.',
          ],
          source: hawaii,
          woven: {
            when: ['volcano-island'],
            tiny: 'A mountain in the sea!',
            core: '“Some islands are just the tops of mountains,” said {buddy}, patting the sand. “All the rest is hiding under the sea.”',
          },
        },
        {
          id: 'volcanoes:new',
          tiny: 'A baby volcano!',
          core: 'Near Hawaii, a brand-new volcano is forming!',
          more: 'Volcanoes there build up under the sea for a long time before anyone can see the top.',
          quotes: [
            'a new volcano forming directly above the hot spot named Lōʻihi',
            'Hawaiʻi shield volcanoes are building under the ocean a long time before they ever emerge above sea level.',
          ],
          source: hawaii,
        },
      ],
    },
    {
      id: 'kinds',
      ask: 'Are there different kinds?',
      facts: [
        {
          id: 'volcanoes:cinder',
          tiny: 'A little cone!',
          core: 'The simplest kind of volcano is called a cinder cone.',
          more: 'Another kind, the shield volcano, is built almost all from runny lava.',
          quotes: [
            'Cinder cones are the simplest type of volcano.',
            'Shield volcanoes are built almost entirely of fluid lava flows.',
          ],
          source: about,
        },
        {
          id: 'volcanoes:many',
          tiny: 'So many volcanoes!',
          core: 'There are more than a thousand volcanoes in the world that could wake up one day. Scientists watch over them.',
          more: 'The count is about 1,350, and that leaves out the ones under the sea.',
          quotes: [
            'There are about 1,350 potentially active volcanoes worldwide, not counting the volcanoes under the oceans.',
          ],
          source: about,
        },
      ],
    },
  ],
};
