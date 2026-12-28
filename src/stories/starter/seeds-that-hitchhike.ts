import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Prickly Lumi, {name}!',
  'Hi, Bertie seed!',
  'Hooks! Grab!',
  'Blow! Float!',
  'Spin, spin!',
  'Pop! Seeds fly!',
  'Hide, acorns!',
  'Birdie poop!',
  'Float, coconut!',
  'Prickly again!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Lumi comes home from a walk. There are little prickly balls stuck all over Lumi’s fur! They are called burrs.',
  'One burr can talk! “Hi, I’m Bertie. I’m a seed! Seeds can’t walk. But we need to find a sunny place to grow. So we catch a ride!”',
  '“Look, I have tiny hooks,” says Bertie. “They grab on to fur. That’s how I got a ride on Lumi!”',
  'Dream blows on a dandelion. Each seed has fluff on top. The wind picks up the fluff and carries the seeds far away!',
  'These seeds are from a maple tree. Each one has a little wing. When they fall, they spin round and round, like helicopters!',
  'Dream touches a seed pod. POP! It bursts open, and the seeds shoot out. Some land in her ears!',
  'This squirrel hides acorns in the ground to eat in winter. But she forgets some of them. Those acorns grow into big oak trees!',
  'A bird eats a berry with seeds in it and flies away. Later, the seeds come out in its poop, far from the bush. Then they can grow there!',
  'A coconut is a big seed, and it can float! The sea carries it to a new island. Then it can grow there.',
  '{name} plants Bertie in a sunny spot. Now Bertie can grow! Then Lumi comes back from one more walk. Oh no! Lumi has burrs all over again!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Lumi the fox comes back from a walk covered in prickly little balls called burrs. One of them winks at {name}. “Hello! I’m Bertie, a burdock seed. Thanks for the ride!”',
  '“Seeds can’t walk,” says Bertie. “But we need to travel, to find space and sunshine to grow. So we hitchhike!”',
  '“I have tiny hooks that grab onto fur,” says Bertie. “A man once saw burrs on his dog and invented Velcro!”',
  'Dream the bunny blows a dandelion. Each seed has a fluffy parachute on top. The wind catches the fluff and carries the seeds far away!',
  'Maple seeds have one wing. When they fall, they spin round and round, like little helicopters. Whirr!',
  'Dream touches a seed pod on a jewelweed plant. POP! It bursts open and flings its seeds into her ears!',
  'A squirrel buries acorns to eat in winter. But she forgets where some of them are, and those acorns grow into big oak trees!',
  'A bird eats a berry and flies away. Later, the seeds come out in its poop, far from the bush, where they can grow. Everyone giggles. It’s true!',
  'On the beach, a coconut floats out to sea. A coconut is a giant seed! It can drift across the ocean and grow on a new island!',
  '{name} plants Bertie in a sunny spot. Now Bertie can grow! Then Lumi comes back from another walk, covered in burrs all over again!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Lumi the fox comes back from a walk in the meadow covered in prickly brown burrs, from nose to tail. {name} starts to pick them off, and one of them winks. “Hello! I’m Bertie, a burdock seed. Thanks for the ride!”',
  '“Seeds can’t walk,” Bertie explains. “But we need to travel away from our parent plant, to find our own space and sunshine to grow. So we hitchhike! Want to see how all the other seeds do it?”',
  '“I have hundreds of tiny hooks,” says Bertie proudly. “They grab onto fur and socks, so I get a free ride. A long time ago, a man saw burrs stuck to his dog and invented Velcro!”',
  'Dream the bunny picks a fluffy dandelion clock and blows. Each tiny seed has its own fluffy parachute. They sail up on the wind and can travel a very long way before they land!',
  'Under the maple tree, the seeds have one papery wing each. When they fall, they spin round and round like little helicopters, which helps the wind carry them away. Whirr, whirr!',
  'Dream gently touches a ripe seed pod on a jewelweed plant. POP! It bursts open like a spring and flings its seeds in every direction, right into Dream’s ears! Some plants throw their own seeds!',
  'A squirrel buries acorns all over the park to eat in winter. But she forgets where some of them are. In spring, those forgotten acorns sprout and grow into brand-new oak trees!',
  'A bird gobbles up some bright red berries and flies away. Later, the tiny seeds come out in the bird’s poop, far from the bush. Everyone giggles. “It’s true!” says Bertie. “It’s a very good ride!”',
  'At the beach, a coconut rolls into the waves and floats away. Coconuts are seeds too! They can drift across the ocean for weeks and grow into palm trees on faraway islands.',
  '{name} plants Bertie in a sunny corner of the garden. “Good luck!” Then Lumi trots back from another walk in the meadow, covered from nose to tail in prickly burrs all over again!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Lumi the fox comes back from a walk in the meadow covered in prickly brown burrs, from nose to tail. {name} starts to pick them off, one by one, and one of them winks. “Hello! I’m Bertie, a burdock seed. Thanks for the ride!”',
  '“Seeds can’t walk, you see,” Bertie explains. “But we need to travel away from our parent plant, to find our own space and sunshine to grow. So we hitchhike! Want to see how all the other seeds do it?”',
  '“I have hundreds of tiny hooks,” says Bertie proudly. “They grab onto fur and socks and scarves, so I get a free ride. A long time ago, an inventor saw burrs stuck to his dog’s fur, looked at them closely and invented Velcro!”',
  'Dream the bunny picks a fluffy dandelion clock and blows as hard as she can. Each tiny seed has its own fluffy parachute. They sail up on the wind like a hundred tiny paratroopers and can travel a very long way before they land!',
  'Under the maple tree, the seeds have one papery wing each. When they fall, they spin round and round like little helicopters, which slows them down so the wind can carry them farther. Whirr, whirr, whirr!',
  'Dream gently touches a ripe seed pod on a jewelweed plant. POP! It bursts open like a spring and flings its seeds in every direction, right into Dream’s long ears! Some plants don’t need a ride at all. They throw their own seeds!',
  'A squirrel scampers about, burying acorns all over the park to eat in winter. But she forgets where some of them are. In spring, those forgotten acorns sprout and grow into brand-new oak trees. Thank you, forgetful squirrel!',
  'A bird gobbles up some bright red berries and flies away. Later, the tiny seeds come out in the bird’s poop, far away from the bush, with a little bit of fertilizer too. Everyone giggles. “It’s true!” says Bertie. “It’s actually a very good ride!”',
  'At the beach, a big brown coconut rolls into the waves and floats away. Coconuts are seeds too! They can drift across the ocean for weeks and weeks, and then grow into tall palm trees on faraway islands.',
  '{name} plants Bertie in a sunny corner of the garden. “Good luck, Bertie!” Then Lumi trots back from another walk in the meadow, covered from nose to tail in prickly burrs, all over again!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Lumi the fox comes back from a walk in the meadow covered in prickly brown burrs, from the tip of the nose to the end of the tail. {name} starts to pick them off, one by one, and one of them winks. “Hello! I’m Bertie, a burdock seed. Thanks ever so much for the ride!”',
  '“Seeds can’t walk, you see,” Bertie explains. “But we need to travel away from our parent plant, or we’d all be squashed together fighting for light. We need our own space and sunshine to grow. So we hitchhike! Want to see how all the other seeds do it?”',
  '“I have hundreds of tiny hooks,” says Bertie proudly. “They grab onto fur and socks and scarves, so I get a free ride wherever you go. A long time ago, an inventor saw burrs stuck to his dog’s fur, looked at them under a microscope and invented Velcro!”',
  'Dream the bunny picks a fluffy dandelion clock and blows as hard as she possibly can. Each tiny seed has its own fluffy parachute. They sail up on the wind like a hundred tiny paratroopers and can travel a very, very long way before they land!',
  'Under the big maple tree, the seeds have one papery wing each. When they fall, they spin round and round like little helicopters, which slows them down so the wind has time to carry them farther away. Whirr, whirr, whirr!',
  'Dream gently touches a ripe seed pod on a jewelweed plant. POP! It bursts open like a coiled spring and flings its seeds in every direction, right into Dream’s long ears! Some plants don’t need a ride at all. They throw their own seeds!',
  'A squirrel scampers about, burying acorns all over the park to eat in winter. But she forgets where some of them are, because there are so many. In spring, those forgotten acorns sprout and grow into brand-new oak trees. Thank you, forgetful squirrel!',
  'A bird gobbles up some bright red berries and flies away. Later, the tiny seeds come out in the bird’s poop, far away from the berry bush, with a little bit of fertilizer included. Everyone giggles. “It’s completely true!” says Bertie. “It’s actually a very good ride!”',
  'At the beach, a big brown coconut rolls into the waves and floats away. Coconuts are seeds too! Their thick, waterproof husks let them drift across the ocean for weeks and weeks, and then grow into tall palm trees on faraway islands.',
  '{name} plants Bertie in a sunny corner of the garden and pats the soil down. “Good luck, Bertie!” Then Lumi trots back from yet another walk in the meadow, covered from nose to tail in prickly burrs, all over again!',
];

export default {
  id: 'seeds-that-hitchhike',
  title: 'The Seeds That Hitchhike',
  mood: 'daytime',
  genre: 'learn',
  blurb:
    'Lumi comes home covered in prickly burrs, and one of them winks! Bertie the burdock seed shows {name} how seeds travel: by parachute, helicopter, POP, squirrel and even bird poop.',
  lesson:
    'True facts: seeds travel by wind, water, animals and popping pods, and burrs gave an inventor the idea for Velcro.',
  artStyle:
    'Playful, detailed nature picture-book art in fresh watercolor and ink with close-up magnified moments: a fox covered nose to tail in prickly burrs, a winking little burr with tiny hooks under a magnifying glass, a dandelion clock bursting into a hundred tiny parachute seeds, spinning maple helicopter seeds, a jewelweed pod popping like a spring with seeds flying into a bunny’s ears, a squirrel burying acorns with oak saplings sprouting, a bird eating red berries, a coconut floating on turquoise waves toward a distant island. Meadow greens, autumn browns, sky blue and berry red. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Funny, curious and accurate.',
  scenes: [
    'Lumi the orange fox covered nose to tail in prickly burrs; the child picking one off as it winks.',
    'Bertie the burr explaining, with a picture of crowded seedlings and open sunny space.',
    'A close-up of a burr’s tiny hooks grabbing fur; a dog with burrs and a strip of Velcro.',
    'Dream the white bunny blowing a dandelion clock; tiny parachute seeds sailing away.',
    'Maple seeds spinning down like little helicopters.',
    'A jewelweed pod popping and flinging seeds into Dream’s ears.',
    'A squirrel burying acorns; little oak saplings sprouting in spring.',
    'A bird eating red berries and flying away; everyone giggling.',
    'A coconut floating across the ocean toward a faraway island.',
    'The child planting Bertie; Lumi returning covered in burrs again.',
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
      ask: 'How should {name} get the burrs off Lumi: pick them off one by one, or use a comb?',
      options: [
        {
          icon: '🤏',
          label: 'One by one',
          line: '{name} picks the burrs off one by one. Pick, pick, “Ouch!” “Sorry, Lumi!”',
        },
        {
          icon: '🪮',
          label: 'Use a comb',
          line: '{name} combs Lumi’s fur. The burrs pop off, and Lumi looks very fluffy.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'Where should {name} look for seed hitchhikers next: under a big tree, or by a bush?',
      options: [
        {
          icon: '🌳',
          label: 'Under a big tree',
          line: '{name} looks under a big tree. A busy squirrel is digging there!',
        },
        {
          icon: '🫐',
          label: 'By a bush',
          line: '{name} heads for a bush. On the way, a busy squirrel scurries past!',
        },
      ],
    },
  ],
} satisfies StarterStory;
