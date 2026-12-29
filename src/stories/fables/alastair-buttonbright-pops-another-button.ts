import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, {name}. Moon!',
  'Buttonbright Puddle!',
  'One… two… three…',
  'POP! Lost count.',
  'POP! Oh dear.',
  'A stone lion.',
  'Proof! POP! POP!',
  'Who carved it?',
  'Look! Chalk!',
  'The lion wins!',
  'No buttons left.',
  '{name} draws. Together!',
  'The truest one.',
  'One… two… three…',
  'Ten… eleven…',
  'Twelve. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is on a hill at night, under a big moon. A tall man is here. He’s shining the twelve gold buttons on his coat.',
  'His name is Alastair Buttonbright. He thinks he’s so great that he names everything after himself. “That’s Buttonbright Hill! That’s Buttonbright Puddle!”',
  'His friend Sabine is here too. She’s an old lion. She’s trying to count all the stars. “One… two… three…”',
  '“People are the strongest!” says Alastair. He puffs out his chest. It gets so big that a button flies off his coat! POP! “Oh,” says Sabine. “Now I have to start counting again.”',
  '“Lions are strong too,” says Sabine. “Not like people!” says Alastair. POP! Another button! They walk up the hill, and {name} holds the light.',
  'At the top, there’s a big statue. It’s made of stone. It shows a man and a lion. They had a fight, and the man won.',
  '“Look!” says Alastair. “A man beat a lion! So people are stronger!” He puffs out his chest again. POP! POP!',
  '“Who made this statue?” asks Sabine. {name} reads the little sign. It says that a man named Buttonbright made it.',
  '“A man made it, so the man wins,” says Sabine. “What if a lion made it? Then the lion would win!” {name} sees something on the ground. It’s chalk!',
  'Sabine takes the chalk. She draws a lion who wins and a man who falls in a puddle. “That’s not fair!” says Alastair. “Your statue isn’t fair either,” says Sabine.',
  'Alastair thinks about it. He has no more buttons left to pop. “Oh,” he says. “A picture just shows what one person thinks.”',
  'Now {name} draws a picture. The man and the lion work together in this one! They pull the moon up into the sky with a rope.',
  'Alastair laughs, and Sabine purrs. “I like that one best,” she says. “It’s fair to both of us.”',
  '“Can I count the stars now?” asks Sabine. “Yes,” says Alastair. “I’ll be very quiet.” “One… two… three…”',
  'The gold buttons are all over the grass. They shine like little stars. Sabine counts slower and slower. “Ten… eleven…”',
  '“Twelve,” says Sabine, and she yawns. Goodnight, {name}. Sleep tight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here you are, {name}, on Hushmoor Hill under a silver moon. A tall man is polishing twelve brass buttons.',
  'He is Alastair Buttonbright. He thinks he’s so wonderful that he names everything after himself. “Buttonbright Bush! Buttonbright Puddle!” The puddle doesn’t mind.',
  'Beside him is an old lioness with dandelion fluff in her mane. Sabine is counting stars. “One… two… three…”',
  '“People are the strongest!” says Alastair. He puffs out his chest so far that a button can’t hold on. POP! Off it flies. “Oh,” says Sabine. “I lost count. I’ll start again.”',
  '“Lions are strong too,” says Sabine. “Not as strong as people!” says Alastair. POP! Up the hill they walk, boasting, and you walk between them with the lantern.',
  'At the top of the hill stands a statue of a man and a lion. They had a contest, and the stone man won. The stone lion lies flat on his nose.',
  '“Proof!” cries Alastair. “A person beat a lion!” He puffs out his chest. POP! POP! Two more buttons fly.',
  'Sabine looks for a long time. “Who carved it?” You read the little sign: “Carved by a Buttonbright.”',
  '“A man carved it, so the man wins,” says Sabine. “If a lion had carved it, the lion would be winning.” Then something glimmers by your foot. Chalk!',
  'Sabine takes the chalk and draws a lion winning, and a man flat in a puddle. “That’s not fair!” says Alastair. “No,” says Sabine. “And neither is your statue.”',
  'Alastair has no buttons left to pop. He thinks for a while. “I suppose,” he says, “a picture shows the side of whoever made it.”',
  'Then you draw, {name}: the man and the lion side by side, pulling the moon up together. And you, on the end.',
  'Alastair laughs a real laugh. Sabine purrs. “Nobody has to lose in that one,” she says. “It is the truest picture of all.”',
  '“Now may I count the stars?” asks Sabine. “I’ll be quiet as a moth,” says Alastair. “One… two… three…”',
  'The lost buttons twinkle like fallen stars. Your lantern burns low. Sabine counts slower and softer. “Nine… ten… eleven…”',
  '“Twelve,” yawns Sabine. Tomorrow, {name}, you will tell this story your own way. Tonight, there is only the moon. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here you are, {name}, on Hushmoor Hill, with the moon hung low and silver. On the path stands a tall man, polishing twelve brass buttons.',
  'He is Alastair Buttonbright, and he names everything after himself. “Buttonbright Bush,” he says. “Buttonbright Pebble. Buttonbright Puddle.” The puddle doesn’t mind at all.',
  'Beside him pads an old, soft lioness with dandelion fluff in her mane. This is Sabine Duskmantle. She is counting the stars. “One… two… three…”',
  '“People are the strongest in the world!” says Alastair. He puffs out his chest. POP! A brass button flies into the heather. Sabine blinks. “Oh. I’ve lost count.”',
  '“Lions are strong too,” says Sabine. So up the hill they walk, boasting. POP! goes a button. “One… two…” POP! “Oh.” You walk between them, holding the light.',
  'At the top is the Moon Garden, and a statue, pale as milk. A stone man pulls a rope. A stone lion lies flat on his nose. Tug-of-war.',
  '“Proof!” cries Alastair. “A person beat a lion, fair and square!” He puffs out his chest even more. POP! POP! Two buttons spin off like tiny shooting stars.',
  'Sabine looks at the statue for a long, quiet time. “Who carved it?” You brush the moss from a little plaque and read: “Carved by a Buttonbright.”',
  '“Ah,” says Sabine. “If a lion had carved it, the lion would be winning.” Alastair opens his mouth and shuts it. Then something glimmers by your foot. Chalk!',
  'Sabine draws on the path: a lion pulling the rope, and a man flat on his nose in a puddle. “Not fair!” says Alastair. “No,” says Sabine. “Neither is yours.”',
  'Alastair is very quiet. Not one button is left on his coat. “I suppose,” he says slowly, “a picture only shows the side of whoever made it.”',
  'Then you draw a picture, {name}: the man and the lion side by side, pulling the round moon up over the hill together. And you, on the end.',
  'Alastair laughs, a real laugh, not a puffed-up one. Sabine purrs, and dandelion fluff floats away. “That one,” she says, “is the truest picture of all.”',
  '“Now,” says Sabine, “may I count the stars?” “I’ll be quiet as a moth,” says Alastair, and he lies in the cool grass beside you. “One… two… three…”',
  'The lost buttons twinkle in the heather like fallen stars, so Alastair counts those, in a whisper. Your lantern burns low. “Nine… ten… eleven…”',
  '“Twelve,” yawns Sabine, and closes her golden eyes. Tomorrow, {name}, you will tell this story your own way, with room for everyone. Tonight, there is only the moon. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here you are, {name}, on Hushmoor Hill, with the moon hung low like a silver lantern. And here on the path is a tall man, polishing twelve brass buttons.',
  'His name is Alastair Buttonbright, and he names everything after himself. “Buttonbright Bush,” he says. “Buttonbright Pebble. Buttonbright Puddle.” The puddle does not seem to mind.',
  'Beside him pads an old, soft lioness with dandelion fluff all through her mane. This is Sabine Duskmantle. She is counting the stars, slowly, like steps up to bed. “One… two… three…”',
  '“People are the strongest creatures in the world!” says Alastair. He puffs out his chest so far that POP! A brass button flies into the heather. Sabine blinks. “Oh. I’ve lost count.”',
  '“Lions are rather strong too,” says Sabine. So up the hill they walk, side by side, boasting. POP! goes a button. “One… two…” says Sabine. POP! “Oh.” And you walk between them, holding the light.',
  'At the top is the Moon Garden, and in the middle stands a statue, pale as milk. A stone man pulls a rope. A stone lion lies flat on his nose. Tug-of-war.',
  '“There!” cries Alastair. “Proof! A person beat a lion, fair and square!” He puffs out his chest even further. POP! POP! Two more buttons spin off into the dark like tiny shooting stars.',
  'Sabine looks at the statue for a long, quiet time. “Who carved it?” she asks. You brush the moss from a little plaque and read it out loud: “Carved by a Buttonbright.”',
  '“Ah,” says Sabine gently. “If a lion had carved it, the lion would be winning.” Alastair opens his mouth and shuts it again. Then, by your foot, something glimmers in the grass. Chalk!',
  'Sabine draws on the path with her big paw: a lion pulling the rope, and a man flat on his nose in a puddle. “That’s not fair!” says Alastair. “No,” says Sabine. “Neither is yours.”',
  'Alastair is very quiet. There is not a single button left on his coat. “I suppose,” he says slowly, “a picture only shows the side of whoever made it.”',
  'Then you take the chalk, {name}, and draw a third picture: the man and the lion side by side, pulling the round moon up over the hill. And you, on the end.',
  'Alastair laughs, a real laugh, not a puffed-up one. Sabine purrs so deeply that dandelion fluff floats from her mane. “That one,” she says, “is the truest picture of all.”',
  '“Now,” says Sabine, “may I please count the stars?” “I’ll be as quiet as a moth,” says Alastair, and he lies down in the cool grass beside you. “One… two… three…”',
  'The lost buttons twinkle in the heather like little fallen stars, so Alastair counts those, in a whisper. Your lantern burns low. Sabine’s voice grows slower and softer. “Nine… ten… eleven…”',
  '“Twelve,” yawns Sabine, and closes her golden eyes. Tomorrow, {name}, you will tell this story your own way, with room in it for everyone. But tonight, there is only the moon. Goodnight.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Here you are, {name}, on Hushmoor Hill, with the moon hung low like a silver lantern and your own small lantern swinging. And here on the path is a tall man, polishing twelve brass buttons.',
  'His name is Alastair Buttonbright, and he names everything after himself. “Buttonbright Bush,” he says. “Buttonbright Pebble. Buttonbright Puddle.” The puddle does not seem to mind. You hold up your lantern so he can see.',
  'Beside him pads a lioness, old and soft, with dandelion fluff caught all through her mane. This is Sabine Duskmantle. She is counting the stars, slowly, the way you count the steps up to bed. “One… two… three…”',
  '“People are the strongest creatures in the whole world!” says Alastair, and he puffs out his chest so far that POP! A brass button flies off into the heather. Sabine blinks. “Oh. I’ve lost count.”',
  '“Lions are rather strong too,” says Sabine. So up the hill they walk, side by side, boasting. POP! goes a button. “One… two…” says Sabine. POP! “Oh.” And you walk between them, holding the light.',
  'At the top of the hill is the Moon Garden, and in the middle stands a statue, pale as milk. A stone man pulls a rope. A stone lion lies flat on his nose, over the line. Tug-of-war.',
  '“There!” cries Alastair. “Proof! A person beat a lion, fair and square!” He puffs out his chest even further. POP! POP! Two more buttons go spinning off into the dark like tiny shooting stars.',
  'Sabine looks at the statue for a long, quiet time. “Who carved it?” she asks. You kneel and brush the moss from a little plaque, and you read it out loud: “Carved by a Buttonbright.”',
  '“Ah,” says Sabine gently. “If a lion had carved it, I think the lion would be winning.” Alastair opens his mouth and shuts it again. Then, in the grass by your foot, something glimmers. Chalk!',
  'Sabine takes the chalk in her paw and draws on the path: a lion pulling the rope, and a man flat on his nose in a puddle. “That’s not fair!” says Alastair. “No,” says Sabine. “Neither is yours.”',
  'Alastair is very quiet. He looks down at his coat. There is not a single button left on it. “I suppose,” he says slowly, “a picture only shows the side of whoever made it.”',
  'Then you take the chalk, {name}, and you draw a third picture: the man and the lion, both on the same side of the rope, pulling together, pulling the round moon up over the hill. And you, on the end.',
  'Alastair laughs, a real laugh, not a puffed-up one. Sabine purrs so deeply that the dandelion fluff floats from her mane. “That one,” she says, “is the truest picture of all.” And it is.',
  '“Now,” says Sabine, “may I please count the stars?” “I’ll be as quiet as a moth,” says Alastair, and he lies down in the cool grass beside you. “One… two… three…”',
  'The lost buttons twinkle in the heather like little fallen stars, so Alastair counts those, in a whisper. Your lantern burns low. Sabine’s voice grows slower and softer and warmer. “Nine… ten… eleven…”',
  '“Twelve,” yawns Sabine, and closes her golden eyes. Tomorrow, {name}, you will tell this story your own way, and there will be room in it for everyone. But tonight there is only the moon. Goodnight.',
];

export default {
  id: 'alastair-buttonbright-pops-another-button',
  title: 'Alastair Buttonbright Pops Another Button',
  mood: 'bedtime',
  genre: 'fablesTruth',
  voice: 'tender-lyrical',
  touches: ['you-can-be', 'draw-your-way'],
  source: { tale: 'The Man and the Lion', origin: "Aesop's Fables (Townsend no. 25)" },
  blurb:
    'Alastair Buttonbright names everything after himself, and every boast pops a button off his coat. When he finds a statue that “proves” people beat lions, an old star-counting lioness asks who carved it, and {name} draws a better picture.',
  lesson:
    'A story can look very different depending on who tells it, so make room for everyone’s side.',
  artStyle:
    'Soft, velvety pastel on deep blue paper, with moonlight rubbed in pale silver and lantern light in warm honey yellow. Palette: midnight blue, heather purple, milk white, brass gold and a gentle moss green. Hushmoor Hill is a round, heathery hill with a winding path; at the top is the Moon Garden, a ring of low hedges around a pale stone statue of a man pulling a rope and a stone lion flat on his nose over a line, with a small mossy plaque. Alastair Buttonbright is a tall, thin man with a long nose, rosy cheeks, a neat grey moustache and a long bottle-green coat with twelve round brass buttons; each page shows fewer buttons until there are none, and the lost buttons glint in the heather like fallen stars. Sabine Duskmantle is a big, old, soft-eyed lioness, pale gold with a grey chin, her mane full of white dandelion fluff, with golden eyes. The child carries a small round paper lantern. Gentle and dreamy, nothing scary.',
  scenes: [
    'Hushmoor Hill at night under a low silver moon; the child with a paper lantern meets a tall man polishing brass buttons on the path.',
    'Alastair pointing his finger at a bush, a pebble and a puddle, naming them; the puddle reflects the moon, unbothered.',
    'Sabine the old lioness padding beside him, dandelion fluff in her mane, gazing up and counting stars.',
    'Alastair puffing his chest; one brass button popping off and flying into the heather; Sabine blinking, having lost count.',
    'Man and lioness walking uphill side by side, both boasting, a button mid-air; the child between them holding the lantern.',
    'The Moon Garden: a pale stone statue of a man pulling a rope and a stone lion flat on his nose over a line.',
    'Alastair pointing triumphantly at the statue, two buttons spinning off like tiny shooting stars.',
    'The child kneeling to brush moss from the plaque: CARVED BY A BUTTONBRIGHT; Sabine looking long and quiet.',
    'Sabine speaking gently; Alastair with his mouth open; a stick of chalk glimmering in the grass by the child’s foot.',
    'A chalk drawing on the path: a lion pulling, a man flat on his nose in a puddle; Alastair outraged, Sabine calm.',
    'Alastair looking down at his coat with not a single button left, the coat flapping open.',
    'The child’s chalk drawing: man and lion side by side pulling the moon up over the hill, a small child on the end of the rope.',
    'Alastair laughing for real; Sabine purring, dandelion fluff floating up like little stars.',
    'Everyone lying in the cool grass looking up; Alastair with a finger to his lips; Sabine counting.',
    'The lost buttons twinkling in the heather like fallen stars; the lantern burning low; eyes getting heavy.',
    'Sabine asleep with closed golden eyes, Alastair snoring softly in his buttonless coat, the child curled between them under the moon.',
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
      ask: 'Which chalk should {name} pick up: moon-white or sunset-pink?',
      options: [
        {
          icon: '🌕',
          label: 'Moon-white chalk',
          line: '{name} picks up the moon-white chalk, cool as frost.',
        },
        {
          icon: '🌅',
          label: 'Sunset-pink chalk',
          line: '{name} picks up the sunset-pink chalk, warm as a cheek.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'Where should {name} lie down to watch the stars: in Sabine’s fluffy mane, or on Alastair’s coat?',
      options: [
        {
          icon: '🦁',
          label: 'In the fluffy mane',
          line: '{name} snuggles into Sabine’s mane, soft as a dandelion.',
        },
        {
          icon: '🧥',
          label: 'On the warm coat',
          line: '{name} lies on Alastair’s coat, still warm from the walk.',
        },
      ],
    },
  ],
} satisfies StarterStory;
