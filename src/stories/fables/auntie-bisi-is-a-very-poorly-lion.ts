import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'One game, {name}!',
  'Cough! Poorly lion!',
  'Teddy in. GOBBLE.',
  'Duck in. GOBBLE.',
  'In, in, in!',
  '“Come closer…”',
  'Nobody comes out!',
  '“A sleepover?”',
  '“No thank you!”',
  '“Big stretch, Lion!”',
  'Tumble, tumble!',
  'Tidying! Sneaky!',
  'Clever cub!',
  'Toys in the basket.',
  'Night-night, Lion.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“Can we play one game before bed?” asks {name}. “One game,” says Auntie Bisi. She makes her hair big, like a lion’s mane!',
  'Auntie Bisi goes under the table. It’s her lion den! “Cough, cough! The Lion is POORLY!” Poorly means sick. “Please visit me!” {name}’s little cousin Benji goes first.',
  'Little Benji takes his teddy bear to see the Lion. GOBBLE, GOBBLE! Benji comes out. But Teddy doesn’t come out!',
  'Next, Benji takes in his toy duck. “Mmm, yummy!” says the Lion. Benji comes out. But Duck doesn’t come out!',
  'Benji takes in more toys. Giraffe goes in. Dino goes in. Bunny and the train go in. None of them come out!',
  '“{name}, come here,” says the Lion. “Come closer. I’m too sick to get up.”',
  '{name} stops and thinks. Teddy went in. Duck went in. All the toys went in. But nobody came out!',
  '“Lion, where did all the toys go?” asks {name}. “Um,” says the Lion. “They’re having a sleepover!”',
  '“I’ll stay out here, thank you,” says {name}. “Oh, you’re a clever cub!” says the Lion. A cub is a baby lion.',
  '{name} has a clever idea to get the Lion out. “The doctor says sick lions need to come out and stretch!”',
  '“Oh, all right,” says the Lion. Auntie Bisi comes out and stretches up high. All the toys fall out of her pockets! They were in there all along!',
  '“I was cleaning up the toys!” whispers Auntie Bisi. “Nobody likes to clean up. So I made it a game.” “That’s sneaky!” says {name}.',
  '“And you’re so clever,” says Auntie Bisi. “You saw that the toys went in and didn’t come out. So you didn’t go in!”',
  'Now they put all the toys in the toy basket. But Benji keeps Teddy. He needs him for bed.',
  '“Goodnight, poorly lion,” says {name}. “Goodnight, clever cub.” And the Lion gives one tiny, sleepy roar.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Auntie Bisi, one game before bed?” asks {name}. “One game,” says Auntie Bisi. She fluffs her curly hair into a huge mane.',
  'She crawls under the table. “Ohhh,” she moans. “The Lion is POORLY. Cough, cough! Send visitors to cheer me up.” {name}’s cousin Benji goes first.',
  'Little Benji takes Teddy in to visit. “Get well, Lion!” GOBBLE, GOBBLE! Benji comes out of the den. But Teddy does not. “Again!” says Benji.',
  'Benji takes Duck in. “Mmm,” says the Lion. “Quacky. Lovely.” Benji comes out. Duck does not.',
  'In go Giraffe, Dino, Bunny and the wooden train. Nobody comes out. Auntie’s cardigan pockets get lumpier and lumpier.',
  '“{name}, is that you?” croaks the Lion. “Come right in. Closer. I’m much too poorly to get up.”',
  '{name} stops at the door and thinks. Teddy went in. Duck went in. Giraffe went in. All the toys went in, but not one came out.',
  '“Lion, lots of visitors go in, but nobody comes out.” “Er,” says the Lion. “They’re having a sleepover?”',
  '“I think I’ll stay out here, thank you,” says {name}. Under the table, the Lion grumbles. “Hmph. Clever cub.”',
  '“The doctor says poorly lions need to come out and do a big stretch,” says {name}. “Oh, fine,” sighs the Lion.',
  'Auntie Bisi crawls out and stretches up high. Out of her lumpy pockets tumble Teddy, Duck, all the other toys, her keys and three biscuits!',
  '“Lion secret,” whispers Auntie Bisi. “Toys go in the basket before bed, but nobody likes tidying. So I made it a game, and the Lion did it!”',
  '“You’re a sneaky lion,” says {name}. “And you’re a clever cub. You watched what happened to Teddy, and you didn’t walk in.”',
  'Together they put the toys in the basket. Benji keeps Teddy for bed. “And my keys!” says Auntie. “So that’s where they went.”',
  'The star light glows. “Goodnight, poorly lion,” whispers {name}. “Goodnight, clever cub.” One tiny, sleepy roar. Shh.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Bath done, pyjamas on. “Auntie Bisi, can we play one game before bed?” asks {name}. “One game. A short one,” says Auntie Bisi, and she fluffs her big curly hair into an enormous lion’s mane.',
  'She crawls under the dining table and pulls a blanket over it. “Ohhhh,” she moans. “Woe! The Lion is POORLY. Cough, cough!” It sounds like a trombone. “Send in visitors to cheer me up!”',
  'Little cousin Benji toddles in with Teddy. “Get well, Lion!” GOBBLE, GOBBLE, GOBBLE! Benji toddles out again. Teddy does not. Benji claps. “Again!”',
  'Benji takes Duck in. “Mmm,” says the Lion. “Quacky. Delicious. I feel a tiny bit better.” Benji comes out. Duck does not. “Again!”',
  'In go Giraffe. In goes Dino. In go Bunny and the wooden train. Nobody comes out. And Auntie Bisi’s purple cardigan pockets get lumpier, and lumpier, and lumpier.',
  '“{name}, is that you?” croaks the Lion in a very weak voice. “Come right in, dear. Closer. Closer still. I’m much too poorly to get up.”',
  '{name} stops at the door of the den and has a little think. Teddy went in. Duck went in. Giraffe, Dino, Bunny and the train went in. Nobody came out.',
  '“Lion,” says {name}, “I’ve been watching. Lots of visitors go in, but nobody ever comes out.” There’s a pause. “Er,” says the Lion. “They’re having a sleepover?”',
  '“I think I’ll stay out here, thank you,” says {name}, sitting down on the rug, just out of reach. Under the table, the Lion grumbles. “Hmph. Clever cub.”',
  '“I just talked to the doctor,” says {name}. “Poorly lions have to come out and do a great big stretch.” A long sigh comes from the den. “Oh, fine.”',
  'Auntie Bisi crawls out and does a great big stretch. And out of her pockets tumble Teddy, Duck, Giraffe, Dino, Bunny, the train, the TV remote, her car keys and three biscuits!',
  'Benji looks at the pile. “Why gobble?” Auntie Bisi whispers, “Lion secret. Toys go in the basket before bed. Nobody likes tidying. So the Lion did all the tidying.”',
  '“You were TIDYING?” says {name}. “You sneaky lion!” “And you,” says Auntie Bisi, “are a clever cub. You watched what happened to Teddy and Duck, and you didn’t walk in.”',
  'Together they carry the toys to the basket. Benji keeps Teddy for bed. Auntie Bisi holds up her car keys. “So THAT’S where they went. I’ve been looking since Tuesday.”',
  'The little star light glows on the ceiling. “Goodnight, poorly lion,” whispers {name}. “Goodnight, clever cub,” whispers Auntie Bisi. Then one tiny, sleepy roar. Shh.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Bath done, teeth brushed, pyjamas on. “Auntie Bisi, can we play one game before bed?” asks {name}. “One game. A short one,” says Auntie Bisi, and she fluffs her big curly hair into an enormous lion’s mane.',
  'She crawls under the dining table and pulls a blanket over the top. “Ohhhh,” she moans. “Woe is me! The Lion is POORLY. Cough, cough!” It sounds exactly like a trombone. “Send in visitors to cheer me up!”',
  'Little cousin Benji toddles in with Teddy. “Get well soon, Lion!” GOBBLE, GOBBLE, GOBBLE! Benji toddles out again, grinning. Teddy does not. Benji claps his hands. “Again!”',
  'So Benji takes Duck in. “Mmm,” says the Lion. “Quacky. Delicious. I feel a teeny bit better already.” Benji comes out. Duck does not. “Again!” says Benji. He only knows one word at bedtime.',
  'In goes Giraffe. In goes Dino. In go Bunny and the wooden train with all its carriages. Nobody comes out. And Auntie Bisi’s long purple cardigan pockets get lumpier, and lumpier, and lumpier.',
  '“{name}, is that you?” croaks the Lion in a very weak, very wobbly voice. “Come right in, dear. Closer. Closer still. I’m much too poorly to get up and say hello.”',
  '{name} stops at the door of the den and has a little think. Teddy went in. Duck went in. Giraffe, Dino, Bunny and the whole train went in. And nobody, not one of them, came out.',
  '“Lion,” says {name}, “I’ve been watching. Lots of visitors go in, but nobody ever comes out.” There is a long pause under the table. “Er,” says the Lion. “They’re… having a sleepover?”',
  '“I think I’ll stay out here, thank you,” says {name}, sitting down on the rug, just out of reach of the blanket. Under the table, the Lion grumbles. “Hmph. Clever cub.”',
  '“I just talked to the doctor,” says {name}. “Poorly lions have to come out and do a great big stretch, or they never get better.” A long, dramatic sigh comes from the den. “Oh, fine.”',
  'Auntie Bisi crawls out and does a great big stretch. Clunk! Out of her pockets tumble Teddy, Duck, Giraffe, Dino, Bunny, the train, the TV remote, her car keys, three biscuits and a sock nobody has seen for days!',
  'Benji looks at the pile. “Why gobble?” Auntie Bisi kneels down and whispers, “Lion secret. Toys go in the basket before bed. Nobody likes tidying. So the Lion did all the tidying, one gobble at a time.”',
  '“You were TIDYING?” says {name}. “You sneaky, sneaky lion!” Auntie Bisi grins. “And you are a clever cub. You watched what happened to Teddy and Duck, and you didn’t walk in after them.”',
  'Together they carry the toys to the basket. Benji keeps Teddy for bed, of course. Auntie Bisi holds up her car keys and stares at them. “So THAT’S where they went. I’ve been looking since Tuesday.”',
  'The little star light glows softly on the ceiling. “Goodnight, poorly lion,” whispers {name}. “Goodnight, clever cub,” whispers Auntie Bisi. Then, from somewhere in the hall, one tiny, sleepy roar. Shh.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Bath done, teeth brushed, pyjamas on. “Auntie Bisi, can we play one game before bed?” asks {name}. “One game. A short one,” says Auntie Bisi, and she fluffs her big curly hair out until it is an enormous, magnificent lion’s mane.',
  'She crawls under the dining table and pulls a blanket over the top. “Ohhhh,” she moans. “Woe is me! The Lion is POORLY. Cough, cough, cough!” It sounds exactly like a trombone falling downstairs. “Send in visitors to cheer me up!”',
  'Little cousin Benji toddles in with Teddy. “Get well soon, Lion!” GOBBLE, GOBBLE, GOBBLE! Benji toddles out again, grinning from ear to ear. Teddy does not. Benji claps his hands. “Again!”',
  'So Benji takes Duck in. “Mmm,” says the Lion. “Quacky. Delicious. A little bit squeaky. I feel a teeny bit better already.” Benji comes out. Duck does not. “Again!” says Benji. He only knows one word at bedtime.',
  'In goes Giraffe. In goes Dino. In go Bunny and the wooden train with all of its carriages, clackety-clack. Nobody comes out. And Auntie Bisi’s long purple cardigan pockets get lumpier, and lumpier, and lumpier.',
  '“{name}, is that you?” croaks the Lion in a very weak, very wobbly voice. “Come right in, dear. Closer. Closer still. Right inside the blanket. I’m much too poorly to get up and say hello properly.”',
  '{name} stops at the door of the den and has a little think. Teddy went in. Duck went in. Giraffe, Dino, Bunny and the whole wooden train went in. And nobody, not a single one of them, came back out.',
  '“Lion,” says {name}, “I’ve been watching carefully. Lots of visitors go in, but nobody ever comes out.” There is a long, long pause under the table. “Er,” says the Lion at last. “They’re… having a sleepover?”',
  '“I think I’ll stay out here, thank you,” says {name}, sitting down on the rug, just out of reach of the blanket. Under the table, the Lion grumbles a deep, grumbly grumble. “Hmph. Clever cub.”',
  '“I just talked to the doctor on my pretend phone,” says {name}. “Poorly lions have to come out and do a great big stretch, or they never get better.” A long, dramatic sigh comes from the den. “Oh, fine.”',
  'Auntie Bisi crawls out and does a great big stretch. Clunk! Clatter! Out of her pockets tumble Teddy, Duck, Giraffe, Dino, Bunny, the train, the TV remote, her car keys, three biscuits and a sock nobody has seen for days!',
  'Benji stares at the pile. “Why gobble?” Auntie Bisi kneels down and whispers, “Lion secret. All toys go in the basket before bed. And nobody likes tidying up. So the Lion did all the tidying, one gobble at a time.”',
  '“You were TIDYING?” says {name}. “You sneaky, sneaky lion!” Auntie Bisi grins her biggest grin. “And you are a clever cub. You watched what happened to Teddy and Duck, and you didn’t walk in after them. That’s smart.”',
  'Together they carry the toys to the basket. Benji keeps Teddy for bed, of course. Auntie Bisi holds up her car keys and stares at them. “So THAT’S where they went. I’ve been looking for these since Tuesday.”',
  'The little star light glows softly on the ceiling. “Goodnight, poorly lion,” whispers {name}. “Goodnight, clever cub,” whispers Auntie Bisi. Then, from somewhere down the dark hall, comes one tiny, sleepy roar. Shh. Goodnight.',
];

export default {
  id: 'auntie-bisi-is-a-very-poorly-lion',
  title: 'Auntie Bisi Is a Very Poorly Lion (Cough, Cough, GOBBLE)',
  mood: 'bedtime',
  genre: 'fablesClever',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'big-little-moments'],
  source: { tale: 'The Sick Lion', origin: "Aesop's Fables (Townsend no. 37)" },
  blurb:
    'Auntie Bisi plays a terribly poorly lion under the dining table, and every toy that visits gets gobbled. {name} notices that lots go in and nobody comes out.',
  lesson: 'Watch what happens to others, and you can keep yourself out of a trap.',
  artStyle:
    'Warm, cozy wax-crayon and coloured-pencil art with visible scribbly texture on cream paper, in bedtime colours: honey yellow lamplight, plum, rust red, teal and soft navy, with a star-shaped nightlight scattering little stars on the ceiling. The living room is cluttered and loved: a dining table draped with a striped blanket as the den, a fluffy rug, a toy basket. Auntie Bisi is a tall, warm, round-faced woman with dark brown skin, a huge cloud of black curly hair fluffed out like a lion’s mane, gold hoop earrings and a long purple cardigan with two enormous pockets that get lumpier on every page, toy ears and tails poking out. Benji is a small toddler cousin in green dinosaur pyjamas with a big grin and one tooth. {name} wears star-print pyjamas. The toys are always the same: a brown teddy with a patch, a yellow rubber duck, a spotty giraffe, a green dinosaur, a white bunny and a red wooden train. Funny and gentle, never scary: the “lion” is clearly Auntie Bisi playing.',
  scenes: [
    'Bedtime living room: Auntie Bisi fluffing her curly hair into a huge mane while {name} and Benji cheer in pyjamas.',
    'The dining table draped with a striped blanket; Auntie Bisi’s mane and one dramatic hand sticking out; a trombone-shaped cough cloud.',
    'Benji toddling in with Teddy, then out again empty-handed and grinning; big “GOBBLE” letters on the blanket.',
    'Benji carrying Duck towards the den; one cardigan pocket already bulging with a teddy ear.',
    'A parade of toys going in: giraffe, dinosaur, bunny, wooden train; the cardigan pockets lumpy with tails poking out.',
    'A close-up of the den entrance: one hand beckoning, Auntie Bisi peeking out with an over-the-top poorly face.',
    '{name} at the den door, thinking, with little thought pictures of each toy going in and an empty “out” arrow.',
    'Auntie Bisi under the table with an awkward smile, saying “sleepover?”',
    '{name} sitting on the rug, arms folded, just out of reach; a grumpy “Hmph” from the den.',
    '{name} holding a toy phone up to one ear, talking to the pretend doctor.',
    'Auntie Bisi stretching tall as toys, a remote, car keys, biscuits and a lost sock tumble out of her pockets.',
    'Auntie Bisi kneeling, whispering the lion secret to Benji, pointing at the toy basket.',
    '{name} pointing and laughing; Auntie Bisi grinning and tapping {name} on the nose.',
    'Everyone carrying toys to the basket; Benji hugging Teddy; Auntie Bisi staring at her found keys.',
    'Dark, cozy bedroom with the star nightlight; {name} and Benji tucked in, Teddy under Benji’s arm; Auntie Bisi’s mane silhouette in the doorway, doing a tiny roar.',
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
      ask: 'How should Benji go to the den, {name}: tiptoe or crawl?',
      options: [
        {
          icon: '🦶',
          label: 'Tiptoe',
          line: 'Benji tiptoes towards the den, very, very quietly.',
        },
        {
          icon: '🐾',
          label: 'Crawl',
          line: 'Benji crawls towards the den on his hands and knees.',
        },
      ],
    },
    {
      afterPage: 5,
      ask: 'What should {name} take to the poorly lion: pretend soup or a get-well song?',
      options: [
        {
          icon: '🥣',
          label: 'Pretend soup',
          line: '{name} carries a cup of pretend soup towards the den.',
        },
        {
          icon: '🎵',
          label: 'A get-well song',
          line: '{name} hums a get-well song outside the den.',
        },
      ],
    },
  ],
} satisfies StarterStory;
