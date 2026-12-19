import type { PageTexts, StarterStory } from '../types';

// A true story told by Nori the narwhal, with attitude: how Jules Verne
// imagined submarines, moon trips and a race around the world long before
// they happened (and how his submarine got mistaken for a giant narwhal).

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I’m Nori, {name}! A narwhal!',
  'A boy named Jules. Ships!',
  'Jules loved stories.',
  'Read, read. Write, write.',
  'A balloon book! Hooray!',
  'Up to the moon!',
  'Down under the sea!',
  'Around the world! Trains! Ships!',
  'Books and books and books.',
  'Imagine, {name}! Splash!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hello, {name}! I’m Nori the narwhal. I live in the sea.',
  'Long ago in France, a boy named Jules watched the ships.',
  'Jules grew up and wanted to write adventure stories.',
  'He read about science and maps, and he wrote every day.',
  'His first big book was about a balloon trip. People loved it!',
  'Next, he wrote about a trip up to the moon.',
  'Then a ship that swims under the sea, like me!',
  'Then a race around the world by train and ship.',
  'Jules wrote lots and lots of adventure books.',
  'Later, his ideas came true. What will you imagine, {name}?',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hello, {name}! I’m Nori the narwhal. I have one long tooth and I never leave the ocean. But I know a story about a man who went everywhere.',
  'Long ago in France, a boy named Jules Verne lived in a town full of ships. He watched them sail away and wondered where they went.',
  'His papa wanted him to be a lawyer. So Jules went to Paris to study. But what he really loved was writing stories.',
  'At first, nobody wanted his stories. So Jules read about science, studied maps and wrote piles of notes. He kept on trying.',
  'Then he wrote a book about a trip in a hot-air balloon. People loved it! After that, he wrote a new adventure almost every year.',
  'He wrote about three travellers flying to the moon. Nobody had ever done that! About a hundred years later, real people did.',
  'He wrote about a big ship that swims under the sea. In the story, people think it is a giant narwhal. Ha! I like this man.',
  'He wrote about a race around the world in eighty days, with trains, ships and an elephant. Many years later, a real reporter did it even faster!',
  'Jules wrote more than fifty adventure books. He even had his own little boat, and he wrote stories on it.',
  'I can’t leave the sea, {name}. But in a book, I have been to the moon! What will you imagine? Maybe it will come true.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hello, {name}! I’m Nori the narwhal. I have one long, twisty tooth, I look a bit different, and I never, ever leave the ocean. But I know a true story about a man whose stories went everywhere.',
  'About two hundred years ago in France, a boy named Jules Verne lived in a town called Nantes, beside a river full of ships. He watched them sail away and wondered where in the world they went.',
  'His papa wanted him to be a lawyer, like him. So Jules went to Paris to study. But what he really loved was writing stories and plays. I understand. Not everyone fits the plan.',
  'At first, nobody wanted to print his stories. So Jules went to the library and read about science and new machines. He studied maps and wrote thousands of little notes. He kept on trying.',
  'Then a kind book maker liked his story about explorers in a hot-air balloon. It came out in 1863, and people loved it! After that, Jules wrote a new adventure almost every year.',
  'He wrote about three travellers flying to the moon in a giant hollow bullet, setting off from Florida. Nobody had ever done that! About a hundred years later, three real astronauts set off from Florida, too.',
  'He wrote about the Nautilus, a huge ship that swims under the sea and runs on electricity. At the start of the story, people think it is a giant narwhal. Ha! I like this man very much.',
  'He wrote about a race around the world in eighty days, with trains, steamships and an elephant. Many years later, a real reporter named Nellie Bly did it in seventy-two days, and she stopped to visit Jules on the way!',
  'Jules wrote more than fifty adventure books. He bought his own boat and wrote stories on board. People all over the world still read him today.',
  'I can’t leave the sea, {name}. But inside a book, I have been to the moon and around the world! That is what Jules gave us. What will you imagine? Maybe one day it will come true.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hello, {name}! I’m Nori the narwhal. I have one long, twisty tooth, I look a bit different from other whales, and I never, ever leave the ocean. But I know a true story about a man whose stories went everywhere: up, down and all the way around.',
  'In 1828 in France, a boy named Jules Verne was born in a town called Nantes, beside a wide river full of ships. He watched them sail away toward the sea and wondered where in the world they went. Sensible boy. The sea is the best part.',
  'People say that when Jules was eleven he tried to sail away on a ship, and his papa fetched him home. Nobody knows if that is true. We do know his papa wanted him to be a lawyer, so Jules went to Paris to study. But what he really loved was writing.',
  'At first, nobody wanted to print his stories. So Jules went to the library and read about science and new machines. He studied maps of faraway places and wrote thousands of little notes. He kept on writing, early every morning.',
  'Then a book maker named Mr Hetzel liked his story about explorers crossing Africa in a hot-air balloon. It came out in 1863, and people loved it! After that, Jules wrote a new adventure almost every year, each one packed with real science.',
  'He wrote about three travellers flying to the moon in a giant hollow bullet, setting off from Florida and splashing down in the ocean. Nobody had ever done that! About a hundred years later, three real astronauts set off from Florida and splashed down in the ocean, too.',
  'He wrote about the Nautilus, a huge ship that swims under the sea and runs on electricity. Real submarines back then were tiny and slow. At the start of the story, people think the Nautilus is a giant narwhal. Ha! I like this man very much.',
  'He wrote about a race around the world in eighty days, with trains, steamships and even an elephant. Many years later, a real reporter named Nellie Bly did it in seventy-two days. She stopped to visit Jules on the way, and he wished her good luck!',
  'Jules wrote more than fifty adventure books. He bought his own sailing boat and wrote stories on board, rocking on the waves. People all over the world still read him today, in more languages than almost any other writer.',
  'I can’t leave the sea, {name}, and that’s fine by me. But inside a book, I have been to the moon and around the world! That is what Jules gave us. What will you imagine? Write it down. Maybe one day it will come true.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hello, {name}! I’m Nori the narwhal. I have one long, twisty tooth, I look a bit different from other whales, and I never, ever leave the ocean. Some people think that makes my world small. It doesn’t. I know a true story about a man whose stories went everywhere: up, down and all the way around. And one of them has a narwhal in it. Sort of.',
  'In 1828 in France, a boy named Jules Verne was born in a town called Nantes, beside a wide river full of ships. Tall sailing ships tied up close to his home. He watched them slide away toward the sea and wondered where in the world they went. Sensible boy. The sea is the best part of anywhere.',
  'People say that when Jules was eleven he tried to sail away on a ship, and his papa fetched him home. Nobody knows if that is true, but it makes a good story. We do know his papa wanted him to be a lawyer, so Jules went to Paris to study law. But what he really loved was writing stories and plays.',
  'At first, nobody wanted to print his stories. He did not give up. He went to the library and read everything about science and new machines. He studied maps of faraway places and wrote thousands of little notes about what he learned. He got up very early every morning to write before the day began.',
  'Then a book maker named Mr Hetzel liked his story about explorers crossing Africa in a hot-air balloon. It came out in 1863, and people loved it! Mr Hetzel asked for more. After that, Jules wrote a new adventure almost every year, each one packed with real science, so that the wildest trips felt as if they could truly happen.',
  'He wrote about three travellers flying to the moon in a giant hollow bullet, setting off from Florida and splashing down in the ocean. Nobody had ever done that! About a hundred years later, three real astronauts set off from Florida, flew to the moon and splashed down in the ocean, too. Their rocket was different from his giant cannon, which would never have worked. But still!',
  'He wrote about the Nautilus, a huge ship that swims under the sea and runs on electricity, with a library and big windows for watching fish. Real submarines back then were tiny and slow. At the start of the story, people are sure the Nautilus is a giant narwhal. A narwhal! In a famous book! I like this man very much.',
  'He wrote about a race around the world in eighty days, with trains, steamships and even an elephant. Could anyone really do it? Many years later, a real reporter named Nellie Bly set off to find out. She stopped in France to visit Jules on the way, and he wished her good luck. She made it home in seventy-two days!',
  'Jules wrote more than fifty adventure books. He bought his own sailing boat, named it the Saint-Michel, and wrote stories on board, rocking on the waves. People all over the world still read him today, in more languages than almost any other writer. Inventors and explorers have said that his books first made them dream.',
  'I can’t leave the sea, {name}, and that’s fine by me. But inside a book, I have been to the moon, around the world and under my own ocean in a ship with windows! That is what Jules gave us. He read, he wondered, and he wrote it down. What will you imagine? Write it down. Maybe one day it will come true.',
];

export default {
  id: 'before-it-happened',
  title: 'Before It Happened: The True Story of Jules Verne',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Nori the narwhal never leaves the ocean, but she tells {name} the true story of Jules Verne, the writer who loved science and maps and imagined moon trips, a great submarine and a race around the world long before they happened.',
  lesson:
    'True facts: Jules Verne, born in Nantes in 1828, loved science and maps and wrote adventures about a trip to the moon, the submarine Nautilus and a journey around the world in eighty days, long before such things happened. Reading and imagining can take you anywhere.',
  artStyle:
    'Lively, adventurous history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Nori is a small blue-grey narwhal with one long twisty tooth who narrates from the waves at the bottom of every page, never leaving the water. The history pages show France in the 1800s: the harbour town of Nantes with tall sailing ships, a Paris library with gas lamps, a writing desk heaped with maps and note cards, and Jules Verne with curly hair and (later) a bushy beard. His stories appear as old-fashioned engraving-style dream pictures washed with color: a striped hot-air balloon, a bullet-shaped moon capsule, the long riveted Nautilus with round windows, a steam train, a steamship and an elephant. Sea blues, brass and sunset orange with small stars.',
  scenes: [
    'Nori the narwhal popping up from sparkling blue waves, her long twisty tooth pointing to the sky, waving a flipper at the child on the shore.',
    'A boy, Jules, at a window in the harbour town of Nantes watching tall sailing ships slide down the wide river toward the sea.',
    'Young Jules in Paris at a desk piled with heavy law books, secretly writing a story on a sheet hidden underneath.',
    'Jules in a big library surrounded by science magazines, maps and towers of little note cards, an early-morning sun at the window.',
    'A striped hot-air balloon floating over a green land; below, Jules and a smiling book maker holding up a freshly printed book.',
    'A bullet-shaped capsule with three travellers at the window flying toward a big friendly moon; a small picture of it splashing down in the sea near Nori.',
    'The long Nautilus gliding underwater with glowing round windows; Nori swimming alongside looking very pleased, sailors above pointing at a narwhal-shaped shadow.',
    'A map of the world with a dotted line all the way around: a steam train, a steamship and an elephant along it; a young reporter with a small bag shaking hands with bearded Jules.',
    'Bearded Jules writing happily on the deck of his own sailing boat, pages weighted down with a seashell, a tall stack of his books beside him.',
    'Nori in the moonlit sea balancing an open book on her tooth, the child reading on the shore; the moon, a balloon and a tiny submarine in the sky and sea around them.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'Jules needs a new adventure! Where would {name} send it: up to the moon or down under the sea?',
      options: [
        {
          icon: '🌙',
          label: 'Up to the moon',
          line: '“Up to the moon!” says {name}. Good pick. Jules wrote both!',
        },
        {
          icon: '🌊',
          label: 'Under the sea',
          line: '“Under the sea!” says {name}. My favorite! Jules wrote both. Moon first.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How would {name} race around the world: by train or by ship?',
      options: [
        {
          icon: '🚂',
          label: 'By train',
          line: '“By train!” says {name}. All aboard! And Jules kept on writing.',
        },
        {
          icon: '🚢',
          label: 'By ship',
          line: '“By ship!” says {name}. I’ll swim alongside! And Jules kept on writing.',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['you-can-be', 'ask-why', 'talks-to-reader'],
} satisfies StarterStory;
