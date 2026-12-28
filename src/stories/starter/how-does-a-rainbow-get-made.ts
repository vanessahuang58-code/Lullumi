import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A rainbow! How?',
  'Sunlight! Colors inside!',
  'A floor rainbow! Pounce, Lumi!',
  'Light bends!',
  'Ceiling rainbow! Pounce! Miss!',
  'Red, orange, yellow, green!',
  'Why after rain?',
  'Raindrops bend light!',
  'Sun behind you!',
  'Spray, {name}! Rainbow!',
  'A whole circle!',
  'Got one, Lumi!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'The rain stops, and the sun comes out. {name} sees a rainbow! How does a rainbow get made? Let’s find out!',
  'The light from the sun looks white. But there are lots of colors hiding in it! We just can’t see them.',
  '{name} puts a glass of water by a sunny window. Look! Now there’s a little rainbow on the floor! Lumi tries to catch it.',
  'How did that happen? When light goes into water, it bends. Each color bends a little bit differently. So the colors come apart, and we can see them!',
  'Next, {name} puts a mirror in some water and shines a flashlight on it. Now there’s a rainbow on the ceiling! Lumi jumps, but it’s too high!',
  'Let’s say the colors of the rainbow with {name}! Red, orange, yellow, green, blue, violet!',
  '“But why do rainbows come after it rains?” asks {name}. Let’s find out!',
  'After it rains, there are tiny drops of water in the air. The sunlight goes into every drop. It bends, and the colors come out!',
  'Here’s how to see one. You have to look at the rain. And the sun has to be behind you!',
  '{name} stands with the sun behind and sprays the hose. Psssh! It makes lots of tiny drops. And there’s a rainbow! {name} made it!',
  'Did you know that a rainbow is really a circle? We only see the top. The ground hides the rest of it!',
  'Lumi jumps right into the spray! Now Lumi is all wet. But look! There’s a tiny rainbow on Lumi!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Pitter-patter… stop. The rain is over. The sun peeks out, and {name} sees a RAINBOW! How does a rainbow get made? Let’s find out!',
  'Clue number one: sunlight. It looks white, but red, orange, yellow, green, blue and violet are all hiding inside.',
  'Experiment one! {name} sets a glass of water on the sunny windowsill. A little rainbow lands on the floor, and Lumi pounces on it. Gone? No, it’s on Lumi’s back!',
  'Why? When light goes into water, it bends. Each color bends a different amount, so the colors spread apart, and we can see them.',
  'Experiment two! A dark room, a dish of water, a mirror, a flashlight. Shine! A rainbow on the ceiling! Lumi leaps and leaps. Too high!',
  'Say the colors with {name}, top to bottom: red, orange, yellow, green, blue, violet! Red is always on top.',
  '“But why do rainbows come after rain?” asks {name}. One more why! Let’s find out!',
  'Every raindrop is a tiny ball of water. Sunlight goes in, bends, bounces off the back, and comes out in colors.',
  'Here’s the secret rule: you can only see a rainbow when the sun is behind you and the raindrops are in front.',
  'Experiment three! {name} stands with the sun behind and sprays the hose on mist. Psssh! A rainbow, made by {name}!',
  'Bonus fact: a rainbow is really a whole circle! From the ground, we only see the top half. The ground hides the rest.',
  'And Lumi? Lumi pounced right into the spray and is dripping wet, with a teeny rainbow over those orange ears. Caught one at last!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Pitter-patter, pitter-patter… stop. The sun peeks out from behind a cloud, and {name} sees a RAINBOW! How does a rainbow get made? Let’s find out!',
  'Clue number one: sunlight. It looks plain and white, but red, orange, yellow, green, blue and violet are all hiding inside it, mixed together.',
  'Experiment one! {name} sets a glass of water on the sunny windowsill. A little rainbow lands on the floor, and Lumi, who must pounce on every light, pounces. Missed! Now it’s on Lumi’s back.',
  'Why? When light goes from air into water, it bends. Each color bends a slightly different amount, so the colors spread out like a fan.',
  'Experiment two! A dark room, a dish of water, a small mirror leaning inside, and a flashlight. Shine! A rainbow dances on the ceiling. Lumi leaps, and leaps, and leaps. Much too high!',
  'Say the colors with {name}, from top to bottom: red, orange, yellow, green, blue, violet! In every rainbow, red is on top and violet is underneath.',
  '“But why do rainbows only come after rain?” asks {name}, nose against the window. One more why! Let’s find out!',
  'Every raindrop is a tiny ball of water. Sunlight goes into the drop, bends, bounces off the back of it, and bends again coming out, all in colors.',
  'Here’s the secret rule: you can only see a rainbow when the sun is behind you and the raindrops are in front of you. Turn your back to the sun!',
  'Experiment three! {name} stands with the sun behind and twists the hose to mist. Psssh! Millions of tiny drops, and there it is: a rainbow made by {name}!',
  'Bonus fact: a rainbow is really a whole circle! From the ground, we only see the top half. Pilots in airplanes can sometimes see the full ring.',
  'And Lumi? Lumi pounced straight into the spray and is dripping wet, with a teeny rainbow floating right over those orange ears. Caught one at last! “Again!” says {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Pitter-patter, pitter-patter… stop. The sun peeks out from behind a gray cloud, and {name} sees a RAINBOW stretching over the rooftops! How does a rainbow get made? Let’s find out!',
  'Clue number one: sunlight. It looks plain and white, but red, orange, yellow, green, blue and violet are all hiding inside it, mixed up together so well you can’t tell.',
  'Experiment one! {name} sets a glass of water on the sunny windowsill. A little rainbow lands on the floor, and Lumi, who has to pounce on every speck of light, pounces. Missed! Now the rainbow is sitting on Lumi’s back.',
  'Why? When light goes from air into water, it bends. Scientists call this refraction. Each color bends a slightly different amount, so the colors spread out like a fan.',
  'Experiment two! A dark room, a dish of water, a small mirror leaning inside it, and a flashlight. Shine the light at the mirror! A wobbly rainbow dances across the ceiling. Lumi leaps and leaps. Much too high!',
  'Say the colors with {name}, from top to bottom: red, orange, yellow, green, blue, violet! The order never changes. In every rainbow, red is on top and violet is underneath.',
  '“But why do rainbows only come after rain?” asks {name}, nose squashed against the window. Ooh, one more why! Let’s find out!',
  'Every raindrop is a tiny ball of water, like a tiny glass bead. Sunlight goes into the drop, bends, bounces off the back of it, and bends again coming out, fanned into colors.',
  'Here’s the secret rule: you can only see a rainbow when the sun is behind you and the raindrops are in front of you. So if you want a rainbow, turn your back to the sun!',
  'Experiment three! {name} stands with the sun behind and twists the garden hose to mist. Psssh! Millions of tiny drops float in the air, and there it is: a rainbow made by {name}!',
  'Bonus fact: a rainbow is really a whole circle! From the ground, the land gets in the way, so we only see the top half. Pilots in airplanes can sometimes see the full ring.',
  'And Lumi? Lumi pounced straight into the spray and is dripping wet from nose to tail, with a teeny rainbow floating right over those orange ears. Caught one at last! “Again!” says {name}. “Let’s make another!”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Pitter-patter, pitter-patter… stop. The sun peeks out from behind a fat gray cloud, and {name} sees a RAINBOW stretching right over the rooftops, bright as a crayon box! How does a rainbow get made? Let’s find out!',
  'Clue number one: sunlight. It looks plain and white, but red, orange, yellow, green, blue and violet are all hiding inside it, mixed up together so perfectly that you can’t see them on their own.',
  'Experiment one! {name} sets a glass of water on the sunny windowsill. A little rainbow lands on the floor, and Lumi, who simply has to pounce on every speck of light in the house, pounces. Missed! Now the rainbow is sitting on Lumi’s back, looking pleased.',
  'Why? When light travels from air into water, it bends. Scientists call this bending refraction. Each color bends a slightly different amount, so the colors that were mixed together spread out like a fan.',
  'Experiment two! A dark room, a dish of water, a small mirror leaning inside it, and a flashlight. Shine the light down onto the mirror under the water. A wobbly rainbow dances across the ceiling! Lumi leaps and leaps and leaps. Much too high!',
  'Say the colors with {name}, from top to bottom: red, orange, yellow, green, blue, violet! The order never, ever changes. In every single rainbow in the world, red is on top and violet is underneath.',
  '“But why do rainbows only come after rain?” asks {name}, nose squashed flat against the window. Ooh, one more why! That’s the best kind of question. Let’s find out!',
  'Every raindrop is a tiny ball of water, like a little glass bead. Sunlight goes into the drop, bends, bounces off the back of it like a mirror, and bends again on the way out, fanned into colors.',
  'Here’s the secret rule: you can only see a rainbow when the sun is behind you and the raindrops are in front of you. That’s why rainbows like mornings and late afternoons, when the sun is low. Turn your back to the sun!',
  'Experiment three! {name} stands with the sun warm on the back of the neck and twists the garden hose to mist. Psssh! Millions of tiny drops hang in the air, and there it is: a rainbow made by {name}!',
  'Bonus fact: a rainbow is really a whole circle! From the ground, the land gets in the way, so we only ever see the top half, an arch. Pilots up in airplanes can sometimes look down and see the full ring.',
  'And Lumi? Lumi pounced straight into the spray and is dripping wet from nose to tail, with a teeny rainbow floating right over those orange ears like a crown. Caught one at last! “Again!” says {name}. “Let’s make a double one!”',
];

export default {
  id: 'how-does-a-rainbow-get-made',
  title: 'How Does a Rainbow Get Made?',
  mood: 'daytime',
  genre: 'learn',
  voice: 'curious-why',
  touches: ['ask-why'],
  blurb:
    'After the rain, {name} spots a rainbow and wants to know how it got there. Three easy experiments (a glass of water, a flashlight and mirror, a garden hose) show the real science, and Lumi ends up wearing a rainbow.',
  lesson: 'You can find out how the world works by trying it yourself.',
  artStyle:
    'Fresh, wet-on-wet watercolor picture-book art with bright bleeding color and crisp white paper showing through, like a sunny morning after a storm: shiny puddles, dripping leaves, a kitchen windowsill with a glass of water, a darkened bedroom where a rainbow wobbles on the ceiling, a green back garden with a coiled hose. Every rainbow is painted in clean bands with red always on top. Little hand-lettered labels (Experiment one! Clue!) and simple arrow diagrams show light bending through a raindrop. Lumi is a small orange fox with a white-tipped tail who pounces on every patch of light and ends up soaking wet. Palette: rain gray easing into sunshine yellow, leaf green and pure rainbow bands.',
  scenes: [
    'A rainbow over wet rooftops; {name} pointing in rain boots.',
    'A beam of white sunlight with every color peeking out of it.',
    'A glass of water on a sunny windowsill making a tiny floor rainbow.',
    'A simple diagram of light bending as it enters water and fanning out.',
    'A dark room with a dish, a mirror and a flashlight; a ceiling rainbow.',
    '{name} pointing to each rainbow band, red on top, violet below.',
    '{name} with nose squashed against a rainy window.',
    'A giant raindrop with sunlight going in, bouncing and coming out in colors.',
    '{name} standing with the sun behind and rain ahead, a rainbow in front.',
    '{name} spraying a fine mist from the hose; a rainbow appears.',
    'An airplane above clouds with a full circle rainbow below it.',
    'Lumi dripping wet with a tiny rainbow over those ears.',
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
      ask: 'What should {name} put on to go look: rain boots or a rain hat?',
      options: [
        {
          icon: '🥾',
          label: 'Rain boots',
          line: '{name} stomps into squeaky yellow rain boots, ready to find out.',
        },
        {
          icon: '👒',
          label: 'A rain hat',
          line: '{name} pops on a floppy rain hat, ready to find out.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} wear to make a hose rainbow: a swimsuit or a raincoat?',
      options: [
        {
          icon: '🩱',
          label: 'A swimsuit',
          line: '{name} changes into a swimsuit. Getting wet is part of science!',
        },
        {
          icon: '🧥',
          label: 'A raincoat',
          line: '{name} zips up a raincoat. Getting wet is part of science!',
        },
      ],
    },
  ],
} satisfies StarterStory;
