import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shiny snake, {name}!',
  'Zzzt! Ticket!',
  'Snail waits. Ticket!',
  'Goose waits. Ticket!',
  'Ducklings wait. Ticket!',
  'Hedgehog waits. Ticket!',
  'Buzz off! Ticket!',
  'To the bog!',
  'Everyone follows. Zzzt!',
  '“Wait!” says {name}.',
  'Wasps can fly!',
  'Stop, Sheridan. Think.',
  'Bump, bump, TOPPLE!',
  'Sorry. Sorry too.',
  'A sunny rock!',
  'Bye-bye, queue!',
  'Ticket for {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} meets Sheridan. He’s a snake. He cleans himself every morning, until he’s very shiny.',
  'He lies down across the road to dry. But Zizzet the wasp lands on him. “Zzzt! You’re in the way! Here’s a ticket!”',
  '“I have to dry,” he says. He won’t move! A snail on a scooter can’t get by. So the snail has to wait.',
  'Here comes a goose with some turnips and a shiny spoon. She has to wait behind the snail. “Zzzt! Another ticket!”',
  'Here come five baby ducks. They have to wait behind the goose. And Sheridan still won’t move! “Zzzt! Another ticket!”',
  'Here comes a hedgehog with a cart full of plums. He has to wait too. It’s a long line! “Zzzt! Another ticket!”',
  'Now there’s a big pile of tickets on Sheridan’s head. “Go away!” he yells at Zizzet.',
  '“I’ll put my head in the mud!” he says. “Then your tickets will be all wet. And so will YOU!”',
  'Off he goes, with Zizzet still on his head. The snail, the goose, the ducks and the hedgehog go too.',
  'Gloop! The mud is very deep. Sheridan takes a big breath. “Wait!” calls {name}. “Think first!”',
  '“Zizzet has wings,” says {name}. “She’ll just fly away! YOU’LL be the one who’s all muddy.”',
  'Sheridan stops. “Then I won’t be shiny,” he says. “And she won’t even get wet!”',
  'But the others can’t stop! Bump, bump, bump! They all fall over. They land on something soft. And the tickets blow away.',
  '“I’m sorry,” says Zizzet. “I gave you too many tickets.” “I’m sorry too,” says Sheridan. “I should have moved.”',
  'Sheridan finds a big rock in the sun. He can dry there! And he’s not in the way.',
  'Now they can all go by! There goes the snail, the goose, the ducks and the hedgehog.',
  'Zizzet has one more ticket. It’s for {name}! It says, “You’re very good at thinking!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Pebblewick Lane, {name} meets Sheridan Slickscale. This snake polishes his scales every morning until he shines.',
  'Sheridan lies across the warm lane to dry. Then Zizzet the wasp warden lands on his head. “Zzzt! Ticket!”',
  '“I am drying,” says Sheridan. He will NOT move. Here is the snail on a scooter, waiting behind the snake.',
  'Here is the goose with the turnips, behind the snail on the scooter, behind the snake. “Zzzt! Ticket two!”',
  'Here are five ducklings, behind the goose, behind the snail, behind the snake who will NOT move. “Ticket three!”',
  'Here is the hedgehog with the glow-plum cart, behind the ducklings, the goose and the snail. “Ticket four!” buzzes Zizzet.',
  'Pink tickets pile on Sheridan’s head like a wobbly tower. “Buzz OFF!” he hisses. “Zzzt! Ticket for rudeness!”',
  '“Right!” says Sheridan. “I’ll dunk my head in Squelchmire Bog. Your tickets will get soggy, and so will YOU!”',
  'Off he slithers, with Zizzet still on his head. The snail, the goose, the ducklings and the hedgehog all follow.',
  'At the edge of the bog, the mud goes GLOOP. Sheridan takes a big breath. “Wait!” calls {name}.',
  '“Zizzet has wings,” says {name}. “She will just fly up. YOU will be the muddy one, and your shine will be gone.”',
  'Sheridan stops at the very edge. “I would spoil my whole shine just to soak one tiny wasp?” he says slowly.',
  'But the queue can’t stop! Bump, bump, bump, TOPPLE! Everyone tumbles onto the soft moss, and the tickets flutter away.',
  '“Sorry,” says Zizzet. “It’s my first day. I wrote too many tickets.” “Sorry,” says Sheridan. “I was too stubborn.”',
  'Sheridan finds a flat, sunny rock beside the lane. His polish dries there just as well. Zizzet makes a sign.',
  'Now the snail, the goose, the ducklings and the hedgehog roll right past, all the way to the Moon Market.',
  'Zizzet writes one last ticket and gives it to {name}. It says: “For very good thinking.” Zzzt!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Pebblewick Lane, {name} meets Sheridan Slickscale. He is a long green snake who polishes his scales with beeswax every morning until he shines like a wet pebble.',
  'Sheridan stretches right across the warm lane to let his polish dry. Then Zizzet Stripewick, a tiny wasp warden on her very first day, lands on his head. “Zzzt! Ticket!”',
  '“I am drying,” says Sheridan, and he will NOT move. Along comes a snail on a scooter. Here is the snail, waiting behind the snake. “Zzzt! Ticket one!”',
  'Here is the goose with a wheelbarrow of turnips, behind the snail on the scooter, behind the snake who will NOT move. “Zzzt! Ticket two!” buzzes Zizzet.',
  'Here are five ducklings in a wiggly line, behind the goose with the turnips, behind the snail on the scooter, behind the snake who will NOT move. “Ticket three!”',
  'Here is the hedgehog with a cart of glow-plums, behind the ducklings, behind the goose, behind the snail, all waiting for the snake. “Zzzt! Ticket four!”',
  'The pink petal tickets pile up on Sheridan’s head like a wobbly tower. Zizzet buzzes round and round his ears. “Buzz OFF!” he hisses. “Zzzt! Ticket for rudeness!”',
  '“Right!” says Sheridan. “I’ll dunk my head in Squelchmire Bog! My shine will be ruined, but your tickets will get soggy, and so will YOU!”',
  'Off he slithers, with Zizzet riding on his head, still writing. And behind him come the snail, the goose, the ducklings and the hedgehog, all in a long, bumpy line.',
  'At the edge of the bog, the brown mud goes GLOOP, GLOOP. Sheridan takes a deep breath and leans over. “Wait!” calls {name}. “Sheridan, who will get muddy?”',
  '“Zizzet has wings,” says {name}. “When you dunk, she will just fly up and away. YOU will be the muddy one, and all your lovely shine will be gone.”',
  'Sheridan stops at the very edge. He looks at the mud. He looks at the tiny wasp. “I would spoil my whole shine just to soak her?” he says slowly.',
  'But the queue behind him can’t stop! Bump, bump, bump, TOPPLE! Everyone tumbles into a heap on the soft moss, and the tower of tickets flutters into the bog. Plip!',
  '“Sorry,” says Zizzet. “It’s my first day, and I wanted to be good at it. I wrote too many tickets.” “Sorry,” says Sheridan. “I was too stubborn to move.”',
  'Sheridan finds a flat, sunny rock beside the lane. His polish dries there just as well. Zizzet paints a little sign: SNAKE DRYING SPOT. No tickets needed.',
  'Now the snail, the goose, the ducklings and the hedgehog roll right past, all the way to the Moon Market. The ducklings wave. The goose honks thank you.',
  'Zizzet writes one last ticket and gives it to {name}. It says: “For very good thinking.” Sheridan shines in the sun, not one speck of mud on him. Zzzt!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Pebblewick Lane, {name} meets Sheridan Slickscale. He is a long green snake who polishes his scales with beeswax every single morning, until he shines like a wet pebble. Extremely proud of it, too.',
  'Sheridan stretches right across the warm lane to let his polish dry. Then Zizzet Stripewick, a tiny wasp warden in a striped cap, on her very first day, lands on his head. “Zzzt! Ticket!”',
  '“I am drying,” sniffs Sheridan, and he will NOT move. Along putters a snail on a scooter, who has to stop. Here is the snail, waiting behind the snake. “Zzzt! Ticket one!”',
  'Here is the goose with a wheelbarrow of turnips, behind the snail on the scooter, behind the snake who will NOT move. “Zzzt! Ticket two!” buzzes Zizzet, writing on a pink petal.',
  'Here are five ducklings in a wiggly line, behind the goose with the turnips, behind the snail on the scooter, behind the snake who will NOT move. “Zzzt! Ticket three!” Quack, quack.',
  'Here is the hedgehog with a cart of glow-plums, behind the ducklings, behind the goose, behind the snail, all waiting for the snake who will NOT move. “Zzzt! Ticket four!”',
  'The pink petal tickets pile up on Sheridan’s head like a wobbly tower. Zizzet buzzes round and round his ears, checking her notebook. “Buzz OFF!” he hisses. “Zzzt! Ticket for rudeness!”',
  '“Right!” says Sheridan, flicking his tongue. “I’ll dunk my head in Squelchmire Bog! My shine will be ruined, but your tickets will get soggy, and so will YOU, Officer Stripewick!”',
  'Off he slithers, with Zizzet riding on his head, still writing (“Ticket for slithering too fast!”). Behind him come the snail, the goose, the ducklings and the hedgehog, in a long, bumpy line.',
  'At the edge of the bog, the thick brown mud goes GLOOP, GLOOP. Sheridan takes a deep breath and leans right over. “Wait!” calls {name}. “Sheridan, who will really get muddy?”',
  '“Zizzet has wings,” says {name}. “The moment you dunk, she will just fly up and away. YOU will be the muddy one, and all your lovely shine will be gone. Every bit.”',
  'Sheridan stops at the very edge of the bog. He looks at the mud. He looks at the tiny wasp. “I would spoil my whole shine just to soak her?” he says slowly. “Hmm.”',
  'But the queue behind him can’t stop in time! Bump, bump, bump, TOPPLE! Everyone tumbles into a heap on the soft moss, turnips and plums rolling, and the tower of tickets flutters into the bog. Plip!',
  '“Sorry,” says Zizzet, very quietly. “It’s my first day, and I wanted to be good at it. I wrote too many tickets.” “Sorry,” says Sheridan. “I was too stubborn to move.”',
  'Sheridan finds a flat, sunny rock just beside the lane. His polish dries there just as well, maybe better. Zizzet paints a little sign: SNAKE DRYING SPOT. No tickets needed, ever.',
  'Now the snail, the goose, the ducklings and the hedgehog roll right past, all the way to the Moon Market at the end of the lane. The ducklings wave. The goose honks thank you.',
  'Zizzet writes one last ticket and gives it to {name}. It says: “For very good thinking.” Sheridan shines in the sunshine, without one single speck of mud on him. Zzzt!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Pebblewick Lane, where the cobbles glow faintly at night, {name} meets Sheridan Slickscale. He is a long green snake who polishes his scales with beeswax every single morning, until he shines like a wet pebble. Extremely proud of it, too.',
  'Sheridan stretches right across the warm lane to let his polish dry. Then Zizzet Stripewick, a tiny wasp warden in a striped cap, on her very first day at work, lands on his head. “Zzzt! Ticket! No lying across the lane!”',
  '“I am drying,” sniffs Sheridan, and he will NOT move, not one scale. Along putters a snail on a scooter, who has to stop with a squeak. Here is the snail, waiting behind the snake. “Zzzt! Ticket one!”',
  'Here is the goose with a wheelbarrow of turnips, behind the snail on the scooter, behind the snake who will NOT move. “Zzzt! Ticket two!” buzzes Zizzet, scribbling on a pink rose petal and sticking it to his head.',
  'Here are five ducklings in a wiggly line, behind the goose with the turnips, behind the snail on the scooter, behind the snake who will NOT move. The smallest one hops from foot to foot. “Zzzt! Ticket three!”',
  'Here is the hedgehog with a cart of glow-plums, behind the ducklings, behind the goose, behind the snail on the scooter, all waiting for the snake who will NOT move. “Zzzt! Ticket four!” The plums are getting warm.',
  'The pink petal tickets pile up on Sheridan’s head like a wobbly, teetering tower. Zizzet buzzes round and round his ears, checking her notebook and her rules. “Buzz OFF!” he hisses. “Ticket for rudeness!” says Zizzet, without looking up.',
  '“Right!” says Sheridan, flicking his tongue. “I’ll dunk my head in Squelchmire Bog! My beautiful shine will be ruined, but your tickets will get soggy, and so will YOU, Officer Stripewick! Then we’ll see who’s laughing!”',
  'Off he slithers in a terrible huff, with Zizzet riding on his head, still writing (“Ticket for slithering too fast!”). Behind him come the snail, the goose, the ducklings and the hedgehog, in a long, bumpy, rattling line.',
  'At the edge of the bog, the thick brown mud goes GLOOP, GLOOP, BLURP. Sheridan takes a deep breath and leans right over the edge. “Wait!” calls {name}, running to catch up. “Sheridan, who will really get muddy?”',
  '“Zizzet has wings,” says {name}. “The moment you dunk, she will just fly up and away, dry as a biscuit. YOU will be the muddy one, and all your lovely shine will be gone. Every single bit.”',
  'Sheridan stops at the very edge of the bog. He looks at the gloopy mud. He looks at the tiny wasp. He looks at his gleaming tail. “I would spoil my whole shine just to soak her?” he says slowly. “Hmm.”',
  'But the queue behind him can’t stop in time! Bump, bump, bump, TOPPLE! Everyone tumbles into a heap on the soft moss, with turnips and glow-plums rolling everywhere, and the whole tower of tickets flutters into the bog. Plip, plip, plip!',
  '“Sorry,” says Zizzet, very quietly. “It’s my first day, and I wanted so much to be good at it. I wrote far too many tickets.” “Sorry,” says Sheridan. “I was too stubborn to move three inches.”',
  'Sheridan finds a flat, sunny rock just beside the lane. His polish dries there just as well, maybe even better. Zizzet paints a neat little sign for him: SNAKE DRYING SPOT. No tickets needed, ever. He reads it twice.',
  'Now the snail, the goose, the ducklings and the hedgehog roll right past, all the way to the Moon Market at the end of the lane. The ducklings wave their wings. The goose honks a very loud thank you.',
  'Zizzet writes one last ticket, very carefully, and gives it to {name}. It says: “For very good thinking.” Sheridan shines in the afternoon sun, without one speck of mud on him. Not even on his chin. Zzzt!',
];

export default {
  id: 'sheridan-slickscale-will-not-move',
  title: 'Sheridan Slickscale Will NOT Move (Zzzt! Ticket!)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'cumulative',
  touches: ['pile-up', 'grumpy-heart'],
  source: {
    tale: 'The Wasp and the Snake',
    origin: "Aesop's Fables (Townsend no. 167)",
  },
  blurb:
    'This is the snail, behind the snake, who will NOT move because his polish is drying, and here comes a goose, five ducklings and a plum cart… while a brand-new wasp warden writes ticket after ticket. Can {name} stop Sheridan from dunking his own shine just to get even?',
  lesson: 'Getting back at someone isn’t worth spoiling things for yourself.',
  artStyle:
    'Crisp cut-paper collage with gouache shading and little pencil scribbles, in cobble grey, moss green, beeswax gold and petal pink; every cumulative page adds the newest traveller to a queue that stretches further across the spread, so readers can count the line back to the snake. Pebblewick Lane is a curving cobbled lane whose stones glow faintly blue, with a striped awning of the Moon Market at the far end. Sheridan Slickscale is a very long green snake with a pale yellow belly and scales so polished they show white shine marks and tiny reflections; a folded yellow polishing cloth is always tied in a bow near his tail tip, and pink petal tickets stack on his head in a growing, wobbly tower. Zizzet Stripewick is a tiny round wasp with clear wings, a black-and-yellow striped peaked cap, a stubby notebook of pink rose petals and a very serious face. The queue: a small snail on a red scooter, a white goose pushing a wheelbarrow of purple turnips, five yellow ducklings in a wiggly line (the smallest hopping), and a hedgehog pulling a cart of round glow-plums that shine violet. Squelchmire Bog is brown and bubbly, edged with soft green moss. Funny, bright and tidy.',
  scenes: [
    'Morning on Pebblewick Lane: Sheridan polishing his long body with the cloth on his tail while the child watches, his scales reflecting the child’s face.',
    'Sheridan stretched across the whole lane; tiny Zizzet landing on his head and slapping on a pink petal ticket.',
    'A snail on a red scooter squeaking to a stop at Sheridan’s middle; a second ticket appears.',
    'The goose with a wheelbarrow of purple turnips joins the queue behind the snail.',
    'Five ducklings in a wiggly line behind the goose, the smallest hopping from foot to foot.',
    'The hedgehog with a cart of glowing violet plums at the back of a long queue that curves out of the page.',
    'A tall tower of pink tickets wobbling on Sheridan’s head as Zizzet circles his ears with her notebook; Sheridan hissing.',
    'Sheridan flicking his tongue and pointing his nose toward a signpost to Squelchmire Bog.',
    'Sheridan slithering off in a huff with Zizzet on his head still writing; the whole queue rattling after him.',
    'At the bubbly bog, Sheridan leaning over the GLOOP while the child runs up calling, “Wait!”',
    'The child pointing at Zizzet’s clear fluttering wings; a thought bubble shows a dry wasp and a very muddy snake.',
    'Sheridan frozen at the edge, looking from the mud to the wasp to his own gleaming tail.',
    'The queue crashing into a soft heap on the moss, turnips and glow-plums rolling; the ticket tower fluttering into the bog.',
    'Zizzet hanging her head beside Sheridan, both saying sorry; one dry ticket stuck on the goose’s bottom.',
    'Sheridan sunning himself on a flat rock beside the lane under Zizzet’s painted sign: SNAKE DRYING SPOT.',
    'The snail, goose, ducklings and hedgehog rolling happily past toward the Moon Market, waving and honking.',
    'Zizzet handing the child a pink ticket that says “For very good thinking”; Sheridan gleaming, mud-free.',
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
      ask: 'What should {name} say to cross Sheridan: “Please move over” or “Let’s count to ten”?',
      options: [
        {
          icon: '🐍',
          label: 'Please move over',
          line: '“Please move over a little,” says {name}. But Sheridan is far too cross to listen.',
        },
        {
          icon: '🔟',
          label: 'Let’s count to ten',
          line: '“Let’s count to ten,” says {name}. But Sheridan only gets to two.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} show Sheridan who will get muddy: point at Zizzet’s wings, or hold up the goose’s shiny spoon?',
      options: [
        {
          icon: '🪽',
          label: 'Point at her wings',
          line: '{name} points at Zizzet’s fluttering wings.',
        },
        {
          icon: '🥄',
          label: 'Hold up a spoon',
          line: '{name} holds up the goose’s spoon, and Sheridan sees his own shine in it.',
        },
      ],
    },
  ],
} satisfies StarterStory;
