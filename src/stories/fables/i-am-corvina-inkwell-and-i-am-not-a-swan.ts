import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am Corvina. KRUK!',
  'Swans. So white. Hmph.',
  '“Born this way, dear.”',
  'Wash! Wash! Still black.',
  'Brrr. Rumble.',
  'Moon-dust! Pfff!',
  '“Coo-roo!” I’m in!',
  'Coo… coo… yawn.',
  'KRUK-KRUK-KRAAA! Oops.',
  '“Doves only!”',
  '“Ravens only!”',
  '“Hello, {name}.”',
  'Pitter-patter. Black!',
  'KRUK! All’s well!',
  'Home. Snuggle.',
  'Goodnight, {name}. KRUK.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m Corvina. I’m a raven, a large black bird. I can copy any sound! Hello, {name}. KRUK!',
  'Every night I look at the swans. They’re so white and pretty. I look at my black feathers. Hmph.',
  '“How did you get so white?” I ask a swan. “I was born this way, dear,” she says. Hmph!',
  'It must be the water! So I go to live on the lake. I wash fifty times a day.',
  'Now I’m cold. I have to eat plants from the lake. Yuck! And I’m still black.',
  'So I have a new plan! I roll in white dust. Pfff! Now I look white.',
  'Doves are white. I can sound like a dove. “Coo-roo!” So they let me in!',
  'But doves go to bed so early! And they say “coo” all day long. Coo… coo… This is boring.',
  'Then a dove tells a funny joke. I laugh my real laugh. KRUK-KRUK! All the dust flies off me!',
  '“You’re not a dove!” say the doves. “Only doves can live here.” So I have to go.',
  'I fly home to my family. But I still have some dust on me. “Who’s that white bird? Only ravens live here!”',
  'I sit on a lamppost, all alone. {name} looks up at me. “Who do you miss?” asks {name}. I miss my family.',
  'Then it rains, soft and slow. The rain washes off the dust. I’m black again!',
  'I call out what my family calls out every night. “KRUK! All’s well!” They know my voice! It’s me!',
  'My granny gives me a hug. “We missed you,” she says. I tried to be a swan and a dove. But I like being me.',
  'The stars look so bright next to my black feathers. Goodnight, {name}. KRUK.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am Corvina Inkwell, a raven, black as the night between stars. Hello, {name}. I do impressions. KRUK!',
  'Every evening I watch the swans on Lantern Lake. White as milk. I look at my feathers. Hmph.',
  '“How do you get so white?” I ask Lady Glissade. “I was born this way, dear,” she says. I don’t believe her.',
  'It must be the water. So I leave my bell tower, move to the lake, and wash fifty times a day.',
  'Wrinkly toes. Pondweed for dinner. Yuck. I am the cleanest, coldest, hungriest raven ever. And still black.',
  'New plan! I roll in the pale moon-dust in the old crater. Pfff! Now I’m white-ish. Well, grey-ish.',
  'Ravens can copy sounds, so I copy a dove. “Coo-roo.” The doves of the lighthouse loft let me in!',
  'Dove life is very tidy. Bedtime at sunset. Cooing all day. Coo… coo… my beak gets tired.',
  'Then a dove tells a joke about a soggy biscuit. I laugh my real laugh. KRUK-KRUK-KRAAA! Dust puffs off.',
  '“You are NOT a dove!” say the doves, not unkindly. They show me the door. “Doves only, dear.”',
  'I fly home, still dusty. My family squints at me. “Who’s that pale thing? Ravens only.” Oh dear.',
  'I sit on a lamppost, belonging nowhere. {name} looks up and asks, “Which home do you miss most?”',
  'Pitter-patter. Soft rain falls. The dust washes away. The water finally does something! I am black again.',
  'It’s time for the night watch, so I call it. “KRUK! All’s well!” My family knows my voice at once!',
  'Granny Krawk tucks me in. “We missed your impressions.” I tried being a swan and a dove. Being me fits best.',
  'The stars twinkle brighter against my black feathers. Shh. KRUK… all’s well. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am Corvina Inkwell, a raven, black as the night between stars. Hello, {name}. I live in the old bell tower, and I am the best at impressions. Listen: a squeaky door. Eeee! KRUK!',
  'Every evening I watch the swans on Lantern Lake. White as milk. White as clouds. I look down at my own feathers. Black. Hmph. Nobody writes poems about black, do they?',
  '“How do you get so white?” I ask Lady Glissade, the oldest swan. “I was born this way, dear,” she says, very kindly. I do not believe her for one moment.',
  'It must be the water. So I leave my bell tower, and my job singing the night watch, and move to the lake. I wash fifty times a day. Splish, scrub, splosh.',
  'My toes go wrinkly. There’s only pondweed for dinner. Yuck. I am the cleanest, coldest, hungriest raven in the world. And still exactly as black as before.',
  'New plan! I roll in the pale moon-dust down in the old crater. Pfff! Pfff! Now I’m white-ish. Well. Grey-ish. In the dark, with one eye shut, almost a dove.',
  'Ravens can copy sounds, you know. So I copy a dove. “Coo-roo, coo-roo.” The doves of the lighthouse loft look at me, shrug, and let me in. I’m in!',
  'Dove life is very tidy. Bedtime at sunset. Seeds in neat rows. Cooing all day long. Coo… coo… My beak gets tired. My real voice feels squashed inside me.',
  'Then a dove tells a joke about a soggy biscuit, and it’s so funny I laugh my real laugh. KRUK-KRUK-KRAAA! A big cloud of moon-dust puffs off me.',
  '“You are NOT a dove!” say the doves, not unkindly, but very firmly. They show me the door with their wings. “Doves only, dear. Off you go.”',
  'I fly home to the bell tower, still dusty and pale. My family squints at me. “Who’s that? A ghost-pigeon? Ravens only, thank you.” Oh dear. Oh dear, oh dear.',
  'I sit on a lamppost, belonging nowhere, which is a very lonely place to sit. {name} looks up at me and asks a quiet question: “Which home do you miss most?”',
  'I know the answer straight away. Pitter-patter. A soft rain begins. The dust washes off, feather by feather. All that water finally does something! I am black again.',
  'The town clock strikes, and nobody is calling the night watch. So I fly up and call it. “KRUK! All’s well!” My family knows my voice at once. “Corvina!”',
  'Granny Krawk tucks me under her wing. “We missed your impressions, my pet.” I tried being a swan and I tried being a dove. Being me fits best.',
  'Up in the bell tower, the stars twinkle brighter against my black feathers. Lady Glissade was right, by the way. Shh, now. KRUK… all’s well. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am Corvina Inkwell, a raven, black as the night between stars. Hello, {name}. I live in the old bell tower, and I am the best in town at impressions. Listen: a squeaky door. Eeee! A sneezing cat. Pchh! KRUK!',
  'Every evening I watch the swans glide on Lantern Lake. White as milk. White as clouds. I look down at my own feathers. Black. Hmph. Nobody ever writes poems about black, do they?',
  '“How do you get so white?” I ask Lady Glissade, the oldest and slowest swan. “I was simply born this way, dear,” she says, very kindly. I do not believe her for one single moment.',
  'It must be the water. So I leave my bell tower, and my job singing the night watch, and move to the lake. I wash fifty times a day. Splish, scrub, splosh. Splish, scrub, splosh.',
  'My toes go wrinkly. My feathers go droopy. There’s only slimy pondweed for dinner. Yuck. I am the cleanest, coldest, hungriest raven in the world. And still exactly as black as before.',
  'New plan! I roll around in the pale moon-dust down in the old crater. Pfff! Pfff! Now I’m white-ish. Well. Grey-ish. In the dark, with one eye shut, I am almost a dove.',
  'Ravens can copy sounds, you know. It’s a real raven thing. So I copy a dove. “Coo-roo, coo-roo.” The doves of the lighthouse loft look at me, shrug, and let me in. I’m in!',
  'Dove life is very, very tidy. Bedtime at sunset. Seeds in neat rows. Cooing all day long. Coo… coo… My beak gets tired. My real, croaky voice feels squashed up inside me.',
  'Then a dove tells a joke about a soggy biscuit, and it’s so funny I forget myself and laugh my real laugh. KRUK-KRUK-KRAAA! A big cloud of moon-dust puffs right off me.',
  '“You are NOT a dove!” say the doves, not unkindly, but very firmly. They sweep me to the door with their wings. “Doves only, dear. Off you go, now. Mind the step.”',
  'I fly home to the bell tower, still dusty and pale. My family squints at me. “Who’s that? A ghost-pigeon? Ravens only, thank you.” Oh dear. Oh dear, oh dear, oh dear.',
  'I sit on a lamppost, belonging nowhere, which is a very lonely place to sit. {name} looks up at me from the path below and asks one quiet question: “Which home do you miss most?”',
  'I know the answer straight away. Then, pitter-patter, a soft rain begins. The dust washes off, feather by feather. All that water finally does something useful! I am black again.',
  'The town clock strikes, and nobody is calling the night watch. So I fly up and call it, loud and croaky. “KRUK! All’s well!” My family knows my voice at once. “Corvina!”',
  'Granny Krawk tucks me under her big, scruffy wing. “We missed your impressions, my pet.” I tried being a swan, and I tried being a dove. Being me, it turns out, fits best.',
  'Up in the bell tower, the stars twinkle brighter against my black feathers. Lady Glissade was right, by the way. Don’t tell her. Shh, now. KRUK… all’s well. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'I am Corvina Inkwell, a raven, black as the night between the stars. Hello, {name}. I live in the old bell tower of Lantern Lake town, and I am the best in town at impressions. Listen: a squeaky door. Eeee! A sneezing cat. Pchh! KRUK!',
  'Every evening I watch the swans glide across Lantern Lake. White as milk. White as clouds. White as a fresh pillowcase. I look down at my own feathers. Black. Hmph. Nobody ever writes poems about black, do they?',
  '“How do you get so white?” I ask Lady Glissade, the oldest and slowest swan on the lake. “I was simply born this way, dear,” she says, very kindly. I nod politely. I do not believe her for one single moment.',
  'It must be the water. Obviously. So I leave my bell tower, and my job singing the night watch, and move down to the lake. I wash fifty times a day. Splish, scrub, splosh. Splish, scrub, splosh.',
  'My toes go wrinkly. My feathers go droopy. There’s only slimy pondweed for dinner, which is what swans like, apparently. Yuck. I am the cleanest, coldest, hungriest raven in the world. And still exactly as black as before.',
  'New plan! I roll around in the pale moon-dust down in the old crater at the edge of town. Pfff! Pfff! Now I’m white-ish. Well. Grey-ish. In the dark, with one eye shut, if you squint, I am almost a dove.',
  'Ravens can copy sounds, you know. It’s a real raven thing, and I’m very good at it. So I copy a dove. “Coo-roo, coo-roo.” The doves of the lighthouse loft look at me, shrug politely, and let me in. I’m in!',
  'Dove life is very, very tidy. Bedtime at sunset. Seeds in neat little rows. Cooing all day long, and nothing else. Coo… coo… My beak gets tired. My real, croaky, raven voice feels squashed up inside me like a sneeze.',
  'Then a dove tells a joke about a soggy biscuit, and it’s so funny that I forget myself completely and laugh my real laugh. KRUK-KRUK-KRAAA! A big cloud of moon-dust puffs right off me and makes everyone cough.',
  '“You are NOT a dove!” say the doves, not unkindly, but very, very firmly. They sweep me to the door with their soft white wings. “Doves only, dear. Off you go, now. Mind the step.” I mind the step. Then I trip on it.',
  'I fly home to the bell tower, still dusty and pale. My family squints at me. “Who’s that? A ghost-pigeon? Sorry, ravens only, thank you.” Oh dear. I tried so hard to fit in somewhere new that I don’t fit in at home.',
  'I sit on a lamppost, belonging nowhere at all, which is a very lonely place to sit. {name} looks up at me from the path below, under the lantern light, and asks one quiet question: “Which home do you miss most?”',
  'I know the answer straight away. Then, pitter-patter, a soft, warm rain begins. The moon-dust washes off, feather by feather, until it’s all gone. All that water finally does something useful! I am black again, from beak to tail.',
  'The town clock strikes nine, and nobody is calling the night watch. So I fly up and call it, loud and croaky and completely me. “KRUK! All’s well!” My family knows my voice at once. “Corvina! You’re back!”',
  'Granny Krawk tucks me under her big, scruffy wing. “We missed your impressions, my pet. Nobody does a squeaky door like you.” I tried being a swan, and I tried being a dove. Being me, it turns out, fits best.',
  'Up in the bell tower, the stars twinkle brighter against my black feathers, like sugar on a dark blanket. Lady Glissade was right, by the way. Please don’t tell her. Shh, now. KRUK… all’s well. Goodnight, {name}.',
];

export default {
  id: 'i-am-corvina-inkwell-and-i-am-not-a-swan',
  title: 'I Am Corvina Inkwell, and I Am Not a Swan (KRUK)',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'wry-first-person',
  touches: ['grumpy-heart', 'slow-down'],
  source: {
    tale: 'The Jackdaw and the Doves + The Raven and the Swan',
    origin: 'Aesop’s Fables (two fables woven together)',
  },
  blurb:
    'Corvina Inkwell is a raven who can do a squeaky door, a sneezing cat and a very convincing dove. She is also sure that if she washes enough, she will turn into a swan. She is wrong, and she will tell you so herself, with a little help from {name}.',
  lesson:
    'Pretending to be someone else can leave you belonging nowhere; being yourself fits best.',
  artStyle:
    'Soft, wry bedtime picture-book art in ink and wash with dry-brush feathers and a little white gouache for moonlight, in a palette of deep indigo, slate blue, lamplight amber, silvery moon-dust grey and swan white, getting darker, softer and more starry toward the end. Corvina Inkwell is a glossy black raven with a shaggy throat ruff, bright clever eyes and one feather on her head that always sticks up; when dusted, she is a lumpy grey with a black beak poking through and little puffs of dust around her. Lady Glissade is a stately, elderly white swan with a gentle droop to her neck and a knowing half-smile. The doves of the lighthouse loft are plump, neat and pale lilac-white, all sitting in tidy rows. Granny Krawk is a large, scruffy old raven with a grey-tipped beak and a shawl of fluffed feathers. Lantern Lake town has a crooked bell tower with a big clock, a striped lighthouse on the shore, a moon-dust crater at the edge of town and lamplit paths. Visual gags: Corvina scrubbing with a tiny brush, wrinkly toes, a dust cloud shaped like a dove leaving her, the dove she trips over at the door.',
  scenes: [
    'Night over Lantern Lake town: Corvina in the bell tower window doing an impression of a squeaky door, sound lines curling out; the child waving from the lamplit path.',
    'Corvina on a reed, glaring at a row of glowing white swans gliding past; a sulky thought bubble.',
    'Lady Glissade the old swan speaking gently; Corvina nodding with a very unconvinced face.',
    'Corvina scrubbing herself in the lake with a little brush, a tally of fifty marks on a rock, the empty bell tower in the distance.',
    'A soggy, droopy Corvina with wrinkly toes holding a strand of pondweed at arm’s length, still pitch black.',
    'Corvina rolling in pale moon-dust in the crater, a big grey cloud puffing up, ending up lumpy and grey.',
    'The striped lighthouse loft: a dusty grey Corvina cooing at the door while tidy doves peer out and shrug.',
    'Inside the loft at sunset: rows of neat sleeping doves and one wide-awake, bored grey raven with a tired beak.',
    'Corvina bursting into her real laugh, a big dust cloud puffing off her in the shape of a dove, doves coughing.',
    'The doves sweeping Corvina out of the door with their wings; Corvina mid-trip on the step.',
    'The bell tower: Corvina’s raven family squinting suspiciously at a pale, dusty bird.',
    'Corvina alone on a lamppost between the lighthouse and the bell tower; the child looking up and asking.',
    'Soft rain falling, the dust running off Corvina in grey streams, black feathers shining through.',
    'Corvina in the bell tower window singing the night watch beside the big clock, her family turning in delight.',
    'Granny Krawk tucking Corvina under her scruffy wing, the family snuggled close.',
    'A quiet starry night: the bell tower and Corvina’s black feathers dotted with reflected stars; far away on the lake, Lady Glissade asleep with a small smile.',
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
      ask: 'Washing didn’t work! What should {name} tell Corvina: try being yourself, or go and have some supper?',
      options: [
        {
          icon: '🪶',
          label: 'Try being yourself',
          line: '“Just be you,” calls {name}. I don’t listen. I have a new plan.',
        },
        {
          icon: '🍞',
          label: 'Go have some supper',
          line: '“Have some supper,” calls {name}. I don’t listen. I have a new plan.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Corvina is all alone on the lamppost. How should {name} help: sit nearby quietly, or wave up a hello?',
      options: [
        {
          icon: '🤫',
          label: 'Sit nearby quietly',
          line: '{name} sits quietly nearby, and I don’t feel quite so alone.',
        },
        {
          icon: '👋',
          label: 'Wave hello',
          line: '{name} waves up at me, and I don’t feel quite so alone.',
        },
      ],
    },
  ],
} satisfies StarterStory;
