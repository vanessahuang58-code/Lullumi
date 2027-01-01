import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Dog day! Woof!',
  'Flowers for Kalu.',
  'Kalu? Where?',
  'Look, look!',
  'Flowers for Lumi?',
  'More for Lumi!',
  'Bang! Oh, Kalu.',
  '{name} sees a tail.',
  'Shh. Soft song.',
  'Little lights.',
  'Sing, sing!',
  'Lumi! So many flowers!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi visit Sujan in Nepal. There’s a festival here to thank the animals. And today is dog day!',
  'Sujan made a necklace of flowers for his dog, Kalu. It’s to say, “Thank you for being my friend.”',
  '“Kalu! Here, Kalu!” calls Sujan. But Kalu doesn’t come.',
  'They look up and down the street. All the dogs are wearing flowers. But they can’t find Kalu!',
  'A neighbor sees Lumi. “What a pretty dog!” she says. She puts flowers on Lumi! But Lumi is a fox!',
  'Then a man gives Lumi more flowers, and some food too. Lumi doesn’t mind at all!',
  'Bang! Someone sets off a firework. It’s so loud! “Where is Kalu?” asks Sujan. He is sad.',
  '{name} looks under the bed. There’s a black tail! It shakes when the fireworks go bang.',
  'It’s Kalu! He’s hiding because he’s scared of the loud bangs. They sing to him softly. Then they put his flowers on him.',
  'At night, little lamps glow in all the windows.',
  'Kids come to the door and sing songs. Sujan’s family gives them candy.',
  'And Lumi has more flowers than any dog in town! Happy dog day, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Tihar in Nepal, a festival of lights that thanks the animals. And today is a very special day. It’s dog day!',
  'Sujan has made a necklace of orange marigolds for his dog, Kalu, to say thank you for being a loyal friend.',
  '“Kalu! Here, Kalu!” calls Sujan. But Kalu doesn’t come running like he usually does.',
  'They look in the yard, on the roof and down the street. Every dog in town is wearing flowers. But no Kalu!',
  'The auntie next door sees Lumi. “What a pretty dog!” she says, and puts a flower necklace on Lumi!',
  'Then the uncle across the street gives Lumi another one, and a bowl of food. Lumi doesn’t mind one bit.',
  'Bang! A firework pops far away. Sujan looks sad. “Where is Kalu?”',
  'Then {name} notices something. Under the bed is a black tail, and it shakes every time there’s a bang.',
  'Kalu is scared of the loud noises! They crawl under quietly, sing softly and gently put on his flowers. Kalu licks Sujan’s nose.',
  'That night, little oil lamps glow in every window, because Tihar is a festival of lights.',
  'Children come to the door singing special Tihar songs, and Sujan’s family gives them sweets.',
  'Lumi is wearing five flower necklaces now, more than any dog in town! Happy Tihar, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Tihar in Nepal, a five-day festival of lights. On some days, people thank the animals who help them. And today is a very special day. It’s Kukur Tihar, dog day!',
  'Sujan has made a necklace of orange marigolds for his dog, Kalu, and Mom has a dish of red powder for a dot on his forehead. “It’s to say thank you for being a loyal friend,” says Sujan.',
  '“Kalu! Here, Kalu!” calls Sujan, holding up the flowers. But Kalu doesn’t come running like he always does.',
  'They look in the yard, up on the flat roof and all the way down the street. Every dog in town is strolling around proudly in flowers. But there’s no Kalu!',
  'The auntie next door sees Lumi sniffing by her gate. “What a pretty dog!” she says, and pops a flower necklace over Lumi’s head and a red dot on Lumi’s forehead.',
  'Then the uncle across the street gives Lumi another necklace, and a bowl of yummy food. Then the baker gives Lumi a third! Lumi doesn’t mind being a dog for the day at all.',
  'Bang! A firework pops somewhere far away. Sujan’s shoulders droop. “Where is Kalu? He always loves dog day.”',
  'Then {name} notices something small. Under Sujan’s bed is a black tail, tucked in tight, and it shakes every time there’s a bang outside.',
  'Kalu is scared of the loud noises! So they crawl under the bed very quietly, sing a soft song and gently put on his flowers and his red dot. Kalu licks Sujan’s nose. Thank you, Kalu.',
  'That night, little oil lamps glow along every window and doorway, because Tihar is a festival of lights. Kalu snuggles on Sujan’s lap, far from the noise.',
  'Groups of children come to the door, singing special Tihar songs, and Sujan’s family gives them sweets and crispy, ring-shaped sel roti.',
  'By bedtime, Lumi is wearing five flower necklaces, more than any dog in the whole town! Lumi looks very proud. Happy Tihar, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Tihar in Nepal, a five-day festival of lights. On some of the days, people thank the animals who help them: crows on the first day, and cows later on. And today is a very special day. It’s Kukur Tihar, dog day!',
  'Sujan has made a long necklace of orange marigolds for his dog, Kalu, and Mom has a little dish of red powder to put a dot, called a tika, on his forehead. “It’s to say thank you for being a loyal friend all year,” says Sujan.',
  '“Kalu! Here, Kalu!” calls Sujan, holding up the flowers and a treat. But Kalu doesn’t come running and wagging like he always does.',
  'They look in the yard, up on the flat roof and all the way down the busy street. Every dog in town is strolling around proudly in flowers and red dots, even the street dogs. But there’s no Kalu anywhere!',
  'The auntie next door sees Lumi sniffing by her gate. “What a pretty dog!” she says, and pops a flower necklace over Lumi’s head and a red tika on Lumi’s forehead.',
  'Then the uncle across the street gives Lumi another necklace and a bowl of yummy food. Then the baker gives Lumi a third! Lumi doesn’t mind being a dog for the day one little bit.',
  'Bang! A firework pops somewhere far away across the valley. Sujan’s shoulders droop. “Where is Kalu?” he says. “He always loves dog day.”',
  'Then {name} notices something small. Under Sujan’s bed is a black tail, tucked in tight, and it trembles every single time there’s a bang outside.',
  'Kalu is scared of the loud noises! So they crawl under the bed very quietly, sing him a soft song and gently put on his flowers and his red tika. Kalu wags his tail and licks Sujan’s nose. Thank you, Kalu.',
  'That night, little oil lamps and candles glow along every window, step and doorway, because Tihar is a festival of lights. Kalu snuggles on Sujan’s lap, far away from the noise.',
  'Groups of children come to the door, singing special Tihar songs called deusi, and Sujan’s family gives them sweets, coins and crispy, ring-shaped sel roti.',
  'By bedtime, Lumi is wearing five flower necklaces, more than any dog in the whole town, and sits up very straight and proud. Happy Tihar, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s Tihar in Nepal, a five-day festival of lights in the autumn. On some of the days, people thank the animals who share their lives: crows on the first day, and cows later on. And today is a very special day. It’s Kukur Tihar, dog day!',
  'Sujan has made a long necklace of orange marigolds for his dog, Kalu, and Mom has a little dish of red powder for a tika, a dot on his forehead. “It’s to say thank you for being a loyal friend all year,” says Sujan. “Dogs guard our homes and love us, no matter what.”',
  '“Kalu! Here, Kalu!” calls Sujan, holding up the flowers and a treat. But Kalu doesn’t come running and wagging and jumping like he always does. The yard is very quiet.',
  'They look in the yard, up on the flat roof where the laundry hangs and all the way down the busy street. Every dog in town is strolling around proudly in flowers and red dots, even the street dogs, who get food from every house today. But there’s no Kalu anywhere!',
  'The auntie next door sees Lumi sniffing curiously by her gate. “What a pretty dog!” she says, and before anyone can explain, she pops a flower necklace over Lumi’s head and a red tika on Lumi’s forehead.',
  'Then the uncle across the street gives Lumi another necklace and a bowl of yummy food. Then the baker gives Lumi a third! Lumi doesn’t mind being a dog for the day one little bit, and practices a very polite “woof.”',
  'Bang! A firework pops somewhere far away across the valley. Sujan’s shoulders droop. “Where is Kalu?” he says quietly. “He always loves dog day best of all.”',
  'Then {name} notices something small. Under Sujan’s bed is a black tail, tucked in tight, and it trembles every single time there’s a bang outside, even a faraway one.',
  'Kalu is scared of the loud noises! So they crawl under the bed very quietly, sing him a soft song and gently put on his flowers and his red tika there in the dark. Kalu wags his tail, inches out and licks Sujan’s nose. Thank you, Kalu.',
  'That night, little oil lamps and candles glow along every window, step and doorway, because Tihar is a festival of lights, and the whole town twinkles. Kalu snuggles on Sujan’s lap, wrapped in a blanket, far away from the noise.',
  'Groups of children come to the door, singing special Tihar songs called deusi and dancing on the doorstep, and Sujan’s family gives them sweets, coins and crispy, ring-shaped sel roti, still warm.',
  'By bedtime, Lumi is wearing five flower necklaces, more than any dog in the whole town, and sits up very straight and proud, with a red tika and a marigold behind each ear. Happy Tihar, {name}!',
];

export default {
  id: 'day-the-dogs-wore-flowers',
  title: 'The Day the Dogs Wore Flowers',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'During Tihar in Nepal, there’s a whole day for thanking dogs, with flower necklaces and treats! Sujan has made a marigold necklace for his dog, Kalu. But Kalu is nowhere to be found.',
  lesson:
    'Animals are our friends and have feelings too; when someone is scared, a soft voice helps most.',
  artStyle:
    'Warm, cheerful Nepalese-inspired picture-book art with soft gouache and glowing light: a hillside town in Nepal with brick houses, carved wooden windows and flat roofs with laundry, Himalayan peaks in the distance, happy dogs everywhere wearing orange marigold necklaces and red forehead dots, a little fox draped in more and more flower necklaces, a black dog hiding under a bed with a trembling tail, little oil lamps glowing along windows and steps at night, children singing at a door, ring-shaped sweet breads. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'A Nepalese town on dog day; dogs in flower necklaces.',
    'Sujan holding a marigold necklace for Kalu.',
    'Sujan calling; an empty yard.',
    'Searching the roof and the street; proud dogs in flowers.',
    'The auntie next door putting flowers on Lumi.',
    'Lumi with three necklaces and a bowl of food.',
    'A far-off firework; Sujan sad.',
    'A trembling black tail under the bed.',
    'Singing softly to Kalu under the bed.',
    'Little oil lamps glowing in every window.',
    'Children singing at the door.',
    'Lumi wearing five flower necklaces, very proud.',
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
      ask: 'What thank-you treat should {name} get ready for Kalu: a crispy ring of sweet bread, or a bowl of yogurt?',
      options: [
        {
          icon: '🍩',
          label: 'Sweet bread ring',
          line: '{name} sets out a crispy ring of sweet bread. Kalu will love it!',
        },
        {
          icon: '🥣',
          label: 'A bowl of yogurt',
          line: '{name} sets out a bowl of creamy yogurt. Kalu will love it!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} try to find Kalu: whistle loudly, or shake his treat box?',
      options: [
        {
          icon: '😗',
          label: 'Whistle loudly',
          line: '{name} whistles a big, loud whistle. Still no Kalu.',
        },
        {
          icon: '📦',
          label: 'Shake the treats',
          line: '{name} shakes the treat box. Rattle, rattle! Still no Kalu.',
        },
      ],
    },
  ],
} satisfies StarterStory;
