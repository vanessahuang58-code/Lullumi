import type { Source, Topic } from '../types';

const nwf: Source = {
  name: 'the National Wildlife Federation',
  url: 'https://www.nwf.org/Educational-Resources/Wildlife-Guide/Invertebrates/Octopuses',
};
const giant: Source = {
  name: 'the Monterey Bay Aquarium',
  url: 'https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/giant-pacific-octopus',
};
const day: Source = {
  name: 'the Monterey Bay Aquarium',
  url: 'https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/day-octopus',
};

export const octopuses: Topic = {
  id: 'octopuses',
  icon: '🐙',
  name: 'Octopuses',
  title: 'Eight Arms and Three Hearts',
  words: ['octopus', 'octopi', 'tentacle'],
  friends: /\boctopus$/,
  place: 'ocean',
  hello: {
    tiny: 'Hi, {name}! Who’s hiding?',
    core: '“That rock just winked at me,” said Nova the cat. {name} leaned closer. Rocks do not wink. Octopuses, on the other hand, are very good at being rocks.',
  },
  goodbye: {
    tiny: 'Bye-bye, octopus!',
    core: 'The octopus waved, and waved, and waved. “It takes a while,” said Nova, “when you have eight arms.”',
  },
  play: {
    ask: 'What should {name} pretend to be?',
    options: [
      {
        icon: '🪨',
        label: 'A bumpy rock',
        line: '{name} curled up small and did not move at all. Nova walked right past.',
      },
      {
        icon: '🌿',
        label: 'Wavy seaweed',
        line: 'Swish, sway! {name} waved like seaweed in the sea.',
      },
    ],
  },
  wonders: [
    {
      id: 'bodies',
      ask: 'What is inside an octopus?',
      facts: [
        {
          id: 'octopuses:hearts',
          tiny: 'Thump! Thump! Thump!',
          core: 'You have one heart. An octopus has three!',
          more: 'Put your hand on your chest. Now imagine two more thumps.',
          quotes: ['Octopuses have three functioning hearts.'],
          source: nwf,
          woven: {
            when: 'friend',
            tiny: 'Thump-thump-thump!',
            core: '{friend} hugged {name} so tightly that {name} could hear a heart thumping. And another. And one more after that.',
          },
        },
        {
          id: 'octopuses:bones',
          tiny: 'Squish! Squeeze!',
          core: 'An octopus has no bones at all. It can squeeze through a very small gap. Squish!',
          more: 'You couldn’t do that. Your bones would get stuck!',
          quotes: ['because they lack bones, they can fit through very small spaces.'],
          source: nwf,
          woven: {
            when: 'friend',
            tiny: 'Squish! Pop!',
            core: 'On the way home there was a gap much too small for anyone. {friend}, who had never owned a single bone, poured through it like syrup and popped out on the other side.',
          },
        },
      ],
    },
    {
      id: 'hiding',
      ask: 'How does it hide?',
      facts: [
        {
          id: 'octopuses:color',
          tiny: 'Now red! Now brown!',
          core: 'An octopus can change the color of its skin. It can change the pattern, too!',
          more: 'Special cells in its skin do the trick. They are called chromatophores.',
          quotes: [
            'Their skin contains cells called chromatophores that allow the octopus to change color and pattern.',
          ],
          source: nwf,
          woven: {
            when: 'friend',
            tiny: 'Red! Blue! Spotty!',
            core: '{friend} tried to keep the surprise a secret, but went spotty, then stripy, all over. It is hard to keep a secret in skin that changes color.',
          },
        },
        {
          id: 'octopuses:bumps',
          tiny: 'Flat! Bumpy!',
          core: 'The day octopus can make its skin go lumpy, so it looks like coral or rock.',
          more: 'It can look like seaweed as well, just by changing its bumps.',
          quotes: [
            'can transform its skin into long, lumpy ridges to mimic nearby corals, rocks, or algae',
          ],
          source: day,
        },
        {
          id: 'octopuses:blind',
          tiny: 'What color? Shh!',
          core: 'Here is a puzzle. Tests show that an octopus can’t see colors the way you do, but it is wonderful at matching them!',
          more: 'Even scientists find that surprising.',
          quotes: [
            'Experiments have shown that the octopus is color-blind',
            'one of the most sophisticated camouflage systems in the animal world',
          ],
          source: giant,
        },
      ],
    },
    {
      id: 'clever',
      ask: 'Is it clever?',
      facts: [
        {
          id: 'octopuses:jars',
          tiny: 'Pop! Open the jar!',
          core: 'The giant Pacific octopus can learn to open a jar. It can work out puzzles, too!',
          more: 'It can even get to know the people who look after it.',
          quotes: ['can learn to open jars, solve puzzles and interact with caretakers'],
          source: giant,
          woven: {
            when: 'friend',
            tiny: 'Twist! Pop! Open!',
            core: 'Nobody could open the snack jar. {friend} gave it one good twist and pop, off came the lid.',
          },
        },
        {
          id: 'octopuses:den',
          tiny: 'A snug little home!',
          core: 'An octopus likes to stay at home. Its home is called a den, and it is a small hole in the rocks or coral.',
          more: 'Scientists think it can remember places. That must be handy for finding the way home!',
          quotes: [
            'spend much of their time in dens—small holes and crevices in rocks and coral',
            'capable of learning, using tools, and remembering locations.',
          ],
          source: nwf,
        },
      ],
    },
    {
      id: 'babies',
      ask: 'How big do they get?',
      facts: [
        {
          id: 'octopuses:egg',
          tiny: 'A tiny egg!',
          core: 'The giant Pacific octopus starts out very small. Its egg is the size of a grain of rice!',
          more: 'The baby floats near the top of the sea for up to three months, eating tiny drifting food.',
          quotes: [
            'it hatches from an egg the size of a rice grain',
            'It drifts in the surface waters, eating plankton for up to three months',
          ],
          source: giant,
        },
        {
          id: 'octopuses:largest',
          tiny: 'The biggest octopus!',
          core: 'Then it grows, and grows, and grows. The giant Pacific octopus is the biggest kind of octopus in the world!',
          more: 'For dinner it mostly likes crabs and clams.',
          quotes: [
            'is the largest octopus species in the world',
            'eats an assortment of seafood—mostly crabs, clams, and other molluscs.',
          ],
          source: giant,
        },
      ],
    },
  ],
};
