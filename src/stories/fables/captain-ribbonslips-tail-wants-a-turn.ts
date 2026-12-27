import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Roll call, {name}!',
  'Check, check, check. Jingle!',
  'Help! Squeak, squeak!',
  'Tail first. GO!',
  'SPLOSH! Shortcut!',
  'Snag! Berries!',
  'Socks! Jingle, jingle!',
  'A sticker eye!',
  'Eyes go first.',
  'Down, Tagalong!',
  'Heave! Out!',
  'No job too small!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Here’s a rescue squad! They help people. There’s Captain Blodwen. She’s a very long snake. There’s Scoopwell the bird. And there’s {name}!',
  'The Captain looks at her map three times. Way in the back is her tail, Tagalong. It has a bell. Jingle, jingle! It wants to go!',
  '“Help!” A little hedgehog named Prickwick is stuck in a deep well! “Let ME go first!” says Tagalong. “I want to lead!”',
  '“Fine,” says the Captain. So now the snake goes backwards, with the tail in front. Off they go!',
  'The tail goes right into the duck pond. SPLOSH! Everyone gets wet. “This way is faster!” says the tail.',
  'Next, the tail goes into some pointy bushes. Ouch! At least they have berries. Scoopwell fills his big beak with them.',
  'Next, the tail goes under some clothes on a line. Now everyone has socks on their heads!',
  'There’s a deep hole in front of them! {name} looks at the tail. “Your eye is just a sticker! You can’t see where you’re going!”',
  'They stop just in time! “The head has the eyes, so the head goes first,” says the Captain. “But we need you too, tail.”',
  'They get to the well. It’s deep! The tail is long and thin, so it can go all the way down.',
  'Jingle, jingle! That means pull! They all pull, and up comes Prickwick! He’s safe! Scoopwell gives him a berry.',
  'Now the Captain goes first, and the tail goes last. It jingles its bell. It’s so proud!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Roll call! Captain Blodwen Ribbonslip, the longest snake on Brambleby Bank. Scoopwell the pelican. And {name}, the spotter! No job too small!',
  'The captain checks her map once, twice, three times. Way at the back, her tail, Tagalong, jingles its bell. Hurry up!',
  '“Help!” Little Prickwick the hedgehog is stuck down the old well. Tagalong jingles. “Too slow! Why does the head always go first? Let me lead! I have an eye too!”',
  '“Fine,” sighs the captain. So the whole snake turns round, and off they go, tail first. Rescue squad, backwards… GO!',
  'Tagalong leads them straight into the duck pond. SPLOSH! Six ducks stare. “Shortcut!” says Tagalong. Jingle, jingle.',
  'Next, Tagalong leads them into the bramble patch. Snag, snag! Scoopwell fills his pouch with blackberries. “Scenic route!” says Tagalong.',
  'Next, Tagalong leads them under a washing line. Now the whole squad is wearing socks. “Disguises!” says Tagalong. Jingle.',
  'They are heading straight for the Wobbly Ditch! {name} looks through the binoculars. “Tagalong, your eye is only a sticker. You can’t see where you’re going!”',
  '“The head goes first,” says the captain, “because it has the eyes. But we still need you, Tagalong.”',
  'At the well, Tagalong is the thinnest, curliest part. It curls all the way down. “Grab on, Prickwick! Jingle means pull!”',
  'Jingle, jingle! Heave! Up comes Prickwick, safe and sound. Scoopwell opens his pouch. “Blackberry?” Prickwick takes three.',
  'Roll call! The captain at the front. Tagalong at the back, jingling proudly. No job too small, no snake too long!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Roll call! Captain Blodwen Ribbonslip, longest snake on Brambleby Bank, with a lamp on her head. Scoopwell the pelican, beak like a bucket. And {name}, the spotter! No job too small!',
  'Before every rescue, the captain checks her map. Then checks it again. Then once more. Way, way at the back, her tail, Tagalong, jingles its little bell. Hurry UP!',
  '“Help!” Little Prickwick the hedgehog has rolled down the old well at Cobble Corner. The captain unrolls her map. Tagalong jingles crossly. “Too slow! Let me lead! I have an eye too!”',
  '“Fine,” sighs the captain. So the whole long snake turns round, and off the squad goes, tail first, with Scoopwell and {name} hurrying behind. Rescue squad, backwards… GO!',
  'Tagalong leads them straight into the duck pond. SPLOSH! Six ducks stare. The captain has pondweed on her lamp. “Shortcut!” says Tagalong cheerfully. Jingle, jingle.',
  'Next, Tagalong leads them right through the bramble patch. Snag, snag, snag! Scoopwell gets prickles in his feathers and blackberries in his pouch. “Scenic route!” says Tagalong.',
  'Next, Tagalong leads them under a washing line. Now the whole squad is wearing socks: one on the lamp, two on Scoopwell, nine on the snake. “Disguises!” says Tagalong. Jingle.',
  'Now they are wiggling backwards toward the edge of the Wobbly Ditch! {name} looks through the binoculars, very closely. “Tagalong! That eye is a sticker. You can’t see a thing!”',
  'Everyone stops at the very edge. “It was a very good sticker,” mumbles Tagalong. “The head goes first,” says the captain, “because it has the eyes. But we still need you.”',
  'The captain leads, checking the map just once. At the well, her head is too wide to fit. But Tagalong is thin and curly. Down it goes. “Grab on, Prickwick! Jingle means pull!”',
  'Jingle, jingle! Heave! The captain pulls, Scoopwell pulls, {name} pulls. Up comes Prickwick, safe and sound and a bit dizzy. Scoopwell opens his pouch. “Blackberry?” Prickwick takes three.',
  'Roll call! The captain at the front, where the eyes are. Tagalong at the back, jingling proudly. Everyone in the right place. No job too small, no snake too long!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Roll call! Captain Blodwen Ribbonslip, the longest snake on Brambleby Bank, with a lamp on her head. Scoopwell the pelican, with a beak like a bucket. And {name}, the spotter, with binoculars! No job too small!',
  'Before every rescue, the captain checks her map. Then she checks it again. Then once more, just in case. Way, way at the back, her tail, Tagalong, jingles its little bell. Hurry UP!',
  '“Help! Help!” Little Prickwick the hedgehog has rolled down the old well at Cobble Corner. The captain unrolls her map. Tagalong jingles crossly. “Too slow! Let me lead for once! I have an eye too, you know!”',
  '“Fine,” sighs the captain. So the whole long snake turns round, and off the squad goes, tail first, with Scoopwell and {name} hurrying behind. Wiggling backwards is very tricky. Rescue squad, backwards… GO!',
  'Tagalong leads them straight into the duck pond. SPLOSH! Six ducks stare. The captain has pondweed dangling from her lamp. “Shortcut!” says Tagalong cheerfully. Jingle, jingle.',
  'Next, Tagalong leads them right through the middle of the bramble patch. Snag, snag, snag! Scoopwell gets prickles in his feathers and blackberries in his pouch. “Scenic route!” says Tagalong.',
  'Next, Tagalong leads them under a washing line on Clothespeg Lane. Now the whole squad is wearing socks: one on the lamp, two on Scoopwell, nine along the snake. “Disguises!” says Tagalong. Jingle.',
  'Now they are wiggling backwards toward the crumbly edge of the Wobbly Ditch! {name} looks through the binoculars, very, very closely. “Tagalong! That eye is a sticker. You can’t see a single thing!”',
  'Everyone stops at the very edge. A pebble plinks down. “It was a very good sticker,” mumbles Tagalong. “The head goes first,” says the captain, “because it has the eyes. But we still need you.”',
  'So the captain leads, checking the map just once. At the well, her head is far too wide to fit. But Tagalong is thin and curly, the best part for gripping. Down it goes. “Grab on, Prickwick! Jingle means pull!”',
  'Jingle, jingle! Heave! The captain pulls, Scoopwell pulls, {name} pulls. Up comes Prickwick, safe and sound and a little bit dizzy. Scoopwell opens his pouch. “Blackberry?” Prickwick takes three.',
  'Roll call! The captain at the front, where the eyes are. Tagalong at the back, jingling proudly, the best grip on Brambleby Bank. Everyone in the right place. No job too small, no snake too long!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Roll call! Captain Blodwen Ribbonslip, the longest snake on Brambleby Bank, with a rescue lamp strapped to her head. Scoopwell the pelican, with a beak like a bucket. And {name}, the spotter, with binoculars! No job too small, no snake too long!',
  'Before every rescue, the captain checks her map. Then she checks it again. Then once more, just in case the hills have moved. Way, way at the back, her tail, Tagalong, jingles its little brass bell. Hurry UP!',
  '“Help! Help!” Little Prickwick the hedgehog has rolled down the old well at Cobble Corner. The captain unrolls her map, slowly. Tagalong jingles crossly. “Too slow! Let me lead for once! I have an eye too, you know!”',
  '“Fine,” sighs the captain. So the whole long snake turns round, and off the squad goes, tail first, with Scoopwell and {name} hurrying behind. Wiggling backwards turns out to be very tricky. Rescue squad, backwards… GO!',
  'Tagalong leads them straight into the duck pond. SPLOSH! Six ducks stare in total silence. The captain has pondweed dangling from her lamp like a green moustache. “Shortcut!” says Tagalong cheerfully. Jingle, jingle.',
  'Next, Tagalong leads them right through the middle of the bramble patch. Snag, snag, snag! Scoopwell gets prickles in his feathers and a pouch full of blackberries. “Scenic route!” announces Tagalong, not at all bothered.',
  'Next, Tagalong leads them under a washing line on Clothespeg Lane. Now the whole squad is wearing socks: one on the lamp, two on Scoopwell, nine along the snake, all odd. “Disguises!” says Tagalong. Jingle.',
  'Now they are wiggling backwards toward the crumbly edge of the Wobbly Ditch! {name} looks through the binoculars, very, very closely, at the tip of the tail. “Tagalong! That eye is a sticker. You can’t see a single thing!”',
  'Everyone stops at the very edge. A pebble plinks down, and down. “It was a very good sticker,” mumbles Tagalong. “The head goes first,” says the captain gently, “because it has the eyes. But we still need you.”',
  'So the captain leads, checking the map just once, which is plenty. At the well, her head is far too wide to fit. But Tagalong is thin and curly, the best part for gripping. Down it goes. “Grab on, Prickwick! Jingle means pull!”',
  'Jingle, jingle! Heave! The captain pulls, Scoopwell pulls, {name} pulls. Up comes Prickwick, safe and sound, wrapped round the tail and a little bit dizzy. Scoopwell opens his pouch. “Blackberry?” Prickwick takes three.',
  'Roll call! The captain at the front, where the eyes are. Tagalong at the back, jingling proudly, the finest grip on Brambleby Bank. Prickwick wears the sticker now. Everyone in the right place. No job too small, no snake too long!',
];

export default {
  id: 'captain-ribbonslips-tail-wants-a-turn',
  title: 'Captain Ribbonslip’s Tail Wants a Turn (Jingle-Jingle!)',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'rescue-mission',
  touches: ['rescue-team', 'shout-along', 'kind-heroes'],
  source: { tale: 'The Snake’s Tail and Head', origin: 'Aesopic tradition' },
  blurb:
    'Captain Ribbonslip checks her map three times before every rescue, so her own tail grabs the lead and takes the whole squad backwards into a pond, a bramble patch and a washing line. Spotter {name} is the one who looks closely at the tail’s “eye”.',
  lesson: 'Let the one who can see the way lead, and be proud of the job that fits you best.',
  artStyle:
    'Bright, bouncy cut-paper collage with crayon scribbles for motion, in grass green, pond teal, blackberry purple and rescue orange, on Brambleby Bank: rolling paper hills, a duck pond, a thorny bramble patch, Clothespeg Lane with a washing line of odd socks, the crumbly Wobbly Ditch and a round stone well at Cobble Corner, under a pale daytime moon with a ring. Captain Blodwen Ribbonslip is a very long, lime-green snake with yellow diamond spots, a kind worried face and a round orange rescue lamp strapped to her head; she is so long that her tail is often on a different page. Her tail, Tagalong, has a little brass bell tied on with a red ribbon and a round googly-eye sticker stuck on its tip. Scoopwell is a tall white pelican in an orange rescue vest whose huge beak pouch bulges with kit (and later blackberries). Prickwick is a tiny brown hedgehog with a pink nose. The child wears an orange rescue vest and binoculars. A folded paper map appears in every early scene, more crumpled each time.',
  scenes: [
    'Roll call at the squad hut on Brambleby Bank: Captain Ribbonslip saluting with her lamp lit, Scoopwell standing tall, the child with binoculars; the tail is a long way off, waving its bell.',
    'The captain peering at her map for the third time, brow wrinkled; far behind, Tagalong tapping and jingling impatiently.',
    'A tiny hedgehog at the bottom of a round well; Tagalong pointing proudly at the googly-eye sticker on its tip.',
    'The whole snake turned round, tail first, setting off backwards; Scoopwell and the child jogging behind.',
    'SPLOSH: the squad in the duck pond, six staring ducks, pondweed hanging from the captain’s lamp like a moustache.',
    'Tangled in the bramble patch: prickles in Scoopwell’s feathers, his pouch filling up with blackberries.',
    'Wrapped in a washing line on Clothespeg Lane, everyone wearing odd socks, one sock on the lamp.',
    'Wiggling backwards toward the crumbly Wobbly Ditch; the child looking through binoculars at the sticker eye.',
    'Everyone stopped at the very edge, a pebble falling; Tagalong drooping, holding the peeled-off sticker.',
    'The captain at the front by the well, her head too wide; Tagalong curling all the way down to Prickwick.',
    'Captain, Scoopwell and the child heaving; Prickwick coming up hugging the tail; Scoopwell offering blackberries from his pouch.',
    'Roll call again at the hut: captain at the front, Tagalong jingling at the back, Prickwick wearing the googly-eye sticker on his nose.',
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
      ask: 'Who should lead the rescue, {name}: the head or the tail?',
      options: [
        {
          icon: '🔦',
          label: 'The head',
          line: '“The head!” says {name}. But Tagalong jingles and jingles.',
        },
        {
          icon: '🔔',
          label: 'The tail',
          line: '“The tail!” says {name}. Tagalong jingles with joy.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} stop the squad: shout STOP, or blow the rescue whistle?',
      options: [
        { icon: '✋', label: 'Shout STOP', line: '“STOP!” shouts {name}.' },
        { icon: '📯', label: 'Blow the whistle', line: 'PEEEP! goes the whistle.' },
      ],
    },
  ],
} satisfies StarterStory;
