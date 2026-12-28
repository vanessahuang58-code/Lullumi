import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, {name}. Hello, Mayor.',
  'NICE. “Too hot.”',
  '“Your fault, Sun.”',
  'Zip! Big news!',
  'Lots of Suns? Oh no.',
  'A long, long complaint.',
  'March, march. Hop.',
  'Knit, knit. “I see.”',
  '“Stop them!” “Hmm.”',
  '{name} asks, “Seen them?”',
  'Wait…',
  'Sun gone. “Too dark.”',
  'Twinkle. Twinkle.',
  'Not hot. NICE.',
  '“Sorry.” “I see.”',
  '“Nice.” “…nice.”',
  'Shh. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hello, {name}. This is a pond. Mayor Gloomwater is a frog who takes care of it. He says that he’s not grumpy.',
  'He has a thing that tells him how hot it is. Today it says NICE. “Too hot,” says the mayor. “Too hot,” say the little frogs.',
  'He points up at the Sun. “It’s all your fault!” he says. The Sun just smiles. It’s a nice day.',
  'A dragonfly flies by. “I have big news!” she says. “The Sun is going to have babies! Lots of them!”',
  'One Sun is too hot for the frogs. How hot will it be with lots of little Suns? Oh no!',
  'So the mayor writes down all the things he’s mad about. It’s so long! It goes across the pond and back again.',
  'The frogs take it to the Weather Keeper. She takes care of the weather. It’s a long way to hop!',
  'Her name is Ondrea. She’s a tall bird, and she’s knitting a cloud. She reads the whole thing. “I see,” she says.',
  '“Please stop the little Suns!” says the mayor. “They’ll be so hot that our pond will dry up.” “Hmm,” says Ondrea.',
  '“Did any of you see the little ones?” asks {name}. The frogs look at each other. No, nobody did.',
  '“They come out when the Sun goes to bed,” says Ondrea. “Wait here, and you’ll see.” So they all wait.',
  'The Sun goes down. It gets dark and cool. “Too dark!” says the mayor.',
  'Then they see one tiny light. Then two. Then hundreds! The Sun’s little ones are the stars! Twinkle, twinkle!',
  'The mayor checks how hot the stars are. It says NICE! They’re not hot at all. They’re so pretty.',
  '“I’m not mad anymore,” says the mayor. “I take it all back.” “I see,” says Ondrea.',
  'The frogs go home to their pond. They sit under the stars. “Nice,” says the mayor. “Nice,” say the little frogs.',
  '“I’m still a little mad,” says the mayor. “It’s too pretty to sleep!” Then he falls asleep. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hello, {name}. This is Plinkpool Pond. This is Mayor Gloomwater. He is a frog with a big thermometer. He is not grumpy.',
  'Every morning he checks his thermometer. It says NICE. “Too hot,” says the mayor. The froglets say, “…too hot.”',
  'He points the thermometer at the Sun. “This is your fault,” he says. The Sun keeps smiling. It is a nice day.',
  'A dragonfly zips past. She hears everything first. “Big news! The Sun is going to have little ones! A whole family!”',
  'The frogs do sums. One Sun is too hot. A family of Suns is much too hot. The mayor does not panic.',
  'He writes a complaint on a long reed leaf. It reaches across the pond. Then back again. He signs it twice.',
  'The frogs march to the Weather Keeper, to stop the little Suns. It is a very long way for a frog.',
  'The Weather Keeper is Ondrea, a tall heron knitting a cloud. She reads the whole complaint. It takes a while. “I see.”',
  '“One Sun dries our pond,” says the mayor. “A family will boil it. Please stop them.” Ondrea knits one row. “Hmm.”',
  'Then {name} asks a small question. “Has anybody actually seen the little ones?” Nobody has. A froglet coughs.',
  '“They come out after their mother goes to bed,” says Ondrea. “Wait.” So everybody waits on the bank.',
  'The Sun goes down behind the hill. It gets cool. “Too dark,” says the mayor. Nobody says it after him.',
  'Then one tiny light. Then another. Then hundreds and hundreds. The Sun’s little ones, twinkling. They are very small.',
  'The mayor holds his thermometer up to one. It says NICE. He holds out one toe. Not hot. Not even warm.',
  'The little lights shine in the pond. “I would like to take back my complaint,” says the mayor. “I see,” says Ondrea.',
  'Back home, the froglets climb onto their lily pads. The mayor checks his thermometer. “Nice,” he says. “…nice.”',
  '“One last complaint,” the mayor yawns. “Too pretty to sleep.” He is asleep. Goodnight, Plinkpool. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hello, {name}. This is Plinkpool Pond. This is Mayor Gloomwater, a round green frog who carries a big wooden thermometer like a walking stick. He is not grumpy.',
  'Every morning, the mayor checks his thermometer. It has three words on it: BRR, NICE and TOO HOT. Today it says NICE. “Too hot,” says the mayor. The froglets say, “…too hot.”',
  'He points the thermometer at the Sun. “This is your fault,” he says. The Sun keeps smiling down. The water is cool. The flies are happy. It is a very nice day.',
  'A dragonfly zips past. She always hears everything first, and tells everybody second. “Big news! The Sun is going to have little ones! A whole family of them!”',
  'The frogs do sums. One Sun is too hot. A whole family of Suns is much, much too hot. Our pond will dry up! The mayor does not panic.',
  'He writes a complaint on a long reed leaf. It stretches all the way across the pond. Then back again. He signs it twice, just to be sure.',
  'The frogs march off to see the Weather Keeper, who looks after the sky. It is a very, very long way for a frog. They pack sandwiches.',
  'The Weather Keeper is Ondrea, a tall, quiet heron knitting a fluffy cloud. She reads the whole complaint, across the pond and back again. It takes a while. “I see,” she says.',
  '“One Sun dries our pond,” says the mayor. “A family of Suns will boil it. Please stop them at once.” Ondrea knits one more row of cloud. “Hmm,” she says.',
  'Then {name} asks a small question. “Has anybody actually seen the little ones?” Nobody has. The frogs look at each other. A froglet coughs. The mayor checks his thermometer.',
  '“They come out after their mother goes to bed,” says Ondrea. “Wait.” So everybody sits down on the bank and waits. The mayor taps his thermometer. It says NICE.',
  'The Sun slides down behind the hill. The air gets cool and blue. “Too dark,” says the mayor. Nobody says it after him. The froglets are busy looking up.',
  'Then one tiny light pops out. Then another. Then hundreds and hundreds, all across the sky. The Sun’s little ones, twinkling. They are very, very small. They are stars.',
  'The mayor holds his thermometer up as high as it goes. It says NICE. He holds out one green toe. Not hot. Not even warm. Just cool and silvery, like a spoon.',
  'The little lights shine down into the pond, until the water is full of them. The mayor clears his throat. “I would like to take back my complaint.” “I see,” says Ondrea.',
  'Back home, the froglets climb onto their lily pads, one by one. The mayor checks his thermometer one last time. “Nice,” he says. The froglets say, “…nice.”',
  '“I have one more complaint,” the mayor yawns. “They are too pretty to sleep.” He is asleep. Goodnight, Plinkpool. Goodnight, little stars. Goodnight, Mayor Gloomwater. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hello, {name}. This is Plinkpool Pond. It is a lovely pond. This is Mayor Gloomwater, a round green frog who carries a big wooden thermometer like a walking stick. He is not grumpy.',
  'Every morning, the mayor checks his thermometer. It has three words painted on it: BRR, NICE and TOO HOT. Today it says NICE. “Too hot,” says the mayor. The froglets say, “…too hot.”',
  'He points the thermometer up at the Sun. “This is all your fault,” he says. The Sun keeps smiling down. The water is cool. The flies are happy. It is a very nice day.',
  'A dragonfly zips past. She always hears everything first, and tells everybody second. “Big news! Big news! The Sun is going to have little ones! A whole family of them!”',
  'The frogs do sums on their webbed fingers. One Sun is too hot. A whole family of Suns is much, much too hot. Our pond will dry up! The mayor does not panic.',
  'He writes a complaint on a long reed leaf. It stretches all the way across the pond. Then all the way back again. He signs it twice, just to be sure. The froglets sign it too.',
  'The frogs march off to see the Weather Keeper, who looks after the whole sky. It is a very, very long way for a frog. They pack sandwiches. And spare socks.',
  'The Weather Keeper is Ondrea, a tall, quiet heron knitting a fluffy cloud. She reads the whole complaint, across the pond and back again. It takes quite a while. “I see,” she says at last.',
  '“One Sun dries our pond,” says the mayor. “A whole family of Suns will boil it. Please stop them at once.” Ondrea knits one more slow row of cloud. “Hmm,” she says.',
  'Then {name} asks a small question. “Has anybody actually seen the little ones?” Nobody has. The frogs look at each other. A froglet coughs. The mayor checks his thermometer very carefully.',
  '“They come out after their mother goes to bed,” says Ondrea. “Wait.” So everybody sits down on the bank to wait. The mayor taps his thermometer. It still says NICE.',
  'The Sun slides down behind the hill, slowly, like a sleepy orange. The air gets cool and blue. “Too dark,” says the mayor. Nobody says it after him. The froglets are busy looking up.',
  'Then one tiny light pops out. Then another. Then hundreds and hundreds, all across the sky. The Sun’s little ones, twinkling and blinking. They are very, very small. They are stars.',
  'The mayor holds his thermometer up as high as it will go. It says NICE. He holds out one green toe. Not hot. Not even a little bit warm. Just cool and silvery, like a spoon.',
  'The little lights shine down into the pond, until the water is full of them. The mayor clears his throat. “I would like to take back my complaint, please.” “I see,” says Ondrea, smiling.',
  'Back home, the froglets climb onto their lily pads, one by one, and tuck their toes in. The mayor checks his thermometer one last time. “Nice,” he says. The froglets say, “…nice.”',
  '“I have one more complaint,” the mayor yawns. “They are too pretty to sleep.” He is asleep. Shh. Goodnight, Plinkpool. Goodnight, froglets. Goodnight, little stars. Goodnight, Mayor Gloomwater. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hello, {name}. This is Plinkpool Pond. It is a lovely pond, with reeds and lily pads and one log. This is Mayor Gloomwater, a round green frog who carries a big wooden thermometer like a walking stick. He is not grumpy.',
  'Every morning, the mayor checks his thermometer. It has three words painted on it: BRR, NICE and TOO HOT. Today, like every day, it says NICE. “Too hot,” says the mayor. The froglets say, one beat late, “…too hot.”',
  'He points the thermometer up at the Sun. “This is all your fault,” he says. The Sun keeps smiling down. The water is cool. The flies are happy. The dragonflies are dancing. It is a very nice day indeed.',
  'A dragonfly zips past. She always hears everything first, tells everybody second, and sometimes gets it a little muddled third. “Big news! Big news! The Sun is going to have little ones! A whole family of them!”',
  'The frogs do sums on their webbed fingers. One Sun is too hot. A whole family of Suns is much, much, much too hot. Our pond will dry up like a biscuit! The mayor does not panic. He is very calm.',
  'He writes a complaint on a long reed leaf. It stretches all the way across the pond. Then all the way back again. He signs it twice, just to be sure. The froglets sign it too, in very small writing.',
  'The frogs march off to see the Weather Keeper, who looks after the whole sky. It is a very, very long way for a frog. They pack sandwiches. And spare socks. And an umbrella, in case of extra Suns.',
  'The Weather Keeper is Ondrea, a tall, quiet heron knitting a fluffy cloud with two long needles. She reads the whole complaint, across the pond and back again. It takes quite a while. “I see,” she says at last.',
  '“One Sun dries our pond,” says the mayor. “A whole family of Suns will boil it like soup. Please stop them at once.” Ondrea knits one more slow row of cloud. She looks at the frogs. “Hmm,” she says.',
  'Then {name} asks a small question. “Has anybody actually seen the little ones?” Nobody has. The frogs look at each other. A froglet coughs. The mayor checks his thermometer very carefully, as if the answer might be written on it.',
  '“They come out after their mother goes to bed,” says Ondrea. “Wait.” So everybody sits down on the soft bank to wait. The mayor taps his thermometer. It still says NICE. He taps it again. Still NICE.',
  'The Sun slides down behind the hill, slowly, like a sleepy orange. The air turns cool and blue and quiet. “Too dark,” says the mayor. Nobody says it after him. The froglets are much too busy looking up.',
  'Then one tiny light pops out. Then another. Then hundreds and hundreds, all across the sky, like spilled sugar. The Sun’s little ones, twinkling and blinking. They are very, very small. They are stars, of course.',
  'The mayor holds his thermometer up as high as it will go. It says NICE. He holds out one green toe. Not hot. Not even a little bit warm. Just cool and silvery, like a spoon left out at night.',
  'The little lights shine down into the pond, until the water is full of them, and the pond seems to twinkle too. The mayor clears his throat. “I would like to take back my complaint, please.” “I see,” says Ondrea, smiling.',
  'Back home, the froglets climb onto their lily pads, one by one, and tuck their toes in. The mayor checks his thermometer one last time. It says NICE. “Nice,” he says. The froglets say, one beat late, “…nice.”',
  '“I have one more complaint,” the mayor yawns. “They are much too pretty to sleep.” He is asleep. The thermometer says NICE. Shh. Goodnight, Plinkpool. Goodnight, froglets. Goodnight, little stars. Goodnight, Mayor Gloomwater. And goodnight, {name}.',
];

export default {
  id: 'mayor-gloomwater-complains-about-the-sun',
  title: 'Mayor Gloomwater Complains About the Sun (It Says NICE)',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'deadpan',
  touches: ['grumpy-heart', 'slow-down'],
  source: {
    tale: "The Frogs' Complaint Against the Sun",
    origin: "Aesop's Fables (Townsend no. 312)",
  },
  blurb:
    'Mayor Gloomwater’s thermometer always says NICE, but he says “Too hot.” So when he hears the Sun is having little ones, he marches off to complain. Then {name} asks one small question.',
  lesson: 'Don’t worry yourself silly before you know what something really is.',
  artStyle:
    'Calm, dry, deadpan picture-book art in flat gouache and soft colored pencil with lots of empty space, where the pictures quietly contradict the words: Plinkpool Pond as a small round pond with tall reeds, flat lily pads and one log, a low green hill behind it, and a sky that fades from buttery afternoon to deep starry blue. Palette of pond green, reed gold, sunset orange and night navy with tiny cream stars. Mayor Gloomwater is a round, solemn green frog with heavy-lidded eyes, a tiny gold chain of office and a tall wooden thermometer, taller than he is, with three painted words, BRR, NICE and TOO HOT, whose red line always points to NICE. The froglets are five tiny pale-green frogs in a row who always speak one beat late. The dragonfly is a skinny turquoise darner with a breathless face. The Sun is drawn as a big round peach-colored face with a calm smile. Ondrea, the Weather Keeper, is a very tall, very calm blue-grey heron who knits fluffy white clouds with two long needles, a growing cloud trailing from them. The complaint is a long green reed leaf covered in tiny writing. The child sits on the bank in pyjamas.',
  scenes: [
    'Plinkpool Pond on a lovely afternoon; the child meeting Mayor Gloomwater, who looks extremely grumpy, leaning on his tall thermometer.',
    'The thermometer’s red line pointing clearly at NICE; the mayor saying “Too hot”; five froglets in a row echoing a beat late.',
    'The mayor pointing his thermometer at the smiling Sun; happy flies, dancing dragonflies, cool water.',
    'A breathless turquoise dragonfly zipping past with the big news; frogs’ eyes popping.',
    'The frogs counting on webbed fingers; the mayor “not panicking”, hanging from a reed in total panic.',
    'The complaint: one long reed leaf stretching across the pond and back, signed twice by the mayor and many times in tiny writing by the froglets.',
    'The frogs marching off with sandwiches, spare socks and an umbrella; the Weather Keeper’s spot is just two hops away.',
    'Ondrea the tall heron knitting a fluffy cloud, reading the very long complaint as it trails across the grass.',
    'The mayor making his speech; Ondrea calmly knitting one more row of cloud.',
    'The child asking the small question; the frogs looking at each other; a froglet coughing; the mayor peering at his thermometer as if the answer were written on it.',
    'Everybody sitting in a row on the bank, waiting; the thermometer still pointing at NICE.',
    'The Sun sliding down behind the hill like a sleepy orange, the sky turning blue; the froglets all looking up.',
    'One tiny star, then another, then hundreds across the deep blue sky like spilled sugar.',
    'The mayor holding his thermometer up high to a tiny star (NICE) and dipping one green toe toward its silvery light.',
    'The pond full of reflected stars; the mayor clearing his throat to take back his complaint; Ondrea smiling.',
    'The froglets tucked up on lily pads one by one; the mayor checking his thermometer: NICE.',
    'Everyone asleep under a sky full of stars, the mayor asleep mid-complaint, the thermometer at NICE, the child drowsy on the bank.',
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
      ask: 'The frogs say it is too hot. How should {name} help them cool down: splash them, or fan them with a leaf?',
      options: [
        {
          icon: '💦',
          label: 'Splash them',
          line: '{name} splashes the frogs. Splish! The mayor is still not happy.',
        },
        {
          icon: '🍃',
          label: 'Fan with a leaf',
          line: '{name} fans the frogs with a big leaf. Flap, flap. The mayor is still not happy.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'While everyone waits, what should {name} do: play I spy, or hum a froggy hum?',
      options: [
        {
          icon: '👀',
          label: 'Play I spy',
          line: '{name} plays I spy. I spy… something getting darker.',
        },
        {
          icon: '🐸',
          label: 'Hum a froggy hum',
          line: '{name} hums. Hmmm, ribbit, hmmm. The froglets hum too.',
        },
      ],
    },
  ],
} satisfies StarterStory;
