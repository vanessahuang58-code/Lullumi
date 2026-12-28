import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A boat! Hello, {name}!',
  'Wellbert! Fish!',
  'Twiddle! Click, click!',
  'Joggles! Sticks! Ha!',
  'Dollop… sits?',
  'Me! No, ME!',
  '“Eh? A KITE?”',
  'Supper? Nothing.',
  'Brrr! Rumble!',
  'Dollop did it all!',
  'Soup! Warm toes!',
  'Me! No, ME! Again!',
  'Snap! Snap! Snap!',
  'No snap!',
  '“Sticky together?”',
  'Who is in the bundle?',
  'Goodnight, otters. Zzz.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is visiting four otters and their granny. They live in a boat on the water. Otters, otters, who lives here?',
  'Wellbert, Wellbert, what do you do? “I catch the fish!” says Wellbert.',
  'Twiddle, Twiddle, what do you do? “I make the blankets!” says Twiddle. Click, click, click!',
  'Joggles, Joggles, what do you do? “I get the sticks for the fire!” says Joggles. “And I tell jokes!”',
  'Dollop, Dollop, what do you do? Dollop is little and round. “I sit by the stove,” says Dollop.',
  '“I do the most work!” says Wellbert. “No, I do!” says Twiddle. “No, I do!” says Joggles. “And Dollop does NOTHING!”',
  'They’re all mad at Dollop. “No more fish for you! No more sticks! No more blankets!” Granny can’t hear very well. She thinks they said “kite”. “What? A kite? How nice!” she says.',
  'Now it’s time to eat. Dollop, Dollop, what’s for dinner? “Nothing,” says Dollop. “You didn’t give me any fish or sticks.”',
  'Dollop has no sticks for the stove, so the fire goes out. The boat gets cold! The otters shiver, and their tummies rumble. Brrr!',
  '{name} thinks. “Who cooks your fish? Who keeps you warm at night?” They all look at Dollop. Oh! Dollop does!',
  'Now they all bring things to Dollop. Fish! Sticks! Blankets! Dollop lights the stove and makes hot soup. Yum!',
  'But then they fight again! “I want to sleep by the stove!” “No, me!” “No, me!” “Bring me some sticks,” says Granny.',
  'Granny gives each otter one stick. “Break it,” she says. Snap! Snap! Snap! Snap! It’s so easy. Then she gets a big pile of sticks.',
  'Now all the sticks are tied together. “Now break this,” she says. They push and pull. They can’t do it!',
  '“One stick is easy to break,” says Granny. “But lots of sticks together are strong. You’re like that too!”',
  '“Let’s all sleep together, like the sticks!” says {name}. They snuggle up, with Dollop in the middle. Now everyone is warm!',
  '{name}, {name}, what do you hear? The otters are snoring. Goodnight!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The Soggy Biscuit is a houseboat on Moonmilk Creek. {name} is visiting the Floatbottom otters. Otters, otters, who lives here?',
  'Wellbert, Wellbert, what do you do? “I catch the fish!” says Wellbert, in a tiny captain’s hat. “Technically, I’m in charge.”',
  'Twiddle, Twiddle, what do you do? “I knit the blankets!” Click, click. Her scarf is so long, everyone trips on it.',
  'Joggles, Joggles, what do you do? “I fetch the sticks for the stove! Why did the otter cross the creek? To get to the otter side!”',
  'Dollop, Dollop, what do you do? Little round Dollop, in a tea-cosy hat, says, “I sit by the stove.”',
  '“Technically, I’m the most important,” says Wellbert. “No, me!” says Twiddle. “No, me!” says Joggles. “And Dollop does NOTHING!”',
  '“No more fish, sticks or blankets for Dollop!” they shout. Granny Barnaclewyn holds a shell to her ear. “Eh? A kite? Lovely.”',
  'At suppertime, the stove is cold. Dollop, Dollop, what’s for supper? “Nothing,” says Dollop. “Nobody brought me anything.”',
  'Wellbert’s fish are cold and raw. Twiddle’s needles go slow. Joggles tells a joke, but his teeth chatter. Brrr! Rumble!',
  '{name} looks at the cold stove. “Who cooks your fish? Who warms your beds?” The otters look at Dollop. “Me,” says Dollop.',
  'Wellbert brings fish. Joggles brings sticks. Twiddle brings blankets. Dollop lights the stove and makes soup. Everyone needs everyone!',
  'But after soup, they squabble again. “Technically, I get the warm spot!” “No, me!” Granny says, “Eh? Bring me sticks.”',
  'Granny gives each otter one stick. “Snap it.” Snap! Snap! Snap! Snap! Easy. Then she makes a big pile. “Now, tie them up.”',
  'The sticks are a bundle now. Wellbert pulls. Twiddle pushes. Joggles jumps on it. Nobody can snap it!',
  '“One stick alone snaps,” says Granny. “Together, nobody can snap you.” “So we stick together,” says Joggles. “Eh? STICKY together?”',
  '{name} says, “Let’s sleep like a bundle!” Otters, otters, who’s in the bundle? “All of us!” Dollop is in the warm middle.',
  '{name}, {name}, what do you hear? Creek water lapping, Granny snoring, and Wellbert mumbling, “Technically… Dollop’s in charge of warm.” Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Moonmilk Creek, where the stars float on the water like spilled sugar, bobs a houseboat called the Soggy Biscuit. {name} is visiting the Floatbottom otters. Otters, otters, who lives here?',
  'Wellbert, Wellbert, what do you do? “I catch the fish!” says Wellbert, the biggest, in a captain’s hat three sizes too small. “And technically, I’m in charge.” (Nobody agreed to that.)',
  'Twiddle, Twiddle, what do you do? “I knit the blankets!” Click, click, click. Twiddle never stops knitting. Her scarf is so long, it goes twice around the boat, and everyone trips on it.',
  'Joggles, Joggles, what do you do? “I fetch the sticks for the stove!” Joggles tells jokes when he’s nervous. “Why did the otter cross the creek? To get to the otter side!”',
  'Dollop, Dollop, what do you do? Little round Dollop, in a tea-cosy hat, waves a wooden spoon. “I sit by the stove,” says Dollop, toasting four pairs of socks at once.',
  '“Technically, I’m the most important,” says Wellbert. “No, me!” says Twiddle. “No, ME!” says Joggles. They all point at Dollop. “And Dollop just sits there doing NOTHING!”',
  '“No more fish, no more sticks, no more blankets for Dollop!” they shout. Granny Barnaclewyn, whose whiskers are so long she ties them in a bow, holds a shell to her ear. “Eh? A kite? Lovely.”',
  'The sun sets. The stove goes out. Dollop, Dollop, what’s for supper? Dollop looks into the empty pot. “Nothing,” says Dollop. “Nobody brought me anything to cook.”',
  'Wellbert’s fish are cold and raw, and his paws are wobbly. Twiddle’s needles go slower and slower. Joggles tells a joke, but his teeth chatter too much to finish it. Brrr! Rumble!',
  '{name} looks at the cold stove and the cold beds. “Who cooks your fish? Who warms your beds? Who toasts your socks?” Slowly, the otters turn and look at Dollop. “Me,” says Dollop.',
  'Wellbert brings fish. Joggles brings sticks. Twiddle brings blankets. Dollop lights the stove and stirs up a big pot of fish soup. Toes get warm. Tummies stop rumbling. Everyone needs everyone!',
  'But after soup, they squabble again. “Technically, I get the spot by the stove!” “No, me!” “No, ME!” Granny sighs into her whiskers. “Eh? Bring me some sticks, please.”',
  'Granny gives each otter one stick. “Snap it,” she says. Snap! Snap! Snap! Snap! Easy-peasy. Then Granny makes a big pile of sticks. “Now, what shall we tie these with?”',
  'Now the sticks are a fat bundle, tied up tight. Wellbert pulls. Twiddle pushes. Joggles jumps up and down on it. Even Dollop sits on it. Nobody can snap the bundle!',
  '“One stick alone snaps easily,” says Granny. “But together, nobody can snap you.” Joggles is serious for once. “So we stick together.” Granny beams. “Eh? STICKY together? Lovely.”',
  '{name} says, “Let’s sleep like a bundle!” Twiddle wraps her long scarf around everyone. Otters, otters, who’s in the bundle? “All of us!” And Dollop is in the warm middle.',
  '{name}, {name}, what do you hear? The creek lapping. Granny snoring through her whiskers. And Wellbert mumbling, “Technically… Dollop is in charge of warm.” Goodnight, Floatbottoms. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Moonmilk Creek, where the stars float on the water like spilled sugar, bobs a crooked little houseboat called the Soggy Biscuit. Tonight {name} is visiting the Floatbottom otters. Otters, otters, who lives here?',
  'Wellbert, Wellbert, what do you do? “I catch the fish!” says Wellbert, the biggest otter, in a captain’s hat three sizes too small. “And technically, I’m in charge.” (Nobody ever agreed to that.)',
  'Twiddle, Twiddle, what do you do? “I knit the blankets!” Click, click, click. Twiddle never stops knitting, not even to eat. Her scarf is so long it wraps twice around the boat, and everyone trips on it.',
  'Joggles, Joggles, what do you do? “I fetch the sticks for the stove!” Joggles tells jokes whenever he feels nervous, which is often. “Why did the otter cross the creek? To get to the otter side!”',
  'Dollop, Dollop, what do you do? Little round Dollop, in a woolly tea-cosy hat, waves a wooden spoon. “I sit by the stove,” says Dollop, while stirring a pot and toasting four pairs of socks at once.',
  '“Technically, I’m the most important otter,” says Wellbert. “No, me!” says Twiddle. “No, ME!” says Joggles. Then they all point at Dollop. “And Dollop just sits there all day doing NOTHING!”',
  '“From now on, no more fish, no more sticks and no more blankets for Dollop!” they shout. Granny Barnaclewyn, whose whiskers are so long she ties them in a bow, holds a shell to her ear. “Eh? A kite? Lovely.”',
  'The sun sets behind the hills. The stove flickers out. Dollop, Dollop, what’s for supper? Dollop peers into the big, empty pot. “Nothing,” says Dollop quietly. “Nobody brought me anything to cook.”',
  'Wellbert’s fish are cold and raw, and his paws are too wobbly to fish anymore. Twiddle’s needles go slower and slower. Joggles tries a joke, but his teeth chatter too much to finish it. Brrr! Rumble!',
  '{name} looks at the cold stove and the chilly beds. “Who cooks your fish? Who warms your beds? Who toasts your socks every night?” Slowly, the three otters turn and look at Dollop. “Me,” says Dollop.',
  'So Wellbert brings fish. Joggles brings sticks. Twiddle brings blankets. Dollop lights the stove and stirs up a bubbling pot of fish soup. Toes get toasty. Tummies stop rumbling. Everyone, it turns out, needs everyone!',
  'But after soup, they start to squabble again. “Technically, I get the spot by the stove!” “No, me!” “No, ME!” Granny sighs so hard her whisker bow wobbles. “Eh? Bring me some sticks, please.”',
  'Granny gives each otter one stick. “Snap it,” she says. Snap! Snap! Snap! Snap! Easy-peasy. Then Granny piles up a whole heap of sticks. “Now,” she says, “what shall we tie these together with?”',
  'Now the sticks are a fat bundle, tied up tight. Wellbert pulls with all his might. Twiddle pushes. Joggles jumps up and down on top. Even Dollop sits on it. Nobody can snap the bundle!',
  '“One stick on its own snaps easily,” says Granny. “But together, nobody can snap you.” Joggles, serious for once, nods. “So we stick together.” Granny beams and cups her ear. “Eh? STICKY together? Lovely.”',
  '{name} has an idea. “Let’s sleep like a bundle!” Twiddle wraps her long, long scarf around everyone. Otters, otters, who’s in the bundle? “All of us!” And Dollop is snug in the warm middle.',
  '{name}, {name}, what do you hear? The creek lapping softly. Granny snoring through her whiskers. And Wellbert mumbling, half asleep, “Technically… Dollop is in charge of warm.” Goodnight, Floatbottoms. Goodnight, Soggy Biscuit.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Moonmilk Creek, where the stars float on the water like spilled sugar, bobs a crooked little houseboat called the Soggy Biscuit. Tonight {name} is visiting the Floatbottom otters, who are noisy, splashy and very fond of arguing. Otters, otters, who lives here?',
  'Wellbert, Wellbert, what do you do? “I catch the fish!” says Wellbert, the biggest otter, in a captain’s hat three sizes too small. “And technically, I’m in charge of this boat.” (Nobody ever agreed to that. Nobody ever will.)',
  'Twiddle, Twiddle, what do you do? “I knit the blankets!” Click, click, click. Twiddle never stops knitting, not even to eat or sneeze. Her stripy scarf is so long it wraps twice around the boat, and everyone trips over it at least once a day.',
  'Joggles, Joggles, what do you do? “I fetch the sticks for the stove!” Joggles tells jokes whenever he feels nervous, which is about nine times an hour. “Why did the otter cross the creek? To get to the otter side!” Nobody laughs. He tells it again.',
  'Dollop, Dollop, what do you do? Little round Dollop, in a woolly tea-cosy hat, waves a wooden spoon. “I sit by the stove,” says Dollop, while stirring a pot, warming the slippers and toasting four pairs of socks at once.',
  '“Technically, I’m the most important otter on this boat,” says Wellbert. “No, me!” says Twiddle. “No, ME!” says Joggles. Then they all turn and point at Dollop. “And Dollop just sits there all day long doing absolutely NOTHING!”',
  '“From now on, no more fish, no more sticks and no more blankets for Dollop!” they shout. Granny Barnaclewyn, whose whiskers are so long she ties them in a bow, holds a big curly shell to her ear. “Eh? A kite? How lovely.”',
  'The sun slips down behind the hills. The stove flickers and goes out. Dollop, Dollop, what’s for supper? Dollop peers into the big, empty pot and gives it one sad stir. “Nothing,” says Dollop quietly. “Nobody brought me anything to cook.”',
  'Wellbert’s fish are cold and raw, and his paws are too wobbly to catch any more. Twiddle’s needles go slower and slower and slower. Joggles tries a joke to cheer everyone up, but his teeth chatter too much to finish it. Brrr! Rumble, rumble!',
  '{name} looks at the cold stove, the cold pot and the chilly beds. “Who cooks your fish? Who warms your beds? Who toasts your socks every single night?” Slowly, the three otters turn and look at Dollop. “Me,” says Dollop. “I just do it sitting down.”',
  'So Wellbert brings his fish. Joggles brings his sticks. Twiddle brings her blankets. Dollop lights the stove and stirs up a bubbling pot of fish soup. Toes get toasty. Tummies stop rumbling. Everyone, it turns out, needs everyone, even the one who sits.',
  'But after soup, the otters start to squabble all over again. “Technically, I get the spot nearest the stove!” “No, me!” “No, ME!” Granny Barnaclewyn sighs so hard her whisker bow wobbles. “Eh? Bring me some sticks, please.”',
  'Granny gives each otter one stick. “Snap it,” she says. Snap! Snap! Snap! Snap! Easy-peasy, lemon-squeezy. Then Granny piles up a whole heap of sticks beside the stove. “Now,” she says, peering round, “what shall we tie these together with?”',
  'Now the sticks are a fat bundle, tied up tight. Wellbert pulls with all his captain’s might. Twiddle pushes. Joggles jumps up and down on top of it, telling a joke with every bounce. Even Dollop sits on it. Nobody can snap the bundle!',
  '“One stick on its own snaps easily,” says Granny. “But when you stand together, nobody can snap you.” Joggles, serious for once, nods slowly. “So we stick together.” Granny beams and cups her ear. “Eh? STICKY together? How lovely.”',
  '{name} has an idea. “Let’s sleep like a bundle!” Twiddle wraps her long, long scarf around every single otter. Otters, otters, who’s in the bundle? “All of us!” And Dollop, warm as a muffin, is snug in the very middle.',
  '{name}, {name}, what do you hear? The creek lapping softly. Granny snoring through her whiskers. And Wellbert mumbling, half asleep, “Technically… Dollop is in charge of warm.” Nobody argues. Nobody can snap them. Goodnight, Floatbottoms. Goodnight, Soggy Biscuit.',
];

export default {
  id: 'dollop-floatbottom-does-absolutely-nothing',
  title: 'Dollop Floatbottom Does Absolutely Nothing',
  mood: 'bedtime',
  genre: 'fablesTogether',
  voice: 'repeat-predict',
  touches: ['shout-along', 'grumpy-heart'],
  source: {
    tale: 'The Father And His Sons + The Belly and the Members',
    origin: 'Aesop’s Fables (two fables woven together)',
  },
  blurb:
    'Wellbert catches the fish. Twiddle knits the blankets. Joggles fetches sticks (and tells terrible jokes). Dollop just sits by the stove, so the others stop sharing with Dollop. Then the stove goes out, the toes go cold, and {name} asks who has really been keeping everyone warm.',
  lesson:
    'Everyone in a family matters, even the quiet ones, and together we are too strong to snap.',
  artStyle:
    'Soft watercolor and colored pencil on warm, toothy paper, cosy and funny, with a night palette of ink blue, plum and moss green lit by buttery stove-glow orange and lantern amber. The Soggy Biscuit is a crooked, patched houseboat with a round stovepipe chimney and a line of drying socks for bunting, floating on Moonmilk Creek, where tiny stars bob on the dark water like sugar. Granny Barnaclewyn Floatbottom is a grey-muzzled old otter in a flowery shawl whose white whiskers are so long they are tied under her chin in a red bow; she holds a big curly pink shell to her ear. Wellbert is the biggest otter, chestnut brown, with a navy captain’s hat three sizes too small perched on top of his head. Twiddle is a slim honey-brown otter with two knitting needles always clicking and a mustard-and-teal striped scarf so long it loops around the whole boat and trips people. Joggles is a skinny, jittery otter with a tuft of fur sticking straight up, usually carrying an armful of sticks, mouth open mid-joke. Dollop is the smallest otter, very round, in a knitted strawberry tea-cosy hat, holding a wooden spoon beside a little pot-bellied stove; in the early pictures Dollop is quietly busy (stirring soup, toasting socks on sticks, warming slippers) while the others never look. The child is a guest in pyjamas. Pages grow darker and softer toward the end, finishing in a glowing cuddle pile of otters wrapped in one long scarf.',
  scenes: [
    'Moonmilk Creek at dusk, stars floating on the water; the crooked houseboat Soggy Biscuit with sock bunting; the child stepping aboard and four otter faces popping up at the windows.',
    'Wellbert, the big otter in a too-small captain’s hat, holding up a fish proudly on the deck, chin in the air.',
    'Twiddle knitting fast while her endless striped scarf winds around the deck; Joggles mid-trip over it in the background.',
    'Joggles with an armful of sticks telling a joke, arms wide; Wellbert and Twiddle not laughing; a frog in the creek laughing.',
    'Little round Dollop in a strawberry tea-cosy hat by the pot-bellied stove, saying “I sit,” while stirring soup and toasting four pairs of socks on sticks at once.',
    'Wellbert, Twiddle and Joggles each pointing at their own chest, then all pointing at Dollop, who is mid-stir and looks surprised.',
    'The three otters shouting with fists up; Granny Barnaclewyn with whiskers tied in a red bow, holding a shell to her ear and smiling at a kite that isn’t there.',
    'Evening: a cold, dark stove; Dollop peering into an empty pot; the others outside, each hugging their own fish, sticks or blanket.',
    'Shivery otters on the dark deck: Wellbert holding a raw fish with wobbly paws, Twiddle’s needles barely moving, Joggles with chattering teeth; frost on the window.',
    'The child pointing from the cold stove to the toasted-sock line to Dollop; three otters slowly turning their heads; Dollop giving a small wave with the spoon.',
    'Warm again: the stove glowing, a bubbling pot of fish soup, everyone with bowls and toasty socks, Dollop serving with a big ladle.',
    'Full bellies, new squabble: three otters tugging at one cosy cushion by the stove; Granny sighing so hard her whisker bow flaps.',
    'Granny handing out single sticks; each otter snapping one easily with a big grin; then Granny beside a big heap of sticks, looking around for string.',
    'A fat bundle of sticks tied tight; Wellbert pulling, Twiddle pushing, Joggles bouncing on top, Dollop sitting on it; the bundle not even bending.',
    'Granny explaining with the bundle in her arms; Joggles serious for once; Granny cupping her ear with a happy, puzzled face.',
    'One big bed: the child and all the otters wrapped together in Twiddle’s long scarf like a bundle of sticks, Dollop glowing warm in the middle.',
    'Deep night: the houseboat dark and still on the starry creek, Granny snoring with her whisker bow rising and falling, Wellbert’s too-small hat slipping over his sleepy eyes.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 9,
      ask: 'The otters are shivering! What should {name} do: share a blanket corner or hum a cosy song?',
      options: [
        {
          icon: '🛏️',
          label: 'Share a blanket',
          line: '{name} tucks a blanket corner round the shivery otters, and then has a thought.',
        },
        {
          icon: '🎵',
          label: 'Hum a cosy song',
          line: '{name} hums a cosy song while the otters huddle close, and then has a thought.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'What should Granny tie the big pile of sticks with, {name}: a fishing line or her whisker bow?',
      options: [
        {
          icon: '🎣',
          label: 'A fishing line',
          line: 'Granny borrows Wellbert’s fishing line and ties the sticks up tight.',
        },
        {
          icon: '🎀',
          label: 'Granny’s whisker bow',
          line: 'Granny unties the bow from her whiskers and ties the sticks up tight.',
        },
      ],
    },
  ],
} satisfies StarterStory;
