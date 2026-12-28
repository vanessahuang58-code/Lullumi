import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Count with {name}!',
  'Monday. One! Sun?',
  'Tuesday. Two! Bird?',
  'Wednesday. Three! Bump!',
  'Thursday. Four! Moo!',
  'Friday. Five! Buns!',
  'Saturday. Six! Pebble?',
  'Sniff it, Morris!',
  'I can’t see.',
  'Sunday. Seven! Dark!',
  'Sniff, Morris, sniff!',
  'Found Snibby!',
  'Seven! Moonberry!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'There’s a picnic on Sunday. Morris the mole will look out for everyone there. {name} counts the days with little stones.',
  'It’s Monday. One stone! Moles can’t see well. But Morris says he can! “I see the sun!” It’s a flower.',
  'It’s Tuesday. Two stones! “I see a big bird!” says Morris. It’s a sock that’s hung up to dry.',
  'It’s Wednesday. Three stones! Morris tries to read a sign. Bump! He walks right into a bush.',
  'It’s Thursday. Four stones! “Nobody is here!” says Morris. A big cow walks right by him. Moo!',
  'It’s Friday. Five stones! Bump! He knocks over Mama’s buns. They roll away. Now Mama has an idea.',
  'It’s Saturday. Six stones! Mama puts a warm bun in front of him. “What’s this, Morris?” “It’s a stone!”',
  '“It’s a bun!” says Mama. “You can’t see it, my love. But you can smell! You forgot to sniff.”',
  '“I can’t really see,” Morris whispers. “That’s all right,” says Mama. “Your nose can find anything!”',
  'It’s Sunday. Seven stones! It’s the picnic! But the wind blows out all the lights. Now it’s DARK, and a little bunny named Snibby is lost!',
  'Nobody can see. But {name} has an idea. “Morris, don’t look. SNIFF!”',
  'Sniff, sniff! “I smell mud. I smell jam. And I smell a BUNNY!” He finds Snibby asleep in a flowerpot!',
  'Now Morris has a new job. He’s the Night Sniffer! “I can’t see the stars,” he says. “But I can smell the buns!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Morris Burrowbright the mole wants to be Lookout at Sunday’s Glimmerfall Picnic. {name} counts the days with a pebble jar.',
  'On Monday, {name} drops in one pebble. Morris looks through his cardboard spyglass. “I see the sun!” It’s a dandelion.',
  'On Tuesday, two pebbles. “I see a big bird!” says Morris, waving. It’s a sock on the washing line.',
  'On Wednesday, three pebbles. Morris reads a sign upside down. “PIE IN THE WAY?” Bump! Into a gooseberry bush.',
  'On Thursday, four pebbles. Morris stands on his hill. “All clear!” A cow strolls right past him. Moo.',
  'On Friday, five pebbles. Morris bumps Mama’s bakery shelf. Twelve buns roll down the tunnel. Mama Velvetine has an idea.',
  'On Saturday, six pebbles. Mama puts a warm bun in front of him. “Lookout Morris, what is this?” “A pebble!”',
  '“Oh, my love,” says Mama. “You can’t see it. And you were so busy pretending, you forgot to SMELL it too!”',
  '“I can’t really see,” Morris whispers. “Moles see only a little,” says Mama. “But your nose can find anything.”',
  'On Sunday, seven pebbles. At the Glimmerfall Picnic, the lanterns blow out. Darkness! And little Snibby the bunny is lost!',
  'Nobody can see a thing. Then {name} has an idea. “Morris, don’t look. SNIFF!” Morris puts down his spyglass.',
  'Sniff, sniff. “Clover. Mud. Moonberry jam… and BUNNY!” Nose first, Morris finds Snibby asleep in a flowerpot.',
  'Seven pebbles, and a new job: Night Sniffer! “I can’t see the stars,” says Morris, “but I can smell the picnic!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Under Buttercup Knoll lives Morris Burrowbright, a small velvety mole with a pink, star-shaped nose. He wants to be Lookout at Sunday’s Glimmerfall Picnic. {name} will count the days with a pebble jar.',
  'On Monday, {name} drops in one pebble. Morris peers through his cardboard spyglass. “I can see the sun!” he shouts, pointing proudly at… a dandelion. Mama Velvetine says, “Hmm.”',
  'On Tuesday, {name} drops in two pebbles. “I can see a big bird!” says Morris, waving and waving. The big bird is a sock on the washing line. It doesn’t wave back.',
  'On Wednesday, three pebbles. Morris reads the picnic sign, upside down. “PIE IN THE WAY? Lovely!” He marches off, nose in the air, and bumps straight into a gooseberry bush.',
  'On Thursday, four pebbles. Morris practises being Lookout on top of his molehill. “All clear!” he calls, very seriously. Right behind him, a big cow strolls past. Moo.',
  'On Friday, five pebbles. Pretending to look far away, Morris bumps into Mama’s bakery shelf. Twelve buns roll all the way down the tunnel. Mama Velvetine wipes her floury snout. She has an idea.',
  'On Saturday, six pebbles. Mama puts a warm, fresh bun in front of Morris. “Lookout Morris, what is this?” He squints through his spyglass. “A pebble! A grey, ordinary pebble.”',
  '“Oh, my love,” says Mama gently. “You can’t see it. And you were so busy pretending to see that you forgot to SMELL it too. It’s a moonberry bun!” Morris’s nose droops.',
  'Morris gives a small, wobbly sniff. “Mama, I can’t really see much at all.” “Moles see only a little,” says Mama. “But your star nose has twenty-two tiny feelers. It can find anything.”',
  'On Sunday, {name} drops in seven pebbles. At the Glimmerfall Picnic, a gust of wind blows out every lantern. It’s pitch dark! And little Snibby the bunny is lost!',
  'Nobody can see a thing, not even the owls. Then {name} has an idea. “Morris, don’t look. SNIFF!” Morris puts down his cardboard spyglass, and his star nose begins to wiggle.',
  'Sniff, sniff. “Clover. Mud. Moonberry jam… and BUNNY!” Nose first, Morris leads everyone through the dark, and there is Snibby, fast asleep in a flowerpot. Everybody cheers.',
  'Seven pebbles in the jar, and Morris has a new job: Night Sniffer! “I can’t see the stars,” he says honestly, “but I can smell the picnic.” Then he gives the owl his spyglass.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Under Buttercup Knoll lives Morris Burrowbright, a small velvety mole with a pink, star-shaped nose. More than anything, he wants to be Lookout at Sunday’s Glimmerfall Picnic. {name} will count the days with a jar of pebbles.',
  'On Monday, {name} drops in one pebble. Morris peers through his cardboard spyglass. “I can see the sun!” he shouts, pointing proudly at… a dandelion. Mama Velvetine looks up from her baking. “Hmm.”',
  'On Tuesday, {name} drops in two pebbles. “I can see a big bird!” says Morris, waving and waving. The big bird is a stripy sock on the washing line. It does not wave back.',
  'On Wednesday, three pebbles. Morris reads the picnic sign, holding it upside down. “PIE IN THE WAY? Lovely!” He marches off, nose in the air, and walks straight into a gooseberry bush. Bump.',
  'On Thursday, four pebbles. Morris practises being Lookout on top of his molehill, spyglass to his eye. “All clear!” he calls, very seriously. Right behind him, a large spotty cow strolls past. Moo.',
  'On Friday, five pebbles. Busy pretending to look far away, Morris bumps into Mama’s bakery shelf. Twelve buns roll all the way down the tunnel. Mama Velvetine wipes her floury snout. She has an idea.',
  'On Saturday, six pebbles. Mama puts a warm, fresh bun right in front of Morris. “Lookout Morris, what is this?” He squints through his spyglass for a long time. “A pebble! A grey, ordinary pebble.”',
  '“Oh, my love,” says Mama gently. “You can’t see it. And you were so busy pretending to see that you forgot to SMELL it too. It’s a moonberry bun, still warm!” Morris’s star nose droops.',
  'Morris gives a small, wobbly sniff. “Mama, I can’t really see much at all. I just wanted to be the Lookout.” “Moles see only a little, love,” says Mama. “But your star nose has twenty-two tiny feelers. It can find anything.”',
  'On Sunday, {name} drops in seven pebbles. At the Glimmerfall Picnic, shooting stars streak overhead, then a gust of wind blows out every lantern. It’s pitch dark! And little Snibby the bunny is lost!',
  'Nobody can see a thing, not even the owls. Then {name} has an idea. “Morris, don’t look. SNIFF!” Morris puts down his cardboard spyglass. His pink star nose begins to wiggle.',
  'Sniff, sniff. “Clover. Mud. Moonberry jam… and BUNNY!” Nose first, Morris leads everyone through the dark meadow, and there is Snibby, fast asleep in an old flowerpot. Everybody cheers.',
  'Seven pebbles in the jar, and Morris has a brand-new job: Night Sniffer! “I can’t see the stars,” he says honestly, “but I can smell the whole picnic.” Then he gives the owl his spyglass, to keep.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Under Buttercup Knoll lives Morris Burrowbright, a small velvety mole with a pink, star-shaped nose and a cardboard spyglass. More than anything, he wants to be Lookout at Sunday night’s Glimmerfall Picnic. {name} will count the days with a jar of pebbles.',
  'On Monday, {name} drops in one pebble. Morris peers through his cardboard spyglass. “I can see the sun!” he shouts, pointing proudly at… a dandelion. Mama Velvetine looks up from her baking, flour on her snout. “Hmm,” she says.',
  'On Tuesday, {name} drops in two pebbles. “I can see a big bird!” says Morris, waving and waving with both paws. The big bird is a stripy sock hanging on the washing line. It does not wave back.',
  'On Wednesday, three pebbles. Morris reads the picnic sign, holding it upside down. “PIE IN THE WAY? How lovely!” He marches off, nose in the air, and walks straight into a prickly gooseberry bush. Bump. “That bush moved,” he says.',
  'On Thursday, four pebbles. Morris practises being Lookout on top of his molehill, spyglass to his eye. “All clear!” he calls, very seriously. “Nothing to report!” Right behind him, a large spotty cow strolls slowly past. Moo.',
  'On Friday, five pebbles. Busy pretending to look far into the distance, Morris bumps into Mama’s bakery shelf. Twelve buns roll all the way down the tunnel, bonk, bonk, bonk. Mama Velvetine wipes her floury snout. She has an idea.',
  'On Saturday, six pebbles. Mama puts a warm, fresh bun right in front of Morris. “Lookout Morris,” she says, “what is this?” He squints through his spyglass for a very long time. “A pebble! A grey, ordinary pebble.”',
  '“Oh, my love,” says Mama gently. “You can’t see it. And you were so busy pretending to see that you forgot to SMELL it too. It’s a moonberry bun, still warm from the oven!” Morris’s star nose droops all the way down.',
  'Morris gives a small, wobbly sniff. “Mama, I can’t really see much at all. I just wanted to be the Lookout.” “Moles only see a little, love,” says Mama. “But your star nose has twenty-two tiny feelers. It can find anything at all.”',
  'On Sunday, {name} drops in seven pebbles. At the Glimmerfall Picnic, shooting stars streak across the sky, and then a gust of wind blows out every single lantern. It’s pitch dark! And little Snibby the bunny has wandered off and is lost!',
  'Nobody can see a thing, not even the owls, not even the cat. Then {name} has an idea. “Morris, don’t look. SNIFF!” Morris slowly puts down his cardboard spyglass. His pink star nose begins to wiggle, all twenty-two feelers at once.',
  'Sniff, sniff, sniff. “Clover. Mud. Moonberry jam… and BUNNY!” Nose first, Morris leads everyone through the dark, dewy meadow, and there is little Snibby, fast asleep in an old flowerpot, snoring softly. Everybody cheers.',
  'Seven pebbles in the jar, and Morris has a brand-new job: Night Sniffer! “I can’t see the stars,” he says, honestly and proudly, “but I can smell the whole picnic from here.” Then he gives the owl his cardboard spyglass, to keep.',
];

export default {
  id: 'morris-burrowbright-can-see-everything',
  title: 'Morris Burrowbright Can See Everything (He Can’t)',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'counting-days',
  touches: ['counting-along', 'ask-why', 'oops-to-wow'],
  source: {
    tale: 'The Mole and His Mother',
    origin: 'Aesop’s Fables (Townsend no. 18)',
  },
  blurb:
    'Morris Burrowbright the mole insists he can see everything, and waves hello to a sock, salutes a dandelion and reads PIE IN THE WAY. {name} counts the days to the Glimmerfall Picnic, where the lanterns go out and only an honest nose can save the night.',
  lesson:
    'Pretending only gets you in a muddle: be honest, and be proud of what you really can do.',
  artStyle:
    'Chunky, cosy clay-and-plasticine models photographed in warm light, with thumbprint textures, felt grass and tiny handmade props, like a stop-motion set: Buttercup Knoll is a round green hill with a molehill front door, a washing line with a stripy sock, a hand-painted wooden picnic sign, a gooseberry bush and an underground bakery tunnel lined with shelves of round buns. Palette of clover green, earthy brown, buttery yellow, berry purple and soft pink, turning deep navy with glowing paper lanterns and streaking clay shooting stars on Sunday night. Morris Burrowbright is a small, round, velvety charcoal-grey mole with tiny dot eyes, big pink spade paws and a bright pink star-shaped nose with twenty-two little feelers, carrying a cardboard-tube spyglass painted with red stripes. Mama Velvetine is a larger grey mole with a white apron, oven mitts and a floury snout. Snibby is a tiny white bunny with a pink nose. The pebble jar is a glass jar on the windowsill that fills by one pebble each page from Monday to Sunday. Funny, warm and tactile.',
  scenes: [
    'Buttercup Knoll: Morris the star-nosed mole holding his striped cardboard spyglass; the child beside an empty pebble jar.',
    'Monday: one pebble in the jar; Morris proudly pointing his spyglass at a dandelion; Mama Velvetine raising a floury eyebrow from the tunnel.',
    'Tuesday: two pebbles; Morris waving both paws at a stripy sock on the washing line.',
    'Wednesday: three pebbles; Morris holding the picnic sign upside down, then bumping into a gooseberry bush.',
    'Thursday: four pebbles; Morris on his molehill calling “All clear!” while a big spotty cow strolls past behind him.',
    'Friday: five pebbles; buns rolling down the bakery tunnel; Mama wiping her floury snout, thinking.',
    'Saturday: six pebbles; a warm moonberry bun on a plate; Morris squinting at it through the spyglass.',
    'Mama hugging Morris gently; his star nose drooping; the bun steaming between them.',
    'Morris sniffing the bun, eyes closed; a close-up of his star nose with tiny feelers.',
    'Sunday night: seven pebbles; shooting stars; the lanterns blown out; picnic friends in the dark looking around.',
    'The child whispering to Morris; Morris putting down his spyglass, star nose wiggling.',
    'Morris leading a line of friends through the dark meadow, nose first; Snibby asleep in a flowerpot; everyone cheering.',
    'The full jar of seven pebbles; Morris wearing a Night Sniffer ribbon; the owl holding the striped spyglass.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 8,
      ask: 'Morris’s nose is drooping. What should {name} do: give Morris a hug, or hold the bun up to sniff?',
      options: [
        {
          icon: '🤗',
          label: 'Give a hug',
          line: '{name} gives Morris a soft, velvety hug.',
        },
        {
          icon: '🥐',
          label: 'Hold up the bun',
          line: '{name} holds the warm bun right under Morris’s nose.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'It’s dark and Snibby is lost! What should {name} do: ask everyone to be quiet, or call for Morris?',
      options: [
        {
          icon: '🤫',
          label: 'Everyone, shh!',
          line: '“Everybody, shh!” says {name}. The meadow goes still.',
        },
        {
          icon: '🐾',
          label: 'Call for Morris',
          line: '“Morris, we need you!” calls {name} into the dark.',
        },
      ],
    },
  ],
} satisfies StarterStory;
