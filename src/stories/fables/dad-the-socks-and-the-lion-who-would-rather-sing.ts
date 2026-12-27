import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Not sleepy, Dad!”',
  'Baa! The rug grows grass!',
  'ROAR! A lion!',
  '“Sore paw, Dad!”',
  'Pull… POP! Better!',
  'Sniff, sniff. Bye!',
  'Munch, munch, sheep!',
  '“The Big Roar!” Gulp.',
  'Hold hands, {name}.',
  'Big breath…',
  'Purr! Not a roar!',
  'Kind for kind.',
  'Rumble, lullaby…',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s bedtime. “I’m not sleepy, Dad,” says {name}. “Then let’s play a game,” says Dad. “We can be shepherds. That’s who takes care of sheep.”',
  'They use socks for the sheep. Then the rug turns into grass! The socks turn into real sheep! The game is real now!',
  'ROAR! Here comes a big lion! He’s hopping on three legs. “GO AWAY!” he roars. He’s very grumpy.',
  '“Dad, wait,” says {name}. “Look at his foot. There’s a big, pointy thorn in it! That’s why he’s so mad. It hurts!”',
  '“Hold still,” says Dad. One, two… POP! Dad pulls out the thorn. “Oh!” says the lion. “It doesn’t hurt anymore!”',
  'The lion sniffs them both. “You smell like socks,” he says. “I’ll remember that.” And he walks away.',
  'But where did the sheep go? Oh no! They’re in someone’s garden! They’re eating all the lettuce! Crunch, crunch!',
  'It’s the moose’s garden, and she’s mad. “Your sheep ate my lettuce! Here’s the rule. You have to stand here and hear the Big Roar!”',
  'Dad has to stand in the middle. All the animals come to watch. {name} holds Dad’s hand tight. “I’ll stay with you, Dad.”',
  'Who does the Big Roar? Here he comes! He opens his mouth… and it’s the lion they helped!',
  'The lion sniffs them. “I know you! You smell like socks!” He doesn’t roar. He purrs! “They helped me, so I won’t roar at them.”',
  'The moose smiles. “You were kind to him,” she says. “And now he’s kind to you. You can go home.”',
  '“I don’t like to roar,” says the lion. “I like to sing!” He sings a soft song. The grass turns back into a rug. The sheep turn back into socks.',
  '“When you’re kind to someone, it comes back to you,” says Dad. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Dad, I am not sleepy.” “Hmm. Then let’s play shepherds. You can be Chief Shepherd, {name}. These three socks are the sheep.”',
  '“Baa,” says Dad. “Dad, you are the shepherd!” The rug grows grass. The ceiling fills with stars. The socks are real, woolly sheep!',
  'ROAR! A huge lion with a curly mane hops toward them on three legs. “GO AWAY! Nobody understands a lion!” “Happy to!” says Dad.',
  '“Dad, wait,” whispers {name}. “Look. There is a purple prickle in that paw.” “It is NOT a prickle,” says the lion. “It is a decoration.”',
  '“Hold still, Your Roarship,” says Dad. “On three. One, two…” POP! The prickle is out. “OWWW… oh. Oh! That is much better.”',
  'The lion sniffs them carefully. “Lions owe nobody anything. But I will remember your smell. Toothpaste. And socks.” Then off he pads.',
  '“Dad, where are the sheep?” They find them in a garden of glowing moon-lettuces, munching away. Crunch, crunch, crunch.',
  'A tall moose with a lantern on her antlers marches up. “Your sheep ate my lettuces. Rule nine: the shepherd must face the Big Roar.”',
  'Dad stands in the middle of the ring. Owls and hedgehogs watch. {name} holds Dad’s hand. “I am staying right here.” “Thanks, Chief.”',
  'In comes the Roar Champion, fluffing his mane. He takes the biggest breath in the hills… and it is the lion with the sore paw!',
  'He sniffs. “Toothpaste… and socks?” Instead of roaring, he purrs and rolls over. “These two helped me when nobody else would.”',
  'The moose smiles. “A kindness for a kindness. Rule nine can have a night off.” The lion says he would rather sing than roar anyway.',
  'So the lion sings a low, rumbly lullaby. The sheep yawn. Slowly, the hills turn back into a rug, and the sheep turn back into socks.',
  '“Kindness comes back round, you know,” says Dad, tucking in the blanket. “Like a lion with a better paw,” says {name}. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“Dad, I am not sleepy.” “Not even a bit?” “Not even a bit.” “Hmm. Then let’s play shepherds. You can be Chief Shepherd, {name}. These three socks are the sheep: Stripy, Spotty and Holey.”',
  '“Baa,” says Dad. “Dad, you are the shepherd, not a sheep!” Then the rug starts growing grass. The ceiling fills with stars. And the socks are real, woolly sheep. “Did you do that?” “I think the pretend did.”',
  'ROAR! A huge lion with a mane like a giant curly wig comes hopping toward them on three legs. “GO AWAY! Nobody understands a lion!” “Happy to go away!” says Dad.',
  '“Dad, wait,” whispers {name}. “Look. There is a purple prickle in that paw.” The lion sniffs. “It is NOT a prickle. It is a decoration.” It has been there for three whole days.',
  '“Hold still, Your Roarship,” says Dad. “On three. One… two…” POP! The prickle is out. “OWWW… oh. Oh! That is much better.” The lion wiggles his toes and tries hard not to smile.',
  'The lion sniffs them both carefully. “Lions owe nobody anything, of course. But I will remember your smell. Toothpaste. And socks.” Then off he pads into the dark, on all four paws.',
  '“Dad, where are the sheep?” They follow the munching sound to a garden of glowing moon-lettuces. Stripy, Spotty and Holey are crunching away. Holey has a lettuce leaf stuck on his nose.',
  'A tall moose with a lantern dangling from her antlers marches up, holding a rule book. “Your sheep ate my lettuces. Rule nine: the shepherd must face the Big Roar.” “How big is it?” asks Dad.',
  'Dad stands in the middle of a grassy ring. Owls, rabbits and hedgehogs watch from the edge. {name} holds Dad’s hand tight. “I am staying right here.” “Thanks, Chief,” says Dad.',
  'In comes the Roar Champion, fluffing his enormous mane. He puffs out his chest. He takes the biggest breath in all the hills… and it is the lion with the sore paw!',
  'He stops. He sniffs. “Toothpaste… and socks?” Instead of roaring, he purrs like a motorbike and rolls over to show his paw. “These two helped me when nobody else would.”',
  'The moose closes her rule book and smiles. “A kindness for a kindness. Rule nine can have a night off.” The lion clears his throat. “Truly? I would rather sing than roar.”',
  'So the lion sings a low, rumbly lullaby. The sheep yawn. The owls yawn. Slowly, the hills turn back into a rug, and Stripy, Spotty and Holey turn back into socks.',
  '“Kindness comes back round, you know,” says Dad, tucking in the blanket. “Like a lion with a better paw,” says {name}. “Exactly. Goodnight, Chief Shepherd.” Somewhere, something rumbles a lullaby.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“Dad, I am not sleepy.” “Not even a teeny bit?” “Not even a teeny bit.” “Hmm. Then let’s play shepherds. You can be Chief Shepherd, {name}. I will be Assistant. These three socks are the sheep: Stripy, Spotty and Holey.”',
  '“Baa,” says Dad. “Dad, you are the shepherd, not a sheep!” Then the rug starts growing grass. The ceiling fills with stars. And the socks are real, woolly, wriggly sheep. “Did you do that?” “I think the pretend did.”',
  'ROAR! A huge lion with a mane like a giant curly wig comes hopping toward them on three legs. “GO AWAY! Nobody understands a lion!” “Happy to go away!” says Dad, already tiptoeing backwards.',
  '“Dad, wait,” whispers {name}. “Look. There is a purple prickle in that paw.” The lion sniffs. “It is NOT a prickle. It is a decoration.” It has been there three whole days, because he was too proud to ask.',
  '“Hold still, Your Roarship,” says Dad. “On three. One… two…” POP! The prickle is out. “OWWW… oh. Oh! That is much better.” The lion wiggles all his toes and tries very hard not to smile.',
  'The lion sniffs them both carefully, nose to toes. “Lions owe nobody anything, of course. But I will remember your smell. Toothpaste. And socks.” Then off he pads into the dark, proudly, on all four paws.',
  '“Dad, where are the sheep?” They follow the munching sound to a garden of glowing moon-lettuces. Stripy, Spotty and Holey are crunching away happily. Holey has a lettuce leaf stuck right on his nose.',
  'A tall moose with a lantern dangling from her antlers marches up, holding a rule book. “Your sheep ate my lettuces. Rule nine: the shepherd must face the Big Roar.” Dad gulps. “How big is the Big Roar?”',
  'Dad stands in the middle of a grassy ring under the moon, smoothing his hair flat. Owls, rabbits and hedgehogs watch from the edge. {name} holds Dad’s hand tight. “I am staying right here.” “Thanks, Chief.”',
  'In comes the Roar Champion, fluffing his enormous mane. He puffs out his chest. He opens his jaws. He takes the biggest breath in all the hills… and it is the lion with the sore paw!',
  'He stops mid-breath. He sniffs. “Toothpaste… and socks?” Instead of roaring, he purrs like a motorbike and rolls over to show his paw. “These two helped me when nobody else would. I will not roar at them.”',
  'The moose closes her rule book and smiles. “A kindness for a kindness. Rule nine can have a night off.” The sheep help replant the lettuces. The lion coughs. “Truly? I would much rather sing than roar.”',
  'So the lion sings a low, rumbly lullaby, like a cat the size of a sofa. The sheep yawn. The owls yawn. Slowly, the hills turn back into a rug, and Stripy, Spotty and Holey turn back into socks.',
  '“Kindness comes back round, you know,” says Dad, tucking in the blanket. “Like a lion with a better paw,” says {name}. “Exactly. Goodnight, Chief Shepherd.” Outside the window, something rumbles a lullaby.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '“Dad, I am not sleepy.” “Not even a teeny bit?” “Not even a teeny bit.” “Hmm. Then let’s play shepherds. You can be Chief Shepherd, {name}. I will be Assistant Shepherd. These three socks are the sheep: Stripy, Spotty and Holey.”',
  '“Baa,” says Dad. “Dad, you are the shepherd, not a sheep!” Then the rug starts growing grass. The ceiling fills with stars. And the socks are real, woolly, wriggly sheep on the Bramblemoon Hills. “Did you do that?” “I think the pretend did.”',
  'ROAR! A huge lion with a mane like a giant curly wig comes hopping toward them on three legs. “GO AWAY! Nobody understands a lion! Nobody!” “Happy to go away!” says Dad, already tiptoeing backwards.',
  '“Dad, wait,” whispers {name}. “Look. There is a purple prickle in that paw.” The lion sniffs grandly. “It is NOT a prickle. It is a decoration.” It has been there three whole days, because Montague Grumblesnout was too proud to ask anyone.',
  '“Hold still, Your Roarship,” says Dad. “On three. One… two…” POP! The prickle is out. “OWWW… oh. Oh! That is much, much better.” Montague wiggles all his toes and tries very hard not to smile.',
  'Montague sniffs them both carefully, nose to toes. “Lions owe nobody anything, of course. But I shall remember your smell. Toothpaste. And socks.” Then off he pads into the dark, very proudly, on all four paws.',
  '“Dad, where are the sheep?” They follow the munching sound to a garden of glowing moon-lettuces. Stripy, Spotty and Holey are crunching away happily. Holey has a lettuce leaf stuck right on the end of his nose.',
  'A tall moose with a lantern dangling from her antlers marches up, holding a very thick rule book. “Your sheep ate my lettuces. Rule nine: the shepherd must face the Big Roar.” Dad gulps. “And how big is the Big Roar?”',
  'Dad stands in the middle of a grassy ring under the moon, smoothing his hair flat, just in case. Owls, rabbits and hedgehogs watch from the edge. {name} holds Dad’s hand tight. “I am staying right here.” “Thanks, Chief.”',
  'In comes the Roar Champion, fluffing his enormous curly mane. He puffs out his chest. He opens his jaws wide. He takes the biggest breath in all the Bramblemoon Hills… and it is Montague, the lion with the sore paw!',
  'He stops mid-breath. He sniffs. “Toothpaste… and socks?” Instead of roaring, he purrs like a motorbike and rolls over to show his healed paw. “These two helped me when nobody else would. I will not roar at them.”',
  'The moose closes her rule book and smiles. “A kindness for a kindness. Rule nine can have a night off.” The sheep help replant every lettuce. Montague coughs. “Truthfully? I would much rather sing than roar.”',
  'So Montague sings a low, rumbly lullaby, like a cat the size of a sofa. The sheep yawn. The owls yawn. The moose yawns. Slowly, the hills turn back into a rug, and Stripy, Spotty and Holey turn back into socks.',
  '“Kindness comes back round, you know,” says Dad, tucking in the blanket. “Like a lion with a better paw,” says {name}. “Exactly. Goodnight, Chief Shepherd.” Outside the window, very softly, something rumbles a lullaby.',
];

export default {
  id: 'dad-the-socks-and-the-lion-who-would-rather-sing',
  title: 'Dad, the Socks and the Lion Who Would Rather Sing',
  mood: 'bedtime',
  genre: 'fablesKindness',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'grumpy-heart', 'kind-heroes'],
  source: { tale: 'The Lion and the Shepherd', origin: "Aesop's Fables (Townsend no. 297)" },
  blurb:
    'A game of shepherds with three socks turns into real moonlit hills, a very proud lion with a “decoration” stuck in his paw, and a moose with a rule book. Dad has to face the Big Roar, and {name} holds his hand.',
  lesson: 'Be kind, even to someone grumpy; kindness has a way of coming back to you.',
  artStyle:
    'Cosy soft-pastel and colored-pencil art on warm toned paper, with fuzzy edges and gentle lamplight glow, like a beloved family bedtime book. It begins in a real child’s bedroom with a striped rug, a bedside lamp and three odd socks, then melts into the Bramblemoon Hills: soft blue-green moonlit slopes, a low silver moon, a garden of moon-lettuces that glow pale green, and a grassy ring with owls, rabbits and hedgehogs watching from the edge. Dad is a tall, friendly grown-up in stripy pyjamas and a cardigan, hair sticking up, playing along with great seriousness. The child wears pyjamas with a tea towel as a shepherd’s cloak and carries a toy crook. The three sheep are small, round and woolly with sock patterns still on their fleece: Stripy (red and white stripes), Spotty (blue spots) and Holey (grey with a hole showing a pink knee). Montague Grumblesnout is a big old lion with a dramatic, enormous curly mane like a giant wig, bushy eyebrows and a long tufted tail; a purple thistle prickle sticks out of his front paw at first. The moose is tall and gentle with a little brass lantern hanging from her antlers and a fat rule book under one arm. Night blues and violets with lamp-gold and soft green, getting darker and dreamier toward the end.',
  scenes: [
    'A cosy bedroom at bedtime: the child, wide awake on the bed, and Dad in a cardigan holding up three odd socks.',
    'Dad on all fours going Baa; the rug sprouting grass, the ceiling turning starry, the socks becoming three woolly sheep.',
    'Moonlit hills: Montague the lion with a huge curly mane hopping on three legs and roaring; Dad backing away.',
    'The child pointing at a purple prickle in the lion’s held-up paw; Montague turning his nose up.',
    'Dad gently pulling the prickle out with a POP while the child holds the lion’s paw; Montague’s face going from OWWW to relief.',
    'Montague sniffing Dad and the child from nose to toes, then padding off proudly into the dark.',
    'A garden of glowing moon-lettuces; the three sheep munching, Holey with a lettuce leaf stuck on his nose.',
    'A tall moose with a lantern on her antlers and a fat rule book, pointing at rule nine; Dad gulping.',
    'Dad in the middle of a grassy ring under the moon, smoothing his hair; the child holding his hand; owls and hedgehogs watching.',
    'The Roar Champion bursting in, chest puffed, jaws open, taking a giant breath; it is Montague.',
    'Montague rolled over, purring, showing his healed paw; the crowd of small animals amazed.',
    'The moose closing her rule book and smiling; the sheep replanting lettuces; Montague looking shy.',
    'Montague singing a rumbly lullaby; yawning sheep, owls and moose; the hills fading back into the bedroom rug and socks.',
    'Dad tucking the child into bed; three socks on the floor and a tiny purple prickle on the windowsill; a hint of a curly mane outside the window.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'How should {name} help with the sore paw: hold it gently, or sing a calm song?',
      options: [
        {
          icon: '🐾',
          label: 'Hold the paw',
          line: '{name} holds the big paw very gently. It is as soft as a cushion.',
        },
        {
          icon: '🎶',
          label: 'Sing a calm song',
          line: '{name} sings a soft, calm song. The lion’s ears stop twitching.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} say to the moose: “We are sorry,” or “We can help fix your garden”?',
      options: [
        {
          icon: '💐',
          label: 'We are sorry',
          line: '“We are very sorry,” says {name}. The moose nods. “Thank you. But rules are rules.”',
        },
        {
          icon: '🌱',
          label: 'We can fix it',
          line: '“We can help fix your garden,” says {name}. The moose nods. “Thank you. But rules are rules.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
