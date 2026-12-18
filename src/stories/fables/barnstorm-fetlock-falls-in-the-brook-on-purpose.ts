import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, {name}! Hello, Barnstorm!',
  'Salt! Oh woe!',
  'Sugar, salt! Oh woe!',
  'Sherbet, sugar, salt!',
  'Trip… SPLASH!',
  'Fizz! Oh JOY!',
  'Faint… SPLASH! Fizz!',
  'A wink! SPLASH!',
  'Sponge drinks. Heavy!',
  'A sponge.',
  'Pillow, sponge.',
  'Rug, pillow, sponge!',
  'Wink… SPLOOSH!',
  'Glug! Oh WOE!',
  'Sorry, Granny.',
  'Duck! TOPPLE! Oh JOY!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} helps Granny Chalkhorn and Barnstorm the donkey.',
  'On goes a sack of salt. “Oh woe!” sings Barnstorm.',
  'On goes sugar. Sugar and salt! “Oh woe, my load!”',
  'On goes sherbet. Sherbet, sugar and salt! “OH WOE!”',
  'Barnstorm sings with his eyes shut. Trip! SPLASH!',
  'Fizz! Everything melts away. “Oh JOY!” sings Barnstorm.',
  'Next day, Barnstorm falls in on purpose. SPLASH! Fizz!',
  '{name} sees Barnstorm wink. Then SPLASH! A trick!',
  'In a bucket test, the sponge drinks water. HEAVY!',
  'New load! On goes a sponge. “Very light!”',
  'On goes a pillow. A pillow and a sponge!',
  'On goes a rug. A rug, a pillow and a sponge!',
  'Barnstorm winks and falls in. SPLOOSH!',
  'Glug, glug! Now it’s SO heavy. “Oh WOE!”',
  'Barnstorm says sorry. “Next time, I’ll just ask.”',
  'A duck lands on top. TOPPLE! “Oh JOY!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} is helping Granny Chalkhorn the goat take things to the Moon Market. Barnstorm Fetlock the donkey carries everything.',
  'Barnstorm sings sad songs about everything. On goes a sack of salt. “Oh woe, my load!” sings Barnstorm.',
  'On goes a sack of sugar. A sack of sugar and a sack of salt! “Oh woe, my load!”',
  'On goes a sack of sherbet. A sack of sherbet, a sack of sugar and a sack of salt! “OH WOE!”',
  'At Fizzleford Brook, Barnstorm is singing with his eyes shut. He trips on a stone. SPLASH!',
  'Fizz, FIZZ! The salt melts, the sugar melts, the sherbet bubbles away. The sacks are light! “Oh JOY!”',
  'Next day, at the brook, Barnstorm does a grand, slow faint. SPLASH! Fizz! Light again! Granny says, “Hmm.”',
  'Next day, {name} sees something. Just before Barnstorm falls, he WINKS. SPLASH! “It’s a trick!” whispers {name}.',
  '{name} and Granny try a bucket test. A sugar lump melts. But a sponge drinks the water and gets HEAVY.',
  'Next day, there’s a new load. On goes a sponge. “Ooh, very light,” says Barnstorm.',
  'On goes a fluffy pillow. A fluffy pillow and a sponge! “Light as a cloud,” hums Barnstorm.',
  'On goes a woolly rug. A woolly rug, a fluffy pillow and a sponge! Barnstorm trots off, grinning.',
  'At the brook, Barnstorm winks. He does his grandest faint ever. “Oh, I faaaall!” SPLOOSH!',
  'Glug, glug, glug! The sponge, pillow and rug drink up the brook. Now the load is SO heavy! “Oh WOE!”',
  '“The same trick doesn’t always work twice,” says Granny. “Sorry,” says Barnstorm. “Next time, I’ll just ask.”',
  'Next day, a duck lands on top of the load. “Too heavy, please!” says Barnstorm. TOPPLE! “Oh JOY!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Granny Chalkhorn the goat sells things at the Moon Market, over Fizzleford Brook. Her shopping list is chalked on her horns. {name} is helping, and so is Barnstorm Fetlock the donkey.',
  'Barnstorm wears a frilly collar and sings sad songs about everything. On Monday, on goes a sack of salt. “Oh woe, my load!” sings Barnstorm. “My poor, poor back!”',
  'On goes a sack of sugar. A sack of sugar and a sack of salt! Barnstorm closes his eyes and sings louder. “Oh woe, my load, my terrible load!”',
  'On goes a sack of sherbet. A sack of sherbet, a sack of sugar and a sack of salt! “OH WOE!” sings Barnstorm, eyes shut tight, wobbling down the lane.',
  'At Fizzleford Brook, Barnstorm is still singing with his eyes shut. He doesn’t see the slippery stone. Trip, wobble, SPLASH! In he goes, sacks and all.',
  'Fizz, fizz, FIZZ! The salt melts. The sugar melts. The sherbet bubbles up like lemonade. Barnstorm stands up, and his sacks are as light as feathers. “Oh… JOY!”',
  'On Tuesday: sherbet, sugar, salt. At the brook, Barnstorm does a very grand, very slow faint. “Oh, I fall!” SPLASH. Fizz. Light again. Granny chalks “Hmm” on her horn.',
  'On Wednesday: sherbet, sugar, salt. This time {name} sees something. Just before Barnstorm falls, he WINKS. SPLASH. Fizz. “Barnstorm is doing it on purpose!” whispers {name}.',
  'Back home, {name} and Granny Chalkhorn try a bucket test. What gets heavier in water? A sugar lump melts away. A pebble stays the same. But a sponge drinks and drinks, and gets HEAVY.',
  'On Thursday, Granny packs a brand-new load. On goes a sponge. Barnstorm sniffs it. “Ooh. Very light,” he says, and he doesn’t sing a single woe.',
  'On goes a fluffy pillow. A fluffy pillow and a sponge! Barnstorm grins. “Light as a cloud,” he hums. Granny Chalkhorn just smiles, and chalks one more word on her horn.',
  'On goes a woolly rug. A woolly rug, a fluffy pillow and a sponge! Barnstorm trots to the brook, humming happily. He knows exactly what he’s going to do.',
  'At the brook, Barnstorm looks left. He looks right. He winks. Then he does his grandest, slowest, most dramatic faint ever. “Oh, I faaaall!” SPLOOSH!',
  'Glug, glug, glug. The sponge drinks. The pillow drinks. The rug drinks. Now the load is as heavy as a hippo! Barnstorm can’t get up. “Oh woe,” he groans. “A REAL woe.”',
  'They squeeze everything out. “Sorry, Granny. It was a trick,” says Barnstorm. “The same trick doesn’t always work twice, dear,” says Granny. “Next time, just tell me it’s too heavy.”',
  'On Friday, Barnstorm carries a rug, a pillow, a sponge… and a duck lands on top! “Too heavy, please!” says Barnstorm. Wobble, TOPPLE! It all tumbles onto {name}. “Oh JOY!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Granny Chalkhorn the goat sells things at the Moon Market, over Fizzleford Brook. Her shopping list is chalked on her curly horns. {name} is helping today, and so is Barnstorm Fetlock the donkey.',
  'Barnstorm wears a frilly white collar and sings sad songs about absolutely everything. On Monday, on goes a sack of salt. “Oh woe, my load!” sings Barnstorm. “My poor, poor back!”',
  'On goes a sack of sugar. A sack of sugar and a sack of salt! Barnstorm closes his eyes and sings even louder. “Oh woe, my load, my terrible, terrible load!”',
  'On goes a sack of sherbet. A sack of sherbet, a sack of sugar and a sack of salt! “OH WOE!” sings Barnstorm, eyes shut tight, wobbling down Tumbleweed Lane.',
  'At Fizzleford Brook, Barnstorm is still singing with his eyes shut. He doesn’t see the slippery green stone. Trip, wobble, SPLASH! In he goes, sacks and all, frilly collar first.',
  'Fizz, fizz, FIZZ! The salt melts. The sugar melts. The sherbet bubbles up like lemonade, and the brook tastes sweet for a week. Barnstorm stands up. His sacks are light as feathers. “Oh… JOY!”',
  'On Tuesday: sherbet, sugar, salt. At the brook, Barnstorm does a very grand, very slow faint. “Oh, I fall!” SPLASH. Fizz. Light again. Granny Chalkhorn chalks a little “Hmm” on her horn.',
  'On Wednesday: sherbet, sugar, salt. This time {name} is watching closely. Just before Barnstorm falls, he WINKS. SPLASH. Fizz. Light. “Barnstorm is doing it on purpose!” whispers {name}.',
  'Back home, {name} and Granny Chalkhorn try a bucket test. What gets heavier in water? A sugar lump melts away. A pebble stays the same. But a sponge drinks and drinks, and gets very, very HEAVY.',
  'On Thursday, Granny packs a brand-new load. On goes a sponge. Barnstorm sniffs it suspiciously. “Ooh. Very light,” he says, and for once he doesn’t sing a single woe.',
  'On goes a fluffy pillow. A fluffy pillow and a sponge! Barnstorm grins. “Light as a cloud,” he hums. Granny Chalkhorn just smiles, and chalks one more little word on her horn.',
  'On goes a woolly rug. A woolly rug, a fluffy pillow and a sponge! Barnstorm trots to the brook, humming a happy tune. He knows exactly what he’s going to do.',
  'At the brook, Barnstorm looks left. He looks right. He winks. Then he does his grandest, slowest, most dramatic faint ever, one hoof on his forehead. “Oh, I faaaall!” SPLOOSH!',
  'Glug, glug, glug. The sponge drinks. The pillow drinks. The rug drinks. Now the load is as heavy as a hippo! Barnstorm can’t even get up. “Oh woe,” he groans. “A REAL woe this time.”',
  'Bit by bit, they squeeze everything out. “Sorry, Granny. It was a trick,” says Barnstorm. “The same trick doesn’t always work twice, dear,” says Granny. “Next time, just tell me it’s too heavy. We’ll make two trips.”',
  'On Friday, Barnstorm carries a dry rug, a dry pillow, a dry sponge… and a duck lands on top! “Too heavy, please!” says Barnstorm. Wobble, wobble, TOPPLE! It all tumbles onto {name}. “Oh JOY!” sings Barnstorm.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Granny Chalkhorn the goat sells things at the Moon Market, just over Fizzleford Brook. She never loses her shopping list, because it’s chalked on her curly horns. {name} is helping today, and so is Barnstorm Fetlock the donkey.',
  'Barnstorm wears a frilly white collar and sings sad, swooping songs about absolutely everything. On Monday morning, on goes a sack of salt. “Oh woe, my load!” sings Barnstorm, as if it weighs a ton. “My poor, poor back!”',
  'On goes a sack of sugar. A sack of sugar and a sack of salt! Barnstorm closes his eyes, lifts his chin and sings even louder. “Oh woe, my load, my terrible, terrible load!” A bird on the fence covers its ears.',
  'On goes a sack of sherbet. A sack of sherbet, a sack of sugar and a sack of salt! “OH WOE!” sings Barnstorm, eyes shut tight, wobbling down Tumbleweed Lane towards the brook. {name} runs ahead to warn Barnstorm.',
  'Too late! At Fizzleford Brook, Barnstorm is still singing with his eyes shut. He doesn’t see the slippery green stone. Trip, wobble, SPLASH! In he goes, sacks and all, frilly collar first.',
  'Fizz, fizz, FIZZ! The salt melts. The sugar melts. The sherbet bubbles up like lemonade, and the brook tastes sweet for a week. Barnstorm stands up, dripping. His sacks are as light as feathers. “Oh… JOY!” he sings.',
  'On Tuesday: sherbet, sugar, salt. At the brook, Barnstorm does a very grand, very slow faint, like the end of an opera. “Oh, I fall!” SPLASH. Fizz. Light again. Granny Chalkhorn quietly chalks a little “Hmm” on her horn.',
  'On Wednesday: sherbet, sugar, salt. This time {name} is watching very closely. Just before Barnstorm falls, he looks left, he looks right, and he WINKS. SPLASH. Fizz. Light. “Barnstorm is doing it on purpose!” whispers {name}.',
  'Back home, {name} and Granny Chalkhorn try a bucket test. What gets heavier in water? A sugar lump melts away to nothing. A pebble stays exactly the same. But a sponge drinks and drinks and drinks, and gets very, very HEAVY.',
  'On Thursday, Granny packs a brand-new load. On goes a sponge. Barnstorm sniffs it suspiciously, then smiles a big toothy smile. “Ooh. Very light,” he says, and for once in his life he doesn’t sing a single woe.',
  'On goes a fluffy pillow. A fluffy pillow and a sponge! Barnstorm grins. “Light as a cloud,” he hums, swishing his tail. Granny Chalkhorn just smiles, and chalks one more little word on her horn. It says “Ha.”',
  'On goes a woolly rug. A woolly rug, a fluffy pillow and a sponge! Barnstorm trots down to the brook, humming a happy tune and fluffing his frilly collar. He knows exactly what he’s going to do.',
  'At the brook, Barnstorm looks left. He looks right. He winks. Then he does his grandest, slowest, most dramatic faint ever, with one hoof pressed to his forehead. “Oh, I faaaall!” SPLOOSH!',
  'Glug, glug, glug. The sponge drinks. The pillow drinks. The rug drinks up half the brook. Now the load is as heavy as a hippo! Barnstorm can’t even get up. “Oh woe,” he groans, in a tiny voice. “A REAL woe this time.”',
  'Bit by bit, they squeeze everything out. “Sorry, Granny. It was a trick,” says Barnstorm. “The same trick doesn’t always work twice, dear,” says Granny Chalkhorn. “Next time, just tell me when it’s too heavy. We’ll make two trips.”',
  'On Friday, Barnstorm carries a dry rug, a dry pillow, a dry sponge… and then a duck lands on top! “Too heavy, please!” says Barnstorm, honestly. Wobble, wobble, TOPPLE! Everything tumbles onto {name}, duck and all. “Oh JOY!” sings Barnstorm.',
];

export default {
  id: 'barnstorm-fetlock-falls-in-the-brook-on-purpose',
  title: 'Barnstorm Fetlock Falls in the Brook (On Purpose)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'cumulative',
  touches: ['pile-up', 'shout-along', 'ask-why'],
  source: {
    tale: 'The Salt Merchant and His Ass',
    origin: 'Aesop’s Fables (Townsend no. 57)',
  },
  blurb:
    'Barnstorm Fetlock, a donkey who sings “Oh woe!” about everything, discovers that a fall in Fizzleford Brook melts his salty, sugary, sherbety load away. So he keeps falling in. On purpose. Until {name} and Granny Chalkhorn try a little bucket test.',
  lesson:
    'The same trick doesn’t always work twice, so it’s better to be honest and just ask for help.',
  artStyle:
    'Bright, chunky gouache with chalky pastel texture and visible brush marks on toned blue-grey paper, like a sunny storybook painted on a chalkboard: Tumbleweed Lane winds down a hill to Fizzleford Brook, a shallow, sparkly stream with a slippery green stepping stone, and on the far bank the Moon Market, a row of striped stalls under a big pale daytime moon with crater freckles. Palette of sky blue, lemon yellow, bubblegum pink, mint and warm brown, with fizzy pink-and-yellow bubbles whenever the sherbet melts. Barnstorm Fetlock is a tall, skinny, mouse-grey donkey with a pale muzzle, very long expressive ears, big dramatic eyelashes and a frilly white collar like an opera singer, who sings with his chin up and eyes closed; his winks are big and obvious to the reader. Granny Chalkhorn is a small white goat with a short beard, a patchwork apron with a stub of chalk in the pocket and two curly horns covered in neat white chalk writing (salt, sugar, sherbet, then Hmm, then Ha). The loads are bulging cloth sacks labelled SALT, SUGAR and SHERBET, and later a yellow sponge, a fluffy pink pillow and a striped woolly rug, which turn dark and drippy when soaked. A white duck appears on the last page. Funny, sunny and bouncy.',
  scenes: [
    'Granny Chalkhorn with chalk writing on her horns, Barnstorm in his frilly collar, and the child setting off down Tumbleweed Lane toward the Moon Market.',
    'A sack of SALT going onto Barnstorm’s back; Barnstorm singing “Oh woe!” with his chin up.',
    'A sack of SUGAR added; Barnstorm singing louder with eyes shut.',
    'A sack of SHERBET added, three sacks wobbling; a bird on the fence covering its ears.',
    'Barnstorm tripping on a slippery green stone in Fizzleford Brook with eyes shut; a huge splash.',
    'Pink-and-yellow fizzy bubbles rising from the brook; Barnstorm standing up with flat, empty sacks, beaming.',
    'Barnstorm doing a grand opera faint into the brook; Granny writing “Hmm” on her horn.',
    'Barnstorm giving a big, obvious wink mid-fall; the child pointing and whispering.',
    'The child and Granny around a bucket: a melting sugar lump, a pebble, and a heavy dripping sponge.',
    'A yellow sponge on Barnstorm’s back; Barnstorm sniffing it, delighted.',
    'A pink pillow on top of the sponge; Granny smiling and chalking a new word.',
    'A striped rug on top; Barnstorm trotting down the hill, humming, with a cheeky look.',
    'Barnstorm winking then fainting dramatically, hoof to forehead; a giant SPLOOSH.',
    'Barnstorm flat in the brook under a dark, dripping, enormous soggy load; water glugging; his ears drooping.',
    'Everyone squeezing water out of the sponge, pillow and rug; Barnstorm looking sorry; Granny patting his nose.',
    'A dry load on Barnstorm with a duck landing on top; the pile toppling gently onto the laughing child.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 8,
      ask: 'Barnstorm winked before falling in! What should {name} do: tell Granny Chalkhorn, or ask Barnstorm about the wink?',
      options: [
        {
          icon: '🐐',
          label: 'Tell Granny',
          line: '{name} whispers all about the wink to Granny Chalkhorn.',
        },
        {
          icon: '😉',
          label: 'Ask about the wink',
          line: '“Barnstorm, why did you wink?” asks {name}. Barnstorm just hums.',
        },
      ],
    },
    {
      afterPage: 14,
      ask: 'Barnstorm is stuck under a soggy load. How should {name} help: squeeze the sponge, or roll up the rug?',
      options: [
        {
          icon: '🧽',
          label: 'Squeeze the sponge',
          line: '{name} squeezes the sponge. SPLOOSH goes the water.',
        },
        {
          icon: '🧶',
          label: 'Roll up the rug',
          line: '{name} rolls up the soggy rug. Drip, drip, drip.',
        },
      ],
    },
  ],
} satisfies StarterStory;
