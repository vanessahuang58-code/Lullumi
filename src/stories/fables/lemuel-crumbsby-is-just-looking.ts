import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Lemuel. Full tummy.',
  'Oyster. Snore.',
  'Just looking.',
  'Sign: NO.',
  '{name}: “Maybe don’t.”',
  'Snap.',
  'Stuck.',
  'Pull, pull, pull.',
  'Dry shell. Bucket!',
  'Splosh. Pop!',
  '“Next time, knock.”',
  'Knock, knock.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Lemuel. He’s a mouse who lives by the sea. He ate lunch today. He ate it two times!',
  'This is an oyster. She lives in a shell, and it can open and shut. She’s asleep, so it’s open.',
  'Something shiny is in the shell. It looks like pudding! Lemuel isn’t hungry. He’s just looking.',
  'This is Sidney the crab. He holds up a sign. It says “NO.” Lemuel is still just looking.',
  '“Lemuel, don’t do that,” says {name}. “I’m just looking,” he says. But now his nose is in the shell!',
  'Snap! The shell shuts.',
  'Lemuel’s nose is stuck in there! The oyster is awake now. She doesn’t like this at all.',
  'They all pull. Lemuel pulls, {name} pulls and the crab pulls. But the shell stays shut!',
  '{name} looks at the shell. It’s too dry! Oysters live in water. So {name} runs to get some.',
  'Splosh! {name} pours water on the shell. Ahh! It opens! Lemuel falls on the sand. His nose is all pink.',
  '“Thank you, {name},” says the oyster. “And Lemuel, knock next time!” The crab holds up a sign. It says “HM.”',
  'The next day, Lemuel finds a new shell. He knocks. It doesn’t open. So he goes home and has a sandwich.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Lemuel Crumbsby, a harbour mouse with a napkin tucked into his jumper. Lemuel has had lunch. Twice.',
  'This is Mrs Pearlbottom. She is an oyster. She is asleep on the sand with her shell open, snoring small bubbles.',
  'Inside her shell is something wobbly and shiny, like pudding. Lemuel is not hungry. Lemuel is just looking.',
  'This is Sidney, a hermit crab who lives in a teacup. Sidney holds up a sign. It says “NO.” Lemuel is still just looking.',
  '“Lemuel,” says {name}, “maybe don’t.” “I’m just looking,” says Lemuel. His whiskers are inside the shell now.',
  'Snap. Just one small snap. Then nothing but the sea, very far away.',
  'Lemuel is not just looking any more. His nose is stuck. Mrs Pearlbottom is awake. She is not pleased.',
  'Lemuel pulls. {name} pulls. Sidney pulls. Mrs Pearlbottom does not open. She bumps along behind them like a grumpy suitcase.',
  '{name} notices that the oyster’s shell is dry and dusty. The sea is far away. {name} fills a bucket and runs back.',
  'Splosh. Mrs Pearlbottom sighs a long, wet sigh, and opens. Lemuel sits down on the sand. His nose is very pink.',
  '“Thank you, {name},” says Mrs Pearlbottom. Then she looks at Lemuel. “Next time, knock.” Sidney holds up a sign: “HM.”',
  'The next day, Lemuel finds a closed clam. Lemuel knocks. The clam stays shut. Lemuel walks away, eating a sandwich.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Lemuel Crumbsby. Lemuel is a harbour mouse on the Pier of Two Moons. He has a napkin tucked into his jumper. Today, Lemuel has already had lunch. Twice.',
  'This is Mrs Pearlbottom. Mrs Pearlbottom is an oyster. The tide has gone out, so she is asleep on the sand with her shell wide open. She snores in very small bubbles.',
  'Inside Mrs Pearlbottom is something wobbly and shiny. It looks a bit like pudding. Lemuel is not hungry. Lemuel has had lunch twice. Lemuel is just looking.',
  'This is Sidney. Sidney is a hermit crab who lives in a teacup. Sidney holds up a sign. The sign says “NO.” Lemuel reads the sign. Lemuel is still just looking. From closer.',
  '{name} is building a sandcastle nearby. “Lemuel,” says {name}, “maybe don’t.” “I’m just looking,” says Lemuel. His whiskers are inside the shell now. So is his nose.',
  'Snap. That is the whole sound. One small snap, and then nothing, except the sea, very far away, and a seagull, who goes back to his chip.',
  'Lemuel is not just looking any more. Lemuel’s nose is inside Mrs Pearlbottom. The rest of Lemuel is outside. Mrs Pearlbottom is awake. Mrs Pearlbottom is not pleased.',
  'Lemuel pulls. {name} pulls Lemuel. Sidney pulls {name}. Mrs Pearlbottom does not open. She bumps across the sand behind them all, like a very grumpy suitcase.',
  '{name} looks at Mrs Pearlbottom. The shell is dry. It is dusty. The sea is far away. {name} thinks about where oysters like to be, and runs to the sea with the sandcastle bucket.',
  'Splosh. Mrs Pearlbottom sighs a long, wet sigh. Mrs Pearlbottom opens. Lemuel sits down on the sand, very fast. His nose is pink. It is much pinker than before.',
  '“Thank you, {name},” says Mrs Pearlbottom. Then she looks at Lemuel. “Next time,” she says, “knock.” “I was just looking,” says Lemuel. Sidney holds up a sign. It says “HM.”',
  'The next day, Lemuel finds a big, closed clam. Lemuel knocks. Knock, knock. The clam stays shut. “That’s fine,” says Lemuel. Lemuel walks away and eats the cheese sandwich from {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Lemuel Crumbsby. Lemuel is a harbour mouse on the Pier of Two Moons. He has a napkin tucked into his stripy jumper. He always has a napkin tucked in. Today, Lemuel has already had lunch. Twice.',
  'This is Mrs Pearlbottom. Mrs Pearlbottom is an oyster. The two moons have pulled the tide out, so she is lying on the sand, fast asleep, with her shell wide open. She snores in very small bubbles.',
  'Inside Mrs Pearlbottom is something wobbly and shiny. It looks a bit like pudding. Lemuel is not hungry. Lemuel has had lunch twice. Lemuel would like everyone to know he is just looking.',
  'This is Sidney. Sidney is a hermit crab who lives in a teacup. Sidney holds up a sign. The sign says “NO.” Lemuel reads the sign carefully. Lemuel is still just looking. He is looking from slightly closer.',
  '{name} is building a sandcastle nearby. {name} sees how close Lemuel is. “Lemuel,” says {name}, “maybe don’t.” “I’m just looking,” says Lemuel. His whiskers are inside the shell now. So is his nose.',
  'Snap. That is the whole sound. One small snap, and then nothing at all, except the sea, very far away, and a seagull, who has seen this kind of thing before and goes back to his chip.',
  'Lemuel is not just looking any more. Lemuel’s nose is inside Mrs Pearlbottom. The rest of Lemuel is outside Mrs Pearlbottom. Mrs Pearlbottom is awake. Mrs Pearlbottom is not pleased. Sidney holds up a new sign: “TOLD YOU.”',
  'Lemuel pulls. {name} pulls Lemuel. Sidney pulls {name}. Mrs Pearlbottom does not open. Mrs Pearlbottom comes along, bumping across the sand behind them all, like a very grumpy suitcase.',
  '{name} looks at Mrs Pearlbottom. The shell is dry. It is dusty. The sea is very far away. {name} thinks about where oysters like to be. Then {name} picks up the sandcastle bucket and runs to the sea.',
  'Splosh. Mrs Pearlbottom sighs a long, wet, happy sigh. Mrs Pearlbottom opens. Lemuel sits down on the sand, very fast. His nose is pink. It is quite a lot pinker than it was this morning.',
  '“Thank you, {name},” says Mrs Pearlbottom. Then she looks at Lemuel for a long time. “Next time,” she says, “knock.” “I was just looking,” says Lemuel. Nobody says anything. Sidney holds up a sign. It says “HM.”',
  'The next day, Lemuel finds a big, closed clam. Lemuel stops. Lemuel knocks. Knock, knock. The clam stays shut. “That’s fine,” says Lemuel. Lemuel walks away and eats the cheese sandwich from {name}. He is not looking at anything.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Lemuel Crumbsby. Lemuel is a harbour mouse on the Pier of Two Moons. He has a napkin tucked into his stripy jumper. He always has a napkin tucked into his stripy jumper, just in case. Today, Lemuel has already had lunch. Twice.',
  'This is Mrs Pearlbottom. Mrs Pearlbottom is an oyster. The two moons have pulled the tide a long way out, so she is lying on the sand, fast asleep, with her shell wide open. She snores in very small, very polite bubbles.',
  'Inside Mrs Pearlbottom is something wobbly and shiny. It looks a little bit like pudding. Lemuel is not hungry. Lemuel has had lunch twice, and a biscuit he does not count. Lemuel would like everyone to know that he is just looking.',
  'This is Sidney. Sidney is a hermit crab who lives in a teacup with a chip in it. Sidney holds up a sign. The sign says “NO.” Lemuel reads the sign carefully. Lemuel is still just looking. He is looking from slightly closer.',
  '{name} is building a sandcastle nearby and sees how close Lemuel has got. “Lemuel,” says {name}, “maybe don’t.” “I am just looking,” says Lemuel. His whiskers are inside the shell now. So is his nose. So, nearly, is the napkin.',
  'Snap. That is the whole sound. One small snap, and then nothing at all, except the sea, very far away, and a seagull on a post, who has seen this kind of thing before and goes back to his chip.',
  'Lemuel is not just looking any more. Lemuel’s nose is inside Mrs Pearlbottom. The rest of Lemuel is outside Mrs Pearlbottom. Mrs Pearlbottom is awake now. Mrs Pearlbottom is not pleased. Sidney holds up a brand-new sign. It says “TOLD YOU.”',
  'Lemuel pulls. {name} pulls Lemuel. Sidney pulls {name}. Mrs Pearlbottom does not open. Mrs Pearlbottom simply comes along, bumping across the sand behind the three of them, like a very grumpy suitcase that nobody packed.',
  '{name} looks at Mrs Pearlbottom. The shell is dry. It is dusty. It is very warm in the sun. The sea is very far away. {name} thinks about where oysters like to be. Then {name} picks up the sandcastle bucket and runs all the way to the sea.',
  'Splosh. Mrs Pearlbottom sighs a long, wet, happy sigh. Mrs Pearlbottom opens. Lemuel sits down on the sand, very fast. His nose is pink. It is quite a lot pinker than it was this morning. Lemuel does not mention this.',
  '“Thank you, {name},” says Mrs Pearlbottom. Then she looks at Lemuel for a long, long time. “Next time,” she says, “knock.” “I was just looking,” says Lemuel. Nobody says anything. Sidney holds up a sign. It says “HM.”',
  'The next day, Lemuel finds a big, shiny, tightly closed clam. Lemuel stops. Lemuel knocks. Knock, knock. The clam stays shut. “That’s fine,” says Lemuel. Lemuel walks away and eats the cheese sandwich from {name}. He is not looking at anything at all.',
];

export default {
  id: 'lemuel-crumbsby-is-just-looking',
  title: 'Lemuel Crumbsby Is Just Looking (Snap.)',
  mood: 'daytime',
  genre: 'fablesEnough',
  voice: 'deadpan',
  touches: ['grumpy-heart'],
  source: { tale: 'The Mouse and the Oyster', origin: 'Aesopic tradition' },
  blurb:
    'Lemuel the harbour mouse has had lunch twice. He is not hungry. He is just looking at the sleeping oyster. From closer. And closer. Snap. A very dry seaside story in which {name} saves a pink nose with a sandcastle bucket.',
  lesson: 'When you already have enough, don’t go poking your nose in. Stop and think first.',
  artStyle:
    'Quiet, flat, deadpan picture-book art in muted ink and wash with lots of empty sandy space, so the small details carry the jokes. A pale lilac sky with two small moons, a long wooden pier, a wide flat beach and the sea a thin blue line very far away. Lemuel Crumbsby is a small brown mouse with round ears in a red-and-white stripy sailor jumper, a white napkin always tucked into the collar. Mrs Pearlbottom is a large, knobbly grey oyster with a pearly pink inside, two barnacles on her top shell like eyebrows, and tiny snore bubbles. Sidney is a small hermit crab who lives in a chipped blue teacup and holds up hand-lettered cardboard signs. A seagull on a post eats one chip in the background of several pages. Faces are simple dots and lines; the eyes do the acting.',
  scenes: [
    'The Pier of Two Moons: Lemuel standing with his napkin tucked in, surrounded by two empty lunch boxes.',
    'Mrs Pearlbottom asleep on the wide sand with her shell open, tiny snore bubbles rising; the sea a thin line far away.',
    'Lemuel standing by the open oyster, staring at the shiny inside, holding a spoon behind his back.',
    'Sidney in his teacup holding up a sign that says NO; Lemuel leaning noticeably closer.',
    'The child with a sandcastle and bucket, looking up; Lemuel’s nose and whiskers already inside the shell.',
    'A wide, nearly empty page: the closed oyster with a mouse tail sticking out; the seagull on a post with a chip.',
    'Lemuel’s back half waving outside the shut oyster; Mrs Pearlbottom’s barnacle eyebrows lowered; Sidney’s sign says TOLD YOU.',
    'A tug-of-war line: Sidney pulling the child, the child pulling Lemuel, Lemuel stuck, the oyster dragging along behind like a suitcase.',
    'Close-up of the dry, dusty shell in the hot sun; the child running toward the far-away sea with the sandcastle bucket.',
    'Water splashing over the oyster; the shell opening; Lemuel sitting down hard on the sand with a very pink nose.',
    'Mrs Pearlbottom looking at Lemuel for a long time; Lemuel looking away; Sidney holding up a sign that says HM.',
    'Lemuel knocking politely on a big closed clam, then walking off with a cheese sandwich, eyes straight ahead.',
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
      ask: 'Quick, {name}! Grab Lemuel’s tail, or shout “STOP!”?',
      options: [
        {
          icon: '🐭',
          label: 'Grab the tail',
          line: '{name} reaches for the tail. Too late.',
        },
        {
          icon: '✋',
          label: 'Shout “STOP!”',
          line: '“STOP!” says {name}. Too late.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} try now: tickle the oyster, or say please?',
      options: [
        {
          icon: '🪶',
          label: 'Tickle the oyster',
          line: '{name} tickles the shell. Nothing.',
        },
        {
          icon: '🙏',
          label: 'Say please',
          line: '“Please?” says {name}. Nothing.',
        },
      ],
    },
  ],
} satisfies StarterStory;
