import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Dad! The egg wiggled!',
  'Crack! Hello, Sprig!',
  'Crayon? Achoo! No.',
  'Sunshine! Yum!',
  '{name} makes a chart.',
  'Park day? Oh.',
  'Sunny bench. Ahh.',
  'Shh. Something’s happening.',
  'Leaf wings!',
  'Loop-de-loop!',
  'Back in the book. Night!',
  'Another egg? Oh no.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} has a book full of stickers. One sticker is an egg. “Dad! The egg just moved!” “Stickers don’t move,” says Dad.',
  'Crack! The egg opens! A tiny green critter comes out. It has a little plant on its head. “I’ll call it Sprig,” says {name}.',
  '“What does Sprig eat?” asks Dad. “Crayons!” says Bitsy, {name}’s little sister. Sprig tries one. Achoo! Green scribbles come out! No, Sprig doesn’t eat crayons.',
  'Then Sprig walks to the sunny window and starts to glow! “It eats sunshine!” says {name}. “It’s just like a plant,” says Dad.',
  '{name} makes a list to take care of Sprig. Sun in the morning. Water at lunch. Then a nap.',
  '{name}’s friends come by. “Let’s go to the park!” But Sprig needs sunshine now. What can {name} do?',
  '{name} takes Sprig to the park too! They find a bench with lots of sun. Ahh. Sprig loves it.',
  'Sprig glows and glows. Then Sprig curls up inside a leaf. “Is Sprig okay?” asks Bitsy. “Shh,” says Dad. “Wait and see.”',
  'The leaf opens. Look! Sprig grew wings, just like a butterfly! Flutter, flutter!',
  'Sprig flies up, over and all around. Then Sprig lands right on {name}’s nose. That tickles!',
  'At bedtime, Sprig flies back into the sticker book. Now Sprig is a sticker again, with a big smile. Goodnight, Sprig.',
  'Dad turns the page. There’s another egg sticker. It moves! “Oh no,” says Dad.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s a rainy Saturday. {name} is looking at the sticker book: a rocket, a strawberry, a shiny unicorn, and one egg. “Dad! The egg just wiggled!”',
  'Crack! Out pops a tiny green critter the size of a jelly bean, with a sprout on its head. “I’ll call it Sprig,” says {name}.',
  'Dad whispers like a nature show: “What does the wild sticker critter eat?” “Crayons!” says Bitsy, {name}’s little sister. Sprig sneezes green scribbles on the wall.',
  'Sprig toddles over to a stripe of sunshine on the windowsill and starts to glow. “It eats sunshine!” says {name}. “Like a plant,” says Dad.',
  'So {name} makes a chart for the fridge: sunshine in the morning, one spoon of water at lunch, a nap in a matchbox bed.',
  'The next day, friends knock. “Come to the park!” But it’s Sprig’s sunshine time, and clouds are coming. “Dad, can you do it?”',
  '“I could,” says Dad. “But Sprig’s your pet.” {name} thinks. Then {name} brings Sprig to the park and finds the sunniest bench.',
  'Sprig drinks up the sun, glows brighter and brighter, and then curls up inside a leaf. “Is it broken?” asks Bitsy. “Shh,” whispers Dad.',
  'Slowly, slowly, the leaf unfolds. Sprig has two leafy wings! Flutter, flutter, flutter. “Whoa,” say all the friends.',
  'Sprig does a loop-de-loop round the slide, zooms round {name}’s head, and lands right on {name}’s nose. Tickly!',
  'At bedtime, Sprig flies back into the sticker book and settles on the page, flat and smiling. “Having a pet is a big job,” says {name}.',
  '“The best kind of job,” says Dad, and turns the page. There’s another egg sticker. It wiggles. Dad whispers, “Oh no.” Bitsy claps.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s a rainy Saturday. {name} is flipping through the sticker book: a rocket, a strawberry, a shiny unicorn, and one plain speckled egg. The egg wiggles. “Dad! DAD! My sticker just moved!”',
  '“Stickers don’t move, love,” says Dad, peering over. Crack! Out pops a tiny green critter the size of a jelly bean, with a little sprout on its head. “I’ll call it Sprig,” says {name}.',
  'Dad always talks like a nature show when something is exciting. “Here we see the rare sticker critter,” he whispers. “But what does it eat?” “Crayons!” says Bitsy, {name}’s little sister. Sprig sneezes green scribbles on the wall.',
  'Then Sprig toddles over to a stripe of sunshine on the windowsill and starts to glow, like a night-light. “It eats sunshine!” says {name}. “Like a plant,” says Dad. “Plants use sunlight to make food.”',
  'So {name} makes a care chart for the fridge. Sunshine in the morning. One teaspoon of water at lunch. A nap in a matchbox bed with a sock for a blanket. Bitsy draws a heart on it.',
  'The next day, friends knock on the door. “Come to the park!” But it’s Sprig’s sunshine time, and grey clouds are rolling over the house. “Dad, can you do Sprig’s sunshine?”',
  '“I could,” says Dad. “But Sprig’s your pet, and pets need us even on park days.” {name} thinks hard. Then {name} brings Sprig along to the park and finds the sunniest bench of all.',
  'Sprig soaks up the sun, glows brighter and brighter, and then curls up inside a leaf like a tiny burrito. “Is it broken?” asks Bitsy. “Shh,” whispers Dad. “Something’s happening.”',
  'Slowly, slowly, the leaf unfolds. Sprig has grown two leafy wings, green and see-through, like stained glass! Flutter, flutter, flutter. “Whoa,” say all the friends at the park, all at once.',
  'Sprig does a loop-de-loop round the slide, zooms twice round {name}’s head, and lands right on {name}’s nose. It tickles. {name} goes cross-eyed trying to look at it.',
  'At bedtime, Sprig flies back into the sticker book and settles onto the page, flat and smiling, ready for sleep. “Having a pet is a really big job,” says {name}, closing the book gently.',
  '“The best kind of job,” says Dad. He turns the page. There’s another egg sticker. It wiggles. Dad, in his nature-show whisper: “Oh no.” Bitsy claps. {name} goes to get a bigger chart.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s a rainy Saturday. {name} is flipping through the sticker book on the rug: a rocket, a strawberry, a shiny unicorn, and one plain speckled egg in the corner. The egg wiggles. “Dad! DAD! My sticker just moved!”',
  '“Stickers don’t move, love,” says Dad, peering over his tea. Crack! Out pops a tiny green critter the size of a jelly bean, with a little curly sprout on its head. “I’ll call it Sprig,” says {name}.',
  'Dad always talks like a nature show when something is exciting. “Here we see the rare sticker critter,” he whispers. “But what does it eat?” “Crayons!” says Bitsy, {name}’s little sister. Sprig nibbles one and sneezes green scribbles all over the wall.',
  'Then Sprig toddles over to a stripe of sunshine on the windowsill and starts to glow, soft as a night-light. “It eats sunshine!” says {name}. “Like a plant,” says Dad. “Plants use sunlight to make their own food.”',
  'So {name} makes a care chart for the fridge. Sunshine in the morning. One teaspoon of water at lunch. A nap in a matchbox bed with a sock for a blanket. Bitsy draws a wobbly heart at the bottom.',
  'The next day, friends knock on the door. “Come to the park!” But it’s Sprig’s sunshine time, and grey clouds are rolling over the house. “Dad, can you just do Sprig’s sunshine today?”',
  '“I could,” says Dad. “But Sprig’s your pet, and pets need us even on park days.” {name} thinks hard about that. Then {name} brings Sprig along to the park and finds the sunniest bench of all.',
  'Sprig soaks up the sun, glows brighter and brighter, and then curls up inside a leaf like a tiny green burrito. “Is it broken?” asks Bitsy. “Shh,” whispers Dad, in his nature-show voice. “Something’s happening.”',
  'Slowly, slowly, the leaf unfolds. Sprig has grown two leafy wings, green and see-through, like stained glass in a window! Flutter, flutter, flutter. “Whoa,” say all the friends at the park, all at the same time.',
  'Sprig does a loop-de-loop round the slide, zooms twice round {name}’s head, and lands right on {name}’s nose. It tickles. {name} goes completely cross-eyed trying to look at it. Sprig waves.',
  'At bedtime, Sprig flies back into the sticker book and settles onto the page, flat and smiling, wings folded, ready for sleep. “Having a pet is a really big job,” says {name}, closing the book very gently.',
  '“The best kind of job,” says Dad. He turns the page. There’s another egg sticker. It wiggles. Dad, in his nature-show whisper: “Oh no.” Bitsy claps her hands. {name} goes to get a much bigger chart.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s a rainy Saturday, the kind with nothing to do. {name} is flipping through the sticker book on the rug: a rocket, a strawberry, a shiny unicorn, and one plain speckled egg in the corner that came free with a banana. The egg wiggles. “Dad! DAD! My sticker just moved!”',
  '“Stickers don’t move, love,” says Dad, peering over his tea. Crack! Out pops a tiny green critter the size of a jelly bean, with a little curly sprout on its head and two dot eyes. It blinks at {name}. “I’ll call it Sprig,” says {name}.',
  'Dad always talks like a nature show when something is exciting. “Here we see the rare sticker critter,” he whispers, “newly hatched. But what does it eat?” “Crayons!” says little Bitsy, who thinks everything eats crayons. Sprig nibbles one and sneezes green scribbles all over the wall.',
  'Then Sprig toddles over to a stripe of sunshine on the windowsill and starts to glow, soft as a night-light. “It eats sunshine!” says {name}. “Like a plant,” says Dad, nodding. “Plants use sunlight to make their own food. It’s called photosynthesis. Don’t ask me to spell it.”',
  'So {name} makes a care chart for the fridge. Sunshine in the morning. One teaspoon of water at lunch, not two, because two makes Sprig burp bubbles. A nap in a matchbox bed with a sock for a blanket. Bitsy draws a wobbly heart at the bottom.',
  'The next day, friends knock on the door. “Come to the park!” But it’s Sprig’s sunshine time, and grey clouds are rolling over the house like big woolly sheep. “Dad, can you just do Sprig’s sunshine today? Please? Just this once?”',
  '“I could,” says Dad, kindly. “But Sprig’s your pet, and pets need us even on park days. That’s the deal.” {name} thinks hard about that. Then {name} has an idea, brings Sprig along to the park, and finds the sunniest bench of all.',
  'Sprig soaks up the sun, glows brighter and brighter, and then curls up inside a leaf like a tiny green burrito. “Is it broken?” asks Bitsy, worried. “Shh,” whispers Dad, in his nature-show voice. “Something truly extraordinary is happening.”',
  'Slowly, slowly, the leaf unfolds. Sprig has grown two leafy wings, green and see-through, like stained glass in a church window! Flutter, flutter, flutter. “Whoa,” say all the friends at the park, all at exactly the same time.',
  'Sprig does a loop-de-loop round the slide, zooms twice round {name}’s head, and lands right on the tip of {name}’s nose. It tickles terribly. {name} goes completely cross-eyed trying to look at it, and Sprig waves back, very pleased with the view.',
  'At bedtime, Sprig flies back into the sticker book and settles onto the page, flat and smiling, wings folded neatly, ready for sleep. “Having a pet is a really big job,” says {name}, closing the book very, very gently so as not to squash anyone.',
  '“The best kind of job,” says Dad. He turns the page. There’s another egg sticker. It wiggles. Dad, in his nature-show whisper: “Oh no. Here we see a very tired father.” Bitsy claps her hands. {name} goes to get a much, much bigger chart.',
];

export default {
  id: 'sticker-critter-who-hatched',
  title: 'The Sticker Critter Who Hatched',
  mood: 'daytime',
  genre: 'magic',
  voice: 'family-talk',
  touches: ['collect-them', 'pretend-turns-real'],
  blurb:
    'On a rainy Saturday, an egg sticker in {name}’s sticker book hatches into Sprig, a tiny critter who needs sunshine, water and naps, even on park days.',
  lesson: 'Caring for a pet is a big job, and the best kind of job.',
  artStyle:
    'Cozy, everyday crayon-and-colored-pencil art with real paper texture and little sticker borders, like a family scrapbook: a lived-in living room on a rainy Saturday, a rug, a sticker book full of rockets, strawberries and a shiny unicorn, a speckled egg sticker, a fridge with a hand-drawn care chart, a matchbox bed with a sock blanket, a sunny park with a red slide and benches. Sprig is a jelly-bean-sized bright green critter with dot eyes and a curly sprout, later with two see-through leafy wings like stained glass. Dad is tall and rumpled with a mug of tea and a cardigan; little sister Bitsy is a toddler with bunches and crayon marks on her hands. Warm, funny and true to life, never scary.',
  scenes: [
    'The child on the rug with a sticker book, the egg sticker wiggling; Dad with tea.',
    'A tiny green critter with a sprout popping out of the sticker egg.',
    'Sprig sneezing green crayon scribbles on the wall; Bitsy holding a crayon.',
    'Sprig glowing in a stripe of sunshine on the windowsill.',
    'A hand-drawn care chart on the fridge with a wobbly heart.',
    'Friends at the door; grey clouds over the house.',
    'The child at the park on the sunniest bench with Sprig.',
    'Sprig curled in a leaf like a tiny burrito; Dad whispering.',
    'Sprig unfolding two leafy stained-glass wings; friends amazed.',
    'Sprig doing a loop-de-loop and landing on the child’s nose.',
    'Sprig settling back into the sticker book at bedtime.',
    'Dad turning the page to a second wiggling egg sticker.',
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
      ask: 'What should {name} try feeding Sprig next?',
      options: [
        {
          icon: '🫐',
          label: 'A blueberry',
          line: '{name} offers a blueberry. Sprig sniffs it and shakes that little sprout. No, thank you.',
        },
        {
          icon: '🍪',
          label: 'A cookie crumb',
          line: '{name} offers a cookie crumb. Sprig sniffs it and shakes that little sprout. No, thank you.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Where should Sprig sit on the sunny bench with {name}?',
      options: [
        {
          icon: '☕',
          label: 'In a teacup',
          line: 'Sprig sits in a teacup beside {name}, as proud as a tiny king.',
        },
        {
          icon: '👖',
          label: 'In a pocket',
          line: 'Sprig peeks out of {name}’s pocket, with just the sprout showing.',
        },
      ],
    },
  ],
} satisfies StarterStory;
