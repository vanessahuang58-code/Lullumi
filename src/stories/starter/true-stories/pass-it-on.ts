import type { PageTexts, StarterStory } from '../types';

// A true story guided by Cheddar the mouse: Aesop, the storyteller of ancient
// Greece, and how his fables were passed from teller to teller for 2,600
// years. Told as a growing chain: each teller is added to the list.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Cheddar has a story, {name}!',
  'Long ago. A storyteller. Aesop!',
  'Who was Aesop? Hmm.',
  'Animals that talk!',
  'A big lion. A tiny mouse!',
  'A fox. A crow. Cheese!',
  'Tell a friend. Tell a sailor.',
  'Write it down. A book!',
  'The slow tortoise wins!',
  'Now {name} tells it!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Cheddar the mouse has a very old story to tell {name}.',
  'Long, long ago in Greece, people say there lived a storyteller named Aesop.',
  'Nobody knows for sure what Aesop looked like. It was so long ago!',
  'His stories were short, and the animals in them could talk.',
  'A tiny mouse helped a big lion. Little friends can be big helpers!',
  'A fox tricked a crow and got her cheese. “Poor cheese!” says Cheddar.',
  'Aesop told a listener. The listener told a friend. The friend told a sailor!',
  'The sailor told a town. Then someone wrote the stories in a book.',
  'Today we still tell them. The slow tortoise still wins the race!',
  'Aesop told a friend, who told Cheddar, who told {name}. Now it’s {name}’s turn!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Cheddar the mouse scampers up to {name}. “I know a story with a mouse hero,” he squeaks. “And it is VERY old.”',
  'About 2,600 years ago, in sunny Greece, people say there lived a storyteller named Aesop. Crowds loved to listen to him.',
  'Nobody knows for sure what Aesop looked like or where he was born. People say his life was not easy. But oh, could he tell a story!',
  'His stories are called fables. They are short, the animals in them can talk, and each one ends with a little lesson.',
  'In one fable, a tiny mouse nibbles a net and sets a big lion free. The lesson? Even little friends can be big helpers.',
  'In another, a fox tells a crow, “Please sing!” She opens her beak, and down falls her cheese. “Poor cheese!” sighs Cheddar.',
  'Aesop did not put his fables in a book. He told them out loud. Then a listener told a friend, and the friend told a sailor.',
  'Aesop told a listener, who told a friend, who told a sailor, who told a town. Much later, someone wrote the fables down in a book.',
  'Aesop told a listener, who told a friend, who told a sailor, who told a town, who made a book. Today the slow tortoise still wins the race, all over the world!',
  'Aesop told a listener, who told a friend, who told a sailor, who told a town, who made a book, who told Cheddar, who told {name}. Now it is {name}’s turn to tell!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Cheddar the mouse scampers up to {name} with his whiskers twitching. “I know a story with a mouse hero,” he squeaks. “It is very, VERY old. Older than the oldest cheese!”',
  'About 2,600 years ago, in sunny Greece, people say there lived a storyteller named Aesop. When he started a story, everybody stopped what they were doing to listen.',
  'Nobody knows for sure what Aesop looked like or where he was born. There were no photos then! People say his life was not easy. But everyone agrees on one thing: oh, could he tell a story.',
  'His stories are called fables. A fable is short. The animals in it talk and act just like people. And at the end comes a little lesson, called a moral.',
  'In one fable, a lion lets a tiny mouse go free. Later the lion gets stuck in a net, and the mouse nibbles the ropes until he is free. The moral? Even little friends can be big helpers.',
  'In another, a crow holds some cheese in her beak. A sly fox says, “What a lovely voice you must have. Please sing!” She opens her beak, and down falls the cheese. “Poor cheese!” sighs Cheddar.',
  'Aesop did not put his fables in a book. He told them out loud. A listener liked one so much that he told a friend. The friend told a sailor, and the sailor carried it across the sea.',
  'So: Aesop told a listener, who told a friend, who told a sailor, who told a whole new town. A few hundred years later, people wrote the fables down so that nobody would forget them.',
  'Aesop told a listener, who told a friend, who told a sailor, who told a town, who made a book. Today we still say “slow and steady wins the race,” just like the tortoise who beat the speedy hare.',
  'Aesop told a listener, who told a friend, who told a sailor, who told a town, who made a book, who told Cheddar, who told {name}. And now it is {name}’s turn to pass it on!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Cheddar the mouse scampers up to {name} with his whiskers twitching. “I know a story with a mouse hero,” he squeaks. “It is very, VERY old. Older than the oldest, smelliest cheese! And the best part is how it got all the way to me.”',
  'About 2,600 years ago, in sunny Greece, people say there lived a storyteller named Aesop. Some say he lived on an island called Samos. When he began a story, everybody stopped what they were doing and leaned in to listen.',
  'Here is the tricky part: nobody knows for sure what Aesop looked like or where he was born. There were no photos, and he left no diary. People say his life was not easy. But everyone agrees on one thing: oh, could he tell a story.',
  'His stories are called fables. A fable is short, sometimes only a few sentences. The animals in it talk, argue and show off just like people. And at the end comes a little lesson to remember, called a moral.',
  'In one fable, a lion catches a tiny mouse and kindly lets him go. Later the lion gets tangled in a net. He roars and pulls, but he cannot get out. Along comes the mouse and nibbles the ropes, one by one. The moral? Even little friends can be big helpers.',
  'In another, a crow sits in a tree with some cheese in her beak. A sly fox calls up, “What a lovely voice you must have. Please sing!” The proud crow opens her beak to caw, and down falls the cheese. Gulp! “Poor cheese,” sighs Cheddar. “Don’t believe every nice word!”',
  'As far as anyone knows, Aesop never put his fables in a book. He told them out loud. A listener liked one so much that he told a friend at supper. The friend told a sailor, and the sailor carried the story across the sea in his head.',
  'So: Aesop told a listener, who told a friend, who told a sailor, who told a whole new town. A few hundred years later, people gathered the fables and wrote them down. Poets even turned them into rhymes, in Greek and in Latin.',
  'Aesop told a listener, who told a friend, who told a sailor, who told a town, who made a book. Today we still say “slow and steady wins the race,” like the tortoise who beat the hare. And when someone pretends not to want a thing they cannot get, we say “sour grapes.” That is Aesop’s fox!',
  'Aesop told a listener, who told a friend, who told a sailor, who told a town, who made a book, who told Cheddar, who told {name}. That is how a story lives for 2,600 years: somebody always passes it on. Now it is {name}’s turn!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Cheddar the mouse scampers up to {name} with his whiskers twitching. “I know a story with a mouse hero,” he squeaks. “It is very, VERY old. Older than the oldest, smelliest cheese on the moon! And the best part is not even the story. The best part is how it traveled all the way from long-ago Greece to one small mouse like me.”',
  'About 2,600 years ago, in sunny Greece, people say there lived a storyteller named Aesop. Some say he lived on an island called Samos, where fishing boats bobbed in the harbour. When he began a story, people put down their baskets, stopped what they were doing and leaned in to listen. He did not need a stage. A shady spot would do.',
  'Here is the tricky part: nobody knows for sure what Aesop looked like, where he was born, or even exactly when he lived. There were no photos, and he left no diary. People say his life was not easy. Some people even wonder whether all the fables came from one person. But everyone agrees on one thing: these are wonderful stories.',
  'His stories are called fables. A fable is short, sometimes only a few sentences long. The animals in it talk, argue, boast and make silly mistakes, just like people do. That makes it easy to laugh at them, and then to notice, “Oh! I do that too.” At the very end comes a little lesson to remember, called a moral.',
  'In one fable, a lion catches a tiny mouse. “Let me go, and one day I will help you,” says the mouse. The lion laughs, but kindly lets him go. Later the lion gets tangled in a net. He roars and pulls, but he cannot get out. Along comes the mouse and nibbles the ropes, one by one. The moral? Even little friends can be big helpers.',
  'In another, a crow sits in a tree with a piece of cheese in her beak. A sly fox calls up, “What shiny feathers! What a lovely voice you must have. Please sing for me!” The proud crow opens her beak to caw, and down falls the cheese. Gulp! “Poor cheese,” sighs Cheddar. “The moral is: don’t believe every nice word, and never sing with your mouth full.”',
  'As far as anyone knows, Aesop never put his fables in a book. He told them out loud. A listener liked one so much that he told a friend at supper. The friend told a sailor, and the sailor carried the story across the sea in his head. No backpack needed! Each teller changed a word here and there, but the lesson stayed the same.',
  'So: Aesop told a listener, who told a friend, who told a sailor, who told a whole new town. A few hundred years later, people gathered the fables and wrote them down. Poets turned them into rhymes, in Greek and in Latin. And when printing was invented, Aesop’s fables were among the early books printed in English, in the year 1484.',
  'Aesop told a listener, who told a friend, who told a sailor, who told a town, who made a book. Today hundreds of fables carry his name. We still say “slow and steady wins the race,” like the tortoise who beat the hare. And when someone pretends not to want a thing they cannot get, we say “sour grapes.” That is Aesop’s fox, who could not reach the grapes!',
  'Aesop told a listener, who told a friend, who told a sailor, who told a town, who made a book, who told Cheddar, who told {name}. That is how a story stays alive for 2,600 years: it is short enough to remember, and somebody always passes it on. Now {name} is part of the chain too. Whose turn will it be next?',
];

export default {
  id: 'pass-it-on',
  title: 'Pass It On: The True Story of Aesop’s Fables',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Cheddar the mouse tells {name} about Aesop, the storyteller of ancient Greece, and how his short animal fables were passed from teller to teller for 2,600 years, all the way to {name}.',
  lesson:
    'True facts: Aesop is said to have lived in Greece about 2,600 years ago, though little about him is known for sure; his fables were told aloud, written down later, and gave us sayings like “slow and steady wins the race” and “sour grapes.”',
  artStyle:
    'Warm, playful history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Cheddar is a small golden-brown mouse with big round ears and a tiny crescent-moon charm, always close to the child. The history pages show ancient Greece about 2,600 years ago in sun-washed blues, whites and olive greens: a harbour, olive trees, clay pots, simple tunics. Aesop is shown only from behind or in soft silhouette, because nobody knows what he looked like. Fable animals are drawn a little rounder and brighter, like stories inside a story. A dotted golden “story trail” runs through the later pages, linking each new teller to the one before.',
  scenes: [
    'Cheddar the mouse scampering up to the child on a sunny hill, whiskers twitching, a tiny scroll under his arm.',
    'A sunny Greek harbour long ago; a storyteller seen from behind under an olive tree, a small crowd leaning in to listen.',
    'A soft, misty silhouette of the storyteller with a big friendly question mark of stars above; Cheddar scratching his head.',
    'A fox, a crow, a tortoise and a hare chatting in a ring like people, speech bubbles full of little pictures.',
    'A big lion tangled in a rope net, and a tiny brave mouse nibbling the ropes; Cheddar cheering in the corner.',
    'A crow on a branch dropping a wedge of cheese from her open beak, a sly fox below; Cheddar reaching sadly toward the cheese.',
    'The golden story trail begins: the storyteller, a listener, a friend at supper and a sailor on a little boat with a striped sail.',
    'The trail grows: the sailor telling a whole town in a square, then a scribe writing on a scroll with a reed pen.',
    'The trail grows again past a scroll and an old printed book to a tortoise crossing a finish line while a hare naps under a tree.',
    'The whole golden trail curling across the page from the storyteller to Cheddar to the child, who is telling the story to a cuddly toy.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'Which talking animal should be in the next story, {name}: a lion or a mouse?',
      options: [
        {
          icon: '🦁',
          label: 'A lion',
          line: '“A lion!” says {name}. Good pick. Here comes one now!',
        },
        {
          icon: '🐭',
          label: 'A mouse',
          line: '“A mouse!” says {name}. “Best pick ever,” squeaks Cheddar. Here comes one now!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Who will {name} tell a fable to first: someone in the family, or a cuddly toy?',
      options: [
        {
          icon: '🏠',
          label: 'My family',
          line: '“My family!” says {name}. Then the story keeps on travelling. Listen:',
        },
        {
          icon: '🧸',
          label: 'A cuddly toy',
          line: '“My cuddly toy!” says {name}. Then the story keeps on travelling. Listen:',
        },
      ],
    },
  ],
  voice: 'cumulative',
  touches: ['small-outsmarts-big', 'silly-food', 'ask-why'],
} satisfies StarterStory;
