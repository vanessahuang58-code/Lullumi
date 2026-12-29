import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shh, {name}. Drowsabelle sleeps.',
  'Wolf. Awake.',
  'A soft pillow.',
  'Wolf has it.',
  '“Mine,” says Wolf.',
  'Ahh. Soft.',
  'Lion. Brush, brush.',
  'Lion sees it.',
  'Lion has it.',
  '“MINE!” says Wolf.',
  '“Was it?”',
  '“Drowsabelle’s,” says {name}.',
  'Back it goes.',
  '“Not my pillow.”',
  'Sorry. Fluff!',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is sleeping in a barn tonight. A lamb is asleep there too. Her name is Drowsabelle.',
  'This is Wolf. He can’t sleep. He puts his head on a rock, and it’s too hard. So he counts sheep.',
  'Drowsabelle has a soft pillow. It glows like the moon. Wolf sees it. It has a name on it. The name is not Wolf.',
  'Now Wolf has the pillow. He took it! Drowsabelle is still asleep. She’s hugging a turnip.',
  '{name} goes after Wolf. “This is my pillow,” says Wolf. “It was always my pillow.” But it says DROWSABELLE on it.',
  '“It’s mine! That’s just what I named my pillow,” says Wolf. He says it very fast. Then he lies down. It’s so soft.',
  'This is Lion. He can’t sleep either. So he’s brushing his teeth. Brush, brush, brush.',
  'Lion sees Wolf. He sees the soft pillow too. Hmm. He keeps on brushing.',
  'Now Lion has the pillow. He took it from Wolf! And Wolf has the hard rock again.',
  '“That’s MY pillow!” says Wolf. “You took it! You can’t just take things. It’s not fair!”',
  'Lion stops brushing. “Did somebody give it to you?” he asks. Wolf doesn’t say anything.',
  '“It’s Drowsabelle’s,” says {name}. Wolf looks at his feet. “I took it,” he says. “But that didn’t make it mine.”',
  'They all go back to the barn. Now Drowsabelle is awake. She’s still holding the turnip.',
  '“This is not my pillow,” she says. Everyone looks at the turnip. Then everyone looks at Wolf.',
  '“I’m sorry,” says Wolf. “I’m sorry too,” says Lion. Drowsabelle shakes, and lots of soft wool falls off her!',
  'They make two more pillows with the wool. One says WOLF. Now it really is his! Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} is sleeping over in the barn. Drowsabelle the lamb is asleep on her glowing moon pillow. She talks in her sleep. “More custard.”',
  'This is Wolf. Wolf cannot sleep. He counts sheep. He always loses count at seven. His rock is very lumpy.',
  'Wolf sees the pillow. It is soft. It glows like the moon. It has a name stitched on it. The name is not Wolf.',
  'Now Wolf has the pillow. Drowsabelle is still asleep. She is hugging a turnip instead. “More custard,” she says.',
  '{name} follows Wolf, very quietly. Wolf says it is his pillow. He says it has always been his pillow.',
  'Wolf says Drowsabelle is what he calls his pillow. He says this very fast. Then he lies down. It is very soft.',
  'This is Lion. Lion cannot sleep either. Lion is always brushing his teeth. Brush, brush, brush.',
  'Lion sees the pillow. Lion sees Wolf, nearly asleep on the pillow. Lion keeps brushing.',
  'Now Lion has the pillow. Wolf has a rock. It is the same lumpy rock as before.',
  '“That is MY pillow!” says Wolf. “You can’t just take it. Taking things is not fair!”',
  'Lion stops brushing. He takes the toothbrush out of his mouth. This is rare. “Did somebody give it to you?” Wolf says nothing.',
  '“It’s Drowsabelle’s,” says {name}. Lion looks at the stitches. “Ah.” Wolf looks at his feet. “Taking it didn’t make it mine,” he says.',
  'Back in the barn, Drowsabelle is awake. She is holding the turnip. She is holding it very tightly.',
  '“This is not my pillow,” says Drowsabelle. Everyone looks at the turnip. Then everyone looks at Wolf.',
  'Wolf says sorry. Lion says sorry too, for taking it from Wolf. Drowsabelle shakes. Her summer fluff falls off in heaps.',
  'Now there are three pillows. One says WOLF. It really is his. Wolf counts sheep. He gets to eight. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} is sleeping over in the barn at the edge of Hushbarley Meadow. Drowsabelle Woolsworth the lamb is asleep on her glowing moon pillow. She talks in her sleep. “More custard, please.”',
  'This is Wolf. His name is Wilfred Grizzlecoat. Wolf cannot sleep. He counts sheep. He always loses count at seven. His bed is a rock. The rock is very lumpy.',
  'Wolf sees the pillow through the barn door. It is soft. It glows like the moon. It has a name stitched on it in blue thread. The name is not Wolf.',
  'Now Wolf has the pillow. Drowsabelle is still asleep. She is hugging a turnip instead. She does not seem to have noticed. “More custard,” she says.',
  '{name} follows Wolf across the meadow, very quietly. Wolf says it is his pillow. He says it has always been his pillow. He says he has had it since he was a pup.',
  'Wolf says Drowsabelle is what he calls his pillow. He says this very fast. Then he lies down on the pillow. It is very soft. Wolf is nearly asleep.',
  'This is Lion. His name is Ludovic. Lion cannot sleep either. Lion is always brushing his teeth. He brushes them in the morning. He brushes them at night. Brush, brush, brush.',
  'Lion sees the pillow. Lion sees Wolf, nearly asleep on the pillow. Lion keeps brushing. Lion looks at the pillow for quite a long time.',
  'Now Lion has the pillow. Lion walks away, brushing. Wolf has a rock. It is the same lumpy rock as before. Wolf is not nearly asleep anymore.',
  '“Hey! That is MY pillow!” says Wolf. “You can’t just take it. Taking other people’s things is not fair. It is the least fair thing in the world.”',
  'Lion stops brushing. He takes the toothbrush out of his mouth. This is rare. “Did somebody give it to you, then?” he asks. Wolf says nothing. For a long time.',
  '“It’s Drowsabelle’s,” says {name}. Lion looks at the blue stitches. “Ah.” Wolf looks at his feet. “Taking it didn’t make it mine,” Wolf says quietly. “It just made it taken.”',
  'Back in the barn, Drowsabelle is awake. She is sitting up. She is holding the turnip. She is holding it very tightly, with a very serious face.',
  '“This is not my pillow,” says Drowsabelle. Everyone looks at the turnip. The turnip does not look like a pillow. Then everyone looks at Wolf.',
  'Wolf says sorry. Lion says sorry too, for taking it from Wolf. “You could have just asked,” says Drowsabelle. Then she shakes. Her summer fluff falls off in big soft heaps.',
  'Now there are three pillows. One says WOLF. It really is his pillow. Lion’s smells of mint. Wolf counts sheep. He gets to eight. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} is sleeping over in the barn at the edge of Hushbarley Meadow. Drowsabelle Woolsworth the lamb is fast asleep on her glowing moon pillow. She talks in her sleep. “More custard, please. Thank you.”',
  'This is Wolf. His name is Wilfred Grizzlecoat. He wears a striped nightshirt that is too short. Wolf cannot sleep. He counts sheep. He always loses count at seven. His bed is a rock. It is lumpy.',
  'Wolf sees the pillow through the barn door. It is soft. It glows like the moon. It has a name stitched on it in blue thread. The name is not Wolf. The name is quite clearly not Wolf.',
  'Now Wolf has the pillow. Drowsabelle is still asleep. She is hugging a turnip instead. She does not seem to have noticed. “More custard,” she says, and smiles at the turnip.',
  '{name} follows Wolf across the dark meadow, very quietly. Wolf says it is his pillow. He says it has always been his pillow. He says he has had it since he was a very small pup.',
  'Wolf says Drowsabelle is what he calls his pillow. He says this very fast, and does not look at anybody. Then he lies down on the pillow. It is very, very soft. Wolf is nearly asleep.',
  'This is Lion. His name is Ludovic. He has a woolly sock on the end of his tail. Lion cannot sleep either. Lion is always brushing his teeth. Morning and night. Brush, brush, brush.',
  'Lion sees the pillow. Lion sees Wolf, nearly asleep on the pillow. Lion keeps brushing. Lion looks at the pillow for quite a long time. Lion looks at his own lumpy rock.',
  'Now Lion has the pillow. Lion walks away, still brushing. Wolf has a rock. It is the same lumpy rock as before. Wolf is not nearly asleep anymore. Wolf is very awake.',
  '“Hey! That is MY pillow!” says Wolf. “You can’t just take it. Taking other people’s things is not fair. It is the least fair thing in the whole world. Everyone knows that.”',
  'Lion stops brushing. He takes the toothbrush out of his mouth. This is rare. “Did somebody give it to you, then?” he asks. Wolf opens his mouth. Wolf closes his mouth. Wolf says nothing. For a long time.',
  '“It’s Drowsabelle’s,” says {name}. Lion looks at the blue stitches. “Ah.” Wolf looks at his feet. “Taking it didn’t make it mine,” Wolf says, very quietly. “It just made it taken. And now I know how that feels.”',
  'Back in the barn, Drowsabelle is awake. She is sitting up in the straw. She is holding the turnip. She is holding it very tightly, with a very serious face, the way you hold a turnip at midnight.',
  '“This is not my pillow,” says Drowsabelle. Everyone looks at the turnip. The turnip does not look like a pillow. The turnip does not feel like a pillow. Then everyone looks at Wolf.',
  'Wolf says sorry. Lion says sorry too, for taking it from Wolf. “You could have just asked,” says Drowsabelle. Then she gives a big shake. Her summer fluff falls off in big, soft, cloudy heaps.',
  'Now there are three pillows. One says WOLF. It really is his pillow. Lion’s smells of mint. Drowsabelle has her own back. Wolf counts sheep. He gets to eight. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} is sleeping over in the barn at the edge of Hushbarley Meadow, under a round yellow moon. Drowsabelle Woolsworth the lamb is fast asleep on her glowing moon pillow. She talks in her sleep. “More custard, please. Thank you. Lovely.”',
  'This is Wolf. His name is Wilfred Grizzlecoat. He wears a striped nightshirt that is too short and one sock. Wolf cannot sleep. He counts sheep. He always loses count at seven. His bed is a rock. It is a very lumpy rock.',
  'Wolf sees the pillow through the barn door. It is soft. It glows like the moon. It has a name stitched on it in neat blue thread. The name is not Wolf. The name is quite clearly, and in capital letters, not Wolf.',
  'Now Wolf has the pillow. Drowsabelle is still asleep. She is hugging a turnip instead. She does not seem to have noticed the difference. “More custard,” she murmurs, and smiles at the turnip.',
  '{name} follows Wolf across the dark meadow, very quietly, through the long grass. Wolf says it is his pillow. He says it has always been his pillow. He says he has had it since he was a very, very small pup.',
  'Wolf says Drowsabelle is what he calls his pillow. He says this very fast, and he does not look at anybody while he says it. Then he lies down on the pillow. It is very, very soft. Wolf is nearly asleep.',
  'This is Lion. His name is Ludovic. He has a woolly sock on the end of his tail, because it gets cold. Lion cannot sleep either. Lion is always brushing his teeth. In the morning. At night. In between. Brush, brush, brush.',
  'Lion sees the pillow. Lion sees Wolf, nearly asleep on the pillow. Lion keeps brushing. Lion looks at the pillow for quite a long time. Then Lion looks at his own lumpy rock. Then Lion looks at the pillow again.',
  'Now Lion has the pillow. Lion walks away, still brushing, with the pillow under one big paw. Wolf has a rock. It is the same lumpy rock as before. Wolf is not nearly asleep anymore. Wolf is extremely awake.',
  '“Hey! That is MY pillow!” says Wolf. “You can’t just take it. Taking other people’s things is not fair. It is the least fair thing in the whole entire world. Everyone knows that. Even a beetle knows that.”',
  'Lion stops brushing. He takes the toothbrush out of his mouth. This is very rare. “Did somebody give it to you, then?” he asks. Wolf opens his mouth. Wolf closes his mouth. Wolf says nothing. For a very long time.',
  '“It’s Drowsabelle’s,” says {name}. Lion looks at the blue stitches. “Ah.” Wolf looks at his feet, and at his one sock. “Taking it didn’t make it mine,” Wolf says, very quietly. “It just made it taken. And now I know how that feels.”',
  'Back in the barn, Drowsabelle is awake. She is sitting up in the straw. She is holding the turnip. She is holding it very tightly, with a very serious face, the way anybody would hold a turnip at midnight.',
  '“This is not my pillow,” says Drowsabelle. Everyone looks at the turnip. The turnip does not look like a pillow. The turnip does not feel like a pillow. The turnip does not glow at all. Then everyone looks at Wolf.',
  'Wolf says sorry. Lion says sorry too, for taking it from Wolf, which was also not fair. “You could have just asked,” says Drowsabelle. Then she gives a big wiggly shake. Her summer fluff falls off in big, soft, cloudy heaps.',
  'Now there are three pillows. One says WOLF. It really is his pillow. Lion’s smells faintly of mint. Drowsabelle has her own back, and the turnip has gone home. Wolf counts sheep. He gets to eight. Goodnight, {name}.',
];

export default {
  id: 'wilfred-grizzlecoat-has-always-had-this-pillow',
  title: 'Wilfred Grizzlecoat Has Always Had This Pillow',
  mood: 'bedtime',
  genre: 'fablesTruth',
  voice: 'deadpan',
  touches: ['grumpy-heart', 'lost-lovey'],
  source: {
    tale: 'The Wolf and the Lion (the stolen lamb)',
    origin: "Aesop's Fables (Townsend no. 246)",
  },
  blurb:
    'Wilfred the wolf can’t sleep, so he borrows a glowing pillow that has always been his. It says DROWSABELLE on it. Then a lion who never stops brushing his teeth borrows it from him, and Wilfred has some very strong feelings about fairness. A dry, quiet bedtime story with a turnip in it.',
  lesson: 'Taking something doesn’t make it yours, so give it back, and ask next time.',
  artStyle:
    'Quiet, flat ink-and-wash night pictures with lots of empty space and a very still, steady camera, so the jokes live in small details and sideways eyes. Night palette of deep blue-black, moss green and straw yellow, lit only by the soft lemony glow of the moon pillow and one round moon, getting dimmer and cosier toward the end. Hushbarley Meadow is a wide dark field with a red barn, a straw-filled stall, a few flat lumpy rocks and long grass. Drowsabelle Woolsworth is a tiny lamb so thick with fluffy summer wool that she is almost perfectly round, with a small black face and a pink nose; she sleep-talks with tiny speech bubbles. Her pillow is round, plump and glowing pale yellow, with DROWSABELLE stitched on it in big blue capital letters that are visible on every page it appears. Wilfred Grizzlecoat is a long, lanky grey wolf in a red-and-white striped nightshirt that is too short, wearing one green sock, with heavy, sleepless eyes. Ludovic is a huge, calm golden lion with a round mane, a woolly purple sock on the tip of his tail, and a toothbrush always sticking out of his mouth with a little toothpaste foam. The turnip is a plain purple-and-white turnip that keeps turning up. Gentle and funny, never scary: the wolf and lion are sleepy and grumpy, not fierce.',
  scenes: [
    'A dark barn stall: Drowsabelle the round lamb asleep on a glowing pillow stitched DROWSABELLE, a tiny speech bubble “More custard”; the child in a sleeping bag nearby, peeking.',
    'Wilfred the lanky wolf in a too-short nightshirt and one sock, lying on a lumpy rock, eyes wide, little numbered sheep floating up and stopping at 7.',
    'Wilfred peering through the barn door at the glowing pillow; the word DROWSABELLE clearly visible.',
    'Wilfred tiptoeing out with the glowing pillow; Drowsabelle still asleep, now hugging a turnip and smiling.',
    'The child tiptoeing behind Wilfred across the meadow; Wilfred holding the pillow with DROWSABELLE facing out.',
    'Wilfred lying on the pillow, eyes drifting shut, looking extremely innocent; DROWSABELLE still showing.',
    'Ludovic the huge lion with a toothbrush in his mouth and a purple sock on his tail, brushing under the moon, foam on his chin.',
    'Ludovic standing over sleepy Wilfred, brushing, looking at the pillow; the same still composition as the page before.',
    'Ludovic walking away with the pillow under one paw, still brushing; Wilfred left on the lumpy rock, wide awake.',
    'Wilfred standing up on the rock, pointing and protesting, nightshirt flapping; Ludovic, back turned, mid-brush.',
    'Ludovic holding his toothbrush out of his mouth for the first time; Wilfred with his mouth open, saying nothing.',
    'The child pointing at the DROWSABELLE stitches; Ludovic peering; Wilfred looking down at his one sock.',
    'The barn: Drowsabelle sitting up wide awake in the straw, clutching the turnip with a very serious face.',
    'Drowsabelle holding up the turnip; Wilfred, Ludovic and the child all looking at the turnip, then at Wilfred.',
    'Wilfred and Ludovic saying sorry, pillow handed back; Drowsabelle giving a huge shake, clouds of summer fluff floating everywhere.',
    'Three pillows in the straw: DROWSABELLE, WOLF and LION (with a minty toothpaste smudge); everyone asleep in their own spot; little sheep floating above Wilfred, reaching 8; the turnip on the windowsill.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: '{name} looks at the stitches on the pillow. What should {name} ask Wolf: “Whose name is that?” or “Is it really yours?”',
      options: [
        {
          icon: '🧵',
          label: 'Whose name is that?',
          line: '“Whose name is that?” asks {name}.',
        },
        {
          icon: '🤔',
          label: 'Is it really yours?',
          line: '“Is it really yours?” asks {name}.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'The pillow has to go home. How should {name} help: carry it together, or let Wolf carry it back?',
      options: [
        {
          icon: '🤝',
          label: 'Carry it together',
          line: '{name}, Wolf and Lion carry the pillow back together, across the dark meadow.',
        },
        {
          icon: '🐺',
          label: 'Wolf carries it',
          line: 'Wolf carries the pillow back across the dark meadow. {name} and Lion walk alongside.',
        },
      ],
    },
  ],
} satisfies StarterStory;
