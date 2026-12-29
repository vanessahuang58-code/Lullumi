import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Sir Slowly is hungry.',
  'Monday: one leaf. Munch!',
  'Tuesday: two strawberries.',
  'Wednesday: three pea pods.',
  'Thursday: four carrots.',
  'Friday: five apple peels.',
  'Saturday: a sock?!',
  'Oh no. Tummy ache.',
  'Sunday: {name} brings one cucumber.',
  'Ahh. Better!',
  'A bigger shell!',
  'A purple stripe. Splendid!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Sir Slowly is a tiny snail. He lives in a box of flowers by {name}’s window. And he is very hungry!',
  'On Monday, he eats one green leaf. “Yum,” says Sir Slowly. “But I’m still hungry.”',
  'On Tuesday, he eats two strawberries. “Yum. But I’m still hungry.”',
  'On Wednesday, he eats three pea pods. Pop, pop, pop! He’s still hungry!',
  'On Thursday, he eats four slices of carrot. Crunch, crunch! He’s still hungry!',
  'On Friday, he eats five curly apple peels. He’s STILL hungry!',
  'On Saturday, {name} has a party. Sir Slowly eats a paper hat, a napkin and a sock! Those aren’t food!',
  'That night, his tummy hurts. “Ohhh,” says Sir Slowly.',
  'On Sunday, {name} gives him just one thing to eat. It’s a cool slice of cucumber.',
  'Sir Slowly eats it very slowly. “Ahh. Now my tummy feels good. And I’m not hungry!”',
  'And look! All that good food helped him grow. His shell is bigger now!',
  'There’s a purple crayon left from the party. Sir Slowly draws a stripe on his new, big shell. He loves it!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In {name}’s window box on Larkspur Street lives a tiny snail called Sir Slowly. And Sir Slowly is very hungry.',
  'On Monday he eats through one lettuce leaf. Munch, munch. “Splendid,” says Sir Slowly. “But I am still peckish.”',
  'On Tuesday he eats through two strawberries. Slurp, slurp. “Splendid,” says Sir Slowly. “But I am still peckish.”',
  'On Wednesday he eats through three pea pods. Pop, pop, pop. “Splendid. But I am still peckish.”',
  'On Thursday he eats through four crunchy carrot coins. Crunch, crunch, crunch, crunch. “Still peckish!”',
  'On Friday he eats through five curly apple peels, one after another. “Splendid. But STILL peckish!”',
  'On Saturday, {name} has a party. Sir Slowly nibbles a paper hat, a napkin, a balloon string, a stripy sock, and the tip of a purple crayon.',
  'That night, Sir Slowly lies on his back on a leaf. “Ohhh,” he groans. “My tummy is not splendid.”',
  'On Sunday morning, {name} brings Sir Slowly just one thing: one cool, green, round slice of cucumber.',
  'Sir Slowly eats it very, very slowly. “Ahh,” he sighs. “Splendid. And for once, not peckish at all.”',
  'Then {name} looks closer. Sir Slowly’s shell has grown one whole spiral bigger!',
  'There is one thing left from the party: a purple crayon, only a little nibbled. Sir Slowly draws a stripe round his shell. Splendid!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In {name}’s window box, four floors up on Larkspur Street, lives a tiny snail called Sir Slowly. He has a grand name, a plain brown shell, and a very empty tummy.',
  'On Monday he eats through one lettuce leaf, leaving a hole shaped like a cloud. Munch, munch. “Splendid,” says Sir Slowly. “But I am still peckish.”',
  'On Tuesday he eats through two strawberries, seeds and all. Slurp, slurp. “Splendid,” says Sir Slowly, wiping his face. “But I am still peckish.”',
  'On Wednesday he eats through three pea pods. Pop, pop, pop. {name} counts the peas rolling away. “Splendid,” says Sir Slowly. “But I am still peckish.”',
  'On Thursday he eats through four crunchy carrot coins. Crunch, crunch, crunch, crunch. Did you know a snail has thousands of tiny teeth? “Still peckish!”',
  'On Friday he eats through five curly apple peels, one after another, like spaghetti. “Splendid,” says Sir Slowly, a little louder. “But I am STILL peckish!”',
  'On Saturday, {name} has a party, and Sir Slowly sneaks onto the table. He nibbles one paper hat, one napkin, one balloon string, one stripy sock, and the tip of one purple crayon.',
  'That night, Sir Slowly lies flat on a leaf with his eyes drooping. “Ohhh,” he groans. “Sock is not a snack. My tummy is not splendid at all.”',
  'On Sunday morning, {name} tiptoes to the window box with just one thing: one cool, green, round slice of cucumber, still dripping from the fridge.',
  'Sir Slowly eats it very, very slowly, the way a snail should. “Ahh,” he sighs. “Splendid. And for the first time all week, not peckish at all.”',
  'Then {name} looks closer and gasps. All that eating has done something. Sir Slowly’s shell has grown one whole new spiral, round and shiny at the edge!',
  'There is one thing left from the party: the purple crayon, only a little nibbled. Sir Slowly holds it carefully and draws a stripe all the way round his new shell. Splendid!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In {name}’s window box, four floors up on Larkspur Street, lives a tiny snail called Sir Slowly. He has a very grand name, a plain brown shell, and a very, very empty tummy.',
  'On Monday he eats through one lettuce leaf, leaving a hole shaped like a cloud. Munch, munch. “Splendid,” says Sir Slowly, bowing his feelers. “But I am still peckish.”',
  'On Tuesday he eats through two strawberries, seeds and all, until his face is pink. Slurp, slurp. “Splendid,” says Sir Slowly, wiping his chin on a leaf. “But I am still peckish.”',
  'On Wednesday he eats through three pea pods. Pop, pop, pop. {name} counts the little green peas rolling across the window sill. “Splendid,” says Sir Slowly. “But I am still peckish.”',
  'On Thursday he eats through four crunchy carrot coins. Crunch, crunch, crunch, crunch. Did you know a snail has thousands of tiny teeth on its tongue? “Splendid. But still peckish!”',
  'On Friday he eats through five curly apple peels, one after another, slurping them up like spaghetti. “Splendid,” says Sir Slowly, a little louder. “But I am STILL peckish!”',
  'On Saturday, {name} has a party, and Sir Slowly sneaks onto the table. He nibbles one paper hat, one paper napkin, one balloon string, one stripy sock, and the tip of one purple crayon.',
  'That night, Sir Slowly lies flat on a leaf with his eyes drooping on their stalks. “Ohhh,” he groans. “I have learned that a sock is not a snack. My tummy is not splendid at all.”',
  'On Sunday morning, {name} tiptoes to the window box with just one thing: one cool, green, round slice of cucumber, still dripping from the fridge, and the right size for a very small tummy.',
  'Sir Slowly eats it very, very slowly, the way a snail is meant to eat. “Ahh,” he sighs, and his eyes come back up. “Splendid. And for the first time all week, not peckish at all.”',
  'Then {name} looks closer and gasps. All that eating has done something wonderful. Sir Slowly’s shell has grown one whole new spiral, round and shiny at the edge, like a fresh curl of ribbon!',
  'There is one thing left from the party: the purple crayon, only a little nibbled. Sir Slowly holds it very carefully and draws a stripe all the way round his brand-new spiral. Splendid!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In {name}’s window box, four floors up on Larkspur Street, between the basil and a chipped blue flowerpot, lives a tiny snail called Sir Slowly. He has a very grand name, a plain brown shell, and a very, very empty tummy.',
  'On Monday he eats through one lettuce leaf, leaving a hole shaped exactly like a cloud. Munch, munch. “Splendid,” says Sir Slowly, bowing his feelers as if a king had served it. “But I am still peckish.”',
  'On Tuesday he eats through two strawberries, seeds and all, until his whole face is pink. Slurp, slurp. “Splendid,” says Sir Slowly, wiping his chin on the edge of a leaf. “But I am still peckish.”',
  'On Wednesday he eats through three pea pods. Pop, pop, pop. {name} counts the little green peas as they roll across the window sill and drop into the basil. “Splendid,” says Sir Slowly. “But I am still peckish.”',
  'On Thursday he eats through four crunchy carrot coins. Crunch, crunch, crunch, crunch. Did you know a snail has thousands of tiny teeth on its tongue, like a little nail file? “Splendid. But still peckish!”',
  'On Friday he eats through five curly apple peels, one after another, slurping them up like long, sweet spaghetti. “Splendid,” says Sir Slowly, a little louder than a snail usually speaks. “But I am STILL peckish!”',
  'On Saturday, {name} has a party, and while everyone is singing, Sir Slowly sneaks onto the table. He nibbles one paper hat, one paper napkin, one balloon string, one stripy sock, and the very tip of one purple crayon.',
  'That night, Sir Slowly lies flat on a leaf with his eyes drooping sadly on their stalks. “Ohhh,” he groans. “Tonight I have learned that a sock is not a snack, and neither is a crayon. My tummy is not splendid at all.”',
  'On Sunday morning, {name} tiptoes to the window box with just one thing: one cool, green, round slice of cucumber, still dripping from the fridge, which is exactly the right size for a very small, very sorry tummy.',
  'Sir Slowly eats it very, very slowly, the way a snail is meant to eat, one tiny scrape at a time. “Ahh,” he sighs, and his eyes come all the way back up. “Splendid. And for the first time all week, not peckish at all.”',
  'Then {name} looks closer and gasps. All that eating has done something wonderful. Snails grow their shells at the open edge, and Sir Slowly’s shell has grown one whole new spiral, round and shiny, like a fresh curl of ribbon!',
  'There is one thing left from the party: the purple crayon, only a little nibbled. Sir Slowly holds it very carefully and draws a stripe all the way round his brand-new spiral. Now he has a grand name and a grand shell. Splendid!',
];

export default {
  id: 'seven-days-of-snacks-for-a-snail',
  title: 'Seven Days of Snacks for a Snail',
  mood: 'daytime',
  genre: 'funny',
  voice: 'counting-days',
  touches: ['counting-along', 'silly-food'],
  blurb:
    'Monday, one lettuce leaf. Tuesday, two strawberries. By Saturday, Sir Slowly the very polite snail is nibbling party hats and socks! Can {name} find the one snack that makes everything splendid?',
  lesson: 'More isn’t always better; sometimes just one good thing is enough.',
  artStyle:
    'Cheerful, glossy painted-paper collage in the style of a classic counting book, but with its own look: thick brushy acrylic papers cut into bold shapes, each food glowing against crisp white space, with a little die-cut-style hole eaten through every snack. The setting is a sunny window box four floors up, with basil, a chipped blue flowerpot and a view of rooftops and chimney pots. Sir Slowly is a tiny, dignified snail with long eye-stalks, a monocle-shaped dewdrop over one eye and a plain brown spiral shell that grows a new curl and gets a bold purple stripe at the end. Foods are bright and counted big: one green leaf, two red strawberries, three pea pods, four orange carrot coins, five curly apple peels. Funny, sunny and warm.',
  scenes: [
    'Sir Slowly in the window box above Larkspur Street, rooftops behind.',
    'Monday: one lettuce leaf with a cloud-shaped hole in it.',
    'Tuesday: two strawberries, and a pink-faced snail.',
    'Wednesday: three pea pods, peas rolling across the sill.',
    'Thursday: four orange carrot coins with neat bites out of them.',
    'Friday: five curly apple peels like spaghetti.',
    'Saturday: the party table, a paper hat, napkin, balloon string, sock and crayon, all nibbled.',
    'Night: Sir Slowly flat on a leaf with drooping eyes and a sore tummy.',
    'Sunday: {name} carrying one cool cucumber slice to the window box.',
    'Sir Slowly happily nibbling the cucumber, eyes back up.',
    '{name} gasping at a new shiny spiral on the shell.',
    'Sir Slowly drawing a purple stripe round his shell with the crayon.',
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
      ask: 'How should {name} serve Sir Slowly his first snack: with a big “Snack time!” or a fancy bow?',
      options: [
        {
          icon: '📣',
          label: '“Snack time!”',
          line: '{name} calls, “Snack time, Sir Slowly!”',
        },
        {
          icon: '🎩',
          label: 'A fancy bow',
          line: '{name} bows low. “Your snack, Sir Slowly.”',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} help Sir Slowly through the night: hum a soft song, or tuck a cool leaf over him?',
      options: [
        {
          icon: '🎵',
          label: 'Hum a soft song',
          line: '{name} hums a soft tummy song until morning comes.',
        },
        {
          icon: '🍃',
          label: 'Tuck a cool leaf',
          line: '{name} tucks a cool, damp leaf over Sir Slowly until morning comes.',
        },
      ],
    },
  ],
} satisfies StarterStory;
