import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, sky. Hello, {name}.',
  '“Puff! I win!”',
  'Granny mole. Big cloak!',
  '“No bending!” Bow, bow.',
  'Puff, puff! “Hold on!”',
  'PUFF! Pasties roll!',
  'Creak… flump! Oops, oak.',
  'Look, {name}! Bend, pop!',
  'Bow low. “Puff… phew.”',
  'Warm, warm, warm.',
  'Cloak off! Picnic!',
  '“Strong is warm.”',
  'Yum. “Help an oak?”',
  'Bend a little. Up!',
  'Goodnight, Sun.',
  'Soft puff. Sway… sway…',
  'Goodnight, warm {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Look up, {name}! That big grey cloud is Bellows. He’s the North Wind. He counts every time he blows. “Puff one! Puff two!”',
  '“I’m the strongest!” says Bellows to the Sun. “Let’s have a contest!” The Sun is sleepy. “All right, dear,” she says.',
  'Down below, {name} is walking home with Granny Pennywort. She’s a mole. She loves her warm cloak so much that she gave it a name. It’s called Billowcape!',
  'There’s a big oak tree on the hill. “I never bend!” he says. Down by the water, there are some tall, thin plants called reeds. They bend all the time.',
  '“Whoever gets that cloak off her wins!” says Bellows. Puff! He blows and blows. The cloak flaps. “Hold on, Billowcape!” says Granny.',
  'He blows even harder. Puff ninety-nine! It’s so cold! So Granny holds her cloak even tighter.',
  'PUFF one hundred! The big oak tree won’t bend, so the wind pushes him right over! Flump! “Nobody saw that,” he says.',
  'But {name} sees the reeds. The wind blows, and they bend down low. Then they pop back up! The wind can’t knock them over.',
  'They stay down low, like the reeds. The wind goes right over their heads! Soon Bellows is too tired to blow. “Phew!” The cloak is still on.',
  'Now it’s the Sun’s turn. She doesn’t push. She doesn’t shout. She just shines, and it gets warm.',
  '“Ooh, now I’m too hot,” says Granny. So she takes off her cloak! The Sun wins! Granny puts it on the grass, and they have a picnic.',
  'Bellows is sulking. He’s sad. “You don’t have to be loud to be strong,” says the Sun. “You can be strong and gentle.”',
  'Now Bellows feels better. “Thank you,” he says. Then they hear a voice. “Um… can somebody help me?” It’s the oak tree! He’s still on the ground.',
  '“You have to bend a little, like the reeds,” says {name}. So the oak tree bends. Bellows gives him a push, and up he comes!',
  'Now the Sun goes down. Granny goes home and hangs up Billowcape.',
  'Bellows tries something new. He blows very, very softly. The reeds go back and forth, back and forth, until they fall asleep.',
  'You’re strong and gentle too, {name}. Goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Look up, {name}, high over Thrumpet Hill. There’s Bellows Blusterby, the North Wind, a big grey cloud, counting his own puffs out loud.',
  '“Puff forty-two! I’m the strongest,” he booms. “Let’s have a contest!” The Sun shuffles up late in her slippers. “Alright, dear.”',
  'Below, {name} is walking Granny Pennywort the mole home with a basket of turnip pasties. Her patchwork cloak is called Billowcape.',
  'On the hill stands Mister Oakhurst Upright, the oak. “Bending is for spaghetti!” Down by the stream, the reeds bow to a snail.',
  '“Whoever gets that cloak off wins,” says Bellows. Puff! Puff! The cloak flaps. “Hold on, Billowcape!” says Granny Pennywort.',
  'Bellows blows harder to beat his record. It’s freezing! Leaves fly. Pasties roll away. But the colder it gets, the tighter Granny Pennywort holds on. She does up all eleven buttons.',
  '“Watch me not bend!” says the oak. PUFF one hundred! Creak… flump! The oak lies down, roots wiggling. “Nobody saw that.”',
  'But {name} notices the reeds by the stream. Each gust bends them low, and each time they spring right back up.',
  'The wind rushes over their heads like a river. At last Bellows runs out of puff. “Puff… one hundred and… phew.”',
  'Now it is the Sun’s turn. She doesn’t push or shout. She just rises, slow and golden, humming like a warm bath.',
  'Now it’s too warm for a cloak. Granny Pennywort undoes one button, then all eleven. “Billowcape, you’re too toasty!” She spreads it out for a picnic. The Sun wins!',
  'Bellows sulks into a small grey puff. The Sun pats him. “Strong isn’t loud, dear. Sometimes strong is warm and gentle.”',
  'Bellows sniffs and takes a bite. “Thank you.” Then a voice calls from the grass. “Ahem. Could somebody… help an oak?”',
  'Bellows tries a giant puff. Nothing. “Bend a little, like the reeds,” says {name}. So the oak bends, wiggles, and up he comes!',
  'The Sun sets slowly behind Thrumpet Hill, yawning pink and gold. At home, Granny Pennywort hangs Billowcape on her hook.',
  'And Bellows tries something new. He breathes out the softest puff ever and rocks the reeds like cradles. Sway… sway…',
  'Oh, {name}, you are strong in the warm way, gentle as the Sun and bendy as a reed. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Look up, {name}, high over Thrumpet Hill, where the evening sky is turning peach. There’s Bellows Blusterby, the North Wind, a big grey cloud with puffy cheeks, counting his own puffs out loud.',
  '“Puff forty-two! I’m the strongest thing in the sky,” he booms. “Let’s have a contest!” The Sun shuffles up late, as usual, in her fuzzy slippers. “Alright, dear,” she yawns.',
  'Down below, {name} is walking Granny Pennywort the mole home with a basket of warm turnip pasties. Granny wears a patchwork cloak with eleven buttons. Its name is Billowcape.',
  'On the hilltop stands Mister Oakhurst Upright, a very stiff old oak. “Bending is for spaghetti!” he says. Down by the stream, the Swishling reeds bow politely to a passing snail. “After you!”',
  '“Whoever gets that cloak off wins,” says Bellows. Puff! Puff! Billowcape flaps like a flag. “Hold on, Billowcape!” says Granny Pennywort, and she hugs the cloak tighter.',
  'Bellows blows harder, counting louder, trying to beat his own record. Leaves fly. Pasties roll down the hill. Granny Pennywort does up all eleven buttons, one by one.',
  '“Watch me not bend!” calls the oak. PUFF ONE HUNDRED! Creeeak… flump! Mister Upright lies on the soft grass, roots wiggling in the air like toes. “Nobody saw that.”',
  'But {name} is watching the reeds by the stream. Every gust bends them low, low, low. And every single time, they spring right back up, swishing and perfectly fine.',
  'The wind rushes over their heads like a river over pebbles. Bellows blows and blows until he runs out of puff. “Puff… one hundred and… phew.” He flops, a saggy little cloud.',
  'Now it is the Sun’s turn. She doesn’t push. She doesn’t shout. She just rises, slow and golden, humming a warm, slow tune, like bathwater pouring.',
  'Granny Pennywort undoes one button, then two, then all eleven. “Billowcape, you’re far too toasty!” She takes off the cloak and spreads it on the grass for a picnic.',
  'Bellows sulks into a small grey puff. “Fifty-nil to… her?” The Sun pats his cloudy head. “Strong isn’t always loud, dear. Sometimes strong is warm and gentle.”',
  'Bellows sniffs, then takes a big bite. “Thank you,” he mumbles. Then a voice calls from the grass. “Ahem. Could somebody please help an oak up?”',
  'Bellows tries a giant puff. Nothing happens. “Pushing won’t work,” says {name}. “Bend a little, like the reeds.” So the oak bends his creaky trunk, wiggles his roots, and up he comes!',
  'The Sun sets slowly behind Thrumpet Hill, yawning pink and gold. At home, Granny Pennywort hangs Billowcape on her hook and tucks eight little grandmoles into bed.',
  'And Bellows tries something new. He breathes out softly, the gentlest puff he has ever puffed, and rocks the reeds like cradles. He counts their sways instead. One… two…',
  'Oh, {name}, you are strong in the warm way, gentle as the Sun, bendy as a reed, and loved all the way up to the sky. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Look up, {name}, high over Thrumpet Hill, where the evening sky is turning the color of peaches. There’s Bellows Blusterby, the North Wind, a big grey cloud with puffed-out cheeks, counting his own puffs out loud.',
  '“Puff forty-two! I’m the strongest thing in the whole sky,” he booms. “Let’s have a contest!” Auntie Apricot the Sun shuffles up late, as usual, in her fuzzy slippers. “Alright, dear,” she yawns.',
  'Down below, {name} is walking Granny Pennywort the mole home with a basket of warm turnip pasties. Granny wears a patchwork cloak with eleven buttons. The cloak is called Billowcape, and Granny talks to it.',
  'On the hilltop stands Mister Oakhurst Upright, the stiffest oak for miles. “Bending is for spaghetti!” he announces. Down by the stream, the Swishling reeds bow politely to everyone, even to a passing snail. “After you!”',
  '“Whoever gets that cloak off wins,” says Bellows, and he takes a big breath. Puff! Puff! Billowcape flaps like a flag. “Hold on, Billowcape!” cries Granny Pennywort, and she hugs the cloak tighter.',
  'Bellows blows harder, counting louder, trying to beat his own record. Leaves fly. Pasties tumble down the hill. Granny Pennywort does up all eleven buttons, one by one, and squeezes her eyes shut.',
  '“Watch me not bend!” calls the oak. PUFF ONE HUNDRED! Creeeak… flump! Mister Upright topples gently onto the soft grass, his roots wiggling in the air like toes. “Nobody saw that,” he says.',
  'But {name} is watching the reeds by the stream. Every gust bends them low, low, low, right down to the water. And every single time, they spring back up again, swishing and perfectly fine.',
  'The wind rushes over their heads like a river over pebbles. Bellows blows and blows until he runs right out of puff. “Puff… one hundred and… phew.” He flops down, a saggy little cloud.',
  'Now it is the Sun’s turn. Auntie Apricot doesn’t push. She doesn’t shout. She doesn’t even count. She just rises, slow and golden, humming a warm, sleepy tune, like bathwater pouring into a tub.',
  'Granny Pennywort undoes one button, then two, then all eleven. “Billowcape, you’re far too toasty!” She takes off the cloak, shakes it out and spreads it on the grass for a picnic.',
  'Bellows sulks into a small grey puff. “Fifty-nil to… her?” Auntie Apricot pats his cloudy head. “Strong isn’t always loud, dear. Sometimes the strongest thing is warm and gentle.”',
  'Bellows sniffs, then takes a very big bite. “Thank you,” he mumbles, with pastry on his chin. Then a voice calls from the grass. “Ahem. Could somebody please help an oak up?”',
  'Bellows tries a giant puff. Nothing happens. “Pushing won’t work,” says {name}. “Bend a little, like the reeds.” So the oak bends his creaky trunk, wiggles his roots, and up he comes! “Perhaps a little spaghetti is fine,” he admits.',
  'Auntie Apricot sets slowly behind Thrumpet Hill, yawning pink and gold. At home, Granny Pennywort hangs Billowcape on her hook and tucks eight little grandmoles into bed, one by one.',
  'And Bellows tries something brand new. He breathes out softly, the gentlest puff he has ever puffed, and rocks the reeds like cradles. Instead of counting puffs, he counts their sways. One… two… three…',
  'Oh, {name}, you are strong in the warm way: gentle as the Sun, bendy as a reed, brave as a mole in a big wind, and loved all the way up past the clouds. Goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Look up, {name}, high over Thrumpet Hill, where the evening sky is turning the color of ripe peaches. There’s Bellows Blusterby, the North Wind, a big grey cloud with puffed-out cheeks and an icicle moustache, counting his own puffs out loud.',
  '“Puff forty-two! I’m the strongest thing in the whole sky,” he booms, “and I keep score.” Auntie Apricot the Sun is late, as usual, shuffling up in her fuzzy slippers. “Let’s have a contest!” says Bellows. “Alright, dear,” she yawns.',
  'Far below, {name} is walking Granny Pennywort the mole home along Wickerlamp Lane, with a basket of warm turnip pasties. Granny wears an enormous patchwork cloak with eleven buttons. The cloak is called Billowcape, and Granny chats to it all the way.',
  'On the hilltop stands Mister Oakhurst Upright, the stiffest, proudest oak for miles, with a mossy beard. “Bending is for spaghetti!” he announces. Down by the stream, the Swishling reeds bow politely to everyone, even to a passing snail. “After you!”',
  '“Whoever gets that cloak off the mole wins,” says Bellows, and he takes an enormous breath. Puff! Puff! Billowcape flaps like a flag on a ship. “Hold on, Billowcape!” cries Granny Pennywort, and she hugs the cloak tighter than ever.',
  'Bellows blows harder, counting louder, determined to beat his own record. Leaves fly. Turnip pasties tumble down the hill like runaway wheels. Granny Pennywort does up all eleven buttons, one by one, pulls up the hood and squeezes her eyes shut.',
  '“Watch me not bend!” calls the oak, standing straighter than a ruler. PUFF ONE HUNDRED! Creeeak… flump! Mister Upright topples gently onto the soft grass, roots wiggling in the air like toes. “Nobody saw that,” he says, very quietly.',
  'But {name} is watching the reeds by the stream. Every gust bends them low, low, low, right down to the water. And every single time the wind passes, they spring back up again, swishing and swaying, unbroken and perfectly fine.',
  'The wind rushes over their heads like a river over pebbles, and not one gust can catch them. Bellows blows and blows until he runs right out of puff. “Puff… one hundred and… phew.” He flops down, a saggy little cloud.',
  'Now it is the Sun’s turn. Auntie Apricot doesn’t push. She doesn’t shout. She doesn’t even count. She just rises, slow and golden over the hill, humming a warm, sleepy tune, like bathwater pouring into a tub.',
  'The air grows soft and cozy. Granny Pennywort undoes one button, then two, then all eleven. “Billowcape, you’re far too toasty!” She takes off the cloak, gives it a shake and spreads it on the grass for a picnic.',
  'Bellows sulks into a small grey puff. “Fifty-nil to… HER? But I was so loud!” Auntie Apricot pats his cloudy head with a warm beam. “Strong isn’t always loud, dear. Sometimes the strongest thing of all is warm and gentle.”',
  'Bellows sniffs, then takes a very big bite. “Thank you,” he mumbles, with pastry crumbs in his icicle moustache. Then a muffled voice calls from the grass. “Ahem. Excuse me. Could somebody please help an oak up?”',
  'Bellows tries his biggest puff. Nothing happens. “Pushing won’t work,” says {name}. “Bend a little, like the reeds.” So, for the very first time, the oak bends his creaky trunk, wiggles his roots, and up he comes! “Perhaps a little spaghetti is fine,” he admits.',
  'Auntie Apricot sets slowly behind Thrumpet Hill, yawning pink and gold and lavender. At home in her burrow, Granny Pennywort hangs Billowcape on her hook and tucks eight little grandmoles into eight little beds, one by one.',
  'And Bellows tries something brand new. He breathes out softly, the gentlest puff he has ever puffed, and rocks the reeds by the stream like cradles. Instead of counting his puffs, he counts their sleepy sways. One… two… three…',
  'Oh, {name}, you are strong in the warm way: gentle as the Sun, bendy as a reed, brave as a little mole in a big wind, and loved all the way up past the clouds and back again. Goodnight.',
];

export default {
  id: 'bellows-blusterby-counts-his-puffs',
  title: 'Bellows Blusterby Counts His Puffs',
  mood: 'bedtime',
  genre: 'fablesKindness',
  voice: 'tender-lyrical',
  touches: ['grumpy-heart', 'you-can-be', 'slow-down'],
  source: {
    tale: 'The North Wind and the Sun + The Oak and the Reeds',
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'Bellows the North Wind keeps score of everything, so he bets the sleepy Sun he can blow the cloak off a little mole. Puff one hundred knocks a very proud oak flat on his back, but {name} has been watching the reeds. A warm, slow bedtime story about the strongest kind of gentle.',
  lesson:
    'Gentle and warm can do what rough and loud cannot, and bending a little is a kind of strong.',
  artStyle:
    'Soft chalk pastel on blue-grey toned paper, with smudgy, curling wind lines you could trace with a finger and warm light that glows through the paper. Evening palette of peach, apricot, lavender and slate blue, growing deeper and quieter toward the last pages, which end in moonlit indigo. Thrumpet Hill is a round green hill with a winding path called Wickerlamp Lane lined with little paper lanterns, a stream at its foot full of reeds, and a mole burrow door with a round brass knob. Bellows Blusterby, the North Wind, is a big grey cumulus cloud with fat puffed-out cheeks, bushy cloud eyebrows and a frosty icicle moustache; his counted puffs float beside him as wispy numbers (42, 99, 100). Auntie Apricot, the Sun, is a round apricot-orange sun with freckles, heavy sleepy eyelids and fuzzy pink slippers peeking out under her lower rays. Granny Pennywort Burrowes is a small velvety black star-nosed mole (her pink star nose is her brightest feature) wearing Billowcape, an enormous patchwork cloak of mismatched squares with eleven mismatched buttons, and carrying a wicker basket of golden turnip pasties. Mister Oakhurst Upright is a tall, ramrod-straight oak with a stern knotty face, bushy bark eyebrows and a mossy beard. The Swishling reeds are slender green reeds with round brown velvety tops like bobble hats, always mid-bow. The eight grandmoles are tiny, round and fluffy. Nobody is ever hurt: the oak lands gently on soft grass.',
  scenes: [
    'An evening sky over Thrumpet Hill; Bellows the grey cloud with puffed cheeks and icicle moustache, wispy numbers floating beside him; the child small on the hill below, looking up.',
    'Bellows booming a challenge; Auntie Apricot the freckled sun peeping up late over the hill in fuzzy pink slippers, mid-yawn.',
    'The child walking with Granny Pennywort the star-nosed mole along Wickerlamp Lane, her huge patchwork cloak trailing, a basket of turnip pasties on her arm.',
    'Mister Oakhurst Upright standing ramrod-straight on the hilltop, nose in the air; below, the Swishling reeds bowing politely to a tiny snail.',
    'Bellows blowing; the patchwork cloak flapping like a flag; Granny Pennywort hugging it to her, little feet braced.',
    'A big gust: leaves flying, turnip pasties rolling down the hill like wheels, Granny buttoning eleven buttons with her eyes squeezed shut; a floating “99”.',
    'A wispy “100”; the stiff oak toppling gently onto soft grass, roots in the air wiggling like toes, his face pretending nothing happened.',
    'Close-up of the reeds bent low to the water in the wind, and the child watching them spring back up, eyes wide.',
    'The child and Granny Pennywort low among the reeds while the wind streams over like a river; Bellows flopped and saggy above.',
    'Auntie Apricot rising slowly, golden and warm, eyes half-closed, humming; warm light pouring over the hill like bathwater.',
    'Granny Pennywort with the cloak off, spreading Billowcape on the grass like a picnic rug, fanning herself; the retrieved pasties in a pile.',
    'Bellows shrunk to a small sulking grey puff; Auntie Apricot patting his head with one warm ray.',
    'Bellows with a big bite of turnip pasty and crumbs in his icicle moustache; in the grass, the toppled oak waving one root.',
    'The oak bending his trunk for the first time and wiggling back upright, leaning just a little; the child cheering, a gentle breeze from Bellows.',
    'Sunset in pink, gold and lavender; inside the burrow, Billowcape on a hook and eight tiny grandmoles in eight tiny beds.',
    'Moonlight on the stream; Bellows breathing the softest puff, the reeds swaying like cradles, tiny numbers 1, 2, 3 drifting like sleepy sheep.',
    'The child tucked in at a window looking out at Thrumpet Hill: a sleeping cloud, a leaning oak, swaying reeds and a quiet moon.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 8,
      ask: 'The wind is roaring! How should {name} and Granny Pennywort bend: bow low like the reeds, or curl up small like snails?',
      options: [
        {
          icon: '🌾',
          label: 'Bow like the reeds',
          line: '{name} and Granny Pennywort bow low like the reeds, right down by the stream.',
        },
        {
          icon: '🐌',
          label: 'Curl up like snails',
          line: '{name} and Granny Pennywort curl up small like snails, right down among the reeds.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Bellows is sulking. What should {name} give the grumpy little cloud: a turnip pasty, or a warm hug?',
      options: [
        {
          icon: '🥟',
          label: 'A turnip pasty',
          line: '{name} gives Bellows a warm turnip pasty from the basket.',
        },
        {
          icon: '🤗',
          label: 'A warm hug',
          line: '{name} gives Bellows a warm hug, and a turnip pasty too.',
        },
      ],
    },
  ],
} satisfies StarterStory;
