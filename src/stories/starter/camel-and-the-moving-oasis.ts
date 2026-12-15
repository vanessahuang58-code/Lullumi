import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Ride, camel, ride!',
  'No water!',
  'There it is!',
  'Whoosh! It moves!',
  'Up and down dunes.',
  'Splish! Slosh!',
  'Chase, chase!',
  '{name} sees a cloud.',
  'Too hot!',
  'A shady roof.',
  'Slurp, slurp.',
  'Shh. Don’t say “sun”!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} rides Kamal the camel to the oasis.',
  'But the oasis is gone! Only sand.',
  'Far away, they see palm trees shimmer.',
  'They ride there. Whoosh! It slides away!',
  'They chase it up and down the dunes.',
  'The pond sloshes. The palm trees wobble.',
  'It zooms past a line of thirsty camels!',
  '{name} sees it always stays under a cloud.',
  'The oasis is hiding from the hot sun!',
  'They build a shady roof. It slides in!',
  'Everyone has a long, cool drink.',
  'But say “sun,” and it still scoots away!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the hot desert, {name}, Lumi and Dream ride Kamal the camel to the oasis for a drink.',
  'But when they reach the spot on the map, the oasis is gone. There’s only sand!',
  'Then, far away, they see it shimmer: palm trees and a cool blue pond!',
  'They ride over. But whoosh! The whole oasis slides away across the sand like a sled!',
  'They chase it up and down the dunes. Kamal slides down on his tummy. Sand gets everywhere!',
  'The oasis zips about. The pond sloshes. The palm trees wobble. A frog holds on tight!',
  'It zooms right past a long line of thirsty camels. Now everybody is chasing it!',
  'Then {name} looks up. There is one little cloud, and the oasis always stays in its shadow.',
  '“The oasis isn’t running away,” says {name}. “It’s hiding from the hot sun!”',
  'So they build a big shady roof over a sandy dip. The oasis slides in happily and stays.',
  'Everyone has a long, cool drink. Kamal slurps and slurps and slurps.',
  'Now the oasis stays put. But if anybody says the word “sun,” it still scoots a little!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In the hot, sandy desert, {name}, Lumi the fox and Dream the bunny ride on Kamal the camel’s bumpy back, on their way to the oasis for a long, cool drink.',
  'But when they reach the spot marked on the map, the oasis is gone! There are no palm trees and no pond. There’s nothing but hot, golden sand.',
  'Then Lumi points. Far away across the dunes, something is shimmering: tall palm trees and a cool, blue pond. “There it is!” they cheer.',
  'They ride over as fast as Kamal can go. But just as they get close, whoosh! The whole oasis slides away across the sand, like a sled on snow!',
  'So they chase it, up and down the dunes. Kamal slides down one dune on his tummy, and they all tumble off. There’s sand in their ears and sand in their toes!',
  'The oasis zips this way and that. The pond sloshes from side to side. The palm trees wobble. And a little green frog holds on to a palm leaf for dear life!',
  'It zooms right past a long line of camels carrying rugs and pots. “Water!” they shout, and now the whole camel train is chasing the oasis too!',
  'Then {name} stops and looks up. In the big blue sky, there is just one little cloud. And {name} notices that the oasis always stays right in its shadow.',
  '“The oasis isn’t running away from us,” says {name}. “It’s hiding from the hot sun! It’s following the shade of that cloud so it doesn’t dry up!”',
  'So everyone works together to build a big shady roof over a dip in the sand. The cloud floats away, and the oasis slides in under the shade with a happy sigh, and stays.',
  'At last, everyone has a long, cool drink. The camels slurp. The frog swims. Kamal drinks and drinks and drinks, until his humps wobble.',
  'Now the oasis stays put, nice and shady. But if anybody says the word “sun,” it still scoots a little bit sideways, just to be safe.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In the hot, sandy desert, under a blazing sky, {name}, Lumi the fox and Dream the bunny ride on Kamal the camel’s bumpy back, on their way to the oasis for a long, cool drink of water.',
  'But when they reach the spot marked with an X on the map, the oasis is gone! There are no palm trees, no pond and no shade. There’s nothing but hot, golden sand in every direction.',
  'Then Lumi points. Far away across the dunes, something is shimmering in the heat: tall palm trees and a cool, sparkling blue pond. “There it is!” they cheer.',
  'They ride over as fast as Kamal’s long legs can go. But just as they get close, whoosh! The whole oasis slides away across the sand, palm trees and all, like a sled on snow!',
  'So they chase it, up and down the rolling dunes. Kamal slides down one dune on his tummy, and they all tumble off in a heap. There’s sand in their ears and sand between their toes!',
  'The oasis zips this way and that across the desert. The pond sloshes from side to side. The palm trees wobble. And a little green frog clings to a palm leaf for dear life!',
  'It zooms right past a long line of camels carrying rugs and pots and bags of spices. “Water!” they shout, and now the whole camel train is galloping after the oasis too!',
  'Then {name} stops and looks up. In the big, empty blue sky, there is just one little white cloud. And {name} notices that the oasis always stays right inside its shadow.',
  '“The oasis isn’t running away from us,” says {name}. “It’s hiding from the hot sun! It’s following the shade of that cloud so that its pond doesn’t dry up!”',
  'So everyone works together, camels and all, to build a big shady roof over a dip in the sand. The little cloud floats away, and the oasis slides in under the shade with a happy sigh, and stays.',
  'At last, everyone has a long, cool drink of water. The camels slurp. The frog swims happy laps. And Kamal drinks and drinks and drinks, until both his humps wobble.',
  'Now the oasis stays right where it is, nice and shady. But if anybody says the word “sun,” it still scoots a little bit sideways, just to be on the safe side.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In the hot, sandy desert, under a blazing, cloudless sky, {name}, Lumi the fox and Dream the bunny sway along on Kamal the camel’s bumpy back, on their way to the oasis for a long, cool drink of water and a rest in the shade.',
  'But when they reach the spot marked with a big X on the map, the oasis is gone! There are no palm trees, no pond and no shade at all. There’s nothing but hot, golden sand stretching away in every direction, shimmering in the heat.',
  'Then Lumi points with a paw. Far away across the dunes, something is shimmering: tall, feathery palm trees and a cool, sparkling blue pond. “There it is!” they all cheer, and Kamal’s ears perk right up.',
  'They ride over as fast as Kamal’s long, knobbly legs can carry them. But just as they get close enough to smell the water, whoosh! The whole oasis slides away across the sand, palm trees and all, like a sled on snow!',
  'So they chase it, up and down and up and down the rolling dunes. Kamal slides down one dune on his tummy, and they all tumble off in a giggling heap. There’s sand in their ears, sand in their fur and sand between their toes!',
  'The oasis zips this way and that across the desert like a runaway carpet. The pond sloshes from side to side. The palm trees wobble and sway. And one little green frog clings to a palm leaf for dear life, eyes wide.',
  'It zooms right past a long line of camels carrying rugs and pots and bags of spices to market. “Water!” they bellow, and now the whole camel train is galloping after the oasis too, in a great, dusty, bumpy race!',
  'Then {name} stops and looks up, shading both eyes. In the big, empty blue sky, there is just one little white cloud, drifting along. And {name} notices that the oasis always stays exactly inside its small, round shadow.',
  '“The oasis isn’t running away from us at all,” says {name}. “It’s hiding from the hot sun! It’s following the shade of that cloud, so that its pond doesn’t dry up in the heat!”',
  'So everyone works together, camels and all, to build a big, shady roof over a dip in the sand. The little cloud floats off on its way, and the oasis slides in under the cool shade with a long, happy sigh, and stays.',
  'At last, everyone has a long, cool drink of water. The camels slurp noisily. The frog swims happy laps around the pond. And Kamal drinks and drinks and drinks, until both his humps are wobbling like jelly.',
  'Now the oasis stays right where it is, nice and shady and cool, and travelers come from far and wide. But if anybody says the word “sun” too loudly, it still scoots a little bit sideways, just to be on the safe side.',
];

export default {
  id: 'camel-and-the-moving-oasis',
  title: 'The Camel and the Moving Oasis',
  mood: 'daytime',
  genre: 'adventure',
  blurb:
    'You ride Kamal the camel across the hot desert to the oasis for a drink, but it isn’t there! Then you spot it far away, shimmering. You ride closer, and WHOOSH, the whole oasis slides away!',
  lesson: 'Look at the bigger picture. Sometimes the clue is right above your head.',
  artStyle:
    'Sunny, comic desert adventure picture-book art in warm watercolor with exaggerated motion: rolling golden dunes under a huge blue sky, a lanky, goofy camel named Kamal with knobbly legs, an oasis of palm trees and a blue pond sliding across the sand like a sled, a little green frog clinging to a palm leaf, a camel caravan carrying rugs and spice bags galloping in a dusty race, one small white cloud casting a round shadow, a shady roof of palm leaves and cloth over a sandy dip. Golden sand, turquoise water, palm green and bright sky blue. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Hot, bouncy and funny.',
  scenes: [
    'The child, Lumi the orange fox and Dream the white bunny riding Kamal the camel across golden dunes.',
    'An X on the map, and only empty sand where the oasis should be.',
    'Lumi pointing at a shimmering oasis far away across the dunes.',
    'The oasis sliding away across the sand like a sled just as they arrive.',
    'Kamal sliding down a dune on his tummy; the friends tumbling off, covered in sand.',
    'The oasis zipping about, pond sloshing, palm trees wobbling, a frog clinging on.',
    'A camel caravan with rugs and spice bags galloping after the oasis.',
    'The child looking up at one small cloud whose shadow sits right on the oasis.',
    'The child explaining, pointing from the cloud to the oasis.',
    'Everyone building a shady roof over a sandy dip; the oasis sliding in.',
    'Camels slurping, the frog swimming, Kamal drinking until his humps wobble.',
    'The settled oasis under its shady roof, scooting sideways at the word “sun.”',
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
      ask: 'How should {name} tell Kamal to go faster: “Giddy-up!” or a big camel cheer, “Humpity-hump!”?',
      options: [
        {
          icon: '🐪',
          label: '“Giddy-up!”',
          line: '“Giddy-up, Kamal!” calls {name}. Kamal lifts his knobbly knees and trots.',
        },
        {
          icon: '🎉',
          label: '“Humpity-hump!”',
          line: '“Humpity-hump!” cheers {name}. Kamal laughs a camel laugh and gallops.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} use for the shady roof: big palm leaves, or Kamal’s colorful blankets?',
      options: [
        {
          icon: '🌴',
          label: 'Palm leaves',
          line: '“Let’s use big palm leaves!” says {name}, and everyone gathers armfuls.',
        },
        {
          icon: '🧶',
          label: 'Colorful blankets',
          line: '“Let’s use Kamal’s colorful blankets!” says {name}, and they spread them wide.',
        },
      ],
    },
  ],
} satisfies StarterStory;
