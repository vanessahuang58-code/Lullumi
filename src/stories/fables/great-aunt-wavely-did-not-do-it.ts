import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Wiggle, wiggle! Splash!',
  'Clap! Stomp! Wave!',
  'Down, down, {name}!',
  'Bleh! Salty!',
  '“Then don’t come!”',
  'Stomp, stomp! Huff!',
  'FREEZE!',
  'Wobble… wobble…',
  '{name}’s bucket.',
  'White salt!',
  '“Who? …US?”',
  '“Oops! Sorry!”',
  'Let go! SPLASH!',
  'Round and round!',
  'Wiggle, wiggle! Splash!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is on a mountain. Three rivers start up here. They run down, down, down. “Wiggle, wiggle, down we go!” they say.',
  'Clap for Trixie! She’s a tiny river. Stomp for Bonnie! She has lots of bubbles. Wave for Big Rumbler! He’s the biggest.',
  'The rivers pick things up as they go. They pick up sand. They pick up bits of rock. They pick up a boot!',
  'At the bottom is the sea. They call her Great-Aunt Wavely. They take a taste. “Bleh! It’s so salty!”',
  '“We weren’t salty before!” they shout. “You made us salty!” “If you don’t like it, don’t come,” says the sea.',
  '“Fine!” say the rivers. Stomp, stomp, huff! They try to go back up. But water can’t go up a hill!',
  'So they try to stand still. Everybody FREEZE! Don’t move at all!',
  'But rivers can’t stand still! More and more water comes down. They get so full! Uh-oh!',
  '{name} wants to know where the salt comes from. So {name} gets some river water and pours it on a hot rock. Now we wait.',
  'The sun dries up the water. Look! There’s a little bit of white stuff on the rock. {name} touches it. It’s salt!',
  'So there was salt in the river water all along! It’s from the bits of rock. Who made the sea salty? The rivers did!',
  '“Oops!” say the rivers. “It was us! We’re sorry, Great-Aunt Wavely.”',
  '“That’s okay,” says the sea. “Come on in!” The rivers all let go. SPLASH! Everybody dance!',
  'The sun lifts water up from the sea and makes clouds. The clouds rain on the mountain. Then the rivers start again!',
  'Round and round it goes! Wiggle, wiggle, down we go! Splash, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On snowy Mount Frostytop, three river cousins bubble out of the ground. “Wiggle, wiggle, down we go! Say it, {name}!”',
  'Clap for Trixie Trickle, who says things twice! Stomp for Bonnie Bubblewell! Wave for Big Rumbler, who collects everything!',
  'Down they go, wiggle, wiggle. Big Rumbler picks up pebbles, sand, rock crumbs, one boot and a duck on holiday.',
  'At the bottom is the sea, Great-Aunt Wavely Brinebottom. The rivers taste her. “BLEH! Salty salty!” Who made us salty? “THE SEA!”',
  '“We were sweet, and you made us salty!” cry the rivers. The sea harrumphs a big foamy wave. “Then don’t come.”',
  '“FINE!” say the rivers. Stomp, stomp, huff! They try to march back uphill. But rivers can’t go uphill. Slosh.',
  'So they try to stand perfectly still. Ready? Everybody, FREEZE! Don’t move a toe! The duck freezes too.',
  'The rivers wobble. They bulge. A frog grumbles. A beaver says, “Lovely new pond!” “I can’t hold it, hold it!” squeaks Trixie.',
  '{name} has a bucket of river water. Splosh! {name} pours it onto a hot, flat rock in the sunshine. Now, wait.',
  'The sun dries the water up into the sky. Left on the rock is a thin white crust. {name} touches it. Salt!',
  'REAL FACT: rivers carry tiny bits of salt from rocks into the sea. Who made the sea salty? “…US?” say the rivers.',
  '“Oops oops!” says Trixie. Bonnie hiccups bubbles. Big Rumbler looks at his rock crumbs. “Sorry, Great-Aunt Wavely.”',
  '“Hmph,” says the sea. “Took you long enough. Come on in.” The rivers let go. SPLASH! Everybody wiggle!',
  'Then the sun lifts fresh water from the sea into clouds. The clouds float to the mountain and rain. Round and round!',
  'So the rivers start sweet again every day. Before you blame someone, check your own boots! Wiggle, wiggle, splash, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On snowy Mount Frostytop, under a pale ringed planet, three river cousins bubble out of the ground. Shout along, {name}! “Wiggle, wiggle, down we go! Splish, splash, to the sea-o!”',
  'Clap for Trixie Trickle, small and fast, who says everything twice! Stomp for Bonnie Bubblewell, who hiccups bubbles! Wave for Big Rumbler, slow and wide, who collects everything!',
  'Down they go, wiggle, wiggle, past the pine trees. Big Rumbler picks up pebbles, sand, rock crumbs, one boot and a duck on holiday. “Mine,” he rumbles happily.',
  'At the bottom is the sea, Great-Aunt Wavely Brinebottom, in a seaweed shawl. The rivers taste her. “BLEH! Salty salty!” Call it out: Who made us salty? “THE SEA!”',
  '“We were sweet, and you made us salty!” cry the rivers. Great-Aunt Wavely harrumphs a big foamy wave. “I do NOT want visitors anyway,” she says. “Then don’t come.”',
  '“FINE!” say the rivers. Stomp, stomp, huff! They try to march back up the mountain. But rivers can’t flow uphill. Slosh, slosh, back down they slide.',
  'So they try to stand perfectly still instead. Ready? Everybody, FREEZE! Don’t wiggle a toe! Don’t blink! The duck on holiday freezes too, with one wing up.',
  'The rivers wobble. They bulge. A frog grumbles about his wet sofa. A beaver moves in. “Lovely new pond!” “I can’t hold it, hold it!” squeaks Trixie.',
  'Meanwhile {name} has filled a bucket with river water. Splosh! {name} pours it onto a hot, flat rock in the sunshine. Now we wait. Tap your knees while we wait!',
  'The sun dries the water up into the sky. Left on the rock is a thin white crust, crinkly like frost. {name} touches it and sniffs it. It’s salt, from the RIVER!',
  'REAL FACT: rain washes tiny bits of salt out of rocks, and rivers carry them down to the sea. Big Rumbler’s rock crumbs! Call it out: Who made the sea salty? “…US?”',
  '“Oops oops!” says Trixie. Bonnie hiccups a hundred bubbles. Big Rumbler looks down at his rock crumbs. “We blamed you, Great-Aunt Wavely,” he rumbles, “but it was us. Sorry.”',
  '“Hmph,” says the sea, straightening her shawl. “Took you a few million years. Now come in, before that beaver builds a house.” The rivers let go. SPLASH! Everybody wiggle!',
  'Then the sun lifts fresh water off the sea and makes fluffy clouds, leaving the salt behind. The clouds float to the mountain and rain. Stand up and spin round and round!',
  'So the rivers start sweet again, every single day. Before you blame somebody, check your own boots! The duck keeps the boot. Wiggle, wiggle, down we go! Splash, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On snowy Mount Frostytop, under a pale ringed planet, three river cousins bubble out of the ground and start to shout. Shout along, {name}! “Wiggle, wiggle, down we go! Splish, splash, to the sea-o!”',
  'Clap for Trixie Trickle, small and fast, who says everything twice! Stomp for Bonnie Bubblewell, who tumbles over waterfalls and hiccups bubbles! Wave for Big Rumbler, slow and wide, who collects absolutely everything!',
  'Down they go, wiggle, wiggle, past the pine trees and the sheep. Big Rumbler picks up pebbles, sand, rock crumbs, one boot and a duck on holiday. “Mine,” he rumbles happily. “All mine.”',
  'At the bottom is the sea, Great-Aunt Wavely Brinebottom, in a seaweed shawl with a starfish brooch. The rivers taste her. “BLEH! Salty salty!” Call it out loud: Who made us salty? “THE SEA!”',
  '“We were sweet as rain, and you made us salty!” cry the rivers. Great-Aunt Wavely harrumphs a big foamy wave. “I do NOT want visitors anyway,” she says, beside her welcome mat of shells. “Then don’t come.”',
  '“FINE!” say the rivers. Stomp, stomp, huff! They turn round and try to march back up the mountain. But rivers can’t flow uphill, not even crossly. Slosh, slosh, back down they slide.',
  'So they try to stand perfectly still instead. Ready? Everybody, FREEZE! Don’t wiggle a single toe! Don’t blink! Don’t even giggle! The duck on holiday freezes too, with one wing up.',
  'The rivers wobble. They bulge. They puff out their cheeks. A frog grumbles about his wet sofa. A beaver moves in. “Lovely new pond!” “I can’t hold it, hold it!” squeaks Trixie.',
  'Meanwhile {name} has filled a little bucket with river water, fresh from Big Rumbler. Splosh! {name} pours it onto a hot, flat rock in the sunshine. Now we wait. Tap your knees while we wait!',
  'Slowly, the sun dries the water up into the sky. Left on the rock is a thin white crust, crinkly like frost. {name} touches it and sniffs it. It’s salt, and it came from the RIVER!',
  'REAL FACT: rain washes tiny, tiny bits of salt out of rocks, and rivers carry them down to the sea. Big Rumbler’s rock crumbs! So call it out: Who made the sea salty? “…Um. US?”',
  '“Oops oops!” says Trixie. Bonnie hiccups a hundred bubbles. Big Rumbler looks down at his pile of rock crumbs. “We blamed you, Great-Aunt Wavely,” he rumbles, “but it was us all along. Sorry.”',
  '“Hmph,” says the sea, straightening her shawl. “Took you a few million years. Now come in, before that beaver builds a house.” The rivers let go. SPLASH! Everybody wiggle and splash your hands!',
  'Then the sun lifts fresh water off the sea and makes fluffy clouds, leaving all the salt behind. The clouds float to the mountain and rain, pitter-patter. Stand up and spin round and round!',
  'So the rivers start sweet again, every single day. Before you blame somebody else, check your own boots! The duck keeps the boot as a boat. Wiggle, wiggle, down we go! Splish, splash, {name}!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On snowy Mount Frostytop, under a pale ringed planet, three river cousins bubble out of the ground and start to shout at the very tops of their voices. Join in, {name}! “Wiggle, wiggle, down we go! Splish, splash, to the sea-o!”',
  'Clap for Trixie Trickle, small and speedy, who says everything twice! Stomp for Bonnie Bubblewell, who tumbles over waterfalls and hiccups bubbles! Wave for Big Rumbler, slow and wide and mighty, who collects absolutely everything he passes!',
  'Down they go, wiggle, wiggle, past the pine trees, the sheep and the tiny stone bridge. Big Rumbler picks up pebbles, sand, rock crumbs, one boot and a duck on holiday. “Mine,” he rumbles happily. “All mine. Lovely.”',
  'At the bottom is the sea, Great-Aunt Wavely Brinebottom, in a seaweed shawl with a starfish brooch. The rivers take a sip. “BLEH! Salty salty!” Now call it out, nice and loud: Who made us salty? “THE SEA!”',
  '“We were sweet as rain when we started, and you made us salty!” cry the rivers. Great-Aunt Wavely harrumphs a big foamy wave. “I do NOT want visitors anyway,” she says, right beside her welcome mat of shells. “Then don’t come.”',
  '“FINE!” say the rivers. Stomp, stomp, huff! They turn right round and try to march back up the mountain. But rivers can’t flow uphill, not even very crossly. Slosh, slosh, back down they slide, grumbling.',
  'So they try to stand perfectly still instead. Ready? Everybody, FREEZE! Don’t wiggle a single toe! Don’t blink! Don’t even giggle! The duck on holiday freezes too, with one wing in the air, mid-wave.',
  'The rivers wobble. They bulge. They puff out their watery cheeks. A frog grumbles that his sofa is soggy. A beaver moves in with a suitcase. “Lovely new pond!” “I can’t hold it, hold it!” squeaks Trixie.',
  'Meanwhile {name} has quietly filled a little bucket with river water, fresh from Big Rumbler. Splosh! {name} pours it onto a hot, flat rock in the sunshine and stands back. Now we wait. Tap your knees while we wait!',
  'Slowly, slowly, the sun dries the water up into the sky. Left on the rock is a thin white crust, crinkly like frost on a window. {name} touches it and sniffs it. It’s salt, and it came from the RIVER!',
  'REAL FACT: rain washes tiny, tiny bits of salt out of rocks, and rivers carry them down to the sea, year after year after year. Big Rumbler’s rock crumbs! So call it out: Who made the sea salty? “…Um. US?”',
  '“Oops oops!” says Trixie. Bonnie hiccups a hundred embarrassed bubbles. Big Rumbler looks down at his enormous pile of rock crumbs. “We blamed you, Great-Aunt Wavely,” he rumbles slowly, “but it was us all along. We’re sorry.”',
  '“Hmph,” says the sea, straightening her shawl. “Took you a few million years to notice. Now come in, before that beaver builds a house.” The rivers let go. SPLASH! Everybody wiggle your whole body and splash your hands!',
  'And here is the secret: the sun lifts fresh water off the sea and makes fluffy clouds, leaving all the salt behind. The clouds float back to the mountain and rain, pitter-patter. Stand up and spin round and round and round!',
  'So the rivers start sweet again, every single day. And before you blame somebody else, check your own boots! The duck keeps the boot as a little boat. Last time, everybody! Wiggle, wiggle, down we go! Splish, splash, {name}!',
];

export default {
  id: 'great-aunt-wavely-did-not-do-it',
  title: 'Great-Aunt Wavely Did NOT Do It (Splish, Splash!)',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'sing-along',
  touches: ['dance-break', 'ask-why', 'grumpy-heart'],
  source: { tale: 'The Rivers and the Sea', origin: 'Aesop’s Fables (Townsend no. 112)' },
  blurb:
    'Three river cousins wiggle all the way down Mount Frostytop just to tell the sea she is far too salty. Then {name} dries a bucket of river water in the sun and finds out who really brought the salt. A clapping, stomping, freezing shout-along with a duck on holiday.',
  lesson: 'Before you blame someone else, check whether you helped make the trouble.',
  artStyle:
    'Bold, bouncy risograph-style prints in turquoise, coral pink, sunflower yellow and deep navy, with grainy overlapping inks, big swooping wave lines and musical notes drifting across every page, plus little action icons in the corners (clapping hands, stomping feet, a FREEZE snowflake). The world runs from snowy Mount Frostytop under a pale ringed planet, down past pine trees, sheep and a tiny stone bridge, to a wide sandy bay. The rivers are long ribbons of water with friendly faces at their front ends: Trixie Trickle is a thin, fast, bright-turquoise stream with two curly splash bunches; Bonnie Bubblewell is a round, tumbling, coral-tinted river with a stream of hiccup bubbles; Big Rumbler is a wide, slow, navy river with heavy sleepy eyelids, carrying a growing pile of pebbles, rock crumbs, a brown boot and a white duck in a straw sun visor. Great-Aunt Wavely Brinebottom is the whole sea with a huge, frowning, foamy face, a green seaweed shawl, a pink starfish brooch and a welcome mat of shells on her beach. A beaver with a small suitcase and a grumpy frog appear when the rivers freeze. Cheerful, musical and full of movement.',
  scenes: [
    'Snowy Mount Frostytop under a pale ringed planet: three river cousins bubbling out of the snow, singing; the child joining in with a little bucket.',
    'Roll call: Trixie with splash bunches, Bonnie hiccuping bubbles, Big Rumbler wide and sleepy; clap, stomp and wave icons.',
    'The rivers wiggling down past pines, sheep and a stone bridge; Big Rumbler carrying pebbles, rock crumbs, a boot and a duck in a sun visor.',
    'The sandy bay: Great-Aunt Wavely’s huge foamy face in a seaweed shawl and starfish brooch; the rivers pulling BLEH faces after a sip.',
    'The rivers shouting at the sea; Great-Aunt Wavely harrumphing a giant foamy wave, right beside her shell welcome mat.',
    'The rivers trying to march uphill and sloshing back down in a muddle, the duck bobbing.',
    'FREEZE: everything still, a big snowflake icon, the duck frozen mid-wave with one wing up.',
    'The rivers bulging like water balloons; a grumpy frog on a soggy sofa; a beaver arriving with a suitcase; Trixie squeaking.',
    'The child pouring a bucket of river water onto a hot flat rock in bright sunshine; knee-tapping icons.',
    'A close-up of the rock: a crinkly white crust of salt; the child touching it, amazed.',
    'A REAL FACT diagram: rain on rocks, tiny salt specks riding down the rivers to the sea; the rivers looking at each other.',
    'The rivers embarrassed: Trixie covering her face, Bonnie surrounded by bubbles, Big Rumbler looking at his rock crumbs.',
    'The rivers letting go into the sea in a giant joyful SPLASH; everyone dancing; Great-Aunt Wavely pretending not to smile.',
    'The water circle: the sun lifting water into clouds, salt staying in the sea, clouds raining on Mount Frostytop; spinning arrows.',
    'Finale: the rivers wiggling down sweet and fresh, the duck sailing in the boot like a boat, the child singing, the sea smiling at last.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'How should {name} come down the mountain with the rivers: slide on a tray, or hop from stone to stone?',
      options: [
        {
          icon: '🛷',
          label: 'Slide on a tray',
          line: '{name} slides down beside the rivers on a tray. Wheee!',
        },
        {
          icon: '🪨',
          label: 'Hop on the stones',
          line: '{name} hops down beside the rivers from stone to stone. Hop, hop!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How can {name} find out where the salt comes from: test some river water in the sun, or ask the oldest rock?',
      options: [
        {
          icon: '☀️',
          label: 'Test it in the sun',
          line: '“Let’s test it,” says {name}.',
        },
        {
          icon: '🗿',
          label: 'Ask the oldest rock',
          line: '“Test it yourself,” grumbles the oldest rock. So {name} does.',
        },
      ],
    },
  ],
} satisfies StarterStory;
