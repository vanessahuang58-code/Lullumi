import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A box taxi!',
  'Taxi! Where to, madam?',
  'Brrrm! Cat jam!',
  'The jungle! Drip, drop.',
  'The North Pole! Brrr!',
  'The moon! Boing!',
  'Tick, tick. Pay in buttons.',
  'Grandma yawns.',
  'Home, please.',
  'Slow, slow, home.',
  'Home has {name} in it.',
  'A biscuit. Purr.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} has a big box. It’s a taxi now! A paper plate is the steering wheel.',
  '“Taxi!” says Grandma. She has a very big bag. She gets in the box. “Take me to the jungle, please!”',
  'Brrrm! They go down the hall. But Sergeant the cat is in the way! They have to wait. Then they go around him.',
  'Now they’re in the jungle! It’s really just the house plants. Grandma takes an umbrella out of her bag. Then it starts to rain. How did she know?',
  '“Now to the North Pole!” The snow is very bright there. Grandma takes sunglasses out of her bag. She has just the right thing!',
  '“Now to the moon!” They go up the stairs. Boing! They’re on the moon! It’s dark there. Grandma takes out a flashlight. Just the right thing again!',
  '“That’s three buttons, please,” says {name}. In this taxi, you pay with buttons. Of course, Grandma has some in her bag!',
  'Then Grandma yawns. “Driver, I know where I want to go now.” Where will it be?',
  '“I want to go home, please,” says Grandma. “Home?” says {name}. “But home isn’t exciting!”',
  '{name} drives home slowly. The kettle is whistling. The toast smells so good.',
  'Grandma sits down in her big, soft chair. “Home is the best place of all,” she says. “Because you’re in it.”',
  'Grandma looks in her bag one more time. She has a cookie for the taxi driver! And Sergeant the cat takes a nap in the taxi.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} turns the big washing machine box into a taxi. A paper plate is the steering wheel, and a sign says TAXI.',
  '“Taxi!” calls Grandma, waving her enormous handbag. She climbs in the back. “To the jungle, please, driver. And step on it!”',
  'Brrrm! Brrrm! But Sergeant the cat is lying right across the hallway road. Traffic jam! They wait, then go round.',
  'For one blink, the houseplants grow into a jungle. Grandma pulls an umbrella from her bag. Then, drip, drop, the rain comes. Perfect!',
  '“To the North Pole!” Brrr! The snow sparkles so brightly. Grandma pulls out her sunglasses. Exactly the right thing, again!',
  '“To the moon!” The taxi zooms up the stairs. Boing, boing! A dark crater! Grandma’s bag has a torch in it, of course.',
  'Tick, tick, tick goes the meter. “That will be three buttons, madam,” says {name}. Grandma pays from her handbag.',
  'Then Grandma yawns a big yawn. “Driver,” she says, “I’ve been everywhere today. But I know where I’d like to go now.”',
  '“Home, please.” {name} looks round, surprised. “Home? But we’ve been to the moon! Home isn’t exciting at all!”',
  'So {name} drives home slowly, past Sergeant the cat. Something is whistling in the kitchen. The kettle! Something smells of toast.',
  'Grandma sinks into her saggy armchair. “The jungle was wet and the moon was far. But home has {name} in it.”',
  'Then she reaches into her bag one last time: a biscuit for the driver. And Sergeant climbs into the taxi for a nap.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} turns the big washing machine box into a taxi. A paper plate is the steering wheel, two jar lids are the headlights, and a sign on the roof says TAXI.',
  '“Taxi!” calls Grandma, waving her enormous handbag, the one that holds everything. She climbs into the back. “To the jungle, please, driver. And step on it!”',
  'Brrrm! Brrrm! But Sergeant the cat is lying right across the hallway road, and Sergeant will not move for anyone. Traffic jam! They wait, then drive round.',
  'For one blink, the houseplants grow tall and tangly, and parrots shriek. Grandma pulls an umbrella out of her bag. Then, drip, drop, splosh, the jungle rain comes. Perfect!',
  '“To the North Pole, driver!” Brrr! The snow sparkles so brightly that {name} has to squint. Grandma pulls out her sunglasses. Exactly the right thing, again!',
  '“To the moon!” The taxi zooms up the stairs like a rocket. Boing, boing, they bounce! A dark, deep crater! Grandma’s bag has a torch in it, of course.',
  'Tick, tick, tick goes the meter, which is really an egg timer. “That will be three buttons, madam,” says {name}. Grandma digs in her handbag and pays.',
  'Then Grandma yawns a big, creaky yawn. “Driver,” she says, “I’ve been to the jungle, the North Pole and the moon today. But I know where I’d like to go now.”',
  '“Home, please.” {name} turns round, surprised. “Home? But Grandma, we’ve been to the moon! Home isn’t exciting at all. Home is just… home.”',
  'So {name} drives home slowly, round Sergeant the cat. Something is whistling in the kitchen. It’s the kettle, a real one! And something smells of warm toast.',
  'Grandma sinks into her saggy armchair with a happy sigh. “The jungle was wet, the North Pole was cold and the moon was far. But home has {name} in it.”',
  'Then she reaches into her handbag one last time and pulls out a biscuit for the driver. And Sergeant the cat climbs into the taxi and falls fast asleep.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} turns the big washing machine box into a taxi. A paper plate is the steering wheel, two jar lids are the headlights, and a sign on the roof says TAXI in bright yellow letters.',
  '“Taxi!” calls Grandma, waving her enormous handbag, the one that seems to hold everything. She climbs into the back. “To the jungle, please, driver. And step on it!”',
  'Brrrm! Brrrm! But Sergeant the cat is lying right across the hallway road, and Sergeant will not move for anyone, not even a taxi. Traffic jam! They wait, then drive round.',
  'For one blink, the houseplants grow tall and tangly, and parrots shriek in the leaves. Grandma pulls an umbrella out of her bag. Then, drip, drop, splosh, the jungle rain pours down. Perfect!',
  '“To the North Pole, driver!” Brrr! The snow sparkles so brightly in the sun that {name} has to squint. Grandma rummages and pulls out her sunglasses. Exactly the right thing, again!',
  '“To the moon!” The taxi zooms up the stairs like a rocket. Boing, boing, they bounce, light as balloons! A dark, deep crater! Grandma’s bag has a torch in it, of course.',
  'Tick, tick, tick goes the meter, which is really the kitchen egg timer. “That will be three buttons, madam,” says {name}. Grandma digs in her handbag and pays, plus one button for a tip.',
  'Then Grandma yawns a big, creaky yawn. “Driver,” she says, “I’ve been to the jungle, the North Pole and the moon, all before lunch. But I know where I’d like to go now.”',
  '“Home, please.” {name} turns round, very surprised. “Home? But Grandma, we’ve been to the moon! Home isn’t exciting at all. Home is just… home.” Grandma only smiles.',
  'So {name} drives home slowly, carefully round Sergeant the cat. Something is whistling in the kitchen. It’s the kettle, a real one! And something smells of warm, buttery toast.',
  'Grandma sinks into her saggy armchair with a happy sigh. “The jungle was wet, the North Pole was cold and the moon was very far away. But home has {name} in it. That’s the best place.”',
  'Then she reaches into her handbag one last time and pulls out exactly the right thing: a biscuit for the driver. And Sergeant the cat climbs into the taxi and falls fast asleep.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  '{name} turns the big washing machine box into a taxi. A paper plate is the steering wheel, two jar lids are the headlights, a bike bell is the horn, and a sign on the roof says TAXI in bright yellow letters.',
  '“Taxi!” calls Grandma from the hallway, waving her enormous handbag, the one that seems to hold everything in the world. She squeezes into the back. “To the jungle, please, driver. And step on it!”',
  'Brrrm! Brrrm! But Sergeant the cat is lying right across the hallway road, and Sergeant will not move for anyone, not even a taxi with a very important passenger. Traffic jam! They wait, then drive round.',
  'For one blink, the houseplants grow tall and tangly, and parrots shriek in the dripping leaves. Grandma pulls an umbrella out of her bag. “In the jungle?” says {name}. Then, drip, drop, splosh, the rain pours down. Perfect!',
  '“To the North Pole, driver!” Brrr! The snow sparkles so brightly in the low sun that {name} has to squint. Grandma rummages deep in her handbag and pulls out her sunglasses. Exactly the right thing, again!',
  '“To the moon!” The taxi zooms up the stairs like a rocket. On the moon they weigh much less, so boing, boing, they bounce, light as balloons! A dark, deep crater! Grandma’s bag has a torch in it, of course.',
  'Tick, tick, tick goes the meter, which is really the kitchen egg timer. “That will be three buttons, madam,” says {name} in a driver’s voice. Grandma digs in her handbag and pays, plus one shiny button for a tip.',
  'Then Grandma yawns a big, creaky yawn and pats her handbag. “Driver,” she says, “I’ve been to the jungle, the North Pole and the moon, all before lunch. But I know exactly where I’d like to go now.”',
  '“Home, please.” {name} turns round, very surprised. “Home? But Grandma, we’ve been to the moon! Home isn’t exciting at all. Home is just… home.” Grandma doesn’t argue. She only smiles and waits.',
  'So {name} drives home slowly, carefully round Sergeant the cat, who still hasn’t moved. Something is whistling in the kitchen. It’s the kettle, a real one! And something smells of warm, buttery toast and home.',
  'Grandma sinks into her saggy flowery armchair with a happy sigh. “The jungle was wet, the North Pole was cold and the moon was very far away. But home has {name} in it, and that makes it the best place of all.”',
  'Then she reaches into her handbag one last time and pulls out exactly the right thing: a chocolate biscuit for the driver. And Sergeant the cat finally gets up, climbs into the taxi and falls fast asleep.',
];

export default {
  id: 'grandmas-taxi-to-nowhere',
  title: 'Grandma’s Taxi to Nowhere',
  mood: 'daytime',
  genre: 'adventure',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'big-little-moments'],
  blurb:
    'Beep beep! {name} drives a cardboard taxi, and Grandma wants to go to the jungle, the North Pole and the moon. Her enormous handbag always has the strangest, rightest thing inside. But the last stop she asks for is the best one: home.',
  lesson: 'Adventures are wonderful, and home is wonderful too, because of the people in it.',
  artStyle:
    'Lively, warm picture-book art in thick gouache and cut-paper collage: a washing-machine box taxi with a paper-plate steering wheel, jar-lid headlights and a yellow TAXI sign, driven down a long hallway with a striped runner rug. At each stop the house half-turns into the place, shown with collage edges: houseplants bursting into a rainy jungle with parrots, the open freezer spilling into a dazzling white North Pole, the staircase rising into a grey, cratered moon with Earth hanging in the black sky. Grandma is small and round with a purple hat, big round earrings and an enormous carpet-bag handbag that the reader always wants to peek into. Sergeant is a large, flat, unbothered ginger cat who never moves from the middle of the hall. Mustard, plum, jungle green and moon grey; cosy, funny and loving.',
  scenes: [
    'The child building a taxi from a big box, paper-plate wheel and TAXI sign.',
    'Grandma waving her enormous handbag, calling “Taxi!”',
    'Sergeant the ginger cat lying flat across the hallway rug; the taxi stuck behind.',
    'The houseplants turning into a jungle; Grandma under an umbrella in the rain.',
    'The kitchen freezer opening onto bright snow; Grandma in sunglasses.',
    'The taxi zooming up the stairs onto the moon; both bouncing; a torch shining into a crater.',
    'Grandma paying with buttons; an egg-timer meter on the dashboard.',
    'Grandma yawning, patting her handbag.',
    'The child turning round in surprise at “Home, please.”',
    'The taxi driving slowly home past the cat; steam from a real kettle.',
    'Grandma sinking into a saggy flowery armchair.',
    'Grandma giving the child a biscuit; Sergeant asleep in the taxi.',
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
      ask: 'What sound should {name}’s taxi make: a loud “Beep beep!”, or a jolly “Honk honk!”?',
      options: [
        {
          icon: '📯',
          label: 'Beep beep!',
          line: '“Beep beep!” goes {name}. “Buckle up, madam!”',
        },
        {
          icon: '🪿',
          label: 'Honk honk!',
          line: '“Honk honk!” goes {name}. “Buckle up, madam!”',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} land the taxi back from the moon: slow and gentle, or with a big bump?',
      options: [
        {
          icon: '🪶',
          label: 'Slow and gentle',
          line: '{name} lands the taxi as gently as a feather.',
        },
        {
          icon: '💥',
          label: 'A big bump',
          line: 'BUMP! {name} lands the taxi. Grandma’s hat flies off.',
        },
      ],
    },
  ],
} satisfies StarterStory;
