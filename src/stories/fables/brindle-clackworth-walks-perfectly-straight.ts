import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Brindle. Walks straight.',
  'Nubbin. Sideways.',
  'A chart. Hm.',
  'Hello, {name}.',
  'Straight! Sideways. Bump.',
  'Straight! Sideways. Seagull.',
  'A line. Sideways.',
  'Tweet! Another chart.',
  '“Show us?” asks {name}.',
  'Straight! Like that.',
  'Nobody says anything.',
  'Sideways. Sideways. Plop.',
  'A shrimp. Hm.',
  '“Yes,” says {name}.',
  'New chart. Sideways!',
  'Squeeze. Oh! Shells.',
  'Sideways home, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Brindle. She’s a crab. She says she’s very good at walking straight.',
  'This is Nubbin. He’s her little boy. He walks sideways, like this and like that. “No, no, no,” says Brindle.',
  'Brindle makes a chart. It says that straight is good, and sideways is bad.',
  'This is {name}. Brindle gives {name} a clipboard. Now {name} is her helper.',
  'Here’s the first lesson. “Walk straight!” says Brindle. But Nubbin walks sideways. He walks right into a sandcastle.',
  'Here’s the next lesson. “Straight!” But he walks sideways again. He walks into a seagull. The seagull is mad.',
  'Now Brindle draws a long line in the sand. Nubbin walks on the line. But he still walks sideways!',
  'Tweet! Brindle blows her whistle. She makes another chart. It’s just like the first one, but bigger.',
  '“Can you show Nubbin how to do it?” asks {name}. “Yes, of course,” says Brindle. “It’s so easy!”',
  '“Watch me,” says Brindle. And she walks. She thinks she’s walking straight. But look! She’s going sideways!',
  'Nubbin looks at {name}. {name} looks at Nubbin. They both saw it. But nobody says anything.',
  'Brindle tries again. She goes sideways. She tries again. Sideways! Splash! She falls into a little pool.',
  'Brindle sits in the pool, and she thinks. A shrimp looks at her.',
  '“I walk sideways too,” says Brindle. “Yes,” they all say. Crabs always walk sideways! That’s just how their legs work.',
  'Brindle makes a new chart. Now it says that sideways is good! “Follow me!” she says.',
  'They come to two big rocks with a tiny space between them. They go through it sideways! There’s a secret beach on the other side!',
  'Brindle walks home sideways. Nubbin does too. {name} does too. Even the seagull does!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Brindle Clackworth. She is a crab. She is very good at walking straight. She says so herself.',
  'This is her son, Nubbin. Nubbin walks sideways. “That will not do,” says Brindle. “Not at all.”',
  'Brindle makes a chart. It says STRAIGHT: YES. SIDEWAYS: NO. She has eleven more charts at home.',
  'This is {name}, who came to Two-Moon Beach with a spade. Brindle hands {name} a clipboard. It is very official.',
  'Lesson one. “Walk straight, Nubbin,” says Brindle. Nubbin walks sideways. Into a sandcastle. The sandcastle is gone now.',
  'Lesson two. “Straight,” says Brindle. Nubbin walks sideways. Into a seagull. The seagull is not pleased.',
  'Lesson three. Brindle draws a line in the sand. It is a very straight line. Nubbin walks along it. Sideways.',
  'Brindle blows her whistle. Tweet. She makes another chart. It is the same as the first chart, but bigger.',
  '{name} has a question. “Could you show Nubbin how?” “Of course,” says Brindle. “It is very easy.”',
  '“Watch closely,” says Brindle. She walks perfectly straight, all the way to the bucket. “Like that.”',
  'Nubbin looks at {name}. {name} looks at Nubbin. The seagull looks at everybody. Nobody says anything.',
  'Brindle tries again, reading her chart as she goes. Sideways. She tries backwards. Sideways. Into a rock pool.',
  'Brindle sits in the rock pool for a while. Her charts float around her. A shrimp reads one.',
  '“Hm,” says Brindle. “It seems I walk sideways.” “Yes,” says Nubbin. “Yes,” says {name}. “Yes,” says the seagull.',
  'Brindle tears up the old chart. She makes a new one. SIDEWAYS: YES. “Lesson four,” she says. “Follow me.”',
  'They all walk sideways through a narrow gap between two rocks. Behind it is a secret cove full of moon shells.',
  'Brindle walks home sideways. So does Nubbin. So does {name}. So does the seagull, who is not a crab.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Brindle Clackworth. She is a crab, with a sun visor and a silver whistle. She is very good at walking straight. She says so herself, quite often.',
  'This is her son, Nubbin. He has a sailor hat and a lopsided bucket. Nubbin walks sideways. “That will not do,” says Brindle. “Not at all.”',
  'Brindle makes a chart. It says STRAIGHT: YES. SIDEWAYS: NO. There is a drawing of a crab. Brindle has eleven more charts at home. They are all the same.',
  'This is {name}, who came to Two-Moon Beach with a spade and a sandwich. Brindle hands {name} a clipboard. It is very official. Now {name} is the assistant.',
  'Lesson one. “Walk straight, Nubbin,” says Brindle. Nubbin walks sideways. Into a sandcastle. It was a very nice sandcastle. It is not a sandcastle now.',
  'Lesson two. “Straight,” says Brindle, louder. Nubbin walks sideways. Into a seagull, who was having a nap. The seagull is not pleased. The seagull says nothing.',
  'Lesson three. Brindle draws a line in the sand with her claw. It is a very straight line. Nubbin walks all the way along it. Sideways.',
  'Brindle blows her whistle. Tweet. She makes another chart. It is the same as the first chart, but bigger. She underlines STRAIGHT three times. She is going a bit pink.',
  '{name} has a question. “Could you show Nubbin how?” Brindle blinks. “Of course,” she says. “It is very easy. Watch closely, both of you.”',
  'Brindle lifts her chin. She walks perfectly straight, all the way to the bucket. “Like that,” she says. She is very pleased.',
  'Nubbin looks at {name}. {name} looks at Nubbin. The seagull looks at everybody. A wave comes in and goes out again. Nobody says anything.',
  'Brindle tries again, reading her chart as she goes. Sideways. She tries backwards. Sideways. She tries with her eyes shut. Sideways, into a rock pool.',
  'Brindle sits in the rock pool for a while. Her charts float around her. A shrimp swims up and reads one. The shrimp does not look convinced.',
  '“Hm,” says Brindle at last. “It seems I walk sideways.” “Yes,” says Nubbin. “Yes,” says {name}. “Yes,” says the seagull, who has never spoken before.',
  'Brindle tears up the old chart. She makes a new one. SIDEWAYS: YES. It has a drawing of Brindle on it. “Lesson four,” she says. “Follow me.”',
  'They all walk sideways, one behind the other, through a narrow gap between two rocks. Only sideways fits. Behind it is a secret cove full of glowing moon shells.',
  'Brindle walks home sideways. So does Nubbin. So does {name}. So does the seagull, who is not a crab, but is doing very well.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Brindle Clackworth. She is a crab, with a sun visor, pearl earrings and a silver whistle. She is very good at walking straight. She says so herself, quite often.',
  'This is her son, Nubbin. He has a sailor hat and a lopsided bucket. Nubbin walks sideways, like this. “That will not do,” says Brindle. “Not at all. Not one bit.”',
  'Brindle makes a chart. It says STRAIGHT: YES. SIDEWAYS: NO. There is a drawing of a crab walking straight. Brindle has eleven more charts at home. They are all the same chart.',
  'This is {name}, who came to Two-Moon Beach with a spade and a cheese sandwich. Brindle hands {name} a clipboard. It is very official. Now {name} is the assistant. Nobody asked.',
  'Lesson one. “Walk straight, Nubbin,” says Brindle. Nubbin walks sideways. Into a sandcastle. It was a very nice sandcastle, with a flag. It is not a sandcastle now. The flag is fine.',
  'Lesson two. “Straight,” says Brindle, a little louder. Nubbin walks sideways. Into a seagull, who was having a nap. The seagull is not pleased. The seagull says nothing at all.',
  'Lesson three. Brindle draws a line in the sand with her claw. It is a very straight line. She is proud of it. Nubbin walks all the way along it. Sideways.',
  'Brindle blows her whistle. Tweet. She makes another chart. It is the same as the first chart, but bigger. She underlines STRAIGHT three times. She is going a little bit pink.',
  '{name} has a question. A small one. “Could you show Nubbin how?” Brindle blinks twice. “Of course,” she says. “It is very easy. Watch closely, both of you.”',
  'Brindle lifts her chin. She puts her claws behind her back. She walks perfectly straight, all the way to the bucket. “Like that,” she says. She is very pleased.',
  'Nubbin looks at {name}. {name} looks at Nubbin. The seagull looks at everybody. A wave comes in, and goes out again. Somewhere, a shell clicks. Nobody says anything.',
  'Brindle tries again, reading her chart as she goes. Sideways. She tries backwards. Sideways. She tries with her eyes shut, humming. Sideways, straight into a rock pool. Plop.',
  'Brindle sits in the rock pool for a while. Her charts float around her like little rafts. A shrimp swims up and reads one. The shrimp does not look convinced.',
  '“Hm,” says Brindle at last. “It seems I walk sideways.” “Yes,” says Nubbin. “Yes,” says {name}. “Yes,” says the seagull, who has never said anything before.',
  'Brindle tears up the old chart. She makes a new one. SIDEWAYS: YES. It has a drawing of Brindle on it, walking sideways, smiling. “Lesson four,” she says. “Follow me.”',
  'They all walk sideways, one behind the other, through a narrow gap between two rocks. Only sideways fits. Behind it is a secret cove, full of moon shells that glow.',
  'Brindle walks home sideways. So does Nubbin. So does {name}. So does the seagull, who is not a crab, but is doing very well. The sandcastle flag waves goodbye.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Brindle Clackworth. She is a crab, with a sun visor, pearl earrings and a silver whistle on a string. She is very good at walking straight. She says so herself, quite often, to anyone nearby.',
  'This is her son, Nubbin. He has a sailor hat and a lopsided bucket with a hole in it. Nubbin walks sideways, like this. “That will not do,” says Brindle. “Not at all. Not one bit.”',
  'Brindle makes a chart. It says STRAIGHT: YES. SIDEWAYS: NO. There is a drawing of a crab walking straight, and a gold star. Brindle has eleven more charts at home. They are all the same chart.',
  'This is {name}, who came to Two-Moon Beach with a spade and a cheese sandwich, and nothing else planned. Brindle hands {name} a clipboard. It is very official. Now {name} is the assistant. Nobody asked.',
  'Lesson one. “Walk straight, Nubbin,” says Brindle. Nubbin walks sideways. Into a sandcastle. It was a very nice sandcastle, with towers and a flag. It is not a sandcastle now. The flag is fine.',
  'Lesson two. “Straight,” says Brindle, a little louder. Nubbin walks sideways. Into a large seagull, who was having a nap in the sun. The seagull is not pleased. The seagull says nothing at all. It just stares.',
  'Lesson three. Brindle draws a line in the sand with the tip of her claw. It is a very straight line. She is proud of it. She measures it twice. Nubbin walks all the way along it. Sideways.',
  'Brindle blows her whistle. Tweet. She makes another chart. It is the same as the first chart, but bigger, with more arrows. She underlines STRAIGHT three times. She is going a little bit pink around the shell.',
  '{name} has a question. Only a small one. “Could you show Nubbin how?” Brindle blinks twice. Her visor wobbles. “Of course,” she says. “It is very easy. Watch closely, both of you. Pencils ready.”',
  'Brindle lifts her chin. She puts her claws behind her back. She takes a deep breath. She walks perfectly straight, all the way to the bucket with the hole in it. “Like that,” she says. She is very pleased.',
  'Nubbin looks at {name}. {name} looks at Nubbin. The seagull looks at everybody. A wave comes in, and goes out again. Somewhere, a shell clicks. A cloud goes past. Nobody says anything. Nobody at all.',
  'Brindle tries again, reading her chart as she goes. Sideways. She tries backwards. Sideways. She tries on tiptoe. Sideways. She tries with her eyes shut, humming. Sideways, straight into a rock pool. Plop.',
  'Brindle sits in the rock pool for quite a while. Her charts float around her like little rafts. A shrimp swims up, puts on its glasses and reads one. The shrimp does not look convinced. The shrimp swims away.',
  '“Hm,” says Brindle at last, dripping. “It seems I walk sideways.” “Yes,” says Nubbin. “Yes,” says {name}. “Yes,” says the seagull, who has never said anything before, and never says anything again.',
  'Brindle tears up the old chart into very small pieces. She makes a new one. SIDEWAYS: YES. It has a drawing of Brindle on it, walking sideways, smiling. “Lesson four,” she says. “No more telling. Follow me.”',
  'They all walk sideways, one behind the other, through a narrow gap between two tall rocks. Only sideways fits. Straight would get stuck. Behind the rocks is a secret cove, full of moon shells that glow like night-lights.',
  'Brindle walks home sideways. So does Nubbin. So does {name}. So does the seagull, who is not a crab, but is doing very well. On the beach, the sandcastle flag waves goodbye. It is still fine.',
];

export default {
  id: 'brindle-clackworth-walks-perfectly-straight',
  title: 'Brindle Clackworth Walks Perfectly Straight',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'deadpan',
  touches: ['grumpy-heart', 'oops-to-wow'],
  source: { tale: 'The Crab and Its Mother', origin: "Aesop's Fables (Townsend no. 85)" },
  blurb:
    'Brindle Clackworth, a crab with a whistle and twelve identical charts, is teaching her son to walk straight. She is very good at walking straight. (The pictures disagree.) {name} is the assistant, and asks one small question.',
  lesson: 'Showing beats telling: if you want someone to do something, do it yourself first.',
  artStyle:
    'Dry, calm, flat picture-book art in cut paper and soft gouache with a fine pencil line, lots of empty sand and sky, and every character drawn small and still so the joke sits quietly in the picture: on every page the narrator says Brindle walks straight while she is clearly scuttling sideways. Palette of pale sand, sea-glass green, coral pink and slate blue, with a big blue planet and a small white moon both hanging in the daytime sky over Two-Moon Beach. Brindle Clackworth is a round coral-red crab with a white sun visor, little pearl earrings, a silver whistle on a string and a clipboard of charts with arrows. Nubbin is a small, calm orange crab in a white sailor hat, carrying a lopsided blue bucket with a hole in it. The seagull is large, grey and expressionless, and turns up in the background of most pages, staring. The shrimp is pink and wears tiny round glasses. The sandcastle’s little red flag survives every disaster. The hidden cove is behind two tall grey rocks and full of softly glowing moon shells.',
  scenes: [
    'Brindle with her visor, earrings and whistle, chin up, clearly scuttling sideways across the sand while the text says she walks straight.',
    'Nubbin in his sailor hat with his lopsided bucket, walking sideways; Brindle frowning with claws on hips.',
    'A big chart on an easel: a straight arrow marked YES with a gold star, a sideways arrow marked NO with a cross.',
    'The child holding a spade and a cheese sandwich, now also holding a very official clipboard.',
    'Nubbin bumping sideways into a sandcastle; the castle collapsed, its little red flag still standing.',
    'Nubbin bumping sideways into a napping seagull, who opens one eye and stares.',
    'A long, perfectly straight line drawn in the sand; Nubbin carefully walking along it, sideways.',
    'Brindle blowing her whistle beside a second, bigger chart with STRAIGHT underlined three times, her shell a little pink.',
    'The child raising a hand with a question; Brindle blinking, visor slightly askew.',
    'Brindle, claws behind her back and chin high, scuttling sideways to the bucket with total confidence.',
    'A long quiet picture: Nubbin and the child looking at each other, the seagull looking at everybody, a small wave.',
    'Brindle reading her chart as she scuttles sideways, eyes shut, and dropping into a rock pool, plop.',
    'Brindle sitting in the rock pool with charts floating like rafts; a pink shrimp in tiny glasses reading one, unconvinced.',
    'Brindle dripping, Nubbin, the child and the seagull all saying “Yes” in a row.',
    'Brindle tearing up the old chart into confetti and holding up a new one: SIDEWAYS: YES, with a smiling sideways crab.',
    'Everyone squeezing sideways in a line through a narrow gap between two tall rocks into a hidden cove of glowing moon shells.',
    'Brindle, Nubbin, the child and the seagull walking home sideways at sunset; the sandcastle flag waving behind them.',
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
      ask: 'Which job should {name} do at the walking lesson: hold the clipboard or blow the whistle?',
      options: [
        {
          icon: '📋',
          label: 'Hold the clipboard',
          line: '{name} holds the clipboard. It is very official.',
        },
        {
          icon: '📯',
          label: 'Blow the whistle',
          line: '{name} blows the whistle once. Tweet. Everyone looks.',
        },
      ],
    },
    {
      afterPage: 14,
      ask: 'What should {name} suggest now: a sideways race or a sideways dance?',
      options: [
        {
          icon: '🏁',
          label: 'A sideways race',
          line: '“Sideways race?” says {name}. Everyone arrives at the same time.',
        },
        {
          icon: '💃',
          label: 'A sideways dance',
          line: '“Sideways dance?” says {name}. It is surprisingly good.',
        },
      ],
    },
  ],
} satisfies StarterStory;
