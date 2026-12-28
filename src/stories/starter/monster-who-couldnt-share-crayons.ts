import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'One hundred crayons. “MINE!”',
  '“One, please?” “No.”',
  '“A little one?” “NO.”',
  '“…Okay,” says {name}.',
  '“Blue sea. Blue boat.”',
  '“Blue sun?!”',
  '“Something is missing.”',
  'Yellow sun. No sea.',
  '“Want my yellow?”',
  '“You… share?”',
  'Blue sea! Yellow sun!',
  '“Ninety-nine. One is yours.”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Bumpus is a big blue monster. He has one hundred crayons, and he loves them all. “They’re MINE!” he says.',
  '“Can I use one, please?” asks {name}. Bumpus thinks about it. “No,” he says.',
  '“Can I use just a little one?” asks {name}. “No,” says Bumpus. “Not even a tiny bit of one.”',
  '“Okay,” says {name}. {name} has two little crayons. One is yellow, and one is orange. “I’ll use these.”',
  '“I’m drawing the sea,” says Bumpus. “It has blue water. It has a blue boat. It has blue fish!”',
  '“Now I’ll draw the sun. It’s blue too.” “A blue sun?” asks {name}. Bumpus whispers, “All my crayons are blue.” All one hundred of them!',
  'Bumpus looks at his picture. He isn’t happy. “It needs something,” he says. “But I don’t know what!”',
  '{name} looks at the other picture. It has a yellow sun. It has orange fish. But it doesn’t have any blue for the sea!',
  '“Do you want to use my yellow?” asks {name}. Then Bumpus can make a yellow sun! Bumpus is so surprised.',
  '“You will share with ME?” asks Bumpus. “But I didn’t share with you!” “Yes,” says {name}. “I still want to share.”',
  '“Then you can use my blue!” says Bumpus. Now they draw one big picture together. It has all the colors!',
  '“Will you come back tomorrow?” asks Bumpus. “Yes!” says {name}. “I’ll keep ninety-nine crayons,” says Bumpus. “And one is for you!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Bumpus the big blue monster has a tin of crayons. One hundred crayons. He counts them every morning. Then he hugs the tin. “MINE.”',
  '“Wow,” says {name}. “Can I borrow one, please?” Bumpus thinks about it. Bumpus thinks very hard. “…No.”',
  '“Just one? A little one?” “No.” “A tiny, teeny one?” “Not even a crumb of one,” says Bumpus.',
  '“…Okay,” says {name}, and sits down with two stubby crayons, one yellow and one orange. “I’ll use these.”',
  '“Watch me,” says Bumpus. “I am drawing the sea. Blue sea. Blue boat. Blue fish. I am VERY good.”',
  '“And now the sun.” Scribble, scribble. “Blue sun.” “A blue sun?” says {name}. Bumpus whispers. “…All my crayons are blue.”',
  'Bumpus stares at his picture. “It is missing something,” he grumbles. “It is missing… it is missing… GRRR.”',
  '{name} looks at the other picture. It has a sun and orange fish. But there isn’t any blue for the sea! So both pictures are missing something.',
  '“Mine is missing the sea,” says {name}. “Bumpus? Do you want to borrow my yellow?” Bumpus’s mouth falls open.',
  '“You would share with ME? Even after I said no? Lots of times?” “Yep,” says {name}. “…Oh,” says Bumpus.',
  '“Then you may borrow one blue. No! TEN blues!” “One is plenty,” says {name}. Together, they draw one big picture.',
  '“Our picture is missing nothing,” says Bumpus. “Same time tomorrow?” “Yes!” Bumpus counts his tin. “Ninety-nine,” he says happily. “One is yours.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Bumpus the big blue monster has a tin of crayons. One hundred crayons. He counts them every morning, one, two, three, all the way to a hundred. Then he hugs the tin tight. “MINE. All mine.”',
  '“Wow,” says {name}. “Can I borrow one, please?” Bumpus thinks about it. Bumpus thinks very, very hard. His furry eyebrows wiggle. “…No.”',
  '“Just one? A little one?” “No.” “A tiny, teeny, small one?” “No!” “Half of one?” “Not even a crumb of one,” says Bumpus, and turns his back.',
  '“…Okay,” says {name}, and sits down with two stubby crayons from a pocket, one yellow and one orange. “That’s fine. I’ll use these.”',
  '“Watch me,” says Bumpus loudly. “I am drawing the sea. Blue sea. Blue boat. Blue fish. Blue waves. I am VERY good at drawing. Everyone says so.”',
  '“And now the sun.” Scribble, scribble, scribble. “Blue sun.” {name} peeks over. “A blue sun?” Bumpus goes quiet. Then he whispers. “…All my crayons are blue.”',
  'Bumpus stares at his picture for a long time. “It is missing something,” he grumbles. “It is missing… it is missing… GRRRR!” He drops his head on the table. Bonk.',
  '{name} looks at the other picture. A big yellow sun. Little orange fish swimming in the air. And under them, a big, empty, white space where something should be.',
  '“Mine is missing the sea,” says {name}. Then {name} holds out the yellow crayon. “Bumpus? Do you want to borrow my yellow?” Bumpus lifts his head. His mouth falls open.',
  '“You would share with ME?” says Bumpus. “Even after I said no? Lots and lots of times?” “Yep,” says {name}. Bumpus looks at the yellow crayon. “…Oh,” he says, very small.',
  '“Then you may borrow one blue. No! Ten blues! No! FIFTY!” “One is plenty,” says {name}. So they put the two pictures side by side and draw one big picture together.',
  '“Our picture is missing nothing,” says Bumpus proudly. “Same time tomorrow?” “Yes!” says {name}. Bumpus counts his tin. “Ninety-nine,” he says, and for once he smiles. “One is yours.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Bumpus the big blue monster has a tin of crayons. One hundred crayons. He counts them every morning, one, two, three, all the way to a hundred, and twice on Sundays. Then he hugs the tin tight. “MINE. All mine.”',
  '“Wow,” says {name}. “That’s a LOT of crayons. Can I borrow one, please?” Bumpus thinks about it. Bumpus thinks very, very hard. His furry eyebrows wiggle up and down. “…No.”',
  '“Just one? A little one?” “No.” “A tiny, teeny, small one?” “No!” “Half of one?” “Not even a crumb of one,” says Bumpus, and he turns his big blue back with a huff.',
  '“…Okay,” says {name}, and sits down with two stubby crayons from a pocket, one yellow and one orange, both a bit chewed. “That’s fine. I’ll use these.”',
  '“Watch me,” says Bumpus loudly, so everyone can hear. “I am drawing the sea. Blue sea. Blue boat. Blue fish. Blue waves. I am VERY good at drawing. Everyone says so. Well, my mum does.”',
  '“And now the sun.” Scribble, scribble, scribble. “Blue sun.” {name} peeks over. “A blue sun?” Bumpus goes very quiet. Then he leans in and whispers. “…All my crayons are blue. Every one.”',
  'Bumpus stares at his picture for a long, long time. “It is missing something,” he grumbles. “It is missing… it is missing… GRRRR!” He drops his big head onto the table. Bonk.',
  '{name} looks at the other picture. A big yellow sun with orange rays. Little orange fish swimming in the air, because there’s nowhere else to swim. And under them, a big, empty, white space.',
  '“Mine is missing the sea,” says {name}. Then {name} holds out the yellow crayon, the best one. “Bumpus? Do you want to borrow my yellow?” Bumpus lifts his head. His mouth falls wide open.',
  '“You would share with ME?” says Bumpus. “Even after I said no? Lots and lots and LOTS of times?” “Yep,” says {name}. Bumpus looks at the yellow crayon for a while. “…Oh,” he says, very small.',
  '“Then you may borrow one blue. No! Ten blues! No! FIFTY!” “One is plenty,” says {name}, laughing. So they push their two pictures side by side and draw one big picture together.',
  '“Our picture is missing nothing,” says Bumpus proudly, and sticks it on the wall. “Same time tomorrow?” “Yes!” says {name}. Bumpus counts his tin. “Ninety-nine,” he says, and for the first time ever, he smiles about it. “One is yours.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Bumpus the big blue monster has a tin of crayons. One hundred crayons, every point perfectly sharp. He counts them every morning, one, two, three, all the way to a hundred, and twice on Sundays, just in case. Then he hugs the tin tight. “MINE. All mine.”',
  '“Wow,” says {name}. “That’s a LOT of crayons. Can I borrow one, please?” Bumpus thinks about it. Bumpus thinks very, very hard, the way monsters do. His furry eyebrows wiggle up and down. “…No.”',
  '“Just one? A little one?” “No.” “A tiny, teeny, small one?” “No!” “Half of one? A quarter?” “Not even a crumb of one,” says Bumpus, and he turns his big blue back with an enormous huff.',
  '“…Okay,” says {name}, and sits down at the other end of the table with two stubby crayons from a pocket, one yellow and one orange, both a bit chewed. “That’s fine. I’ll use these.”',
  '“Watch me,” says Bumpus loudly, so everyone in the room can hear. “I am drawing the sea. Blue sea. Blue boat. Blue fish. Blue waves. I am VERY good at drawing. Everyone says so. Well. My mum does.”',
  '“And now the sun.” Scribble, scribble, scribble. “Blue sun.” {name} peeks over. “A blue sun?” Bumpus goes very, very quiet. Then he leans in close and whispers. “…All my crayons are blue. Every. Single. One.”',
  'Bumpus stares at his picture for a long, long time. “It is missing something,” he grumbles. “It is missing… it is missing… I don’t KNOW what it is missing! GRRRR!” He drops his big shaggy head onto the table. Bonk.',
  '{name} looks at the other picture. A big yellow sun with orange rays. Little orange fish swimming in the air, because there’s nowhere else for them to swim. And under them, a big, empty, white space where something important should be.',
  '“Mine is missing the sea,” says {name}. Then {name} holds out the yellow crayon, the best one, the one with the most left. “Bumpus? Do you want to borrow my yellow?” Bumpus lifts his head. His mouth falls wide open.',
  '“You would share with ME?” says Bumpus. “Even after I said no? Lots and lots and LOTS of times?” “Yep,” says {name}. Bumpus looks at the little yellow crayon for a long while. “…Oh,” he says, very small and very soft.',
  '“Then you may borrow one blue. No! Ten blues! No! FIFTY!” “One is plenty,” says {name}, laughing. So they push their two pictures side by side, blue sea under yellow sun, and draw one big picture together.',
  '“Our picture is missing nothing,” says Bumpus, and he sticks it on the wall with far too much tape. “Same time tomorrow?” “Yes!” says {name}. Bumpus counts his tin, twice. “Ninety-nine,” he says, and for the first time ever, he smiles about it. “One is yours.”',
];

export default {
  id: 'monster-who-couldnt-share-crayons',
  title: 'The Monster Who Couldn’t Share the Crayons',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'grumpy-heart'],
  blurb:
    'Bumpus the big blue monster has one hundred crayons and will not share a single one with {name}. But his picture is missing something, and {name}’s is too.',
  lesson: 'Sharing doesn’t make what you have smaller; it makes what you make bigger.',
  artStyle:
    'Bold, chunky crayon and wax-pastel drawings on plain white space, with almost no background, so all the comedy is in the two faces: Bumpus is a huge, round, shaggy monster in cobalt blue with tiny horns, enormous wiggly eyebrows and a big expressive mouth, clutching a red tin of crayons; the child sits small and calm beside him with two stubby crayons. Speech-bubble-friendly compositions, lots of white, a long craft table, and the drawings-within-the-drawing done in a real child’s scribbly style: an all-blue sea with a blue sun, and a yellow sun over orange fish floating in empty white. Palette of cobalt blue, lemon yellow, tangerine orange and black outline. Funny, warm, perfectly timed.',
  scenes: [
    'Bumpus counting and hugging a tin of one hundred crayons; “MINE!”',
    'The child asking politely; Bumpus thinking hard with wiggling eyebrows.',
    'Bumpus turning his back with a huff.',
    'The child sitting at the end of the table with two stubby crayons.',
    'Bumpus showing off an all-blue sea, boat and fish.',
    'Bumpus whispering behind his paw: all his crayons are blue.',
    'Bumpus with his head flat on the table; a blue sun on his picture.',
    'The child’s picture: yellow sun, orange fish floating over empty white.',
    'The child holding out a yellow crayon; Bumpus’s mouth wide open.',
    'Bumpus looking at the small yellow crayon, moved.',
    'The two pictures pushed together: blue sea under a yellow sun.',
    'The finished picture taped to the wall with far too much tape; the two friends grinning.',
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
      ask: 'How should {name} ask Bumpus for a crayon: with a big smile, or with a super polite please?',
      options: [
        {
          icon: '😁',
          label: 'A big smile',
          line: '{name} smiles the biggest, friendliest smile.',
        },
        {
          icon: '🙏',
          label: 'A polite please',
          line: '{name} says the most polite please ever.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'What should {name} and Bumpus add to their picture together: a whale, or an octopus?',
      options: [
        {
          icon: '🐋',
          label: 'A whale',
          line: '“Let’s add a whale!” says {name}. “A BLUE one,” says Bumpus.',
        },
        {
          icon: '🐙',
          label: 'An octopus',
          line: '“Let’s add an octopus!” says {name}. “With BLUE spots,” says Bumpus.',
        },
      ],
    },
  ],
} satisfies StarterStory;
