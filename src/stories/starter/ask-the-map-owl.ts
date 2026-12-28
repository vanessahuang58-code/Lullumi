import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Peep! A baby bird!',
  'Shout: MAP OWL!',
  'Where first? BRIDGE!',
  'Vines! Shout: OPEN!',
  'Next? MEADOW!',
  'Fog! Blow! Whoo!',
  'Upside down! {name} turns it.',
  'Last? TALL TREE!',
  'Up, up, up.',
  'Home! Whisper: welcome.',
  'You did it!',
  'Bridge! Meadow! Tree!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Peep! A baby bird falls into {name}’s garden. His name is Chirrup. He’s too little to fly. He needs to go home to his nest!',
  'Who can help us find his nest? Let’s call for Map Owl! Shout it with me: MAP OWL! Here she comes with her map!',
  'But Map Owl forgets things. “First we go to the… hmm.” Look at the map. It’s a bridge that wobbles! Shout: WOBBLY BRIDGE!',
  'Here’s the bridge! But there are plants all over it. We can’t get by! Say the magic word. Shout: OPEN! The plants move out of the way!',
  '“Next we go to Mushroom… Muffin?” says Map Owl. No! Let’s help her. Shout: MUSHROOM MEADOW! “Yes, I knew that,” she says.',
  'Now we’re in the meadow. But it’s so foggy that we can’t see! Take a big breath and blow the fog away. Whooo!',
  'Splash! Why are we in a pond? {name} looks at the map. It’s upside down! That’s why we went the wrong way! Turn it around.',
  '“Last, we go to the Tall… Tall…” Map Owl forgot again! Can you help her? Shout: TALL TREE!',
  'There’s the nest, way up high! Map Owl holds Chirrup very softly. She flies up, up, up.',
  'Chirrup is home with his mama! Now he’s sleepy. Let’s whisper it: welcome home.',
  '“We did it!” says Map Owl. “No, YOU did it! I forgot everything!”',
  'Let’s say it one more time. Bridge! Meadow! Tree! Map Owl puts her map away. Oh no. It’s upside down again!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Peep! Peep! A tiny baby bird named Chirrup tumbles out of the sky and lands, plop, in {name}’s flower pot. Chirrup can’t fly yet.',
  'Who can help us find Chirrup’s nest? Shout it with me: MAP OWL! Louder! Here she comes, with a big rolled-up map.',
  'Map Owl unrolls her map. “The nest is in… hmm. First we go to the… the…” She forgets things. Can you help? Shout: WOBBLY BRIDGE!',
  'The Wobbly Bridge! But look, a curtain of vines is blocking the way. Say the magic word with me: OPEN! Louder! The vines curl back.',
  '“Next is Mushroom… Muffin? Mushroom Mitten?” Help her! Shout: MUSHROOM MEADOW! “Yes. I knew that,” says Map Owl. “I was testing you.”',
  'Mushroom Meadow is full of fog! We can’t see a thing. Take a big breath and blow, as hard as you can. Whoooo! The fog floats away.',
  'Splash! Wait. This is Puddle Pond! {name} notices: the little drawing of the Tall Tree is at the bottom. Map Owl’s map is upside down! Turn it!',
  '“And last of all, we go to the Tall… the Tall… the Tall Tuba?” No! Tell her! Shout it as loud as you can: TALL TREE!',
  'The Tall Tree is very, very tall. Map Owl holds Chirrup so gently and flies up, up, up to the very top branch.',
  'There’s the nest, and there’s Mama Bird. Tweet, tweet! Chirrup snuggles in. Shhh. Now let’s whisper it together: welcome home.',
  '“We did it!” says Map Owl. “Well, YOU did it. Without you, I’d have gone to Puddle Pond twice.”',
  'Let’s say it one last time: Wobbly Bridge! Mushroom Meadow! Tall Tree! Map Owl rolls up her map, {name}. Upside down. Of course.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Peep! Peep! A tiny blue baby bird named Chirrup tumbles out of the sky and lands, plop, right in {name}’s flower pot. Chirrup is too little to fly yet, and needs to get home.',
  'Who can help us find Chirrup’s nest? I know! Shout it with me: MAP OWL! Louder! Even louder! Here she comes, swooping down with a big rolled-up map under her wing.',
  'Map Owl unrolls her map. “The nest is in… hmm. First we go to the… the…” Map Owl is very clever, but she forgets things. Can you help her? Shout it: WOBBLY BRIDGE!',
  'Here’s the Wobbly Bridge! But look, a curtain of tangly vines is blocking the way. We need the magic word. Say it with me: OPEN! Louder! The vines curl back like curtains.',
  '“Next we go to Mushroom… Muffin? Mushroom Mitten?” Oh dear. Help her! Shout: MUSHROOM MEADOW! “Yes, yes. I knew that,” says Map Owl, fluffing her feathers. “I was just testing you.”',
  'Mushroom Meadow is full of thick white fog! We can’t see a single mushroom. Take a big, deep breath and blow, as hard as you can. Whoooo! The fog floats away.',
  'Splash! Wait a minute. This is Puddle Pond! {name} notices something small: the little drawing of the Tall Tree is at the bottom of the map. Map Owl is holding it upside down! Turn it around!',
  '“And last of all, we go to the Tall… the Tall… the Tall Tuba?” No, Map Owl! Tell her where we’re going! Shout it as loud as you can, so the whole forest hears: TALL TREE!',
  'The Tall Tree is very, very, very tall. Map Owl holds Chirrup as gently as an egg and flaps up, up, up, past the squirrels, past the clouds, to the very top branch.',
  'There’s the nest, and there’s Mama Bird, waiting. Tweet, tweet! Chirrup snuggles in. Shhh. This part is quiet. Let’s whisper it together, very softly: welcome home, Chirrup.',
  '“We did it!” says Map Owl, landing beside {name}. “Well. YOU did it. Without you, I would have gone to Puddle Pond twice, and possibly a tuba shop.”',
  'Let’s say it one last time, as loud as we can: Wobbly Bridge! Mushroom Meadow! Tall Tree! And Map Owl rolls up her map, very proudly. Upside down. Of course.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Peep! Peep! A tiny blue baby bird named Chirrup tumbles out of the sky and lands, plop, right in {name}’s flower pot, between two daisies. Chirrup is too little to fly yet, and needs to get home.',
  'Who can help us find Chirrup’s nest? I know! Shout it with me: MAP OWL! Louder! Even louder than that! Here she comes, swooping down with a big rolled-up map tucked under her wing.',
  'Map Owl unrolls her map with a flourish. “The nest is in… hmm. First we go to the… the…” Map Owl is very clever, but she forgets things. Lots of things. Can you help her? Shout it: WOBBLY BRIDGE!',
  'Here’s the Wobbly Bridge, swinging over the stream! But look, a curtain of tangly green vines is blocking the way. We need the magic word. Say it with me: OPEN! Louder! The vines curl back like curtains.',
  '“Next we go to Mushroom… Muffin? Mushroom Mitten? Mushroom Mustache?” Oh dear. Help her! Shout: MUSHROOM MEADOW! “Yes, yes. I knew that,” says Map Owl, fluffing her feathers. “I was just testing you.”',
  'Mushroom Meadow is full of thick white fog, like a bowl of milk! We can’t see a single mushroom. Take a big, deep breath and blow, as hard as you possibly can. Whoooo! The fog floats away.',
  'Splash! Wait a minute. This isn’t the way. This is Puddle Pond! {name} notices something small: the little drawing of the Tall Tree is at the bottom of the map. Map Owl is holding it upside down! Turn it around!',
  '“And last of all, we go to the Tall… the Tall… the Tall Tuba?” No, Map Owl! Tell her where we’re really going! Shout it as loud as you can, so the whole forest hears you: TALL TREE!',
  'The Tall Tree is very, very, very tall. Map Owl holds Chirrup as gently as an egg and flaps up, up, up, past the squirrels, past the woodpecker, past the clouds, all the way to the very top branch.',
  'There’s the nest, and there’s Mama Bird, waiting and worried. Tweet, tweet! Chirrup snuggles in. Shhh. This part is quiet. Let’s whisper it together, very, very softly: welcome home, Chirrup.',
  '“We did it!” says Map Owl, landing beside {name} with a bump. “Well. YOU did it. Without you, I would have gone to Puddle Pond twice, and possibly to a tuba shop. Owls don’t even play the tuba.”',
  'Let’s say it one last time, as loud as we can: Wobbly Bridge! Mushroom Meadow! Tall Tree! And Map Owl rolls up her map, very carefully and very proudly. Upside down. Of course.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Peep! Peep! A tiny blue baby bird named Chirrup tumbles out of the sky and lands, plop, right in {name}’s flower pot, between two surprised daisies. Chirrup is far too little to fly yet, and needs to get home before dinner.',
  'Who can help us find Chirrup’s nest? I know just who! Shout it with me: MAP OWL! Louder! Even louder than that! Here she comes, swooping down over the fence with a big rolled-up map tucked under one wing.',
  'Map Owl unrolls her map with a grand flourish. “The nest is in… hmm. First we go to the… the…” Map Owl is very clever, but she forgets things. Lots of things. Most things, actually. Can you help her? Shout it: WOBBLY BRIDGE!',
  'Here’s the Wobbly Bridge, swinging and creaking over the bubbly stream! But look, a curtain of tangly green vines is blocking the way across. We need the magic word. Say it with me: OPEN! Louder! The vines curl back like curtains.',
  '“Next we go to Mushroom… Muffin? Mushroom Mitten? Mushroom Mustache?” Oh dear, oh dear. Help her! Shout: MUSHROOM MEADOW! “Yes, yes, of course. I knew that,” says Map Owl, fluffing up her feathers. “I was simply testing you.”',
  'Mushroom Meadow is full of thick white fog, like a giant bowl of milk! We can’t see a single mushroom, not even the spotty red ones. Take a big, deep breath and blow, as hard as you possibly can. Whoooo! The fog floats away.',
  'Splash! Wait a minute. This isn’t the way at all. This is Puddle Pond! {name} notices something small: the little drawing of the Tall Tree is at the bottom of the map, not the top. Map Owl is holding it upside down! Turn it around!',
  '“And last of all, we go to the Tall… the Tall… the Tall Tuba?” No, Map Owl, not the tuba! Tell her where we’re really going! Shout it as loud as you possibly can, so the whole forest hears you: TALL TREE!',
  'The Tall Tree is very, very, very tall, so tall the top is lost in the sky. Map Owl holds Chirrup as gently as an egg and flaps up, up, up, past the squirrels, past the woodpecker, past the clouds, to the very top branch.',
  'There’s the nest, and there’s Mama Bird, waiting and worried and fluffed up. Tweet, tweet! Chirrup snuggles in under her wing. Shhh. This part is quiet. Let’s whisper it together, very, very softly: welcome home, Chirrup.',
  '“We did it!” says Map Owl, landing beside {name} with a bump and a puff of feathers. “Well. YOU did it. Without you, I would have gone to Puddle Pond twice, and quite possibly to a tuba shop. Owls don’t even play the tuba.”',
  'Let’s say it one last time, as loud as we can, all together: Wobbly Bridge! Mushroom Meadow! Tall Tree! And Map Owl rolls up her map, very carefully and very proudly, and tucks it under her wing. Upside down. Of course.',
];

export default {
  id: 'ask-the-map-owl',
  title: 'Ask the Map Owl',
  mood: 'daytime',
  genre: 'adventure',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'shout-along'],
  blurb:
    'A baby bird has fallen into {name}’s garden, and only Map Owl knows the way home. The trouble is, she keeps forgetting it, so {name} has to shout every place on the map.',
  lesson: 'Helping each other remember is part of being a good team, and it is fine to forget.',
  artStyle:
    'Bright, cheerful risograph-style prints in layered spot colors (sunflower yellow, fluorescent pink, teal and leaf green) with grainy texture and slightly off-register edges, like a fold-out explorer’s map: a garden with a flower pot and daisies, a creaking rope bridge over a bubbly stream with a curtain of vines, a meadow of giant spotty mushrooms in thick white fog, a round muddy Puddle Pond, and one enormous Tall Tree whose top disappears into the clouds. Map Owl is a round, tawny owl with big round spectacles slipping down her beak and a huge rolled paper map, usually upside down. Chirrup is a tiny fluffy blue baby bird; Mama Bird is a slightly bigger blue bird. Big shout-out lettering for the places. Loud, sunny and interactive.',
  scenes: [
    'Chirrup the baby bird landing in a flower pot in {name}’s garden.',
    'Map Owl swooping in with a big rolled-up map.',
    'Map Owl puzzling over her map; the words WOBBLY BRIDGE in big letters.',
    'A rope bridge over a stream, blocked by a curtain of vines curling back.',
    'Map Owl fluffing her feathers; the words MUSHROOM MEADOW in big letters.',
    'Thick white fog blowing away from giant spotty mushrooms.',
    'Muddy Puddle Pond; {name} turning the upside-down map the right way.',
    'The words TALL TREE in big letters; the tree vanishing into the clouds.',
    'Map Owl flying gently up the Tall Tree holding Chirrup.',
    'Chirrup snuggled into the nest beside Mama Bird.',
    'Map Owl landing beside {name} with a bump and a puff of feathers.',
    'Map Owl proudly rolling up her map, upside down.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'How should {name} cross the Wobbly Bridge: hold the rope, or count each plank?',
      options: [
        {
          icon: '🪢',
          label: 'Hold the rope',
          line: '{name} holds the rope tight. Wobble, wobble… across!',
        },
        {
          icon: '🔢',
          label: 'Count each plank',
          line: 'One plank, two planks… ten! {name} is across!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} tuck Chirrup into for the trip up: a woolly hat, or a mitten?',
      options: [
        {
          icon: '🧢',
          label: 'A woolly hat',
          line: '{name} tucks Chirrup into a soft woolly hat. Cozy!',
        },
        {
          icon: '🧤',
          label: 'A mitten',
          line: '{name} tucks Chirrup into a fuzzy mitten. Cozy!',
        },
      ],
    },
  ],
} satisfies StarterStory;
