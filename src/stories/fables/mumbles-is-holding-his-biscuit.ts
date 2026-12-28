import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Here is the moor.',
  'Here is Granny. “Oh, go on!”',
  'Here is Mumbles. Mmf.',
  'In go the sheep.',
  'Tap, tap. Hello?',
  '“Rosy cheeks!” “Oh, go on!”',
  '“May I come in?”',
  'Mmf! MMF!',
  '{name}: Rumble?',
  'Biscuit down. “Wolf!”',
  'Latch stays shut.',
  'Biscuit… for you.',
  '“Good dog.” Mmf.',
  'Bye-bye, wolf.',
  'Goodnight, sheep.',
  'Goodnight, Mumbles.',
  'Goodnight, {name}. Shh.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s bedtime on the hills. Here’s an old boat, turned upside down. The sheep sleep in it! And here’s {name}, who’s staying over.',
  'Here’s Granny Elspeth. If you say something nice to her, she turns pink. “Oh, go on!” she says.',
  'Here’s Mumbles, her old dog. He has a biscuit in his mouth. He won’t eat it until everyone is safe in bed. Mmf!',
  'Here come the sheep, one by one. Dumpling. Woolbun. And the two little lambs. They’re all in!',
  'Here’s a knock at the door. Tap, tap. Who can it be? It’s so late!',
  'It’s a wolf. His name is Mr. Smoothley. “What a nice boat!” he says. “What rosy cheeks you have!” Granny turns pink. “Oh, go on!”',
  '“And what sweet little lambs!” says the wolf. “I’m so cold. May I sleep in there with them?” Granny is going to open the door!',
  '“Mmf! MMF!” says Mumbles. He wants to tell her no! But he has a biscuit in his mouth. Nobody knows what he’s saying.',
  '{name} hears something. When the wolf says “lambs,” his tummy goes rrrumble! “Mr. Smoothley, why does your tummy do that?”',
  'Mumbles puts his biscuit down. He never does that! “Don’t let him in,” he says. “He wants to eat the lambs.”',
  'Granny doesn’t open the door. “Oh my!” she says. “He says nice things. But that doesn’t mean he’s nice.”',
  '“I’m just so hungry,” says the wolf. Mumbles looks at his biscuit for a long time. Then he pushes it under the door.',
  'Crunch! “Thank you,” says the wolf. “You’re a very good dog.” “Mmf,” says Mumbles.',
  'There goes the wolf, back to his own home. He has crumbs on his chin. Click! The door is shut tight.',
  'Goodnight, Dumpling. Goodnight, Woolbun. Goodnight, little lambs. You’re warm, and you’re safe.',
  'Goodnight, Granny. Goodnight, Mumbles. You have a new biscuit now. Mmf!',
  'Goodnight, moon. Goodnight, wolf, far away in your own bed. Goodnight, {name}. Shh.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is Mistlemoor at bedtime. Here is the Upside-Down Boat, where the sheep sleep. And here is {name}, staying over.',
  'Here is Granny Elspeth Brackenbury, round as a teapot. Say something nice to her, and she goes pink and says, “Oh, go ON!”',
  'Here is Mumbles, the old sheepdog, with his bedtime biscuit in his mouth. He never eats it until everyone is safe. “Mmf.”',
  'Here are the sheep, going in one by one. Dumpling. Woolbun. Old Mrs. Wiggins. And the two lambs, Bobbinette and Damson.',
  'Here is the moon. Here is a soft tap, tap at the door. And here is a voice, smooth as velvet.',
  '“What a lovely boat. What rosy cheeks!” It is Mr. Silvanus Smoothley, combing his silky tail. Granny goes pink. “Oh, go ON!”',
  '“And what fluffy little lambs,” says the wolf. “May I sleep in with them? I’m so very cold.” Granny reaches for the latch.',
  '“Mmf! MMF!” says Mumbles, eyebrows wiggling. But with a biscuit in his mouth, nobody understands. “Yes, Mumbles, he’s very nice.”',
  'Then {name} hears it. Every time the wolf says “lambs,” his tummy goes rrrumble. “Mr. Smoothley, why is your tummy rumbling?”',
  'Mumbles does something he has never done. He puts his biscuit down. “Elspeth,” he says. “Never let a wolf in with the lambs.”',
  'Granny’s hand stops. The latch stays shut. “Oh my,” she whispers. “Nice words aren’t the same as a nice wolf.”',
  'The wolf’s ears droop. “I’m only hungry,” he says. Mumbles looks at his biscuit for a long time. Then he pushes it under the door.',
  'The wolf crunches it. “Thank you,” he says. “That is a very good dog.” Granny says, “Oh, go on.” Mumbles says, “Mmf.”',
  'Here goes the wolf, home across the moor, with crumbs on his chin. Here is the latch, down tight. Click.',
  'Goodnight, Dumpling. Goodnight, Woolbun. Goodnight, Old Mrs. Wiggins. Goodnight, Bobbinette and Damson, warm and safe.',
  'Goodnight, Granny, still a little pink. Goodnight, Mumbles, with a brand-new biscuit in his mouth, for tomorrow. Mmf.',
  'Goodnight, {name}. Goodnight, moon. And goodnight, wolf, far away in his own bed. Shh.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is Mistlemoor at bedtime, purple and quiet. Here is the Upside-Down Boat, an old fishing boat turned over on the grass, where the sheep sleep. And here is {name}, staying over.',
  'Here is Granny Elspeth Brackenbury, round as a teapot, in her patchwork apron. Say one nice thing to her, and her cheeks go pink as radishes. “Oh, go ON!” she says.',
  'Here is Mumbles, the old sheepdog, eyebrows like two grey paintbrushes. In his mouth is his bedtime biscuit. He never eats it until everyone is safe inside. “Mmf.”',
  'Here are the sheep, going in through the little round door, one by one. Dumpling. Woolbun. Old Mrs. Wiggins, who snores. And the two lambs, Bobbinette and Damson.',
  'Here is the moon, coming up over the moor. Here is a soft tap, tap, tap at the little round door. And here is a voice, smooth as velvet.',
  '“Good evening. What a lovely boat. And what rosy cheeks!” It is Mr. Silvanus Smoothley, a long grey wolf, combing his silky tail with a tiny silver comb. Granny goes pink. “Oh, go ON!”',
  '“And what fluffy, cuddly little lambs,” says the wolf. “May I sleep in with them tonight? I’m so very cold.” Granny smiles and reaches for the latch.',
  '“Mmf! MMF!” says Mumbles, eyebrows going up and down. But with a biscuit in his mouth, nobody can understand a word. “Yes, Mumbles,” says Granny. “He’s very nice.”',
  'Then {name} hears something. Every time the wolf says “lambs,” his tummy goes rrrumble, like a little drum. “Mr. Smoothley,” {name} asks, “why is your tummy rumbling?”',
  'And Mumbles does something he has never, ever done. He puts his biscuit down. “Elspeth,” he says, very clearly. “Never let a wolf in with the lambs. Not even a polite one.”',
  'Granny’s hand stops on the latch. The latch stays shut. “Oh my,” she whispers, and her cheeks go pink a different way. “Nice words aren’t the same as a nice wolf.”',
  'Outside, the wolf’s ears droop. “I’m only hungry,” he says in a small voice. Mumbles looks at his biscuit for a long, long time. Then he pushes it gently under the door.',
  'Crunch. “Thank you,” says the wolf. “That,” he says, and this time he means it, “is a very good dog.” Granny says, “Oh, go on.” Mumbles says, “Mmf.”',
  'Here goes the wolf, slowly home across the moor, with crumbs on his chin and the moon on his back. Here is the latch, pushed down tight. Click.',
  'Goodnight, Dumpling. Goodnight, Woolbun. Goodnight, Old Mrs. Wiggins, already snoring. Goodnight, Bobbinette and Damson, warm and safe, nose to tail in the soft hay.',
  'Goodnight, Granny, still a little pink. Goodnight, Mumbles, lying by the door. Granny tucks a brand-new biscuit in his mouth, for tomorrow. “Mmf,” he says softly.',
  'Goodnight, {name}, cosy in the hay. Goodnight, Upside-Down Boat. Goodnight, moon. And goodnight, wolf, far away in his own bed, full of biscuit. Shh.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is Mistlemoor at bedtime, purple and quiet. Here is the Upside-Down Boat, an old fishing boat turned over on the grass, where the sheep sleep. And here is {name}, staying over, with a little lantern.',
  'Here is Granny Elspeth Brackenbury, round as a teapot, in her patchwork apron. Say one nice thing to her, about anything at all, and her cheeks go pink as radishes. “Oh, go ON!” she says.',
  'Here is Mumbles, the old sheepdog, with eyebrows like two grey paintbrushes. In his mouth is his bedtime biscuit. He never eats it until every single one of them is safe inside. “Mmf.”',
  'Here are the sheep, going in through the little round door, one by one. Dumpling. Woolbun. Old Mrs. Wiggins, who snores like a kettle. And the two lambs, Bobbinette and Damson, last of all.',
  'Here is the moon, coming up slowly over the moor. Here is a soft tap, tap, tap at the little round door. And here is a voice outside, smooth as velvet.',
  '“Good evening. What a lovely boat. And what rosy cheeks!” It is Mr. Silvanus Smoothley, a long grey wolf, combing his silky tail with a tiny silver comb. Granny goes pink at once. “Oh, go ON!”',
  '“And what fluffy, cuddly little lambs,” says the wolf. “May I sleep in with them, just for tonight? I’m so very, very cold.” Granny smiles and reaches for the latch.',
  '“Mmf! MMF!” says Mumbles, eyebrows going up and down. But with a biscuit in his mouth, nobody can understand a word he says. “Yes, Mumbles,” says Granny. “He’s very nice.”',
  'Then {name} hears something. Every time the wolf says “lambs,” his tummy goes rrrumble, like a little drum. “Mr. Smoothley,” {name} asks politely, “why is your tummy rumbling?”',
  'And Mumbles does something he has never, ever done before. He puts his biscuit down on the floor. “Elspeth,” he says, very clearly. “Never let a wolf in with the lambs. Not even a polite one.”',
  'Granny’s hand stops on the latch. The latch stays shut. “Oh my,” she whispers, and her cheeks go pink in a different way. “Nice words aren’t the same thing as a nice wolf, are they?”',
  'Outside, the wolf’s ears droop. “I’m only hungry,” he says in a small voice. Mumbles looks at his biscuit for a long, long time. Then, with one sigh, he pushes it gently under the door.',
  'Crunch, crunch. “Thank you,” says the wolf. “That,” he says, and this time he really means it, “is a very good dog.” Granny says, “Oh, go on.” Mumbles says, “Mmf.”',
  'Here goes the wolf, slowly home across the moor, with crumbs on his chin and the moon on his back. Here is the latch, pushed down tight for the night. Click.',
  'Goodnight, Dumpling. Goodnight, Woolbun. Goodnight, Old Mrs. Wiggins, already snoring like a kettle. Goodnight, Bobbinette and Damson, warm and safe, nose to tail in the soft, sweet hay.',
  'Goodnight, Granny, still a little bit pink. Goodnight, Mumbles, lying across the door. Granny tucks a brand-new biscuit into his mouth, for tomorrow night. “Mmf,” he says, very softly.',
  'Goodnight, {name}, cosy in the hay with the lantern turned low. Goodnight, Upside-Down Boat. Goodnight, moon. And goodnight, wolf, far away in his own bed, full of biscuit. Shh.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is Mistlemoor at bedtime, purple and quiet, with the first star blinking. Here is the Upside-Down Boat, an old fishing boat turned over on the grass, where the sheep sleep. And here is {name}, staying over, with a little lantern.',
  'Here is Granny Elspeth Brackenbury, round as a teapot, in her patchwork apron with seven pockets. Say one nice thing to her, about anything at all, and her cheeks go pink as radishes. “Oh, go ON!” she says.',
  'Here is Mumbles, the old sheepdog, with eyebrows like two grey paintbrushes. In his mouth is his bedtime biscuit. He never, ever eats it until every single one of them is safe inside. “Mmf,” he says. He always says “Mmf.”',
  'Here are the sheep, going in through the little round door, one by one. Dumpling, who is mostly fluff. Woolbun. Old Mrs. Wiggins, who snores like a kettle. And the two lambs, Bobbinette and Damson, last of all.',
  'Here is the moon, coming up slowly over the moor, big and buttery. Here is a soft tap, tap, tap at the little round door. And here is a voice outside, smooth as velvet and twice as soft.',
  '“Good evening. What a lovely boat. And what rosy, rosy cheeks!” It is Mr. Silvanus Smoothley, a long grey wolf, combing his silky tail with a tiny silver comb. Granny goes pink at once. “Oh, go ON!”',
  '“And what fluffy, cuddly little lambs,” the wolf purrs. “May I sleep in with them, just for tonight? I’m so very, very cold out here.” Granny smiles her kindest smile and reaches for the latch.',
  '“Mmf! MMF!” says Mumbles, eyebrows going up and down like window blinds. But with a biscuit in his mouth, nobody can understand a single word he says. “Yes, Mumbles,” says Granny. “He’s very nice.”',
  'Then {name} hears something. Every time the wolf says the word “lambs,” his tummy goes rrrumble, like a little drum in the dark. “Mr. Smoothley,” {name} asks politely, “why is your tummy rumbling?”',
  'And Mumbles does something he has never, ever done before. He puts his precious biscuit down on the floor. “Elspeth,” he says, very clearly. “Never let a wolf in with the lambs. Not even a polite one.”',
  'Granny’s hand stops on the latch. The latch stays shut. “Oh my,” she whispers, and her cheeks go pink in a very different way. “Nice words aren’t the same thing as a nice wolf, are they? Thank you, Mumbles.”',
  'Outside, the wolf’s ears droop. “I’m only hungry,” he says in a small, true voice. Mumbles looks at his biscuit for a long, long time. Then, with one big sigh, he pushes it gently under the door.',
  'Crunch, crunch. “Thank you,” says the wolf. “That,” he says, and for the first time all night he really means it, “is a very good dog.” Granny says, “Oh, go on.” Mumbles says, “Mmf.”',
  'Here goes the wolf, slowly home across the moor, with crumbs on his chin and the moon on his back, to his own den under the hill. Here is the latch, pushed down tight for the night. Click.',
  'Goodnight, Dumpling. Goodnight, Woolbun. Goodnight, Old Mrs. Wiggins, already snoring like a kettle on a low flame. Goodnight, Bobbinette and Damson, warm and safe, nose to tail in the soft, sweet hay.',
  'Goodnight, Granny, still a little bit pink. Goodnight, Mumbles, lying right across the door, just in case. Granny tucks a brand-new biscuit into his mouth, for tomorrow night. “Mmf,” he says, very, very softly.',
  'Goodnight, {name}, cosy in the hay with the lantern turned low. Goodnight, Upside-Down Boat. Goodnight, moon. And goodnight, wolf, far away in his own bed, full of biscuit and fast asleep. Shh.',
];

export default {
  id: 'mumbles-is-holding-his-biscuit',
  title: 'Mumbles Is Holding His Biscuit (Mmf)',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'hushed-list',
  touches: ['grumpy-heart', 'slow-down'],
  source: { tale: 'The Shepherd and the Dog', origin: "Aesop's Fables (Townsend no. 165)" },
  blurb:
    'Granny Elspeth goes pink at every compliment, and a very polite wolf has a lot of them. Mumbles the sheepdog is trying to warn her, but he has his bedtime biscuit in his mouth. Mmf! Luckily, {name} can hear a tummy rumble. A hushed, funny goodnight book.',
  lesson: 'Sweet words don’t make a wolf a friend. Be careful who you let in.',
  artStyle:
    'Soft, hushed gouache on warm toned paper with gentle grainy shadows, the light going from dusky violet to deep blue-black as the book goes on, lit by one small lantern and a big buttery moon: a rolling heather moor and the Upside-Down Boat, an old wooden fishing boat turned over on the grass with a little round door, a tiny chimney and hay inside. Granny Elspeth Brackenbury is short and round as a teapot, with white hair in a bun, a patchwork apron with seven pockets, and cheeks that turn radish-pink at every compliment. Mumbles is an old shaggy grey-and-white sheepdog with huge bushy eyebrows like two grey paintbrushes and, on every page but one, a round bedtime biscuit held in his mouth. Mr. Silvanus Smoothley is a tall, thin, elegant grey wolf with a long silky tail he combs with a tiny silver comb, more sly than scary, with a tummy that shows little drum-like rumble lines. The sheep are cloudy cream blobs with sleepy faces; the lambs Bobbinette and Damson are tiny with pink ears. The child has a small lantern and a quilt. Palette: heather purple, moon yellow, lantern amber, radish pink, wolf grey, night blue.',
  scenes: [
    'Mistlemoor at dusk: the Upside-Down Boat on the heather, its round door glowing; the child arriving with a small lantern.',
    'Granny Elspeth in her patchwork apron, cheeks going pink as the child says something nice.',
    'Mumbles the old sheepdog sitting very straight, a round biscuit in his mouth, eyebrows like paintbrushes.',
    'The sheep filing in through the little round door: fluffy Dumpling, Woolbun, old Mrs. Wiggins, then two tiny lambs.',
    'The moon rising; a long shadow at the round door; tap, tap, tap.',
    'The wolf at the little window combing his silky tail with a tiny silver comb; Granny blushing pink.',
    'The wolf peering in at the lambs; Granny’s hand reaching for the latch.',
    'Mumbles with the biscuit in his mouth, eyebrows shooting up and down, “MMF!”; Granny patting his head, not understanding.',
    'The child holding up the lantern, hearing little drum-like rumble lines coming from the wolf’s tummy.',
    'Mumbles placing his biscuit on the floor for the very first time and speaking clearly to Granny.',
    'Granny’s hand frozen on the latch; the lambs peeping out from the hay.',
    'Outside, the wolf with drooping ears; inside, Mumbles nudging his biscuit under the door.',
    'The wolf crunching the biscuit under the moon; Granny pink again; Mumbles looking proud.',
    'The wolf walking home across the moonlit moor, crumbs on his chin; the latch clicking down.',
    'Inside the Upside-Down Boat: sheep asleep in the hay, Mrs. Wiggins snoring with little steam puffs, the lambs nose to tail.',
    'Granny in her armchair tucking a new biscuit into Mumbles’s mouth as he lies across the door.',
    'Everything asleep: the child cosy in the hay, the lantern low; far across the moor, the wolf curled up in his den under the hill.',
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
      ask: 'What should {name} sing to the sheep as they settle: a humming song, or a whispery counting song?',
      options: [
        {
          icon: '🎶',
          label: 'A humming song',
          line: '{name} hums softly to the sheep. Mmm, mmm.',
        },
        {
          icon: '🐑',
          label: 'A counting song',
          line: '{name} whispers a counting song. One, two, three…',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'How should {name} say goodbye to the wolf: a little wave at the window, or hold up the lantern to light his way?',
      options: [
        {
          icon: '👋',
          label: 'A little wave',
          line: '{name} gives a little wave at the window.',
        },
        {
          icon: '🏮',
          label: 'Light his way',
          line: '{name} holds up the lantern to light the path.',
        },
      ],
    },
  ],
} satisfies StarterStory;
