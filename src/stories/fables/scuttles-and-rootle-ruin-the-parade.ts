import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Clack-clack! Hi, {name}!',
  'Straight! CRASH!',
  'POP! Ta-daa!',
  'A ship? No!',
  'Pebble? Sniff… sock?',
  'Hop on! Go!',
  'BONK! PLOP! SPLAT!',
  'Boom-boom… CLATTER!',
  'Show me, Mama!',
  'Sideways! Sideways!',
  'Ha! Me too!',
  'Can you see? No.',
  'Rumble… WAVE!',
  'Dig-dig-dig!',
  'Clack-clack, sideways!',
  'Chomp! Yum!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is at the beach, making a sandcastle. Clack-clack! Here comes Scuttles. He’s a little crab.',
  '“There’s a parade today,” says his mama. “So walk STRAIGHT!” But he walks to the side. CRASH! There goes the sandcastle.',
  'POP! Up comes a little mole. His name is Rootle. “I can see EVERYTHING!” he says. But moles can’t see well.',
  '“I see a ship!” says Rootle. No, it’s a bucket! “I see a whale!” No, it’s a ball! Bonk!',
  'His mama holds up a strawberry. “What’s this, Rootle?” Sniff, sniff. “It’s a rock!” he says.',
  '“I’ll look, and you walk!” says Rootle. He gets on Scuttles. But one can’t see, and one can’t walk straight. Uh-oh!',
  'BONK! They hit the ball. PLOP! They fall in some water. SPLAT! They land on the picnic!',
  'Boom-boom! The parade starts. They run right into it! CLATTER! All the crabs fall down.',
  '“Scuttles! Walk STRAIGHT!” says Mama Crab. “Can you show me how, Mama?” he asks.',
  'So Mama tries it. But she walks to the side too! All the big crabs do. That’s how crabs walk!',
  '“Oh!” laughs Mama Crab. “I can’t do it! So I can’t ask you to do it.”',
  '“Can you really see, Rootle?” asks Mama Mole. “No,” he says. “I can’t see at all.”',
  'But he can feel things! He puts his paws on the sand. Rumble… “A big wave is coming!”',
  'Dig-dig-dig! Moles dig so fast! He makes a long ditch. SPLOOSH! The wave goes in there, and the parade is safe!',
  'Now it’s a Sideways Parade! All the crabs walk to the side. {name} does too! Clack-clack!',
  'Then they eat. “What’s this, Rootle?” “I can’t see it,” he says. “But I can taste it! It’s a strawberry!” Chomp!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Clack-clack! {name} is building a sandcastle on Periwinkle Beach when Scuttles the little crab zigzags past.',
  '“Today is the Straight-Line Parade,” says Mama Clacksby. “Walk STRAIGHT, Scuttles.” Scuttle-scuttle-scuttle… CRASH! Bye-bye, sandcastle.',
  'POP! Sand flies up. Out pops Rootle the mole. “Ta-daa! I can see EVERYTHING!” He’s facing the wrong way.',
  '“I see a big ship!” says Rootle. It’s {name}’s bucket. “I see a whale!” It’s a beach ball. Bonk!',
  'Mama Snoutling plods up with her picnic basket. She holds up a strawberry. “What’s this, Rootle?” Sniff. “A pebble!”',
  '“I’ll do the seeing, you do the walking!” Rootle jumps on Scuttles’ back. “Straight ahead!” Scuttle-scuttle… sideways.',
  'BONK into the beach ball! PLOP into a rock pool! SPLAT onto Mama Snoutling’s picnic! Strawberries everywhere.',
  'Boom-boom goes the drum. The Straight-Line Parade begins. Scuttles and Rootle charge right through it. CLATTER-CLACK! Crabs tumble.',
  'Mama Clacksby taps her claw. “Scuttles! Walk STRAIGHT, like this.” Scuttles folds his claws. “Okay. Show me, Mama.”',
  'Mama Clacksby takes a step. Sideways. Another step. Sideways! All the big crabs try. Sideways, sideways, sideways!',
  'Mama Clacksby starts to laugh. “Oh! I can’t walk straight either! I shouldn’t ask you to do what I can’t show you.”',
  'Mama Snoutling looks at Rootle. “And can you really see everything?” Rootle’s nose droops. “…No. Not one thing.”',
  'Rootle’s whiskers twitch. He presses his paws on the sand. Rumble, rumble… “A big wave is coming! I can feel it!”',
  'Dig-dig-dig! Rootle digs a long ditch, super fast. SPLOOSH! The wave rushes along the ditch and round the parade.',
  'Clack-clack! Now it’s a Sideways Parade! Mama Clacksby scuttles sideways next to Scuttles. {name} scuttles sideways too!',
  'At the picnic, Mama Snoutling holds up a strawberry. “What’s this?” “I can’t see it,” says Rootle. “But I can taste it!” Chomp!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Clack-clack! {name} is building a sandcastle on Periwinkle Beach, where two little moons pull the tide in and out. Along zigzags Scuttles, a tiny red crab who snaps his claws like castanets.',
  '“Today is the Straight-Line Parade,” says Mama Clacksby, straightening a deckchair. “Walk STRAIGHT, Scuttles.” Scuttle-scuttle-scuttle… CRASH! Right into the sandcastle. Bye-bye, tower. Bye-bye, flag.',
  'POP! Sand flies everywhere. Out pops Rootle the mole, with a snorkel mask on top of his head. “Ta-daa! I can see EVERYTHING!” He’s facing completely the wrong way.',
  '“I see a big ship!” says Rootle, pointing. It’s {name}’s bucket. “I see a whale!” It’s a stripy beach ball. Bonk! The ball bounces off his nose. “Rude whale.”',
  'Mama Snoutling plods up with her enormous picnic basket. She holds up a fat red strawberry. “What’s this, Rootle?” Sniff, sniff. “A pebble!” Sniff. “A… sock?” “Hmm,” says Mama Snoutling.',
  '“I’ll do the seeing, you do the walking!” says Rootle, and jumps on Scuttles’ back. “Straight ahead! Charge!” Scuttle-scuttle-scuttle… sideways, of course.',
  'BONK into the beach ball! PLOP into a rock pool! Splash, splash, out again! SPLAT right onto Mama Snoutling’s picnic blanket! Strawberries roll everywhere, and a sandwich lands on a seagull.',
  'Boom-boom-boom goes the drum. The Straight-Line Parade begins: rows and rows of crabs trying very hard. Then Scuttles and Rootle charge right through the middle. CLATTER-CLACK! Crabs tumble like dominoes.',
  'Mama Clacksby taps her big claw. Tap. Tap. “Scuttles! Walk STRAIGHT, like a good little crab. Like this.” Scuttles folds his claws. “Okay, Mama. Show me how.”',
  'Mama Clacksby takes a big step. Sideways. She frowns and takes another step. Sideways! All the big crabs try. Sideways, sideways, sideways! {name} snorts so hard that sand comes out.',
  'Mama Clacksby starts to laugh. “Oh, my shell! I can’t walk straight either! No crab can.” She hugs Scuttles. “I shouldn’t ask you to do what I can’t show you.”',
  'Mama Snoutling looks at Rootle over her basket. “And can you really see everything, Rootle?” Rootle’s nose droops. “…No. Not one thing. I can’t even smell strawberries.”',
  'Then Rootle’s whiskers twitch. He presses his paws flat on the sand. Rumble, rumble, rumble… “A big wave is coming! I can feel it in the ground!”',
  'Dig-dig-dig-dig! Rootle’s paws go so fast they blur. He digs a long ditch round the parade. SPLOOSH! The big wave rushes into the ditch and swirls safely round everyone.',
  'Clack-clack, clack-clack! Now it’s a Sideways Parade! Mama Clacksby scuttles sideways right next to Scuttles, showing him how. {name} scuttles sideways too, with both arms snapping like claws.',
  'At the picnic, Mama Snoutling holds up a strawberry. “Rootle, what’s this?” “I can’t see it,” says Rootle. “And I can’t smell it. But I can TASTE it!” Chomp!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Clack-clack! {name} is building a sandcastle on Periwinkle Beach, where two little moons pull the tide in and out. Along zigzags Scuttles Clacksby, a tiny red crab who snaps his claws like castanets wherever he goes.',
  '“Today is the Straight-Line Parade,” says Mama Clacksby, straightening a deckchair and a towel. “So walk STRAIGHT, Scuttles.” Scuttle-scuttle-scuttle… CRASH! Right into the sandcastle. Bye-bye, tower. Bye-bye, flag. Bye-bye, moat.',
  'POP! Sand flies everywhere. Out pops Rootle Snoutling the mole, with a snorkel mask pushed up on top of his head. “Ta-daa! I can see EVERYTHING!” He’s facing completely the wrong way.',
  '“I see a big ship!” says Rootle, pointing proudly. It’s {name}’s bucket. “And I see a whale!” It’s a stripy beach ball. Bonk! The ball bounces right off his nose. “Very rude whale.”',
  'Mama Snoutling plods up with her enormous picnic basket. She holds up a fat red strawberry. “What’s this, Rootle?” Sniff, sniff. “A pebble!” Sniff, sniff, sniff. “A… sock?” “Hmm,” says Mama Snoutling.',
  '“I know! I’ll do the seeing, and you do the walking!” says Rootle, and he jumps on Scuttles’ back. “Straight ahead! Charge!” Scuttle-scuttle-scuttle… sideways, of course.',
  'BONK into the beach ball! PLOP into a rock pool! Splash, splash, splutter, out again! SPLAT right onto Mama Snoutling’s picnic blanket! Strawberries roll everywhere, and a cheese sandwich lands on a very surprised seagull.',
  'Boom-boom-boom goes the drum. The Straight-Line Parade begins: rows and rows of crabs, all trying very, very hard. Then Scuttles and Rootle charge right through the middle. CLATTER-CLACK! Crabs tumble like dominoes.',
  'Mama Clacksby taps her big claw on a rock. Tap. Tap. Tap. “Scuttles! Walk STRAIGHT, like a good little crab. Like this.” Scuttles folds his claws. “Okay, Mama. Show me how.”',
  'Mama Clacksby takes a big, careful step. Sideways. She frowns and takes another step. Sideways! All the big crabs try. Sideways, sideways, sideways! {name} snorts so hard that sand comes out.',
  'Mama Clacksby starts to laugh, a clicky, clacky laugh. “Oh, my shell! I can’t walk straight either! No crab can.” She hugs Scuttles. “I shouldn’t ask you to do what I can’t show you.”',
  'Mama Snoutling peers at Rootle over her basket. “And can you really see everything, Rootle?” Rootle’s nose droops right down to the sand. “…No. Not one thing. I can’t even smell strawberries.”',
  'Then Rootle’s whiskers twitch. And twitch again. He presses his paws flat on the sand. Rumble, rumble, rumble… “A big wave is coming! I can’t see it, but I can feel it in the ground!”',
  'Dig-dig-dig-dig! Rootle’s paws go so fast they blur, and sand sprays like a fountain. He digs a long ditch round the parade. SPLOOSH! The big wave rushes into the ditch and swirls safely round everyone.',
  'Clack-clack, clack-clack! Now it’s a Sideways Parade! Mama Clacksby scuttles sideways right next to Scuttles, showing him how it’s done. {name} scuttles sideways too, with both arms snapping like claws.',
  'At the picnic, Mama Snoutling holds up the very last strawberry. “Rootle, what’s this?” “I can’t see it,” says Rootle. “And I can’t smell it. But I can TASTE it!” Chomp! Everybody cheers.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Clack-clack! {name} is building a sandcastle on Periwinkle Beach, where two little moons pull the tide in and out all day long. Along zigzags Scuttles Clacksby, a tiny red crab who snaps his claws like castanets wherever he goes, just for the noise.',
  '“Today is the Straight-Line Parade,” says Mama Clacksby, straightening a deckchair, a towel and a very startled starfish. “So walk STRAIGHT, Scuttles.” Scuttle-scuttle-scuttle… CRASH! Right into the sandcastle. Bye-bye, tower. Bye-bye, flag. Bye-bye, moat.',
  'POP! Sand flies everywhere. Out pops Rootle Snoutling the mole, with a snorkel mask pushed up on top of his head and a seaweed scarf. “Ta-daa! I can see EVERYTHING!” He’s facing completely the wrong way, talking to a rock.',
  '“I see a big ship!” says Rootle, pointing proudly. It’s {name}’s bucket. “And I see a whale!” It’s a stripy beach ball. Bonk! The ball bounces right off his nose and rolls away. “Very rude whale,” sniffs Rootle.',
  'Mama Snoutling plods up with her enormous picnic basket, which she never goes anywhere without. She holds up a fat red strawberry. “What’s this, Rootle?” Sniff, sniff. “A pebble!” Sniff, sniff, sniff. “A… sock?” “Hmm,” says Mama Snoutling.',
  '“I know! I’ll do the seeing, and you do the walking!” says Rootle, and he jumps on Scuttles’ back like a jockey. “Straight ahead, my trusty crab! Charge!” Scuttle-scuttle-scuttle… sideways, of course. Completely sideways.',
  'BONK into the beach ball! PLOP into a rock pool! Splash, splash, splutter, out again, dripping! SPLAT right onto Mama Snoutling’s picnic blanket! Strawberries roll everywhere, and a cheese sandwich lands neatly on a very surprised seagull.',
  'Boom-boom-boom goes the big drum. The Straight-Line Parade begins: rows and rows of crabs, all trying very, very hard, with their tongues poking out. Then Scuttles and Rootle charge right through the middle. CLATTER-CLACK! Crabs tumble like dominoes.',
  'Mama Clacksby taps her big claw on a rock. Tap. Tap. Tap. “Scuttles Clacksby! Walk STRAIGHT, like a good little crab. It’s easy. Like this.” Scuttles folds his claws and waits. “Okay, Mama. Show me how.”',
  'Mama Clacksby takes a big, careful step. Sideways. She frowns and takes another, even more careful step. Sideways! All the big crabs try, grunting with effort. Sideways, sideways, sideways! {name} snorts so hard that sand comes out.',
  'Mama Clacksby starts to laugh, a clicky, clacky, shell-wobbling laugh. “Oh, my shell! I can’t walk straight either! No crab can.” She hugs Scuttles tight. “I shouldn’t ask you to do something that I can’t even show you.”',
  'Mama Snoutling peers at Rootle over her basket. “And can you really see everything, Rootle?” Rootle’s nose droops right down to the sand. “…No. Not one single thing. And I can’t even smell strawberries. I was just showing off.”',
  'Then Rootle’s whiskers twitch. And twitch again. He presses his pink paws flat on the sand and goes very still. Rumble, rumble, rumble… “A big wave is coming! I can’t see it, but I can feel it in the ground!”',
  'Dig-dig-dig-dig! Rootle’s paws go so fast they blur, and sand sprays up like a fountain. He digs a long, deep ditch round the whole parade. SPLOOSH! The big wave rushes into the ditch and swirls safely round everyone.',
  'Clack-clack, clack-clack! Now it’s a Sideways Parade, and everyone is brilliant at it! Mama Clacksby scuttles sideways right next to Scuttles, showing him exactly how it’s done. {name} scuttles sideways too, with both arms snapping like claws.',
  'At the picnic, Mama Snoutling holds up the very last strawberry. “Rootle, what’s this?” “I can’t see it,” says Rootle honestly. “And I can’t smell it. But I can TASTE it!” Chomp! Everybody cheers, even the seagull with the sandwich.',
];

export default {
  id: 'scuttles-and-rootle-ruin-the-parade',
  title: 'Scuttles and Rootle Ruin the Straight-Line Parade (Clack! POP!)',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'mischief',
  touches: ['cheeky-and-patient', 'oops-to-wow'],
  source: {
    tale: 'The Crab and Its Mother + The Mole and His Mother',
    origin: 'Aesop’s Fables (two fables woven together)',
  },
  blurb:
    'A little crab who can’t walk straight and a little mole who says he can see EVERYTHING team up for the Straight-Line Parade. BONK, PLOP, SPLAT. Then Mama Crab is asked to show how it’s done, and the beach learns two true things at once.',
  lesson:
    'Show how to do something before you tell others to do it, and don’t boast about things you can’t do.',
  artStyle:
    'Bright cut-paper collage with torn-edge sand, wavy blue tissue-paper sea and a few crayon squiggles for every sound word (CLACK, POP, SPLAT lettered big and bouncy across the page), full of physical comedy and motion lines. Palette: sunny sand yellow, sea turquoise, coral red, strawberry pink and cream, with two small pale moons always hanging in the sky over Periwinkle Beach. Scuttles Clacksby is a tiny bright-red crab with stalk eyes and oversized claws held up like castanets. Mama Clacksby is a big, round, patient orange crab with white polka dots on her shell and a tidy striped beach towel over one claw. Rootle Snoutling is a small velvety black mole with a pink star-shaped nose, big pink paws and a green snorkel mask pushed up on his head, often facing the wrong way. Mama Snoutling is a huge, calm, grey mole who always carries a giant wicker picnic basket. A seagull ends up wearing a cheese sandwich. The child wears a swimsuit and carries a red bucket.',
  scenes: [
    'Periwinkle Beach under two little moons: the child building a sandcastle; tiny red Scuttles zigzagging past snapping his claws.',
    'Mama Clacksby straightening a deckchair; Scuttles crashing sideways into the sandcastle, its flag flying off.',
    'A POP of sand: Rootle the mole bursting out, snorkel mask on his head, arms wide, facing a rock instead of everyone.',
    'Rootle pointing grandly at the child’s red bucket and a stripy beach ball, the ball bouncing off his nose.',
    'Huge Mama Snoutling with a picnic basket holding up a strawberry; Rootle sniffing hard, a thought bubble showing a sock.',
    'Rootle riding on Scuttles’ back like a jockey, pointing forwards while Scuttles runs sideways.',
    'A chain of mischief: BONK on the ball, PLOP in a rock pool, SPLAT on the picnic blanket; strawberries rolling, a sandwich on a seagull.',
    'The Straight-Line Parade with a big drum, neat rows of crabs, and Scuttles and Rootle crashing through so the crabs fall like dominoes.',
    'Mama Clacksby tapping her claw on a rock; Scuttles with claws folded, saying “Show me.”',
    'Mama Clacksby and all the big crabs trying to walk straight and going sideways; the child snorting with laughter.',
    'Mama Clacksby laughing and hugging Scuttles.',
    'Mama Snoutling peering over her basket; Rootle’s nose drooping to the sand.',
    'Rootle with paws pressed flat on the sand and whiskers twitching; a big curling wave far out, rumble lines in the sand.',
    'Rootle digging so fast his paws blur, sand spraying; the wave swirling safely along the ditch around the parade.',
    'The Sideways Parade: Mama Clacksby, Scuttles, all the crabs and the child scuttling sideways with arms snapping like claws.',
    'A picnic at sunset under two moons: Rootle chomping the last strawberry, everyone cheering, the seagull still wearing the sandwich.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'Rootle and Scuttles are charging off! What should {name} do?',
      options: [
        {
          icon: '🏃',
          label: 'Run after them',
          line: '{name} runs after them, but they are too fast!',
        },
        {
          icon: '✋',
          label: 'Shout STOP!',
          line: '“STOP!” shouts {name}. Too late!',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'What CAN Rootle do? What should {name} ask?',
      options: [
        {
          icon: '⛏️',
          label: 'Can you dig?',
          line: '“Can you dig?” asks {name}. Rootle’s nose twitches.',
        },
        {
          icon: '🐾',
          label: 'Can you feel things?',
          line: '“Can you feel things?” asks {name}. Rootle’s paws tingle.',
        },
      ],
    },
  ],
} satisfies StarterStory;
