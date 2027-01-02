import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Baking day, {name}!',
  'Fizzy powder. Sprinkle!',
  'Up, up… CRASH!',
  'Roll, roll, sticky!',
  'Chase it!',
  'Down the hill!',
  'A tiny candle!',
  'Whoooosh!',
  'Poof! Little cupcakes!',
  'Yum! A tie!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'The town is having a baking contest! Dream the bunny wants to make the biggest cupcake ever. {name}, Lumi the fox and Luna the wolf pup come to help.',
  'Dream finds an old bottle of fizzy powder. It makes cakes grow. “I’ll put in just a little,” she says. Oops! It all falls in!',
  'They put the cupcake in the oven. It grows and grows and GROWS! CRASH! It goes right up through the roof!',
  'The cupcake rolls out the door and down the street. It’s so sticky! Everything it touches sticks to it. Even Lumi’s hat!',
  'The friends run after it. “Stop, cupcake!” But it doesn’t stop. It just gets bigger and bigger.',
  'Oh no! Now it’s at the top of a hill. It rolls down, faster and faster. It’s going to hit the fountain!',
  '{name} runs next to the cupcake. {name} sees a little candle on top of it. The candle is still burning!',
  '“The powder grows when it’s warm!” says Dream. “The candle makes the cupcake grow!” So {name} takes a big breath and blows it out. Whoooosh!',
  'Now the cupcake isn’t warm, so it stops growing. Poof! It falls apart into lots and lots of little cupcakes!',
  'Who won the contest? “That cupcake was bigger than a house! We can’t pick,” say the judges. “You all win!” And everyone gets a cupcake. Yum!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s the Great Town Bake-Off! Dream the bunny wants to make the most amazing cupcake ever, and {name}, Lumi the fox and Luna the wolf pup come to help.',
  'In go flour, sugar, chocolate, strawberries and marshmallows. Then Dream finds a sparkly old bottle at the back of the cupboard. Fizzy Baking Powder! Just one sprinkle… oops, the whole bottle.',
  'In the oven, the cupcake rises. And rises. And RISES. CRASH! It bursts right through the bakery roof, a giant pink mountain of frosting with a cherry on top!',
  'Then it wobbles out of the door and rolls down the street. It isn’t hungry. It’s just very sticky! It picks up flowerpots, a bench, a mailbox and Lumi’s hat.',
  'The friends chase after it. Luna holds out a broom. Dream waves a spatula. The cupcake just rolls on, bigger and stickier than ever.',
  'Then it reaches the top of Hill Street and starts to roll faster and faster, straight toward the village fountain!',
  'Running alongside, {name} spots something tiny in the frosting: one little candle, still glowing warm from the oven.',
  'Dream gasps. “The bottle said fizzy powder grows when it’s warm!” {name} takes the biggest breath ever and blows. Whoooosh! The candle goes out.',
  'The giant cupcake stops. It wobbles. Then, poof! It crumbles softly into hundreds of little cupcakes, and frosting covers the whole town square.',
  'The judges scratch their heads. How do you judge a cupcake bigger than a house? “It’s a tie!” they say. And everybody gets a cupcake.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s the day of the Great Town Bake-Off! Dream the bunny ties on an apron with strawberries on it. “I’m going to bake the most amazing cupcake in the whole world,” she says, and {name}, Lumi the fox and Luna the wolf pup roll up their sleeves to help.',
  'In go flour, sugar, chocolate, strawberries and a big handful of marshmallows. Then Dream finds a sparkly old bottle at the very back of the cupboard. It says Fizzy Baking Powder. “Just one tiny sprinkle,” says Dream. Glug, glug, glug. Oops. The whole bottle.',
  'In the oven, the cupcake starts to rise. And rise. And RISE. It squishes against the oven door, then pops it open, then grows up and up until, CRASH, it bursts right through the bakery roof: a giant pink mountain of frosting with a cherry on top!',
  'Then the giant cupcake wobbles out of the door and starts rolling down the street. It isn’t hungry at all. It’s just very, very sticky! Everything it touches gets stuck: flowerpots, a park bench, a red mailbox, and Lumi’s favorite hat.',
  'The friends chase after it. Luna holds out a broom to slow it down, and the broom gets stuck. Dream waves a spatula, and the spatula gets stuck too. The cupcake just rolls on, bigger and stickier than ever.',
  'Then it reaches the top of Hill Street. Uh-oh. It starts to roll faster, and faster, and faster, wobbling and bouncing, straight toward the village fountain in the middle of the square!',
  'Running alongside, puffing hard, {name} spots something tiny poking out of the frosting: one little birthday candle, still glowing warm from the hot oven.',
  'Dream gasps. “I remember now! The bottle said fizzy powder grows when it’s warm!” That little candle is keeping it growing! {name} takes the biggest breath in the whole world and blows. Whoooosh! The candle goes out.',
  'The giant cupcake stops, right at the edge of the fountain. It shivers. It wobbles. Then, poof! It crumbles softly into hundreds and hundreds of little cupcakes, and pink frosting covers the whole town square like snow.',
  'The judges scratch their heads. How do you judge a cupcake that was bigger than a house? “It’s a tie!” they announce. Everybody in town gets a little cupcake, and Lumi’s hat is pink and sprinkly forever.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s the morning of the Great Town Bake-Off, and the whole square smells of butter and sugar. Dream the bunny ties on her apron with strawberries on it. “I’m going to bake the most amazing cupcake in the whole world,” she announces, and {name}, Lumi the fox and Luna the wolf pup roll up their sleeves to help.',
  'In go flour, sugar, melted chocolate, sliced strawberries and a big handful of squishy marshmallows. Then Dream finds a sparkly old bottle at the very back of the cupboard, behind the jam. It says Fizzy Baking Powder in curly letters. “Just one tiny sprinkle,” says Dream. Glug, glug, glug. Oops. The whole bottle.',
  'In the oven, the cupcake starts to rise. And rise. And RISE. It squishes against the glass, pops the oven door open, fills the kitchen and keeps on going until, CRASH, it bursts right through the bakery roof: a giant pink mountain of frosting with a cherry on top the size of a beach ball!',
  'Then the giant cupcake wobbles out of the bakery door and starts rolling down the street. It isn’t hungry at all. It’s just very, very sticky! Everything it touches gets stuck to its frosting: flowerpots, a park bench, a red mailbox, a startled pigeon (who flies off again, sprinkly) and Lumi’s favorite hat.',
  'The friends chase after it as fast as they can. Luna holds out a broom to slow it down, and the broom gets stuck. Dream waves a spatula, and the spatula gets stuck too. The cupcake just rolls on, collecting things, bigger and stickier than ever.',
  'Then it reaches the top of Hill Street. Uh-oh. It starts to roll faster, and faster, and faster, wobbling and bouncing over the cobblestones, heading straight toward the old village fountain in the middle of the square!',
  'Running alongside, puffing hard, {name} looks very carefully at the cupcake and spots something tiny poking out of the frosting: one little birthday candle, still glowing warm and orange from the hot oven.',
  'Dream gasps. “I remember now! The bottle said fizzy powder grows and grows while it’s warm!” That little candle is keeping the whole cupcake growing! {name} takes the biggest breath in the whole wide world and blows. Whoooosh! The candle flickers and goes out.',
  'The giant cupcake stops, right at the very edge of the fountain. It shivers. It wobbles. Then, poof! It crumbles softly into hundreds and hundreds of little cupcakes, and pink frosting drifts down over the whole town square like sugary snow.',
  'The judges scratch their heads. How do you judge a cupcake that was bigger than a house? “It’s a tie!” they finally announce, and everyone cheers. Every single person in town gets a little cupcake, and Lumi’s hat stays pink and sprinkly forever.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s the morning of the Great Town Bake-Off, and the whole square smells of butter, sugar and warm vanilla. Dream the bunny ties on her apron with little strawberries on it. “I’m going to bake the most amazing cupcake in the whole world,” she announces, and {name}, Lumi the fox and Luna the wolf pup roll up their sleeves to help.',
  'In go flour, sugar, melted chocolate, sliced strawberries and a big handful of squishy marshmallows. Then Dream finds a sparkly old bottle at the very back of the cupboard, hiding behind the jam jars. It says Fizzy Baking Powder in curly golden letters. “Just one tiny sprinkle,” says Dream. Glug, glug, glug. Oops. The whole bottle.',
  'In the oven, the cupcake starts to rise. And rise. And RISE. It squishes against the glass, pops the oven door open, fills the kitchen from floor to ceiling and keeps on going until, CRASH, it bursts right through the bakery roof: a giant pink mountain of frosting with a cherry on top the size of a beach ball!',
  'Then the giant cupcake wobbles out of the bakery door and starts rolling down the street. It isn’t hungry at all. It’s just very, very sticky! Everything it touches gets stuck to its frosting: flowerpots, a park bench, a red mailbox, a startled pigeon (who flies off again, covered in sprinkles) and Lumi’s favorite hat.',
  'The friends chase after it as fast as their legs can go. Luna holds out a broom to slow it down, and the broom gets stuck. Dream waves a spatula, and the spatula gets stuck too. The cupcake just rolls on, collecting things like a sticky snowball, bigger and stickier than ever.',
  'Then it reaches the top of Hill Street. Uh-oh. It starts to roll faster, and faster, and faster, wobbling and bouncing over the bumpy cobblestones, with the mailbox spinning round and round, heading straight toward the old village fountain in the middle of the square!',
  'Running alongside, puffing hard, {name} looks very, very carefully at the cupcake and spots something tiny poking out of all that frosting: one little birthday candle, still glowing warm and orange from the hot oven.',
  'Dream gasps. “I remember now! The bottle said fizzy powder grows and grows for as long as it stays warm!” That one little candle is keeping the whole cupcake growing! {name} takes the biggest breath in the whole wide world and blows. Whoooosh! The candle flickers, sputters and goes out.',
  'The giant cupcake stops, right at the very edge of the fountain. It shivers. It wobbles. Then, poof! It crumbles softly into hundreds and hundreds of little cupcakes, and pink frosting drifts down over the whole town square like sugary snow. The bench, the mailbox and the flowerpots pop out, only a little sticky.',
  'The judges scratch their heads and flip through their rule books. How do you judge a cupcake that was bigger than a house? “It’s a tie!” they finally announce, and everyone cheers. Every single person in town gets a little cupcake, and Lumi’s hat stays pink and sprinkly forever.',
];

export default {
  id: 'giant-cupcake-that-ate-the-town',
  title: 'The Giant Cupcake That Ate the Town',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'Dream the bunny pours a whole bottle of fizzy baking powder into a bake-off cupcake, and it grows through the roof and rolls off down the street, sticking to everything in town, until {name} spots one tiny clue.',
  lesson:
    'When things get wild, slowing down to look closely at the little details can solve the biggest problem.',
  artStyle:
    'Bright, bouncy cartoon picture-book art with clean outlines and soft shading (feel reference: story-art-references/giant-cupcake-that-ate-the-town.png, feel only): a pastel storybook town of pink-roofed cottages by a blue lake under snowy mountains, a giant cupcake with swirly pink frosting, rainbow sprinkles and a cherry on top as big as a beach ball, a chocolate wrapper, sticky flowerpots, a bench, a red mailbox and a fox’s hat stuck in the frosting, little cupcakes everywhere at the end. Strawberry pink, frosting cream, cherry red, sky blue and meadow green. Lumi is a small orange fox with a softly glowing tail and a little hat, Dream a white bunny in a strawberry apron, Luna a small grey wolf pup with a glowing gold star on her head. Silly, joyful and never scary.',
  scenes: [
    'A sunny town square set up for a bake-off; Dream the white bunny in a strawberry apron, the child, Lumi the orange fox and Luna the grey wolf pup at a mixing bowl.',
    'Ingredients going into the bowl; Dream tipping a whole sparkly bottle of Fizzy Baking Powder, sparkles flying.',
    'A giant pink cupcake bursting through the bakery roof, cherry on top, roof tiles flying.',
    'The giant cupcake rolling down the street with flowerpots, a bench, a mailbox and Lumi’s hat stuck in its frosting.',
    'The friends chasing it; a broom and a spatula stuck in the frosting.',
    'The cupcake rolling fast down a steep hill toward a village fountain.',
    'Close-up: the child spotting one tiny glowing birthday candle in the frosting.',
    'The child blowing out the candle with a huge whoosh; Dream gasping.',
    'The giant cupcake crumbling into hundreds of little cupcakes; frosting drifting down like snow.',
    'Judges declaring a tie; townsfolk with little cupcakes; Lumi in a pink sprinkly hat.',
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
      ask: 'The cupcake is enormous! What should {name} do: shout “Look out, everybody!” or sneak a taste of the frosting?',
      options: [
        {
          icon: '📣',
          label: 'Look out!',
          line: '“Look out, everybody!” shouts {name}. Everyone in the square jumps back, just in time.',
        },
        {
          icon: '🥄',
          label: 'Sneak a taste',
          line: '{name} sneaks a spoonful of frosting. Mmm, strawberry! But the spoon gets stuck.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} try to slow the runaway cupcake: roll a big beach ball in its way, or spread out a picnic blanket?',
      options: [
        {
          icon: '🏐',
          label: 'A beach ball',
          line: '{name} rolls a big beach ball in front of it. Boing! Now the ball is stuck on too.',
        },
        {
          icon: '🧺',
          label: 'A picnic blanket',
          line: '{name} spreads out a picnic blanket. The cupcake rolls right over it and wears it like a cape.',
        },
      ],
    },
  ],
} satisfies StarterStory;
