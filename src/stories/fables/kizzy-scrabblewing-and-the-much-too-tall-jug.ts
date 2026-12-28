import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hot, {name}! Pant, pant!',
  'Zzz… Ooh! A jug!',
  'Peck. Nope.',
  'Heave! CLONK!',
  'Stuck! POP!',
  'Slurp… nothing.',
  'Hmph. Plink!',
  'Look, {name}! Up!',
  'Mine! Plink, plink!',
  'Plink! Plink! Up, up!',
  'GULP! Ahhh! Hic!',
  'Hmm? Uh-oh.',
  'Plink! Splash! Ha!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s SO hot today! Kizzy the crow needs a drink. {name} waves a leaf to keep Kizzy cool.',
  'Bertil the hippo is asleep. Zzz! Next to him is a tall jug. Kizzy looks in. There’s a little lemonade at the bottom!',
  'She puts her beak in. Peck, peck! But the jug is too tall, and her beak is too short. Hmph!',
  'She tries to push the jug over. Heave! It’s too heavy. It wobbles back. CLONK! Bertil just snores.',
  'Kizzy puts her whole head in. Uh-oh! Now she’s stuck! She pulls and pulls. POP! There are feathers everywhere.',
  'She finds a straw to drink with. Slurrrp! But the straw is too short too. Kizzy is so mad! Stamp, stamp!',
  'Kizzy sits down hard. Her bag of shiny beads and marbles tips over. Plink! A button falls into the jug.',
  '“Look!” says {name}. “The button made the lemonade go up!” Kizzy looks. Oh! Now she knows what to do.',
  'If she puts more things in, it will go up more! She loves her shiny things. But she’s so thirsty. Plink! Plink! In they go.',
  'Now her bag is empty. So she puts in little stones. Plink, plink, plink! {name} counts them. The lemonade goes up, up, up!',
  'At last it’s at the top! Kizzy drinks and drinks. GULP, GULP! Ahhh! Hic!',
  'Bertil wakes up. He looks in his jug. It’s full of stones, and the lemonade is all gone! Uh-oh.',
  'But Bertil just laughs! He gives her back her shiny things. Then he makes more lemonade for everyone. Splash!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It is the hottest day ever on Sunflower Hill. Kizzy Scrabblewing, a little crow in a long stripy scarf, pants. Pant, pant! {name} fans Kizzy with a leaf.',
  'Under a big umbrella, Bertil the hippo snores. Zzzz. Beside him stands a tall blue jug. Kizzy peeks in. Lemonade! Just a little, at the very bottom.',
  'Kizzy pokes her beak in. Peck. Peck. Her beak is too short! She can’t reach. “Hmph!”',
  'Kizzy pushes the jug. Heave! Heave! It’s too heavy. It wobbles back. CLONK! Bertil snorts. Snorrrt. Then he snores on.',
  'Kizzy pushes her whole head in. Squeeze… stuck! She pulls and pulls. POP! Out she comes, with feathers everywhere.',
  'Kizzy finds a hollow reed for a straw. Slurrrp… nothing. Too short! Kizzy stamps her feet. Stamp, stamp, stamp!',
  'Kizzy flops down in a huff. Her bag of shiny treasures tips over. Plink! A shiny button falls into the jug.',
  '{name} peeks into the jug. “Look, Kizzy! The lemonade went up!” Kizzy peeks too. Hmm… Ooh! Kizzy has an idea.',
  'Kizzy hugs the rest of her treasures. “Mine!” But she is so thirsty. Plink! The bottle cap. Plink! The key. Plink! The tiny spoon.',
  'No more treasures. So Kizzy drops in pebbles, one by one. Plink, plink, plink! {name} counts. Up, up, up goes the lemonade!',
  'At last the lemonade reaches the top. Kizzy drinks. GULP! GULP! GULP! Ahhh! Then… a tiny burp. Hic!',
  'Bertil opens one eye. “Hmm?” He looks in his jug. Pebbles. Buttons. A key. No lemonade. Kizzy hides behind her scarf.',
  'Bertil just laughs. He pours out the treasures and pours more lemonade for everyone. Kizzy gives him a button. Plink! Splash! Ha-ha!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It is the hottest day ever on Sunflower Hill. Even the sunflowers are drooping. Kizzy Scrabblewing, a little crow in a long stripy scarf, is SO thirsty. Pant, pant, pant! {name} fans Kizzy with a big leaf.',
  'Under a polka-dot umbrella, Bertil the hippo is snoring. Zzzz… ffff… Zzzz. Beside him stands a tall blue jug. Kizzy hops up and peeks in. Lemonade! But only a little, at the very bottom.',
  'Kizzy pokes her beak in. Peck. Peck. Stretch! Her beak is too short. She stretches her neck so far her eyes go crossed. Still can’t reach. “Hmph!”',
  'Kizzy pushes the jug with her shoulder. Heave! Heave! HEAVE! It’s too heavy. It wobbles and rocks back. CLONK! Bertil snorts. Snorrrt. Then he snores on, smiling.',
  'Kizzy pushes her whole head into the jug. Squeeze… squeeze… stuck! She pulls and pulls and pulls. POP! Out she comes, backwards, with feathers flying everywhere. Bertil doesn’t even wake up.',
  'Kizzy finds a hollow reed to use as a straw. Slurrrrrrp… nothing. Too short again! Kizzy stamps her feet. Stamp, stamp, stamp! She glares at the jug. The jug does nothing.',
  'Kizzy flops down in a big huff. Her satchel of shiny treasures tips over. Out rolls a button. Plink! It drops right into the jug. Kizzy is too cross to notice.',
  'But {name} notices. {name} peeks into the jug. “Look, Kizzy! When the button went in, the lemonade went up!” Kizzy peeks too. Hmm… hmm… OOH! Kizzy has an idea.',
  'Kizzy hugs the rest of her treasures tight. “Mine!” But she is SO thirsty. Plink! In goes the bottle cap. Plink! The little key. Plink! The tiny silver spoon. Kizzy sniffs.',
  'No more treasures, and the lemonade is still too low. So Kizzy fetches pebbles from the path, one at a time. Plink, plink, plink, plink! {name} counts them. Up, up, up goes the lemonade!',
  'Twenty-two pebbles later, the lemonade reaches the top. Kizzy drinks. GULP! GULP! GULP! Ahhh! Then a teeny-tiny burp. Hic! Kizzy looks around to check nobody heard.',
  'Bertil opens one eye. “Hmm?” He looks into his jug. Pebbles. A button. A key. A spoon. No lemonade. Kizzy hides behind her scarf, which does not hide much.',
  'Bertil just chuckles. He tips out the treasures, gives them back and pours lemonade for everyone from his big flask. Kizzy gives him her best button. Then… plink! A pebble in his cup. Splash!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It is the hottest day ever on Sunflower Hill. Even the sunflowers are drooping. Kizzy Scrabblewing, a little crow in a long stripy scarf with a satchel full of shiny things, is SO thirsty. Pant, pant, pant! {name} fans Kizzy with a big leaf.',
  'Under a polka-dot umbrella, Bertil the hippo is snoring in his swimsuit. Zzzz… ffff… Zzzz. Beside him stands a tall blue jug. Kizzy hops up and peeks in. Lemonade! But only a little bit, way down at the very bottom.',
  'Kizzy pokes her beak in. Peck. Peck. Stretch! Her beak is much too short. She stretches her neck so far that her eyes go crossed. Still can’t reach. “Hmph!” says Kizzy, and fluffs up all her feathers.',
  'Kizzy pushes the jug with her shoulder. Heave! Heave! HEAVE! But it’s far too heavy for a little crow. It wobbles and rocks back. CLONK! Bertil snorts. Snorrrt. Then he snores on, smiling at a dream.',
  'Kizzy pushes her whole head into the jug. Squeeze… squeeze… stuck! She pulls and pulls and pulls. POP! Out she comes, backwards, tumbling over, with feathers flying everywhere. Bertil doesn’t even wake up.',
  'Kizzy finds a hollow reed to use as a straw. Slurrrrrrp… nothing at all. Too short again! Kizzy stamps her feet. Stamp, stamp, stamp! She glares at the jug. The jug, being a jug, does nothing.',
  'Kizzy flops down in a big huff, wings out, beak up. Her satchel of shiny treasures tips over. Out rolls a button. Plink! It drops right into the jug. Kizzy is far too cross to notice.',
  'But {name} notices. {name} peeks into the jug. “Look, Kizzy! When the button went in, the lemonade went up!” Kizzy peeks too. Hmm… hmm… OOH! Kizzy flaps once. Kizzy has an idea.',
  'Kizzy hugs the rest of her treasures tight. “Mine! Mine!” But she is SO thirsty. Plink! In goes the bottle cap. Plink! The little brass key. Plink! The tiny silver spoon, her very favourite. Kizzy sniffs a small sniff.',
  'No more treasures, and the lemonade is still too low. So Kizzy fetches pebbles from the path, one at a time, back and forth. Plink, plink, plink, plink! {name} counts every one. Up, up, up goes the lemonade!',
  'Twenty-two pebbles later, the lemonade reaches the very top. Kizzy drinks. GULP! GULP! GULP! Ahhh! Then a teeny-tiny burp. Hic! Kizzy looks around quickly to check that nobody heard.',
  'Bertil opens one eye. “Hmm?” He looks into his jug. Pebbles. A button. A key. A spoon. No lemonade at all. Kizzy hides behind her stripy scarf, which does not hide very much of her.',
  'Bertil just chuckles, a big, slow, rumbly chuckle. He tips out the treasures, gives every one back and pours lemonade for everyone from his big flask. Kizzy gives him her best button. Then… plink! A pebble in his cup. Splash! Hmm-hm-hm!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It is the hottest day ever on Sunflower Hill. Even the sunflowers are drooping, and the bees are too hot to buzz. Kizzy Scrabblewing, a little crow in a long stripy scarf with a satchel full of shiny things, is SO thirsty. Pant, pant, pant! {name} fans Kizzy with a big leaf.',
  'Under a polka-dot umbrella, Bertil the hippo is snoring in his stripy swimsuit, enormous and peaceful. Zzzz… ffff… Zzzz. Beside him stands a tall blue jug. Kizzy hops up and peeks in. Lemonade! But only a little bit, way down at the very bottom.',
  'Kizzy pokes her beak in. Peck. Peck. Stretch! Her beak is much too short. She stretches her neck so far that her eyes go crossed and her scarf gets in the way. Still can’t reach. “Hmph!” says Kizzy, and fluffs up every single feather.',
  'Kizzy pushes the jug with her shoulder. Heave! Heave! HEAVE! But it’s far too heavy for one little crow. It wobbles, tips a tiny bit and rocks back. CLONK! Bertil snorts. Snorrrrt. Then he snores on, smiling at a dream about watermelons.',
  'Kizzy pushes her whole head into the jug. Squeeze… squeeze… stuck! She pulls and pulls and pulls, feet against the jug. POP! Out she comes, backwards, tumbling head over tail, with feathers flying everywhere. Bertil doesn’t even wake up.',
  'Kizzy finds a hollow reed to use as a straw. Slurrrrrrrp… nothing at all. Too short again! Kizzy stamps her feet. Stamp, stamp, stamp! She glares at the jug. The jug, being a jug, does nothing whatsoever. Bertil snores a little louder.',
  'Kizzy flops down on the grass in a big huff, wings out, beak up. Her satchel of shiny treasures tips over. Out rolls a button. Roll, roll, roll… plink! It drops right into the jug. Kizzy is far too cross to notice.',
  'But {name} notices. {name} peeks into the jug. “Look, Kizzy! When the button went in, the lemonade went up!” Kizzy peeks in too. Hmm… hmm… hmm… OOH! Kizzy flaps once, twice, three times. Kizzy has an idea.',
  'Kizzy hugs the rest of her treasures tight to her chest. “Mine! Mine! All mine!” But she is SO thirsty. Plink! In goes the bottle cap. Plink! The little brass key. Plink! The tiny silver spoon, her very favourite in the whole world. Kizzy sniffs a small sniff.',
  'No more treasures, and the lemonade is still too low. So Kizzy fetches pebbles from the path, one at a time, back and forth, back and forth. Plink, plink, plink, plink! {name} counts every one. Up, up, up goes the lemonade, little by little!',
  'Twenty-two pebbles later, the lemonade reaches the very top of the jug. Kizzy drinks. GULP! GULP! GULP! Ahhhhh! Then a teeny-tiny burp. Hic! Kizzy looks around quickly to check that nobody heard. Everybody heard.',
  'Bertil opens one sleepy eye. “Hmm?” He looks into his jug. Pebbles. A button. A bottle cap. A key. A spoon. No lemonade at all. Kizzy hides behind her stripy scarf, which does not hide very much of her. Her tail sticks out.',
  'Bertil just chuckles, a big, slow, rumbly chuckle. He tips out the treasures, gives every one back and pours lemonade for everyone from his big flask. Kizzy gives him her best button to keep. Then… plink! A pebble in his cup. Splash! Hmm-hm-hm!',
];

export default {
  id: 'kizzy-scrabblewing-and-the-much-too-tall-jug',
  title: 'Kizzy Scrabblewing and the Much Too Tall Jug',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'mischief',
  touches: ['cheeky-and-patient', 'oops-to-wow', 'counting-along'],
  source: { tale: 'The Crow and the Pitcher', origin: 'Aesop’s Fables (Townsend no. 192)' },
  blurb:
    'Peck. Heave. CLONK. Stuck! POP! A very thirsty crow with a satchel of shiny treasures tries everything to reach the lemonade at the bottom of a sleeping hippo’s jug. Then one button goes plink, {name} spots something, and Kizzy has to decide what matters more: her treasures or a drink.',
  lesson: 'When something seems impossible, think hard and keep trying, little by little.',
  artStyle:
    'Loose, lively ink lines with bright, splashy watercolor and big hand-lettered sound words (PLINK, CLONK, POP, GULP) bouncing through the pictures, like a cheeky comic-strip picture book with lots of white space. Hot summer palette of sunflower yellow, sky blue, tangerine and lemonade pale yellow, with cool blue shade under the umbrella. Sunflower Hill is a grassy slope of drooping sunflowers, a pebbly path and a pale daytime moon. Kizzy Scrabblewing is a small, glossy blue-black crow with bright, mischievous eyes, a long orange-and-white stripy scarf that trails on the ground, and a little brown satchel bulging with shiny treasures (a gold button, a red bottle cap, a brass key, a tiny silver spoon). Bertil Wallowby is an enormous, round, lavender-grey hippo in a red-and-white striped swimsuit, napping on his back under a polka-dot umbrella, with a gentle, patient smile and a big thermos flask beside him. The jug is tall, narrow and cobalt blue, with a thin line of lemonade far down inside; later pictures show it cut away so readers can see the lemonade rise as each pebble drops. The child wears a sunhat. Every try is physical comedy; the ending is warm and shady.',
  scenes: [
    'A blazing hot Sunflower Hill: sunflowers drooping, Kizzy the crow panting with her tongue out and scarf trailing; the child in a sunhat fanning her with a giant leaf.',
    'Bertil the huge hippo snoring under a polka-dot umbrella; a tall blue jug beside him; Kizzy peering in at a little lemonade at the very bottom.',
    'Kizzy with her beak poked into the jug, neck stretched, eyes crossed, not reaching.',
    'Kizzy shoving the jug with her shoulder, feet skidding; the jug rocking back with a big CLONK; Bertil snorting in his sleep.',
    'Kizzy with her head stuck in the jug, legs kicking; then a POP and a burst of feathers as she tumbles backwards.',
    'Kizzy sucking on a reed straw that’s too short, cheeks puffed; stamping her feet; Bertil snoring louder.',
    'Kizzy flopped flat in a huff; her satchel tipped, a gold button rolling and dropping into the jug: plink!',
    'A cut-away view of the jug with the lemonade line a little higher; the child pointing; Kizzy’s face lighting up with an idea.',
    'Kizzy clutching her treasures, then reluctantly dropping a bottle cap, key and tiny silver spoon in one by one: plink, plink, plink.',
    'Kizzy flying back and forth with pebbles from the path; the child counting on fingers; the cut-away jug showing the lemonade rising.',
    'Lemonade at the brim; Kizzy gulping happily, then a tiny hiccup bubble; flowers perking up.',
    'Bertil opening one eye and peering into a jug full of pebbles and treasures; Kizzy trying to hide behind her stripy scarf with her tail sticking out.',
    'Bertil chuckling, tipping the treasures back to Kizzy and pouring lemonade from his flask for everyone; Kizzy dropping a cheeky pebble in his cup, splashing his nose.',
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
      ask: 'Nothing works! What should Kizzy try next, {name}: tickle Bertil awake or bounce on the jug?',
      options: [
        {
          icon: '🪶',
          label: 'Tickle Bertil',
          line: 'Kizzy tickles Bertil’s nose with a feather. “Hrmph,” snores Bertil. No help at all.',
        },
        {
          icon: '🤸',
          label: 'Bounce on the jug',
          line: 'Kizzy bounces on the jug. Boing, boing! The jug doesn’t budge.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Which treasure should Kizzy drop in first, {name}: the shiny marble or the red bead?',
      options: [
        {
          icon: '🔮',
          label: 'The shiny marble',
          line: 'Kizzy drops in the shiny marble. Plink! Up goes the lemonade, just a smidge.',
        },
        {
          icon: '🔴',
          label: 'The red bead',
          line: 'Kizzy drops in the red bead. Plink! Up goes the lemonade, just a smidge.',
        },
      ],
    },
  ],
} satisfies StarterStory;
