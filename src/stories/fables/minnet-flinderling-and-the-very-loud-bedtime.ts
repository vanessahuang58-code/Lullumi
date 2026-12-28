import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Look, {name}! Two moons.',
  'Hush Hollow. So still.',
  'Bubble! Pop! Dolphins!',
  'La-LAAA! Whales!',
  'Pop! LA-LAAA! Ours!',
  'Nose to nose. Hmph.',
  '“Share?” “No!”',
  'Yawn. Still squabbling.',
  'Up high… gulls!',
  '“Mine? Mine?”',
  'Show them, {name}.',
  'Glow! Twenty eyes!',
  '“Oh no. Gulls!”',
  'Soft bubble. Soft song.',
  '“Room for gulls?”',
  'Everyone fits.',
  'Shh… star song.',
  'Goodnight, brave {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Look, {name}! This is Minnet. She’s a very tiny fish. When it gets dark, she lights the lanterns in the sea.',
  'This is Hush Hollow. It’s behind a big rock, where the water is warm and still. It’s the best bed in the sea!',
  'Here come the dolphins! They want to sleep there. Bertrand is the first one. When he’s proud, he blows a bubble. Pop!',
  'Here come the whales! They want to sleep there too. Grandpa Gorbel doesn’t talk. He sings, and he’s so loud! LA-LAAA!',
  '“It’s OUR bed!” says Bertrand. Pop! His bubble tickles Gorbel’s nose. “It’s OUR bed!” sings Gorbel. It’s so loud that it hurts their ears.',
  'Now they’re all mad. They look at each other, nose to nose. But behind them, a baby whale and a baby dolphin are playing!',
  'Minnet swims up to them. “Can you please share?” she asks. “You’re just a tiny fish!” they say. “We won’t listen to you!”',
  'So Minnet and {name} sit on the rock with the lanterns. The dolphins and whales yell and yell. “We’re bigger!” “We’re faster!” Yawn.',
  'Then {name} looks up. There are birds in the dark sky. They’re gulls. They fly around and around. What do they want?',
  'Skerrick is the first gull. “They’ll get so mad that they’ll all swim away,” he whispers. “Then Hush Hollow will be MINE!”',
  '“We have to tell them!” says Minnet. “But they never listen to me.” “Then don’t tell them,” says {name}. “Show them!”',
  'So they hold a lantern up very high. It lights up the sky. Now everyone can see the gulls! “Oops,” says one gull.',
  '“If we keep on yelling, the gulls will get our bed,” says Bertrand. “Oh dear,” sings Gorbel. This time, he sings it softly.',
  'Bertrand blows one slow bubble. It looks like a little moon. Gorbel sings a soft song. It sounds so nice! Nobody is mad now.',
  '“We’re sorry, Minnet,” they say. “We should have listened.” Skerrick looks sad. “Can the gulls sleep here too?” asks {name}.',
  'Yes, there’s room for all of them! The whales lie around the outside. The dolphins float in the middle. The gulls sit on the rock.',
  'Gorbel sings softly about the stars. Minnet hums with him. One by one, the lamps go out.',
  'You’re little like Minnet, {name}, and you’re brave like her too. You helped the whole sea go to sleep! Now it’s your turn. Goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Look, {name}, at the Silver Sea under two moons. Minnet the sprat, no bigger than your thumb, hums star names as she lights the lanterns.',
  'Behind Glowstone Rock lies Hush Hollow, where the water is warm and still as milk. It is the best bed in the whole sea.',
  'Here come the dolphins, led by Bertrand Flipwhistle, champion bubble blower. Whenever he feels proud, out pops a bubble ring.',
  'Here come the whales, led by Grandpa Gorbel Deepsong, in his seaweed cape. He doesn’t talk. He sings everything, very loudly.',
  '“Hush Hollow is OUR bed!” says Bertrand, very proudly. Out pops a bubble ring. POP! It tickles Gorbel’s nose. “OURS!” he sings, so loud the dolphins’ ears ring.',
  'Now dolphins and whales float nose to nose, glaring. Behind them, a baby whale and a baby dolphin are quietly playing tag.',
  'Minnet swims between them, lantern trembling. “Please, could you share?” “Listen to a SPRAT?” they huff. “We’d rather argue all night!”',
  'So Minnet and {name} sit on Glowstone Rock, keeping the lanterns lit. The squabble goes on and on. Who is louder? Who is bigger? Yawn.',
  'Then {name} notices shapes up in the dark sky. Gulls. Lots of gulls, circling and circling, very patiently.',
  'Their leader, Skerrick Snatchbeak, has a bent tail feather. “When they swim off sulking,” he whispers, “Hush Hollow is MINE. Mine? Mine!”',
  '“They never listen to me,” sighs Minnet. {name} has an idea. “Then let’s not tell them. Let’s show them.”',
  'Up goes the lantern, high and bright! It shines on twenty beady gull eyes. The dolphins look up. The whales look up. “Mine?” squeaks a gull.',
  '“If we keep squabbling,” says Bertrand slowly, “the gulls get our bed and we get nothing.” “Oh dear,” sings Gorbel, quite softly for once.',
  'Bertrand blows one slow bubble that floats up like a little moon. Gorbel sings at whisper size. The whales sway, the dolphins drift. It is lovely.',
  '“Sorry, little Minnet,” they say. Skerrick sulks. “Not mine, then.” But {name} asks, “Is there room for the gulls too?”',
  'There is. The whales curl round the edge like a wall. The dolphins float in the middle. The gulls tuck their heads in on the rock.',
  'Gorbel sings the names of the stars, soft as foam, and Minnet hums along. One by one, the lanterns dim.',
  'You are small like Minnet, {name}, and brave like Minnet. You helped the whole sea find its bed. Close your eyes. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Look, {name}, at the Silver Sea, shining under two round moons. Minnet Flinderling, a sprat no bigger than your thumb, swims from lantern to lantern, humming the names of the stars as she lights them.',
  'Behind Glowstone Rock lies Hush Hollow, a little cove where the water is warm and as still as milk. Every creature in the sea agrees it is the very best bed there is.',
  'Here come the dolphins, led by Bertrand Flipwhistle, a gleaming grey dolphin with a gap-toothed grin and a striped sweatband on one flipper. Whenever he feels proud, out pops a bubble ring. He feels proud a lot.',
  'Here come the whales, led by Grandpa Gorbel Deepsong, enormous and slate blue, with a seaweed cape and a starfish pinned on like a medal. He never just talks. He sings everything, extremely loudly. La-LAAA!',
  '“Hush Hollow is OUR bed tonight!” says Bertrand, so proudly that out pops a bubble ring. POP! It tickles Gorbel’s nose. “It is OURS!” he sings, so loudly that every dolphin’s ears ring like bells.',
  'Now the dolphins and the whales float nose to nose, glaring. “We were here first!” “We are bigger!” Behind them, a baby whale and a baby dolphin are quietly playing tag.',
  'Minnet swims right between them, her lantern trembling. “Excuse me. The hollow is big. Could you share?” “Listen to a SPRAT?” they huff. “We would rather argue all night!”',
  'So Minnet and {name} sit on Glowstone Rock and keep the lanterns lit. The squabble goes on and on. Who is louder? Who is bigger? Who is sleepier? Everyone yawns, but nobody gives in.',
  'Then {name} notices something up in the dark. Shapes. Lots of shapes, circling and circling over the cove, very slowly and very patiently. Gulls.',
  'Their leader is Skerrick Snatchbeak, with one bent tail feather and a bottle-cap badge. “Wait till they’re too tired and swim off sulking,” he whispers. “Then Hush Hollow is MINE. Mine? Mine!”',
  '“The dolphins and whales never listen to me,” sighs Minnet. “I’m too small.” {name} thinks. “Then let’s not tell them,” says {name}. “Let’s show them.”',
  'Up goes the lantern, high and bright! Its glow shines on twenty beady gull eyes. The dolphins look up. The whales look up. Everything goes quiet. “Mine?” squeaks a gull, much more quietly.',
  '“Oh,” says Bertrand slowly. “If we keep squabbling, the gulls get our bed, and we both get nothing.” “Oh dear,” sings Gorbel, quite softly for once. “Better to be friends than that.”',
  'So Bertrand blows one slow bubble that floats up like a little moon. Gorbel sings at whisper size. The whales sway, the dolphins drift, and the soft song fills the cove. It is lovely.',
  '“Sorry, little Minnet,” they say together. “You were right.” Skerrick sulks. “Not mine, then.” But {name} asks, “Wait. Is there room for the gulls on the rock?”',
  'There is room for everyone. The whales curl round the edge like a big blue wall. The dolphins float in the middle. The gulls tuck their heads under their wings on Glowstone Rock.',
  'Then Gorbel sings the names of the stars, as soft as sea foam, and Minnet hums along. Bertrand’s last bubble drifts away. One by one, the lanterns dim.',
  'You are small like Minnet, {name}, and just as brave. Your idea helped the whole sea find its bed. Close your eyes now. Goodnight, little light.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Look, {name}, at the Silver Sea, shining under two round moons. Minnet Flinderling, a sprat no bigger than your thumb, swims from lantern to lantern with a jar of glowing plankton tied to her tail, humming the names of the stars.',
  'Behind Glowstone Rock lies Hush Hollow, a little cove where the water is warm and as still as a cup of milk. Every creature in the sea agrees that it is the very best bed there is.',
  'Here come the dolphins, led by Bertrand Flipwhistle, a gleaming grey dolphin with a gap-toothed grin and a striped sweatband on one flipper. Whenever he feels proud, out pops a perfect bubble ring. He feels proud a lot.',
  'Here come the whales, led by Grandpa Gorbel Deepsong, enormous and slate blue, with a seaweed cape and a starfish pinned on like a medal. He never simply talks. He sings everything, extremely loudly. La-LAAA!',
  '“Hush Hollow is OUR bed tonight!” says Bertrand, so proudly that out pops a bubble ring. POP! It tickles Gorbel right on the nose. “It is OURS!” he sings, so loudly that every dolphin’s ears ring like little bells.',
  'Now the dolphins and the whales float nose to nose, glaring. “We were here first!” “We are bigger!” “We are louder!” Behind them, a baby whale and a baby dolphin are quietly playing tag and having a lovely time.',
  'Minnet swims right between the two big noses, her lantern trembling. “Excuse me. The hollow is very big. Could you share?” “Listen to a SPRAT?” they huff together. “We would rather argue all night long!”',
  'So Minnet and {name} sit on Glowstone Rock and keep the lanterns lit. The squabble goes on and on. Who is louder? Who is bigger? Who is sleepier? Everybody yawns enormous yawns, but nobody gives in.',
  'Then {name} notices something up in the dark, above the lantern light. Shapes. Lots of shapes, circling and circling over the cove, very slowly and very, very patiently. Gulls.',
  'Their leader is Skerrick Snatchbeak, with one bent tail feather and a bottle-cap badge he found on the beach. “Wait till they’re too tired and swim off sulking,” he whispers. “Then Hush Hollow is MINE. Mine? Mine!”',
  '“The dolphins and the whales never listen to me,” sighs Minnet, and her little fins droop. “I’m too small.” {name} thinks hard. “Then let’s not tell them,” says {name}. “Let’s show them.”',
  'Up goes the lantern, high and bright! Its glow shines on twenty beady gull eyes. The dolphins look up. The whales look up. Everything goes completely quiet. “Mine?” squeaks a gull, very much more quietly.',
  '“Oh,” says Bertrand slowly, and not one bubble pops out. “If we keep squabbling, the gulls get our bed, and we both get nothing.” “Oh dear,” sings Gorbel, quite softly for once. “Better to be friends than that.”',
  'So Bertrand blows one slow bubble that floats up like a little moon. Gorbel sings at whisper size. The whales sway, the dolphins drift, and the soft song fills the cove. Who knew? It is lovely.',
  '“Sorry, little Minnet,” they say together. “You were right all along.” Skerrick sulks. “Not mine, then,” he mutters. But {name} asks, “Wait. Is there room for the gulls up on the rock?”',
  'There is room for everyone. The whales curl round the edge like a big blue wall. The dolphins float in the warm middle. The gulls tuck their heads under their wings on top of Glowstone Rock.',
  'Then Gorbel sings the names of the stars, as soft as sea foam, and Minnet hums along in her tiny voice. Bertrand’s last bubble drifts up and away. One by one, the lanterns dim.',
  'You are small like Minnet, {name}, and every bit as brave. Your idea helped the whole sea find its bed tonight. So close your eyes now, and float. Goodnight, little light. Goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Look, {name}, at the Silver Sea, shining like a spoon under two round moons. Minnet Flinderling, a speckled sprat no bigger than your thumb, swims from lantern to lantern with a jar of glowing plankton tied to her tail, humming the name of every star she passes.',
  'Behind Glowstone Rock lies Hush Hollow, a little cove where the water is warm and as still as a cup of milk, and the seaweed sways like curtains. Every creature in the sea agrees that it is the very best bed there is.',
  'Here come the dolphins, led by Bertrand Flipwhistle, a gleaming grey dolphin with a gap-toothed grin and a striped sweatband on one flipper. He is the champion bubble blower of the bay. Whenever he feels proud, out pops a perfect bubble ring. He feels proud a lot.',
  'Here come the whales, led by Grandpa Gorbel Deepsong, enormous and slate blue, with a seaweed cape and a starfish pinned on like a medal. He never simply talks, not even to say pass the krill. He sings everything, extremely loudly. La-LAAA!',
  '“Hush Hollow is OUR bed tonight!” says Bertrand, so proudly that out pops a bubble ring. POP! It tickles Gorbel right on the end of his nose. “It is OURS!” he sings, so magnificently loudly that every dolphin’s ears ring like little bells.',
  'Now the dolphins and the whales float nose to nose at the mouth of the hollow, glaring. “We were here first!” “We are bigger!” “We are louder!” Behind them, a baby whale and a baby dolphin are quietly playing tag and having a perfectly lovely time.',
  'Minnet swims right between the two big noses, her lantern trembling. “Excuse me. The hollow is very big. Could you possibly share?” “Listen to a SPRAT?” they huff, together for once. “We would rather argue all night long!”',
  'So Minnet and {name} sit on Glowstone Rock and keep the lanterns lit. The squabble goes on and on and on. Who is louder? Who is bigger? Who is sleepier? Everybody yawns enormous, wobbly yawns, but nobody will give in.',
  'Then {name} notices something up in the dark, just above the lantern light. Shapes. Lots of shapes, circling and circling over the cove, very slowly and very, very patiently, the way you wait for the last biscuit on the plate. Gulls.',
  'Their leader is Skerrick Snatchbeak, a scruffy gull with one bent tail feather and a bottle-cap badge he found on the beach. “Wait till they’re worn out and swim off sulking,” he whispers to his gang. “Then Hush Hollow is MINE. Mine? Mine!”',
  '“The dolphins and the whales never listen to me,” sighs Minnet, and her little fins droop. “I’m much too small.” {name} thinks hard, chin in hands. “Then let’s not tell them,” says {name} at last. “Let’s show them.”',
  'Up goes the lantern, high and bright! Its golden glow shines on twenty beady gull eyes, all in a row. The dolphins look up. The whales look up. Everything goes completely quiet. “Mine?” squeaks a gull, very much more quietly.',
  '“Oh,” says Bertrand slowly, and for once not one bubble pops out. “If we keep squabbling, the gulls get our bed, and we both get nothing at all.” “Oh dear,” sings Gorbel, quite softly for once. “Better to be friends than that, Bertrand.”',
  'So Bertrand blows one slow bubble that floats up like a little moon. Gorbel sings at whisper size. The whales sway, the dolphins drift, and the soft song fills the cove like warm milk. Who knew? Together, they are lovely.',
  '“Sorry, little Minnet,” they say together. “You were right all along, and we should have listened.” Skerrick sulks. “Not mine, then,” he mutters. But {name} asks, “Wait. Where do gulls sleep? Is there room up on the rock?”',
  'There is room for everyone. The whales curl round the edge like a big blue wall. The dolphins float in the warm middle. The gulls tuck their heads under their wings on top of Glowstone Rock, and Skerrick only says “mine” once, very sleepily.',
  'Then Gorbel sings the names of the stars, as soft as sea foam, and Minnet hums along in her tiny, silvery voice. Bertrand’s last bubble drifts up and away. One by one, the lanterns dim, and the Silver Sea breathes slow.',
  'You are small like Minnet, {name}, and every bit as brave. Your idea helped the whole sea find its bed tonight. So close your eyes now, and float on the warm, still water of your own pillow. Goodnight, little light. Goodnight.',
];

export default {
  id: 'minnet-flinderling-and-the-very-loud-bedtime',
  title: 'Minnet Flinderling and the Very Loud Bedtime (La-LAAA!)',
  mood: 'bedtime',
  genre: 'fablesTogether',
  voice: 'tender-lyrical',
  touches: ['small-outsmarts-big', 'grumpy-heart', 'slow-down'],
  source: {
    tale: 'The Dolphins, the Whales, and the Sprat + The Lion and the Boar',
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'The bubble-blowing dolphins and the opera-singing whales both want Hush Hollow for bed, and nobody will listen to a sprat. But somebody is waiting up in the dark for them to give up… A soft, funny bedtime book where {name} lifts the lantern.',
  lesson:
    'Squabbling only helps the sneaky ones. Make up, share, and listen to the small voices too.',
  artStyle:
    'Soft, glowing watercolor and white gouache on deep indigo paper, with gentle grainy texture, like a lullaby you can see: inky navy and teal water, two pearly moons, warm golden lantern light in little round pools, and pale sea-foam white. Pages grow darker, rounder and stiller toward the end. Glowstone Rock is a round, mossy rock with a string of small glass sea lanterns; Hush Hollow is a calm cove behind it with curtains of swaying seaweed. Minnet Flinderling is a tiny silver sprat speckled with freckle-like dots, big round dark eyes, one slightly bent fin, and a small glass jar of glowing green-gold plankton tied to her tail with a ribbon of kelp; she is always drawn tiny. Bertrand Flipwhistle is a sleek, gleaming grey dolphin with a gap-toothed grin and a red-and-white striped sweatband on one flipper; perfect silver bubble rings pop out of his blowhole whenever he is proud. Grandpa Gorbel Deepsong is a vast, slate-blue whale with kind crinkly eyes, a long cape of green seaweed and an orange starfish pinned on his chest like a medal; when he sings, curly musical lines pour from his mouth and are huge, then tiny by the end. Skerrick Snatchbeak is a scruffy, skinny gull with one bent tail feather and a shiny bottle-cap badge, leading a gang of beady-eyed gulls who are cheeky, never fierce. A baby whale and a baby dolphin play tag in the background of every argument page. The child sits on Glowstone Rock in pyjamas with a lantern.',
  scenes: [
    'Two pearly moons over the Silver Sea; tiny Minnet the sprat lighting a string of glass lanterns on Glowstone Rock, the child sitting beside her holding a lantern.',
    'Hush Hollow behind the rock: a calm, glassy cove with seaweed curtains, warm and still, starlight on the water.',
    'Bertrand Flipwhistle and his pod arriving, a proud silver bubble ring popping from his blowhole, his striped sweatband showing.',
    'Grandpa Gorbel Deepsong and the whales arriving, his seaweed cape trailing, huge curly music lines bursting from his mouth.',
    'A bubble ring popping on Gorbel’s nose, his giant “OURS!” in curly music lines making the dolphins clutch their ears.',
    'Dolphins and whales nose to nose, glaring; behind them a baby whale and baby dolphin happily playing tag.',
    'Tiny Minnet between two huge noses, her plankton jar trembling, both sides huffing down at her.',
    'The child and Minnet on the rock keeping the lanterns lit, while dolphins and whales yawn huge yawns mid-argument.',
    'The child looking up and spotting shadowy shapes circling in the dark sky above the lantern light.',
    'Skerrick Snatchbeak whispering to his gang, bent tail feather and bottle-cap badge, wings rubbing together.',
    'Minnet drooping her fins; the child thinking hard, chin in hands, a lantern at the ready.',
    'The child lifting the lantern high: golden light catching twenty beady gull eyes in a row; every dolphin and whale looking up, mouths open.',
    'Bertrand and Gorbel side by side, realising; no bubbles at all; Gorbel singing tiny music lines.',
    'One slow silver bubble floating up like a little moon; tiny soft music lines; whales swaying, dolphins drifting.',
    'Dolphins and whales bowing to Minnet; Skerrick sulking on the rock; the child asking about the gulls.',
    'Everyone settled: whales curled round the cove like a blue wall, dolphins in the middle, gulls tucked in on the rock.',
    'Gorbel singing star names, Minnet humming, lanterns dimming one by one, the baby whale and baby dolphin asleep together.',
    'The child asleep in bed, a small glowing jar on the windowsill and two moons outside, the Silver Sea calm and still.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'Nobody will share, and Minnet is a bit sad. What should {name} do: hum a star song with Minnet, or hold up another lantern?',
      options: [
        {
          icon: '🎵',
          label: 'Hum a star song',
          line: '{name} hums a star song with Minnet, to feel brave.',
        },
        {
          icon: '🏮',
          label: 'Hold a lantern',
          line: '{name} holds up another lantern, to keep the dark away.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'How should {name} show everyone the gulls: lift the lantern high, or swing it in a slow circle?',
      options: [
        {
          icon: '⬆️',
          label: 'Lift it high',
          line: '{name} lifts the lantern as high as it can go.',
        },
        {
          icon: '🔄',
          label: 'Swing a slow circle',
          line: '{name} swings the lantern in a big, slow circle.',
        },
      ],
    },
  ],
} satisfies StarterStory;
