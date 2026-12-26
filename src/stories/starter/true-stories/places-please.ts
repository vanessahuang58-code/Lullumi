import type { PageTexts, StarterStory } from '../types';

// A true story in which the book itself talks to the child like a stage
// manager: with Tiny the dinosaur helping (clumsily) backstage, it puts on the
// life of William Shakespeare, his Globe theater and his brand-new words.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shh, {name}! A play! Toot!',
  'A boy named Will.',
  'Actors came to town!',
  'Will goes to London.',
  'Eyeball! Swagger! Bedroom!',
  'A big round theater!',
  'A king! A fairy! Boom!',
  'Clap, clap, clap!',
  'We still say Will’s words.',
  'Take a bow, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Shh, {name}! The play is starting. Blow your trumpet: toot!',
  'Long ago in England, a boy named Will was born.',
  'Actors came to his town and put on plays.',
  'Will grew up, went to London and wrote plays himself.',
  'He used new words. Say them: eyeball, swagger, bedroom!',
  'Will and his friends built a big round theater, the Globe.',
  'On stage came kings and fairies. Tiny made thunder: boom!',
  'The people loved it. Clap your hands, {name}!',
  'Today we still say Will’s words and watch his plays.',
  'The play is over. Tiny bows. Take a bow, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Shh, {name}! The play is about to start. Tiny the dinosaur is helping backstage. Oops, mind the rope, Tiny! Now blow your pretend trumpet: toot-toot!',
  'Our play is about a boy named William Shakespeare. Will was born long ago in a little town in England. His father made gloves.',
  'When Will was a boy, travelling actors came to his town to put on plays. Maybe Will watched them. Nobody knows for sure!',
  'When Will grew up, he went to the big city of London. He became an actor, and he wrote plays with a feather pen.',
  'Will needed lots of exciting words. He was the first person we know of to write down “eyeball,” “swagger” and “bedroom.” Say them out loud!',
  'Will and his actor friends built a theater called the Globe. It was round and made of wood, and it had no roof in the middle.',
  'On the stage came kings, fairies and a man with a donkey’s head! Tiny made the thunder. BOOM! Oops. A bit too much thunder, Tiny.',
  'The people cheered and clapped. Can you clap too, {name}? Will wrote about 37 plays: funny ones, sad ones and magic ones.',
  'We still say Will’s words today. When you say “Knock, knock! Who’s there?” you are saying a line from one of his plays!',
  'The play is over. Tiny bows and bumps the wall. Now it’s your turn. Stand up tall and take a big bow, {name}. Hooray!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Shh, {name}! Don’t turn the page too loudly. The play is about to start. Tiny the dinosaur is helping backstage. Oops, mind the rope, Tiny! Now blow your pretend trumpet to tell everyone: toot-toot!',
  'Our play is about a boy named William Shakespeare. Will was born in 1564 in a little town in England called Stratford. His father made gloves. Will most likely went to the town school and learned lots of Latin.',
  'When Will was a boy, travelling actors came to Stratford to put on plays, with costumes and drums. Maybe Will stood and watched with wide eyes. Nobody knows for sure, but it is nice to imagine.',
  'When Will grew up, he went to the big, noisy city of London. He became an actor, and he wrote plays with a feather pen dipped in ink. People wanted new plays all the time, so Will wrote fast.',
  'Will needed lots of exciting words. When he couldn’t find one, he made one up! He was the first person we know of to write down “eyeball,” “swagger” and “bedroom.” Go on, say them out loud!',
  'In 1599, Will and his actor friends built a theater called the Globe. It was round and made of wood, with no roof in the middle. For one penny, you could stand right by the stage. If it rained, you got wet!',
  'On the stage came kings, fairies, twins and a man with a donkey’s head! There were no lamps and no microphones. Tiny made the thunder on a big drum. BOOM! Oops. A bit too much thunder, Tiny.',
  'The people cheered and stamped and clapped. Can you clap too, {name}? Will wrote about 37 plays: funny ones, sad ones and magic ones. Even the queen watched his plays!',
  'We still say Will’s words today. When you say “Knock, knock! Who’s there?” you are saying a line from one of his plays! His plays are acted all over the world, more than four hundred years later.',
  'The play is over. Tiny takes a bow and bumps the wall with his tail. Sorry, wall! Now it’s your turn. Stand up tall, sweep your arm and take a big bow, {name}. Hooray! Words are for playing with.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Shh, {name}! Don’t turn the page too loudly. The play is about to start, and I am only a book, so I need your help. Tiny the dinosaur is helping backstage. Oops, mind the rope, Tiny! Now blow your pretend trumpet to tell everyone it’s time: toot-toot!',
  'Our play is about a boy named William Shakespeare. Will was born in 1564 in a little market town in England called Stratford-upon-Avon. His father made gloves. Will most likely went to the town school, where the lessons started very early and were nearly all in Latin.',
  'When Will was a boy, travelling actors came to Stratford to put on plays, with costumes and drums. Maybe Will stood and watched with wide eyes. Nobody knows for sure, but it is nice to imagine.',
  'When Will grew up, he went to the big, noisy city of London. Nobody knows exactly when or why. He became an actor, and he wrote plays with a feather pen dipped in ink. People wanted new plays all the time, so Will wrote fast.',
  'Will needed lots of exciting words. When he couldn’t find the right one, he made one up or stuck two together! He was the first person we know of to write down “eyeball,” “swagger” and “bedroom.” Go on, say them out loud. Louder!',
  'In 1599, Will and his actor friends built a theater called the Globe, using the wooden beams of their old one. It was round, with no roof in the middle. A flag flew on top on play days. For one penny, you could stand right by the stage. If it rained, you got wet!',
  'On the stage came kings, fairies, twins and a man with a donkey’s head! Plays happened in the afternoon, because there were no lamps and no microphones. All the parts were played by men and boys. Tiny made the thunder on a big drum. BOOM! Oops. A bit too much thunder, Tiny.',
  'The people cheered and stamped and clapped. Can you clap too, {name}? Will wrote about 37 plays: funny ones, sad ones and magic ones, and lots of poems as well. Even the queen, and later the king, watched his plays!',
  'We still say Will’s words today. If you have a “heart of gold,” or go on a “wild-goose chase,” or say “Knock, knock! Who’s there?” you are saying words from his plays! They are acted all over the world, more than four hundred years later.',
  'The play is over. Tiny takes a bow and bumps the wall with his tail. Sorry, wall! Now it’s your turn. Stand up tall, sweep your arm and take a big bow, {name}. Hooray! Remember what Will knew: words are for playing with.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Shh, {name}! Don’t turn the page too loudly. The play is about to start, and I am only a book, so I can’t do this without you. Tiny the dinosaur is helping backstage. He is very big and a little bit clumsy. Oops, mind the rope, Tiny! Now blow your pretend trumpet to tell everyone it’s time, the way they did long ago: toot-toot!',
  'Our play is about a boy named William Shakespeare. Will was born in 1564 in a little market town in England called Stratford-upon-Avon, with a river and a stone bridge. His father made gloves. Will most likely went to the town school, where the lessons started very early in the morning and were nearly all in Latin. Yawn along with him, please.',
  'When Will was a boy, travelling actors came to Stratford to put on plays, with bright costumes and drums. We know they came, because the town wrote it down. Did Will stand and watch with wide eyes? Nobody knows for sure, but it is nice to imagine that this is where it all began.',
  'When Will grew up, he went to the big, noisy city of London. Nobody knows exactly when or why. He became an actor, and he wrote plays with a feather pen dipped in ink. People wanted new plays all the time, so Will wrote fast. Here is a funny true thing: when he signed his own name, he did not always spell it the same way!',
  'Will needed lots of exciting words. When he couldn’t find the right one, he made one up, or stuck two together, or used an old word in a new way. He was the first person we know of to write down “eyeball,” “swagger” and “bedroom.” Some may have been spoken before, but he put them on paper. Go on, say them out loud. Louder!',
  'In 1599, Will and his actor friends built a theater called the Globe. They took down their old theater, carried the wooden beams across the river and used them again. It was round, with no roof in the middle. A flag flew on top on play days. For one penny, you could stand right by the stage. If it rained, you got wet!',
  'On the stage came kings, fairies, twins and a man with a donkey’s head! Plays happened in the afternoon, because there were no lamps and no microphones. There was hardly any scenery, so the words had to paint the pictures. All the parts were played by men and boys. Tiny made the thunder on a big drum. BOOM! Oops. A bit too much thunder, Tiny.',
  'The people cheered and stamped and clapped. Can you clap too, {name}? Will wrote about 37 plays: funny ones, sad ones and magic ones, and more than 150 poems as well. Rich people and poor people squeezed into the same theater to hear them. Even the queen, and later the king, asked the actors to come and perform his plays!',
  'We still say Will’s words today. If you have a “heart of gold,” or go on a “wild-goose chase,” or say “Knock, knock! Who’s there?” you are saying words from his plays! They are acted all over the world, in many languages, more than four hundred years later. In London, there is even a new Globe theater, built to look like the old one.',
  'The play is over. Tiny takes a bow and bumps the wall with his tail. Sorry, wall! Now it’s your turn. Stand up tall, sweep your arm and take a big bow, {name}. Hooray! Listen to all that clapping. And remember what Will knew: words are for playing with, and if you can’t find the right one, you can always invent it.',
];

export default {
  id: 'places-please',
  title: 'Places, Please! The True Story of William Shakespeare',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'The book itself asks {name} to help put on a play, with Tiny the dinosaur bumping about backstage: the true story of William Shakespeare, the glove maker’s son from Stratford who filled the Globe theater with kings, fairies and brand-new words.',
  lesson:
    'True facts: William Shakespeare was born in Stratford in 1564, wrote about 37 plays performed at the Globe theater in London, and was the first we know of to write down words such as “bedroom,” “eyeball” and “swagger.” Words are fun to play with, and theater is for everyone.',
  artStyle:
    'Cheerful, theatrical history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Each page is framed like a little stage with wooden posts. Tiny is a big, friendly green dinosaur who works backstage in every scene, carrying props, tangling in ropes and beating a thunder drum, with the child beside him as a helper holding a toy trumpet. The history pages show England around 1600: the timbered houses and stone bridge of Stratford, a glove maker’s shop, the crowded streets and river of London, and the round, white-walled, thatched Globe theater open to the sky with a flag on top. Will has a small beard, a white collar and an inky feather pen. Actors wear ruffs, crowns, fairy wings and a donkey’s-head mask. Warm wood browns, reds and golds with a few daytime stars.',
  scenes: [
    'A little wooden stage frame; Tiny the dinosaur backstage with one foot tangled in a rope, and the child lifting a toy trumpet to blow.',
    'The small town of Stratford with a river and a stone bridge; a glove maker’s shop with gloves hanging up, and a boy, Will, carrying a school bag.',
    'Travelling actors in bright costumes performing on a cart in the town square with a drum, a wide-eyed boy watching from the front.',
    'Grown-up Will with a small beard writing fast with a feather pen at a desk in busy London, pages flying, ink on his fingers.',
    'Big, bouncy hand-lettered words floating out of Will’s pen: “eyeball,” “swagger,” “bedroom”; Tiny and the child shouting them.',
    'The round wooden Globe theater, open to the sky, with a flag on top; people paying a penny at the door, a few raindrops falling on the crowd in the yard.',
    'The Globe’s stage in daylight with a king, a fairy, a pair of twins and an actor in a donkey’s-head mask; Tiny behind the stage banging a big drum far too hard.',
    'A packed, happy crowd of rich and poor people cheering and clapping; a queen in a big ruff clapping too in a small picture above.',
    'A world map with tiny stages on it in many countries; speech bubbles reading “Knock, knock!” and “heart of gold”; a small picture of the new Globe in London today.',
    'Tiny taking a huge bow and bumping the wall with his tail, and the child taking a bow at the front of the stage while flowers land at their feet.',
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
      ask: 'Which of Will’s words will {name} shout the loudest: “eyeball” or “swagger”?',
      options: [
        {
          icon: '👁️',
          label: 'Eyeball',
          line: '“EYEBALL!” shouts {name}. Lovely and loud! Now we need a stage.',
        },
        {
          icon: '😎',
          label: 'Swagger',
          line: '“SWAGGER!” shouts {name}. Lovely and loud! Now we need a stage.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'There is one more part in the play! Who will {name} be: a king or a fairy?',
      options: [
        {
          icon: '👑',
          label: 'A king',
          line: '“A king!” says {name}. Walk on, Your Majesty! Listen to the crowd.',
        },
        {
          icon: '🧚',
          label: 'A fairy',
          line: '“A fairy!” says {name}. Flutter on! Listen to the crowd.',
        },
      ],
    },
  ],
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'star-on-stage', 'shout-along'],
} satisfies StarterStory;
