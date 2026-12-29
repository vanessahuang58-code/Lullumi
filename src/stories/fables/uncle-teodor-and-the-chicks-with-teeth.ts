import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Nurse {name}! Next!”',
  '“Uncle, a hen!”',
  '“Not—yours!” Zoom!',
  'Crack! Chicks with teeth?!',
  'Snip! Snap! Poor Brian!',
  '“Crocodiles?!”',
  'Splash! Nip! “Ow!”',
  'Snap! Bye, feathers!',
  '“Snickle? Snappet?”',
  'Parade! Left, right!',
  '“My babies!”',
  '“Told you.”',
  '“Uncle, a melon!”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Uncle Teodor are in the garden. They play doctor with the vegetables! “Nurse {name}, this potato is hurt,” he says.',
  'Queenie the hen sits by the pond. She sits on four long eggs. They’re not her eggs! But she’ll sit on anything that’s round.',
  'A bird flies past, very fast. “Those are NOT—” zoom! “—your eggs!” But Queenie won’t listen to her.',
  'Crack! The eggs open. Out come four green babies, with tiny teeth! “They’re my chicks!” says Queenie. But chicks don’t have teeth!',
  'Snip, snap! The babies bite the seeds. They bite Uncle’s shoes too! “They’re just hungry,” says Queenie.',
  '“What will they be when they grow up?” asks {name}. Uncle looks in his book. “Oh dear,” he says. “They’ll be crocodiles!”',
  'Splash! One baby falls in the water. Uncle picks it up. Nip! It bites him. “I was HELPING you!” he says. But it doesn’t know that.',
  'Snap! They bite off Queenie’s tail feathers! She sits down. “Maybe they’re not chicks,” she says. “Maybe that bird was right.”',
  '{name} hears a sad voice by the river. “Where are my babies?” it calls. “Uncle! That’s their mum!”',
  '“Let’s have a parade!” says Uncle. Queenie walks in front, and the babies walk behind her. They all go down to the river.',
  'There’s their mum! She’s a crocodile as long as a bus! She hugs all her babies. “Thank you for taking care of them, kind hen!”',
  'The bird comes back. “I told you so,” she says. “You did,” says Queenie. “Next time, I’ll look before I sit!”',
  'Now Queenie is home again. “Uncle, she’s sitting on a melon!” says {name}. “I know it’s a melon,” says Queenie. “I looked!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Nurse {name}, this potato has a bump,” says Uncle Teodor, in his doctor voice. “Plaster, please!” It’s Egg Hospital day at the allotment.',
  '“Uncle, there’s a real patient!” By the pond sits Queenie the hen, on four long, leathery eggs. “She sits on anything round,” sighs Uncle.',
  'A swallow zooms past without stopping. “Those—” zoom “—are NOT—” zoom “—yours!” Queenie fluffs up. “Mind your own nest!”',
  'Crack, crack! Out come four little green babies with yellow eyes and tiny teeth. “My fluffy chicks,” coos Queenie. “Uncle, they aren’t fluffy.”',
  'Snip, snap! The babies bite the seed packets, Uncle’s bootlaces and Brian the marrow. “Growing chicks,” says Queenie. “Poor Brian,” says Uncle.',
  'The swallow zooms by. “When they’re—” zoom “—BIG—” zoom “—SNAP!” “What will they grow into?” asks {name}. Uncle checks his book. “Ah. Crocodiles.”',
  'Splash! One baby tumbles into the water butt. Uncle fishes it out, and it nips his thumb. “I was HELPING!” “It doesn’t know that,” says {name}.',
  'Snap! There go Queenie’s best tail feathers. She sits on an upside-down flowerpot, very ruffled. “Perhaps that swallow had a teeny point.”',
  '{name} hears a big, sad voice from the river. “Snickle? Snappet? Nipper? Gnash?” “Uncle! Someone has lost four babies!”',
  '“New game,” says Uncle. “Crocodile Parade!” Queenie leads, the babies snap along behind, and {name} keeps everyone in a line.',
  'At the river waits Mrs Mudsmile, a crocodile as long as a bus. “Thank you, kind hen!” Her babies nibble her chin. She doesn’t mind.',
  'The swallow lands for the very first time. “Told you.” Queenie nods. “Next time, I’ll look before I sit. And I’ll listen.”',
  'Back home, Queenie settles down again. “Uncle, that’s a melon,” says {name}. “I looked,” says Queenie. “It’s a melon. It’s comfy.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“Nurse {name}, this potato has a bump,” says Uncle Teodor in his best doctor voice. “Plaster, please!” It’s Egg Hospital day at the Moonbeam Allotments, and Brian the marrow is waiting his turn.',
  '“Uncle, there’s a real patient!” says {name}. By the pond sits Queenie the hen, on four long, leathery eggs. “Ah,” sighs Uncle. “Queenie sits on anything round. Last week it was a cabbage called Big Sue.”',
  'A swallow zooms past without stopping, because swallows never stop. “Those—” zoom “—are NOT—” zoom “—yours!” Queenie fluffs up like a cushion. “Mind your own nest, thank you!”',
  'Crack, crack, crack, crack! Out come four little green babies with yellow eyes and very tiny teeth. “My fluffy chicks,” coos Queenie. “Uncle,” whispers {name}, “they aren’t fluffy.” “Fluffy on the inside,” says Uncle.',
  'Snip, snap! The babies bite the seed packets, Uncle’s bootlaces and poor Brian the marrow. “They’re just growing chicks,” says Queenie. Uncle pats the marrow. “Be brave, Brian.”',
  'The swallow zooms by again. “When they’re—” zoom “—BIG—” zoom “—SNAP!” “What will they grow into, Uncle?” asks {name}. Uncle flips through his creature book. “Ah. Crocodiles. Big ones.”',
  'Splash! One baby tumbles into the water butt. Uncle fishes it out with both hands, and it nips his thumb like a clothes peg. “I was HELPING!” “It doesn’t know that, Uncle,” says {name}. “It’s a crocodile.”',
  'Snap! There go Queenie’s best tail feathers. She sits on an upside-down flowerpot, very ruffled and very grumpy. “Perhaps,” she mutters, “that swallow had a teeny, tiny point.”',
  'Then {name} hears a big, sad voice from down by the river. “Snickle? Snappet? Nipper? Gnash? Where are my eggs?” “Uncle!” says {name}. “Somebody has lost four babies!”',
  '“New game,” says Uncle. “Crocodile Parade!” Queenie marches in front, the babies snip-snap along behind, Uncle hums a marching tune, and {name} keeps everybody in a line.',
  'At the river waits Mrs Mudsmile, a crocodile as long as a bus, with happy tears rolling down her nose. “Thank you, kind hen!” Snip, snap, her babies nibble her chin. She doesn’t mind one bit.',
  'Then the swallow lands, for the very first time. “Told you,” she puffs. Queenie nods slowly. “Next time I’ll look before I sit. And I’ll listen to friends who whizz by.”',
  'Back at the allotment, Queenie settles down again. “Uncle, that’s a melon,” says {name}. “I looked,” says Queenie. “It’s a melon. It’s very comfy.” Uncle grins. “Same time next week, Nurse {name}?”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“Nurse {name}, this potato has a nasty bump,” says Uncle Teodor in his best doctor voice. “Plaster, please!” It’s Egg Hospital day at the Moonbeam Allotments, and Brian the marrow is waiting patiently for his turn.',
  '“Uncle, there’s a real patient!” says {name}. By the pond sits Queenie the hen, on four long, leathery, speckly eggs. “Ah,” sighs Uncle. “Queenie sits on anything round. Last week it was a cabbage called Big Sue.”',
  'A swallow zooms past without stopping, because swallows never, ever stop. “Those—” zoom “—are NOT—” zoom “—yours!” Queenie fluffs up like a cushion. “Mind your own nest, thank you very much!”',
  'Crack, crack, crack, crack! Out come four little green babies with yellow eyes and very tiny, very pointy teeth. “My fluffy chicks,” coos Queenie. “Uncle,” whispers {name}, “they aren’t fluffy.” “Fluffy on the inside,” says Uncle.',
  'Snip, snap! The babies bite the seed packets, Uncle’s bootlaces, the watering can and poor Brian the marrow. “They’re just growing chicks,” says Queenie proudly. Uncle pats the marrow. “Be brave, Brian.”',
  'The swallow zooms by again. “When they’re—” zoom “—BIG—” zoom “—SNAP!” “What will they grow into, Uncle?” asks {name}. Uncle flips through his big creature book and goes pale. “Ah. Crocodiles. Big ones.”',
  'Splash! One baby tumbles into the water butt. Uncle fishes it out with both hands, and it nips his thumb, just like a clothes peg. “Ow! I was HELPING!” “It doesn’t know that, Uncle,” says {name}. “It’s a crocodile.”',
  'Snap! There go Queenie’s best tail feathers. She sits on an upside-down flowerpot, very ruffled and very grumpy, with her bottom quite bare. “Perhaps,” she mutters, “that swallow had a teeny, tiny point.”',
  'Then {name} hears a big, sad voice from down by the river. “Snickle? Snappet? Nipper? Gnash? Where are my eggs?” “Uncle!” says {name}, tugging Uncle’s sleeve. “Somebody has lost four babies!”',
  '“New game,” says Uncle. “Crocodile Parade!” Queenie marches in front, the babies snip-snap along behind, Uncle hums a marching tune on a carrot, and {name} keeps everybody in a nice straight line.',
  'At the river waits Mrs Mudsmile, a crocodile as long as a bus, with happy tears rolling down her nose. She scoops up her babies. “Thank you, kind hen!” Snip, snap, they nibble her chin. Her scales are thick. She doesn’t mind.',
  'Then the swallow lands, for the very first time all day. “Told you,” she puffs. Queenie nods slowly. “Next time, I’ll look carefully before I sit on anything. And I’ll listen to friends who whizz by.”',
  'Back at the allotment, Queenie settles down again. “Uncle, that’s a melon,” says {name}. “I looked,” says Queenie. “It’s a melon. I know exactly what it is. It’s very comfy.” Uncle grins. “Same time next week, Nurse {name}?”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '“Nurse {name}, this potato has a nasty bump,” says Uncle Teodor in his very best doctor voice. “Plaster, please!” It’s Egg Hospital day at the Moonbeam Allotments, under the pale ringed moon, and Brian the marrow is waiting patiently for his turn.',
  '“Uncle, there’s a real patient!” says {name}. By the pond sits Queenie the hen, on four long, leathery, speckly eggs. “Ah,” sighs Uncle. “Queenie sits on anything round. Last week it was a cabbage called Big Sue. Before that, my doorknob.”',
  'A swallow zooms past without stopping, because swallows never, ever stop. “Those—” zoom “—are NOT—” zoom “—yours!” Queenie fluffs up like a cushion on a windy day. “Mind your own nest, thank you very much!”',
  'Crack, crack, crack, crack! Out come four little green babies with yellow eyes and very tiny, very pointy teeth. “My fluffy chicks,” coos Queenie. “Uncle,” whispers {name}, “they aren’t fluffy.” “They’re fluffy on the inside,” whispers Uncle.',
  'Snip, snap! The babies bite the seed packets, Uncle’s bootlaces, the watering can and poor Brian the marrow. “They’re just growing chicks,” says Queenie proudly. Uncle pats the marrow’s nibbled end. “Be brave, Brian. Be very brave.”',
  'The swallow zooms by again. “When they’re—” zoom “—BIG—” zoom “—SNAP!” “What will they grow into, Uncle?” asks {name}. Uncle flips through his big creature book, finds the right page and goes rather pale. “Ah. Crocodiles. Very big ones.”',
  'Splash! One baby tumbles into the water butt. Uncle fishes it out with both hands, and it nips his thumb, just like a clothes peg. “Ow! I was HELPING!” “It doesn’t know that, Uncle,” says {name} kindly. “It’s a crocodile. That’s what they do.”',
  'Snap! There go Queenie’s best tail feathers. She sits on an upside-down flowerpot, very ruffled and very grumpy, with her bottom quite bare in the breeze. “Perhaps,” she mutters crossly, “that swallow had a teeny, tiny point.”',
  'Then {name} hears a big, sad, booming voice from down by the river. “Snickle? Snappet? Nipper? Gnash? Where have my eggs gone?” “Uncle!” says {name}, tugging Uncle’s sleeve. “Somebody has lost four babies, and I think we’ve got them!”',
  '“New game,” says Uncle. “Crocodile Parade!” Queenie marches proudly in front, the babies snip-snap along behind, Uncle hums a marching tune through a hollow carrot, and {name} keeps everybody in a nice, straight, snappy line.',
  'At the river waits Mrs Mudsmile, a crocodile as long as a bus, with happy tears rolling down her enormous nose. She scoops up her babies. “Thank you, kind hen!” Snip, snap, they nibble her chin. Her scales are thick. She doesn’t mind at all.',
  'Then the swallow lands, for the very first time all day, and folds her wings. “Told you,” she puffs. Queenie nods slowly. “Next time, I’ll look carefully before I sit on anything at all. And I’ll listen to friends who whizz by.”',
  'Back at the allotment, Queenie settles down once more. “Uncle, that’s a melon,” says {name}. “I looked,” says Queenie. “It’s a melon. I know exactly what it is, and it won’t snap. It’s very comfy.” Uncle grins. “Same time next week, Nurse {name}?”',
];

export default {
  id: 'uncle-teodor-and-the-chicks-with-teeth',
  title: 'Uncle Teodor and the Chicks With Teeth (Snip, Snap!)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'grumpy-heart', 'big-little-moments'],
  source: { tale: 'The Hen and the Swallow', origin: 'Aesop’s Fables (Townsend no. 282)' },
  blurb:
    'Egg Hospital at Uncle Teodor’s allotment gets real when Queenie the hen, who sits on anything round, hatches four very un-fluffy chicks with very pointy teeth. Luckily {name} knows how to lead a parade.',
  lesson:
    'Before you look after something, find out what it will grow into, and listen when a friend warns you.',
  artStyle:
    'Chunky, cheerful wax-crayon and cut-paper collage with visible scissor edges, seed-packet scraps and crayon scribble textures, in fresh pea green, tomato red, sunflower yellow, soil brown and pond blue, with a pale ringed moon hanging low in the daytime sky over the Moonbeam Allotments. Uncle Teodor is a tall, gangly man with a bushy ginger beard, a green knitted waistcoat, a toy doctor’s stethoscope round his neck and a plaster on his thumb after page 7. Queenie is a plump, proud, chestnut-brown hen with a red comb and a fabulous fan of tail feathers, which are missing after page 8, leaving a comically bare bottom. Swizzle the swallow is a sleek navy-and-white swallow drawn mostly as a blur with zoom lines, only seen still on page 12. The babies are four small, bright green crocodiles with big yellow eyes and tiny white teeth. Mrs Mudsmile is an enormous, smiling olive crocodile with happy tears. Brian is a large striped marrow with a face drawn on in felt pen and growing nibble marks. Big Sue the cabbage appears in the background.',
  scenes: [
    'The allotment under a ringed moon: the child as Nurse with a toy plaster, Uncle Teodor with a stethoscope examining a bandaged potato; Brian the marrow waiting in a row.',
    'By the pond, Queenie the hen sitting proudly on four long, leathery eggs; Uncle sighing; Big Sue the cabbage in the background.',
    'A swallow blurring past in zoom lines, beak open mid-word; Queenie fluffed up like a cushion.',
    'Eggs cracking: four little green crocodiles with yellow eyes and tiny teeth; Queenie cooing; the child whispering to Uncle.',
    'The babies snapping at seed packets, bootlaces, a watering can and Brian the marrow; Uncle comforting Brian.',
    'Uncle reading a big creature book, going pale at a crocodile picture; the swallow zooming past again.',
    'Uncle lifting a baby crocodile out of the water butt, the baby clamped onto his thumb like a clothes peg.',
    'Queenie on an upside-down flowerpot with no tail feathers, looking ruffled; feathers drifting; babies looking innocent.',
    'The child cupping an ear toward the river, where a huge worried crocodile is calling.',
    'A parade down the lane: Queenie leading, four babies snapping behind, Uncle humming through a carrot, the child keeping the line.',
    'At the river, Mrs Mudsmile hugging her babies, happy tears; the babies nibbling her chin; Queenie bowing.',
    'The swallow standing still on a fence post for the first time; Queenie nodding.',
    'Back at the allotment: Queenie sitting contentedly on a melon; the child laughing; Uncle grinning with a plaster on his thumb.',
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
      ask: 'What should Nurse {name} give the bumpy potato: a plaster or a get-well hug?',
      options: [
        { icon: '🩹', label: 'A plaster', line: '{name} sticks on a plaster. All better!' },
        { icon: '🤗', label: 'A get-well hug', line: '{name} hugs the potato. All better!' },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} get ready for the trip to the river: pull on wellies, or grab a drum?',
      options: [
        { icon: '🥾', label: 'Pull on wellies', line: '{name} pulls on big green wellies.' },
        { icon: '🥁', label: 'Grab a drum', line: '{name} grabs a little drum.' },
      ],
    },
  ],
} satisfies StarterStory;
