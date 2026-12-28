import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, geese! Hello, {name}!',
  'One more nibble!',
  'Cranes: nibble. Stop.',
  'Rumble? Fly up!',
  'One more bite!',
  'Pockets full!',
  'RUMBLE! Cranes fly!',
  'Flap, flap… PLOP!',
  'Drip, drop, soggy!',
  '{name}: “Empty pockets!”',
  'Plum, pie, pumpkin, out!',
  'Light! Up, up!',
  '“One bite too many.”',
  'Hungry cloud? Pie!',
  'One less nibble.',
  'Goodnight, geese. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Under the purple moon, out on the moor, {name} sees the geese, and the cranes by the shore.',
  'Auntie Plumbly’s a goose who loves eating all night. “One more nibble,” she sings, “and then one more bite!”',
  'The cranes are tall birds, and they eat only some. “That’s enough,” they all say. “We have food in our tum.”',
  '“When the cloud starts to rumble,” one crane says, “don’t stay! Fly up to the tall tree, or you’ll get wet all day!”',
  'The geese do not listen. They eat with delight. “One more nibble!” they sing. “And then one more bite!”',
  'They fill all their pockets with plums and with pies, and a pumpkin of very big size!',
  'Then RUMBLE! Here comes a grey, grumpy cloud. The cranes fly right up when they hear it so loud.',
  'The geese try to fly. They go flap, flap, flap, PLOP! Their pockets are heavy. They can’t reach the top!',
  'Drip, drop, splish, splosh! Down comes the rain. The geese are all soggy. They try it again.',
  '“Your pockets are heavy!” calls {name}. “Let’s go! Take out all the food!” “But my plums!” they cry. “No!”',
  'But out come the plums, and out come the pies, and then comes the pumpkin of very big size.',
  'And now they are light! Now they fly, one, two, three, up, up, up, up, up to the top of the tree!',
  '“One more nibble,” says Auntie, “was one bite too many. I’m glad that my pockets no longer have any!”',
  'The cloud sees the food. He stops raining. Oh my! He was grumpy because he was hungry for pie!',
  'They share all the food with delight. “One less nibble,” they sing, “and one less bite!”',
  'Goodnight to the geese. Goodnight to the cranes. Goodnight, happy cloud. Goodnight, {name}. No more rains!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Puddlemoor meadow, the lilac moon’s high. {name} sees the geese and the cranes standing by.',
  'Here’s Auntie Plumbly, with pockets galore. “One more nibble, one more bite! A goose is never full tonight!”',
  'The cranes are tall, and the cranes are grey. They nibble a little, then stop and say, “Enough!”',
  'Mr. Stiltsby peers through his spyglass of brass. “If Grumbletum rumbles, fly up! Don’t stay on the grass!”',
  'But the geese only shout as they gobble the lot: “One more nibble, one more bite! A goose is never full tonight!”',
  'They stuff every pocket with plums and with pie, and a pumpkin “for later”, stacked up to the sky.',
  'Then RUMBLE! Here comes Grumbletum, grey and cross. Up go the cranes, as light as thistle floss.',
  'The geese flap and flap with a huff and a puff, then PLOP! They’re too heavy. They’ve gobbled too much stuff.',
  'Drip-drop, splish-splosh, the big raindrops fall, and their pockets fill up, so they can’t fly at all. The geese are so soggy, the big and the small!',
  '{name} calls out, “Geese, your pockets! Let go!” “But my plums!” honks Auntie. “My pie! Oh no!”',
  'Out plop the plums and the pickles and pie. Out rolls the pumpkin. The pile is knee-high.',
  'Now the geese are as light as a crane on the breeze. Flap, flap, flap! Up to the Roost Tree with ease.',
  'Auntie Plumbly sits damp on a branch with a sigh. “One more nibble was one too many. Oh my.”',
  'Then Grumbletum spots the knee-high snack pile. He stops all his rain, and he tries a small smile. “Is that… pie?”',
  'So the geese and the cranes share it all, piece by piece: “One less nibble, one less bite! Now a goose is light tonight!”',
  'The moon tucks the moor in, all silver and deep. Goodnight, geese. Goodnight, cranes. Goodnight, {name}. Sleep.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Puddlemoor meadow, the lilac moon’s high. {name} sees the geese and the cranes standing by. Honk! Honk! Hello!',
  'Here’s Auntie Plumbly, with pockets galore. “One more nibble, one more bite! A goose is never full tonight!” Shout it, {name}!',
  'The cranes are tall, and the cranes are grey. They nibble a little, then stop and say, “Enough!” Nibble, nibble. Stop.',
  'Mr. Stiltsby peers through his spyglass of brass. “If Grumbletum rumbles, fly up! Don’t stay on the grass!” Forty-one, forty-two…',
  'But the geese only shout as they gobble the lot: “One more nibble, one more bite! A goose is never full tonight!” Gobble, gobble, gulp!',
  'They stuff every pocket with plums and with pie, and a pumpkin “for later”, stacked up to the sky. Squish, squash, squeeze!',
  'Then RUMBLE! Here comes Grumbletum, grey and cross. Up go the cranes, as light as thistle floss. Up, cranes, up!',
  'The geese flap and flap with a huff and a puff, then PLOP! They’re too heavy. They’ve gobbled too much stuff. Flap, flap… PLOP!',
  'Drip-drop, splish-splosh, the big raindrops fall, and the pockets fill up, so they can’t fly at all. Squelch! Squoosh! Brrr!',
  '{name} calls out, “Geese, your pockets! Let go!” “But my plums!” honks Auntie. “My pie! Oh no!” “Please, Auntie, please!”',
  'Out plop the plums and the pickles and pie. Out rolls the pumpkin. The pile is knee-high. Plop, plop, plonk!',
  'Now the geese are as light as a crane on the breeze. Flap, flap, flap! Up to the Roost Tree with ease. Up, geese, up!',
  'Auntie Plumbly sits damp on a branch with a sigh. “One more nibble was one too many. Oh my.” Drip. Drip. Sniff.',
  'Then Grumbletum spots the knee-high snack pile. He stops all his rain, and he tries a small smile. “Is that… pie?” Rumble, rumble, ahh.',
  'So the geese and the cranes share it all, piece by piece: “One less nibble, one less bite! Now a goose is light tonight!” Whisper it, {name}!',
  'Shhh. Shhh. The moon tucks the moor in, all silver and deep. Goodnight, geese. Goodnight, cranes. Goodnight, {name}. Sleep.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Puddlemoor meadow, the lilac moon’s high. {name} sees the geese and the cranes standing by. The geese gobble big, and the cranes nibble small, by the Roost Tree, the tallest of all.',
  'Here’s Auntie Plumbly, with pockets galore. “One more nibble, one more bite! A goose is never full tonight!” She’s round as a bun and she loves every crumb, and she pats all her pockets: pat-a-pat-tum!',
  'The cranes are tall, and the cranes are grey. They nibble a little, then stop and say, “Enough!” They stand on one leg, and they hardly weigh more than a feather that drifts to the floor.',
  'Mr. Stiltsby peers through his spyglass of brass. “If Grumbletum rumbles, fly up! Don’t stay on the grass!” He fusses, he frets, and he checks every cloud, and he counts every star, and he counts them out loud.',
  'But the geese only shout as they gobble the lot: “One more nibble, one more bite! A goose is never full tonight!” “Fly? Pish!” honks Auntie. “We’ll fly by and by. But first, one more slice of blackberry pie.”',
  'They stuff every pocket with plums and with pie, and a pumpkin “for later”, stacked up to the sky. A turnip, a pickle, a muffin, a pear, and a big wheel of cheese for a comfy chair.',
  'Then RUMBLE! Here comes Grumbletum, grey and cross. Up go the cranes, as light as thistle floss. He’s puffy and frowning and dark as a plum, and he rumbles and grumbles. RUMBLE goes his tum!',
  'The geese flap and flap with a huff and a puff, then PLOP! They’re too heavy. They’ve gobbled too much stuff. They wobble one inch, then they wobble back down, and Auntie bounces off her cheese with a frown.',
  'Drip-drop, splish-splosh, the big raindrops fall, and the pockets fill up, so they can’t fly at all. The plums turn to puddles, the pie turns to mush, and the geese turn to sponges that squelch and go squoosh.',
  '{name} calls out, “Geese, your pockets! Let go!” “But my plums!” honks Auntie. “My pie! Oh no!” “They’re heavy as stones, and they’re filling with rain. Let go of the extra, and fly again!”',
  'Out plop the plums and the pickles and pie. Out rolls the pumpkin. The pile is knee-high. Out bounces the turnip, out wobbles the pear, out trundles the cheese she was using as a chair.',
  'Now the geese are as light as a crane on the breeze. Flap, flap, flap! Up to the Roost Tree with ease. The cranes reach down long necks for a kind little tug, and the geese tumble in for a dry, cozy hug.',
  'Auntie Plumbly sits damp on a branch with a sigh. “One more nibble was one too many. Oh my.” “I packed for tomorrow, and next week, and more, and all of that extra kept me stuck on the floor.”',
  'Then Grumbletum spots the knee-high snack pile. He stops all his rain, and he tries a small smile. “Is that… pie?” And RUMBLE goes his tummy! So now they all know: he was not cross, just hungry, from top down to toe.',
  'So the geese and the cranes share it all, piece by piece: “One less nibble, one less bite! Now a goose is light tonight!” A pie for the cloud and a pear for the snail, and a plum for a mouse with a curly pink tail.',
  'The pockets are empty, the tummies just right, and the cloud is a pillow, all fluffy and white. The moon tucks the moor in, all silver and deep. Goodnight, geese. Goodnight, cranes. Goodnight, {name}. Sleep.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Puddlemoor meadow, the lilac moon’s high. {name} sees the geese and the cranes standing by. The geese gobble big, and the cranes nibble small, by the Roost Tree, the tallest of all. Honk! Honk! Hello!',
  'Here’s Auntie Plumbly, with pockets galore. “One more nibble, one more bite! A goose is never full tonight!” She’s round as a bun and she loves every crumb, and she pats all her pockets: pat-a-pat-tum! Shout it, {name}!',
  'The cranes are tall, and the cranes are grey. They nibble a little, then stop and say, “Enough!” They stand on one leg, and they hardly weigh more than a feather that drifts to the floor. Nibble, nibble. Stop.',
  'Mr. Stiltsby peers through his spyglass of brass. “If Grumbletum rumbles, fly up! Don’t stay on the grass!” He fusses, he frets, and he checks every cloud, and he counts every star, and he counts them out loud. Forty-one, forty-two…',
  'But the geese only shout as they gobble the lot: “One more nibble, one more bite! A goose is never full tonight!” “Fly? Pish!” honks Auntie. “We’ll fly by and by. But first, one more slice of blackberry pie.” Gobble, gobble, gulp!',
  'They stuff every pocket with plums and with pie, and a pumpkin “for later”, stacked up to the sky. A turnip, a pickle, a muffin, a pear, and a big wheel of cheese for a comfy chair. Squish, squash, squeeze!',
  'Then RUMBLE! Here comes Grumbletum, grey and cross. Up go the cranes, as light as thistle floss. He’s puffy and frowning and dark as a plum, and he rumbles and grumbles. RUMBLE goes his tum! Up, cranes, up!',
  'The geese flap and flap with a huff and a puff, then PLOP! They’re too heavy. They’ve gobbled too much stuff. They wobble one inch, then they wobble back down, and Auntie bounces off her cheese with a frown. Flap, flap… PLOP!',
  'Drip-drop, splish-splosh, the big raindrops fall, and the pockets fill up, so they can’t fly at all. The plums turn to puddles, the pie turns to mush, and the geese turn to sponges that squelch and go squoosh. Up in the Roost Tree, the cranes all cry, “Oh!” And Mr. Stiltsby does NOT say, “I told you so.”',
  '{name} calls out, “Geese, your pockets! Let go!” “But my plums!” honks Auntie. “My pie! Oh no!” “They’re heavy as stones, and they’re filling with rain. Let go of the extra, and fly again!” “Please, Auntie, please!”',
  'Out plop the plums and the pickles and pie. Out rolls the pumpkin. The pile is knee-high. Out bounces the turnip, out wobbles the pear, out trundles the cheese she was using as a chair. Plop, plop, plonk!',
  'Now the geese are as light as a crane on the breeze. Flap, flap, flap! Up to the Roost Tree with ease. The cranes reach down long necks for a kind little tug, and the geese tumble in for a dry, cozy hug. Up, geese, up!',
  'Auntie Plumbly sits damp on a branch with a sigh. “One more nibble was one too many. Oh my.” “I packed for tomorrow, and next week, and more, and all of that extra kept me stuck on the floor.” Drip. Drip. Sniff.',
  'Then Grumbletum spots the knee-high snack pile. He stops all his rain, and he tries a small smile. “Is that… pie?” And RUMBLE goes his tummy! So now they all know: he was not cross, just hungry, from top down to toe. He floats down low for a plum and a pear, and he sighs a soft sigh, as light as the air.',
  'So the geese and the cranes share it all, piece by piece: “One less nibble, one less bite! Now a goose is light tonight!” A pie for the cloud and a pear for the snail, and a plum for a mouse with a curly pink tail. And Grumbletum, full, turns as white as a sheep, and stretches out soft as a pillow for sleep.',
  'Shhh. Shhh. The pockets are empty, the tummies just right, and the cloud is a pillow, all fluffy and white. The moon tucks the moor in, all silver and deep. Goodnight, geese. Goodnight, cranes. Goodnight, {name}. Sleep.',
];

export default {
  id: 'auntie-plumbly-packs-one-more-bite',
  title: 'Auntie Plumbly Packs One More Bite',
  mood: 'bedtime',
  genre: 'fablesEnough',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'silly-food', 'oops-to-wow'],
  source: { tale: 'The Geese and the Cranes', origin: "Aesop's Fables (Townsend no. 217)" },
  blurb:
    'One more nibble, one more bite! Auntie Plumbly the goose has an apron with twelve pockets and a pumpkin “for later”. So when grumpy Grumbletum the cloud rumbles in at bedtime, the cranes float up to the Roost Tree, and the geese go… PLOP. {name} knows what has to go, and nobody guesses why the cloud was rumbling.',
  lesson:
    'Take what you need, not everything you can carry. Too much extra can keep you from flying when it matters.',
  artStyle:
    'Soft watercolor with wax-crayon resist and dreamy wet-in-wet skies, in lilac, dusky plum, moss green, pumpkin orange and cream, getting deeper blue and quieter toward the end. Puddlemoor is a gentle moor meadow with clover, reeds, a small pond, a wooden stile with a glowing lantern, and the Roost Tree, a very tall twisty tree with wide dry branches, under a big lilac moon. Auntie Plumbly Gobbleby is a very round white goose with an orange beak and a stripy yellow apron with twelve pockets that bulge more and more (a plum, a pie, a pickle, a muffin, a pear peeking out), and later sits on a big wheel of cheese; her four goslings wear napkins tucked under their beaks. The cranes are tall, thin and pale grey with red caps, always standing on one leg. Mr. Stiltsby is the oldest crane, with a small brass spyglass on a ribbon, forever checking the sky. Grumbletum is a big, puffy, plum-dark storm cloud with a frowny face and a round tummy that has rumble lines; after he eats, he turns white, smiling and fluffy as a pillow. A snail and a little mouse with a curly pink tail watch from the grass.',
  scenes: [
    'Puddlemoor under a lilac moon: the child on the stile with a glowing lantern; round white geese gobbling, tall grey cranes nibbling, the Roost Tree behind.',
    'Auntie Plumbly in her stripy twelve-pocket apron, beak open in song; her goslings in napkins copying her, pecking.',
    'The cranes standing on one leg, nibbling one seed each; a snail being left a neat little pile.',
    'Mr. Stiltsby peering through his brass spyglass at the sky, counting stars on his wingtips; pointing to the Roost Tree.',
    'The geese gobbling clover, seeds and pondweed, Auntie mid-slice of blackberry pie, singing.',
    'Apron pockets bulging with plums, pie, a pickle, a muffin, a pear; a pumpkin balanced on top; Auntie sitting on a wheel of cheese; cranes frowning kindly.',
    'Grumbletum the plum-dark cloud rolling in with a frown and rumbling tummy lines; the cranes lifting off like beads on a string.',
    'The geese flapping hard, rising one inch and dropping PLOP; Auntie bouncing off her cheese.',
    'Rain pouring; soggy geese like sponges, plums turning to puddles; cranes peeking down from the dry Roost Tree, Mr. Stiltsby with his beak firmly shut.',
    'The child calling out with the lantern; Auntie hugging her pockets, looking at the sky and her pumpkin.',
    'A knee-high pile of plums, pickles, pie, pumpkin, turnip, pear and cheese on the grass; goslings dropping their muffins.',
    'The light geese flapping up; cranes reaching down long necks to help tug them onto the dry branches.',
    'Auntie, damp and flat-pocketed, sitting on a branch with a sigh; Mr. Stiltsby beside her, kindly.',
    'Grumbletum spotting the snack pile, his frown turning to a hopeful smile, tummy rumbling; drifting down low.',
    'Everyone sharing: a pie for the cloud, a pear for the snail, a plum for a mouse with a curly pink tail; Grumbletum turning white and fluffy.',
    'Geese and cranes asleep side by side in the Roost Tree, Grumbletum a pillow cloud beneath the moon, the lantern glowing low on the stile.',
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
      ask: 'What should {name} offer Auntie Plumbly: one plum, or one slice of pie?',
      options: [
        {
          icon: '🟣',
          label: 'One plum',
          line: '{name} offers one plum. Auntie takes it, and twenty more.',
        },
        {
          icon: '🥧',
          label: 'One slice of pie',
          line: '{name} offers one slice of pie. Auntie takes it, and the whole pie.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'How should {name} help the geese take off: count down from three, or flap along?',
      options: [
        { icon: '3️⃣', label: 'Count down', line: '{name} counts, “Three, two, one… FLAP!”' },
        {
          icon: '🐦',
          label: 'Flap along',
          line: '{name} flaps both arms like wings. “Ready, geese? FLAP!”',
        },
      ],
    },
  ],
} satisfies StarterStory;
