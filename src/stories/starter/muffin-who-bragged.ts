import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Ta-da! Best muffin!',
  'Fluff, fluff. Tallest!',
  'I win! Ta-da!',
  'Mine is better.',
  'Play? No muffin.',
  'Ta-da? Quiet.',
  'Wobble… tumble! Pop!',
  'Hello, {name}.',
  'Over here!',
  'Back on. Crooked.',
  'Ta-da, Cinnamon Bun!',
  'Kind tastes better.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Ta-da! I am a muffin. I’m the best one in the whole bakery! I tell all the other treats.',
  'I have the most blueberries. I have the tallest top. I look at it in the glass all day.',
  'At night, the bakery is closed, and all of us treats play games. I always win. Ta-da!',
  '“Nice dance, Cinnamon Bun,” I say. “But mine is better.” That wasn’t very nice.',
  'Then one night, they all play a game. But nobody asks me to play.',
  '“Ta-da!” I say. Nobody claps. I’m all alone. It’s so quiet.',
  'I lean out to see their game. But my tall top is too heavy. Wobble. Tumble! I fall on the floor. Pop! My top comes off!',
  'In the morning, {name} comes in to buy bread. {name} finds me on the floor. But where is my top?',
  '“It’s over here!” call the plain rolls. I was never nice to them. But they help me anyway!',
  '{name} puts my top back on. Now it’s crooked. I’m not the tallest now. But I have friends.',
  'That night, we play a game, and Cinnamon Bun wins. “Ta-da, Cinnamon Bun!” I say. “Nice dance!”',
  'It’s good to be the best. But it’s better to be kind.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Ta-da! Hello. I am the best muffin in Crumbworth’s Bakery. Not to brag. I am going to brag.',
  'I have the most blueberries. And the tallest top. I fluff it in the shiny glass all day long.',
  'At night, when the bakery closes, the treats play shelf games. I always win. And I always say “Ta-da!”',
  '“Nice twirl, Cinnamon Bun,” I say. “Mine is better.” “Nice jam, Little Tart. I have more blueberries.”',
  'Then one night, nobody asks me to play. They play at the other end of the shelf, without me.',
  '“Ta-da!” I call. Nobody claps. Being the best is very, very quiet.',
  'I lean out to see their game. My tall, fluffy top is heavy. Wobble. Tumble! I land on the floor. Pop! My top rolls away.',
  'In the morning, {name} comes in with Grandma to buy bread. {name} spots me on the floor, with no top.',
  'The plain rolls, the ones I called boring, all call out, “Over here! It rolled under the counter!”',
  '{name} reaches under, finds my top and pops it back on. It’s crooked. And squished. Not the tallest anymore.',
  'That night, I play. I don’t win. Cinnamon Bun wins. And I say, “Ta-da, Cinnamon Bun! Nice twirl!”',
  'My top is still crooked. I don’t fluff it much now. Being kind tastes better than being best.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Ta-da! Hello. I am the best muffin in Crumbworth’s Bakery on Fig Street. Not to brag. Actually, I am going to brag. That’s what this book is about.',
  'I have the most blueberries on the shelf. And the tallest top. Every morning I fluff it in the shiny glass. Fluff, fluff. Taller! Fluff. Even taller!',
  'At night, when the lights go off, the treats play shelf games: tray-sliding and hide-and-seek in the bread basket. I always win. And I always say, “Ta-da!”',
  '“Nice twirl, Cinnamon Bun,” I say. “Mine is better.” “Nice jam, Little Tart. I have more blueberries.” “Nice, um, roundness, plain rolls. Very… plain.”',
  'Then one night, nobody asks me to play. They play at the other end of the shelf, laughing quietly, without me. Even the rolls, who finish each other’s sentences.',
  '“Ta-da!” I call. “I’m still the best!” Nobody claps. Nobody looks. It turns out being the best is very, very quiet.',
  'I lean out to see their game. But my top is fluffed so tall that it’s very heavy. Wobble. Wobble. Tumble! I land on the floor. Pop! My top rolls away.',
  'In the morning, {name} comes in with Grandma to buy a loaf of bread. {name} spots me on the floor, all alone, with no top at all.',
  'The plain rolls, the ones I called boring, call out together. “Over here! It rolled—” “—under the counter!” They saw it all. They kept watch all night.',
  '{name} reaches under the counter, finds my top and pops it back on, gently. It’s crooked. It’s squished. I am not the tallest anymore. “Thank you,” I say. It feels new.',
  'That night, I play. I don’t win. Cinnamon Bun wins, twirling. And I say, “Ta-da, Cinnamon Bun! That was a very good twirl.” No “mine is better.” Not even a little one.',
  'My top is still crooked. I hardly fluff it now. It’s nice to be short enough to see everybody. It turns out being kind tastes better than being best. Ta-da.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Ta-da! Hello. I am the best muffin in Crumbworth’s Bakery on Fig Street. Not to brag. Actually, I am going to brag quite a lot. That’s what this whole book is about.',
  'I have the most blueberries on the shelf. And the tallest top. Every morning I fluff it in the shiny display glass. Fluff, fluff. Taller! Fluff. Even taller! You can never be too tall.',
  'At night, when the lights go off, the treats play shelf games: tray-sliding, bread-basket hide-and-seek and who-can-stand-still-longest. I always win. And I always say, “Ta-da!”',
  '“Nice twirl, Cinnamon Bun,” I say. “Mine is better.” “Nice jam, Little Tart. I have more blueberries.” “Nice, um, roundness, plain rolls. Very… plain. Very… roll.”',
  'Then one night, nobody asks me to play. They play at the other end of the shelf, laughing quietly, without me. Even the plain rolls, who finish each other’s sentences.',
  '“Ta-da!” I call into the dark. “I’m still the best!” Nobody claps. Nobody even looks. It turns out being the best is very, very quiet. Quieter than a bread knife on a Sunday.',
  'I lean out to see their game. But I have fluffed my top so tall that it’s very heavy. Wobble. Wobble. Tumble! Down I go, onto the floor. Pop! My beautiful top rolls away.',
  'In the morning, {name} comes in with Grandma to buy a loaf of seeded bread. {name} spots me on the floor by the cake stand, all alone, with no top at all.',
  'The plain rolls, the ones I called boring, call out together. “Over here! It rolled—” “—under the counter!” They saw everything. They stayed up all night keeping watch.',
  '{name} reaches under the counter, finds my top and pops it back on, gently. It’s crooked. It’s squished. I am not the tallest anymore. “Thank you,” I say. The words feel new in my mouth.',
  'That night, I play. I don’t win. Cinnamon Bun wins, twirling. And I say, “Ta-da, Cinnamon Bun! That was a very good twirl.” No “mine is better.” Not even a tiny crumb of one.',
  'My top is still crooked. I hardly fluff it at all now. And here’s a surprise: being shorter means I can see everybody’s faces. Being kind tastes better than being best. Ta-da.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Ta-da! Hello. I am the best muffin in Crumbworth’s Bakery on Fig Street. Not to brag. Actually, I am going to brag quite a lot. That’s what this whole book is about, so you may as well get comfortable.',
  'I have the most blueberries on the shelf. And the tallest top. Every morning I fluff it in the shiny display glass. Fluff, fluff. Taller! Fluff. Even taller! Everyone knows you can never be too tall. Well, I know it.',
  'At night, when the lights go off and the bakery smells of tomorrow, the treats play shelf games: tray-sliding, bread-basket hide-and-seek and who-can-stand-still-longest. I always win. And I always say, “Ta-da!”',
  '“Nice twirl, Cinnamon Bun,” I say. “Mine is better.” “Nice jam, Little Tart. I have more blueberries.” “Nice, um, roundness, plain rolls. Very… plain. Very… roll.” I am trying to be encouraging.',
  'Then one night, nobody asks me to play. They play at the other end of the shelf, laughing quietly, without me. Even the plain rolls, who finish each other’s sentences and never leave anyone out.',
  '“Ta-da!” I call into the dark. “I’m still the best!” Nobody claps. Nobody even looks. It turns out being the best is very, very quiet. Quieter than a bread knife on a Sunday. Quieter than a crumb.',
  'I lean out, just a little, to see their game. But I have fluffed my top so tall that it’s very heavy. Wobble. Wobble. Tumble! Down I go, onto the cold tiled floor. Pop! My beautiful top rolls away.',
  'In the morning, {name} comes in with Grandma to buy a loaf of seeded bread and nothing else, as usual. {name} spots me on the floor by the cake stand, all alone, with no top at all.',
  'The plain rolls, the ones I called boring, call out together. “Over here! It rolled—” “—under the counter!” They saw everything. They stayed up the whole night keeping watch, just in case I was lonely.',
  '{name} reaches under the counter, finds my top, blows off the dust and pops it back on, gently. It’s crooked. It’s squished. I am not the tallest anymore. “Thank you,” I say. The words feel new and warm in my mouth.',
  'That night, I play. I don’t win. Cinnamon Bun wins, twirling until dizzy. And I say, “Ta-da, Cinnamon Bun! That was a very good twirl.” No “mine is better.” Not even a tiny crumb of one. It tastes surprisingly nice.',
  'My top is still crooked. I hardly fluff it at all now. And here’s a surprise: being shorter means I can see everybody’s faces. It turns out being kind tastes much better than being best. Ta-da. That’s the brag. That’s the whole brag.',
];

export default {
  id: 'muffin-who-bragged',
  title: 'The Muffin Who Bragged',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'wry-first-person',
  touches: ['grumpy-heart', 'silly-food'],
  blurb:
    'A blueberry muffin brags that it is the best in the bakery, with the tallest top. But when its fluffed-up top sends it tumbling, the plain rolls it called boring and {name} come to the rescue.',
  lesson: 'Being kind to others feels better than being the best.',
  artStyle:
    'Soft colored pencil over warm gouache on cream paper, with gentle crosshatching and buttery light, like an old-fashioned bakery at dawn: tiled floor, a glass display case, a striped awning on Fig Street, wooden shelves, a cake stand and a bread basket. Night scenes are deep plum with a moonlit window. The muffin is a proud blueberry muffin in a fluted blue paper cup with an enormous fluffy domed top, little arms that throw “ta-da” poses, and a smug smile that turns sweet; later the top is squished and crooked. Cinnamon Bun is a swirly twirler, Little Tart a neat jam tart, and the plain rolls are three round, friendly, identical rolls. Warm and funny, nothing scary.',
  scenes: [
    'A blueberry muffin with a huge fluffy top throwing a “ta-da” pose.',
    'The muffin fluffing its top in the shiny display glass.',
    'Treats playing shelf games at night; the muffin winning.',
    'The muffin bragging to Cinnamon Bun, Little Tart and the plain rolls.',
    'The other treats playing at the far end of the shelf; the muffin alone.',
    'The muffin calling “ta-da” into the quiet dark bakery.',
    'The top-heavy muffin tumbling off the shelf, its top popping off.',
    '{name} and Grandma in the morning bakery, spotting the topless muffin.',
    'The plain rolls pointing under the counter together.',
    '{name} gently popping the crooked top back on.',
    'The muffin cheering for Cinnamon Bun’s twirl.',
    'The crooked-topped muffin smiling among friends on the shelf.',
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
      ask: 'What should the muffin try to say to the other treats tonight, {name}?',
      options: [
        {
          icon: '💛',
          label: 'Something kind',
          line: 'Tonight, I tell myself, I will say something kind.',
        },
        {
          icon: '🌟',
          label: 'Something nice',
          line: 'Tonight, I tell myself, I will say something nice.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} look for the muffin’s top: peek under the counter, or ask the plain rolls?',
      options: [
        {
          icon: '🔦',
          label: 'Peek under counter',
          line: '{name} kneels down to peek.',
        },
        {
          icon: '🥖',
          label: 'Ask the plain rolls',
          line: '{name} asks the plain rolls, “Did you see?”',
        },
      ],
    },
  ],
} satisfies StarterStory;
