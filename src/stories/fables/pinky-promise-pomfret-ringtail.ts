import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Pinky promise, {name}!',
  'Ribbons! Swish!',
  'Prickly Nettlebee.',
  'Flip! Squeak!',
  'Safe, little ant!',
  'Paws together!',
  'THUMP! Big bear!',
  'Pomfret runs!',
  'Curl up! Shh, {name}.',
  'Sniff, sniff!',
  'My SLIPPER!',
  'Whisper, whisper.',
  'Paws… together?',
  'Friends stay.',
  'Sorry, Nettlebee.',
  'Thank you, Antsy!',
  'Friends forever!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'They’re off to the fair! {name} has two friends. “Pinky promise, paws together! Friends forever, any weather!”',
  'Pomfret’s a raccoon. He has bows on his tail. He gets one for each promise he makes without fail.',
  'Nettlebee’s a hedgehog. She’s prickly and round. She helps every small thing in trouble she’s found.',
  'A bug’s on its back, so she flips it right through. Then, squeak! There’s an ant in a puddle, too!',
  'It’s Antsy the ant! {name} helps her get dry. “I’ll help you one day!” says the ant. “Bye-bye!”',
  'They walk through the wood, and they all call together, “Pinky promise! Friends forever, any weather!”',
  'THUMP! Here’s a bear! She has one slipper on. “Sniff, sniff!” says the bear. “My other one’s gone!”',
  'Zoom! Up a tree Pomfret goes, all alone. He doesn’t say bye. He leaves them on their own!',
  '“Curl up!” whispers {name}. Nettlebee curls up tight. She’s a round, prickly ball now. She’s hiding all right!',
  'The bear sniffs the ball. “Is it food? Is it mine? Is it my slipper? OUCH!” Prickles! They’re fine.',
  'Here comes little Antsy, with ants in a line! They carry a slipper. “That’s MINE!” says the bear. “MINE!”',
  'She puts on her slipper. She’s happy today! She whispers to Nettlebee, and then goes away.',
  'Down slides Pomfret. “Um… paws together?” he’ll say. “What did she tell you before she went away?”',
  '“She said, ‘Pick a friend who will stay when you’re scared, not one who runs off.’” So that’s what she shared.',
  '“I ran,” Pomfret says. “I’m sorry I did. Next time I’ll stay with you.” That’s what he said.',
  '“I told you!” says Antsy. “An ant can help too!” So be kind to small ones. They might just help you!',
  'They say it at the fair. Now they mean it, all together! “Pinky promise! Friends forever, any weather!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Off to the Glowberry Fair go {name} and two friends: “Pinky promise, paws together, friends forever, any weather!”',
  'Pomfret wears a black mask. “It’s just my face,” he’ll explain. On his tail fly bright ribbons, a long, fluttery train.',
  'Nettlebee the hedgehog is prickly and round. She helps every small thing in trouble she’s found.',
  'She flips a stuck beetle. “Come ON!” Pomfret cries. Then a squeak from a puddle! Who’s in there? Surprise!',
  'An ant named Antsy climbs out, dripping but dry-ish. “I’ll pay you back!” Her voice is quite high-ish.',
  'Into the Larchwood they march, calling together: “Pinky promise, paws together, friends forever, any weather!”',
  'THUMP! Here’s a big bear in a dressing gown, grumbly, with one slipper missing. “SNUFF!” she goes, rumbly.',
  'Up a tree zooms Pomfret, his ribbons a-flutter. He doesn’t say goodbye. Not a word, not a mutter.',
  '“Hedgehogs curl!” whispers {name}. So Nettlebee curls up as tight as a chestnut, all prickles and swirls.',
  'The bear sniffs the ball. “Is it a chestnut? A pear? Is it my SLIPPER?” Ouch! Prickles. Not there.',
  'Then a hundred ants march with a slipper so pink! “Your SLIPPER!” calls Antsy. Ants are strong, don’t you think?',
  'The bear wiggles her toes. “Ooh, that’s better!” She bends, whispers into the prickly ball, and off she wends.',
  'Down slides Pomfret, saying it in a small voice: “Pinky promise… paws together?” Then, “What did the bear whisper? Tell me!”',
  '“She said, pick a friend who will stay when it’s scary, not one who runs off.” Pomfret’s ribbons droop, weary.',
  '“What would a real friend do now?” {name} asks. Pomfret says sorry, and carries the kit with no fuss.',
  '“I told you!” says Antsy. “An ant can help too!” Be kind to the small, and your kindness comes back to you.',
  'At the fair, all together, they say it for real: “Pinky promise, paws together, friends forever, any weather!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Over Bumbleberry Ridge, to the Glowberry Fair, go {name} and two friends, with a song in the air: “Pinky promise, paws together, friends forever, any weather!”',
  'Pomfret wears a black mask. “It’s just my face,” he’ll explain. His tail flies with ribbons, a long, fluttery train. One for each pinky promise that Pomfret has made: to a frog, to a log, to a pink lemonade!',
  'Nettlebee Quillsworth is prickly and round, with a walnut-shell kit full of plasters she’s found. She can’t pass a small creature in trouble or need, so she stops, and she helps, at a very slow speed.',
  'A beetle is stuck on its back in the sun. Nettlebee flips it. “Hurry!” says Pomfret. “Come ON!” But then, from a puddle, a teeny-tiny shout: an ant spinning round and around and about!',
  'The ant scrambles up, all dripping but dry-ish. “I’m Antsy, and I’ll pay you back!” (Her voice is quite high-ish.) Pomfret just snorts. “Ha! I’d like to know how an ANT could help anyone. Come on, let’s go!”',
  'So into the Larchwood they march, two by two, with Antsy riding high on a prickle or two. And Pomfret calls loudly, as loud as can be: “Pinky promise, paws together, friends forever, any weather!”',
  'THUMP! THUMP! Through the trees comes a bear, big and grumbly, in a spotty pink dressing gown, sleepy and rumbly. One foot has a slipper. The other foot? Bare. “SNUFF, SNUFF! Where’s my slipper? I know it’s somewhere!”',
  'Up a tree whizzes Pomfret, his ribbons a-flutter, without a goodbye, not a word, not a mutter. Poor Nettlebee can’t climb, for her legs are too small, and her pinky-promise pal isn’t helping at all.',
  '“Hedgehogs curl!” whispers {name}. So Nettlebee curls, as tight as a chestnut, all prickles and swirls. Not a nose, not a toe, not a whisker in sight, and {name} keeps as still as the moon in the night.',
  'The bear sniffs the ball. “Is it a chestnut? A pear? A pincushion? Is it a brush for my hair?” She sniffs a bit closer, her nose all a-twitch. “Is it my SLIPPER?” It’s not. It’s too prickly. Itch!',
  'Then here comes a line of a hundred black ants, with Antsy at the front, doing a marching-ant dance. They’re carrying something all fluffy and pink. “Your SLIPPER!” calls Antsy. Ants are strong, don’t you think?',
  'The bear wriggles in, and she wiggles her toes. “Ooooh, that’s much better,” she sighs through her nose. She bends to the prickle-ball, whispers a word, then shuffles off humming, as light as a bird.',
  'Down slides Pomfret. “Phew! Pinky promise… paws together…” He says it quite quietly. “Friends forever… any weather?” He coughs. “So, what did the bear whisper? It looked like a lot!” Nettlebee uncurls, and she thinks on the spot.',
  '“She whispered, ‘A friend who runs off up a tree at the first sign of trouble’s no real friend, you see. Pick friends who stay close when the scary things come.’” And Pomfret’s bright ribbons hang droopy and glum.',
  '“What would a real friend do now?” {name} asks. Pomfret thinks hard, then gets on with his tasks: he unties every ribbon but one, red and new. “This one’s a real promise, Nettlebee. It’s for you.”',
  '“I told you,” says Antsy, “that an ant could help too!” “You did,” Pomfret says, “and you paid back on cue!” Nettlebee laughs. “When you’re kind to the small, the kindness comes back, and it’s not small at all!”',
  'At the Glowberry Fair, under lanterns that glow, they say it together, nice loud and nice slow: “Pinky promise, paws together, friends forever, any weather!” And the bear dances too, in two slippers. Together!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Over Bumbleberry Ridge, to the Glowberry Fair, go {name} and two friends, with a song in the air. Pomfret the raccoon shouts it loud as can be: “Pinky promise, paws together, friends forever, any weather!”',
  'Pomfret wears a black mask. “It’s not a mask, it’s my face,” he’ll explain. His ringed tail flies with ribbons, a long, fluttery train. There’s one for each pinky promise that Pomfret has made: to a frog, to a log, to a pink lemonade!',
  'Nettlebee Quillsworth the hedgehog is prickly and round, with a walnut-shell kit full of leaf plasters she’s found. She can’t pass a small creature in trouble or need, so she stops, and she helps, at a very slow speed.',
  'A beetle is stuck on its back in the sun, legs waving. Nettlebee flips it. “Hurry!” says Pomfret. “Come ON!” But then, from a puddle, a teeny-tiny shout: an ant spinning round and around and about!',
  'The ant scrambles up, all dripping but dry-ish. “I’m Antsy, and I’ll pay you back one day!” (Her voice is quite high-ish.) Pomfret just snorts. “Ha! I’d really like to know how an ANT could help anyone. Come on, let’s go!”',
  'So into the Larchwood they march, two by two, with Antsy riding high on a prickle or two. And Pomfret calls loudly, as loud as can be, while the larch trees all listen: “Pinky promise, paws together, friends forever, any weather!”',
  'THUMP! THUMP! Through the trees comes a bear, big and grumbly, in a spotty pink dressing gown, sleepy and rumbly. One foot has a fluffy slipper. The other foot? Bare. “SNUFF, SNUFF! Where’s my slipper? I know it’s somewhere!”',
  'Up a tree whizzes Pomfret, his ribbons a-flutter, without a goodbye, not a word, not a mutter. Poor Nettlebee can’t climb, for her legs are too small, and her pinky-promise pal isn’t helping at all. Not even a bit.',
  '“Hedgehogs curl up!” whispers {name}. So Nettlebee curls, as tight as a chestnut, all prickles and swirls. Not a nose, not a toe, not a whisker in sight, and {name} keeps as still as the moon in the night.',
  'The bear sniffs the ball. “Is it a chestnut? A pear? A pincushion? Is it a brush for my hair?” She sniffs a bit closer, her big nose a-twitch. “Is it my SLIPPER?” It’s not. It’s too prickly. Itch, itch!',
  'Then here comes a line of a hundred black ants, with Antsy at the front, doing a marching-ant dance. They’re carrying something all fluffy and pink. “Your SLIPPER!” calls Antsy. Ants are terribly strong, don’t you think?',
  'The bear wriggles her foot in, and she wiggles her toes. “Ooooh, that’s much better,” she sighs through her nose. She bends to the prickle-ball, whispers a word, then shuffles off humming, as light as a bird.',
  'Down slides Pomfret. “Phew! Pinky promise… paws together…” He says it quite quietly. “Friends forever… any weather?” He coughs. “So, what did the bear whisper? It looked like a lot!” Nettlebee uncurls, and she thinks on the spot.',
  '“She whispered, ‘A friend who runs off up a tree at the very first sign of trouble’s no real friend, you see. Pick friends who stay close when the scary things come.’” And Pomfret’s bright ribbons hang droopy and glum.',
  '“What would a real friend do now?” {name} asks. Pomfret thinks very hard, then gets on with his tasks: he unties every ribbon but one, red and new. “This one’s a real promise, Nettlebee. It’s just for you.”',
  '“I told you,” says Antsy, “that an ant could help too!” “You did,” Pomfret says, “and you paid back right on cue!” Nettlebee laughs. “When you’re kind to the small, the kindness comes back, and it’s not small at all!”',
  'At the Glowberry Fair, under lanterns that glow, they say it together, nice loud and nice slow: “Pinky promise, paws together, friends forever, any weather!” And the bear dances too, in two slippers, with a hundred ants. Together!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Over Bumbleberry Ridge, to the Glowberry Fair, go {name} and two friends, with a song in the air. Pomfret the raccoon shouts it loud as can be: “Pinky promise, paws together, friends forever, any weather! You can always count on me!”',
  'Pomfret wears a black mask. “It’s not a mask, it’s my face,” he’ll explain. His ringed tail flies with ribbons, a long, fluttery train. There’s one for each pinky promise that Pomfret has made: to a frog, to a log, to a pink lemonade, to a slug, to a mug, to a very nice spade!',
  'Nettlebee Quillsworth the hedgehog is prickly and round, with a walnut-shell kit full of leaf plasters she’s found. She can’t pass a small creature in trouble or need, so she stops, and she helps, at a very slow speed. (Pomfret taps his foot. Tap, tap, tap.)',
  'A beetle is stuck on its back in the sun, all six legs waving. Nettlebee flips it. “Hurry!” says Pomfret. “Come ON! The fair has a glowberry pie the size of a wheel!” But then, from a puddle, a teeny-tiny squeal: an ant, spinning round and around like a reel!',
  'The ant scrambles up, all dripping but dry-ish. “I’m Antsy, and I’ll pay you back one day!” (Her voice is quite high-ish.) Pomfret just snorts. “Ha! I’d really like to know how an ANT could help anyone with anything. Come on, let’s go!”',
  'So into the Larchwood they march, two by two, with Antsy riding high on a prickle or two. And Pomfret calls loudly, as loud as can be, while the larch trees all listen and a woodpecker keeps the beat: “Pinky promise, paws together, friends forever, any weather!”',
  'THUMP! THUMP! Through the trees comes a bear, big and grumbly, in a spotty pink dressing gown, sleepy and rumbly. One foot has a fluffy pink slipper. The other foot? Bare. “SNUFF, SNUFF! Where is my slipper? I know it’s around here somewhere!”',
  'Up a tree whizzes Pomfret, his ribbons a-flutter, without a goodbye, not a word, not a mutter. Poor Nettlebee can’t climb, for her legs are too small, and her pinky-promise pal isn’t helping at all. Not one tiny bit. Not even the ribbon for her.',
  '“Hedgehogs curl up when they’re worried!” whispers {name}. So Nettlebee curls, as tight as a chestnut, all prickles and swirls. Not a nose, not a toe, not a whisker in sight, and {name} keeps as still as the moon in the night.',
  'The bear sniffs the ball. “Is it a chestnut? A pear? A pincushion? Is it a brush for my hair?” She sniffs a bit closer, her big nose a-twitch. “Is it my SLIPPER?” It isn’t. It’s far too prickly. Itch, itch, itch!',
  'Then here comes a line of a hundred black ants, with Antsy at the front, doing a marching-ant dance. They’re carrying something all fluffy and pink, high over their heads. (Ants can lift many times their own weight!) “Your SLIPPER!” calls Antsy. Strong, don’t you think?',
  'The bear wriggles her foot in, and she wiggles her toes. “Ooooh, that’s so much better,” she sighs through her nose. She bends to the prickle-ball, whispers a word, then shuffles off humming, as light as a bird, to find her breakfast.',
  'Down slides Pomfret. “Phew! Pinky promise… paws together…” He says it quite quietly. “Friends forever… any weather?” He coughs. “So, what did the bear whisper? It looked like a lot!” Nettlebee uncurls, and she thinks on the spot.',
  '“She whispered, ‘A friend who runs off up a tree at the very first sign of trouble’s no real friend, you see. Pick friends who stay close when the scary things come.’” And all of Pomfret’s bright ribbons hang droopy and glum.',
  '“What would a real friend do now?” {name} asks. Pomfret thinks very hard, then gets on with his tasks: he unties every ribbon but one, red and new. “This one’s a real promise, Nettlebee. It’s just for you.” Then he carries her kit all the way.',
  '“I told you,” says Antsy, “that an ant could help too!” “You did,” Pomfret says, “and you paid back right on cue!” Nettlebee laughs. “When you’re kind to the small, the kindness comes back, and it’s not small at all!” Antsy takes a very small bow.',
  'At the Glowberry Fair, under lanterns that glow, they say it together, nice loud and nice slow: “Pinky promise, paws together, friends forever, any weather!” And the bear dances too, in two slippers, with a hundred ants on her head. Together!',
];

export default {
  id: 'pinky-promise-pomfret-ringtail',
  title: 'Pinky Promise, Pomfret Ringtail! (Paws Together)',
  mood: 'daytime',
  genre: 'fablesTogether',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'small-outsmarts-big', 'kind-heroes'],
  source: {
    tale: 'The Bear and the Two Travelers + The Ant and the Dove',
    origin: 'Aesop’s Fables (two fables woven together)',
  },
  blurb:
    'Pomfret the raccoon has a ribbon on his tail for every pinky promise he has ever made, so why is he up a tree when a grumbly bear in a dressing gown comes sniffing? Luckily {name} knows hedgehogs curl, and a very small ant has been waiting to pay somebody back.',
  lesson:
    'A true friend stays when things get scary, and a kindness to someone small comes back to you.',
  artStyle:
    'Bright, cheerful cut-paper collage with painted textures and visible paper edges, like a woodland pop-up book: Bumbleberry Ridge with round lilac moon-daisies, the tall pale-green Larchwood with feathery larch trees, and the Glowberry Fair hung with round glowing berry lanterns under a soft pink evening sky with a crescent moon. Palette of moss green, raspberry pink, mustard and lilac. Pomfret Ringtail is a lanky grey raccoon with a black mask across his eyes and a big striped ringed tail covered in dozens of tied ribbons of every color that flutter as he moves; by the end only one red ribbon is left, tied in a bow. Nettlebee Quillsworth is a small, round, brown hedgehog with cream face and tummy, a soft pointy nose, and a walnut-shell first-aid kit on a string full of leaf plasters; curled up she is a perfect spiky chestnut ball. Antsy Dashworthy is a tiny black ant with a cheerful face and one bent antenna, shown large in close-ups. The bear is a huge, fuzzy brown bear with sleepy half-closed eyes, wearing a spotty pink dressing gown and one fluffy pink slipper, later two. A woodpecker keeps the beat in the Larchwood. Bouncy, warm and full of little things to spot.',
  scenes: [
    'The child, Pomfret the raccoon and Nettlebee the hedgehog marching over Bumbleberry Ridge among moon-daisies, Pomfret singing with his paw in the air.',
    'Close-up of Pomfret pointing at his mask; his ringed tail fluttering with dozens of ribbons, each one labelled with a tiny picture: a frog, a log, a pink lemonade.',
    'Nettlebee with her walnut-shell kit, putting a leaf plaster on a daisy; Pomfret tapping his foot behind her.',
    'Nettlebee flipping a beetle the right way up; Pomfret pointing to the road; a tiny ant spinning on a twig in a puddle.',
    'Antsy the ant climbing out, dripping, waving a tiny fist and promising to pay them back; Pomfret laughing.',
    'The three marching into the feathery Larchwood, Antsy riding on Nettlebee’s prickles, a woodpecker drumming the beat.',
    'A huge bear in a spotty pink dressing gown and one pink slipper, sniffing the air between the trees.',
    'Pomfret zooming up a tree with ribbons streaming; Nettlebee at the bottom looking up, alone.',
    'Nettlebee curled into a tight prickly ball; the child keeping very, very still beside her.',
    'The bear sniffing the prickly ball with a puzzled face, imagining a chestnut, a pear and a hairbrush in thought bubbles.',
    'A long line of ants marching out of the ferns carrying a fluffy pink slipper high, Antsy leading.',
    'The bear happily wiggling her toes in two slippers, bending to whisper to the prickly ball.',
    'Pomfret sliding down the tree trunk looking sheepish, singing quietly; Nettlebee beginning to uncurl.',
    'Nettlebee telling what the bear whispered; Pomfret’s ribbons drooping like wet spaghetti.',
    'Pomfret untying all his ribbons except one red one and tying it on Nettlebee’s kit; then carrying the kit.',
    'Antsy taking a tiny bow on Nettlebee’s nose; Pomfret and Nettlebee laughing.',
    'The Glowberry Fair at dusk: the friends singing under glowing lanterns, the bear dancing in two slippers with ants on her head.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'How should {name} help the ant out of the puddle: float a leaf boat, or lay a twig bridge?',
      options: [
        {
          icon: '🍃',
          label: 'Float a leaf boat',
          line: '{name} floats a leaf boat right up to the spinning ant.',
        },
        {
          icon: '🪵',
          label: 'Lay a twig bridge',
          line: '{name} lays a twig bridge right up to the spinning ant.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'The bear is coming! How should {name} keep still: like a tree stump, or like a mossy rock?',
      options: [
        {
          icon: '🌳',
          label: 'Like a tree stump',
          line: '{name} stands like a tree stump, right beside Nettlebee.',
        },
        {
          icon: '🪨',
          label: 'Like a mossy rock',
          line: '{name} crouches like a mossy rock, right beside Nettlebee.',
        },
      ],
    },
  ],
} satisfies StarterStory;
