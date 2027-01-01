import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“READY!” “Not ready.”',
  'Polish, polish. Shiny!',
  'Ploop! Burr floats!',
  '“Too wet,” says Moose.',
  'Polish, polish, polish.',
  '“Never ready.” Sigh.',
  '{name}: “One small step.”',
  'Knees in. Brrr!',
  'One… two…',
  'SPLASH! A rainbow!',
  'Biggest splash ever!',
  '“Not ready again!”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Today everyone will jump in the pond! “I’m READY!” says Burr the porcupine. “I am not ready,” says Moose.',
  '“I have to clean my antlers first,” says Moose. Rub, rub! Now they are so shiny that Myrtle the turtle puts on sunglasses.',
  'Burr jumps. Ploop! It’s a tiny splash. Burr pops right back up. “I float!”',
  '“Your turn, Moose!” “But the water looks too wet,” says Moose. “Water is always wet!” says Burr.',
  '“And my knees are wobbly,” says Moose. Moose is scared to jump. So he cleans the rock, too.',
  '“I will never be ready,” says Moose. He sits down. He is sad. Burr sits down next to him.',
  '“You don’t have to do it all at once,” says {name}. “Just take one small step.”',
  'Then Moose puts his knees in. “It’s cold!” he says. “But it’s okay.” He takes a big breath.',
  '“Let’s count to three, and then jump,” says {name}. “One… two…” “Is it three yet?” asks Moose.',
  'THREE! Moose jumps! SPLASH! The sun shines on the water and on his shiny antlers. It makes a rainbow!',
  '“That was the biggest splash ever!” says Myrtle. Now Burr is very, very wet.',
  '“Next year, I won’t be ready again,” says Moose. “And I’ll jump anyway!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Big Jump Day at Bramblewick Pond! “I’m READY!” says Burr the porcupine. “I am not ready,” says Moose.',
  '“My antlers need polishing first.” Polish, polish, polish. They shine so bright that Myrtle the turtle puts on sunglasses.',
  'Burr jumps first. Ploop! A tiny splash. Burr bobs up like a cork. “My quills are hollow! I always float!”',
  '“Your turn, Moose!” calls Burr. Moose looks at the pond. “The water looks too wet.” “Moose. Water is always wet.”',
  '“And my knees are wobbly. And a fish might say hello.” Moose polishes the jumping rock until it gleams.',
  '“I will never, ever be ready,” says Moose, and sits down on the shiny rock. Burr sits down too. “Oh, Moose.”',
  '{name} sits down next to them. “You don’t have to be ready for the whole jump,” says {name}. “Just one small step.”',
  'Next, both knees. “Cold!” says Moose. “Very cold. But… okay.” Moose takes a big breath in, and a slow breath out.',
  '“Now let’s count,” says {name}. “One…” “One,” says Moose. “Two…” “Two,” says Moose. “Is it three yet?”',
  'THREE! Moose jumps! SPLASH! The sun hits those shiny antlers, and a rainbow sparkles over the whole pond!',
  '“The biggest splash in Bramblewick history!” says Myrtle, taking off her sunglasses. Burr is very, very wet.',
  '“Next year,” says Moose, dripping and grinning, “I am going to be not ready again. And then I’m going to jump.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Big Jump Day at Bramblewick Pond! Everyone lines up on the bank. “I’m READY!” says Burr the porcupine, before anyone asks. “I am not ready,” says Moose.',
  '“My antlers need polishing first.” Polish, polish, polish. Moose polishes when he’s nervous. They shine so bright that Myrtle the turtle, the judge, has to put on sunglasses.',
  'Burr jumps first. “READY!” Ploop! A tiny splash, like a pebble. Burr bobs straight back up like a cork. “My quills are hollow, Moose! I always float!”',
  '“Your turn, Moose!” calls Burr. Moose looks down at the pond. “The water looks too wet.” Burr blinks. “Moose. Water is always wet. That’s its whole job.”',
  '“And my knees are wobbly. And a cloud might fall in. And a fish might say hello.” Moose polishes the jumping rock, and polishes it, until it gleams like a mirror.',
  '“I will never, ever be ready,” says Moose, and sits down on the shiny rock with a bump. Burr climbs out and sits down too, dripping. “Oh, Moose.”',
  '{name} sits down next to them. “You don’t have to be ready for the whole jump,” says {name}. “You only have to be ready for one small step. Then the next one.”',
  'Next, both knees. “Cold!” says Moose. “Very, very cold. But… okay.” {name} shows Moose how to take a big breath in, and a long, slow breath out.',
  '“Now let’s count together,” says {name}. “One…” “One,” says Moose. “Two…” “Two,” says Moose, very quietly. “Is it… is it three yet?”',
  'THREE! Moose jumps! SPLASH! A wave rolls across the whole pond. The sun hits those shiny, shiny antlers, and a rainbow sparkles over Bramblewick Pond!',
  '“The biggest splash in Bramblewick history!” says Myrtle, taking off her sunglasses. Burr is very, very wet, and floating on his back, laughing. “READY for that? No!”',
  '“Next year,” says Moose, dripping and grinning, “I am going to be not ready again. And then I’m going to jump anyway.” {name} cheers. Burr cheers. Myrtle polishes her sunglasses.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Big Jump Day at Bramblewick Pond! Everyone lines up on the muddy bank in their best swim things. “I’m READY!” says Burr the porcupine, before anyone even asks. “I am not ready,” says Moose.',
  '“My antlers need polishing first.” Polish, polish, polish. Moose always polishes things when he’s nervous. His antlers shine so bright that Myrtle the turtle, the judge, has to put on sunglasses.',
  'Burr jumps first. “READY!” Ploop! A tiny splash, like a dropped pebble. Burr bobs straight back up like a cork. “My quills are hollow, Moose! Porcupines float! Come on in!”',
  '“Your turn, Moose!” calls Burr. Moose looks down at the pond for a long time. “The water looks too wet.” Burr blinks. “Moose. Water is always wet. That’s its whole job.”',
  '“And my knees are wobbly. And a cloud might fall in. And a fish might say hello, and I won’t know what to say back.” Moose polishes the jumping rock until it gleams like a mirror.',
  '“I will never, ever be ready,” says Moose, and sits down on the shiny rock with a sad bump. Burr climbs out of the pond and sits down next to him, dripping. “Oh, Moose. I’m sorry.”',
  '{name} sits down next to them both. “You don’t have to be ready for the whole jump at once,” says {name}. “You only have to be ready for one small step. Then the next one. Then the next.”',
  'Next, both knees. “Cold!” says Moose. “Very, very cold. But… okay.” {name} shows Moose how to take a big breath in, like smelling pancakes, and a long, slow breath out, like blowing on soup.',
  '“Now let’s count together,” says {name}. “One…” “One,” says Moose. “Two…” “Two,” says Moose, very quietly, holding his breath. “Is it… is it three yet?”',
  'THREE! Moose jumps! SPLASH! A wave rolls across the whole pond and knocks Burr head over tail. The sun hits those shiny, shiny antlers, and a rainbow sparkles over Bramblewick Pond!',
  '“The biggest splash in Bramblewick history!” says Myrtle, taking off her sunglasses to see it better. Burr is very, very wet, floating on his back and laughing. “I was NOT ready for that!”',
  '“Next year,” says Moose, dripping and grinning, “I am going to be not ready again. And then I’m going to jump anyway.” {name} cheers. Burr cheers. Myrtle polishes her sunglasses, just in case.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s Big Jump Day at Bramblewick Pond! Everyone lines up on the muddy bank in their best swim things, and Moose wears a swim cap stretched over his antlers. “I’m READY!” says Burr the porcupine, before anyone even asks. “I am not ready,” says Moose.',
  '“My antlers need polishing first.” Polish, polish, polish. Moose always polishes things when he’s nervous: hooves, pebbles, once a whole fence. His antlers shine so bright that Myrtle the turtle, the judge, has to put on sunglasses.',
  'Burr jumps first. “READY!” Ploop! A tiny splash, like a dropped pebble. Burr bobs straight back up like a cork. “My quills are hollow, Moose! Porcupines float! It’s true! Come on in, it’s lovely!”',
  '“Your turn, Moose!” calls Burr. Moose looks down at the pond for a long, long time. “The water looks too wet.” Burr blinks, twice. “Moose. Water is always wet. That’s its whole job. It’s very good at it.”',
  '“And my knees are wobbly. And a cloud might fall in. And a fish might say hello, and I won’t know what to say back.” Moose polishes the jumping rock, and polishes it, and polishes it, until it gleams like a mirror.',
  '“I will never, ever be ready,” says Moose, and sits down on the shiny rock with a sad bump. Burr climbs out of the pond and sits down right next to him, dripping. “Oh, Moose. I didn’t know it felt that big.”',
  '{name} sits down next to them both. “You don’t have to be ready for the whole jump at once,” says {name}. “You only have to be ready for one small step. Then the next one. Then the next. Steps are small. You can do small.”',
  'Next, both knees. “Cold!” says Moose. “Very, very cold. But… okay.” {name} shows Moose how to take a big breath in, like smelling pancakes, and a long, slow breath out, like blowing on hot soup. Moose does it three times.',
  '“Now let’s count together,” says {name}. “One…” “One,” says Moose. “Two…” “Two,” says Moose, very quietly, holding his breath and both his ears very still. “Is it… is it three yet?”',
  'THREE! Moose jumps! SPLASH! A wave rolls across the whole pond and knocks Burr head over tail. The sun hits those shiny, shiny, much-polished antlers, and a rainbow sparkles right across Bramblewick Pond!',
  '“The biggest splash in Bramblewick history!” says Myrtle, taking off her sunglasses to see it better, and hanging a shell medal on Moose. Burr is very, very wet, floating on his back and laughing. “I was NOT ready for that!”',
  '“Next year,” says Moose, dripping and grinning, “I am going to be not ready again. And then I’m going to jump anyway.” {name} cheers. Burr cheers. Myrtle polishes her sunglasses, just in case Moose polishes anything else.',
];

export default {
  id: 'moose-is-not-ready',
  title: 'Moose Is Not Ready',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'feelings-strategy'],
  blurb:
    'It’s Big Jump Day at Bramblewick Pond. Burr the porcupine is READY for everything. Moose is not ready for anything. {name} shows Moose how one small step at a time can become the biggest splash ever.',
  lesson: 'You don’t have to feel ready to be brave, just ready for one small step.',
  artStyle:
    'Sunny, textured cut-paper collage with painted tissue for the water and crayon details on top: a tall, gangly chestnut-brown moose with knobbly knees, a red swim cap stretched over gleaming, over-polished antlers and a worried smile; a small, round, honey-brown porcupine with a spray of cream-tipped quills, always mid-bounce; a wise old green turtle judge with a shell medal and round sunglasses. A reed-ringed pond with a flat grey jumping rock polished to a mirror, lily pads, dragonflies and a crowd of small animals on the bank. Bright, warm summer greens and blues, a big rainbow at the climax. Funny and encouraging.',
  scenes: [
    'Animals lined up at the pond; Burr bouncing, Moose hanging back.',
    'Moose polishing his antlers; Myrtle the turtle putting on sunglasses.',
    'Burr bobbing in the pond like a cork after a tiny splash.',
    'Moose peering at the water with a doubtful face; Burr laughing.',
    'Moose polishing the jumping rock to a mirror shine.',
    'Moose sitting sadly on the rock; Burr sitting beside him, dripping.',
    'The child sitting with Moose and Burr, holding up one finger.',
    'Moose knee-deep in the pond, breathing slowly with the child.',
    'The child and Burr counting on their fingers; Moose crouched to jump.',
    'An enormous splash; a rainbow from Moose’s shiny antlers.',
    'Myrtle hanging a shell medal on Moose; Burr floating on his back.',
    'Moose dripping and grinning, the child and Burr cheering.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'Which jump should {name} cheer Burr on to do: a cannonball or a starfish?',
      options: [
        {
          icon: '💣',
          label: 'A cannonball',
          line: '“Cannonball!” cheers {name}. Burr tucks up tight. “READY!”',
        },
        {
          icon: '⭐',
          label: 'A starfish',
          line: '“Starfish!” cheers {name}. Burr spreads out wide. “READY!”',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What small step should {name} help Moose try first: one hoof in, or sit on the edge?',
      options: [
        {
          icon: '🦶',
          label: 'One hoof in',
          line: 'Moose dips one hoof in. “Cold!” says Moose. “But okay.”',
        },
        {
          icon: '🪨',
          label: 'Sit on the edge',
          line: 'Moose sits on the edge, feet dangling. “Wobbly!” says Moose. “But okay.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
