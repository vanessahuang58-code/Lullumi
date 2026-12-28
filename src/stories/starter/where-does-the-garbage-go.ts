import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Honk-honk, hiss! Hi, Hilda!',
  'Oh no! Hector’s keys?',
  'Stop one! Belts!',
  'CLANK! Cans… and keys!',
  'No bags here, please!',
  'Boxes go squash.',
  'Stop two! Bottles!',
  'Bottles into coats!',
  'Old can? New can!',
  'Glass gets hot. Glow!',
  'Stop three! A big hole!',
  'Stop four! Peels!',
  'Worms munch. Warm!',
  'Worm poop! Really? Really!',
  'New soil!',
  '{name} sorts!',
  'Box? No, spaceship!',
  'Honk-honk, hiss! Jingle!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Honk-honk, hiss! Here comes Hilda, the garbage truck! “Where does all the garbage go?” asks {name}. “Come with me, and I’ll show you!” says Hilda.',
  'Hector drives the truck. He looks in his pockets. “Where are my house keys?” he says. He can’t find them!',
  'First, they go to a place where everything gets sorted. The cans, the paper and the bottles ride on long moving belts.',
  'There’s a giant magnet here. Metal sticks to it! CLANK! It picks up all the cans. And look! It has Hector’s keys too!',
  'People help here too. They wear thick gloves. They take out things that don’t belong. “Oh no, a plastic bag!” says a worker. Bags get stuck in the machines.',
  'The paper goes a different way. A machine squishes it into big blocks. It will be made into new boxes!',
  'Next, they see what happens to the plastic bottles. They get washed. Then they get cut into tiny pieces.',
  'The tiny pieces get hot, and they melt. They get pulled into soft thread. You can make a warm jacket out of it!',
  'What about the cans? They get so hot that the metal melts, like ice cream! Then it’s made into new cans. A can can be a can again and again!',
  'Glass bottles get smashed into little bits. Crash! Then the bits get hot and melt. They glow orange! Now they can be made into a new bottle or a new jar.',
  'But some garbage can’t be made into new things. It goes to a landfill. That’s a big, big hole. Trucks put dirt on top. The garbage stays there for a very long time.',
  'Next, they see a big pile of old food and leaves. There are banana peels and apple cores in it!',
  'Worms live in the pile. They eat and eat and eat! The pile gets so warm that steam comes out of it.',
  'What do worms do after they eat? They poop! {name} laughs. But worm poop is good for plants. It helps them grow big and strong!',
  'After a few months, all the old food is gone. Now it’s dark, soft soil. That’s dirt. It helps new plants grow!',
  'Now {name} is home and knows what to do! Cans go in the blue bin. Peels go in the green bin. The rest goes in the trash.',
  '{name} picks up a big box. Should it go in the bin? Wait! It can be a spaceship first! And an empty jar can hold pencils. You can use things again.',
  'Honk-honk, hiss! Hilda comes back the next week. Hector waves. Now he keeps his keys on a string, so he won’t lose them!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Thursday morning. HONK-HONK, HISS! Hilda the garbage truck stops outside. “Where does the garbage go?” asks {name}. Hilda winks. “Follow me!”',
  '{name} rides up front with Hector the driver. Squish goes the packer. Hector pats every pocket. “Now where are my house keys?”',
  'STOP ONE: the sorting place. Cans, paper and bottles tumble onto moving belts, like a rattly river. Everything has to go with its own kind.',
  'CLANK! Magda the magnet crane swings over. Her giant magnet pulls out the steel cans, and dangling from it… Hector’s keys! “So THAT’s where they went!”',
  'People work here too, in thick gloves. They watch the belt and quickly pull out things that don’t belong. “Another plastic bag!” says a worker. “Those get wound around the wheels and stop the machines.”',
  'Paper and cardboard roll the other way. A machine squashes them into big square bundles called bales, ready to be turned into new boxes.',
  'STOP TWO: the recycling plant, where old things become new things. Plastic bottles get washed, then chopped into tiny flakes, like crunchy confetti.',
  'The flakes melt, and a machine stretches them into soft thread, for making clothes. “My fleece jacket used to be bottles!” says Hector. Wow!',
  'What about the cans? They go into a very, very hot oven, until the metal melts like ice cream. Then it’s made into brand-new cans. And that can happen again and again and again!',
  'Glass bottles get smashed into little pieces. CRASH! Then the pieces melt in a hot oven until they glow orange, like thick honey. A machine blows them full of air, and they turn into new bottles!',
  'STOP THREE: the landfill. This is where the rest of the garbage goes, the things nobody can recycle. It’s a giant hole with a strong lining. Machines squash the garbage flat and cover it with dirt. It stays there for years and years.',
  'STOP FOUR: the compost hill, a giant pile of old food and leaves. Muddle the turner digs through banana peels, apple cores and crunchy leaves.',
  'Worms and teeny tiny living things munch and munch. The pile gets so warm it steams in the cold air!',
  '“Want to know a secret?” says Hector. “After worms eat, they poop. And worm poop is one of the best plant foods in the world!” {name} laughs so hard that Hilda honks.',
  'A few months later, all the peels are gone. In their place is dark, crumbly soil, full of good food for growing plants.',
  'Back home, {name} sorts like a pro. Cans and bottles go in the blue bin. Peels go in the green bin. The rest is trash.',
  'Then {name} stops with a big box in both hands. Does it have to go yet? Not if it’s a spaceship first! An empty jar can hold pencils, too. The best garbage is garbage you never have to make.',
  'Next Thursday, HONK-HONK, HISS! Hilda honks extra loud for {name}. Hector waves, and his keys jingle on a string round his neck.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Thursday morning. HONK-HONK, HISS! Hilda the garbage truck stops outside {name}’s house, lights blinking. “Where does the garbage go?” asks {name}. Hilda winks a headlight. “Follow me!”',
  '{name} buckles in up front next to Hector the driver. Hilda’s big arm lifts the bin and tips it. SQUISH! Hector pats every pocket: a sock, a lollipop, a bus ticket. “Now where are my house keys?”',
  'STOP ONE: the sorting place. Cans, paper and bottles tumble onto long moving belts, clinking and rattling along like a noisy river.',
  'CLANK! Magda the magnet crane swings over the belt. Her giant magnet pulls out the steel cans, and dangling from the bottom… Hector’s keys! “So THAT’s where they went,” says Hector.',
  'People work here too, in thick gloves and orange vests. They watch the belt whiz by and pull out things that don’t belong. “Plastic bags are the worst,” a worker tells {name}. “They wind around the wheels, and then everything has to stop.”',
  'Paper and cardboard roll off another way. A huge machine squashes them into big square bales, tied up tight, ready to become new boxes.',
  'STOP TWO: the recycling plant. Here the plastic bottles get washed, scrubbed, and chopped into tiny flakes, like crunchy blue and clear confetti.',
  'The flakes are melted and stretched into soft, thin thread. “See my cozy fleece jacket?” says Hector. “It used to be bottles!” {name} pats it. Wow!',
  'What about the cans? They’re crushed and shredded and tipped into a furnace, a giant oven so hot that metal melts like ice cream. The melted metal is made into new cans. It can happen over and over, so a can can be a can can be a can. Try saying that fast!',
  'Glass bottles and jars get smashed into little pieces. CRASH! Then the pieces melt until they glow orange and stretch like honey. A machine drops a blob into a mold and puffs air into it, the way you’d blow up a balloon. {name} thinks about the pickle jar at home.',
  'STOP THREE: the landfill. This is where the rest goes, all the things that nobody can recycle. It’s a giant pit with a thick lining, so nothing dirty leaks out. Machines squash the garbage flat and cover it with soil. “So the less we throw away, the better,” says {name}. “Honk,” says Hilda.',
  'STOP FOUR: the compost hill. Muddle the turner rumbles through a mountain of banana peels, apple cores, eggshells and crunchy brown leaves.',
  'Worms, bugs and teeny tiny living things munch and munch. All that munching makes the pile so warm that it steams in the cold morning air!',
  '“Want to know a secret?” whispers Hector. “What goes into a worm must come out of a worm. And worm poop is some of the best plant food in the world!” {name} laughs so hard that Hilda honks. The worm just keeps munching.',
  'A few months later, the peels and cores are gone. In their place is dark, crumbly, earthy soil, ready to help gardens grow.',
  'Back home, {name} sorts like a pro. Cans and bottles: blue bin. Peels and cores: green bin. Everything else: the trash. Even the grown-ups ask for help.',
  'Then {name} stops, holding a big cardboard box. Does it have to go in the bin today? Not if it’s a spaceship first! An empty jar can be a pencil pot. Using things again is even better than recycling them. Blast off!',
  'Next Thursday, HONK-HONK, HISS! Hilda gives an extra-long honk outside {name}’s house. Hector waves, keys jingling on a bright string round his neck. And {name} honks right back.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Thursday morning. HONK-HONK, HISS! Hilda the garbage truck stops outside {name}’s house, orange lights blinking. “Where does the garbage go?” asks {name}. Hilda winks a big headlight. “Follow me and see!”',
  '{name} buckles in up front next to Hector the driver. Hilda’s big metal arm lifts the bin and tips it. SQUISH! Hector pats every pocket and finds a sock, a lollipop and a bus ticket. “Now where are my house keys?”',
  'STOP ONE: the sorting place, a building as big as a stadium. Cans, paper and bottles tumble onto long moving belts, clinking and rattling along like a noisy river.',
  'CLANK! Magda the magnet crane swings over the belt. Her giant magnet pulls out the steel cans, every single one, and dangling from the bottom… Hector’s keys! Magnets grab iron and steel, and that includes keys. “So THAT’s where they went!”',
  'People work here too, in thick gloves and orange vests. They watch the belt whiz by and pull out things that don’t belong: a shoe, a garden hose, a very old sandwich. “Plastic bags are the worst,” a worker tells {name}. “They wind around the wheels, and then everything has to stop.”',
  'Paper and cardboard roll off another way. A huge machine squashes them into big square bales, tied up tight with wire, ready to be made into new boxes and paper.',
  'STOP TWO: the recycling plant. Here the plastic bottles get washed, scrubbed, and chopped into tiny flakes, like crunchy blue and clear confetti. Lots of bottles make a big heap of flakes.',
  'The flakes are melted and stretched into soft, thin thread, and the thread is made into cloth. “See my cozy fleece jacket?” says Hector. “It used to be bottles!” {name} pats it. Wow!',
  'What about the cans? They’re crushed and shredded and tipped into a furnace, a giant oven so hot that metal melts like ice cream. The melted metal is made into new cans. A drink can could be back in the store, as a new can, in about two months. It can happen over and over, so a can can be a can can be a can. Try saying that fast!',
  'Glass bottles and jars get smashed into little pieces. CRASH! Then the pieces melt until they glow orange and stretch like honey. A machine drops a blob into a mold and puffs air into it, the way you’d blow up a balloon. When it cools, it’s a new bottle. {name} thinks about the pickle jar at home.',
  'STOP THREE: the landfill. This is where the rest goes, all the things that nobody can recycle. It’s a giant pit with a thick lining, so nothing dirty leaks out. Machines squash the garbage flat and cover it with soil. Some of it will stay there for hundreds of years. “So the less we throw away, the better,” says {name}. “Honk,” says Hilda.',
  'STOP FOUR: the compost hill. Muddle the turner rumbles slowly through a mountain of banana peels, apple cores, eggshells and crunchy brown leaves, mixing it all up.',
  'Worms, bugs and teeny tiny living things too small to see munch and munch. All that munching makes the pile so warm inside that it steams in the cold morning air!',
  '“Want to know a secret?” whispers Hector. “What goes into a worm must come out of a worm. And worm poop is some of the best plant food in the world!” Gardeners even buy it in bags. {name} laughs so hard that Hilda honks. The worm just keeps munching.',
  'A few months later, the peels and cores are gone. In their place is dark, crumbly, earthy-smelling soil, ready to go to farms and gardens to help new plants grow.',
  'Back home, {name} sorts like a pro. Cans and bottles: the blue bin. Peels and cores: the green bin. Everything else: the trash. Soon even the grown-ups are asking {name} for help.',
  'Then {name} stops, holding a big cardboard box. Does it have to go in the bin today? Not if it’s a spaceship first! An empty jar can be a pencil pot. An old shirt can be a cleaning cloth. Using things again is even better than recycling them. Blast off!',
  'Next Thursday, HONK-HONK, HISS! Hilda gives an extra-long honk outside {name}’s house. Hector waves, his keys jingling on a bright orange string round his neck. And from the front step, {name} honks right back.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Thursday morning. HONK-HONK, HISS! Hilda the garbage truck rolls up outside {name}’s house, orange lights blinking. “Where does the garbage go after this?” asks {name}. Hilda winks one big headlight. “Hop in. Follow me and see!”',
  '{name} buckles in up front next to Hector the driver. Hilda’s big metal arm lifts the bin and tips it upside down. SQUISH! Hector pats every pocket and finds a sock, a lollipop, a bus ticket and half a crayon. “Now where,” he groans, “are my house keys?”',
  'STOP ONE: the sorting place, a building as big as a stadium and twice as noisy. Cans, paper and bottles tumble onto long moving belts called conveyors, clinking and rattling along like a river of junk.',
  'CLANK! Magda the magnet crane swings over the belt. Her giant magnet pulls out the steel cans, every single one, and dangling from the bottom… Hector’s keys! Magnets grab metals like iron and steel, and that includes keys. “So THAT’s where they went!” says Hector.',
  'People work here too, in thick gloves and orange vests. They watch the belt whiz by and pull out things that don’t belong: a shoe, a garden hose, a very old sandwich. “Plastic bags are the worst,” a worker tells {name}. “They wind around the wheels, and then everything has to stop.” Hector looks at his feet to make sure he still has both shoes.',
  'Paper and cardboard roll off in another direction. A huge machine squashes them into big square bales, tied up tight with wire, ready to travel to a paper mill and be made into new boxes and paper.',
  'STOP TWO: the recycling plant. Here the plastic bottles get washed, scrubbed, and chopped into tiny flakes, like crunchy blue and clear confetti. It takes a whole lot of bottles to make one heap of flakes.',
  'The flakes are melted and stretched into soft, thin thread, and the thread is woven into fuzzy cloth. “See my cozy fleece jacket?” says Hector, zipping it up. “It used to be bottles!” {name} pats the sleeve. Wow!',
  'What about the cans? They’re crushed and shredded and tipped into a furnace, a giant oven so hot that metal melts like ice cream. The melted metal is made into new cans. A drink can could be back in the store, as a new can, in about two months. It can happen over and over, and the metal never wears out, so a can can be a can can be a can. Try saying that fast!',
  'Glass bottles and jars get smashed into little pieces. CRASH! Then the pieces melt until they glow orange and stretch like honey. A machine drops a blob into a mold and puffs air into it, the way you’d blow up a balloon. When it cools, it’s a new bottle. {name} thinks about the pickle jar at home. Who knows what that jar used to be?',
  'STOP THREE: the landfill. This is where the rest goes, all the things that nobody can recycle. It’s a giant pit with a thick lining, so nothing dirty leaks out. Machines squash the garbage flat and cover it with soil. Some of it will stay there for hundreds of years. “So the less we throw away, the better,” says {name}. “Honk,” says Hilda, which means yes.',
  'STOP FOUR: the compost hill. Muddle the turner rumbles slowly through a mountain of banana peels, apple cores, eggshells and crunchy brown leaves, turning it over and over so air gets in.',
  'Worms, bugs and teeny tiny living things called microbes munch and munch. All that busy munching makes the middle of the pile so warm that it steams in the cold morning air, like a giant cup of cocoa!',
  '“Want to know a secret?” whispers Hector. “What goes into a worm must come out of a worm. And worm poop is some of the best plant food in the world!” Gardeners even buy it in bags. {name} laughs so hard that Hilda honks. The worm just keeps munching. It has a big job to do, and it isn’t embarrassed one bit.',
  'A few months later, the peels and cores have vanished. In their place is dark, crumbly, earthy-smelling soil called compost, ready to go to farms and gardens to help new plants grow strong.',
  'Back home, {name} sorts like a pro. Cans and bottles: the blue bin. Peels and cores: the green bin. Everything else: the trash. Soon even the grown-ups are asking {name} which bin is which.',
  'Then {name} stops, holding a big cardboard box. Does it have to go in the bin today? Not if it’s a spaceship first! An empty jar can be a pencil pot. An old shirt can be a cleaning cloth. Using things again is even better than recycling them, because nobody has to melt, chop or squash anything. Blast off!',
  'Next Thursday, HONK-HONK, HISS! Hilda gives an extra-long honk outside {name}’s house, just to say hello. Hector waves, his keys jingling on a bright orange string round his neck, just in case. And from the front step, {name} honks right back. HONK-HONK!',
];

export default {
  id: 'where-does-the-garbage-go',
  title: 'Where Does the Garbage Go?',
  mood: 'daytime',
  genre: 'learn',
  voice: 'curious-why',
  touches: ['ask-why', 'vehicles-with-faces'],
  blurb:
    '{name} rides along with Hilda the garbage truck to find out where the garbage goes: a magnet crane that grabs cans, bottles that turn into fleece, and a steaming hill where banana peels become soil.',
  lesson: 'What we throw away can become something new, if we sort it with care.',
  artStyle:
    'Chunky, cheerful cut-paper collage with bold flat shapes and printed textures, like a busy town picture book you can pore over: Hilda, a round-nosed green garbage truck with big friendly headlight eyes and orange blinking lights; Hector the driver, a tall man with a gray mustache, a red fleece jacket and bulging pockets; Magda, a yellow crane with a huge round magnet (with a bunch of house keys dangling from it on one page); Muddle, a stubby brown compost turner with a sleepy smile. Long gray conveyor belts full of tumbling cans and paper, square cardboard bales, piles of blue and clear plastic flakes, and a steaming compost hill with wiggly worms. Each new place has a big road-sign label: STOP ONE, STOP TWO, STOP THREE. Palette: truck green, crane yellow, recycling blue and rich soil brown.',
  scenes: [
    'Hilda the garbage truck winking a headlight outside {name}’s house.',
    'Hilda’s metal arm tipping a bin into the back; a big SQUISH.',
    'Long conveyor belts full of cans, paper and bottles.',
    'Magda the magnet crane lifting a clump of steel cans.',
    'Workers in gloves and orange vests picking a tangled plastic bag off the belt; {name} waving.',
    'A machine squashing cardboard into big square bales.',
    'Plastic bottles chopped into a heap of blue and clear flakes.',
    'Hector showing off his red fleece jacket made from bottles.',
    'Squashed cans melting in a glowing furnace, then shiny new cans rolling out.',
    'A glowing orange blob of melted glass being blown into a new bottle.',
    'A wide landfill hill, a compactor rolling over trash, a layer of soil on top; Hilda tipping out her load.',
    'Muddle the compost turner rumbling through banana peels and leaves.',
    'A compost hill steaming in the cold, worms peeking out.',
    'A close-up of one happy pink worm in the compost, {name} and Hector leaning in to look.',
    'Hands holding dark, crumbly soil beside a small sprout.',
    '{name} sorting cans, peels and trash into three bins at home.',
    '{name} turning an empty jar into a pencil pot and a cardboard box into a spaceship.',
    'Hilda honking hello; {name} honking back from the front step.',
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
      ask: 'What should {name} press with Hector: the big horn or the flashing lights?',
      options: [
        {
          icon: '📯',
          label: 'The big horn',
          line: '{name} presses the horn. HONK-HONK! Off they rumble.',
        },
        {
          icon: '🚨',
          label: 'Flashing lights',
          line: '{name} flips on the lights. Blink, blink! Off they rumble.',
        },
      ],
    },
    {
      afterPage: 15,
      ask: 'What should {name} grow in a scoop of the new soil: tomatoes or sunflowers?',
      options: [
        {
          icon: '🍅',
          label: 'Tomatoes',
          line: '{name} pushes tomato seeds into a pot of the new soil. Then, home!',
        },
        {
          icon: '🌻',
          label: 'Sunflowers',
          line: '{name} pushes sunflower seeds into a pot of the new soil. Then, home!',
        },
      ],
    },
  ],
} satisfies StarterStory;
