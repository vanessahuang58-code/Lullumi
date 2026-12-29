import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Sports day!',
  'Hop, hop! Frog wins.',
  'ROAR! Stamp!',
  'Splash! Ball gone.',
  'Leo hides.',
  '{name} sits close.',
  'Breathe in. Roar out.',
  'Calm now.',
  'Sorry, Frog.',
  'Wobble, wobble, bump!',
  'Good game!',
  'A ribbon for Leo!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s sports day! Leo is a little lion. He wants to win every game.',
  'First, they hop in sacks. Leo hops fast. But Frog hops faster, and Frog wins!',
  'Leo is so mad! He stamps his feet. He roars and kicks his sack.',
  'Next, they throw a ball. Leo misses. So he throws the ball into the river! Splash!',
  'Leo runs away and hides behind a rock. “I hate losing!” he says.',
  '{name}, Lumi and Dream find him. “Losing feels bad,” says {name}. “It’s okay to be mad.”',
  '“When I’m mad, I breathe like a lion,” says {name}. Breathe in slowly. Let out a soft roar. They do it together.',
  'Now Leo isn’t so mad. “But everyone saw me stamp and roar,” he says.',
  '“You can say sorry,” says {name}. So Leo says sorry to Frog, and he gets the ball back.',
  'The last race is for two. Leo and {name} tie their legs together. They wobble and fall over! They come last!',
  'But Leo is laughing! “We lost, and it was fun! Good game!”',
  'Leo gets a ribbon. It says he was the best good sport!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s sports day in the jungle! Leo the lion cub loves to win. “I’ll win everything!” he says.',
  'First is the sack race. Leo hops fast, but Little Frog hops faster, and wins!',
  'Leo’s face goes hot. He stamps his paws, ROARS, and kicks his sack away. Everyone goes quiet.',
  'Next is ball toss. Leo misses. Dream gets it in! Leo throws the ball into the river. Splash!',
  'Then Leo runs off and hides behind a big rock, with his arms folded. “I hate losing!”',
  '{name}, Lumi and Dream find him. “Losing feels yucky,” says {name}. “It’s okay to feel cross.”',
  '“When I’m cross, I do lion breaths,” says {name}. Breathe in slowly. Let out a soft roar. They do it together.',
  'Leo’s face cools down. His paws stop shaking. “But everyone saw me being grumpy,” he says.',
  '“You can say sorry and try again,” says {name}. So Leo says sorry to Frog and fetches the ball.',
  'The last race is the three-legged race. Leo and {name} wobble, tumble over and come last!',
  'But Leo is laughing! “We lost, and it was the most fun ever!” He shakes paws. “Good game!”',
  'At the end, everyone gets a ribbon. Leo’s says “Best Good Sport.” He wears it all day.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s sports day in the jungle, with flags and bunting everywhere! Leo the lion cub loves to win more than anything. “I’m going to win every single race!” he says.',
  'First is the sack race. Everyone climbs into a sack. Ready, steady, go! Leo hops fast, boing, boing. But Little Frog hops even faster, and wins!',
  'Leo’s face goes hot and red. He stamps his paws, lets out a big, loud ROAR, and kicks his sack right across the field. Everyone goes very quiet.',
  'Next is the ball toss. Leo throws and misses the basket. Then Dream throws, and it goes right in! Leo grabs the ball and throws it into the river. Splash!',
  'Then Leo runs off and hides behind a big rock, with his arms folded tight and his tail twitching. “I hate losing,” he growls. “I hate it, I hate it!”',
  '{name}, Lumi the fox and Dream the bunny find him there. {name} sits down next to him. “Losing feels really yucky,” says {name} kindly. “It’s okay to feel cross.”',
  '“When I feel cross,” says {name}, “I do a lion breath. Breathe in slowly through your nose. Then let it out with a soft, gentle roar.” They do it together, three times.',
  'Slowly, Leo’s face cools down. His paws stop shaking. His tail stops twitching. “But everyone saw me being grumpy,” he says in a small voice.',
  '“That’s okay. You can say sorry, and try again,” says {name}. “Games are for fun.” So Leo says sorry to Frog, and he fetches the ball out of the river.',
  'The last race is the three-legged race. Leo and {name} tie their legs together. Ready, go! They wobble, they giggle, they tumble over, and they come last!',
  'But Leo is laughing so much that he can hardly breathe. “We lost,” he says, “and it was the most fun ever!” He shakes everyone’s paw. “Good game! Good game!”',
  'At the end of sports day, everyone gets a ribbon. Leo’s ribbon says “Best Good Sport.” He is so proud that he wears it all day, and even to bed.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s sports day in the jungle, with flags and bunting hanging from every tree! Leo the lion cub loves to win more than anything in the world. “I’m going to win every single race!” he announces.',
  'First is the sack race. Everyone climbs into a sack and holds it up high. Ready, steady, go! Leo hops fast, boing, boing, boing. But Little Frog hops even faster, and wins by a nose!',
  'Leo’s face goes hot and red. He stamps his paws, lets out a big, loud ROAR, and kicks his sack right across the field. Everyone stops and goes very, very quiet.',
  'Next is the ball toss. Leo throws as hard as he can, and misses the basket. Then Dream throws, gently, and it goes right in! Leo grabs the ball and hurls it into the river. Splash!',
  'Then Leo runs off and hides behind a big grey rock, with his arms folded tight and his tail twitching crossly. “I hate losing,” he growls. “I hate it, I hate it, I hate it!”',
  '{name}, Lumi the fox and Dream the bunny find him there. {name} sits down quietly next to him. “Losing feels really yucky,” says {name} kindly. “It’s okay to feel cross about it.”',
  '“When I feel cross,” says {name}, “I do a lion breath. Breathe in slowly through your nose, all the way down. Then let it out with a soft, gentle roar.” They do it together, three times.',
  'Slowly, Leo’s face cools down. His paws stop shaking. His tail stops twitching. He takes one more breath. “But everyone saw me being grumpy,” he says, in a small, wobbly voice.',
  '“That’s okay. You can say sorry, and you can try again,” says {name}. “Games are for having fun.” So Leo walks back and says sorry to Frog, and he wades in to fetch the ball out of the river.',
  'The very last race is the three-legged race. Leo and {name} tie their legs together with a ribbon. Ready, go! They wobble, they giggle, they tumble over in a heap, and they come last of all!',
  'But Leo is laughing so much that he can hardly breathe. “We lost,” he gasps, “and it was the most fun ever!” He goes round and shakes everyone’s paw. “Good game! Good game!”',
  'At the end of sports day, everyone gets a ribbon. Leo’s ribbon says “Best Good Sport.” He is so proud of it that he wears it for the rest of the day, and even to bed.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s sports day in the jungle, with flags and bunting hanging from every tree and a big chalk line across the field! Leo the lion cub loves to win more than anything else in the whole world. “I’m going to win every single race,” he announces to everyone.',
  'First is the sack race. Everyone climbs into a scratchy sack and holds it up to their chin. Ready, steady, go! Leo hops fast, boing, boing, boing, his mane bouncing. But Little Frog hops even faster, and wins by the length of a nose!',
  'Leo’s face goes hot and red, like a tomato. Before he can stop himself, he stamps his paws, lets out a big, loud, scary ROAR, and kicks his sack right across the field. Everyone stops what they’re doing and goes very, very quiet.',
  'Next is the ball toss. Leo throws as hard as he can, and misses the basket completely. Then Dream throws, gently and carefully, and it drops right in! Leo grabs the ball, spins round, and hurls it into the river. Splash!',
  'Then Leo runs off and hides behind a big grey rock at the edge of the field, with his arms folded tight and his tail twitching crossly. “I hate losing,” he growls to nobody. “I hate it, I hate it, I hate it!”',
  '{name}, Lumi the fox and Dream the bunny find him there. {name} doesn’t say “stop it” or “be good.” {name} just sits down quietly next to him. “Losing feels really yucky,” says {name} kindly. “It’s okay to feel cross about it.”',
  '“When I feel cross,” says {name}, “I do a lion breath. Breathe in slowly through your nose, all the way down to your tummy. Then let it out with a soft, gentle roar, like a sleepy lion.” They do it together, three slow times.',
  'Slowly, Leo’s face cools down. His paws stop shaking. His tail stops twitching. He takes one more big breath, just to be sure. “But everyone saw me being grumpy,” he says, in a small, wobbly voice, “and I kicked my sack.”',
  '“That’s okay. You can say sorry, and you can try again,” says {name}. “Games are for having fun, not just for winning.” So Leo walks back and says sorry to Frog, properly, and then he wades right into the river to fetch the ball.',
  'The very last race is the three-legged race. Leo and {name} tie their legs together with a ribbon and put their arms round each other. Ready, go! They wobble, they giggle, they tumble over in a great big heap, and they come last of all!',
  'But Leo is laughing so much that he can hardly breathe, rolling about on the grass. “We lost,” he gasps, “and it was the most fun I’ve ever had!” Then he goes round and shakes everyone’s paw. “Good game! Good game, Frog!”',
  'At the end of sports day, everyone lines up to get a ribbon. Leo’s ribbon is gold, and it says “Best Good Sport.” He is so proud of it that he wears it for the rest of the day, and he even wears it to bed.',
];

export default {
  id: 'lion-who-hated-losing',
  title: 'The Lion Who Hated Losing',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'It’s sports day in the jungle, and Leo the lion cub wants to win every race. But when Little Frog wins the sack race, Leo stamps, roars and kicks his sack across the field.',
  lesson: 'Losing can feel yucky. Slow breaths help big feelings settle, and games are for fun.',
  artStyle:
    'Bright, warm feelings picture-book art in sunny watercolor and colored pencil: a jungle sports day with flags and bunting between trees, a fluffy lion cub named Leo with a little mane (red-faced and stamping, then calm and laughing), a tiny green frog winning a sack race, a ball splashing into a river, Leo hiding behind a grey rock with folded arms, the friends doing slow lion breaths together, a wobbly three-legged race tumble, a gold ribbon reading “Best Good Sport.” Jungle greens, sunny yellow, lion gold and bunting colors. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Honest, warm and encouraging.',
  scenes: [
    'A jungle sports day with flags and bunting; Leo the lion cub boasting.',
    'The sack race: Little Frog hopping past Leo to win.',
    'Leo red-faced, stamping, roaring and kicking his sack; everyone quiet.',
    'Leo throwing the ball into the river with a splash.',
    'Leo hiding behind a big grey rock with his arms folded.',
    'The child, Lumi the orange fox and Dream the white bunny sitting quietly beside Leo.',
    'Everyone doing slow lion breaths together, letting out soft roars.',
    'Leo calmer, ears down, looking a little embarrassed.',
    'Leo saying sorry to Little Frog and wading in to fetch the ball.',
    'Leo and the child in a three-legged race, tumbling over in a laughing heap.',
    'Leo laughing on the grass, then shaking paws: “Good game!”',
    'Leo proudly wearing a gold “Best Good Sport” ribbon.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'What should {name} wear for sports day: a stripy sweatband, or a sparkly cape?',
      options: [
        {
          icon: '🎽',
          label: 'A stripy sweatband',
          line: '{name} puts on a stripy sweatband to cheer on the racers.',
        },
        {
          icon: '🦸',
          label: 'A sparkly cape',
          line: '{name} puts on a sparkly cape that flaps when {name} claps.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} say to Leo: “Everyone has grumpy days,” or “I still like you”?',
      options: [
        {
          icon: '🌦️',
          label: '“Grumpy days happen”',
          line: '“Everyone has grumpy days, even me,” says {name}. Leo looks up, surprised.',
        },
        {
          icon: '💛',
          label: '“I still like you”',
          line: '“I still like you, Leo,” says {name}. Leo’s ears perk up a little.',
        },
      ],
    },
  ],
} satisfies StarterStory;
