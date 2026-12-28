import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Ludovica says TWEET!',
  'Prickle, prickle! Note!',
  'Where is my muffin?',
  'Fast pie! Slow pie!',
  'Prickle, prickle! Swish!',
  'SPLOSH! Lemonade!',
  'Not me!',
  'Crumbs, {name}!',
  'Round and round!',
  'Muffin! Pie! Ball!',
  'Oh. It is me.',
  'TWEET! Sorry!',
  'Jingle, jingle! Picnic!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s play day on the moon. Ludovica the kangaroo makes sure that everyone follows the rules. {name} holds the flag.',
  'She has a big basket on her back. A rabbit steps over the line. TWEET! She blows her whistle, and she writes it down.',
  'She turns, and her big tail swings. It hits Fosdyke the rabbit’s muffin right into her basket! “My muffin is gone!” he says. “Be careful!” she says.',
  'Fluffbun the dog makes fast pies. Mrs Truffleberry the pig makes slow pies. “I’m first!” “Yours aren’t cooked!”',
  'TWEET! Ludovica writes that down too. Swish goes her tail! A pie flies into her basket. She doesn’t see it.',
  'TWEET! She turns to point at someone. Her tail hits the lemonade table. SPLOSH! It all spills!',
  '“Who did that?” she shouts. They all look at her. “Don’t look at me!” she says. “I do everything right!”',
  '{name} sees some crumbs behind her. “Ludovica, what’s in the basket on your back?”',
  'She turns around to look. But the basket is on her back, so it turns too! Around and around she goes!',
  'Now the basket is off. Out come a muffin, a pie and a ball! “Oh no,” says Ludovica. “My tail did that!”',
  'She reads her notes. “Not careful. Messy. Not looking.” Oh! “It’s all about me!” she says.',
  'TWEET! She blows the whistle at herself. “I’m sorry, everyone!” Now the two bakers bake pies together.',
  'Now her tail has a bell on it. Jingle! So she knows when it moves. They all have a picnic with {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It is Bounce Day on the moon. Ludovica the kangaroo is the referee, and {name} gets to hold the flag.',
  'A rabbit hops off the line. Ludovica’s whiskers prickle. “Prickle, prickle, pick and peep, write it down and pouch it deep!” TWEET!',
  'Her big tail swishes behind her. Fosdyke’s muffin flies into the basket on her back. “My muffin!” “Careless,” says Ludovica.',
  'In the bake tent, Fluffbun the dog and Mrs Truffleberry the pig are arguing. “Mine were first!” “Yours are raw!”',
  'Ludovica’s whiskers prickle. “Prickle, prickle, pick and peep!” She writes two notes. Swish! A pie flies into her basket.',
  'At the tug of war, Ludovica spins to point. Her tail knocks the lemonade table flat. SPLOSH!',
  '“Who did that?” she shouts. Everyone stares at her. “Don’t look at me. I do everything exactly right!”',
  '{name} spots crumbs and a string of bunting poking out behind. “Ludovica, what is in the basket on your back?”',
  'Ludovica spins round to look. But the basket spins round with her! Round and round and round she goes.',
  'Out tumble a muffin, a pie, a beach ball, the bunting and three lemonade cups. Ludovica’s ears go pink.',
  'She reads her notes again. “Careless. Messy. Not looking.” Quietly, she sings, “Prickle, prickle, stop and see. The first bag to check is me.”',
  'TWEET! “Foul on me!” Ludovica says sorry. Fluffbun and Mrs Truffleberry check their own pies, then bake together.',
  'Now Ludovica wears a bell on her tail, so she hears it swish. Jingle! The basket carries the picnic for {name} and everyone.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It is Bounce Day at Bilberry Crater on the moon. Ludovica Thumpwhistle the kangaroo is referee, with a stripy shirt and a silver whistle. {name} holds the flag.',
  'In the sack race, Fosdyke the rabbit wobbles over the line. Ludovica’s whiskers prickle. She sings her little song: “Prickle, prickle, pick and peep, write it down and pouch it deep!” TWEET!',
  'She tucks a note in her front pouch. Behind her, her big tail swishes, and Fosdyke’s muffin flies into the basket on her back. “My muffin’s gone!” “Careless,” sniffs Ludovica.',
  'In the bake tent, Fluffbun the dog and Mrs Truffleberry the pig are arguing. “My pies were ready first!” barks Fluffbun. “First, yes,” grunts Mrs Truffleberry, “but they’re raw in the middle!”',
  'Ludovica’s whiskers prickle twice. “Prickle, prickle, pick and peep!” She writes one note for each baker. Then she spins to leave, and swish! A pie lands in her basket.',
  'At the tug of war, Ludovica spots a foul. TWEET! She spins to point, and her tail sweeps the whole lemonade table over. SPLOSH! Sticky lemonade everywhere.',
  '“Who did that?” shouts Ludovica. Everyone stares at her. Fosdyke wants his muffin. Mrs Truffleberry wants her pie. “Don’t look at me,” says Ludovica. “I’m the only one doing it right!”',
  'But {name} notices something. There are crumbs on the grass behind Ludovica, and a string of bunting poking out of the basket. “Ludovica, what’s in the basket on your back?”',
  '“My lost property basket? Nothing,” says Ludovica. She spins round to look. But the basket spins round with her! Round and round she goes, like a puppy chasing its tail.',
  'Out tumble a muffin, a pie, a beach ball, the bunting and three lemonade cups. Everyone gasps. Ludovica’s ears go pink. For once, she has nothing to write.',
  'Ludovica reads her notes again: careless, messy, not looking. Her prickle turns quiet. She sings a new verse: “Prickle, prickle, stop and see. The first bag to check is me.”',
  'TWEET! “Foul on me!” says Ludovica, and says sorry to everyone. Fluffbun checks her own pies. Mrs Truffleberry checks hers. Then they bake together, one fast, one careful. Perfect pies!',
  'Now Ludovica wears a little bell on her tail, so she hears every swish. Jingle! The basket carries the picnic, and everyone shares it with {name} under the big blue Earth.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It is Bounce Day at Bilberry Crater on the moon. Ludovica Thumpwhistle the kangaroo is the referee, with a stripy shirt, a silver whistle and a serious face. {name} holds the flag.',
  'In the sack race, Fosdyke the rabbit wobbles over the line. Ludovica’s whiskers prickle, as they always do at a mistake. She sings her little song: “Prickle, prickle, pick and peep, write it down and pouch it deep!” TWEET!',
  'She tucks a note into her front pouch. Behind her, her enormous tail swishes, and Fosdyke’s carrot muffin flies straight into the basket on her back. “Where’s my muffin?” wails Fosdyke. “Careless,” sniffs Ludovica.',
  'In the bake tent, Fluffbun the speedy dog and Mrs Truffleberry the slow pig are arguing over the pies. “Mine were ready first!” barks Fluffbun. “First, yes,” grunts Mrs Truffleberry, “but they’re raw in the middle!”',
  'Ludovica’s whiskers prickle twice. “Prickle, prickle, pick and peep!” She writes a note for each baker. Then she spins to leave, and swish! A plum pie sails into her basket.',
  'At the tug of war, Ludovica spots a foul. TWEET! She spins to point at it, and her tail sweeps the whole lemonade table over. SPLOSH! Sticky lemonade drips off every ear.',
  '“Who did that?” shouts Ludovica. Everyone stares at her. Fosdyke wants his muffin. Mrs Truffleberry wants her pie. The wombats want their ball. “Don’t look at me,” huffs Ludovica. “I’m the only one doing it right!”',
  'But {name} notices something. There is a trail of crumbs on the grass behind Ludovica, and a string of bunting poking out of the basket. “Ludovica,” asks {name}, “what’s in the basket on your back?”',
  '“My lost property basket? Nothing,” says Ludovica. She spins round to look. But the basket spins round with her! Round and round she goes, like a puppy chasing its tail, until she flops down, dizzy.',
  'Out tumble a muffin, a plum pie, a beach ball, the bunting and three lemonade cups. Everyone gasps. Ludovica’s ears turn pink as radishes. For once, she has absolutely nothing to write.',
  'Ludovica reads her notes again: careless, messy, not looking. Every note fits her too. Her prickle goes quiet. She sings a new verse: “Prickle, prickle, stop and see. The first bag to check is me.”',
  'TWEET! “Foul on me!” announces Ludovica, and she says sorry to everyone. Fluffbun checks her own pies. Mrs Truffleberry checks hers. Then they bake together, one fast and one careful, and the pies come out perfect.',
  'Now Ludovica wears a little bell on her tail, so she hears every swish. Jingle! The basket carries the picnic instead, and everyone shares it with {name}, under the big blue Earth.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It is Bounce Day at Bilberry Crater on the moon, and Ludovica Thumpwhistle the kangaroo is the referee. She has a stripy shirt, a silver whistle and the most serious face around. {name} holds the flag.',
  'In the sack race, Fosdyke the rabbit wobbles over the line. Ludovica’s whiskers prickle, as they always do when somebody gets something wrong. So she sings her little song to herself: “Prickle, prickle, pick and peep, write it down and pouch it deep!” TWEET!',
  'She tucks a note into her front pouch. But behind her, her enormous tail swishes, and Fosdyke’s carrot muffin flies straight into the lost property basket on her back. “Where’s my muffin?” wails Fosdyke. “Careless,” sniffs Ludovica, without looking round.',
  'In the bake tent, Fluffbun the speedy dog and Mrs Truffleberry the slow, careful pig are arguing. “Mine were ready first!” barks Fluffbun. “First, yes,” grunts Mrs Truffleberry, “but yours are raw in the middle, and mine are still in the oven!”',
  'Ludovica’s whiskers prickle twice. “Prickle, prickle, pick and peep!” She writes one note for each baker and squashes them into her pouch, which is getting rather full. Then she spins to leave, and swish! A plum pie sails into her basket.',
  'At the tug of war, Ludovica spots a foul. TWEET! She spins round to point at it, and her tail sweeps the whole lemonade table over. SPLOSH! Sticky pink lemonade drips off every ear and whisker in sight.',
  '“Who did that?” shouts Ludovica. Everyone stares at her. Fosdyke wants his muffin, Mrs Truffleberry wants her pie, and the wombats want their beach ball. “Don’t look at me,” huffs Ludovica. “I’m the only one here doing anything right!”',
  'But {name} notices something. There’s a trail of crumbs on the grass behind Ludovica, and a string of bunting poking out of the basket on her back. “Ludovica,” asks {name}, “what’s inside your lost property basket?”',
  '“Nothing at all, obviously,” says Ludovica. She spins round to look. But the basket spins round with her! Round and round she goes, like a puppy chasing its own tail, faster and faster, until she flops onto the grass, dizzy.',
  'Out tumble a muffin, a plum pie, a beach ball, the bunting and three lemonade cups. Everyone gasps. Ludovica’s ears turn as pink as radishes. For the first time all day, she has absolutely nothing to write down.',
  'Ludovica unfolds her notes and reads them again: careless, messy, not looking. Every single one fits her too. Her prickle goes quiet and thoughtful. She sings a new verse: “Prickle, prickle, stop and see. The first bag to check is me.”',
  'TWEET! “Foul on me!” announces Ludovica, and she says sorry to everyone, one by one. Fluffbun checks her own pies. Mrs Truffleberry checks hers. Then they bake together, one fast and one careful, and the pies come out perfectly golden.',
  'Now Ludovica wears a little bell on her tail, so she hears every swish. Jingle! The basket carries the picnic instead, and everyone shares it with {name}, under the big blue Earth. And the pouch? It holds sandwiches.',
];

export default {
  id: 'ludovica-thumpwhistle-blows-the-whistle-on-everybody',
  title: 'Ludovica Thumpwhistle Blows the Whistle on Everybody',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'feelings-song',
  touches: ['grumpy-heart', 'feelings-strategy', 'shout-along'],
  source: {
    tale: 'The Two Bags',
    origin: "Aesop's Fables (Townsend no. 261)",
  },
  blurb:
    'Ludovica the kangaroo referee spots every mistake on Bounce Day and pops a note in her pouch. She does not spot her own tail, or the basket on her back filling up with everybody’s missing snacks. Until {name} asks what’s in it.',
  lesson: 'Before you point at other people’s mistakes, check your own.',
  artStyle:
    'Bright, bouncy gouache with chunky crayon outlines and lots of motion lines, like a sunny sports-day poster: Bilberry Crater, a grassy bowl on the moon with a big blue Earth in a lilac sky, striped bunting, a white bake tent, a lemonade table with a pink jug, sack-race sacks and a tug-of-war rope. Palette of lilac, grass green, lemon, berry pink and Earth blue. Ludovica Thumpwhistle is a tall sandy-orange kangaroo in a black-and-white striped referee shirt, a silver whistle on a red cord, a front pouch stuffed with folded paper notes (more poking out on every page), and a very long tail; a woven wicker basket is strapped to her back, and every picture shows something new landing in it that she does not see. Fosdyke is a small grey rabbit with one floppy sack still on a foot; Fluffbun Dashcrumb is a skinny speckled dog in a flour-dusted apron and oven mitts; Mrs Truffleberry is a round pink pig in a lacy cap who moves slowly; two chubby wombats chase a red-and-yellow beach ball. At the end a little brass bell hangs on Ludovica’s tail.',
  scenes: [
    'Bilberry Crater on the moon on Bounce Day: Ludovica the kangaroo referee with her whistle, and the child holding a flag.',
    'Fosdyke the rabbit wobbling over the sack-race line; Ludovica writing a note, whiskers prickling; her tail flicking his muffin up behind her.',
    'Fosdyke looking for his muffin; Ludovica sniffing “Careless”; the muffin peeking out of the basket on her back.',
    'The bake tent: Fluffbun the speedy dog waving runny pies, Mrs Truffleberry the pig pointing at them, both arguing.',
    'Ludovica writing two notes; her pouch overflowing; a plum pie sailing over her shoulder into the basket.',
    'Tug of war: Ludovica spinning to point, her tail knocking the lemonade table flat, a pink splash.',
    'Everyone sticky and staring at Ludovica, who points at herself in disbelief; missing things showing in her basket.',
    'The child crouching by a trail of crumbs and a dangling string of bunting behind Ludovica, pointing at the basket.',
    'Ludovica spinning in circles trying to see her own basket, like a puppy chasing its tail, then flopping down dizzy.',
    'The basket unbuckled on the grass: muffin, plum pie, beach ball, bunting and three lemonade cups spilling out; Ludovica’s ears pink.',
    'Ludovica quietly reading her notes; each note shows a little picture of her own tail.',
    'Ludovica blowing the whistle and pointing at herself; Fluffbun and Mrs Truffleberry baking side by side.',
    'A picnic under the big blue Earth, a little bell on Ludovica’s tail, sandwiches in her pouch, the child in the middle.',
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
      ask: 'Whose pies does {name} like best: speedy Fluffbun’s or slow Mrs Truffleberry’s?',
      options: [
        {
          icon: '🥧',
          label: 'Speedy pies',
          line: '“Fast pies are fun!” says {name}.',
        },
        {
          icon: '🐷',
          label: 'Slow pies',
          line: '“Slow pies look tasty!” says {name}.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} help Ludovica see what is on her back?',
      options: [
        {
          icon: '🧺',
          label: 'Unbuckle the basket',
          line: '{name} unbuckles the basket and sets it on the grass.',
        },
        {
          icon: '🪞',
          label: 'Hold up a shiny tray',
          line: '{name} holds up a shiny pie tray. Ludovica sees the basket at last, and takes it off.',
        },
      ],
    },
  ],
} satisfies StarterStory;
