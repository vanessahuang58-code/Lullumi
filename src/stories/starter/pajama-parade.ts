import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Pajama time, {name}!',
  'Stripes for Dad!',
  'A nightcap for Nova!',
  'Spots for Teddy!',
  'Pajama, pajama, march to bed!',
  'Toothbrush flags!',
  'Wiggle! Wiggle!',
  'Pajama, pajama, march to bed!',
  'Slow… slower…',
  'Tiptoe, tiptoe.',
  'pajama… pajama…',
  'Into bed. Goodnight!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'The bath is done. It’s time for bed! But first, {name} wants to have a parade. A Pajama Parade! Line up!',
  'Here comes Dad in stripy pants. He can’t wait to march and dance!',
  'Here comes Nova the cat. She has a floppy blue sleeping hat! It falls down on her eyes.',
  'Here comes Teddy, dressed in spots. Red spots, pink spots, polka dots!',
  '“Pajama, pajama, march to bed!” They march by the fridge. Stomp, stomp, stomp, stomp!',
  'They march to the sink to brush their teeth. Brush, brush, brush! Then they wave their toothbrushes like flags!',
  'Now they stop to dance! Wiggle your hips! Wiggle your knees!',
  '“Pajama, pajama, march to bed!” Up the stairs they go, step by step!',
  'Now the march gets slow. Dad yawns. Nova yawns. Teddy flops over.',
  'They tiptoe past the little night light. Tiptoe, tiptoe. Shh.',
  '“pajama… pajama… march to bed…” {name} is so sleepy that it comes out as a whisper.',
  'Teddy, {name} and Nova get into bed. Dad turns down the light. Goodnight, parade!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The bath is done, the ducks are dry, the moon is climbing up the sky. “Pajama Parade!” shouts {name}.',
  'Here comes Dad in stripy pants, blue and orange, made to dance. “Ta-ra!” he toots. “The pajama band!”',
  'Then Nova the cat comes padding through, her nightcap floppy, starry blue. Oops, it slips down over her eyes!',
  'And Teddy too, all dressed in spots: red spots, pink spots, polka dots! {name} holds Teddy high. Ready?',
  '“PAJAMA, PAJAMA, MARCH TO BED!” Stomp goes Dad, and bounce goes Ted. {name} leads them past the fridge.',
  'Into the bathroom, two by two. Brush the top teeth, the bottom too. Then wave your toothbrush like a flag!',
  'Everybody wiggles hips and knees and sways like trees in a breeze. Dad twirls. Nova’s cap slips. Bump! Teddy flops!',
  '“PAJAMA, PAJAMA, MARCH TO BED!” The stairs go up like a hill ahead. Step, step, step, all fourteen!',
  'But now the march is getting slow. The stomps are soft, the stripes are low. Dad yawns a giant yawn.',
  'Tiptoe, tiptoe, single file, past the laundry’s lumpy pile, past the nightlight, warm and dim.',
  '“pajama… pajama… march to bed…” {name} whispers it now. Teddy nods his spotty head.',
  'Under the quilt, all in a row: Teddy, {name} and Nova. Dad dims the light. Goodnight, parade.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'The bath is done, the ducks are dry, the moon is climbing up the sky. {name} hops out, wrapped up snug, and shouts across the bathroom rug: “Pajama Parade! Line up!”',
  'Here comes Dad in stripy pants, blue and orange, made to dance. He toots a trumpet made of hands: “Ta-ra! Ta-ra! The pajama band!”',
  'Then Nova the cat comes padding through, her nightcap floppy, starry blue. The cap is too big. It slips down over her eyes. She bumps the door. She pushes it up.',
  'And Teddy too, all dressed in spots: red spots, pink spots, polka dots! {name} lifts Teddy way up high, takes a breath, and gives the cry:',
  '“PAJAMA, PAJAMA, MARCH TO BED!” Stomp goes Dad, and bounce goes Ted. Pad goes Nova, soft and neat, and {name} leads with marching feet.',
  'Into the bathroom, two by two. Brush the top teeth, the bottom too. Scrub and rinse and spit, and then wave your toothbrush flags again!',
  'Everybody wiggles hips and knees and sways like tall trees in a breeze. Dad does a twirl. Nova’s cap slips, she bumps poor Ted, and Teddy does a flop, flop, flop!',
  '“PAJAMA, PAJAMA, MARCH TO BED!” The stairs go up like a hill ahead. Step by step, the parade climbs high. Fourteen stairs! (Dad counts them every night. Always fourteen.)',
  'But now the march is getting slow. The stomps are soft, the stripes are low. Dad yawns a yawn as wide as a door. Nova’s cap slips down. She leaves it there.',
  'Tiptoe, tiptoe, single file, past the laundry’s lumpy pile, past the sock that lost its twin, past the nightlight, warm and dim.',
  '“pajama… pajama… march to bed…” {name} whispers what was once said loud. Dad whispers too. Nova purrs it, soft and proud. Teddy nods a spotty head.',
  'Under the quilt, all in a row: Teddy and {name} and Nova, so. Dad tucks the corners, dims the light, and whispers, “Pajama Parade, goodnight.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'The bath is done, the ducks are dry, the moon is climbing up the sky. {name} hops out, wrapped warm and snug, and shouts across the bathroom rug: “It’s time! Line up, everyone! The Pajama Parade has just begun!”',
  'Here comes Dad in stripy pants, blue and orange, made to dance. He toots a trumpet made of hands: “Ta-ra! Ta-ra! The pajama band!” His slippers flap. His stripes go zig.',
  'Then Nova the cat comes padding through, her nightcap floppy, starry blue. The cap is two sizes too big. It slips right down over her eyes. Bonk! She bumps the door, pushes it up, and purrs, “Let’s go!”',
  'And Teddy too, all dressed in spots: red spots, pink spots, polka dots! {name} lifts Teddy way up high, takes a big breath, and gives the cry, and everybody joins the call:',
  '“PAJAMA, PAJAMA, MARCH TO BED!” Stomp goes Dad, and bounce goes Ted. Pad goes Nova, soft and neat, and {name} leads with marching feet, around the table, past the fridge, across the rug like a woolly bridge.',
  'Into the bathroom, two by two. Brush the top teeth, the bottom too. Scrub, scrub, scrub, then rinse and spit, and wave your toothbrush, just a bit! The toothbrush flags go up and down.',
  'Everybody wiggles hips and knees and sways like tall trees in a breeze. Shake your shoulders! Shake your toes! Dad does a twirl. Nova strikes a pose, her cap slips, she bumps poor Ted, and Teddy does a flop, flop, flop!',
  '“PAJAMA, PAJAMA, MARCH TO BED!” The stairs go up like a hill ahead. Step and step and step and step, the parade climbs up with a huff and a hep. Fourteen stairs! (Dad counts them every night. It is always fourteen.)',
  'But now the march is getting slow. The stomps are soft, the stripes are low. Dad yawns a yawn as wide as a door. Nova’s cap slips down. This time she leaves it. Nobody’s marching much at all.',
  'Tiptoe, tiptoe, single file, past the laundry’s lumpy pile, past the sock that lost its twin, past the nightlight, warm and dim. The toothbrush flags are put away. The parade is nearly done today.',
  '“pajama… pajama… march to bed…” The parade call now is softly said. {name} whispers it, Dad whispers too, and Nova purrs it, small and blue. Teddy just nods a spotty head.',
  'Under the quilt, all in a row: Teddy and {name} and Nova, so. Dad tucks the corners, dims the light, and whispers, “Pajama Parade, goodnight.” Nova’s cap is over her eyes, which is where a nightcap goes.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'The bath is done, the ducks are dry, the moon is climbing up the sky. {name} hops out, wrapped warm and snug, and shouts across the bathroom rug: “It’s time! It’s time! Line up, everyone! The Pajama Parade has just begun!” Drip, drip, go the towels.',
  'Here comes Dad in stripy pants, blue and orange, made to dance. He toots a trumpet made of hands: “Ta-ra! Ta-ra! The pajama band!” His slippers flap, his stripes go zig, his tummy bounces, jiggle-jig.',
  'Then Nova the cat comes padding through, her nightcap floppy, starry blue. The cap is two sizes too big. It slips right down over her eyes. Bonk! She bumps the bathroom door, pushes it up, and purrs, “Let’s go! But not too fast. My paws are slow.”',
  'And Teddy too, all dressed in spots: red spots, pink spots, polka dots, a spot on each ear, a spot on the nose! {name} lifts Teddy way up high, takes a big breath, and gives the cry, and everybody, big and small, joins in the call:',
  '“PAJAMA, PAJAMA, MARCH TO BED!” Stomp goes Dad, and bounce goes Ted. Pad goes Nova, soft and neat, and {name} leads with marching feet, around the table, past the fridge, across the rug like a woolly bridge. Left, right, left!',
  'Into the bathroom, two by two. Brush the top teeth, the bottom too. Scrub, scrub, scrub, then rinse and spit, and wave your toothbrush, just a bit! The toothbrush flags go up and down, the proudest flags in all the town.',
  'Everybody wiggles hips and knees and sways like tall trees in a breeze. Shake your shoulders! Shake your toes! Dad does a twirl. Nova strikes a pose, her cap slips, she bumps poor Ted, and Teddy does a flop, flop, flop. Then {name} calls out, “Okay… and STOP!”',
  '“PAJAMA, PAJAMA, MARCH TO BED!” The stairs go up like a hill ahead. Step and step and step and step, the parade climbs up with a huff and a hep. Fourteen stairs! (Dad counts them every night. It is always fourteen.) Then, puff, they reach the upstairs hall.',
  'But now the march is getting slow. The stomps are soft, the stripes are low. Dad yawns a yawn as wide as a door. Nova’s cap slips down. This time she leaves it. Teddy’s spots look blurry and small, and nobody’s marching much at all.',
  'Tiptoe, tiptoe, single file, past the laundry’s lumpy pile, past the sock that lost its twin, past the nightlight, warm and dim. The toothbrush flags are put away. The parade is nearly done today. Shh, says the hall.',
  '“pajama… pajama… march to bed…” The parade call now is softly said. {name} whispers it, Dad whispers too, and Nova purrs it, small and blue. Teddy just nods a spotty head, and the whole parade climbs into bed.',
  'Under the quilt, all in a row: Teddy and {name} and Nova, so. Dad tucks the corners, dims the light, and whispers, “Pajama Parade, goodnight.” Nova’s cap is over her eyes, which, after all, is where a nightcap goes. The parade is through.',
];

export default {
  id: 'pajama-parade',
  title: 'The Pajama Parade',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'rhyme-chant',
  touches: ['dance-break', 'shout-along'],
  blurb:
    'Dad in stripes, Nova the cat in a nightcap, Teddy in polka dots: {name} leads the whole house in a marching, wiggling Pajama Parade that gets slower and slower… all the way to bed.',
  lesson: 'Bedtime can be a happy march together, and slowing down is part of the fun.',
  artStyle:
    'Bouncy cut-paper collage with crayon scribbles on top, on warm cream backgrounds, like a homemade parade poster. Patterned papers do the jokes: Dad’s blue-and-orange striped pajamas, Teddy’s red and pink polka dots, Nova’s floppy starry-blue nightcap, two sizes too big, with a red tassel and bobble, always sliding over her eyes. Toothbrushes held up like little flags with tiny paper pennants. The house is a simple cutaway: a bathroom with rubber ducks, a kitchen with a round table and a big humming fridge, a woolly striped rug, fourteen stairs drawn like a hill, a lumpy laundry pile, a single lost sock, a moon-shaped nightlight. Early pages are loud tangerine, raspberry and sunny yellow; the later pages fade to dusky blues and soft lilac as the parade slows. Nova is a slim grey cat with a soft starry glow. Joyful, rhythmic, cozy at the end.',
  scenes: [
    'A steamy bathroom with rubber ducks; the child in a towel, shouting, a moon in the little window.',
    'Dad marching in blue-and-orange striped pajamas, tooting a pretend trumpet with his hands.',
    'Nova the grey cat padding in, in a floppy starry-blue nightcap two sizes too big, slipping over her eyes as she bumps the door.',
    'The child lifting Teddy, dressed in red and pink polka dots, high in the air.',
    'The parade stomping in a line around the kitchen table, past the fridge, over a woolly rug.',
    'Everyone brushing teeth at the sink, then waving toothbrushes like flags.',
    'Dance break: Dad twirling, Nova’s cap slipping as she bumps Teddy over, the child mid-wiggle.',
    'The parade climbing fourteen stairs drawn like a hill, Dad counting on his fingers.',
    'The upstairs hall: Dad yawning hugely, Nova’s too-big cap slipped over her eyes, everyone slowing down.',
    'Tiptoeing single file past a lumpy laundry pile, a lost sock and a moon-shaped nightlight.',
    'Whispering the parade call in the dim bedroom doorway, Teddy nodding.',
    'Teddy, the child and Nova asleep under a quilt in a row, Nova’s nightcap pulled right over her eyes, Dad dimming the light.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'Which pajamas should {name} wear to lead the parade: rocket pajamas, or dinosaur pajamas?',
      options: [
        {
          icon: '🚀',
          label: 'Rocket pajamas',
          line: '{name} pulls on rocket pajamas. Zoom! Now, who else is coming?',
        },
        {
          icon: '🦕',
          label: 'Dinosaur pajamas',
          line: '{name} pulls on dinosaur pajamas. Rawr! Now, who else is coming?',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What dance move should {name} do for the dance break: a worm wiggle, or a spinning twirl?',
      options: [
        {
          icon: '🐛',
          label: 'Worm wiggle',
          line: '“Dance break!” shouts {name}, wiggling like a worm.',
        },
        {
          icon: '🌀',
          label: 'Spinning twirl',
          line: '“Dance break!” shouts {name}, twirling round and round.',
        },
      ],
    },
  ],
} satisfies StarterStory;
