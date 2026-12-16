import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A party!',
  'A tall hat!',
  'Munch! Gulp!',
  'Run, goat, run!',
  'Munch, munch!',
  'Chase!',
  'Not the speech!',
  'Munch! Oh no!',
  'Look! A tag!',
  'Snip! Open!',
  'Clover! Yum!',
  'Look, {name}! Clover hat!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'The town has a big party today.',
  'The mayor wears a tall hat.',
  'Munch! A goat eats the hat!',
  'The goat runs off with the ribbon!',
  'She eats flowers and flags too!',
  'Everyone chases her in a long line.',
  'She jumps on the stage!',
  'Munch! She eats the mayor’s speech!',
  '{name} reads the goat’s name tag.',
  'They open the bridge for her.',
  'She runs to her clover field!',
  'Now the mayor has a clover hat!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Today the town opens its new bridge! {name}, Lumi and Dream come to watch.',
  'The mayor wears his tallest, fanciest hat, with a big shiny feather.',
  'Then a goat trots up. Munch, munch, GULP! The mayor’s hat is gone!',
  'The goat grabs the red ribbon from the bridge and runs off!',
  'She eats the flower baskets, the flags and the band’s music. Munch!',
  'Everyone chases her through the market in a long, wiggly line!',
  'The goat jumps onto the stage. The mayor holds his speech up high.',
  'Munch! She eats it, page by page. “Oh no!” says the mayor.',
  '{name} reads her collar tag: “Gertie, Meadow Farm.” The farm is across the river!',
  '“The bridge was closed! She couldn’t get to her food!” says {name}. Snip! Open!',
  'Gertie is the first one across. She runs into her clover field. Munch, munch!',
  'The mayor laughs. Now he wears a hat made of clover. Gertie keeps looking at it!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s a big day in town. The new bridge over the river is ready, and everyone has come to the opening party. {name}, Lumi the fox and Dream the bunny find a spot at the front.',
  'There’s a brass band, flags and flower baskets. And there’s the mayor, wearing his tallest, fanciest hat, with a shiny purple feather on top.',
  'Then a goat trots up behind him. She sniffs the hat. She nibbles the feather. Munch, munch, GULP! The mayor’s hat is gone! “My hat!” he cries.',
  'Before anyone can stop her, the goat grabs the big red ribbon from across the bridge in her teeth and runs off with it, flapping like a kite.',
  'She munches through everything: the flower baskets, the little flags, a straw sun hat, and the brass band’s sheet music. The trumpets go toot… toot… toot?',
  'Everyone chases her through the market in a long, wiggly line: the mayor, the band, the baker, and {name}, Lumi and Dream. Apples bounce everywhere!',
  'The goat leaps right onto the stage. The mayor rushes up and holds his speech up high. “Not my speech!” he says. “It took me all week!”',
  'Munch. Munch. Munch. She eats it, page by page, very calmly, looking straight at him. The crowd gasps. The mayor sits down on the steps with his head in his hands.',
  'Then {name} notices the little tag on the goat’s collar. It says, “Gertie, Meadow Farm.” And Meadow Farm is on the other side of the river, behind the new bridge’s fence!',
  '“She isn’t naughty,” says {name}. “The bridge has been closed for weeks, and she can’t get to her food. She’s just hungry!” The mayor grabs the scissors. Snip! The bridge is open!',
  'Gertie is the very first one across. She trots over the bridge, into her big green clover field, and starts munching happily. Everyone cheers.',
  'The mayor laughs and names Gertie the Official Bridge Tester. Then everyone crosses for a picnic. The mayor has a new hat now, made of clover. And Gertie keeps looking at it.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s a big day in town. The shiny new bridge over the river is finally ready, and everyone has come to the opening party. {name}, Lumi the fox and Dream the bunny squeeze through to find a spot right at the front.',
  'There’s a brass band, rows of flags and baskets of flowers. And there’s the mayor, wearing his tallest, fanciest top hat, with a shiny purple feather on top that bobs when he talks.',
  'Then a goat trots up quietly behind him. She sniffs the hat. She nibbles the feather. Munch, munch, GULP! The mayor’s hat is completely gone! “My hat!” he cries, patting his bald head.',
  'Before anyone can stop her, the goat grabs the big red ribbon stretched across the bridge in her teeth and runs off with it, flapping behind her like a kite tail.',
  'She munches her way through everything: the flower baskets, the little paper flags, a lady’s straw sun hat, and all the brass band’s sheet music. The trumpets go toot… toot… toot?',
  'Everyone chases her through the market in a long, wiggly line: the mayor, the band, the baker with his rolling pin, and {name}, Lumi and Dream. Apples bounce everywhere like balls.',
  'The goat leaps right up onto the stage. The mayor rushes up after her and holds his speech up high, out of reach. “Not my speech!” he says. “It took me all week to write!”',
  'But goats are very good at jumping. Munch. Munch. Munch. She eats it, page by page, very calmly, looking him straight in the eye. The crowd gasps. The mayor sits down on the steps with his head in his hands.',
  'Then {name} notices the little tag hanging from the goat’s collar. It says, “Gertie, Meadow Farm.” And Meadow Farm is on the other side of the river, right behind the new bridge’s fence!',
  '“She isn’t being naughty,” says {name}. “The bridge has been fenced off for weeks, so she couldn’t get to her field. She’s just really hungry!” The mayor jumps up and grabs the scissors. Snip! The bridge is open!',
  'Gertie is the very first one across. She trots happily over the shiny new bridge, into her big green clover field, and starts munching away with her eyes half closed. Everyone cheers.',
  'The mayor laughs and names Gertie the town’s Official Bridge Tester. Then everyone crosses for a picnic in the meadow. The mayor has a new hat now, woven from clover. And Gertie keeps looking at it.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s a big day in town. The shiny new bridge over the river is finally ready, after months of hammering and drilling, and everyone has come to the opening party. {name}, Lumi the fox and Dream the bunny squeeze through the crowd to find a spot right at the front.',
  'There’s a brass band in red jackets, rows of fluttering flags and baskets of bright flowers. And there’s the mayor, wearing his tallest, fanciest top hat, with a shiny purple feather on top that bobs up and down whenever he talks, which is often.',
  'Then a goat trots up quietly behind him. She sniffs the hat thoughtfully. She nibbles the feather. Munch, munch, GULP! The mayor’s hat is completely gone, feather and all! “My hat!” he cries, patting his shiny bald head in disbelief.',
  'Before anyone can stop her, the goat grabs the big red ribbon stretched across the bridge in her teeth, gives it a tug, and runs off with it, the ribbon flapping behind her like the tail of a kite.',
  'She munches her way through everything in her path: the flower baskets, the little paper flags, a lady’s straw sun hat, and every page of the brass band’s sheet music. The trumpets go toot… toot… toot? The band has no idea what to play next.',
  'Everyone chases her through the market in a long, wiggly line: the mayor, the band, the baker waving his rolling pin, and {name}, Lumi and Dream at the very end. Apples bounce everywhere like balls, and a crate of eggs has a very close call.',
  'The goat leaps right up onto the stage, light as a feather. The mayor rushes up after her and holds his speech up high, out of reach. “Not my speech!” he says. “It took me all week to write, and it has seven jokes in it!”',
  'But goats are very, very good at jumping. Munch. Munch. Munch. She eats it, page by page, very calmly, looking him straight in the eye the whole time. The crowd gasps. The mayor sits down on the steps with his head in his hands.',
  'Then {name} notices something small: the little tag hanging from the goat’s collar. It says, “Gertie, Meadow Farm.” And Meadow Farm is on the other side of the river, right behind the tall fence that has blocked the new bridge for weeks!',
  '“She isn’t being naughty at all,” says {name}. “The bridge has been fenced off for ages, so she couldn’t get to her field. She’s just really, really hungry!” The mayor jumps up and grabs the big golden scissors. Snip! The bridge is open!',
  'Gertie is the very first one across. She trots happily over the shiny new bridge, hooves clip-clopping, into her big green clover field, and starts munching away with her eyes half closed in bliss. Everyone cheers louder than the band.',
  'The mayor laughs until he cries and names Gertie the town’s Official Bridge Tester, with a medal. Then everyone crosses for a picnic in the meadow. The mayor has a new hat now, woven from fresh clover. And Gertie keeps looking at it.',
];

export default {
  id: 'goat-who-ate-the-mayors-hat',
  title: 'The Goat Who Ate the Mayor’s Hat',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'It’s the grand opening of the town’s new bridge, until a goat gobbles up the mayor’s fancy hat, runs off with the ribbon, and starts eating everything in sight, even the mayor’s speech!',
  lesson:
    'When someone seems naughty, they might really need something. A little detective work can make everyone happy.',
  artStyle:
    'Bustling, fever-dream comic picture-book art with exaggerated scale and dramatic chase perspectives: a festive riverside town with a shiny new bridge, bunting, flags and flower baskets, a brass band in red jackets, a pompous mayor in an impossibly tall top hat with a purple feather, a mischievous white goat named Gertie gulping the hat, galloping off with a long red ribbon like a kite tail, munching sheet music and a straw sun hat, a long wiggly chase line through a market with bouncing apples, the goat calmly eating a speech page by page on a stage, a collar tag reading Gertie, Meadow Farm, a lush clover meadow across the river. Bright festival reds, golds and meadow greens. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Lively, funny and clear.',
  scenes: [
    'A festive riverside town and a shiny new bridge; the child, Lumi the orange fox and Dream the white bunny at the front of the crowd.',
    'The brass band, flags and flower baskets; the mayor in a tall top hat with a purple feather.',
    'A white goat gulping the mayor’s hat; the mayor patting his bald head.',
    'The goat running off with the long red bridge ribbon flapping like a kite tail.',
    'The goat munching flower baskets, flags, a straw sun hat and the band’s sheet music.',
    'A long wiggly line chasing the goat through the market; apples bouncing everywhere.',
    'The goat leaping onto the stage; the mayor holding his speech up high.',
    'The goat calmly eating the speech page by page; the mayor with his head in his hands.',
    'The child reading the goat’s collar tag, Meadow Farm visible across the river behind a fence.',
    'The mayor snipping the ribbon with big golden scissors; the bridge opening.',
    'The goat trotting across the bridge into a lush clover meadow; everyone cheering.',
    'A meadow picnic; the mayor in a new clover hat; Gertie eyeing it.',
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
      ask: 'How should {name} try to tempt the goat back: wave a juicy carrot, or call her in a goat voice?',
      options: [
        {
          icon: '🥕',
          label: 'Wave a carrot',
          line: '{name} waves a carrot. The goat stops, thinks about it, then eats a flag instead.',
        },
        {
          icon: '🐐',
          label: 'Use a goat voice',
          line: '“Meh-eh-eh!” calls {name}. The goat looks back, impressed, and then trots off faster.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'What should {name} bring to the meadow picnic: clover sandwiches for Gertie, or a new feather for the mayor?',
      options: [
        {
          icon: '🥪',
          label: 'Clover sandwiches',
          line: '{name} makes clover sandwiches. Gertie eats them all, and the plate too, almost.',
        },
        {
          icon: '🪶',
          label: 'A new feather',
          line: '{name} gives the mayor a new purple feather. He grins and holds the feather up proudly.',
        },
      ],
    },
  ],
} satisfies StarterStory;
