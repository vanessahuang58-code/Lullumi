import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! PRRRR.',
  'Seven sneezes! A-tishoo!',
  'Monday. Doctor? PRRRR!',
  'From in here!',
  'Tuesday. Soup? PRRRR!',
  'Wednesday. Windows? PRRRR!',
  'Thursday. Bird? PRRRR!',
  'Friday. Music? PRRRR!',
  'Saturday. Finch cat!',
  'I see beaks!',
  'Oh. Costumes. Hmm.',
  'Sunday. Just Halloran.',
  'From in here!',
  'Sing, sing! PRRRR!',
  'A-tishoo-MEOW! Soup!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} lives on Lantern Row. Seven little birds live in a birdhouse. Halloran the cat lives down below.',
  'The birds all catch a cold. Halloran wants to get in and pounce on them! He’s so happy that he purrs. PRRRR!',
  'On Monday, there are seven sneezes. Knock, knock! “I’m a doctor. Let me in!” PRRRR.',
  '“That doctor is purring!” says {name}. Doctors don’t purr. Cats do! “We’re fine in here!” say the birds.',
  'On Tuesday, there are six sneezes. Knock, knock! “I’m a nurse. I have hot soup!” PRRRR. “We’re fine in here!”',
  'On Wednesday, there are five sneezes. “I’m here to wash your windows!” PRRRR. It’s that cat again! “We’re fine in here!”',
  'On Thursday, there are four sneezes. Here’s a big bird with lots of feathers. PRRR-hic! “We’re fine in here!”',
  'On Friday, there are three sneezes. A music box plays, so they can’t hear the purr. Then it stops. PRRRR!',
  'On Saturday, there are two sneezes. The birds want to teach Halloran something. {name} helps them make a cat costume!',
  'Knock, knock! The birds go to Halloran’s door. “Hello, I’m a cat.” “No, you’re not,” says Halloran. “I see beaks!”',
  '“That’s right,” say the birds. “We’re still birds inside. And you’re still a cat!” “Oh,” says Halloran. “You always knew it was me.”',
  'On Sunday, there are no sneezes! Halloran comes as just a cat. “I won’t pounce,” he says. “May I hear you sing?”',
  'The birds open their little window. “Yes, we’ll sing for you,” they say. “From in here!”',
  'The birds sing. Halloran purrs and purrs. This time, it’s a nice, happy purr.',
  '“A-tishoo-MEOW!” Now Halloran has a cold! The birds send him down some soup on a string.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} lives on Lantern Row. Seven finches live in a birdhouse on a lamppost. Halloran the cat lives below.',
  'One night the finches catch sniffles. “A-tishoo-tweet!” Halloran’s purr starts rumbling. He longs to pounce. “Poorly birds… I’ll visit.”',
  'On Monday there are seven sneezes. A doctor climbs up and knocks. “Let me in to check your feathers!” PRRRR.',
  '“That doctor is purring,” whispers {name}. The finches peep out. “We’re very well, thank you. From in here.”',
  'On Tuesday there are six sneezes. A nurse with a pot of soup knocks. “Hot soup!” PRRRR. “From in here!”',
  'On Wednesday there are five sneezes. A window cleaner climbs a ladder. His purr rattles every window. “From in here!”',
  'On Thursday there are four sneezes. A big feathery bird holds its breath, puffs its cheeks… “PRRR-hic!” “From in here!”',
  'On Friday there are three sneezes. A music box plays “Get Well Soon” to hide the purr. Then it winds down. PRRRR.',
  'On Saturday there are two sneezes, and the finches have a plan. {name} helps them build a cat costume, with a tail.',
  'Seven finches stacked in a coat knock on Halloran’s door. “Hello, I’m a cat.” “No,” says Halloran. “I can see beaks.”',
  '“Exactly,” say the finches. “A costume doesn’t change who’s inside.” Halloran’s whiskers droop. “Oh. My purr gives me away.”',
  'On Sunday there are no sneezes at all. Halloran comes as just himself. “I won’t pounce. Could I listen to you sing?”',
  'The finches stay inside, but they open their round window. “We’re very well, thank you. And we’ll sing. From in here.”',
  'They sing, and Halloran purrs the loudest, happiest purr on Lantern Row. The whole lamppost hums along like a cello.',
  'Then: “A-tishoo-MEOW!” Now Halloran has the sniffles! The finches lower down his very own soup pot on a string.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} lives on Lantern Row. Seven finches live in a round birdhouse on top of a lamppost. Below lives Halloran Mewsley, a big marmalade cat with a very loud purr.',
  'Halloran purrs whenever he is plotting, and he is always plotting one pounce. So when the finches catch sniffles, “A-tishoo-tweet!”, his purr rumbles. “Poorly birds… I’ll pay a visit.”',
  'On Monday there are seven sneezes. A doctor in a white coat climbs up and knocks. “Let me in to check your feathers!” he says. But the window rattles. PRRRR.',
  '“That doctor is purring,” whispers {name}. The finches peep out of their round window. “We’re very well, thank you,” they say. “From in here.” And they shut it.',
  'On Tuesday there are six sneezes. A nurse with a big pot of soup knocks. “Hot soup for poorly birds!” PRRRR. “From in here!” chirp the finches.',
  'On Wednesday there are five sneezes. A window cleaner climbs a tall ladder with a bucket. “Shiny windows help poorly birds!” But his purr rattles every window. “From in here!”',
  'On Thursday there are four sneezes. A big feathery bird flaps up the lamppost, holding its breath so it won’t purr. Its cheeks puff, and puff… “PRRR-hic!” “From in here!”',
  'On Friday there are three sneezes. Halloran brings a music box to hide his purr. It plays “Get Well Soon,” slower, and slower, and then it stops. PRRRR. “From in here!”',
  'On Saturday there are two sneezes, and the finches have a plan of their own. {name} helps them build a cat costume out of an old ginger coat and some whiskers.',
  'Seven finches inside the coat knock on Halloran’s door. “Hello. I am a cat,” says the coat. “No, you’re not,” says Halloran. “I can see beaks. And you said tweet.”',
  '“Exactly,” say the finches. “A costume doesn’t change who is inside.” Halloran’s whiskers droop. He sits down. “Oh,” he says. “My purr gives me away every time, doesn’t it?”',
  'On Sunday there are no sneezes at all. Halloran comes as just himself. He sits at the bottom of the lamppost. “I won’t pounce. Could I listen to you sing?”',
  'The finches whisper together. They stay right inside, but they open their round window wide. “We’re very well, thank you,” they say. “And we will sing. From in here.”',
  'They sing, and Halloran purrs the loudest, happiest purr Lantern Row has ever heard. The whole lamppost hums along like a big cello. It is a very good song.',
  'Then: “A-tishoo-MEOW!” Now Halloran has the sniffles! So the finches lower his very own soup pot down on a string. {name} laughs. Halloran purrs. Just a soup purr, this time.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} lives on Lantern Row. Seven tiny finches live in a round birdhouse on top of a lamppost. Below lives Halloran Mewsley, a marmalade cat with a wonky white whisker and a very loud purr.',
  'Halloran purrs whenever he is plotting, and he is always plotting one teeny pounce. So when the finches catch sniffles, “A-tishoo-tweet!”, his purr starts rumbling. “Poorly birds… I’ll pay a little visit.”',
  'On Monday there are seven sneezes. A doctor in a white coat climbs up the lamppost and knocks. “Let me in to check your feathers!” he says. But the window starts to rattle. PRRRR.',
  '“That doctor is purring,” whispers {name} from across the street. The finches peep out of their round window. “We’re very well, thank you,” they say. “From in here.” And they shut it.',
  'On Tuesday there are six sneezes. A nurse with a big pot of worm soup knocks on the round door. “Hot soup for poorly birds!” PRRRR. “From in here!” chirp the finches.',
  'On Wednesday there are five sneezes. A window cleaner climbs a tall ladder with a sloshy bucket. “Shiny windows help poorly birds!” But his purr rattles every window on the street. “From in here!”',
  'On Thursday there are four sneezes. A big feathery bird flaps up the lamppost, holding its breath so it won’t purr. Its cheeks puff, and puff, and puff… “PRRR-hic!” “From in here!”',
  'On Friday there are three sneezes. Halloran brings a music box to hide his purr. It plays “Get Well Soon,” slower, and slower, and slower, and then it stops. PRRRR. “From in here!”',
  'On Saturday there are only two sneezes, and the finches have a plan of their own. {name} helps them build a cat costume out of an old ginger coat, two button eyes and some whiskers.',
  'Seven finches stacked inside the coat knock on Halloran’s door. “Hello. I am a cat,” says the coat. “No, you’re not,” says Halloran. “I can see beaks. And cats don’t say tweet.”',
  '“Exactly,” say the finches. “A costume doesn’t change who is inside.” Halloran’s whiskers droop, even the wonky one. He sits down. “Oh,” he says. “My purr gives me away every time, doesn’t it?”',
  'On Sunday there are no sneezes at all. Halloran comes as just himself. He sits at the bottom of the lamppost with his paws together. “I won’t pounce. Could I just listen to you sing?”',
  'The finches whisper together. They stay right inside, but they open their round window wide. “We’re very well, thank you,” they say. “And we will sing for you. From in here.”',
  'They sing, and Halloran purrs the loudest, happiest purr Lantern Row has ever heard. The whole lamppost hums along like a big cello. The finches decide it is a very good song.',
  'Then: “A-tishoo-MEOW!” Now Halloran has caught the sniffles! So the finches lower his very own soup pot down on a string. {name} laughs. Halloran purrs. Just a soup purr, this time. Honestly.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} lives on Lantern Row, where the streetlamps glow like little moons. Seven finches live in a round birdhouse on top of one lamppost. Below lives Halloran Mewsley, a marmalade cat with a wonky white whisker and a very loud purr.',
  'Halloran purrs whenever he is plotting, and he is always plotting one teeny, tiny pounce. So when the finches catch sniffles, “A-tishoo-tweet! A-tishoo-tweet!”, his purr starts rumbling like a little engine. “Poorly birds… I’ll pay a visit.”',
  'On Monday there are seven sneezes. A doctor in a long white coat climbs up the lamppost and knocks politely. “Let me in to check your feathers!” he says. But the little round window starts to rattle. PRRRR.',
  '“That doctor is purring,” whispers {name} from the window across the street. The finches peep out of their round window. “We’re very well, thank you,” they say together. “From in here.” And they shut it with a click.',
  'On Tuesday there are six sneezes. A nurse with a big pot of worm soup knocks on the round door. “Hot soup for poorly birds! Open up!” PRRRR. “From in here!” chirp the finches, without even peeping.',
  'On Wednesday there are five sneezes. A window cleaner climbs a tall ladder with a sloshy bucket and a squeaky sponge. “Shiny windows help poorly birds!” But his purr rattles every window on the street. “From in here!”',
  'On Thursday there are four sneezes. A very big, very feathery bird flaps up the lamppost, holding its breath so it won’t purr. Its cheeks puff, and puff, and puff, until… “PRRR-hic!” “From in here!” sing the finches.',
  'On Friday there are three sneezes. Halloran brings a music box to hide his purr, and winds it up tight. It plays “Get Well Soon,” slower, and slower, and slower, and then it stops. PRRRR. “From in here!”',
  'On Saturday there are only two sneezes, and the finches have a plan of their own. {name} helps them build a cat costume out of an old ginger coat, two button eyes, some broom-bristle whiskers and a lot of string.',
  'Seven finches, stacked one on top of another inside the coat, knock on Halloran’s door. “Hello. I am a cat,” says the coat. “No, you’re not,” says Halloran. “I can see beaks. And cats don’t say tweet.”',
  '“Exactly,” say the finches. “A costume doesn’t change who is inside.” Halloran’s whiskers droop, even the wonky one. He sits down on his doorstep. “Oh,” he says slowly. “My purr gives me away every single time, doesn’t it?”',
  'On Sunday there are no sneezes at all. Halloran comes as just himself: no coat, no ladder, no music box. He sits at the bottom of the lamppost with his paws together. “I won’t pounce. Could I just listen to you sing?”',
  'The finches whisper together for a long time. They stay right inside, because finches are not silly, but they open their round window wide. “We’re very well, thank you,” they say. “And we will sing for you. From in here.”',
  'They sing, and Halloran purrs the loudest, happiest purr Lantern Row has ever heard. The whole lamppost hums along like a big cello. The finches put the purr into the chorus, and they decide it is a very good song.',
  'Then: “A-tishoo-MEOW!” Now Halloran has caught the sniffles! So the finches lower his very own soup pot down to him on a string. {name} laughs. Halloran purrs. Just a soup purr, this time. Honestly. No pouncing at all.',
];

export default {
  id: 'halloran-mewsley-purrs-at-the-wrong-moment',
  title: 'Halloran Mewsley Purrs at the Wrong Moment (PRRRR!)',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'counting-days',
  touches: ['shout-along', 'counting-along', 'oops-to-wow'],
  source: {
    tale: 'The Cat and the Birds',
    origin: "Aesop's Fables (Townsend no. 65)",
  },
  blurb:
    'The finches have the sniffles, and every day a new visitor climbs the lamppost to “help”: a doctor, a soup nurse, a window cleaner… all purring suspiciously. Count the sneezes down with {name} and shout the finches’ answer: “From in here!”',
  lesson: 'A sneak in a costume is still a sneak: trust what someone does, not what they wear.',
  artStyle:
    'Lively ink-and-wash with flat risograph colors, in marmalade orange, lamplight yellow, teal and soft plum, on a cobbled street at golden hour with tall old streetlamps that glow like little moons; a row of seven tiny sneeze-clouds in the top corner counts down by one each day, and wobbly purr-lines always rattle out from wherever Halloran is hiding. The finches’ home is a round, sky-blue birdhouse with a round window and a round door on top of one curly iron lamppost. The seven Chirrupton finches are tiny, round and fluffy, each a different color (rose, lemon, mint, sky, lilac, peach and grey), with red noses and little knitted scarves while they have sniffles. Halloran Mewsley is a large, fluffy marmalade cat with a wonky white whisker that sticks straight up, green eyes and a white chest; in every disguise the wonky whisker pokes out somewhere (under the doctor’s coat collar, through the nurse’s cap, behind the feather costume). The finches’ cat costume is an old ginger coat with two big button eyes, broom-bristle whiskers and a tower of beaks peeking out of the collar. Funny, bright and kind.',
  scenes: [
    'Lantern Row at golden hour: the child at a window, the sky-blue birdhouse on its lamppost with seven finches, and Halloran on the doorstep below, purr-lines rising.',
    'Seven finches in tiny scarves sneezing in a row; Halloran’s ears pricking up and his tail twitching.',
    'Monday: a “doctor” in a long white coat clinging to the lamppost, knocking; the round window rattling; seven sneeze-clouds.',
    'The child pointing and whispering; the finches peeping out, then shutting the round window with a click.',
    'Tuesday: a “nurse” with a steaming pot of worm soup on the round doorstep; six sneeze-clouds.',
    'Wednesday: a “window cleaner” on a wobbly ladder with a sloshy bucket, every window on the street shaking.',
    'Thursday: a huge feather-costume bird with bulging cheeks, a “PRRR-hic!” bursting out.',
    'Friday: Halloran beside a music box winding down, its little dancer stopping mid-twirl; three sneeze-clouds.',
    'Saturday: the child and the finches building a cat costume from a ginger coat, button eyes and broom-bristle whiskers.',
    'The wobbly finch-cat costume at Halloran’s door, beaks poking from the collar; Halloran unimpressed.',
    'Halloran sitting on his doorstep, whiskers drooping, while the finches peek out of the coat sleeves.',
    'Sunday: plain Halloran, no costume, sitting neatly at the foot of the lamppost with paws together; no sneeze-clouds left.',
    'The finches inside their wide-open round window, deciding to sing.',
    'The finches singing and Halloran purring with eyes closed, the whole lamppost humming with music lines; neighbours leaning out to listen.',
    'Halloran sneezing “A-tishoo-MEOW!” as the finches lower his worm-soup pot on a string; the child laughing.',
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
      ask: 'Where should {name} keep watch tomorrow: from the window or from the big tree?',
      options: [
        {
          icon: '🪟',
          label: 'From the window',
          line: '{name} keeps watch from the window.',
        },
        {
          icon: '🌳',
          label: 'From the big tree',
          line: '{name} keeps watch from the big tree.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should be the costume’s tail, {name}: a feather duster or a stripy sock?',
      options: [
        {
          icon: '🪶',
          label: 'A feather duster',
          line: 'For the tail, {name} ties on a feather duster.',
        },
        {
          icon: '🧦',
          label: 'A stripy sock',
          line: 'For the tail, {name} ties on a stripy sock.',
        },
      ],
    },
  ],
} satisfies StarterStory;
