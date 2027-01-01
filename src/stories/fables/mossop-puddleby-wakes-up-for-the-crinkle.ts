import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, {name}. Clang, clang!',
  'Mossop flops. Zzz.',
  'CLANG! BONG! Zzz.',
  'Crinkle… Ping! Awake!',
  '“Work first, Mossop.”',
  'Knock, knock. Little Moon!',
  'Round Moon. Too tight!',
  'Thin Moon. Too loose!',
  '{name} says, “Rings!”',
  'Crinkle… Mossop sits. PHOO!',
  'Clink, clink, PHOO!',
  'It fits! Ring-a-ling!',
  'Buns for helpers. Yum.',
  'Sleep tight, Moon. Sleep tight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, you came to help tonight! Grizel is a walrus. She makes pots out of metal. She hits it with a hammer. CLANG!',
  'Here’s her dog, Mossop. He’s big and heavy. He loves to flop down and sleep all day!',
  'CLANG goes the hammer. BONG goes the bell. It’s so loud! But Mossop doesn’t wake up. He just snores.',
  'Then Grizel opens the paper bag with their supper in it. Crinkle! It’s so quiet. But Mossop wakes up! “Buns?”',
  '“You don’t wake up for a CLANG,” says Grizel. “But you wake up for a crinkle! Buns are for dogs who help.”',
  'Knock, knock! It’s the Moon! She’s very thin tonight, and she’s cold. “Can you make me a silver nightgown?” she asks.',
  'So Grizel makes a thin one. But the Moon grows! A week later, she’s big and round. Pop! Now it’s too tight.',
  'So Grizel makes a big one. But the next week, the Moon is thin again! The nightgown falls right off.',
  '“The Moon keeps changing,” says {name}. “So her nightgown has to change too. Make it out of little rings!”',
  'That’s a lot of rings! They’ll need a very hot fire. {name} crinkles the bag, and Mossop wakes up. “Mossop, sit here, please.”',
  'Mossop sits on a big bag full of air. It blows on the fire. PHOO! Now it’s hot, so they can make rings. Clink!',
  'When the Moon is big, they put more rings on. When she’s thin, they take some off. It fits!',
  'Crinkle! Mossop is awake already. He gets the first bun, because he helped! He gives half of it to {name}.',
  'The Moon goes back up in her new nightgown. Mossop flops down. Goodnight, Mossop. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'You came to help tonight, {name}, at the copper shop on Lanternhook Lane, where the sky begins. Grizel Clinkerton the walrus works here.',
  'Grizel gives every pot a name. And here is Mossop Puddleby, her square, heavy dog, who loves flopping more than anything.',
  'CLANG goes the hammer on Clangelina the kettle. BONG goes the big gong. Mossop just snores, paws in the air.',
  'Then Grizel opens the paper supper bag, very gently. Crinkle! Mossop’s eyes ping open. “Is it buns? It’s buns!”',
  '“A clang can’t wake you, Mossop, but a crinkle can,” sighs Grizel. “Buns are for paws that help.” Mossop sulks.',
  'Knock, knock! It’s the little Moon, thin as a fingernail and shivering. “Please, could you make me a silver nightgown?”',
  'Grizel hammers a slim silver gown. One week later, the Moon comes back round as a plate. Pop! Too tight!',
  'So Grizel makes a big round gown. But the next week, the Moon is thin again, and it slides right off.',
  '{name} notices something. “The Moon changes every night. So the gown has to change too! Make it from little rings.”',
  'That means a thousand rings, and a fire hot as toast. {name} crinkles the supper bag. Mossop wakes. “Sit there, please.”',
  'Mossop sits on the big leather bellows. PHOO! He stands up. He sits down. PHOO! The fire roars, and the rings go clink.',
  'Round night? Add some rings. Thin night? Take some off. The gown fits the Moon every single night. Ring-a-ling!',
  'Crinkle! Mossop is already awake. The very first bun goes to the dog who helped, and half of it goes to {name}.',
  'Up floats the Moon in her ringing gown. Mossop flops, paws up. And you, {name}, sleep tight and warm.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Come close, {name}. Tonight you are helping at the little copper shop on Lanternhook Lane, right where the sky begins. Here lives Grizel Clinkerton, a big, gentle walrus with a copper thimble on each tusk.',
  'Grizel gives every pot she makes a name. And here, by the warm fire, is Mossop Puddleby, her square, heavy dog. Mossop loves flopping. He flops on rugs, on stairs, and once on a cake.',
  'CLANG goes the hammer on Clangelina the kettle. BONG goes Big Bartram the gong. Grizel works and works. Mossop just snores, all four paws in the air like an upside-down table.',
  'Then, very quietly, Grizel opens the paper supper bag. Crinkle. Mossop’s eyes ping open. His nose wiggles. “Is that buns? Those are buns! Hello, buns!”',
  '“Oh, Mossop,” sighs Grizel. “A hundred clangs can’t wake you, but one little crinkle can. Buns are for paws that help.” Mossop flops down again, sulking.',
  'Knock, knock! At the door stands the little Moon, thin as a fingernail and shivering. “Please,” she whispers, “could you make me a silver nightgown? The sky is chilly.”',
  'So Grizel hammers a slim silver gown, while Mossop snores. It fits perfectly! But one week later, the Moon comes back as round as a dinner plate. Pop! Far too tight!',
  'So Grizel hammers a big round gown. But the next week, the Moon is thin again, and the round gown slides right off and lands on Mossop’s head. Silver tears fall.',
  'You notice something, {name}. “The Moon changes every night,” you say. “So her gown must change too. Make it out of little rings we can add or take away!”',
  'That means a thousand rings, and a fire as hot as toast. Mossop is snoring. So {name} crinkles the supper bag. Ping! “Sit right there, please,” says Grizel.',
  'There is the big leather bellows. Mossop sits on it. PHOO! He stands up. He sits down. PHOO! His favorite thing in the world is now a job. The fire roars.',
  'On round nights, the Moon adds rings. On thin nights, she takes some off. The gown fits her every single night, and it rings like tiny bells. Ring-a-ling!',
  'Crinkle! This time Mossop is already awake. The very first bun goes to the dog who helped. Half of it goes to {name}. “Shared work,” says Grizel, “makes the sweetest supper.”',
  'Up, up floats the Moon in her ringing gown. Grizel tucks Clangelina the kettle in. Mossop flops, paws up, and snores. And you, {name}, brave helper, sleep tight and warm.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Come close, {name}. Tonight you are helping at the little copper shop on Lanternhook Lane, right where the sky begins. Here lives Grizel Clinkerton, a big, gentle walrus with a copper thimble on each tusk and soot on her whiskers.',
  'Grizel gives every pot she makes a name, and says goodnight to each one. And here, by the warm fire, is Mossop Puddleby, her square, heavy dog. Mossop loves flopping. He flops on rugs, on stairs, and once on a birthday cake.',
  'CLANG goes the hammer on Clangelina the kettle. BONG goes Big Bartram the gong. Grizel works and works until her flippers ache. Mossop just snores, all four paws in the air like an upside-down table.',
  'Then, very quietly, Grizel opens the paper supper bag. Crinkle. One eye pings open. Then the other. Mossop’s nose wiggles like a rabbit’s. “Is that buns? Those are buns! Hello, warm cinnamon buns!”',
  '“Oh, Mossop,” sighs Grizel. “A hundred clangs can’t wake you, but one little crinkle can. You sleep through all the work and wake up for the treat. Buns are for paws that help.” Mossop flops, sulking.',
  'Knock, knock! At the door stands the little Moon, thin as a fingernail and shivering. “Please,” she whispers, “could you make me a silver nightgown? The sky gets very chilly up there at night.”',
  'So Grizel hammers a slim silver gown, while Mossop snores. It fits perfectly, and the Moon twirls! But one week later, she comes back as round as a dinner plate. Pop! The gown is far too tight!',
  'So Grizel hammers a big round gown. But the next week, the Moon is thin again, and the round gown slides right off and lands on Mossop’s head like a bucket. Little silver tears fall on the floor.',
  'You notice something, {name}. “The Moon changes every night,” you say. “Thin, then round, then thin. So her gown must change too. Make it out of little rings that we can add or take away!”',
  'That means a thousand rings, and a fire as hot as toast. Grizel can’t do it alone. Mossop is snoring. So {name} gently crinkles the supper bag. Ping! “Sit right there, please,” says Grizel, pointing.',
  'There sits the big leather bellows. Mossop flops onto it. PHOO! He stands up. He flops down. PHOO! His very favorite thing in the whole world is now a real job. The fire roars, and the rings go clink.',
  'On round nights, the Moon adds rings. On thin nights, she takes some off and keeps them in her pocket. The gown fits her every single night, and it rings like a hundred tiny bells. Ring-a-ling!',
  'Crinkle! This time Mossop is already wide awake, and sooty from nose to tail. The very first bun goes to the dog who helped. Half of it goes to {name}. “Shared work,” says Grizel, “makes the sweetest supper.”',
  'Up, up floats the Moon in her ringing gown, over the roofs. Grizel says goodnight to Clangelina the kettle. Mossop flops, paws up, and snores. And you, {name}, brave helper, sleep tight and warm.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Come close, {name}. Tonight you are helping at the little copper shop on Lanternhook Lane, right at the edge where the sky begins. Here lives Grizel Clinkerton, a big, gentle walrus with a copper thimble on each tusk and a smudge of soot on her whiskers.',
  'Grizel gives every pot she makes a name, and says goodnight to each one before bed. And here, by the warm fire, is Mossop Puddleby, her square, heavy dog. Mossop loves flopping. He flops on rugs, on stairs, on visitors, and once on a birthday cake.',
  'CLANG goes the hammer on Clangelina the kettle. BONG goes Big Bartram the gong, being tested. Grizel works and works until her flippers ache and her thimbles glow. Mossop just snores, all four paws in the air like an upside-down kitchen table.',
  'Then, very quietly, Grizel opens the paper supper bag. Crinkle. One of Mossop’s eyes pings open. Then the other. His nose wiggles like a rabbit’s. “Is that buns? Those are buns! Hello, warm cinnamon buns! Hello, my darlings!”',
  '“Oh, Mossop,” sighs Grizel. “A hundred clangs can’t wake you, but one little crinkle can. You sleep through all the work and wake up just in time for the treat. Buns are for paws that help.” Mossop flops down, sulking magnificently.',
  'Knock, knock! At the door stands the little Moon, thin as a fingernail and shivering in the draft. “Please,” she whispers, “could you make me a silver nightgown? The sky gets very chilly up there, and everyone else has a cloud.”',
  'So Grizel hammers a slim silver gown, while Mossop snores. It fits perfectly, and the Moon twirls across the ceiling! But one week later, she comes back as round as a dinner plate. Pop! Pinch! The slim gown is far too tight!',
  'So Grizel hammers a big round gown. But the very next week, the Moon is thin again, and the round gown slides right off and lands on Mossop’s head like a shiny bucket. Little silver tears fall on the floor and roll away.',
  'You notice something, {name}. “The Moon changes every single night,” you say. “Thin, then round, then thin again. So her gown has to change too. Make it out of little rings that we can add on or take away!”',
  'That means a thousand rings, and a fire as hot as toast. Grizel can’t possibly do it alone. Mossop is snoring. So {name} gently crinkles the supper bag. Ping! Up pops Mossop. “Sit right there, please,” says Grizel, pointing.',
  'There sits the big leather bellows, which pumps air into the fire. Mossop flops onto it. PHOO! He stands up. He flops down. PHOO! His very favorite thing in the whole world has become a real, important job. The fire roars, and the rings go clink.',
  'On round nights, the Moon adds rings. On thin nights, she takes some off and keeps them in her pocket for later. The gown fits her every single night, whatever her shape, and it rings like a hundred tiny bells. Ring-a-ling!',
  'Crinkle! This time Mossop is already wide awake, and sooty from his nose to his tail. The very first bun goes to the dog who helped. Half of it goes to {name}. “Shared work,” says Grizel, smiling, “always makes the sweetest supper.”',
  'Up, up floats the Moon in her ringing gown, over the sleepy roofs. Grizel says goodnight to Clangelina the kettle and Big Bartram the gong. Mossop flops, paws up, and snores. And you, {name}, brave helper, sleep tight and warm.',
];

export default {
  id: 'mossop-puddleby-wakes-up-for-the-crinkle',
  title: 'Mossop Puddleby Wakes Up for the Crinkle',
  mood: 'bedtime',
  genre: 'fablesEffort',
  voice: 'tender-lyrical',
  touches: ['grumpy-heart', 'oops-to-wow', 'slow-down'],
  source: { tale: 'The Brazier and His Dog', origin: 'Aesop’s Fables (Townsend no. 313)' },
  blurb:
    'Mossop the dog snores through a hundred clangs but wakes for one crinkle of the supper bag. Then the Moon needs a nightgown that fits every night, and {name} has a ring-a-ling idea.',
  lesson: 'If you want to share the treat, help with the work too.',
  artStyle:
    'Warm ink and wash on rough cream paper, glowing coppers, ember oranges and deep night blues, with soft speckled stars and a cozy, lamplit hush. The copper shop on Lanternhook Lane is a round brick workshop at the very edge of the sky, its shelves crowded with kettles and pots that have tiny name tags. Grizel Clinkerton is a big, gentle grey-brown walrus in a patched leather apron, a copper thimble on the tip of each tusk and a smudge of soot on her whiskers. Mossop Puddleby is a square, heavy, biscuit-colored dog with short legs and a black patch on his rump, who sleeps flat on his back with all four paws in the air. The little Moon is a pale, round-cheeked girl-moon with a sleepy face, sometimes a thin crescent, sometimes a full circle; her final gown is a shimmering skirt of tiny silver rings. Clangelina the kettle and Big Bartram the gong appear on most pages.',
  scenes: [
    'Night on Lanternhook Lane at the edge of the sky: the child arriving at a glowing copper shop; Grizel the walrus waving a hammer, thimbles on her tusks.',
    'Inside: shelves of pots with name tags; Mossop the square dog flopped on a rug, and a small framed picture on the wall of Mossop flopped on a birthday cake.',
    'Grizel hammering Clangelina the kettle and striking Big Bartram the gong; Mossop asleep on his back, paws up like an upside-down table, unbothered.',
    'Grizel opening a paper supper bag with one claw; Mossop’s eyes pinging open, nose wiggling, cinnamon buns peeking out.',
    'Grizel holding the bag up high, kindly but firmly; Mossop flopped in a grand sulk with his chin on the floor.',
    'The little thin crescent Moon at the door, shivering; Mossop snoring in the background.',
    'A week later: the round full Moon squeezed into the slim silver gown, a button pinging off; Grizel wincing.',
    'The thin Moon again, the big round gown sliding off and landing on Mossop’s head like a bucket; tiny silver tears rolling across the floor.',
    'The child holding up a small silver ring, eyes bright with the idea; Grizel and the Moon leaning in.',
    'The child crinkling the supper bag behind Mossop’s ear; Mossop pinging awake; Grizel pointing at the big leather bellows.',
    'Mossop flopping onto the bellows, PHOO, the fire roaring; the child linking rings into a long silver chain; Grizel hammering.',
    'A little row of Moon shapes, thin to round to thin, each wearing the ring gown with more or fewer rings; rings jingling in her pocket.',
    'Supper by the fire: sooty Mossop getting the first bun and sharing half with the child; Grizel smiling.',
    'The Moon floating up over the sleepy roofs in her ringing gown; Mossop asleep paws-up; the child tucked in, warm, with a cinnamon crumb on the pillow.',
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
      ask: 'What should {name} give the shivery little Moon while she waits: a warm mug of cocoa, or a cozy blanket?',
      options: [
        {
          icon: '☕',
          label: 'Warm cocoa',
          line: '{name} gives the Moon a warm mug of cocoa, and she glows a little brighter.',
        },
        {
          icon: '🧣',
          label: 'A cozy blanket',
          line: '{name} wraps the Moon in a cozy blanket, and she glows a little brighter.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Grizel names everything. What should {name} call the very first silver ring: Shimmerkin or Big Bobbles?',
      options: [
        {
          icon: '✨',
          label: 'Shimmerkin',
          line: '“This first ring is called Shimmerkin,” says {name}.',
        },
        {
          icon: '💍',
          label: 'Big Bobbles',
          line: '“This first ring is called Big Bobbles,” says {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
