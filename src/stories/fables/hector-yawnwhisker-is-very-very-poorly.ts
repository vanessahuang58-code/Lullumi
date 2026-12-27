import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Pffft! Poor Hector.',
  '“Ooooh! Poorly!”',
  'Goat. Soup. In.',
  'Hedgehog. In.',
  'Donkey. In.',
  'Twins. Kazoos. In.',
  'Pig. Pillow. In.',
  '{name} sees footprints!',
  'In, in, in… out? No!',
  '“Just one more thing…”',
  'Creak… CRASH!',
  '“Not poorly!”',
  '“Sorry, Hector.”',
  '“Check the clues!”',
  'In and out!',
  'ACHOO! Soup, {name}?',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hector is a lion. He used to be big and strong, but now he’s old. The young animals tease him. Pffft! Hector is sad.',
  'Hector has an idea. He puts up a sign. It says SICK LION. COME AND SEE ME. BRING SOUP. But he isn’t really sick!',
  'Here’s the goat with some soup. She goes into the lion’s cave. She doesn’t come out!',
  'Here’s the hedgehog with a hot water bottle. He goes in after the goat. He doesn’t come out!',
  'Here’s the donkey with some grapes. He goes in after the hedgehog and the goat. He doesn’t come out!',
  'Here are the twins with their kazoos. They go in after the donkey, the hedgehog and the goat. They don’t come out!',
  'Here’s the pig with a pillow. She goes in after the twins, the donkey, the hedgehog and the goat. Nobody comes out!',
  'Now {name} and Binny the meerkat come with a get-well card. But {name} stops. There are lots of footprints in the mud. Look at them!',
  '“All the footprints go in,” says Binny. “None of them come out!” That’s strange! So they don’t go in.',
  '{name} peeks into the cave. Everyone is safe! But they’re so busy. “Do just one more thing for me,” Hector tells them. “Then one more.”',
  'There are too many animals in the cave! Creak… CRASH! They all fall out and roll down the hill in a big heap!',
  'Hector jumps right up. “You’re not sick!” they say. “No,” says Hector. “I’m just old. And I’m lonely.”',
  '“We’re sorry we teased you,” says the donkey. “It’s okay to be old. We were mean.”',
  '“We looked at the footprints before we went in,” says {name}. “It’s good to stop and look first,” says Binny.',
  'Now there’s a new sign. It says COME AND VISIT ON TUESDAYS. They all go in to play. And they all come out to go home!',
  'One day, Hector sneezes. ACHOO! Is it a trick? {name} looks at the footprints. They go in, and they come out. So he’s really sick! Let’s bring soup!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hector Yawnwhisker was once a mighty lion. Now he is old and creaky. The young animals blow raspberries at him. Pffft! Hector sighs.',
  'Hector has an idea. He hangs a sign on his cave: POORLY LION. VISITORS WELCOME. BRING SOUP. Then he moans. “Ooooh!”',
  'This is the goat with the parsnip soup, who went into the cave of the lion who said he was poorly. She did not come out.',
  'This is the hedgehog with the hot water bottle, who followed the goat with the soup, into the cave of the poorly lion.',
  'This is the donkey with the grapes, who followed the hedgehog with the bottle, who followed the goat with the soup. Nobody came out.',
  'These are the twins with the kazoos, who followed the donkey with the grapes, the hedgehog with the bottle and the goat with the soup!',
  'This is the pig with the pillow, who followed the twins, the donkey, the hedgehog and the goat. In she went. Nobody came out.',
  '{name} and Binny the meerkat arrive with a get-well card. {name} looks down. The mud is full of footprints, all pointing one way.',
  '“Hooves in. Paws in. Trotters in,” counts Binny. “Coming out… none!” So {name} and Binny stay outside and call, “Hello?”',
  'Inside, everyone is busy fanning, singing, reading, plumping and peeling. “Just one more thing before you go,” says Hector. And one more. And one more.',
  'The cave is too full. Goat, hedgehog, donkey, twins, pig and lion… CREAK… CRASH! Everyone tumbles out of the cave, down the hill, in a heap.',
  'Hector lands on top, quite bouncy. “You’re not poorly at all!” “No,” says Hector quietly. “I’m old. And it’s lonely, being teased.”',
  'The donkey shuffles his hooves. “Sorry, Hector. We teased you because you got old. That wasn’t brave. That was just mean.”',
  '“And we checked the clues before we walked in,” says {name}. “Footprints going in, none coming out,” says Binny. “Always check.”',
  'Now there is a new sign: VISITING DAY, TUESDAYS. Everyone comes in for cards and stories. Everyone goes home for tea.',
  'One Tuesday, Hector sneezes. ACHOO! Is it a trick? {name} checks the footprints. In… and out. In… and out. Soup for Hector, then!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hector Yawnwhisker was once the mightiest lion on Grumblestone Hill. Now he is old and creaky, with his mane in pink curlers. The young animals blow raspberries at him. Pffft! Hector sighs.',
  'Hector has an idea. He hangs a sign on his cave: POORLY LION. VISITORS WELCOME. BRING SOUP. Then he climbs into bed and moans, very loudly. “Ooooh, my poor paw!”',
  'This is the goat with the parsnip soup, who trotted into the cave of the lion who said he was poorly. “Just one more thing,” said Hector. She did not come out.',
  'This is the hedgehog with the hot water bottle, who followed the goat with the soup, into the cave of the lion who said he was poorly. Nobody came out.',
  'This is the donkey with the grapes, who was sorry about the raspberries, who followed the hedgehog with the bottle and the goat with the soup. In he went. Nobody came out.',
  'These are the twins with the kazoos, who followed the donkey with the grapes, the hedgehog with the bottle and the goat with the soup, into the cave of the poorly lion!',
  'This is the pig with the enormous pillow, who followed the twins, the donkey, the hedgehog and the goat. She squeezed in. Just. And nobody, nobody came out.',
  '{name} and Binny the meerkat arrive with a get-well card. {name} looks down at the muddy path. It is full of footprints, all pointing one way. Into the cave.',
  '“Hooves in. Paws in. Trotters in. Little bunny feet in,” counts Binny through her binoculars. “Coming out… none!” So {name} and Binny stay outside and call, “Hello? Hector?”',
  'Inside, everyone is busy. The goat fans, the hedgehog reads, the donkey peels grapes, the twins kazoo and the pig plumps. “Just one more thing before you go,” says Hector. Again. And again.',
  'The cave is far too full. Goat, hedgehog, donkey, twins, pig, pillow and lion… CREAK… CRACK… CRASH! The bed gives way, and everyone tumbles out of the cave and down the hill in a heap.',
  'Hector lands on top, quite bouncy for a poorly lion. “You’re not poorly at all!” says everyone. “No,” says Hector quietly. “I’m old. And it’s very lonely, being teased.”',
  'The donkey shuffles his hooves and straightens his bow tie. “Sorry, Hector. We teased you because you got old and slow. That wasn’t brave at all. That was just mean.”',
  '“And next time, we check the clues before we walk into a trick,” says {name}. “Footprints going in, none coming out,” says Binny, tapping her binoculars. “Always check.”',
  'So Hector paints a new sign: VISITING DAY, TUESDAYS. Everyone comes in for cards and stories, and Hector only cheats a little bit. Then everyone goes home for tea.',
  'One Tuesday, Hector sneezes. ACHOO! Is it another trick? {name} checks the footprints. In… and out. In… and out. “Really poorly this time,” says Binny. “Soup for Hector!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hector Yawnwhisker was once the mightiest lion on Grumblestone Hill. Now he is old and creaky, with his mane in pink curlers and a tartan cardigan. The young animals blow raspberries at him as they pass. Pffft! Hector sighs.',
  'Hector has an idea. He hangs a sign outside his cave: POORLY LION. VISITORS WELCOME. BRING SOUP. Then he climbs into bed, pulls up the quilt and moans, very loudly. “Ooooh, my poor, poor paw!”',
  'This is the goat with the parsnip soup, who trotted into the cave of the lion who said he was poorly. “Before you go, just one more thing,” said Hector. She did not come out.',
  'This is the hedgehog with the hot water bottle, who followed the goat with the parsnip soup, into the cave of the lion who said he was poorly. And nobody came out.',
  'This is the donkey with the grapes, who was sorry about the raspberries, who followed the hedgehog with the bottle and the goat with the soup. In he went, too. Nobody came out.',
  'These are the twins with the kazoos, who followed the donkey with the grapes, the hedgehog with the bottle and the goat with the soup, into the cave of the very poorly lion!',
  'This is the pig with the enormous pillow, who followed the twins, the donkey, the hedgehog and the goat. She squeezed in sideways. Just. And nobody, nobody, nobody came out.',
  '{name} and Binny the meerkat arrive with a homemade get-well card. {name} looks down at the muddy path. It is full of footprints, all of them pointing the same way. Into the cave.',
  '“Hooves in. Paws in. Trotters in. Little bunny feet in,” counts Binny through her binoculars. “Coming out… none! Zero!” So {name} and Binny stay outside, and call, “Hello? Hector?”',
  'Inside, everyone is very busy. The goat fans, the hedgehog reads aloud, the donkey peels grapes, the twins kazoo and the pig plumps. “Just one more thing before you go,” says Hector. Again. And again.',
  'The cave is far too full. Goat, hedgehog, donkey, twins, pig, pillow and lion… CREAK… CRACK… CRASH! The bed gives way, and everyone tumbles out of the cave and rolls down the hill in a heap.',
  'Hector lands right on top, quite bouncy for a poorly lion. “You’re not poorly at all!” says everyone at once. “No,” says Hector, quietly. “I’m old. And it’s very lonely, being teased all day.”',
  'The donkey shuffles his hooves and straightens his little bow tie. “Sorry, Hector. We teased you because you got old and slow. That wasn’t brave at all. That was just plain mean.”',
  '“And next time, we’ll check the clues before we walk into a trick,” says {name}. “Footprints going in, none coming out,” says Binny, tapping her binoculars. “Always, always check.”',
  'So Hector paints a new sign: VISITING DAY, TUESDAYS. Everyone comes in for cards and stories, and Hector only cheats a little bit, mostly by accident. Then everyone goes home for tea.',
  'One Tuesday, Hector sneezes. ACHOO! Is it another trick? {name} checks the footprints. In… and out. In… and out. “Really poorly this time,” says Binny, kindly. “Soup for Hector!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hector Yawnwhisker was once the mightiest lion on Grumblestone Hill. Now he is old and creaky, with his mane in pink curlers and a tartan cardigan with holes in the elbows. The young animals blow raspberries at him as they pass. Pffft! Hector sighs.',
  'Hector has a sneaky idea. He hangs a sign outside his cave: POORLY LION. VISITORS WELCOME. BRING SOUP. Then he climbs into bed, pulls the quilt up to his whiskers and moans, very loudly. “Ooooh, my poor, poor paw!”',
  'This is the goat with the parsnip soup, who trotted into the cave of the lion who said he was poorly. “Before you go, dear, just one more thing,” said Hector. And she did not come out.',
  'This is the hedgehog with the hot water bottle, who followed the goat with the parsnip soup, into the cave of the lion who said he was poorly. And nobody came out. Not a whisker.',
  'This is the donkey with the grapes, who was secretly sorry about the raspberries, who followed the hedgehog with the bottle and the goat with the soup. In he went, too. Nobody came out.',
  'These are the twins with the kazoos, who followed the donkey with the grapes, who followed the hedgehog with the bottle, who followed the goat with the soup, into the cave of the very poorly lion!',
  'This is the pig with the enormous pillow, who followed the twins, the donkey, the hedgehog and the goat. She squeezed in sideways, holding her breath. Just. And nobody, nobody, nobody came out.',
  '{name} and Binny the meerkat arrive with a homemade get-well card covered in glitter glue. {name} looks down at the muddy path. It is full of footprints, all of them pointing the same way. Into the cave.',
  '“Hooves in. Paws in. Trotters in. Little bunny feet in,” counts Binny through her binoculars. “Coming out… none! Zero! Not one!” So {name} and Binny stay right where they are, outside, and call, “Hello? Hector?”',
  'Inside, everyone is very busy. The goat fans, the hedgehog reads aloud, the donkey peels grapes, the twins kazoo and the pig plumps the pillows. “Just one more thing before you go,” says Hector. Again. And again. And again.',
  'The cave is far too full. Goat, hedgehog, donkey, twins, pig, pillow and lion… CREAK… CRACK… CRASH! The bed gives way, and everyone tumbles out of the cave and rolls down the hill in one enormous, kazooing heap.',
  'Hector lands right on top, very bouncy for a poorly lion. “You’re not poorly at all!” says everyone at once. “No,” says Hector, quietly, taking out a curler. “I’m old. And it’s very lonely, being teased all day.”',
  'The donkey shuffles his hooves and straightens his little bow tie. “Sorry, Hector. We teased you because you got old and slow, and we knew you couldn’t chase us. That wasn’t brave at all. That was just plain mean.”',
  '“And next time, we’ll check the clues before we walk into a trick,” says {name}. “Footprints going in, none coming out,” says Binny, tapping her binoculars wisely. “Always, always check. Even for soup.”',
  'So Hector paints a new sign: VISITING DAY, TUESDAYS. Everyone comes in for cards and stories, and Hector only cheats a little bit, mostly by accident. Then everyone goes home for tea, waving.',
  'One Tuesday, Hector sneezes, enormously. ACHOO! Is it another trick? {name} checks the footprints. In… and out. In… and out. “Really poorly this time,” says Binny, kindly. “Quick, everybody. Soup for Hector!”',
];

export default {
  id: 'hector-yawnwhisker-is-very-very-poorly',
  title: 'Hector Yawnwhisker Is Very, Very Poorly (Ooooh)',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'cumulative',
  touches: ['pile-up', 'grumpy-heart', 'animal-detectives'],
  source: {
    tale: 'The Old Lion + The Sick Lion',
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'An old lion in pink curlers hangs up a sign saying he is poorly. A goat goes in with soup. Then a hedgehog, a donkey, twins with kazoos and a pig with a pillow. Nobody comes out. {name} and a meerkat with binoculars look at the footprints.',
  lesson: 'Check the clues before you walk into a trick, and never tease someone for getting old.',
  artStyle:
    'Three-color risograph-style prints in tomato red, teal and sunflower yellow on cream paper, with grainy overlaps, slightly off-register outlines and bold shapes, so each page feels like a little poster. Grumblestone Hill is a round grassy hill with a muddy path leading up to a cave with a wooden door frame and a hand-painted sign; the footprints in the mud are drawn big and clear on every outside page. Hector Yawnwhisker is a huge, old, saggy lion with a droopy grey-gold mane rolled up in pink curlers, a red tartan cardigan with holes in the elbows, half-moon spectacles on a chain, and a fan of playing cards always in one paw. Binny is a small, upright meerkat with a big pair of binoculars around her neck and a pencil behind one ear. The visitors: a nimble white goat with a soup pot, a round hedgehog with a red hot water bottle, a grey donkey with a tiny yellow bow tie and a bunch of grapes, two small brown rabbit twins with kazoos, and a pink pig hugging a pillow bigger than she is. Inside the cave the visitors pile up page by page around Hector’s bed until the last ones are squashed against the ceiling.',
  scenes: [
    'Grumblestone Hill: an old lion in pink curlers and a cardigan sighing outside his cave while young animals blow raspberries and skip away.',
    'Hector hanging up a sign reading POORLY LION, VISITORS WELCOME, BRING SOUP, then flopping dramatically into bed.',
    'A white goat with a pot of parsnip soup trotting into the cave; her hoofprints pointing in.',
    'A hedgehog with a red hot water bottle following; two trails of footprints, both pointing in.',
    'A donkey in a yellow bow tie carrying grapes, looking a bit sorry; more prints pointing in.',
    'Two rabbit twins with kazoos hopping in after the others; a crowd of prints, all pointing in.',
    'A pig with an enormous pillow squeezing sideways through the cave door.',
    'The child and Binny the meerkat with a glittery get-well card, looking down at the muddy path full of prints all going one way.',
    'Binny peering through binoculars at the prints, counting on her claws; the child calling into the cave from a safe step outside.',
    'Cut-away view inside the cave: the goat fanning, the hedgehog reading, the donkey peeling grapes, the twins playing kazoos, the pig plumping pillows, Hector in bed holding up one claw for one more thing.',
    'The bed collapsing and everyone tumbling out of the cave and rolling down the hill in a big heap, kazoos flying.',
    'Hector bouncing on top of the heap, clearly not poorly; everyone pointing; Hector looking small and sad.',
    'The donkey straightening his bow tie and saying sorry to Hector; the others nodding.',
    'The child and Binny beside the footprints, Binny tapping her binoculars wisely.',
    'A new sign: VISITING DAY, TUESDAYS; everyone playing cards around Hector’s bed; Hector hiding a card up his sleeve.',
    'Hector sneezing a huge sneeze; the child checking the path, now full of prints going in AND out; everyone coming up the hill with soup.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 8,
      ask: 'What did {name} draw on the front of the get-well card: a big sun, or a lion with a crown?',
      options: [
        {
          icon: '🌞',
          label: 'A big sun',
          line: '{name} holds up the card with the big sun. Binny is staring at the ground.',
        },
        {
          icon: '👑',
          label: 'A lion with a crown',
          line: '{name} holds up the card with the crowned lion. Binny is staring at the ground.',
        },
      ],
    },
    {
      afterPage: 14,
      ask: 'Hector wants a picture on the new sign. What should {name} suggest: a teapot, or a deck of cards?',
      options: [
        {
          icon: '🫖',
          label: 'A teapot',
          line: '“A teapot!” says {name}. Hector gets out his paints.',
        },
        {
          icon: '🃏',
          label: 'A deck of cards',
          line: '“A deck of cards!” says {name}. Hector gets out his paints.',
        },
      ],
    },
  ],
} satisfies StarterStory;
