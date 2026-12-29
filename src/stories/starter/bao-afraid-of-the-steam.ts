import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Carts roll. Tea pours.',
  '“I’m not here.”',
  'Tik, tik, tik.',
  '{name} peeks in.',
  'Steam is soft.',
  'THUMP! Hiss!',
  'Breathe in…',
  '…and out.',
  'Puff! A smile!',
  'Tap, tap. Thank you.',
  'Round and round.',
  'Peek, breathe, rise.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is in a teahouse in Hong Kong with Grandpa. People come here to drink tea and eat. Carts go by with little baskets of food on them.',
  'In the smallest basket is a little white bun. Her name is Bobo. When she’s scared, she hides under the lid. “I’m not here,” she whispers.',
  'It’s time to cook the buns in hot steam. Steam is like a warm cloud. Bobo is so scared that she shakes! Her lid goes tik, tik, tik.',
  '{name} hears the little sound. {name} lifts up the lid, just a tiny bit. There’s Bobo!',
  '“The steam is so big,” says Bobo. “It looks big,” says {name}. “But it’s just warm air. It’s like your own breath on a cold day.”',
  'THUMP! The lady with the cart makes a loud sound. Hiss! Here comes the steam! Bobo hides under the lid again.',
  '{name} holds the lid open so Bobo can see. “Breathe with me,” says {name}. “Breathe in, like you smell something good…”',
  '“…and breathe out, like you blow on hot tea.” In… and out. Now the steam feels nice. It’s like a warm blanket! Bobo isn’t scared.',
  'Puff! The steam makes Bobo grow! She gets big and round and soft. The top of her opens up, and it looks just like a smile.',
  'When someone gives Grandpa tea, he taps the table with two fingers. That’s how you say thank you here. Bobo does it too. Tap, tap!',
  'The lady puts Bobo on the very top of the cart. Bobo doesn’t hide now. She waves to everyone!',
  'You can do it too, {name}. If you get scared, take a little look. Breathe in. Breathe out. You’ll feel big and brave, just like Bobo.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Have you ever been to a teahouse in Hong Kong, {name}? Carts roll between the tables, stacked with little bamboo baskets, and teapots steam like sleepy dragons.',
  'In the very smallest basket sits Bobo, a little white bun. When Bobo is scared, she tucks herself under the edge of the lid and whispers, “I’m not here.”',
  'Today the big steam is coming. “It makes you fluffy,” say the other buns. But Bobo trembles, and her lid goes tik, tik, tik.',
  'You hear it, {name}, that tiny rattle, softer than a spoon. So you lift the lid, just a crack, and there she is.',
  '“The steam is so big,” says Bobo. “Steam looks big,” you tell her, “but it is only warm air, like your breath on a cold window.”',
  'THUMP! Auntie Wing stamps a table card and sings out the names of the dishes. The steam hisses up. Bobo hides again.',
  'So you hold the lid, {name}, open just enough for her to see you. “Breathe with me,” you say. “In, like smelling tea…”',
  '“…and out, like cooling it.” In and out, slow and soft. The steam curls round Bobo like a warm blanket. It isn’t scary at all.',
  'Puff! Bobo rises, round and soft and white, and her top opens up in a big smile. She is the fluffiest bun in the whole teahouse.',
  'At the table, Grandpa taps two fingers when his tea is poured. That means thank you. Bobo taps two tiny fingers too.',
  'Auntie Wing sets Bobo on top of the cart, in the place of honor. Round the room she rides, waving to every table.',
  'And if a worry ever comes puffing at you, {name}, you know what to do. Peek out. Breathe in, breathe out. And rise.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Have you ever been to a teahouse in Hong Kong, {name}? In the morning it hums. Carts roll between the round tables, stacked with little bamboo baskets, and the teapots steam like sleepy dragons.',
  'In the very smallest basket sits Bobo, a little white bun as soft as a cloud. Bobo has a habit. When she is scared, she tucks herself under the edge of the lid and whispers, “I’m not here.”',
  'Today the big steam is coming. “It makes you fluffy,” say the other buns, stretching. “It tickles!” But Bobo trembles all over, and her bamboo lid goes tik, tik, tik.',
  'You hear it, {name}, that tiny rattle, softer than a spoon on a saucer. Nobody else notices. So you lift the lid, just a crack, and there she is, small and shaking.',
  '“The steam is so big,” says Bobo. “And I am so small.” “Steam looks big,” you tell her, “but it is only warm air. Like your breath on a cold window. Like a cloud saying hello.”',
  'THUMP! Auntie Wing stamps a table card with her big red stamp and sings out the names of the dishes in a voice like a trumpet. The steam hisses up. Bobo hides all over again.',
  'So you hold the lid, {name}, open just enough for her to see your face. “Breathe with me,” you say. “In, slowly, like you’re smelling warm tea…”',
  '“…and out, slowly, like you’re cooling it.” In and out, slow and soft. The steam curls round Bobo like a warm blanket on a winter morning. It isn’t scary at all. It’s cozy.',
  'Puff! Bobo rises, round and soft and white, and her top opens up in a big, happy smile. She is the fluffiest bun in the whole teahouse. The other buns gasp.',
  'At the table, Grandpa taps two fingers on the cloth when his tea is poured. That is how people in a teahouse say thank you without a word. Bobo taps two tiny fingers on the basket too.',
  'Auntie Wing sets Bobo on top of the cart, in the place of honor, under the little red lamp. Round and round the room she rides, waving to every table. She is not for eating. She is for waving.',
  'And if a worry ever comes puffing at you, {name}, big and hissing, you know what to do. Peek out. Breathe in, like tea. Breathe out, like cooling it. And rise.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Have you ever been to a teahouse in Hong Kong, {name}? In the morning it hums like a hive. Carts roll between the round tables, stacked with little bamboo baskets, and the teapots steam like sleepy dragons waking up.',
  'In the very smallest basket sits Bobo, a little white bun as soft as a cloud and as shy as a snail. Bobo has a habit. When she is scared, she tucks herself under the edge of the lid and whispers, “I’m not here. I’m not here.”',
  'Today the big steam is coming. “It makes you fluffy,” say the other buns, stretching and yawning. “It tickles your toes!” But Bobo trembles all over, and her bamboo lid goes tik, tik, tik.',
  'You hear it, {name}, that tiny rattle, softer than a spoon on a saucer. Nobody else notices, not in all that hum. So you lift the lid, just a crack, and there she is, small and shaking, pretending to be a napkin.',
  '“The steam is so big,” says Bobo. “And I am so small.” “Steam looks big,” you tell her, “but it is only warm air. Like your breath on a cold window. Like a cloud saying hello. It can’t do anything but hug.”',
  'THUMP! Auntie Wing stamps a table card with her big red stamp and sings out the names of the dishes in a voice like a trumpet: dumplings, rice rolls, buns! The steam hisses up. Bobo hides all over again.',
  'So you hold the lid, {name}, open just enough for her to see your face, and not one bit more. “Breathe with me,” you say. “In, slowly, like you’re smelling warm tea…”',
  '“…and out, slowly, like you’re cooling it.” In and out, slow and soft, three times. The steam curls round Bobo like a warm blanket on a winter morning. It isn’t scary at all. It’s cozy.',
  'Puff! Bobo rises, round and soft and white, and her top opens up in a big, happy smile, the way the best buns do. She is the fluffiest bun in the whole teahouse. The other buns gasp, and one drops its sesame seed.',
  'At the table, Grandpa taps two fingers on the cloth when his tea is poured. That is how people in a teahouse say thank you without a word. Bobo taps two tiny fingers on the basket too, very politely.',
  'Auntie Wing sets Bobo on top of the cart, in the place of honor, right under the little red lamp. Round and round the room she rides, waving to every table. She is not for eating. She is for waving.',
  'And if a worry ever comes puffing at you, {name}, big and hissing, you know what to do. Peek out. Breathe in, like tea. Breathe out, like cooling it. And rise. Bobo still hides sometimes. But now she always peeks.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Have you ever been to a teahouse in Hong Kong, {name}? In the morning it hums like a hive. Carts roll between the round tables, stacked high with little bamboo baskets, and the teapots steam like sleepy dragons waking up. Families talk and laugh over the clatter.',
  'In the very smallest basket sits Bobo, a little white bun as soft as a cloud and as shy as a snail. Bobo has a habit. When she is scared, she tucks herself under the edge of the lid, closes her eyes and whispers, “I’m not here. I’m not here.”',
  'Today the big steam is coming. “It makes you fluffy,” say the other buns, stretching and yawning in their baskets. “It tickles your toes! You’ll love it!” But Bobo trembles all over, and her bamboo lid goes tik, tik, tik.',
  'You hear it, {name}, that tiny rattle, softer than a spoon on a saucer. Nobody else notices, not in all that happy hum. So you lift the lid, just a crack, and there she is, small and shaking, pretending very hard to be a napkin.',
  '“The steam is so big,” says Bobo. “And I am so small.” “Steam looks big,” you tell her, “but it is only warm air. Like your breath on a cold window. Like a cloud saying hello. It can’t do anything but hug.”',
  'THUMP! Auntie Wing stamps a table card with her big red stamp and sings out the names of the dishes in a voice like a trumpet: shrimp dumplings, rice rolls, barbecue buns! The steam hisses up all around. Bobo hides all over again.',
  'So you hold the lid, {name}, open just enough for her to see your face, and not one bit more. You don’t hurry her. You don’t say, “Don’t be silly.” You say, “Breathe with me. In, slowly, like you’re smelling warm tea…”',
  '“…and out, slowly, like you’re cooling it.” In and out, slow and soft, three times. The steam curls round Bobo like a warm blanket on a winter morning. It isn’t scary at all. It’s cozy, and it smells like Sunday.',
  'Puff! Bobo rises, round and soft and white, and her top opens up in a big, happy smile, the way the very best buns do. She is the fluffiest bun in the whole teahouse. The other buns gasp, and one of them drops its sesame seed.',
  'At the table, Grandpa taps two fingers on the cloth when his tea is poured. That is how people in a teahouse say thank you without a word, so nobody has to stop talking. Bobo taps two tiny fingers on her basket too, very politely.',
  'Auntie Wing sets Bobo on top of the cart, in the place of honor, right under the little red lamp. Round and round the room she rides, past the fish tank and the big round tables, waving to everyone. She is not for eating. She is for waving.',
  'And if a worry ever comes puffing at you, {name}, big and hissing, you know what to do. Peek out. Breathe in, like tea. Breathe out, like cooling it. And rise. Bobo still hides sometimes, you know. But now, she always, always peeks.',
];

export default {
  id: 'bao-afraid-of-the-steam',
  title: 'The Bun Who Was Afraid of the Steam',
  mood: 'daytime',
  genre: 'cultures',
  voice: 'tender-lyrical',
  touches: ['feelings-strategy', 'silly-food'],
  blurb:
    'In a busy Hong Kong teahouse, Bobo the little bun hides under her lid whenever she’s scared, and today the big steam is coming. {name} hears her lid rattle, holds it open a crack, and breathes with her until she puffs up into the fluffiest bun of all.',
  lesson: 'Big worries are often mostly air; a slow breath with a friend helps you rise.',
  artStyle:
    'Soft, misty watercolor with gentle washes and fine pencil details, in steamy creams, bamboo gold, jade green and warm lantern red: a bustling Hong Kong teahouse with round tables, white tablecloths, rolling carts stacked with bamboo baskets, a fish tank by the wall, little red lamps and swirls of steam softening every edge. Bobo is a small round white bun with rosy cheeks, a pinch on top that opens into a smile, and big shy eyes peeking from under a bamboo lid. Auntie Wing is a brisk, kind cart lady with a big red stamp and a bright voice; Grandpa wears a cardigan and taps two fingers by his teacup. Tender, quiet and cozy, nothing scary.',
  scenes: [
    'A busy teahouse in the morning; carts of bamboo baskets between round tables.',
    'Bobo tucked under the edge of her basket lid, eyes shut.',
    'The other buns stretching happily; Bobo’s lid rattling.',
    '{name} lifting the lid a crack and finding Bobo.',
    '{name} breathing on a pretend window to show that steam is only air.',
    'Auntie Wing stamping a card with a big red stamp; steam hissing.',
    '{name} holding the lid open just a little, face close and calm.',
    'Soft steam curling round Bobo like a blanket.',
    'Bobo puffed up round and fluffy, her top opened in a smile.',
    'Grandpa tapping two fingers by his teacup; Bobo tapping too.',
    'Bobo riding on top of the cart under a little red lamp, waving.',
    'Bobo peeking out from her lid, smiling at {name}.',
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
      ask: 'What should {name} whisper to Bobo?',
      options: [
        {
          icon: '🤍',
          label: '“I’m right here”',
          line: '“I’m right here with you,” whispers {name}.',
        },
        {
          icon: '☁️',
          label: '“You’re safe”',
          line: '“You’re safe, little bun,” whispers {name}.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} help Bobo come out again?',
      options: [
        {
          icon: '👀',
          label: 'Peek and smile',
          line: '{name} peeks in and gives Bobo a slow, warm smile.',
        },
        {
          icon: '🎵',
          label: 'Hum a soft song',
          line: '{name} hums a soft, slow song to Bobo.',
        },
      ],
    },
  ],
} satisfies StarterStory;
