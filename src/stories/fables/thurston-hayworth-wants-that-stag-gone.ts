import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, clovers! Hi, {name}!',
  'Plinkety-plonk! Squish, squish!',
  'Go AWAY, stag!',
  'A Grabbler! Saddle?',
  'Hmm, {name}? YES!',
  'Gallop! Gone! Hooray!',
  'Giddy-up-a-diddle! Oh no.',
  'Errands, errands, errands.',
  'Sad stag. Plink.',
  'Off, please, Wickers!',
  'A stage! Plinkety-plonk!',
  'Free! Hello, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Thurston’s a horse, and he loves clovers so! He says hi to each one, and to {name}: “Hello!”',
  'Plinkety-plonk! Here’s Prancelot now. He’s a stag who tap-dances. Look at him! Wow! He squishes the clovers! Oh, ow!',
  '“Go away!” yells Thurston. “Go! Shoo! Go away!” The stag keeps on dancing all day.',
  'A small, fluffy Grabbler says, “I’ll make him go! But first, let me ride on you. Yes, or no?”',
  '“Are you sure?” asks {name}. The Grabbler looks sly. “YES!” Thurston yells. “Make that stag say bye!”',
  'So the Grabbler gets on. Now they run, run, run! The stag runs far off. They won!',
  'But the Grabbler won’t get off! She sits there up high. “Now go get my kite! And go get me some pie!”',
  'Thurston works for her all day, till late in the night. No time for his clovers! This just isn’t right.',
  '{name} finds the stag. The poor stag’s sad today. “I need somewhere flat for my dancing,” he’ll say.',
  '“Get off me now!” says Thurston. He’s so mad. The Grabbler stomps off at last. Thurston’s so glad!',
  '{name} finds a big rock. Plinkety-plonk! The stag can dance here! Clinkety-clonk!',
  'Now Thurston is free, and the clovers all grow. One clover’s named {name}! He says, “Hello!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Flumbleberry Meadow, where the snickerclovers grow, lives Thurston the horse, who says hello to every row. Hi, {name}!',
  'Then plinkety-plonk! Plinkety-plee! A stag comes tap-dancing, as twirly as can be. Squish go the clovers, one, two, three!',
  '“Go AWAY!” shouts Thurston. “Shoo! Scram! Skedaddle!” But the stag taps on in a big fiddle-faddle.',
  'Then up pops a Grabbler, all fluffy and small. “I’ll chase him for you, if you let me ride. That’s all!”',
  '“Are you sure?” asks {name}. “A saddle? A bit?” But Thurston shouts, “YES! I want him to quit!”',
  'Buckle and clip! Gallop and go! They chase the stag right out of the meadow. Hooray… oh no.',
  '“Giddy-up-a-diddle!” says the Grabbler. “Now fetch me some flapjacks, a kite and a zumbleberry pie!”',
  'Up hill and down hill, from morning to night. No time for clovers. This doesn’t feel right!',
  '{name} finds Prancelot, the stag, on a puddle so small. “The meadow’s the only flat floor here at all.”',
  '“Off, please!” says Thurston. {name} undoes every strap. The Grabbler stomps off, grumbling, “Well, flibbity-flap!”',
  '{name} finds a flat rock. A stage! Plinkety-plonk! Thurston sighs, “I gave away my meadow to get even. Silly me.”',
  'Now Thurston munches and names every clover, and one is called {name}. Free in his meadow, forever and over!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Flumbleberry Meadow, where the snickerclovers grow, lives Thurston Hayworth, who says hello to every row. “Hello, Crinkletta! Hello, Doug!” He has named them all. Hi, {name}!',
  'Then plinkety-plonk! Plinkety-plee! A stag comes tap-dancing, as twirly as can be. It’s Prancelot Tippitoe, in shiny tap shoes. Squish go the clovers, one, two, three!',
  '“Go AWAY!” shouts Thurston. “Shoo! Scram! Skedaddle! You’ve squished poor Crinkletta!” But Prancelot taps on in a big fiddle-faddle. He can’t hear a thing over his shoes.',
  'Then up pops a Grabbler, all fluffy and small, called Wickers Grabbington. “I’ll chase that stag for you,” he says, “if you let me ride on your back. That’s all!”',
  '“Are you sure?” asks {name}. “A saddle? A bit? Reins to pull you this way and that?” But Thurston shouts, “YES! I want that stag gone!”',
  'Buckle and clip! Gallop and go! Wickers bounces and hollers, and they chase Prancelot right out of the meadow and over the hill. Hooray… oh no.',
  'Wickers doesn’t get off. “Giddy-up-a-diddle!” he says. “Now fetch me some flapjacks, a kite, three wobbly jellies and a zumbleberry pie! Quick, quick!” Thurston blinks.',
  'Up hill and down hill, from morning to night, Thurston trots on errands. No time for his clovers. No time for a nap. This doesn’t feel right!',
  '{name} finds Prancelot, tapping on a puddle so small. “I only danced in the meadow,” he sniffs, “because it’s the only flat floor in the valley at all.”',
  'Thurston trots by with a tuba. “I’m done,” he says. “Off, please, Wickers.” {name} undoes every strap. Wickers stomps off, grumbling, “Well, flibbity-flap!”',
  '{name} spots a big flat rock by the meadow. A stage! Plinkety-plonk! Prancelot dances. Thurston sighs, “I gave away my whole meadow just to get even. Silly me.”',
  'Now Thurston munches and names every clover, and the newest one is called {name}. He tosses his mane and nods to the tapping. Free in his meadow, forever and over!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Flumbleberry Meadow, where the snickerclovers grow, lives Thurston Hayworth, who says hello to every row. “Hello, Crinkletta! Hello, Doug! Hello, Wobblesprout Number Three!” He has named them all. Hi, {name}!',
  'Then plinkety-plonk! Plinkety-plee! A stag comes tap-dancing, as twirly as can be. It’s Prancelot Tippitoe, in shiny silver tap shoes, with bells on his antlers. Squish go the clovers, one, two, three!',
  '“Go AWAY!” shouts Thurston. “Shoo! Scram! Skedaddle! You’ve squished poor Crinkletta as flat as a paddle!” But Prancelot taps on in a big fiddle-faddle. He can’t hear a thing over his shoes.',
  'Then up pops a Grabbler, all fluffy and small, with a squeaky voice, called Wickers Grabbington. “I’ll chase that stag for you,” he says, “if you let me ride on your back. That’s all!”',
  '“Are you sure?” asks {name}. “A saddle? A bit? Reins to pull you this way and that? It sounds a bit bossy.” But Thurston shouts, “YES! I want that stag gone!”',
  'Buckle and clip! Gallop and go! Wickers bounces and hollers, “Wheeee-diddle!” and they chase Prancelot right out of the meadow, past the windmill and over the hill. Hooray… oh no.',
  'Wickers doesn’t get off. “Giddy-up-a-diddle!” he says. “Now fetch me some flapjacks, a kite, three wobbly jellies, a tuba and a zumbleberry pie! Quick, quick, quickity-quick!” Thurston blinks.',
  'Up hill and down hill, from morning to night, Thurston trots on errands. No time for his clovers. No time for a nap. Crinkletta and Doug wave sadly. This doesn’t feel right!',
  '{name} finds Prancelot, tapping on a puddle so small. “I only danced in the meadow,” he sniffs, “because it’s the only flat floor in the valley at all. I wasn’t trying to squish anyone.”',
  'Thurston trots by with the tuba. “I’m done,” he says. “Off, please, Wickers. I’d rather have my meadow than get even.” {name} undoes every strap. Wickers stomps off, grumbling, “Well, flibbity-flap!”',
  '{name} spots a big flat rock by the meadow. A stage! Plinkety-plonk! Prancelot dances, and not one clover gets squished. Thurston sighs, “I gave away my whole meadow just to get even. Silly, silly me.”',
  'Now Thurston munches and names every clover, and the newest one is called {name}. He tosses his mane and nods to the tapping. No saddle, no Grabbler. Free in his meadow, forever and over!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In Flumbleberry Meadow, where the snickerclovers grow, lives Thurston Hayworth, who says hello to every row. “Hello, Crinkletta! Hello, Doug! Hello, Wobblesprout Number Three!” He has named every single one, all four hundred. Hi, {name}! Welcome!',
  'Then plinkety-plonk! Plinkety-plee! A stag comes tap-dancing, as twirly as can be. It’s Prancelot Tippitoe, in shiny silver tap shoes, with jingly bells on his antlers. Squish go the clovers, one, two, three! Squash goes Crinkletta!',
  '“Go AWAY!” shouts Thurston. “Shoo! Scram! Skedaddle! You’ve squished poor Crinkletta as flat as a paddle!” But Prancelot taps on in a big fiddle-faddle, eyes closed, humming. He can’t hear a thing over his clattery shoes.',
  'Then up pops a Grabbler, all fluffy and small, with a squeaky voice and a very big saddle, called Wickers Grabbington. “I’ll chase that stag for you,” he says, “if you just let me ride on your back. That’s all!”',
  '“Are you sure?” asks {name}. “A saddle? A bit? Reins to pull you this way and that? It sounds a bit bossy to me.” But Thurston is far too cross to listen. “YES!” he shouts. “I want that stag GONE!”',
  'Buckle and clip! Gallop and go! Wickers bounces and hollers, “Wheeee-diddle!” and they chase Prancelot right out of the meadow, past the windmill, over the hill and far away. Hooray! Thurston grins. Then… oh no.',
  'Wickers doesn’t get off. “Giddy-up-a-diddle!” he says. “Now fetch me some flapjacks, a kite, three wobbly jellies, a tuba, a hat for my auntie and a zumbleberry pie! Quick, quick, quickity-quick!” Thurston blinks. Then he blinks again.',
  'Up hill and down hill, from morning to night, Thurston trots on errands, with reins tugging left and right. No time for his clovers. No time for a nap. Crinkletta and Doug wave sadly from the meadow. This doesn’t feel right!',
  '{name} finds Prancelot, tapping on a puddle so small. “I only danced in the meadow,” he sniffs, “because it’s the only flat floor in the whole valley at all. I wasn’t trying to squish anyone. I just love to dance.”',
  'Thurston trots by with the tuba. “I’m done,” he says, standing very still. “Off, please, Wickers. I’d rather have my meadow than get even with anybody.” {name} undoes every strap. Wickers stomps off, grumbling, “Well, flibbity-flap!”',
  '{name} spots a big flat rock at the edge of the meadow. A stage! Plinkety-plonk! Prancelot dances there, and not one clover gets squished. Thurston sighs, “I gave away my whole meadow just to get even with you. Silly, silly me.”',
  'Now Thurston munches and names every clover, and the newest one is called {name}. He tosses his mane and nods along to the tapping. No saddle, no reins, no Grabbler, no pie. Free in his meadow, forever and over!',
];

export default {
  id: 'thurston-hayworth-wants-that-stag-gone',
  title: 'Thurston Hayworth Wants That Stag GONE (Giddy-Up-a-Diddle!)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'nonsense-bounce',
  touches: ['grumpy-heart', 'dance-break'],
  source: { tale: 'The Horse and the Stag', origin: "Aesop's Fables (Townsend no. 200)" },
  blurb:
    'Thurston the horse has named all four hundred of his clovers, so when a tap-dancing stag squishes Crinkletta, he lets a fluffy Grabbler saddle him up to chase the stag away. Giddy-up-a-diddle! Now who’s going to fetch the zumbleberry pie?',
  lesson: 'Don’t give away your freedom just to get back at someone.',
  artStyle:
    'Loose, bouncy ink-and-wash with bright watercolor splashes and lots of curly motion lines, in a rolling green valley with a windmill, puddles and a big flat grey rock at the meadow’s edge. Palette of clover green, buttercup yellow, sky turquoise and berry purple, with a pale daytime moon. Thurston Hayworth is a tall cream horse with a wild, curly ginger mane and a long, worried face; he bends down to talk to his clovers, and a few clovers have tiny dot faces (Crinkletta has a little bow). Prancelot Tippitoe is a slim, springy brown stag in shiny silver tap shoes with little jingle bells hanging from his antlers, always drawn mid-twirl. Wickers Grabbington is a small, round, fluffy lilac Grabbler, like a pom-pom with big feet and a squeaky open mouth, perched on an enormous red saddle with dangling stirrups and holding a long, curling errand list.',
  scenes: [
    'Flumbleberry Meadow: Thurston bending to greet the clovers, some with tiny faces; the child waving.',
    'Prancelot tap-dancing into the meadow in silver shoes, clovers squished flat under his hooves.',
    'Thurston stamping and shouting, Prancelot twirling with his eyes shut, not hearing a thing.',
    'A fluffy lilac Grabbler popping up from the grass, holding out a huge red saddle.',
    'The child looking doubtful at the saddle, bit and reins; Thurston nodding hard.',
    'Thurston galloping with Wickers bouncing on top, chasing Prancelot past the windmill.',
    'Wickers waving a very long errand list; Thurston blinking in dismay.',
    'Thurston trotting uphill loaded with a kite, jellies, a tuba and a pie; clovers waving sadly.',
    'Prancelot alone, tapping sadly on a tiny puddle; the child sitting beside him.',
    'The child unbuckling the saddle; Wickers stomping off in a huff with his list trailing behind.',
    'Prancelot dancing on the big flat rock like a stage; Thurston watching, a little sheepish.',
    'Thurston munching happily in his meadow, nodding to the tapping, a new clover with a name tag.',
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
      ask: 'What should {name} do about the squished clovers: fluff them up, or hold up a STOP sign?',
      options: [
        {
          icon: '🍀',
          label: 'Fluff them up',
          line: '{name} fluffs up the squished clovers, one by one.',
        },
        {
          icon: '🛑',
          label: 'Hold up a STOP sign',
          line: '{name} holds up a big STOP sign. Nobody stops.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} cheer up Prancelot: tap along, or clap the beat?',
      options: [
        {
          icon: '👞',
          label: 'Tap along',
          line: '{name} taps along with Prancelot. Tippity-tap!',
        },
        {
          icon: '👏',
          label: 'Clap the beat',
          line: '{name} claps the beat. Clap, clap, clappity!',
        },
      ],
    },
  ],
} satisfies StarterStory;
