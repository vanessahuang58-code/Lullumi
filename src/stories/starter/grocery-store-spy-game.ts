import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shh. We’re spies.',
  'Round. Red. Trees?',
  'Apples! And… bananas?',
  'Two bananas now!',
  'A tiny sticky hand.',
  'Squeak. Blink, blink!',
  'Is it him? No!',
  'Three bananas! Who?',
  'A lost little boy.',
  'Find a helper!',
  'Daddy! Hug!',
  'Case closed, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Grandma are at the food store. “Let’s play a game,” whispers Grandma. “We are spies! Our list is a secret.”',
  'Grandma can’t find her glasses. So {name} reads the first clue on the list. “It’s round. It’s red. It grows on trees.” What is it?',
  'Apples! They get some apples. But when they come back, there are bananas in their cart! They didn’t put them there. Who did?',
  'Here’s the next clue. “It’s long and orange. It grows in the ground.” Carrots! But look! Now there are even MORE bananas!',
  '{name} looks at the cart. There’s a sticky handprint on it! It’s tiny, and it’s very low down. Somebody is sneaking in bananas!',
  'Then they hear a squeak behind the cereal boxes. Blink, blink! They see little red lights! What can it be?',
  '“It’s that man with the bananas!” says Grandma. But no. He works here. He’s just putting bananas on the shelf.',
  'Then {name} sees it! A tiny hand puts more bananas in the cart. And the red lights are on somebody’s shoes!',
  'It’s a little boy. His name is Ezra. “I’m helping my daddy,” he says. Then he looks up. “You’re not my daddy!” He starts to cry.',
  'Ezra is lost! “When you’re lost, find someone who works at the store,” says {name}. “They will help you.” So they all go together.',
  'Here comes Ezra’s dad! He has a red raincoat, just like Grandma’s. So Ezra mixed them up! That’s why he put bananas in their cart.',
  '“We did it!” says Grandma. “Now, where are my glasses?” {name} laughs. They were on her head the whole time!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At the shop, Grandma bends down and whispers, “Agent {name}, today we are not shopping. We are spies. My code name is Agent Gooseberry.”',
  'Grandma can’t find her glasses, so Agent {name} reads the secret list. Clue one: round, red, grows on trees. Hmm.',
  'Apples, of course! But back at the cart there’s something new: a bunch of bananas. “We didn’t pick those,” whispers Grandma. The spies look left. The spies look right. Nobody.',
  'Clue two: long, orange, grows underground. Carrots! {name} drops them in the cart. Now there are TWO bunches of bananas!',
  'Agent {name} looks very closely. On the cart handle is a sticky handprint. A tiny one. Very low down.',
  'Then from behind the cereal boxes comes a squeak, and a little blink-blink of red lights. Then it’s gone.',
  '“Aha!” says Agent Gooseberry, pointing at a man in an apron. “The banana man!” But he’s only stacking bananas. He points to his name badge. He works here.',
  'Then {name} sees it happen. A third bunch of bananas, a tiny hand, and two blinking shoes with dinosaurs on them! Somebody is putting them in the wrong cart!',
  'It’s a little boy called Ezra. “I’m helping Daddy,” he says. Then he looks up at Grandma, and his chin wobbles.',
  'Ezra followed Grandma’s red raincoat by mistake, and filled up her cart instead of his daddy’s. He’s lost! “When you’re lost, find a shop helper,” says {name} kindly.',
  'The shop helper calls on the speaker. A man runs up in a red raincoat, just like Grandma’s, holding bananas. “Ezra!”',
  '“Case closed,” says Agent Gooseberry, and puts her hands on her head. “And look! Here are my glasses. All along!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At the shop, Grandma bends down behind the trolleys and whispers, “Agent {name}, today we are not shopping. We are spies. You may call me Agent Gooseberry.”',
  'Grandma can’t find her reading glasses anywhere, so Agent {name} must read the secret shopping list. Clue number one: round, red, and grows on trees. Hmm.',
  'Apples, of course! {name} picks three shiny ones. But back at the cart there’s something new: a bunch of bananas. “We didn’t pick those,” whispers Agent Gooseberry.',
  'Clue number two: long, orange, and grows underground. Carrots! {name} drops them in the cart and gasps. Now there are TWO bunches of bananas!',
  'Agent {name} takes a very close look at the cart. On the handle is a sticky handprint, much smaller than {name}’s, and very low down.',
  'Then, from behind the cereal boxes, comes a squeak, squeak, and a little blink-blink of red lights, close to the floor. Then it’s gone.',
  '“Aha!” says Agent Gooseberry, pointing at a man in a green apron. “The banana man! He has hundreds!” But he’s only stacking bananas, and he waves.',
  'Then {name} sees it happen. A third bunch of bananas floats up over the side of the cart, held by a tiny hand. Below it: two blinking dinosaur shoes!',
  'It’s a little boy called Ezra, about three years old. “I’m helping Daddy,” he says proudly. Then he looks up at Grandma’s face, and his chin begins to wobble.',
  'Ezra followed Grandma’s red raincoat by mistake. He’s lost! {name} holds his hand. “Don’t worry. When you’re lost, you find a shop helper. Come on.”',
  'The helper at the till speaks into a microphone. Soon a man runs up in a red raincoat, exactly like Grandma’s, holding a bunch of bananas. “Ezra!” Big hug.',
  '“Case closed, Agent {name},” says Grandma. Then she scratches her head. “Well, I never. My glasses! They were on my head the whole time, just like the banana bandit was right behind us.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At the shop, Grandma bends down behind the trolleys and whispers, “Agent {name}, today we are not shopping. We are spies on a secret mission. You may call me Agent Gooseberry.”',
  'Grandma can’t find her reading glasses anywhere, not in her bag or her pockets, so Agent {name} must read the secret shopping list. Clue number one: round, red, and grows on trees. Hmm.',
  'Apples, of course! {name} picks three shiny ones. But back at the cart there’s something new, something yellow: a bunch of bananas. “We didn’t pick those,” whispers Agent Gooseberry.',
  'Clue number two: long, orange, and grows underground. Carrots! {name} drops them in the cart and gasps. Now there are TWO bunches of bananas, and nobody saw a thing!',
  'Agent {name} takes a very close look at the cart, like a real detective. On the handle is a sticky handprint, much smaller than {name}’s own, and very low down.',
  'Then, from behind the tower of cereal boxes, comes a squeak, squeak, and a little blink-blink of red lights, close to the floor. Then it’s gone again. Most suspicious.',
  '“Aha!” says Agent Gooseberry, pointing at a man in a green apron. “The banana man! He has hundreds of them!” But he’s only stacking bananas on a shelf, and he waves at them.',
  'Then {name} sees it happen. A third bunch of bananas floats up over the side of the cart, held by a tiny, sticky hand. Below it are two blinking shoes with dinosaurs on them!',
  'It’s a little boy called Ezra, about three years old. “I’m helping Daddy,” he says proudly. “Daddy always gets bananas.” Then he looks up at Grandma’s face, and his chin begins to wobble.',
  'Ezra followed Grandma’s red raincoat by mistake. He’s lost! {name} holds his sticky hand. “Don’t worry, Ezra. When you’re lost, you stay put and find a shop helper. Come on.”',
  'The helper at the till speaks into a crackly microphone. Soon a man runs up in a red raincoat, exactly like Grandma’s, holding a bunch of bananas. “Ezra!” The biggest hug in the shop.',
  '“Case closed, Agent {name},” says Grandma. Then she scratches her head. “Well, I never. My glasses! They were on my head the whole time, just like that banana bandit was right behind us.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'At the shop on Saturday morning, Grandma bends down behind the stack of trolleys and whispers, “Agent {name}, today we are not shopping. We are spies on a top secret mission. You may call me Agent Gooseberry.”',
  'Grandma can’t find her reading glasses anywhere, not in her handbag or her coat pockets or her umbrella, so Agent {name} must read the secret shopping list. Clue number one: round, red, and grows on trees. Hmm.',
  'Apples, of course! {name} picks three of the shiniest. But back at the cart there’s something new, something yellow and curved: a bunch of bananas. “We definitely didn’t pick those,” whispers Agent Gooseberry.',
  'Clue number two: long, orange, and grows under the ground. Carrots! {name} drops them in the cart and gasps. Now there are TWO bunches of bananas, and neither agent saw a single thing!',
  'Agent {name} takes a very close look at the cart, the way a real detective would. On the handle is a sticky handprint, much smaller than {name}’s own, and very, very low down.',
  'Then, from behind the wobbly tower of cereal boxes, comes a squeak, squeak, squeak, and a little blink-blink-blink of red lights, close to the floor. Then it’s gone again. Most suspicious indeed.',
  '“Aha!” says Agent Gooseberry, pointing at a tall man in a green apron. “The banana man! He has hundreds of them!” But he’s only stacking bananas on a shelf, and he gives them a friendly wave.',
  'Then {name} sees it happen. A third bunch of bananas floats up over the side of the cart, held by a tiny, sticky hand. Down below are two blinking shoes with green dinosaurs on the sides!',
  'It’s a little boy called Ezra, about three years old, with a banana sticker on his nose. “I’m helping Daddy,” he says proudly. “Daddy always gets bananas.” Then he looks up at Grandma’s face, and his chin begins to wobble.',
  'Ezra followed Grandma’s red raincoat by mistake, all around the shop. He’s lost! {name} holds his sticky hand. “Don’t worry, Ezra. When you’re lost, you stay put and find a shop helper. That’s the rule. Come on.”',
  'The helper at the till speaks into a crackly microphone. Soon a man comes hurrying up in a red raincoat, exactly like Grandma’s, holding a bunch of bananas. “Ezra!” It’s the biggest, squeeziest hug in the whole shop.',
  '“Case closed, Agent {name},” says Grandma, and scratches her head. “Well, I never. My glasses! They were on top of my head the whole time, just like that banana bandit was right behind us.”',
];

export default {
  id: 'grocery-store-spy-game',
  title: 'The Grocery Store Spy Game',
  mood: 'daytime',
  genre: 'mysteries',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'animal-detectives'],
  blurb:
    'At the shop, {name} and Grandma become secret agents solving clues on the shopping list. But who keeps sneaking bananas into their cart? A real mystery, with a kind surprise at the end.',
  lesson: 'Noticing small things helps, and if you ever get lost, find a helper.',
  artStyle:
    'Crisp, witty mid-century-style picture-book art in flat gouache and colored pencil with spy-movie touches: a bright supermarket seen from low down, with tall shelves of colorful packets, a teetering tower of cereal boxes, a fruit and vegetable aisle with crates of apples, carrots and a mountain of bananas, and a shopping cart that gains one bunch of bananas per page. Grandma (Agent Gooseberry) is tall with silver hair in a bun, a red raincoat and a pair of glasses perched on top of her head in every single picture, which readers can spot long before she does. A friendly shop worker in a green apron. Ezra is a tiny boy with curly hair, a banana sticker on his nose and blinking dinosaur light-up shoes, glimpsed in corners before the reveal. Spy touches: dotted lines showing footsteps, magnifying-glass circles around clues. Mustard yellow, tomato red and mint green.',
  scenes: [
    'Grandma in a red raincoat whispering to the child behind a stack of trolleys; glasses on her head.',
    'The child reading a picture-clue shopping list: round, red, grows on trees.',
    'The child holding apples; a surprise bunch of bananas in the cart.',
    'Carrots going in; two bunches of bananas now; a tiny hand just out of frame.',
    'A magnifying-glass close-up of a small sticky handprint low on the cart handle.',
    'Red lights blinking near the floor behind a tower of cereal boxes.',
    'Grandma pointing at a smiling shop worker stacking bananas.',
    'A tiny hand lifting a third bunch of bananas into the cart; dinosaur light-up shoes below.',
    'Little Ezra with a banana sticker on his nose, chin wobbling.',
    'The child holding Ezra’s hand, walking to the shop helper at the till.',
    'Ezra’s dad in an identical red raincoat hugging Ezra, holding bananas.',
    'Grandma discovering her glasses on her head; the cart full of bananas.',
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
      ask: 'How should {name} catch the banana sneak: hide behind the cereal boxes, or look for clues on the cart?',
      options: [
        {
          icon: '🥣',
          label: 'Hide by the cereal',
          line: 'The spies hide behind the cereal boxes. Nothing. So {name} checks the cart.',
        },
        {
          icon: '🔍',
          label: 'Look for clues',
          line: '{name} pulls out a pretend magnifying glass.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} help Ezra feel brave: share a sticker, or make him a spy too?',
      options: [
        {
          icon: '⭐',
          label: 'Share a sticker',
          line: '{name} gives Ezra a gold star sticker. He sniffs and smiles.',
        },
        {
          icon: '🕵️',
          label: 'Make him a spy',
          line: '“You’re Agent Ezra now,” says {name}. He sniffs and smiles.',
        },
      ],
    },
  ],
} satisfies StarterStory;
