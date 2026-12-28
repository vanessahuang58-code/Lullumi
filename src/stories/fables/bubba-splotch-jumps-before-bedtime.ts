import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bath time, {name}!',
  'Two frogs. Ribbit!',
  'Hup! Slip! Splat!',
  'Glug, glug! Uh-oh.',
  'The frogs talk!',
  'New pond. Hop, hop!',
  'The sink? Splosh!',
  'Cat bowl? Hmph!',
  'Fish bowl? “Full!”',
  'Outside. Moon. Shh.',
  'A deep well. “Hup!”',
  '“WAIT!”',
  'Look first. Okay.',
  'Our own pond!',
  'Water. Stones. Lily pad.',
  'Look… then HUP!',
  'Ribbit. Purr.',
  'Look first, Mum! Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s a hot night. {name} is playing in the bath. “Ten more minutes,” says Mum. “Then it’s bedtime.”',
  '{name} has two toy frogs, Bubba and Pipette. “Let’s play frogs in a pond!” says {name}. Mum makes them talk. Ribbit!',
  'Bubba jumps, but he doesn’t look first. Slip! Splat! He lands in the soap dish!',
  'Oops! Mum bumps the plug with her arm. Glug, glug! All the bath water runs out. “Oh no! The pond is going away!” says {name}.',
  'Then the frogs blink. They can move all by themselves! They’re REAL! “We need a new pond!” says Bubba.',
  'The frogs hop away to look for a pond. {name} and Mum go after them. Hop, hop, hop!',
  'Bubba jumps into the kitchen sink. Splosh! It’s full of dishes. “But how do we get out?” asks Pipette. No, not here.',
  'Bubba jumps into the cat’s water bowl. Splash! The cat gets all wet. “Hmph!” No, not here.',
  'Then they see the goldfish bowl. “There’s no room!” says the goldfish. No, not here.',
  'They all go out to the garden. The moon is big, and Mum has a light.',
  'There’s an old well here. That’s a deep, deep hole with water in it. “This is PERFECT!” says Bubba. He gets ready to jump!',
  '“WAIT!” says Pipette. “It’s so deep! If we jump in, how will we get out?” Good thinking, Pipette!',
  'Bubba stops. “Oh,” he says. “You’re right. I should look before I leap.” That means look first, and then jump.',
  'But the frogs still need a home. {name} has an idea. “Let’s make a pond!”',
  'They fill it up with water. They put in some stones, so the frogs can climb out. They put in a lily pad too.',
  'This time, Bubba looks first. Is there water? Yes! Is there a way out? Yes! HUP! Splash!',
  'The frogs sing a soft goodnight song. Even the grumpy cat likes it. She purrs.',
  'Mum is so tired that she jumps for the bed. “Mum! Look first!” The cat is on it! Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s a hot summer night, and {name} is in the bath. “Ten more minutes,” says Mum, “then bed.”',
  '“Let’s play frogs in a marsh!” says {name}. Mum does the voices. Bubba goes “HUP!” Pipette goes, “But how do we get out?”',
  'Bubba the big frog jumps before he looks, straight into the soap dish. Slip! Splat! “Told you,” squeaks Pipette.',
  'Then Mum’s elbow bumps the plug. Glug, glug, glug! “Oh no,” says {name}. “The marsh is drying up!”',
  'And the frogs blink. All by themselves. “Our marsh!” says Bubba. “We need a new pond!” Mum stares. “Well. That’s new.”',
  'Wrapped in a towel, {name} follows the frogs down the dark hall, with Mum right behind. Hop, hop, hop.',
  'In the kitchen, Bubba leaps into the sink. HUP! Splosh! It’s full of dishes. “How do we get out?” asks Pipette.',
  'Next, Bubba leaps into the cat’s water bowl. Splash! Lady Huffington, the grumpy old cat, gets wet whiskers. “Hmph.”',
  'The goldfish bowl? “Full,” says the goldfish, and turns away. “Fair enough,” says Mum.',
  'Out in the garden, the moon is big and the grass is cool. Mum holds the torch. Crickets sing.',
  'At the bottom of the garden is an old well, deep and cool, with water far down. “PERFECT!” says Bubba. “HUP!”',
  '“WAIT!” says Pipette. “If this well dries up too, how would we ever get out?” {name} shines the torch down. So deep. So slippery!',
  'Bubba freezes mid-hop. “Hmph,” he says. “Look before you leap. Fine.” Mum smiles. “Best question all night.”',
  '“But where will they live?” asks Mum. {name} thinks. “Let’s MAKE a pond!”',
  'They fill it with the hose, add flat stones for steps in and out, and a saucer for a lily pad.',
  'Bubba crouches. Then he stops and looks. Water? Yes. A way out? Yes. “NOW,” he says. HUP! Splash!',
  'The two frogs sing a soft goodnight song. Lady Huffington sits by the pond, grumpy… then purrs.',
  'Back inside, Mum leaps for the bed. “Mum! Look before you leap!” Mum looks. The cat is on the pillow. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s a hot, sticky summer night, and {name} is in the bath with two rubber frogs. “Ten more minutes,” says Mum, “then bed. And I mean it.”',
  '“Let’s play frogs in a marsh!” says {name}. Mum does the voices. Big Bubba goes, “HUP!” Little Pipette goes, “But how do we get out?” about everything.',
  'Bubba always jumps first and looks later. HUP! Straight into the soap dish. Slip, slide, SPLAT! “Told you,” squeaks Pipette. “No way out of a soap dish.”',
  'Then Mum leans over, and her elbow bumps the plug. Glug, glug, glug! “Oh no,” gasps {name}. “The marsh is drying up! The frogs need a new home!”',
  'And the frogs blink. All by themselves. Bubba stretches his spongy tummy. “Our marsh is gone!” he croaks. “We need a new pond!” Mum stares. “Well. That’s new.”',
  'Wrapped in a towel, {name} follows the frogs down the dark hallway, and Mum tiptoes right behind, still holding the bath duck. Hop, hop, hop.',
  'In the kitchen, Bubba spots the sink. HUP! Splosh! Into the washing-up water. Pipette peers over the edge. “Bubba, it’s deep and slippery. How do we get out?”',
  'Next, Bubba leaps into the cat’s water bowl. Splash! Lady Huffington, the grumpy old cat, gets wet whiskers. She looks at Mum. She looks at the frog. “Hmph.”',
  'They try the goldfish bowl. “Full,” says the goldfish, and turns its back. “Fair enough,” says Mum. “Who’s got a better idea?”',
  'So out they go into the garden. The moon is big and round, the grass is cool, and the crickets are singing. Mum holds the torch.',
  'At the very bottom of the garden is the old wishing well, deep and cool and dark, with water shining far, far down. “PERFECT!” says Bubba. He crouches. “HUP—”',
  '“WAIT!” cries Pipette. “What if this well dries up too? How would we ever get out?” {name} shines the torch down. The walls are deep and mossy and very slippery.',
  'Bubba freezes, one leg in the air. “Hmph,” he says. “Look before you leap. Fine. FINE.” Mum smiles at Pipette. “That’s the best question anyone’s asked all night.”',
  '“But where will they live?” asks Mum. {name} looks around the moonlit garden and has an idea. “If there’s no good pond… let’s MAKE one!”',
  'They sink it in the flower bed and fill it with the hose. {name} adds flat stones like stairs, in and out. Mum floats a saucer for a lily pad.',
  'Bubba crouches. Then he stops. He looks. Water? Yes. Stairs to climb out? Yes. Pipette nods. “NOW,” says Bubba. HUP! Splash! The best splash ever.',
  'The two frogs sing a soft goodnight song. Lady Huffington stalks over, grumpy, and sits by the new pond. Then, very quietly, she starts to purr.',
  'Back inside, Mum yawns and leaps for the bed. “Mum! Look before you leap!” Mum looks. Lady Huffington is on the pillow. Ribbit, says the garden. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s a hot, sticky summer night, and {name} is in the bath with two rubber frogs and a lot of bubbles. “Ten more minutes,” says Mum, “then bed. And I really mean it this time.”',
  '“Let’s play frogs in a marsh!” says {name}. Mum does the voices. Big Bubba Splotch goes, “HUP!” Little Pipette Pondle asks, “But how do we get out?” about absolutely everything.',
  'Bubba always jumps first and looks later. HUP! Straight into the soap dish. Slip, slide, SPLAT! “Told you,” squeaks Pipette. “There’s no way out of a soap dish. I checked.”',
  'Then Mum leans over to grab the shampoo, and her elbow bumps the plug. Glug, glug, glug! “Oh no,” gasps {name}. “The marsh is drying up! The frogs need a new home!”',
  'And the frogs blink. All by themselves. Bubba stretches his spongy green tummy. “Our marsh is gone!” he croaks. “We need a new pond, quick!” Mum stares. “Well,” she says. “That’s new.”',
  'Wrapped in a towel, {name} follows the frogs down the dark hallway. Mum tiptoes right behind, still holding the bath duck, just in case. Hop, hop, hop, past the shoes and the sleepy coats.',
  'In the kitchen, Bubba spots the sink. HUP! Splosh! Right into the washing-up water, between a pan and a spoon. Pipette peers over the edge. “Bubba, it’s deep and slippery. How do we get out?”',
  'Next, Bubba leaps into the cat’s water bowl. Splash! Lady Huffington, the grumpy old cat, gets wet whiskers. She looks at Mum. She looks at the frog. Lady Huffington looks at {name}. “Hmph.”',
  'They try the goldfish bowl. “Full,” says the goldfish, and turns its back with a flick. “Fair enough,” says Mum. “It is a very small bowl. Who’s got a better idea?”',
  'So out they go into the garden, toes on the cool, damp grass. The moon is big and round, the crickets are singing, and Mum holds the torch like an explorer.',
  'At the very bottom of the garden is the old wishing well, deep and cool and dark, with water shining far, far down. “PERFECT!” says Bubba. “Cool and wet!” He crouches. “HUP—”',
  '“WAIT!” cries Pipette. “What if this well dries up too, like the marsh? How would we ever get out?” {name} shines the torch down. The walls are deep and mossy and very, very slippery.',
  'Bubba freezes, one leg in the air. “Hmph,” he grumbles. “Look before you leap. Fine. FINE.” Mum smiles at Pipette. “That,” she says, “is the best question anyone has asked all night.”',
  '“But where will they live?” asks Mum. {name} looks around the moonlit garden, at the shed, the flower beds and the hose, and has an idea. “If there’s no good pond… let’s MAKE one!”',
  'They sink it into the flower bed and fill it up with the hose. {name} adds flat stones like a little staircase, in and out. Mum floats a saucer for a lily pad.',
  'Bubba crouches. Then he stops. He looks. Water? Yes. Stairs to climb out? Yes. Somewhere to sit? Yes. Pipette nods. “NOW,” says Bubba. HUP! Splash! The best splash of his whole life.',
  'The two frogs sit on the saucer and sing a soft goodnight song. Lady Huffington stalks over, grumpy as ever, and sits by the new pond. Then, very quietly, so nobody notices, she purrs.',
  'Back inside, Mum yawns an enormous yawn and leaps for the bed. “Mum! Look before you leap!” Mum looks. Lady Huffington is curled on the pillow. Ribbit, says the garden. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s a hot, sticky summer night, and {name} is in the bath with two rubber frogs and a mountain of bubbles. “Ten more minutes,” says Mum, “then bed. And this time I really, truly mean it.”',
  '“Let’s play frogs in a marsh!” says {name}. Mum does the voices. Big Bubba Splotch, with a tummy like a bath sponge, goes, “HUP!” Little Pipette Pondle asks, “But how do we get out?” about absolutely everything.',
  'Bubba always jumps first and looks later. HUP! Straight into the soap dish. Slip, slide, SPLAT! “Told you,” squeaks Pipette. “There’s no way out of a soap dish. I checked. Twice.”',
  'Then Mum leans over to grab the shampoo, and her elbow bumps the plug. Glug, glug, glug! “Oh no,” gasps {name}, playing along. “The marsh is drying up! The frogs need a brand-new home!”',
  'And the frogs blink. All by themselves. Bubba stretches his spongy green tummy. “Our marsh is gone!” he croaks. “We need a new pond, and quick!” Mum stares for a long moment. “Well,” she says. “That’s new.”',
  'Wrapped in a towel, {name} follows the frogs down the dark hallway. Mum tiptoes right behind, still holding the bath duck, just in case. Hop, hop, hop, past the muddy shoes and the sleepy coats on their hooks.',
  'In the kitchen, Bubba spots the sink. HUP! Splosh! Right into the washing-up water, between a pan and a spoon. Pipette peers over the edge. “Bubba, it’s deep and slippery and full of forks. How do we get out?”',
  'Next, Bubba leaps into the cat’s water bowl. Splash! Lady Huffington, the grumpy old cat with a lopsided ginger moustache, gets very wet whiskers. She looks at Mum. She looks at the frog. Lady Huffington looks at {name}. “Hmph.”',
  'They try the goldfish bowl. “Full,” says the goldfish, and turns its back with a flick of its tail. “Fair enough,” says Mum. “It is a very small bowl. Right. Who’s got a better idea?”',
  'So out they go into the garden, bare toes on the cool, damp grass. The moon is big and round, the crickets are singing, the roses smell sweet, and Mum holds the torch like a famous explorer.',
  'At the very bottom of the garden is the old wishing well, deep and cool and dark, with water shining far, far down. “PERFECT!” booms Bubba. “Cool and wet and all ours!” He crouches. “HUP—”',
  '“WAIT!” cries Pipette. “What if this well dries up too, just like the marsh? How would we ever get out?” {name} shines the torch down. The walls go down and down, mossy and slimy and very, very slippery.',
  'Bubba freezes, one leg in the air. “Hmph,” he grumbles. “Look before you leap. Fine. FINE. I suppose that is sensible.” Mum smiles at Pipette. “That,” she says, “is the best question anyone has asked all night.”',
  '“But where will they live?” asks Mum. {name} looks around the moonlit garden, at the shed, the flower beds, the hose and the old tub, and has a big idea. “If there’s no good pond… let’s MAKE one!”',
  'They sink it into the flower bed and fill it up with the hose, glug, glug. {name} adds flat stones like a little staircase, in and out. Mum floats a saucer for a lily pad, and adds a pebble for a pillow.',
  'Bubba crouches. Then he stops. He looks. Water? Yes. Stairs to climb out? Yes. Somewhere to sit and sing? Yes. Pipette nods. “NOW,” says Bubba. HUP! Splash! The best, biggest, happiest splash of his whole life.',
  'The two frogs sit together on the saucer and sing a soft goodnight song. Lady Huffington stalks over, grumpy as ever, and sits by the new pond, pretending not to listen. Then, very quietly, so nobody notices, she purrs.',
  'Back inside, Mum yawns an enormous yawn and leaps for the bed. “Mum! Look before you leap!” Mum stops and looks. Lady Huffington is curled up on the pillow, smug. Ribbit, says the garden. Ribbit. Goodnight, {name}.',
];

export default {
  id: 'bubba-splotch-jumps-before-bedtime',
  title: 'Bubba Splotch Jumps Before Bedtime (HUP!)',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'big-little-moments', 'grumpy-heart'],
  source: { tale: 'The Two Frogs (the well)', origin: 'Aesop’s Fables (Townsend no. 190)' },
  blurb:
    'A bath-time game of frogs in a marsh turns real when Mum’s elbow pulls the plug. Now Bubba, who always jumps first, and Pipette, who always asks “How do we get out?”, need a new pond, and {name} and Mum are on the case in their towels.',
  lesson: 'Look before you leap: before you jump into something, check you can get back out.',
  artStyle:
    'Soft, glowing watercolour and coloured pencil with a warm lamplit house and a cool blue-green moonlit garden, steam curls in the bathroom and gentle torch beams outside. Bubba Splotch is a big, round, bright-green frog with a squashy tummy textured like a yellow bath sponge and huge springy back legs, always mid-crouch. Pipette Pondle is a small, pale-green frog with a worried brow, freckles on her nose and a tiny yellow tape measure she carries everywhere. Mum has her sleeves rolled up, a messy bun and fluffy slippers, and carries a yellow rubber bath duck through most of the adventure. Lady Huffington is a large, elderly ginger cat with a lopsided ginger moustache and a permanently unimpressed face. The garden has roses, a shed, a coiled hose, crickets and an old stone wishing well with a little roof. The child wears a big striped bath towel like a cape.',
  scenes: [
    'A steamy bathroom on a hot night: the child in a bubbly bath with two rubber frogs; Mum on a stool pointing at the clock.',
    'Mum making frog voices with a frog on each hand, the child laughing; a speech bubble “HUP!” and one “But how do we get out?”',
    'Bubba mid-leap into the soap dish, then splatted flat in it; Pipette holding up her tiny tape measure, unimpressed.',
    'Mum’s elbow knocking the plug chain; the water swirling down the drain; the child gasping dramatically.',
    'Close-up: the two frogs blinking, suddenly real and glossy; Mum frozen with the shampoo bottle, eyebrows up.',
    'The dark hallway: two frogs hopping ahead, the child in a striped towel cape, Mum tiptoeing behind clutching the bath duck.',
    'The kitchen sink full of dishes, Bubba splashing between a pan and a spoon; Pipette peering over the rim.',
    'Lady Huffington the grumpy old ginger cat with dripping whiskers beside her water bowl, Bubba sitting in it, everyone looking at her.',
    'The goldfish turning its back in its small round bowl; Mum shrugging.',
    'The moonlit garden: big round moon, roses, crickets, Mum holding a torch high like an explorer, the child and frogs on the cool grass.',
    'The old stone wishing well at the bottom of the garden, deep and dark; Bubba crouched on its rim, mid-“HUP—”.',
    'Pipette shouting WAIT with both arms up; the torch beam going down the deep, mossy, slippery well walls.',
    'Bubba frozen with one leg in the air, grumbling; Mum smiling at little Pipette.',
    'The child in the towel cape pointing at an old tub by the shed, idea-face; Mum nodding.',
    'Sinking the tub in the flower bed, the hose filling it, the child arranging flat stones as stairs; Mum floating a saucer lily pad.',
    'Bubba checking the stairs before leaping, then a joyful splash into the new pond; Pipette measuring the stairs, satisfied.',
    'The two frogs on the saucer singing under the moon; Lady Huffington sitting by the pond pretending not to listen, a tiny purr line.',
    'The bedroom: Mum about to flop onto the bed, the child pointing; Lady Huffington curled smugly on the pillow; the frogs’ pond glowing outside the window.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'How should {name} carry the frogs: in a teacup, or in a bath sponge boat?',
      options: [
        {
          icon: '☕',
          label: 'In a teacup',
          line: '{name} pops the frogs into a teacup. “Comfy,” says Bubba. They hop out anyway.',
        },
        {
          icon: '🧽',
          label: 'In a sponge boat',
          line: '{name} sits the frogs on a sponge boat. “Comfy,” says Bubba. They hop off anyway.',
        },
      ],
    },
    {
      afterPage: 14,
      ask: 'What should {name} use to make the frogs a pond: the old washing-up tub, or the old baby bath?',
      options: [
        {
          icon: '🪣',
          label: 'Old washing-up tub',
          line: '{name} drags over the old washing-up tub. “Ideal,” says Mum.',
        },
        {
          icon: '🛁',
          label: 'Old baby bath',
          line: '{name} drags over the old baby bath. “Ideal,” says Mum.',
        },
      ],
    },
  ],
} satisfies StarterStory;
