import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'HONK! Not yet, Lucille!',
  'Cow. Moo!',
  'Duck. Quack! HONK!',
  'Sheep. Baa… HONK!',
  'Moo? Quack? Oink? Oops!',
  'Ready, set… HONK!',
  'Trac-tor! Clap, clap!',
  'Sun-flow-er! Clap, clap, clap!',
  'Wheel-bar-OINK!',
  'One, two, three… ten!',
  'Clap {name}!',
  '{name}’s parade! HONK!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'There’s a parade at the farm today! The animals will walk by, and we will say their names. HONK! says Lucille the goose. “Not yet, Lucille!”',
  'Here comes the cow! Can you say “cow”? Cow! What does a cow say? Moo!',
  'Here come two ducks! Can you say “duck”? Duck! Quack, quack! HONK! says Lucille. “Not yet, Lucille!”',
  'Here come three sheep! Can you say “sheep”? Sheep! Baa… HONK! Now the sheep are mixed up. “Bahonk?” they say.',
  'Here come four pigs! But all that honking mixed everyone up! The cow says quack. The ducks say baa. The pigs say moo!',
  'Lucille just wants a turn too. So {name} has an idea. “Lucille, you can honk before every new word!”',
  'HONK! Good job, Lucille! Here’s a big word. “Tractor.” Clap it with {name}! Trac-tor! That’s two claps.',
  'HONK! Here’s a bigger word. “Sunflower.” Clap it with {name}! Sun-flow-er! That’s three claps.',
  'HONK! Here’s one more. “Wheelbarrow.” Clap it! Wheel-bar-row! A little pig tries to say it. “Wheel-bar-OINK!”',
  'Now let’s count them all! One cow, two ducks, three sheep and four pigs! And one goose!',
  'Who will be at the front of the parade? HONK! Lucille picks {name}! Now let’s clap {name}’s name!',
  'All around the farm they go, with {name} in front. HONK! says Lucille. This time, she’s right on time!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Good morning, farm! It’s the First Words Farm Parade, and {name} is here to help. HONK! goes Lucille the goose. “Not yet, Lucille!”',
  'Here comes the cow. Can you say “cow”? Cow! And what does a cow say? Moo! One cow in the parade.',
  'Here come the ducks, waddle, waddle. Say “duck”! Duck! Quack, quack! Then, HONK! Lucille honks again, much too early.',
  'Here come the sheep. Say “sheep”! Sheep! Baa… HONK! The sheep get muddled. “Bahonk?” they say.',
  'Here come the piglets. But now everyone is mixed up! The cow says “Quack.” The ducks say “Baa.” The piglets say “Moo.”',
  '{name} notices that Lucille honks because she wants a turn. “Lucille, you can do the big HONK before every new word!”',
  'Ready, set… HONK! Now a tricky word: “tractor.” Clap the beats with {name}! Trac-tor. Two claps! Brrm, brrm!',
  'HONK! “Sunflower.” Clap it with {name}! Sun-flow-er. Three claps! The tall sunflowers nod their heads.',
  'HONK! “Wheelbarrow.” Wheel-bar-row. Three claps! The smallest piglet tries very hard: “Wheel-bar-OINK!”',
  'Now count the whole parade with {name}! One cow, two ducks, three sheep, four piglets. And one goose!',
  'But who will lead the parade? HONK! Lucille looks at {name}. The best word of all is {name}! Clap {name}’s name!',
  'Round and round the farm goes the parade, with {name} at the front. Everyone shouts “{name}!” And Lucille honks, right on time.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Good morning, farm! Today is the First Words Farm Parade, and {name} is here to help. Every animal brings a word. HONK! goes Lucille the goose. “Not yet, Lucille!” Lucille is always a bit too early.',
  'Here comes the cow, swish, swish goes her tail. Can you say “cow”? Cow! And what does a cow say? Moo! Your turn: MOO! One cow in the parade.',
  'Here come the ducks, waddle, waddle, waddle. Say “duck”! Duck! What do ducks say? Quack, quack! Then, HONK! Lucille honks again, much too early. The ducks jump.',
  'Here come the woolly sheep. Say “sheep”! Sheep! The sheep open their mouths to say baa… HONK! The sheep get all muddled. “Bahonk?” they say. “Is that right?”',
  'Here come the pink piglets, trotting. But now everyone is mixed up! The cow says “Quack.” The ducks say “Baa.” The piglets say “Moo.” What a noisy, muddly parade!',
  'Then {name} notices something. Lucille only honks because she wants a turn too. “Lucille,” says {name}, “you can do the big HONK before every new word!” Lucille fluffs up, proud.',
  'Ready, set… HONK! Now some tricky words. “Tractor.” Can you say it? Clap the beats with {name}! Trac-tor. Two claps! The red tractor rumbles: brrm, brrm!',
  'HONK! “Sunflower.” Say it slowly, then clap it with {name}! Sun-flow-er. Three claps! The tall yellow sunflowers nod their heavy heads, as if they’re clapping too.',
  'HONK! “Wheelbarrow.” That’s a big one! Wheel-bar-row. Three claps! The smallest piglet tries very, very hard: “Wheel-bar-OINK!” Close enough, little piglet. Close enough.',
  'Now count the whole parade with {name}! One cow, two ducks, three sheep, four piglets. One, two, three, four, five, six, seven, eight, nine, ten! And one goose!',
  'But who will lead the parade? HONK! Lucille looks at {name}. The very best word of all is {name}! Say it! Clap it! However many beats it has, clap them all!',
  'Round and round the farm goes the First Words Parade, with {name} at the very front. Everyone shouts “{name}!” Moo, quack, baa, oink! And Lucille honks, right on time.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Good morning, farm! Today is the First Words Farm Parade, and {name} is here to help. Every animal brings a word to say. HONK! goes Lucille the goose. “Not yet, Lucille!” Lucille is always a bit too early, for everything.',
  'Here comes the cow, swish, swish goes her long tail. Can you say “cow”? Cow! And what does a cow say? Moo! Your turn, nice and big: MOO! That’s one cow in the parade.',
  'Here come the ducks, waddle, waddle, waddle, in a neat line. Say “duck”! Duck! What do ducks say? Quack, quack! Then, HONK! Lucille honks again, much too early. Both ducks jump.',
  'Here come the woolly sheep, three in a fluffy bunch. Say “sheep”! Sheep! The sheep open their mouths to say baa… HONK! The sheep get all muddled. “Bahonk?” they say. “Is that right?”',
  'Here come the pink piglets, trotting and snuffling. But now everyone is mixed up! The cow says “Quack.” The ducks say “Baa.” The piglets say “Moo.” What a noisy, muddly, mixed-up parade!',
  'Then {name} notices something small. Lucille only honks because she wants a turn too, and nobody gave her one. “Lucille,” says {name}, “you can do the big HONK before every new word!” Lucille fluffs up, very proud.',
  'Ready, set… HONK! Now some tricky words. “Tractor.” Can you say it? Clap the beats with {name}! Trac-tor. Two claps! The shiny red tractor rumbles past: brrm, brrm!',
  'HONK! “Sunflower.” Say it slowly, then clap it with {name}! Sun-flow-er. Three claps! The tall yellow sunflowers nod their heavy heads in the breeze, as if they’re clapping too.',
  'HONK! “Wheelbarrow.” That’s a big one! Wheel-bar-row. Three claps! The smallest piglet tries very, very hard, scrunching up her snout: “Wheel-bar-OINK!” Close enough, little piglet. Close enough.',
  'Now count the whole parade with {name}, slowly! One cow, two ducks, three sheep, four piglets. One, two, three, four, five, six, seven, eight, nine, ten! And one very proud goose!',
  'But who will lead the parade? HONK! Lucille turns and looks at {name}. The very best word of all is {name}! Say it! Clap it! However many beats your name has, clap them all, nice and loud!',
  'Round and round the farm goes the First Words Parade, past the barn and the pond, with {name} at the very front. Everyone shouts “{name}!” Moo, quack, baa, oink! And Lucille honks, right on time.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Good morning, farm! Today is the First Words Farm Parade, and {name} is here to help. Every animal brings one word to say, loud and clear. HONK! goes Lucille the goose. “Not yet, Lucille!” Lucille is always a bit too early, for everything, even breakfast.',
  'Here comes the cow, swish, swish goes her long tail, clang goes her bell. Can you say “cow”? Cow! And what does a cow say? Moo! Your turn, nice and big: MOO! That’s one cow in the parade.',
  'Here come the ducks, waddle, waddle, waddle, in a neat little line. Say “duck”! Duck! What do ducks say? Quack, quack! Then, HONK! Lucille honks again, much too early. Both ducks jump right off their feet.',
  'Here come the woolly sheep, three in a fluffy bunch, like clouds on legs. Say “sheep”! Sheep! The sheep open their mouths to say baa… HONK! The sheep get all muddled. “Bahonk?” they say. “Is that right?”',
  'Here come the pink piglets, trotting and snuffling. But now everyone is mixed up! The cow says “Quack.” The ducks say “Baa.” The piglets say “Moo.” The farm cat says nothing, and leaves. What a noisy, muddly, mixed-up parade!',
  'Then {name} notices something small. Lucille only honks because she wants a turn too, and nobody gave her one. “Lucille,” says {name}, “you can do the big HONK before every new word!” Lucille fluffs up all her feathers, very proud indeed.',
  'Ready, set… HONK! Now some tricky words. “Tractor.” Can you say it? Every word has beats, and you can clap them. Clap the beats with {name}! Trac-tor. Two claps! The shiny red tractor rumbles past: brrm, brrm!',
  'HONK! “Sunflower.” Say it slowly, then clap it with {name}! Sun-flow-er. Three claps! The tall yellow sunflowers nod their heavy heads in the warm breeze, as if they’re clapping along too.',
  'HONK! “Wheelbarrow.” That’s a big one! Wheel-bar-row. Three claps! The smallest piglet tries very, very hard, scrunching up her snout and closing her eyes: “Wheel-bar-OINK!” Close enough, little piglet. Close enough.',
  'Now count the whole parade with {name}, slowly, on your fingers! One cow, two ducks, three sheep, four piglets. One, two, three, four, five, six, seven, eight, nine, ten! And one very proud, very patient goose!',
  'But who will lead the parade? HONK! Lucille turns and looks straight at {name}. The very best word of all is {name}! Say it! Clap it! However many beats your name has, clap every single one, nice and loud!',
  'Round and round the farm goes the First Words Parade, past the barn, past the pond, past the nodding sunflowers, with {name} at the very front. Everyone shouts “{name}!” Moo, quack, baa, oink! And Lucille honks, exactly on time.',
];

export default {
  id: 'first-words-farm-parade',
  title: 'The First Words Farm Parade',
  mood: 'daytime',
  genre: 'learn',
  voice: 'sing-along',
  touches: ['shout-along', 'counting-along'],
  blurb:
    'Each farm animal brings a word and a sound to the parade, but Lucille the goose keeps honking too early and mixing everyone up. {name} gives her a job, then claps out tricky words like “tractor” and “sunflower”, and leads the parade.',
  lesson:
    'Saying words out loud and clapping their beats helps us learn them, and everyone wants a turn.',
  artStyle:
    'Sunny, chunky picture-book art in thick textured gouache with visible brushstrokes and simple bold shapes on bright white, like a first-words board book grown big: a green farm with a red barn, a duck pond, a field of tall nodding sunflowers, a shiny red tractor and a wooden wheelbarrow. Primary red, sunflower yellow, grass green and sky blue. Each animal appears big and clear on its page with its word: a black-and-white cow with a bell, two yellow ducks, three fluffy sheep like clouds on legs, four pink piglets (the smallest with a scrunched snout), and Lucille, a tall white goose with an orange beak and a proud, puffed-up chest. Big claps are drawn as little starbursts. Clear, joyful and easy for toddlers to point at.',
  scenes: [
    'The farm on parade morning; Lucille the goose honking too early; {name} laughing.',
    'A big black-and-white cow saying moo.',
    'Two ducks jumping as Lucille honks.',
    'Three muddled sheep saying “Bahonk?”',
    'All the animals mixed up, saying the wrong sounds.',
    '{name} talking to Lucille; Lucille puffing up proudly.',
    'The red tractor rumbling past; two clap starbursts.',
    'Tall sunflowers nodding; three clap starbursts.',
    'The smallest piglet straining to say “wheelbarrow” beside a wheelbarrow.',
    'The whole parade in a line, numbers floating above them.',
    'Lucille looking at {name}; {name} clapping.',
    '{name} leading the parade around the farm; Lucille honking at the back.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'What should {name} wave in the parade: a red flag, or a ribbon stick?',
      options: [
        {
          icon: '🚩',
          label: 'A red flag',
          line: '{name} waves a red flag. Flap, flap! Here comes the parade!',
        },
        {
          icon: '🎗️',
          label: 'A ribbon stick',
          line: '{name} twirls a ribbon stick. Swirl, swirl! Here comes the parade!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} count the parade: on fingers, or with toe-taps?',
      options: [
        {
          icon: '✋',
          label: 'On fingers',
          line: '{name} holds up fingers, ready to count.',
        },
        {
          icon: '🦶',
          label: 'Toe-taps',
          line: '{name} gets ready to tap a toe for every animal.',
        },
      ],
    },
  ],
} satisfies StarterStory;
