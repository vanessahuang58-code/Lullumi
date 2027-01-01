import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Grapes? Picnic, {name}!',
  'Maa! Gobbleworth!',
  'Goat and Vine!',
  'Nibble, nibble! Oi!',
  'Just one more!',
  'A moonlit hill!',
  'No grapes later!',
  'Nibble, nibble, nibble.',
  'Autumn. Grapes, please!',
  'Oh. All gone.',
  'One bunch, hidden!',
  'Share, share, share.',
  'Save the grapes!',
  'Not for goats!',
  'One more hug.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Kwesi lives next door. Tonight he’s taking care of {name}. There are grapes for {name}’s school picnic tomorrow.',
  '“Can I have one more grape?” asks {name}. Kwesi puts a sock on his hand. “Maa! I’m Gobbleworth the goat. I eat everything!”',
  '“Let’s play a game,” says Kwesi. The green blanket is a hill with lots of grass. A long green belt is a grape vine. Her name is Tendrella.',
  'The goat is supposed to eat the grass. But Gobbleworth nibbles on the vine! “Hey!” says Tendrella.',
  '“Don’t eat that!” says {name}. “Those little bits are called shoots. They’ll grow into grapes!” “Just one more bite,” says Gobbleworth.',
  'Then the night-light glows very bright. Now it’s all real! There’s a real hill, and a real vine, and a real goat!',
  '“If you eat my shoots now,” says Tendrella, “there won’t be any grapes for you later.”',
  '“Later is so far away!” says Gobbleworth. Nibble, nibble, nibble! {name} hides one little shoot under a leaf.',
  'Now it’s fall. It’s time for grapes! “Grapes, please!” says Gobbleworth. But there aren’t any.',
  '“You ate them when they were little,” says Tendrella. “Oh,” says Gobbleworth. He’s sad. “I ate them too soon.”',
  '{name} lifts up the leaf. Look! The shoot that {name} hid grew into a bunch of grapes!',
  'They all share the grapes. “Next time, I’ll eat grass,” says Gobbleworth, “and I’ll wait for the grapes.”',
  'Now they’re back in the bedroom. “If I eat the picnic grapes now,” says {name}, “I won’t have any tomorrow.”',
  'They put the grapes away. {name} writes a note. “FOR TOMORROW. NOT FOR GOATS!”',
  '“Goodnight, {name}.” “Just one more hug?” “Just one more,” says Kwesi. You can have lots of those!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Kwesi from next door is babysitting {name}. On the counter sits a bowl of grapes for tomorrow’s class picnic.',
  '“Just one more grape?” asks {name}. Kwesi pulls a stripy sock onto his hand. “Maa! I’m Gobbleworth. I eat EVERYTHING.”',
  '“Let’s play Goat and Vine,” says Kwesi. The green dressing-gown cord curls up the bedpost. It’s Tendrella the vine.',
  'The duvet is a big hill of clover. But Gobbleworth skips it and nibbles the vine. “Oi!” creaks Tendrella.',
  '“Gobbleworth, those curly bits turn into grapes!” says {name}. “Just one more nibble,” says Gobbleworth. Nibble, nibble. Kwesi’s eyes twinkle.',
  'Then the night-light glows extra bright. The bedroom is a moonlit hill. Tendrella is real. Gobbleworth is a real, stripy goat!',
  '“Gobbleworth,” says Tendrella kindly, “if you eat my shoots now, there will be no grapes for you in autumn.”',
  '“Autumn is AGES away,” says Gobbleworth. “Just one more.” Nibble, nibble, nibble. {name} hides one curly shoot behind a leaf.',
  '“And now,” says Kwesi, “it’s autumn.” The leaves turn gold. Gobbleworth trots up. “Grapes, please!” But the branches are bare.',
  '“You nibbled them,” says Tendrella, “back when they were shoots.” Gobbleworth’s beard droops. “Oh. I ate my autumn too early.”',
  '{name} lifts the big leaf. There, safe and round, is one small bunch of purple grapes! The shoot that wasn’t nibbled.',
  'They share them, one each. “I’ll grow more in spring,” says Tendrella. “Clover first next time,” says Gobbleworth, chewing.',
  'The sock is a sock again. {name} thinks. “If I eat the picnic grapes now, there’ll be none tomorrow.”',
  'So they put the grapes in the fridge, with a note in wobbly letters: “FOR TOMORROW. NOT FOR GOATS.”',
  'Kwesi hangs Gobbleworth on the bedpost. “Goodnight, {name}.” “Just one more hug?” “Just one more,” says Kwesi. Maa.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Kwesi from next door is babysitting {name} tonight. He is very good at voices. On the counter sits a bowl of grapes for tomorrow’s class picnic.',
  '“Just one more grape?” asks {name}. “They’re for the picnic,” says Kwesi. Then he pulls a stripy sock onto his hand. “Maa! I’m Gobbleworth, and I eat EVERYTHING. Socks. Homework. Bus tickets.”',
  '“Let’s play Goat and Vine,” says Kwesi. He curls the green dressing-gown cord all the way up the bedpost. “This is Tendrella the vine,” he says, in a creaky voice. “Hello, dearie.”',
  'The big duvet is a whole hill of clover. But Gobbleworth sniffs it. “Boring.” And he goes straight for the curly end of the vine. Nibble! “Oi!” creaks Tendrella.',
  '“Gobbleworth, those curly bits turn into grapes!” says {name}. “Just one more nibble,” says Gobbleworth. Nibble, nibble. Kwesi’s eyes twinkle. That sounds a bit like someone he knows.',
  'Then the night-light glows extra bright. The bedroom turns into a moonlit hill. Tendrella is a real vine, and Gobbleworth is a real, small, stripy goat with a woolly beard!',
  '“Gobbleworth,” says Tendrella kindly, “there is a whole hill of clover for you. If you eat my little shoots now, there will be no grapes in autumn. Not one.”',
  '“Autumn is AGES away,” says Gobbleworth. “Just one more.” Nibble, nibble, nibble. While nobody is looking, {name} tucks one curly shoot safely behind a big leaf.',
  '“And now,” says Kwesi, from his rock, “it’s autumn.” The leaves turn gold. Gobbleworth trots up the hill, licking his lips. “Grapes, please!” But the nibbled branches are bare.',
  '“You nibbled them, dearie,” says Tendrella, “back when they were shoots.” Gobbleworth’s beard droops. His ears droop. “Oh,” he says in a small voice. “I ate my autumn too early.”',
  '{name} lifts the big leaf. There, safe and round, hangs one small bunch of purple grapes, from the only shoot that wasn’t nibbled. Gobbleworth gasps. “Maa!”',
  'They share them out, one each, under the moon. “I’ll grow more shoots in spring,” says Tendrella. “Clover first next time,” says Gobbleworth, chewing slowly. “Lots of clover.”',
  'Then the night-light fades. The sock is a sock again, and the cord is a cord. {name} thinks. “Kwesi, if I eat the picnic grapes tonight, there won’t be any tomorrow.”',
  '“Gobbleworth says that’s very wise,” says Kwesi. So they put the grapes in the fridge, with a note in wobbly letters: “FOR TOMORROW. NOT FOR GOATS.”',
  'Kwesi hangs Gobbleworth on the bedpost and turns down the light. “Goodnight, {name}.” “Just one more hug?” “Just one more,” says Kwesi. And from the bedpost, very softly: “Maa.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Kwesi from next door is babysitting {name} tonight. He is very good at voices and very bad at hiding snacks. On the counter sits a bowl of green grapes for tomorrow’s class picnic.',
  '“Just one more grape?” asks {name}. “They’re for the picnic, remember?” says Kwesi. Then he pulls a stripy sock onto his hand. “Maa! I’m Gobbleworth, and I eat EVERYTHING. Socks. Homework. Bus tickets.”',
  '“Let’s play Goat and Vine,” says Kwesi. He curls the green dressing-gown cord all the way up the bedpost. “This is Tendrella the vine,” he says, in a creaky, old-lady voice. “Hello, dearie.”',
  'The big duvet is a whole hill of clover, soft and sweet. But Gobbleworth sniffs it. “Boring.” And he goes straight for the curly end of the vine. Nibble, nibble! “Oi!” creaks Tendrella.',
  '“Gobbleworth, those curly bits turn into grapes!” says {name}. “Just one more nibble,” says Gobbleworth. Nibble, nibble. Kwesi’s eyes twinkle. That sounds a lot like someone he knows. Someone in pajamas.',
  'Then the night-light glows extra bright. The bedroom turns into a moonlit hill, and the carpet smells of clover. Tendrella is a real vine, and Gobbleworth is a real, small, stripy goat with a woolly beard!',
  '“Gobbleworth,” says Tendrella kindly, “there is a whole hill of clover just for you. If you eat my little shoots now, there will be no grapes for you in autumn. Not one single grape.”',
  '“Autumn is AGES away,” says Gobbleworth, with his mouth full. “Just one more.” Nibble, nibble, nibble. While nobody is looking, {name} tucks one curly shoot safely behind a big, flat leaf.',
  '“And now,” says Kwesi, from his rock, “it’s autumn.” The leaves turn gold and red. Gobbleworth trots up the hill, licking his lips. “Grapes, please!” But all the nibbled branches are bare.',
  '“You nibbled them, dearie,” says Tendrella gently, “back when they were shoots.” Gobbleworth’s beard droops. His ears droop. “Oh,” he says in a small voice. “I ate my autumn too early.”',
  '{name} lifts the big, flat leaf. There, safe and round, hangs one small bunch of purple grapes, from the only shoot that wasn’t nibbled. Gobbleworth gasps. “Maa! You saved one!”',
  'They share them out, one each, under the moon. “I’ll grow more shoots in spring,” says Tendrella. “Clover first next time,” says Gobbleworth, chewing very slowly to make it last. “Lots of clover.”',
  'Then the night-light fades. The sock is a sock again, and the cord is just a cord. {name} thinks for a moment. “Kwesi, if I eat the picnic grapes tonight, there won’t be any tomorrow.”',
  '“Gobbleworth says that’s very wise,” says Kwesi, nodding the sock. So they tiptoe out and put the grapes in the fridge, with a note in wobbly letters: “FOR TOMORROW. NOT FOR GOATS.”',
  'Kwesi hangs Gobbleworth on the bedpost and turns the light down low. “Goodnight, {name}.” “Just one more hug?” “Just one more,” says Kwesi. And from the bedpost, very softly: “Maa.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Kwesi from next door is babysitting {name} tonight. He is very good at voices, very good at bedtime stories and very bad at hiding snacks. On the counter sits a bowl of green grapes, all ready for tomorrow’s class picnic.',
  '“Just one more grape?” asks {name}, already reaching. “They’re for the picnic, remember?” says Kwesi. Then he pulls a stripy sock onto his hand. “Maa! I’m Gobbleworth, and I eat EVERYTHING. Socks. Homework. Bus tickets. Curtains.”',
  '“Let’s play Goat and Vine,” says Kwesi. He curls the green dressing-gown cord all the way up the bedpost, round and round. “This is Tendrella the vine,” he says, in a creaky, old-lady voice. “Hello, dearie. Mind my shoots.”',
  'The big duvet is a whole hill of clover, soft and sweet and plenty for everyone. But Gobbleworth sniffs it. “Boring.” And he goes straight for the curly end of the vine. Nibble, nibble! “Oi!” creaks Tendrella.',
  '“Gobbleworth, those curly bits turn into grapes!” says {name}. “Just one more nibble,” says Gobbleworth. Nibble, nibble. Kwesi’s eyes twinkle. That sounds an awful lot like someone he knows. Someone in pajamas. Someone near the grapes.',
  'Then the night-light glows extra bright, like a little moon. The bedroom turns into a moonlit hill, and the carpet smells of clover. Tendrella is a real vine, and Gobbleworth is a real, small, stripy goat with a woolly beard!',
  '“Gobbleworth,” says Tendrella kindly, rustling her leaves, “there is a whole hill of clover just for you. If you eat my little shoots now, there will be no grapes for you in autumn. Not one single grape.”',
  '“Autumn is AGES away,” says Gobbleworth, with his mouth full. “Just one more.” Nibble, nibble, nibble, nibble. While nobody is looking, {name} tucks one curly shoot safely behind a big, flat leaf, just in case.',
  '“And now,” says Kwesi, sitting on a mossy rock, “it’s autumn.” The leaves turn gold and red and orange. Gobbleworth trots up the hill, licking his lips. “Grapes, please! Lots!” But all the nibbled branches are bare.',
  '“You nibbled them, dearie,” says Tendrella gently, “back when they were shoots.” Gobbleworth’s beard droops. His ears droop. Even his stripes seem to droop. “Oh,” he says in a small voice. “I ate my autumn too early.”',
  '{name} lifts the big, flat leaf. There, safe and round, hangs one small bunch of purple grapes, from the only shoot that wasn’t nibbled. Gobbleworth gasps so hard his beard wobbles. “Maa! You saved one!”',
  'They share them out, one each, under the big moon. “I’ll grow more shoots in spring,” says Tendrella. “Clover first next time,” says Gobbleworth, chewing very slowly to make it last. “Lots and lots of clover.”',
  'Then the night-light fades back to normal. The sock is a sock again, and the cord is just a cord. {name} thinks for a long moment. “Kwesi, if I eat the picnic grapes tonight, there won’t be any tomorrow.”',
  '“Gobbleworth says that’s very wise,” says Kwesi, nodding the sock up and down. So they tiptoe out and put the grapes in the fridge, behind the milk, with a note in wobbly letters: “FOR TOMORROW. NOT FOR GOATS.”',
  'Kwesi hangs Gobbleworth on the bedpost and turns the light down low. “Goodnight, {name}.” “Just one more hug?” “Just one more,” says Kwesi, and gives a good one. And from the bedpost, very softly: “Maa.”',
];

export default {
  id: 'gobbleworth-the-sock-goat-wants-one-more-nibble',
  title: 'Gobbleworth the Sock Goat Wants One More Nibble (Maa!)',
  mood: 'bedtime',
  genre: 'fablesEnough',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'big-little-moments'],
  source: {
    tale: 'The Vine and the Goat',
    origin: "Aesop's Fables (Townsend no. 78)",
  },
  blurb:
    'Kwesi the babysitter has a stripy sock called Gobbleworth who eats EVERYTHING, especially the one thing he’s asked not to. A bedtime game of Goat and Vine turns into a moonlit hill, and {name} has to decide what to do about tomorrow’s picnic grapes.',
  lesson: 'Don’t gobble up tomorrow’s treat today: good things need time to grow.',
  artStyle:
    'Cosy bedtime pictures in soft pastel and colored pencil on warm cream paper, in lamplight amber, clover green, grape purple and deep night blue; the real bedroom and the pretend hill share the same shapes (the duvet’s folds become the hill’s slopes, the bedpost becomes the vine’s trunk, the night-light becomes the moon), so readers can spot what turned into what. Kwesi is a tall, friendly young man from next door with a big grin, short twisty hair, a mustard cardigan and long arms; he always has a grey-and-red stripy sock on one hand. Gobbleworth is that stripy sock with two mismatched button eyes and a little tuft of white wool for a beard; on the moonlit hill he becomes a small real goat with grey-and-red stripes, the same mismatched eyes and woolly beard. Tendrella is the green dressing-gown cord curled up the bedpost, with a knotted tassel end; on the hill she is a twisty old grapevine with a kind, crinkled face in her bark, curly shoots and big flat leaves. The child wears star-print pajamas. A bowl of green grapes sits on the kitchen counter, later in the fridge behind the milk with a wobbly note. Gentle, funny and sleepy.',
  scenes: [
    'Evening kitchen: Kwesi in his mustard cardigan and the child in pajamas eyeing a bowl of green grapes on the counter.',
    'Kwesi pulling a stripy sock onto his hand; Gobbleworth with mismatched button eyes and a woolly beard says “Maa!”',
    'Kwesi winding the green dressing-gown cord up the bedpost in a curl; the duvet heaped like a hill.',
    'Sock-Gobbleworth ignoring the duvet hill and nibbling the cord’s curly tassel; the child laughing.',
    'The child explaining with a finger raised; Kwesi’s eyes twinkling as he glances toward the kitchen.',
    'The night-light glowing like a moon; the bedroom melting into a moonlit clover hill with a real twisty vine and a small real stripy goat.',
    'Tendrella the vine, with a kind face in her bark, bending her leaves toward Gobbleworth; clover everywhere.',
    'Gobbleworth munching the vine’s shoots while the child secretly tucks one curly shoot behind a big flat leaf.',
    'Autumn on the hill: gold, red and orange leaves; Kwesi on a mossy rock; Gobbleworth staring at bare nibbled branches.',
    'Gobbleworth drooping from beard to ears to stripes; Tendrella looking down gently.',
    'The child lifting the big leaf to reveal one small bunch of purple grapes; Gobbleworth gasping, beard wobbling.',
    'Child, Kwesi and goat sharing grapes one each under a big moon, Gobbleworth chewing very slowly.',
    'Back in the bedroom: the sock is a sock, the cord is a cord; the child thinking, chin in hand.',
    'Kwesi and the child tiptoeing to the fridge and tucking the grapes behind the milk with a wobbly note: NOT FOR GOATS.',
    'The child snuggled in bed getting one more hug from Kwesi; sock-Gobbleworth hanging sleepily on the bedpost; light down low.',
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
      ask: 'What should Gobbleworth say to {name} next: “Maa!” or “Mehhh!”?',
      options: [
        {
          icon: '🐐',
          label: 'Maa!',
          line: '“Maa!” says Gobbleworth to {name}. “What are we playing?”',
        },
        {
          icon: '🧦',
          label: 'Mehhh!',
          line: '“Mehhh!” says Gobbleworth to {name}. “What are we playing?”',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} do: look under the big leaf, or ask Tendrella for help?',
      options: [
        {
          icon: '🍃',
          label: 'Look under the leaf',
          line: '{name} remembers the hidden shoot.',
        },
        {
          icon: '🌿',
          label: 'Ask Tendrella',
          line: 'Tendrella points a curly tendril, and {name} remembers the hidden shoot.',
        },
      ],
    },
  ],
} satisfies StarterStory;
