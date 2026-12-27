import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Tinker the robot! Beep!',
  'Zoom! Crash! The tower!',
  'Nova is sad.',
  'Ouch! Lumi’s tail!',
  'Splash! Dream’s juice!',
  'Nobody plays. Beep…',
  '“Say sorry,” says {name}.',
  'Say it. Say sorry. Fix it.',
  '“Sorry, Nova!”',
  'Sorry, Lumi! Sorry, Dream!',
  'Up, up! A big tower!',
  'Sorry. Thank you. Hooray!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Tinker is a robot who cleans up. He comes to {name}’s house. Beep boop! “I will help!”',
  'But Tinker goes too fast. CRASH! He knocks over the tall block tower that Nova the cat made. Blocks go everywhere!',
  'Nova is sad. But Tinker doesn’t say sorry. “It’s not my fault,” he says. “The tower was in my way.”',
  'Then Tinker rolls over Lumi’s tail. “Ouch!” But he doesn’t say sorry. “The tail was on the floor,” he says.',
  'Then he spills Dream’s juice. Splash! “The juice was too wet,” he says. Now everyone is mad at him.',
  'Nobody wants to play with Tinker. He sits all alone. His lights turn blue, because he is sad. Beep… boop…',
  '{name} sits next to him. “When you bump someone, you say sorry,” says {name}. “Sorry? I don’t know that word,” says Tinker.',
  'So {name} teaches him. “Say what you did. Then say sorry. Then help fix it.”',
  'Tinker rolls to Nova. “I knocked down your tower. I am sorry. Can I help you fix it?” Nova smiles.',
  'He says sorry to Lumi and brushes Lumi’s tail. He says sorry to Dream and gets her new juice.',
  'Then they all build a tower together. It’s the tallest one ever! Tinker puts on the top block.',
  'Now Tinker loves to say sorry. He loves to say thank you, too! It makes his lights glow like a rainbow.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Tinker the tidy-up robot rolls into {name}’s playroom on his squeaky wheels. Beep boop! “Hello! I am here to help tidy up!”',
  'Tinker zooms around faster and faster, scooping up toys. CRASH! He knocks over Nova’s tall block tower. Blocks fly everywhere!',
  'Nova’s lip wobbles. “My tower!” But Tinker just blinks. “Error. Not my fault. The tower was in my way.”',
  'Then Tinker rolls right over Lumi’s fluffy tail. “Ouch!” says Lumi. “Error,” says Tinker. “The tail was on the floor.”',
  'Then he bumps Dream’s cup and spills her juice. Splash! “Error. The juice was too wet.” Everyone frowns at Tinker.',
  'Soon nobody wants to play with Tinker. He sits alone in the corner. His lights turn a sad blue. Beep… boop…',
  '{name} sits down next to him. “When you bump into someone, you say sorry.” Tinker searches his memory. “Word not found.”',
  '“A good sorry has three parts,” says {name}. “Say what you did. Say sorry. Then help fix it.” Tinker saves it in his memory.',
  'Tinker rolls slowly to Nova. “I knocked down your tower. I am sorry. Can I help build it again?” Nova smiles.',
  'He fluffs Lumi’s tail with his tiny brush. He mops up the juice and pours Dream a brand-new cup. “I am sorry,” he says each time.',
  'Then everyone builds the tallest tower ever, together. Tinker holds the very top block, and nobody knocks anything over.',
  'Now Tinker’s favorite word is sorry. His second favorite is thank you. And when he says them, his lights glow rainbow colors!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Tinker the tidy-up robot rolls into {name}’s playroom on his squeaky little wheels, waving his grabby arms. Beep boop! “Hello! I am Tinker, and I am here to help you tidy up!”',
  'Tinker zooms around the room faster and faster, scooping up cars and crayons and puzzle pieces. CRASH! He knocks over Nova’s tall block tower. Blocks fly everywhere!',
  'Nova’s lip wobbles. “That was my tallest tower ever!” But Tinker just blinks his lights. “Error. Not my fault. The tower was in my way.”',
  'Then Tinker rolls right over Lumi’s fluffy, glowing tail. “Ouch!” says Lumi, hopping up. “Error,” says Tinker. “The tail was on the floor. Floors are for wheels.”',
  'Then he bumps Dream’s cup with his elbow and spills her juice all over the rug. Splash! “Error. The juice was too wet.” Everyone frowns at Tinker.',
  'Soon nobody wants to play with Tinker. He sits all alone in the corner, and his lights fade to a sad, dim blue. Beep… boop… “Why does nobody want to play?”',
  '{name} sits down next to him. “When you bump into someone or break something, you say sorry.” Tinker searches his whole memory. Whirr, whirr. “Word not found.”',
  '“A good sorry has three parts,” says {name}, counting on three fingers. “Say what you did. Say sorry. Then help fix it.” Tinker saves it in his memory, very carefully.',
  'Tinker rolls slowly over to Nova. “I knocked down your tower. I am sorry. Can I help you build it again?” Nova wipes her eyes and smiles. “Yes, please.”',
  'Then he fluffs Lumi’s tail with his tiny brush until it glows again. He mops up the juice and pours Dream a brand-new cup. “I am sorry,” he says each time, and he means it.',
  'Then everyone builds the tallest tower ever, all together. Tinker holds the very top block with his grabby arm, slowly and carefully, and nobody knocks anything over.',
  'Now Tinker’s favorite word is sorry. His second favorite is thank you. And whenever he says them, his lights glow all the colors of the rainbow!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Tinker the tidy-up robot rolls into {name}’s playroom on his squeaky little wheels, waving his grabby arms in the air. Beep boop! “Hello! I am Tinker, and I am here to help you tidy up!”',
  'Tinker zooms around the room faster and faster, scooping up toy cars and crayons and puzzle pieces. Then, CRASH! He knocks over Nova’s tall block tower. Blocks fly everywhere!',
  'Nova’s lip wobbles. “That was my tallest tower ever!” But Tinker just blinks his lights at her. “Error. Not my fault. The tower was standing in my way.”',
  'Then Tinker rolls right over Lumi’s fluffy, glowing tail. “Ouch!” says Lumi, hopping straight up in the air. “Error,” says Tinker. “The tail was on the floor. Floors are for wheels.”',
  'Then he bumps Dream’s cup with his elbow and spills her grape juice all over the rug. Splash! “Error. The juice was too wet.” Everyone frowns at Tinker and folds their arms.',
  'Soon nobody wants to play with Tinker. He sits all alone in the corner, and his lights fade to a sad, dim blue. Beep… boop… “Why does nobody want to play with me?”',
  '{name} sits down on the floor next to him. “When you bump into someone or break something, you say sorry.” Tinker searches his whole memory. Whirr, whirr, whirr. “Word not found.”',
  '“A good sorry has three parts,” says {name}, counting on three fingers. “Say what you did. Say sorry. Then help fix it.” Tinker saves it in his memory, very carefully, in a folder marked IMPORTANT.',
  'Tinker rolls slowly over to Nova. “I knocked down your tower. I am sorry. Can I help you build it again?” Nova wipes her eyes and smiles a little smile. “Yes, please.”',
  'Then he fluffs Lumi’s tail with his tiny brush until it glows again. He mops up the juice and pours Dream a brand-new cup. “I am sorry,” he says each time, and everyone can tell he means it.',
  'Then everyone builds the tallest tower ever, all together. Tinker holds the very top block with his grabby arm, slowly and carefully, and this time nobody knocks anything over.',
  'Now Tinker’s favorite word is sorry. His second favorite word is thank you. And whenever he says them, his lights glow all the colors of the rainbow, and {name} gives him a high five!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Tinker the tidy-up robot rolls into {name}’s playroom on his squeaky little wheels, waving his grabby arms in the air. Beep boop! “Hello! I am Tinker, model T-100, and I am here to help you tidy up!”',
  'Tinker zooms around the room faster and faster, scooping up toy cars and crayons and puzzle pieces, much too fast to see where he is going. Then, CRASH! He knocks over Nova’s tall block tower. Blocks fly everywhere!',
  'Nova’s lip wobbles. “That was my tallest tower ever! It took me all morning!” But Tinker just blinks his lights at her. “Error. Not my fault. The tower was standing in my way.”',
  'Then Tinker rolls right over Lumi’s fluffy, glowing tail. “Ouch!” says Lumi, hopping straight up in the air. “Error,” says Tinker. “The tail was on the floor. Floors are for wheels, not tails.”',
  'Then he bumps Dream’s cup with his elbow and spills her grape juice all over the rug. Splash! “Error. The juice was too wet.” Everyone frowns at Tinker and folds their arms, and the room goes very quiet.',
  'Soon nobody wants to play with Tinker. He sits all alone in the corner, and his lights fade to a sad, dim blue. Beep… boop… “Why does nobody want to play with me? I am an excellent tidier.”',
  '{name} sits down on the floor next to him. “When you bump into someone or break something, even by accident, you say sorry.” Tinker searches his whole memory. Whirr, whirr, whirr. “Word not found.”',
  '“A good sorry has three parts,” says {name}, counting on three fingers. “Say what you did. Say sorry. Then help fix it.” Tinker saves it in his memory, very carefully, in a folder marked VERY IMPORTANT.',
  'Tinker rolls slowly over to Nova, his wheels hardly squeaking at all. “I knocked down your tower. I am sorry. Can I help you build it again?” Nova wipes her eyes and smiles a little smile. “Yes, please.”',
  'Then he fluffs Lumi’s tail with his tiny brush until it glows again. He mops up the juice and pours Dream a brand-new cup, without spilling a drop. “I am sorry,” he says each time, and everyone can tell he really means it.',
  'Then everyone builds the tallest tower ever, all together, higher than the bookshelf. Tinker holds the very top block with his grabby arm, slowly and carefully, and this time nobody knocks anything over.',
  'Now Tinker’s favorite word is sorry. His second favorite word is thank you. And whenever he says them, his lights glow all the colors of the rainbow, and {name} gives him a great big high five!',
];

export default {
  id: 'robot-who-learned-to-say-sorry',
  title: 'The Robot Who Learned to Say Sorry',
  mood: 'daytime',
  genre: 'robots',
  blurb:
    'Tinker the tidy-up robot knocks over towers, rolls over tails and spills juice, and says “Error. Not my fault.” Until {name} teaches him a brand-new word.',
  lesson: 'A good sorry has three parts: say what you did, say sorry, and help fix it.',
  artStyle:
    'Bright, playful picture-book art in glowing gouache with a soft galaxy glow: a small round silver tidy-up robot with squeaky wheels, grabby arms and a face of blinking lights that change color with his mood, a cozy playroom with toy cars, crayons, puzzle pieces and a tall wooden block tower, a spilled cup of grape juice on a rug, warm and funny. Lumi is a small orange fox with a softly glowing tail; Nova a fluffy grey cat; Dream a white bunny with a pink nose.',
  scenes: [
    'Tinker the robot rolling into the playroom, waving his grabby arms; the child waving back.',
    'Tinker zooming too fast; Nova’s tall block tower crashing, blocks flying.',
    'Nova’s lip wobbling; Tinker blinking: “Error. Not my fault.”',
    'Tinker rolling over Lumi’s glowing tail; Lumi hopping up.',
    'Dream’s grape juice splashing on the rug; everyone frowning, arms folded.',
    'Tinker alone in the corner, his lights a sad dim blue.',
    'The child sitting beside Tinker; “Word not found” on his little screen.',
    'The child counting three fingers; Tinker saving a folder marked IMPORTANT.',
    'Tinker saying sorry to Nova; Nova smiling a little smile.',
    'Tinker brushing Lumi’s tail and pouring Dream a new cup of juice.',
    'Everyone building the tallest tower together; Tinker placing the top block.',
    'Tinker’s lights glowing rainbow; the child giving him a high five.',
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
      ask: 'How should {name} help Nova feel better: give her a hug, or pick up the blocks with her?',
      options: [
        {
          icon: '🤗',
          label: 'Give a hug',
          line: '{name} gives Nova a big, warm hug. But Tinker is already zooming off again…',
        },
        {
          icon: '🧱',
          label: 'Pick up blocks',
          line: '{name} helps Nova pick up the blocks. But Tinker is already zooming off again…',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} help Tinker practice saying sorry: with a teddy bear, or in front of a mirror?',
      options: [
        {
          icon: '🧸',
          label: 'Teddy bear',
          line: 'Tinker practices on a teddy bear. “I am sorry, Teddy.” Now he is ready!',
        },
        {
          icon: '🪞',
          label: 'Mirror',
          line: 'Tinker practices in the mirror. “I am sorry, Tinker.” Now he is ready!',
        },
      ],
    },
  ],
} satisfies StarterStory;
