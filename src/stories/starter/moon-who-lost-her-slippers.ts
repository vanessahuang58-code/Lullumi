import type { PageTexts, StarterStory } from './types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'At bedtime, the moon peeks in at {name}’s window. She looks wobbly and a little grumpy. “I can’t go to sleep,” she whispers. “My slippers fell down!”',
  '“I was tiptoeing over the rooftops,” the moon sighs, “and plop, plop, off they fell! My toes are cold, and when the moon can’t sleep, the whole sky stays awake.” The stars yawn.',
  '{name} wraps up in a cozy blanket and tiptoes into the garden. There is the first silver slipper, under a bush. But a little hedgehog is curled up inside it, snoring.',
  '“It’s the coziest bed I’ve ever had,” the hedgehog mumbles. So {name} gives him a fuzzy sock instead. He snuggles right in, and {name} takes the slipper.',
  'The second slipper is floating in the pond, and a frog is sitting in it like a little boat. “Row, row, row!” he croaks. {name} finds him a lily pad, and he hops on happily.',
  'Now {name} has both slippers. But how can they get all the way up to the moon? The moon smiles and lets down a long, shiny moonbeam, like a string.',
  '{name} hangs the slippers on the moonbeam, and up they float. The moon pulls them on and wiggles her toes. “Ahhh,” she sighs. One by one, the stars begin to yawn.',
  'The moon tucks herself under a fluffy cloud blanket. “Thank you, {name},” she whispers. “Sweet dreams.” {name} snuggles into bed with cozy toes too.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'At bedtime, the moon peeks in at {name}’s window. Tonight she looks wobbly and a little grumpy, and her glow keeps flickering. “I can’t go to sleep,” she whispers. “My slippers fell down to Earth!”',
  '“I was tiptoeing over the rooftops,” the moon explains, “and plop, plop, off they slipped! Now my toes are freezing. And when the moon can’t sleep, the whole sky stays awake.” Above her, a hundred stars yawn at once.',
  '{name} wraps up in a cozy blanket and tiptoes into the moonlit garden. Under the rosebush lies the first silver slipper. But a little hedgehog is curled up inside it, snoring like a tiny teakettle.',
  '“It’s the coziest bed I’ve ever had,” the hedgehog mumbles without opening his eyes. {name} thinks for a moment, then offers him a fuzzy striped sock instead. The hedgehog wriggles in, sighs happily, and {name} carries off the slipper.',
  'The second slipper is drifting across the pond, and a frog is sitting in it like a captain in a boat. “Row, row, row your shoe!” he croaks. {name} guides a lily pad over to him, and the frog hops aboard his new ship.',
  'Now {name} holds both slippers, damp and a little prickly. But how can they reach the moon, so very far away? The moon smiles and lowers a long, shimmering moonbeam, like a silver string dangling from the sky.',
  '{name} hooks the slippers onto the moonbeam, and up they float, higher and higher. The moon pulls them on and wiggles her toes. “Ahhh,” she sighs, and her glow turns soft and steady. One by one, the stars begin to yawn.',
  'The moon tucks herself under a fluffy cloud blanket. “Thank you, {name},” she whispers. “Sweet dreams.” Back in bed, {name} wiggles cozy toes under the covers, and the whole sky drifts off to sleep.',
];

export default {
  id: 'moon-who-lost-her-slippers',
  title: 'The Moon Who Lost Her Slippers',
  mood: 'bedtime',
  blurb:
    'The moon can’t sleep because her slippers fell to Earth. One is a hedgehog’s bed, the other a frog’s boat, and only a kind swap will get them back.',
  lesson: 'Sharing a little comfort helps everyone rest.',
  artStyle:
    'Soft, dreamy gouache picture-book painting with visible brush texture on warm paper: deep blue-violet night skies, a big round moon with a gentle sleepy face and rosy cheeks, puffy lavender clouds, tiny cream stars, a moonlit cottage garden with rosebushes and a round pond, warm golden window light. Rounded, cozy shapes, thin soft brown outlines, calm and quiet, nothing bright or busy.',
  scenes: [
    'A cozy bedroom at night: the child in pajamas sits up in bed, holding a soft blanket; outside the window, a big round moon with a sleepy, slightly grumpy face peeks in, her bare silver toes dangling below a cloud.',
    'The moon leans close to the window, pointing down at the rooftops; around her, many little stars with tiny faces are yawning; the child listens, chin on the windowsill.',
    'A moonlit garden: the child, wrapped in a blanket, kneels by a rosebush; a fluffy silver slipper lies underneath with a small hedgehog curled up asleep inside it.',
    'The hedgehog, eyes still closed and smiling, snuggles into a fuzzy striped sock; the child holds the silver slipper and smiles.',
    'A round pond lit by the moon: a silver slipper floats like a little boat with a cheerful green frog sitting in it; the child gently pushes a lily pad toward him.',
    'The child holds both silver slippers up toward the sky; a long shimmering moonbeam comes down from the smiling moon like a silver string.',
    'The two slippers float up the moonbeam into the sky; the moon wiggles her toes inside them, eyes closed in happiness; stars yawn one by one.',
    'The moon tucked under a fluffy lavender cloud blanket, eyes closed; below, the child asleep in bed with cozy toes peeking out from the covers; the hedgehog and frog asleep in the garden.',
  ],
  text: {
    '2-3': {
      simple: [
        'Hello, moon! Hello, {name}!',
        'Oh no. Her slippers fell.',
        'A hedgehog in a slipper!',
        'Here, have a sock.',
        'A frog in a slipper boat!',
        'Up, up the moonbeam!',
        'Warm moon toes. Ahhh.',
        'Goodnight, moon. Goodnight, {name}.',
      ],
      harder: [
        'The moon peeks in at {name}. She looks sleepy and sad.',
        '“My slippers fell down,” she says. “My toes are cold!”',
        '{name} finds a slipper. A hedgehog is sleeping in it!',
        '{name} gives the hedgehog a fuzzy sock. Snuggle!',
        'The other slipper is in the pond. A frog is in it!',
        'The moon sends down a moonbeam. Up go the slippers!',
        'The moon puts them on and wiggles her toes. Ahhh.',
        'The moon goes to sleep. Goodnight, {name}. Goodnight, moon.',
      ],
      challenging: [
        'At bedtime, the moon peeks in at {name}. She looks wobbly and grumpy.',
        '“My slippers fell down,” she whispers. “My toes are cold. I can’t sleep!”',
        '{name} tiptoes into the garden. A hedgehog is sleeping in a silver slipper!',
        '{name} gives the hedgehog a fuzzy sock. He snuggles in and smiles.',
        'The other slipper is floating in the pond. A frog is using it as a boat!',
        '{name} gives the frog a lily pad. Then the moon sends down a moonbeam string.',
        'Up float the slippers! The moon wiggles her toes. The stars start to yawn.',
        'The moon snuggles under a cloud. “Thank you, {name}.” Goodnight, cozy toes.',
      ],
    },
    '4-5': {
      simple: [
        'At bedtime, the moon peeks in at {name}’s window. “I can’t sleep,” she whispers. “I was tiptoeing over the houses, and my slippers fell off!”',
        '“Now my toes are cold,” says the moon. “And when I can’t sleep, the stars can’t sleep. So the whole sky is awake!”',
        '{name} tiptoes into the garden to look. Under a bush is a silver slipper. A little hedgehog is asleep inside it!',
        '“It’s so warm in here,” says the hedgehog. So {name} gives him a fuzzy sock to sleep in. He likes it! Now {name} can take the slipper.',
        'The other slipper is in the pond. A frog is using it as a boat! {name} finds him a big leaf to float on, and he gives back the slipper.',
        'Now {name} has both slippers. But the moon is so far up! So she sends down a long, shiny moonbeam, like a string made of light.',
        '{name} hangs the slippers on the moonbeam, and up they float! The moon puts them on and wiggles her toes. “Ahhh.” The stars start to yawn.',
        'The moon pulls a cloud over her like a blanket. “Thank you, {name}. Sweet dreams.” Now everyone has cozy toes, and everyone can sleep.',
      ],
      harder: [
        'At bedtime, the moon peeks in at {name}’s window. She looks wobbly and grumpy. “I can’t sleep,” she whispers. “My slippers fell down!”',
        '“I was tiptoeing over the rooftops, and off they slipped,” she sighs. “Now my toes are cold, and when I can’t sleep, the stars can’t sleep either.”',
        '{name} wraps up in a blanket and tiptoes into the garden. Under a bush is a silver slipper, with a little hedgehog snoring inside!',
        '“It’s so cozy,” the hedgehog mumbles. {name} gives him a fuzzy sock instead. He snuggles right in, happy as can be.',
        'The other slipper is floating in the pond, and a frog is sitting in it like a boat. {name} finds him a lily pad to sail on.',
        'Now {name} has both slippers. But the moon is so far away! The moon smiles and lowers a long, shiny moonbeam, like a string. “Hang them on this,” she says.',
        'Now the slippers can go home. {name} hangs the slippers on the moonbeam, and up they float. The moon wiggles her toes. “Ahhh,” she sighs. The stars begin to yawn.',
        'The moon tucks herself under a fluffy cloud. “Thank you, {name}. Sweet dreams.” {name} snuggles into bed with cozy toes too.',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: [
        'At bedtime, the moon peeks in at {name}’s window. Tonight she looks wobbly and rather grumpy, and her silvery glow keeps flickering like a tired lamp. “I can’t go to sleep,” she whispers. “My slippers fell all the way down to Earth!”',
        '“I was tiptoeing over the rooftops, trying not to wake anyone,” the moon explains, “and plop, plop, off they slipped! Now my toes are freezing. And you know, when the moon can’t sleep, the whole sky stays awake.” Above her, a hundred stars yawn at once.',
        '{name} wraps up in a cozy blanket and tiptoes into the moonlit garden. Under the rosebush lies the first silver slipper, soft as a cloud. But a little hedgehog is curled up inside it, snoring like a tiny teakettle.',
        '“It’s the coziest bed I’ve ever had,” the hedgehog mumbles, without even opening his eyes. {name} thinks for a moment, then offers him a fuzzy striped sock from the washing line. The hedgehog wriggles in, sighs happily, and {name} gently carries off the slipper.',
        'The second slipper is drifting across the pond, and a frog is sitting in it like a proud captain. “Row, row, row your shoe!” he croaks. {name} guides a wide lily pad over with a stick, and the frog leaps aboard his splendid new ship.',
        'Now {name} holds both slippers, a little damp and a little prickly. But how can they possibly reach the moon, so very far away? The moon smiles and lowers a long, shimmering moonbeam, like a silver string dangling all the way from the sky.',
        '{name} hooks the slippers onto the moonbeam, and up they float, higher and higher, past the chimney and the treetops. The moon pulls them on and wiggles her toes. “Ahhh,” she sighs, and her glow turns soft and steady. One by one, the stars begin to yawn.',
        'The moon tucks herself under a fluffy cloud blanket. “Thank you, {name},” she whispers. “Sweet dreams.” Back in bed, {name} wiggles cozy toes under the covers, while the hedgehog snores in his sock, the frog drifts on his lily pad, and the whole sky drifts off to sleep.',
      ],
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: [
        'At bedtime, the moon peeks in at {name}’s window. Tonight she looks wobbly and rather grumpy, and her silvery glow keeps flickering like a tired lamp. “I can’t possibly sleep,” she whispers. “My slippers have fallen all the way down to Earth!”',
        '“I was tiptoeing over the rooftops, trying not to wake anyone,” the moon explains, “when plop, plop, off they slipped! Now my toes are freezing. And when the moon can’t sleep, nobody in the sky can.” Above her, a hundred stars yawn at once, as if to prove it.',
        '{name} wraps up in a cozy blanket and tiptoes into the moonlit garden. Beneath the rosebush lies the first silver slipper, soft as a cloud. Unfortunately, a little hedgehog is curled up inside it, snoring like a tiny teakettle.',
        '“It’s the coziest bed I’ve ever had,” the hedgehog mumbles, without opening a single eye. {name} considers the problem, then offers him a fuzzy striped sock from the washing line. The hedgehog wriggles in, sighs contentedly, and {name} carries off the slipper.',
        'The second slipper is drifting across the pond, and a frog is perched in it like a proud ship’s captain. “Row, row, row your shoe!” he croaks. {name} nudges a wide lily pad toward him with a stick, and the frog leaps aboard his splendid new vessel.',
        'Now {name} holds both slippers, slightly damp and slightly prickly. But how can they possibly reach the moon, so impossibly far away? The moon smiles and lowers a long, shimmering moonbeam, like a silver string dangling from the sky.',
        '{name} hooks the slippers onto the moonbeam, and up they float, higher and higher, past the chimneys and treetops. The moon slips them on and wiggles her toes. “Ahhh,” she sighs, and her glow grows soft and steady. One by one, the stars begin to yawn.',
        'The moon tucks herself under a fluffy cloud blanket. “Thank you, {name},” she whispers. “Sweet dreams.” Back in bed, {name} wiggles cozy toes beneath the covers, while the hedgehog snores in his sock, the frog bobs on his lily pad, and the whole sky drifts gently to sleep.',
      ],
      challenging: [
        'At bedtime, the moon peeks in at {name}’s window. Tonight she looks wobbly and rather grumpy, and her silvery glow keeps flickering like a lamp that badly needs a rest. “I can’t possibly sleep,” she whispers mournfully. “My slippers have fallen all the way down to Earth!”',
        '“I was tiptoeing over the rooftops, trying very hard not to wake anyone,” the moon explains, “when plop, plop, off they slipped! Now my toes are freezing. And everyone knows that when the moon can’t sleep, nobody in the sky can.” Above her, a hundred stars yawn at once, as if to prove her point.',
        '{name} wraps up in a cozy blanket and tiptoes into the moonlit garden, where the grass is cool and the crickets are humming. Beneath the rosebush lies the first silver slipper, soft as a cloud. Unfortunately, a little hedgehog is curled up inside it, snoring like a tiny teakettle.',
        '“It’s the coziest bed I’ve ever had,” the hedgehog mumbles, without opening a single eye. {name} considers the problem carefully, then offers him a fuzzy striped sock from the washing line. The hedgehog wriggles in, sighs contentedly, and declares it even cozier. {name} carries off the slipper.',
        'The second slipper is drifting across the pond, and a frog is perched in it like a proud ship’s captain surveying the seas. “Row, row, row your shoe!” he croaks. {name} nudges a wide lily pad toward him with a stick, and the frog leaps aboard his splendid new vessel without a moment’s regret.',
        'Now {name} holds both slippers, slightly damp and slightly prickly. But how could anyone reach the moon, so impossibly far away? The moon smiles and lowers a long, shimmering moonbeam, like a silver string dangling from the sky, swaying gently in the night breeze.',
        '{name} hooks the slippers onto the moonbeam, and up they float, higher and higher, past the chimneys, the treetops and a very surprised owl. The moon slips them on and wiggles her toes. “Ahhh,” she sighs, and her glow grows soft and steady. One by one, the stars begin to yawn.',
        'The moon tucks herself under a fluffy cloud blanket and pulls it up to her chin. “Thank you, {name},” she whispers. “Sweet dreams.” Back in bed, {name} wiggles cozy toes beneath the covers, while the hedgehog snores in his sock, the frog bobs on his lily pad, and the whole sky drifts gently, gently to sleep.',
      ],
    },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'What should {name} take into the dark garden: a flashlight or a jar of fireflies?',
      options: [
        {
          icon: '🔦',
          label: 'A flashlight',
          line: '{name} clicks on a flashlight, and a little circle of light leads the way.',
        },
        {
          icon: '✨',
          label: 'A jar of fireflies',
          line: '{name} carries a jar of fireflies that blink hello, hello, hello.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} send the slippers up: with a gentle wish or a tiny tug?',
      options: [
        {
          icon: '🌟',
          label: 'A gentle wish',
          line: '{name} closes both eyes and makes a gentle wish for warm moon toes.',
        },
        {
          icon: '🧵',
          label: 'A tiny tug',
          line: '{name} gives the moonbeam a tiny tug, like ringing a very quiet bell.',
        },
      ],
    },
  ],
} satisfies StarterStory;
