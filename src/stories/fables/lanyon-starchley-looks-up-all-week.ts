import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Lanyon can’t sleep.',
  'Up, up! Sticky pole.',
  'Shh! Snake napping.',
  'Monday: one dab. Hmph.',
  'Tuesday: two. A sock!',
  'Wednesday: three. A snail!',
  'Thursday: four. A kite!',
  'Friday: {name} listens.',
  'Saturday: six. Stuck hoof!',
  '“Look down!” says {name}.',
  'Sunday: seven dabs.',
  'Trip! HSSSSSSS!',
  'SPLAT! Stuck!',
  '“Oh. Hello.”',
  'Splish! Unstuck.',
  '“Please sing?” asks {name}.',
  'Night, night, snake.',
  'Seven… six… one. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Lanyon the llama can’t sleep. There’s a thrush in the woods. That’s a bird who sings a sweet bedtime song. He wants that bird!',
  'His shirt has a high, stiff collar. He can’t look down, only up. He makes a long pole with sticky honey on it.',
  '“It’s to catch the bird,” he tells {name}. Mrs Coilworth the snake is asleep on the path, by a big stone. Shh!',
  'It’s Monday. He puts on one bit of honey. Clomp, clomp! He walks by and wakes up the snake. He only gets a feather. “Hmph!” says the snake.',
  'It’s Tuesday. He puts on two bits of honey. This time he gets a sock! “Hmph, hmph!” says the snake.',
  'It’s Wednesday. He puts on three bits. Now he gets a snail! “Wheee!” says the snail. It likes the ride.',
  'It’s Thursday. He puts on four bits, and he gets a kite. “Someone is sleeping there!” says {name}. But Lanyon can’t look down.',
  'It’s Friday. {name} sits very still. The bird comes close, and she sings just for {name}!',
  'It’s Saturday. Lanyon puts on six bits. The pole is so sticky that it sticks to his own foot!',
  '“Look down when you walk,” says {name}. “I can’t,” says Lanyon. “My collar is too stiff.”',
  'It’s Sunday. He puts on seven bits. It’s the stickiest pole ever! He looks up, up, up for the bird…',
  'Lanyon doesn’t see the snake. Oops! He trips right over her! “HSSSSS!” she says. She’s very mad.',
  'The pole falls on Lanyon’s head. SPLAT! It’s stuck to him! He wanted to catch a bird, but he caught himself.',
  'The pole bends him over. Now he has to look down! “Oh! Hello, Mrs Coilworth.” “I was here ALL WEEK!” she says.',
  '{name} gets some warm water. Splish! The honey washes off, and Lanyon’s collar gets soft. “I’m sorry,” says Lanyon.',
  '{name} looks up at the bird. “Will you please sing for Lanyon?” “Yes!” she says. “He just had to ask!”',
  'The snake goes back to sleep. So does the snail. Lanyon lies in bed, and he hears the bird sing.',
  'It’s such a soft, sweet song. Goodnight, Lanyon. Goodnight, Mrs Coilworth. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Lanyon Starchley the llama cannot sleep. But every evening, a little moonthrush sings in the tallest tree of Nettlehush Wood.',
  'His stiff, starchy collar means he can only look up. So he makes a long pole with sticky honey-goo on the end.',
  '“What’s that for?” asks {name}. “Catching a lullaby,” says Lanyon. On the path, Mrs Coilworth the snake naps on her warm stone.',
  'On Monday, one sticky dab. Lanyon clomps past the stone, chin up. The pole catches one feather. One sleepy “Hmph.”',
  'On Tuesday, two dabs. The pole catches a sock from a washing line. The thrush flies off. Two grumpy hmphs.',
  'On Wednesday, three dabs. The pole catches a snail, who loves the ride. “Wheee!” Three hmphs, from the middle of the path.',
  'On Thursday, four dabs. The pole catches a kite. Four hmphs. “Someone’s sleeping on the path!” says {name}. “Only sky up here,” says Lanyon.',
  'On Friday, five dabs, and no thrush. But {name} just sits still on a stump, and the thrush lands close and sings.',
  'On Saturday, six dabs. The pole is so sticky it sticks to Lanyon’s own hoof. Six very cross hmphs.',
  '“Tomorrow, look down,” says {name}. “Can’t,” says Lanyon. “Collar.” He counts his catches in bed: feather, sock, snail, kite. No thrush.',
  'On Sunday, seven dabs. It’s the stickiest pole in the whole wood. The sun sets. Lanyon creeps forward, chin high…',
  'One step, two steps… and he trips right over the sleeping snake. “HSSSSSSS!” says Mrs Coilworth. Seven whole hisses.',
  'Lanyon wobbles. The pole swings down. SPLAT! It sticks to his own woolly head. The catcher is caught!',
  'Stuck and bent over, Lanyon looks down for the first time. “Oh. Hello.” “I’ve been here ALL WEEK,” says Mrs Coilworth.',
  '{name} brings a bucket of warm, soapy water. Splish! Lanyon is unstuck, and his collar goes soft and floppy. “Sorry,” he says.',
  '{name} looks up. “Please, would you sing for Lanyon?” “You only had to ask,” says the thrush, and she sings at his window.',
  'Mrs Coilworth curls up on her warm stone. The snail tucks into its shell. Lanyon lies in bed, just looking at the stars.',
  'Seven soft notes, then six, then five… four, three, two… one. Goodnight, Lanyon. Goodnight, snake. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Lanyon Starchley the llama cannot sleep. He counts sheep, he counts stars, he counts spoons. But every evening, a little moonthrush sings in the tallest tree of Nettlehush Wood.',
  '“If I catch her, she can sing me to sleep every night,” says Lanyon. His stiff, starchy collar means he can only look up, so he makes a long pole with sticky honey-goo on the end.',
  '“What’s that for?” asks {name}, from next door. “Catching a lullaby,” says Lanyon. Down on the path, Mrs Coilworth the zigzag snake naps on her warm flat stone. She hates being woken.',
  'On Monday, Lanyon puts one sticky dab on his pole. He clomps past the stone, chin in the air. The pole catches one feather, and no thrush. From the stone comes one sleepy “Hmph.”',
  'On Tuesday, two sticky dabs. The pole catches a sock off somebody’s washing line. The thrush flutters away, laughing. From the stone come two grumpy hmphs.',
  'On Wednesday, three sticky dabs. The pole catches a snail, who thinks it’s the best ride ever. “Wheee!” Three hmphs. Mrs Coilworth has moved into the middle of the path, where it’s warmest.',
  'On Thursday, four sticky dabs. The pole catches a kite. Four hmphs. “Someone is sleeping on the path!” says {name}. “Nonsense,” says Lanyon, chin up. “There’s only sky up here.”',
  'On Friday, five sticky dabs, and still no thrush. But {name} just sits still on a mossy stump, not catching anything at all, and the thrush lands close by and sings.',
  'On Saturday, six sticky dabs. The pole is so sticky that it sticks to Lanyon’s own hoof, and he hops around for ages. Six very cross hmphs come from the path.',
  '“Tomorrow, please look down,” says {name}. “Can’t,” says Lanyon. “Collar.” That night he counts his catches: one feather, one sock, one snail, one kite. No thrush. Still no sleep.',
  'On Sunday, seven sticky dabs. It is the stickiest pole in the whole wood. The sun is setting, and the thrush is on the very top branch. Lanyon creeps forward, chin high…',
  'One step, two steps, three… and he trips right over the sleeping snake. “HSSSSSSS!” says Mrs Coilworth, popping up like a spring. That’s seven hisses, one for every day.',
  'Lanyon wibbles. Lanyon wobbles. The sticky pole swings down and SPLAT! It sticks to his own woolly head, with the feather, the sock, the snail and the kite. The catcher is caught!',
  'Stuck and bent right over, Lanyon looks down for the very first time. There are bluebells, and {name}, and a snake. “Oh. Hello.” “I’ve been here ALL WEEK,” says Mrs Coilworth.',
  '{name} brings a bucket of warm, soapy water. Splish, splosh! Lanyon comes unstuck, and his stiff collar goes soft and floppy. “I’m sorry I clomped on your nap,” he tells Mrs Coilworth.',
  'Then {name} looks up into the tree. “Please, would you sing for Lanyon tonight?” “You only had to ask,” says the thrush, and she flies to his window, free as anything, and sings.',
  'Mrs Coilworth curls up on her warm stone. The snail tucks into its shell. The kite flaps home. Lanyon lies in bed with his floppy collar, just looking at the stars, not catching them.',
  'The thrush sings seven soft notes, then six, then five… four, three, two… one. Lanyon’s eyes close. Goodnight, Lanyon. Goodnight, snake. Goodnight, little thrush. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Lanyon Starchley the llama cannot sleep. He counts sheep, he counts stars, he even counts spoons. Nothing works. But every evening, a little moonthrush sings in the tallest tree of Nettlehush Wood, and her song is the softest thing he has ever heard.',
  '“If I catch her, she can sing me to sleep every single night,” says Lanyon. His stiff, starchy collar is so tall that he can only look up, so he makes a long pole with sticky honey-goo on the end.',
  '“What’s that for?” asks {name}, who lives next door. “Catching a lullaby,” says Lanyon. Down on the path, Mrs Coilworth the zigzag snake naps on her warm flat stone. She hates, hates, hates being woken up.',
  'On Monday, Lanyon puts one sticky dab on his pole. He clomps past the stone, chin in the air. The pole catches one pigeon feather, and no thrush. From the stone comes one sleepy “Hmph.”',
  'On Tuesday, two sticky dabs. The pole catches a stripy sock off somebody’s washing line. The thrush flutters away, laughing a little trill. From the warm stone come two grumpy hmphs.',
  'On Wednesday, three sticky dabs. The pole catches a snail, who thinks it’s the best ride ever. “Wheee!” Three hmphs. Mrs Coilworth has wriggled into the middle of the path, where the sun is warmest.',
  'On Thursday, four sticky dabs. The pole catches a runaway kite. Four hmphs. “Someone is sleeping on the path!” says {name}. “Nonsense,” says Lanyon, chin up. “There’s only sky up here.”',
  'On Friday, five sticky dabs, and still no thrush. But {name} just sits still on a mossy stump, not trying to catch anything at all, and the thrush lands close by and sings, soft and sweet.',
  'On Saturday, six sticky dabs. The pole is so sticky that it sticks to Lanyon’s own hoof, and he hops in circles for ages. Six very cross hmphs come from the path. “One more clomp,” mutters Mrs Coilworth.',
  '“Tomorrow, please look down,” says {name}. “Can’t,” says Lanyon. “Collar.” That night he counts his catches: one feather, one sock, one snail, one kite. No thrush. Still no sleep.',
  'On Sunday, seven sticky dabs. It is the stickiest pole in the whole of Nettlehush Wood. The sun is setting pink, and the thrush is on the very top branch. Lanyon creeps forward, chin high…',
  'One step, two steps, three… and he trips right over the sleeping snake. “HSSSSSSS!” says Mrs Coilworth, popping up like a spring from a box. That’s seven hisses, one for every day.',
  'Lanyon wibbles. Lanyon wobbles. The sticky pole swings down and SPLAT! It sticks to his own woolly head, along with the feather, the sock, the snail and the kite. The catcher has caught himself!',
  'Stuck and bent right over, Lanyon looks down for the very first time. There are bluebells, mushrooms, {name}, and one very cross snake. “Oh. Hello.” “I’ve been here ALL WEEK,” says Mrs Coilworth.',
  '{name} brings a bucket of warm, soapy water. Splish, splosh! Lanyon comes unstuck, and his stiff collar goes soft and floppy at last. “I’m sorry I clomped on your nap,” he tells Mrs Coilworth.',
  'Then {name} looks up into the tree. “Please, would you sing for Lanyon tonight?” “You only had to ask,” says the thrush, and she flies to his window, free as the breeze, and sings.',
  'Mrs Coilworth curls up on her warm stone. The snail tucks into its shell. The kite flaps home. Lanyon lies in bed with his floppy collar, just looking at the stars, not trying to catch a single one.',
  'The thrush sings seven soft notes, then six, then five… four, three, two… one. Lanyon’s eyes slowly close. Goodnight, Lanyon. Goodnight, snake. Goodnight, little thrush. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Lanyon Starchley the llama cannot sleep. He counts sheep, he counts stars, he even counts the spoons in his drawer. Nothing works. But every evening, a little moonthrush sings in the tallest tree of Nettlehush Wood, and her song is the softest thing he has ever heard.',
  '“If I catch her, she can sing me to sleep every single night,” says Lanyon. His stiff, starchy collar is so tall and crisp that he can only ever look up, so he makes a long pole with sticky honey-goo on the very end.',
  '“What’s that for?” asks {name}, who lives in the cottage next door. “Catching a lullaby,” says Lanyon proudly. Down on the path, Mrs Coilworth the zigzag snake naps on her warm flat stone. She hates, hates, hates being woken up.',
  'On Monday, Lanyon puts one sticky dab on his pole. He clomps past the stone with his chin in the air. The pole catches one grey pigeon feather, and no thrush at all. From the stone comes one sleepy “Hmph.”',
  'On Tuesday, two sticky dabs. The pole catches a stripy sock off somebody’s washing line. The thrush flutters away, laughing a little silver trill. From the warm stone come two grumpy hmphs, a bit louder than before.',
  'On Wednesday, three sticky dabs. The pole catches a snail, who thinks it’s the best ride of his whole slow life. “Wheee!” Three hmphs. Mrs Coilworth has wriggled into the middle of the path, where the sun is warmest.',
  'On Thursday, four sticky dabs. The pole catches a runaway red kite, string and all. Four hmphs. “Someone is sleeping on the path!” says {name}. “Nonsense,” says Lanyon, chin up. “There’s nothing but sky up here.”',
  'On Friday, five sticky dabs, and still no thrush. But {name} just sits still on a mossy stump, not trying to catch anything at all, and the thrush lands close by and sings, soft and sweet, all the way to the end.',
  'On Saturday, six sticky dabs. The pole is so sticky that it sticks to Lanyon’s own hoof, and he hops in circles for ages, muttering. Six very cross hmphs come from the path. “One more clomp,” warns Mrs Coilworth.',
  '“Tomorrow, please look down,” says {name}. “Can’t,” says Lanyon. “Collar.” That night he lies awake counting his catches: one feather, one sock, one snail, one kite. No thrush. And still no sleep.',
  'On Sunday, seven sticky dabs. It is the stickiest pole in the whole of Nettlehush Wood. The sun is setting pink and gold, and the thrush is perched on the very top branch. Lanyon creeps forward, chin high…',
  'One step, two steps, three… and he trips right over the sleeping snake. “HSSSSSSS!” says Mrs Coilworth, popping straight up like a spring from a jack-in-the-box. That’s seven hisses, one for every single day.',
  'Lanyon wibbles. Lanyon wobbles. The sticky pole swings down through the air and SPLAT! It sticks to his own woolly head, along with the feather, the sock, the snail and the kite. The catcher has caught himself!',
  'Stuck and bent right over, Lanyon looks down for the very first time. There are bluebells, spotty mushrooms, {name}, and one very cross snake. “Oh. Hello down there.” “I have been here ALL WEEK,” says Mrs Coilworth.',
  '{name} fetches a bucket of warm, soapy water. Splish, splosh! Lanyon comes unstuck, and his stiff collar goes soft and floppy at last. “I’m truly sorry I clomped on your nap,” he tells Mrs Coilworth, and he means it.',
  'Then {name} looks up into the tree and asks kindly, “Please, would you sing for Lanyon tonight?” “You only had to ask,” says the thrush, and she flies to his window, free as the evening breeze, and sings.',
  'Mrs Coilworth curls up on her warm stone. The snail tucks into its shell. The kite flaps off home. Lanyon lies in bed with his soft, floppy collar, just looking at the stars, not trying to catch a single one.',
  'The thrush sings seven soft notes, then six, then five… four, three, two… and one. Lanyon’s eyes slowly, slowly close. Goodnight, Lanyon. Goodnight, sleepy snake. Goodnight, little thrush. Goodnight, {name}.',
];

export default {
  id: 'lanyon-starchley-looks-up-all-week',
  title: 'Lanyon Starchley Looks Up All Week (Seven Sticky Dabs)',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'counting-days',
  touches: ['counting-along', 'grumpy-heart', 'slow-down'],
  source: { tale: 'The Fowler and the Viper', origin: 'Aesop’s Fables (Townsend no. 223)' },
  blurb:
    'A sleepless llama with a very stiff collar spends a whole week trying to catch a lullaby on a sticky pole, and never once looks down at the grumpy snake napping on the path. {name} does.',
  lesson:
    'If you try to trap someone else, you might get caught yourself, so look where you’re going.',
  artStyle:
    'Soft, dreamy chalk-pastel art on deep blue-grey paper, with smudgy edges, glowing dusk skies and gentle grain, in lavender, moss green, honey amber, rose pink and starlit navy, growing darker and quieter toward the end. Nettlehush Wood has a winding path with one warm, flat stone in it, a tall silver-barked tree, bluebells and spotty mushrooms. Lanyon Starchley is a tall, cream-woolled llama with long eyelashes and an enormous stiff white starched collar that pushes his chin straight up; after the ending the collar is soft and floppy. His pole is long and thin with a blob of golden honey-goo on the tip, and each day it carries more stuck things: a grey feather, a stripy sock, a delighted snail, a red kite. Mrs Coilworth is a small olive-green adder with a neat zigzag down her back and heavy, grumpy eyelids, always curled on the warm stone. The moonthrush is a tiny speckled thrush with a pale silver breast. Each day’s page shows a little tally of honey dabs on the pole and a growing row of “hmph” clouds over the stone.',
  scenes: [
    'Dusk in Nettlehush Wood: Lanyon the llama wide awake in bed, counting spoons; a tiny thrush singing in the tallest tree outside.',
    'Lanyon chin-up in his huge starched collar, dabbing golden honey-goo onto a long pole.',
    'The child at the garden fence asking about the pole; on the path, Mrs Coilworth the zigzag snake asleep on a warm flat stone.',
    'Monday: Lanyon clomping past the stone, chin in the air; a feather stuck to the pole; one small hmph cloud over the snake.',
    'Tuesday: a stripy sock stuck to the pole, a washing line twanging; the thrush flying off; two hmph clouds.',
    'Wednesday: a delighted snail riding on the pole; Mrs Coilworth now in the middle of the path; three hmph clouds.',
    'Thursday: a red kite stuck on the pole; the child pointing down at the snake; Lanyon pointing up at the sky; four hmph clouds.',
    'Friday: the child sitting quietly on a mossy stump while the thrush sings close by; Lanyon huffing in the background.',
    'Saturday: the pole stuck to Lanyon’s own hoof, Lanyon hopping in circles; six cross hmph clouds.',
    'Saturday night: Lanyon awake in bed with a feather, a sock, a snail and a kite lined up on the windowsill; the child waving goodnight.',
    'Sunday sunset: the stickiest pole yet, seven dabs; the thrush on the top branch; Lanyon creeping, chin high.',
    'Lanyon tripping over Mrs Coilworth, who springs up with a long HSSSSSSS.',
    'SPLAT: the pole stuck to Lanyon’s own woolly head, with the feather, sock, snail and kite all stuck on too.',
    'Lanyon bent over, nose to the ground, seeing bluebells, mushrooms, the child and a very cross snake for the first time.',
    'The child pouring warm soapy water; Lanyon unstuck, his collar gone soft and floppy; Lanyon apologising to the snake.',
    'The child looking up and asking politely; the thrush flying freely to Lanyon’s window to sing.',
    'Night: the snake curled on her stone, the snail tucked in its shell, the kite flapping home, Lanyon in bed gazing at stars.',
    'Deep night: seven tiny glowing music notes fading one by one over the sleeping wood; Lanyon asleep.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'How should {name} pass the sleeping snake: tiptoe, or whisper “Sweet dreams”?',
      options: [
        { icon: '🦶', label: 'Tiptoe past', line: '{name} tiptoes past the stone.' },
        { icon: '🤫', label: 'Whisper sweet dreams', line: '“Sweet dreams,” whispers {name}.' },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} thank the thrush for the song: a quiet clap, or a little bow?',
      options: [
        { icon: '👏', label: 'A quiet clap', line: '{name} claps very softly.' },
        { icon: '🙇', label: 'A little bow', line: '{name} gives a little bow.' },
      ],
    },
  ],
} satisfies StarterStory;
