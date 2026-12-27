import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Sunday. Off we go!',
  'Monday. A fly!',
  'Dust! Medal one!',
  'Tuesday. Medal two!',
  'Wednesday. Up, up!',
  'Three medals. Hmph.',
  'Thursday. Shoo?',
  'No. He stays.',
  'Friday. Whoops!',
  'Saturday. Medal six.',
  'Still. Dust? Yes!',
  'Big feet, {name}!',
  'Sunday. One thousand!',
  'Seven medals. Here!',
  'One back. Aww.',
  'Lanterns. Glow.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Sunday. {name} is going on a trip in a wagon full of lanterns. Morwenna the camel pulls it.',
  'On Monday, a fly sits down on the wheel. His name is Buzzleby. He loves to tell big news! “FLY JOINS TRIP!”',
  'The wagon rolls, and dust puffs up from the road. “I made all that dust!” says the fly. He gives himself a medal.',
  'On Tuesday, there’s more dust. “I DID IT AGAIN!” he says. Now he has two medals.',
  'On Wednesday, there’s a big hill. Morwenna works so hard to pull the wagon! The fly just sits. He gives himself medal three.',
  'That night, Morwenna is grumpy. “He gets medals,” she says. “And all he does is sit!”',
  'On Thursday, Skitterby comes by. He’s a little jumping mouse. “That fly is so loud!” he says. “Do you want me to chase him away?”',
  '“No,” says Morwenna. “He’s already full of food. A new fly might be hungry. Then it would eat MY food!” Medal four!',
  'On Friday, the wind blows the fly right off the wheel. The wagon rolls on, and the dust still comes up! He takes medal five.',
  'On Saturday, he takes medal six. “Try something,” says {name}. “Sit very still. Then see what the dust does.”',
  'The fly sits still. The dust still puffs up! He flaps hard. It’s just the same. “Oh,” he says. “I don’t make the dust. Who does?”',
  'It’s Morwenna’s big feet! And it’s the wheels! They push up the dust when they go.',
  'The fly wants to really help now. On Sunday, he counts Morwenna’s steps for her. “Nine hundred ninety-nine… one thousand!”',
  'He has seven medals now. He gives four to Morwenna’s feet, two to the wheels and one to {name}!',
  'Morwenna gives him one back. “This is for counting,” she says. “And for being my friend.”',
  'They’re here! It’s a pretty place with water and trees. They hang up all the lanterns, and everything glows.',
  'Goodnight, Morwenna. Goodnight, fly. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Sunday, {name} climbs onto the lantern wagon. Seven days to the Oasis of Hums! Morwenna the camel pulls, counting every step.',
  'On Monday, a fly lands on the wagon wheel. He is Buzzleby Grandsby, and he talks in headlines. “FLY JOINS TRIP!”',
  'The wheels turn. Dust puffs up. “FLY MAKES ENORMOUS DUST!” He gives himself a medal. One. Morwenna loses count.',
  'On Tuesday, there is even more dust. “FLY DOES IT AGAIN!” Medal two. Morwenna loses count again. “Hmph.”',
  'On Wednesday comes the steepest dune. Morwenna puffs and pulls. “FLY PULLS WAGON UP HILL!” Medal three.',
  'That night, under two moons, Buzzleby polishes three medals. Morwenna sighs. “Medals,” she grumbles. “For sitting.”',
  'On Thursday, Skitterby the jerboa hops up. “Your fly is very loud,” he squeaks. “Shall I shoo him away?”',
  '“No,” says Morwenna. “This fly is full of biscuit. A new fly might be hungry for my dates.” She almost smiles. Medal four.',
  'On Friday, the wind blows Buzzleby off the wheel, right into {name}’s lap. The dust keeps puffing up! Medal five.',
  'On Saturday, Buzzleby makes medal six. “Try sitting very still,” says {name}. “Let’s see what the dust does.”',
  'He sits still. The dust puffs up. He flaps very hard. No extra dust at all. “Oh,” says Buzzleby. “Then who makes it?”',
  '“See?” says {name}. Morwenna’s big feet and the two turning wheels kick up all the dust as they go. Not one fly.',
  'On Sunday, Buzzleby counts Morwenna’s steps for her, so she never loses count. “Nine hundred and ninety-nine… one thousand!”',
  'Buzzleby makes medal seven. Four for Morwenna’s feet, two for the wheels, and one for {name}. All of them!',
  'Morwenna takes one medal off her foot and gives it back. “For counting my steps,” she says. “And for company.”',
  'Seven hundred lanterns glow at the Oasis of Hums. Two moons shine. One camel yawns. Everything is soft and still.',
  'Morwenna kneels down. {name} snuggles on Morwenna’s warm hump. Buzzleby whispers one small headline: “Fly… says… goodnight.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Sunday, {name} climbs onto the big-wheeled lantern wagon. It is seven days to the Oasis of Hums. Morwenna Sandsock the camel pulls it, counting every single step out loud.',
  'On Monday, a fly lands on the wagon wheel. He is Buzzleby Grandsby, a round blue fly with a shiny tummy. He talks in headlines, like a newspaper. “FLY JOINS TRIP!”',
  'The wheels turn and dust puffs up behind them. “FLY MAKES ENORMOUS DUST!” he shouts, and gives himself a bottle-top medal. One. Morwenna loses count of her steps.',
  'On Tuesday, there are two dunes and even more dust. “FLY DOES IT AGAIN!” Medal two. Morwenna loses count again. “Hmph,” she says. “Four hundred and… sand.”',
  'On Wednesday comes the steepest dune of all. Morwenna puffs and pulls, step by heavy step. Buzzleby sits on the wheel. “FLY PULLS WAGON UP HILL!” Medal three.',
  'That night, under two moons, Buzzleby polishes his three shiny medals. Morwenna lies by the fire with sore feet. “Medals,” she grumbles. “For sitting on a wheel.”',
  'On Thursday, Skitterby the jerboa hops up on his long springy legs. “Your fly is very loud,” he squeaks. “I’m an excellent shooer. Shall I shoo him away for you?”',
  '“No,” says Morwenna. “This fly is full of biscuit crumbs. Shoo him, and a hungrier fly will come and nibble my dates.” Then, very quietly: “Also, he is company.” Buzzleby makes medal four.',
  'On Friday, a gust of wind blows Buzzleby right off the wheel and into {name}’s lap, upside down. And {name} notices something. The dust is still puffing up! Buzzleby makes medal five anyway.',
  'On Saturday, Buzzleby makes medal six. “Buzzleby,” says {name}, “try sitting very, very still. Let’s see what the dust does.” “Easy,” he says. “It will stop.”',
  'He sits still. The dust puffs up. He flaps his wings as hard as he can. There is no extra dust at all. “Oh,” says Buzzleby, in a very small voice. “Then who makes it?”',
  '“See?” says {name}. Morwenna’s big feet go plod, plod, plod. The two wheels go round and round. Puff, puff, puff. That is who makes all the dust.',
  'On Sunday, Buzzleby does something new. He counts Morwenna’s steps for her, so she never loses count. “Nine hundred and ninety-eight… ninety-nine… ONE THOUSAND!” They are there.',
  'Buzzleby makes medal seven. Then he gives them all away. Four for Morwenna’s four feet. Two for the two wheels. And one for {name}, who noticed. Seven medals, zero for him.',
  'Morwenna looks at her four shiny feet. Then she takes one medal off and hangs it on Buzzleby. “For counting my steps,” she says gruffly. “And for the company.”',
  'That night, seven hundred lanterns glow at the Oasis of Hums. Two moons shine on the water. One camel yawns a very long yawn. Everything goes soft and still.',
  'Morwenna kneels in the warm sand. {name} snuggles against Morwenna’s soft hump. Up on the wheel, Buzzleby whispers one last, tiny headline. “Fly… says… goodnight.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Sunday, {name} climbs onto the big-wheeled lantern wagon. It is seven days to the Oasis of Hums, for Glowlamp Night. Morwenna Sandsock the camel pulls the wagon, counting every single step out loud.',
  'On Monday, a fly lands on the wagon wheel. He is Buzzleby Grandsby, a round blue fly with a shiny tummy he admires in every puddle. He talks in headlines, like a newspaper. “FLY JOINS TRIP!”',
  'The wheels turn and dust puffs up behind them. “FLY MAKES ENORMOUS DUST!” he shouts, and he gives himself a bottle-top medal. Medal number one. Morwenna loses count of her steps.',
  'On Tuesday, there are two dunes and even more dust. “FLY DOES IT AGAIN!” Medal number two. Morwenna loses count again. “Hmph,” she says. “Four hundred and… oh, sand and bother.”',
  'On Wednesday comes the steepest dune of all. Morwenna puffs and pulls, step by heavy step, her knobbly knees wobbling. Buzzleby sits on the wheel. “FLY PULLS WAGON UP HILL!” Medal number three.',
  'That night, under two moons, Buzzleby polishes his three shiny medals until they twinkle. Morwenna lies by the fire, rubbing her sore feet. “Medals,” she grumbles. “For sitting on a wheel. Marvellous.”',
  'On Thursday, Skitterby the jerboa hops up on his long, springy legs, his huge ears flapping. “Your fly is very loud,” he squeaks. “I’m an excellent shooer. Shall I shoo him away for you?”',
  '“No,” says Morwenna. “This fly is full of biscuit crumbs. Shoo him away, and a hungrier fly will come and nibble my dates. Better the buzz you know.” Then, very quietly: “Also, he is company.” Medal four.',
  'On Friday, a gust of wind blows Buzzleby right off the wheel and into {name}’s lap, upside down, legs waving. And {name} notices something important. The dust is still puffing up behind the wagon! Buzzleby makes medal five.',
  'On Saturday, Buzzleby makes medal number six. “Buzzleby,” says {name}, “try sitting very, very still. Let’s see what the dust does.” “Easy,” he says. “It will stop at once. HEADLINE: DUST STOPS.”',
  'He sits perfectly still. The dust puffs up. He flaps his wings as hard as he can, until they hum. There is no extra dust at all. “Oh,” says Buzzleby, in a very small voice. “Then who makes it?”',
  '“See?” says {name}. Morwenna’s big, flat feet go plod, plod, plod in the sand. The two wheels go round and round. Puff, puff, puff. That is who makes all the dust.',
  'On Sunday, Buzzleby does something brand new. He counts Morwenna’s steps for her, nice and steady, so she never loses count. “Nine hundred and ninety-eight… ninety-nine… ONE THOUSAND!” They have arrived.',
  'Buzzleby makes medal number seven. Then he gives them all away. Four for Morwenna’s four feet. Two for the two wheels. And one for {name}, who noticed. Seven medals, and not one for him.',
  'Morwenna looks down at her four shiny feet for a long time. Then she takes one medal off and hangs it on Buzzleby. “For counting my steps,” she says gruffly. “And for the company. Don’t make a headline.”',
  'That night, seven hundred lanterns glow at the Oasis of Hums, one by one. Two moons shine on the still water. One camel yawns a very long yawn. Everything goes soft and quiet.',
  'Morwenna kneels in the warm sand. {name} snuggles against Morwenna’s soft, sleepy hump. Up on the wheel, Buzzleby whispers one last, tiny headline, the smallest of the week. “Fly… says… goodnight.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Sunday, {name} climbs onto the big-wheeled lantern wagon. It is seven whole days to the Oasis of Hums, where Glowlamp Night is waiting. Morwenna Sandsock the camel pulls the wagon, counting every single step out loud, with a sigh between each number.',
  'On Monday, a fly lands on the wagon wheel. He is Buzzleby Grandsby, a round blue fly with a shiny tummy he admires in every puddle. He talks in headlines, like a newspaper seller. “FLY JOINS TRIP! CROWDS GO WILD!”',
  'The wheels turn and dust puffs up behind them in a long golden cloud. “FLY MAKES ENORMOUS DUST!” he shouts, and he gives himself a bottle-top medal. Medal number one. Morwenna loses count of her steps.',
  'On Tuesday, there are two dunes and even more dust. “FLY DOES IT AGAIN!” Medal number two. Morwenna loses count again, and her lip goes droopy. “Hmph,” she says. “Four hundred and… oh, sand and bother.”',
  'On Wednesday comes the steepest dune of all. Morwenna puffs and pulls, step by heavy step, her knobbly knees wobbling. Buzzleby sits on the wheel, admiring the view. “FLY PULLS WAGON UP HILL!” Medal number three.',
  'That night, under two moons, Buzzleby polishes his three shiny medals until they twinkle like stars. Morwenna lies by the fire, rubbing her sore, flat feet. “Medals,” she grumbles into the sand. “For sitting on a wheel. Marvellous.”',
  'On Thursday, Skitterby the jerboa hops up on his long, springy legs, his enormous ears flapping like washing. “Your fly is very loud,” he squeaks. “I happen to be an excellent shooer. Shall I shoo him away for you?”',
  '“No,” says Morwenna slowly. “This fly is full of biscuit crumbs. Shoo him away, and a hungrier fly will come along and nibble my dates. Better the buzz you know.” Then, very quietly, so nobody hears: “Also, he is company.” Buzzleby, who heard nothing, makes medal four.',
  'On Friday, a gust of hot wind blows Buzzleby right off the wheel and into {name}’s lap, upside down, legs waving. And {name} notices something very important. Behind the wagon, the dust is still puffing up, exactly the same! Buzzleby makes medal five anyway.',
  'On Saturday, Buzzleby makes medal number six. “Buzzleby,” says {name}, “try sitting very, very still. Let’s see what the dust does.” “Easy,” he says. “It will stop at once. HEADLINE: DUST STOPS. WORLD AMAZED.”',
  'He sits perfectly still. The dust puffs up. He flaps his wings as hard as he can, until they hum like a kettle. There is no extra dust at all. Not one speck. “Oh,” says Buzzleby, in a very small voice. “Then who makes it?”',
  '“See?” says {name}. Morwenna’s big, flat feet go plod, plod, plod in the soft sand. The two tall wheels go round and round and round. Puff, puff, puff. That is who makes all the dust.',
  'On Sunday, Buzzleby does something brand new. He stops shouting headlines and counts Morwenna’s steps for her, nice and steady, so she never loses count. “Nine hundred and ninety-eight… ninety-nine… ONE THOUSAND!” They have arrived.',
  'Buzzleby makes medal number seven. Then he gives every single one away. Four for Morwenna’s four feet. Two for the two wheels. And one for {name}, who noticed. Seven medals, and not even one left over for himself.',
  'Morwenna looks down at her four shiny feet for a long, long time. Then she takes one medal off and hangs it gently on Buzzleby. “For counting my steps,” she says gruffly. “And for the company. Don’t you dare make a headline.”',
  'That night, seven hundred lanterns glow at the Oasis of Hums, one by one, like slow fireflies. Two moons shine on the still water. One camel yawns a very long, very wobbly yawn. Everything goes soft and quiet.',
  'Morwenna kneels in the warm sand. {name} snuggles against Morwenna’s soft, sleepy hump. Up on the wheel, Buzzleby whispers one last headline, the tiniest one of the whole week. “Fly… says… thank you. Fly… says… goodnight.”',
];

export default {
  id: 'buzzleby-grandsby-made-all-that-dust',
  title: 'Buzzleby Grandsby Made ALL That Dust (Monday to Sunday)',
  mood: 'bedtime',
  genre: 'fablesTruth',
  voice: 'counting-days',
  touches: ['counting-along', 'grumpy-heart'],
  source: { tale: 'The Fly on the Chariot Wheel', origin: 'Aesopic tradition' },
  blurb:
    'Seven days across the desert, and every day Buzzleby the fly sits on the wagon wheel, shouts a headline and gives himself a medal for all that dust. Morwenna the camel, who is doing all the pulling, is not impressed. Then {name} notices what the dust does without him. (A little of The Fox and the Mosquitoes is tucked inside.)',
  lesson:
    'Don’t take the praise for work that others did. Say thank you to the ones who really did it.',
  artStyle:
    'Warm, sleepy desert picture-book art in soft watercolor and grainy colored pencil, wide pages full of rolling dunes, with each day’s name painted in curly lettering in the sky: a pale violet planet sky with two moons that grow brighter each night, a tall wooden lantern wagon with two huge spoked wheels and stacks of paper lanterns tied with string, long golden dust trails behind it. Palette of apricot sand, plum shadows, lantern gold and night blue, getting darker and softer toward the end. Morwenna Sandsock is a big, shaggy, sandy camel with droopy eyelids, a droopy lower lip, knobbly knees, enormous flat feet and two soft humps; she mutters numbers to herself in little speech bubbles. Buzzleby Grandsby is a tiny round bluebottle fly with a shiny blue-green tummy, wings like little windows and a growing row of bottle-top medals on strings around his neck (one more each day, painted so readers can count them); his headlines appear in bold newspaper-style letters. Skitterby the jerboa is a tiny sand-colored hopper with long springy legs and enormous ears. The child rides on the wagon seat with a lantern in hand.',
  scenes: [
    'Sunday: the child climbing onto the lantern wagon at dawn, Morwenna the camel in harness, a signpost reading OASIS OF HUMS, 7 DAYS.',
    'Monday: Buzzleby the round blue fly landing on the big wheel, chest out, his headline in bold letters above him.',
    'The wheels turning, a golden dust cloud behind, Buzzleby hanging medal one around his neck, Morwenna’s number bubble trailing off in a scribble.',
    'Tuesday: two dunes, even more dust, Buzzleby with two medals, Morwenna scowling with a droopy lip.',
    'Wednesday: Morwenna straining up the steepest dune, knees wobbling, while Buzzleby lounges on the wheel with three medals.',
    'Wednesday night: a campfire under two moons, Buzzleby polishing three twinkly medals, Morwenna rubbing her flat feet.',
    'Thursday: Skitterby the jerboa bouncing up with huge flapping ears, offering to shoo the fly.',
    'Morwenna shaking her head, her dates in a basket behind her and a faint smile only the reader can see; Buzzleby, oblivious, with medal four.',
    'Friday: a gust of wind, Buzzleby tumbling upside down into the child’s lap, and behind the wagon the dust trail still puffing.',
    'Saturday: Buzzleby with medal six, the child holding up a finger: sit still.',
    'Buzzleby sitting stiff as a statue, then flapping in a blur; the dust trail exactly the same; his face falling.',
    'The child pointing at Morwenna’s huge feet and the turning wheels, dust puffs labelled with dotted arrows.',
    'Sunday: Buzzleby perched by Morwenna’s ear, counting her steps aloud as the palm trees of the oasis appear; the number 1000 in the sky.',
    'Seven medals given away: four on Morwenna’s feet, two hanging on the wheels, one around the child’s neck; Buzzleby with none.',
    'Morwenna hanging one medal back on Buzzleby; the fly speechless, wings drooping happily.',
    'Glowlamp Night: seven hundred paper lanterns glowing over the still oasis water, two moons, the camel mid-yawn.',
    'Morwenna kneeling asleep in the sand, the child snuggled on her hump, Buzzleby curled on the wheel with one medal, a tiny whispered headline.',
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
      ask: 'How should {name} help Morwenna up the steep dune: hop off and walk, or sing a counting song?',
      options: [
        {
          icon: '🚶',
          label: 'Hop off and walk',
          line: '{name} hops off to make the wagon lighter, and they reach the top.',
        },
        {
          icon: '🎵',
          label: 'Sing a counting song',
          line: '{name} sings a counting song, and step by step they reach the top.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Buzzleby wants to know who makes the dust. How should {name} show him: point at the feet, or draw it in the sand?',
      options: [
        {
          icon: '👉',
          label: 'Point at the feet',
          line: '{name} points at Morwenna’s plodding feet.',
        },
        {
          icon: '✏️',
          label: 'Draw it in the sand',
          line: '{name} draws a camel and a wheel in the sand.',
        },
      ],
    },
  ],
} satisfies StarterStory;
