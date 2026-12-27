import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Ready, Cornelius?” “Ready.”',
  '“Catch the cheese!”',
  '“GO!” “Going…”',
  '“Hello, snail!” “CORNELIUS!”',
  'Chomp. Thlop! “Oops.”',
  '“…An old one.”',
  '{name} asks, “Who caught it before?”',
  '“Remember me.”',
  '“Sorry, Cornelius.”',
  '“Where is it?” “I know!”',
  'Bump. Well. Cabbages!',
  'Push! Steer! Up!',
  '“Chief Cheese Knower!”',
  '“Tell me a story.”',
  'Goodnight, {name}. Zzz.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s the Cheese Roll, a big race! {name} holds the bell. “Are you ready, Cornelius?” asks Dashkin the ferret. “Ready,” says the old dog.',
  'A big round cheese rolls down the hill. Cornelius has to catch it before it falls in the pond. He does it every year!',
  'The cheese rolls! “GO!” shouts Dashkin. “I’m going…” says Cornelius. But he’s so slow! His knees are old.',
  'Cornelius stops to talk to a snail. “Did I ever tell you about the time…” “CORNELIUS!” shouts Dashkin. “Run!”',
  'Chomp! Cornelius bites the cheese to stop it. But his old tooth is loose. It slips, and the cheese rolls away!',
  '“You dropped it!” says Dashkin. “What kind of cheese catcher does that?” Cornelius is sad. “An old one,” he says.',
  '“Dashkin,” says {name}, “who caught the cheese last year? And who caught it every year before that?” “Cornelius did,” says Dashkin.',
  '“I still want to run fast,” says Cornelius. “But my knees are old now. Please remember all the good things I did.”',
  '“You caught it for fifty years,” says Dashkin. “And I got mad about one time. I’m sorry, Cornelius.”',
  '“But where did the cheese go?” asks Dashkin. “I know a story about that,” says Cornelius. “One year, it rolled past the well…” “Yes! Tell me!”',
  'They go the same way as in his story. Past the well, and into the garden. There it is! The cheese is in the cabbages!',
  'Dashkin pushes the cheese up the hill. Cornelius shows her the way. {name} holds the light. Nobody has to hurry.',
  'Everybody cheers! “You’re not our cheese catcher now,” says Dashkin. “You’re our Chief Cheese Knower! You know everything about it!”',
  'They sit by the warm fire. “Tell me a story,” says Dashkin. “A slow one.” So Cornelius does.',
  '“Goodnight, old friend,” says Dashkin. “Goodnight, young Dashkin,” says Cornelius. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Dusk on Wobblebank Hill. {name} holds the big brass bell. “Ready, Cornelius?” asks Dashkin the ferret. “Ready,” says the old hound.',
  '“When the cheese rolls, you catch it before the pond. Like every year.” “Fifty years, young Dashkin.” “Forty-nine and a half. I counted.”',
  'The Moon Cheese rolls. “GO!” “Going,” says Cornelius, ears flapping. “That’s FAST?” “That’s fast for my knees.”',
  'Cornelius stops beside a snail. “Did I ever tell you about the year the cheese went up a tree?” “CORNELIUS! Twenty seconds!”',
  'He catches up at last. CHOMP! But his wobbly old tooth slips. Thlop! The cheese bounces away. “You DROPPED it!”',
  '“What kind of Catcher drops the cheese?” says Dashkin. Cornelius’s long ears droop. “…An old one.”',
  '{name} asks, “Dashkin, who caught the cheese last year? And the year before? And the year before that?” “…Cornelius.”',
  '“My heart still runs like a puppy,” says Cornelius. “It’s my knees and my tooth that got old. Remember what I was, too.”',
  'Dashkin looks at her stopwatch, then puts it away. “Fifty years of catching, and I only counted one drop. I’m sorry.”',
  '“But where IS the cheese?” “Did I ever tell you about the year it went round the well?” “YES! Tell me! Please!”',
  '“Bump on the third stone. Left at the well. Into the cabbages.” And there it is, wearing a cabbage leaf like a bonnet!',
  'Dashkin pushes. Cornelius steers with his nose. {name} lights the way. Up the hill they go, and nobody times it.',
  'At the top, everyone cheers. Dashkin pins on a new rosette. “Chief Cheese Knower!” “Did I ever tell you…?” “Not yet. Tell me.”',
  'By the warm fire, Dashkin curls up close. “Tell me a story,” she whispers. “A slow one.” And Cornelius does.',
  'Dashkin falls asleep under one long, soft ear. “Goodnight, young Dashkin.” The moon glows like a cheese. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Dusk on Wobblebank Hill. {name} holds the big brass bell, and the whole village waits. “Ready, Cornelius?” asks Dashkin the ferret, holding a silver stopwatch. “Ready,” says the old hound, tying his ears in a bow.',
  '“When the Moon Cheese rolls, you catch it before it reaches the duck pond. Like every year,” says Dashkin. “Fifty years, young Dashkin.” “Forty-nine and a half. I counted.” “Of course you did.”',
  'The moon peeks up, and the great round cheese starts to roll. “GO, Cornelius!” “Going,” says Cornelius, ears flapping. “That’s FAST?” cries Dashkin. “That’s fast for my knees,” he puffs.',
  'Halfway down, Cornelius stops beside a snail. “Did I ever tell you about the year the cheese went up a tree?” “CORNELIUS!” squeaks Dashkin. “Twenty-two seconds! Run!” “Oh. Right. Running.”',
  'He catches up at the bottom at last. CHOMP! But his wobbly old tooth wobbles, and the cheese slips right out. Thlop! It bounces away into the dark. “You DROPPED it!” cries Dashkin.',
  '“What kind of Catcher drops the Moon Cheese?” says Dashkin, stamping a tiny foot. Cornelius’s long ears droop all the way to the grass. “…An old one,” he says quietly.',
  '{name} has a question. “Dashkin, who caught the cheese last year?” “Cornelius.” “And the year before?” “Cornelius.” “And all the years before that?” Dashkin goes quiet. “…Cornelius.”',
  '“My heart still runs like a puppy, Dashkin,” says Cornelius. “It’s my knees and my tooth that got old. Please don’t be cross about what I am now. Remember what I was, too.”',
  'Dashkin looks at her stopwatch for a long time. Then she tucks it away. “Fifty years of catching,” she says, “and I only counted one drop. I’m sorry, Cornelius.” “Forty-nine and a half,” he smiles.',
  '“But where IS the cheese?” wails Dashkin. “It didn’t reach the pond!” Cornelius scratches his ear. “Did I ever tell you about the year it went round the well?” “YES! I mean, no! Tell me!”',
  '“Bump on the third stone. Left at the old well. Then it stops in the cabbage patch.” They follow every word. And there it is, snug in the cabbages, wearing a leaf like a bonnet!',
  'Dashkin pushes with her tiny paws. Cornelius steers with his big nose. {name} lights the way. Slowly, slowly, they roll the cheese back up the hill, and nobody looks at the stopwatch.',
  'At the top, the whole village cheers. Dashkin pins a new rosette on Cornelius’s collar. It says: Chief Cheese Knower. “Did I ever tell you about my first rosette?” “Not yet,” says Dashkin. “Tell me.”',
  'Beside the warm fire, Dashkin curls up close and yawns. “Tell me a story,” she whispers. “A slow one, please.” So Cornelius tells it slowly, and the stopwatch ticks away in her pocket, forgotten.',
  'Soon Dashkin is fast asleep under one long, soft ear, like a blanket. “Goodnight, young Dashkin,” Cornelius whispers. The moon glows round and golden, just like a cheese. Goodnight, old hound. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Dusk on Wobblebank Hill. {name} holds the big brass bell, and the whole village waits with cushions and cocoa. “Ready, Cornelius?” asks Dashkin the ferret, swinging a silver stopwatch. “Ready,” says the old hound, tying his long ears in a bow.',
  '“When the Moon Cheese rolls, you catch it before it reaches the duck pond. Like every year,” says Dashkin, the brand-new Cheese Marshal. “Fifty years, young Dashkin.” “Forty-nine and a half. I counted.” “Of course you did.”',
  'The moon peeks over the hill, and the great round cheese starts to roll. “GO, Cornelius!” “Going,” says Cornelius, his ears flapping like washing. “That’s FAST?” cries Dashkin. “That’s fast for my knees,” he puffs.',
  'Halfway down, Cornelius stops beside a snail. “Did I ever tell you about the year the cheese went up a tree? Well, it was a windy night…” “CORNELIUS!” squeaks Dashkin. “Twenty-two seconds! Run!” “Oh. Right. Running.”',
  'He catches up with the cheese at the bottom at last. CHOMP! But his wobbly old tooth wobbles, and the cheese slips right out of his mouth. Thlop! It bounces off into the dark. “You DROPPED it!” cries Dashkin.',
  '“What kind of Catcher drops the Moon Cheese?” says Dashkin, stamping a tiny foot. Nobody says anything. Cornelius’s long ears droop all the way down to the grass. “…An old one,” he says quietly.',
  '{name} has a question. “Dashkin, who caught the cheese last year?” “Cornelius.” “And the year before that?” “Cornelius.” “And all the years before that, back and back and back?” Dashkin goes very quiet. “…Cornelius.”',
  '“My heart still runs like a puppy, Dashkin,” says Cornelius softly. “It’s my knees and my tooth that got old. Please don’t be cross about what I am now. Remember what I was, too. I’m still the same dog inside.”',
  'Dashkin looks at her stopwatch for a long, long time. Then she tucks it into her pocket. “Fifty years of catching,” she says, “and I only counted one drop. I’m sorry, Cornelius.” “Forty-nine and a half,” he says, smiling.',
  '“But where IS the cheese?” wails Dashkin. “It never reached the pond! It could be anywhere!” Cornelius scratches his ear. “Did I ever tell you about the year it went round the well?” “YES! I mean, no! Tell me! Quickly!”',
  '“Bump on the third stone. Left at the old well. Then it always stops in the cabbage patch.” They follow every word, one bump at a time. And there it is, snug in the cabbages, wearing a big leaf like a bonnet!',
  'Dashkin pushes with her tiny paws. Cornelius steers with his big, wise nose. {name} lights the way. Slowly, slowly, they roll the cheese back up Wobblebank Hill, and for once nobody looks at the stopwatch at all.',
  'At the top, the whole village cheers and bangs their cocoa mugs. Dashkin pins a new rosette on Cornelius’s collar. It says: Chief Cheese Knower. “Did I ever tell you about my very first rosette?” “Not yet,” says Dashkin. “Tell me.”',
  'Beside the warm, crackly fire, Dashkin curls up close and yawns a big yawn. “Tell me a story,” she whispers. “A slow one, please.” So Cornelius tells it slowly, and the stopwatch ticks away in her pocket, quite forgotten.',
  'Soon Dashkin is fast asleep under one long, soft ear, tucked in like a blanket. “Goodnight, young Dashkin,” Cornelius whispers. The moon glows round and golden over the hill, just like a cheese. Goodnight, old hound. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Dusk on Wobblebank Hill. {name} holds the big brass bell, and the whole village waits on the grass with cushions and cocoa. “Ready, Cornelius?” asks Dashkin the ferret, swinging a silver stopwatch on a string. “Ready,” says the old grey-muzzled hound, tying his long ears in a bow.',
  '“When the Moon Cheese rolls, you catch it before it reaches the duck pond. Like every year,” says Dashkin, the brand-new Cheese Marshal, who is very proud of her badge. “Fifty years, young Dashkin.” “Forty-nine and a half. I counted.” “Of course you did.”',
  'The moon peeks over the hill, and the great round cheese starts to roll, faster and faster. “GO, Cornelius!” “Going,” says Cornelius, his ears flapping like washing on a line. “That’s FAST?” cries Dashkin. “That’s fast for my knees,” he puffs.',
  'Halfway down the hill, Cornelius stops beside a snail. “Did I ever tell you about the year the cheese went up a tree? Well, it was a windy night, much like this one…” “CORNELIUS!” squeaks Dashkin. “Twenty-two seconds! Run!” “Oh. Right. Running.”',
  'He catches up with the cheese at the very bottom at last. CHOMP! But his wobbly old tooth wobbles, and the cheese slips right out of his mouth. Thlop! It bounces off into the dark, bump, bump, bump. “You DROPPED it!” cries Dashkin.',
  '“What kind of Catcher drops the Moon Cheese?” says Dashkin, stamping a tiny foot and waving the stopwatch. Nobody says anything at all. Cornelius’s long ears droop all the way down to the grass. “…An old one,” he says quietly.',
  '{name} has a question. “Dashkin, who caught the cheese last year?” “Cornelius.” “And the year before that?” “Cornelius.” “And all the years before that, back and back and back, before anyone here was even born?” Dashkin goes very quiet. “…Cornelius.”',
  '“My heart still runs like a puppy, Dashkin,” says Cornelius softly. “It’s my knees and my tooth that got old. Please don’t be cross about what I am now. Remember what I was, too. I’m still the very same dog inside, just slower on the outside.”',
  'Dashkin looks at her stopwatch for a long, long time. Then she tucks it deep into her pocket. “Fifty years of catching,” she says, “and I only counted one drop. That wasn’t fair. I’m sorry, Cornelius.” “Forty-nine and a half,” he says, smiling a wobbly smile.',
  '“But where IS the cheese?” wails Dashkin. “It never reached the pond! It could be anywhere in the whole wide dark!” Cornelius scratches his ear. “Did I ever tell you about the year it went round the well?” “YES! I mean, no! Tell me! Quickly!”',
  '“Bump on the third stone. Left at the old well. Then it always, always stops in Mrs. Hoddle’s cabbage patch.” They follow every word, one bump at a time. And there it is, snug among the cabbages, wearing a big floppy leaf like a bonnet!',
  'Dashkin pushes with her tiny paws. Cornelius steers with his big, wise nose. {name} lights the way. Slowly, slowly, they roll the cheese back up Wobblebank Hill, resting whenever old knees need a rest, and for once nobody looks at the stopwatch at all.',
  'At the top, the whole village cheers and clinks their cocoa mugs. Dashkin pins a new rosette on Cornelius’s collar, right beside the faded old one. It says: Chief Cheese Knower. “Did I ever tell you about my very first rosette?” “Not yet,” says Dashkin. “Tell me.”',
  'Beside the warm, crackly fire, Dashkin curls up close and yawns an enormous yawn. “Tell me a story,” she whispers. “A slow one, please. With all the bumps in.” So Cornelius tells it slowly, and the stopwatch ticks away in her pocket, quite forgotten.',
  'Soon Dashkin is fast asleep under one long, soft ear, tucked in like a blanket. “Goodnight, young Dashkin,” Cornelius whispers, and his tail thumps once. The moon glows round and golden over the hill, just like a cheese. Goodnight, old hound. Goodnight, {name}.',
];

export default {
  id: 'cornelius-droopwhistle-has-a-story-about-that',
  title: 'Cornelius Droopwhistle Has a Story About That',
  mood: 'bedtime',
  genre: 'fablesKindness',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'slow-down', 'grumpy-heart'],
  source: { tale: 'The Old Hound', origin: "Aesop's Fables (Townsend no. 120)" },
  blurb:
    'Cornelius the old hound has caught the rolling Moon Cheese for fifty years (forty-nine and a half, says Dashkin the ferret, who times everything). Tonight his wobbly tooth lets it slip. {name} asks the question that changes Dashkin’s mind, and Cornelius’s endless stories turn out to be a map.',
  lesson:
    'Be kind to old friends for everything they have done, not cross about the one thing they can’t do anymore.',
  artStyle:
    'Warm ink-and-watercolor with loose pen lines and soft washes, in dusky blues, lavender, honey gold and lantern orange, getting darker and cosier page by page. Wobblebank Hill is a long bumpy green hill with a big flat third stone, an old stone well with a bucket, a duck pond at the bottom and Mrs. Hoddle’s cabbage patch; villagers (rabbits, moles, hedgehogs) sit on cushions with cocoa mugs. The Moon Cheese is a huge round golden cheese with a moon-shaped crescent stamped on its side. Cornelius Droopwhistle is a big, low, old basset-style hound with a grey muzzle, kind droopy eyes, ears so long he ties them in a bow on top of his head (they flap loose when he runs), one wobbly front tooth, and a faded blue rosette on a red collar. Dashkin is a small, quick, cream-and-brown ferret with a silver stopwatch on a string round her neck and a shiny Cheese Marshal badge; she is always mid-dash with speed lines. The child carries a big brass bell, later a lantern. A small snail in a striped shell appears on several pages, listening.',
  scenes: [
    'Dusk on Wobblebank Hill: villagers on cushions with cocoa; the child holding a big brass bell; Dashkin with her stopwatch; old Cornelius tying his ears in a bow.',
    'Dashkin pointing down the hill at the duck pond, showing Cornelius her clipboard of numbers; Cornelius looking patient.',
    'The moon rising; the golden Moon Cheese starting to roll; Cornelius lumbering after it, ears flapping loose; Dashkin hopping with impatience.',
    'Cornelius stopped halfway down, chatting to a small striped snail; Dashkin waving the stopwatch, squeaking.',
    'At the bottom, the cheese slipping out of Cornelius’s mouth past his wobbly tooth, bouncing off into the dark; Dashkin’s mouth wide open.',
    'Dashkin stamping a tiny foot; Cornelius’s ears drooping all the way to the grass; villagers looking at their cocoa.',
    'The child asking a question; Dashkin counting on her paws, then going quiet; behind them, a faint row of old rosettes in a picture frame.',
    'Cornelius speaking softly, a dreamy sketch above his head of a young speedy hound catching a cheese long ago.',
    'Dashkin tucking the stopwatch into her pocket, looking up at Cornelius with sorry eyes; Cornelius’s wobbly smile.',
    'Dashkin peering into the dark in every direction; Cornelius scratching his ear, about to tell a story.',
    'The path: a flat third stone, the old well, and the cheese sitting in Mrs. Hoddle’s cabbage patch wearing a floppy leaf like a bonnet.',
    'Dashkin pushing the cheese with tiny paws, Cornelius steering with his nose, the child holding up a light; resting halfway up the hill.',
    'At the top: villagers cheering with cocoa mugs; Dashkin pinning a shiny new rosette, “Chief Cheese Knower”, beside the faded old one.',
    'By a crackly fire, Dashkin curled up against Cornelius, listening, the stopwatch poking forgotten from her pocket.',
    'Dashkin asleep under one of Cornelius’s long ears like a blanket; Cornelius’s eyes closing; the round golden moon over the hill; the child yawning by the lantern.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'It’s time to start the Cheese Roll, {name}! Ring the bell once, or three times?',
      options: [
        { icon: '🔔', label: 'Ring it once', line: '{name} rings the bell once. DING!' },
        {
          icon: '🎶',
          label: 'Ring it three times',
          line: '{name} rings the bell three times. DING, DING, DING!',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'It’s dark! How should {name} light the way to the cheese: a lantern, or a jar of glow-worms?',
      options: [
        {
          icon: '🏮',
          label: 'A lantern',
          line: '{name} holds up a lantern, and Cornelius leads the way.',
        },
        {
          icon: '✨',
          label: 'A jar of glow-worms',
          line: '{name} holds up a jar of glow-worms, and Cornelius leads the way.',
        },
      ],
    },
  ],
} satisfies StarterStory;
