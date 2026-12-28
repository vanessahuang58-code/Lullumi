import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Long dog! Hi, {name}!',
  'DIBS! Gulp it quick!',
  'DIBS! Boing!',
  'DIBS! Ptooey!',
  '“I live here!”',
  'DIBS! A frilly egg!',
  'SNAP!',
  '“Dibth! Ow!”',
  'Hum, hum, {name}.',
  '“Not an egg!”',
  'Oh. Empty basket.',
  'DIB… look.',
  'Look! Sniff! Tap!',
  'LOOK, then gulp!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Egg Hunt Day, {name}, down here by the sea! And Dabney’s a dog who’s as long as can be!',
  '“DIBS” means it’s mine. He says, “DIBS! I was first! I’ll gulp it down quick, or I think I will burst!”',
  '“DIBS!” It’s a round thing! He bites it. Oh no! It’s only a beach ball. BOING! Watch it go!',
  '“DIBS!” It’s a grey thing! He bites it. It’s hard! It’s only a stone that was there in the yard.',
  '“DIBS!” It’s a shell. But a snail says, “That’s ME!” “Look first,” says {name}. “Then you’ll know what you see!”',
  'He won’t look at all. He just grabs. He won’t stop! “DIBS! That’s a grey egg with frills on the top!”',
  'He bites it up quick. But that isn’t an egg! SNAP! It bites HIM! And he hops on one leg.',
  'It’s got him! His tongue’s stuck! “Dibth! Ow!” Dabney cries. He spins till he’s tied in a knot. What a size!',
  'The shell starts to hum when they’re calm and they’re still. So {name} hums too, on the sand by the hill.',
  'It opens! “I’m not any egg, can’t you see? I’m an OYSTER!” she says. “You should look before me!”',
  'His tongue is so sore, and he has no eggs yet. His basket is empty. He’s sad and he’s wet.',
  'A pearl’s in the shell, and it’s shiny and white. “DIB…” Then he stops. “No, it’s yours. That’s not right.”',
  'She shows him a rock. This time, Dabney looks first. It’s a real golden egg! He’s so glad he could burst!',
  '“I’ll LOOK, and then gulp!” That’s his new rule today. And his tail, way back there, wags to say, “Hooray!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Egg Hunt Day at Barnacle Bay! Dabney Dibbs is so long his tail end is still on its way. {name} holds the basket.',
  'Dabney’s one rule is the rule he likes best: “DIBS, DIBS, I saw it first! Gulp it quick before I burst!”',
  'He spots something round and white on the sand. “DIBS!” It’s a beach ball. BOING! Not quite what he planned.',
  'He spots something round and grey and small. “DIBS!” It’s a pebble. Ptooey! Not an egg at all.',
  '“DIBS!” A curly shell. A snail peeps out: “I live here! Put me down!” “Look first!” says {name}. “Looking is slow!”',
  'Now Dabney is hungry and grumpy and cross. He spies a grey, frilly egg on the moss. “DIBS, DIBS, I saw it first! Gulp it quick before I burst!”',
  'He snaps it up quick without one look. But the frilly egg snaps back. SNAP! Like a shutting book.',
  'It clamps on his tongue! “Dibth! Ow-ow-ow!” He spins round so fast he ties himself in a bow.',
  'Then {name} hears the shell humming, low and sweet, each time that Dabney stands still on all four feet.',
  'The shell creaks open. “Hmph! I’m Auntie Pearline, an OYSTER, my dear! Look before you gulp, young sausage. Is that clear?”',
  'Dabney’s tongue is sore and his basket is bare. Everyone else has eggs. It doesn’t seem fair.',
  'Inside the oyster a pearl gleams white. “DIB…” Dabney stops, and he looks. “That’s yours. That’s right.”',
  'Pearline points to a rock. Dabney looks, sniffs, taps. The Golden Egg! “LOOK, LOOK, I looked first! Then I’ll gulp before I burst!”',
  'Egg sandwiches for all, a song for Pearline too, and at last Dabney’s tail end arrives, wagging, “Woo-hoo!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Egg Hunt Day at Barnacle Bay! Here comes Dabney Dibbs, a sausage dog so long that his front end arrives first, and his tail end takes ages to come along. {name} carries the basket.',
  'Dabney has one rule, and it’s the rule he loves best. He shouts it at breakfast and he shouts it at rest: “DIBS, DIBS, I saw it first! Gulp it quick before I burst!”',
  'He spots something round and white on the sand. “DIBS!” He leaps with a wiggle, but it’s a beach ball. BOING! It bounces him back where he started. Not quite what he planned.',
  'He spots something round and grey and small. “DIBS!” He grabs it and chomps. It’s a pebble. Ptooey! It’s hard as a door and not an egg at all.',
  '“DIBS!” A curly brown shell! A snail peeps out. “Excuse me, I live here! Put me down!” “Look first, Dabney!” says {name}. Dabney huffs. “Looking is SLOW!”',
  'Now Dabney is hungry, and grumpy, and cross, and grumpy dogs grab even faster. He spies a grey, frilly egg on the moss. “DIBS, DIBS, I saw it first! Gulp it quick before I burst!”',
  'He snaps it up quick without even one look. But the frilly grey egg is not an egg. It snaps right back. SNAP! Like the cover of a heavy old book.',
  'It clamps tight on his tongue! “Dibth! Ow-ow-ow!” Dabney spins left. His tail end spins right. Round and round, until the long dog is tied up in a bow.',
  'Then {name} hears something. Whenever Dabney stops stamping, the shell hums, low and sweet. Whenever he stamps, it snaps tighter. Maybe it needs calm, not a rush.',
  'The shell creaks open, slow as a yawn. “Hmph! I’m Auntie Pearline. I’m an OYSTER, my dear, and I was having a nap! Look before you gulp, young sausage. Is that clear?”',
  'Dabney’s tongue is sore and his basket is bare. Bunnies have eggs, and crabs have eggs, and even the snail has one balanced on its shell. It doesn’t seem fair.',
  'Then Pearline opens wide. Inside, a pearl gleams as round and white as an egg. “DIB…” says Dabney. Then he stops. He looks. “That’s not an egg. That’s yours.”',
  'Pearline smiles and points to a rock. Dabney looks. He sniffs. He taps. It’s the Golden Egg, wrapped in foil! “LOOK, LOOK, I looked first! Then I’ll gulp before I burst!”',
  'There are egg sandwiches for all, and a sea song for Pearline too. And at long, long last, Dabney’s tail end arrives at the party, wagging the happiest wag ever: “Woo-hoo!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Egg Hunt Day at Barnacle Bay, where the moon tide leaves shells in a glittery spray! Here comes Dabney Dibbs, a sausage dog so long that his front end arrives first, and his tail end takes ages to come along. {name} carries the basket.',
  'Dabney has one rule, and it’s the rule he loves best. He shouts it at breakfast and he shouts it at rest, and once he even shouted it in his sleep: “DIBS, DIBS, I saw it first! Gulp it quick before I burst!”',
  'He spots something round and white on the sand. “DIBS!” He leaps with a wiggle, but it’s a big beach ball. BOING! It bounces him all the way back where he started. Not quite what he planned.',
  'He spots something round and grey and small. “DIBS!” He grabs it and chomps. It’s a pebble. Ptooey! It’s as hard as a doorknob, and it isn’t an egg at all.',
  '“DIBS!” A curly brown shell! A snail peeps out and frowns. “Excuse me, I live here! Put me down!” “Look first, Dabney!” says {name}. Dabney huffs. “Looking is SLOW! Eggs don’t wait!”',
  'Now Dabney is hungry, and grumpy, and cross, and grumpy dogs grab even faster than hungry ones. He spies a grey, frilly egg on a rock of green moss. “DIBS, DIBS, I saw it first! Gulp it quick before I burst!”',
  'He snaps it up quick without even one look. But the frilly grey egg isn’t an egg, and it doesn’t like being snapped at. It snaps right back. SNAP! Like the cover of a heavy old book.',
  'It clamps tight on the tip of his tongue! “Dibth! Ow-ow-ow!” Dabney spins left. His tail end, which has only just caught up, spins right. Round and round they go, until the long dog is tied up in a bow.',
  'Then {name} notices something. Whenever Dabney stops stamping, the shell hums, low and sweet. Whenever he stamps, it snaps even tighter. Maybe this shell needs calm, not a rush.',
  'The shell creaks open, slow as a yawn. “Hmph! I’m Auntie Pearline. I am an OYSTER, my dear, and I was having a very nice nap! Look before you gulp, young sausage. Is that perfectly clear?”',
  'Dabney’s tongue is sore and his basket is bare. The bunnies have eggs, the crabs have eggs, and even the snail has one balanced on top of its shell. Dabney sits down. It doesn’t seem fair.',
  'Then Pearline opens wide. Inside, a pearl gleams, as round and as white as the finest egg. “DIB…” says Dabney. Then he stops. He looks, properly. “That’s not an egg. That’s your treasure. Keep it.”',
  'Pearline smiles and points her frilly shell at a rock. Dabney looks. He sniffs. He taps, very gently. It’s the Golden Egg, wrapped in shiny foil! “LOOK, LOOK, I looked first! Then I’ll gulp before I burst!”',
  'There are egg sandwiches for everyone, and a sea song for Pearline, who hums along. And at long, long last, Dabney’s tail end arrives at the party, wagging the happiest wag the bay has ever seen: “Woo-hoo!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s Egg Hunt Day at Barnacle Bay, where the moon tide leaves shells in a glittery spray! Here comes Dabney Dibbs, a sausage dog so remarkably long that his front end arrives first, and his tail end takes ages and ages to come along. {name} carries the basket.',
  'Dabney has one rule, and it’s the rule he loves best. He shouts it at breakfast and he shouts it at rest, and once, by mistake, he even shouted it in his sleep at the moon: “DIBS, DIBS, I saw it first! Gulp it quick before I burst!”',
  'He spots something round and white on the sand. “DIBS!” He leaps with a wiggle, a waggle and a twirl, but it’s an enormous beach ball. BOING! It bounces him all the way back to where he started. Not quite what he planned.',
  'He spots something round and grey and small. “DIBS!” He grabs it and gives it a chomp. It’s a pebble. Ptooey! It’s as hard as a doorknob, it tastes of old puddles, and it isn’t an egg at all.',
  '“DIBS!” A curly brown shell! A snail peeps out and frowns at him. “Excuse me, I live here! Put me down this minute!” “Look first, Dabney!” says {name}. Dabney huffs. “Looking is SLOW! Eggs don’t wait around!”',
  'Now Dabney is hungry, and grumpy, and cross, and everybody knows that grumpy dogs grab even faster than hungry ones. He spies a grey, frilly egg on a rock of green moss. “DIBS, DIBS, I saw it first! Gulp it quick before I burst!”',
  'He snaps it up quick without even one look. But the frilly grey egg isn’t an egg at all, and it does not enjoy being snapped at before lunch. It snaps right back. SNAP! Like the cover of a heavy old book.',
  'It clamps tight on the very tip of his tongue! “Dibth! Ow-ow-ow!” Dabney spins left. His tail end, which has only just caught up, spins right. Round and round they go, front and back, until the long dog is tied up in a bow.',
  'Then {name} notices something curious. Whenever Dabney stops stamping, the shell hums, low and sweet, like a kettle almost ready. Whenever he stamps, it snaps even tighter. Maybe this shell needs calm, not a rush.',
  'The shell creaks open, slow as a yawn. “Hmph! I’m Auntie Pearline. I am an OYSTER, my dear, not a breakfast, and I was having a very nice nap! Look before you gulp, young sausage. Is that perfectly clear?”',
  'Dabney’s tongue is sore and his basket is bare. The bunnies have eggs, the crabs have eggs, and even the snail has one balanced on top of its shell, like a hat. Dabney flops down on the sand. It doesn’t seem fair.',
  'Then Pearline opens wide. Inside, a pearl gleams, as round and as white as the finest egg in the world. “DIB…” says Dabney. Then he stops. He looks, properly, for the very first time. “That’s not an egg. That’s your treasure. Keep it.”',
  'Pearline smiles and points her frilly shell at a lumpy rock. Dabney looks. He sniffs. He taps it, very gently, with one paw. It’s the Golden Egg, wrapped in shiny foil, the prize of the whole hunt! “LOOK, LOOK, I looked first! Then I’ll gulp before I burst!”',
  'There are egg sandwiches for everyone, and a sea song for Pearline, who hums along with her shell half open. And at long, long last, Dabney’s tail end arrives at the party, wagging the happiest wag Barnacle Bay has ever seen: “Woo-hoo!”',
];

export default {
  id: 'dabney-dibbs-says-dibs-before-he-looks',
  title: 'Dabney Dibbs Says DIBS! (Before He Looks)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'grumpy-heart', 'oops-to-wow'],
  source: { tale: 'The Dog and the Oyster', origin: 'Aesop’s Fables (Townsend no. 290)' },
  blurb:
    'Dabney Dibbs is the longest sausage dog at Barnacle Bay, and he shouts “DIBS!” at anything round before he looks at it. A beach ball, a pebble and a very cross oyster later, {name} finds the calm that gets him unstuck. Shout the DIBS with him!',
  lesson: 'Look before you gulp: rushing in without looking can land you in a pinch.',
  artStyle:
    'Bright, bouncy cut-paper collage with torn-paper edges and visible paper grain, plus little crayon scribbles for motion and sound words, like a seaside scrapbook. Palette: sand yellow, sea turquoise, coral red, pebble grey and moon-tide lilac, with a pale daytime moon hanging low over the sea. Barnacle Bay is a curved little beach with striped beach huts, rock pools, mossy rocks and bunting strung between two poles for Egg Hunt Day. Dabney Dibbs is an extremely long, chestnut-brown sausage dog in a red-and-white stripy swimsuit that stretches the whole length of him, with floppy ears, a small egg-shaped name tag and a basket; he is so long that on many pages his tail end is only just coming into the frame, or is a page behind, wagging “no” whenever his front end grabs. Auntie Pearline Clackshell is a grumpy old grey oyster with a crinkly, frilly shell like a crumpled bonnet, one barnacle stuck on like a brooch, half-closed sleepy eyes and a round white pearl inside. The snail has a curly brown shell and a cross little face. The Golden Egg is a big chocolate egg wrapped in gold foil. Hum lines float as tiny wavy music notes. Funny, warm and bright.',
  scenes: [
    'Egg Hunt Day at Barnacle Bay: bunting, beach huts, the child holding a basket, Dabney’s front end arriving while his long body stretches off the page.',
    'Dabney shouting “DIBS!” with his chest puffed out; a speech bubble of eggs; his tail end in the distance wagging “no”.',
    'Dabney leaping at a big white beach ball; BOING; motion lines as he bounces back.',
    'Dabney chomping a grey pebble, then spitting it out, PTOOEY, with a cross face.',
    'A snail peeping out of its shell, frowning at Dabney; the child holding up one finger: look first.',
    'Grumpy, hungry Dabney spying a grey frilly “egg” on a mossy rock, mouth already open.',
    'SNAP! The oyster snapping shut on the tip of Dabney’s tongue; his eyes wide.',
    'Dabney spinning, front one way, back the other, tied in a big bow on the sand.',
    'The child kneeling calmly, humming; little music notes rising from the shell.',
    'Auntie Pearline creaking open, cross and sleepy; Dabney rubbing his tongue.',
    'Dabney flopped by an empty basket while bunnies, crabs and the snail carry eggs.',
    'Pearline open wide showing a white pearl; Dabney stopping mid-“DIB”, really looking.',
    'Dabney gently tapping a foil-wrapped Golden Egg behind a rock; the child cheering.',
    'A beach party with egg sandwiches; Pearline humming; Dabney’s tail end finally arriving, wagging hard.',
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
      ask: 'Dabney grabs too fast! What should {name} show him: how to sniff first, or how to peek first?',
      options: [
        {
          icon: '👃',
          label: 'Sniff first',
          line: '{name} sniffs a shell, slowly. Dabney doesn’t watch.',
        },
        {
          icon: '👀',
          label: 'Peek first',
          line: '{name} peeks at a shell, slowly. Dabney doesn’t watch.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'The shell likes calm. Should {name} hum a sea song, or whisper a soft sorry?',
      options: [
        {
          icon: '🎵',
          label: 'Hum a sea song',
          line: '{name} hums a slow sea song. Hmm-hmm-hmm.',
        },
        {
          icon: '🤫',
          label: 'Whisper sorry',
          line: '{name} whispers, “Sorry, shell.” Shh, shh.',
        },
      ],
    },
  ],
} satisfies StarterStory;
