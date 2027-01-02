import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Nature show!” says {name}.',
  '“Shh! A wild hare!”',
  'Stretch, stretch, stretch.',
  'Scribble! “Oopsie!”',
  'Kite! Tangle!',
  '“Ha-chirp! Oopsie!”',
  '“Let’s help,” says {name}.',
  'Wiggle, wiggle, loose!',
  'Bump! Balloons!',
  'Up, up! “Help!”',
  '“Ha…” No.',
  'Kite up, {name}!',
  'Down comes Peebles.',
  '“Sorry, Maximilian.”',
  'HELPERS book!',
  'Splat! Help, not laugh.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and cousin Fennywig are playing pretend. A hairbrush is the microphone. “Welcome to the Nature Show!” says {name}. “Let’s find animals.”',
  '“Shh! Look!” whispers Fennywig. “There’s a wild hare! He has long ears. And he has stripy socks on!” That’s funny. Hares don’t wear socks!',
  'His name is Maximilian. “I’m going to run,” he says. “But I have to stretch first. I do forty-two stretches!”',
  'Peebles is a little bird with a book. When someone makes a mistake, she writes it down. The hare falls over. “Oopsie! Ha-chirp!” she laughs.',
  'Oh no! A red kite falls down from the sky. Its string goes around and around the hare. Now he’s all tangled up!',
  '“Ha-chirp!” laughs Peebles. “You can run so fast! Why didn’t you run away?” She writes it down. She doesn’t help him at all.',
  '“She’s laughing at him, and he’s stuck,” says {name}. “That’s not kind,” says Fennywig. “Let’s stop the show and go help him.”',
  'They pull the string off him, a little at a time. Peebles flies backwards, so she can watch. She’s still laughing.',
  'But she can’t see where she’s going! BUMP! She flies into some balloons.',
  'The ribbons wrap around her wings, so she can’t fly down. The balloons take her up, up, up! “Help! Help me, please!”',
  'The hare looks up at her. He starts to laugh. “Ha…” Then he stops. “No,” he says. “I was stuck too. It’s not funny.”',
  '{name} has an idea. The kite can go up and get her! The hare runs fast, and the kite flies up. It hooks onto the ribbons!',
  'They all pull on the kite string. Slowly, slowly, down comes Peebles. She lands on the soft grass. She’s safe!',
  '“I laughed at you when you were stuck,” she tells the hare. “Then I got stuck. It wasn’t funny. I’m so sorry.”',
  'Her book was called OOPSIES. She crosses that out, and she writes HELPERS. Then she writes down {name}, Fennywig and Maximilian!',
  'They have a picnic. Fennywig drops a sandwich. Oopsie! Does Peebles laugh? No! She helps pick it up.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Welcome to the Nature Show!” says {name} into a hairbrush. Cousin Fennywig nods. “Today we are on Kitestring Common, looking for wild animals.”',
  'Fennywig does her hushed nature voice. “Shh. Look there. A wild hare… in stripy socks… doing toe-touches.” {name} whispers, “Is that normal?”',
  '“I’m Maximilian,” puffs the hare, “and I can’t run until I finish my forty-two stretches. Thirty-one… thirty-two…”',
  'On the fence post sits Peebles the sparrow with a tiny notebook called OOPSIES. “Hare falls over doing stretches! Ha-chirp!” She writes it down.',
  'Then a big red kite zooms down from the sky. Its string loops round and round Maximilian, ears and all, like a parcel.',
  '“Ha-chirp!” laughs Peebles. “The fastest legs on the Common, and you were touching your toes! Why didn’t you run?” She writes and writes.',
  '{name} frowns. “Fennywig, Peebles is laughing, and Maximilian is stuck.” Fennywig puts down the hairbrush. “Then this show just became a rescue.”',
  'Gently, {name} and Fennywig wiggle the string loose, one loop at a time. Peebles keeps laughing, flying backwards so she can watch.',
  'But Peebles doesn’t look where she’s going. BUMP! She flies right into a bunch of balloons from the Kite Day stall.',
  'The ribbons wind round her wings. The balloons lift her up, up, up. “Help! HELP! Somebody, please!” cheeps Peebles.',
  'Maximilian, half untangled, looks up. He opens his mouth. “Ha…” Then he shuts it. “No. Being stuck is horrible. I know.”',
  '{name} has an idea and grabs the red kite. Maximilian finally runs, fast, and the kite rises up and hooks the balloon ribbons.',
  'Everyone pulls the kite string, hand over hand, and Peebles floats gently down to the grass, very ruffled and very pink.',
  '“I laughed when you were stuck,” Peebles tells Maximilian, “and then I was stuck. It wasn’t funny at all. I’m sorry.”',
  'She crosses out OOPSIES on her notebook and writes HELPERS instead. The first names in it are {name}, Fennywig and Maximilian.',
  'At the picnic, Fennywig drops her sandwich. Peebles opens her beak to laugh… and helps pick it up instead. “That,” whispers Fennywig, “is nature.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“Welcome to the Nature Show!” says {name} into a hairbrush. Cousin Fennywig, who is fifteen and in charge for the whole Saturday, nods seriously. “Today we are on Kitestring Common, looking for wild animals. And snacks.”',
  'Fennywig does her hushed nature-show voice. “Shh. Look over there. A wild hare… in stripy socks… doing toe-touches.” {name} whispers back, “Is that normal for hares?” “Not even slightly,” whispers Fennywig.',
  '“Good morning. I’m Maximilian Spindleshanks,” puffs the hare, “and I never run until I’ve done all forty-two of my stretches. Thirty-one… thirty-two… is it windy, or is that me?”',
  'On the fence post sits Peebles Snicklebeak, a speckled sparrow with a tiny notebook called OOPSIES. “Hare wobbles over while touching toes!” She writes it down. “Ha-chirp! Oopsie number two hundred and eleven!”',
  'Then a big red kite comes swooping down out of the sky, wild and loose. Its long string loops round and round Maximilian, ears, socks and all, until he’s wrapped up like a parcel.',
  '“Ha-CHIRP!” laughs Peebles, hopping up and down. “Fastest legs on the Common, and you were busy touching your toes! Why didn’t you just run?” She writes and writes, and she doesn’t help one bit.',
  '{name} frowns. “Fennywig, Peebles is laughing, and Maximilian is really stuck.” Fennywig lowers the hairbrush. “You’re right. Laughing at someone in trouble is a bit rubbish. This show just became a rescue.”',
  'Gently, {name} and Fennywig wiggle the kite string loose, one loop at a time, while Maximilian says “ow” politely. Peebles keeps laughing, flying backwards so she can watch and write at the same time.',
  'But when you fly backwards, you can’t see where you’re going. BUMP! Peebles flies straight into a big bunch of balloons tied to the Kite Day lemonade stall.',
  'The curly ribbons wind round and round her wings. The balloons tug loose and lift her up, up, up into the sky. “Help! HELP! Somebody, please!” cheeps Peebles, in a tiny voice.',
  'Maximilian, still half tangled, looks up at her. He opens his mouth. “Ha…” Then he shuts it again and shakes his long ears. “No. Being stuck is horrible. I know exactly how horrible.”',
  '{name} spots something: the balloon ribbons are dangling down low. “The kite can reach!” Maximilian, all stretched at last, runs like the wind, and the red kite soars up and hooks the ribbons.',
  'Everyone pulls the kite string, hand over hand: {name}, Fennywig and Maximilian. Slowly, slowly, Peebles floats back down and lands in the grass, very ruffled and very pink in the face.',
  '“I laughed when you were stuck,” Peebles tells Maximilian quietly, “and then I got stuck myself. It wasn’t funny at all, not from the inside. I’m sorry. Thank you for not laughing back.”',
  'Peebles opens her notebook, crosses out OOPSIES on the front, and writes HELPERS instead. The very first names on the very first page are {name}, Fennywig and Maximilian Spindleshanks.',
  'At the picnic, Fennywig drops her jam sandwich, jam side down. Peebles opens her beak to laugh… and then flies down and helps pick it up. “And that,” whispers Fennywig into the hairbrush, “is a very rare sight in nature.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“Welcome to the Nature Show!” says {name} into a hairbrush. Cousin Fennywig, who is fifteen and in charge for the whole Saturday, nods very seriously. “Today we are on Kitestring Common, where two pale moons hang in the morning sky, looking for wild animals. And snacks.”',
  'Fennywig switches on her hushed nature-show voice. “Shh. Look over there, by the gorse. A wild hare… in stripy socks… doing toe-touches.” {name} whispers back, “Is that normal for hares?” “Not even slightly,” whispers Fennywig. “Keep filming.”',
  '“Good morning. I’m Maximilian Spindleshanks,” puffs the hare, “and I never, ever run until I’ve done all forty-two of my stretches. Safety first. Thirty-one… thirty-two… is it windy today, or is that just me wobbling?”',
  'On the fence post sits Peebles Snicklebeak, a speckled sparrow with a crayon tied to her ankle and a tiny notebook called OOPSIES. “Hare topples over while touching toes!” She writes it down. “Ha-chirp! Oopsie number two hundred and eleven!”',
  'Then a big red kite comes swooping down out of the sky, loose and wild, while its owner shouts far away. Its long string loops round and round Maximilian, ears, socks and sweatband, until he’s wrapped up like a birthday parcel.',
  '“Ha-CHIRP!” laughs Peebles, bouncing on her post. “The fastest legs on the whole Common, and you were busy touching your toes! Why didn’t you just run away?” She writes and writes and writes, and she doesn’t help one tiny bit.',
  '{name} frowns. “Fennywig, Peebles is laughing, and Maximilian is really, truly stuck.” Fennywig lowers the hairbrush. “You’re right. Laughing at somebody in trouble is a bit rubbish. Ladies and gentlemen, this nature show has just become a rescue.”',
  'Gently, carefully, {name} and Fennywig wiggle the kite string loose, one loop at a time, while Maximilian says “ow” very politely. Peebles keeps on laughing, flying backwards in loops so she can watch and write at the same time.',
  'But here is a thing about flying backwards: you cannot see where you are going. BUMP! Peebles flies tail-first, straight into a big bunch of balloons tied to the Kite Day lemonade stall.',
  'The curly ribbons wind round and round her little wings. The balloons tug loose from the stall and lift her up, up, up into the blue. “Help! HELP! Somebody, please!” cheeps Peebles, in a very small voice.',
  'Maximilian, still half tangled, looks up at her dangling there. He opens his mouth. “Ha…” Then he shuts it again and shakes his long ears. “No. Being stuck is horrible. I know exactly how horrible it is.”',
  '{name} spots something: the balloon ribbons are trailing down low over the grass. “The kite can reach!” Maximilian, all forty-two stretches done at last, runs like the wind, and the red kite soars up and hooks the ribbons.',
  'Everyone pulls on the kite string, hand over hand over paw: {name}, Fennywig and Maximilian. Slowly, slowly, Peebles floats back down and lands in a soft clump of clover, very ruffled and very pink in the face.',
  '“I laughed when you were stuck,” Peebles tells Maximilian quietly, “and then I got stuck myself. It isn’t funny at all, not from the inside. I’m really sorry. And thank you for not laughing back. You could have.”',
  'Peebles opens her notebook, crosses out OOPSIES on the front with her crayon, and writes HELPERS instead, in big wobbly letters. The very first names on the very first page are {name}, Fennywig and Maximilian Spindleshanks.',
  'At the picnic, Fennywig drops her jam sandwich, jam side down, of course. Peebles opens her beak to laugh… and then she flies down and helps pick off the grass. “And that,” whispers Fennywig into the hairbrush, “is a very rare sight in nature.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '“Welcome to the Nature Show!” says {name} into a hairbrush. Cousin Fennywig, who is fifteen, very tall and in charge for the whole Saturday, nods very seriously. “Today we are on Kitestring Common, where two pale moons hang in the morning sky, looking for wild animals. And, ideally, snacks.”',
  'Fennywig switches on her hushed, crackly nature-show voice. “Shh. Look over there, by the yellow gorse. A wild hare… in stripy socks… doing toe-touches.” {name} whispers back, “Is that normal for hares?” “Not even slightly,” whispers Fennywig. “Keep filming. This is wonderful.”',
  '“Good morning. I’m Maximilian Spindleshanks,” puffs the hare, adjusting his sweatband, “and I never, ever run until I’ve done all forty-two of my stretches. Safety first, always. Thirty-one… thirty-two… is it windy today, or is that just me wobbling?”',
  'On the fence post sits Peebles Snicklebeak, a speckled sparrow with a stubby crayon tied to her ankle and a tiny notebook called OOPSIES. “Hare topples over while touching toes!” She scribbles it down. “Ha-chirp! That’s oopsie number two hundred and eleven! A classic!”',
  'Then a big red kite comes swooping down out of the sky, loose and wild, while its owner shouts from the far side of the hill. Its long string loops round and round Maximilian, ears, socks and sweatband, until he’s wrapped up like a birthday parcel with feet.',
  '“Ha-CHIRP!” laughs Peebles, bouncing on her post. “The fastest legs on the whole Common, and you were busy touching your toes! Why didn’t you just run away? Some runner!” She writes and writes and writes, and she doesn’t help one tiny bit.',
  '{name} frowns. “Fennywig, Peebles is laughing, and Maximilian is really, truly stuck.” Fennywig lowers the hairbrush slowly. “You’re right. Laughing at somebody who’s in trouble is a bit rubbish. Ladies and gentlemen, this nature show has just become a rescue mission.”',
  'Gently, carefully, {name} and Fennywig wiggle the kite string loose, one loop at a time, while Maximilian says “ow” very politely and “thank you” even more politely. Peebles keeps on laughing, flying backwards in loops so she can watch and write at the same time.',
  'But here is an important fact about flying backwards: you cannot see where you are going. BUMP! Peebles flies tail-first, straight into an enormous bunch of balloons tied to the Kite Day lemonade stall. The lemonade lady says, “Oh dear.”',
  'The curly ribbons wind round and round her little brown wings. The balloons tug loose from the stall and lift her up, up, up into the blue, her notebook flapping. “Help! HELP! Somebody, please!” cheeps Peebles, in a very small voice indeed.',
  'Maximilian, still half tangled, looks up at her dangling there like a tiny party decoration. He opens his mouth. “Ha…” Then he shuts it again and shakes his long ears. “No. Being stuck is horrible. I know exactly how horrible it is. I was stuck five minutes ago.”',
  '{name} spots something important: the balloon ribbons are trailing down low over the grass. “The kite! It can reach!” Maximilian, all forty-two stretches done at last, runs like the wind, and the red kite soars up, up, and hooks the dangling ribbons.',
  'Everyone pulls on the kite string together, hand over hand over paw: {name}, Fennywig and Maximilian. Slowly, slowly, the balloons come down, and Peebles floats back to earth and lands in a soft clump of clover, very ruffled and very pink in the face.',
  '“I laughed when you were stuck,” Peebles tells Maximilian quietly, “and then I got stuck myself, about two minutes later. It isn’t funny at all, not from the inside. I’m really sorry. And thank you for not laughing back. You could have.”',
  'Peebles opens her notebook, crosses out OOPSIES on the front with her stubby crayon, and writes HELPERS instead, in big, wobbly, careful letters. The very first names on the very first page are {name}, Fennywig and Maximilian Spindleshanks, each one underlined twice.',
  'At the picnic, Fennywig drops her jam sandwich, jam side down, of course. Peebles opens her beak to laugh… and then she closes it, flies down and helps pick the grass off. “And that,” whispers Fennywig into the hairbrush, “is the rarest sight in all of nature. Goodbye from Kitestring Common.”',
];

export default {
  id: 'peebles-snicklebeak-keeps-a-book-of-oopsies',
  title: 'Peebles Snicklebeak Keeps a Book of Oopsies',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'kind-heroes'],
  source: { tale: 'The Sparrow and the Hare', origin: 'Aesop’s Fables (Townsend no. 253)' },
  blurb:
    'Cousin Fennywig and {name} are filming a pretend nature show when they find a real hare doing forty-two stretches and a sparrow who writes down everybody’s oopsies. Then a runaway kite ties up the hare, the sparrow laughs and laughs, and a bunch of balloons has other plans.',
  lesson: 'Don’t laugh when someone is in trouble, because one day you might need help too.',
  artStyle:
    'Breezy torn-paper collage with crayon scribbles and loose ink outlines, in gorse yellow, kite red, clover green and a pale lilac sky where two faint daytime moons hang over Kitestring Common, a rolling hilltop meadow dotted with kites, a lemonade stall and a picnic rug. Cousin Fennywig is a very tall fifteen-year-old with a high bouncy ponytail, a green raincoat with rolled sleeves and a purple hairbrush she holds like a microphone on every page. Maximilian Spindleshanks is a lanky, long-eared brown hare in a white towelling sweatband and red-and-white stripy socks on his back feet, always mid-stretch (toe-touches, lunges, one leg in the air). Peebles Snicklebeak is a small speckled brown sparrow with a stubby blue crayon tied to her ankle by a loop of string and a matchbox-sized notebook with OOPSIES on the cover (HELPERS on the last two pages, OOPSIES crossed out). The runaway kite is a big red diamond kite with a long bow tail; the balloons are a bunch of round pastel balloons with curly ribbons. Funny, sunny and windy.',
  scenes: [
    'Kitestring Common under two pale moons: the child talking into a purple hairbrush; Cousin Fennywig nodding seriously beside a picnic basket.',
    'Fennywig and the child peering through long grass at a hare in stripy socks doing toe-touches by the gorse.',
    'Maximilian mid-lunge with a speech bubble counting “31… 32…”, ears blowing sideways in the wind.',
    'Peebles on a fence post scribbling in her tiny OOPSIES notebook with the crayon on her ankle, beak wide open laughing.',
    'A big red kite diving out of the sky, its string spiralling round Maximilian like a parcel, only his feet and nose poking out.',
    'Peebles bouncing on her post laughing, pages of her notebook flying, Maximilian looking very flat and fed up.',
    'The child frowning and pointing; Fennywig lowering the hairbrush with a determined face.',
    'The child and Fennywig unwinding the string loop by loop; Peebles flying backwards in loops above them, still writing.',
    'Peebles bumping tail-first into a bunch of pastel balloons tied to the lemonade stall; the lemonade lady with a hand on her cheek.',
    'Peebles wrapped in curly ribbons, lifted up into the sky by the balloons, her notebook flapping open.',
    'Maximilian, half untangled, looking up with his mouth open, then closing it and shaking his ears.',
    'Maximilian running like the wind holding the kite string, the child launching the red kite, the kite tail hooking the balloon ribbons high up.',
    'Everyone pulling the kite string hand over hand; Peebles drifting down into a clump of clover, ruffled and pink-cheeked.',
    'Peebles on a clover head looking small and sorry, talking to Maximilian, who has a kind face and string still round one ear.',
    'Close-up of the notebook: OOPSIES crossed out in crayon, HELPERS written big, with three names underlined.',
    'The picnic rug: a jam sandwich jam side down, Peebles helping lift it, Fennywig whispering into the hairbrush; the kite flying happily overhead.',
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
      ask: 'How should {name} start untangling Maximilian: wiggle the loops by his ears, or find the end of the string?',
      options: [
        {
          icon: '🐰',
          label: 'Wiggle by his ears',
          line: '“Wiggle, wiggle,” says {name}, starting at the ears.',
        },
        {
          icon: '🧵',
          label: 'Find the end',
          line: '{name} finds the end of the string and starts there.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Peebles is floating away! What should {name} shout first: “Hold on!” or “Flap your feet!”?',
      options: [
        { icon: '🎈', label: 'Hold on!', line: '“Hold on, Peebles!” calls {name}.' },
        { icon: '🐦', label: 'Flap your feet!', line: '“Flap your feet, Peebles!” calls {name}.' },
      ],
    },
  ],
} satisfies StarterStory;
