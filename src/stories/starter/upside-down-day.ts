import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Good morning!',
  'A wish… POP!',
  'Pancakes up!',
  'Upside-down trees!',
  'Hello? Goodbye!',
  'Slide up! Wheee!',
  'Hats float away!',
  'Hold on, Dream!',
  'Look! The flower!',
  'Turn it over!',
  'Whoosh! Down!',
  'Silly cat, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} wakes up. It’s a sunny day. Lumi and Dream the bunny are here to play.',
  'Lumi blows on a fluffy flower and makes a wish. POP! The world turns upside down! They’re standing on the ceiling!',
  'It’s time to eat. But the pancakes fall up! They stick up high!',
  'Outside, the trees hang down from the sky!',
  'Everything is backwards. People say “goodbye” when they mean hello!',
  'At the park, the slide goes up, not down! Wheee!',
  'Then hats and balloons fall down into the sky! Dream holds on to a lamp.',
  'Oh no! Dream lets go of the lamp, and she floats away too! {name} grabs her!',
  '{name} looks at Lumi’s flower. Lumi held it upside down to make the wish. That’s why the world is upside down!',
  'So they turn the flower the right way up. They blow on it and wish again.',
  'Whoosh! The world turns back the right way!',
  'But look! The cat is still asleep on the ceiling!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Tuesday morning. {name} wakes up, stretches and looks out at the sunny garden.',
  'Lumi blows a fluffy dandelion and makes a wish. POP! Now everyone is standing on the ceiling!',
  'At breakfast, the pancakes flip up and stick to the floor, which is now the ceiling!',
  'Outside, trees hang from the sky like chandeliers. Puddles float in the clouds!',
  'Everything is backwards too. People say “goodbye” for hello and walk in reverse!',
  'At the park, the slide goes UP and the swings swing into the sky. Wheee!',
  'Then hats, balloons and Grandpa’s newspaper start floating down into the sky!',
  'Dream lets go of a lamppost and floats away! {name} grabs her ears just in time!',
  '{name} looks at the dandelion in Lumi’s paw. Lumi held it upside down to make the wish. That’s why the world flipped!',
  'So they turn the dandelion the right way up and all blow the last seeds together.',
  'Whoosh! The world flips back, and everyone lands softly on the grass.',
  'Everything is normal again. Except the cat, who still naps on the ceiling!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s an ordinary Tuesday morning. {name} wakes up, stretches, and goes down to breakfast with Lumi the fox and Dream the bunny. The sun is shining.',
  'On the way, Lumi finds a big fluffy dandelion, blows it, and makes a wish. “I wish today was a really different day!” POP! Suddenly, everyone is standing on the ceiling!',
  'Breakfast is very tricky. The pancakes flip themselves and stick to the floor, which is now way up above them. The orange juice pours up out of the glass.',
  'Outside, the whole world is upside down. Trees hang from the sky like green chandeliers. Puddles float in the clouds. Dream’s long ears dangle up toward the grass.',
  'And everything is backwards too. People say “Goodbye!” when they mean hello. The bus drives in reverse. A dog chases a cat, backwards, and they both look confused.',
  'At the park, the slide goes up instead of down, and the swings swing out into the sky. {name} has never laughed so much. It’s the best different day ever!',
  'But then things start floating away. Hats float down into the sky. Then balloons, then Grandpa’s newspaper, then the mayor’s umbrella. Down, down, into the blue.',
  'Dream lets go of a lamppost to wave and starts to float away too! “Help!” she squeaks. {name} grabs her ears just in time and pulls her back. Phew!',
  '“We need to turn things back,” says {name}. {name} looks at the dandelion still in Lumi’s paw. It’s upside down! Lumi was holding it upside down when making the wish!',
  'So they turn the dandelion the right way up. There are just three fluffy seeds left. “Ready?” says {name}. “Right way up, please!” They all blow together.',
  'Whoosh! The world flips back over, gently, like a pancake. Everyone lands softly on the grass. The hats, balloons and newspaper float back down into waiting hands.',
  'Everything is normal again. The pancakes are on plates, and people say hello for hello. Except for the cat, who still naps on the ceiling and refuses to come down.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s an ordinary Tuesday morning, with nothing special planned. {name} wakes up, stretches, and wanders down to breakfast with Lumi the fox and Dream the bunny. The sun is shining through the kitchen window.',
  'On the way, Lumi finds a big fluffy dandelion in the garden, blows on it, and makes a wish. “I wish today was a really different day!” POP! Suddenly, everyone is standing on the ceiling!',
  'Breakfast is very tricky indeed. The pancakes flip themselves and stick to the floor, which is now way up above everyone’s heads. The orange juice pours up out of the glass and makes a little orange cloud.',
  'Outside, the whole world is upside down. Trees hang from the sky like enormous green chandeliers. Puddles float in the clouds. Dream’s long ears dangle up toward the grass, which is now the sky.',
  'And everything is backwards too. People say “Goodbye!” when they mean hello. The bus drives in reverse, beeping. A dog chases a cat, backwards, and they both look extremely confused.',
  'At the park, the slide goes up instead of down, and the swings swing out into the open sky. {name} laughs so much that {name}’s tummy hurts. It’s the best different day ever!',
  'But then things start floating away. Hats float down into the sky. Then balloons, then Grandpa’s newspaper, then the mayor’s big black umbrella. Down, down, down, into the endless blue.',
  'Dream lets go of a lamppost to wave at a bird and starts to float away too! “Help!” she squeaks, getting smaller. {name} grabs her ears just in time and pulls her back. Phew!',
  '“We need to turn things back,” says {name}. Then {name} looks at the dandelion still clutched in Lumi’s paw. It’s upside down! Lumi was holding it upside down when making the wish!',
  'So they carefully turn the dandelion the right way up. There are just three fluffy seeds left on it. “Ready?” says {name}. “Right way up, please!” They all take a breath and blow together.',
  'Whoosh! The whole world flips back over, gently, like a pancake in a pan. Everyone lands softly on the grass. The hats, balloons and newspaper float back down into their owners’ waiting hands.',
  'Everything is normal again. The pancakes are back on plates, and people say hello for hello. Except for the cat, who has decided that she likes it up there, and still naps on the ceiling.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s an ordinary Tuesday morning, with absolutely nothing special planned. {name} wakes up, stretches, yawns an enormous yawn, and wanders down to breakfast with Lumi the fox and Dream the bunny. The sun is shining through the kitchen window, and the kettle is singing.',
  'On the way, Lumi finds a big, perfectly round, fluffy dandelion in the garden, blows on it, and makes a wish. “I wish today was a really, truly different day!” POP! Suddenly, everyone is standing on the ceiling, blinking!',
  'Breakfast is very tricky indeed. The pancakes flip themselves and stick to the floor, which is now way up above everyone’s heads. The orange juice pours up out of the glass and makes a little floating orange cloud that drips upward.',
  'Outside, the whole world is upside down. Trees hang from the sky like enormous green chandeliers. Puddles float about in the clouds, and fish swim in one of them. Dream’s long ears dangle up toward the grass, which is now where the sky should be.',
  'And everything is backwards too, which is even stranger. People say “Goodbye!” when they mean hello. The bus drives in reverse, beeping politely. A dog chases a cat, backwards, and they both look extremely confused about who is chasing whom.',
  'At the park, the slide goes up instead of down, so you whoosh to the top. The swings swing right out into the open sky. {name} laughs so much that {name}’s tummy hurts. It’s the best, most different day ever!',
  'But then things start floating away. Hats float down into the sky. Then balloons, then Grandpa’s newspaper, its pages flapping like wings, then the mayor’s big black umbrella. Down, down, down they go, into the endless blue.',
  'Dream lets go of a lamppost to wave at a passing bird and starts to float away too! “Help!” she squeaks, getting smaller and smaller. {name} leaps and grabs her ears just in time and pulls her back into a hug. Phew!',
  '“We need to turn things back the right way,” says {name} firmly. Then {name} looks at the dandelion still clutched in Lumi’s paw. It’s upside down! Lumi was holding it upside down the whole time, while making the wish!',
  'So they carefully turn the dandelion the right way up. There are just three fluffy seeds left clinging on. “Ready?” says {name}. “Right way up, please, but keep the fun!” They all take a deep breath and blow together.',
  'Whoosh! The whole world flips back over, gently and slowly, like a pancake turning in a pan. Everyone lands softly on the grass. The hats, balloons, newspaper and umbrella float back down into their owners’ waiting hands.',
  'Everything is normal again. The pancakes are back on plates, the juice is back in its glass, and people say hello for hello. Except for the cat, who has decided she likes it up there very much, and still naps on the ceiling.',
];

export default {
  id: 'upside-down-day',
  title: 'The Upside-Down Day',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'Lumi blows a dandelion and wishes for a really different day. POP! The whole world flips upside down: pancakes stick to the ceiling, trees hang from the sky, and slides go up!',
  lesson: 'Mix-ups can be fun, and when it’s time to fix one, look closely at how it started.',
  artStyle:
    'Topsy-turvy, fever-dream comic picture-book art with impossible perspectives and dramatic flipped compositions: a kitchen where everyone stands on the ceiling, pancakes stuck above and orange juice pouring upward into a little cloud, a town where trees hang from the sky like chandeliers and puddles with fish float in the clouds, a bus driving in reverse, a dog chasing a cat backwards, a slide that goes up and swings swinging into the sky, hats, balloons, a flapping newspaper and an umbrella falling up into the blue, a big fluffy dandelion held upside down, a world flipping back like a pancake, a cat napping on the ceiling. Bright sky blues, grassy greens and sunny yellows. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Dizzy, joyful and clear.',
  scenes: [
    'A sunny Tuesday morning: the child waking and stretching; Lumi the orange fox and Dream the white bunny at the door.',
    'Lumi blowing a big dandelion in the garden; POP, everyone suddenly standing on the ceiling.',
    'An upside-down breakfast: pancakes stuck above, orange juice pouring upward.',
    'An upside-down town: trees hanging from the sky, puddles with fish floating in the clouds; Dream’s ears dangling.',
    'A backwards street: people waving goodbye for hello, a bus in reverse, a dog chasing a cat backwards.',
    'A park where the slide goes up and the swings swing into the sky; the child laughing.',
    'Hats, balloons, a flapping newspaper and an umbrella falling up into the blue sky.',
    'Dream floating away from a lamppost; the child grabbing her ears just in time.',
    'The child pointing at the upside-down dandelion in Lumi’s paw.',
    'The friends turning the dandelion the right way up and blowing its last three seeds.',
    'The world flipping gently back like a pancake; everyone landing softly on the grass.',
    'A normal kitchen again, except a cat napping contentedly on the ceiling.',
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
      ask: 'How should {name} eat breakfast upside down: jump up to catch a pancake, or drink the floating juice with a straw?',
      options: [
        {
          icon: '🥞',
          label: 'Jump for a pancake',
          line: '{name} jumps and catches a pancake. It’s still warm, and it tastes upside-down delicious.',
        },
        {
          icon: '🧃',
          label: 'Sip the juice cloud',
          line: '{name} sips the floating juice cloud through a long straw. Slurp! Lumi giggles.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} try at the upside-down park: the slide that goes UP, or the swing into the sky?',
      options: [
        {
          icon: '🛝',
          label: 'The up-slide',
          line: '{name} whooshes UP the slide and pops out at the top, hair standing straight up.',
        },
        {
          icon: '☁️',
          label: 'The sky swing',
          line: '{name} swings so high that a cloud tickles {name}’s toes. Wheee!',
        },
      ],
    },
  ],
} satisfies StarterStory;
