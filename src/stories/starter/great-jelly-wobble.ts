import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A big pink jelly!',
  'For Grandma!',
  'Oops! Sprinkles!',
  'Wobble, wobble!',
  'Boing! Out it goes!',
  'Bigger! Boing!',
  'Bounce, bounce!',
  'Huge jelly!',
  'Not the pond!',
  'Music! It dances!',
  'Party time!',
  'Wobble, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, Lumi and Dream make a big pink jelly. Jelly is a wobbly, sweet treat.',
  'It’s for Grandma’s birthday party! They put it on the table. Wiggle, wiggle!',
  'Dream puts some sprinkles on top. Oops! They are Extra-Bouncy Sprinkles! They make things bounce.',
  'The party music starts. The jelly starts to wobble and dance, all by itself!',
  'Now the jelly is too bouncy. Boing! It bounces off the table and out the window!',
  'It bounces down the street. Boing! Boing! And it gets bigger with every bounce!',
  'The jelly bounces into the park. The kids jump on it, like a trampoline. Wheee!',
  'Boing! It bounces into town. Now the jelly is as big as a bus!',
  'Oh no! It’s bouncing to the duck pond! If the jelly gets wet, it will turn into goo!',
  'An ice cream truck goes by, playing a song. The jelly wobbles to the song! “It loves music!” says {name}.',
  'So {name} has a dance party. The jelly stops to dance. It dances slower and slower. Now it is calm and still.',
  'Now everyone can eat the jelly. Yum! But one little bit still wobbles when Grandma hums. Hee!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name}, Lumi and Dream make a giant pink jelly in a fish-shaped bowl. It’s as big as a pillow.',
  'It’s for Grandma’s birthday party. Everyone claps when it wiggles onto the table.',
  'Oops! Dream sprinkles on Grandpa’s Extra-Bouncy Sprinkles by mistake. They make anything they touch jump and bounce!',
  'The music starts, and the jelly starts to wobble, all by itself! It’s dancing!',
  'Boing! It bounces off the plate, across the table and out the window!',
  'Down the street it goes. Boing! Boing! It gets bigger with every bounce! Those sprinkles are strong!',
  'In the park, kids bounce on it like a trampoline. Wheee!',
  'In the town square, it’s as big as a bus, wobbling the fountain! People stop and stare. “Is that a jelly?”',
  'Oh no! It’s bouncing toward the duck pond. It will melt into goo!',
  'Then the ice cream truck drives by, playing its song. The jelly wobbles in time with it! “It loves music!” says {name}.',
  'So {name} starts a dance party, far away from the pond. The jelly stops to dance, slower and slower, and settles down.',
  'Everyone eats jelly in the square. And one tiny jelly still wobbles when Grandma hums!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Grandma’s birthday, and {name}, Lumi the fox and Dream the bunny are making the biggest jelly ever: bright pink strawberry, in a fish-shaped bowl.',
  'They carry it to the party table very carefully. It wiggles on its plate, shiny and perfect, and everyone says, “Ooooh!” Grandma claps her hands.',
  'Then Dream adds sprinkles on top. But she grabs the wrong jar: Grandpa’s Extra-Bouncy Sprinkles! They fizz and sparkle as they sink in.',
  'Someone turns the music on. And the jelly starts to wobble, all by itself. Wibble, wobble, wibble, wobble, faster and faster!',
  'Boing! It bounces right off the plate. Boing! Across the table, past the cake. BOING! Straight out of the open window!',
  '“After it!” shouts {name}. The jelly bounces down the street, and with every bounce it gets bigger. Boing! As big as a dog. Boing! As big as a car!',
  'In the park, children bounce on it like a giant pink trampoline. A dog bounces too. Even the mail carrier has a go. Wheee!',
  'By the time it reaches the town square, it’s as big as a bus. It wobbles so hard that the fountain sloshes and the pigeons all fly up.',
  'Then it starts bouncing toward the duck pond! “If it falls in,” cries Lumi, “it will melt into goo!” The ducks quack in alarm.',
  'Then {name} notices something. The ice cream truck is playing its song, and the jelly is wobbling exactly in time. “It isn’t running away,” says {name}. “It just loves music!”',
  'So {name} starts a dance party right there in the square. Everyone sings and dances, and the jelly dances too, slower and slower, until it settles down, happy and tired.',
  'The whole party moves to the square, and everyone gets a bowl of jelly. Grandma says it’s her best birthday ever. And one tiny jelly cube still wobbles whenever she hums.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Grandma’s birthday, and {name}, Lumi the fox and Dream the bunny are making the biggest jelly anyone has ever seen: bright pink strawberry, set in a fish-shaped bowl, with a cherry for an eye.',
  'They carry it to the party table very, very carefully. It wiggles gently on its plate, shiny and perfect, and all the guests say, “Ooooh!” Grandma claps her hands and laughs.',
  'Then Dream adds sprinkles on top, to make it extra special. But she grabs the wrong jar from the shelf: Grandpa’s Extra-Bouncy Sprinkles! They fizz and sparkle as they sink right in.',
  'Someone turns the music on for the party. And the jelly starts to wobble, all by itself. Wibble, wobble, wibble, wobble, faster and faster, until the whole table shakes!',
  'Boing! It bounces right off the plate. Boing! Across the table, over the presents, past the cake. BOING! Straight out of the open window and into the street!',
  '“After it!” shouts {name}. The jelly bounces down the street, and with every bounce it gets a little bit bigger. Boing! As big as a dog. Boing! As big as a car. Boing! As big as a garden shed!',
  'In the park, the children think it’s the best thing ever and bounce on it like a giant pink trampoline. A dog bounces too. Even the mail carrier has a go, letters flying. Wheee!',
  'By the time it reaches the town square, it’s as big as a bus. It wobbles so hard that the fountain sloshes over, the café chairs rattle, and all the pigeons fly up at once.',
  'Then it starts bouncing straight toward the duck pond! “If it falls in,” cries Lumi, “it will melt into a giant pink puddle of goo!” The ducks quack in alarm and paddle away.',
  'Then {name} notices something small. The ice cream truck is playing its jingly song, and the jelly is wobbling exactly in time, wibble on the high notes, wobble on the low. “It isn’t running away,” says {name}. “It just loves music!”',
  'So {name} starts a dance party right there in the square. Everyone sings and claps and dances, and the jelly dances too. Then {name} makes the music slower, and slower, until the jelly settles down, happy and tired.',
  'The whole birthday party moves to the square, and everyone in town gets a bowl of jelly. Grandma says it’s her best birthday ever. And one tiny jelly cube on her plate still wobbles whenever she hums.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s Grandma’s birthday, and {name}, Lumi the fox and Dream the bunny have spent all morning making the biggest jelly anyone has ever seen: bright pink strawberry, set in a fish-shaped bowl, with a cherry for an eye and a slice of orange for a fin.',
  'They carry it to the party table very, very carefully, one step at a time, holding their breath. It wiggles gently on its plate, shiny and perfect, and all the guests say, “Ooooh!” Grandma claps her hands and laughs her big, bubbly laugh.',
  'Then Dream decides to add sprinkles on top, to make it extra special. But she grabs the wrong jar from the high shelf: Grandpa’s Extra-Bouncy Sprinkles, the ones with the warning label! They fizz and sparkle as they sink right into the jelly.',
  'Someone turns the music on for the party. And the jelly starts to wobble, all by itself. Wibble, wobble, wibble, wobble, faster and faster, until the plates rattle, the forks jump and the whole table shakes like a washing machine!',
  'Boing! It bounces right off the plate. Boing! Across the table, over the presents, past the birthday cake, which wobbles nervously. BOING! Straight out of the open window and into the street, where a cat watches it go with enormous eyes.',
  '“After it!” shouts {name}, and off they all go. The jelly bounces down the street, and with every single bounce it gets a little bit bigger. Boing! As big as a dog. Boing! As big as a car. Boing! As big as a garden shed, and still growing!',
  'In the park, the children think it’s the best thing that has ever happened and bounce on it like a giant pink trampoline. A dog bounces too, ears flapping. Even the mail carrier has a go, with letters flying everywhere like confetti. Wheee!',
  'By the time it reaches the town square, it’s as big as a double-decker bus. It wobbles so hard that the fountain sloshes over its edges, the café chairs rattle across the cobbles, and all the pigeons fly up at once in a flapping grey cloud.',
  'Then, to everyone’s horror, it starts bouncing straight toward the duck pond! “If it falls in,” cries Lumi, “it will melt into a giant pink puddle of goo!” The ducks quack in alarm and paddle as fast as their little feet can go.',
  'Then {name} notices something small that everyone else has missed. The ice cream truck is playing its jingly song, and the jelly is wobbling exactly in time, wibble on the high notes, wobble on the low ones. “It isn’t running away,” says {name}. “It just loves music! It came looking for more!”',
  'So {name} starts a dance party right there in the middle of the square. Everyone sings and claps and dances, and the giant jelly dances happily along. Then {name} makes the music slower, and slower, and softer, until the jelly settles down in the sunshine, happy and tired.',
  'The whole birthday party moves to the square, and everyone in town gets a bowl of jelly with a spoon. Grandma says it’s the best birthday she has ever had. And one tiny jelly cube on her plate still wobbles, very politely, whenever she hums.',
];

export default {
  id: 'great-jelly-wobble',
  title: 'The Great Jelly Wobble',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'You make the biggest pink jelly ever for Grandma’s birthday. Then Dream adds the wrong sprinkles, the music starts, and the jelly bounces out of the window and grows bigger with every boing!',
  lesson:
    'When something goes wild, look closely at what it really wants: sometimes the answer is just a dance.',
  artStyle:
    'Wildly bouncy, fever-dream comic picture-book art with exaggerated scale and dramatic perspectives: a glossy, translucent pink strawberry jelly shaped like a fish with a cherry eye, rich jiggly highlights and sparkle sprinkles, a birthday party table, the jelly bouncing out of a window and down a street, growing as big as a car, then a bus, children trampolining on it in a park, a town square with a sloshing fountain and flapping pigeons, a nervous duck pond, an ice cream truck, a joyful dance party. Candy pinks, sunny yellows and sky blues. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Hilarious, bright and clear.',
  scenes: [
    'A kitchen: the child, Lumi the orange fox and Dream the white bunny proudly turning out a giant pink fish-shaped jelly.',
    'A birthday party table; the guests saying ooh at the jelly; Grandma clapping.',
    'Dream shaking a jar labelled Extra-Bouncy Sprinkles onto the jelly, the sprinkles fizzing and sparkling.',
    'Music playing; the jelly wobbling wildly on its own; plates and forks jumping.',
    'The jelly bouncing off the plate, over the presents and out of the open window.',
    'The jelly boinging down the street, bigger with every bounce, the friends chasing it.',
    'Children, a dog and the mail carrier trampolining on the giant jelly in the park, letters flying.',
    'A bus-sized jelly in the town square, the fountain sloshing, pigeons flying up.',
    'The giant jelly bouncing toward a duck pond; the ducks quacking in alarm.',
    'The child pointing at the ice cream truck’s music notes; the jelly wobbling in time.',
    'A dance party in the square, the giant jelly dancing slower and slower.',
    'Everyone eating jelly in the square; Grandma smiling; one tiny jelly cube wobbling on her plate.',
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
      ask: 'How should {name} chase the bouncing jelly: on a scooter, or on Grandpa’s squeaky tricycle?',
      options: [
        {
          icon: '🛴',
          label: 'A scooter',
          line: '{name} zooms after it on a scooter, whooshing round the corners.',
        },
        {
          icon: '🚲',
          label: 'Grandpa’s tricycle',
          line: '{name} pedals Grandpa’s tricycle. Squeak, squeak, squeak! The jelly seems to giggle.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} play for the jelly: a jumpy, bouncy song, or a twirly, swirly waltz?',
      options: [
        {
          icon: '🎶',
          label: 'A bouncy song',
          line: '{name} plays a jumpy song, and the jelly does its very best bounces.',
        },
        {
          icon: '💃',
          label: 'A twirly waltz',
          line: '{name} plays a waltz, and the jelly twirls round and round like a pink ballerina.',
        },
      ],
    },
  ],
} satisfies StarterStory;
