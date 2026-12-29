import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, {name}! Hello, birds!',
  'Knock! “I’m hungry!”',
  '“Help, Partridge?” “Not me!”',
  '“Help, Rooster?” “Not me!”',
  '“Help, Goose?” “HONK! Not me!”',
  'RUMBLE! Pot still empty!',
  '{name}: “Call everyone!”',
  'Bean! Pea! Plop!',
  '“STIR!” HONK! Bubble!',
  'Lists! Oops.',
  'Slurp! Yum!',
  'Pot empty? NO!',
  'COCK-A-SHOPPING!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Mrs Crankshaw has forty birds in her house! It’s a lot of work. {name} is here to help her feed them.',
  'Knock, knock! It’s her friend, Professor Gumbleby. He’s a walrus. “I’m so hungry!” he says. But there’s no soup in the pot.',
  '“Partridge, will you help us make soup?” “Not me!” says the partridge. “I call all the birds. I’m too important to cook!” But the pot is still empty.',
  '“Rooster, will you help?” “Not me!” says the rooster. “I wake everybody up. I’m too important to cook!” But the pot is still empty.',
  '“Goose, will you help?” “HONK! Not me! I guard the gate. I’m too important to cook!” But the pot is still empty.',
  'RUMBLE! That’s the Professor’s tummy. He’s so hungry! Everyone is too important to help. And the pot is STILL empty!',
  '{name} has an idea. “Partridge, you’re good at calling the birds. Can you call them? They can each bring one thing for the soup!”',
  'Here come the birds! One brings a bean. One brings a carrot. One brings a tiny pea. Plop, plop, plop! They go in the pot.',
  '“STIR!” crows the rooster, so they know when to stir it. “HONK!” goes the goose when the Professor tries to sneak a taste. Now they all help!',
  'Mrs Crankshaw opens a book. Forty shopping lists fall out! She put them in there and forgot them. That’s why there was no food!',
  'The soup is ready. Slurp, slurp! The Professor eats three big bowls. Now his tummy is full.',
  '“Is the pot still empty?” asks {name}. “NO!” shout all the birds. “It’s good to be important,” says the partridge. “But it’s better to help!”',
  'Now the rooster has a new job. He crows on shopping day, so Mrs Crankshaw won’t forget. But he does it in the middle of the night!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Grumpy Mrs Crankshaw looks after forty birds in her crooked house on Feather Lane. Today {name} is helping with the birdseed.',
  'Knock, knock! It’s her oldest friend, Professor Gumbleby the walrus. “Crankshaw! I’m starving!” But the soup pot is empty.',
  '“Partridge, partridge, will you help?” “Not me!” says Lady Pipwell. “I’m far too important. I call the birds.” “True, true. But the pot is still empty.”',
  '“Rooster, rooster, will you help?” “Not me!” says Rodrigo. “I’m far too important. I wake the whole lane.” “True, true. But the pot is still empty.”',
  '“Goose, goose, will you help?” “HONK! Not me!” says Duchess. “I’m far too important. I guard the gate.” “True, true. But the pot is still empty.”',
  'RUMBLE! goes the Professor’s tummy, so loud the teacups jump. “Everyone is important,” sighs Mrs Crankshaw. “But the pot is STILL empty.”',
  'Then {name} has an idea. “Lady Pipwell, you’re the best at calling birds. So call them all to bring one thing for the soup!”',
  'Lady Pipwell calls. In fly the birds: a blackbird with a bean, a pigeon with a potato, a wren with one pea. Plop, plop, plop!',
  'Rodrigo crows “STIR!” whenever it needs stirring. Duchess guards the pot and honks whenever the Professor sneaks a sip.',
  'Then Mrs Crankshaw opens her bird book, and out fall forty shopping lists. She uses them as bookmarks, and then forgets to go shopping! No wonder the pot was empty.',
  'The soup bubbles and smells delicious. Slurp! The Professor eats three bowls and says it is the best soup on Feather Lane.',
  '“Pot, pot, are you still empty?” asks {name}. “NO!” shout all the birds. “Being important doesn’t fill a pot,” says Lady Pipwell. “Helping does.”',
  'And now Rodrigo has a new job. Every Monday he crows “COCK-A-SHOPPING!” Sadly, he does it at midnight. “True, true,” sighs Mrs Crankshaw.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Grumpy Mrs Crankshaw looks after forty birds in her crooked house on Feather Lane, under the two moons. She is kind, cranky and very forgetful. Today, {name} is helping with the birdseed.',
  'Knock, knock! At the door is her oldest friend, Professor Gumbleby the walrus, in a bow tie. “Crankshaw! I’ve come all the way by comet-bus, and I’m STARVING!” Mrs Crankshaw lifts the soup pot lid. Empty.',
  '“Partridge, partridge, will you help me make supper?” “Not me!” says Lady Pipwell Speckle, fluffing her seed necklace. “I’m far too important. I call all the birds to the garden.” “True, true. But the pot is still empty.”',
  '“Rooster, rooster, will you help me make supper?” “Not me!” says Rodrigo Dawnbellow, combing his comb. “I’m far too important. I wake up the whole lane.” “True, true. But the pot is still empty.”',
  '“Goose, goose, will you help me make supper?” “HONK! Not me!” says Duchess Honkaby. “I’m far too important. I guard the gate.” “True, true. But the pot is still empty.”',
  'RUMBLE! goes the Professor’s tummy, so loud that the teacups jump on their hooks. “Yes, yes, everyone is very important,” sighs Mrs Crankshaw. “But the pot is STILL EMPTY.”',
  'Then {name} has an idea. “Lady Pipwell, you’re the best in the valley at calling birds. So call them all, and ask each one to bring just one thing for the soup!”',
  'Lady Pipwell calls a loud, clever call. In fly the birds: a blackbird with a bean, a pigeon with a potato, a wren with one single pea, and a heron with a whole leek. Plop, plop, plop, SPLOSH!',
  'Rodrigo crows “STIR!” whenever the soup needs stirring. And Duchess guards the pot and honks whenever the Professor sneaks a sip with his long spoon. HONK!',
  'Then Mrs Crankshaw opens her bird book, and out flutter forty shopping lists. She has been using them all as bookmarks! “Well,” she grumbles. “No wonder the pot was empty.”',
  'The soup bubbles, thick and green and delicious. Slurp! The Professor eats three bowls, mops his whiskers, and says it is the best soup on Feather Lane, or any lane.',
  '“Pot, pot, are you still empty?” asks {name}. “NO!” shout all the birds. Lady Pipwell sniffs. “Being important doesn’t fill a pot,” she admits. “Helping does.”',
  'And now Rodrigo has a new job. Every Monday he crows “COCK-A-SHOPPING!” so Mrs Crankshaw remembers. Sadly, he does it at midnight. “True, true,” she sighs, and pulls the pillow over her ears.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Grumpy Mrs Crankshaw looks after forty birds in her crooked house on Feather Lane, under the two moons. She is kind, cranky and very, very forgetful, with a feather tucked in her plait. Today, {name} is helping with the birdseed.',
  'Knock, knock! At the door is her oldest friend, Professor Gumbleby the walrus, in a bow tie, with a squeaky suitcase. “Crankshaw! I’ve come all the way by comet-bus, and I’m STARVING!” Mrs Crankshaw lifts the soup pot lid. Empty.',
  '“Partridge, partridge, will you help me make supper?” “Not me!” says Lady Pipwell Speckle, fluffing her seed necklace. “I’m far too important. I call all the birds to the garden. Everyone knows me.” “True, true. But the pot is still empty.”',
  '“Rooster, rooster, will you help me make supper?” “Not me!” says Rodrigo Dawnbellow, combing his magnificent comb. “I’m far too important. I wake up the whole lane every morning.” “True, true. But the pot is still empty.”',
  '“Goose, goose, will you help me make supper?” “HONK! Not me!” says Duchess Honkaby, standing very tall. “I’m far too important. I guard the gate from strangers.” “True, true. But the pot is still empty.”',
  'RUMBLE! goes the Professor’s tummy, so loud that the teacups jump on their hooks and the birds all duck. “Yes, yes, everyone is very important,” sighs Mrs Crankshaw. “But the pot is STILL EMPTY.”',
  'Then {name} has an idea. “Lady Pipwell, you’re the best in the whole valley at calling birds. So call them all, and ask each one to bring just one thing for the soup!” Lady Pipwell blinks.',
  'Lady Pipwell calls a loud, clever, trilling call. In fly the birds: a blackbird with a bean, a pigeon with a potato, a wren with one single pea, and a heron with a whole leek. Plop, plop, plop, SPLOSH!',
  'Rodrigo crows “STIR!” whenever the soup needs stirring, which turns out to be a lot. And Duchess guards the pot and honks whenever the Professor sneaks a sip with his long silver spoon. HONK!',
  'Then Mrs Crankshaw opens her favourite bird book, and out flutter forty shopping lists. She has been using every one of them as a bookmark! “Well,” she grumbles, going pink. “No wonder the pot was empty.”',
  'The soup bubbles, thick and green and wonderfully delicious. Slurp! The Professor eats three bowls, mops his whiskers with his bow tie, and says it is the best soup on Feather Lane, or any lane.',
  '“Pot, pot, are you still empty?” asks {name}. “NO!” shout all the birds together. Lady Pipwell sniffs, then smiles. “Being important doesn’t fill a pot,” she admits. “Only helping does.”',
  'And now Rodrigo has a new job. Every Monday he crows “COCK-A-SHOPPING!” so Mrs Crankshaw remembers. Sadly, he does it at midnight. “True, true,” she sighs, and pulls the pillow right over her ears.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Grumpy Mrs Crankshaw looks after forty birds in her crooked house on Feather Lane, under the two moons. She is kind, cranky and very, very forgetful, with flour on her apron and a feather tucked in her long grey plait. Today, {name} is helping with the birdseed.',
  'Knock, knock! At the door is her oldest friend, Professor Gumbleby the walrus, in a tartan bow tie, carrying a squeaky suitcase. “Crankshaw! I’ve come all the way by comet-bus, and I’m STARVING!” Mrs Crankshaw lifts the soup pot lid and peers in. Empty.',
  '“Partridge, partridge, will you help me make supper?” “Not me!” says Lady Pipwell Speckle, fluffing her seed necklace. “I’m far too important. I call all the birds to the garden. Everyone who is anyone knows me.” “True, true. But the pot is still empty.”',
  '“Rooster, rooster, will you help me make supper?” “Not me!” says Rodrigo Dawnbellow, combing his magnificent red comb with a tiny comb. “I’m far too important. I wake up the whole lane every single morning.” “True, true. But the pot is still empty.”',
  '“Goose, goose, will you help me make supper?” “HONK! Not me!” says Duchess Honkaby, standing as tall as a goose can stand. “I’m far too important. I guard the gate from strangers and snails.” “True, true. But the pot is still empty.”',
  'RUMBLE! goes the Professor’s tummy, so loud that the teacups jump on their hooks and all forty birds duck. “Yes, yes, everyone in this house is very important,” sighs Mrs Crankshaw, rubbing her eyes. “But the pot is STILL EMPTY.”',
  'Then {name} has an idea. “Lady Pipwell, you’re the best in the whole valley at calling birds, right? So call them all, and ask each one to bring just one thing for the soup!” Lady Pipwell blinks. Nobody has ever asked her that before.',
  'Lady Pipwell calls a loud, clever, trilling call that bounces off both moons. In fly the birds: a blackbird with a bean, a pigeon with a potato, a wren with one single pea, and a heron with a whole leek. Plop, plop, plop, SPLOSH!',
  'Rodrigo crows “STIR!” whenever the soup needs stirring, which turns out to be a lot. And Duchess guards the pot and honks whenever the Professor tries to sneak a sip with his extra-long silver spoon. HONK! The Professor looks innocent.',
  'Then Mrs Crankshaw opens her favourite bird book, and out flutter forty shopping lists, like a flock of paper pigeons. She has been using every one of them as a bookmark! “Well,” she grumbles, going pink. “No wonder the pot was empty.”',
  'The soup bubbles, thick and green and wonderfully delicious. Slurp! The Professor eats three bowls, mops his whiskers with the end of his bow tie, and declares it the finest soup on Feather Lane, or any lane, on any moon.',
  '“Pot, pot, are you still empty?” asks {name}. “NO!” shout all forty birds together. Lady Pipwell sniffs, then smiles a small, speckled smile. “Being important doesn’t fill a pot,” she admits. “Only helping does. Pass the bread.”',
  'And now Rodrigo has a very important new job. Every Monday he crows “COCK-A-SHOPPING!” so Mrs Crankshaw remembers to go. Sadly, he does it at midnight. “True, true,” she sighs, and pulls the pillow right over her ears.',
];

export default {
  id: 'but-the-pot-is-still-empty-said-mrs-crankshaw',
  title: 'But the Pot Is Still Empty, Said Mrs Crankshaw',
  mood: 'daytime',
  genre: 'fablesEffort',
  voice: 'repeat-predict',
  touches: ['shout-along', 'grumpy-heart'],
  source: {
    tale: 'The Birdcatcher, the Partridge, and the Cock',
    origin: 'Aesop’s Fables (Townsend no. 132)',
  },
  blurb:
    'A hungry walrus arrives for supper, and Mrs Crankshaw’s soup pot is empty. Her partridge, her rooster and her goose are all FAR too important to help. True, true. But the pot is still empty! Until {name} finds a job for every important bird.',
  lesson:
    'Good excuses don’t fill an empty pot: when something really needs doing, even very important folks pitch in and help.',
  artStyle:
    'Chunky cut-paper collage with visible paper textures, torn edges and a few crayon scribbles, in tomato red, mustard, leaf green, egg-yolk yellow and dusky violet, set in a crooked, leaning cottage on Feather Lane under two small moons, full of perches, birdcages with open doors, teacups on hooks and a big black soup pot on the stove. Mrs Crankshaw is a small, sharp-nosed old woman with a long grey plait with a blue feather tucked in it, half-moon frown lines, a flour-dusted striped apron and bird-shaped slippers; books bristle with paper shopping lists poking out as bookmarks in every scene until they flutter out. Professor Gumbleby is a vast, gentle walrus with a tartan bow tie, round tusks and a squeaky battered suitcase, always holding an extra-long silver spoon. Lady Pipwell Speckle is a round, speckled brown partridge wearing a necklace of sunflower seeds, beak in the air. Rodrigo Dawnbellow is a tall rooster with a magnificent floppy red comb he keeps tidying with a tiny comb; a little clock beside him always shows the wrong time. Duchess Honkaby is a tall white goose standing guard like a sentry, chest puffed. Funny, busy and warm.',
  scenes: [
    'Mrs Crankshaw’s crooked cottage on Feather Lane under two moons, full of birds; the child scattering birdseed; books stuffed with paper bookmarks.',
    'Professor Gumbleby the walrus at the door with a squeaky suitcase and a comet-bus zooming away; Mrs Crankshaw peering into an empty soup pot.',
    'Lady Pipwell the partridge, beak in the air, fluffing her seed necklace and saying “Not me!”; the empty pot in the background.',
    'Rodrigo the rooster combing his comb with a tiny comb, saying “Not me!”; his little clock showing the wrong time.',
    'Duchess the goose standing guard at the gate, chest puffed, honking “Not me!”',
    'The Professor’s tummy rumbling so loudly the teacups jump; all the birds ducking; Mrs Crankshaw sighing.',
    'The child explaining an idea to Lady Pipwell, who blinks in surprise.',
    'Birds swooping in through windows and chimney: a blackbird with a bean, a pigeon with a potato, a wren with one pea, a heron with a whole leek splashing into the pot.',
    'Rodrigo crowing “STIR!” at the pot; Duchess honking at the Professor, caught mid-sneak with his long silver spoon.',
    'Forty paper shopping lists fluttering out of Mrs Crankshaw’s bird book like paper pigeons; Mrs Crankshaw going pink.',
    'Everyone at a long wobbly table slurping green soup; the Professor on his third bowl, wiping whiskers with his bow tie.',
    'The child asking the pot; all forty birds shouting “NO!”; Lady Pipwell smiling a small speckled smile, passing the bread.',
    'Midnight under two moons: Rodrigo crowing “COCK-A-SHOPPING!” at the bedroom window; Mrs Crankshaw in bed with a pillow over her ears.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'What should {name} sprinkle for the birds first: sunflower seeds or crumbly oats?',
      options: [
        {
          icon: '🌻',
          label: 'Sunflower seeds',
          line: 'Sunflower seeds scatter everywhere. Peck, peck!',
        },
        { icon: '🌾', label: 'Crumbly oats', line: 'Crumbly oats scatter everywhere. Peck, peck!' },
      ],
    },
    {
      afterPage: 6,
      ask: 'Who will help? Should {name} ask the hungry Professor, or think very hard?',
      options: [
        {
          icon: '🦭',
          label: 'Ask the Professor',
          line: '“Not me!” says the Professor. “I’m the guest!”',
        },
        { icon: '🤔', label: 'Think very hard', line: 'Hmm. Hmmm. Hmmmm…' },
      ],
    },
  ],
} satisfies StarterStory;
