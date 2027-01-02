import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Tidy, tidy, FAST!',
  'Snuggle Sloth?',
  'Rumble… WHOOSH!',
  'Woof! Luna!',
  'Three, two, one!',
  'Nearly there?',
  'The moon! Bounce!',
  'Slow, slow steps.',
  'A moon nap. Shh.',
  'Home, slowly.',
  '“Found him?” “Yes.”',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Mum is cleaning up very fast. She puts all of {name}’s toys in a big box. Mum doesn’t see that it’s a rocket box!',
  'Now it’s time for bed. “Where’s Snuggle Sloth?” asks {name}. That’s {name}’s best toy. “Uh-oh,” says Mum. “I put him in the box!”',
  'The box starts to shake. It really is a rocket! WHOOSH! It flies out the window with all the toys inside!',
  'Tap, tap! Luna the star pup is at the window. “I saw it! It’s going to the moon!” “Then you need a rocket, too,” says Mum. “This basket of pillows can be your rocket!”',
  '{name} and Luna climb in. “Three, two, one!” says Mum. And up goes the pillow rocket, out into the sky!',
  '“Are we there yet?” asks {name}. “Almost,” says Luna. They fly past the stars. “Are we there now?” “Almost!”',
  'Bump! They’re on the moon. There’s the box! The toys are all bouncing around. But where’s Snuggle Sloth? He’s not here!',
  'Then {name} sees little footprints in the moon dust. “These are from Snuggle Sloth! Let’s see where he went.”',
  'There he is! He’s hanging from a big moon rock. Sloths like to sleep that way. He’s fast asleep!',
  'Shh! Don’t wake him up. They put the toys back in the box. Then they all fly home, nice and slow.',
  'Mum is waiting by the window. “Did you find him?” she whispers. “Yes,” says {name}. “He was taking a nap on the moon!”',
  '{name} gets into bed with Snuggle Sloth. Luna lies down by {name}’s feet. “Goodnight,” whispers Mum. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Mum tidies up very fast. She once tidied the cat. Tonight she tips every toy into the box marked ROCKET. She’s in such a hurry that she doesn’t stop to read it.',
  'After bath and teeth, {name} climbs into bed. “Mum, where’s Snuggle Sloth?” Mum looks at the box. “Uh-oh.”',
  'The rocket box starts to rumble. Its flaps open like wings, and WHOOSH, it zooms right out the window! So it really was a rocket!',
  'Tap, tap. Luna the star pup is at the window. “I saw it go!” “Then you need a pillow rocket,” says Mum.',
  'Mum always counts down from ten. “Ten, nine, eight…” “Skip to one, Mum!” “One!” Up floats the pillow rocket.',
  '“Are we nearly there?” asks {name}. “Nearly,” says Luna. “Now?” “Nearly-nearly.” A toy block drifts slowly by. The moon gets bigger and bigger.',
  'Bump. The moon! The rocket box is in a crater, and the toys are bouncing slowly. But no Snuggle Sloth.',
  'Then {name} spots tiny footprints in the moon dust. They are very far apart, and very, very slow. “I know who walks that slowly!” says {name}.',
  'There is Snuggle Sloth, hanging from a moon rock by long, soft claws, smiling, fast asleep. A moon nap. That’s how sloths like to sleep.',
  'Shh. They pack up the toys and float home slowly, with the stars blinking softly all around.',
  'Mum is waiting by the window, half asleep. “Did you find him?” “He was having a moon nap.” “Sensible sloth.”',
  'Snuggle Sloth tucks in under {name}’s chin. Luna curls up by the toes. “Goodnight, space explorer,” Mum whispers.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Mum tidies up very, very fast. She once tidied the cat into the laundry basket. Tonight she tips every toy into the box with ROCKET on the side. “Three, two, one, tidy!”',
  'After bath and teeth and one more glass of water, {name} climbs into bed. “Mum, where’s Snuggle Sloth?” Mum looks at the rocket box. “Uh-oh. I think he got tidied.”',
  'The rocket box starts to rumble. Its cardboard flaps open like wings, and WHOOSH, it zooms right out the window, up past the streetlight, toward the moon!',
  'Tap, tap. Luna the star pup is at the window, glowing. “I saw it go!” Mum blinks. “Well. That’s new.” Then she grabs two pillows. “You’ll need a rocket.”',
  'Mum always counts down from ten, very slowly. “Ten… nine… eight…” “Mum, skip to one!” “Fine. One!” Up floats the pillow rocket, out the window, past the sleepy pigeons.',
  '“Are we nearly there?” asks {name}. “Nearly,” says Luna. “Now?” “Nearly-nearly.” A toy block drifts slowly by, then a crayon, then a rubber duck.',
  'Bump. The moon! The rocket box is tipped over in a crater, and the toys are bouncing slowly in the moon dust. Boing… boing… But there’s no Snuggle Sloth.',
  'Then {name} spots tiny footprints in the dust. They are very far apart, and they look very, very slow. “Sloth prints,” whispers {name}. They follow them, slowly.',
  'And there is Snuggle Sloth, hanging from a curvy moon rock by long, soft claws, smiling, fast asleep. He is having the slowest, happiest moon nap ever.',
  'Shh. Snuggle Sloth doesn’t wake up. They tuck the toys back in the box and float home slowly, slowly, with the stars blinking softly all around.',
  'Mum is waiting by the window, half asleep in the big chair. “Did you find him?” she whispers. “He was having a moon nap.” “Sensible sloth,” says Mum.',
  'This time, Mum tidies very slowly. Snuggle Sloth tucks in under {name}’s chin, and Luna curls up by the toes. “Goodnight, space explorer,” Mum whispers.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Mum tidies up very, very fast. She once tidied the cat into the laundry basket, and he stayed there, quite pleased. Tonight she tips every toy into the big box with ROCKET on the side. “Three, two, one, tidy!”',
  'After bath and teeth and one more glass of water, {name} climbs into bed and reaches out. “Mum, where’s Snuggle Sloth?” Mum looks slowly at the rocket box. “Uh-oh. I think he got tidied.”',
  'The rocket box starts to rumble. Its cardboard flaps open like wings, and WHOOSH, it zooms right out the open window, up past the streetlight, straight toward the moon!',
  'Tap, tap. Luna the star pup is at the window, glowing like a nightlight. “I saw it go!” Mum blinks. “Well. That’s new.” Then she grabs two pillows. “You’ll need a rocket.”',
  'They build it with pillows, a laundry basket and a colander helmet. Mum always counts down from ten, very slowly. “Ten… nine… eight…” “Mum, skip to one!” “Fine. One!” Up floats the pillow rocket.',
  '“Are we nearly there?” asks {name}. “Nearly,” says Luna. “Now?” “Nearly-nearly.” A toy block drifts slowly by the window, then a green crayon, then a rubber duck, turning gently.',
  'Bump. The moon! The rocket box is tipped over in a crater, and the toys are bouncing slowly in the silver dust, because on the moon everything feels light. Boing… boing… But there’s no Snuggle Sloth.',
  'Then {name} spots tiny footprints in the dust. They are very far apart, and they look very, very slow. “Sloth prints,” whispers {name}. So they follow them, the slow way, one step at a time.',
  'And there is Snuggle Sloth, hanging from a curvy moon rock by long, soft claws, smiling a slow smile, fast asleep. He is having the slowest, happiest, most peaceful moon nap in the whole sky.',
  'Shh. Snuggle Sloth doesn’t even stir. They tuck the toys back in the box, tie it to the pillow rocket and float home slowly, slowly, with the stars blinking softly all around.',
  'Mum is waiting by the window, half asleep in the big chair. “Did you find him?” she whispers. “He was having a moon nap,” {name} whispers back. Mum smiles. “Sensible sloth.”',
  'This time Mum tidies very, very slowly, like a sloth. Snuggle Sloth tucks in under {name}’s chin, and Luna curls up by the toes, glowing softer and softer. “Goodnight, space explorer,” Mum whispers. Everyone sleeps.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Mum tidies up very, very fast. She once tidied the cat into the laundry basket, and he stayed there for a week, quite pleased. Tonight she tips every toy into the big cardboard box with ROCKET written on the side in green crayon. “Three, two, one, tidy!”',
  'After bath and teeth and one more glass of water, {name} climbs into bed and reaches out for a cuddle. “Mum, where’s Snuggle Sloth?” Mum looks slowly at the rocket box. “Uh-oh. I think he got tidied.”',
  'The rocket box starts to rumble. Its cardboard flaps open like wings, the paper flames on the bottom flicker orange, and WHOOSH, it zooms right out the open window, up past the streetlight, straight toward the moon!',
  'Tap, tap. Luna the star pup is at the window, glowing like a nightlight. “I saw it go!” Mum blinks. “Well,” she says. “That’s new.” Then she grabs two pillows off the sofa. “You’ll be needing a rocket.”',
  'They build it with pillows, a laundry basket and a colander for a helmet. Mum always counts down from ten, very slowly and dramatically. “Ten… nine… eight…” “Mum, skip to one!” “Fine. One!” Up floats the pillow rocket, past the chimney.',
  '“Are we nearly there?” asks {name}. “Nearly,” says Luna. “Now?” “Nearly-nearly.” “Now?” “Nearly-nearly-nearly.” A toy block drifts slowly past, then a green crayon, then a rubber duck, turning gently like a leaf.',
  'Bump. The moon! The rocket box is tipped over in a crater, and the toys are bouncing slowly in the silver dust, because on the moon everything feels light. Boing… boing… boing… But there’s no Snuggle Sloth anywhere.',
  'Then {name} spots tiny footprints in the dust. They are very far apart, and they look very, very slow, like someone who stopped to think between every step. “Sloth prints,” whispers {name}. So they follow them, the slow way.',
  'And there is Snuggle Sloth, hanging from a curvy moon rock by long, soft claws, smiling a slow smile, fast asleep. He is having the slowest, happiest, most peaceful moon nap that anyone has ever had in the whole wide sky.',
  'Shh. Snuggle Sloth doesn’t even stir. They tuck the toys back in the box, tie it to the pillow rocket with a pajama cord and float home slowly, slowly, with the stars blinking softly all around them like sleepy eyes.',
  'Mum is waiting by the window, half asleep in the big chair with a blanket over her knees. “Did you find him?” she whispers. “He was having a moon nap,” {name} whispers back. Mum smiles. “Very sensible sloth.”',
  'This time Mum tidies very, very slowly, like a sloth. Snuggle Sloth tucks in under {name}’s chin, still smiling, and Luna curls up by the toes, glowing softer and softer. “Goodnight, space explorer,” Mum whispers. The house is quiet. Everyone sleeps.',
];

export default {
  id: 'snuggle-sloth-went-to-the-moon',
  title: 'Snuggle Sloth Went to the Moon',
  mood: 'bedtime',
  genre: 'adventure',
  voice: 'family-talk',
  touches: ['lost-lovey', 'pretend-turns-real'],
  blurb:
    'Mum tidied so fast that Snuggle Sloth got packed into the toy rocket box, and the rocket box just blasted off. {name}, Mum and Luna have a bedtime rescue to do.',
  lesson: 'Some things go better slowly, like tidying, and falling asleep.',
  artStyle:
    'Cozy bedtime art in soft colored pencil and crayon on warm cream paper, with real cardboard and fabric textures for the rocket box and the pillow rocket. A small bedroom with a big sash window, a striped rug and a lamp, then a deep blue sky full of soft stars and a pale, lumpy moon with gentle craters. Mum is warm and a little frazzled in a dressing gown, always mid-tidy; a smug ginger cat sits in the laundry basket; Snuggle Sloth is a worn, fuzzy toy sloth in caramel and cream with a sleepy smile and long soft claws; the rocket box is brown cardboard with ROCKET in green crayon and paper flames; Luna is a small grey wolf pup with a glowing gold star on her head. Palette of midnight blue, moon silver, cardboard brown and lamp-light gold, getting dimmer and softer toward the end.',
  scenes: [
    'Mum tidying at top speed, toys flying into a box marked ROCKET; a cat in the laundry basket.',
    '{name} in bed reaching for an empty spot; Mum peeking at the box.',
    'The cardboard rocket box zooming out the window toward the moon.',
    'Luna glowing at the window; Mum holding two pillows.',
    'A pillow rocket with a laundry basket and colander helmet lifting off.',
    'Floating past a drifting toy block, crayon and rubber duck.',
    'The rocket box tipped in a crater, toys bouncing in moon dust.',
    'Slow, far-apart sloth footprints across the moon.',
    'Snuggle Sloth hanging from a moon rock, smiling in a nap.',
    'The pillow rocket floating home, towing the box, under soft stars.',
    'Mum half asleep in a chair by the window, whispering.',
    '{name} asleep with Snuggle Sloth under the chin and Luna by the toes.',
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
      ask: 'What should {name} pack for the trip: a flashlight, or a cracker?',
      options: [
        {
          icon: '🔦',
          label: 'A flashlight',
          line: '{name} packs a flashlight, just in case the moon is dark.',
        },
        {
          icon: '🍪',
          label: 'A cracker',
          line: '{name} packs a cracker, just in case the moon is hungry.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} carry Snuggle Sloth home: tucked under one arm, or wrapped in a scarf?',
      options: [
        {
          icon: '🤗',
          label: 'Under one arm',
          line: '{name} lifts Snuggle Sloth down gently and tucks him under one arm.',
        },
        {
          icon: '🧣',
          label: 'Wrapped in a scarf',
          line: '{name} wraps Snuggle Sloth in a soft scarf, snug as a little burrito.',
        },
      ],
    },
  ],
} satisfies StarterStory;
