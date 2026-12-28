import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Roll call! Here, {name}!',
  'Pantry Patrol! Zoom!',
  'Shoo, mice! Munch.',
  'Shoo! Munch, munch!',
  'PFFOOF! Flour!',
  'I’m a hero!',
  'Jam on whiskers!',
  'Out you pop. Sigh.',
  'SPLASH! Squeak!',
  'Roll call! Real!',
  'No! Go away!',
  'Promise. Grab on!',
  'Heave! Up! Safe!',
  'Thank you, Weezie!',
  'No job too small, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Roll call! Weezie the weasel calls out the names on her team. But Weezie is the whole team! {name} gets a badge and joins too.',
  '“Pantry Patrol, no job too small!” Weezie zooms into the bakery. She will save the food from the mice.',
  'Weezie chases the mice off the jam tarts. Then she eats them!',
  'She chases the mice off the cheese and eats it. She chases them off the buns and eats those too. Munch, munch!',
  'One bun is left. Weezie squeezes into a sack of flour to get it. PFFOOF! Flour goes everywhere, and Baker Gunnar the bear wakes up.',
  '“Don’t put me out!” says Weezie. “I chase the mice away for you! I’m a hero!”',
  'Gunnar sees the jam. “You wanted to eat my tarts yourself,” he says. “You did that for you, not for me.”',
  'Gunnar opens the door. “Out you go.” Weezie sits on the step and sighs. She doesn’t feel like a hero now.',
  'SPLASH! Tiny Smidgely the mouse falls into a barrel full of rain water! She needs help fast!',
  'This is a real job for a real team! Roll call! Weezie, {name}, Gunnar and all the mice!',
  'The mice hold a string, and Weezie climbs down it. “No! You’ll chase me!” squeaks Smidgely. She swims away.',
  '“I won’t chase you,” says Weezie. “I promise. I’m only here to help you.” So Smidgely grabs Weezie’s tail.',
  'Heave! Everybody pulls the string. Up comes Weezie, and up comes Smidgely, safe and dripping!',
  '“This time you helped someone else, not just you,” says Gunnar. “That was really kind. Thank you, Weezie!”',
  'Now they all look after the bakery together. “Pantry Patrol, no job too small!” shout Weezie and {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Roll call! “Captain Weezie? Here! Sniffer Weezie? Here! Squeezer Weezie? Here!” Weezie the weasel is the whole team. {name} gets a badge too!',
  '“Pantry Patrol, no job too small!” Weezie zooms into the Half-Moon Bakery. “I’ll save it from mice!” Then she whispers, “And no snack too small.”',
  'Weezie chases the mice right off the jam tarts. “Rescued!” Then she gobbles the jam tarts herself. Jam all over her whiskers!',
  'She rescues the cheese shelf. Munch. She rescues the cinnamon buns. Munch, munch. The mice squeak, “Oh no, not HER again!”',
  'For the very last bun, Squeezer Weezie wriggles into a flour sack. PFFOOF! A white cloud wakes Baker Gunnar, a big brown bear.',
  'Gunnar lifts the sack. Out pops a floury weasel. “Don’t put me out!” she cries. “I chase away your mice for you! I’m a hero!”',
  'Gunnar looks at the jam on her whiskers. “You chased them so you could eat my tarts yourself. That isn’t a favour to me.”',
  'Gunnar opens the door. “Out you pop.” Weezie sits on the step. Her bottle-cap badge feels very heavy now.',
  'SPLASH! Squeak! Tiny Smidgely the mouse has fallen into the rain barrel in the yard, and she is paddling hard. A real emergency!',
  'Real roll call! Weezie the Squeezer! {name} the Lookout! Gunnar the Lifter! The mice are the Rope Crew, with Weezie’s ball of string!',
  'Weezie wriggles down the string. But Smidgely splashes away. “No! You’ll chase me! Go away!” Weezie’s ears droop. Nobody trusts her help.',
  '“I’m not here for snacks,” says Weezie softly. “I promise. Just for you.” {name} calls down, “It’s true!” Smidgely grabs Weezie’s tail.',
  '“Heave!” Everybody pulls. Up comes Weezie, and up comes Smidgely, safe and dripping. Gunnar wraps Smidgely in a warm tea towel.',
  'Gunnar holds out a bun. “No, thank you,” says Weezie. “That one wasn’t for snacks.” Gunnar smiles. “THAT was a real favour. Thank you.”',
  'Now Pantry Patrol is a real team, guarding the bakery together. “Pantry Patrol, no job too small!” shout Weezie, {name}, Gunnar and the mice.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Roll call! “Captain Weezie? Here! Sniffer Weezie? Here! Squeezer Weezie? Here!” Weezie Noseworthy the weasel is the whole team, doing all the voices. {name} gets a bottle-cap badge and joins as Lookout!',
  '“Pantry Patrol, no job too small!” Weezie straightens her tea-towel cape and zooms into the Half-Moon Bakery. “I’ll save this bakery from mice!” Then she whispers, “And no snack too small.”',
  'Weezie chases the mice right off the jam tarts. “Rescued!” she shouts. Then she sits down and gobbles every single jam tart herself. Her whiskers are red and sticky.',
  'She rescues the cheese shelf. Munch. She rescues the cinnamon buns. Munch, munch. Every rescue ends the same way. The mice peek out and squeak, “Oh no, not HER again!”',
  'For the very last bun, Squeezer Weezie wriggles deep into a flour sack. PFFOOF! A big white cloud puffs up and wakes Baker Gunnar Knead, a large brown bear with floury eyebrows.',
  'Gunnar lifts the sack. Out pops a white, floury weasel. “Don’t put me out!” she cries. “I’m Pantry Patrol! I chase away your mice for you! I’m a hero, really!”',
  'Gunnar scratches his head with his oven mitt and looks at her jammy whiskers. “If you’d done it for me, I’d say thank you. But you chased them so you could eat my tarts yourself.”',
  'Gunnar opens the back door. “Out you pop.” Weezie sits on the step with a big sigh. Her bottle-cap badge feels very heavy now. “Some hero,” she mutters.',
  'SPLASH! Squeak! Tiny Smidgely, the smallest mouse, has fallen into the rain barrel in the yard. She is paddling hard, and the sides are too slippery to climb. A real emergency!',
  'Real roll call! Weezie the Squeezer! {name} the Lookout! Gunnar the Lifter, to tip the barrel safely! And the mice are the Rope Crew, holding Weezie’s ball of string!',
  'Weezie wriggles down the string toward the water. But Smidgely splashes away from her. “No! You’ll chase me! Go away!” Weezie’s ears droop. Because she only ever helped herself, nobody trusts her help.',
  '“I’m not here for snacks,” says Weezie softly. “I promise. I’m here just for you.” {name} calls down, “It’s true, Smidgely! We’re all holding the string!” Smidgely grabs Weezie’s tail.',
  '“Heave!” Everybody pulls together. Up comes Weezie, and up comes Smidgely, safe and dripping. Gunnar wraps Smidgely in Weezie’s tea-towel cape, and the mice cheer.',
  'Gunnar holds out a cinnamon bun. “No, thank you,” says Weezie. “That one wasn’t for snacks.” Gunnar smiles a floury smile. “THAT was a real favour. And here is a real thank you.”',
  'Now Pantry Patrol is a real team, guarding the bakery together, and the mice made Weezie a new button badge. “Pantry Patrol, no job too small!” shout Weezie, {name}, Gunnar and every single mouse.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Roll call! “Captain Weezie? Here! Sniffer Weezie? Here! Squeezer Weezie? Here!” Weezie Noseworthy the weasel is the whole rescue team, doing all the voices herself. {name} gets a bottle-cap badge and joins as Lookout!',
  '“Pantry Patrol, no job too small!” Weezie straightens her tea-towel cape, checks her belt of gadgets, and zooms into the Half-Moon Bakery. “I’ll save this bakery from mice!” Then she whispers, “And no snack too small.”',
  'Weezie chases the mice right off the jam tarts. “Rescued!” she shouts proudly. Then she sits down and gobbles every single jam tart herself. Her whiskers are red and very sticky.',
  'She rescues the cheese shelf. Munch. She rescues the cinnamon buns. Munch, munch. Every rescue ends exactly the same way. The mice peek out of their holes and squeak, “Oh no, not HER again!”',
  'For the very last bun, Squeezer Weezie wriggles deep into a flour sack. PFFOOF! A big white cloud puffs up to the ceiling and wakes Baker Gunnar Knead, a large brown bear with floury eyebrows.',
  'Gunnar lifts the sack and shakes it. Out pops a white, floury weasel, coughing. “Don’t put me out!” she cries. “I’m Pantry Patrol! I chase away your mice for you! I’m a hero, really I am!”',
  'Gunnar scratches his head with the oven mitt he forgot he was wearing and looks at her jammy whiskers. “If you’d done it for me, I’d say thank you. But you chased them so you could eat my tarts yourself.”',
  'Gunnar opens the back door. “Out you pop.” Weezie sits on the cold step with a big sigh. Her bottle-cap badge feels very heavy now. “Some hero,” she mutters to nobody.',
  'SPLASH! Squeak! Tiny Smidgely, the smallest mouse of all, has fallen into the rain barrel in the yard. She is paddling hard, but the sides are far too slippery to climb. A real emergency!',
  'Real roll call! Weezie the Squeezer! {name} the Lookout! Gunnar the Lifter, to tip the barrel safely! And the mice are the Rope Crew, holding tight to Weezie’s ball of string!',
  'Weezie wriggles down the string toward the water. But Smidgely splashes away from her. “No! You’ll chase me! Go away!” Weezie’s ears droop. Because she only ever helped herself, now nobody trusts her help.',
  '“I’m not here for snacks,” says Weezie softly. “I promise. I’m here just for you.” {name} calls down from the rim, “It’s true, Smidgely! We’re all holding the string!” Smidgely grabs Weezie’s tail.',
  '“Heave!” Everybody pulls together, bear and mice and all. Up comes Weezie, and up comes Smidgely, safe and dripping. Gunnar wraps Smidgely in Weezie’s tea-towel cape, and the mice cheer.',
  'Gunnar holds out a warm cinnamon bun. “No, thank you,” says Weezie. “That one wasn’t for snacks.” Gunnar smiles a big floury smile. “THAT was a real favour. And here is a real thank you.”',
  'Now Pantry Patrol is a real team, guarding the bakery together every night, and the mice have made Weezie a new badge from a shiny button. “Pantry Patrol, no job too small!” shout Weezie, {name}, Gunnar and every mouse.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Roll call! “Captain Weezie? Here! Sniffer Weezie? Here! Squeezer Weezie? Here!” Weezie Noseworthy the weasel is the whole rescue team, doing all the voices herself, very convincingly. {name} gets a bottle-cap badge and joins as Lookout!',
  '“Pantry Patrol, no job too small!” Weezie straightens her tea-towel cape, checks her belt of gadgets, and zooms through the cat flap of the Half-Moon Bakery. “I’ll save this bakery from mice!” Then she whispers, “And no snack too small.”',
  'Weezie chases the mice right off the jam tarts. “Rescued!” she shouts proudly, striking a pose. Then she sits down and gobbles every single jam tart herself. Her whiskers are red, very sticky, and a little bit lumpy.',
  'She rescues the cheese shelf. Munch. She rescues the cinnamon buns. Munch, munch. Every rescue ends exactly the same way. The mice peek out of their little holes and squeak, “Oh no, not HER again!”',
  'For the very last bun, Squeezer Weezie wriggles deep into a flour sack. PFFOOF! A big white cloud puffs all the way up to the ceiling and wakes Baker Gunnar Knead, a large, slow brown bear with floury eyebrows.',
  'Gunnar lifts the sack and gives it a gentle shake. Out pops a white, floury weasel, coughing. “Don’t put me out!” she cries. “I’m Pantry Patrol! I chase away your mice for you! I’m a hero, really I am! Look at my badge!”',
  'Gunnar scratches his head with the oven mitt he forgot he was wearing and looks at her jammy whiskers. “If you’d done it for me, I’d say thank you. But you chased them off so you could eat my tarts yourself. That’s no favour to me.”',
  'Gunnar opens the back door. “Out you pop.” Weezie sits on the cold step with a big, wobbly sigh. Her bottle-cap badge feels very heavy now, heavier than a whole tray of buns. “Some hero,” she mutters to nobody.',
  'SPLASH! Squeak! Tiny Smidgely, the smallest mouse of all, has tumbled into the rain barrel in the yard. She is paddling as hard as she can, but the wooden sides are far too slippery to climb. This is a real emergency!',
  'Real roll call! Weezie the Squeezer, who fits anywhere! {name} the Lookout, who keeps an eye on Smidgely! Gunnar the Lifter, to tip the barrel safely! And the mice are the Rope Crew, holding tight to Weezie’s ball of string!',
  'Weezie wriggles down the string toward the water. But Smidgely splashes away from her. “No! You’ll chase me! Go away!” Weezie’s ears droop. Because she only ever helped herself before, now nobody trusts her help when it matters.',
  '“I’m not here for snacks,” says Weezie softly, taking off her badge. “I promise. I’m here just for you.” {name} calls down from the rim, “It’s true, Smidgely! We’re all holding the string!” Smidgely grabs Weezie’s tail and holds on.',
  '“Heave!” Everybody pulls together, bear and mice and all. Up comes Weezie, and up comes Smidgely, safe and dripping and squeaking. Gunnar wraps Smidgely in Weezie’s tea-towel cape, and the mice cheer so loudly the bakery bell rings.',
  'Gunnar holds out a warm cinnamon bun. “No, thank you,” says Weezie, shaking her head. “That one wasn’t for snacks.” Gunnar smiles a big floury smile. “Now THAT was a real favour, done for someone else. And here is a real thank you.”',
  'Now Pantry Patrol is a real team, guarding the bakery together every night, and the mice have made Weezie a new badge from a shiny button. “Pantry Patrol, no job too small!” shout Weezie, {name}, Gunnar and every single mouse.',
];

export default {
  id: 'captain-weezie-noseworthy-pantry-patrol',
  title: 'Captain Weezie Noseworthy, Pantry Patrol (Snacks Not Included)',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'rescue-mission',
  touches: ['rescue-team', 'kind-heroes', 'shout-along'],
  source: { tale: 'The Weasel and the Man', origin: 'Phaedrus' },
  blurb:
    'Weezie the weasel is the whole Pantry Patrol (she does all the voices), and every rescue somehow ends with her eating the jam tarts. Then a tiny mouse falls in the rain barrel, and {name} helps Weezie do her first rescue that isn’t about snacks.',
  lesson:
    'Doing something for yourself isn’t a favour to anyone else; real helping is when you do it for someone else, and that earns a real thank you.',
  artStyle:
    'Lively, warm picture-book art in thick wax crayon and soft watercolor washes, with bold action poses and little speed lines for every zoom: the Half-Moon Bakery on Buttonberry Lane is a crooked, cosy bakery with a half-moon window, shelves of jam tarts, a wheel of cheese, trays of cinnamon buns, fat flour sacks, mouse holes along the skirting board, and a back yard with a big wooden rain barrel under a pale daytime moon. Palette of toasty brown, jam red, butter yellow, flour white and duck-egg blue. Weezie Noseworthy is a long, slinky, chestnut-and-cream weasel with bright black eyes, a twitchy nose, a red-checked tea towel tied on as a cape, a gold bottle-cap badge, and a belt holding a teaspoon, a ball of string and a tiny crumb brush; her whiskers are red with jam whenever she has been snacking. Baker Gunnar Knead is a big, slow, kind brown bear with flour-white eyebrows, a white apron and one blue oven mitt he always forgets he is wearing. Smidgely is the tiniest grey mouse with pink ears and a yellow hair bow; the other mice are a bustling family of grey and brown mice in little aprons. Busy, funny and safe: the rain barrel rescue is calm and clearly under control.',
  scenes: [
    'Weezie the weasel in her tea-towel cape doing a roll call alone, three speech bubbles in different voices; the child pinning on a bottle-cap badge.',
    'Weezie zooming through the cat flap of the Half-Moon Bakery with speed lines, whispering behind her paw.',
    'Mice scattering from the jam tarts; Weezie sitting on the plate, cheeks full, whiskers red with jam.',
    'Weezie munching cheese and cinnamon buns; mice peeking from holes with worried faces.',
    'A big PFFOOF of flour exploding from a sack; Baker Gunnar the bear sitting up in a chair by the oven, blinking.',
    'Gunnar holding up the sack; a white floury Weezie dangling out of it, pointing at her badge.',
    'Gunnar scratching his head with his blue oven mitt, looking at Weezie’s jammy whiskers; a trail of crumbs behind her.',
    'Weezie sitting alone on the back step, badge drooping; the door half open.',
    'The back yard: tiny Smidgely paddling in a big wooden rain barrel; a big SPLASH; Weezie leaping up.',
    'The real team lined up for roll call: Weezie, the child, Gunnar and a row of mice holding the ball of string.',
    'Weezie lowering herself on the string; Smidgely splashing away in a panic; Weezie’s ears drooping.',
    'Weezie with her badge off, reaching out; the child calling from the rim; Smidgely grabbing Weezie’s tail.',
    'Everyone pulling the string together; Weezie and Smidgely coming up over the rim; Gunnar wrapping Smidgely in the tea-towel cape.',
    'Gunnar offering a cinnamon bun; Weezie shaking her head with clean whiskers; Gunnar smiling.',
    'The whole team in front of the bakery, Weezie wearing a new button badge, everyone shouting the catchphrase.',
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
      ask: 'Gunnar is thinking hard. What should {name} point at: the jam on Weezie’s whiskers, or the trail of crumbs?',
      options: [
        {
          icon: '🍓',
          label: 'The jammy whiskers',
          line: '{name} points at the jam on Weezie’s whiskers.',
        },
        {
          icon: '🥐',
          label: 'The crumb trail',
          line: '{name} points at the long trail of crumbs.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Which gadget should {name} hand to Weezie first: the ball of string, or the teaspoon for paddling?',
      options: [
        {
          icon: '🧶',
          label: 'The ball of string',
          line: '{name} hands Weezie the ball of string.',
        },
        {
          icon: '🥄',
          label: 'The teaspoon',
          line: '{name} hands Weezie the teaspoon, and the mice hold the string.',
        },
      ],
    },
  ],
} satisfies StarterStory;
