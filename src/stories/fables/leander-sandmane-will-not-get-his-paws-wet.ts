import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, sea. Hello, {name}.',
  'Squeak, squeak! Lion boots.',
  'Hum-hmm… oops! Dolphin.',
  '“Friends, always!”',
  'Stomp! A big bull.',
  '“Help me, Wendolyn!”',
  'Flup… too dry.',
  '“You promised!” Sniff.',
  'What can she do, little one?',
  'Hum-hmm… oops!',
  'Yaaawn, bull.',
  'Boots off. Splash!',
  '“Sorry, friend.”',
  'Shh… big moon.',
  'Hum-hmm… oops.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Come with me, {name}! We’re going to the beach. The sand meets the sea here. A tall lighthouse blinks its light.',
  'Leander the lion lives on the sand. He hates wet paws. So he wears four yellow boots. Squeak!',
  'Wendolyn the dolphin lives in the sea. She hums songs for bedtime. She always gets one note wrong. Oops!',
  'They’re best friends. “If you need help,” they tell each other, “I’ll come!”',
  'One night, a bull comes. His name is Thumbleby. He stomps on the hill where Leander sleeps, and he won’t go.',
  '“Wendolyn!” calls Leander. “You said you would come! Come up here and help me!”',
  'She tries to get up on the sand. Flup! But dolphins can’t walk. She slides back into the sea.',
  '“You’re not a good friend!” says Leander. Now Wendolyn is so sad. “I can’t walk,” she says.',
  '{name} has a good question. “What CAN Wendolyn do?”',
  '“I can hum,” she says. So she hums from the sea. Hum-hmm… oops! The bull can hear it on the hill.',
  'The bull stops stomping. He yawns. “That’s nice! Those squeaky boots kept me awake. That’s why I was mad.”',
  'Leander looks at his boots. Squeak. He takes them off, and he steps into the sea. Splash! His paws get wet!',
  '“I’m sorry,” he tells her. “I wanted you to be a lion. But you’re a very good dolphin.”',
  'The hill is big. So the lion and the bull both sleep on it, under the moon.',
  'Wendolyn hums her song. She gets one note wrong. Nobody minds.',
  'Friends help in the way that they can. Goodnight, Leander. Goodnight, Wendolyn. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Come with me, {name}, to Glimmerfoam Bay, where the sand meets the sea and the lighthouse blinks hello.',
  'On the sand lives Leander Sandmane, king of the dunes, in four yellow boots. He hates wet paws. Squeak, squeak!',
  'In the sea lives Wendolyn Seaspray, queen of the waves. She hums lullabies, always with one note wrong. Oops!',
  'Each evening they meet in the fizzy foam and make a big, quick promise: “Whatever you need, I’ll come!”',
  'One night a wild bull named Thumbleby stomps onto Leander’s moon hill. “Move!” says Leander. “Shan’t!” snorts Thumbleby.',
  'Leander squeaks down the beach. “Wendolyn! You promised! Come up here and help me move that bull!”',
  'Wendolyn leaps and wiggles up the wet sand, as far as a dolphin can go. Flup. Then she slides back down.',
  '“Some friend,” sulks Leander. Wendolyn’s eyes go shiny. “The sea made me for swimming. Please don’t be cross.”',
  'You know all about friends, {name}. So you ask the soft, important question: “What CAN Wendolyn do?”',
  'Wendolyn thinks. “I can hum.” Her lullaby floats over the waves and up the sand, one note wrong. Hum-hmm… oops!',
  'Up on the hill, Thumbleby stops stamping. “Those squeaky boots kept me awake every night,” he yawns. “This is lovely.”',
  'Leander looks down at his yellow boots. Squeak. Oh. He pulls them off and steps into the cold, wet foam.',
  '“I asked you to be a lion,” he tells Wendolyn. “But you are the very best dolphin. I’m sorry, friend.”',
  'The moon hill is big enough for two. Lion and bull lie side by side. The empty boots stand in a row.',
  'The lighthouse blinks slower and slower. Wendolyn hums her lullaby, still one note wrong. Nobody minds at all.',
  'Friends give what they can, {name}, and that is plenty. Goodnight, lion. Goodnight, dolphin. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Come with me, {name}, to Glimmerfoam Bay, where the soft sand meets the silver sea, and a tall striped lighthouse blinks hello, hello, all night long.',
  'On the sand lives Leander Sandmane, king of the dunes, with a big golden mane and four yellow rain boots. He cannot stand wet paws. Squeak, squeak, squeak!',
  'In the sea lives Wendolyn Seaspray, queen of the waves, with a little starfish riding on her head. She hums lullabies, and every single one has one note wrong. Oops!',
  'Each evening they meet in the fizzy foam, where it’s not too wet for a lion and not too dry for a dolphin. “Best friends!” they promise. “Whatever you need, I’ll come!”',
  'One night a wild bull named Thumbleby stomps right up onto Leander’s moon hill, the very place Leander watches the moon. “Move!” says Leander. “Shan’t!” snorts Thumbleby, stamping.',
  'Leander squeaks all the way down the beach in his yellow boots. “Wendolyn! You promised! Come up here and help me move that great big grumpy bull!”',
  'Wendolyn leaps out of a wave and wiggles up the wet sand, as far as any dolphin can go. Flup. Flup. Then the sand is too dry, and she slides back.',
  '“Some friend you are,” sulks Leander. Wendolyn’s eyes go shiny. “The sea made me for swimming, not stomping up hills. Please don’t be cross with me for being a dolphin.”',
  'You know all about friends, {name}. Friends are not all the same shape. So you ask the soft, important question that nobody else thought of: “What CAN Wendolyn do?”',
  'Wendolyn thinks. “Well… I can hum.” And her lullaby floats out over the waves, up the sand and all the way to the top of the moon hill, one note wrong. Hum-hmm… oops!',
  'Up on the hill, Thumbleby stops stamping. His ears droop. “I’m not grumpy, I’m tired,” he yawns. “Every night, those squeaky boots go up and down. But this song is lovely.”',
  'Leander looks down at his four yellow boots. Squeak. Oh dear. One by one, he pulls them off. Then, for the very first time, he steps into the cold, wet foam. Splish.',
  '“I asked you to be a lion,” he tells Wendolyn, nose to nose. “But you are the very best dolphin, and you helped the way only you could. I’m sorry, friend.”',
  'The moon hill is big enough for two. Leander and Thumbleby lie side by side, watching the round white moon. The four empty boots stand in a row, like little yellow boats.',
  'The lighthouse blinks slower, and slower, and slower. Out in the bay, Wendolyn hums her lullaby again, still with one note wrong. Nobody minds at all. It is their favourite note now.',
  'Friends give what they can, {name}, from wherever they are, and that is plenty. Goodnight, lion. Goodnight, dolphin. Goodnight, sleepy bull. Goodnight, dear {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Come with me, {name}, to Glimmerfoam Bay, where the soft sand meets the silver sea, and a tall striped lighthouse blinks hello, hello, hello, all night long under two shy little moons.',
  'On the sand lives Leander Sandmane, king of the dunes, with a big golden mane and four bright yellow rain boots. He cannot stand wet paws, not even a drip. Squeak, squeak, squeak, go his boots.',
  'In the sea lives Wendolyn Seaspray, queen of the waves, with a little orange starfish riding on her head like a brooch. She hums lullabies all day, and every single one has one note wrong. Oops!',
  'Each evening they meet in the fizzy foam, where it’s not too wet for a lion and not too dry for a dolphin. “Best friends forever!” they promise quickly. “Whatever you need, wherever, I’ll come!”',
  'One night a wild bull named Thumbleby stomps right up onto Leander’s moon hill, the very place Leander watches the moon every night. “Move!” says Leander. “Shan’t!” snorts Thumbleby, stamping his big hooves.',
  'Leander squeaks all the way down the beach in his yellow boots. “Wendolyn! You promised! Wherever, remember? Come up here and help me move that great big grumpy bull off my hill!”',
  'Wendolyn leaps out of a wave and wiggles up the wet sand, as far as any dolphin can possibly go. Flup. Flup. Flup. Then the sand turns dry and scratchy, and she slides gently back.',
  '“Some friend you are,” sulks Leander, his mane drooping. Wendolyn’s eyes go shiny. “The sea made me for swimming, not stomping up hills. Please don’t be cross with me for being a dolphin.”',
  'You know all about friends, {name}. Friends come in all sorts of shapes, with fins and paws and hooves. So you ask the soft, important question that nobody else thought of: “What CAN Wendolyn do?”',
  'Wendolyn blinks. She thinks. “Well… I can hum.” And her lullaby floats out over the waves, up the moonlit sand and all the way to the top of the hill, one note wrong. Hum-hmm-hmm… oops!',
  'Up on the hill, Thumbleby stops stamping. His big ears droop. “I’m not grumpy, I’m tired,” he yawns. “Every night, squeaky boots go up and down, up and down. But this song is lovely.”',
  'Leander looks down at his four yellow boots. Squeak. Oh dear. It was him all along. One by one, he pulls them off. Then, for the very first time, he walks right into the cold, wet foam.',
  '“I asked you to be a lion,” he tells Wendolyn, nose to nose, paws soaking. “But you are the very best dolphin, and you helped the way only you could. I’m sorry, friend.” She splashes him gently.',
  'The moon hill turns out to be big enough for two. Leander and Thumbleby lie side by side, watching the two round moons. The four empty boots stand in a row, like little yellow boats.',
  'The lighthouse blinks slower, and slower, and slower. Out in the dark bay, Wendolyn hums her lullaby once more, still with one note wrong. Nobody minds at all. It has become everybody’s favourite note.',
  'Friends give what they can, {name}, from wherever they are, and that is always plenty. Goodnight, lion with wet paws. Goodnight, dolphin. Goodnight, sleepy bull. Goodnight, dear, wonderful {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Come with me, {name}, to Glimmerfoam Bay, where the soft sand meets the silver sea, and a tall striped lighthouse blinks hello, hello, hello, all night long under two shy little moons and a sky full of freckly stars.',
  'On the sand lives Leander Sandmane, king of the dunes, with a big golden mane and four bright yellow rain boots, one for every paw. He cannot stand wet paws, not even a drip. Squeak, squeak, squeak, go his boots wherever he walks.',
  'In the sea lives Wendolyn Seaspray, queen of the waves, with a little orange starfish riding on her head like a brooch she has never noticed. She hums lullabies all day long, and every single one has one note wrong. Oops!',
  'Each evening they meet in the fizzy foam, the one place where it’s not too wet for a lion and not too dry for a dolphin. “Best friends forever!” they promise, rather quickly. “Whatever you need, wherever you are, I’ll come!”',
  'One night a wild bull named Thumbleby stomps right up onto Leander’s moon hill, the very place Leander lies to watch the moons every single night. “Move!” says Leander. “Shan’t!” snorts Thumbleby, stamping his big hooves in the sand.',
  'Leander squeaks all the way down the beach in his yellow boots, as fast as squeaky boots can go. “Wendolyn! You promised! Wherever, remember? Come up here and help me move that great big grumpy bull off my hill!”',
  'Wendolyn leaps out of a wave and wiggles bravely up the wet sand, as far as any dolphin can possibly go. Flup. Flup. Flup. Then the sand turns dry and scratchy under her tummy, and she slides gently back into the foam.',
  '“Some friend you are,” sulks Leander, his golden mane drooping. Wendolyn’s eyes go shiny. “The sea made me for swimming, not for stomping up hills,” she says quietly. “Please don’t be cross with me for being a dolphin.”',
  'You know all about friends, {name}. Friends come in all sorts of shapes, with fins and paws and hooves and wiggly toes. So you ask the soft, important question that nobody else thought to ask: “What CAN Wendolyn do?”',
  'Wendolyn blinks. She thinks. “Well… I can hum.” And her lullaby floats out over the waves, up the moonlit sand and all the way to the very top of the hill, wobbling on its one wrong note. Hum-hmm-hmm… oops!',
  'Up on the hill, Thumbleby stops stamping. His big ears droop. “I’m not really grumpy, I’m just tired,” he yawns. “Every night, squeaky boots go up and down, up and down, and I can’t sleep a wink. But this song is lovely.”',
  'Leander looks down at his four yellow boots. Squeak. Oh dear. It was him all along. One by one, he pulls them off and lines them up. Then, for the very first time ever, he walks right into the cold, wet, fizzy foam.',
  '“I asked you to be a lion,” he tells Wendolyn, nose to nose, paws soaking. “But you are the very best dolphin, and you helped in the way only you could. I’m sorry, friend.” She splashes him, ever so gently, to say it’s fine.',
  'The moon hill turns out to be plenty big enough for two. Leander and Thumbleby lie side by side, quiet as pebbles, watching the two round moons rise. The four empty boots stand in a row below them, like little yellow boats.',
  'The lighthouse blinks slower, and slower, and slower still. Out in the dark bay, Wendolyn hums her lullaby once more, still with one note wrong. Nobody minds one bit. Somehow it has become everybody’s favourite note.',
  'Friends give what they can, {name}, from wherever they are, and that is always plenty. Goodnight, lion with wet paws. Goodnight, humming dolphin. Goodnight, sleepy bull. And goodnight to you, dear, wonderful, sleepy {name}.',
];

export default {
  id: 'leander-sandmane-will-not-get-his-paws-wet',
  title: 'Leander Sandmane Will Not Get His Paws Wet',
  mood: 'bedtime',
  genre: 'fablesTogether',
  voice: 'tender-lyrical',
  touches: ['opposite-pals', 'grumpy-heart'],
  source: { tale: 'The Lion and the Dolphin', origin: 'Aesop’s Fables (Townsend no. 103)' },
  blurb:
    'A lion in four squeaky yellow boots and a dolphin who hums every lullaby one note wrong promise to help each other anywhere. Then a sleepless bull sits on the lion’s moon hill, and the dolphin can’t climb it. {name} asks the question that turns a sulk into a goodnight.',
  lesson: 'Don’t be cross with a friend for what they can’t do. Love them for what they can.',
  artStyle:
    'Soft, glowing watercolour and gouache bedtime pictures with gentle pencil lines and lots of quiet space, growing darker and bluer page by page. Palette: deep indigo night, silver-blue sea, pale moon cream, sandy gold, and one cheerful pop of rain-boot yellow. Glimmerfoam Bay is a curving beach with low grassy dunes, one round “moon hill” dune, fizzy white foam at the water’s edge, and a tall red-and-white striped lighthouse whose beam is drawn as a soft fan of light; two small moons hang in the sky. Leander Sandmane is a big, kind-faced golden lion with a fluffy, wind-tossed mane and four bright yellow rain boots, one on each paw; little squeak marks float behind him when he walks. Wendolyn Seaspray is a sleek grey-blue dolphin with a pale belly and a permanent gentle smile, a small orange starfish sitting on her head like a brooch, and wavy musical notes drifting from her blowhole, one note always drawn crooked. Thumbleby is a large shaggy brown wild bull with a creamy muzzle, curved short horns, heavy eyelids and dark rings of tiredness under his eyes until the end.',
  scenes: [
    'Glimmerfoam Bay at dusk: the striped lighthouse blinking, two small moons, the child sitting on the lighthouse steps looking out at the sea.',
    'Leander the golden lion strutting along the dunes in four yellow rain boots, squeak marks trailing behind him, lifting a paw away from a tiny wave in horror.',
    'Wendolyn the dolphin leaping in the silver sea, a starfish on her head, musical notes floating up with one note drawn crooked.',
    'Lion and dolphin nose to nose in the fizzy foam line, the lion’s boots just at the dry edge, both holding up a paw and a flipper in a promise; the child smiling.',
    'Thumbleby the shaggy bull stamping on top of the round moon hill under the moons, the lion below with his mane bristling.',
    'Leander squeaking at full speed down the beach in his yellow boots, calling out to the sea, squeak marks everywhere.',
    'Wendolyn wiggling up the wet sand on her tummy, stopping where it turns dry, then sliding back with a gentle flup.',
    'Leander sulking with a droopy mane, turned away; Wendolyn in the shallows with shiny eyes; the starfish looking worried.',
    'The child kneeling at the edge of the foam between the two friends, asking a quiet question, lighthouse beam softly overhead.',
    'Wendolyn humming from the water, a ribbon of musical notes (one crooked) floating up the beach to the hill.',
    'Thumbleby on the hill with drooping ears and a huge yawn, the crooked note drifting past his nose; a little dotted line shows the lion’s squeaky path going up and down the hill all night.',
    'Leander pulling off his yellow boots one by one, then stepping paws-first into the cold foam with a shiver and a brave face; the child holding a boot.',
    'Lion and dolphin nose to nose in the water, the lion soaking wet and smiling, the dolphin flicking a tiny splash at him.',
    'Lion and bull lying side by side on the moon hill watching two moons; four empty yellow boots in a row below like little boats.',
    'The lighthouse beam dimming; Wendolyn humming in the dark bay; the starfish on her head fast asleep.',
    'Deep blue night: everyone asleep, lion, bull and dolphin; the child tucked up at the lighthouse window, eyes closing.',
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
      ask: 'How should {name} say goodnight to the two friends?',
      options: [
        {
          icon: '👋',
          label: 'Wave to the lion',
          line: '{name} waves to Leander, and the lighthouse blinks along.',
        },
        {
          icon: '💦',
          label: 'Splash the dolphin',
          line: '{name} splashes Wendolyn, and the lighthouse blinks along.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Leander wants to say sorry. How can {name} help him?',
      options: [
        {
          icon: '🥾',
          label: 'Hold his boots',
          line: '{name} holds out both hands for the yellow boots.',
        },
        {
          icon: '🐾',
          label: 'Hold his paw',
          line: '{name} holds Leander’s paw at the edge of the cold foam.',
        },
      ],
    },
  ],
} satisfies StarterStory;
