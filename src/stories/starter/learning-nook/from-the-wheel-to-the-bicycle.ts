import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about how the bicycle was invented, guided by Rascal
// the raccoon, a tinkerer whose gadgets keep breaking: the wheel, about 5,500
// years ago; Karl Drais's pedal-less "running machine" of 1817, like a
// balance bike; front-pedal "boneshakers" in the 1860s; the high-wheel
// "penny-farthing"; the 1885 "safety bicycle" with a chain and equal wheels;
// John Boyd Dunlop's air-filled tyre for his son's tricycle in 1888; Annie
// Londonderry's ride around the world in 1894-95; and over a billion bikes
// today.
//
// Facts checked against: Smithsonian National Museum of American History,
// "Bicycles" collection notes; Science Museum Group, "Draisine," "Penny
// farthing" and "Rover safety bicycle"; Britannica, "bicycle" and "John Boyd
// Dunlop"; Peter Zheutlin, "Around the World on Two Wheels" (Annie
// Londonderry).

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Rascal. Wobble! Bump!',
  'A wheel! Roll!',
  'Push, push! No pedals!',
  'Pedals! Bumpy!',
  'A giant wheel!',
  'A chain! Whirr!',
  'Squishy tyres!',
  'Around the world!',
  'Bikes everywhere!',
  'I did it, {name}! Ring, ring!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Rascal the raccoon. I built a bike from junk, but I keep falling off. Bump!',
  'Long, long ago, people invented the wheel. Roll, roll!',
  'The first bike had no pedals. You pushed with your feet, like a balance bike!',
  'Then people put pedals on the front wheel. It was so bumpy!',
  'One bike had a giant front wheel and a tiny back wheel. Way up high!',
  'Then came bikes with two same-size wheels and a chain, like today!',
  'A man made squishy air tyres for his son’s tricycle. No more bumps!',
  'A brave woman named Annie rode a bike all the way around the world!',
  'Today there are more than a billion bikes!',
  'I practised balancing first, and now I can ride! Ring, ring, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Rascal the raccoon. I built a bicycle out of junk: pram wheels, a broom and a saucepan for a seat. But I keep wobbling and falling off. Bump! GRR! How did people invent bikes, anyway?',
  'First came the wheel, about 5,500 years ago. People used it to spin pots and roll carts. Every bike needs wheels!',
  'In 1817, a German inventor named Karl Drais made a wooden “running machine.” It had no pedals! You sat on it and pushed with your feet, just like a balance bike.',
  'About fifty years later, people put pedals right on the front wheel. The wheels were wood and iron, so it was very bumpy. People called it the “boneshaker”!',
  'Then came the penny-farthing, with a giant front wheel and a tiny back wheel. It went fast, but the rider sat way up high. Wobble!',
  'In 1885, the “safety bicycle” arrived: two wheels the same size, and a chain to turn the back wheel. It looked just like bikes today!',
  'In 1888, John Dunlop made squishy tyres full of air for his son’s tricycle, so it wouldn’t be so bumpy. Ahh, comfy!',
  'In 1894, a brave woman named Annie Londonderry set off to ride a bicycle all the way around the world. And she did it!',
  'Today there are more than a billion bicycles in the world. They’re quiet, they don’t make smoke, and they’re fun!',
  'I tried again, like a running machine: balance first, then pedals. Wobble, wobble... I’m riding! Ring, ring, {name}! Come ride with me!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Rascal the raccoon, inventor of many gadgets, most of them broken. I built a bicycle out of junk: pram wheels, a broom handle and an upside-down saucepan for a seat. But I keep wobbling and falling off into the hedge. Bump! GRR! How did people invent bikes, anyway? Let’s find out.',
  'First came the wheel, about 5,500 years ago. People used it to spin clay pots, and then to roll carts. It might be the most important invention ever. And every bike needs two of them!',
  'In 1817, a German inventor named Karl Drais made a wooden “running machine.” It had two wheels, a seat and handlebars, but no pedals! You sat on it and pushed along with your feet, then lifted them and glided, just like a balance bike for little kids today.',
  'About fifty years later, people put pedals right on the front wheel, like on a tricycle. But the wheels were made of wood and iron, and the roads were cobbly, so it was very, very bumpy. People called it the “boneshaker”!',
  'Then came the penny-farthing, with a giant front wheel and a tiny back wheel. A bigger wheel went farther with every push of the pedals, so it was fast! But the rider sat way up high, as high as a grown-up’s head, and getting on and off was very tricky. Wobble!',
  'In 1885, the “safety bicycle” arrived. It had two wheels the same size, and a chain from the pedals to turn the back wheel. It was lower and safer, and it looked almost exactly like the bikes we ride today!',
  'In 1888, a man named John Dunlop wanted to help his son, whose tricycle was too bumpy. So he made tyres from rubber tubes filled with air. They were squishy and smooth. Soon, almost every bike had air-filled tyres. Ahh, comfy!',
  'Bikes let people go farther than walking, all by themselves. In 1894, a brave woman named Annie Londonderry set off to ride a bicycle all the way around the world, and she did it, in about fifteen months!',
  'Today there are more than a billion bicycles in the world, more than cars! They’re quiet, they don’t make smoke, they keep you strong, and they’re lots of fun.',
  'I tried again, like a running machine: first balance, gliding with my feet up, then pedals. Wobble, wobble, wobble... I’m riding! I’m RIDING! Ring, ring, {name}! Come ride with me!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Rascal the raccoon, inventor of many gadgets, most of them broken. I built a bicycle out of junk: pram wheels, a broom handle, a doorbell and an upside-down saucepan for a seat. But I keep wobbling and falling off into the hedge. Bump! My tail is full of leaves. GRR! How did people invent bikes, anyway? Let’s find out.',
  'First came the wheel, about 5,500 years ago. People used it to spin clay pots, and then, with an axle through the middle, to roll carts. It might be the most important invention ever. And every bike needs two of them, plus an axle each!',
  'In 1817, a German inventor named Karl Drais made a wooden “running machine.” Some say he invented it because a volcano far away had made a cold year with poor harvests, and horses were hard to feed. It had two wheels, a seat and handlebars, but no pedals! You pushed along with your feet, then lifted them and glided, just like a balance bike today.',
  'About fifty years later, in the 1860s, people in France put pedals right on the front wheel, like on a tricycle. But the wheels were made of wood with iron rims, and the roads were cobbly, so it was very, very bumpy. People called it the “boneshaker,” and it was a good name!',
  'Then came the penny-farthing, with a giant front wheel, sometimes taller than a person, and a tiny back wheel. A bigger wheel went farther with every turn of the pedals, so it was fast! But the rider sat way up high, and if the wheel hit a stone, over they went. Getting on and off took practice. Wobble!',
  'In 1885, in England, John Kemp Starley built the “safety bicycle.” It had two wheels the same size, and a chain from the pedals to turn the back wheel, so it could be fast without a giant wheel. It was lower and safer, and it looked almost exactly like the bikes we ride today!',
  'In 1888, a Scottish vet named John Boyd Dunlop wanted to help his son, whose tricycle was too bumpy and gave him headaches. So he made tyres from rubber tubes filled with air. They were squishy and smooth. Soon, almost every bike had air-filled tyres. Ahh, comfy!',
  'Bikes let people go farther and faster than walking, all by themselves, which helped lots of women feel free to go where they liked. In 1894, a brave woman named Annie Londonderry set off from Boston to ride a bicycle all the way around the world, and she did it, in about fifteen months!',
  'Today there are more than a billion bicycles in the world, more than cars! People ride them to school, to work and in races. They’re quiet, they don’t make smoke, they keep you strong, and they’re lots of fun.',
  'I tried again, like a running machine: first balance, gliding with my feet up, then pedals. Wobble, wobble, wobble... I’m riding! I’m RIDING! Turns out the saucepan seat was the problem. Ring, ring, {name}! Come ride with me!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Rascal the raccoon, inventor of many gadgets, most of them broken. I built a bicycle out of junk: pram wheels, a broom handle, a doorbell and an upside-down saucepan for a seat. But I keep wobbling and falling off into the hedge. Bump! My tail is full of leaves and my pride is full of bruises. GRR! How did people invent bikes, anyway? Let’s find out.',
  'First came the wheel, about 5,500 years ago, in places like Mesopotamia. People used it to spin clay pots, and then, with an axle through the middle, to roll carts. It might be the most important invention ever. And every bike needs two of them, plus an axle each, plus very good balance, which I do not have.',
  'In 1817, a German inventor named Karl Drais made a wooden “running machine.” Some say he invented it because a volcano far away had made a cold year with poor harvests, and horses were hard to feed. It had two wheels, a seat and handlebars, but no pedals! You pushed along with your feet, then lifted them and glided, just like a balance bike today.',
  'About fifty years later, in the 1860s, people in France put pedals right on the front wheel, like on a tricycle. But the wheels were made of wood with iron rims, and the roads were cobbly, so it was very, very bumpy. People called it the “boneshaker,” and riders said it was a good name. Some even took riding lessons in special halls!',
  'Then came the penny-farthing, named after a big coin and a tiny coin, with a giant front wheel, sometimes taller than a person, and a tiny back wheel. A bigger wheel went farther with every turn of the pedals, so it was fast! But the rider sat way up high, and if the wheel hit a stone, over the handlebars they went. Getting on and off took lots of practice. Wobble!',
  'In 1885, in England, John Kemp Starley built the Rover “safety bicycle.” It had two wheels the same size, and a chain from the pedals to a little gear on the back wheel, so it could be fast without a giant wheel. It was lower and much safer, and it looked almost exactly like the bikes we ride today. Bikes haven’t changed much since!',
  'In 1888, a Scottish vet named John Boyd Dunlop wanted to help his son, whose tricycle was too bumpy on the cobbled streets. So he made tyres from rubber tubes filled with air, held on with canvas. They were squishy and smooth. Soon, almost every bike, and later every car, had air-filled tyres. Ahh, comfy!',
  'Bikes let people go farther and faster than walking, all by themselves, for very little money, which helped lots of people, especially women, feel free to go where they liked. In 1894, a brave woman named Annie Londonderry set off from Boston to ride a bicycle all the way around the world, taking ships across the oceans, and she did it, in about fifteen months!',
  'Today there are more than a billion bicycles in the world, more than cars! People ride them to school, to work, in races up mountains and in the Tour de France. In some cities, there are more bikes than people. They’re quiet, they don’t make smoke, they keep you strong, and they’re lots of fun.',
  'I tried again, like a running machine: first balance, gliding with my feet up, then pedals. Wobble, wobble, wobble... I’m riding! I’m RIDING! Turns out the saucepan seat was the problem. And maybe the hedge. Ring, ring, {name}! Come ride with me! Inventing is just trying again, with better ideas.',
];

export default {
  id: 'from-the-wheel-to-the-bicycle',
  title: 'From the Wheel to the Bicycle',
  mood: 'daytime',
  genre: 'learnInventions',
  blurb:
    'Rascal the raccoon’s junk bike keeps tipping into the hedge, so {name} helps him learn how bikes were invented: from the wheel to a pedal-less running machine, the bumpy boneshaker, the towering penny-farthing, the safety bicycle, squishy air tyres and a woman who rode around the world.',
  lesson:
    'True facts: the wheel was invented about 5,500 years ago; Karl Drais built a pedal-less “running machine” in 1817, like a balance bike; 1860s front-pedal bikes were called boneshakers; the penny-farthing had a giant front wheel; John Kemp Starley’s 1885 safety bicycle had equal wheels and a chain; John Boyd Dunlop made air-filled tyres in 1888 for his son’s tricycle; Annie Londonderry rode around the world in 1894–95; there are over a billion bicycles today.',
  artStyle:
    'Bright, bouncy history-of-inventions picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a bike-ride palette: tyre black, sky blue, grass green, brass gold and cherry red, with a little chain-link border. Rascal is a grey raccoon with a black mask, a tool belt and a backpack of junk gadgets; his striped tail puffs up when he is frustrated, and he rides a wobbly junk bike with a saucepan seat. The pages show Rascal falling into a hedge, an old potter’s wheel and cart, Karl Drais gliding on his wooden running machine, a rattly boneshaker on cobbles, a towering penny-farthing, the first safety bicycle with its chain, John Dunlop’s son on a tricycle with squishy tyres, Annie Londonderry riding past faraway places, lots of bikes in a city today, and Rascal riding happily with the child. Peaceful and funny.',
  scenes: [
    'Rascal the raccoon tumbling off a junk bike with a saucepan seat into a hedge, leaves in his tail; the child helping him up.',
    'An old potter’s wheel spinning a pot and a cart with solid wheels rolling by.',
    'Karl Drais in an old-fashioned coat gliding on a wooden running machine with no pedals, feet lifted up.',
    'A rider rattling over cobbles on a wooden boneshaker with pedals on the front wheel, teeth chattering.',
    'A tall penny-farthing with a giant front wheel and a tiny back wheel, a rider way up high; the child looking up.',
    'The first safety bicycle with two same-size wheels and a shiny chain; Rascal studying the chain.',
    'A boy on a tricycle with new squishy air-filled tyres, rolling smoothly; his dad smiling.',
    'Annie Londonderry riding her bicycle past faraway places, waving, a map behind her.',
    'A busy city street full of bicycles of all kinds, with baskets, bells and child seats.',
    'Rascal riding his fixed bike happily beside the child on a sunny path, bells ringing.',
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
      ask: 'Which old bike should {name} try first: the wooden running machine, or the tall penny-farthing?',
      options: [
        {
          icon: '🦶',
          label: 'Running machine',
          line: '{name} pushes with both feet, then glides. Wheee! Easy-peasy.',
        },
        {
          icon: '🚲',
          label: 'Penny-farthing',
          line: '{name} climbs way up high and wobbles. Rascal holds it steady. Whoa!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Rascal wants to add one more thing to his bike. What should {name} suggest: a bell, or a basket?',
      options: [
        {
          icon: '🔔',
          label: 'A bell',
          line: '“A bell!” says {name}. Rascal adds his old doorbell. Ding-dong!',
        },
        {
          icon: '🧺',
          label: 'A basket',
          line: '“A basket!” says {name}. Rascal adds a basket, and fills it with snacks.',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['talks-to-reader', 'oops-to-wow', 'you-can-be'],
} satisfies StarterStory;
