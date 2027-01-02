import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A hot day. Picnic time!',
  'Look! An ice cream meteor!',
  'Drip! Splat! Sprinkles!',
  'It’s coming closer!',
  'Push! Blow! Uh-oh.',
  'Slippy, sticky, oh no!',
  '{name} sees a giant cone!',
  'Lift! Bounce! Steer!',
  'SPLOP! In the cone!',
  'Hooray! Saved!',
  'Eat it up! Brain freeze!',
  'A jelly meteor? Bowls!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s a very hot day. Hero {name} and the superheroes are having a picnic in the park.',
  'Nova the cat looks up at the sky. “A meteor is coming! That’s a big ball from space. And this one is made of ice cream!”',
  'The sun is hot, so the ice cream starts to melt. Drip! Splat! Chocolate falls on the ducks.',
  '“It’s so big!” says Nova. “If it lands, our town will be covered in ice cream!”',
  'Luna the wolf pup tries to push it away. She slips! Lumi the fox tries to blow it away. It just spins.',
  'Now everything is sticky. All the heroes are slipping and sliding. And the ice cream is almost here!',
  'Then {name} sees the ice cream truck. There’s a giant cone on top of it. “We can catch the ice cream in that!”',
  'Luna is strong, so she holds up the giant cone. Dream the bunny jumps up high and pushes the ice cream until it’s right above the cone.',
  'SPLOP! The giant ball of ice cream lands right in the cone. They caught it!',
  'The town is safe! Everyone cheers for the heroes. Even the chocolate ducks say, “Quack!”',
  'Then everyone gets a spoon, and they eat it all up. They eat too fast! “Brrr! My head is cold!”',
  'The next day, Nova looks up again. “Now a giant ball of jelly is coming!” “Get the bowls!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s the hottest day of the year in Star City. Hero {name}, Lumi, Dream, Nova and Luna are having a picnic in the park.',
  'Nova peeks through her telescope. “Uh-oh. A giant meteor is coming! That’s a big ball from space. And it’s made of… ice cream?”',
  'The day is so hot that the meteor is melting as it zooms closer. Drip! Splat! Sprinkles rain down, and the ducks get covered in chocolate.',
  'Nova does some sums. “If it lands, it will turn the whole town into one giant milkshake!”',
  'Luna tries to push it away but slips on a sprinkle. Lumi tries to blow it away, but it just spins faster.',
  'Now everything is sticky. Heroes are sliding, the mayor’s hat is full of mint chip, and the meteor is almost here!',
  'Then {name} spots something on the ice cream van: a giant plastic cone on the roof. “We can catch it!”',
  'Luna lifts the giant cone. Nova shouts where to hold it. Dream bounces high and nudges the meteor with a wafer.',
  'SPLOP! The ice cream meteor lands right in the giant cone, and the cherry lands on Luna’s nose.',
  'The town is saved! Everybody cheers for the superheroes, even the chocolate-covered ducks.',
  'Then everyone gets a spoon and eats the meteor up. Too fast! “Brain freeze!” everyone yells at once.',
  'The next day, Nova spots another meteor. It’s made of jelly. Everybody shouts, “Get the bowls!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s the hottest day of the year in Star City. Hero {name}, Lumi the fox, Dream the bunny, Nova the cat and Luna the wolf pup are off duty, having a picnic in the park with their capes folded up.',
  'Nova peeks through her pocket telescope and drops her sandwich. “Uh-oh. A giant meteor is heading straight for town! And it’s made of… ice cream? Strawberry, chocolate and mint, with a cherry on top!”',
  'It’s so hot that the meteor is melting as it zooms closer. Drip! Splat! Splodge! Rainbow sprinkles rain down on the park, and the ducks in the pond are covered in chocolate.',
  'Nova does some quick sums on her paw. “If that meteor lands, it will turn the whole of Star City into one enormous, sticky milkshake!”',
  'Luna leaps up to push it away, but slips on a sprinkle and lands on her tail. Lumi blows and blows to blow it off course, but that only makes it spin faster, flinging even more sprinkles.',
  'Now everything is sticky. Heroes are sliding on puddles of strawberry, the mayor’s hat is full of mint chip, and the meteor is getting bigger and bigger in the sky. It’s almost here!',
  'Then {name} notices something small. On the roof of the ice cream van is a giant plastic cone, the shop sign. “That’s it! We don’t have to stop the meteor. We just have to catch it!”',
  'So everybody works together. Luna lifts the giant cone high over her head. Nova shouts, “Left a bit! Right a bit!” Dream bounces up on the bouncy castle and nudges the meteor into place with a wafer.',
  'SPLOP! The ice cream meteor lands perfectly in the giant cone, wobbles, and stays put. The cherry bounces off the top and lands right on Luna’s nose.',
  'The town is saved! Everybody cheers for the superheroes, even the chocolate-covered ducks, who quack very loudly.',
  'Then the whole town gets a spoon and digs in. Everyone eats much too fast, and at the very same moment, everyone yells, “BRAIN FREEZE!”',
  'The next morning, Nova peeks through her telescope again. Another meteor is coming. This one is green, wobbly and made of jelly. Everybody shouts, “Get the bowls!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s the hottest day of the year in Star City. Hero {name}, Lumi the fox, Dream the bunny, Nova the cat and Luna the wolf pup are off duty, having a picnic in the park with their capes folded up beside the lemonade.',
  'Nova peeks through her pocket telescope and drops her sandwich. “Uh-oh. A giant meteor is heading straight for town! And it’s made of… ice cream? Strawberry, chocolate and mint, with a cherry on top!”',
  'It’s so hot that the meteor is melting as it zooms closer. Drip! Splat! Splodge! Rainbow sprinkles rain down on the park, and the ducks in the pond are covered in chocolate from beak to tail.',
  'Nova does some quick sums on her paw. “If that meteor lands, it will turn the whole of Star City into one enormous, sticky milkshake! With us in it!”',
  'Luna leaps up to push it away, but slips on a sprinkle and lands on her tail. Lumi blows and blows to blow it off course, but that only makes it spin faster, flinging even more sprinkles everywhere.',
  'Now everything is sticky. Heroes are sliding on puddles of strawberry, the mayor’s hat is full of mint chip, a dog is wearing a waffle, and the meteor is getting bigger and bigger in the sky. It’s almost here!',
  'Then {name} notices something small. On the roof of the ice cream van is a giant plastic cone, the shop’s sign. “That’s it! We don’t have to stop the meteor. We just have to catch it!”',
  'So everybody works together. Luna lifts the giant cone high over her head. Nova shouts, “Left a bit! Right a bit! Stop!” Dream bounces up on the bouncy castle and nudges the meteor into place with a long wafer.',
  'SPLOP! The ice cream meteor lands perfectly in the giant cone, wobbles once, twice, and stays put. The cherry bounces off the top and lands right on Luna’s nose. Boing.',
  'The town is saved! Everybody cheers for the superheroes, even the chocolate-covered ducks, who quack very loudly and a little bit stickily.',
  'Then the whole town gets a spoon and digs in. Everyone eats much too fast, and at the very same moment, everyone holds their head and yells, “BRAIN FREEZE!”',
  'The next morning, Nova peeks through her telescope again. Another meteor is coming. This one is green and wobbly and made of jelly. Everybody looks at each other and shouts, “Get the bowls!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s the hottest day of the year in Star City. Hero {name}, Lumi the fox, Dream the bunny, Nova the cat and Luna the wolf pup are off duty, having a picnic in the park with their capes folded up neatly beside the lemonade.',
  'Nova peeks through her pocket telescope and drops her sandwich, jam side down. “Uh-oh. A giant meteor is heading straight for town! And it’s made of… ice cream? Strawberry, chocolate and mint, with a cherry on top!”',
  'It’s so hot that the meteor is melting as it zooms closer. Drip! Splat! Splodge! Rainbow sprinkles rain down on the park, and the ducks in the pond are covered in chocolate from beak to tail feathers.',
  'Nova does some quick sums on her paw and gulps. “If that meteor lands, it will turn the whole of Star City into one enormous, sticky milkshake! With us in it! And no straws!”',
  'Luna leaps up to push it away, but slips on a sprinkle and lands on her tail. Lumi blows and blows to blow it off course, but that only makes it spin faster, flinging even more sprinkles in every direction.',
  'Now everything is sticky. Heroes are sliding on puddles of strawberry, the mayor’s hat is full of mint chip, a dog is wearing a waffle like a hat, and the meteor is getting bigger and bigger in the sky. It’s almost here!',
  'Then {name} notices something small that everyone else has missed. On the roof of the ice cream van is a giant plastic cone, the shop’s sign. “That’s it! We don’t have to stop the meteor. We just have to catch it!”',
  'So everybody works together. Luna lifts the giant cone high over her head. Nova shouts, “Left a bit! Right a bit! Stop!” Dream bounces up on the bouncy castle and nudges the meteor into place with a long wafer, like a tiny oar.',
  'SPLOP! The ice cream meteor lands perfectly in the giant cone, wobbles once, twice, three times, and stays put. The cherry bounces off the top and lands right on Luna’s nose. Boing.',
  'The town is saved! Everybody cheers for the superheroes, even the chocolate-covered ducks, who quack very loudly and a little bit stickily from the pond.',
  'Then the whole town gets a spoon and digs in. Everyone eats much, much too fast, and at the very same moment, everyone holds their head, scrunches up their face and yells, “BRAIN FREEZE!”',
  'The next morning, Nova peeks through her telescope again. Another meteor is coming. This one is green and wobbly and made entirely of jelly. Everybody looks at each other, grins and shouts, “Get the bowls!”',
];

export default {
  id: 'day-of-the-ice-cream-meteor',
  title: 'The Day of the Ice Cream Meteor',
  mood: 'daytime',
  genre: 'heroes',
  blurb:
    'A giant melting ice cream meteor is about to turn Star City into a milkshake, and Hero {name} spots the one sticky-sweet way to save the day.',
  lesson:
    'You don’t always need to be the strongest: noticing small things and working together can save the day.',
  artStyle:
    'Bright, bold galaxy comic-book picture art in glowing gouache: a friendly Star City park on a sunny day under a pale purple sky, a giant ice cream meteor (strawberry, chocolate and mint with a cherry) trailing sprinkles like a comet, chocolate-covered ducks, an ice cream van with a giant cone on its roof, a bouncy castle, motion lines and sparkles, silly and joyful, never scary. Lumi is a small orange fox with a softly glowing tail; Dream a white bunny with long ears; Nova a fluffy grey cat with green eyes and a pocket telescope; Luna a small grey wolf pup with a glowing gold star on her head. Everyone wears little capes. The child wears a hero cape and mask.',
  scenes: [
    'A picnic in a sunny Star City park; the child, Lumi, Dream, Nova and Luna with capes folded by the lemonade.',
    'Nova at her pocket telescope; a giant ice cream meteor with a cherry on top in the sky.',
    'Melting drips and rainbow sprinkles raining down; ducks covered in chocolate.',
    'Nova doing sums on her paw; a picture-thought of the town as a giant milkshake.',
    'Luna slipping on a sprinkle; Lumi blowing at the spinning meteor.',
    'Sticky chaos: heroes sliding on strawberry puddles; the mayor’s hat full of mint chip; a dog wearing a waffle.',
    'The child pointing at a giant plastic cone on the ice cream van’s roof.',
    'Luna lifting the giant cone; Nova directing; Dream bouncing high off a bouncy castle with a wafer.',
    'SPLOP! The meteor landing in the cone; the cherry on Luna’s nose.',
    'The town cheering; chocolate-covered ducks quacking.',
    'Everyone with spoons holding their heads: brain freeze!',
    'Nova at her telescope spotting a wobbly green jelly meteor; everyone grabbing bowls.',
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
      ask: 'What should Hero {name} grab first: a big umbrella, or a giant spoon?',
      options: [
        {
          icon: '☂️',
          label: 'Big umbrella',
          line: 'Hero {name} pops open a big umbrella, just in time.',
        },
        {
          icon: '🥄',
          label: 'Giant spoon',
          line: 'Hero {name} grabs a giant spoon, just in case. You never know.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should Hero {name} shout as the meteor comes down: “Ready, set, scoop!” or “Open wide, cone!”?',
      options: [
        {
          icon: '🍦',
          label: '“Ready, set, scoop!”',
          line: '“Ready, set, SCOOP!” shouts Hero {name}.',
        },
        {
          icon: '😮',
          label: '“Open wide, cone!”',
          line: '“Open wide, cone!” shouts Hero {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
