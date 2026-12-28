import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, Leonidas! Hi, {name}!',
  'Easy, breezy! BZZZ!',
  '“I challenge you!”',
  'Bzzz! Easy, breezy.',
  'Squelch! Slippery plop!',
  'Flip-flops! “I WIN!”',
  'Champion! Champion! Champion!',
  'Uh-oh. Look out!',
  'Splat! Stuck! Help!',
  'Sun cream, {name}!',
  'Wheee! Free!',
  'Easy, breezy, friends.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Leonidas the lion is a lifeguard. That means he keeps everyone safe at the beach. {name} makes a sandcastle.',
  '“Easy, breezy!” says Leonidas. He’s never mad. BZZZ! Here comes Spiff. He’s a tiny bug with a prize.',
  '“I can beat you, Lion!” says Spiff. “If I win, I get your chair!” “Cool,” says Leonidas.',
  'Bzzz! Bzzz! Spiff buzzes in his ears. But Leonidas doesn’t get mad. “Easy, breezy.”',
  'Leonidas has sun cream on his nose. Spiff lands in it. Squelch! It’s so slippery that he slides off!',
  'Leonidas gets down to fix his shoes. Spiff sits in his chair! “I WIN!” he shouts.',
  '“I’m the best at EVERYTHING!” Spiff flies around and around the beach.',
  'He looks at his shiny prize. He doesn’t look where he’s going. Watch out, Spiff!',
  'Splat! He flies into a spider’s bed. It’s made of sticky string! “If I pull him out, it will rip,” says the spider.',
  '“I know!” says {name}. “Leonidas, your sun cream is slippery! Spiff slid right off your nose!”',
  'So Leonidas puts some on the sticky string. Wheee! Spiff slides right out! And the bed didn’t rip.',
  '“I’m not the best at everything,” says Spiff. “Thank you!” Now he works with Leonidas. “Easy, breezy!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Leonidas the lion is the lifeguard. He has sun cream on his nose and red flip-flops. {name} builds a sandcastle.',
  '“Easy, breezy, that’s how it goes,” he says. Then, BZZZ! In zooms Spiff the gnat with a shiny trophy.',
  '“Lion, I challenge you! The champion gets your chair!” squeaks Spiff. Leonidas just yawns. “Cool,” he says.',
  'Spiff buzzes in his ears. Bzzz! Bzzz! Leonidas does not swat or roar. “Easy, breezy, that’s how it goes.”',
  'Spiff lands in the sun cream on his nose. Squelch! Then he slides off with a slippery plop. {name} notices.',
  'Spiff knocks the flip-flops crooked. Leonidas climbs down to line them up. Spiff zips into the chair. “I WIN!”',
  '“Cool,” says Leonidas, lying on a towel. But Spiff zooms round and round the beach, shouting, “Champion of EVERYTHING!”',
  'He polishes his trophy as he flies. He does not look where he is going. Look out for that hammock!',
  'Splat! Spiff is stuck in Mrs. Loopwell’s sticky spider hammock. “If I pull, it will rip!” she grumbles.',
  'Leonidas strolls over. “No worries.” Then {name} remembers the slippery plop. “Leonidas! Your sun cream is slippery!”',
  'Leonidas dabs sun cream on the sticky threads. Spiff slides out, wheee, and the hammock does not rip at all!',
  '“One win doesn’t make me champion of everything,” says Spiff. Now he helps Leonidas. “Easy, breezy, that’s how it goes!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Leonidas Sunsoak, lion lifeguard of Driftwood Cove. He has sun cream on his nose and red flip-flops lined up toward the sea. {name} builds a sandcastle below.',
  'He says, “Sand in my mane, sun on my nose. Easy, breezy, that’s how it goes.” Then, BZZZ! In zooms Spiff Fizzbang, a gnat with a bottle-cap trophy.',
  '“Lion! I challenge you!” squeaks Spiff. “The champion gets the lifeguard chair!” He polishes his trophy. Leonidas yawns. “Cool,” he says, and keeps watching the waves.',
  'Spiff buzzes in his left ear. Bzzz! He buzzes in his right ear. Bzzz! Leonidas does not swat or roar. He just hums, “Easy, breezy, that’s how it goes.”',
  'So Spiff dives at the lion’s nose and lands in the sun cream. Squelch! He is stuck, then slides free with a slippery plop. {name} notices. Leonidas just sniffs.',
  'Then Spiff knocks the red flip-flops crooked. Too much! Leonidas climbs down to line them up again, toes to the sea. And Spiff zips into the empty chair. “I WIN!”',
  '“Cool,” says Leonidas, lying on a towel. But Spiff is not cool at all. “Champion of the lion! Champion of EVERYTHING!” he shouts, zooming in victory laps.',
  'He polishes his trophy as he flies, admiring his face in it. He does not look where he is going. Between two palm trees hangs a brand-new hammock.',
  'Splat! Spiff sticks fast. Out pops Mrs. Loopwell, a grumpy spider in eight striped socks. “My best hammock!” she snaps. “It’s sticky till sundown. If I pull, it rips.”',
  'Leonidas strolls over. “No worries,” he hums. Then {name} remembers how Spiff slid off the lion’s nose with a slippery plop. “Leonidas! Your sun cream is slippery!”',
  'Leonidas dabs a tiny blob of sun cream on each sticky thread. Spiff slides out, wheee, into the lion’s paw. The hammock does not rip. “Hmph. Clever,” says Mrs. Loopwell.',
  '“I beat a lion, then a hammock beat me,” says Spiff quietly. “One win doesn’t make me champion of everything.” Now he helps the lifeguard. “Easy, breezy, that’s how it goes!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is Leonidas Sunsoak, lion lifeguard of Driftwood Cove. He has a whistle, sun cream on his nose and red flip-flops lined up toward the sea. {name} builds a sandcastle below the chair.',
  'He says, “Sand in my mane, sun on my nose. Easy, breezy, that’s how it goes.” Then, BZZZ! In zooms Spiff Fizzbang, a gnat with a sweet-wrapper cape and a bottle-cap trophy.',
  '“Lion!” squeaks Spiff. “I challenge you! The champion gets the lifeguard chair!” He polishes his trophy with one wing. Leonidas yawns. “Cool,” he says, and keeps watching the waves.',
  'Spiff buzzes in his left ear. Bzzz! He buzzes in his right ear. Bzzz! Leonidas does not swat. He does not roar. He just hums, “Easy, breezy, that’s how it goes.”',
  'So Spiff dives at the lion’s nose and lands in the sun cream. Squelch! He is stuck, kicking his tiny legs, then slides free with a slippery plop. {name} notices. Leonidas just sniffs.',
  'Then Spiff knocks the red flip-flops crooked. That is too much! Leonidas climbs down to line them up again, toes to the sea. And Spiff zips into the empty chair. “I WIN!”',
  '“Cool,” says Leonidas, lying on a towel. “Easy, breezy.” But Spiff is not breezy at all. “Champion of the lion! Champion of EVERYTHING!” he shouts, doing victory laps over the crabs.',
  'He polishes his trophy as he flies. He admires his face in it. He does not look where he is going. And between two palm trees hangs Mrs. Loopwell’s brand-new hammock.',
  'Splat! Spiff sticks fast, trophy and all. Out pops Mrs. Gossamy Loopwell, a grumpy spider in eight striped socks. “My best hammock!” she snaps. “It’s sticky till sundown. If I pull, it rips.”',
  'Leonidas strolls over. “No worries,” he hums. Spiff wriggles and squeaks. Then {name} remembers how Spiff slid off the lion’s nose with a slippery plop. “Leonidas! Your sun cream is slippery!”',
  'Leonidas dabs a tiny blob of sun cream on each sticky thread. Spiff slides out, wheee, right into the lion’s paw. The hammock does not rip at all. “Hmph. Clever,” says Mrs. Loopwell.',
  '“I beat a lion,” says Spiff quietly, “and then a hammock beat me. One win doesn’t make me champion of everything.” Now he is assistant lifeguard. “Easy, breezy,” they say, “that’s how it goes.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is Leonidas Sunsoak, the lion lifeguard of Driftwood Cove. He has a whistle, a white stripe of sun cream on his nose and red flip-flops lined up neatly, pointing at the sea. {name} is building a sandcastle below the tall lifeguard chair.',
  'He likes to say his rhyme. “Sand in my mane, sun on my nose. Easy, breezy, that’s how it goes.” Then, BZZZ! A gnat called Spiff Fizzbang zooms in, wearing a sweet-wrapper cape and carrying a gold bottle-cap trophy.',
  '“Lion!” squeaks Spiff. “I challenge you! Whoever wins is champion, and the champion gets the lifeguard chair!” He polishes his trophy with one wing. Leonidas yawns. “Cool,” he says, and goes back to watching the waves.',
  'Spiff buzzes in his left ear. Bzzz! He buzzes in his right ear. Bzzz! He buzzes up and down his mane. Leonidas does not swat and he does not roar. He just hums, “Easy, breezy, that’s how it goes.”',
  'So Spiff dives at the lion’s nose and lands right in the sun cream. Squelch! He is stuck for a moment, kicking his tiny legs, then slides free with a slippery plop. {name} notices. Leonidas just sniffs.',
  'Then Spiff zooms under the chair and knocks the red flip-flops crooked. Now that is too much. Leonidas climbs down to line them up again, very neatly, toes to the sea. And Spiff zips into the empty chair. “I WIN!”',
  '“Cool,” says Leonidas, and lies down on a towel. “Easy, breezy.” But Spiff is not easy or breezy at all. “Champion of the lion! Champion of the cove! Champion of EVERYTHING!” he shouts, doing victory laps over the crabs.',
  'He polishes his trophy as he flies. He admires his own face in it. He is not looking where he is going. And between two palm trees hangs Mrs. Loopwell’s brand-new hammock, woven from silky spider thread.',
  'Splat! Spiff flies straight into it and sticks fast, trophy and all. Out pops Mrs. Gossamy Loopwell, a grumpy spider in eight striped socks. “My best hammock!” she snaps. “It stays sticky till sundown. If I pull, it rips.”',
  'Leonidas strolls over. “No worries,” he says. “Easy, breezy, that’s how it goes.” Spiff is wriggling and squeaking. Then {name} remembers how Spiff slid off the lion’s nose with a slippery plop. “Leonidas! Your sun cream is slippery!”',
  'Leonidas dabs a tiny blob of sun cream on each sticky thread. Spiff slides out, wheee, right into the lion’s big paw. The hammock does not rip one bit. Even Mrs. Loopwell almost smiles. “Hmph. Clever,” she says.',
  '“I beat a lion,” says Spiff quietly, “and then a hammock beat me. One win does not make me champion of everything.” Now he sits on the lion’s nose stripe as assistant lifeguard. “Easy, breezy,” they say, “that’s how it goes.”',
];

export default {
  id: 'leonidas-sunsoak-stays-cool',
  title: 'Leonidas Sunsoak Stays Cool (Bzzz)',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'cool-and-calm',
  touches: ['shout-along', 'small-outsmarts-big'],
  source: { tale: 'The Gnat and the Lion', origin: 'Aesop’s Fables (Townsend no. 195)' },
  blurb:
    'A gnat with a bottle-cap trophy challenges the coolest lion lifeguard on the beach, and wins the chair. Then he does a victory lap straight into a sticky spider hammock. Easy, breezy: {name} knows what’s slippery.',
  lesson:
    'Don’t let one win make you boastful: a show-off who stops looking can get stuck on something small.',
  artStyle:
    'Sunny risograph-style picture-book art printed in three inks, coral pink, sea teal and sunshine yellow, with a little grainy overlap and offset edges, flat shapes and lots of beach space. Driftwood Cove is a curve of pink sand with three small moons in a pale daytime sky, two leaning palm trees, a tall white lifeguard chair and a row of curious crabs. Leonidas Sunsoak is a big, relaxed lion with a sandy, wind-tousled mane, a thick white stripe of sun cream down his nose, a whistle on a teal cord, and red flip-flops that are always lined up neatly pointing at the sea (when they are crooked, his eyebrow twitches). Spiff Fizzbang is a tiny gnat drawn just big enough to see, with a crumpled pink sweet-wrapper cape, buzzing motion lines and a gold bottle-cap trophy he is always polishing. Mrs. Gossamy Loopwell is a round, grumpy spider in eight striped socks, whose hammock between the palms is a lacy web that glints.',
  scenes: [
    'Driftwood Cove under three pale moons: Leonidas in his tall lifeguard chair, sun cream on his nose, red flip-flops lined up below; the child building a sandcastle.',
    'Leonidas singing with eyes half closed; a tiny gnat in a sweet-wrapper cape zooming in with a bottle-cap trophy.',
    'Spiff hovering in front of the lion’s huge face, waving his trophy; Leonidas mid-yawn.',
    'Spiff buzzing around both ears with zigzag motion lines; Leonidas perfectly still, humming.',
    'Spiff stuck in the white sun cream on the lion’s nose, legs kicking, then sliding off with a plop; the child watching closely.',
    'Leonidas on the sand lining up his flip-flops with great care while Spiff sits in the big chair, arms raised.',
    'Leonidas lying on a towel; Spiff doing loop-the-loops over a row of unimpressed crabs.',
    'Spiff polishing his trophy mid-flight, looking at his reflection, heading straight for a lacy hammock between two palms.',
    'Spiff stuck in the web hammock; Mrs. Loopwell in eight striped socks glaring with her arms folded (all eight).',
    'Leonidas strolling over; the child pointing at the lion’s sun-cream nose, an idea on the child’s face.',
    'Leonidas dabbing tiny blobs of cream on the threads; Spiff sliding out into his big paw; Mrs. Loopwell almost smiling.',
    'Leonidas back in his chair, flip-flops lined up; Spiff sitting on the cream stripe on his nose with a tiny whistle; the child waving.',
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
      ask: 'Spiff is zooming around showing off! What should {name} shout: “Look where you’re going!” or “Well done!”?',
      options: [
        {
          icon: '👀',
          label: 'Look where you’re going!',
          line: '“Look where you’re going!” shouts {name}. But Spiff is too busy to listen.',
        },
        {
          icon: '🏆',
          label: 'Well done!',
          line: '“Well done!” calls {name}. But Spiff is too busy to listen.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Spiff is stuck! What should {name} do: run for Leonidas, or tell Spiff to keep still?',
      options: [
        {
          icon: '🏃',
          label: 'Run for Leonidas',
          line: '{name} runs to fetch the lifeguard.',
        },
        {
          icon: '✋',
          label: 'Tell Spiff: keep still',
          line: '“Keep still, Spiff!” says {name}, and waves to the lifeguard.',
        },
      ],
    },
  ],
} satisfies StarterStory;
