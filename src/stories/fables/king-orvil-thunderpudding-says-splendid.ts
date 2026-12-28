import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'SPLENDID! BOOM! Run!',
  'Team, go! {name} too!',
  'Grumpy wolf. Knit, knit.',
  'Fluff! Soft wool!',
  'SPLENDID! BOOM! Gone!',
  'Sniff, sniff? Eek!',
  'Puff! Cushion! ACHOO!',
  'BOOM! Gone again!',
  '{name} sees why.',
  'Shh, King. Click-clack!',
  'Big or small!',
  'Click-clack! They stay!',
  'Hop, hop. Hello, King.',
  'Not scared now.',
  'Room for all!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'King Orvil is a lion. He wants a picnic where big animals sit next to small ones. “SPLENDID!” He claps his paws. BOOM! They all run away!',
  '{name} has a team to help the King. Shivvy is a scared little hare. Clovis is a fluffy lamb. Their map shows where to sit. “Big or small, there’s room for all!”',
  'First, they need big animals. Here’s Woolfric the wolf. He’s knitting. “No picnics,” he says. “And no lambs. Hmph!”',
  'Clovis is so scared that bits of fluff fall off him. {name} picks some up. “Look, Woolfric! You can knit with this. It’s so soft!”',
  'So the wolf sits next to the lamb! It worked! The King is so happy that he claps. “SPLENDID!” BOOM! They all run away again.',
  'Next, here’s Rumbold, a big dog. He wants to sniff Shivvy. She has a list of all the things she’s scared of. That’s on it!',
  'So Clovis throws a pillow. Puff! Rumbold sniffs that. ACHOO! It’s so funny that Shivvy laughs. Now she’s not scared of him.',
  'It worked again! The King claps. “SPLENDID!” BOOM! It’s so loud! They all run away one more time. Oh no!',
  '{name} looks at Shivvy’s list. What scares her the most? It’s not the wolf or the dog. It’s the King’s loud clap!',
  '“I’m so loud!” says the King. “Oh dear!” “Wiggle your hair,” says {name}. There are clips in it. Click-clack! That’s not loud!',
  'So the team gets everyone to come back. A tiger sits by a ladybug. “Big or small, there’s room for all!”',
  'The King is so happy that he wants to clap. But he wiggles his hair. Click-clack! This time, nobody runs away!',
  'But nobody small is next to the King. Then little Shivvy hops over. She sits right next to him!',
  '“I always wanted to sit with the big animals,” says Shivvy. “But I was too scared. Now I’m not scared anymore.”',
  'Big or small, there’s room for all! Click! One of the King’s clips lands on Shivvy’s ear. She keeps it.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'King Orvil is a lion with clothes pegs in his mane. He plans a picnic where big and small sit side by side. “SPLENDID!” BOOM! Everyone runs.',
  '“Team Side-by-Side, roll call!” Shivvy the worried hare. Clovis the fluffy lamb. And {name}, the Seat Planner. Big or small, room for all!',
  'Mission One: Woolfric the wolf is knitting a very long scarf. “I do not do picnics,” he grumbles. “Or lambs.”',
  'Clovis is so nervous that fluff puffs off him. {name} catches some. “Woolfric, this is the softest wool ever!” Woolfric scoots closer.',
  'Woolfric sits by Clovis, only for the wool, he says. It works! Then the King cheers. “SPLENDID!” BOOM! Everyone runs again.',
  'Mission Two: Rumbold the bloodhound wants to sniff Shivvy, just a little. Shivvy checks her Worry List. Number 47: being sniffed.',
  'Clovis fires the Cushion Blaster. Puff! Rumbold sniffs the cushion instead. ACHOO! Shivvy laughs and crosses out number 47.',
  'It works again! And then the King claps. “SPLENDID!” BOOM! Shivvy leaps three hedges. Rumbold trips on his own ears.',
  '{name} reads the Worry List right to the top. Number 1: the King’s big clap. The problem is not the wolf or the dog. It is the King!',
  'Mission Three: help the King. He tries a whisper. “Splendid.” A pigeon falls over. “Wiggle your mane instead!” says {name}. Click-clack go the pegs.',
  'The team brings everyone back: Woolfric and Clovis, Rumbold and Shivvy, a tiger by a ladybird, a bear by a vole. Big or small, room for all!',
  'Everyone sits side by side. The King’s cheeks puff up, ready to boom… He wiggles his mane instead. Click-clack! Nobody runs.',
  'But the King has nobody small beside him. Then Shivvy, the most worried hare of all, hops over and sits right next to him.',
  '“I have waited my whole life,” says Shivvy, “for a day when small ones can sit by big ones and not be scared.”',
  'Woolfric wraps his long scarf around everyone. One peg pings off the King’s mane and lands on Shivvy’s ear. She keeps it.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'King Orvil Thunderpudding is a huge, kind lion with a mane full of clothes pegs. He plans a picnic where big and small sit side by side. He claps. “SPLENDID!” BOOM! Everybody runs.',
  '“Team Side-by-Side, roll call!” Shivvy Quickwhisker, the hare with the Worry List. Clovis, the lamb with the Cushion Blaster. And {name}, the Seat Planner with the chalk. Big or small, room for all!',
  'Mission One: Woolfric Purlwick the wolf is knitting a scarf as long as a lane. “I do not do picnics,” he grumbles. “And I certainly do not do lambs.” Clovis trembles.',
  'Clovis is so nervous that little clouds of fluff puff off him. {name} catches one. “Woolfric, feel this. It is the softest wool in the kingdom!” Woolfric scoots a little closer.',
  'Woolfric sits right next to Clovis, only for the wool, he says, and knits him a tiny scarf. It works! Then the King cheers. “SPLENDID!” BOOM! Everybody runs again.',
  'Mission Two: Rumbold Snufflegrass the bloodhound, whose ears are so long he trips on them, just wants to sniff Shivvy’s head. Shivvy checks her Worry List. Number 47: being sniffed.',
  'Clovis fires the Cushion Blaster. Puff! A cushion lands between them. Rumbold sniffs the cushion instead and does an enormous ACHOO. Shivvy laughs and crosses out number 47.',
  'It works again! And then the King claps. “SPLENDID!” BOOM! Shivvy leaps over three hedges. Rumbold trips on his ears. The common is empty. Not even a beetle.',
  '{name} reads the Worry List again, all the way to the top. Number 1: the King’s big clap. The problem is not the wolf or the dog. It is the kind, loud King!',
  'Mission Three: help the King. He tries a whisper. “Splendid.” A pigeon falls over. “Wiggle your mane instead!” says {name}. The pegs go click-clack, like a tiny tambourine.',
  'The team rounds everyone up again: Woolfric and Clovis, Rumbold and Shivvy, a tiger beside a ladybird, a bear beside a vole, a heron beside a frog. Big or small, room for all!',
  'Everyone sits side by side. The King’s cheeks puff up, ready for a SPLENDID… He holds it in. He wiggles his mane. Click-clack! Nobody runs. Not even the ladybird.',
  'But the King has nobody small beside him, and his tail droops. Then Shivvy, the most worried hare in the kingdom, takes a deep breath, hops over and sits right next to him.',
  '“I have waited my whole life,” says Shivvy, “for a day when the small can sit beside the big and not be scared.” The King dabs his eye with a sock from his mane.',
  'Woolfric’s scarf is long enough to wrap around everyone. The King whispers, “Splendid.” One peg pings off his mane and lands on Shivvy’s ear. She wears it all day.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'King Orvil Thunderpudding is a huge, kind lion who does all the kingdom’s washing himself, so his mane is full of clothes pegs. He plans a picnic where big and small sit side by side. He claps. “SPLENDID!” BOOM! Everybody runs.',
  '“Team Side-by-Side, roll call!” Shivvy Quickwhisker, the hare with the very long Worry List. Clovis Tufton, the lamb with the Cushion Blaster. And {name}, the Seat Planner with the chalk and the map. Big or small, room for all!',
  'Mission One: Woolfric Purlwick the wolf is knitting a scarf as long as a lane, and he is not in the mood. “I do not do picnics,” he grumbles. “And I certainly do not do lambs.” Clovis trembles from hoof to ear.',
  'Clovis is so nervous that little clouds of fluff puff off him like dandelion seeds. {name} catches one. “Woolfric, feel this. It is the softest wool in the whole kingdom!” Woolfric sniffs. Woolfric scoots a little closer.',
  'Woolfric sits right next to Clovis, only for the wool, he says, and somehow knits him a tiny matching scarf. It works! Then the King leaps up and cheers. “SPLENDID!” BOOM! Everybody runs again.',
  'Mission Two: Rumbold Snufflegrass the bloodhound, whose ears are so long he trips on them, only wants to sniff Shivvy’s head. Just once. Shivvy unrolls her Worry List. Number 47, in wobbly writing: being sniffed.',
  'Clovis fires the Cushion Blaster. Puff! A fat, fluffy cushion lands between them. Rumbold sniffs the cushion instead and does the most enormous ACHOO. Shivvy laughs so hard she crosses out number 47.',
  'It works again! And then the King claps his great paws. “SPLENDID!” BOOM! Shivvy leaps over three hedges. Rumbold trips on both his ears. The common is empty. Not even a beetle is left.',
  '{name} reads the Worry List again, slowly, all the way to the very top. Number 1, in big letters: the King’s clap. The problem is not the wolf. It is not the dog. It is the kind, loud King!',
  'Mission Three: help the King. He tries a whisper. “Splendid.” A pigeon falls over. He tries a smaller whisper. A tulip bends. “Wiggle your mane instead!” says {name}. The pegs go click-clack, like a tiny tambourine.',
  'The team rounds everyone up again, one by one: Woolfric and Clovis, Rumbold and Shivvy, a tiger beside a ladybird, a bear beside a vole, a heron beside a very small frog. Big or small, room for all!',
  'Everyone sits side by side on the blankets. The King’s cheeks puff up like two balloons, ready for a SPLENDID… He holds it in. He wiggles his mane. Click-clack! Nobody runs. Not even the ladybird.',
  'But the King has nobody small beside him, and his tail droops in the grass. Then Shivvy, the most worried hare in the whole kingdom, takes a deep breath, hops over, and sits right next to him.',
  '“I have waited my whole life,” says Shivvy, “for a day when the small can sit beside the big and not be scared.” The King dabs his eye with a sock from his mane, very quietly.',
  'Woolfric’s scarf is long enough to wrap around everyone at once. The King whispers, “Splendid.” One peg pings off his mane and lands on Shivvy’s ear. She wears it all day, like a medal.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Clovertop Common, under a little pink moon that stays out all day, King Orvil Thunderpudding does the whole kingdom’s washing himself, so his mane is full of clothes pegs. He plans a picnic where big and small sit side by side. He claps. “SPLENDID!” BOOM! Everybody runs.',
  '“Team Side-by-Side, roll call!” Shivvy Quickwhisker, the hare with a Worry List so long it trails behind her. Clovis Tufton, the lamb with the Cushion Blaster. And {name}, the Seat Planner with the chalk and the Big Seating Map. Big or small, room for all!',
  'Mission One: Woolfric Purlwick the wolf is knitting a scarf as long as a lane, and he is not in the mood for visitors. “I do not do picnics,” he grumbles. “And I certainly do not do lambs.” Clovis trembles from hoof to ear.',
  'Clovis is so nervous that little clouds of fluff puff off him like dandelion seeds. {name} catches one and holds it up. “Woolfric, feel this. It is the softest wool in the whole kingdom!” Woolfric sniffs suspiciously. Then Woolfric scoots a little closer.',
  'Woolfric sits right next to Clovis, only for the wool, he insists, and somehow ends up knitting him a tiny matching scarf. Mission One works! Then the King bounds up, delighted, and cheers. “SPLENDID!” BOOM! Everybody runs again.',
  'Mission Two: Rumbold Snufflegrass the bloodhound, whose ears are so long he trips over them, only wants to sniff Shivvy’s head. Just once. Very politely. Shivvy unrolls her Worry List. Number 47, in wobbly writing: being sniffed.',
  'Clovis fires the Cushion Blaster. Puff! A fat, fluffy cushion lands exactly between them. Rumbold sniffs the cushion instead, wiggles his nose, and does the most enormous ACHOO in history. Shivvy laughs so hard she crosses out number 47.',
  'Mission Two works too! And then the King claps his great paws together. “SPLENDID!” BOOM! Shivvy leaps over three hedges and a wheelbarrow. Rumbold trips on both his ears. The common is empty. Not even a beetle is left.',
  '{name} reads the Worry List again, slowly, all the way to the very top. Number 1, in the biggest letters of all: the King’s clap. The problem is not the wolf. It is not the dog. It is the kind, enormous, very loud King!',
  'Mission Three: help the King. He tries a whisper. “Splendid.” A pigeon falls over. He tries a smaller whisper. A tulip bends in half. “Wiggle your mane instead!” says {name}. The pegs go click-clack, exactly like a tiny tambourine.',
  'The team rounds everyone up again, one by one: Woolfric and Clovis, Rumbold and Shivvy, a tiger beside a ladybird, a bear beside a vole, a heron beside a very small and nervous frog. Big or small, room for all!',
  'Everyone sits side by side on the checked blankets. The King’s cheeks puff up like two balloons, ready for the biggest SPLENDID ever… He holds it in. He wiggles his mane instead. Click-clack! Nobody runs. Not even the ladybird.',
  'But the King has nobody small beside him, and his long tail droops sadly in the grass. Then Shivvy, the most worried hare in the whole kingdom, takes a very deep breath, hops over, and sits right next to him.',
  '“I have waited my whole life,” says Shivvy, “for a day when the small can sit beside the big and not be scared.” The King dabs his eye with a sock from his mane, as quietly as a lion possibly can.',
  'Woolfric’s scarf turns out to be long enough to wrap around everyone at once. The King whispers, “Splendid.” One clothes peg pings off his mane and lands on Shivvy’s ear. She wears it all day, like a medal.',
];

export default {
  id: 'king-orvil-thunderpudding-says-splendid',
  title: 'King Orvil Thunderpudding Says SPLENDID (Shh!)',
  mood: 'daytime',
  genre: 'fablesTogether',
  voice: 'rescue-mission',
  touches: ['rescue-team', 'grumpy-heart', 'kind-heroes'],
  source: { tale: 'The Kingdom of the Lion', origin: "Aesop's Fables (Townsend no. 9)" },
  blurb:
    'King Orvil wants big and small animals to picnic side by side, and every time it works he shouts SPLENDID so loudly that everyone runs. Team Side-by-Side (a worried hare, a fluffy lamb and {name}) has three missions, and the last one is the King.',
  lesson: 'A good kingdom is one where the smallest can sit beside the biggest and feel safe.',
  artStyle:
    'Bright, chunky cut-paper collage with visible paper edges and pencil scribbles, like a busy rescue-mission poster. Clovertop Common is a rolling green field dotted with checked picnic blankets under a small pink moon that stays in the daytime sky, with hedges, a wheelbarrow and washing lines. King Orvil Thunderpudding is an enormous golden lion with a round, kind face and a big tawny mane bristling with wooden clothes pegs, a few socks still pegged in it; when he shouts SPLENDID, big jagged yellow BOOM shapes burst out. Shivvy Quickwhisker is a small grey hare with one floppy ear, wearing a red lanyard and trailing a very long paper Worry List. Clovis Tufton is a round white lamb who sheds little puffs of fluff when nervous, carrying a toy-like blue Cushion Blaster on a strap. Woolfric Purlwick is a lanky grey wolf with bushy eyebrows and knitting needles, always attached to an impossibly long stripy green-and-orange scarf. Rumbold Snufflegrass is a droopy brown bloodhound whose ears drag on the ground. The child wears a Seat Planner badge and carries chalk and a big folded map. Grass greens, sunshine yellow, tomato red and sky blue. Funny, busy and warm, with tiny side jokes in every corner.',
  scenes: [
    'Clovertop Common under a pink daytime moon: King Orvil, mane full of clothes pegs, clapping SPLENDID with a jagged BOOM; small animals diving into burrows.',
    'Roll call: Shivvy with her long Worry List, Clovis with the Cushion Blaster, and the child with chalk and the Seating Map, all striking a team pose.',
    'Woolfric the wolf on a stump knitting a scarf that snakes off the page; Clovis trembling at a safe distance.',
    'Clovis shedding puffs of fluff; the child catching one; Woolfric leaning in, eyebrows raised.',
    'Woolfric and Clovis side by side in matching scarves; then a giant BOOM from the King and both flying off in opposite directions.',
    'Rumbold the bloodhound tripping on his ears, nose out; Shivvy holding up her Worry List open at number 47.',
    'A fluffy cushion landing between them; Rumbold mid-ACHOO; Shivvy laughing and crossing out number 47.',
    'Another BOOM: Shivvy sailing over three hedges and a wheelbarrow, Rumbold tangled in his ears, the common empty except a startled snail.',
    'The child reading the very top of the Worry List: number 1, the King’s clap, with a drawing of a huge paw.',
    'The King whispering and a pigeon toppling over; then the King wiggling his mane so the pegs clatter like a tambourine.',
    'The team leading pairs back: wolf and lamb, dog and hare, tiger and ladybird, bear and vole, heron and frog.',
    'Everyone sitting side by side on blankets; the King with puffed cheeks, holding in a shout, wiggling his peg-filled mane.',
    'The King alone, tail drooping; Shivvy taking a deep breath and hopping over to sit beside him.',
    'Shivvy speaking up beside the King; the King dabbing his eye with a striped sock pulled from his mane.',
    'Everyone wrapped in Woolfric’s endless scarf; a single peg landing on Shivvy’s ear like a medal.',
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
      ask: 'How should {name} help shy Clovis and grumpy Woolfric: check the Seating Map, or say the team words?',
      options: [
        {
          icon: '🗺️',
          label: 'Check the map',
          line: '{name} checks the Seating Map. One seat for a wolf, one seat for a lamb, right next to each other.',
        },
        {
          icon: '📣',
          label: 'Say the team words',
          line: '“Big or small, room for all!” calls {name}. Woolfric rolls his eyes, but he listens.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} tell the King about his loud clap: whisper in his ear, or draw it on the map?',
      options: [
        {
          icon: '🤫',
          label: 'Whisper in his ear',
          line: '{name} whispers into the King’s big furry ear. His eyes go wide. “Me? Oh dear.”',
        },
        {
          icon: '🖍️',
          label: 'Draw it on the map',
          line: '{name} draws a big paw and a BOOM on the map. The King stares at it. “Me? Oh dear.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
