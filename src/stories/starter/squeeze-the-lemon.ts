import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Up, up, tower!',
  'CRASH! Storm is mad.',
  'Squeeze! One, two, three, four!',
  'Mad drips away.',
  'Hey! My turn!',
  'Squeeze! One, two, three, four!',
  '“My turn, please.”',
  'Plop! Lolly in sand.',
  'Storm sings it!',
  '{name} shares half.',
  'A real lemon!',
  'Lemonade. Ahhh.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Storm the wolf build a tall, tall tower.',
  'CRASH! It falls down. Storm feels mad, mad, MAD!',
  '{name} sings, “Squeeze a lemon tight and count to four!”',
  'Squeeze! One, two, three, four. The mad drips away.',
  'Then Bosco the bear cub, humming with his eyes shut, takes Storm’s turn!',
  'Storm wants to roar. {name} sings the lemon song again.',
  '“Bosco, it was my turn,” says Storm. Bosco opens his eyes. “Oops! Sorry!”',
  'Plop! Storm’s lemon lolly falls in the sand. Mad again!',
  'But this time, Storm sings the lemon song all alone!',
  '{name} shares half a lolly. Storm feels better.',
  'By the gate grows a lemon tree. A real lemon!',
  '{name} and Storm squeeze it into lemonade. “Ahhh,” says Storm.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the sandpit at Thimble Park, {name} and Storm the wolf build a block tower. Up, up, up it goes. Storm always puts the big red block on top.',
  'The red block wobbles… CRASH! Storm’s ears go hot. Her tail goes stiff. She feels mad, mad, MAD!',
  '{name} sings a little song: “When you feel so mad you want to roar, squeeze a lemon tight and count to four!”',
  'Storm squeezes a pretend lemon in her paws. One, two, three, four. She lets go, and the mad drips away.',
  'Then it’s time for the Big Red Swing. Storm waits and waits. But Bosco the bear cub, humming with his eyes shut, jumps on first!',
  'Storm’s tail goes stiff again. She wants to roar. {name} starts the song, and Storm joins in. Squeeze! One, two, three, four.',
  'Now Storm can find her words. “Bosco, it was my turn.” “Oops!” says Bosco. “I hum with my eyes shut. Sorry! You go first.”',
  'At snack time, Storm’s lemon lolly slips off its stick. Plop! Into the sand. This is the biggest mad of all!',
  '{name} opens a mouth to sing. But Storm holds up a paw. She sings the whole lemon song all by herself!',
  'Squeeze! One, two, three, four. Storm is still a little sad. So {name} breaks a lolly in half and shares.',
  'By the park gate grows a lemon tree. A real lemon is lying in the grass, round and yellow.',
  'At home, {name} and Storm squeeze it into lemonade with lots of honey. “Next time you feel mad,” says Storm, “I’ll sing it for you.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In the sandpit at Thimble Park, {name} and Storm the wolf are building a block tower. Up, up, up it goes, taller than the bucket! Storm always, always puts the big red block on top.',
  'The heavy red block wobbles… CRASH! The blocks tumble into the sand. Storm’s ears go hot. Her tail goes stiff. She feels mad, mad, MAD, and she wants to ROAR.',
  'But {name} knows a little song. “When you feel so mad you want to roar, squeeze a lemon tight and count to four!” Can you sing it too?',
  'Storm squeezes a pretend lemon in her paws, tight, tight, tight. One, two, three, four. She lets go, and the mad drips away like lemon juice.',
  'Then it’s time for the Big Red Swing. Storm waits in the line, and waits, and waits. It’s nearly her turn! But Bosco the bear cub, humming with his eyes shut, jumps on first!',
  'Storm’s tail goes stiff again. A roar is coming. {name} starts the song, “When you feel so mad…” and Storm joins in. Squeeze! One, two, three, four.',
  'With the mad squeezed out, Storm can find her words. “Bosco, it was my turn.” Bosco’s ears droop. “Oops! I hum with my eyes shut. I didn’t see you. Sorry!”',
  'At snack time, Storm’s yellow lemon lolly slips right off its stick. Plop! Into the sand. Sandy lolly. This is the biggest mad of all, and her fur puffs up.',
  '{name} takes a big breath to start the song. But Storm holds up a paw. She sings the whole lemon song all by herself! Everyone, sing it with her!',
  'Squeeze! One, two, three, four. The roar is gone. Storm is still a little bit sad about the lolly. So {name} breaks a lolly in half, and shares.',
  'On the way home, by the park gate, there grows a real lemon tree. A real lemon is lying in the grass, round and yellow, as if it has been waiting.',
  'At home, {name} and Storm squeeze it into lemonade, with lots of honey. “Next time you feel mad,” says Storm, sipping, “I’ll sing the lemon song for you.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In the sandpit at Thimble Park, {name} and Storm the wolf are building a block tower. Up, up, up it goes, taller than Storm’s pointy ears, taller than the bucket, nearly as tall as the slide! And Storm always, always puts the big red block on top.',
  'The heavy red block wobbles… CRASH! The blocks tumble into the sand. Storm’s ears go hot. Her tail goes stiff. Her paws curl up. She feels mad, mad, MAD, and she wants to ROAR.',
  'But {name} knows a little song for big mad feelings. “When you feel so mad you want to roar, squeeze a lemon tight and count to four!” Can you sing it too?',
  'Storm squeezes a pretend lemon in her paws, tight, tight, tight, until her paws shake. One, two, three, four. She lets go, and the mad drips away like lemon juice.',
  '“We can build it again,” says Storm, “wider at the bottom, and the red block at the bottom too.” Then it’s time for the Big Red Swing. Storm waits in the line, and waits. Nearly her turn! But Bosco the bear cub, humming with his eyes shut, jumps on first!',
  'Storm’s tail goes stiff again. A roar is rumbling up inside her. {name} starts the song, “When you feel so mad…” and Storm joins in. Squeeze! One, two, three, four.',
  'With the mad squeezed out, Storm can find her words instead of a roar. “Bosco, it was my turn.” Bosco’s ears droop. “Oops! I hum with my eyes shut. I didn’t see you there. Sorry!”',
  'At snack time, Storm’s yellow lemon lolly slips right off its stick. Plop! Into the sand. Sandy lolly. This is the biggest mad of all. Her fur puffs up like a dandelion clock.',
  '{name} takes a big breath to start the song. But Storm holds up one paw. “I know it,” she says. And she sings the whole lemon song all by herself! Everyone, sing it with her!',
  'Squeeze! One, two, three, four. The roar is gone. Storm is still a little bit sad about the lolly, and that’s okay. So {name} breaks a lolly in half, and shares.',
  'On the way home, by the park gate, there grows a real lemon tree with shiny leaves. A real lemon is lying in the grass, round and yellow, as if it has been waiting for them.',
  'At home, {name} and Storm squeeze it into lemonade, with lots of honey and a little ice. “Next time you feel mad,” says Storm, sipping slowly, “I’ll sing the lemon song for you.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In the sandpit at Thimble Park, {name} and Storm the wolf are building a block tower. Up, up, up it goes, taller than Storm’s pointy ears, taller than the bucket, nearly as tall as the slide! Storm puts the big red block on top, like always. Always, always.',
  'The heavy red block wobbles… CRASH! The blocks tumble into the sand. Storm’s ears go hot. Her tail goes stiff. Her paws curl up into tight little balls. She feels mad, mad, MAD, and she wants to ROAR.',
  'But {name} knows a little song for big mad feelings, the kind that fill you right up to the ears. “When you feel so mad you want to roar, squeeze a lemon tight and count to four!” Can you sing it too?',
  'Storm squeezes a pretend lemon in her paws, tight, tight, tight, until her paws shake. One, two, three, four. Then she lets go, and the mad drips away like lemon juice, drip, drip, drip.',
  '“We can build it again,” says Storm, “wider at the bottom, and the red block at the bottom too.” Then it’s time for the Big Red Swing. Storm waits in the line, and waits, and waits. Nearly her turn! But Bosco the bear cub, humming with his eyes shut, jumps on first!',
  'Storm’s tail goes stiff again. A roar is rumbling up inside her, like thunder far away. {name} starts the song, “When you feel so mad…” and Storm joins in for the end. Squeeze! One, two, three, four.',
  'With the mad squeezed out, Storm can find her words instead of a roar. “Bosco, it was my turn.” Bosco’s round ears droop. “Oops! I always hum with my eyes shut, so I didn’t see you there. Sorry! You go first.”',
  'At snack time, Storm’s yellow lemon lolly slips right off its stick. Plop! Into the sand. A sandy, crunchy lolly. This is the biggest mad of all. Her fur puffs up like a dandelion clock.',
  '{name} takes a big breath to start the song. But Storm holds up one paw. “Wait. I know it,” she says. And she sings the whole lemon song all by herself, loud and proud! Everyone, sing it with her!',
  'Squeeze! One, two, three, four. The roar is gone. Storm is still a little bit sad about the lolly, and that’s okay; sad can stay a while. So {name} breaks a lolly carefully in half, and shares.',
  'On the way home, by the creaky park gate, there grows a real lemon tree with shiny dark leaves. A real lemon is lying in the grass, round and yellow and bumpy, as if it has been waiting for them all day.',
  'At home, {name} and Storm squeeze it into lemonade, with lots of honey and a little clinking ice. “Next time you feel mad,” says Storm, sipping slowly, “I’ll sing the lemon song for you.” And she does, right then, just for practice.',
];

export default {
  id: 'squeeze-the-lemon',
  title: 'When You Feel Mad, Squeeze the Lemon',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'feelings-song',
  touches: ['feelings-strategy', 'shout-along'],
  blurb:
    'When Storm the wolf’s tower falls and her turn gets skipped, {name} teaches her a little lemon song for big mad feelings. By the third mad moment, Storm sings it herself.',
  lesson: 'When you feel mad, squeeze tight, count to four and let it go; then find your words.',
  artStyle:
    'Bright, soft-edged picture-book art in crayon and watercolor wash, like a sunny afternoon drawn with chunky wax crayons: a small town park with a sandpit, a big red swing on chains, a green slide, a creaky iron gate and a lemon tree with shiny dark leaves. Lemon yellow, sky blue and tomato red. Storm is a small grey wolf pup with pointy ears and a bushy tail, drawn with simple shapes so her feelings show in her ears and tail (hot red ears and a stiff tail when mad, droopy soft tail when calm). Bosco is a round brown bear cub in green dungarees. Little yellow drops float away from Storm’s paws whenever she lets the pretend lemon go. Warm, gentle, never scary.',
  scenes: [
    '{name} and Storm building a tall block tower in the Thimble Park sandpit.',
    'The tower crashing; Storm with red ears and a stiff tail.',
    '{name} singing, hands squeezing a pretend lemon; music notes in the air.',
    'Storm’s paws opening; little yellow drops floating away.',
    'Bosco the bear cub jumping onto the Big Red Swing ahead of Storm.',
    'Storm and {name} squeezing pretend lemons together, counting on fingers.',
    'Storm talking to Bosco; Bosco with drooping ears, stepping off the swing.',
    'A lemon lolly lying in the sand; Storm’s fur puffed up.',
    'Storm holding up a paw and singing proudly on her own.',
    '{name} sharing half a lolly with Storm on a bench.',
    'A real lemon in the grass under the lemon tree by the park gate.',
    '{name} and Storm sipping lemonade at a kitchen table.',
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
      ask: 'What should {name} and Storm put on top of the new tower: a tiny flag, or a pinecone?',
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
      ask: 'How should {name} and Storm go home from the park: hopping, or tiptoeing?',
      options: [
        {
          icon: '🐇',
          label: 'Hopping',
          line: '{name} and Storm hop, hop, hop all the way to the gate.',
        },
        {
          icon: '🤫',
          label: 'Tiptoeing',
          line: '{name} and Storm tiptoe, tiptoe all the way to the gate.',
        },
      ],
    },
  ],
} satisfies StarterStory;
