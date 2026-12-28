import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'So many roads, {name}!',
  'Which way? Probably.',
  'Up the rainbow!',
  'Under the sea!',
  'Pencil trees!',
  'Bump, bump. Slow.',
  'Hush. Draw a friend.',
  'Round and round.',
  'Draw the way!',
  'You can be anything.',
  'Home!',
  'Again tomorrow, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Look, {name}! At the end of your street, there are so many roads. You can walk on any road you like!',
  'The signs tell you where the roads go. One says “Rainbow.” One says “Sea.” One just says “Maybe.”',
  'First, you walk up the rainbow road. The red part is warm. The blue part is cool. You are up above the clouds!',
  'Next, you walk under the sea. It’s dark, but the fish glow like little lamps. You are brave!',
  'Next, you walk in a forest. But the trees are giant pencils! You pick the smallest one. It draws wobbly lines.',
  'Some roads are bumpy. So you go slowly. It’s okay to go slowly. You still get there!',
  'Some roads are lonely. So you draw a bird with your pencil. It comes alive and flies with you! Now you have a friend.',
  'Then the road stops. There’s a river in the way! How will you get across?',
  'You have your pencil! You draw a way across. The lines are wobbly, but they hold you up!',
  'You can make your own way, {name}. And you can find friends anywhere.',
  'The last road takes you to a house with a light on. It’s home!',
  'And tomorrow, you can pick a new road. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At the end of your street, {name}, past the mailbox that leans, you find a crossroad where a thousand roads begin.',
  'One sign points up: “Rainbow.” One points down: “Sea.” One points both ways at once and just says “Maybe.”',
  'You walk up the rainbow road. Red is warm under your feet, and blue is cool, and you are taller than the clouds.',
  'You walk the road under the sea. Fish glow like little lamps, and a whale hums hello. You are brave in the deep.',
  'You walk into a forest of pencils, tall as trees. You pick the smallest one, a stubby pencil that draws a little wobbly.',
  'Some roads are bumpy, bump, bump, bump. So you go slowly. Slow is still going, {name}.',
  'Some roads are lonely and quiet. So you draw a friend: a bird with one wing bigger than the other. It flies wobbly, but it sings.',
  'One road goes round and round. A snail on it says, “I like it here.” You wave, step off, and find the road ends at a river.',
  'When a road runs out, {name}, you can draw the next bit. Your wobbly lines hold you up, all the way across.',
  'You can build bridges. You can find friends on quiet roads. You can be anything at all, one step at a time.',
  'And the very last road, the best road, leads to a window with the light on, and someone waiting at the door.',
  'Because home is where every road starts again tomorrow. The pencil is in your pocket. The bird is on the sill. Welcome home, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At the end of your street, {name}, past the mailbox that leans and the cat who never moves, you find a crossroad where a thousand roads begin, each one as wide as a wish.',
  'One sign points up: “Rainbow.” One points down: “Sea.” One points into the trees: “Pencils.” And one points both ways at once and just says “Probably.” You like that one best.',
  'You walk up the rainbow road. Red is warm under your feet, and green is soft, and blue is cool as a puddle. Up here you are taller than the clouds, and they wave.',
  'You walk the road under the sea, where it is green and slow and full of bubbles. Fish glow like little lamps, and a whale hums hello. You are brave in the deep, {name}.',
  'You walk into a forest of pencils, tall as trees, with curly shavings on the ground like ribbons. You pick the smallest pencil, a stubby one that draws a little wobbly.',
  'Some roads are bumpy, bump, bump, bump, and your knees feel every one. So you go slowly. That’s all right. Slow is still going, {name}, and going is how you get there.',
  'Some roads are lonely, so quiet you can hear your own shoes. So you draw a friend: a bird with one wing bigger than the other. It flies wobbly, but oh, it sings.',
  'One road goes round and round. A snail on it says, “I’ve been here three years. I like it.” You wave goodbye, step off, and find that the road ends at a wide river.',
  'When a road runs out, {name}, you can draw the next bit. Your lines are wobbly, and that’s all right. Wobbly lines can hold you up, all the way across.',
  'You can be a builder of bridges. You can be a finder of friends on quiet roads. You can be a singer, a walker, a wonderer. You can be anything at all, one step at a time.',
  'And the very last road, the best road, leads to a window with the light on, and a door that opens before you even knock, and someone saying, “There you are.”',
  'Because home is where every road starts again tomorrow. The stubby pencil is in your pocket. The wobbly bird sings on the sill. And a thousand roads wait for you, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At the end of your street, {name}, past the mailbox that leans and the cat who never, ever moves, you find a crossroad where a thousand roads begin, each one as wide as a wish and twice as curly.',
  'One sign points up: “Rainbow.” One points down: “Sea.” One points into the trees: “Pencils.” And one points both ways at once and just says “Probably.” You like that one best of all.',
  'You walk up the rainbow road. Red is warm under your feet, and green is soft as moss, and blue is cool as a puddle. Up here you are taller than the clouds, and the clouds wave back.',
  'You walk the road under the sea, where everything is green and slow and full of bubbles. Fish glow like little lamps, and a whale hums a hello so deep you feel it in your toes. You are brave in the deep, {name}.',
  'You walk into a forest of pencils, tall as trees, with curly shavings on the ground like ribbons. Out of all of them, you pick the smallest pencil, a stubby one that draws a little wobbly.',
  'Some roads are bumpy, bump, bump, bump, and your knees feel every single one. So you go slowly. That’s all right. Slow is still going, {name}, and going is how anyone gets anywhere.',
  'Some roads are lonely, so quiet you can hear your own shoes thinking. So you draw a friend: a bird with one wing bigger than the other. It flies wobbly, but oh, how it sings.',
  'One road goes round and round. A snail on it says, “I’ve been on this road for three years. I like it.” You wave goodbye, step off the circle, and find that the next road ends at a wide river.',
  'When a road runs out, {name}, you can draw the next bit. Your lines are wobbly, and that’s all right. Wobbly lines can carry you, stroke by stroke, all the way across to the other side.',
  'You can be a builder of bridges. You can be a finder of friends on quiet roads. You can be a singer, a walker, a wonderer, a drawer of new ways. You can be anything at all, one step at a time.',
  'And the very last road, the best road, leads to a window with the light on, and a door that opens before you even knock, and someone you love saying, “There you are. We kept your supper warm.”',
  'Because home is where every road starts again tomorrow. The stubby pencil is in your pocket. The wobbly bird sings on the windowsill. And a thousand roads wait for you, {name}, whenever you are ready.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'At the end of your street, {name}, past the mailbox that leans and the cat who never, ever moves, you find a crossroad where a thousand roads begin. Each one is as wide as a wish, and some of them are twice as curly.',
  'One sign points up: “Rainbow.” One points down: “Sea.” One points into the trees: “Pencils.” And one points both ways at once, as if it can’t make up its mind, and just says “Probably.” You like that one best of all.',
  'You walk up the rainbow road. Red is warm under your feet, and yellow hums, and green is soft as moss, and blue is cool as a puddle. Up here you are taller than the clouds, and the clouds, being polite, wave back.',
  'You walk the road under the sea, where everything is green and slow and full of bubbles. Fish glow like little lamps, and a whale hums a hello so deep you feel it in your toes. You are brave in the deep, {name}. You always were.',
  'You walk into a forest of pencils, tall as trees, with curly shavings on the ground like ribbons after a party. Out of all of them, you pick the smallest pencil, a stubby one with a chewed end that draws a little wobbly.',
  'Some roads are bumpy, bump, bump, bump, and your knees feel every single one. So you go slowly. That’s all right. Slow is still going, {name}, and going, step after step, is how anyone gets anywhere worth getting to.',
  'Some roads are lonely, so quiet you can hear your own shoes thinking. So you draw a friend: a bird with one wing bigger than the other. It flies wobbly, in loops and dips, but oh, how it sings, and the road isn’t lonely anymore.',
  'One road goes round and round. A snail on it says, “I’ve been on this road for three years. I like it.” You wish the snail well, wave goodbye, step off the circle, and find that the next road ends at a wide, rushing river.',
  'When a road runs out, {name}, you can draw the next bit. Your lines are wobbly, and that’s all right, because wobbly lines can still carry you, stroke by stroke, all the way across to the other side. The bird sings you over.',
  'You can be a builder of bridges. You can be a finder of friends on quiet roads. You can be a singer, a walker, a wonderer, a drawer of new ways where there were none. You can be anything at all, one step and one wobbly line at a time.',
  'And the very last road, the best road, leads to a window with the light on, and a door that opens before you even knock, and someone you love saying, “There you are. We kept your supper warm, and the cat still hasn’t moved.”',
  'Because home is where every road starts again tomorrow. The stubby pencil is in your pocket. The wobbly bird sings on the windowsill. And a thousand roads, curly and bumpy and bright, are waiting for you, {name}, whenever you are ready.',
];

export default {
  id: 'road-that-went-every-way',
  title: 'The Road That Went Every Way',
  mood: 'daytime',
  genre: 'adventure',
  voice: 'tender-lyrical',
  touches: ['you-can-be', 'draw-your-way'],
  blurb:
    'At the end of the street, {name} finds a thousand roads: up a rainbow, under the sea, through a forest of pencils. Some are bumpy, one is lonely, one goes round in circles, and when a road runs out, {name} draws the next bit.',
  lesson: 'You can choose your own way, go slowly when you need to, and always find your way home.',
  artStyle:
    'Dreamy, airy watercolor with loose pencil lines left showing, lots of white paper and roads drawn as long ribbons of color that curl across every spread: a leaning blue mailbox, a round orange cat that never moves (in the same spot on the first and last pages), a signpost with arrows pointing every way, a road made of rainbow stripes, a road through a green underwater world with lamp-like fish and a humming whale, a forest of giant pencils with ribbon-curls of shavings. The child carries a stubby chewed pencil; everything it draws is in wobbly graphite lines, including a little bird with one wing bigger than the other. Soft dawn pinks, sea greens and golden evening light at the end. Gentle and wide-open, nothing scary.',
  scenes: [
    'The child at a crossroad of a thousand ribbon roads; a leaning mailbox and a sleeping orange cat.',
    'A tangle of signposts: Rainbow, Sea, Pencils, and one pointing both ways that says Probably.',
    'The child walking up a road of rainbow stripes above the clouds.',
    'A road under the sea with lamp-like fish and a humming whale.',
    'A forest of giant pencils; the child holding the smallest stubby one.',
    'A bumpy road; the child walking slowly and steadily.',
    'A quiet road; the child drawing a wobbly bird that starts to sing.',
    'A road in a circle with a contented snail; a river ahead.',
    'The child drawing a wobbly pencil way across the river, the bird singing overhead.',
    'The child on the far bank among faint drawings of builders, singers and wanderers.',
    'The last road leading to a lit window and an open door at evening.',
    'The pencil in a pocket, the wobbly bird on the windowsill, the roads waiting outside.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'How should {name} start down the first road: skipping, or tiptoeing?',
      options: [
        {
          icon: '🦘',
          label: 'Skipping',
          line: '{name} skips onto the first road, light as a leaf.',
        },
        {
          icon: '🐾',
          label: 'Tiptoeing',
          line: '{name} tiptoes onto the first road, quiet as snow.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'The road ends at a river! What should {name} draw to get across: a bridge, or a boat?',
      options: [
        {
          icon: '🌉',
          label: 'A bridge',
          line: '{name} draws a bridge, one wobbly plank at a time.',
        },
        {
          icon: '⛵',
          label: 'A boat',
          line: '{name} draws a little boat, a bit lopsided, ready to float.',
        },
      ],
    },
  ],
} satisfies StarterStory;
