import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A moon mole!',
  'Moon moles love pancakes!',
  'Pancake hats!',
  'NEVER syrup!',
  'Sticky? Float! Hic!',
  '{name}: no syrup!',
  'Party! Yum!',
  'Uh-oh. Syrup.',
  'Float, float! Hic!',
  'Sniff, sniff. Grab!',
  'Up on the ceiling!',
  'Pancakes, yes. Syrup, NEVER!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is a moon mole. It’s small and silver. Do you see the holes in the moon? Moon moles dig them!',
  'Moon moles LOVE pancakes! They love big ones and small ones. They love them all.',
  'They can’t see very well. So they sniff to find their pancakes. And they wear pancakes as hats, so they always have one!',
  'But look out! NEVER give a moon mole syrup. Never, ever!',
  'Syrup makes a moon mole float up in the air, like a balloon! Then it gets the hiccups. Hic!',
  '{name} has a pancake party for the moon moles. {name} puts up a sign. It says NO SYRUP.',
  'Twelve moon moles slide down from the moon. They all have their pancake hats on!',
  'But then Great-Aunt Philippa comes. She didn’t see the sign! She pours syrup on all the pancakes. Glug, glug, glug!',
  'Uh-oh. The moon moles eat the pancakes. Up they float, up to the ceiling! Hic! Hic! “Quick, I need a long string!” says {name}.',
  'How can {name} get them back? They love to sniff pancakes! So {name} ties pancakes to the string and holds it up. The moles grab it!',
  'But they’re still too floaty to come down. So the party goes up to them! {name} sends up more pancakes on the string.',
  'So now you know. Pancakes? Yes! Pancake hats? Yes! Syrup? NEVER!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is a moon mole. Small and silver, with a pink star nose. Moon moles dig holes in the moon. Those craters? Moon moles.',
  'Here is everything you need to know. Fact one: moon moles LOVE pancakes. Fluffy ones, flat ones, ones shaped like a moon.',
  'Fact two: moon moles can’t see very well, so they find pancakes by smell. And they wear one as a hat. Just in case.',
  'Warning! This is very important, so lean in close. NEVER, EVER give a moon mole maple syrup.',
  'Syrup makes moon moles sticky. Sticky moon moles go light as bubbles. And then they float away. Floating gives them hiccups. Hic!',
  'So when {name} throws a pancake party for the moon moles, {name} puts up signs everywhere: NO SYRUP. NOT ONE DROP.',
  'Twelve moon moles slide down a moonbeam into the kitchen, pancake hats on. They sniff. They munch. Lovely party.',
  'Then Great-Aunt Philippa arrives. She keeps a jug of syrup in her handbag, just in case. Glug, glug, glug, on the whole pancake tower!',
  'Uh-oh. Sticky moon moles. One floats up. Then three. Then all twelve, bumping on the ceiling, hiccuping. Hic! Hic!',
  '{name} has an idea. Moon moles find pancakes by smell! {name} ties pancakes on a long string and dangles it up. Sniff, sniff. Grab!',
  'But they’re still too floaty to come down. So the party moves to the ceiling! {name} sends pancakes up the string, one by one.',
  'So remember. Pancakes, yes. Pancake hats, always. Maple syrup? NEVER. Unless you have a very long string.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is a moon mole. Small and silver-grey, soft as a sock, with a pink star-shaped nose. Moon moles dig tunnels in the moon. Those craters you see? Moon moles. Just saying.',
  'Here is everything you need to know about moon moles. Fact number one: moon moles LOVE pancakes. Fluffy ones, flat ones, lumpy ones, ones shaped like a moon.',
  'Fact number two: moon moles can’t see very well, so they find their pancakes by smell. Sniff, sniff. And they always wear a pancake as a hat. Just in case they get hungry later.',
  'WARNING. This part is very important, so lean in close to the page. Closer. Good. NEVER, EVER give a moon mole maple syrup. Not a drip. Not a drop.',
  'Here’s why. Syrup makes moon moles sticky. Sticky moon moles go light as soap bubbles. And then they float away. Floating gives moon moles terrible hiccups. Hic!',
  'So when {name} throws a pancake party for the moon moles, {name} is very careful. {name} hangs signs on every wall: NO SYRUP. NOT ONE DROP. THIS MEANS YOU.',
  'Twelve moon moles slide down a moonbeam right into the kitchen, pancake hats on. They sniff. They munch. They do a little moon-mole shuffle. Lovely party so far.',
  'Then Great-Aunt Philippa arrives. Great-Aunt Philippa keeps a jug of maple syrup in her handbag at all times, just in case. And she never reads signs. Glug, glug, glug, all over the pancake tower!',
  'Uh-oh. Sticky moon moles. One floats up. Then three. Then all twelve, bumping softly on the ceiling like lost balloons, hiccuping. Hic! Hic! Hic!',
  '{name} thinks fast. Moon moles can’t see well, but they can smell pancakes from the moon! {name} threads pancakes on a long string and dangles it up high. Sniff, sniff… grab!',
  'But the moon moles are still too floaty to come down. So {name} has a new idea: the party moves to the ceiling! Pancakes go up the string, one by one, like a pancake elevator.',
  'So remember: pancakes, yes. Pancake parties, yes. Pancake hats, always. Maple syrup? NEVER. Unless you have a very long string, a very high ceiling and a Great-Aunt Philippa.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is a moon mole. Small and silver-grey, soft as a sock, with a pink star-shaped nose and tiny digging paws. Moon moles dig tunnels in the moon. Those craters you see at night? Moon moles. Just saying.',
  'Here is everything you need to know about moon moles. Fact number one: moon moles LOVE pancakes. Fluffy ones, flat ones, lumpy ones, burnt-on-one-side ones, and ones shaped like a moon.',
  'Fact number two: moon moles can’t see very well, so they find their pancakes by smell. Sniff, sniff. And they always wear one pancake as a hat. Just in case they get hungry on the way home.',
  'WARNING. This part is very important, so lean in close to the page. Closer. A little closer. Good. NEVER, EVER give a moon mole maple syrup. Not a drip. Not a drop. Not a lick off a spoon.',
  'Here’s why. Syrup makes moon moles sticky. Sticky moon moles go light as soap bubbles. And then they float away, up and up. Floating gives moon moles terrible, squeaky hiccups. Hic!',
  'So when {name} throws a pancake party for the moon moles, {name} is very, very careful. {name} hangs signs on every wall of the kitchen: NO SYRUP. NOT ONE DROP. THIS MEANS YOU.',
  'Twelve moon moles slide down a moonbeam right into the kitchen, pancake hats on. They sniff. They munch. They do a little moon-mole shuffle around the table. Lovely party so far. So far.',
  'Then Great-Aunt Philippa arrives. Great-Aunt Philippa keeps a jug of maple syrup in her handbag at all times, just in case. And she never, ever reads signs. Glug, glug, glug, all over the pancake tower!',
  'Uh-oh. Sticky moon moles. One floats up. Then three. Then all twelve, bumping softly on the ceiling like lost balloons, pancake hats wobbling, hiccuping. Hic! Hic! Hic!',
  '{name} thinks fast. Moon moles can’t see well, but they can smell a pancake from the moon! {name} threads pancakes on a long string, like beads, and dangles it up high. Sniff, sniff… grab!',
  'But the moon moles are still too floaty to come down. So {name} has a new idea: the party moves to the ceiling! Pancakes go up the string, one by one, like a pancake elevator. Ding!',
  'So remember: pancakes, yes. Pancake parties, yes. Pancake hats, always. Maple syrup? NEVER. Unless you have a very long string, a very high ceiling and a Great-Aunt Philippa who means well.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'This is a moon mole. Small and silver-grey, soft as a sock, with a pink star-shaped nose and tiny digging paws. Moon moles dig tunnels in the moon, which is very dusty work. Those craters you see at night? Moon moles. Just saying.',
  'Here is everything you need to know about moon moles. Fact number one: moon moles LOVE pancakes. Fluffy ones, flat ones, lumpy ones, burnt-on-one-side ones, and especially ones shaped like a moon, which they find very flattering.',
  'Fact number two: moon moles can’t see very well, so they find their pancakes by smell. Sniff, sniff. And they always wear one pancake as a hat. Just in case they get hungry on the long dig home. It is a sensible habit.',
  'WARNING. This part is very important, so lean in close to the page. Closer. A little closer. Good. NEVER, EVER give a moon mole maple syrup. Not a drip. Not a drop. Not even a lick off the back of a spoon.',
  'Here’s why. Syrup makes moon moles sticky. Sticky moon moles go light as soap bubbles. And then they float away, up and up and up. Floating gives moon moles terrible, squeaky hiccups that can last until Tuesday. Hic!',
  'So when {name} throws a pancake party for the moon moles, {name} is very, very careful. {name} hangs signs on every wall of the kitchen, even inside the fridge: NO SYRUP. NOT ONE DROP. THIS MEANS YOU.',
  'Twelve moon moles slide down a moonbeam right into the kitchen, pancake hats on, noses twitching. They sniff. They munch. They do a little moon-mole shuffle around the table legs. Lovely party so far. So far.',
  'Then Great-Aunt Philippa arrives. Great-Aunt Philippa keeps a jug of maple syrup in her handbag at all times, next to her glasses and a spare button, just in case. And she never, ever reads signs. Glug, glug, glug, all over the pancake tower!',
  'Uh-oh. Sticky moon moles. One floats up. Then three. Then all twelve, bumping softly on the ceiling like lost balloons, pancake hats wobbling, hiccuping in a squeaky little choir. Hic! Hic! Hic!',
  '{name} thinks fast. Moon moles can’t see well, but they can smell a pancake all the way from the moon! {name} threads pancakes on a long string, like beads on a necklace, and dangles it up high. Sniff, sniff… grab!',
  'But the moon moles are still far too floaty to come down. So {name} has a new idea: the party moves to the ceiling! Pancakes go up the string, one by one, like a pancake elevator. Ding! Great-Aunt Philippa waves from below.',
  'So remember: pancakes, yes. Pancake parties, yes. Pancake hats, always. Maple syrup? NEVER. Unless you have a very long string, a very high ceiling, and a Great-Aunt Philippa who means well. (She brings honey now. Honey is also sticky. We are working on it.)',
];

export default {
  id: 'everything-about-moon-moles',
  title: 'Everything You Need to Know About Moon Moles',
  mood: 'daytime',
  genre: 'funny',
  voice: 'silly-rules',
  touches: ['silly-food', 'talks-to-reader'],
  blurb:
    'Moon moles love pancakes and pancake hats, but you must NEVER give them maple syrup. So of course, at {name}’s pancake party, somebody does.',
  lesson: 'When plans go wrong, a clever idea can turn trouble into fun.',
  artStyle:
    'A field-guide look in soft pencil and pale blue and butter-yellow gouache, with little labeled diagrams, arrows and boxed WARNING notes in hand lettering, plus touches of metallic silver ink on the moon moles. A warm, cluttered family kitchen with handwritten NO SYRUP signs on every wall, a tall pancake tower on the table, and a moonbeam slide coming through the window. Moon moles are small, round, silver-grey velvety moles with pink star-shaped noses, tiny paws and squinty eyes, each wearing a pancake as a hat. Great-Aunt Philippa is tall and cheerful, with a big floral handbag and a syrup jug peeking out. Funny and cozy, nothing scary.',
  scenes: [
    'A field-guide drawing of a moon mole beside the cratered moon, with labels.',
    'Moon moles hugging a pile of pancakes of every shape.',
    'A moon mole sniffing, wearing a pancake as a hat; a diagram arrow to its nose.',
    'A big boxed WARNING with a crossed-out syrup jug.',
    'A diagram: sticky moon mole, floating mole, hiccuping mole.',
    '{name} hanging NO SYRUP signs all over the kitchen.',
    'Twelve moon moles sliding down a moonbeam into the kitchen.',
    'Great-Aunt Philippa pouring syrup from her handbag jug onto the pancakes.',
    'Twelve moon moles floating on the ceiling, hiccuping.',
    '{name} dangling a long string of pancakes up to the moles.',
    'A party on the ceiling, pancakes riding up the string.',
    'Great-Aunt Philippa waving a honey jar; {name} shaking a finger, smiling.',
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
      ask: 'What pancakes should {name} practice for the moon moles: moon shapes or star shapes?',
      options: [
        {
          icon: '🌙',
          label: 'Moon shapes',
          line: '{name} practices flipping moon-shaped pancakes, just in case.',
        },
        {
          icon: '⭐',
          label: 'Star shapes',
          line: '{name} practices flipping star-shaped pancakes, just in case.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} thread on the string for the moon moles: tiny pancakes or blueberry pancakes?',
      options: [
        {
          icon: '🥞',
          label: 'Tiny pancakes',
          line: '{name} grabs a stack of tiny pancakes and a ball of string.',
        },
        {
          icon: '🫐',
          label: 'Blueberry pancakes',
          line: '{name} grabs a stack of blueberry pancakes and a ball of string.',
        },
      ],
    },
  ],
} satisfies StarterStory;
