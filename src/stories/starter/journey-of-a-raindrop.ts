import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, Drizzle! Hi, {name}!',
  'Warm sun. Up!',
  'Up, up, up!',
  'A cloud!',
  'Bump, bump. Heavy!',
  'Snow!',
  'Down the river!',
  'Into the sea!',
  'A dinosaur drink!',
  'Plip! Lumi’s nose!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} sees a puddle after the rain. In it is Drizzle, a little drop of water. “Come on a trip with me!” says Drizzle.',
  'The sun makes the puddle warm. When water gets warm, it can float up into the air. Up goes Drizzle! {name} floats up too, in a magic bubble.',
  'Now Drizzle is so tiny that no one can see him. But he is still there, in the air. Up, up, up!',
  'High in the sky, it’s cold. Drizzle turns back into a tiny drop. Lots and lots of tiny drops stick together. They make a cloud!',
  'The drops in the cloud bump into each other and get bigger. Now they are too heavy to stay up. Down they fall! It’s rain!',
  'At the top of the mountain, it is very cold. Drizzle freezes and turns into a snowflake!',
  'Then spring comes, and it gets warm. The snow melts and turns back into water. Drizzle runs down the mountain into a river.',
  'The river runs and runs, all the way to the big, salty sea. Splash!',
  'The sun warms the sea, and up goes Drizzle again! Water goes around and around. It is very, very old. Dinosaurs drank it too!',
  'Drizzle is back in a cloud. Then he falls down as rain. Plip! He lands right on Lumi’s nose. “Hello again!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'After the rain, {name}, Lumi the fox and Dream the bunny find a puddle. In it lives Drizzle, a cheeky little water drop. “Come on a trip with me!”',
  'The sun shines on the puddle. Drizzle gets warm, and warmer, and floats up into the air! {name} floats along in a magic bubble.',
  'Now Drizzle is water vapor. It’s so tiny that it’s invisible! That’s called evaporation. Up, up, up! Drizzle is still there. You just can’t see him.',
  'High in the sky, it’s cold. Drizzle cools down and turns back into a tiny droplet. Millions of droplets together make a cloud!',
  'The droplets bump and join together, getting bigger. When they get too heavy, they fall. Pitter-patter, it’s rain!',
  'Over the mountains, it’s freezing. Drizzle turns into a snowflake with six pointy arms and floats down. So pretty!',
  'In spring, the snow melts. Drizzle trickles into a stream, then a river, splashing past frogs and fish.',
  'The river flows all the way to the sea. Most of the water on Earth is in the salty oceans!',
  'Then the sun warms the sea, and Drizzle rises again. Round and round! Water is so old that dinosaurs drank it too!',
  'At last, Drizzle rains back down on the garden and lands right on Lumi’s nose. PLIP! “See you next time around!” The trip starts all over again.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'After a rainy morning, {name}, Lumi the fox and Dream the bunny find a shiny puddle. In it lives Drizzle, a cheeky little drop of water with a big grin. “I’m going on a journey,” says Drizzle. “Want to come?”',
  'The sun comes out and shines on the puddle. Drizzle gets warm, then warmer, and then floats right up into the air! {name} and friends float along in a magic soap bubble, holding hands.',
  'Now Drizzle has turned into water vapor, a gas so tiny that it’s invisible. “You can’t see me, but I’m here!” Water turning into vapor like this is called evaporation. Up, up, up they rise!',
  'High in the sky, the air is cold. Drizzle cools down and turns back into a teeny droplet, stuck to a speck of dust. Millions and millions of droplets floating together make a cloud. That’s called condensation!',
  'Inside the cloud, the droplets bump into each other and join together, getting bigger and heavier. When they get too heavy to float, they fall. Pitter-patter! Rain! Water falling from the sky is called precipitation.',
  'Over the mountains, the air is freezing. Drizzle turns into a snowflake with six pointy arms and floats gently down onto a snowy peak. Dream catches one on her tongue. Every snowflake is a little different.',
  'When spring comes, the snow melts. Drizzle trickles into a stream, then a bubbling river, splashing past frogs, fish and a thirsty deer. Some water soaks into the ground, and plants drink it up through their roots.',
  'The river flows on and on, all the way to the sea. “Most of the water on Earth is in the oceans,” says Drizzle. “And it’s salty!” Lumi takes a sip. “Bleh!”',
  'Then the sun warms the sea, and Drizzle rises up again. Round and round it goes, forever. That’s the water cycle! The water on Earth is so old that dinosaurs drank some of the very same water.',
  'At last, Drizzle rains back down over the garden and lands right on the tip of Lumi’s nose. PLIP! “See you next time around!” giggles Drizzle, and slides off into the puddle.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'After a rainy morning, {name}, Lumi the fox and Dream the bunny find a shiny puddle on the garden path. In it lives Drizzle, a cheeky little drop of water with a big grin. “I’m off on a journey,” says Drizzle. “A really, really long one. Want to come?”',
  'The sun comes out and shines down on the puddle. Drizzle gets warm, then warmer, and then floats right up into the air! {name} and friends float along beside Drizzle in a magic soap bubble, holding hands and laughing.',
  'Now Drizzle has turned into water vapor, a gas made of bits so tiny that they’re invisible. “You can’t see me, but I’m still here!” Water turning into vapor like this is called evaporation. Up, up, up they rise!',
  'High in the sky, the air is cold. Drizzle cools down and turns back into a teeny liquid droplet, clinging to a speck of dust. Millions and millions of droplets floating together make a cloud. That part is called condensation!',
  'Inside the cloud, the droplets bump into each other and join together, getting bigger and heavier. When they get too heavy to float, they fall. Pitter-patter! Rain! Water falling from the sky is called precipitation, and snow and hail count too.',
  'Over the mountains, the air is freezing. Drizzle turns into a snowflake with six delicate, pointy arms and floats gently down onto a snowy peak. Dream catches one on her tongue. Every snowflake grows in its own way.',
  'When spring comes, the snow melts. Drizzle trickles into a stream, then a bubbling river, splashing past frogs, fish and a thirsty deer. Some water soaks into the ground, and trees drink it up through their roots and breathe it out through their leaves.',
  'The river flows on and on, all the way to the sea. “Most of the water on our planet is in the oceans,” says Drizzle. “And it’s salty!” Lumi takes a curious sip. “Bleh! Saltier than crisps!”',
  'Then the sun warms the sea, and Drizzle rises up again into the sky. Round and round it goes, again and again. That’s the water cycle! The water on Earth is so old that dinosaurs drank some of the very same water we drink today.',
  'At last, Drizzle rains back down over the garden and lands right on the tip of Lumi’s nose. PLIP! “See you next time around!” giggles Drizzle, sliding off into the puddle to wait for the sun.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'After a rainy morning, {name}, Lumi the fox and Dream the bunny find a shiny puddle on the garden path. In it lives Drizzle, a cheeky little drop of water with a big grin and a lot of stories. “I’m off on a journey,” says Drizzle. “A really, really long one. I’ve done it millions of times. Want to come?”',
  'The sun comes out and shines down on the puddle. Drizzle gets warm, then warmer, and then floats right up into the air! {name} and friends float along beside Drizzle in a magic soap bubble, holding hands and laughing as the garden shrinks below.',
  'Now Drizzle has turned into water vapor, a gas made of bits so tiny that they’re completely invisible. “You can’t see me, but I’m still here!” Water turning into vapor when it warms up is called evaporation. Up, up, up they rise, past birds and treetops!',
  'High in the sky, the air is cold. Drizzle cools down and turns back into a teeny liquid droplet, clinging to a speck of dust. Millions and millions of droplets floating together make a cloud, white and puffy. This part is called condensation!',
  'Inside the cloud, the droplets jostle and bump into each other and join together, getting bigger and heavier. When they get too heavy to float, they fall. Pitter-patter! Rain! Water falling from the sky is called precipitation, and snow, sleet and hail count too.',
  'Over the mountains, the air is freezing. Drizzle turns into a snowflake with six delicate, pointy arms and floats gently down onto a snowy peak. Dream catches one on her tongue. Every snowflake grows its own way, so it’s very hard to find two exactly alike.',
  'When spring comes, the snow melts. Drizzle trickles into a stream, then a bubbling river, splashing past frogs, fish and a thirsty deer. Some water soaks deep into the ground, and trees drink it up through their roots and breathe it back out through their leaves.',
  'The river flows on and on, through towns and fields, all the way to the sea. “Most of the water on our planet is in the oceans,” says Drizzle. “And it’s salty!” Lumi takes a curious sip. “Bleh! Saltier than a whole bag of crisps!”',
  'Then the sun warms the sea, and Drizzle rises up again into the sky. Round and round it goes, again and again, without ever stopping. That’s the water cycle! The water on Earth is so old that dinosaurs drank some of the very same water we drink today.',
  'At last, Drizzle rains back down over the garden and lands right on the tip of Lumi’s nose. PLIP! “See you next time around!” giggles Drizzle, sliding off into the puddle to wait for the sun to come out again.',
];

export default {
  id: 'journey-of-a-raindrop',
  title: 'The Journey of a Raindrop',
  mood: 'daytime',
  genre: 'learn',
  blurb:
    'Drizzle, a cheeky drop of water, takes {name}, Lumi and Dream on the longest trip in the world: up into the clouds, down as rain and snow, along a river to the sea, and round again.',
  lesson:
    'True facts: the water cycle goes evaporation, condensation, precipitation and back again, and the water we drink is so old that dinosaurs drank it too.',
  artStyle:
    'Bright, flowing nature picture-book art in luminous watercolor with a sense of journey and scale: a shiny garden puddle with a cheeky smiling water drop, friends floating up in a magic soap bubble, wisps of invisible vapor drawn as faint sparkles, a puffy white cloud full of tiny droplet faces, rain falling, a six-armed snowflake on a mountain peak, a melting stream and winding river with frogs, fish and a deer, trees drinking through roots, a wide salty ocean, a ghostly friendly dinosaur sipping from an ancient lake, a drop landing on a fox’s nose. Fresh blues, sky whites, mountain lilacs and leafy greens. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Clear, joyful and accurate.',
  scenes: [
    'A garden puddle after rain; a cheeky smiling water drop; the child, Lumi the orange fox and Dream the white bunny peering in.',
    'The sun warming the puddle; Drizzle and the friends in a soap bubble floating up.',
    'Invisible vapor drawn as faint sparkles rising past birds and treetops.',
    'High in the cold sky: tiny droplets gathering into a puffy cloud.',
    'Droplets joining and falling as rain over fields.',
    'Drizzle as a six-armed snowflake landing on a snowy mountain; Dream catching a flake on her tongue.',
    'Snow melting into a stream and river; frogs, fish and a deer; tree roots drinking.',
    'A wide salty ocean; Lumi making a face after a sip.',
    'The sun lifting water from the sea; a friendly dinosaur drinking from an ancient lake.',
    'Rain over the garden; a drop landing PLIP on Lumi’s nose.',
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
      ask: 'What should {name} do inside the cloud: bounce on it, or count the tiny droplets?',
      options: [
        {
          icon: '☁️',
          label: 'Bounce on it',
          line: '{name} tries to bounce, but a cloud is just wet mist. Whoosh, right through!',
        },
        {
          icon: '💧',
          label: 'Count droplets',
          line: '{name} starts counting droplets: one, two, three… millions! Too many to count!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Which way should {name} follow Drizzle: down the river, or into the ground to a tree root?',
      options: [
        {
          icon: '🏞️',
          label: 'Down the river',
          line: '{name} rides the bubble down the river, splashing past rocks. Whee!',
        },
        {
          icon: '🌳',
          label: 'Into a tree root',
          line: '{name} peeks as a tree slurps up a sip through its roots, then follows the river.',
        },
      ],
    },
  ],
} satisfies StarterStory;
