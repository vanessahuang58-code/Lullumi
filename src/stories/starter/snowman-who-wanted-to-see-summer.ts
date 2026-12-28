import type { PageTexts, StarterStory } from './types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'On the first snowy day of winter, {name}, Lumi the fox and Dream the bunny build a snowman, with a carrot nose, button eyes and a stripy scarf. They name him Flurry. And when nobody is looking, Flurry blinks and says, “Hello!”',
  'Flurry loves winter. He loves snowball games and sledding and snow angels. But Flurry has a dream. “I want to see summer,” he says. “Flowers and beaches and ice cream!”',
  '“But summer is hot,” says Dream, worried. “Snowmen melt in summer.” Flurry’s carrot nose droops. “Oh,” he says quietly. “I didn’t know that.”',
  '“Then let’s bring summer to you!” says {name}. They make a snowy beach with sand from the sandbox, a bucket and spade, a stripy towel, and sunglasses for Flurry. He looks very cool.',
  'They show him summer things: shiny seashells, a jar of pressed flowers, and a big paper sun. Then they paint a summer picture of the sea, with boats and seagulls.',
  'And then, ice cream! Flurry can eat ice cream, because it’s cold. “Strawberry is my favorite!” says Flurry. Snowmen never get brain freeze. They just get happier.',
  'Weeks go by. Then spring comes, and the sun gets warm. Drip, drip. Flurry is starting to melt. “Oh no!” says Lumi. Everyone feels worried.',
  'But {name} remembers something from a book. “Snow melts into water. Water floats up and makes clouds. Clouds travel all over the world. Flurry, you’re not disappearing. You’re going on a trip!”',
  '“I’ll be a cloud!” says Flurry. “I’ll see summer from the sky!” He gives {name} his scarf, his carrot nose and his buttons to keep safe. Then, little by little, he floats up into a small fluffy cloud.',
  'All summer, a little cloud shaped like a snowman floats over {name}’s house. And next winter, on the first snowy day, the very first snowflake lands right on {name}’s nose. “Hello, Flurry!”',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'On the first snowy day of winter, {name}, Lumi the fox and Dream the bunny build a snowman, with a carrot nose, shiny button eyes and a stripy scarf. They name him Flurry. And when nobody is looking, Flurry blinks his button eyes and says, “Hello!”',
  'Flurry loves winter. He loves snowball games and sledding and making snow angels. But Flurry has a secret dream. “I want to see summer,” he says. “Flowers and beaches and ice cream!”',
  '“But summer is very hot,” says Dream, worried. “Snowmen melt in summer.” Flurry’s carrot nose droops sadly. “Oh,” he says quietly. “I didn’t know that.”',
  '“Then let’s bring summer to you!” says {name}. They make a snowy beach with sand from the sandbox, a bucket and spade, a stripy beach towel, and sunglasses for Flurry. He looks very cool indeed.',
  'They show him all kinds of summer things: shiny seashells, a jar of pressed flowers, and a big paper sun. Then they paint a summer picture of the sea, with sailboats and seagulls.',
  'And then, ice cream! Flurry can eat ice cream, because it’s cold. “Strawberry is my favorite!” says Flurry. It turns out snowmen never get brain freeze. They just get happier.',
  'Weeks go by. Then spring comes, and the sun gets warmer and warmer. Drip, drip, drip. Flurry is starting to melt. “Oh no!” says Lumi. Everyone feels very worried.',
  'But {name} remembers something from a science book. “Snow melts into water. Water floats up and makes clouds. And clouds travel all over the world. Flurry, you’re not disappearing. You’re going on a trip!”',
  '“I’ll be a cloud!” says Flurry. “I’ll see summer from the sky!” He gives {name} his scarf, his carrot nose and his buttons to keep safe. Then, little by little, he floats up into a small fluffy cloud.',
  'All summer long, a little cloud shaped like a snowman floats over {name}’s house. And next winter, on the very first snowy day, the very first snowflake lands right on {name}’s nose. “Hello, Flurry!”',
];

/** Ages 6-7 at the hardest level and ages 8-9 at the middle level share these words. */
const sixToSevenChallenging: PageTexts = [
  'On the very first snowy day of winter, {name}, Lumi the fox and Dream the bunny build a snowman in the garden, with a carrot nose, shiny button eyes and a long stripy scarf. They name him Flurry. And when nobody is looking, Flurry blinks his button eyes and says, “Hello! Is it always this sparkly?”',
  'Flurry loves winter. He loves snowball games and sledding and making snow angels, even though he can’t lie down very easily. But Flurry has a secret dream. “I want to see summer,” he says. “Flowers and beaches and ice cream and sunshine!”',
  '“But summer is very hot,” says Dream gently, looking worried. “And snowmen melt in summer.” Flurry’s carrot nose droops sadly toward the ground. “Oh,” he says quietly. “I didn’t know that.”',
  '“Then we’ll bring summer to you!” says {name}. They make a snowy beach with sand from the sandbox, a bucket and spade, a stripy beach towel, and a pair of sunglasses for Flurry. He looks very cool indeed, which is exactly how snowmen like to look.',
  'They show him all kinds of summer things: shiny seashells, a jar of pressed flowers, and a big paper sun with a smiley face. Then they paint a giant summer picture of the sea, with sailboats and seagulls and a lighthouse.',
  'And then, best of all, ice cream! Flurry can eat ice cream, because it’s cold. “Strawberry is my favorite!” says Flurry, with pink on his chin. It turns out snowmen never get brain freeze. They just get happier and happier.',
  'Weeks go by. Then spring comes, and the sun gets warmer and warmer every day. Drip, drip, drip. Flurry is starting to melt, and his scarf is slipping. “Oh no!” says Lumi. Everyone feels very worried.',
  'But {name} remembers something from a science book. “Snow melts into water. Then the water floats up into the sky and makes clouds. And clouds travel all over the world. Flurry, you’re not disappearing. You’re going on a trip!”',
  '“I’ll be a cloud!” says Flurry, beaming. “I’ll see summer from the sky: the beaches and the flowers and everything!” He gives {name} his scarf, his carrot nose and his buttons to keep safe. Then, little by little, he floats up into a small fluffy cloud.',
  'All summer long, a little cloud shaped just like a snowman floats over {name}’s house, waving. And next winter, on the very first snowy day, the very first snowflake drifts down and lands right on {name}’s nose. “Hello, Flurry! Welcome home!”',
];

export default {
  id: 'snowman-who-wanted-to-see-summer',
  title: 'The Snowman Who Wanted to See Summer',
  mood: 'daytime',
  genre: 'seasons',
  blurb:
    'Flurry the snowman loves winter, but he dreams of seeing summer, with flowers, beaches and ice cream. You, Lumi and Dream find a way to bring summer to him, and a surprise when spring comes.',
  lesson:
    'Seasons change, and things change with them, but nothing is ever really gone: snow becomes clouds, and clouds come back as snow.',
  artStyle:
    'Cozy, sparkling seasonal picture-book art with soft watercolor and glittery snow textures: a friendly snowman named Flurry with a carrot nose, button eyes, a stripy scarf and sunglasses, a snowy garden turned into a beach with sand, bucket and spade, seashells, pressed flowers and a smiling paper sun, strawberry ice cream, spring sunshine and gentle drips, a snowman-shaped cloud over a summer house, the first snowflake of winter. Snowy whites and icy blues with warm summer pinks, yellows and greens. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Gentle, hopeful and warm.',
  scenes: [
    'A snowy garden: the child, Lumi the orange fox and Dream the white bunny building a snowman with a carrot nose and stripy scarf; the snowman blinking.',
    'Flurry the snowman playing snowballs, sledding and snow angels, dreaming of flowers, beaches and ice cream.',
    'Dream explaining that snowmen melt in summer; Flurry’s carrot nose drooping.',
    'A snowy beach: sand, a bucket and spade, a stripy towel, and Flurry in sunglasses.',
    'The friends showing Flurry seashells, pressed flowers and a paper sun, and painting a summer sea.',
    'Flurry happily eating strawberry ice cream with pink on his chin.',
    'Spring sunshine: Flurry starting to drip, his scarf slipping; the friends worried.',
    'The child explaining with a picture: snow to water to cloud to snow again.',
    'Flurry giving the child his scarf, carrot nose and buttons, then floating up into a small fluffy cloud.',
    'Summer: a snowman-shaped cloud over the house; next winter, the first snowflake landing on the child’s nose.',
  ],
  text: {
    '2-3': {
      simple: [
        'A snowman! Hello!',
        'Wheee! Snow!',
        'Melt? Oh no.',
        'A snow beach!',
        'Shells! Sun!',
        'Ice cream! Yum!',
        'Drip, drip.',
        'A trip!',
        'Up, up! A cloud!',
        'Snowflake! Hi, {name}!',
      ],
      harder: [
        'Flurry the snowman says hello!',
        'Flurry wants to see summer.',
        'But snowmen melt in summer.',
        'They make a snowy beach!',
        'They show him shells and sun.',
        'Flurry loves ice cream!',
        'Spring comes. Drip, drip.',
        '{name} says, “You’ll be a cloud!”',
        'Flurry floats up to the sky.',
        'Snow comes back! Hi, {name}!',
      ],
      challenging: [
        'The friends build a snowman. Flurry says hello!',
        '“I want to see summer!” says Flurry.',
        'But summer is hot. Snowmen melt!',
        'They make a snowy beach, with sunglasses!',
        'They show Flurry shells, flowers and a paper sun.',
        'Flurry eats strawberry ice cream. Yum!',
        'Spring comes, and Flurry starts to drip.',
        '“You’ll be a cloud and travel!” says {name}.',
        'Flurry floats up into a fluffy cloud.',
        'Next winter, a snowflake lands on {name}’s nose!',
      ],
    },
    '4-5': {
      simple: [
        '{name}, Lumi and Dream make a snowman. They name him Flurry. He blinks his eyes. “Hello!” he says. He’s alive!',
        'Flurry loves the snow. But there is one thing he wants to see. “I want to see summer!” he says.',
        '“But it’s hot in summer,” says Dream. “Snowmen melt.” Flurry’s nose droops. He is sad.',
        '{name} has an idea. “If you can’t go to summer, we’ll bring summer to you!” They make a beach out of snow. Flurry gets sunglasses!',
        'They show him seashells and flowers. They make a big yellow sun out of paper. It can’t melt him!',
        'They all eat ice cream. It’s cold, so Flurry can eat it too. “I love summer!” he says.',
        'Then spring comes, and the sun gets warm. Drip, drip. Oh no! Flurry is melting!',
        '“Don’t be scared,” says {name}. “You will turn into water. Then the water goes up in the sky and turns into a cloud!”',
        'Flurry gives {name} his scarf. Then he melts, and up he goes. Now he’s a little cloud! He can see summer from the sky.',
        'The next winter, snow falls from the clouds. One snowflake lands on {name}’s nose. “Hello, Flurry!”',
      ],
      harder: [
        '{name}, Lumi and Dream build a snowman with a carrot nose and a stripy scarf. They call him Flurry, and he blinks hello!',
        'Flurry loves sledding and snow angels. But he has a dream. “I want to see summer, with flowers and ice cream!”',
        '“But snowmen melt in summer,” says Dream. “The sun is too hot.” Flurry’s carrot nose droops. “Oh,” he says.',
        '“Let’s bring summer to you!” says {name}. They make a snowy beach, with a bucket, a towel and sunglasses.',
        'They show Flurry seashells, pressed flowers and a big paper sun, and paint a picture of the summer sea.',
        'Then they all eat ice cream. Flurry can eat it because it’s cold! “Strawberry is my favorite!”',
        'Then spring comes, and the sun gets warm. Drip, drip. Flurry is melting! Everyone is worried.',
        '{name} remembers: “When snow melts, it turns into water. Then the water floats up and makes clouds. You’re not going away. You’re going on a trip!”',
        '“I’ll see summer from the sky!” says Flurry. He gives {name} his scarf and floats up into a little cloud.',
        'All summer, a snowman cloud floats by. Next winter, the first snowflake lands on {name}’s nose. “Hi, Flurry!”',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: sixToSevenChallenging,
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: sixToSevenChallenging,
      challenging: [
        'On the very first snowy day of winter, {name}, Lumi the fox and Dream the bunny build a snowman in the garden, with a crunchy carrot nose, shiny button eyes and a long stripy scarf. They name him Flurry. And when nobody is looking, Flurry blinks his button eyes and says, “Hello! Is the world always this sparkly?”',
        'Flurry loves winter with all of his snowy heart. He loves snowball games and sledding and making snow angels, even though lying down is tricky for a snowman. But Flurry has a secret dream. “I want to see summer,” he says. “Flowers and beaches and ice cream and long, sunny days!”',
        '“But summer is very hot,” says Dream gently, looking worried. “And snowmen melt in summer.” Flurry’s carrot nose droops sadly toward the ground. “Oh,” he says quietly, looking at his snowy hands. “I didn’t know that.”',
        '“Then we’ll bring summer to you!” says {name}. They make a snowy beach with sand from the sandbox, a bucket and spade, a stripy beach towel, and a pair of sunglasses for Flurry. He looks very cool indeed, which, as everyone knows, is exactly how snowmen like to look.',
        'They show him all kinds of summer treasures: shiny seashells, a jar of pressed flowers, and a big paper sun with a smiley face. Then they paint a giant summer picture of the sea, with sailboats, seagulls, a lighthouse and a family of crabs on the sand.',
        'And then, best of all, ice cream! Flurry can eat as much ice cream as he likes, because it’s cold. “Strawberry is my favorite!” says Flurry, with pink all over his chin. It turns out snowmen never get brain freeze. They just get happier and happier.',
        'Weeks go by. Then spring arrives, and the sun gets warmer and warmer every day. Drip, drip, drip. Flurry is starting to melt, his scarf is slipping, and his buttons are wobbling. “Oh no!” says Lumi. Everyone feels very worried.',
        'But {name} remembers something important from a science book. “Snow melts into water. Then the water floats up into the sky as invisible mist and makes clouds. And clouds travel all over the world. Flurry, you’re not disappearing. You’re going on a trip!”',
        '“I’ll be a cloud!” says Flurry, beaming his biggest smile. “I’ll see summer from the sky: the beaches and the flowers and everything!” He gives {name} his scarf, his carrot nose and his buttons to keep safe. Then, little by little, he floats up into a small fluffy cloud.',
        'All summer long, a little cloud shaped just like a snowman floats over {name}’s house, as if it’s waving. And next winter, on the very first snowy day, the very first snowflake drifts slowly down and lands right on {name}’s nose. “Hello, Flurry! Welcome home!”',
      ],
    },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'Which winter game should {name} play with Flurry first: a snowball game, or snow angels?',
      options: [
        {
          icon: '⚪',
          label: 'A snowball game',
          line: '{name} throws a soft snowball. Flurry catches it and adds it to his tummy. “Thank you!”',
        },
        {
          icon: '👼',
          label: 'Snow angels',
          line: '{name} makes a snow angel. Flurry tries too, and makes a very round snow angel.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} share with Flurry next: a second scoop, or a cold lemonade?',
      options: [
        {
          icon: '🍨',
          label: 'A second scoop',
          line: '{name} gives Flurry a second scoop, chocolate this time. He wears it like a little hat.',
        },
        {
          icon: '🍋',
          label: 'Cold lemonade',
          line: '{name} pours Flurry a glass of icy lemonade. “So this is what summer tastes like!”',
        },
      ],
    },
  ],
} satisfies StarterStory;
