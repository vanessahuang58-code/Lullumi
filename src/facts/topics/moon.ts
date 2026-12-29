import type { Source, Topic } from '../types';

const spacePlace: Source = {
  name: 'NASA Space Place',
  url: 'https://spaceplace.nasa.gov/all-about-the-moon/en/',
};
const questions: Source = {
  name: 'NASA Science',
  url: 'https://science.nasa.gov/moon/top-moon-questions/',
};
const fiveThings: Source = {
  name: 'NASA Science',
  url: 'https://science.nasa.gov/solar-system/moon/five-things-to-know-about-the-moon/',
};
const starChild: Source = {
  name: 'NASA StarChild',
  url: 'https://starchild.gsfc.nasa.gov/docs/StarChild/solar_system_level1/moon.html',
};

export const moon: Topic = {
  id: 'moon',
  icon: '🌙',
  name: 'The Moon',
  title: 'A Trip Around the Moon',
  words: ['moon', 'lunar', 'astronaut', 'crater'],
  place: 'space',
  hello: {
    tiny: 'Hi, {name}! Look up!',
    core: 'Luna looked out of the window and wagged her tail. “It’s up, {name}! The Moon is up! Come on, let’s go and see it properly.”',
  },
  goodbye: {
    tiny: 'Night-night, Moon!',
    core: 'Back at the window, Luna gave one last sleepy wave. The Moon was right where they had left it, and now {name} knew its secrets.',
  },
  play: {
    ask: 'What should {name} do on the Moon?',
    options: [
      {
        icon: '🦘',
        label: 'Take a giant hop',
        line: 'Boing! {name} went up, up, up, and slowly down again.',
      },
      {
        icon: '👋',
        label: 'Wave to Earth',
        line: '{name} waved both arms at the blue Earth, just in case somebody was looking.',
      },
    ],
  },
  wonders: [
    {
      id: 'looks',
      ask: 'What does it look like up close?',
      facts: [
        {
          id: 'moon:size',
          tiny: 'A big round rock!',
          core: 'The Moon is rocky and covered in craters. Craters are big round dents.',
          more: 'It is about a quarter as wide as Earth.',
          quotes: ['a rocky, cratered place, roughly a quarter the size of Earth'],
          source: spacePlace,
        },
        {
          id: 'moon:gray',
          tiny: 'Gray, gray, gray!',
          core: 'From here the Moon looks silvery. Up close it is mostly gray, like an old road.',
          more: 'The smooth dark patches were once filled with lava, which cooled and went hard.',
          quotes: [
            "Up close, the Moon's surface is mostly shades of gray, in particular the color of old, well-worn asphalt.",
            'After the impacts, the craters filled with lava, which eventually cooled to form smooth, dark plains.',
          ],
          source: fiveThings,
          woven: {
            when: ['moon-crater'],
            tiny: 'Gray dust! Puff!',
            core: '{buddy} had packed silver paint to match the Moon, but up close it was as gray as an old road.',
          },
        },
        {
          id: 'moon:desert',
          tiny: 'Up the Moon hill!',
          core: 'The Moon has mountains and valleys, and wide flat plains like a desert.',
          more: 'You could go for a very long walk there and never meet a tree.',
          quotes: ['The Moon is like a desert with plains, mountains, and valleys.'],
          source: starChild,
        },
      ],
    },
    {
      id: 'shapes',
      ask: 'Why does it change shape?',
      facts: [
        {
          id: 'moon:phases',
          tiny: 'Thin Moon! Round Moon!',
          core: 'Some nights the Moon is a tiny sliver. Some nights it is a big round ball. Then it goes back again!',
          more: 'The Moon isn’t really changing. We see different parts of it lit up by the Sun as it travels around us.',
          quotes: [
            'from a tiny sliver to a half moon to a full moon and back again',
            'we see different parts of the Moon lit up by the Sun as the Moon travels in its orbit',
          ],
          source: spacePlace,
        },
        {
          id: 'moon:eight',
          tiny: 'Eight Moon shapes!',
          core: 'The Moon’s shapes are called phases, and there are eight of them.',
          more: 'It takes about four weeks to see them all.',
          quotes: [
            'all eight moon phases we see as the Moon makes a complete orbit of Earth about every four weeks',
          ],
          source: spacePlace,
        },
      ],
    },
    {
      id: 'people',
      ask: 'Have people been there?',
      facts: [
        {
          id: 'moon:first',
          tiny: 'Step, step, on the Moon!',
          core: 'Yes! Astronauts named Neil Armstrong and Buzz Aldrin were the first people to walk on the Moon. It was very dusty.',
          more: 'Imagine being the first person ever to leave a footprint there.',
          quotes: [
            'NASA astronauts Neil Armstrong and Buzz Aldrin were the first people to set foot on the dusty surface of the Moon',
          ],
          source: spacePlace,
        },
        {
          id: 'moon:rocks',
          tiny: 'Moon rocks in a bag!',
          core: 'Astronauts brought home bags of Moon rocks and Moon soil.',
          more: 'All together they weighed hundreds of pounds!',
          quotes: ['They collected hundreds of pounds of lunar soil and rock samples'],
          source: spacePlace,
        },
        {
          id: 'moon:only',
          tiny: 'Hello, Moon people!',
          core: 'The Moon is the only place in space that people have visited and walked around on.',
          more: 'So far, no one has stood on any planet but ours.',
          quotes: [
            'The Moon is the only place in our solar system, other than Earth, where humans have visited.',
          ],
          source: starChild,
        },
      ],
    },
    {
      id: 'moving',
      ask: 'How does it move?',
      facts: [
        {
          id: 'moon:orbit',
          tiny: 'Round and round us!',
          core: 'The Moon travels around and around the Earth. One trip takes about a month.',
          more: 'It turns as it goes, just once each trip.',
          quotes: [
            'The Moon takes about one month to orbit Earth',
            'the Moon to rotate once on its axis is equal to the time it takes for the Moon to orbit once around Earth',
          ],
          source: questions,
        },
        {
          id: 'moon:face',
          tiny: 'Same Moon face!',
          core: 'We always see the same side of the Moon. It never turns around to show us its back!',
          more: 'The Moon also tugs gently on our oceans and helps make the tides.',
          quotes: [
            'We always see the same side of the Moon from Earth.',
            "the pull of its gravity can still affect the Earth's ocean tides.",
          ],
          source: starChild,
          woven: {
            when: ['moonlit-sea'],
            tiny: 'Hello, Moon face!',
            core: '{buddy} waved at the Moon, which was showing the very same face it always shows, while it tugged softly at the sea.',
          },
        },
      ],
    },
  ],
};
