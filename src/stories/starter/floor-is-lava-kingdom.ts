import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'The floor is LAVA!',
  'Cushion stones. Couch castle.',
  'HA-HAAA! The Lava King!',
  'Green. Stripy. Wobble!',
  'Do the Lava Dance!',
  'Whoops-a-daisy! Dad slips!',
  'Help! My royal toes!',
  'A basket boat!',
  'Row, row! Grab on!',
  'Saved, {name}!',
  'Mum! The floor is LAVA!',
  'BOOM! Socks! Bye, toast!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Saturday morning. {name} wants to play a game. “Dad! Let’s pretend the floor is LAVA! It’s very hot, so you can’t touch it!”',
  'Dad jumps up on the couch, with his toast in his hand. “The couch is a castle!” says {name}. “And the cushions are rocks to walk on.”',
  'Dad puts on a paper crown. “HA-HAAA!” he says. “I’m the Lava King!”',
  '{name} has to cross the lava to get to the castle. {name} steps from cushion to cushion. The last one wobbles!',
  '“Stop!” says the Lava King. “You have to do a dance to come in here!” So {name} does a silly, wiggly dance.',
  'The King wants to dance too. But he still has his toast! He wobbles and wobbles. Whoops! He falls off the couch, right into the lava!',
  '“Help!” says the King. “The lava is tickling my toes! Only a boat can save me!”',
  'A boat? {name} sees the laundry basket. {name} takes out all the socks and climbs in. Now it’s a boat!',
  'Row, row, across the lava! “Grab on, King!” says {name}. The King grabs the boat with one hand. He has toast in the other!',
  'Pull! The King is back on the couch. He’s safe! “Thank you, brave {name}! Now you’re a knight!”',
  'Then Mum walks in with her tea. “Mum, look out! The floor is LAVA!”',
  'Mum jumps up on a cushion. “Then I’m the Volcano Queen!” BOOM! She throws socks up in the air. And then she eats the King’s toast!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Saturday morning, and the living room looks ordinary. Then {name} points at the rug. “Dad! The floor is LAVA!”',
  'Dad leaps onto the couch, still holding his toast. The cushions become stepping stones, the couch is a castle, and the beanbag is Marshmallow Island.',
  'Dad finds a paper crown from last Christmas. “HA-HAAA!” he booms. “I am the Lava King, and this is my kingdom!”',
  '{name} crosses from the green cushion to the stripy cushion to the round orange one. The round one is very wobbly!',
  '“Halt!” booms the Lava King. “Only Lava Dancers may cross!” So {name} does a wiggly, jiggly Lava Dance. The King claps.',
  'The King tries the dance too, toast held high. He wobbles. He wiggles. He gives {name} a tiny wink, and slips right off the couch!',
  '“Help!” cries the King, sitting on the rug. “The lava is tickling my royal toes! Only a boat can save me! And my toast!”',
  '{name} tips the clean socks out of the laundry basket and climbs in. Now it’s a boat, the Good Ship Socks!',
  'Row, row, across the hot, bubbling lava, right up to the King. “Grab on, Your Majesty!” calls {name}. He grabs on with one hand. The other is for toast.',
  'Heave, ho! The Lava King climbs back onto the couch. “Rise, brave {name}, Knight of the Cushions!”',
  'Then Mum walks in with her cup of tea. “Why is Dad wearing a crown?” “Mum! The floor is LAVA!”',
  'Mum steps onto a cushion. “Then I am the Volcano Queen!” Rumble, rumble, BOOM! She erupts with a rain of socks, and gobbles the King’s toast.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Saturday morning, and the living room looks perfectly ordinary: a couch, some cushions, a rug and a beanbag. Then {name} points at the rug. “Dad! The floor is LAVA!”',
  'Dad leaps onto the couch with a yelp, still holding his toast. Now the cushions are stepping stones, the couch is a castle, and the squashy beanbag is Marshmallow Island.',
  'Dad finds a paper crown left over from last Christmas. “HA-HAAA!” he booms in his deepest voice. “I am the Lava King, and this is my bubbling kingdom!”',
  '{name} crosses from the green cushion to the stripy cushion to the round orange one. Uh-oh. The round orange one is the wobbliest cushion in the whole kingdom!',
  '“Halt!” booms the Lava King, blocking the way. “Only Lava Dancers may cross my kingdom!” So {name} does a wiggly, jiggly Lava Dance, and the King claps along.',
  'The King tries the dance too, holding his toast up high. He wobbles. He wiggles. Then he gives {name} a tiny wink, says “Whoops-a-daisy,” and slips right off the couch onto the rug!',
  '“Help!” cries the Lava King, sitting in the middle of the lava. “It’s tickling my royal toes! It’s melting my royal socks! Only a very brave boat can save me now! Me and my toast!”',
  '{name} tips a heap of clean socks out of the laundry basket and climbs in. It isn’t a basket anymore. It’s a boat, the Good Ship Socks!',
  'Row, row, across the hot, bubbling lava, until the Good Ship Socks bumps right up to the King. “Grab on, Your Majesty!” calls {name}. “Hold tight!” He holds on with one hand. The other one is for toast.',
  'Heave, ho! Heave, ho! The Lava King climbs back onto the couch castle, puffing. He takes off his crown and bows. “Rise, brave {name}, Knight of the Cushions!”',
  'Just then, Mum walks in with a cup of tea. She looks at the socks, the basket and the crown. “Why is Dad wearing a crown?” “Mum! The floor is LAVA!”',
  'Mum puts down her tea and steps carefully onto a cushion. “Then I,” she says, “am the Volcano Queen!” Rumble, rumble, BOOM! She erupts, it rains soft socks everywhere, and the Lava King’s toast is gone. Volcanoes get hungry.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s a rainy Saturday morning, and the living room looks perfectly ordinary: a couch, some cushions, a rug and a beanbag. Then {name} points at the rug and gasps. “Dad! The floor is LAVA!”',
  'Dad leaps onto the couch with a yelp, still holding his toast. Now the cushions are stepping stones, the couch is a castle with pillow towers, and the squashy beanbag is Marshmallow Island.',
  'Dad finds a paper crown left over from last Christmas and pops it on his head. “HA-HAAA!” he booms in his deepest voice. “I am the Lava King, and this is my hot, bubbling kingdom!”',
  '{name} crosses from the green cushion to the stripy cushion to the round orange one. Uh-oh. The round orange one is the wobbliest, slidiest cushion in the whole entire kingdom! Arms out, steady…',
  '“Halt!” booms the Lava King, blocking the way with his arms. “Only Lava Dancers may cross my kingdom!” So {name} does a wiggly, jiggly, knees-and-elbows Lava Dance, and the King claps along.',
  'The King tries the dance too, holding his toast up high. He wobbles. He wiggles. He does a very bad twirl. Then he gives {name} a tiny wink, says “Whoops-a-daisy,” and slips right off the couch onto the rug!',
  '“Help!” cries the Lava King, sitting in the middle of the lava with his crown on sideways. “It’s tickling my royal toes! It’s melting my royal socks! Only a very brave boat can save me now! Me and my toast!”',
  '{name} tips a heap of clean, warm socks out of the laundry basket and climbs in. It isn’t a basket anymore. It’s a boat, the finest boat on the lava sea: the Good Ship Socks!',
  'Row, row, across the hot, bubbling, popping lava, until the Good Ship Socks bumps right up to the King. “Grab on, Your Majesty!” calls {name}. “Hold tight with both hands!” The King holds tight with one. The other one is for toast.',
  'Heave, ho! Heave, ho! The Lava King climbs back onto the couch castle, puffing like a steam train. He takes off his crown and bows low. “Rise, brave {name}, Knight of the Cushions!”',
  'Just then, Mum walks in with a cup of tea. She looks at the socks. She looks at the basket. She looks at the crown. “Why is Dad wearing a crown?” “Mum! The floor is LAVA!”',
  'Mum puts down her tea and steps carefully onto a cushion. “Then I,” she says grandly, “am the Volcano Queen!” Rumble, rumble, rumble… BOOM! She erupts, it rains soft socks all over the kingdom, and the Lava King’s toast disappears. Volcanoes get very hungry.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s a rainy Saturday morning, and the living room looks perfectly ordinary: one couch, six cushions, a big blue rug and a squashy beanbag. Then {name} points at the rug, eyes wide, and gasps. “Dad! The floor is LAVA!”',
  'Dad leaps onto the couch with a yelp, still holding his toast. In one jump the whole room changes. The cushions are stepping stones, the couch is a castle with pillow towers, and the beanbag is Marshmallow Island.',
  'Dad finds a paper crown left over from last Christmas, a bit squashed, and pops it on his head. “HA-HAAA!” he booms in his deepest, most royal voice. “I am the Lava King, and this is my hot, bubbling kingdom!”',
  '{name} crosses from the green cushion to the stripy cushion to the round orange one. Uh-oh. Everybody in this house knows the round orange one is the wobbliest, slidiest cushion in the whole entire kingdom. Arms out, steady, steady…',
  '“Halt!” booms the Lava King, blocking the way with his arms stretched wide. “Only Lava Dancers may cross my kingdom!” So {name} does a wiggly, jiggly, knees-and-elbows Lava Dance with a spin at the end, and the King claps along.',
  'The King decides to try the dance too. He wobbles. He wiggles. He does a very bad twirl and nearly drops his toast. Then he gives {name} a tiny secret wink, says “Whoops-a-daisy,” and slips right off the couch onto the rug!',
  '“Help!” cries the Lava King, sitting in the middle of the lava with his crown on sideways. “It’s tickling my royal toes! It’s melting my royal socks! Only a very brave sailor with a very brave boat can save me now! And, please, my toast!”',
  '{name} tips a heap of clean, warm socks out of the laundry basket and climbs in. Some grown-ups would call it a basket. But today it’s a boat, the finest boat on the whole lava sea: the Good Ship Socks!',
  'Row, row, across the hot, bubbling, popping lava, until the Good Ship Socks bumps right up against the King’s knees. “Grab on, Your Majesty!” calls {name}. “Hold tight with both hands!” The King holds on tight with one hand. The other one, of course, is for toast.',
  'Heave, ho! Heave, ho! The Lava King scrambles back onto the couch castle, puffing like a steam train. He takes off his squashed crown and bows very low. “Rise, brave {name}, Knight of the Cushions and Captain of the Good Ship Socks!”',
  'Just then, Mum walks in with a cup of tea. She looks at the socks. She looks at the basket. She looks at the crown. “Can someone please tell me why Dad is wearing a crown?” “Mum! Quick! The floor is LAVA!”',
  'Mum puts down her tea and steps carefully onto the stripy cushion. “Then I,” she says grandly, wrapping a bath towel round her like a cape, “am the Volcano Queen!” Rumble, rumble, rumble… BOOM! She erupts, it rains soft socks all over the kingdom, and the Lava King’s toast disappears. Volcanoes get very hungry.',
];

export default {
  id: 'floor-is-lava-kingdom',
  title: 'The Floor Is Lava Kingdom',
  mood: 'daytime',
  genre: 'adventure',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'big-little-moments'],
  blurb:
    'One rainy Saturday, {name} shouts “The floor is LAVA!” and the living room becomes a bubbling kingdom ruled by Dad, the Lava King. When the King slips into the lava, only {name} and the Good Ship Socks can save him.',
  lesson: 'The best adventures can start right at home, when grown-ups and kids play together.',
  artStyle:
    'Bold, bouncy gouache and colored-pencil picture-book art with a warm, lived-in home: a cosy living room on a rainy morning with rain on the window, a squashy brown couch piled into a castle with pillow towers, six bright cushions (green, stripy, round orange) scattered across a big blue rug that glows orange-red with painted lava bubbles whenever the game is on, as if the pretend world shows through. Dad is tall and lanky in a striped jumper and odd socks with a squashed gold paper crown; Mum has curly hair, a mug of tea and a bath-towel cape for the Volcano Queen. A white plastic laundry basket becomes the Good Ship Socks with a sock for a flag. Warm reds, oranges and toasty yellows against cool rainy blues. Funny, loving and full of movement.',
  scenes: [
    'An ordinary living room on a rainy Saturday; the child pointing at the rug, which starts to glow like lava.',
    'Dad leaping onto the couch holding toast; cushions as stepping stones, the beanbag as Marshmallow Island.',
    'Dad in a squashed paper crown, booming as the Lava King on the couch castle.',
    'The child balancing on the wobbly round orange cushion, arms out.',
    'The child doing a wiggly Lava Dance while the King claps.',
    'Dad winking and slipping off the couch onto the glowing rug.',
    'The Lava King sitting in the lava with his crown sideways, calling for help.',
    'The child in the laundry basket boat, socks tumbling out, a sock flag flying.',
    'The basket boat bumping up to the King across bubbling painted lava.',
    'Dad bowing low and knighting the child, Knight of the Cushions.',
    'Mum in the doorway with a mug of tea, staring at the crown.',
    'Mum in a towel cape as the Volcano Queen, socks raining down over everyone laughing.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'How should {name} cross the Lava King’s kingdom: big frog hops, or tiny tiptoes?',
      options: [
        {
          icon: '🐸',
          label: 'Big frog hops',
          line: '{name} crouches down low and goes boing, boing, like a frog.',
        },
        {
          icon: '🦶',
          label: 'Tiny tiptoes',
          line: '{name} goes up on tiny tiptoes, quiet as a cat.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} use for an oar: a wooden spoon, or the kitchen broom?',
      options: [
        {
          icon: '🥄',
          label: 'A wooden spoon',
          line: '{name} grabs a wooden spoon from the kitchen. Perfect oar!',
        },
        {
          icon: '🧹',
          label: 'The kitchen broom',
          line: '{name} grabs the kitchen broom. Perfect oar!',
        },
      ],
    },
  ],
} satisfies StarterStory;
