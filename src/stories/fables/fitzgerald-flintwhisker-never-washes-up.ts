import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Flat, flat plates!',
  'Tap, tap, tap!',
  'Too flat! Too tall!',
  'Tall, tall jars!',
  'Can’t eat at all!',
  'SPLOSH! Stuck, Fitz!',
  'Bargain! SPLOSH!',
  'Out! Hey, me?',
  'Oh. Sorry.',
  'Help, please, Gale!',
  'Rope, {name}!',
  'Heave! Out, goat!',
  'Soup for all!',
  'Just right for all!',
  'Bubbles. Yawn.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Fitz. He’s a fox, and he hates washing up! So he has just flat plates, not a bowl or a cup.',
  'Gale the crane comes for soup, but her beak is so long! It taps on the flat plate. This dish is all wrong!',
  '“Too flat! Too tall! I can’t eat it at all!” So Fitz eats HER soup, and he burps by the wall.',
  'The next night, Gale cooks. Her jars are so tall! Her beak can go in. Fitz can’t reach it at all!',
  '“Too flat! Too tall! I can’t eat it at all!” He walks home, so hungry, along the old wall.',
  'There’s water way down in the well. Fitz leans in. SPLOSH! He can’t climb out! It’s as deep as his chin.',
  'Here comes Dunkworth, a goat. “It’s free water!” Fitz cries. The goat likes free things. So he jumps in. Surprise!',
  'Fitz climbs on the goat, and hops out. He is free! “Hey!” says the goat. “But now what about ME?”',
  'Then Fitz thinks of dinner, and how he felt bad. He left the goat out. And now HE feels sad.',
  'He runs back to Gale. “I was mean. That was wrong. Please help me! The goat has been stuck there too long!”',
  '“Gale’s neck is so long!” says {name}. “Here’s what we’ll do! She’ll hand him the rope, and we’ll pull him up too!”',
  'Heave! Up he comes! He is out! He’s all wet. “Next time I’ll look first,” says the goat. “Don’t forget!”',
  '“Come eat at my house!” says Fitz. “All of you!” And he washes the dishes, the pots and pans too.',
  'There’s a jar, and a bowl, and a plate on the wall. “Not flat! Not tall! It’s just right for us all!”',
  'Then Fitz does the dishes. The bubbles float high. They go past the window and up to the sky.',
  'Goodnight, Fitz and Gale. Goodnight, goat. Goodnight, moon. Goodnight, sleepy {name}. We’ll see you soon.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Fitzgerald the fox on Hazelby Hill hates washing up, so all his plates are flat, with not one bowl or cup.',
  'Fitz serves soup to Gale the crane and {name} on plates so flat. Gale’s long beak goes tap, tap, tap, and that is that.',
  '“TOO FLAT! TOO TALL! CAN’T EAT AT ALL!” A beak can’t scoop soup from a plate, not at all. So Fitz slurps up hers too, plate and all.',
  'Next night, Gale serves stew in jars so tall and thin. Her beak dips in. But Fitz can’t get his snout in!',
  '“TOO FLAT! TOO TALL! CAN’T EAT AT ALL!” Hungry Fitz trudges home past the old well wall.',
  'He leans for a drink, too far, and SPLOSH! In he goes. The water is knee-deep, but the walls are too slippy for toes.',
  'Along trots Dunkworth the goat. “Free water!” calls Fitz with a grin. “Ooh, free? What a bargain!” And Dunkworth leaps in.',
  'Fitz climbs up the goat’s back and horns, and hops out free. “Hey!” bleats Dunkworth. “What about ME?”',
  'Fitz thinks of the jar, and how bad it felt to be left out hungry. Now he’s left out the goat. His grumpy heart melts.',
  'He runs to Gale’s house. “I’m sorry about the plate! Please help. There’s a goat in the well, and it’s late!”',
  '{name} spots the well rope. “Gale, your neck is so long! Pass the rope to Dunkworth, and we’ll all pull strong!”',
  'Heave! Heave! Up walks the goat, clip, clop, out! “Next time,” says Dunkworth, “I’ll look first, no doubt.”',
  '“Midnight soup at mine!” says Fitz. “For everyone, I mean. A jar, a bucket, a bowl, a plate, all scrubbed clean!”',
  '“NOT FLAT, NOT TALL! JUST RIGHT FOR ALL!” They slurp and they sip by the old stone wall.',
  'Fitz washes the dishes, humming, with bubbles floating high. The goat yawns. The crane yawns. The moon sails by.',
  'Goodnight, Gale. Goodnight, Dunkworth. Goodnight, Fitz the fox. Goodnight, {name}. Just right for all… shh.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Fitzgerald the fox on Hazelby Hill hates washing up, so all his plates are flat, with not one bowl or cup. “No bubbles for me,” he sings. “Flat is fine!”',
  'Fitz serves soup to Gale the crane and {name} on plates so flat. Gale’s long beak goes tap, tap, tap, and that is that. She smiles politely, tummy rumbling.',
  '“TOO FLAT! TOO TALL! CAN’T EAT AT ALL!” Fitz slurps up Gale’s soup too, plate and all. Gale bows very low and goes home. “Toodle-oo.”',
  'Next night, Gale serves stew in jars so tall and thin. Her beak dips in. But Fitz can’t get his snout in! Lick, lick at the rim. Not a crumb!',
  '“TOO FLAT! TOO TALL! CAN’T EAT AT ALL!” Hungry Fitz trudges home past the old well wall. “Hmph,” he mutters. “So THAT’S how it feels.”',
  'He leans for a drink, too far, and SPLOSH! In he goes. The water is knee-deep, but the walls are too slippy for toes. Slip, slide, splash. “Help!”',
  'Along trots Dunkworth the goat. “Free water!” calls Fitz with a grin. “Ooh, free? What a bargain!” And Dunkworth leaps in. He never looks first.',
  'Fitz climbs up the goat’s back and horns, and hops out free. “Hey!” bleats Dunkworth. “What about ME?” Fitz stops, one paw up. “Er… I don’t know.”',
  'Fitz thinks of the jar, and how bad it felt to be left out hungry. His grumpy heart melts. “Oh dear,” he whispers. “I did it again.”',
  'He runs to Gale’s house. “I’m sorry about the plate! Please help. There’s a goat in the well, and it’s late!” “And I’m sorry about the jar,” says Gale. “Let’s go!”',
  '{name} spots the well rope. “Gale, your neck is so long! Pass the rope to Dunkworth, and we’ll all pull strong!” Gale dips down. Dunkworth grabs on.',
  'Heave! Heave! Up walks the goat, clip, clop, out! “Next time,” says Dunkworth, “I’ll look first, no doubt.” He shakes himself dry and splashes everyone.',
  '“Midnight soup at mine!” says Fitz. “For everyone, I mean. A jar, a bucket, a bowl, a plate, all scrubbed clean!” He fills them up, steaming.',
  '“NOT FLAT, NOT TALL! JUST RIGHT FOR ALL!” They slurp and they sip by the old stone wall. Gale has a jar, Dunkworth a bucket, {name} a bowl.',
  'Fitz washes the dishes, humming, with bubbles floating high. The goat yawns. The crane yawns. The moon sails by. Hmm-hmm, hums Fitz.',
  'Goodnight, Gale. Goodnight, Dunkworth. Goodnight, Fitz the fox. Goodnight, {name}. Just right for all… shh. The moon tucks the hill in.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Fitzgerald the fox on Hazelby Hill hates washing up, so all his plates are flat, with not one bowl or cup. “No bubbles for me,” he sings. “One lick, and flat is fine!”',
  'Fitz serves leek soup to Gale the crane and {name} on plates so flat. Gale’s long beak goes tap, tap, tap, and that is that. She smiles politely, her tummy rumbling.',
  '“TOO FLAT! TOO TALL! CAN’T EAT AT ALL!” Fitz slurps up Gale’s soup too, plate and all. “Not hungry? Shame!” Gale bows very low and goes home. “Toodle-oo.”',
  'Next night, Gale serves carrot stew in jars so tall and thin. Her beak dips in. But Fitz can’t get his snout in! Lick, lick at the rim. Not one single crumb!',
  '“TOO FLAT! TOO TALL! CAN’T EAT AT ALL!” Hungry Fitz trudges home past the old well wall. “Hmph,” he mutters to the moon. “So THAT’S how it feels.”',
  'He leans for a drink, too far, and SPLOSH! In he goes. The water is only knee-deep, but the walls are too slippy for toes. Slip, slide, splash. “Help! Anybody?”',
  'Along trots Dunkworth the goat. “Free water!” calls Fitz with a grin. “The sweetest in the land!” “Ooh, free? What a bargain!” And Dunkworth leaps in. He never looks first.',
  'Fitz climbs up the goat’s back and curly horns, and hops out free. “Hey!” bleats Dunkworth. “What about ME?” Fitz stops, one paw in the air. “Er… I don’t know.”',
  'Fitz sits down and thinks of the jar, and how bad it felt to be left out hungry. His grumpy heart melts. “Oh dear,” he whispers. “I’ve gone and done it again.”',
  'He runs to Gale’s house. “I’m sorry about the plate! Please help. There’s a goat in the well, and it’s late!” “And I’m sorry about the jar,” says Gale. “Quick, let’s go!”',
  '{name} spots the well rope. “Gale, your neck is so long! Pass the rope to Dunkworth, and we’ll all pull strong!” Gale dips her long neck down. Dunkworth grabs on tight.',
  'Heave! Heave! Up walks the goat, clip, clop, out! “Next time,” says Dunkworth, “I’ll look first, no doubt.” He shakes himself dry and splashes everyone, twice.',
  '“Midnight soup at mine!” says Fitz. “For everyone, I mean. A jar, a bucket, a bowl, a plate, all scrubbed clean!” He fills them with soup, steaming and green.',
  '“NOT FLAT, NOT TALL! JUST RIGHT FOR ALL!” They slurp and they sip by the old stone wall. Gale has a jar, Dunkworth a bucket, Fitz a plate, and {name} a bowl.',
  'Fitz washes the dishes, humming, with bubbles floating high. The goat yawns. The crane yawns. The moon sails slowly by. Hmm-hmm, hums Fitz. It’s not so bad.',
  'Goodnight, Gale. Goodnight, Dunkworth. Goodnight, Fitz the fox. Goodnight, sleepy {name}. Just right for all… shh. The moon tucks Hazelby Hill in.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Fitzgerald Flintwhisker, the fox on Hazelby Hill, hates washing up, so all his plates are flat, with not one bowl or cup. “No bubbles for me,” he sings, swishing his tail. “One lick, and flat is fine! Why scrub?”',
  'Fitz serves leek soup to Gale the crane and {name} on plates so flat. Gale’s long, pointy beak goes tap, tap, tap, and that is that. She smiles politely, her tummy rumbling like faraway thunder.',
  '“TOO FLAT! TOO TALL! CAN’T EAT AT ALL!” Fitz slurps up Gale’s soup too, plate and all. “Not hungry? Shame!” Gale bows very low and goes home. “Toodle-oo,” she says, thinking hard.',
  'Next night, Gale serves carrot stew in jars so tall and thin. Her beak dips right in. But Fitz can’t get his snout in! Lick, lick, lick at the rim. Not one single crumb! Not even a pea!',
  '“TOO FLAT! TOO TALL! CAN’T EAT AT ALL!” Hungry Fitz trudges home in the dark, past the old well wall. “Hmph,” he mutters to the moon, kicking a pebble. “So THAT’S how it feels. Rude.”',
  'He leans for a drink, too far, and SPLOSH! In he goes. The water is only knee-deep, but the walls are too slippy for toes. Slip, slide, splash, slip. “Help! Anybody? Anybody at all?”',
  'Along trots Dunkworth the goat, chewing somebody’s sock. “Free water!” calls Fitz with a grin. “The sweetest in the land!” “Ooh, free? What a bargain!” And Dunkworth leaps in. He never, ever looks first.',
  'Fitz climbs up the goat’s back and over his curly horns, and hops out free. “Hey!” bleats Dunkworth from the bottom. “What about ME?” Fitz stops, one paw in the air. “Er… I don’t know.”',
  'Fitz sits down and thinks of the tall jar, and how bad it felt to be left out, hungry, while somebody else had supper. His grumpy heart melts. “Oh dear,” he whispers. “I’ve gone and done it again.”',
  'He runs all the way to Gale’s house. “I’m sorry about the plate! Please help. There’s a goat in the well, and it’s late!” “And I’m sorry about the jar,” says Gale, grabbing her shawl. “Quick, let’s go!”',
  '{name} spots the old well rope. “Gale, your neck is so long! Pass the rope to Dunkworth, and we’ll all pull strong!” Gale dips her long neck down into the dark. Dunkworth grabs on tight.',
  'Heave! Heave! Up walks the goat, clip, clop, out! “Next time,” says Dunkworth, “I’ll look first, no doubt.” He shakes himself dry and splashes everyone, twice. “Sorry. Bargain splash.”',
  '“Midnight soup at mine!” says Fitz. “For everyone, I mean. A jar, a bucket, a bowl, a plate, all scrubbed clean!” He fills each one with soup, steaming and green, and nobody gets a flat one by mistake.',
  '“NOT FLAT, NOT TALL! JUST RIGHT FOR ALL!” They slurp and they sip by the old stone wall. Gale has a jar, Dunkworth a bucket, Fitz a plate, and {name} a bowl, warm in both hands.',
  'Then Fitz washes the dishes, humming, with bubbles floating high. The goat yawns a goaty yawn. The crane yawns a crane yawn. The moon sails slowly by. Hmm-hmm, hums Fitz, up to his elbows in suds. It’s not so bad.',
  'Goodnight, Gale. Goodnight, Dunkworth. Goodnight, Fitz the fox, curled by a pile of clean dishes. Goodnight, sleepy {name}. Just right for all… shh. The moon tucks Hazelby Hill in.',
];

export default {
  id: 'fitzgerald-flintwhisker-never-washes-up',
  title: 'Fitzgerald Flintwhisker Never Washes Up',
  mood: 'bedtime',
  genre: 'fablesKindness',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'grumpy-heart', 'silly-food'],
  source: {
    tale: 'The Fox and the Crane + The Fox and the Goat',
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'Fitz the fox hates washing up, so he serves Gale the crane soup on a flat plate. Gale serves stew in a tall jar. Then Fitz tricks a bargain-loving goat into a well, and {name} finds the rope that turns everyone’s supper just right. Too flat! Too tall!',
  lesson: 'Treat others how you would like to be treated, and look before you leap.',
  artStyle:
    'Moonlit linocut-style prints with soft hand-printed texture and gentle ink-and-wash shading, like a cosy rhyming bedtime book: Hazelby Hill under a big cream moon, a round fox den with a door made from an old tea tray, a crane’s tall reed house full of jars and vases, an old stone well with a wooden winch, a bucket and a rope, and a midnight picnic by the well wall. Palette of midnight blue, moon cream, fox orange, sage green and lantern gold. Fitzgerald “Fitz” Flintwhisker is a slim orange fox with a white-tipped tail and a striped apron he never uses, with a stack of shiny flat plates; at the end he is up to his elbows in soap bubbles. Gale Reedsby is a tall grey crane with a red cap of feathers and a long knitted shawl. Dunkworth is a shaggy white goat with curly horns, always chewing something (a sock, a napkin, a leaf). The child carries a little moon lantern.',
  scenes: [
    'Hazelby Hill at moonrise: Fitz the fox licking a flat plate clean beside a stack of more flat plates and an untouched sink.',
    'Supper at the fox den: Gale the crane tapping her long beak on a flat plate of soup; the child watching; Fitz slurping.',
    'Fitz licking up Gale’s soup too; Gale bowing politely at the door with a thoughtful look.',
    'Gale’s reed house: carrot stew in tall thin jars; Gale’s beak deep in one; Fitz licking only the rim.',
    'Fitz trudging home past an old stone well, tummy rumbling, scowling up at the moon.',
    'Fitz leaning too far over the well, then standing knee-deep at the bottom, paws sliding on the slippery walls.',
    'Dunkworth the goat, chewing a sock, leaping into the well with delight while Fitz grins up from below.',
    'Fitz scrambling up the goat’s back and horns and out; Dunkworth bleating from the bottom.',
    'Fitz alone at the top of the well, remembering the tall jar in a small thought bubble.',
    'Fitz knocking at Gale’s door; Gale grabbing her shawl; both saying sorry.',
    'The child pointing at the well rope; Gale dipping her long neck down to Dunkworth.',
    'Everyone heaving on the winch; Dunkworth walking up the wall and out, then shaking water everywhere.',
    'Fitz scrubbing a jar, a bucket, a bowl and a plate, filling each with green soup.',
    'A midnight picnic by the well: Gale with a jar, Dunkworth with a bucket, Fitz with a plate, the child with a bowl.',
    'Fitz up to his elbows in soap bubbles that float toward the moon; the others yawning.',
    'Everyone asleep on Hazelby Hill by a pile of clean dishes, under the big cream moon.',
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
      ask: 'What should {name} say to the hungry fox?',
      options: [
        {
          icon: '🦊',
          label: 'Now you know!',
          line: '“Now you know how it feels,” says {name}.',
        },
        {
          icon: '🥕',
          label: 'Try a straw!',
          line: '“Try a straw!” says {name}. Too short!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} tell Fitz to do?',
      options: [
        {
          icon: '🏃',
          label: 'Run for help!',
          line: '“Run for help!” says {name}.',
        },
        {
          icon: '🐐',
          label: 'Don’t leave the goat!',
          line: '“Don’t leave Dunkworth!” says {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
