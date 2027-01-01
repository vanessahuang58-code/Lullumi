import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Snore, lion. Hi, {name}!',
  'Shortcut! Zip!',
  'What’s on your nose? A MOUSE!',
  '“Ha-honk!”',
  '“She didn’t ASK!”',
  'What’s on your nose? A MOUSE!',
  '“Biscuit? Go away.”',
  '“Hmm,” says the fox.',
  'What’s on your nose? THREE MICE!',
  'What’s on your nose? SEVEN MICE!',
  '“You paid her!”',
  '“A nose?” says Thisbe.',
  'A path, {name}!',
  '“Please may we cross?”',
  '“You may.” Biscuit!',
  'What’s on your nose? A sunbeam.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Ottavio is a lion. He takes a nap in his hammock in the sun. He has a sign that says PLEASE KNOCK. {name} sits close by.',
  'Here comes Thisbe. She’s a tiny mouse on skates. “This is the fast way!” She skates up his tail, over his tummy and across his nose!',
  'Ottavio, Ottavio, what’s on your nose? “A MOUSE!” He jumps up, and he roars. But she’s gone!',
  'Sandford the fox laughs at him. “Ha-honk! You’re so big, and you’re scared of a tiny mouse!”',
  '“I’m not scared,” says Ottavio. “I’m mad! It’s MY nose. She didn’t ask if she could skate on it!”',
  'He goes back to sleep. Ottavio, Ottavio, what’s on your nose? “A MOUSE! Again! And she still didn’t ask!”',
  'Ottavio has an idea. He gives Thisbe a honey cookie. “Take this, and please go away.” “Ooh! Thank you!” she says.',
  '“Hmm,” says Sandford. “She did something rude, and you gave her a cookie for it. What will she do next?”',
  'Ottavio, Ottavio, what’s on your nose? “THREE MICE!” “This is the nose where you get cookies!” they say.',
  'Ottavio, Ottavio, what’s on your nose? “SEVEN MICE and a bug!” Now they all want cookies!',
  '“I told you,” says Sandford. “You gave her a cookie for being rude. So of course they came back!” Oh no!',
  '{name} asks Thisbe, “Did you know that’s his nose?” “It’s a NOSE?” she says. “I thought it was a furry hill!”',
  '{name} has an idea. “Let’s make a path that goes around him! And you get a cookie only if you ask nicely.”',
  'Thisbe comes back. This time, she stops, and she knocks. “I’m sorry, Ottavio. May we please skate by?”',
  '“You asked so nicely!” says Ottavio. “Yes, you may.” He gives her a cookie for that. {name} gets one too!',
  'Ottavio, Ottavio, what’s on your nose? “Nothing! It’s just the sun.” Now he can sleep. Snore!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Under the two suns of the Snoozy Savannah, Ottavio the lion naps in his hammock. A sign on his tail says PLEASE KNOCK. {name} sits in the shade.',
  'Here comes Thisbe Scurry, a tiny mouse on button skates. “Shortcut!” Up the tail, over the tummy, across the nose. Zip!',
  'Ottavio, Ottavio, snoozing in the shade, what’s that tickling your nose? “A MOUSE!” He leaps up and roars and looks under every rock.',
  'Sandford the fennec fox laughs from his juice cart. “Ha-honk! The biggest lion on the savannah, scared of one tiny mouse!”',
  '“Scared? Certainly not,” huffs Ottavio. “I’m cross. She didn’t KNOCK. She didn’t ASK. A small rude thing is still a rude thing.”',
  'Ottavio settles down and shuts his eyes. Ottavio, Ottavio, what’s that tickling your nose? “A MOUSE! AGAIN! Without knocking!”',
  'Ottavio has an idea. He gives Thisbe a honey biscuit. “Take this, and please go away.” “Ooh, thank you!” says Thisbe, and zips off.',
  'Sandford raises one eyebrow. “Hmm. You gave her a biscuit for skating on your nose. I wonder what will happen next.”',
  'Ottavio, Ottavio, snoozing in the shade, what’s that tickling your nose? “THREE MICE! This is the nose that gives biscuits!” they squeak.',
  'Ottavio, Ottavio, what’s that tickling your nose? “SEVEN MICE and a beetle!” His nose is as busy as a market street.',
  '“You gave a treat for a rude thing,” says Sandford, “so now you get more rude things.” Ottavio groans a long, sad groan.',
  '{name} skates beside Thisbe and asks, “Did you know that is Ottavio’s nose?” Thisbe stops. “A NOSE? I thought it was a fuzzy hill!”',
  '{name} has an idea. “Let’s make a little path round the hammock. And biscuits are only for asking nicely.” Everybody helps.',
  'Thisbe skates up to the new path and stops. She knocks on the PLEASE KNOCK sign. “Sorry, Ottavio. Please may we cross?”',
  'Ottavio blinks. “Well. Since you asked so nicely, you may.” Ottavio gives a biscuit to Thisbe, and one to {name}, for good ideas.',
  'Ottavio, Ottavio, snoozing in the shade, what’s that tickling your nose? “Nothing at all. Just a sunbeam.” And a very happy snore.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Under the two suns of the Snoozy Savannah, Ottavio Snoozebury the lion naps in his hammock between two trees. His mane is combed into a perfect swoop. A sign on his tail says PLEASE KNOCK. {name} sits in the shade nearby.',
  'Here comes Thisbe Scurry, a tiny mouse on button skates with seed parcels on her back. She always takes the shortest way. “Shortcut!” Up the tail, over the tummy, across the nose. Zip!',
  'Ottavio, Ottavio, snoozing in the shade, what’s that tickling your nose? “A MOUSE!” He leaps out of the hammock, roars, and looks under every single rock, mane wobbling.',
  'Sandford Grinley, the fennec fox with enormous ears, laughs from behind his cactus juice cart. “Ha-honk! The biggest lion on the savannah, in a flap over one tiny mouse! Are you scared?”',
  '“Scared? Certainly not,” huffs Ottavio, smoothing his swoop. “I am cross. She didn’t KNOCK. She didn’t ASK. You don’t skate across somebody’s nose. A small rude thing is still a rude thing.”',
  'Ottavio settles down again and shuts his eyes. Snore. Ottavio, Ottavio, snoozing in the shade, what’s that tickling your nose? “A MOUSE! AGAIN! And still without knocking!”',
  'Then Ottavio has an idea. He gives Thisbe a big honey biscuit. “Take this, and please go away.” “Ooh, thank you!” squeaks Thisbe, and zips off happily, crumbs flying.',
  'Sandford raises one eyebrow very high. “Hmm. So you gave her a biscuit for skating on your nose.” He pours a cactus juice. “I wonder what will happen next.”',
  'Ottavio, Ottavio, snoozing in the shade, what’s that tickling your nose? “THREE MICE!” Thisbe has brought her cousins. “This way! This is the nose that gives out biscuits!”',
  'Ottavio, Ottavio, snoozing in the shade, what’s that tickling your nose? “SEVEN MICE and a beetle!” His nose is now as busy as a market street, with a queue.',
  '“You gave a treat for a rude thing,” says Sandford, “so now you get more rude things. That’s how treats work.” Ottavio groans a long, sad groan into his paws.',
  '{name} skates beside Thisbe and asks, “Did you know that’s Ottavio’s nose?” Thisbe skids to a stop. “A NOSE? I was going so fast, I thought it was a fuzzy hill!”',
  '{name} has an idea. “Let’s make a little path round the hammock, so nobody needs a shortcut. And biscuits are only for asking nicely.” Mice, beetle and fox all help.',
  'Thisbe skates up to the new path and stops. She knocks politely on the PLEASE KNOCK sign. “Sorry, Ottavio. I didn’t know it was your nose. Please may we cross?”',
  'Ottavio blinks. “Well. Since you asked so nicely, you may.” Ottavio gives a biscuit to Thisbe, and one to {name}, for good ideas. Sandford gets a biscuit too, for being right.',
  'Ottavio, Ottavio, snoozing in the shade, what’s that tickling your nose? “Nothing at all,” he mumbles, smiling. “Just a sunbeam.” And somewhere, very politely, somebody knocks.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Under the two suns of the Snoozy Savannah, Ottavio Snoozebury the lion naps in his hammock between two thorn trees. His mane is combed into a perfect swoop, held with a star-shaped clip. A sign on his tail says PLEASE KNOCK. {name} sits in the shade nearby.',
  'Here comes Thisbe Scurry, a tiny mouse on button roller skates, with seed parcels piled on her back. She always, always takes the shortest way. “Shortcut!” Up the tail, over the tummy, across the nose. Zip!',
  'Ottavio, Ottavio, snoozing in the shade, what’s that tickling your nose? “A MOUSE!” He leaps out of the hammock, roars a mighty roar, and looks under every single rock, mane wobbling out of its swoop.',
  'Sandford Grinley, the fennec fox with enormous ears, laughs from behind his squeaky cactus juice cart. “Ha-honk! The biggest lion on the savannah, all in a flap over one tiny mouse! Are you scared, Ottavio?”',
  '“Scared? Certainly not,” huffs Ottavio, smoothing his swoop. “I am cross. She didn’t KNOCK. She didn’t ASK. You simply don’t skate across somebody’s nose. A small rude thing is still a rude thing.”',
  'Ottavio settles down again and shuts his eyes. Snore. Snore. Ottavio, Ottavio, snoozing in the shade, what’s that tickling your nose? “A MOUSE! AGAIN! And still without knocking! The sign is RIGHT THERE!”',
  'Then Ottavio has an idea, which is not his best one. He gives Thisbe a big honey biscuit. “Take this, and please go away.” “Ooh, thank you!” squeaks Thisbe, and zips off happily, crumbs flying everywhere.',
  'Sandford raises one eyebrow very high, which makes one ear go up too. “Hmm. So you gave her a biscuit for skating on your nose.” He pours a cactus juice slowly. “I wonder what will happen next.”',
  'Ottavio, Ottavio, snoozing in the shade, what’s that tickling your nose? “THREE MICE!” Thisbe has brought her cousins. “This way, everyone! This is the nose that gives out biscuits!”',
  'Ottavio, Ottavio, snoozing in the shade, what’s that tickling your nose? “SEVEN MICE and a beetle!” His nose is now as busy as a market street, and somebody has started a queue.',
  '“You gave a treat for a rude thing,” says Sandford kindly, “so now you get more rude things. That’s how treats work, my friend.” Ottavio groans a long, sad groan into his big soft paws.',
  '{name} skates beside Thisbe and asks, “Did you know that’s Ottavio’s nose?” Thisbe skids to a stop, parcels wobbling. “A NOSE? I was going so fast, I thought it was a fuzzy golden hill!”',
  '{name} has an idea. “Let’s make a little path round the hammock, so nobody needs a shortcut. And biscuits are only for asking nicely.” The mice, the beetle and even Sandford all help to build it.',
  'Thisbe skates up to the new path and stops. She knocks politely on the PLEASE KNOCK sign. Tap, tap. “Sorry, Ottavio. I didn’t know it was your nose. Please may we cross?”',
  'Ottavio blinks. “Well. Since you asked so nicely, you may.” Ottavio gives a biscuit to Thisbe, and one to {name}, for good ideas. Sandford gets a biscuit too, for being right, which he says is the best flavour.',
  'Ottavio, Ottavio, snoozing in the shade, what’s that tickling your nose? “Nothing at all,” he mumbles, smiling. “Just a warm sunbeam.” And somewhere nearby, very politely, somebody knocks. Tap, tap.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Under the two suns of the Snoozy Savannah, Ottavio Snoozebury the lion naps in his hammock between two thorn trees. His mane is combed into a perfect swoop, held with a star-shaped clip. A sign tied to his tail says PLEASE KNOCK. {name} sits in the cool shade nearby.',
  'Here comes Thisbe Scurry, a tiny mouse in an acorn-cup helmet, on button roller skates, with seed parcels piled on her back. She always, always takes the shortest way, no matter what. “Shortcut!” Up the tail, over the tummy, across the nose. Zip!',
  'Ottavio, Ottavio, snoozing in the shade, what’s that tickling your nose? “A MOUSE!” He leaps out of the hammock, roars a mighty roar, and looks under every single rock and bush, his mane wobbling right out of its swoop.',
  'Sandford Grinley, the fennec fox with enormous ears, laughs from behind his squeaky cactus juice cart. “Ha-honk! The biggest lion on the whole savannah, all in a flap over one tiny mouse! Are you scared, Ottavio? Truly?”',
  '“Scared? Certainly not,” huffs Ottavio, smoothing his swoop back into place. “I am cross. She didn’t KNOCK. She didn’t ASK. You simply don’t skate across somebody’s nose. A small rude thing is still a rude thing.”',
  'Ottavio settles down again, plumps his cushion and shuts his eyes. Snore. Snore. Ottavio, Ottavio, snoozing in the shade, what’s that tickling your nose? “A MOUSE! AGAIN! And still without knocking! The sign is RIGHT THERE!”',
  'Then Ottavio has an idea, which is not, it turns out, his best one. He gives Thisbe a big honey biscuit. “Take this, and please go away.” “Ooh, thank you very much!” squeaks Thisbe, and zips off happily, crumbs flying everywhere.',
  'Sandford raises one eyebrow very high, which makes one enormous ear go up too. “Hmm. So you gave her a biscuit for skating on your nose.” He pours a cactus juice, very slowly. “I do wonder what will happen next.”',
  'Ottavio, Ottavio, snoozing in the shade, what’s that tickling your nose? “THREE MICE!” Thisbe has brought her cousins, each with a tiny bag for crumbs. “This way, everyone! This is the nose that gives out biscuits!”',
  'Ottavio, Ottavio, snoozing in the shade, what’s that tickling your nose? “SEVEN MICE and a beetle!” His nose is now as busy as a market street at lunchtime, and somebody has started a very orderly queue.',
  '“You gave a treat for a rude thing,” says Sandford kindly, “so now you get more and more rude things. That’s how treats work, my friend. Whatever you reward, you get more of.” Ottavio groans a long, sad groan into his big soft paws.',
  '{name} skates beside Thisbe and asks a simple question: “Did you know that’s Ottavio’s nose?” Thisbe skids to a stop, parcels wobbling. “A NOSE? I was always going so fast, I thought it was a fuzzy golden hill!”',
  '{name} has an idea. “Let’s make a little path round the hammock, so nobody needs a shortcut. And from now on, biscuits are only for asking nicely.” The mice, the beetle and even Sandford all help to build it, pebble by pebble.',
  'Thisbe skates up to the brand-new path and stops, for the very first time ever. She knocks politely on the PLEASE KNOCK sign. Tap, tap. “Sorry, Ottavio. I didn’t know it was your nose. Please may we cross?”',
  'Ottavio blinks. “Well. Since you asked so very nicely, you may.” Ottavio gives a biscuit to Thisbe, and one to {name}, for good ideas. Sandford gets a biscuit too, for being right, which he says is quite the best flavour there is.',
  'Ottavio, Ottavio, snoozing in the shade, what’s that tickling your nose? “Nothing at all,” he mumbles, smiling in his sleep. “Just a warm sunbeam.” And somewhere nearby, very politely, very quietly, somebody knocks. Tap, tap.',
];

export default {
  id: 'ottavio-ottavio-whats-on-your-nose',
  title: 'Ottavio, Ottavio, What’s on Your Nose?',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'repeat-predict',
  touches: ['grumpy-heart', 'shout-along'],
  source: {
    tale: 'The Lion, the Mouse, and the Fox',
    origin: 'Aesop’s Fables (Townsend no. 50)',
  },
  blurb:
    'Ottavio the lion is not scared of mice, thank you. He is CROSS, because a mouse on skates keeps using his nose as a shortcut without knocking. So he pays her a biscuit to stop, and soon there are seven mice and a beetle. Shout the answer with {name} before the page turns!',
  lesson:
    'Little rude things still matter, so ask before you climb on someone, and only give treats for kind things.',
  artStyle:
    'Warm, chunky linocut-style prints with visible ink texture, in savannah ochre, terracotta, dusty pink and a turquoise sky with two small suns, on the Snoozy Savannah: flat-topped thorn trees, a striped hammock strung between two of them, pebbles and red earth. Ottavio Snoozebury is a big golden lion with a mane combed into one perfect sweeping swoop held by a yellow star-shaped clip; a small wooden PLEASE KNOCK sign hangs from the tuft of his tail on a string. Thisbe Scurry is a tiny grey mouse in an acorn-cup helmet, on roller skates made from four shirt buttons, with brown-paper seed parcels piled on her back; motion lines follow her everywhere. Sandford Grinley is a sandy fennec fox with huge ears, a striped apron and a squeaky green cactus juice cart; when he laughs (“Ha-honk!”) both ears flop. Every repeat question page uses the same layout: Ottavio asleep in close-up, a big question in the sky, and the answer hidden in his nose fuzz for children to spot before the page turns. Funny, sunny and bold.',
  scenes: [
    'The Snoozy Savannah under two suns: Ottavio asleep in his striped hammock, PLEASE KNOCK sign on his tail; the child sitting in the shade.',
    'Thisbe skating at top speed up Ottavio’s tail, over his tummy and across his nose, with dotted motion lines and flying seed parcels.',
    'Repeat page: close-up of Ottavio’s nose with a tiny mouse on it; then Ottavio leaping up, mane exploding out of its swoop, peering under a rock.',
    'Sandford behind his cactus juice cart, ears flopping with laughter.',
    'Ottavio smoothing his swoop with great dignity, pointing at the PLEASE KNOCK sign.',
    'Repeat page: Ottavio asleep again; one mouse on his nose; his eyes popping open.',
    'Ottavio handing Thisbe an enormous honey biscuit; Thisbe zipping off with crumbs flying.',
    'Sandford raising one eyebrow (and one ear) while slowly pouring juice.',
    'Repeat page: three mice on Ottavio’s nose, one holding a sign: THIS WAY TO BISCUITS.',
    'Repeat page: seven mice and a beetle queueing along Ottavio’s nose like a busy market street.',
    'Ottavio groaning into his paws; Sandford patting his shoulder kindly.',
    'The child skating beside Thisbe; Thisbe skidding to a stop with a shocked face, parcels wobbling.',
    'Everyone building a pebble path round the hammock; mice carrying pebbles, the beetle pushing one, Sandford with a wheelbarrow.',
    'Thisbe stopped at the edge of the new path, knocking on the PLEASE KNOCK sign.',
    'Ottavio handing out biscuits to Thisbe, the child and Sandford.',
    'Repeat page: Ottavio asleep and smiling, only a sunbeam on his nose; mice skating politely along the pebble path; a tiny knock.',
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
      ask: 'Where should Ottavio try to nap now, {name}: on the big flat rock, or back in his hammock?',
      options: [
        { icon: '🪨', label: 'On the flat rock', line: 'Ottavio stomps to the flat rock.' },
        { icon: '🌴', label: 'Back in the hammock', line: 'Ottavio climbs back into his hammock.' },
      ],
    },
    {
      afterPage: 13,
      ask: 'What should the new path have, {name}: a little bell, or a sign that says PLEASE?',
      options: [
        { icon: '🔔', label: 'A little bell', line: '{name} hangs a little bell by the path.' },
        { icon: '🪧', label: 'A PLEASE sign', line: '{name} paints a sign that says PLEASE.' },
      ],
    },
  ],
} satisfies StarterStory;
