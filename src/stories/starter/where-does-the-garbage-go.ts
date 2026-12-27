import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Honk-honk, hiss! Hi, Hilda!',
  'Oh no! Hector’s keys?',
  'Stop one! Belts!',
  'CLANK! Cans… and keys!',
  'Boxes go squash.',
  'Stop two! Bottles!',
  'Bottles into coats!',
  'Stop three! Peels!',
  'Worms munch. Warm!',
  'New soil!',
  '{name} sorts!',
  'Honk-honk, hiss! Jingle!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Honk-honk, hiss! Here comes Hilda, the garbage truck! “Where does all the garbage go?” asks {name}. “Come with me, and I’ll show you!” says Hilda.',
  'Hector drives the truck. He looks in his pockets. “Where are my house keys?” he says. He can’t find them!',
  'First, they go to a place where everything gets sorted. The cans, the paper and the bottles ride on long moving belts.',
  'There’s a giant magnet here. Metal sticks to it! CLANK! It picks up all the cans. And look! It has Hector’s keys too!',
  'The paper goes a different way. A machine squishes it into big blocks. It will be made into new boxes!',
  'Next, they see what happens to the plastic bottles. They get washed. Then they get cut into tiny pieces.',
  'The tiny pieces get hot, and they melt. They get pulled into soft thread. You can make a warm jacket out of it!',
  'Next, they see a big pile of old food and leaves. There are banana peels and apple cores in it!',
  'Worms live in the pile. They eat and eat and eat! The pile gets so warm that steam comes out of it.',
  'After a few months, all the old food is gone. Now it’s dark, soft soil. That’s dirt. It helps new plants grow!',
  'Now {name} is home and knows what to do! Cans go in the blue bin. Peels go in the green bin. The rest goes in the trash.',
  'Honk-honk, hiss! Hilda comes back the next week. Hector waves. Now he keeps his keys on a string, so he won’t lose them!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Thursday morning. HONK-HONK, HISS! Hilda the garbage truck stops outside. “Where does the garbage go?” asks {name}. Hilda winks. “Follow me!”',
  '{name} rides up front with Hector the driver. Squish goes the packer. Hector pats every pocket. “Now where are my house keys?”',
  'STOP ONE: the sorting place. Cans, paper and bottles tumble onto moving belts, like a rattly river. Everything has to go with its own kind.',
  'CLANK! Magda the magnet crane swings over. Her giant magnet pulls out the steel cans, and dangling from it… Hector’s keys! “So THAT’s where they went!”',
  'Paper and cardboard roll the other way. A machine squashes them into big square bundles called bales, ready to be turned into new boxes.',
  'STOP TWO: the recycling plant, where old things become new things. Plastic bottles get washed, then chopped into tiny flakes, like crunchy confetti.',
  'The flakes melt, and a machine stretches them into soft thread, for making clothes. “My fleece jacket used to be bottles!” says Hector. Wow!',
  'STOP THREE: the compost hill, a giant pile of old food and leaves. Muddle the turner digs through banana peels, apple cores and crunchy leaves.',
  'Worms and teeny tiny living things munch and munch. The pile gets so warm it steams in the cold air!',
  'A few months later, all the peels are gone. In their place is dark, crumbly soil, full of good food for growing plants.',
  'Back home, {name} sorts like a pro. Cans and bottles go in the blue bin. Peels go in the green bin. The rest is trash.',
  'Next Thursday, HONK-HONK, HISS! Hilda honks extra loud for {name}. Hector waves, and his keys jingle on a string round his neck.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Thursday morning. HONK-HONK, HISS! Hilda the garbage truck stops outside {name}’s house, lights blinking. “Where does the garbage go?” asks {name}. Hilda winks a headlight. “Follow me!”',
  '{name} buckles in up front next to Hector the driver. Hilda’s big arm lifts the bin and tips it. SQUISH! Hector pats every pocket: a sock, a lollipop, a bus ticket. “Now where are my house keys?”',
  'STOP ONE: the sorting place. Cans, paper and bottles tumble onto long moving belts, clinking and rattling along like a noisy river.',
  'CLANK! Magda the magnet crane swings over the belt. Her giant magnet pulls out the steel cans, and dangling from the bottom… Hector’s keys! “So THAT’s where they went,” says Hector.',
  'Paper and cardboard roll off another way. A huge machine squashes them into big square bales, tied up tight, ready to become new boxes.',
  'STOP TWO: the recycling plant. Here the plastic bottles get washed, scrubbed, and chopped into tiny flakes, like crunchy blue and clear confetti.',
  'The flakes are melted and stretched into soft, thin thread. “See my cozy fleece jacket?” says Hector. “It used to be bottles!” {name} pats it. Wow!',
  'STOP THREE: the compost hill. Muddle the turner rumbles through a mountain of banana peels, apple cores, eggshells and crunchy brown leaves.',
  'Worms, bugs and teeny tiny living things munch and munch. All that munching makes the pile so warm that it steams in the cold morning air!',
  'A few months later, the peels and cores are gone. In their place is dark, crumbly, earthy soil, ready to help gardens grow.',
  'Back home, {name} sorts like a pro. Cans and bottles: blue bin. Peels and cores: green bin. Everything else: the trash. Even the grown-ups ask for help.',
  'Next Thursday, HONK-HONK, HISS! Hilda gives an extra-long honk outside {name}’s house. Hector waves, keys jingling on a bright string round his neck. And {name} honks right back.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Thursday morning. HONK-HONK, HISS! Hilda the garbage truck stops outside {name}’s house, orange lights blinking. “Where does the garbage go?” asks {name}. Hilda winks a big headlight. “Follow me and see!”',
  '{name} buckles in up front next to Hector the driver. Hilda’s big metal arm lifts the bin and tips it. SQUISH! Hector pats every pocket and finds a sock, a lollipop and a bus ticket. “Now where are my house keys?”',
  'STOP ONE: the sorting place, a building as big as a stadium. Cans, paper and bottles tumble onto long moving belts, clinking and rattling along like a noisy river.',
  'CLANK! Magda the magnet crane swings over the belt. Her giant magnet pulls out the steel cans, every single one, and dangling from the bottom… Hector’s keys! Magnets grab iron and steel, and that includes keys. “So THAT’s where they went!”',
  'Paper and cardboard roll off another way. A huge machine squashes them into big square bales, tied up tight with wire, ready to be made into new boxes and paper.',
  'STOP TWO: the recycling plant. Here the plastic bottles get washed, scrubbed, and chopped into tiny flakes, like crunchy blue and clear confetti. Lots of bottles make a big heap of flakes.',
  'The flakes are melted and stretched into soft, thin thread, and the thread is made into cloth. “See my cozy fleece jacket?” says Hector. “It used to be bottles!” {name} pats it. Wow!',
  'STOP THREE: the compost hill. Muddle the turner rumbles slowly through a mountain of banana peels, apple cores, eggshells and crunchy brown leaves, mixing it all up.',
  'Worms, bugs and teeny tiny living things too small to see munch and munch. All that munching makes the pile so warm inside that it steams in the cold morning air!',
  'A few months later, the peels and cores are gone. In their place is dark, crumbly, earthy-smelling soil, ready to go to farms and gardens to help new plants grow.',
  'Back home, {name} sorts like a pro. Cans and bottles: the blue bin. Peels and cores: the green bin. Everything else: the trash. Soon even the grown-ups are asking {name} for help.',
  'Next Thursday, HONK-HONK, HISS! Hilda gives an extra-long honk outside {name}’s house. Hector waves, his keys jingling on a bright orange string round his neck. And from the front step, {name} honks right back.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Thursday morning. HONK-HONK, HISS! Hilda the garbage truck rolls up outside {name}’s house, orange lights blinking. “Where does the garbage go after this?” asks {name}. Hilda winks one big headlight. “Hop in. Follow me and see!”',
  '{name} buckles in up front next to Hector the driver. Hilda’s big metal arm lifts the bin and tips it upside down. SQUISH! Hector pats every pocket and finds a sock, a lollipop, a bus ticket and half a crayon. “Now where,” he groans, “are my house keys?”',
  'STOP ONE: the sorting place, a building as big as a stadium and twice as noisy. Cans, paper and bottles tumble onto long moving belts called conveyors, clinking and rattling along like a river of junk.',
  'CLANK! Magda the magnet crane swings over the belt. Her giant magnet pulls out the steel cans, every single one, and dangling from the bottom… Hector’s keys! Magnets grab metals like iron and steel, and that includes keys. “So THAT’s where they went!” says Hector.',
  'Paper and cardboard roll off in another direction. A huge machine squashes them into big square bales, tied up tight with wire, ready to travel to a paper mill and be made into new boxes and paper.',
  'STOP TWO: the recycling plant. Here the plastic bottles get washed, scrubbed, and chopped into tiny flakes, like crunchy blue and clear confetti. It takes a whole lot of bottles to make one heap of flakes.',
  'The flakes are melted and stretched into soft, thin thread, and the thread is woven into fuzzy cloth. “See my cozy fleece jacket?” says Hector, zipping it up. “It used to be bottles!” {name} pats the sleeve. Wow!',
  'STOP THREE: the compost hill. Muddle the turner rumbles slowly through a mountain of banana peels, apple cores, eggshells and crunchy brown leaves, turning it over and over so air gets in.',
  'Worms, bugs and teeny tiny living things called microbes munch and munch. All that busy munching makes the middle of the pile so warm that it steams in the cold morning air, like a giant cup of cocoa!',
  'A few months later, the peels and cores have vanished. In their place is dark, crumbly, earthy-smelling soil called compost, ready to go to farms and gardens to help new plants grow strong.',
  'Back home, {name} sorts like a pro. Cans and bottles: the blue bin. Peels and cores: the green bin. Everything else: the trash. Soon even the grown-ups are asking {name} which bin is which.',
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
    'A machine squashing cardboard into big square bales.',
    'Plastic bottles chopped into a heap of blue and clear flakes.',
    'Hector showing off his red fleece jacket made from bottles.',
    'Muddle the compost turner rumbling through banana peels and leaves.',
    'A compost hill steaming in the cold, worms peeking out.',
    'Hands holding dark, crumbly soil beside a small sprout.',
    '{name} sorting cans, peels and trash into three bins at home.',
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
      afterPage: 10,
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
