import type { PageTexts, StarterStory } from '../types';

// A true story told as a detective case: Lumi the fox and the child follow the
// clues in a mysterious backwards notebook to its owner, Leonardo da Vinci.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A mystery notebook, {name}!',
  'A wing. A wheel. A face.',
  'A mirror! Now we can read!',
  'It’s Leonardo’s notebook!',
  'Leonardo learns to paint.',
  'Birds! Wings! A flying machine!',
  'Why? How? Why? How?',
  'A lady with a little smile.',
  'His ideas came true!',
  'Case closed! Draw, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Lumi the fox finds an old notebook. A mystery, {name}!',
  'First clue: drawings of a wing, a wheel and a face.',
  'Second clue: the writing is backwards! A mirror fixes it.',
  'The notebook belonged to Leonardo, a boy from Italy.',
  'Young Leonardo went to the city to learn to paint.',
  'He watched birds and drew machines with flapping wings.',
  'He wrote down questions all day. Why? How?',
  'He painted a lady with a little smile, the Mona Lisa.',
  'Long after, people built machines like the ones he drew.',
  'Case closed! Lumi gives {name} a notebook to fill.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Lumi the fox has found a very old notebook. Nobody can read the squiggly writing! “A mystery, {name}! Let’s solve the case.”',
  'Clue one: the pages are full of drawings. A bird’s wing. A wheel. A face. Swirls of water. Lumi guesses, “A wizard’s spell book?” Wrong guess!',
  'Clue two: Lumi’s glowing tail lights up a mirror. In the mirror, the writing turns the right way round! Someone wrote it all backwards.',
  'The clues lead to a boy named Leonardo. He was born long ago near a little town called Vinci, in Italy. He loved animals and drawing.',
  'When Leonardo was a teenager, he went to the city of Florence. In an artist’s workshop, he learned to mix paint and to draw.',
  'Clue three: birds! Leonardo watched birds for hours. He drew flying machines with big flapping wings. People say he bought caged birds just to set them free.',
  'Clue four: questions. Leonardo wrote little lists of things to find out. One note says to learn about a woodpecker’s tongue!',
  'Leonardo painted, too. His most famous painting is a lady with a tiny smile, the Mona Lisa. He worked on it for years.',
  'His flying machines never flew. But hundreds of years later, people built planes and parachutes, a bit like his drawings.',
  'Case closed! The notebook belonged to Leonardo da Vinci, who was curious about everything. Lumi hands {name} a new notebook. “What will you wonder about?”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Lumi the fox has found a very old notebook, and Lumi’s tail is glowing with excitement. Nobody can read the squiggly brown writing! “A mystery, {name}! Get your magnifying glass. Let’s solve the case.”',
  'Clue one: the pages are full of drawings. A bird’s wing. A wheel with teeth. A face. Swirls of water. A horse. Lumi guesses, “It’s a wizard’s spell book!” Wrong guess, Lumi. Keep looking.',
  'Clue two: Lumi’s glowing tail lights up a mirror. In the mirror, the writing turns the right way round! Someone wrote every word backwards, from right to left, most likely with the left hand.',
  'The clues lead to a boy named Leonardo. He was born in 1452 near a little hill town called Vinci, in Italy. He loved being outdoors, looking closely at animals, plants and water, and drawing them.',
  'When Leonardo was about fourteen, he went to the busy city of Florence. He worked in an artist’s workshop, where he learned to mix paint, to draw and to make statues. Soon he was very, very good.',
  'Clue three: birds! Leonardo watched birds for hours and drew how their wings moved. He drew flying machines with big flapping wings. People say he bought caged birds at the market just to set them free.',
  'Clue four: questions. Leonardo wrote lists of things he wanted to find out. One note reminds him to learn about the tongue of a woodpecker! He filled thousands of pages with ideas, and he did not finish them all.',
  'Leonardo painted, too. In about 1503 he began his most famous painting: a lady with a tiny smile, called the Mona Lisa. He worked on it for years and kept it with him wherever he went.',
  'His flying machines never flew. But hundreds of years later, people built planes and parachutes, a bit like his drawings. The Mona Lisa hangs in a museum in Paris, and visitors come from all over the world.',
  'Case closed! The backwards notebook belonged to Leonardo da Vinci, who was curious about everything. Lumi hands {name} a brand-new notebook. “Your turn, detective. What will you wonder about first?”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Lumi the fox has found a very old notebook, and Lumi’s tail is glowing with excitement. The pages are covered in squiggly brown writing that nobody can read! “A mystery, {name}! Get your magnifying glass and your thinking cap. We are going to find out who wrote this. Let’s solve the case.”',
  'Clue one: the pages are full of drawings. A bird’s wing. A wheel with teeth. A face. Swirls of water. A horse’s leg. Whoever made them looked very closely at everything. Lumi guesses, “It’s a wizard’s spell book!” Wrong guess, Lumi. Good detectives keep looking.',
  'Clue two: Lumi’s glowing tail lights up a mirror. In the mirror, the writing turns the right way round! Someone wrote every word backwards, from right to left, most likely with the left hand. Nobody knows for sure why. Maybe it stopped the wet ink from smudging.',
  'The clues lead to a boy named Leonardo. He was born in 1452 near a little hill town called Vinci, in Italy. That is where his name comes from: Leonardo da Vinci means “Leonardo from Vinci.” He loved being outdoors, looking closely at animals, plants and water, and drawing them.',
  'When Leonardo was about fourteen, he went to the busy city of Florence. He worked in the workshop of a famous artist, where he learned to mix paint, to draw and to make statues. Soon he was very, very good, and people asked him to paint for them.',
  'Clue three: birds! Leonardo watched birds for hours and filled pages with drawings of how their wings moved. He drew flying machines with big flapping wings, and a parachute, too. People say he bought caged birds at the market just to open the door and set them free.',
  'Clue four: questions. Leonardo wrote lists of things he wanted to find out. One note reminds him to learn about the tongue of a woodpecker! He filled thousands of notebook pages with ideas. He started so many things that he did not finish them all.',
  'Leonardo painted, too. In about 1503 he began his most famous painting: a lady with a tiny smile, called the Mona Lisa. He worked on it for years and kept it with him wherever he went. People say he asked musicians to play so that she would keep smiling.',
  'His flying machines never flew. But hundreds of years later, people built planes and parachutes, a bit like his drawings. A parachute made from his sketch really worked! The Mona Lisa hangs in a museum in Paris, and visitors come from all over the world.',
  'Case closed! The backwards notebook belonged to Leonardo da Vinci: painter, inventor and one of the most curious people who ever lived. Lumi hands {name} a brand-new notebook. “Your turn, detective. What will you wonder about first?”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Lumi the fox has found a very old notebook, and Lumi’s tail is glowing with excitement. The pages are covered in squiggly brown writing that nobody can read, not even upside down! “A mystery, {name}! Get your magnifying glass and your thinking cap. We are going to find out who wrote this, one clue at a time. Let’s solve the case of the backwards notebook.”',
  'Clue one: the pages are full of drawings. A bird’s wing. A wheel with teeth. A face. Swirls of water. A horse’s leg. The petals of a flower. Whoever made them looked very closely at everything and wanted to know how it worked. Lumi guesses, “It’s a wizard’s spell book!” Wrong guess, Lumi. That happens to every detective. Good detectives keep looking.',
  'Clue two: Lumi’s glowing tail lights up a mirror. In the mirror, the writing turns the right way round! Someone wrote every word backwards, from right to left, so that it reads properly only in a mirror. The writer was most likely left-handed. Nobody knows for sure why the notes are backwards. Maybe it stopped a left hand from smudging the wet ink.',
  'The clues lead to a boy named Leonardo. He was born in 1452 near a little hill town called Vinci, in Italy. That is where his name comes from: Leonardo da Vinci simply means “Leonardo from Vinci.” He loved being outdoors among the olive trees and streams, looking closely at animals, plants and water, and drawing what he saw.',
  'When Leonardo was about fourteen, he went to the busy city of Florence. He worked in the workshop of a famous artist named Verrocchio, where he learned to mix paint, to draw, to work with metal and to make statues. Soon he was very, very good, and important people asked him to paint for them. He liked music, too, and played an instrument a bit like a violin.',
  'Clue three: birds! Leonardo watched birds for hours and filled pages with drawings of how their wings bent and tilted in the wind. He drew flying machines with big flapping wings, and a parachute shaped like a tent. He loved animals. People say he bought caged birds at the market just to open the door and watch them fly free.',
  'Clue four: questions. Leonardo wrote lists of things he wanted to find out, and he liked to keep a little notebook with him. One note reminds him to learn about the tongue of a woodpecker! More than seven thousand of his notebook pages still exist. He started so many things that he did not finish them all, and that is a true fact about him.',
  'Leonardo painted, too. In about 1503 he began his most famous painting: a lady with a tiny smile, called the Mona Lisa. It is smaller than most people expect, and it is painted on a wooden board. He worked on it for years and kept it with him wherever he went. People say he asked musicians to play so that she would keep smiling.',
  'His flying machines never flew. They were too heavy for arms and legs to lift. But hundreds of years later, people built planes, helicopters and parachutes, a bit like his drawings. In the year 2000, a skydiver tried a parachute made from his sketch, and it really worked! The Mona Lisa hangs in a museum in Paris, and millions of visitors come to see her smile.',
  'Case closed! The backwards notebook belonged to Leonardo da Vinci: painter, inventor and one of the most curious people who ever lived. His secret was not magic. He simply never stopped asking “why?” and “how?” Lumi hands {name} a brand-new notebook, with all its pages empty. “Your turn, detective. What will you wonder about first?”',
];

export default {
  id: 'the-backwards-notebook',
  title: 'The Case of the Backwards Notebook: The True Story of Leonardo da Vinci',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Lumi the fox finds an old notebook nobody can read, and {name} helps follow the clues: mirror writing, bird wings, flying machines and a lady with a little smile all lead to Leonardo da Vinci, who was curious about everything.',
  lesson:
    'True facts: Leonardo da Vinci filled thousands of notebook pages with mirror writing and ideas, sketched flying machines inspired by birds, and painted the Mona Lisa; people say he bought caged birds to set them free. Asking “why?” and “how?” is how discoveries begin.',
  artStyle:
    'Playful, warm history picture-book art in watercolour and brown ink, in the Lullumi Storybook Galaxy look (Day mode). Lumi is a small orange fox with a softly glowing tail tip that works like a detective’s lamp; Lumi and the child carry a magnifying glass and appear on each page beside the open notebook. Clues are drawn as old cream notebook pages in brown ink, like Renaissance sketches: bird wings, toothed wheels, swirling water, a flapping-wing flying machine, a tent-shaped parachute, with lines of backwards handwriting. The history pages show Italy around the year 1500: the hill town of Vinci with olive trees, the red rooftops and dome of Florence, a busy artist’s workshop, and Leonardo with long hair (and a long beard when older) in a rose-colored tunic.',
  scenes: [
    'Lumi the fox, tail glowing, holding out a very old leather notebook covered in squiggly brown writing; the child with a magnifying glass.',
    'An open notebook page of brown-ink drawings: a bird’s wing, a toothed wheel, a face, swirls of water, a horse’s leg; Lumi imagining a wizard in a thought bubble with a question mark.',
    'Lumi’s glowing tail lighting up a small mirror held to the page; in the mirror the squiggly writing looks like neat, readable handwriting.',
    'A boy, Leonardo, lying in the grass above the hill town of Vinci, drawing a lizard and a flower among olive trees.',
    'Teenage Leonardo in a busy workshop in Florence grinding colors and painting, the great red dome of the city seen through the window.',
    'Leonardo opening a cage in a market so that small birds fly up into the sky; behind him a sketch of a machine with big flapping wings.',
    'Leonardo’s desk heaped with loose pages, lists and half-finished models; a little sketch of a woodpecker; a small notebook tied at his belt.',
    'Leonardo, older with a long beard, painting a lady with a tiny smile while two musicians play for her.',
    'A modern sky with a plane, a helicopter and a tent-shaped parachute floating down; below, a museum crowd in front of the small smiling painting.',
    'Lumi stamping “Case closed” on a folder and handing the child a brand-new blank notebook, the child’s pencil ready.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'So many drawings! Which clue will {name} look at more closely: the wing or the wheel?',
      options: [
        {
          icon: '🪶',
          label: 'The wing',
          line: '“The wing!” says {name}. But wait. What about that funny writing?',
        },
        {
          icon: '⚙️',
          label: 'The wheel',
          line: '“The wheel!” says {name}. But wait. What about that funny writing?',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'If {name} had a notebook like Leonardo’s, what would go on page one: a bird or a flying machine?',
      options: [
        {
          icon: '🐦',
          label: 'A bird',
          line: '“A bird!” says {name}. Lumi’s tail glows. Just like Leonardo!',
        },
        {
          icon: '🛩️',
          label: 'A flying machine',
          line: '“A flying machine!” says {name}. Lumi’s tail glows. Just like Leonardo!',
        },
      ],
    },
  ],
  voice: 'case-file',
  touches: ['ask-why', 'draw-your-way', 'you-can-be'],
} satisfies StarterStory;
