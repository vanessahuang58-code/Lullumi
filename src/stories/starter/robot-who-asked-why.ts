import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, Querk!',
  'Wash dishes? Why?',
  'Soap chases germs!',
  'Water plants? Why?',
  'Blue celery! Wow!',
  'Why? Why? Why?',
  'Bump! Splash! Oh no.',
  'Sorry, {name}.',
  'Bad robot? Droop.',
  'Why is good!',
  'Sweep. Why? Fold. Why?',
  'Why, {name}? Ha!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'A big box comes to {name}’s house. A robot comes out of it! His name is Querk, and he helps with jobs around the house.',
  'The first job is to wash the dishes. Querk’s antenna curls up like a question mark. “Why?” he asks. “Why do we wash them?”',
  '“Old food can make us sick,” says {name}. “The soap washes it all away.” “Oh!” says Querk.',
  'The next job is to water the plant. Querk’s antenna curls up again. “Why?” he asks. “Why do plants drink?” “I’ll show you,” says {name}. “We need some celery and some water with color in it.”',
  '{name} puts the celery in the colored water. The next day, the leaves have turned that color! “See? The water goes all the way up to the leaves!”',
  'There are lots more jobs to do. The broom is waiting. But Querk keeps asking, “Why? Why? Why?”',
  'Querk thinks so hard that he spins around. Bump! He hits the teapot. The tea spills on {name}’s picture! {name} is sad.',
  '“Why are you sad?” asks Querk. “You spilled tea on my picture,” says {name}. “When you hurt someone’s feelings, you say sorry.” “I’m sorry, {name},” says Querk.',
  'Now Querk is sad too. “A good robot doesn’t ask why,” he says. “I ask too many questions. I must be broken.”',
  '“You’re not broken!” says {name}. “It’s good to ask why! That’s how we learn new things!”',
  'So now they do every job Querk’s way. They do one job, and he asks one why!',
  'At bedtime, Querk has one last question. “{name}, why do YOU ask why?”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'A big box comes to {name}’s house. Out unfolds Querk, a shiny robot helper with a list of chores and a springy antenna on his head.',
  'Chore one: wash the dishes. Querk holds up a sticky plate, and the antenna curls into a question mark. “Why?”',
  '{name} explains: old food grows germs too small to see. Soap grabs the grease and lifts it off. Squeak, clean!',
  'Chore two: water the fern. The fern droops, very dramatic. Querk’s antenna curls up into a question mark again. “Why do plants drink?” “Let’s find out,” says {name}, and gets some celery.',
  'Experiment! {name} puts a stick of celery in the colored water. Next morning, the leaves have changed color! The water climbed all the way up the stem.',
  'The chore list grows. The broom taps its bristles. The socks sulk in a heap. But Querk keeps asking: “Why? Why? Why?”',
  'Querk spins, thinking hard, and bumps the teapot. Splash! Tea all over {name}’s drawing. {name}’s lip wobbles.',
  '“Why is {name} sad?” asks Querk. “You spilled tea on my drawing,” says {name}. “Saying sorry helps fix a hurt feeling.” “Sorry, {name},” says Querk, and he means it.',
  'Then Querk’s antenna droops. “A good robot doesn’t ask why. Querk is broken.” A tiny tear of oil drips down.',
  '“You’re not broken!” says {name}. “Asking why is how everybody learns. Scientists ask why all day long!”',
  'So they finish the chores the Querk way: one chore, one why. Sweep. Why is there dust? Fold socks. Why pairs?',
  'That night, every chore is checked. At the bottom, Querk has added: “Ask {name}: why do you ask why?” Ha!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'A big box comes to {name}’s house. Out unfolds Querk, a shiny robot helper with a long chore list, two careful clamps for hands, and a springy antenna on top.',
  'Chore one: wash the dishes. The plates clatter, grumpy and sticky. Querk holds one up, and the antenna slowly curls into a question mark. “Why?”',
  '{name} explains: leftover food grows germs, much too small to see. Soap grabs the grease and lifts it right off. {name} shows Querk. Squeak, squeak, clean!',
  'Chore two: water the fern by the window. The fern droops, very dramatic, with a big leafy sigh. Querk’s antenna curls up again. “Why do plants drink?”',
  'Experiment! {name} stands a stick of celery in a glass of colored water. Next morning, the leaves have changed color! Water climbs up tiny tubes in the stem.',
  'The chore list keeps growing. The broom taps its bristles. The socks sulk in a lumpy heap. But Querk keeps asking: “Why? Why? Why?” The antenna never uncurls.',
  'Querk spins around, thinking very hard, and bumps the teapot. Splash! Tea all over {name}’s best drawing of a whale. {name}’s lip starts to wobble.',
  '“Why is {name} sad?” asks Querk. {name} explains: when we hurt someone, even by accident, saying sorry helps fix the feeling. “Sorry, {name},” says Querk, very softly.',
  'Then Querk’s antenna droops all the way down. “A good robot doesn’t ask why,” says Querk. “Querk must be broken.” A tiny tear of oil drips down.',
  '“You’re not broken!” says {name}. “Asking why is how everybody learns. Scientists ask why all day long. Even Dad asks why, and Dad says sorry to tables!”',
  'So they finish the chores the Querk way: one chore, one why. Sweep the floor. Why is there dust? Fold the socks. Why do socks come in pairs?',
  'That night, every chore on the list is checked. At the very bottom, in wobbly robot writing, Querk has added one more: “Ask {name}: why do you ask why?”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'A big box comes to {name}’s house. Out unfolds Querk, a shiny robot helper with a long chore list, two careful clamps for hands, and a springy antenna that bobs on top like a spring.',
  'Chore one: wash the dishes. The plates clatter in the sink, grumpy and sticky. Querk holds one up, and the antenna slowly, slowly curls into a question mark. “Why?”',
  '{name} explains: leftover food grows germs, much too small to see, and some of them can make us sick. Soap grabs the grease and lifts it right off. {name} shows Querk. Squeak, squeak, clean!',
  'Chore two: water the fern by the window. The fern droops, very dramatic, with a big leafy sigh, as if it hasn’t had a drink in years. Querk’s antenna curls up again. “Why do plants drink?”',
  'Experiment! {name} stands a stick of celery in a glass of colored water. Next morning, the leaves have changed color! Water climbs up tiny tubes inside the stem, all the way to the leaves.',
  'The chore list keeps growing. The broom taps its bristles. The socks sulk in a lumpy heap. The laundry basket huffs. But Querk keeps asking: “Why? Why? Why?” The antenna never uncurls.',
  'Querk spins around, thinking very, very hard, and bumps the teapot. Splash! Tea all over {name}’s best drawing of a whale. The whale turns brown. {name}’s lip starts to wobble.',
  '“Why is {name} sad?” asks Querk. {name} explains: when we hurt someone, even by accident, saying sorry helps fix the hurt feeling inside. It shows we care. “Sorry, {name},” says Querk, very softly.',
  'Then Querk’s antenna droops all the way down, flat as a noodle. “A good robot doesn’t ask why,” says Querk. “A good robot just does chores. Querk must be broken.” A tiny tear of oil drips down.',
  '“You’re not broken!” says {name}. “Asking why is how everybody learns. Scientists ask why all day long. Even Dad asks why, and Dad says sorry to tables when he bumps them!”',
  'So they finish the chores the Querk way: one chore, one why. Sweep the floor. Why is there always dust? Fold the socks. Why do socks come in pairs? Why does one always go missing?',
  'That night, every chore on the list has a check. At the very bottom, in wobbly robot writing, Querk has added one more line: “Ask {name}: why do you ask why?” And {name} laughs and laughs.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'A big box comes to {name}’s house with a sticker that says HELPER INSIDE. Out unfolds Querk, a shiny robot with a long chore list, two careful clamps for hands, and a springy antenna that bobs on top like a spring.',
  'Chore one: wash the dishes. The plates clatter in the sink, grumpy and sticky with last night’s spaghetti. Querk holds one up to the light, and the antenna slowly, slowly curls into a question mark. “Why?”',
  '{name} explains: leftover food grows germs, much too small to see, and some of them can make us sick. Soap grabs onto the grease and lifts it right off the plate. {name} shows Querk. Squeak, squeak, clean!',
  'Chore two: water the fern by the window. The fern droops, very dramatic, with a big leafy sigh, as if it hasn’t had a drink in a hundred years. Querk’s antenna curls up again. “Why do plants even drink?”',
  'Experiment! {name} stands a stick of celery in a glass of colored water. Next morning, the leaves have changed color! Plants pull water up through tiny tubes inside the stem, all the way to the very tips of the leaves.',
  'The chore list keeps growing. The broom taps its bristles impatiently. The socks sulk in a lumpy heap. The laundry basket huffs. But Querk keeps asking: “Why? Why? Why?” The antenna never uncurls, not even once.',
  'Querk spins around in a circle, thinking very, very hard, and bumps the teapot. Splash! Tea pours all over {name}’s best drawing of a whale. The blue whale turns brown. {name}’s lip starts to wobble.',
  '“Why is {name} sad?” asks Querk. {name} explains: when we hurt someone, even by accident, saying sorry helps fix the hurt feeling inside. It shows we care about them. “Sorry, {name},” says Querk, very softly.',
  'Then Querk’s antenna droops all the way down, flat as a noodle. “A good robot doesn’t ask why,” says Querk. “A good robot just does chores and doesn’t spill tea. Querk must be broken.” A tiny tear of oil drips down.',
  '“You’re not broken!” says {name}. “Asking why is how everybody learns. Scientists ask why all day long, and that’s how they find things out. Even Dad asks why, and Dad says sorry to tables when he bumps them!”',
  'So they finish the chores the Querk way: one chore, one why. Sweep the floor. Why is there always dust? Fold the socks. Why do socks come in pairs? And why, in every house in the world, does one always go missing?',
  'That night, every chore on the list has a check beside it. At the very bottom, in wobbly robot writing, Querk has added one more line: “Ask {name}: why do you ask why?” And {name} laughs and laughs, and starts to answer.',
];

export default {
  id: 'robot-who-asked-why',
  title: 'The Robot Who Asked Why',
  mood: 'daytime',
  genre: 'robots',
  voice: 'curious-why',
  touches: ['ask-why', 'objects-with-feelings'],
  blurb:
    'Querk the robot helper is supposed to do chores, but every chore makes its antenna curl into a question mark. {name} answers each why, with a soap trick and a celery experiment, and shows Querk that asking why is how everyone learns.',
  lesson: 'Asking why is not a problem; it is how we learn.',
  artStyle:
    'Warm, textured colored-pencil and watercolor art with lots of white space and little handwritten notes floating around, like a curious child’s sketchbook: a sunny, slightly messy family kitchen and living room where the everyday things have tiny faces (grumpy sticky plates, a dramatic drooping fern, a tapping broom, a heap of sulking socks, a startled teapot). Querk is a round, mint-green robot on one wheel with clamp hands and a springy antenna that curls into a glowing question mark whenever Querk wonders. The chore list appears as a long paper scroll with checkboxes. A tall dad keeps apologizing to furniture in the background. Palette: mint, tea brown, celery green, sunny cream and a pop of whale blue.',
  scenes: [
    'Querk unfolding from a big box marked HELPER INSIDE.',
    'Querk holding a sticky plate, antenna curled into a question mark.',
    '{name} showing Querk soapy bubbles lifting grease off a plate.',
    'A dramatic drooping fern; Querk’s antenna curling again.',
    'A stick of celery in colored water, its leaves changing color.',
    'The chore list growing; the broom tapping, socks sulking.',
    'Querk bumping the teapot; tea splashing onto a whale drawing.',
    'Querk saying sorry to {name}, antenna low.',
    'Querk with a drooping antenna and a tiny oil tear.',
    '{name} cheering Querk up; Dad apologizing to a table behind them.',
    '{name} and Querk sweeping and folding socks together.',
    'The finished chore list with Querk’s new question at the bottom.',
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
      ask: 'What color water should {name} stand the celery in: blue or red?',
      options: [
        {
          icon: '💙',
          label: 'Blue water',
          line: '{name} stirs blue drops into a glass of water.',
        },
        {
          icon: '❤️',
          label: 'Red water',
          line: '{name} stirs red drops into a glass of water.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should Querk make it up to {name}: a new drawing or a careful hug?',
      options: [
        {
          icon: '🎨',
          label: 'A new drawing',
          line: 'Querk draws {name} a new whale, wobbly but very blue.',
        },
        {
          icon: '🤗',
          label: 'A careful hug',
          line: 'Querk gives {name} a careful, clanky robot hug.',
        },
      ],
    },
  ],
} satisfies StarterStory;
