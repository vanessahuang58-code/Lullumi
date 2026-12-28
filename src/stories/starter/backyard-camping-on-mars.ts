import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Tonight, the garden is Mars!',
  'Fourteen torches, Dad?',
  '5, 4, 3, 2, 1… blast off!',
  'Red, rusty Mars dust!',
  'An alien! Sniff, sniff. Lick!',
  'Dad! Light off!',
  'Rumble. Splash! A storm!',
  'Run inside!',
  'New base, {name}!',
  'Torch stars! Ooooh.',
  'Mars rumbles. Crunch, crunch.',
  'Over and out.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}’s family is camping in the backyard. “Let’s pretend it’s Mars!” says {name}. Mars is a planet far away in space.',
  'Dad brings three maps and fourteen flashlights. That’s a lot! “Just in case we need them!” says Dad.',
  'The tent is their rocket ship. Mum is Mission Control, on a tin-can radio. “Five, four, three, two, one… blast off!” shouts {name}.',
  'They land in the sandbox. Now it’s Mars! “Mars is red because it has rusty dust,” says {name}. {name} puts some rocks in a jar.',
  'It’s an alien! No, wait. It’s Dougal the dog! He has a bucket on his head.',
  '{name} looks up to find the two little moons of Mars. But Dad’s light is too bright! Nobody can see! “Dad! Turn it off!”',
  'Then they hear a big rumble. It’s real thunder! Drip, drop. It starts to rain. There’s a storm on Mars!',
  'Everyone runs into the house. They’re all wet. “Is our mission to Mars over?” asks {name}. A mission is a big trip with a job to do.',
  '“No!” says {name}. “We can make Mars in here!” They put blankets over the couch. Now they have a new tent!',
  'Then Dad turns on all fourteen flashlights. He points them up. Now there are fourteen stars on the ceiling! Ooooh!',
  'They eat crackers and pretend it’s space food. Crunch! The thunder goes rumble. But it’s cozy in the tent.',
  '“This was the best trip to Mars ever,” says {name}. And Dougal falls asleep with the bucket still on his head.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Saturday night, {name}’s family camps in the back garden. But tonight it isn’t the garden. Tonight, it’s the planet Mars!',
  'Dad wheels out the gear: three maps, a whistle, a head torch already switched on, and fourteen torches. “Just in case,” says Dad.',
  'The tent is Mars Base One. The garden hose is the rocket fuel line. “5, 4, 3, 2, 1… blast off!” shouts {name}.',
  'They land in the sandpit. “Mars is red because its dust is rusty,” says Commander {name}, scooping rock samples into a jar.',
  'Something is coming! Sniff, sniff. It’s an alien with four legs and a bucket on its head. It’s Dougal the dog. Lick!',
  '{name} looks up for Mars’s two little moons. But Dad’s head torch is SO bright that nobody can see a thing. “Dad! Light off!”',
  'Then the sky rumbles. Real thunder! A raindrop lands on {name}’s nose, then another. “Mission Control, we have a storm on Mars!”',
  'Everyone grabs a sleeping bag and runs inside, dripping. {name} looks out at the rain. “Is the Mars mission over?”',
  '“No way,” says {name}. “Every mission needs a backup base!” They throw blankets over the couch. Mars Base Two!',
  'Then Dad gets out all fourteen torches and points them at the ceiling. Fourteen stars! “So that’s why you packed them,” says Mum.',
  'The thunder is Mars rumbling. Crackers are space food. Dougal the alien falls asleep with his bucket still on.',
  'Commander {name} whispers into the tin-can radio. “Mission log: best Mars mission ever. Rain on Mars. Over and out.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Saturday night, {name}’s family is camping in the back garden. But tonight it isn’t the back garden at all. Tonight, it’s the dusty red planet Mars!',
  'Dad wheels out the gear in a wheelbarrow: three maps of Mars, a whistle, a head torch that is already switched on, and fourteen torches. “Just in case,” says Dad. Mum raises an eyebrow.',
  'The tent is Mars Base One. The garden hose is the rocket fuel line. Mum is Mission Control, on a tin-can radio. “5, 4, 3, 2, 1… blast off!” shouts {name}.',
  'They land in the sandpit with a bump. “Mars is red because its dust is rusty,” says Commander {name}, scooping rock samples into an old jam jar.',
  'Something is coming across the Martian lawn! Sniff, sniff. It’s an alien with four legs, a waggy tail and a bucket on its head. It’s Dougal the dog. Lick!',
  '{name} looks up to find Mars’s two little moons. But Dad’s head torch is SO bright that nobody can see a single thing. “Dad!” says everyone at once. “Light off!”',
  'Then the sky gives a long, low rumble. Real thunder! A fat raindrop lands on {name}’s nose, then another, then lots. “Mission Control, we have a storm on Mars!”',
  'Everyone grabs a sleeping bag and runs inside, dripping and laughing. Then {name} looks out at the rain on the window. “Is the Mars mission over now?”',
  '“No way,” says {name}. “Every space mission needs a backup base!” So they throw all the blankets over the couch and the chairs. Mars Base Two is ready!',
  'Then Dad gets out all fourteen torches and points them at the ceiling. Fourteen shining stars! “Oh,” says Mum. “So that’s why you packed fourteen torches.”',
  'The thunder is just Mars rumbling. Crackers are freeze-dried space food. And Dougal the alien falls fast asleep across everybody’s feet, with his bucket still on.',
  'Commander {name} whispers into the tin-can radio. “Mission log: best Mars mission ever. Weather: rainy. Alien: snoring. Over and out.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Saturday night, {name}’s family is camping in the back garden. But tonight it isn’t the back garden at all. Tonight, it’s the dusty red planet Mars, millions of miles from home!',
  'Dad wheels out the gear in a wheelbarrow: three maps of Mars, a whistle, a head torch that is already switched on, and fourteen torches. “Just in case,” says Dad. Mum raises one eyebrow very high.',
  'The tent is Mars Base One. The garden hose is the rocket fuel line. Mum is Mission Control, on a tin-can radio with a long string. “5, 4, 3, 2, 1… blast off!” shouts {name}.',
  'They land in the sandpit with a bump. “Mars looks red because its dust is rusty,” says Commander {name}, scooping rock samples into an old jam jar. “Like an old bike.”',
  'Something is creeping across the Martian lawn! Sniff, sniff. It’s an alien with four legs, a waggy tail and a bucket on its head. It’s Dougal the dog. The alien says hello. Lick!',
  '{name} looks up to find Mars’s two little moons. But Dad’s head torch is SO bright that nobody can see a single thing except Dad’s head torch. “Dad!” says everyone at once. “Light off!”',
  'Then the sky gives a long, low rumble. Real thunder! A fat raindrop lands on {name}’s nose, then another, then lots and lots. “Mission Control, come in! We have a storm on Mars!”',
  'Everyone grabs a sleeping bag and runs inside, dripping and laughing. Dougal shakes himself all over the kitchen. Then {name} looks out at the rain. “Is the Mars mission over now?”',
  '“No way,” says {name}. “Every space mission needs a backup base!” So they throw all the blankets over the couch and the dining chairs. Mars Base Two is ready for astronauts!',
  'Then Dad gets out all fourteen torches and points them at the ceiling. Fourteen shining stars, right there in the living room! “Oh,” says Mum slowly. “So that’s why you packed fourteen torches.”',
  'The thunder is just Mars rumbling far away. Crackers are freeze-dried space food. And Dougal the alien falls fast asleep across everybody’s feet, with his bucket still on.',
  'Commander {name} whispers into the tin-can radio. “Mission log: best Mars mission ever. Weather: very rainy. Alien: snoring. Stars: fourteen. Over and out.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'On Saturday night, {name}’s family is camping in the back garden. But tonight it isn’t the back garden at all, with the washing line and the wonky shed. Tonight, it’s the dusty red planet Mars, millions of miles from home!',
  'Dad wheels out the gear in a wheelbarrow: three maps of Mars, a whistle, a head torch that is already switched on, and fourteen torches of every size. “Just in case,” says Dad. Mum raises one eyebrow very, very high.',
  'The tent is Mars Base One. The garden hose is the rocket fuel line. Mum is Mission Control, talking on a tin-can radio with a long piece of string. “5, 4, 3, 2, 1… blast off!” shouts {name}.',
  'They land in the sandpit with a bump. “Mars looks red because its dust is rusty,” says Commander {name}, scooping rock samples into an old jam jar. “Rusty, like Grandpa’s old bike.”',
  'Something is creeping across the Martian lawn! Sniff, sniff, sniff. It’s an alien with four legs, a waggy tail and a bucket on its head. It’s Dougal the dog, of course. The alien says hello in the only way it knows. Lick!',
  '{name} looks up to find Mars’s two little moons. But Dad’s head torch is SO bright that nobody can see a single thing except Dad’s head torch. “Dad!” says everyone at once, even Dougal, sort of. “Light off!”',
  'Then the sky gives a long, low rumble. Real thunder! A fat raindrop lands on {name}’s nose, then another, then lots and lots and lots. “Mission Control, come in! We have a big storm on Mars!”',
  'Everyone grabs a sleeping bag and runs inside, dripping and laughing. Dougal shakes himself all over the kitchen, which is not very astronaut-like. Then {name} looks out at the rain. “Is the Mars mission over now?”',
  '“No way,” says {name}. “Real space missions always have a backup plan!” So they throw every blanket in the house over the couch and the dining chairs. Mars Base Two is ready for astronauts!',
  'Then Dad gets out all fourteen torches and points them at the ceiling, one by one. Fourteen shining stars, right there in the living room! “Oh,” says Mum slowly. “So that’s why you packed fourteen torches.”',
  'The thunder is just Mars rumbling far away. Crackers are freeze-dried space food, and they crunch beautifully. And Dougal the alien falls fast asleep across everybody’s feet, with his bucket still on.',
  'Commander {name} whispers into the tin-can radio. “Mission log: best Mars mission ever. Weather: extremely rainy. Alien: snoring. Stars: fourteen. Dad: still has his head torch on. Over and out.”',
];

export default {
  id: 'backyard-camping-on-mars',
  title: 'Backyard Camping on Mars',
  mood: 'daytime',
  genre: 'adventure',
  voice: 'family-talk',
  touches: ['pretend-turns-real'],
  blurb:
    '5, 4, 3, 2, 1… blast off! {name}’s family camps in the back garden, which is Mars tonight. Dad has packed fourteen torches “just in case.” When a real thunderstorm rolls in, the mission is far from over.',
  lesson: 'When plans change, a little imagination keeps the fun going.',
  artStyle:
    'Retro space-age picture-book art in grainy risograph style with layered pinks, rust reds, teal and night blue: an ordinary back garden with a washing line, a wonky shed and a sandpit glowing rust-red like Martian dust, a small dome tent labelled MARS BASE ONE, a coiled green hose as a rocket fuel line, and a tin-can radio on a long string. Dad is tall with a bushy beard, an enormous rucksack and a head torch beaming a huge yellow cone across every picture; Mum is Mission Control in a raincoat with a clipboard. Dougal is a scruffy white terrier with a red bucket on his head. When the storm comes, grey-violet clouds and slanting rain, then a cosy living room blanket fort with fourteen torch beams making star circles on the ceiling. Funny and adventurous, nothing scary about the thunder.',
  scenes: [
    'The back garden at dusk turning into a red Mars landscape; the child pointing up.',
    'Dad with a wheelbarrow full of gear and a blazing head torch; Mum raising an eyebrow.',
    'The child counting down beside the tent and the hose fuel line; Mum with a tin-can radio.',
    'The child scooping red sandpit dust and pebbles into a jam jar.',
    'Dougal the dog with a bucket on his head, licking the child.',
    'Everyone squinting in the glare of Dad’s head torch.',
    'Thunder clouds and the first big raindrops; the child holding up the tin-can radio.',
    'Everyone running inside, dripping; Dougal shaking water everywhere.',
    'The family throwing blankets over the couch and chairs to build Mars Base Two.',
    'Fourteen torch beams making stars on the living room ceiling.',
    'Everyone munching crackers; Dougal asleep across their feet, bucket on.',
    'The child whispering into the tin-can radio; Dad asleep with his head torch still on.',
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
      ask: 'What should {name} name the first Mars rock: Rocky Rusty, or Sir Rustington?',
      options: [
        {
          icon: '🪨',
          label: 'Rocky Rusty',
          line: '{name} names the first rock Rocky Rusty. Then: a noise!',
        },
        {
          icon: '🎩',
          label: 'Sir Rustington',
          line: '{name} names the first rock Sir Rustington. Then: a noise!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Who should answer {name}’s question: Mission Control, or Dougal the alien?',
      options: [
        {
          icon: '📡',
          label: 'Mission Control',
          line: 'Mum answers on the tin-can radio: “That’s up to you, Commander.”',
        },
        {
          icon: '🐶',
          label: 'Dougal the alien',
          line: 'Dougal the alien answers with one big, hopeful “Woof!”',
        },
      ],
    },
  ],
} satisfies StarterStory;
