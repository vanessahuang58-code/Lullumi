import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, Wendeline!',
  'Lions. Shade. Hot!',
  'Ears up! Breathe slow.',
  '{name} says, “Slower.”',
  'Yawn. No claws!',
  'Droopy ears.',
  'PLOP! PLOP! PLOP!',
  'Scared of us? Wait and see!',
  'ROAR! No water.',
  'Drip… gurgle!',
  'Dig, dig, dig!',
  'SPLOOSH!',
  'Turns for everyone!',
  'Ears up, lion!',
  'Shade for all.',
  'Big in little me!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} meets Wendeline. She’s a little hare. Her ears are so long that she ties them in a bow!',
  'It’s very hot. But the lions won’t share! They take all the shade, and all the water in the pool.',
  'The hares want Wendeline to go up on the Talking Rock and talk to the lions. She’s scared. She says, “Ears up, breathe slow, wait and see!”',
  'She talks much too fast! “Slower,” whispers {name}. So she tries again. “Everyone… gets… a turn.”',
  'The biggest lion yawns. “That’s nice,” he says. “But you have no claws. You can’t make us share!”',
  'The hares hop away. They’re so sad. “We’re too small,” says Wendeline. “We can’t do anything.”',
  'They hop by a pond. PLOP! PLOP! All the frogs jump in the water. They’re scared!',
  '“They’re scared of US?” asks Wendeline. “You look big to them!” says {name}. That makes her feel brave.',
  'It gets even hotter. Now the pool dries up! The lions roar at it. But there’s no more water.',
  'Wendeline’s long ears hear something. Drip… gurgle… “There’s water under the ground!” she says.',
  'Dig, dig, dig! The hares dig fast. The frogs show them where the ground is wet.',
  'SPLOOSH! Up comes the cool water! Now the pool is full again. The lions can’t believe it!',
  '“You’re small, but you did what we couldn’t do,” says the big lion. “Everyone gets a turn!”',
  'Now the lion feels small. So Wendeline teaches him her rhyme. “Ears up, breathe slow, wait and see!”',
  'Now they all share the shade and the water. The lions even fan the hares with their tails!',
  '{name} and Wendeline say a new rhyme. “I’m little, but wait and see! There’s something big in me!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Buttonbloom Meadow lives Wendeline Twitchwhisker, a small hare with ears tied in a bow. Today {name} is visiting.',
  'But three lazy lions hog the shade and the Pebble Pool. The hares wait in the hot sun.',
  'The hares write a speech, and Wendeline must read it. Her ears flop. She says, “Ears up tall, breathe in slow…”',
  'At the Talking Rock, Wendeline gabbles, “Everyone-gets-a-turn!” {name} whispers, “Slower.” “Everyone… gets… a turn.”',
  'Lord Mufflemane yawns, curlers in his mane. “Lovely words, bunnies. But words have no claws. Who will make us share?”',
  'The hares hop away with droopy ears. “We’re the smallest, most scaredy animals in the whole meadow,” sniffs Wendeline.',
  'They hop down to the lily pond. PLOP! PLOP! PLOP! All the frogs leap into the water in a fright.',
  '“They’re scared of US?” says Wendeline. {name} grins. “Everyone is big to somebody.” “I may be small, but wait and see!”',
  'Then the hot days dry up the Pebble Pool. The lions roar and scratch at the mud. No water.',
  'Wendeline’s long ears untie and swivel. Drip… gurgle… “There’s water under the Talking Rock! I can hear it!”',
  'Dig, dig, dig! The hares dig with their quick paws, and the frogs hop ahead to find the damp spots.',
  'SPLOOSH! Cool, clear water bubbles up and fills the Pebble Pool. The lions’ mouths fall open.',
  '“You have no claws,” says Lord Mufflemane, “but you showed us what you can do. Turns for everyone.”',
  'Now the big lion feels small. Wendeline teaches him her rhyme. “I may be big, but wait and see!”',
  'Now everyone takes turns in the shade and at the pool. The lions even fan the hares with their tails.',
  'At the next meeting, the tiniest frog speaks, and everyone listens. {name} says, “There’s something big in little me!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Buttonbloom Meadow lives Wendeline Twitchwhisker, a small hare with very long ears. When she’s nervous, she ties them in a bow and talks super fast. Today {name} is visiting.',
  'Every afternoon, three lazy lions hog the shade of the Sleepy Tree and the cool Pebble Pool. The hares wait in the hot sun. “It’s not fair,” they grumble.',
  'Wendeline must read the hares’ speech. Her ears flop into a bow. She says: “Ears up tall, breathe in slow. I may be small, but wait and see!”',
  'At the Talking Rock, Wendeline gabbles, “Everyone-should-get-a-turn-please!” {name} whispers, “Slower.” So she says it again, slowly. “Everyone… should… get… a turn.” It’s a very good speech.',
  'Lord Mufflemane yawns, curlers in his mane. “Lovely words, bunnies. But words have no claws. Who’s going to make us share?” The lions chuckle and roll over.',
  'The hares hop away with droopy ears. “We’re the smallest, most scaredy animals in the whole meadow,” sniffs Wendeline. She tries her rhyme, but it comes out all wobbly.',
  'They hop down to the lily pond to sulk. PLOP! PLOP! PLOP! All the Plopsworth frogs leap into the water in a fright, and peek out with goggly eyes.',
  '“They’re scared of US?” gasps Wendeline. {name} grins. “Everyone is big to somebody.” Wendeline’s ears spring up. “I may be small, but wait and see!”',
  'Back home, the Pebble Pool has dried up. The lions roar at it and scratch the mud with their claws. No water. Not one drop. Lord Mufflemane’s curlers droop.',
  'Wendeline’s long ears untie and swivel this way and that. Drip… drip… gurgle. “There’s water under the Talking Rock!” she whispers. “I can hear it!”',
  'Dig, dig, dig! The hares dig with their quick paws. The frogs hop ahead to find the damp spots. The lions just watch, with their mouths open.',
  'SPLOOSH! Cool, clear water bubbles up from under the rock and fills the Pebble Pool to the very top. Everybody drinks. Even the lions say, “Ahhh.”',
  'Lord Mufflemane clears his throat. “You have no claws,” he says, “but you showed us what you can do. Your speech was right. Turns for everyone.”',
  'Now the big lion feels small and silly, and his nose goes pink. Wendeline teaches him her rhyme. “Ears up tall, breathe in slow,” he rumbles. “I may be big, but wait and see!”',
  'Now everyone takes turns in the shade and at the pool. There’s a turns chart on the Talking Rock. The lions even fan the hares with their tufty tails.',
  'At the next meeting, the tiniest frog speaks, and everyone listens. {name} and Wendeline say, “I may be small, but wait and see: there’s something big in little me!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Buttonbloom Meadow lives Wendeline Twitchwhisker, a small hare with very long ears and a notebook full of speeches. When she’s nervous, she ties her ears in a bow and talks super fast. Today {name} is visiting.',
  'Every afternoon, three lazy lions hog the shade of the Sleepy Tree and the cool Pebble Pool. The hares wait and wait in the hot sun, panting. “It’s not fair,” they grumble.',
  'Wendeline must read the hares’ speech. Her ears flop into a bow. She says her little rhyme: “Ears up tall, breathe in slow, wiggle my nose and wiggle my toe. I may be small, but wait and see!”',
  'At the Talking Rock, Wendeline gabbles, “Everyone-should-get-a-turn-please-thank-you!” {name} whispers, “Slower.” So she says it again, slowly. “Everyone… should… get… a turn.” It’s a very good speech.',
  'Lord Mufflemane yawns, with pink curlers in his enormous mane. “Lovely words, bunnies. But words have no claws and no roar. Who’s going to make us share?” The lions chuckle and roll over.',
  'The hares hop away with droopy ears. “We’re the smallest, most scaredy animals in the whole meadow,” sniffs Wendeline. She tries her rhyme, but it comes out all wobbly.',
  'They hop down to the lily pond to sulk. PLOP! PLOP! PLOP! All the Plopsworth frogs leap into the water in a fright, and peek out with goggly eyes. “Eek! Giant ears!”',
  '“They’re scared of US?” gasps Wendeline. {name} grins. “Everyone is big to somebody.” Wendeline’s ears spring up. “Ears up tall, breathe in slow. I may be small, but wait and see!”',
  'Back home, the hot days have dried up the Pebble Pool. The lions roar at it. They scratch the mud with their big claws. No water. Not one drop. Lord Mufflemane’s curlers droop sadly.',
  'Wendeline’s long ears untie themselves and swivel this way and that. Drip… drip… gurgle. “There’s water under the Talking Rock!” she whispers. “I can hear it running!”',
  'Dig, dig, dig! The hares dig with their quick paws, all together. The frogs hop ahead to find the damp spots. “Here! Ribbit! Here!” The lions just watch, mouths open.',
  'SPLOOSH! Cool, clear water bubbles up from under the rock and fills the Pebble Pool right to the top. Everybody drinks, hares first. Even the lions say, “Ahhh.”',
  'Lord Mufflemane clears his throat. “Ahem. You have no claws,” he says, “but you showed us what you can do. That speaks louder than a roar. Your speech was right. Turns for everyone.”',
  'Now the big lion feels small and silly, and his nose goes pink. So Wendeline teaches him her rhyme. “Ears up tall, breathe in slow,” he rumbles. “I may be big, but wait and see!”',
  'Now everyone takes turns in the shade and at the pool. There’s a turns chart on the Talking Rock, in Wendeline’s neatest writing. The lions even fan the hares with their tufty tails.',
  'At the next meeting, the tiniest frog wants to speak, and everyone listens. {name} and Wendeline say together, “I may be small, but wait and see: there’s something big in little me!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In Buttonbloom Meadow lives Wendeline Twitchwhisker, a small hare with very long ears and a notebook full of speeches she has never read out loud. When she’s nervous, she ties her ears in a bow and talks super fast. Today {name} is visiting.',
  'Every afternoon, three lazy lions hog the shade of the Sleepy Tree and the cool Pebble Pool, and snore like thunder. The hares wait and wait in the hot sun, panting and squinting. “It’s not fair,” they grumble.',
  'So the hares write a speech, and Wendeline must read it. Her ears flop into a bow. She says her little rhyme: “Ears up tall, breathe in slow, wiggle my nose and wiggle my toe. I may be small, but wait and see!”',
  'At the Talking Rock, Wendeline gabbles, “Everyone-should-get-a-turn-please-thank-you-goodbye!” {name} whispers, “Slower.” So she takes a breath and says it again, slowly. “Everyone… should… get… a turn.” It’s a very good speech.',
  'Lord Mufflemane yawns a huge, rumbly yawn, with pink curlers in his enormous golden mane. “Lovely words, bunnies. But words have no claws, no teeth and no roar. Who’s going to make us share?” The lions chuckle and roll over.',
  'The hares hop away with droopy ears. “We’re the smallest, most scaredy animals in the whole meadow,” sniffs Wendeline. She tries her little rhyme, but it comes out all wobbly, like jelly on a bumpy cart.',
  'They hop down to the lily pond to sulk. PLOP! PLOP! PLOP! All the Plopsworth frogs leap into the water in a terrible fright, then peek out with goggly eyes. “Eek!” squeaks one. “Giant ears!”',
  '“They’re scared of US?” gasps Wendeline. {name} grins. “Everyone is big to somebody. And your ears can hear things nobody else can.” Wendeline’s ears spring up. “Ears up tall, breathe in slow. I may be small, but wait and see!”',
  'Back home, the hot days have dried up the Pebble Pool. The lions roar at it, very crossly. They scratch the cracked mud with their big claws. No water. Not one drop. Lord Mufflemane’s curlers droop sadly.',
  'Wendeline’s long ears untie themselves and swivel this way and that, like two furry radios. Drip… drip… gurgle. “There’s water under the Talking Rock!” she whispers. “I can hear it running, deep down!”',
  'Dig, dig, dig! The hares dig with their quick paws, all together, dirt flying everywhere. The frogs hop ahead to find the damp spots. “Here! Ribbit! Over here!” The lions just watch, with their mouths hanging open.',
  'SPLOOSH! Cool, clear water bubbles up from under the rock and fills the Pebble Pool right to the brim. Everybody drinks, the hares first. Even the lions lap and slurp and sigh, “Ahhh.”',
  'Lord Mufflemane clears his throat. “Ahem. You have no claws,” he says, “but you showed us what you can do, and that speaks louder than any roar. Your speech was right all along. Turns for everyone.”',
  'Now the big lion feels small and silly, and his nose goes pink under his curlers. So Wendeline teaches him her rhyme. “Ears up tall, breathe in slow,” he rumbles, very quietly. “I may be big, but wait and see!”',
  'Now everyone takes turns in the shade and at the pool. There’s a turns chart on the Talking Rock, in Wendeline’s neatest writing. The lions even fan the hares with their tufty tails while they nap.',
  'At the next meeting, the tiniest frog wants to speak, and the whole meadow listens. {name} and Wendeline say together, ears up tall, “I may be small, but wait and see: there’s something big in little me!”',
];

export default {
  id: 'wendeline-twitchwhisker-has-no-claws',
  title: 'Wendeline Twitchwhisker Has No Claws (But Wait and See)',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'feelings-song',
  touches: ['feelings-strategy', 'small-outsmarts-big'],
  source: { tale: 'The Hares and the Lions', origin: "Aesop's Fables (Townsend no. 212)" },
  blurb:
    'Wendeline the hare makes a brave speech about turns in the shade, and the lions just yawn: “Words have no claws, bunnies.” With a little rhyme, some very scared frogs and {name} beside her, Wendeline finds out what her long ears can do.',
  lesson:
    'Saying what is fair is a brave start, and showing what you can do helps everyone listen.',
  artStyle:
    'Cut-paper collage with crayon and painted-paper textures on a warm sunny meadow: buttercup yellow, grass green, sky blue and terracotta, with the hot sun as a big orange paper circle and the shade of the Sleepy Tree as a cool blue-green pool of tissue paper. Buttonbloom Meadow has a wide flat Talking Rock with a few pebbles on it, a single spreading Sleepy Tree, the round Pebble Pool (cracked and dry in the middle of the story, full and sparkling at the end) and a lily pond at the bottom of the hill. Wendeline Twitchwhisker is a small, sandy-brown hare with a white tummy, enormous ears that tie themselves into a floppy bow when she is nervous and stand straight up when she is brave, a twitchy pink nose, and a small red notebook; her song is shown as a little ribbon of music notes. Lord Mufflemane is a huge, lazy, golden lion with a giant puffy mane full of pink hair curlers, sleepy half-shut eyes, and a nose that turns pink when he is embarrassed; his two lion cousins are smaller, also yawning, one with a sleep mask. The Plopsworth frogs are round green frogs with goggly eyes, the tiniest one wearing a lily-pad hat.',
  scenes: [
    'Buttonbloom Meadow: Wendeline with her ears in a bow and a red notebook, waving to the child.',
    'Three lions snoring in the shade of the Sleepy Tree beside the Pebble Pool; the hares squinting in the hot sun.',
    'Inside the burrow: the hares writing a speech; Wendeline’s ears flopping into a bow; a ribbon of song notes.',
    'Wendeline on the Talking Rock, words tumbling out in a jumble; the child whispering beside her.',
    'Lord Mufflemane in pink curlers, mid-yawn; the lions chuckling and rolling over.',
    'The hares hopping away with drooping ears; a wobbly ribbon of song notes.',
    'The lily pond: frogs leaping in all directions, PLOP PLOP PLOP, then peeking out with goggly eyes.',
    'Wendeline’s ears springing straight up; the child grinning; a tiny frog pointing at her huge ears.',
    'The Pebble Pool dried and cracked; lions roaring and scratching the mud; curlers drooping.',
    'Wendeline with her ears swivelling, eyes closed, listening; little sound lines coming up from under the Talking Rock.',
    'The hares digging together with dirt flying, frogs hopping ahead to damp spots, lions watching with mouths open.',
    'SPLOOSH: clear water bubbling up and filling the pool; everyone drinking, hares first.',
    'Lord Mufflemane clearing his throat in front of the hares, looking sheepish.',
    'The big lion, nose pink, singing the little song with Wendeline, curlers wobbling.',
    'A turns chart on the Talking Rock; hares napping in the shade while lions fan them with their tails.',
    'A meeting at the Talking Rock: the tiniest frog in a lily-pad hat speaking; everyone listening; the child and Wendeline singing.',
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
      ask: 'Wendeline is so nervous! How can {name} help: hold her paw, or do the rhyme together?',
      options: [
        {
          icon: '🤝',
          label: 'Hold her paw',
          line: 'A paw to hold helps a lot. Up onto the Talking Rock they go.',
        },
        {
          icon: '🎵',
          label: 'Say it together',
          line: 'Ears up tall, breathe in slow, together. Up onto the Talking Rock they go.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Water is down there! What should {name} do: start digging, or fetch the frogs to help?',
      options: [
        {
          icon: '🕳️',
          label: 'Start digging',
          line: 'Scoop, scoop! The first paws start to dig.',
        },
        {
          icon: '🐸',
          label: 'Fetch the frogs',
          line: 'Hop, hop! The frogs come running to help.',
        },
      ],
    },
  ],
} satisfies StarterStory;
