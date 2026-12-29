import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Catch the wish, {name}!',
  'Step 1: jar. Missed!',
  'Step 2: fan! Whirr!',
  'Step 3: funnel.',
  'Step 4: train. Choo!',
  'Step 5: slide. Bell!',
  'So tall! Wobble.',
  'Blow! DING! Caught!',
  'Ozzie runs. CRASH!',
  'A wish in a jar.',
  'Open. Fly, wish!',
  'Ding-dong! Everyone!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'When you blow out a birthday candle, you make a wish. {name} thinks the wish flies away in the smoke! This year, {name} will catch it.',
  'Step 1: Get a jar. Hold it over the candle and blow. Oh no! The smoke goes around the jar. Missed!',
  'Step 2: Get a fan and a net. The fan blows the smoke into the net. But Ozzie the dog doesn’t like the fan. He hides!',
  'Step 3: Put a funnel under the net. Now the smoke will go down into the jar.',
  'Step 4: Get a toy train. It will take the jar away, so the wish is safe. Choo, choo!',
  'Step 5: Add a slide and a bell. The bell will ring when we catch the wish. “Is it done?” asks Cousin Ike. “Almost,” says {name}.',
  'Now the trap is as tall as the fridge! It wobbles a little.',
  'It’s {name}’s birthday! {name} makes a wish and blows out the candles. Whirr! Choo! DING! The jar is glowing. The wish is in there!',
  'But the fan blows on Ozzie’s ears. Ozzie runs away and bumps into the trap. It all falls down. CRASH!',
  'The jar is okay. The wish is still in there, glowing. Tap, tap! It wants to get out. A wish can’t come true in a jar!',
  'So {name} opens the lid. The wish flies up, up and out the window.',
  'Ding-dong! Who’s at the door? It’s all of {name}’s family and friends! That was the wish. And it came true!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Instructions, by {name}. Every birthday, the wish flies off in the candle smoke. This year, we catch it. You will need: one jar.',
  'Step 1: The Jar. Grandma Fen lights a practice candle. “Ta-da!” Hold the jar over it. Blow. The smoke curls right around it.',
  'Step 2: The Fan. A fan will blow the smoke into a net. Switch it on. Napkins fly. Ozzie the dog hides. Ozzie hates fans.',
  'Step 3: The Funnel. Put it under the net, over the jar. Now we have the jar, the fan, the net and the funnel.',
  'Step 4: The Train. A toy train carries the jar away, safe. The jar, the fan, the net, the funnel, the train. Choo!',
  'Step 5: a slide from the sofa, and a bell that rings when we catch it. Cousin Ike asks, “Is it done?” “Almost.”',
  'The trap is as tall as the fridge. The jar, the fan, the net, the funnel, the train, the slide, the bell. Warning: wobbly.',
  'The real birthday. Everyone sings. {name} makes a wish and blows. Whirr! Swoosh! Choo! DING! The jar glows gold. Caught!',
  'But the fan swings round and blows on Ozzie’s ears. Ozzie runs, bumps the table, and the whole trap topples. CRASH!',
  'The jar bounces once and lands in {name}’s hands. The wish is inside, glowing and tapping. Wishes can’t come true in jars.',
  'Last step, not in the instructions. {name} opens the lid. The wish floats up, out of the window, and away down the street.',
  'Ding-dong! Cousins, aunties, best friends, everyone {name} wished for. Ike asks, “Is it done?” {name} says, “Yes. It came true.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'INSTRUCTIONS, by {name}. Every birthday, the wish flies away in the candle smoke, and nobody knows where it goes. This year, we are catching it. You will need: one cake, some candles and one jar.',
  'Step 1: The Jar. Grandma Fen lights a practice candle on a cupcake. “Ta-da!” she says. She says that every time. Hold the jar over the candle. Blow. The smoke curls right around the jar. Missed.',
  'Step 2: The Fan. A fan will blow the smoke straight into a butterfly net. Switch it on HIGH. Napkins fly. Party hats fly. Ozzie the dog’s ears flap, and Ozzie hides under the table. Ozzie hates fans.',
  'Step 3: The Funnel. Put the kitchen funnel under the net, pointing into the jar. So now we have the jar, the fan, the net and the funnel. Little cousin Ike asks, “Is it done?” “No.”',
  'Step 4: The Train. A wind-up toy train will carry the jar away to safety, fast. So now we have the jar, the fan, the net, the funnel and the train. Choo! Grandma Fen lights another practice candle. “Ta-da!”',
  'Step 5: The Slide and the Bell. A slide from the sofa, for the train to roll down, and a bell to ring when the wish is caught. The jar, the fan, the net, the funnel, the train, the slide, the bell.',
  'The trap is as tall as the fridge. It hums. It creaks. Ike asks, “Is it done?” “Almost.” WARNING: may wobble. The jar, the fan, the net, the funnel, the train, the slide, the bell.',
  'Then it is the real birthday. Everyone sings. {name} closes both eyes, makes a wish and blows. Whirr goes the fan! Swoosh goes the net! Choo goes the train! DING! goes the bell. The jar glows gold. Caught!',
  'But the fan swings round and blows on Ozzie’s ears. Ozzie bolts out from under the table and bumps the leg. The whole trap wobbles, tips and topples, all at once. Jar, fan, net, funnel, train, slide, bell. CRASH!',
  'The jar bounces once on the soft pile and lands right in {name}’s hands. The wish is inside, glowing gold and gently tapping on the glass. And {name} understands: a wish can’t come true if it’s stuck in a jar.',
  'Step 7. It is not in the instructions. {name} unscrews the lid. The wish floats up, slow and shining, out through the open window, over the garden gate and away down the street.',
  'Ding-dong! The doorbell. Cousins from the city. Auntie from the train. Best friends from next door. Everyone {name} wished for is here. Ike asks, “Is it done?” “Yes,” says {name}. “It came true.” Grandma Fen: “Ta-da!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'INSTRUCTIONS, by {name}. Every birthday, the wish flies away in the candle smoke, and nobody knows where it goes. This year, we are catching it. You will need: one cake, some candles, one jar and a lot of patience.',
  'Step 1: The Jar. Grandma Fen lights a practice candle on a cupcake. “Ta-da!” she says. She says that every single time. Hold the jar over the candle. Blow. The smoke curls right around the jar, like it is laughing. Missed.',
  'Step 2: The Fan. A fan will blow the smoke straight into a butterfly net. Switch it on HIGH. Napkins fly. Party hats fly. Ozzie the dog’s ears flap like flags, and Ozzie hides under the table. Ozzie really hates fans.',
  'Step 3: The Funnel. Put the kitchen funnel under the net, pointing down into the jar. So now we have the jar, the fan, the net and the funnel. Little cousin Ike looks up from his crayons. “Is it done?” “No.”',
  'Step 4: The Train. A wind-up toy train will carry the jar away to safety, very fast. So now we have the jar, the fan, the net, the funnel and the train. Choo! Grandma Fen lights another practice candle. “Ta-da!”',
  'Step 5: The Slide and the Bell. A slide from the sofa, for the train to zoom down, and a bell to ring when the wish is caught. The jar, the fan, the net, the funnel, the train, the slide and the bell.',
  'The trap is as tall as the fridge now. It hums. It creaks. It leans a tiny bit to the left. Ike asks, “Is it done?” “Almost.” WARNING: may wobble. The jar, the fan, the net, the funnel, the train, the slide, the bell.',
  'Then it is the real birthday. Everyone sings, loudly and not quite together. {name} closes both eyes, makes a wish and blows. Whirr goes the fan! Swoosh goes the net! Choo goes the train! DING! goes the bell. The jar glows gold. Caught!',
  'But the fan swings round and blows on Ozzie’s ears. Ozzie bolts out from under the table and bumps the leg. The whole trap wobbles, tips and topples, all at once. Jar, fan, net, funnel, train, slide, bell. CRASH!',
  'The jar bounces once on the soft pile and lands right in {name}’s hands. The wish is inside, glowing gold and gently tapping on the glass, like a moth at a window. And {name} understands: a wish can’t come true while it’s stuck in a jar.',
  'Step 7. It is not in the instructions anywhere. {name} unscrews the lid. The wish floats up, slow and shining, out through the open window, over the garden gate and away down the street, toward something.',
  'Ding-dong! The doorbell. Cousins from the city. Auntie from the train. Best friends from next door. Everyone {name} wished for is here, all at once. Ike asks, “Is it done?” “Yes,” says {name}. “It came true.” Grandma Fen: “Ta-da!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'INSTRUCTIONS, by {name}. Every single birthday, the wish flies away in the candle smoke, and nobody knows where it goes or whether it gets there. This year, we are catching it. You will need: one cake, some candles, one jar and a lot of patience.',
  'Step 1: The Jar. Grandma Fen lights a practice candle on a cupcake. “Ta-da!” she says. She says that every single time she does anything. Hold the jar over the candle. Blow. The smoke curls right around the jar, like it is laughing at you. Missed.',
  'Step 2: The Fan. A fan will blow the smoke straight into a butterfly net. Switch it on HIGH. Napkins fly. Party hats fly. Ozzie the dog’s long ears flap like flags, and Ozzie hides under the table. Ozzie really, truly hates fans. Note this down.',
  'Step 3: The Funnel. Put the kitchen funnel under the net, pointing down into the jar. So now we have the jar, the fan, the net and the funnel. Little cousin Ike looks up from his crayons. “Is it done?” “No.” He goes back to his crayons.',
  'Step 4: The Train. A wind-up toy train will carry the jar away to safety, very fast, before the wish can escape. So now we have the jar, the fan, the net, the funnel and the train. Choo! Grandma Fen lights another practice candle. “Ta-da!”',
  'Step 5: The Slide and the Bell. A slide borrowed from the sofa cushions, for the train to zoom down, and a bicycle bell to ring when the wish is caught. The jar, the fan, the net, the funnel, the train, the slide and the bell.',
  'The trap is as tall as the fridge now. It hums. It creaks. It leans a tiny bit to the left, like it is listening. Ike asks, “Is it done?” “Almost.” WARNING: may wobble. The jar, the fan, the net, the funnel, the train, the slide, the bell.',
  'Then it is the real birthday. Everyone sings, loudly and not quite together. {name} closes both eyes, makes a wish and blows. Whirr goes the fan! Swoosh goes the net! Choo goes the train down the slide! DING! goes the bell. The jar glows gold. Caught!',
  'But the fan swings round on its stand and blows right on Ozzie’s ears. Ozzie bolts out from under the table and bumps the table leg. The whole trap wobbles, tips and topples, all at once. Jar, fan, net, funnel, train, slide, bell. CRASH!',
  'The jar bounces once on the soft pile and lands right in {name}’s hands. The wish is inside, glowing gold and gently tapping on the glass, like a moth at a window. And {name} suddenly understands: a wish can’t come true while it is stuck in a jar.',
  'Step 7. It is not in the instructions anywhere, which is how you know it is important. {name} unscrews the lid. The wish floats up, slow and shining, out through the open window, over the garden gate and away down the street, toward something.',
  'Ding-dong! The doorbell. Cousins from the city. Auntie from the early train. Best friends from next door. Everyone {name} secretly wished for is here, all at once, on the doorstep. Ike asks, “Is it done?” “Yes,” says {name}. “It came true.” Grandma Fen: “Ta-da!”',
];

export default {
  id: 'how-to-build-a-trap-for-a-birthday-wish',
  title: 'How to Build a Trap for a Birthday Wish',
  mood: 'daytime',
  genre: 'funny',
  voice: 'how-to',
  touches: ['talks-to-reader', 'pile-up'],
  blurb:
    'Every birthday, the wish flies off in the candle smoke. This year {name} has written instructions to catch it: a jar, a fan, a net, a funnel, a train, a slide and a bell. What could possibly go wrong? (Ozzie the dog hates fans.)',
  lesson: 'Some good things only happen when you let them go.',
  artStyle:
    'Busy, joyful cartoon art in felt-tip pen and flat bright color on graph-paper-style backgrounds, mixed with blueprint-blue diagram pages with numbered arrows and labels in a child’s handwriting: a cozy kitchen-living room with balloons and streamers, a birthday cake, and a towering, wobbling contraption of a jam jar, a desk fan, a butterfly net, a kitchen funnel, a wind-up toy train, a cushion slide and a bicycle bell. Grandma Fen has big glasses and holds a lighter wand high like a magician; little cousin Ike sits on the floor with crayons; Ozzie is a long-eared, worried basset-type dog who hides under the table. The wish is a small, glowing gold puff with two dot eyes. Party red, lemon yellow, blueprint blue and frosting pink.',
  scenes: [
    'A blueprint-style title page: INSTRUCTIONS by the child, with a sketch of a birthday cake and a jar.',
    'Grandma Fen lighting a practice candle with a flourish; the child holding a jar; smoke curling around it.',
    'A desk fan on high blowing napkins and party hats; Ozzie the long-eared dog hiding under the table.',
    'A diagram of the jar, fan, net and funnel; cousin Ike looking up from crayons.',
    'A wind-up toy train added to the contraption; Grandma Fen with another candle.',
    'A cushion slide and a bicycle bell added on top; the list growing.',
    'The whole contraption as tall as the fridge, leaning slightly, labeled WARNING: may wobble.',
    'Everyone singing around the cake; the child blowing; the machine whirring; the bell ringing; the jar glowing gold.',
    'The fan turning on Ozzie; Ozzie bolting; the contraption toppling onto a soft pile.',
    'The child holding the jar with a tiny glowing wish tapping on the glass.',
    'The child opening the lid; the gold wish floating out of the window and down the street.',
    'The front door open: cousins, an auntie with a suitcase and friends crowding in; Grandma Fen cheering.',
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
      ask: 'Which jar should {name} use to catch the wish?',
      options: [
        {
          icon: '🍓',
          label: 'The jam jar',
          line: '{name} picks the jam jar. Sticky, but strong. On to Step 1.',
        },
        {
          icon: '🥒',
          label: 'The pickle jar',
          line: '{name} picks the pickle jar. It smells of pickles. On to Step 1.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'The trap is wobbly. What should {name} put underneath it?',
      options: [
        {
          icon: '🛏️',
          label: 'All the pillows',
          line: '{name} piles every pillow in the house around the bottom. Just in case.',
        },
        {
          icon: '🫘',
          label: 'The big beanbag',
          line: '{name} drags the big beanbag underneath. Just in case.',
        },
      ],
    },
  ],
} satisfies StarterStory;
