import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, little Pebbin.',
  'Beaks full of fish!',
  'Flap, flap… plop!',
  'Too big a wave.',
  'One, two… gone!',
  'Oh, little one.',
  'Wait, says Tam.',
  '{name} sees quiet water.',
  'One breath. Two…',
  'Dive! Snap!',
  'One tiny fish!',
  'Fly home, little one.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is on an island in the sea. {name} meets Pebbin. She’s a puffin. That’s a black and white bird with a bright beak.',
  'The big puffins catch fish in the sea. Then they fly home with lots of fish in their beaks.',
  'Today Pebbin wants to catch her very first fish. She flaps her little wings. Flap, flap… plop! She lands in the water.',
  'Oh no! Here comes a big wave. It’s much too big for her! It rolls her over and over.',
  'She goes under the water and sees some fish. One, two, three… Flick! They swim away too fast!',
  'Pebbin sits on a rock. She’s wet and cold and tired. She didn’t catch any fish.',
  'Her big brother, Tam, sits next to her. “Some days the sea is too rough,” he says. “Wait and watch. It will be quiet again.”',
  '{name} looks at the sea. “Look, Pebbin! There’s quiet water behind that big rock. And there are little fish in it!”',
  'The next morning, the sea is still. Pebbin goes behind the big rock. She waits, and she breathes slowly. One… two… three…',
  'Now! Pebbin goes down under the water. She flaps her wings, and she swims so fast! Snap!',
  'She did it! She caught one tiny, shiny fish. It’s her very first one!',
  'Pebbin flies home with her fish. She’s so proud. Little by little, she learned how. You do that too, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On a windy island at the top of the sea, where grass grows on the cliffs, {name} meets Pebbin, a very small puffin with a brand-new beak.',
  'Every morning, the grown-up puffins fly home with their beaks full of silver fish, hanging down like shiny whiskers.',
  'Today, little one, you will catch your first fish. Pebbin flaps her short wings fast, fast, fast, and lands in the sea. Plop!',
  'But here comes a wave, much too big, rolling and grey. Up she goes, and over she tumbles, with salt in her eyes.',
  'She dives down. Pebbin counts everything, so she counts the fish: one, two, three, four… Flick, flick! Gone, like sparks.',
  'Oh, little one. Your feathers are soaked, your wings are tired, and your beak is empty. Pebbin sits on a rock and shivers.',
  'Her big brother, Tam, sits close beside her. “The sea has moods,” he says softly. (He once caught nine fish at once, and mentions it often.) “Wait. Watch.”',
  'And {name}, watching from the cliff, sees something small: behind the big rock, the water lies flat, and tiny silver fish flash.',
  'The next morning, the wind sleeps. The sea is as still as a mirror. Pebbin floats by the big rock and counts her slow breaths. One… two… three…',
  'Now! She dives, and under the water she flies, flapping her wings like she is flying through sky. Snap!',
  'One fish. One tiny, shining fish, the smallest fish in the sea. But it is hers. Her very first.',
  'Fly home, little one, proud and high over the waves. And you too, {name}: little by little, look how you grow.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On a windy island at the top of the sea, where grass grows on the cliffs and the wind sings all day, {name} meets Pebbin, a very small puffin with a brand-new orange beak.',
  'Every morning, the grown-up puffins fly home to their burrows with their beaks full of silver fish, lined up side by side and hanging down like shiny whiskers.',
  'Today, little one, you will catch your first fish. Pebbin flaps her short wings fast, fast, fast, the way all puffins do, and lands in the cold sea. Plop!',
  'But here comes a wave, much too big, rolling and grey and white on top. Up she goes, and over she tumbles, with salt in her eyes and water in her ears.',
  'She dives down into the green. Pebbin counts everything: pebbles, waves, clouds. So she counts the fish. One, two, three, four… Flick, flick! Gone, like sparks.',
  'Oh, little one. Your feathers are soaked, your wings are tired, and your beak is empty. Pebbin sits on a cold rock and shivers, and the gulls squabble overhead over somebody’s lost mitten.',
  'Her big brother, Tam, waddles over and sits close beside her. “The sea has moods,” he says. (Tam once caught nine fish at once, and he mentions it often.) “Some days it shouts. Wait. Watch.”',
  'And {name}, watching from the cliff, sees something small. Behind the big rock, out of the wind, the water lies flat, and tiny silver fish are flashing there.',
  'The next morning, the wind is asleep. The sea is as still as a mirror, and pink with sunrise. Pebbin floats by the big rock and counts her slow breaths. One… two… three… four…',
  'Now! She dives, and under the water she flies, flapping her wings as if the sea were sky. A flash of silver. She chases it. Snap!',
  'One fish. One tiny, shining fish, the smallest fish in the whole wide sea. But it is hers, all hers. Her very first. Tam bobs his head, proud.',
  'Fly home, little one, high over the waves, with your one bright fish. Tomorrow, maybe two. And you too, {name}: little by little, look how you grow.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On a windy island at the top of the sea, where grass grows on the cliffs and the wind sings all day long, {name} meets Pebbin, a very small puffin with a brand-new orange beak and black-and-white feathers.',
  'Every morning, the grown-up puffins fly home to their burrows with their beaks full of silver sand eels, lined up side by side and hanging down like shiny whiskers.',
  'Today, little one, you will catch your first fish. Pebbin flaps her short wings fast, fast, fast, the way all puffins do, like a little wind-up toy, and lands in the cold sea. Plop!',
  'But here comes a wave, much too big, rolling and grey and foamy white on top. Up she goes, and over she tumbles, with salt in her eyes and water in her ears.',
  'She dives down into the deep green. Now, Pebbin counts everything: pebbles, waves, clouds, her own toes. So she counts the fish. One, two, three, four… Flick, flick! They are gone, like sparks.',
  'Oh, little one. Your feathers are soaked, your wings are tired, and your beak is still empty. Pebbin sits on a cold rock and shivers, while the gulls squabble overhead about somebody’s lost red mitten.',
  'Her big brother, Tam, waddles over and sits close beside her, warm. “The sea has moods,” he says softly. (Tam once caught nine fish at once, and he mentions it quite often.) “Some days it shouts. So we wait. We watch.”',
  'And {name}, watching from the cliff path, sees something small. Behind the big rock, sheltered from the wind, the water lies flat and clear, and tiny silver fish are flashing there.',
  'The next morning, the wind is fast asleep. The sea is as still as a mirror and pink with sunrise. Pebbin floats beside the big rock and does what she does best. She counts. Slow breaths. One… two… three… four…',
  'Now! She dives, and under the water she flies, flapping her wings as if the sea were sky. Puffins really do swim this way. A flash of silver. She follows it. Snap!',
  'One fish. One tiny, shining fish, the smallest fish in the whole wide sea. But it is hers, all hers. Her very first. Tam bobs his head up and down, so proud.',
  'Fly home, little one, high over the waves, with your one bright fish. Tomorrow, maybe two. Someday, a whole beakful. And you too, {name}: little by little, look how you grow.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'On a windy island at the top of the sea, where soft grass grows on the cliffs and the wind sings all day long, {name} meets Pebbin, a very small puffin with a brand-new orange beak and a black-and-white coat like a tiny waiter.',
  'Every morning, the grown-up puffins fly home to their burrows with their beaks full of silver sand eels. Tiny spikes in their mouths hold the fish in place, lined up side by side like shiny whiskers.',
  'Today, little one, you will catch your first fish. Pebbin flaps her short wings fast, fast, fast, the way all puffins do, buzzing like a little wind-up toy, and lands in the cold, rocking sea. Plop!',
  'But here comes a wave, much too big, rolling and grey and foamy white on top like a mountain with snow. Up she goes, and over she tumbles, with salt in her eyes and water in her ears.',
  'She dives down into the swirling green. Now, Pebbin counts everything: pebbles, waves, clouds, her own orange toes. So, of course, she counts the fish. One, two, three, four, five… Flick, flick! They are gone, like sparks from a fire.',
  'Oh, little one. Your feathers are soaked, your wings are tired, and your beak is still empty. Pebbin sits on a cold, slippery rock and shivers, while the gulls squabble noisily overhead about somebody’s lost red mitten.',
  'Her big brother, Tam, waddles over and sits close beside her, warm and steady. “The sea has moods,” he says softly. (Tam once caught nine fish at once, and he mentions it quite often.) “Some days it shouts. So we wait, and we watch. It will be quiet soon.”',
  'And {name}, watching from the cliff path, sees something small. Behind the big rock, sheltered from the wind, the water lies flat and clear as glass, and tiny silver fish are flashing there, back and forth.',
  'The next morning, the wind is fast asleep. The sea is as still as a mirror and pink with sunrise. Pebbin paddles to the big rock and does what she does best. She counts. Not fish this time, but slow breaths. One… two… three… four… five… And waits.',
  'Now! She dives, and under the water she flies, flapping her wings as if the sea were sky. Puffins really do swim this way, flying underwater. A flash of silver ahead. She follows it, closer, closer. Snap!',
  'One fish. One tiny, shining fish, quite possibly the smallest fish in the whole wide sea. But it is hers, all hers. Her very first. Tam bobs his head up and down, so proud he nearly tips over.',
  'Fly home, little one, high over the glittering waves, with your one bright fish. Tomorrow, maybe two. Someday, a whole beakful. And you too, {name}: little by little, step by step, look how you grow.',
];

export default {
  id: 'little-puffins-first-fish',
  title: 'Little Puffin’s First Fish',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'tender-lyrical',
  touches: ['slow-down', 'you-can-be'],
  blurb:
    'On a windy island, little puffin Pebbin tries to catch her very first fish. With her big brother’s patience and {name}’s sharp eyes, she learns to wait for the quiet sea.',
  lesson: 'Waiting and watching are part of trying, and every big skill starts tiny.',
  artStyle:
    'Airy, wind-swept watercolor with soft ink lines and lots of white paper sky, like a sketchbook painted on a cliff top: grassy cliffs dotted with sea pinks and round burrow doorways, grey-green rolling waves with white foam, a big dark rock with a flat, glassy pool of water behind it, a pink-and-gold sunrise sea. Pebbin is a very small, round puffin with a bright orange beak, orange feet, a white face and a black back; her brother Tam is a little bigger and steadier, with a bolder striped beak. Silver sand eels glint like threads of light. Palette of sea grey, cliff green, foam white, sunrise pink and puffin orange; tender, quiet and full of wind.',
  scenes: [
    '{name} on the cliff path meeting small Pebbin at her burrow.',
    'Grown-up puffins flying home with beaks full of silver fish.',
    'Pebbin flapping hard and plopping into the sea.',
    'A big grey wave tumbling Pebbin over.',
    'Silver fish flicking away from Pebbin underwater.',
    'Soaked Pebbin shivering on a rock, gulls above.',
    'Tam sitting close beside Pebbin, looking at the sea.',
    '{name} pointing to the flat, quiet water behind the big rock.',
    'A still pink sunrise sea; Pebbin floating and waiting.',
    'Pebbin flying underwater after a flash of silver.',
    'Pebbin with one tiny fish in her beak; Tam proud.',
    'Pebbin flying home over the waves as {name} waves.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'How should {name} say hello to Pebbin: flap like a puffin, or a big wave?',
      options: [
        {
          icon: '🐦',
          label: 'Flap like a puffin',
          line: '{name} flaps elbows like puffin wings. Pebbin flaps back.',
        },
        {
          icon: '👋',
          label: 'A big wave',
          line: '{name} waves a big slow wave. Pebbin bobs her head.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} call to Pebbin: “Take a breath!” or “Try again tomorrow!”?',
      options: [
        {
          icon: '🌬️',
          label: 'Take a breath',
          line: '“Take a big breath, Pebbin!” calls {name}.',
        },
        {
          icon: '🌅',
          label: 'Try again tomorrow',
          line: '“You can try again tomorrow, Pebbin!” calls {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
