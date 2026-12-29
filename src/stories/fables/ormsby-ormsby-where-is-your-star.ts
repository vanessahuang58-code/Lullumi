import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shh. Star night, {name}.',
  'Swoop! Got one!',
  '“What’s in your jar?”',
  '“A star called Stilton!”',
  'Flap, flap! “Gorgeous!”',
  '“May I hold it?”',
  'Flap! Gone!',
  '“It was a present!”',
  '“Where is your star?”',
  '“On purpose!” Droop.',
  '“Why the lid?” asks {name}.',
  '“He took it.” Sniff.',
  'Hug, hug.',
  'Wriggle… float!',
  'Up, up, home.',
  '“Up there. True!”',
  'Goodnight, Stilton.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Tonight, little stars are falling from the sky. {name} and Ormsby the wombat go out with a net to catch one.',
  'Swoop! Ormsby catches a little star and puts it in a jar. “I’ll call you Stilton!” He already painted that name on the lid.',
  'A hedgehog looks out. “Ormsby, Ormsby, what’s in your jar?” “A star called Stilton!” says Ormsby. He is so proud.',
  'Next, an owl asks, “Ormsby, Ormsby, what’s in your jar?” “A star called Stilton!”',
  'Flap, flap! Down comes Velasco, riding on a giant moth. Velasco is a marten, a furry animal with a long tail. He looks at the star. He wants it!',
  '“What a pretty star! And what a pretty wombat!” says Velasco. “May I hold the jar?” Ormsby is so happy that he turns pink. He holds out the jar.',
  'Velasco grabs the jar and flies away with it! He took the star! Now all Ormsby has is the lid.',
  'Ormsby feels silly that he was tricked. So he says something that isn’t true. “Keep it!” he shouts. “It was a present! I wanted to give it to you!”',
  'Two mice ask, “Ormsby, Ormsby, where is your star?” “I gave it away,” says Ormsby. “I wanted to.”',
  'The toad asks him too. “I wanted to give it away,” Ormsby says again. But he looks very sad.',
  '{name} looks at the lid. It says STILTON. “If you wanted to give the star away,” asks {name}, “why did you paint its name?”',
  'Ormsby sniffs. “I didn’t give it away. Velasco took it. I felt silly, so I didn’t tell you.”',
  'All his friends hug him. “We would never laugh at you,” they say. “Next time, just tell us.”',
  'Far away, Velasco opens his bag to look at the star. But it has wiggled out! Up, up it floats, back into the sky.',
  '“Look!” says {name}. A little light is coming across the sky. It stops right over Ormsby’s house and twinkles. It’s Stilton!',
  '“Ormsby, Ormsby, where is your star?” ask his friends. “It’s up there, in the sky,” says Ormsby. “And that’s true!”',
  'Ormsby puts the lid next to his bed. He can see his star out the window. “Goodnight, Stilton. Goodnight, {name}.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On star-shower night, {name} carries the lantern while Ormsby the grumpy wombat carries a long star net. They want to catch a falling star.',
  'Swoop! Ormsby catches a little star and pops it in a jar. He has painted STILTON on the lid already, because that’s its name.',
  'A hedgehog peeks out. “Ormsby, Ormsby, what’s in your jar?” “A star called Stilton. That’s what’s in my jar.” The hedgehog is very impressed.',
  'An owl hoots down. “Ormsby, Ormsby, what’s in your jar?” “A star called Stilton. That’s what’s in my jar.” Ormsby is very proud.',
  'Flap, flap! Velasco the pine marten swoops down on a giant moth. He wants that star! “What a gorgeous star! What a gorgeous wombat!”',
  '“May I hold it? Just to see how gorgeous it is?” Ormsby goes pink and holds up the jar.',
  'Velasco snatches the jar and flaps off with it, bag flap open. Ormsby is left holding only the lid. It was all a trick!',
  'Ormsby feels silly that he was tricked. So he shouts something that isn’t true. “Keep it! It was a present! I meant to give it away!”',
  'Two field mice squeak, “Ormsby, Ormsby, where is your star?” “I gave it away. On purpose. Obviously.” But that isn’t what really happened.',
  'The toad croaks, “Ormsby, Ormsby, where is your star?” “On purpose. Obviously.” But his whiskers droop lower and lower. Pretending doesn’t feel good.',
  '{name} looks at the lid in Ormsby’s paw. “If you meant to give it away, why did you paint its name?”',
  'Ormsby is quiet for a long time. “I didn’t mean it,” he sniffs. “He took it. Pretending felt less silly.” He misses Stilton very much.',
  'All his friends gather close. “Oh, Ormsby, we would never laugh. Next time, just tell us the truth.”',
  'Far away, Velasco opens his bag to show off. Empty! The star has wriggled out and floated up, up. Stars don’t like to be stuck in bags.',
  '{name} points. A little light drifts across the sky and settles right over Ormsby’s burrow, twinkling. It’s Stilton! He has come home.',
  '“Ormsby, Ormsby, where is your star?” “Up there, where it belongs,” says Ormsby. “And that’s the truth.”',
  'Ormsby sets the lid by his bed. “Goodnight, Stilton,” he whispers. “Goodnight, {name}.” The star winks.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It is star-shower night on Larkhollow Common. {name} carries the lantern. Ormsby Underbracken, a grumpy wombat in a stripy jumper, carries his long star net and mutters, “No chatting.”',
  'Swoop! Ormsby catches a little star and pops it in a jar. He has saved his best cheese name for his best star, and painted STILTON on the lid weeks ago.',
  'A hedgehog peeks out of the heather. “Ormsby, Ormsby, what’s in your jar?” Ormsby puffs up proudly. “A star called Stilton. That’s what’s in my jar.”',
  'An owl hoots down from an oak. “Ormsby, Ormsby, what’s in your jar?” Can you guess? “A star called Stilton. That’s what’s in my jar.”',
  'Flap, flap! Down swoops Velasco Quickfetch, a pine marten in a swishy cloak, riding Cobnut, a giant grey moth. “What a gorgeous star! What a gorgeous jar! What a gorgeous wombat!”',
  'Nobody has ever called Ormsby gorgeous before. He goes pink to the tips of his ears. “May I hold it?” asks Velasco. “Just to see how gorgeous it is?”',
  'Ormsby holds up the jar. Velasco snatches it, stuffs it in his bag without buckling the flap, and flaps away. Ormsby is left holding only the lid.',
  'Ormsby’s mouth opens and shuts like a goldfish. Then he cups his paws and shouts at the sky, “Keep it! It was a present! I meant to give it to you!”',
  'On the walk home, two field mice squeak, “Ormsby, Ormsby, where is your star?” Ormsby sniffs. “I gave it away. On purpose. Obviously.”',
  'The toad by the stile croaks, “Ormsby, Ormsby, where is your star?” “On purpose. Obviously,” says Ormsby. But his whiskers droop lower with every step.',
  '{name} looks at the lid, still held tight in Ormsby’s paw. “Ormsby,” {name} asks gently, “if you meant to give the star away, why did you paint its name?”',
  'Ormsby stops. He is quiet for a long time. “I didn’t mean it,” he says at last. “He tricked me. Pretending I meant it felt less silly than saying so.”',
  'The hedgehog, the owl, the mice and the toad gather round. “Oh, Ormsby,” says the owl. “We would never laugh. Next time, just tell us the truth, and we’ll help.”',
  'Far away, Velasco opens his bag to show off. “Behold my gorgeous…” Empty! The star has wriggled out of the open flap and floated up, up, up.',
  '{name} points at the sky. A little light is drifting back across the Common. It settles right above Ormsby’s burrow and twinkles there, as if it lives there now.',
  'The hedgehog asks one last time. “Ormsby, Ormsby, where is your star?” Ormsby smiles. “Up there, where it belongs. And that’s the truth.”',
  'Ormsby sets the lid by his bed, where he can see it. “Goodnight, Stilton,” he whispers. “Goodnight, {name}.” Up above, a little star winks, very slowly.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It is star-shower night on Larkhollow Common, when little stars tumble down like dandelion seeds. {name} carries the lantern. Ormsby Underbracken, a grumpy wombat in a stripy jumper, carries his star net and mutters, “No chatting.”',
  'Swoop! Ormsby catches a little star and pops it in a jar. He names every star after a cheese, and he saved the best name for his best star. STILTON is painted on the lid already.',
  'A hedgehog peeks out of the heather. “Ormsby, Ormsby, what’s in your jar?” Ormsby puffs up proudly, which for a wombat is quite a lot. “A star called Stilton. That’s what’s in my jar.”',
  'An owl hoots down from a crooked oak. “Ormsby, Ormsby, what’s in your jar?” Can you guess what he says? “A star called Stilton. That’s what’s in my jar.”',
  'Flap, flap! Down swoops Velasco Quickfetch, a pine marten in a swishy velvet cloak, riding Cobnut, an enormous grey moth. “What a gorgeous star! What a gorgeous jar! What a gorgeous wombat!”',
  'Nobody has ever called Ormsby gorgeous before. He goes pink right to the tips of his ears. “May I hold it?” asks Velasco smoothly. “Just to see how gorgeous it is up close?”',
  'Ormsby holds up the jar. Velasco snatches it, stuffs it in his bag, too busy saying “gorgeous” to buckle the flap, and flaps away. Ormsby is left holding only the lid.',
  'Ormsby’s mouth opens and shuts like a goldfish. Then he cups his paws and bellows at the sky, “Keep it! It was a present! I meant to give it to you! Obviously!”',
  'On the walk home, two field mice peer out of a teapot. “Ormsby, Ormsby, where is your star?” Ormsby sniffs loftily. “I gave it away. On purpose. Obviously.”',
  'The toad by the stile croaks, “Ormsby, Ormsby, where is your star?” “On purpose. Obviously,” says Ormsby, a bit louder. But his whiskers droop lower with every single step.',
  '{name} looks at the lid, still clutched tight in Ormsby’s paw. “Ormsby,” {name} asks gently, “if you really meant to give the star away, why did you paint its name on the lid?”',
  'Ormsby stops. He is quiet for a long, long time. “I didn’t mean it,” he says at last. “He tricked me. Pretending I meant it felt less silly than saying I was fooled.”',
  'The hedgehog, the owl, the mice and the toad gather round. “Oh, Ormsby,” says the owl. “We would never laugh at you. Next time, just tell us the truth, and we’ll help.”',
  'Far away, Velasco opens his bag to show off to the bats. “Behold my gorgeous…” Empty! The star has wriggled out of the open flap and floated up, up, up.',
  '{name} points at the sky. A little light is drifting back across the Common, slow as a soap bubble. It settles right above Ormsby’s burrow and twinkles there, as if it has moved in.',
  'The hedgehog asks one last time. “Ormsby, Ormsby, where is your star?” Ormsby smiles, a small, wobbly, honest smile. “Up there, where it belongs. And that’s the truth.”',
  'Ormsby sets the lid by his bed, where he can see it. “Goodnight, Stilton,” he whispers. “Goodnight, {name}.” Up above, a little star winks once, very slowly, and then it’s quiet.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It is star-shower night on Larkhollow Common, when little stars tumble down like dandelion seeds. {name} carries the lantern. Ormsby Underbracken, a stout, grumpy wombat in a stripy woolly jumper, carries his long-handled star net and mutters, “No chatting. Stars are shy.”',
  'Swoop! Ormsby catches a little star and pops it in a jam jar. He names every star after a cheese, and he has saved the very best name for his very best star. STILTON is painted on the lid already.',
  'A hedgehog peeks out of the heather. “Ormsby, Ormsby, what’s in your jar?” Ormsby puffs up proudly, which for a wombat is quite a lot of puffing. “A star called Stilton. That’s what’s in my jar.”',
  'An owl hoots down from a crooked oak tree. “Ormsby, Ormsby, what’s in your jar?” Ormsby sighs, because owls never listen the first time. Can you guess what he says? “A star called Stilton. That’s what’s in my jar.”',
  'Flap, flap, flap! Down swoops Velasco Quickfetch, a pine marten in a swishy velvet cloak, riding Cobnut, an enormous dusty-grey moth. “What a gorgeous star! What a gorgeous jar! What a perfectly gorgeous wombat!”',
  'Nobody has ever called Ormsby gorgeous before. Not once. He goes pink right to the tips of his ears. “May I hold it?” asks Velasco smoothly. “Just for a moment, to see how gorgeous it is up close?”',
  'Ormsby holds up the jar. Velasco snatches it, stuffs it in his saddlebag, far too busy saying “gorgeous” to buckle the flap, and flaps off into the dark. Ormsby is left holding only the lid.',
  'Ormsby’s mouth opens and shuts like a goldfish. Then he cups his paws and bellows at the sky, “Keep it, then! It was a present! I meant to give it to you all along! Obviously!”',
  'On the walk home, two field mice peer out of an old teapot in the hedge. “Ormsby, Ormsby, where is your star?” Ormsby sniffs loftily. “I gave it away. On purpose. Obviously.”',
  'The toad who lives by the stile croaks, “Ormsby, Ormsby, where is your star?” “On purpose. Obviously,” says Ormsby, a bit louder than before. But his whiskers droop lower and lower with every single step.',
  '{name} has been watching the lid, still clutched tight in Ormsby’s paw all this way. “Ormsby,” {name} asks gently, “if you really meant to give the star away, why did you paint its name on the lid?”',
  'Ormsby stops in the middle of the path. He is quiet for a long, long time. “I didn’t mean it,” he says at last. “He tricked me. Pretending I meant it felt less silly than saying I was fooled.”',
  'The hedgehog, the owl, the mice and the toad gather round him in the lantern light. “Oh, Ormsby,” says the owl. “Nobody here would laugh at you. Next time, just tell us the truth, and we’ll help.”',
  'Far away, Velasco lands on a chimney and opens his saddlebag to show off to the bats. “Behold, my gorgeous…” Empty! The star has wriggled out of the open flap and floated up, up, up.',
  '{name} points at the sky. A little light is drifting back across the Common, slow as a soap bubble. It settles right above Ormsby’s burrow and twinkles there, cosy as anything, as if it has moved in for good.',
  'The hedgehog asks one last time. “Ormsby, Ormsby, where is your star?” Ormsby looks up and smiles, a small, wobbly, honest smile. “Up there, where it belongs,” he says. “And that’s the truth.”',
  'Ormsby sets the painted lid on the shelf by his bed, where he can see it. “Goodnight, Stilton,” he whispers. “Goodnight, {name}.” Up above, a little star winks once, very slowly, and the Common goes quiet.',
];

export default {
  id: 'ormsby-ormsby-where-is-your-star',
  title: 'Ormsby, Ormsby, Where Is Your Star?',
  mood: 'bedtime',
  genre: 'fablesTruth',
  voice: 'repeat-predict',
  touches: ['grumpy-heart', 'shout-along'],
  source: { tale: 'The Hunter and the Horseman', origin: "Aesop's Fables (Townsend no. 310)" },
  blurb:
    'Ormsby the grumpy wombat catches a star, names it after a cheese, and loses it to a flattering marten on a giant moth. “On purpose,” he insists, all the way home. {name} has a question about the lid.',
  lesson: 'Pretending you meant it fools nobody; telling the truth lets your friends help.',
  artStyle:
    'Soft chalk pastel on deep blue paper, smudgy and velvety, with stars drawn as tiny warm dabs of buttery yellow and cream. Palette of midnight blue, heather purple, moss green and lantern gold. Larkhollow Common is rolling heath with a crooked oak, a wooden stile, a hedge with an old teapot in it, and a round burrow door with a little window. Ormsby Underbracken is a stout, square, brown wombat in a red-and-mustard stripy woolly jumper with one cuff unravelling, carrying a long-handled butterfly-style star net; his whiskers are long and expressive and droop lower on each page of the walk home. The jam jar has a tin lid with STILTON hand-painted on it in white. Velasco Quickfetch is a slim chestnut pine marten with a cream bib and a swishy plum velvet cloak, riding Cobnut, an enormous fluffy dusty-grey moth with feathery antennae and a leather saddlebag whose flap never gets buckled. The little star Stilton is a soft, round, five-pointed glow with two dot eyes. The hedgehog, the owl, two field mice and a kindly speckled toad are small and rounded. The child carries a paper lantern throughout. Hushed and cosy, with the gentle comedy of Ormsby’s face disagreeing with his words.',
  scenes: [
    'Larkhollow Common at night with tiny stars tumbling down; the child holding a paper lantern beside Ormsby the wombat in his stripy jumper with a long star net.',
    'Ormsby swooping the net and popping a little star into a jam jar; the lid already painted STILTON.',
    'A hedgehog peeking out of the heather; Ormsby puffed up proudly holding the glowing jar.',
    'An owl in a crooked oak leaning down to ask; Ormsby rolling his eyes as he answers again.',
    'Velasco the pine marten in a plum velvet cloak swooping down on Cobnut the giant grey moth, arms wide in praise.',
    'Ormsby blushing pink to his ear tips, holding the jar up toward Velasco; the child looking worried.',
    'Velasco flapping away into the dark with the jar in an unbuckled saddlebag; Ormsby holding only the lid.',
    'Ormsby with cupped paws shouting at the sky, cheeks puffed, the lid still clutched tight.',
    'Two field mice peering out of an old teapot in the hedge; Ormsby sniffing with his nose in the air, whiskers drooping a little.',
    'The toad on the stile; Ormsby’s whiskers drooping much lower; the child glancing at the lid.',
    'Close-up of the painted STILTON lid in Ormsby’s paw while the child asks the question.',
    'Ormsby standing still on the path, small and honest, a tear at the edge of one eye.',
    'The hedgehog, owl, mice and toad gathered round Ormsby in the lantern light for a hug.',
    'Far away on a chimney, Velasco peering into an empty saddlebag while bats look on; the little star floating up out of the flap.',
    'A small light drifting across the night sky and settling above Ormsby’s round burrow door.',
    'Everyone looking up at the twinkling star; Ormsby smiling a wobbly, honest smile.',
    'Inside the burrow: the STILTON lid on a shelf by Ormsby’s bed, Ormsby tucked in, the star winking through the little window.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'Velasco wants to hold the star. What should {name} whisper to Ormsby?',
      options: [
        {
          icon: '🫙',
          label: 'Hold on tight!',
          line: '“Hold on tight,” whispers {name}. But Ormsby is too pink and pleased to hear.',
        },
        {
          icon: '❓',
          label: 'Ask him why first',
          line: '“Ask him why,” whispers {name}. But Ormsby is too pink and pleased to hear.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'Where should {name} look for the little star: up on the hill, or out over the pond?',
      options: [
        {
          icon: '⛰️',
          label: 'Up on the hill',
          line: 'From the top of the little hill, {name} looks far, far away.',
        },
        {
          icon: '🌊',
          label: 'Over the pond',
          line: 'Across the still, dark pond, {name} looks far, far away.',
        },
      ],
    },
  ],
} satisfies StarterStory;
