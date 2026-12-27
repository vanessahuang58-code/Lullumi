import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Big, round moon!',
  'Dream’s cousin!',
  'Down he hops!',
  'Rabbit lanterns!',
  'Yutu? No. Paper!',
  'Pounce! No!',
  'Where is Yutu?',
  '{name} hears pom, pom.',
  'Yutu! Hello!',
  'Mooncake. Yum!',
  'Bye-bye, Yutu!',
  'A tiny bite! Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Tonight is a special night, the Moon Festival. The moon is big and round and very bright!',
  '“A rabbit lives on the moon,” says Dream. “His name is Yutu, and he is my cousin! He is coming to visit tonight.”',
  'A moonbeam shines down to the town, like a slide made of light. Down hops Cousin Yutu! He hops off into the fair.',
  'The friends go to the fair to find him. But there are lanterns shaped like rabbits everywhere!',
  '“Yutu!” says Dream, and hugs a white rabbit. Crinkle! It isn’t Yutu. It’s a lantern made of paper!',
  'Lumi sees a rabbit go by and runs after it. It isn’t Yutu. It’s a lantern on wheels!',
  'The moon goes higher in the sky. Yutu has to go home soon. Where is he?',
  'At home on the moon, Yutu pounds with a big stick. Pom, pom, pom! Now {name} hears it at the fair. Pom, pom, pom! That must be him!',
  'They follow the sound. There’s Yutu! He is using his stick to help the baker mash the filling for mooncakes.',
  'They all share a mooncake. It is a sweet, round cake. Inside is a yellow egg yolk that looks like a little moon!',
  'Now it’s time to go. Yutu hugs Dream. Then he hops up the moonbeam, all the way home. Bye-bye!',
  'The next night, a tiny bit of the moon is gone. Did Yutu take a bite? Dream thinks so!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Tonight is the Mid-Autumn Festival, when the moon is the roundest and brightest of the year. Dream the bunny can’t stop wiggling.',
  '“Guess what?” says Dream. “The rabbit who lives on the moon is my cousin, Yutu! He lives there with Chang’e, the kind moon lady.”',
  'A silver moonbeam slides down to the town square. Pom, pom, pom! A little white rabbit hops down it and into the lantern fair.',
  '{name}, Lumi and Dream hurry to the fair. There are fish lanterns, flower lanterns and star lanterns. And rabbit lanterns everywhere!',
  '“Yutu!” cries Dream, and hugs a white rabbit. Crinkle! It’s a paper lantern.',
  'Lumi pounces at a rabbit hopping past. Whoops! It’s a rabbit lantern on wheels, pulled by a girl named Yue.',
  'The moon climbs higher. “Yutu has to go home before the moon sets,” says Dream. “Where is he?”',
  'Then {name} remembers something. Dream said Yutu is always pounding with his little stick: pom, pom, pom. Listen!',
  'They follow the sound to the mooncake stall. There’s Yutu, helping the baker mash sweet lotus seeds!',
  'The baker gives them a mooncake. Inside is a golden egg yolk, round like the moon. They share it, with a piece for everyone.',
  'The moonbeam shines down again. Yutu hugs Dream, hops up, up, up, and waves from the moon.',
  'The next night, the moon has a tiny bit missing. “Grown-ups say it’s just getting smaller,” whispers Dream. “But I think Yutu took a nibble.” Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Tonight is the Mid-Autumn Festival, a celebration in China when the moon is the roundest and brightest of the whole year. Dream the bunny is so excited that her ears won’t stop wiggling.',
  '“Guess what?” says Dream. “The rabbit who lives on the moon is my cousin, Yutu! He lives there with Chang’e, the kind lady of the moon. If you look closely, you can see him up there.”',
  '“Every Mid-Autumn, families get together to eat mooncakes and carry lanterns,” says Dream, “and this year Yutu promised to visit!” A silver moonbeam slides down to the town square, and a little white rabbit hops off into the lantern fair.',
  '{name}, Lumi and Dream hurry after him. The fair is full of glowing lanterns: goldfish, lotus flowers, stars, and rabbits. Hundreds and hundreds of rabbit lanterns!',
  '“Yutu!” cries Dream, and throws her paws round a white rabbit. Crinkle, crinkle! It’s a paper lantern with a candle inside.',
  'Lumi spots a white rabbit hopping along and pounces. Whoops! It’s a rabbit lantern on little wheels, pulled on a string by a girl named Yue. Yue giggles and joins the search.',
  'The moon climbs higher and higher. “Yutu has to go home before the moon sets,” says Dream, with droopy ears. “But how can we find him among all these rabbits?”',
  'Then {name} remembers something small. Dream said that on the moon, Yutu is always pounding with a little stick and bowl: pom, pom, pom. “Shh,” says {name}. “Listen!”',
  'Pom, pom, pom! They follow the sound to the mooncake stall, and there’s Yutu, happily helping the baker pound sweet lotus seeds into paste!',
  'The baker gives them a mooncake to share. Inside the sweet lotus paste is a golden egg yolk, round like the full moon. Yue cuts it into pieces, one for everyone, because mooncakes mean being together.',
  'Then the moonbeam shines down again. Yutu gives Dream a big cousin hug, hops up, up, up the silver light, and waves from the moon.',
  'The next night, the moon has a tiny bit missing from one side. “Grown-ups say the moon just gets smaller after it’s full,” whispers Dream. “But I think Yutu took a nibble.” Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Tonight is the Mid-Autumn Festival, a celebration in China and many other places, held when the moon is the roundest and brightest of the whole year. Dream the bunny is so excited that her long ears won’t stop wiggling.',
  '“Guess what?” says Dream proudly. “The rabbit who lives on the moon is my cousin, Yutu! In the old story, he lives there with Chang’e, the kind lady of the moon, mixing medicine with a little stick and bowl. If you look closely at the moon, you can see him.”',
  '“Every Mid-Autumn, families get together to eat mooncakes, carry lanterns and look at the moon,” says Dream, “and this year Yutu promised to visit!” Just then, a silver moonbeam slides down to the town square, and a little white rabbit hops off and into the lantern fair.',
  '{name}, Lumi and Dream hurry after him. The fair is full of glowing paper lanterns: red goldfish, pink lotus flowers, yellow stars, and rabbits. Hundreds and hundreds of white rabbit lanterns, because Yutu is the favorite of the festival!',
  '“Yutu!” cries Dream happily, and throws her paws round a white rabbit by the gate. Crinkle, crinkle! It’s a paper lantern, with a candle glowing inside.',
  'Lumi spots a white rabbit hopping along the path and pounces. Whoops! It’s a rabbit lantern on little wooden wheels, pulled on a string by a girl named Yue. Yue giggles and asks if she can help them search.',
  'The moon climbs higher and higher in the sky. “Yutu has to go home before the moon sets,” says Dream, with very droopy ears. “But how will we ever find one real rabbit among all these lantern rabbits?”',
  'Then {name} remembers something small. Dream said that on the moon, Yutu is always busy pounding with his little stick and bowl: pom, pom, pom. “Shh, everyone,” says {name}. “Listen!”',
  'Pom, pom, pom! They follow the sound past the lantern riddles and the pomelo stall, all the way to the mooncake stall. And there’s Yutu, happily helping the baker pound sweet lotus seeds into paste!',
  'The baker gives them a mooncake to share. Inside the smooth lotus paste is a golden egg yolk, round like the full moon. Yue cuts it into pieces, one for everyone, because a round mooncake means families being together.',
  'Then the moonbeam shines down again, soft and silver. Yutu gives Dream a big cousin hug, thanks everyone, and hops up, up, up the silver light, waving from the moon.',
  'The next night, the moon has a tiny bit missing from one side. “Grown-ups say the moon always gets a little smaller after it’s full,” whispers Dream, snuggling down. “But I think Yutu took a nibble of the mooncake.” Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Tonight is the Mid-Autumn Festival, a celebration in China and in many other places, held on the night when the autumn moon is the roundest and brightest of the whole year. Dream the bunny is so excited that her long ears won’t stop wiggling, and her nose won’t stop twitching.',
  '“Guess what?” says Dream proudly. “The rabbit who lives on the moon is my cousin, Yutu! In the old Chinese story, he lives there with Chang’e, the kind lady of the moon, mixing medicine with a little stick and bowl. If you look closely at the dark patches on the moon, you can see his shape.”',
  '“Every Mid-Autumn, families get together to eat mooncakes, carry lanterns and look at the moon,” says Dream, “and this year Yutu promised to come and visit!” Just then, a silver moonbeam slides down to the town square, and a little white rabbit hops off and disappears into the lantern fair.',
  '{name}, Lumi and Dream hurry after him. The fair is full of glowing paper lanterns: red goldfish, pink lotus flowers, yellow stars, and rabbits. Hundreds and hundreds of white rabbit lanterns, because the moon rabbit is the favorite of the whole festival!',
  '“Yutu!” cries Dream happily, and throws her paws round a white rabbit standing by the gate. Crinkle, crinkle! It’s a paper lantern, with a little candle glowing inside its tummy.',
  'Lumi spots a white rabbit hopping along the path and pounces. Whoops! It’s a rabbit lantern on little wooden wheels, pulled along on a string by a girl named Yue, whose name means “moon.” Yue giggles and asks if she can help them search.',
  'Families sit on picnic mats, sharing pomelos and tea and gazing at the moon. The moon climbs higher and higher. “Yutu has to go home before the moon sets,” says Dream, with very droopy ears. “But how will we ever find one real rabbit among all these lantern rabbits?”',
  'Then {name} remembers something small. Dream said that on the moon, Yutu is always busy pounding with his little stick and bowl, all night long: pom, pom, pom. “Shh, everyone,” says {name}. “Listen very carefully!”',
  'Pom, pom, pom! They follow the sound past the lantern riddles, past the pomelo stall and the sweet osmanthus tea, all the way to the mooncake stall. And there’s Yutu, happily helping the baker pound sweet lotus seeds into paste, with flour on his nose!',
  'The baker gives them a mooncake to share. Inside the smooth lotus paste is a golden salted egg yolk, round like the full moon. Yue cuts it carefully into pieces, one for everyone, because a round mooncake means families being together.',
  'Then the moonbeam shines down again, soft and silver. Yutu gives Dream a big cousin hug, thanks everyone politely, takes one little piece of mooncake for Chang’e, and hops up, up, up the silver light, waving from the moon.',
  'The next night, the moon has a tiny bit missing from one side. “Grown-ups say the moon always gets a little smaller after it’s full, a bit more every night,” whispers Dream, snuggling down under the blanket. “But I think Yutu took a nibble of that mooncake.” Goodnight, {name}.',
];

export default {
  id: 'dreams-cousin-the-moon-rabbit',
  title: 'Dream’s Cousin, the Moon Rabbit',
  mood: 'bedtime',
  genre: 'cultures',
  blurb:
    'Dream has a secret: the rabbit on the moon is her cousin! On the night of the Mid-Autumn Festival, he hops down a moonbeam to visit, and gets lost in a fair full of rabbit lanterns.',
  lesson: 'Families come together under the same moon, and sharing makes every treat sweeter.',
  artStyle:
    'Soft, glowing Chinese-inspired picture-book art in gentle watercolor and ink: a huge round golden autumn moon with the faint shape of a rabbit, a silver moonbeam sliding down to a town square, a night lantern fair with hundreds of white rabbit lanterns, red goldfish lanterns, pink lotus lanterns and yellow star lanterns, a little rabbit lantern on wooden wheels, families on picnic mats with pomelos and tea, a mooncake stall with a smiling baker, a mooncake cut to show a golden yolk, a small white moon rabbit with a little stick and bowl. Calm, warm and dreamy. Dream is a white bunny with a pink nose; Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'The big round Mid-Autumn moon; Dream wiggling with excitement.',
    'Dream pointing at the rabbit shape on the moon.',
    'A moonbeam sliding down; a little white rabbit hopping into the fair.',
    'The lantern fair full of rabbit lanterns.',
    'Dream hugging a paper rabbit lantern.',
    'Lumi pouncing at a rabbit lantern on wheels; Yue giggling.',
    'Families on picnic mats; the moon climbing higher.',
    'The child listening carefully: pom, pom, pom.',
    'Yutu helping the baker pound lotus seeds at the mooncake stall.',
    'Sharing a mooncake with a golden yolk.',
    'Yutu hopping up the moonbeam, waving.',
    'The next night’s moon with a tiny bit missing; Dream snuggled in bed.',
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
      ask: 'What should {name} bring to welcome Dream’s cousin: a rabbit lantern, or a star lantern?',
      options: [
        {
          icon: '🐇',
          label: 'A rabbit lantern',
          line: '{name} lights a little rabbit lantern. It glows white and gold.',
        },
        {
          icon: '⭐',
          label: 'A star lantern',
          line: '{name} lights a little star lantern. It glows yellow and gold.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} look for Yutu: climb up high to see, or call his name?',
      options: [
        {
          icon: '🪜',
          label: 'Climb up high',
          line: '{name} climbs onto a bench to look. Rabbits everywhere! Which one is Yutu?',
        },
        {
          icon: '📣',
          label: 'Call his name',
          line: '{name} calls, “Yutu!” But it’s noisy, and nobody answers.',
        },
      ],
    },
  ],
} satisfies StarterStory;
