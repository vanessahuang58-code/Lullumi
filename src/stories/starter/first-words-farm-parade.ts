import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'HONK! Not yet, Lucille!',
  'Cow. Moo!',
  'Duck. Quack! HONK!',
  'Sheep. Baa… HONK!',
  'Moo? Quack? Oink? Oops!',
  'Ready, set… HONK!',
  'Moo! Quack! Baa! Oink!',
  'Barn! Clap!',
  'Trac-tor! Clap, clap!',
  'Sun-flow-er! Clap, clap, clap!',
  'Cat-er-pil-lar! Clap four!',
  'Wheel-bar-OINK!',
  'One, two, three… ten!',
  'D-d-duck! P-p-pig!',
  'A pig in a wig!',
  'Clap {name}!',
  'Over! Under! Through!',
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
  'Now let’s help the mixed-up animals. What does the cow say? Moo! What do the ducks say? Quack! The sheep? Baa! And the pigs? Oink! Hooray! You fixed it!',
  'HONK! Time for a new word. “Barn.” The barn is where the animals sleep. Clap it with {name}! Barn! That’s one clap.',
  'HONK! Good job, Lucille! Here’s a bigger word. “Tractor.” Clap it with {name}! Trac-tor! That’s two claps.',
  'HONK! Here’s a bigger word. “Sunflower.” Clap it with {name}! Sun-flow-er! That’s three claps.',
  'HONK! Who’s this on the leaf? It’s a caterpillar! It’s so little, but it has a long name. Clap it! Cat-er-pil-lar! That’s four claps!',
  'HONK! Here’s one more. “Wheelbarrow.” A farmer puts things in it and pushes it. Clap it! Wheel-bar-row! A little pig tries to say it. “Wheel-bar-OINK!”',
  'Now let’s count them all! One cow, two ducks, three sheep and four pigs! And one goose!',
  'Every word starts with a sound. Listen! D-d-duck. Duck starts with D! P-p-pig. Pig starts with P! What sound does your name start with?',
  'Some words sound the same at the end. That’s a rhyme! Look, it’s a pig in a wig! And there’s a sheep in a jeep! How silly!',
  'Who will be at the front of the parade? HONK! Lucille picks {name}! Now let’s clap {name}’s name!',
  '{name} leads the way! They go OVER the bridge. They go UNDER the apple tree. They go THROUGH the gate. Come on, everyone! Follow {name}!',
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
  'Now help {name} fix the muddle! What does the cow say? Moo! What do the ducks say? Quack! What do the sheep say? Baa! And the piglets? Oink! That’s better.',
  'Ready, set… HONK! Here’s a new word: “barn.” It’s the big house where the animals sleep. Every word has beats that you can clap. Clap it with {name}! Barn. Just one clap!',
  'HONK! Now a longer word: “tractor.” Clap the beats with {name}! Trac-tor. Two claps! The red tractor drives by. Brrm, brrm!',
  'HONK! “Sunflower.” Clap it with {name}! Sun-flow-er. Three claps! The tall sunflowers nod their heads.',
  'HONK! Look, a tiny caterpillar on a leaf! It’s very small, but its name is very long. Clap it with {name}! Cat-er-pil-lar. Four claps! That’s the most so far.',
  'HONK! “Wheelbarrow.” Wheel-bar-row. Three claps! The smallest piglet tries very hard: “Wheel-bar-OINK!”',
  'Now count the whole parade with {name}! One cow, two ducks, three sheep, four piglets. And one goose!',
  'Now listen to how each word begins. D-d-duck starts with D. P-p-pig starts with P. C-c-cow starts with C. What sound does your name start with? Say it to Lucille!',
  'Some words sound the same at the end. They rhyme! Look, a pig in a wig! And here’s a sheep in a jeep. What could a duck be in? A truck!',
  'But who will lead the parade? HONK! Lucille looks at {name}. The best word of all is {name}! Clap {name}’s name!',
  'Off they go, with {name} in front! They march OVER the little bridge. They duck UNDER the apple tree. They squeeze THROUGH the gate. Even the tractor fits, just!',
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
  'First, help {name} fix the muddle! What does the cow really say? Moo! What do the ducks say? Quack! The sheep? Baa, with no honk in it! And the piglets? Oink!',
  'Ready, set… HONK! The first new word is “barn.” That’s the big red house where the animals sleep. Every word has beats you can clap, like a drum. Clap it with {name}! Barn. Just one clap!',
  'HONK! Now a longer word: “tractor.” Can you say it? Clap the beats with {name}! Trac-tor. Two claps! The red tractor rumbles: brrm, brrm!',
  'HONK! “Sunflower.” Say it slowly, then clap it with {name}! Sun-flow-er. Three claps! The tall yellow sunflowers nod their heavy heads, as if they’re clapping too.',
  'HONK! Who’s that, munching on a leaf? It’s a caterpillar! It’s the smallest one in the parade, with the longest name. Clap it with {name}! Cat-er-pil-lar. Four claps!',
  'HONK! “Wheelbarrow.” That’s a big one! Wheel-bar-row. Three claps! The smallest piglet tries very, very hard: “Wheel-bar-OINK!” Close enough, little piglet. Close enough.',
  'Now count the whole parade with {name}! One cow, two ducks, three sheep, four piglets. One, two, three, four, five, six, seven, eight, nine, ten! And one goose!',
  'Now listen to the very start of each word. D-d-duck begins with D. P-p-pig begins with P. C-c-cow begins with C. What does “goose” begin with? G-g-goose! And what sound does your name begin with?',
  'Some words end with the same sound. That’s called a rhyme! Look, there’s a pig in a wig. There’s a sheep in a jeep. So what should the duck ride in? A truck! And what should the goose… oh dear. The goose is loose!',
  'But who will lead the parade? HONK! Lucille looks at {name}. The very best word of all is {name}! Say it! Clap it! However many beats it has, clap them all!',
  'Off they march, with {name} in front! OVER the little bridge, clip, clop. UNDER the apple tree, mind your heads. THROUGH the garden gate, breathe in, cow! Those little words tell you just where to go.',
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
  'First, help {name} fix the muddle! What does the cow really say? Moo! What do the ducks say? Quack! The sheep? Baa, with no honk in it! And the piglets? Oink! Everybody has the right sound again, and everybody looks very pleased about it.',
  'Ready, set… HONK! The first new word is “barn.” That’s the big red house where the animals sleep. Every word has beats you can clap, like a drum. Clap it with {name}! Barn. Just one clap! “Cow” has one beat, too. So does “duck.”',
  'HONK! Now a longer word: “tractor.” Can you say it? Clap the beats with {name}! Trac-tor. Two claps! The shiny red tractor rumbles past: brrm, brrm!',
  'HONK! “Sunflower.” Say it slowly, then clap it with {name}! Sun-flow-er. Three claps! The tall yellow sunflowers nod their heavy heads in the breeze, as if they’re clapping too.',
  'HONK! Who’s that, munching on a leaf? It’s a caterpillar! It’s the smallest one in the parade, with the longest name. Clap it with {name}! Cat-er-pil-lar. Four claps! One day it will be a butterfly, and then its name will only need three.',
  'HONK! “Wheelbarrow.” That’s a big one! Wheel-bar-row. Three claps! The smallest piglet tries very, very hard, scrunching up her snout: “Wheel-bar-OINK!” Close enough, little piglet. Close enough.',
  'Now count the whole parade with {name}, slowly! One cow, two ducks, three sheep, four piglets. One, two, three, four, five, six, seven, eight, nine, ten! And one very proud goose!',
  'Now listen to the very start of each word. D-d-duck begins with D. P-p-pig begins with P. C-c-cow begins with C. What does “goose” begin with? G-g-goose! That’s a G. Lucille says it over and over, because it’s her new favorite letter. And what sound does your name begin with?',
  'Some words end with the same sound. That’s called a rhyme! Look, there’s a pig in a wig. There’s a sheep in a jeep, fast asleep. So what should the duck ride in? A truck! And what should the goose… oh dear. The goose is loose!',
  'But who will lead the parade? HONK! Lucille turns and looks at {name}. The very best word of all is {name}! Say it! Clap it! However many beats your name has, clap them all, nice and loud!',
  'Off they march, with {name} in front! OVER the little bridge, clip, clop. UNDER the apple tree, mind your heads. THROUGH the garden gate, breathe in, cow! Then BESIDE the pond, where both ducks look at themselves in the water. Those little words tell you just where to go.',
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
  'First, help {name} fix the muddle! What does the cow really say? Moo! What do the ducks say? Quack! The sheep? Baa, with no honk in it! And the piglets? Oink! Everybody has the right sound again, and everybody looks very pleased about it. Even the farm cat comes back.',
  'Ready, set… HONK! The first new word is “barn.” That’s the big red house where the animals sleep. Every word has beats you can clap, like a drum. Clap it with {name}! Barn. Just one clap! “Cow” has one beat, too. So does “duck.” Short words can still be about very big things.',
  'HONK! Now a longer word: “tractor.” Can you say it? Clap the beats with {name}! Trac-tor. Two claps, one for each beat! The shiny red tractor rumbles slowly past the barn: brrm, brrm!',
  'HONK! “Sunflower.” Say it slowly, then clap it with {name}! Sun-flow-er. Three claps! The tall yellow sunflowers nod their heavy heads in the warm breeze, as if they’re clapping along too.',
  'HONK! Who’s that, munching on a leaf? It’s a caterpillar! It’s the smallest one in the parade, with the longest name. Clap it with {name}! Cat-er-pil-lar. Four claps! One day it will be a butterfly, and then its name will only need three. But-ter-fly! Clap that one too.',
  'HONK! “Wheelbarrow.” That’s a big one! Wheel-bar-row. Three claps! The smallest piglet tries very, very hard, scrunching up her snout and closing her eyes: “Wheel-bar-OINK!” Close enough, little piglet. Close enough.',
  'Now count the whole parade with {name}, slowly, on your fingers! One cow, two ducks, three sheep, four piglets. One, two, three, four, five, six, seven, eight, nine, ten! And one very proud, very patient goose!',
  'Now listen to the very start of each word. D-d-duck begins with D. P-p-pig begins with P. C-c-cow begins with C. What does “goose” begin with? G-g-goose! That’s a G. Lucille says it over and over, because it’s her new favorite letter. And what sound does your name begin with? Say it slowly, and listen to your own mouth.',
  'Some words end with the same sound. That’s called a rhyme! Look, there’s a pig in a wig. There’s a sheep in a jeep, fast asleep. So what should the duck ride in? A truck! And what should the goose… oh dear. The goose is loose! Come back, Lucille! We’re not finished!',
  'But who will lead the parade? HONK! Lucille turns and looks straight at {name}. The very best word of all is {name}! Say it! Clap it! However many beats your name has, clap every single one, nice and loud!',
  'Off they march, with {name} in front! OVER the little bridge, clip, clop. UNDER the apple tree, mind your heads. THROUGH the garden gate, breathe in, cow! Then BESIDE the pond, where both ducks look at themselves in the water. Those little words tell you just where to go. Without them, the whole parade would be lost by lunchtime.',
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
    'The cow, ducks, sheep and piglets each making the right sound again, Lucille standing proudly in the middle.',
    'The red barn with its doors wide open; one clap starburst.',
    'The red tractor rumbling past; two clap starbursts.',
    'Tall sunflowers nodding; three clap starbursts.',
    'A stripy green caterpillar crawling along a leaf; four clap starbursts.',
    'The smallest piglet straining to say “wheelbarrow” beside a wheelbarrow.',
    'The whole parade in a line, numbers floating above them.',
    'The cow, a duck and the smallest piglet each beside a big first letter: C, D and P.',
    'The smallest piglet wearing a curly yellow wig; a sheep asleep in a jeep.',
    'Lucille looking at {name}; {name} clapping.',
    '{name} leading the animals over a little bridge, under an apple tree and through a gate.',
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
      afterPage: 12,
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
