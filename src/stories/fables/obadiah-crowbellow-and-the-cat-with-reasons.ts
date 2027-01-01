import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Wake up, {name}!',
  '“Cock-a-doodle-DOO!”',
  'Brrr! Jingle.',
  'Jingle! Clap, clap!',
  '“That’s his job!”',
  'Moon? DOO! Oops.',
  'Fixed! Wiggle!',
  'Cheep! “Again!”',
  'Tickle? Yellow?',
  '“Another reason!”',
  'FREEZE! Shh.',
  '“What do you want?”',
  '“I’m cold.”',
  'Room for two! Purrr.',
  'Jingle-DOO! Dance!',
  'Clap, clap! Just ask!',
  'A bun? Oops! FREEZE!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Wake up, {name}! Obadiah is a rooster. Every morning, he stands on top of the bakery, and he crows. “Cock-a-doodle-DOO!”',
  'He sings when he sees something round and yellow. The sun! A lemon! Cheese! He sings at all of them!',
  'This is Isadora. She’s a cat with no fur at all! So she’s always cold. Brrr! She has a bell. Jingle!',
  'Jingle, jangle! Clap, clap! “Get off that roof!” says the cat. “You sing too early!”',
  '“But I have to wake up the baker!” says Obadiah. “Then we get bread. It’s my job!” Everybody say it: “That’s his job!”',
  'Jingle, jangle! Clap, clap! “You sing at night too!” she says. That’s true! He crowed at the moon. It was round and yellow.',
  'So {name} helps Obadiah. Now he sings only at the sun! Wiggle, wiggle! But the cat still wants him to get off.',
  'Jingle, jangle! Clap, clap! “You’re too loud for the chicks!” she says. But the chicks say, “We love it! Say it again!”',
  '“Your tail tickles me! And your bow tie is too yellow!” Hmm. Is that why she’s mad? It’s just a bow tie.',
  '“I’ll think of something else!” says the cat. “You always say something new,” says Obadiah. “What’s really wrong?”',
  'Everybody FREEZE! Shh. The cat sits down by the chimney. It’s warm there, from the baker’s oven. She stops shaking. Ahh!',
  '{name} sees that. The cat always comes to sit by the warm chimney! “Isadora, what do you really want?” asks {name}.',
  '“I’m cold,” she whispers. “I have no fur. The chimney is the warmest spot. But you’re always in it!”',
  '“You could just ask me!” laughs Obadiah. He moves over. Now there’s room for two! She curls up next to him. Purrr!',
  'The next morning, they sing together! “Cock-a-doodle… jingle-jingle… DOO!” The baker gives them all warm buns. Everybody dance!',
  'Jingle, jangle! Clap, clap! If you want something, you can just ask! Clap, clap, stomp!',
  'Obadiah sees something round and yellow. “Cock-a-doo… Oh! It’s not the sun. It’s your bun, {name}!” FREEZE! Everybody laugh!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Wake up, {name}! On the warm bakery chimney at Chimneypot Farm, Obadiah the rooster crows, “Cock-a-doodle-DOO!” Stretch up high!',
  'Obadiah has a wobbly red comb and a yellow bow tie. He crows at anything round and yellow. Sun! Lemon! Cheese!',
  'Below, Isadora Shiverlee shivers in her stripy jumper. She is a cat with no fur at all. Brrr! Her bell goes jingle.',
  'Jingle, jangle! Clap, clap! Stomp, stomp! What’s the reason now? “Get off that chimney!” says Isadora. “You crow too early!”',
  '“But crowing early is my job!” says Obadiah. “The baker must wake up to bake the bread!” Everybody say it: “That’s his job!”',
  'Jingle, jangle! Clap, clap! “Then you crow at night!” says Isadora. It’s true. Last night he crowed at the round yellow moon.',
  'Problem fixed! Now Obadiah only crows at the sun. Wiggle your shoulders! But Isadora’s whiskers twitch. She needs a new reason.',
  'Jingle, jangle! Clap, clap! “You’re too loud for the chicks!” But the five fluffy chicks cheep, “We love it! Again!”',
  '“Your tail tickles my nose!” Obadiah tucks it in. “Your bow tie is too yellow!” Everybody stop. Is that a reason?',
  'Isadora stamps. “I’ll just find another reason, and another!” Obadiah sighs. “Then the reasons aren’t the real reason.”',
  'Now, everybody FREEZE! Shh. Isadora creeps closer to the chimney. Jingle. She sits on the warm bricks, and her shivers stop.',
  'You notice, {name}. Every time, Isadora ends up next to the warm chimney. “Isadora,” you ask, “what do you really want?”',
  'Isadora’s ears droop. “I’m cold,” she whispers. “I have no fur. The chimney is the warmest spot, and you’re always on it.”',
  '“You could just have asked!” laughs Obadiah. “There’s room for two.” He scoots over. Isadora curls up on the warm bricks. Purrr.',
  'Next morning, a new rhyme: “Cock-a-doodle—” “Jingle-jingle—” “DOO!” The baker hands out warm buns. Everybody dance!',
  'New rhyme! Jingle, jangle! Clap, clap! Stomp, stomp! No more reasons! Say what you want, and ask!',
  'Then Obadiah spots something round and yellow. “Cock-a-doodle— oh. It’s your bun, {name}.” FREEZE! Everybody laugh.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Wake up, {name}! It’s morning at Chimneypot Farm. On top of the warm bakery chimney, Obadiah Crowbellow the rooster flaps and crows, “Cock-a-doodle-DOO!” Everybody stretch up high!',
  'Obadiah has a wobbly red comb like jelly and a bright yellow bow tie. He crows at anything round and yellow. The sun! A lemon! A cheese! Cock-a-doodle-DOO!',
  'Down below, Isadora Shiverlee shivers in her stripy jumper. She is a cat with no fur at all, not one hair. Brrr! And the bell on her collar jingles with every shiver.',
  'Jingle-jangle, swish that tail, Isadora’s got a tale! Clap, clap! Stomp, stomp! What’s the reason NOW? “Get off that chimney!” she hisses. “You crow far too early!”',
  '“But crowing early is my job!” says Obadiah. “The baker has to wake up and bake the bread!” Everybody say it back to Isadora, nice and loud: “That’s his JOB!”',
  'Jingle-jangle, swish that tail! “Then you crow at NIGHT!” says Isadora. And that is true. Last night the moon was round and yellow, and Obadiah crowed at it. Oops.',
  'Problem fixed! Now Obadiah only crows at the real sun. Everybody wiggle your shoulders! But Isadora’s whiskers twitch. She is already thinking of a brand-new reason.',
  'Jingle-jangle, swish that tail, Isadora’s got a tale! “You’re too loud for the baby chicks!” But the five fluffy chicks hop up and down. “Cheep! We love it! Again!”',
  '“Your tail feathers tickle my nose!” Obadiah tucks them in. “Your bow tie is too yellow!” Everybody stop and put a finger on your chin. Is that even a reason?',
  'Isadora stamps her bare paw. “I don’t care! I’ll find another reason, and another, and another!” Obadiah sighs. “Then the reasons aren’t the real reason, are they?”',
  'Now, everybody FREEZE! Not a wiggle. Shh. Isadora creeps closer to the chimney. Jingle. She sits on the warm bricks, and for a moment, her shivers stop.',
  'You notice it, {name}. Every single time, Isadora ends up next to the warm chimney, with her paws on the bricks. So you ask, “Isadora, what do you really want?”',
  'Isadora’s ears droop. “I’m cold,” she whispers. “I have no fur. The chimney is the warmest spot on the whole farm, and you are always sitting on it.”',
  '“You could just have asked!” laughs Obadiah. “It’s a big chimney. There’s room for two.” He scoots over, and Isadora curls up on the warm bricks. Purrr.',
  'Next morning, there’s a brand-new rhyme. “Cock-a-doodle—” crows Obadiah. “Jingle-jingle—” goes Isadora’s bell. “DOO!” The baker hands out warm buns. Everybody dance!',
  'New rhyme! Jingle-jangle, swish that tail, no more reasons, no more tale! Clap, clap! Stomp, stomp! Say what you really want, and ASK!',
  'Then Obadiah spots something round and yellow, and opens his beak wide. “Cock-a-doodle— oh. It’s your bun, {name}.” Everybody FREEZE! And everybody laugh.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Wake up, {name}! It’s morning at Chimneypot Farm, and the air smells of fresh bread. On top of the warm bakery chimney, Obadiah Crowbellow the rooster flaps and crows, “Cock-a-doodle-DOO!” Everybody stretch up high!',
  'Obadiah has a wobbly red comb like a jelly and a bright yellow bow tie. He crows at anything round and yellow, all day long. The sun! A lemon! A wheel of cheese! Cock-a-doodle-DOO!',
  'Down below, Isadora Shiverlee shivers in her stripy knitted jumper. She is a cat with no fur at all, not a single hair. Brrr! And the little bell on her collar jingles with every shiver.',
  'Jingle-jangle, swish that tail, Isadora’s got a tale! Clap, clap! Stomp, stomp! What’s the reason NOW? “Get off that chimney!” she hisses up at Obadiah. “You crow far too early!”',
  '“But crowing early is my job!” says Obadiah, puffing out his chest. “The baker has to wake up and bake the bread!” Everybody say it back to Isadora, nice and loud: “That’s his JOB!”',
  'Jingle-jangle, swish that tail! “Then you crow at NIGHT!” says Isadora. And, oh dear, that is true. Last night the moon was round and yellow, and Obadiah crowed at it. Twice. Oops.',
  'Problem fixed! Now Obadiah only crows at the real sun. Everybody wiggle your shoulders! But look at Isadora’s whiskers. They are twitching. She is already thinking up a brand-new reason.',
  'Jingle-jangle, swish that tail, Isadora’s got a tale! “You’re far too loud for the baby chicks!” But the five fluffy chicks hop up and down in a line. “Cheep! We love it! Again! Again!”',
  '“Your tail feathers tickle my nose!” Obadiah tucks them in. “Your bow tie is too yellow!” Everybody stop and put a finger on your chin, like this. Hmm. Is that even a reason?',
  'Isadora stamps her bare pink paw. “I don’t care! I’ll find another reason, and another, and another!” Obadiah sighs a long rooster sigh. “Then the reasons aren’t the real reason, are they?”',
  'Now, everybody FREEZE! Not a wiggle, not a giggle. Shh. Isadora creeps closer to the chimney. Jingle. She sits down on the warm bricks, and for a moment, her shivers stop.',
  'You notice it, {name}. Every single time, Isadora ends up next to the warm chimney, with her paws pressed on the bricks. So you ask her, kindly, “Isadora, what do you really want?”',
  'Isadora’s ears droop. “I’m cold,” she whispers. “I have no fur, and my jumper has a hole. The chimney is the warmest spot on the whole farm, and you are always sitting on it.”',
  '“You could just have asked!” laughs Obadiah. “It’s a big chimney. There’s plenty of room for two.” He scoots over, and Isadora curls up on the warm bricks like a cinnamon roll. Purrr.',
  'Next morning, there’s a brand-new rhyme. “Cock-a-doodle—” crows Obadiah. “Jingle-jingle—” goes Isadora’s bell. “DOO!” The baker laughs and hands out warm buns. Everybody dance!',
  'New rhyme, everybody! Jingle-jangle, swish that tail, no more reasons, no more tale! Clap, clap! Stomp, stomp! If you want something, say so. Say what you really want, and ASK!',
  'Then Obadiah spots something round and yellow, and opens his beak wide. “Cock-a-doodle— oh. It’s your bun, {name}.” Everybody FREEZE! And then everybody laugh, and laugh, and laugh.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Wake up, {name}! It’s morning at Chimneypot Farm, and the air smells of fresh bread. On top of the warm bakery chimney, Obadiah Crowbellow the rooster flaps his wings and crows, “Cock-a-doodle-DOO!” Everybody stretch up high, up to the sky!',
  'Obadiah has a wobbly red comb like a jelly on a plate and a bright yellow bow tie. He crows at anything round and yellow, all day long. The sun! A lemon! A wheel of cheese! A runny egg! Cock-a-doodle-DOO!',
  'Down below, Isadora Shiverlee shivers in her stripy knitted jumper. She is a cat with no fur at all, not a single hair, just soft pink wrinkles. Brrr! And the little bell on her collar jingles with every shiver.',
  'Jingle-jangle, swish that tail, Isadora’s got a tale! Clap, clap! Stomp, stomp! What’s the reason NOW? “Get off that chimney!” she hisses up at Obadiah. “You crow far too early! It’s rude!”',
  '“But crowing early is my job!” says Obadiah, puffing out his chest feathers. “The baker has to wake up and bake the bread for the whole farm!” Everybody say it back to Isadora, nice and loud: “That’s his JOB!”',
  'Jingle-jangle, swish that tail! “Then you crow at NIGHT!” says Isadora. And, oh dear, that is true. Last night the moon was round and yellow, just like a lemon, and Obadiah crowed at it. Twice. Oops.',
  'Problem fixed! Now Obadiah only crows at the real sun, and never at the moon. Everybody wiggle your shoulders! But look at Isadora’s whiskers. They are twitching. She is already thinking up a brand-new reason.',
  'Jingle-jangle, swish that tail, Isadora’s got a tale! “You’re far too loud for the baby chicks!” But the five fluffy chicks hop up and down in a wobbly line. “Cheep! We love it! Again! Again! Again!”',
  '“Your tail feathers tickle my nose!” Obadiah tucks them in neatly. “Your bow tie is much too yellow!” Everybody stop and put a finger on your chin, like this. Hmm. Hmmm. Is that even a reason at all?',
  'Isadora stamps her bare pink paw. “I don’t care! I’ll find another reason, and another, and another, until you go!” Obadiah sighs a long rooster sigh. “Then the reasons aren’t the real reason, are they?”',
  'Now, everybody FREEZE! Not a wiggle, not a giggle, not a blink. Shh. Isadora creeps closer to the chimney. Jingle. She sits down on the warm bricks, and for one quiet moment, her shivers stop.',
  'You notice it, {name}. Every single time, wherever she starts, Isadora ends up next to the warm chimney, with her paws pressed on the bricks. So you ask her, kindly, “Isadora, what do you really want?”',
  'Isadora’s ears droop. “I’m cold,” she whispers. “I have no fur, and my jumper has a hole in the elbow. The chimney is the warmest spot on the whole farm, and you are always sitting on it.”',
  '“You could just have asked!” laughs Obadiah. “It’s a big chimney. There’s plenty of room for two.” He scoots over, and Isadora curls up on the warm bricks like a cinnamon roll, eyes half closed. Purrr.',
  'Next morning, there’s a brand-new rhyme on the chimney. “Cock-a-doodle—” crows Obadiah. “Jingle-jingle—” goes Isadora’s bell. “DOO!” they finish together. The baker laughs and hands out warm buns. Everybody dance!',
  'New rhyme, everybody, loud as you can! Jingle-jangle, swish that tail, no more reasons, no more tale! Clap, clap! Stomp, stomp! If you want something, don’t pretend. Say what you really want, and ASK!',
  'Then Obadiah spots something round and yellow, and opens his beak very wide. “Cock-a-doodle— oh. It’s your bun, {name}.” Everybody FREEZE! And then everybody laugh, and laugh, and laugh, even Isadora.',
];

export default {
  id: 'obadiah-crowbellow-and-the-cat-with-reasons',
  title: 'Obadiah Crowbellow and the Cat With a Hundred Reasons',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'sing-along',
  touches: ['grumpy-heart', 'shout-along', 'dance-break'],
  source: { tale: 'The Cat and the Cock', origin: 'Aesop’s Fables (Townsend no. 40)' },
  blurb:
    'Isadora the bald cat has a reason why Obadiah the rooster must get off the bakery chimney. And another. And another. Clap, stomp and freeze along until {name} asks what she really wants.',
  lesson:
    'When someone keeps inventing new reasons, the reasons aren’t the real one, so say honestly what you want.',
  artStyle:
    'Stitched felt-and-fabric collage, photographed flat, with visible running stitches, buttons and wool scraps, in tomato red, butter yellow, bread brown, duck-egg blue and soft pink, bright and bouncy. Chimneypot Farm has a small brick bakery with a tall, warm chimney puffing bread-scented curls of steam, a red door, a baker in a floury apron and a round yellow moon in the night scenes. Obadiah Crowbellow is a tall, skinny rooster with a huge wobbly red comb made of felt that jiggles like jelly, glossy orange-and-green tail feathers and a bright yellow bow tie. Isadora Shiverlee is a thin, wrinkly, completely bald pink cat with enormous ears and green eyes, wearing a red-and-cream stripy knitted jumper with a hole at one elbow and a little brass bell on a blue collar; shiver lines drawn round her in stitches. Five fluffy yellow chicks in a line. Musical notes and big sung words (CLAP, STOMP, FREEZE) are stitched into the pictures.',
  scenes: [
    'Morning at Chimneypot Farm: Obadiah on top of the warm bakery chimney crowing; the child stretching up high.',
    'Obadiah crowing at a row of round yellow things: the sun, a lemon, a wheel of cheese.',
    'Isadora, bald and shivering in her stripy jumper at the foot of the chimney, her bell jingling.',
    'Isadora hissing up at Obadiah; stitched CLAP and STOMP letters bouncing around them.',
    'Obadiah pointing at the bakery window where the baker yawns awake; everyone singing “That’s his job!”',
    'Flashback: night, Obadiah crowing proudly at a round yellow moon, a sleepy baker at the window.',
    'Obadiah with a sleepy mask or a NOT A LEMON sign by the moon; everyone wiggling shoulders; Isadora’s whiskers twitching.',
    'Five fluffy chicks hopping in a line, cheeping for more crowing.',
    'Obadiah tucking in his tail feathers; Isadora pointing at his yellow bow tie; everyone with a finger on the chin.',
    'Isadora stamping a bare paw; Obadiah sighing.',
    'FREEZE: everyone still as statues while Isadora creeps to the warm bricks, her shivers gone.',
    'The child kneeling to ask Isadora a kind question, her paws pressed on the warm bricks.',
    'Close-up of Isadora with droopy ears and the hole in her jumper elbow, whispering.',
    'Obadiah scooting over on the chimney; Isadora curled like a cinnamon roll on the warm bricks, purring.',
    'Next morning: Obadiah and Isadora singing on the chimney together, the baker handing out warm buns, the chicks dancing.',
    'Everyone clapping and stomping to the new chorus round the bakery.',
    'Obadiah about to crow at the child’s round yellow bun; everyone frozen, then laughing.',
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
      ask: 'How can {name} stop Obadiah crowing at the moon: a sleepy eye mask, or a sign saying NOT A LEMON?',
      options: [
        {
          icon: '😴',
          label: 'Sleepy eye mask',
          line: '{name} gives Obadiah a sleepy eye mask for the night.',
        },
        {
          icon: '🍋',
          label: 'A NOT A LEMON sign',
          line: '{name} holds up a sign by the moon: NOT A LEMON.',
        },
      ],
    },
    {
      afterPage: 14,
      ask: 'What should {name} add to the new morning rhyme: a big clap, or a big stomp?',
      options: [
        { icon: '👏', label: 'A big clap', line: '{name} gets ready with a big clap.' },
        { icon: '🦶', label: 'A big stomp', line: '{name} gets ready with a big stomp.' },
      ],
    },
  ],
} satisfies StarterStory;
