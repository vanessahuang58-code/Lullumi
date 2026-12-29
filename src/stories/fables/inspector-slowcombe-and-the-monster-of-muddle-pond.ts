import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Case file, {name}!',
  'SPLOOSH! Monster!',
  'Clue one. Aha!',
  'Gulp. Puff!',
  'CLONK, CLONK!',
  'A goat? Puff!',
  'Ox! CLONK!',
  'Sorry, frogs.',
  'Big! Floating!',
  'Like being big?',
  'Heavy yoke.',
  'BRRROOOAAAK!',
  'Just me!',
  'Splash! Swim!',
  'Case closed!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Inspector Slowcombe finds things out. She’s a snail, so she’s very slow! {name} helps her.',
  '“A monster came to our pond!” say three little frogs. “It was so big! It went SPLOOSH!”',
  'They look for clues. {name} has a measuring tape. First, they find a footprint. It’s very, very big!',
  'Glorbetta is the mama frog. She wants to be the biggest. So she fills up with air! “Is it THIS big?” “Bigger!” say the little frogs.',
  'Next, they find some brown hair. Then they hear a sound. CLONK, CLONK! What is it?',
  '“It’s a goat with a bell!” says the Inspector. “No, it’s bigger!” say the frogs. So Glorbetta fills up with more air. GULP!',
  'They look in the field. There’s the monster! It’s not a monster. It’s a big ox with a bell. CLONK!',
  '“I’m sorry I splashed you,” says Oxbert the ox. “I can be as big as YOU!” says Glorbetta.',
  'GULP! GULP! Glorbetta takes in so much air that she floats up like a balloon!',
  'Now Glorbetta can’t float away. {name} asks the ox, “Do you like being so big?”',
  '“No,” says Oxbert. “I have to pull a heavy cart all day. I can’t hop or hide. I wish I were little.”',
  'Glorbetta thinks about that. Then she lets out all her air. “BRRRROOOAAAK!”',
  'Now she’s little again. “I’d rather be me,” she says. “I’d rather be me too,” says Oxbert.',
  'The work is done for the day. So Oxbert gets in the pond! The little frogs sit on his back.',
  '“It wasn’t a monster at all,” says the Inspector. “It’s good to be your own size.” The end!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Case file: The Monster of Muddle Pond. Detective: Inspector Slowcombe, a very slow snail. Assistant: {name}.',
  '“A monster splooshed our pond!” cry three froglets. “Big as a mountain!” Madame Glorbetta grabs her tape. “Bigger than ME?”',
  'Clue one: a giant split footprint. “Aha!” says the Inspector, too early. {name} measures it: three froglets long.',
  'Real fact: frogs can gulp air to look bigger. Glorbetta gulps. “THIS big?” “Bigger!” say the froglets.',
  'Clue two: brown hair. Clue three: a faraway CLONK. By the time the Inspector arrives, Glorbetta is melon-sized.',
  '“Aha! A hairy goat with a bell!” says the Inspector. “Bigger!” say the froglets. GULP. Glorbetta is pumpkin-sized now.',
  'In the field stands the monster: a huge brown ox with a wooden yoke and a bell. CLONK. “That’s him!”',
  '“I’m Oxbert,” rumbles the ox shyly. “Sorry about the sploosh.” Glorbetta puffs. “Pah! I can be as big as you!”',
  '“A frog has limits!” says the Inspector. “Not THIS frog!” GULP. Glorbetta grows bigger than a wheelbarrow, and floats!',
  '{name} asks Oxbert, “Do you like being big?” Oxbert lowers his head. Under his yoke, the fur is rubbed thin.',
  '“Big means pulling the cart all day,” says Oxbert. “I can’t hide or swim or hop. I wish I were small.”',
  'Glorbetta looks at the yoke. Out comes all her air in one giant croak: “BRRRROOOAAAK!” The reeds bend.',
  '“Being big isn’t everything,” says frog-sized Glorbetta. “I’d rather be me.” “Me too,” says Oxbert. “Plus a swim.”',
  'After work, {name} undoes the yoke’s buckle. Oxbert lies in the cool pond, with froglets on his back.',
  'The Inspector stamps the file. Be happy at your own size! “Exactly one snail,” she says. “Case closed!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Case file: The Monster of Muddle Pond. Detective: Inspector Bertilda Slowcombe, a snail with a doorbell on her shell. Assistant: {name}. Time to reach the pond: all morning.',
  '“A monster stepped in our pond!” cry froglets Pod, Dib and Tadlow. “SPLOOSH! Big as a mountain!” Their mother, Madame Glorbetta Ploppington, grabs her measuring tape. “Bigger than ME?”',
  'Clue number one: a giant footprint in the mud, split down the middle. “Aha!” says the Inspector, who always says aha first. {name} measures it: three froglets long.',
  'Real fact: a frog can gulp air to puff itself up and look bigger. Glorbetta gulps and swells. “THIS big?” “Bigger!” say the froglets. She gulps again, plum-sized.',
  'Clue number two: brown hair on a fence post. Clue number three: a faraway CLONK… CLONK. By the time the Inspector gets there, Glorbetta is round as a melon.',
  '“Aha!” says the Inspector. “Split feet, brown hair, a clonk… It’s a hairy goat with a bell!” “Bigger than a goat!” GULP. Glorbetta is pumpkin-sized. “THIS big?” “Bigger!”',
  'In the clover field stands the monster: huge and brown, with a wooden yoke on his shoulders and a brass bell. CLONK. Real fact: an ox chews each mouthful twice. “That’s him!”',
  '“Oh dear,” rumbles the monster shyly. “I’m Oxbert Furrowby. I only stepped in for a drink. Sorry!” But Glorbetta bounces up, puffing. “Pah! I can be as big as you!”',
  '“Madame,” says the Inspector, “a frog has limits!” “Not THIS frog!” GULP. Glorbetta is bigger than a wheelbarrow. Her toes lift off the grass. She’s floating!',
  'Then {name} asks Oxbert a question nobody has asked. “Do you like being big?” Oxbert lowers his head. Under the heavy yoke, his fur is rubbed thin.',
  '“Being big means I pull the cart all day,” says Oxbert. “The bell clonks so I can never hide. I can’t swim or hop. I always wished I were small like you.”',
  'Glorbetta stops mid-gulp. She looks at the yoke, then at her froglets. Out comes all the air in one giant croak: “BRRRROOOOAAAK!” The reeds bend. The notes blow away.',
  'Glorbetta is frog-sized again. “Being big isn’t everything,” she says. “It comes with a yoke. I’d rather be me.” “Me too,” says Oxbert. “But I’d love a swim.”',
  'After work, the farmer lets {name} undo the yoke’s buckle. Oxbert lies down in the cool pond. The froglets sit on his back. “Exactly one ox,” says Glorbetta. “Perfect.”',
  'The Inspector arrives at last and stamps the file. Monster: an ox. Lesson: be happy at your own size. She measures herself. “Exactly one snail. Case closed!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Case file: The Monster of Muddle Pond. Detective: Inspector Bertilda Slowcombe, a snail with a brass doorbell on her shell. Assistant: {name}, carrying the magnifying glass. Time taken to reach the pond: all morning.',
  'The witnesses: froglets Pod, Dib and little Tadlow. “A monster stepped in our pond! SPLOOSH! Big as a mountain!” Their mother, Madame Glorbetta Ploppington, whips out her measuring tape. “Was it bigger than ME?”',
  'Clue number one: a giant footprint in the mud, split down the middle. “Aha!” says the Inspector, who says aha before she knows anything. {name} measures it. It is as long as three froglets.',
  'Real fact: a frog can gulp air to puff itself up and look bigger. Glorbetta gulps and swells. “Was the monster THIS big?” “Bigger!” say the froglets. She gulps again, plum-sized and pleased.',
  'Clue number two: brown hair on a fence post. The Inspector slides there by lunchtime. Clue number three: a faraway CLONK… CLONK. By the time she hears it properly, Glorbetta is round as a melon.',
  '“Aha!” says the Inspector. “Split feet, brown hair, a clonk… It’s a huge hairy goat. With a bell.” “Bigger than a goat!” squeak the froglets. GULP. Glorbetta is pumpkin-sized. “THIS big?” “Bigger!”',
  'In the clover field stands the monster: enormous, brown, chewing slowly, with a wooden yoke on his shoulders and a brass bell. CLONK. Real fact: an ox chews each mouthful twice. “That’s him!” cries Tadlow.',
  '“Oh dear,” rumbles the monster shyly. “I’m Oxbert Furrowby. I only stepped in for a drink. Sorry about the sploosh.” But Glorbetta has bounced after them, puffing. “Pah! I can be as big as you!”',
  '“Madame,” says the Inspector, “a frog has limits!” “Not THIS frog!” GULP. Glorbetta is bigger than a wheelbarrow. Her toes lift off the grass. She starts to float like a big green balloon.',
  'Then {name} looks up at Oxbert and asks the question nobody has asked. “Do you like being big?” Oxbert is quiet. He lowers his head. Under the heavy yoke, his fur is rubbed thin.',
  '“Being big means I pull the farm cart all day,” says Oxbert. “The bell clonks so I can never hide. I can’t swim or hop. I always wished I were small like you.”',
  'Glorbetta stops mid-gulp. She looks at the yoke, then at her froglets. Out comes all the air in one giant croak: “BRRRROOOOOAAAAK!” The reeds bend. The bell rattles. The Inspector’s notes blow away.',
  'There she sits, frog-sized again. “Being big isn’t everything,” says Glorbetta. “It comes with a yoke. I’d rather be exactly me.” “Me too,” says Oxbert. “But I could really use a swim.”',
  'At the end of the workday, the farmer lets {name} undo the yoke’s big buckle. Oxbert lies down in the cool pond. The froglets sit on his back like an island. Glorbetta measures him. “Exactly one ox. Perfect.”',
  'The Inspector finally arrives and stamps the case file. Monster: an ox. Puffing: air. Lesson: be happy at your own size. She measures herself. “Exactly one snail. Aha. Case closed!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Case file: The Monster of Muddle Pond. Detective: Inspector Bertilda Slowcombe, a snail with a brass doorbell on her shell and her case notes rolled up inside. Assistant: {name}, who carries the magnifying glass. Time taken to reach the pond: all morning.',
  'The witnesses are three froglets: Pod, Dib and little Tadlow. “A monster stepped in our pond! SPLOOSH! As big as a mountain!” Their mother, Madame Glorbetta Ploppington, whips out her measuring tape. She measures everything. “Nonsense. Was it bigger than ME?”',
  'Clue number one: a giant footprint in the mud, split down the middle. “Aha!” says the Inspector, who always says aha before she knows anything. {name} measures it with the tape. It is as long as three froglets, nose to tail.',
  'Real fact: a frog can gulp air to puff itself up and look bigger. Glorbetta gulps. Glorbetta swells. “Was the monster THIS big?” The froglets shake their heads. “Bigger!” Glorbetta gulps again. She is now the size of a plum, and very pleased.',
  'Clue number two: a tuft of brown hair on the fence post. By the time the Inspector slides over there, it is lunchtime. Clue number three: a faraway CLONK… CLONK. By the time she hears it properly, Glorbetta is as round as a melon.',
  '“Aha!” says the Inspector. “Big split feet, brown hair, a clonk… The monster is a goat. A huge hairy goat. With a bell.” “Bigger than a goat!” squeak the froglets. GULP. Glorbetta puffs to the size of a pumpkin. “THIS big?” “Bigger!”',
  'Past the reeds, in the clover field, stands the monster: enormous, brown, chewing slowly, with a heavy wooden yoke on his shoulders and a brass bell. CLONK. Real fact: an ox chews each mouthful twice. “That’s him!” cries Tadlow.',
  '“Oh dear,” rumbles the monster shyly. “I’m Oxbert Furrowby. I only stepped in for a cool drink. Sorry about the sploosh.” But Glorbetta has bounced after them, puffing all the way. “Pah! I can be as big as you!” Now she is the size of a beach ball.',
  '“Madame,” says the Inspector, “a frog has limits!” “Not THIS frog!” GULP. Glorbetta is bigger than a wheelbarrow. Her toes lift off the grass. She is starting to float, wobbling in the breeze like a big green balloon. The froglets hide their eyes.',
  'Then {name} looks up at Oxbert and asks the question nobody has asked. “Do you like being big?” Oxbert is quiet for a long time. He lowers his great head. Under the heavy wooden yoke, his fur is rubbed thin.',
  '“Being big means I pull the farm cart all day,” says Oxbert. “The yoke stays on. The bell clonks so I can never hide. I can’t swim, and I can’t hop. I always wished I were small like you, free to go anywhere.”',
  'Glorbetta stops mid-gulp. She looks at the yoke. She looks at her three froglets. Then out comes all the air in one go, as the loudest croak Muddle Pond has ever heard: “BRRRRROOOOOOAAAAAK!” The reeds bend. The bell rattles. The Inspector’s notes blow away.',
  'And there she sits: a frog-sized frog. “Being big isn’t everything,” says Glorbetta, a little wobbly. “It comes with a yoke. I’d rather be exactly me.” “And I’d rather be exactly me,” says Oxbert, “but I could really use a swim.”',
  'At the end of the workday, the farmer lets {name} undo the yoke’s big buckle. Oxbert lies down in the cool shallows of Muddle Pond. The froglets sit on his back like an island. Glorbetta measures him, just for fun. “Exactly one ox,” she says. “Perfect.”',
  'The Inspector arrives on the last page, just in time, and stamps the case file. Monster: an ox. Puffing: air. Lesson: be happy at your own size. Then she measures herself with the tape. “Exactly one snail,” she says. “Aha. Case closed!”',
];

export default {
  id: 'inspector-slowcombe-and-the-monster-of-muddle-pond',
  title: 'Inspector Slowcombe and the Monster of Muddle Pond',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'case-file',
  touches: ['animal-detectives', 'ask-why'],
  source: { tale: 'The Ox and the Frog', origin: "Aesop's Fables (Townsend no. 69)" },
  blurb:
    'A monster has splooshed Muddle Pond, and the world’s slowest detective is on the case. Every time the froglets say “Bigger!”, their mother puffs herself up a bit more, until {name} asks the monster one question that lets all the air out.',
  lesson: 'Be happy at your own size; being somebody else comes with its own heavy load.',
  artStyle:
    'Chunky cut-paper collage with torn edges and visible paper textures (newsprint, tissue, corrugated card), pinned to a detective’s corkboard: each page has a CLUE tag on red string, a stamped CASE FILE label, and a growing row of Glorbetta silhouettes showing her size, plum, melon, pumpkin, beach ball, wheelbarrow. Palette of pond greens, mud brown, buttercup yellow and a crisp evidence-tag red, with a faint pale moon visible in the blue daytime sky. Setting: Muddle Pond with reeds and lily pads, a mossy fence post, and a clover field beyond. Inspector Bertilda Slowcombe is a small amber snail whose spiral shell has a tiny brass doorbell and a round porthole window, with rolled-up case notes poking out; she leaves a shiny silver trail and is always a few steps behind. Madame Glorbetta Ploppington is a bright green frog with a gold throat, wearing a yellow cloth measuring tape round her neck like a necklace, getting rounder and shinier as she puffs. Her froglets are Pod (spotty), Dib (stripy) and little Tadlow, who still has a stubby tadpole tail. Oxbert Furrowby is an enormous, gentle chocolate-brown ox with soft long eyelashes, a heavy pale wooden yoke across his shoulders, and a dented brass bell on a leather strap; when the yoke comes off, a rubbed-thin patch of fur shows. The farmer appears only as a friendly pair of boots and a straw sun-shade. Bright, funny and kind; nothing scary.',
  scenes: [
    'A corkboard title page: Inspector Slowcombe the snail with her doorbell shell, the child holding a big magnifying glass, a CASE FILE stamp, and a clock showing a whole morning gone.',
    'Three froglets on a lily pad waving their arms about a monster; Glorbetta pulling out her yellow measuring tape.',
    'A huge split hoofprint in the mud; the child measuring it with the tape while three froglets lie nose to tail beside it; the snail saying “Aha!”.',
    'Glorbetta puffing to plum size, a little fact box showing a frog gulping air; froglets shouting “Bigger!”.',
    'A tuft of brown hair on a fence post with a CLUE tag; CLONK letters floating from far away; the snail still sliding over; Glorbetta melon-round.',
    'The snail proudly pinning up a wrong sketch of a hairy goat with a bell; froglets shaking their heads; Glorbetta pumpkin-sized.',
    'The reveal: Oxbert the huge brown ox in the clover field with a wooden yoke and brass bell, chewing; tiny Tadlow pointing.',
    'Oxbert shyly apologising, head low; beach-ball Glorbetta bouncing up, puffing her cheeks at him.',
    'Glorbetta wheelbarrow-sized and floating off the grass; the snail waving her notes; froglets covering their eyes.',
    'The child looking up at Oxbert and asking; Oxbert lowering his great head to show the rubbed patch under the yoke.',
    'Oxbert describing his day: a little thought picture of him pulling a heavy cart, the bell clonking, wishing to hop on a lily pad.',
    'A gigantic BRRRROOOAAAK! croak bending the reeds, rattling the bell, and blowing the snail’s notes into the air.',
    'Glorbetta frog-sized again, a little wobbly, smiling; Oxbert smiling back.',
    'Evening light: the child undoing the yoke’s buckle; Oxbert lying in the cool shallows with the froglets sitting on his back like an island; Glorbetta measuring him.',
    'The snail stamping CASE CLOSED on the file and measuring herself with the yellow tape; everyone in the pond cheering.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'Follow that CLONK! How should {name} sneak after it: tiptoe through the reeds, or hop across the lily pads?',
      options: [
        {
          icon: '🌾',
          label: 'Tiptoe through reeds',
          line: '{name} tiptoes through the tall reeds.',
        },
        {
          icon: '🪷',
          label: 'Hop the lily pads',
          line: '{name} hops across the lily pads.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Glorbetta is floating away! How should {name} keep Glorbetta safe: hold on to a foot, or tie the measuring tape to a reed?',
      options: [
        {
          icon: '🦶',
          label: 'Hold on to a foot',
          line: '{name} holds on to Glorbetta’s foot.',
        },
        {
          icon: '📏',
          label: 'Tie tape to a reed',
          line: '{name} ties Glorbetta’s tape to a strong reed.',
        },
      ],
    },
  ],
} satisfies StarterStory;
