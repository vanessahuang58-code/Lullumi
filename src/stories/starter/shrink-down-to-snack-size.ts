import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A Pinch of Small.',
  'Sniff… ah-CHOO! Pop!',
  'Snack size! “Fine, Mum!”',
  'Far away. A cereal lake!',
  'Raisin rock! Roll!',
  'Toaster rocket! Blast off!',
  'Slippy jar. Whee! Bump.',
  'A towel. Climb!',
  'Sprinkles! “Wait,” says {name}.',
  'Down the spoon! Wheee!',
  'Crunch. POP! Big!',
  'Lumi sniffs. Ah… ah… NO!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Mum is out in the garden. {name} and Lumi are in the kitchen. They find a funny little tin. It’s full of magic dust that makes you small!',
  '“Don’t sniff it!” says {name}. But Lumi sniffs it. Ah… ah… ah-CHOO! The dust flies all over them. Pop! They shrink!',
  'Now they’re as small as a snack! “Is everything okay in there?” calls Mum. “FINE!” says {name}.',
  'The tin says, “To get big again, eat one sprinkle.” The sprinkles are on top of the cookie jar. But somebody spilled the cereal and milk. It’s a lake!',
  'They get across. Then a raisin rolls at them! To them, it’s as big as a rock. They jump out of the way!',
  'Next is the toaster. It’s cold and shiny. It looks just like a rocket! “Three, two, one, blast off!”',
  'Here’s the cookie jar! It’s as tall as a hill. They try to climb it. But it’s too slippery! Whee! Bump!',
  '“Is everything okay in there?” calls Mum. “FINE!” squeaks {name}. Then {name} sees some cloth by the jar. They can climb up that!',
  'They get to the top. Here are the sprinkles! “Wait!” says {name}. “If we get big up here, we will fall!”',
  '“We have to go down first!” Mum’s big wooden spoon is there. It’s just like a slide! Wheee!',
  'Now they each eat one sprinkle. Crunch. POP! They’re big again!',
  'Mum comes in. She looks around the kitchen. “Why is there a raisin on the toaster?” she asks.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Mum is hanging washing in the garden. On the kitchen shelf, {name} and Lumi find a tin from Auntie Fennel. It says: A PINCH OF SMALL.',
  '“Don’t sniff it,” says {name}. Lumi sniffs it. “Ah… ah… ah-CHOO!” A puff of glittery dust goes everywhere. Pop! Pop!',
  '{name} and Lumi are snack size, smaller than the salt shaker! “Everything all right in there?” calls Mum. “FINE!” calls {name}.',
  'The lid of the tin says: TO GROW BACK, EAT ONE SPRINKLE FROM THE TOP OF THE COOKIE JAR. They start across the cereal lake.',
  'A raisin rolls toward them like a big, wrinkly, purple boulder! They jump aside. Lumi sniffs it all over. “Squishy. I’m keeping it.”',
  'Next is the toaster, unplugged and cold. Up close, it’s a shiny silver rocket. Lumi parks the raisin on top. “Three, two, one, blast off!” they shout.',
  'Then they reach the cookie jar. It’s as tall as a mountain and slippery as ice. Up they climb, and down they slide. Bump!',
  '“Everything all right in there?” calls Mum. “FINE!” squeaks {name}. Then {name} spots the tea towel and the apron hanging by the jar.',
  'Up, up they climb, to the very top. A little dish of rainbow sprinkles sits on the lid. “Wait!” says {name}. “If we grow up here, we’ll fall!”',
  '“Down first!” Mum’s big wooden spoon leans against the jar, just like a slide. One, two, three… wheee! Down they zoom.',
  'On the counter, they each eat one rainbow sprinkle. Crunch. POP! POP! {name} and Lumi are big again, just as the door opens.',
  'Mum looks around the kitchen. “Why,” asks Mum, “is there a raisin on top of the toaster?” “No idea,” say {name} and Lumi. Then Lumi sniffs the pepper. “Ah… ah…” “NO!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Mum is hanging washing in the garden. “Snack in five minutes!” she calls. On the kitchen shelf, {name} and Lumi find a tin from Auntie Fennel. It says: A PINCH OF SMALL.',
  '“Don’t sniff it,” says {name}. Lumi sniffs it. “Ah… ah… ah-CHOO!” A puff of glittery dust goes everywhere, all over both of them. Pop! Pop!',
  'Suddenly {name} and Lumi are snack size, smaller than the salt shaker! “Everything all right in there?” calls Mum from the garden. “FINE!” calls {name}, very loudly.',
  'The lid of the tin says: TO GROW BACK, EAT ONE SPRINKLE FROM THE TOP OF THE COOKIE JAR. The cookie jar is miles away, across the cereal lake.',
  'Halfway across, a raisin rolls toward them like a big, wrinkly, purple boulder! They jump aside just in time. Lumi sniffs it all over. “It’s very squishy for a boulder,” says Lumi. “I’m keeping it.”',
  'Next is the toaster, unplugged and cold. Up close, it’s a shiny silver rocket, and they can see their own funny faces in it. Lumi parks the raisin on top. “Three, two, one, blast off!” they shout.',
  'Then they reach the cookie jar. It’s as tall as a mountain and slippery as ice. Up they climb, a little way, and down they slide. Bump! “Again,” says Lumi. Bump!',
  '“Everything all right in there?” calls Mum. “FINE!” squeaks {name}, in the smallest loud voice ever. Then {name} spots the tea towel and Mum’s apron hanging right beside the jar.',
  'Up, up they climb, to the very top of the lid. A little dish of rainbow sprinkles is waiting there. Lumi sniffs them and opens wide. “Wait!” says {name}. “If we grow up here, we’ll fall!”',
  '“Down first!” Mum’s big wooden spoon is leaning against the jar, just like a playground slide. “One, two, three…” Wheee! Down they zoom, with a dish of sprinkles held tight.',
  'Safe on the counter, they each eat one rainbow sprinkle. Crunch. It tastes like birthdays. POP! POP! {name} and Lumi are big again, just as the back door opens.',
  'Mum looks slowly around the kitchen. A cereal ring floats in the milk. Tiny footprints cross the sugar. “Why,” asks Mum, “is there a raisin on top of the toaster?” “No idea,” say {name} and Lumi. Then Lumi sniffs the pepper. “Ah… ah…” “NO!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Mum is hanging washing in the garden. “Snack in five minutes!” she calls. On the kitchen shelf, behind the honey, {name} and Lumi find a dusty tin from Auntie Fennel’s travels. It says: A PINCH OF SMALL.',
  '“Don’t sniff it,” says {name}. Lumi sniffs it. Of course Lumi sniffs it. “Ah… ah… ah-CHOO!” A puff of glittery dust goes everywhere, all over both of them. Pop! Pop!',
  'Suddenly {name} and Lumi are snack size, smaller than the salt shaker and about as tall as a teaspoon. “Everything all right in there?” calls Mum from the garden. “FINE!” calls {name}, very loudly.',
  'The lid of the tin says: TO GROW BACK, EAT ONE SPRINKLE FROM THE TOP OF THE COOKIE JAR. The cookie jar is miles away, at the far end of the counter, across the cereal lake.',
  'Halfway across, a raisin rolls toward them like a big, wrinkly, purple boulder! They leap aside just in time. Lumi sniffs it all over, nose twitching. “Hmm,” says Lumi. “It’s very squishy for a boulder. I’m keeping it.”',
  'Next is the toaster, unplugged and cold. Up close, it’s a shiny silver rocket ship, and they can see their own stretched, funny faces in its side. Lumi parks the raisin on top, for safekeeping. “Three, two, one, blast off!” they shout, and nothing happens, gloriously.',
  'Then they reach the cookie jar. It’s as tall as a mountain and as slippery as an ice rink. Up they climb, a little way, and down they slide. Bump! “Again,” says Lumi. Bump! “Again!” Bump!',
  '“Everything all right in there?” calls Mum. “FINE!” squeaks {name}, in the smallest loud voice in the world. Then {name} spots the stripy tea towel and Mum’s apron hanging right beside the jar.',
  'Up, up they climb, all the way to the top of the lid. Lumi’s nose finds a little dish of rainbow sprinkles, shining. Lumi opens wide. “Wait!” says {name}. “If we grow up here, we’ll knock the jar and fall!”',
  '“Down first!” Mum’s big wooden spoon is leaning against the jar, smooth and shiny, just like a playground slide. “One, two, three…” Wheee! Down they zoom, holding the dish of sprinkles very tight.',
  'Safe on the counter, they each eat one rainbow sprinkle. Crunch. It tastes like a birthday party. POP! POP! {name} and Lumi are big again, just as the back door swings open.',
  'Mum looks slowly around the kitchen. A cereal ring floats in the milk. Tiny footprints cross the spilled sugar. “Why,” asks Mum, “is there a raisin on top of the toaster?” “No idea,” say {name} and Lumi together. Then Lumi sniffs the pepper pot. “Ah… ah…” “NO!” says everybody.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Mum is hanging washing in the garden. “Snack in five minutes!” she calls through the window. On the kitchen shelf, behind the honey, {name} and Lumi find a dusty tin from Auntie Fennel’s travels. The label says: A PINCH OF SMALL.',
  '“Don’t sniff it,” says {name}. Lumi sniffs it. Of course Lumi sniffs it. “Ah… ah… ah-CHOO!” A puff of glittery dust bursts out and settles all over both of them, like sugar on a doughnut. Pop! Pop!',
  'Suddenly {name} and Lumi are snack size, smaller than the salt shaker and about as tall as a teaspoon. “Everything all right in there?” calls Mum from the garden. “FINE!” calls {name}, very loudly and very quickly.',
  'Tiny writing on the lid of the tin says: TO GROW BACK, EAT ONE SPRINKLE FROM THE TOP OF THE COOKIE JAR. The cookie jar is miles away, at the far end of the counter, on the other side of the cereal lake.',
  'Halfway across, a raisin rolls toward them like a big, wrinkly, purple boulder! They leap aside just in time. Lumi sniffs it all over, nose twitching, like a very serious scientist. “Hmm,” says Lumi. “It’s very squishy, for a boulder. I’m keeping it.”',
  'Next is the toaster, unplugged and perfectly cold. Up close, it’s a shiny silver rocket ship, and they can see their own stretched, wobbly faces in its side. Lumi parks the raisin on top, for safekeeping. “Three, two, one, blast off!” they shout, and absolutely nothing happens, which is still very exciting.',
  'Then they reach the cookie jar. It’s as tall as a mountain and as slippery as an ice rink. Up they climb, a tiny way, and down they slide. Bump! “Again,” says Lumi, delighted. Bump! “Again!” Bump!',
  '“Everything all right in there?” calls Mum. “FINE!” squeaks {name}, in the smallest loud voice in the whole world. Then {name} notices something useful: a stripy tea towel and Mum’s apron hanging from the hook right beside the jar.',
  'Up, up they climb, all the way to the top of the lid. Lumi’s nose finds a little dish of rainbow sprinkles, shining like tiny jewels. Lumi opens wide. “Wait!” says {name}. “If we grow up here, we’ll knock the jar over and fall!”',
  '“Down first!” Mum’s big wooden spoon is leaning against the jar, smooth and shiny, exactly like a playground slide. “One, two, three…” Wheee! Down they zoom, holding the precious dish of sprinkles very, very tight.',
  'Safe on the counter, they each eat one rainbow sprinkle. Crunch. It tastes like a birthday party and a sunny day mixed together. POP! POP! {name} and Lumi are their own size again, just as the back door swings open.',
  'Mum looks slowly around the kitchen. A cereal ring floats in the milk. Tiny footprints cross the spilled sugar. The tin is on the floor. “Why,” asks Mum, “is there a raisin on top of the toaster?” “No idea,” say {name} and Lumi together. Then Lumi sniffs the pepper pot. “Ah… ah…” “NO!” says everybody.',
];

export default {
  id: 'shrink-down-to-snack-size',
  title: 'Shrink Down to Snack Size',
  mood: 'daytime',
  genre: 'funny',
  voice: 'family-talk',
  touches: ['tiny-world', 'silly-food'],
  blurb:
    'One sneeze from a tin called A Pinch of Small, and {name} and Lumi are snack size in the kitchen, with a cereal lake to cross and a cookie jar to climb before Mum comes in.',
  lesson: 'Stop and think before you leap, even when you’re in a hurry.',
  artStyle:
    'Bold, bouncy risograph-style picture-book art in tomato red, sunny yellow, teal and pink, with grainy overlapping inks and big shapes seen from a tiny point of view. The kitchen counter is a giant landscape: a cereal bowl as a milky lake with floating rings, a raisin like a wrinkly purple boulder, a silver toaster that reflects stretched funny faces, a tall glass cookie jar like a mountain with a little dish of rainbow sprinkles on its lid, a big wooden spoon leaning on it like a slide. Auntie Fennel’s tin is dented and covered in travel stickers. Mum appears only as a voice bubble from the garden window, washing on the line outside, until the last page. Lumi is a small orange fox with a white-tipped tail and a nose that sniffs absolutely everything, carrying a raisin like a prize. Fast, funny, sunny, never scary.',
  scenes: [
    'Lumi and {name} finding a dented tin labeled A PINCH OF SMALL on the shelf.',
    'Lumi sneezing; glittery dust puffing everywhere.',
    'Snack-sized {name} and Lumi next to a giant salt shaker; Mum’s voice from the window.',
    'A cereal bowl like a milky lake with floating cereal rings.',
    'A raisin rolling at them like a wrinkly purple boulder.',
    'Both standing on a cold silver toaster, their faces stretched in its shine.',
    'Sliding down the slippery glass cookie jar.',
    'A stripy tea towel and an apron hanging by the jar.',
    'On the jar lid beside a little dish of rainbow sprinkles; {name} holding up a hand.',
    'Zooming down Mum’s wooden spoon like a slide.',
    'POP! {name} and Lumi big again as the back door opens.',
    'Mum staring at a raisin on top of the toaster while Lumi sniffs the pepper pot.',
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
      ask: 'How should {name} and Lumi cross the cereal lake: on a cereal ring, or on a cornflake?',
      options: [
        {
          icon: '⭕',
          label: 'A cereal ring',
          line: '{name} and Lumi climb onto a crunchy cereal ring, like a boat. Paddle, paddle!',
        },
        {
          icon: '🥣',
          label: 'A cornflake',
          line: '{name} and Lumi climb onto a big golden cornflake, like a raft. Paddle, paddle!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} climb up: the stripy tea towel, or Mum’s apron?',
      options: [
        {
          icon: '🧺',
          label: 'The tea towel',
          line: '{name} and Lumi grab the stripy tea towel, hand over paw.',
        },
        {
          icon: '🎀',
          label: 'Mum’s apron',
          line: '{name} and Lumi grab Mum’s apron strings, hand over paw.',
        },
      ],
    },
  ],
} satisfies StarterStory;
