import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Stop! Don’t turn!',
  'A PUMPKIN! On me!',
  'EEEK! Ow! “Mm.”',
  'Blow! Harder! No?',
  'Shake! Wobble! STOP!',
  'Moan! Faint! “Mm.”',
  'Tired oxen. Puff.',
  '“Tired?” asks {name}.',
  '“We pull. No moaning.”',
  'Oh. Say HEAVE!',
  'HEAVE! Ribbons!',
  'Your turn to ride!',
  'Thank you. “Mm.”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hello! I’m Squeaksby. I’m a cart. Please do NOT turn the page. Something very bad is on it!',
  'Oh no, you turned it! Now there’s a big, big pumpkin on me! We have to take it to the fair. {name} has the map.',
  'Two oxen pull me. An ox is like a big, strong cow. “EEEK! Ow! Poor me!” I say. “Mm,” say the oxen.',
  'The pumpkin is so heavy! Can you help? Blow on it! Blow harder! Did it get lighter? No, it didn’t.',
  'Now shake the book! Maybe the pumpkin will fall off! Oh no, it’s wobbling! The oxen hold on tight. STOP, STOP!',
  '“Poor me! This is so hard!” I say. I say it so loud that the birds cover their ears. “Mm,” say the oxen.',
  'Now we’re halfway up the hill. I want a snack. But {name} looks at the oxen. They’re puffing, and their feet hurt.',
  '“Are you tired?” asks {name}. “Yes,” say the oxen. “Very.” Oh! They never said that before!',
  '“We’re the ones who pull,” say the oxen. “You just sit on your wheels. But you’re the one who cries!”',
  'Oh. They’re right. I didn’t do any of the work! I’ll stop crying now, and I’ll cheer for them. Say it with me. HEAVE!',
  'HEAVE! HEAVE! We’re at the fair! Our pumpkin wins! “Give the prize to the oxen,” I say. “They did all the work.”',
  'Now we go home. “It’s your turn to ride!” I tell the oxen. They get in, and I roll down the hill. Wheee!',
  'You can close the book now. Thank you for blowing. It didn’t help, but thank you! “Mm,” say the oxen.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Oh. Hello, you. I am Squeaksby, a cart, and a very delicate one. Please do NOT turn the page. Something terrible is on it.',
  'You turned it! Look! A pumpkin the size of a shed, on ME. It is Gourdelia, going to the Moon Fair. {name} has the map.',
  'Plodina and Hauliette, the ox twins, start to pull. “EEEK! Ooh, my wheels! Nobody has ever suffered like me!” The oxen just say, “Mm.”',
  'You! Blow on the pumpkin to make it lighter. Harder! Harder! … Did it work? It did not. Plodina and Hauliette keep pulling. “Mm.”',
  'New plan. Shake the book so Gourdelia rolls off! Oh no, she wobbles! Plodina and Hauliette dig in their hooves and hold on. STOP SHAKING!',
  '“Tell everyone how much I suffer, {name}!” I squeal so loudly the crows cover their ears. Then I faint. The oxen pull me upright. “Mm.”',
  'Halfway up Spiral Hill, I want a cushion and a snack. But {name} is looking at the oxen. They are puffing. Their hooves are muddy and sore.',
  '“Plodina, Hauliette, are you tired?” asks {name}. The oxen stop. They say a brand-new word. “Very.” I gasp. They never complain!',
  'Plodina and Hauliette turn around. “We are doing all the pulling,” says Plodina. “And we are not the ones moaning,” says Hauliette. … Oh.',
  'Am I the moaning one? Don’t answer. … Okay, you can nod. Then I will cheer instead. Say it with me, loudly: HEAVE!',
  'HEAVE! HO! HEAVE! We reach the Moon Fair. Gourdelia wins Biggest Pumpkin. I tell the judges, “The ribbons go to Plodina and Hauliette.”',
  'Going home, I say, “Your turn to ride.” The oxen climb in, and I roll them down the hill. Creak. Wheee! Not one moan.',
  'You may close the book now. Oh, and thank you for blowing. It did not help one bit. But thank you. Plodina and Hauliette snore: “Mm.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Oh. Hello, you. I am Squeaksby, a wooden cart with a frilly fringe, and I am a very delicate cart. Please do NOT turn the page. Something terrible is waiting on it.',
  'You turned it! Look! A pumpkin the size of a garden shed, sitting on ME. It is Gourdelia, going to the Moon Fair at the top of Spiral Hill. {name} is holding the map.',
  'Plodina and Hauliette Plodmore, the ox twins, start to pull. “EEEEK! Oooh, my axle! Oh, my poor wheels! Nobody in history has suffered like me!” The oxen just say, “Mm.”',
  'You! Yes, you. Blow on the pumpkin to make it lighter. Harder! HARDER! … Did it work? It did not work. Plodina and Hauliette keep pulling up the hill. “Mm.”',
  'New plan. Shake the book so Gourdelia rolls off! Oh no, she wobbles! She rolls backwards! Plodina and Hauliette dig in their hooves and hold everything still. STOP SHAKING!',
  '“Tell everyone how much I suffer, {name}!” I squeal so loudly that the crows cover their ears and a snail hides in its shell. Then I faint. The oxen pull me upright. “Mm.”',
  'Halfway up Spiral Hill, I demand a rest, a cushion and a little snack. But {name} is not looking at me. The oxen are puffing. Their hooves are muddy, and their daisy chains droop.',
  '“Plodina, Hauliette, are you tired?” asks {name}. The oxen stop. They look at each other. Then they say a brand-new word. “Very.” I gasp. But they never, ever complain!',
  'Plodina and Hauliette turn around slowly. “We are doing all the pulling,” says Plodina. “And we are not the ones moaning,” says Hauliette. … Oh. Please stop looking at me like that.',
  'Am I the moaning one? Don’t answer. … Okay, you can nod. Fine. A cart cannot pull, but a cart can cheer instead of moan. Say it with me, very loudly: HEAVE!',
  'HEAVE! HO! HEAVE! Round and round, up and up, we reach the Moon Fair. Gourdelia wins Biggest Pumpkin. I tell the judges, “The ribbons go to Plodina and Hauliette. I only did the noise.”',
  'Going home, I say, “Your turn to ride.” The oxen climb in, and I roll them all the way down the hill. Creak. Wheee! It is heavy. It is fine. I am not complaining.',
  'You may close the book now. Oh, and one more thing: thank you for blowing. It did not help one tiny bit. But thank you. Plodina and Hauliette are asleep in my seat. “Mm.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Oh. Hello, you. I am Squeaksby, a wooden cart with a frilly red fringe, and I am an extremely delicate cart. Please do NOT turn the page. Something truly terrible is waiting on it.',
  'You turned it! Look! A pumpkin the size of a garden shed, sitting right on ME. It is Gourdelia, going to the Moon Fair at the top of Spiral Hill, where the moon comes down once a year. {name} is holding the map.',
  'Plodina and Hauliette Plodmore, the ox twins, lean in and start to pull. “EEEEK! Oooh, my axle! Oh, my poor wheels! Nobody in history has suffered like me!” The oxen just chew and say, “Mm.”',
  'You! Yes, you. Blow on the pumpkin to make it lighter. Harder! HARDER! Puff your cheeks out! … Did it work? It did not work at all. Plodina and Hauliette keep pulling up the hill. “Mm.”',
  'New plan. Shake the book so Gourdelia rolls off! Oh no, she wobbles! She rolls backwards! Plodina and Hauliette dig in their hooves and hold everything perfectly still. STOP SHAKING! I said STOP!',
  '“Tell everyone how much I suffer, {name}!” I squeal so loudly that the crows cover their ears and a snail hides in its shell. Then I faint, right over onto two wheels. The oxen pull me upright. “Mm.”',
  'Halfway up Spiral Hill, I demand a rest, a velvet cushion and a little snack. But {name} is not looking at me. The oxen are puffing and steaming. Their hooves are muddy, and their daisy chains droop.',
  '“Plodina, Hauliette, are you tired?” asks {name}. The oxen stop. They look at each other. Then they say a brand-new word, slowly. “Very.” I gasp. But they never, ever, ever complain!',
  'Plodina and Hauliette turn around slowly. “We are doing all the pulling,” says Plodina. “And we are not the ones moaning,” says Hauliette. … Oh. Oh dear. Please stop looking at me like that.',
  'Am I the moaning one? Don’t answer. … Okay, you can nod. Fine. A cart cannot pull anything, but a cart can cheer instead of moan. So say it with me, very, very loudly: HEAVE!',
  'HEAVE! HO! HEAVE! Round and round, up and up, we reach the Moon Fair. Gourdelia wins Biggest Pumpkin. I tell the judges, “The ribbons go to Plodina and Hauliette. They did the pulling. I only did the noise.”',
  'Going home, I say, “Your turn to ride.” The oxen climb into my seat, and I roll them all the way down Spiral Hill. Creak. Wheee! They are heavy. It is fine. I am absolutely not complaining.',
  'You may close the book now. Oh, and one more thing: thank you for blowing. It did not help one tiny bit. Not even a little. But thank you anyway. Plodina and Hauliette are asleep in my seat. “Mm.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Oh. Hello, you. I am Squeaksby, a wooden cart with a frilly red fringe like theatre curtains, and I am an extremely delicate cart. Please do NOT turn the page. Something truly, dreadfully terrible is waiting on it.',
  'You turned it! Look! A pumpkin the size of a garden shed, sitting right on ME. It is Gourdelia, going to the Moon Fair at the top of Spiral Hill, where the moon comes down to rest once a year. {name} is holding the map.',
  'Plodina and Hauliette Plodmore, the ox twins, lean into their harness and start to pull. “EEEEK! Oooh, my axle! Oh, my poor wheels! Nobody in the history of carts has suffered like me!” The oxen just chew and say, “Mm.”',
  'You! Yes, you, holding the book. Blow on the pumpkin to make it lighter. Harder! HARDER! Puff your cheeks right out! … Did it work? It did not work at all. Plodina and Hauliette keep pulling up the hill. “Mm.”',
  'New plan. Shake the book so Gourdelia rolls off! Oh no, she wobbles! She rolls backwards towards the edge! Plodina and Hauliette dig in their hooves and hold everything perfectly still. STOP SHAKING! I said STOP!',
  '“Tell everyone how much I suffer, {name}!” I squeal so loudly that the crows cover their ears and a snail hides deep in its shell. Then I faint dramatically, right over onto two wheels. The oxen pull me upright. “Mm.”',
  'Halfway up Spiral Hill, I demand a rest, a velvet cushion and a little snack on a plate. But {name} is not looking at me. The oxen are puffing and steaming in the cool air. Their hooves are muddy, and their daisy chains droop.',
  '“Plodina, Hauliette, are you tired?” asks {name}. The oxen stop. They look at each other for a long moment. Then they say a brand-new word, slowly. “Very.” I gasp. But they never, ever, ever complain about anything!',
  'Plodina and Hauliette turn around slowly and look right at me. “We are doing all the pulling,” says Plodina. “And we are not the ones moaning,” says Hauliette. … Oh. Oh dear. Please stop looking at me like that. You too.',
  'Am I the moaning one? Don’t answer. … Okay, you can nod. Fine. A cart cannot pull anything at all, but a cart can cheer instead of moan. So say it with me, very, very loudly, with your fists in the air: HEAVE!',
  'HEAVE! HO! HEAVE! Round and round, up and up, we reach the Moon Fair. Gourdelia wins Biggest Pumpkin. I tell the judges, “The ribbons should go to Plodina and Hauliette. They did all the pulling. I only did the noise.”',
  'Going home, I clear my throat. “Your turn to ride.” The oxen climb into my seat, and I roll them all the way down Spiral Hill. Creak. Wheee! They are very heavy. It is fine. I am absolutely, completely not complaining.',
  'You may close the book now. Oh, and one more thing: thank you for blowing on the pumpkin. It did not help one tiny bit. Not even a little. But thank you anyway. Plodina and Hauliette are fast asleep in my seat. “Mm.”',
];

export default {
  id: 'do-not-turn-the-page-said-squeaksby-the-cart',
  title: 'Do NOT Turn the Page, Said Squeaksby the Cart',
  mood: 'daytime',
  genre: 'fablesEffort',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'objects-with-feelings', 'grumpy-heart'],
  source: { tale: 'The Oxen and the Axle-Trees', origin: "Aesop's Fables (Townsend no. 35)" },
  blurb:
    'Squeaksby the cart is carrying a pumpkin the size of a shed up Spiral Hill, and he would like you to know that NOBODY has ever suffered like him. The two oxen doing all the pulling just say “Mm.” It takes {name} to ask them one small question.',
  lesson: 'The ones who work the hardest often complain the least, so notice them and lend a hand.',
  artStyle:
    'Bold, cheerful risograph-style prints in three inks (tomato red, teal and mustard) with grainy overlaps and slightly off-register edges, like a comic poster. The cart talks straight out of the page with big wobbly speech lettering. Spiral Hill is a round green hill with a road curling around it like a snail shell, dotted with crows on fence posts, a snail and wildflowers; at the top is the Moon Fair, with bunting, a judges’ table and a huge friendly moon resting on the hilltop like a lantern. Squeaksby is a small wooden farm cart with two big spoked wheels, big expressive eyes painted on his front board, a wide dramatic mouth, and a frilly red fringe hanging along his sides like theatre curtains; he tilts onto two wheels when he faints. Gourdelia is an enormous lumpy orange pumpkin with a curly stalk. Plodina and Hauliette Plodmore are identical sturdy cream-and-brown oxen with short curved horns hung with daisy chains, calm half-closed eyes, always chewing in perfect time. The child walks alongside holding a folded map. Funny, punchy, and very clear about who is doing the work in every picture.',
  scenes: [
    'Squeaksby the cart filling the page, leaning toward the reader, frilly fringe swaying, pleading not to turn the page.',
    'The huge pumpkin Gourdelia squashing down on Squeaksby; the child with a map; Plodina and Hauliette hitched up, chewing calmly.',
    'The oxen leaning into the pull; Squeaksby wailing with jagged EEEK lettering; the oxen with tiny “Mm” bubbles.',
    'Squeaksby shouting at the reader to blow; little wind lines on the page; the pumpkin not moving at all.',
    'The whole picture tilted as if the book is shaking; Gourdelia wobbling backwards; the oxen digging in their hooves to hold firm.',
    'Crows covering their ears, a snail hiding in its shell, and Squeaksby fainting onto two wheels while the oxen tip him upright.',
    'Halfway up the spiral road: Squeaksby demanding a cushion; the child looking at the oxen, who are puffing and steaming with drooping daisy chains.',
    'The child asking the oxen; the twins stopped, looking at each other; Squeaksby gasping in shock.',
    'Plodina and Hauliette turned around, gazing calmly at Squeaksby; Squeaksby shrinking, side-eyeing the reader.',
    'Squeaksby, now with a determined face, leading a chant; a big HEAVE in red letters for the reader to shout.',
    'The Moon Fair on the hilltop beside the resting moon; Gourdelia with a Biggest Pumpkin rosette; the oxen getting ribbons while Squeaksby gestures to them.',
    'Squeaksby rolling down the spiral road with both oxen sitting in his seat, ears flapping, Squeaksby gritting his teeth but smiling.',
    'Evening at the farm gate: the oxen asleep in Squeaksby’s seat with ribbons on, Squeaksby whispering thank you to the reader.',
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
      ask: 'The oxen are working so hard. What should {name} do for them: fan them with a big leaf, or bring them water?',
      options: [
        {
          icon: '🍃',
          label: 'Fan with a leaf',
          line: '{name} fans the oxen with a big rhubarb leaf. Swish, swish.',
        },
        {
          icon: '💧',
          label: 'Bring water',
          line: '{name} brings a bucket of cool water for the oxen. Slurp, slurp.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} shout with the cart: “HEAVE!” or “You can do it!”?',
      options: [
        {
          icon: '💪',
          label: 'HEAVE!',
          line: '“HEAVE!” shouts {name}, as loud as can be.',
        },
        {
          icon: '📣',
          label: 'You can do it!',
          line: '“You can do it!” shouts {name}, as loud as can be.',
        },
      ],
    },
  ],
} satisfies StarterStory;
