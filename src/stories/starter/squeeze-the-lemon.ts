import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Up, up, tower!',
  'CRASH! Luna is mad.',
  'Squeeze! One, two, three, four!',
  'Mad drips away.',
  'Hey! My turn!',
  'Squeeze! One, two, three, four!',
  '“My turn, please.”',
  'Plop! Lolly in sand.',
  'Luna sings it!',
  '{name} shares half.',
  'A real lemon!',
  'Lemonade. Ahhh.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Luna the wolf pup are at the park. They’re making a tall tower out of blocks. Luna puts a big red block on top.',
  'CRASH! The tower falls down! Luna’s ears get hot. She feels mad, mad, MAD!',
  '{name} knows a song that helps. “When you feel so mad you want to roar, squeeze a lemon tight and count to four!”',
  'There’s no real lemon. Luna just makes believe. She squeezes her paws tight. One, two, three, four. Then she lets go. Now she’s not so mad!',
  'Next, Luna waits for her turn on the swing. But Bosco the bear cub gets on first! He’s humming with his eyes shut, so he doesn’t see her.',
  'Luna is mad again. She wants to roar! So {name} starts to sing, and Luna sings, too. She squeezes her paws. One, two, three, four.',
  'Now Luna can use her words. “Bosco, it was my turn.” Bosco opens his eyes. “Oops! I’m sorry. I didn’t see you! You can go first.”',
  'Then it’s snack time. Luna has a lemon ice pop. Plop! It falls in the sand. Oh no! Now Luna is so, so mad!',
  '{name} is going to sing. But this time, Luna sings all by herself! She squeezes her paws and counts to four.',
  'Luna isn’t mad now, but she’s still a little sad. So {name} gives her half of another ice pop. That helps!',
  'On the way home, they see a lemon tree. There’s a lemon on the grass. It’s a real one!',
  'At home, they squeeze the real lemon and make lemonade. Yum! “Next time you feel mad,” says Luna, “I’ll sing the song for you.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the sandpit at Thimble Park, {name} and Luna the wolf pup build a block tower. Up, up, up it goes. Luna always puts the big red block on top.',
  'The red block wobbles… CRASH! Luna’s ears go hot. Her tail goes stiff. She feels mad, mad, MAD!',
  '{name} sings a little song: “When you feel so mad you want to roar, squeeze a lemon tight and count to four!”',
  'Luna squeezes a pretend lemon in her paws. One, two, three, four. She lets go, and the mad drips away. Squeezing and counting give a big, hot mad somewhere to go.',
  'Then it’s time for the Big Red Swing. Luna waits and waits. But Bosco the bear cub, humming with his eyes shut, jumps on first!',
  'Luna’s tail goes stiff again. She wants to roar. {name} starts the song, and Luna joins in. Squeeze! One, two, three, four.',
  'Now Luna can find her words. “Bosco, it was my turn.” “Oops!” says Bosco. “I hum with my eyes shut. Sorry! You go first.”',
  'At snack time, Luna’s lemon lolly slips off its stick. Plop! Into the sand. This is the biggest mad of all!',
  '{name} opens a mouth to sing. But Luna holds up a paw. She sings the whole lemon song all by herself!',
  'Squeeze! One, two, three, four. Luna is still a little sad. So {name} breaks a lolly in half and shares.',
  'By the park gate grows a lemon tree. A real lemon is lying in the grass, round and yellow.',
  'At home, {name} and Luna squeeze it into lemonade with lots of honey. “Next time you feel mad,” says Luna, “I’ll sing it for you.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In the sandpit at Thimble Park, {name} and Luna the wolf pup are building a block tower. Up, up, up it goes, taller than the bucket! Luna always, always puts the big red block on top.',
  'The heavy red block wobbles… CRASH! The blocks tumble into the sand. Luna’s ears go hot. Her tail goes stiff. She feels mad, mad, MAD, and she wants to ROAR.',
  'But {name} knows a little song. “When you feel so mad you want to roar, squeeze a lemon tight and count to four!” Can you sing it too?',
  'Luna squeezes a pretend lemon in her paws, tight, tight, tight. One, two, three, four. She lets go, and the mad drips away like lemon juice.',
  'Then it’s time for the Big Red Swing. Luna waits in the line, and waits, and waits. It’s nearly her turn! But Bosco the bear cub, humming with his eyes shut, jumps on first!',
  'Luna’s tail goes stiff again. A roar is coming. {name} starts the song, “When you feel so mad…” and Luna joins in. Squeeze! One, two, three, four.',
  'With the mad squeezed out, Luna can find her words. “Bosco, it was my turn.” Bosco’s ears droop. “Oops! I hum with my eyes shut. I didn’t see you. Sorry!”',
  'At snack time, Luna’s yellow lemon lolly slips right off its stick. Plop! Into the sand. Sandy lolly. This is the biggest mad of all, and her fur puffs up.',
  '{name} takes a big breath to start the song. But Luna holds up a paw. She sings the whole lemon song all by herself! Everyone, sing it with her!',
  'Squeeze! One, two, three, four. The roar is gone. Luna is still a little bit sad about the lolly. So {name} breaks a lolly in half, and shares.',
  'On the way home, by the park gate, there grows a real lemon tree. A real lemon is lying in the grass, round and yellow, as if it has been waiting.',
  'At home, {name} and Luna squeeze it into lemonade, with lots of honey. “Next time you feel mad,” says Luna, sipping, “I’ll sing the lemon song for you.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In the sandpit at Thimble Park, {name} and Luna the wolf pup are building a block tower. Up, up, up it goes, taller than Luna’s pointy ears, taller than the bucket, nearly as tall as the slide! And Luna always, always puts the big red block on top.',
  'The heavy red block wobbles… CRASH! The blocks tumble into the sand. Luna’s ears go hot. Her tail goes stiff. Her paws curl up. She feels mad, mad, MAD, and she wants to ROAR.',
  'But {name} knows a little song for big mad feelings. “When you feel so mad you want to roar, squeeze a lemon tight and count to four!” Can you sing it too?',
  'Luna squeezes a pretend lemon in her paws, tight, tight, tight, until her paws shake. One, two, three, four. She lets go, and the mad drips away like lemon juice.',
  '“We can build it again,” says Luna, “wider at the bottom, and the red block at the bottom too.” Then it’s time for the Big Red Swing. Luna waits in the line, and waits. Nearly her turn! But Bosco the bear cub, humming with his eyes shut, jumps on first!',
  'Luna’s tail goes stiff again. A roar is rumbling up inside her. {name} starts the song, “When you feel so mad…” and Luna joins in. Squeeze! One, two, three, four.',
  'With the mad squeezed out, Luna can find her words instead of a roar. “Bosco, it was my turn.” Bosco’s ears droop. “Oops! I hum with my eyes shut. I didn’t see you there. Sorry!”',
  'At snack time, Luna’s yellow lemon lolly slips right off its stick. Plop! Into the sand. Sandy lolly. This is the biggest mad of all. Her fur puffs up like a dandelion clock.',
  '{name} takes a big breath to start the song. But Luna holds up one paw. “I know it,” she says. And she sings the whole lemon song all by herself! Everyone, sing it with her!',
  'Squeeze! One, two, three, four. The roar is gone. Luna is still a little bit sad about the lolly, and that’s okay. So {name} breaks a lolly in half, and shares.',
  'On the way home, by the park gate, there grows a real lemon tree with shiny leaves. A real lemon is lying in the grass, round and yellow, as if it has been waiting for them.',
  'At home, {name} and Luna squeeze it into lemonade, with lots of honey and a little ice. “Next time you feel mad,” says Luna, sipping slowly, “I’ll sing the lemon song for you.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In the sandpit at Thimble Park, {name} and Luna the wolf pup are building a block tower. Up, up, up it goes, taller than Luna’s pointy ears, taller than the bucket, nearly as tall as the slide! Luna puts the big red block on top, like always. Always, always.',
  'The heavy red block wobbles… CRASH! The blocks tumble into the sand. Luna’s ears go hot. Her tail goes stiff. Her paws curl up into tight little balls. She feels mad, mad, MAD, and she wants to ROAR.',
  'But {name} knows a little song for big mad feelings, the kind that fill you right up to the ears. “When you feel so mad you want to roar, squeeze a lemon tight and count to four!” Can you sing it too?',
  'Luna squeezes a pretend lemon in her paws, tight, tight, tight, until her paws shake. One, two, three, four. Then she lets go, and the mad drips away like lemon juice, drip, drip, drip.',
  '“We can build it again,” says Luna, “wider at the bottom, and the red block at the bottom too.” Then it’s time for the Big Red Swing. Luna waits in the line, and waits, and waits. Nearly her turn! But Bosco the bear cub, humming with his eyes shut, jumps on first!',
  'Luna’s tail goes stiff again. A roar is rumbling up inside her, like thunder far away. {name} starts the song, “When you feel so mad…” and Luna joins in for the end. Squeeze! One, two, three, four.',
  'With the mad squeezed out, Luna can find her words instead of a roar. “Bosco, it was my turn.” Bosco’s round ears droop. “Oops! I always hum with my eyes shut, so I didn’t see you there. Sorry! You go first.”',
  'At snack time, Luna’s yellow lemon lolly slips right off its stick. Plop! Into the sand. A sandy, crunchy lolly. This is the biggest mad of all. Her fur puffs up like a dandelion clock.',
  '{name} takes a big breath to start the song. But Luna holds up one paw. “Wait. I know it,” she says. And she sings the whole lemon song all by herself, loud and proud! Everyone, sing it with her!',
  'Squeeze! One, two, three, four. The roar is gone. Luna is still a little bit sad about the lolly, and that’s okay; sad can stay a while. So {name} breaks a lolly carefully in half, and shares.',
  'On the way home, by the creaky park gate, there grows a real lemon tree with shiny dark leaves. A real lemon is lying in the grass, round and yellow and bumpy, as if it has been waiting for them all day.',
  'At home, {name} and Luna squeeze it into lemonade, with lots of honey and a little clinking ice. “Next time you feel mad,” says Luna, sipping slowly, “I’ll sing the lemon song for you.” And she does, right then, just for practice.',
];

export default {
  id: 'squeeze-the-lemon',
  title: 'When You Feel Mad, Squeeze the Lemon',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'feelings-song',
  touches: ['feelings-strategy', 'shout-along'],
  blurb:
    'When Luna the wolf pup’s tower falls and her turn gets skipped, {name} teaches her a little lemon song for big mad feelings. By the third mad moment, Luna sings it herself.',
  lesson: 'When you feel mad, squeeze tight, count to four and let it go; then find your words.',
  artStyle:
    'Bright, soft-edged picture-book art in crayon and watercolor wash, like a sunny afternoon drawn with chunky wax crayons: a small town park with a sandpit, a big red swing on chains, a green slide, a creaky iron gate and a lemon tree with shiny dark leaves. Lemon yellow, sky blue and tomato red. Luna is a small grey wolf pup with a glowing gold star on her head, pointy ears and a bushy tail, drawn with simple shapes so her feelings show in her ears and tail (hot red ears and a stiff tail when mad, droopy soft tail when calm). Bosco is a round brown bear cub in green dungarees. Little yellow drops float away from Luna’s paws whenever she lets the pretend lemon go. Warm, gentle, never scary.',
  scenes: [
    '{name} and Luna building a tall block tower in the Thimble Park sandpit.',
    'The tower crashing; Luna with red ears and a stiff tail.',
    '{name} singing, hands squeezing a pretend lemon; music notes in the air.',
    'Luna’s paws opening; little yellow drops floating away.',
    'Bosco the bear cub jumping onto the Big Red Swing ahead of Luna.',
    'Luna and {name} squeezing pretend lemons together, counting on fingers.',
    'Luna talking to Bosco; Bosco with drooping ears, stepping off the swing.',
    'A lemon lolly lying in the sand; Luna’s fur puffed up.',
    'Luna holding up a paw and singing proudly on her own.',
    '{name} sharing half a lolly with Luna on a bench.',
    'A real lemon in the grass under the lemon tree by the park gate.',
    '{name} and Luna sipping lemonade at a kitchen table.',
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
      ask: 'What should {name} and Luna put on top of the new tower: a tiny flag, or a pinecone?',
      options: [
        {
          icon: '🚩',
          label: 'A tiny flag',
          line: '{name} sticks a tiny red flag on top of the new tower. It stands!',
        },
        {
          icon: '🌲',
          label: 'A pinecone',
          line: '{name} balances a pinecone on top of the new tower. It stands!',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} and Luna go home from the park: hopping, or tiptoeing?',
      options: [
        {
          icon: '🐇',
          label: 'Hopping',
          line: '{name} and Luna hop, hop, hop all the way to the gate.',
        },
        {
          icon: '🤫',
          label: 'Tiptoeing',
          line: '{name} and Luna tiptoe, tiptoe all the way to the gate.',
        },
      ],
    },
  ],
} satisfies StarterStory;
