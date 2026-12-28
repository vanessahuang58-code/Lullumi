import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Kite day!',
  'Shh. No whistles.',
  'Whoosh! A jar!',
  'Chase the wind!',
  'Hats fly! Leaves fly!',
  'Whoosh. No whistle.',
  'The wind can’t whistle.',
  '{name}’s grass whistle!',
  'Wheeee!',
  'Pop! Jar opens.',
  'Tweet! Toot!',
  'The kettle tweets! Ha!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s a windy day. {name}, Lumi and Dream fly a kite on the hill.',
  'But something is wrong. The birds can’t sing, and the kettle can’t whistle!',
  'Whoosh! The wind flies by. It has a big jar.',
  'All the whistles are in the jar! The wind took them! The friends go after the wind, as fast as they can.',
  'The wind blows very hard. Hats fly off!',
  'Then the wind stops. It puffs and puffs. But it just goes “whoosh.”',
  '“The wind wants to whistle, but it can’t!” says {name}. “That’s why it took our whistles.”',
  '{name} picks some grass, holds it tight, and blows on it. Wheee! It’s a whistle!',
  'Then the wind blows on the grass. WHEEEE! The wind can whistle!',
  'Now the wind is happy. It opens the jar and lets all the whistles go home.',
  'The birds sing. The train goes toot-toot!',
  'But some whistles went to the wrong home. Now the kettle tweets like a bird!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On a breezy morning, {name}, Lumi and Dream fly a kite on top of the hill.',
  'But something is odd. The kettle won’t whistle. The birds open their beaks, but no tweet comes out!',
  'Whoosh! The wind swirls past, carrying a big glass jar. Inside are all the whistles: tweets, toots and tweedles!',
  'They chase the wind down the hill, over the stream and through the village.',
  'The wind gets wilder. Hats fly off. Washing flaps. Leaves whirl round like a storm!',
  'Then the wind stops on a hilltop and huffs and puffs. But all it makes is “whoosh.”',
  '{name} notices. “The wind is trying to whistle,” says {name}. “It can’t! It has no whistle of its own.”',
  '{name} picks a long blade of grass, holds it between two thumbs, and blows. Wheee!',
  '{name} holds up the grass, and the wind blows across it. WHEEEEE! The wind is whistling!',
  'The wind is so happy, it pops open the jar. All the whistles fly home.',
  'The birds tweet. The kettle whistles. The train goes toot-toot. Hooray!',
  'But some whistles got mixed up. Now the kettle tweets, and a robin goes toot-toot!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On a bright, breezy morning, {name}, Lumi the fox and Dream the bunny climb to the top of the hill to fly a big red kite with a long ribbon tail.',
  'But something very odd is happening. The kettle at home won’t whistle. The birds open their beaks to sing, but no tweet comes out. Even the train is silent!',
  'Whoosh! The wind swirls right past them, carrying a big glass jar. Inside, bumping against the glass, are all the whistles: tweets and toots and tweedle-dees!',
  'So they chase after the wind, holding on to the kite, down the hill, over the stream, along the lane and right through the middle of the village.',
  'The wind whirls wilder and wilder. Hats fly off heads. Washing flaps on the lines. Leaves spin round like a storm. Someone’s umbrella turns inside out!',
  'Then the wind stops on top of another hill and huffs and puffs as hard as it can, trying to make a sound. But all that comes out is a long, sad “whoooosh.”',
  '{name} notices something. “The wind isn’t being naughty,” says {name}. “It’s trying to whistle! It doesn’t have a whistle of its own, so it’s been collecting everyone else’s.”',
  '{name} picks a long, flat blade of grass, stretches it tight between two thumbs, and blows hard. Wheeeee! A grass whistle! Lumi and Dream clap.',
  '{name} holds up the blade of grass, and the wind blows across it, very carefully. WHEEEEEE! The wind is whistling, all by itself, for the very first time!',
  'The wind is so happy that it does a loop in the sky and pops open the jar. All the whistles go zooming home, back to where they belong.',
  'The birds tweet. The kettle whistles. The train goes toot-toot. And the wind whistles wheeee as it blows through the trees. Hooray!',
  'But a few whistles got a little mixed up on the way home. So now the kettle tweets like a bird, and a little robin on the fence goes toot-toot like a train.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On a bright, breezy morning, {name}, Lumi the fox and Dream the bunny climb all the way to the top of the hill to fly a big red kite with a long, wiggly ribbon tail.',
  'But something very odd is happening today. The kettle at home won’t whistle. The birds open their beaks to sing, but no tweet comes out at all. Even the morning train is completely silent!',
  'Whoosh! The wind swirls right past them, tugging at the kite and carrying a big glass jar. Inside, bumping against the glass, are all the whistles: tweets and toots and tweedle-dees!',
  'So they chase after the wind, holding on to the kite string, down the hill, over the stream, along the lane and right through the middle of the busy village.',
  'The wind whirls wilder and wilder as it goes. Hats fly off heads. Washing flaps madly on the lines. Leaves spin round like a storm. And somebody’s umbrella turns completely inside out!',
  'Then the wind stops on top of another hill and huffs and puffs as hard as it possibly can, trying to make a sound. But all that comes out is a long, sad, empty “whoooosh.”',
  '{name} notices something. “The wind isn’t being naughty,” says {name}. “It’s trying to whistle! It doesn’t have a whistle of its own, so it’s been collecting everybody else’s.”',
  '{name} picks a long, flat blade of grass, stretches it tight between two thumbs, and blows hard across it. Wheeeee! A grass whistle! Lumi and Dream cheer and clap.',
  '{name} holds the blade of grass up high, and the wind blows across it, very carefully. WHEEEEEE! The wind is whistling, all by itself, for the very first time ever!',
  'The wind is so happy that it does a great big loop-the-loop in the sky and pops open the jar. All the whistles go zooming home, back to exactly where they belong.',
  'The birds tweet. The kettle whistles. The train goes toot-toot. And the wind whistles wheeee as it blows happily through the trees. Hooray for whistles!',
  'But a few whistles got a little bit mixed up on the way home. So now the kettle tweets like a bird every morning, and a little robin on the fence goes toot-toot like a train.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On a bright, breezy morning, the perfect kind of morning, {name}, Lumi the fox and Dream the bunny climb all the way to the top of the hill to fly a big red kite with a long, wiggly ribbon tail that dances in the air.',
  'But something very odd is happening today. The kettle at home won’t whistle, however hot it gets. The birds open their beaks to sing, but no tweet comes out at all. Even the morning train chugs by completely, eerily silent!',
  'Whoosh! The wind swirls right past them, tugging at the kite and carrying a big glass jar with a cork in the top. Inside, bumping and buzzing against the glass, are all the whistles in the world: tweets and toots and tweedle-dees!',
  'So they chase after the wind as fast as they can, holding tight to the kite string, down the hill, over the stream on the stepping stones, along the winding lane and right through the middle of the busy market village.',
  'The wind whirls wilder and wilder as it goes. Hats fly off heads and sail away. Washing flaps madly on the lines like waving flags. Leaves spin round in a great storm. And somebody’s umbrella turns completely inside out with a pop!',
  'Then, at last, the wind stops on top of another hill and huffs and puffs as hard as it possibly can, its cheeks all blown out, trying to make a sound. But all that comes out is a long, sad, empty “whoooosh.”',
  '{name} watches closely and notices something important. “The wind isn’t being naughty,” says {name}. “It’s trying to whistle! It doesn’t have a whistle of its own, so it’s been collecting everybody else’s to see how it’s done.”',
  '{name} picks a long, flat blade of grass, stretches it tight between two thumbs, the way a grown-up showed once, and blows hard across it. Wheeeee! A grass whistle! Lumi and Dream cheer and clap.',
  '{name} holds the blade of grass up high, as still as can be, and the wind blows across it, very carefully and gently. WHEEEEEE! The wind is whistling, all by itself, for the very first time ever!',
  'The wind is so delighted that it does a great big loop-the-loop in the sky, flipping the kite round and round, and pops the cork right out of the jar. All the whistles go zooming home, back to exactly where they belong.',
  'The birds tweet. The kettle whistles. The train goes toot-toot. The football referee blows a happy peep. And the wind whistles a long, cheerful wheeee as it blows through the trees. Hooray for whistles!',
  'But a few of the whistles got a little bit mixed up in all the excitement on the way home. So now the kettle tweets like a bird every morning, and a little robin on the fence goes toot-toot, exactly like a train.',
];

export default {
  id: 'wind-who-collected-whistles',
  title: 'The Wind Who Collected Whistles',
  mood: 'daytime',
  genre: 'magic',
  blurb:
    'The kettle won’t whistle, the birds can’t tweet and the train is silent! Then the wind whooshes past carrying a big glass jar full of every whistle in the world, and the chase is on.',
  lesson:
    'Teaching someone a skill can be kinder than telling them off, and it makes everyone happier.',
  artStyle:
    'Breezy, whimsical magical picture-book art in lively watercolor and ink with swirling motion lines: a windy green hill with a big red kite, the wind drawn as a playful swirl with puffed-out cheeks carrying a corked glass jar full of glowing whistle-shapes (musical notes, little bird tweets, train toots), a village in chaos with flying hats, flapping washing and an inside-out umbrella, a child blowing a grass whistle between thumbs, a kettle tweeting and a robin tooting. Sky blue, grass green, kite red and sunny yellow. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Breezy, funny and clear.',
  scenes: [
    'The child, Lumi the orange fox and Dream the white bunny flying a big red kite on a breezy hill.',
    'A silent kettle, birds opening beaks with no sound, a silent train.',
    'The wind as a playful swirl with cheeks, carrying a glass jar full of glowing whistles.',
    'The friends chasing the wind downhill, over a stream and through the village.',
    'Village chaos: hats flying, washing flapping, leaves spinning, an umbrella inside out.',
    'The wind on a hilltop huffing and puffing, only making a sad whoosh.',
    'The child explaining, pointing at the wind, realizing it can’t whistle.',
    'The child blowing a grass whistle between two thumbs; Lumi and Dream clapping.',
    'The wind blowing across the held-up blade of grass and whistling for the first time.',
    'The wind doing a loop-the-loop and popping the cork; whistles zooming home.',
    'Birds tweeting, kettle whistling, train tooting, wind whistling through trees.',
    'A kettle tweeting like a bird and a robin on a fence tooting like a train.',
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
      ask: 'How should {name} chase the wind: running with the kite, or zooming on a scooter?',
      options: [
        {
          icon: '🪁',
          label: 'Run with the kite',
          line: '{name} runs with the kite, and the kite tugs {name} along, faster and faster!',
        },
        {
          icon: '🛴',
          label: 'Zoom on a scooter',
          line: '{name} zooms off on a scooter, the kite flying behind like a flag!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} say to the whistling wind: “Bravo!” or “Do it again!”?',
      options: [
        {
          icon: '👏',
          label: '“Bravo!”',
          line: '“Bravo!” shouts {name}. The wind whistles a proud little wheee.',
        },
        {
          icon: '🔁',
          label: '“Do it again!”',
          line: '“Do it again!” shouts {name}. Wheeee! Wheeee! The wind can’t stop now.',
        },
      ],
    },
  ],
} satisfies StarterStory;
