import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'This is Quince.',
  'A train. A lion.',
  'GRRMBL. Barrel.',
  'Lemony fox.',
  'Lion again. Cactus.',
  '“Morning?” says {name}.',
  'Listen closer.',
  'One lemon. Hm.',
  '“Lemonade, please.”',
  'One lemonade.',
  'Not scared.',
  'Talk, talk, talk.',
  'This is fine.',
  'Lion. Barrel.',
  '“Quiet?” asks {name}.',
  'Shh. Sorry.',
  '“Good friend.”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Quince. She’s a fox. She sells lemonade to people who ride the train. She’s very good at hiding.',
  'The train comes in. A lion gets off. He’s new here, and he’s very big.',
  '“GRRMMBL,” says the lion. Quince says she isn’t scared. But she jumps into the lemonade barrel!',
  'The lion goes away. Quince stays in there for a long time. Now she smells like lemons!',
  'The next day, the lion is back. Quince isn’t hiding. Oh no. She’s just dressed up as a cactus!',
  '“Grrr-mmm-morning,” says the lion. {name} listens. “Did he say good morning?” “No,” says the cactus.',
  '{name} walks up to the lion, and listens some more. Quince looks out from her cactus. Just a little bit.',
  'The next day, Quince hides behind a lemon. It’s just one little lemon. Everyone can see her!',
  '“Good morning. Lemonade, please,” says the lion. He says it very quietly. He wasn’t growling at all!',
  'Quince gives him some lemonade. “Thank you,” he says, and he hides his face. He’s not mean. He’s shy!',
  'His name is Hawthorne. He likes trains, and he likes it quiet. Quince isn’t scared of him now.',
  'The next day, Quince talks and talks to him. She talks all morning! She even sits on his tail.',
  '“This is fine,” says Hawthorne. But it’s not fine. It’s too much talking for him!',
  'The next day, Quince can’t find Hawthorne. Where is he? Now HE’S hiding in the lemonade barrel!',
  '{name} knocks very softly. “Quince, I think he needs some quiet time,” says {name}. Quince never thought of that.',
  '“I’m sorry,” says Quince. She sits down next to him, and she doesn’t talk. That’s very hard for her!',
  'The train comes in. Hawthorne says something very quietly. But this time, Quince can hear it. “Good friend.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Quince Quickbrush. She sells lemonade at Dustwhistle Junction, a tiny station in the desert. Quince is very good at hiding.',
  'The three o’clock train puffs in. Someone new steps off. He is a lion. He is very big. He has a suitcase.',
  'The lion looks at Quince. “GRRRMMMBL,” he says. Quince is not scared. Quince is in the lemonade barrel.',
  'The lion walks away. Quince stays in the barrel until teatime. She smells of lemons for a week.',
  'The next day, the lion is back. He is the new ticket lion. Quince is not hiding. Quince is a cactus.',
  '“Grrr-mmm-morning,” says the lion. {name} tilts an ear. “Did the lion just say good morning?” “No,” says the cactus.',
  '{name} takes one step closer and listens hard. Behind the cactus, one fox ear comes out. Then the other one.',
  'The next day, Quince hides behind a lemon. Just one lemon. “Mmm, good morning,” says the lion. “Mmm, lemonade, mmm, please.”',
  'Quince comes out from behind the lemon. “Did you say lemonade please?” The lion nods, and hides his face in his mane.',
  'Quince pours one lemonade with no bits. The lion pays with a shiny button. He says thank you. Very quietly.',
  'His name is Hawthorne Mumblemane. He likes trains, quiet, and lemonade with no bits. Quince is not scared at all now.',
  'The next day, Quince is VERY not scared. She talks all morning. She plaits his mane. She sits on his tail.',
  '“This is fine,” says Hawthorne. Quince tells him her forty-seven favourite trains. Hawthorne’s eye twitches. This is fine.',
  'The next day, Quince cannot find Hawthorne anywhere. Hawthorne is not hiding. Hawthorne is in the lemonade barrel.',
  '{name} knocks very softly on the barrel. “Quince, maybe Hawthorne needs some quiet.” Quince thinks about that. It is new.',
  'Quince says sorry. She lets go of his tail. She sits next to him and says nothing at all. It is very hard.',
  'The three o’clock train puffs in. Hawthorne leans over and mumbles. This time Quince hears it perfectly. “Good friend.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Quince Quickbrush. She is a small sandy fox with a stripy lemon apron. She sells lemonade at Dustwhistle Junction, a tiny station in the desert under two suns. Quince is very good at hiding.',
  'The three o’clock train puffs in. Someone new steps off. He is a lion. He is very big. He has a very big mane and a very small suitcase.',
  'The lion looks at Quince. “GRRRMMMBL,” he says. Quince is not scared. Quince is just inside the lemonade barrel now. Her tail is sticking out. She does not know that.',
  'The lion walks away. Quince stays in the barrel until teatime, to be sure. When she climbs out, she smells of lemons. She smells of lemons for a whole week.',
  'The next day, the lion is back. He has a ticket punch. He is the new ticket lion. Quince is not hiding. Quince is a cactus. A cactus with a lemon apron.',
  '“Grrr-mmm-morning,” says the lion. {name} tilts an ear. That growl sounded a bit like words. “Did the lion just say good morning?” “No,” says the cactus. “He said GRR.”',
  '{name} takes one step closer and listens very hard. The lion mumbles something into his mane. Behind the cactus, one fox ear comes out. Then the other one.',
  'The next day, Quince hides behind a lemon. Just one lemon. It does not cover very much. “Mmm, good morning,” says the lion. “Mmm, lemonade, mmm, please.” Quince is quite close now.',
  'Quince comes out from behind the lemon. “Did you say lemonade, please?” The lion nods slowly, and hides his face in his enormous mane. He is not growling. He is shy.',
  'Quince pours one lemonade with no bits. The lion pays with a shiny button, because that is all he has. He says thank you. Very quietly. Quince hears every word.',
  'His name is Hawthorne Mumblemane. He likes trains, quiet afternoons, and lemonade with no bits. He mumbles because he is shy. Quince is not scared of him at all now.',
  'The next day, Quince is VERY not scared. She talks all morning. She plaits his mane with string. She sits on his tail. She borrows his ticket punch and punches everything.',
  '“This is fine,” says Hawthorne. Quince tells him her forty-seven favourite trains, in order, with the noises. Hawthorne’s left eye twitches. “This is fine,” he says again.',
  'The next day, Quince cannot find Hawthorne anywhere. Not on the platform. Not by the tracks. Hawthorne is not hiding. Hawthorne is in the lemonade barrel. His tail is sticking out.',
  '{name} knocks very softly on the barrel. “Quince,” {name} whispers, “maybe Hawthorne needs some quiet. Even friends do.” Quince thinks about that for a long time. It is a new idea.',
  'Quince says sorry. She unplaits his mane. She gives back the ticket punch. She sits next to him and says nothing at all, for ten whole minutes. It is the hardest thing she has ever done.',
  'The three o’clock train puffs in. Hawthorne leans over and mumbles into his mane. This time Quince hears it perfectly, because she is right beside him. “Good friend.” This is fine.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Quince Quickbrush. She is a small sandy fox with a stripy lemon apron and a very fluffy tail. She sells lemonade at Dustwhistle Junction, a tiny station in the desert under two suns. Quince is very good at hiding.',
  'The three o’clock train puffs in, hissing steam. Someone new steps off. He is a lion. He is very big. He has a very big mane, very big paws and a very small suitcase.',
  'The lion looks at Quince. “GRRRMMMBL,” he says. Quince is not scared. Quince is just inside the lemonade barrel now, for no reason. Her tail is sticking out. She does not know that.',
  'The lion walks away down the platform. Quince stays in the barrel until teatime, to be sure. When she climbs out, she smells of lemons. She smells of lemons for a whole week.',
  'The next day, the lion is back. He has a shiny ticket punch. He is the new ticket lion. Quince is not hiding. Quince is a cactus. A cactus with a lemon apron and a fluffy tail.',
  '“Grrr-mmm-morning,” says the lion. {name} tilts an ear. That growl sounded a little bit like words. “Did the lion just say good morning?” “No,” says the cactus firmly. “He said GRR.”',
  '{name} takes one step closer and listens very hard. The lion mumbles something else into his mane. It is definitely words. Behind the cactus, one fox ear comes out. Then the other one.',
  'The next day, Quince hides behind a lemon. Just one lemon. It does not cover very much of her. “Mmm, good morning,” says the lion. “Mmm, lemonade, mmm, please.” Quince is quite close to him now.',
  'Quince comes out from behind the lemon. “Did you just say lemonade, please?” The lion nods slowly, and hides his face in his enormous mane. He is not growling at all. He is shy.',
  'Quince pours one lemonade with no bits. The lion pays with a shiny button, because that is all he has in his pocket. He says thank you. Very quietly. This time, Quince hears every word.',
  'His name is Hawthorne Mumblemane. He likes trains, quiet afternoons, and lemonade with no bits. He mumbles because he is shy, and it comes out like a growl. Quince is not scared of him now.',
  'The next day, Quince is VERY not scared. She talks all morning without stopping. She plaits his mane with string. She sits on his tail. She borrows his ticket punch and punches everything, including her apron.',
  '“This is fine,” says Hawthorne. Quince tells him her forty-seven favourite trains, in order, with all the noises. Choo. Choo. Choo. Hawthorne’s left eye twitches. “This is fine,” he says again.',
  'The next day, Quince cannot find Hawthorne anywhere. Not on the platform. Not by the tracks. Not behind the water tower. Hawthorne is not hiding. Hawthorne is in the lemonade barrel. His tail is sticking out.',
  '{name} knocks very softly on the barrel. “Quince,” {name} whispers, “maybe Hawthorne needs a bit of quiet. Even good friends do.” Quince thinks about that for a long time. It is a brand-new idea.',
  'Quince says sorry. She unplaits his mane. She gives back the ticket punch. Then she sits next to him and says nothing at all, for ten whole minutes. It is the hardest thing she has ever done.',
  'The three o’clock train puffs in. Hawthorne leans over and mumbles into his mane. This time Quince hears it perfectly, because she is sitting right beside him. “Good friend.” This is fine. This is very fine.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Quince Quickbrush. She is a small sandy fox with a stripy lemon apron and a very fluffy tail. She sells lemonade at Dustwhistle Junction, a tiny railway station in the desert under two hot suns. Quince is very good at hiding. She thinks.',
  'The three o’clock train puffs in, hissing steam and squeaking its brakes. Someone new steps off. He is a lion. He is very big. He has a very big mane, very big paws and a very, very small suitcase.',
  'The lion looks at Quince. “GRRRMMMBL,” he says. Quince is not scared. Quince is just inside the lemonade barrel now, for no particular reason. Her fluffy tail is sticking out of the top. She does not know that.',
  'The lion walks away down the platform. Quince stays in the barrel until teatime, just to be sure. When she finally climbs out, she smells of lemons. She smells of lemons for a whole week. Bees follow her everywhere.',
  'The next day, the lion is back. He has a shiny brass ticket punch. He is the new ticket lion. Quince is not hiding. Quince is a cactus. A cactus with a stripy lemon apron and a very fluffy tail.',
  '“Grrr-mmm-morning,” says the lion. {name} tilts an ear. That growl sounded a little bit like words. “Did the lion just say good morning?” “No,” says the cactus, very firmly. “He said GRR. Lions only say GRR.”',
  '{name} takes one step closer and listens very hard. The lion mumbles something else into his mane. It is definitely words, just squashed ones. Behind the cactus, one fox ear slowly comes out. Then the other one.',
  'The next day, Quince hides behind a lemon. Just one lemon. It does not cover very much of her at all. “Mmm, good morning,” says the lion. “Mmm, lemonade, mmm, please.” Quince is quite close to him now. She can almost hear.',
  'Quince steps out from behind the lemon. “Excuse me. Did you just say lemonade, please?” The lion nods slowly, and hides his face in his enormous mane. He is not growling at all. He is shy. Very, very shy.',
  'Quince pours one lemonade with no bits. The lion pays with a shiny button, because that is all he has in his pocket. He says thank you. Very quietly. But this time Quince is close enough to hear every word.',
  'His name is Hawthorne Mumblemane. He likes trains, quiet afternoons, and lemonade with absolutely no bits. He mumbles because he is shy, and it comes out sounding like a growl. Quince is not scared of him one bit now.',
  'The next day, Quince is VERY not scared. She talks all morning without stopping for breath. She plaits his mane with string. She sits on his tail. She borrows his ticket punch and punches everything, including her own apron.',
  '“This is fine,” says Hawthorne. Quince tells him her forty-seven favourite trains, in order, with all the noises. Choo. Choo. Choo. Hawthorne’s left eye begins to twitch. “This is fine,” he says again, a little higher.',
  'The next day, Quince cannot find Hawthorne anywhere. Not on the platform. Not by the tracks. Not behind the water tower. Hawthorne is not hiding. Hawthorne is in the lemonade barrel. His tail is sticking out of the top.',
  '{name} knocks very softly on the barrel. “Quince,” {name} whispers, “maybe Hawthorne needs a bit of quiet. Even good friends do.” Quince thinks about that for a long time. Knowing someone well is not the same as forgetting your manners.',
  'Quince says sorry. She unplaits his mane. She gives back the ticket punch. Then she sits next to him on the bench and says nothing at all, for ten whole minutes. It is the hardest thing she has ever done.',
  'The three o’clock train puffs in. Hawthorne leans over and mumbles into his mane. This time Quince hears it perfectly, because she is sitting right beside him, where friends sit. “Good friend.” This is fine. This is very fine.',
];

export default {
  id: 'quince-quickbrush-is-not-hiding',
  title: 'Quince Quickbrush Is Not Hiding (She Is a Cactus)',
  mood: 'daytime',
  genre: 'fablesTogether',
  voice: 'deadpan',
  touches: ['grumpy-heart', 'opposite-pals'],
  source: {
    tale: 'The Fox and the Lion (the first meeting)',
    origin: "Aesop's Fables (Townsend no. 239)",
  },
  blurb:
    'Quince the lemonade fox is not scared of the new ticket lion. She is just inside a barrel. And then a cactus. And then behind one lemon. Until {name} notices that the lion’s growl has words in it.',
  lesson:
    'Scary-seeming folk often turn out lovely once you get close, and good friends still need kind manners.',
  artStyle:
    'Flat, dry, deadpan picture-book art in muted gouache with crisp edges and lots of empty space, like a quiet comic strip: a tiny desert railway station called Dustwhistle Junction with one wooden platform, a bench, a tall water tower, a red-and-white lemonade stand with a big wooden barrel, scattered cacti and two pale suns in a dusty apricot sky. Palette of sand, lemon yellow, dusty pink, sage green and soft brown. Every page uses nearly the same camera view of the platform, so small changes are the joke. Quince Quickbrush is a small, sandy-orange fox with a white chest, big pointed ears, a huge fluffy white-tipped tail that is always visible from her hiding places, and a stripy yellow-and-white lemon apron. Hawthorne Mumblemane is an enormous lion with a vast, shaggy, toffee-brown mane he hides his face in, small worried eyes, a tiny tartan suitcase and a shiny brass ticket punch on a cord. The pictures show what the flat words do not say: the tail sticking out of the barrel, the fox holding cactus arms, the twitching eye.',
  scenes: [
    'Dustwhistle Junction under two suns; Quince the sandy fox in her stripy lemon apron behind her lemonade stand and barrel.',
    'A steam train at the platform; an enormous lion with a tiny tartan suitcase stepping off.',
    'The lion saying “GRRRMMMBL”; only Quince’s fluffy tail sticking out of the top of the lemonade barrel.',
    'Quince climbing out at teatime, dripping and lemony, with three curious bees following her.',
    'The lion with a brass ticket punch; beside him a “cactus” that is clearly Quince holding two cactus arms, tail showing.',
    'The child tilting an ear towards the lion, whose mumble is drawn as squashed, wiggly letters; the cactus looking firm.',
    'The child one step closer, listening hard; two fox ears appearing above the cactus.',
    'Quince hiding behind a single lemon, which covers only her nose; the lion holding out a shiny button.',
    'Quince stepping out; the lion nodding and hiding his face shyly in his huge mane.',
    'Quince pouring one lemonade with no bits; the lion paying with a shiny button; tiny clear letters say thank you.',
    'Hawthorne and Quince on the bench, Quince listening; a little picture shows his three favourite things: a train, a quiet cloud, a lemonade.',
    'Quince talking nonstop, plaiting the mane with string, sitting on his tail, ticket-punching everything.',
    'Hawthorne very still saying “This is fine,” one eye twitching; a long scroll of forty-seven trains unrolling.',
    'The empty platform; Quince searching; a huge lion tail sticking out of the lemonade barrel.',
    'The child knocking softly on the barrel; Quince thinking, a small light-bulb cloud above her ears.',
    'Quince and Hawthorne side by side on the bench, Quince’s cheeks puffed out, holding in all her words.',
    'The three o’clock train arriving; Hawthorne leaning to mumble “Good friend”; both sipping lemonade, very content.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'How should {name} find out what the lion is mumbling: cup a hand to an ear, or tiptoe closer?',
      options: [
        {
          icon: '👂',
          label: 'Cup an ear',
          line: '{name} cups a hand behind one ear.',
        },
        {
          icon: '🐾',
          label: 'Tiptoe closer',
          line: '{name} tiptoes across the platform.',
        },
      ],
    },
    {
      afterPage: 14,
      ask: 'Hawthorne is in the barrel. What should {name} bring: a quiet lemonade, or a tiny “Shh” sign?',
      options: [
        {
          icon: '🍋',
          label: 'A quiet lemonade',
          line: '{name} brings a lemonade. No bits.',
        },
        {
          icon: '🤫',
          label: 'A tiny Shh sign',
          line: '{name} brings a tiny sign. It says Shh.',
        },
      ],
    },
  ],
} satisfies StarterStory;
