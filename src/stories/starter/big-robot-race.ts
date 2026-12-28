import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '{name} builds a robot. Bolt!',
  'Gizmo has a shiny robot.',
  'Bolt wobbles. Pop! Toast!',
  'Ready, set, GO!',
  'Bump, bump, chug, chug!',
  'Oh no! Gizmo’s wheel!',
  '“We can help!”',
  'Fix it together. Click!',
  'Zoom! Gizmo wins!',
  '“Well done, Gizmo!”',
  '“Thank you, friend!”',
  'Build together! Hooray!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Nova build a robot called Bolt, from a toaster and roller skates.',
  'Gizmo the raccoon has a shiny robot called Turbotron. It is very fast.',
  'Bolt is wobbly. Bolt is part toaster, so when Bolt gets excited, pop! Out comes toast.',
  'Race day on the moon! Ready, set, GO! Turbotron zooms ahead.',
  'Bolt is slow. Bolt bumps over the moon rocks. Every bump makes more toast. Pop, pop, toast!',
  'Then Turbotron gets stuck in a crater, a big hole in the moon. Its wheel falls off! Gizmo is sad.',
  '{name} stops the race for Bolt. “We have an extra wheel! Let’s help Gizmo.”',
  'They put the new wheel on together. Twist, twist, click! “You stopped for me?” says Gizmo. “Thank you!”',
  'Off they go again, side by side! It is very close. Turbotron wins by just a tiny bit!',
  '{name} feels sad, but says, “Well done, Gizmo! You were so fast!”',
  '“I couldn’t finish without you,” says Gizmo. So they stand on the stage together and share Bolt’s toast.',
  'Now Gizmo and {name} build a new robot together. It is part Bolt and part Turbotron. Hooray!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The Big Robot Race is coming! {name} and Nova the cat build a robot called Bolt, out of a toaster, a lampshade and roller skates.',
  'Gizmo the raccoon is building a robot too. His is called Turbotron 3000. It’s shiny and very, very fast. He practices every day.',
  '{name} worries. Bolt is wobbly, and when Bolt gets excited, pop! A slice of toast shoots out of the top.',
  'Race day on the moon! Ready, set, GO! Turbotron zooms ahead in a cloud of moon dust.',
  'Bolt chugs along, bumping over moon rocks. Every time Bolt goes over a bump, pop! Out flies another piece of toast.',
  'Halfway round, there’s Turbotron, stuck in a crater. One wheel has fallen off! Gizmo looks like he might cry.',
  '{name} stops Bolt. “We have a spare wheel! Let’s help him.” Nova says, “But we might lose.” {name} says, “Helping is more important.”',
  'So they fix Turbotron’s wheel together, twist, twist, click. Gizmo blinks. “You stopped for me? Thank you!”',
  'Off they go again, side by side! It’s close, so close, but Turbotron crosses the line first, just by a nose.',
  '{name} feels a little sad. But {name} walks over and shakes Gizmo’s paw. “Well done, Gizmo! Your robot is amazing.”',
  'Gizmo smiles. “I couldn’t have finished without you. Come up on the stage with me!” And they share Bolt’s toast.',
  'The judges give {name} a Good Sport medal. And now Gizmo and {name} are building a new robot together, called Toastotron!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'The Big Robot Race is coming to the moon! {name} and Nova the cat build a robot called Bolt, out of a toaster, a lampshade, two flashlights and a pair of roller skates. They test it, crash it, fix it and test it again.',
  'Gizmo the raccoon is building a robot too. His is called Turbotron 3000. It’s sleek and shiny and very, very fast. And Gizmo practices every single day.',
  '{name} looks at Bolt and worries. Bolt is a bit wobbly. And whenever Bolt gets excited, pop! A slice of hot toast shoots out of the top.',
  'Race day on the moon! The crowd cheers. Ready, set, GO! Turbotron zooms ahead in a big cloud of silvery moon dust.',
  'Bolt chugs along behind, bumping and bouncing over the moon rocks. Every time Bolt goes over a bump, pop! Out flies another piece of toast. The crowd giggles.',
  'Halfway round the track, there’s Turbotron, stuck at the bottom of a crater. One of its wheels has fallen right off! Gizmo is trying to fix it, but he looks like he might cry.',
  '{name} stops Bolt. “We have a spare wheel! Let’s help him.” Nova whispers, “But if we stop, we might lose.” {name} nods. “I know. But helping is more important.”',
  'So they climb down and fix Turbotron’s wheel together, twist, twist, click. Gizmo blinks in surprise. “You stopped your race for me? Thank you!”',
  'Off they go again, side by side, faster and faster! It’s close, so close, but Turbotron crosses the finish line first, just by the tip of its nose.',
  '{name} feels a little sad, and that’s okay. But {name} walks over and shakes Gizmo’s paw. “Well done, Gizmo! You practiced so hard, and your robot is amazing.”',
  'Gizmo smiles a big smile. “I couldn’t have finished without you. Come up on the winner’s stage with me!” And up on the stage, they share Bolt’s toast with the whole crowd.',
  'The judges give {name} a special medal for being the Best Sport. And now Gizmo and {name} are building a brand-new robot together for next year. It’s called Toastotron.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'The Big Robot Race is coming to the moon! {name} and Nova the cat build a robot called Bolt, out of a toaster, a lampshade, two flashlights and a pair of old roller skates. They test it, crash it, fix it and test it all over again.',
  'Gizmo the raccoon is building a robot too. His is called Turbotron 3000. It’s sleek and shiny and very, very fast. And Gizmo practices with it every single day, after school and before dinner.',
  '{name} looks at Bolt and worries. Bolt is a bit wobbly on the corners. And whenever Bolt gets excited, pop! A slice of hot buttered toast shoots out of the top.',
  'Race day on the moon! The crowd cheers and waves flags. Ready, set, GO! Turbotron zooms ahead in a big, swirling cloud of silvery moon dust.',
  'Bolt chugs along behind, bumping and bouncing over the moon rocks. Every time Bolt goes over a bump, pop! Out flies another piece of toast. The crowd giggles and tries to catch it.',
  'Halfway round the track, there’s Turbotron, stuck at the bottom of a crater. One of its wheels has fallen right off! Gizmo is trying to fix it, but his paws are shaking and he looks like he might cry.',
  '{name} stops Bolt. “We have a spare wheel! Let’s help him.” Nova whispers, “But if we stop, we might lose the race.” {name} nods. “I know. But helping is more important.”',
  'So they climb down and fix Turbotron’s wheel together, twist, twist, click, nice and tight. Gizmo blinks in surprise. “You stopped your own race for me? Thank you!”',
  'Off they go again, side by side, faster and faster, around the last bend! It’s close, so close, but Turbotron crosses the finish line first, just by the tip of its shiny nose.',
  '{name} feels a little sad, and that’s okay. But {name} walks over and shakes Gizmo’s paw. “Well done, Gizmo! You practiced so hard, and your robot is amazing.”',
  'Gizmo smiles a big smile. “I couldn’t have finished without you. Come up on the winner’s stage with me!” And up on the stage, they share Bolt’s toast with the whole cheering crowd.',
  'The judges give {name} a special medal for being the Best Sport. And now Gizmo and {name} are building a brand-new robot together for next year. It’s called Toastotron, and it makes jam too.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'The Big Robot Race is coming to the moon! {name} and Nova the cat build a robot called Bolt, out of a toaster, a lampshade, two flashlights and a pair of old roller skates. They test it, crash it, fix it and test it all over again, every evening for a month.',
  'Gizmo the raccoon is building a robot too. His is called Turbotron 3000. It’s sleek and shiny and very, very fast. And Gizmo practices with it every single day, after school and before dinner.',
  '{name} looks at Bolt and worries. Bolt is a bit wobbly on the corners. And whenever Bolt gets excited, pop! A slice of hot buttered toast shoots out of the top like a rocket.',
  'Race day on the moon! The crowd cheers and waves flags. Ready, set, GO! Turbotron zooms ahead in a big, swirling cloud of silvery moon dust, and disappears round the first bend.',
  'Bolt chugs along behind, bumping and bouncing over the moon rocks. Every time Bolt goes over a bump, pop! Out flies another piece of toast. The crowd giggles and tries to catch it.',
  'Halfway round the track, there’s Turbotron, stuck at the bottom of a crater. One of its wheels has fallen right off! Gizmo is trying to fix it, but his paws are shaking and he looks like he might cry.',
  '{name} stops Bolt. “We have a spare wheel! Let’s help him.” Nova whispers, “But if we stop, we might lose the race.” {name} nods. “I know. But helping is more important than winning.”',
  'So they climb down and fix Turbotron’s wheel together, twist, twist, click, nice and tight. Gizmo blinks in surprise. “You stopped your own race for me? Nobody’s ever done that. Thank you!”',
  'Off they go again, side by side, faster and faster, around the very last bend! It’s close, so close, but Turbotron crosses the finish line first, just by the tip of its shiny nose.',
  '{name} feels a little sad, and that’s okay. But {name} walks over and shakes Gizmo’s paw. “Well done, Gizmo! You practiced so hard, and your robot is amazing. You deserved it.”',
  'Gizmo smiles a big smile. “I couldn’t have finished without you. Come up on the winner’s stage with me!” And up on the stage, they share Bolt’s toast with the whole cheering crowd.',
  'The judges give {name} a special medal for being the Best Sport. And now Gizmo and {name} are building a brand-new robot together for next year. It’s called Toastotron, and it makes jam too.',
];

export default {
  id: 'big-robot-race',
  title: 'The Big Robot Race',
  mood: 'daytime',
  genre: 'robots',
  blurb:
    '{name} and Nova build a wobbly toast-popping robot for the Big Robot Race on the moon, and in the middle of the race, {name} has to choose between winning and helping.',
  lesson: 'Helping matters more than winning; be a good sport, and cheer for others when they win.',
  artStyle:
    'Bright, playful galaxy picture-book art in glowing gouache: a robot race track across the silvery moon with flags and a cheering crowd, a wobbly homemade robot built from a toaster, lampshade, flashlights and roller skates, a sleek shiny racing robot, moon dust clouds, flying toast, Earth in the sky, motion lines and sparkles, joyful and funny. Gizmo is a raccoon in goggles. Nova is a fluffy grey cat with a toolbox. The child wears a racing helmet.',
  scenes: [
    'The child and Nova building Bolt the robot from a toaster, lampshade, flashlights and roller skates.',
    'Gizmo the raccoon in goggles beside shiny Turbotron 3000.',
    'Wobbly Bolt popping a slice of toast out of the top; the child worried.',
    'The starting line on the moon; Turbotron zooming off in moon dust.',
    'Bolt bumping over moon rocks, toast flying; the crowd giggling.',
    'Turbotron stuck in a crater with a wheel off; Gizmo upset.',
    'The child stopping Bolt and holding up a spare wheel; Nova unsure.',
    'Everyone fixing Turbotron’s wheel together; Gizmo surprised and grateful.',
    'Bolt and Turbotron racing side by side; Turbotron winning by a nose.',
    'The child shaking Gizmo’s paw.',
    'Gizmo and the child on the winner’s stage sharing toast with the crowd.',
    'The child with a Best Sport medal; the child and Gizmo building Toastotron together.',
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
      ask: 'What horn should {name} give Bolt: “Honk-honk!” or “Beep-a-doodle-doo!”?',
      options: [
        {
          icon: '📯',
          label: '“Honk-honk!”',
          line: '{name} gives Bolt a horn that goes “Honk-honk!” Nova laughs.',
        },
        {
          icon: '🐓',
          label: '“Beep-a-doodle-doo!”',
          line: '{name} gives Bolt a horn that goes “Beep-a-doodle-doo!” Nova laughs.',
        },
      ],
    },
    {
      afterPage: 5,
      ask: 'How should {name} help Bolt go faster: flip the turbo switch, or sing Bolt’s favorite song?',
      options: [
        {
          icon: '🔘',
          label: 'Turbo switch',
          line: '{name} flips the turbo switch. Bolt whizzes forward, and pop! More toast.',
        },
        {
          icon: '🎶',
          label: 'Sing a song',
          line: '{name} sings Bolt’s favorite song, and Bolt chugs along happily. Pop! More toast.',
        },
      ],
    },
  ],
} satisfies StarterStory;
