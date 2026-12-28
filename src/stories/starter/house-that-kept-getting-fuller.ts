import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Plink, plink, rain!',
  'Knock, knock! A duck!',
  'Duck. Goose!',
  'Duck, goose, goat!',
  'And Granny Goat!',
  'Mice! Ratta-tat!',
  'A soggy sheep!',
  'Squish! Squeeze! Creak!',
  'A tiny ladybug.',
  '“Come in!” says {name}. POP!',
  'Out! Rainbow!',
  'Ahhh. Room again.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s raining. Plink, plink! {name} is in a little red house, warm and dry, with a cup of cocoa.',
  'Knock, knock! It’s a wet duck. “Is there room for me?” “Yes! Come in!” says {name}.',
  'Knock, knock! It’s a goose. “Is there room for me?” “Come in!” Now there’s a duck and a goose!',
  'Knock, knock! It’s a goat. “Come in!” Now there’s a duck, a goose and a goat!',
  'Knock, knock! It’s Granny Goat. She’s knitting a long scarf. “Come in!” They all move over to make room.',
  'Knock, knock! It’s seven mice with seven little drums. Ratta-tat! “Come in!”',
  'Knock, knock! It’s a big, wet sheep. “Come in!” Duck, goose, goat, Granny, mice and sheep! Squish!',
  'Now the little house is full, full, FULL! The walls push out. The house goes creak!',
  'Tap, tap. There’s a tiny ladybug at the window. “Is there room for me?” Hmm. Is there?',
  '“There’s always room for one more!” says {name}. The ladybug comes in and sits on the sheep. Now it’s TOO full! POP!',
  'The door flies open, and everyone falls out! But look! The rain has stopped!',
  'There’s a rainbow! The little house says, “Ahhh.” Now it has room again. And the ladybug stays for cocoa.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The rain comes down on Fiddlewick Lane, plink, plink, plink. {name} sits cozy in the little red house with a cup of cocoa.',
  'Knock, knock! There stands one very wet duck. “Quack. Is there room for me?” “Come in!” says {name}.',
  'Knock, knock! A honking goose. “Room for me?” So in comes the goose, next to the one wet duck.',
  'Knock, knock! A munching goat. In comes the goat, next to the goose, next to the one wet duck.',
  'Knock, knock! Granny Goat, knitting a long scarf. In she comes, next to the goat, the goose and the duck.',
  'Knock, knock! Seven mice with seven tiny drums, ratta-tat! In they march, past Granny Goat, goat, goose and duck, and the scarf wraps round them all.',
  'Knock, knock! A big soggy sheep. In squeezes the sheep, beside the mice, Granny Goat, goat, goose and duck. Squish!',
  'Now the walls bulge. The windows puff. The chimney goes squeak. The little red house is full, full, FULL.',
  'Then, tap, tap. At the window sits one tiny ladybug, as small as a cocoa crumb. “Is there room for me?”',
  '“There is always room for one more,” says {name}. The ladybug lands on the very top of the sheep. POP!',
  'The door flies open! Out tumble the sheep, the mice, Granny Goat, the goat, the goose and the duck. The rain has stopped!',
  'A rainbow shines over Fiddlewick Lane. The little red house sighs, “Ahhh.” And the ladybug stays for cocoa.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'The rain comes down on Fiddlewick Lane, plink, plink, plink. {name} sits cozy in the little red house with a cup of cocoa and a plate of toast. Nobody else is out.',
  'Knock, knock! On the step stands one very wet duck, dripping from beak to feet, holding a folded umbrella she never opens. “Quack. Is there room for me?” “Come in, come in!” says {name}.',
  'Knock, knock! A honking goose with her feathers stuck flat. “Honk! Is there room for me?” So in comes the goose, right next to the one wet duck.',
  'Knock, knock! A goat, munching the doormat. “Maaa! Room for me?” In comes the munching goat, next to the honking goose, next to the one wet duck.',
  'Knock, knock! Granny Goat, knitting a scarf as long as the lane. In she comes, next to the munching goat, the honking goose and the one wet duck.',
  'Knock, knock! Seven mice with seven tiny drums, ratta-tat-tat! In they march, past knitting Granny Goat, the munching goat, the honking goose and the one wet duck. The scarf winds round them all.',
  'Knock, knock! A big soggy sheep. In squeezes the sheep, beside the drumming mice, knitting Granny Goat, the munching goat, the honking goose and the one wet duck.',
  'Now everyone is tied up in Granny’s scarf. The walls bulge out. The windows puff like cheeks. The chimney goes squeak, and the roof lifts up a little. The little red house is full, full, FULL.',
  'Then, tap, tap, tap. At the window sits one tiny ladybug, no bigger than a crumb of toast. “Excuse me,” she says. “Is there room for me?”',
  'Everyone groans. But {name} smiles. “There is always room for one more.” The ladybug lands, light as a sneeze, on the very top of the sheep. POP!',
  'The door flies open! Out tumble the soggy sheep, the drumming mice, knitting Granny Goat, the munching goat, the honking goose and the one wet duck, still tied together like a parade. The rain has stopped!',
  'A rainbow stretches over Fiddlewick Lane. The little red house lets out a long sigh, “Ahhh,” and goes back to its shape. The ladybug stays for cocoa. And the duck opens her umbrella. It isn’t raining.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'The rain comes down on Fiddlewick Lane, plink, plink, plink. {name} sits cozy in the little red house with a cup of cocoa, a plate of toast and the whole afternoon to do nothing at all.',
  'Knock, knock! On the step stands one very wet duck, dripping from beak to feet, holding a folded umbrella she never, ever opens. “Quack. Is there room for me?” “Come in, come in!” says {name}.',
  'Knock, knock! A honking goose, her feathers stuck flat like a wet paintbrush. “Honk! Is there room for me?” So in comes the goose, right next to the one wet duck.',
  'Knock, knock! A goat, already munching the doormat. “Maaa! Is there room for me?” In comes the munching goat, next to the honking goose, next to the one wet duck.',
  'Knock, knock! Granny Goat, knitting a scarf as long as the lane, click-clack. In she comes, scarf and all, next to the munching goat, the honking goose and the one wet duck.',
  'Knock, knock! Seven mice with seven tiny drums, ratta-tat-tat! In they march in a line, past knitting Granny Goat, the munching goat, the honking goose and the one wet duck.',
  'Knock, knock! A big soggy sheep who smells like a wet sock. In squeezes the sheep, beside the drumming mice, knitting Granny Goat, the munching goat, the honking goose and the one wet duck.',
  'Now everyone is tied together in Granny’s scarf. The walls bulge out. The windows puff like cheeks full of air. The chimney goes squeak, the floor goes creak, and the roof lifts up a little. The little red house is full, full, FULL.',
  'Then, tap, tap, tap. At the window sits one tiny ladybug, no bigger than a crumb of toast, with seven neat black spots. “Excuse me,” she says. “Is there room for me?”',
  'Everyone groans, “Nooo!” But {name} smiles. “There is always room for one more.” The ladybug lands, light as a sneeze, on the very top of the woolly sheep. POP!',
  'The door flies open! Out tumble the soggy sheep, the drumming mice, knitting Granny Goat, the munching goat, the honking goose and the one wet duck, all tied together in one long, woolly parade. The rain has stopped!',
  'A rainbow stretches over Fiddlewick Lane. The little red house lets out a long sigh, “Ahhh,” and slowly goes back to its shape. The ladybug stays for cocoa, in a thimble. And the duck opens her umbrella at last. It isn’t raining.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'The rain comes down on Fiddlewick Lane, plink, plink, plink, on the roof and the gate and the garden snails. {name} sits cozy in the little red house with a cup of cocoa, a plate of buttered toast and the whole afternoon to do nothing at all.',
  'Knock, knock! On the step stands one very wet duck, dripping from beak to feet, with a puddle growing under her and a folded umbrella she never, ever opens. “Quack. Is there room for me?” “Come in, come in!” says {name}, holding the door wide.',
  'Knock, knock! A honking goose, her feathers stuck flat like a wet paintbrush, her feet slapping on the mat. “Honk! Is there room for me?” So in comes the goose, right next to the one wet duck.',
  'Knock, knock! A goat, already munching the doormat as if it were a sandwich. “Maaa! Is there room for me?” In comes the munching goat, next to the honking goose, next to the one wet duck.',
  'Knock, knock! Granny Goat, knitting a scarf as long as the lane, click-clack, click-clack. In she comes, scarf and needles and all, next to the munching goat, the honking goose and the one wet duck.',
  'Knock, knock! Seven mice with seven tiny drums, ratta-tat-tat! In they march in a perfect line, past knitting Granny Goat, the munching goat, the honking goose and the one wet duck, and now nobody can hear the rain.',
  'Knock, knock! A big soggy sheep who smells exactly like a wet sock. In squeezes the sheep, beside the drumming mice, knitting Granny Goat, the munching goat, the honking goose and the one wet duck. Squish!',
  'Now everyone is tied together in Granny’s scarf, which has not stopped growing. The walls bulge out. The windows puff like cheeks. The chimney goes squeak, the floor goes creak, the teapot rattles, and the roof lifts up a little, like a hat. The little red house is full, full, FULL.',
  'Then, tap, tap, tap. At the window sits one tiny ladybug, no bigger than a crumb of toast, with seven neat black spots and very polite feet. “Excuse me,” she says. “Is there room for me?”',
  'Everyone groans, “Nooo! Not one more!” But {name} remembers how cold the rain is, and smiles. “There is always room for one more.” The ladybug lands, light as a sneeze, on the very top of the woolly sheep. POP!',
  'The door flies open! Out tumble the soggy sheep, the drumming mice, knitting Granny Goat, the munching goat, the honking goose and the one wet duck, all tied together by Granny’s scarf in one long, woolly parade. The rain has stopped!',
  'A rainbow stretches over Fiddlewick Lane, from the chimney to the duck pond. The little red house lets out a long sigh, “Ahhh,” and slowly goes back to its shape. The ladybug stays for cocoa, in a thimble. And the duck finally opens her umbrella. It isn’t raining.',
];

export default {
  id: 'house-that-kept-getting-fuller',
  title: 'The House That Kept Getting Fuller',
  mood: 'daytime',
  genre: 'funny',
  voice: 'cumulative',
  touches: ['pile-up'],
  blurb:
    'On a rainy day, {name} opens the door to one wet duck, then a goose, a goat, Granny Goat, seven drumming mice and a soggy sheep, until the little red house is ready to burst!',
  lesson: 'There is always room for one more when you open your door with kindness.',
  artStyle:
    'Cozy cut-paper collage with soft watercolor washes and pencil lines: a little red house with a crooked chimney on Fiddlewick Lane, rain drawn as slanting silver threads, a kitchen that gets more and more crowded page after page until the walls bow out like a balloon. A white duck dripping puddles, a grey goose with flattened feathers, a brown goat chewing a striped doormat, Granny Goat in round spectacles knitting an endless mustard-yellow scarf that winds around everyone, a white duck holding a closed umbrella, seven tiny mice in red bandleader jackets with drums, a big woolly sheep heavy with rain, and one red ladybug with seven black spots. Warm reds, rainy blues and a rainbow at the end; funny and snug, nothing scary.',
  scenes: [
    'Rain on Fiddlewick Lane; {name} cozy at the window with cocoa.',
    'A dripping wet duck on the doorstep.',
    'A honking goose squeezing in beside the duck.',
    'A goat munching the doormat, joining the crowd.',
    'Granny Goat knitting a very long scarf, stepping inside.',
    'Seven mice marching in with tiny drums.',
    'A huge soggy sheep squeezing in; everyone squished.',
    'The little house bulging, windows puffed, roof lifting.',
    'A tiny ladybug tapping on the window glass.',
    'The ladybug landing on the sheep; POP!',
    'Everyone tumbling out the door, tied together in a yellow scarf.',
    'A rainbow over the little red house; the ladybug sipping cocoa from a thimble.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'The duck is dripping wet! What should {name} share with her?',
      options: [
        {
          icon: '☕',
          label: 'Warm cocoa',
          line: '{name} gives the duck a sip of warm cocoa. Ahh.',
        },
        {
          icon: '🍞',
          label: 'Toast crumbs',
          line: '{name} shares toast crumbs with the duck. Crunch!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'The tiny ladybug wants to come in. How should {name} help her?',
      options: [
        {
          icon: '🪟',
          label: 'Open the window',
          line: '{name} opens the window, just a crack.',
        },
        {
          icon: '☝️',
          label: 'Hold out a finger',
          line: '{name} holds out one finger, like a little bridge.',
        },
      ],
    },
  ],
} satisfies StarterStory;
