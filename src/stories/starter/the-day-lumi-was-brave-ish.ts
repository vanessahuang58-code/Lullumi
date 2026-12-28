import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'The high board!',
  'Up… a joke… down.',
  'Up… a joke… down.',
  'Up… down again.',
  '“Scared, Lumi?”',
  '“It’s okay,” says {name}.',
  'Breathe. One, two, three.',
  'Plop! It works!',
  'Up. No joke.',
  '“A surprise!” JUMP!',
  'Plip! Big grin!',
  '“Again!” says Lumi.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi are at the pool. “Today I will jump off the high board!” says Lumi. It’s very high up!',
  'Lumi goes up the ladder and looks down. Then Lumi tells a joke. Everyone laughs. And Lumi goes back down the ladder!',
  'Lumi goes up again. Lumi tells one more joke. And Lumi goes back down again!',
  'The next time, Lumi doesn’t tell a joke. Lumi just goes back down.',
  '“Lumi, are you scared?” asks {name}. “Is that why you tell jokes?” Lumi looks down. “…Maybe.”',
  '“It’s okay to be scared,” says {name}. “You don’t have to jump today.” They sit and eat some oranges.',
  '“But I want to jump,” says Lumi. So {name} shows Lumi a trick. “Take a big breath. Count to three. Then say, ‘This isn’t scary. It’s a surprise!’”',
  'They try it first where the water isn’t deep. One, two, three! Plop! It works!',
  'Lumi goes up the high ladder again. No jokes this time.',
  'A big breath. One, two, three. “This isn’t scary. It’s a surprise!” And Lumi JUMPS!',
  'Plip! It’s a tiny splash. Lumi pops up with a big smile. Lumi did it!',
  '“Again!” says Lumi. And {name} laughs.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At Lemon Street Pool, Lumi makes an announcement. “Today,” says Lumi, “I am jumping off the high board!”',
  'Lumi climbs up and looks down. “Why don’t fish play ball? They’re scared of the net!” Everyone laughs. Lumi climbs down.',
  'Up again. “Knock, knock. Who’s there? Water. Water who? Water you waiting for?” Lumi stops. Lumi climbs down.',
  'The third time, Lumi doesn’t tell a joke. “The water looks very far away,” says Lumi, and climbs back down.',
  '{name} sits by Lumi on the towel. “Lumi, are you telling jokes because you’re scared?” Lumi’s ears droop. “…Maybe.”',
  '“That’s okay,” says {name}. “You can wait. You don’t have to jump today.” They share frozen orange slices.',
  '“But I want to,” says Lumi. So {name} shows a trick: big breath, count to three, then say, “This is a surprise, not a scary!”',
  'They practice at the edge of the shallow end. Breathe. One, two, three. “A surprise, not a scary!” Plop! It works!',
  'Lumi climbs up the twelve rungs a fourth time. Ruthie the lifeguard lowers her sunglasses. Lumi doesn’t tell a joke.',
  'Lumi takes a big breath. One… two… three… “This is a surprise, not a scary!” And Lumi JUMPS!',
  'Plip! The tiniest splash in the world. Then Lumi pops up, with the biggest grin. Everyone cheers!',
  '“Again!” says Lumi. “Knock, knock. Water you waiting for? Not me!” {name} laughs. Even Ruthie laughs.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At Lemon Street Pool, it is the hottest day of the summer. Lumi stands on the towel and makes an announcement. “Today,” says Lumi, “I am jumping off the high board!”',
  'Lumi climbs all twelve rungs and looks down. Then Lumi turns to the line. “Why don’t fish play ball? They’re scared of the net!” Everyone laughs. Lumi climbs back down.',
  'Up again. “Knock, knock.” “Who’s there?” “Water.” “Water who?” “Water you waiting for?” Lumi stops. Lumi looks at the water. Lumi climbs back down, ears flat.',
  'The third time, Lumi doesn’t tell a joke at all. “The water looks very, very far away,” says Lumi, and climbs back down one rung at a time.',
  '{name} sits by Lumi on the stripy towel. “Lumi,” says {name}, “are you telling jokes because you’re scared?” Lumi’s ears droop. Lumi looks at the board. “…Maybe.”',
  '“That’s okay,” says {name}. “You can wait. You don’t even have to jump today.” “Waiting is allowed,” says Mum, from behind her book. They share frozen orange slices.',
  '“But I want to,” says Lumi. So {name} shows a trick. “Take a big breath. Count to three. Then say, ‘This is a surprise, not a scary!’ It turns scary into surprise.”',
  'They practice at the edge of the shallow end, toes curled. Breathe in. One, two, three. “This is a surprise, not a scary!” Plop! Plop! It works, every time!',
  'Lumi climbs up the twelve rungs a fourth time. Ruthie the lifeguard slowly lowers her sunglasses. The line goes quiet. And this time, Lumi doesn’t tell a single joke.',
  'Lumi takes the biggest breath. One… two… three… “This is a surprise, not a scary!” And Lumi runs to the end of the board, past the chipped yellow star, and JUMPS!',
  'Plip! It is the tiniest splash in the whole history of Lemon Street Pool. Then Lumi pops up, dripping, with the biggest grin anyone has ever seen. Everyone cheers!',
  '“Again!” says Lumi, already climbing out. Then, from the top: “Knock, knock. Water you waiting for? Not me!” {name} laughs. Even Ruthie laughs, for the first time all summer.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At Lemon Street Pool, it is the hottest day of the summer. The concrete is too hot for paws. Lumi stands on the towel and makes an announcement. “Today,” says Lumi, “I am jumping off the high board!”',
  'Lumi climbs all twelve rungs and looks down. Down is very far. So Lumi turns to the line of kids. “Why don’t fish play ball? They’re scared of the net!” Everyone laughs. Lumi climbs back down.',
  'Up again. “Knock, knock.” “Who’s there?” calls the line. “Water.” “Water who?” “Water you waiting for?” Lumi stops. Lumi looks at the water. Lumi climbs back down, ears flat.',
  'The third time, Lumi doesn’t tell a joke at all. “The water looks very, very far away from up here,” says Lumi quietly, and climbs back down, one slow rung at a time.',
  '{name} sits by Lumi on the stripy towel. “Lumi,” says {name}, “are you telling jokes because you’re scared?” Lumi’s ears droop. Lumi looks up at the board for a long time. “…Maybe. A bit.”',
  '“That’s okay,” says {name}. “You can wait. You don’t even have to jump today.” “Waiting is allowed,” says Mum, from behind her book. They share frozen orange slices from the snack hut.',
  '“But I want to,” says Lumi. So {name} shows a trick. “Take a big breath. Count to three. Then say, ‘This is a surprise, not a scary!’ It turns the scary into a surprise. Try it.”',
  'They practice at the edge of the shallow end, toes curled over the tiles. Breathe in. One, two, three. “This is a surprise, not a scary!” Plop! Plop! Plop! It works, every single time!',
  'Lumi climbs up the twelve rungs a fourth time. Ruthie the lifeguard slowly lowers her sunglasses. The whole line goes quiet. And this time, Lumi doesn’t tell a single joke. Not even a small one.',
  'Lumi takes the biggest breath ever taken by a fox. One… two… three… “This is a surprise, not a scary!” And Lumi runs to the end of the board, past the chipped yellow star, and JUMPS!',
  'Plip! It is the tiniest splash in the whole history of Lemon Street Pool. Then Lumi pops up, dripping and blinking, with the biggest grin anyone has ever seen. The whole line cheers!',
  '“Again!” says Lumi, already climbing out. Then, from the very top: “Knock, knock. Water you waiting for? Not me!” {name} laughs so hard. Even Ruthie laughs, for the first time all summer.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At Lemon Street Pool, it is the hottest day of the whole summer. The concrete is too hot for paws, and the snack hut has a line. Lumi stands on the stripy towel and makes an announcement. “Today,” says Lumi, “I am jumping off the high board!”',
  'Lumi climbs all twelve rungs and looks down. Down is very, very far. So Lumi turns to the line of kids on the ladder. “Why don’t fish play ball? Because they’re scared of the net!” Everyone laughs. Lumi climbs back down.',
  'Up again. “Knock, knock.” “Who’s there?” calls the whole line. “Water.” “Water who?” “Water you waiting for?” Lumi stops, because that joke is suddenly about Lumi. Lumi looks at the water. Lumi climbs back down, ears flat.',
  'The third time, Lumi doesn’t tell a joke at all. “The water looks very, very far away from up here,” says Lumi quietly, to nobody in particular, and climbs back down, one slow, careful rung at a time.',
  '{name} sits by Lumi on the stripy towel. “Lumi,” says {name}, gently, “are you telling jokes because you’re scared?” Lumi’s ears droop. Lumi looks up at the board for a long, long time. “…Maybe. A bit. A medium bit.”',
  '“That’s okay,” says {name}. “You can wait. You don’t even have to jump today. Or ever.” “Waiting is allowed,” says Mum, from behind her book, without looking up. They share frozen orange slices from the snack hut.',
  '“But I want to,” says Lumi. So {name} shows a trick. “Take a big breath. Count to three. Then say, ‘This is a surprise, not a scary!’ It turns the scary feeling into a surprise feeling. Try it with me.”',
  'They practice at the edge of the shallow end, toes curled over the blue tiles. Breathe in. One, two, three. “This is a surprise, not a scary!” Plop! Plop! Plop! It works, every single time. Lumi’s ears come back up.',
  'Lumi climbs up the twelve rungs a fourth time. Ruthie the lifeguard slowly lowers her sunglasses. The whole line goes quiet. And this time, Lumi doesn’t tell a single joke. Not even a small one. Jokes can wait.',
  'Lumi takes the biggest breath ever taken by a fox. One… two… three… “This is a surprise, not a scary!” And Lumi runs to the very end of the board, past the chipped yellow star, and JUMPS!',
  'Plip! It is the tiniest splash in the whole history of Lemon Street Pool. A duckling could do bigger. Then Lumi pops up, dripping and blinking, with the biggest grin anyone has ever seen. The whole line cheers!',
  '“Again!” says Lumi, already climbing out. Then, from the very top of the board: “Knock, knock. Water you waiting for? Not me!” {name} laughs so hard it hurts. Even Ruthie laughs, for the first time all summer.',
];

export default {
  id: 'the-day-lumi-was-brave-ish',
  title: 'The Day Lumi Was Brave-ish',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'family-talk',
  touches: ['feelings-strategy'],
  blurb:
    'Lumi climbs the high board at Lemon Street Pool, tells a joke, and climbs back down. Three times. {name} spots what the jokes are really about, and shares a trick for turning a scary into a surprise.',
  lesson:
    'It’s okay to wait until you’re ready, and a big breath and a brave word can help you try.',
  artStyle:
    'Sunny, summery mid-century-style illustration in flat shapes and screen-print texture, with crisp shadows, turquoise water ripples and lots of hot white concrete. Lemon Street Pool has a tall blue diving board with a chipped yellow star painted at the tip, a twelve-rung ladder, a snack hut with a striped awning selling frozen orange slices, stripy towels and a high lifeguard chair. Lumi is a small orange fox with a softly glowing tail, in little green swim goggles pushed up on the forehead, ears that droop when nervous and spring up when brave. Ruthie the lifeguard is a calm, unsmiling grown-up with a whistle, a floppy sun hat and big sunglasses she lowers at key moments. Mum reads under an umbrella. A line of kids in bright swimsuits waits on the ladder. Turquoise, lemon yellow, coral and cream. Warm, funny and encouraging.',
  scenes: [
    'Lemon Street Pool on a hot day: Lumi on a stripy towel announcing the big jump, the child grinning.',
    'Lumi at the top of the high board telling a joke to a laughing line of kids.',
    'Lumi mid knock-knock joke, then pausing, staring down at the water.',
    'Lumi climbing back down slowly, ears flat, the third time.',
    'The child and Lumi sitting on the towel; Lumi’s ears drooping.',
    'Sharing frozen orange slices; Mum behind her book under an umbrella.',
    'The child showing the trick: a big breath, three fingers counting.',
    'Practicing small jumps into the shallow end: plop, plop.',
    'Lumi at the top a fourth time; Ruthie the lifeguard lowering her sunglasses; the line silent.',
    'Lumi running past the chipped yellow star and leaping off the board.',
    'A tiny splash; Lumi popping up with a huge grin; everyone cheering.',
    'Lumi calling a joke from the top of the board; Ruthie laughing for the first time.',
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
      ask: 'What should {name} do while Lumi climbs: hold Lumi’s towel, or count the ladder rungs?',
      options: [
        {
          icon: '🧺',
          label: 'Hold the towel',
          line: '{name} holds Lumi’s towel and watches, very closely.',
        },
        {
          icon: '🔢',
          label: 'Count the rungs',
          line: '{name} counts the rungs out loud: one, two, three… twelve!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Where should {name} wait for Lumi: in the deep water, or at the bottom of the ladder?',
      options: [
        {
          icon: '🏊',
          label: 'In the water',
          line: '{name} waits in the deep water, waving.',
        },
        {
          icon: '🪜',
          label: 'By the ladder',
          line: '{name} waits at the bottom of the ladder, cheering.',
        },
      ],
    },
  ],
} satisfies StarterStory;
