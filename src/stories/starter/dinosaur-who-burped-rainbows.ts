import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'The fair! Oh no. No slide.',
  'Gumbo drinks fizzy pop.',
  'BURP! A rainbow!',
  'Hold your breath, Gumbo!',
  'BURP! Dream has stripes!',
  'BURP! Ducks walk on it!',
  'A duck sits on the rainbow!',
  'Whee! Lumi slides!',
  'Rainbows everywhere!',
  'Gumbo hides. Poor Gumbo!',
  'Rumble, rumble. A big one!',
  '“Aim at the hill!” says {name}.',
  'BUUURP! A rainbow slide!',
  'Whee! Everyone slides!',
  'The rainbow glows. Pretty!',
  '“Excuse me!” says Gumbo.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, Lumi, Dream and Gumbo the little dinosaur go to the fair. They want to go on the big slide. But it’s broken, so it’s closed!',
  'Gumbo is thirsty. He gets a drink called Rainbow Fizz. It’s full of fizzy bubbles!',
  'The bubbles make his tummy rumble. BUUURP! A little rainbow comes out of his mouth! Everyone stares.',
  '“Hold your breath!” says {name}. Gumbo tries it. Dream pats his back. It doesn’t help at all!',
  'BURP! Another rainbow lands on Dream’s ears. Now they are striped!',
  'BURP! This rainbow lands over the duck pond, like a bridge. The ducks walk across it!',
  'One duck won’t come down. It likes to sit on the red part. The red part is warm! Quack!',
  'Lumi climbs on a little rainbow. Whee! It is slippery, like a slide!',
  'BURP! BURP! Now there are rainbows all over the fair. There’s one on the mayor’s hat!',
  'Gumbo hides behind a tent. “I spoiled the fair,” he says sadly. “Nobody is mad,” says {name}. “Look!” Everyone is smiling.',
  'Then Gumbo’s tummy makes the BIGGEST rumble yet. “Uh-oh. This one will be huge!”',
  '{name} remembers how Lumi went down the little rainbow, like a slide. “Gumbo! Go up the hill and burp down at the pond!”',
  'BUUUUURP! A giant rainbow goes from the top of the hill to the pond!',
  'Now the fair has a big slide again. It’s a rainbow slide! Everyone slides down. Whee! Splash!',
  'The sun goes down. The rainbow slide glows! “I made that,” says Gumbo.',
  'Now Gumbo says “Excuse me!” when he burps. Even when it’s a rainbow!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name}, Lumi, Dream and Gumbo the little green dinosaur go to the summer fair. But the big slide has a sign: CLOSED. TOO WOBBLY.',
  'Gumbo is very thirsty. At the drink stand, he buys a new kind of soda called Rainbow Fizz. The sign says: EXTRA, EXTRA FIZZY!',
  'Gumbo’s tummy rumbles. Then, BUUURP! Out of his mouth pops a little rainbow. It floats in the air. Everyone stares.',
  '“Hold your breath!” says {name}. Gumbo holds it. Dream pats his back. But his cheeks go rounder and rounder. Uh-oh!',
  '“Oops,” says Gumbo. BURP! Another rainbow lands right on Dream’s ears. Now her ears are striped red, yellow and blue!',
  'BURP! A bigger rainbow lands across the duck pond like a bridge. The ducks look at each other and waddle right over it.',
  'One duck won’t come down. It sits on the red stripe and shuts its eyes. “Red is warm,” says {name}, who has touched it. “Lucky duck!”',
  'Lumi climbs onto a small rainbow to look. Whoops! Lumi slips and slides all the way down. “Whee! It’s slippery!”',
  'Soon there are rainbows everywhere: on the carousel, in the cotton candy, and on top of the mayor’s tall hat. “I can’t stop!” cries Gumbo.',
  'Gumbo hides behind a tent with a paper bag on his head. “I’ve spoiled the fair,” he says. {name} sits down beside him. “Nobody is cross,” says {name}. “Look!”',
  'Then Gumbo’s tummy makes the BIGGEST rumble of all. Rumble, rumble, RUMBLE! “Uh-oh,” he says. “This one is going to be HUGE!”',
  '{name} remembers Lumi sliding down the rainbow. “Gumbo! Climb the hill and point your burp down at the pond!”',
  'Gumbo climbs the hill, takes aim, and BUUUUUURP! A giant rainbow stretches from the top of the hill all the way down to the pond.',
  'It’s a rainbow slide! Everyone at the fair lines up and slides down. Whee! Splash! Even the mayor slides, holding his hat.',
  'The sun goes down, and the giant rainbow starts to glow. “I made that,” says Gumbo softly. They sit on the hill and eat plain, flat toast.',
  'Now Gumbo only drinks Rainbow Fizz on fair day. And he always says “Excuse me!” after every burp, even the rainbow ones.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name}, Lumi, Dream and Gumbo the little green dinosaur go to the summer fair in Puddle Town. But the biggest, best slide has a sign on it: CLOSED. TOO WOBBLY. Everyone sighs.',
  'Gumbo is very, very thirsty. At the drink stand, he finds a brand-new kind of soda called Rainbow Fizz. The sign says: EXTRA, EXTRA, EXTRA FIZZY! DRINK SLOWLY!',
  'Gumbo’s tummy rumbles. It gurgles. Then, BUUURP! Out of his mouth pops a little rainbow. It floats in the air like a ribbon. Everyone at the fair stops and stares.',
  '“Hold your breath!” says {name}. Gumbo holds it. Dream pats his back. Lumi tells him to think about something flat. Gumbo thinks about pancakes. His cheeks go rounder and rounder. Uh-oh!',
  '“Oops,” says Gumbo, turning pink. “Excuse—” BURP! Another rainbow lands right on Dream’s ears. Now her ears are striped red, orange, yellow, green and blue!',
  'BURP! A bigger rainbow lands across the duck pond like a bridge. The ducks look at each other, shrug their wings, and waddle right over it, quack, quack.',
  'One duck won’t come down. It sits on the red stripe and shuts its eyes. The ducks behind it get very cross. “Red is warm,” says {name}, who has touched it. “Lucky duck!”',
  'Lumi climbs onto a small rainbow to see what it feels like. Whoops! Lumi’s paws slip, and Lumi slides all the way down to the grass. “Whee! It’s slippery! Like a slide!”',
  'Soon there are rainbows everywhere: wrapped around the carousel, mixed into the cotton candy, and sitting on top of the mayor’s tall hat. “I can’t stop!” cries Gumbo.',
  'Gumbo hides behind a tent with a paper bag on his head. “I’ve spoiled the fair,” he says. A tiny rainbow leaks out of the bag. {name} sits down beside him. “Nobody is cross,” says {name}. “Look!”',
  'Then Gumbo’s tummy makes the BIGGEST rumble of all. Rumble, rumble, RUMBLE! The ground shakes a little. “Uh-oh,” he says. “Everyone, duck! This one is going to be HUGE!”',
  '{name} remembers Lumi sliding down the little rainbow and has an idea. “Gumbo! Climb to the top of the hill and point your burp down toward the pond!”',
  'Gumbo stomps to the top of the hill, takes careful aim, and BUUUUUURP! A giant rainbow stretches from the top of the hill all the way down to the edge of the pond.',
  'It’s a rainbow slide, the biggest one ever! Everyone at the fair lines up and slides down. Whee! Splash! Even the mayor slides down, holding on to his tall rainbow hat.',
  'The sun goes down, and the giant rainbow starts to glow. “I made that,” says Gumbo softly. The mayor gives him a ribbon that says SLIDE MAKER. They sit on the hill and eat plain, flat toast.',
  'Now Gumbo only drinks Rainbow Fizz on fair day, to make the slide. And he always says “Excuse me!” after every single burp, even the rainbow ones.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name}, Lumi, Dream and Gumbo the little green dinosaur go to the summer fair in Puddle Town. But the biggest, best slide has a sign hanging on it: CLOSED. TOO WOBBLY. Everyone sighs a big sigh.',
  'Gumbo is very, very thirsty. At the drink stand, he finds a brand-new kind of soda called Rainbow Fizz, in a sparkly bottle. The sign says: EXTRA, EXTRA, EXTRA FIZZY! DRINK SLOWLY!',
  'Gumbo’s tummy rumbles. It gurgles. It bubbles. Then, BUUURP! Out of his mouth pops a little rainbow. It floats in the air like a ribbon. Everyone at the fair stops and stares.',
  '“Hold your breath,” says {name}. Gumbo does. “Think of something that isn’t fizzy,” says Lumi. Gumbo thinks about toast. Dream pats him gently on the back, which turns out to be a mistake. Uh-oh.',
  '“Oops,” says Gumbo, turning pink from nose to tail. “Excuse—” BURP! Another rainbow lands right on Dream’s ears. Now her ears are striped red, orange, yellow, green and blue!',
  'BURP! A bigger rainbow lands across the duck pond like a bridge. The ducks look at each other, shrug their wings, and waddle right over it in a neat little line, quack, quack.',
  'One duck stops in the middle and won’t get off. {name} touches the end of the rainbow to see why. The red stripe is as warm as toast! The blue one is nice and cool. “Lucky duck,” says {name}.',
  'Lumi climbs onto a small rainbow to see what it feels like. Whoops! Lumi’s paws slip, and Lumi slides all the way down to the grass. “Whee! It’s slippery! It’s just like a slide!”',
  'Soon there are rainbows everywhere: wrapped around the carousel, mixed into the cotton candy, and sitting right on top of the mayor’s tall hat. “I can’t stop!” cries Gumbo. “I’m so sorry!”',
  'Gumbo hides behind the ticket tent with a paper bag on his head. “I’ve spoiled the fair,” says the bag. {name} sits down next to him. “Have you looked?” They peek around the tent. Nobody is cross.',
  'Then Gumbo’s tummy makes the BIGGEST rumble of all. Rumble, rumble, RUMBLE! The ground shakes a little. “Uh-oh,” he says. “Everyone, duck! This one is going to be HUGE!”',
  '{name} remembers Lumi sliding down the little rainbow, and has a wonderful idea. “Gumbo! Climb to the top of the hill and point your burp down toward the pond!”',
  'Gumbo stomps to the top of the hill, takes a deep breath, takes careful aim, and BUUUUUURP! A giant rainbow stretches from the top of the hill all the way down to the edge of the pond.',
  'It’s a rainbow slide, the biggest one anyone has ever seen! Everyone at the fair lines up and slides down. Whee! Splash! Even the mayor slides down, holding on to his tall rainbow hat.',
  'When the sun goes down, the giant rainbow glows in the dark. The mayor gives Gumbo a ribbon that says SLIDE MAKER. They all sit on the hill to look at it, eating plain toast. “I made that,” he whispers.',
  'Now Gumbo only drinks Rainbow Fizz on fair day, to make the slide for everyone. And he always says “Excuse me!” after every single burp, even the rainbow ones.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name}, Lumi, Dream and Gumbo the little green dinosaur go to the summer fair in Puddle Town. But the biggest, best slide, the one everyone waits all year for, has a sign hanging on it: CLOSED. TOO WOBBLY. Everyone sighs a big sigh.',
  'Gumbo is very, very thirsty after all that walking. At the drink stand, he finds a brand-new kind of soda called Rainbow Fizz, in a sparkly bottle. The sign says: EXTRA, EXTRA, EXTRA FIZZY! DRINK SLOWLY!',
  'Gumbo’s tummy rumbles. It gurgles. It bubbles like a pot of soup. Then, BUUURP! Out of his mouth pops a little rainbow. It floats in the air like a ribbon. Everyone at the fair stops and stares.',
  '“Hold your breath,” says {name}. Gumbo does. “Think of something that isn’t fizzy,” says Lumi. Gumbo thinks about toast. Dream pats him gently on the back, which turns out to be a mistake. His cheeks puff up like two balloons. Uh-oh.',
  '“Oops,” says Gumbo, turning pink from the tip of his nose to the end of his tail. “Excuse—” BURP! Another rainbow lands right on Dream’s ears. Now her ears are striped red, orange, yellow, green and blue!',
  'BURP! A bigger rainbow lands across the duck pond like a bridge. The ducks look at each other, shrug their wings, and waddle right over it in a neat little line, quack, quack, quack.',
  'One duck stops in the middle and won’t get off. {name} touches the end of the rainbow to see why. The red stripe is as warm as toast! The blue one is nice and cool. The green one tickles. “Lucky duck,” says {name}.',
  'Lumi climbs onto a small rainbow to find out what it feels like. Whoops! Lumi’s paws slip, and Lumi slides all the way down to the grass, tail glowing. “Whee! It’s slippery! It’s just like a slide!”',
  'Soon there are rainbows everywhere: wrapped around the carousel, mixed into the cotton candy, and sitting right on top of the mayor’s tall black hat. “I can’t stop!” cries Gumbo. “I’m so, so sorry!”',
  'Gumbo hides behind the ticket tent with a paper bag on his head. “I’ve spoiled the fair,” says the bag. {name} sits down next to him. “Have you looked?” They peek around the tent. Nobody is cross. Everybody is pointing up and smiling.',
  'Then Gumbo’s tummy makes the BIGGEST rumble of all. Rumble, rumble, RUMBLE! The ground shakes a little, and the cups on the drink stand rattle. “Uh-oh,” he says. “Everyone, duck! This one is going to be HUGE!”',
  '{name} remembers Lumi sliding down the little rainbow, and has a wonderful idea. “Gumbo! Don’t worry! Climb to the top of the hill and point your burp down toward the pond!”',
  'Gumbo stomps to the top of the hill, takes a deep breath, takes very careful aim, and BUUUUUURP! A giant rainbow stretches from the top of the hill all the way down to the edge of the pond.',
  'It’s a rainbow slide, the biggest one anyone in Puddle Town has ever seen! Everyone at the fair lines up and slides down. Whee! Splash! Even the mayor slides down, holding on to his tall rainbow hat.',
  'When the sun goes down, the giant rainbow glows in the dark. The mayor gives Gumbo a ribbon that says SLIDE MAKER. They all sit on the hill to look at it, eating plain toast, because Gumbo has had enough bubbles for one day. “I made that,” he whispers.',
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
    'The child, Lumi and Dream trying cures on Gumbo beside the drink stand: Dream patting his back, Lumi holding a glass of water, the child showing him how to hold his breath; Gumbo’s cheeks full.',
    'A rainbow landing on Dream’s ears, now striped.',
    'A rainbow bridge over the duck pond; ducks waddling across.',
    'Three ducks on top of the rainbow bridge holding up traffic, one refusing to leave and sunbathing on the red stripe; the child kneeling on the bank, offering a handful of peas.',
    'Lumi sliding down a small rainbow, grinning.',
    'Rainbows on the carousel, the cotton candy and the mayor’s tall hat.',
    'Gumbo hiding behind the ticket tent, a paper bag on his head with eye holes, tiny rainbows leaking out of the bag; the child and Dream sitting down on either side of him.',
    'Gumbo’s tummy rumbling hugely; everyone ducking.',
    'The child pointing up the hill with a bright idea.',
    'A giant rainbow from the hilltop down to the pond.',
    'Everyone sliding down the rainbow slide, the mayor holding his hat.',
    'Evening at the fair: Gumbo wearing a ribbon that says SLIDE MAKER, sitting on the hill with the child, Lumi and Dream, all eating toast, the giant rainbow glowing softly in the dusk.',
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
      afterPage: 8,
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
