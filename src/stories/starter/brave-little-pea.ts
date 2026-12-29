import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Tiny pea. Brave-ish.',
  'Out there: garden!',
  'Squish! One, two…',
  'Wobble! Gravy!',
  'Fork! Gulp.',
  'Stand still. Count!',
  'So high! Wobble.',
  'Hi, {name}!',
  'Garden, please!',
  'Dig, pat, drip.',
  'Count… pop! Green!',
  'Big brave pea!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I am a pea. I’m the smallest pea on {name}’s plate. Am I brave? A little bit. When I’m scared, I count.',
  'I can see the garden out the window. It’s green and sunny. I want to go there!',
  'First, I have to climb over the mashed potatoes. It’s like a mountain! Squish! I count my steps. One, two… Next, I see the gravy. It’s like a river!',
  'I go across the gravy. Wobble, wobble. Don’t fall in! Wobble, wobble. I did it!',
  'Next, I have to get past the fork. Oh no! The fork comes down! It wants to pick me up!',
  'I stand very, very still. I count. One, two, three… The fork picks up some potato instead. Phew!',
  'Now I’m at the edge of the plate. It’s so high up! I’m scared.',
  'Then a hand comes down. It’s {name}! “Hello, little pea. Where are you going?”',
  'I can’t talk. So I roll to the window and point at the garden.',
  '{name} knows what I want! {name} takes me outside, digs a little hole and puts me in it.',
  'It’s dark under the dirt. So I count the days. Then, pop! I start to grow! A little green leaf comes up!',
  'Now I’m a big, tall pea plant. I was small and scared, and I did it anyway. That’s brave!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am a pea. The smallest pea on {name}’s plate. Good at rolling. Brave? Mostly. Brave-ish. When I’m scared, I count.',
  'Behind me: Mashed Potato Mountain. Through the window: the garden, green and sunny. That’s where I want to go.',
  'Part one of my great escape: climb Mashed Potato Mountain. Squish! One step, two steps, forty-four steps. Keep going, pea.',
  'Part two: cross the Gravy River. Brown, warm and slow. Wobble, wobble, wobble, all the way across. Brave-ish. Very-ish.',
  'Part three: the Fork Forest. Tall silver trees. Then, swoosh! One tree swoops down from the sky. Gulp.',
  'I am small, but I am clever. I stand still and count to a hundred, round and green, like a crumb of parsley.',
  'The fork scoops up potato instead. Phew! Then I reach the edge of the plate. It is SO high. My knees wobble.',
  'I don’t have knees. They wobble anyway. Then a hand reaches down. It’s {name}! “Hello, little pea. Where are you going?”',
  'I can’t shout. Peas are quiet. So I roll to the window and point with my whole self at the garden.',
  '{name} understands. {name} carries me outside on a spoon, digs a pea-sized hole, tucks me in and gives me a drink.',
  'Waiting in the dark is the bravest part. So I count. Days, not steps. On day nine, pop! A green curl! Up, up, up!',
  'Now I’m a whole pea plant, taller than Mashed Potato Mountain. I tell my little peas: be brave. Mostly. And count.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am a pea. The smallest pea on {name}’s plate at Grandpa Osei’s Sunday dinner. I am very good at rolling. Brave? Mostly. Brave-ish. And when I’m scared, I count things.',
  'Behind me: Mashed Potato Mountain. In front: the edge of the plate. And through the window: the garden, green and sunny. That’s where I want to go.',
  'Part one of my great escape: climb Mashed Potato Mountain. It is very squishy. One step, two steps, three… forty-four steps to the buttery top. Keep going, pea.',
  'Part two: cross the Gravy River. Brown, warm and very slow. Wobble, wobble, wobble, all the way across. A drop of gravy lands on my head. I am brave-ish. Very-ish.',
  'Part three: the Fork Forest. Four tall silver trees on every fork. I count them. Twelve. Then, swoosh! One whole forest swoops down from the sky, right toward me. Gulp.',
  'I am scared, so I count. And counting makes me stand very, very still. One, two, three… all the way to a hundred. Round and green and still, I look just like a crumb of parsley.',
  'Nobody looks twice at parsley. The fork scoops up potato instead. Phew! Then I reach the edge of the plate. I look down at the tablecloth. It is SO high. My knees wobble.',
  'I don’t have knees. They wobble anyway. Then a big hand reaches down, slowly and gently. It’s {name}! “Hello, little pea,” says {name}. “Where are you going?”',
  'I can’t shout. Peas have very small voices. So I roll to the edge, toward the window, and point at the garden with my whole round self. That’s how peas point.',
  '{name} understands. {name} carries me outside on a spoon, like a boat. In the soft soil, {name} digs a hole the size of me, tucks me in and gives me a drink.',
  'Waiting in the dark is the bravest part of all. So I count. Not steps. Days. One day. Five days. On day nine, pop! One green curl pokes out. Then I climb a stick, up, up, up!',
  'Now I am a whole pea plant, taller than Mashed Potato Mountain, with pods full of little peas. Every night I tell them, “Be brave. Mostly. And when you’re scared, count.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am a pea. The smallest pea on {name}’s plate at Grandpa Osei’s Sunday dinner. I am very good at rolling and very bad at sitting still. Brave? Mostly. Brave-ish. And when I’m scared, I count things.',
  'Behind me: Mashed Potato Mountain. In front: the edge of the plate. And through the window, far away: the garden, green and sunny and full of sky. That’s where I want to go.',
  'Part one of my great escape: climb Mashed Potato Mountain. It is very squishy, and I sink right to my middle. One step, two steps, three… forty-four steps to the buttery top. Keep going, pea.',
  'Part two: cross the Gravy River. Brown, warm and very slow, with a carrot coin bobbing past. Wobble, wobble, wobble, all the way across. A drop of gravy lands on my head. I am brave-ish. Very-ish.',
  'Part three: the Fork Forest. Four tall silver trees on every fork, shining in the lamplight. I count them. Twelve. Then, swoosh! One whole forest swoops down from the sky, straight toward me. Gulp.',
  'I am scared, so I count. And here is a funny thing: counting makes me stand very, very still. One, two, three… all the way to a hundred. Round and green and still, I look just like a crumb of parsley.',
  'And nobody ever looks twice at parsley. The fork scoops up potato instead. Phew! Then I reach the edge of the plate. I peek down at the tablecloth, far below. It is SO high. My knees wobble.',
  'I don’t have knees. They wobble anyway. Then a big hand reaches down, slowly and gently, the way you’d pick up a ladybug. It’s {name}! “Hello, little pea,” says {name}. “Where are you going?”',
  'I can’t shout. Peas have very small voices, smaller than a sneeze. So I roll to the edge, toward the window, and point at the garden with my whole round self. That’s how peas point.',
  '{name} understands. {name} carries me outside on a spoon, like a little boat. In the soft brown soil, {name} digs a hole exactly the size of me, tucks me in and gives me a cool drink.',
  'Waiting in the dark is the bravest part of all. So I count. Not steps this time. Days. One day. Three days. Seven days, very dark. On day nine, pop! One green curl pokes out. Then I climb a stick, up, up, up!',
  'Now I am a whole pea plant, taller than Mashed Potato Mountain, with pods full of little peas. Every night I tell them, “Be brave. Mostly. And when you’re scared, count something. It helps.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'I am a pea. The smallest pea on {name}’s plate at Grandpa Osei’s Sunday dinner. I am very good at rolling and very bad at sitting still. Brave? Mostly. On a good day. And when I’m scared, I count things. Anything. Everything.',
  'Behind me: Mashed Potato Mountain, steaming. In front: the edge of the plate. And through the window, far away: the garden, green and sunny and full of sky. That’s where I want to go. I have never wanted anything so much.',
  'Part one of my great escape: climb Mashed Potato Mountain. It is very squishy, and I sink right to my middle. Peas don’t have middles. I sink anyway. One step, two steps, three… forty-four steps to the buttery top. Keep going, pea.',
  'Part two: cross the Gravy River. Brown, warm and very slow, with a carrot coin bobbing past like a little orange boat. Wobble, wobble, wobble, all the way across. A drop of gravy lands on my head. I am brave-ish. Very-ish. Extremely-ish.',
  'Part three: the Fork Forest. Four tall silver trees on every fork, shining in the lamplight like a winter wood. I count them. Twelve. Then, swoosh! One whole forest swoops down from the sky, straight toward me. Gulp.',
  'I am scared, so I count. And here is a funny thing nobody tells you: counting makes you stand very, very still. One, two, three… all the way to a hundred, not even blinking. Round and green and still, I look just like a crumb of parsley.',
  'And here is a fact: nobody ever looks twice at parsley. The fork scoops up a big bite of potato instead. Phew! Then I reach the very edge of the plate. I peek down at the tablecloth, with its tiny blue boats, far below. It is SO high. My knees wobble.',
  'I don’t have knees. They wobble anyway. Then a big hand reaches down, slowly and gently, the careful way you’d pick up a ladybug. It’s {name}! “Hello, little pea,” says {name}, very softly. “Where are you going?”',
  'I can’t shout. Peas have very small voices, smaller than a sneeze, smaller than a sigh. So I roll to the edge, toward the window, and point at the garden with my whole round self. That’s how peas point. It’s quite tiring.',
  '{name} understands. Of course. {name} carries me outside on a spoon, like a little silver boat. In the soft brown soil, {name} digs a hole exactly the size of me, tucks me in, pats the earth flat and gives me a cool drink.',
  'Waiting in the dark is the bravest part of all. So I count. Not steps this time. Days. One day. Three days. Seven very dark days, and a worm who says hello. On day nine, pop! One green curl pokes out into the light. Then I find a stick and climb, up, up, up!',
  'Now I am a whole pea plant, taller than Mashed Potato Mountain, with pods full of little peas, all very good at rolling. Every night I tell them, “Be brave. Mostly. And when you’re scared, count something. It helps. I counted you. There are thirty-one.”',
];

export default {
  id: 'brave-little-pea',
  title: 'I Am a Brave Little Pea (Mostly)',
  mood: 'daytime',
  genre: 'funny',
  voice: 'wry-first-person',
  touches: ['small-outsmarts-big', 'silly-food'],
  blurb:
    'The smallest pea on {name}’s dinner plate tells the tale of its great escape over Mashed Potato Mountain and across the Gravy River, all the way to the garden.',
  lesson: 'Being brave doesn’t mean you aren’t scared, and a small trick like counting can help.',
  artStyle:
    'Tiny epic landscapes in a soft clay-and-felt diorama look, as if photographed close up with a warm, shallow focus, so a dinner plate becomes a whole world: Mashed Potato Mountain with a butter snowcap, a glossy brown Gravy River with a carrot-coin raft, a forest of silver forks, a tablecloth patterned with tiny blue boats far below. Little hand-drawn tally marks float near the pea whenever it counts. Warm lamplight indoors, then fresh morning greens in the garden. The pea is a bright round green ball with big worried eyes, tiny eyebrows and the bravest little frown; the grown pea plant has curly tendrils and pods with smiling peas. Gentle, funny adventure, nothing scary.',
  scenes: [
    'The smallest pea on a dinner plate, looking brave-ish at the reader.',
    'The pea gazing past Mashed Potato Mountain toward a sunny garden window.',
    'The pea climbing squishy mashed potato, tally marks floating beside it.',
    'The pea paddling across the Gravy River on a carrot coin.',
    'A giant silver fork swooping down over the tiny pea.',
    'The pea frozen still among chopped herbs, counting, looking like parsley.',
    'The pea at the plate’s edge, peeking down at a far-off tablecloth.',
    '{name}’s gentle hand reaching down to the pea.',
    'The pea rolling and pointing its whole self at the window.',
    '{name} planting the pea in soft soil and watering it.',
    'A green curl popping out of the soil in morning light; a worm waving.',
    'A tall pea plant with thirty-one smiling peas in their pods.',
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
      ask: 'Help the pea cross the gravy, {name}: ride a carrot raft or a bread-crust bridge?',
      options: [
        {
          icon: '🥕',
          label: 'Carrot raft',
          line: 'A carrot coin! I hop on.',
        },
        {
          icon: '🍞',
          label: 'Bread-crust bridge',
          line: 'A bread crust! I tiptoe on.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Where should {name} plant the brave little pea: by the sunflowers or by the blue gate?',
      options: [
        {
          icon: '🌻',
          label: 'By the sunflowers',
          line: '{name} heads for the sunflowers.',
        },
        {
          icon: '🚪',
          label: 'By the blue gate',
          line: '{name} heads for the blue gate.',
        },
      ],
    },
  ],
} satisfies StarterStory;
