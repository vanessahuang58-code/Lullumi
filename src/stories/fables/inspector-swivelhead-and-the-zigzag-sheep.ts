import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Case file! Hi, {name}!',
  '“Not to fuss… brrr.”',
  'Clue one: tufts!',
  'Clue two: zigzags!',
  '“A goat!” Wrong!',
  'Zigzag scissors!',
  'Snip-zig! Snip-zag!',
  '“Waste not, pay not!”',
  'Clue four: two piles!',
  'White snip! Brown snip!',
  'Nearly bald! Brrr!',
  'Ten coins lost!',
  '“That PINCHED!”',
  'Squish, squish!',
  'A patchy coat!',
  'One big fleece!',
  'Case closed, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Inspector Swivelhead is an owl. She finds things out! {name} helps her.',
  'Here’s Fleecy the sheep. Someone cut off her wool! “I don’t want to make a fuss, but… brrr!”',
  'They look for clues. Here are some tufts on the road. Tufts are bits of wool. Where do they go?',
  'The bits have edges that go zig and zag! What cuts like that? “A goat’s teeth!” says the owl.',
  'But goats don’t bite like that. The owl is wrong.',
  '{name} knows! Some scissors cut zigzags. People sew with them. Who has scissors like that?',
  'They follow the wool. It goes to Mrs. Skimpton’s house. Snip-zig! Snip-zag! There are the scissors!',
  '“Yes, I cut it,” she says. “I didn’t want to pay someone to do it.”',
  'But there are two piles of tufts, and a trail going to each one. One is white, and one is brown. So who else cut some wool?',
  'It’s the two sisters next door! One wanted the white wool. One wanted the brown wool.',
  'They all asked Fleecy, and she said yes each time. Now her wool is almost all gone!',
  'And nobody can use little bits of wool. You need one big piece to sell it.',
  'Now Fleecy makes a fuss! “If you want my wool, get someone who knows how to cut it!”',
  '{name} has an idea. You can put bits of wool in warm water, and squish them into cloth!',
  'Squish, squish! They make a coat for Fleecy. It’s brown and white, and it’s warm!',
  'The next year, Mrs. Skimpton pays Ewan. Cutting wool is his job! He cuts it off in one big piece.',
  'She sells it for ten coins! It was good to pay someone. We did it, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'CASE FILE: The Zigzag Sheep. Detectives: Inspector Swivelhead, a barn owl, and {name}, ace assistant.',
  'Fleecy Fleecely the sheep knocks, shivering. Her wool is zigzaggy and patchy. “Not to make a fuss, but… brrr.”',
  'Clue one: a trail of wool tufts down Buttonhole Lane. Fact: sheep wool never falls off by itself.',
  'Clue two: every tuft has tiny zigzag edges. The Inspector swivels her head right round to look. “Unwinding!”',
  '“A goat nibbled it!” the Inspector hoots. But Nibblerose the goat has no top front teeth. Wrong guess!',
  '{name} remembers sewing day. Pinking scissors cut in zigzags! Clue three. Who owns pinking scissors?',
  'The trail ends at Mrs. Peggotty Skimpton’s cottage. She saves everything: string, crusts, even old candle stubs.',
  '“The shearer costs three coins!” says Mrs. Skimpton. “So I did it myself. Waste not, pay not!”',
  'But the Inspector swivels round and spots clue four: TWO piles of tufts. One white. One brown.',
  'Next door, the Fluffett sisters confess. Doll snipped off the white bits. Spotsy snipped off the brown bits.',
  'Fleecy said yes to all three snippers, because she hates a fuss. Now she has almost nothing left!',
  'At market, Mr. Purlwise shakes his head. “Snippy tufts can’t be spun. A whole fleece would fetch ten coins.”',
  'Fleecy makes a fuss at last. “If you want my wool, ask someone who knows how! And that PINCHED!”',
  '{name} has a clever idea. Wool tufts squished in warm, soapy water stick together into felt!',
  'Everyone squishes. Squish, squish! Soon Fleecy has a patchy, cozy, brown-and-white coat. Toasty!',
  'Next spring, Mrs. Skimpton pays Ewan Clipps three coins. Ewan shears one perfect fleece in one big piece.',
  'Mr. Purlwise pays ten coins for it! The Inspector swivels round. “Case closed, {name}!” Then: “Unwinding!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'CASE FILE: The Zigzag Sheep. Detectives: Inspector Swivelhead, a barn owl in a tweed cape, and {name}, ace assistant. Location: Three-Moon Hill.',
  'Knock, knock. It’s Fleecy Fleecely the sheep, shivering. Her wool is zigzaggy, patchy and very short. “Not to make a fuss,” she says, “but… brrr.”',
  'Clue one: a trail of wool tufts down Buttonhole Lane. Animal fact: farm sheep never shed their wool by themselves. It keeps growing until someone cuts it.',
  'Clue two: every tuft has tiny zigzag edges, like little teeth. The Inspector swivels her head right round to look behind her. Then back. “Unwinding!”',
  '“A goat did it!” the Inspector hoots. But Nibblerose Nibbsworth the goat smiles wide. Goats have no top front teeth at all. No zigzags. Wrong guess!',
  '{name} remembers sewing day. Pinking scissors have teeth that cut cloth in zigzags! Clue three. So who on Three-Moon Hill owns pinking scissors?',
  'The trail ends at Mrs. Peggotty Skimpton’s cottage. Her coat has forty pockets, and she saves everything: string, crusts, buttons, even old candle stubs.',
  '“Ewan the shearer charges three whole coins!” says Mrs. Skimpton, jingling a pocket. “So I did it myself with my pinking scissors. Waste not, pay not!”',
  'But the Inspector swivels all the way round and spots clue four: TWO piles of tufts behind the shed. One pile is white. One pile is brown.',
  'The trails lead next door to the Fluffett sisters, two poodles. Doll loves brown, so she snipped off Fleecy’s white bits. Spotsy loves white, so she snipped the brown.',
  'Fleecy said yes to all three snippers, because she hates a fuss. “I wanted everyone to be pleased,” she sniffs. Now she has almost no wool left!',
  'At market, Mr. Purlwise the wool trader shakes his head. “Snippy tufts are too short to spin. One whole fleece would fetch ten coins.” Saving three lost ten!',
  'Fleecy stamps a hoof and makes a fuss at last. “If you want my wool, ask someone who knows how to take it! And those scissors PINCHED!”',
  'Everyone is sorry. But Fleecy is still chilly. {name} has an idea: wool tufts squished in warm, soapy water tangle together into felt. Science!',
  'Everyone squishes. Squish, squish! Mrs. Skimpton, the Fluffetts, even the Inspector. Soon Fleecy has a patchy, cozy, brown-and-white felt coat. Toasty!',
  'Next spring, Mrs. Skimpton counts out three coins for Ewan Clipps, very slowly. Ewan shears one perfect fleece, all in one big piece, without one pinch.',
  'Mr. Purlwise pays ten coins for it! The Inspector swivels her head right round. “Case closed, {name}!” A pause. “Unwinding!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'CASE FILE: The Zigzag Sheep. Detectives: Inspector Swivelhead, a barn owl in a tweed cape, and {name}, ace assistant. Location: Three-Moon Hill, where sheep graze by moonlight.',
  'Knock, knock. It’s Fleecy Fleecely the sheep, shivering on the doorstep. Her wool is zigzaggy, patchy and very short. “Not to make a fuss,” she whispers, “but… brrr.”',
  'Clue one: a trail of wool tufts all the way down Buttonhole Lane. Animal fact: farm sheep never shed their wool by themselves. It keeps on growing until someone cuts it.',
  'Clue two: every single tuft has tiny zigzag edges, like little teeth. The Inspector swivels her head right round to look behind her. Then she swivels it back. “Unwinding!”',
  '“A goat did it!” the Inspector hoots. But Nibblerose Nibbsworth the goat gives a big, wide smile. Goats have no top front teeth at all, so no zigzags. Wrong guess!',
  '{name} remembers sewing day at home. Pinking scissors have teeth that cut cloth in zigzags! Clue three. So who on Three-Moon Hill owns a pair of pinking scissors?',
  'The trail ends at Mrs. Peggotty Skimpton’s cottage. Her long coat has forty pockets, and she saves absolutely everything: string, crusts, buttons, jam lids, even old candle stubs.',
  '“Ewan the shearer charges three whole coins!” says Mrs. Skimpton, jingling a pocket. “So I did it myself, with my pinking scissors. Snip-zig, snip-zag. Waste not, pay not!”',
  'But the Inspector swivels all the way round and spots clue four: TWO more piles of tufts behind the shed. One pile is snowy white. The other pile is chocolate brown.',
  'Both trails lead next door, to the Fluffett sisters, two fussy poodles. Doll loves brown, so she snipped off Fleecy’s white bits. Spotsy loves white, so she snipped off the brown.',
  'Fleecy said yes to all three snippers, because she hates making a fuss. “I just wanted everyone to be pleased,” she sniffs. Now nobody is pleased, and she has almost no wool left!',
  'At market, Mr. Purlwise the wool trader shakes his head. “Snippy tufts are far too short to spin into yarn. One whole fleece would fetch ten coins.” Saving three coins lost ten!',
  'Fleecy stamps a hoof and makes a fuss at last. “If you want my wool, ask someone who knows how to take it! Doing it badly costs more. And those scissors PINCHED!”',
  'Everyone says sorry. But Fleecy is still chilly. {name} has an idea: wool tufts squished in warm, soapy water tangle together into a thick cloth called felt. Science!',
  'Everyone squishes. Squish, squish, squelch! Mrs. Skimpton, both Fluffetts, even the Inspector, who gets soap on her cape. Soon Fleecy has a patchy, cozy, brown-and-white felt coat. Toasty!',
  'Next spring, Mrs. Skimpton counts out three coins for Ewan Clipps, very, very slowly. Ewan shears one perfect fleece, all in one big piece, without a single pinch.',
  'Mr. Purlwise pays ten shiny coins for it! The Inspector swivels her head right round to the notebook. “Case closed, {name}!” A long pause. “Unwinding!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'CASE FILE: The Zigzag Sheep. Detectives: Inspector Swivelhead, a barn owl in a tweed cape with a notebook tucked under one wing, and {name}, ace assistant. Location: Three-Moon Hill, where the sheep graze by moonlight.',
  'Knock, knock. It’s Fleecy Fleecely the sheep, shivering on the doorstep. Her wool is zigzaggy, patchy and terribly short, with one bald stripe down the middle. “Not to make a fuss,” she whispers, “but… brrr.”',
  'Clue one: a trail of wool tufts all the way down Buttonhole Lane. Animal fact: farm sheep never shed their wool by themselves. It keeps on growing and growing until somebody cuts it.',
  'Clue two: every single tuft has tiny zigzag edges, like rows of little teeth. The Inspector swivels her head right round to look behind her, the way owls can. Then she swivels it back. “Unwinding!”',
  '“Elementary! A goat did it!” the Inspector hoots. But Nibblerose Nibbsworth the goat gives a big, wide smile. Goats have no top front teeth at all, only a hard gum pad. No zigzags there. Wrong guess!',
  '{name} remembers sewing day at home. Pinking scissors have jagged blades that cut cloth in neat zigzags, so it doesn’t fray! Clue three. So who on Three-Moon Hill owns a pair of pinking scissors?',
  'The trail ends at Mrs. Peggotty Skimpton’s cottage. Her long coat has forty pockets, and she saves absolutely everything: string, crusts, buttons, jam lids, bent spoons, even old birthday candle stubs.',
  '“Ewan the shearer charges three whole coins!” says Mrs. Skimpton, jingling a pocket. “Three! So I did it myself, with my trusty pinking scissors. Snip-zig, snip-zag. Waste not, pay not, that’s my motto!”',
  'But the Inspector swivels all the way round and spots clue four: TWO more piles of tufts behind the shed. One pile is snowy white. The other pile is chocolate brown. Mrs. Skimpton only snipped the back.',
  'Both trails lead next door, to the Fluffett sisters, two very fussy poodles. Doll loves brown, so she snipped off Fleecy’s white bits. Spotsy loves white, so she snipped off all the brown bits. Neither knew about the other.',
  'Fleecy said yes to all three snippers, because she simply hates making a fuss. “I just wanted everyone to be pleased,” she sniffs. Now nobody is pleased at all, and she has almost no wool left to please anybody with!',
  'At market, Mr. Purlwise the wool trader shakes his head. “Snippy tufts are far too short to spin into yarn. One whole fleece, shorn properly, would fetch ten coins.” Saving three coins has lost Mrs. Skimpton ten!',
  'Fleecy stamps a hoof and, for the very first time, makes a fuss. “If you want my wool, ask someone who knows how to take it! Doing a job badly to save a penny costs more in the end. And those scissors PINCHED!”',
  'Everyone says sorry, even the poodles. But Fleecy is still chilly. {name} has a bright idea: wool tufts squished and rubbed in warm, soapy water tangle tightly together into a thick cloth called felt. Science to the rescue!',
  'Everyone squishes. Squish, squish, squelch! Mrs. Skimpton, both Fluffetts, even the Inspector, who gets suds all over the tweed cape. Soon Fleecy has a patchy, cozy, brown-and-white felt coat. Absolutely toasty!',
  'Next spring, Mrs. Skimpton counts out three coins for Ewan Clipps, very, very slowly, with a little sigh for each. Ewan shears one perfect fleece, all in one big fluffy piece, without a single pinch.',
  'Mr. Purlwise pays ten shiny coins for it! Mrs. Skimpton puts them in pocket number forty-one, which is new. The Inspector swivels her head right round to the notebook. “Case closed, {name}!” A long pause. “Unwinding!”',
];

export default {
  id: 'inspector-swivelhead-and-the-zigzag-sheep',
  title: 'Inspector Swivelhead and the Case of the Zigzag Sheep',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'case-file',
  touches: ['animal-detectives', 'oops-to-wow'],
  source: { tale: 'The Widow and the Sheep', origin: 'Aesop’s Fables (Townsend no. 98)' },
  blurb:
    'Somebody has snipped Fleecy Fleecely the sheep into zigzags, and she’s far too polite to say who. Inspector Swivelhead, a head-spinning barn owl, and ace assistant {name} follow the tufts to a penny-pincher with forty pockets, and then to a second, even snippier surprise.',
  lesson:
    'Doing a job badly to save a penny can cost you more, so ask someone who knows how (and you can’t please everybody).',
  artStyle:
    'Cozy detective picture-book art in soft cut-paper collage with stitched-thread outlines and real fabric textures (tweed, felt, gingham), in a palette of moonlit navy, oatmeal, cream, chocolate brown and mustard, with three small pale moons always hanging low over the hill. Inspector Swivelhead is a round barn owl with a heart-shaped white face, black bead eyes and a mustard tweed cape, a little notebook under one wing; whenever the head swivels, draw curly motion lines and tiny stars. Fleecy Fleecely is a small, shy white sheep with chocolate-brown patches (a spotty farm breed), pink ears and a nervous smile; after the snipping she is zigzag-edged and patchy with one bald stripe down her back, then wears a lumpy brown-and-white patchwork felt coat. Mrs. Peggotty Skimpton is a tall, thin old lady with a silver bun, round spectacles on a beaded chain and a long green coat covered in exactly forty bulging pockets with string and spoons poking out. Doll and Spotsy Fluffett are two pompom poodles, Doll dyed toffee brown with a brown bow, Spotsy snow white with a white bow, each holding a tiny pair of scissors. Nibblerose Nibbsworth is a cheerful grey goat with a gummy top-teeth-free grin. Ewan Clipps the shearer is a big gentle man with a red beard and a striped vest. Mr. Purlwise is a badger wool trader with yarn balls stacked on his stall. Visual gags: clue labels pinned to things with dressmaker pins, a numbered clue list in the notebook, tufts that zigzag like a trail of tiny crowns.',
  scenes: [
    'A cozy detective office in a hollow tree on Three-Moon Hill: Inspector Swivelhead the barn owl and the child with a magnifying glass and a notebook headed CASE FILE.',
    'Fleecy Fleecely the sheep shivering on the doorstep, zigzag-edged and patchy with a bald stripe, smiling politely.',
    'A trail of white and brown wool tufts winding down Buttonhole Lane; a clue label pinned to the first tuft and a fact box about sheep wool growing.',
    'Close-up of a tuft with tiny zigzag edges; the Inspector’s head swivelled all the way round backwards with curly motion lines.',
    'Nibblerose Nibbsworth the goat grinning wide to show she has no top front teeth; the Inspector looking embarrassed; WRONG GUESS stamped in the notebook.',
    'The child holding up a picture of pinking scissors next to a zigzag tuft, eyes wide; CLUE THREE label.',
    'Mrs. Peggotty Skimpton’s crammed cottage: jars of string, crust towers, candle stubs, and her forty-pocket coat bulging.',
    'Mrs. Skimpton proudly snipping the air with pinking scissors, coins jingling in a pocket; a flashback bubble of her snipping Fleecy’s back.',
    'Behind the shed: the Inspector swivelled round spotting two separate piles of tufts, one snowy white and one chocolate brown.',
    'The poodle salon next door: Doll (brown) and Spotsy (white) Fluffett each holding scissors and pointing at each other; flashback of each snipping different colors.',
    'Fleecy nearly bald with a few tufts left, shrugging sadly between three snippers who all look surprised.',
    'A busy market stall: Mr. Purlwise the badger shaking his head over a sack of snippy tufts, a whole fluffy fleece on a sign marked 10 coins.',
    'Fleecy stamping a hoof, mouth open in her first big fuss; everyone leaning back in surprise, Mrs. Skimpton’s spectacles flying up on their chain.',
    'The child explaining felting with a tub of warm soapy water and a handful of tufts; a little science diagram of tangling fibers.',
    'Everyone squishing wool in tubs, suds everywhere, the Inspector’s cape soapy; Fleecy modelling a lumpy patchwork felt coat.',
    'Next spring: Ewan Clipps shearing a fluffy, regrown Fleecy in one big piece; Mrs. Skimpton counting out three coins with a sigh for each.',
    'Mr. Purlwise handing over ten coins; Mrs. Skimpton sewing a new forty-first pocket; the Inspector’s head swivelled round toward the notebook reading CASE CLOSED.',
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
      ask: 'Zigzag edges! What should {name} do first: check the goat’s teeth, or look closer at the tufts?',
      options: [
        {
          icon: '🐐',
          label: 'Check the goat',
          line: '{name} and the Inspector hurry off to find the goat.',
        },
        {
          icon: '🔍',
          label: 'Look closer first',
          line: '{name} peers at the tufts, but the Inspector is already flapping off to find the goat.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Two piles of tufts! Which trail should {name} follow: the white one or the brown one?',
      options: [
        {
          icon: '🤍',
          label: 'Follow the white',
          line: '{name} follows the white tufts, and they lead right next door.',
        },
        {
          icon: '🤎',
          label: 'Follow the brown',
          line: '{name} follows the brown tufts, and they lead right next door.',
        },
      ],
    },
  ],
} satisfies StarterStory;
