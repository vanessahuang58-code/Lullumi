import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am Gloopsworth! Hi, {name}!',
  'Look at me! Ooh!',
  'Nobody looks. Hmph.',
  'Wobble… TIP! Gloop.',
  'Bzzz! Flies! Socks!',
  'One sip. Mmm!',
  'One more sip!',
  'More! More! Slurp!',
  'Uh-oh. Stuck!',
  'Wiggle, wiggle. Stuck!',
  '{name} asks. Warm!',
  'Runny… POP! Free!',
  'Socks stay. Oops!',
  'One sip, then go.',
  'Sip. Buzz. Bye!',
  'Socks on me! Gloop.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hello, {name}! I’m Gloopsworth. I’m a pot full of honey. I’m the best honey pot at the market on the moon!',
  'I love it when people look at me. So I lean over a little, to show my best side. “Ooh!” they say.',
  'But today they’re all looking at the jam! Nobody says “ooh” to me. So I lean over some more.',
  'Oh no, I lean too far! Wobble… TIP! I fall on my side. My honey runs out on the table. Gloop.',
  'Bzzz! Here comes Dibsy the fly with her five cousins. They all have little socks on their feet!',
  '“I’ll take just one sip,” says Dibsy. She lands on my honey. “Mmm! You’re so yummy, Gloopsworth!”',
  '“Just one more sip!” The cousins land in the honey too. Now it’s all over their little socks.',
  'They eat and eat. Slurp, slurp! They like me more than the jam! This is my best day ever!',
  'Then Dibsy says, “Um, Gloopsworth? We can’t pick up our feet!” Oh no! They’re stuck in my honey!',
  'They wiggle and they buzz. But honey is so sticky! When they wiggle, they just get more stuck.',
  'I feel bad. I don’t want them to be stuck. “How can we make the honey runny?” asks {name}. “Make it warm!”',
  'So we warm it up. Now my honey is soft and runny. Pop! Pop! Their feet come out!',
  'But their socks don’t come out! The flies fly off with bare feet. The little socks are still stuck to me.',
  '“Next time, we’ll take one sip, and then we’ll go,” says Dibsy. “And I won’t lean over anymore,” I say.',
  'Now the flies come to see me with little spoons. They don’t land on me. One sip each. Buzz! Bye!',
  'The socks are still on my tummy. They look so pretty! Everyone stops to look. “Ooh! A honey pot with socks on!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am Gloopsworth, the finest honey pot at the Moon Market. Hello, {name}. Yes, that is a painted bee on my tummy.',
  'I have one small flaw. I like to be admired. So I lean, to show my best side. “Ooh,” says everyone.',
  'But today everyone is staring at the new jam jars. Nobody says “ooh” to me. So I lean a bit more.',
  'I lean too far. Wobble… TIP! My lid rolls away and my honey slides out. Gloop. I am not leaking. I am sharing.',
  'Bzzz! In fly Dibsy Zizzleby and her five cousins. Each fly wears six tiny stripy socks, and none of Dibsy’s match.',
  '“Just one sip,” says Dibsy. She lands on the edge of my golden puddle. Sip. “Mmm! Gloopsworth, you are delicious!”',
  'The cousins land too. “Just one more sip!” They tiptoe further into the puddle. Their stripy socks go shiny.',
  'Slurp, slurp, slurp! Six flies, all wanting me. This is the best day of my life. I am irresistible!',
  'Then Dibsy says, “Um, Gloopsworth? We can’t lift our feet.” Thirty-six stripy socks are stuck fast in my honey.',
  'They flap and buzz and wiggle. The more they wiggle, the more they stick. “We came for one sip, and now we can’t leave!”',
  'Being irresistible feels like being a sticky trap. Then {name} asks Mrs Hivemoss, “What makes honey runny?” “Warmth!”',
  'My honey warms up and goes soft and runny. Pop! Pop! Pop! The flies pull their feet free… right out of their socks!',
  'The flies wash their bare feet in a thimble of warm water. Thirty-six stripy socks stay stuck in me. Oops.',
  '“Next time,” says Dibsy, “one sip from a spoon, then off we go.” And next time, I say, I will not lean.',
  'Now the Zizzlebys visit with tiny spoons. One sip each. Bzzz, bye! I stand up very straight. Lid on. Mostly.',
  'The socks dry all round my tummy like a stripy frill. {name} laughs. Everyone stares. “Ooh! A honey pot in socks!” Gloop.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am Gloopsworth, the finest honey pot at the Moon Market, Stall Seven, Crater Lane. Hello, {name}. Yes, that is a painted bee on my tummy. Yes, my lid has a chip.',
  'I have one small flaw. I like to be admired. So all day long I lean, just a little, to show my best side. And everyone who walks past says, “Ooooh, honey.”',
  'But today Mrs Hivemoss has put out new jam jars with spotty lids. Everybody stares at THEM. Nobody says “ooh” to me. Hmph. So I lean a little bit more.',
  'I lean too far. Wobble… wobble… TIP! My lid rolls off the stall and my honey slides out across the counter. Gloop. I am not leaking. I am sharing.',
  'Bzzz! In zoom Dibsy Zizzleby and her five cousins. Each fly wears six tiny stripy socks, one for every foot. None of Dibsy’s socks match. She says it is a style.',
  '“Just one sip,” says Dibsy, landing on the very edge of my golden puddle. Sip. Her eyes go wide. “Mmm! Gloopsworth, you are the most delicious thing on the moon!”',
  'The cousins land too. “Just one more sip!” says Pibble. “And one more!” says Nibbet. They tiptoe further and further into the puddle, and their stripy socks go shiny.',
  'Slurp! Slurp! Slurp! Six flies, all wanting ME. Nobody is looking at the jam jars now. This is the best day of my whole life. I am irresistible!',
  'Then Dibsy says, in a small voice, “Um, Gloopsworth? We can’t lift our feet.” I look down. Thirty-six stripy socks are stuck fast in my honey.',
  'The flies flap and buzz and wiggle. But the more they wiggle, the more they stick. “Oh dear,” wails Dibsy. “We came for just one sip, and now we can’t ever leave!”',
  'Being irresistible does not feel nice anymore. It feels like being a sticky trap. Then {name} asks Mrs Hivemoss a very good question: “What makes honey runny?” “Warmth!”',
  'Slowly my honey warms up. It goes soft, then softer, then runny. Pop! Pop! Pop! One by one, the flies pull their feet free… right out of their stripy socks.',
  'The flies wash their bare feet in a thimble of warm water, looking very silly. Thirty-six stripy socks stay stuck in my honey. Dibsy’s odd ones are on top.',
  '“Next time,” says Dibsy, wiggling her bare toes, “one sip from a spoon, then off we go. Too much of a good thing is a sticky thing.” And next time, I say, I will not lean.',
  'Now the Zizzlebys visit every morning with tiny spoons. One sip each. “Thank you, Gloopsworth!” Bzzz, bye! I stand up very straight with my lid on. Mostly.',
  'And guess what? The socks dry stuck all round my tummy like a stripy frill. {name} laughs. Everyone at the Moon Market stares. “Ooooh! A honey pot wearing socks!” Gloop.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am Gloopsworth, the finest honey pot at the Moon Market: Stall Seven, Crater Lane, just past the cheese that glows. Hello, {name}. Yes, that is a painted bee on my tummy. Yes, my lid has a chip. It gives me character.',
  'I have one small flaw. I like to be admired. So all day long I lean, just a little, to show off my best side. And everyone who strolls past says, “Ooooh, look at that honey.”',
  'But today Mrs Hivemoss, the badger who runs our stall, has put out new jam jars with spotty lids. Everybody stares at THEM. Nobody says “ooh” to me. Hmph. So I lean a little bit more.',
  'I lean too far. Wobble… wobble… TIP! My chipped lid rolls right off the stall, and my honey slides out across the counter in a big golden puddle. Gloop. I am not leaking. I am sharing.',
  'Bzzz! In zoom Dibsy Zizzleby and her five cousins. Each fly wears six tiny stripy socks, one for every foot. None of Dibsy’s socks match. She says it is a style. Her cousins say it is laundry.',
  '“Just one sip,” says Dibsy, landing on the very edge of my golden puddle. Sip. Her eyes go enormous. “Mmm! Gloopsworth, you are the most delicious thing on the whole moon!” I glow. Naturally.',
  'The cousins land too. “Just one more sip!” says Pibble. “And one more!” says Nibbet. “And one for luck!” says Bozzle. They tiptoe further and further into the puddle, and their stripy socks go shiny.',
  'Slurp! Slurp! Slurp! Six flies, all wanting ME. Nobody is looking at the spotty jam jars now. This is, without a doubt, the best day of my whole life. I am irresistible!',
  'Then Dibsy says, in a very small voice, “Um, Gloopsworth? We can’t lift our feet.” I look down. Thirty-six stripy socks are stuck fast in my honey, like raisins in a pudding.',
  'The flies flap and buzz and wiggle with all their might. But the more they wiggle, the more they stick. “Oh dear, oh dear,” wails Dibsy. “We came for just one sip, and now we can’t ever leave!”',
  'Being irresistible does not feel nice anymore. It feels like being a sticky trap. Then {name} asks Mrs Hivemoss a very good question: “What makes honey runny?” Mrs Hivemoss taps her nose. “Warmth, dearie.”',
  'Slowly my honey warms up. It goes soft, then softer, then runny as syrup. Pop! Pop! Pop! One by one, the flies pull their feet free… right out of their stripy socks, which stay exactly where they are.',
  'The flies wash their bare feet in a thimble of warm water, looking extremely silly and rather relieved. Thirty-six stripy socks stay stuck in my honey. Dibsy’s odd ones are right on top.',
  '“Next time,” says Dibsy, wiggling her bare toes, “one sip from a spoon, then off we go. Too much of a good thing is a sticky thing.” And next time, I say, a bit pink around the rim, I will not lean.',
  'Now the Zizzlebys visit every morning, each with a teeny spoon. One sip each. “Thank you, Gloopsworth!” Bzzz, bye! And I stand up very straight with my lid on. Mostly.',
  'And guess what? The socks dry stuck all round my tummy, like a stripy frill. {name} laughs. Everyone at the Moon Market stops to stare. “Ooooh! A honey pot wearing socks!” Irresistible. Gloop.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'I am Gloopsworth, the finest honey pot at the Moon Market: Stall Seven, Crater Lane, just past the cheese that glows in the dark. Hello, {name}. Yes, that is a painted bee on my tummy. Yes, my lid has a chip. It gives me character, and frankly, I have plenty.',
  'I have one small flaw. I like to be admired. So all day long I lean, just a little, to show off my best side, which is all of them. And everyone who strolls past the stall says, “Ooooh, look at that honey.” I live for that “ooh”.',
  'But today Mrs Hivemoss, the plump badger who runs our stall, has put out new jam jars with spotty lids. Everybody stares at THEM. Spots! Honestly. Nobody says “ooh” to me, not once. Hmph. So I lean a little bit more.',
  'I lean too far. Wobble… wobble… TIP! My chipped lid rolls right off the stall and spins away under the cheese table, and my honey slides out across the counter in a big golden puddle. Gloop. I am not leaking. I am sharing.',
  'Bzzz! In zoom Dibsy Zizzleby and her five cousins, the fussiest flies on Crater Lane. Each fly wears six tiny stripy socks, one for every foot. None of Dibsy’s socks match. She says it is a style. Her cousins say it is laundry day.',
  '“Just one sip,” says Dibsy, landing daintily on the very edge of my golden puddle. Sip. Her enormous eyes go even more enormous. “Mmm! Gloopsworth, you are the most delicious thing on the whole entire moon!” I glow. Naturally.',
  'The cousins land too. “Just one more sip!” says Pibble. “And one more!” says Nibbet. “And one for luck!” says Bozzle. Tiny Fendle says nothing, because Fendle’s mouth is full. They tiptoe further and further into the puddle, and their stripy socks go shiny.',
  'Slurp! Slurp! Slurp! Six flies, all wanting ME. Nobody is looking at the spotty jam jars now, not even Mrs Hivemoss. This is, without the smallest doubt, the best day of my whole life. I am completely, wonderfully irresistible!',
  'Then Dibsy says, in a very small voice, “Um, Gloopsworth? We can’t lift our feet.” I look down. Thirty-six stripy socks are stuck fast in my honey, like raisins in a pudding. Nobody had planned for this. Least of all me.',
  'The flies flap and buzz and wiggle with all their might. But the more they wiggle, the more they stick, until they look like six little statues. “Oh dear, oh dear,” wails Dibsy. “We came for just one sip, and now we can’t ever leave!”',
  'Being irresistible does not feel nice anymore. It feels like being a sticky trap, which is not at all the same as being admired. Then {name} asks Mrs Hivemoss a very good question: “What makes honey runny?” Mrs Hivemoss taps her nose. “Warmth, dearie.”',
  'Slowly my honey warms up. It goes soft, then softer, then runny as syrup on a pancake. Pop! Pop! Pop! One by one, the flies pull their feet free… right out of their stripy socks, which stay exactly where they are.',
  'The flies wash their bare feet in a thimble of warm water, looking extremely silly and rather relieved. Thirty-six stripy socks stay stuck in my honey, in a wonky rainbow. Dibsy’s odd ones are right on top, waving like little flags.',
  '“Next time,” says Dibsy, wiggling her bare toes, “one sip from a spoon, then off we go. Too much of a good thing is a sticky thing.” And next time, I say, going a bit pink around the rim, I will not lean for attention.',
  'Now the Zizzlebys visit every morning, each with a teeny silver spoon. One sip each. “Thank you, Gloopsworth!” Bzzz, bye! And I stand up very straight, with my lid on and my best side facing nobody in particular. Mostly.',
  'And guess what? The socks dry stuck all round my tummy, like a stripy frill. {name} laughs so hard the jam jars rattle. Everyone at the Moon Market stops to stare. “Ooooh! A honey pot wearing socks!” I did not even have to lean. Gloop.',
];

export default {
  id: 'i-am-gloopsworth-and-i-am-irresistible',
  title: 'I Am Gloopsworth, and I Am Irresistible (Gloop)',
  mood: 'daytime',
  genre: 'fablesEnough',
  voice: 'wry-first-person',
  touches: ['objects-with-feelings', 'oops-to-wow'],
  source: { tale: 'The Flies and the Honey-Pot', origin: 'Aesop’s Fables (Townsend no. 22)' },
  blurb:
    'Gloopsworth the honey pot just wants a little admiration, so he leans… and leans… and TIPS, and six flies in stripy socks get far more honey than they bargained for. {name} knows exactly what makes honey runny.',
  lesson: 'One sweet sip is lovely, but grabbing too much of a good thing can leave you stuck.',
  artStyle:
    'Warm risograph-style prints with grainy overlaps in honey gold, plum, moon blue and a pop of cherry red, set at a cosy night-time market on the moon: striped awnings, lanterns, a cheese stall whose cheeses glow pale green, Earth hanging in the black sky. Gloopsworth is a squat, round cream-glazed ceramic honey pot with two dot eyes and a small proud mouth, a painted fat bumblebee on his tummy, and a lid with a little triangular chip out of its knob; he leans at a jaunty angle on most pages and stands rigidly upright (lid slightly askew) at the end. Mrs Hivemoss is a plump grey badger with a bun of white fur, round spectacles on a chain and a honey-coloured apron. Dibsy Zizzleby is a tiny bright-green-eyed fly wearing six odd socks (red, yellow, purple, spotty, striped, tartan); her five cousins Pibble, Nibbet, Bozzle, Fendle and Tazzle each wear six matching stripy socks in their own colour. The new jam jars have red spotty lids. Thirty-six socks become a stripy frill around Gloopsworth’s tummy in the last pictures. Funny, sticky, glowing.',
  scenes: [
    'Stall Seven on Crater Lane at the Moon Market: Gloopsworth the honey pot posing proudly on the counter; the child looking at him; glowing cheeses on the next stall.',
    'Gloopsworth leaning at an angle to show off; passers-by (a moth, a mole with a basket) going “ooh”.',
    'Everyone crowding round new jam jars with red spotty lids; Gloopsworth leaning further, ignored and huffy.',
    'Gloopsworth tipping over; his chipped lid rolling under the cheese table; a golden honey puddle spreading across the counter.',
    'Six flies zooming in, each wearing six tiny stripy socks; Dibsy’s socks all different.',
    'Dibsy daintily landing at the edge of the honey puddle, eyes huge with delight.',
    'The cousins tiptoeing deeper into the puddle, socks going glossy; Fendle with cheeks full.',
    'Six flies slurping happily in the middle of the honey; Gloopsworth glowing with pride; the jam jars forgotten.',
    'Close-up of thirty-six stripy socks stuck fast in honey; Dibsy looking down, worried.',
    'The flies straining and flapping like six little statues; honey stretching in strings.',
    'The child asking Mrs Hivemoss a question; the badger tapping her nose.',
    'Warmth melting the honey runny; flies popping free with bare feet; socks left behind.',
    'Barefoot flies washing their feet in a thimble of warm water; thirty-six socks stuck in a wonky rainbow, Dibsy’s odd ones on top like flags.',
    'Dibsy wiggling her bare toes and giving her speech; Gloopsworth turning pink around the rim.',
    'A new morning: the flies each holding a teeny silver spoon, taking one sip each and buzzing off; Gloopsworth standing straight with lid slightly ajar.',
    'Gloopsworth with a frill of dried stripy socks round his tummy; the whole market crowding round going “ooh”; the child laughing; the spotty jam jars looking jealous.',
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
      ask: 'Gloopsworth wants to be noticed. Which way should he lean, {name}: left or right?',
      options: [
        { icon: '⬅️', label: 'Lean left', line: 'Left it is: my second-best side!' },
        { icon: '➡️', label: 'Lean right', line: 'Right it is: my very best side!' },
      ],
    },
    {
      afterPage: 11,
      ask: 'How should {name} warm the honey: slide Gloopsworth into the sunny window, or set a warm teapot beside him?',
      options: [
        { icon: '☀️', label: 'Sunny window', line: 'Into the warm, sunny window I go.' },
        { icon: '🫖', label: 'Warm teapot', line: 'A warm teapot snuggles up beside me.' },
      ],
    },
  ],
} satisfies StarterStory;
