import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '{name}! Horse. Donkey.',
  'Monday. One sack!',
  '“No, thank you.”',
  'Tuesday. Two things!',
  '“No, thank you.”',
  'Wednesday. Three! Wobble.',
  '“No. Prancing.”',
  'Thursday. Four! Wobble, wobble.',
  '“No. Ribbons.”',
  'Friday. Five! BONG!',
  'Saturday. Six. FLUMP!',
  'All on the horse! Oof!',
  '“Oops. I should help.”',
  'Sunday. Half each!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} helps Granny take things to the market. Granny has a horse and a donkey. The horse is Clementina. The donkey is Hobnob.',
  'It’s Monday. Hobnob carries one bag of turnips on his back. “Just one bag! It’s easy,” he says.',
  '“Clementina, can you carry something too?” asks Hobnob. “On Monday? I can’t. I have to make my feet shiny.”',
  'It’s Tuesday. Now he has two things! There’s a bag of turnips, and a giant pumpkin too. Wobble!',
  '“Can you carry something, Clementina?” “On Tuesday? I can’t. I just washed my hair.”',
  'It’s Wednesday. Now he has three things! Turnips, a pumpkin and a box of hens. Wobble, wobble!',
  '“Can you carry something?” “On Wednesday? I can’t. I have to dance.” She just looks at herself all day!',
  'It’s Thursday. Now he has four things! There’s a tuba too. That’s a big, big horn. Wobble, wobble, wobble!',
  '“Can you carry something?” “On Thursday? I can’t. It will mess up my bows!” Poor Hobnob is so tired.',
  'It’s Friday. Now he has five things! There’s a big clock too. BONG! “Please help him, Clementina!” says {name}. “I can’t,” she says.',
  'It’s Saturday. Now he has a big tub of jam too! It’s too much. FLUMP! Hobnob sits down in the road, and he falls asleep.',
  'So who will carry it all? Clementina will! Granny puts everything on her back. She even puts Hobnob on top! “Oof!”',
  'It’s so heavy! And there’s jam on her nose. “I should have helped on Monday,” she says. “Then I wouldn’t have to carry it all!”',
  'It’s Sunday. They all rest. {name} makes a plan. Next week, they’ll each carry half! “Half is easy,” says Clementina.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} is helping Granny Peppercorn carry things to the Moon Market. Granny has a glossy horse, Clementina, and a small donkey, Hobnob.',
  'Monday. One sack of turnips goes on Hobnob, and one robin sits on top. “One sack, one robin,” Hobnob counts. “No bother!”',
  '“Clementina, could you carry just one thing?” asks Hobnob. Clementina looks at herself in a bucket. “Monday? I’m polishing my hooves.”',
  'Tuesday. Two things: turnips and a pumpkin as big as a wheel. And one robin. Hobnob’s knees wobble, just once.',
  '“Could you carry just one thing?” Clementina admires herself in a spoon. “Tuesday? Oh no. My fourteen plaits are drying.”',
  'Wednesday. Three things: turnips, pumpkin and a crate of chatty hens. And one robin. Wobble, wobble go Hobnob’s knees.',
  '“Just one thing?” Clementina prances past Granny’s kettle, watching herself. “Wednesday? I’m practising my prance, darling.”',
  'Thursday. Four things: turnips, pumpkin, hens and a big brass tuba. And one robin. Wobble, wobble, wobble. “Bit of a bother.”',
  '“Just one?” Clementina peers into the shiny tuba. “Thursday? My ribbons might crease.” {name} counts Hobnob’s wobbles: twenty-two!',
  'Friday. Five things: add a grandfather clock. BONG! {name} asks, “Clementina, please, just one thing?” “Friday is my mirror day.”',
  'Saturday. Six things: add a bathtub of jam. The robin lands on top, and FLUMP! Hobnob sits down in the road and snores.',
  'So Granny loads EVERYTHING onto Clementina: turnips, pumpkin, hens, tuba, clock, jam, robin… and one sleeping donkey. “Oof!”',
  'Clementina sees herself in a puddle. Squashed plaits, jam on her nose, a hen on her head. “If I’d helped on Monday, I wouldn’t carry everything today!”',
  'Sunday. Rest day. {name} draws a plan for next week: half each. Clementina looks in the pond and smiles. “Half each. No bother.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} is helping Granny Peppercorn carry things to the Moon Market on Candlemoss Hill. Granny has two helpers: Lady Clementina, a glossy horse with fourteen plaits, and Hobnob, a small donkey who counts everything.',
  'Monday. One sack of turnips goes on Hobnob’s back, and Chirpwell the robin hops on top for a ride. “One sack, one robin,” Hobnob counts, one ear up and one ear down. “No bother!”',
  '“Clementina, could you carry just one thing?” asks Hobnob politely. Clementina is gazing at herself in a shiny bucket. “Monday? Oh, darling, no. I’m polishing my hooves.”',
  'Tuesday. Two things: the turnips and a pumpkin as big as a cartwheel. And one robin. “Two things, one robin,” Hobnob counts. His knees wobble, just once. “No bother. Mostly.”',
  '“Could you carry just one thing today?” asks Hobnob. Clementina is admiring her nose in Granny’s soup spoon. “Tuesday? Oh no. My fourteen plaits are still drying.”',
  'Wednesday. Three things: turnips, pumpkin and a crate of chatty hens who knit as they ride. And one robin. “Three things, one robin.” Wobble, wobble go Hobnob’s knees.',
  '“Just one thing?” asks Hobnob. Clementina prances past Granny’s copper kettle, watching herself in it. “Wednesday? I’m practising my prance, darling. It takes ages to look this easy.”',
  'Thursday. Four things: turnips, pumpkin, hens and Granny’s big brass tuba. And one robin. “Four things, one robin,” Hobnob counts. Wobble, wobble, wobble. “Bit of a bother, actually.”',
  '“Just one?” whispers Hobnob. Clementina peers into the shiny tuba. “Thursday? My ribbons might crease.” Meanwhile {name} counts Hobnob’s wobbles all the way to market: twenty-two!',
  'Friday. Five things: add a grandfather clock that goes BONG at every bump. Hobnob’s ears both droop. “Clementina, please,” says {name}, “just one thing?” “Friday is my mirror day.”',
  'Saturday. Six things: add a bathtub full of plum jam. Chirpwell flutters down on top. FLUMP! Hobnob sits right down in the road. “Was it me?” gasps the robin. But Hobnob is already snoring.',
  'So Granny loads EVERYTHING onto Clementina: turnips, pumpkin, hens, tuba, clock, jam, one robin… and one sleeping donkey, snoring on top. Clementina’s knees wobble. “Oof,” she says. “OOF.”',
  'She sees herself in a puddle: squashed plaits, jam on her nose, a hen on her head. “If I’d carried one thing on Monday,” she groans, “I wouldn’t be carrying EVERYTHING on Saturday!”',
  'Sunday. Rest day. {name} draws a plan for next week: half each. Clementina looks in the pond, muddy and smiling. “Be as kind as you are shiny,” says Granny. “Half each,” says Clementina. “No bother.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} is helping Granny Peppercorn, a round old badger, carry things to the Moon Market on Candlemoss Hill. Granny has two helpers: Lady Clementina, a glossy horse with fourteen plaits, and Hobnob, a small donkey who counts everything.',
  'Monday. One sack of turnips goes on Hobnob’s back, and Chirpwell the robin hops on top for a free ride. “One sack, one robin,” Hobnob counts, one ear up and one ear down. “No bother at all!”',
  '“Clementina, could you possibly carry just one thing?” asks Hobnob politely. Clementina is gazing at herself in a shiny bucket. “Monday? Oh, darling, no. Mondays are for polishing my hooves.”',
  'Tuesday. Two things: the turnips and a pumpkin as big as a cartwheel. And one robin. “Two things, one robin,” Hobnob counts. His knees wobble, just once. “No bother. Mostly. Hardly any bother.”',
  '“Could you carry just one thing today?” asks Hobnob. Clementina is admiring her nose in Granny’s soup spoon, from the left and then from the right. “Tuesday? Oh no. My fourteen plaits are still drying.”',
  'Wednesday. Three things: turnips, pumpkin and a crate of chatty hens who knit as they ride. And one robin. “Three things, one robin,” Hobnob counts. Wobble, wobble go his knees. The hens drop a stitch.',
  '“Just one thing?” asks Hobnob. Clementina prances past Granny’s copper kettle, watching herself in it the whole way. “Wednesday? I’m practising my prance, darling. It takes ages to look this easy.”',
  'Thursday. Four things: turnips, pumpkin, hens and Granny’s big brass tuba, which toots at every bump. And one robin. “Four things, one robin,” Hobnob counts. Wobble, wobble, wobble. “Bit of a bother, actually.”',
  '“Just one?” whispers Hobnob. Clementina peers into the shiny tuba and fluffs her fringe. “Thursday? My ribbons might crease.” Meanwhile {name} counts Hobnob’s wobbles all the way to market: twenty-two!',
  'Friday. Five things: add a grandfather clock that goes BONG at every bump. Hobnob’s ears both droop down flat. “Clementina, please,” says {name}, “just one thing?” “Friday is my mirror day,” she sniffs.',
  'Saturday. Six things: add a bathtub full of plum jam. Chirpwell flutters down on top, light as a leaf. FLUMP! Hobnob sits right down in the middle of the road. “Was it me?” gasps the robin. But Hobnob is already snoring.',
  'So Granny loads EVERYTHING onto Clementina: turnips, pumpkin, hens, tuba, clock, jam, one robin… and one sleeping donkey, snoring on the very top. Clementina’s knees wobble. “Oof,” she says. “OOF. Oh, OOF.”',
  'She sees herself in a puddle: squashed plaits, jam on her nose, and a hen knitting on her head. “If I’d carried one thing on Monday,” she groans, “I wouldn’t be carrying EVERYTHING on Saturday!”',
  'Sunday. Rest day. {name} draws a plan for next week: half each, every day. Clementina looks in the pond, muddy and smiling. “Be as kind as you are shiny,” says Granny. “Half each,” says Clementina. “No bother.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} is helping Granny Peppercorn, a round old badger in a flowery apron, carry things to the Moon Market on Candlemoss Hill. Granny has two helpers: Lady Clementina, a glossy white horse with fourteen tinkly plaits, and Hobnob, a small grey donkey who counts absolutely everything.',
  'Monday. One sack of turnips goes on Hobnob’s back, and Chirpwell the robin hops on top for a free ride, as usual. “One sack, one robin,” Hobnob counts, one ear up and one ear down. “No bother at all!”',
  '“Clementina, could you possibly carry just one thing?” asks Hobnob politely. Clementina is gazing at her reflection in a shiny bucket, turning her head this way and that. “Monday? Oh, darling, no. Mondays are for polishing my hooves.”',
  'Tuesday. Two things: the turnips and a pumpkin as big as a cartwheel. And one robin. “Two things, one robin,” Hobnob counts. His knees wobble, just once, like jelly on a plate. “No bother. Mostly. Hardly any bother.”',
  '“Could you carry just one thing today?” asks Hobnob. Clementina is admiring her nose in Granny’s soup spoon, first from the left and then from the right. “Tuesday? Oh no. My fourteen plaits are still drying, and they mustn’t frizz.”',
  'Wednesday. Three things: turnips, pumpkin and a crate of chatty hens who knit scarves as they ride. And one robin. “Three things, one robin,” Hobnob counts. Wobble, wobble go his knees. The hens drop a stitch and tut.',
  '“Just one thing?” asks Hobnob. Clementina prances past Granny’s copper kettle, watching herself in it the whole way, knees high. “Wednesday? I’m practising my prance, darling. It takes ages to look this easy.”',
  'Thursday. Four things: turnips, pumpkin, hens and Granny’s big brass tuba, which toots at every single bump. And one robin. “Four things, one robin,” Hobnob counts. Wobble, wobble, wobble. “Bit of a bother, actually. Just a small one.”',
  '“Just one?” whispers Hobnob. Clementina peers into the shiny tuba and fluffs her fringe. “Thursday? My ribbons might crease.” Meanwhile {name} walks beside Hobnob and counts every wobble all the way to market: twenty-two!',
  'Friday. Five things: add a grandfather clock that goes BONG at every bump in the road. Hobnob’s ears both droop down flat. “Clementina, please,” says {name}, “just one thing?” “Friday is my mirror day,” she sniffs, and gazes into the clock glass.',
  'Saturday. Six things: add a bathtub full of plum jam. Chirpwell flutters down on top, light as a leaf. FLUMP! Hobnob sits right down in the middle of the road with his legs out. “Was it me?” gasps the robin. But Hobnob is already snoring.',
  'So Granny loads EVERYTHING onto Clementina: turnips, pumpkin, hens, tuba, clock, jam, one robin… and one sleeping donkey, snoring on the very top like a cherry on a cake. Clementina’s knees wobble. “Oof,” she says. “OOF. Oh, OOF.”',
  'She sees herself in a roadside puddle: squashed plaits, jam on her nose, and a hen knitting on her head. “If I’d carried one thing on Monday,” she groans, “I wouldn’t be carrying EVERYTHING on Saturday! Helping him was helping me.”',
  'Sunday. Rest day. {name} draws a plan for next week: half each, every day. Clementina looks in the pond, muddy and smiling, with Hobnob asleep against her side. “Be as kind as you are shiny,” says Granny. “Half each,” says Clementina. “No bother.”',
];

export default {
  id: 'lady-clementina-is-very-busy-on-monday',
  title: 'Lady Clementina Is Very Busy on Monday (and Tuesday, and Wednesday…)',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'counting-days',
  touches: ['counting-along', 'pile-up', 'oops-to-wow'],
  source: { tale: 'The Horse and the Ass', origin: "Aesop's Fables (Townsend no. 224)" },
  blurb:
    'Monday: one sack. Tuesday: a pumpkin. By Thursday Hobnob the donkey is carrying knitting hens and a tuba, and Lady Clementina the horse is far too busy admiring herself in spoons to carry one thing. {name} counts the wobbles. Saturday counts back.',
  lesson:
    'When a friend asks for help with a heavy load, help a little now. Helping them is helping you too.',
  artStyle:
    'Chunky crayon and gouache on warm cream paper, with bold outlines, a bright spring palette of buttercup yellow, turnip purple, pumpkin orange, sky blue and jam red, and a little calendar ribbon at the top of each page showing the day. The road winds from Granny Peppercorn’s farm past a duck pond and puddles up to Candlemoss Hill, where the Moon Market’s paper lanterns hang under a pale daytime moon. Lady Clementina is a tall, glossy white horse with fourteen tiny plaits in her mane, each tied with a pink ribbon and a little tinkly bell, and she is always looking at her reflection in something shiny (a bucket, a spoon, a kettle, a tuba, a clock). Hobnob Dustbuckle is a small grey donkey with one ear up and one ear down, a patched blue saddle-blanket and big kind eyes; the load on his back grows one item per day and is drawn the same way each time (turnip sack, cartwheel-sized pumpkin, a crate of hens knitting scarves, a brass tuba, a grandfather clock, a tin bathtub of purple plum jam). Chirpwell is a round red-breasted robin who always sits on the very top. Granny Peppercorn is a round old badger in a flowery apron. Hobnob’s knees get little wobble lines that multiply each day.',
  scenes: [
    'Granny Peppercorn’s farm gate: the child beside Granny the badger; glossy Clementina admiring herself in a water trough; little Hobnob with one ear up, one down.',
    'Monday ribbon: one turnip sack on Hobnob, Chirpwell the robin on top; Hobnob cheerfully counting on his hoof.',
    'Clementina gazing into a shiny bucket and polishing her hooves with a cloth while Hobnob asks politely.',
    'Tuesday ribbon: turnips plus a cartwheel-sized pumpkin; one small wobble line by Hobnob’s knees.',
    'Clementina admiring her nose in a soup spoon, plaits wrapped in a towel to dry.',
    'Wednesday ribbon: a crate of hens knitting scarves added to the pile; more wobble lines; the robin on top.',
    'Clementina prancing past a copper kettle with knees high, watching herself in it; hens rolling their eyes.',
    'Thursday ribbon: a brass tuba added, tooting at a bump; Hobnob’s wobble lines doubling; robin on the tuba bell.',
    'Clementina fluffing her fringe in the tuba’s shine; the child counting wobbles on fingers beside Hobnob.',
    'Friday ribbon: a grandfather clock bonging on the pile; Hobnob’s ears flat; the child asking Clementina, who gazes into the clock glass.',
    'Saturday ribbon: a bathtub of plum jam on top; the robin landing; Hobnob flumped in the road, snoring, everything tipping; the robin aghast.',
    'Everything piled on Clementina: turnips, pumpkin, hens, tuba, clock, jam tub, robin and a snoring donkey on top; her knees wobbling.',
    'Clementina looking into a puddle at her reflection: squashed plaits, jam on her nose, a hen knitting on her head.',
    'Sunday ribbon: the child’s drawn plan saying HALF EACH; Clementina, muddy and smiling, looking into the pond with Hobnob asleep against her side; Granny with a cup of tea.',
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
      ask: 'What should {name} give Hobnob for the road: a crunchy carrot, or a counting song?',
      options: [
        {
          icon: '🥕',
          label: 'A crunchy carrot',
          line: '{name} gives Hobnob a crunchy carrot. Crunch!',
        },
        {
          icon: '🎵',
          label: 'A counting song',
          line: '{name} sings Hobnob a counting song. One, two, three!',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Everything must go on Clementina now! What should {name} help load first: the tuba, or the bathtub of jam?',
      options: [
        {
          icon: '🎺',
          label: 'The tuba',
          line: 'First goes the tuba. TOOT! Then everything else.',
        },
        {
          icon: '🛁',
          label: 'The tub of jam',
          line: 'First goes the tub of jam. SLOSH! Then everything else.',
        },
      ],
    },
  ],
} satisfies StarterStory;
