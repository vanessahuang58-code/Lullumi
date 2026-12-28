import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Pizza night! Yum!',
  'Whoosh! An alien! Hi, Zib!',
  'Crunch! He eats the box!',
  'Open the box! Ooooh!',
  'A pizza hat! Ha, ha!',
  'All gone! BURP!',
  'Zoop! A big beam!',
  'Pizzas fly up! Whee!',
  'Too much pizza! Wobble!',
  'No pizza? Oh no!',
  'So many buttons!',
  'Bubbles? Disco? No, no!',
  '“That one!” says {name}.',
  'Zoop! Pizzas fly down!',
  '{name} takes a big bite!',
  'A pizza party!',
  'Wash, wash, dry, write!',
  'Bye, Zib! Crunch!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Friday is pizza night at {name}’s house. Nova and Lumi set the table. Yum!',
  'Whoosh! A little spaceship lands in the yard. Out pops Zib the alien. “I smelled pizza from space!”',
  'Zib takes a big bite… of the box! Crunch! Nova giggles. “The pizza is inside!”',
  'Nova opens the box. “Ooooh!” says Zib. “There’s food inside the food!”',
  'Zib loves pizza so much, he wears a slice as a hat. Cheese drips on his antenna.',
  'Zib has a slice in every hand. Soon it’s all gone. BUUURP!',
  '“More pizza, please!” says Zib. He runs to his spaceship and presses a button. ZOOP! A big beam of light shines out.',
  'The light can pull things up! It pulls up the pizzas from every house on the street. Into the spaceship they go!',
  'Now the spaceship is full of pizza. The pizzas make a tall, tall tower. It wobbles! Hold it, Zib!',
  'The neighbors come out. “Where is our pizza?” they ask. Zib’s antenna droops. “Oops! I took it all.”',
  'Zib wants to give the pizza back. But his spaceship has one hundred buttons! Which one sends pizza back?',
  'He tries the blue button. Out come bubbles! He tries the yellow button. It plays disco music! “Stop, Zib!” laughs {name}.',
  '{name} spots a tiny button with an upside-down pizza on it. “That one!”',
  'Zib presses it. ZOOP! Down float the pizzas, back to the street. But they land at all the wrong houses!',
  '“This is not my pizza!” everyone says. It is a kind they have never tried. Who will taste it first? {name} will! “Mmm!”',
  'So everyone tries a new kind of pizza. “Yum!” Soon the whole street is having one big pizza party!',
  'Zib washes the plates. Then he writes down how to make pizza.',
  'Zib flies home with the pizza recipe. Now his planet has pizza night too. But they still eat the box. Crunch!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Friday is pizza night at {name}’s house. Nova and Lumi set the table, and the warm cheesy pizza smells so, so good.',
  'Whoosh! A little silver spaceship lands in the backyard. Out pops Zib, a small green alien with three eyes. “Hello! I smelled your pizza all the way from space!”',
  'Zib grabs the pizza and takes a big bite… of the box! CRUNCH! “Mmm, crunchy!” Nova giggles. “Zib, the pizza is inside the box!”',
  'Nova opens the lid. “OOOH!” says Zib. “MORE food inside the food!” {name} gives him a napkin. He puts it on his foot.',
  'Zib loves pizza so much that he puts a slice on his head like a hat. Gooey cheese drips down his wiggly antenna.',
  'One, two, three, four! Zib has a slice in every hand. BUUURP! It’s green!',
  '“More pizza, please!” Zib runs to his spaceship and presses a big red button. ZOOP! A long, glowing beam shines out over the street.',
  'Up, up float the pizzas from every house on the street! Pepperoni, mushroom, pineapple, all zooming through the air into Zib’s spaceship!',
  'The spaceship is full of pizza! A tall tower of pizza starts to wobble. Zib holds it up with all four hands.',
  'The neighbors come out in their slippers. “Where did our pizza go?” Zib’s antenna droops. “Oops. I wanted to share pizza, not take it.”',
  'Zib looks at his spaceship. There are one hundred buttons, all blinking. Which one sends the pizzas back?',
  'Zib presses a blue button. Bubbles! He presses a yellow one. Disco music! “Stop!” laughs {name}. “Let’s LOOK first!”',
  '{name} looks very carefully and spots a tiny button with an upside-down pizza on it. “That one, Zib!”',
  'ZOOP! Down, down float the pizzas, back to the houses. But they all land at the wrong houses!',
  '“This isn’t mine,” says everybody. They sniff. They frown. So {name} takes a big bite of a new kind. “Mmm!”',
  'Everyone tries a new kind of pizza. “Yum! I’ve never had this one!” Soon the whole street is having one big pizza party, with Zib in the middle.',
  'Zib helps to tidy up. He washes, dries and stacks. With his last hand, he writes. “Dough. Sauce. Cheese. What else?” “Friends,” says {name}.',
  'Zib flies home with a pizza recipe. Now on his planet, Friday is pizza night too. They still eat the box, though. CRUNCH!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Friday is pizza night at {name}’s house, the best night of the week. Nova and Lumi set the table, and the warm, cheesy pizza fresh from the oven smells so, so good.',
  'Whoosh! A little silver spaceship wobbles down and lands in the backyard. Out pops Zib, a small green alien with three eyes and four arms. “Hello, Earthlings! I smelled your pizza all the way from space!”',
  'Zib grabs the pizza and takes a big bite… of the box! CRUNCH! “Mmm, crunchy! Earth food is delicious!” Nova giggles. “Zib, the pizza is inside the box!”',
  'Nova opens the lid. “OOOH!” says Zib. “There’s MORE food inside the food!” {name} gives him a napkin. He puts it on his foot.',
  'Zib tries the real pizza and loves it so much that he puts a slice on his head like a hat. Gooey cheese drips down his wiggly antenna. “I am now a pizza king!”',
  'One, two, three, four! Zib has a slice in every hand. Soon there’s only one crumb left. Nova looks at it sadly. BUUURP! It’s green!',
  '“More pizza, please!” Zib runs to his spaceship and presses a big red button. ZOOP! A long, glowing green beam shines out over the whole street.',
  'Up, up float the pizzas from every house on the street, right out through the windows! Pepperoni, mushroom, pineapple, veggie, all zooming through the air into Zib’s spaceship!',
  'The spaceship is full of pizza! There is pizza on the seats. There is pizza on the ceiling. A tall tower of pizza starts to wobble. Zib holds it up with all four hands.',
  'The neighbors come out in their slippers and pajamas. “Hey! Where did our pizza go?” Zib’s antenna droops. “Oops. I wanted to share pizza, not take it all.”',
  'Zib looks at the control panel in his spaceship. There are one hundred buttons, all blinking different colors. “Which one sends the pizzas back?” he wails. “I never read the instructions!”',
  'Zib presses a blue button. Bubbles! He presses a yellow one. Disco music! He presses a purple one, and everyone floats upside down. “Stop!” laughs {name}. “Let’s LOOK first!”',
  '{name} looks very carefully at every button, one by one. Then {name} spots a tiny button in the corner with an upside-down pizza on it. “That one, Zib!”',
  'Zib presses it. ZOOP! Down, down float the pizzas, back to the houses. But they all land at the wrong houses! The pepperoni family gets mushroom. The pineapple family gets veggie.',
  '“This isn’t mine,” says everybody. They sniff. They frown. Nobody wants to go first. So {name} takes a big bite of a new kind. “Mmm!”',
  'Everyone takes a bite of their new pizza. “Yum! I’ve never tried this kind before!” Soon the whole street carries tables outside and has one big pizza party, with Zib in the middle.',
  'Zib helps to tidy up. He washes, dries and stacks, all at the same time. With his last hand, he writes. “Dough. Sauce. Cheese. What else?” “Friends,” says {name}.',
  'Zib flies home with a pizza recipe and a wave from all four arms. Now on his planet, Friday is pizza night too. They still eat the box, though. CRUNCH!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Friday is pizza night at {name}’s house, the best night of the whole week. Nova and Lumi set the table with napkins and plates, and the warm, cheesy pizza fresh from the oven smells so, so good.',
  'Whoosh! A little silver spaceship wobbles down and lands in the backyard, right next to the swings. Out pops Zib, a small green alien with three eyes and four arms. “Hello, Earthlings! I smelled your pizza all the way from space!”',
  'Zib grabs the pizza and takes a big bite… of the cardboard box! CRUNCH! “Mmm, crunchy! Earth food is delicious!” Nova giggles. “Zib, the pizza is inside the box!”',
  'Nova lifts the lid, and cheesy steam floats out. All three of Zib’s eyes go round. “There is a food,” he whispers, “inside the food!” {name} gives him a napkin. He puts it on his foot.',
  'Zib tries the real pizza and loves it so much that he puts a slice on his head like a hat. Gooey cheese drips down his wiggly antenna. “Behold! I am now the pizza king!”',
  'If you have four hands, you can eat four slices at once. So Zib does. Soon there’s nothing left but one lonely crumb. BUUUURP! It hangs in the air like a green cloud.',
  '“More pizza, please!” Zib runs to his spaceship and presses a big red button. ZOOP! A long, glowing green beam shines out over the whole street, humming.',
  'Up, up float the pizzas from every house on the street, right out through the open windows! Pepperoni, mushroom, pineapple, veggie, all zooming through the air into Zib’s spaceship!',
  'It gets very full in there. There’s pizza on the seats, and cheese hanging from the ceiling like party streamers. The tower of pizzas starts to lean. Zib holds it up with one hand, then two, then all four.',
  'The neighbors come out in their slippers and pajamas. “Hey! Where did our pizza go?” Zib’s antenna droops. “Oops. I only wanted to share pizza with everyone, not take it all.”',
  'Zib looks at the control panel in his spaceship. There are one hundred buttons, all blinking different colors. “Which one sends the pizzas back?” he wails. “I never read the instructions!”',
  '“This one?” says Zib. Bubbles pour out of the ceiling. “This one?” Disco lights flash. “THIS one?” Suddenly everybody is floating upside down. “Stop pressing!” laughs {name}, holding on to a chair. “Let’s look first.”',
  '{name} looks very carefully at every single button, one by one. Then {name} spots a tiny button down in the corner with an upside-down pizza on it. “That one, Zib!”',
  'Zib presses it with one finger. ZOOP! Down, down float the pizzas, back to the houses. But they all land at the wrong houses! The pepperoni family gets mushroom. The pineapple family gets veggie.',
  '“This isn’t my pizza,” says Mr. Ploof. “It’s got things on it.” Nobody wants to be the first to try. So {name} picks up a slice with pineapple on it, shuts both eyes and takes an enormous bite. “Mmmm!” says {name}.',
  'Everyone takes a careful bite of their new pizza. “Yum! I’ve never tried this kind before!” Soon the whole street carries tables outside and has one big pizza party, with Zib right in the middle.',
  'After the party, Zib does the dishes. Two hands wash, one hand dries, and the last hand writes down the recipe. “Dough. Sauce. Cheese. What did I forget?” “Friends to eat it with,” says {name}. Zib writes that down, too.',
  'Zib flies home with a pizza recipe and a wave from all four arms. Now on his planet, Friday is pizza night too. They still eat the box first, though. CRUNCH!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Friday is pizza night at {name}’s house, the best night of the whole week. Nova and Lumi set the table with napkins and plates, and the warm, cheesy pizza fresh from the oven smells so good that everyone’s tummy rumbles.',
  'Whoosh! A little silver spaceship wobbles down and lands in the backyard, right next to the swings. Out pops Zib, a small green alien with three eyes and four arms. “Hello, Earthlings! I smelled your pizza all the way from space! I followed my nose for a million miles!”',
  'Zib grabs the pizza and takes a big bite… of the cardboard box! CRUNCH! “Mmm, crunchy! Earth food is delicious!” Nova giggles so hard she nearly falls off her chair. “Zib, the pizza is inside the box!”',
  'Nova lifts the lid, and cheesy steam floats out. All three of Zib’s eyes go round. “There is a food,” he whispers, “inside the food!” {name} gives him a napkin. He puts it on his foot. “Earth socks are very thin,” he says.',
  'Zib tries the real pizza and loves it so much that he puts a slice on his head like a hat. Gooey cheese drips slowly down his wiggly antenna. “Behold! I am now the pizza king of the whole galaxy!”',
  'If you have four hands, you can eat four slices at once. So Zib does. Soon there’s nothing left but one lonely crumb. BUUUURP! It hangs in the air like a green cloud. “On my planet,” says Zib proudly, “that is a poem.”',
  '“More pizza, please!” Zib runs to his spaceship and presses a big red button without even looking. ZOOP! A long, glowing green beam shines out over the whole street, humming like a giant bee.',
  'Up, up float the pizzas from every house on the street, right out through the open windows and doors! Pepperoni, mushroom, pineapple, veggie, all zooming through the air into Zib’s spaceship!',
  'It gets very full in there. There’s pizza on the seats, and cheese hanging from the ceiling like party streamers. The tower of pizzas starts to lean. Zib holds it up with one hand, then two, then all four. An olive rolls out of the door.',
  'The neighbors come out in their slippers and pajamas, holding empty plates. “Hey! Where did our pizza go?” Zib’s antenna droops. “Oops. I only wanted to share pizza with everyone, not take it all.”',
  'Zib looks at the control panel in his spaceship. There are one hundred buttons, all blinking different colors, and none of them have words. “Which one sends the pizzas back?” he wails. “I never read the instructions!”',
  '“This one?” says Zib. Bubbles pour out of the ceiling. “This one?” Disco lights flash. “THIS one?” Suddenly everybody is floating upside down. “Stop pressing!” laughs {name}, holding on to a chair. “Let’s look first, and press after.”',
  '{name} looks very carefully at every single button, one by one, the way you look for a lost puzzle piece. Then {name} spots a tiny button down in the corner with an upside-down pizza on it. “That one, Zib!”',
  'Zib presses it with one green finger. ZOOP! Down, down float the pizzas, back to the houses. But they all land at the wrong houses! The pepperoni family gets mushroom. The pineapple family gets veggie. Mr. Ploof’s dog gets plain cheese.',
  '“This isn’t my pizza,” says Mr. Ploof. “It’s got things on it.” Nobody wants to be the first to try. So {name} picks up a slice with pineapple on it, shuts both eyes and takes an enormous bite. Everybody leans in. “Mmmm!” says {name}.',
  'Everyone takes a careful bite of their new pizza. “Yum! I’ve never tried this kind before!” Soon the whole street carries tables outside and has one big pizza party under the stars, with Zib right in the middle.',
  'After the party, Zib does the dishes. Two hands wash, one hand dries, and the last hand writes down the recipe. “Dough. Sauce. Cheese. What did I forget?” “Friends to eat it with,” says {name}. Zib writes that down, too, and underlines it.',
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
    'Nova lifting the box lid to show Zib the steaming pizza inside; Zib amazed, with a napkin on one foot like a sock, the child laughing.',
    'Zib wearing a pizza slice as a hat, cheese dripping down his antenna.',
    'Zib with a slice in each of his four hands, cheeks bulging; an empty pan, the child, Lumi and Nova staring at the last crumb; a small green burp-cloud above him.',
    'Zib pressing a big red button; a green beam shining over the street.',
    'Pizzas floating out of every house into the spaceship.',
    'Inside the round spaceship: a wobbling tower of pizzas up to the ceiling, melted cheese stretched like party streamers; Zib spread out like a star, holding it up with all four arms.',
    'Neighbors in pajamas holding empty plates; Zib’s antenna drooping.',
    'A control panel with a hundred blinking buttons; Zib wailing.',
    'The control room with three things happening at once: bubbles pouring from the ceiling, disco lights flashing, and Lumi floating upside down; Zib with four fingers on four buttons.',
    'The child pointing at a tiny button with an upside-down pizza.',
    'Pizzas floating down onto the wrong houses.',
    'A row of neighbors on their doorsteps sniffing the unfamiliar pizzas with doubtful faces; the child stepping forward and taking a big brave bite of a pineapple slice.',
    'A big street pizza party under string lights, Zib in the middle.',
    'Zib at an outdoor sink in the moonlight, washing plates with two hands, drying with one and writing with the fourth; the child spelling out the recipe, neighbors stacking chairs.',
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
      afterPage: 10,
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
