import type { Source, Topic } from '../types';

const smithsonian: Source = {
  name: 'Smithsonian Ocean',
  url: 'https://ocean.si.edu/ocean-life/sharks-rays/sharks',
};
const noaa: Source = {
  name: 'NOAA Fisheries',
  url: 'https://www.fisheries.noaa.gov/feature-story/12-shark-facts-may-surprise-you',
};

export const sharks: Topic = {
  id: 'sharks',
  icon: '🦈',
  name: 'Sharks',
  title: 'Say Hello to Sharks',
  words: ['shark', 'hammerhead'],
  friends: /\bshark$/,
  place: 'ocean',
  hello: {
    tiny: 'Hi, {name}! Splash!',
    core: 'Dream the bunny had put on a snorkel, a swim ring and two more swim rings. “Ready, {name}?” she said. “Today we’re meeting sharks.”',
  },
  goodbye: {
    tiny: 'Bye-bye, sharks!',
    core: 'Dream took off all three swim rings. “They were much more interesting than scary,” she said, and she waved a flipper at the sea.',
  },
  play: {
    ask: 'How does {name} want to swim?',
    options: [
      {
        icon: '🌊',
        label: 'Slow and wavy',
        line: 'Swish… swish… {name} swam in big, lazy curves.',
      },
      {
        icon: '💨',
        label: 'Fast and zoomy',
        line: 'Zip! {name} shot past Dream in a cloud of bubbles.',
      },
    ],
  },
  wonders: [
    {
      id: 'bodies',
      ask: 'What are sharks made of?',
      facts: [
        {
          id: 'sharks:cartilage',
          tiny: 'Bendy like your nose!',
          core: 'Sharks have no bones! Their skeletons are made of cartilage. Wiggle your nose or your ear: that is cartilage too.',
          more: 'Cartilage is much lighter than bone, and that helps sharks stay afloat.',
          quotes: [
            'sharks have skeletons made of cartilage—the hard but flexible material that makes up human noses and ears.',
            'Cartilage is much lighter than bone, which allows sharks to stay afloat',
          ],
          source: smithsonian,
          woven: {
            when: 'friend',
            tiny: 'Wiggle, wiggle, nose!',
            core: '{friend} wiggled {name}’s nose. “Bendy!” said {friend}. “I’m made of that all the way through. Not one bone!”',
          },
        },
        {
          id: 'sharks:skin',
          tiny: 'Smooth! Scratchy!',
          core: 'Shark skin feels smooth if you stroke it one way. Stroke it the other way and it feels like sandpaper!',
          more: 'A shark is smooth and scratchy at the same time.',
          quotes: ['in the opposite direction, they feel like sandpaper.'],
          source: smithsonian,
        },
      ],
    },
    {
      id: 'teeth',
      ask: 'What about their teeth?',
      facts: [
        {
          id: 'sharks:teeth',
          tiny: 'New teeth! And more!',
          core: 'Do you have a wobbly tooth? Sharks lose teeth all the time, and new ones keep on coming.',
          more: 'Imagine how busy a shark tooth fairy would be.',
          quotes: ['Sharks are constantly shedding their teeth and replacing them with new ones.'],
          source: smithsonian,
          woven: {
            when: 'friend',
            tiny: 'Clink! A tooth!',
            core: 'A tooth went clink on the ground. “Oh, that’s mine,” said {friend} cheerfully. “Don’t worry. I always have another one coming.”',
          },
        },
        {
          id: 'sharks:shapes',
          tiny: 'Pointy teeth! Tiny teeth!',
          core: 'Some sharks have pointy teeth for catching fish. Some sharks sift tiny food out of the water, and their teeth are very, very small.',
          more: 'You can guess what a shark eats by looking at its teeth.',
          quotes: [
            'Some have pointed teeth for grabbing fish out of the water.',
            'still have teeth, but they are very small',
          ],
          source: smithsonian,
        },
      ],
    },
    {
      id: 'senses',
      ask: 'How do they find their way?',
      facts: [
        {
          id: 'sharks:eyes',
          tiny: 'Big eyes in the dark!',
          core: 'Most sharks see well in the dark. They can see colors, too.',
          more: 'That is handy in the sea, where it can get very dim.',
          quotes: [
            'Most sharks can see well in dark lighted areas, have fantastic night vision, and can see colors.',
          ],
          source: noaa,
        },
        {
          id: 'sharks:blink',
          tiny: 'No blinks! Can you?',
          core: 'Sharks have eyelids, but they don’t blink. Have a staring contest with a shark and the shark will win!',
          more: 'Try it now. How long can you go without blinking?',
          quotes: ['Sharks have eyelids, but they don’t blink'],
          source: smithsonian,
          woven: {
            when: 'friend',
            tiny: 'Stare… stare… you win!',
            core: 'They had a staring contest. {friend} won, then won again, then remembered to mention that sharks don’t blink.',
          },
        },
        {
          id: 'sharks:line',
          tiny: 'Tickly water!',
          core: 'A shark has a special line along its body, from its head to its tail. It feels the water moving!',
          more: 'It is called the lateral line. Sharks have six senses in all, and people usually count five.',
          quotes: [
            'a shark has a lateral line running along the middle of its body from head to tail.',
            'Sharks have six highly refined senses for both hunting and communication',
          ],
          source: smithsonian,
        },
      ],
    },
    {
      id: 'kinds',
      ask: 'Which sharks are special?',
      facts: [
        {
          id: 'sharks:biggest',
          tiny: 'The biggest fish!',
          core: 'The biggest shark is the whale shark. It isn’t a whale. It is the biggest fish in the world, and it is gentle.',
          more: 'It is one of the sharks that feed on tiny floating food.',
          quotes: ['The largest shark (and also largest fish) is the gentle whale shark'],
          source: smithsonian,
        },
        {
          id: 'sharks:smallest',
          tiny: 'A teeny shark!',
          core: 'The smallest shark is the dwarf lantern shark. It is only about as long as a pencil!',
          more: 'That is shorter than a school ruler!',
          quotes: ['clocking in at only 8 inches long'],
          source: smithsonian,
        },
        {
          id: 'sharks:fastest',
          tiny: 'Zoom, shark, zoom!',
          core: 'The fastest shark that we know of is the shortfin mako.',
          more: 'If sharks had a race day, the mako would be the one to watch.',
          quotes: ['which is the fastest known shark'],
          source: smithsonian,
        },
      ],
    },
  ],
};
