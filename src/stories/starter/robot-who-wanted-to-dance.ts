import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Clank lifts boxes. Beep, boop.',
  'Music! Tap, tap, tap.',
  'Clunk! Clank falls down.',
  'Hello, Clank! says {name}.',
  'Wiggle! Sway! Oops!',
  '“I’m too stiff.”',
  '“Dance like you!”',
  'Zip! Zap! Beep! Boop!',
  'The Moon Disco!',
  'Everyone does the robot!',
  'A shiny trophy!',
  'Beep-boop boogie!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Clank the robot works in a box factory. Lift, stack, beep, boop.',
  'One day, music comes in the window. Clank’s foot taps. Tap, tap!',
  'Clank tries to dance. CLUNK! The other robots say, “Robots don’t dance.”',
  'That night, {name} and Lumi find Clank trying to twirl in the park.',
  '{name} helps. Lumi shows a wiggle. Nova shows a sway. Clank falls over.',
  '“My moves are too stiff,” says Clank sadly.',
  '{name} says, “Don’t dance like us. Dance like you!”',
  'Clank tries. Zip-zap arms! Beep-boop head! It looks amazing!',
  'At the Moon Disco, Clank is nervous. {name} dances right beside Clank.',
  'Soon everyone copies Clank’s moves. Even the factory robots dance!',
  'Clank wins the Most Original trophy. Hooray!',
  'Now every Friday is dance day at the factory. Beep-boop boogie!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Clank the robot works in the Star City box factory. All day long it’s lift, stack, beep, boop. Lift, stack, beep, boop.',
  'One day, music drifts in through the factory window. Clank’s metal foot starts to tap all by itself. Tap, tap, tap!',
  'Clank tries a spin. CLUNK! Down goes Clank with a crash. The other robots shake their heads. “Robots don’t dance. Back to work.”',
  'That night, {name} and Lumi the fox find Clank alone in the park, trying to twirl under the stars, and falling over.',
  '{name} says, “We’ll help you!” Lumi shows Clank a tail wiggle. Nova shows a graceful sway. But Clank wobbles and tips right over.',
  'Clank sits on the grass. “My moves are all jerky and stiff,” Clank says. “I’ll never dance like you.”',
  '{name} has an idea. “Then don’t dance like us. Dance like YOU! Show us your robot moves.”',
  'So Clank tries. Zip-zap arms! Beep-boop head! Stop-and-go legs! Everyone stares. It looks amazing!',
  'At the Moon Disco dance contest, Clank is nervous and freezes. So {name} jumps up and does the robot moves right beside Clank.',
  'Soon everyone is copying them. Zip, zap, beep, boop! Even the factory robots come in and join the dance!',
  'The judges give Clank a shiny trophy that says MOST ORIGINAL. Clank’s lights blink in every color.',
  'Now every Friday is dance day at the factory, and Clank teaches everyone the robot. Beep-boop boogie!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Clank the robot works in the Star City box factory, with a hundred other robots. All day long it’s lift, stack, beep, boop. Lift, stack, beep, boop. It’s the same, every single day.',
  'But one day, music drifts in through the factory window, a bouncy, happy tune. Clank’s metal foot starts to tap, all by itself. Tap, tap, tap! Clank’s lights start to blink in time.',
  'Clank tries a twirl, right there between the boxes. CLUNK! Down goes Clank with an enormous crash. The other robots shake their square heads. “Robots don’t dance. Back to work.”',
  'That night, {name} and Lumi the fox are walking through the park when they see Clank all alone under the stars, trying to twirl, and falling over again and again.',
  '“We’ll help you!” says {name}. Lumi teaches Clank a tail wiggle, but Clank wiggles so hard two bolts fly off. Nova the cat teaches a graceful sway, but Clank sways, tips and lands with a clang.',
  'Clank sits on the grass, lights dim. “My moves are all jerky and stiff,” Clank says. “I’ll never dance like you. Maybe the other robots are right.”',
  '{name} has an idea. “Wait! Don’t try to dance like us. Dance like YOU! Show us how a robot would dance.”',
  'So Clank stands up and tries. Zip-zap arms! Beep-boop head! Stop-and-go legs! Click-whirr spin! Everyone stares, mouths open. It looks absolutely amazing!',
  'At the Moon Disco dance contest, the lights are bright and the crowd is huge. Clank freezes with nerves. So {name} jumps up and starts doing the robot moves right beside Clank.',
  'Soon everyone is copying them. Zip, zap, beep, boop! The whole disco is doing the robot. Then the factory robots march in, and they start dancing too!',
  'The judges give Clank a shiny golden trophy that says MOST ORIGINAL MOVES. Clank’s lights blink in every color of the rainbow.',
  'Now every Friday is dance day at the factory. At lunchtime, the music goes on, and Clank teaches everyone the robot. Beep-boop boogie, all together!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Clank the robot works in the Star City box factory, with a hundred other robots. All day long it’s lift, stack, beep, boop. Lift, stack, beep, boop. It’s exactly the same, every single day.',
  'But one day, music drifts in through the factory window, a bouncy, happy, jumpy tune. Clank’s metal foot starts to tap, all by itself. Tap, tap, tap! Clank’s lights start to blink in time.',
  'Clank tries a twirl, right there between the boxes. CLUNK! Down goes Clank with an enormous crash. The other robots shake their square heads. “Robots don’t dance. Back to work, please.”',
  'That night, {name} and Lumi the fox are walking through the park when they see Clank all alone under the stars, trying to twirl, and falling over again and again and again.',
  '“We’ll help you!” says {name}. Lumi teaches Clank a tail wiggle, but Clank wiggles so hard that two bolts fly off. Nova the cat teaches a graceful sway, but Clank sways, tips and lands with a clang.',
  'Clank sits on the grass, lights dim and sad. “My moves are all jerky and stiff,” Clank says. “I’ll never dance like you. Maybe the other robots are right.”',
  '{name} has an idea. “Wait! Don’t try to dance like us. Dance like YOU! Show us how a robot would dance, if a robot was the best dancer in the world.”',
  'So Clank stands up and tries. Zip-zap arms! Beep-boop head! Stop-and-go legs! Click-whirr spin! Everyone stares, mouths wide open. It looks absolutely amazing!',
  'At the Moon Disco dance contest, the lights are bright and the crowd is huge. Clank freezes with nerves, lights flickering. So {name} jumps up and starts doing the robot moves right beside Clank.',
  'Soon everyone is copying them. Zip, zap, beep, boop! The whole disco is doing the robot. Then the factory robots march in, one, two, one, two, and they start dancing too!',
  'The judges give Clank a shiny golden trophy that says MOST ORIGINAL MOVES. Clank’s lights blink in every color of the rainbow, and maybe a few new ones.',
  'Now every Friday is dance day at the factory. At lunchtime, the music goes on, and Clank teaches everyone the robot, even the boss. Beep-boop boogie, all together!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Clank the robot works in the Star City box factory, with a hundred other robots. All day long it’s lift, stack, beep, boop. Lift, stack, beep, boop. It’s exactly the same, every single day, and nobody ever wonders why.',
  'But one day, music drifts in through the factory window, a bouncy, happy, jumpy tune. Clank’s metal foot starts to tap, all by itself. Tap, tap, tap! Clank’s lights start to blink in time with the beat.',
  'Clank tries a twirl, right there between the stacks of boxes. CLUNK! Down goes Clank with an enormous crash. The other robots shake their square heads. “Robots don’t dance. Back to work, please.”',
  'That night, {name} and Lumi the fox are walking through the park when they see Clank all alone under the stars, trying to twirl, and falling over again and again and again.',
  '“We’ll help you!” says {name}. Lumi teaches Clank a tail wiggle, but Clank wiggles so hard that two bolts fly off into the bushes. Nova the cat teaches a graceful sway, but Clank sways, tips and lands with a clang.',
  'Clank sits on the grass, lights dim and sad. “My moves are all jerky and stiff,” Clank says. “I’ll never dance like you. Maybe the other robots are right about me.”',
  '{name} has an idea. “Wait! Don’t try to dance like us. Dance like YOU! Show us how a robot would dance, if a robot was the very best dancer in the whole world.”',
  'So Clank stands up and tries. Zip-zap arms! Beep-boop head! Stop-and-go legs! Click-whirr spin! Everyone stares, mouths wide open. It looks absolutely, totally amazing!',
  'At the Moon Disco dance contest, the lights are bright and the crowd is huge. Clank freezes with nerves, lights flickering on and off. So {name} jumps up and starts doing the robot moves right beside Clank.',
  'Soon everyone is copying them. Zip, zap, beep, boop! The whole disco is doing the robot. Then the factory robots march in, one, two, one, two, and they start dancing too, a little stiffly at first!',
  'The judges give Clank a shiny golden trophy that says MOST ORIGINAL MOVES. Clank’s lights blink in every color of the rainbow, and maybe a few brand-new colors nobody has ever seen.',
  'Now every Friday is dance day at the factory. At lunchtime, the music goes on, and Clank teaches everyone the robot, even the very serious boss. Beep-boop boogie, all together!',
];

export default {
  id: 'robot-who-wanted-to-dance',
  title: 'The Robot Who Wanted to Dance',
  mood: 'daytime',
  genre: 'robots',
  blurb:
    'Clank the factory robot hears music for the first time and wants to dance, but every move ends in a CLUNK, until {name} helps Clank find moves nobody else could do.',
  lesson: 'You don’t have to be like everyone else; your own way can be wonderful.',
  artStyle:
    'Bright, playful galaxy picture-book art in glowing gouache with a retro-futuristic feel: a shiny Star City box factory full of square robots, a friendly round-and-boxy robot with blinking colored lights, a starry park at night, a Moon Disco with a glittering disco ball and colored spotlights, motion lines and music notes, joyful and funny. Lumi is a small orange fox with a softly glowing tail; Nova a fluffy grey cat. The child wears sneakers and a silver jacket at the disco.',
  scenes: [
    'Clank the robot in a busy box factory, lifting and stacking among a hundred square robots.',
    'Music notes drifting in through a window; Clank’s foot tapping and lights blinking.',
    'Clank crashing down mid-twirl; other robots shaking their heads.',
    'Clank alone in a starry park trying to twirl; the child and Lumi watching.',
    'Lumi teaching a tail wiggle with bolts flying off Clank; Nova teaching a sway as Clank tips over.',
    'Clank sitting sadly on the grass, lights dim.',
    'The child with an idea, pointing at Clank.',
    'Clank doing zip-zap robot moves; everyone amazed.',
    'The Moon Disco with a glittering disco ball; Clank frozen; the child dancing beside Clank.',
    'The whole disco doing the robot; factory robots marching in to dance.',
    'Clank holding a golden MOST ORIGINAL MOVES trophy, lights blinking every color.',
    'Friday dance day at the factory; Clank teaching the robot to everyone, even the boss.',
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
      ask: 'How should {name} say hello to Clank: with a robot wave that goes “beep boop,” or a big friendly smile?',
      options: [
        {
          icon: '🤖',
          label: '“Beep boop” wave',
          line: '{name} waves with stiff robot arms. “Beep boop, hello!” Clank’s lights blink happily.',
        },
        {
          icon: '😊',
          label: 'A friendly smile',
          line: '{name} gives Clank a big, friendly smile. Clank’s lights blink happily.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} wear to the Moon Disco: sparkly sunglasses, or a shiny silver jacket?',
      options: [
        {
          icon: '🕶️',
          label: 'Sparkly sunglasses',
          line: '{name} puts on sparkly sunglasses. Very cool.',
        },
        {
          icon: '🥈',
          label: 'Silver jacket',
          line: '{name} zips up a shiny silver jacket, so {name} and Clank match.',
        },
      ],
    },
  ],
} satisfies StarterStory;
