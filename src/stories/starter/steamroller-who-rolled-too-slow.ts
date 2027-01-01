import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Vroom! Whirr! Rumble…',
  'Honk! Hurry, Myrtle!',
  'Stop! A snail.',
  'Dump! Spin! Fast!',
  'Bump, bump, wobble!',
  'VROOM! Bumpier!',
  'Rumble… rumble…',
  'Rumble, rumble, smooth.',
  '“Here!” says {name}.',
  'Smooth! Wheee!',
  '“Teach us, Myrtle?”',
  'Gilbert goes first!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Three trucks come to make a path in the park. Revvy goes vroom! Spinner goes whirr! And Myrtle goes rumble…',
  'Myrtle has a big, heavy roller on the front. She goes very slowly. She is always last. Honk, honk! “Hurry up, Myrtle!”',
  'A snail is crossing the road. His name is Gilbert. Myrtle stops and waits, so he will be safe.',
  'Revvy drops the rocks, very fast. Spinner pours on top, very fast. “We’re done!” they say.',
  '{name} rides a scooter on the new path. Bump! Wobble! Oh no! It’s too bumpy!',
  '“I’ll make it flat!” says Revvy. VROOM! He drives over it fast. Now it’s even more bumpy!',
  'Then here comes Myrtle, very, very slowly. Rumble… rumble… Gilbert the snail rides on her roof!',
  'Her heavy roller squishes the bumps down flat. Rumble, rumble, smooth. Rumble, rumble, smooth.',
  '{name} walks in front and looks for bumps. “Here’s one! And here’s one more!” Rumble, rumble, smooth.',
  'Now the path is as smooth as ice. Wheee! There’s not one bump!',
  '“How did you do it, Myrtle?” ask the other trucks. “I go slowly,” says Myrtle. “Rumble, rumble, smooth.”',
  'And who gets to go on the new path first? Gilbert the snail! It takes him all day!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The road crew is building a path to the new playground in Puddingstone Park. Vroom! goes Revvy. Whirr! goes Spinner. Rumble… goes Myrtle.',
  'Myrtle the steamroller is always last. Honk, honk! “Hurry up, Myrtle!” But Myrtle just hums, “Rumble, rumble, smooth.”',
  'And Myrtle stops for every snail. Today there’s one in the road. His name is Gilbert. Myrtle waits… and waits.',
  'Revvy the dump truck dumps gravel, quick as a wink. Spinner the cement mixer pours, spin, spin, splat! “Done already!”',
  '{name} tries the new path on a little red scooter. Bump! Clatter! Wobble! “Too bumpy!” says {name}, hopping off just in time.',
  '“I’ll flatten it!” says Revvy, and zooms over the path. VROOM! Now it’s even bumpier, with tire tracks too.',
  'Then, at last, along comes Myrtle, very, very slowly, with Gilbert riding safely on her roof. Rumble… rumble… rumble…',
  'Forward and back. Forward and back. Rumble, rumble, smooth. Rumble, rumble, smooth. Myrtle never hurries. Not once.',
  '{name} walks in front, looking hard for bumps. “One here!” Rumble. “One there!” Rumble. Smooth, smooth, smooth.',
  'Now the path is as smooth as a frozen pond. Whee! The little scooters glide, and not one bump. Not one!',
  'Revvy and Spinner roll up, very quietly. “How do you do it, Myrtle?” Myrtle smiles. “Rumble, rumble, smooth.”',
  'At the grand opening, who goes down the new path first? Gilbert the snail! It takes him all afternoon. Hooray, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'The road crew is building a path to the new playground in Puddingstone Park. Vroom! goes Revvy the dump truck. Whirr! goes Spinner the cement mixer. And way behind… rumble… goes Myrtle.',
  'Myrtle the steamroller is always last. Honk, honk! “Hurry up, Myrtle!” But Myrtle just mumbles her little road rhyme: “Rumble, rumble, smooth.” She has never hurried in her life.',
  'And Myrtle stops for every snail. Every single one. Today there’s one right in the road. His name is Gilbert, and he’s going nowhere fast. Myrtle waits, and waits, and waits.',
  '“I can do forty miles an hour!” says Revvy, who tells everyone this. He dumps the gravel quick as a wink. Spinner pours the concrete, spin, spin, splat! “Done already!”',
  '{name} tries the new path on a little red scooter. Bump! Clatter! Wobble, wobble! “It’s too bumpy!” says {name}, hopping off just in time. “Little scooters will tip right over.”',
  '“Easy. I’ll flatten it!” says Revvy, and zooms over the path at top speed. VROOM, bounce, VROOM! Now it’s even bumpier than before, with zigzag tire tracks too.',
  'Then, at long last, along comes Myrtle, very, very slowly, with Gilbert riding safely on her roof. Rumble… rumble… rumble… The fast trucks roll their headlights.',
  'Forward and back. Forward and back. Rumble, rumble, smooth. Rumble, rumble, smooth. Her big round roller presses every lump flat. Myrtle never hurries. Not once.',
  '{name} walks in front, looking very hard for bumps. “One here, Myrtle!” Rumble. “One there!” Rumble. Smooth, smooth, smooth. {name} finds bumps nobody else saw.',
  'Now the path is as smooth as a frozen pond. Whee! The little scooters glide and swoop all the way to the swings. Not one bump. Not one wobble. Not one!',
  'Revvy and Spinner roll up, very quietly. “How do you do it, Myrtle?” Myrtle smiles. “Rumble, rumble, smooth.” Revvy tries it. He lasts four seconds. “Slow is HARD,” he says.',
  'At the grand opening, who goes down the new path first? Gilbert the snail, of course. It takes him all afternoon, and everybody waits, even Revvy. Hooray, Gilbert! Hooray, Myrtle! Hooray, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'The road crew is building a path to the new playground in Puddingstone Park. Vroom! goes Revvy the dump truck. Whirr! goes Spinner the cement mixer. And way, way behind them… rumble… goes Myrtle.',
  'Myrtle the steamroller is always last. Honk, honk! “Hurry up, Myrtle!” But Myrtle just mumbles her little road rhyme, the one she always mumbles: “Rumble, rumble, smooth.” She has never hurried in her whole life.',
  'And Myrtle stops for every snail. Every single one. Today there’s one right in the middle of the road. His name is Gilbert, and he is going nowhere fast. Myrtle waits, and waits, and waits.',
  '“I can do forty miles an hour!” says Revvy, who tells everyone this, every day. He dumps the gravel quick as a wink. Spinner pours the concrete, spin, spin, splat! “Done already! Easy-peasy!”',
  '{name} tries the new path on a little red scooter. Bump! Clatter! Wobble, wobble! “It’s much too bumpy!” says {name}, hopping off just in time. “The little scooters will tip right over.”',
  '“Easy. I’ll flatten it!” says Revvy, and zooms over the path at top speed. VROOM, bounce, VROOM! Now it’s even bumpier than before, with zigzag tire tracks all over it too. Oops.',
  'Then, at long last, along comes Myrtle, very, very slowly, with Gilbert riding safely on her roof. Rumble… rumble… rumble… The fast trucks roll their headlights. Spinner yawns a cement yawn.',
  'Forward and back. Forward and back. Rumble, rumble, smooth. Rumble, rumble, smooth. Her big round roller presses every lump and bump flat. Myrtle never hurries. Not once. Not even a little.',
  '{name} walks in front of Myrtle, looking very hard for bumps. “One here, Myrtle!” Rumble. “One over there!” Rumble. Smooth, smooth, smooth. {name} finds tiny bumps nobody else saw.',
  'Now the path is as smooth as a frozen pond. Whee! The little scooters glide and swoop all the way from the gate to the swings. Not one bump. Not one wobble. Not one!',
  'Revvy and Spinner roll up, very quietly. “How do you do it, Myrtle?” Myrtle smiles. “Rumble, rumble, smooth.” Revvy tries going slowly. He lasts four whole seconds. “Slow is HARD,” he gasps.',
  'At the grand opening, who goes down the new path first? Gilbert the snail, of course. It takes him all afternoon, and everybody waits, even Revvy. Hooray, Gilbert! Hooray, Myrtle! And hooray, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'The road crew is building a brand-new path to the brand-new playground in Puddingstone Park. Vroom! goes Revvy the dump truck. Whirr! goes Spinner the cement mixer. And way, way, way behind them… rumble… goes Myrtle.',
  'Myrtle the steamroller is always last. Honk, honk! “Hurry up, Myrtle!” But Myrtle just mumbles her little road rhyme, the one she always mumbles: “Rumble, rumble, smooth.” Myrtle has never hurried in her whole long life, and she doesn’t plan to start.',
  'And Myrtle stops for every snail. Every single one. Today there’s one right in the middle of the road. His name is Gilbert, and he is going nowhere fast, but he is going there very bravely. Myrtle waits, and waits, and waits.',
  '“I can do forty miles an hour!” says Revvy, who tells everyone this, every single day, even the pigeons. He dumps the gravel quick as a wink. Spinner pours the concrete, spin, spin, splat! “Done already! Easy-peasy!”',
  '{name} tries out the new path on a little red scooter. Bump! Clatter! Wobble, wobble, wobble! “It’s much too bumpy!” says {name}, hopping off just in time. “The little scooters will tip right over.”',
  '“Easy. I’ll flatten it!” says Revvy, and zooms over the path at top speed. VROOM, bounce, VROOM, bounce! Now it’s even bumpier than before, with zigzag tire tracks all over it too. Spinner coughs politely. Revvy says, “Oops.”',
  'Then, at long, long last, along comes Myrtle, very, very slowly, with Gilbert riding safely on her roof. Rumble… rumble… rumble… The fast trucks roll their headlights. Spinner yawns an enormous cement-mixer yawn.',
  'Forward and back. Forward and back. Rumble, rumble, smooth. Rumble, rumble, smooth. Her big round roller presses every lump and every bump perfectly flat. Myrtle never hurries. Not once. Not even a teeny bit.',
  '{name} walks in front of Myrtle, looking very hard for bumps, like a detective. “One here, Myrtle!” Rumble. “One over there!” Rumble. Smooth, smooth, smooth. {name} finds tiny bumps that nobody else even noticed.',
  'Now the path is as smooth as a frozen pond on a winter morning. Whee! The little scooters glide and swoop all the way from the gate to the swings. Not one bump. Not one wobble. Not one!',
  'Revvy and Spinner roll up, very quietly for once. “How do you do it, Myrtle?” Myrtle smiles. “Rumble, rumble, smooth.” Revvy tries going slowly. He lasts four whole seconds. “Slow is HARD,” he gasps. “How do snails DO it?”',
  'At the grand opening, who goes down the new path first? Gilbert the snail, of course. It takes him all afternoon, and everybody waits, even Revvy, who only checks his speedometer twice. Hooray, Gilbert! Hooray, Myrtle! And hooray, {name}!',
];

export default {
  id: 'steamroller-who-rolled-too-slow',
  title: 'The Steamroller Who Rolled Too Slow',
  mood: 'daytime',
  genre: 'funny',
  voice: 'vehicle-friends',
  touches: ['vehicles-with-faces', 'slow-down'],
  blurb:
    'Myrtle the steamroller is always last on the road crew, mostly because she stops for every snail. But when the speedy trucks make the new playground path too bumpy for little scooters, slow and steady is just what it needs.',
  lesson: 'Slow and steady can do what fast can’t.',
  artStyle:
    'Chunky, cheerful construction-site picture-book art in thick crayon and flat cut-paper shapes with visible pencil grain: a sunny park with a half-built playground, orange cones, striped barriers, piles of grey gravel, a winding path from a green gate to bright swings. Myrtle is a big, rounded, sage-green steamroller with a huge silver roller, a sleepy-kind face and a little chimney puffing tiny clouds; Revvy is a skinny, bouncy red dump truck with racing stripes and a cheeky grin; Spinner is a plump yellow cement mixer with a spotted drum. Gilbert is a small brown snail with a curly shell who rides on Myrtle’s roof. Warm oranges, sage greens, sunny yellows; funny and gentle.',
  scenes: [
    'The road crew rolling into a park: Revvy and Spinner zooming, Myrtle far behind.',
    'The fast trucks honking at Myrtle, who hums calmly.',
    'Myrtle stopped in the road, waiting for Gilbert the snail to cross.',
    'Revvy dumping gravel and Spinner pouring concrete in a hurry.',
    '{name} wobbling on a red scooter over a bumpy path.',
    'Revvy zooming over the path, bouncing, leaving zigzag tracks.',
    'Myrtle arriving slowly with Gilbert riding on her roof; trucks rolling their headlights.',
    'Myrtle rolling forward and back, pressing the path flat.',
    '{name} walking in front pointing out the last little bumps.',
    'Little scooters gliding along the smooth path to the swings.',
    'Revvy trying to go slowly, straining; Spinner and Myrtle smiling.',
    'The grand opening ribbon; Gilbert the snail first down the path, everyone waiting.',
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
      ask: 'How should {name} help Gilbert the snail: hold up a stop sign, or carry him on a leaf?',
      options: [
        {
          icon: '🛑',
          label: 'Hold a stop sign',
          line: '{name} holds up a stop sign until Gilbert is safe.',
        },
        {
          icon: '🍃',
          label: 'Carry him on a leaf',
          line: '{name} carries Gilbert to safety on a big leaf.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} test the smooth new path: on a scooter, or on a balance bike?',
      options: [
        {
          icon: '🛴',
          label: 'On a scooter',
          line: '{name} zooms along on the little red scooter.',
        },
        { icon: '🚲', label: 'On a balance bike', line: '{name} glides along on a balance bike.' },
      ],
    },
  ],
} satisfies StarterStory;
