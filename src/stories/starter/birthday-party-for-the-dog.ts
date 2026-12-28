import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Waffles is three!',
  'A party! Woof!',
  'Sausage candles!',
  'Biscuit flags!',
  'Pin the tail? Hiss!',
  'Bubbles! Snap, snap!',
  'Too loud. Hide!',
  '{name} lies down.',
  'A floor party. Shh.',
  'Belly rubs!',
  'Crunch! The flags!',
  'Happy birthday, Waffles!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“Mum, when is Waffles’ birthday?” asks {name}. Waffles is their dog. “It’s today!” says Mum. “He’s three!”',
  '“He needs a party!” says {name}. “But he’s a dog,” says Mum. “He won’t know what it is.” “He will now!” says {name}.',
  'They make a cake that dogs can eat. It’s orange and mushy. It has sausages on top for candles!',
  '{name} puts dog biscuits on a long string and hangs them up. How pretty!',
  'It’s time for a game. {name} wants to pin a tail on the cat! But Madam Biscotti the cat says no. Hiss! She jumps up on the fridge.',
  'Next, they make lots of bubbles! Waffles jumps at them. He spins around and bumps into a chair!',
  'Now everyone sings! They’re so loud! Waffles doesn’t like loud sounds. He hides under the table.',
  'Oh no! {name} lies down on the floor to look at him. Thump, thump! His tail is wagging! He likes it when {name} is down there with him.',
  '“Let’s have the party on the floor!” whispers {name}. So everyone lies down on the floor. Now they sing very softly.',
  'Waffles comes out. He rolls over so they can rub his belly. Happy birthday, Waffles!',
  'Then Waffles sees the dog biscuits on the string. Jump! Crunch, crunch, crunch! He eats them all!',
  'Waffles falls asleep in his party hat. He’s the happiest dog ever! Madam Biscotti looks down from the fridge. Will she want a party too?',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Mum, when is Waffles’ birthday?” Mum looks at the calendar. “Oh! Today, actually. He’s three.” “THREE? And no party?” On the floor, Waffles snores.',
  '“Waffles needs a party,” says {name}. “With cake and games and hats.” “He’s a dog,” says Mum. “He won’t know.” “He will now.”',
  'Into the tin it goes, all orange and mushy. On top, three sausages stand up for candles. “That’s… a cake,” says Mum.',
  'Next, decorations. {name} threads dog biscuits onto string and hangs them across the kitchen. Biscuit bunting!',
  'First game: pin the tail on the cat. Madam Biscotti the cat does not agree. She jumps on top of the fridge. Hiss.',
  'Then the bubble machine! Bubbles everywhere! Waffles snaps at them, spins in circles and crashes into a chair.',
  'Everyone joins in, very loudly, with a saucepan drum. Waffles’ ears go flat. He hides under the table.',
  '{name} lies down on the floor to look at him. Thump, thump. Waffles’ tail wags. He likes {name} down low.',
  '“I know,” whispers {name}. “A floor party.” Everyone lies down on the kitchen floor. Quiet singing. Gentle hands.',
  'Waffles creeps out, licks {name}’s nose and rolls over. Belly rubs for the birthday dog! He eats one sausage candle.',
  'Then Waffles spots the biscuit bunting. One big jump, and he eats the decorations. Crunch, crunch, crunch!',
  'Waffles falls asleep in a party hat, the happiest dog ever. On the fridge, Madam Biscotti flicks her tail. “When’s YOUR birthday?” asks Mum.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“Mum, when is Waffles’ birthday?” Mum looks at the calendar on the fridge. “Oh! Today, actually. He’s three.” {name} gasps. “THREE? And nobody’s planned a party?” Waffles, flat on the cool kitchen floor as usual, snores.',
  '“Waffles needs a party,” says {name}. “With cake and games and party hats.” “He’s a dog,” says Mum. “He won’t know it’s his birthday.” “He will now.”',
  'Into the cake tin it goes, all orange and mushy. On top, three sausages stand up straight for candles. Mum tilts her head. “That’s… definitely a cake.”',
  'Next, decorations. {name} threads dog biscuits onto a long string and hangs them across the kitchen like flags. Biscuit bunting! Waffles stares at it, drooling.',
  'First game: pin the tail on the cat. Madam Biscotti, who is a very serious cat, does not agree. She leaps on top of the fridge. Hiss.',
  'So, the bubble machine! Bubbles pour out everywhere. Waffles snaps at them, spins in circles, skids on the floor and crashes into a chair. Bonk.',
  'Everyone joins in, very, very loudly, with a saucepan drum. Waffles’ ears go flat. He creeps under the table and won’t come out.',
  '{name} lies down flat on the floor to look at him. Thump, thump, thump. Waffles’ tail wags on the tiles. He likes {name} down low, close and quiet.',
  '“I know,” whispers {name}. “A floor party.” Everyone lies down on the kitchen floor. They sing Happy Birthday again, this time very softly.',
  'Waffles creeps out, licks {name}’s nose and rolls onto his back. Belly rubs for the birthday dog! He gently takes one sausage candle. Then another.',
  'Then Waffles spots the biscuit bunting. One enormous jump, and down it comes. He eats every single decoration. Crunch, crunch, crunch!',
  'Waffles falls asleep in a party hat, the happiest dog in the world. On the fridge, Madam Biscotti flicks her tail. “And when’s YOUR birthday?” asks Mum.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“Mum, when is Waffles’ birthday?” Mum looks at the calendar on the fridge and squints. “Oh! Today, actually. He’s three.” {name} gasps. “THREE? And nobody has planned a party?” Waffles, flat on the cool kitchen floor where he naps all day, snores.',
  '“Waffles needs a party,” says {name}. “With cake and games and party hats and singing.” “He’s a dog,” says Mum. “He won’t even know it’s his birthday.” “He will now.”',
  'Into the cake tin it goes, all orange and mushy and smooshed flat with a spoon. On top, three sausages stand up straight for candles. Mum tilts her head. “That’s… definitely a cake.”',
  'Next, decorations. {name} threads dog biscuits onto a long string and hangs them across the kitchen like little flags. Biscuit bunting! Waffles stares up at it, drooling onto the tiles.',
  'First game: pin the tail on the cat. Madam Biscotti, who is a very serious cat with very serious whiskers, does not agree. She leaps on top of the fridge. Hiss.',
  'So, the bubble machine! Bubbles pour out everywhere. Waffles snaps at them, spins in circles, skids across the floor and crashes into a chair. Bonk. Then he does it all again.',
  'Everyone joins in, very, very loudly, with a saucepan drum and a party blower. Waffles’ ears go flat. He creeps under the table and won’t come out at all.',
  '{name} lies down flat on the floor to see him better. Thump, thump, thump. Waffles’ tail wags on the tiles. He likes {name} down low, close and quiet, like a nap buddy.',
  '“I know,” whispers {name}. “A floor party.” Everyone lies down on the kitchen floor, even Mum. They sing Happy Birthday again, this time so softly it’s almost a hum.',
  'Waffles creeps out, licks {name}’s nose and rolls onto his back. Belly rubs for the birthday dog! He gently takes one sausage candle. Then another. Then, very politely, the third.',
  'Then Waffles spots the biscuit bunting. One enormous jump, and down it comes. He eats every single decoration, one biscuit at a time. Crunch, crunch, crunch, crunch!',
  'Waffles falls asleep in a party hat, the happiest dog in the whole world. On top of the fridge, Madam Biscotti flicks her tail. “And when’s YOUR birthday?” asks Mum. Silence.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  '“Mum, when is Waffles’ birthday?” Mum looks at the calendar on the fridge and squints at the tiny writing. “Oh! Today, actually. He’s three.” {name} gasps. “THREE? And nobody has planned a party? Not even a little one?” Waffles, flat on the cool kitchen floor where he naps nearly all day, snores.',
  '“Waffles needs a party,” says {name}. “With cake and games and party hats and singing.” “He’s a dog, love,” says Mum. “He won’t even know it’s his birthday.” {name} folds both arms. “He will now.”',
  'Into the cake tin it goes, all orange and mushy and smooshed flat with the back of a spoon. On top, three sausages stand up straight for candles. Mum tilts her head. “That’s… definitely a cake. Of some kind.”',
  'Next, decorations. {name} threads dog biscuits onto a long string and hangs them right across the kitchen like little flags. Biscuit bunting! Waffles sits underneath and stares up at it, drooling onto the tiles.',
  'First game: pin the tail on the cat. Madam Biscotti, who is a very serious cat with very serious whiskers, does not agree with this game at all. She leaps on top of the fridge. Hiss. Game cancelled.',
  'So, the bubble machine! Bubbles pour out everywhere, big ones and tiny ones. Waffles snaps at them, spins in circles, skids across the floor and crashes into a chair. Bonk. Then he gets up and does it all again.',
  'Everyone joins in, very, very loudly, with a saucepan drum and a squeaky party blower. Waffles’ ears go flat against his head. He creeps under the table, curls up small and won’t come out at all.',
  '{name} lies down flat on the cool floor to see him better. Thump, thump, thump. Waffles’ tail wags on the tiles. {name} notices something: he likes {name} down low, close and quiet, like a nap buddy, not up high and loud.',
  '“I know,” whispers {name}. “A floor party.” Everyone lies down on the kitchen floor, even Mum, even the party hats. They sing Happy Birthday again, this time so softly that it’s almost a hum.',
  'Waffles creeps out, licks {name}’s nose and rolls onto his back with his paws in the air. Belly rubs for the birthday dog! He gently takes one sausage candle. Then another. Then, very politely, the third.',
  'Then Waffles spots the biscuit bunting swinging above him. One enormous jump, and down it comes. He eats every single decoration, one biscuit at a time, tail going like a windmill. Crunch, crunch, crunch, crunch!',
  'Waffles falls asleep in a lopsided party hat, the happiest dog in the whole wide world. On top of the fridge, Madam Biscotti flicks her tail. “And when’s YOUR birthday?” asks Mum. The cat says nothing. Not a single word.',
];

export default {
  id: 'birthday-party-for-the-dog',
  title: 'The Birthday Party for the Dog',
  mood: 'daytime',
  genre: 'funny',
  voice: 'family-talk',
  touches: ['big-little-moments', 'silly-food'],
  blurb:
    'Waffles the dog is three today, and nobody planned a party! {name} makes a sausage-candle cake and biscuit bunting, but the loud party is too much for the birthday dog. What does Waffles really want?',
  lesson: 'The best present is the one the other person really wants.',
  artStyle:
    'Bright, scribbly colored-pencil and marker art on white paper, like a kid’s birthday card come to life, with bold outlines and lots of busy little details: a cheerful kitchen with checkered tiles, a calendar on the fridge, a mushy orange dog cake with three upright sausage candles, a string of bone-shaped biscuits strung across the room, a whirring bubble machine. Waffles is a scruffy, sandy-brown mutt with one floppy ear and one up, a wagging stumpy tail and a lopsided paper party hat; Madam Biscotti is a sleek, very unimpressed grey cat with long whiskers, always watching from the top of the fridge; Mum has a messy bun and a dry little smile. Palette of party orange, bubblegum pink, sky blue and biscuit brown. Loud and funny, then soft and cozy.',
  scenes: [
    'The child pointing at the fridge calendar in shock; Waffles wagging.',
    'The child with a party plan; Mum raising one eyebrow.',
    'An orange dog cake with three sausage candles.',
    'Biscuit bunting strung across the kitchen; Waffles drooling below.',
    'Madam Biscotti leaping onto the fridge away from a paper tail.',
    'Bubbles everywhere; Waffles spinning and crashing into a chair.',
    'Everyone singing loudly with a saucepan; Waffles hiding under the table.',
    'The child lying flat on the floor, face to face with Waffles.',
    'The whole family lying on the kitchen floor, singing softly.',
    'Waffles on his back getting belly rubs, a sausage in his mouth.',
    'Waffles leaping to munch the biscuit bunting.',
    'Waffles asleep in a party hat; Madam Biscotti on the fridge, unimpressed.',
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
      ask: 'What should {name} make the dog cake from: sweet potato, or carrots?',
      options: [
        {
          icon: '🍠',
          label: 'Sweet potato',
          line: '{name} mashes up soft sweet potato for the cake.',
        },
        {
          icon: '🥕',
          label: 'Carrots',
          line: '{name} mashes up soft carrots for the cake.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} sing Happy Birthday to Waffles: like a trumpet, or in barks?',
      options: [
        {
          icon: '🎺',
          label: 'Like a trumpet',
          line: '{name} sings like a trumpet: HAP-PY BIRTH-DAY!',
        },
        {
          icon: '🐶',
          label: 'In barks',
          line: '{name} sings in barks: WOOF-WOOF WOOF-WOOF!',
        },
      ],
    },
  ],
} satisfies StarterStory;
