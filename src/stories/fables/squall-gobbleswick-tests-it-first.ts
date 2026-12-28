import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Fair day, {name}!',
  'Grr. No string!',
  'Gulp! A chip.',
  'Gulp! Onion, chip.',
  'Gulp! Doughnut, onion, chip.',
  'Gulp! Corn too!',
  'Gulp! Wobbly jelly!',
  'The big fish loaf!',
  'GULP! Stuck!',
  'Loaf, jelly, corn…',
  'Flop. Mmmf!',
  'Too big, Squall.',
  'Pull, pull, pull!',
  'HIC! Pop, pop, pop!',
  'Oops. Sorry.',
  'Share, share!',
  'Up, Wallis!',
  'One crumb. Yum!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} helps at a fair by the sea. Squall is a seagull. It’s his job to taste the food, to see if it’s good.',
  'Wallis is a bird too. She’s a red kite. Nub the crab tries to tie a string on her! “I’m NOT that kind of kite!” she says.',
  'Squall sees a chip. “I have to test it!” he says. But he doesn’t just taste it. GULP! He eats it all!',
  'Then he sees an onion. GULP! Now there’s an onion on top of the chip in his tummy.',
  'Then he sees a jam doughnut. GULP! Now there’s a doughnut, an onion and a chip in there.',
  'Then he sees some corn. GULP! Corn, doughnut, onion, chip! It’s getting full in there.',
  'Then he sees some jelly. GULP! Jelly, corn, doughnut, onion, chip! His tummy goes wibble-wobble.',
  'Now here comes the baker with a very big loaf of bread. It’s the Great Fish Loaf! It’s lunch for everyone at the fair!',
  '“I have to test it!” says Squall. He opens his beak very wide. GULP! But it’s too big! Half of it sticks out!',
  'Loaf, jelly, corn, doughnut, onion, chip! It’s all in Squall. And the loaf is stuck!',
  'He tries to fly. But he’s too heavy now. Flop! He falls down on the sand. “Mmmf!”',
  'Wallis lands next to him. “You took too much,” she says. “Just take what fits in your beak.”',
  '{name} pulls on the loaf. The baker pulls {name}. Nub pulls the baker. Wallis pulls too. Pull!',
  'HIC! POP! Out comes the loaf! Then out come the jelly, the corn, the doughnut, the onion and the chip!',
  '“I’m sorry,” says Squall. “I took too much. Now nobody has any lunch.” He feels so bad.',
  '{name} has an idea. “You can be the one who shares!” So Squall gives everyone a piece of the bread.',
  'Wallis gets a piece too. She’s happy now! So she lets {name} tie a ribbon on her foot. She flies just like a toy kite!',
  'Squall still tastes the food. But now he takes one little crumb. He leaves the rest for everyone else!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} is the Helper at the Double-Tide Fair on Lantern Pier. Squall Gobbleswick the gull is the Taster-in-Chief.',
  'Above them hovers Wallis Tailfork, a red kite. Nub the crab tries to tie string to her. “I am NOT a toy!”',
  'Squall spots a chip. “Quality control!” GULP! This is the chip that Squall gulped. “Too greedy,” sniffs Wallis.',
  'Squall spots a pickled onion. “Quality control!” GULP! This is the onion that sat on the chip that Squall gulped.',
  'Next, a jam doughnut. GULP! This is the doughnut that squashed the onion that sat on the chip that Squall gulped.',
  'Next, corn on the cob. GULP! The corn pokes the doughnut, the doughnut squashes the onion, the onion sits on the chip.',
  'Next, a jelly shaped like a lighthouse. GULP! Jelly, corn, doughnut, onion, chip. Squall’s tummy goes wibble-wobble.',
  'Then the baker wheels out the Great Fish Loaf. It is as long as a rowing boat, and it is lunch for everyone.',
  '“Quality control!” cries Squall. He opens wide and GULPS. The loaf goes in, but its tail sticks out!',
  'This is the loaf that squished the jelly that bumped the corn that poked the doughnut that squashed the onion that sat on the chip!',
  'Squall flaps, but he is far too heavy to fly. He wobbles off the pier and plops onto the sand. “Mmmf!”',
  'Wallis lands beside him. “A beak should only take what fits in it,” she says. “Even a gull knows that.”',
  '{name} grabs the loaf’s tail and pulls. The baker pulls {name}. Nub pulls the baker. Wallis grumbles, then pulls Nub.',
  'HIC! Out pops the loaf, then the jelly, the corn, the doughnut, the onion and the chip, right onto the fair table!',
  'Squall shakes his feathers. “I took far too much,” he says quietly. “I got stuck, and nobody got any lunch.”',
  '{name} has an idea. “Squall, you can be Sharer-in-Chief!” Squall tears the loaf into pieces that fit every beak and mouth.',
  'Wallis gets the crispiest piece. Then she holds out one foot. {name} ties on a ribbon, and Wallis soars like a kite, on purpose.',
  'This is the gull who shares at the fair. Now Squall tests one crumb at a time. “Quality control,” he says. “Small bites.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It is the Double-Tide Fair on Lantern Pier, and {name} is the Fair Helper. Squall Gobbleswick the gull is the Taster-in-Chief. He wears a bottle-cap badge to prove it.',
  'Above the pier hovers Wallis Tailfork, a red kite with a forked tail. Nub the hermit crab keeps trying to tie string to her foot. “I am a BIRD,” snaps Wallis. “Not a toy!”',
  'Squall spots a chip. “Quality control!” he squawks. GULP! This is the chip that Squall gulped. Wallis sniffs. “A gull should catch sprats, not chips.”',
  'Squall spots a pickled onion. “Quality control!” GULP! This is the onion that sat on the chip that Squall gulped. His eyes water a little. “Tangy,” he says.',
  'Next comes a jam doughnut. “Quality control!” GULP! This is the doughnut that squashed the onion that sat on the chip that Squall gulped. Wallis rolls her eyes.',
  'Next comes corn on the cob. It goes in sideways, like a yellow moustache, then GULP! The corn pokes the doughnut, the doughnut squashes the onion, the onion sits on the chip.',
  'Next comes a green jelly shaped like a lighthouse. GULP! Jelly, corn, doughnut, onion, chip. Squall’s tummy goes wibble-wobble. “All tested,” he says. “All excellent.”',
  'Then the baker wheels out the Great Fish Loaf. It is a bread fish as long as a rowing boat, with raisin eyes, and it is lunch for the whole fair.',
  '“Quality control!” cries Squall. He opens his beak wider than wide and GULPS. In goes the head, in go the fins, but the tail sticks right out of his beak!',
  'This is the loaf that squished the jelly that bumped the corn that poked the doughnut that squashed the onion that sat on the chip that Squall gulped! He is completely stuck.',
  'Squall flaps and flaps, but he is far too heavy to fly. He wobbles to the edge of the pier and plops onto the soft sand below. “Mmmf,” he says. “Mmmf-mmf!”',
  'Wallis glides down and folds her wings. “A beak should only take what fits in it,” she says. “Even a gull ought to know that. Now look at you. And look at lunch.”',
  '{name} grabs the loaf’s tail and pulls. The baker pulls {name}. Nub pulls the baker. Wallis grumbles, “Fine,” and pulls Nub. Pull, pull, PULL!',
  'HIC! Out pops the loaf, then the jelly, the corn, the doughnut, the onion and the chip. They land on the fair table in a heap, with the jelly on top like a hat.',
  'Squall shakes out his feathers. “I took far too much,” he says in a small voice. “I got stuck, the loaf got slobbery, and nobody got any lunch. Sorry, everyone.”',
  '{name} has an idea. “Squall, you could be Sharer-in-Chief!” So Squall tears the loaf into pieces, one that fits every beak and mouth at the fair. “Quality control!”',
  'Wallis gets the crispiest piece. Then she holds out one foot. {name} ties on a ribbon, and Wallis soars above the pier like a kite, on purpose. Nub claps both claws.',
  'This is the gull who shares at the fair, and the kite with the ribbon up in the air. Now Squall tests one crumb at a time. “Quality control,” he says. “Small bites.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It is the Double-Tide Fair on Lantern Pier, where two moons pull the tide in twice. {name} is the Fair Helper. Squall Gobbleswick the gull is the Taster-in-Chief, with a bottle-cap badge to prove it.',
  'Above the pier hovers Wallis Tailfork, a red kite with a forked tail and a very cross face. Nub the hermit crab keeps trying to tie string to her foot. “I am a BIRD,” she snaps. “Not a toy!”',
  'Squall spots a chip. “Quality control!” he squawks, and GULP! This is the chip that Squall gulped. Wallis sniffs from above. “A gull should catch sprats in the sea, not chips on a pier.”',
  'Squall spots a pickled onion. “Quality control!” GULP! This is the onion that sat on the chip that Squall gulped. His eyes water a little. “Tangy,” he croaks. “Very tangy. Next!”',
  'Next comes a jam doughnut. “Quality control!” GULP! This is the doughnut that squashed the onion that sat on the chip that Squall gulped. Wallis rolls her eyes so hard she nearly loses height.',
  'Next comes a corn on the cob. It goes in sideways, like a yellow moustache, then GULP! Now the corn pokes the doughnut, the doughnut squashes the onion, and the onion sits on the chip.',
  'Next comes a green jelly shaped like a lighthouse. GULP! Jelly, corn, doughnut, onion, chip. Squall’s tummy goes wibble-wobble, wibble-wobble. “All tested,” he declares. “All excellent. I am an expert.”',
  'Then the baker wheels out the Great Fish Loaf. It is a bread fish as long as a rowing boat, with raisin eyes and a crust like golden scales, and it is lunch for the whole entire fair.',
  '“Quality control!” cries Squall. He stretches his beak wider than wide and GULPS. In goes the head, in go the fins, but the tail sticks right out, like a bread flag.',
  'This is the loaf that squished the jelly that bumped the corn that poked the doughnut that squashed the onion that sat on the chip that Squall gulped! He is stuck as stuck can be.',
  'Squall flaps and flaps, but he is far too heavy to fly. He wobbles to the very edge of the pier, teeters, and plops onto the soft sand below. “Mmmf,” he says. “Mmmf-mmf!”',
  'Wallis glides down and folds her wings neatly. “A beak should only take what fits in it,” she says. “Even a gull ought to know that. Now look at you. And look at everybody’s lunch.”',
  '{name} grabs the loaf’s tail and pulls. The baker grabs {name} and pulls. Nub grabs the baker and pulls. Wallis sighs, “Oh, fine,” and grabs Nub. Pull, pull, PULL!',
  'HIC! Out pops the loaf, then the jelly, the corn, the doughnut, the onion and the chip. They sail over the sand and land on the fair table in a tidy heap, with the jelly on top like a hat.',
  'Squall shakes out his ruffled feathers. “I took far too much,” he says in a small voice. “I got stuck, the loaf got slobbery, and nobody got any lunch at all. Sorry, everyone.”',
  '{name} has an idea. “Squall, you could be Sharer-in-Chief instead!” So Squall tears the loaf into pieces, one that fits every beak, paw and mouth at the fair. “Quality control!” he announces.',
  'Wallis gets the crispiest piece, and her cross face softens. Then she holds out one foot. {name} ties on a ribbon, and Wallis soars over the pier like a kite, on purpose. Nub claps both claws.',
  'This is the gull who shares at the fair, and the kite with the ribbon up in the air. Now Squall tests one crumb at a time, then passes the rest along. “Quality control,” he says. “Small bites.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It is the Double-Tide Fair on Lantern Pier, where two moons pull the tide in twice a day and the stalls smell of sugar and salt. {name} is the Fair Helper. Squall Gobbleswick the gull is the Taster-in-Chief, with a bottle-cap badge to prove it.',
  'Above the pier hovers Wallis Tailfork, a red kite with a forked tail and a permanently cross face. Nub the hermit crab keeps trying to tie a piece of string to her foot. “I am a BIRD,” she snaps. “I am not a toy on a string!”',
  'Squall spots a chip on a paper plate. “Quality control!” he squawks, and GULP! This is the chip that Squall gulped. Wallis sniffs from above. “A gull should catch sprats in the sea, not snatch chips on a pier.”',
  'Squall spots a pickled onion. “Quality control!” GULP! This is the onion that sat on the chip that Squall gulped. His eyes water a little. “Tangy,” he croaks, scribbling on his clipboard. “Extremely tangy. Next!”',
  'Next comes a jam doughnut, still warm. “Quality control!” GULP! This is the doughnut that squashed the onion that sat on the chip that Squall gulped. Wallis rolls her eyes so hard she nearly drops out of the sky.',
  'Next comes a buttery corn on the cob. It goes in sideways, like a yellow moustache, and then GULP! Now the corn pokes the doughnut, the doughnut squashes the onion, and the onion sits on the chip.',
  'Next comes a green jelly shaped like a lighthouse. GULP! Jelly, corn, doughnut, onion, chip. Squall’s tummy goes wibble-wobble, wibble-wobble. “All tested,” he declares, puffing out his chest. “All excellent. I am an expert.”',
  'Then the baker wheels out the Great Fish Loaf. It is a bread fish as long as a rowing boat, with raisin eyes and a crust like golden scales, and it is meant to be lunch for the whole entire fair.',
  '“Quality control!” cries Squall, and nobody can stop him. He stretches his beak wider than wide and GULPS. In goes the head, in go the fins, but the tail sticks right out of his beak, like a bread flag.',
  'This is the loaf that squished the jelly that bumped the corn that poked the doughnut that squashed the onion that sat on the chip that Squall gulped! His cheeks bulge. His eyes bulge. He is stuck as stuck can be.',
  'Squall flaps and flaps, but he is far too heavy to fly. He wobbles to the very edge of the pier, teeters on one foot, and plops onto the soft sand below like a dropped pillow. “Mmmf,” he says. “Mmmf-mmf!”',
  'Wallis glides down and folds her wings neatly. “A beak should only take what fits in it,” she says. “Even a gull ought to know that. Now look at you, stuck in the sand. And look at everybody’s lunch, stuck in you.”',
  '{name} grabs the loaf’s tail and pulls. The baker grabs {name} and pulls. Nub grabs the baker’s apron and pulls. Wallis sighs, “Oh, very well,” and grabs Nub’s shell. Pull, pull, PULL! It is a very long, very wobbly line.',
  'HIC! Out pops the loaf, then the jelly, the corn, the doughnut, the onion and the chip. They sail over the sand in a perfect arc and land on the fair table in a tidy heap, with the lighthouse jelly on top like a hat.',
  'Squall shakes out his ruffled feathers and looks at his feet. “I took far too much,” he says in a small voice. “I got stuck, the loaf got slobbery, and nobody got any lunch at all. I’m sorry, everyone.”',
  '{name} has an idea. “Squall, you could be Sharer-in-Chief instead!” So Squall tears the loaf into pieces, one that fits every beak, paw and mouth at the fair, from the baker’s big flippers to Nub’s tiny claws. “Quality control!” he announces.',
  'Wallis gets the crispiest piece, and her cross face slowly softens. Then she holds out one foot. {name} ties on a long red ribbon, and Wallis soars over the pier like a kite, on purpose, for the very first time. Nub claps both claws.',
  'This is the gull who shares at the fair, and the kite with the ribbon up in the air. Now Squall tests one crumb at a time and passes the rest along. “Quality control,” he says, very seriously. “Small bites. Plenty for everyone.”',
];

export default {
  id: 'squall-gobbleswick-tests-it-first',
  title: 'Squall Gobbleswick Tests It First (GULP!)',
  mood: 'daytime',
  genre: 'fablesEnough',
  voice: 'cumulative',
  touches: ['pile-up', 'grumpy-heart', 'silly-food'],
  source: { tale: 'The Seagull and the Kite', origin: 'Aesop’s Fables (Townsend no. 152)' },
  blurb:
    'Squall the gull is Taster-in-Chief at the pier fair, so he tests a chip, an onion, a doughnut, a corn cob, a jelly lighthouse… and then the Great Fish Loaf meant for everyone. GULP. Now {name} has a very stuck gull and a very cross kite to deal with.',
  lesson: 'Only take what fits. Grab too much and you get stuck, and nobody gets any.',
  artStyle:
    'Bright seaside risograph print in coral, teal, mustard and cream, with visible grain and slightly offset color layers. Lantern Pier has striped stalls, paper lanterns and two pale moons in the afternoon sky. Squall Gobbleswick is a plump white herring gull with grey wings, a yellow beak with a red dot, a bottle-cap badge on a string round his neck and a lolly-stick clipboard tucked under one wing; each gulp shows as a new lump in his throat, and when stuck his cheeks bulge with the bread tail poking out of his beak. Wallis Tailfork is a slim rust-red kite with a pale grey head, a deep forked tail and a permanently cross brow, later with a long red ribbon tied to one foot. Nub is a tiny hermit crab in a blue-striped whelk shell, always clutching a ball of string. The baker is a kindly walrus in a flour-dusted apron. The Great Fish Loaf is a golden bread fish as long as a rowing boat, with raisin eyes and crust like scales. Cheerful, crowded, funny.',
  scenes: [
    'Lantern Pier at the Double-Tide Fair under two moons: the child in a Helper sash beside Squall the gull wearing a bottle-cap badge.',
    'Wallis the red kite hovering crossly while tiny Nub the hermit crab reaches up with a ball of string.',
    'Squall gulping a chip from a paper plate; a small lump in his throat; Wallis sniffing above.',
    'Squall gulping a pickled onion, eyes watering, scribbling on his lolly-stick clipboard.',
    'A jam doughnut vanishing into Squall; a cutaway bubble shows doughnut on onion on chip.',
    'A corn cob going in sideways like a yellow moustache.',
    'A green jelly lighthouse wobbling down; Squall’s tummy wobbling too, Wallis rolling her eyes.',
    'The walrus baker wheeling out the Great Fish Loaf, as long as a rowing boat, raisin eyes gleaming; the child helping steer the trolley.',
    'Squall’s beak stretched hugely around the loaf, its bread tail sticking out like a flag.',
    'A cutaway pile inside round Squall: loaf, jelly, corn, doughnut, onion, chip, stacked like a tower.',
    'Squall teetering off the pier edge and plopping onto the soft sand, “Mmmf!”',
    'Wallis landing beside him with folded wings and a lecturing look.',
    'A long tugging line on the sand: the child, the walrus baker, Nub, and a grumbling Wallis gripping Nub’s shell.',
    'HIC! Everything shooting out in an arc and landing on the fair table, jelly lighthouse on top like a hat.',
    'A deflated, sheepish Squall shaking out ruffled feathers while everyone looks at the slobbery loaf.',
    'Squall as Sharer-in-Chief tearing the loaf into pieces of every size, a crumb for Nub, a slab for the baker.',
    'The child tying a red ribbon to Wallis’s foot; Wallis soaring like a kite while Nub claps both claws.',
    'Sunset on the pier: Squall nibbling a single crumb, Wallis looping overhead with her ribbon, everyone eating together.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 8,
      ask: 'Where should {name} put the Great Fish Loaf: on the long table, or in the bakery cart?',
      options: [
        {
          icon: '🍞',
          label: 'On the long table',
          line: '{name} helps lift the loaf onto the long table. But Squall has seen it.',
        },
        {
          icon: '🛒',
          label: 'In the bakery cart',
          line: '{name} helps push the loaf toward the bakery cart. But Squall has seen it.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'What should {name} say to stuck Squall: “Hold on!” or “We can fix this!”?',
      options: [
        {
          icon: '🤝',
          label: 'Hold on, Squall!',
          line: '“Hold on, Squall!” says {name}, and rolls up both sleeves.',
        },
        {
          icon: '🔧',
          label: 'We can fix this!',
          line: '“We can fix this, Squall!” says {name}, and rolls up both sleeves.',
        },
      ],
    },
  ],
} satisfies StarterStory;
