import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'How to cure everything, {name}!',
  'Measure! Measure! Flip-flap!',
  'Step two: run away!',
  'Step three: big sign!',
  'Step four: pink Gloop!',
  'Measure feet? Oops!',
  'AH-CHOO! Still sneezy!',
  '{name} sees: flip-flap!',
  'Drink THIS, doctor!',
  'Gulp.',
  '“It is just jam!”',
  'Measure feet, {name}!',
  'Slippers that fit!',
  'Shoes! No flap!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“How to make sick people better!” This book is by Dr. Lysander Flapsole, for {name}. He’s a stoat, a small animal. But shh! He isn’t really a doctor.',
  'Step one: make shoes. That was his old job. But he never measured feet, so his shoes were too big. Flip-flap!',
  'Step two: nobody wants your shoes? Then go far away, and get a new job in a new town.',
  'Step three: put on a tablecloth. Now it looks like a doctor’s coat! Make a big sign that says DOCTOR.',
  'Step four: mix some water from a pond with jam and pink soda. Call it Wonder Gloop! Say that it fixes everything.',
  'Step five: look smart. Don’t measure people’s feet! Oops! He can’t stop. He loves to measure feet.',
  'Mayor Puddlesworth is a hippo, and she has a cold. She drinks the Gloop. “I feel better!” she says. AH-CHOO! No, she doesn’t.',
  '{name} points at the doctor’s boots. Flip-flap! “If Gloop fixes everything, why don’t you fix your boots with it?”',
  'The mayor thinks about that. She puts pepper in the Gloop. This pepper makes you sneeze for a week! “You drink it, Doctor!”',
  'Lysander looks at the cup. Gulp! He knows the Gloop won’t help him. There’s no step in his book for this.',
  '“I’m not a doctor!” he says. “I just make shoes. And it’s only jam!” “You tricked us!” says the mayor.',
  'He gives all the money back. “I’m sorry,” he says. “What are you good at?” asks {name}. “I’m good at measuring!”',
  'So he measures the mayor’s feet, toes and all. He makes her some warm slippers. This time, they fit!',
  'Now his sign says SHOES THAT FIT. THEY DON’T MAKE YOU BETTER. And his own boots don’t flap! Thank you, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'How to Cure Absolutely Everything. A guide by Dr. Lysander Flapsole, a stoat, for {name}. (He is not really a doctor.)',
  'Step one: be a shoemaker. Measure teapots, cats and the moon. Never measure feet. Just guess. Flip-flap go the shoes.',
  'Step two: when shoes fall apart and nobody buys any more, pack your bag and move far away to Lower Snorington.',
  'Step three: find a doctor’s coat. A checked tablecloth will do. Paint a big sign: DR. FLAPSOLE CURES EVERYTHING!',
  'Step four: mix pond water, gooseberry jam and pink fizz. Call it Wonder Gloop. It cures sniffles, hiccups and Mondays!',
  'Step five: look clever. Listen to tummies with a teacup. Do NOT measure everybody’s feet. Oops. Too late. “For doctor reasons.”',
  'Mayor Puddlesworth the hippo drinks the biggest bottle. “I feel better already,” she says. AH-CHOO! Lysander’s coat blows off.',
  '{name} smells jam and sees flapping boots. “If your Gloop fixes everything, why haven’t you fixed your boots?” Flip. Flap.',
  'Step six: never let a mayor think. She stirs in Gurgleberry Pepper. “Your Gloop cures everything, so drink up! Gold buttons for you!”',
  'That pepper means a week of purple bubble sneezes. Lysander looks at the cup. Gulp. There is no step for this.',
  '“I am not a doctor,” says Lysander. “It is just jam.” The mayor gasps. “We trusted our sneezes to a stoat who can’t make shoes?”',
  'Step seven, not in the guide: tell the truth. Lysander gives back every coin. “What ARE you good at?” asks {name}. “Measuring!”',
  'So Lysander measures feet properly, toes and all. The mayor rests with honey tea and a hanky, in slippers that fit.',
  'New sign: FLAPSOLE SHOES. MEASURED PROPERLY. CURES NOTHING. Listen, {name}. Lysander’s new boots don’t flap at all. He misses it a tiny bit.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'How to Cure Absolutely Everything: a step-by-step guide by Dr. Lysander Flapsole, a lanky stoat with a tape measure round his neck. For you, {name}. (Shh. He is not a doctor.)',
  'Step one: be a shoemaker on Sticklegate Lane. Measure teapots, cats and the moon. Never measure feet. Just guess! Your shoes will go flip-flap, and so will your own boots.',
  'Step two: when Mrs. Quackenbush’s slippers fall apart and nobody buys any more shoes, pack your bag and move far away to Lower Snorington.',
  'Step three: find a doctor’s coat. A red checked tablecloth will do, crumbs and all. Paint a sign as big as a door: DR. FLAPSOLE CURES EVERYTHING!',
  'Step four: mix pond water, gooseberry jam and pink fizz powder in a bucket. Stir. Fizz. Call it Wonder Gloop. It cures sniffles, hiccups, wobbly teeth and Mondays.',
  'Step five: look clever. Listen to tummies with a teacup. Do NOT measure everybody’s feet. Oops. Too late. “That is for, um, doctor reasons,” says Lysander.',
  'Mayor Puddlesworth the hippo has a terrible cold. She drinks the biggest bottle. Glug, glug. “I feel better already,” she says. AH-CHOO! Lysander’s coat blows clean off.',
  '{name} notices two things: the Gloop smells like gooseberry jam, and the doctor’s boots flap like little mouths. “If your Gloop fixes everything, why haven’t you fixed your boots?”',
  'Step six: never let a mayor start thinking. The mayor stirs Gurgleberry Pepper into the Gloop. “It cures everything, doctor. So drink up! A cart of gold buttons for you!”',
  'One sniff of Gurgleberry Pepper means a whole week of purple bubble sneezes. Lysander looks at the cup. The cup looks at Lysander. Gulp. There is no step for this.',
  '“I am not a doctor,” whispers Lysander. “I make shoes, badly. The Gloop is jam.” The mayor gasps. “We would not trust you with our shoes, but we trusted you with our sneezes!”',
  'Step seven was never in the guide: tell the truth. Lysander returns every coin. Then {name} asks, “What ARE you good at?” He holds up his tape. “Measuring!”',
  'So Lysander measures feet, properly this time, toes and all. The mayor rests in bed with honey tea and a big hanky, and her new slippers fit perfectly.',
  'The new sign says: FLAPSOLE SHOES. MEASURED PROPERLY. CURES NOTHING. Shh, {name}. Lysander’s new boots don’t flap at all. So quiet. He misses the flip-flap a tiny bit.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'How to Cure Absolutely Everything: a step-by-step guide by Dr. Lysander Flapsole, a lanky stoat with a yellow tape measure round his neck. Written for you, {name}. (Shh. He is not really a doctor.)',
  'Step one: be a shoemaker on Sticklegate Lane. Measure the teapot, the cat and the moon. Never measure feet. Just guess! Your shoes will go flip-flap, and so will your own boots.',
  'Step two: when Mrs. Quackenbush’s new slippers fall apart halfway home, and nobody buys your shoes, pack your bag and move to Lower Snorington, where nobody knows you.',
  'Step three: find a doctor’s coat. A red checked tablecloth will do, crumbs and all. Then paint a sign as big as a door: DR. FLAPSOLE CURES EVERYTHING! Wiggly letters look clever.',
  'Step four: mix pond water, gooseberry jam and pink fizz powder in a bucket. Stir. Fizz. Bottle it. Call it Wonder Gloop. It cures sniffles, hiccups, wobbly teeth and Mondays. (It does not.)',
  'Step five: look clever. Listen to tummies with a teacup. Nod a lot. Do NOT measure everybody’s feet. Oops. Too late. “That is for, um, doctor reasons,” says Lysander. Flip-flap.',
  'Mayor Puddlesworth the hippo has a terrible cold. She buys the biggest bottle and drinks it all. Glug, glug. “I feel better already,” she says. AH-CHOO! Lysander’s coat blows clean off.',
  '{name} notices two things: the Gloop smells of gooseberry jam, and the doctor’s boots flap like talking mouths. “If your Gloop fixes everything, why haven’t you fixed your boots?”',
  'Step six: never let a mayor start thinking. The mayor stirs Gurgleberry Pepper into a cup of Gloop. “It cures everything, doctor. So drink up! A cart of gold buttons for you!”',
  'One sniff of Gurgleberry Pepper means a whole week of purple bubble sneezes. Lysander looks at the cup. The cup looks at Lysander. His whiskers droop. Gulp. There is no step for this.',
  '“I am not a doctor,” Lysander whispers. “I make shoes, and not very well. The Gloop is just jam.” The mayor gasps. “We would never trust you with our shoes, but we trusted you with our sneezes!”',
  'Step seven was never in the guide: tell the truth. Lysander returns every single coin. Then {name} asks, “So what ARE you good at?” He holds up his tape measure. “Measuring!”',
  'So Lysander measures feet, properly this time, toes and all. The mayor rests in bed with honey tea and a big spotty hanky, and her new slippers fit perfectly. Her sneezes get smaller and smaller.',
  'The new sign says: FLAPSOLE SHOES. MEASURED PROPERLY. CURES NOTHING. Lysander’s new boots don’t flap at all, {name}. It is very quiet. He misses the flip-flap, just a tiny bit.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'How to Cure Absolutely Everything: a step-by-step guide by Dr. Lysander Flapsole, a lanky stoat with a ginger moustache and a yellow tape measure round his neck. Written specially for you, {name}. (Shh. He is not really a doctor.)',
  'Step one: be a shoemaker on Sticklegate Lane. Measure the teapot, the cat, the clock and the moon. Never, ever measure feet. Just guess! Your shoes will go flip-flap, and so will your own battered boots.',
  'Step two: when Mrs. Quackenbush’s brand-new slippers fall apart halfway home, and the whole lane stops buying your shoes, move far away to Lower Snorington, a town under two moons where nobody knows you.',
  'Step three: find a doctor’s coat. A red checked tablecloth will do, crumbs and all. Then paint a sign as big as a door: DR. FLAPSOLE CURES EVERYTHING! Make the letters extra wiggly. Wiggly letters look terribly clever.',
  'Step four: mix pond water, gooseberry jam and pink fizz powder in a bucket. Stir. Fizz. Pour it into bottles and call it Wonder Gloop. It cures sniffles, hiccups, wobbly teeth, grumpy knees and Mondays. (It does not.)',
  'Step five: look clever. Listen to tummies with a teacup. Nod a lot and say “Hmm.” Do NOT measure everybody’s feet. Oops. Too late. “That is for, um, very important doctor reasons,” says Lysander. Flip-flap go his boots.',
  'Mayor Puddlesworth the hippo has a terrible, honking cold. She buys the very biggest bottle and drinks it all in one go. Glug, glug, glug. “I feel better already,” she announces. AH-CHOO! Lysander’s tablecloth coat blows clean off.',
  '{name} is next in the queue and notices two things: the Gloop smells exactly like gooseberry jam, and the doctor’s boots flap open like little talking mouths. “If your Gloop fixes everything, why haven’t you fixed your own boots?”',
  'Step six: never let a mayor start thinking. Mayor Puddlesworth stirs a spoonful of Gurgleberry Pepper from her handbag into a cup of Gloop. “Your Gloop cures everything, doctor. So drink up! A whole cart of gold buttons for you!”',
  'Everybody in Lower Snorington knows that one sniff of Gurgleberry Pepper means a whole week of purple bubble sneezes. Lysander looks at the cup. The cup looks at Lysander. His moustache droops. Gulp. There is no step for this.',
  '“I am not a doctor,” Lysander whispers. “I make shoes, and not very well. The Gloop is just pond water and jam.” The mayor gasps. “We would never trust you with our shoes, yet we trusted you with our sneezes!”',
  'Step seven was never in the guide: tell the truth, and give it all back. Lysander returns every single coin. Then {name} asks the question nobody thought of. “So what ARE you good at?” He holds up his tape measure. “Measuring!”',
  'So Lysander measures feet, properly this time, heels and toes and the wiggly bits in between. The mayor rests in bed with honey tea and a big spotty hanky, and her new slippers fit perfectly. Her sneezes get smaller and smaller.',
  'The new sign says: FLAPSOLE SHOES. MEASURED PROPERLY. CURES NOTHING. Lysander’s new boots don’t flap at all, {name}. It is very, very quiet on Sticklegate Lane. And he misses the flip-flap, just a tiny bit.',
];

export default {
  id: 'how-to-cure-absolutely-everything',
  title: 'How to Cure Absolutely Everything, by Dr. Lysander Flapsole (Shoemaker)',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'how-to',
  touches: ['talks-to-reader', 'oops-to-wow'],
  source: { tale: 'The Cobbler Turned Doctor', origin: 'Aesop’s Fables (Townsend no. 235)' },
  blurb:
    'Lysander Flapsole cannot make a shoe that stays together, so he moves to a new town and sells jam as medicine. His step-by-step guide works perfectly, right up until {name} asks about his flappy boots and the mayor brings out the sneezing pepper.',
  lesson:
    'Don’t pretend to know what you don’t, and don’t trust someone just because their sign is big.',
  artStyle:
    'Cut-paper collage with visible running stitches drawn round the shapes, like a cobbler’s pattern pieces, on warm oatmeal paper. Palette of oxblood red, mustard yellow, mint green and plum, with two pale cream moons over the town of Lower Snorington. Each guide step is a hand-lettered heading in a wonky ribbon banner at the top of the page. Lysander Flapsole is a lanky cream-and-ginger stoat with a long neck, a ginger moustache that curls up at one end only, a yellow tape measure always hanging round his neck, and battered brown boots whose loose soles flap open like little mouths with stitched teeth; from page 4 he wears a red checked tablecloth as a coat, with crumbs on it. Mayor Puddlesworth is a round lilac hippo with a bright red nose, a chain of office made of bottle caps, a big handbag and a spotty hanky. Mrs. Quackenbush is a white duck in pink slippers. The Wonder Gloop is bright pink and fizzy, in bottles with wiggly labels. The child wears everyday clothes and the pictures keep the child at the front of every queue.',
  scenes: [
    'A wiggly title banner; Lysander the lanky stoat bowing in his flappy boots, tape measure swinging, a tiny “not really a doctor” note pinned to his back.',
    'Lysander’s shoe shop on Sticklegate Lane: he measures a teapot, a cat and the moon through the window, while a shoe on his workbench is clearly the wrong size.',
    'Mrs. Quackenbush waddling home as her pink slippers fall apart behind her; Lysander tiptoeing out of town with a bag, his boots flapping.',
    'Lysander in a red checked tablecloth coat, painting a huge wiggly sign: DR. FLAPSOLE CURES EVERYTHING.',
    'A bucket of pink fizzing Gloop: pond water, a jar of gooseberry jam and a packet of fizz powder; a frog in the pond looking unimpressed.',
    'A queue of animals; Lysander listening to a badger’s tummy with a teacup while his tape measure is already round the badger’s foot.',
    'Mayor Puddlesworth the lilac hippo gulping a giant bottle; her AH-CHOO blowing the tablecloth coat clean off Lysander.',
    'The child at the front of the queue, sniffing the jammy Gloop and pointing at the flapping boots; every animal in the queue turning to look down.',
    'The mayor stirring purple Gurgleberry Pepper into a cup of Gloop, holding out the cup, with a cart of gold buttons waiting behind her.',
    'Close up: Lysander and the cup staring at each other; his moustache drooping, a tiny purple bubble rising from the cup.',
    'Lysander confessing with his paws up; the whole crowd gasping, the mayor pointing from his boots to her own red nose.',
    'Lysander handing back coins from a jar; the child asking a question; Lysander holding up his tape measure proudly.',
    'Lysander kneeling to measure the hippo’s big feet, toes and all; then the mayor tucked in bed with honey tea, wearing perfect slippers.',
    'The new shop sign, FLAPSOLE SHOES, MEASURED PROPERLY, CURES NOTHING; Lysander in smart new boots looking a little wistful at his old flappy pair on a shelf.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'Something is fishy about Dr. Flapsole. What should {name} check first: his flappy boots, or the jammy smell?',
      options: [
        {
          icon: '👢',
          label: 'The flappy boots',
          line: '{name} watches the doctor’s boots go flip-flap, flip-flap.',
        },
        {
          icon: '🍯',
          label: 'The jammy smell',
          line: '{name} sniffs the Gloop. Mmm. That smells like jam.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Lysander told the truth at last! What should {name} give him: a hanky, or a high five for being brave?',
      options: [
        {
          icon: '🤧',
          label: 'A hanky',
          line: '{name} hands Lysander a hanky. He blows his nose. HONK.',
        },
        {
          icon: '✋',
          label: 'A brave high five',
          line: '{name} gives Lysander a high five for telling the truth.',
        },
      ],
    },
  ],
} satisfies StarterStory;
