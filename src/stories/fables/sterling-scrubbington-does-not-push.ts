import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Clean gloves, {name}.',
  'Bovinda. Chewing.',
  'Big puddle.',
  'Stuck.',
  'Wash, wash.',
  'HELP!',
  'Coming…',
  'Still coming…',
  'Pushed? No.',
  'Pushed? Still no.',
  'Push, {name}! Wobble.',
  'Gloves off.',
  'PUSH! Shloop!',
  'Muddy. Hm.',
  'Brown gloves.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Sterling. He’s a raccoon. His gloves are very white, and he keeps them clean. {name} is helping him today.',
  'This is Bovinda the ox. She pulls a cart with one hundred cream buns in it. She’s very slow.',
  'There’s a puddle in the road. It’s very big, and it’s full of mud.',
  'Now the cart is stuck in it. Someone has to push! Sterling looks at his gloves. He doesn’t push.',
  'He washes his gloves. They were clean already. Then he washes a cream bun. That didn’t go well.',
  'The Road Keeper lives up on the hill. She helps with roads. “HELP!” yells Sterling.',
  'The Road Keeper is coming. But it takes a long time. {name} waits. Sterling waits too.',
  'She’s still coming. Sterling makes a sign that says HELP. It’s a very nice sign. But he still doesn’t push.',
  'Here she is! She’s a snail, a very big one. That’s why she’s so slow! “Did you push?” she asks.',
  '“I was busy,” says Sterling. “But did you push?” she asks again. Sterling looks at his gloves.',
  '{name} doesn’t wait. {name} goes into the mud to help. The cart moves! Just a little bit.',
  'Sterling looks at {name}. So he takes off his white gloves. Slowly.',
  'Now they all push. Bovinda pulls. The big snail helps too! SHLOOP! The cart is out!',
  'Sterling has mud all over him. He’s never been so dirty! “Hm,” he says. He doesn’t mind it.',
  'They still have ninety-nine buns. And Sterling has new gloves. They’re brown, so the mud won’t show!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Sterling Scrubbington. He is a raccoon. His gloves are very white. This is {name}. {name} is helping today.',
  'This is Bovinda the ox. Bovinda pulls the cart of one hundred cream buns. Bovinda is not in a hurry.',
  'This is Lumpy Lane, under the ringed moon. This is a puddle in Lumpy Lane. It is a very big puddle.',
  'The cart is stuck. Sterling looks at the mud. Sterling looks at his gloves. Sterling does not push.',
  'Instead, Sterling washes his gloves. They were already clean. Then he washes a cream bun. That was a mistake.',
  '“ROAD KEEPER!” shouts Sterling. “HELP!” The Road Keeper lives at the top of the hill. She helps with roads.',
  'The Road Keeper is coming. {name} waits. Sterling waits. Bovinda eats some of a hedge.',
  'The Road Keeper is still coming. Sterling has made a sign. It says HELP. It is very neat.',
  'The Road Keeper is here. She is a snail. She is very, very large. “Have you pushed?” she asks.',
  '“I have been very busy,” says Sterling. “Have you pushed?” she asks again. The Road Keeper is good at waiting.',
  '{name} does not wait. {name} takes off both shoes and goes first. The cart wobbles. Only a little bit.',
  'Sterling looks at {name}. He looks at his gloves. He takes them off. He folds them. Slowly.',
  'Sterling pushes. Bovinda pulls. Now that they are trying, the Road Keeper pushes too. SHLOOOP. The cart is out.',
  'Sterling is muddy. All of him. He says nothing for a long time. Then he says, “Hm.”',
  '“Try first, and help will come,” says the Road Keeper. Ninety-nine cream buns arrive. Sterling has new gloves. They are brown.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Sterling Scrubbington. He is a raccoon. He washes everything. His gloves are very white. This is {name}. {name} is helping Sterling today.',
  'This is Bovinda the ox. Bovinda pulls the cart. The cart holds one hundred cream buns for the Ringmoon Fair. Bovinda is not in a hurry. Bovinda is never in a hurry.',
  'This is Lumpy Lane, under the ringed moon. This is a puddle in Lumpy Lane. It is a very big puddle. Bovinda walks into it anyway.',
  'The cart is stuck. The wheels are deep in the mud. Sterling looks at the mud. Sterling looks at his gloves. Sterling does not push.',
  'Instead, Sterling washes his gloves in a bucket. They were already clean. Then he washes a cream bun. That was a mistake. Nobody says anything.',
  '“ROAD KEEPER!” shouts Sterling. “HELP! HELP, PLEASE!” The Road Keeper lives at the very top of the hill. She is in charge of roads.',
  'The Road Keeper is coming. {name} waits. Sterling waits. Bovinda eats some of a hedge. It is a long wait.',
  'The Road Keeper is still coming. Sterling has made a sign. It says HELP. It is very neat. He has also put out a little folding chair.',
  'The Road Keeper is here. She is a snail. She is very, very large. She looks at the cart. She looks at the chair. “Have you pushed?” she asks.',
  '“I have been very busy,” says Sterling. “I made a sign.” The Road Keeper waits. “Have you pushed?” she asks again. Snails are good at waiting.',
  '{name} does not wait. {name} takes off both shoes, rolls up both sleeves, and goes first. Squelch. The cart wobbles. Only a little bit. But it wobbles.',
  'Sterling looks at {name}. Sterling looks at the wobble. He looks at his gloves for a long time. Then he takes them off. He folds them. Slowly.',
  'Sterling puts his shoulder to the wheel and pushes. Bovinda pulls. Now that everybody is trying, the Road Keeper pushes too. SHLOOOP. The cart is out.',
  'Sterling is muddy. All of him. Even his ears. He says nothing for a long time. Then he says, “Hm.” He does not wash. Not yet.',
  '“Try first, and help will come,” says the Road Keeper, and she goes home. It takes her until Tuesday. Ninety-nine cream buns arrive. Sterling has new gloves. They are brown.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Sterling Scrubbington. He is a raccoon. He washes everything, twice. His gloves are very white. This is {name}. {name} is helping Sterling today. Sterling has said “Do not touch the gloves” three times.',
  'This is Bovinda the ox. Bovinda pulls the cart. The cart holds one hundred cream buns for the Ringmoon Fair. Bovinda is not in a hurry. Bovinda has never been in a hurry. Not once.',
  'This is Lumpy Lane, under the ringed moon. This is a puddle in Lumpy Lane. It is a very big puddle. It is brown and it goes glup. Bovinda walks into it anyway.',
  'The cart is stuck. The wheels are deep in the mud, right up to the middle. Sterling looks at the mud. Sterling looks at his gloves. Sterling looks at the mud again. Sterling does not push.',
  'Instead, Sterling washes his gloves in a little bucket. They were already clean. Then he washes a cream bun, to be helpful. That was a mistake. The cream bun is now soup. Nobody says anything.',
  '“ROAD KEEPER!” shouts Sterling, as loudly as a small raccoon can shout. “HELP! HELP, PLEASE!” The Road Keeper lives at the very top of the hill. She is in charge of all the roads.',
  'The Road Keeper is coming. {name} waits. Sterling waits. Bovinda eats some of a hedge. Then Bovinda eats some more of the hedge. It is a long wait. It is a very long wait.',
  'The Road Keeper is still coming. Sterling has made a sign. It says HELP. It is very neat, with no smudges. He has also put out a little folding chair. He is sitting in it.',
  'The Road Keeper is here. She is a snail. She is very, very large, and her shell has moss on it. She looks at the cart. She looks at the chair. “Have you pushed?” she asks.',
  '“I have been very busy,” says Sterling. “I made a sign. I washed a bun.” The Road Keeper waits. “Have you pushed?” she asks again. Snails are extremely good at waiting.',
  '{name} does not wait. {name} takes off both shoes, rolls up both sleeves, and goes first, straight into the puddle. Squelch. Heave. The cart wobbles. Only a little bit. But it wobbles.',
  'Sterling looks at {name}. Sterling looks at the wobble. Sterling looks at his gloves for a long, long time. Then he takes them off, one finger at a time. He folds them. Slowly.',
  'Sterling puts his shoulder to the wheel and pushes. Bovinda pulls, a tiny bit faster than usual. Now that everybody is trying, the Road Keeper leans in and pushes too. SHLOOOOP. The cart is out.',
  'Sterling is muddy. All of him. Even his ears. Even inside his ears. He says nothing for a long time. Then he says, “Hm.” He does not wash. Not yet. He is very nearly smiling.',
  '“Try first, and help will come,” says the Road Keeper, and she goes home. It takes her until Tuesday. Ninety-nine cream buns arrive at the fair. Sterling has new gloves. They are brown.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Sterling Scrubbington. He is a raccoon. He washes everything, twice, and then once more for luck. His gloves are very white. This is {name}. {name} is helping Sterling today. Sterling has said “Do not touch the gloves” three times already.',
  'This is Bovinda the ox. Bovinda pulls the cart. The cart holds one hundred cream buns for the Ringmoon Fair, stacked like a wobbly mountain. Bovinda is not in a hurry. Bovinda has never been in a hurry. Not once. Not ever.',
  'This is Lumpy Lane, under the ringed moon. This is a puddle in Lumpy Lane. It is a very big puddle. It is brown, it is thick, and every now and then it goes glup. Bovinda walks into it anyway.',
  'The cart is stuck. The wheels are deep in the mud, right up to the middle, and they are not coming out. Sterling looks at the mud. Sterling looks at his gloves. Sterling looks at the mud again. Sterling does not push.',
  'Instead, Sterling washes his gloves in a little bucket he keeps for emergencies. They were already clean. Then he washes a cream bun, to be helpful. That was a mistake. The cream bun is now soup. Nobody says anything about it.',
  '“ROAD KEEPER!” shouts Sterling, as loudly as a small, tidy raccoon can shout. “HELP! HELP, PLEASE! THIS IS AN EMERGENCY!” The Road Keeper lives at the very top of the hill. She is in charge of all the roads.',
  'The Road Keeper is coming. {name} waits. Sterling waits. Bovinda eats some of a hedge. Then Bovinda eats some more of the hedge. Then the hedge is mostly gone. It is a long wait. It is a very long wait indeed.',
  'The Road Keeper is still coming. Sterling has made a sign. It says HELP. It is very neat, with no smudges at all. He has also put out a little folding chair and a flask of warm milk. He is sitting in the chair.',
  'The Road Keeper is here at last. She is a snail. She is very, very large, and her shell has moss and a small birdhouse on it. She looks at the cart. She looks at the chair. “Have you pushed?” she asks.',
  '“I have been extremely busy,” says Sterling. “I made a sign. I washed a bun. I sat down.” The Road Keeper waits. “Have you pushed?” she asks again, exactly the same way. Snails are extremely good at waiting.',
  '{name} does not wait. {name} takes off both shoes, rolls up both sleeves, and goes first, straight into the cold, squishy puddle. Squelch. Heave. The cart wobbles. Only a little bit. But it definitely wobbles. Everyone sees it.',
  'Sterling looks at {name}. Sterling looks at the wobble. Then Sterling looks at his gloves for a long, long, long time. Then he takes them off, one finger at a time. He folds them into a neat square. Slowly. Very slowly.',
  'Sterling puts his shoulder to the wheel and pushes with all his might. Bovinda pulls, a tiny bit faster than usual. Now that everybody is trying, the Road Keeper leans her enormous shell in and pushes too. SHLOOOOOP. The cart is out.',
  'Sterling is muddy. All of him. Even his ears. Even inside his ears. He says nothing for a long time. Then he says, “Hm.” He does not reach for his bucket. Not yet. He is very nearly, almost, slightly smiling.',
  '“Try first, with your own paws, and help will come,” says the Road Keeper, and she sets off home. It takes her until Tuesday. Ninety-nine cream buns arrive at the fair. Sterling has bought new gloves. They are brown.',
];

export default {
  id: 'sterling-scrubbington-does-not-push',
  title: 'Sterling Scrubbington Does Not Push',
  mood: 'daytime',
  genre: 'fablesEffort',
  voice: 'deadpan',
  touches: ['grumpy-heart', 'oops-to-wow'],
  source: { tale: 'Hercules and the Wagoner', origin: 'Aesop’s Fables (Townsend no. 17)' },
  blurb:
    'A cart of cream buns is stuck in the mud, and Sterling Scrubbington will do anything to get it out, except push. Help is on its way. Very, very slowly.',
  lesson: 'Try first with your own paws, and help will come to help you.',
  artStyle:
    'Dry, quiet, deadpan picture-book art in flat cut-paper collage with soft pencil texture and lots of empty space, so the jokes sit in small details: a muddy country lane called Lumpy Lane winding up a round green hill under a pale lilac sky with a huge faint ringed moon. Muted palette of mud brown, moss green, cream and dusty lilac, with Sterling’s gloves the brightest white on every page until the end. Sterling Scrubbington is a small, upright raccoon with a neat black mask, a striped tail he keeps off the ground, a tiny tin washing bucket on a string, and spotless white gloves; his face barely moves, only his eyes. Bovinda is a huge, calm, cream-coloured ox with a bell and a permanently chewing mouth. The cart is piled high with a wobbly pyramid of one hundred cream buns. The Road Keeper is an enormous, gentle snail with a mossy shell, a small birdhouse on top, a lantern hanging from one eye-stalk and a calm face; across the middle pages she is first a dot on the hilltop, then a little closer each page. Very still and funny.',
  scenes: [
    'Sterling the raccoon in spotless white gloves on a cart of a hundred cream buns, with the child sitting beside him; a sign: DO NOT TOUCH THE GLOVES.',
    'Bovinda the big calm ox pulling the cart, chewing; a snail-slow tortoise overtaking them.',
    'A huge brown puddle in Lumpy Lane under the ringed moon, bubbling glup; Bovinda stepping into it.',
    'The cart stuck to its axles; Sterling looking at the mud, then at his gloves.',
    'Sterling washing his already-clean gloves in his tiny bucket; a cream bun dissolving into soup in the bucket.',
    'Sterling shouting HELP towards the top of the hill, where a tiny shape sits.',
    'Wide view: the tiny shape on the hilltop slightly bigger; the child, Sterling and Bovinda waiting; Bovinda eating a hedge.',
    'The giant snail halfway down the hill; Sterling in a folding chair with a neat HELP sign and a flask; the hedge almost gone.',
    'The enormous mossy snail with a birdhouse on her shell arriving, looking at the chair.',
    'Sterling explaining with his gloved paws; the snail waiting, unchanged.',
    'The child barefoot, sleeves rolled up, pushing the cart in the puddle; the cart tilting just a little.',
    'Sterling slowly taking off his gloves one finger at a time and folding them into a square.',
    'Everyone pushing: Sterling’s shoulder on the wheel, Bovinda pulling, the snail leaning in; the cart popping out with a huge SHLOOP.',
    'Sterling covered in mud from ears to toes, his bucket untouched, very nearly smiling; the child laughing.',
    'Ninety-nine cream buns at the Ringmoon Fair; Sterling in new brown gloves; far up the hill, the snail still heading home, with a calendar page showing Tuesday.',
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
      ask: 'While everyone waits for the Road Keeper, what should {name} do: count the clouds, or play I spy?',
      options: [
        {
          icon: '☁️',
          label: 'Count the clouds',
          line: '{name} counts the clouds. All of them. Twice.',
        },
        {
          icon: '👀',
          label: 'Play I spy',
          line: '{name} spies something beginning with S. It is a snail.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} help the stuck cart: push from the back, or pull next to Bovinda?',
      options: [
        {
          icon: '🫸',
          label: 'Push from the back',
          line: '{name} chooses the back of the cart.',
        },
        {
          icon: '🐂',
          label: 'Pull next to Bovinda',
          line: '{name} chooses the front, next to Bovinda.',
        },
      ],
    },
  ],
} satisfies StarterStory;
