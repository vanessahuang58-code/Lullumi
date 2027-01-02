import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Look! A falling star.',
  '{name}, Luna. Ready!',
  'Step 1: a net. Swish!',
  'Step 2: a pillow. Boing!',
  'Step 3: tiptoes. Stretch!',
  'The star yawns.',
  '“It’s sleepy!”',
  'Shh. Quiet now.',
  'Lights off. Window open.',
  'Hum… mmm…',
  'Down, down. Glow.',
  'Goodnight, little star.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Do you want to catch a falling star? I’ll tell you how. First, look out your window. Do you see a little star falling down?',
  'You need {name}. You need Luna the star pup. And you need pajamas, because it’s almost time for bed.',
  'First, try to catch the star with a net. Swish! Oh no! The star is too small. It falls right through the holes.',
  'Next, try to catch it with a pillow. Boing! The pillow is too bouncy. The star bounces back up!',
  'Next, stand on your toes and reach up high. “I’LL GET IT!” shouts Luna. Oh no! Now the star goes up higher.',
  'Look at the little star. Its light goes on and off, on and off. Is it yawning? Yes, it is!',
  '“I don’t think it wants to be caught,” whispers Luna. “I think it’s sleepy. It wants to go to bed.”',
  'So put away the net. Put down the pillow. We have to be very, very quiet now.',
  'Next, turn off the light. Then open the window a little bit, so that the star can come in.',
  'Now hum a soft song for the star. Mmm, mmm. Luna hums, too. She’s very good at it!',
  'The star comes down, closer and closer. It sits by the window and glows. Now it can go to sleep.',
  'Now you get into bed, too. We didn’t catch the star. It came to us! Goodnight, little star. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'How to Catch a Falling Star: a guide for the very end of the day. First, look out your window. See it? A small star, drifting down.',
  'You will need: one {name}. One star pup called Luna. Pajamas. And a little bit of patience. Ready?',
  'Step 1: A butterfly net. Swish! Too small. The star slips right through the holes, like sand.',
  'Step 2: A pillow. Hold it up high. Boing! Too fluffy. The star bounces off and floats away, twinkling.',
  '“I’LL GET IT!” whispers Luna. Luna’s whispers are very loud. The star jumps higher. Step 3: tiptoes. Stretch! Not quite.',
  'Hmm. Look closely at the star. Is it… yawning? It is. Its light is flickering, the way your eyes do at bedtime.',
  'Luna tilts her head. This time she tries a real whisper. “I don’t think it wants to be caught. I think it wants to sleep.”',
  'So put away the net. Put down the pillow. This next step is the quietest step in the whole book.',
  'Step 4: Turn off the big light. Open the window a crack. Let the night come in, cool and blue.',
  'Step 5: Hum. Softly. Can you hum? Mmm-mmm. Luna hums too, low and slow. It turns out she is very good at humming.',
  'The star drifts closer… and closer… and settles on the windowsill, glowing soft and gold, like a nightlight.',
  'Last step: get into bed and pull up the quilt. Nobody caught anybody. Goodnight, little star. Goodnight, Luna. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'How to Catch a Falling Star: a guide for the very end of the day. First, look out of your window. See it? A small star, drifting down through the dark, slow as a feather.',
  'You will need: one {name}. One star pup called Luna, with a tail that glows. Pajamas, warm and soft. And a little bit of patience. Patience is hard to find at bedtime, but try.',
  'Step 1: A butterfly net. Lift it up. Swish! Oh dear. Too small. The little star slips right through the holes, like sand through fingers, and keeps drifting down.',
  'Step 2: A pillow. Hold it up high, nice and soft, like a landing place. Boing! Too fluffy. The star bounces right off and floats away, twinkling, a little bit offended.',
  '“I’LL GET IT!” whispers Luna. Luna’s whispers are the loudest whispers in the world. The star hops higher. Step 3: tiptoes. Stretch, {name}, stretch! The star drifts just past {name}’s fingertips.',
  'Hmm. Wait. Look closely at the star. Is it… yawning? It is. Its light is flickering and dimming, the very same way your eyes go heavy at bedtime.',
  'Luna tilts her head. This time she tries a real whisper, the smallest one she has. “I don’t think it wants to be caught,” she breathes. “I think it wants to go to sleep.”',
  'So put away the net. Put down the pillow. Get off your tiptoes. This next step is the quietest step in the whole book. Turn the page very, very slowly.',
  'Step 4: Turn off the big light. Leave just the moon. Open the window a crack. Let the night come in, cool and blue and smelling of grass.',
  'Step 5: Hum. Softly. Can you hum? Mmm-mmm-mmm. Luna hums too, low and slow, like a cello. It turns out her voice is too loud for whispers, but just right for humming.',
  'The little star drifts closer… and closer… and settles on the windowsill, on a folded sock. It glows soft and gold, like a nightlight that came from very far away.',
  'Last step: climb into bed. Pull up the quilt. The star will glow on your windowsill all night long, and nobody caught anybody. Goodnight, little star. Goodnight, Luna. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'How to Catch a Falling Star: a guide for the very end of the day. First, look out of your window. See it? A small star, drifting down through the dark, slow as a feather, bright as a button.',
  'You will need: one {name}. One star pup called Luna, with a tail that glows. Pajamas, warm and soft, with or without feet. And a little bit of patience. Patience is hard to find at bedtime, but try.',
  'Step 1: A butterfly net. Lift it up high. Swish! Oh dear. Too small. The little star slips right through the holes, like sand through fingers, and keeps on drifting, down and down.',
  'Step 2: A pillow. Hold it up high, nice and soft, like a landing place. Boing! Too fluffy. The star bounces right off and floats away, twinkling, looking a little bit offended.',
  '“I’LL GET IT!” whispers Luna. Luna’s whispers are the loudest whispers in the world. The star hops higher. Step 3: tiptoes. Stretch, {name}, stretch! The star drifts just past {name}’s fingertips. So close.',
  'Hmm. Wait. Look closely at the star. Is it… yawning? It is. Its light is flickering and dimming, the very same way your eyes go heavy when someone reads you one more page.',
  'Luna tilts her head. This time she tries a real whisper, the smallest one she owns. “I don’t think it wants to be caught,” she breathes. “I think it’s tired. I think it wants to go to sleep.”',
  'So put away the net. Put down the pillow. Come down off your tiptoes. This next step is the quietest step in the whole book. Turn the page very, very slowly, the way you’d open a sleeping kitten’s door.',
  'Step 4: Turn off the big light. Leave just the moon. Open the window a crack. Let the night come in, cool and blue and smelling of cut grass and far-off rain.',
  'Step 5: Hum. Softly. Can you hum? Mmm-mmm-mmm. Luna hums too, low and slow, like a cello. It turns out her voice is much too big for whispers, but just exactly right for humming.',
  'The little star drifts closer… and closer… and closer still… and settles on the windowsill, on a folded sock. It glows soft and gold, like a nightlight that came from very, very far away.',
  'Last step: climb into bed. Pull up the quilt. The star will glow on your windowsill all night long, and nobody caught anybody at all. Goodnight, little star. Goodnight, Luna. Goodnight, {name}. Sleep tight.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'How to Catch a Falling Star: a guide for the very end of the day. First, look out of your window. See it? A small star, drifting down through the dark, slow as a feather, bright as a button, wobbling a little as it comes.',
  'You will need: one {name}. One star pup called Luna, with a tail that glows like a lantern. Pajamas, warm and soft, with or without feet. And a little bit of patience. Patience is hard to find at bedtime, but have a look under the bed.',
  'Step 1: A butterfly net. Lift it up high, toward the glow. Swish! Oh dear. Too small. The little star slips right through the holes, like sand through fingers, and keeps on drifting, down and down, past the gutter.',
  'Step 2: A pillow. Hold it up high, nice and soft, like a landing place for something precious. Boing! Too fluffy. The star bounces right off and floats away, twinkling, looking just a little bit offended.',
  '“I’LL GET IT!” whispers Luna. Luna’s whispers are, sadly, the loudest whispers in the world. The star hops higher. Step 3: tiptoes. Stretch, {name}, stretch! The star drifts just past {name}’s fingertips. So close you can feel it, warm.',
  'Hmm. Wait. Look closely at the star. Is it… yawning? It is. A tiny, round, starry yawn. Its light is flickering and dimming, the very same way your eyes go heavy when someone reads you one more page.',
  'Luna tilts her head. This time she tries a real whisper, the very smallest one she owns. “I don’t think it wants to be caught,” she breathes. “I think it’s tired. It fell a long way. I think it just wants to go to sleep.”',
  'So put away the net. Put down the pillow. Come down off your tiptoes. This next step is the quietest step in the whole book. Turn the page very, very slowly, the way you’d open the door to a room where a kitten is sleeping.',
  'Step 4: Turn off the big light. Leave just the moon. Open the window a crack. Let the night come in, cool and blue and smelling of cut grass and far-off rain. Listen. Even the street is getting sleepy.',
  'Step 5: Hum. Softly. Can you hum? Mmm-mmm-mmm. Luna hums too, low and slow, like a cello in another room. It turns out her voice is much too big for whispers, but just exactly right for humming a star to sleep.',
  'The little star drifts closer… and closer… and closer still… and settles on the windowsill, on a folded sock that was waiting to be useful. It glows soft and gold, like a nightlight that came from very, very far away.',
  'Last step: climb into bed. Pull up the quilt, all the way to your chin. The star will glow on your windowsill all night long, and nobody caught anybody at all. Goodnight, little star. Goodnight, Luna. Goodnight, {name}. Sleep tight.',
];

export default {
  id: 'how-to-catch-a-falling-star',
  title: 'How to Catch a Falling Star',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'how-to',
  touches: ['talks-to-reader', 'slow-down'],
  blurb:
    'A bedtime guide to catching a falling star, with nets, pillows and tiptoes. But {name} and Luna discover the little star doesn’t want to be caught. It wants to be hummed to sleep.',
  lesson: 'Sometimes the kindest way to help is to slow down and be gentle.',
  artStyle:
    'Soft pastel chalk on deep blue paper, with dusty edges and warm golden glows, like a quiet guidebook drawn by lamplight: step numbers in small hand lettering, dotted lines showing the star’s slow drift. A cozy bedroom with a big open window, a patchwork quilt, a butterfly net, a plump pillow, a folded sock on the windowsill, and a sleepy town and moon outside. The falling star is small, round-pointed and golden with a tiny sleepy face that yawns. Luna is a small grey wolf pup with a glowing gold star on her head and a softly glowing tail. Colors grow darker and the pictures simpler toward the end, finishing in calm, glowing stillness. Gentle and safe, nothing scary.',
  scenes: [
    'A bedroom window at night; a small golden star drifting down.',
    '{name} in pajamas with Luna the star pup, ready, a net and pillow nearby.',
    'Step 1: a butterfly net swishing; the star slipping through the holes.',
    'Step 2: a pillow held high; the star bouncing off, twinkling.',
    'Luna bouncing and calling out; {name} on tiptoes, stretching.',
    'The little star yawning, its glow flickering.',
    'Luna tilting her head, whispering softly.',
    'The net and pillow set down; the room getting quieter.',
    'The big light off, the window open a crack, moonlight coming in.',
    '{name} and Luna humming softly by the window.',
    'The star resting on a folded sock on the windowsill, glowing gold.',
    '{name} asleep under the quilt; Luna curled up; the star glowing.',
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
      ask: 'Which pajamas should {name} wear for star-catching: the ones with moons or the stripy ones?',
      options: [
        {
          icon: '🌙',
          label: 'Moon pajamas',
          line: '{name} buttons up the moon pajamas. Ready.',
        },
        {
          icon: '🦓',
          label: 'Stripy pajamas',
          line: '{name} buttons up the stripy pajamas. Ready.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} hum to the little star: a slow lullaby or one long, low note?',
      options: [
        {
          icon: '🎵',
          label: 'A slow lullaby',
          line: '{name} hums the slowest lullaby there is.',
        },
        {
          icon: '〰️',
          label: 'One long, low note',
          line: '{name} hums one long, low note. Mmmmm.',
        },
      ],
    },
  ],
} satisfies StarterStory;
