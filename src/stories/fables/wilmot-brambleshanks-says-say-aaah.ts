import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Wilmot plants a seed. Doctor now!',
  'Monday: one hen. In a pot!',
  'Tuesday: two geese. Sunshine!',
  'Wednesday: three pigs. Mud!',
  'Thursday: four sheep. Snip, snip!',
  'Friday! Uh-oh, {name}!',
  '“Ow! A thorn!”',
  'Tickle… tickle… HEE-HAW!',
  'SPLOOSH!',
  '“I’m a gardener!”',
  'Saturday: BIG marrow!',
  'Sorry, hen. Sorry, sheep.',
  'Sunday: the fair! Push!',
  'Biggest marrow! Hooray!',
  'Monday: gardener again!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Wilmot is a wolf who grows plants. He puts a big seed in the ground. Then he tells {name}, “Now I’ll be a doctor!”',
  'On Monday, a hen comes. She has the hiccups. “I’ll plant you in a pot!” says Wilmot. That’s for plants, not hens!',
  'On Tuesday, two geese come. It hurts when they talk. “Stand in the sun and grow!” says Wilmot.',
  'On Wednesday, three pigs come. Their tummies hurt. “Roll in the dirt!” says Wilmot. That doesn’t help.',
  'On Thursday, four itchy sheep come. Snip, snip! Wilmot cuts their wool into funny shapes: a duck, a teapot and a rocket!',
  'On Friday, here come {name} and Matilda the donkey. They have five apple pies to sell. And here comes Wilmot!',
  '“He’ll want my pies!” Matilda whispers. So she plays a trick. “Ow! There’s something sharp in my foot!”',
  'Wilmot looks for it with a feather. Tickle, tickle! It tickles so much that Matilda kicks!',
  'SPLOOSH! Wilmot lands in the pond. Now there’s a big leaf on his head!',
  '“There was nothing in your foot!” he says. “No,” says Matilda. “I’m sorry,” he says. “I’m not a doctor. I just grow plants.”',
  'On Saturday, {name} finds the plant from Wilmot’s seed. It’s a marrow, a big green vegetable. It’s HUGE! “Let’s take it to the fair!”',
  'Wilmot says sorry to everyone. He helps the hen get out of the pot. He gives them all a vegetable.',
  'On Sunday, it’s the fair. Everyone helps to get the big marrow there. Push, push!',
  'It wins! It’s the biggest marrow on the moon! Matilda gives Wilmot a pie after all.',
  'And on Monday? Now Wilmot just grows plants. That’s what he’s best at!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Wilmot Brambleshanks is the best gardener on Radish Row. On Sunday he plants one marrow seed. Then: “I’ll be a doctor!”',
  'On Monday, one hen comes with hiccups. Wilmot listens with his hosepipe. “Plant her in a pot. Water twice a day.”',
  'On Tuesday, two geese come with sore throats. “Stand in the sunshine and grow towards the light,” says Wilmot.',
  'On Wednesday, three pigs come with tummy aches. “Roll in lovely compost,” says Wilmot. The pigs love it. Tummies still ache.',
  'On Thursday, four sheep come with itchy wool. Snip, snip! Wilmot clips them like hedges: a duck, a teapot…',
  'On Friday, Matilda the donkey and {name} carry five apple turnovers to sell. Here comes Doctor Wilmot!',
  '“He’ll want my turnovers as payment,” whispers Matilda. So she limps. “Oh, Doctor! A thorn in my back hoof!”',
  'Wilmot peers closer with his feather duster. Tickle, tickle. Matilda is very ticklish! HEE-HAW! Her hoof flicks!',
  'Wilmot flies backwards and lands SPLOOSH in the duck pond, with a lily pad on his head.',
  '“There was no thorn, was there?” he drips. “No,” says Matilda. “Serves me right. I’m a gardener, not a doctor.”',
  'On Saturday, {name} peeks over Wilmot’s fence. The marrow is as big as a wheelbarrow! It kept growing all week.',
  'Wilmot takes off his doctor coat. He says sorry to all his patients and gives each one a vegetable. Out pops the hen.',
  'On Sunday, Matilda pulls, and everyone pushes, and the giant marrow rumbles all the way to the fair.',
  'Biggest Marrow on the Moon! The real doctor, Dr Sorrelwyn, asks for gardening help. Matilda gives Wilmot a turnover.',
  'Seven days, four sheep, three pigs, two geese, one hen and one huge marrow. On Monday, Wilmot was a gardener again.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Wilmot Brambleshanks is the best gardener on Radish Row. He talks to his vegetables. On Sunday he plants one marrow seed. Then he sees Dr Sorrelwyn’s shiny badge. “I’ll be a doctor!”',
  'On Monday, one hen comes with hiccups. Wilmot listens with a hosepipe and a funnel. “Hmm. Not enough sunshine. Plant her in a pot. Water twice a day.” Hic!',
  'On Tuesday, two geese come with sore throats. Wilmot taps their necks. “Stand in the sunshine,” he says, “and grow towards the light.” The geese lean. Honk.',
  'On Wednesday, three pigs come with tummy aches. “What you need,” says Wilmot, “is lovely compost. Roll in it.” The pigs love it. Their tummies still ache.',
  'On Thursday, four sheep come with itchy wool. Snip, snip, snip! Wilmot clips them just like his hedges: one duck, one teapot, one rocket, and one… you choose.',
  'On Friday, Matilda Clopsworth the donkey and {name} are carrying five apple turnovers down Radish Row. And here comes Doctor Wilmot, swinging his hosepipe.',
  '“He’ll want my turnovers as payment,” whispers Matilda. So she thinks fast, and limps. “Oh, Doctor! I have a terrible thorn in my back hoof! Do look closely.”',
  'Wilmot kneels down and peers closer with his feather duster. Tickle, tickle. But Matilda is the most ticklish donkey on Radish Row! HEE-HAW! Her hoof flicks!',
  'Wilmot flies backwards, over the fence, and lands SPLOOSH in the duck pond. He sits up with a lily pad on his head and a duck looking at him.',
  '“There was no thorn, was there?” he drips. “No,” says Matilda. Wilmot sighs. “Serves me right. I am a gardener. I was only pretending to be a doctor.”',
  'On Saturday, {name} peeks over Wilmot’s garden fence and gasps. The marrow is as big as a wheelbarrow! It kept growing all week, because Wilmot planted it so well.',
  'Wilmot hangs up his doctor coat. He says sorry to all his patients, helps the hen out of her pot, and gives each one a vegetable. Dr Sorrelwyn checks them properly.',
  'On Sunday, it is the fair. Matilda pulls, the geese push, the pigs push and the sheep push, and the giant marrow rumbles all the way down Radish Row.',
  'Biggest Marrow on the Moon! Dr Sorrelwyn asks, “Could you help my herb garden grow?” “Yes!” says Wilmot. And Matilda gives him a turnover, as payment for vegetables.',
  'Seven days. Four sheep, three pigs, two geese, one hen, and one enormous marrow. And on Monday, Wilmot Brambleshanks was a gardener again, the very best one.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Wilmot Brambleshanks is the best gardener on Radish Row. He talks to his vegetables like friends. On Sunday he plants one marrow seed. Then he sees Dr Sorrelwyn’s shiny badge. “Gardening is boring. I’ll be a doctor!”',
  'On Monday, one hen comes with hiccups. Wilmot listens with a stethoscope made of hosepipe and a funnel. “Hmm. Not enough sunshine. Plant her in a pot and water her twice a day.” Hic!',
  'On Tuesday, two geese come with sore throats. Wilmot taps their necks like bean poles. “Stand in the sunshine,” he says, “and grow towards the light.” The geese lean sideways. Honk.',
  'On Wednesday, three pigs come with tummy aches. “What you need,” says Wilmot, “is lovely, crumbly compost. Roll in it.” The pigs think this is wonderful. Their tummies still ache.',
  'On Thursday, four sheep come with itchy wool. Snip, snip, snip! Wilmot clips them exactly like his hedges: one duck, one teapot, one rocket, and the last one… you get to choose.',
  'On Friday, Matilda Clopsworth the donkey and {name} are carrying five warm apple turnovers down Radish Row to sell. And here comes Doctor Wilmot, swinging his hosepipe.',
  '“He’ll want my turnovers as payment,” whispers Matilda. So she thinks fast, and limps. “Oh, Doctor! I have a terrible thorn in my back hoof! Do come and look closely.”',
  'Wilmot kneels down and peers closer with his feather duster. Tickle, tickle, tickle. But Matilda is the most ticklish donkey on the whole moon! HEE-HAW! Her back hoof flicks up!',
  'Wilmot flies backwards, over the fence, and lands SPLOOSH in the middle of the duck pond. He sits up with a lily pad on his head and a duck looking at him very hard.',
  '“There was no thorn at all, was there?” he drips. “No,” says Matilda. Wilmot sighs a big wolfy sigh. “Serves me right. I am a gardener. I was only pretending to be a doctor.”',
  'On Saturday, {name} peeks over Wilmot’s garden fence and gasps. The marrow is as big as a wheelbarrow! It kept growing all week long, because Wilmot had planted it so very well.',
  'Wilmot hangs up his doctor coat. He says sorry to every patient, helps the hen out of her pot, and gives each one his best vegetable. Then Dr Sorrelwyn the badger checks them all properly.',
  'On Sunday, it is the fair. Matilda pulls, the geese push, the pigs push, and the hedge-shaped sheep push, and the giant marrow rumbles all the way down Radish Row.',
  'Biggest Marrow on the Moon! Then Dr Sorrelwyn whispers, “My herb garden won’t grow. Could you help?” “Yes!” says Wilmot. And Matilda gives him a turnover, as payment for vegetables.',
  'Seven days. Four sheep, three pigs, two geese, one hen, and one enormous marrow. And on Monday morning, Wilmot Brambleshanks was a gardener again, the very best one on the moon.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Wilmot Brambleshanks is the best gardener on Radish Row. He has muddy knees and talks to his vegetables like old friends. On Sunday he plants one marrow seed. Then he spots Dr Sorrelwyn’s shiny badge. “Gardening is boring,” he says. “I’ll be a doctor!”',
  'On Monday, one hen comes with hiccups. Wilmot listens with a stethoscope made of hosepipe and a funnel. “Hmm. Not enough sunshine,” he says. “Plant her in a nice pot and water her twice a day.” Hic!',
  'On Tuesday, two geese come with sore throats. Wilmot taps their long necks like bean poles. “Stand in the sunshine,” he says, “and grow towards the light.” The geese lean sideways, very confused. Honk.',
  'On Wednesday, three pigs come with tummy aches. “What you need,” says Wilmot, “is lovely, crumbly compost. Roll about in it.” The pigs think this is the best medicine ever. Their tummies still ache.',
  'On Thursday, four sheep come with itchy wool. Snip, snip, snip! Wilmot trims them exactly like his hedges: one duck, one teapot, one rocket, and the fourth one… well, you get to choose.',
  'On Friday, Matilda Clopsworth the donkey and {name} are carrying five warm apple turnovers down Radish Row, to sell at Sunday’s fair. And here comes Doctor Wilmot, swinging his hosepipe and humming.',
  '“He’ll want my turnovers as payment,” whispers Matilda. So she thinks fast, and starts to limp. “Oh, Doctor! I have a terrible thorn in my back hoof! Do come and look very, very closely.”',
  'Wilmot kneels down and peers closer, poking with his feather duster. Tickle, tickle, tickle. But Matilda is the most ticklish donkey on the whole moon! HEE-HAW! Her back hoof flicks straight up!',
  'Wilmot flies backwards, over the fence, and lands SPLOOSH in the middle of the duck pond. He sits up slowly, with a lily pad on his head and a duck staring at him very hard indeed.',
  '“There was no thorn at all, was there?” he drips. “No,” says Matilda kindly. Wilmot sighs a big wolfy sigh. “Serves me right. I am a gardener. I was only pretending to be a doctor.”',
  'On Saturday, {name} peeks over Wilmot’s garden fence and gasps. The marrow is as big as a wheelbarrow! It has been growing all week long, quietly, because Wilmot planted it so very well.',
  'Wilmot hangs up his doctor coat for good. He says sorry to every patient, helps the hen out of her pot, and gives each one his very best vegetable. Then Dr Sorrelwyn the badger checks them all properly.',
  'On Sunday, it is the fair. Matilda pulls, the geese push, the pigs push, the hedge-shaped sheep push, and the gigantic marrow rumbles and wobbles all the way down Radish Row.',
  'Biggest Marrow on the Moon! Then Dr Sorrelwyn whispers, “My herb garden simply won’t grow. Could you help?” “Yes!” says Wilmot, glowing. And Matilda gives him a turnover, as payment for vegetables.',
  'So: seven days. Four sheep, three pigs, two geese, one hen, and one enormous marrow. And on Monday morning, Wilmot Brambleshanks was a gardener again, the very best one on the whole moon.',
];

export default {
  id: 'wilmot-brambleshanks-says-say-aaah',
  title: 'Wilmot Brambleshanks Says “Say Aaah!” (He Grows Marrows)',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'counting-days',
  touches: ['counting-along', 'oops-to-wow'],
  source: {
    tale: 'The Ass and the Wolf',
    origin: 'Aesop’s Fables (Townsend no. 218)',
  },
  blurb:
    'Wilmot the wolf is the best gardener on Radish Row, so naturally he decides to be a doctor. One hen in a pot, two leaning geese and four hedge-shaped sheep later, a very ticklish donkey teaches him otherwise. Meanwhile, {name} keeps an eye on the marrow he forgot.',
  lesson:
    'Be proud of what you are good at. Pretending to be something you’re not ends with a splash.',
  artStyle:
    'Sunny, textured gouache with chunky shapes and crayon-scratched details, like a seed-packet painting come to life, with a little day-of-the-week label painted on a wooden garden sign in a corner of every page. Palette: carrot orange, cabbage green, soil brown, sky turquoise and turnover gold. Radish Row is a curving lane of vegetable gardens on a small, round moon with the curve of its edge visible and a big striped planet in the sky; Wilmot’s garden has tidy rows, a bean-pole wigwam, a compost heap, a picket fence and, in one corner, a marrow that grows bigger on every page (plum, apple, melon, pumpkin, wheelbarrow, cart) while nobody looks at it. Wilmot Brambleshanks is a tall, lanky, friendly grey wolf with muddy knees, a long soft snout, a tuft of fur on his head that sticks up like a carrot top, and from Monday a white tablecloth tied on as a doctor’s coat, a stethoscope made of a green garden hosepipe with a tin funnel on the end and a feather duster in his pocket. Matilda Clopsworth is a stocky, cream-and-brown donkey with a fluffy forelock, a blue spotted neckerchief, long expressive ears and a wicker basket of five golden apple turnovers. The hen is speckled and hiccupping; the geese are white with orange beaks; the pigs are pink and muddy; the four sheep end up clipped into a duck, a teapot, a rocket and a fourth mystery shape. Dr Sorrelwyn is a neat, kind badger with a real brass badge and a leather bag. The child carries the turnover basket. Cheerful, busy and funny, nothing scary: Wilmot is eager and silly, never fierce.',
  scenes: [
    'Sunday: Wilmot the lanky grey wolf planting one marrow seed with muddy knees, chatting to his cabbages; over the fence, Dr Sorrelwyn the badger walking past with a shiny brass badge that Wilmot stares at.',
    'Monday: Wilmot in a tablecloth coat listening to a hiccupping hen with his hosepipe-and-funnel stethoscope; the hen sitting in a flowerpot; in the corner the marrow is the size of a plum.',
    'Tuesday: two white geese standing in the sunshine leaning sideways towards the light; Wilmot nodding wisely; the marrow is the size of an apple.',
    'Wednesday: three pink pigs rolling joyfully in the compost heap, still holding their tummies; Wilmot taking notes on a seed packet; the marrow is the size of a melon.',
    'Thursday: Wilmot snipping four sheep into hedge shapes: a duck, a teapot, a rocket and a fourth sheep still fluffy and waiting; the marrow is the size of a pumpkin.',
    'Friday: Matilda the donkey and the child walking down Radish Row with a basket of five apple turnovers; Wilmot coming the other way, swinging his hosepipe.',
    'Matilda limping dramatically, holding up a back hoof, a crafty glint in her eye; Wilmot rushing over, delighted to have a patient.',
    'Wilmot kneeling and tickling Matilda’s hoof with his feather duster; Matilda bursting into a giant HEE-HAW giggle, her back hoof flicking up.',
    'SPLOOSH: Wilmot landing in the duck pond, lily pad on his head, a duck staring at him; the turnovers safe in the child’s basket.',
    'Wilmot dripping and sheepish by the pond, tablecloth coat soggy; Matilda patting him kindly on the shoulder.',
    'Saturday: the child peeking over the picket fence, eyes huge, at a marrow as big as a wheelbarrow.',
    'Wilmot hanging up the soggy tablecloth coat, helping the hen out of her flowerpot and handing out carrots and cabbages to the geese, pigs and hedge-shaped sheep; Dr Sorrelwyn checking them with a real stethoscope.',
    'Sunday: Matilda pulling a cart with the gigantic marrow while the geese, pigs, sheep, the child and Wilmot push it down Radish Row toward the fair flags.',
    'The fair: a big rosette on the marrow saying Biggest Marrow on the Moon; Dr Sorrelwyn whispering to Wilmot; Matilda handing him a golden turnover.',
    'Monday morning: Wilmot back in his garden with muddy knees, Dr Sorrelwyn’s herb pots in a row; a counting border of seven days, four sheep, three pigs, two geese, one hen and one marrow.',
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
      ask: 'What shape should Wilmot clip the fourth sheep into, {name}: a teapot, or a castle?',
      options: [
        {
          icon: '🫖',
          label: 'Another teapot',
          line: '{name} picks a teapot. Snip, snip! Now there are two.',
        },
        {
          icon: '🏰',
          label: 'A castle',
          line: '{name} picks a castle. Snip, snip! A woolly castle!',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'The marrow is enormous! How should {name} help get it to the fair: tie on a rope, or give it a big push?',
      options: [
        {
          icon: '🪢',
          label: 'Tie on a rope',
          line: '{name} ties a rope to the marrow cart.',
        },
        {
          icon: '💪',
          label: 'Give a big push',
          line: '{name} gives the marrow a big push.',
        },
      ],
    },
  ],
} satisfies StarterStory;
