import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'This is Peverell.',
  'Bath time. Run!',
  'Ox stall. “No.”',
  'Hidden. Very hidden.',
  '“Antlers.” “What antlers?”',
  'Sniff, sniff. Gone.',
  'Count, count. Gone.',
  'Sweep, sweep. Gone.',
  'Lantern. Hmm.',
  '“Hello, Peverell.”',
  '{name} asks, “Why?”',
  'Warm bath. Ahh.',
  'Oh. A robin.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} has a friend named Peverell. He’s a young deer. He has very big antlers. He’s so proud of them!',
  'It’s time for a bath. Here come the bath dogs. They’re Lather and Rinse. Peverell doesn’t like baths. So he runs away!',
  'He runs into the barn, where two big oxen live. They’re eating. “Can I hide here?” “No,” they say.',
  'He hides in the hay anyway. He covers his eyes. “If I can’t see them, they can’t see me!” But his antlers stick out.',
  '“We can see your antlers,” says one ox. “What antlers?” says Peverell. “The farmer will find you,” says the other ox.',
  'Here come the bath dogs. Sniff, sniff! It just smells like oxen in here. They don’t find him. They go away.',
  'Here comes a goose. She’s counting the stars. She looks up, and she never looks down. She doesn’t see him. She goes away.',
  'Here comes a hedgehog with a broom. He even brushes the dust off the antlers! But he doesn’t stop to think. He goes away.',
  'Then Farmer Haverstock comes with her light. She looks at everything in her barn, every night.',
  '“Two oxen. One pile of hay. And the hay has antlers!” She lifts it up. “Hello, Peverell. I see you!”',
  '“Peverell, why don’t you like baths?” asks {name}. Nobody ever asked him that. “The water is too cold,” he says. “Oh!” says the farmer.',
  'So she makes the water warm. He gets in. There are bubbles! It’s nice. This time, he doesn’t run away.',
  'He goes back to the barn. Now they all look at his antlers. A bird made a nest up there! It has eggs in it! Nobody saw it before.',
  'Peverell sleeps very still, so the eggs are safe. The farmer looks at everything one more time. Goodnight, Peverell. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Peverell Hornbeam. He is a young stag. His antlers are very big. He is very proud of them.',
  'It is bath time. Here come Lather and Rinse, the bath beagles, with sponges. Peverell does not like bath time. He runs.',
  'He runs into the ox stall. Ogden and Other Ogden are chewing. “No,” says Ogden. “Absolutely not,” says Other Ogden.',
  'Peverell lies down in the hay and covers his eyes. “If I can’t see them, they can’t see me.” He is very well hidden. But his antlers stick up out of the hay!',
  '“We can see your antlers,” says Ogden. “What antlers?” says Peverell. “The farmer will find you,” says Other Ogden.',
  'Lather and Rinse sniff the stall. Sniff, sniff. It smells of ox. Only ox. They shrug, and they leave.',
  'Gooseberta the night goose walks through, counting the stars out loud. Forty-one, forty-two. She does not look down. She leaves.',
  'Bristleby the hedgehog sweeps the stall. He sweeps around the hay. He dusts the antlers. He leaves. “Easy,” says Peverell. Nobody has wondered why the hay has antlers!',
  'Then Farmer Haverstock comes, a tall old heron with a lantern. She checks her barn every night. Every corner. Every straw.',
  '“Two oxen. One rake. One pile of hay with antlers.” She lifts the hay. “Hello, Peverell. It is my barn. I notice.”',
  '{name} asks the question nobody asked. “Peverell, why don’t you like baths?” “The water is cold,” says Peverell. “Oh,” says the farmer.',
  'So Farmer Haverstock warms the bath. Peverell steps in. Bubbles. Warm. He says nothing at all. But he does not run.',
  'Back in the stall, everyone notices something at last. A robin has built a whole nest in his antlers. With eggs.',
  'Peverell sleeps between the oxen, very still, for the robin. The farmer counts once more. Goodnight, Peverell. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Peverell Hornbeam. He is a young stag who lives on Haverstock Farm, under the slow green moon. His antlers are very big. He is very proud of them. He mentions them often.',
  'It is bath time. Here come Lather and Rinse, the bath beagles, with sponges and a bucket. Peverell does not like bath time. He does not say why. He runs.',
  'He runs into the ox stall. Ogden and Other Ogden, the two oxen, are chewing. They have been chewing since Tuesday. “No,” says Ogden. “Absolutely not,” says Other Ogden.',
  'Peverell lies down in the hay anyway and covers his eyes with his hooves. “If I can’t see them,” he whispers, “they can’t see me.” He is very well hidden.',
  '“We can see your antlers,” says Ogden. “What antlers?” says Peverell. Other Ogden chews. “The farmer will find you,” he says. “The farmer always finds everything.”',
  'Lather and Rinse trot in and sniff the stall. Sniff, sniff, sniff. It smells of ox. Only ox. Lots of ox. They shrug, and they leave.',
  'Gooseberta the night goose waddles through, counting the stars out loud. “Forty-one. Forty-two. Forty-three.” She does not look down once. She leaves.',
  'Bristleby the hedgehog sweeps the stall, as he does every night. He sweeps around the hay. He dusts the antlers, carefully. He leaves. “Easy,” says Peverell.',
  'Then Farmer Haverstock comes, a tall old heron with a lantern and long, slow legs. She checks her barn every single night, herself. Every corner. Every hook. Every straw.',
  '“Two oxen. One rake. One bucket. One pile of hay with antlers.” She lifts the hay. “Hello, Peverell. This is my barn. I care about it. So I notice.”',
  '{name} asks the question nobody asked. “Peverell, why don’t you like baths?” Peverell looks at his hooves. “The water is cold,” he says. “Oh,” says the farmer. “Nobody told me.”',
  'So Farmer Haverstock warms the bath with a kettle. Peverell steps in. Bubbles. Warm. Lather and Rinse scrub his back. He says nothing at all. But he does not run.',
  'Back in the stall, everyone notices something at last. A robin has built a whole nest in his antlers. With three small blue eggs. Nobody knows when.',
  'Peverell sleeps between the oxen, very, very still, for the robin. The farmer walks her barn once more. Two oxen. One stag. One robin. Goodnight, Peverell. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Peverell Hornbeam. He is a young stag who lives on Haverstock Farm, under the slow green moon. His antlers are very big. He is very proud of them. He mentions them often, to anyone, including the gate.',
  'It is bath time. Here come Lather and Rinse, the bath beagles, with sponges, a bucket and a very determined look. Peverell does not like bath time. He does not say why. He just runs.',
  'He runs straight into the ox stall. Ogden and Other Ogden, the two oxen, are chewing. They have been chewing since Tuesday. “No,” says Ogden. “Absolutely not,” says Other Ogden, still chewing.',
  'Peverell lies down in the hay anyway and covers his eyes with both hooves. “If I can’t see them,” he whispers, “then they can’t see me.” He is very well hidden. Mostly.',
  '“We can see your antlers,” says Ogden. “What antlers?” says Peverell, from under the hay. Other Ogden chews. “The farmer will find you,” he says. “The farmer always finds everything.”',
  'Lather and Rinse trot in and sniff the whole stall. Sniff, sniff, sniff. It smells of ox. Only ox. A very great deal of ox. They shrug at each other, and they leave.',
  'Gooseberta the night goose waddles through, counting the stars out loud, as she does every night. “Forty-one. Forty-two. Forty-three.” She does not look down once. She leaves.',
  'Bristleby the hedgehog sweeps the stall, as he does every night. He sweeps around the hay. He dusts the antlers, carefully, both sides. He leaves. “Easy,” says Peverell. The oxen say nothing.',
  'Then Farmer Haverstock comes, a tall old heron with a lantern and long, slow legs. She checks her barn every single night, herself, because it is hers. Every corner. Every hook. Every straw.',
  '“Two oxen. One rake. One bucket. One pile of hay with antlers.” She lifts the hay. “Hello, Peverell. This is my barn. I care about every bit of it. So I notice.”',
  '{name} asks the question nobody else asked. “Peverell, why don’t you like baths?” Peverell looks at his hooves. “The water is cold,” he says quietly. “Oh,” says the farmer. “Nobody told me.”',
  'So Farmer Haverstock warms the bath with a big kettle. Peverell steps in. Bubbles. Warm. Lather and Rinse scrub his back. He says nothing at all. But he does not run, either.',
  'Back in the stall, everyone notices something at last. A robin has built a whole nest in his antlers. With three small blue eggs in it. Nobody knows when. Not even Peverell.',
  'Peverell sleeps between the oxen, very, very still, for the robin. The farmer walks her barn one more time. Two oxen. One stag. One robin. Goodnight, Peverell. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Peverell Hornbeam. He is a young stag who lives on Haverstock Farm, under the slow green moon. His antlers are very big. He is very proud of them. He mentions them often, to anyone who will listen, including the gate and a bucket.',
  'It is bath time. Here come Lather and Rinse, the bath beagles, with two sponges, a bucket, a scrubbing brush and a very determined look. Peverell does not like bath time. He does not say why. He just runs.',
  'He runs straight into the ox stall. Ogden and Other Ogden, the two enormous oxen, are chewing. They have been chewing since Tuesday. “No,” says Ogden. “Absolutely not,” says Other Ogden, still chewing.',
  'Peverell lies down in the hay anyway and covers his eyes with both front hooves. “If I can’t see them,” he whispers, “then they can’t see me.” This is his plan. He is very well hidden. Mostly.',
  '“We can see your antlers,” says Ogden. “What antlers?” says Peverell, from under the hay. Other Ogden chews for a long time. “The farmer will find you,” he says at last. “The farmer always finds everything.”',
  'Lather and Rinse trot in and sniff the whole stall, nose to the floor. Sniff, sniff, sniff. It smells of ox. Only ox. A very great deal of ox. They shrug at each other, and they leave.',
  'Gooseberta the night goose waddles through, counting the stars out loud, as she does every single night. “Forty-one. Forty-two. Forty-three. Oh, lovely, forty-four.” She does not look down once. She leaves.',
  'Bristleby the hedgehog sweeps the stall, as he does every night. He sweeps around the hay. He dusts the antlers, carefully, on both sides, humming. He leaves. “Easy,” says Peverell. The oxen say nothing at all.',
  'Then Farmer Haverstock comes, a tall old heron with a swinging lantern and long, slow legs. She checks her barn every single night, herself, because it is hers and she loves it. Every corner. Every hook. Every straw.',
  '“Two oxen. One rake. One bucket. One pile of hay with antlers.” She lifts the hay with her beak. “Hello, Peverell. This is my barn. I care about every bit of it. And whoever cares the most notices the most.”',
  '{name} asks the question nobody else thought to ask. “Peverell, why don’t you like baths?” Peverell looks down at his hooves. “The water is cold,” he says quietly. “Oh,” says the farmer. “Nobody told me that.”',
  'So Farmer Haverstock warms the bath with her biggest kettle. Peverell steps in. Bubbles. Warm. Lather and Rinse scrub his back and behind his ears. He says nothing at all. But he does not run, either.',
  'Back in the stall, everyone notices something at last. A robin has built a whole nest in his antlers, with three small blue eggs in it. Nobody knows when. Not the beagles. Not the goose. Not even Peverell.',
  'Peverell sleeps between the warm oxen, very, very still, for the robin. The farmer walks her barn one more time, lantern low. Two oxen. One clean stag. One robin. Goodnight, Peverell. Goodnight, {name}.',
];

export default {
  id: 'peverell-hornbeam-is-very-well-hidden',
  title: 'Peverell Hornbeam Is Very Well Hidden',
  mood: 'bedtime',
  genre: 'fablesEffort',
  voice: 'deadpan',
  touches: ['grumpy-heart', 'ask-why'],
  source: { tale: 'The Stag in the Ox-Stall', origin: 'Aesop’s Fables (Townsend no. 100)' },
  blurb:
    'Peverell the stag hides from bath time in the ox stall. He covers his eyes, so nobody can see him. The beagles miss him. The goose misses him. The farmer does not. (Also, there is a robin.)',
  lesson:
    'Whoever cares about something most notices the most, so look after your own things yourself.',
  artStyle:
    'Quiet, flat digital-style gouache with soft grain and a lot of empty space, in barn browns, hay golds, dusky teal and one slow green moon, lit by a single warm lantern glow; the pictures carry the jokes and the faces stay very still. Haverstock Farm is a wooden barn on a dark hill. Peverell Hornbeam is a slim young red-brown stag with a pale chest and enormous, branching antlers, who covers his eyes with his front hooves when hiding. Ogden and Other Ogden are two huge, identical cream oxen who chew slowly and are never surprised. Lather and Rinse are two small tan-and-white beagles in little rubber aprons, carrying sponges. Gooseberta is a white night goose who walks with her head tipped up at the stars. Bristleby is a tiny hedgehog with a feather duster. Farmer Haverstock is a tall, old grey heron in a long patched coat with a lantern. Running gag never mentioned in the words until page 13: on every page, a small robin adds a little more to a nest in Peverell’s antlers, from one twig to a finished nest with three blue eggs.',
  scenes: [
    'Peverell the young stag standing proudly under the green moon, antlers huge; a tiny robin eyeing the antlers from a fence post.',
    'Lather and Rinse the beagles marching in rubber aprons with sponges and a bucket; Peverell running off, legs a blur; the robin carrying one twig.',
    'The ox stall: two huge identical oxen chewing, unimpressed, as Peverell skids in; the robin placing the twig in his antlers.',
    'Peverell lying in the hay with his hooves over his eyes, his enormous antlers sticking straight up out of the hay; a little twig ring in the antlers.',
    'The oxen looking straight at the antlers; Peverell, eyes covered, mouthing What antlers?; the nest a little bigger.',
    'The beagles sniffing the floor, noses down, walking right past the antlers.',
    'Gooseberta the goose waddling through with her head tipped back to the stars, beak counting, passing inches from the antlers.',
    'Bristleby the hedgehog carefully dusting the antlers with a feather duster, around the half-built nest.',
    'The barn door opening: Farmer Haverstock the tall heron with a lantern, looking into every corner.',
    'The heron lifting the hay with her beak; Peverell uncovering one eye; the oxen not surprised.',
    'The child kneeling by Peverell, asking; Peverell looking at his hooves; the farmer tipping her head.',
    'A big warm bubbly bath steaming in the moonlight; Peverell in it, face perfectly still; beagles scrubbing his back.',
    'Everyone staring up at Peverell’s antlers: a finished robin’s nest with three blue eggs and the robin sitting in it.',
    'Peverell asleep between the two oxen, perfectly still; the robin asleep in the nest; the farmer and the child at the door with the lantern, waving goodnight.',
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
      ask: 'Peverell thinks he is very well hidden. What should {name} whisper: “Good luck,” or “Your antlers are showing”?',
      options: [
        { icon: '🤞', label: 'Good luck', line: '“Good luck,” whispers {name}.' },
        {
          icon: '🦌',
          label: 'Antlers are showing',
          line: '“Your antlers are showing,” whispers {name}.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'What should {name} add to the warm bath: a heap of bubbles, or a little rubber duck?',
      options: [
        { icon: '🫧', label: 'A heap of bubbles', line: '{name} adds a heap of bubbles.' },
        { icon: '🦆', label: 'A rubber duck', line: '{name} adds a little rubber duck.' },
      ],
    },
  ],
} satisfies StarterStory;
