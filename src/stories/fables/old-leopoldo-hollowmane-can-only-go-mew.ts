import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Two moons. Shh, {name}.',
  'Here is old lion.',
  'Big roar? Mew.',
  'Pfffbbt! Raspberry.',
  'Thud, thud. Clonk.',
  'HEE-HAW!',
  'Sad old lion.',
  'Here is the pompom.',
  'Is that brave?',
  'Sorry, sorry, sorry.',
  'Sorry, Leopoldo.',
  'Soft bed. Soft song.',
  'Mew. Smiles.',
  'Goodnight, {name}. Mew.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'The sun is going down. Two moons come up. {name} walks by with a little lantern.',
  'This is Leopoldo. He’s a very old lion. He has one gold tooth, and he wears soft slippers.',
  'He used to have a very loud roar. Now he takes a big breath, and out comes… “mew.”',
  'Here comes Snortimer the pig. The lion roared at him a long time ago. So now he makes a rude sound! Pfffbbt!',
  'Here comes Thudwick the bull. Thud, thud! He gets dust all over the lion’s slippers.',
  'Here comes Neddabelle the donkey. She yells in the lion’s ear! HEE-HAW!',
  '“They were scared of me when I was big,” says Leopoldo. “Now I’m old, and they’re all mean to me.”',
  'His slipper lost its fluffy ball. {name} finds it, and puts it back on. Pop!',
  '“He’s too tired to roar,” says {name}. “Is it nice to be mean to him?” They all look down. No, it’s not.',
  'Leopoldo has a list. “I was mean too,” he says. “I roared at all of you. I’m so sorry.”',
  '“My grandpa is old too,” says Snortimer. “I’m sorry.” The other two say they’re sorry too.',
  'They want to be nice to him now. They make him a soft bed out of grass, and they sing to him.',
  'Leopoldo tries to roar one last time. “Mew.” Nobody laughs at him. They all just smile.',
  'Goodnight, Leopoldo. Goodnight, moons. Goodnight, {name}. Shh… mew.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is the Hush Plain at sunset, with two moons rising. Here is {name}, walking softly with a little lantern.',
  'Here is old Leopoldo Hollowmane on his warm rock. Here is his silver mane, his gold tooth, his pompom slippers.',
  'Once his roar shook the trees. Here is his roar now. He breathes in deep, and out comes… “mew.”',
  'Here comes Snortimer the boar, who Leopoldo once roared at. He blows a big wet raspberry. Pfffbbt!',
  'Here comes Thudwick the bull, bell going clonk. He stamps dust all over Leopoldo’s slippers. Thud, thud.',
  'Here comes Neddabelle the donkey, daisies on her ears. She leans close and brays in his ear. HEE-HAW!',
  'Leopoldo closes his eyes. “When I was big, nobody dared. Now I’m old and tired, everybody does.”',
  'Here is {name}’s lantern beside the old lion. In its glow is a lost pompom. Pop! Back on the slipper.',
  '“Is it brave,” asks {name} gently, “to tease someone too tired to roar?” Nobody answers. Ears droop.',
  'Leopoldo pulls out a crinkled scroll. “My Sorry List. Sorry I roared at your birthday, Snortimer. Sorry, everybody.”',
  'Here is a long quiet. “My grandpa is old too,” sniffs Snortimer. Here are three soft sorries.',
  'Here is a bed of soft grass. Here is a warm breath on cold paws. Here is a hee-haw lullaby.',
  'Leopoldo tries one last roar. “Mew.” Nobody laughs at him. Everybody smiles with him.',
  'Goodnight, Snortimer. Goodnight, Thudwick. Goodnight, Neddabelle. Goodnight, Leopoldo. Goodnight, {name}. Shh… mew.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is the Hush Plain at the end of the day, purple and gold, with two moons rising over the long grass. Here is {name}, walking softly with a small lantern.',
  'Here is old Leopoldo Hollowmane, lying on his flat warm rock. Here is his mane, thin and silver as dandelion fluff. Here is his one gold tooth. Here are his pompom slippers.',
  'Once, Leopoldo’s roar could shake the trees. Here is his roar now. He breathes in deep, opens his mouth wide, and out comes… “mew.” He sighs and lies back down.',
  'Here comes Snortimer the boar, with a flower behind one tusk. Once, Leopoldo roared at his birthday picnic. Now Snortimer trots up and blows a big wet raspberry. Pfffbbt!',
  'Here comes Thudwick the bull, with a bell that goes clonk. Once, Leopoldo roared him out of the river. Now Thudwick stamps dust all over Leopoldo’s slippers. Thud. Thud. Clonk.',
  'Here comes Neddabelle the donkey, with daisies tucked behind her ears. Once, Leopoldo roared her right off her lunch. Now she leans close to his ear and brays. HEE-HAW!',
  'Leopoldo closes his eyes. “When I was big and loud,” he says quietly, “no one would dare. Now I am old and tired, and everyone does. That is the hardest part.”',
  'Here is {name}’s lantern, small and warm, beside the old lion. In its glow, something peeps out of the grass: a lost slipper pompom. Pop! Back on it goes. Leopoldo’s tail twitches.',
  '{name} turns to the three, very gently. “Is it brave to tease someone who is too tired to roar?” Nobody answers. Snortimer looks at his trotters. Neddabelle’s ears fold down.',
  'Then Leopoldo pulls out a long, crinkled scroll. “My Sorry List,” he whispers. “Snortimer: sorry I roared at your birthday. Thudwick: sorry about the river. Neddabelle: sorry about your lunch.”',
  'Here is a very long quiet. “My grandpa is old too,” sniffs Snortimer. “He can only go mew as well.” Here is a sorry from Thudwick. Here is a sorry from Neddabelle, very soft.',
  'Here is a bed of soft grass, from Snortimer. Here is a warm breath on cold paws, from Thudwick. Here is the quietest hee-haw lullaby, from Neddabelle. Here is {name}, fluffing the silver mane.',
  'Leopoldo opens one eye and tries one last roar. Out comes… “mew.” This time nobody laughs at him. Everybody smiles with him. It is the smallest, sleepiest roar on the plain.',
  'Goodnight, Snortimer. Goodnight, Thudwick. Goodnight, Neddabelle. Goodnight, old Leopoldo and your one gold tooth. Goodnight, two moons. Goodnight, little lantern. Goodnight, {name}. Shh… mew.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is the Hush Plain at the end of the day, purple and gold, with two moons rising slowly over the long grass. And here is {name}, walking softly with a small lantern that glows like a warm orange.',
  'Here is old Leopoldo Hollowmane, lying on his flat warm rock. Here is his mane, gone silver and thin as dandelion fluff. Here is his one gold tooth. Here are his slippers, with a pompom each. One is missing.',
  'Once, Leopoldo’s roar could shake the acacia trees. Here is his roar now. He takes a deep breath, opens his mouth wide, and out comes… “mew.” A very small mew. He sighs, and lies back down.',
  'Here comes Snortimer the boar, with a muddy snout and a flower behind one tusk. Once, Leopoldo roared at his birthday picnic. Now Snortimer trots right up and blows a big, wet raspberry. Pfffbbt! “Can’t roar now, can you?”',
  'Here comes Thudwick the bull, with a bell on his neck that goes clonk. Once, Leopoldo roared him right out of the river. Now Thudwick stamps and stamps, and dust settles on Leopoldo’s slippers. Thud. Thud. Clonk.',
  'Here comes Neddabelle the donkey, with daisies tucked behind her ears. Once, Leopoldo roared her right off her lunch. Now Neddabelle leans close to his ear and brays as loud as she can. HEE-HAW!',
  'Leopoldo closes his eyes. “When I was big and loud,” he says quietly, “no one would dare. Now I am old and tired, and everyone does. That is the hardest part of all.” A silver hair drifts away.',
  'Here is {name}’s lantern, small and warm, beside the old lion. In its glow, something peeps out of the grass: the lost slipper pompom. Pop! Back on the slipper it goes. Leopoldo’s tail twitches, just once.',
  '{name} turns to the three, very gently. “Is it brave to tease someone who is too tired to roar?” Nobody answers. Snortimer looks at his trotters. Thudwick’s bell stops clonking. Neddabelle’s ears fold down, daisies and all.',
  'Then Leopoldo reaches under his rock and pulls out a long, crinkled scroll. “My Sorry List,” he whispers. “Snortimer: sorry I roared at your birthday. Thudwick: sorry about the river. Neddabelle: sorry about your lunch.”',
  'Here is a very long quiet. “My grandpa is old too,” sniffs Snortimer, “and he can only go mew as well.” Here is Thudwick, saying sorry into his bell. Here is Neddabelle, saying sorry very, very softly.',
  'Here is a bed of soft grass, from Snortimer. Here is a warm breath on cold paws, from Thudwick. Here is the quietest hee-haw lullaby, from Neddabelle. And here is {name}, fluffing the silver mane like a pillow.',
  'Leopoldo opens one eye and tries one last roar. He breathes in, opens wide, and out comes… “mew.” This time, nobody laughs at him. Everybody smiles with him. It is the smallest, sleepiest roar on the plain.',
  'Goodnight, Snortimer. Goodnight, Thudwick. Goodnight, Neddabelle. Goodnight, old Leopoldo and your one gold tooth. Goodnight, two moons, and goodnight, little lantern. Goodnight, {name}. Shh… mew.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is the Hush Plain at the very end of the day, all purple and gold, with two moons rising slowly over the long grass. And here is {name}, walking softly through it with a small lantern that glows like a warm orange.',
  'Here is old Leopoldo Hollowmane, lying on his flat warm rock. Here is his mane, gone silver and thin as dandelion fluff. Here is his one gold tooth. Here are his slippers, with a pompom on each. Well, on one. The other pompom is missing.',
  'Once, Leopoldo’s roar could shake the acacia trees and rattle every nest. Here is his roar now. He takes a deep breath, opens his mouth wide, and out comes… “mew.” A very small mew. He sighs, and lies back down.',
  'Here comes Snortimer the boar, with a muddy snout and a flower stuck behind one tusk. Once, Leopoldo roared at his birthday picnic. Now Snortimer trots right up and blows a big, wet raspberry. Pfffbbt! “Can’t roar now, can you?”',
  'Here comes Thudwick the bull, with a bell on his neck that goes clonk. Once, Leopoldo roared him right out of the river. Now Thudwick stamps and stamps, until a cloud of dust settles all over Leopoldo’s slippers. Thud. Thud. Clonk.',
  'Here comes Neddabelle the donkey, with daisies tucked behind her long ears. Once, Leopoldo roared her right off her lunch. Now Neddabelle leans close to his ear, takes a big breath, and brays as loud as she possibly can. HEE-HAW!',
  'Leopoldo closes his eyes. “When I was big and loud,” he says quietly, “no one would dare. Now I am old and tired, and everyone does. That is the hardest part of all.” A single silver hair drifts away on the breeze.',
  'Here is {name}’s lantern, small and warm, beside the old lion. In its glow, something round and fluffy peeps out of the grass: the lost slipper pompom. Pop! Back on the slipper it goes. Leopoldo’s tail twitches, just once.',
  '{name} turns to the three, very gently. “Is it brave to tease someone who is too tired to roar?” Nobody answers. Snortimer looks down at his trotters. Thudwick’s bell stops clonking. Neddabelle’s ears fold slowly down, daisies and all.',
  'Then Leopoldo reaches under his rock and pulls out a long, crinkled scroll. “My Sorry List,” he whispers. He has been writing it for years. “Snortimer: sorry I roared at your birthday. Thudwick: sorry about the river. Neddabelle: sorry about your lunch.”',
  'Here is a very long quiet. “My grandpa is old too,” sniffs Snortimer, “and he can only go mew as well.” Here is Thudwick, saying sorry into his bell so it barely clonks. Here is Neddabelle, saying sorry very, very softly.',
  'Here is a bed of soft, sweet grass, carried by Snortimer. Here is a warm breath on cold old paws, from Thudwick. Here is the quietest hee-haw lullaby in the world, from Neddabelle. And here is {name}, fluffing the silver mane like a pillow.',
  'Leopoldo opens one eye and tries one last roar. He breathes in, opens wide, and out comes… “mew.” And this time, nobody laughs at him. Everybody smiles with him. It is the smallest, sleepiest, best roar on the whole plain.',
  'Goodnight, Snortimer. Goodnight, Thudwick. Goodnight, Neddabelle. Goodnight, old Leopoldo, and goodnight, your one gold tooth. Goodnight, two moons. Goodnight, little lantern, glowing low. Goodnight, {name}. Shh… mew.',
];

export default {
  id: 'old-leopoldo-hollowmane-can-only-go-mew',
  title: 'Old Leopoldo Hollowmane Can Only Go Mew',
  mood: 'bedtime',
  genre: 'fablesKindness',
  voice: 'hushed-list',
  touches: ['slow-down', 'kind-heroes', 'grumpy-heart'],
  source: {
    tale: 'The Old Lion',
    origin: 'Aesop’s Fables (Townsend no. 122)',
  },
  blurb:
    'Old Leopoldo Hollowmane’s once-mighty roar now comes out as a tiny “mew”, so the animals he used to scare line up to tease him. Then {name} asks one gentle question, and a crinkled Sorry List turns the evening into the softest bedtime on the plain.',
  lesson: 'Teasing someone who is old or tired isn’t brave: being gentle with them is.',
  artStyle:
    'Soft, glowing watercolor on rough cotton paper with loose wet-in-wet skies and fine ink details, growing darker and quieter page by page: the Hush Plain is a wide savannah of long golden grass, flat-topped acacia trees and a big flat sun-warmed rock, under a purple-and-gold dusk sky with two moons, one large and creamy, one small and pink, rising higher with each page until the last page is deep blue and nearly still. Palette of lavender, apricot, honey gold, dusky rose and deep indigo, with the child’s small lantern glowing warm orange on every page. Leopoldo Hollowmane is a big, bony, gentle old lion with a thin, wispy silver mane like dandelion fluff, droopy kind eyes, a single gold tooth that glints when he mews, and soft brown slippers with a fluffy orange pompom on each (one pompom missing until page 8). Snortimer is a stout brown boar with a muddy snout, small tusks and a pink flower tucked behind one tusk. Thudwick is a big black-and-white bull with a brass bell on a leather collar. Neddabelle is a grey donkey with a pale nose and white daisies tucked behind her long ears. Leopoldo’s Sorry List is a long, crinkled, cream scroll in shaky handwriting. Calm, tender, with a small smile on every page.',
  scenes: [
    'The Hush Plain at dusk under two rising moons; the child walking through long grass with a small glowing lantern.',
    'Old Leopoldo on his flat rock: wispy silver mane, one gold tooth, slippers with one orange pompom and one missing.',
    'Leopoldo opening his mouth wide for a roar; a tiny “mew” in small letters; the acacia trees not moving at all.',
    'Snortimer the boar, flower behind his tusk, blowing a raspberry at Leopoldo with little spray dots.',
    'Thudwick the bull stamping, bell swinging, a small dust cloud settling on Leopoldo’s slippers.',
    'Neddabelle the donkey with daisies behind her ears braying into Leopoldo’s ear; Leopoldo’s ear flattened.',
    'Leopoldo with eyes closed; a single silver hair drifting away on the breeze.',
    'The lantern beside the lion; the child finding the orange pompom in the grass and popping it back on a slipper.',
    'The child talking gently to the three; Snortimer looking at his trotters, Neddabelle’s ears folding down.',
    'Leopoldo unrolling a long crinkled scroll titled My Sorry List; the three peering at it, surprised.',
    'Snortimer sniffing, Thudwick holding his bell still, Neddabelle whispering; the sky a deeper blue.',
    'Snortimer carrying soft grass, Thudwick breathing warm air on Leopoldo’s paws, Neddabelle humming; the child fluffing the silver mane.',
    'Leopoldo with one eye open giving a tiny mew; everyone smiling, the gold tooth glinting in the lantern light.',
    'Everyone curled together on and around the rock under two high moons; the lantern turned low; all very still.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'Old Leopoldo feels sad. What should {name} do: sit close beside him, or hold the lantern up near him?',
      options: [
        {
          icon: '🤗',
          label: 'Sit beside him',
          line: '{name} sits down, close and quiet, beside the old lion.',
        },
        {
          icon: '🏮',
          label: 'Hold the lantern',
          line: '{name} holds the lantern up, warm and glowing, near the old lion.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'How should everyone help Leopoldo go to sleep, {name}: make a soft bed, or sing a quiet song?',
      options: [
        {
          icon: '🌾',
          label: 'Make a soft bed',
          line: '“Let’s make Leopoldo a soft bed,” whispers {name}.',
        },
        {
          icon: '🎵',
          label: 'Sing a quiet song',
          line: '“Let’s sing Leopoldo a quiet song,” whispers {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
