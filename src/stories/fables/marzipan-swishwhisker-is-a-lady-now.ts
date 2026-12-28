import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Marzipan. Plink.',
  'Mr. Doughty. Plink.',
  'NO CATS. Sigh.',
  'Wish, {name}!',
  'One wish. Ting!',
  'A lady. Hmm.',
  'Good buns. Plink.',
  'A mouse!',
  'Calm… calm…',
  'POUNCE! Fwump!',
  'Mice, {name}?',
  'ONE CAT. Yes.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Marzipan. She’s a cat at a bakery. She likes to push things off the table. Plink! Down goes a spoon.',
  'Mr. Doughty bakes the buns. Marzipan loves him. She pushes a cup for him. Plink! “Oh. Thank you,” he says.',
  'There’s a sign. It says NO CATS IN THE KITCHEN. So Marzipan can’t be with him. Sigh.',
  '{name} comes to get a bun. “See the weathervane on the roof? It turns in the wind. It has a star you can wish on!” Ooh!',
  'They climb up to the star. Marzipan wants to go in the kitchen. “One… wish,” says the star. Ting!',
  'Look! Now Marzipan is a lady, not a cat! So she can go in the kitchen.',
  '“A new baker!” says Mr. Doughty. She bakes very good buns. She does NOT push the cup. Well… Plink!',
  '“Is she still a cat inside?” thinks the star. So it sends a mouse into the kitchen to find out!',
  'Marzipan sees the mouse. She stays calm. Very, very calm. Ladies don’t run after mice.',
  'POUNCE! She can’t help it! Fwump! Flour goes everywhere. Now she’s a cat again.',
  '“Do you have a lot of mice?” asks {name}. “Yes! They eat my buns every night!” says Mr. Doughty. A cat could help!',
  'Now the sign says ONE CAT IN THE KITCHEN. That’s Marzipan! She pushes a bun. {name} catches it.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Marzipan Swishwhisker. She is a cat at the bakery on Moonbeam Row. A spoon falls off the counter. Plink.',
  'This is Mr. Doughty, the baker. Marzipan loves him. She gives him a present. Plink. “Oh,” he says. “Thank you.”',
  'The kitchen door has a sign. NO CATS IN THE KITCHEN. Marzipan sits by the door all day.',
  '{name} comes for a bun. “Wish on the Wishing Star,” says {name}. “It grants wishes on Tuesdays.” It is Tuesday.',
  'The Wishing Star sits on the weathervane. It is small and very slow. “One… wish… please.” Ting!',
  'Now Marzipan is a lady baker, with an apron and a headscarf. Nothing about her is a cat. Nothing.',
  '“A new baker! Splendid!” says Mr. Doughty. Her buns are very good. She does not push the cup. Plink.',
  'The Wishing Star wonders, “Is she a lady all the way through?” It sends Crumbkin the mouse into the kitchen.',
  'Marzipan is calm. She is very calm. Ladies do not chase mice. She is very, very calm.',
  'POUNCE! Fwump! Flour everywhere. Crumbkin waves from his hole. In the flour sack sits a cat. “Ah,” says the star.',
  '{name} asks, “Mr. Doughty, do you have mice?” “Hundreds,” he says. “They nibble my buns every night.”',
  'Now the sign says ONE CAT IN THE KITCHEN. Marzipan is the best cat in it. A bun falls. {name} catches it.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Marzipan Swishwhisker, a ginger cat with one white sock and a question-mark tail. She lives at the bakery on Moonbeam Row. A spoon falls off the counter. Plink.',
  'This is Mr. Doughty, the baker. He has flour in his eyebrows. Marzipan loves him very much. She brings him a present. Plink. “Oh,” he says. “Thank you.”',
  'The kitchen door has a sign. NO CATS IN THE KITCHEN. Marzipan sits by the door and looks at it all day. A cup falls. She was nowhere near it.',
  '{name} comes in for a cinnamon bun. “Wish on the Wishing Star,” {name} says. “It grants one wish on Tuesdays.” Marzipan looks at the calendar. It is Tuesday.',
  'The Wishing Star sits on the bakery weathervane. It is very small and very, very slow. “One… wish… please.” Marzipan wishes to be a lady baker. Ting!',
  'Now Marzipan is a lady baker, with a flowery apron and a headscarf. She stands on two feet. Nothing about her is a cat. Nothing at all.',
  '“A new baker! Splendid!” says Mr. Doughty. “Come into the kitchen.” Her buns are very, very good. She does not push the cup off the table. Plink.',
  'The Wishing Star wonders. “Is she a lady… all the way through?” So it sends Crumbkin the mouse, crumb on his nose, trotting across the kitchen floor.',
  'Marzipan is calm. She is very calm. She keeps kneading. Lady bakers do not chase mice. She is very, very, very calm. Her tail is not twitching.',
  'POUNCE! FWUMP! Flour everywhere. Crumbkin is safe in his hole, waving. In the flour sack sits a small, floury cat. “Ah,” says the Wishing Star, very slowly.',
  'Mr. Doughty stares. {name} asks, “Mr. Doughty, do you have mice?” “Hundreds,” he says. “They nibble my buns every night. Nobody can catch them.”',
  'Mr. Doughty fixes the sign. ONE CAT IN THE KITCHEN. Now Marzipan works in the kitchen as a cat. The mice moved to the cheese shop. A bun falls. {name} catches it.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Marzipan Swishwhisker, a ginger cat with one white sock and a question-mark tail. She lives at the Doughty Bakery on Moonbeam Row. A spoon falls off the counter. Plink. She did not do that.',
  'This is Mr. Kneadley Doughty, the baker. He has flour in his eyebrows and hums to his dough. Marzipan loves him very much. Every morning she brings him a present. Plink. “Oh,” he says. “Thank you.”',
  'The kitchen door has a sign. NO CATS IN THE KITCHEN. Marzipan sits by the door and stares at it, all morning and all afternoon. A cup falls off a shelf. She was nowhere near it.',
  '{name} comes in for a cinnamon bun and reads the sign. “Wish on the Wishing Star,” {name} says. “It grants one wish, but only on Tuesdays.” Marzipan looks at the calendar. It is Tuesday.',
  'The Wishing Star sits on the bakery weathervane. It is very small and says everything very, very slowly. “One… wish… please.” Marzipan wishes to be a lady baker, so she can go in the kitchen. Ting!',
  'Now Marzipan is a lady baker, with a flowery apron and a neat headscarf. She stands on two feet. Nothing about her is a cat. Nothing at all. Nobody needs to look closely.',
  '“A new baker! Splendid!” says Mr. Doughty. “Do come into the kitchen.” Her buns are golden and squashy and very, very good. She does not push the cup off the table. Plink.',
  'The Wishing Star wonders. “Is she a lady… all the way through… or just on the outside?” So it sends Crumbkin the mouse, crumb on his nose, trotting across the kitchen floor.',
  'Marzipan is calm. She is very calm. She keeps kneading her dough. Lady bakers definitely do not chase mice. She is very, very calm. Her tail is not twitching at all.',
  'POUNCE! FWUMP! Flour everywhere. Crumbkin is safe in his hole, waving cheerfully. In the flour sack sits a small, floury cat. “Ah,” says the Wishing Star, very slowly. “I thought so.”',
  'Mr. Doughty stares at the floury cat. Then {name} asks a question. “Mr. Doughty, do you have mice?” “Hundreds,” he says. “They nibble my buns every night, and nobody can catch them.”',
  'Mr. Doughty fixes the sign with chalk. ONE CAT IN THE KITCHEN. Now Marzipan works in the kitchen, as a cat, and she is the best at it. The mice moved to the cheese shop. A bun falls. {name} catches it.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Marzipan Swishwhisker, a ginger cat with one white sock and a tail that curls like a question mark. She lives at the Doughty Bakery on Moonbeam Row. A spoon falls off the counter. Plink. She did not do that.',
  'This is Mr. Kneadley Doughty, the baker. He has flour in his eyebrows, and he hums to his dough so it rises happily. Marzipan loves him very much. Every morning she brings him a present. Plink. “Oh,” he says. “Thank you.”',
  'The kitchen door has a sign. NO CATS IN THE KITCHEN. Marzipan sits by the door and stares at it, all morning and all afternoon, without blinking. A cup falls off a shelf. She was nowhere near it.',
  '{name} comes in for a cinnamon bun and reads the sign too. “You could wish on the Wishing Star,” {name} says. “It grants one wish, but only on Tuesdays.” Marzipan looks slowly at the calendar. It is Tuesday. Of course.',
  'The Wishing Star sits on the bakery weathervane. It is very small and says everything very slowly, like honey dripping off a spoon. “One… wish… please.” Marzipan wishes to be a lady baker, so she can go into the kitchen. Ting!',
  'Now Marzipan is a lady baker, with a flowery apron and a neat headscarf, and she stands on two feet, quite tall. Nothing about her is a cat. Nothing at all. Not one single thing. Nobody needs to look closely.',
  '“A new baker! Splendid!” says Mr. Doughty. “Do come into the kitchen.” Her buns are golden and squashy, with sticky tops, and very, very good. She does not push the cup off the table. Plink. Mr. Doughty does not notice.',
  'Up on the weathervane, the Wishing Star wonders. “Is she a lady… all the way through… or only on the outside?” So it sends Crumbkin the mouse, a crumb stuck to his nose, trotting right across the kitchen floor.',
  'Marzipan is calm. She is very calm. She keeps kneading her dough, nice and slowly. Lady bakers definitely do not chase mice. She is extremely calm. Her tail is not twitching. Her whiskers are perfectly still.',
  'POUNCE! FWUMP! Flour everywhere, like a snowstorm. Crumbkin is safe in his hole, waving cheerfully. In the flour sack sits a small, floury cat. “Ah,” says the Wishing Star, very slowly. “I thought so. The inside always pops out.”',
  'Mr. Doughty stares at the floury cat. Everybody is very quiet. Then {name} asks a question. “Mr. Doughty, do you have mice?” “Hundreds,” he says. “They nibble my buns every night, and nobody can catch them.”',
  'Mr. Doughty fixes the sign with chalk. ONE CAT IN THE KITCHEN. Now Marzipan works in the kitchen, as herself, and she is the best at it. The mice moved next door to the cheese shop, which they prefer. A bun falls. {name} catches it.',
];

export default {
  id: 'marzipan-swishwhisker-is-a-lady-now',
  title: 'Marzipan Swishwhisker Is a Lady Now (Nothing to See Here)',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'deadpan',
  touches: ['grumpy-heart', 'oops-to-wow'],
  source: { tale: 'The Cat and Venus', origin: "Aesop's Fables (Townsend no. 303)" },
  blurb:
    'Marzipan the cat is not allowed in the bakery kitchen, so she wishes to be a lady baker. She is a lady now. Nothing about her is a cat. (Please ignore the tail.) Then a mouse walks in, and {name} asks the question that changes the sign.',
  lesson:
    'You can change how you look on the outside, but the real you always pops out, so it’s best to be you.',
  artStyle:
    'Dry, deadpan picture-book art in flat gouache with soft pencil lines and lots of calm empty space, so the jokes sit quietly in the corners: a narrow old bakery on Moonbeam Row with a striped awning, a big round moon over the rooftops even by day, a tin weathervane shaped like a loaf, and a chalkboard sign on the kitchen door. Palette of warm crust browns, butter yellow, flour white and dusky blue. Marzipan Swishwhisker is a round ginger cat with one white front sock, half-closed unimpressed eyes and a long tail that curls at the tip like a question mark; as a lady baker she is tall and ginger-haired in a flowery apron and a green headscarf, but her ginger cat ears poke through the scarf, long whiskers stick out of her cheeks, her one white sock is a white glove, and the question-mark tail curls out from under the apron on every page. Mr. Kneadley Doughty is a tall, gentle, round-shouldered baker with flour on his bushy eyebrows and a blue-striped apron. The Wishing Star is a tiny, pale yellow star with sleepy half-moon eyes, sitting on the weathervane. Crumbkin is a small brown mouse with a bun crumb on his nose. Every page has one object falling off a counter with a tiny “plink”.',
  scenes: [
    'The bakery counter: Marzipan the ginger cat staring straight at the reader while her white-socked paw nudges a spoon off the edge.',
    'Mr. Doughty kneading dough with flour on his eyebrows; Marzipan proudly beside a cup she has just pushed onto the floor.',
    'Marzipan sitting before the kitchen door and its sign, NO CATS IN THE KITCHEN; behind her, a cup tipping off a shelf right next to her tail.',
    'The child at the counter with a cinnamon bun, pointing up at the weathervane; a calendar on the wall says TUESDAY.',
    'The bakery rooftop under the big moon: the tiny sleepy Wishing Star on the loaf-shaped weathervane, Marzipan looking up, a small “ting” of light.',
    'Lady Marzipan in her flowery apron and headscarf, posing; her cat ears, whiskers and question-mark tail are completely obvious.',
    'Lady Marzipan proudly holding a tray of golden buns while her elbow pushes a cup off the table; Mr. Doughty beaming at the buns.',
    'The Wishing Star peeking down; Crumbkin the mouse, crumb on his nose, trotting across the kitchen tiles past Lady Marzipan.',
    'Lady Marzipan kneading with a very calm face while her tail is a tight, quivering question mark and her eyes follow the mouse sideways; the child calling out.',
    'A cloud of flour: Crumbkin waving from his hole, and a small floury cat sitting in the flour sack with an apron floating down onto her head.',
    'Mr. Doughty staring at the floury cat; the child asking the question; in the corner, a row of tiny nibbled buns and mouse footprints.',
    'The sign now reads ONE CAT IN THE KITCHEN; Marzipan the cat on her own stool in the kitchen; mice carrying a suitcase into the cheese shop next door; the child catching a falling bun.',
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
      ask: 'How should {name} and Marzipan get up to the weathervane: the attic stairs, or the bakery ladder?',
      options: [
        {
          icon: '🏠',
          label: 'The attic stairs',
          line: '{name} and Marzipan tiptoe up to the attic window.',
        },
        {
          icon: '🪜',
          label: 'The bakery ladder',
          line: 'Mr. Doughty holds the ladder. {name} and Marzipan go up.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} whisper to Lady Marzipan: “Stay calm!” or “Think lady thoughts!”?',
      options: [
        {
          icon: '🧘',
          label: 'Stay calm!',
          line: '“Stay calm, Marzipan,” whispers {name}.',
        },
        {
          icon: '🎀',
          label: 'Think lady thoughts!',
          line: '“Think lady thoughts,” whispers {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
