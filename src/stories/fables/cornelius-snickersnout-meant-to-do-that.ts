import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Grapes up high, {name}!',
  'One stool. PING!',
  '“Need a hand?” “No!”',
  'Two springs. PING!',
  'Three balloons. PING!',
  'Splash! “No!”',
  'Four ladders. PING!',
  'Five spoons. PING!',
  '“Sour anyway.”',
  'Six ducks. PING!',
  '“SOUR! Hmph.”',
  'Huff. PING! Seven.',
  'Really sour?',
  '“I wanted them.”',
  'Long neck. Got them!',
  'Sweet! Yum.',
  'One, two… yawn.',
  'Goodnight, Cornelius.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'High on the wall grow glowing grapes. Cornelius the fox wants them!',
  'Monday: ONE stool. He stretches. PING! A button pops. Flop!',
  'Velma the moose walks by. “Need a hand?” “No, thank you!”',
  'Tuesday: TWO springy boots. Boing! PING! Into the compost.',
  'Wednesday: THREE balloons. Up he floats… PING! Into the pond.',
  '“Need a hand?” asks Velma. “No! I’m having a bath.”',
  'Thursday: FOUR ladders, wobbly as noodles. PING! Into the hay.',
  'Friday: FIVE spoons tied together. So close! PING! Droop.',
  '“Those grapes are sour anyway,” sniffs Cornelius. {name} looks up.',
  'Saturday: SIX rubber ducks on a seesaw. BOING! PING!',
  '“Sour! Green! Yucky! I never wanted them,” grumbles Cornelius.',
  'Sunday: Cornelius huffs so hard. PING! That makes seven buttons.',
  '“Cornelius, do you really think they’re sour?” asks {name}.',
  '“No,” Cornelius whispers. “I wanted them. I couldn’t reach.”',
  'Velma stretches her long neck and picks them. Easy!',
  'The grapes are sweet. “Not sour at all,” says Cornelius.',
  '{name} counts the buttons back on. One, two… seven. Yawn.',
  'Cornelius snores. Ping! One button pops. Goodnight, Cornelius.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Owlspire Hill, purple grapes glow high on the old wall. Cornelius the fox pats his round tummy. “{name}, I shall have them!”',
  'Monday: ONE wobbly stool. Cornelius stretches up, up… PING! A waistcoat button flies off. Flop! “I meant to do that.”',
  'That evening, Velma the moose clops by with socks drying on her antlers. “Need a hand, Cornelius?” “Certainly not!”',
  'Tuesday: TWO springy boots. Boing! Boing! PING! Another button. Cornelius bounces into the compost heap. “I meant to do that.”',
  'Wednesday: THREE balloons tied to his belt. Up he floats… PING! A button pops, a balloon slips, and SPLASH! The duck pond.',
  'Dripping, he squelches home. “Need a hand?” asks Velma. “No, thank you,” says Cornelius. “I was just having a bath.”',
  'Thursday: FOUR ladders tied together, wobbling like noodles. PING! Button number four. Cornelius tumbles softly into the hay cart.',
  'Friday: a grabber made of FIVE wooden spoons. It reaches! It touches a grape! PING! The spoons droop. So close!',
  'Cornelius sniffs. “Those grapes are probably sour anyway.” {name} looks up at them glowing. “They look sweet to me.” “Sour glow.”',
  'Saturday: the Grape-o-Matic! A seesaw and SIX rubber ducks. BOING! Ducks fly, Cornelius flies… PING! He lands on Velma’s antlers.',
  'That night he grumbles, “Sour! Green! Yucky! I never wanted them.” But his pillow has grapes on it. So do his slippers.',
  'Sunday: no machine. Cornelius sits with his arms folded and huffs so hard that PING! Button seven. {name} counts the jar: seven.',
  '“Seven days, seven tries, seven buttons,” says {name}. “Cornelius, do you really, truly think those grapes are sour?”',
  'His wart wobbles. His lip wobbles. “No,” he says quietly. “They looked lovely. I wanted them, I couldn’t reach, and I felt silly.”',
  'Velma stretches her long neck and plucks the whole bunch. “You only had to say so. They’re my grapes. I asked every day!”',
  'At the Moon Supper the grapes are sweet and fizzy. “Not sour,” says Cornelius, purple to the ears. “Not one bit.”',
  'Velma sews while {name} counts the buttons back on. One, two, three… seven. Cornelius yawns. “Tomorrow I’ll invent saying yes please.”',
  'Under the two moons, Cornelius snores softly. Ping! One button pops, very gently. {name} catches it. Goodnight, Cornelius.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Owlspire Hill, round purple moongrapes glow high on the old observatory wall. Cornelius Snickersnout, inventor fox, pats his round tummy and his seven brass buttons. “{name}, I shall have them by bedtime!”',
  'Monday: ONE wobbly stool. Cornelius climbs on and stretches up, up, up… PING! His bottom waistcoat button shoots off. Flop! He lands in the daisies. “I meant to do that.”',
  'That evening, Velma Antlerby the moose clops past with her socks drying on her antlers. “Need a hand, Cornelius?” He brushes off the daisies. “Certainly not. The grapes are just resting.”',
  'Tuesday: TWO springy boots, made from his bed. Boing! Boing! BOING! PING! Another button flies. Cornelius bounces sideways into the compost heap. A potato peel lands on his wart. “I meant to do that.”',
  'Wednesday: THREE balloons tied to his belt. Up, up he floats, nearly to the grapes… PING! A button pops, a balloon string slips, and SPLASH! Right into the duck pond. The ducks look unimpressed.',
  'Dripping, he squelches home. Velma looks up from her knitting. “Need a hand, Cornelius?” “No, thank you,” he says, with a lily pad on his head. “I was simply having a bath.”',
  'Thursday: FOUR ladders, tied together with string. They wobble like noodles. They wiggle like jelly. PING! Button number four. Cornelius tumbles slowly into the hay cart and sneezes. “I meant to do that.”',
  'Friday: the Grape-Grabber, made of FIVE wooden spoons tied end to end. It reaches! It wobbles! It touches a grape! PING! Button five, and the spoons droop like wet spaghetti. So close!',
  'Cornelius sniffs and turns his nose up. “Those grapes are probably sour anyway.” {name} looks up at them, glowing like little lanterns. “They look sweet to me.” “That,” says Cornelius, “is a sour glow.”',
  'Saturday: the biggest plan of all, the Grape-o-Matic! A seesaw and SIX rubber ducks. Cornelius jumps on the end. BOING! Ducks fly, Cornelius flies… PING! He lands on Velma’s antlers, between two socks.',
  'That night he grumbles, “Sour! Green! Yucky! Mouldy, probably! I never even wanted them.” But his pillow has grapes on it. His slippers have grapes on them. His calendar says “GRAPES!!!” on every day.',
  'Sunday: no machine at all. Cornelius sits against the wall with his arms folded. He huffs so hard that PING! Button seven flies off. {name} drops it into the jar and counts: seven buttons.',
  '“Seven days, seven tries, seven buttons,” says {name} gently, shaking the jar. “Cornelius, do you really, truly think those grapes are sour?” Cornelius opens his mouth to say “I meant to do that.” Nothing comes out.',
  'His wart wobbles. His lip wobbles. “No,” he says, very quietly. “They looked lovely. I wanted them SO much, and I couldn’t reach, and I felt silly. So I said sour.” It is the truest thing he has said all week.',
  'Velma stretches her long neck and plucks the whole bunch, easy as anything. “Well, why didn’t you say so? They’re my grapes. I grew them for the Moon Supper. I asked if you needed a hand every single day!”',
  'At the Moon Supper, under two round moons, everyone tastes the grapes. They are sweet and cool and a tiny bit fizzy. “Not sour,” says Cornelius, purple to the ears. “Not one single bit.”',
  'Velma sews the buttons back on, and {name} counts them out of the jar. One, two, three, four, five, six… seven. Cornelius yawns a big yawn. “Tomorrow I shall invent a machine for saying yes please.”',
  '“That’s just called saying yes please,” says Velma softly. But Cornelius is already asleep, snoring under the two moons, full of grapes. Ping! One button pops, very gently. {name} catches it. Goodnight, Cornelius.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Owlspire Hill, round purple moongrapes glow high on the old observatory wall. Cornelius Snickersnout, inventor fox, pats his round tummy, polishes his seven brass buttons and squints up. “{name}, I shall have those grapes by bedtime!”',
  'Monday: ONE wobbly stool. Cornelius climbs on and stretches up, up, up, tummy first… PING! His bottom waistcoat button shoots off like a pea. Flop! He lands in the daisies. “I meant to do that.”',
  'That evening, Velma Antlerby the moose clops past with her socks drying on her antlers. “Need a hand, Cornelius?” He brushes off the daisies with great dignity. “Certainly not. The grapes are simply resting.”',
  'Tuesday: TWO springy boots, made from the springs of his own bed. Boing! Boing! BOING! PING! Another button flies. Cornelius bounces sideways into the compost heap. A potato peel lands on his wart. “I meant to do that.”',
  'Wednesday: THREE balloons tied to his belt. Up, up he floats, nearly touching the grapes… PING! A button pops, a balloon string slips, and SPLASH! Right into the duck pond. The ducks look deeply unimpressed.',
  'Dripping, he squelches home past Velma’s gate. She looks up from her knitting. “Need a hand, Cornelius?” “No, thank you,” he says, with a lily pad sitting on his head. “I was simply having a bath.”',
  'Thursday: FOUR ladders, tied together with string and hope. They wobble like noodles. They wiggle like jelly. PING! Button number four. Cornelius tumbles slowly backwards into the hay cart and sneezes. “I meant to do that.”',
  'Friday: the Grape-Grabber, made of FIVE wooden spoons tied end to end. It reaches! It wobbles! It touches a grape! PING! Button number five, and the spoons droop like wet spaghetti. So close! So very close!',
  'Cornelius sniffs and turns his nose up high. “Those grapes are probably sour anyway.” {name} looks up at them, glowing like little purple lanterns. “They look sweet to me.” “That,” says Cornelius, “is a sour sort of glow.”',
  'Saturday: the biggest plan of all, the Grape-o-Matic! A seesaw, a bucket and SIX rubber ducks. Cornelius jumps hard on the end. BOING! Ducks fly, Cornelius flies… PING! He lands on Velma’s antlers, between two socks.',
  'That night he grumbles, “Sour! Green! Yucky! Mouldy, probably! I never even wanted them.” But his pillow has grapes printed on it. His slippers have grapes on the toes. His calendar says “GRAPES!!!” on every single day.',
  'Sunday: no machine at all. Cornelius sits against the wall with his arms folded and his ears flat. He huffs so hard that PING! Button seven flies off by itself. {name} drops it into the jar and counts: seven buttons.',
  '“Seven days, seven tries, seven buttons,” says {name} gently, shaking the jar so it rattles. “Cornelius, do you really, truly think those grapes are sour?” Cornelius opens his mouth to say “I meant to do that.” Nothing comes out.',
  'His wart wobbles. His lip wobbles. “No,” he says, very quietly. “They looked lovely. I wanted them SO much, and I couldn’t reach them, and I felt silly. So I said sour.” It is the truest thing he has said all week.',
  'Velma stretches her long neck and plucks the whole bunch, easy as picking a daisy. “Well, why didn’t you just say so? They’re MY grapes. I grew them for the Moon Supper. I asked if you needed a hand every single day!”',
  'At the Moon Supper, under two round moons, everyone tastes the grapes. They are sweet and cool and just a tiny bit fizzy, like starlight. “Not sour,” says Cornelius, purple all the way to the ears. “Not one single bit.”',
  'Velma sews the buttons back on with a long needle, and {name} counts them out of the jar. One, two, three, four, five, six… seven. Cornelius yawns an enormous yawn. “Tomorrow I shall invent a machine for saying yes please.”',
  '“That’s just called saying yes please,” says Velma softly. But Cornelius is already fast asleep, snoring under the two moons, full of grapes and very content. Ping! One button pops, ever so gently. {name} catches it. Goodnight, Cornelius.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Owlspire Hill, round purple moongrapes glow high on the old observatory wall, far above anybody’s reach. Cornelius Snickersnout, inventor fox, pats his round tummy, polishes his seven brass buttons and squints up. “{name}, I shall have those grapes by bedtime!”',
  'Monday: ONE wobbly stool. Cornelius climbs on and stretches up, up, up, tummy first, tail quivering… PING! His bottom waistcoat button shoots off like a pea from a peashooter. Flop! He lands in the daisies. “I meant to do that.”',
  'That evening, Velma Antlerby the moose clops past with her socks and a nightie drying on her antlers. “Need a hand, Cornelius?” He brushes off the daisies with tremendous dignity. “Certainly not. The grapes are simply resting.”',
  'Tuesday: TWO springy boots, made from the springs of his very own bed. Boing! Boing! BOING! PING! Another button flies. Cornelius bounces sideways, right into the compost heap. A potato peel lands neatly on his wart. “I meant to do that.”',
  'Wednesday: THREE balloons tied to his belt. Up, up he floats, his toes dangling, nearly touching the grapes… PING! A button pops, a balloon string slips, and SPLASH! Right into the duck pond. The ducks look deeply, deeply unimpressed.',
  'Dripping, he squelches home past Velma’s gate, leaving puddles. She looks up from her knitting. “Need a hand, Cornelius?” “No, thank you,” he says, with a lily pad sitting on his head like a little green hat. “I was simply having a bath.”',
  'Thursday: FOUR ladders, tied together with string, sticky tape and hope. They wobble like noodles. They wiggle like jelly at a party. PING! Button number four. Cornelius tumbles slowly backwards into the hay cart and sneezes twice. “I meant to do that.”',
  'Friday: the Grape-Grabber, made of FIVE wooden spoons tied end to end with a clothes hook on the tip. It reaches! It wobbles! It actually touches a grape! PING! Button number five, and the spoons droop like wet spaghetti. So close! So very close!',
  'Cornelius sniffs loudly and turns his nose up high. “Those grapes are probably sour anyway.” {name} looks up at them, glowing like little purple lanterns in the dusk. “They look sweet to me.” “That,” says Cornelius, “is a sour sort of glow. Obviously.”',
  'Saturday: the biggest, grandest plan of all, the Grape-o-Matic! A seesaw, a bucket, a bell and SIX rubber ducks. Cornelius takes a run-up and jumps hard on the end. BOING! Ducks fly, Cornelius flies… PING! He lands on Velma’s antlers, between two socks.',
  'That night he grumbles to the ceiling, “Sour! Green! Yucky! Mouldy, probably! I never even wanted them.” But his pillow has grapes printed on it. His slippers have grapes on the toes. And his calendar says “GRAPES!!!” on every single day.',
  'Sunday: no machine at all. Cornelius sits against the wall with his arms folded and his ears flat, glaring at nothing. He huffs so hard that PING! Button seven flies off all by itself. {name} drops it into the jar and counts: seven buttons.',
  '“Seven days, seven tries, seven buttons,” says {name} gently, shaking the jar so it rattles like rain. “Cornelius, do you really, truly think those grapes are sour?” Cornelius opens his mouth to say “I meant to do that.” For once, nothing comes out.',
  'His wart wobbles. His lip wobbles. “No,” he says, very quietly. “They looked lovely. I wanted them SO much, and I couldn’t reach them, and everybody saw, and I felt silly. So I said sour.” It is the truest thing he has said all week.',
  'Velma stretches her long, long neck and plucks the whole bunch, easy as picking a daisy. “Well, why didn’t you just say so? They’re MY grapes. I grew them for the Moon Supper. I asked if you needed a hand every single day!”',
  'At the Moon Supper, under two round moons, everyone sits on cushions and tastes the grapes. They are sweet and cool and just a tiny bit fizzy, like swallowing starlight. “Not sour,” says Cornelius, purple all the way to the ears. “Not one single bit.”',
  'Velma sews the buttons back on with a long needle, and {name} counts them out of the jar, slowly. One, two, three, four, five, six… seven. Cornelius yawns an enormous, whiskery yawn. “Tomorrow I shall invent a machine for saying yes please.”',
  '“That’s just called saying yes please,” says Velma softly. But Cornelius is already fast asleep, curled up and snoring under the two moons, full of grapes and very content. Ping! One button pops, ever so gently. {name} catches it. Goodnight, Cornelius.',
];

export default {
  id: 'cornelius-snickersnout-meant-to-do-that',
  title: 'Cornelius Snickersnout Meant to Do That (PING!)',
  mood: 'bedtime',
  genre: 'fablesTruth',
  voice: 'counting-days',
  touches: ['counting-along', 'grumpy-heart', 'pile-up'],
  source: { tale: 'The Fox and the Grapes', origin: "Aesop's Fables (Townsend no. 196)" },
  blurb:
    'Seven days, seven ever-sillier grape-grabbing machines, and seven waistcoat buttons pinging off one by one, while a very tall moose keeps asking “Need a hand?” {name} counts the buttons in a jar and asks the one question Cornelius has been dodging all week.',
  lesson:
    'Pretending you didn’t want something doesn’t help. It’s braver to say “I wanted it,” and then you can ask for help.',
  artStyle:
    'Layered cut-paper collage with textured, hand-painted papers and soft pastel shading, getting darker, bluer and dreamier page by page from a bright Monday morning to a deep, starry Sunday night. Owlspire Hill is a grassy hill topped by an old domed observatory with a crumbly stone wall; a vine of round, plum-purple moongrapes glows high up on it with a soft halo, always out of reach. Two round pale moons rise each evening. Palette of plum, sage green, honey gold, dusk blue and cream. Cornelius Snickersnout is an elderly, sly-looking but lovable red fox with a grey-tipped muzzle, a round wart on the end of his nose, a big round pot belly, and a too-snug mustard-yellow waistcoat with seven brass buttons; on each page one fewer button is left, and the popped one is drawn mid-flight with a little PING star. Velma Antlerby is an enormously tall, calm brown moose with huge flat antlers always hung with drying laundry (socks, a nightie, a tea towel), round knitting in her hooves, and a long, kind face. The child is Cornelius’s assistant, carrying a toolbox and a glass jar that fills up with buttons, one more each day, so the count is easy to see. Each day’s machine has its number of parts clearly countable (one stool, two springs, three balloons, four ladders, five spoons, six rubber ducks). Nobody is ever hurt: every fall lands somewhere soft.',
  scenes: [
    'Monday morning on Owlspire Hill: the observatory wall with glowing moongrapes high up; Cornelius in his snug waistcoat with seven buttons, pointing up; the child holding a toolbox and an empty jar.',
    'One wobbly stool; Cornelius stretching tummy first; his bottom button pinging off with a star; Cornelius flopping into daisies. Jar: one button.',
    'Dusk: Velma the moose clopping by with socks drying on her antlers, offering a hoof; Cornelius brushing daisies off his waistcoat, nose in the air.',
    'Tuesday: Cornelius on two bedspring boots, mid-boing; a button flying; Cornelius landing in a compost heap with a potato peel on his wart. Jar: two.',
    'Wednesday: three balloons lifting Cornelius toward the grapes; a button pinging and one balloon floating away; a big splash in the duck pond and three unimpressed ducks.',
    'Evening at Velma’s gate: Velma knitting; dripping Cornelius with a lily pad on his head, puddles behind him. Jar: three.',
    'Thursday: four ladders tied with string, wobbling like noodles; Cornelius toppling gently into a hay cart, sneezing. Jar: four.',
    'Friday: a five-spoon Grape-Grabber just touching one grape, then drooping like spaghetti; a button pinging. Jar: five.',
    'Cornelius with his nose turned up, arms folded, saying the grapes are sour; the child looking up at the grapes glowing like lanterns in the dusk.',
    'Saturday: the Grape-o-Matic seesaw launching six rubber ducks and Cornelius into the air; Cornelius landing between two socks on Velma’s antlers. Jar: six.',
    'Night in Cornelius’s den: Cornelius grumbling in bed; the joke is everywhere: grape pillow, grape slippers, a calendar with GRAPES!!! on every day.',
    'Sunday: Cornelius sitting against the wall, arms folded, ears flat, his last button pinging off by itself; the child dropping it in the jar. Jar: seven.',
    'The child holding up the rattling jar of seven buttons; Cornelius with his mouth open but no words, his waistcoat flapping open.',
    'Close-up of Cornelius, wart and lip wobbling, telling the truth quietly; the child sitting beside him.',
    'Velma stretching her long neck and plucking the whole glowing bunch with ease; Cornelius staring, the child laughing.',
    'The Moon Supper on cushions under two moons: Velma, Cornelius and the child eating grapes; Cornelius purple to the ears with grape juice.',
    'Velma sewing buttons back on Cornelius’s waistcoat while the child counts them out of the jar; Cornelius mid-yawn.',
    'Deep starry night: Cornelius asleep and snoring under the two moons, one button pinging off softly; the child catching it; Velma tucking her knitting away.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 9,
      ask: 'Saturday needs the biggest machine yet. What should {name} hand Cornelius: the hammer or the glue?',
      options: [
        {
          icon: '🔨',
          label: 'The hammer',
          line: '{name} hands over the hammer. Bang, bang, bang, all morning long.',
        },
        {
          icon: '🧴',
          label: 'The glue',
          line: '{name} hands over the glue. Squelch, squelch, all morning long.',
        },
      ],
    },
    {
      afterPage: 15,
      ask: 'It’s time for the Moon Supper! What should {name} bring to share: crunchy crackers or a pot of honey?',
      options: [
        {
          icon: '🍘',
          label: 'Crunchy crackers',
          line: '{name} brings a plate of crunchy crackers to share.',
        },
        {
          icon: '🍯',
          label: 'A pot of honey',
          line: '{name} brings a little pot of honey to share.',
        },
      ],
    },
  ],
} satisfies StarterStory;
