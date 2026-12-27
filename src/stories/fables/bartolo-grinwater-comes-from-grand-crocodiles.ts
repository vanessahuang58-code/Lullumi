import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Paint me, {name}!',
  'So grand! Whirr!',
  'Pearls? Snails!',
  'Fast? Armbands!',
  'Clean? Mud!',
  'The moon? Whirr!',
  'HOOOONK!',
  'I can SEE.',
  '{name} asks, “Your family?”',
  'Ding-ding! A bell!',
  'Granny! Armbands!',
  'True stories.',
  'Better than a queen!',
  'Paint, {name}!',
  'A queen? No!',
  'Hooray! No whirr.',
  'Big ears? True!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} loves to paint. “Paint me!” says Bartolo the crocodile. “Paint me with my family. They’re very, very grand!” That means fancy.',
  '“Where are they?” asks Saffi the fox. “They’re busy,” says Bartolo. Whirr! His bow tie spins around. It does that when he says something that isn’t true!',
  '“My granny wore big white pearls, just like mine!” says Bartolo. “Those aren’t pearls,” says Saffi. “Those are snails!” Whirr!',
  '“My grandpa was the fastest swimmer ever! I swim just like him!” “Then why do you have floaties on your arms?” asks Saffi. Whirr!',
  '“We never, ever get muddy!” says Bartolo. “Then what’s that on your nose?” asks Saffi. It’s mud! Whirr!',
  '“My uncle swam all the way to the moon!” says Bartolo. Whirr, whirr, WHIRR! His bow tie spins so fast!',
  '“And we all sing so well!” says Bartolo. HOOOONK! It’s so loud that all the birds fly away!',
  '“You can stop now, Bartolo,” says Saffi kindly. “You don’t have to make things up. We like you.”',
  '“What is your real family like?” asks {name}. Bartolo looks down at his feet. “They’re not fancy,” he says.',
  '“My granny drives the ferry. She takes people across the river.” His bow tie doesn’t spin. It’s true! Ding-ding! Saffi has big ears, and she hears a bell. It’s Granny’s ferry!',
  'There’s Granny! She’s carrying baby ducks across the river on her back. And look! She has floaties on her arms too!',
  '“Your grandpa was so brave,” says Granny. “In a big storm, he carried forty baby ducks home!”',
  '“That’s better than being fancy!” says Bartolo. And his bow tie doesn’t spin, because it’s true. “Paint THAT, {name}!”',
  'So {name} paints them all. There’s Bartolo and Granny and Saffi. And there are all the little ducks!',
  'Everyone comes to see the painting. “Who is your family?” someone asks. “A queen…” says Bartolo. Then he stops. “No. My granny drives the ferry!”',
  'Everyone claps and cheers! They think Granny is great. And the bow tie doesn’t spin at all.',
  '“My family has very big ears,” says Saffi. Bartolo looks at her ears. “That’s true!” he says, and they laugh.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Paint me, {name}!” says Bartolo Grinwater, a crocodile in a polka-dot bow tie. “Me and my very grand family!”',
  '“Where is your family?” asks Saffi Sandwhisk, a tiny fox with huge ears. “Busy being grand,” says Bartolo. Whirr! His bow tie spins. It always does that when he fibs.',
  '“My great-great-granny was Queen of the River, with giant pearls!” “Hmm. Then what’s THAT?” His pearls are pond snails, crawling away.',
  '“My grandpa was the fastest swimmer ever, and so am I!” “Hmm. Then what are THOSE?” Bartolo is wearing yellow armbands, to help him float. “They’re for style.”',
  '“And Grinwaters NEVER get muddy!” “Hmm. Then what’s THAT?” There is mud right up to his eyebrows.',
  '“My uncle swam to the moon. Twice. Before breakfast!” Whirr, whirr, WHIRR! Saffi writes it in her FACTS notebook. “Hmm.”',
  '“And we all sing beautifully! HOOOONK!” Birds fly off. {name}’s paint pots wobble. Saffi holds her huge ears.',
  '“Bartolo,” says Saffi, “you don’t need to tell me. I can SEE it. Snails, armbands, mud, and a spinning bow tie.”',
  '{name} asks, “What is your real family like?” Bartolo looks at his toes. “Ordinary. Granny runs the ferry. Nobody paints a ferry.”',
  'Saffi’s ears swivel. “I hear a bell.” Ding-ding! “That’s Granny’s ferry bell,” says Bartolo. “Let’s go and find her!”',
  'Granny Grinwater is carrying ducklings across the river on her back. And she is wearing yellow armbands too! “Careful swimmers, us.”',
  '“Your grandpa carried forty ducklings home in a storm,” says Granny. “Your great-great-granny built the stepping stones.” The bow tie stays still.',
  '“That’s better than being a queen,” whispers Bartolo. “And it’s true,” says Saffi. “True stories don’t need spinning. Paint THAT, {name}!”',
  '{name} paints them all: Granny, Bartolo, Saffi and the ducklings. Bartolo smiles. He even keeps his armbands on.',
  'At the show, Heron asks, “Who is your family, Bartolo?” “My granny was a queen… no. My granny runs the ferry!”',
  'Everybody cheers. The ducklings line up for a ride. And Bartolo’s bow tie does not spin even a tiny bit.',
  '“My family has the biggest ears in the desert,” says Saffi. Bartolo grins. “Hmm. Then what are THOSE? Oh. True!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Family Portrait Day on the Twinsun River, and {name} is painting pictures. “Paint me!” says Bartolo Grinwater, a crocodile in a polka-dot bow tie. “Me and my VERY grand family!”',
  '“Where is your family?” asks Saffi Sandwhisk, a tiny fox with ears bigger than her head. “Busy being grand,” says Bartolo. Whirr! His bow tie spins round. “It does that,” he says.',
  '“My great-great-granny was Queen of the River. She wore pearls as big as melons!” “Hmm,” says Saffi. “Then what’s THAT?” The pearls around his neck are pond snails, slowly crawling away.',
  '“My grandpa was the fastest swimmer in the world!” “Hmm. Then what are THOSE?” Saffi points. Bartolo is wearing bright yellow armbands. “They’re for style,” he sniffs.',
  '“And Grinwaters NEVER get muddy. We’re far too grand.” “Hmm. Then what’s THAT?” There is mud right up to his eyebrows. “It’s a fancy face mask,” says Bartolo.',
  '“Also, my uncle swam to the moon. Twice. Before breakfast!” Whirr, whirr, WHIRR! The bow tie spins so fast it hums. Saffi writes it in her FACTS notebook. “Hmm.”',
  '“And we are all wonderful singers! Listen! HOOOONK!” The birds fly out of the trees. {name}’s paint pots wobble. Saffi folds her huge ears flat. “…Lovely.”',
  '“Bartolo,” says Saffi gently, “you don’t need to tell me any more. I can SEE it all. Snails, armbands, mud, and a bow tie spinning like a windmill.” Bartolo goes quiet.',
  '{name} asks, “What is your real family like?” Bartolo looks at his toes. “Ordinary. My granny runs the river ferry. She carries animals across on her back. Nobody paints a ferry.”',
  'Saffi’s huge ears swivel. “I can hear a little bell.” Ding-ding! “That’s Granny’s ferry bell,” says Bartolo. {name} puts down the brush. “Let’s go and find her!”',
  'There is Granny Grinwater, carrying a line of ducklings across the river. She is wearing yellow armbands too! “They run in the family, dear,” she says. “We’re careful swimmers.”',
  '“Your grandpa carried forty ducklings home in the big storm,” says Granny. “Your great-great-granny built the stepping stones for the little ones.” Bartolo’s bow tie stays perfectly still.',
  '“That’s better than being a queen,” whispers Bartolo. “And it’s true,” says Saffi. “That’s the best part. True stories don’t need any spinning. {name}, paint THAT family!”',
  '{name} paints them all: Granny, Bartolo, Saffi, and the ducklings on Granny’s back. Bartolo keeps his armbands on for the picture. “Style,” he says. This time he smiles.',
  'At the show, a tall heron asks, “And who is YOUR family, Bartolo?” “My great-great-granny was a queen…” Whirr! Bartolo stops. “No. She built stepping stones. And Granny runs the ferry!”',
  'Everybody cheers for Granny. The ducklings line up for a ride. And all afternoon, Bartolo’s bow tie does not spin, not even a tiny bit.',
  '“My family has the biggest ears in the whole desert,” says Saffi. Bartolo grins. “Hmm. Then what are THOSE?” He looks at her ears. “Oh. That’s true!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Family Portrait Day on the Twinsun River, and {name} has set up an easel on the bank. “Paint me first!” says Bartolo Grinwater, a long green crocodile in a polka-dot bow tie. “Me and my VERY grand family!”',
  '“Where is your family?” asks Saffi Sandwhisk, a tiny sand-coloured fox with ears bigger than her head. “Busy. Being grand,” says Bartolo. Whirr! His bow tie spins right round. “It does that sometimes,” he says.',
  '“My great-great-granny was Queen of the River. She wore pearls as big as melons!” “Hmm,” says Saffi. “Then what’s THAT?” The “family pearls” around his neck are pond snails, slowly crawling away.',
  '“My grandpa was the fastest swimmer in the whole world. He beat a dolphin!” “Hmm. Then what are THOSE?” Saffi points. Bartolo is wearing bright yellow armbands. “They’re for style,” he sniffs.',
  '“And Grinwaters NEVER get muddy. We’re far too grand for mud.” “Hmm. Then what’s THAT?” There is mud right up to his eyebrows. “It’s a fancy face mask,” says Bartolo. “Very expensive.”',
  '“Also, my uncle swam to the moon. Twice. Before breakfast!” Whirr, whirr, WHIRR! The bow tie spins so fast it hums like a bee. Saffi writes it in her FACTS notebook, then crosses it out. “Hmm.”',
  '“And we are all wonderful singers! Listen to this! HOOOONK!” The birds shoot out of the trees. {name}’s paint pots wobble and tip. Saffi folds her huge ears flat. “…Lovely. Truly.”',
  '“Bartolo,” says Saffi gently, “you don’t need to tell me any more. I can SEE it all. Snails, armbands, mud, and a bow tie spinning like a windmill.” Bartolo’s bow tie slows down. He goes very quiet.',
  '{name} asks a simple question: “What is your real family like?” Bartolo looks at his toes. “Ordinary. My granny runs the river ferry. She carries animals across on her back. Nobody paints a ferry.”',
  'Saffi’s huge ears swivel like two satellite dishes. “I can hear a little bell.” Ding-ding! “That’s Granny’s ferry bell,” says Bartolo. {name} puts down the brush. “Then let’s go and find her!”',
  'There is Granny Grinwater, small and wrinkly, carrying a line of ducklings across the river. She is wearing yellow armbands too! “They run in the family, dear,” she says. “We Grinwaters are careful swimmers.”',
  '“Your grandpa carried forty ducklings home in the big storm,” says Granny. “And your great-great-granny piled up the stepping stones, so little ones could cross.” Bartolo’s bow tie stays perfectly still.',
  '“That’s better than being a queen,” whispers Bartolo. “And it’s true,” says Saffi. “That’s the best part. True stories don’t need any spinning.” She turns round. “{name}, paint THAT family!”',
  '{name} paints them all: Granny, Bartolo, Saffi, and the ducklings riding on Granny’s back. Bartolo keeps his armbands on for the picture. “For style,” he says. But this time he is smiling.',
  'At the show, a tall heron peers at the painting. “And who is YOUR family, Bartolo?” “Well, my great-great-granny was a queen…” Whirr! Bartolo stops. “No. She built stepping stones. And my granny runs the ferry!”',
  'Everybody cheers for Granny Grinwater. The ducklings line up for another ride. And all afternoon, Bartolo’s bow tie does not spin, not even a tiny little bit.',
  '“My family has the biggest ears in the whole desert,” says Saffi proudly. Bartolo grins. “Hmm. Then what are THOSE?” He looks at her ears. They are enormous. “Oh. That’s true!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s Family Portrait Day on the Twinsun River, where two suns warm the water, and {name} has set up an easel on the bank. “Paint me first!” says Bartolo Grinwater, a long green crocodile in a polka-dot bow tie. “Me and my VERY grand family!”',
  '“And where is your family?” asks Saffi Sandwhisk, a tiny sand-coloured fox with ears bigger than her head and a notebook marked FACTS. “Busy. Being grand,” says Bartolo. Whirr! His bow tie spins right round. “It does that sometimes,” he says quickly.',
  '“My great-great-granny was Queen of the River. She wore pearls as big as melons!” “Hmm,” says Saffi. “Then what’s THAT?” The “family pearls” around his neck are seven pond snails, slowly and politely crawling away.',
  '“My grandpa was the fastest swimmer in the whole world. He beat a dolphin, a speedy otter and a waterfall!” “Hmm. Then what are THOSE?” Saffi points. Bartolo is wearing bright yellow armbands. “They’re for style,” he sniffs.',
  '“And Grinwaters NEVER get muddy. We are far too grand for mud.” “Hmm. Then what’s THAT?” There is mud right up to his eyebrows, with a small frog sitting in it. “It’s a fancy face mask,” says Bartolo. “Very expensive. The frog is extra.”',
  '“Also, my uncle swam to the moon. Twice. Before breakfast!” Whirr, whirr, WHIRR! The bow tie spins so fast it hums like a bumblebee. Saffi writes it in her FACTS notebook, looks at it for a long time, then crosses it out. “Hmm.”',
  '“And we are all magnificent singers! Listen to this! HOOOONK!” Every bird shoots out of the trees at once. {name}’s paint pots wobble, tip and splat. Saffi folds her huge ears flat against her head. “…Lovely. Truly. Please stop.”',
  '“Bartolo,” says Saffi gently, “you don’t need to tell me any more. I can SEE it all. Snails, armbands, mud, and a bow tie spinning like a windmill in a storm.” The bow tie slows down, and Bartolo goes very, very quiet.',
  '{name} asks a simple question: “What is your real family like?” Bartolo looks down at his toes. “Ordinary,” he mumbles. “My granny runs the river ferry. She carries animals across on her back all day. Nobody ever paints a ferry.”',
  'Saffi’s huge ears swivel like two satellite dishes. “I can hear a little bell, far down the river.” Ding-ding! “That’s Granny’s ferry bell,” says Bartolo. {name} puts down the paintbrush. “Then let’s go and find her!”',
  'At the bend, there is Granny Grinwater, small and wrinkly, carrying a wobbly line of ducklings across the river. And she is wearing yellow armbands too! “They run in the family, dear,” she chuckles. “We Grinwaters are very careful swimmers.”',
  '“Your grandpa carried forty ducklings home through the big storm,” says Granny. “And your great-great-granny piled up the stepping stones, one by one, so little ones could cross.” And Bartolo’s bow tie stays perfectly, completely still.',
  '“That’s better than being a queen,” whispers Bartolo. “And it’s true,” says Saffi. “That’s the very best part. True stories don’t need any spinning.” She turns round, ears high. “{name}, paint THAT family!”',
  '{name} paints them all: Granny, Bartolo, Saffi, and the ducklings riding in a row on Granny’s knobbly back. Bartolo keeps his yellow armbands on for the picture. “For style,” he says. But this time he is smiling from ear hole to ear hole.',
  'At the show, a tall heron peers at the painting. “And who is YOUR family, Bartolo?” “Well, my great-great-granny was a queen…” Whirr! Bartolo stops and takes a breath. “No. She built stepping stones. And my granny runs the ferry!”',
  'Everybody cheers for Granny Grinwater, who blushes a darker green. The ducklings line up for another ride, quacking her name. And all afternoon, Bartolo’s bow tie does not spin, not even one tiny wobble.',
  '“My family, by the way, has the biggest ears in the whole desert,” says Saffi proudly. Bartolo grins a very wide crocodile grin. “Hmm. Then what are THOSE?” He looks at her ears. They are enormous. “Oh. That’s true!”',
];

export default {
  id: 'bartolo-grinwater-comes-from-grand-crocodiles',
  title: 'Bartolo Grinwater Comes From Very Grand Crocodiles (Whirr!)',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'shout-along'],
  source: { tale: 'The Fox and the Crocodile', origin: 'Aesopic tradition' },
  blurb:
    'Bartolo the crocodile says his family are queens, champions and moon-swimmers. Saffi the fennec fox has one question, “Hmm. Then what’s THAT?”, and his bow tie keeps spinning. {name} paints the portrait and finds out the true story is the best one.',
  lesson:
    'You don’t need to boast: the truth shows anyway, and a true story is often the best one.',
  artStyle:
    'Bright, chunky cut-paper collage with painted textures, like torn tissue and patterned papers layered on a sunny riverbank under two warm suns (one gold, one peach). Palette: river turquoise, reed green, sand, marigold, coral and a pop of polka-dot red. Bartolo Grinwater is a long, lanky green crocodile with knobbly back ridges, round friendly eyes, a red bow tie with white polka dots (drawn with spin lines and a little WHIRR whenever he fibs, and perfectly still when he tells the truth) and bright yellow armbands on his front legs. Saffi Sandwhisk is a tiny sand-coloured fennec fox with enormous pointy ears bigger than her head (they swivel like satellite dishes when she listens), a black button nose and a little notebook marked FACTS. Granny Grinwater is a small, wrinkly, darker-green crocodile with matching yellow armbands and a brass ferry bell tied to the tip of her tail, usually with a row of fluffy yellow ducklings on her back. The child stands at a wooden easel with a paint-spattered smock and a jar of brushes. A tall grey heron judges the portraits.',
  scenes: [
    'Sunny riverbank under two suns, bunting reading FAMILY PORTRAIT DAY; the child at an easel; Bartolo striking a grand pose, bow tie neat.',
    'Saffi looking up at Bartolo with her notebook; Bartolo’s bow tie mid-spin with WHIRR lines; nobody else beside him.',
    'Close-up of Bartolo’s “pearl necklace”: seven pond snails, one waving goodbye as it crawls off his neck; Saffi pointing.',
    'Bartolo flexing proudly, wearing bright yellow armbands; Saffi pointing at them; a dolphin in a thought bubble looking unconvinced.',
    'Bartolo with mud up to his eyebrows and a small frog sitting on his nose; Saffi pointing; the child trying not to laugh.',
    'Bartolo gesturing at the pale daytime moon; the bow tie a blur, humming; Saffi writing in FACTS and crossing it out.',
    'Bartolo singing with his mouth wide open, HOOOONK in big letters; birds bursting from the trees; paint pots tipping; Saffi’s ears folded flat.',
    'Saffi standing gently beside a quiet, droopy Bartolo; the bow tie slowing down; little drawings of snails, armbands and mud floating around.',
    'The child sitting beside Bartolo on the bank, asking; Bartolo looking at his toes; a tiny ferry far away down the river.',
    'Saffi’s ears swivelling like satellite dishes towards a tiny ding-ding; Bartolo pointing; the child putting down the brush.',
    'At the river bend: little wrinkly Granny Grinwater in yellow armbands, a bell on her tail, carrying a wobbly line of ducklings across.',
    'Granny telling stories with two picture-bubbles: a crocodile in a storm with forty ducklings on his back, and a crocodile stacking stepping stones; Bartolo’s bow tie perfectly still.',
    'Bartolo hugging Granny; Saffi with her ears high, turning to the child and pointing at the easel.',
    'The child painting the portrait: Granny, Bartolo in armbands, Saffi, and the ducklings in a row; Bartolo smiling.',
    'The show: the tall heron peering at the painting; Bartolo starting to boast, bow tie twitching, then stopping with a hand up.',
    'Crowd of river animals cheering for Granny; ducklings queuing for a ferry ride; the bow tie completely still.',
    'Bartolo and Saffi side by side at sunset, Bartolo grinning and pointing at Saffi’s enormous ears; the child laughing and adding a last dot of paint.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 10,
      ask: 'How should {name} and Saffi find Granny’s ferry: follow the ding-ding of the bell, or follow the little ripples?',
      options: [
        {
          icon: '🔔',
          label: 'Follow the bell',
          line: '{name} and Saffi follow the ding-ding of the bell, all the way to the river bend.',
        },
        {
          icon: '🌊',
          label: 'Follow the ripples',
          line: '{name} and Saffi follow the little ripples, all the way to the river bend.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'What should {name} paint in the sky of the family portrait: two warm suns or a rainbow?',
      options: [
        {
          icon: '☀️',
          label: 'Two warm suns',
          line: '{name} paints two warm suns at the top of the picture.',
        },
        {
          icon: '🌈',
          label: 'A rainbow',
          line: '{name} paints a bright rainbow at the top of the picture.',
        },
      ],
    },
  ],
} satisfies StarterStory;
