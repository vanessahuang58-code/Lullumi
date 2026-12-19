import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A new bridge, {name}!',
  'A big hat.',
  'Munch. No hat.',
  'The ribbon. Gone.',
  'Munch. Munch.',
  'Run, run, run!',
  'Up on the stage.',
  'Munch. No speech.',
  'A little tag…',
  'She is hungry!',
  'Clip, clop. Yum.',
  'A clover hat. Hmm.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'The new bridge is ready. {name} is here.',
  'The mayor has a very tall hat. He talks a lot.',
  'A goat eats the hat. All of it.',
  'The goat takes the ribbon. She runs.',
  'She eats flags. She eats flowers.',
  'Everyone runs after the goat.',
  'The mayor holds his speech up high.',
  'The goat eats the speech. Oh dear.',
  '{name} reads the goat’s tag: Gertie.',
  '“She is hungry!” says {name}. Snip!',
  'Gertie crosses first. Yum, clover.',
  'The mayor has a clover hat. Hmm.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Today the new bridge opens. {name}, Lumi and Dream stand at the front.',
  'There is a band. There are flags. The mayor wears a very tall hat. He talks a lot.',
  'A goat walks up. She looks at the hat. Munch. There is no hat.',
  'Then the goat takes the big red ribbon. She runs. Nobody says anything.',
  'She eats flowers. She eats flags. She eats the music. The goat keeps chewing.',
  'Everyone chases her. The mayor. The band. The baker. Apples bounce everywhere.',
  'The goat jumps on the stage. “Not my speech!” says the mayor.',
  'Goats are good at jumping. Munch, munch, munch. The speech is gone.',
  '{name} sees a tag on her collar. “Gertie, Meadow Farm.” Hmm.',
  '“Her farm is over the bridge!” says {name}. “She is hungry!” Snip! The mayor does not give a speech.',
  'Gertie crosses first. She eats clover. She looks happy. Everyone cheers.',
  'The mayor has a new hat now. It is made of clover. Gertie keeps looking at it. His new speech is one word: “Clover!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Today is a big day. The new bridge is finally ready, and the whole town has come to the party. {name}, Lumi the fox and Dream the bunny squeeze to the very front. It is a very good spot.',
  'There is a brass band. There are flags. There are flowers. And there is the mayor, in his tallest, fanciest hat. It has a purple feather on top. The feather bobs when he talks. He talks a lot. He was going to open the bridge weeks ago. He was still talking.',
  'A goat walks up behind him. She sniffs the hat. She nibbles the feather. Munch, munch, GULP. There is no hat now. There is no feather either. “My hat!” says the mayor.',
  'Then the goat takes the big red ribbon from the bridge in her teeth. She runs away with it. The ribbon flaps behind her like a kite tail. Nobody says anything for a while.',
  'She eats the flowers. She eats the little flags. She eats a lady’s sun hat. She eats the band’s music, page by page. The trumpets go toot… toot… toot? The goat keeps chewing.',
  'Everyone chases her through the market in one long, wiggly line. The mayor. The band. The baker, with his rolling pin. Then {name}, Lumi and Dream. Apples bounce everywhere. The eggs are almost fine.',
  'The goat jumps up onto the stage. The mayor runs up too. He holds his speech up high. “Not my speech!” he says. “It took all week. It has seven jokes in it.”',
  'Goats are very good at jumping. Munch. Munch. Munch. She eats the speech, page by page, and looks right at him the whole time. The mayor sits down on the steps. The goat keeps chewing.',
  'Then {name} notices something small. A tag hangs from the goat’s collar. It says, “Gertie, Meadow Farm.” Meadow Farm is across the river. Right behind the fence that has blocked the bridge for weeks.',
  '“She is not being naughty,” says {name}. “She can’t get home to her field. She is just very, very hungry.” The mayor stands up. He gets the big golden scissors. Snip! The bridge is open. He does not give a speech first. This is new.',
  'Gertie is the first one across. Clip, clop, clip, clop. She walks into her big green clover field and starts to eat. Her eyes are half closed. Everyone cheers, louder than the band.',
  'The mayor laughs until he cries. He makes Gertie the town’s Official Bridge Tester, with a medal. Then everyone has a picnic in the meadow. The mayor has a new hat. It is made of clover. Gertie keeps looking at it. Later he gives a speech. It is three words long: “Thank you, Gertie.” It is his best speech ever.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Today is a big day in town. The shiny new bridge over the river is finally ready, and everyone has come to the opening party. {name}, Lumi the fox and Dream the bunny squeeze through the crowd to the very front. It is a very good spot. This will matter later.',
  'There is a brass band in red jackets. There are flags. There are baskets of flowers. And there is the mayor, in his tallest, fanciest top hat. It has a shiny purple feather on top. The feather bobs up and down when he talks. He talks a lot. He was going to open the bridge weeks ago. He was still talking.',
  'A goat walks up quietly behind him. She sniffs the hat. She nibbles the feather. Munch, munch, GULP. There is no hat now. There is no feather either. “My hat!” says the mayor, patting his shiny head. The goat says nothing.',
  'Then the goat takes the big red ribbon from across the bridge in her teeth. She gives it a tug. She runs away with it, and the ribbon flaps behind her like the tail of a kite. Nobody says anything for quite a while.',
  'She eats the flower baskets. She eats the little paper flags. She eats a lady’s straw sun hat. She eats the band’s music, one page at a time. The trumpets go toot… toot… toot? Nobody knows what to play. The goat keeps chewing.',
  'Everyone chases her through the market in one long, wiggly line. The mayor. The band. The baker, waving his rolling pin. And {name}, Lumi and Dream at the very end. Apples bounce everywhere like balls. A crate of eggs is almost fine.',
  'The goat leaps up onto the stage, light as a feather. The mayor rushes up after her. He holds his speech up high, out of reach. “Not my speech!” he says. “It took me all week to write. It has seven jokes in it.”',
  'Goats are very, very good at jumping. Munch. Munch. Munch. She eats the speech, page by page, looking right at him the whole time. The crowd gasps. The mayor sits down on the steps and puts his head in his hands. The goat keeps chewing.',
  'Then {name} notices something small. A little tag hangs from the goat’s collar. It says, “Gertie, Meadow Farm.” Meadow Farm is on the other side of the river. Right behind the tall fence that has blocked the new bridge for weeks.',
  '“She isn’t being naughty,” says {name}. “The bridge has been fenced off for ages, so she can’t get to her field. She is just very, very hungry.” The mayor stands up. He picks up the big golden scissors. Snip! The bridge is open. He does not give a speech first. This is new.',
  'Gertie is the very first one across. Clip, clop, clip, clop, over the shiny new bridge. She walks into her big green clover field and starts to eat, with her eyes half closed. Everyone cheers, louder than the band.',
  'The mayor laughs until he cries. He names Gertie the town’s Official Bridge Tester and gives her a medal. Then everyone crosses for a picnic in the meadow. The mayor has a new hat now. It is woven from fresh clover. Gertie keeps looking at it. Later he gives a speech. It is three words long: “Thank you, Gertie.” It is his best speech ever.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Today is a big day in town. The shiny new bridge over the river is finally ready, after months of hammering and drilling, and everyone has come to the opening party. {name}, Lumi the fox and Dream the bunny squeeze through the crowd to a spot right at the very front. It is a very good spot. This will matter later.',
  'There is a brass band in red jackets. There are rows of fluttering flags. There are baskets of bright flowers. And there is the mayor, in his tallest, fanciest top hat. It has a shiny purple feather on top, which bobs up and down whenever he talks. He talks a lot. He is talking now. He was going to open the bridge weeks ago. He was still talking.',
  'A goat trots up quietly behind him. She sniffs the hat, thoughtfully. She nibbles the feather. Munch, munch, GULP. There is no hat now. There is no feather either. “My hat!” cries the mayor, patting his shiny bald head in disbelief. The goat says nothing at all.',
  'Then the goat takes the big red ribbon stretched across the bridge in her teeth. She gives it one tug. She runs off with it, and the ribbon flaps behind her like the tail of a kite. Nobody says anything for quite a while. The band stops playing.',
  'She munches her way through everything in her path. The flower baskets. The little paper flags. A lady’s straw sun hat. Every page of the band’s sheet music. The trumpets go toot… toot… toot? The band has no idea what to play next. The goat keeps chewing.',
  'Everyone chases her through the market in one long, wiggly line. The mayor. The band. The baker, waving his rolling pin. And {name}, Lumi and Dream at the very end. Apples bounce everywhere like balls. A crate of eggs has a very close call. The eggs are mostly fine.',
  'The goat leaps up onto the stage, light as a feather. The mayor rushes up after her and holds his speech up high, out of reach. “Not my speech!” he says. “It took me all week to write. It has seven jokes in it. Seven.”',
  'Goats are very, very good at jumping. Munch. Munch. Munch. She eats the speech, page by page, very calmly, looking the mayor straight in the eye the whole time. The crowd gasps. The mayor sits down on the steps and puts his head in his hands. The goat keeps chewing.',
  'Then {name} notices something small: a little tag hanging from the goat’s collar. It says, “Gertie, Meadow Farm.” Meadow Farm is on the other side of the river. Right behind the tall fence that has blocked the new bridge for weeks. {name} looks at the fence. Then at Gertie.',
  '“She isn’t being naughty at all,” says {name}. “The bridge has been fenced off for ages, so she can’t get to her field. She is just really, really hungry.” The mayor stands up slowly. He picks up the big golden scissors. Snip! The bridge is open. He does not give a speech first. This is new.',
  'Gertie is the very first one across. Clip, clop, clip, clop, over the shiny new bridge. She walks into her big green clover field and starts to munch, with her eyes half closed. It is the happiest anyone has seen a goat. Everyone cheers, louder than the band.',
  'The mayor laughs until he cries. He names Gertie the town’s Official Bridge Tester and gives her a medal, which she does not eat. Then everyone crosses for a picnic in the meadow. The mayor has a new hat now. It is woven from fresh green clover. Gertie keeps looking at it. Later he gives a speech. It is three words long: “Thank you, Gertie.” It is his best speech ever.',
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
