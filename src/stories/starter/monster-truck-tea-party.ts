import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'VROOM! HONK!',
  'A fancy tea party!',
  '{name} brings cups.',
  'CRUNCH! CRUNCH!',
  'A puddle! SPLAT!',
  'Beep… boo-hoo.',
  'A little flag. Pinky up!',
  'Slow. Small. Soft.',
  'Giant teacups!',
  'Sip… sip… lovely.',
  'Stuck! Nudge, nudge.',
  'Hnk. Thank you!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Here come two big monster trucks! Their names are Crusher and Mudslide. VROOM! HONK!',
  '“We saw a tea party,” says Crusher. “It had tiny cups and tiny cakes. We want to have a fancy tea party too!” HONK!',
  '“I can help!” says {name}. {name} brings a wagon full of teacups, with a teapot and a cake.',
  'Crusher wants to pick up the cup. CRUNCH! Oops. The wheel is so big that it breaks the cup! Crusher tries again. CRUNCH! Oops.',
  'Mudslide sees a big puddle and drives right in. VROOM! Mud flies all over. SPLAT! It lands on the cake!',
  '“We can’t be fancy,” says Crusher. “We’re too big and too loud.” Beep. Now the trucks are sad.',
  '{name} looks at Mudslide. There’s a little flag on top. It sticks up, just like a pinky finger! Fancy people put up a pinky when they drink tea.',
  '“You CAN be fancy!” says {name}. “Put your flag up. Drive slowly. Take small sips. Honk softly.”',
  '“And big trucks need big teacups!” {name} finds a giant tub and fills it up. Now it won’t break!',
  'Sip… sip… The trucks drink very slowly, with their flags up. “Lovely,” says Crusher. They’re so fancy!',
  'Now it’s time to go home. But {name}’s wagon is stuck in the mud! Mudslide knows all about mud. One soft push, and it’s out!',
  '“Thank you!” says {name}. Crusher is so happy and wants to HONK! But Crusher holds it in. “Hnk,” says Crusher, very softly. “Thank YOU.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Down Gravel Road, past the haystacks and the bumpy bridge, two big monster trucks come rumbling. VROOM! HONK! It’s Crusher and Mudslide.',
  '“We saw a tea party through a cottage window,” says Crusher. “Tiny cups! Tiny cakes! We want one too!” HONK! (Crusher always honks when excited.)',
  '“I can help!” says {name}, and pulls a wagon to Bumpy Field with flowery teacups, a teapot and a cake.',
  'Crusher rolls up for a cup of tea. CRUNCH! Oops. Crusher tries again, very carefully. CRUNCH! Oops. Teacup crumbs everywhere.',
  'But there’s a puddle by the table, and Mudslide can never skip a puddle. VROOOM! Mud flies, and the cake goes SPLAT on Crusher’s windshield. Swish, swish go the wipers.',
  'The trucks’ engines droop. “Monster trucks can’t be fancy,” says Crusher, with a teeny-tiny beep. “We’re too big and too loud.”',
  'But {name} notices something small. On Mudslide’s roof, a little orange flag sticks straight up, just like a fancy pinky finger!',
  '“You CAN be fancy,” says {name}. “Pinky manners! Pinky up. Roll slow. Sip small. Honk soft. Say please.” Beep… please?',
  'And giant trucks need giant teacups. {name} finds the old water trough and a big washtub, and sets them out on the grass.',
  'Sip… sip… Crusher and Mudslide sip slowly, flags up high. “Lovely,” says Crusher. “Delightful,” says Mudslide. Not one single crunch.',
  'On the way home, {name}’s wagon wheel sinks deep in mud. Mudslide knows all about mud. One slow, gentle nudge, just so. Squelch, pop!',
  '“Thank you!” says {name}. Crusher is SO excited, a giant honk is coming… but Crusher holds it in. “Hnk,” says Crusher. “Thank you.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Down Gravel Road, past the haystacks, the red mailbox and the bumpy wooden bridge, two big monster trucks come rumbling along. VROOM! HONK! It’s Crusher and Mudslide, the biggest wheels on the farm.',
  '“We saw a tea party through the window of Rosebud Cottage,” says Crusher. “Tiny cups! Tiny cakes! Tiny napkins! We want a fancy tea party too!” HONK! HONK! (Crusher always honks when excited. Crusher is excited a lot.)',
  '“I can help!” says {name}, and pulls a little wagon out to Bumpy Field with flowery teacups, a teapot, a lace tablecloth and a strawberry cake.',
  'Crusher rolls up for a cup of tea. CRUNCH! Oops. Crusher backs up and tries again, very, very carefully. CRUNCH! Oops. There are teacup crumbs all over the grass.',
  'Mudslide rolls toward the cake, but there’s a puddle on the way, and Mudslide can never, ever skip a puddle. VROOOM! Mud flies, and the cake goes SPLAT on Crusher’s windshield. Swish, swish go the wipers.',
  'The trucks’ engines droop, and their headlights look down at the grass. “Monster trucks can’t be fancy,” says Crusher, with a teeny-tiny beep. “We’re too big, and we’re too loud.”',
  'But {name} notices something small. On top of Mudslide’s roof, a little orange flag on a stick points straight up at the sky, just like a fancy pinky finger at a tea party!',
  '“You CAN be fancy,” says {name}. “It’s called pinky manners. Pinky up. Roll slow. Sip small. Honk soft. And always say please.” The trucks try it. Beep… please?',
  'And giant trucks need giant teacups. {name} finds the old water trough by the barn and a big tin washtub, and sets them out on the grass like two giant teacups.',
  'Sip… sip… Crusher and Mudslide sip very slowly, their little flags held high. “Lovely,” says Crusher. “Delightful,” says Mudslide. Not one single crunch all afternoon.',
  'On the way home, {name}’s wagon wheel sinks deep in a muddy rut. Stuck! Lucky for {name}, Mudslide knows everything about mud. Slow and gentle, pinky manners on, one nudge, just so. Squelch… pop!',
  '“Thank you!” says {name}. Crusher is SO excited that a giant HONK is coming… but Crusher holds it in, and in. “Hnk,” says Crusher, very small. “Thank you.” And off they roll, very slowly.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Down Gravel Road, past the haystacks, the red mailbox and the bumpy wooden bridge, two big monster trucks come rumbling along. VROOM! HONK! It’s Crusher and Mudslide, the biggest, bounciest wheels on the whole farm.',
  '“We saw a tea party through the window of Rosebud Cottage,” says Crusher, revving with excitement. “Tiny cups! Tiny cakes! Tiny folded napkins! We want a fancy tea party too!” HONK, HONK! Crusher always honks when excited, and Crusher is excited a lot.',
  '“I can help!” says {name}, and pulls a little wagon out to Bumpy Field, loaded with flowery teacups, a round teapot, a lace tablecloth and a tall pink strawberry cake.',
  'Crusher rolls up for a cup of tea. CRUNCH! Oops. Crusher backs up and tries again, very, very carefully, holding a big engine breath. CRUNCH! Oops. There are teacup crumbs all over the grass.',
  'Mudslide rolls toward the cake, but there’s a puddle on the way, and Mudslide has never, ever skipped a puddle. VROOOM! Mud flies, the tablecloth flaps away like a ghost, and the cake goes SPLAT on Crusher’s windshield. Swish, swish go the wipers.',
  'The trucks’ engines droop, and their headlights look sadly down at the grass. “Monster trucks can’t be fancy,” says Crusher, with a teeny-tiny beep. “We’re too big, and we’re much too loud.”',
  'But {name} notices something small. On top of Mudslide’s muddy roof, a little orange flag on a bendy stick points straight up at the sky, exactly like a fancy pinky finger at a tea party!',
  '“You CAN be fancy,” says {name}. “It’s called pinky manners. Pinky up. Roll slow. Sip small. Honk soft. And always say please.” The trucks try it, very quietly. Beep… please?',
  'And giant trucks need giant teacups. {name} finds the old water trough by the barn and a big dented washtub, and sets them out on the grass like two enormous teacups on two invisible saucers.',
  'Sip… sip… Crusher and Mudslide sip very slowly, their little flags held high. “Lovely,” says Crusher. “Simply delightful,” says Mudslide. There is not one single crunch all afternoon.',
  'On the way home, {name}’s wagon wheel sinks deep in a muddy rut. Stuck! Lucky for {name}, Mudslide knows everything about mud. Slow and gentle, pinky manners on, Mudslide gives the wagon the tiniest nudge. Squelch… pop!',
  '“Thank you!” says {name}. Crusher is SO excited that a giant HONK is coming up… but Crusher holds it in, and in, and in. “Hnk,” says Crusher, very small. “Thank you.” And off they roll, flags up.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Down Gravel Road, past the haystacks, the red mailbox and the bumpy wooden bridge, two big monster trucks come rumbling along. VROOM! HONK! It’s Crusher and Mudslide, the biggest, bounciest, muddiest wheels on the whole farm, and they have a plan.',
  '“We saw a tea party through the window of Rosebud Cottage,” says Crusher, revving with excitement. “Tiny cups! Tiny cakes! Tiny folded napkins shaped like swans! We want a fancy tea party too!” HONK, HONK, HONK! Crusher always honks when excited, and Crusher is excited about almost everything.',
  '“I can help!” says {name}, and pulls a little wagon out to Bumpy Field, loaded with flowery teacups, a round blue teapot, a lace tablecloth and a tall pink strawberry cake with a cherry on top.',
  'Crusher rolls up for a cup of tea. CRUNCH! Oops. Crusher backs up and tries again, very, very carefully, holding one big engine breath. CRUNCH! Oops. Now there are teacup crumbs sprinkled all over the grass like confetti.',
  'Mudslide rolls toward the cake, but there’s a lovely brown puddle on the way, and Mudslide has never once skipped a puddle. VROOOM! Mud flies, the tablecloth flaps away across the field like a runaway ghost, and the cake goes SPLAT, right on Crusher’s windshield. Swish, swish go the wipers.',
  'The trucks’ engines droop, and their headlights look sadly down at the trampled grass. “Monster trucks can’t be fancy,” says Crusher, with a teeny-tiny beep. “We’re too big, we’re much too loud, and we’re always muddy.”',
  'But {name} notices something small. On top of Mudslide’s muddy roof, a little orange safety flag on a bendy stick points straight up at the sky, exactly like a fancy pinky finger lifted at a very fancy tea party!',
  '“You CAN be fancy,” says {name}. “It’s called pinky manners. Pinky up. Roll slow. Sip small. Honk soft. And always say please.” The trucks try it, very quietly, as quietly as monster trucks can. Beep… please?',
  'And giant trucks need giant teacups. {name} finds the old water trough by the barn and a big dented washtub, and sets them out on the grass like two enormous teacups on two invisible saucers, ready for pouring.',
  'Sip… sip… Crusher and Mudslide sip very slowly, their little flags held high. “Lovely,” says Crusher. “Simply delightful,” says Mudslide. And all afternoon long, there is not one single crunch. Not even a tiny one.',
  'On the way home, {name}’s wagon wheel sinks deep in a muddy rut. Stuck! Lucky for {name}, Mudslide knows everything there is to know about mud. Slow and gentle, pinky manners on, Mudslide gives the wagon the tiniest, most careful nudge. Squelch… pop!',
  '“Thank you!” says {name}. Crusher is SO excited that a giant HONK is coming up… but Crusher holds it in, and in, and in. “Hnk,” says Crusher, very small. “Thank you.” And off they roll down Gravel Road, like two enormous, muddy gentlemen.',
];

export default {
  id: 'monster-truck-tea-party',
  title: 'The Monster Truck Tea Party',
  mood: 'daytime',
  genre: 'funny',
  voice: 'vehicle-friends',
  touches: ['vehicles-with-faces', 'silly-food'],
  blurb:
    'Two huge monster trucks want a fancy tea party, but teacups crunch and cake splats, until {name} teaches them pinky manners.',
  lesson: 'Being gentle is something anyone can learn, even the biggest and loudest.',
  artStyle:
    'Sunny, chunky country-road picture-book art in soft gouache with crayon texture: rolling green fields, round haystacks, a red mailbox, a bumpy wooden bridge, a weathered barn with an old water trough and a dented tin washtub. Crusher is a big cherry-red monster truck with huge black tires, round headlight eyes and a wide chrome-bumper smile; Mudslide is a chocolate-brown monster truck splattered with mud, with a little orange safety flag on a bendy stick on the roof. Flowery china teacups, a round blue teapot, a lace tablecloth and a tall pink strawberry cake. Cheerful palette of cherry red, mud brown, buttercup yellow and meadow green, with big sound words (VROOM, CRUNCH, SPLAT). Funny and warm, nothing scary.',
  scenes: [
    'Crusher and Mudslide rumbling down Gravel Road past haystacks.',
    'The two trucks peeking through a cottage window at a tiny tea party.',
    '{name} pulling a wagon full of teacups and a pink cake to Bumpy Field.',
    'Crusher’s big tire crunching a flowery teacup; crumbs on the grass.',
    'Mudslide splashing through a puddle; cake splatted on Crusher’s windshield.',
    'The two trucks drooping sadly, headlights looking down.',
    '{name} pointing at Mudslide’s little orange flag sticking up like a pinky.',
    '{name} showing pinky manners; the trucks trying very quietly.',
    'A water trough and a washtub set out as giant teacups.',
    'The trucks sipping slowly, flags held high.',
    'The trucks gently nudging {name}’s wagon out of the mud.',
    'Crusher holding in a giant honk; the trucks rolling off slowly, flags up.',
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
      ask: 'Who should {name} pour tea for first: big red Crusher, or muddy Mudslide?',
      options: [
        {
          icon: '🚚',
          label: 'Crusher first',
          line: '{name} pours a cup for Crusher first. Here it comes…',
        },
        {
          icon: '🛻',
          label: 'Mudslide first',
          line: '{name} pours a cup for Mudslide, but Crusher rolls in first!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} pour in the giant teacups: rain tea, or puddle tea?',
      options: [
        {
          icon: '🌧️',
          label: 'Clear rain tea',
          line: '{name} pours bucket after bucket of clear rain tea.',
        },
        {
          icon: '🟤',
          label: 'Muddy puddle tea',
          line: '{name} pours muddy puddle tea. The trucks’ favorite!',
        },
      ],
    },
  ],
} satisfies StarterStory;
