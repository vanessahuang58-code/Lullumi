import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Nana’s old dollhouse!',
  'Shrink! Tiny {name}!',
  'A cat elevator. Purr!',
  'Cupcakes! Hello, chef!',
  'A mermaid bath! Splash!',
  'Night room. Shh.',
  'The attic. So dark.',
  'Where’s a light, Nana?',
  'One little star.',
  'Up, up! It shines!',
  'A name on the wall!',
  'Your glasses, Nana!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s raining. Nana shows {name} her old dollhouse. She played with it when she was little. “Now, where are my glasses?” she says.',
  '“Let’s pretend we’re tiny,” says {name}. Shrink! It’s magic! Now {name} is so tiny that {name} can go in the dollhouse!',
  'Nana looks in the window with one big eye. “Is that a teapot?” she asks. She can’t see well without her glasses. It’s a cat! It’s an elevator that looks like a cat!',
  'The cat takes {name} up to the kitchen. A raccoon is making cupcakes. They’re as big as chairs!',
  'Next is the bathroom. There’s a mermaid in the tub! She waves at {name}. “Nana! There’s a mermaid in your dollhouse!”',
  'Next is the bedroom. It’s always night in there. Little stars glow up on the ceiling. The dolls are all asleep.',
  'Now {name} goes to the very top of the house. It’s so dark up there! The lamp has no light.',
  '“Every house needs a light at the top,” says Nana. “Can you find one?”',
  '{name} thinks of the stars in the bedroom. “Can one of you help, please?” The smallest star hops down!',
  '{name} goes up, up, up with the star, and puts it in the lamp. Now the room at the top is full of light!',
  'There’s a word on the wall! “I can’t read it,” says Nana. “I need my glasses.” “Nana!” says {name}. “They’re on your head!”',
  'Nana puts them on. The word is NANA! “I painted that when I was little!” Pop! {name} is big again and gives Nana a hug.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s a rainy day at Nana’s. Nana carries down her old dollhouse. “I had this when I was as small as you. Now, where are my glasses?”',
  '“Let’s pretend we’re tiny,” says {name}. “Shrink!” The rug grows huge, and {name} is standing at the little front door!',
  'Nana’s big eye squints through the window. “Hello down there! Is that a teapot?” It isn’t. It’s an elevator shaped like a cat, and it purrs.',
  'Purr-rr! Up to the kitchen, where Chef Crumpkin the raccoon is frosting cupcakes as big as armchairs. “Every room here is a world,” says Crumpkin.',
  'Next is the bathroom, with a pool for a mermaid named Nerys. “Nana! There’s a mermaid in your bath!” “Is there? I always hoped so.”',
  'In the bedroom, it’s always nighttime. Painted stars glow on the ceiling, and the dolls are snoring softly in their beds.',
  'Then the elevator purrs up to the attic. It’s dark up there. The tiny lamp has no light at all.',
  '“Every house needs a light at the top,” says Nana. “I can’t see a thing up there without my glasses. Can you find one, love?”',
  '{name} thinks of the night room, full of stars. {name} asks them very politely, and the smallest star hops down.',
  'Up, up, up goes the elevator. The little star climbs into the attic lamp, and the whole room shines!',
  'Words are painted on the attic wall. “I can’t read them,” says Nana. “Nana,” says {name}, “your glasses are on your head!”',
  'Nana pops them on. The wall says NANA. “I painted that when I was little!” Pop! {name} is big again, with frosting on that nose.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s a rainy, drippy day at Nana’s house. Nana carries her old dollhouse down from the attic and blows off the dust. “I had this when I was as small as you,” she says. “Now, where did I put my glasses?”',
  '“Let’s pretend we’re tiny,” says {name}. “Righto,” says Nana. “On three. One, two, three… shrink!” The rug grows huge, and {name} is standing at the little red front door!',
  'Nana’s big eye squints through the kitchen window. “Hello down there! Is that a teapot in the hall?” It isn’t. It’s an elevator shaped like a cat, with wire whiskers and a fluffy tail, and it purrs.',
  'Purr-rr! Up to the kitchen, where Chef Crumpkin the raccoon is frosting cupcakes as big as armchairs. “Every room in this house is a whole world,” says Crumpkin. “Try the lemon one.”',
  'Next is the bathroom, with a pool as blue as the sea. Nerys the mermaid flips her tail. “Nana! There’s a mermaid in your bath!” “Is there? I always hoped so.”',
  'In the bedroom, it’s always nighttime. Painted stars glow on the ceiling, a paper moon hangs on a thread, and the dolls snore softly under patchwork quilts.',
  'Then the cat elevator purrs all the way to the top. The attic is dark. Its tiny lamp has no light at all, and the room feels lonely and cold.',
  '“Every house needs a light at the top,” says Nana, squinting harder. “Mine too. But I can’t see a thing up there without my glasses. You’ll have to be my eyes, love.”',
  '{name} thinks of the night room, full of glowing stars. {name} asks them very politely, “Could one of you come and help?” The smallest star hops down.',
  'Up, up, up goes the purring elevator. The little star climbs into the attic lamp, wiggles to get comfy, and the whole attic shines warm and gold!',
  'Wobbly letters are painted on the attic wall. “What does it say?” asks Nana. “I can’t read it.” “Nana,” says {name}, “your glasses are on your head. They’ve been there all day.”',
  'Nana pops them on. The wall says NANA. “I painted that when I was little!” Pop! {name} is big again, with frosting on that nose. “Same time next rainy day?” “Same time. Bring your glasses.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s a rainy, drippy, nothing-to-do day at Nana’s house. Nana climbs down from her attic with her old dollhouse and blows off the dust. “I had this when I was exactly as small as you,” she says. “Now, where on earth did I put my glasses?”',
  '“Let’s pretend we’re tiny,” says {name}. “Righto,” says Nana, very serious. “On three. One, two, three… shrink!” The rug grows into a field, and {name} is standing at the little red front door!',
  'Nana’s big brown eye squints through the kitchen window. “Hello down there! Is that a teapot in the hall?” It isn’t. It’s an elevator shaped like a sleepy cat, with wire whiskers and a fluffy tail, and it purrs.',
  'Purr-rr! Up to the kitchen, where Chef Crumpkin the raccoon is frosting cupcakes as big as armchairs. “Every room in this house is a whole world,” says Crumpkin, licking the spoon. “Try the lemon one. It’s bossy.”',
  'Next is the bathroom, with a pool as blue as the deep sea and a shell for a soap dish. Nerys the mermaid flips her tail. “Nana! There’s a mermaid in your bath!” “Is there? I always hoped so.”',
  'In the bedroom, it’s always nighttime, even at lunch. Painted stars glow on the ceiling, a paper moon turns slowly on its thread, and the dolls snore softly under patchwork quilts.',
  'Then the cat elevator purrs all the way to the top. The attic is dark and dusty. Its tiny lamp has no light inside it at all, and the room feels lonely, like a cupboard nobody opens.',
  '“Every house needs a light at the top,” says Nana, squinting harder. “Mine too. My real attic is so dark I only go up for Christmas. And without my glasses I can’t see a thing. You be my eyes, love.”',
  '{name} thinks hard. Then {name} remembers the night room, full of glowing stars. {name} asks them very politely, “Could one of you come and help?” The smallest star yawns and hops down.',
  'Up, up, up goes the purring elevator. The little star climbs into the attic lamp, turns around twice like a puppy, and settles. The whole attic shines warm and gold!',
  'Wobbly letters are painted on the attic wall. “What does it say?” asks Nana. “I can’t read it.” Crumpkin coughs politely. Nerys coughs politely. “Nana,” says {name}, “your glasses are on your head. They’ve been there all day.”',
  'Nana pops them on. The wall says NANA. “I painted that when I was little!” she says. Pop! {name} is big again, with lemon frosting on that nose. “Same time next rainy day?” “Same time,” says {name}. “Bring your glasses.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s a rainy, drippy, nothing-to-do sort of day at Nana’s house. Nana climbs down from her attic with her old dollhouse in her arms and blows off the dust. “I had this when I was exactly as small as you,” she says. “Now, where on earth did I put my glasses?”',
  '“Let’s pretend we’re tiny,” says {name}. “Righto,” says Nana, very serious, the way grown-ups are when a game is important. “On three. One, two, three… shrink!” The rug grows into a field, and {name} is standing at the little red front door!',
  'Nana’s big brown eye squints through the kitchen window. “Hello down there! You’ll want the elevator, love. The stairs are only painted on. Is that it, the teapot?” It isn’t. It’s an elevator shaped like a sleepy cat, with wire whiskers, and it purrs.',
  'Purr-rr! Up to the kitchen, where Chef Crumpkin the raccoon is frosting cupcakes as big as armchairs. “Every room in this house is a whole world,” says Crumpkin, licking the spoon. “Try the lemon one. It’s bossy, but in a nice way.”',
  'Next is the bathroom, with a pool as blue as the deep sea and a scallop shell for a soap dish. Nerys the mermaid flips her silver tail. “Nana! There’s a mermaid in your bath!” “Is there?” says Nana. “I always hoped so.”',
  'In the bedroom, it’s always nighttime, even at lunch. Painted stars glow on the ceiling, a paper moon turns slowly on its thread, and the dolls snore softly under patchwork quilts made from Nana’s old dresses.',
  'Then the cat elevator purrs all the way to the top floor. The attic is dark and dusty. Its tiny brass lamp has no light inside it at all, and the room feels lonely, like a cupboard that nobody ever opens.',
  '“Every house needs a light at the top,” says Nana, squinting harder. “Mine too. My real attic is so dark I only go up once a year, for the Christmas things. And without my glasses I can’t see a thing. You’ll have to be my eyes, love.”',
  '{name} thinks hard. Then {name} remembers the night room, full of glowing stars with nothing to do but shine. {name} asks them very politely, “Could one of you come and help?” The smallest star yawns, stretches and hops down.',
  'Up, up, up goes the purring elevator. The little star climbs into the attic lamp, turns around twice like a puppy finding the right spot, and settles. The whole attic shines warm and gold, right into every dusty corner!',
  'Wobbly letters are painted on the attic wall. “What does it say?” asks Nana. “I can’t read it.” Crumpkin coughs politely. Nerys coughs politely. The cat elevator coughs too. “Nana,” says {name}, “your glasses are on your head. They’ve been there all day.”',
  'Nana pops them on. The wall says NANA. “I painted that when I was little!” she says. “I forgot!” Pop! {name} is big again, with lemon frosting on that nose. “Same time next rainy day?” “Same time,” says {name}. “Bring your glasses.”',
];

export default {
  id: 'dollhouse-where-every-room-was-a-world',
  title: 'The Dollhouse Where Every Room Was a World',
  mood: 'daytime',
  genre: 'magic',
  voice: 'family-talk',
  touches: ['tiny-world', 'pretend-turns-real'],
  blurb:
    'On a rainy day at Nana’s, {name} shrinks into her old dollhouse, where every room is a whole world and the attic at the top has lost its light.',
  lesson:
    'A little light can be shared, and sometimes what we’re looking for is right on top of our heads.',
  artStyle:
    'Soft, cozy gouache with fine colored-pencil outlines, like a beloved picture book found on a grandmother’s shelf. A tall cream dollhouse with a red front door and a round attic window; each room has its own palette: a butter-yellow kitchen piled with armchair-sized cupcakes, a sea-blue bathroom with a scallop-shell soap dish, an inky indigo bedroom with painted stars and a paper moon on a thread, a dusty brown attic that turns gold when lit. A purring elevator shaped like a sleepy tabby cat with wire whiskers. Chef Crumpkin is a plump raccoon in a tall white hat and a flour-dusted apron; Nerys is a small mermaid with a silver tail and seaweed-green hair. Nana is seen huge and kind through the windows: one big squinting brown eye, silver curls with red reading glasses perched on top the whole time, a cardigan with a missing button. Rain streaks the real window behind. Warm, funny, safe.',
  scenes: [
    'Nana carrying a dusty dollhouse down the attic ladder; rain on the window.',
    'Tiny {name} at the red front door, the rug huge like a field behind.',
    'Nana’s giant eye at the window; a purring cat-shaped elevator in the hall.',
    'Chef Crumpkin the raccoon frosting cupcakes as big as armchairs.',
    'Nerys the mermaid waving from a sea-blue bathtub pool.',
    'The always-night bedroom with painted stars and snoring dolls.',
    'A dark, dusty attic with an empty little brass lamp.',
    'Nana peering through the round attic window, thinking.',
    'The smallest star hopping down from the bedroom ceiling to {name}.',
    'The star settling into the lamp; the attic glowing gold.',
    'Crumpkin, Nerys and the cat elevator politely pointing at the glasses on Nana’s head.',
    '{name} big again, frosting on nose, hugging Nana by the dollhouse.',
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
      ask: 'How should {name} call the cat elevator: boop its nose, or scratch its chin?',
      options: [
        {
          icon: '👃',
          label: 'Boop its nose',
          line: 'Boop! {name} presses the cat’s soft pink nose.',
        },
        {
          icon: '🐈',
          label: 'Scratch its chin',
          line: 'Scritch-scratch! {name} scratches the cat’s chin.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} carry the little star: in a thimble, or in two cupped hands?',
      options: [
        {
          icon: '🪡',
          label: 'In a thimble',
          line: '{name} carries the star in a silver thimble, like a tiny lantern.',
        },
        {
          icon: '🤲',
          label: 'In cupped hands',
          line: '{name} carries the star in two cupped hands, warm and careful.',
        },
      ],
    },
  ],
} satisfies StarterStory;
