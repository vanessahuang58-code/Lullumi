import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Socks are missing!',
  'Big footprints!',
  'Up we go.',
  'Plop! Snow!',
  'Slippy ice.',
  'Brrr! Snowy wind.',
  'A yeti! Hello!',
  '{name} sees cold feet.',
  'Poor yeti.',
  'Knit, knit, knit.',
  'Big cozy socks!',
  'A sock up high! Ha!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Socks keep going missing in the village.',
  'Giant footprints go up the mountain.',
  '{name}, Lumi and Dream climb up to look.',
  'Snow plops off a branch onto Dream!',
  'They cross a slippery ice bridge.',
  'A snowy wind blows. They find a cave.',
  'Inside is a big, shy, friendly yeti!',
  '{name} sees his big, cold, blue feet.',
  'He took the socks because he’s cold!',
  'The whole village knits giant socks.',
  'Bo the yeti gives back every sock.',
  'But one sock is still on the weathervane!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the village under Frosty Peak, socks keep disappearing from the washing lines!',
  'In the snow are giant footprints, leading up the mountain. “The yeti!” everyone whispers.',
  '{name}, Lumi and Dream pack a sled and set off up the mountain to find out.',
  'They climb through snowy pine trees. Plop! A heap of snow falls right onto Dream.',
  'They cross a slippery ice bridge, holding on tight, one careful step at a time.',
  'A snowy wind starts to blow. Brrr! They hurry into a cave to shelter.',
  'Inside is a mountain of socks, and a big, shaggy, white yeti! “Oh! Visitors!” he says shyly.',
  '{name} notices his huge bare feet. They are blue and shivering with cold!',
  '“You’re not a sock thief,” says {name}. “Your feet are just cold!” The yeti, Bo, nods sadly.',
  'They bring Bo down to the village. Everyone knits and knits, making giant socks.',
  'Bo gives back every sock, and wears his new striped socks. His toes are toasty!',
  'But one little sock is still stuck on top of the weathervane, flapping in the wind.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In the little village at the bottom of Frosty Peak, something strange is happening. Every morning, socks are disappearing from the washing lines!',
  'And in the fresh snow are giant footprints, as big as sledges, leading all the way up the mountain. “It must be the yeti!” the villagers whisper.',
  '{name}, Lumi the fox and Dream the bunny decide to find out the truth. They pack a sled with rope, a flask of cocoa and a blanket, and set off up the mountain.',
  'They climb up through the snowy pine trees. Everything is white and quiet. Then, PLOP! A big heap of snow slides off a branch, right onto Dream’s head.',
  'Next they cross a narrow ice bridge over a deep valley. It’s very slippery, so they hold on to each other and take one careful step at a time.',
  'Then a snowy wind starts to howl, whirling snowflakes everywhere. Brrr! They hurry into a big cave in the side of the mountain to shelter.',
  'Inside the cave is a great big mountain of socks. And sitting next to it is a big, shaggy, white yeti! “Oh!” he says shyly. “Visitors! Hello!”',
  'The yeti seems very friendly. But {name} notices his huge bare feet. They are bright blue and shivering with cold, and he’s trying to sew the socks together.',
  '“You’re not a sock thief at all,” says {name} kindly. “Your feet are just cold, and no socks are big enough!” The yeti, whose name is Bo, nods sadly.',
  'So they bring Bo down the mountain to the village. When everyone hears the story, they all start knitting. Click, clack, click! They knit two giant socks.',
  'Bo gives back every single sock and pulls on his giant striped socks. His toes are toasty at last! He’s so happy that he clears the snow from every path.',
  'Everything is back to normal, except for one little sock, still stuck right on top of the weathervane, flapping in the wind like a tiny flag.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In the little village at the bottom of Frosty Peak, something very strange is happening. Every single morning, socks are disappearing from the washing lines: stripy socks, spotty socks and woolly socks!',
  'And in the fresh snow are giant footprints, each one as big as a sledge, leading all the way up the mountain. “It must be the yeti!” the villagers whisper to each other, wide-eyed.',
  '{name}, Lumi the fox and Dream the bunny decide to find out the truth. They pack a sled with rope, a flask of hot cocoa and a warm blanket, and set off bravely up the mountain.',
  'They climb up through the snowy pine trees. Everything is white and still and quiet. Then, PLOP! A big, soft heap of snow slides off a branch, right onto Dream’s head.',
  'Next they cross a narrow ice bridge over a deep, deep valley. It’s very slippery, so they hold on to each other tightly and take one slow, careful step at a time.',
  'Then a snowy wind starts to howl, whirling snowflakes all around them. Brrr! They can hardly see. They hurry into a big cave in the side of the mountain to shelter.',
  'Inside the cave is a great big mountain of socks. And sitting next to it is a big, shaggy, white yeti, with kind brown eyes! “Oh!” he says shyly. “Visitors! Hello!”',
  'The yeti seems very friendly indeed. But {name} notices his huge bare feet. They are bright blue and shivering with cold, and he’s trying to sew the little socks together.',
  '“You’re not a sock thief at all,” says {name} kindly. “Your feet are just cold, and no socks in the world are big enough!” The yeti, whose name is Bo, nods sadly.',
  'So they bring Bo down the mountain to the village. When everyone hears the story, they all start knitting at once. Click, clack, click! Together, they knit two giant socks.',
  'Bo gives back every single sock and pulls on his giant striped socks. His toes are toasty at last! He’s so happy that he clears the snow from every path in the village.',
  'Everything is back to normal, except for one little sock, which is still stuck right on top of the church weathervane, flapping in the wind like a tiny flag.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In the little village at the bottom of Frosty Peak, something very strange is happening. Every single morning, socks are disappearing from the washing lines: stripy socks, spotty socks, woolly socks and even the mayor’s best Sunday socks!',
  'And in the fresh snow are giant footprints, each one as big as a sledge, leading all the way up the mountain into the clouds. “It must be the yeti!” the villagers whisper to each other, wide-eyed, peeping out from behind their curtains.',
  '{name}, Lumi the fox and Dream the bunny decide to find out the truth for themselves. They pack a sled with rope, a flask of hot cocoa and a warm blanket, wrap up in scarves and set off bravely up the mountain.',
  'They climb up and up through the snowy pine trees. Everything is white and still and very quiet, apart from the crunch of their boots. Then, PLOP! A big, soft heap of snow slides off a branch, right onto Dream’s head.',
  'Next they cross a narrow ice bridge over a deep, deep valley, glittering blue in the sunlight. It’s terribly slippery, so they hold on to each other tightly and take one slow, careful step at a time, not looking down.',
  'Then a snowy wind starts to howl, whirling snowflakes all around them in a white blur. Brrr! They can hardly see their own paws. They hurry into a big, dark cave in the side of the mountain to shelter from the storm.',
  'Inside the cave is a great big mountain of socks, piled right up to the ceiling. And sitting next to it is a big, shaggy, white yeti, with kind brown eyes and a gentle smile! “Oh!” he says shyly. “Visitors! Hello! Nobody ever visits.”',
  'The yeti seems very friendly indeed. But {name} notices his huge bare feet. They are bright blue and shivering with cold, and he’s been trying, very clumsily, to sew all the little socks together with a needle and thread.',
  '“You’re not a sock thief at all,” says {name} kindly. “Your feet are just cold, and no socks in the whole world are big enough for you!” The yeti, whose name is Bo, nods sadly and wiggles his frozen toes.',
  'So they bring Bo down the mountain to the village. At first everyone hides, but when they hear the story, they all start knitting at once. Click, clack, click! All night long, together, they knit two giant, stripy socks.',
  'Bo gives back every single sock, even the mayor’s Sunday ones, and pulls on his giant striped socks. His toes are toasty at last! He’s so happy that he clears the snow from every path and doorstep in the village.',
  'Everything is back to normal in the village under Frosty Peak, except for one little red sock, which is still stuck right on top of the church weathervane, flapping in the wind like a tiny flag. Nobody can reach it, not even Bo.',
];

export default {
  id: 'friendly-yeti-of-frosty-peak',
  title: 'The Friendly Yeti of Frosty Peak',
  mood: 'daytime',
  genre: 'adventure',
  blurb:
    'Socks keep vanishing from the washing lines, and giant footprints lead up Frosty Peak. Everyone whispers about the yeti. So you, Lumi and Dream pack a sled and climb up to find out the truth.',
  lesson:
    'Don’t judge someone by rumors. Find out their story, and you might find a friend who needs help.',
  artStyle:
    'Crisp, cozy snowy adventure picture-book art in watercolor and colored pencil with exaggerated scale: a little alpine village under a towering snowy peak, washing lines missing socks, sledge-sized footprints, snowy pine forests, a glittering blue ice bridge over a deep valley, a whirling snowstorm, a cave with a mountain of mismatched socks, a huge shaggy white yeti with kind brown eyes and bright blue shivering bare feet, villagers knitting giant striped socks, one little red sock on a church weathervane. Snow white, icy blue, pine green and cozy red. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Adventurous, warm and funny.',
  scenes: [
    'An alpine village under Frosty Peak; washing lines with socks missing.',
    'Giant footprints in the snow leading up the mountain; villagers whispering.',
    'The child, Lumi the orange fox and Dream the white bunny setting off with a sled.',
    'Snow plopping off a pine branch onto Dream’s head.',
    'The friends carefully crossing a glittering ice bridge over a deep valley.',
    'A howling snowstorm; the friends hurrying into a mountain cave.',
    'A cave with a mountain of socks and a big, shy, shaggy white yeti saying hello.',
    'Close-up of the yeti’s huge bare blue feet, shivering; clumsy stitched socks.',
    'The child kindly explaining; Bo the yeti nodding sadly.',
    'Villagers knitting two giant striped socks together.',
    'Bo in giant striped socks, clearing snow from village paths, happy.',
    'One little red sock flapping on top of the church weathervane.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'How should {name} climb the mountain: on snowshoes, or pulling the sled up behind?',
      options: [
        {
          icon: '🥾',
          label: 'On snowshoes',
          line: '{name} straps on wide snowshoes. Crunch, crunch, they stay right on top of the snow.',
        },
        {
          icon: '🛷',
          label: 'Pull the sled',
          line: '{name} pulls the sled up behind, with Dream riding on top. Puff, puff!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} give Bo right now: the warm blanket, or a cup of hot cocoa?',
      options: [
        {
          icon: '🧣',
          label: 'The warm blanket',
          line: '{name} wraps the warm blanket around Bo’s big feet. “Ahh,” sighs Bo.',
        },
        {
          icon: '☕',
          label: 'Hot cocoa',
          line: '{name} pours Bo a cup of hot cocoa. Bo sips it, and smiles a warm smile.',
        },
      ],
    },
  ],
} satisfies StarterStory;
