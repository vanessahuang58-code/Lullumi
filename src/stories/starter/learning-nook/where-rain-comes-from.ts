import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about the water cycle, guided by Mochi the panda, who
// loves quiet and finds busy days tiring: the Sun warms water in puddles,
// lakes and the sea, and it rises as invisible water vapour (evaporation);
// higher up the air is cooler, and the vapour turns into tiny droplets that
// make clouds (condensation), like breath fogging a cold window; clouds come
// in kinds, such as fluffy cumulus, blanket-like stratus and wispy cirrus;
// droplets join, grow heavy and fall as rain, or as snow or hail when it is
// cold (precipitation); raindrops are not teardrop-shaped: small ones are
// round and big ones flatten like a bun; rain runs into rivers, soaks into the
// ground and flows back to the sea, round and round; Earth's water has been
// going round for a very long time; plants and animals need rain; a rainbow
// appears when sunlight shines through raindrops with the Sun behind you.
//
// Facts checked against: NASA Climate Kids, "What is the water cycle?"; U.S.
// Geological Survey, "The Water Cycle for Kids" and "The Shape of a
// Raindrop"; UK Met Office, "Types of clouds" and "How are rainbows formed?"

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shh. Hi, {name}. I’m Mochi. Pitter-patter.',
  'Sun warms the water!',
  'Up, up! A cloud!',
  'Fluffy clouds! Flat clouds!',
  'Drip, drop! Rain!',
  'Round little raindrops!',
  'Round and round!',
  'Frogs love rain! Ribbit!',
  'Look! A rainbow!',
  'A quiet rainy day, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Shh. Hi, {name}. I’m Mochi the panda. I love quiet rainy days. Pitter-patter. Where does rain come from?',
  'The Sun warms the water in puddles, lakes and the sea. Tiny bits float up into the sky!',
  'High up, it’s cold. The tiny bits turn into little drops and make a cloud.',
  'Some clouds are fluffy like sheep. Some are flat like a blanket. Some are wispy like feathers.',
  'The little drops bump together and get big and heavy. Then, drip, drop! Rain!',
  'Raindrops aren’t shaped like teardrops. Little ones are round, like tiny balls!',
  'Rain flows into rivers and back to the sea. Then the Sun warms it again. Round and round!',
  'Plants drink the rain. Frogs, ducks and worms love it too!',
  'When the Sun shines through the raindrops, we can see a rainbow!',
  'Rain makes the world quiet and calm. I love a quiet rainy day with you, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Shh. Hi, {name}. I’m Mochi the panda. Busy days make me tired, so I love quiet rainy days. Pitter-patter on the leaves. But where does rain come from? Let’s quietly find out.',
  'The Sun warms the water in puddles, lakes and the sea. Tiny, tiny bits of water float up into the air. You can’t see them! That’s why puddles slowly disappear.',
  'High up in the sky, the air is cold. The tiny bits of water cool down and turn into little drops. Millions of little drops together make a cloud!',
  'Clouds come in different kinds. Some are fluffy like sheep. Some are flat and grey like a blanket. Some are thin and wispy like feathers, way up high.',
  'Inside a cloud, the little drops bump together and join up. They get bigger and heavier, until the cloud can’t hold them. Drip, drop! Rain! When it’s very cold, they fall as snow.',
  'Here’s a secret: raindrops aren’t shaped like teardrops. Little ones are round, like tiny balls. Big ones get squished flat on the bottom, like a bun!',
  'Rain runs into streams and rivers, soaks into the ground, and flows back to the sea. Then the Sun warms it again, and up it goes. It’s called the water cycle. Round and round!',
  'Plants drink the rain through their roots. Frogs sing, ducks splash, and worms wiggle up. Everyone needs water!',
  'When the Sun shines through the raindrops, the light splits into colours. A rainbow! To see one, the Sun has to be behind you.',
  'Rain makes the world quiet and calm. I like to listen to it and read a book. I love a quiet rainy day with you, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Shh. Hi, {name}. I’m Mochi the panda. Busy, noisy days make me tired, so I love quiet rainy days, when everyone stays in. Pitter-patter on the bamboo leaves. But where does rain come from? Let’s quietly find out, just the two of us.',
  'The Sun warms the water in puddles, lakes, rivers and the sea. Tiny, tiny bits of water float up into the air as an invisible gas called water vapour. That’s why a puddle slowly disappears on a sunny day. It went up!',
  'High up in the sky, the air is cold. The water vapour cools down and turns back into little drops, too tiny to fall. Millions and millions of them together make a cloud! Breathe on a cold window, and you’ll make a tiny cloud too.',
  'Clouds come in different kinds. Puffy cumulus clouds look like fluffy sheep. Flat stratus clouds cover the sky like a grey blanket. Thin, wispy cirrus clouds float way up high, like feathers.',
  'Inside a cloud, the little drops bump together and join up. They get bigger and heavier, until the air can’t hold them up anymore. Drip, drop! Rain! When it’s very cold, the water falls as snow, or as little balls of ice called hail.',
  'Here’s a secret: raindrops aren’t shaped like teardrops at all. Little ones are round, like tiny balls. As they fall, big ones get squished flat on the bottom, a bit like a hamburger bun!',
  'Rain runs into streams and rivers, soaks into the ground, and flows back to the sea. Then the Sun warms it again, and up it goes. It’s called the water cycle, and it goes round and round. The water in your cup has been going round for a very, very long time!',
  'Plants drink the rain through their roots. Frogs sing, ducks splash, snails come out, and worms wiggle up. People need rain too, for drinking water and for growing food. Everyone needs water!',
  'When the Sun shines through the raindrops, each drop bends the light and splits it into colours: red, orange, yellow, green, blue and violet. A rainbow! To see one, the Sun has to be behind you, and the rain in front.',
  'Rain makes the world quiet and calm. I like to listen to it on the roof and read a book by myself, or with one good friend. That’s how I fill up my energy again. I love a quiet rainy day with you, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Shh. Hi, {name}. I’m Mochi the panda. Busy, noisy days make me tired, so I love quiet rainy days, when everyone stays in and the world goes soft. Pitter-patter on the bamboo leaves. But where does rain come from? Let’s quietly find out, just the two of us.',
  'The Sun warms the water in puddles, lakes, rivers and the sea. Tiny, tiny bits of water float up into the air as an invisible gas called water vapour. This is called evaporation. That’s why a puddle slowly disappears on a sunny day. It didn’t vanish. It went up!',
  'High up in the sky, the air is cold. The water vapour cools down and turns back into little drops, far too tiny to fall. This is called condensation. Millions and millions of them together make a cloud! Breathe on a cold window, and you’ll make a tiny cloud of your own.',
  'Clouds come in different kinds. Puffy cumulus clouds look like fluffy sheep. Flat stratus clouds cover the sky like a grey blanket and bring drizzle. Thin, wispy cirrus clouds float way up high, made of tiny bits of ice, like feathers.',
  'Inside a cloud, the little drops bump together and join up. They get bigger and heavier, until the air can’t hold them up anymore. Drip, drop! Rain! When it’s very cold, the water falls as snow, or as little balls of ice called hail. Scientists call all of it precipitation.',
  'Here’s a secret: raindrops aren’t shaped like teardrops at all, even though we often draw them that way. Little ones are round, like tiny balls. As they fall, the air pushes on big ones and squishes them flat on the bottom, a bit like a hamburger bun!',
  'Rain runs into streams and rivers, soaks into the ground, and flows back to the sea. Then the Sun warms it again, and up it goes. It’s called the water cycle, and it never stops. The water in your cup has been going round and round for a very, very long time. Maybe a dinosaur once drank it!',
  'Plants drink the rain through their roots. Frogs sing, ducks splash, snails come out, and worms wiggle up to the top of the soil. People need rain too, for drinking water and for growing food. That’s why it’s good to save water and turn off the tap.',
  'When the Sun shines through the raindrops, each drop bends the light and splits it into colours: red, orange, yellow, green, blue, indigo and violet. A rainbow! To see one, the Sun has to be behind you, and the rain in front of you.',
  'Rain makes the world quiet and calm. I like to listen to it drumming on the roof and read a book by myself, or with one good friend. Quiet time is how I fill up my energy again, and that’s okay. I love a quiet rainy day with you, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Shh. Hi, {name}. I’m Mochi the panda. Busy, noisy days make me tired, even fun ones, so I love quiet rainy days, when everyone stays in and the world goes soft and grey. Pitter-patter on the bamboo leaves. But where does all that rain come from? Let’s quietly find out, just the two of us.',
  'The Sun warms the water in puddles, lakes, rivers and the sea. Tiny, tiny bits of water float up into the air as an invisible gas called water vapour. This is called evaporation. Plants breathe out water vapour through their leaves too. That’s why a puddle slowly disappears on a sunny day. It didn’t vanish. It went up!',
  'High up in the sky, the air is cold. The water vapour cools down and turns back into little drops, far too tiny to fall, often gathering around specks of dust. This is called condensation. Millions and millions of them together make a cloud! Breathe on a cold window, and you’ll make a tiny cloud of your own.',
  'Clouds come in different kinds, and they have Latin names. Puffy cumulus, meaning heap, look like fluffy sheep. Flat stratus, meaning layer, cover the sky like a grey blanket and bring drizzle. Thin, wispy cirrus, meaning curl of hair, float way up high, made of tiny bits of ice.',
  'Inside a cloud, the little drops bump together and join up. It takes about a million cloud droplets to make one raindrop! They get bigger and heavier, until the air can’t hold them up anymore. Drip, drop! Rain! When it’s very cold, the water falls as snow, or as little balls of ice called hail. Scientists call all of it precipitation.',
  'Here’s a secret: raindrops aren’t shaped like teardrops at all, even though we often draw them that way. Little ones are round, like tiny balls. As they fall, the air pushes on big ones and squishes them flat on the bottom, a bit like a hamburger bun. If they get too big, they split in two!',
  'Rain runs into streams and rivers, soaks into the ground, and flows back to the sea. Then the Sun warms it again, and up it goes. It’s called the water cycle, and it never stops. The Earth keeps using the same water over and over, so the water in your cup has been going round for a very, very long time. Maybe a dinosaur once drank it!',
  'Plants drink the rain through their roots. Frogs sing, ducks splash, snails come out, and worms wiggle up to the top of the soil. People need rain too, for drinking water and for growing food. Only a tiny part of Earth’s water is fresh water we can drink, so it’s good to save it and turn off the tap.',
  'When the Sun shines through the raindrops, each drop bends the light and splits it into colours: red, orange, yellow, green, blue, indigo and violet. A rainbow! To see one, the Sun has to be behind you, and the rain in front of you. From an aeroplane, you can sometimes see a rainbow as a whole circle!',
  'Rain makes the world quiet and calm. I like to listen to it drumming on the roof and read a book by myself, or with one good friend. Quiet time is how I fill up my energy again, and that’s okay. Some people get energy from crowds, and some from quiet. I love a quiet rainy day with you, {name}.',
];

export default {
  id: 'where-rain-comes-from',
  title: 'Where Rain Comes From',
  mood: 'daytime',
  genre: 'learnWeather',
  blurb:
    'Mochi the panda loves quiet rainy days, so she and {name} follow a raindrop around the water cycle: up from a puddle as invisible vapour, into a fluffy cloud, down as rain shaped like a bun, back to the sea, and out the other side as a rainbow.',
  lesson:
    'True facts: the Sun warms water and it evaporates as invisible water vapour; cooler air makes vapour condense into tiny droplets that form clouds; cumulus, stratus and cirrus are common cloud types; droplets join until they are heavy enough to fall as rain, snow or hail (precipitation); about a million cloud droplets make one raindrop; raindrops are round when small and flattened like a bun when large, not teardrop-shaped; water flows back to rivers, the ground and the sea and repeats the water cycle; living things need rain, and only a small part of Earth’s water is fresh; rainbows appear when sunlight is bent by raindrops with the Sun behind you. Also: some people recharge with quiet time, and that is okay.',
  artStyle:
    'Soft, misty rainy-day picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a rainy bamboo-garden palette: misty grey-blue, bamboo green, panda black and white, puddle silver and a gentle rainbow, with a little raindrop border. Mochi is a round, quiet giant panda with soft black eye patches and a calm half-smile, often holding a leaf umbrella or a book. The pages show Mochi listening to rain on bamboo, a puddle with tiny invisible bits drifting up as faint sparkles, droplets gathering into a cloud and a child breathing on a cold window, three cloud kinds like sheep, a blanket and feathers, drops joining and falling, round and bun-shaped raindrops with faces, a looping water-cycle path from sea to cloud to river, frogs and ducks in the rain, a rainbow with the Sun behind the child, and Mochi reading by a rainy window.',
  scenes: [
    'Mochi the panda sitting quietly under bamboo with a leaf umbrella, listening to soft rain; the child sitting beside her.',
    'A sunny puddle with tiny sparkly bits of water drifting up into the air, the puddle getting smaller.',
    'Tiny droplets gathering high in the sky into a soft cloud; below, the child breathing a little cloud onto a cold window.',
    'Three kinds of clouds in one calm sky: fluffy sheep clouds, a flat grey blanket cloud and wispy feather clouds up high.',
    'Little drops inside a cloud bumping and joining into bigger drops, then falling as gentle rain.',
    'Smiling raindrops falling: small round ones like tiny balls and a big one squished flat like a bun.',
    'A gentle looping path of water: from the sea up into a cloud, down as rain onto hills, along a river and back to the sea.',
    'Frogs singing on lily pads, ducks splashing, snails and a wiggly worm enjoying the rain in a garden.',
    'A bright rainbow arching over the bamboo garden, the Sun shining from behind the child and Mochi.',
    'Mochi and the child reading quietly by a rainy window with cups of warm tea, raindrops sliding down the glass.',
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
      ask: 'Which shape does {name} spot in the clouds: a fluffy sheep, or a long, sleepy dragon?',
      options: [
        {
          icon: '🐑',
          label: 'Fluffy sheep',
          line: '{name} spots a fluffy sheep cloud. It grows bigger and greyer... here comes the rain!',
        },
        {
          icon: '🐉',
          label: 'Sleepy dragon',
          line: '{name} spots a long, sleepy dragon cloud. It grows bigger and greyer... here comes the rain!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'A big puddle! Should {name} jump in with a splash, or float a little leaf boat?',
      options: [
        {
          icon: '💦',
          label: 'Splash!',
          line: '{name} jumps in the puddle. SPLASH! Just then, the Sun peeks out from behind {name}.',
        },
        {
          icon: '🍃',
          label: 'Leaf boat',
          line: '{name} floats a little leaf boat across the puddle. Just then, the Sun peeks out from behind {name}.',
        },
      ],
    },
  ],
  voice: 'hushed-list',
  touches: ['slow-down', 'tiny-world', 'talks-to-reader'],
} satisfies StarterStory;
