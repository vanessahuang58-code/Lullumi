import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Lucky day!” “Hmm.”',
  'BONK! “Bad luck!” “Signpost.”',
  'SPLOSH! “Bad luck!” “Puddle.”',
  '“OW!” “Thistle.”',
  '“Worst luck ever!” “Hmph.”',
  '“Nap time.” “Not THERE!”',
  'Roll… roll… “{name}, help!”',
  '“Eek! A well!”',
  '“Who did it?” “…Me.”',
  'Tiptoe, tiptoe.',
  'PUFF! “Bad lu—” “Ha!”',
  '{name} turns the map.',
  'The comet! “Lucky!”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Murgatroyd is a wombat. Peeksie is a ladybug. They climb a hill with {name}. “I’ll be lucky today!” says Murgatroyd.',
  'BONK! He looks at his big map, and he walks into a sign. “Bad luck!” “That’s not luck,” says Peeksie. “That’s a sign.”',
  'SPLOSH! “Bad luck again!” “That’s a puddle,” says Peeksie. “And you’re holding your map upside down.”',
  'He sits on some thorns. “OW! Why is my luck so bad?” “You didn’t look!” says Peeksie.',
  '“It’s all because of you!” he yells. “You’re my bad luck!” Peeksie looks so sad. Hmph.',
  '“I need a nap,” he says. He lies down by a deep, deep well. “Not THERE!” says Peeksie. Zzz.',
  'He rolls over in his sleep. Now he might fall in! Peeksie is too small to stop him. “{name}, help!”',
  'He wakes up, and he looks down into the well. It’s so deep! “EEK!”',
  '“If you fell in, who would you be mad at?” asks Peeksie. “You,” he says. “Oh. But you just saved me! I’m sorry.”',
  'Now he’s so careful! “Is that a well?” “No, that’s a flower.” “Is THAT a well?” “No, that’s my foot.”',
  'Peeksie laughs. She’s not looking. PUFF! She flies right into a flower! “Bad lu…” “That’s not luck!” laughs Murgatroyd.',
  '{name} turns the map the right way up. Now they know the way! They get to the top with no more bonks.',
  'A shooting star flies by! “Lucky!” says Murgatroyd. Peeksie smiles. “That one was a little bit me,” she says.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Murgatroyd the wombat, Peeksie the ladybird and {name} climb Wobblestone Hill. “Today will be lucky!” “Today will be fine, if you look.”',
  'BONK! Murgatroyd’s huge map covers his face. “Bad luck!” Peeksie stamps the signpost: NOT LUCK. “That was a signpost.”',
  'SPLOSH! “Bad luck AGAIN!” “Puddle. And your map is upside down.” “Wombats read upside down.” “No, they don’t.”',
  'He plonks down on a thistle. “OW! Luck, why do you hate me?” “I am right HERE, Murgatroyd.” Stamp. NOT LUCK.',
  '“You’re the worst luck in the whole galaxy!” Peeksie’s seven spots droop. “Hmph.” {name} gives Peeksie a tiny pat.',
  '“I need a little lie-down.” He flops right at the edge of the old stone well. “Not THERE—” “Zzzz.”',
  'In his sleep he rolls closer… and closer. Peeksie pushes. Nothing. She’s far too small. “{name}, help! Wake him up!”',
  'Murgatroyd snorts awake and peers over the edge. Down, down, down. “EEK!” “If you’d rolled in, who would you blame?” “…You.”',
  '“The signpost?” “You.” “The puddle?” “You.” “The thistle?” “Very much you.” Murgatroyd blinks. “Oh. Sorry, Peeksie.”',
  'Now he tiptoes and pokes every pebble. “Is THAT a well?” “That’s a daisy.” “Is THAT a well?” “That’s my foot.”',
  'Peeksie lectures, flying backwards… PUFF! Straight into a dandelion clock. “Bad lu—” Murgatroyd grins and stamps her: NOT LUCK.',
  '{name} turns the map the right way up. “The bench is that way!” They reach the top. No bonks at all.',
  'Over the hill sails the Teatime Comet. “Lucky!” says Murgatroyd. Peeksie smiles. “That one… was a bit me.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Murgatroyd Snoozewort the wombat, Peeksie Clovercheek the ladybird and {name} set off up Wobblestone Hill to see the Teatime Comet. “Today will be lucky!” “Today will be fine, if you look where you’re going.”',
  'BONK! Murgatroyd’s enormous map is open across his face. “Ow! Bad luck!” Peeksie takes out her tiny rubber stamp and stamps the signpost: NOT LUCK. “That was a signpost, Murgatroyd.”',
  'SPLOSH! “Bad luck AGAIN!” “That was a puddle. And your map is upside down.” “Wombats read upside down. Everybody knows that.” “No, they don’t.” “Well, I do.”',
  'He plonks down to sulk, right on a thistle. “OW! Luck, why do you HATE me?” Peeksie folds all six arms. “I am right HERE, Murgatroyd.” Stamp. NOT LUCK.',
  '“You’re the worst luck in the whole galaxy!” Peeksie says nothing. Her seven spots droop. “…Hmph.” {name} gives Peeksie a tiny pat, very gently, with one finger.',
  '“I’m tired. I need a little lie-down.” Murgatroyd flops right at the edge of the old stone well, with the map for a blanket. “Not THERE, you silly—” “Zzzzz.”',
  'In his sleep, Murgatroyd rolls closer to the well… and closer. Peeksie pushes with all her might. Nothing. She is far, far too small. “{name}, help! We have to wake him up!”',
  'Murgatroyd snorts awake and peers over the edge. Down, down, down, into the dark. “EEK!” Peeksie lands on his nose. “If you’d rolled in there, who would you have blamed?” “…You.” “Exactly.”',
  '“The signpost?” “You. Map on face.” “The puddle?” “You. Map upside down.” “The thistle?” “Very much you.” Murgatroyd blinks slowly. “Oh. I’m sorry, Peeksie. You’re actually quite good luck.”',
  'Now he tiptoes and pokes every pebble with a stick. “Is THAT a well?” “That’s a daisy.” “Is THAT a well?” “That’s my foot.” “Careful,” says Peeksie, “not ridiculous.”',
  'Peeksie lectures him, flying backwards up the path… PUFF! Straight into a dandelion clock. Seeds everywhere. “Bad lu—” Murgatroyd grins, takes her stamp and stamps a leaf: NOT LUCK.',
  '{name} turns the big map the right way up. “Look! Comet Bench is that way!” They climb to the very top of Wobblestone Hill, and nobody bonks into anything at all.',
  'Over the hill sails the Teatime Comet, gold and swishy. “What luck!” says Murgatroyd. Peeksie smiles. “That one… was a bit me.” “And looking where I’m going,” says Murgatroyd, “was a bit me.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Murgatroyd Snoozewort the wombat, Peeksie Clovercheek the ladybird and {name} set off up Wobblestone Hill to see the Teatime Comet. “Today will be lucky, I can feel it!” “Today will be fine, if you look where you’re going.”',
  'BONK! Murgatroyd’s enormous map is open right across his face. “Ow! Bad luck!” Peeksie takes out her tiny rubber stamp and stamps the signpost: NOT LUCK. “That was a signpost, Murgatroyd. A large one.”',
  'SPLOSH! “Bad luck AGAIN!” “That was a puddle. And your map is upside down.” “Wombats read upside down. Everybody knows that.” “No, they don’t.” “Well, I do.” He drips grumpily.',
  'He plonks down to sulk, right on a prickly thistle. “OW! Luck, why do you HATE me?” Peeksie folds all six arms. “I am right HERE, Murgatroyd. Sitting on your ear.” Stamp. NOT LUCK.',
  '“You’re the worst luck in the whole galaxy!” Peeksie says nothing at all. Her seven spots droop. “…Hmph.” {name} gives the little ladybird a tiny pat, very gently, with one finger.',
  '“I’m tired. I need a little lie-down.” Murgatroyd flops right at the crumbly edge of the old stone well, with the map for a blanket. “Not THERE, you silly sausage—” “Zzzzz.”',
  'In his sleep, Murgatroyd rolls closer to the well… and closer… and closer. Peeksie pushes with all her might. Nothing. She is far, far too small. “{name}, help! We have to wake him up, quick!”',
  'Murgatroyd snorts awake and peers over the edge. Down, down, down, into the cold, echoey dark. “EEK!” Peeksie lands on his nose. “If you’d rolled in there, who would you have blamed?” “…You.” “Exactly.”',
  '“The signpost?” “You. Map on face.” “The puddle?” “You. Map upside down.” “The thistle?” “Very much you.” Murgatroyd blinks slowly. “Oh. I’m sorry, Peeksie. You’re actually rather good luck, aren’t you?”',
  'Now he tiptoes and pokes every single pebble with a stick. “Is THAT a well?” “That’s a daisy.” “Is THAT a well?” “That’s my foot.” “Careful,” sighs Peeksie, “not ridiculous.”',
  'Peeksie lectures him all the way, flying backwards up the path… PUFF! Straight into a dandelion clock. Seeds everywhere. “Bad lu—” Murgatroyd grins, borrows her stamp and stamps a leaf: NOT LUCK.',
  '{name} turns the big map the right way up. “Look! Comet Bench is that way!” They climb to the very top of Wobblestone Hill, and nobody bonks, splashes or sits on anything prickly at all.',
  'Over the hill sails the Teatime Comet, gold and swishy, right on time. “What luck!” says Murgatroyd. Peeksie smiles. “That one… was a bit me.” “And looking where I’m going,” says Murgatroyd, “was a bit me.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Murgatroyd Snoozewort the wombat, Peeksie Clovercheek the ladybird and {name} set off up Wobblestone Hill to see the Teatime Comet, which only flies past once a year. “Today will be lucky, I can feel it in my whiskers!” “Today will be fine, if you look where you’re going.”',
  'BONK! Murgatroyd’s enormous map is open right across his face. “Ow! Bad luck!” Peeksie takes out her tiny rubber stamp and stamps the signpost: NOT LUCK. “That was a signpost, Murgatroyd. A large, very obvious one.”',
  'SPLOSH! “Bad luck AGAIN!” “That was a puddle. And your map is upside down.” “Wombats read upside down. Everybody knows that.” “No, they don’t.” “Well, I do.” He drips grumpily into his boots.',
  'He plonks down to sulk, right on a prickly purple thistle. “OW! Luck, why do you HATE me?” Peeksie folds all six arms. “I am right HERE, Murgatroyd. Sitting on your ear. Where I always sit.” Stamp. NOT LUCK.',
  '“You’re the worst luck in the whole entire galaxy!” Peeksie says nothing at all. Her seven spots droop, one by one. “…Hmph.” {name} gives the little ladybird a tiny pat, very gently, with just one finger.',
  '“I’m exhausted. I need a little lie-down.” Murgatroyd flops right at the crumbly edge of the old stone well, with the map for a blanket. “Not THERE, you silly sausage—” “Zzzzz.” Too late. He is snoring like a kettle.',
  'In his sleep, Murgatroyd rolls closer to the well… and closer… and closer. Peeksie pushes with all her might. Nothing. She is far, far too small to budge a wombat. “{name}, help! We have to wake him up, quick!”',
  'Murgatroyd snorts awake and peers over the edge. Down, down, down, into the cold, echoey dark. “EEK!” Peeksie lands on his nose. “If you’d rolled in there, who would you have blamed?” A long pause. “…You.” “Exactly.”',
  '“The signpost?” “You. Map on face.” “The puddle?” “You. Map upside down.” “The thistle?” “Very much you.” Murgatroyd blinks slowly, like a wombat having a big thought. “Oh. I’m sorry, Peeksie. You’re actually rather marvellous luck, aren’t you?”',
  'Now he tiptoes everywhere and pokes every single pebble with a stick. “Is THAT a well?” “That’s a daisy.” “Is THAT a well?” “That’s my foot.” “Careful,” sighs Peeksie, “not ridiculous. There’s a difference.”',
  'Peeksie lectures him all the way, flying backwards up the path so she can wag a finger… PUFF! Straight into a dandelion clock. Seeds everywhere. “Bad lu—” Murgatroyd grins, borrows her stamp and stamps a leaf: NOT LUCK.',
  '{name} turns the big map the right way up at last. “Look! Comet Bench is that way!” They climb to the very top of Wobblestone Hill, and nobody bonks, splashes, sits on anything prickly or naps anywhere silly at all.',
  'Over the hill sails the Teatime Comet, gold and swishy, right on time. “What luck!” says Murgatroyd. Peeksie smiles. “That one… was a bit me.” “And looking where I’m going,” says Murgatroyd, sharing his biscuit, “was a bit me.”',
];

export default {
  id: 'murgatroyd-snoozewort-blames-his-luck',
  title: 'Murgatroyd Snoozewort Blames His Luck',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'shout-along'],
  source: { tale: 'The Traveler and Fortune', origin: 'Aesop’s Fables (Townsend no. 151)' },
  blurb:
    'Murgatroyd the wombat reads his map upside down, naps anywhere and blames every bonk on bad luck. His luck is a very small, very fed-up ladybird with a rubber stamp. {name} is about to see a lot of stamping.',
  lesson: 'Before you blame bad luck, check if you were looking where you were going.',
  artStyle:
    'Bright, chunky gouache paintings with visible brushstrokes on warm paper, sunny and slapstick, lots of white space around the two pals so their faces read clearly. Palette: grass green, buttercup yellow, sky blue, ladybird red and warm wombat brown, with a gold comet at the end. Wobblestone Hill is a round green hill with a winding path, a tall wooden signpost, a muddy puddle, purple thistles, a mossy old stone well near the top and a wooden bench marked COMET BENCH at the summit. Murgatroyd Snoozewort is a large, round, sleepy-eyed brown wombat in a green knitted walking jumper and muddy boots, always holding an enormous unfolded paper map (drawn upside down until page 12). Peeksie Clovercheek is a tiny bright red ladybird with seven black spots, six crossable arms and a tiny wooden rubber stamp that prints red NOT LUCK marks, which appear on things page after page (signpost, puddle edge, thistle, leaf). The child carries the picnic basket. Speech bubbles are big and bold.',
  scenes: [
    'The foot of Wobblestone Hill: Murgatroyd beaming behind his huge map, Peeksie on his ear frowning, the child with a picnic basket.',
    'Murgatroyd walking face-first into a signpost, BONK; Peeksie stamping a red NOT LUCK on the post.',
    'Murgatroyd sitting in a muddy puddle with the map clearly upside down; Peeksie and the child pointing at it.',
    'Murgatroyd leaping up off a purple thistle; Peeksie with all six arms folded, stamp raised.',
    'Peeksie drooping on a blade of grass, spots sagging; the child giving her a one-finger pat; Murgatroyd stomping ahead.',
    'Murgatroyd flopped asleep at the very edge of the mossy old well, map as blanket; Peeksie waving frantically.',
    'Murgatroyd rolling closer to the well in his sleep; tiny Peeksie pushing with all her might; the child running to help.',
    'Murgatroyd awake, peering down the dark well, fur on end; Peeksie standing on his nose, eyebrows raised.',
    'A row of red NOT LUCK stamps back down the path (signpost, puddle, thistle) as Murgatroyd counts them on his claws.',
    'Murgatroyd tiptoeing, poking a daisy with a stick; Peeksie rolling her eyes; the child giggling behind.',
    'Peeksie flying backwards into a dandelion clock, seeds bursting; Murgatroyd grinning and stamping a leaf.',
    'The child holding the map the right way up and pointing; the three of them reaching Comet Bench at the top.',
    'The gold Teatime Comet sweeping over the hill; Murgatroyd, Peeksie and the child on the bench sharing biscuits.',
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
      ask: 'Murgatroyd keeps bumping into things. What should {name} tell him: “Turn your map around” or “Watch your feet”?',
      options: [
        {
          icon: '🗺️',
          label: 'Turn your map around',
          line: '“Turn your map around!” says {name}. “Pfft,” says Murgatroyd.',
        },
        {
          icon: '👣',
          label: 'Watch your feet',
          line: '“Watch your feet!” says {name}. “Pfft,” says Murgatroyd.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Quick! How should {name} wake Murgatroyd: tickle his nose with grass, or shout very loudly?',
      options: [
        {
          icon: '🌾',
          label: 'Tickle with grass',
          line: '{name} tickles the wombat’s nose with a long grass. A-A-ACHOO!',
        },
        {
          icon: '🎤',
          label: 'Shout very loudly',
          line: '{name} shouts very loudly, right in the wombat’s ear. WAKEY-WAKEY!',
        },
      ],
    },
  ],
} satisfies StarterStory;
