import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, {name}! Tidy Rufina.',
  '“So white! Want!”',
  '“Bye, crusts!”',
  'Scrub, scrub. Bubbles!',
  'Pop! Pop! Rumble.',
  'Achoo! Bye, white.',
  '“I’m a raven!” Mud.',
  'Rainbows, {name}!',
  '“Hidden rainbows!”',
  'Crusts! Yum!',
  'Scrub those knees.',
  'Black. White. Friends.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} meets Rufina. She’s a raven, a large black bird. She lives at the bakery. She likes to be very clean.',
  'Grenville is a swan. “You’re so white!” says Rufina. “I want to be white too!” “I like mud,” he says.',
  '“I’ll wash in your lake until I’m white!” she says. “But the bakery has warm bread!” says Grenville.',
  'Scrub, scrub, scrub! There are bubbles all over her. “Look! Now I’m white!” But it’s just the bubbles.',
  'Pop, pop, pop! All the bubbles are gone. She’s black again. And her tummy rumbles. She’s hungry!',
  'She puts it all over her. Now she’s white! But it tickles her nose. ACHOO! It all blows away.',
  'Grenville rolls in the mud. “Look! Now I’m black, like you!” “No,” says Rufina. “You’re just a muddy swan.”',
  'The sun comes out. “Rufina, look at your feathers!” says {name}. “They have rainbows in them!”',
  'They shine blue, and green, and purple! “I don’t have rainbows,” says Grenville. “Only black can do that.”',
  'They go back to the bakery. The baker saved lots of warm bread for Rufina!',
  '“I washed and washed, but I’m still me,” says Rufina. “And I like me! Now I’ll wash your muddy knees.”',
  'Rufina sits on top of the bakery, and she shines. Grenville keeps one muddy knee. See you tomorrow, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} meets Rufina Crustwick, a raven who lives on the bakery chimney. She polishes her beak twice before breakfast.',
  '“Grenville, you are so WHITE,” says Rufina. The swan looks down. “Am I? I was trying to be muddy.”',
  '“I will live on your lake and wash until I am white.” “And leave the warm crusts?” “Crusts are crumbs!”',
  'Scrub, scrub, scrub! Soon Rufina is covered in bubbles. “Look, Grenville! I am WHITE!” “Rufina… bubbles pop.”',
  'Pop. Pop. Pop. Rufina is black again. Her tummy rumbles. “What was that?” “Nothing. A frog,” says Rufina.',
  'She sticks it on everywhere, very neatly. Then her beak tickles. ACHOO! It all blows away across the lake.',
  'Grenville rolls in the mud. “Look! Now I am a raven!” Rufina sighs. “You are a very brown swan.”',
  'Rufina is tired and hungry. Then the sun comes out, and {name} gasps. “Rufina! Your feathers have rainbows!”',
  'Purple, blue and green shimmer on the black. “I don’t have rainbows,” says Grenville. “Only black can do that.”',
  'On Poppyseed Row, the baker has saved every crust. There is a tower of them now, still warm.',
  '“Washing didn’t change me,” says Rufina, munching. “I’m a raven. A shiny one.” Then she scrubs Grenville’s knees.',
  'Rufina shines on her chimney. Grenville keeps one knee muddy, for fun. “Same time tomorrow?” “Same time, {name}!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} meets Rufina Crustwick, a raven who lives on the bakery chimney on Poppyseed Row. She polishes her beak twice before breakfast and dusts the chimney pot with her tail.',
  'Down on the lake, Grenville the swan paddles past. “Grenville, you are SO white,” says Rufina. Grenville looks down at his knees. “Am I? I was trying to be muddy.”',
  '“I will move to your lake and wash until I am white like you.” “But the baker leaves you warm crusts every morning.” “Crusts are crumbs,” sniffs Rufina.',
  'Scrub, scrub, scrub! Rufina brings a brush and a whole bottle of bubble bath. Soon she is covered in foam. “Look, Grenville! I am WHITE!” “Rufina… bubbles pop.”',
  'Pop. Pop. Pop, pop, pop. Rufina is black again, only soggier. Her tummy gives a long rumble. “What was that?” asks Grenville. “Nothing. A frog,” says Rufina.',
  'She sticks it on everywhere, very neatly, in rows. For one proud moment she is white. Then her beak tickles. ACHOO! It all blows away like snow.',
  'Meanwhile, Grenville rolls in the mud. “Look! Now I can be a raven!” Rufina stares. “You are a very brown swan,” she says. “Oh,” says Grenville.',
  'Rufina nibbles pondweed. “Bleugh.” She is tired and hungry. Then the sun comes out, and {name} gasps. “Rufina! Your feathers have rainbows in them!”',
  'Purple, blue and green shimmer across the black, like the inside of a shell. “I don’t have rainbows,” says Grenville quietly. “Only black feathers can do that.”',
  'On Poppyseed Row, the baker has saved every single crust. There is a wobbly tower of them now, as tall as the chimney pot, and still warm.',
  '“All that washing didn’t change me one bit,” says Rufina, munching. “I’m a raven. A shiny one.” Then she gets her brush and scrubs Grenville’s muddy knees.',
  'Now Rufina shines on her chimney, and Grenville keeps one knee muddy, just for fun. “Same time tomorrow?” asks Grenville. “Same time,” says Rufina. “Bring {name}.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} meets Rufina Crustwick, a very tidy raven who lives on the bakery chimney on Poppyseed Row. She polishes her beak twice before breakfast and dusts the chimney pot with her tail feathers.',
  'Down on Glassmere Lake, Grenville Puddlefoot the swan paddles past. “Grenville, you are SO white,” says Rufina. Grenville peers down at his knees. “Am I? I was trying very hard to be muddy.”',
  '“I shall move to your lake and wash until I am white like you.” “But the baker leaves you warm crusts every single morning.” “Crusts are just crumbs,” sniffs Rufina. “Swans don’t need crusts.”',
  'Scrub, scrub, scrub! Rufina brings a brush, a sponge and a whole bottle of bubble bath. Soon she is foam from beak to tail. “Look, Grenville! I am WHITE!” “Rufina… bubbles pop.”',
  'Pop. Pop. Pop, pop, pop. Rufina is black again, only soggier. Her tummy gives a long, wobbly rumble. “What was that?” asks Grenville. “Nothing. A frog,” says Rufina. The frog shakes his head.',
  'She sticks it on everywhere, very neatly, in tidy little rows. For one proud moment she is completely white. Then her beak starts to tickle. ACHOO! It all blows away across the lake like snow.',
  'Meanwhile, Grenville has rolled in the mud. “Look! Now I can be a raven too!” Rufina stares at him. “You are a very brown swan,” she says. “Oh,” says Grenville, a little sadly.',
  'Rufina nibbles some pondweed. “Bleugh.” She is tired, damp and very hungry. Then the sun slides out from behind a cloud, and {name} gasps. “Rufina! Look! Your feathers have rainbows in them!”',
  'Purple, blue and green shimmer across the black, like the inside of a mussel shell. “I don’t have hidden rainbows,” says Grenville quietly. “Only black feathers can do that. I’ve always wanted them.”',
  'On Poppyseed Row, the baker has saved every single crust for Rufina, all week long. There is a wobbly tower of them now, as tall as the chimney pot, and somehow still warm.',
  '“All that washing didn’t change me one bit,” says Rufina, munching happily. “I’m a raven. A shiny one.” Then she fetches her brush and scrubs Grenville’s muddy knees, very gently. “Ooh,” he says. “Ticklish.”',
  'Now Rufina shines on her chimney, and Grenville keeps one knee muddy, just for fun. “Same time tomorrow?” asks Grenville. “Same time,” says Rufina. “Same black, same white. And bring {name}.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} meets Rufina Crustwick, a very tidy raven who lives on the bakery chimney on Poppyseed Row. She polishes her beak twice before breakfast, dusts the chimney pot with her tail feathers and lines up the sparrows by height.',
  'Down on Glassmere Lake, Grenville Puddlefoot the swan paddles past, humming. “Grenville, you are SO white,” says Rufina, a little crossly. Grenville peers down at his knees. “Am I? Oh dear. I was trying very hard to be muddy.”',
  '“I have decided,” says Rufina. “I shall move to your lake and wash until I am white like you.” “But the baker leaves you warm crusts every single morning.” “Crusts are just crumbs,” she sniffs. “Swans don’t need crusts.”',
  'Scrub, scrub, scrub! Rufina brings a brush, a sponge, a back-scratcher and a whole bottle of bubble bath. Soon she is foam from beak to tail. “Look, Grenville! I am finally WHITE!” Grenville winces. “Rufina… bubbles pop.”',
  'Pop. Pop. Pop, pop, pop. Rufina is black again, only soggier. Her tummy gives a long, wobbly rumble. “What was that?” asks Grenville. “Nothing. A frog,” says Rufina. In the reeds, the frog shakes his head very slowly.',
  'She sticks it on everywhere, very neatly, in tidy little rows, because Rufina does nothing untidily. For one proud moment she is completely white. Then her beak begins to tickle. ACHOO! It all blows away across the lake like a snowstorm.',
  'Meanwhile, Grenville has rolled happily in the mud. “Look, Rufina! Now I can be a raven too!” Rufina stares at him for a long moment. “You are a very brown swan,” she says. “Oh,” says Grenville, and his neck droops.',
  'Rufina nibbles some pondweed. “Bleugh.” She is tired, damp, cross and very, very hungry. Then the sun slides out from behind a cloud, and {name} gasps. “Rufina! Look at your wings! Your feathers have rainbows hiding in them!”',
  'Purple, blue and green shimmer across the black, like the inside of a mussel shell. Grenville sighs. “I don’t have hidden rainbows. Only black feathers can do that. I’ve wanted them all my life, Rufina. Why would you scrub them off?”',
  'On Poppyseed Row, the baker has saved every single crust for Rufina, all week long. There is a wobbly tower of them now, as tall as the chimney pot, and somehow still warm and smelling of toast.',
  '“All that washing didn’t change me one bit,” says Rufina, munching happily. “I’m a raven. A shiny one.” Then she fetches her brush and scrubs Grenville’s muddy knees, very gently, the way only a tidy raven can. “Ooh,” he says. “Ticklish.”',
  'Now Rufina shines on her chimney every sunny morning, and Grenville keeps one knee muddy, just for fun. “Same time tomorrow?” asks Grenville. “Same time,” says Rufina. “Same black, same white, same crusts. And do bring {name}.”',
];

export default {
  id: 'rufina-crustwick-is-scrubbing-very-hard',
  title: 'Rufina Crustwick Is Scrubbing Very Hard',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'grumpy-heart', 'ask-why'],
  source: { tale: 'The Raven and the Swan', origin: "Aesop's Fables (Townsend no. 32)" },
  blurb:
    'Rufina the raven is the tidiest bird on Poppyseed Row, and she has decided to scrub herself white. Grenville the swan would very much like to be muddy. Bubbles pop, tummies rumble, and {name} spots what was hiding in the black all along.',
  lesson: 'Scrubbing the outside can’t change who you are, and who you are already shines.',
  artStyle:
    'Crisp ink line with loose watercolor washes and little splashes of real soap-bubble texture, like a sunny comic strip. Palette: bakery cream, toast brown, lake teal, reed green, with jet black for Rufina and pure white for Grenville, and a secret shimmer of purple, blue and green that only shows on Rufina’s feathers in sunlight. Rufina Crustwick is a small, neat raven with a glossy black coat, a perfectly polished beak and a tiny brass scrubbing brush tied to her ankle with string; she always stands very straight. Grenville Puddlefoot is a large, soft, slightly rumpled white swan whose knees are always muddy brown, with a lily pad stuck somewhere different on every page. A plump green frog in the reeds watches everything with heavy eyelids. The bakery on Poppyseed Row has a striped awning and a crooked red chimney pot.',
  scenes: [
    'Rufina on the red chimney pot above a striped bakery awning, polishing her beak and dusting the pot with her tail; a row of sparrows lined up by height.',
    'Grenville the swan paddling past on the lake, muddy knees showing; Rufina glaring at how white he is.',
    'Rufina packing her scrubbing brush and leaving a little pile of warm crusts behind on the chimney; Grenville looking back at the crusts.',
    'Rufina at the lake’s edge, buried in foam from a giant bubble-bath bottle, wings raised in triumph; Grenville wincing.',
    'Bubbles popping one by one around a soggy black Rufina; a rumble line from her tummy; the frog in the reeds shaking his head.',
    'Rufina covered in neat rows of white fluff, then mid-sneeze, the fluff blowing over the lake like a snowstorm.',
    'Grenville rolled in mud, very brown and very pleased; Rufina staring flatly at him.',
    'A sunbeam breaking through cloud; the child pointing at Rufina’s wing, which glows with purple, blue and green.',
    'Close-up of Rufina’s shimmering feathers beside Grenville’s plain white wing; Grenville sighing.',
    'The bakery on Poppyseed Row with a wobbly tower of crusts on the chimney, as tall as the pot, steam curling off it.',
    'Rufina munching a crust, then gently scrubbing Grenville’s muddy knees with her tiny brush; Grenville giggling.',
    'Evening sun: Rufina shimmering on her chimney, Grenville below with one deliberately muddy knee, the child waving, crusts shared.',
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
      ask: 'What white thing should Rufina try next, {name}: dandelion fluff or chalk dust?',
      options: [
        {
          icon: '🌼',
          label: 'Dandelion fluff',
          line: 'Rufina gathers dandelion fluff.',
        },
        {
          icon: '🤍',
          label: 'Chalk dust',
          line: 'Rufina finds a pile of chalk dust.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} and the two pals get back to the bakery?',
      options: [
        {
          icon: '🦢',
          label: 'Ride on Grenville',
          line: '{name} rides on Grenville’s back, with Rufina on top.',
        },
        {
          icon: '🚶',
          label: 'Walk the lake path',
          line: '{name} walks the lake path, with Rufina hopping along.',
        },
      ],
    },
  ],
} satisfies StarterStory;
