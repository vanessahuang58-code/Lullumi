import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'FIRST! Hi, {name}!',
  'Goodnight, daisy.',
  '“Race me!” “Okay.”',
  '“Sour, sour, sour!”',
  'Go! Zoom! FIRST!',
  'Plod, plod, slow!',
  'Way ahead! Yawn!',
  'Snore… snore…',
  'Goodnight, Hare. Plod!',
  'Sour, sour!',
  'Pokeley wins!',
  'Boing! Boing! Too high!',
  '“Sour, sour, sour!”',
  '{name} says, “Stack!”',
  'Hold steady… PLUCK!',
  'Mmm! SWEET!',
  'Share! Yawn!',
  'Goodnight, {name}. Slow…',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“FIRST!” shouts Dashwood the Hare, zooming by. “I’m always the first one! Hi, {name}! Bye!”',
  'Old Tortoise walks slowly. He has a small light. “Goodnight, little daisy. Goodnight. Sleep tight.”',
  '“Race me!” says Hare. “To the top of the hill!” “All right,” says Old Tortoise, so calm and so still.',
  'There’s Fox by the grapes. He can’t reach them up there. “They’re sour!” he says. “And I don’t even care!”',
  '“Ready, set… GO!” And the Hare runs so fast! “FIRST!” he is shouting. He zooms right on past!',
  'Plod, plod, plod, plod. He is steady and slow. That is the way that the tortoise will go.',
  'Hare looks behind. He sees no one in sight. “I’ll take a quick nap, then! I’ve got lots of night!”',
  'He curls on his pillow, so soft and so sweet. He snores and he snores, from his ears to his feet.',
  'Along comes Old Tortoise. He sees the Hare. “Goodnight,” he says softly, and leaves him right there.',
  'The Fox sees Hare sleeping. He thinks it’s so odd! He walks behind Tortoise. Plod, plod, plod, plod.',
  'Up to the top, with the moon big and round, Tortoise gets there first! He makes not a sound.',
  'Hare wakes and runs up. He is second! “Oh NO!” He jumps for the grapes. But they’re too high. Too low!',
  'Now Hare and the Fox are both mad, and they glower. “Who wants those grapes? I just know that they’re sour!”',
  '{name} says, “I know! We can stand in a stack! Fox gets on Tortoise, and Hare on Fox’s back!”',
  '“Hold on now! Hold steady! Hold on, nice and slow!” Hare reaches the grapes! PLUCK! And down they all go!',
  '“They’re SWEET!” says the Fox. “They’re not sour at all! I just said it because I can’t reach. I’m too small.”',
  'They share all the grapes. There’s enough there for three. “You go first,” Hare tells them. “It doesn’t have to be me.”',
  'The moon’s in the sky, and the night’s nice and slow. Goodnight, little {name}. To dreamland we go.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“FIRST!” shouts Dashwood Hare, in stripy socks up high. “I’m first at everything! Hi, {name}! Bye!”',
  'Old Pokeley Tortoise plods, a lantern on his shell. “Goodnight, daisy. Goodnight, bluebell.” “Slowcoach!” laughs Hare. Pokeley smiles. “Well, well.”',
  '“Race me to the Grape Wall, at the top of the hill!” “All right,” says Pokeley, calm and still.',
  'Crabapple Fox has jumped for the grapes all day. He just can’t reach. “Sour, sour, sour!” he says. “Who cares anyway?”',
  '“Ready, steady… GO!” Off Dashwood flies, a stripy blur. “FIRST!” he shouts to the skies.',
  'Pokeley plods and says goodnight to a snail. He never runs, and he never stops on the trail. Plod, plod, steady and slow, that’s the way the tortoise goes!',
  'Dashwood looks back. There’s no one in sight. “I’ll be first at something else: first to nap tonight!”',
  'He curls on his pillow, soft and sweet, and snores, snores, snores, from his ears to his feet.',
  'Along comes Pokeley. He sees Hare curled up tight. “Goodnight, Hare,” he smiles, and plods on through the night. Plod, plod, steady and slow!',
  'Fox peeks at Hare. “Asleep? How sour!” Then he follows Pokeley, flower to flower, hour by hour.',
  'Up at the Grape Wall, the moon comes round. Pokeley is first! He wins without a sound. He never once stopped, and that’s what he found.',
  'Dashwood wakes and zooms up. He’s second! “NO!” He jumps for the grapes. Boing! Boing! Too low.',
  'Hare and Fox sit down to pout and glower. “Who wants grapes? They’re sour, sour, sour!”',
  '{name} sees Pokeley’s shell, so steady and flat. “Let’s build a tower! Fox, then Hare, like that!”',
  'Hold, hold, steady and slow, Pokeley holds still below. Hare reaches up… PLUCK! Down the grapes go!',
  'Fox takes a bite. “They’re SWEET, not sour at all! I only said sour ’cause I couldn’t reach that wall.”',
  'Hare says, “And I napped ’cause I thought slow can’t win.” They share the grapes. “You go first,” Hare grins.',
  '“Goodnight, Fox. Goodnight, Hare. Goodnight, {name}, too.” Slow, slow, sleepy and slow, the moon says goodnight to you.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Plumdrop Hill, as the sun slips away, “FIRST!” shouts Dashwood Hare. “I’m first every day! Hi, {name}! I’m first to say hi to you!” Then he zooms round in circles, with nothing to do.',
  'Old Pokeley Tortoise plods, a lantern on his shell, saying, “Goodnight, daisy. Goodnight, bluebell. Goodnight, little beetle, by the old stone well.” “Slowcoach!” laughs Dashwood. Pokeley smiles. “Well, well.”',
  '“Race me!” cries Dashwood. “Up to the top of the hill, to the Grape Wall, by moonrise!” Pokeley stands very still. He thinks for a while, then he nods. “I will.”',
  'At the start sits Crabapple Fox, long in the face. He jumped for the grapes all day; now he’s judging the race. “Those grapes? Sour, sour, sour! Who wants them? Not me.” But his tummy rumbles, loud as can be.',
  '“Ready, steady… GO!” Off Dashwood flies, a stripy blur, with dust in his eyes. “FIRST! FIRST! FIRST!” he shouts to the skies, while Pokeley takes one step, and waves his goodbyes.',
  'Pokeley plods on and says goodnight to a snail, goodnight to a moth, and a mouse with a long pink tail. Plod, plod, steady and slow, that’s the way the tortoise goes!',
  'Halfway up, Dashwood looks back. No one in sight. “I’m so far ahead! I’ll be first at something else tonight. I’ll be the first to nap!” he says. Well, that sounds right.',
  'He curls on his pillow, all soft and sweet, with his stripy socks up and his ears round his feet. Snore… snore… snore… goes the hare on the hill, while the moon climbs up, and the night grows still.',
  'Along comes Pokeley, his lantern aglow. “Goodnight, Hare,” he whispers, and on he goes, slow. Plod, plod, steady and slow, that’s the way the tortoise goes!',
  'Fox tiptoes past Hare. “Asleep? How sour!” Then he follows Pokeley, past flower after flower, grumbling the whole way, hour after hour: “The moon? Sour. The stars? Sour, sour, sour!”',
  'Up at the Grape Wall, the moon is round and bright. Pokeley plods to the top. He’s first! He wins tonight! “Winner gets the grapes,” sniffs Fox, “if you can reach. You can’t. They’re sour anyway.” Fox loves a speech.',
  'Dashwood wakes with a jump and zooms up the hill. He’s second! “NO!” He jumps for the grapes with a will. Boing! Boing! BOING! The grapes stay up high. “Who wants them?” he huffs, with a sniff and a sigh.',
  'Hare and Fox sit side by side, to pout and to glower. “Who wants grapes? They’re sour, sour, sour!” Pokeley just smiles. “Are they? Have you tried?” Hare looks at Fox. Fox looks aside.',
  '{name} looks at Pokeley’s shell, so steady and flat, and at Fox, who is tall, and at Hare, who can bounce like that. “Let’s build a tower!” says {name}. “All three! Pokeley, then Fox, then Hare on top. You’ll see!”',
  'Pokeley holds still. Fox climbs up. Hare climbs too. They wobble and wibble. “Hold steady! Woo-hoo!” Hold, hold, steady and slow… Hare reaches up. PLUCK! Down the grapes go!',
  'Fox takes a nibble. “Oh! SWEET! Not sour at all! I only said sour ’cause I couldn’t reach the wall.” Hare nods. “And I napped ’cause I thought slow couldn’t win. I was wrong.” And he grins a sheepish grin.',
  'They share out the grapes, one each, round and round. The crickets make a soft, sleepy sound. “You go first,” yawns Dashwood, “to sleep, Pokeley, please.” And Fox says, “The moon’s not sour. It’s sweet as these.”',
  '“Goodnight, Fox. Goodnight, Hare. Goodnight, {name}, too.” Pokeley blows out his lantern. The hill turns blue. Slow, slow, sleepy and slow, that’s the way to dreamland we go.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Plumdrop Hill, as the big sun slips away, “FIRST!” shouts Dashwood Hare. “I’m first every single day! Hi, {name}! I’m first to say hi to you!” Then he zooms round in circles, with nothing better to do.',
  'Old Pokeley Tortoise plods, a little lantern on his shell, saying, “Goodnight, daisy. Goodnight, sleepy bluebell. Goodnight, little beetle, by the old stone well.” “Slowcoach!” laughs Dashwood. Pokeley just smiles. “Well, well.”',
  '“Race me!” cries Dashwood. “Up to the very top of the hill, to the Grape Wall, by moonrise!” Pokeley stands very, very still. He thinks for a long, long while, then he nods. “I will.”',
  'At the start sits Crabapple Fox, with a very long face. He jumped for the grapes all day; now he’s judging the race. “Those grapes? Sour, sour, sour! Who wants them? Not me.” But his tummy rumbles, as loud as can be.',
  '“Ready, steady… GO!” Off Dashwood flies, a stripy blur, with dust in his eyes. “FIRST! FIRST! FIRST!” he shouts to the purple skies, while Pokeley takes one step, and waves his slow goodbyes.',
  'Pokeley plods on and says goodnight to a snail, goodnight to a moth, and a mouse with a long pink tail, goodnight to a puddle, so shiny and pale. Plod, plod, steady and slow, that’s the way the tortoise goes!',
  'Halfway up, Dashwood looks back. There’s no one in sight. “I’m so far ahead! I’ll be first at something else tonight. I’ll be the very first to nap!” he says with delight. Well, that sounds right.',
  'He curls on his pillow, all soft and sweet, with his stripy socks up and his ears round his feet. Snore… snore… snore… goes the hare on the hill, while the moon climbs up, and the whole night grows still.',
  'Along comes Pokeley, his lantern aglow. “Goodnight, Hare,” he whispers, very softly and low, and on he goes, plodding, as he always goes. Plod, plod, steady and slow, that’s the way the tortoise goes!',
  'Fox tiptoes past Hare. “Asleep in a race? How sour!” Then he follows Pokeley, past flower after flower, grumbling the whole way, for hour after hour: “The moon? Sour. The stars? Sour. The night? Sour, sour, sour!”',
  'Up at the Grape Wall, the moon is round and bright. Pokeley plods to the top. He’s first! He wins tonight! “Winner gets the grapes,” sniffs Fox, “if you can reach. You can’t. They’re sour anyway.” Fox does love a speech.',
  'Dashwood wakes with a jump and zooms up the hill. He’s second! “NO!” He jumps for the grapes with all his will. Boing! Boing! BOING! The grapes stay up high. “Who even wants them?” he huffs, with a sniff and a sigh.',
  'Hare and Fox sit side by side, to pout and to glower. “Who wants silly grapes? They’re sour, sour, sour!” Pokeley just smiles. “Are they? Have you tried?” Hare looks at Fox. Fox looks quickly aside.',
  '{name} looks at Pokeley’s shell, so steady and flat, and at Fox, who is tall, and at Hare, who can bounce like that. “Let’s build a tower!” says {name}. “All three of you! Pokeley, then Fox, then Hare on top. You’ll see!”',
  'Pokeley holds still. Fox climbs up. Then Hare climbs up too. They wobble and wibble. “Hold steady! Woo-hoo!” Hold, hold, steady and slow, Pokeley stays strong down below… Hare reaches up. PLUCK! Down the grapes go!',
  'Fox takes a nibble. “Oh! SWEET! They’re not sour at all! I only said sour ’cause I couldn’t reach up the wall.” Hare nods. “And I napped ’cause I thought slow couldn’t win. I was wrong.” And he grins a small, sheepish grin.',
  'They share out the grapes, one each, round and round. The crickets make a soft and sleepy sound. “You go first,” yawns Dashwood, “to sleep, Pokeley, please.” And Fox says, “The moon isn’t sour. It’s as sweet as these.”',
  '“Goodnight, Fox. Goodnight, Hare. Goodnight, {name}, too.” Pokeley blows out his lantern, and the hill turns blue. Slow, slow, sleepy and slow, that’s the way to dreamland we go.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Plumdrop Hill, as the big orange sun slips away, “FIRST!” shouts Dashwood Firstwhistle Hare. “I’m first every single day! First out of bed, and first in the queue! Hi, {name}! I’m first to say hi to you!” Then he zooms round in circles, with nothing better to do.',
  'Old Pokeley Lanternback Tortoise plods, a little lantern on his shell, saying, “Goodnight, daisy. Goodnight, sleepy bluebell. Goodnight, little beetle, by the old stone well.” “Slowcoach!” laughs Dashwood, and bounces about. Pokeley just smiles. “Well, well.”',
  '“Race me!” cries Dashwood. “Up to the very top of the hill, to the Grape Wall, by moonrise! First one there wins the grapes!” Pokeley stands very, very still. He thinks for a long, long while, the way tortoises do, then he nods. “I will.”',
  'At the start sits Crabapple Tartwick Fox, with a very long face. He jumped for the grapes all day; now he’s judging the race. “Those grapes? Sour, sour, sour! Who wants them? Not me. Never wanted them, really.” But his tummy rumbles, as loud as can be.',
  '“Ready, steady… GO!” Off Dashwood flies, a stripy blur, with dust in his eyes. “FIRST! FIRST! FIRST!” he shouts to the purple skies, while Pokeley takes one step, then another, and waves his slow goodbyes.',
  'Pokeley plods on and says goodnight to a snail, goodnight to a moth, and a mouse with a long pink tail, goodnight to a puddle, so shiny and pale, goodnight to a fence post and a rusty old pail. Plod, plod, steady and slow, that’s the way the tortoise goes!',
  'Halfway up, Dashwood looks back. There’s no one at all in sight. “I’m so far ahead! I can be first at something else tonight. I’ll be the very first one to nap!” he says with delight. He yawns a big yawn. Well, that sounds about right.',
  'He curls on his pillow, all soft and sweet, with his stripy socks up and his long ears round his feet. Snore… snore… snore… goes the hare on the hill, while the moon climbs up, and the whole night grows still, and a cricket sings softly by the windmill.',
  'Along comes Pokeley, his little lantern aglow. “Goodnight, Hare,” he whispers, very softly and low, so he won’t wake him up, and on he goes, plodding along, the way he always goes. Plod, plod, steady and slow, that’s the way the tortoise goes!',
  'Fox tiptoes past Hare. “Asleep in the middle of a race? How sour!” Then he follows Pokeley, past flower after flower, grumbling the whole way, for hour after hour: “The moon? Sour. The stars? Sour. This hill? Sour. The night? Sour, sour, sour!”',
  'Up at the Grape Wall, the moon is round and bright. Pokeley plods to the top. He’s first! He wins tonight! “Winner gets the grapes,” sniffs Fox, “if you can reach them, that is. You can’t. They’re sour anyway.” Fox does love a speech.',
  'Dashwood wakes with a jump and zooms up the hill. He’s second! Second?! “NO!” He jumps for the grapes with all of his will. Boing! Boing! BOING! The fat purple grapes stay up high. “Who even wants them?” he huffs, with a sniff and a sigh.',
  'Hare and Fox sit side by side on the wall, to pout and to glower. “Who wants silly old grapes? They’re sour, sour, sour!” Pokeley just smiles his slow, wrinkly smile. “Are they? Have you tried?” Hare looks at Fox. Fox looks quickly aside.',
  '{name} looks at Pokeley’s shell, so steady and flat, and at Fox, who is tall, and at Hare, who can bounce like that. “Let’s build a tower!” says {name}. “All three of you, together! Pokeley at the bottom, then Fox, then Hare on top. You’ll see!”',
  'Pokeley holds very still. Fox climbs up. Then Hare climbs up too. They wobble and wibble. “Hold steady! Woo-hoo!” Hold, hold, steady and slow, Pokeley stays strong and calm down below… Hare reaches up, up, up. PLUCK! Down the grapes go!',
  'Fox takes a tiny nibble. “Oh! SWEET! They’re not sour at all! I only said sour ’cause I couldn’t reach up the wall.” Hare nods. “And I napped ’cause I thought slow could never win. I was wrong.” And he grins a small, sheepish, stripy-socked grin.',
  'They share out the grapes, one each, round and round, sitting in a row on the soft, mossy ground. The crickets make a soft and sleepy sound. “You go first,” yawns Dashwood, “to sleep, Pokeley, please.” And Fox says, “The moon isn’t sour. It’s as sweet as these.”',
  '“Goodnight, Fox. Goodnight, Hare. Goodnight, {name}, too.” Pokeley blows out his little lantern, and the hill turns blue. The grapes are all gone, and the race is all through. Slow, slow, sleepy and slow, that’s the way to dreamland we go.',
];

export default {
  id: 'dashwood-firstwhistle-is-first-to-nap',
  title: 'Dashwood Firstwhistle Is First to Nap (Sour, Sour, Sour!)',
  mood: 'bedtime',
  genre: 'fablesEffort',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'grumpy-heart', 'small-outsmarts-big'],
  source: {
    tale: 'The Hare and the Tortoise + The Fox and the Grapes',
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'Dashwood the hare must be FIRST at everything, even first to nap in the middle of a race. Old Pokeley Tortoise plods up the hill saying goodnight to every snail, while grumpy Crabapple Fox calls the grapes at the top sour, sour, sour. A bouncy bedtime rhyme for {name} to chant along.',
  lesson: 'Slow and steady gets there, and calling something sour doesn’t make it so.',
  artStyle:
    'Dreamy soft pastel and chalk on deep blue-grey paper, with glowing highlights, like a lullaby drawn by lantern light. Plumdrop Hill is a round, grassy hill under a huge honey-colored moon and a scatter of tiny planets, with a winding path, clover patches, a little windmill, and at the very top an old stone wall covered in a vine of fat, glossy purple grapes hanging just too high. Palette: twilight blue, plum purple, clover green, warm lantern gold and soft moon cream, getting darker and calmer page by page. Dashwood Firstwhistle is a lean, springy brown hare with long ears, a big white number 1 on his chest fur and red-and-white stripy socks pulled up to his knees, always leaning forward, drawn with speed lines. Pokeley Lanternback is a very old, wrinkly, smiling green tortoise with a mossy shell and a little brass lantern on a curly stick fixed to the top of his shell, glowing gold. Crabapple Tartwick is a thin, gangly red fox with a very long droopy face, sour pursed lips and a tail that droops when he grumbles; when he finally tastes a grape his whole face goes round and surprised. Gentle, funny and sleepy.',
  scenes: [
    'Sunset on Plumdrop Hill: Dashwood the hare zooming past the child in stripy socks, a big “FIRST!” in the air.',
    'Pokeley the tortoise plodding with his lantern, saying goodnight to daisies and a beetle; Dashwood laughing upside down mid-bounce.',
    'Dashwood pointing to the Grape Wall at the top of the hill; Pokeley thinking slowly, then nodding.',
    'Crabapple Fox sitting at the starting line with a long sour face and a flag; the grapes glinting far above; his tummy rumbling.',
    'GO! Dashwood a stripy blur of dust; Pokeley taking one slow step and waving.',
    'Pokeley’s lantern lighting up a snail, a moth, a mouse with a pink tail and a shiny puddle as he says goodnight to each.',
    'Halfway: Dashwood looking back down an empty path, grinning, stretching into a big yawn.',
    'Dashwood asleep in a clover patch, stripy socks in the air, ears curled round his feet; the moon rising.',
    'Pokeley tiptoeing past the sleeping hare, lantern glowing, whispering goodnight.',
    'Crabapple Fox following behind Pokeley, grumbling at the moon and the stars; little sour clouds over his head.',
    'Moonrise at the Grape Wall: Pokeley at the top, the winner; Fox pointing up at the grapes, too high for a tortoise.',
    'Dashwood zooming up, then jumping at the grapes, boing boing, fur flying, the grapes just out of reach.',
    'Hare and Fox sulking side by side on the wall with crossed arms; Pokeley smiling beside them.',
    'The child pointing at Pokeley’s flat, steady shell, then at tall Fox and bouncy Hare, sketching a tower in the air.',
    'The wobbly tower: Pokeley steady at the bottom, Fox in the middle, Hare on top plucking the grapes against the moon.',
    'Fox’s face going round with surprise at the sweet grape; Hare grinning sheepishly.',
    'All three sharing grapes on the mossy ground; Dashwood yawning and waving Pokeley to go first; Fox smiling at the moon.',
    'Pokeley blowing out his lantern; the hill turning deep blue; the three friends and the child drifting off to sleep.',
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
      ask: 'Dashwood wants a nap! What should he use for a pillow, {name}: clover or a dandelion puff?',
      options: [
        {
          icon: '🍀',
          label: 'Soft clover',
          line: 'Dashwood fluffs up some clover. Perfect.',
        },
        {
          icon: '🌼',
          label: 'A dandelion puff',
          line: 'Dashwood pats a dandelion puff. Perfect.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'Nobody can reach the grapes! Should {name} have a think or count the friends?',
      options: [
        {
          icon: '🤔',
          label: 'Have a think',
          line: '{name} has a good, slow think.',
        },
        {
          icon: '🔢',
          label: 'Count the friends',
          line: '{name} counts: one tortoise, one fox, one hare.',
        },
      ],
    },
  ],
} satisfies StarterStory;
