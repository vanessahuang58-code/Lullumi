import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about Earth, guided by Dream the bunny, who misses her
// far-away family: Earth is the third planet from the Sun, just the right
// distance for liquid water; it looks like a blue marble from space; oceans
// cover about seven-tenths of it; air wraps it like a blanket; it has layers
// down to a very hot core; it spins for day and night and is tilted for the
// seasons; it is the only planet known to have life; and we can all care for
// it.
//
// Facts checked against: NASA Science, "Earth: Facts" (science.nasa.gov/
// earth); NASA, "The Blue Marble" (Apollo 17, 1972); NOAA, "How much water
// is in the ocean?"; United Nations, "World Population Prospects 2024."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Dream. I miss home.',
  'Earth! Not too hot!',
  'A blue marble!',
  'So much water!',
  'Air, like a blanket!',
  'Hot in the middle!',
  'Spin! Day and night!',
  'Plants! Animals! People!',
  'Let’s take care!',
  'We all live here, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Dream the bunny. I miss my family far away. But we all share one home.',
  'Earth is the third planet from the Sun. It’s not too hot and not too cold. Just right!',
  'From space, Earth looks like a shiny blue marble with white swirly clouds.',
  'Most of Earth is covered in water: big, blue oceans!',
  'Air wraps around Earth like a soft blanket. We breathe it, and it keeps us warm.',
  'Deep inside, Earth is super hot, as hot as the outside of the Sun!',
  'Earth spins. When our side faces the Sun, it’s day. When it turns away, it’s night.',
  'Earth is the only planet we know with life: plants, animals and people!',
  'We can take care of Earth by planting trees and picking up litter.',
  'My family lives on Earth too, under the same sky as us. Earth is everybody’s home, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Dream the bunny. Today my ears are floppy, because I miss my family far away. But then I remembered something: we all share one big home. Let’s go and visit it!',
  'Our home is Earth, the third planet from the Sun. It’s not too hot and not too cold, so water can stay wet and runny. Just right for living!',
  'From space, Earth looks like a shiny blue marble with white swirly clouds. Astronauts took a famous photo of it, called the Blue Marble.',
  'About seven-tenths of Earth is covered in water, mostly big, salty oceans. That’s why it looks so blue!',
  'Air wraps around Earth like a soft, invisible blanket. We breathe it, it keeps us warm, and it protects us from the Sun’s strongest rays.',
  'Earth has layers, like a peach. We live on the thin, rocky skin. Deep in the middle, it’s as hot as the outside of the Sun!',
  'Earth spins around once a day, so we get day and night. And it’s a little tipped over, which gives us spring, summer, autumn and winter.',
  'Earth is the only planet we know with life: millions of kinds of plants and animals, and about eight billion people!',
  'We can take care of our home by planting trees, saving water and picking up litter. Earth takes care of us, so we take care of it.',
  'My family is far away, but they live on Earth too, under the same sky, looking at the same Moon. My ears are perking up. Earth is everybody’s home, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Dream the bunny. Today my ears are floppy, because I miss my family far, far away. But then I remembered something that made me feel a little better: no matter how far apart we are, we all share one big home. Let’s go and visit it!',
  'Our home is Earth, the third planet from the Sun. It’s not too close and not too far, so it’s not too hot and not too cold. That means water can stay wet and runny, instead of boiling away or freezing solid. Just right for living!',
  'From space, Earth looks like a shiny blue marble with white swirly clouds and patches of green and brown land. In 1972, astronauts flying to the Moon took a famous photo of the whole Earth, called the Blue Marble.',
  'About seven-tenths of Earth is covered in water, mostly big, salty oceans, where whales sing and turtles swim. That’s why Earth looks so blue! Only a tiny bit of all that water is fresh water that we can drink.',
  'Air wraps around Earth like a soft, invisible blanket, called the atmosphere. We breathe it, it keeps the planet warm, it makes clouds and rain, and it protects us from the Sun’s strongest rays.',
  'Earth has layers, a bit like a peach. We live on the thin, rocky skin, called the crust. Under it is hot, slowly moving rock, and deep in the very middle is a metal core as hot as the outside of the Sun!',
  'Earth spins around once a day, so when our side faces the Sun, it’s day, and when it turns away, it’s night. Earth is also a little tipped over, which gives us spring, summer, autumn and winter as it goes around the Sun.',
  'Earth is the only planet we know with life: millions of kinds of plants, animals, fungi and tiny living things, and about eight billion people! We’ve looked very hard, and so far, we haven’t found anywhere else like it.',
  'We can take care of our home by planting trees, saving water, using less plastic and picking up litter. Earth gives us air, water and food, so we take care of it right back.',
  'My family is far away, but they live on Earth too, under the same sky, looking at the same Moon. When I remember that, my ears perk right up. Earth is everybody’s home, {name}. That makes us all a kind of family.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Dream the bunny. Today my ears are floppy, because I miss my family far, far away. When I feel sad, I try to do something kind. And then I remembered something that made me feel a little better: no matter how far apart we are, we all share one big home. Let’s go and visit it!',
  'Our home is Earth, the third planet from the Sun, about 93 million miles away from it. It’s not too close and not too far, so it’s not too hot and not too cold. That means water can stay wet and runny, instead of boiling away or freezing solid. Scientists call it the “just right” zone.',
  'From space, Earth looks like a shiny blue marble with white swirly clouds and patches of green, brown and snowy white. In 1972, astronauts flying to the Moon looked back and took a famous photo of the whole Earth, called the Blue Marble. It’s one of the most famous pictures ever taken.',
  'About seven-tenths of Earth is covered in water, mostly big, salty oceans, where whales sing and turtles swim. That’s why Earth looks so blue! Only a tiny bit of all that water is fresh water that we can drink, and much of it is frozen in ice.',
  'Air wraps around Earth like a soft, invisible blanket, called the atmosphere. We breathe it, it keeps the planet warm at night, it carries clouds and rain around the world, and it protects us from the Sun’s strongest rays and from little space rocks, which burn up as shooting stars.',
  'Earth has layers, a bit like a peach. We live on the thin, rocky skin, called the crust. Under it is the mantle, hot rock that moves very slowly, and deep in the very middle is a metal core about as hot as the outside of the Sun! Volcanoes give us a peek at that heat.',
  'Earth spins around once a day, so when our side faces the Sun, it’s day, and when it turns away, it’s night. Earth is also a little tipped over, so as it travels around the Sun, first one half and then the other leans toward the Sun, giving us spring, summer, autumn and winter.',
  'Earth is the only planet we know with life: millions of kinds of plants, animals, fungi and tiny living things, from giant blue whales to teeny-tiny bacteria, and about eight billion people! We’ve looked very hard, and so far, we haven’t found anywhere else like it.',
  'We can take care of our home by planting trees, saving water, turning off lights, using less plastic and picking up litter. Earth gives us air to breathe, water to drink and food to eat, so we take care of it right back. Lots of little kind things add up to a big kind thing.',
  'My family is far away, but they live on Earth too, under the same sky, looking at the same Moon and warmed by the same Sun. When I remember that, my ears perk right up. Earth is everybody’s home, {name}. That makes us all a kind of family, doesn’t it?',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Dream the bunny. Today my ears are floppy, because I miss my family far, far away, and the wind keeps blowing in their direction. When I feel sad, I try to do something kind. And then I remembered something that made me feel a little better: no matter how far apart we are, we all share one big home. Let’s go and visit it!',
  'Our home is Earth, the third planet from the Sun, about 93 million miles away from it. It’s not too close and not too far, so it’s not too hot and not too cold. That means water can stay wet and runny, instead of boiling away like on Venus or freezing solid like on faraway Neptune. Scientists call it the “habitable zone,” or the “just right” zone.',
  'From space, Earth looks like a shiny blue marble with white swirly clouds and patches of green, brown and snowy white. In 1972, astronauts on Apollo 17, flying to the Moon, looked back and took a famous photo of the whole round Earth, called the Blue Marble. Many people say it made them feel how small and precious our home is.',
  'About seven-tenths of Earth is covered in water, mostly big, salty oceans, where whales sing and turtles swim, some of them deeper than the tallest mountains are high. That’s why Earth looks so blue! Only a tiny bit of all that water is fresh water that we can drink, and much of that is frozen in ice at the poles.',
  'Air wraps around Earth like a soft, invisible blanket, called the atmosphere. We breathe it, it keeps the planet warm at night, it carries clouds and rain around the world, and it protects us from the Sun’s strongest rays and from little space rocks, which burn up as shooting stars before they reach the ground.',
  'Earth has layers, a bit like a peach. We live on the thin, rocky skin, called the crust, which is cracked into giant pieces that drift about as fast as your fingernails grow. Under it is the mantle, hot rock that moves very slowly, and deep in the very middle is a metal core about as hot as the outside of the Sun! Volcanoes give us a peek at that heat.',
  'Earth spins around once a day, at about a thousand miles an hour at the middle, so when our side faces the Sun, it’s day, and when it turns away, it’s night. Earth is also a little tipped over, so as it travels around the Sun, first one half and then the other leans toward the Sun, giving us spring, summer, autumn and winter.',
  'Earth is the only planet we know with life: millions of kinds of plants, animals, fungi and tiny living things, from giant blue whales to teeny-tiny bacteria, and about eight billion people speaking thousands of languages! Scientists keep searching the sky, and so far, we haven’t found anywhere else quite like it.',
  'We can take care of our home by planting trees, saving water, turning off lights, using less plastic, walking or biking when we can, and picking up litter. Earth gives us air to breathe, water to drink and food to eat, so we take care of it right back. Lots of little kind things, done by lots of people, add up to a big kind thing.',
  'My family is far away, but they live on Earth too, under the same sky, looking at the same Moon and warmed by the same Sun. When I remember that, my ears perk right up. Earth is everybody’s home, {name}, every bunny, every whale and every person. That makes us all a kind of family, doesn’t it? A very big one.',
];

export default {
  id: 'earth-our-blue-home',
  title: 'Earth: Our Blue Home',
  mood: 'daytime',
  genre: 'learnSpace',
  blurb:
    'Dream the bunny misses her family, until she remembers that everyone shares one home. {name} explores Earth with Dream: the just-right planet, a blue marble from space, covered in oceans, wrapped in air, hot in the middle, full of life, and ours to take care of together.',
  lesson:
    'True facts: Earth is the third planet from the Sun, in the “just right” zone where water stays liquid; Apollo 17 photographed the Blue Marble in 1972; oceans cover about seven-tenths of Earth; the atmosphere lets us breathe, keeps us warm and protects us; Earth has a crust, mantle and very hot core; it spins once a day and its tilt gives the seasons; it is the only known planet with life, home to about eight billion people.',
  artStyle:
    'Tender, gentle science picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with an Earth palette: ocean blue, leaf green, cloud white, sandy brown and sunrise pink, with a little leaf-and-wave border. Dream is a soft white bunny with long ears that flop when she is sad and perk up when she is being kind; she narrates from a corner of each page, sometimes holding a watering can. The pages show Earth as a shining blue marble in space, the Sun with Earth in the just-right spot, the Blue Marble photo, oceans with whales and turtles, a soft glowing blanket of air around Earth, Earth cut open like a peach to show its layers and glowing core, Earth spinning and tilted on its path around the Sun with four seasons, many animals, plants and people of the world, children planting trees and picking up litter, and Dream under the Moon. Peaceful.',
  scenes: [
    'Dream the bunny with floppy ears looking at a photo of her family; the child sitting close beside her.',
    'The Sun, a too-hot planet, a too-cold planet, and Earth in the just-right middle, glowing blue and green.',
    'Earth as a shining blue marble with white swirly clouds, seen from space; a little astronaut taking a photo.',
    'Big blue oceans with a whale, a sea turtle and fish; the child waving from a little boat.',
    'A soft, glowing blanket of air wrapped around Earth, with clouds and a shooting star burning up.',
    'Earth cut open like a peach, showing the thin crust, the hot mantle and the glowing core; Dream peeking in.',
    'Earth spinning on a tilted line, half day and half night, with four little seasons on its path around the Sun.',
    'Many animals, plants and people of the world together: a giraffe, a penguin, a tree, children from many places.',
    'Children planting a tree, picking up litter and turning off a tap; Dream watering a seedling.',
    'Dream and the child on a hill under the Moon, Dream’s ears perked up, faraway little lights of other homes below.',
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
      ask: 'A whale and a sea turtle swim past {name}’s little boat. Who should {name} wave to?',
      options: [
        {
          icon: '🐋',
          label: 'The whale',
          line: '{name} waves to the whale. It sprays a happy fountain of water. Whoosh!',
        },
        {
          icon: '🐢',
          label: 'The turtle',
          line: '{name} waves to the turtle. It blinks slowly back. A turtle hello!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} help take care of Earth today: plant a tree, or pick up litter?',
      options: [
        {
          icon: '🌱',
          label: 'Plant a tree',
          line: '{name} plants a little tree, and Dream gives it its first drink of water.',
        },
        {
          icon: '🗑️',
          label: 'Pick up litter',
          line: '{name} picks up litter, and Dream holds the bag. The park sparkles!',
        },
      ],
    },
  ],
  voice: 'tender-lyrical',
  touches: ['talks-to-reader', 'feelings-strategy', 'kind-heroes'],
} satisfies StarterStory;
