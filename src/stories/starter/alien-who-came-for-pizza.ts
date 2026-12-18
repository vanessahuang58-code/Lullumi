import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Pizza night! Yum!',
  'Whoosh! An alien! Hi, Zib!',
  'Crunch! He eats the box!',
  'A pizza hat! Ha, ha!',
  'Zoop! A big beam!',
  'Pizzas fly up! Whee!',
  'No pizza? Oh no!',
  'So many buttons!',
  '“That one!” says {name}.',
  'Zoop! Pizzas fly down!',
  'A pizza party!',
  'Bye, Zib! Crunch!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Friday is pizza night at {name}’s house. Nova and Lumi set the table. Yum!',
  'Whoosh! A little spaceship lands in the yard. Out pops Zib the alien. “I smelled pizza from space!”',
  'Zib takes a big bite… of the box! Crunch! Nova giggles. “The pizza is inside!”',
  'Zib loves pizza so much, he wears a slice as a hat. Cheese drips on his antenna.',
  '“More pizza, please!” Zib presses a button on his spaceship. ZOOP! A big beam shines out.',
  'Up float the pizzas from every house on the street! Into the spaceship they go!',
  'The neighbors come out. “Where is our pizza?” Zib’s antenna droops. “Oops!”',
  'Zib looks at his spaceship. It has one hundred buttons! Which one sends pizza back?',
  '{name} spots a tiny button with an upside-down pizza on it. “That one!”',
  'ZOOP! Down float the pizzas, but to all the wrong houses!',
  'Everyone tries a new kind of pizza. “Yum!” It turns into a big street pizza party!',
  'Zib flies home with a pizza recipe. Now his planet has pizza night too. Crunch!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Friday is pizza night at {name}’s house. Nova and Lumi set the table, and the warm cheesy pizza smells so, so good.',
  'Whoosh! A little silver spaceship lands in the backyard. Out pops Zib, a small green alien with three eyes. “Hello! I smelled your pizza all the way from space!”',
  'Zib grabs the pizza and takes a big bite… of the box! CRUNCH! “Mmm, crunchy!” Nova giggles. “Zib, the pizza is inside the box!”',
  'Zib loves pizza so much that he puts a slice on his head like a hat. Gooey cheese drips down his wiggly antenna.',
  '“More pizza, please!” Zib runs to his spaceship and presses a big red button. ZOOP! A long, glowing beam shines out over the street.',
  'Up, up float the pizzas from every house on the street! Pepperoni, mushroom, pineapple, all zooming through the air into Zib’s spaceship!',
  'The neighbors come out in their slippers. “Where did our pizza go?” Zib’s antenna droops. “Oops. I wanted to share pizza, not take it.”',
  'Zib looks at his spaceship. There are one hundred buttons, all blinking. Which one sends the pizzas back?',
  '{name} looks very carefully and spots a tiny button with an upside-down pizza on it. “That one, Zib!”',
  'ZOOP! Down, down float the pizzas, back to the houses. But they all land at the wrong houses!',
  'Everyone tries a new kind of pizza. “Yum! I’ve never had this one!” Soon the whole street is having one big pizza party, with Zib in the middle.',
  'Zib flies home with a pizza recipe. Now on his planet, Friday is pizza night too. They still eat the box, though. CRUNCH!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Friday is pizza night at {name}’s house, the best night of the week. Nova and Lumi set the table, and the warm, cheesy pizza fresh from the oven smells so, so good.',
  'Whoosh! A little silver spaceship wobbles down and lands in the backyard. Out pops Zib, a small green alien with three eyes and four arms. “Hello, Earthlings! I smelled your pizza all the way from space!”',
  'Zib grabs the pizza and takes a big bite… of the box! CRUNCH! “Mmm, crunchy! Earth food is delicious!” Nova giggles. “Zib, the pizza is inside the box!”',
  'Zib tries the real pizza and loves it so much that he puts a slice on his head like a hat. Gooey cheese drips down his wiggly antenna. “I am now a pizza king!”',
  '“More pizza, please!” Zib runs to his spaceship and presses a big red button. ZOOP! A long, glowing green beam shines out over the whole street.',
  'Up, up float the pizzas from every house on the street, right out through the windows! Pepperoni, mushroom, pineapple, veggie, all zooming through the air into Zib’s spaceship!',
  'The neighbors come out in their slippers and pajamas. “Hey! Where did our pizza go?” Zib’s antenna droops. “Oops. I wanted to share pizza, not take it all.”',
  'Zib looks at the control panel in his spaceship. There are one hundred buttons, all blinking different colors. “Which one sends the pizzas back?” he wails. “I never read the instructions!”',
  '{name} looks very carefully at every button, one by one. Then {name} spots a tiny button in the corner with an upside-down pizza on it. “That one, Zib!”',
  'Zib presses it. ZOOP! Down, down float the pizzas, back to the houses. But they all land at the wrong houses! The pepperoni family gets mushroom. The pineapple family gets veggie.',
  'Everyone takes a bite of their new pizza. “Yum! I’ve never tried this kind before!” Soon the whole street carries tables outside and has one big pizza party, with Zib in the middle.',
  'Zib flies home with a pizza recipe and a wave from all four arms. Now on his planet, Friday is pizza night too. They still eat the box, though. CRUNCH!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Friday is pizza night at {name}’s house, the best night of the whole week. Nova and Lumi set the table with napkins and plates, and the warm, cheesy pizza fresh from the oven smells so, so good.',
  'Whoosh! A little silver spaceship wobbles down and lands in the backyard, right next to the swings. Out pops Zib, a small green alien with three eyes and four arms. “Hello, Earthlings! I smelled your pizza all the way from space!”',
  'Zib grabs the pizza and takes a big bite… of the cardboard box! CRUNCH! “Mmm, crunchy! Earth food is delicious!” Nova giggles. “Zib, the pizza is inside the box!”',
  'Zib tries the real pizza and loves it so much that he puts a slice on his head like a hat. Gooey cheese drips down his wiggly antenna. “Behold! I am now the pizza king!”',
  '“More pizza, please!” Zib runs to his spaceship and presses a big red button. ZOOP! A long, glowing green beam shines out over the whole street, humming.',
  'Up, up float the pizzas from every house on the street, right out through the open windows! Pepperoni, mushroom, pineapple, veggie, all zooming through the air into Zib’s spaceship!',
  'The neighbors come out in their slippers and pajamas. “Hey! Where did our pizza go?” Zib’s antenna droops. “Oops. I only wanted to share pizza with everyone, not take it all.”',
  'Zib looks at the control panel in his spaceship. There are one hundred buttons, all blinking different colors. “Which one sends the pizzas back?” he wails. “I never read the instructions!”',
  '{name} looks very carefully at every single button, one by one. Then {name} spots a tiny button down in the corner with an upside-down pizza on it. “That one, Zib!”',
  'Zib presses it with one finger. ZOOP! Down, down float the pizzas, back to the houses. But they all land at the wrong houses! The pepperoni family gets mushroom. The pineapple family gets veggie.',
  'Everyone takes a careful bite of their new pizza. “Yum! I’ve never tried this kind before!” Soon the whole street carries tables outside and has one big pizza party, with Zib right in the middle.',
  'Zib flies home with a pizza recipe and a wave from all four arms. Now on his planet, Friday is pizza night too. They still eat the box first, though. CRUNCH!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Friday is pizza night at {name}’s house, the best night of the whole week. Nova and Lumi set the table with napkins and plates, and the warm, cheesy pizza fresh from the oven smells so good that everyone’s tummy rumbles.',
  'Whoosh! A little silver spaceship wobbles down and lands in the backyard, right next to the swings. Out pops Zib, a small green alien with three eyes and four arms. “Hello, Earthlings! I smelled your pizza all the way from space! I followed my nose for a million miles!”',
  'Zib grabs the pizza and takes a big bite… of the cardboard box! CRUNCH! “Mmm, crunchy! Earth food is delicious!” Nova giggles so hard she nearly falls off her chair. “Zib, the pizza is inside the box!”',
  'Zib tries the real pizza and loves it so much that he puts a slice on his head like a hat. Gooey cheese drips slowly down his wiggly antenna. “Behold! I am now the pizza king of the whole galaxy!”',
  '“More pizza, please!” Zib runs to his spaceship and presses a big red button without even looking. ZOOP! A long, glowing green beam shines out over the whole street, humming like a giant bee.',
  'Up, up float the pizzas from every house on the street, right out through the open windows and doors! Pepperoni, mushroom, pineapple, veggie, all zooming through the air into Zib’s spaceship!',
  'The neighbors come out in their slippers and pajamas, holding empty plates. “Hey! Where did our pizza go?” Zib’s antenna droops. “Oops. I only wanted to share pizza with everyone, not take it all.”',
  'Zib looks at the control panel in his spaceship. There are one hundred buttons, all blinking different colors, and none of them have words. “Which one sends the pizzas back?” he wails. “I never read the instructions!”',
  '{name} looks very carefully at every single button, one by one, the way you look for a lost puzzle piece. Then {name} spots a tiny button down in the corner with an upside-down pizza on it. “That one, Zib!”',
  'Zib presses it with one green finger. ZOOP! Down, down float the pizzas, back to the houses. But they all land at the wrong houses! The pepperoni family gets mushroom. The pineapple family gets veggie. Mr. Ploof’s dog gets plain cheese.',
  'Everyone takes a careful bite of their new pizza. “Yum! I’ve never tried this kind before!” Soon the whole street carries tables outside and has one big pizza party under the stars, with Zib right in the middle.',
  'Zib flies home with a pizza recipe and a wave from all four arms. Now on his planet, Friday is pizza night too, and everyone loves it. They still eat the box first, though. CRUNCH!',
];

export default {
  id: 'alien-who-came-for-pizza',
  title: 'The Alien Who Came for Pizza',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'Zib the little alien smells {name}’s pizza from space and lands in the backyard. He eats the box, wears a slice as a hat, then beams up every pizza on the street! Which button sends them back?',
  lesson: 'Sharing is better than taking, and trying something new can be delicious.',
  artStyle:
    'Bright, playful picture-book art in glowing gouache with a starry evening sky: a cozy house on a friendly street at dusk, a little round silver spaceship with blinking lights, a small green alien with three eyes, four arms and a wiggly antenna, pizzas floating through the air in a glowing green beam, a control panel with a hundred colorful buttons, a street pizza party with tables under string lights, funny and warm. Lumi is a small orange fox with a softly glowing tail; Nova a fluffy grey cat.',
  scenes: [
    'The child, Nova and Lumi at the table on pizza night.',
    'A little silver spaceship landing by the swings; Zib the three-eyed alien waving.',
    'Zib biting the pizza box: CRUNCH! Nova giggling.',
    'Zib wearing a pizza slice as a hat, cheese dripping down his antenna.',
    'Zib pressing a big red button; a green beam shining over the street.',
    'Pizzas floating out of every house into the spaceship.',
    'Neighbors in pajamas holding empty plates; Zib’s antenna drooping.',
    'A control panel with a hundred blinking buttons; Zib wailing.',
    'The child pointing at a tiny button with an upside-down pizza.',
    'Pizzas floating down onto the wrong houses.',
    'A big street pizza party under string lights, Zib in the middle.',
    'Zib flying home waving four arms; aliens eating pizza boxes.',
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
      ask: 'How should {name} welcome Zib: wave hello, or offer him the pizza?',
      options: [
        {
          icon: '👋',
          label: 'Wave hello',
          line: '{name} waves hello. Zib waves back with all four arms, then spots the pizza box…',
        },
        {
          icon: '🍕',
          label: 'Offer pizza',
          line: '{name} holds out the pizza box. Zib’s three eyes go very wide…',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} tell the neighbors: “We’ll fix it!”, or “Zib is new here and didn’t know”?',
      options: [
        {
          icon: '🛠️',
          label: 'We’ll fix it!',
          line: '“Don’t worry, we’ll fix it!” says {name}, and runs to the spaceship with Zib.',
        },
        {
          icon: '💚',
          label: 'Zib didn’t know',
          line: '“Zib is new here and didn’t know,” says {name}. The neighbors nod, and {name} runs to the spaceship with Zib.',
        },
      ],
    },
  ],
} satisfies StarterStory;
