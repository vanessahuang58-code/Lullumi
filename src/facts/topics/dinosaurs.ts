import type { Source, Topic } from '../types';

const facts: Source = {
  name: 'the American Museum of Natural History',
  url: 'https://www.amnh.org/dinosaurs/dinosaur-facts',
};
const nhm = (page: string): Source => ({
  name: 'the Natural History Museum',
  url: `https://www.nhm.ac.uk/discover/${page}.html`,
});
const smithsonian: Source = {
  name: 'the Smithsonian',
  url: 'https://www.si.edu/newsdesk/factsheets/tyrannosaurus-rex',
};

export const dinosaurs: Topic = {
  id: 'dinosaurs',
  icon: '🦕',
  name: 'Dinosaurs',
  title: 'The Real Dinosaurs',
  words: [
    'dinosaur',
    'dino',
    'fossil',
    'triceratops',
    'stegosaurus',
    'tyrannosaurus',
    'trex',
    't rex',
  ],
  place: 'long-ago',
  hello: {
    tiny: 'Hi, {name}! Big footprints!',
    core: 'Lumi the fox found a footprint as big as a bathtub. “{name}, let’s follow it,” said Lumi, “all the way back to the dinosaurs.”',
  },
  goodbye: {
    tiny: 'Bye-bye, dinosaurs!',
    core: 'The footprints ended at a museum door. “Same time tomorrow?” whispered Lumi. {name} was already thinking of the next question.',
  },
  play: {
    ask: 'How does {name} want to walk today?',
    options: [
      {
        icon: '🦕',
        label: 'On four legs',
        line: 'Stomp, stomp, stomp, stomp! {name} went on hands and feet.',
      },
      { icon: '🦖', label: 'On two legs', line: 'Thud! Thud! {name} took the biggest steps ever.' },
    ],
  },
  wonders: [
    {
      id: 'size',
      ask: 'How big were they?',
      facts: [
        {
          id: 'dinosaurs:shapes',
          tiny: 'Four legs! Or two!',
          core: 'Dinosaurs came in all sorts of shapes and sizes. Some walked on four legs, and some walked on two.',
          more: 'There was no such thing as an ordinary dinosaur.',
          quotes: [
            'Dinosaurs took on a huge variety of shapes and sizes. Some walked on four legs and some on two.',
          ],
          source: nhm('what-are-dinosaurs'),
        },
        {
          id: 'dinosaurs:biggest',
          tiny: 'So, so big!',
          core: 'The biggest dinosaurs of all were called titanosaurs.',
          more: 'One of them, Patagotitan, may have been the longest dinosaur that ever lived.',
          quotes: [
            'The biggest dinosaurs of all were titanosaurs.',
            'potentially the longest dinosaur to have ever lived',
          ],
          source: nhm('what-is-the-biggest-dinosaur'),
        },
      ],
    },
    {
      id: 'food',
      ask: 'What did they eat?',
      facts: [
        {
          id: 'dinosaurs:rake',
          tiny: 'Munch, munch, leaves!',
          core: 'Diplodocus had a long neck and teeth like pencils. It raked the leaves right off the branches!',
          more: 'Other plant-eaters had teeth in other shapes, each good for the plants they liked.',
          quotes: [
            'The long-necked dinosaurs, such as Diplodocus, had long pencil-like teeth that they used to rake the leaves off branches.',
            'Plant-eating dinosaurs had teeth of various shapes designed for their particular diets.',
          ],
          source: facts,
          woven: {
            when: ['dino-valley'],
            tiny: 'Munch! A long neck!',
            core: 'A long-necked Diplodocus raked a branch bare with its pencil teeth, and leaves rained down on everyone’s heads.',
          },
        },
        {
          id: 'dinosaurs:triceratops',
          tiny: 'Lots and lots of teeth!',
          core: 'Triceratops had hundreds of teeth. Imagine brushing all of those!',
          more: 'They fit together like a wall, with sharp ridges along it.',
          quotes: [
            'Triceratops, for example, had hundreds of teeth that formed a solid "wall" with sharp ridges.',
          ],
          source: facts,
          woven: {
            when: ['dino-valley'],
            tiny: 'Big Triceratops smile!',
            core: 'A Triceratops smiled at them, and it was a very long smile, because it had hundreds of teeth to show.',
          },
        },
        {
          id: 'dinosaurs:stones',
          tiny: 'Gulp! A stone!',
          core: 'Some long-necked dinosaurs swallowed small stones on purpose!',
          more: 'The stones most likely helped grind up the food in their stomachs.',
          quotes: [
            'They also ingested small stones, called gastroliths, most likely to grind up the food in their stomachs',
          ],
          source: facts,
        },
      ],
    },
    {
      id: 'eggs',
      ask: 'Did they have eggs and feathers?',
      facts: [
        {
          id: 'dinosaurs:eggs',
          tiny: 'Dinosaur eggs!',
          core: 'Dinosaurs laid eggs, and some of those eggs turned to stone. People have found the eggs, and the nests too!',
          more: 'The eggs help scientists work out how some dinosaurs looked after their babies.',
          quotes: [
            'The discovery of dinosaur eggs and nests provided evidence for the behavior of some dinosaurs.',
            'Fossilized eggs have helped scientists understand how dinosaurs reproduced and cared for their young.',
          ],
          source: facts,
        },
        {
          id: 'dinosaurs:feathers',
          tiny: 'Fluffy feathers!',
          core: 'Some dinosaurs had feathers. Even some of the tyrannosaur family did!',
          more: 'T. rex had fluffy relatives.',
          quotes: ['some members of the tyrannosaurid family even had feathers'],
          source: smithsonian,
          woven: {
            when: ['dino-valley'],
            tiny: 'A feather! Tickle!',
            core: '{name} picked up a soft feather, looked around for the bird, and found a rather proud little dinosaur instead.',
          },
        },
      ],
    },
    {
      id: 'when',
      ask: 'When did they live?',
      facts: [
        {
          id: 'dinosaurs:first',
          tiny: 'Long, long, long ago!',
          core: 'The first dinosaurs lived about 245 million years ago. That is before every grandma’s grandma’s grandma!',
          more: 'Scientists call that time the Triassic Period.',
          quotes: ['Dinosaurs first appeared in the Triassic Period, around 245 million years ago'],
          source: nhm('when-did-dinosaurs-live'),
        },
        {
          id: 'dinosaurs:fossils',
          tiny: 'Dig, dig! A bone!',
          core: 'How do we know all this? Fossils! They are clues that stayed in the ground for millions of years.',
          more: 'Except for birds, everything we know about dinosaurs comes from them. Yes, birds are part of the dinosaur family!',
          quotes: ['Everything we know about non-avian dinosaurs is based on fossils'],
          source: facts,
        },
      ],
    },
  ],
};
