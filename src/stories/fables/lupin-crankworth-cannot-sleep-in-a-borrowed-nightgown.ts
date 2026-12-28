import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'This is Lupin. Awake.',
  'Counting sheep? No.',
  'Knit, knit. For the Moon.',
  'Thin Moon. Thin nightgown.',
  'Soft. Sleepy.',
  'Lupin takes it. Shh.',
  'On his tail. Still awake.',
  'Big Dame Purrington.',
  '“I’ll take that.”',
  '“Mine!”',
  '“Who gave it to you?”',
  'Look, {name}! Shivery Moon.',
  '“Sorry.”',
  'A cloud!',
  'Push, push. Snug Moon.',
  'Little lamb. Just right.',
  'Lupin sleeps. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Lupin. He’s a wolf who lives on a hill. Lupin can’t sleep. He can never sleep!',
  'Some people count sheep to help them fall asleep. So Lupin counted the sheep on the hill. They didn’t like it at all!',
  '{name} is with Granny Woolcott. She’s knitting something. It’s a nightgown for the Moon! The Moon gets cold at night, way up there.',
  'The Moon is very thin tonight. So the nightgown is very thin too. Granny hangs it up to dry.',
  'Lupin sees the nightgown. It looks so soft. “Maybe I could sleep in that,” he thinks.',
  'So Lupin takes it. It’s not his! Nobody sees him do it. (Look at the picture. Everybody sees him!)',
  'It’s too small for him. It only fits on his tail! So he wears it on his tail. And he still can’t sleep.',
  'This is Dame Purrington. She’s a big lion. She walks around at night to make sure that everything is all right.',
  'She sees the nightgown on Lupin’s tail. She takes it off him. “I’ll take that,” she says.',
  '“That’s MINE!” says Lupin. “You can’t just take things that aren’t yours!” Dame Purrington looks at him. She waits.',
  '“Is it yours?” she says. “Who gave it to you?” Lupin looks at his feet. Nobody gave it to him. He took it!',
  '{name} points up. The Moon was thin before. Now it’s bigger! And it’s so cold that it’s shivering.',
  '“I’m sorry,” says Lupin. He gives the nightgown back. “But it’s too small for the Moon now,” says Granny. “The Moon keeps growing!”',
  '{name} has an idea. What can fit a thin Moon and a big Moon too? A cloud can! It’s soft, and it can be any size.',
  'So Lupin and Dame Purrington push a cloud over to the Moon. Push, push! It fits! Now the Moon is warm.',
  'Granny still has the little nightgown. She puts it on the smallest lamb. It fits just right!',
  'The Moon is asleep. Lupin is so tired from all that pushing. So now he sleeps too! Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Lupin Crankworth. Lupin is a wolf. Lupin lives on Nettlecombe Hill. Lupin cannot sleep. He never can.',
  'Lupin has tried warm milk. Lupin has tried counting sheep. The sheep did not like being counted. They made a sign.',
  'This is Granny Woolcott. She is knitting a nightgown. It is for the Moon. The Moon gets chilly up there.',
  'The Moon is very thin tonight. So the nightgown is very thin. It is silver. It is drying on the washing line.',
  'Lupin sees the nightgown. Lupin looks at it for a long time. It looks soft. It looks very sleepy.',
  'Lupin takes the nightgown off the line. Nobody sees. Nobody at all. (Look at the picture. Everybody sees.)',
  'The nightgown is too small. It only fits on his tail. Lupin wears it on his tail. Lupin is still awake.',
  'This is Dame Purrington. She is the Night Warden of Nettlecombe Hill. She is a lion. She wears bunny slippers.',
  'Dame Purrington looks at Lupin’s tail. She slides the nightgown off it. “I’ll be taking that,” she says.',
  '“That is MINE!” says Lupin. “You can’t just take things that aren’t yours!” Dame Purrington says nothing. She waits.',
  '“Oh?” says Dame Purrington. “And who gave it to you?” Lupin opens his mouth. Lupin closes his mouth. Lupin looks at his feet.',
  '{name} points up at the sky. The Moon is not thin any more. It is fatter tonight. And it is shivering.',
  '“It won’t fit her now,” sighs Granny. “She changes every night.” Lupin gives back the nightgown. “Sorry,” he says. It is a hard word.',
  '{name} has an idea. What fits a thin Moon, and a fat Moon, and a round Moon? A cloud does.',
  'Lupin and Dame Purrington push a fluffy cloud across the sky. Push. Push. It fits the Moon perfectly. Clouds are like that.',
  'Granny Woolcott gives the thin silver nightgown to the smallest lamb. It fits the lamb exactly. Not one stitch too big.',
  'The Moon sleeps. The sheep sleep. Dame Purrington takes off her slippers. And Lupin sleeps. It is the first time. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Lupin Crankworth. Lupin is a wolf with very tired eyes. Lupin lives on Nettlecombe Hill. It is night. Lupin cannot sleep. Lupin never can. This makes him cranky.',
  'Lupin has tried warm milk. Lupin has tried a softer rock. Lupin has tried counting sheep. The sheep did not like being counted at night. They made a sign about it.',
  'This is Granny Woolcott. She is a sheep. She is knitting a nightgown. It is for the Moon. The Moon asked for one. The Moon gets chilly, up there by itself.',
  'Tonight the Moon is very thin. So the nightgown is very thin. It is long and silver and curly at the ends. It is drying on the washing line. Drip.',
  'Lupin sees the nightgown. Lupin looks at it for a long time. It looks soft. It looks sleepy. It looks like the sort of thing that would make a wolf fall asleep.',
  'Lupin takes the nightgown off the washing line. He tiptoes away. Nobody sees. Nobody at all. (Look at the picture. Everybody sees. The owl sees twice.)',
  'The nightgown is too small for a wolf. It only fits on his tail. So Lupin wears it on his tail. It is very soft. Lupin is still awake. Wide awake.',
  'This is Dame Purrington. She is the Night Warden of Nettlecombe Hill. She is a lion. She is very large. She wears pink bunny slippers, because her paws get cold.',
  'Dame Purrington looks at Lupin’s tail. She looks at it for a long time. Then she slides the nightgown off it, very gently. “I’ll be taking that,” she says.',
  '“That is MINE!” says Lupin. “You can’t just take things that don’t belong to you! That is not fair!” Dame Purrington says nothing. She waits. Her slippers wait too.',
  '“Oh?” says Dame Purrington. “Yours? And who gave it to you?” Lupin opens his mouth. Lupin closes his mouth. Lupin looks at his feet. His feet do not help.',
  '{name} points up at the sky. The Moon is not thin any more. Tonight it is fatter, like half a biscuit. And it is shivering. Its teeth are chattering.',
  '“It won’t fit her now anyway,” sighs Granny. “She changes every night.” Lupin gives the nightgown back. “Sorry,” he says. It is a small word. It is a hard word.',
  '{name} has an idea. What fits a thin Moon, and a half Moon, and a big round Moon, every single night? Not a nightgown. A cloud does.',
  'Lupin and Dame Purrington push a fluffy cloud across the sky. Push. Push. Slippers slip. The cloud tucks around the Moon. It fits perfectly. Clouds are like that.',
  'Granny Woolcott gives the thin silver nightgown to the smallest lamb on the hill. It fits the lamb exactly. Not one stitch too big. The lamb does a twirl.',
  'The Moon sleeps. The sheep sleep. Dame Purrington takes off her bunny slippers. And Lupin? Lupin sleeps. Lupin sleeps all night. It is the first time. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Lupin Crankworth. Lupin is a wolf with very tired eyes and very messy fur. Lupin lives on Nettlecombe Hill. It is night. Lupin cannot sleep. Lupin never can. This makes him extremely cranky.',
  'Lupin has tried warm milk. Lupin has tried a softer rock. Lupin has tried counting sheep. The sheep did not like being counted in the middle of the night. They made a sign about it. A big one.',
  'This is Granny Woolcott. She is a sheep with a lot of wool and a lot of needles. She is knitting a nightgown. It is for the Moon. The Moon asked for one. The Moon gets chilly, up there by itself.',
  'Tonight the Moon is very thin. So the nightgown is very thin. It is long and silver and curly at both ends, like a smile. It is drying on the washing line. Drip. Drip.',
  'Lupin sees the nightgown. Lupin looks at it for a long time. It looks soft. It looks sleepy. It looks exactly like the sort of thing that would make a cranky wolf fall asleep at last.',
  'Lupin takes the nightgown off the washing line. He tiptoes away with it. Nobody sees. Nobody at all. (Look at the picture. Everybody sees. The owl sees twice, to be sure.)',
  'The nightgown is much too small for a wolf. It only fits on his tail. So Lupin wears it on his tail. It is very soft. It is very silver. Lupin is still awake. Wider awake than ever.',
  'This is Dame Purrington. She is the Night Warden of Nettlecombe Hill. She is a lion. She is very, very large. She wears pink bunny slippers on patrol, because her paws get cold.',
  'Dame Purrington looks at Lupin’s tail. She looks at it for a long time. She says nothing. Then she slides the nightgown off it, very gently, the way you take a sock off a sleeping baby. “I’ll be taking that,” she says.',
  '“That is MINE!” says Lupin. “You can’t just take things that don’t belong to you! That is NOT fair!” Dame Purrington says nothing at all. She waits. Her bunny slippers wait too.',
  '“Oh?” says Dame Purrington. “Yours? And who gave it to you, exactly?” Lupin opens his mouth. Lupin closes his mouth. Lupin looks down at his feet. His feet do not help him at all.',
  '{name} points up at the sky. The Moon is not thin any more. Tonight it is fatter, like half a biscuit. And it is shivering. You can hear its teeth chattering, all the way down here.',
  '“It won’t fit her now anyway,” sighs Granny Woolcott. “She changes every single night.” Lupin gives the nightgown back to Granny. “Sorry,” he says. It is a small word. It is a very hard word.',
  '{name} has an idea. What fits a thin Moon, and a half Moon, and a big round Moon, every single night of the month? Not a nightgown. A cloud does.',
  'Lupin and Dame Purrington push a fluffy cloud across the sky. Push. Push. Slippers slip. Wolf puffs. The cloud tucks itself around the Moon. It fits perfectly. Clouds are like that.',
  'Granny Woolcott gives the thin silver nightgown to the smallest lamb on the hill. It fits the lamb exactly. Not one stitch too big. Not one stitch too small. The lamb does a little twirl.',
  'The Moon sleeps. The sheep sleep. Dame Purrington takes off her bunny slippers. And Lupin? Lupin sleeps. Lupin sleeps all night long, with nothing on his tail at all. It is the first time. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Lupin Crankworth. Lupin is a wolf with very tired eyes and very messy fur. Lupin lives in a cave on Nettlecombe Hill. It is night. Lupin cannot sleep. Lupin never can. This makes him extremely cranky with everybody.',
  'Lupin has tried warm milk. Lupin has tried a softer rock. Lupin has tried counting sheep. The sheep did not like being counted in the middle of the night. They made a sign about it. A big one. With capital letters.',
  'This is Granny Woolcott. She is a sheep with a lot of wool and a lot of needles. She is knitting a nightgown. It is for the Moon. The Moon asked for one, quite politely. The Moon gets chilly, up there by itself.',
  'Tonight the Moon is very thin. So the nightgown is very thin. It is long and silver and curly at both ends, like a smile on its side. It is drying on the washing line by the gate. Drip. Drip. Drip.',
  'Lupin sees the nightgown. Lupin looks at it for a long time. It looks soft. It looks sleepy. It looks exactly like the sort of thing that would make a cranky wolf fall asleep at last, if he wore it.',
  'Lupin takes the nightgown off the washing line. He tiptoes away with it, very carefully. Nobody sees. Nobody at all. (Look at the picture. Everybody sees. The sheep see. The owl sees twice, just to be certain.)',
  'The nightgown is much too small for a wolf. It only fits on his tail. So Lupin wears it on his tail. It is very soft. It is very silver. Lupin lies down. Lupin is still awake. Wider awake than ever before.',
  'This is Dame Purrington. She is the Night Warden of Nettlecombe Hill. She is a lion. She is very, very, very large. She wears fluffy pink bunny slippers on patrol, because her paws get cold on the dewy grass.',
  'Dame Purrington looks at Lupin’s tail. She looks at it for a long time. She says nothing. Then she slides the nightgown off it, very gently, the way you take a sock off a sleeping baby. “I’ll be taking that,” she says.',
  '“That is MINE!” says Lupin, sitting up. “You can’t just take things that don’t belong to you! That is NOT fair! That is the least fair thing I have ever seen!” Dame Purrington says nothing at all. She waits. Her bunny slippers wait too.',
  '“Oh?” says Dame Purrington. “Yours? And who gave it to you, exactly?” Lupin opens his mouth. Lupin closes his mouth. Lupin looks down at his feet. His feet do not help him at all. They never do.',
  '{name} points up at the sky. The Moon is not thin any more. Tonight it is fatter, like half a biscuit. And it is shivering. You can hear its teeth chattering, all the way down here on the hill.',
  '“It won’t fit her now anyway,” sighs Granny Woolcott. “I can never make her one that fits. She changes every single night.” Lupin gives the nightgown back to Granny. “Sorry,” he says. It is a small word. It is a very hard word.',
  '{name} has an idea. What fits a thin Moon, and a half Moon, and a big round Moon, every single night of the month, without any knitting at all? Not a nightgown. Not a jumper. A cloud does.',
  'Lupin and Dame Purrington push a fluffy cloud across the sky. Push. Push. Slippers slip. Wolf puffs. The cloud drifts up and tucks itself softly around the Moon. It fits perfectly. Clouds are like that. They always fit.',
  'Granny Woolcott gives the thin silver nightgown to the smallest lamb on the hill. It fits the lamb exactly. Not one stitch too big. Not one stitch too small. The lamb does a little twirl, and the other sheep clap quietly.',
  'The Moon sleeps. The sheep sleep. Dame Purrington takes off her bunny slippers and lines them up. And Lupin? Lupin sleeps. Lupin sleeps all night long, with nothing on his tail at all. It is the very first time. Goodnight, {name}.',
];

export default {
  id: 'lupin-crankworth-cannot-sleep-in-a-borrowed-nightgown',
  title: 'Lupin Crankworth Cannot Sleep in a Borrowed Nightgown',
  mood: 'bedtime',
  genre: 'fablesTruth',
  voice: 'deadpan',
  touches: ['grumpy-heart', 'talks-to-reader'],
  source: { tale: 'The Wolf and the Lion', origin: "Aesop's Fables (Townsend no. 131)" },
  blurb:
    'A wolf who cannot sleep pinches the Moon’s brand-new nightgown off the washing line, and is very upset when a lion in bunny slippers takes it off his tail. Nobody saw. (Everybody saw.) A dry little bedtime book with a sleepy, honest ending for {name}.',
  lesson:
    'Something you snatched was never really yours, so don’t grumble when it’s taken away: give it back, and you’ll sleep much better.',
  artStyle:
    'Quiet, deadpan ink and wash on rough cream paper with a few flat cut-paper shapes, lots of empty night sky and very small, still characters whose eyes do all the acting: a deep navy and charcoal palette with soft silver for the Moon and nightgown, dusty rose for the slippers and pale grey wool. Nettlecombe Hill is one long gentle curve with a stone wall, a washing line with wooden pegs, a dark cave mouth and a lone hawthorn where a small round owl always sits watching. Lupin Crankworth is a thin grey wolf with messy, sticking-out fur and enormous, round, wide-awake eyes with dark rings under them. Granny Woolcott is a very woolly cream sheep with round glasses on a chain and knitting needles stuck in her wool. Dame Purrington is a huge, calm tawny lioness wearing fluffy pink bunny slippers, carrying a little lantern. The Moon is a pale silver face in the sky that changes shape from a thin crescent to a half moon. The thin silver nightgown is long and curled at both ends, like a crescent. The child watches from behind the stone wall in pajamas.',
  scenes: [
    'A dark hill at night; Lupin the wolf lying in his cave mouth with huge, wide-awake eyes.',
    'Lupin with a mug of milk and a lumpy rock pillow; a row of sheep holding up a big sign: NO COUNTING AFTER DARK.',
    'Granny Woolcott knitting a long silver thing by lamplight; a thin crescent Moon leaning down to watch.',
    'A thin silver crescent-shaped nightgown drying on the washing line, dripping; the crescent Moon above.',
    'Lupin staring at the nightgown from behind the wall, eyes enormous.',
    'Lupin tiptoeing off with the nightgown; every sheep, the owl and the child watching from different hiding spots.',
    'Lupin lying down with the tiny silver nightgown pulled over the end of his tail, still wide awake.',
    'Dame Purrington the huge lioness walking up the hill with a lantern, in pink bunny slippers.',
    'Dame Purrington gently sliding the nightgown off Lupin’s tail.',
    'Lupin sitting up, furious, pointing; Dame Purrington and her slippers waiting, perfectly still.',
    'Close-up: Lupin with his mouth closed, looking at his own feet; Dame Purrington’s single raised eyebrow.',
    'The child pointing up: the Moon is now a half moon, shivering, little chatter lines by its face.',
    'Lupin handing the nightgown back to Granny Woolcott; a tiny word “sorry” drawn very small.',
    'The child with an idea: a little drawing of a thin moon, half moon and full moon all tucked inside one cloud.',
    'Lupin and Dame Purrington pushing a big fluffy cloud up the sky; slippers sliding; the cloud wrapped around the Moon.',
    'The smallest lamb twirling in the thin silver nightgown, a perfect fit; sheep clapping quietly.',
    'The whole hill asleep: the cloud-wrapped Moon, sleeping sheep, slippers lined up, and Lupin finally asleep, smiling.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'Lupin has the Moon’s nightgown. What should {name} do?',
      options: [
        {
          icon: '🤫',
          label: 'Tiptoe after him',
          line: '{name} tiptoes after Lupin. Lupin does not notice.',
        },
        {
          icon: '👀',
          label: 'Watch and wait',
          line: '{name} watches from behind the wall. Lupin does not notice.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'How should {name} share an idea for the shivery Moon?',
      options: [
        {
          icon: '🙋',
          label: 'Raise a hand',
          line: '{name} raises a hand. Everybody looks.',
        },
        {
          icon: '💬',
          label: 'Whisper it',
          line: '{name} whispers to Granny Woolcott. Everybody leans in.',
        },
      ],
    },
  ],
} satisfies StarterStory;
