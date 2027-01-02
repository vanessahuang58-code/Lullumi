import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A parade for you!',
  'Grandma is the Queen.',
  'Grandpa is the band. Boom-tish!',
  'Make way! Garden!',
  'Make way! Kitchen!',
  'Make way! Gate!',
  'Oof. Grandpa’s knees.',
  '{name} sees the wagon.',
  'Parade by wagon!',
  'Pull! Boom-tish!',
  'Cake for all!',
  'Shh. The band sleeps.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Today is Grandparents’ Day! It’s a day to be nice to Grandma and Grandpa. “I’m making you a pretend parade!” says {name}.',
  '“Grandma, you can be the Queen!” Grandma sits up very tall. “I always knew I was a queen,” she says.',
  '“Grandpa, you can be the band!” Grandpa hits a pot with a spoon. Boom-tish! Boom-tish!',
  '“Here we come!” says {name}. The parade walks all around the garden.',
  'Then they go in the kitchen. There’s a lemon cake! The Queen has a little taste. “Very good!” she says.',
  'Then they go out to the front gate. Mr. Quill lives next door. He waves at the parade!',
  'But Grandpa has to sit down. “Ooh,” he puffs. “I’m tired. I can’t walk anymore.” Is the parade over?',
  '{name} looks around for something to help. There’s an old red wagon in the shed!',
  '“You can ride in this, Grandpa!” Grandpa gets in the wagon with his pot and his spoon. Now he can rest AND play!',
  '{name} and Grandma pull the wagon down the street. Boom-tish! Boom-tish! All the neighbors come out and clap!',
  'They go back home. “The Queen says it’s time for cake!” says Grandma. “Lemon cake for everyone!”',
  'Look at Grandpa! He fell asleep in the wagon. “Shh,” whispers Grandma. “The band is resting.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Grandparents’ Day, a Sunday in September. “I’m making you a parade,” says {name}. “A pretend one. All for you.”',
  '“Grandma, you’re the Queen.” Grandma sits up very straight. “I always knew it,” she says. “Carry on.”',
  '“Grandpa, you’re the marching band.” Grandpa finds a soup pot and a wooden spoon. Boom-tish! “Fit as a fiddle, Captain!”',
  '“Make way! Make way!” calls {name}. The parade marches round the garden, past the tomatoes and twice round the bird bath.',
  'Then through the kitchen! The Queen stops to inspect the lemon cake. One small taste. “Excellent. Royal approval.”',
  'Out to the front gate, ready for the street! Next door, Mr. Quill stops watering his roses to wave. His dog wants to join.',
  'But at the gate, Grandpa sits down on the garden wall. “Ooh,” he puffs. “Fit as a fiddle. A very tired fiddle.”',
  '{name} looks around. Through the open shed door is the old red wagon Grandpa used to pull {name} in.',
  '“Parade by wagon!” says {name}. Grandpa climbs in with his pot and spoon. “Now THIS is a band seat.”',
  '{name} and Queen Grandma pull it round the block. Boom-tish, boom-tish! Doors open all along the street, and people clap.',
  'Back home, the Queen stands on the step. “By royal order,” she says, “lemon cake for everyone!”',
  'Grandpa falls asleep in the wagon, spoon on his tummy. “The band is resting,” whispers Grandma. “Same time next year?” Grandpa mumbles, “Fit as a fiddle.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Grandparents’ Day, a sunny Sunday in September, and the first leaves are turning gold. “I’m making you a parade,” says {name}. “A pretend one. All for you two.”',
  '“Grandma, you’re the Queen.” Grandma sits up very straight and pats her hair. “I always knew it,” she says grandly. “Do carry on.”',
  '“Grandpa, you’re the marching band.” Grandpa rummages in the cupboard and finds a soup pot and a wooden spoon. Boom-tish! “Fit as a fiddle and ready, Captain!” Grandpa always says that, even when he isn’t.',
  '“Make way! Make way!” calls {name}, waving a broom like a flag. The parade marches round the garden, past the tomatoes and twice round the bird bath.',
  'Then through the kitchen! The Queen stops to inspect the lemon cake cooling on the table. One very small taste. “Excellent. It has royal approval.”',
  'Out to the front gate, ready for the street! Next door, Mr. Quill stops watering his roses to wave his hat. His little dog, who loves a parade, wags at the fence.',
  'But at the gate, Grandpa sits down on the garden wall and rubs his knees. “Ooh,” he puffs. “Sorry, Captain. Fit as a fiddle, but this fiddle’s knees have stopped marching.”',
  '{name} looks around. Through the open door of Grandpa’s shed is the old red wagon, the one Grandpa used to pull {name} in when {name} was tiny.',
  '“Parade by wagon!” says {name}. Grandpa climbs in with his pot and spoon and a happy sigh. “Now THIS,” he says, “is a proper seat for a band.”',
  '{name} and Queen Grandma pull it round the block, and Mr. Quill pushes. Boom-tish, boom-tish! Doors open all along the street, and people come out to clap.',
  'Back home, the Queen stands on the front step and raises her teacup. “By royal order,” she says, “lemon cake for every single person in this parade!”',
  'Grandpa falls asleep in the wagon, wooden spoon on his tummy. “Shh. The band is resting,” whispers Grandma, squeezing {name}’s hand. “Same time next year?” Grandpa mumbles, “Fit as a fiddle.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Grandparents’ Day, a sunny Sunday in September, and the first leaves on the apple tree are turning gold. “I’m making you a parade,” says {name}. “A pretend one. All for you two.”',
  '“Grandma, you’re the Queen.” Grandma sits up very straight in her garden chair and pats her silver hair. “I always knew it,” she says grandly. “Do carry on.”',
  '“Grandpa, you’re the marching band.” Grandpa rummages in the kitchen cupboard and comes out with a soup pot and a wooden spoon. Boom-tish! “Fit as a fiddle and ready, Captain!” Grandpa always says that, even when his knees go creak.',
  '“Make way! Make way!” calls {name}, waving a broom like a flag. The parade marches round the garden, past the fat red tomatoes and twice round the bird bath.',
  'Then through the kitchen! The Queen stops to inspect the lemon cake cooling on the table. She takes one very small, very royal taste. “Excellent. It has my approval.”',
  'Out to the front gate, ready for the street! Next door, Mr. Quill stops watering his roses to wave his hat. His little sausage dog, who has always wanted to be in a parade, wags at the fence.',
  'But at the gate, Grandpa sits down on the garden wall and rubs his knees. “Ooh,” he puffs. “I’m sorry, Captain. This fiddle is fit, but its knees have stopped marching. They’re very old knees.”',
  '{name} looks around for an idea. Through the open door of Grandpa’s shed is the old red wagon, the very one Grandpa used to pull {name} in when {name} was tiny.',
  '“Parade by wagon!” says {name}. Grandpa climbs in with his pot and spoon and lets out a happy sigh. “Now THIS,” he says, “is a proper seat for a band. Forward!”',
  '{name} and Queen Grandma pull it round the block, and Mr. Quill gives a push from behind. Boom-tish, boom-tish! Doors open all along the street, and people come out to clap and cheer.',
  'Back home, the Queen stands on the front step and raises her teacup high. “By royal order,” she says, “there will be lemon cake for every single person in this parade!”',
  'Grandpa falls asleep in the wagon, wooden spoon resting on his tummy. “Shh. The band is resting,” whispers Grandma, squeezing {name}’s hand. “Same time next year, Captain?”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s Grandparents’ Day, a sunny Sunday in September, and the first leaves on the apple tree are turning gold. “I’m making you a parade,” says {name}, with a clipboard and a serious face. “A pretend one. All for you two.”',
  '“Grandma, you’re the Queen.” Grandma sits up very straight in her garden chair and pats her silver hair. “I always suspected it,” she says grandly, holding out one hand to be kissed. “Do carry on.”',
  '“Grandpa, you’re the marching band.” Grandpa rummages noisily in the kitchen cupboard and comes out with a soup pot and a wooden spoon. Boom-tish! Boom-tish! “Fit as a fiddle and reporting for duty, Captain!” Grandpa always says that, even when his knees creak like an old gate.',
  '“Make way! Make way!” calls {name}, waving a broom like a flag. The parade marches round the garden, past the fat red tomatoes, under the washing line and twice round the bird bath, just to be sure.',
  'Then through the kitchen! The Queen stops to inspect the lemon cake cooling on the table. She takes one very small, very royal taste with her little finger. “Excellent. It has my official approval.”',
  'Out to the front gate, ready for the street! Next door, Mr. Quill stops watering his roses to wave his hat. His little sausage dog, who has always secretly wanted to be in a parade, wags his whole body at the fence.',
  'But at the gate, Grandpa sits down on the garden wall and rubs his knees. “Ooh,” he says. “I’m terribly sorry, Captain. The band’s knees have stopped marching. They’re very old knees, you see, and very stubborn.”',
  '{name} looks around for an idea. Through the open door of Grandpa’s shed, behind the lawnmower, is the old red wagon, the very one Grandpa used to pull {name} around in when {name} was tiny.',
  '“Parade by wagon!” says {name}. Grandpa climbs in with his pot and spoon and lets out a long, happy sigh. “Now THIS,” he says, settling in, “is a proper seat for a band. Forward, everyone!”',
  '{name} and Queen Grandma pull it round the block, and Mr. Quill gives a push from behind. Boom-tish, boom-tish! Doors open all along the street, and neighbors come out in slippers and aprons to clap and cheer.',
  'Back home, the Queen stands on the front step and raises her teacup high. “By royal order,” she says, “there will be lemon cake for every single person in this parade, and a sausage for the dog!”',
  'Grandpa falls asleep in the wagon, wooden spoon resting on his tummy, gently snoring. “Shh. The band is resting,” whispers Grandma, squeezing {name}’s hand. “Best parade ever. Same time next year, Captain?”',
];

export default {
  id: 'grandparents-pretend-parade',
  title: 'The Grandparents’ Day Pretend Parade',
  mood: 'daytime',
  genre: 'seasons',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'big-little-moments'],
  blurb:
    'For Grandparents’ Day, {name} plans a pretend parade: Grandma is the Queen, Grandpa is the marching band, and the route goes all the way round the block. But what happens when the band’s knees get tired?',
  lesson: 'The best gifts for the people we love are time, play and a little help.',
  artStyle:
    'Cheerful cut-paper collage with crayon texture on warm cream paper, like a handmade scrapbook: a cozy brick house with a garden of fat red tomatoes, a stone bird bath and an apple tree just turning gold, a sunny suburban street with picket fences and rose bushes. Grandma is small and round with short silver curls, a pearl necklace and a gold paper crown; Grandpa is tall and thin with a white mustache, a cardigan and a soup pot hung round his neck like a drum. A battered red wagon, a broom waved as a flag, a lemon cake with white icing, Mr. Quill in a sun hat with a tiny sausage dog. Palette of tomato red, butter yellow, leaf green and early-autumn orange. Proud, silly and full of love.',
  scenes: [
    'The child with a clipboard announcing the parade to Grandma and Grandpa in the garden.',
    'Grandma sitting very straight in a garden chair, wearing a crown.',
    'Grandpa with a soup pot and wooden spoon, saluting.',
    'The parade marching round the bird bath, the child waving a broom.',
    'The Queen tasting lemon cake in the kitchen.',
    'The parade at the front gate; Mr. Quill waving his hat over the fence; a sausage dog wagging.',
    'Grandpa sitting on the garden wall by the gate, rubbing his knees.',
    'The old red wagon inside an open shed.',
    'Grandpa climbing happily into the wagon with his pot.',
    'The child and Grandma pulling the wagon round the block; Mr. Quill pushing; neighbors clapping.',
    'Grandma raising a teacup on the front step; lemon cake for everyone.',
    'Grandpa asleep in the wagon with a spoon on his tummy; Grandma and the child holding hands.',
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
      ask: 'What should {name} give Queen Grandma for a crown: a gold paper crown, or a knitted tea cozy?',
      options: [
        {
          icon: '👑',
          label: 'Gold paper crown',
          line: '{name} puts a gold paper crown on Grandma’s head. Very grand.',
        },
        {
          icon: '🫖',
          label: 'Knitted tea cozy',
          line: '{name} puts a knitted tea cozy on Grandma’s head. Very grand.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help Grandpa’s tired knees first: a squashy cushion, or a glass of water?',
      options: [
        {
          icon: '🛋️',
          label: 'A squashy cushion',
          line: '{name} brings Grandpa a squashy cushion. It helps a little.',
        },
        {
          icon: '🥤',
          label: 'A glass of water',
          line: '{name} brings Grandpa a cool glass of water. It helps a little.',
        },
      ],
    },
  ],
} satisfies StarterStory;
