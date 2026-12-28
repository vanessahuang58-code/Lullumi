import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Not sleepy!” says {name}.',
  'Pheep! A mule!',
  'Clip-clop. Milk!',
  'Bzzz! “Faster!”',
  'Clip… clop. Slow.',
  'Downhill. Slow, slow.',
  'Pocket? A sock!',
  'Milk for Owl.',
  'Bump! Splosh! Sticky!',
  'A spoon! Got you.',
  '“Thank you.”',
  '“I drove!” “Hmm.”',
  'The true story.',
  'Goodnight, {name}. Bzz… zzz.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“I’m NOT sleepy!” says {name}. “Then let’s play Moon Cart,” says Mum. The cart is the laundry basket!',
  '“But who will pull it?” Mum looks in her pocket. A sock. A spoon. A whistle! Pheep! Now a real mule comes to the window.',
  'The mule’s name is Turnip. She pulls the cart down a road made of moonlight. Clip-clop. She counts each step she takes.',
  'Bzzz! A fly sits down on the cart. “I’m Captain Fizzbert!” he says. “I’m in charge here! Go faster, mule!”',
  'Turnip doesn’t go faster. Clip-clop. “Is he the boss?” whispers {name}. “What do you think?” says Mum.',
  'They go down a hill. There’s milk in the cart, so Turnip goes slowly. “FASTER!” yells the fly. “I listen to Mum,” says Turnip. “Not to a fly.”',
  'They have to take the milk to their friends. Where’s the list? Mum looks in her pocket. A candy! Another sock!',
  'But Turnip knows the way. Milk for Owl! Milk for Hedgehog! Milk for the Mouse twins! “I did that!” says the fly. But he didn’t.',
  'Bump! The fly is so busy yelling that he falls into the cream! Splosh! “Help! I’m all sticky!”',
  '{name} takes the spoon from Mum’s pocket, and gets him out. Got you! “See?” says Mum. “The things in my pocket are useful!”',
  '“Thank you,” says the fly in a small voice. “You’re not the boss just because you’re loud,” says Turnip. “But you can ride with us.”',
  '“I drove the cart!” the fly tells everyone. Turnip shakes her head. “That’s not how I would tell it,” she says.',
  'So {name} tells them what really happened. Turnip pulled the cart. Mum told her where to go. The fly just had a ride! They all clap.',
  'Now they’re back home, and the cart is just a basket. {name} yawns. The fly is asleep on the lamp. Goodnight, Turnip. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“I am NOT sleepy,” says {name}, bouncing. Mum yawns. “Then we’d better play Moon Cart. The laundry basket is the cart.”',
  '“But who pulls it?” Mum digs in her dressing-gown pocket. A sock. A spoon. A whistle! Pheep! Clip-clop. A real mule is at the window.',
  'Her name is Turnip. She pulls the cart down the silver moon lane, counting her steps under her breath. “Four hundred and one…”',
  'Bzzz! A fly lands on the cart pole. “Captain Fizzbert! In charge! Faster, slowcoach, or I’ll prickle your ear!”',
  'Turnip flicks one ear and keeps going. Clip… clop. “Is he the boss?” whispers {name}. “What do you think?” says Mum.',
  'At the top of the hill, Fizzbert yells, “FASTER!” Turnip goes slower. “I go when Mum’s reins say go,” she says. “Not when a fly says.”',
  'Mum needs the delivery list. She digs in her pocket. A peppermint. A tiny umbrella. Another sock. “Hopeless!” buzzes Fizzbert.',
  'But Turnip already knows the way. Milk for Owl. Milk for Hedgehog. Milk for the Mouse twins. Fizzbert shouts, “I delivered that!”',
  'Then the cart hits a bump. Fizzbert is so busy shouting that he tumbles into the top of a milk bottle. Splosh! “Help! Sticky!”',
  '{name} takes the spoon from Mum’s pocket and fishes Fizzbert out, gently. “See?” says Mum. “Everything in that pocket is useful one day.”',
  'Fizzbert drips. “Thank you,” he says, quite small. “Being loud doesn’t make you the boss,” says Turnip. “But you can ride. Just ride.”',
  'At Nod Hollow, Fizzbert tells everyone, “I drove the cart!” Turnip snorts. “If a mule told that story, it would go differently.”',
  'So {name} tells it the true way: Turnip pulled, Mum steered, Fizzbert rode, and {name} did the spoon. Everyone claps. Even Fizzbert.',
  'Back home, the cart is a laundry basket again. “Who was the boss?” asks Mum. “Turnip,” yawns {name}. Fizzbert snores on the lamp. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“I am NOT sleepy,” says {name}, bouncing on the bed. Mum yawns a huge yawn. “Then we’d better play Moon Cart,” she says. “The laundry basket is the cart, and you are the milk.”',
  '“But who pulls it?” Mum digs in her dressing-gown pocket. A sock. A spoon. A whistle! Pheep! Clip-clop, clip-clop. A real mule is looking in at the window.',
  'Her name is Turnip. She is old and grey and very calm. She pulls the cart down the silver moon lane, counting her steps under her breath. “Four hundred and one, four hundred and two…”',
  'Bzzz! A fly lands on the cart pole, right by Turnip’s nose. “Captain Fizzbert! In charge! Faster, slowcoach, or I’ll prickle your ear!”',
  'Turnip flicks one ear and keeps going, exactly as before. Clip… clop. “Is he the boss?” whispers {name}. Mum raises one eyebrow. “What do you think?”',
  'At the top of Wobble Hill, Fizzbert yells, “FASTER!” Turnip goes slower, so the milk won’t spill. “I go when Mum’s reins say go,” she says. “Not when a fly says so.”',
  'Mum needs the delivery list. She digs in her pocket. A peppermint. A tiny umbrella. A rubber duck. Another sock. “Hopeless!” buzzes Fizzbert. “Utterly hopeless!”',
  'But Turnip already knows the way, by counting. Milk for Owl. Milk for Hedgehog. Milk for the Mouse twins, two tiny bottles. At every door, Fizzbert shouts, “I delivered that!”',
  'Then the cart hits a bump. Fizzbert is so busy shouting that he tumbles off the pole and into the top of a milk bottle. Splosh! “Help! I’m sticky! I’m creamy!”',
  '{name} takes the spoon from Mum’s pocket and fishes Fizzbert out, very gently. “See?” says Mum. “Everything in that pocket is useful one day. Even the duck. Probably.”',
  'Fizzbert drips. “Thank you,” he says, quite small. Turnip looks at him. “Being loud doesn’t make you the boss,” she says. “But you can ride along. Just ride.”',
  'At Nod Hollow, the villagers come out in their slippers. Fizzbert tells everyone, “I drove the cart!” Turnip snorts. “Hmph. If a mule told that story, it would go quite differently.”',
  'So {name} tells it the true way: Turnip pulled and knew the way, Mum steered, Fizzbert rode, and {name} did the spoon. Everyone claps. Even Fizzbert, a bit.',
  'Back home, the cart is a laundry basket again. “So who was the boss?” asks Mum. “Turnip,” yawns {name}. “She just listened to you, not to the buzzing.” Fizzbert snores on the lamp. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“I am NOT sleepy,” says {name}, bouncing on the bed. Mum yawns a huge yawn. “Then we’d better play Moon Cart,” she says. “The laundry basket is the cart, you are the milk, and I am the driver.”',
  '“But who pulls it?” Mum digs in her dressing-gown pocket, which has everything in it. A sock. A spoon. A whistle! Pheep! Clip-clop, clip-clop. A real mule is looking in at the window.',
  'Her name is Turnip. She is old and grey and very, very calm. She pulls the cart down the silver moon lane, counting her steps under her breath. “Four hundred and one, four hundred and two…”',
  'Bzzz! A fly lands on the cart pole, right by Turnip’s nose. He is tiny and shiny and very loud. “Captain Fizzbert! In charge! Faster, slowcoach, or I’ll prickle your ear!”',
  'Turnip flicks one ear and keeps going, exactly as before. Clip… clop. Clip… clop. “Is he the boss?” whispers {name}. Mum raises one eyebrow. “Hmm. What do you think?”',
  'At the top of Wobble Hill, Fizzbert yells, “FASTER! FULL SPEED!” Turnip goes slower, so the milk won’t spill. “I go when Mum’s reins say go,” she says, “and stop when they say stop. Not when a fly says so.”',
  'Mum needs the delivery list. She digs in her pocket. A peppermint. A tiny umbrella. A rubber duck. Another sock. A different sock. “Hopeless!” buzzes Fizzbert. “Utterly, totally hopeless!”',
  'But Turnip already knows the way, by counting her steps. Milk for Owl. Milk for Hedgehog. Milk for the Mouse twins, in two tiny bottles. At every door, Fizzbert shouts, “I delivered that!”',
  'Then the cart hits a bump. Fizzbert is so busy shouting that he tumbles right off the pole and into the top of a milk bottle. Splosh! “Help! I’m sticky! I’m creamy! I can’t fly!”',
  '{name} takes the spoon from Mum’s pocket and fishes Fizzbert out, very gently, and wipes the little wings with the sock. “See?” says Mum. “Everything in that pocket is useful one day. Even the duck. Probably.”',
  'Fizzbert drips. “Thank you,” he says, quite small. Turnip looks at him for a long time. “Being loud doesn’t make you the boss,” she says. “But you can ride along, if you like. Just ride.”',
  'At Nod Hollow, the villagers come out in their slippers to collect their milk. Fizzbert, nearly dry, tells everyone, “I drove the cart!” Turnip snorts. “Hmph. If a mule told that story, it would go quite differently.”',
  'So {name} tells it the true way: Turnip pulled and knew the way, Mum steered, Fizzbert rode, and {name} did the very important spoon. Everyone claps. Even Fizzbert, a little bit.',
  'Back home, the cart is a laundry basket again. “So who was the boss?” asks Mum. “Turnip,” yawns {name}. “She listened to you, not to the buzzing.” Fizzbert snores on the lampshade. Goodnight, Turnip. Goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '“I am NOT sleepy,” says {name}, bouncing on the bed for the fifth time. Mum yawns a huge yawn. “Then we’d better play Moon Cart,” she says. “The laundry basket is the cart, you are the milk, and I am the driver.”',
  '“But who pulls it?” Mum digs in her dressing-gown pocket, which has absolutely everything in it. A sock. A spoon. A whistle! Pheep! Clip-clop, clip-clop. A real mule is looking in at the window, chewing.',
  'Her name is Turnip. She is old and grey and very, very calm, with a daisy chain looped over her ears. She pulls the cart down the silver moon lane, counting her steps under her breath. “Four hundred and one, four hundred and two…”',
  'Bzzz! A fly lands on the cart pole, right by Turnip’s nose. He is tiny and shiny and astonishingly loud. “Captain Fizzbert! In charge! Faster, slowcoach, or I’ll prickle your ear!”',
  'Turnip flicks one ear and keeps going, exactly as before. Clip… clop. Clip… clop. “Is he the boss?” whispers {name}. Mum raises one eyebrow, the way she does. “Hmm. What do you think?”',
  'At the top of Wobble Hill, Fizzbert yells, “FASTER! FULL SPEED! ZOOM!” Turnip goes slower, so the milk won’t spill. “I go when Mum’s reins say go,” she says, “and I stop when they say stop. Not when a fly says so.”',
  'Mum needs the delivery list. She digs in her pocket. A peppermint. A tiny umbrella. A rubber duck. Another sock. A different sock. Half a biscuit. “Hopeless!” buzzes Fizzbert. “Utterly, totally, completely hopeless!”',
  'But Turnip already knows the way, by counting her steps, the same as every night. Milk for Owl. Milk for Hedgehog. Milk for the Mouse twins, in two tiny bottles. At every single door, Fizzbert shouts, “I delivered that!”',
  'Then the cart hits a bump. Fizzbert is so busy shouting that he tumbles right off the pole and into the creamy top of a milk bottle. Splosh! “Help! I’m sticky! I’m creamy! I can’t fly! This is not in charge at all!”',
  '{name} takes the spoon from Mum’s pocket and fishes Fizzbert out, very gently, then dabs the little wings dry with the sock. “See?” says Mum. “Everything in that pocket is useful one day. Even the duck. Probably.”',
  'Fizzbert drips. “Thank you,” he says, in a voice quite small. Turnip looks at him for a long time. “Being loud doesn’t make you the boss,” she says. “But you can ride along, if you like. Just ride.”',
  'At Nod Hollow, the villagers come out in their slippers to collect their milk. Fizzbert, nearly dry, tells everyone, “I drove the cart! All by myself!” Turnip snorts. “Hmph. If a mule told that story, it would go quite differently.”',
  'So {name} tells it the true way: Turnip pulled and knew the way, Mum steered, Fizzbert rode, and {name} did the very important rescue with the spoon. Everyone claps. Even Fizzbert, a little bit, with one sticky foot.',
  'Back home, the cart is a laundry basket again. “So who was the boss?” asks Mum. “Turnip,” yawns {name}. “She listened to you, not to the buzzing.” Fizzbert snores tiny snores on the lampshade. Goodnight, Turnip. Goodnight.',
];

export default {
  id: 'mum-the-moon-cart-and-the-fly-who-was-driving',
  title: 'Mum, the Moon Cart and the Fly Who Was Definitely Driving',
  mood: 'bedtime',
  genre: 'fablesTruth',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'big-little-moments'],
  source: { tale: 'The Fly and the Draught-Mule', origin: 'Aesop’s Fables (Townsend no. 227)' },
  blurb:
    '{name} is NOT sleepy, so Mum invents Moon Cart, and a real mule called Turnip turns up at the window. Then Captain Fizzbert the fly lands on the cart and starts bossing everybody about. A cosy bedtime ride with a very loud passenger.',
  lesson:
    'Being loud and bossy doesn’t make you the boss, and a true story gives everyone their part.',
  artStyle:
    'Soft watercolour and pencil on textured paper with warm lamplight against deep night blues, cosy and a little bit funny, with small hand-drawn sound words. Palette: midnight blue, moon silver, milk white, warm lamp gold and dressing-gown plum. The bedroom has a striped rug, a round lamp with a fringed lampshade and a big wicker laundry basket; out of the window, the garden path turns into a silver moon lane winding over Wobble Hill to Nod Hollow, a tiny village of round doors and glowing windows where an owl, a hedgehog and two little mice live. Mum wears a long plum dressing gown with one enormous, saggy front pocket that things keep spilling out of (a sock, a spoon, a whistle, a peppermint, a tiny umbrella, a yellow rubber duck), and her hair is in a messy bun with a big plum scrunchie. Turnip is an old grey mule with long soft ears, a white muzzle, a daisy chain looped over her ears and a calm, half-closed, deeply patient face; she pulls the laundry basket, now on four wooden wheels and loaded with small milk bottles. Captain Fizzbert Whinewing is a tiny shiny blue-green fly with big red eyes, a little paper megaphone and a bossy pointing leg; after his splash his wings are drawn with creamy drips. Calm, warm and gently silly.',
  scenes: [
    'Bedtime: the child bouncing on the bed, Mum yawning in her plum dressing gown beside the wicker laundry basket.',
    'Mum pulling a sock, a spoon and a whistle from her pocket; a grey mule with a daisy chain peering in at the window.',
    'The laundry basket on wheels, full of milk bottles, pulled by Turnip down a silver moon lane; the child and Mum riding.',
    'A tiny shiny fly with a paper megaphone landing on the cart pole by Turnip’s nose.',
    'Turnip flicking one ear, calm; the child whispering to Mum, who raises one eyebrow.',
    'The top of Wobble Hill: Fizzbert yelling “FASTER!”; Turnip walking slowly, milk bottles steady.',
    'Mum’s pocket spilling a peppermint, a tiny umbrella, a rubber duck and socks; Fizzbert facepalming with a leg.',
    'Round doors in Nod Hollow: milk for Owl, Hedgehog and the Mouse twins; Fizzbert shouting “I delivered that!”',
    'A bump: Fizzbert tumbling into the creamy top of a milk bottle, SPLOSH.',
    'The child lifting Fizzbert out on a spoon and dabbing his wings with a sock; Mum smiling.',
    'Dripping, small Fizzbert saying thank you; Turnip looking down at him kindly.',
    'Villagers in slippers; Fizzbert boasting through his megaphone; Turnip snorting.',
    'The child telling the true story with arms wide; everyone clapping, Fizzbert clapping with one sticky foot.',
    'Back in the bedroom: the laundry basket is a basket again, the child tucked in, Fizzbert asleep on the lampshade, a grey mule ear just visible at the window.',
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
      ask: 'A bossy fly is on the cart! What should {name} say to him?',
      options: [
        {
          icon: '🤫',
          label: 'Shh, please!',
          line: '“Shh, please,” says {name}. Fizzbert does not shh.',
        },
        {
          icon: '❓',
          label: 'Who are you?',
          line: '“Who are you?” asks {name}. “The captain!” says Fizzbert.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Fizzbert is stuck in the cream! Which thing from Mum’s pocket should {name} use?',
      options: [
        {
          icon: '🥄',
          label: 'The spoon',
          line: '{name} picks the spoon. Careful, careful.',
        },
        {
          icon: '🦆',
          label: 'The rubber duck',
          line: '{name} tries the duck. It just squeaks. So, the spoon. Careful, careful.',
        },
      ],
    },
  ],
} satisfies StarterStory;
