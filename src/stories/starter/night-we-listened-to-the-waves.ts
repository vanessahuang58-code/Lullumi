import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A boat for {name}!',
  'A gift for the baby.',
  'Sticks and shells. A map!',
  'Push! Off we go.',
  'Big waves. Up and down.',
  'Birds fly home.',
  'Clouds. No stars.',
  '“The waves can help.”',
  'Lie down. Shhh.',
  '{name} whispers, “Up. Down.”',
  'Up… down. Up… down.',
  'Up… down… bump!',
  'The bump means land!',
  'Stars! Lights! Hello!',
  'Hello, sleepy baby.',
  'Up… down. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Uncle Benson has a sailing canoe. {name} and Selina climb in.',
  'Baby Mina turns one tomorrow! They are bringing her a little mat.',
  'Uncle has a map made of sticks. The shells are islands.',
  'Push! The canoe slides into the water. Selina talks and talks.',
  'Out at sea, the waves are big and slow. Up and down.',
  'White birds fly over. “They are going home to bed,” says Uncle.',
  'Now it is dark. Clouds hide the stars. Selina talks very fast.',
  '“We can feel the way,” says Uncle. “The waves will show us.”',
  'They lie down in the canoe. Selina can’t stop talking!',
  '{name} has an idea. “Just say what the boat does. Up. Down.”',
  '“Up,” whispers Selina. “Down,” whispers {name}. It is so calm.',
  'Up… down… bump! “I felt a little bump!” says {name}.',
  '“Waves bump when an island is near,” says Uncle. He turns the sail.',
  'The clouds open. Stars! And there are lights on the beach!',
  'Baby Mina is fast asleep. They put the little mat beside her.',
  '{name} lies down, too. The bed still feels like waves. Goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Uncle Benson’s sailing canoe waits on the warm sand. Selina is already talking. “{name}, you can sit by me!” she says.',
  'They live on an island in the Marshall Islands. Tomorrow, on the next island, baby Mina turns one. Selina has a little woven mat for her.',
  'Uncle shows them a map made of thin sticks and shells. “The shells are islands,” he says. “The bent sticks are waves.”',
  'They leave the map at home and push the canoe into the water. Selina talks to the fish. She talks to the sail, too.',
  'Soon they are out on the open sea. The waves are long and slow. They lift the canoe up, and they set it down.',
  'The sun gets low. White birds fly over the canoe, all going the same way. “They sleep on land,” says Uncle. “Follow them!”',
  'Then the birds are gone, and it is dark. Clouds cover all the stars. Selina talks faster and faster, because she is worried.',
  '“I have a radio and a compass, just in case,” says Uncle. “But first, let’s feel the waves. Waves change when they meet an island.”',
  'They lie down on the wooden deck. “Is this quiet?” asks Selina. “Am I quiet now? How about now?”',
  '{name} squeezes Selina’s hand. “You can still talk,” says {name}. “Just say what the boat is doing. Up. Down.”',
  '“Up,” whispers Selina. “Down,” whispers {name}. They say it slowly, over and over. Selina’s worry gets smaller and smaller.',
  'Up… down. Up… down… bump. “Wait!” says {name}. “I felt a little bump. It came from the side!”',
  'Uncle feels it, too. “Well done! Waves bend around an island, and then they bump each other.” He turns the sail to find it.',
  'The bumps grow. The clouds open, and out come the stars. Then they see lights on the beach. “Iokwe!” call the family. That means hello.',
  'Baby Mina is fast asleep. Selina puts the little mat beside her. She tells her the whole story in a tiny whisper.',
  '{name} lies down on a soft mat, too. It still feels like the canoe is rocking. Up… down. Up… down. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Uncle Benson’s sailing canoe waits on the warm sand, with its long float on one side to keep it steady. Selina is already talking. “{name}, you sit by me, and I’ll tell you everything!” she says.',
  'Selina lives in the Marshall Islands, where the sea is all around. Tomorrow, on the next island, her cousin Mina turns one. A first birthday here is a very big party. Selina has a small woven mat for her.',
  'Before they go, Uncle takes a strange map off the wall. It is made of thin sticks tied together, with little shells here and there. “The shells are islands,” he says. “The bent sticks are waves.”',
  'The map stays at home. “A good sailor keeps it in here,” says Uncle, and taps his head. They push the canoe into the water. Selina tells the fish about the party, and then she tells the sail.',
  'Soon they are out on the open sea, where the waves are long and smooth and slow. They lift the canoe up, and they set it gently down. Up and down, up and down, all afternoon.',
  'The sun slides low and turns the water gold. White birds pass over the canoe, all flying the same way. “They fish out here all day,” says Uncle, “but they sleep on land. So we’ll follow them.”',
  'Then the birds are gone and the sky is dark. Clouds roll over, and not one star is left to steer by. Selina talks faster and faster. That’s what she does when she is worried.',
  '“There’s a radio and a compass in my box, just in case,” says Uncle, as calm as can be. “But we have the waves, too. When waves meet an island, they change. If we lie down, we can feel it.”',
  'They lie down on the smooth wood. The sea goes shhh underneath. “Is this quiet?” asks Selina. “Am I being quiet now? What about now?” She claps both hands over her mouth. “Mow?”',
  '{name} takes one of Selina’s hands and thinks. “You don’t have to stop talking,” says {name}. “Just say what the boat is doing, and nothing else. When it goes up, say up. When it goes down, say down.”',
  '“Up,” whispers Selina. “Down,” whispers {name}. Up… down. Up… down. The words get slow, like the waves, and Selina’s breath gets slow, like the words. The worry floats away behind them.',
  'Up… down. Up… down… bump. {name} lies very still. There it is again! Up… down… bump. “Uncle,” whispers {name}, “there’s a small wave hiding in the big ones. It’s coming from the side.”',
  'Uncle puts his hand flat on the wood, and he smiles in the dark. “Waves bend when they pass an island,” he says, “and then they bump into each other. You’ve found it!” He turns the sail.',
  'The little bumps grow stronger. Then the clouds open, and there are all the stars, and under them a row of lights on a beach. “Iokwe!” call the aunties. It means hello, and it means love, too.',
  'Baby Mina is asleep already. Selina lays the small woven mat beside her. Then she tells her the whole story, the birds and the clouds and the bump, in the tiniest whisper she has ever used.',
  '{name} lies down on a soft mat next to Selina. Outside, the waves go shhh on the sand. It still feels as if the canoe is rocking. Up… down. Up… down. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Uncle Benson’s sailing canoe waits on the warm sand, with its long wooden float reaching out on one side to keep it steady. Selina is already talking. “{name}, sit by me,” she says, “and I’ll tell you everything there is to know!”',
  'Selina lives in the Marshall Islands, where thin green islands lie like necklaces on a very big sea. Tomorrow, on the next island, her cousin Mina turns one. A first birthday here is a great big party, and Selina has a small woven mat for her.',
  'Before they go, Uncle takes a strange map off the wall. It is made of thin sticks tied together, some straight and some bent, with little shells here and there. “The shells are islands,” he says. “The bent sticks show how the waves curl around them.”',
  'The map goes back on its nail. “A good sailor learns it on land,” says Uncle, and taps his head, “and carries it in here.” They push the canoe into the water. Selina tells the fish about the party, and then she tells the sail.',
  'Soon they are out on the open sea, where the waves are long and smooth and slow. They lift the canoe up, as if it weighs no more than a leaf, and they set it gently down. Up and down, up and down, all afternoon.',
  'The sun slides low and turns the water gold. White birds pass over the mast, all flying the same way. “They fish out here all day,” says Uncle, “but they sleep on land. At this time of the evening, a bird is a good thing to follow.”',
  'Then the last bird is gone and the sky is dark. Clouds roll over like a blanket, and not one star is left to steer by. Selina talks faster and faster, about soup, about shoes, about nothing. That’s what she does when she is worried.',
  '“There’s a radio and a compass in my box, just in case,” says Uncle, as calm as can be. “But we have the waves, too. When waves pass an island, they change. My grandfather could feel it with his eyes shut. Lie down, and let’s try.”',
  'They lie down on the smooth wood, and the sea goes shhh, shhh underneath. “Is this quiet?” asks Selina. “Am I being quiet now? What about now?” She claps both hands over her mouth. It is silent for one whole second. “Mow?”',
  '{name} takes one of Selina’s hands and thinks. “You don’t have to stop talking,” says {name}. “Just say what the boat is doing, and nothing else. When it goes up, say up. When it goes down, say down. I’ll do it with you.”',
  '“Up,” whispers Selina. “Down,” whispers {name}. Up… down. Up… down. Slowly, the words begin to match the waves, and Selina’s breath begins to match the words. The worry slips off the back of the canoe and floats away.',
  'Up… down. Up… down… bump. {name} lies very still. There it is again! Up… down… bump. “Uncle,” whispers {name}, “there’s a small wave hiding inside the big ones. It’s coming from the side, over there.”',
  'Uncle puts his hand flat on the wood, and he smiles in the dark. “Waves bend when they pass an island,” he says, “and on the other side they cross and bump into each other. That little bump is land, saying where it is.” He turns the sail.',
  'The bumps grow stronger. Then the clouds open, and there are all the stars at once, and under them a row of lanterns on a beach. “Iokwe!” call the aunties, waving. “Iokwe!” It means hello, and it means love, too.',
  'Baby Mina is asleep already, with one fist in the air. Selina lays the small woven mat beside her. Then she tells her the whole story, the birds and the clouds and the hidden bump, in the tiniest whisper she has ever used.',
  '{name} lies down on a soft mat next to Selina, who is asleep in the middle of a word. Outside, the waves go shhh on the sand. It still feels as if the canoe is rocking. Up… down. Up… down. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Uncle Benson’s sailing canoe waits on the warm sand, with its long wooden float reaching out on one side to keep it steady. Selina is already talking. She was talking when {name} arrived, and possibly before that. “Sit by me,” she says, “and I’ll tell you everything there is to know!”',
  'Selina lives in the Marshall Islands, where thin green islands lie like necklaces on a very big sea. Tomorrow, on the next island, her cousin Mina turns one. A first birthday here is a great big party, with singing and speeches, and Selina has a small woven mat for her.',
  'Before they go, Uncle takes a strange map off the wall. It is made of thin sticks tied together, some straight and some bent, with little shells here and there. “The shells are islands,” he says. “The bent sticks show how the waves curl around them. Long ago, captains kept this a careful secret.”',
  'The map goes back on its nail. “A good sailor learns it on land,” says Uncle, and taps his head, “and carries it in here, where it can’t get wet.” They push the canoe into the water. Selina tells the fish about the party, and then she tells the sail.',
  'Soon they are out on the open sea, where the waves are long and smooth and slow. They have rolled a very long way to get here, and they are in no hurry. They lift the canoe up, as if it weighs no more than a leaf, and they set it gently down.',
  'The sun slides low and turns the water gold. White birds pass over the mast, all flying the same way. “They fish out here all day,” says Uncle, “but they sleep on land. In the morning, a bird could be going anywhere. In the evening, a bird is a good thing to follow.”',
  'Then the last bird is gone and the sky is dark. Clouds roll over like a blanket, and not one star is left to steer by. Selina talks faster and faster, about soup, about shoes, about whether fish have eyebrows. That’s what she does when she is worried.',
  '“There’s a radio and a compass in my box, just in case,” says Uncle, as calm as can be. “But we have the waves, too. When waves pass an island, they change. My grandfather could feel it with his eyes shut, and he taught me. Lie down, and let’s try.”',
  'They lie down on the smooth wood, and the sea goes shhh, shhh underneath. “Is this quiet?” asks Selina. “Am I being quiet now? What about now?” She claps both hands over her mouth. For one whole second, there is perfect silence on the Pacific Ocean. “Mow?”',
  '{name} takes one of Selina’s hands and thinks. Selina’s words are like the waves: nobody could ever stop them. But maybe they could slow down. “Just say what the boat is doing,” says {name}, “and nothing else. When it goes up, say up. When it goes down, say down. I’ll do it with you.”',
  '“Up,” whispers Selina. “Down,” whispers {name}. Up… down. Up… down. Slowly, the words begin to match the waves, and Selina’s breath begins to match the words. The worry slips off the back of the canoe, and floats away, and is too small to see.',
  'Up… down. Up… down… bump. {name} lies very still. There it is again, as soft as a heartbeat. Up… down… bump. “Uncle,” whispers {name}, “there’s a small wave hiding inside the big ones. It’s coming from the side, over there.” And for once, Selina says nothing at all. She nods.',
  'Uncle puts his hand flat on the wood, and he smiles in the dark. “Waves bend when they pass an island,” he says, “and on the other side they cross and bump into each other. You can’t see it on a night like this. You can only be still enough to notice.” He turns the sail.',
  'The bumps grow stronger. Then the clouds open, and there are all the stars at once, and under them a row of lanterns on a beach, exactly where the waves said it would be. “Iokwe!” call the aunties, waving. “Iokwe!” It means hello, and it means love, too.',
  'Baby Mina is asleep already, with one small fist in the air. Selina lays the woven mat beside her. Then she tells her the whole story, the birds and the clouds and the hidden bump, in the tiniest whisper she has ever used. The baby sighs, as if it is just the right size.',
  '{name} lies down on a soft mat next to Selina, who has fallen asleep in the middle of a word. Outside, the waves go shhh on the sand. The floor is perfectly still, but it feels as if the canoe is rocking, all the way into dreams. Up… down. Up… down. Goodnight, {name}.',
];

export default {
  id: 'night-we-listened-to-the-waves',
  title: 'The Night We Listened to the Waves',
  mood: 'bedtime',
  genre: 'adventure',
  voice: 'tender-lyrical',
  touches: ['slow-down', 'feelings-strategy'],
  blurb:
    'Clouds hide the stars on a night sail in the Marshall Islands. To reach baby Mina’s first birthday, {name} helps chatty Selina get quiet enough to feel the way in the waves, as sailors there really learned to do.',
  lesson: 'When you are worried, slow words and slow breaths help you notice what is around you.',
  artStyle:
    'Quiet hand-pulled block print with soft layered inks and visible paper grain: long curved bands of sea in deep teal, slate and warm charcoal, a cream paper moonlight, and small accents of papaya orange and lantern yellow. Wide, calm pages with lots of empty sky and few details, growing darker and simpler toward the end, with no bright blue at night. Everyday modern clothes and real places, never costumes. Selina is a girl of about seven with warm brown skin, a loose cloud of dark hair, a yellow T-shirt, green shorts and an orange life jacket. Uncle Benson is a slim man with short grey hair, glasses, a faded blue shirt and a life jacket. The canoe is a slender Marshallese outrigger with a hull of pale wood, one float on the side, a small deck and one tall three-cornered cream sail. The sea is only ever water: it has no face and no hands.',
  scenes: [
    'A slender outrigger canoe on a white sand beach under coconut palms in afternoon light; Uncle Benson checking a rope, Selina talking with both hands, the child buckling an orange life jacket.',
    'A simple blue-painted house near the beach; Selina showing the child a small, finely woven mat rolled up with a ribbon; a family photo of a laughing baby on the wall.',
    'Close up: Uncle Benson holding a Marshallese stick chart, thin pale strips tied in straight and curved lines with small shells at some of the crossings; Selina and the child leaning in.',
    'The canoe sliding into a clear, shallow lagoon, Uncle Benson and the two children pushing; the stick chart seen hanging on its nail through the open door of the house behind them; Selina already talking to a small striped fish.',
    'The little canoe with its cream sail, small on a wide open sea of long smooth swells drawn in curved bands; warm afternoon sky.',
    'Low golden sun; five white terns flying in one direction over the mast; Uncle Benson pointing after them, the children looking up.',
    'Night, with heavy soft clouds covering the whole sky; the small canoe with one lantern; Selina talking with wide, worried eyes, the child listening beside her.',
    'Uncle Benson sitting calmly by the steering paddle in lantern light, one hand resting on a small waterproof box and the other showing a gentle curve in the air like a wave bending.',
    'Seen from above: Selina and the child lying side by side on the small wooden deck in their life jackets; Selina with both hands clapped over her mouth and her cheeks puffed out.',
    'The two children lying on the deck, the child holding Selina’s hand and whispering; long dark bands of wave beneath the canoe.',
    'A very simple, calm page: the canoe at the top of one long smooth wave, Selina and the child with their eyes closed and their faces relaxed.',
    'Close up of the child’s face, eyes just opening in surprise; below the canoe, a small curved line of wave crossing the long ones from the side.',
    'Uncle Benson with one hand flat on the deck, smiling, and the other on the sail rope; in the dark water, printed lines of wave bending around the faint shape of a low island ahead.',
    'The clouds parted on a sky full of stars; a low palm-lined beach with a row of yellow lanterns and a family waving; the canoe gliding in.',
    'Inside a dim, cozy room: baby Mina asleep on a woven mat with one fist up, the small new mat beside her; Selina kneeling close and whispering, the child next to her.',
    'The child and Selina asleep on soft mats by an open doorway; outside, the canoe resting on the sand, small waves and a few stars; almost everything in warm darkness.',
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
      ask: 'What should {name} look for from the front of the canoe: a flying fish, or a turtle?',
      options: [
        {
          icon: '🐟',
          label: 'Flying fish',
          line: '{name} spots a flying fish. It skims over the water, flick, and slips back in.',
        },
        {
          icon: '🐢',
          label: 'Turtle',
          line: '{name} spots a turtle. It takes one breath, blinks, and dives back down.',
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
