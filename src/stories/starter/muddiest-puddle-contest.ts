import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A big muddy puddle!',
  '“Don’t splash the judge.”',
  'Grandad stretches. And stretches.',
  'Ready, steady… SPLOSH!',
  'Doggy flop. SPLOSH!',
  'Little frog. Plip.',
  '“Me next!” Sit. Squelch.',
  'Rain! More mud!',
  'Ready, steady… SPLOSH, {name}!',
  'Oh no. The judge!',
  'Ha, ha! Everyone wins!',
  'Bath time! “Me next!”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It rained all night. Now there’s a big, muddy puddle in town. So they have a contest! Who can make the biggest splash?',
  'Mrs. Quibble picks who wins. She has a very white coat. “Here’s my rule,” she says. “Nobody splash ME!”',
  'Grandad goes first. He has to stretch before he jumps. He stretches. And he stretches. And he stretches!',
  'Ready, set… SPLOSH! Grandad’s splash is huge! So much water flies out of the puddle!',
  'Next is Trundle the dog. He lands on his belly. SPLOSH! Even more water flies out. Now the puddle is small.',
  'Next is a little frog. He does a tiny jump. Plip. What a tiny splash!',
  '“Me next!” shouts little Wilf. He sits down in the last of the mud. Squish! Oh no. There’s no puddle left for {name}!',
  'Everyone has to wait. Grandad tells a very long story. Then, drip, drop! It rains again! The puddle gets bigger and bigger!',
  'Now it’s {name}’s turn. Ready, set… SPLOSH!',
  'It’s the biggest splash of all! Mud flies all over. It lands on Mrs. Quibble! Her white coat isn’t white anymore. Oh dear!',
  'Is she mad? No! Mrs. Quibble laughs and laughs. “I have mud in my eyes! I can’t see who won. So everyone wins!”',
  'What do they win? A big bubble bath! They all need one! “Me next!” says Wilf.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It has rained all night. Now there is the biggest puddle ever on the village green. The sign says: MUDDIEST PUDDLE CONTEST!',
  'Mrs. Quibble is the judge. She has a clipboard and a very white coat. “Rule one,” she says. “Nobody splashes the judge.”',
  'Grandad Coggins goes first. He stretches his arms. He stretches his legs. Grandad is very good at stretching. He is less good at stopping.',
  'At last! Ready, steady… SPLOSH! Grandad’s splash is huge. Half the puddle lands on the bandstand. “Ooh,” says everyone.',
  'Next is Trundle the dog, who does a belly flop. SPLOSH! Now the puddle is really quite small.',
  'Mossbottom the frog is next. Mossbottom does a very tiny jump. Plip. Everyone claps politely.',
  'Then little cousin Wilf, who is two, shouts, “Me next!” Wilf jumps and lands sitting down in the last bit of mud. Squelch.',
  'Now there is no puddle left for {name}! “In my day,” says Grandad, “puddles were muddier.” His story is very long. Then… drip, drip. Rain!',
  'By the end of Grandad’s story, the puddle is back, bigger and muddier than ever. Ready, steady… SPLOSH!',
  'It is the biggest splash in village history. Mud flies everywhere. It lands on Mrs. Quibble, from her hat to her boots.',
  'Nobody says a word. Then Mrs. Quibble starts to laugh. Everyone laughs. “I can’t see a thing,” she says. “So everybody wins!”',
  'The prize is a bubble bath for everybody in the big tin tub. “Me next!” shouts Wilf. “In my day,” says Grandad, “baths were bubblier.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It has rained all night long. Now, in the middle of the village green, there is the biggest, brownest puddle anyone has ever seen. The sign says: MUDDIEST PUDDLE CONTEST. TODAY!',
  'Mrs. Quibble is the judge. She has a clipboard, a whistle and a very clean white coat. “Rule number one,” she says, “and the only rule: nobody splashes the judge.”',
  'Grandad Coggins goes first. He stretches his arms. He stretches his legs. He stretches his eyebrows. Grandad is very good at stretching. He is less good at stopping.',
  'At last! Ready, steady… SPLOSH! Grandad’s splash is enormous. Half the puddle lands on the bandstand. “Ooh,” says everyone. Grandad bows, rather a lot.',
  'Next is Trundle the dog, who does a big belly flop. SPLOSH! Trundle is very pleased. The puddle, however, is now really quite small.',
  'Mossbottom the frog is next. Mossbottom does a very small, very careful jump. Plip. Everyone claps politely. Mossbottom gives a little wave.',
  'Then little cousin Wilf, who is two and wants to do whatever {name} does, shouts, “Me next!” Wilf jumps and lands sitting down in the last bit of mud. Squelch.',
  'Now there is no puddle left for {name} at all! “In my day,” says Grandad, “puddles were much muddier.” His story is very, very long. And then… drip, drip, drip. Rain!',
  'By the end of Grandad’s story, the rain has made the puddle bigger and muddier than ever before. {name} takes a run-up. Ready, steady… SPLOSH!',
  'It is the biggest splash in the whole history of the village. Mud flies up, up, and over. It lands on Mrs. Quibble, from the top of her hat to the tips of her boots.',
  'Nobody says a word. Mrs. Quibble wipes her glasses. Then she starts to laugh, and everyone laughs with her. “I can’t see a single thing,” she says. “So everybody wins!”',
  'The prize is a bubble bath for everybody, in the big tin tub behind the bandstand. “Me next!” shouts Wilf. Grandad sniffs. “In my day,” he says, “baths were much bubblier.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It has rained all night long. Now, in the middle of the village green, there is the biggest, brownest, squelchiest puddle anyone has ever seen. A wobbly sign says: MUDDIEST PUDDLE CONTEST. TODAY!',
  'Mrs. Quibble is the judge. She has a clipboard, a silver whistle and a very clean white coat. “Rule number one,” she says, “and the only rule that matters: nobody splashes the judge.”',
  'Grandad Coggins goes first. He stretches his arms. He stretches his legs. He even stretches his eyebrows. Grandad is very, very good at stretching. He is much less good at stopping.',
  'At last! Ready, steady… SPLOSH! Grandad’s splash is enormous. Half the puddle lands on the bandstand, and a little lands on the vicar. “Ooh,” says everyone. Grandad bows, rather a lot.',
  'Next is Trundle the dog, who does a big, flat belly flop. SPLOSH! Trundle is extremely pleased with himself. The puddle, however, is now really quite small.',
  'Mossbottom the frog is next. Mossbottom does a very small, very careful jump, with pointed toes. Plip. Everyone claps politely. Mossbottom gives a little wave to the crowd.',
  'Then little cousin Wilf, who is two and wants to do absolutely everything {name} does, shouts, “Me next!” Wilf jumps and lands sitting down in the very last bit of mud. Squelch.',
  'Now there is no puddle left for {name} at all! “In my day,” says Grandad, “puddles were much muddier than this.” His story about it is very, very long. And then… drip, drip, drip. Rain!',
  'By the time Grandad’s story is finished, the rain has made the puddle bigger and muddier than it ever was before. For once, a long story was useful. {name} takes a run-up. Ready, steady… SPLOSH!',
  'It is the biggest splash in the whole history of the village. Mud flies up, up, and over the crowd. It lands on Mrs. Quibble, from the top of her hat to the tips of her boots.',
  'Nobody says a word. Mrs. Quibble slowly wipes her glasses. Then her mouth twitches, and she starts to laugh, and everyone laughs with her. “I can’t see a single thing,” she says. “So everybody wins!”',
  'The prize is a bubble bath for everybody, in the big tin tub behind the bandstand. “Me next!” shouts Wilf, already in it. Grandad sniffs. “In my day,” he says, “baths were much bubblier.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It has rained all night long. Now, right in the middle of the village green, there is the biggest, brownest, squelchiest puddle anyone has ever seen. A wobbly hand-painted sign says: MUDDIEST PUDDLE CONTEST. TODAY! BRING WELLIES!',
  'Mrs. Quibble is the judge. She has a clipboard, a silver whistle and a very clean, very white coat. “Rule number one,” she announces, “and the only rule that matters at all: nobody splashes the judge.”',
  'Grandad Coggins goes first. He stretches his arms. He stretches his legs. He even stretches his eyebrows, which nobody knew was possible. Grandad is very, very good at stretching. He is much less good at stopping.',
  'At last! Ready, steady… SPLOSH! Grandad’s splash is enormous. Half the puddle lands on the bandstand, and a little bit lands on the vicar’s sandwich. “Ooh,” says everyone. Grandad bows, rather a lot, to all sides.',
  'Next is Trundle the dog, who does a big, flat, magnificent belly flop. SPLOSH! Trundle is extremely pleased with himself and shakes mud onto three people. The puddle, however, is now really quite small.',
  'Mossbottom the frog is next. Mossbottom does a very small, very careful jump, with beautifully pointed toes. Plip. Everyone claps politely. Mossbottom gives a little wave to the crowd, as if it were a great deal of splash.',
  'Then little cousin Wilf, who is two and wants to do absolutely everything {name} does, the very second {name} does it, shouts, “Me next!” Wilf jumps and lands sitting down in the very last bit of mud. Squelch.',
  'Now there is no puddle left for {name} at all! “In my day,” says Grandad, “puddles were much muddier than this.” His story about it goes on and on and on. And then, halfway through… drip, drip, drip. Rain!',
  'By the time Grandad’s story is finally finished, the rain has made the puddle bigger and muddier than it ever was before. For once, one of Grandad’s long stories was exactly what was needed. {name} takes a run-up. Ready, steady… SPLOSH!',
  'It is the biggest splash in the whole history of the village. Mud flies up, up, and right over the crowd, glittering brown in the light. It lands on Mrs. Quibble, from the top of her hat to the tips of her boots.',
  'Nobody says a word. Mrs. Quibble slowly takes off her glasses and wipes them. Then her mouth twitches, and she starts to laugh, and everyone laughs with her. “I can’t see a single thing,” she says. “So everybody wins!”',
  'The prize is a bubble bath for everybody, in the big tin tub behind the bandstand. “Me next!” shouts Wilf, who is somehow already in it. Grandad sniffs. “In my day,” he says, climbing in, “baths were much bubblier.”',
];

export default {
  id: 'muddiest-puddle-contest',
  title: 'The Muddiest Puddle Contest',
  mood: 'daytime',
  genre: 'funny',
  voice: 'family-talk',
  touches: ['big-little-moments', 'shout-along'],
  blurb:
    'The whole village enters the Muddiest Puddle Contest, but by the time it’s {name}’s turn, the puddle is nearly gone, until Grandad’s very long story saves the day.',
  lesson: 'Sometimes the best prize is laughing together, mud and all.',
  artStyle:
    'Bright, chunky, flat-color shapes with thick outlines and lots of white space, like a jolly preschool picture book, finished with spattered brown ink for mud. A round green village green with a little bandstand, bunting and a wobbly hand-painted sign. Grandad Coggins is round and cheerful in a flat cap and tank top, mid-stretch; Mrs. Quibble is tall and neat with a clipboard, silver whistle, round glasses and a spotless white coat that ends up completely brown; Trundle is a scruffy brown-and-white dog; Mossbottom is a tiny green frog with pointed toes; little cousin Wilf is two, in a puddle suit, always one step behind. {name} wears bright wellies. Rain clouds return mid-book as soft grey scribbles. Funny, sunny, muddy, kind.',
  scenes: [
    'The village green with a giant puddle and a wobbly contest sign.',
    'Mrs. Quibble in a spotless white coat holding up one finger.',
    'Grandad Coggins stretching his arms, legs and eyebrows.',
    'Grandad’s enormous SPLOSH; mud on the bandstand.',
    'Trundle the dog belly-flopping.',
    'Mossbottom the frog doing a tiny, careful jump.',
    'Little Wilf sitting in the last bit of mud.',
    'Grandad telling a long story as rain starts again.',
    '{name} taking a run-up toward a big new puddle.',
    'Mud flying over the crowd and landing on the judge.',
    'Mrs. Quibble, covered head to toe, laughing.',
    'Everyone in a big tin bathtub full of bubbles.',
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
      ask: 'Which wellies should {name} wear for the contest: red ones, or yellow ones?',
      options: [
        {
          icon: '🔴',
          label: 'Red wellies',
          line: '{name} pulls on bright red wellies. Stomp, stomp!',
        },
        {
          icon: '🟡',
          label: 'Yellow wellies',
          line: '{name} pulls on sunny yellow wellies. Stomp, stomp!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} jump: a big star jump, or curled up like a ball?',
      options: [
        {
          icon: '⭐',
          label: 'A star jump',
          line: '{name} plans a big star jump, arms and legs wide.',
        },
        {
          icon: '⚽',
          label: 'Like a ball',
          line: '{name} plans to curl up like a ball, knees tucked tight.',
        },
      ],
    },
  ],
} satisfies StarterStory;
