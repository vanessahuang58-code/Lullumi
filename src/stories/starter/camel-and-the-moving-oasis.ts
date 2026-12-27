import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Ride, camel, ride!',
  'One drop left. Drip.',
  'No water!',
  'There it is!',
  'Whoosh! It moves!',
  'Shh. Tiptoe, Kamal.',
  'Up and down dunes.',
  'Splish! Slosh!',
  '“Help!” says a frog.',
  'Chase, chase!',
  'Spice! Ah-ah-ACHOO!',
  '{name} sees a cloud.',
  'Cloud stops. Oasis stops!',
  'Too hot!',
  'A shady roof.',
  'Yummy dates! Thank you!',
  'Slurp, slurp.',
  'Shh. Don’t say “sun”!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, Lumi and Dream ride Kamal the camel in the hot desert. They are going to an oasis. That is a place with water and trees.',
  '{name} drinks the last drop of water. Now the bottle is empty. “Not far now,” says Kamal.',
  'They get to the right place. But the oasis is gone! There is only sand.',
  'Then they look far away. They can see palm trees and blue water. There it is! The oasis has moved!',
  'They ride over to it. Whoosh! The whole oasis slides away across the sand, like a sled!',
  'Maybe they can sneak up on it. Kamal tiptoes. Flop, flop! But his feet are big, and the oasis hears him. Whoosh!',
  'They chase the oasis up the sand hills and down the sand hills. It is too fast!',
  'The oasis zooms this way and that way. Its water splashes. Its palm trees wobble.',
  'A frog is riding in the water. “Help!” shouts the frog. “It only does this when it’s hot! It never does this at night!”',
  'The oasis zooms past a long line of thirsty camels. Now they all chase it too!',
  'A bag of spice falls and pops open. The spice gets in every nose. Ah… ah… ACHOO! All the camels sneeze.',
  '{name} looks up. There is one little cloud in the sky. The oasis is always in the shade under it.',
  'The cloud moves, and the oasis moves. The cloud stops, and the oasis stops. It is following the cloud!',
  '“The oasis is too hot!” says {name}. “It moves to stay in the shade. It is hiding from the sun!”',
  'So they build a big roof to make lots of shade. The oasis slides under it. Ahh! Now it doesn’t have to move.',
  'The happy oasis says thank you. A palm tree bends down and drops sweet dates for everyone. Plop, plop!',
  'Now the water stays still, so everyone can have a long, cool drink. Slurp!',
  'The oasis likes its new home. But if you say the word “sun,” it still scoots a little!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the hot desert, {name}, Lumi and Dream ride Kamal the camel to the oasis for a drink. An oasis is a place in the desert with water and trees.',
  '{name} opens the water bottle. That was the last drop! “Not far now,” says Kamal. “You said that an hour ago,” says Lumi.',
  'But when they reach the spot on the map, the oasis is gone. There’s only sand! Where did it go?',
  'Then, far away, they see it shimmer: palm trees and a cool blue pond! The oasis has moved!',
  'They ride over. But whoosh! The whole oasis slides away across the sand like a sled!',
  'The oasis must have ears! “Let’s tiptoe,” whispers {name}. Kamal tiptoes. Flop, flop, flop. Whoosh! The oasis hears him and slides away again.',
  'They chase it up and down the dunes. Kamal slides down on his tummy. Sand gets everywhere!',
  'The oasis zips about. The pond sloshes. The palm trees wobble. A frog holds on tight!',
  '“Help!” shouts the frog. “It never does this at night! It only does this when it’s hot!” That’s a clue. {name} thinks hard.',
  'It zooms right past a long line of thirsty camels. Now everybody is chasing it!',
  'A bag of spice bursts open. Poof! “Ah… ah… ACHOO!” Forty camels sneeze all at once.',
  'Then {name} looks up. There is one little cloud, and the oasis always stays in its shadow.',
  '{name} watches. The cloud goes left. The oasis goes left. The cloud stops. The oasis stops! It’s following the cloud!',
  '“The oasis isn’t running away,” says {name}. “It’s hiding from the hot sun!” That’s why it keeps moving to stay in the shade.”',
  'So they build a big shady roof over a sandy dip. The oasis slides in happily and stays. Now it has all the shade it needs.',
  'The oasis is so happy. A palm tree bends down. Plop, plop, plop! Sweet, sticky dates for everyone!',
  'Everyone has a long, cool drink. Kamal slurps and slurps and slurps. The water stays perfectly still.',
  'Now the oasis stays put. But if anybody says the word “sun,” it still scoots a little!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In the hot, sandy desert, {name}, Lumi the fox and Dream the bunny ride on Kamal the camel’s bumpy back, on their way to the oasis for a long, cool drink.',
  '{name} opens the water bottle. Drip. That was the last drop! “Not far now,” says Kamal. “You said that an hour ago,” says Lumi.',
  'But when they reach the spot marked on the map, the oasis is gone! There are no palm trees and no pond. There’s nothing but hot, golden sand.',
  'Then Lumi points. Far away across the dunes, something is shimmering: tall palm trees and a cool, blue pond. “There it is!” they cheer.',
  'They ride over as fast as Kamal can go. But just as they get close, whoosh! The whole oasis slides away across the sand, like a sled on snow!',
  '“Let’s tiptoe,” whispers {name}. Kamal tiptoes. Flop, flop, flop. Camels have very big feet. Whoosh! The oasis hears him and slides away again.',
  'So they chase it, up and down the dunes. Kamal slides down one dune on his tummy, and they all tumble off. There’s sand in their ears and sand in their toes!',
  'The oasis zips this way and that. The pond sloshes from side to side. The palm trees wobble. And a little green frog holds on to a palm leaf for dear life!',
  '“Help!” shouts the frog. “It never does this at night!” “Only in the daytime?” calls {name}. “Only when it’s hot!” shouts the frog. Hmm! {name} thinks about that.',
  'It zooms right past a long line of camels carrying rugs and pots. “Water!” they shout, and now the whole camel train is chasing the oasis too!',
  'A bag of spice bursts open. Poof! The whole desert turns orange. “Ah… ah… ACHOO!” Forty camels sneeze all at once.',
  'Then {name} stops and looks up. In the big blue sky, there is just one little cloud. And {name} notices that the oasis always stays right in its shadow.',
  '{name} watches. The cloud goes left. The oasis goes left. The cloud goes right. The oasis goes right. The cloud stops. The oasis stops!',
  '“The oasis isn’t running away from us,” says {name}. “It’s hiding from the hot sun! It’s following the shade of that cloud so it doesn’t dry up!”',
  'So everyone works together to build a big shady roof over a dip in the sand. The cloud floats away, and the oasis slides in under the shade with a happy sigh, and stays.',
  'The oasis is so happy. A palm tree bends down and shakes itself. Plop, plop, plop! Sweet, sticky dates for everyone!',
  'At last, everyone has a long, cool drink. The camels slurp. The frog swims. Kamal drinks and drinks and drinks, until his hump wobbles.',
  'Now the oasis stays put, nice and shady. But if anybody says the word “sun,” it still scoots a little bit sideways, just to be safe.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In the hot, sandy desert, under a blazing sky, {name}, Lumi the fox and Dream the bunny ride on Kamal the camel’s bumpy back, on their way to the oasis for a long, cool drink of water.',
  '{name} tips up the water bottle. Drip. That was the last drop. “Not far now,” says Kamal cheerfully. “You said that at the last dune,” says Lumi. Dream makes a small patch of shade with one ear.',
  'But when they reach the spot marked with an X on the map, the oasis is gone! There are no palm trees, no pond and no shade. There’s nothing but hot, golden sand in every direction.',
  'Then Lumi points. Far away across the dunes, something is shimmering in the heat: tall palm trees and a cool, sparkling blue pond. “There it is!” they cheer.',
  'They ride over as fast as Kamal’s long legs can go. But just as they get close, whoosh! The whole oasis slides away across the sand, palm trees and all, like a sled on snow!',
  '“Let’s sneak up,” whispers {name}. So Kamal tiptoes, with his tongue out to help. Flop. Flop. Flop. They’re so close! Then his tummy goes GLOOOP. Whoosh! Off goes the oasis again.',
  'So they chase it, up and down the rolling dunes. Kamal slides down one dune on his tummy, and they all tumble off in a heap. There’s sand in their ears and sand between their toes!',
  'The oasis zips this way and that across the desert. The pond sloshes from side to side. The palm trees wobble. And a little green frog clings to a palm leaf for dear life!',
  '“HELP!” shouts the frog as it whizzes by. “Why is it doing that?” shouts {name}. “I don’t knooow! It’s fine at NIGHT!” Whizz! {name} thinks about that. Fine at night, but not in the day. Hmm.',
  'It zooms right past a long line of camels carrying rugs and pots and bags of spices. “Water!” they shout, and now the whole camel train is galloping after the oasis too!',
  'Then a big bag of spice goes POOF! Everything turns orange, and nobody can see a thing. “Ah…” says Kamal. “Ah…” say all the camels. “ACHOOOO!” It’s the biggest sneeze the desert has ever heard.',
  'Then {name} stops and looks up. In the big, empty blue sky, there is just one little white cloud. And {name} notices that the oasis always stays right inside its shadow.',
  '“Stop chasing,” says {name}. “Just watch.” They all sit down on the sand. The little cloud drifts left, and the oasis slides left. The cloud drifts right, and the oasis slides right. The cloud stops. The oasis stops, too.',
  '“The oasis isn’t running away from us,” says {name}. “It’s hiding from the hot sun! It’s following the shade of that cloud so that its pond doesn’t dry up!”',
  'So everyone works together, camels and all, to build a big shady roof over a dip in the sand. The little cloud floats away, and the oasis slides in under the shade with a happy sigh, and stays.',
  'The oasis wriggles a little, the way you do in a comfy bed. Then the tallest palm tree bends all the way down to {name}, with a big bunch of golden dates. “I think it’s saying thank you,” says Dream.',
  'At last, everyone has a long, cool drink of water. The camels slurp. The frog swims happy laps. And Kamal drinks and drinks and drinks, until his hump wobbles.',
  'Now the oasis stays right where it is, nice and shady. But if anybody says the word “sun,” it still scoots a little bit sideways, just to be on the safe side.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In the hot, sandy desert, under a blazing, cloudless sky, {name}, Lumi the fox and Dream the bunny sway along on Kamal the camel’s bumpy back, on their way to the oasis for a long, cool drink of water and a rest in the shade.',
  '{name} tips up the water bottle. Drip. That was the last drop. “Not far now,” says Kamal cheerfully. “You said that at the last dune,” says Lumi. Dream makes a small patch of shade with one ear, and shares it with everybody.',
  'But when they reach the spot marked with a big X on the map, the oasis is gone! There are no palm trees, no pond and no shade at all. There’s nothing but hot, golden sand stretching away in every direction, shimmering in the heat.',
  'Then Lumi points with a paw. Far away across the dunes, something is shimmering: tall, feathery palm trees and a cool, sparkling blue pond. “There it is!” they all cheer, and Kamal’s ears perk right up.',
  'They ride over as fast as Kamal’s long, knobbly legs can carry them. But just as they get close enough to smell the water, whoosh! The whole oasis slides away across the sand, palm trees and all, like a sled on snow!',
  '“Let’s sneak up,” whispers {name}. So Kamal tiptoes, with his tongue out to help. Flop. Flop. Flop. They’re so close! Then his tummy goes GLOOOP, like a bathtub emptying. Whoosh! Off goes the oasis again.',
  'So they chase it, up and down and up and down the rolling dunes. Kamal slides down one dune on his tummy, and they all tumble off in a giggling heap. There’s sand in their ears, sand in their fur and sand between their toes!',
  'The oasis zips this way and that across the desert like a runaway carpet. The pond sloshes from side to side. The palm trees wobble and sway. And one little green frog clings to a palm leaf for dear life, eyes wide.',
  '“HELP!” shouts the frog as it whizzes by. “Why is it doing that?” shouts {name}. “I don’t knooow! It’s fine at NIGHT!” Whizz! “I only came here for the QUIET!” {name} thinks about that. Fine at night, but not in the day. Hmm.',
  'It zooms right past a long line of camels carrying rugs and pots and bags of spices to market. “Water!” they bellow, and now the whole camel train is galloping after the oasis too, in a great, dusty, bumpy race!',
  'Then a big bag of spice goes POOF! Everything turns orange, and nobody can see a thing. “Ah…” says Kamal. “Ah…” say all the camels. “ACHOOOO!” It’s the biggest sneeze the desert has ever heard, and when the dust settles, Dream is orange.',
  'Then {name} stops and looks up, shading both eyes. In the big, empty blue sky, there is just one little white cloud, drifting along. And {name} notices that the oasis always stays exactly inside its small, round shadow.',
  '“Stop chasing,” says {name}. “Just watch.” They all sit down on the sand. The little cloud drifts left, and the oasis slides left. The cloud drifts right, and the oasis slides right. The cloud stops. The oasis stops, too, with a small, tired sigh.',
  '“The oasis isn’t running away from us at all,” says {name}. “It’s hiding from the hot sun! It’s following the shade of that cloud, so that its pond doesn’t dry up in the heat!”',
  'So everyone works together, camels and all, to build a big, shady roof over a dip in the sand. The little cloud floats off on its way, and the oasis slides in under the cool shade with a long, happy sigh, and stays.',
  'The oasis wriggles a little, the way you do in a comfy bed. Then the tallest palm tree bends all the way down to {name}, with a big bunch of golden dates. “I think it’s saying thank you,” says Dream. There are enough for every single camel.',
  'At last, everyone has a long, cool drink of water. The camels slurp noisily. The frog swims happy laps around the pond. And Kamal drinks and drinks and drinks, until his hump is wobbling like jelly.',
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
    'Kamal looking back over his shoulder at his riders; the child shaking the last drop out of a water bottle, a single drop falling; the sun huge above.',
    'An X on the map, and only empty sand where the oasis should be.',
    'Lumi pointing at a shimmering oasis far away across the dunes.',
    'The oasis sliding away across the sand like a sled just as they arrive.',
    'Kamal tiptoeing across the sand on his big flat feet with his tongue out in concentration, the child, Lumi and Dream on his back with fingers and paws to their lips; the oasis edging away.',
    'Kamal sliding down a dune on his tummy; the friends tumbling off, covered in sand.',
    'The oasis zipping about, pond sloshing, palm trees wobbling, a frog clinging on.',
    'The little green frog on the palm leaf cupping its mouth to shout; motion lines, the child leaning off Kamal’s neck to hear; the noon sun straight overhead.',
    'A camel caravan with rugs and spice bags galloping after the oasis.',
    'The caravan race in a big orange cloud of spice; camels, riders, the child, Lumi and Dream all sneezing at once, rugs unrolling across the sand.',
    'The child looking up at one small cloud whose shadow sits right on the oasis.',
    'The child lying on the sand looking up, one arm pointing at the cloud, the other at the oasis; a simple scene showing the cloud and the oasis both drifting left together.',
    'The child explaining, pointing from the cloud to the oasis.',
    'Everyone building a shady roof over a sandy dip; the oasis sliding in.',
    'The oasis settled under the new roof, one palm tree bending down to offer a bunch of golden dates to the child; camels in a polite line, the frog on a lily pad at last.',
    'Camels slurping, the frog swimming, Kamal drinking until his hump wobbles.',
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
      afterPage: 4,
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
      afterPage: 14,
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
