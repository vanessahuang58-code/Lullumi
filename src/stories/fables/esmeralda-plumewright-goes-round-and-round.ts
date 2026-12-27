import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shh, {name}. The mill.',
  'Round and round.',
  '“Once, a parade.”',
  'Goodnight, Nora sack.',
  'PUFF! Achoo!',
  '“That was then.”',
  '“Now is dusty.”',
  'Goodnight, warm loaves.',
  'Goodnight, three moons.',
  'Toot-toot! Far away.',
  '“That should be me.”',
  '{name} sees buns!',
  '“Thank you, Esmeralda!”',
  '“This is now.”',
  'Goodnight, lanterns.',
  'Goodnight, Trumpet sack.',
  'Goodnight, {name}. Shh.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s nighttime. {name} is staying at an old mill. That’s a place where they make flour for bread. Shh.',
  'Here’s Esmeralda. She’s an old horse. She walks round and round to turn a big stone. The stone makes the flour.',
  '“I used to walk in the Star Parade,” she says. “Everybody clapped for me! Now I just go round and round.”',
  'Ollery the mole works here too. He says goodnight to all the bags of flour. “Goodnight, Nora. Goodnight, Big Bernard.”',
  'Esmeralda does a fancy step, like in the parade. The stone bumps. PUFF! Flour goes all over! It lands on the warm bread and a mouse asleep in a sock. Achoo!',
  '“When I was in the parade, I didn’t get flour in my hair,” says Esmeralda. “That was then,” says Ollery. “This is now.”',
  '“I don’t like now,” says Esmeralda. “It’s just dusty. Can you tell me one good thing about now?”',
  '{name} looks around. There’s warm bread by the window. There’s a little mouse asleep in a sock. Goodnight, bread. Goodnight, mouse.',
  'There’s the wheel, going slowly. There are three little moons. “Hmph,” says Esmeralda. “Okay. Those are nice.”',
  'Toot, toot! What’s that? Lights are coming up the hill. It’s the Star Parade!',
  'Esmeralda looks out the window. A young pony is walking in front. “I used to do that,” she says. She’s sad.',
  'Then {name} sees a cart full of buns. “Esmeralda! Look at the sign! They made the buns with YOUR flour!”',
  'The parade stops. “Thank you, Esmeralda!” says the pony. “We can’t have buns without you!” Everybody waves a bun at her.',
  'Esmeralda does one slow, proud step. “I liked then,” she says. “But I like now too.”',
  'The parade goes away down the hill. Goodnight, lights. Goodnight, music. It’s very quiet now.',
  'Ollery says goodnight to the bags. Esmeralda does too! She gives a little one a name. “Goodnight, Trumpet.”',
  'Esmeralda lies down in the soft straw. Goodnight, mill. Goodnight, {name}. Shh.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is Crumbhollow Mill on its hill, round and white under the stars. Here is {name}, staying the night. Shh.',
  'Here is Esmeralda Plumewright, an old grey horse with a faded gold plume, turning the millstone. Round and round. High step, high step.',
  '“Once I led the Great Star Parade,” she sighs. “Trumpets. Ribbons. Cheering. Now? Round and round and round.”',
  'Here is Ollery Floursack, the little mole miller. He says goodnight to every sack by name. “Goodnight, Nora. Goodnight, Big Bernard.”',
  'Esmeralda does a grand parade step. The millstone jolts. PUFF! Flour everywhere. Ollery sneezes. “Goodnight, flour cloud.”',
  '“In my day, I never had flour in my mane,” says Esmeralda. Ollery smiles. “That was then. This is now.”',
  '“Now is just dusty,” Esmeralda grumbles. “Go on. Name one nice thing about now.” Ollery looks at {name}.',
  '{name} looks around. Goodnight, warm loaves cooling on the sill. Goodnight, little mouse asleep in a sock.',
  'Goodnight, creaky wheel, turning slow. Goodnight, three small moons. Esmeralda sniffs. “Hmph. Fine. That’s more than one.”',
  'Then, far away: toot-toot! Lanterns bob up the hill road. The Star Parade is coming. Esmeralda’s ears prick up.',
  'She looks out of the window. A young pony in a shiny plume leads the parade, a little wobbly. “That should be me.”',
  'Behind the pony rolls a big cart. {name} reads the sign: STAR BUNS, MADE WITH CRUMBHOLLOW FLOUR. “Esmeralda! That’s YOUR flour!”',
  'The parade stops below the mill. The young pony bows. “Thank you, Esmeralda! No Star Buns without you!” Everyone waves a bun.',
  'Esmeralda stands very still. Then she does one slow, proud parade step. “That was then,” she whispers. “This is now. Now is nice.”',
  'The parade goes on. Goodnight, lanterns, bobbing away. Goodnight, trumpets, softer and softer. Goodnight, star buns.',
  'Ollery tucks in the sacks. Goodnight, Nora. Goodnight, Big Bernard. Esmeralda pats a little one. “Goodnight… Trumpet.”',
  'For the first time, Esmeralda lies down in the soft straw. Goodnight, Esmeralda. Goodnight, mill. Goodnight, {name}. Shh.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is Crumbhollow Mill on its hill, round and white under the stars. Here is the big millstone, and the warm straw, and {name}, staying the night. Shh.',
  'Here is Esmeralda Plumewright, an old grey horse with a faded gold plume, turning the millstone. Round and round she goes, lifting her hooves high, like she’s still in a parade.',
  '“Once I led the Great Star Parade,” she sighs. “Trumpets. Ribbons. Everyone cheering my name. And now? Round and round and round and round.”',
  'Here is Ollery Floursack, the little mole miller, with flour on his nose. He says goodnight to every sack by name. “Goodnight, Nora. Goodnight, Big Bernard.”',
  'Esmeralda does a grand parade step, just to remember. The millstone jolts. PUFF! A cloud of flour fills the mill. Ollery sneezes. “Goodnight, flour cloud.”',
  '“In my day, I never had flour in my mane,” says Esmeralda, shaking it out. Ollery smiles a small mole smile. “That was then. This is now.”',
  '“Now is just dusty,” Esmeralda grumbles. “Go on, then. Name one nice thing about now. Just one.” Ollery doesn’t answer. Ollery looks at {name}, and waits.',
  '{name} looks all around the quiet mill. Goodnight, warm loaves cooling on the windowsill. Goodnight, little mouse asleep in an old woolly sock.',
  'Goodnight, creaky wheel, turning slow. Goodnight, three small moons in the round window. Esmeralda sniffs. “Hmph. Fine. That’s more than one, I suppose.”',
  'Then, far away, a sound: toot-toot! Little lanterns bob up the hill road. The Great Star Parade is coming. Esmeralda’s ears prick straight up.',
  'She looks out of the window. A young pony in a shiny new plume is leading the parade, a little wobbly, very proud. “That should be me,” Esmeralda whispers.',
  'Behind the pony rolls a big cart piled with buns. {name} reads the sign: STAR BUNS, MADE WITH CRUMBHOLLOW FLOUR. “Esmeralda! That’s YOUR flour!”',
  'The whole parade stops below the mill. The young pony bows low. “Thank you, Esmeralda! No Star Buns without you!” And everyone waves a bun up at the window.',
  'Esmeralda stands very still. Then she does one slow, proud parade step. A tiny puff of flour floats up like confetti. “That was then,” she whispers. “This is now. Now is nice.”',
  'The parade goes on down the hill. Goodnight, lanterns, bobbing away. Goodnight, trumpets, softer and softer. Goodnight, Star Buns, every last one. Goodnight, road.',
  'Ollery tucks a blanket over the sacks in a row. Goodnight, Nora. Goodnight, Big Bernard. Esmeralda pats the smallest sack with her nose. “Goodnight… Trumpet.”',
  'And for the first time in a long while, Esmeralda lies down in the soft straw. Goodnight, Esmeralda. Goodnight, Ollery. Goodnight, mill. Goodnight, {name}. Shh.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is Crumbhollow Mill on its hill, round and white under the stars. Here is the big stone that grinds the wheat, and the warm straw, and {name}, staying the night. Shh.',
  'Here is Esmeralda Plumewright, an old grey horse with a faded gold plume, turning the millstone. Round and round she goes, lifting each hoof very high, as if she is still in a parade.',
  '“Once I led the Great Star Parade,” she sighs. “Trumpets. Ribbons. Everyone cheering my name. And now? Round and round and round and round. Nobody cheers for a millstone.”',
  'Here is Ollery Floursack, the little mole miller, with flour on his nose and his whiskers. He says goodnight to every sack by name. “Goodnight, Nora. Goodnight, Big Bernard.”',
  'Esmeralda does a grand parade step, just to remember how it felt. The millstone jolts. PUFF! A cloud of flour fills the whole mill. Ollery sneezes. “Goodnight, flour cloud.”',
  '“In my day, I never had flour in my mane,” says Esmeralda, shaking it crossly. Ollery smiles a small, patient mole smile. “That was then, Esmeralda. This is now.”',
  '“Now is just dusty,” Esmeralda grumbles. “Go on, then. Name one nice thing about now. Just one.” Ollery doesn’t answer. Ollery looks at {name}, and waits, and waits.',
  '{name} looks slowly all around the quiet mill. Goodnight, warm loaves cooling on the windowsill. Goodnight, little mouse asleep in an old woolly sock, snoring tiny snores.',
  'Goodnight, creaky wheel, turning slow and steady. Goodnight, three small moons in the round window, all in a row. Esmeralda sniffs. “Hmph. Fine. That’s more than one, I suppose.”',
  'Then, far away, a sound drifts up: toot-toot! Little lanterns bob up the hill road, one by one. The Great Star Parade is coming. Esmeralda’s ears prick straight up.',
  'She looks out of the window. A young pony in a shiny new plume is leading the parade, a little wobbly and very proud. “That should be me,” Esmeralda whispers, very quietly.',
  'Behind the pony rolls a big cart piled high with golden buns. {name} reads the sign out loud: STAR BUNS, MADE WITH CRUMBHOLLOW FLOUR. “Esmeralda! That’s YOUR flour!”',
  'The whole parade stops right below the mill. The young pony bows low. “Thank you, Esmeralda! There are no Star Buns without you!” And everyone waves a bun up at the window.',
  'Esmeralda stands very still. Then she does one slow, proud parade step. A tiny puff of flour floats up like confetti. “That was then,” she whispers. “And this is now. Now is nice.”',
  'The parade goes on down the hill. Goodnight, lanterns, bobbing away into the dark. Goodnight, trumpets, softer and softer. Goodnight, Star Buns, every last crumb. Goodnight, sleepy little road.',
  'Ollery tucks a soft blanket over the sacks. Goodnight, Nora. Goodnight, Big Bernard. Esmeralda leans down and nudges the smallest sack, the one with no name, with her nose. “Goodnight… Trumpet.”',
  'And for the first time in a very long while, Esmeralda lies down in the soft straw. Goodnight, Esmeralda. Goodnight, Ollery. Goodnight, quiet mill. Goodnight, {name}. Shh.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is Crumbhollow Mill on its hill, round and white under the stars. Here is the big stone that grinds the wheat into flour, and the heap of warm straw, and {name}, staying the night. Shh.',
  'Here is Esmeralda Plumewright, an old grey horse with a faded gold plume, turning the millstone. Round and round she goes, lifting each hoof very high and tucking in her chin, as if she is still in a parade.',
  '“Once I led the Great Star Parade,” she sighs. “Trumpets. Ribbons. Everyone cheering my name all the way down the hill. And now? Round and round and round and round. Nobody cheers for a millstone.”',
  'Here is Ollery Floursack, the little mole miller, with flour on his nose and flour in his whiskers. Every night, he says goodnight to every sack by name, very kindly, one by one. “Goodnight, Nora. Goodnight, Big Bernard.”',
  'Esmeralda does a grand parade step, just to remember how it felt. The millstone jolts. PUFF! A great cloud of flour fills the whole mill, and everything turns white. Ollery sneezes. “Goodnight, flour cloud.”',
  '“In my day, I never had flour in my mane,” says Esmeralda, shaking it crossly. Ollery smiles a small, patient mole smile. “That was then, Esmeralda. This is now. Things go up, and things go round.”',
  '“Now is just dusty,” Esmeralda grumbles. “Go on, then. Name one nice thing about now. Just one.” Ollery doesn’t answer. Ollery just looks over at {name}, and waits, as quiet as flour settling on a windowsill.',
  '{name} looks slowly all around the quiet mill. Goodnight, warm loaves cooling on the windowsill, smelling of honey. Goodnight, little mouse asleep in an old striped woolly sock, snoring the tiniest snores you ever heard.',
  'Goodnight, creaky wheel, turning slow and steady. Goodnight, three small moons in the round window, like buttons on the sky. Esmeralda sniffs. “Hmph. Fine. That is more than one, I suppose. Two. Possibly three.”',
  'Then, far away, a sound drifts up the hill: toot-toot! Little lanterns bob along the road, one by one. The Great Star Parade is coming this way. Esmeralda’s ears prick straight up.',
  'She looks out of the window. A young pony in a shiny new plume is leading the parade, a little wobbly and very proud of it. “That should be me,” Esmeralda whispers, so quietly that only the mouse hears.',
  'Behind the pony rolls a big cart piled high with golden buns. {name} squints and reads the sign out loud: STAR BUNS, MADE WITH CRUMBHOLLOW FLOUR. “Esmeralda! That’s YOUR flour! From your round and round!”',
  'The whole parade stops right below the mill. The young pony bows low, plume and all. “Thank you, Esmeralda! There are no Star Buns without you!” And everyone in the parade waves a bun up at the window.',
  'Esmeralda stands very still. Then she does one slow, proud parade step. A tiny puff of flour floats up around her like confetti. “That was then,” she whispers. “And this is now. Now is… rather nice.”',
  'The parade goes on down the far side of the hill. Goodnight, lanterns, bobbing away into the dark. Goodnight, trumpets, softer and softer and softer. Goodnight, Star Buns, every last crumb. Goodnight, sleepy little road, winding home.',
  'Ollery tucks a soft blanket over the sacks in a row. Goodnight, Nora. Goodnight, Big Bernard. Esmeralda leans down and nudges the smallest sack, the one that never had a name, with her soft grey nose. “And goodnight… Trumpet.”',
  'And for the first time in a very long while, Esmeralda lies down in the soft straw instead of standing up straight. Goodnight, Esmeralda. Goodnight, Ollery. Goodnight, little mouse. Goodnight, quiet mill. Goodnight, {name}. Shh.',
];

export default {
  id: 'esmeralda-plumewright-goes-round-and-round',
  title: 'Esmeralda Plumewright Goes Round and Round',
  mood: 'bedtime',
  genre: 'fablesEnough',
  voice: 'hushed-list',
  touches: ['grumpy-heart', 'slow-down'],
  source: { tale: 'The Charger and the Miller', origin: 'Aesop’s Fables (Townsend no. 73)' },
  blurb:
    'Esmeralda once led the Great Star Parade. Now she turns a millstone, round and round, and sneezes flour. A soft goodnight book about the old days, the new days, and the bun cart {name} spots coming up the hill.',
  lesson: 'The old days were good, and today can be good too, if you look for it.',
  artStyle:
    'Hushed soft-pastel and charcoal on warm grey paper, with flour drawn as chalky white dust that drifts across every page. Palette: deep night indigo, lantern amber, flour white, faded parade gold. The mill is a round stone building on a hill with a small round window showing three tiny moons in a row. Esmeralda Plumewright is a tall, elderly dapple-grey mare with a long white mane (dusted with flour after page 5), kind tired eyes, and a faded gold feather plume on a slightly tatty red headband; she always walks with her hooves lifted high and her chin tucked, until she lies down on the last page. Ollery Floursack is a small, round, velvety black mole with a pink nose always tipped with flour, wearing a too-long white apron that drags on the floor. The flour sacks have stitched names: NORA, BIG BERNARD, and a tiny one that is blank until Esmeralda names it TRUMPET. A mouse sleeps in a striped woolly sock on the windowsill. The young parade pony is a chestnut pony with a bright new red plume; the parade is a ribbon of paper lanterns and little trumpets.',
  scenes: [
    'Crumbhollow Mill on its hill at night under the stars; a warm light inside; the child arriving with a small pillow.',
    'Inside: Esmeralda walking round the millstone with high parade steps, her faded gold plume nodding.',
    'Esmeralda gazing wistfully at an old parade ribbon pinned to the wall, mid-sigh.',
    'Ollery the mole in his long apron patting sacks named NORA and BIG BERNARD goodnight.',
    'A huge puff of flour from Esmeralda’s fancy step; everything white; Ollery mid-sneeze; the child giggling with a white nose.',
    'Esmeralda shaking flour from her mane crossly; Ollery smiling up at her.',
    'Esmeralda with her chin up, challenging; Ollery turning to look at the child.',
    'The child pointing to warm loaves on the windowsill and a mouse asleep in a striped sock.',
    'The creaky wheel and the round window with three small moons; Esmeralda sniffing, half-softened.',
    'Far down the hill, a line of bobbing lanterns and tiny trumpets; Esmeralda’s ears pricked straight up.',
    'Esmeralda looking out of the round window at a young chestnut pony leading the parade, a little wobbly.',
    'The bun cart with the sign STAR BUNS, MADE WITH CRUMBHOLLOW FLOUR; the child pointing excitedly.',
    'The parade stopped below the mill; the young pony bowing; everyone waving buns up at the window.',
    'Esmeralda doing one slow proud parade step, a tiny puff of flour around her like confetti.',
    'The lanterns bobbing away down the far side of the hill, smaller and softer.',
    'Ollery tucking a blanket over the row of sacks; Esmeralda nudging the smallest sack, newly stitched TRUMPET.',
    'Esmeralda lying down in the straw for the first time, eyes closed; Ollery and the child curled nearby; the three moons in the window.',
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
      ask: 'What nice thing should {name} point to first: the warm loaves, or the mouse in the sock?',
      options: [
        {
          icon: '🍞',
          label: 'The warm loaves',
          line: 'A finger points to the windowsill. Mmm, warm bread.',
        },
        {
          icon: '🐭',
          label: 'The mouse in the sock',
          line: 'A finger points to the sock. Shh, a sleeping mouse.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'How should {name} say hello to the parade: wave quietly, or blow a soft kiss?',
      options: [
        {
          icon: '👋',
          label: 'Wave quietly',
          line: 'A quiet wave goes down to the parade.',
        },
        {
          icon: '😘',
          label: 'Blow a soft kiss',
          line: 'A soft kiss floats down to the parade.',
        },
      ],
    },
  ],
} satisfies StarterStory;
