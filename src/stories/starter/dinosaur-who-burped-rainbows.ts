import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'The fair! Oh no. No slide.',
  'Gumbo drinks fizzy pop.',
  'BURP! A rainbow!',
  'BURP! Dream has stripes!',
  'BURP! Ducks walk on it!',
  'Whee! Lumi slides!',
  'Rainbows everywhere!',
  'Rumble, rumble. A big one!',
  '“Aim at the hill!” says {name}.',
  'BUUURP! A rainbow slide!',
  'Whee! Everyone slides!',
  '“Excuse me!” says Gumbo.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, Lumi, Dream and Gumbo the little dinosaur go to the fair. But the big slide is closed!',
  'Gumbo is thirsty. He buys a bottle of Rainbow Fizz. “Extra fizzy!” says the sign.',
  'His tummy rumbles. BUUURP! Out pops a little rainbow. Everyone stares.',
  'BURP! Another rainbow lands on Dream’s ears. Now they are striped!',
  'BURP! A rainbow lands over the duck pond. The ducks walk across it!',
  'Lumi climbs on a little rainbow. Whee! It is slippery, like a slide!',
  'Rainbows everywhere! On the carousel, on the cotton candy, on the mayor’s hat!',
  'Gumbo’s tummy makes the BIGGEST rumble yet. “This one will be huge!”',
  '{name} remembers Lumi sliding. “Gumbo! Point it at the hill!”',
  'BUUUUURP! A giant rainbow goes from the top of the hill to the pond!',
  'It is a rainbow slide! Everyone slides down. Whee! Splash!',
  'Now Gumbo says “Excuse me!” after every burp. Even the rainbow ones.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name}, Lumi, Dream and Gumbo the little green dinosaur go to the summer fair. But the big slide has a sign: CLOSED. TOO WOBBLY.',
  'Gumbo is very thirsty. At the drink stand, he buys a new kind of soda called Rainbow Fizz. The sign says: EXTRA, EXTRA FIZZY!',
  'Gumbo’s tummy rumbles. Then, BUUURP! Out of his mouth pops a little rainbow. It floats in the air. Everyone stares.',
  '“Oops,” says Gumbo. BURP! Another rainbow lands right on Dream’s ears. Now her ears are striped red, yellow and blue!',
  'BURP! A bigger rainbow lands across the duck pond like a bridge. The ducks look at each other and waddle right over it.',
  'Lumi climbs onto a small rainbow to look. Whoops! Lumi slips and slides all the way down. “Whee! It’s slippery!”',
  'Soon there are rainbows everywhere: on the carousel, in the cotton candy, and on top of the mayor’s tall hat. “I can’t stop!” cries Gumbo.',
  'Then Gumbo’s tummy makes the BIGGEST rumble of all. Rumble, rumble, RUMBLE! “Uh-oh,” he says. “This one is going to be HUGE!”',
  '{name} remembers Lumi sliding down the rainbow. “Gumbo! Climb the hill and point your burp down at the pond!”',
  'Gumbo climbs the hill, takes aim, and BUUUUUURP! A giant rainbow stretches from the top of the hill all the way down to the pond.',
  'It’s a rainbow slide! Everyone at the fair lines up and slides down. Whee! Splash! Even the mayor slides, holding his hat.',
  'Now Gumbo only drinks Rainbow Fizz on fair day. And he always says “Excuse me!” after every burp, even the rainbow ones.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name}, Lumi, Dream and Gumbo the little green dinosaur go to the summer fair in Puddle Town. But the biggest, best slide has a sign on it: CLOSED. TOO WOBBLY. Everyone sighs.',
  'Gumbo is very, very thirsty. At the drink stand, he finds a brand-new kind of soda called Rainbow Fizz. The sign says: EXTRA, EXTRA, EXTRA FIZZY! DRINK SLOWLY!',
  'Gumbo’s tummy rumbles. It gurgles. Then, BUUURP! Out of his mouth pops a little rainbow. It floats in the air like a ribbon. Everyone at the fair stops and stares.',
  '“Oops,” says Gumbo, turning pink. “Excuse—” BURP! Another rainbow lands right on Dream’s ears. Now her ears are striped red, orange, yellow, green and blue!',
  'BURP! A bigger rainbow lands across the duck pond like a bridge. The ducks look at each other, shrug their wings, and waddle right over it, quack, quack.',
  'Lumi climbs onto a small rainbow to see what it feels like. Whoops! Lumi’s paws slip, and Lumi slides all the way down to the grass. “Whee! It’s slippery! Like a slide!”',
  'Soon there are rainbows everywhere: wrapped around the carousel, mixed into the cotton candy, and sitting on top of the mayor’s tall hat. “I can’t stop!” cries Gumbo.',
  'Then Gumbo’s tummy makes the BIGGEST rumble of all. Rumble, rumble, RUMBLE! The ground shakes a little. “Uh-oh,” he says. “Everyone, duck! This one is going to be HUGE!”',
  '{name} remembers Lumi sliding down the little rainbow and has an idea. “Gumbo! Climb to the top of the hill and point your burp down toward the pond!”',
  'Gumbo stomps to the top of the hill, takes careful aim, and BUUUUUURP! A giant rainbow stretches from the top of the hill all the way down to the edge of the pond.',
  'It’s a rainbow slide, the biggest one ever! Everyone at the fair lines up and slides down. Whee! Splash! Even the mayor slides down, holding on to his tall rainbow hat.',
  'Now Gumbo only drinks Rainbow Fizz on fair day, to make the slide. And he always says “Excuse me!” after every single burp, even the rainbow ones.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name}, Lumi, Dream and Gumbo the little green dinosaur go to the summer fair in Puddle Town. But the biggest, best slide has a sign hanging on it: CLOSED. TOO WOBBLY. Everyone sighs a big sigh.',
  'Gumbo is very, very thirsty. At the drink stand, he finds a brand-new kind of soda called Rainbow Fizz, in a sparkly bottle. The sign says: EXTRA, EXTRA, EXTRA FIZZY! DRINK SLOWLY!',
  'Gumbo’s tummy rumbles. It gurgles. It bubbles. Then, BUUURP! Out of his mouth pops a little rainbow. It floats in the air like a ribbon. Everyone at the fair stops and stares.',
  '“Oops,” says Gumbo, turning pink from nose to tail. “Excuse—” BURP! Another rainbow lands right on Dream’s ears. Now her ears are striped red, orange, yellow, green and blue!',
  'BURP! A bigger rainbow lands across the duck pond like a bridge. The ducks look at each other, shrug their wings, and waddle right over it in a neat little line, quack, quack.',
  'Lumi climbs onto a small rainbow to see what it feels like. Whoops! Lumi’s paws slip, and Lumi slides all the way down to the grass. “Whee! It’s slippery! It’s just like a slide!”',
  'Soon there are rainbows everywhere: wrapped around the carousel, mixed into the cotton candy, and sitting right on top of the mayor’s tall hat. “I can’t stop!” cries Gumbo. “I’m so sorry!”',
  'Then Gumbo’s tummy makes the BIGGEST rumble of all. Rumble, rumble, RUMBLE! The ground shakes a little. “Uh-oh,” he says. “Everyone, duck! This one is going to be HUGE!”',
  '{name} remembers Lumi sliding down the little rainbow, and has a wonderful idea. “Gumbo! Climb to the top of the hill and point your burp down toward the pond!”',
  'Gumbo stomps to the top of the hill, takes a deep breath, takes careful aim, and BUUUUUURP! A giant rainbow stretches from the top of the hill all the way down to the edge of the pond.',
  'It’s a rainbow slide, the biggest one anyone has ever seen! Everyone at the fair lines up and slides down. Whee! Splash! Even the mayor slides down, holding on to his tall rainbow hat.',
  'Now Gumbo only drinks Rainbow Fizz on fair day, to make the slide for everyone. And he always says “Excuse me!” after every single burp, even the rainbow ones.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name}, Lumi, Dream and Gumbo the little green dinosaur go to the summer fair in Puddle Town. But the biggest, best slide, the one everyone waits all year for, has a sign hanging on it: CLOSED. TOO WOBBLY. Everyone sighs a big sigh.',
  'Gumbo is very, very thirsty after all that walking. At the drink stand, he finds a brand-new kind of soda called Rainbow Fizz, in a sparkly bottle. The sign says: EXTRA, EXTRA, EXTRA FIZZY! DRINK SLOWLY!',
  'Gumbo’s tummy rumbles. It gurgles. It bubbles like a pot of soup. Then, BUUURP! Out of his mouth pops a little rainbow. It floats in the air like a ribbon. Everyone at the fair stops and stares.',
  '“Oops,” says Gumbo, turning pink from the tip of his nose to the end of his tail. “Excuse—” BURP! Another rainbow lands right on Dream’s ears. Now her ears are striped red, orange, yellow, green and blue!',
  'BURP! A bigger rainbow lands across the duck pond like a bridge. The ducks look at each other, shrug their wings, and waddle right over it in a neat little line, quack, quack, quack.',
  'Lumi climbs onto a small rainbow to find out what it feels like. Whoops! Lumi’s paws slip, and Lumi slides all the way down to the grass, tail glowing. “Whee! It’s slippery! It’s just like a slide!”',
  'Soon there are rainbows everywhere: wrapped around the carousel, mixed into the cotton candy, and sitting right on top of the mayor’s tall black hat. “I can’t stop!” cries Gumbo. “I’m so, so sorry!”',
  'Then Gumbo’s tummy makes the BIGGEST rumble of all. Rumble, rumble, RUMBLE! The ground shakes a little, and the cups on the drink stand rattle. “Uh-oh,” he says. “Everyone, duck! This one is going to be HUGE!”',
  '{name} remembers Lumi sliding down the little rainbow, and has a wonderful idea. “Gumbo! Don’t worry! Climb to the top of the hill and point your burp down toward the pond!”',
  'Gumbo stomps to the top of the hill, takes a deep breath, takes very careful aim, and BUUUUUURP! A giant rainbow stretches from the top of the hill all the way down to the edge of the pond.',
  'It’s a rainbow slide, the biggest one anyone in Puddle Town has ever seen! Everyone at the fair lines up and slides down. Whee! Splash! Even the mayor slides down, holding on to his tall rainbow hat.',
  'Now Gumbo only drinks Rainbow Fizz on fair day, to make the slide for everyone. And he always says “Excuse me!” after every single burp, even the rainbow ones, and especially the giant ones.',
];

export default {
  id: 'dinosaur-who-burped-rainbows',
  title: 'The Dinosaur Who Burped Rainbows',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'Gumbo the little dinosaur drinks a whole bottle of Rainbow Fizz at the fair, and every burp makes a rainbow. Then the biggest burp of all is coming, and {name} has an idea.',
  lesson:
    'Accidents happen; say “excuse me,” and sometimes a mistake can turn into something wonderful for everyone.',
  artStyle:
    'Bright, playful picture-book art in glowing gouache with a soft galaxy shimmer: a little round green dinosaur with stubby arms, a summer fair with a carousel, cotton candy, a drink stand and a duck pond on a grassy hill, glossy solid rainbows floating like ribbons and bridges, funny and warm. Lumi is a small orange fox with a softly glowing tail; Dream a white bunny with a pink nose.',
  scenes: [
    'The child, Lumi, Dream and Gumbo the green dinosaur at the summer fair; a big slide with a CLOSED sign.',
    'Gumbo at the drink stand holding a sparkly bottle of Rainbow Fizz.',
    'BURP! A little rainbow floating out of Gumbo’s mouth; everyone staring.',
    'A rainbow landing on Dream’s ears, now striped.',
    'A rainbow bridge over the duck pond; ducks waddling across.',
    'Lumi sliding down a small rainbow, grinning.',
    'Rainbows on the carousel, the cotton candy and the mayor’s tall hat.',
    'Gumbo’s tummy rumbling hugely; everyone ducking.',
    'The child pointing up the hill with a bright idea.',
    'A giant rainbow from the hilltop down to the pond.',
    'Everyone sliding down the rainbow slide, the mayor holding his hat.',
    'Gumbo saying “Excuse me!” with a tiny rainbow puff.',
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
      ask: 'How should {name} tell Gumbo to drink his Rainbow Fizz: tiny sips, or one big gulp?',
      options: [
        {
          icon: '🥤',
          label: 'Tiny sips',
          line: 'Gumbo takes a tiny sip. Then another. Then another, until the whole bottle is gone!',
        },
        {
          icon: '💦',
          label: 'Big gulp',
          line: 'Glug, glug, glug! Gumbo drinks the whole bottle in one big gulp!',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} do: slide down the rainbow too, or catch Lumi at the bottom?',
      options: [
        {
          icon: '🌈',
          label: 'Slide too',
          line: '{name} slides down too. Whee! But more rainbows are coming…',
        },
        {
          icon: '🙌',
          label: 'Catch Lumi',
          line: '{name} catches Lumi at the bottom. Phew! But more rainbows are coming…',
        },
      ],
    },
  ],
} satisfies StarterStory;
