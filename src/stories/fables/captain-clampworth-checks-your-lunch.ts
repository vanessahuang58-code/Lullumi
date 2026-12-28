import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Picnic time, {name}!',
  'SWOOP! Coo, coo!',
  'Bang! Meeting!',
  'Tickle, tickle. Shh.',
  'Get a hawk!',
  'TWEET! Hooray!',
  'Gobble! Oh.',
  'March! Coo, coo!',
  '“Told you so.”',
  'Can’t land!',
  'Bump. Landed!',
  'TWEET! Ducklings!',
  'Lunch for all!',
  'Coo, coo, hooray!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'High on a roof, in the bright morning light, {name} and the pigeons are having a bite.',
  'SWOOP! Here’s a kite. That’s a big bird that flew down and took all their bread. “Coo, coo, what can we do?”',
  'She comes every day! So the pigeons all meet. Old Grandpa Coocumber sits down in his seat. “We’ll talk, then we’ll vote! That means everyone picks the best way to stop all her bread-stealing tricks!”',
  'Grandpa has ladybugs, three on his head. “If I shoo them away, worse ones may come instead! A small bother’s better than big ones,” he said.',
  'But no one will listen. “We’ll get us a hawk! He’ll scare off that kite!” And that’s all of their talk.',
  'TWEET! Captain Clampworth the hawk says hello. He scares off the kite with a whistle to blow!',
  '“Rule One!” says the hawk. “I must check all your lunch.” And he eats every bit of it. Munch, munch, munch, munch!',
  '“Now march in a row! And no cooing!” he said. That isn’t much fun! Coo, coo, what’s ahead?',
  '“The kite was a small thing,” sighs Grandpa. “It’s true. But now we have one that is bigger! Coo, coo!”',
  'Then {name} sees the kite, Ribbonella, up high. Her ribbons are tangled! She can’t land from the sky!',
  '{name} makes a soft pile. Now the kite can come down! Bump! “I just wanted some crumbs,” she says with a frown.',
  'The hawk has a new job, out there on the street, stopping the cars for the ducklings. TWEET, TWEET!',
  'Now everyone shares. There’s enough bread for all, for the kite and the pigeons, the big and the small.',
  '“Just talk to them first! Coo, coo, now it’s true!” sings {name}. “Coo, coo, we know what to do!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Up on the chimneys of Starbottle Street, the pigeons and {name} sit down for a treat.',
  'SWOOP! comes a kite, a big bird, with her ribbons a-flap, and “Sorry! Can’t stop!” She snatches a bap. Coo, coo, what can we do?',
  'Bang! goes the walnut. “A meeting!” says Puffkin. “That kite comes EVERY day. Enough is enough!” Coo, coo, what can we do?',
  'Three ladybirds snooze on old Grandpa’s white head. “Don’t brush them,” he says, “or new hungry ones come instead.”',
  'But nobody listens. “A hawk is the thing! Captain Clampworth will guard us!” they cheer and they sing.',
  'He comes with a whistle, a sash and a book. TWEET! Off goes the kite with a worried look. A hawk is much bigger and stronger, you see, so all of the kites in the town let him be.',
  '“Rule One,” says the Captain, “your lunch must be checked.” He gobbles it all. “Yes, crumbs. As expected.”',
  '“March in a row! No cooing! No hops!” The rules keep on coming. The rulebook never stops. Coo, coo, what can we do?',
  'Grandpa strokes his ladybirds, one, two and three. “A small bother you know beats a big one,” says he.',
  'But {name} looks up at the kite in the blue. Her ribbons are tangled. She can’t land. It’s true! A kite spreads her tail out to land soft and slow, but hers is all knotted, so down she can’t go.',
  '{name} piles up cushions. Bump! Down she comes. “I’m Ribbonella. I just wanted crumbs!”',
  'The Captain gets a new job: DUCKLING CROSSING. TWEET! He loves telling ducklings to wait on the street.',
  'Now everyone picnics, Ribbonella as well. “Don’t call a big bother for a small one,” says Grandpa. “Talk first, and all’s well.”',
  'So shout it once more: “Coo, coo, we know what to do! There’s room for a kite, and for {name} too!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Up on the chimneys of Starbottle Street, the Picnic Club pigeons sit down for a treat. There’s seed cake and cress on a chequered cloth spread, and {name} has brought jam and a loaf of warm bread.',
  'SWOOP! comes a kite with her ribbons a-flap. “Sorry! Can’t stop!” And she snatches a bap. Shout it with the pigeons, as loud as you can: “Coo, coo, what can we do? Somebody’s swiping our lunch!”',
  'On Tuesday the cake, and on Wednesday the cheese. Mrs Puffbreast bangs her walnut: “A meeting! Sit, please!” And all of the pigeons coo out in a bunch: “Coo, coo, what can we do? Somebody’s swiping our lunch!”',
  'Three ladybirds snooze in old Grandpa’s white tuft. {name} offers to brush them. “No, no. That’s enough. These three are all sleepy and tickle a bit. Brush them away, and a hungrier crowd comes to sit.”',
  'But nobody listens. “We’ll hire a guard! A hawk! Captain Clampworth! He’s terribly hard!” The vote is all wings. Grandpa only says, “Hmm.” And his three ladybirds murmur, “Hmm, hmm, hmm.”',
  'He lands with a whistle, a sash and a book. TWEET! goes the whistle. The kite takes one look, and off she goes flapping, her ribbons in knots. The pigeons cheer “Hooray!” and bring out the pots.',
  '“Rule One,” says the Captain, “all lunches get checked.” He gobbles the seed cake. “Hmm. Crumbs. As expected.” He gobbles the cress and the cheese and the jam. “For your SAFETY,” he says. “That is just who I am.”',
  '“Rule Two: no cooing. Rule Three: march in rows. Rule Four: no hopping. Rule Five: point your toes!” The pigeons march, hungry, as the rulebook grows. “Coo, coo, what can we do? Now HE is eating our lunch!”',
  'Grandpa Coocumber smiles at his three. “A small bother you know beats a big one, you see.” Mrs Puffbreast whispers, “A meeting?” TWEET! TWEET! “Rule Nine: no meetings!” the Captain says, stamping his feet.',
  'But {name} is watching the kite in the blue. She circles and circles, alone. And it’s true: her ribbons are tangled, her tail’s in a twist. She can’t land at all, so she grabs and she’s missed.',
  '{name} piles up cushions, all squashy and round. “Land here!” Bump, bumpity, bump! She is down, safe and sound. “I’m sorry,” says Ribbonella. “I wanted to stay, but I never could land, so I grabbed and flew away.”',
  'The pigeons say, “Thank you, Captain, we’re fine.” He grumbles and huffs. Then {name} points to a sign: DUCKLING CROSSING. TWEET! Now he stands in the square with rules for the ducklings, who don’t seem to care.',
  'Now everyone picnics, the kite with the rest, and Ribbonella brings ribbons, the ones she likes best. Grandpa says softly, “When something’s a pest, don’t call in a bigger one. Talking works best.”',
  'So shout it once more, as loud as can be: “Coo, coo, we know what to do! There’s room for a kite at our lunch!” The ladybirds snore in old Grandpa’s white fluff, and {name} has a bap, and the kite has enough.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Up on the chimneys of Starbottle Street, the Picnic Club pigeons sit down for a treat. There’s seed cake and cress on a chequered cloth spread, and {name} has brought jam and a loaf of warm bread. It is going to be a lovely lunch.',
  'SWOOP! comes a kite with her ribbons a-flap. “Sorry! Can’t stop! Can’t land!” And she snatches a bap. Shout it with the pigeons, as loud as you can: “Coo, coo, what can we do? Somebody’s swiping our lunch!”',
  'On Tuesday the cake, and on Wednesday the cheese. Mrs Puffbreast bangs her walnut: “A meeting! Sit, please! Wings folded! No fidgets!” And the pigeons coo out in a bunch: “Coo, coo, what can we do? Somebody’s swiping our lunch!”',
  'Three ladybirds snooze in old Grandpa Coocumber’s white tuft. {name} offers to brush them. “No, no. That’s enough. These three are all sleepy and tickle a bit. Brush them away, and a hungrier crowd comes to sit.”',
  'But nobody listens. Mrs Puffbreast cries, “We’ll hire a guard! A hawk! Captain Clampworth! He’s terribly hard!” The vote is all wings, every one in the air. Grandpa only says, “Hmm.” And his ladybirds murmur, “Hmm, hmm, hmm,” from his hair.',
  'He lands with a whistle, a sash and a book, and a beak like a hook. TWEET! goes the whistle. The kite takes one look, and off she goes flapping, her ribbons in knots. The pigeons cheer “Hooray!” and bring out the teapots.',
  '“Rule One,” says the Captain, “all lunches get checked.” He gobbles the seed cake. “Hmm. Crumbs. As expected.” He gobbles the cress and the cheese and the jam. “For your SAFETY,” he says. “That is simply who I am.”',
  '“Rule Two: no cooing. Rule Three: march in rows. Rule Four: no hopping. Rule Five: point your toes!” The pigeons march, hungry, as the rulebook still grows, all the way down to Rule Eight. “Coo, coo, what can we do? Now HE is eating our lunch!”',
  'Grandpa Coocumber smiles at his ladybirds three. “A small bother you know beats a big one, you see.” Mrs Puffbreast whispers, “A meeting?” TWEET! TWEET! “Rule Nine: no meetings!” the Captain says, stamping his yellow feet.',
  'But {name} is watching the kite in the blue. She circles and circles, alone. And it’s true: her ribbons are tangled, her tail’s in a twist. She can’t land at all, so she grabs, and she’s missed every picnic there’s been.',
  '{name} piles up cushions, all squashy and round. “Land here!” Bump, bumpity, bump! She is down, safe and sound. “I’m sorry,” says Ribbonella. “I wanted to stay, but I never could land, so I grabbed and flew off the wrong way.”',
  'The pigeons say, “Thank you, Captain, but we’re fine.” He grumbles and huffs. Then {name} points to a sign: DUCKLING CROSSING. TWEET! Now he stands in the square, with rules for the ducklings, who don’t seem to care one bit.',
  'Now everyone picnics, the kite with the rest, and Ribbonella brings ribbons, the ones she likes best, to tie on the chimneys. Grandpa says softly, “When something’s a pest, don’t call in a bigger one. Talking works best.”',
  'So shout it once more, as loud as can be: “Coo, coo, we know what to do! There’s room for a kite at our lunch!” The ladybirds snore in old Grandpa’s white fluff, and {name} has a bap, and the kite has enough, and the ducklings wave from the square.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Up on the chimneys of Starbottle Street, where the moons hang like lanterns, the Picnic Club pigeons sit down for a treat. There’s seed cake and cress on a chequered cloth spread, and {name} has brought jam and a loaf of warm bread. It is going to be a lovely lunch.',
  'SWOOP! comes a kite, long and forky, her ribbons a-flap. “Sorry! Can’t stop! Can’t land!” And she snatches a bap. Crumbs everywhere! Shout it with the pigeons, as loud as you can: “Coo, coo, what can we do? Somebody’s swiping our lunch!”',
  'On Tuesday the cake, and on Wednesday the cheese, and on Thursday a whole tray of buttery peas. Mrs Puffbreast bangs her walnut: “A meeting! Sit, please! Wings folded! No fidgets!” And the pigeons coo out in a bunch: “Coo, coo, what can we do? Somebody’s swiping our lunch!”',
  'Three ladybirds snooze in old Grandpa Coocumber’s white tuft. {name} offers to brush them. “No, no. That’s enough. These three are all sleepy and tickle a bit. Brush them away, and a hungrier crowd comes to sit. Better the bother you know, I always say.”',
  'But nobody listens. Mrs Puffbreast cries, “We’ll hire a guard! A hawk! Captain Clampworth! He’s terribly hard!” The vote is all wings, every feather in the air. Grandpa only says, “Hmm.” And his three ladybirds murmur, “Hmm, hmm, hmm,” from his hair.',
  'He lands with a whistle, a sash and a book, and a beak like a coat hook, and an eyebrow that says “Look!” TWEET! goes the whistle. The kite takes one look, and off she goes flapping, her ribbons in knots. The pigeons cheer “Hooray!” and bring out the teapots.',
  '“Rule One,” says the Captain, “all lunches get checked.” He gobbles the seed cake. “Hmm. Crumbs. As expected.” He gobbles the cress and the cheese and the jam, and the last little biscuit. “For your SAFETY,” he says. “That is simply who I am.”',
  '“Rule Two: no cooing. Rule Three: march in rows. Rule Four: no hopping. Rule Five: point your toes!” The pigeons march, hungry, while the long rulebook grows, all the way down to Rule Eight: no smiling on Fridays. “Coo, coo, what can we do? Now HE is eating our lunch!”',
  'Grandpa Coocumber smiles at his ladybirds three. “A small bother you know beats a big one, you see. We swapped a snatched bap for a hawk eating all.” Mrs Puffbreast whispers, “A meeting?” TWEET! TWEET! “Rule Nine: no meetings!” the Captain says, stamping his yellow feet.',
  'But {name} is watching the kite in the blue. She circles and circles, alone. And it’s true: her ribbons are tangled, her tail’s in a twist. She can’t land at all, so she grabs as she passes, and she’s missed every picnic there’s ever been. Poor Ribbonella.',
  '{name} piles up cushions, all squashy and round, on the flattest part of the roof. “Land here!” Bump, bumpity, bump! She is down, safe and sound. “I’m sorry,” says Ribbonella. “I wanted to stay, but I never could land, so I grabbed and flew off the wrong way.”',
  'The pigeons say, “Thank you, Captain, but we’re fine.” He grumbles and huffs till his sash is askew. Then {name} points down to a sign: DUCKLING CROSSING. TWEET! Now he stands in the square, with forty-two rules for the ducklings, who don’t seem to care one bit.',
  'Now everyone picnics, the kite with the rest, and Ribbonella brings ribbons, the ones she likes best, to tie round the chimneys in stripes. Grandpa says softly, “When something’s a pest, don’t call in a bigger one. Talking works best. Ask why it’s a bother first.”',
  'So shout it once more, as loud as can be: “Coo, coo, we know what to do! There’s room for a kite at our lunch!” The ladybirds snore in old Grandpa’s white fluff, and {name} has a bap, and the kite has enough, and down in the square, very proudly, the Captain goes TWEET.',
];

export default {
  id: 'captain-clampworth-checks-your-lunch',
  title: 'Captain Clampworth Checks Your Lunch (TWEET!)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'kind-heroes', 'silly-food'],
  source: {
    tale: 'The Hawk, the Kite, and the Pigeons',
    origin: "Aesop's Fables (Townsend no. 80)",
  },
  blurb:
    'A ribbony kite keeps swooping off with the pigeons’ picnic, so they vote in a hawk with a whistle to guard it. Rule One: he checks every lunch. By eating it. Shout “Coo, coo, what can we do?” along with them, until {name} spots why the kite never lands. With a sleepy little twist from an old fable about bothers you already know.',
  lesson:
    'Don’t fix a small problem by inviting a bigger one. Find out why it’s happening and talk first.',
  artStyle:
    'Loose ink-and-wash illustrations with bold, bouncy black ink lines and splashy watercolor in slate blue, chimney-brick red, mustard and pigeon lilac, with lots of rooftop silhouettes, crooked chimney pots, TV aerials and washing lines against a pale sky where two faint daytime moons hang like lanterns. The Picnic Club pigeons are plump and round in soft greys and lilacs with iridescent green-purple necks. Mrs Puffbreast is the biggest pigeon, with a puffed-out chest hung with a row of shiny bottle-top medals and a walnut she bangs like a gavel. Grandpa Coocumber is a small, old, scruffy pigeon with a tall white tuft of head feathers where three red ladybirds sleep, each with a tiny snore line. Ribbonella Gusterby is a long, rust-red kite (the bird) with a deeply forked tail and long colored ribbons tied all along it that tangle into knots, always drawn mid-swoop with speed lines and a sorry face. Captain Clampworth is a stiff, broad-shouldered brown hawk with a hooked beak, one permanently raised eyebrow, a striped sash, a silver whistle on a cord and a thick rulebook that grows fatter page by page. The child is a Picnic Club guest with a jam jar and bread. Nobody is ever grabbed: the kite only snatches food, and the hawk only eats lunches.',
  scenes: [
    'The rooftops of Starbottle Street: pigeons on a chequered cloth between chimney pots with seed cake and cress; the child climbing up a ladder with jam and bread.',
    'Ribbonella the kite swooping in with tangled ribbons streaming, snatching a bap, crumbs flying; pigeons shouting with wings up.',
    'A row of days on the roof: the cake, the cheese, gone; Mrs Puffbreast with medals banging a walnut on a chimney pot to start a meeting.',
    'Close-up of Grandpa Coocumber’s white tuft with three snoozing ladybirds; the child holding out a little brush; Grandpa shaking his head.',
    'A vote: every pigeon wing in the air; a WANTED: GUARD poster with a hawk sketch; Grandpa’s single “Hmm” bubble and three tiny “hmm”s from the ladybirds.',
    'Captain Clampworth landing with a TWEET of his whistle, sash and rulebook; the kite fleeing with ribbons knotted; pigeons cheering with teapots.',
    'The Captain gobbling the whole picnic, crumbs on his beak, holding up one claw for “Rule One”; pigeons staring at an empty cloth.',
    'Hungry pigeons marching in a line with pointed toes; the rulebook unrolling down the roof and over the gutter.',
    'Grandpa smiling at his ladybirds while Mrs Puffbreast tries to whisper “meeting”; the Captain mid-TWEET, stamping.',
    'The child shading their eyes to watch the kite circling alone high above, her ribbons tangled round her forked tail.',
    'A pile of squashy cushions on the flat roof; Ribbonella bumping down onto it in a heap; the child helping untangle her ribbons.',
    'Down in the town square: Captain Clampworth at a DUCKLING CROSSING sign, whistling a line of ducklings across while they ignore his rulebook.',
    'Everyone picnicking together, the kite tying her ribbons around the chimneys like bunting, Grandpa talking softly.',
    'A big shout-along spread: pigeons, the child and Ribbonella cheering with food; three ladybirds snoring in Grandpa’s tuft; the Captain tiny in the square below, mid-TWEET.',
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
      ask: 'Before the vote, what should {name} bring to the meeting: a plate of biscuits or a pot of tea?',
      options: [
        {
          icon: '🍪',
          label: 'Biscuits',
          line: '{name} brings a plate of biscuits, and sits down next to Grandpa Coocumber.',
        },
        {
          icon: '🫖',
          label: 'A pot of tea',
          line: '{name} brings a pot of tea, and sits down next to Grandpa Coocumber.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Ribbonella can’t land! What should {name} make for her: a squashy cushion pile or a bouncy hay heap?',
      options: [
        {
          icon: '🛋️',
          label: 'A cushion pile',
          line: '{name} runs to fetch every cushion from the attic.',
        },
        {
          icon: '🌾',
          label: 'A hay heap',
          line: '{name} fetches an armful of hay, and then every cushion from the attic too.',
        },
      ],
    },
  ],
} satisfies StarterStory;
