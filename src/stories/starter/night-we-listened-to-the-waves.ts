import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, Selina! Hello, {name}!',
  'A mat for baby Mina.',
  'A map of the sea.',
  'Splash! A water fish!',
  'Selina lifts the water. Wow!',
  'Birds fly home to land.',
  'Dark clouds. Splash, splash, splash!',
  '“Shhh. Feel the waves.”',
  'Pop! Pop! Splashy water.',
  '{name} whispers, “Up. Down.”',
  'Up… down. Calm water.',
  'Up… down… bump!',
  'The bump means land!',
  'Water lights! Hello, everyone!',
  'A tiny water fish for baby.',
  'Up… down. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is going on a boat trip with Selina and her Uncle Benson. Selina loves to talk, and she has water magic! When she talks, drops of water float up and dance.',
  'They are sailing to the next island, because baby Mina turns one tomorrow! Selina has a present for her. It is a little mat to sleep on.',
  'First, Uncle shows them a map made of sticks and shells. Each shell is an island. The sticks show how the waves move around the islands.',
  'Then they push the boat into the sea, and off they go! “I like fish!” says Selina. Pop! The water turns into a little fish. It swims in the air around {name}!',
  'Soon they are far out at sea. “Look at this!” says Selina. She lifts her hands, and a ribbon of water goes up and over the boat, like a rainbow.',
  'In the evening, white birds fly over. “They are going home to land to sleep,” says Uncle. “We can follow them to the island.”',
  'But then it gets dark, and they can’t see the birds or the stars. Selina is worried, so she talks very fast. Her magic goes wild! Splash, splash, splash!',
  '“The waves can help us find the island,” says Uncle. “Near an island, there is a little bump in the waves. But we can’t feel it with all this splashing.”',
  'So they lie down in the boat, and Selina tries to be quiet. But she just can’t stop talking! Every time she says a word, the water jumps. Pop! Pop!',
  '{name} has an idea. “You can talk, but talk slowly, like the waves,” says {name}. “When the boat goes up, say up. When it goes down, say down.”',
  '“Up,” whispers Selina. “Down,” whispers {name}. They say it again and again. Selina feels calm, so her magic gets calm, too. The splashing stops.',
  'Up… down… up… down… bump! “I felt a bump!” says {name}. Now that the water is calm, they can feel a little wave tap the side of the boat.',
  '“Well done!” says Uncle. “The waves bump into each other when they go around an island. So the island must be near!” He turns the boat that way.',
  'Then they see lights on a beach. They found the island! Selina lifts up her hands. Shiny drops of water float up like little lamps, and the family waves hello.',
  'Baby Mina is already in bed. Selina puts the little mat beside her. Then she whispers, “Fish,” and a tiny water fish swims over the bed. Baby Mina smiles.',
  'Now {name} lies down to sleep, too. It still feels like the boat is rocking. Up… down. Up… down. Goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Uncle Benson’s canoe waits on the warm sand. It is a long, thin boat with a sail. {name} is going on a trip with Uncle and Selina. Selina talks all day long, and she has water magic. When she talks, drops of water float up and dance!',
  'They live on an island in the Marshall Islands, with sea all around. Tomorrow, on the next island, baby Mina turns one. Selina is bringing her a little mat to sleep on.',
  'Uncle shows them a map made of thin sticks and shells. “Each shell is an island,” he says. “The sticks show how the waves bend when they go around it.”',
  'They push the canoe into the water. “I hope there are fish at the party,” says Selina. Pop! A little fish made of water jumps up. It swims through the air, all the way around {name}’s head.',
  'Soon they are far out at sea, and the waves are long and slow. “Watch!” says Selina. She lifts both hands, and a ribbon of water rises up. It goes over the canoe like a bridge, and not one drop falls on them.',
  'The sun gets low. White birds fly over the canoe, all going the same way. “They go home to land to sleep,” says Uncle. “If we follow them, we will find the island.”',
  'Then it gets dark. They can’t see the birds, and clouds cover the stars. Selina is worried, so she talks faster and faster. Her magic goes wild, too. Splash! Splosh! Water jumps up all around the canoe.',
  '“I have a radio and a compass, just in case,” says Uncle. “But the waves can tell us where the island is. Near land, there is a small bump in them. We have to lie still to feel it, and the water has to be calm.”',
  'They lie down on the wooden deck. “I’ll be quiet,” says Selina. Pop! “Am I quiet now?” Pop! “How about now?” Pop, pop! Every word makes the water jump.',
  '{name} squeezes Selina’s hand. “You don’t have to stop talking,” says {name}. “Just talk slowly, like the waves. When the boat goes up, say up. When it goes down, say down.”',
  '“Up,” whispers Selina. “Down,” whispers {name}. They say it slowly, over and over. Selina’s worry gets smaller, and so do the splashes. At last, the water around the canoe is smooth and quiet.',
  'Up… down. Up… down… bump. “Wait!” says {name}. “I felt a little bump, and it wasn’t Selina’s magic. A small wave hit the side of the boat!”',
  '“Well done!” says Uncle. “When big waves go around an island, they bend and bump into each other. So a bump means land is near.” He turns the canoe toward the bumps.',
  'The clouds move away, and they see lights on a beach. They found the island! Selina lifts her hands, and a hundred shiny drops float up like tiny lamps. “Iokwe!” call the family. That means hello.',
  'Baby Mina is almost asleep. Selina puts the little mat beside her and whispers the whole story. As she whispers, a tiny water fish and a tiny water bird rise from a cup and swim over the bed.',
  '{name} lies down on a soft mat, too. It still feels like the canoe is rocking. Up… down. Up… down. In the cup, one last drop of water goes to sleep. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Uncle Benson’s canoe waits on the warm sand. It is a long, thin boat with a tall sail, and a wooden float on one side to stop it from tipping over. Selina is already talking to {name}. Selina has water magic. Whenever she talks, drops of water float up and dance along to her words.',
  'Selina lives in the Marshall Islands, where the sea is all around. Tomorrow, on the next island, her cousin Mina turns one. A first birthday here is a very big party. Selina is bringing her a small woven mat to sleep on.',
  'Before they go, Uncle takes a strange map off the wall. It is made of thin sticks tied together, with little shells here and there. “Each shell is an island,” he says. “The bent sticks show how waves curve when they go around one.”',
  'The map stays at home, because Uncle knows it by heart. They push the canoe into the water. “I hope there’ll be fish at the party,” says Selina. Pop! A little fish made of water leaps up and swims through the air, all the way around {name}’s head.',
  'Soon they are out on the open sea, where the waves are long and smooth. “Watch this!” says Selina. She lifts both hands, and a shining ribbon of water rises out of the sea. It curves right over the canoe like a bridge, and not one drop falls on them.',
  'The sun slides low and turns the water gold. White birds pass over the canoe, all flying the same way. “They fish out here all day,” says Uncle, “but they go home to land to sleep. So if we follow them, they’ll show us where the island is.”',
  'Then it gets too dark to see the birds, and clouds hide the stars. How will they find the way? Selina is worried, so she talks faster and faster, and her magic goes wild. Splash! Splosh! All around the canoe, the water hops and jumps.',
  '“There’s a radio and a compass in my box, just in case,” says Uncle, as calm as can be. “But the waves can tell us where the island is. Near land, there’s a small bump in them. To feel it, we need to lie still, and we need the water to be calm.”',
  'They lie down on the smooth wood. “I’ll be quiet,” says Selina. Pop! goes the water. “Is this quiet?” Pop! “What about now?” Pop, pop! Every single word makes it jump. She claps both hands over her mouth. “Mow?” Splosh.',
  '{name} takes one of Selina’s hands and thinks. “You don’t have to stop talking,” says {name}. “Your magic does what your words do. So use slow words. When the boat goes up, say up. When it goes down, say down.”',
  '“Up,” whispers Selina. “Down,” whispers {name}. Up… down. Up… down. Her words get slow, and her breath gets slow, and one by one the jumping drops sink back into the sea. The water around the canoe goes as smooth as glass.',
  'Up… down. Up… down… bump. {name} lies very still. There it is again! Up… down… bump. “That wasn’t Selina’s magic,” whispers {name}. “It’s a real little wave, and it’s tapping the side of the boat.”',
  'Uncle puts his hand flat on the wood, and he smiles in the dark. “When waves meet an island, they bend around it,” he says. “On the other side, they bump into each other. That’s the bump you felt. Land is near!” He turns the canoe toward it.',
  'The clouds open, and there are the stars, and under them a row of lights on a beach. Selina lifts her hands and says one soft word: “Shine.” A hundred drops float up, each with a star inside it, to light the way. “Iokwe!” call the aunties. It means hello, and it means love, too.',
  'Baby Mina is almost asleep. Selina lays the small woven mat beside her. Then she tells her the whole story in a tiny whisper, and out of a cup of water rise a tiny fish, a tiny bird and a tiny boat. They sail once around the bed. Mina smiles and shuts her eyes.',
  '{name} lies down on a soft mat next to Selina. Outside, the waves go shhh on the sand. It still feels as if the canoe is rocking. Up… down. Up… down. In the cup, the last little drop of water settles down to sleep. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Uncle Benson’s canoe waits on the warm sand. It is a long, thin boat with a tall sail, and a wooden float reaches out on one side to stop it from tipping over. Selina is already talking to {name}. Selina has water magic, you see, and it lives in her words. Whenever she talks, drops of water float up and dance along.',
  'Selina lives in the Marshall Islands, where thin green islands lie like necklaces on a very big sea. Tomorrow, on the next island, her cousin Mina turns one. A first birthday here is a great big party, and Selina is bringing her a small woven mat to sleep on.',
  'Before they go, Uncle takes a strange map off the wall. It is made of thin sticks tied together, some straight and some bent, with little shells here and there. “Each shell is an island,” he says. “The bent sticks show how the waves curve when they go around one. You don’t need magic to read it. You need practice.”',
  'The map goes back on its nail, because Uncle knows it by heart. They push the canoe into the water. “I hope there’ll be fish at the party,” says Selina. Pop! A little fish made of water leaps up and swims through the air, all the way around {name}’s head, and drips on Uncle.',
  'Soon they are out on the open sea, where the waves are long and smooth and slow. “Watch this!” says Selina. She lifts both hands, and a shining ribbon of water rises out of the sea. It curves right over the canoe like a bridge, with the sun inside it, and not one drop falls on them.',
  'The sun slides low and turns the water gold. White birds pass over the sail, all flying the same way. “They fish out here all day,” says Uncle, “but they go home to land to sleep. If we follow them in the evening, they’ll show us where the island is.”',
  'Then it gets too dark to see the birds, and clouds roll over the stars. How will they find the way? Selina is worried, so she talks faster and faster, about soup, about shoes, about nothing. And her magic goes as wild as her words. Splash! Splosh! All around the canoe, the water hops and jumps.',
  '“There’s a radio and a compass in my box, just in case,” says Uncle, as calm as can be. “But the waves can tell us where the island is. Near land, there’s a small bump in them. My grandfather could feel it with his eyes shut. To find it, we need to lie still, and we need the water to be calm.”',
  'They lie down on the smooth wood. “I’ll be quiet,” says Selina. Pop! goes the water. “Is this quiet?” Pop! “What about now?” Pop, pop! Every single word makes it jump. She claps both hands over her mouth. It is silent for one whole second. “Mow?” Splosh.',
  '{name} takes one of Selina’s hands and thinks. “You don’t have to stop talking,” says {name}. “Your magic does whatever your words do. Fast words make splashes. So let’s try slow ones. When the boat goes up, say up. When it goes down, say down. I’ll do it with you.”',
  '“Up,” whispers Selina. “Down,” whispers {name}. Up… down. Up… down. Her words get slow, and her breath gets slow, and the worry begins to drift away. One by one, the jumping drops sink back into the sea, until the water around the canoe is as smooth as glass.',
  'Up… down. Up… down… bump. {name} lies very still. There it is again! Up… down… bump. “That wasn’t Selina’s magic,” whispers {name}. “It’s a real little wave, and it keeps tapping the side of the boat, just here.” Selina nods. She felt it, too.',
  'Uncle puts his hand flat on the wood, and he smiles in the dark. “When waves meet an island, they bend around it,” he says, “and on the other side they bump into each other. That’s the bump you felt. It means land is near.” He turns the canoe toward it.',
  'The clouds open, and there are all the stars at once, and under them a row of lanterns on a beach. Selina lifts her hands and says one soft word: “Shine.” A hundred drops float up, each with a star inside it, to light the way. “Iokwe!” call the aunties, waving. It means hello, and it means love, too.',
  'Baby Mina is almost asleep, with one fist in the air. Selina lays the small woven mat beside her. Then she tells her the whole story in the tiniest whisper, and out of a cup of water rise a tiny fish, a tiny bird and a tiny boat. They sail once around the bed. Mina smiles and shuts her eyes.',
  '{name} lies down on a soft mat next to Selina, who is asleep in the middle of a word. Outside, the waves go shhh on the sand. It still feels as if the canoe is rocking. Up… down. Up… down. In the cup, the last little drop of water settles down to sleep. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Uncle Benson’s canoe waits on the warm sand. It is a long, thin boat with a tall sail, and a wooden float reaches out on one side to stop it from tipping over. Selina is already talking. She was talking when {name} arrived, and possibly before that. Selina has water magic, you see, and it lives in her words. Whenever she talks, drops of water float up and dance along.',
  'Selina lives in the Marshall Islands, where thin green islands lie like necklaces on a very big sea. Tomorrow, on the next island, her cousin Mina turns one. A first birthday here is a great big party, with singing and speeches, and Selina is bringing her a small woven mat to sleep on.',
  'Before they go, Uncle takes a strange map off the wall. It is made of thin sticks tied together, some straight and some bent, with little shells here and there. “Each shell is an island,” he says. “The bent sticks show how the waves curve when they go around one. Long ago, captains kept these maps a careful secret. You don’t need magic to read them. You need practice.”',
  'The map goes back on its nail, because Uncle knows it by heart. “In my head, it can’t get wet,” he says. They push the canoe into the water. “I hope there’ll be fish at the party,” says Selina. Pop! A little fish made of water leaps up and swims through the air, all the way around {name}’s head, and drips on Uncle. He is used to it.',
  'Soon they are out on the open sea, where the waves are long and smooth and slow. “Watch this!” says Selina. She lifts both hands, and a shining ribbon of water rises out of the sea. It curves right over the canoe like a bridge, with the sun inside it and one surprised fish, and not a single drop falls on them.',
  'The sun slides low and turns the water gold. White birds pass over the sail, all flying the same way. “They fish out here all day,” says Uncle, “but they go home to land to sleep. In the morning, a bird could be going anywhere. In the evening, it will show you where the island is.”',
  'Then it gets too dark to see the birds, and clouds roll over the stars. How will they find the way? Selina is worried, so she talks faster and faster, about soup, about shoes, about whether fish have eyebrows. And her magic goes as wild as her words. Splash! Splosh! All around the canoe, the water hops and jumps like popcorn.',
  '“There’s a radio and a compass in my box, just in case,” says Uncle, as calm as can be. “But the waves can tell us where the island is. Near land, there’s a small bump in them. My grandfather could feel it with his eyes shut, and he taught me. To find it, we need to lie still, and we need the water to be calm.”',
  'They lie down on the smooth wood. “I’ll be quiet,” says Selina. Pop! goes the water. “Is this quiet?” Pop! “What about now?” Pop, pop! Every single word makes it jump. She claps both hands over her mouth. For one whole second, there is perfect silence on the Pacific Ocean. “Mow?” Splosh.',
  '{name} takes one of Selina’s hands and thinks. “You don’t have to stop talking,” says {name}. “Your magic does whatever your words do. Fast words make splashes. So let’s try slow ones. When the boat goes up, say up. When it goes down, say down, and nothing about eyebrows. I’ll do it with you.”',
  '“Up,” whispers Selina. “Down,” whispers {name}. Up… down. Up… down. Her words get slow, and her breath gets slow, and the worry slips off the back of the canoe and drifts away. One by one, the jumping drops sink back into the sea, until the water around them is as smooth as glass.',
  'Up… down. Up… down… bump. {name} lies very still. There it is again, as soft as a heartbeat. Up… down… bump. “That wasn’t Selina’s magic,” whispers {name}. “It’s a real little wave, and it keeps tapping the side of the boat, just here.” And for once, Selina says nothing at all. She nods.',
  'Uncle puts his hand flat on the wood, and he smiles in the dark. “When waves meet an island, they bend around it,” he says, “and on the other side they bump into each other. That’s the bump you felt. You can’t see it on a night like this, but it means land is near.” He turns the canoe toward it.',
  'The clouds open, and there are all the stars at once, and under them a row of lanterns on a beach, exactly where the waves said it would be. Selina lifts her hands and says one soft word: “Shine.” A hundred drops float up, each with a star inside it, to light the way. “Iokwe!” call the aunties, waving. It means hello, and it means love, too.',
  'Baby Mina is almost asleep, with one small fist in the air. Selina lays the woven mat beside her. Then she tells her the whole story in the tiniest whisper she has ever used, and out of a cup of water rise a tiny fish, a tiny bird and a tiny boat. They sail once around the bed. Mina smiles, and sighs, and shuts her eyes.',
  '{name} lies down on a soft mat next to Selina, who has fallen asleep in the middle of a word. Outside, the waves go shhh on the sand. The floor is perfectly still, but it feels as if the canoe is rocking, all the way into dreams. Up… down. Up… down. In the cup, the last little drop of water settles down to sleep. Goodnight, {name}.',
];

export default {
  id: 'night-we-listened-to-the-waves',
  title: 'The Night We Listened to the Waves',
  mood: 'bedtime',
  genre: 'adventure',
  voice: 'tender-lyrical',
  touches: ['slow-down', 'feelings-strategy'],
  blurb:
    'Selina has water magic that splashes whenever she talks, and she talks a lot. When clouds hide the stars on a night sail in the Marshall Islands, {name} helps her calm the water so they can feel the way in the waves, as sailors there really learned to do.',
  lesson:
    'When you are worried, slow words and slow breaths calm you down and help you notice what is around you.',
  artStyle:
    'Quiet hand-pulled block print with soft layered inks and visible paper grain: long curved bands of sea in deep teal, slate and warm charcoal, a cream paper moonlight, and small accents of papaya orange and lantern yellow. Wide, calm pages with lots of empty sky and few details, growing darker and simpler toward the end, with no bright blue at night. Everyday modern clothes and real places, never costumes. Selina is a girl of about seven with warm brown skin, a loose cloud of dark hair, a yellow T-shirt, green shorts and an orange life jacket. Uncle Benson is a slim man with short grey hair, glasses, a faded blue shirt and a life jacket. The canoe is a slender Marshallese outrigger with a hull of pale wood, one float on the side, a small deck and one tall three-cornered cream sail. Selina’s magic is small round drops, ribbons and little animals of clear water that follow her words; the sea itself is only ever water, with no face, no hands and no will of its own.',
  scenes: [
    'A slender outrigger canoe on a white sand beach under coconut palms in afternoon light; Uncle Benson checking a rope, Selina talking with both hands while round drops of water float up from the shallows and dance around her, the child laughing in an orange life jacket.',
    'A simple blue-painted house near the beach; Selina showing the child a small, finely woven mat rolled up with a ribbon; a family photo of a laughing baby on the wall.',
    'Close up: Uncle Benson holding a Marshallese stick chart, thin pale strips tied in straight and curved lines with small shells at some of the crossings; Selina and the child leaning in.',
    'The canoe sliding into a clear, shallow lagoon, Uncle Benson and the two children on board; a small see-through fish made of water swimming through the air around the child’s head; the stick chart hanging on its nail through the open door of the house behind them.',
    'The little canoe with its cream sail on a wide open sea of long smooth swells; Selina with both hands lifted, one shining ribbon of water arching over the canoe like a bridge with the sun shining through it.',
    'Low golden sun; five white terns flying in one direction over the mast; Uncle Benson pointing after them, the children looking up.',
    'Night, with heavy soft clouds covering the whole sky; the small canoe with one lantern; Selina talking fast with wide, worried eyes, and splashes and drops hopping up all around the canoe; the child listening beside her.',
    'Uncle Benson sitting calmly by the steering paddle in lantern light, one hand resting on a small waterproof box and the other showing a gentle curve in the air like a wave bending.',
    'Seen from above: Selina and the child lying side by side on the small wooden deck in their life jackets; Selina with both hands clapped over her mouth and her cheeks puffed out; one drop of water popping up beside her.',
    'The two children lying on the deck, the child holding Selina’s hand and whispering; a few drops of water still hopping above the dark sea.',
    'A very simple, calm page: the canoe at the top of one long smooth wave, the last drops sinking gently back into the sea, Selina and the child with their eyes closed and their faces relaxed.',
    'Close up of the child’s face, eyes just opening in surprise; below the canoe, a small curved line of wave crossing the long ones from the side.',
    'Uncle Benson with one hand flat on the deck, smiling, and the other on the sail rope; in the dark water, printed lines of wave bending around the faint shape of a low island ahead.',
    'The clouds parted on a sky full of stars; Selina with lifted hands and many small round drops floating around the canoe, each holding a spark of starlight; a low palm-lined beach with yellow lanterns and a family waving.',
    'Inside a dim, cozy room: baby Mina on a woven mat, smiling sleepily, the small new mat beside her; Selina whispering, and a tiny fish, bird and boat made of water sailing through the air from a cup; the child next to her.',
    'The child and Selina asleep on soft mats by an open doorway, one round drop of water resting in a cup beside them; outside, the canoe on the sand, small waves and a few stars; almost everything in warm darkness.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'What should {name} ask Selina to make out of water next: a flying fish, or a turtle?',
      options: [
        {
          icon: '🐟',
          label: 'Flying fish',
          line: '“A flying fish, please!” says {name}. A flying fish made of water zips past, flick, and slips back into the sea.',
        },
        {
          icon: '🐢',
          label: 'Turtle',
          line: '“A turtle, please!” says {name}. A turtle made of water paddles slowly past, blinks, and slips back into the sea.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} lie down to feel the waves best: flat like a starfish, or curled up like a shell?',
      options: [
        {
          icon: '⭐',
          label: 'Flat like a starfish',
          line: '{name} stretches out flat, like a starfish.',
        },
        {
          icon: '🐚',
          label: 'Curled like a shell',
          line: '{name} curls up small, like a shell.',
        },
      ],
    },
  ],
} satisfies StarterStory;
