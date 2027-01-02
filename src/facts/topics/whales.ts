import type { Source, Topic } from '../types';

const blue: Source = {
  name: 'Whale and Dolphin Conservation',
  url: 'https://us.whales.org/whales-dolphins/facts-about-blue-whales/',
};
const smithsonian: Source = {
  name: 'Smithsonian Ocean',
  url: 'https://ocean.si.edu/ocean-life/marine-mammals/whales',
};
const aquarium: Source = {
  name: 'the Monterey Bay Aquarium',
  url: 'https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/humpback-whale',
};

export const whales: Topic = {
  id: 'whales',
  icon: '🐋',
  name: 'Whales',
  title: 'The Whale Who Sang to Space',
  words: ['whale', 'humpback'],
  friends: /\bwhale$/,
  place: 'ocean',
  hello: {
    tiny: 'Hi, {name}! Big splash!',
    core: 'Psssssh! A fountain shot up out of the sea and landed on Lumi’s head. “{name},” said Lumi, dripping, “I think somebody big is saying hello.”',
  },
  goodbye: {
    tiny: 'Bye-bye, whales!',
    core: 'A huge tail waved once and slid under the water. Lumi, still dripping, hummed the whale’s song all the way home, a little out of tune.',
  },
  play: {
    ask: 'What should {name} say to the whale?',
    options: [
      {
        icon: '🎵',
        label: 'Sing a long note',
        line: 'Oooooooh, sang {name}. The sea went quiet to listen.',
      },
      {
        icon: '👋',
        label: 'Splash hello',
        line: 'Splash, splash! {name} made the friendliest splash in the sea.',
      },
    ],
  },
  wonders: [
    {
      id: 'size',
      ask: 'How big is a whale?',
      facts: [
        {
          id: 'whales:blue',
          tiny: 'So, so, so big!',
          core: 'The blue whale may be the biggest animal that has ever lived. Bigger than any animal you can think of!',
          more: 'The very longest can be about 108 feet long.',
          quotes: [
            'Blue whales are arguably the largest creature ever to have lived on Earth.',
            'Blue whales can grow to up to 33 meters (around 108 feet) in length',
          ],
          source: blue,
        },
        {
          id: 'whales:small',
          tiny: 'A small whale!',
          core: 'Not every whale is a giant. The pygmy right whale is only about 20 feet long.',
          more: 'Small for a whale is still much longer than your bed!',
          quotes: [
            'Pygmy right whales reach only about 20 feet in length, making them the smallest of the baleen whales.',
          ],
          source: smithsonian,
        },
      ],
    },
    {
      id: 'breathing',
      ask: 'How do whales breathe?',
      facts: [
        {
          id: 'whales:blowhole',
          tiny: 'Pssssh! Up it goes!',
          core: 'Whales can’t breathe underwater. They come up for air and breathe through a blowhole on top of the head.',
          more: 'A blowhole is a whale’s version of a nose.',
          quotes: [
            'Both baleen and toothed whales breathe through blowholes (the whale’s version of nostrils).',
          ],
          source: smithsonian,
          woven: {
            when: 'friend',
            tiny: 'Pssssh! Bless you!',
            core: '{friend} breathed out, and it rained on everybody. “Sorry,” said {friend}. “My nose is on top of my head.”',
          },
        },
        {
          id: 'whales:choose',
          tiny: 'In… and out!',
          core: 'You breathe without thinking about it. A whale has to decide to take each breath!',
          more: 'Some whales only half fall asleep when they rest.',
          quotes: [
            'Unlike humans who breathe automatically, whales have active control of when they breathe.',
            'Whales will also rest in a semi-conscious state',
          ],
          source: smithsonian,
          woven: {
            when: 'friend',
            tiny: 'Shh! Half asleep!',
            core: '{friend} only ever half dozed off. A whale has to remember every breath, so somebody inside had to stay up.',
          },
        },
      ],
    },
    {
      id: 'food',
      ask: 'What do whales eat?',
      facts: [
        {
          id: 'whales:krill',
          tiny: 'Tiny, tiny dinner!',
          core: 'The blue whale is enormous, but its food is tiny. It eats krill, which look like little shrimp.',
          more: 'It takes an awful lot of krill to fill a blue whale.',
          quotes: ['they feed on tiny shrimp-like crustaceans called krill'],
          source: blue,
        },
        {
          id: 'whales:baleen',
          tiny: 'No teeth! Just a net!',
          core: 'A humpback whale has no teeth. It has baleen plates that work like a net and catch its food.',
          more: 'The plates overlap, so the food stays in the net.',
          quotes: [
            'Instead of teeth, this filter-feeder has baleen plates that overlap to form a dense net',
          ],
          source: aquarium,
        },
      ],
    },
    {
      id: 'songs',
      ask: 'Do whales really sing?',
      facts: [
        {
          id: 'whales:song',
          tiny: 'Ooooh! A whale song!',
          core: 'Yes! Humpback whales sing long, twisty songs.',
          more: 'No other whale has songs with so many different parts.',
          quotes: ['Humpbacks have the most complex and varied songs of any whale species.'],
          source: aquarium,
          woven: {
            when: ['moonlit-sea', 'kelp-forest'],
            tiny: 'Ooooh! Who is singing?',
            core: 'Somewhere far off a humpback whale was singing, and every time they thought the song was over, it had another twist in it.',
          },
        },
        {
          id: 'whales:space',
          tiny: 'Whale songs in space!',
          core: 'People sent whale songs into space! They are riding on two spacecraft named Voyager 1 and Voyager 2.',
          more: 'Maybe one day somebody out there will press play.',
          quotes: [
            'We even sent humpback whale songs into outer space with the spacecrafts Voyager 1 and 2',
          ],
          source: smithsonian,
          woven: {
            when: ['comet-station', 'milky-way'],
            tiny: 'Ooooh! A song!',
            core: 'An old spacecraft sailed by, playing a whale song very quietly to itself. {name} hummed along until it was gone.',
          },
        },
        {
          id: 'whales:milk',
          tiny: 'Glug, glug, glug!',
          core: 'A baby blue whale drinks milk, just like a human baby. It drinks about 50 gallons every day!',
          more: 'That is about enough to fill a whole bathtub.',
          quotes: [
            "A blue whale calf can drink almost 200 liters (50 gallons) of its mother's milk every day.",
          ],
          source: blue,
        },
      ],
    },
  ],
};
