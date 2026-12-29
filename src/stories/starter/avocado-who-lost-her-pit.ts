import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“My pit is gone!”',
  'Ava faints. Plop.',
  'Clue one: a trail.',
  'Clue two: toothpicks.',
  'A squirrel! Hmm…',
  'Just an acorn.',
  'Clue three: a glass.',
  '{name} thinks.',
  'The windowsill!',
  'A seed. A tree!',
  'Case closed!',
  'Look! A sprout!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m Nova. I’m a cat and a detective. This is Ava. She’s an avocado. Her pit is gone! A pit is the big round seed inside. “Help me!” she cries.',
  'Ava is so upset that she falls into the fruit bowl! {name} is my partner, and writes down the clues. Clues help us find the answer.',
  'Here’s clue number one. There’s a line on the counter, all the way to the edge. Something round rolled here!',
  'Here’s clue number two. The box of toothpicks is open. Three toothpicks are gone! Who took them? And why?',
  'Look! There’s a squirrel at the window! Squirrels hide seeds in the ground, and a pit is a seed. “It was you!” I say.',
  'The squirrel opens its mouth. It only has an acorn in there. That’s not a pit. Oh. It wasn’t the squirrel.',
  'Here’s clue number three. A glass is gone too. And there’s a wet ring next to the sink. Somebody put water in it!',
  '{name} thinks hard. Someone took a pit, toothpicks and a glass of water. What can you make with those? “It needs a sunny window!” says {name}.',
  'There it is, on the windowsill! The pit is sitting in a glass of water. The toothpicks hold it up. “I did that,” says Grandpa. “I forgot to tell you!”',
  '“A pit is a seed,” says Grandpa. “It needs water and sun. Then it will grow into a tree!”',
  'Ava isn’t sad now. “My pit will be a TREE?” she says. She’s so proud! We found the answer, so the case is closed!',
  'A few weeks go by. Look at the pit now! It has a little white root and a tiny green leaf. Hello, little tree!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The name’s Nova. I’m a cat, and a kitchen detective. This morning, Ava the avocado wails, “My pit is gone! My Nugget is missing!”',
  'Ava faints dramatically into the fruit bowl and knocks over a banana. My partner, {name}, opens the case notebook. “Let’s look for clues.”',
  'Clue number one: a smudgy little trail across the counter, all the way to the edge. Something round rolled this way.',
  'Clue number two: the toothpick jar is open. {name} counts. Three toothpicks are missing. Who needs three toothpicks?',
  'Then I spot a squirrel at the window, cheeks stuffed full. Squirrels bury seeds and nuts to eat later. “Case closed!” I say. “It was the squirrel!”',
  'The squirrel opens its mouth. Out pops an acorn. Not a pit. “I knew that,” I say, licking my paw. I did not know that.',
  'Clue number three: a glass is missing from the cupboard. By the sink there’s a wet ring, where a glass of water stood.',
  '{name} reads the notebook. A roll trail. Three toothpicks. A glass of water. “Nova,” says {name}, “who has a sunny window?”',
  'On the windowsill sits a glass of water. And in the glass, held up by three toothpicks, is Nugget! Grandpa pokes his head in. “Oh! I forgot to leave a note.”',
  '“An avocado pit is a seed,” says Grandpa. “Give it water, warmth and light, and a root will grow. Then a tree!”',
  'Ava sits up. “My Nugget… is going to be a TREE?” She beams. Case closed! Then Grandpa says, “Has anyone seen my glasses?” They’re on his head.',
  'A few weeks later, a white root pokes down into the water, and a tiny green sprout pokes up. Ava tells everyone, “That’s my Nugget.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'The name’s Nova. I’m a cat, and the best kitchen detective on this street. This morning the case comes to me. Ava the avocado wails, “My pit is gone! My Nugget is missing!”',
  'Ava faints dramatically into the fruit bowl, knocking over a banana and two lemons. Ava faints a lot. My partner, {name}, opens our case notebook. “Okay, Nova. Let’s look for clues.”',
  'Clue number one: a smudgy little trail across the counter, all the way to the edge. A pit is big, round and smooth, so it rolls. Something round rolled this way. I write it down.',
  'Clue number two: the toothpick jar is open. {name} counts them twice. Three toothpicks are missing. Who in this kitchen needs exactly three toothpicks?',
  'Then I spot a squirrel at the window, cheeks stuffed full. Real fact: squirrels bury seeds and nuts to eat later. “Case closed!” I say. “The squirrel did it!” I am very fast at solving cases.',
  'The squirrel opens its mouth. Out pops an acorn. Not a pit. Just an acorn. “I knew that,” I say, licking my paw. I did not know that. {name} kindly says nothing.',
  'Clue number three: a glass is missing from the cupboard. By the sink there’s a wet ring on the counter, where a glass of water stood. Somebody filled a glass. Then they took it somewhere.',
  '{name} reads the notebook out loud. “A roll trail. Three toothpicks. A glass of water. Nova, who has a sunny window and forgets to leave notes?” I know only one person who forgets everything.',
  'On the windowsill sits a glass of water. And in the glass, held up by three toothpicks, wide end down, is Nugget! Grandpa pokes his head in. “Oh! Did I forget to leave a note again?”',
  '“An avocado pit is a seed,” says Grandpa. “Give it water, warmth and light, and in a few weeks a root will grow down. Then a sprout grows up. One day it could be a tree taller than this house!”',
  'Ava sits up. “My Nugget… is going to be a TREE?” She beams. Case closed! Then Grandpa says, “Now, has anyone seen my glasses?” {name} points. They’re on his head. Two cases in one morning.',
  'A few weeks later, a white root pokes down into the water, and a tiny green sprout pokes up from the top. Ava sits beside the glass every day and tells everyone, “That’s my Nugget.” Case file closed.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'The name’s Nova. I’m a cat, and the best kitchen detective on this street. Maybe on any street. This morning the case comes to me. Ava the avocado wails, “My pit is gone! My Nugget is missing!”',
  'Ava faints dramatically into the fruit bowl, knocking over a banana and two lemons. Ava faints a lot, usually on Tuesdays. My partner, {name}, opens our case notebook and clicks the pen. “Okay, Nova. Let’s look for clues.”',
  'Clue number one: a smudgy little trail across the counter, all the way to the edge. A pit is big, round and smooth, so it rolls like a marble. Something round rolled this way. I write it down. Well, {name} writes it down. I have paws.',
  'Clue number two: the toothpick jar is open. {name} counts them twice, to be sure. Three toothpicks are missing. Who in this kitchen needs exactly three toothpicks? Not me. I have whiskers.',
  'Then I spot a squirrel at the window, cheeks stuffed full. Real fact: squirrels bury seeds and nuts to eat later. “Case closed!” I say. “The squirrel did it!” I am very fast at solving cases. Sometimes too fast.',
  'The squirrel opens its mouth. Out pops an acorn. Not a pit. Just an acorn, a little damp. “I knew that,” I say, licking my paw very carefully. I did not know that. {name} kindly says nothing and turns the page.',
  'Clue number three: a glass is missing from the cupboard, the one with the blue stripe. By the sink there’s a wet ring on the counter, where a glass of water stood. Somebody filled a glass. Then they took it somewhere sunny.',
  '{name} reads the notebook out loud. “A roll trail. Three toothpicks. A glass of water. Nova, who has a sunny window and always forgets to leave notes?” I know only one person who forgets everything, including lunch.',
  'On the kitchen windowsill sits the blue-striped glass of water. And in the glass, held up by three toothpicks, wide end down, is Nugget! Grandpa pokes his head round the door. “Oh! Did I forget to leave a note again?”',
  '“An avocado pit is a seed,” says Grandpa. “Give it water, warmth and light, and in a few weeks a root will grow down from the bottom. Then a sprout grows up from the top. One day it could be a tree taller than this house!”',
  'Ava sits up in the fruit bowl. “My Nugget… is going to be a TREE?” She beams so hard she nearly faints again. Case closed! Then Grandpa says, “Now, has anyone seen my glasses?” {name} points. They’re on his head. Two cases in one morning.',
  'A few weeks later, a white root pokes down into the water, and a tiny green sprout pokes up from the top, with two small leaves. Ava sits beside the glass every day and tells everyone who walks by, “That’s my Nugget.” Case file closed.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'The name’s Nova. I’m a cat, and the best kitchen detective on this street. Maybe on any street. This morning the case comes to me, the way cases do, right before breakfast. Ava the avocado wails from the counter, “My pit is gone! My Nugget is missing!”',
  'Ava faints dramatically into the fruit bowl, knocking over a banana and two lemons. Ava faints a lot, usually on Tuesdays, sometimes twice. My partner, {name}, opens our case notebook and clicks the pen. “Okay, Nova. No guessing. Let’s look for clues.”',
  'Clue number one: a smudgy little trail across the counter, all the way to the edge. An avocado pit is big, round and smooth, so it rolls like a marble. Something round rolled this way, or was rolled. I write it down. Well, {name} writes it down. I have paws.',
  'Clue number two: the toothpick jar is open, and the lid is upside down. {name} counts the toothpicks twice, to be sure. Three are missing. Who in this kitchen needs exactly three toothpicks? Not me. I have whiskers, and they work fine.',
  'Then I spot a squirrel at the window, cheeks stuffed full. Real fact: squirrels bury seeds and nuts to eat later, and forget where some of them are. “Case closed!” I say. “The squirrel did it!” I am very fast at solving cases. Sometimes a little too fast.',
  'The squirrel opens its mouth. Out pops an acorn. Not a pit. Just an acorn, a little damp. “I knew that,” I say, licking my paw very carefully, as if it were important. I did not know that. {name} kindly says nothing and turns to a fresh page.',
  'Clue number three: a glass is missing from the cupboard, the one with the blue stripe. By the sink there’s a wet ring on the counter, where a glass of water stood. Somebody filled a glass, then took it somewhere. Somewhere bright, I bet.',
  '{name} reads the notebook out loud, slowly. “A roll trail. Three toothpicks. A glass of water. Nova, who has a sunny window and always forgets to leave notes?” I know only one person in this house who forgets everything, including his lunch.',
  'On the kitchen windowsill, in a stripe of sunshine, sits the blue-striped glass of water. And in the glass, held up by three toothpicks, wide end down, is Nugget! Grandpa pokes his head round the door. “Oh dear. Did I forget to leave a note again?”',
  '“An avocado pit is a seed,” says Grandpa. “Give it water, warmth and light, and in a few weeks a root will grow down from the bottom. Then a sprout grows up from the top. Plant it in a pot, and one day it could be a tree taller than this house!”',
  'Ava sits up in the fruit bowl. “My Nugget… is going to be a TREE?” She beams so hard she nearly faints again. Case closed! Then Grandpa pats his pockets. “Now, has anyone seen my glasses?” {name} points. They’re on his head. Two cases in one morning. Not bad.',
  'A few weeks later, a white root pokes down into the water, and a tiny green sprout pokes up from the top, with two small leaves like hands. Ava sits beside the glass every day and tells everyone who walks by, “That’s my Nugget. I’m very proud.” Case file closed.',
];

export default {
  id: 'avocado-who-lost-her-pit',
  title: 'The Avocado Who Lost Her Pit',
  mood: 'daytime',
  genre: 'mysteries',
  voice: 'case-file',
  touches: ['silly-food', 'animal-detectives'],
  blurb:
    'Ava the very dramatic avocado has lost her pit, Nugget! Kitchen detectives {name} and Nova follow a roll trail, three missing toothpicks and a vanished glass of water (after one very wrong guess about a squirrel) to a surprise on the windowsill.',
  lesson: 'Follow the clues one by one before you decide, and a seed can become something big.',
  artStyle:
    'Crisp, playful retro-detective illustration in flat gouache shapes with fine ink lines and dotted clue trails, in avocado green, warm kitchen yellow, tomato red and soft brown, with sunny window light: a cheerful kitchen counter with a fruit bowl, a toothpick jar, a cupboard of striped glasses, a sink, and a sunny windowsill. Ava is a ripe avocado with a big dramatic face, long eyelashes and a round empty dip in her middle; Nugget is a smooth, round brown pit with a sleepy smile. Nova is a sleek dark-blue cat with a little detective hat and a serious face; the squirrel has stuffed cheeks; Grandpa is tall in a cardigan with his glasses pushed up on his head the whole time. Clever, funny and warm, nothing scary.',
  scenes: [
    'Ava the avocado wailing on the counter; Nova in a detective hat.',
    'Ava fainting into the fruit bowl; {name} opening the case notebook.',
    'A dotted smudge trail across the counter to the edge.',
    'The open toothpick jar; {name} counting.',
    'Nova pointing triumphantly at a squirrel with stuffed cheeks at the window.',
    'The squirrel showing an acorn; Nova licking a paw.',
    'An empty space in the cupboard and a wet ring by the sink.',
    '{name} reading the notebook, thinking hard.',
    'Nugget held by three toothpicks over a glass of water on a sunny windowsill; Grandpa peeking in.',
    'Grandpa explaining, glasses on his head.',
    'Ava beaming; {name} pointing at the glasses on Grandpa’s head.',
    'Weeks later: a white root and a tiny green sprout; Ava proud beside the glass.',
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
      ask: 'How should {name} search for clues?',
      options: [
        {
          icon: '🔍',
          label: 'With a magnifier',
          line: '{name} holds up a magnifying glass and looks closely.',
        },
        {
          icon: '🔦',
          label: 'With a flashlight',
          line: '{name} clicks on a flashlight and looks closely.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Where should {name} look for a sunny window?',
      options: [
        {
          icon: '🪟',
          label: 'The kitchen window',
          line: '{name} hurries to the kitchen window, notebook in hand.',
        },
        {
          icon: '☀️',
          label: 'Follow the sunshine',
          line: '{name} follows the sunshine across the floor.',
        },
      ],
    },
  ],
} satisfies StarterStory;
